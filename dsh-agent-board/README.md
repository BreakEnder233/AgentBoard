# dsh-agent-board

DeepSeek Harness Desktop（`0.2.1-rc.5` 及以上）插件，用于无缝对接本地 **AgentBoard** 任务编排看板：

1. **远程桥接适配器（`deepseek-harness`）**：插件启动后自动向本地 `AgentBoard.Server` 注册并保活，承接 AgentBoard 派发的会话启动、会话专属模型切换、状态查询、取消、归档、按工单反查与合入标记。
2. **`agentboard` CLI 状态检测**：自去 MCP 迁移后，DSH 内的 Agent 直接通过 `agentboard` CLI 与看板交互（`cordis.patch.yml` 不再注入 `@deepseek-ai/dsh-mcp-client`）；插件会检测 `PATH` 与 `~/.agentboard/bin` 中的 `agentboard` 可执行文件与版本号，并在状态接口及顶栏展示 **“CLI 已就绪”**（绿色）或 **“CLI 未安装”**（黄色）。
3. **内置 AgentBoard 看板面板**：在 DSH 左侧边栏挂载 **AgentBoard** 图标入口与主视图区，通过同源反向代理绕过 `dsh-app://app/` 混合内容限制，完整支持实时 SSE 刷新，并在顶部提供桥接状态条与一键重连/刷新模型按钮。
4. **零第三方 npm 运行时依赖**：全部基于 DSH 内置 Node 24 标准库编写，无需 `npm install`。

> 版本兼容说明：`package.json` 的 `engines.dsh` 已收紧为 `>=0.2.1-rc.5`（已在 DSH Desktop `0.2.1-rc.5` 实测通过）。低于 `0.2.1-rc.5` 的版本未经验证，可能存在 `webServer` 前缀匹配或 `sidebar.panellist` 插槽契约差异。
>
> **旧用户更新提示**：如果你此前使用过注入 `mcp-agent-board`（`@deepseek-ai/dsh-mcp-client`）的旧版本插件，更新本插件后**必须彻底退出（含系统托盘）再重新启动 DeepSeek Harness Desktop**，以便从运行时完全卸载旧版 MCP 客户端插件。

## 安装与卸载

在 PowerShell 中运行同目录的 `InstallLocal.ps1`（无需管理员权限，通过目录联接挂载到 `~/.dsh/profiles/desktop`）：

```powershell
# 安装插件
powershell -ExecutionPolicy Bypass -File .\InstallLocal.ps1 -Action install

# 查看安装状态
powershell -ExecutionPolicy Bypass -File .\InstallLocal.ps1 -Action status

# 卸载插件
powershell -ExecutionPolicy Bypass -File .\InstallLocal.ps1 -Action uninstall
```

如需安装到自定义的 DSH Profile 目录，可传入 `-ProfileDir` 参数：

```powershell
powershell -ExecutionPolicy Bypass -File .\InstallLocal.ps1 -Action install -ProfileDir "C:\Users\<用户名>\.dsh\profiles\desktop"
```

安装完成后，**请彻底退出（含系统托盘）并重启 DeepSeek Harness Desktop** 使插件生效。

## 环境变量配置

| 变量名 | 默认值 | 说明 |
| --- | --- | --- |
| `AGENTBOARD_SERVER_URL` | `http://127.0.0.1:18490` | 本地 `AgentBoard.Server` 监听地址 |
| `AGENTBOARD_ADAPTER_NAME` | `deepseek-harness` | 向 AgentBoard 注册的适配器标识名 |
| `AGENTBOARD_DISPLAY_NAME` | `DeepSeek Harness` | 在 AgentBoard 看板中显示的适配器名称 |
| `AGENTBOARD_REGISTER_INTERVAL_MS` | `30000` | 自动重连与保活间隔（毫秒，最小 5000） |

## 验证连接

1. 确认已安装 `agentboard` CLI（位于 `~/.agentboard/bin` 或系统 `PATH` 中，可通过仓库根目录 `Install.ps1` / `HotUpdate.ps1` 安装）。
2. 启动本地 `AgentBoard.Server`（默认监听 `http://127.0.0.1:18490`）。
3. 启动或彻底重启 DeepSeek Harness Desktop。
4. 在左侧边栏点击 **AgentBoard**：
   - 顶部状态栏应显示绿色圆点 **“桥接已连接”**、模型数量及绿色徽标 **“CLI 已就绪”**。
   - 下方内嵌看板可直接浏览工单，并在设置/运行环境列表中看到 **DeepSeek Harness**（`deepseek-harness`）。
5. 如先开了 DSH 后启动 AgentBoard 或刚安装 `agentboard` CLI，可等待自动刷新，或直接点击顶部 **“重新注册 / 刷新模型”** 立即生效。

## 运行自动化测试

```powershell
node --test test/*.test.mjs
```

## 常见问题

- **侧边栏没有出现 AgentBoard 入口**：请确认已彻底退出（含系统托盘）并重新启动 DeepSeek Harness Desktop，运行 `InstallLocal.ps1 -Action status` 确认三项均为 `True`。
- **更新后仍看到旧版 `mcp-agent-board` 工具**：Cordis 在进程内保留已加载插件直到重启，请**彻底退出（含系统托盘）再重启 DeepSeek Harness Desktop** 卸载旧 MCP 插件。
- **顶栏显示“CLI 未安装”**：将鼠标悬停在顶栏的 CLI 状态徽标上可查看详细原因（或访问 `/api/agent-board/status` 查看 `cliError`）；请重新运行 AgentBoard 根目录 `Install.ps1` 或 `HotUpdate.ps1` 将 `agentboard` 安装至 `~/.agentboard/bin`（或加入系统 `PATH`），然后点击“重新注册 / 刷新模型”。
- **面板显示“无法连接到本地 AgentBoard 服务”**：确认 `AgentBoard.Server` 已启动且端口与 `AGENTBOARD_SERVER_URL` 一致，然后点击页面中的“立即重试”或顶栏“刷新看板”。
- **派发任务时未切到指定模型**：插件会优先按 `provider/model` 或裸 `modelId` 匹配 DSH 模型目录；若当前 DSH 未配置对应模型，会自动记录告警日志并安全降级为当前默认模型，不会中断任务启动。
