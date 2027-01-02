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

export interface SubmitForMergeOptions {
  skipTestCheck?: boolean;
  selfReviewSummary?: string;
  reviewFindings?: string[];
  walkthroughDocPath?: string;
  walkthroughContent?: string;
  unresolved?: string[];
}

export interface LiveEventCallbacks {
  onConnectionState?: (state: 'Connecting' | 'Connected' | 'Reconnecting' | 'Disconnected') => void;
  onActivity?: (event: BoardActivityEvent) => void;
  onResyncRequired?: (info: { reason?: string; sinceSeq?: number; oldestBufferedSeq?: number; latestSeq?: number }) => void;
  onConnectedMeta?: (meta: { latestSeq?: number; protocol?: string }) => void;
}

export interface BoardTransport {
  readonly mode: 'web' | 'mcp';
  connect(onInitialPayload: (payload: BoardPayload) => void, onLiveChange: () => void, onStatusText: (text: string) => void): Promise<void>;
  setLiveEventCallbacks?(callbacks: LiveEventCallbacks | null): void;
  reconnectLiveStream?(): void;
  getSnapshot(filterParams: Record<string, unknown>): Promise<BoardPayload>;
  listArchivedTasks(params: { search?: string; limit: number; offset: number }): Promise<ArchivedTasksPage>;
  getTask(taskId: number): Promise<TaskDetailPayload>;
  createTask(payload: Record<string, unknown>): Promise<{ id: number }>;
  updateTask(taskId: number, payload: Record<string, unknown>): Promise<unknown>;
  batchUpdateTasks(payload: BatchUpdateTasksPayload): Promise<BatchUpdateTasksResult>;
  attachSession(payload: Record<string, unknown>): Promise<{ id: number }>;
  publishTask(taskId: number): Promise<unknown>;
  switchToNewSession(taskId: number): Promise<unknown>;
  approvePlan(taskId: number, launchNewSession: boolean, options?: { expectedRevision?: number; expectedPlanSha256?: string }): Promise<unknown>;
  getTaskGovernance(taskId: number): Promise<TaskGovernanceDetailPayload>;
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
  ): Promise<unknown>;
  listCheckpoints(taskId: number): Promise<{ taskId: number; checkpoints: VcsCheckpointInfo[] }>;
  saveCheckpoint(taskId: number, label?: string): Promise<unknown>;
  rollbackCheckpoint(taskId: number, checkpointId: string, force?: boolean): Promise<unknown>;
  submitForMerge(
    taskId: number,
    summary: string,
    acknowledgeMessages?: boolean,
    options?: SubmitForMergeOptions
  ): Promise<Record<string, unknown>>;
  completeTask(taskId: number, summary: string, commitHash?: string): Promise<unknown>;
  launchAssistSession(taskId: number, payload?: LaunchAssistSessionPayload): Promise<LaunchAssistSessionResult>;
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
  ): Promise<unknown>;
  retryTask(taskId: number, retryMode?: WorkflowRetryMode): Promise<unknown>;
  reopenTask(
    taskId: number,
    payload: { reason: string; resumePreviousSession?: boolean; fromTaskId?: number; expectedRevision?: number }
  ): Promise<unknown>;
  startTaskNow(taskId: number): Promise<unknown>;
  requeueTask(taskId: number, reason?: string): Promise<unknown>;
  archiveTask(taskId: number, archived: boolean, includeSubtasks?: boolean): Promise<TaskArchiveResult>;
  archiveTasksBatch(taskIds: number[], archived: boolean): Promise<TaskArchiveResult>;
  cancelTask(taskId: number, cascadePolicy: string, cleanupWorktree: boolean, reason?: string): Promise<unknown>;
  listWorkflows(params?: { layer?: string; kind?: string; includeShadowed?: boolean }): Promise<WorkflowListPayload>;
  getWorkflow(workflowId: string): Promise<WorkflowItemPayload>;
  parseWorkflow(params: { yamlContent?: string; workflowId?: string; layer?: string; scope?: string }): Promise<WorkflowParsePayload>;
  serializeWorkflow(params: { definition: WorkflowDefinition; workflowId?: string; layer?: string; scope?: string }): Promise<WorkflowSerializePayload>;
  validateWorkflow(input: string | { workflowId?: string; yamlContent?: string; layer?: string; scope?: string }): Promise<WorkflowValidatePayload>;
  previewWorkflowGraph(params: { workflowId?: string; yamlContent?: string; layer?: string; scope?: string }): Promise<WorkflowPreviewGraphPayload>;
  saveWorkflow(payload: { workflowId: string; yamlContent: string; scope?: 'global' | 'repo'; trustCommandVerify?: boolean; expectedSourceSha256?: string }): Promise<WorkflowSavePayload>;
  deleteWorkflow(workflowId: string, layer?: 'global' | 'repo'): Promise<WorkflowDeletePayload>;
  listSkills(params?: { layer?: string; includeShadowed?: boolean; tag?: string }): Promise<WorkflowSkillListPayload>;
  getWorkflowSchema(): Promise<WorkflowSchemaDescription>;
  getWorkflowAnalytics(params?: WorkflowAnalyticsQueryParams): Promise<WorkflowAnalyticsPayload>;
  listBricks(params?: { layer?: string; tag?: string; phase?: string; capability?: string; carrier?: string; includeShadowed?: boolean; includeDisabled?: boolean }): Promise<WorkflowBrickListPayload>;
  getBrick(brickRef: string): Promise<WorkflowBrickDetailPayload>;
  listDrafts(params?: { assetKind?: string; status?: string; sourceTaskId?: number; sourceRunId?: string; limit?: number; offset?: number }): Promise<WorkflowDraftListPayload>;
  getDraft(draftId: string): Promise<WorkflowDraftDetailPayload>;
  approveDraftForTrial(draftId: string, payload: { expectedContentSha256: string; approvedBy?: string }): Promise<WorkflowDraftActionResult>;
  promoteDraft(draftId: string, payload: { expectedContentSha256: string; targetLayer?: 'repo' | 'global'; approvedBy?: string }): Promise<WorkflowDraftActionResult>;
  rejectDraft(draftId: string, payload?: { rejectedBy?: string }): Promise<WorkflowDraftActionResult>;
  listDelegations(params?: { status?: string; activeOnly?: boolean; rootRunId?: string; limit?: number; offset?: number }): Promise<DelegatedRunListPayload>;
  getDelegation(runId: string): Promise<DelegatedRunDetailPayload>;
  cancelDelegation(runId: string, reason?: string): Promise<DelegatedCancelResult>;
  listWorkflowRuns(params?: { carrier?: 'session_local' | 'task_bound' | 'delegated'; activeOnly?: boolean; limit?: number }): Promise<WorkflowRunListPayload>;
  startSessionLocalWorkflow(payload: { workflowId: string; inputs?: Record<string, string>; sessionId?: string; adapterName?: string; model?: string }): Promise<{ succeeded: boolean; run?: import('./types').WorkflowRunSummary; currentPrompt?: import('./types').WorkflowCurrentPromptPayload | null }>;
  cancelSessionLocalWorkflow(runId: string, reason?: string): Promise<unknown>;
  getWorkflowRun(runId: string): Promise<WorkflowRunDetailPayload>;
  getWorkflowApproval(runId: string): Promise<WorkflowPendingApprovalPayload>;
  resolveWorkflowApproval(
    runId: string,
    payload: { approved: boolean; approvalNonce: string; note?: string; approvedScopes?: string[]; expectedTaskRevision?: number }
  ): Promise<unknown>;
  resolveWorkflowEscalation(
    runId: string,
    payload: { decision: 'approve' | 'remediate'; note?: string; autoApprovePreDeliveryApproval?: boolean; expectedTaskRevision?: number }
  ): Promise<unknown>;
  forceWake(taskId: number, reason?: string): Promise<unknown>;
  getTimeline(filterParams: Record<string, unknown>): Promise<TimelineReport>;
  getLedgerAnalytics(filterParams?: Record<string, unknown>): Promise<TaskLedgerSummaryReport | null>;
  inspectCommits(taskId: number): Promise<TaskCommitInspection>;
  sendMessage(taskId: number, content: string, kind: string, attachmentIds?: string[]): Promise<unknown>;
  ackMessages(taskId: number): Promise<unknown>;
  listSteeringNotes(taskId: number, pendingOnly?: boolean): Promise<TaskSteeringListPayload>;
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
  ): Promise<SteerTaskResult>;
  uploadAttachment(file: File, options?: { taskId?: number; caption?: string; relativePath?: string; overwrite?: boolean }): Promise<TaskAttachment>;
  deleteAttachment(attachmentId: string): Promise<unknown>;
  getCachedAttachmentPreviewUrl(attachment: TaskAttachment): string | null;
  getAttachmentPreviewUrl(attachment: TaskAttachment): Promise<string>;
  downloadAttachment(attachment: TaskAttachment): Promise<void>;
  listTaskFiles(taskId: number): Promise<{ taskId: number; storageDirPath?: string; files: TaskStorageFileInfo[] }>;
  openTaskStorageFolder(taskId: number): Promise<OpenTaskFolderResult>;
  readTaskTextFile(taskId: number, relativePath: string): Promise<{ file: TaskStorageFileInfo; content: string; totalLines: number }>;
  writeTaskTextFile(
    taskId: number,
    relativePath: string,
    payload: { content: string; caption?: string; markAsPlan?: boolean; markAsWalkthrough?: boolean }
  ): Promise<{ file: TaskStorageFileInfo }>;
  deleteTaskFile(taskId: number, relativePath: string): Promise<unknown>;
  getTaskFileUrl(taskId: number, relativePath: string, mimeType?: string): Promise<string>;
  downloadTaskFile(taskId: number, relativePath: string, fileName?: string): Promise<void>;
  queryLogs(params?: { level?: string; category?: string; search?: string; taskId?: number; limit?: number; afterId?: number }): Promise<BoardLogsQueryResult>;
  listLogFiles(kind?: 'all' | 'server' | 'test'): Promise<BoardLogFilesResult>;
  readLogFileTail(kind: 'server' | 'test', file: string, tailLines?: number): Promise<BoardLogFileContentResult>;
  createTag(payload: Record<string, unknown>): Promise<TagItem>;
  updateTag(tagId: number, payload: Record<string, unknown>): Promise<TagItem>;
  deleteTag(tagId: number, policy: string): Promise<unknown>;
  seedDefaultTags(): Promise<{ createdCount: number; created: TagItem[]; tags: TagItem[] }>;
  saveModel(adapterName: string, modelId: string, displayName: string, description: string): Promise<AdapterModelOption>;
  deleteModel(adapterName: string, modelId: string): Promise<unknown>;
  updateRuntime(
    dispatchPaused?: boolean,
    maxConcurrency?: number,
    maxConcurrentTestRuns?: number,
    testMaxCpuCores?: number,
    clearMergeLock?: boolean,
    queuesPaused?: boolean
  ): Promise<unknown>;
  listOrphanWorktrees(): Promise<OrphanWorktreeInfo[]>;
  cleanupOrphanWorktrees(paths: string[], deleteBranches: boolean): Promise<{ cleaned: number }>;
  fastForwardMain(cleanUntracked: boolean): Promise<FastForwardMainResult>;
  getPerformancePlans(): Promise<PerformancePlanSnapshot>;
  setPerformancePlanEnabled(enabled: boolean): Promise<PerformancePlanSnapshot>;
  savePerformancePreset(preset: Partial<PerformancePreset>): Promise<{ preset: PerformancePreset; snapshot: PerformancePlanSnapshot }>;
  deletePerformancePreset(presetId: string): Promise<PerformancePlanSnapshot>;
  applyPerformancePreset(presetId: string, notify?: boolean): Promise<{ record: PerformancePlanEventRecord; snapshot: PerformancePlanSnapshot }>;
  savePerformanceRule(rule: Partial<PerformanceScheduleRule>): Promise<{ rule: PerformanceScheduleRule; snapshot: PerformancePlanSnapshot }>;
  deletePerformanceRule(ruleId: string): Promise<PerformancePlanSnapshot>;
  togglePerformanceRule(ruleId: string, enabled: boolean): Promise<{ rule: PerformanceScheduleRule; snapshot: PerformancePlanSnapshot }>;
  applyPerformanceTemplate(replaceExisting?: boolean): Promise<PerformancePlanSnapshot>;
  createSchedule(payload: Record<string, unknown>): Promise<ScheduledTaskItem>;
  updateSchedule(scheduleId: number, payload: Record<string, unknown>): Promise<ScheduledTaskItem>;
  deleteSchedule(scheduleId: number): Promise<unknown>;
  toggleSchedule(scheduleId: number, enabled: boolean): Promise<ScheduledTaskItem>;
  triggerScheduleNow(scheduleId: number): Promise<ScheduleTriggerResult>;
  clearScheduleWarning(scheduleId: number): Promise<ScheduledTaskItem>;
  probeAntigravity(): Promise<AntigravityProbeResult>;
  connectAntigravity(payload: { lsAddress: string; csrfToken: string; projectId?: string }): Promise<AntigravityProbeResult>;
  probeAdapter(adapterName: string): Promise<HarnessProbeResult>;
  refreshAdapterModels(adapterName: string): Promise<AdapterModelsRefreshResult>;
  listRepositories(): Promise<RepositoriesListResponse>;
  addOrCreateRepository(payload: AddOrCreateRepositoryPayload): Promise<RepositoriesListResponse & { repository: BoardRepositorySummary }>;
  updateRepositorySettings(
    repoId: string,
    payload: UpdateRepositorySettingsPayload
  ): Promise<RepositoriesListResponse & { repository: BoardRepositorySummary }>;
  switchRepository(repoId: string): Promise<RepositoriesListResponse & { repository: BoardRepositorySummary }>;
  removeRepository(repoId: string, force?: boolean): Promise<RepositoriesListResponse & { removed: boolean }>;
  updateUserConfig(payload: UpdateUserConfigPayload): Promise<UserBoardConfigPayload>;
  browseFileSystem(params?: { path?: string; mode?: 'directory' | 'all'; includeHidden?: boolean }): Promise<FileSystemBrowseResult>;
  createDirectory(parentPath: string, folderName: string): Promise<{ fullPath: string; name: string }>;
  getUpdateStatus(): Promise<UpdateStatusPayload>;
  checkForUpdates(): Promise<UpdateStatusPayload>;
  applyUpdate(forceDuringMerge?: boolean): Promise<UpdateStatusPayload>;
  cancelUpdate(): Promise<UpdateStatusPayload>;
  dismissUpdateResult(): Promise<UpdateStatusPayload>;
  getSystemStatus(): Promise<SystemStatusPayload>;
  restartSystem(): Promise<SystemControlResult>;
  shutdownSystem(): Promise<SystemControlResult>;
  getHibernateStatus(options?: { scope?: 'all' | 'current'; repoId?: string }): Promise<HibernateStatusSnapshot>;
  hibernateAll(options?: HibernateActionOptions): Promise<HibernateOperationReport>;
  resumeAll(options?: HibernateActionOptions): Promise<ResumeOperationReport>;
  getTestProfiler(top?: number, recentRuns?: number): Promise<TestProfilerRadarReport>;
  previewSmartTest(params?: { preset?: string; changedPaths?: string[]; forceFull?: boolean }): Promise<SmartTestPreviewResult>;
  generateSmartTest(params?: { preset?: string; writeFile?: boolean; outputPath?: string }): Promise<SmartTestAutoDraftResult>;
  listExtensions(includeShadowed?: boolean): Promise<ExtensionListPayload>;
  describeExtension(extensionRef: string): Promise<ExtensionSummary>;
  planExtension(payload: { extensionRef: string; command: string; input?: Record<string, unknown>; taskId?: number; ifRevision?: number }): Promise<ExtensionPlanRecord>;
  runExtension(payload: { planId: string; key: string }): Promise<ExtensionJobRecord>;
  verifyExtension(payload: { jobId?: string; key?: string }): Promise<ExtensionVerifyResult>;
  listExtensionJobs(params?: { extensionRef?: string; taskId?: number; limit?: number }): Promise<ExtensionJobListPayload>;
  stopAutoSync(): void;
  resumeAutoSync(): void;
}

function toQueryString(params: Record<string, unknown>): string {
  const usp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    if (Array.isArray(value)) {
      if (value.length > 0) usp.set(key, value.join(','));
    } else {
      usp.set(key, String(value));
    }
  }
  const qs = usp.toString();
  return qs ? `?${qs}` : '';
}

const UI_TOKEN_HEADER = 'X-AgentBoard-Ui-Token';
let cachedUiToken: string | null = null;
let uiTokenRequestPromise: Promise<string | null> | null = null;

function isMutatingMethod(method?: string): boolean {
  const upper = (method || 'GET').toUpperCase();
  return upper !== 'GET' && upper !== 'HEAD' && upper !== 'OPTIONS';
}

async function ensureUiToken(): Promise<string | null> {
  if (cachedUiToken) {
    return cachedUiToken;
  }
  if (!uiTokenRequestPromise) {
    uiTokenRequestPromise = (async () => {
      try {
        const res = await fetch('/api/ui/session', {
          method: 'GET',
          credentials: 'same-origin'
        });
        const headerToken = res.headers.get(UI_TOKEN_HEADER);
        if (headerToken) {
          cachedUiToken = headerToken;
          return cachedUiToken;
        }
        if (res.ok) {
          const payload = (await res.json()) as { uiToken?: string };
          if (typeof payload.uiToken === 'string' && payload.uiToken) {
            cachedUiToken = payload.uiToken;
            return cachedUiToken;
          }
        }
      } catch {
        // 非同源 Web 环境或离线测试桩时静默降级
      } finally {
        uiTokenRequestPromise = null;
      }
      return cachedUiToken;
    })();
  }
  return uiTokenRequestPromise;
}

async function apiJson<T>(url: string, options: RequestInit = {}): Promise<T> {
  if (isMutatingMethod(options.method) && !cachedUiToken) {
    await ensureUiToken();
  }
  const mergedHeaders = new Headers(options.headers);
  if (!mergedHeaders.has('Content-Type')) {
    mergedHeaders.set('Content-Type', 'application/json');
  }
  if (cachedUiToken && !mergedHeaders.has(UI_TOKEN_HEADER)) {
    mergedHeaders.set(UI_TOKEN_HEADER, cachedUiToken);
  }
  const response = await fetch(url, {
    ...options,
    credentials: options.credentials ?? 'same-origin',
    headers: mergedHeaders
  });
  const responseUiToken = response.headers.get(UI_TOKEN_HEADER);
  if (responseUiToken) {
    cachedUiToken = responseUiToken;
  }
  const text = await response.text();
  let data: Record<string, unknown> = {};
  if (text) {
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      if (!response.ok) {
        throw new Error(`请求失败（HTTP ${response.status}）`);
      }
      throw new Error('服务端返回了非 JSON 响应');
    }
  }
  if (!response.ok) {
    const message = (typeof data.error === 'string' && data.error) || `请求失败（HTTP ${response.status}）`;
    throw createStructuredApiError(message, data, response.status);
  }
  return data as T;
}

export class WebBoardTransport implements BoardTransport {
  readonly mode = 'web' as const;
  private eventSource: EventSource | null = null;
  private sseReconnectTimer: number | undefined;
  private liveChangeHandler: (() => void) | null = null;
  private liveCallbacks: LiveEventCallbacks | null = null;
  private lastEventSeq: number | null = null;
  private hasConnectedOnce = false;
  private autoSyncStopped = false;

  setLiveEventCallbacks(callbacks: LiveEventCallbacks | null): void {
    this.liveCallbacks = callbacks;
  }

  reconnectLiveStream(): void {
    if (this.autoSyncStopped) {
      this.autoSyncStopped = false;
    }
    this.openSse();
  }

  private openSse(): void {
    if (this.autoSyncStopped || !this.liveChangeHandler) return;
    if (this.sseReconnectTimer !== undefined) {
      window.clearTimeout(this.sseReconnectTimer);
      this.sseReconnectTimer = undefined;
    }
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }
    this.liveCallbacks?.onConnectionState?.(this.hasConnectedOnce ? 'Reconnecting' : 'Connecting');
    const url = this.lastEventSeq !== null && this.lastEventSeq > 0
      ? `/api/events?since=${encodeURIComponent(String(this.lastEventSeq))}`
      : '/api/events';
    const source = new EventSource(url);
    this.eventSource = source;
    source.addEventListener('connected', (ev: Event) => {
      this.hasConnectedOnce = true;
      this.liveCallbacks?.onConnectionState?.('Connected');
      try {
        const parsed = JSON.parse((ev as MessageEvent).data || '{}') as { latestSeq?: number; protocol?: string };
        if (typeof parsed.latestSeq === 'number' && parsed.latestSeq > 0 && (this.lastEventSeq === null || parsed.latestSeq > this.lastEventSeq)) {
          this.lastEventSeq = parsed.latestSeq;
        }
        this.liveCallbacks?.onConnectedMeta?.(parsed);
      } catch {
        // ignore malformed metadata
      }
    });
    source.addEventListener('board_activity', (ev: Event) => {
      if (this.autoSyncStopped) return;
      try {
        const msgEv = ev as MessageEvent;
        const parsed = JSON.parse(msgEv.data || '{}') as BoardActivityEvent;
        const seq = typeof parsed.seq === 'number' ? parsed.seq : Number(msgEv.lastEventId || 0);
        if (Number.isFinite(seq) && seq > 0) {
          if (this.lastEventSeq !== null && seq <= this.lastEventSeq) {
            return;
          }
          this.lastEventSeq = seq;
          parsed.seq = seq;
        }
        this.liveCallbacks?.onActivity?.(parsed);
      } catch {
        // ignore malformed activity payload
      }
    });
    source.addEventListener('resync_required', (ev: Event) => {
      if (this.autoSyncStopped) return;
      try {
        const parsed = JSON.parse((ev as MessageEvent).data || '{}') as {
          reason?: string;
          sinceSeq?: number;
          oldestBufferedSeq?: number;
          latestSeq?: number;
        };
        if (typeof parsed.latestSeq === 'number' && parsed.latestSeq >= 0) {
          this.lastEventSeq = parsed.latestSeq;
        }
        this.liveCallbacks?.onResyncRequired?.(parsed);
      } catch {
        this.liveCallbacks?.onResyncRequired?.({ reason: 'cursor_out_of_range' });
      }
      this.liveChangeHandler?.();
    });
    source.addEventListener('board_changed', () => {
      if (!this.autoSyncStopped) this.liveChangeHandler?.();
    });
    source.onerror = () => {
      source.close();
      if (this.eventSource === source) {
        this.eventSource = null;
      }
      if (!this.autoSyncStopped) {
        this.liveCallbacks?.onConnectionState?.('Reconnecting');
        this.sseReconnectTimer = window.setTimeout(() => this.openSse(), 3000);
      } else {
        this.liveCallbacks?.onConnectionState?.('Disconnected');
      }
    };
  }

  async connect(_onInitialPayload: (payload: BoardPayload) => void, onLiveChange: () => void): Promise<void> {
    this.liveChangeHandler = onLiveChange;
    this.autoSyncStopped = false;
    this.openSse();
  }

  stopAutoSync(): void {
    this.autoSyncStopped = true;
    if (this.sseReconnectTimer !== undefined) {
      window.clearTimeout(this.sseReconnectTimer);
      this.sseReconnectTimer = undefined;
    }
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }
    this.liveCallbacks?.onConnectionState?.('Disconnected');
  }

  resumeAutoSync(): void {
    this.autoSyncStopped = false;
    this.openSse();
  }

  getSnapshot(filterParams: Record<string, unknown>): Promise<BoardPayload> {
    return apiJson<BoardPayload>(`/api/board${toQueryString(filterParams)}`);
  }

  listArchivedTasks(params: { search?: string; limit: number; offset: number }): Promise<ArchivedTasksPage> {
    return apiJson<ArchivedTasksPage>(`/api/tasks/archived${toQueryString(params)}`);
  }

  getTask(taskId: number): Promise<TaskDetailPayload> {
    return apiJson<TaskDetailPayload>(`/api/tasks/${taskId}`);
  }

  createTask(payload: Record<string, unknown>): Promise<{ id: number }> {
    return apiJson<{ id: number }>('/api/tasks', { method: 'POST', body: JSON.stringify(payload) });
  }

  updateTask(taskId: number, payload: Record<string, unknown>): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}`, { method: 'PUT', body: JSON.stringify(payload) });
  }

  batchUpdateTasks(payload: BatchUpdateTasksPayload): Promise<BatchUpdateTasksResult> {
    return apiJson<BatchUpdateTasksResult>('/api/tasks/batch-update', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  attachSession(payload: Record<string, unknown>): Promise<{ id: number }> {
    return apiJson<{ id: number }>('/api/tasks/attach-session', { method: 'POST', body: JSON.stringify(payload) });
  }

  publishTask(taskId: number): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}/publish`, { method: 'POST' });
  }

  switchToNewSession(taskId: number): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}/switch-new-session`, { method: 'POST' });
  }

  approvePlan(
    taskId: number,
    launchNewSession: boolean,
    options?: { expectedRevision?: number; expectedPlanSha256?: string }
  ): Promise<unknown> {
    const body: Record<string, unknown> = { launchNewSession };
    if (options?.expectedRevision !== undefined) body.expectedRevision = options.expectedRevision;
    if (options?.expectedPlanSha256) body.expectedPlanSha256 = options.expectedPlanSha256;
    return apiJson(`/api/tasks/${taskId}/approve-plan`, {
      method: 'POST',
      body: JSON.stringify(body)
    });
  }

  getTaskGovernance(taskId: number): Promise<TaskGovernanceDetailPayload> {
    return apiJson<TaskGovernanceDetailPayload>(`/api/tasks/${taskId}/governance`);
  }

  approveExpandScope(
    taskId: number,
    payload: { pendingRevisionId?: number; paths?: string[]; reason?: string; approvalText?: string; allowExcludedOverride?: boolean; expectedRevision?: number }
  ): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}/governance/expand-scope`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  listCheckpoints(taskId: number): Promise<{ taskId: number; checkpoints: VcsCheckpointInfo[] }> {
    return apiJson<{ taskId: number; checkpoints: VcsCheckpointInfo[] }>(`/api/tasks/${taskId}/checkpoints`);
  }

  saveCheckpoint(taskId: number, label?: string): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}/checkpoints`, {
      method: 'POST',
      body: JSON.stringify(label ? { label } : {})
    });
  }

  rollbackCheckpoint(taskId: number, checkpointId: string, force = false): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}/checkpoints/rollback`, {
      method: 'POST',
      body: JSON.stringify({ checkpointId, ...(force ? { force: true } : {}) })
    });
  }

  submitForMerge(
    taskId: number,
    summary: string,
    acknowledgeMessages = false,
    options?: SubmitForMergeOptions
  ): Promise<Record<string, unknown>> {
    return apiJson<Record<string, unknown>>(`/api/tasks/${taskId}/submit-merge`, {
      method: 'POST',
      body: JSON.stringify({
        completionSummary: summary,
        acknowledgeMessages,
        ...(options?.skipTestCheck !== undefined ? { skipTestCheck: options.skipTestCheck } : {}),
        ...(options?.selfReviewSummary !== undefined ? { selfReviewSummary: options.selfReviewSummary } : {}),
        ...(options?.reviewFindings !== undefined ? { reviewFindings: options.reviewFindings } : {}),
        ...(options?.walkthroughDocPath !== undefined ? { walkthroughDocPath: options.walkthroughDocPath } : {}),
        ...(options?.walkthroughContent !== undefined ? { walkthroughContent: options.walkthroughContent } : {}),
        ...(options?.unresolved !== undefined ? { unresolved: options.unresolved } : {})
      })
    });
  }

  completeTask(taskId: number, summary: string, commitHash?: string): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}/complete`, {
      method: 'POST',
      body: JSON.stringify({
        completionSummary: summary,
        commitHash: commitHash?.trim() || undefined
      })
    });
  }

  launchAssistSession(taskId: number, payload?: LaunchAssistSessionPayload): Promise<LaunchAssistSessionResult> {
    return apiJson<LaunchAssistSessionResult>(`/api/tasks/${taskId}/launch-assist-session`, {
      method: 'POST',
      body: JSON.stringify({
        instruction: payload?.instruction?.trim() || undefined,
        adapterName: payload?.adapterName?.trim() || undefined,
        model: payload?.model?.trim() || undefined
      })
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
    return apiJson(`/api/tasks/${taskId}/governance/parent-audit`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  retryTask(taskId: number, retryMode?: WorkflowRetryMode): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}/retry`, {
      method: 'POST',
      body: JSON.stringify(retryMode ? { retryMode } : {})
    });
  }

  reopenTask(
    taskId: number,
    payload: { reason: string; resumePreviousSession?: boolean; fromTaskId?: number; expectedRevision?: number }
  ): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}/reopen`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  startTaskNow(taskId: number): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}/start-now`, { method: 'POST' });
  }

  requeueTask(taskId: number, reason?: string): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}/requeue`, {
      method: 'POST',
      body: JSON.stringify({ reason })
    });
  }

  archiveTask(taskId: number, archived: boolean, includeSubtasks = false): Promise<TaskArchiveResult> {
    return apiJson<TaskArchiveResult>(`/api/tasks/${taskId}/archive`, {
      method: 'POST',
      body: JSON.stringify({ archived, includeSubtasks })
    });
  }

  archiveTasksBatch(taskIds: number[], archived: boolean): Promise<TaskArchiveResult> {
    return apiJson<TaskArchiveResult>('/api/tasks/archive-batch', {
      method: 'POST',
      body: JSON.stringify({ taskIds, archived })
    });
  }

  cancelTask(taskId: number, cascadePolicy: string, cleanupWorktree: boolean, reason?: string): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}/cancel`, {
      method: 'POST',
      body: JSON.stringify({ cascadePolicy, cleanupWorktree, ...(reason ? { reason } : {}) })
    });
  }

  listWorkflows(params: { layer?: string; kind?: string; includeShadowed?: boolean } = {}): Promise<WorkflowListPayload> {
    return apiJson<WorkflowListPayload>(`/api/workflows${toQueryString(params)}`);
  }

  getWorkflow(workflowId: string): Promise<WorkflowItemPayload> {
    return apiJson<WorkflowItemPayload>(`/api/workflows/item${toQueryString({ ref: workflowId })}`);
  }

  parseWorkflow(params: { yamlContent?: string; workflowId?: string; layer?: string; scope?: string }): Promise<WorkflowParsePayload> {
    return apiJson<WorkflowParsePayload>('/api/workflows/parse', {
      method: 'POST',
      body: JSON.stringify(params)
    });
  }

  serializeWorkflow(params: { definition: WorkflowDefinition; workflowId?: string; layer?: string; scope?: string }): Promise<WorkflowSerializePayload> {
    return apiJson<WorkflowSerializePayload>('/api/workflows/serialize', {
      method: 'POST',
      body: JSON.stringify(params)
    });
  }

  validateWorkflow(input: string | { workflowId?: string; yamlContent?: string; layer?: string; scope?: string }): Promise<WorkflowValidatePayload> {
    const body = typeof input === 'string' ? { workflowId: input } : input;
    return apiJson<WorkflowValidatePayload>('/api/workflows/validate', {
      method: 'POST',
      body: JSON.stringify(body)
    });
  }

  previewWorkflowGraph(params: { workflowId?: string; yamlContent?: string; layer?: string; scope?: string }): Promise<WorkflowPreviewGraphPayload> {
    return apiJson<WorkflowPreviewGraphPayload>('/api/workflows/preview-graph', {
      method: 'POST',
      body: JSON.stringify(params)
    });
  }

  saveWorkflow(payload: { workflowId: string; yamlContent: string; scope?: 'global' | 'repo'; trustCommandVerify?: boolean; expectedSourceSha256?: string }): Promise<WorkflowSavePayload> {
    return apiJson<WorkflowSavePayload>('/api/workflows/save', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  deleteWorkflow(workflowId: string, layer?: 'global' | 'repo'): Promise<WorkflowDeletePayload> {
    return apiJson<WorkflowDeletePayload>(`/api/workflows/item${toQueryString({ ref: workflowId, layer })}`, {
      method: 'DELETE'
    });
  }

  listSkills(params: { layer?: string; includeShadowed?: boolean; tag?: string } = {}): Promise<WorkflowSkillListPayload> {
    return apiJson<WorkflowSkillListPayload>(`/api/skills${toQueryString(params)}`);
  }

  getWorkflowSchema(): Promise<WorkflowSchemaDescription> {
    return apiJson<WorkflowSchemaDescription>('/api/workflows/schema');
  }

  getWorkflowAnalytics(params: WorkflowAnalyticsQueryParams = {}): Promise<WorkflowAnalyticsPayload> {
    return apiJson<WorkflowAnalyticsPayload>(`/api/workflows/analytics${toQueryString({
      workflowId: params.workflowId,
      runId: params.runId,
      includeRounds: params.includeRounds !== undefined ? String(params.includeRounds) : undefined,
      limit: params.limit,
      carrier: params.carrier
    })}`);
  }

  listBricks(params: { layer?: string; tag?: string; phase?: string; capability?: string; carrier?: string; includeShadowed?: boolean; includeDisabled?: boolean } = {}): Promise<WorkflowBrickListPayload> {
    return apiJson<WorkflowBrickListPayload>(`/api/workflows/bricks${toQueryString(params)}`);
  }

  getBrick(brickRef: string): Promise<WorkflowBrickDetailPayload> {
    return apiJson<WorkflowBrickDetailPayload>(`/api/workflows/bricks/item${toQueryString({ ref: brickRef })}`);
  }

  listDrafts(params: { assetKind?: string; status?: string; sourceTaskId?: number; sourceRunId?: string; limit?: number; offset?: number } = {}): Promise<WorkflowDraftListPayload> {
    return apiJson<WorkflowDraftListPayload>(`/api/workflows/drafts${toQueryString(params)}`);
  }

  getDraft(draftId: string): Promise<WorkflowDraftDetailPayload> {
    return apiJson<WorkflowDraftDetailPayload>(`/api/workflows/drafts/${encodeURIComponent(draftId)}`);
  }

  approveDraftForTrial(draftId: string, payload: { expectedContentSha256: string; approvedBy?: string }): Promise<WorkflowDraftActionResult> {
    return apiJson<WorkflowDraftActionResult>(`/api/workflows/drafts/${encodeURIComponent(draftId)}/approve-trial`, {
      method: 'POST',
      body: JSON.stringify({
        expectedContentSha256: payload.expectedContentSha256,
        approvedBy: payload.approvedBy ?? 'user',
        approvalSource: 'user:http_api'
      })
    });
  }

  promoteDraft(draftId: string, payload: { expectedContentSha256: string; targetLayer?: 'repo' | 'global'; approvedBy?: string }): Promise<WorkflowDraftActionResult> {
    return apiJson<WorkflowDraftActionResult>(`/api/workflows/drafts/${encodeURIComponent(draftId)}/promote`, {
      method: 'POST',
      body: JSON.stringify({
        expectedContentSha256: payload.expectedContentSha256,
        targetLayer: payload.targetLayer ?? 'repo',
        approvedBy: payload.approvedBy ?? 'user',
        approvalSource: 'user:http_api'
      })
    });
  }

  rejectDraft(draftId: string, payload?: { rejectedBy?: string }): Promise<WorkflowDraftActionResult> {
    return apiJson<WorkflowDraftActionResult>(`/api/workflows/drafts/${encodeURIComponent(draftId)}/reject`, {
      method: 'POST',
      body: JSON.stringify({
        rejectedBy: payload?.rejectedBy ?? 'user',
        approvalSource: 'user:http_api'
      })
    });
  }

  listDelegations(params: { status?: string; activeOnly?: boolean; rootRunId?: string; limit?: number; offset?: number } = {}): Promise<DelegatedRunListPayload> {
    return apiJson<DelegatedRunListPayload>(`/api/workflows/delegations${toQueryString(params)}`);
  }

  getDelegation(runId: string): Promise<DelegatedRunDetailPayload> {
    return apiJson<DelegatedRunDetailPayload>(`/api/workflows/delegations/${encodeURIComponent(runId)}`);
  }

  cancelDelegation(runId: string, reason?: string): Promise<DelegatedCancelResult> {
    return apiJson<DelegatedCancelResult>(`/api/workflows/delegations/${encodeURIComponent(runId)}/cancel`, {
      method: 'POST',
      body: JSON.stringify(reason ? { reason } : {})
    });
  }

  listWorkflowRuns(params: { carrier?: 'session_local' | 'task_bound' | 'delegated'; activeOnly?: boolean; limit?: number } = {}): Promise<WorkflowRunListPayload> {
    return apiJson<WorkflowRunListPayload>(`/api/workflows/runs${toQueryString({
      carrier: params.carrier ?? 'session_local',
      activeOnly: params.activeOnly,
      limit: params.limit
    })}`);
  }

  startSessionLocalWorkflow(payload: { workflowId: string; inputs?: Record<string, string>; sessionId?: string; adapterName?: string; model?: string }): Promise<{ succeeded: boolean; run?: import('./types').WorkflowRunSummary; currentPrompt?: import('./types').WorkflowCurrentPromptPayload | null }> {
    return apiJson('/api/workflows/runs', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  cancelSessionLocalWorkflow(runId: string, reason?: string): Promise<unknown> {
    return apiJson(`/api/workflows/runs/${encodeURIComponent(runId)}/cancel`, {
      method: 'POST',
      body: JSON.stringify(reason ? { reason } : {})
    });
  }

  getWorkflowRun(runId: string): Promise<WorkflowRunDetailPayload> {
    return apiJson<WorkflowRunDetailPayload>(`/api/workflows/runs/${encodeURIComponent(runId)}`);
  }

  getWorkflowApproval(runId: string): Promise<WorkflowPendingApprovalPayload> {
    return apiJson<WorkflowPendingApprovalPayload>(`/api/workflows/runs/${encodeURIComponent(runId)}/approval`);
  }

  resolveWorkflowApproval(
    runId: string,
    payload: { approved: boolean; approvalNonce: string; note?: string; approvedScopes?: string[]; expectedTaskRevision?: number }
  ): Promise<unknown> {
    return apiJson(`/api/workflows/runs/${encodeURIComponent(runId)}/approval`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  resolveWorkflowEscalation(
    runId: string,
    payload: { decision: 'approve' | 'remediate'; note?: string; autoApprovePreDeliveryApproval?: boolean; expectedTaskRevision?: number }
  ): Promise<unknown> {
    return apiJson(`/api/workflows/runs/${encodeURIComponent(runId)}/resolve-escalation`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  forceWake(taskId: number, reason?: string): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}/force-wake`, {
      method: 'POST',
      body: JSON.stringify({ reason })
    });
  }

  getTimeline(filterParams: Record<string, unknown>): Promise<TimelineReport> {
    return apiJson<TimelineReport>(`/api/analytics/timeline${toQueryString(filterParams)}`);
  }

  getLedgerAnalytics(filterParams: Record<string, unknown> = {}): Promise<TaskLedgerSummaryReport | null> {
    return apiJson<TaskLedgerSummaryReport>(`/api/analytics/ledger${toQueryString(filterParams)}`);
  }

  inspectCommits(taskId: number): Promise<TaskCommitInspection> {
    return apiJson<TaskCommitInspection>(`/api/tasks/${taskId}/commits`);
  }

  sendMessage(taskId: number, content: string, kind: string, attachmentIds?: string[]): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}/messages`, {
      method: 'POST',
      body: JSON.stringify({
        senderRole: 'User',
        kind,
        content,
        attachmentIds: attachmentIds && attachmentIds.length > 0 ? attachmentIds : []
      })
    });
  }

  ackMessages(taskId: number): Promise<unknown> {
    return apiJson(`/api/tasks/${taskId}/messages/ack`, { method: 'POST', body: '{}' });
  }

  listSteeringNotes(taskId: number, pendingOnly = false): Promise<TaskSteeringListPayload> {
    const qs = pendingOnly ? '?pendingOnly=true' : '';
    return apiJson<TaskSteeringListPayload>(`/api/tasks/${taskId}/steering${qs}`);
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
    return apiJson<SteerTaskResult>(`/api/tasks/${taskId}/steer`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  async uploadAttachment(file: File, options?: { taskId?: number; caption?: string; relativePath?: string; overwrite?: boolean }): Promise<TaskAttachment> {
    const formData = new FormData();
    formData.append('file', file, file.name || 'attachment');
    if (options?.taskId !== undefined) {
      formData.append('taskId', String(options.taskId));
    }
    if (options?.caption) {
      formData.append('caption', options.caption);
    }
    if (options?.relativePath) {
      formData.append('relativePath', options.relativePath);
    }
    if (options?.overwrite) {
      formData.append('overwrite', 'true');
    }

    const response = await fetch('/api/attachments', {
      method: 'POST',
      body: formData
    });
    const text = await response.text();
    let data: Record<string, unknown> = {};
    if (text) {
      try {
        data = JSON.parse(text) as Record<string, unknown>;
      } catch {
        if (!response.ok) {
          throw new Error(`上传附件失败（HTTP ${response.status}）`);
        }
        throw new Error('上传附件返回了非 JSON 响应');
      }
    }
    if (!response.ok) {
      throw new Error((typeof data.error === 'string' && data.error) || `上传附件失败（HTTP ${response.status}）`);
    }
    return data as unknown as TaskAttachment;
  }

  deleteAttachment(attachmentId: string): Promise<unknown> {
    return apiJson(`/api/attachments/${encodeURIComponent(attachmentId)}`, { method: 'DELETE' });
  }

  getCachedAttachmentPreviewUrl(attachment: TaskAttachment): string | null {
    return attachment.downloadUrl || `/api/attachments/${encodeURIComponent(attachment.id)}`;
  }

  async getAttachmentPreviewUrl(attachment: TaskAttachment): Promise<string> {
    return this.getCachedAttachmentPreviewUrl(attachment) || `/api/attachments/${encodeURIComponent(attachment.id)}`;
  }

  async downloadAttachment(attachment: TaskAttachment): Promise<void> {
    const baseUrl = attachment.downloadUrl || `/api/attachments/${encodeURIComponent(attachment.id)}`;
    const link = document.createElement('a');
    link.href = `${baseUrl}?download=1`;
    link.download = attachment.fileName || 'attachment';
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  private encodeTaskFileUrl(taskId: number, relativePath: string): string {
    const encoded = relativePath.replace(/\\/g, '/').split('/').map(s => encodeURIComponent(s)).join('/');
    return `/api/tasks/${taskId}/files/${encoded}`;
  }

  listTaskFiles(taskId: number): Promise<{ taskId: number; storageDirPath?: string; files: TaskStorageFileInfo[] }> {
    return apiJson(`/api/tasks/${taskId}/files`);
  }

  openTaskStorageFolder(taskId: number): Promise<OpenTaskFolderResult> {
    return apiJson<OpenTaskFolderResult>(`/api/tasks/${taskId}/files/open-folder`, { method: 'POST' });
  }

  readTaskTextFile(taskId: number, relativePath: string): Promise<{ file: TaskStorageFileInfo; content: string; totalLines: number }> {
    return apiJson(`${this.encodeTaskFileUrl(taskId, relativePath)}?asText=true`);
  }

  writeTaskTextFile(
    taskId: number,
    relativePath: string,
    payload: { content: string; caption?: string; markAsPlan?: boolean; markAsWalkthrough?: boolean }
  ): Promise<{ file: TaskStorageFileInfo }> {
    return apiJson(this.encodeTaskFileUrl(taskId, relativePath), {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  }

  deleteTaskFile(taskId: number, relativePath: string): Promise<unknown> {
    return apiJson(this.encodeTaskFileUrl(taskId, relativePath), { method: 'DELETE' });
  }

  async getTaskFileUrl(taskId: number, relativePath: string): Promise<string> {
    return this.encodeTaskFileUrl(taskId, relativePath);
  }

  async downloadTaskFile(taskId: number, relativePath: string, fileName?: string): Promise<void> {
    const baseUrl = this.encodeTaskFileUrl(taskId, relativePath);
    const link = document.createElement('a');
    link.href = `${baseUrl}?download=1`;
    link.download = fileName || relativePath.split('/').pop() || 'file';
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  queryLogs(params: { level?: string; category?: string; search?: string; taskId?: number; limit?: number; afterId?: number } = {}): Promise<BoardLogsQueryResult> {
    return apiJson<BoardLogsQueryResult>(`/api/logs${toQueryString(params)}`);
  }

  listLogFiles(kind: 'all' | 'server' | 'test' = 'all'): Promise<BoardLogFilesResult> {
    return apiJson<BoardLogFilesResult>(`/api/logs/files${toQueryString({ kind })}`);
  }

  readLogFileTail(kind: 'server' | 'test', file: string, tailLines = 400): Promise<BoardLogFileContentResult> {
    return apiJson<BoardLogFileContentResult>(`/api/logs/files/content${toQueryString({ kind, file, tailLines })}`);
  }

  createTag(payload: Record<string, unknown>): Promise<TagItem> {
    return apiJson<TagItem>('/api/tags', { method: 'POST', body: JSON.stringify(payload) });
  }

  updateTag(tagId: number, payload: Record<string, unknown>): Promise<TagItem> {
    return apiJson<TagItem>(`/api/tags/${tagId}`, { method: 'PUT', body: JSON.stringify(payload) });
  }

  deleteTag(tagId: number, policy: string): Promise<unknown> {
    return apiJson(`/api/tags/${tagId}?policy=${encodeURIComponent(policy)}`, { method: 'DELETE' });
  }

  seedDefaultTags(): Promise<{ createdCount: number; created: TagItem[]; tags: TagItem[] }> {
    return apiJson<{ createdCount: number; created: TagItem[]; tags: TagItem[] }>('/api/tags/seed-defaults', { method: 'POST' });
  }

  saveModel(adapterName: string, modelId: string, displayName: string, description: string): Promise<AdapterModelOption> {
    return apiJson<AdapterModelOption>('/api/models', {
      method: 'POST',
      body: JSON.stringify({ adapterName, modelId, displayName, description })
    });
  }

  deleteModel(adapterName: string, modelId: string): Promise<unknown> {
    return apiJson(`/api/models/${encodeURIComponent(adapterName)}/${encodeURIComponent(modelId)}`, { method: 'DELETE' });
  }

  updateRuntime(
    dispatchPaused?: boolean,
    maxConcurrency?: number,
    maxConcurrentTestRuns?: number,
    testMaxCpuCores?: number,
    clearMergeLock?: boolean,
    queuesPaused?: boolean
  ): Promise<unknown> {
    return apiJson('/api/runtime', {
      method: 'PUT',
      body: JSON.stringify({ dispatchPaused, maxConcurrency, maxConcurrentTestRuns, testMaxCpuCores, clearMergeLock, queuesPaused })
    });
  }

  async listOrphanWorktrees(): Promise<OrphanWorktreeInfo[]> {
    const res = await apiJson<OrphanWorktreeInfo[]>('/api/maintenance/worktrees');
    return Array.isArray(res) ? res : [];
  }

  cleanupOrphanWorktrees(paths: string[], deleteBranches: boolean): Promise<{ cleaned: number }> {
    return apiJson<{ cleaned: number }>('/api/maintenance/worktrees/cleanup', {
      method: 'POST',
      body: JSON.stringify({ worktreePaths: paths, deleteBranches })
    });
  }

  fastForwardMain(cleanUntracked: boolean): Promise<FastForwardMainResult> {
    return apiJson<FastForwardMainResult>('/api/maintenance/fast-forward-main', {
      method: 'POST',
      body: JSON.stringify({ cleanUntracked })
    });
  }

  getPerformancePlans(): Promise<PerformancePlanSnapshot> {
    return apiJson<PerformancePlanSnapshot>('/api/performance-plans');
  }

  setPerformancePlanEnabled(enabled: boolean): Promise<PerformancePlanSnapshot> {
    return apiJson<PerformancePlanSnapshot>('/api/performance-plans/enabled', {
      method: 'PUT',
      body: JSON.stringify({ enabled })
    });
  }

  savePerformancePreset(preset: Partial<PerformancePreset>): Promise<{ preset: PerformancePreset; snapshot: PerformancePlanSnapshot }> {
    return apiJson('/api/performance-plans/presets', {
      method: 'POST',
      body: JSON.stringify(preset)
    });
  }

  deletePerformancePreset(presetId: string): Promise<PerformancePlanSnapshot> {
    return apiJson<PerformancePlanSnapshot>(`/api/performance-plans/presets/${encodeURIComponent(presetId)}`, {
      method: 'DELETE'
    });
  }

  applyPerformancePreset(presetId: string, notify = false): Promise<{ record: PerformancePlanEventRecord; snapshot: PerformancePlanSnapshot }> {
    return apiJson(`/api/performance-plans/presets/${encodeURIComponent(presetId)}/apply`, {
      method: 'POST',
      body: JSON.stringify({ notify })
    });
  }

  savePerformanceRule(rule: Partial<PerformanceScheduleRule>): Promise<{ rule: PerformanceScheduleRule; snapshot: PerformancePlanSnapshot }> {
    return apiJson('/api/performance-plans/rules', {
      method: 'POST',
      body: JSON.stringify(rule)
    });
  }

  deletePerformanceRule(ruleId: string): Promise<PerformancePlanSnapshot> {
    return apiJson<PerformancePlanSnapshot>(`/api/performance-plans/rules/${encodeURIComponent(ruleId)}`, {
      method: 'DELETE'
    });
  }

  togglePerformanceRule(ruleId: string, enabled: boolean): Promise<{ rule: PerformanceScheduleRule; snapshot: PerformancePlanSnapshot }> {
    return apiJson(`/api/performance-plans/rules/${encodeURIComponent(ruleId)}/toggle`, {
      method: 'POST',
      body: JSON.stringify({ enabled })
    });
  }

  applyPerformanceTemplate(replaceExisting = false): Promise<PerformancePlanSnapshot> {
    return apiJson<PerformancePlanSnapshot>('/api/performance-plans/apply-template', {
      method: 'POST',
      body: JSON.stringify({ replaceExisting })
    });
  }

  createSchedule(payload: Record<string, unknown>): Promise<ScheduledTaskItem> {
    return apiJson<ScheduledTaskItem>('/api/schedules', { method: 'POST', body: JSON.stringify(payload) });
  }

  updateSchedule(scheduleId: number, payload: Record<string, unknown>): Promise<ScheduledTaskItem> {
    return apiJson<ScheduledTaskItem>(`/api/schedules/${scheduleId}`, { method: 'PUT', body: JSON.stringify(payload) });
  }

  deleteSchedule(scheduleId: number): Promise<unknown> {
    return apiJson(`/api/schedules/${scheduleId}`, { method: 'DELETE' });
  }

  toggleSchedule(scheduleId: number, enabled: boolean): Promise<ScheduledTaskItem> {
    return apiJson<ScheduledTaskItem>(`/api/schedules/${scheduleId}/toggle`, {
      method: 'POST',
      body: JSON.stringify({ enabled })
    });
  }

  triggerScheduleNow(scheduleId: number): Promise<ScheduleTriggerResult> {
    return apiJson<ScheduleTriggerResult>(`/api/schedules/${scheduleId}/trigger`, { method: 'POST' });
  }

  clearScheduleWarning(scheduleId: number): Promise<ScheduledTaskItem> {
    return apiJson<ScheduledTaskItem>(`/api/schedules/${scheduleId}/clear-warning`, { method: 'POST' });
  }

  probeAntigravity(): Promise<AntigravityProbeResult> {
    return apiJson<AntigravityProbeResult>('/api/adapters/antigravity/probe', { method: 'POST' });
  }

  connectAntigravity(payload: { lsAddress: string; csrfToken: string; projectId?: string }): Promise<AntigravityProbeResult> {
    return apiJson<AntigravityProbeResult>('/api/adapters/antigravity/connect', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  probeAdapter(adapterName: string): Promise<HarnessProbeResult> {
    return apiJson<HarnessProbeResult>(`/api/adapters/${encodeURIComponent(adapterName)}/probe`, { method: 'POST' });
  }

  refreshAdapterModels(adapterName: string): Promise<AdapterModelsRefreshResult> {
    return apiJson<AdapterModelsRefreshResult>(`/api/adapters/${encodeURIComponent(adapterName)}/models/refresh`, {
      method: 'POST'
    });
  }

  listRepositories(): Promise<RepositoriesListResponse> {
    return apiJson<RepositoriesListResponse>('/api/repos');
  }

  addOrCreateRepository(payload: AddOrCreateRepositoryPayload): Promise<RepositoriesListResponse & { repository: BoardRepositorySummary }> {
    return apiJson<RepositoriesListResponse & { repository: BoardRepositorySummary }>('/api/repos', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  updateRepositorySettings(
    repoId: string,
    payload: UpdateRepositorySettingsPayload
  ): Promise<RepositoriesListResponse & { repository: BoardRepositorySummary }> {
    return apiJson<RepositoriesListResponse & { repository: BoardRepositorySummary }>(`/api/repos/${encodeURIComponent(repoId)}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  }

  switchRepository(repoId: string): Promise<RepositoriesListResponse & { repository: BoardRepositorySummary }> {
    return apiJson<RepositoriesListResponse & { repository: BoardRepositorySummary }>(`/api/repos/${encodeURIComponent(repoId)}/activate`, {
      method: 'POST'
    });
  }

  removeRepository(repoId: string, force = false): Promise<RepositoriesListResponse & { removed: boolean }> {
    return apiJson<RepositoriesListResponse & { removed: boolean }>(
      `/api/repos/${encodeURIComponent(repoId)}${force ? '?force=true' : ''}`,
      { method: 'DELETE' }
    );
  }

  updateUserConfig(payload: UpdateUserConfigPayload): Promise<UserBoardConfigPayload> {
    return apiJson<UserBoardConfigPayload>('/api/user-config', {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  }

  browseFileSystem(params?: { path?: string; mode?: 'directory' | 'all'; includeHidden?: boolean }): Promise<FileSystemBrowseResult> {
    return apiJson<FileSystemBrowseResult>(`/api/fs/browse${toQueryString({
      path: params?.path,
      mode: params?.mode,
      includeHidden: params?.includeHidden ? 'true' : undefined
    })}`);
  }

  createDirectory(parentPath: string, folderName: string): Promise<{ fullPath: string; name: string }> {
    return apiJson<{ fullPath: string; name: string }>('/api/fs/mkdir', {
      method: 'POST',
      body: JSON.stringify({ parentPath, folderName })
    });
  }

  getUpdateStatus(): Promise<UpdateStatusPayload> {
    return apiJson<UpdateStatusPayload>('/api/update/status');
  }

  checkForUpdates(): Promise<UpdateStatusPayload> {
    return apiJson<UpdateStatusPayload>('/api/update/check', {
      method: 'POST',
      body: '{}'
    });
  }

  applyUpdate(forceDuringMerge = false): Promise<UpdateStatusPayload> {
    return apiJson<UpdateStatusPayload>('/api/update/apply', {
      method: 'POST',
      body: JSON.stringify({ forceDuringMerge })
    });
  }

  cancelUpdate(): Promise<UpdateStatusPayload> {
    return apiJson<UpdateStatusPayload>('/api/update/cancel', {
      method: 'POST',
      body: '{}'
    });
  }

  dismissUpdateResult(): Promise<UpdateStatusPayload> {
    return apiJson<UpdateStatusPayload>('/api/update/dismiss-result', {
      method: 'POST',
      body: '{}'
    });
  }

  getSystemStatus(): Promise<SystemStatusPayload> {
    return apiJson<SystemStatusPayload>('/api/system/status');
  }

  restartSystem(): Promise<SystemControlResult> {
    return apiJson<SystemControlResult>('/api/system/restart', {
      method: 'POST',
      body: '{}'
    });
  }

  shutdownSystem(): Promise<SystemControlResult> {
    return apiJson<SystemControlResult>('/api/system/stop', {
      method: 'POST',
      body: '{}'
    });
  }

  getHibernateStatus(options?: { scope?: 'all' | 'current'; repoId?: string }): Promise<HibernateStatusSnapshot> {
    return apiJson<HibernateStatusSnapshot>(`/api/system/hibernate-status${toQueryString({
      scope: options?.scope || 'all',
      repoId: options?.repoId
    })}`);
  }

  hibernateAll(options?: HibernateActionOptions): Promise<HibernateOperationReport> {
    return apiJson<HibernateOperationReport>('/api/system/hibernate', {
      method: 'POST',
      body: JSON.stringify({
        scope: options?.scope || 'all',
        repoId: options?.repoId,
        reason: options?.reason,
        triggeredBy: 'web_ui',
        drainMergeTimeoutSeconds: options?.drainMergeTimeoutSeconds
      })
    });
  }

  resumeAll(options?: HibernateActionOptions): Promise<ResumeOperationReport> {
    return apiJson<ResumeOperationReport>('/api/system/resume', {
      method: 'POST',
      body: JSON.stringify({
        scope: options?.scope || 'all',
        repoId: options?.repoId,
        reason: options?.reason,
        triggeredBy: 'web_ui'
      })
    });
  }

  getTestProfiler(top = 15, recentRuns = 15): Promise<TestProfilerRadarReport> {
    return apiJson<TestProfilerRadarReport>(`/api/tests/profiler${toQueryString({ top, recentRuns })}`);
  }

  previewSmartTest(params?: { preset?: string; changedPaths?: string[]; forceFull?: boolean }): Promise<SmartTestPreviewResult> {
    return apiJson<SmartTestPreviewResult>(`/api/tests/smart-config/preview${toQueryString({
      preset: params?.preset,
      changedPaths: params?.changedPaths,
      forceFull: params?.forceFull ? 'true' : undefined
    })}`);
  }

  generateSmartTest(params?: { preset?: string; writeFile?: boolean; outputPath?: string }): Promise<SmartTestAutoDraftResult> {
    return apiJson<SmartTestAutoDraftResult>('/api/tests/smart-config/generate', {
      method: 'POST',
      body: JSON.stringify(params || {})
    });
  }

  listExtensions(includeShadowed = false): Promise<ExtensionListPayload> {
    return apiJson<ExtensionListPayload>(`/api/extensions${toQueryString({
      includeShadowed: includeShadowed ? 'true' : undefined
    })}`);
  }

  describeExtension(extensionRef: string): Promise<ExtensionSummary> {
    return apiJson<ExtensionSummary>(`/api/extensions/${encodeURIComponent(extensionRef)}`);
  }

  planExtension(payload: { extensionRef: string; command: string; input?: Record<string, unknown>; taskId?: number; ifRevision?: number }): Promise<ExtensionPlanRecord> {
    return apiJson<ExtensionPlanRecord>('/api/extensions/plan', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  runExtension(payload: { planId: string; key: string }): Promise<ExtensionJobRecord> {
    return apiJson<ExtensionJobRecord>('/api/extensions/run', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  verifyExtension(payload: { jobId?: string; key?: string }): Promise<ExtensionVerifyResult> {
    return apiJson<ExtensionVerifyResult>('/api/extensions/verify', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  listExtensionJobs(params?: { extensionRef?: string; taskId?: number; limit?: number }): Promise<ExtensionJobListPayload> {
    return apiJson<ExtensionJobListPayload>(`/api/extensions/jobs${toQueryString({
      extensionRef: params?.extensionRef,
      taskId: params?.taskId,
      limit: params?.limit
    })}`);
  }
}
