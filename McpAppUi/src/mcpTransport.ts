import { App } from '@modelcontextprotocol/ext-apps';
import type { BoardTransport, LiveEventCallbacks, SubmitForMergeOptions } from './transport';
import type {
  AdapterModelOption,
  AdapterModelsRefreshResult,
  AddOrCreateRepositoryPayload,
  AntigravityProbeResult,
  ArchivedTasksPage,
  BatchUpdateTasksPayload,
  BatchUpdateTasksResult,
  BoardActivityEvent,
  BoardLogFileContentResult,
  BoardLogFilesResult,
  BoardLogsQueryResult,
  BoardPayload,
  BoardRepositorySummary,
  DelegatedCancelResult,
  DelegatedRunDetailPayload,
  DelegatedRunListPayload,
  ExtensionJobListPayload,
  ExtensionJobRecord,
  ExtensionListPayload,
  ExtensionPlanRecord,
  ExtensionSummary,
  ExtensionVerifyResult,
  FastForwardMainResult,
  FileSystemBrowseResult,
  HarnessProbeResult,
  HibernateActionOptions,
  HibernateOperationReport,
  HibernateStatusSnapshot,
  LaunchAssistSessionPayload,
  LaunchAssistSessionResult,
  OpenTaskFolderResult,
  OrphanWorktreeInfo,
  PerformancePlanEventRecord,
  PerformancePlanSnapshot,
  PerformancePreset,
  PerformanceScheduleRule,
  RepositoriesListResponse,
  ResumeOperationReport,
  ScheduledTaskItem,
  ScheduleTriggerResult,
  SmartTestAutoDraftResult,
  SmartTestPreviewResult,
  SteerTaskResult,
  StructuredApiError,
  SystemControlResult,
  SystemStatusPayload,
  TagItem,
  TaskArchiveResult,
  TaskAttachment,
  TaskCommitInspection,
  TaskDetailPayload,
  TaskGovernanceDetailPayload,
  TaskLedgerSummaryReport,
  TaskSteeringListPayload,
  TaskStorageFileInfo,
  TestProfilerRadarReport,
  TimelineReport,
  UpdateRepositorySettingsPayload,
  UpdateStatusPayload,
  UpdateUserConfigPayload,
  UserBoardConfigPayload,
  VcsCheckpointInfo,
  WorkflowAnalyticsPayload,
  WorkflowAnalyticsQueryParams,
  WorkflowBrickDetailPayload,
  WorkflowBrickListPayload,
  WorkflowDefinition,
  WorkflowDeletePayload,
  WorkflowDraftActionResult,
  WorkflowDraftDetailPayload,
  WorkflowDraftListPayload,
  WorkflowItemPayload,
  WorkflowListPayload,
  WorkflowParsePayload,
  WorkflowPendingApprovalPayload,
  WorkflowPreviewGraphPayload,
  WorkflowRetryMode,
  WorkflowRunDetailPayload,
  WorkflowRunListPayload,
  WorkflowSavePayload,
  WorkflowSchemaDescription,
  WorkflowSerializePayload,
  WorkflowSkillListPayload,
  WorkflowValidatePayload
} from './types';
import { createStructuredApiError } from './transport/structuredError';
import { setHostThemeHint } from './utils/theme';

interface ToolResultLike {
  structuredContent?: unknown;
  content?: Array<{ type: string; text?: string }>;
  isError?: boolean;
}

function extractStructured<T>(result: ToolResultLike): T {
  if (!result) {
    throw new Error('MCP 工具返回空结果');
  }
  if (result.isError) {
    const structured = (result.structuredContent && typeof result.structuredContent === 'object'
      ? result.structuredContent
      : null) as Record<string, unknown> | null;
    const structuredError = typeof structured?.error === 'string' && structured.error.trim()
      ? structured.error
      : typeof structured?.message === 'string' && structured.message.trim()
        ? structured.message
        : null;
    if (structuredError) {
      throw createStructuredApiError(structuredError, structured);
    }
    const errText = result.content?.map(c => c.text ?? '').join('\n').trim() || '';
    if (errText) {
      try {
        const parsed = JSON.parse(errText) as Record<string, unknown>;
        const parsedMsg = typeof parsed?.error === 'string' && parsed.error.trim()
          ? parsed.error
          : typeof parsed?.message === 'string' && parsed.message.trim()
            ? parsed.message
            : null;
        if (parsedMsg) {
          throw createStructuredApiError(parsedMsg, { ...(structured || {}), ...parsed });
        }
      } catch (parseErr) {
        if (parseErr instanceof Error && !(parseErr instanceof SyntaxError)) {
          throw parseErr;
        }
      }
      throw createStructuredApiError(errText, structured);
    }
    throw createStructuredApiError('工具调用失败', structured);
  }
  if (result.structuredContent !== undefined && result.structuredContent !== null) {
    return result.structuredContent as T;
  }
  const text = result.content?.[0]?.text ?? '{}';
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error('MCP 工具返回了无法解析的非 JSON 结果');
  }
}

export class McpBoardTransport implements BoardTransport {
  readonly mode = 'mcp' as const;
  private static readonly GLOBAL_NO_REPO_TOOLS = new Set<string>([
    'board_manage_repositories',
    'board_manage_performance_plans',
    'board_manage_update',
    'board_manage_system'
  ]);
  private readonly app = new App({ name: 'AgentBoard', version: '0.2.0' }, {});
  private readonly blobUrlCache = new Map<string, string>();
  private readonly pendingBlobRequests = new Map<string, Promise<string>>();
  private pinnedRepoId: string | null = null;
  private displayedRepoId: string | null = null;
  private pollIntervalId: number | undefined;
  private liveChangeHandler: (() => void) | null = null;
  private liveCallbacks: LiveEventCallbacks | null = null;
  private lastSeenActivitySeq = 0;
  private activitySeqInitialized = false;
  private autoSyncStopped = false;

  setLiveEventCallbacks(callbacks: LiveEventCallbacks | null): void {
    this.liveCallbacks = callbacks;
  }

  reconnectLiveStream(): void {
    this.autoSyncStopped = false;
    this.liveCallbacks?.onConnectionState?.('Connected');
    this.startPollTimer();
    this.liveChangeHandler?.();
  }

  private emitActivitiesFromPayload(payload: BoardPayload | null | undefined): void {
    if (!payload) return;
    const latestSeq = typeof payload.latestActivitySeq === 'number' ? payload.latestActivitySeq : 0;
    const recent = Array.isArray(payload.recentActivities) ? payload.recentActivities : [];
    if (!this.activitySeqInitialized) {
      this.activitySeqInitialized = true;
      this.lastSeenActivitySeq = Math.max(latestSeq, ...recent.map(e => e.seq || 0));
      this.liveCallbacks?.onConnectedMeta?.({ latestSeq: this.lastSeenActivitySeq, protocol: 'agentboard.collab/1' });
      return;
    }
    const fresh = recent
      .filter((e): e is BoardActivityEvent => Boolean(e && typeof e.seq === 'number' && e.seq > this.lastSeenActivitySeq))
      .sort((a, b) => a.seq - b.seq);
    for (const evt of fresh) {
      this.lastSeenActivitySeq = Math.max(this.lastSeenActivitySeq, evt.seq);
      this.liveCallbacks?.onActivity?.(evt);
    }
    if (latestSeq > this.lastSeenActivitySeq) {
      this.lastSeenActivitySeq = latestSeq;
    }
  }

  private syncDisplayedRepoFromPayload(payload: BoardPayload | null | undefined): void {
    if (!payload) return;
    this.displayedRepoId =
      payload.hasActiveRepository !== false &&
      typeof payload.activeRepositoryId === 'string' &&
      payload.activeRepositoryId.trim()
        ? payload.activeRepositoryId.trim()
        : null;
    if (
      this.pinnedRepoId &&
      Array.isArray(payload.repositories) &&
      !payload.repositories.some(r => r.id === this.pinnedRepoId)
    ) {
      this.pinnedRepoId = null;
    }
  }

  private async callTool<T>(
    name: string,
    args: Record<string, unknown> = {},
    options?: { repoId?: string | null; omitRepoId?: boolean }
  ): Promise<T> {
    let effectiveRepoId: string | undefined;
    if (options?.omitRepoId) {
      effectiveRepoId = undefined;
    } else if (options?.repoId !== undefined) {
      effectiveRepoId = options.repoId?.trim() || undefined;
    } else if (
      !McpBoardTransport.GLOBAL_NO_REPO_TOOLS.has(name) &&
      !(typeof args.repoId === 'string' && args.repoId.trim())
    ) {
      effectiveRepoId = this.pinnedRepoId ?? this.displayedRepoId ?? undefined;
    }

    const callArgs: Record<string, unknown> = { tool: name, args };
    if (effectiveRepoId) {
      callArgs.repoId = effectiveRepoId;
    }
    const result = await this.app.callServerTool({
      name: 'board_ui_call',
      arguments: callArgs
    });
    return extractStructured<T>(result as ToolResultLike);
  }

  async connect(
    onInitialPayload: (payload: BoardPayload) => void,
    onLiveChange: () => void,
    onStatusText: (text: string) => void
  ): Promise<void> {
    this.app.ontoolinput = (params) => {
      const args = params?.arguments;
      if (args && typeof args === 'object' && typeof args.repoId === 'string' && args.repoId.trim()) {
        this.pinnedRepoId = args.repoId.trim();
      }
      onStatusText('已收到工具调用，正在同步看板工单数据...');
    };

    this.app.ontoolresult = (result) => {
      try {
        const payload = extractStructured<BoardPayload>(result as ToolResultLike);
        this.syncDisplayedRepoFromPayload(payload);
        this.emitActivitiesFromPayload(payload);
        onInitialPayload(payload);
      } catch {
        onLiveChange();
      }
    };

    this.app.onhostcontextchanged = (ctx) => {
      if (ctx.theme) setHostThemeHint(ctx.theme);
    };

    let connected = false;
    for (let attempt = 1; attempt <= 5 && !connected; attempt++) {
      try {
        await this.app.connect();
        connected = true;
      } catch (err) {
        onStatusText(`连接宿主桥接失败（第 ${attempt} 次重试中）：${(err as Error).message}`);
        await new Promise(resolve => window.setTimeout(resolve, 1500));
      }
    }

    if (!connected) {
      throw new Error('未能连接到 MCP App 宿主，请重新打开面板或刷新 MCP 服务。');
    }

    const ctx = this.app.getHostContext();
    if (ctx?.theme) setHostThemeHint(ctx.theme);

    this.liveChangeHandler = onLiveChange;
    this.autoSyncStopped = false;
    this.liveCallbacks?.onConnectionState?.('Connected');
    this.startPollTimer();
  }

  private startPollTimer(): void {
    if (this.pollIntervalId !== undefined) {
      window.clearInterval(this.pollIntervalId);
      this.pollIntervalId = undefined;
    }
    if (this.autoSyncStopped || !this.liveChangeHandler) return;
    this.pollIntervalId = window.setInterval(() => {
      if (!this.autoSyncStopped) this.liveChangeHandler?.();
    }, 4000);
  }

  stopAutoSync(): void {
    this.autoSyncStopped = true;
    if (this.pollIntervalId !== undefined) {
      window.clearInterval(this.pollIntervalId);
      this.pollIntervalId = undefined;
    }
  }

  resumeAutoSync(): void {
    this.autoSyncStopped = false;
    this.startPollTimer();
  }

  async getSnapshot(filterParams: Record<string, unknown>): Promise<BoardPayload> {
    try {
      const payload = await this.callTool<BoardPayload>(
        'board_get_snapshot',
        filterParams,
        this.pinnedRepoId ? { repoId: this.pinnedRepoId } : { omitRepoId: true }
      );
      this.syncDisplayedRepoFromPayload(payload);
      this.emitActivitiesFromPayload(payload);
      this.liveCallbacks?.onConnectionState?.('Connected');
      return payload;
    } catch (err) {
      const structured = err as StructuredApiError;
      if (
        this.pinnedRepoId &&
        (structured?.code === 'NOT_FOUND' || (structured?.message || '').includes('找不到指定仓库'))
      ) {
        this.pinnedRepoId = null;
        this.displayedRepoId = null;
        const fallback = await this.callTool<BoardPayload>('board_get_snapshot', filterParams, { omitRepoId: true });
        this.syncDisplayedRepoFromPayload(fallback);
        this.emitActivitiesFromPayload(fallback);
        return fallback;
      }
      throw err;
    }
  }

  async listArchivedTasks(params: { search?: string; limit: number; offset: number }): Promise<ArchivedTasksPage> {
    const res = await this.callTool<{ totalCount?: number; count?: number; offset?: number; limit?: number; tasks?: ArchivedTasksPage['tasks'] }>(
      'board_list_tasks',
      {
        archivedOnly: true,
        includeArchived: true,
        search: params.search || undefined,
        limit: params.limit,
        offset: params.offset
      }
    );
    return {
      totalCount: res.totalCount ?? res.count ?? (res.tasks?.length ?? 0),
      offset: res.offset ?? params.offset,
      limit: res.limit ?? params.limit,
      tasks: res.tasks || []
    };
  }

  getTask(taskId: number): Promise<TaskDetailPayload> {
    return this.callTool<TaskDetailPayload>('board_get_task', { taskId, includeFull: true });
  }

  createTask(payload: Record<string, unknown>): Promise<{ id: number }> {
    return this.callTool<{ id: number }>('board_create_task', payload);
  }

  updateTask(taskId: number, payload: Record<string, unknown>): Promise<unknown> {
    return this.callTool('board_update_task', { taskId, ...payload });
  }

  batchUpdateTasks(payload: BatchUpdateTasksPayload): Promise<BatchUpdateTasksResult> {
    return this.callTool<BatchUpdateTasksResult>('board_update_task', { ...payload });
  }

  attachSession(payload: Record<string, unknown>): Promise<{ id: number }> {
    return this.callTool<{ id: number }>('board_attach_session', payload);
  }

  publishTask(taskId: number): Promise<unknown> {
    return this.callTool('board_publish_task', { taskId });
  }

  switchToNewSession(taskId: number): Promise<unknown> {
    return this.callTool('board_switch_to_new_session', { taskId });
  }

  approvePlan(
    taskId: number,
    launchNewSession: boolean,
    options?: { expectedRevision?: number; expectedPlanSha256?: string }
  ): Promise<unknown> {
    return this.callTool('board_approve_plan', {
      taskId,
      launchNewSession,
      ...(options?.expectedRevision !== undefined ? { expectedRevision: options.expectedRevision } : {}),
      ...(options?.expectedPlanSha256 ? { expectedPlanSha256: options.expectedPlanSha256 } : {})
    });
  }

  getTaskGovernance(taskId: number): Promise<TaskGovernanceDetailPayload> {
    return this.callTool<TaskGovernanceDetailPayload>('board_manage_governance', {
      action: 'get',
      taskId
    });
  }

  approveExpandScope(
    taskId: number,
    payload: {
      pendingRevisionId?: number;
      paths?: string[];
      reason?: string;
      approvalText?: string;
      allowExcludedOverride?: boolean;
      expectedRevision?: number;
    }
  ): Promise<unknown> {
    return this.callTool('board_manage_governance', {
      action: 'approve_expand',
      taskId,
      ...payload
    });
  }

  listCheckpoints(taskId: number): Promise<{ taskId: number; checkpoints: VcsCheckpointInfo[] }> {
    return this.callTool<{ taskId: number; checkpoints: VcsCheckpointInfo[] }>('board_manage_checkpoints', {
      action: 'list',
      taskId
    });
  }

  saveCheckpoint(taskId: number, label?: string): Promise<unknown> {
    return this.callTool('board_manage_checkpoints', {
      action: 'save',
      taskId,
      ...(label ? { label } : {})
    });
  }

  rollbackCheckpoint(taskId: number, checkpointId: string, force = false): Promise<unknown> {
    return this.callTool('board_manage_checkpoints', {
      action: 'rollback',
      taskId,
      checkpointId,
      ...(force ? { force: true } : {})
    });
  }

  submitForMerge(
    taskId: number,
    summary: string,
    acknowledgeMessages = false,
    options?: SubmitForMergeOptions
  ): Promise<Record<string, unknown>> {
    return this.callTool<Record<string, unknown>>('board_submit_for_merge', {
      taskId,
      summary,
      acknowledgeMessages,
      ...(options?.skipTestCheck !== undefined ? { skipTestCheck: options.skipTestCheck } : {}),
      ...(options?.selfReviewSummary !== undefined ? { selfReviewSummary: options.selfReviewSummary } : {}),
      ...(options?.reviewFindings !== undefined ? { reviewFindings: options.reviewFindings } : {}),
      ...(options?.walkthroughDocPath !== undefined ? { walkthroughDocPath: options.walkthroughDocPath } : {}),
      ...(options?.walkthroughContent !== undefined ? { walkthroughContent: options.walkthroughContent } : {}),
      ...(options?.unresolved !== undefined ? { unresolved: options.unresolved } : {})
    });
  }

  completeTask(taskId: number, summary: string, commitHash?: string): Promise<unknown> {
    return this.callTool('board_complete_task', {
      taskId,
      summary,
      ...(commitHash?.trim() ? { commitHash: commitHash.trim() } : {})
    });
  }

  launchAssistSession(taskId: number, payload?: LaunchAssistSessionPayload): Promise<LaunchAssistSessionResult> {
    return this.callTool<LaunchAssistSessionResult>('board_start_task_now', {
      taskId,
      mode: 'assist',
      ...(payload?.instruction?.trim() ? { instruction: payload.instruction.trim() } : {}),
      ...(payload?.adapterName?.trim() ? { adapterName: payload.adapterName.trim() } : {}),
      ...(payload?.model?.trim() ? { model: payload.model.trim() } : {})
    });
  }

  recordParentAudit(
    taskId: number,
    payload: {
      verdict: 'Passed' | 'NeedsChanges' | 'Blocked';
      auditorId?: string;
      summary?: string;
      findings?: string[];
      reportPath?: string;
      reportContent?: string;
    }
  ): Promise<unknown> {
    return this.callTool('board_manage_governance', {
      taskId,
      action: 'record_parent_audit',
      ...payload
    });
  }

  retryTask(taskId: number, retryMode?: WorkflowRetryMode): Promise<unknown> {
    return this.callTool('board_retry_task', retryMode ? { taskId, retryMode } : { taskId });
  }

  reopenTask(
    taskId: number,
    payload: { reason: string; resumePreviousSession?: boolean; fromTaskId?: number; expectedRevision?: number }
  ): Promise<unknown> {
    return this.callTool('board_manage_governance', {
      taskId,
      action: 'reopen_task',
      ...payload
    });
  }

  startTaskNow(taskId: number): Promise<unknown> {
    return this.callTool('board_start_task_now', { taskId });
  }

  requeueTask(taskId: number, reason?: string): Promise<unknown> {
    return this.callTool('board_requeue_task', { taskId, reason });
  }

  archiveTask(taskId: number, archived: boolean, includeSubtasks = false): Promise<TaskArchiveResult> {
    return this.callTool<TaskArchiveResult>('board_archive_task', {
      taskId,
      archived,
      includeSubtasks,
      syncInBackground: true
    });
  }

  archiveTasksBatch(taskIds: number[], archived: boolean): Promise<TaskArchiveResult> {
    return this.callTool<TaskArchiveResult>('board_archive_task', {
      taskId: taskIds[0],
      taskIds,
      archived,
      syncInBackground: true
    });
  }

  cancelTask(taskId: number, cascadePolicy: string, cleanupWorktree: boolean, reason?: string): Promise<unknown> {
    return this.callTool('board_cancel_task', { taskId, cascadePolicy, cleanupWorktree, ...(reason ? { reason } : {}) });
  }

  listWorkflows(params: { layer?: string; kind?: string; includeShadowed?: boolean } = {}): Promise<WorkflowListPayload> {
    return this.callTool<WorkflowListPayload>('board_manage_workflows', { action: 'list', ...params });
  }

  getWorkflow(workflowId: string): Promise<WorkflowItemPayload> {
    return this.callTool<WorkflowItemPayload>('board_manage_workflows', { action: 'get', workflowId });
  }

  parseWorkflow(params: { yamlContent?: string; workflowId?: string; layer?: string; scope?: string }): Promise<WorkflowParsePayload> {
    return this.callTool<WorkflowParsePayload>('board_manage_workflows', { action: 'parse', ...params });
  }

  serializeWorkflow(params: { definition: WorkflowDefinition; workflowId?: string; layer?: string; scope?: string }): Promise<WorkflowSerializePayload> {
    return this.callTool<WorkflowSerializePayload>('board_manage_workflows', { action: 'serialize', ...params });
  }

  validateWorkflow(input: string | { workflowId?: string; yamlContent?: string; layer?: string; scope?: string }): Promise<WorkflowValidatePayload> {
    const payload = typeof input === 'string' ? { workflowId: input } : input;
    return this.callTool<WorkflowValidatePayload>('board_manage_workflows', { action: 'validate', ...payload });
  }

  previewWorkflowGraph(params: { workflowId?: string; yamlContent?: string; layer?: string; scope?: string }): Promise<WorkflowPreviewGraphPayload> {
    return this.callTool<WorkflowPreviewGraphPayload>('board_manage_workflows', { action: 'preview_graph', ...params });
  }

  saveWorkflow(payload: { workflowId: string; yamlContent: string; scope?: 'global' | 'repo'; trustCommandVerify?: boolean; expectedSourceSha256?: string }): Promise<WorkflowSavePayload> {
    return this.callTool<WorkflowSavePayload>('board_manage_workflows', {
      action: 'save',
      workflowId: payload.workflowId,
      yamlContent: payload.yamlContent,
      scope: payload.scope,
      ...(payload.expectedSourceSha256 ? { expectedSourceSha256: payload.expectedSourceSha256 } : {})
    });
  }

  deleteWorkflow(workflowId: string, layer?: 'global' | 'repo'): Promise<WorkflowDeletePayload> {
    return this.callTool<WorkflowDeletePayload>('board_manage_workflows', {
      action: 'delete',
      workflowId,
      ...(layer ? { layer } : {})
    });
  }

  listSkills(params: { layer?: string; includeShadowed?: boolean; tag?: string } = {}): Promise<WorkflowSkillListPayload> {
    return this.callTool<WorkflowSkillListPayload>('board_manage_workflows', { action: 'list_skills', ...params });
  }

  getWorkflowSchema(): Promise<WorkflowSchemaDescription> {
    return this.callTool<WorkflowSchemaDescription>('board_manage_workflows', { action: 'describe_schema' });
  }

  getWorkflowAnalytics(params: WorkflowAnalyticsQueryParams = {}): Promise<WorkflowAnalyticsPayload> {
    return this.callTool<WorkflowAnalyticsPayload>('board_manage_workflows', {
      action: 'analytics',
      ...(params.workflowId ? { workflowId: params.workflowId } : {}),
      ...(params.runId ? { runId: params.runId } : {}),
      ...(params.includeRounds !== undefined ? { includeRounds: params.includeRounds } : {}),
      ...(params.limit !== undefined ? { limit: params.limit } : {}),
      ...(params.carrier ? { carrier: params.carrier } : {})
    });
  }

  listBricks(params: { layer?: string; tag?: string; phase?: string; capability?: string; carrier?: string; includeShadowed?: boolean; includeDisabled?: boolean } = {}): Promise<WorkflowBrickListPayload> {
    return this.callTool<WorkflowBrickListPayload>('board_manage_workflows', {
      action: 'list_bricks',
      ...params
    });
  }

  getBrick(brickRef: string): Promise<WorkflowBrickDetailPayload> {
    return this.callTool<WorkflowBrickDetailPayload>('board_manage_workflows', {
      action: 'get_brick',
      brickRef
    });
  }

  listDrafts(params: { assetKind?: string; status?: string; sourceTaskId?: number; sourceRunId?: string; limit?: number; offset?: number } = {}): Promise<WorkflowDraftListPayload> {
    return this.callTool<WorkflowDraftListPayload>('board_manage_workflows', {
      action: 'list_drafts',
      ...params
    });
  }

  getDraft(draftId: string): Promise<WorkflowDraftDetailPayload> {
    return this.callTool<WorkflowDraftDetailPayload>('board_manage_workflows', {
      action: 'get_draft',
      draftId
    });
  }

  approveDraftForTrial(draftId: string, payload: { expectedContentSha256: string; approvedBy?: string }): Promise<WorkflowDraftActionResult> {
    return this.callTool<WorkflowDraftActionResult>('board_workflow_approval', {
      action: 'approve_draft_trial',
      draftId,
      expectedContentSha256: payload.expectedContentSha256,
      approvedBy: payload.approvedBy ?? 'user'
    });
  }

  promoteDraft(draftId: string, payload: { expectedContentSha256: string; targetLayer?: 'repo' | 'global'; approvedBy?: string }): Promise<WorkflowDraftActionResult> {
    return this.callTool<WorkflowDraftActionResult>('board_workflow_approval', {
      action: 'promote_draft',
      draftId,
      expectedContentSha256: payload.expectedContentSha256,
      targetLayer: payload.targetLayer ?? 'repo',
      approvedBy: payload.approvedBy ?? 'user'
    });
  }

  rejectDraft(draftId: string, payload?: { rejectedBy?: string }): Promise<WorkflowDraftActionResult> {
    return this.callTool<WorkflowDraftActionResult>('board_workflow_approval', {
      action: 'reject_draft',
      draftId,
      rejectedBy: payload?.rejectedBy ?? 'user'
    });
  }

  listDelegations(params: { status?: string; activeOnly?: boolean; rootRunId?: string; limit?: number; offset?: number } = {}): Promise<DelegatedRunListPayload> {
    return this.callTool<DelegatedRunListPayload>('board_workflow_run', {
      action: 'status',
      carrier: 'delegated',
      ...(params.status ? { status: params.status } : {}),
      ...(params.activeOnly !== undefined ? { activeOnly: params.activeOnly } : {}),
      ...(params.rootRunId ? { rootRunId: params.rootRunId } : {}),
      ...(params.limit !== undefined ? { limit: params.limit } : {}),
      ...(params.offset !== undefined ? { offset: params.offset } : {})
    }, { omitRepoId: true });
  }

  getDelegation(runId: string): Promise<DelegatedRunDetailPayload> {
    return this.callTool<DelegatedRunDetailPayload>('board_workflow_run', {
      action: 'status',
      runId
    }, { omitRepoId: true });
  }

  cancelDelegation(runId: string, reason?: string): Promise<DelegatedCancelResult> {
    return this.callTool<DelegatedCancelResult>('board_workflow_run', {
      action: 'cancel',
      runId,
      ...(reason ? { reason } : {})
    }, { omitRepoId: true });
  }

  listWorkflowRuns(params: { carrier?: 'session_local' | 'task_bound' | 'delegated'; activeOnly?: boolean; limit?: number } = {}): Promise<WorkflowRunListPayload> {
    return this.callTool<WorkflowRunListPayload>('board_workflow_run', {
      action: 'status',
      carrier: params.carrier ?? 'session_local',
      ...(params.activeOnly !== undefined ? { activeOnly: params.activeOnly } : {}),
      ...(params.limit !== undefined ? { limit: params.limit } : {})
    });
  }

  startSessionLocalWorkflow(payload: { workflowId: string; inputs?: Record<string, string>; sessionId?: string; adapterName?: string; model?: string }): Promise<{ succeeded: boolean; run?: import('./types').WorkflowRunSummary; currentPrompt?: import('./types').WorkflowCurrentPromptPayload | null }> {
    return this.callTool('board_workflow_run', { action: 'start', ...payload });
  }

  cancelSessionLocalWorkflow(runId: string, reason?: string): Promise<unknown> {
    return this.callTool('board_workflow_run', {
      action: 'cancel',
      runId,
      ...(reason ? { reason } : {})
    });
  }

  getWorkflowRun(runId: string): Promise<WorkflowRunDetailPayload> {
    return this.callTool<WorkflowRunDetailPayload>('board_workflow_run', { action: 'status', runId });
  }

  getWorkflowApproval(runId: string): Promise<WorkflowPendingApprovalPayload> {
    return this.callTool<WorkflowPendingApprovalPayload>('board_workflow_approval', { action: 'get', runId });
  }

  resolveWorkflowApproval(
    runId: string,
    payload: { approved: boolean; approvalNonce: string; note?: string; approvedScopes?: string[]; expectedTaskRevision?: number }
  ): Promise<unknown> {
    return this.callTool('board_workflow_approval', { action: 'resolve', runId, ...payload });
  }

  resolveWorkflowEscalation(
    runId: string,
    payload: { decision: 'approve' | 'remediate'; note?: string; autoApprovePreDeliveryApproval?: boolean; expectedTaskRevision?: number }
  ): Promise<unknown> {
    return this.callTool('board_workflow_approval', { action: 'resolve_escalation', runId, ...payload });
  }

  forceWake(taskId: number, reason?: string): Promise<unknown> {
    return this.callTool('board_force_wake', { taskId, reason });
  }

  getTimeline(filterParams: Record<string, unknown>): Promise<TimelineReport> {
    return this.callTool<TimelineReport>('board_get_timeline', filterParams);
  }

  getLedgerAnalytics(_filterParams: Record<string, unknown> = {}): Promise<TaskLedgerSummaryReport | null> {
    return Promise.resolve(null);
  }

  inspectCommits(taskId: number): Promise<TaskCommitInspection> {
    return this.callTool<TaskCommitInspection>('board_inspect_task_commits', { taskId, includeDiffStat: true });
  }

  sendMessage(taskId: number, content: string, kind: string, attachmentIds?: string[]): Promise<unknown> {
    return this.callTool('board_send_message', {
      targetTaskId: taskId,
      senderRole: 'User',
      kind,
      content,
      attachmentIds: attachmentIds && attachmentIds.length > 0 ? attachmentIds : undefined
    });
  }

  ackMessages(taskId: number): Promise<unknown> {
    return this.callTool('board_list_messages', { taskId, markRead: true, ackAll: true });
  }

  listSteeringNotes(taskId: number, pendingOnly = false): Promise<TaskSteeringListPayload> {
    return this.callTool<TaskSteeringListPayload>('board_list_messages', {
      taskId,
      steeringOnly: true,
      pendingOnly
    });
  }

  steerTask(
    taskId: number,
    payload: {
      content: string;
      live?: boolean;
      deliveryMode?: 'NextStepBoundary' | 'LiveIfSupported';
      author?: string;
      workflowRunId?: string;
      expectedRevision?: number;
    }
  ): Promise<SteerTaskResult> {
    return this.callTool<SteerTaskResult>('board_send_message', {
      targetTaskId: taskId,
      senderRole: 'User',
      kind: 'Steering',
      content: payload.content,
      live: payload.live,
      deliveryMode: payload.deliveryMode,
      author: payload.author ?? 'human',
      workflowRunId: payload.workflowRunId,
      expectedRevision: payload.expectedRevision
    });
  }

  async uploadAttachment(file: File, options?: { taskId?: number; caption?: string; relativePath?: string; overwrite?: boolean }): Promise<TaskAttachment> {
    const contentBase64 = await readFileAsBase64(file);
    const res = await this.callTool<{ attachment: TaskAttachment }>('board_manage_attachments', {
      action: 'upload_base64',
      fileName: file.name || 'attachment',
      mimeType: file.type || undefined,
      contentBase64,
      taskId: options?.taskId,
      caption: options?.caption,
      relativePath: options?.relativePath,
      overwrite: options?.overwrite
    });
    const created = res?.attachment;
    if (!created) {
      throw new Error('上传附件返回数据异常');
    }
    if (created.isImage) {
      const localUrl = URL.createObjectURL(file);
      this.blobUrlCache.set(created.id, localUrl);
    }
    return created;
  }

  async deleteAttachment(attachmentId: string): Promise<unknown> {
    const cached = this.blobUrlCache.get(attachmentId);
    if (cached) {
      URL.revokeObjectURL(cached);
      this.blobUrlCache.delete(attachmentId);
    }
    return this.callTool('board_manage_attachments', { action: 'delete', attachmentId });
  }

  getCachedAttachmentPreviewUrl(attachment: TaskAttachment): string | null {
    return this.blobUrlCache.get(attachment.id) ?? null;
  }

  async getAttachmentPreviewUrl(attachment: TaskAttachment): Promise<string> {
    const cached = this.blobUrlCache.get(attachment.id);
    if (cached) return cached;

    const inFlight = this.pendingBlobRequests.get(attachment.id);
    if (inFlight) return inFlight;

    const req = this.callTool<{ attachment: TaskAttachment; dataBase64: string }>('board_manage_attachments', {
      action: 'read_content',
      attachmentId: attachment.id
    }).then(res => {
      if (!res?.dataBase64) {
        throw new Error('附件内容为空');
      }
      const blob = base64ToBlob(res.dataBase64, res.attachment?.mimeType || attachment.mimeType);
      const url = URL.createObjectURL(blob);
      this.blobUrlCache.set(attachment.id, url);
      return url;
    }).finally(() => {
      this.pendingBlobRequests.delete(attachment.id);
    });

    this.pendingBlobRequests.set(attachment.id, req);
    return req;
  }

  async downloadAttachment(attachment: TaskAttachment): Promise<void> {
    const url = await this.getAttachmentPreviewUrl(attachment);
    const link = document.createElement('a');
    link.href = url;
    link.download = attachment.fileName || 'attachment';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  async listTaskFiles(taskId: number): Promise<{ taskId: number; storageDirPath?: string; files: TaskStorageFileInfo[] }> {
    const res = await this.callTool<{ taskId: number; storageDirPath?: string; workspaceFiles?: TaskStorageFileInfo[] }>('board_manage_attachments', {
      action: 'list',
      taskId,
      includeMessages: false
    });
    return { taskId: res.taskId, storageDirPath: res.storageDirPath, files: res.workspaceFiles || [] };
  }

  openTaskStorageFolder(taskId: number): Promise<OpenTaskFolderResult> {
    return this.callTool<OpenTaskFolderResult>('board_manage_attachments', {
      action: 'open_folder',
      taskId
    });
  }

  readTaskTextFile(taskId: number, relativePath: string): Promise<{ file: TaskStorageFileInfo; content: string; totalLines: number }> {
    return this.callTool('board_manage_attachments', {
      action: 'read_text',
      taskId,
      relativePath
    });
  }

  writeTaskTextFile(
    taskId: number,
    relativePath: string,
    payload: { content: string; caption?: string; markAsPlan?: boolean; markAsWalkthrough?: boolean }
  ): Promise<{ file: TaskStorageFileInfo }> {
    return this.callTool('board_manage_attachments', {
      action: 'write_text',
      taskId,
      relativePath,
      content: payload.content,
      caption: payload.caption,
      markAsPlan: payload.markAsPlan,
      markAsWalkthrough: payload.markAsWalkthrough
    });
  }

  deleteTaskFile(taskId: number, relativePath: string): Promise<unknown> {
    const cacheKey = `file:${taskId}:${relativePath}`;
    const cached = this.blobUrlCache.get(cacheKey);
    if (cached) {
      URL.revokeObjectURL(cached);
      this.blobUrlCache.delete(cacheKey);
    }
    return this.callTool('board_manage_attachments', {
      action: 'delete',
      taskId,
      relativePath
    });
  }

  async getTaskFileUrl(taskId: number, relativePath: string, mimeType?: string): Promise<string> {
    const cacheKey = `file:${taskId}:${relativePath}`;
    const cached = this.blobUrlCache.get(cacheKey);
    if (cached) return cached;

    const inFlight = this.pendingBlobRequests.get(cacheKey);
    if (inFlight) return inFlight;

    const req = this.callTool<{ file?: TaskStorageFileInfo; dataBase64: string }>('board_manage_attachments', {
      action: 'read_content',
      taskId,
      relativePath
    }).then(res => {
      if (!res?.dataBase64) {
        throw new Error('文件内容为空');
      }
      const blob = base64ToBlob(res.dataBase64, res.file?.mimeType || mimeType || 'application/octet-stream');
      const url = URL.createObjectURL(blob);
      this.blobUrlCache.set(cacheKey, url);
      return url;
    }).finally(() => {
      this.pendingBlobRequests.delete(cacheKey);
    });

    this.pendingBlobRequests.set(cacheKey, req);
    return req;
  }

  async downloadTaskFile(taskId: number, relativePath: string, fileName?: string): Promise<void> {
    const url = await this.getTaskFileUrl(taskId, relativePath);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName || relativePath.split('/').pop() || 'file';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  queryLogs(params: { level?: string; category?: string; search?: string; taskId?: number; limit?: number; afterId?: number } = {}): Promise<BoardLogsQueryResult> {
    return this.callTool<BoardLogsQueryResult>('board_get_logs', { action: 'recent', ...params });
  }

  listLogFiles(kind: 'all' | 'server' | 'test' = 'all'): Promise<BoardLogFilesResult> {
    return this.callTool<BoardLogFilesResult>('board_get_logs', { action: 'files', kind });
  }

  readLogFileTail(kind: 'server' | 'test', file: string, tailLines = 400): Promise<BoardLogFileContentResult> {
    return this.callTool<BoardLogFileContentResult>('board_get_logs', { action: 'read_file', kind, file, tailLines });
  }

  createTag(payload: Record<string, unknown>): Promise<TagItem> {
    return this.callTool<TagItem>('board_manage_tags', { action: 'create', ...payload });
  }

  updateTag(tagId: number, payload: Record<string, unknown>): Promise<TagItem> {
    return this.callTool<TagItem>('board_manage_tags', { action: 'update', tagId, ...payload });
  }

  deleteTag(tagId: number, policy: string): Promise<unknown> {
    return this.callTool('board_manage_tags', { action: 'delete', tagId, policy });
  }

  seedDefaultTags(): Promise<{ createdCount: number; created: TagItem[]; tags: TagItem[] }> {
    return this.callTool<{ createdCount: number; created: TagItem[]; tags: TagItem[] }>('board_manage_tags', { action: 'seed_defaults' });
  }

  saveModel(adapterName: string, modelId: string, displayName: string, description: string): Promise<AdapterModelOption> {
    return this.callTool<AdapterModelOption>('board_list_models', {
      action: 'save',
      adapterName,
      modelId,
      displayName,
      description
    });
  }

  deleteModel(adapterName: string, modelId: string): Promise<unknown> {
    return this.callTool('board_list_models', { action: 'delete', adapterName, modelId });
  }

  updateRuntime(
    dispatchPaused?: boolean,
    maxConcurrency?: number,
    maxConcurrentTestRuns?: number,
    testMaxCpuCores?: number,
    clearMergeLock?: boolean,
    queuesPaused?: boolean
  ): Promise<unknown> {
    return this.callTool('board_update_runtime', {
      dispatchPaused,
      maxConcurrency,
      maxConcurrentTestRuns,
      testMaxCpuCores,
      clearMergeLock,
      queuesPaused
    });
  }

  async listOrphanWorktrees(): Promise<OrphanWorktreeInfo[]> {
    const res = await this.callTool<{ worktrees: OrphanWorktreeInfo[] }>('board_manage_worktrees', { action: 'list' });
    return res.worktrees || [];
  }

  cleanupOrphanWorktrees(paths: string[], deleteBranches: boolean): Promise<{ cleaned: number }> {
    return this.callTool<{ cleaned: number }>('board_manage_worktrees', {
      action: 'cleanup',
      worktreePaths: paths,
      deleteBranches
    });
  }

  fastForwardMain(cleanUntracked: boolean): Promise<FastForwardMainResult> {
    return this.callTool<FastForwardMainResult>('board_fast_forward_main', { cleanUntracked });
  }

  getPerformancePlans(): Promise<PerformancePlanSnapshot> {
    return this.callTool<PerformancePlanSnapshot>('board_manage_performance_plans', { action: 'get' });
  }

  setPerformancePlanEnabled(enabled: boolean): Promise<PerformancePlanSnapshot> {
    return this.callTool<PerformancePlanSnapshot>('board_manage_performance_plans', { action: 'set_enabled', enabled });
  }

  savePerformancePreset(preset: Partial<PerformancePreset>): Promise<{ preset: PerformancePreset; snapshot: PerformancePlanSnapshot }> {
    return this.callTool('board_manage_performance_plans', { action: 'save_preset', ...preset });
  }

  deletePerformancePreset(presetId: string): Promise<PerformancePlanSnapshot> {
    return this.callTool<PerformancePlanSnapshot>('board_manage_performance_plans', { action: 'delete_preset', presetId });
  }

  applyPerformancePreset(presetId: string, notify = false): Promise<{ record: PerformancePlanEventRecord; snapshot: PerformancePlanSnapshot }> {
    return this.callTool('board_manage_performance_plans', { action: 'apply_preset', presetId, notify });
  }

  savePerformanceRule(rule: Partial<PerformanceScheduleRule>): Promise<{ rule: PerformanceScheduleRule; snapshot: PerformancePlanSnapshot }> {
    return this.callTool('board_manage_performance_plans', { action: 'save_rule', ...rule });
  }

  deletePerformanceRule(ruleId: string): Promise<PerformancePlanSnapshot> {
    return this.callTool<PerformancePlanSnapshot>('board_manage_performance_plans', { action: 'delete_rule', ruleId });
  }

  togglePerformanceRule(ruleId: string, enabled: boolean): Promise<{ rule: PerformanceScheduleRule; snapshot: PerformancePlanSnapshot }> {
    return this.callTool('board_manage_performance_plans', { action: 'toggle_rule', ruleId, enabled });
  }

  applyPerformanceTemplate(replaceExisting = false): Promise<PerformancePlanSnapshot> {
    return this.callTool<PerformancePlanSnapshot>('board_manage_performance_plans', { action: 'apply_template', replaceExisting });
  }

  createSchedule(payload: Record<string, unknown>): Promise<ScheduledTaskItem> {
    return this.callTool<ScheduledTaskItem>('board_manage_schedules', { action: 'create', ...payload });
  }

  updateSchedule(scheduleId: number, payload: Record<string, unknown>): Promise<ScheduledTaskItem> {
    return this.callTool<ScheduledTaskItem>('board_manage_schedules', { action: 'update', scheduleId, ...payload });
  }

  deleteSchedule(scheduleId: number): Promise<unknown> {
    return this.callTool('board_manage_schedules', { action: 'delete', scheduleId });
  }

  toggleSchedule(scheduleId: number, enabled: boolean): Promise<ScheduledTaskItem> {
    return this.callTool<ScheduledTaskItem>('board_manage_schedules', { action: 'toggle', scheduleId, enabled });
  }

  triggerScheduleNow(scheduleId: number): Promise<ScheduleTriggerResult> {
    return this.callTool<ScheduleTriggerResult>('board_manage_schedules', { action: 'trigger_now', scheduleId });
  }

  clearScheduleWarning(scheduleId: number): Promise<ScheduledTaskItem> {
    return this.callTool<ScheduledTaskItem>('board_manage_schedules', { action: 'clear_warning', scheduleId });
  }

  probeAntigravity(): Promise<AntigravityProbeResult> {
    return this.callTool<AntigravityProbeResult>('board_manage_adapter', {
      action: 'probe',
      adapterName: 'antigravity'
    });
  }

  connectAntigravity(payload: { lsAddress: string; csrfToken: string; projectId?: string }): Promise<AntigravityProbeResult> {
    return this.callTool<AntigravityProbeResult>('board_manage_adapter', {
      action: 'connect',
      adapterName: 'antigravity',
      address: payload.lsAddress,
      token: payload.csrfToken,
      projectId: payload.projectId
    });
  }

  probeAdapter(adapterName: string): Promise<HarnessProbeResult> {
    return this.callTool<HarnessProbeResult>('board_manage_adapter', {
      action: 'probe',
      adapterName
    });
  }

  refreshAdapterModels(adapterName: string): Promise<AdapterModelsRefreshResult> {
    return this.callTool<AdapterModelsRefreshResult>('board_manage_adapter', {
      action: 'refresh_models',
      adapterName
    });
  }

  listRepositories(): Promise<RepositoriesListResponse> {
    return this.callTool<RepositoriesListResponse>('board_manage_repositories', { action: 'list' });
  }

  async addOrCreateRepository(payload: AddOrCreateRepositoryPayload): Promise<RepositoriesListResponse & { repository: BoardRepositorySummary }> {
    const res = await this.callTool<RepositoriesListResponse & { repository: BoardRepositorySummary }>('board_manage_repositories', {
      action: payload.createDirectory ? 'create' : 'add',
      ...payload
    });
    if (payload.activate !== false) {
      const nextRepoId = res.activeRepositoryId ?? res.repository?.id ?? null;
      if (nextRepoId) {
        this.pinnedRepoId = nextRepoId;
        this.displayedRepoId = nextRepoId;
      }
    }
    return res;
  }

  updateRepositorySettings(
    repoId: string,
    payload: UpdateRepositorySettingsPayload
  ): Promise<RepositoriesListResponse & { repository: BoardRepositorySummary }> {
    return this.callTool<RepositoriesListResponse & { repository: BoardRepositorySummary }>('board_manage_repositories', {
      action: 'update',
      repoId,
      ...payload
    });
  }

  async switchRepository(repoId: string): Promise<RepositoriesListResponse & { repository: BoardRepositorySummary }> {
    const res = await this.callTool<RepositoriesListResponse & { repository: BoardRepositorySummary }>('board_manage_repositories', {
      action: 'switch',
      repoId
    });
    const nextRepoId = res.activeRepositoryId ?? res.repository?.id ?? repoId;
    this.pinnedRepoId = nextRepoId?.trim() || null;
    this.displayedRepoId = this.pinnedRepoId;
    return res;
  }

  async removeRepository(repoId: string, force = false): Promise<RepositoriesListResponse & { removed: boolean }> {
    const res = await this.callTool<RepositoriesListResponse & { removed: boolean }>('board_manage_repositories', {
      action: 'remove',
      repoId,
      force
    });
    if (this.pinnedRepoId === repoId || this.displayedRepoId === repoId || !res.activeRepositoryId) {
      const nextRepoId = typeof res.activeRepositoryId === 'string' && res.activeRepositoryId.trim()
        ? res.activeRepositoryId.trim()
        : null;
      this.pinnedRepoId = nextRepoId;
      this.displayedRepoId = nextRepoId;
    }
    return res;
  }

  updateUserConfig(payload: UpdateUserConfigPayload): Promise<UserBoardConfigPayload> {
    return this.callTool<UserBoardConfigPayload>('board_manage_repositories', {
      action: 'update_user_config',
      ...payload
    });
  }

  browseFileSystem(params?: { path?: string; mode?: 'directory' | 'all'; includeHidden?: boolean }): Promise<FileSystemBrowseResult> {
    return this.callTool<FileSystemBrowseResult>('board_manage_repositories', {
      action: 'browse_fs',
      path: params?.path || undefined,
      mode: params?.mode || 'directory',
      includeHidden: params?.includeHidden ?? false
    });
  }

  createDirectory(parentPath: string, folderName: string): Promise<{ fullPath: string; name: string }> {
    return this.callTool<{ fullPath: string; name: string }>('board_manage_repositories', {
      action: 'create_dir',
      parentPath,
      folderName
    });
  }

  getUpdateStatus(): Promise<UpdateStatusPayload> {
    return this.callTool<UpdateStatusPayload>('board_manage_update', { action: 'status' });
  }

  checkForUpdates(): Promise<UpdateStatusPayload> {
    return this.callTool<UpdateStatusPayload>('board_manage_update', { action: 'check' });
  }

  applyUpdate(forceDuringMerge = false): Promise<UpdateStatusPayload> {
    return this.callTool<UpdateStatusPayload>('board_manage_update', {
      action: 'apply',
      forceDuringMerge
    });
  }

  cancelUpdate(): Promise<UpdateStatusPayload> {
    return this.callTool<UpdateStatusPayload>('board_manage_update', { action: 'cancel' });
  }

  dismissUpdateResult(): Promise<UpdateStatusPayload> {
    return this.callTool<UpdateStatusPayload>('board_manage_update', { action: 'dismiss_result' });
  }

  getSystemStatus(): Promise<SystemStatusPayload> {
    return this.callTool<SystemStatusPayload>('board_manage_system', { action: 'status' });
  }

  restartSystem(): Promise<SystemControlResult> {
    return this.callTool<SystemControlResult>('board_manage_system', { action: 'restart' });
  }

  shutdownSystem(): Promise<SystemControlResult> {
    return this.callTool<SystemControlResult>('board_manage_system', { action: 'shutdown' });
  }

  getHibernateStatus(options?: { scope?: 'all' | 'current'; repoId?: string }): Promise<HibernateStatusSnapshot> {
    return this.callTool<HibernateStatusSnapshot>('board_manage_system', {
      action: 'hibernate_status',
      scope: options?.scope || 'all',
      repoId: options?.repoId || undefined
    });
  }

  hibernateAll(options?: HibernateActionOptions): Promise<HibernateOperationReport> {
    return this.callTool<HibernateOperationReport>('board_manage_system', {
      action: 'hibernate_all',
      scope: options?.scope || 'all',
      repoId: options?.repoId || undefined,
      reason: options?.reason || undefined,
      drainMergeTimeoutSeconds: options?.drainMergeTimeoutSeconds
    });
  }

  resumeAll(options?: HibernateActionOptions): Promise<ResumeOperationReport> {
    return this.callTool<ResumeOperationReport>('board_manage_system', {
      action: 'resume_all',
      scope: options?.scope || 'all',
      repoId: options?.repoId || undefined,
      reason: options?.reason || undefined
    });
  }

  getTestProfiler(top = 15, _recentRuns = 15): Promise<TestProfilerRadarReport> {
    return this.callTool<TestProfilerRadarReport>('board_get_test_queue', {
      action: 'profiler',
      top
    });
  }

  previewSmartTest(params?: { preset?: string; changedPaths?: string[]; forceFull?: boolean }): Promise<SmartTestPreviewResult> {
    return this.callTool<SmartTestPreviewResult>('board_get_test_queue', {
      action: 'preview_smart_test',
      preset: params?.preset || undefined,
      changedPaths: params?.changedPaths,
      forceFull: params?.forceFull ?? false
    });
  }

  generateSmartTest(params?: { preset?: string; writeFile?: boolean; outputPath?: string }): Promise<SmartTestAutoDraftResult> {
    return this.callTool<SmartTestAutoDraftResult>('board_get_test_queue', {
      action: 'generate_smart_test',
      preset: params?.preset || undefined,
      writeFile: params?.writeFile ?? false,
      outputPath: params?.outputPath || undefined
    });
  }

  listExtensions(includeShadowed = false): Promise<ExtensionListPayload> {
    return this.callTool<ExtensionListPayload>('board_manage_extensions', {
      action: 'find',
      includeShadowed
    });
  }

  describeExtension(extensionRef: string): Promise<ExtensionSummary> {
    return this.callTool<ExtensionSummary>('board_manage_extensions', {
      action: 'info',
      mode: 'describe',
      extensionRef
    });
  }

  planExtension(payload: { extensionRef: string; command: string; input?: Record<string, unknown>; taskId?: number; ifRevision?: number }): Promise<ExtensionPlanRecord> {
    return this.callTool<ExtensionPlanRecord>('board_manage_extensions', {
      action: 'execute',
      mode: 'plan',
      extensionRef: payload.extensionRef,
      command: payload.command,
      input: payload.input || {},
      taskId: payload.taskId,
      ifRevision: payload.ifRevision
    });
  }

  runExtension(payload: { planId: string; key: string }): Promise<ExtensionJobRecord> {
    return this.callTool<ExtensionJobRecord>('board_manage_extensions', {
      action: 'execute',
      mode: 'run',
      planId: payload.planId,
      key: payload.key
    });
  }

  verifyExtension(payload: { jobId?: string; key?: string }): Promise<ExtensionVerifyResult> {
    return this.callTool<ExtensionVerifyResult>('board_manage_extensions', {
      action: 'job',
      mode: 'verify',
      jobId: payload.jobId,
      key: payload.key
    });
  }

  listExtensionJobs(params?: { extensionRef?: string; taskId?: number; limit?: number }): Promise<ExtensionJobListPayload> {
    return this.callTool<ExtensionJobListPayload>('board_manage_extensions', {
      action: 'job',
      mode: 'list',
      extensionRef: params?.extensionRef,
      taskId: params?.taskId,
      limit: params?.limit ?? 30
    });
  }
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(`读取文件失败：${file.name || '未命名文件'}`));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.readAsDataURL(file);
  });
}

function base64ToBlob(base64: string, mimeType: string): Blob {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType || 'application/octet-stream' });
}
