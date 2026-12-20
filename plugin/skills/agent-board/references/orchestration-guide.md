# 多子单统筹、上下文复用与跨工单协同规范

> 本文为 `SKILL.md` 的专题参考文档，仅在进行多任务拆解、父单统筹收尾、持久存储空间维护或跨工单协同调度时按需阅读。

## 一、建单前冲突排查判定

1. 先调 `board_list_tasks(activeOnly=true)` 查看全部未终结工单（`Draft`/`Blocked`/`Queued`/`Planning`/`PlanReady`/`Running`/`Waiting`/`MergeQueued`/`Failed`），按需调 `board_manage_tags(action="list")` 与 `board_list_models(action="list")` 查看标签与模型表。
2. 对标题、标签或所属模块可能交集的未完成工单，调 `board_get_task(taskId)`（运行中可辅以 `board_inspect_task_commits(taskId)`）核对实际修改范围：
   - **明确前置依赖**：将旧单编号填入 `dependencyIds`（批量建单填 `existingDependencyIds`），禁止提前并发开跑。
   - **同模块/公共配置冲突风险**：优先挂为旧单后置依赖串行执行；拿不准时先向用户说明冲突工单编号与原因，由用户拍板后再发布。
   - **需求高度重复**：不要重复建单，确认是否直接复用或用 `board_update_task` 更新原工单。

## 二、父子工单编排 6 步法（禁止直接平铺）

讨论完多子任务需求或由当前设计会话统筹派单时，按以下顺序编排：

1. **创建草稿父单并沉淀共享底稿 `context.md`**：
   - `board_create_task(title="...", description="...", sharedContextContent="<跨子单共享模块地图、核心调用链、公共接口契约、全局约束>", executionMode="PlanOnly", autoMerge=false, publishImmediately=false, tagIds=[...])`
   - `sharedContextContent` 自动落盘至父单 `context.md`（建议 2~6 KB，只写高密度结论），派发子单时以字节级一致前缀注入首轮 Prompt，省去子单重复调研并最大化 Prefix Cache 命中。
2. **批量创建子单（精准指针、范围、粒度与模型分级）**：
   - 通过 `board_create_task_batch`（`parentTaskId=#P`、`publishImmediately=false`，配 `dependsOnTempKeys` 与 `existingDependencyIds`）统一创建在父单下。
   - **上下文指针 `contextRefs`**：推荐 3~8 条（`path:start-end | 说明`、`path#Symbol | 说明`、`path | 说明`），覆盖待改代码与受影响测试；服务端派发切出最新工作区时实时切片内联（支持字节预算保护与重叠行合并），无需在 `description` 手抄大片代码。
   - **范围路径写法规范**（适用 `allowedScopes` / `excludedScopes` / `proposedScopes` / `approvedScopes` / `request_expand.paths`）：
     - 统一使用仓库根相对路径（`/` 分隔，禁止绝对路径与 `..`）；
     - **单个文件**填精确路径（如 `Src/Foo/Bar.cs`）；
     - **整个目录**必须显式带 `/**` 或末尾 `/`（如 `Src/Foo/**`、`Src/Foo/`）；支持 `*`/`**`/`?` 通配符；切勿对目录只写裸路径以免触发误判越界。
   - **拆单粒度与模型分级**：共享同一批核心文件、强串行的小改动优先合并；按复杂度分级指定 `model`（核心架构用高阶档位，常规/文档/小改动用 `flash` 或更轻档位）。
   - **旧测试影响面**：改既有行为/接口的子单须在 `description` 注明受影响旧测试目录或 `// 行为:` 标注；大跨度重构可在末尾单拆“跨模块回归测试修复与全量验证”子单。
3. **父单前置依赖设为全部子单**：调 `board_update_task(taskId=#P, dependencyIds=[#C1, #C2, ...])`（含父单自身外部前置依赖）。
4. **登记原设计师会话**：调 `board_bind_wait_session(taskId=#P, sessionId=<当前会话ID>)`（默认 `wakeExistingSession=false`），便于归档父单时一并归档；仅短时等待需唤醒当前原会话时才传 `wakeExistingSession=true` 并后台运行返回的 `waitCommand`。
5. **发布全部子单与父单**：先逐一 `board_publish_task` 发布所有子单，再发布父单 `#P`（自动进入 `Blocked` 不占槽）；除非用户明确要求存草稿或存在待拍板冲突，不要停留在草稿状态。
6. **直接汇报并结束本轮**：无需挂数小时 `--wait-task`。全部子单终结后看板自动拉起干净的 `[#P][收尾]` 会话并注入所有子单提交与交付摘要。

## 三、父单收尾前独立审计轮次（`RequireParentAuditRound`）

- 仓库默认开启 `RequireParentAuditRound`：当父单存在有效（非 `Cancelled`）子单时，`[#P][收尾]` 在最终关闭前**必须**派遣独立子代理审查完整改动（重点核查集成回归、清理技术债与不干净的程序边界）。
- 若发现问题，调用 `board_manage_governance(action="record_parent_audit", taskId=#P, verdict="NeedsChanges", auditorId="<本轮唯一ID>", findings=[...], summary="...", reportContent="...")`，父单修正后再派**全新的独立子代理**（严禁复用历史 `auditorId`）增量复审，循环直到双方达成共识后登记 `verdict="Passed"`，才允许收尾关闭（`board_complete_task` / `board_submit_for_merge`）。

## 四、低耗监控、外部会话与定时建单

- **低耗进度查询**：优先调 `board_get_progress(taskId, budgetBytes=2048)` 获取定长紧凑摘要。
- **治理工具**：`board_manage_governance` 支持 `get` / `check_scope` / `request_expand` / `approve_expand` / `reject_expand` / `record_review` / `record_parent_audit` / `export_report` / `grant_scale_waiver`（未开启 `allowAgentSelfExpandScope` 时子单不可自批扩范围）。
- **外部运行中会话追踪**：`board_attach_session(sessionId, autoCompleteOnIdlePush=true)`。
- **定时自动建单**：`board_manage_schedules`（`list`/`create`/`update`/`delete`/`toggle`/`trigger_now`/`clear_warning`）支持固定间隔或 5 段 Cron；若同定时任务上个工单尚未终结，系统自动拦截并在看板保留警告标识。

## 五、跨工单拆分子单、限时等待与持久存储/信箱

1. **执行中派发子单与限时等待（防死锁）**：
   - 先 `board_list_tasks(activeOnly=true)` 排冲突，再 `board_create_task(parentTaskId=<当前ID>, publishImmediately=true, ...)`；
   - 调 `board_wait_tasks(callerTaskId=<当前ID>, targetTaskIds=[...], mode="All"|"Any", timeoutSeconds=300)`（最大 3600s），进入 `Waiting` 后**自动释放执行槽防死锁**；按返回的 `waitCommand` 在后台等待唤醒，唤醒时固定吐出全部未读信箱消息。
   - 调 `board_inspect_task_commits(taskId)` 检查关联工单提交与改动文件。
2. **工单专属持久存储空间（`board_manage_attachments`）**：
   - 独立于代码工作区（默认 `~/.agentboard/repos/<repoId>/task-storage/task-{id}/`），**归档后永久保留且看板可直览**。文档内图片与子文档统一用相对路径（如 `![架构图](./assets/arch.png)`）。
   - 支持动作：`list`、`read_text`（支持 `startLine`/`endLine`）、`write_text`（支持 `markAsPlan=true` / `markAsWalkthrough=true`）、`edit_text`（`oldText`→`newText` / `appendText`）、`import_path`、`upload_base64`、`delete`。建单/更新/发消息时也可直接传 `attachmentPaths` 入库。
3. **持久化信箱**：
   - 调 `board_send_message(targetTaskId, content, attachmentPaths=[...], fromTaskId, kind="Instruction"|"Question"|"Reply"|"Notice")` 紧急协调；
   - 调 `board_list_messages(taskId)` 查阅消息与附件；若信箱有未确认 `Instruction`，`board_submit_for_merge` 会先拦截提醒，处理后传 `acknowledgeMessages=true` 放行。
