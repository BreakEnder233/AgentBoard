import type {
  ActiveMergeStatus,
  BoardActivityEvent,
  BoardAdapter,
  BoardModelOption,
  BoardSnapshotOutput,
  BoardTag,
  BoardTask,
  HibernateManualStopItem,
  HibernateOperationReport,
  HibernatePendingMergeItem,
  HibernateRepoStatusItem,
  HibernateStatusSnapshot,
  HibernateSuspendedTaskItem,
  MergeQueueEntry,
  MergeQueueSnapshot,
  PerformancePlanEvent,
  PerformancePlanSnapshot,
  PerformancePreset,
  PerformanceScheduleRule,
  ResumeOperationReport,
  ResumeTaskResultItem,
  ScheduledTask,
  SubtaskProgress,
  SystemStatus,
  TaskDetailOutput,
  TaskGovernanceDetail,
  TaskGovernanceSummary,
  TaskScopeRevision,
  TestQueueSnapshot,
  TestRunRecord,
  UpdateInstallMode,
  UpdateOperationState,
  UpdateStatus,
  VcsCheckpointInfo,
  WorkflowAnalyticsResult,
  WorkflowArtifactSpec,
  WorkflowBudgetsSpec,
  WorkflowCheckItem,
  WorkflowCompiledBudgets,
  WorkflowContextPrefixSpec,
  WorkflowDecisionBranch,
  WorkflowDefinition,
  WorkflowDiagnostic,
  WorkflowGraphPreview,
  WorkflowInputDefinition,
  WorkflowKnowledgeSpec,
  WorkflowModelUsageSummary,
  WorkflowParallelBranchDefinition,
  WorkflowRoundAnalytics,
  WorkflowRunSummary,
  WorkflowStepAnalytics,
  WorkflowStepDefinition,
  WorkflowStepExecution,
} from "../shared/board";

export function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

export function asNullableString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value : null;
}

export function asNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

export function asNullableNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

export function asBoolean(value: unknown, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback;
}

export function asNullableBoolean(value: unknown): boolean | null {
  return typeof value === "boolean" ? value : null;
}

export function asNumberArray(value: unknown): number[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((item): item is number => typeof item === "number" && Number.isFinite(item));
}

export function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

export function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

export function parseAdapters(raw: unknown): BoardAdapter[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw
    .map(asRecord)
    .filter((item): item is Record<string, unknown> => item !== null)
    .map((item) => {
      const caps = asRecord(item.capabilities);
      const name = asString(item.name);
      return {
        name,
        displayName: asString(item.displayName, name),
        isAvailable: asBoolean(item.isAvailable, true),
        statusSummary: asString(item.statusSummary),
        supportsLiveProbe: asBoolean(caps?.supportsLiveProbe, false),
        supportsDynamicModelSync: asBoolean(caps?.supportsDynamicModelSync, false),
      };
    })
    .filter((item) => item.name.length > 0);
}

export function parseModelsByAdapter(raw: unknown): Record<string, BoardModelOption[]> {
  const obj = asRecord(raw);
  if (!obj) {
    return {};
  }
  const result: Record<string, BoardModelOption[]> = {};
  for (const [adapterName, list] of Object.entries(obj)) {
    if (!Array.isArray(list)) {
      continue;
    }
    result[adapterName] = list
      .map(asRecord)
      .filter((item): item is Record<string, unknown> => item !== null)
      .map((item) => {
        const modelId = asString(item.modelId);
        return {
          modelId,
          displayName: asString(item.displayName, modelId),
          description: asString(item.description),
          isCustom: asBoolean(item.isCustom, false),
        };
      })
      .filter((item) => item.modelId.length > 0);
  }
  return result;
}

export function parseTag(raw: unknown): BoardTag | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const id = asNumber(obj.id, -1);
  if (id <= 0) return null;
  return {
    id,
    name: asString(obj.name, `Tag #${id}`),
    parentId: asNullableNumber(obj.parentId),
    color: asString(obj.color, "#6366f1"),
    description: asString(obj.description),
    defaultModel: asNullableString(obj.defaultModel),
    defaultVerifyPreset: asNullableString(obj.defaultVerifyPreset),
    defaultRequireWalkthrough: asNullableBoolean(obj.defaultRequireWalkthrough),
    defaultWorkflowId: asNullableString(obj.defaultWorkflowId),
    defaultWorkflowInputs: parseNullableStringRecord(obj.defaultWorkflowInputs),
    promptHint: asNullableString(obj.promptHint),
    sortOrder: asNumber(obj.sortOrder, 0),
  };
}

export function parseSubtaskProgress(raw: unknown): SubtaskProgress | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  return {
    totalCount: asNumber(obj.totalCount, 0),
    effectiveTotalCount: asNumber(obj.effectiveTotalCount, 0),
    completedCount: asNumber(obj.completedCount, 0),
    cancelledCount: asNumber(obj.cancelledCount, 0),
    activeCount: asNumber(obj.activeCount, 0),
    failedCount: asNumber(obj.failedCount, 0),
    completionPercent: asNumber(obj.completionPercent, 0),
  };
}

export function parseTask(raw: unknown): BoardTask | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const id = asNumber(obj.id, -1);
  if (id <= 0) return null;
  return {
    id,
    revision: asNumber(obj.revision, 1),
    parentTaskId: asNullableNumber(obj.parentTaskId),
    scheduledTaskId: asNullableNumber(obj.scheduledTaskId),
    title: asString(obj.title, `工单 #${id}`),
    description: asString(obj.description),
    status: asString(obj.status, "Unknown"),
    executionMode: asString(obj.executionMode, "AutoImplement"),
    workflowId: asNullableString(obj.workflowId),
    workflowInputs: parseNullableStringRecord(obj.workflowInputs),
    workflowRunId: asNullableString(obj.workflowRunId),
    waitKind: asNullableString(obj.waitKind),
    waitReason: asNullableString(obj.waitReason),
    dispatchMode: asString(obj.dispatchMode, "CreateNewSession"),
    priority: asNumber(obj.priority, 50),
    autoMerge: asBoolean(obj.autoMerge, true),
    requireWalkthrough: asBoolean(obj.requireWalkthrough, false),
    adapterName: asString(obj.adapterName, "paseo"),
    model: asString(obj.model, "pro"),
    verifyPreset: asString(obj.verifyPreset),
    sessionId: asNullableString(obj.sessionId),
    sessionTitle: asNullableString(obj.sessionTitle),
    branchName: asNullableString(obj.branchName),
    worktreePath: asNullableString(obj.worktreePath),
    planSummary: asNullableString(obj.planSummary),
    planDocPath: asNullableString(obj.planDocPath),
    currentPlanSha256: asNullableString(obj.currentPlanSha256),
    walkthroughDocPath: asNullableString(obj.walkthroughDocPath),
    completionSummary: asNullableString(obj.completionSummary),
    mergedCommitHash: asNullableString(obj.mergedCommitHash),
    deliveredBranchHash: asNullableString(obj.deliveredBranchHash),
    lastError: asNullableString(obj.lastError),
    retryCount: asNumber(obj.retryCount, 0),
    dependencyIds: asNumberArray(obj.dependencyIds),
    tagIds: asNumberArray(obj.tagIds),
    isArchived: asBoolean(obj.isArchived, false),
    archivedAtUtc: asNullableString(obj.archivedAtUtc),
    createdAtUtc: asString(obj.createdAtUtc),
    updatedAtUtc: asString(obj.updatedAtUtc),
    completedAtUtc: asNullableString(obj.completedAtUtc),
  };
}

export function parseTestRunRecord(raw: unknown): TestRunRecord | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const runId = asString(obj.runId);
  if (!runId) return null;
  return {
    runId,
    taskId: asNumber(obj.taskId, 0),
    taskTitle: asString(obj.taskTitle),
    kind: asString(obj.kind),
    verifyPreset: asString(obj.verifyPreset),
    status: asString(obj.status),
    queuePosition: asNumber(obj.queuePosition, 0),
    totalStepCount: asNumber(obj.totalStepCount, 0),
    completedStepCount: asNumber(obj.completedStepCount, 0),
    currentStepCommand: asNullableString(obj.currentStepCommand),
    summary: asNullableString(obj.summary),
    errorMessage: asNullableString(obj.errorMessage),
  };
}

export function parseMergeQueue(raw: unknown): MergeQueueSnapshot | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const activeObj = asRecord(obj.active);
  const active: ActiveMergeStatus | null = activeObj
    ? {
        taskId: asNumber(activeObj.taskId, 0),
        taskTitle: asString(activeObj.taskTitle),
        stage: asString(activeObj.stage),
        stageLabel: asString(activeObj.stageLabel),
        stageIndex: asNumber(activeObj.stageIndex, 0),
        totalStages: asNumber(activeObj.totalStages, 1),
        detailNote: asNullableString(activeObj.detailNote),
      }
    : null;
  const queued: MergeQueueEntry[] = Array.isArray(obj.queued)
    ? obj.queued
        .map(asRecord)
        .filter((item): item is Record<string, unknown> => item !== null)
        .map((item) => ({
          taskId: asNumber(item.taskId, 0),
          taskTitle: asString(item.taskTitle),
          queuePosition: asNumber(item.queuePosition, 0),
          priority: asNumber(item.priority, 50),
          retryCount: asNumber(item.retryCount, 0),
          blockedByMergeLock: asBoolean(item.blockedByMergeLock, false),
        }))
    : [];
  return {
    queuesPaused: asBoolean(obj.queuesPaused, false),
    mergeLockTaskId: asNullableNumber(obj.mergeLockTaskId),
    active,
    queued,
  };
}

export function parseTestQueue(raw: unknown): TestQueueSnapshot | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const parseList = (list: unknown): TestRunRecord[] =>
    Array.isArray(list) ? list.map(parseTestRunRecord).filter((x): x is TestRunRecord => x !== null) : [];
  const running = parseList(obj.running ?? obj.activeRuns);
  const queued = parseList(obj.queued);
  const recentCompleted = parseList(obj.recentCompleted).slice(0, 8);
  return {
    maxConcurrentTestRuns: asNumber(obj.maxConcurrentTestRuns, 1),
    activeCount: asNumber(obj.activeCount, running.length),
    queuedCount: asNumber(obj.queuedCount, queued.length),
    queuesPaused: asBoolean(obj.queuesPaused, false),
    running,
    queued,
    recentCompleted,
  };
}

export function parseScheduledTask(raw: unknown): ScheduledTask | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const id = asNumber(obj.id, -1);
  if (id <= 0) return null;
  return {
    id,
    name: asString(obj.name, `定时任务 #${id}`),
    enabled: asBoolean(obj.enabled, true),
    scheduleKind: asString(obj.scheduleKind, "Interval"),
    intervalMinutes: asNumber(obj.intervalMinutes, 60),
    cronExpression: asNullableString(obj.cronExpression),
    taskTitleTemplate: asString(obj.taskTitleTemplate),
    taskDescription: asString(obj.taskDescription),
    priority: asNumber(obj.priority, 50),
    executionMode: asString(obj.executionMode, "AutoImplement"),
    workflowId: asNullableString(obj.workflowId),
    workflowInputs: parseNullableStringRecord(obj.workflowInputs),
    autoMerge: asBoolean(obj.autoMerge, true),
    adapterName: asString(obj.adapterName, "paseo"),
    model: asString(obj.model, "pro"),
    verifyPreset: asString(obj.verifyPreset),
    tagIds: asNumberArray(obj.tagIds),
    publishImmediately: asBoolean(obj.publishImmediately, true),
    precheckCommand: asNullableString(obj.precheckCommand),
    precheckTimeoutSeconds: asNumber(obj.precheckTimeoutSeconds, 0),
    lastPrecheckOutcome: asString(obj.lastPrecheckOutcome, "None"),
    lastPrecheckSummary: asNullableString(obj.lastPrecheckSummary),
    lastTaskId: asNullableNumber(obj.lastTaskId),
    lastTaskStatus: asNullableString(obj.lastTaskStatus),
    nextRunAtUtc: asNullableString(obj.nextRunAtUtc),
    triggerCount: asNumber(obj.triggerCount, 0),
    hasOverlapWarning: asBoolean(obj.hasOverlapWarning, false),
    overlapWarningMessage: asNullableString(obj.overlapWarningMessage),
  };
}

export function parsePerformancePlan(raw: unknown): PerformancePlanSnapshot | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const rawPresets = Array.isArray(obj.presets) ? obj.presets : [];
  const rawRules = Array.isArray(obj.rules) ? obj.rules : [];
  const rawEvents = Array.isArray(obj.recentEvents) ? obj.recentEvents : [];
  const nextRaw = asRecord(obj.nextTrigger);

  const presets: PerformancePreset[] = rawPresets
    .map(asRecord)
    .filter((item): item is Record<string, unknown> => item !== null)
    .map((p) => ({
      id: asString(p.id),
      name: asString(p.name),
      description: asString(p.description),
      dispatchPaused: asNullableBoolean(p.dispatchPaused),
      suspendActiveSessions: asNullableBoolean(p.suspendActiveSessions),
      maxCpuPerformancePercent: asNullableNumber(p.maxCpuPerformancePercent),
      testMaxCpuCores: asNullableNumber(p.testMaxCpuCores),
      maxConcurrency: asNullableNumber(p.maxConcurrency),
      maxConcurrentTestRuns: asNullableNumber(p.maxConcurrentTestRuns),
    }))
    .filter((p) => p.id.length > 0);

  const rules: PerformanceScheduleRule[] = rawRules
    .map(asRecord)
    .filter((item): item is Record<string, unknown> => item !== null)
    .map((r) => ({
      id: asString(r.id),
      name: asString(r.name),
      enabled: asBoolean(r.enabled, true),
      presetId: asString(r.presetId),
      daysOfWeek: asNumberArray(r.daysOfWeek),
      timeOfDay: asString(r.timeOfDay, "09:00"),
      notifyOnTrigger: asBoolean(r.notifyOnTrigger, true),
      lastTriggeredAtUtc: asNullableString(r.lastTriggeredAtUtc),
    }))
    .filter((r) => r.id.length > 0);

  const recentEvents: PerformancePlanEvent[] = rawEvents
    .map(asRecord)
    .filter((item): item is Record<string, unknown> => item !== null)
    .map((e) => ({
      eventId: asString(e.eventId),
      triggeredAtUtc: asString(e.triggeredAtUtc),
      triggerSource: asString(e.triggerSource, "manual"),
      presetId: asString(e.presetId),
      presetName: asString(e.presetName),
      succeeded: asBoolean(e.succeeded, true),
      summary: asString(e.summary),
      errorMessage: asNullableString(e.errorMessage),
    }))
    .filter((e) => e.eventId.length > 0);

  return {
    enabled: asBoolean(obj.enabled, true),
    currentMaxCpuPerformancePercent: asNullableNumber(obj.currentMaxCpuPerformancePercent),
    cpuControlSupported: asBoolean(obj.cpuControlSupported, false),
    systemNotificationSupported: asBoolean(obj.systemNotificationSupported, false),
    activePresetId: asNullableString(obj.activePresetId),
    activePresetName: asNullableString(obj.activePresetName),
    nextTrigger: nextRaw
      ? {
          ruleId: asString(nextRaw.ruleId),
          ruleName: asString(nextRaw.ruleName),
          presetId: asString(nextRaw.presetId),
          presetName: asString(nextRaw.presetName),
          displayText: asString(nextRaw.displayText),
        }
      : null,
    presets,
    rules,
    recentEvents,
  };
}

export function parseWorkflowDiagnostics(raw: unknown): WorkflowDiagnostic[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw
    .map(asRecord)
    .filter((item): item is Record<string, unknown> => item !== null)
    .map((item) => ({
      severity: typeof item.severity === "string" ? item.severity : undefined,
      isWarning: typeof item.isWarning === "boolean" ? item.isWarning : undefined,
      code: asString(item.code, "DIAGNOSTIC"),
      message: asString(item.message),
      stepId: asNullableString(item.stepId),
    }));
}

function parseWorkflowCheckItems(raw: unknown): WorkflowCheckItem[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  return raw
    .map(asRecord)
    .filter((x): x is Record<string, unknown> => x !== null)
    .map((c) => {
      const rawMatchMode = c.requireCandidateMatchMode;
      const requireCandidateMatchMode =
        typeof rawMatchMode === "string" || typeof rawMatchMode === "boolean" || typeof rawMatchMode === "number"
          ? rawMatchMode
          : rawMatchMode === null
            ? null
            : undefined;
      return {
        kind: asString(c.kind),
        description: asNullableString(c.description),
        artifactPath: asNullableString(c.artifactPath),
        pathScope: asNullableString(c.pathScope),
        nonEmpty: asNullableBoolean(c.nonEmpty),
        minBytes: asNullableNumber(c.minBytes),
        maxBytes: asNullableNumber(c.maxBytes),
        containsRegex: asNullableString(c.containsRegex),
        notContainsRegex: asNullableString(c.notContainsRegex),
        verdictField: asNullableString(c.verdictField),
        passValues: Array.isArray(c.passValues) ? asStringArray(c.passValues) : undefined,
        failValues: Array.isArray(c.failValues) ? asStringArray(c.failValues) : undefined,
        maxBlockingFindings: asNullableNumber(c.maxBlockingFindings),
        againstStepId: asNullableString(c.againstStepId),
        stepIds: Array.isArray(c.stepIds) ? asStringArray(c.stepIds) : undefined,
        requireDistinctReviewers: asNullableBoolean(c.requireDistinctReviewers),
        requireCandidateMatch: asNullableBoolean(c.requireCandidateMatch),
        requireCandidateMatchMode,
        verifyPreset: asNullableString(c.verifyPreset),
        expression: asNullableString(c.expression),
      };
    })
    .filter((c) => c.kind.length > 0);
}

function asScalarStringOrNumber(raw: unknown): string | number | null | undefined {
  if (raw === null) return null;
  if (typeof raw === "string" || (typeof raw === "number" && Number.isFinite(raw))) return raw;
  return undefined;
}

function parseWorkflowKnowledgeSpec(raw: unknown): WorkflowKnowledgeSpec | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  return {
    enabled: asNullableBoolean(obj.enabled),
    sourceKind: asNullableString(obj.sourceKind),
    category: asNullableString(obj.category),
    scope: asNullableString(obj.scope),
    mode: asNullableString(obj.mode),
    maxItems: asNullableNumber(obj.maxItems),
    maxBytes: asNullableNumber(obj.maxBytes),
    query: asNullableString(obj.query),
  };
}

function parseWorkflowContextPrefixSpec(raw: unknown): WorkflowContextPrefixSpec | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  return {
    files: Array.isArray(obj.files) ? asStringArray(obj.files) : undefined,
    maxBytes: asNullableNumber(obj.maxBytes),
    includeMissingHint: asNullableBoolean(obj.includeMissingHint),
  };
}

function parseWorkflowBudgetsSpec(raw: unknown): WorkflowBudgetsSpec | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  return {
    maxTotalTokens: asScalarStringOrNumber(obj.maxTotalTokens),
    maxEstimatedCostUsd: asScalarStringOrNumber(obj.maxEstimatedCostUsd),
    onBudgetExceeded: asNullableString(obj.onBudgetExceeded),
  };
}

function parseWorkflowCompiledBudgets(raw: unknown): WorkflowCompiledBudgets | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  return {
    maxTotalTokensTemplate: asNullableString(obj.maxTotalTokensTemplate),
    maxEstimatedCostUsdTemplate: asNullableString(obj.maxEstimatedCostUsdTemplate),
    maxTotalTokens: asScalarStringOrNumber(obj.maxTotalTokens),
    maxEstimatedCostUsd: asScalarStringOrNumber(obj.maxEstimatedCostUsd),
    onBudgetExceeded: asNullableString(obj.onBudgetExceeded),
  };
}

function parseWorkflowOutputs(raw: unknown): WorkflowArtifactSpec[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  return raw
    .map(asRecord)
    .filter((o): o is Record<string, unknown> => o !== null)
    .map((o) => ({
      path: asString(o.path),
      required: typeof o.required === "boolean" ? o.required : undefined,
      role: asNullableString(o.role),
      description: asNullableString(o.description),
    }))
    .filter((o) => o.path.length > 0);
}

function parseWorkflowDecisionBranches(raw: unknown): WorkflowDecisionBranch[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  return raw
    .map(asRecord)
    .filter((b): b is Record<string, unknown> => b !== null)
    .map((b) => ({
      name: asString(b.name),
      target: asString(b.target),
      role: typeof b.role === "string" ? b.role : undefined,
      countsTowardLoop: asNullableBoolean(b.countsTowardLoop),
      startsNewRound: typeof b.startsNewRound === "boolean" ? b.startsNewRound : undefined,
      description: asNullableString(b.description),
    }))
    .filter((b) => b.name.length > 0 || b.target.length > 0);
}

function parseWorkflowParallelBranches(raw: unknown): WorkflowParallelBranchDefinition[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  return raw
    .map(asRecord)
    .filter((b): b is Record<string, unknown> => b !== null)
    .map((b) => {
      const rawExit = asRecord(b.exitConditions);
      return {
        id: asString(b.id),
        title: asNullableString(b.title),
        description: asNullableString(b.description),
        when: asNullableString(b.when),
        workspace: asNullableString(b.workspace),
        session: asNullableString(b.session),
        sessionLocalFallback: asNullableString(b.sessionLocalFallback),
        adapter: asNullableString(b.adapter),
        model: asNullableString(b.model),
        prompt: asNullableString(b.prompt),
        promptFile: asNullableString(b.promptFile),
        skills: Array.isArray(b.skills) ? asStringArray(b.skills) : undefined,
        knowledge: parseWorkflowKnowledgeSpec(b.knowledge),
        evidenceKind: asNullableString(b.evidenceKind),
        governanceBridge: asNullableString(b.governanceBridge),
        governanceBridgeEnabled: asNullableString(b.governanceBridgeEnabled),
        outputs: parseWorkflowOutputs(b.outputs),
        exitConditions: rawExit
          ? {
              match: asNullableString(rawExit.match),
              maxRejections: asNullableNumber(rawExit.maxRejections),
              checks: parseWorkflowCheckItems(rawExit.checks),
            }
          : null,
        includeDiff: asNullableString(b.includeDiff),
        diffMaxBytes: asNullableNumber(b.diffMaxBytes),
      };
    })
    .filter((b) => b.id.length > 0);
}

export function parseWorkflowDefinition(raw: unknown): WorkflowDefinition | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const id = asString(obj.id);
  if (!id) return null;

  const rawInputs = asRecord(obj.inputs);
  let inputs: Record<string, WorkflowInputDefinition> | undefined;
  if (rawInputs) {
    inputs = {};
    for (const [k, v] of Object.entries(rawInputs)) {
      const inp = asRecord(v);
      if (!inp) continue;
      inputs[k] = {
        type: typeof inp.type === "string" ? inp.type : "string",
        required: typeof inp.required === "boolean" ? inp.required : false,
        default: typeof inp.default === "string" ? inp.default : inp.default === null ? null : undefined,
        description: asNullableString(inp.description),
      };
    }
  }

  const rawDefaults = asRecord(obj.defaults);
  const defaults = rawDefaults
    ? {
        adapter: asNullableString(rawDefaults.adapter),
        model: asNullableString(rawDefaults.model),
        workspace: asNullableString(rawDefaults.workspace),
        session: asNullableString(rawDefaults.session),
        sessionLocalFallback: asNullableString(rawDefaults.sessionLocalFallback),
        verifyPreset: asNullableString(rawDefaults.verifyPreset),
        skills: Array.isArray(rawDefaults.skills) ? asStringArray(rawDefaults.skills) : undefined,
        knowledge: parseWorkflowKnowledgeSpec(rawDefaults.knowledge),
      }
    : null;

  const steps: WorkflowStepDefinition[] | undefined = Array.isArray(obj.steps)
    ? obj.steps
        .map(asRecord)
        .filter((s): s is Record<string, unknown> => s !== null)
        .map((s) => {
          const rawExit = asRecord(s.exitConditions);
          const rawCheck = asRecord(s.check);
          return {
            id: asString(s.id),
            title: asNullableString(s.title),
            kind: typeof s.kind === "string" ? s.kind : undefined,
            description: asNullableString(s.description),
            when: asNullableString(s.when),
            maxIterations: asNullableNumber(s.maxIterations),
            onMaxIterations: asNullableString(s.onMaxIterations),
            checkpoint: asNullableString(s.checkpoint),
            checkpointLabel: asNullableString(s.checkpointLabel),
            includeDiff: asNullableString(s.includeDiff),
            diffMaxBytes: asNullableNumber(s.diffMaxBytes),
            resourceLock: asNullableString(s.resourceLock),
            joinMode: asNullableString(s.joinMode),
            join: asNullableString(s.join),
            parallelBranches: parseWorkflowParallelBranches(s.parallelBranches),
            parallel: parseWorkflowParallelBranches(s.parallel),
            workspace: asNullableString(s.workspace),
            session: asNullableString(s.session),
            sessionLocalFallback: asNullableString(s.sessionLocalFallback),
            adapter: asNullableString(s.adapter),
            model: asNullableString(s.model),
            prompt: asNullableString(s.prompt),
            promptFile: asNullableString(s.promptFile),
            skills: Array.isArray(s.skills) ? asStringArray(s.skills) : undefined,
            knowledge: parseWorkflowKnowledgeSpec(s.knowledge),
            evidenceKind: asNullableString(s.evidenceKind),
            governanceBridge: asNullableString(s.governanceBridge),
            governanceBridgeEnabled: asNullableString(s.governanceBridgeEnabled),
            preserveProposedScopes: typeof s.preserveProposedScopes === "boolean" ? s.preserveProposedScopes : undefined,
            outputs: parseWorkflowOutputs(s.outputs),
            exitConditions: rawExit
              ? {
                  match: asNullableString(rawExit.match),
                  maxRejections: asNullableNumber(rawExit.maxRejections),
                  checks: parseWorkflowCheckItems(rawExit.checks),
                }
              : null,
            next: asNullableString(s.next),
            artifactPaths: Array.isArray(s.artifactPaths) ? asStringArray(s.artifactPaths) : undefined,
            onApprove: asNullableString(s.onApprove),
            onReject: asNullableString(s.onReject),
            requireNoteOnReject: typeof s.requireNoteOnReject === "boolean" ? s.requireNoteOnReject : undefined,
            mode: asNullableString(s.mode),
            verifyMode: asNullableString(s.verifyMode),
            verifyPreset: asNullableString(s.verifyPreset),
            testTarget: asNullableString(s.testTarget),
            filter: asNullableString(s.filter),
            command: asNullableString(s.command),
            executable: asNullableString(s.executable),
            args: Array.isArray(s.args) ? asStringArray(s.args) : undefined,
            workingDirectory: asNullableString(s.workingDirectory),
            timeoutSeconds: asNullableNumber(s.timeoutSeconds),
            requireCleanCandidate: asNullableBoolean(s.requireCleanCandidate),
            checkPreset: asNullableString(s.checkPreset),
            check: rawCheck
              ? {
                  artifactPath: asNullableString(rawCheck.artifactPath),
                  verdictField: asNullableString(rawCheck.verdictField),
                  passValues: Array.isArray(rawCheck.passValues) ? asStringArray(rawCheck.passValues) : undefined,
                  failValues: Array.isArray(rawCheck.failValues) ? asStringArray(rawCheck.failValues) : undefined,
                  expression: asNullableString(rawCheck.expression),
                  requireCleanCandidate: typeof rawCheck.requireCleanCandidate === "boolean" ? rawCheck.requireCleanCandidate : undefined,
                  requireCandidateMatch: typeof rawCheck.requireCandidateMatch === "boolean" ? rawCheck.requireCandidateMatch : undefined,
                  match: asNullableString(rawCheck.match),
                  checks: parseWorkflowCheckItems(rawCheck.checks),
                }
              : null,
            match: asNullableString(s.match),
            checks: parseWorkflowCheckItems(s.checks),
            onPass: asNullableString(s.onPass),
            onFail: asNullableString(s.onFail),
            branches: parseWorkflowDecisionBranches(s.branches),
            deliverMode: asNullableString(s.deliverMode),
            publishMode: asNullableString(s.publishMode),
            targetBranch: asNullableString(s.targetBranch),
            pushBranch: asNullableBoolean(s.pushBranch) ?? undefined,
            remoteBranch: asNullableString(s.remoteBranch),
            summaryTemplate: asNullableString(s.summaryTemplate),
            walkthroughPath: asNullableString(s.walkthroughPath),
            onMergeFail: asNullableString(s.onMergeFail),
            uses: asNullableString(s.uses),
            with: s.with && typeof s.with === "object" ? parseStringRecord(s.with) : undefined,
            exits: s.exits && typeof s.exits === "object" ? parseStringRecord(s.exits) : undefined,
          };
        })
        .filter((s) => s.id.length > 0)
    : undefined;

  return {
    schemaVersion: asNullableNumber(obj.schemaVersion) ?? undefined,
    id,
    name: typeof obj.name === "string" ? obj.name : undefined,
    description: typeof obj.description === "string" ? obj.description : undefined,
    kind: typeof obj.kind === "string" ? obj.kind : undefined,
    entry: typeof obj.entry === "string" ? obj.entry : undefined,
    maxTotalSteps: asNullableNumber(obj.maxTotalSteps),
    inputs,
    exits: Array.isArray(obj.exits) ? asStringArray(obj.exits) : undefined,
    contextPrefix: parseWorkflowContextPrefixSpec(obj.contextPrefix),
    budgets: parseWorkflowBudgetsSpec(obj.budgets),
    defaults,
    steps,
  };
}

export function parseWorkflowStepExecution(raw: unknown): WorkflowStepExecution | null {
  const ex = asRecord(raw);
  if (!ex) return null;
  return {
    executionId: asString(ex.executionId),
    sequence: asNumber(ex.sequence, 0),
    stepId: asString(ex.stepId),
    stepKind: asString(ex.stepKind),
    subflowInstanceId: asNullableString(ex.subflowInstanceId),
    subflowDomainId: asNullableString(ex.subflowDomainId),
    parentExecutionId: asNullableString(ex.parentExecutionId),
    parallelBranchId: asNullableString(ex.parallelBranchId),
    roundIndex: asNullableNumber(ex.roundIndex) ?? undefined,
    globalAttempt: asNumber(ex.globalAttempt ?? ex.attempt, 1),
    loopIteration: asNumber(ex.loopIteration, 0),
    status: asString(ex.status),
    adapterName: asNullableString(ex.adapterName),
    model: asNullableString(ex.model),
    durationSeconds: asNullableNumber(ex.durationSeconds),
    inputTokens: asNullableNumber(ex.inputTokens),
    outputTokens: asNullableNumber(ex.outputTokens),
    cachedTokens: asNullableNumber(ex.cachedTokens),
    estimatedCostUsd: asNullableNumber(ex.estimatedCostUsd),
    skillsUsed: Array.isArray(ex.skillsUsed) ? asStringArray(ex.skillsUsed) : undefined,
    advanceRejectionCount: asNullableNumber(ex.advanceRejectionCount),
    verdict: asNullableString(ex.verdict),
    nextStepId: asNullableString(ex.nextStepId),
    transitionEdgeKind: asNullableString(ex.transitionEdgeKind),
    summary: asNullableString(ex.summary),
    artifactPath: asNullableString(ex.artifactPath),
    beforeCheckpointId: asNullableString(ex.beforeCheckpointId),
    afterCheckpointId: asNullableString(ex.afterCheckpointId),
    error: asNullableString(ex.error ?? ex.errorMessage),
    startedAtUtc: asString(ex.startedAtUtc),
    endedAtUtc: asNullableString(ex.endedAtUtc),
  };
}

export function parseWorkflowGraphPreview(raw: unknown): WorkflowGraphPreview | null {
  const obj = asRecord(raw);
  if (!obj) {
    return null;
  }
  const nodes = Array.isArray(obj.nodes)
    ? obj.nodes
        .map(asRecord)
        .filter((item): item is Record<string, unknown> => item !== null)
        .map((n) => ({
          id: asString(n.id),
          label: asString(n.label, asString(n.id)),
          kind: asString(n.kind, "step"),
          subflowInstanceId: asNullableString(n.subflowInstanceId),
          subflowDomainId: asNullableString(n.subflowDomainId),
          workspace: asNullableString(n.workspace),
          session: asNullableString(n.session),
          verifyMode: asNullableString(n.verifyMode),
          deliverMode: asNullableString(n.deliverMode),
          publishMode: asNullableString(n.publishMode),
          maxIterations: asNullableNumber(n.maxIterations),
          onMaxIterations: asNullableString(n.onMaxIterations),
          localStepId: asNullableString(n.localStepId),
          title: asNullableString(n.title),
          subflowStack: Array.isArray(n.subflowStack) ? asStringArray(n.subflowStack) : undefined,
          isEntry: typeof n.isEntry === "boolean" ? n.isEntry : undefined,
          isTerminal: typeof n.isTerminal === "boolean" ? n.isTerminal : undefined,
          evidenceKind: asNullableString(n.evidenceKind),
          governanceBridge: asNullableString(n.governanceBridge),
          inDegree: asNullableNumber(n.inDegree) ?? undefined,
          outDegree: asNullableNumber(n.outDegree) ?? undefined,
          when: asNullableString(n.when),
          joinMode: asNullableString(n.joinMode),
          parallelBranchIds: Array.isArray(n.parallelBranchIds) ? asStringArray(n.parallelBranchIds) : undefined,
          checkpoint: asNullableString(n.checkpoint),
          includeDiff: asNullableString(n.includeDiff),
          resourceLock: asNullableString(n.resourceLock),
        }))
        .filter((n) => n.id.length > 0)
    : [];
  const edges = Array.isArray(obj.edges)
    ? obj.edges
        .map(asRecord)
        .filter((item): item is Record<string, unknown> => item !== null)
        .map((e) => ({
          fromStepId: asString(e.fromStepId),
          toStepId: asString(e.toStepId),
          kind: asString(e.kind, "next"),
          branchName: asNullableString(e.branchName),
          decisionRole: asNullableString(e.decisionRole),
          isLoopEdge: typeof e.isLoopEdge === "boolean" ? e.isLoopEdge : undefined,
          isBoundedLoopEdge: typeof e.isBoundedLoopEdge === "boolean" ? e.isBoundedLoopEdge : undefined,
          crossesSubflowExit: typeof e.crossesSubflowExit === "boolean" ? e.crossesSubflowExit : undefined,
          sourceSubflowExit: asNullableString(e.sourceSubflowExit),
          isTerminalTarget: typeof e.isTerminalTarget === "boolean" ? e.isTerminalTarget : undefined,
          maxIterations: asNullableNumber(e.maxIterations),
          startsNewRound: typeof e.startsNewRound === "boolean" ? e.startsNewRound : undefined,
        }))
    : [];
  const loopBoundaries = Array.isArray(obj.loopBoundaries)
    ? obj.loopBoundaries
        .map(asRecord)
        .filter((item): item is Record<string, unknown> => item !== null)
        .map((lb) => ({
          stepId: asString(lb.stepId),
          subflowDomainId: asNullableString(lb.subflowDomainId),
          loopKey: asNullableString(lb.loopKey),
          maxIterations: asNumber(lb.maxIterations, 0),
          onMaxIterations: asNullableString(lb.onMaxIterations),
          boundedEdgeTargets: Array.isArray(lb.boundedEdgeTargets) ? asStringArray(lb.boundedEdgeTargets) : undefined,
          cycleStepIds: Array.isArray(lb.cycleStepIds) ? asStringArray(lb.cycleStepIds) : undefined,
        }))
        .filter((lb) => lb.stepId.length > 0)
    : [];
  const subflowDomains = Array.isArray(obj.subflowDomains)
    ? obj.subflowDomains
        .map(asRecord)
        .filter((item): item is Record<string, unknown> => item !== null)
        .map((d) => ({
          domainId: asString(d.domainId),
          parentDomainId: asNullableString(d.parentDomainId),
          subflowRef: asString(d.subflowRef),
          entryStepId: asString(d.entryStepId),
          stepIds: asStringArray(d.stepIds),
          exitMappings: d.exitMappings && typeof d.exitMappings === "object" ? parseStringRecord(d.exitMappings) : undefined,
        }))
        .filter((d) => d.domainId.length > 0)
    : undefined;
  return {
    workflowId: asString(obj.workflowId),
    name: asString(obj.name),
    kind: asString(obj.kind, "Workflow"),
    entryStepId: asString(obj.entryStepId),
    maxTotalSteps: asNumber(obj.maxTotalSteps, 50),
    hasCommandVerify: asBoolean(obj.hasCommandVerify, false),
    nodes,
    edges,
    loopBoundaries,
    subflowDomains,
    terminalTargets: Array.isArray(obj.terminalTargets) ? asStringArray(obj.terminalTargets) : undefined,
    mermaid: typeof obj.mermaid === "string" ? obj.mermaid : undefined,
    nodeCount: asNullableNumber(obj.nodeCount) ?? undefined,
    edgeCount: asNullableNumber(obj.edgeCount) ?? undefined,
    subflowDomainCount: asNullableNumber(obj.subflowDomainCount) ?? undefined,
    loopBoundaryCount: asNullableNumber(obj.loopBoundaryCount) ?? undefined,
    budgets: parseWorkflowCompiledBudgets(obj.budgets),
    contextPrefix: parseWorkflowContextPrefixSpec(obj.contextPrefix),
  };
}

export function parseNumberRecord(raw: unknown): Record<string, number> {
  const obj = asRecord(raw);
  if (!obj) return {};
  const result: Record<string, number> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === "number" && Number.isFinite(v)) {
      result[k] = v;
    }
  }
  return result;
}

export function parseStringRecord(raw: unknown): Record<string, string> {
  const obj = asRecord(raw);
  if (!obj) return {};
  const result: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === "string") {
      result[k] = v;
    }
  }
  return result;
}

function parseNullableStringRecord(raw: unknown): Record<string, string> | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const result = parseStringRecord(obj);
  return Object.keys(result).length > 0 ? result : null;
}

export function parseSubtaskProgressMap(raw: unknown): Record<string, SubtaskProgress> {
  const obj = asRecord(raw);
  if (!obj) return {};
  const result: Record<string, SubtaskProgress> = {};
  for (const [k, v] of Object.entries(obj)) {
    const parsed = parseSubtaskProgress(v);
    if (parsed) result[k] = parsed;
  }
  return result;
}

const VALID_UPDATE_STATES = new Set<UpdateOperationState>([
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

function parseInstallMode(raw: unknown): UpdateInstallMode {
  return raw === "GitSource" ? "GitSource" : "ReleaseBundle";
}

export function parseSystemStatus(raw: unknown): SystemStatus | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  return {
    bootId: asString(obj.bootId),
    pid: asNumber(obj.pid, 0),
    startedAtUtc: asString(obj.startedAtUtc),
    host: asString(obj.host, "127.0.0.1"),
    port: asNumber(obj.port, 18490),
    serverUrl: asString(obj.serverUrl),
    isDaemon: asBoolean(obj.isDaemon, false),
    installMode: parseInstallMode(obj.installMode),
    version: asString(obj.version, "dev"),
    loadedRepositoryCount: asNumber(obj.loadedRepositoryCount, 0),
    runningTaskCount: asNumber(obj.runningTaskCount, 0),
    activeMergeCount: asNumber(obj.activeMergeCount, 0),
    activeTestCount: asNumber(obj.activeTestCount, 0),
    isUpdating: asBoolean(obj.isUpdating, false),
    pendingAction: asNullableString(obj.pendingAction),
  };
}

function parseHibernatePendingMerges(raw: unknown): HibernatePendingMergeItem[] {
  return (Array.isArray(raw) ? raw : [])
    .map(asRecord)
    .filter((x): x is Record<string, unknown> => x !== null)
    .map((item) => ({
      repoId: asString(item.repoId),
      repoName: asString(item.repoName),
      taskId: asNumber(item.taskId, 0),
      title: asNullableString(item.title),
      message: asString(item.message),
    }));
}

function parseHibernateManualStops(raw: unknown): HibernateManualStopItem[] {
  return (Array.isArray(raw) ? raw : [])
    .map(asRecord)
    .filter((x): x is Record<string, unknown> => x !== null)
    .map((item) => ({
      repoId: asString(item.repoId),
      repoName: asString(item.repoName),
      taskId: asNumber(item.taskId, 0),
      title: asString(item.title),
      adapterName: asString(item.adapterName),
      sessionId: asString(item.sessionId),
      sessionOpenHint: asNullableString(item.sessionOpenHint),
      reason: asString(item.reason),
    }));
}

export function parseHibernateReport(raw: unknown): HibernateOperationReport | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const suspendedTasks: HibernateSuspendedTaskItem[] = (Array.isArray(obj.suspendedTasks) ? obj.suspendedTasks : [])
    .map(asRecord)
    .filter((x): x is Record<string, unknown> => x !== null)
    .map((item) => ({
      repoId: asString(item.repoId),
      repoName: asString(item.repoName),
      taskId: asNumber(item.taskId, 0),
      title: asString(item.title),
      adapterName: asString(item.adapterName),
      sessionId: asNullableString(item.sessionId),
      previousStatus: asString(item.previousStatus),
      executionMode: asString(item.executionMode),
      vcsKind: asString(item.vcsKind),
      worktreePath: asNullableString(item.worktreePath),
      branchName: asNullableString(item.branchName),
      sessionInterrupted: asBoolean(item.sessionInterrupted, false),
      manualStopRequired: asBoolean(item.manualStopRequired, false),
      note: asNullableString(item.note),
    }));

  const pendingMerges = parseHibernatePendingMerges(obj.pendingMerges);
  const manualStopRequired = parseHibernateManualStops(obj.manualStopRequired);

  return {
    safeToShutdown: asBoolean(obj.safeToShutdown, false),
    hibernateActive: asBoolean(obj.hibernateActive, false),
    scope: asString(obj.scope, "all"),
    repoId: asNullableString(obj.repoId),
    reason: asString(obj.reason),
    triggeredBy: asString(obj.triggeredBy),
    completedAtUtc: asString(obj.completedAtUtc),
    pausedRepoCount: asNumber(obj.pausedRepoCount, 0),
    suspendedTaskCount: asNumber(obj.suspendedTaskCount, 0),
    cancelledTestRunCount: asNumber(obj.cancelledTestRunCount, 0),
    drainedMergeCount: asNumber(obj.drainedMergeCount, 0),
    suspendedTasks,
    pendingMerges,
    manualStopRequired,
    errors: asStringArray(obj.errors),
  };
}

export function parseResumeReport(raw: unknown): ResumeOperationReport | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const resumedTasks: ResumeTaskResultItem[] = (Array.isArray(obj.resumedTasks) ? obj.resumedTasks : [])
    .map(asRecord)
    .filter((x): x is Record<string, unknown> => x !== null)
    .map((item) => ({
      repoId: asString(item.repoId),
      repoName: asString(item.repoName),
      taskId: asNumber(item.taskId, 0),
      title: asString(item.title),
      adapterName: asString(item.adapterName),
      sessionId: asNullableString(item.sessionId),
      mode: asString(item.mode),
      note: asNullableString(item.note),
    }));

  return {
    scope: asString(obj.scope, "all"),
    repoId: asNullableString(obj.repoId),
    reason: asString(obj.reason),
    triggeredBy: asString(obj.triggeredBy),
    completedAtUtc: asString(obj.completedAtUtc),
    resumedRepoCount: asNumber(obj.resumedRepoCount, 0),
    resumedInPlaceCount: asNumber(obj.resumedInPlaceCount, 0),
    resumedFreshSessionCount: asNumber(obj.resumedFreshSessionCount, 0),
    deferredByConcurrencyCount: asNumber(obj.deferredByConcurrencyCount, 0),
    resumedTasks,
    errors: asStringArray(obj.errors),
  };
}

export function parseHibernateStatus(raw: unknown): HibernateStatusSnapshot | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const repositories: HibernateRepoStatusItem[] = (Array.isArray(obj.repositories) ? obj.repositories : [])
    .map(asRecord)
    .filter((x): x is Record<string, unknown> => x !== null)
    .map((r) => ({
      repoId: asString(r.repoId),
      repoName: asString(r.repoName),
      vcsKind: asString(r.vcsKind),
      hibernateActive: asBoolean(r.hibernateActive, false),
      dispatchPaused: asBoolean(r.dispatchPaused, false),
      queuesPaused: asBoolean(r.queuesPaused, false),
      userPausedTaskCount: asNumber(r.userPausedTaskCount, 0),
      runningTaskCount: asNumber(r.runningTaskCount, 0),
      activeMergeTaskId: asNullableNumber(r.activeMergeTaskId),
      activeTestCount: asNumber(r.activeTestCount, 0),
    }));

  return {
    scope: asString(obj.scope, "all"),
    hibernateActive: asBoolean(obj.hibernateActive, false),
    allReposHibernated: asBoolean(obj.allReposHibernated, false),
    totalRepoCount: asNumber(obj.totalRepoCount, 0),
    hibernatedRepoCount: asNumber(obj.hibernatedRepoCount, 0),
    userPausedTaskCount: asNumber(obj.userPausedTaskCount, 0),
    runningTaskCount: asNumber(obj.runningTaskCount, 0),
    activeMergeCount: asNumber(obj.activeMergeCount, 0),
    activeTestCount: asNumber(obj.activeTestCount, 0),
    safeToShutdown: asBoolean(obj.safeToShutdown, false),
    repositories,
    pendingMerges: Array.isArray(obj.pendingMerges) ? parseHibernatePendingMerges(obj.pendingMerges) : undefined,
    manualStopRequired: Array.isArray(obj.manualStopRequired) ? parseHibernateManualStops(obj.manualStopRequired) : undefined,
    lastSuspendReport: parseHibernateReport(obj.lastSuspendReport),
    lastResumeReport: parseResumeReport(obj.lastResumeReport),
  };
}

export function parseUpdateStatus(raw: unknown): UpdateStatus | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const rawState = asString(obj.state, "Idle") as UpdateOperationState;
  const state: UpdateOperationState = VALID_UPDATE_STATES.has(rawState) ? rawState : "Idle";
  const lastCheckRaw = asRecord(obj.lastCheck);
  const lastResultRaw = asRecord(obj.lastResult);

  return {
    bootId: asString(obj.bootId),
    installMode: parseInstallMode(obj.installMode),
    currentVersion: asString(obj.currentVersion),
    currentCommit: asString(obj.currentCommit),
    builtAtUtc: asNullableString(obj.builtAtUtc),
    installDirectory: asString(obj.installDirectory),
    defaultFeedUrl: asString(obj.defaultFeedUrl),
    configuredFeedUrl: asString(obj.configuredFeedUrl),
    effectiveFeedUrl: asString(obj.effectiveFeedUrl),
    gitBranch: asNullableString(obj.gitBranch),
    gitUpstream: asNullableString(obj.gitUpstream),
    lastCheck: lastCheckRaw
      ? {
          checkedAtUtc: asString(lastCheckRaw.checkedAtUtc),
          hasUpdate: asBoolean(lastCheckRaw.hasUpdate, false),
          canApply: asBoolean(lastCheckRaw.canApply, false),
          blockedReason: asNullableString(lastCheckRaw.blockedReason),
          currentVersion: asString(lastCheckRaw.currentVersion),
          latestVersion: asString(lastCheckRaw.latestVersion),
          latestCommit: asNullableString(lastCheckRaw.latestCommit),
          publishedAtUtc: asNullableString(lastCheckRaw.publishedAtUtc),
          releaseNotes: asString(lastCheckRaw.releaseNotes),
          assetSizeBytes: asNullableNumber(lastCheckRaw.assetSizeBytes),
          behindCount: asNumber(lastCheckRaw.behindCount, 0),
          aheadCount: asNumber(lastCheckRaw.aheadCount, 0),
          dirtyFileCount: asNumber(lastCheckRaw.dirtyFileCount, 0),
          gitBranch: asNullableString(lastCheckRaw.gitBranch),
          gitUpstream: asNullableString(lastCheckRaw.gitUpstream),
        }
      : null,
    state,
    stageMessage: asString(obj.stageMessage),
    progressPercent: asNullableNumber(obj.progressPercent),
    downloadedBytes: asNumber(obj.downloadedBytes, 0),
    totalBytes: asNullableNumber(obj.totalBytes),
    bytesPerSecond: asNullableNumber(obj.bytesPerSecond),
    targetVersion: asNullableString(obj.targetVersion),
    errorMessage: asNullableString(obj.errorMessage),
    activeMergeCount: asNumber(obj.activeMergeCount, 0),
    activeTestCount: asNumber(obj.activeTestCount, 0),
    lastResult: lastResultRaw
      ? {
          finishedAtUtc: asString(lastResultRaw.finishedAtUtc),
          succeeded: asBoolean(lastResultRaw.succeeded, false),
          rolledBack: asBoolean(lastResultRaw.rolledBack, false),
          fromVersion: asString(lastResultRaw.fromVersion),
          toVersion: asString(lastResultRaw.toVersion),
          installMode: parseInstallMode(lastResultRaw.installMode),
          message: asString(lastResultRaw.message),
        }
      : null,
  };
}

export function parseTaskGovernanceSummary(raw: unknown): TaskGovernanceSummary | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  return {
    planVersion: asNumber(obj.planVersion, 0),
    planSha256: asNullableString(obj.planSha256),
    scopeRevision: asNumber(obj.scopeRevision, 0),
    allowedScopeCount: asNumber(obj.allowedScopeCount, 0),
    excludedScopeCount: asNumber(obj.excludedScopeCount, 0),
    pendingExpandCount: asNumber(obj.pendingExpandCount, 0),
    latestReviewVerdict: asString(obj.latestReviewVerdict, "None"),
    latestReviewStale: asBoolean(obj.latestReviewStale, false),
    deliveredByteVerified: asBoolean(obj.deliveredByteVerified, false),
    requireParentAuditRound: asBoolean(obj.requireParentAuditRound, false),
    parentAuditRoundCount: asNumber(obj.parentAuditRoundCount, 0),
    latestParentAuditVerdict: asString(obj.latestParentAuditVerdict, "None"),
    latestParentAuditorId: asNullableString(obj.latestParentAuditorId),
    latestParentAuditReportPath: asNullableString(obj.latestParentAuditReportPath),
    parentAuditStale: asBoolean(obj.parentAuditStale, false),
  };
}

function parseTaskScopeRevision(raw: unknown): TaskScopeRevision | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const id = asNumber(obj.id, 0);
  if (id <= 0) return null;
  return {
    id,
    taskId: asNumber(obj.taskId, 0),
    revision: asNumber(obj.revision, 0),
    addedPaths: asStringArray(obj.addedPaths),
    cumulativePaths: asStringArray(obj.cumulativePaths),
    approvedBy: asNullableString(obj.approvedBy),
    approvalSource: asNullableString(obj.approvalSource),
    approvalText: asNullableString(obj.approvalText),
    reason: asNullableString(obj.reason),
    status: asString(obj.status, "Pending"),
    isExcludedOverride: typeof obj.isExcludedOverride === "boolean" ? obj.isExcludedOverride : false,
    createdAtUtc: asString(obj.createdAtUtc),
  };
}

export function parseTaskGovernanceDetail(raw: unknown): TaskGovernanceDetail | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const taskId = asNumber(obj.taskId, 0);
  if (taskId <= 0) return null;
  const scopeRevisions = Array.isArray(obj.scopeRevisions)
    ? obj.scopeRevisions.map(parseTaskScopeRevision).filter((r): r is TaskScopeRevision => r !== null)
    : [];
  const pendingScopeRevisions = Array.isArray(obj.pendingScopeRevisions)
    ? obj.pendingScopeRevisions.map(parseTaskScopeRevision).filter((r): r is TaskScopeRevision => r !== null)
    : scopeRevisions.filter((r) => r.status === "Pending");
  return {
    taskId,
    taskRevision: typeof obj.taskRevision === "number" ? obj.taskRevision : undefined,
    scopeEnforcement: asNullableString(obj.scopeEnforcement) ?? undefined,
    reviewPolicy: asNullableString(obj.reviewPolicy) ?? undefined,
    allowAgentSelfExpandScope: typeof obj.allowAgentSelfExpandScope === "boolean" ? obj.allowAgentSelfExpandScope : undefined,
    cumulativeAllowedScopes: asStringArray(obj.cumulativeAllowedScopes ?? obj.allowedScopes),
    excludedScopes: asStringArray(obj.excludedScopes),
    scopeRevisions,
    pendingScopeRevisions,
  };
}

export function emptyTaskDetail(error: string): TaskDetailOutput {
  return {
    ok: false,
    error,
    task: null,
    parentTask: null,
    subtasks: [],
    subtaskProgress: null,
    tags: [],
    prerequisites: [],
    dependents: [],
    events: [],
    stageSpans: [],
    messages: [],
    workspaceFiles: [],
    unreadMessageCount: 0,
    sessionOpenHint: "",
    liveSessionState: null,
    isStaleSession: false,
    pendingMergeRetry: false,
    latestTestRun: null,
    governance: null,
  };
}

function parseNullableNumberRecord(raw: unknown): Record<string, number | null> {
  const obj = asRecord(raw);
  if (!obj) return {};
  const result: Record<string, number | null> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === null) {
      result[k] = null;
    } else if (typeof v === "number" && Number.isFinite(v)) {
      result[k] = v;
    }
  }
  return result;
}

export function parseWorkflowAnalyticsResult(raw: unknown): WorkflowAnalyticsResult | null {
  const obj = asRecord(raw);
  if (!obj) return null;

  const steps: WorkflowStepAnalytics[] = Array.isArray(obj.steps)
    ? obj.steps
        .map(asRecord)
        .filter((s): s is Record<string, unknown> => s !== null)
        .map((s) => ({
          stepId: asString(s.stepId),
          stepKind: asString(s.stepKind),
          runCount: asNumber(s.runCount, 0),
          executionCount: asNumber(s.executionCount, 0),
          completedCount: asNumber(s.completedCount, 0),
          failedCount: asNumber(s.failedCount, 0),
          skippedCount: asNumber(s.skippedCount, 0),
          passCount: asNumber(s.passCount, 0),
          passRate: asNumber(s.passRate, 0),
          averageAttempts: asNumber(s.averageAttempts, 0),
          loopTriggerCount: asNumber(s.loopTriggerCount, 0),
          loopTriggerRate: asNumber(s.loopTriggerRate, 0),
          maxIterationsHitCount: asNumber(s.maxIterationsHitCount, 0),
          escalationCount: asNumber(s.escalationCount, 0),
          escalationRate: asNumber(s.escalationRate, 0),
          totalAdvanceRejections: asNumber(s.totalAdvanceRejections, 0),
          averageDurationSeconds: asNullableNumber(s.averageDurationSeconds),
          totalInputTokens: asNumber(s.totalInputTokens, 0),
          totalOutputTokens: asNumber(s.totalOutputTokens, 0),
          totalCachedTokens: asNumber(s.totalCachedTokens, 0),
          totalEstimatedCostUsd: asNumber(s.totalEstimatedCostUsd, 0),
        }))
    : [];

  const modelUsage: WorkflowModelUsageSummary[] = Array.isArray(obj.modelUsage)
    ? obj.modelUsage
        .map(asRecord)
        .filter((m): m is Record<string, unknown> => m !== null)
        .map((m) => ({
          adapterName: asString(m.adapterName),
          model: asString(m.model),
          stepExecutionCount: asNumber(m.stepExecutionCount, 0),
          inputTokens: asNumber(m.inputTokens, 0),
          outputTokens: asNumber(m.outputTokens, 0),
          cachedTokens: asNumber(m.cachedTokens, 0),
          estimatedCostUsd: asNumber(m.estimatedCostUsd, 0),
        }))
    : [];

  const rounds: WorkflowRoundAnalytics[] | null | undefined = Array.isArray(obj.rounds)
    ? obj.rounds
        .map(asRecord)
        .filter((r): r is Record<string, unknown> => r !== null)
        .map((r) => ({
          roundIndex: asNumber(r.roundIndex, 1),
          stepExecutionCount: asNumber(r.stepExecutionCount, 0),
          durationSeconds: asNullableNumber(r.durationSeconds),
          inputTokens: asNumber(r.inputTokens, 0),
          outputTokens: asNumber(r.outputTokens, 0),
          cachedTokens: asNumber(r.cachedTokens, 0),
          estimatedCostUsd: asNumber(r.estimatedCostUsd, 0),
          cacheHitRate: asNullableNumber(r.cacheHitRate),
          metrics: parseNumberRecord(r.metrics),
          metricDeltas: parseNumberRecord(r.metricDeltas),
          metricGainPerMillionTokens: parseNullableNumberRecord(r.metricGainPerMillionTokens),
          startCheckpointId: asNullableString(r.startCheckpointId),
          endCheckpointId: asNullableString(r.endCheckpointId),
        }))
    : obj.rounds === null
      ? null
      : undefined;

  return {
    workflowIdFilter: asNullableString(obj.workflowIdFilter),
    totalRuns: asNumber(obj.totalRuns, 0),
    completedRuns: asNumber(obj.completedRuns, 0),
    failedRuns: asNumber(obj.failedRuns, 0),
    escalatedRuns: asNumber(obj.escalatedRuns, 0),
    cancelledRuns: asNumber(obj.cancelledRuns, 0),
    activeRuns: asNumber(obj.activeRuns, 0),
    completionRate: asNumber(obj.completionRate, 0),
    escalationRate: asNumber(obj.escalationRate, 0),
    averageDurationSeconds: asNullableNumber(obj.averageDurationSeconds),
    totalInputTokens: asNumber(obj.totalInputTokens, 0),
    totalOutputTokens: asNumber(obj.totalOutputTokens, 0),
    totalCachedTokens: asNumber(obj.totalCachedTokens, 0),
    totalEstimatedCostUsd: asNumber(obj.totalEstimatedCostUsd, 0),
    steps,
    modelUsage,
    rounds,
  };
}

export function parseVcsCheckpointInfo(raw: unknown): VcsCheckpointInfo | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const checkpointId = asString(obj.checkpointId);
  if (!checkpointId) return null;
  return {
    checkpointId,
    label: asNullableString(obj.label),
    createdAtUtc: asString(obj.createdAtUtc),
    vcsKind: asString(obj.vcsKind),
    isolationMode: asString(obj.isolationMode),
    baselineId: asString(obj.baselineId),
    gitHeadCommit: asNullableString(obj.gitHeadCommit),
    fingerprint: asString(obj.fingerprint),
    changedFileCount: asNumber(obj.changedFileCount, 0),
    totalDeltaBytes: asNumber(obj.totalDeltaBytes, 0),
    changedPaths: Array.isArray(obj.changedPaths) ? asStringArray(obj.changedPaths) : [],
  };
}

export function parseWorkflowRunSummary(raw: unknown): WorkflowRunSummary | null {
  const r = asRecord(raw);
  if (!r) return null;
  const runId = asString(r.runId);
  if (!runId) return null;
  const loopRaw = asRecord(r.loopDomainIterations) ?? {};
  const loopDomainIterations: Record<string, number> = {};
  for (const [k, v] of Object.entries(loopRaw)) {
    if (typeof v === "number" && Number.isFinite(v)) {
      loopDomainIterations[k] = v;
    }
  }
  return {
    runId,
    carrierKind: asString(r.carrierKind || r.carrier, "SessionLocal"),
    taskId: asNullableNumber(r.taskId),
    repoId: asNullableString(r.repoId),
    workflowId: asString(r.workflowId),
    workflowName: asString(r.workflowName),
    workflowSourceSha256: asString(r.workflowSourceSha256 || r.workflowSha256),
    status: asString(r.status),
    isTerminal: asBoolean(r.isTerminal, false),
    waitingApproval: asBoolean(r.waitingApproval, false),
    currentStepId: asNullableString(r.currentStepId),
    currentExecutionId: asNullableString(r.currentExecutionId),
    activeSubflowDomainId: asNullableString(r.activeSubflowDomainId),
    totalStepsExecuted: asNumber(r.totalStepsExecuted, 0),
    loopDomainIterations,
    currentRound: asNullableNumber(r.currentRound) ?? undefined,
    totalInputTokens: asNullableNumber(r.totalInputTokens) ?? undefined,
    totalOutputTokens: asNullableNumber(r.totalOutputTokens) ?? undefined,
    totalCachedTokens: asNullableNumber(r.totalCachedTokens) ?? undefined,
    totalEstimatedCostUsd: asNullableNumber(r.totalEstimatedCostUsd) ?? undefined,
    budgetExceededTriggered: typeof r.budgetExceededTriggered === "boolean" ? r.budgetExceededTriggered : undefined,
    outcomeSummary: asNullableString(r.outcomeSummary),
    lastError: asNullableString(r.lastError),
    createdAtUtc: asString(r.createdAtUtc),
    updatedAtUtc: asString(r.updatedAtUtc),
    completedAtUtc: asNullableString(r.completedAtUtc),
  };
}

export function parseWorkflowPendingApproval(raw: unknown, fallbackRunId: string) {
  const obj = asRecord(raw);
  if (!obj) return null;
  if (obj.waitingApproval === false && !asString(obj.stepId)) {
    return null;
  }
  return {
    runId: asString(obj.runId, fallbackRunId),
    waitingApproval: asBoolean(obj.waitingApproval, true),
    workflowId: asNullableString(obj.workflowId),
    workflowName: asNullableString(obj.workflowName),
    stepId: asString(obj.stepId),
    stepTitle: asNullableString(obj.stepTitle),
    prompt: asString(obj.prompt),
    requireNoteOnReject: asBoolean(obj.requireNoteOnReject, false),
    approvalNonce: asNullableString(obj.approvalNonce),
    createdAtUtc: asString(obj.createdAtUtc || obj.requestedAtUtc),
    updatedAtUtc: asNullableString(obj.updatedAtUtc),
  };
}

export function parseBoardActivityEvent(raw: unknown): BoardActivityEvent | null {
  const obj = asRecord(raw);
  if (!obj) return null;
  const seq = asNumber(obj.seq, -1);
  if (seq <= 0) return null;
  return {
    seq,
    repoId: asString(obj.repoId),
    taskId: asNullableNumber(obj.taskId),
    revision: asNullableNumber(obj.revision),
    actorKind: asString(obj.actorKind, "system"),
    eventKind: asString(obj.eventKind, "board_changed"),
    targetType: asString(obj.targetType, "task"),
    targetId: asNullableString(obj.targetId),
    summary: asString(obj.summary),
    atUtc: asString(obj.atUtc),
  };
}

export function buildOfflineSnapshot(serverUrl: string, error: string): BoardSnapshotOutput {
  return {
    online: false,
    hasActiveRepository: false,
    activeRepositoryId: null,
    latestActivitySeq: 0,
    boardRevision: 0,
    recentActivities: [],
    repositories: [],
    userConfig: null,
    serverUrl,
    error,
    repositoryName: "AgentBoard",
    baseBranch: "main",
    activeSlotCount: 0,
    maxConcurrency: 0,
    maxConcurrentTestRuns: 0,
    testMaxCpuCores: 0,
    totalLogicalProcessors: 0,
    dispatchPaused: false,
    queuesPaused: false,
    hibernateActive: false,
    userPausedTaskCount: 0,
    activeTotalTaskCount: 0,
    archivedTaskCount: 0,
    activeMergeTaskId: null,
    mergeLockTaskId: null,
    mergeQueuedCount: 0,
    activeTestTaskId: null,
    activeTestCount: 0,
    testQueuedCount: 0,
    defaultAdapter: "paseo",
    defaultModel: "pro",
    autoMergeByDefault: true,
    requireWalkthroughByDefault: false,
    requireParentAuditRound: true,
    vcsKind: "Git",
    effectiveIsolationMode: "Isolated",
    usesInPlaceWorkspace: false,
    isolationModeReason: null,
    verifyPresets: [],
    adapters: [],
    modelsByAdapter: {},
    tasks: [],
    tags: [],
    scheduledTasks: [],
    unreadMessageCounts: {},
    staleSessionTaskIds: [],
    subtaskProgressByTaskId: {},
    statusEnteredAtUtcByTaskId: {},
    workflowRunStatusByTaskId: {},
    mergeQueue: null,
    testQueue: null,
    performancePlan: null,
  };
}
