# AgentBoard 开发、推送与热更新规范

- **测试与交付闭环（强制）**：每次对本仓库完成修改并跑通测试后，**必须依次执行提交推送远端与本机热更新**，确保远端代码与本机后台服务/插件保持一致：
  1. **运行测试（Debug 配置）**：
     ```powershell
     dotnet test AgentBoard.sln -c Debug
     ```
     （由于后台 `AgentBoard.Server` 正在占用 `bin/Release`，日常测试统一使用 `-c Debug`。）
  2. **提交并推送远端**：确认工作区变更无误后提交并执行 `git push` 推送至远端分支（如 `origin main`）。
  3. **执行热更新**：运行仓库根目录下的热更新脚本完成前端构建、Release 无锁腾挪编译、各 Harness 插件同步、后台服务平滑切换及 Paseo 插件热重载（严禁手动编译覆盖被旧进程占用的 `bin/Release`）：
     ```powershell
     pwsh -File HotUpdate.ps1
     ```
     （`HotUpdate.ps1` 会转发至 `Install.ps1`，在 `paseo-agent-board` 已安装时同步触发 `paseo plugin reload paseo-agent-board`。）
- **前端源码位置**：看板 Web 版与 Antigravity MCP App 侧边栏共用 `McpAppUi/src/`，构建输出到 `Src/AgentBoard.Server/wwwroot/`（`HotUpdate.ps1` / `Install.ps1` 会自动构建）。
