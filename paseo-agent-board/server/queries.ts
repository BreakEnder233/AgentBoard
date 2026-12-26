import type { RpcInput } from "@getpaseo/plugin";
import type {
  BoardActivityEvent,
  BoardLogEntry,
  BoardLogFile,
  BoardRepositorySummary,
  BoardSnapshotInput,
  BoardSnapshotOutput,
  BoardTag,
  BoardTask,
  ExtensionJob,
  ExtensionSummary,
  OrphanWorktree,
  ScheduledTask,
  TaskCommitInspection,
  TaskDetailOutput,
  TaskEvent,
  TaskMessage,
  TaskStageSpan,
  TaskSteeringList,
  TaskSteeringNote,
  TaskStorageFile,
  TimelineReport,
  VcsCheckpointDiffResult,
  VcsCheckpointFileLineChange,
  VcsCheckpointInfo,
  WorkflowCurrentPrompt,
  WorkflowItem,
  WorkflowPreviewGraphOutput,
  WorkflowRunDetail,
  WorkflowRunSummary,
  WorkflowStepExecution,
  WorkflowSummary,
  WorkflowTraceResult,
  WorkflowValidateOutput,
  queryBoardDataRpc,
} from "../shared/board";
import { encodeTaskFilePath, fetchWithTimeout, getServerUrl, toQueryString } from "./http";
import {
  asBoolean,
  asNullableNumber,
  asNullableString,
  asNumber,
  asNumberArray,
  asRecord,
  asString,
  asStringArray,
  buildOfflineSnapshot,
  emptyTaskDetail,
  parseAdapters,
  parseBoardActivityEvent,
  parseHibernateStatus,
  parseMergeQueue,
  parseModelsByAdapter,
  parseNumberRecord,
  parsePerformancePlan,
  parseScheduledTask,
  parseStringRecord,
  parseSubtaskProgress,
  parseSubtaskProgressMap,
  parseSystemStatus,
  parseTag,
  parseTask,
  parseTaskGovernanceDetail,
  parseTaskGovernanceSummary,
  parseTestQueue,
  parseTestRunRecord,
  parseUpdateStatus,
  parseVcsCheckpointInfo,
  parseWorkflowAnalyticsResult,
  parseWorkflowDefinition,
  parseWorkflowDiagnostics,
  parseWorkflowGraphPreview,
  parseWorkflowPendingApproval,
  parseWorkflowRunSummary,
  parseWorkflowStepExecution,
} from "./parsers";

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
