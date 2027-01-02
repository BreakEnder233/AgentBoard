export interface TagItem {
  id: number;
  name: string;
  parentId?: number | null;
  color: string;
  description: string;
  defaultModel?: string | null;
  defaultVerifyPreset?: string | null;
  defaultRequireWalkthrough?: boolean | null;
  defaultWorkflowId?: string | null;
  defaultWorkflowInputs?: Record<string, string> | null;
  promptHint?: string | null;
  sortOrder: number;
}

export interface AdapterModelOption {
  adapterName: string;
  modelId: string;
  displayName: string;
  description: string;
  source: string;
  isCustom: boolean;
  sortOrder: number;
}

export interface AdapterCapabilities {
  supportsLiveProbe: boolean;
  supportsConnectionConfig: boolean;
  supportsDynamicModelSync: boolean;
  supportsLiveSteering?: boolean;
  steeringDegradationReason?: string | null;
}

export interface AdapterStatusItem {
  name: string;
  isAvailable: boolean;
  statusSummary: string;
  displayName?: string;
  transportKind?: string;
  capabilities?: AdapterCapabilities;
}

export interface HarnessProbeResult {
  adapterName?: string;
  connected: boolean;
  statusSummary: string;
  message: string;
  syncedModelCount?: number;
}

export interface AdapterModelsRefreshResult {
  adapterName: string;
  models: AdapterModelOption[];
}

export interface AntigravityProbeResult {
  connected: boolean;
  lsAddress: string;
  projectId: string;
  statusSummary: string;
  message: string;
}

export interface TaskStageSpan {
  id: number;
  taskId: number;
  status: string;
  startedAtUtc: string;
  endedAtUtc?: string | null;
  attempt: number;
  note?: string | null;
}

export interface TaskAttachment {
  id: string;
  taskId?: number | null;
  messageId?: number | null;
  ownerKind: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  isImage: boolean;
  storagePath: string;
  relativePath?: string | null;
  sourcePath?: string | null;
  sha256?: string | null;
  caption?: string | null;
  createdAtUtc: string;
  updatedAtUtc?: string | null;
  downloadUrl: string;
  isMarkdown?: boolean;
  isText?: boolean;
}

export interface TaskStorageFileInfo {
  taskId: number;
  relativePath: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  isImage: boolean;
  isMarkdown: boolean;
  isText: boolean;
  storagePath: string;
  fileUrl: string;
  updatedAtUtc: string;
  attachmentId?: string | null;
  caption?: string | null;
  role: 'walkthrough' | 'plan' | 'markdown' | 'image' | 'text' | 'file' | string;
}

export interface BoardLogEntry {
  id: number;
  timestampUtc: string;
  level: string;
  category: string;
  eventId: number;
  message: string;
  exception?: string | null;
  taskId?: number | null;
}

export interface BoardLogFileInfo {
  kind: 'server' | 'test' | string;
  fileName: string;
  fullPath: string;
  sizeBytes: number;
  lastModifiedUtc: string;
}

export interface BoardLogsQueryResult {
  logsDirectory: string;
  testLogsDirectory: string;
  count: number;
  entries: BoardLogEntry[];
}

export interface BoardLogFilesResult {
  logsDirectory: string;
  testLogsDirectory: string;
  files: BoardLogFileInfo[];
}

export interface BoardLogFileContentResult {
  file: BoardLogFileInfo;
  content: string;
  totalLines: number;
  truncated: boolean;
}

export interface TaskMessage {
  id: number;
  taskId: number;
  fromTaskId?: number | null;
  fromSessionId?: string | null;
  senderRole: string;
  kind: string;
  content: string;
  attachments?: TaskAttachment[];
  createdAtUtc: string;
  readAtUtc?: string | null;
  ackedAtUtc?: string | null;
}

export type SteeringDeliveryMode = 'NextStepBoundary' | 'LiveIfSupported';

export interface TaskSteeringNote {
  id: number;
  taskId: number;
  workflowRunId?: string | null;
  author: string;
  content: string;
  deliveryMode: SteeringDeliveryMode;
  baseRevision: number;
  deliveryChannel: string;
  createdAtUtc: string;
  consumedAtUtc?: string | null;
  consumedByStepExecutionId?: string | null;
}

export interface TaskSteeringListPayload {
  taskId: number;
  adapterName?: string;
  supportsLiveSteering?: boolean;
  steeringDegradationReason?: string | null;
  pendingCount: number;
  totalCount: number;
  notes: TaskSteeringNote[];
}

export interface SteerTaskResult {
  note: TaskSteeringNote;
  revisionBefore: number;
  revisionAfter: number;
  liveDelivered?: boolean;
  degradedToQueue?: boolean;
  degradationReason?: string | null;
  adapterName?: string;
  supportsLiveSteering?: boolean;
  deliveryNote?: string;
}

export const EXECUTION_MODES = [
  'AutoImplement',
  'PlanOnly',
  'Workflow',
  'Manual',
  'ExternalSession'
] as const;

export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const WAIT_KINDS = [
  'None',
  'Collaboration',
  'WorkflowApproval',
  'UserPaused',
  'HumanAction'
] as const;

export type WaitKind = (typeof WAIT_KINDS)[number];

export type PrecheckOutcome = 'None' | 'Healthy' | 'Triggered' | 'Failed';

export interface ScheduledTaskItem {
  id: number;
  name: string;
  enabled: boolean;
  scheduleKind: 'Interval' | 'Cron';
  intervalMinutes: number;
  cronExpression?: string | null;
  taskTitleTemplate: string;
  taskDescription: string;
  priority: number;
  executionMode: ExecutionMode | string;
  workflowId?: string | null;
  workflowInputs?: Record<string, string> | null;
  autoMerge: boolean;
  adapterName: string;
  model: string;
  modelSource?: string | null;
  verifyPreset: string;
  reviewTimeoutSeconds?: number | null;
  tagIds: number[];
  publishImmediately: boolean;
  precheckCommand?: string | null;
  precheckTimeoutSeconds: number;
  lastPrecheckAtUtc?: string | null;
  lastPrecheckOutcome: PrecheckOutcome | string;
  lastPrecheckSummary?: string | null;
  healthySkipCount: number;
  lastTaskId?: number | null;
  lastTaskStatus?: string | null;
  lastTriggeredAtUtc?: string | null;
  nextRunAtUtc?: string | null;
  triggerCount: number;
  hasOverlapWarning: boolean;
  overlapWarningMessage?: string | null;
  overlapWarningAtUtc?: string | null;
  skippedCount: number;
  createdAtUtc: string;
  updatedAtUtc: string;
}

export interface ScheduleTriggerResult {
  schedule: ScheduledTaskItem;
  created: boolean;
  blockedByUnfinishedTask: boolean;
  createdTask?: TaskItem | null;
  createdTasks?: TaskItem[];
  blockingTaskId?: number | null;
  blockedTaskIds?: number[];
  skippedIssueKeys?: string[];
  precheckOutcome?: PrecheckOutcome | string;
  precheckSummary?: string | null;
  message: string;
}

export interface TaskItem {
  id: number;
  revision?: number;
  parentTaskId?: number | null;
  scheduledTaskId?: number | null;
  scheduledIssueKey?: string | null;
  title: string;
  description: string;
  priority: number;
  executionMode: ExecutionMode | string;
  workflowId?: string | null;
  workflowInputs?: Record<string, string> | null;
  workflowRunId?: string | null;
  dispatchMode?: string;
  baseBranchOverride?: string | null;
  status: string;
  autoMerge: boolean;
  adapterName: string;
  model: string;
  modelSource?: string | null;
  verifyPreset: string;
  reviewTimeoutSeconds?: number | null;
  sessionId?: string | null;
  sessionTitle?: string | null;
  sessionIds?: string[];
  sessionLaunchedReadOnly?: boolean;
  branchName?: string | null;
  worktreePath?: string | null;
  planSummary?: string | null;
  planDocPath?: string | null;
  currentPlanVersion?: number;
  currentPlanSha256?: string | null;
  currentScopeRevision?: number;
  requireWalkthrough?: boolean;
  walkthroughDocPath?: string | null;
  completionSummary?: string | null;
  mergedCommitHash?: string | null;
  deliveredBranchHash?: string | null;
  baselineCommitHash?: string | null;
  autoCompleteOnIdlePush?: boolean;
  lastError?: string | null;
  retryCount: number;
  lastMergeConflictBaseHash?: string | null;
  upstreamConflictRetryCount?: number;
  dependencyIds: number[];
  tagIds: number[];
  contextRefs?: string[];
  allowedScopes?: string[];
  excludedScopes?: string[];
  changedFiles?: string[];
  latestReviewVerdict?: string;
  latestReviewCandidateHash?: string | null;
  waitingSinceUtc?: string | null;
  waitTimeoutAtUtc?: string | null;
  waitingForTaskIds?: number[];
  waitMode?: string;
  waitKind?: WaitKind | string;
  waitReason?: string | null;
  createdAtUtc: string;
  updatedAtUtc: string;
  completedAtUtc?: string | null;
  isArchived?: boolean;
  archivedAtUtc?: string | null;
  reopenCount?: number;
  reopenReason?: string | null;
  reopenResumeSessionId?: string | null;
  previousMergedCommits?: string[];
}

export interface TaskArchiveResult {
  id?: number;
  task?: TaskItem;
  isArchived?: boolean;
  sessionArchived: boolean;
  archivedSessionCount?: number;
  totalSessionCount?: number;
  archivedSessionIds?: string[];
  archivedTaskCount?: number;
  archivedTaskIds?: number[];
  message: string;
}

export interface BatchUpdateTasksPayload {
  taskIds: number[];
  priority?: number;
  executionMode?: ExecutionMode | string;
  workflowId?: string;
  clearWorkflowId?: boolean;
  workflowInputs?: Record<string, string>;
  clearWorkflowInputs?: boolean;
  autoMerge?: boolean;
  requireWalkthrough?: boolean;
  adapterName?: string;
  model?: string;
  useDefaultModel?: boolean;
  verifyPreset?: string;
  reviewTimeoutSeconds?: number | null;
  clearReviewTimeoutSeconds?: boolean;
  baseBranchOverride?: string;
  clearBaseBranchOverride?: boolean;
  parentTaskId?: number;
  clearParentTaskId?: boolean;
  tagIds?: number[];
  addTagIds?: number[];
  removeTagIds?: number[];
  dependencyIds?: number[];
  addDependencyIds?: number[];
  removeDependencyIds?: number[];
  allowedScopes?: string[];
  excludedScopes?: string[];
  publishDrafts?: boolean;
}

export interface BatchUpdateTaskFailure {
  taskId: number;
  error: string;
}

export interface BatchUpdateTasksResult {
  requestedCount: number;
  updatedCount: number;
  skippedCount: number;
  updatedTaskIds: number[];
  updatedTasks: TaskItem[];
  failedTasks: BatchUpdateTaskFailure[];
  message: string;
}

export interface OpenTaskFolderResult {
  taskId: number;
  storageDirPath: string;
  opened: boolean;
  message?: string;
}

export interface SubtaskProgressSummary {
  totalCount: number;
  effectiveTotalCount: number;
  completedCount: number;
  cancelledCount: number;
  activeCount: number;
  failedCount: number;
  completionPercent: number;
}

export interface TestRunStepResult {
  command: string;
  exitCode: number;
  succeeded: boolean;
  durationMs: number;
  outputSnippet?: string;
}

export interface TestDiagnosticItem {
  code: string;
  severity: 'Info' | 'Warning' | 'Error' | string;
  title: string;
  message: string;
  suggestion?: string | null;
  stepCommand?: string | null;
}

export interface StepProfileSummary {
  stepCommand: string;
  shortLabel: string;
  wallDurationMs: number;
  cumulativeCaseDurationMs: number;
  allocatedCores: number;
  effectiveParallelism: number;
  parallelismEfficiencyRatio: number;
  totalCases: number;
  failedCases: number;
  isSerialBottleneck: boolean;
}

export interface SlowTestUnitSummary {
  suiteKey: string;
  medianDurationMs: number;
  latestDurationMs: number;
  caseCount: number;
  sharePercent: number;
  deltaVsBaselineMs?: number | null;
  sampleCount: number;
}

export interface SlowTestCaseSummary {
  suiteKey: string;
  caseName: string;
  durationMs: number;
  outcome: string;
}

export interface DurationRegressionItem {
  scope: string;
  targetKey: string;
  baselineMs: number;
  currentMs: number;
  deltaMs: number;
  deltaPercent: number;
}

export interface TestRunProfileSummary {
  runId: string;
  taskId: number;
  verifyPreset: string;
  reviewTimeoutSeconds?: number | null;
  recordedAtUtc: string;
  totalCases: number;
  passedCases: number;
  failedCases: number;
  skippedCases: number;
  wallDurationMs: number;
  cumulativeCaseDurationMs: number;
  allocatedCores: number;
  effectiveParallelism: number;
  parallelismEfficiencyRatio: number;
  stepProfiles: StepProfileSummary[];
  topSlowSuites: SlowTestUnitSummary[];
  topSlowCases: SlowTestCaseSummary[];
  regressions: DurationRegressionItem[];
  diagnostics: TestDiagnosticItem[];
}

export interface TestRunTrendPoint {
  runId: string;
  taskId: number;
  verifyPreset: string;
  reviewTimeoutSeconds?: number | null;
  wallDurationMs: number;
  cumulativeCaseDurationMs: number;
  effectiveParallelism: number;
  totalCases: number;
  failedCases: number;
  recordedAtUtc: string;
}

export interface SmartTestConfigHealthSnapshot {
  configSourcePath?: string | null;
  externalSmartTestPath?: string | null;
  hotReloaded: boolean;
  preset?: string | null;
  dynamicShardingEnabled: boolean;
  profilingEnabled: boolean;
  advisorySlowClassMs?: number;
  advisorySlowCaseMs?: number;
  status: 'Healthy' | 'Warning' | 'Error' | string;
  warnings: string[];
}

export interface TestProfilerRadarReport {
  generatedAtUtc: string;
  latestProfile?: TestRunProfileSummary | null;
  recentRuns: TestRunTrendPoint[];
  slowestSuites: SlowTestUnitSummary[];
  flakyTests: Array<{
    caseKey: string;
    suiteKey: string;
    caseName: string;
    passCount: number;
    failCount: number;
    flakyTransitions: number;
    lastOutcome: string;
    lastErrorSummary?: string | null;
    lastSeenAtUtc: string;
  }>;
  activeDiagnostics: TestDiagnosticItem[];
  configHealth?: SmartTestConfigHealthSnapshot | null;
}

export interface ProjectGraphNodeInfo {
  id: string;
  name: string;
  relativePath: string;
  directoryPrefix: string;
  isTestProject: boolean;
  references: string[];
  coveredTestIds: string[];
}

export interface SmartTestAutoDraftResult {
  detectedPreset: string;
  displayName: string;
  recommendedVerifyCommands: string[];
  recommendedSmartTest: Record<string, unknown>;
  projectGraph: ProjectGraphNodeInfo[];
  notes: string[];
  writtenFilePath?: string | null;
  configHotReloaded?: boolean;
}

export interface SmartTestPreviewResult {
  configHealth: SmartTestConfigHealthSnapshot;
  detectedPreset?: string | null;
  forceFull: boolean;
  changedPaths: string[];
  projectGraph: ProjectGraphNodeInfo[];
  previewSteps: TestRunStepPlanItem[];
  diagnostics: TestDiagnosticItem[];
}

export interface TestRunStepPlanItem {
  index: number;
  command: string;
  shortLabel: string;
  status: 'Pending' | 'Running' | 'Succeeded' | 'Failed' | 'Skipped' | string;
  actualDurationMs?: number | null;
  estimatedDurationMs?: number | null;
  exitCode?: number | null;
  parallelBatchId?: string | null;
  overrideMaxCpuCores?: number | null;
  overrideCoreStartOffset?: number | null;
}

export interface TestRunRecord {
  runId: string;
  taskId: number;
  taskTitle: string;
  kind: string;
  verifyPreset: string;
  reviewTimeoutSeconds?: number | null;
  filter?: string | null;
  status: string;
  queuePosition: number;
  totalStepCount?: number;
  completedStepCount?: number;
  currentStepIndex?: number;
  currentStepCommand?: string | null;
  currentStepStartedAtUtc?: string | null;
  estimatedTotalMs?: number | null;
  estimatedRemainingMs?: number | null;
  enqueuedAtUtc?: string;
  startedAtUtc?: string | null;
  completedAtUtc?: string | null;
  reusableForMerge?: boolean;
  summary?: string | null;
  errorMessage?: string | null;
  logFilePath?: string | null;
  steps?: TestRunStepResult[];
  plannedSteps?: TestRunStepPlanItem[];
  diagnostics?: TestDiagnosticItem[];
  profile?: TestRunProfileSummary | null;
}

export interface ActiveMergeStatus {
  taskId: number;
  taskTitle: string;
  stage: string;
  stageLabel: string;
  stageIndex: number;
  totalStages: number;
  startedAtUtc: string;
  stageStartedAtUtc: string;
  detailNote?: string | null;
  reusedVerifiedRunId?: string | null;
  verifyRunId?: string | null;
  estimatedRemainingMs?: number | null;
}

export interface MergeQueueEntrySnapshot {
  taskId: number;
  taskTitle: string;
  queuePosition: number;
  priority: number;
  enqueuedAtUtc?: string | null;
  retryCount: number;
  upstreamConflictRetryCount: number;
  blockedByMergeLock: boolean;
  likelyReusableVerification: boolean;
  estimatedWaitMs?: number | null;
}

export interface MergeQueueSnapshot {
  queuesPaused: boolean;
  mergeLockTaskId?: number | null;
  active?: ActiveMergeStatus | null;
  queued: MergeQueueEntrySnapshot[];
}

export interface ArchivedTasksPage {
  totalCount: number;
  offset: number;
  limit: number;
  tasks: TaskItem[];
}

export interface TestQueueSnapshot {
  maxConcurrentTestRuns: number;
  activeCount: number;
  queuedCount: number;
  queuesPaused?: boolean;
  running: TestRunRecord[];
  queued: TestRunRecord[];
  recentCompleted: TestRunRecord[];
  diagnostics?: TestDiagnosticItem[];
}

export type SessionActivityKind =
  | 'None'
  | 'Active'
  | 'WaitingTest'
  | 'WaitingMerge'
  | 'WaitingCollab'
  | 'WaitingDispatch'
  | 'SubagentActive'
  | 'SuspectedStale'
  | 'SessionNotFound';

export interface SessionActivityStatus {
  taskId: number;
  kind: SessionActivityKind;
  lastUpdateTimeUtc?: string | null;
  subagentCount: number;
  runningSubagentCount: number;
  detail?: string | null;
}

export type VcsKind = 'Auto' | 'Git' | 'Svn' | 'Directory';
export type WorkspaceIsolationMode = 'Auto' | 'Isolated' | 'InPlaceBackup';
export type ScopeEnforcementMode = 'Off' | 'WarnOnly' | 'EnforceWhenDeclared' | 'RequireScope';
export type ReviewPolicy = 'None' | 'Agent' | 'RequiredHuman';

export interface AddOrCreateRepositoryPayload {
  path: string;
  name?: string;
  baseBranch?: string;
  createDirectory?: boolean;
  initializeGit?: boolean;
  createInitialCommit?: boolean;
  activate?: boolean;
  requireWalkthrough?: boolean;
  requireParentAuditRound?: boolean;
  vcsKind?: VcsKind;
  workspaceIsolationMode?: WorkspaceIsolationMode;
  scopeEnforcement?: ScopeEnforcementMode;
  reviewPolicy?: ReviewPolicy;
  workflowDraftApprovalPolicy?: WorkflowDraftApprovalPolicy;
  allowAgentSelfExpandScope?: boolean;
  defaultAllowedScopes?: string[];
  defaultAdapter?: string;
  defaultModel?: string;
}

export interface UpdateRepositorySettingsPayload {
  requireWalkthrough?: boolean;
  requireParentAuditRound?: boolean;
  name?: string;
  baseBranch?: string;
  vcsKind?: VcsKind;
  workspaceIsolationMode?: WorkspaceIsolationMode;
  scopeEnforcement?: ScopeEnforcementMode;
  reviewPolicy?: ReviewPolicy;
  workflowDraftApprovalPolicy?: WorkflowDraftApprovalPolicy;
  allowAgentSelfExpandScope?: boolean;
  defaultAllowedScopes?: string[];
  defaultAdapter?: string;
  defaultModel?: string;
}

export interface BoardRepositorySummary {
  id: string;
  name: string;
  path: string;
  baseBranch: string;
  dataDirectory: string;
  worktreeRoot: string;
  exists: boolean;
  isGitRepository: boolean;
  vcsKind?: VcsKind;
  workspaceIsolationMode?: WorkspaceIsolationMode;
  effectiveIsolationMode?: WorkspaceIsolationMode;
  isolationModeReason?: string | null;
  scopeEnforcement?: ScopeEnforcementMode;
  reviewPolicy?: ReviewPolicy;
  workflowDraftApprovalPolicy?: WorkflowDraftApprovalPolicy;
  allowAgentSelfExpandScope?: boolean;
  defaultAllowedScopes?: string[];
  isLoaded: boolean;
  isActive: boolean;
  requireWalkthroughByDefault?: boolean;
  requireParentAuditRound?: boolean;
  configuredDefaultAdapter?: string | null;
  configuredDefaultModel?: string | null;
  effectiveDefaultAdapter?: string;
  effectiveDefaultModel?: string;
  loadError?: string | null;
  activeTaskCount: number;
  runningTaskCount: number;
  mergeQueuedCount: number;
  queuesPaused?: boolean;
  addedAtUtc: string;
  lastOpenedAtUtc?: string | null;
}

export type ModelTierKey = 'pro' | 'flash' | 'lite';

export interface UserModelTierConfig {
  adapterName: string;
  model: string;
}

export interface UserModelTiersConfig {
  pro: UserModelTierConfig;
  flash: UserModelTierConfig;
  lite: UserModelTierConfig;
}

export interface EffectiveModelTierSummary {
  tier: ModelTierKey;
  isConfigured: boolean;
  configuredAdapterName: string;
  configuredModel: string;
  adapterName: string;
  adapterDisplayName: string;
  model: string;
  modelDisplayName: string;
}

export interface EffectiveModelTiersPayload {
  pro: EffectiveModelTierSummary;
  flash: EffectiveModelTierSummary;
  lite: EffectiveModelTierSummary;
}

export interface UpdateUserConfigPayload {
  defaultAdapter?: string;
  defaultModel?: string;
  modelTiers?: Partial<Record<ModelTierKey, UserModelTierConfig>>;
  defaultWorktreeRoot?: string;
  serverHost?: string;
  serverPort?: number;
  updateFeedUrl?: string;
  notifyOnHumanActionReady?: boolean;
}

export interface UserBoardConfigPayload {
  userHomeDirectory: string;
  configFilePath: string;
  activeRepositoryId?: string | null;
  defaultAdapter: string;
  effectiveDefaultAdapter: string;
  defaultModel: string;
  effectiveDefaultModel: string;
  modelTiers?: UserModelTiersConfig | null;
  effectiveModelTiers?: EffectiveModelTiersPayload | null;
  defaultWorktreeRoot: string;
  serverHost: string;
  serverPort: number;
  updateFeedUrl?: string;
  effectiveUpdateFeedUrl?: string;
  notifyOnHumanActionReady?: boolean;
  syncedTaskCount?: number | null;
}

export interface LaunchAssistSessionPayload {
  instruction?: string;
  adapterName?: string;
  model?: string;
}

export interface LaunchAssistSessionResult {
  task: TaskItem;
  sessionId: string;
  sessionTitle: string;
  adapterName: string;
  model: string;
  sessionOpenHint?: string | null;
  message?: string;
}

export interface RepositoriesListResponse {
  activeRepositoryId?: string | null;
  repositories: BoardRepositorySummary[];
  userConfig?: UserBoardConfigPayload | null;
  syncedTaskCount?: number;
}

export type GuardEnforcementMode = 'Strict' | 'Advisory' | string;
export type CodeComplexityCheckMode = 'IncrementalOnly' | 'TouchedFileAll' | string;

export interface GovernanceGuardsConfigSummary {
  verifyScale?: {
    enabled: boolean;
    enforcementMode: GuardEnforcementMode;
    maxAddedTestMethods?: number;
    maxAddedTestLines?: number;
    maxTotalAddedTestFiles?: number;
    allowAgentSelfWaiver?: boolean;
  };
  codeComplexity?: {
    enabled: boolean;
    enforcementMode: GuardEnforcementMode;
    checkMode?: CodeComplexityCheckMode;
    maxCyclomaticComplexity?: number;
    maxNestingDepth?: number;
    maxConstructorParameters?: number;
    excludePositionalRecords?: boolean;
    requireExemptionReason?: boolean;
  };
}

export interface BoardPayload {
  hasActiveRepository?: boolean;
  activeRepositoryId?: string | null;
  repositories?: BoardRepositorySummary[];
  userConfig?: UserBoardConfigPayload | null;
  snapshot: {
    repositoryName: string;
    repositoryRoot: string;
    baseBranch: string;
    maxConcurrency: number;
    maxConcurrentTestRuns?: number;
    testMaxCpuCores?: number;
    totalLogicalProcessors?: number;
    queuesPaused?: boolean;
    hibernateActive?: boolean;
    userPausedTaskCount?: number;
    activeMergeTaskId?: number | null;
    mergeLockTaskId?: number | null;
    activeSlotCount: number;
    dispatchPaused: boolean;
    totalTaskCount: number;
    activeTotalTaskCount?: number;
    archivedTaskCount?: number;
    tasks: TaskItem[];
    tags: TagItem[];
    scheduledTasks: ScheduledTaskItem[];
    unreadMessageCounts: Record<string, number>;
    attachmentCounts?: Record<string, number>;
    subtaskProgressByTaskId?: Record<string, SubtaskProgressSummary>;
    staleSessionTaskIds: number[];
    sessionActivities?: Record<string, SessionActivityStatus>;
    statusEnteredAtUtcByTaskId?: Record<string, string>;
    generatedAtUtc: string;
  };
  latestActivitySeq?: number;
  boardRevision?: number;
  recentActivities?: BoardActivityEvent[];
  adapters: AdapterStatusItem[];
  modelsByAdapter: Record<string, AdapterModelOption[]>;
  connectedWaiterTaskIds?: number[];
  connectedCollabWaiterTaskIds?: number[];
  connectedMergeWaiterTaskIds?: number[];
  pendingMergeRetryTaskIds?: number[];
  workflowRunStatusByTaskId?: Record<string, string>;
  testQueue?: TestQueueSnapshot | null;
  mergeQueue?: MergeQueueSnapshot | null;
  performancePlan?: PerformancePlanSnapshot | null;
  config: {
    defaultAdapter: string;
    defaultModel: string;
    autoMergeByDefault: boolean;
    autoPush: boolean;
    requireWalkthroughByDefault?: boolean;
    requireParentAuditRound?: boolean;
    vcsKind?: VcsKind;
    workspaceIsolationMode?: WorkspaceIsolationMode;
    vcsCapabilities?: {
      effectiveIsolationMode?: WorkspaceIsolationMode;
      usesInPlaceWorkspace?: boolean;
      supportsParallelExecution?: boolean;
      supportsParallelTest?: boolean;
      isolationModeReason?: string | null;
    };
    scopeEnforcement?: ScopeEnforcementMode;
    reviewPolicy?: ReviewPolicy;
    allowAgentSelfExpandScope?: boolean;
    defaultAllowedScopes?: string[];
    defaultWaitTimeoutSeconds: number;
    maxWaitTimeoutSeconds: number;
    verifyPresets: string[];
    antigravitySyncScriptPath?: string;
    governanceGuards?: GovernanceGuardsConfigSummary | null;
  };
}

export interface ParentContextSnapshot {
  parentTaskId: number;
  parentTitle: string;
  parentStorageDirPath: string;
  sharedContextDocRelativePath?: string | null;
  sharedContextDocAbsolutePath?: string | null;
  sharedContextInlineContent?: string | null;
  sharedContextTruncated?: boolean;
  sharedContextTotalLines?: number;
  sharedContextTotalBytes?: number;
  referenceFiles?: TaskStorageFileInfo[];
}

export interface TaskGovernanceSummary {
  planVersion: number;
  planSha256?: string | null;
  scopeRevision: number;
  allowedScopeCount: number;
  excludedScopeCount: number;
  pendingExpandCount: number;
  latestReviewVerdict: string;
  latestReviewReviewer?: string | null;
  latestReviewReviewerRole?: string | null;
  latestReviewIsIndependent?: boolean;
  latestReviewReportPath?: string | null;
  latestReviewCandidateHash?: string | null;
  latestReviewStale: boolean;
  deliveredByteVerified: boolean;
  requireParentAuditRound: boolean;
  parentAuditRoundCount: number;
  latestParentAuditVerdict: string;
  latestParentAuditorId?: string | null;
  latestParentAuditReportPath?: string | null;
  parentAuditStale: boolean;
}

export type ScopeRevisionStatus = 'Approved' | 'Pending' | 'Rejected' | 'Superseded' | string;

export type MergeFailureKind =
  | 'None'
  | 'RebaseConflict'
  | 'VerifyFailed'
  | 'PushRejected'
  | 'WorkspaceInvalid'
  | 'InternalError'
  | 'DeliveryVerificationFailed'
  | 'TransientNetworkFailed'
  | string;

export interface TaskScopeRevisionItem {
  id: number;
  taskId: number;
  revision: number;
  addedPaths: string[];
  cumulativePaths: string[];
  approvedBy?: string | null;
  approvalSource?: string | null;
  approvalText?: string | null;
  reason?: string | null;
  status: ScopeRevisionStatus;
  isExcludedOverride?: boolean;
  createdAtUtc: string;
}

export interface TaskGovernanceDetailPayload {
  taskId: number;
  taskRevision?: number;
  scopeEnforcement?: string;
  reviewPolicy?: string;
  allowAgentSelfExpandScope?: boolean;
  allowedScopes?: string[];
  cumulativeAllowedScopes?: string[];
  excludedScopes: string[];
  scopeRevisions: TaskScopeRevisionItem[];
  pendingScopeRevisions?: TaskScopeRevisionItem[];
}

export interface VcsCheckpointInfo {
  checkpointId: string;
  label?: string | null;
  createdAtUtc: string;
  changedFileCount: number;
  vcsKind?: string;
  gitHeadCommit?: string | null;
  isolationMode?: string;
  baselineId?: string;
  fingerprint?: string;
  totalDeltaBytes?: number;
  changedPaths?: string[];
}

export interface BoardActivityEvent {
  seq: number;
  repoId: string;
  taskId?: number | null;
  revision?: number | null;
  actorKind: 'human' | 'agent' | 'cli' | 'workflow' | 'system' | string;
  eventKind: string;
  targetType: 'task' | 'plan' | 'scope' | 'review' | 'test' | 'workflow_step' | 'file' | 'checkpoint' | string;
  targetId?: string | null;
  summary: string;
  atUtc: string;
}

export type FollowConnectionState =
  | 'Connecting'
  | 'Connected'
  | 'Following'
  | 'Waiting'
  | 'Paused'
  | 'Reconnecting'
  | 'Disconnected';

export type StructuredApiError = Error & {
  status?: number;
  code?: string;
  taskId?: number;
  expectedRevision?: number;
  currentRevision?: number;
  lastReason?: string;
  retryable?: boolean;
  checkpointId?: string;
  expectedFingerprint?: string;
  currentFingerprint?: string;
  divergedFiles?: string[];
  actualSourceSha256?: string;
  details?: Record<string, unknown>;
};

export interface TaskDetailPayload {
  detail: {
    task: TaskItem;
    parentTask?: TaskItem | null;
    parentContext?: ParentContextSnapshot | null;
    subtasks: TaskItem[];
    subtaskProgress?: SubtaskProgressSummary | null;
    tags: TagItem[];
    prerequisites: Array<{
      taskId: number;
      title: string;
      status: string;
      mergedCommitHash?: string | null;
      completionSummary?: string | null;
      changedFiles?: string[];
      walkthroughAbsolutePath?: string | null;
    }>;
    dependents: TaskItem[];
    events: Array<{ kind: string; message: string; detail?: string | null; createdAtUtc: string }>;
    totalEventCount?: number;
    stageSpans: TaskStageSpan[];
    messages: TaskMessage[];
    attachments?: TaskAttachment[];
    storageDirPath?: string;
    workspaceFiles?: TaskStorageFileInfo[];
    unreadMessageCount: number;
    governance?: TaskGovernanceSummary | null;
  };
  compact?: boolean;
  hint?: string;
  sessionOpenHint: string;
  liveSessionState?: string | null;
  waiterConnected?: boolean;
  collabWaiterConnected?: boolean;
  mergeWaiterConnected?: boolean;
  pendingMergeRetry?: boolean;
  isStaleSession?: boolean;
  sessionActivity?: SessionActivityStatus | null;
  latestTestRun?: TestRunRecord | null;
}

export interface TimelineReport {
  windowStartUtc: string;
  windowEndUtc: string;
  maxConcurrency: number;
  maxConcurrentTestRuns?: number;
  peakActiveConcurrency: number;
  averageActiveConcurrency: number;
  peakTestConcurrency?: number;
  averageTestConcurrency?: number;
  peakQueuedTestCount?: number;
  averageQueuedTestCount?: number;
  excludedArchivedTaskCount?: number;
  concurrencySeries: Array<{
    atUtc: string;
    activeExecutionCount: number;
    waitingCount: number;
    mergeQueuedCount: number;
    planReadyCount: number;
    activeTestCount?: number;
    queuedTestCount?: number;
  }>;
  stageSummaries: Array<{
    status: string;
    spanCount: number;
    totalSeconds: number;
    averageSeconds: number;
    maxSeconds: number;
  }>;
  tasks: Array<{
    taskId: number;
    parentTaskId?: number | null;
    title: string;
    currentStatus: string;
    model: string;
    tagIds: number[];
    createdAtUtc: string;
    completedAtUtc?: string | null;
    spans: TaskStageSpan[];
  }>;
}

export interface TaskLedgerBucket {
  key: string;
  entryCount: number;
  inputTokens: number;
  outputTokens: number;
  cachedTokens: number;
  totalTokens: number;
  estimatedCostUsd: number;
  durationMs: number;
}

export interface TaskLedgerTaskSummary {
  taskId: number;
  taskTitle: string;
  entryCount: number;
  inputTokens: number;
  outputTokens: number;
  cachedTokens: number;
  totalTokens: number;
  estimatedCostUsd: number;
  durationMs: number;
}

export interface TaskLedgerSummaryReport {
  fromUtc?: string | null;
  toUtc?: string | null;
  filterTaskId?: number | null;
  totalEntries: number;
  distinctTaskCount: number;
  totalInputTokens: number;
  totalOutputTokens: number;
  totalCachedTokens: number;
  totalTokens: number;
  totalEstimatedCostUsd: number;
  totalDurationMs: number;
  byModel: TaskLedgerBucket[];
  byAdapter: TaskLedgerBucket[];
  byPhase: TaskLedgerBucket[];
  topTasks: TaskLedgerTaskSummary[];
}

export interface TaskCommitInspection {
  taskId: number;
  branchName?: string | null;
  worktreePath?: string | null;
  worktreeExists: boolean;
  branchExists: boolean;
  baseRef?: string | null;
  aheadCount: number;
  behindCount: number;
  mergedCommitHash?: string | null;
  deliveredBranchHash?: string | null;
  dirtyFiles: string[];
  commits: Array<{
    hash: string;
    shortHash: string;
    subject: string;
    author: string;
    committedAtUtc: string;
  }>;
  diffStat?: string | null;
  note?: string | null;
}

export interface OrphanWorktreeInfo {
  worktreePath: string;
  branchName?: string | null;
  parsedTaskId?: number | null;
  reason: string;
}

export type TimelineRangePreset = '24h' | 'today' | '7d' | '30d' | 'all';

export interface FilterState {
  timePreset: 'all' | '24h' | 'today' | '7d' | '30d' | 'custom';
  customFrom: string;
  customTo: string;
  filterTerminalOnly: boolean;
  search: string;
  selectedTagId: number | null;
  includeChildTags: boolean;
  includeArchived: boolean;
}

export interface FastForwardMainResult {
  succeeded: boolean;
  baseBranch: string;
  remoteName: string;
  previousCommitHash?: string | null;
  newCommitHash?: string | null;
  cleanedUntracked: boolean;
  message: string;
}

export interface PerformancePreset {
  id: string;
  name: string;
  description: string;
  dispatchPaused?: boolean | null;
  suspendActiveSessions?: boolean | null;
  maxCpuPerformancePercent?: number | null;
  testMaxCpuCores?: number | null;
  maxConcurrency?: number | null;
  maxConcurrentTestRuns?: number | null;
}

export interface HibernateActionOptions {
  scope?: 'all' | 'current';
  repoId?: string;
  reason?: string;
  drainMergeTimeoutSeconds?: number;
}

export interface HibernateSuspendedTaskItem {
  repoId: string;
  repoName: string;
  taskId: number;
  title: string;
  adapterName: string;
  sessionId?: string | null;
  previousStatus: string;
  executionMode: ExecutionMode | string;
  vcsKind: string;
  worktreePath?: string | null;
  branchName?: string | null;
  sessionInterrupted: boolean;
  manualStopRequired: boolean;
  note?: string | null;
}

export interface HibernatePendingMergeItem {
  repoId: string;
  repoName: string;
  taskId: number;
  title?: string | null;
  message: string;
}

export interface HibernateManualStopItem {
  repoId: string;
  repoName: string;
  taskId: number;
  title: string;
  adapterName: string;
  sessionId: string;
  sessionOpenHint?: string | null;
  reason: string;
}

export interface HibernateOperationReport {
  safeToShutdown: boolean;
  hibernateActive: boolean;
  scope: 'all' | 'current' | string;
  repoId?: string | null;
  reason: string;
  triggeredBy: string;
  completedAtUtc: string;
  pausedRepoCount: number;
  suspendedTaskCount: number;
  cancelledTestRunCount: number;
  drainedMergeCount: number;
  suspendedTasks: HibernateSuspendedTaskItem[];
  pendingMerges: HibernatePendingMergeItem[];
  manualStopRequired: HibernateManualStopItem[];
  errors: string[];
}

export interface ResumeTaskResultItem {
  repoId: string;
  repoName: string;
  taskId: number;
  title: string;
  adapterName: string;
  sessionId?: string | null;
  mode: string;
  note?: string | null;
}

export interface ResumeOperationReport {
  scope: 'all' | 'current' | string;
  repoId?: string | null;
  reason: string;
  triggeredBy: string;
  completedAtUtc: string;
  resumedRepoCount: number;
  resumedInPlaceCount: number;
  resumedFreshSessionCount: number;
  deferredByConcurrencyCount: number;
  resumedTasks: ResumeTaskResultItem[];
  errors: string[];
}

export interface HibernateRepoStatusItem {
  repoId: string;
  repoName: string;
  vcsKind: string;
  hibernateActive: boolean;
  dispatchPaused: boolean;
  queuesPaused: boolean;
  userPausedTaskCount: number;
  runningTaskCount: number;
  activeMergeTaskId?: number | null;
  activeTestCount: number;
}

export interface HibernateStatusSnapshot {
  scope: 'all' | 'current' | string;
  hibernateActive: boolean;
  allReposHibernated: boolean;
  totalRepoCount: number;
  hibernatedRepoCount: number;
  userPausedTaskCount: number;
  runningTaskCount: number;
  activeMergeCount: number;
  activeTestCount: number;
  safeToShutdown: boolean;
  repositories: HibernateRepoStatusItem[];
  pendingMerges?: HibernatePendingMergeItem[];
  manualStopRequired?: HibernateManualStopItem[];
  lastSuspendReport?: HibernateOperationReport | null;
  lastResumeReport?: ResumeOperationReport | null;
}

export interface PerformanceScheduleRule {
  id: string;
  name: string;
  enabled: boolean;
  presetId: string;
  daysOfWeek: number[];
  timeOfDay: string;
  notifyOnTrigger: boolean;
  lastTriggeredDateKey?: string | null;
  lastTriggeredAtUtc?: string | null;
}

export interface PerformancePlanEventRecord {
  eventId: string;
  triggeredAtUtc: string;
  triggerSource: 'schedule' | 'manual' | string;
  ruleId?: string | null;
  ruleName?: string | null;
  presetId: string;
  presetName: string;
  succeeded: boolean;
  summary: string;
  errorMessage?: string | null;
}

export interface PerformanceNextTriggerInfo {
  ruleId: string;
  ruleName: string;
  presetId: string;
  presetName: string;
  triggerAtLocal: string;
  displayText: string;
}

export interface PerformancePlanSnapshot {
  enabled: boolean;
  currentMaxCpuPerformancePercent?: number | null;
  cpuControlSupported: boolean;
  systemNotificationSupported: boolean;
  activePresetId?: string | null;
  activePresetName?: string | null;
  nextTrigger?: PerformanceNextTriggerInfo | null;
  presets: PerformancePreset[];
  rules: PerformanceScheduleRule[];
  recentEvents: PerformancePlanEventRecord[];
}

export interface FileSystemBreadcrumb {
  label: string;
  fullPath: string;
}

export interface FileSystemQuickAccessItem {
  label: string;
  fullPath: string;
  kind: string;
}

export interface FileSystemEntry {
  name: string;
  fullPath: string;
  isDirectory: boolean;
  isGitRepository: boolean;
  sizeBytes?: number | null;
}

export interface FileSystemBrowseResult {
  currentPath: string;
  parentPath?: string | null;
  isRootList: boolean;
  isGitRepository: boolean;
  requestedPathMissing: boolean;
  breadcrumbs: FileSystemBreadcrumb[];
  quickAccess: FileSystemQuickAccessItem[];
  entries: FileSystemEntry[];
  truncated: boolean;
}

export type UpdateInstallMode = 'ReleaseBundle' | 'GitSource';
export type UpdateOperationState =
  | 'Idle'
  | 'Checking'
  | 'Downloading'
  | 'Verifying'
  | 'Extracting'
  | 'Pulling'
  | 'Draining'
  | 'Switching'
  | 'Failed';

export interface UpdateCheckResult {
  checkedAtUtc: string;
  hasUpdate: boolean;
  canApply: boolean;
  blockedReason: string | null;
  currentVersion: string;
  latestVersion: string;
  latestCommit: string | null;
  publishedAtUtc: string | null;
  releaseNotes: string;
  assetSizeBytes: number | null;
  behindCount: number;
  aheadCount: number;
  dirtyFileCount: number;
  gitBranch: string | null;
  gitUpstream: string | null;
}

export interface LastUpdateResult {
  finishedAtUtc: string;
  succeeded: boolean;
  rolledBack: boolean;
  fromVersion: string;
  toVersion: string;
  installMode: UpdateInstallMode;
  message: string;
}

export interface UpdateStatusPayload {
  bootId: string;
  installMode: UpdateInstallMode;
  currentVersion: string;
  currentCommit: string;
  builtAtUtc: string | null;
  installDirectory: string;
  defaultFeedUrl: string;
  configuredFeedUrl: string;
  effectiveFeedUrl: string;
  gitBranch: string | null;
  gitUpstream: string | null;
  lastCheck: UpdateCheckResult | null;
  state: UpdateOperationState;
  stageMessage: string;
  progressPercent: number | null;
  downloadedBytes: number;
  totalBytes: number | null;
  bytesPerSecond: number | null;
  targetVersion: string | null;
  errorMessage: string | null;
  activeMergeCount: number;
  activeTestCount: number;
  lastResult: LastUpdateResult | null;
}

export interface SystemStatusPayload {
  bootId: string;
  pid: number;
  startedAtUtc: string;
  host: string;
  port: number;
  serverUrl: string;
  isDaemon: boolean;
  installMode: UpdateInstallMode;
  version: string;
  loadedRepositoryCount: number;
  runningTaskCount: number;
  activeMergeCount: number;
  activeTestCount: number;
  isUpdating: boolean;
  pendingAction: string | null;
}

export interface SystemControlResult {
  accepted: boolean;
  action: 'restart' | 'shutdown' | string;
  bootId: string;
  pid: number;
  message: string;
}

export type WorkflowSourceLayer = 'Builtin' | 'Global' | 'Repo' | string;
export type WorkflowKind = 'Workflow' | 'Subflow' | string;
export type WorkflowRetryMode = 'ResumeFailedStep' | 'RestartWorkflow';

export interface WorkflowInputSpec {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description?: string;
}

export interface WorkflowDiagnosticItem {
  code: string;
  message: string;
  isWarning?: boolean;
  stepId?: string | null;
}

export interface WorkflowLibrarySummary {
  canonicalRef: string;
  bareId: string;
  layer: WorkflowSourceLayer;
  kind: WorkflowKind;
  name: string;
  description: string;
  isReadOnly: boolean;
  sourceSha256: string;
  hasCommandVerify: boolean;
  shadowedBy?: string | null;
  filePath?: string | null;
}

export interface WorkflowListPayload {
  repoId?: string | null;
  hasRepoLibrary: boolean;
  globalWorkflowsRoot?: string;
  repoWorkflowsRoot?: string | null;
  workflows: WorkflowLibrarySummary[];
}

export interface WorkflowDefinitionInputSpec {
  type?: string;
  required?: boolean;
  default?: string | null;
  description?: string | null;
}

export interface WorkflowContextPrefixSpec {
  files?: string[];
  maxBytes?: number | null;
  includeMissingHint?: boolean | null;
}

export interface WorkflowBudgetsSpec {
  maxTotalTokens?: string | number | null;
  maxEstimatedCostUsd?: string | number | null;
  onBudgetExceeded?: string | null;
}

export interface WorkflowKnowledgeSpec {
  enabled?: boolean | null;
  sourceKind?: string | null;
  category?: string | null;
  scope?: string | null;
  mode?: string | null;
  maxItems?: number | null;
  maxBytes?: number | null;
  query?: string | null;
}

export interface WorkflowDefaultsSpec {
  adapter?: string | null;
  model?: string | null;
  workspace?: string | null;
  session?: string | null;
  sessionLocalFallback?: string | null;
  verifyPreset?: string | null;
  skills?: string[];
  knowledge?: WorkflowKnowledgeSpec | null;
}

export interface WorkflowArtifactSpec {
  path: string;
  required?: boolean;
  role?: string | null;
  description?: string | null;
}

export interface WorkflowCheckItemSpec {
  kind: string;
  description?: string | null;
  artifactPath?: string | null;
  pathScope?: string | null;
  nonEmpty?: boolean | null;
  minBytes?: number | null;
  maxBytes?: number | null;
  containsRegex?: string | null;
  notContainsRegex?: string | null;
  verdictField?: string | null;
  passValues?: string[];
  failValues?: string[];
  maxBlockingFindings?: number | null;
  againstStepId?: string | null;
  stepIds?: string[];
  requireDistinctReviewers?: boolean | null;
  requireCandidateMatch?: boolean | null;
  requireCandidateMatchMode?: string | boolean | null;
  verifyPreset?: string | null;
  expression?: string | null;
}

export interface WorkflowCheckSpec {
  artifactPath?: string | null;
  verdictField?: string | null;
  passValues?: string[];
  failValues?: string[];
  expression?: string | null;
  requireCleanCandidate?: boolean;
  requireCandidateMatch?: boolean;
  match?: string | null;
  checks?: WorkflowCheckItemSpec[];
}

export interface WorkflowExitConditionsSpec {
  match?: string | null;
  maxRejections?: number | null;
  checks?: WorkflowCheckItemSpec[];
}

export interface WorkflowDecisionBranch {
  name: string;
  target: string;
  role?: string;
  countsTowardLoop?: boolean | null;
  startsNewRound?: boolean;
  description?: string | null;
}

export interface WorkflowParallelBranchDefinition {
  id: string;
  title?: string | null;
  description?: string | null;
  when?: string | null;
  workspace?: string | null;
  session?: string | null;
  sessionLocalFallback?: string | null;
  adapter?: string | null;
  model?: string | null;
  prompt?: string | null;
  promptFile?: string | null;
  skills?: string[];
  knowledge?: WorkflowKnowledgeSpec | null;
  evidenceKind?: string | null;
  governanceBridge?: string | null;
  governanceBridgeEnabled?: string | null;
  outputs?: WorkflowArtifactSpec[];
  exitConditions?: WorkflowExitConditionsSpec | null;
  includeDiff?: string | null;
  diffMaxBytes?: number | null;
}

export interface WorkflowStepDefinition {
  id: string;
  title?: string | null;
  kind: string;
  description?: string | null;
  when?: string | null;
  maxIterations?: number | null;
  onMaxIterations?: string | null;
  checkpoint?: string | null;
  checkpointLabel?: string | null;
  includeDiff?: string | null;
  diffMaxBytes?: number | null;
  resourceLock?: string | null;
  joinMode?: string | null;
  parallelBranches?: WorkflowParallelBranchDefinition[];
  workspace?: string | null;
  session?: string | null;
  sessionLocalFallback?: string | null;
  adapter?: string | null;
  model?: string | null;
  prompt?: string | null;
  promptFile?: string | null;
  skills?: string[];
  knowledge?: WorkflowKnowledgeSpec | null;
  evidenceKind?: string | null;
  governanceBridge?: string | null;
  governanceBridgeEnabled?: string | null;
  preserveProposedScopes?: boolean;
  outputs?: WorkflowArtifactSpec[];
  exitConditions?: WorkflowExitConditionsSpec | null;
  next?: string | null;
  startsNewRound?: boolean;
  artifactPaths?: string[];
  onApprove?: string | null;
  onReject?: string | null;
  requireNoteOnReject?: boolean;
  mode?: string | null;
  verifyMode?: string | null;
  verifyPreset?: string | null;
  testTarget?: string | null;
  filter?: string | null;
  command?: string | null;
  executable?: string | null;
  args?: string[];
  workingDirectory?: string | null;
  timeoutSeconds?: number | null;
  requireCleanCandidate?: boolean | null;
  checkPreset?: string | null;
  check?: WorkflowCheckSpec | null;
  match?: string | null;
  checks?: WorkflowCheckItemSpec[];
  onPass?: string | null;
  onFail?: string | null;
  branches?: WorkflowDecisionBranch[];
  deliverMode?: string | null;
  publishMode?: string | null;
  targetBranch?: string | null;
  pushBranch?: boolean | null;
  remoteBranch?: string | null;
  summaryTemplate?: string | null;
  walkthroughPath?: string | null;
  onMergeFail?: string | null;
  uses?: string | null;
  with?: Record<string, string>;
  exits?: Record<string, string>;
}

export interface WorkflowDefinition {
  schemaVersion?: number;
  id: string;
  name?: string;
  description?: string;
  kind?: string;
  entry: string;
  maxTotalSteps?: number | null;
  inputs?: Record<string, WorkflowDefinitionInputSpec>;
  exits?: string[];
  contextPrefix?: WorkflowContextPrefixSpec | null;
  budgets?: WorkflowBudgetsSpec | null;
  defaults?: WorkflowDefaultsSpec | null;
  steps: WorkflowStepDefinition[];
}

export interface WorkflowItemPayload {
  canonicalRef: string;
  bareId: string;
  layer: WorkflowSourceLayer;
  isReadOnly: boolean;
  sourceSha256: string;
  filePath?: string | null;
  yamlContent: string;
  definition?: WorkflowDefinition | null;
  hasComments?: boolean;
  valid: boolean;
  hasCommandVerify: boolean;
  hasCheckPresetVerify?: boolean;
  sessionLocalCompatible?: boolean;
  sessionLocalDiagnostics?: WorkflowDiagnosticItem[];
  diagnostics: WorkflowDiagnosticItem[];
  preview?: WorkflowGraphPreview | null;
}

export interface WorkflowParsePayload {
  valid: boolean;
  definition?: WorkflowDefinition | null;
  hasComments?: boolean;
  hasCommandVerify: boolean;
  hasCheckPresetVerify?: boolean;
  sessionLocalCompatible: boolean;
  diagnostics: WorkflowDiagnosticItem[];
  sessionLocalDiagnostics: WorkflowDiagnosticItem[];
  preview?: WorkflowGraphPreview | null;
}

export interface WorkflowSerializePayload {
  valid: boolean;
  yamlContent: string;
  hasCommandVerify: boolean;
  hasCheckPresetVerify?: boolean;
  sessionLocalCompatible: boolean;
  diagnostics: WorkflowDiagnosticItem[];
  sessionLocalDiagnostics: WorkflowDiagnosticItem[];
  preview?: WorkflowGraphPreview | null;
}

export interface WorkflowSkillSummary {
  canonicalRef: string;
  bareId: string;
  layer: string;
  discoverySource: string;
  name: string;
  description: string;
  tags: string[];
  contentSha256: string;
  byteLength: number;
  isReadOnly: boolean;
  shadowedBy?: string | null;
  filePath?: string | null;
}

export interface WorkflowSkillListPayload {
  repoId?: string | null;
  hasRepoLibrary: boolean;
  globalSkillsRoot?: string;
  repoSkillsRoot?: string | null;
  skills: WorkflowSkillSummary[];
}

export interface WorkflowSchemaDescription {
  schemaVersion: number;
  repoId?: string | null;
  limits: Record<string, number>;
  stepKinds: Record<string, string>;
  enums: Record<string, string[]>;
  exitConditionPrimitives: Record<string, string>;
  templateVariables: string[];
  builtinTemplates: Array<{
    ref: string;
    kind: string;
    name: string;
    inputs: Record<string, string>;
    exits: string[];
  }>;
  availableSkills: Array<{
    ref: string;
    name: string;
    source: string;
    tags: string[];
    bytes: number;
  }>;
  totalAvailableSkills: number;
  modelTiers: Record<string, { adapter?: string | null; model?: string | null }>;
  availableAdapters: string[];
  verifyPresets: string[];
  checkPresets: Array<{ name: string; description?: string | null; timeoutSeconds?: number | null }>;
}

export interface WorkflowGraphPreviewNode {
  id: string;
  label: string;
  kind: string;
  subflowInstanceId?: string | null;
  subflowDomainId?: string | null;
  workspace?: string;
  session?: string;
  verifyMode?: string | null;
  deliverMode?: string | null;
  publishMode?: string | null;
  when?: string | null;
  maxIterations?: number | null;
  onMaxIterations?: string | null;
  localStepId?: string | null;
  title?: string | null;
  subflowStack?: string[];
  isEntry?: boolean;
  isTerminal?: boolean;
  evidenceKind?: string;
  governanceBridge?: string;
  inDegree?: number;
  outDegree?: number;
  joinMode?: string | null;
  parallelBranchIds?: string[] | null;
  checkpoint?: string | null;
  includeDiff?: string | null;
  resourceLock?: string | null;
}

export interface WorkflowGraphPreviewEdge {
  fromStepId: string;
  toStepId: string;
  kind: string;
  branchName?: string | null;
  decisionRole?: string | null;
  isLoopEdge?: boolean;
  isBoundedLoopEdge?: boolean;
  crossesSubflowExit?: boolean;
  sourceSubflowExit?: string | null;
  isTerminalTarget?: boolean;
  maxIterations?: number | null;
  startsNewRound?: boolean;
}

export interface WorkflowGraphLoopBoundary {
  stepId: string;
  subflowDomainId?: string | null;
  maxIterations: number;
  onMaxIterations?: string | null;
  loopKey?: string | null;
  boundedEdgeTargets?: string[];
  cycleStepIds?: string[];
}

export interface WorkflowGraphSubflowDomainPreview {
  domainId: string;
  parentDomainId?: string | null;
  subflowRef: string;
  entryStepId: string;
  stepIds: string[];
  exitMappings: Record<string, string>;
}

export interface WorkflowGraphPreview {
  workflowId: string;
  name: string;
  kind: WorkflowKind;
  entryStepId: string;
  maxTotalSteps: number;
  hasCommandVerify: boolean;
  nodes: WorkflowGraphPreviewNode[];
  edges: WorkflowGraphPreviewEdge[];
  loopBoundaries: WorkflowGraphLoopBoundary[];
  mermaid?: string;
  subflowDomains?: WorkflowGraphSubflowDomainPreview[];
  terminalTargets?: string[];
  nodeCount?: number;
  edgeCount?: number;
  subflowDomainCount?: number;
  loopBoundaryCount?: number;
  budgets?: {
    maxTotalTokens?: number | null;
    maxTotalTokensTemplate?: string | null;
    maxEstimatedCostUsd?: number | null;
    maxEstimatedCostUsdTemplate?: string | null;
    onBudgetExceeded?: string | null;
  } | null;
  contextPrefix?: {
    files?: string[];
    maxBytes?: number;
    includeMissingHint?: boolean;
  } | null;
}

export interface WorkflowPreviewGraphPayload {
  valid: boolean;
  hasCommandVerify: boolean;
  diagnostics: WorkflowDiagnosticItem[];
  mermaid?: string | null;
  graph?: WorkflowGraphPreview | null;
}

export interface WorkflowSavePayload {
  saved: boolean;
  scope: string;
  canonicalRef: string;
  bareId: string;
  layer: WorkflowSourceLayer;
  filePath?: string | null;
  sourceSha256: string;
  hasCommandVerify: boolean;
  diagnostics: WorkflowDiagnosticItem[];
}

export interface WorkflowDeletePayload {
  deleted: boolean;
  workflowId: string;
  layer: WorkflowSourceLayer;
}

export interface WorkflowRunListPayload {
  carrierKind: string;
  repoId?: string | null;
  runs: WorkflowRunSummary[];
}

export interface WorkflowValidatePayload {
  valid: boolean;
  hasCommandVerify: boolean;
  sessionLocalCompatible: boolean;
  diagnostics: WorkflowDiagnosticItem[];
  sessionLocalDiagnostics: WorkflowDiagnosticItem[];
  preview?: WorkflowGraphPreview | null;
}

export interface WorkflowActiveParallelBranch {
  branchId: string;
  compiledBranchId: string;
  executionId: string;
  stepToken?: string | null;
  status: string;
  sessionId?: string | null;
  adapterName?: string | null;
  model?: string | null;
  verdict?: string | null;
  error?: string | null;
  startedAtUtc?: string;
  endedAtUtc?: string | null;
}

export interface WorkflowSpliceHistoryEntry {
  spliceId: string;
  graphVersionBefore: number;
  graphVersionAfter: number;
  operation: string;
  anchorStepId: string;
  anchorExit?: string | null;
  anchorBranch?: string | null;
  anchorIsSubflowDomain?: boolean;
  brickRef: string;
  draftId?: string | null;
  insertedDomainId: string;
  insertedEntryStepId: string;
  insertedStepIds: string[];
  reason?: string | null;
  idempotencyKey?: string | null;
  actor?: string | null;
  createdAtUtc: string;
}

export interface WorkflowRunSummary {
  runId: string;
  carrierKind: string;
  taskId?: number | null;
  repoId?: string | null;
  parentRunId?: string | null;
  rootRunId?: string | null;
  delegationDepth?: number;
  allocatedMaxTokens?: number | null;
  allocatedMaxCostUsd?: number | null;
  effectiveDispatchMode?: string | null;
  isolationGuarantee?: string | null;
  adapterName?: string | null;
  model?: string | null;
  workflowId: string;
  workflowName: string;
  workflowSourceSha256: string;
  graphVersion?: number;
  spliceCount?: number;
  spliceHistory?: WorkflowSpliceHistoryEntry[] | null;
  status: string;
  isTerminal: boolean;
  waitingApproval: boolean;
  currentStepId?: string | null;
  currentExecutionId?: string | null;
  activeSubflowDomainId?: string | null;
  currentStepToken?: string | null;
  totalStepsExecuted: number;
  stepGlobalAttempts: Record<string, number>;
  loopDomainIterations: Record<string, number>;
  activeParallelBranches?: WorkflowActiveParallelBranch[];
  totalInputTokens?: number;
  totalOutputTokens?: number;
  totalCachedTokens?: number;
  totalEstimatedCostUsd?: number;
  budgetExceededTriggered?: boolean;
  currentRound?: number;
  roundStartCheckpointId?: string | null;
  lastCheckpointId?: string | null;
  storageDirPath?: string | null;
  outcomeSummary?: string | null;
  lastError?: string | null;
  createdAtUtc: string;
  updatedAtUtc: string;
  completedAtUtc?: string | null;
}

export interface WorkflowStepExecutionSummary {
  executionId: string;
  sequence: number;
  stepId: string;
  stepKind: string;
  subflowInstanceId?: string | null;
  subflowDomainId?: string | null;
  parentExecutionId?: string | null;
  parallelBranchId?: string | null;
  roundIndex?: number;
  globalAttempt: number;
  loopIteration: number;
  status: string;
  adapterName?: string | null;
  model?: string | null;
  verdict?: string | null;
  nextStepId?: string | null;
  transitionEdgeKind?: string | null;
  summary?: string | null;
  artifactPath?: string | null;
  advanceRejectionCount?: number;
  inputTokens?: number;
  outputTokens?: number;
  cachedTokens?: number;
  estimatedCostUsd?: number;
  beforeCheckpointId?: string | null;
  afterCheckpointId?: string | null;
  error?: string | null;
  startedAtUtc: string;
  endedAtUtc?: string | null;
}

export interface WorkflowCurrentPromptPayload {
  runId: string;
  taskId?: number | null;
  repoId?: string | null;
  workflowId: string;
  workflowName: string;
  status: string;
  isTerminal: boolean;
  waitingApproval: boolean;
  storageDirPath?: string | null;
  stepId?: string | null;
  stepTitle?: string | null;
  stepKind?: string | null;
  globalAttempt?: number | null;
  loopIteration?: number | null;
  effectiveSessionMode?: string | null;
  prompt?: string | null;
  fullPrompt?: string | null;
  artifactPaths?: string[];
  outcomeSummary?: string | null;
  lastError?: string | null;
}

export interface WorkflowPendingApprovalPayload {
  runId: string;
  carrierKind?: string;
  taskId?: number | null;
  repoId?: string | null;
  waitingApproval: boolean;
  workflowId?: string;
  workflowName?: string;
  stepId?: string;
  stepTitle?: string;
  prompt?: string;
  artifactPaths?: string[];
  storageDirPath?: string | null;
  requireNoteOnReject?: boolean;
  approvalNonce?: string;
  auditSource?: string;
  createdAtUtc?: string;
  updatedAtUtc?: string;
}

export interface WorkflowEscalationPayload {
  escalatedStepId: string;
  escalatedStepTitle?: string;
  escalatedStepKind?: string;
  reason?: string;
  canApproveOverride: boolean;
  overrideTargetStepId?: string | null;
  overrideTargetStepTitle?: string | null;
  autoApproveApprovalStepId?: string | null;
  finalApproveTargetStepId?: string | null;
  finalApproveTargetStepTitle?: string | null;
  canRemediate: boolean;
  remediateTargetStepId?: string | null;
  remediateTargetStepTitle?: string | null;
  artifactPaths?: string[];
  storageDirPath?: string | null;
}

export interface WorkflowRunDetailPayload {
  repoId?: string | null;
  run: WorkflowRunSummary;
  maxTotalSteps: number;
  graphPreview?: WorkflowGraphPreview | null;
  currentPrompt?: WorkflowCurrentPromptPayload | null;
  pendingApproval?: WorkflowPendingApprovalPayload | null;
  escalation?: WorkflowEscalationPayload | null;
  executions: WorkflowStepExecutionSummary[];
}

export interface WorkflowAnalyticsQueryParams {
  workflowId?: string;
  runId?: string;
  includeRounds?: boolean;
  limit?: number;
  carrier?: 'all' | 'task_bound' | 'session_local' | string;
}

export interface WorkflowStepAnalyticsItem {
  stepId: string;
  stepKind: string;
  runCount: number;
  executionCount: number;
  completedCount: number;
  failedCount: number;
  skippedCount: number;
  passCount: number;
  passRate: number;
  averageAttempts: number;
  loopTriggerCount: number;
  loopTriggerRate: number;
  maxIterationsHitCount: number;
  escalationCount: number;
  escalationRate: number;
  totalAdvanceRejections: number;
  averageDurationSeconds?: number | null;
  totalInputTokens: number;
  totalOutputTokens: number;
  totalCachedTokens: number;
  totalEstimatedCostUsd: number;
}

export interface WorkflowModelUsageSummaryItem {
  adapterName: string;
  model: string;
  stepExecutionCount: number;
  inputTokens: number;
  outputTokens: number;
  cachedTokens: number;
  estimatedCostUsd: number;
}

export interface WorkflowRoundAnalyticsItem {
  roundIndex: number;
  stepExecutionCount: number;
  durationSeconds?: number | null;
  inputTokens: number;
  outputTokens: number;
  cachedTokens: number;
  estimatedCostUsd: number;
  cacheHitRate?: number | null;
  metrics: Record<string, number>;
  metricDeltas: Record<string, number>;
  metricGainPerMillionTokens: Record<string, number | null>;
  startCheckpointId?: string | null;
  endCheckpointId?: string | null;
}

export interface WorkflowBrickMetadata {
  enabled: boolean;
  phase?: string | null;
  tags: string[];
  capabilities: string[];
  compatibleCarriers: string[];
  workspaceRequirement?: string | null;
  lockedInputs?: string[];
  defaultExitMap?: Record<string, string>;
}

export interface WorkflowBrickAnalyticsItem {
  brickRef: string;
  runCount: number;
  invocationCount: number;
  passedCount: number;
  escalatedCount: number;
  failedCount: number;
  passRate: number;
  escalationRate: number;
  technicalReworkRate: number;
  averageDurationSeconds?: number | null;
  totalInputTokens: number;
  totalOutputTokens: number;
  totalCachedTokens: number;
  totalEstimatedCostUsd: number;
}

export interface WorkflowBrickSummaryItem {
  canonicalRef: string;
  bareId: string;
  layer: WorkflowSourceLayer;
  trustLevel: string;
  name: string;
  description: string;
  isReadOnly: boolean;
  sourceSha256: string;
  hasCommandVerify: boolean;
  brick: WorkflowBrickMetadata;
  inputs?: Record<string, WorkflowInputSpec>;
  exits?: string[];
  shadowedBy?: string | null;
  filePath?: string | null;
  analytics?: WorkflowBrickAnalyticsItem | null;
}

export interface WorkflowBrickListPayload {
  repoId?: string | null;
  hasRepoLibrary: boolean;
  count: number;
  bricks: WorkflowBrickSummaryItem[];
}

export interface WorkflowBrickDetailPayload {
  canonicalRef: string;
  bareId: string;
  layer: WorkflowSourceLayer;
  trustLevel: string;
  name: string;
  description: string;
  isReadOnly: boolean;
  sourceSha256: string;
  filePath?: string | null;
  brick?: WorkflowBrickMetadata | null;
  inputs?: Record<string, WorkflowInputSpec>;
  exits?: string[];
  yamlContent: string;
  valid: boolean;
  hasCommandVerify: boolean;
  diagnostics: WorkflowDiagnosticItem[];
  preview?: WorkflowGraphPreview | null;
  analytics?: WorkflowBrickAnalyticsItem | null;
}

export interface WorkflowSplicePromotionCandidateItem {
  brickRef: string;
  operation: string;
  anchorStepId: string;
  anchorExit?: string | null;
  spliceCount: number;
  distinctRunCount: number;
  distinctTaskCount: number;
  postSpliceCompletedRunCount: number;
  postSpliceCompletionRate: number;
  workflowIds: string[];
  sampleReasons: string[];
  recommendation: string;
}

export type WorkflowDraftAssetKind = 'Brick' | 'CheckPresetProposal' | string;
export type WorkflowDraftApprovalStatus = 'Pending' | 'TrialApproved' | 'Promoted' | 'Rejected' | string;
export type WorkflowDraftApprovalPolicy = 'AutoPromote' | 'AutoApproveTrial' | 'RequireManualApproval' | string;

export interface WorkflowDraftAssetRecord {
  draftId: string;
  repoId?: string | null;
  assetKind: WorkflowDraftAssetKind;
  bareId: string;
  sourceTaskId?: number | null;
  sourceRunId?: string | null;
  contentText: string;
  contentSha256: string;
  approvalStatus: WorkflowDraftApprovalStatus;
  approvedBy?: string | null;
  approvedAtUtc?: string | null;
  promotedTargetRef?: string | null;
  createdAtUtc: string;
}

export interface WorkflowDraftListPayload {
  repoId?: string | null;
  count: number;
  drafts: WorkflowDraftAssetRecord[];
}

export interface WorkflowDraftDetailPayload {
  repoId?: string | null;
  draft: WorkflowDraftAssetRecord;
}

export interface WorkflowDraftActionResult {
  repoId?: string | null;
  approved?: boolean;
  promoted?: boolean;
  rejected?: boolean;
  promotedTargetRef?: string | null;
  savedFilePath?: string | null;
  draft: WorkflowDraftAssetRecord;
}

export interface DelegatedDecisionBriefPreview {
  hasMarkdown: boolean;
  hasJson: boolean;
  markdownPath?: string | null;
  jsonPath?: string | null;
  markdownPreview?: string | null;
  markdownBytes?: number | null;
  markdownTruncated?: boolean;
  jsonPreview?: string | null;
  jsonBytes?: number | null;
  jsonTruncated?: boolean;
  parsedJson?: Record<string, unknown> | null;
}

export interface DelegatedRunListPayload {
  carrierKind: string;
  activeOnly: boolean;
  rootRunId?: string | null;
  count: number;
  runs: WorkflowRunSummary[];
}

export interface DelegatedRunDetailPayload {
  runId: string;
  rootRunId?: string | null;
  parentRunId?: string | null;
  delegationDepth: number;
  repoId?: string | null;
  workspacePath?: string | null;
  storageDirPath?: string | null;
  artifactsDirectory?: string | null;
  dirtyWorkspaceWarning?: boolean;
  effectiveDispatchMode?: string | null;
  isolationGuarantee?: string | null;
  run: WorkflowRunSummary;
  maxTotalSteps: number;
  graphPreview?: WorkflowGraphPreview | null;
  decisionBrief?: DelegatedDecisionBriefPreview | null;
  currentPrompt?: WorkflowCurrentPromptPayload | null;
  executions: WorkflowStepExecutionSummary[];
  descendants: WorkflowRunSummary[];
}

export interface DelegatedCancelResult {
  succeeded: boolean;
  runId: string;
  cancelledRunIds: string[];
  cancelledCount: number;
  run?: WorkflowRunSummary | null;
  descendants?: WorkflowRunSummary[];
}

export interface WorkflowAnalyticsPayload {
  workflowIdFilter?: string | null;
  totalRuns: number;
  completedRuns: number;
  failedRuns: number;
  escalatedRuns: number;
  cancelledRuns: number;
  activeRuns: number;
  completionRate: number;
  escalationRate: number;
  averageDurationSeconds?: number | null;
  totalInputTokens: number;
  totalOutputTokens: number;
  totalCachedTokens: number;
  totalEstimatedCostUsd: number;
  steps: WorkflowStepAnalyticsItem[];
  modelUsage: WorkflowModelUsageSummaryItem[];
  rounds?: WorkflowRoundAnalyticsItem[] | null;
  bricks?: WorkflowBrickAnalyticsItem[] | null;
  splicePromotionCandidates?: WorkflowSplicePromotionCandidateItem[] | null;
}

export interface ExtensionJsonSchema {
  type: 'object' | 'string' | 'integer' | 'number' | 'boolean' | 'array' | string;
  title?: string;
  description?: string;
  additionalProperties?: boolean;
  required?: string[];
  properties?: Record<string, ExtensionJsonSchema>;
  items?: ExtensionJsonSchema;
  enum?: Array<string | number | boolean>;
  default?: unknown;
  minimum?: number;
  maximum?: number;
  minLength?: number;
  maxLength?: number;
  minItems?: number;
  maxItems?: number;
}

export interface ExtensionCommandDescriptor {
  name: string;
  title?: string;
  description?: string;
  handler?: string;
  checkPreset?: string | null;
  reportFormat?: string | null;
  requiresTask?: boolean;
  inputSchema: ExtensionJsonSchema;
}

export interface ExtensionSummary {
  ref: string;
  id: string;
  layer: string;
  version: string;
  name: string;
  description?: string;
  kind: string;
  permissions: string[];
  manifestSha256: string;
  shadowed?: boolean;
  shadowedByRef?: string | null;
  commands: ExtensionCommandDescriptor[];
}

export interface ExtensionDiscoveryIssue {
  layer: string;
  sourcePath: string;
  code: string;
  message: string;
}

export interface ExtensionListPayload {
  protocol: string;
  repoId?: string | null;
  count: number;
  extensions: ExtensionSummary[];
  issues?: ExtensionDiscoveryIssue[];
}

export interface ExtensionPlanRecord {
  protocol: string;
  planId: string;
  signature: string;
  repoId: string;
  extensionRef: string;
  extensionId: string;
  extensionVersion: string;
  extensionKind: string;
  manifestSha256: string;
  command: string;
  permissions: string[];
  normalizedInput: Record<string, unknown>;
  taskId?: number | null;
  ifRevision?: number | null;
  taskRevisionAtPlan?: number | null;
  previewSummary: string;
  createdAtUtc: string;
  expiresAtUtc: string;
}

export interface ExtensionArtifactDescriptor {
  path: string;
  relativePath: string;
  size: number;
  sha256: string;
  contentType?: string;
}

export interface ExtensionJobRecord {
  protocol: string;
  jobId: string;
  planId: string;
  planSignature: string;
  idempotencyKey: string;
  repoId: string;
  extensionRef: string;
  extensionId: string;
  command: string;
  taskId?: number | null;
  status: string;
  statusHistory: string[];
  terminal: boolean;
  passed: boolean;
  stateChanged?: boolean | null;
  replayed: boolean;
  verified?: boolean | null;
  summary: string;
  output?: unknown;
  artifacts: ExtensionArtifactDescriptor[];
  errorCode?: string | null;
  errorMessage?: string | null;
  createdAtUtc: string;
  completedAtUtc?: string | null;
}

export interface ExtensionJobListPayload {
  protocol: string;
  repoId?: string | null;
  count: number;
  jobs: ExtensionJobRecord[];
}

export interface ExtensionArtifactVerification {
  path: string;
  relativePath: string;
  exists: boolean;
  expectedSize: number;
  actualSize?: number | null;
  expectedSha256: string;
  actualSha256?: string | null;
  verified: boolean;
  mismatchReason?: string | null;
}

export interface ExtensionVerifyResult {
  protocol: string;
  jobId: string;
  idempotencyKey: string;
  extensionRef: string;
  command: string;
  status: string;
  verified: boolean;
  summary: string;
  artifacts: ExtensionArtifactVerification[];
  verifiedAtUtc: string;
}
