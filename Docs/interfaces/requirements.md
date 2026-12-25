# AgentBoard 接口需求规格说明书（IRS：`IF-01..IF-12`）

> 本文档采用 IEEE 830 / ISO/IEC/IEEE 29148 风格定义 `agentboard.collab/1` 与 `agentboard.extensions/1` 的 **12 组核心系统接口需求（`IF-01`–`IF-12`）**，明确每项需求的**关键性（Criticality）**与**验证方法（`T` = 自动化测试 / `I` = 静态审查与预算检查）**，并向下游 [设计说明（IDD）](./design.md) 与 [验证矩阵（V&V）](./verification.md) 提供端到端可追踪锚点。

---

## 1. 关键性与验证方法图例

| 标识 | 含义 |
| :--- | :--- |
| **Critical** | 核心数据一致性、并发防覆盖、权限隔离或防误删安全底线；任何回归阻断合入 |
| **High** | 多 Harness / 多 VCS / 全端契约齐平及 Token 经济性核心能力 |
| **Medium** | 运维诊断、基准观测与热更新便利性增强 |
| **T（Test）** | 通过 `Tests/AgentBoard.Tests/` 中的自动化单元/集成/端到端测试验证 |
| **I（Inspection）** | 通过 Schema 预算检查、文档/规则字节门禁、静态代码卫生扫描（`CiTestHygieneGuardTests`）或源码检查验证 |

---

## 2. 接口总览与追踪索引

| 接口 ID | 接口名称 | 关键性 | 验证方法 | 对应协议 / 子系统 |
| :--- | :--- | :---: | :---: | :--- |
| **IF-01** | 本机服务与统一 CLI 信封协议 | Critical | T + I | `agentboard.collab/1` CLI / HTTP 网关 |
| **IF-02** | 工单级乐观并发与审批防陈旧 | Critical | T | `TaskItem.Revision` 与审批绑定 |
| **IF-03** | 写入幂等执行键、四态回执与 `--brief` | Critical | T | `CliIdempotencyStore` & `CliBriefResponseProjector` |
| **IF-04** | 离线机器自省 Schema | High | T + I | `agentboard schema` & `GET /api/cli/schema` |
| **IF-05** | 全 6 VCS 检查点与诚实回滚分叉保护 | Critical | T | Git/SVN/Directory × Isolated/InPlaceBackup |
| **IF-06** | 结构化 SSE 事件流与三端 Follow Agent | High | T + I | `/api/events` & Web / MCP App / Paseo |
| **IF-07** | 分层 MCP 契约与四层字节预算门禁 | Critical | T + I | `UiOnly` / `board_ui_call` / `McpToolCatalog` |
| **IF-08** | 可编排工作流引擎与运行时推进契约 | High | T | `WorkflowRuntimeEngine` & `wfl_*`/`wft_*` |
| **IF-09** | 运行中步骤边界 Steering 与 5 Harness 对齐 | High | T | `TaskSteeringService` & 5 大适配器 |
| **IF-10** | SET 因果归因与 MDL 教训晋升闭环 | Medium | T | `WorkflowTraceExporter` & `RepoKnowledgeService` |
| **IF-11** | 声明式受控扩展协议（`agentboard.extensions/1`） | Critical | T + I | `plan -> run -> verify` & `board_manage_extensions` |
| **IF-12** | 热更新、双 Junction 原子切换与守护进程生命周期 | High | T + I | `UpdateService` / `UpdateApplier` / `Install.ps1` |

---

## 3. 分接口需求详述

### `IF-01` 本机服务与统一 CLI 信封协议（Critical | T + I）
- **REQ-IF01-1（统一信封与协议头）**：CLI 与 `/api/cli/invoke` 必须支持 `CliInvokeRequest` / `CliInvokeResponse`，响应头固定携带 `X-AgentBoard-Protocol: agentboard.collab/1` 与 `X-AgentBoard-Boot-Id`，且全部协议类型须支持 NativeAOT 源生成序列化。
- **REQ-IF01-2（角色收窄门禁）**：服务端基于 `X-AgentBoard-Role` 与 `X-AgentBoard-Tool-Profile` 取最窄交集执行门禁（`worker` ⊂ `orchestrator` ⊂ 模型可见工具），严禁提权；`appOnly` 工具走 CLI 一律返回 `403 CLI_TOOL_FORBIDDEN`（退出码 `5`）。
- **REQ-IF01-3（多级路由与中文路径安全）**：支持 `cwd` Query/Header、显式 `repoId`、`X-AgentBoard-Session` 路由；`X-AgentBoard-Root-Session` 仅允许反查 `repoId`，严禁隐式绑定 `taskId`。

### `IF-02` 工单级乐观并发与审批防陈旧（Critical | T）
- **REQ-IF02-1（单调递增修订号）**：每个工单维护单调递增 `Revision`（建单为 `1`，旧库幂等迁移补齐）；元数据、范围、受管文件、消息确认及 Steering 入队均原子递增 `Revision`。
- **REQ-IF02-2（冲突拒绝与非静默红线）**：携带 `--if-revision` / `expectedRevision` / `expectedTaskRevision` / `X-AgentBoard-If-Revision` 且与服务端当前值不一致时，必须返回 `409 STALE_REVISION`（退出码 `4`）与 `retryable: false`，禁止智能体自动拉新版静默重试覆盖。
- **REQ-IF02-3（审批绑定修订号）**：方案审批、扩范围审批与工作流 `approval` 节点均校验审批渲染时绑定的修订号，等待期间工单变更则直接拒绝旧审批。

### `IF-03` 写入幂等执行键、四态回执与 `--brief`（Critical | T）
- **REQ-IF03-1（键格式与规范化判重）**：`--key` / `IdempotencyKey` 须匹配 `^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$`（非法返回 `400` / 退出码 `2`）；同 `(RepoId, Tool, Key)` 且规范化请求 SHA-256 一致时（24h TTL 内）返回缓存回执且 `meta.replayed = true, meta.stateChanged = false`；异摘要返回 `409 IDEMPOTENCY_KEY_CONFLICT`（退出码 `4`）。
- **REQ-IF03-2（四态正交回执）**：`CliInvokeMeta` 显式返回 `protocol`、`stateChanged`（`true|false|null`）、`replayed`、`revisionBefore`、`revisionAfter`、`verified`（`true|false|null`）与 `receiptId`。
- **REQ-IF03-3（精简投影）**：传入 `--brief` / `Brief=true` / `X-AgentBoard-Brief: true` 时仅返回紧凑核心字段（`brief: true`），压缩上下文开销。

### `IF-04` 离线机器自省 Schema（High | T + I）
- **REQ-IF04-1（离线零服务端依赖）**：`agentboard schema [topic] [--role worker|orchestrator|ops] [--example]` 必须在服务端不可达时离线输出受控 JSON Schema（`additionalProperties: false`），并与 `GET /api/cli/schema` 契约一致。
- **REQ-IF04-2（全量新能力覆盖）**：自省目录须覆盖 `schema`、`ext` 全子命令、`msg steer`、`checkpoint rollback` 及全局协议参数（`--if-revision`、`--key`、`--brief`）。

### `IF-05` 全 6 VCS 检查点与诚实回滚分叉保护（Critical | T）
- **REQ-IF05-1（6 模式全齐平）**：Git（`Worktree`/`InPlaceBackup`）、SVN（`Isolated`/`InPlaceBackup`）、Directory（`Isolated`/`InPlaceBackup`）均须支持仓外检查点 `save`/`list`/`diff`/`rollback` 与 `index.json` 追踪指纹维护。
- **REQ-IF05-2（分叉拦截与字节级保留）**：默认 `rollback` 检测到当前工作区指纹与预期不一致时，必须返回 `409 WORKSPACE_DIVERGED`（退出码 `4`）与完整 `divergedFiles`，100% 保留人工修改字节。
- **REQ-IF05-3（显式放行与审计）**：仅当传入匹配的 `--expected-fingerprint` 或显式 `--force` 时才执行回滚；`--force` 须写入工单审计事件 `[CHECKPOINT_FORCE_ROLLBACK]`。

### `IF-06` 结构化 SSE 事件流与三端 Follow Agent（High | T + I）
- **REQ-IF06-1（游标续传与缺口重同步）**：`GET /api/events` 支持 `Last-Event-ID` 与 `?since=<seq>`；`BoardChangeNotifier` 维护单调 `seq` 与分仓/全局环形缓存，游标淘汰或超前时下发 `resync_required`；同时提供 `GET /api/events/recent` 轮询端点。
- **REQ-IF06-2（隐私脱敏）**：SSE 事件负载严禁泄露本机绝对路径、UNC 路径或 API 密钥/Token，超长摘要按上限截断。
- **REQ-IF06-3（防打扰跟随）**：Web、MCP App 与 Paseo 三端支持 Follow Agent 自动定位与 `2400ms` 高亮动画；检测到 `pointerdown` / `wheel` / `keydown` 交互立即切换为 `Paused`。

### `IF-07` 分层 MCP 契约与四层字节预算门禁（Critical | T + I）
- **REQ-IF07-1（UiOnly 极薄壳与 `board_ui_call` 门禁）**：默认 `UiOnly` 仅暴露 `open_agent_board` 与 `board_ui_call`（总计 `<= 400 B`）；`board_ui_call` 须强制校验 `SupportsMcpAppUi`、白名单、内层 `approvalNonce` 与外层 `repoId` 透传。
- **REQ-IF07-2（四层字节预算护栏）**：`McpToolCatalog` 严格守住单工具 `<= 2200 B`、Eager `<= 15000 B`、ModelVisible `<= 24000 B`、Total `<= 28000 B`。

### `IF-08` 可编排工作流引擎与运行时推进契约（High | T）
- **REQ-IF08-1（双载体运行态）**：同时支持轻量会话级 `session_local`（`wfl_*`，独立 `workflow-runs.db` 与产物淘汰）和工单绑定级 `task_bound`（`wft_*`）。
- **REQ-IF08-2（安全与门禁）**：AI 推进需匹配 `stepToken`，禁止绕过 `approval`（`approvalNonce` 仅限人类 UI 渠道）、禁止修改 `builtin:*`、带 `taskId` 禁止 `--scope repo`、禁止保存 `verify(mode: command)`；5 级 Skill 冻结注入。

### `IF-09` 运行中步骤边界 Steering 与 5 Harness 对齐（High | T）
- **REQ-IF09-1（前缀缓存不变量）**：工作流步骤边界消费 Steering 指令后，只能追加于 `VolatileStepPrompt` 尾部，严禁修改 `StablePrefix`。
- **REQ-IF09-2（5 大 Harness 能力与安全降级）**：`Antigravity`、`Paseo`、`DeepSeek Harness`（`RemoteBridge`）支持 `SupportsLiveSteering = true` 并在非活跃或追发失败时安全降级入队；`Claude Code`、`Codex` 显式声明 `SupportsLiveSteering = false` 并安全降级至步骤边界；终态工单返回 `409 STEERING_REJECTED`（退出码 `4`）。

### `IF-10` SET 因果归因与 MDL 教训晋升闭环（Medium | T）
- **REQ-IF10-1（因果归因拆账）**：步骤执行记录与 `WorkflowTraceExporter` / `WorkflowAnalyticsAggregator` 区分技术返工与 `HumanIntentOrAestheticChange`，计算 `TechnicalReworkRate` 时必须剔除人类意图/审美变更。
- **REQ-IF10-2（MDL 生命周期）**：`RepoKnowledgeService` 按独立工单复用数、后续返工率与零命中天数评估 `RepoLesson` 晋升候选（`Skill` / `CheckPreset`）与淘汰候选，并支持 `mark_promoted` / `retire`。

### `IF-11` 声明式受控扩展协议（`agentboard.extensions/1`）（Critical | T + I）
- **REQ-IF11-1（封闭 Schema 与沙箱安全）**：扩展输入 Schema 强制 `additionalProperties: false`、嵌套深度 `<= 5`、参数 `<= 48`、禁 `$ref`/`pattern`；清单禁止 `shell`/`exec`/`installScript` 与越权权限；发现优先级 `repo > global > builtin` 且严禁发现隔离 Worktree 内扩展（违规返回 `403 EXTENSION_FORBIDDEN` / `400 EXTENSION_INVALID_INPUT`）。
- **REQ-IF11-2（两阶段签名与独立核验）**：`plan` 签发 15 分钟 64 位 SHA-256 `planId`（过期 `409 EXTENSION_PLAN_EXPIRED`）；`run(key)` 支持幂等重放/冲突；`verify` 独立回读核验文件大小与 SHA-256。
- **REQ-IF11-3（全端打通与 Compact MCP）**：HTTP `/api/extensions/*`、CLI `agentboard ext`、MCP 单聚合工具 `board_manage_extensions` 与 Web / Paseo 自动表单保持契约一致。

### `IF-12` 热更新、双 Junction 原子切换与守护进程生命周期（High | T + I）
- **REQ-IF12-1（双模式启动与锁护栏）**：`ServerHostCommandResolver` 统一支持 `ReleaseBundle` 与 `GitSource`（含 `.old-runtime` 路径修正）；`UpdateLockHelper` 提供更新互斥锁与停机令牌常量时间校验。
- **REQ-IF12-2（无锁原子切换与包完整性）**：`UpdateApplier` 通过 `current` 与 `bin` 双 Junction 原子切换 `Server + CLI`，并将 `~/.agentboard/skills` 及 Antigravity 插件只读子目录（`skills`/`rules`/`assets`）通过安全 Directory Junction（非 Windows 回退 `SymbolicLink`）联接至单一事实源，同时同步 `server-host.json`、`AGENTS.md` 与 `hooks.json`/`mcp_config.json`；清理旧联接严禁递归删源目录；下载包强制校验 SHA-256 并拦截 Zip-Slip。
