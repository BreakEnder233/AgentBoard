# AgentBoard — AI 多任务与多仓库编排看板

基于 .NET 10 / C# 构建的本地 AI 开发任务编排与看板系统。不绑定任何单一 AI 运行环境（支持 **Paseo / DeepSeek Harness / Claude Code / Codex / Antigravity / 任意标准 MCP 客户端**），支持**无仓库启动**与**多仓库（Git / SVN / 纯目录 Directory × Isolated / InPlaceBackup 全 6 模式）隔离切换**。

## 一键安装与更新（仅需一个脚本）

```powershell
pwsh -File Install.ps1
```

> 若系统仅安装了 Windows PowerShell 5.1，也可以直接运行：`powershell -ExecutionPolicy Bypass -File Install.ps1`

脚本会自动完成：
1. 在用户目录初始化逐用户配置 `~/.agentboard/user-config.json`（**不修改也不污染任何目标项目目录**，方便直接分享本目录给同事）。
2. 构建统一前端（Web + MCP App）、Release 服务端与原生 `agentboard` CLI。
3. 将 `agentboard` CLI 安装至 `~/.agentboard/bin` 并注册到用户 `PATH`——AI 与终端默认采用 **CLI-First** 协议，通过 `agentboard schema` / `task` / `test` / `submit` / `wf` / `ext` / `wait` 等原生子命令直接驱动看板，无需注入庞大 MCP 工具集。
4. 自动探测本机已安装的 Harness（Antigravity / DeepSeek Harness / Paseo / Claude Code / Codex）并仅接入本机已安装的环境，同时在 `~/.agentboard/mcp-snippet.json` 生成通用 MCP 配置片段（含 Streamable HTTP 与 stdio 双模式，默认 `ui-only` 极薄壳）。
5. 启动或零中断热更新本地后台服务（默认监听 `http://127.0.0.1:18490`）。

### 常用可选参数

```powershell
# 仅启动核心服务，不自动接入任何 Harness 插件
pwsh -File Install.ps1 -Harness none

# 显式指定要接入的 Harness 及默认执行环境
pwsh -File Install.ps1 -Harness dsh,claude-code -DefaultAdapter deepseek-harness

# 安装并顺便登记/打开某个本地仓库（Git / SVN / 纯目录 Directory）
pwsh -File Install.ps1 -RepoRoot D:\Workspace\MyProject

# 卸载本地插件链接（保留 ~/.agentboard 历史数据）
pwsh -File Install.ps1 -Uninstall
```

## 多仓库隔离与无仓库启动

- **无仓库启动**：首次安装后可直接打开 `http://127.0.0.1:18490`，在欢迎页中「添加已有本地仓库（支持 Git / SVN / 纯目录 Directory，以及 Worktree/Isolated 与 InPlaceBackup 共 6 种模式）」或「新建本地 Git 仓库（自动 `git init` 并创建初始提交）」。
- **多仓库切换**：点击看板左上角仓库名称即可在多个已登记仓库间一键切换，后台其他仓库在跑的工单、合并与测试队列不会被打断。
- **数据严格隔离**：
  - 逐用户偏好、仓库列表、适配器连接与性能计划保存在 `~/.agentboard/`。
  - 每个仓库的 SQLite 数据库、附件、工单文档与日志默认隔离在 `~/.agentboard/repos/<repoId>/`（不污染目标项目目录）；若某项目在 `.agentboard.json` 中显式配置了 `dataDirectory` 或已存在旧版 `local/agent-board/agent-board.db`，系统会自动兼容沿用。

## 核心能力

- **多 Harness 统一调度**：内置 Paseo、Claude Code、Codex、Antigravity，并支持 DeepSeek Harness 等远程插件动态桥接注册；用户可在「仓库与逐用户配置 → 逐用户偏好」中切换默认执行环境（默认 `auto` 自动择优）。
- **组合筛选与多视图**：支持看板列视图、父子依赖树视图与时间-并行度趋势图。
- **树形标签与父子工单拆解**：支持树形类型标签、独立 `ParentTaskId` 进度条与多级防套娃保护。
- **托管测试队列与串行合并**：统一限制并发测试与 CPU 核数，支持干净提交结果复用到合并队列。
- **定时任务与性能计划**：支持固定间隔/Cron 定时建单、前置健康检查与分时段并发/CPU 性能计划。
- **统一前端与 MCP 能力**：Web 浏览器版与 MCP App 侧边栏共用 `McpAppUi` 前端源码，并对外提供标准 `/mcp` Streamable HTTP 与 `--mcp-stdio` 接口。
- **多 VCS 隔离与诚实回滚**：全面支持 **Git（Worktree / InPlaceBackup）、SVN（Isolated / InPlaceBackup）与纯目录 Directory（Isolated / InPlaceBackup）** 6 种隔离模式；仓外 Delta+CAS 检查点在遇人工未登记分叉修改时默认 `409 WORKSPACE_DIVERGED` 保护人工劳动。
- **阿拉克涅标准协作协议（`agentboard.collab/1`）与受控扩展（`agentboard.extensions/1`）**：支持工单级乐观并发（`--if-revision` 禁止静默覆盖）、`--key` 24h 幂等重放与四态正交回执、`--brief` 精简输出、离线 `agentboard schema` 自省、SSE `Follow Agent` 无打扰跟随、运行中 `msg steer` 步骤边界插话、SET 因果归因与 MDL 教训晋升，以及封闭 Schema `plan -> run -> verify` 受控扩展。
- **自主优化循环与双独立评审工作流**：内置 `builtin:dual-review-loop` 与 `builtin:autonomous-opt-loop`，支持并发只读双审、全 VCS 仓外检查点回滚、独占宿主资源锁、Token/成本硬预算熔断与分轮 KPI 账本，详见 [多轮自主优化循环与双独立评审工作流使用指南](Docs/autonomous-optimization-workflow.md)。

## 协议规范、接口追踪与基准文档

- **协作协议标准**：[AgentBoard 阿拉克涅标准协作协议规范（`agentboard.collab/1` & `agentboard.extensions/1`）](Docs/protocols/arachne-collab-protocol.md)
- **IEEE 接口规格追踪三联文档**：[接口需求（IRS）](Docs/interfaces/requirements.md) ｜ [接口设计（IDD）](Docs/interfaces/design.md) ｜ [验证追踪矩阵（V&V）](Docs/interfaces/verification.md)
- **效能基准方法论**：[Model × Harness 双因素效能基准方法论](Docs/benchmarks/two-factor-harness-benchmark.md)
- **架构调研归档**：[AvroraCL/Arachne AI 协作架构深度剖析与落地总览](Docs/references/arachne-ai-collaboration-study.md)
