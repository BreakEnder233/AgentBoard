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
- **多 Harness 同步规范（强制）**：凡涉及 `IHarnessAdapter` 或任何 Harness 运行环境能力改动（如拉起、原地追发消息、状态查询、取消、归档、合入标记、提示词策略、桥接端点），**必须同步落到全部已支持的 Harness**（Antigravity、Paseo、DeepSeek Harness / `RemoteBridge` + `dsh-agent-board`、Claude Code、Codex），除非目标 Harness 客观上不提供对应能力（须明确说明原因并保证安全降级）。
- **全 VCS 模式同步规范（强制）**：凡涉及工作区隔离、基线/候选快照、改动枚举、Diff/审阅、范围/测试/交付门禁、回滚清理或提示词与工具契约的改动，**必须在全部已支持的版本控制模式与隔离策略下同步支持**——包括 Git（`Worktree` / `InPlaceBackup`）、SVN（`Isolated` / `InPlaceBackup`）与纯目录 `Directory`（`Isolated` / `InPlaceBackup`），禁止将 `git` 命令或 `git diff` 当作唯一代码路径；若某项能力在非 Git 或 `InPlaceBackup` 模式下客观上不存在（如本地分支推送），须明确说明原因、保证安全降级或显式返回结构化错误，并补齐非 Git / `InPlaceBackup` 单元测试覆盖。
- **Windows 外部进程单测规范（防 CI 超时抖动）**：编写涉及外部子进程启动的测试（如 `CliHarnessAdapter`）时，Windows 下**禁止直接冷启动 `powershell.exe`**（Windows PowerShell 5.1 在 GitHub Actions 2 核 Runner 高并发测试中冷启动极易超过 10s 导致间歇性超时失败）。优先使用轻量级 `.cmd` 批处理脚本捕获参数/输出（毫秒级完成）；确需 PowerShell 处理 UTF-8/stdin 时优先探测 `pwsh`，且轮询等待须同时确认进程已退出并预留充足超时（≥20s）。
- **正式发版流程（GitHub Release）**：日常推送 `origin main` 与 `HotUpdate.ps1` 仅更新主干代码与本机服务，不会自动发布新版本。需发布新版本时：更新 `Directory.Build.props` 中的 `<VersionPrefix>` → 通过 `dotnet test AgentBoard.sln -c Debug` → 提交推送 `origin main` → 创建并推送附注标签 `git tag -a vX.Y.Z -m "Release vX.Y.Z"` 与 `git push origin vX.Y.Z`（触发 `.github/workflows/release.yml` 自动打包发布）→ 执行 `pwsh -File HotUpdate.ps1` 同步本机版本号。
