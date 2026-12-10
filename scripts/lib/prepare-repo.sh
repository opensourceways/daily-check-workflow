#!/usr/bin/env bash
# prepare-repo.sh — 项目源码仓本机同步（incrementalCheck 项目本机构建/分析构建结果的前置准备，如 openGauss-portal）
#
# 行为（destination 默认 /tmp/.cache/geo-bot/projects/<项目id>/，可用 DAILY_CHECK_REPOS 环境变量覆盖）：
#   - 本机不存在 → blobless clone（git clone --filter=blob:none：只拉 commit/tree 元数据、blob 按需取；
#     区别于 link-scan 的一次性临时浅克隆——持久缓存不能带 --depth，否则后续增量 fetch 历史不可用）
#   - 仓库已存在 → 按目标分支增量 fetch（带 blob:none；勿 pull——rebase/merge 会按需拉 blob，检测新提交无需内容成本）
#     → 工作区未提交改动全部丢弃（默认不该有）→ checkout -f -B 强制对齐远端 tip
#   - 目标分支 = projects.config.json 项目顶层 branch 字段，未配置取远端默认分支
#
# 约定：
#   - 仓库地址唯一数据源为根 projects.config.json 的 repo；gitcode 匿名 git 传输 401 不可用，
#     一律按 owner/repo 改写为 AtomGit 同名镜像（与 link-scan.mjs 的 atomGitMirrorUrl 同口径）
#   - 凭证：默认匿名（公开仓）；clone/fetch 匿名失败且配置 ATOMGIT_TOKEN 时按
#     「token 作用户名」「oauth2:token」两种样式降级重试（与 link-scan.mjs 同口径；重试成功后
#     缓存仓 origin 保留含 token 的 URL 以便后续 ls-remote/fetch 直连，报错输出统一脱敏，
#     缓存目录勿带出机器/提交）
#   - GIT_LFS_SKIP_SMUDGE=1 跳过 LFS smudge（镜像仓 LFS 对象拉不到，见 link-scan.mjs 注释）；
#     确需真实 LFS 文件时在仓内自行 git lfs pull
#   - 单项目失败不中断其余，末尾汇总；退出码 0=全部成功 / 1=有失败 / 2=id 未登记等配置问题
#
# 用法：
#   scripts/lib/prepare-repo.sh                      # 同步全部 incrementalCheck 项目（默认）
#   scripts/lib/prepare-repo.sh openGauss-portal     # 指定项目（可多个，id 大小写不敏感）
#   scripts/lib/prepare-repo.sh --all                # 全部已登记项目
#   scripts/lib/prepare-repo.sh --print-plan [id...] # 只输出计划不执行：id<TAB>镜像URL<TAB>branch（供 check-repo-changes 等机器调用）
#   scripts/lib/prepare-repo.sh --print-dest-root    # 只输出缓存根目录

set -u -o pipefail

usage() {
  echo "用法: $0 [项目id... | --all | --print-plan [id...] | --print-dest-root]   （无参数=同步全部 incrementalCheck 项目）"
}

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
CONFIG="$ROOT_DIR/projects.config.json"
DEST_ROOT="${DAILY_CHECK_REPOS:-/tmp/.cache/geo-bot/projects}"

export GIT_TERMINAL_PROMPT=0 GIT_LFS_SKIP_SMUDGE=1

for cmd in git node; do
  command -v "$cmd" >/dev/null 2>&1 || { echo "错误: 需要 $cmd，但 PATH 中未找到"; exit 1; }
done
[ -f "$CONFIG" ] || { echo "错误: 未找到 $CONFIG"; exit 1; }

mode="incremental"
print_plan=0
ids=()
for arg in "$@"; do
  case "$arg" in
    -h | --help)
      usage
      exit 0
      ;;
    --all) mode="all" ;;
    --print-dest-root)
      echo "$DEST_ROOT"
      exit 0
      ;;
    --print-plan) print_plan=1 ;;
    -*)
      echo "未知参数: $arg"
      usage
      exit 1
      ;;
    *)
      ids+=("$arg")
      mode="ids"
      ;;
  esac
done
# 显式传 id 时 --all 让位于 id 列表（上面已置 mode=ids）

# ── 从 projects.config.json 解析待同步项目 → “id<TAB>AtomGit镜像URL<TAB>branch” ──
ids_csv=""
if ((${#ids[@]})); then
  ids_csv="$(IFS=,; echo "${ids[*]}")"
fi

plan="$(
  PICK_MODE="$mode" PICK_IDS="$ids_csv" CONFIG_PATH="$CONFIG" node --input-type=module - <<'NODE_EOF'
import { readFileSync } from "node:fs";

const projects = JSON.parse(readFileSync(process.env.CONFIG_PATH, "utf8")).projects;

// gitcode 对匿名 git 传输 401，克隆一律走 AtomGit 同名镜像（同 link-scan.mjs atomGitMirrorUrl）
function atomGitMirror(repoUrl) {
  try {
    const segs = new URL(repoUrl).pathname.replace(/\.git$/i, "").split("/").filter(Boolean);
    if (segs.length >= 2) return `https://atomgit.com/${segs[segs.length - 2]}/${segs[segs.length - 1]}`;
  } catch {
    /* 非标准 URL 退回原地址 */
  }
  return repoUrl;
}

const mode = process.env.PICK_MODE;
let picked = [];
if (mode === "incremental") {
  picked = projects.filter((p) => !!p.incrementalCheck);
  if (!picked.length) {
    console.error("projects.config.json 中没有 incrementalCheck 项目（可显式传项目 id 或 --all）");
    process.exit(1);
  }
} else if (mode === "all") {
  picked = projects;
} else {
  for (const raw of (process.env.PICK_IDS || "").split(",").map((s) => s.trim()).filter(Boolean)) {
    const hit = projects.find((p) => p.id.toLowerCase() === raw.toLowerCase());
    if (!hit) {
      console.error(`未知项目 id: ${raw}`);
      process.exitCode = 2;
      continue;
    }
    picked.push(hit);
  }
}
for (const p of picked) {
  // branch：顶层 branch 优先；incrementalCheck 对象形态可覆盖（两者皆无 = 远端默认分支）
  const branch = (p.incrementalCheck && typeof p.incrementalCheck === "object" && p.incrementalCheck.branch) || p.branch || "";
  console.log(`${p.id}\t${atomGitMirror(p.repo)}\t${branch}`);
}
NODE_EOF
)"
status=$?
if ((status != 0)); then
  exit "$status"
fi

if ((print_plan)); then
  echo "$plan"
  exit 0
fi

# ── 逐项目克隆/更新 ──

# ATOMGIT_TOKEN 凭证降级（与 link-scan.mjs 同口径：Gitea 系格式未定死，两种都试）：
# user 样式 = token 作用户名；oauth2 样式 = oauth2:token。仅在匿名失败且配置了 token 时使用。
token_url() { # $1=基础URL $2=样式 user|oauth2
  local t="${ATOMGIT_TOKEN:-}"
  [ -n "$t" ] || return 1
  case "$2" in
    user) printf '%s' "${1/https:\/\//https://${t}@}" ;;
    oauth2) printf '%s' "${1/https:\/\//https://oauth2:${t}@}" ;;
    *) return 1 ;;
  esac
}

# 凭证 URL 的 git 报错会回显带 token 的地址，统一脱敏后再透出
redact() { sed -E 's#(https://)[^@/[:space:]]+@#\1***@#g'; }

clone_repo() { # $1=id $2=url $3=branch $4=dest；返回 0=成功
  if git clone --filter=blob:none ${3:+--branch "$3"} "$2" "$4"; then
    return 0
  fi
  rm -rf "$4"
  if [ -z "${ATOMGIT_TOKEN:-}" ]; then
    echo "   !! $1 clone 失败（匿名不可读；若为受限仓请设置 ATOMGIT_TOKEN）"
    return 1
  fi
  local style u
  for style in user oauth2; do
    u="$(token_url "$2" "$style")" || return 1
    echo "   匿名 clone 失败，按 ATOMGIT_TOKEN（${style} 样式）重试…"
    if git clone --filter=blob:none ${3:+--branch "$3"} "$u" "$4" 2>&1 | redact; then
      echo "   ✅ ${style} 样式凭证 clone 成功（注意：缓存仓 origin 保留了含 token 的 URL，勿把缓存目录带出机器/提交）"
      return 0
    fi
    rm -rf "$4"
  done
  echo "   !! $1 clone 失败（匿名与两种 token 样式均不可读）"
  return 1
}

sync_one() {
  local id="$1" url="$2" branch="$3"
  local dest="$DEST_ROOT/$id"

  if [ -d "$dest/.git" ]; then
    # 未配置目标分支 → 沿用当前检出分支
    if [ -z "$branch" ]; then
      branch="$(git -C "$dest" symbolic-ref --quiet --short HEAD || true)"
      if [ -z "$branch" ]; then
        echo "── ${id}: !! ${dest} 处于 detached HEAD 且未配置 branch，跳过"
        return 1
      fi
    fi
    echo "── ${id}: 更新已有仓库 ${dest} (origin/${branch})"
    # config repo 与缓存 origin 指向不同仓（换源：项目迁仓、或测试重定向到 fork）→ 先切 URL 再 fetch；
    # 否则 fetch 打在旧仓，新仓独有分支必报 "couldn't find remote ref"。
    # 归一化比较（origin 可能带 token 凭证、带 .git 尾缀），换源后 fetch 的匿名失败仍走下方 token 降级重试
    local origin_norm url_norm
    origin_norm="$(git -C "$dest" remote get-url origin 2>/dev/null || true)"
    origin_norm="${origin_norm#*://}"; origin_norm="${origin_norm#*@}"; origin_norm="${origin_norm%.git}"
    url_norm="${url#*://}"; url_norm="${url_norm#*@}"; url_norm="${url_norm%.git}"
    if [ -n "$origin_norm" ] && [ -n "$url_norm" ] && [ "$origin_norm" != "$url_norm" ]; then
      echo "   config 已换源 → set-url：${origin_norm} ⇒ ${url_norm}（含凭证的原 origin 不回显）"
      git -C "$dest" remote set-url origin "$url"
    fi
    if ! git -C "$dest" fetch --filter=blob:none --quiet origin "$branch"; then
      # 匿名 fetch 失败：受限仓场景按 token 样式重试（origin 已含凭证则原样再试一次）
      local origin_url u style ok=0
      origin_url="$(git -C "$dest" remote get-url origin)"
      if [[ "$origin_url" == *@* ]]; then
        git -C "$dest" fetch --filter=blob:none --quiet origin "$branch" 2>&1 | redact && ok=1
      elif [ -n "${ATOMGIT_TOKEN:-}" ]; then
        for style in user oauth2; do
          u="$(token_url "$origin_url" "$style")" || break
          echo "   匿名 fetch 失败，按 ATOMGIT_TOKEN（${style} 样式）重试…"
          git -C "$dest" remote set-url origin "$u"
          if git -C "$dest" fetch --filter=blob:none --quiet origin "$branch" 2>&1 | redact; then
            ok=1
            echo "   ✅ ${style} 样式凭证可用（origin 保留含 token 的 URL，勿把缓存目录带出机器/提交）"
            break
          fi
          git -C "$dest" remote set-url origin "$origin_url"
        done
      fi
      if [ "$ok" != 1 ]; then
        echo "   !! ${id} fetch 失败"
        return 1
      fi
    fi
    # dirty 判定只看已跟踪文件（dump/dist/node_modules 等 untracked 产物属正常，不算改动、也不丢弃）
    if [ -n "$(git -C "$dest" status --porcelain --untracked-files=no 2>/dev/null)" ]; then
      echo "   检测到本地未提交改动，全部丢弃"
    fi
    if ! git -C "$dest" checkout -f -B "$branch" "origin/$branch" --quiet; then
      echo "   !! ${id} 对齐 origin/${branch} 失败"
      return 1
    fi
    git -C "$dest" branch --set-upstream-to="origin/$branch" "$branch" >/dev/null 2>&1 || true
    return 0
  fi

  if [ -e "$dest" ]; then
    echo "── ${id}: !! ${dest} 已存在但不是 git 仓库，跳过（请人工处理后重试）"
    return 1
  fi

  echo "── ${id}: blobless clone ${url}${branch:+ (branch ${branch})} → ${dest}"
  mkdir -p "$DEST_ROOT" || return 1
  clone_repo "$id" "$url" "$branch" "$dest"
}

total=0
ok=0
failed=()
while IFS=$'\t' read -r id url branch; do
  [ -n "$id" ] || continue
  ((total++))
  if sync_one "$id" "$url" "${branch:-}"; then
    ((ok++))
  else
    failed+=("$id")
  fi
done <<<"$plan"

echo
if ((${#failed[@]})); then
  echo "完成: 成功 ${ok}/${total}，失败项目: ${failed[*]}（缓存目录 ${DEST_ROOT}）"
  exit 1
fi
echo "完成: ${total} 个项目已同步到 ${DEST_ROOT}"
