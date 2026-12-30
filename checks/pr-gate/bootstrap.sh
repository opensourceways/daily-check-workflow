# pr-gate.sh —— PR 门禁入口脚本（放在待检项目内，由项目 CI 在 PR 时执行，工作目录须为待检项目根）。
#
# 流程：clone 门禁脚本仓库（daily-check-workflow 镜像）→ 把 checks/pr-gate/ 复制到待检项目根
# 的 .pr-gate-checks/，并把 projects.config.json 一并复制进该目录（脚本查找配置的第一优先级就是
# 脚本所在目录，放这里可免污染待检项目根）→ 逐个运行各维度检查，任一维度存在硬性错误则整体退出 1。
# set -u

GATE_REPO="https://github.com/opensourceways/daily-check-workflow.git" # TODO: 替换为 daily-check-workflow 的实际地址
GATE_HOME="/opt/cached_resources/tools/scripts/test-ci" # 门禁仓库本地 clone 目录
CHECK_DIR=".pr-gate-checks"                             # 复制到待检项目根的门禁目录
CHECK_SCRIPTS="check-robots.mjs check-new-page-tdk.mjs" # 依次执行的维度脚本

# export PATH="$PATH:$(npm prefix -g 2>/dev/null)/bin:$HOME/.npm-global/bin"
export PATH=$PATH:~/.npm-global/bin
mkdir -p ~/.npm-global/lib ~/.npm-global/bin
# 设置缓存目录
npm config set cache /npmcache
npm config set prefix '~/.npm-global'
npm config set registry https://repo.huaweicloud.com/repository/npm/
node -v

# 每次重新拉取最新门禁脚本，先删旧 clone 避免残留
rm -rf "$GATE_HOME"
git clone "$GATE_REPO" "$GATE_HOME"

# echo "安装codegraph并初始化"
# npx @colbymchenry/codegraph init

# 待检仓库可能是浅检出（depth=1）：check-new-page-tdk 需要将最新提交与第一父提交对比，先补深历史
if [ -f .git/shallow ]; then
  git fetch --deepen 2 || true
fi

# 清空重建门禁目录：cp -r 在目标目录已存在时会把源目录整体挪进去（产生嵌套），所以先 rm 再按"内容"复制
rm -rf "$CHECK_DIR"
mkdir -p "$CHECK_DIR"
cp -r "$GATE_HOME/checks/pr-gate/." "$CHECK_DIR/"
# 配置随门禁目录走：脚本按 --config > .pr-gate-checks/ 内 > 项目根 > 仓库根 的顺序查找
cp "$GATE_HOME/projects.config.json" "$CHECK_DIR/"

# 依次执行各维度；不因单维度过早退出，跑完全部再汇总拦截结果
RESULT=0
for script in $CHECK_SCRIPTS; do
  echo "===== PR 门禁: $script ====="
  node "$CHECK_DIR/$script"
  code=$?
  if [ "$code" -ne 0 ]; then
    echo "[$script] ❌ 未通过（退出码 $code）"
    RESULT=1
  else
    echo "[$script] ✅ 通过"
  fi
done
exit "$RESULT"