---
name: agent-board
description: 使用 AgentBoard 看板 MCP 工具管理开发工单：和用户讨论后创建单个或带依赖/父子关系的批量工单、管理树形类型标签、查询看板与时间并行度、执行 PlanOnly/AutoImplement/分支交付工单、限时等待子单、检查提交情况以及通过工单信箱紧急协调。
---

# AgentBoard 协作规范

## 连接检查与本地更新

如果发现看板中的 `antigravity` 运行环境显示“未连接 / 未就绪”，注意 `ANTIGRAVITY_LS_ADDRESS` 与 `ANTIGRAVITY_CSRF_TOKEN` 仅存在于 Antigravity 对话 Agent 的执行环境中（外部系统终端无法获取）。请在当前 Antigravity 对话中以**绝对路径**执行同步脚本（若本机未安装 `pwsh`，改用 `powershell -File`）：

```powershell
pwsh -File "<仓库绝对路径>/Tools/AgentBoard/SyncAntigravity.ps1"
```

执行后可调用 `POST http://127.0.0.1:18490/api/adapters/antigravity/probe` 验证探活返回 `connected: true`。

修改 `Tools/AgentBoard` 代码后，可执行一键零中断热更新脚本构建前端与 Release 服务端、同步插件并平滑切换后台 `--daemon`（自动等待合并/测试队列排空、保留所有总单 `--wait-task` 与 `--mcp-stdio` 进程不断线、还原运行期配置并校验自动重连；如需强杀全部旧进程可加 `-ForceRestartAll`）：

```powershell
pwsh -File Tools/AgentBoard/HotUpdate.ps1
```

## 一、讨论完需求后替用户新建工单

1. **建单前必须排查未完成的前置/潜在冲突工单**：
   - 先调用 `board_list_tasks(activeOnly=true)` 查看当前所有未终结工单（包含 `Draft`/`Blocked`/`Queued`/`Planning`/`PlanReady`/`Running`/`Waiting`/`MergeQueued`/`Failed`），并可按需调用 `board_manage_tags(action="list")`、`board_list_models(action="list")` 查看现有类型标签与模型表。
   - 凡是标题、标签或所属模块可能与新需求有交集的未完成工单，调用 `board_get_task(taskId)`（已运行中的工单必要时可再查 `board_inspect_task_commits(taskId)`）核对它实际要改动的模块、接口、公共配置或文件范围。
   - 逐项判断并处理：
     - **存在明确前置依赖**（新单依赖旧单的接口、数据结构、重构或基础能力）：必须把旧单编号填入 `dependencyIds`（批量建单填 `existingDependencyIds`），避免提前并发开跑。
     - **存在代码或内容冲突风险**（两者会改同一核心模块、公共注册表、同一内容包或同一批文件）：优先将新单挂为旧单的后置依赖串行执行；若拿不准是否需要串行，先向用户说明可能冲突的旧单编号和原因，由用户拍板后再发布。
     - **需求高度重复**：不要重复建单，先向用户确认是否直接复用或用 `board_update_task` 更新原工单。
2. **先开草稿父单，再拆子单，最后把父单前置设为全部子单并登记原设计会话（禁止直接平铺）**：
   - 当讨论完需求需要拆解出多个子任务，或由当前设计/规划会话统筹派单时，**必须按以下顺序编排父子工单与自动收尾链路**：
     1. **创建草稿父单**：调用 `board_create_task(title="<总需求/统筹父单标题>", description="<总体目标、设计文档路径、拆单说明与全部子单完成后的收尾工作>", executionMode="PlanOnly", autoMerge=false, publishImmediately=false, tagIds=[...])` 创建父单 `#P`（草稿状态不占执行槽，也允许随后设置前置依赖与登记原会话）；
     2. **批量创建子单（并按规模分级指定模型，明确测试影响面）**：将拆解出的所有执行工单通过 `board_create_task_batch`（每条填入 `parentTaskId=#P`、`publishImmediately=false`，并设置子单之间的 `dependsOnTempKeys` 与已有工单的 `existingDependencyIds`）或 `board_create_task(parentTaskId=#P, publishImmediately=false, ...)` **统一创建在父单 `#P` 下**，禁止平铺成无父单归属的孤立顶层工单。建单前先调用 `board_list_models(action="list")` 查看可用模型档位，由父会话根据每个子单的复杂度分别指定合适的 `model`（核心引擎/物理/网络架构用高阶档位，文档/内容填充/常规 UI 与小改动用 `flash` 或更轻档位，避免一股脑全上最重模型）；涉及既有系统行为、接口或规则变更的子单，**必须在 `description` 中注明需同步排查并修复的既有测试目录或 `// 行为:` 前缀**；若跨模块大重构会产生跨子单旧测试冲突，应在末尾额外拆一个“跨模块回归测试修复与全量验证”子单（前置依赖相关系统修改子单）；
     3. **将父单的前置依赖设为全部子单**：核对子单编号列表 `[#C1, #C2, ...]`，调用 `board_update_task(taskId=#P, dependencyIds=[#C1, #C2, ...])`（若父单本身还依赖外部前置工单也一并并入）；
     4. **登记当前设计师会话至父单**：读取当前会话 ID（`$env:ANTIGRAVITY_CONVERSATION_ID` 或系统上下文提供的 `Conversation ID`），调用 `board_bind_wait_session(taskId=#P, sessionId=<当前会话ID>)`（默认 `wakeExistingSession=false`），将原设计会话记录在父单的关联会话列表中，以便归档父单时一并归档；
     5. **发布全部子单与父单**：先逐一调用 `board_publish_task` 发布全部子单 `#C1, #C2, ...`，再调用 `board_publish_task(taskId=#P)`（父单会因前置子单尚未完成自动进入 `Blocked`，不占并发槽）；
     6. **直接汇报并结束本轮，等待全部子单完成后自动拉起干净的收尾会话**：无需在当前会话挂起数小时的后台 `--wait-task` 进程（避免触发 Antigravity 每 30 分钟空闲提醒消耗大量冷缓存 Token）。向用户简明汇报已派发的父单/子单清单后直接结束本轮即可。当全部子单完成后，AgentBoard 会自动拉起一个轻量化收尾会话 `[#P][收尾]`，将父单目标与所有子单的提交哈希、交付摘要一并注入，并将原设计会话与新收尾会话统一记录在父单下供归档时一并归档；收尾会话完成验收/文档/汇报后调用 `board_complete_task(taskId=#P, summary="...")`（如需改代码合入主干则先 `board_start_implementation` 再 `board_submit_for_merge`）结束父单。
   - 仅当用户只提出一个独立的单一小任务、不需要拆解也不需要当前会话统筹跟进时，才可直接创建单条顶层工单。
3. **默认开单与自动派发流程（草稿编排 → 设好依赖 → 全部派发）**：
   - 多个存在先后依赖或父子关系的任务优先调用 `board_create_task_batch`（支持 `tempKey`、`dependsOnTempKeys`、`existingDependencyIds`、`parentTaskId`、`parentTempKey`）。
   - **默认规则**：先以草稿形式（`publishImmediately: false`）开出父单与各个子单，把父子归属、子单前后置依赖以及“父单前置 = 全部子单”全部设置并核对无误后，**立即逐一调用 `board_publish_task(taskId)` 将全部子单与父单正式派发出去**，不要停留在草稿状态等待用户手动确认。
   - 仅当用户明确要求“先存草稿 / 先别发布”，或排查到无法自行决断的潜在冲突需要用户拍板时，才保留为草稿。
4. **标签 vs 父子关系**：
   - `tagIds` 仅表示工单类型（如总单、架构、策划、编码、资产等树形分类）；若标签配置了默认模型或验证预设，建单未显式覆盖时会自动继承。
   - `parentTaskId` 表示“母单 -> 子单”拆解归属，与标签独立，看板父单会自动展示其下子单的完成进度条。
5. 需求尚未定型或涉及重大架构变更的任务，优先设置 `executionMode: "PlanOnly"`。
6. 若希望新工单等待某个**已在运行中的外部会话**，调用 `board_attach_session(sessionId, autoCompleteOnIdlePush=true)` 创建追踪工单。
7. 若确需**工单解锁时直接唤醒当前原会话**（仅限短时等待场景）：调用 `board_bind_wait_session(taskId, sessionId, wakeExistingSession=true)`，并在后台运行返回的 `waitCommand`；默认不传 `wakeExistingSession` 时采用“登记原会话 + 自动新开干净收尾会话”模式以彻底省去 30 分钟空闲提醒开销。
8. **定时自动建单**：调用 `board_manage_schedules`（支持 `list`/`create`/`update`/`delete`/`toggle`/`trigger_now`/`clear_warning`）配置按固定间隔或 5 段 Cron 表达式定时创建工单；如果同个定时任务的上个工单尚未终结（非 `Done`/`Cancelled`），系统会自动拦截创建新工单并在看板顶部与对应阻塞工单卡片上保留警告标识。

## 二、执行由看板派发的工单

### PlanOnly（仅制定方案）
1. 只读调研代码并输出详细方案，**严禁修改代码或执行 git 提交**。
2. 方案完成后调用 `board_submit_plan(taskId, summary, planDocPath)`，然后停止等待用户在当前会话中回复。
3. 当用户在会话中明确同意开工后，调用 `board_start_implementation(taskId)` 获取专属 Worktree 路径与分支，开发、测试并提交 commit 后调用 `board_submit_for_merge(taskId, summary)` 送入串行合并队列即可结束本轮（无需挂起等待合入，遇冲突或失败由看板自动拉起轻量化修复会话并记在同一工单下）。

### AutoImplement（自动开发）
1. 仅在提示词指定的 Worktree 目录中读写代码、构建和提交 `git commit`，**严禁修改主仓库目录**。
2. 严禁自行 `git merge main` 或 `git push`。
3. **主动定位并更新旧测试**：修改既有系统的接口、规则或默认行为时，必须先检索引用了被改符号的测试文件与 `// 行为:` 标注，同步更新受影响的旧测试；遇到失败时严格区分“旧测试预期过时需同步更新”与“新代码引入回归缺陷”，禁止靠删除测试或放宽断言绕过。
4. **托管测试与防 CPU 争抢**：需要执行受影响测试、全量构建测试或质量检查时，**不要在终端直接无 `--filter` 运行全量 `dotnet test`**；在完成本地 `git commit` 后调用 `board_run_tests(taskId, verifyPreset?, filter?)`（可先用 `verifyPreset="affected"` 精准扫出受影响旧测试，再跑默认预设全量验证），立即以非守护后台命令运行返回的 `waitTestCommand`（`WaitMsBeforeAsync=500`, `IsDaemon=false`，**严禁设置 `NotificationTimeoutSeconds`**）并结束本轮等待。托管测试队列统一限制并发槽位（与合并队列共享槽位、合并队列高优先插队但不顶替运行中任务，重试工单自动提升优先级）；若在干净提交上通过完整预设，紧接着提交合并且变基到主干无代码文件冲突时，合并队列会直接复用结果跳过重复测试。
5. 交付方式由 `autoMerge` 决定：
   - `autoMerge=true`（默认，**即交即走**）：调用 `board_submit_for_merge(taskId, summary)` 送入串行合并队列后**直接简明向用户汇报并结束本轮**，无需挂起等待合入。合入 `main` 成功后看板会自动标记全部关联会话；若遇到合并冲突或验证失败，看板会直接自动拉起轻量化 `[Fix]` / `[Rebase]` 会话在原 Worktree 上精准修复，并将新旧会话全部记录在本工单下，归档工单时一并归档。
   - `autoMerge=false`（分支交付模式）：同样须先通过受影响测试验证并修复旧测试，再调用 `board_submit_for_merge(taskId, summary)`，看板会校验工作区干净、有新提交且已通过测试验证后，标记为已完成并保留分支与 Worktree 供母单或人工验收。
6. 遇到无法自行决断的问题，调用 `board_report_blocked(taskId, reason)` 请求人工介入。

## 三、跨工单拆分子单、限时等待与紧急协调

1. **派发子单**：执行中可将独立子任务（例如美术资产生成）通过 `board_create_task(parentTaskId=<当前工单ID>, publishImmediately=true, autoMerge=true|false, ...)` 派发给新会话执行。派发前同样应先调用 `board_list_tasks(activeOnly=true)` 检查是否有改动同一模块的未完成工单，如有冲突风险则将对应工单编号填入 `dependencyIds`。
2. **限时等待（防死锁）**：调用 `board_wait_tasks(callerTaskId=<当前工单ID>, targetTaskIds=[...], mode="All"|"Any", timeoutSeconds=300)`（默认 5 分钟，最大 1 小时）。
   - 进入 `Waiting` 后会**自动临时释放并发执行槽**，避免父等子占满槽位死锁。
   - 在后台运行返回的 `waitCommand`（`WaitMsBeforeAsync=500`、`IsDaemon=false`）并结束本轮进入零消耗休眠。
   - 当目标完成/失败、收到紧急消息、用户在看板点击“强制唤醒会话”或达到超时上限时，后台进程会立即退出唤醒当前会话，并**固定吐出该工单信箱中所有未读消息**。
3. **检查子单提交**：调用 `board_inspect_task_commits(taskId)` 查看目标工单的分支提交列表、领先/落后主干数、工作区未提交文件与改动统计。
4. **工单持久化信箱与图片/文件附件（参考图传递与紧急避险）**：
   - 建单（`board_create_task` / `board_create_task_batch`）、更新工单（`board_update_task`）或发送工单消息（`board_send_message`）时，均可传入 `attachmentPaths`（本机绝对路径或相对仓库路径列表），自动复制入库到看板受管附件目录。也可调用 `board_manage_attachments(action="list"|"import_path"|"delete", ...)` 单独管理附件。
   - 子会话启动时会自动在提示词的“工单附件与参考图”及未读消息列表中收到每个附件的本地绝对路径 `storagePath`，直接使用 `read_file` 打开即可查看参考图或文件内容。
   - 如发现策划歧义、接口未约定耦合或需要向运行中子单补充参考图，调用 `board_send_message(targetTaskId, content, attachmentPaths=[...], fromTaskId, kind="Instruction"|"Question"|"Reply"|"Notice")` 写入对方信箱（仅发图片/文件时 `content` 可省略）。
   - 自己可随时调用 `board_list_messages(taskId)` 查阅消息与消息附件；若信箱中存在未确认的 `Instruction`，调用 `board_submit_for_merge` 会先拦截提醒，查阅处理后带 `acknowledgeMessages=true` 即可放行。
