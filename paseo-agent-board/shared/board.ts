import { defineRpc } from "@getpaseo/plugin";
import { z } from "zod";

export const EXECUTION_MODES = [
  "AutoImplement",
  "PlanOnly",
  "Workflow",
  "Manual",
  "ExternalSession",
] as const;

export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const CREATABLE_EXECUTION_MODES = [
  "AutoImplement",
  "PlanOnly",
  "Workflow",
  "Manual",
] as const;

export type CreatableExecutionMode = (typeof CREATABLE_EXECUTION_MODES)[number];

export const WAIT_KINDS = [
  "None",
  "Collaboration",
  "WorkflowApproval",
  "UserPaused",
  "HumanAction",
] as const;

export type WaitKind = (typeof WAIT_KINDS)[number];

export const boardTagSchema = z.object({
  id: z.number(),
  name: z.string(),
  parentId: z.number().nullable(),
  color: z.string(),
  description: z.string(),
  defaultModel: z.string().nullable(),
  defaultVerifyPreset: z.string().nullable(),
  defaultRequireWalkthrough: z.boolean().nullable(),
  defaultWorkflowId: z.string().nullable().optional(),
  defaultWorkflowInputs: z.record(z.string(), z.string()).nullable().optional(),
  promptHint: z.string().nullable(),
  sortOrder: z.number(),
});

export type BoardTag = z.infer<typeof boardTagSchema>;

export const subtaskProgressSchema = z.object({
  totalCount: z.number(),
  effectiveTotalCount: z.number(),
  completedCount: z.number(),
  cancelledCount: z.number(),
  activeCount: z.number(),
  failedCount: z.number(),
  completionPercent: z.number(),
});

export type SubtaskProgress = z.infer<typeof subtaskProgressSchema>;

export const boardTaskSchema = z.object({
  id: z.number(),
  revision: z.number().optional(),
  parentTaskId: z.number().nullable(),
  scheduledTaskId: z.number().nullable(),
  title: z.string(),
  description: z.string(),
  status: z.string(),
  executionMode: z.string(),
  workflowId: z.string().nullable().optional(),
  workflowInputs: z.record(z.string(), z.string()).nullable().optional(),
  workflowRunId: z.string().nullable().optional(),
  waitKind: z.string().nullable().optional(),
  waitReason: z.string().nullable().optional(),
  dispatchMode: z.string(),
  priority: z.number(),
  autoMerge: z.boolean(),
  requireWalkthrough: z.boolean(),
  adapterName: z.string(),
  model: z.string(),
  verifyPreset: z.string(),
  sessionId: z.string().nullable(),
  sessionTitle: z.string().nullable(),
  branchName: z.string().nullable(),
  worktreePath: z.string().nullable(),
  planSummary: z.string().nullable(),
  planDocPath: z.string().nullable(),
  currentPlanSha256: z.string().nullable().optional(),
  walkthroughDocPath: z.string().nullable(),
  completionSummary: z.string().nullable(),
  mergedCommitHash: z.string().nullable(),
  deliveredBranchHash: z.string().nullable(),
  lastError: z.string().nullable(),
  retryCount: z.number(),
  dependencyIds: z.array(z.number()),
  tagIds: z.array(z.number()),
  isArchived: z.boolean(),
  archivedAtUtc: z.string().nullable(),
  createdAtUtc: z.string(),
  updatedAtUtc: z.string(),
  completedAtUtc: z.string().nullable(),
});

export type BoardTask = z.infer<typeof boardTaskSchema>;

export const activeMergeStatusSchema = z.object({
  taskId: z.number(),
  taskTitle: z.string(),
  stage: z.string(),
  stageLabel: z.string(),
  stageIndex: z.number(),
  totalStages: z.number(),
  detailNote: z.string().nullable(),
});

export type ActiveMergeStatus = z.infer<typeof activeMergeStatusSchema>;

export const mergeQueueEntrySchema = z.object({
  taskId: z.number(),
  taskTitle: z.string(),
  queuePosition: z.number(),
  priority: z.number(),
  retryCount: z.number(),
  blockedByMergeLock: z.boolean(),
});

export type MergeQueueEntry = z.infer<typeof mergeQueueEntrySchema>;

export const mergeQueueSnapshotSchema = z.object({
  queuesPaused: z.boolean(),
  mergeLockTaskId: z.number().nullable(),
  active: activeMergeStatusSchema.nullable(),
  queued: z.array(mergeQueueEntrySchema),
});

export type MergeQueueSnapshot = z.infer<typeof mergeQueueSnapshotSchema>;

export const testRunRecordSchema = z.object({
  runId: z.string(),
  taskId: z.number(),
  taskTitle: z.string(),
  kind: z.string(),
  verifyPreset: z.string(),
  status: z.string(),
  queuePosition: z.number(),
  totalStepCount: z.number(),
  completedStepCount: z.number(),
  currentStepCommand: z.string().nullable(),
  summary: z.string().nullable(),
  errorMessage: z.string().nullable(),
});

export type TestRunRecord = z.infer<typeof testRunRecordSchema>;

export const testQueueSnapshotSchema = z.object({
  maxConcurrentTestRuns: z.number(),
  activeCount: z.number(),
  queuedCount: z.number(),
  queuesPaused: z.boolean().optional(),
  running: z.array(testRunRecordSchema),
  queued: z.array(testRunRecordSchema),
  recentCompleted: z.array(testRunRecordSchema),
});

export type TestQueueSnapshot = z.infer<typeof testQueueSnapshotSchema>;

export const scheduledTaskSchema = z.object({
  id: z.number(),
  name: z.string(),
  enabled: z.boolean(),
  scheduleKind: z.string(),
  intervalMinutes: z.number(),
  cronExpression: z.string().nullable(),
  taskTitleTemplate: z.string(),
  taskDescription: z.string(),
  priority: z.number(),
  executionMode: z.string(),
  workflowId: z.string().nullable().optional(),
  workflowInputs: z.record(z.string(), z.string()).nullable().optional(),
  autoMerge: z.boolean(),
  adapterName: z.string(),
  model: z.string(),
  verifyPreset: z.string(),
  tagIds: z.array(z.number()),
  publishImmediately: z.boolean(),
  precheckCommand: z.string().nullable(),
  precheckTimeoutSeconds: z.number(),
  lastPrecheckOutcome: z.string(),
  lastPrecheckSummary: z.string().nullable(),
  lastTaskId: z.number().nullable(),
  lastTaskStatus: z.string().nullable(),
  nextRunAtUtc: z.string().nullable(),
  triggerCount: z.number(),
  hasOverlapWarning: z.boolean(),
  overlapWarningMessage: z.string().nullable(),
});

export type ScheduledTask = z.infer<typeof scheduledTaskSchema>;

export const performancePresetSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  dispatchPaused: z.boolean().nullable(),
  suspendActiveSessions: z.boolean().nullable().optional(),
  maxCpuPerformancePercent: z.number().nullable(),
  testMaxCpuCores: z.number().nullable(),
  maxConcurrency: z.number().nullable(),
  maxConcurrentTestRuns: z.number().nullable(),
});

export type PerformancePreset = z.infer<typeof performancePresetSchema>;

export const performanceScheduleRuleSchema = z.object({
  id: z.string(),
  name: z.string(),
  enabled: z.boolean(),
  presetId: z.string(),
  daysOfWeek: z.array(z.number()),
  timeOfDay: z.string(),
  notifyOnTrigger: z.boolean(),
  lastTriggeredAtUtc: z.string().nullable(),
});

export type PerformanceScheduleRule = z.infer<typeof performanceScheduleRuleSchema>;

export const performancePlanEventSchema = z.object({
  eventId: z.string(),
  triggeredAtUtc: z.string(),
  triggerSource: z.string(),
  presetId: z.string(),
  presetName: z.string(),
  succeeded: z.boolean(),
  summary: z.string(),
  errorMessage: z.string().nullable(),
});

export type PerformancePlanEvent = z.infer<typeof performancePlanEventSchema>;

export const performanceNextTriggerSchema = z.object({
  ruleId: z.string(),
  ruleName: z.string(),
  presetId: z.string(),
  presetName: z.string(),
  displayText: z.string(),
});

export const performancePlanSnapshotSchema = z.object({
  enabled: z.boolean(),
  currentMaxCpuPerformancePercent: z.number().nullable(),
  cpuControlSupported: z.boolean(),
  systemNotificationSupported: z.boolean(),
  activePresetId: z.string().nullable(),
  activePresetName: z.string().nullable(),
  nextTrigger: performanceNextTriggerSchema.nullable(),
  presets: z.array(performancePresetSchema),
  rules: z.array(performanceScheduleRuleSchema),
  recentEvents: z.array(performancePlanEventSchema),
});

export type PerformancePlanSnapshot = z.infer<typeof performancePlanSnapshotSchema>;

export const boardAdapterSchema = z.object({
  name: z.string(),
  displayName: z.string(),
  isAvailable: z.boolean(),
  statusSummary: z.string(),
  supportsLiveProbe: z.boolean(),
  supportsDynamicModelSync: z.boolean(),
});

export type BoardAdapter = z.infer<typeof boardAdapterSchema>;

export const boardModelOptionSchema = z.object({
  modelId: z.string(),
  displayName: z.string(),
  description: z.string(),
  isCustom: z.boolean(),
});

export type BoardModelOption = z.infer<typeof boardModelOptionSchema>;

export const createTaskInputSchema = z.object({
  title: z.string(),
  description: z.string(),
  executionMode: z.enum(CREATABLE_EXECUTION_MODES),
  workflowId: z.string().nullable().optional(),
  clearWorkflowId: z.boolean().optional(),
  workflowInputs: z.record(z.string(), z.string()).nullable().optional(),
  clearWorkflowInputs: z.boolean().optional(),
  priority: z.number(),
  autoMerge: z.boolean(),
  adapterName: z.string(),
  model: z.string(),
  verifyPreset: z.string().optional(),
  parentTaskId: z.number().nullable().optional(),
  dependencyIds: z.array(z.number()).optional(),
  tagIds: z.array(z.number()).optional(),
  requireWalkthrough: z.boolean().optional(),
  publishImmediately: z.boolean(),
});

export type CreateTaskInput = z.infer<typeof createTaskInputSchema>;

export const boardRepositorySummarySchema = z.object({
  id: z.string(),
  name: z.string(),
  path: z.string(),
  baseBranch: z.string(),
  isActive: z.boolean(),
  activeTaskCount: z.number(),
  runningTaskCount: z.number(),
  mergeQueuedCount: z.number(),
  vcsKind: z.string(),
  requireParentAuditRound: z.boolean().optional(),
});

export type BoardRepositorySummary = z.infer<typeof boardRepositorySummarySchema>;

export const userBoardConfigSchema = z.object({
  defaultAdapter: z.string(),
  defaultModel: z.string(),
  defaultWorktreeRoot: z.string(),
  updateFeedUrl: z.string().optional(),
  effectiveUpdateFeedUrl: z.string().optional(),
});

export type UserBoardConfig = z.infer<typeof userBoardConfigSchema>;

export const updateInstallModeSchema = z.enum(["ReleaseBundle", "GitSource"]);
export type UpdateInstallMode = z.infer<typeof updateInstallModeSchema>;

export const updateOperationStateSchema = z.enum([
  "Idle",
  "Checking",
  "Downloading",
  "Verifying",
  "Extracting",
  "Pulling",
  "Draining",
  "Switching",
  "Failed",
]);
export type UpdateOperationState = z.infer<typeof updateOperationStateSchema>;

export const updateCheckResultSchema = z.object({
  checkedAtUtc: z.string(),
  hasUpdate: z.boolean(),
  canApply: z.boolean(),
  blockedReason: z.string().nullable(),
  currentVersion: z.string(),
  latestVersion: z.string(),
  latestCommit: z.string().nullable(),
  publishedAtUtc: z.string().nullable(),
  releaseNotes: z.string(),
  assetSizeBytes: z.number().nullable(),
  behindCount: z.number(),
  aheadCount: z.number(),
  dirtyFileCount: z.number(),
  gitBranch: z.string().nullable(),
  gitUpstream: z.string().nullable(),
});
export type UpdateCheckResult = z.infer<typeof updateCheckResultSchema>;

export const lastUpdateResultSchema = z.object({
  finishedAtUtc: z.string(),
  succeeded: z.boolean(),
  rolledBack: z.boolean(),
  fromVersion: z.string(),
  toVersion: z.string(),
  installMode: updateInstallModeSchema,
  message: z.string(),
});
export type LastUpdateResult = z.infer<typeof lastUpdateResultSchema>;

export const updateStatusSchema = z.object({
  bootId: z.string(),
  installMode: updateInstallModeSchema,
  currentVersion: z.string(),
  currentCommit: z.string(),
  builtAtUtc: z.string().nullable(),
  installDirectory: z.string(),
  defaultFeedUrl: z.string(),
  configuredFeedUrl: z.string(),
  effectiveFeedUrl: z.string(),
  gitBranch: z.string().nullable(),
  gitUpstream: z.string().nullable(),
  lastCheck: updateCheckResultSchema.nullable(),
  state: updateOperationStateSchema,
  stageMessage: z.string(),
  progressPercent: z.number().nullable(),
  downloadedBytes: z.number(),
  totalBytes: z.number().nullable(),
  bytesPerSecond: z.number().nullable(),
  targetVersion: z.string().nullable(),
  errorMessage: z.string().nullable(),
  activeMergeCount: z.number(),
  activeTestCount: z.number(),
  lastResult: lastUpdateResultSchema.nullable(),
});
export type UpdateStatus = z.infer<typeof updateStatusSchema>;

export const boardSnapshotInputSchema = z.object({
  search: z.string().optional(),
  tagIds: z.array(z.number()).optional(),
  includeChildTags: z.boolean().optional(),
  fromUtc: z.string().optional(),
  toUtc: z.string().optional(),
  filterTerminalOnly: z.boolean().optional(),
  includeArchived: z.boolean().optional(),
});

export type BoardSnapshotInput = z.infer<typeof boardSnapshotInputSchema>;

export const boardActivityEventSchema = z.object({
  seq: z.number(),
  repoId: z.string(),
  taskId: z.number().nullable().optional(),
  revision: z.number().nullable().optional(),
  actorKind: z.string(),
  eventKind: z.string(),
  targetType: z.string(),
  targetId: z.string().nullable().optional(),
  summary: z.string(),
  atUtc: z.string(),
});

export type BoardActivityEvent = z.infer<typeof boardActivityEventSchema>;

export const boardSnapshotOutputSchema = z.object({
  online: z.boolean(),
  hasActiveRepository: z.boolean(),
  activeRepositoryId: z.string().nullable(),
  latestActivitySeq: z.number().optional(),
  boardRevision: z.number().optional(),
  recentActivities: z.array(boardActivityEventSchema).optional(),
  repositories: z.array(boardRepositorySummarySchema),
  userConfig: userBoardConfigSchema.nullable(),
  serverUrl: z.string(),
  error: z.string().nullable(),
  repositoryName: z.string(),
  baseBranch: z.string(),
  activeSlotCount: z.number(),
  maxConcurrency: z.number(),
  maxConcurrentTestRuns: z.number(),
  testMaxCpuCores: z.number(),
  totalLogicalProcessors: z.number(),
  dispatchPaused: z.boolean(),
  queuesPaused: z.boolean(),
  hibernateActive: z.boolean().optional(),
  userPausedTaskCount: z.number().optional(),
  activeTotalTaskCount: z.number(),
  archivedTaskCount: z.number(),
  activeMergeTaskId: z.number().nullable(),
  mergeLockTaskId: z.number().nullable(),
  mergeQueuedCount: z.number(),
  activeTestTaskId: z.number().nullable(),
  activeTestCount: z.number(),
  testQueuedCount: z.number(),
  defaultAdapter: z.string(),
  defaultModel: z.string(),
  autoMergeByDefault: z.boolean(),
  requireWalkthroughByDefault: z.boolean(),
  requireParentAuditRound: z.boolean(),
  verifyPresets: z.array(z.string()),
  adapters: z.array(boardAdapterSchema),
  modelsByAdapter: z.record(z.string(), z.array(boardModelOptionSchema)),
  tasks: z.array(boardTaskSchema),
  tags: z.array(boardTagSchema),
  scheduledTasks: z.array(scheduledTaskSchema),
  unreadMessageCounts: z.record(z.string(), z.number()),
  staleSessionTaskIds: z.array(z.number()),
  subtaskProgressByTaskId: z.record(z.string(), subtaskProgressSchema),
  statusEnteredAtUtcByTaskId: z.record(z.string(), z.string()),
  workflowRunStatusByTaskId: z.record(z.string(), z.string()).optional(),
  mergeQueue: mergeQueueSnapshotSchema.nullable(),
  testQueue: testQueueSnapshotSchema.nullable(),
  performancePlan: performancePlanSnapshotSchema.nullable(),
});

export type BoardSnapshotOutput = z.infer<typeof boardSnapshotOutputSchema>;

export const taskMessageSchema = z.object({
  id: z.number(),
  senderRole: z.string(),
  kind: z.string(),
  content: z.string(),
  createdAtUtc: z.string(),
  readAtUtc: z.string().nullable(),
  ackedAtUtc: z.string().nullable(),
});

export type TaskMessage = z.infer<typeof taskMessageSchema>;

export const taskStorageFileSchema = z.object({
  relativePath: z.string(),
  fileName: z.string(),
  sizeBytes: z.number(),
  isMarkdown: z.boolean(),
  isText: z.boolean(),
  isImage: z.boolean(),
  role: z.string(),
  updatedAtUtc: z.string(),
});

export type TaskStorageFile = z.infer<typeof taskStorageFileSchema>;

export const taskEventSchema = z.object({
  kind: z.string(),
  message: z.string(),
  detail: z.string().nullable(),
  createdAtUtc: z.string(),
});

export type TaskEvent = z.infer<typeof taskEventSchema>;

export const taskStageSpanSchema = z.object({
  status: z.string(),
  startedAtUtc: z.string(),
  endedAtUtc: z.string().nullable(),
  attempt: z.number(),
});

export type TaskStageSpan = z.infer<typeof taskStageSpanSchema>;

export const scopeRevisionStatusSchema = z
  .enum(["Approved", "Pending", "Rejected", "Superseded"])
  .or(z.string());

export type ScopeRevisionStatus = z.infer<typeof scopeRevisionStatusSchema>;

export const mergeFailureKindSchema = z
  .enum([
    "None",
    "RebaseConflict",
    "VerifyFailed",
    "PushRejected",
    "WorkspaceInvalid",
    "InternalError",
    "DeliveryVerificationFailed",
    "TransientNetworkFailed",
  ])
  .or(z.string());

export type MergeFailureKind = z.infer<typeof mergeFailureKindSchema>;

export const taskScopeRevisionSchema = z.object({
  id: z.number(),
  taskId: z.number(),
  revision: z.number(),
  addedPaths: z.array(z.string()),
  cumulativePaths: z.array(z.string()),
  approvedBy: z.string().nullable().optional(),
  approvalSource: z.string().nullable().optional(),
  approvalText: z.string().nullable().optional(),
  reason: z.string().nullable().optional(),
  status: scopeRevisionStatusSchema,
  isExcludedOverride: z.boolean().optional(),
  createdAtUtc: z.string(),
});

export type TaskScopeRevision = z.infer<typeof taskScopeRevisionSchema>;

export const taskGovernanceSummarySchema = z.object({
  planVersion: z.number(),
  planSha256: z.string().nullable().optional(),
  scopeRevision: z.number(),
  allowedScopeCount: z.number(),
  excludedScopeCount: z.number(),
  pendingExpandCount: z.number(),
  latestReviewVerdict: z.string(),
  latestReviewStale: z.boolean(),
  deliveredByteVerified: z.boolean(),
  requireParentAuditRound: z.boolean(),
  parentAuditRoundCount: z.number(),
  latestParentAuditVerdict: z.string(),
  latestParentAuditorId: z.string().nullable().optional(),
  latestParentAuditReportPath: z.string().nullable().optional(),
  parentAuditStale: z.boolean(),
});

export type TaskGovernanceSummary = z.infer<typeof taskGovernanceSummarySchema>;

export const taskGovernanceDetailSchema = z.object({
  taskId: z.number(),
  taskRevision: z.number().optional(),
  scopeEnforcement: z.string().optional(),
  reviewPolicy: z.string().optional(),
  allowAgentSelfExpandScope: z.boolean().optional(),
  cumulativeAllowedScopes: z.array(z.string()),
  excludedScopes: z.array(z.string()),
  scopeRevisions: z.array(taskScopeRevisionSchema),
  pendingScopeRevisions: z.array(taskScopeRevisionSchema).optional(),
});

export type TaskGovernanceDetail = z.infer<typeof taskGovernanceDetailSchema>;

export const taskDetailOutputSchema = z.object({
  ok: z.boolean(),
  error: z.string().nullable(),
  task: boardTaskSchema.nullable(),
  parentTask: boardTaskSchema.nullable(),
  subtasks: z.array(boardTaskSchema),
  subtaskProgress: subtaskProgressSchema.nullable(),
  tags: z.array(boardTagSchema),
  prerequisites: z.array(
    z.object({
      taskId: z.number(),
      title: z.string(),
      status: z.string(),
      mergedCommitHash: z.string().nullable(),
    }),
  ),
  dependents: z.array(boardTaskSchema),
  events: z.array(taskEventSchema),
  stageSpans: z.array(taskStageSpanSchema),
  messages: z.array(taskMessageSchema),
  workspaceFiles: z.array(taskStorageFileSchema),
  unreadMessageCount: z.number(),
  sessionOpenHint: z.string(),
  liveSessionState: z.string().nullable(),
  isStaleSession: z.boolean(),
  pendingMergeRetry: z.boolean(),
  latestTestRun: testRunRecordSchema.nullable(),
  governance: taskGovernanceSummarySchema.nullable().optional(),
});

export type TaskDetailOutput = z.infer<typeof taskDetailOutputSchema>;

export const timelineReportSchema = z.object({
  windowStartUtc: z.string(),
  windowEndUtc: z.string(),
  maxConcurrency: z.number(),
  peakActiveConcurrency: z.number(),
  averageActiveConcurrency: z.number(),
  excludedArchivedTaskCount: z.number(),
  stageSummaries: z.array(
    z.object({
      status: z.string(),
      spanCount: z.number(),
      totalSeconds: z.number(),
      averageSeconds: z.number(),
      maxSeconds: z.number(),
    }),
  ),
  tasks: z.array(
    z.object({
      taskId: z.number(),
      parentTaskId: z.number().nullable(),
      title: z.string(),
      currentStatus: z.string(),
      model: z.string(),
      tagIds: z.array(z.number()),
      createdAtUtc: z.string(),
      completedAtUtc: z.string().nullable(),
      spans: z.array(taskStageSpanSchema),
    }),
  ),
});

export type TimelineReport = z.infer<typeof timelineReportSchema>;

export const taskCommitInspectionSchema = z.object({
  taskId: z.number(),
  branchName: z.string().nullable(),
  worktreePath: z.string().nullable(),
  worktreeExists: z.boolean(),
  branchExists: z.boolean(),
  baseRef: z.string().nullable(),
  aheadCount: z.number(),
  behindCount: z.number(),
  mergedCommitHash: z.string().nullable(),
  deliveredBranchHash: z.string().nullable(),
  dirtyFiles: z.array(z.string()),
  commits: z.array(
    z.object({
      shortHash: z.string(),
      subject: z.string(),
      author: z.string(),
      committedAtUtc: z.string(),
    }),
  ),
  diffStat: z.string().nullable(),
  note: z.string().nullable(),
});

export type TaskCommitInspection = z.infer<typeof taskCommitInspectionSchema>;

export const workflowSummarySchema = z.object({
  canonicalRef: z.string(),
  bareId: z.string(),
  layer: z.string(),
  kind: z.string(),
  name: z.string(),
  description: z.string(),
  isReadOnly: z.boolean(),
  sourceSha256: z.string(),
  hasCommandVerify: z.boolean(),
  shadowedBy: z.string().nullable().optional(),
  filePath: z.string().nullable().optional(),
});

export type WorkflowSummary = z.infer<typeof workflowSummarySchema>;

export const workflowInputDefinitionSchema = z.object({
  type: z.string().optional(),
  required: z.boolean().optional(),
  default: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
});

export type WorkflowInputDefinition = z.infer<typeof workflowInputDefinitionSchema>;

export const workflowCheckItemSchema = z.object({
  kind: z.string(),
  description: z.string().nullable().optional(),
  artifactPath: z.string().nullable().optional(),
  pathScope: z.string().nullable().optional(),
  nonEmpty: z.boolean().nullable().optional(),
  minBytes: z.number().nullable().optional(),
  maxBytes: z.number().nullable().optional(),
  containsRegex: z.string().nullable().optional(),
  notContainsRegex: z.string().nullable().optional(),
  verdictField: z.string().nullable().optional(),
  passValues: z.array(z.string()).optional(),
  failValues: z.array(z.string()).optional(),
  maxBlockingFindings: z.number().nullable().optional(),
  againstStepId: z.string().nullable().optional(),
  stepIds: z.array(z.string()).optional(),
  requireDistinctReviewers: z.boolean().nullable().optional(),
  requireCandidateMatch: z.boolean().nullable().optional(),
  requireCandidateMatchMode: z.union([z.string(), z.boolean(), z.number()]).nullable().optional(),
  verifyPreset: z.string().nullable().optional(),
  expression: z.string().nullable().optional(),
});

export type WorkflowCheckItem = z.infer<typeof workflowCheckItemSchema>;

export const workflowExitConditionsSchema = z.object({
  match: z.string().nullable().optional(),
  maxRejections: z.number().nullable().optional(),
  checks: z.array(workflowCheckItemSchema).optional(),
});

export type WorkflowExitConditions = z.infer<typeof workflowExitConditionsSchema>;

export const workflowKnowledgeSpecSchema = z.object({
  enabled: z.boolean().nullable().optional(),
  sourceKind: z.string().nullable().optional(),
  category: z.string().nullable().optional(),
  scope: z.string().nullable().optional(),
  mode: z.string().nullable().optional(),
  maxItems: z.number().nullable().optional(),
  maxBytes: z.number().nullable().optional(),
  query: z.string().nullable().optional(),
});

export type WorkflowKnowledgeSpec = z.infer<typeof workflowKnowledgeSpecSchema>;

export const workflowContextPrefixSpecSchema = z.object({
  files: z.array(z.string()).optional(),
  maxBytes: z.number().nullable().optional(),
  includeMissingHint: z.boolean().nullable().optional(),
});

export type WorkflowContextPrefixSpec = z.infer<typeof workflowContextPrefixSpecSchema>;

export const workflowBudgetsSpecSchema = z.object({
  maxTotalTokens: z.union([z.string(), z.number()]).nullable().optional(),
  maxEstimatedCostUsd: z.union([z.string(), z.number()]).nullable().optional(),
  onBudgetExceeded: z.string().nullable().optional(),
});

export type WorkflowBudgetsSpec = z.infer<typeof workflowBudgetsSpecSchema>;

export const workflowCompiledBudgetsSchema = z.object({
  maxTotalTokensTemplate: z.string().nullable().optional(),
  maxEstimatedCostUsdTemplate: z.string().nullable().optional(),
  maxTotalTokens: z.union([z.string(), z.number()]).nullable().optional(),
  maxEstimatedCostUsd: z.union([z.string(), z.number()]).nullable().optional(),
  onBudgetExceeded: z.string().nullable().optional(),
});

export type WorkflowCompiledBudgets = z.infer<typeof workflowCompiledBudgetsSchema>;

export const workflowArtifactSpecSchema = z.object({
  path: z.string(),
  required: z.boolean().optional(),
  role: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
});

export type WorkflowArtifactSpec = z.infer<typeof workflowArtifactSpecSchema>;

export const workflowDecisionBranchSchema = z.object({
  name: z.string(),
  target: z.string(),
  role: z.string().optional(),
  countsTowardLoop: z.boolean().nullable().optional(),
  startsNewRound: z.boolean().optional(),
  description: z.string().nullable().optional(),
});

export type WorkflowDecisionBranch = z.infer<typeof workflowDecisionBranchSchema>;

export const workflowParallelBranchDefinitionSchema = z.object({
  id: z.string(),
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  when: z.string().nullable().optional(),
  workspace: z.string().nullable().optional(),
  session: z.string().nullable().optional(),
  sessionLocalFallback: z.string().nullable().optional(),
  adapter: z.string().nullable().optional(),
  model: z.string().nullable().optional(),
  prompt: z.string().nullable().optional(),
  promptFile: z.string().nullable().optional(),
  skills: z.array(z.string()).optional(),
  knowledge: workflowKnowledgeSpecSchema.nullable().optional(),
  evidenceKind: z.string().nullable().optional(),
  governanceBridge: z.string().nullable().optional(),
  governanceBridgeEnabled: z.string().nullable().optional(),
  outputs: z.array(workflowArtifactSpecSchema).optional(),
  exitConditions: workflowExitConditionsSchema.nullable().optional(),
  includeDiff: z.string().nullable().optional(),
  diffMaxBytes: z.number().nullable().optional(),
});

export type WorkflowParallelBranchDefinition = z.infer<typeof workflowParallelBranchDefinitionSchema>;

export const workflowCheckSpecSchema = z.object({
  artifactPath: z.string().nullable().optional(),
  verdictField: z.string().nullable().optional(),
  passValues: z.array(z.string()).optional(),
  failValues: z.array(z.string()).optional(),
  expression: z.string().nullable().optional(),
  requireCleanCandidate: z.boolean().optional(),
  requireCandidateMatch: z.boolean().optional(),
  match: z.string().nullable().optional(),
  checks: z.array(workflowCheckItemSchema).optional(),
});

export const workflowStepDefinitionSchema = z.object({
  id: z.string(),
  title: z.string().nullable().optional(),
  kind: z.string().optional(),
  description: z.string().nullable().optional(),
  when: z.string().nullable().optional(),
  maxIterations: z.number().nullable().optional(),
  onMaxIterations: z.string().nullable().optional(),
  checkpoint: z.string().nullable().optional(),
  checkpointLabel: z.string().nullable().optional(),
  includeDiff: z.string().nullable().optional(),
  diffMaxBytes: z.number().nullable().optional(),
  resourceLock: z.string().nullable().optional(),
  joinMode: z.string().nullable().optional(),
  join: z.string().nullable().optional(),
  parallelBranches: z.array(workflowParallelBranchDefinitionSchema).optional(),
  parallel: z.array(workflowParallelBranchDefinitionSchema).optional(),
  workspace: z.string().nullable().optional(),
  session: z.string().nullable().optional(),
  sessionLocalFallback: z.string().nullable().optional(),
  adapter: z.string().nullable().optional(),
  model: z.string().nullable().optional(),
  prompt: z.string().nullable().optional(),
  promptFile: z.string().nullable().optional(),
  skills: z.array(z.string()).optional(),
  knowledge: workflowKnowledgeSpecSchema.nullable().optional(),
  evidenceKind: z.string().nullable().optional(),
  governanceBridge: z.string().nullable().optional(),
  governanceBridgeEnabled: z.string().nullable().optional(),
  preserveProposedScopes: z.boolean().optional(),
  outputs: z.array(workflowArtifactSpecSchema).optional(),
  exitConditions: workflowExitConditionsSchema.nullable().optional(),
  next: z.string().nullable().optional(),
  startsNewRound: z.boolean().optional(),
  artifactPaths: z.array(z.string()).optional(),
  onApprove: z.string().nullable().optional(),
  onReject: z.string().nullable().optional(),
  requireNoteOnReject: z.boolean().optional(),
  mode: z.string().nullable().optional(),
  verifyMode: z.string().nullable().optional(),
  verifyPreset: z.string().nullable().optional(),
  testTarget: z.string().nullable().optional(),
  filter: z.string().nullable().optional(),
  command: z.string().nullable().optional(),
  executable: z.string().nullable().optional(),
  args: z.array(z.string()).optional(),
  workingDirectory: z.string().nullable().optional(),
  timeoutSeconds: z.number().nullable().optional(),
  requireCleanCandidate: z.boolean().nullable().optional(),
  checkPreset: z.string().nullable().optional(),
  check: workflowCheckSpecSchema.nullable().optional(),
  match: z.string().nullable().optional(),
  checks: z.array(workflowCheckItemSchema).optional(),
  onPass: z.string().nullable().optional(),
  onFail: z.string().nullable().optional(),
  branches: z.array(workflowDecisionBranchSchema).optional(),
  deliverMode: z.string().nullable().optional(),
  publishMode: z.string().nullable().optional(),
  targetBranch: z.string().nullable().optional(),
  pushBranch: z.boolean().nullable().optional(),
  remoteBranch: z.string().nullable().optional(),
  summaryTemplate: z.string().nullable().optional(),
  walkthroughPath: z.string().nullable().optional(),
  onMergeFail: z.string().nullable().optional(),
  uses: z.string().nullable().optional(),
  with: z.record(z.string(), z.string()).optional(),
  exits: z.record(z.string(), z.string()).optional(),
});

export type WorkflowStepDefinition = z.infer<typeof workflowStepDefinitionSchema>;

export const workflowDefaultsSpecSchema = z.object({
  adapter: z.string().nullable().optional(),
  model: z.string().nullable().optional(),
  workspace: z.string().nullable().optional(),
  session: z.string().nullable().optional(),
  sessionLocalFallback: z.string().nullable().optional(),
  verifyPreset: z.string().nullable().optional(),
  skills: z.array(z.string()).optional(),
  knowledge: workflowKnowledgeSpecSchema.nullable().optional(),
});

export const workflowDefinitionSchema = z.object({
  schemaVersion: z.number().optional(),
  id: z.string(),
  name: z.string().optional(),
  description: z.string().optional(),
  kind: z.string().optional(),
  entry: z.string().optional(),
  maxTotalSteps: z.number().nullable().optional(),
  inputs: z.record(z.string(), workflowInputDefinitionSchema).optional(),
  exits: z.array(z.string()).optional(),
  contextPrefix: workflowContextPrefixSpecSchema.nullable().optional(),
  budgets: workflowBudgetsSpecSchema.nullable().optional(),
  defaults: workflowDefaultsSpecSchema.nullable().optional(),
  steps: z.array(workflowStepDefinitionSchema).optional(),
});

export type WorkflowDefinition = z.infer<typeof workflowDefinitionSchema>;

export const workflowGraphNodeSchema = z.object({
  id: z.string(),
  label: z.string(),
  kind: z.string(),
  subflowInstanceId: z.string().nullable().optional(),
  subflowDomainId: z.string().nullable().optional(),
  workspace: z.string().nullable().optional(),
  session: z.string().nullable().optional(),
  verifyMode: z.string().nullable().optional(),
  deliverMode: z.string().nullable().optional(),
  publishMode: z.string().nullable().optional(),
  maxIterations: z.number().nullable().optional(),
  onMaxIterations: z.string().nullable().optional(),
  localStepId: z.string().nullable().optional(),
  title: z.string().nullable().optional(),
  subflowStack: z.array(z.string()).optional(),
  isEntry: z.boolean().optional(),
  isTerminal: z.boolean().optional(),
  evidenceKind: z.string().nullable().optional(),
  governanceBridge: z.string().nullable().optional(),
  inDegree: z.number().optional(),
  outDegree: z.number().optional(),
  when: z.string().nullable().optional(),
  joinMode: z.string().nullable().optional(),
  parallelBranchIds: z.array(z.string()).optional(),
  checkpoint: z.string().nullable().optional(),
  includeDiff: z.string().nullable().optional(),
  resourceLock: z.string().nullable().optional(),
});

export type WorkflowGraphNode = z.infer<typeof workflowGraphNodeSchema>;

export const workflowLoopBoundarySchema = z.object({
  stepId: z.string(),
  subflowDomainId: z.string().nullable().optional(),
  loopKey: z.string().nullable().optional(),
  maxIterations: z.number(),
  onMaxIterations: z.string().nullable().optional(),
  boundedEdgeTargets: z.array(z.string()).optional(),
  cycleStepIds: z.array(z.string()).optional(),
});

export const workflowSubflowDomainPreviewSchema = z.object({
  domainId: z.string(),
  parentDomainId: z.string().nullable().optional(),
  subflowRef: z.string(),
  entryStepId: z.string(),
  stepIds: z.array(z.string()),
  exitMappings: z.record(z.string(), z.string()).optional(),
});

export type WorkflowSubflowDomainPreview = z.infer<typeof workflowSubflowDomainPreviewSchema>;

export const workflowGraphEdgeSchema = z.object({
  fromStepId: z.string(),
  toStepId: z.string(),
  kind: z.string(),
  branchName: z.string().nullable().optional(),
  decisionRole: z.string().nullable().optional(),
  isLoopEdge: z.boolean().optional(),
  isBoundedLoopEdge: z.boolean().optional(),
  crossesSubflowExit: z.boolean().optional(),
  sourceSubflowExit: z.string().nullable().optional(),
  isTerminalTarget: z.boolean().optional(),
  maxIterations: z.number().nullable().optional(),
  startsNewRound: z.boolean().optional(),
});

export type WorkflowGraphEdge = z.infer<typeof workflowGraphEdgeSchema>;

export const workflowGraphPreviewSchema = z.object({
  workflowId: z.string(),
  name: z.string(),
  kind: z.string(),
  entryStepId: z.string(),
  maxTotalSteps: z.number(),
  hasCommandVerify: z.boolean(),
  nodes: z.array(workflowGraphNodeSchema),
  edges: z.array(workflowGraphEdgeSchema).optional(),
  loopBoundaries: z.array(workflowLoopBoundarySchema),
  subflowDomains: z.array(workflowSubflowDomainPreviewSchema).optional(),
  terminalTargets: z.array(z.string()).optional(),
  mermaid: z.string().optional(),
  nodeCount: z.number().optional(),
  edgeCount: z.number().optional(),
  subflowDomainCount: z.number().optional(),
  loopBoundaryCount: z.number().optional(),
  budgets: workflowCompiledBudgetsSchema.nullable().optional(),
  contextPrefix: workflowContextPrefixSpecSchema.nullable().optional(),
});

export type WorkflowGraphPreview = z.infer<typeof workflowGraphPreviewSchema>;

export const workflowDiagnosticSchema = z.object({
  severity: z.string().optional(),
  isWarning: z.boolean().optional(),
  code: z.string(),
  message: z.string(),
  stepId: z.string().nullable().optional(),
});

export type WorkflowDiagnostic = z.infer<typeof workflowDiagnosticSchema>;

export const workflowItemSchema = workflowSummarySchema.extend({
  yamlContent: z.string().nullable().optional(),
  definition: workflowDefinitionSchema.nullable().optional(),
  hasComments: z.boolean().optional(),
  valid: z.boolean().optional(),
  hasCheckPresetVerify: z.boolean().optional(),
  diagnostics: z.array(workflowDiagnosticSchema).optional(),
  preview: workflowGraphPreviewSchema.nullable().optional(),
});

export type WorkflowItem = z.infer<typeof workflowItemSchema>;

export const workflowPreviewGraphOutputSchema = z.object({
  valid: z.boolean(),
  hasCommandVerify: z.boolean().optional(),
  diagnostics: z.array(workflowDiagnosticSchema),
  mermaid: z.string().nullable().optional(),
  graph: workflowGraphPreviewSchema.nullable().optional(),
});

export type WorkflowPreviewGraphOutput = z.infer<typeof workflowPreviewGraphOutputSchema>;

export const workflowValidateOutputSchema = z.object({
  valid: z.boolean(),
  hasCommandVerify: z.boolean().optional(),
  sessionLocalCompatible: z.boolean().optional(),
  workflowId: z.string().nullable().optional(),
  diagnostics: z.array(workflowDiagnosticSchema),
  sessionLocalDiagnostics: z.array(workflowDiagnosticSchema).optional(),
  preview: workflowGraphPreviewSchema.nullable().optional(),
});

export type WorkflowValidateOutput = z.infer<typeof workflowValidateOutputSchema>;

export const workflowRunSummarySchema = z.object({
  runId: z.string(),
  carrierKind: z.string(),
  taskId: z.number().nullable().optional(),
  repoId: z.string().nullable().optional(),
  workflowId: z.string(),
  workflowName: z.string(),
  workflowSourceSha256: z.string(),
  status: z.string(),
  isTerminal: z.boolean().optional(),
  waitingApproval: z.boolean().optional(),
  currentStepId: z.string().nullable().optional(),
  currentExecutionId: z.string().nullable().optional(),
  activeSubflowDomainId: z.string().nullable().optional(),
  totalStepsExecuted: z.number(),
  loopDomainIterations: z.record(z.string(), z.number()),
  currentRound: z.number().optional(),
  totalInputTokens: z.number().optional(),
  totalOutputTokens: z.number().optional(),
  totalCachedTokens: z.number().optional(),
  totalEstimatedCostUsd: z.number().optional(),
  budgetExceededTriggered: z.boolean().optional(),
  outcomeSummary: z.string().nullable().optional(),
  lastError: z.string().nullable().optional(),
  createdAtUtc: z.string(),
  updatedAtUtc: z.string(),
  completedAtUtc: z.string().nullable().optional(),
});

export type WorkflowRunSummary = z.infer<typeof workflowRunSummarySchema>;

export const workflowStepExecutionSchema = z.object({
  executionId: z.string(),
  sequence: z.number(),
  stepId: z.string(),
  stepKind: z.string(),
  subflowInstanceId: z.string().nullable().optional(),
  subflowDomainId: z.string().nullable().optional(),
  parentExecutionId: z.string().nullable().optional(),
  parallelBranchId: z.string().nullable().optional(),
  roundIndex: z.number().optional(),
  globalAttempt: z.number(),
  loopIteration: z.number(),
  status: z.string(),
  adapterName: z.string().nullable().optional(),
  model: z.string().nullable().optional(),
  durationSeconds: z.number().nullable().optional(),
  inputTokens: z.number().nullable().optional(),
  outputTokens: z.number().nullable().optional(),
  cachedTokens: z.number().nullable().optional(),
  estimatedCostUsd: z.number().nullable().optional(),
  skillsUsed: z.array(z.string()).optional(),
  advanceRejectionCount: z.number().nullable().optional(),
  verdict: z.string().nullable().optional(),
  nextStepId: z.string().nullable().optional(),
  transitionEdgeKind: z.string().nullable().optional(),
  summary: z.string().nullable().optional(),
  artifactPath: z.string().nullable().optional(),
  beforeCheckpointId: z.string().nullable().optional(),
  afterCheckpointId: z.string().nullable().optional(),
  error: z.string().nullable().optional(),
  startedAtUtc: z.string(),
  endedAtUtc: z.string().nullable().optional(),
});

export type WorkflowStepExecution = z.infer<typeof workflowStepExecutionSchema>;

export const workflowStepAnalyticsSchema = z.object({
  stepId: z.string(),
  stepKind: z.string(),
  runCount: z.number(),
  executionCount: z.number(),
  completedCount: z.number(),
  failedCount: z.number(),
  skippedCount: z.number(),
  passCount: z.number(),
  passRate: z.number(),
  averageAttempts: z.number(),
  loopTriggerCount: z.number(),
  loopTriggerRate: z.number(),
  maxIterationsHitCount: z.number(),
  escalationCount: z.number(),
  escalationRate: z.number(),
  totalAdvanceRejections: z.number(),
  averageDurationSeconds: z.number().nullable().optional(),
  totalInputTokens: z.number(),
  totalOutputTokens: z.number(),
  totalCachedTokens: z.number(),
  totalEstimatedCostUsd: z.number(),
});

export type WorkflowStepAnalytics = z.infer<typeof workflowStepAnalyticsSchema>;

export const workflowModelUsageSummarySchema = z.object({
  adapterName: z.string(),
  model: z.string(),
  stepExecutionCount: z.number(),
  inputTokens: z.number(),
  outputTokens: z.number(),
  cachedTokens: z.number(),
  estimatedCostUsd: z.number(),
});

export type WorkflowModelUsageSummary = z.infer<typeof workflowModelUsageSummarySchema>;

export const workflowRoundAnalyticsSchema = z.object({
  roundIndex: z.number(),
  stepExecutionCount: z.number(),
  durationSeconds: z.number().nullable().optional(),
  inputTokens: z.number(),
  outputTokens: z.number(),
  cachedTokens: z.number(),
  estimatedCostUsd: z.number(),
  cacheHitRate: z.number().nullable().optional(),
  metrics: z.record(z.string(), z.number()),
  metricDeltas: z.record(z.string(), z.number()),
  metricGainPerMillionTokens: z.record(z.string(), z.number().nullable()),
  startCheckpointId: z.string().nullable().optional(),
  endCheckpointId: z.string().nullable().optional(),
});

export type WorkflowRoundAnalytics = z.infer<typeof workflowRoundAnalyticsSchema>;

export const workflowAnalyticsResultSchema = z.object({
  workflowIdFilter: z.string().nullable().optional(),
  totalRuns: z.number(),
  completedRuns: z.number(),
  failedRuns: z.number(),
  escalatedRuns: z.number(),
  cancelledRuns: z.number(),
  activeRuns: z.number(),
  completionRate: z.number(),
  escalationRate: z.number(),
  averageDurationSeconds: z.number().nullable().optional(),
  totalInputTokens: z.number(),
  totalOutputTokens: z.number(),
  totalCachedTokens: z.number(),
  totalEstimatedCostUsd: z.number(),
  steps: z.array(workflowStepAnalyticsSchema),
  modelUsage: z.array(workflowModelUsageSummarySchema),
  rounds: z.array(workflowRoundAnalyticsSchema).nullable().optional(),
});

export type WorkflowAnalyticsResult = z.infer<typeof workflowAnalyticsResultSchema>;

export const vcsCheckpointInfoSchema = z.object({
  checkpointId: z.string(),
  label: z.string().nullable().optional(),
  createdAtUtc: z.string(),
  vcsKind: z.string(),
  isolationMode: z.string(),
  baselineId: z.string(),
  gitHeadCommit: z.string().nullable().optional(),
  fingerprint: z.string(),
  changedFileCount: z.number(),
  totalDeltaBytes: z.number(),
  changedPaths: z.array(z.string()),
});

export type VcsCheckpointInfo = z.infer<typeof vcsCheckpointInfoSchema>;

export const vcsCheckpointFileLineChangeSchema = z.object({
  relativePath: z.string(),
  changeKind: z.string(),
  isBinary: z.boolean(),
  addedLines: z.number(),
  removedLines: z.number(),
  changedLineRanges: z.array(z.string()),
});

export type VcsCheckpointFileLineChange = z.infer<typeof vcsCheckpointFileLineChangeSchema>;

export const vcsCheckpointDiffResultSchema = z.object({
  taskId: z.number().optional(),
  mode: z.string(),
  fromCheckpointId: z.string().nullable().optional(),
  baselineId: z.string(),
  fromGitHeadCommit: z.string().nullable().optional(),
  currentGitHeadCommit: z.string().nullable().optional(),
  files: z.array(vcsCheckpointFileLineChangeSchema),
  totalAddedLines: z.number(),
  totalRemovedLines: z.number(),
  unifiedDiff: z.string(),
  truncated: z.boolean(),
  maxBytes: z.number(),
});

export type VcsCheckpointDiffResult = z.infer<typeof vcsCheckpointDiffResultSchema>;

export const workflowTraceResultSchema = z.object({
  runId: z.string().nullable().optional(),
  workflowId: z.string().nullable().optional(),
  workflowStepExecutions: z.array(workflowStepExecutionSchema),
});

export type WorkflowTraceResult = z.infer<typeof workflowTraceResultSchema>;

export const workflowPendingApprovalSchema = z.object({
  runId: z.string(),
  waitingApproval: z.boolean().optional(),
  workflowId: z.string().nullable().optional(),
  workflowName: z.string().nullable().optional(),
  stepId: z.string(),
  stepTitle: z.string().nullable().optional(),
  prompt: z.string(),
  requireNoteOnReject: z.boolean().optional(),
  approvalNonce: z.string().nullable().optional(),
  createdAtUtc: z.string(),
  updatedAtUtc: z.string().nullable().optional(),
});

export const workflowCurrentPromptSchema = z.object({
  runId: z.string(),
  taskId: z.number().nullable().optional(),
  repoId: z.string().nullable().optional(),
  workflowId: z.string().optional(),
  workflowName: z.string().optional(),
  status: z.string().optional(),
  isTerminal: z.boolean().optional(),
  waitingApproval: z.boolean().optional(),
  storageDirPath: z.string().nullable().optional(),
  stepId: z.string().nullable().optional(),
  stepTitle: z.string().nullable().optional(),
  stepKind: z.string().nullable().optional(),
  globalAttempt: z.number().nullable().optional(),
  loopIteration: z.number().nullable().optional(),
  effectiveSessionMode: z.string().nullable().optional(),
  prompt: z.string().nullable().optional(),
  fullPrompt: z.string().nullable().optional(),
  outcomeSummary: z.string().nullable().optional(),
  lastError: z.string().nullable().optional(),
});

export type WorkflowCurrentPrompt = z.infer<typeof workflowCurrentPromptSchema>;

export const workflowRunDetailSchema = z.object({
  run: workflowRunSummarySchema,
  maxTotalSteps: z.number().optional(),
  currentPrompt: workflowCurrentPromptSchema.nullable().optional(),
  executions: z.array(workflowStepExecutionSchema),
  pendingApproval: workflowPendingApprovalSchema.nullable().optional(),
});

export type WorkflowRunDetail = z.infer<typeof workflowRunDetailSchema>;

export const boardLogEntrySchema = z.object({
  id: z.number(),
  timestampUtc: z.string(),
  level: z.string(),
  category: z.string(),
  message: z.string(),
  exception: z.string().nullable(),
  taskId: z.number().nullable(),
});

export type BoardLogEntry = z.infer<typeof boardLogEntrySchema>;

export const boardLogFileSchema = z.object({
  kind: z.string(),
  fileName: z.string(),
  fullPath: z.string(),
  sizeBytes: z.number(),
  lastModifiedUtc: z.string(),
});

export type BoardLogFile = z.infer<typeof boardLogFileSchema>;

export const orphanWorktreeSchema = z.object({
  worktreePath: z.string(),
  branchName: z.string().nullable(),
  parsedTaskId: z.number().nullable(),
  reason: z.string(),
});

export type OrphanWorktree = z.infer<typeof orphanWorktreeSchema>;

export const systemStatusSchema = z.object({
  bootId: z.string(),
  pid: z.number(),
  startedAtUtc: z.string(),
  host: z.string(),
  port: z.number(),
  serverUrl: z.string(),
  isDaemon: z.boolean(),
  installMode: z.enum(["ReleaseBundle", "GitSource"]),
  version: z.string(),
  loadedRepositoryCount: z.number(),
  runningTaskCount: z.number(),
  activeMergeCount: z.number(),
  activeTestCount: z.number(),
  isUpdating: z.boolean(),
  pendingAction: z.string().nullable(),
});

export type SystemStatus = z.infer<typeof systemStatusSchema>;

export const hibernateSuspendedTaskItemSchema = z.object({
  repoId: z.string(),
  repoName: z.string(),
  taskId: z.number(),
  title: z.string(),
  adapterName: z.string(),
  sessionId: z.string().nullable().optional(),
  previousStatus: z.string(),
  executionMode: z.string(),
  vcsKind: z.string(),
  worktreePath: z.string().nullable().optional(),
  branchName: z.string().nullable().optional(),
  sessionInterrupted: z.boolean(),
  manualStopRequired: z.boolean(),
  note: z.string().nullable().optional(),
});

export type HibernateSuspendedTaskItem = z.infer<typeof hibernateSuspendedTaskItemSchema>;

export const hibernatePendingMergeItemSchema = z.object({
  repoId: z.string(),
  repoName: z.string(),
  taskId: z.number(),
  title: z.string().nullable().optional(),
  message: z.string(),
});

export type HibernatePendingMergeItem = z.infer<typeof hibernatePendingMergeItemSchema>;

export const hibernateManualStopItemSchema = z.object({
  repoId: z.string(),
  repoName: z.string(),
  taskId: z.number(),
  title: z.string(),
  adapterName: z.string(),
  sessionId: z.string(),
  sessionOpenHint: z.string().nullable().optional(),
  reason: z.string(),
});

export type HibernateManualStopItem = z.infer<typeof hibernateManualStopItemSchema>;

export const hibernateOperationReportSchema = z.object({
  safeToShutdown: z.boolean(),
  hibernateActive: z.boolean(),
  scope: z.string(),
  repoId: z.string().nullable().optional(),
  reason: z.string(),
  triggeredBy: z.string(),
  completedAtUtc: z.string(),
  pausedRepoCount: z.number(),
  suspendedTaskCount: z.number(),
  cancelledTestRunCount: z.number(),
  drainedMergeCount: z.number(),
  suspendedTasks: z.array(hibernateSuspendedTaskItemSchema),
  pendingMerges: z.array(hibernatePendingMergeItemSchema),
  manualStopRequired: z.array(hibernateManualStopItemSchema),
  errors: z.array(z.string()),
});

export type HibernateOperationReport = z.infer<typeof hibernateOperationReportSchema>;

export const resumeTaskResultItemSchema = z.object({
  repoId: z.string(),
  repoName: z.string(),
  taskId: z.number(),
  title: z.string(),
  adapterName: z.string(),
  sessionId: z.string().nullable().optional(),
  mode: z.string(),
  note: z.string().nullable().optional(),
});

export type ResumeTaskResultItem = z.infer<typeof resumeTaskResultItemSchema>;

export const resumeOperationReportSchema = z.object({
  scope: z.string(),
  repoId: z.string().nullable().optional(),
  reason: z.string(),
  triggeredBy: z.string(),
  completedAtUtc: z.string(),
  resumedRepoCount: z.number(),
  resumedInPlaceCount: z.number(),
  resumedFreshSessionCount: z.number(),
  deferredByConcurrencyCount: z.number(),
  resumedTasks: z.array(resumeTaskResultItemSchema),
  errors: z.array(z.string()),
});

export type ResumeOperationReport = z.infer<typeof resumeOperationReportSchema>;

export const hibernateRepoStatusItemSchema = z.object({
  repoId: z.string(),
  repoName: z.string(),
  vcsKind: z.string(),
  hibernateActive: z.boolean(),
  dispatchPaused: z.boolean(),
  queuesPaused: z.boolean(),
  userPausedTaskCount: z.number(),
  runningTaskCount: z.number(),
  activeMergeTaskId: z.number().nullable().optional(),
  activeTestCount: z.number(),
});

export type HibernateRepoStatusItem = z.infer<typeof hibernateRepoStatusItemSchema>;

export const hibernateStatusSnapshotSchema = z.object({
  scope: z.string(),
  hibernateActive: z.boolean(),
  allReposHibernated: z.boolean(),
  totalRepoCount: z.number(),
  hibernatedRepoCount: z.number(),
  userPausedTaskCount: z.number(),
  runningTaskCount: z.number(),
  activeMergeCount: z.number(),
  activeTestCount: z.number(),
  safeToShutdown: z.boolean(),
  repositories: z.array(hibernateRepoStatusItemSchema),
  pendingMerges: z.array(hibernatePendingMergeItemSchema).optional(),
  manualStopRequired: z.array(hibernateManualStopItemSchema).optional(),
  lastSuspendReport: hibernateOperationReportSchema.nullable().optional(),
  lastResumeReport: resumeOperationReportSchema.nullable().optional(),
});

export type HibernateStatusSnapshot = z.infer<typeof hibernateStatusSnapshotSchema>;

export const getBoardSnapshotRpc = defineRpc({
  name: "board.snapshot",
  input: boardSnapshotInputSchema,
  output: boardSnapshotOutputSchema,
});

export const getTaskDetailRpc = defineRpc({
  name: "board.task_detail",
  input: z.object({
    taskId: z.number(),
  }),
  output: taskDetailOutputSchema,
});

export const taskSteeringNoteSchema = z.object({
  id: z.number(),
  taskId: z.number(),
  workflowRunId: z.string().nullable().optional(),
  author: z.string(),
  content: z.string(),
  deliveryMode: z.string(),
  baseRevision: z.number(),
  deliveryChannel: z.string(),
  createdAtUtc: z.string(),
  consumedAtUtc: z.string().nullable().optional(),
  consumedByStepExecutionId: z.string().nullable().optional(),
});

export type TaskSteeringNote = z.infer<typeof taskSteeringNoteSchema>;

export const taskSteeringListSchema = z.object({
  taskId: z.number(),
  adapterName: z.string().optional(),
  supportsLiveSteering: z.boolean().optional(),
  steeringDegradationReason: z.string().nullable().optional(),
  pendingCount: z.number(),
  totalCount: z.number(),
  notes: z.array(taskSteeringNoteSchema),
});

export type TaskSteeringList = z.infer<typeof taskSteeringListSchema>;

export const extensionCommandSchema = z.object({
  name: z.string(),
  title: z.string().optional(),
  description: z.string().optional(),
  checkPreset: z.string().nullable().optional(),
  reportFormat: z.string().nullable().optional(),
  requiresTask: z.boolean().optional(),
  inputSchema: z.record(z.string(), z.unknown()),
});

export type ExtensionCommand = z.infer<typeof extensionCommandSchema>;

export const extensionSummarySchema = z.object({
  ref: z.string(),
  id: z.string(),
  layer: z.string(),
  version: z.string(),
  name: z.string(),
  description: z.string().optional(),
  kind: z.string(),
  permissions: z.array(z.string()),
  manifestSha256: z.string(),
  shadowed: z.boolean().optional(),
  shadowedByRef: z.string().nullable().optional(),
  commands: z.array(extensionCommandSchema),
});

export type ExtensionSummary = z.infer<typeof extensionSummarySchema>;

export const extensionPlanSchema = z.object({
  protocol: z.string(),
  planId: z.string(),
  signature: z.string(),
  repoId: z.string(),
  extensionRef: z.string(),
  extensionId: z.string(),
  extensionVersion: z.string(),
  extensionKind: z.string(),
  manifestSha256: z.string(),
  command: z.string(),
  permissions: z.array(z.string()),
  normalizedInput: z.record(z.string(), z.unknown()),
  taskId: z.number().nullable().optional(),
  ifRevision: z.number().nullable().optional(),
  taskRevisionAtPlan: z.number().nullable().optional(),
  previewSummary: z.string(),
  createdAtUtc: z.string(),
  expiresAtUtc: z.string(),
});

export type ExtensionPlan = z.infer<typeof extensionPlanSchema>;

export const extensionArtifactSchema = z.object({
  path: z.string(),
  relativePath: z.string(),
  size: z.number(),
  sha256: z.string(),
  contentType: z.string().optional(),
});

export const extensionJobSchema = z.object({
  protocol: z.string(),
  jobId: z.string(),
  planId: z.string(),
  planSignature: z.string(),
  idempotencyKey: z.string(),
  repoId: z.string(),
  extensionRef: z.string(),
  extensionId: z.string(),
  command: z.string(),
  taskId: z.number().nullable().optional(),
  status: z.string(),
  statusHistory: z.array(z.string()),
  terminal: z.boolean(),
  passed: z.boolean(),
  stateChanged: z.boolean().nullable().optional(),
  replayed: z.boolean(),
  verified: z.boolean().nullable().optional(),
  summary: z.string(),
  artifacts: z.array(extensionArtifactSchema),
  errorCode: z.string().nullable().optional(),
  errorMessage: z.string().nullable().optional(),
  createdAtUtc: z.string(),
  completedAtUtc: z.string().nullable().optional(),
});

export type ExtensionJob = z.infer<typeof extensionJobSchema>;

export const extensionVerifyResultSchema = z.object({
  protocol: z.string(),
  jobId: z.string(),
  idempotencyKey: z.string(),
  extensionRef: z.string(),
  command: z.string(),
  status: z.string(),
  verified: z.boolean(),
  summary: z.string(),
  artifacts: z.array(
    z.object({
      path: z.string(),
      relativePath: z.string(),
      exists: z.boolean(),
      expectedSize: z.number(),
      actualSize: z.number().nullable().optional(),
      expectedSha256: z.string(),
      actualSha256: z.string().nullable().optional(),
      verified: z.boolean(),
      mismatchReason: z.string().nullable().optional(),
    }),
  ),
  verifiedAtUtc: z.string(),
});

export type ExtensionVerifyResult = z.infer<typeof extensionVerifyResultSchema>;

export const queryBoardDataRpc = defineRpc({
  name: "board.query",
  input: z.object({
    kind: z.enum([
      "timeline",
      "commits",
      "task-file",
      "logs",
      "log-files",
      "log-file-content",
      "worktrees",
      "update_status",
      "system_status",
      "hibernate_status",
      "workflows",
      "workflow-item",
      "workflow-validate",
      "workflow-preview",
      "workflow-runs",
      "workflow-run",
      "workflow-trace",
      "workflow-approval",
      "workflow-analytics",
      "checkpoints",
      "checkpoint-diff",
      "steering",
      "governance",
      "recent-events",
      "extensions",
      "extension-jobs",
    ]),
    taskId: z.number().optional(),
    sinceSeq: z.number().optional(),
    workflowId: z.string().optional(),
    workflowKind: z.string().optional(),
    layer: z.string().optional(),
    includeShadowed: z.boolean().optional(),
    carrier: z.string().optional(),
    activeOnly: z.boolean().optional(),
    runId: z.string().optional(),
    includeRounds: z.boolean().optional(),
    fromCheckpointId: z.string().optional(),
    maxBytes: z.number().optional(),
    yamlContent: z.string().optional(),
    relativePath: z.string().optional(),
    fromUtc: z.string().optional(),
    toUtc: z.string().optional(),
    includeArchived: z.boolean().optional(),
    level: z.string().optional(),
    search: z.string().optional(),
    limit: z.number().optional(),
    logKind: z.enum(["all", "server", "test"]).optional(),
    file: z.string().optional(),
    tailLines: z.number().optional(),
    scope: z.enum(["all", "current"]).optional(),
    repoId: z.string().optional(),
    extensionRef: z.string().optional(),
  }),
  output: z.object({
    ok: z.boolean(),
    error: z.string().nullable(),
    timeline: timelineReportSchema.nullable().optional(),
    commits: taskCommitInspectionSchema.nullable().optional(),
    taskFileContent: z.string().nullable().optional(),
    logs: z.array(boardLogEntrySchema).optional(),
    logFiles: z.array(boardLogFileSchema).optional(),
    logFileContent: z.string().nullable().optional(),
    worktrees: z.array(orphanWorktreeSchema).optional(),
    updateStatus: updateStatusSchema.nullable().optional(),
    systemStatus: systemStatusSchema.nullable().optional(),
    hibernateStatus: hibernateStatusSnapshotSchema.nullable().optional(),
    workflows: z.array(workflowSummarySchema).optional(),
    workflowItem: workflowItemSchema.nullable().optional(),
    workflowValidation: workflowValidateOutputSchema.nullable().optional(),
    workflowPreview: workflowPreviewGraphOutputSchema.nullable().optional(),
    workflowRuns: z.array(workflowRunSummarySchema).optional(),
    workflowRun: workflowRunDetailSchema.nullable().optional(),
    workflowTrace: workflowTraceResultSchema.nullable().optional(),
    workflowApproval: workflowPendingApprovalSchema.nullable().optional(),
    workflowAnalytics: workflowAnalyticsResultSchema.nullable().optional(),
    checkpoints: z.array(vcsCheckpointInfoSchema).optional(),
    checkpointDiff: vcsCheckpointDiffResultSchema.nullable().optional(),
    steering: taskSteeringListSchema.nullable().optional(),
    governance: taskGovernanceDetailSchema.nullable().optional(),
    activityEvents: z.array(boardActivityEventSchema).optional(),
    latestActivitySeq: z.number().optional(),
    resyncRequired: z.boolean().optional(),
    extensions: z.array(extensionSummarySchema).optional(),
    extensionJobs: z.array(extensionJobSchema).optional(),
  }),
});

export const runBoardActionRpc = defineRpc({
  name: "board.action",
  input: z.object({
    action: z.enum([
      "create-task",
      "update-task",
      "attach-session",
      "archive-batch",
      "publish",
      "approve-plan",
      "approve-expand",
      "retry",
      "start-now",
      "requeue",
      "force-wake",
      "switch-new-session",
      "submit-merge",
      "complete",
      "cancel",
      "archive",
      "workflow-approval",
      "workflow-start-local",
      "workflow-cancel-local",
      "checkpoint-save",
      "checkpoint-rollback",
      "send-message",
      "steer-task",
      "ack-messages",
      "write-task-file",
      "toggle-dispatch",
      "update-runtime",
      "fast-forward-main",
      "probe-adapter",
      "refresh-adapter-models",
      "perf-set-enabled",
      "perf-apply-preset",
      "perf-save-preset",
      "perf-delete-preset",
      "perf-save-rule",
      "perf-delete-rule",
      "perf-toggle-rule",
      "perf-apply-template",
      "create-schedule",
      "update-schedule",
      "delete-schedule",
      "toggle-schedule",
      "trigger-schedule",
      "clear-schedule-warning",
      "create-tag",
      "update-tag",
      "delete-tag",
      "seed-default-tags",
      "save-model",
      "delete-model",
      "cleanup-worktrees",
      "switch-repo",
      "add-repo",
      "update-repo",
      "remove-repo",
      "update-user-config",
      "update_check",
      "update_apply",
      "update_cancel",
      "update_dismiss_result",
      "system_restart",
      "system_shutdown",
      "hibernate",
      "resume",
      "extension-plan",
      "extension-run",
      "extension-verify",
    ]),
    repoId: z.string().optional(),
    scope: z.enum(["all", "current"]).optional(),
    drainMergeTimeoutSeconds: z.number().optional(),
    taskId: z.number().optional(),
    taskIds: z.array(z.number()).optional(),
    archived: z.boolean().optional(),
    includeSubtasks: z.boolean().optional(),
    createTask: createTaskInputSchema.optional(),
    updateTask: createTaskInputSchema.partial().optional(),
    sessionId: z.string().optional(),
    title: z.string().optional(),
    description: z.string().optional(),
    autoCompleteOnIdlePush: z.boolean().optional(),
    launchNewSession: z.boolean().optional(),
    summary: z.string().optional(),
    acknowledgeMessages: z.boolean().optional(),
    skipTestCheck: z.boolean().optional(),
    selfReviewSummary: z.string().optional(),
    reviewFindings: z.array(z.string()).optional(),
    reason: z.string().optional(),
    cascadePolicy: z.string().optional(),
    cleanupWorktree: z.boolean().optional(),
    messageContent: z.string().optional(),
    messageKind: z.string().optional(),
    steerLive: z.boolean().optional(),
    steerAuthor: z.string().optional(),
    steerDeliveryMode: z.enum(["NextStepBoundary", "LiveIfSupported"]).optional(),
    relativePath: z.string().optional(),
    fileContent: z.string().optional(),
    markAsPlan: z.boolean().optional(),
    markAsWalkthrough: z.boolean().optional(),
    dispatchPaused: z.boolean().optional(),
    queuesPaused: z.boolean().optional(),
    maxConcurrency: z.number().optional(),
    maxConcurrentTestRuns: z.number().optional(),
    testMaxCpuCores: z.number().optional(),
    clearMergeLock: z.boolean().optional(),
    cleanUntracked: z.boolean().optional(),
    adapterName: z.string().optional(),
    modelId: z.string().optional(),
    displayName: z.string().optional(),
    enabled: z.boolean().optional(),
    presetId: z.string().optional(),
    ruleId: z.string().optional(),
    notify: z.boolean().optional(),
    replaceExisting: z.boolean().optional(),
    preset: performancePresetSchema.partial().optional(),
    rule: performanceScheduleRuleSchema.partial().optional(),
    scheduleId: z.number().optional(),
    schedule: z.record(z.string(), z.unknown()).optional(),
    tagId: z.number().optional(),
    tag: z.record(z.string(), z.unknown()).optional(),
    deletePolicy: z.string().optional(),
    worktreePaths: z.array(z.string()).optional(),
    deleteBranches: z.boolean().optional(),
    repoPayload: z.record(z.string(), z.unknown()).optional(),
    force: z.boolean().optional(),
    forceDuringMerge: z.boolean().optional(),
    userConfig: z.record(z.string(), z.unknown()).optional(),
    runId: z.string().optional(),
    workflowId: z.string().optional(),
    workflowInputs: z.record(z.string(), z.string()).optional(),
    approved: z.boolean().optional(),
    approvalNonce: z.string().optional(),
    note: z.string().optional(),
    retryMode: z.enum(["ResumeFailedStep", "RestartWorkflow"]).optional(),
    checkpointId: z.string().optional(),
    checkpointLabel: z.string().optional(),
    expectedRevision: z.number().optional(),
    expectedPlanSha256: z.string().optional(),
    expectedTaskRevision: z.number().optional(),
    pendingRevisionId: z.number().optional(),
    paths: z.array(z.string()).optional(),
    approvalText: z.string().optional(),
    allowExcludedOverride: z.boolean().optional(),
    extensionRef: z.string().optional(),
    extensionCommand: z.string().optional(),
    extensionInput: z.record(z.string(), z.unknown()).optional(),
    extensionPlanId: z.string().optional(),
    extensionKey: z.string().optional(),
    extensionJobId: z.string().optional(),
  }),
  output: z.object({
    ok: z.boolean(),
    message: z.string(),
    errorCode: z.string().nullable().optional(),
    expectedRevision: z.number().nullable().optional(),
    currentRevision: z.number().nullable().optional(),
    divergedFiles: z.array(z.string()).optional(),
    updateStatus: updateStatusSchema.nullable().optional(),
    hibernateReport: hibernateOperationReportSchema.nullable().optional(),
    resumeReport: resumeOperationReportSchema.nullable().optional(),
    extensionPlan: extensionPlanSchema.nullable().optional(),
    extensionJob: extensionJobSchema.nullable().optional(),
    extensionVerify: extensionVerifyResultSchema.nullable().optional(),
  }),
});
