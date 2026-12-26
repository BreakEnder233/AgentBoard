import type { RpcInput } from "@getpaseo/plugin";
import type {
  PluginHookAgent,
  PluginHookContext,
  PluginHookPayload,
  PluginSessionOpenRequest,
} from "@getpaseo/plugin/server";
import type {
  ActiveMergeStatus,
  BoardActivityEvent,
  BoardAdapter,
  BoardLogEntry,
  BoardLogFile,
  BoardModelOption,
  BoardRepositorySummary,
  BoardSnapshotInput,
  BoardSnapshotOutput,
  BoardTag,
  BoardTask,
  ExtensionJob,
  ExtensionPlan,
  ExtensionSummary,
  ExtensionVerifyResult,
  HibernateManualStopItem,
  HibernateOperationReport,
  HibernatePendingMergeItem,
  HibernateRepoStatusItem,
  HibernateStatusSnapshot,
  HibernateSuspendedTaskItem,
  MergeQueueEntry,
  MergeQueueSnapshot,
  OrphanWorktree,
  PerformancePlanEvent,
  PerformancePlanSnapshot,
  PerformancePreset,
  PerformanceScheduleRule,
  ResumeOperationReport,
  ResumeTaskResultItem,
  ScheduledTask,
  SubtaskProgress,
  SystemStatus,
  TaskCommitInspection,
  TaskDetailOutput,
  TaskEvent,
  TaskGovernanceDetail,
  TaskGovernanceSummary,
  TaskMessage,
  TaskScopeRevision,
  TaskStageSpan,
  TaskSteeringList,
  TaskSteeringNote,
  TaskStorageFile,
  TestQueueSnapshot,
  TestRunRecord,
  TimelineReport,
  UpdateInstallMode,
  UpdateOperationState,
  UpdateStatus,
  VcsCheckpointDiffResult,
  VcsCheckpointFileLineChange,
  VcsCheckpointInfo,
  WorkflowAnalyticsResult,
  WorkflowArtifactSpec,
  WorkflowBudgetsSpec,
  WorkflowCheckItem,
  WorkflowCompiledBudgets,
  WorkflowContextPrefixSpec,
  WorkflowCurrentPrompt,
  WorkflowDecisionBranch,
  WorkflowDefinition,
  WorkflowDiagnostic,
  WorkflowGraphPreview,
  WorkflowInputDefinition,
  WorkflowItem,
  WorkflowKnowledgeSpec,
  WorkflowModelUsageSummary,
  WorkflowParallelBranchDefinition,
  WorkflowPreviewGraphOutput,
  WorkflowRoundAnalytics,
  WorkflowRunDetail,
  WorkflowRunSummary,
  WorkflowStepAnalytics,
  WorkflowStepDefinition,
  WorkflowStepExecution,
  WorkflowSummary,
  WorkflowTraceResult,
  WorkflowValidateOutput,
  queryBoardDataRpc,
  runBoardActionRpc,
} from "../shared/board";

const DEFAULT_AGENTBOARD_URL = "http://127.0.0.1:18490";
// 严禁任何 Shell 控制/链接/重定向/换行/NUL 字符（包含单个 `&`，防 cmd.exe / POSIX sh 命令注入）
const FORBIDDEN_SHELL_METACHAR_RE = /[&;|><`\r\n\0]|\$\(/;
const SHELL_PERMISSION_TOOL_NAME_RE = /(?:^|[:._-])(?:bash|sh|zsh|shell|terminal|exec|command|cmd|powershell|pwsh|run_command)(?:$|[:._-])/i;
const MAX_AGENT_SOURCE_CACHE = 2000;

declare const process: {
  platform?: string;
  env: Record<string, string | undefined>;
};

const agentBoardSourceCache = new Map<string, boolean>();

function rememberAgentBoardSource(agentId: string | undefined, isAgentBoard: boolean): void {
  const id = typeof agentId === "string" ? agentId.trim() : "";
  if (!id) {
    return;
  }
  if (agentBoardSourceCache.size >= MAX_AGENT_SOURCE_CACHE && !agentBoardSourceCache.has(id)) {
    const oldestKey = agentBoardSourceCache.keys().next().value;
    if (typeof oldestKey === "string") {
      agentBoardSourceCache.delete(oldestKey);
    }
  }
  agentBoardSourceCache.set(id, isAgentBoard);
}

function getHomeDirCandidates(): string[] {
  const raw = [process.env.USERPROFILE, process.env.HOME];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of raw) {
    const trimmed = typeof item === "string" ? item.trim().replace(/[\\/]+$/, "") : "";
    if (!trimmed || seen.has(trimmed)) {
      continue;
    }
    seen.add(trimmed);
    result.push(trimmed);
  }
  return result;
}

function getAgentBoardBinDir(): string | null {
  const home = getHomeDirCandidates()[0];
  if (!home) {
    return null;
  }
  const isWindows = process.platform === "win32" || home.includes("\\") || /^[A-Za-z]:[\\/]/.test(home);
  return isWindows ? `${home}\\.agentboard\\bin` : `${home}/.agentboard/bin`;
}

export function prependAgentBoardBinToPath(existingPath: string): string {
  const binDir = getAgentBoardBinDir();
  if (!binDir) {
    return existingPath;
  }
  const isWindows = process.platform === "win32" || binDir.includes("\\") || existingPath.includes(";");
  const separator = isWindows ? ";" : ":";
  const normalizeEntry = (entry: string): string => {
    const trimmed = entry.trim().replace(/[\\/]+$/, "");
    return isWindows ? trimmed.replace(/\//g, "\\").toLowerCase() : trimmed;
  };
  const targetNormalized = normalizeEntry(binDir);
  const existingEntries = existingPath
    .split(separator)
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0 && normalizeEntry(entry) !== targetNormalized);
  return [binDir, ...existingEntries].join(separator);
}

export async function injectAgentBoardContext({ request }: { request: PluginSessionOpenRequest }) {
  if (request.purpose === "history") {
    return;
  }
  const labels = request.labels ?? {};
  const isAgentBoardManaged = labels.agentboard_source?.trim() === "agentboard";
  rememberAgentBoardSource(request.agentId, isAgentBoardManaged);

  if (request.background) {
    return;
  }

  const nextEnv: Record<string, string> = { ...(request.env ?? {}) };
  const existingPath = nextEnv.PATH || nextEnv.Path || process.env.PATH || process.env.Path || "";
  if (Object.prototype.hasOwnProperty.call(nextEnv, "Path")) {
    delete nextEnv.Path;
  }
  const mergedPath = prependAgentBoardBinToPath(existingPath);
  if (mergedPath) {
    nextEnv.PATH = mergedPath;
  }

  if (!nextEnv.AGENTBOARD_SERVER_URL?.trim()) {
    nextEnv.AGENTBOARD_SERVER_URL = getServerUrl();
  }

  const sessionId = request.agentId?.trim();
  if (sessionId) {
    nextEnv.AGENTBOARD_SESSION_ID = sessionId;
  }

  const repoId = labels.agentboard_repo?.trim();
  if (repoId) {
    nextEnv.AGENTBOARD_REPO_ID = repoId;
  }

  const taskId = extractTaskIdFromLabels(labels);
  if (taskId) {
    nextEnv.AGENTBOARD_TASK_ID = taskId;
  }

  const profile = labels.agentboard_profile?.trim();
  const role = labels.agentboard_role?.trim() || profile;
  if (role) {
    nextEnv.AGENTBOARD_ROLE = role;
  }

  if (profile) {
    nextEnv.AGENTBOARD_TOOL_PROFILE = profile;
  }

  return {
    ...request,
    env: nextEnv,
  };
}

function extractLeadingExecutable(command: string): { executable: string; rest: string } | null {
  const trimmed = command.trimStart();
  if (!trimmed) {
    return null;
  }
  const quote = trimmed[0];
  if (quote === '"' || quote === "'") {
    const closeIdx = trimmed.indexOf(quote, 1);
    if (closeIdx <= 1) {
      return null;
    }
    return {
      executable: trimmed.slice(1, closeIdx),
      rest: trimmed.slice(closeIdx + 1),
    };
  }
  const wsMatch = /\s/.exec(trimmed);
  if (!wsMatch) {
    return { executable: trimmed, rest: "" };
  }
  return {
    executable: trimmed.slice(0, wsMatch.index),
    rest: trimmed.slice(wsMatch.index),
  };
}

export function isAllowedAgentBoardCliCommand(rawCommand: string): boolean {
  if (typeof rawCommand !== "string" || !rawCommand.trim()) {
    return false;
  }
  if (FORBIDDEN_SHELL_METACHAR_RE.test(rawCommand)) {
    return false;
  }
  const parsed = extractLeadingExecutable(rawCommand);
  if (!parsed) {
    return false;
  }
  const { executable, rest } = parsed;
  if (rest.length > 0 && !/^\s/.test(rest)) {
    return false;
  }

  const normalizedExe = executable.replace(/\\/g, "/");
  const isWindows = process.platform === "win32" || /^[A-Za-z]:\//.test(normalizedExe);
  const canonicalExe = isWindows ? normalizedExe.toLowerCase() : normalizedExe;

  if (canonicalExe === "agentboard" || (isWindows && canonicalExe === "agentboard.exe")) {
    return true;
  }
  if (
    canonicalExe === "~/.agentboard/bin/agentboard" ||
    (isWindows && canonicalExe === "~/.agentboard/bin/agentboard.exe")
  ) {
    return true;
  }

  for (const home of getHomeDirCandidates()) {
    const normalizedHome = home.replace(/\\/g, "/");
    const canonicalHome = isWindows ? normalizedHome.toLowerCase() : normalizedHome;
    if (
      canonicalExe === `${canonicalHome}/.agentboard/bin/agentboard` ||
      (isWindows && canonicalExe === `${canonicalHome}/.agentboard/bin/agentboard.exe`)
    ) {
      return true;
    }
  }
  return false;
}

type PermissionRequestPayload = PluginHookPayload<"agent.permission.before">["request"];

function extractShellCommandFromPermissionRequest(request: PermissionRequestPayload): string | null {
  if (request.detail) {
    return request.detail.type === "shell" && typeof request.detail.command === "string"
      ? request.detail.command
      : null;
  }
  const toolName = typeof (request as { name?: unknown }).name === "string"
    ? ((request as { name?: string }).name ?? "").trim()
    : "";
  if (toolName && !SHELL_PERMISSION_TOOL_NAME_RE.test(toolName)) {
    return null;
  }
  if (request.input && typeof request.input.command === "string") {
    return request.input.command;
  }
  return null;
}

async function isAgentBoardManagedSession(agent: PluginHookAgent, context: PluginHookContext): Promise<boolean> {
  if (!agent?.id) {
    return false;
  }
  const cached = agentBoardSourceCache.get(agent.id);
  if (cached !== undefined) {
    return cached;
  }
  if (agent.metadata?.agentboard_source === "agentboard") {
    rememberAgentBoardSource(agent.id, true);
    return true;
  }
  try {
    const handle = context.paseo.agents.ref(agent.id);
    const currentSnapshot = handle.current();
    if (currentSnapshot) {
      const matched = currentSnapshot.labels?.agentboard_source === "agentboard";
      rememberAgentBoardSource(agent.id, matched);
      return matched;
    }
    const refetched = await handle.refresh();
    const matched = refetched?.agent?.labels?.agentboard_source === "agentboard";
    rememberAgentBoardSource(agent.id, matched);
    return matched;
  } catch {
    return false;
  }
}

export async function handleAgentPermissionBefore(
  payload: PluginHookPayload<"agent.permission.before">,
  context: PluginHookContext,
): Promise<void> {
  const { agent, request } = payload;
  if (!request || request.kind !== "tool") {
    return;
  }
  const command = extractShellCommandFromPermissionRequest(request);
  if (!command || !isAllowedAgentBoardCliCommand(command)) {
    return;
  }
  if (!(await isAgentBoardManagedSession(agent, context))) {
    return;
  }

  const allowAction = request.actions?.find((action) => action.behavior === "allow");
  try {
    await context.paseo.agents.ref(agent.id).respondToPermission({
      requestId: request.id,
      response: allowAction
        ? { behavior: "allow", selectedActionId: allowAction.id }
        : { behavior: "allow" },
    });
  } catch {
    // 并发已裁决或会话已关闭时安全忽略，交由默认权限策略处理
  }
}

function extractTaskIdFromLabels(labels: Record<string, string>): string | undefined {
  const direct = labels.agentboard_task?.trim();
  if (direct && /^[1-9]\d*$/.test(direct)) {
    return direct;
  }

  for (const [key, rawValue] of Object.entries(labels)) {
    const keyMatch = /^task-([1-9]\d*)$/i.exec(key.trim());
    if (keyMatch) {
      return keyMatch[1];
    }

    if (typeof rawValue !== "string") {
      continue;
    }

    for (const part of rawValue.split(",")) {
      const valMatch = /^task-([1-9]\d*)$/i.exec(part.trim());
      if (valMatch) {
        return valMatch[1];
      }
    }
  }

  return undefined;
}

async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function getServerUrl(): string {
  const configured = process.env.AGENTBOARD_SERVER_URL?.trim();
  return (configured && configured.length > 0 ? configured : DEFAULT_AGENTBOARD_URL).replace(/\/+$/, "");
}

function toQueryString(params: Record<string, unknown>): string {
  const parts: string[] = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") {
      continue;
    }
    if (Array.isArray(value)) {
      if (value.length > 0) {
        parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(value.join(","))}`);
      }
    } else {
      parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
    }
  }
  return parts.length > 0 ? `?${parts.join("&")}` : "";
}

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asNullableString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value : null;
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asNullableNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function asBoolean(value: unknown, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function asNullableBoolean(value: unknown): boolean | null {
  return typeof value === "boolean" ? value : null;
}

function asNumberArray(value: unknown): number[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((item): item is number => typeof item === "number" && Number.isFinite(item));
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function parseAdapters(raw: unknown): BoardAdapter[] {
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

function parseModelsByAdapter(raw: unknown): Record<string, BoardModelOption[]> {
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

function parseTag(raw: unknown): BoardTag | null {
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

function parseSubtaskProgress(raw: unknown): SubtaskProgress | null {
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

function parseTask(raw: unknown): BoardTask | null {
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

function parseTestRunRecord(raw: unknown): TestRunRecord | null {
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

function parseMergeQueue(raw: unknown): MergeQueueSnapshot | null {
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

function parseTestQueue(raw: unknown): TestQueueSnapshot | null {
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

function parseScheduledTask(raw: unknown): ScheduledTask | null {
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

function parsePerformancePlan(raw: unknown): PerformancePlanSnapshot | null {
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

function parseWorkflowDiagnostics(raw: unknown): WorkflowDiagnostic[] {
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

function parseWorkflowStepExecution(raw: unknown): WorkflowStepExecution | null {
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

function parseNumberRecord(raw: unknown): Record<string, number> {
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

function parseStringRecord(raw: unknown): Record<string, string> {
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

function parseSubtaskProgressMap(raw: unknown): Record<string, SubtaskProgress> {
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

function parseSystemStatus(raw: unknown): SystemStatus | null {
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

function parseHibernateReport(raw: unknown): HibernateOperationReport | null {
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

function parseResumeReport(raw: unknown): ResumeOperationReport | null {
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

function parseHibernateStatus(raw: unknown): HibernateStatusSnapshot | null {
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

function parseUpdateStatus(raw: unknown): UpdateStatus | null {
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

export async function getBoardSnapshot(input: BoardSnapshotInput = {}): Promise<BoardSnapshotOutput> {
  const serverUrl = getServerUrl();
  try {
    const qs = toQueryString({
      search: input.search,
      tagIds: input.tagIds,
      includeChildTags: input.includeChildTags,
      fromUtc: input.fromUtc,
      toUtc: input.toUtc,
      filterTerminalOnly: input.filterTerminalOnly,
      includeArchived: input.includeArchived,
    });
    const response = await fetchWithTimeout(
      `${serverUrl}/api/board${qs}`,
      {
        method: "GET",
        headers: { Accept: "application/json" },
      },
      5000,
    );

    if (!response.ok) {
      return buildOfflineSnapshot(serverUrl, `AgentBoard 返回 HTTP ${response.status}`);
    }

    const data = (await response.json()) as Record<string, unknown>;
    const hasActiveRepository = data.hasActiveRepository !== false && Boolean(asRecord(data.snapshot));
    const activeRepositoryId = asNullableString(data.activeRepositoryId);
    const repositories: BoardRepositorySummary[] = Array.isArray(data.repositories)
      ? data.repositories
          .map(asRecord)
          .filter((item): item is Record<string, unknown> => item !== null)
          .map((item) => ({
            id: asString(item.id),
            name: asString(item.name),
            path: asString(item.path),
            baseBranch: asString(item.baseBranch, "main"),
            isActive: asBoolean(item.isActive, false),
            activeTaskCount: asNumber(item.activeTaskCount, 0),
            runningTaskCount: asNumber(item.runningTaskCount, 0),
            mergeQueuedCount: asNumber(item.mergeQueuedCount, 0),
            vcsKind: asString(item.vcsKind, "Git"),
            requireParentAuditRound: asBoolean(item.requireParentAuditRound, true),
          }))
          .filter((item) => item.id.length > 0)
      : [];
    const userCfgObj = asRecord(data.userConfig);
    const userConfig = userCfgObj
      ? {
          defaultAdapter: asString(userCfgObj.defaultAdapter || userCfgObj.effectiveDefaultAdapter, "paseo"),
          defaultModel: asString(userCfgObj.defaultModel || userCfgObj.effectiveDefaultModel, "pro"),
          defaultWorktreeRoot: asString(userCfgObj.defaultWorktreeRoot),
          updateFeedUrl: asString(userCfgObj.updateFeedUrl),
          effectiveUpdateFeedUrl: asString(userCfgObj.effectiveUpdateFeedUrl),
        }
      : null;

    const snapshot = asRecord(data.snapshot) ?? {};
    const config = asRecord(data.config) ?? {};
    const vcsCapabilities = asRecord(config.vcsCapabilities) ?? {};
    const activeRepo = repositories.find((r) => r.isActive) ?? repositories.find((r) => r.id === activeRepositoryId) ?? null;
    const resolvedVcsKind = asString(config.vcsKind, activeRepo?.vcsKind || "Git");
    const resolvedIsolationMode = asString(
      vcsCapabilities.effectiveIsolationMode,
      asString(config.workspaceIsolationMode, "Isolated"),
    );
    const resolvedUsesInPlace = asBoolean(
      vcsCapabilities.usesInPlaceWorkspace,
      resolvedIsolationMode === "InPlaceBackup",
    );
    const resolvedIsolationReason = asNullableString(vcsCapabilities.isolationModeReason);
    const mergeQueue = parseMergeQueue(data.mergeQueue);
    const testQueue = parseTestQueue(data.testQueue);

    const rawTasks = Array.isArray(snapshot.tasks) ? snapshot.tasks : [];
    const tasks = rawTasks.map(parseTask).filter((item): item is BoardTask => item !== null);
    const tags = Array.isArray(snapshot.tags)
      ? snapshot.tags.map(parseTag).filter((item): item is BoardTag => item !== null)
      : [];
    const scheduledTasks = Array.isArray(snapshot.scheduledTasks)
      ? snapshot.scheduledTasks.map(parseScheduledTask).filter((item): item is ScheduledTask => item !== null)
      : [];

    const mergeQueued = mergeQueue?.queued.length ?? 0;
    const testQueued = testQueue?.queuedCount ?? 0;
    const activeTests = testQueue?.activeCount ?? 0;
    const firstActiveTest = testQueue?.running[0] ?? null;

    return {
      online: true,
      hasActiveRepository,
      activeRepositoryId,
      latestActivitySeq: asNumber(data.latestActivitySeq, 0),
      boardRevision: asNumber(
        data.boardRevision,
        tasks.reduce((acc, item) => acc + (item.revision ?? 1), 0),
      ),
      recentActivities: Array.isArray(data.recentActivities)
        ? data.recentActivities
            .map(parseBoardActivityEvent)
            .filter((x): x is BoardActivityEvent => x !== null)
        : [],
      repositories,
      userConfig,
      serverUrl,
      error: null,
      repositoryName: hasActiveRepository ? asString(snapshot.repositoryName, "AgentBoard") : "未选择仓库",
      baseBranch: asString(snapshot.baseBranch, "main"),
      activeSlotCount: asNumber(snapshot.activeSlotCount, 0),
      maxConcurrency: asNumber(snapshot.maxConcurrency, 1),
      maxConcurrentTestRuns: asNumber(snapshot.maxConcurrentTestRuns, 1),
      testMaxCpuCores: asNumber(snapshot.testMaxCpuCores, 0),
      totalLogicalProcessors: asNumber(snapshot.totalLogicalProcessors, 16),
      dispatchPaused: asBoolean(snapshot.dispatchPaused, false),
      queuesPaused: asBoolean(snapshot.queuesPaused, false),
      hibernateActive: asBoolean(snapshot.hibernateActive, false),
      userPausedTaskCount: asNumber(snapshot.userPausedTaskCount, 0),
      activeTotalTaskCount: asNumber(snapshot.activeTotalTaskCount, tasks.filter((t) => !t.isArchived).length),
      archivedTaskCount: asNumber(snapshot.archivedTaskCount, 0),
      activeMergeTaskId: asNullableNumber(snapshot.activeMergeTaskId) ?? mergeQueue?.active?.taskId ?? null,
      mergeLockTaskId: asNullableNumber(snapshot.mergeLockTaskId) ?? mergeQueue?.mergeLockTaskId ?? null,
      mergeQueuedCount: mergeQueued,
      activeTestTaskId: firstActiveTest ? firstActiveTest.taskId : null,
      activeTestCount: activeTests,
      testQueuedCount: testQueued,
      defaultAdapter: asString(config.defaultAdapter, "paseo"),
      defaultModel: asString(config.defaultModel, "pro"),
      autoMergeByDefault: asBoolean(config.autoMergeByDefault, true),
      requireWalkthroughByDefault: asBoolean(config.requireWalkthroughByDefault, false),
      requireParentAuditRound: asBoolean(config.requireParentAuditRound, true),
      vcsKind: resolvedVcsKind,
      effectiveIsolationMode: resolvedIsolationMode,
      usesInPlaceWorkspace: resolvedUsesInPlace,
      isolationModeReason: resolvedIsolationReason,
      verifyPresets: asStringArray(config.verifyPresets),
      adapters: parseAdapters(data.adapters),
      modelsByAdapter: parseModelsByAdapter(data.modelsByAdapter),
      tasks,
      tags,
      scheduledTasks,
      unreadMessageCounts: parseNumberRecord(snapshot.unreadMessageCounts),
      staleSessionTaskIds: asNumberArray(snapshot.staleSessionTaskIds),
      subtaskProgressByTaskId: parseSubtaskProgressMap(snapshot.subtaskProgressByTaskId),
      statusEnteredAtUtcByTaskId: parseStringRecord(snapshot.statusEnteredAtUtcByTaskId),
      workflowRunStatusByTaskId: parseStringRecord(data.workflowRunStatusByTaskId),
      mergeQueue,
      testQueue,
      performancePlan: parsePerformancePlan(data.performancePlan),
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "无法连接到本地 AgentBoard 服务";
    return buildOfflineSnapshot(serverUrl, message);
  }
}

export async function getTaskDetail(input: { taskId: number }): Promise<TaskDetailOutput> {
  const serverUrl = getServerUrl();
  try {
    const response = await fetchWithTimeout(
      `${serverUrl}/api/tasks/${input.taskId}`,
      { method: "GET", headers: { Accept: "application/json" } },
      6000,
    );
    if (!response.ok) {
      return emptyTaskDetail(`获取工单 #${input.taskId} 详情失败（HTTP ${response.status}）`);
    }
    const raw = (await response.json()) as Record<string, unknown>;
    const detail = asRecord(raw.detail) ?? {};
    const task = parseTask(detail.task);
    const parentTask = parseTask(detail.parentTask);
    const subtasks = Array.isArray(detail.subtasks)
      ? detail.subtasks.map(parseTask).filter((x): x is BoardTask => x !== null)
      : [];
    const tags = Array.isArray(detail.tags)
      ? detail.tags.map(parseTag).filter((x): x is BoardTag => x !== null)
      : [];
    const prerequisites = Array.isArray(detail.prerequisites)
      ? detail.prerequisites
          .map(asRecord)
          .filter((x): x is Record<string, unknown> => x !== null)
          .map((p) => ({
            taskId: asNumber(p.taskId, 0),
            title: asString(p.title),
            status: asString(p.status),
            mergedCommitHash: asNullableString(p.mergedCommitHash),
          }))
          .filter((p) => p.taskId > 0)
      : [];
    const dependents = Array.isArray(detail.dependents)
      ? detail.dependents.map(parseTask).filter((x): x is BoardTask => x !== null)
      : [];
    const events: TaskEvent[] = Array.isArray(detail.events)
      ? detail.events
          .map(asRecord)
          .filter((x): x is Record<string, unknown> => x !== null)
          .map((e) => ({
            kind: asString(e.kind),
            message: asString(e.message),
            detail: asNullableString(e.detail),
            createdAtUtc: asString(e.createdAtUtc),
          }))
      : [];
    const stageSpans: TaskStageSpan[] = Array.isArray(detail.stageSpans)
      ? detail.stageSpans
          .map(asRecord)
          .filter((x): x is Record<string, unknown> => x !== null)
          .map((s) => ({
            status: asString(s.status),
            startedAtUtc: asString(s.startedAtUtc),
            endedAtUtc: asNullableString(s.endedAtUtc),
            attempt: asNumber(s.attempt, 1),
          }))
      : [];
    const messages: TaskMessage[] = Array.isArray(detail.messages)
      ? detail.messages
          .map(asRecord)
          .filter((x): x is Record<string, unknown> => x !== null)
          .map((m) => ({
            id: asNumber(m.id, 0),
            senderRole: asString(m.senderRole, "User"),
            kind: asString(m.kind, "Notice"),
            content: asString(m.content),
            createdAtUtc: asString(m.createdAtUtc),
            readAtUtc: asNullableString(m.readAtUtc),
            ackedAtUtc: asNullableString(m.ackedAtUtc),
          }))
      : [];
    const workspaceFiles: TaskStorageFile[] = Array.isArray(detail.workspaceFiles)
      ? detail.workspaceFiles
          .map(asRecord)
          .filter((x): x is Record<string, unknown> => x !== null)
          .map((f) => ({
            relativePath: asString(f.relativePath),
            fileName: asString(f.fileName),
            sizeBytes: asNumber(f.sizeBytes, 0),
            isMarkdown: asBoolean(f.isMarkdown, false),
            isText: asBoolean(f.isText, false),
            isImage: asBoolean(f.isImage, false),
            role: asString(f.role, "file"),
            updatedAtUtc: asString(f.updatedAtUtc),
          }))
          .filter((f) => f.relativePath.length > 0)
      : [];

    return {
      ok: true,
      error: null,
      task,
      parentTask,
      subtasks,
      subtaskProgress: parseSubtaskProgress(detail.subtaskProgress),
      tags,
      prerequisites,
      dependents,
      events,
      stageSpans,
      messages,
      workspaceFiles,
      unreadMessageCount: asNumber(detail.unreadMessageCount, 0),
      sessionOpenHint: asString(raw.sessionOpenHint),
      liveSessionState: asNullableString(raw.liveSessionState),
      isStaleSession: asBoolean(raw.isStaleSession, false),
      pendingMergeRetry: asBoolean(raw.pendingMergeRetry, false),
      latestTestRun: parseTestRunRecord(raw.latestTestRun),
      governance: parseTaskGovernanceSummary(detail.governance),
    };
  } catch (err) {
    return emptyTaskDetail(err instanceof Error ? err.message : "加载工单详情失败");
  }
}

function parseTaskGovernanceSummary(raw: unknown): TaskGovernanceSummary | null {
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

function emptyTaskDetail(error: string): TaskDetailOutput {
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

function parseVcsCheckpointInfo(raw: unknown): VcsCheckpointInfo | null {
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

function parseWorkflowRunSummary(raw: unknown): WorkflowRunSummary | null {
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

function parseWorkflowPendingApproval(raw: unknown, fallbackRunId: string) {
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

function encodeTaskFilePath(relativePath: string): string {
  return relativePath
    .replace(/\\/g, "/")
    .split("/")
    .map((s) => encodeURIComponent(s))
    .join("/");
}

export async function queryBoardData(input: RpcInput<typeof queryBoardDataRpc>) {
  const serverUrl = getServerUrl();
  try {
    switch (input.kind) {
      case "timeline": {
        const qs = toQueryString({
          fromUtc: input.fromUtc,
          toUtc: input.toUtc,
          includeArchived: input.includeArchived,
        });
        const res = await fetchWithTimeout(`${serverUrl}/api/analytics/timeline${qs}`, { method: "GET" }, 8000);
        if (!res.ok) return { ok: false, error: `加载时间线失败（HTTP ${res.status}）` };
        const raw = (await res.json()) as Record<string, unknown>;
        const timeline: TimelineReport = {
          windowStartUtc: asString(raw.windowStartUtc),
          windowEndUtc: asString(raw.windowEndUtc),
          maxConcurrency: asNumber(raw.maxConcurrency, 1),
          peakActiveConcurrency: asNumber(raw.peakActiveConcurrency, 0),
          averageActiveConcurrency: asNumber(raw.averageActiveConcurrency, 0),
          excludedArchivedTaskCount: asNumber(raw.excludedArchivedTaskCount, 0),
          stageSummaries: Array.isArray(raw.stageSummaries)
            ? raw.stageSummaries
                .map(asRecord)
                .filter((x): x is Record<string, unknown> => x !== null)
                .map((s) => ({
                  status: asString(s.status),
                  spanCount: asNumber(s.spanCount, 0),
                  totalSeconds: asNumber(s.totalSeconds, 0),
                  averageSeconds: asNumber(s.averageSeconds, 0),
                  maxSeconds: asNumber(s.maxSeconds, 0),
                }))
            : [],
          tasks: Array.isArray(raw.tasks)
            ? raw.tasks
                .map(asRecord)
                .filter((x): x is Record<string, unknown> => x !== null)
                .map((t) => ({
                  taskId: asNumber(t.taskId, 0),
                  parentTaskId: asNullableNumber(t.parentTaskId),
                  title: asString(t.title),
                  currentStatus: asString(t.currentStatus),
                  model: asString(t.model),
                  tagIds: asNumberArray(t.tagIds),
                  createdAtUtc: asString(t.createdAtUtc),
                  completedAtUtc: asNullableString(t.completedAtUtc),
                  spans: Array.isArray(t.spans)
                    ? t.spans
                        .map(asRecord)
                        .filter((x): x is Record<string, unknown> => x !== null)
                        .map((sp) => ({
                          status: asString(sp.status),
                          startedAtUtc: asString(sp.startedAtUtc),
                          endedAtUtc: asNullableString(sp.endedAtUtc),
                          attempt: asNumber(sp.attempt, 1),
                        }))
                    : [],
                }))
            : [],
        };
        return { ok: true, error: null, timeline };
      }

      case "commits": {
        if (!input.taskId) return { ok: false, error: "缺少 taskId" };
        const res = await fetchWithTimeout(`${serverUrl}/api/tasks/${input.taskId}/commits`, { method: "GET" }, 10000);
        if (!res.ok) return { ok: false, error: `检查提交失败（HTTP ${res.status}）` };
        const raw = (await res.json()) as Record<string, unknown>;
        const commits: TaskCommitInspection = {
          taskId: asNumber(raw.taskId, input.taskId),
          branchName: asNullableString(raw.branchName),
          worktreePath: asNullableString(raw.worktreePath),
          worktreeExists: asBoolean(raw.worktreeExists, false),
          branchExists: asBoolean(raw.branchExists, false),
          baseRef: asNullableString(raw.baseRef),
          aheadCount: asNumber(raw.aheadCount, 0),
          behindCount: asNumber(raw.behindCount, 0),
          mergedCommitHash: asNullableString(raw.mergedCommitHash),
          deliveredBranchHash: asNullableString(raw.deliveredBranchHash),
          dirtyFiles: asStringArray(raw.dirtyFiles),
          commits: Array.isArray(raw.commits)
            ? raw.commits
                .map(asRecord)
                .filter((x): x is Record<string, unknown> => x !== null)
                .map((c) => ({
                  shortHash: asString(c.shortHash || asString(c.hash).slice(0, 7)),
                  subject: asString(c.subject),
                  author: asString(c.author),
                  committedAtUtc: asString(c.committedAtUtc),
                }))
            : [],
          diffStat: asNullableString(raw.diffStat),
          note: asNullableString(raw.note),
        };
        return { ok: true, error: null, commits };
      }

      case "task-file": {
        if (!input.taskId || !input.relativePath) return { ok: false, error: "缺少工单号或文件路径" };
        const encoded = encodeTaskFilePath(input.relativePath);
        const res = await fetchWithTimeout(
          `${serverUrl}/api/tasks/${input.taskId}/files/${encoded}?asText=true`,
          { method: "GET" },
          8000,
        );
        if (!res.ok) return { ok: false, error: `读取文件失败（HTTP ${res.status}）` };
        const raw = (await res.json()) as Record<string, unknown>;
        return { ok: true, error: null, taskFileContent: asString(raw.content) };
      }

      case "logs": {
        const qs = toQueryString({
          level: input.level,
          search: input.search,
          taskId: input.taskId,
          limit: input.limit ?? 150,
        });
        const res = await fetchWithTimeout(`${serverUrl}/api/logs${qs}`, { method: "GET" }, 6000);
        if (!res.ok) return { ok: false, error: `查询日志失败（HTTP ${res.status}）` };
        const raw = (await res.json()) as Record<string, unknown>;
        const logs: BoardLogEntry[] = Array.isArray(raw.entries)
          ? raw.entries
              .map(asRecord)
              .filter((x): x is Record<string, unknown> => x !== null)
              .map((e) => ({
                id: asNumber(e.id, 0),
                timestampUtc: asString(e.timestampUtc),
                level: asString(e.level, "Information"),
                category: asString(e.category),
                message: asString(e.message),
                exception: asNullableString(e.exception),
                taskId: asNullableNumber(e.taskId),
              }))
          : [];
        return { ok: true, error: null, logs };
      }

      case "log-files": {
        const qs = toQueryString({ kind: input.logKind ?? "all" });
        const res = await fetchWithTimeout(`${serverUrl}/api/logs/files${qs}`, { method: "GET" }, 6000);
        if (!res.ok) return { ok: false, error: `获取日志文件列表失败（HTTP ${res.status}）` };
        const raw = (await res.json()) as Record<string, unknown>;
        const logFiles: BoardLogFile[] = Array.isArray(raw.files)
          ? raw.files
              .map(asRecord)
              .filter((x): x is Record<string, unknown> => x !== null)
              .map((f) => ({
                kind: asString(f.kind, "server"),
                fileName: asString(f.fileName),
                fullPath: asString(f.fullPath),
                sizeBytes: asNumber(f.sizeBytes, 0),
                lastModifiedUtc: asString(f.lastModifiedUtc),
              }))
          : [];
        return { ok: true, error: null, logFiles };
      }

      case "log-file-content": {
        if (!input.file) return { ok: false, error: "缺少日志文件名" };
        const qs = toQueryString({
          kind: input.logKind === "test" ? "test" : "server",
          file: input.file,
          tailLines: input.tailLines ?? 300,
        });
        const res = await fetchWithTimeout(`${serverUrl}/api/logs/files/content${qs}`, { method: "GET" }, 8000);
        if (!res.ok) return { ok: false, error: `读取日志文件失败（HTTP ${res.status}）` };
        const raw = (await res.json()) as Record<string, unknown>;
        return { ok: true, error: null, logFileContent: asString(raw.content) };
      }

      case "worktrees": {
        const res = await fetchWithTimeout(`${serverUrl}/api/maintenance/worktrees`, { method: "GET" }, 10000);
        if (!res.ok) return { ok: false, error: `扫描工作树失败（HTTP ${res.status}）` };
        const raw = await res.json();
        const worktrees: OrphanWorktree[] = Array.isArray(raw)
          ? raw
              .map(asRecord)
              .filter((x): x is Record<string, unknown> => x !== null)
              .map((w) => ({
                worktreePath: asString(w.worktreePath),
                branchName: asNullableString(w.branchName),
                parsedTaskId: asNullableNumber(w.parsedTaskId),
                reason: asString(w.reason),
              }))
          : [];
        return { ok: true, error: null, worktrees };
      }

      case "update_status": {
        const res = await fetchWithTimeout(`${serverUrl}/api/update/status`, { method: "GET" }, 6000);
        if (!res.ok) return { ok: false, error: `获取更新状态失败（HTTP ${res.status}）` };
        const raw = await res.json();
        const updateStatus = parseUpdateStatus(raw);
        if (!updateStatus) return { ok: false, error: "更新状态返回格式异常" };
        return { ok: true, error: null, updateStatus };
      }

      case "system_status": {
        const res = await fetchWithTimeout(`${serverUrl}/api/system/status`, { method: "GET" }, 5000);
        if (!res.ok) return { ok: false, error: `获取系统状态失败（HTTP ${res.status}）` };
        const raw = await res.json();
        const systemStatus = parseSystemStatus(raw);
        if (!systemStatus) return { ok: false, error: "系统状态返回格式异常" };
        return { ok: true, error: null, systemStatus };
      }

      case "hibernate_status": {
        const qs = toQueryString({
          scope: input.scope ?? "all",
          repoId: input.repoId,
        });
        const res = await fetchWithTimeout(`${serverUrl}/api/system/hibernate-status${qs}`, { method: "GET" }, 6000);
        if (!res.ok) return { ok: false, error: `获取休眠状态失败（HTTP ${res.status}）` };
        const raw = await res.json();
        const hibernateStatus = parseHibernateStatus(raw);
        if (!hibernateStatus) return { ok: false, error: "休眠状态返回格式异常" };
        return { ok: true, error: null, hibernateStatus };
      }

      case "workflows": {
        const qs = toQueryString({
          kind: input.workflowKind,
          layer: input.layer,
          includeShadowed: input.includeShadowed,
        });
        const res = await fetchWithTimeout(`${serverUrl}/api/workflows${qs}`, { method: "GET" }, 8000);
        if (!res.ok) return { ok: false, error: `获取工作流列表失败（HTTP ${res.status}）` };
        const raw = asRecord(await res.json());
        const list = Array.isArray(raw?.workflows) ? raw.workflows : [];
        const workflows: WorkflowSummary[] = list
          .map(asRecord)
          .filter((x): x is Record<string, unknown> => x !== null)
          .map((w) => ({
            canonicalRef: asString(w.canonicalRef),
            bareId: asString(w.bareId),
            layer: asString(w.layer),
            kind: asString(w.kind, "Workflow"),
            name: asString(w.name),
            description: asString(w.description),
            isReadOnly: asBoolean(w.isReadOnly, false),
            sourceSha256: asString(w.sourceSha256),
            hasCommandVerify: asBoolean(w.hasCommandVerify, false),
            shadowedBy: asNullableString(w.shadowedBy),
            filePath: asNullableString(w.filePath),
          }));
        return { ok: true, error: null, workflows };
      }

      case "workflow-item": {
        if (!input.workflowId) return { ok: false, error: "缺少 workflowId" };
        const qs = toQueryString({ ref: input.workflowId });
        const res = await fetchWithTimeout(`${serverUrl}/api/workflows/item${qs}`, { method: "GET" }, 8000);
        if (!res.ok) return { ok: false, error: `读取工作流模板失败（HTTP ${res.status}）` };
        const w = asRecord(await res.json());
        if (!w) return { ok: false, error: "工作流返回格式异常" };
        const definition = parseWorkflowDefinition(w.definition);
        const workflowItem: WorkflowItem = {
          canonicalRef: asString(w.canonicalRef),
          bareId: asString(w.bareId),
          layer: asString(w.layer),
          kind: asString(w.kind, definition?.kind ?? "Workflow"),
          name: asString(w.name, definition?.name ?? ""),
          description: asString(w.description, definition?.description ?? ""),
          isReadOnly: asBoolean(w.isReadOnly, false),
          sourceSha256: asString(w.sourceSha256),
          hasCommandVerify: asBoolean(w.hasCommandVerify, false),
          hasCheckPresetVerify: typeof w.hasCheckPresetVerify === "boolean" ? w.hasCheckPresetVerify : undefined,
          valid: typeof w.valid === "boolean" ? w.valid : undefined,
          hasComments: typeof w.hasComments === "boolean" ? w.hasComments : undefined,
          shadowedBy: asNullableString(w.shadowedBy),
          filePath: asNullableString(w.filePath),
          yamlContent: asNullableString(w.yamlContent),
          definition,
          diagnostics: Array.isArray(w.diagnostics) ? parseWorkflowDiagnostics(w.diagnostics) : undefined,
          preview: parseWorkflowGraphPreview(w.preview),
        };
        return { ok: true, error: null, workflowItem };
      }

      case "workflow-validate": {
        const res = await fetchWithTimeout(
          `${serverUrl}/api/workflows/validate`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              workflowId: input.workflowId,
              yamlContent: input.yamlContent,
            }),
          },
          8000,
        );
        if (!res.ok) return { ok: false, error: `校验工作流失败（HTTP ${res.status}）` };
        const raw = asRecord(await res.json()) ?? {};
        const workflowValidation: WorkflowValidateOutput = {
          valid: asBoolean(raw.valid, false),
          hasCommandVerify: typeof raw.hasCommandVerify === "boolean" ? raw.hasCommandVerify : undefined,
          sessionLocalCompatible: typeof raw.sessionLocalCompatible === "boolean" ? raw.sessionLocalCompatible : undefined,
          workflowId: asNullableString(raw.workflowId),
          diagnostics: parseWorkflowDiagnostics(raw.diagnostics),
          sessionLocalDiagnostics: parseWorkflowDiagnostics(raw.sessionLocalDiagnostics),
          preview: parseWorkflowGraphPreview(raw.preview),
        };
        return { ok: true, error: null, workflowValidation };
      }

      case "workflow-preview": {
        const res = await fetchWithTimeout(
          `${serverUrl}/api/workflows/preview-graph`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              workflowId: input.workflowId,
              yamlContent: input.yamlContent,
            }),
          },
          8000,
        );
        if (!res.ok) return { ok: false, error: `预览工作流步骤图失败（HTTP ${res.status}）` };
        const raw = asRecord(await res.json()) ?? {};
        const workflowPreview: WorkflowPreviewGraphOutput = {
          valid: asBoolean(raw.valid, false),
          hasCommandVerify: typeof raw.hasCommandVerify === "boolean" ? raw.hasCommandVerify : undefined,
          diagnostics: parseWorkflowDiagnostics(raw.diagnostics),
          mermaid: asNullableString(raw.mermaid),
          graph: parseWorkflowGraphPreview(raw.graph),
        };
        return { ok: true, error: null, workflowPreview };
      }

      case "workflow-runs": {
        const qs = toQueryString({
          carrier: input.carrier || "session_local",
          activeOnly: input.activeOnly,
          limit: input.limit ?? 50,
        });
        const res = await fetchWithTimeout(`${serverUrl}/api/workflows/runs${qs}`, { method: "GET" }, 8000);
        if (!res.ok) return { ok: false, error: `读取工作流运行列表失败（HTTP ${res.status}）` };
        const raw = asRecord(await res.json());
        const list = Array.isArray(raw?.runs) ? raw.runs : [];
        const workflowRuns = list
          .map(parseWorkflowRunSummary)
          .filter((item): item is WorkflowRunSummary => item !== null);
        return { ok: true, error: null, workflowRuns };
      }

      case "workflow-run": {
        if (!input.runId) return { ok: false, error: "缺少 runId" };
        const res = await fetchWithTimeout(
          `${serverUrl}/api/workflows/runs/${encodeURIComponent(input.runId)}`,
          { method: "GET" },
          8000,
        );
        if (!res.ok) return { ok: false, error: `读取工作流运行状态失败（HTTP ${res.status}）` };
        const raw = asRecord(await res.json());
        const run = parseWorkflowRunSummary(raw?.run);
        if (!raw || !run) return { ok: false, error: "工作流运行详情格式异常" };
        const executions = Array.isArray(raw.executions)
          ? raw.executions
              .map(parseWorkflowStepExecution)
              .filter((x): x is WorkflowStepExecution => x !== null)
          : [];
        const rawPrompt = asRecord(raw.currentPrompt);
        const currentPrompt: WorkflowCurrentPrompt | null = rawPrompt
          ? {
              runId: asString(rawPrompt.runId, run.runId),
              taskId: asNullableNumber(rawPrompt.taskId),
              repoId: asNullableString(rawPrompt.repoId),
              workflowId: asString(rawPrompt.workflowId, run.workflowId),
              workflowName: asString(rawPrompt.workflowName, run.workflowName),
              status: asString(rawPrompt.status, run.status),
              isTerminal: asBoolean(rawPrompt.isTerminal, Boolean(run.isTerminal)),
              waitingApproval: asBoolean(rawPrompt.waitingApproval, Boolean(run.waitingApproval)),
              storageDirPath: asNullableString(rawPrompt.storageDirPath),
              stepId: asNullableString(rawPrompt.stepId),
              stepTitle: asNullableString(rawPrompt.stepTitle),
              stepKind: asNullableString(rawPrompt.stepKind),
              globalAttempt: asNullableNumber(rawPrompt.globalAttempt),
              loopIteration: asNullableNumber(rawPrompt.loopIteration),
              effectiveSessionMode: asNullableString(rawPrompt.effectiveSessionMode),
              prompt: asNullableString(rawPrompt.prompt),
              fullPrompt: asNullableString(rawPrompt.fullPrompt),
              outcomeSummary: asNullableString(rawPrompt.outcomeSummary),
              lastError: asNullableString(rawPrompt.lastError),
            }
          : null;
        const workflowRun: WorkflowRunDetail = {
          run,
          maxTotalSteps: asNumber(raw.maxTotalSteps, 50),
          currentPrompt,
          executions,
          pendingApproval: parseWorkflowPendingApproval(raw.pendingApproval, run.runId),
        };
        return { ok: true, error: null, workflowRun };
      }

      case "workflow-trace": {
        if (!input.runId) return { ok: false, error: "缺少 runId" };
        const res = await fetchWithTimeout(
          `${serverUrl}/api/workflows/runs/${encodeURIComponent(input.runId)}/trace?budgetBytes=65536`,
          { method: "GET" },
          8000,
        );
        if (!res.ok) return { ok: false, error: `读取工作流运行轨迹失败（HTTP ${res.status}）` };
        const raw = asRecord(await res.json());
        if (!raw) return { ok: false, error: "工作流运行轨迹格式异常" };
        const workflowStepExecutions = Array.isArray(raw.workflowStepExecutions)
          ? raw.workflowStepExecutions
              .map(parseWorkflowStepExecution)
              .filter((x): x is WorkflowStepExecution => x !== null)
          : [];
        const workflowTrace: WorkflowTraceResult = {
          runId: asNullableString(raw.runId),
          workflowId: asNullableString(raw.workflowId),
          workflowStepExecutions,
        };
        return { ok: true, error: null, workflowTrace };
      }

      case "workflow-approval": {
        if (!input.runId) return { ok: false, error: "缺少 runId" };
        const res = await fetchWithTimeout(
          `${serverUrl}/api/workflows/runs/${encodeURIComponent(input.runId)}/approval`,
          { method: "GET" },
          8000,
        );
        if (!res.ok) return { ok: false, error: `读取工作流审批详情失败（HTTP ${res.status}）` };
        const raw = await res.json();
        const workflowApproval = parseWorkflowPendingApproval(raw, input.runId);
        return { ok: true, error: null, workflowApproval };
      }

      case "workflow-analytics": {
        const qs = toQueryString({
          workflowId: input.workflowId,
          runId: input.runId,
          limit: input.limit,
          carrier: input.carrier,
          includeRounds: input.includeRounds,
        });
        const res = await fetchWithTimeout(`${serverUrl}/api/workflows/analytics${qs}`, { method: "GET" }, 8000);
        if (!res.ok) return { ok: false, error: `读取工作流统计失败（HTTP ${res.status}）` };
        const raw = await res.json();
        const workflowAnalytics = parseWorkflowAnalyticsResult(raw);
        if (!workflowAnalytics) return { ok: false, error: "工作流统计返回格式异常" };
        return { ok: true, error: null, workflowAnalytics };
      }

      case "checkpoints": {
        if (!input.taskId) return { ok: false, error: "缺少 taskId" };
        const res = await fetchWithTimeout(
          `${serverUrl}/api/tasks/${input.taskId}/checkpoints`,
          { method: "GET" },
          8000,
        );
        if (!res.ok) return { ok: false, error: `读取检查点列表失败（HTTP ${res.status}）` };
        const raw = asRecord(await res.json());
        const list = Array.isArray(raw?.checkpoints) ? raw.checkpoints : [];
        const checkpoints = list
          .map(parseVcsCheckpointInfo)
          .filter((item): item is VcsCheckpointInfo => item !== null);
        return { ok: true, error: null, checkpoints };
      }

      case "steering": {
        if (!input.taskId) return { ok: false, error: "缺少 taskId" };
        const res = await fetchWithTimeout(
          `${serverUrl}/api/tasks/${input.taskId}/steering`,
          { method: "GET" },
          8000,
        );
        if (!res.ok) return { ok: false, error: `读取补充指令列表失败（HTTP ${res.status}）` };
        const raw = asRecord(await res.json());
        const rawNotes = Array.isArray(raw?.notes) ? raw.notes : [];
        const notes: TaskSteeringNote[] = rawNotes
          .map((item): TaskSteeringNote | null => {
            const rec = asRecord(item);
            if (!rec) return null;
            return {
              id: Number(rec.id ?? 0),
              taskId: Number(rec.taskId ?? input.taskId),
              workflowRunId: asNullableString(rec.workflowRunId),
              author: asString(rec.author, "human"),
              content: asString(rec.content, ""),
              deliveryMode: asString(rec.deliveryMode, "NextStepBoundary"),
              baseRevision: Number(rec.baseRevision ?? 1),
              deliveryChannel: asString(rec.deliveryChannel, "queued"),
              createdAtUtc: asString(rec.createdAtUtc, ""),
              consumedAtUtc: asNullableString(rec.consumedAtUtc),
              consumedByStepExecutionId: asNullableString(rec.consumedByStepExecutionId),
            };
          })
          .filter((n): n is TaskSteeringNote => n !== null);
        const steering: TaskSteeringList = {
          taskId: Number(raw?.taskId ?? input.taskId),
          adapterName: asNullableString(raw?.adapterName) ?? undefined,
          supportsLiveSteering: typeof raw?.supportsLiveSteering === "boolean" ? raw.supportsLiveSteering : undefined,
          steeringDegradationReason: asNullableString(raw?.steeringDegradationReason),
          pendingCount: Number(raw?.pendingCount ?? notes.filter((n) => !n.consumedAtUtc).length),
          totalCount: Number(raw?.totalCount ?? notes.length),
          notes,
        };
        return { ok: true, error: null, steering };
      }

      case "governance": {
        if (!input.taskId) return { ok: false, error: "缺少 taskId" };
        const res = await fetchWithTimeout(
          `${serverUrl}/api/tasks/${input.taskId}/governance`,
          { method: "GET" },
          8000,
        );
        if (!res.ok) return { ok: false, error: `读取治理详情失败（HTTP ${res.status}）` };
        const governance = parseTaskGovernanceDetail(await res.json());
        if (!governance) return { ok: false, error: "治理详情返回格式异常" };
        return { ok: true, error: null, governance };
      }

      case "checkpoint-diff": {
        if (!input.taskId) return { ok: false, error: "缺少 taskId" };
        const qs = toQueryString({
          fromCheckpointId: input.fromCheckpointId,
          maxBytes: input.maxBytes,
        });
        const res = await fetchWithTimeout(
          `${serverUrl}/api/tasks/${input.taskId}/checkpoints/diff${qs}`,
          { method: "GET" },
          10000,
        );
        if (!res.ok) return { ok: false, error: `读取检查点 Diff 失败（HTTP ${res.status}）` };
        const raw = asRecord(await res.json());
        if (!raw) return { ok: false, error: "检查点 Diff 返回格式异常" };
        const files: VcsCheckpointFileLineChange[] = Array.isArray(raw.files)
          ? raw.files
              .map(asRecord)
              .filter((f): f is Record<string, unknown> => f !== null)
              .map((f) => ({
                relativePath: asString(f.relativePath),
                changeKind: asString(f.changeKind, "Modified"),
                isBinary: asBoolean(f.isBinary, false),
                addedLines: asNumber(f.addedLines, 0),
                removedLines: asNumber(f.removedLines, 0),
                changedLineRanges: Array.isArray(f.changedLineRanges) ? asStringArray(f.changedLineRanges) : [],
              }))
          : [];
        const checkpointDiff: VcsCheckpointDiffResult = {
          taskId: asNullableNumber(raw.taskId) ?? undefined,
          mode: asString(raw.mode, "cumulative"),
          fromCheckpointId: asNullableString(raw.fromCheckpointId),
          baselineId: asString(raw.baselineId),
          fromGitHeadCommit: asNullableString(raw.fromGitHeadCommit),
          currentGitHeadCommit: asNullableString(raw.currentGitHeadCommit),
          files,
          totalAddedLines: asNumber(raw.totalAddedLines, 0),
          totalRemovedLines: asNumber(raw.totalRemovedLines, 0),
          unifiedDiff: asString(raw.unifiedDiff),
          truncated: asBoolean(raw.truncated, false),
          maxBytes: asNumber(raw.maxBytes, 131072),
        };
        return { ok: true, error: null, checkpointDiff };
      }

      case "recent-events": {
        const qs = toQueryString({
          since: input.sinceSeq,
          limit: input.limit ?? 20,
          repoId: input.repoId,
        });
        const res = await fetchWithTimeout(
          `${serverUrl}/api/events/recent${qs}`,
          { method: "GET" },
          5000,
        );
        if (!res.ok) return { ok: false, error: `读取活动事件流失败（HTTP ${res.status}）` };
        const raw = asRecord(await res.json()) ?? {};
        const activityEvents = Array.isArray(raw.events)
          ? raw.events
              .map(parseBoardActivityEvent)
              .filter((x): x is BoardActivityEvent => x !== null)
          : [];
        return {
          ok: true,
          error: null,
          activityEvents,
          latestActivitySeq: asNumber(raw.latestSeq, 0),
          resyncRequired: asBoolean(raw.resyncRequired, false),
        };
      }

      case "extensions": {
        const qs = toQueryString({
          includeShadowed: input.includeShadowed ? "true" : undefined,
        });
        const res = await fetchWithTimeout(`${serverUrl}/api/extensions${qs}`, { method: "GET" }, 8000);
        if (!res.ok) return { ok: false, error: `查询扩展列表失败（HTTP ${res.status}）` };
        const raw = asRecord(await res.json()) ?? {};
        const extensions = Array.isArray(raw.extensions) ? (raw.extensions as ExtensionSummary[]) : [];
        return { ok: true, error: null, extensions };
      }

      case "extension-jobs": {
        const qs = toQueryString({
          extensionRef: input.extensionRef,
          taskId: input.taskId,
          limit: input.limit ?? 20,
        });
        const res = await fetchWithTimeout(`${serverUrl}/api/extensions/jobs${qs}`, { method: "GET" }, 8000);
        if (!res.ok) return { ok: false, error: `查询扩展作业列表失败（HTTP ${res.status}）` };
        const raw = asRecord(await res.json()) ?? {};
        const extensionJobs = Array.isArray(raw.jobs) ? (raw.jobs as ExtensionJob[]) : [];
        return { ok: true, error: null, extensionJobs };
      }
    }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "查询失败" };
  }
}

export async function runBoardAction(input: RpcInput<typeof runBoardActionRpc>) {
  const serverUrl = getServerUrl();
  try {
    let url = "";
    let method = "POST";
    let body: string | undefined;
    let timeoutMs = 8000;
    let defaultOkMessage = "操作已执行。";

    switch (input.action) {
      case "switch-repo": {
        const repoId = input.repoId?.trim() ?? "";
        if (!repoId) return { ok: false, message: "缺少目标仓库 ID。" };
        url = `${serverUrl}/api/repos/${encodeURIComponent(repoId)}/activate`;
        method = "POST";
        defaultOkMessage = "已切换当前仓库。";
        break;
      }

      case "add-repo": {
        url = `${serverUrl}/api/repos`;
        method = "POST";
        body = JSON.stringify(input.repoPayload ?? {});
        timeoutMs = 15000;
        defaultOkMessage = "已添加仓库。";
        break;
      }

      case "update-repo": {
        const repoId = input.repoId?.trim() ?? "";
        if (!repoId) return { ok: false, message: "缺少目标仓库 ID。" };
        url = `${serverUrl}/api/repos/${encodeURIComponent(repoId)}`;
        method = "PUT";
        body = JSON.stringify(input.repoPayload ?? {});
        defaultOkMessage = "已更新仓库配置。";
        break;
      }

      case "remove-repo": {
        const repoId = input.repoId?.trim() ?? "";
        if (!repoId) return { ok: false, message: "缺少目标仓库 ID。" };
        url = `${serverUrl}/api/repos/${encodeURIComponent(repoId)}${input.force ? "?force=true" : ""}`;
        method = "DELETE";
        defaultOkMessage = "已移除仓库。";
        break;
      }

      case "update-user-config": {
        url = `${serverUrl}/api/user-config`;
        method = "PUT";
        body = JSON.stringify(input.userConfig ?? {});
        defaultOkMessage = "已保存逐用户默认配置。";
        break;
      }

      case "update_check": {
        url = `${serverUrl}/api/update/check`;
        method = "POST";
        body = "{}";
        timeoutMs = 30000;
        defaultOkMessage = "已完成更新检查。";
        break;
      }

      case "update_apply": {
        url = `${serverUrl}/api/update/apply`;
        method = "POST";
        body = JSON.stringify({ forceDuringMerge: Boolean(input.forceDuringMerge) });
        timeoutMs = 30000;
        defaultOkMessage = "已启动一键热更新。";
        break;
      }

      case "update_cancel": {
        url = `${serverUrl}/api/update/cancel`;
        method = "POST";
        body = "{}";
        defaultOkMessage = "已取消更新。";
        break;
      }

      case "update_dismiss_result": {
        url = `${serverUrl}/api/update/dismiss-result`;
        method = "POST";
        body = "{}";
        defaultOkMessage = "已关闭更新结果提示。";
        break;
      }

      case "system_restart": {
        url = `${serverUrl}/api/system/restart`;
        method = "POST";
        body = "{}";
        defaultOkMessage = "已触发重启，AgentBoard 服务将在数秒内重新上线。";
        break;
      }

      case "system_shutdown": {
        url = `${serverUrl}/api/system/stop`;
        method = "POST";
        body = "{}";
        defaultOkMessage = "已发送关闭指令，AgentBoard 服务即将停止。";
        break;
      }

      case "hibernate": {
        const drainSeconds = Math.max(0, Math.min(300, Math.round(input.drainMergeTimeoutSeconds ?? 15)));
        url = `${serverUrl}/api/system/hibernate`;
        method = "POST";
        body = JSON.stringify({
          scope: input.scope ?? "all",
          repoId: input.repoId,
          reason: input.reason ?? "用户通过 Paseo 看板触发一键休眠",
          triggeredBy: "paseo_ui",
          drainMergeTimeoutSeconds: drainSeconds,
        });
        timeoutMs = Math.max(45000, (drainSeconds + 25) * 1000);
        defaultOkMessage = "已执行全局一键休眠。";
        break;
      }

      case "resume": {
        url = `${serverUrl}/api/system/resume`;
        method = "POST";
        body = JSON.stringify({
          scope: input.scope ?? "all",
          repoId: input.repoId,
          reason: input.reason ?? "用户通过 Paseo 看板触发一键恢复",
          triggeredBy: "paseo_ui",
        });
        timeoutMs = 45000;
        defaultOkMessage = "已恢复全部已休眠会话。";
        break;
      }

      case "create-task": {
        const req = input.createTask;
        const title = req?.title.trim() ?? "";
        if (!req || title.length === 0) return { ok: false, message: "请输入工单标题。" };
        const model = req.model.trim();
        if (model.length === 0) return { ok: false, message: "请输入或选择有效的模型 ID。" };
        url = `${serverUrl}/api/tasks`;
        method = "POST";
        const payload: Record<string, unknown> = {
          title,
          description: req.description.trim(),
          executionMode: req.executionMode,
          priority: Math.round(req.priority),
          autoMerge: req.autoMerge,
          adapterName: req.adapterName.trim(),
          model,
          publishImmediately: req.publishImmediately,
          dependencyIds: req.dependencyIds ?? [],
          tagIds: req.tagIds ?? [],
          requireWalkthrough: Boolean(req.requireWalkthrough),
        };
        if (req.verifyPreset && req.verifyPreset.trim().length > 0) {
          payload.verifyPreset = req.verifyPreset.trim();
        }
        if (typeof req.parentTaskId === "number" && req.parentTaskId > 0) {
          payload.parentTaskId = Math.round(req.parentTaskId);
        }
        if (req.workflowId && req.workflowId.trim().length > 0) {
          payload.workflowId = req.workflowId.trim();
        }
        if (req.workflowInputs && Object.keys(req.workflowInputs).length > 0) {
          payload.workflowInputs = req.workflowInputs;
        }
        body = JSON.stringify(payload);
        defaultOkMessage = "已创建工单。";
        break;
      }

      case "update-task": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        const req = input.updateTask;
        if (!req) return { ok: false, message: "缺少更新内容。" };
        url = `${serverUrl}/api/tasks/${input.taskId}`;
        method = "PUT";
        const payload: Record<string, unknown> = {};
        if (req.title !== undefined) payload.title = req.title.trim();
        if (req.description !== undefined) payload.description = req.description.trim();
        if (req.executionMode !== undefined) payload.executionMode = req.executionMode;
        if (req.workflowId !== undefined) payload.workflowId = req.workflowId ? req.workflowId.trim() : null;
        if (req.clearWorkflowId) payload.clearWorkflowId = true;
        if (req.workflowInputs !== undefined) payload.workflowInputs = req.workflowInputs;
        if (req.clearWorkflowInputs) payload.clearWorkflowInputs = true;
        if (req.priority !== undefined) payload.priority = Math.round(req.priority);
        if (req.autoMerge !== undefined) payload.autoMerge = req.autoMerge;
        if (req.adapterName !== undefined) payload.adapterName = req.adapterName.trim();
        if (req.model !== undefined) payload.model = req.model.trim();
        if (req.verifyPreset !== undefined) payload.verifyPreset = req.verifyPreset.trim();
        if (req.parentTaskId !== undefined) {
          if (req.parentTaskId === null) {
            payload.clearParentTaskId = true;
          } else {
            payload.parentTaskId = Math.round(req.parentTaskId);
          }
        }
        if (req.dependencyIds !== undefined) payload.dependencyIds = req.dependencyIds;
        if (req.tagIds !== undefined) payload.tagIds = req.tagIds;
        if (req.requireWalkthrough !== undefined) payload.requireWalkthrough = req.requireWalkthrough;
        if (typeof input.expectedRevision === "number" && input.expectedRevision > 0) {
          payload.expectedRevision = Math.round(input.expectedRevision);
        }
        body = JSON.stringify(payload);
        defaultOkMessage = `已更新工单 #${input.taskId}。`;
        break;
      }

      case "attach-session": {
        const sid = input.sessionId?.trim() ?? "";
        if (!sid) return { ok: false, message: "请输入现有会话 ID。" };
        url = `${serverUrl}/api/tasks/attach-session`;
        method = "POST";
        body = JSON.stringify({
          sessionId: sid,
          title: input.title?.trim() || undefined,
          description: input.description?.trim() || undefined,
          autoCompleteOnIdlePush: input.autoCompleteOnIdlePush ?? true,
        });
        defaultOkMessage = "已绑定现有会话为追踪工单。";
        break;
      }

      case "archive-batch": {
        const taskIds = (input.taskIds ?? []).filter((id) => Number.isFinite(id) && id > 0);
        if (taskIds.length === 0) return { ok: false, message: "没有可归档的工单。" };
        url = `${serverUrl}/api/tasks/archive-batch`;
        method = "POST";
        body = JSON.stringify({ taskIds, archived: input.archived ?? true });
        timeoutMs = 15000;
        defaultOkMessage = `已归档 ${taskIds.length} 条工单。`;
        break;
      }

      case "archive": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/archive`;
        method = "POST";
        body = JSON.stringify({
          archived: input.archived ?? true,
          includeSubtasks: Boolean(input.includeSubtasks),
        });
        timeoutMs = 15000;
        defaultOkMessage = input.archived === false ? `已恢复工单 #${input.taskId}。` : `已归档工单 #${input.taskId}。`;
        break;
      }

      case "approve-plan": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/approve-plan`;
        method = "POST";
        const approveBody: Record<string, unknown> = { launchNewSession: input.launchNewSession ?? true };
        if (typeof input.expectedRevision === "number" && input.expectedRevision > 0) {
          approveBody.expectedRevision = Math.round(input.expectedRevision);
        }
        if (input.expectedPlanSha256?.trim()) {
          approveBody.expectedPlanSha256 = input.expectedPlanSha256.trim();
        }
        body = JSON.stringify(approveBody);
        defaultOkMessage = `已批准工单 #${input.taskId} 方案并开工。`;
        break;
      }

      case "approve-expand": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/governance/expand-scope`;
        method = "POST";
        const expandBody: Record<string, unknown> = {
          ...(input.pendingRevisionId ? { pendingRevisionId: input.pendingRevisionId } : {}),
          ...(input.paths ? { paths: input.paths } : {}),
          ...(input.reason?.trim() ? { reason: input.reason.trim() } : {}),
          ...(input.approvalText?.trim() ? { approvalText: input.approvalText.trim() } : {}),
          ...(typeof input.allowExcludedOverride === "boolean"
            ? { allowExcludedOverride: input.allowExcludedOverride }
            : {}),
          ...(typeof input.expectedRevision === "number" ? { expectedRevision: Math.round(input.expectedRevision) } : {}),
        };
        body = JSON.stringify(expandBody);
        defaultOkMessage = `已批准工单 #${input.taskId} 扩范围申请${input.allowExcludedOverride ? "（含黑名单精确豁免）" : ""}。`;
        break;
      }

      case "submit-merge": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/submit-merge`;
        method = "POST";
        const submitPayload: Record<string, unknown> = {
          completionSummary: input.summary?.trim() || "手动送入交付队列",
        };
        if (typeof input.acknowledgeMessages === "boolean") {
          submitPayload.acknowledgeMessages = input.acknowledgeMessages;
        }
        if (typeof input.skipTestCheck === "boolean") {
          submitPayload.skipTestCheck = input.skipTestCheck;
        }
        if (input.selfReviewSummary?.trim()) {
          submitPayload.selfReviewSummary = input.selfReviewSummary.trim();
        }
        if (Array.isArray(input.reviewFindings)) {
          submitPayload.reviewFindings = input.reviewFindings;
        }
        body = JSON.stringify(submitPayload);
        defaultOkMessage = `工单 #${input.taskId} 已送入交付队列。`;
        break;
      }

      case "complete": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/complete`;
        method = "POST";
        body = JSON.stringify({ completionSummary: input.summary?.trim() || "手动标记完成" });
        defaultOkMessage = `工单 #${input.taskId} 已标记完成。`;
        break;
      }

      case "cancel": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/cancel`;
        method = "POST";
        body = JSON.stringify({
          cascadePolicy: input.cascadePolicy || "KeepDependentsBlocked",
          cleanupWorktree: Boolean(input.cleanupWorktree),
          reason: input.reason?.trim() || undefined,
        });
        defaultOkMessage = `已撤销工单 #${input.taskId}。`;
        break;
      }

      case "retry": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/retry`;
        method = "POST";
        body = JSON.stringify(input.retryMode ? { retryMode: input.retryMode } : {});
        defaultOkMessage = `工单 #${input.taskId} 已重新激活。`;
        break;
      }

      case "workflow-approval": {
        const runId = input.runId?.trim() ?? "";
        if (!runId) return { ok: false, message: "缺少工作流运行编号 runId。" };
        const approvalNonce = input.approvalNonce?.trim() ?? "";
        if (!approvalNonce) return { ok: false, message: "缺少审批凭证 approvalNonce。" };
        url = `${serverUrl}/api/workflows/runs/${encodeURIComponent(runId)}/approval`;
        method = "POST";
        const wfApprovalBody: Record<string, unknown> = {
          approved: Boolean(input.approved),
          approvalNonce,
          note: input.note?.trim() || undefined,
        };
        const expectedTaskRev = input.expectedTaskRevision ?? input.expectedRevision;
        if (typeof expectedTaskRev === "number" && expectedTaskRev > 0) {
          wfApprovalBody.expectedTaskRevision = Math.round(expectedTaskRev);
        }
        body = JSON.stringify(wfApprovalBody);
        defaultOkMessage = input.approved ? "已批准工作流人工审批。" : "已驳回当前工作流步骤。";
        break;
      }

      case "workflow-start-local": {
        const wfId = input.workflowId?.trim() ?? "";
        if (!wfId) return { ok: false, message: "缺少工作流模板 ID。" };
        url = `${serverUrl}/api/workflows/runs`;
        method = "POST";
        body = JSON.stringify({
          workflowId: wfId,
          inputs: input.workflowInputs && Object.keys(input.workflowInputs).length > 0 ? input.workflowInputs : undefined,
          adapterName: input.adapterName?.trim() || undefined,
          model: input.modelId?.trim() || undefined,
        });
        defaultOkMessage = `已启动轻量工作流 (${wfId})。`;
        break;
      }

      case "workflow-cancel-local": {
        const runId = input.runId?.trim() ?? "";
        if (!runId) return { ok: false, message: "缺少工作流运行编号 runId。" };
        url = `${serverUrl}/api/workflows/runs/${encodeURIComponent(runId)}/cancel`;
        method = "POST";
        body = JSON.stringify({ reason: input.reason?.trim() || "用户在 Paseo 面板取消轻量工作流" });
        defaultOkMessage = `已取消轻量工作流 ${runId}。`;
        break;
      }

      case "checkpoint-save": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/checkpoints`;
        method = "POST";
        body = JSON.stringify({ label: input.checkpointLabel?.trim() || undefined });
        timeoutMs = 15000;
        defaultOkMessage = `已为工单 #${input.taskId} 保存检查点。`;
        break;
      }

      case "checkpoint-rollback": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        const cpId = input.checkpointId?.trim() ?? "";
        if (!cpId) return { ok: false, message: "缺少检查点编号 checkpointId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/checkpoints/rollback`;
        method = "POST";
        body = JSON.stringify({
          checkpointId: cpId,
          ...(input.force ? { force: true } : {}),
        });
        timeoutMs = 15000;
        defaultOkMessage = `已将工单 #${input.taskId} 回滚至检查点 ${cpId}。`;
        break;
      }

      case "requeue": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/requeue`;
        method = "POST";
        body = JSON.stringify({ reason: input.reason?.trim() || "手动重置回排队" });
        defaultOkMessage = `工单 #${input.taskId} 已重置回排队。`;
        break;
      }

      case "force-wake": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/force-wake`;
        method = "POST";
        body = JSON.stringify({ reason: input.reason?.trim() || "用户手动强制唤醒" });
        defaultOkMessage = `已强制唤醒工单 #${input.taskId}。`;
        break;
      }

      case "send-message": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        const content = input.messageContent?.trim() ?? "";
        if (!content) return { ok: false, message: "请输入消息内容。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/messages`;
        method = "POST";
        body = JSON.stringify({
          senderRole: "User",
          kind: input.messageKind || "Instruction",
          content,
          attachmentIds: [],
        });
        defaultOkMessage = "消息已发送。";
        break;
      }

      case "steer-task": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        const content = input.messageContent?.trim() ?? "";
        if (!content) return { ok: false, message: "请输入补充指令内容。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/steer`;
        method = "POST";
        body = JSON.stringify({
          content,
          author: input.steerAuthor || "human",
          live: Boolean(input.steerLive),
          deliveryMode: input.steerDeliveryMode || (input.steerLive ? "LiveIfSupported" : "NextStepBoundary"),
          expectedRevision: input.expectedRevision,
        });
        defaultOkMessage = input.steerLive
          ? "已提交补充指令（若当前 Harness 不支持即时追发将自动安全降级入队）。"
          : "补充指令已排队，将在下一步骤边界生效。";
        break;
      }

      case "ack-messages": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/messages/ack`;
        method = "POST";
        body = "{}";
        defaultOkMessage = "已确认全部未读消息。";
        break;
      }

      case "write-task-file": {
        if (!input.taskId || !input.relativePath?.trim()) {
          return { ok: false, message: "缺少工单编号或文件路径。" };
        }
        const encoded = encodeTaskFilePath(input.relativePath.trim());
        url = `${serverUrl}/api/tasks/${input.taskId}/files/${encoded}`;
        method = "PUT";
        body = JSON.stringify({
          content: input.fileContent ?? "",
          markAsPlan: Boolean(input.markAsPlan),
          markAsWalkthrough: Boolean(input.markAsWalkthrough),
        });
        defaultOkMessage = `已保存文档 ${input.relativePath.trim()}。`;
        break;
      }

      case "update-runtime": {
        url = `${serverUrl}/api/runtime`;
        method = "PUT";
        const payload: Record<string, unknown> = {};
        if (typeof input.dispatchPaused === "boolean") payload.dispatchPaused = input.dispatchPaused;
        if (typeof input.queuesPaused === "boolean") payload.queuesPaused = input.queuesPaused;
        if (typeof input.maxConcurrency === "number") payload.maxConcurrency = input.maxConcurrency;
        if (typeof input.maxConcurrentTestRuns === "number") payload.maxConcurrentTestRuns = input.maxConcurrentTestRuns;
        if (typeof input.testMaxCpuCores === "number") payload.testMaxCpuCores = input.testMaxCpuCores;
        if (typeof input.clearMergeLock === "boolean") payload.clearMergeLock = input.clearMergeLock;
        body = JSON.stringify(payload);
        defaultOkMessage = input.clearMergeLock ? "已解除合并独占锁。" : "运行配置已更新。";
        break;
      }

      case "fast-forward-main":
        url = `${serverUrl}/api/maintenance/fast-forward-main`;
        method = "POST";
        body = JSON.stringify({ cleanUntracked: Boolean(input.cleanUntracked) });
        timeoutMs = 30000;
        defaultOkMessage = "已将本地 main 快进至远端。";
        break;

      case "probe-adapter": {
        const name = input.adapterName?.trim() ?? "";
        if (!name) return { ok: false, message: "缺少运行环境名称。" };
        url = `${serverUrl}/api/adapters/${encodeURIComponent(name)}/probe`;
        method = "POST";
        timeoutMs = 15000;
        defaultOkMessage = `已检测 ${name} 连接状态。`;
        break;
      }

      case "refresh-adapter-models": {
        const name = input.adapterName?.trim() ?? "";
        if (!name) return { ok: false, message: "缺少运行环境名称。" };
        url = `${serverUrl}/api/adapters/${encodeURIComponent(name)}/models/refresh`;
        method = "POST";
        timeoutMs = 15000;
        defaultOkMessage = `已刷新 ${name} 模型列表。`;
        break;
      }

      case "perf-set-enabled":
        url = `${serverUrl}/api/performance-plans/enabled`;
        method = "PUT";
        body = JSON.stringify({ enabled: Boolean(input.enabled) });
        defaultOkMessage = input.enabled ? "已启用自动性能计划。" : "已停用自动性能计划。";
        break;

      case "perf-apply-preset":
        if (!input.presetId) return { ok: false, message: "缺少预设 ID。" };
        url = `${serverUrl}/api/performance-plans/presets/${encodeURIComponent(input.presetId)}/apply`;
        method = "POST";
        body = JSON.stringify({ notify: Boolean(input.notify) });
        timeoutMs = 45000;
        defaultOkMessage = "已应用性能预设。";
        break;

      case "perf-save-preset":
        url = `${serverUrl}/api/performance-plans/presets`;
        method = "POST";
        body = JSON.stringify(input.preset ?? {});
        defaultOkMessage = "已保存性能预设。";
        break;

      case "perf-delete-preset":
        if (!input.presetId) return { ok: false, message: "缺少预设 ID。" };
        url = `${serverUrl}/api/performance-plans/presets/${encodeURIComponent(input.presetId)}`;
        method = "DELETE";
        defaultOkMessage = "已删除性能预设。";
        break;

      case "perf-save-rule":
        url = `${serverUrl}/api/performance-plans/rules`;
        method = "POST";
        body = JSON.stringify(input.rule ?? {});
        defaultOkMessage = "已保存定时计划规则。";
        break;

      case "perf-delete-rule":
        if (!input.ruleId) return { ok: false, message: "缺少规则 ID。" };
        url = `${serverUrl}/api/performance-plans/rules/${encodeURIComponent(input.ruleId)}`;
        method = "DELETE";
        defaultOkMessage = "已删除定时计划规则。";
        break;

      case "perf-toggle-rule":
        if (!input.ruleId) return { ok: false, message: "缺少规则 ID。" };
        url = `${serverUrl}/api/performance-plans/rules/${encodeURIComponent(input.ruleId)}/toggle`;
        method = "POST";
        body = JSON.stringify({ enabled: Boolean(input.enabled) });
        defaultOkMessage = input.enabled ? "已启用定时规则。" : "已停用定时规则。";
        break;

      case "perf-apply-template":
        url = `${serverUrl}/api/performance-plans/apply-template`;
        method = "POST";
        body = JSON.stringify({ replaceExisting: Boolean(input.replaceExisting) });
        defaultOkMessage = "已载入推荐作息预设与定时规则。";
        break;

      case "create-schedule":
        url = `${serverUrl}/api/schedules`;
        method = "POST";
        body = JSON.stringify(input.schedule ?? {});
        defaultOkMessage = "已创建定时任务。";
        break;

      case "update-schedule":
        if (!input.scheduleId) return { ok: false, message: "缺少定时任务 ID。" };
        url = `${serverUrl}/api/schedules/${input.scheduleId}`;
        method = "PUT";
        body = JSON.stringify(input.schedule ?? {});
        defaultOkMessage = "已更新定时任务。";
        break;

      case "delete-schedule":
        if (!input.scheduleId) return { ok: false, message: "缺少定时任务 ID。" };
        url = `${serverUrl}/api/schedules/${input.scheduleId}`;
        method = "DELETE";
        defaultOkMessage = "已删除定时任务。";
        break;

      case "toggle-schedule":
        if (!input.scheduleId) return { ok: false, message: "缺少定时任务 ID。" };
        url = `${serverUrl}/api/schedules/${input.scheduleId}/toggle`;
        method = "POST";
        body = JSON.stringify({ enabled: Boolean(input.enabled) });
        defaultOkMessage = input.enabled ? "已启用定时任务。" : "已停用定时任务。";
        break;

      case "trigger-schedule":
        if (!input.scheduleId) return { ok: false, message: "缺少定时任务 ID。" };
        url = `${serverUrl}/api/schedules/${input.scheduleId}/trigger`;
        method = "POST";
        timeoutMs = 20000;
        defaultOkMessage = "已手动触发定时任务。";
        break;

      case "clear-schedule-warning":
        if (!input.scheduleId) return { ok: false, message: "缺少定时任务 ID。" };
        url = `${serverUrl}/api/schedules/${input.scheduleId}/clear-warning`;
        method = "POST";
        defaultOkMessage = "已清除重入告警。";
        break;

      case "create-tag":
        url = `${serverUrl}/api/tags`;
        method = "POST";
        body = JSON.stringify(input.tag ?? {});
        defaultOkMessage = "已创建标签。";
        break;

      case "update-tag":
        if (!input.tagId) return { ok: false, message: "缺少标签 ID。" };
        url = `${serverUrl}/api/tags/${input.tagId}`;
        method = "PUT";
        body = JSON.stringify(input.tag ?? {});
        defaultOkMessage = "已更新标签。";
        break;

      case "delete-tag":
        if (!input.tagId) return { ok: false, message: "缺少标签 ID。" };
        url = `${serverUrl}/api/tags/${input.tagId}?policy=${encodeURIComponent(input.deletePolicy || "PromoteChildren")}`;
        method = "DELETE";
        defaultOkMessage = "已删除标签。";
        break;

      case "seed-default-tags":
        url = `${serverUrl}/api/tags/seed-defaults`;
        method = "POST";
        defaultOkMessage = "已导入默认标签。";
        break;

      case "save-model":
        url = `${serverUrl}/api/models`;
        method = "POST";
        body = JSON.stringify({
          adapterName: input.adapterName?.trim() || "paseo",
          modelId: input.modelId?.trim() || "",
          displayName: input.displayName?.trim() || "",
          description: input.description?.trim() || "",
        });
        defaultOkMessage = "已保存模型配置。";
        break;

      case "delete-model":
        if (!input.adapterName || !input.modelId) return { ok: false, message: "缺少环境或模型 ID。" };
        url = `${serverUrl}/api/models/${encodeURIComponent(input.adapterName)}/${encodeURIComponent(input.modelId)}`;
        method = "DELETE";
        defaultOkMessage = "已删除自定义模型。";
        break;

      case "cleanup-worktrees":
        url = `${serverUrl}/api/maintenance/worktrees/cleanup`;
        method = "POST";
        body = JSON.stringify({
          worktreePaths: input.worktreePaths ?? [],
          deleteBranches: Boolean(input.deleteBranches),
        });
        timeoutMs = 20000;
        defaultOkMessage = "已清理残留工作树。";
        break;

      case "extension-plan":
        url = `${serverUrl}/api/extensions/plan`;
        method = "POST";
        body = JSON.stringify({
          extensionRef: input.extensionRef ?? "",
          command: input.extensionCommand ?? "",
          input: input.extensionInput ?? {},
          taskId: input.taskId,
          ifRevision: input.expectedRevision,
        });
        defaultOkMessage = "扩展预检计划已签发。";
        break;

      case "extension-run":
        url = `${serverUrl}/api/extensions/run`;
        method = "POST";
        body = JSON.stringify({
          planId: input.extensionPlanId ?? "",
          key: input.extensionKey ?? "",
        });
        timeoutMs = 60000;
        defaultOkMessage = "扩展计划已执行完成。";
        break;

      case "extension-verify":
        url = `${serverUrl}/api/extensions/verify`;
        method = "POST";
        body = JSON.stringify({
          jobId: input.extensionJobId,
          key: input.extensionKey,
        });
        defaultOkMessage = "产物独立回读核验已完成。";
        break;

      default:
        if (!input.taskId) {
          return { ok: false, message: "缺少工单编号 taskId。" };
        }
        url = `${serverUrl}/api/tasks/${input.taskId}/${input.action}`;
        body = JSON.stringify({});
        if (input.action === "start-now") {
          defaultOkMessage = `工单 #${input.taskId} 已手动开始执行。`;
        }
        break;
    }

    const response = await fetchWithTimeout(
      url,
      {
        method,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body,
      },
      timeoutMs,
    );

    const text = await response.text();
    let parsed: Record<string, unknown> | null = null;
    if (text) {
      try {
        parsed = JSON.parse(text) as Record<string, unknown>;
      } catch {
        parsed = null;
      }
    }

    if (!response.ok) {
      const errMsg = parsed && typeof parsed.error === "string" ? parsed.error : text.slice(0, 200);
      const details = asRecord(parsed?.details);
      const errorCode = asNullableString(parsed?.code);
      const expectedRevision = asNullableNumber(parsed?.expectedRevision) ?? asNullableNumber(details?.expectedRevision);
      const currentRevision = asNullableNumber(parsed?.currentRevision) ?? asNullableNumber(details?.currentRevision);
      const rawDiverged = Array.isArray(parsed?.divergedFiles)
        ? parsed?.divergedFiles
        : Array.isArray(details?.divergedFiles)
          ? details?.divergedFiles
          : undefined;
      return {
        ok: false,
        message: `操作失败（HTTP ${response.status}）：${errMsg}`,
        errorCode,
        expectedRevision,
        currentRevision,
        divergedFiles: rawDiverged ? rawDiverged.map(String) : undefined,
      };
    }

    if (
      input.action === "update_check" ||
      input.action === "update_apply" ||
      input.action === "update_cancel" ||
      input.action === "update_dismiss_result"
    ) {
      const updateStatus = parseUpdateStatus(parsed);
      let msg = defaultOkMessage;
      if (input.action === "update_check" && updateStatus) {
        if (updateStatus.state === "Failed" && updateStatus.errorMessage) {
          return { ok: false, message: `检查更新失败：${updateStatus.errorMessage}`, updateStatus };
        }
        if (updateStatus.lastCheck) {
          msg = updateStatus.lastCheck.hasUpdate
            ? `发现新版本 ${updateStatus.lastCheck.latestVersion}`
            : "当前已是最新版本。";
        }
      } else if (input.action === "update_apply" && updateStatus) {
        if (updateStatus.state === "Failed" && updateStatus.errorMessage) {
          return { ok: false, message: `更新失败：${updateStatus.errorMessage}`, updateStatus };
        }
        msg = updateStatus.stageMessage || "已启动一键热更新。";
      }
      return { ok: true, message: msg, updateStatus };
    }

    if (input.action === "hibernate") {
      const hibernateReport = parseHibernateReport(parsed);
      if (hibernateReport) {
        const manualCount = hibernateReport.manualStopRequired.length;
        const mergeCount = hibernateReport.pendingMerges.length;
        const warnParts: string[] = [];
        if (manualCount > 0) warnParts.push(`${manualCount} 个会话需手动停止`);
        if (mergeCount > 0) warnParts.push(`${mergeCount} 个在途合并尚未结束`);
        const suffix = hibernateReport.safeToShutdown
          ? "当前可安全关机。"
          : `暂不可直接关机（${warnParts.join("、") || "请刷新确认"}）。`;
        return {
          ok: true,
          message: `💤 已休眠 ${hibernateReport.pausedRepoCount} 个仓库，挂起 ${hibernateReport.suspendedTaskCount} 个会话。${suffix}`,
          hibernateReport,
        };
      }
    }

    if (input.action === "resume") {
      const resumeReport = parseResumeReport(parsed);
      if (resumeReport) {
        const parts: string[] = [];
        if (resumeReport.resumedInPlaceCount > 0) parts.push(`原地续跑 ${resumeReport.resumedInPlaceCount}`);
        if (resumeReport.resumedFreshSessionCount > 0) parts.push(`新会话续跑 ${resumeReport.resumedFreshSessionCount}`);
        if (resumeReport.deferredByConcurrencyCount > 0) parts.push(`并发延后 ${resumeReport.deferredByConcurrencyCount}`);
        const detail = parts.length > 0 ? `（${parts.join("、")}）` : "";
        const errSuffix = resumeReport.errors.length > 0 ? `，另有 ${resumeReport.errors.length} 项异常` : "";
        return {
          ok: resumeReport.errors.length === 0,
          message: `▶ 已恢复 ${resumeReport.resumedRepoCount} 个仓库${detail}${errSuffix}。`,
          resumeReport,
        };
      }
    }

    if (parsed && (parsed.blockedByUnreadMessages === true || parsed.blockedByMissingTestVerification === true)) {
      const blockedMsg = typeof parsed.message === "string" && parsed.message.trim().length > 0
        ? parsed.message
        : "提交被门禁拦截，请先确认未读紧急指令或完成托管测试验证。";
      return { ok: false, message: blockedMsg };
    }

    if (input.action === "extension-plan" && parsed) {
      const extensionPlan = parsed as unknown as ExtensionPlan;
      return {
        ok: true,
        message: extensionPlan.previewSummary || defaultOkMessage,
        extensionPlan,
      };
    }

    if (input.action === "extension-run" && parsed) {
      const extensionJob = parsed as unknown as ExtensionJob;
      return {
        ok: true,
        message: extensionJob.summary || defaultOkMessage,
        extensionJob,
      };
    }

    if (input.action === "extension-verify" && parsed) {
      const extensionVerify = parsed as unknown as ExtensionVerifyResult;
      return {
        ok: true,
        message: extensionVerify.summary || defaultOkMessage,
        extensionVerify,
      };
    }

    if (parsed && typeof parsed.message === "string" && parsed.message.trim().length > 0) {
      return { ok: true, message: parsed.message };
    }
    if (input.action === "checkpoint-save" && parsed && typeof parsed.checkpointId === "string") {
      return { ok: true, message: `已保存检查点 ${parsed.checkpointId}。` };
    }
    if (input.action === "checkpoint-rollback" && parsed && typeof parsed.checkpointId === "string") {
      const restored = Array.isArray(parsed.restoredFiles) ? parsed.restoredFiles.length : 0;
      const deleted = Array.isArray(parsed.deletedFiles) ? parsed.deletedFiles.length : 0;
      return { ok: true, message: `已回滚至检查点 ${parsed.checkpointId}（恢复 ${restored}、删除 ${deleted} 个文件）。` };
    }
    if (input.action === "create-task" && parsed && typeof parsed.id === "number" && parsed.id > 0) {
      return { ok: true, message: `已创建工单 #${parsed.id}。` };
    }
    if (input.action === "attach-session" && parsed && typeof parsed.id === "number" && parsed.id > 0) {
      return { ok: true, message: `已绑定会话为工单 #${parsed.id}。` };
    }
    if (input.action === "archive-batch" && parsed && typeof parsed.archivedTaskCount === "number") {
      return { ok: true, message: `已归档 ${parsed.archivedTaskCount} 条工单。` };
    }
    if (input.action === "cleanup-worktrees" && parsed && typeof parsed.cleaned === "number") {
      return { ok: true, message: `已清理 ${parsed.cleaned} 个残留工作树。` };
    }
    if (parsed && parsed.record && typeof parsed.record === "object") {
      const rec = parsed.record as Record<string, unknown>;
      const presetName = asString(rec.presetName);
      const summary = asString(rec.summary);
      const err = asNullableString(rec.errorMessage);
      if (presetName) {
        return {
          ok: asBoolean(rec.succeeded, true),
          message: err ? `预设「${presetName}」部分失败：${err}` : `已应用预设「${presetName}」：${summary}`,
        };
      }
    }

    return { ok: true, message: defaultOkMessage };
  } catch (err) {
    const message = err instanceof Error ? err.message : "请求失败";
    return { ok: false, message };
  }
}

function parseBoardActivityEvent(raw: unknown): BoardActivityEvent | null {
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

function buildOfflineSnapshot(serverUrl: string, error: string): BoardSnapshotOutput {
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
