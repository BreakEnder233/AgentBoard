# 多子单统筹、上下文复用与跨工单协同规范

> 本文为 `agent-board-orchestrator/SKILL.md` 的专题参考文档，仅在进行多任务拆解、父单统筹收尾、持久存储空间维护或跨工单协同调度时按需阅读。

## 一、建单前冲突排查判定

1. 先调 `agentboard task list --active` 查看全部未终结工单（`Draft`/`Blocked`/`Queued`/`Planning`/`PlanReady`/`Running`/`Waiting`/`MergeQueued`/`Failed`），按需调 `agentboard tag list` 与 `agentboard model list` 查看标签与模型表。
2. 对标题、标签或所属模块可能交集的未完成工单，调 `agentboard task get <taskId>`（运行中可辅以 `agentboard task commits <taskId>`）核对实际修改范围：
   - **明确前置依赖**：将旧单编号填入 `--dependency-ids`（批量建单填 `existingDependencyIds`），禁止提前并发开跑。
   - **同模块/公共配置冲突风险**：优先挂为旧单后置依赖串行执行；拿不准时先向用户说明冲突工单编号与原因，由用户拍板后再发布。
   - **需求高度重复**：不要重复建单，确认是否直接复用或用 `agentboard task update` 更新原工单。

## 二、父子工单编排 5 步法（禁止直接平铺）

> **隐式父子依赖规则**：后端已自动确保**全部类型父单隐式依赖其名下所有未归档直接子单**。AI 拆单与后续追加子单（需求变更/扩范围）均**不再需要**调用 `agentboard task update <parentId> --dependency-ids C1,C2`（且子单严禁反向依赖父单以防环死锁）；仅当父单本身需要等待**外部非子单工单**时，才为父单显式设置 `dependencyIds`。

讨论完多子任务需求或由当前设计会话统筹派单时，按以下顺序编排：

1. **创建草稿父单并沉淀共享底稿 `context.md`**：
   - `agentboard task create --title "..." --description-file desc.md --shared-context-file context.md --execution-mode PlanOnly --publish false --tag-ids <t1,t2>`
   - 默认保持 `autoMerge=true`（**勿传 `--auto-merge false`**），确保 `[收尾]` 若修复代码可经串行合并队列合入 `main` 避免遗落孤儿分支；若 `[收尾]` 无需改代码，直接调 `agentboard complete -m "..."` 闭单。
   - `--shared-context-file`（或 `--shared-context`）自动落盘至父单 `context.md`（建议 2~6 KB，只写高密度模块地图、核心调用链与公共契约），派发子单时以字节级一致前缀注入首轮 Prompt，省去子单重复调研并最大化 Prefix Cache 命中。
2. **批量创建子单（精准指针、范围、粒度与模型分级）**：
   - 通过 `agentboard task create-batch --input batch.json`（JSON 中设 `parentTaskId: <parentId>`、`publishImmediately: false`，配 `dependsOnTempKeys` 与 `existingDependencyIds`）统一创建在父单下。
   - **上下文指针 `contextRefs`**：推荐 3~8 条（`path:start-end | 说明`、`path#Symbol | 说明`、`path | 说明`），覆盖待改代码与受影响测试；服务端派发切出最新工作区时实时切片内联（支持字节预算保护与重叠行合并），无需在 `description` 手抄大片代码。
   - **范围路径声明**（适用 `allowedScopes` / `excludedScopes` / `proposedScopes` / `approvedScopes` / `scope expand --paths`）：
     - 推荐使用仓库根相对路径（单文件如 `Src/Foo/Bar.cs`，目录如 `Src/Foo/**` 或 `Src/Foo/`，支持 `*`/`**`/`?` 通配符）；
     - `ScopePathMatcher` 会自动将已存在目录归一化补 `/**`，并自动将严格位于当前仓库或 Worktree 内的绝对路径转为相对路径（仓库外路径与 `..` 穿越仍严格拦截）。
   - **拆单粒度与模型分级**：共享同一批核心文件、强串行的小改动优先合并；按复杂度分级指定 `model`（核心架构用高阶档位，常规/文档/小改动用 `flash` 或更轻档位）。
   - **旧测试影响面**：改既有行为/接口的子单须在 `description` 注明受影响旧测试目录或 `// 行为:` 标注；大跨度重构可在末尾单拆“跨模块回归测试修复与全量验证”子单。
3. **登记原设计师会话**：调 `agentboard session bind-wait <parentId> --session-id <当前会话ID> [--adapter <适配器>]`（默认 `wakeExistingSession=false`），显式记录原会话适配器（如 `antigravity`/`paseo`/`claude-code`）防跨适配器错投并便于归档父单时一并归档；仅短时等待需唤醒当前原会话时才传 `--wake-existing` 并后台运行返回的等待命令。
4. **发布全部子单与父单**：先逐一 `agentboard task publish <C>` 发布所有子单，再 `agentboard task publish <parentId>` 发布父单（因隐式依赖全部未归档直接子单自动进入 `Blocked` 不占槽）；后续若向 `Blocked`/`Queued`/`Waiting(HumanAction)`/`Done` 父单追加子单，系统自动联动回退或重开父单至 `Blocked`，零触碰父单 `dependencyIds`。除非用户明确要求存草稿或存在待拍板冲突，不要停留在草稿状态。
5. **直接汇报并结束本轮**：无需长挂等待进程。全部子单终结后看板自动拉起干净的 `[#P][收尾]` 会话并注入所有子单提交与交付摘要。

## 三、父单收尾前独立审计轮次（`RequireParentAuditRound`）

- 仓库默认开启 `RequireParentAuditRound`：当父单存在有效（非 `Cancelled`）子单时，`[#P][收尾]` 关闭前优先调用托管审计命令 `agentboard audit run <parentId>`（等价于 `agentboard gov run-parent-audit <parentId>`）——服务端按全 VCS 中立 Diff（支持 Git / SVN / Directory）自动生成唯一 `auditorId`，以只读模式拉起独立审查会话（覆盖全 5 大 Harness）、校验工作区未篡改并落盘报告至 `audits/round-<n>.md`。
- 若目标适配器不可用可降级手工审计：每轮派遣**全新**独立只读子代理审查后调用 `agentboard audit record <parentId> --verdict <Passed|NeedsChanges|Blocked> --auditor-id <本轮唯一ID> --findings <...> --summary "..." --report-content @report.md`（严禁复用历史 `auditorId`）。
- **分轮次硬收敛门禁（`MaxParentAuditRounds`，默认 3）**：
  - **R1**：全量审查跨子单集成、旧测试回归、技术债与程序边界（`[P0]`/`[P1]` 阻塞，`[P2]`/`[P3]`/`[Nit]`/`[Info]`/`[Minor]` 含 `[P2-1]` 等带编号前缀均不阻塞）；
  - **R2**：仅增量核查上轮阻塞项闭环及 R1 整改引入的新回归；
  - **终审上限轮（如 R3）**：仅真 `[P0]`（崩溃/数据损坏/安全绕过/死锁/功能回归）阻塞并自动转 `Blocked` 升级人工，非 `[P0]` 自动降级 `[Nit]` 记入报告并放行 `Passed`，物理禁止 R4+ 无限循环。
- **`[收尾]` 整改与测试**：若父单需修改代码整改，经 `agentboard plan start <parentId>` 获取隔离目录，跑全量测试**必须**走 `agentboard test --wait` 托管队列（勿在终端并发裸跑），过测后走 `agentboard submit -m "..." [--auto-merge true|false]` 显式确认或覆写合入策略（默认 `true` 合入主干）；无需改代码则走 `agentboard complete -m "..."`。

## 四、低耗监控、预打包仲裁、外部会话与定时建单

- **低耗进度查询**：优先调 `agentboard task progress <taskId> --budget-bytes 2048` 获取定长紧凑摘要。
- **治理工具与预打包仲裁**：`agentboard gov` 支持 `get` / `check-scope` / `request-expand` / `approve-expand` / `reject-expand` / `record-review` / `run-parent-audit` / `record-parent-audit` / `export-report` / `grant-scale-waiver` / `retry-child`（未开启 `allowAgentSelfExpandScope` 时子单不可自批扩范围）：
  - **子单受控重激活**：父单仲裁遇 `Failed` 子单且根因已排除或属瞬时派发/网络故障时，可调 `agentboard task retry <childId> --from-task-id <parentId> --reason "..."`（或 `gov retry-child <childId> --from-task-id <parentId> --reason "..." [-m "..."]`），仅允许所属父单重激活 `Failed` 子单（永不复活 `Cancelled`，受 `MaxParentArbitrationRetries` 熔断上限保护）。
  - **部分批准与黑名单精确豁免**：`gov approve-expand <childId> --pending-revision-id <revId> --from-task-id <parentId> [--paths <p1,p2>] [--allow-excluded-override] [--approval-text "..."] [--if-revision <N>]` 支持传 `--paths` 子集执行部分批准（未批路径自动落库为 `Rejected`，不会静默放行）；`--allow-excluded-override` 仅限所属父单或人工 UI 对精确单文件路径开启（禁止通配符 `*`/`?` 或目录），且须附非空 `--approval-text`。工单进入终态（`Done`/`Cancelled`）后未决申请自动关闭为 `Superseded`。
  - 子单触发仲裁时服务端自动预打包 ≤2.5KB 紧凑上下文（含 VCS DiffStat、活跃兄弟范围冲突预检与未读请示）；离线会话唤醒在 ≤4KB 预算内直接内联全部未读消息与附件路径并标记已读。
- **外部运行中会话追踪**：`agentboard session attach <sessionId> --title "..." --auto-complete-on-idle-push true`。
- **定时自动建单**：`agentboard schedule list|create|update|delete|toggle|trigger-now|clear-warning` 支持固定间隔或 5 段 Cron；若同定时任务上个工单尚未终结，系统自动拦截并在看板保留警告标识。

## 五、跨工单拆分子单、限时等待与持久存储/信箱

1. **执行中派发子单与限时等待（防死锁）**：
   - 先 `agentboard task list --active` 排冲突，再 `agentboard task create --parent <当前ID> --publish true ...`；
   - 调 `agentboard collab wait <当前ID> --targets <id1,id2> --mode All --timeout 300 --block`（支持 `All|Any`，最大 3600s），进入 `Waiting` 后**自动释放执行槽防死锁**；`--block` 同进程阻塞等待（断线可用 `agentboard wait collab <当前ID>` 重连），唤醒时固定吐出全部未读信箱消息。
   - 调 `agentboard task commits <taskId>` 检查关联工单提交与改动文件。
2. **工单专属持久存储空间（`agentboard file`）**：
   - 独立于代码工作区（默认 `~/.agentboard/repos/<repoId>/task-storage/task-{id}/`），**归档后永久保留且看板可直览**。文档内图片与子文档统一用相对路径（如 `![架构图](./assets/arch.png)`）。
   - 支持子命令：`list`、`read`（支持 `--start-line`/`--end-line`）、`write`（支持 `--mark-as-plan` / `--mark-as-walkthrough`）、`edit`（`--old-text`→`--new-text` / `--append-text`）、`import`、`upload`、`download`、`delete`、`open-folder`。建单/更新/发消息时也可直接传 `--attachment-paths` 入库。
3. **持久化信箱与运行中插话（`agentboard msg`）**：
   - 调 `agentboard msg send <targetTaskId> -m @msg.md --attachment-paths a.png --from-task-id <ID> --kind Instruction`（支持 `Instruction|Question|Reply|Notice`）紧急协调；
   - 调 `agentboard msg steer <targetTaskId> -m "..." [--live]` 发送运行中补充指令（支持 `--if-revision`；`Antigravity`/`Paseo`/`RemoteBridge` 支持即时投递或安全降级，`Claude Code`/`Codex` 安全入队并在下一步边界注入；终态返回 `409 STEERING_REJECTED`）；
   - 调 `agentboard msg list [taskId]` 查阅消息与附件；若信箱有未确认 `Instruction`，`agentboard submit` 会先拦截提醒，处理后传 `--ack` 放行。

## 六、`agentboard.collab/1` 标准协作契约

1. **离线自省与精简回执**：新接入 Agent 优先执行 `agentboard schema [topic] [--role ...] [--example]` 获取参数约束，查询/交卷优先加 `--brief` 降低上下文膨胀。
2. **乐观并发与禁止静默覆盖**：写操作与审批携带 `--if-revision <N>`；收到 `409 STALE_REVISION`（退出码 `4`，`retryable: false`）时**严禁自动拉取新版重试覆盖人工修改**，必须重读状态核对意图。
3. **幂等执行键（`--key`）与四态回执**：高风险写入携带 `--key <id>`（`^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$`），同键同摘要自动重放（`replayed=true, stateChanged=false`），异摘要返回 `409 IDEMPOTENCY_KEY_CONFLICT`；以 `meta.stateChanged` 与 `meta.verified` 判定结果，勿仅凭退出码 `0` 推断成功。
4. **诚实回滚与 Follow Agent**：`agentboard checkpoint rollback <taskId> <cpId>` 在全 6 种 VCS 模式下若检测到人工分叉，默认返回 `409 WORKSPACE_DIVERGED` 保护人工字节，仅匹配 `--expected-fingerprint` 或显式 `--force` 放行；看板端 SSE `/api/events` 支持 `Follow Agent` 自动高亮与人工交互自动暂停。
5. **受控扩展（`agentboard.extensions/1`）**：优先用 `agentboard ext list|describe|schema|plan|run|verify|jobs` 执行只读分析或主仓受信任 `CheckPresets` 扩展（15 分钟签名计划 + SHA-256 产物独立核验）。
