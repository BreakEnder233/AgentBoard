# AgentBoard 接口设计说明书（IDD：`IF-01..IF-12`）

> 本文档精确映射 [IRS（`IF-01..IF-12`）](./requirements.md) 到当前代码库已落地的真实文件路径、端点路由、数据结构、错误码与字节上限阈值。

---

## 1. 模块分层与核心文件映射

| 接口 ID | 协议 / 领域层 | 服务端 / 引擎层 | CLI / 适配器 / 前端层 |
| :--- | :--- | :--- | :--- |
| **IF-01** | `Src/AgentBoard.Protocol/` (`ProtocolConsts.cs`, `CliExitCodes.cs`, `CliProtocolModels.cs`, `CliProtocolJsonContext`) | `Src/AgentBoard.Server/Endpoints/CliApiEndpoints.cs` | `Src/AgentBoard.Cli/` (`Program.cs`, `CliArgParser.cs`, `BoardApiClient.cs`, `CommandRouter.cs`, `CliJsonContext.cs`) |
| **IF-02** | `Src/AgentBoard.Core/Models/` (`TaskItem.cs`, `UpdateTaskRequest.cs`, `TaskGovernanceModels.cs`)<br>`Src/AgentBoard.Core/Storage/SqliteTaskRepository.cs` | `Src/AgentBoard.Core/Services/` (`TaskBoardService.cs`, `TaskGovernanceService.cs`, `TaskStorageService.cs`)<br>`Src/AgentBoard.Server/Endpoints/` (`BoardApiEndpoints.cs`, `WorkflowApiEndpoints.cs`) | `McpAppUi/src/components/` (`detailDrawer.ts`, `taskModal.ts`)<br>`McpAppUi/src/utils/conflictGuard.ts`<br>`paseo-agent-board/client/task-detail-panel.tsx` |
| **IF-03** | `Src/AgentBoard.Protocol/CliProtocolModels.cs` | `Src/AgentBoard.Core/Storage/CliIdempotencyStore.cs`<br>`Src/AgentBoard.Server/Services/CliBriefResponseProjector.cs`<br>`Src/AgentBoard.Server/Endpoints/CliApiEndpoints.cs` | `Src/AgentBoard.Cli/` (`CliArgParser.cs`, `BoardApiClient.cs`, `CommandRouter.cs`) |
| **IF-04** | `Src/AgentBoard.Protocol/` (`CliProtocolModels.cs`, `CliCapabilitiesCatalog.cs`) | `Src/AgentBoard.Server/Endpoints/CliApiEndpoints.cs` | `Src/AgentBoard.Cli/` (`CommandRouter.cs`, `CliHelpText.cs`, `CliJsonContext.cs`) |
| **IF-05** | `Src/AgentBoard.Core/Vcs/` (`IVcsWorkspaceProvider.cs`, `VcsCheckpointModels.cs`) | `Src/AgentBoard.Git/Vcs/` (`VcsCheckpointStore.cs`, `GitVcsWorkspaceProvider.cs`, `SvnWorkspaceProvider.cs`, `DirectorySnapshotWorkspaceProvider.cs`)<br>`Src/AgentBoard.Server/Endpoints/` (`MapCheckpointApi`) | `Src/AgentBoard.Cli/CommandRouter.cs`<br>`Src/AgentBoard.Server/Mcp/BoardMcpToolDispatcher.cs` (`board_manage_checkpoints`) |
| **IF-06** | `Src/AgentBoard.Core/Services/BoardChangeNotifier.cs` (`BoardActivityEvent`, `BoardActivitySanitizer`) | `Src/AgentBoard.Server/Endpoints/BoardApiEndpoints.cs` (`MapBoardEventsApi`)<br>`Src/AgentBoard.Server/Services/BoardSnapshotPayloadBuilder.cs` | `McpAppUi/src/` (`transport.ts`, `components/followAgent.ts`, `boardApp.ts`)<br>`Src/AgentBoard.Server/wwwroot/` (`index.html`, `app.js`, `mcp-app.html`)<br>`paseo-agent-board/` (`shared/board.ts`, `server/board.ts`, `client/board-screen.tsx`) |
| **IF-07** | `Src/AgentBoard.Protocol/CliErrorCodes.cs` | `Src/AgentBoard.Server/Mcp/` (`McpToolCatalog.cs`, `MultiRepoMcpDispatcher.cs`, `BoardMcpToolDispatcher.cs`, `McpSessionStore`) | `McpAppUi/src/mcpTransport.ts` |
| **IF-08** | `Src/AgentBoard.Workflow/` (`WorkflowRunModels.cs`, `SqliteWorkflowRunRepository.cs`, `WorkflowSchemaDescriber.cs`, `WorkflowSkillStore.cs`) | `Src/AgentBoard.Server/Services/` (`WorkflowCoordinator`, `SessionLocalWorkflowService`)<br>`Src/AgentBoard.Server/Endpoints/WorkflowApiEndpoints.cs`<br>`Src/AgentBoard.Server/Mcp/BoardMcpWorkflowHandler.cs` | `Src/AgentBoard.Cli/CommandRouter.cs` (`wf`)<br>`plugin/skills/agent-board-orchestrator/references/workflow-playbook.md` |
| **IF-09** | `Src/AgentBoard.Core/Storage/SqliteSteeringNoteRepository.cs`<br>`Src/AgentBoard.Core/Services/TaskSteeringService.cs` | `Src/AgentBoard.Workflow/Engine/WorkflowPromptComposer.cs`<br>`Src/AgentBoard.Server/Services/` (`TaskExecutionCoordinator`, `WorkflowCoordinator`)<br>`Src/AgentBoard.Server/Mcp/BoardMcpCollaborationHandler.cs` | `Src/AgentBoard.Adapters/` (`IHarnessAdapter.cs`, `HarnessCapabilities.cs`, `AntigravityHarnessAdapter.cs`, `PaseoHarnessAdapter.cs`, `CliHarnessAdapter.cs`, `RemoteBridgeHarnessAdapter.cs`)<br>`dsh-agent-board/`, `paseo-agent-board/`, `McpAppUi/src/` |
| **IF-10** | `Src/AgentBoard.Core/Models/RepoKnowledgeModels.cs` (`RepoLesson`, `RepoLessonUsageStats`, `RepoLessonLifecycleReport`) | `Src/AgentBoard.Workflow/` (`WorkflowRuntimeEngine`, `WorkflowTraceExporter.cs`, `WorkflowAnalyticsAggregator.cs`, `SqliteWorkflowRunRepository.cs`)<br>`Src/AgentBoard.Core/Services/RepoKnowledgeService.cs` | `Src/AgentBoard.Cli/CommandRouter.cs` (`wf lesson-lifecycle|promote-lesson|retire-lesson`)<br>`Src/AgentBoard.Server/Endpoints/WorkflowApiEndpoints.cs`<br>`Src/AgentBoard.Server/Mcp/BoardMcpWorkflowHandler.cs` |
| **IF-11** | `Src/AgentBoard.Core/Extensions/` (`ExtensionProtocolConsts.cs`, `ExtensionModels.cs`, `BoundedExtensionSchemaValidator.cs`, `ExtensionManifestValidator.cs`, `BuiltinExtensionCatalog.cs`, `ExtensionDiscoveryService.cs`) | `Src/AgentBoard.Server/Extensions/` (`SqliteExtensionStore.cs`, `ExtensionExecutionEngine.cs`)<br>`Src/AgentBoard.Server/Endpoints/` (`MapExtensionApi`)<br>`Src/AgentBoard.Server/Mcp/BoardMcpExtensionHandler.cs` | `Src/AgentBoard.Cli/CommandRouter.cs` (`ext`)<br>`McpAppUi/src/components/extensionPanel.ts`<br>`paseo-agent-board/client/extension-panel.tsx` |
| **IF-12** | `Src/AgentBoard.Core/Configuration/` (`UserBoardConfigStore`) | `Src/AgentBoard.Server/Services/` (`UpdateService`, `UpdateApplier`, `UpdateLockHelper`, `ServerHostCommandResolver`) | `Install.ps1`, `HotUpdate.ps1`, `InstallRelease.ps1`, `PublishRelease.ps1`, `SyncAntigravity.ps1` |

---

## 2. 核心接口设计细节（路由、请求/回执字段、限制与错误码）

### 2.1 `IF-01` & `IF-03` & `IF-04`：CLI / HTTP 信封、幂等、Brief 与 Schema
- **HTTP 端点**：
  - `POST /api/cli/invoke`（`ServerConsts.ROUTE_CLI_INVOKE`）
  - `GET /api/cli/schema`（`ServerConsts.ROUTE_CLI_SCHEMA`，查询参数 `topic` / `role` / `example`）
- **请求信封（`CliInvokeRequest`）与协议头**：
  - `Tool` (`string`)、`Args` (`JsonElement`)、`RepoId` (`string?`)、`TaskId` (`long?`)、`IfRevision` (`long?`)、`IdempotencyKey` (`string?`)、`Brief` (`bool?`)
  - 对应 HTTP 头：`X-AgentBoard-Protocol`、`X-AgentBoard-If-Revision`、`X-AgentBoard-Idempotency-Key`、`X-AgentBoard-Brief`、`X-AgentBoard-Role`、`X-AgentBoard-Tool-Profile`、`X-AgentBoard-Session`、`X-AgentBoard-Root-Session`、`X-AgentBoard-Cwd`
- **响应信封（`CliInvokeResponse`）与 `CliInvokeMeta`**：
  - 响应头：`X-AgentBoard-Protocol: agentboard.collab/1`、`X-AgentBoard-Boot-Id`
  - `Meta` 字段：`Protocol` (`"agentboard.collab/1"`)、`RepoId`、`BoundTaskId`、`ElapsedMs`、`BootId`、`StateChanged` (`bool?`)、`Replayed` (`bool?`)、`RevisionBefore` (`long?`)、`RevisionAfter` (`long?`)、`Verified` (`bool?`)、`ReceiptId` (`string?`)
- **幂等存储与裁剪**：
  - `CliIdempotencyStore` 键：`^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$`，默认 TTL `24h`，摘要算法 `CanonicalJsonHasher.ComputeCanonicalSha256`。
  - `CliBriefResponseProjector` 覆盖 `board_get_task`、`board_list_tasks`、`board_manage_governance`、`board_list_messages`、`board_manage_attachments`、`board_workflow_run`、`board_submit_for_merge`、`board_run_tests` 等大负载工具。
- **NativeAOT 约束**：全部信封与 `CliCapabilitiesSchemaResponse` 类型登记于 `CliProtocolJsonContext` 与 `Src/AgentBoard.Cli/CliJsonContext.cs`。

### 2.2 `IF-02`：乐观并发 `Revision` 与审批端点
- **持久化**：`Tasks.Revision` 列由 `SqliteTaskRepository.Initialize` 通过幂等 `EnsureColumnExists` 迁移补齐（默认 `1`），每次状态/元数据/受管文件/消息确认/范围审批/Steering 写入单调递增。
- **审批与并发端点**：
  - `POST /api/tasks/{id}/approve-plan?repo={repoId}`（请求体 `{ launchNewSession, expectedRevision }`）
  - `POST /api/workflows/runs/{runId}/approval?repo={repoId}`（请求体 `{ approved, approvalNonce, note, expectedTaskRevision, reworkCauseKind?, reworkCauseNote? }`）
  - `TaskGovernanceService.ApproveExpandScope` / `RejectExpandScope`（参数 `expectedRevision`）
- **冲突响应**：HTTP `409` / CLI Exit `4` / `CliErrorCodes.STALE_REVISION`，负载 `{ taskId, expectedRevision, currentRevision, retryable: false }`。

### 2.3 `IF-05`：全 6 VCS 检查点与分叉保护
- **存储索引**：`<DataDir>/vcs-snapshots/<vcs>-task-<taskId>/checkpoints/index.json`，记录 `lastTrackedCheckpointId`、`lastTrackedWorkspaceFingerprint` 与 `lastTrackedFiles`。
- **端点与入口**：
  - `GET /api/tasks/{id}/checkpoints/fingerprint?repoId={repoId}` -> `{ workspaceFingerprint }`
  - `POST /api/tasks/{id}/checkpoints/rollback?repoId={repoId}` -> `{ checkpointId, force?, expectedFingerprint?, expectedRevision? }`
  - CLI：`agentboard checkpoint rollback <taskId> <cpId> [--expected-fingerprint <sha256>] [--force] [--if-revision <N>]`
  - MCP：`board_manage_checkpoints(action="rollback", taskId, checkpointId, force?, expectedFingerprint?)`
- **分叉拦截**：HTTP `409` / CLI Exit `4` / `CliErrorCodes.WORKSPACE_DIVERGED`（含 `divergenceBlocked: true`, `expectedFingerprint`, `currentFingerprint`, `divergedFiles`）；`--force` 写入 `[CHECKPOINT_FORCE_ROLLBACK]` 工单事件。

### 2.4 `IF-06`：SSE 事件流与三端 Follow Agent
- **端点**：
  - `GET /api/events`（支持 `?since=<seq>` 与请求头 `Last-Event-ID`，响应头 `X-AgentBoard-Protocol: agentboard.collab/1`）
  - `GET /api/events/recent?since=<seq>&repoId=<id>`（返回 `{ resyncRequired, latestSeq, events }`）
- **SSE 帧类型**：`connected`、`board_activity`（携带 `id: <seq>` 与清洗后 `BoardActivityEvent`）、`resync_required`（携带 `sinceSeq` / `latestSeq`）、兼容旧版 `board_changed`。
- **脱敏与前端契约**：`BoardActivitySanitizer` 剥离绝对路径与 `api_key`/`Bearer`/`sk-`/`ghp_` 密钥并限制 `Summary <= BoardActivitySanitizer.MAX_SUMMARY_LENGTH`；前端 `followAgent.ts` 实现 `Connecting` / `Following` / `Waiting` / `Paused` / `Reconnecting` / `Disconnected` 与 `2400ms` `data-agent-flash` 高亮。

### 2.5 `IF-07`：MCP 分层目录与四层字节预算
- **模式与工具计数**（`McpToolCatalog`）：
  - `UiOnly`：仅暴露 `open_agent_board` 与 `board_ui_call`（合计 `200..400 B`，Eager 仅 `open_agent_board`）。
  - `Full`：总计 `51` 工具，其中模型可见 `39`、Eager `20`、Worker `13`、Orchestrator `29`、`appOnly` `12`、`UiAllowedToolNames` `41`（已下线历史 `board_manage_antigravity`）。
- **字节预算硬门禁**（`appOnly` 独立预算解耦，不挤占模型上下文预算）：
  - `MAX_SINGLE_TOOL_SCHEMA_BYTES = 2200`
  - `MAX_EAGER_TOOLS_SCHEMA_BYTES = 15000`
  - `MAX_MODEL_VISIBLE_TOOLS_SCHEMA_BYTES = 24000`
  - `MAX_APP_ONLY_TOOLS_SCHEMA_BYTES = 6000`（`McpTieredSchemaBudgetSnapshot.AppOnlySchemaBytes <= 6_000`）
  - `MAX_TOTAL_TOOLS_SCHEMA_BYTES = 30000`（`MAX_MODEL_VISIBLE_TOOLS_SCHEMA_BYTES + MAX_APP_ONLY_TOOLS_SCHEMA_BYTES`）
- **白名单与跨模式切换**：支持 `?mode=full|ui-only` 与 `X-AgentBoard-Mcp-Mode`；非 UI 会话调 `board_ui_call` 返回 `UI_CAPABILITY_REQUIRED`，越权内层工具返回 `UI_TOOL_FORBIDDEN`，`UiOnly` 下直调旧工具返回 `MCP_UI_ONLY_MODE`。

### 2.6 `IF-08` & `IF-09`：工作流、Steering 与 5 大 Harness
- **Steering 服务与持久化**：`TaskSteeringService` + `SqliteSteeringNoteRepository`；常量 `STEERING_PROMPT_HEADING`、投递通道 `SteeringDeliveryChannels`（`QUEUED`、`STEP_BOUNDARY`、`LIVE_DELIVERED`、`DEGRADED_TO_STEP_BOUNDARY`）；终态拦截 `409 STEERING_REJECTED`。
- **提示词组合**：`WorkflowPromptComposer.Compose` 将未消费补充指令置于 `VolatileStepPrompt` 尾部（`### 变更差异上下文（Diff）` 之后），保持 `StablePrefix` 逐字节一致。
- **5 大 Harness 能力声明**：
  - `AntigravityHarnessAdapter` / `PaseoHarnessAdapter` / `RemoteBridgeHarnessAdapter`：`SupportsLiveSteering = true`（通过会话接口即时投递，失败或非活跃自动降级 `DEGRADED_TO_STEP_BOUNDARY`）。
  - `CliHarnessAdapter`（Claude Code / Codex）：`SupportsLiveSteering = false`（附 `SteeringDegradationReason`），永不中断运行中子进程。

### 2.7 `IF-10`：SET 因果归因与 MDL 教训生命周期
- **归因枚举**：`Enum_ReworkCauseKind`（`Unknown`、`ToolOrEnvError`、`StaleConflict`、`PolicyOrScopeViolation`、`CodeOrTestDefect`、`HumanIntentOrAestheticChange`）与 `Enum_CauseConfidence`（`Unknown`、`Inferred`、`Explicit`）。
- **SQLite 与导出**：`SqliteWorkflowRunRepository` 幂等迁移步骤执行记录的 3 个归因列；`GET /api/workflows/trace?runId={runId}` 与 `GET /api/workflows/analytics` 返回 `reworkBreakdown`（`technicalReworkRate` 剔除 `HumanIntentOrAestheticChange`）。
- **MDL 评估与 CLI 教训生命周期闭环**：`RepoKnowledgeService.EvaluateLessonLifecycle` 输出 `CandidatePromotion`（`Skill` -> `repo:.agentboard/skills/<slug>/SKILL.md`；`CheckPreset` -> `CheckPreset:<name>`）与 `RetirementCandidate`；CLI 提供 `agentboard wf lesson-lifecycle`、`agentboard wf promote-lesson <lessonId> --target-ref <ref>` 与 `agentboard wf retire-lesson <lessonId>`（底层同源映射至 MCP `board_manage_workflows` 的 `lesson_lifecycle` / `mark_promoted` / `retire`）。

### 2.8 `IF-11`：受控扩展协议 `agentboard.extensions/1`
- **HTTP 端点**：`GET /api/extensions`、`GET /api/extensions/{ref}/schema`、`POST /api/extensions/plan`、`POST /api/extensions/run`、`POST /api/extensions/verify`、`GET /api/extensions/jobs`（响应头 `X-AgentBoard-Protocol: agentboard.extensions/1`）。
- **CLI 与 MCP**：`agentboard ext list|describe|schema|plan|run|verify|jobs`；MCP 单工具 `board_manage_extensions`（`<= 900 B`，动作 `find|info|execute|job`）。
- **安全与生命周期**：Schema 深度 `<= 5`、参数 `<= 48`、`additionalProperties: false`、禁 `$ref`/`pattern`；计划 64 位 SHA-256 + `15m` TTL（过期 `409 EXTENSION_PLAN_EXPIRED`）；状态机 `checking -> queued -> running -> publishing -> succeeded`（产物核验失败切 `verification_failed`）；越权 `403 EXTENSION_FORBIDDEN`、非法输入 `400 EXTENSION_INVALID_INPUT`。

### 2.9 `IF-12`：热更新与双 Junction 生命周期
- **目录与描述符**：`~/.agentboard/app/releases/vX.Y.Z/{server,cli}`、`~/.agentboard/app/current` Junction、`~/.agentboard/bin` Junction、`~/.agentboard/skills` 与 `~/.gemini/config/plugins/agent-board/{skills,rules,assets}` 单一事实源 Junction（源码模式指 `<Repo>/plugin/<subDir>`，发行/自更新模式指 `~/.agentboard/app/current/plugin/<subDir>`；删联接严守 `ReparsePoint` 非递归 `Directory.Delete($path, $false)`）、`~/.agentboard/server-host.json`（`ServerHostDescriptor`）、`~/.agentboard/updates/updating.lock`（`UpdateLockHelper`）。
- **审计豁免**：`BoardRequestAuditMiddleware.IsSlowRequestExemptPath` 豁免 `/api/events`、`/mcp` 与全部 5 类 `/wait*` 长轮询端点。
