# AgentBoard 开发与热更新规范

- **热更新插件与后台服务**：修改 `Tools/AgentBoard` 下任意前端（`McpAppUi/`）或后端（`Src/`）代码并完成测试后，直接运行热更新脚本即可完成构建、插件同步与无损平滑切换（不要手动去编译覆盖被旧进程占用的 `bin/Release`）：
  ```powershell
  pwsh -File Tools/AgentBoard/HotUpdate.ps1
  ```
- **前端源码位置**：看板 Web 版与 Antigravity MCP App 侧边栏共用 `Tools/AgentBoard/McpAppUi/src/`，构建输出到 `Src/AgentBoard.Server/wwwroot/`（`HotUpdate.ps1` 会自动构建）。
- **测试命令**：
  ```powershell
  dotnet test Tools/AgentBoard/AgentBoard.sln -c Debug
  ```
  （若当前 `AgentBoard.Server` 正在运行并占用 `bin/Release`，测试请使用 `-c Debug`；最终发布由 `HotUpdate.ps1` 自动无锁腾挪并构建 `Release`。）
