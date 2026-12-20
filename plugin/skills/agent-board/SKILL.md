---
name: agent-board
description: 使用 AgentBoard 看板 MCP 工具管理开发工单与可编排工作流：和用户讨论后创建单个或带依赖/父子关系的批量工单、管理树形类型标签与三层工作流模板库、查询看板与时间并行度、执行 PlanOnly/AutoImplement/Workflow/分支交付工单、驱动 session_local/task_bound 工作流、限时等待子单、检查提交情况以及通过工单信箱紧急协调。
---

# AgentBoard 协作规范

## 连接检查、多仓库管理、本地更新与运行日志排查

- **多仓库、非 Git 仓库与用户配置**：AgentBoard 将个人配置保存在 `~/.agentboard/user-config.json`（不污染代码仓库），支持 `Git`（Worktree 隔离）、`Svn`（工作副本快照隔离）、`Directory`（纯本地目录原子写回隔离）与 `Auto` 自动识别，支持无仓库启动及多仓库隔离切换。可通过看板仓库切换器或 MCP 工具 `board_manage_repositories`（支持 `vcsKind`/`scopeEnforcement`/`reviewPolicy`/`allowAgentSelfExpandScope`/`defaultAllowedScopes`）管理本地仓库。默认最低审阅策略为 `Agent`（仅需 AI review，如需关闭可改为 `None`），默认修改范围不设限制（`defaultAllowedScopes: []`）。
- **仓库级可配置智能测试（`SmartTest`）**：在项目根目录 `.agentboard.json`（同时兼容读取 `agentboard.config.json`）中通过 `smartTest`（Tier 1 声明式 `shards` / `zeroImpactPatterns` / `filterCommandTemplate` 或 Tier 2 `suiteSharding`）、`nonCodeDocPatterns`、`stepLabelRules` 配置多语言（Python / Node / Go / Rust / .NET 等）增量/全量分片测试；测试前缀支持通用 `@smart-test` / `@smart-test:full`。
- **Antigravity 连接同步（仅当使用 Antigravity Harness 时需要）**：如果 `antigravity` 运行环境显示“未连接 / 未就绪”，`ANTIGRAVITY_LS_ADDRESS` 与 `ANTIGRAVITY_CSRF_TOKEN` 仅存在于 Antigravity 对话 Agent 的执行环境中（外部系统终端无法获取），可在当前 Antigravity 对话中以绝对路径执行 `SyncAntigravity.ps1`（安装后位于 `~/.agentboard/SyncAntigravity.ps1` 或本插件源码目录），然后探活确认。
- **一键安装 / 热更新**：修改 `Tools/AgentBoard` 代码或首次分享部署时，统一运行单个脚本 `Install.ps1`（`HotUpdate.ps1` 为兼容转发入口）：

```powershell
pwsh -File Tools/AgentBoard/Install.ps1
```

- **调查运行问题与日志查询**：
  - 服务端持续写入滚动日志到当前仓库隔离数据目录的 `logs/agentboard-yyyyMMdd.log`（无仓库模式写入 `~/.agentboard/logs/`，托管测试日志位于 `test-logs/run-*.log`）。
  - AI 排查看板调度、合并、Adapter 通信或测试失败问题时，可直接调用 MCP 工具 `board_get_logs`（`recent` / `files` / `read_file`）。
  - 看板界面右上角「更多 → 📋 运行日志」、工单详情「📋 查运行日志」及托管测试进度条「📋 查看测试日志」均可一键查看。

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
     1. **创建草稿父单（沉淀共享调研底稿 `context.md`）**：调用 `board_create_task(title="<总需求/统筹父单标题>", description="<总体目标、拆单说明与收尾要求>", sharedContextContent="<浓缩后的跨子单共享调研底稿：模块地图、核心调用链、公共类型/接口契约、全局约束>", executionMode="PlanOnly", autoMerge=false, publishImmediately=false, tagIds=[...])` 创建父单 `#P`（草稿状态不占执行槽，也允许随后设置前置依赖与登记原会话）。`sharedContextContent` 会自动落盘到父单存储空间的 `context.md`（建议控制在 2~6 KB，只写高密度结论不写探索流水账），派发该父单下所有子单时会自动以字节级一致的前缀注入首轮 Prompt（既省去子单重复调研，又利于命中模型 Prefix Cache）；
     2. **批量创建子单（精准填写 `contextRefs` / `excludedScopes`，分级指定模型，控制拆单粒度）**：将拆解出的所有执行工单通过 `board_create_task_batch`（每条填入 `parentTaskId=#P`、`publishImmediately=false`，并设置子单之间的 `dependsOnTempKeys` 与已有工单的 `existingDependencyIds`）或 `board_create_task(parentTaskId=#P, publishImmediately=false, ...)` **统一创建在父单 `#P` 下**，禁止平铺成无父单归属的孤立顶层工单。
        - **上下文指针与修改范围约束（`allowedScopes` / `excludedScopes` 路径写法规范）**：每个子单应填写精准的 `contextRefs`（推荐 3~8 条，覆盖待改代码与受影响测试，支持 `path:start-end | 说明`、`path#Symbol | 说明` 或 `path | 说明`）、`excludedScopes`（黑名单目录/文件，**禁止翻查或修改**）以及推荐填入的 `allowedScopes`（**白名单路径模式**，由治理门禁在开工/交卷/交付前强制校验，不与 `excludedScopes` 取并集），**无需在 `description` 里手抄大片源码**——AgentBoard 服务端会在派发子单切出最新隔离工作区的那一刻实时按指针切片内联（支持单段/总字节预算保护与重叠行段自动合并）。
          - **范围路径写法要求（适用于 `allowedScopes` / `excludedScopes` / `proposedScopes` / `approvedScopes` / `request_expand.paths`）**：统一使用仓库根相对路径（`/` 分隔，禁止绝对路径和 `..`）；**单个文件**填精确路径（如 `Src/Foo/Bar.cs`）；**整个目录**必须显式带通配符 `/**` 或末尾 `/`（如 `Src/Foo/**`、`Src/Foo/`）；支持 `*`（单层通配）、`**`（跨层递归通配）与 `?`（单字符通配），例如 `Docs/*.md`。切勿对目录只写无通配符、无末尾 `/` 的裸路径（如 `Src/Foo`），避免子单误判越界触发不必要的父单裁决。
        - **低耗定长进度查询与治理操作**：父单或协调者排查进度时优先调用 `board_get_progress(taskId, budgetBytes=2048)`（定长紧凑 JSON，默认 <=2KB）；查询/检查/申请或审批扩范围、记录审阅结论、记录父单独立审计轮次及导出单文件报告使用 `board_manage_governance`（`get`/`check_scope`/`request_expand`/`approve_expand`/`record_review`/`record_parent_audit`/`export_report`）。注意：通过 MCP 记录的审阅为 `agent` 角色，未开启 `allowAgentSelfExpandScope` 时工单不可自批扩范围。
        - **合理控制拆单粒度**：共享同一批核心文件、强串行的小改动优先合并为一个子单，避免拆得过碎导致多次冷启动重复加载同一批文件。
        - **模型分级与旧测试影响面**：建单前先调用 `board_list_models(action="list")` 查看可用模型档位，由父会话根据每个子单的复杂度分别指定合适的 `model`（核心引擎/物理/网络架构用高阶档位，文档/内容填充/常规 UI 与小改动用 `flash` 或更轻档位，避免一股脑全上最重模型）；涉及既有系统行为、接口或规则变更的子单，**必须在 `description` 中注明需同步排查并修复的既有测试目录或 `// 行为:` 前缀**；若跨模块大重构会产生跨子单旧测试冲突，应在末尾额外拆一个“跨模块回归测试修复与全量验证”子单（前置依赖相关系统修改子单）；
     3. **将父单的前置依赖设为全部子单**：核对子单编号列表 `[#C1, #C2, ...]`，调用 `board_update_task(taskId=#P, dependencyIds=[#C1, #C2, ...])`（若父单本身还依赖外部前置工单也一并并入）；
     4. **登记当前设计师会话至父单（如运行环境提供会话 ID）**：读取当前会话 ID（例如宿主环境变量或上下文提供的会话标识），调用 `board_bind_wait_session(taskId=#P, sessionId=<当前会话ID>)`（默认 `wakeExistingSession=false`），将原设计会话记录在父单的关联会话列表中，以便归档父单时一并归档；
     5. **发布全部子单与父单**：先逐一调用 `board_publish_task` 发布全部子单 `#C1, #C2, ...`，再调用 `board_publish_task(taskId=#P)`（父单会因前置子单尚未完成自动进入 `Blocked`，不占并发槽）；
     6. **直接汇报并结束本轮，等待全部子单完成后自动拉起干净的收尾会话**：无需在当前会话挂起数小时的后台 `--wait-task` 进程（避免触发宿主平台空闲提醒消耗大量冷缓存 Token）。向用户简明汇报已派发的父单/子单清单后直接结束本轮即可。当全部子单完成后，AgentBoard 会自动拉起一个轻量化收尾会话 `[#P][收尾]`，将父单目标与所有子单的提交哈希、交付摘要一并注入，并将原设计会话与新收尾会话统一记录在父单下供归档时一并归档；
        - **父单收尾前独立审计轮次（默认开启，仓库级配置 `requireParentAuditRound`）**：当仓库开启此项时，`[#P][收尾]` 在验收收尾前**必须**派遣独立子代理审查本父单下的完整改动（重点清理技术债与不干净的程序边界）；若发现问题，须调用 `board_manage_governance(action="record_parent_audit", taskId=#P, verdict="NeedsChanges", auditorId="<本轮唯一ID>", findings=[...])`，由父单修正问题并再派**全新的独立子代理**（不可复用历史 `auditorId`）重新审查，循环直到双方达成共识后登记 `verdict="Passed"`。只有通过独立审计共识后，才可进行收尾（按需写 Walkthrough、汇报并调用 `board_complete_task` 或 `board_submit_for_merge`）。
   - 仅当用户只提出一个独立的单一小任务、不需要拆解也不需要当前会话统筹跟进时，才可直接创建单条顶层工单。
3. **默认开单与自动派发流程（草稿编排 → 设好依赖 → 全部派发）**：
   - 多个存在先后依赖或父子关系的任务优先调用 `board_create_task_batch`（支持 `tempKey`、`dependsOnTempKeys`、`existingDependencyIds`、`parentTaskId`、`parentTempKey`）。
   - **默认规则**：先以草稿形式（`publishImmediately: false`）开出父单与各个子单，把父子归属、子单前后置依赖以及“父单前置 = 全部子单”全部设置并核对无误后，**立即逐一调用 `board_publish_task(taskId)` 将全部子单与父单正式派发出去**，不要停留在草稿状态等待用户手动确认。
   - 仅当用户明确要求“先存草稿 / 先别发布”，或排查到无法自行决断的潜在冲突需要用户拍板时，才保留为草稿。
4. **标签 vs 父子关系与 Walkthrough 开关**：
   - `tagIds` 仅表示工单类型（如总单、架构、策划、编码、资产等树形分类）；若标签配置了默认模型、验证预设或默认 Walkthrough 要求（`defaultRequireWalkthrough`），建单未显式覆盖时会自动继承。
   - `parentTaskId` 表示“母单 -> 子单”拆解归属，与标签独立，看板父单会自动展示其下子单的完成进度条。
   - **仓库级 Walkthrough 开关（默认关闭）**：Walkthrough 要求属于**仓库级开关**（默认关闭），由用户在看板「仓库与逐用户配置」或 `board_manage_repositories(action="update", repoId=..., requireWalkthrough=true|false)` 按仓库自行开关。**未开启仓库 Walkthrough 且工单未要求 `requireWalkthrough=true` 时，默认不写 Walkthrough**；当开启仓库 Walkthrough 或显式要求编写 Walkthrough 时，**大部分工作只需在父单开启**（多子单统筹模式下仅由 `[收尾]` 会话统一编写 Walkthrough，无子单的独立工单在最终交付前编写），普通子单（`parentTaskId` 非空）默认不继承、不单独编写；**仅极少数高复杂度子单**需要单独沉淀交付说明时，才在建单时显式传入 `requireWalkthrough: true`。其余情况 AI 建单默认不传 `requireWalkthrough`，以尊重仓库级开关设置。
5. 需求尚未定型或涉及重大架构变更的任务，优先设置 `executionMode: "PlanOnly"`；若已有标准多阶段研发流水线（如“调研 → 出方案 → 独立审查循环 → 人工审批 → 隔离开发 → 测试与代码审查循环 → 自动交付”），可在 `board_create_task` / `board_create_task_batch` / `board_update_task` / `board_manage_schedules` 中指定 `workflowId`（或通过 `board_manage_tags` 配置标签 `defaultWorkflowId` 自动继承，优先级为：`显式 workflowId -> Workflow` > `未传 executionMode 且标签有 defaultWorkflowId -> Workflow` > `executionMode ?? AutoImplement`）。
6. 若希望新工单等待某个**已在运行中的外部会话**，调用 `board_attach_session(sessionId, autoCompleteOnIdlePush=true)` 创建追踪工单。
7. 若确需**工单解锁时直接唤醒当前原会话**（仅限短时等待场景）：调用 `board_bind_wait_session(taskId, sessionId, wakeExistingSession=true)`，并在后台运行返回的 `waitCommand`；默认不传 `wakeExistingSession` 时采用“登记原会话 + 自动新开干净收尾会话”模式以彻底省去 30 分钟空闲提醒开销。
8. **定时自动建单**：调用 `board_manage_schedules`（支持 `list`/`create`/`update`/`delete`/`toggle`/`trigger_now`/`clear_warning`）配置按固定间隔或 5 段 Cron 表达式定时创建工单；如果同个定时任务的上个工单尚未终结（非 `Done`/`Cancelled`），系统会自动拦截创建新工单并在看板顶部与对应阻塞工单卡片上保留警告标识。

## 二、执行由看板派发的工单

### PlanOnly（仅制定方案）
1. 只读调研代码并输出详细方案，**严禁修改代码或执行 git 提交**。
2. 推荐将详细方案文档写入工单专属存储空间（例如 `plan.md`，配套示意图放到 `./assets/` 并使用相对路径引用），完成后调用 `board_submit_plan(taskId, summary, planDocPath="plan.md", planContent?, proposedScopes?)`，然后停止等待用户在当前会话中回复（系统会绑定方案 SHA-256 指纹防止方案修改后未重审直接开工）。
3. 当用户在会话中明确同意开工后，调用 `board_start_implementation(taskId)` 获取专属隔离工作区，开发过程中若发现方案细节调整应及时用 `board_manage_attachments(action="edit_text")` 维护工单内的 `plan.md`；需要超出 `allowedScopes` 改文件时必须先调用 `board_manage_governance(action="request_expand")`；开发、测试后（若仓库启用 `ReviewPolicy` 则先调用 `board_manage_governance(action="record_review")`，若开启 `requireWalkthrough=true` 且为最终交付则写完 `walkthrough.md`），调用 `board_submit_for_merge(taskId, summary, walkthroughDocPath?, unresolved?)` 交卷即可结束本轮。

### AutoImplement（自动开发）
1. 仅在提示词指定的隔离工作区（Git Worktree 或 `Directory`/`Svn` 隔离目录）内读写与构建测试，**严禁修改主仓库目录**；Git 仓库在 worktree 内提交 `git commit`，非 Git 仓库无需执行任何 `git` 命令。
2. 严禁修改 `allowedScopes` 之外或 `excludedScopes` 之内的文件，严禁绕过规则；需扩范围时调用 `board_manage_governance(action="request_expand")` 等待父单/人工批准。 Git 模式严禁自行 `git merge main` 或 `git push`。
3. **优先复用预加载上下文，禁止冗余全仓摸底**：若首轮提示词已附带父单共享调研底稿（`context.md` / `plan.md`）、服务端实时水合的代码切片（`contextRefs`）或 `excludedScopes`，应直接基于已给锚点与切片进入实现，严禁先做全仓目录遍历或宽泛全文检索，严禁翻查已排除区域；仅在行号漂移或涉及未覆盖符号时做最小范围的定点补读。
4. **主动定位并更新旧测试**：修改既有系统的接口、规则或默认行为时，必须先检索引用了被改符号的测试文件与 `// 行为:` 标注，同步更新受影响的旧测试；遇到失败时严格区分“旧测试预期过时需同步更新”与“新代码引入回归缺陷”，禁止靠删除测试或放宽断言绕过。
5. **托管测试与防 CPU 争抢**：需要执行受影响测试、全量构建测试或质量检查时，**不要在终端直接无 `--filter` 运行全量 `dotnet test`**；在完成本地 `git commit` 后调用 `board_run_tests(taskId, verifyPreset?, filter?)`（可先用 `verifyPreset="affected"` 精准扫出受影响旧测试，再跑默认预设全量验证），立即以非守护后台命令运行返回的 `waitTestCommand`（`WaitMsBeforeAsync=500`, `IsDaemon=false`，**严禁设置 `NotificationTimeoutSeconds`**）并结束本轮等待。托管测试队列统一限制并发槽位（与合并队列共享槽位、合并队列高优先插队但不顶替运行中任务，重试工单自动提升优先级）；若在干净提交上通过完整预设，紧接着提交合并且变基到主干无代码文件冲突时，合并队列会直接复用结果跳过重复测试。
6. 交付方式由 `autoMerge` 决定：
   - `autoMerge=true`（默认，**即交即走**）：调用 `board_submit_for_merge(taskId, summary)` 送入串行合并队列后**直接简明向用户汇报并结束本轮**，无需挂起等待合入。合入 `main` 成功后看板会自动标记全部关联会话；若遇到合并冲突或验证失败，看板会直接自动拉起轻量化 `[Fix]` / `[Rebase]` 会话在原 Worktree 上精准修复，并将新旧会话全部记录在本工单下，归档工单时一并归档。
   - `autoMerge=false`（分支交付模式）：同样须先通过受影响测试验证并修复旧测试，再调用 `board_submit_for_merge(taskId, summary)`，看板会校验工作区干净、有新提交且已通过测试验证后，标记为已完成并保留分支与 Worktree 供母单或人工验收。
7. 遇到无法自行决断的问题，调用 `board_report_blocked(taskId, reason)` 请求人工介入。

## 三、跨工单拆分子单、限时等待与紧急协调

1. **派发子单**：执行中可将独立子任务（例如美术资产生成）通过 `board_create_task(parentTaskId=<当前工单ID>, publishImmediately=true, autoMerge=true|false, ...)` 派发给新会话执行。派发前同样应先调用 `board_list_tasks(activeOnly=true)` 检查是否有改动同一模块的未完成工单，如有冲突风险则将对应工单编号填入 `dependencyIds`。
2. **限时等待（防死锁）**：调用 `board_wait_tasks(callerTaskId=<当前工单ID>, targetTaskIds=[...], mode="All"|"Any", timeoutSeconds=300)`（默认 5 分钟，最大 1 小时）。
   - 进入 `Waiting` 后会**自动临时释放并发执行槽**，避免父等子占满槽位死锁。
   - 在后台运行返回的 `waitCommand`（`WaitMsBeforeAsync=500`、`IsDaemon=false`）并结束本轮进入零消耗休眠。
   - 当目标完成/失败、收到紧急消息、用户在看板点击“强制唤醒会话”或达到超时上限时，后台进程会立即退出唤醒当前会话，并**固定吐出该工单信箱中所有未读消息**。
3. **检查子单提交**：调用 `board_inspect_task_commits(taskId)` 查看目标工单的分支提交列表、领先/落后主干数、工作区未提交文件与改动统计。
4. **工单专属存储空间、文档在线维护与持久化信箱**：
   - **独立持久存储空间**：每个工单都拥有专属目录（默认位于 `~/.agentboard/repos/<repoId>/task-storage/task-{id}/`，若项目显式配置了 `dataDirectory` 则位于其下 `task-storage/task-{id}/`；独立于 Git Worktree，**工单归档后永久保留且仍可在看板内完整阅读文档与图片**）。
   - **计划文档与相对路径资源维护**：AI 在制定方案与开发过程中，可将计划文档（如 `plan.md`）、接口变更笔记（如 `docs/api.md`）与截图/示意图（如 `assets/arch.png`）放在工单专属存储空间内。文档里统一使用相对路径引用图片和附带文件（如 `![架构图](./assets/arch.png)`、`[详细接口](./docs/api.md)`），用户在看板点击文档即可直接渲染查看 Markdown、放大图片或跳转子文档。
   - **AI 读写与维护工具（`board_manage_attachments`）**：
     - `action="list"`：列出工单专属存储空间路径 `storageDirPath`、全部文件树 `workspaceFiles`、附件与消息附件；
     - `action="read_text"`：按 `taskId + relativePath`（或 `attachmentId`）直接以文本读取文档，支持 `startLine`/`endLine` 分段阅读；
     - `action="write_text"`：按 `taskId + relativePath` 创建或覆盖 Markdown/文本文档，支持 `markAsPlan=true` 或 `markAsWalkthrough=true` 同步登记到工单字段；
     - `action="edit_text"`：对已有文档执行精准替换（`oldText` → `newText`，支持 `replaceAll`）或末尾追加（`appendText`），方便开发途中随时同步修改计划文档；
     - `action="import_path"` / `upload_base64`：将本地图片或文件导入到工单存储空间指定 `relativePath`（支持 `overwrite=true`）；
     - `action="delete"`：按 `attachmentId` 或 `taskId + relativePath` 删除文件。
   - 建单（`board_create_task` / `board_create_task_batch`）、更新工单（`board_update_task`）或发送工单消息（`board_send_message`）时，同样可传入 `attachmentPaths` 自动复制入库。子会话启动时会在提示词中收到工单存储目录与已有文件清单。
   - 如发现策划歧义、接口未约定耦合或需要向运行中子单补充参考图，调用 `board_send_message(targetTaskId, content, attachmentPaths=[...], fromTaskId, kind="Instruction"|"Question"|"Reply"|"Notice")` 写入对方信箱（仅发图片/文件时 `content` 可省略）。
   - 自己可随时调用 `board_list_messages(taskId)` 查阅消息与消息附件；若信箱中存在未确认的 `Instruction`，调用 `board_submit_for_merge` 会先拦截提醒，查阅处理后带 `acknowledgeMessages=true` 即可放行。

## 四、Walkthrough 交付验收与编写规范

### 强制规则
- 默认不编写 Walkthrough；仅当仓库开启 Walkthrough 或工单明确设置了 `requireWalkthrough=true` 时生效。
- 在多子单统筹模式下，**大部分工作只需父单开启**（由统筹父单的 `[收尾]` 会话统一编写 Walkthrough），普通子单与方案阶段不写；**仅极少数显式设置了 `requireWalkthrough=true` 的高复杂度子单**，以及无子单的独立工单，需要在最终关闭前（无论是 `board_submit_for_merge` 还是 `board_complete_task`）将非空的 Walkthrough 文档写入该工单的专属存储空间并记录到 `walkthroughDocPath` 字段（推荐相对路径：`walkthrough.md`）。
- 两种标准写入方式（任选其一）：
  1. 先调用 `board_manage_attachments(action="write_text", taskId=<ID>, relativePath="walkthrough.md", content="...", markAsWalkthrough=true)`，再调用 `board_submit_for_merge` 或 `board_complete_task`；
  2. 直接在调用 `board_submit_for_merge` / `board_complete_task` 时传入 `walkthroughDocPath="walkthrough.md"` 与 `walkthroughContent="..."`（系统自动写入工单存储空间并登记字段）。
- **未填写 Walkthrough、路径不在工单存储空间内或文件为空时，系统会直接拒绝关闭工单**（撤销 `board_cancel_task` 不受此限制）。

### Walkthrough 编写规范（高可读标准）
Walkthrough 是给开发者和审阅者快速看懂本次交付的最终说明，不是开发过程流水账。写作必须追求**直白、干净、结构清晰、有据可查**：

1. **语言与风格**：
   - 全部使用直白易懂的中文表达，**先给结论，再展开细节**。
   - 禁止堆砌英文直译黑话或故作抽象的词（例如：钉住、墙钟、夹具、台账、巨石、门禁、票据、归巢、长尾），也不要写成“首先我查看了 A 文件，然后我改了 B 行”的日记式流水账。
   - 仅陈述最终落地的事实、设计取舍与真实测试结果；没有做过的检查绝不编造。
2. **善用可视化与结构化元素**：
   - 涉及多文件修改时，优先用 **Markdown 表格** 列出“文件 / 模块 → 核心改动”。
   - 涉及状态流转、调用链路或架构关系时，配合简明的 **Mermaid 图**（`flowchart` / `sequenceDiagram` / `stateDiagram-v2`）或列表说明。
   - 有 UI 效果、运行截图、对比图或日志摘录时，把图片存到工单存储空间相对路径 `./assets/` 下，用 `![简明说明](./assets/xxx.png)` 直接嵌入文档，确保在看板中（含归档后）一键直览。
   - 关键风险、破坏性改动或重要注意事项可用 GitHub 提示块（`> [!IMPORTANT]` / `> [!WARNING]` / `> [!NOTE]`）适度强调，但不要滥用。
3. **推荐文档骨架（按需裁剪，不凑字数）**：

```markdown
# <工单主题> 改动总结（Walkthrough）

## 核心结论
用 2~4 句话直白说清：这次解决了什么问题、采用了什么核心做法、最终达成了什么效果。

## 核心设计与关键实现
1. **<模块或机制一>**：说明职责边界、关键流程与核心数据变化。
2. **<模块或机制二>**：说明异常边界、旧数据兼容性或防回归措施。

## 涉及文件与改动对照
| 文件 / 模块 | 改动摘要 |
| --- | --- |
| `path/to/FileA.cs` | 说明核心新增或修改点 |
| `path/to/FileB.ts` | 说明核心新增或修改点 |

## 验证方式与实测结果
- **构建**：`dotnet build ...`（0 警告 0 错误）
- **自动化测试**：`dotnet test ...`（通过 X / X，说明新增或更新的关键测试场景）
- **手工 / 冒烟验证**（如有）：简述实测步骤与观察结果。

## 效果截图与运行证据（如有）
![界面效果](./assets/demo.png)

## 遗留项与后续建议（如有，无则省略此节）
- 若存在依赖外部未完成模块的待办或后续可优化点，简明列出。
```

## 五、可编排工作流引擎（Workflow / Playbook Layer）

### 1. 三层工作流库与内置模板（`board_manage_workflows`）
- 支持 `list` / `get` / `validate` / `save` / `delete` / `preview_graph` / `export_trace` / `list_skills` / `describe_schema` / `simulate` / `analytics`，工作流查找顺序：`repo`（`<repoRoot>/.agentboard/workflows/<id>.yaml`）> `global`（`~/.agentboard/workflows/<id>.yaml`）> `builtin`（只读内置资源，支持 `builtin:`/`global:`/`repo:` 显式前缀）。
- 九套内置只读模板：
  - `builtin:plan-review-implement`（`workflow`）：只读调研 → 出方案 → 方案独立审查循环 → 人工审批 → 隔离实现 → 代码验证与审阅循环 → 自动交付（合并冲突自动回流修复并重验）。
  - `builtin:direct-feature`（`workflow`）：轻量 `lite`→`flash` 直通研发与验证交付流。
  - `builtin:staged-branch-delivery`（`workflow`）：`pro` 方案 → 隔离实现 → 测试审查 → `publish(merge_branch)` 推/合入阶段分支（如 `dev`）→ 交付前人工放行 → `deliver(merge_queue)` 合入目标主干。
  - `builtin:quick-bugfix`（`workflow`）：轻量缺陷复现 → 修复 → 复用 `builtin:test-verify-loop` 托管测试验证 → 候选自审 → 自动交付（冲突回流修复并重验）。
  - `builtin:parent-wrapup-audit` / `builtin:parent-wrapup-audit-codefix`（`workflow`）：汇总全部子单 → 复用 `builtin:independent-review-loop` 独立审计 → 桥接登记父单审计共识 → 按需修复/整理 Walkthrough → 闭单完结。
  - `builtin:independent-review-loop`（`subflow`）：独立审查与修订有界循环。
  - `builtin:test-verify-loop`（`subflow`）：托管测试队列验证与修复有界循环。
  - `builtin:code-verify-review-loop`（`subflow`）：托管测试 + 候选代码审阅（桥接 `record_review`）有界循环。
- **保存安全边界**：严禁修改或删除 `builtin:*`；调用 `board_manage_workflows(action="save")` 传入 `taskId` 时一律禁止 `scope="repo"`（须使用 `scope="task_worktree"` 并满足 `allowedScopes`）；经 MCP 保存的工作流禁止包含 `verify(mode: command)`，如需确定性静态门禁请安全引用主仓受信任配置的 `verify(mode: check_preset)` 或 `verify(mode: check)` / `agent.exitConditions`。

### 2. 跨 Harness 统一 Skill 发现冻结库（`skills` / `list_skills`）
- 标准 `SKILL.md` 格式（YAML Frontmatter `name` / `description` / `tags` + Markdown 领域规范正文），在 `defaults.skills` 与步骤级 `skills` 声明（步骤继承追加 defaults，仅限 `agent`/`decision` 步骤）。
- **5 级优先级解析**（高 → 低，支持显式前缀 `repo:` / `global:` / `user:` / `builtin:`）：
  1. `repo:.agentboard/skills/<id>/SKILL.md`
  2. 仓库内第三方只读发现：`<repo>/.agents/skills/<id>/SKILL.md`、`<repo>/.claude/skills/<id>/SKILL.md`
  3. `global:~/.agentboard/skills/<id>/SKILL.md`
  4. 用户主目录只读发现：`~/.agents/skills/<id>/SKILL.md`、`~/.gemini/config/skills/<id>/SKILL.md`、`~/.claude/skills/<id>/SKILL.md`
  5. `builtin:*` 嵌入内置技能（`plan-architect`、`code-review`、`bug-reproducer`、`test-fixer`、`lesson-distiller`）
- **硬边界**：Skill 仅承载领域知识 Markdown（严禁篡改 `model`/`workspace`/`exitConditions`/系统规则/Scope）；**严格字面量冻结注入（零 `{{...}}` 模板展开）**，单 Skill ≤ 32 KB、单步总 ≤ 64 KB、单步最多 5 个，编译时图级去重冻结并计入复合 SHA-256。调用 `board_manage_workflows(action="list_skills")`（或 HTTP `GET /api/skills`）查看当前可用技能清单。

### 3. 双载体运行与推进（`board_workflow_run`）
- **轻量会话级（`session_local`，前缀 `wfl_`）**：无需创建工单，适合单会话内按固定步骤编排。
  - `board_workflow_run(action="start", workflowId=..., inputs=...)` 启动运行；
  - `status` / `current_prompt` 查询当前步骤提示词与 `stepToken`；
  - `advance` 携带 `runId` + `stepToken` + 产出（`summary` / `artifactPath` / `verdict` / `branchName` 等）推进下一步；
  - `cancel` 仅限 `wfl_*` 运行。
- **工单绑定级（`task_bound`，前缀 `wft_`）**：由工单（`executionMode="Workflow"` + `workflowId`）自动创建与调度，支持跨步骤懒隔离、`InPlaceBackup` 零死锁与跨仓库 `wft_*` 反查。
  - AI 在被派发的工作流步骤中，可通过 `board_workflow_run(action="status"|"current_prompt"|"advance", runId="wft_...", stepToken=...)` 查询与推进当前 AI 步骤；
  - `verify`（托管测试队列/`check`/`check_preset`）、`publish`（分阶段推/合分支）与 `deliver` 步骤由服务端自动托管推进；
  - 取消工单工作流请调用 `board_cancel_task`（禁止用 `board_workflow_run(cancel)`）；失败后看板支持按 `ResumeFailedStep`（断点续跑）或 `RestartWorkflow`（整单重跑）重试。

### 4. 人工审批门禁与安全隔离
- 当工作流进入 `approval` 节点时，运行进入 `WaitingApproval` 状态，**AI 不可调用 `advance` 绕过，也无法获取 `approvalNonce` 或调用 app-only 审批工具 `board_workflow_approval`**。
- 人工审批仅限人类用户在看板 Web 界面（HTTP `GET /api/workflows/runs/{runId}` + `POST /api/workflows/runs/{runId}/approval`）或具备 MCP App UI 能力的宿主侧边栏（双层校验 `SupportsMcpAppUi` 的 `board_workflow_approval`）完成，所有审批与 nonce 下发均记录来源审计日志。

### 5. AI 编排原语与双向经验闭环（`describe_schema` / `simulate` / `analytics` / `record_lesson` / `knowledge`）
当需要编排新工作流、优化现有流程或从历史轨迹沉淀可复用模板与经验时，按以下闭环执行：
1. **拉取权威 Schema（`describe_schema`）**：先调用 `board_manage_workflows(action="describe_schema")`（或 HTTP `GET /api/workflows/schema`）获取紧凑 DSL 规范、可用退出条件原语、9 套内置模板/子流程签名、可用 Skill 摘要、模型档位（`lite`/`flash`/`pro`）及当前仓库 `VerifyPresets`/`CheckPresets`。
2. **导出结构化轨迹与多运行分析（`export_trace` + `analytics`）**：
   - 调用 `board_manage_workflows(action="export_trace", taskId=<ID> | runId="wfl_..."|"wft_...", budgetBytes=16384)` 提取单次运行轨迹（含每步 `adapterName`/`model`/`durationSeconds`/Token 统计/`skillsUsed`/`advanceRejectionCount`）；
   - 调用 `board_manage_workflows(action="analytics", workflowId?, limit?)`（或 HTTP `GET /api/workflows/analytics`）统计跨运行的各步骤通过率、均尝试次数、循环触发率、升级率、均耗时与分模型 Token 消耗，精准识别瓶颈步骤。
3. **归纳编写 YAML DSL 并挂载 Skill/Knowledge/门禁**：
   - 合理复用内置子流程、`skills`（如 `builtin:code-review`、`builtin:lesson-distiller`）、`exitConditions` 与主仓受信任 `verify(mode: check_preset)`；
   - **经验复用（读）**：在 `defaults` 或步骤上显式配置 `knowledge: { enabled: true, sourceKind: "lesson", maxItems: 5, maxBytes: 2048, query: "..." }`，派发时服务端自动按预算检索 `RepoKnowledgeService` 并注入提示词；
   - **经验沉淀（写）**：在复盘步骤配置 `governanceBridge: record_lesson`（配合 `builtin:lesson-distiller`）自动将高信噪比复盘教训写入 `RepoLessons`；同时终态工作流运行摘要会自动全文索引至 `TaskKnowledgeFts`（可通过 `board_search_knowledge(sourceKind="workflow")` 检索，不污染 `RepoLessons`）。
4. **静态校验 + 无副作用干跑演练 + 图预览（`validate` → `simulate` → `preview_graph`）**：
   - `board_manage_workflows(action="validate", yamlContent=..., workflowId=..., layer="global"|"repo")` 确认 0 错误；
   - `board_manage_workflows(action="simulate", yamlContent=..., inputs=..., carrier=..., scriptedOutcomes=...)`（或 HTTP `POST /api/workflows/simulate`）基于纯状态机零副作用演练循环边界、条件跳过、模型路由解析与治理/VCS/`check_preset` 预检；
   - `board_manage_workflows(action="preview_graph", yamlContent=...)` 核对展平图与 Mermaid（`flowchart TD`）。
5. **合规落库保存（`save`）**：调用 `board_manage_workflows(action="save", workflowId=..., yamlContent=..., scope="global"|"repo"|"task_worktree", taskId?)`：
   - 跨项目通用流程存为 `scope="global"`；
   - 在看板工单执行会话内（传入 `taskId`）需写入仓库流程库时，**必须**使用 `scope="task_worktree"` 且目标 `.agentboard/workflows/<id>.yaml` 须在工单 `allowedScopes` 内，待验证后随分支合入主干；严禁带 `taskId` 传入 `scope="repo"`。
