# AgentBoard — AI 多任务依赖编排看板

基于 .NET 10 / C# 构建的本地 AI 开发任务调度与看板系统，底层独立于单一 AI 工具，原生深度集成 Antigravity，并预留 Claude Code / Codex 等 CLI 适配器接口。

## 核心能力

- **优先级与前置依赖（DAG）**：支持单条或批量创建带前置依赖关系的工单（自动环检测）；前置工单合入主分支后自动解锁并调度下游任务。
- **独立 Worktree 与串行合并队列**：开发任务在短路径独立 Worktree 中进行，完成后由全局串行合并队列在独立 `_merge` 目录执行 rebase、运行仓库验证命令并自动推送 `main`，记录合入 `commit hash`，绝不改动或破坏主工作区的未提交代码。
- **仅制定方案（Plan-only）模式**：激活后不提前占 Worktree，仅拉起交互式会话输出方案并暂停于 `PlanReady`，直到你亲自进入对应会话确认开工（或看板点击批准），再领用最新主干 Worktree 开发并走完合并流程。
- **支持讨论后由 AI 直接建单**：通过内置 MCP 工具 `board_create_task` 和 `board_create_task_batch`，和 AI 讨论完设计即可让它直接拆成带依赖关系的工单写入看板。
- **可控的撤销策略**：撤销未完成工单时，可选择下游任务保持阻塞、解除依赖自动解锁，或连带取消全部下游，并可选清理 Worktree。

## 快速开始

### 1. 构建并运行测试

```powershell
dotnet build Tools/AgentBoard/AgentBoard.sln
dotnet test Tools/AgentBoard/AgentBoard.sln
```

### 2. 启动本地看板服务（默认仅绑定 `127.0.0.1:18490`）

```powershell
dotnet run --project Tools/AgentBoard/Src/AgentBoard.Server -- --repo d:\Workspace\GalaxyBox --host 127.0.0.1 --port 18490
```

启动后在浏览器打开 `http://127.0.0.1:18490` 即可使用看板。

> 如果已安装 Antigravity 插件，点开左侧边栏的 **AgentBoard** 时会自动在后台拉起该服务并完成握手，无需每次手动启动。

### 3. 安装 Antigravity 插件（支持侧边栏面板、所有会话建单与自动刷新连接）

将 `Tools/AgentBoard/plugin/` 目录复制到 `~/.gemini/config/plugins/agent-board/`（需先执行 `dotnet build Tools/AgentBoard/AgentBoard.sln -c Release`）。

启用后：
- Antigravity 每次启动该 MCP 桥接时，会自动确保后台服务运行，并向 `http://127.0.0.1:18490/api/adapters/antigravity/handshake` 上报最新的语言服务器端口与令牌，彻底解决重启 Antigravity 后端口变化的问题。
- 可在 Antigravity 左侧边栏或右侧辅助面板 `+` 菜单直接打开 **AgentBoard** 看板，也可以在任意对话中让 AI 帮你拆解并创建带依赖关系的工单。

### 4. 接入其他 AI 工具（Claude Code / Codex 等）

任意支持 HTTP MCP 的工具可直接配置 MCP 端点 `http://127.0.0.1:18490/mcp`；仅支持 stdio MCP 的工具可使用桥接命令：

```powershell
dotnet Tools/AgentBoard/Src/AgentBoard.Server/bin/Release/net10.0/AgentBoard.Server.dll --mcp-stdio --auto-start --repo d:\Workspace\GalaxyBox --server-url http://127.0.0.1:18490
```

## 仓库配置文件（`.agentboard.json`）

在目标仓库根目录放置 `.agentboard.json` 即可配置主分支名、远端名、自动推送开关、并发上限、Worktree 根路径与合并前验证命令（支持按工单选择不同 `verifyPresets`）。
