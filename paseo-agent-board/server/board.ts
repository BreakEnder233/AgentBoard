import type { RpcInput } from "@getpaseo/plugin";
import type {
  BoardAdapter,
  BoardModelOption,
  BoardRepositorySummary,
  BoardSnapshotOutput,
  BoardTask,
  PerformancePlanEvent,
  PerformancePlanSnapshot,
  PerformancePreset,
  PerformanceScheduleRule,
  runBoardActionRpc,
} from "../shared/board";

const DEFAULT_AGENTBOARD_URL = "http://127.0.0.1:18490";
const AGENTBOARD_MCP_SERVER_NAME = "agent-board";
const SUPPORTED_MCP_PROVIDER_PREFIXES = ["antigravity", "claude", "codex", "opencode", "omp"];

declare const process: { env: Record<string, string | undefined> };

export interface AgentOpenHookRequest {
  provider: string;
  background?: boolean;
  purpose?: string;
  mcpServers?: Record<string, unknown>;
  [key: string]: unknown;
}

function isSupportedMcpProvider(provider: string): boolean {
  const normalized = provider.trim().toLowerCase();
  if (!normalized) {
    return false;
  }
  return SUPPORTED_MCP_PROVIDER_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}-`) || normalized.startsWith(`${prefix}:`),
  );
}

export async function injectAgentBoardMcp({ request }: { request: AgentOpenHookRequest }) {
  if (request.purpose === "history" || request.background) {
    return;
  }
  if (!isSupportedMcpProvider(request.provider)) {
    return;
  }
  const existingServers = request.mcpServers ?? {};
  if (Object.prototype.hasOwnProperty.call(existingServers, AGENTBOARD_MCP_SERVER_NAME)) {
    return;
  }

  const serverUrl = getServerUrl();
  try {
    const probe = await fetchWithTimeout(
      `${serverUrl}/api/board`,
      {
        method: "GET",
        headers: { Accept: "application/json" },
      },
      800,
    );
    if (!probe.ok) {
      return;
    }
  } catch {
    return;
  }

  return {
    ...request,
    mcpServers: {
      ...existingServers,
      [AGENTBOARD_MCP_SERVER_NAME]: {
        type: "http",
        url: `${serverUrl}/mcp`,
      },
    },
  };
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

function parseAdapters(raw: unknown): BoardAdapter[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
    .map((item) => ({
      name: asString(item.name),
      isAvailable: asBoolean(item.isAvailable, true),
    }))
    .filter((item) => item.name.length > 0);
}

function parseModelsByAdapter(raw: unknown): Record<string, BoardModelOption[]> {
  if (!raw || typeof raw !== "object") {
    return {};
  }
  const result: Record<string, BoardModelOption[]> = {};
  for (const [adapterName, list] of Object.entries(raw as Record<string, unknown>)) {
    if (!Array.isArray(list)) {
      continue;
    }
    result[adapterName] = list
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
      .map((item) => {
        const modelId = asString(item.modelId);
        return {
          modelId,
          displayName: asString(item.displayName, modelId),
        };
      })
      .filter((item) => item.modelId.length > 0);
  }
  return result;
}

function parseTask(raw: unknown): BoardTask | null {
  if (!raw || typeof raw !== "object") {
    return null;
  }
  const obj = raw as Record<string, unknown>;
  const id = asNumber(obj.id, -1);
  if (id <= 0) {
    return null;
  }
  return {
    id,
    parentTaskId: asNullableNumber(obj.parentTaskId),
    title: asString(obj.title, `工单 #${id}`),
    status: asString(obj.status, "Unknown"),
    executionMode: asString(obj.executionMode, "AutoImplement"),
    priority: asNumber(obj.priority, 50),
    adapterName: asString(obj.adapterName, "paseo"),
    model: asString(obj.model, "pro"),
    sessionId: asNullableString(obj.sessionId),
    branchName: asNullableString(obj.branchName),
    lastError: asNullableString(obj.lastError),
    dependencyIds: asNumberArray(obj.dependencyIds),
  };
}

function parsePerformancePlan(raw: unknown): PerformancePlanSnapshot | null {
  if (!raw || typeof raw !== "object") {
    return null;
  }
  const obj = raw as Record<string, unknown>;
  const rawPresets = Array.isArray(obj.presets) ? obj.presets : [];
  const rawRules = Array.isArray(obj.rules) ? obj.rules : [];
  const rawEvents = Array.isArray(obj.recentEvents) ? obj.recentEvents : [];
  const nextRaw = obj.nextTrigger && typeof obj.nextTrigger === "object"
    ? (obj.nextTrigger as Record<string, unknown>)
    : null;

  const presets: PerformancePreset[] = rawPresets
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
    .map((p) => ({
      id: asString(p.id),
      name: asString(p.name),
      description: asString(p.description),
      dispatchPaused: asNullableBoolean(p.dispatchPaused),
      maxCpuPerformancePercent: asNullableNumber(p.maxCpuPerformancePercent),
      testMaxCpuCores: asNullableNumber(p.testMaxCpuCores),
      maxConcurrency: asNullableNumber(p.maxConcurrency),
      maxConcurrentTestRuns: asNullableNumber(p.maxConcurrentTestRuns),
    }))
    .filter((p) => p.id.length > 0);

  const rules: PerformanceScheduleRule[] = rawRules
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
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
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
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

export async function getBoardSnapshot(): Promise<BoardSnapshotOutput> {
  const serverUrl = getServerUrl();
  try {
    const response = await fetchWithTimeout(
      `${serverUrl}/api/board`,
      {
        method: "GET",
        headers: { Accept: "application/json" },
      },
      4000,
    );

    if (!response.ok) {
      return buildOfflineSnapshot(serverUrl, `AgentBoard 返回 HTTP ${response.status}`);
    }

    const data = (await response.json()) as Record<string, unknown>;
    const hasActiveRepository = data.hasActiveRepository !== false && Boolean(data.snapshot && typeof data.snapshot === "object");
    const activeRepositoryId = asNullableString(data.activeRepositoryId);
    const repositories: BoardRepositorySummary[] = Array.isArray(data.repositories)
      ? data.repositories
          .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
          .map((item) => ({
            id: asString(item.id),
            name: asString(item.name),
            path: asString(item.path),
            baseBranch: asString(item.baseBranch, "main"),
            isActive: asBoolean(item.isActive, false),
            activeTaskCount: asNumber(item.activeTaskCount, 0),
            runningTaskCount: asNumber(item.runningTaskCount, 0),
          }))
          .filter((item) => item.id.length > 0)
      : [];
    const snapshot = (data.snapshot && typeof data.snapshot === "object" ? data.snapshot : {}) as Record<string, unknown>;
    const config = (data.config ?? {}) as Record<string, unknown>;
    const mergeQueue = (data.mergeQueue && typeof data.mergeQueue === "object" ? data.mergeQueue : {}) as Record<string, unknown>;
    const testQueue = (data.testQueue && typeof data.testQueue === "object" ? data.testQueue : {}) as Record<string, unknown>;

    const rawTasks = Array.isArray(snapshot.tasks) ? snapshot.tasks : [];
    const tasks = rawTasks.map(parseTask).filter((item): item is BoardTask => item !== null);
    const mergeQueued = Array.isArray(mergeQueue.queued) ? mergeQueue.queued.length : 0;
    const testQueued = Array.isArray(testQueue.queued) ? testQueue.queued.length : 0;
    const activeTest = (testQueue.active ?? null) as Record<string, unknown> | null;
    const activeTests = Array.isArray(testQueue.activeRuns)
      ? testQueue.activeRuns.length
      : Array.isArray(testQueue.running)
        ? testQueue.running.length
        : activeTest
          ? 1
          : 0;

    return {
      online: true,
      hasActiveRepository,
      activeRepositoryId,
      repositories,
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
      activeTotalTaskCount: asNumber(snapshot.activeTotalTaskCount, tasks.length),
      archivedTaskCount: asNumber(snapshot.archivedTaskCount, 0),
      activeMergeTaskId: asNullableNumber(snapshot.activeMergeTaskId),
      mergeQueuedCount: mergeQueued,
      activeTestTaskId: activeTest ? asNullableNumber(activeTest.taskId) : null,
      activeTestCount: activeTests,
      testQueuedCount: testQueued,
      defaultAdapter: asString(config.defaultAdapter, "paseo"),
      defaultModel: asString(config.defaultModel, "pro"),
      autoMergeByDefault: asBoolean(config.autoMergeByDefault, true),
      verifyPresets: asStringArray(config.verifyPresets),
      adapters: parseAdapters(data.adapters),
      modelsByAdapter: parseModelsByAdapter(data.modelsByAdapter),
      tasks,
      performancePlan: parsePerformancePlan(data.performancePlan),
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "无法连接到本地 AgentBoard 服务";
    return buildOfflineSnapshot(serverUrl, message);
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
        if (!repoId) {
          return { ok: false, message: "缺少目标仓库 ID。" };
        }
        url = `${serverUrl}/api/repos/${encodeURIComponent(repoId)}/activate`;
        method = "POST";
        defaultOkMessage = "已切换当前仓库。";
        break;
      }

      case "create-task": {
        const req = input.createTask;
        const title = req?.title.trim() ?? "";
        if (!req || title.length === 0) {
          return { ok: false, message: "请输入工单标题。" };
        }
        const model = req.model.trim();
        if (model.length === 0) {
          return { ok: false, message: "请输入或选择有效的模型 ID。" };
        }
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
          tagIds: [],
        };
        if (req.verifyPreset && req.verifyPreset.trim().length > 0) {
          payload.verifyPreset = req.verifyPreset.trim();
        }
        if (typeof req.parentTaskId === "number" && req.parentTaskId > 0) {
          payload.parentTaskId = Math.round(req.parentTaskId);
        }
        body = JSON.stringify(payload);
        defaultOkMessage = "已创建工单。";
        break;
      }

      case "archive-batch": {
        const taskIds = (input.taskIds ?? []).filter((id) => Number.isFinite(id) && id > 0);
        if (taskIds.length === 0) {
          return { ok: false, message: "没有可归档的工单。" };
        }
        url = `${serverUrl}/api/tasks/archive-batch`;
        method = "POST";
        body = JSON.stringify({
          taskIds,
          archived: input.archived ?? true,
        });
        timeoutMs = 15000;
        defaultOkMessage = `已归档 ${taskIds.length} 条工单。`;
        break;
      }

      case "toggle-dispatch":
      case "update-runtime": {
        url = `${serverUrl}/api/runtime`;
        method = "PUT";
        const payload: Record<string, unknown> = {};
        if (typeof input.dispatchPaused === "boolean") payload.dispatchPaused = input.dispatchPaused;
        if (typeof input.queuesPaused === "boolean") payload.queuesPaused = input.queuesPaused;
        if (typeof input.maxConcurrency === "number") payload.maxConcurrency = input.maxConcurrency;
        if (typeof input.maxConcurrentTestRuns === "number") payload.maxConcurrentTestRuns = input.maxConcurrentTestRuns;
        if (typeof input.testMaxCpuCores === "number") payload.testMaxCpuCores = input.testMaxCpuCores;
        body = JSON.stringify(payload);
        break;
      }

      case "fast-forward-main":
        url = `${serverUrl}/api/maintenance/fast-forward-main`;
        method = "POST";
        body = JSON.stringify({ cleanUntracked: Boolean(input.cleanUntracked) });
        timeoutMs = 30000;
        defaultOkMessage = "已将本地 main 快进至远端。";
        break;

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
        timeoutMs = 15000;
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
      const errMsg = parsed && typeof parsed.error === "string"
        ? parsed.error
        : text.slice(0, 200);
      return { ok: false, message: `操作失败（HTTP ${response.status}）：${errMsg}` };
    }

    if (parsed && typeof parsed.message === "string" && parsed.message.trim().length > 0) {
      return { ok: true, message: parsed.message };
    }
    if (input.action === "create-task" && parsed && typeof parsed.id === "number" && parsed.id > 0) {
      return { ok: true, message: `已创建工单 #${parsed.id}。` };
    }
    if (input.action === "archive-batch" && parsed && typeof parsed.archivedTaskCount === "number") {
      return { ok: true, message: `已归档 ${parsed.archivedTaskCount} 条工单。` };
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

function buildOfflineSnapshot(serverUrl: string, error: string): BoardSnapshotOutput {
  return {
    online: false,
    hasActiveRepository: false,
    activeRepositoryId: null,
    repositories: [],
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
    activeTotalTaskCount: 0,
    archivedTaskCount: 0,
    activeMergeTaskId: null,
    mergeQueuedCount: 0,
    activeTestTaskId: null,
    activeTestCount: 0,
    testQueuedCount: 0,
    defaultAdapter: "paseo",
    defaultModel: "pro",
    autoMergeByDefault: true,
    verifyPresets: [],
    adapters: [],
    modelsByAdapter: {},
    tasks: [],
    performancePlan: null,
  };
}
