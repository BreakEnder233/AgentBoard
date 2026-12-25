# AgentBoard 阿拉克涅标准协作协议规范（`agentboard.collab/1` & `agentboard.extensions/1`）

> 本文档定义 AgentBoard 跨 CLI、HTTP REST、MCP 网关、工作流引擎、全 5 大 Harness 适配器及全 6 种 VCS 隔离模式的统一 AI 协作协议标准。任何新增或修改多端交互的模块均须严格遵守本规范，不得私自偏离字段命名、HTTP 状态码、CLI 退出码或并发边界。

---

## 1. 协议标识与版本策略

| 协议层 | 协议标识常量 | 标识字符串 | 传输载体与兼容规则 |
| :--- | :--- | :--- | :--- |
| **核心协作协议** | `ProtocolConsts.COLLAB_PROTOCOL_VERSION` | `"agentboard.collab/1"` | HTTP 响应头 `X-AgentBoard-Protocol`、SSE 事件流、`CliInvokeMeta.Protocol` |
| **声明式扩展协议** | `ExtensionProtocolConsts.PROTOCOL_VERSION` | `"agentboard.extensions/1"` | HTTP `/api/extensions/*` 响应头 `X-AgentBoard-Protocol`、`extension.json` 清单及 `plan`/`job` 记录 |

### 1.1 向后兼容与演进规则
1. **向后兼容请求扩展**：`CliInvokeRequest` 新增字段 `IfRevision`（`long?`）、`IdempotencyKey`（`string?`）、`Brief`（`bool?`）全部可空；未携带时按原有默认行为运行（不破坏既有脚本与旧插件）。
2. **统一 HTTP 协议头**：
   - `X-AgentBoard-Protocol`：协议版本声明与响应标识（`"agentboard.collab/1"` 或 `"agentboard.extensions/1"`）。
   - `X-AgentBoard-If-Revision`：乐观并发预期修订号（长整型）。
   - `X-AgentBoard-Idempotency-Key`：幂等执行键。
   - `X-AgentBoard-Brief`：精简回执开关（`"true"` / `"false"`）。
   - `X-AgentBoard-Boot-Id`：服务端进程启动实例标识，用于 CLI 探测服务重启并自动刷新环境同步缓存。
3. **破坏性变更升级**：仅当删除必填字段、修改已有错误码语义或收紧兼容默认行为时，才允许递增主版本号（如 `agentboard.collab/2`）。

---

## 2. 乐观并发 `Revision` 与禁止静默覆盖红线

### 2.1 单调修订号契约
- `TaskItem.Revision` 为 SQLite 持久化的单调递增正整数（建单初值 `1`；旧库由 `SqliteTaskRepository.Initialize` 通过幂等 `EnsureColumnExists` 迁移补齐默认值 `1`）。
- 凡修改工单元数据（`UpdateTask`）、批准/扩范围（`ApproveExpandScope` / `RejectExpandScope`）、写入/编辑/删除工单受管文件（`TaskStorageService`）、确认指令消息（`AcknowledgeTaskMessages`）或入队运行中补充指令（`TaskSteeringService.EnqueueNote`），均须原子递增 `Revision`。

### 2.2 `409 STALE_REVISION` 与防覆盖红线
- 写入口支持通过 CLI `--if-revision <N>`、`CliInvokeRequest.IfRevision`、HTTP `expectedRevision` / `expectedTaskRevision` 或 `X-AgentBoard-If-Revision` 传入期望修订号。
- 当实际修订号与期望修订号不一致时，服务端**必须拒绝写入**并返回：
  - **HTTP 状态码**：`409 Conflict`
  - **CLI 退出码**：`4`（`CliExitCodes.ConflictOrGovernanceGate`）
  - **结构化错误码**：`CliErrorCodes.STALE_REVISION`
  - **错误详情 `details`**：`{ taskId, expectedRevision, currentRevision, retryable: false }`

> [!CAUTION]
> **禁止静默覆盖红线（Mandatory Non-Retry Rule）**：`retryable` 固定为 `false`。智能体在收到 `STALE_REVISION` 后，**严禁自动重新拉取最新 `Revision` 并静默重试覆盖写入**。必须立即停止当前写操作，重新读取最新工单状态、消息与 Diff 核对人工变更意图后，再决定是否重新规划或向人类确认。

### 2.3 审批防陈旧绑定
- 看板 UI（Web / MCP App / Paseo）与工作流审批卡片在渲染时绑定当前 `task.revision`（传 `expectedRevision` / `expectedTaskRevision`）。
- 若在人类审阅等待期间 Agent 或其他会话修改了工单，提交 `POST /api/tasks/{id}/approve-plan`、`POST /api/workflows/runs/{runId}/approval` 或扩范围审批时，服务端直接返回 `409 STALE_REVISION` 并驱使前端刷新最新状态，杜绝“批准基于过时上下文的变更”。

---

## 3. 幂等执行键与四态回执真值表

### 3.1 幂等执行键规则（`--key` / `IdempotencyKey`）
- **格式正则（跨 CLI / HTTP / MCP 统一）**：`^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$`（长度 1–128，首字符仅限字母/数字/下划线）。格式非法在 CLI 本地或网关入口立即以退出码 `2` / HTTP `400 INVALID_ARGUMENTS` 拒绝。
- **规范化摘要计算**：`CanonicalJsonHasher.ComputeCanonicalSha256` 对请求载荷执行 JSON 键名递归规范排序后计算 SHA-256（忽略 JSON 属性顺序差异）。
- **判重表与 TTL**：`CliIdempotencyStore` 在 SQLite 维护 `(RepoId, Tool, IdempotencyKey) -> (RequestSha256, ResponseDataJson, ReceiptId, CreatedAtUtc)`，默认 **24 小时 TTL**。
- **三分支语义**：
  1. **首次执行（Miss / Expired）**：正常执行业务写操作，落盘回执并返回 `replayed: false`、`stateChanged: true`（视业务是否改态而定）。
  2. **同键同摘要（ReplayHit）**：不重复执行副作用，直接返回缓存回执，且**强制覆写** `meta.replayed = true`、`meta.stateChanged = false`。
  3. **同键异摘要（DigestConflict）**：返回 HTTP `409 Conflict` / CLI 退出码 `4` / 错误码 `CliErrorCodes.IDEMPOTENCY_KEY_CONFLICT`。
- **进程崩溃恢复铁律**：若进程中断导致写入结果未知，禁止框架静默自动重放；须由调用方携带原 `--key` 查验状态或明确决策。

### 3.2 四态正交回执真值表
`CliInvokeMeta` 显式拆分受理、状态变更、重放与独立核验四个正交维度：

| 字段 | 类型 | 含义与取值约定 |
| :--- | :--- | :--- |
| `ok` (响应顶层) | `bool` | 命令/请求是否被合法受理执行 |
| `meta.stateChanged` | `bool?`（`true \| false \| null`） | 本次调用是否实际改变服务端状态；`null` 显式表达未知；只读查询与幂等重放固定为 `false` |
| `meta.replayed` | `bool?` | 是否命中幂等缓存重放（命中为 `true`，首次为 `false`） |
| `meta.revisionBefore` / `meta.revisionAfter` | `long?` | 执行前后工单修订号快照 |
| `meta.verified` | `bool?`（`true \| false \| null`） | 是否经独立回读校验通过（如扩展 `verify` 核验字节数与 SHA-256）；未校验时为 `null` |
| `meta.receiptId` | `string?` | 服务端签发的唯一回执追踪 ID（如 `rcpt_*`） |

> [!IMPORTANT]
> **禁止结果推断**：任何调用方（含智能体与编排器）**严禁仅凭 `ok: true`、CLI 退出码 `0` 或目标文件已存在来推断持久化或验收成功**；必须依据 `stateChanged`、`revisionAfter` 与 `verified` 判定真实状态。

### 3.3 `--brief` 精简投影
- 全局参数 `--brief`（或 `CliInvokeRequest.Brief = true` / `X-AgentBoard-Brief: true`）通过 `CliBriefResponseProjector` 裁剪冗余大字段（如长描述、完整消息历史、冗长测试标准输出与完整 Prompt 正文），输出 `{ "brief": true, ...核心摘要字段 }`，并将 `meta.stateChanged` 置为 `false`（只读工具），显著降低高频查询 Token 消耗。

---

## 4. 诚实回滚与全 6 VCS 分叉保护

- **全 6 模式强制齐平**：`Git(Worktree / InPlaceBackup)`、`SVN(Isolated / InPlaceBackup)`、`Directory(Isolated / InPlaceBackup)` 统一经 `IVcsWorkspaceProvider` 与仓外 `VcsCheckpointStore` 管理检查点，在 `index.json` 维护 `lastTrackedCheckpointId`、`lastTrackedWorkspaceFingerprint` 与 `lastTrackedFiles`。
- **分叉拦截逻辑**：
  1. 执行 `checkpoint rollback` 前实时计算当前工作区树指纹 `ComputeWorkspaceFingerprintAsync`。
  2. 默认（`force = false` 且未传入匹配的 `expectedFingerprint`）一旦当前指纹与 `lastTrackedWorkspaceFingerprint` 不一致，**立即阻断回滚**，返回 HTTP `409` / CLI 退出码 `4` / `CliErrorCodes.WORKSPACE_DIVERGED`（附 `checkpointId`、`expectedFingerprint`、`currentFingerprint`、`divergedFiles`），**并确保人工修改字节级 100% 原样保留**。
  3. 仅当调用方传入与当前现场实测一致的 `--expected-fingerprint <sha256>`，或显式确认 `--force`（在工单事件记录 `[CHECKPOINT_FORCE_ROLLBACK]` 及涉及文件审计详情）时才执行还原，并原子更新 `index.json` 追踪指纹。

---

## 5. SSE Follow Agent 与防打扰交互契约

- **事件通道**：`GET /api/events`（SSE，支持 `Last-Event-ID` 请求头或 `?since=<seq>` 查询参数）及轮询端点 `GET /api/events/recent?since=<seq>&repoId=<id>`（供 Paseo 等客户端使用）。
- **单调游标与缺口检测**：`BoardChangeNotifier` 分配全局严格单调 `seq`（同时维护全局与分仓有界环形缓存）。当客户端 `since` 落后于已淘汰序号或超前于服务端 `latestSeq`（如服务重启）时，下发 `event: resync_required` 通知前端执行全量快照重同步；正常情况推送 `event: board_activity`（携带 `id: <seq>`）并向后兼容推送 `event: board_changed`。
- **隐私清洗**：`BoardActivitySanitizer` 强制剥离 Windows/POSIX 本机绝对路径、UNC 路径与凭据片段（如 `api_key=`、`Bearer` JWT、`sk-`、`ghp_`），将 `TargetId` 降级为安全相对文件名，并截断超长 `Summary`（≤ `BoardActivitySanitizer.MAX_SUMMARY_LENGTH`）。
- **Follow Agent 状态机与防打扰原则**：Web 与 MCP App（`followAgent.ts`）及 Paseo 端维护 `Connecting / Following / Waiting / Paused / Reconnecting / Disconnected` 状态；收到外部事件后平滑定位并给予 `2400ms` 高亮动画（`data-agent-flash`）；**一旦检测到人类 `pointerdown` / `wheel` / `keydown` 交互立即自动切入 `Paused`**，绝不抢夺人类焦点或关闭当前模态框。

---

## 6. 运行中步骤边界 Steering 与多 Harness 对齐

- **统一入口**：CLI `agentboard msg steer <taskId> -m "..." [--live]`、MCP `board_send_message(kind="Steering")`（查询队列传 `steeringOnly=true`）与看板详情抽屉；写入受 `expectedRevision` 乐观并发保护，终态工单（`Done`/`Cancelled`）一律返回 `409 STEERING_REJECTED`（CLI 退出码 `4`）。
- **全 5 大 Harness 能力矩阵与安全降级**：
  - `Antigravity`、`Paseo`、`DeepSeek Harness`（`RemoteBridge`）：声明 `SupportsLiveSteering = true`。当 `DeliveryMode = LiveIfSupported` 且目标会话处于活跃运行态时尝试即时投递（`DeliveryChannel = live_delivered`）；若会话非活跃或追发失败（如 501 / 409 / exited），**自动安全降级入队**（`DegradedToQueue = true`，`DeliveryChannel = degraded_to_step_boundary`），零丢失。
  - `Claude Code`、`Codex`：声明 `SupportsLiveSteering = false`（附明确 `SteeringDegradationReason`），永不粗暴中断或向子进程注入非法信号，统一安全降级为步骤边界队列。
- **Prefix Cache 零破坏不变量**：在下一安全步骤边界，`WorkflowCoordinator` 原子消费未读指令并记录 `ConsumedByStepExecutionId` 与 `DeliveryChannel = step_boundary`；`WorkflowPromptComposer` **严格将补充指令追加至 `VolatileStepPrompt` 动态尾部（位于 Diff 之后）**，确保 `StablePrefix` 逐字节不变。

---

## 7. SET 因果归因与 MDL 教训晋升闭环

- **SET 返工归因模型**：`WorkflowStepExecutionRecord` 与 `WorkflowTraceExporter` / `WorkflowAnalyticsAggregator` 记录 `ReworkCauseKind`（`Unknown`、`ToolOrEnvError`、`StaleConflict`、`PolicyOrScopeViolation`、`CodeOrTestDefect`、`HumanIntentOrAestheticChange`）与 `ReworkCauseConfidence`（`Unknown`、`Inferred`、`Explicit`）。
- **拆账口径硬规范**：**计算技术返工率 `TechnicalReworkRate` 时必须剔除 `HumanIntentOrAestheticChange`**（`TechnicalReworkCount / TotalStepExecutions`），防止将人类临时变更需求或视觉审美微调误计为 AI 或工作流缺陷。
- **MDL 驱动的知识生命周期**：`RepoKnowledgeService` 统计每条 `RepoLesson` 的 `InjectedCount`、`DistinctTaskCount`（同工单重复注入不虚增独立任务数）与关联工单后续返工率 `SubsequentReworkRate`。通过 `EvaluateLessonLifecycle` 产出：
  - **晋升候选（`CandidatePromotion`）**：跨多个独立工单持续复用且低返工，按类别建议晋升为冻结 `Skill`（如 `repo:.agentboard/skills/<slug>/SKILL.md`）或确定性 `CheckPreset`（`CheckPreset:<name>`）。
  - **淘汰候选（`RetirementCandidate`）**：高注入高返工（噪声教训）或超期零命中（默认 `StaleUnusedDays = 30`）。通过 `mark_promoted` / `retire` 完成状态闭环。

---

## 8. 声明式受控扩展协议（`agentboard.extensions/1`）

1. **封闭 JSON Schema 子集（`BoundedExtensionSchemaValidator`）**：强制根节点 `type: "object"` 且 `additionalProperties: false`；嵌套深度 `<= 5`；总参数数 `<= 48`；**禁用 `$ref`（本地/远程）与 `pattern` 正则**；运行时拒绝未知字段与越界值，归一化默认值，并提供剥离冗余自然语言的 `BuildCompactSchema`。
2. **静态安全门禁与三层发现（`ExtensionManifestValidator` / `ExtensionDiscoveryService`）**：
   - 清单禁止声明 `shell` / `exec` / `installScript` 等任意执行字段；权限必须命中白名单（如 `tasks.read`、`storage.export`、`check_preset.invoke`）；`check_preset` 处理器仅允许引用主仓 `.agentboard.json` 已登记的受信任 `CheckPresets`；越权或未登记预设一律返回 `403 EXTENSION_FORBIDDEN`（CLI 退出码 `5`）。
   - 发现优先级 `repo > global > builtin`（含内置只读 `builtin:repo-health-audit` 与 `builtin:delivery-manifest`），**绝不扫描或加载隔离 Worktree 内的扩展清单**。
3. **两阶段签名执行与独立核验（`ExtensionExecutionEngine`）**：
   - `plan` 计算规范化输入、扩展与修订号摘要，签发 64 位 SHA-256 `planId`（**15 分钟 TTL**，过期返回 `409 EXTENSION_PLAN_EXPIRED`）；支持 `ifRevision` 校验（`409 STALE_REVISION`）。
   - `run(planId, key)` 按统一幂等键语义执行标准状态机（`checking -> queued -> running -> publishing -> succeeded`），记录产物路径、字节数与 SHA-256。
   - `verify(jobId | key)` 独立回读磁盘产物校验大小与 SHA-256；若产物遭篡改则置 `verified = false` 且状态切为 `verification_failed`。
4. **Compact MCP 预算守卫**：MCP 仅暴露单个紧凑聚合工具 `board_manage_extensions`（`find | info | execute | job`），严格满足 `McpToolCatalog` 四层字节上限（单工具 `<= 2200 B`、Eager `<= 15000 B`、ModelVisible `<= 24000 B`、Total `<= 28000 B`）。

---

## 9. 统一结构化错误码与 CLI 退出码对照表

| 结构化错误码（`CliErrorCodes`） | HTTP 状态码 | CLI 退出码（`CliExitCodes`） | 典型触发场景 |
| :--- | :---: | :---: | :--- |
| `INVALID_ARGUMENTS` / `EXTENSION_INVALID_INPUT` | `400` | `2` (`InvalidArguments`) | 非法 `--key` 格式、Schema 未知字段/越界/超深度/含 `$ref` 或 `pattern` |
| `CLI_TOOL_FORBIDDEN` / `CLI_ROLE_FORBIDDEN` / `EXTENSION_FORBIDDEN` | `403` | `5` (`Forbidden`) | `appOnly` 工具走 CLI、Role 越权、清单含 Shell/越权权限/未信任 `CheckPreset` |
| `NOT_FOUND` | `404` | `3` (`NotFound`) | 工单、检查点、工作流运行或扩展不存在 |
| `STALE_REVISION` | `409` | `4` (`ConflictOrGovernanceGate`) | `--if-revision` / `expectedRevision` / 审批卡片修订号过期（`retryable: false`） |
| `IDEMPOTENCY_KEY_CONFLICT` | `409` | `4` (`ConflictOrGovernanceGate`) | 相同 `--key` 携带不同规范化请求摘要 |
| `WORKSPACE_DIVERGED` | `409` | `4` (`ConflictOrGovernanceGate`) | `checkpoint rollback` 检测到人工未登记分叉修改 |
| `STEERING_REJECTED` | `409` | `4` (`ConflictOrGovernanceGate`) | 向终态工单（`Done`/`Cancelled`）发送运行中补充指令 |
| `EXTENSION_PLAN_EXPIRED` | `409` | `4` (`ConflictOrGovernanceGate`) | 扩展 `planId` 超过 15 分钟有效期 |
| `UNREGISTERED_WORKSPACE_REPO` | `409` | `4` (`ConflictOrGovernanceGate`) | 当前 `cwd` 为未登记项目目录 |
| 服务端不可达 / 内部错误 | `503` / `500` | `6` (`ServerUnreachable`) / `1` (`ServerOrUnknownError`) | 本地后台服务未启动或未预期内部异常 |
