#!/usr/bin/env node
// prepare-repo.mjs — 项目源码仓本机同步（incrementalCheck 项目本机构建/分析构建结果的前置准备，如 openGauss-portal）
// 原 checks/lib/prepare-repo.sh（2026-12 由 bash 转 JS）；仅 repo-changes 维度使用，故随维度存放。
//
// 行为（destination 默认 /tmp/.cache/geo-bot/projects/<项目id>/，可用 DAILY_CHECK_REPOS 环境变量覆盖）：
//   - 本机不存在 → blobless clone（git clone --filter=blob:none：只拉 commit/tree 元数据、blob 按需取；
//     区别于 link-scan 的一次性临时浅克隆——持久缓存不能带 --depth，否则后续增量 fetch 历史不可用）
//   - 仓库已存在 → 按目标分支增量 fetch（带 blob:none；勿 pull——rebase/merge 会按需拉 blob，检测新提交无需内容成本）
//     → 工作区未提交改动全部丢弃（默认不该有）→ checkout -f -B 强制对齐远端 tip
//   - 目标分支 = projects.config.json 项目顶层 branch 字段，未配置取远端默认分支
//
// 约定：
//   - 仓库地址唯一数据源为根 projects.config.json 的 repo；gitcode 匿名 git 传输 401 不可用，
//     一律按 owner/repo 改写为 AtomGit 同名镜像（与 link-scan.mjs 的 atomGitMirrorUrl 同口径）
//   - 凭证：默认匿名（公开仓）；clone/fetch 匿名失败且配置 ATOMGIT_TOKEN 时按
//     「token 作用户名」「oauth2:token」两种样式降级重试（与 link-scan.mjs 同口径；重试成功后
//     缓存仓 origin 保留含 token 的 URL 以便后续 ls-remote/fetch 直连，报错输出统一脱敏，
//     缓存目录勿带出机器/提交）
//   - GIT_LFS_SKIP_SMUDGE=1 跳过 LFS smudge（镜像仓 LFS 对象拉不到，见 link-scan.mjs 注释）；
//     确需真实 LFS 文件时在仓内自行 git lfs pull
//   - 单项目失败不中断其余，末尾汇总；退出码 0=全部成功 / 1=有失败 / 2=id 未登记等配置问题
//
// 用法（CLI 与旧 shell 版同接口）：
//   node checks/repo-changes/prepare-repo.mjs                      # 同步全部 incrementalCheck 项目（默认）
//   node checks/repo-changes/prepare-repo.mjs openGauss-portal     # 指定项目（可多个，id 大小写不敏感）
//   node checks/repo-changes/prepare-repo.mjs --all                # 全部已登记项目
//   node checks/repo-changes/prepare-repo.mjs --print-plan [id...] # 只输出计划不执行：id<TAB>镜像URL<TAB>branch
//   node checks/repo-changes/prepare-repo.mjs --print-dest-root    # 只输出缓存根目录
// check.mjs 不再起子进程，直接 import { destRoot, resolvePlan, syncProject }。

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, '..', '..');
const CONFIG = resolve(ROOT_DIR, 'projects.config.json');

const GIT_ENV = { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_LFS_SKIP_SMUDGE: '1' };

export function destRoot() {
  return process.env.DAILY_CHECK_REPOS || '/tmp/.cache/geo-bot/projects';
}

// gitcode 对匿名 git 传输 401，克隆一律走 AtomGit 同名镜像（同 link-scan.mjs atomGitMirrorUrl）
function atomGitMirror(repoUrl) {
  try {
    const segs = new URL(repoUrl).pathname.replace(/\.git$/i, '').split('/').filter(Boolean);
    if (segs.length >= 2) return `https://atomgit.com/${segs[segs.length - 2]}/${segs[segs.length - 1]}`;
  } catch {
    /* 非标准 URL 退回原地址 */
  }
  return repoUrl;
}

// 从 projects.config.json 解析待同步项目 → [[id, AtomGit镜像URL, branch], ...]
// mode: 'incremental'（默认，全部 incrementalCheck 项目）| 'all'（全部已登记）| 'ids'（显式 id，大小写不敏感）
// 抛错语义对齐旧 shell 退出码：未知 id → err.exitCode=2；无 incrementalCheck 项目 → 1
export function resolvePlan(mode = 'incremental', ids = []) {
  const projects = JSON.parse(readFileSync(CONFIG, 'utf8')).projects;
  let picked = [];
  if (mode === 'all') {
    picked = projects;
  } else if (mode === 'ids') {
    for (const raw of ids) {
      const hit = projects.find((p) => p.id.toLowerCase() === String(raw).toLowerCase());
      if (!hit) {
        const err = new Error(`未知项目 id: ${raw}`);
        err.exitCode = 2;
        throw err;
      }
      picked.push(hit);
    }
  } else {
    picked = projects.filter((p) => !!p.incrementalCheck);
    if (!picked.length) throw new Error('projects.config.json 中没有 incrementalCheck 项目（可显式传项目 id 或 --all）');
  }
  return picked.map((p) => {
    // branch：顶层 branch 可被 incrementalCheck 对象形态覆盖（两者皆无 = 远端默认分支）
    const branch = (p.incrementalCheck && typeof p.incrementalCheck === 'object' && p.incrementalCheck.branch) || p.branch || '';
    return [p.id, atomGitMirror(p.repo), branch];
  });
}

function gitRaw(cwd, args) {
  const r = spawnSync('git', ['-C', cwd, ...args], { encoding: 'utf8', env: GIT_ENV });
  return {
    code: r.status ?? 1,
    out: (r.stdout || '').trim(),
    all: `${r.stdout || ''}${r.stderr || ''}`, // 凭证重试路径的输出经 redact 后透出
  };
}

// ATOMGIT_TOKEN 凭证降级（与 link-scan.mjs 同口径：Gitea 系格式未定死，两种都试）：
// user 样式 = token 作用户名；oauth2 样式 = oauth2:token。仅在匿名失败且配置了 token 时使用。
function tokenUrl(base, style) {
  const t = process.env.ATOMGIT_TOKEN || '';
  if (!t) return null;
  const insert = (prefix) => base.replace('https://', () => `https://${prefix}${t}@`); // replacer 函数：token 含 $ 也不被当替换模式
  if (style === 'user') return insert('');
  if (style === 'oauth2') return insert('oauth2:');
  return null;
}

// 凭证 URL 的 git 报错会回显带 token 的地址，统一脱敏后再透出
function redact(text) {
  return text.replace(/(https:\/\/)[^@/\s]+@/g, '$1***@');
}

// 去 scheme、去内嵌凭证、去 .git 尾缀——config url 与缓存 origin 的换源比较用
function normUrl(u) {
  let s = u;
  const scheme = s.indexOf('://');
  if (scheme >= 0) s = s.slice(scheme + 3);
  const at = s.indexOf('@');
  if (at >= 0) s = s.slice(at + 1);
  return s.replace(/\.git$/, '');
}

function cloneRepo(id, url, branch, dest) { // 返回 true=成功
  const base = ['clone', '--filter=blob:none', ...(branch ? ['--branch', branch] : [])];
  if (spawnSync('git', [...base, url, dest], { stdio: 'inherit', env: GIT_ENV }).status === 0) return true;
  rmSync(dest, { recursive: true, force: true });
  if (!process.env.ATOMGIT_TOKEN) {
    console.log(`   !! ${id} clone 失败（匿名不可读；若为受限仓请设置 ATOMGIT_TOKEN）`);
    return false;
  }
  for (const style of ['user', 'oauth2']) {
    const u = tokenUrl(url, style);
    if (!u) return false;
    console.log(`   匿名 clone 失败，按 ATOMGIT_TOKEN（${style} 样式）重试…`);
    const r = spawnSync('git', [...base, u, dest], { encoding: 'utf8', env: GIT_ENV });
    const shown = redact(`${r.stdout || ''}${r.stderr || ''}`).trim();
    if (shown) console.log(shown);
    if (r.status === 0) {
      console.log(`   ✅ ${style} 样式凭证 clone 成功（注意：缓存仓 origin 保留了含 token 的 URL，勿把缓存目录带出机器/提交）`);
      return true;
    }
    rmSync(dest, { recursive: true, force: true });
  }
  console.log(`   !! ${id} clone 失败（匿名与两种 token 样式均不可读）`);
  return false;
}

export function syncOne([id, url, cfgBranch]) { // 返回 true=成功（内部输出即 shell 版原文案）
  const dest = resolve(destRoot(), id);

  if (existsSync(resolve(dest, '.git'))) {
    // 未配置目标分支 → 沿用当前检出分支
    let branch = cfgBranch;
    if (!branch) {
      const r = gitRaw(dest, ['symbolic-ref', '--quiet', '--short', 'HEAD']);
      branch = r.code === 0 ? r.out : '';
      if (!branch) {
        console.log(`── ${id}: !! ${dest} 处于 detached HEAD 且未配置 branch，跳过`);
        return false;
      }
    }
    console.log(`── ${id}: 更新已有仓库 ${dest} (origin/${branch})`);
    // config repo 与缓存 origin 指向不同仓（换源：项目迁仓、或测试重定向到 fork）→ 先切 URL 再 fetch；
    // 否则 fetch 打在旧仓，新仓独有分支必报 "couldn't find remote ref"。
    // 归一化比较（origin 可能带 token 凭证、带 .git 尾缀），换源后 fetch 的匿名失败仍走下方 token 降级重试
    const originNorm = normUrl(gitRaw(dest, ['remote', 'get-url', 'origin']).out);
    const urlNorm = normUrl(url);
    if (originNorm && urlNorm && originNorm !== urlNorm) {
      console.log(`   config 已换源 → set-url：${originNorm} ⇒ ${urlNorm}（含凭证的原 origin 不回显）`);
      gitRaw(dest, ['remote', 'set-url', 'origin', url]);
    }
    if (gitRaw(dest, ['fetch', '--filter=blob:none', '--quiet', 'origin', branch]).code !== 0) {
      // 匿名 fetch 失败：受限仓场景按 token 样式重试（origin 已含凭证则原样再试一次）
      const originUrl = gitRaw(dest, ['remote', 'get-url', 'origin']).out;
      let ok = false;
      if (originUrl.includes('@')) {
        const r = gitRaw(dest, ['fetch', '--filter=blob:none', '--quiet', 'origin', branch]);
        const shown = redact(r.all).trim();
        if (shown) console.log(shown);
        ok = r.code === 0;
      } else if (process.env.ATOMGIT_TOKEN) {
        for (const style of ['user', 'oauth2']) {
          const u = tokenUrl(originUrl, style);
          if (!u) break;
          console.log(`   匿名 fetch 失败，按 ATOMGIT_TOKEN（${style} 样式）重试…`);
          gitRaw(dest, ['remote', 'set-url', 'origin', u]);
          const r = gitRaw(dest, ['fetch', '--filter=blob:none', '--quiet', 'origin', branch]);
          const shown = redact(r.all).trim();
          if (shown) console.log(shown);
          if (r.code === 0) {
            ok = true;
            console.log(`   ✅ ${style} 样式凭证可用（origin 保留含 token 的 URL，勿把缓存目录带出机器/提交）`);
            break;
          }
          gitRaw(dest, ['remote', 'set-url', 'origin', originUrl]);
        }
      }
      if (!ok) {
        console.log(`   !! ${id} fetch 失败`);
        return false;
      }
    }
    // dirty 判定只看已跟踪文件（dump/dist/node_modules 等 untracked 产物属正常，不算改动、也不丢弃）
    if (gitRaw(dest, ['status', '--porcelain', '--untracked-files=no']).out) {
      console.log('   检测到本地未提交改动，全部丢弃');
    }
    if (gitRaw(dest, ['checkout', '--quiet', '-f', '-B', branch, `origin/${branch}`]).code !== 0) {
      console.log(`   !! ${id} 对齐 origin/${branch} 失败`);
      return false;
    }
    gitRaw(dest, ['branch', `--set-upstream-to=origin/${branch}`, branch]);
    return true;
  }

  if (existsSync(dest)) {
    console.log(`── ${id}: !! ${dest} 已存在但不是 git 仓库，跳过（请人工处理后重试）`);
    return false;
  }

  console.log(`── ${id}: blobless clone ${url}${cfgBranch ? ` (branch ${cfgBranch})` : ''} → ${dest}`);
  mkdirSync(destRoot(), { recursive: true });
  return cloneRepo(id, url, cfgBranch, dest);
}

// 供 check.mjs 调用：按项目 id 解析计划并同步单个项目；失败抛错（对齐旧 shSync 非零退出语义）
export function syncProject(id) {
  const [row] = resolvePlan('ids', [id]);
  if (!syncOne(row)) throw new Error(`prepare-repo: ${id} 同步失败（原因见上方输出）`);
  return row;
}

// ── CLI ──

function usage() {
  console.log('用法: node checks/repo-changes/prepare-repo.mjs [项目id... | --all | --print-plan [id...] | --print-dest-root]   （无参数=同步全部 incrementalCheck 项目）');
}

function main(argv) {
  let mode = 'incremental';
  let printPlan = false;
  const ids = [];
  for (const arg of argv) {
    if (arg === '-h' || arg === '--help') {
      usage();
      process.exit(0);
    } else if (arg === '--all') {
      mode = 'all';
    } else if (arg === '--print-dest-root') {
      console.log(destRoot());
      process.exit(0);
    } else if (arg === '--print-plan') {
      printPlan = true;
    } else if (arg.startsWith('-')) {
      console.error(`未知参数: ${arg}`);
      usage();
      process.exit(1);
    } else {
      ids.push(arg);
      mode = 'ids'; // 显式传 id 时 --all 让位于 id 列表
    }
  }
  if (spawnSync('git', ['--version'], { stdio: 'ignore' }).status !== 0) {
    console.error('错误: 需要 git，但 PATH 中未找到');
    process.exit(1);
  }
  if (!existsSync(CONFIG)) {
    console.error(`错误: 未找到 ${CONFIG}`);
    process.exit(1);
  }
  let plan;
  try {
    plan = resolvePlan(mode, ids);
  } catch (e) {
    console.error(e.message);
    process.exit(e.exitCode ?? 1);
  }
  if (printPlan) {
    for (const [id, url, branch] of plan) console.log(`${id}\t${url}\t${branch}`);
    process.exit(0);
  }

  let total = 0;
  let ok = 0;
  const failed = [];
  for (const row of plan) {
    total++;
    if (syncOne(row)) ok++;
    else failed.push(row[0]);
  }

  console.log('');
  if (failed.length) {
    console.log(`完成: 成功 ${ok}/${total}，失败项目: ${failed.join(' ')}（缓存目录 ${destRoot()}）`);
    process.exit(1);
  }
  console.log(`完成: ${total} 个项目已同步到 ${destRoot()}`);
}

// 直接执行时走 CLI；被 check.mjs import 时只导出函数
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
