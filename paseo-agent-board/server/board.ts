import type { RpcInput } from "@getpaseo/plugin";
import type { BoardSnapshotOutput, BoardTask, runBoardActionRpc } from "../shared/board";

const DEFAULT_AGENTBOARD_URL = "http://127.0.0.1:18490";

declare const process: { env: Record<string, string | undefined> };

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
    const snapshot = (data.snapshot ?? {}) as Record<string, unknown>;
    const config = (data.config ?? {}) as Record<string, unknown>;
    const mergeQueue = (data.mergeQueue ?? {}) as Record<string, unknown>;
    const testQueue = (data.testQueue ?? {}) as Record<string, unknown>;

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
      serverUrl,
      error: null,
      repositoryName: asString(snapshot.repositoryName, "AgentBoard"),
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
      tasks,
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

    if (input.action === "toggle-dispatch" || input.action === "update-runtime") {
      url = `${serverUrl}/api/runtime`;
      method = "PUT";
      const payload: Record<string, unknown> = {};
      if (typeof input.dispatchPaused === "boolean") {
        payload.dispatchPaused = input.dispatchPaused;
      }
      if (typeof input.queuesPaused === "boolean") {
        payload.queuesPaused = input.queuesPaused;
      }
      if (typeof input.maxConcurrency === "number") {
        payload.maxConcurrency = input.maxConcurrency;
      }
      if (typeof input.maxConcurrentTestRuns === "number") {
        payload.maxConcurrentTestRuns = input.maxConcurrentTestRuns;
      }
      if (typeof input.testMaxCpuCores === "number") {
        payload.testMaxCpuCores = input.testMaxCpuCores;
      }
      body = JSON.stringify(payload);
    } else {
      if (!input.taskId) {
        return { ok: false, message: "缺少工单编号 taskId。" };
      }
      url = `${serverUrl}/api/tasks/${input.taskId}/${input.action}`;
      body = JSON.stringify({});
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
      8000,
    );

    if (!response.ok) {
      const text = await response.text();
      return { ok: false, message: `操作失败（HTTP ${response.status}）：${text.slice(0, 160)}` };
    }

    return { ok: true, message: "操作已执行。" };
  } catch (err) {
    const message = err instanceof Error ? err.message : "请求失败";
    return { ok: false, message };
  }
}

function buildOfflineSnapshot(serverUrl: string, error: string): BoardSnapshotOutput {
  return {
    online: false,
    serverUrl,
    error,
    repositoryName: "AgentBoard",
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
    tasks: [],
  };
}
