// AI 平台问答引擎：对自定义问题集在 deepseek / 豆包 / 千问三个平台做"API + tavily 联网搜索"问答，
// 收集回复文本与引用链接（移植自本地 GEO-Assessment 项目 modules/platform_chat/scripts/ask-deepseek-api.py，
// 仅保留"tavily + 平台 API 问答采集"逻辑，不含评分/分析）。
//
// 三个平台的裸 API 都没有内置联网搜索，因此统一走 function calling 模式：
//   1. 模型获得 web_search 工具 → 调用时查 tavily → 编号结果回灌（[n] 标题 / URL / 摘要）；
//   2. 最多 MAX_SEARCH_ROUNDS 轮搜索，最后一轮 tool_choice="none" 强制模型直接作答；
//   3. 系统提示要求每个事实性陈述句末标注 [编号]，从答案的 [n] 标记反查引用 URL。
//
// 输出记录与 GEO-Assessment responses.json 兼容：
//   { question_id, platform, query, timestamp, raw_response, citations, searched_urls, model, status[, error] }
//   - citations：答案中实际引用的 URL（按首次出现顺序去重）
//   - searched_urls：本轮搜索命中的全部 URL（诊断用）
//   - status：success / timeout / error

// ---- 平台配置（凭据与模型均从环境变量解析，回退链兼容 GEO-Assessment / 各云厂商习惯命名） ----

const TAVILY_URL = 'https://api.tavily.com/search';
const MAX_SEARCH_ROUNDS = 3;
const RESULTS_PER_SEARCH = 5;
const SNIPPET_CHARS = 1200;

export const PLATFORM_IDS = ['deepseek-api', 'doubao-api', 'qwen-api'];

const PLATFORM_DEFS = {
  'deepseek-api': {
    envKey: ['DEEPSEEK_API_KEY', 'OPENAI_API_KEY'],
    envBase: ['DEEPSEEK_API_BASE', 'OPENAI_API_BASE'],
    envModel: ['DEEPSEEK_API_MODEL', 'OPENAI_MODEL'],
    defaultBase: 'https://api.deepseek.com',
    defaultModel: 'deepseek-chat',
    label: 'DeepSeek',
  },
  'doubao-api': {
    // 火山方舟（Volcengine Ark）OpenAI 兼容端点
    envKey: ['DOUBAO_API_KEY', 'ARK_API_KEY'],
    envBase: ['DOUBAO_API_BASE', 'ARK_API_BASE'],
    envModel: ['DOUBAO_API_MODEL', 'ARK_MODEL'],
    defaultBase: 'https://ark.cn-beijing.volces.com/api/v3',
    defaultModel: 'doubao-seed-2-1-pro-260915',
    label: '豆包',
  },
  'qwen-api': {
    // 阿里云百炼（DashScope）OpenAI 兼容端点
    envKey: ['QWEN_API_KEY', 'DASHSCOPE_API_KEY'],
    envBase: ['QWEN_API_BASE', 'DASHSCOPE_API_BASE'],
    envModel: ['QWEN_API_MODEL', 'DASHSCOPE_MODEL'],
    defaultBase: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    defaultModel: 'qwen-plus',
    label: '千问',
  },
};

export class ApiAuthError extends Error {}
export class ApiTimeout extends Error {}
// 配额/限流类错误（tavily 432 plan limit、429 rate limit）：不回灌模型（回灌会让模型按"不得编造"约定拒答，
// 产生假 success 的无效数据），直接终止本题记 status=error；主脚本据此后续题目全局跳过（tavily 三平台共享配额）
export class ApiQuotaError extends Error {}

function envOf(names, fallback = '') {
  for (const n of names) {
    const v = (process.env[n] || '').trim();
    if (v) return v;
  }
  return fallback;
}

export function resolveTavilyKey() {
  return (process.env.TAVILY_API_KEY || '').trim();
}

// 返回 { id, label, apiKey, baseUrl, model, chatUrl }；缺凭据返回 { id, label, missingEnv }
export function resolvePlatformConfig(id) {
  const def = PLATFORM_DEFS[id];
  if (!def) throw new Error(`未知平台: ${id}（可选：${PLATFORM_IDS.join(' / ')}）`);
  const apiKey = envOf(def.envKey);
  if (!apiKey) {
    return { id, label: def.label, missingEnv: def.envKey.join(' / ') };
  }
  const baseUrl = envOf(def.envBase, def.defaultBase);
  const model = envOf(def.envModel, def.defaultModel);
  return { id, label: def.label, apiKey, baseUrl, model, chatUrl: chatUrlOf(baseUrl) };
}

// base 已含 /chat/completions 直接用；不以 /v数字 结尾补 /v1（deepseek.com → /v1/chat/completions，
// ark 的 /api/v3 与 dashscope 的 compatible-mode/v1 已带版本号，直接拼）
function chatUrlOf(base) {
  let b = String(base).replace(/\/+$/, '');
  if (b.endsWith('/chat/completions')) return b;
  if (!/\/v\d+$/.test(b)) b += '/v1';
  return `${b}/chat/completions`;
}

// ---- 提示词与工具定义（与 GEO-Assessment 同款） ----

const SYSTEM_PROMPT = [
  '你是一个技术问答助手。回答前请先使用 web_search 工具检索最新的网络资料,必要时可多次检索。',
  '回答要求:',
  '1. 只依据检索结果作答,不要编造内容。',
  '2. 每个事实性陈述的句末用 [编号] 标注来源,编号对应检索结果中的序号,例如 [1] 或 [1][3]。',
  '3. 检索结果中找不到依据时,明确说明未找到,不要凭记忆补充。',
  '4. 使用与用户提问相同的语言回答。',
].join('\n');

const WEB_SEARCH_TOOL = {
  type: 'function',
  function: {
    name: 'web_search',
    description: 'Search the web for up-to-date information. Returns numbered results with title, URL and content.',
    parameters: {
      type: 'object',
      properties: { query: { type: 'string', description: 'Search query' } },
      required: ['query'],
    },
  },
};

const FINAL_ANSWER_PROMPT = '检索已结束。请不要再调用任何工具,直接基于以上检索结果作答,并按要求标注 [编号]。';

const CITE_RE = /[\[【]\s*(\d+(?:\s*[,，、]\s*\d+)*)\s*[\]】]/g;
// 部分模型会把结构化 tool_calls 打印成原始标记文本（如 DeepSeek 部署的 `<｜DSML｜tool_calls>`）
const TOOL_MARKUP_RE = /<｜(?:DSML｜|tool▁)/;

// ---- HTTP（全局 fetch，零依赖） ----

async function postJson(url, payload, headers, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Math.max(timeoutMs, 1));
  let res;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (e) {
    if (e && (e.name === 'AbortError' || /aborted/i.test(String(e)))) throw new ApiTimeout(`timeout calling ${url}`);
    throw new Error(`network error calling ${url}: ${e && e.message ? e.message : e}`);
  } finally {
    clearTimeout(timer);
  }
  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error(`HTTP ${res.status} from ${url}: 响应非 JSON`);
  }
  if (res.status === 401 || res.status === 403) {
    throw new ApiAuthError(`HTTP ${res.status}: ${JSON.stringify(data).slice(0, 300)}`);
  }
  if (res.status === 429 || res.status === 432) {
    throw new ApiQuotaError(`HTTP ${res.status} from ${url}: ${JSON.stringify(data).slice(0, 200)}`);
  }
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${url}: ${JSON.stringify(data).slice(0, 300)}`);
  }
  return data;
}

async function tavilySearch(query, tavilyKey, timeoutMs) {
  const data = await postJson(
    TAVILY_URL,
    { query, max_results: RESULTS_PER_SEARCH, search_depth: 'basic' },
    { Authorization: `Bearer ${tavilyKey}` },
    timeoutMs
  );
  const results = Array.isArray(data.results) ? data.results : [];
  return results.filter((r) => r && r.url).map((r) => ({ title: r.title || '', url: r.url, content: r.content || '' }));
}

// 给新结果分配全局编号并渲染给模型；sources 以 url → {n, title} 累积
function formatResults(results, sources) {
  const lines = [];
  for (const r of results) {
    const url = r.url;
    if (!(url in sources)) sources[url] = { n: Object.keys(sources).length + 1, title: r.title };
    const n = sources[url].n;
    lines.push(`[${n}] ${r.title}\nURL: ${url}\n${String(r.content).slice(0, SNIPPET_CHARS)}`);
  }
  return lines.length ? lines.join('\n\n') : '未检索到相关结果。';
}

// 从答案的 [n] 标记反查 URL（按首次出现顺序去重）
export function extractCitedUrls(text, sources) {
  const byNumber = {};
  for (const [url, v] of Object.entries(sources)) byNumber[v.n] = url;
  const cited = [];
  CITE_RE.lastIndex = 0;
  let m;
  while ((m = CITE_RE.exec(text)) !== null) {
    for (const raw of m[1].split(/[,，、]/)) {
      const num = Number.parseInt(raw.trim(), 10);
      const url = byNumber[num];
      if (url && !cited.includes(url)) cited.push(url);
    }
  }
  return cited;
}

function makeResult({ platformId, model, questionId, question, status, text = '', citations = null, searched = null, error = '' }) {
  const rec = {
    question_id: questionId,
    platform: platformId,
    query: question,
    timestamp: new Date().toISOString().slice(0, 19) + 'Z',
    raw_response: text,
    citations: citations || [],
    searched_urls: searched || [],
    model: `${model} (api+tavily)`,
    status,
  };
  if (error) rec.error = error;
  return rec;
}

// ---- 单题问答（多轮 function calling 循环） ----

/**
 * @param {object} opts
 * @param {string} opts.questionId   问题 ID（原样写入记录）
 * @param {string} opts.question     问题文本
 * @param {object} opts.config       resolvePlatformConfig 的结果（需含 apiKey/model/chatUrl）
 * @param {string} opts.tavilyKey    Tavily API key
 * @param {number} opts.timeoutSec   本题总超时（秒，覆盖全部 LLM 轮次 + 搜索）
 * @param {function} [opts.log]      进度日志（如 console.error）
 * @returns {Promise<object>} responses.json 兼容记录
 */
export async function askPlatformWithTavily({ questionId, question, config, tavilyKey, timeoutSec, log = () => {} }) {
  const deadline = Date.now() + timeoutSec * 1000;
  const headers = { Authorization: `Bearer ${config.apiKey}` };
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'user', content: question },
  ];
  const sources = {};

  try {
    for (let roundNo = 0; roundNo <= MAX_SEARCH_ROUNDS; roundNo++) {
      const remainingMs = deadline - Date.now();
      if (remainingMs <= 0) throw new ApiTimeout('overall timeout exceeded');
      const isFinalRound = roundNo === MAX_SEARCH_ROUNDS;
      if (isFinalRound) {
        // 与 GEO-Assessment 一致：最后一轮仍声明 tools（不带时部分模型会打印原始 tool-call 标记），
        // 但 tool_choice="none" 强制直接作答
        messages.push({ role: 'user', content: FINAL_ANSWER_PROMPT });
      }
      const payload = {
        model: config.model,
        messages,
        temperature: 0.3,
        tools: [WEB_SEARCH_TOOL],
      };
      if (isFinalRound) payload.tool_choice = 'none';

      const data = await postJson(config.chatUrl, payload, headers, remainingMs);
      const msg = data.choices && data.choices[0] && data.choices[0].message;
      if (!msg) throw new Error(`平台响应缺少 choices[0].message: ${JSON.stringify(data).slice(0, 300)}`);
      const toolCalls = msg.tool_calls || [];

      if (!toolCalls.length) {
        const text = String(msg.content || '').trim();
        if (TOOL_MARKUP_RE.test(text)) {
          throw new Error('model returned raw tool-call markup instead of an answer');
        }
        return makeResult({
          platformId: config.id,
          model: config.model,
          questionId,
          question,
          status: 'success',
          text,
          citations: extractCitedUrls(text, sources),
          searched: Object.keys(sources),
        });
      }

      messages.push({ role: 'assistant', content: msg.content || '', tool_calls: toolCalls });
      for (const call of toolCalls) {
        let query = '';
        try {
          query = (JSON.parse(call.function && call.function.arguments) || {}).query || '';
        } catch {
          query = '';
        }
        log(`  search[${roundNo + 1}]: ${query}`);
        let content;
        if (!query) {
          content = '检索失败:缺少 query 参数。';
        } else {
          try {
            const results = await tavilySearch(query, tavilyKey, Math.max(deadline - Date.now(), 1));
            content = formatResults(results, sources);
          } catch (e) {
            if (e instanceof ApiQuotaError) throw e;
            if (e instanceof ApiAuthError) throw new Error(`Tavily authentication failed: ${e.message}`);
            log(`  search error: ${e.message}`);
            content = `检索失败:${e.message}`;
          }
        }
        messages.push({ role: 'tool', tool_call_id: call.id || '', content });
      }
    }
    throw new Error('model did not produce a final answer');
  } catch (e) {
    const status = e instanceof ApiTimeout ? 'timeout' : 'error';
    return makeResult({ platformId: config.id, model: config.model, questionId, question, status, error: `${e.constructor.name}: ${e.message}` });
  }
}
