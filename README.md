# AgentBoard — AI 多任务依赖编排看板

基于 .NET 10 / C# 构建的本地 AI 开发任务调度与看板系统，面向 Antigravity 深度集成，同时保留扩展其他 CLI 运行环境的能力。

## 核心能力

- **组合筛选与时间视图**：支持按时间范围（今天 / 近 7 天 / 近 30 天 / 自定义，默认仅过滤已终结列以避免隐藏活跃老单）、树形类型标签（含子标签联动）与关键词即时筛选。
- **阶段耗时记录与时间-并行度图**：每次状态切换与重试都记录精确的 `TaskStageSpans` 耗时段，内置**时间-并行度趋势图 + 工单阶段甘特条 + 阶段耗时统计**。
- **树形工单类型标签 + 独立父子工单拆解**：
  - `Tags` 树形表支持新建、重命名、调父级、配色与删除策略（子标签上移或级联删除），并可附带默认模型、默认验证预设与附加提示词指引。
  - `ParentTaskId` 独立表达母单 -> 子单拆解关系，自带最大嵌套深度与子单数防套娃保护，并提供**父子依赖树视图**。
- **模型表选择器与前置单搜索**：手动开单与编辑弹窗内置按环境联动的模型选择器（支持 Antigravity 官方档位、`.agentboard.json` 配置、握手同步与自定义持久化模型表）以及可搜索的前置任务选择器。
- **限时协作等待与防死锁唤醒**：Agent 可调用 `board_wait_tasks` 进入 `Waiting` 状态（**临时释放并发执行槽**，默认超时 5 分钟、最大 1 小时），支持等待目标完成/失败、收到紧急消息、超时自动唤醒以及**从看板 UI 一键“强制唤醒会话”**。
- **双成果交付方式 & Git 提交检查**：支持 `AutoMerge=true`（串行验证合入主干）与 `AutoMerge=false`（仅保留任务分支待母单或人工验收），并提供只读 `board_inspect_task_commits` 检查分支提交与改动统计。
- **持久化工单信箱（紧急协调）**：支持人与 Agent 通过工单发送/查阅持久化消息；等待中实时唤醒、超时固定吐出未读消息、提交合入前自动拦截未确认的 `Instruction` 指令。
- **定时任务自动建单与防重警告**：支持固定时间间隔与标准 5 段 Cron 表达式（按本机时间）定时自动创建工单；只要本地服务持续运行即可按时触发，若同个定时任务的上次工单尚未完成，系统会自动拦截本次建单并在看板顶部、顶栏按钮及对应阻塞工单卡片上显示醒目警告标识。
- **统一前端 & 运维巡检**：Web 浏览器版与 Antigravity 侧边栏 MCP App 共用同一套 TypeScript 前端源码；支持运行期暂停派发、动态调并发上限、僵死会话空闲预警与残留 Worktree 一键扫描清理。

## 快速开始

### 1. 构建统一前端、编译与测试

```powershell
Set-Location Tools/AgentBoard/McpAppUi
npm ci
npm run build
Set-Location ../../..

dotnet build Tools/AgentBoard/AgentBoard.sln -c Release
dotnet test Tools/AgentBoard/AgentBoard.sln
```

### 2. 一键零中断热更新（构建 + 同步插件 + 平滑切换本地后台服务）

```powershell
pwsh -File Tools/AgentBoard/HotUpdate.ps1
```

浏览器访问 `http://127.0.0.1:18490`，或在 Antigravity 侧边栏打开 **AgentBoard** 即可使用。
