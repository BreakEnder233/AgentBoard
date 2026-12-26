import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import {
  type BoardActivityEvent,
  type BoardTag,
  type BoardTask,
  type HibernateOperationReport,
  type SubtaskProgress,
  getBoardSnapshotRpc,
  queryBoardDataRpc,
  runBoardActionRpc,
} from "../shared/board";
import { CreateTaskPanel } from "./create-task-panel";
import { ExtensionToolsPanel } from "./extension-panel";
import {
  AttachSessionPanel,
  LogViewerPanel,
  MaintenancePanel,
  QueueLivePanel,
  RepoManagerPanel,
  ResourceAdaptersPanel,
  ScheduleManagerPanel,
  SessionLocalWorkflowsPanel,
  SoftwareUpdatePanel,
  SystemControlPanel,
  TagManagerPanel,
  WorkflowLibraryPanel,
} from "./management-panels";
import { PerformancePlanPanel } from "./performance-panel";
import { TaskDetailPanel } from "./task-detail-panel";
import { TimelineView } from "./timeline-view";
import { formatShortWorkflowRef } from "./workflow-helpers";
import {
  BoardButton,
  ChipButton,
  STATUS_ACCENT,
  StatusBadge,
  TagChip,
  buildFlatTagTree,
  buildTaskForest,
  classifyTaskMergeFailure,
  collectParentIds,
  flattenTaskForest,
  getInputStyle,
  shortHash,
} from "./ui-primitives";
import { openExternal } from "./web";

type ActiveView = "board" | "timeline";
type MainStatusFilter = "all" | "active" | "merge" | "backlog" | "done";
type TimePreset = "all" | "24h" | "today" | "7d" | "30d";
type ActiveToolPanel =
  | null
  | "resource"
  | "queue"
  | "create"
  | "schedules"
  | "sessionLocal"
  | "workflowLibrary"
  | "extensions"
  | "perf"
  | "tags"
  | "attach"
  | "repos"
  | "logs"
  | "maintenance"
  | "update"
  | "system"
  | "fastForward"
  | "archiveConfirm";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

const MAIN_FILTERS: Array<{ key: MainStatusFilter; label: string; statuses: string[] | null }> = [
  { key: "all", label: "全部", statuses: null },
  { key: "active", label: "进行中", statuses: ["Planning", "Running", "Waiting"] },
  { key: "merge", label: "合并队列", statuses: ["MergeQueued"] },
  { key: "backlog", label: "未开始", statuses: ["Queued", "Blocked", "Draft"] },
  { key: "done", label: "已完成", statuses: ["Done", "Cancelled"] },
];

const NOT_STARTED_SET = new Set(["Draft", "Blocked", "Queued"]);
const IN_PROGRESS_SET = new Set(["Planning", "Running", "Waiting", "MergeQueued"]);
const COMPLETED_SET = new Set(["Done", "Cancelled"]);

function computeTimeFromUtc(preset: TimePreset): string | undefined {
  if (preset === "all") return undefined;
  const now = new Date();
  if (preset === "today") {
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return start.toISOString();
  }
  const hours = preset === "24h" ? 24 : preset === "7d" ? 24 * 7 : 24 * 30;
  return new Date(now.getTime() - hours * 3600 * 1000).toISOString();
}

export function AgentBoardScreen({ theme, layout, navigation }: PluginScreenProps) {
  const queryClient = useQueryClient();
  const fetchSnapshot = useRpc(getBoardSnapshotRpc);
  const runQuery = useRpc(queryBoardDataRpc);
  const executeAction = useRpc(runBoardActionRpc);

  const [activeView, setActiveView] = useState<ActiveView>("board");
  const [activeTool, setActiveTool] = useState<ActiveToolPanel>(null);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
  const [editingTask, setEditingTask] = useState<BoardTask | null>(null);
  const [subtaskParentId, setSubtaskParentId] = useState<number | null>(null);
  const [logsInitialTaskId, setLogsInitialTaskId] = useState<number | null>(null);
  const [sessionLocalPresetWfId, setSessionLocalPresetWfId] = useState<string | null>(null);

  // 筛选状态（对齐 McpAppUi filterbar）
  const [searchText, setSearchText] = useState("");
  const [selectedTagId, setSelectedTagId] = useState<number | null>(null);
  const [timePreset, setTimePreset] = useState<TimePreset>("all");
  const [filterBarMoreOpen, setFilterBarMoreOpen] = useState(false);
  const [mainFilter, setMainFilter] = useState<MainStatusFilter>("all");
  const [archivedExpanded, setArchivedExpanded] = useState(false);
  const [collapsedTaskIds, setCollapsedTaskIds] = useState<Set<number>>(() => new Set());

  // 归档/快进确认选项
  const [archiveIncludeCancelled, setArchiveIncludeCancelled] = useState(true);
  const [ffCleanUntracked, setFfCleanUntracked] = useState(false);

  const [feedback, setFeedback] = useState<{
    text: string;
    isError: boolean;
    errorCode?: string | null;
    divergedFiles?: string[];
  } | null>(null);
  const [followAgentEnabled, setFollowAgentEnabled] = useState(false);
  const [followAgentPaused, setFollowAgentPaused] = useState(false);
  const [latestFollowActivity, setLatestFollowActivity] = useState<BoardActivityEvent | null>(null);
  const [highlightedTaskId, setHighlightedTaskId] = useState<number | null>(null);
  const lastActivitySeqRef = useRef<number>(0);
  const activitySeqInitRef = useRef(false);
  const highlightTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [lastHibernateReport, setLastHibernateReport] = useState<HibernateOperationReport | null>(null);
  const lastPerfEventIdRef = useRef<string | null>(null);
  const perfEventInitRef = useRef(false);

  const fromUtc = useMemo(() => computeTimeFromUtc(timePreset), [timePreset]);

  const boardQuery = useQuery({
    queryKey: ["agentboard", "snapshot", searchText.trim(), selectedTagId, timePreset, archivedExpanded],
    queryFn: () =>
      fetchSnapshot({
        search: searchText.trim() || undefined,
        tagIds: selectedTagId ? [selectedTagId] : undefined,
        includeChildTags: true,
        fromUtc,
        filterTerminalOnly: true,
        includeArchived: archivedExpanded,
      }),
    refetchInterval: 5000,
  });

  const sessionLocalBadgeQuery = useQuery({
    queryKey: ["agentboard", "sessionLocalBadge"],
    queryFn: () => runQuery({ kind: "workflow-runs", carrier: "session_local", activeOnly: true, limit: 30 }),
    enabled: Boolean(boardQuery.data?.online),
    refetchInterval: 5000,
  });
  const activeSessionLocalRuns = sessionLocalBadgeQuery.data?.workflowRuns ?? [];
  const sessionLocalActiveCount = activeSessionLocalRuns.filter((r) => !r.isTerminal).length;
  const sessionLocalApprovalCount = activeSessionLocalRuns.filter(
    (r) => r.waitingApproval || r.status === "WaitingApproval",
  ).length;
  const sessionLocalBtnLabel =
    sessionLocalApprovalCount > 0
      ? `⚡ 轻量流程 (${sessionLocalActiveCount}·⏳${sessionLocalApprovalCount})`
      : sessionLocalActiveCount > 0
        ? `⚡ 轻量流程 (${sessionLocalActiveCount})`
        : "⚡ 轻量流程";

  const actionMutation = useMutation({
    mutationFn: executeAction,
    onSuccess: (res, variables) => {
      setFeedback({
        text: res.message,
        isError: !res.ok,
        errorCode: res.errorCode ?? null,
        divergedFiles: res.divergedFiles,
      });
      if (res.ok && (variables.action === "create-task" || variables.action === "update-task")) {
        setActiveTool(null);
        setEditingTask(null);
        setSubtaskParentId(null);
      }
      if (res.ok && variables.action === "archive-batch") {
        setActiveTool(null);
      }
      if (variables.action === "hibernate" && res.hibernateReport) {
        setLastHibernateReport(res.hibernateReport);
      }
      if (variables.action === "resume") {
        setLastHibernateReport(null);
      }
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "snapshot"] });
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "hibernateStatus"] });
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "sessionLocalBadge"] });
      if (variables.action === "workflow-approval") {
        void queryClient.invalidateQueries({ queryKey: ["agentboard", "workflowRun"] });
        void queryClient.invalidateQueries({ queryKey: ["agentboard", "workflowApproval"] });
      }
      if (selectedTaskId) {
        void queryClient.invalidateQueries({ queryKey: ["agentboard", "taskDetail", selectedTaskId] });
      }
    },
    onError: (err, variables) => {
      setFeedback({ text: err instanceof Error ? err.message : "执行失败", isError: true });
      if (variables.action === "workflow-approval") {
        void queryClient.invalidateQueries({ queryKey: ["agentboard", "workflowRun"] });
        void queryClient.invalidateQueries({ queryKey: ["agentboard", "workflowApproval"] });
      }
    },
  });

  const runAction = (
    payload: ActionPayload,
    onDone?: (res?: { ok: boolean; errorCode?: string | null; divergedFiles?: string[]; message?: string }) => void,
  ) => {
    actionMutation.mutate(payload, {
      onSuccess: (res) => {
        if (onDone) onDone(res);
      },
    });
  };

  const data = boardQuery.data;
  const hibernateStatusQuery = useQuery({
    queryKey: ["agentboard", "hibernateStatus"],
    queryFn: () => runQuery({ kind: "hibernate_status", scope: "all" }),
    enabled: Boolean(data?.online),
    refetchInterval: data?.hibernateActive || (data?.userPausedTaskCount ?? 0) > 0 ? 4000 : 15000,
  });
  const hibernateStatus = hibernateStatusQuery.data?.hibernateStatus ?? null;
  const isHibernated = Boolean(data?.hibernateActive || hibernateStatus?.hibernateActive);
  const totalUserPaused = Math.max(data?.userPausedTaskCount ?? 0, hibernateStatus?.userPausedTaskCount ?? 0);
  const effectiveSuspendReport = isHibernated ? (lastHibernateReport ?? hibernateStatus?.lastSuspendReport ?? null) : null;
  const hibernateManualStops = isHibernated
    ? (hibernateStatus?.manualStopRequired ?? effectiveSuspendReport?.manualStopRequired ?? [])
    : [];
  const hibernatePendingMerges = isHibernated
    ? (hibernateStatus?.pendingMerges ?? effectiveSuspendReport?.pendingMerges ?? [])
    : [];
  const hibernateActiveTests = hibernateStatus?.activeTestCount ?? 0;
  const hibernateRunningTasks = hibernateStatus?.runningTaskCount ?? 0;
  const hibernateSafeToShutdown =
    isHibernated &&
    hibernateManualStops.length === 0 &&
    hibernatePendingMerges.length === 0 &&
    hibernateActiveTests === 0 &&
    hibernateRunningTasks === 0 &&
    (hibernateStatus ? hibernateStatus.safeToShutdown : true);
  const allTasks = data?.tasks ?? [];
  const taskById = useMemo(() => new Map(allTasks.map((t) => [t.id, t])), [allTasks]);
  const tagById = useMemo(() => new Map((data?.tags ?? []).map((t) => [t.id, t])), [data?.tags]);
  const flatTags = useMemo(() => buildFlatTagTree(data?.tags ?? []), [data?.tags]);
  const staleSet = useMemo(() => new Set(data?.staleSessionTaskIds ?? []), [data?.staleSessionTaskIds]);

  useEffect(() => {
    const latest = data?.performancePlan?.recentEvents?.[0];
    if (!perfEventInitRef.current) {
      if (data?.performancePlan) {
        perfEventInitRef.current = true;
        lastPerfEventIdRef.current = latest?.eventId ?? null;
      }
      return;
    }
    if (latest && latest.eventId !== lastPerfEventIdRef.current) {
      lastPerfEventIdRef.current = latest.eventId;
      if (latest.triggerSource === "schedule") {
        setFeedback({
          text: `性能计划已自动触发「${latest.presetName}」：${latest.summary}`,
          isError: !latest.succeeded,
        });
      }
    }
  }, [data?.performancePlan]);

  useEffect(() => {
    const recent = data?.recentActivities ?? [];
    const latestSeq = data?.latestActivitySeq ?? 0;
    if (!activitySeqInitRef.current) {
      if (data?.online) {
        activitySeqInitRef.current = true;
        lastActivitySeqRef.current = Math.max(latestSeq, ...recent.map((e) => e.seq));
      }
      return;
    }

    const fresh = recent
      .filter((e) => e.seq > lastActivitySeqRef.current)
      .sort((a, b) => a.seq - b.seq);
    if (fresh.length === 0) {
      if (latestSeq > lastActivitySeqRef.current) {
        lastActivitySeqRef.current = latestSeq;
      }
      return;
    }

    lastActivitySeqRef.current = Math.max(lastActivitySeqRef.current, latestSeq, fresh[fresh.length - 1].seq);
    const agentEvents = fresh.filter((e) =>
      ["agent", "cli", "workflow"].includes((e.actorKind || "").toLowerCase()),
    );
    if (agentEvents.length === 0) return;

    const latest = agentEvents[agentEvents.length - 1];
    setLatestFollowActivity(latest);
    if (followAgentEnabled && !followAgentPaused && latest.taskId) {
      setHighlightedTaskId(latest.taskId);
      if (highlightTimerRef.current) {
        clearTimeout(highlightTimerRef.current);
      }
      highlightTimerRef.current = setTimeout(() => {
        setHighlightedTaskId(null);
      }, 2400);
    }
  }, [data?.online, data?.latestActivitySeq, data?.recentActivities, followAgentEnabled, followAgentPaused]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) {
        clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const pauseFollowOnHumanAction = () => {
    if (followAgentEnabled && !followAgentPaused) {
      setFollowAgentPaused(true);
    }
  };

  const isAttentionTask = (t: BoardTask) =>
    !t.isArchived &&
    (t.status === "Failed" ||
      t.status === "PlanReady" ||
      (t.status === "Waiting" && (t.waitKind === "WorkflowApproval" || t.waitKind === "HumanAction")));

  const testingTaskIds = useMemo(() => {
    const set = new Set<number>();
    for (const run of data?.testQueue?.running ?? []) set.add(run.taskId);
    for (const run of data?.testQueue?.queued ?? []) set.add(run.taskId);
    return set;
  }, [data?.testQueue]);

  // 分区一：需介入、待审核 (Failed, PlanReady & Waiting+WorkflowApproval)
  const attentionTasks = useMemo(() => {
    const entered = data?.statusEnteredAtUtcByTaskId ?? {};
    return allTasks
      .filter(isAttentionTask)
      .sort((a, b) => {
        const ta = new Date(entered[String(a.id)] || a.updatedAtUtc || 0).getTime();
        const tb = new Date(entered[String(b.id)] || b.updatedAtUtc || 0).getTime();
        return ta - tb || a.id - b.id;
      });
  }, [allTasks, data?.statusEnteredAtUtcByTaskId]);

  // 分区二：主看板 (未开始、进行中、已完成)
  const mainAllTasks = useMemo(
    () => allTasks.filter((t) => !t.isArchived && !isAttentionTask(t)),
    [allTasks],
  );
  const mainFilteredTasks = useMemo(() => {
    const def = MAIN_FILTERS.find((f) => f.key === mainFilter);
    if (!def || !def.statuses) return mainAllTasks;
    return mainAllTasks.filter((t) => def.statuses!.includes(t.status));
  }, [mainAllTasks, mainFilter]);

  const mainForest = useMemo(() => buildTaskForest(mainFilteredTasks), [mainFilteredTasks]);
  const mainParentIds = useMemo(() => collectParentIds(mainForest), [mainForest]);
  const mainRows = useMemo(
    () => flattenTaskForest(mainForest, collapsedTaskIds),
    [mainForest, collapsedTaskIds],
  );

  const notStartedCount = useMemo(
    () => mainAllTasks.filter((t) => NOT_STARTED_SET.has(t.status)).length,
    [mainAllTasks],
  );
  const inProgressCount = useMemo(
    () => mainAllTasks.filter((t) => IN_PROGRESS_SET.has(t.status)).length,
    [mainAllTasks],
  );
  const completedCount = useMemo(
    () => mainAllTasks.filter((t) => COMPLETED_SET.has(t.status)).length,
    [mainAllTasks],
  );

  // 分区三：已归档（按父子关系成树，顶层按单号倒序，子单按单号升序）
  const archivedTasks = useMemo(() => allTasks.filter((t) => t.isArchived), [allTasks]);
  const archivedForest = useMemo(
    () => (archivedExpanded ? buildTaskForest(archivedTasks, "desc") : []),
    [archivedExpanded, archivedTasks],
  );
  const archivedRows = useMemo(
    () => flattenTaskForest(archivedForest, collapsedTaskIds),
    [archivedForest, collapsedTaskIds],
  );

  const doneTaskIds = useMemo(
    () => mainAllTasks.filter((t) => t.status === "Done").map((t) => t.id),
    [mainAllTasks],
  );
  const cancelledTaskIds = useMemo(
    () => mainAllTasks.filter((t) => t.status === "Cancelled").map((t) => t.id),
    [mainAllTasks],
  );
  const allArchivableIds = useMemo(() => [...doneTaskIds, ...cancelledTaskIds], [doneTaskIds, cancelledTaskIds]);
  const pendingArchiveIds = useMemo(
    () => (archiveIncludeCancelled || doneTaskIds.length === 0 ? allArchivableIds : doneTaskIds),
    [archiveIncludeCancelled, doneTaskIds, allArchivableIds],
  );

  const overlapWarningCount = useMemo(
    () => (data?.scheduledTasks ?? []).filter((s) => s.hasOverlapWarning).length,
    [data?.scheduledTasks],
  );

  const toggleTreeNode = (id: number) => {
    setCollapsedTaskIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const setAllCollapsed = (collapsed: boolean) => {
    setCollapsedTaskIds((prev) => {
      const next = new Set(prev);
      for (const pid of mainParentIds) {
        if (collapsed) next.add(pid);
        else next.delete(pid);
      }
      return next;
    });
  };

  const toggleTool = (tool: ActiveToolPanel) => {
    setMoreMenuOpen(false);
    setActiveTool((cur) => (cur === tool ? null : tool));
  };

  const openCreateTask = (parentId: number | null = null) => {
    setEditingTask(null);
    setSubtaskParentId(parentId);
    setMoreMenuOpen(false);
    setActiveTool("create");
  };

  const openEditTask = (task: BoardTask) => {
    setEditingTask(task);
    setSubtaskParentId(null);
    setSelectedTaskId(null);
    setActiveTool("create");
  };

  const colors = theme.colors;
  const pad = layout.compact ? 10 : 18;
  const inputStyle = getInputStyle(theme);
  const hasFilters = Boolean(searchText.trim() || selectedTagId !== null || timePreset !== "all");

  const isQueuesPaused = Boolean(data?.queuesPaused && !data?.hibernateActive);
  const totalQueuedWork = (data?.mergeQueuedCount ?? 0) + (data?.testQueuedCount ?? 0);
  const queuePillText = data?.activeMergeTaskId
    ? `合入 #${data.activeMergeTaskId}`
    : data?.activeTestCount
      ? `测试 ${data.activeTestCount}/${data.maxConcurrentTestRuns}`
      : isQueuesPaused
        ? totalQueuedWork > 0
          ? `⏸ 队列已暂停 (${totalQueuedWork})`
          : "⏸ 队列已暂停"
        : totalQueuedWork > 0
          ? `排队 ${totalQueuedWork}`
          : "验证空闲";

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.surface0 }}
      contentContainerStyle={{ padding: pad, gap: 10 }}
    >
      {/* ==================== 顶部栏 (对齐 McpAppUi topbar) ==================== */}
      <View
        style={{
          padding: 10,
          borderRadius: 10,
          backgroundColor: colors.surface1,
          borderWidth: 1,
          borderColor: colors.border,
          gap: 8,
        }}
      >
        <View
          style={{
            flexDirection: layout.compact ? "column" : "row",
            justifyContent: "space-between",
            alignItems: layout.compact ? "flex-start" : "center",
            gap: 8,
          }}
        >
          {/* 左侧：品牌 + 仓库切换 + VCS/隔离提示 + 视图切换 */}
          <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
            <Text style={{ color: colors.foreground, fontSize: 16, fontWeight: "800" }}>AgentBoard</Text>
            <ChipButton
              label={`📁 ${data?.online ? data.repositoryName : "离线"}`}
              active={activeTool === "repos"}
              theme={theme}
              onPress={() => toggleTool("repos")}
            />
            {data?.online && data.hasActiveRepository && data.vcsKind && data.vcsKind !== "Git" && data.vcsKind !== "Auto" ? (
              <View
                style={{
                  paddingHorizontal: 7,
                  paddingVertical: 2,
                  borderRadius: 999,
                  backgroundColor: colors.surface0,
                  borderWidth: 1,
                  borderColor: colors.border,
                }}
              >
                <Text style={{ color: colors.foregroundMuted, fontSize: 11, fontWeight: "600" }}>
                  {data.vcsKind === "Svn" ? "SVN" : data.vcsKind === "Directory" ? "目录" : data.vcsKind}
                </Text>
              </View>
            ) : null}
            {data?.online && data.hasActiveRepository && (data.usesInPlaceWorkspace || data.effectiveIsolationMode === "InPlaceBackup") ? (
              <View
                style={{
                  paddingHorizontal: 7,
                  paddingVertical: 2,
                  borderRadius: 999,
                  backgroundColor: "#f59e0b22",
                  borderWidth: 1,
                  borderColor: "#f59e0b88",
                }}
              >
                <Text style={{ color: "#d97706", fontSize: 11, fontWeight: "700" }}>⚠ 原地备份</Text>
              </View>
            ) : null}
            {data?.online && data.hasActiveRepository ? (
              <View style={{ flexDirection: "row", gap: 4 }}>
                <ChipButton
                  label="看板"
                  active={activeView === "board"}
                  theme={theme}
                  onPress={() => setActiveView("board")}
                />
                <ChipButton
                  label="时间线"
                  active={activeView === "timeline"}
                  theme={theme}
                  onPress={() => setActiveView("timeline")}
                />
              </View>
            ) : null}
          </View>

          {/* 右侧：Follow Agent + 槽位状态 + 队列状态 + 暂停 + 新建 + 更多 */}
          <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 6 }}>
            {data?.online && data.hasActiveRepository ? (
              <>
                <ChipButton
                  label={
                    followAgentEnabled
                      ? followAgentPaused
                        ? "⏸ 跟随暂停"
                        : "📡 跟随中"
                      : "📡 跟随关"
                  }
                  active={followAgentEnabled}
                  accentColor={
                    followAgentEnabled
                      ? followAgentPaused
                        ? "#f59e0b"
                        : "#22c55e"
                      : undefined
                  }
                  theme={theme}
                  onPress={() => {
                    if (!followAgentEnabled) {
                      setFollowAgentEnabled(true);
                      setFollowAgentPaused(false);
                    } else if (followAgentPaused) {
                      setFollowAgentPaused(false);
                    } else {
                      setFollowAgentEnabled(false);
                      setFollowAgentPaused(false);
                    }
                  }}
                />
                <ChipButton
                  label={`槽位 ${data.activeSlotCount}/${data.maxConcurrency}`}
                  active={activeTool === "resource"}
                  accentColor={data.activeSlotCount > 0 ? "#22c55e" : undefined}
                  theme={theme}
                  onPress={() => toggleTool("resource")}
                />
                <ChipButton
                  label={queuePillText}
                  active={activeTool === "queue"}
                  accentColor={
                    data.activeMergeTaskId || data.activeTestCount > 0
                      ? "#06b6d4"
                      : isQueuesPaused
                        ? "#f59e0b"
                        : undefined
                  }
                  theme={theme}
                  onPress={() => toggleTool("queue")}
                />
                {!data.hibernateActive ? (
                  <BoardButton
                    label={data.dispatchPaused ? "恢复派发" : "仅停派发"}
                    variant={data.dispatchPaused ? "warn" : "default"}
                    size="xs"
                    disabled={actionMutation.isPending}
                    theme={theme}
                    onPress={() => runAction({ action: "update-runtime", dispatchPaused: !data.dispatchPaused })}
                  />
                ) : null}
                <BoardButton
                  label="+ 新建"
                  variant="primary"
                  size="xs"
                  disabled={actionMutation.isPending}
                  theme={theme}
                  onPress={() => openCreateTask(null)}
                />
              </>
            ) : null}
            {data?.online && (data.hasActiveRepository || data.repositories.length > 0 || isHibernated || totalUserPaused > 0) ? (
              <BoardButton
                label={isHibernated || totalUserPaused > 0 ? "▶ 恢复全部" : "💤 休眠全部"}
                variant={isHibernated || totalUserPaused > 0 ? "warn" : "default"}
                size="xs"
                disabled={actionMutation.isPending}
                theme={theme}
                onPress={() =>
                  runAction(
                    isHibernated || totalUserPaused > 0
                      ? { action: "resume", scope: "all" }
                      : { action: "hibernate", scope: "all" },
                  )
                }
              />
            ) : null}
            {data?.online ? (
              <>
                <ChipButton
                  label="📚 流程库"
                  active={activeTool === "workflowLibrary"}
                  theme={theme}
                  onPress={() => toggleTool("workflowLibrary")}
                />
                <ChipButton
                  label={sessionLocalBtnLabel}
                  active={activeTool === "sessionLocal"}
                  accentColor={sessionLocalApprovalCount > 0 ? "#f59e0b" : undefined}
                  theme={theme}
                  onPress={() => {
                    setSessionLocalPresetWfId(null);
                    toggleTool("sessionLocal");
                  }}
                />
              </>
            ) : null}
            <BoardButton
              label={overlapWarningCount > 0 ? `更多 (${overlapWarningCount})` : "更多"}
              variant={moreMenuOpen ? "primary" : overlapWarningCount > 0 ? "warn" : "default"}
              size="xs"
              theme={theme}
              onPress={() => setMoreMenuOpen((v) => !v)}
            />
          </View>
        </View>

        {/* 更多工具菜单展开条 */}
        {moreMenuOpen ? (
          <View
            style={{
              paddingTop: 8,
              borderTopWidth: 1,
              borderTopColor: colors.border,
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 6,
            }}
          >
            {data?.online && data.hasActiveRepository ? (
              <>
                <BoardButton
                  label={`定时任务${overlapWarningCount > 0 ? ` (⚠${overlapWarningCount})` : ""}`}
                  size="xs"
                  theme={theme}
                  onPress={() => toggleTool("schedules")}
                />
                <BoardButton label="性能计划" size="xs" theme={theme} onPress={() => toggleTool("perf")} />
                <BoardButton label="标签管理" size="xs" theme={theme} onPress={() => toggleTool("tags")} />
                <BoardButton label="绑定现有会话" size="xs" theme={theme} onPress={() => toggleTool("attach")} />
                <BoardButton
                  label={`快进本地 ${data.baseBranch || "main"}`}
                  size="xs"
                  theme={theme}
                  onPress={() => toggleTool("fastForward")}
                />
                <BoardButton
                  label="运行日志"
                  size="xs"
                  theme={theme}
                  onPress={() => {
                    setLogsInitialTaskId(null);
                    toggleTool("logs");
                  }}
                />
                <BoardButton label="模型与工作树" size="xs" theme={theme} onPress={() => toggleTool("maintenance")} />
              </>
            ) : null}
            <BoardButton label="流程库预览 (Workflow Library)" size="xs" theme={theme} onPress={() => toggleTool("workflowLibrary")} />
            <BoardButton label="🧩 扩展工具" size="xs" theme={theme} onPress={() => toggleTool("extensions")} />
            <BoardButton
              label="轻量流程 (session_local)"
              size="xs"
              theme={theme}
              onPress={() => {
                setSessionLocalPresetWfId(null);
                toggleTool("sessionLocal");
              }}
            />
            <BoardButton label="仓库管理" size="xs" theme={theme} onPress={() => toggleTool("repos")} />
            <BoardButton label="软件更新" size="xs" theme={theme} onPress={() => toggleTool("update")} />
            <BoardButton label="系统" size="xs" theme={theme} onPress={() => toggleTool("system")} />
            <BoardButton
              label="🌐 浏览器打开完整看板"
              size="xs"
              theme={theme}
              onPress={() => void openExternal(data?.serverUrl ?? "http://127.0.0.1:18490")}
            />
          </View>
        ) : null}

        {/* 快捷性能预设条 */}
        {data?.online && data.performancePlan && data.performancePlan.presets.length > 0 && activeTool !== "perf" ? (
          <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 5 }}>
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              性能{data.performancePlan.currentMaxCpuPerformancePercent !== null ? ` (${data.performancePlan.currentMaxCpuPerformancePercent}%)` : ""}：
            </Text>
            {data.performancePlan.presets.map((p) => {
              const active = data.performancePlan?.activePresetId === p.id;
              return (
                <ChipButton
                  key={p.id}
                  label={active ? `● ${p.name}` : p.name}
                  active={active}
                  disabled={actionMutation.isPending}
                  theme={theme}
                  onPress={() => runAction({ action: "perf-apply-preset", presetId: p.id, notify: false })}
                />
              );
            })}
          </View>
        ) : null}

        {/* 非 Git / 原地备份仓库状态提示条 */}
        {data?.online &&
        data.hasActiveRepository &&
        (data.usesInPlaceWorkspace ||
          data.effectiveIsolationMode === "InPlaceBackup" ||
          (data.vcsKind && data.vcsKind !== "Git" && data.vcsKind !== "Auto")) ? (
          <View
            style={{
              paddingHorizontal: 8,
              paddingVertical: 5,
              borderRadius: 6,
              backgroundColor:
                data.usesInPlaceWorkspace || data.effectiveIsolationMode === "InPlaceBackup"
                  ? "#f59e0b16"
                  : colors.surface0,
              borderWidth: 1,
              borderColor:
                data.usesInPlaceWorkspace || data.effectiveIsolationMode === "InPlaceBackup"
                  ? "#f59e0b66"
                  : colors.border,
            }}
          >
            <Text
              style={{
                color:
                  data.usesInPlaceWorkspace || data.effectiveIsolationMode === "InPlaceBackup"
                    ? "#d97706"
                    : colors.foregroundMuted,
                fontSize: 11,
              }}
            >
              {data.usesInPlaceWorkspace || data.effectiveIsolationMode === "InPlaceBackup"
                ? `⚠ 当前仓库运行于原地备份模式（${data.vcsKind === "Svn" ? "SVN" : data.vcsKind === "Directory" ? "目录" : data.vcsKind || "Git"} / ${data.effectiveIsolationMode || "InPlaceBackup"}）· ${data.isolationModeReason || "串行执行与测试，受影响文件修改前自动备份"}`
                : `📦 非 Git 仓库（${data.vcsKind === "Svn" ? "SVN" : data.vcsKind === "Directory" ? "目录" : data.vcsKind} · ${data.effectiveIsolationMode || "Isolated"}）${data.isolationModeReason ? `· ${data.isolationModeReason}` : "· 已启用隔离工作区与基线校验"}`}
            </Text>
          </View>
        ) : null}
      </View>

      {/* ==================== 全局告警 / 反馈条 ==================== */}
      {data?.online && (isHibernated || totalUserPaused > 0) ? (
        <View
          style={{
            padding: 10,
            borderRadius: 8,
            backgroundColor: isHibernated && !hibernateSafeToShutdown ? "#f59e0b18" : "#8b5cf618",
            borderWidth: 1,
            borderColor: isHibernated && !hibernateSafeToShutdown ? "#f59e0b88" : "#8b5cf688",
            gap: 8,
          }}
        >
          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <View style={{ flex: 1, minWidth: 200, gap: 2 }}>
              <Text
                style={{
                  color: isHibernated && !hibernateSafeToShutdown ? "#d97706" : "#8b5cf6",
                  fontSize: 12.5,
                  fontWeight: "700",
                }}
              >
                {isHibernated ? "💤 全局休眠中" : "💤 存在待续跑的休眠会话"} · 已挂起 {totalUserPaused} 个会话
              </Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11.5 }}>
                {isHibernated
                  ? hibernateSafeToShutdown
                    ? "✓ 工作区与进度已完整保留，当前可安全关机。"
                    : `⚠ 暂不可直接关机${hibernateManualStops.length > 0 ? `（${hibernateManualStops.length} 个会话需人工停止）` : ""}${hibernatePendingMerges.length > 0 ? `（${hibernatePendingMerges.length} 个原子合并进行中）` : ""}${hibernateActiveTests > 0 ? `（${hibernateActiveTests} 个测试仍在运行）` : ""}${hibernateRunningTasks > 0 ? `（${hibernateRunningTasks} 个运行中工单未挂起）` : ""}`
                  : "恢复后将按并发槽上限自动续跑已休眠工单。"}
              </Text>
            </View>
            <View style={{ flexDirection: "row", gap: 6 }}>
              <BoardButton
                label="刷新状态"
                size="xs"
                theme={theme}
                onPress={() => void hibernateStatusQuery.refetch()}
              />
              <BoardButton
                label="▶ 一键恢复全部"
                variant="primary"
                size="xs"
                disabled={actionMutation.isPending}
                theme={theme}
                onPress={() => runAction({ action: "resume", scope: "all" })}
              />
            </View>
          </View>
          {hibernateManualStops.length > 0 ? (
            <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface0, gap: 4 }}>
              <Text style={{ color: "#d97706", fontSize: 11.5, fontWeight: "700" }}>
                ⚠ 需人工手动停止以下会话（{hibernateManualStops.length}）：
              </Text>
              {hibernateManualStops.map((item) => (
                <Text key={`${item.repoId}-${item.taskId}`} style={{ color: colors.foreground, fontSize: 11 }}>
                  • #{item.taskId} {item.title}（{item.adapterName} · {item.sessionId}）— {item.reason}
                </Text>
              ))}
            </View>
          ) : null}
          {hibernatePendingMerges.length > 0 ? (
            <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface0, gap: 4 }}>
              <Text style={{ color: "#ef4444", fontSize: 11.5, fontWeight: "700" }}>
                ⛔ 仍在执行的原子合并（{hibernatePendingMerges.length}）：
              </Text>
              {hibernatePendingMerges.map((item) => (
                <Text key={`${item.repoId}-${item.taskId}`} style={{ color: colors.foreground, fontSize: 11 }}>
                  • #{item.taskId} {item.title ?? "合并中工单"}（{item.repoName}）— {item.message}
                </Text>
              ))}
            </View>
          ) : null}
        </View>
      ) : null}

      {data?.online && data.hasActiveRepository && data.queuesPaused && !isHibernated ? (
        <View
          style={{
            padding: 10,
            borderRadius: 8,
            backgroundColor: "#f59e0b18",
            borderWidth: 1,
            borderColor: "#f59e0b88",
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 8,
          }}
        >
          <Text style={{ color: "#d97706", fontSize: 12, fontWeight: "700", flex: 1, minWidth: 200 }}>
            ⏸ 合并与测试队列已暂停
            {totalQueuedWork > 0 ? `（当前排队：合并 ${data.mergeQueuedCount} · 测试 ${data.testQueuedCount}）` : ""}
          </Text>
          <BoardButton
            label="▶ 恢复队列"
            variant="primary"
            size="xs"
            disabled={actionMutation.isPending}
            theme={theme}
            onPress={() => runAction({ action: "update-runtime", queuesPaused: false })}
          />
        </View>
      ) : null}

      {!data?.online ? (
        <View style={{ padding: 10, borderRadius: 8, backgroundColor: "#ef444418", borderWidth: 1, borderColor: "#ef444466" }}>
          <Text style={{ color: "#ef4444", fontSize: 12 }}>
            {data?.error ?? "正在连接本地 AgentBoard 服务..."}
          </Text>
        </View>
      ) : null}

      {followAgentEnabled && latestFollowActivity ? (
        <View
          style={{
            padding: 10,
            borderRadius: 8,
            backgroundColor: followAgentPaused ? "#f59e0b16" : "#22c55e16",
            borderWidth: 1,
            borderColor: followAgentPaused ? "#f59e0b88" : "#22c55e88",
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 8,
          }}
        >
          <View style={{ flex: 1, minWidth: 200, gap: 2 }}>
            <Text style={{ color: followAgentPaused ? "#d97706" : "#16a34a", fontSize: 11.5, fontWeight: "700" }}>
              📡 Follow Agent{followAgentPaused ? "（已暂停，人工操作中）" : " · 实时活动"} ·{" "}
              {latestFollowActivity.actorKind}
              {latestFollowActivity.taskId ? ` · #${latestFollowActivity.taskId}` : ""}
              {latestFollowActivity.revision ? ` · r${latestFollowActivity.revision}` : ""}
            </Text>
            <Text style={{ color: colors.foreground, fontSize: 12 }} numberOfLines={2}>
              {latestFollowActivity.summary || latestFollowActivity.eventKind}
            </Text>
          </View>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            {followAgentPaused ? (
              <BoardButton
                label="▶ 继续跟随"
                variant="primary"
                size="xs"
                theme={theme}
                onPress={() => setFollowAgentPaused(false)}
              />
            ) : null}
            {latestFollowActivity.taskId ? (
              <BoardButton
                label="查看详情"
                size="xs"
                theme={theme}
                onPress={() => setSelectedTaskId(latestFollowActivity.taskId!)}
              />
            ) : null}
            <BoardButton
              label="关闭"
              size="xs"
              theme={theme}
              onPress={() => setLatestFollowActivity(null)}
            />
          </View>
        </View>
      ) : null}

      {feedback ? (
        <View
          style={{
            padding: 10,
            borderRadius: 8,
            backgroundColor: colors.surface1,
            borderWidth: 1,
            borderColor: feedback.isError ? "#ef4444" : colors.border,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 8,
          }}
        >
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={{ color: colors.foreground, fontSize: 12 }}>{feedback.text}</Text>
            {feedback.errorCode === "STALE_REVISION" ? (
              <View style={{ flexDirection: "row", gap: 6 }}>
                <BoardButton
                  label="↻ 刷新最新状态"
                  variant="primary"
                  size="xs"
                  theme={theme}
                  onPress={() => {
                    setFeedback(null);
                    void queryClient.invalidateQueries({ queryKey: ["agentboard"] });
                  }}
                />
              </View>
            ) : null}
          </View>
          <Pressable accessibilityRole="button" onPress={() => setFeedback(null)}>
            <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>关闭</Text>
          </Pressable>
        </View>
      ) : null}

      {/* ==================== 筛选栏 (对齐 McpAppUi filterbar) ==================== */}
      {data?.online && data.hasActiveRepository && activeView === "board" ? (
        <View
          style={{
            padding: 8,
            borderRadius: 8,
            backgroundColor: colors.surface1,
            borderWidth: 1,
            borderColor: colors.border,
            gap: 8,
          }}
        >
          <View style={{ flexDirection: layout.compact ? "column" : "row", alignItems: layout.compact ? "stretch" : "center", gap: 6 }}>
            <TextInput
              value={searchText}
              onChangeText={setSearchText}
              placeholder="搜索 #编号 / 标题 / Commit..."
              placeholderTextColor={colors.foregroundMuted}
              style={{ ...inputStyle, flex: 1, paddingVertical: 5 }}
            />
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
              <BoardButton
                label={filterBarMoreOpen ? "收起筛选" : `筛选${hasFilters ? " ●" : ""}`}
                size="xs"
                theme={theme}
                onPress={() => setFilterBarMoreOpen((v) => !v)}
              />
              {hasFilters ? (
                <BoardButton
                  label="重置"
                  variant="ghost"
                  size="xs"
                  theme={theme}
                  onPress={() => {
                    setSearchText("");
                    setSelectedTagId(null);
                    setTimePreset("all");
                  }}
                />
              ) : null}
              <BoardButton
                label={`已归档 (${data.archivedTaskCount})`}
                variant={archivedExpanded ? "primary" : "default"}
                size="xs"
                theme={theme}
                onPress={() => setArchivedExpanded((v) => !v)}
              />
              <BoardButton label="刷新" size="xs" theme={theme} onPress={() => void boardQuery.refetch()} />
            </View>
          </View>

          {filterBarMoreOpen ? (
            <View style={{ gap: 6, paddingTop: 4, borderTopWidth: 1, borderTopColor: colors.border }}>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
                <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>时间：</Text>
                {(
                  [
                    { key: "all", label: "全部" },
                    { key: "24h", label: "近24h" },
                    { key: "today", label: "今天" },
                    { key: "7d", label: "近7天" },
                    { key: "30d", label: "近30天" },
                  ] as const
                ).map((item) => (
                  <ChipButton
                    key={item.key}
                    label={item.label}
                    active={timePreset === item.key}
                    theme={theme}
                    onPress={() => setTimePreset(item.key)}
                  />
                ))}
              </View>
              {flatTags.length > 0 ? (
                <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
                  <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>标签：</Text>
                  <ChipButton
                    label="全部标签"
                    active={selectedTagId === null}
                    theme={theme}
                    onPress={() => setSelectedTagId(null)}
                  />
                  {flatTags.map(({ tag }) => (
                    <ChipButton
                      key={tag.id}
                      label={tag.name}
                      active={selectedTagId === tag.id}
                      accentColor={tag.color}
                      theme={theme}
                      onPress={() => setSelectedTagId((cur) => (cur === tag.id ? null : tag.id))}
                    />
                  ))}
                </View>
              ) : null}
            </View>
          ) : null}
        </View>
      ) : null}

      {/* ==================== 弹出工具面板区 ==================== */}
      {data?.online && activeTool === "resource" ? (
        <ResourceAdaptersPanel
          snapshot={data}
          theme={theme}
          busy={actionMutation.isPending}
          onAction={runAction}
          onClose={() => setActiveTool(null)}
        />
      ) : null}

      {data?.online && activeTool === "queue" ? (
        <QueueLivePanel
          snapshot={data}
          theme={theme}
          busy={actionMutation.isPending}
          onAction={runAction}
          onSelectTask={(id) => {
            setActiveTool(null);
            setSelectedTaskId(id);
          }}
          onClose={() => setActiveTool(null)}
        />
      ) : null}

      {data?.online && activeTool === "create" ? (
        <CreateTaskPanel
          snapshot={data}
          editingTask={editingTask}
          initialParentTaskId={subtaskParentId}
          theme={theme}
          compact={layout.compact}
          busy={actionMutation.isPending}
          onCancel={() => {
            setActiveTool(null);
            setEditingTask(null);
            setSubtaskParentId(null);
          }}
          onSubmit={(input, editId) => {
            if (editId) {
              runAction({
                action: "update-task",
                taskId: editId,
                updateTask: input,
                expectedRevision: editingTask?.revision,
              });
            } else {
              runAction({ action: "create-task", createTask: input });
            }
          }}
        />
      ) : null}

      {data?.online && activeTool === "schedules" ? (
        <ScheduleManagerPanel
          snapshot={data}
          theme={theme}
          busy={actionMutation.isPending}
          onAction={runAction}
          onSelectTask={(id) => {
            setActiveTool(null);
            setSelectedTaskId(id);
          }}
          onClose={() => setActiveTool(null)}
        />
      ) : null}

      {data?.online && activeTool === "sessionLocal" ? (
        <SessionLocalWorkflowsPanel
          theme={theme}
          busy={actionMutation.isPending}
          presetWorkflowId={sessionLocalPresetWfId}
          onAction={runAction}
          onClose={() => {
            setSessionLocalPresetWfId(null);
            setActiveTool(null);
          }}
        />
      ) : null}

      {data?.online && activeTool === "workflowLibrary" ? (
        <WorkflowLibraryPanel
          theme={theme}
          serverUrl={data.serverUrl}
          onStartSessionLocal={(workflowId) => {
            setSessionLocalPresetWfId(workflowId);
            setActiveTool("sessionLocal");
          }}
          onClose={() => setActiveTool(null)}
        />
      ) : null}

      {data?.online && activeTool === "extensions" ? (
        <ExtensionToolsPanel
          snapshot={data}
          theme={theme}
          onClose={() => setActiveTool(null)}
        />
      ) : null}

      {data?.online && data.performancePlan && activeTool === "perf" ? (
        <PerformancePlanPanel
          plan={data.performancePlan}
          theme={theme}
          busy={actionMutation.isPending}
          onAction={runAction}
        />
      ) : null}

      {data?.online && activeTool === "tags" ? (
        <TagManagerPanel
          snapshot={data}
          theme={theme}
          busy={actionMutation.isPending}
          onAction={runAction}
          onClose={() => setActiveTool(null)}
        />
      ) : null}

      {data?.online && activeTool === "attach" ? (
        <AttachSessionPanel
          theme={theme}
          busy={actionMutation.isPending}
          onAction={runAction}
          onClose={() => setActiveTool(null)}
        />
      ) : null}

      {data?.online && activeTool === "repos" ? (
        <RepoManagerPanel
          snapshot={data}
          theme={theme}
          busy={actionMutation.isPending}
          onAction={runAction}
          onClose={() => setActiveTool(null)}
        />
      ) : null}

      {data?.online && activeTool === "logs" ? (
        <LogViewerPanel
          initialTaskId={logsInitialTaskId}
          theme={theme}
          onClose={() => setActiveTool(null)}
        />
      ) : null}

      {data?.online && activeTool === "maintenance" ? (
        <MaintenancePanel
          snapshot={data}
          theme={theme}
          busy={actionMutation.isPending}
          onAction={runAction}
          onClose={() => setActiveTool(null)}
        />
      ) : null}

      {data?.online && activeTool === "update" ? (
        <SoftwareUpdatePanel
          theme={theme}
          onClose={() => setActiveTool(null)}
        />
      ) : null}

      {activeTool === "system" ? (
        <SystemControlPanel
          theme={theme}
          onClose={() => setActiveTool(null)}
        />
      ) : null}

      {data?.online && activeTool === "fastForward" ? (
        <View style={{ padding: 12, borderRadius: 8, backgroundColor: colors.surface1, borderWidth: 1, borderColor: "#ef4444", gap: 8 }}>
          <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "700" }}>
            确认快进本地 {data.baseBranch || "main"} 到远端？
          </Text>
          <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>
            将拉取远端最新提交并执行 git reset --hard，抛弃主仓库所有未提交改动及本地未推送提交。
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <ChipButton
              label={ffCleanUntracked ? "☑ 同时清理未跟踪文件 (git clean -fd)" : "☐ 同时清理未跟踪文件"}
              active={ffCleanUntracked}
              theme={theme}
              onPress={() => setFfCleanUntracked((v) => !v)}
            />
            <View style={{ flexDirection: "row", gap: 6 }}>
              <BoardButton label="取消" size="xs" theme={theme} onPress={() => setActiveTool(null)} />
              <BoardButton
                label="确认快进"
                variant="danger"
                size="xs"
                disabled={actionMutation.isPending}
                theme={theme}
                onPress={() => {
                  setActiveTool(null);
                  runAction({ action: "fast-forward-main", cleanUntracked: ffCleanUntracked });
                }}
              />
            </View>
          </View>
        </View>
      ) : null}

      {data?.online && activeTool === "archiveConfirm" && allArchivableIds.length > 0 ? (
        <View style={{ padding: 12, borderRadius: 8, backgroundColor: colors.surface1, borderWidth: 1, borderColor: colors.foreground, gap: 8 }}>
          <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "700" }}>
            确认批量归档 {pendingArchiveIds.length} 条已结束工单？
          </Text>
          <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>
            已完成 {doneTaskIds.length} 条、已撤销 {cancelledTaskIds.length} 条。
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            {doneTaskIds.length > 0 && cancelledTaskIds.length > 0 ? (
              <ChipButton
                label={archiveIncludeCancelled ? `☑ 同时归档已撤销 (${cancelledTaskIds.length})` : `☐ 同时归档已撤销 (${cancelledTaskIds.length})`}
                active={archiveIncludeCancelled}
                theme={theme}
                onPress={() => setArchiveIncludeCancelled((v) => !v)}
              />
            ) : (
              <View />
            )}
            <View style={{ flexDirection: "row", gap: 6 }}>
              <BoardButton label="取消" size="xs" theme={theme} onPress={() => setActiveTool(null)} />
              <BoardButton
                label={`确认归档 (${pendingArchiveIds.length})`}
                variant="primary"
                size="xs"
                disabled={actionMutation.isPending}
                theme={theme}
                onPress={() => runAction({ action: "archive-batch", taskIds: pendingArchiveIds, archived: true })}
              />
            </View>
          </View>
        </View>
      ) : null}

      {/* ==================== 工单详情面板 ==================== */}
      {data?.online && selectedTaskId !== null ? (
        <TaskDetailPanel
          taskId={selectedTaskId}
          theme={theme}
          compact={layout.compact}
          busy={actionMutation.isPending}
          navigation={navigation}
          onAction={runAction}
          onSelectTask={(nextId) => setSelectedTaskId(nextId)}
          onEditTask={openEditTask}
          onCreateSubtask={(parentId) => {
            setSelectedTaskId(null);
            openCreateTask(parentId);
          }}
          onOpenTaskLogs={(tid) => {
            setLogsInitialTaskId(tid);
            setSelectedTaskId(null);
            setActiveTool("logs");
          }}
          onClose={() => setSelectedTaskId(null)}
        />
      ) : null}

      {/* ==================== 主内容区：看板视图 / 时间线视图 ==================== */}
      {data?.online && !data.hasActiveRepository ? (
        <View style={{ padding: 20, borderRadius: 10, backgroundColor: colors.surface1, borderWidth: 1, borderColor: colors.border, gap: 10 }}>
          <Text style={{ color: colors.foreground, fontSize: 15, fontWeight: "700" }}>尚未选择活跃仓库</Text>
          <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>
            请点击顶部「📁 未选择仓库」切换或添加本地 Git 仓库。
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            <BoardButton label="打开仓库管理" variant="primary" theme={theme} onPress={() => toggleTool("repos")} />
            <BoardButton label="⚡ 轻量活跃流程 (session_local)" theme={theme} onPress={() => toggleTool("sessionLocal")} />
          </View>
        </View>
      ) : data?.online && activeView === "timeline" ? (
        <TimelineView
          theme={theme}
          compact={layout.compact}
          onSelectTask={(id) => {
            setSelectedTaskId(id);
            setActiveView("board");
          }}
        />
      ) : data?.online ? (
        <View style={{ gap: 12 }}>
          {/* 分区一：需介入、待审核 */}
          {attentionTasks.length > 0 ? (
            <View
              style={{
                padding: 10,
                borderRadius: 10,
                backgroundColor: colors.surface1,
                borderWidth: 1,
                borderColor: "#f59e0b88",
                gap: 8,
              }}
            >
              <Text style={{ color: "#f59e0b", fontSize: 13, fontWeight: "700" }}>
                ⚠ 需介入 · 待审核 ({attentionTasks.length})
              </Text>
              {attentionTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  depth={0}
                  hasChildren={false}
                  isExpanded={false}
                  tags={task.tagIds.map((id) => tagById.get(id)).filter((x): x is BoardTag => Boolean(x))}
                  unreadCount={data.unreadMessageCounts[String(task.id)] ?? 0}
                  isStale={staleSet.has(task.id)}
                  workflowRunStatus={data.workflowRunStatusByTaskId?.[String(task.id)]}
                  isTestingNow={testingTaskIds.has(task.id)}
                  subtaskProgress={data.subtaskProgressByTaskId[String(task.id)]}
                  canStartNow={false}
                  theme={theme}
                  busy={actionMutation.isPending}
                  highlighted={highlightedTaskId === task.id}
                  onPress={() => {
                    pauseFollowOnHumanAction();
                    setSelectedTaskId(task.id);
                  }}
                  onToggleExpand={() => {}}
                  onAction={(action) => {
                    pauseFollowOnHumanAction();
                    runAction(
                      action === "approve-plan"
                        ? {
                            action,
                            taskId: task.id,
                            expectedRevision: task.revision,
                            expectedPlanSha256: task.currentPlanSha256 ?? undefined,
                          }
                        : { action, taskId: task.id },
                    );
                  }}
                />
              ))}
            </View>
          ) : null}

          {/* 分区二：主看板（未开始 · 进行中 · 已完成，父子树形结构） */}
          <View
            style={{
              padding: 10,
              borderRadius: 10,
              backgroundColor: colors.surface1,
              borderWidth: 1,
              borderColor: colors.border,
              gap: 8,
            }}
          >
            <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
              <View style={{ gap: 2 }}>
                <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "700" }}>
                  任务树 ({mainAllTasks.length})
                </Text>
                <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                  未开始 {notStartedCount} · 进行中 {inProgressCount} · 已完成 {completedCount}
                </Text>
              </View>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                {mainParentIds.length > 0 ? (
                  <>
                    <BoardButton label="展开全部" size="xs" theme={theme} onPress={() => setAllCollapsed(false)} />
                    <BoardButton label="折叠全部" size="xs" theme={theme} onPress={() => setAllCollapsed(true)} />
                  </>
                ) : null}
                {allArchivableIds.length > 0 ? (
                  <BoardButton
                    label={`批量归档 (${allArchivableIds.length})`}
                    size="xs"
                    disabled={actionMutation.isPending}
                    theme={theme}
                    onPress={() => toggleTool("archiveConfirm")}
                  />
                ) : null}
              </View>
            </View>

            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 5 }}>
              {MAIN_FILTERS.map((f) => (
                <ChipButton
                  key={f.key}
                  label={f.label}
                  active={mainFilter === f.key}
                  theme={theme}
                  onPress={() => setMainFilter(f.key)}
                />
              ))}
            </View>

            {mainRows.length === 0 ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 12, paddingVertical: 8 }}>
                当前筛选条件下没有工单。
              </Text>
            ) : (
              <View style={{ gap: 6 }}>
                {mainRows.map((row) => {
                  const t = row.task;
                  const canStartNow =
                    t.status === "Queued" &&
                    t.executionMode !== "Manual" &&
                    data.activeSlotCount < data.maxConcurrency &&
                    t.dependencyIds.every((depId) => {
                      const dep = taskById.get(depId);
                      return !dep || dep.status === "Done" || dep.status === "Cancelled";
                    });
                  return (
                    <TaskCard
                      key={t.id}
                      task={t}
                      depth={row.depth}
                      hasChildren={row.hasChildren}
                      isExpanded={row.isExpanded}
                      tags={t.tagIds.map((id) => tagById.get(id)).filter((x): x is BoardTag => Boolean(x))}
                      unreadCount={data.unreadMessageCounts[String(t.id)] ?? 0}
                      isStale={staleSet.has(t.id)}
                      workflowRunStatus={data.workflowRunStatusByTaskId?.[String(t.id)]}
                      isTestingNow={testingTaskIds.has(t.id)}
                      subtaskProgress={data.subtaskProgressByTaskId[String(t.id)]}
                      canStartNow={canStartNow}
                      highlighted={highlightedTaskId === t.id}
                      theme={theme}
                      busy={actionMutation.isPending}
                      onPress={() => {
                        pauseFollowOnHumanAction();
                        setSelectedTaskId(t.id);
                      }}
                      onToggleExpand={() => {
                        pauseFollowOnHumanAction();
                        toggleTreeNode(t.id);
                      }}
                      onAction={(action) => {
                        pauseFollowOnHumanAction();
                        runAction(
                          action === "approve-plan"
                            ? {
                                action,
                                taskId: t.id,
                                expectedRevision: t.revision,
                                expectedPlanSha256: t.currentPlanSha256 ?? undefined,
                              }
                            : { action, taskId: t.id },
                        );
                      }}
                    />
                  );
                })}
              </View>
            )}
          </View>

          {/* 分区三：已归档 */}
          <View
            style={{
              padding: 10,
              borderRadius: 10,
              backgroundColor: colors.surface1,
              borderWidth: 1,
              borderColor: colors.border,
              gap: 8,
            }}
          >
            <Pressable
              accessibilityRole="button"
              onPress={() => setArchivedExpanded((v) => !v)}
              style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}
            >
              <Text style={{ color: colors.foregroundMuted, fontSize: 13, fontWeight: "700" }}>
                {archivedExpanded ? "▾" : "▸"} 已归档 ({data.archivedTaskCount})
              </Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                {archivedExpanded ? "顶层按单号倒序 · 点击收起" : "点击展开"}
              </Text>
            </Pressable>

            {archivedExpanded ? (
              archivedRows.length === 0 ? (
                <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>暂无已归档工单。</Text>
              ) : (
                <View style={{ gap: 6 }}>
                  {archivedRows.map((row) => (
                    <TaskCard
                      key={row.task.id}
                      task={row.task}
                      depth={row.depth}
                      hasChildren={row.hasChildren}
                      isExpanded={row.isExpanded}
                      tags={row.task.tagIds.map((id) => tagById.get(id)).filter((x): x is BoardTag => Boolean(x))}
                      unreadCount={0}
                      isStale={false}
                      subtaskProgress={data.subtaskProgressByTaskId[String(row.task.id)]}
                      canStartNow={false}
                      theme={theme}
                      busy={actionMutation.isPending}
                      onPress={() => setSelectedTaskId(row.task.id)}
                      onToggleExpand={() => toggleTreeNode(row.task.id)}
                      onAction={(action) =>
                        runAction(
                          action === "archive"
                            ? { action: "archive", taskId: row.task.id, archived: false }
                            : { action, taskId: row.task.id },
                        )
                      }
                    />
                  ))}
                </View>
              )
            ) : null}
          </View>
        </View>
      ) : null}
    </ScrollView>
  );
}

function TaskCard({
  task,
  depth,
  hasChildren,
  isExpanded,
  tags,
  unreadCount,
  isStale,
  workflowRunStatus,
  isTestingNow,
  subtaskProgress,
  canStartNow,
  highlighted,
  theme,
  busy,
  onPress,
  onToggleExpand,
  onAction,
}: {
  task: BoardTask;
  depth: number;
  hasChildren: boolean;
  isExpanded: boolean;
  tags: BoardTag[];
  unreadCount: number;
  isStale: boolean;
  workflowRunStatus?: string;
  isTestingNow?: boolean;
  subtaskProgress?: SubtaskProgress;
  canStartNow: boolean;
  highlighted?: boolean;
  theme: PluginScreenProps["theme"];
  busy: boolean;
  onPress: () => void;
  onToggleExpand: () => void;
  onAction: (action: "publish" | "approve-plan" | "retry" | "start-now" | "force-wake" | "complete" | "archive") => void;
}) {
  const colors = theme.colors;
  const isManualTask = task.executionMode === "Manual";
  const isHumanAction = task.status === "Waiting" && task.waitKind === "HumanAction";
  const isWorkflowTask = task.executionMode === "Workflow" || Boolean(task.workflowId || task.workflowRunId);
  const isWorkflowApproval = task.status === "Waiting" && task.waitKind === "WorkflowApproval";
  const isUserPaused = task.status === "Waiting" && task.waitKind === "UserPaused";
  const accent = isWorkflowApproval || isHumanAction
    ? (STATUS_ACCENT.PlanReady ?? "#f59e0b")
    : isUserPaused
      ? "#8b5cf6"
      : (STATUS_ACCENT[task.status] ?? colors.border);
  const isWorkflowVerifyPhase = isWorkflowTask && (workflowRunStatus === "WaitingVerify" || Boolean(isTestingNow));
  const isWorkflowServerPhase =
    isWorkflowTask &&
    (isWorkflowApproval ||
      isWorkflowVerifyPhase ||
      workflowRunStatus === "WaitingApproval" ||
      (task.status === "Running" && !task.sessionId));
  const effectiveStale = isWorkflowServerPhase || isUserPaused || isManualTask ? false : isStale;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{
        marginLeft: Math.min(depth, 4) * 14,
        padding: 10,
        borderRadius: 8,
        backgroundColor: highlighted ? "#22c55e18" : colors.surface0,
        borderWidth: highlighted ? 1.5 : 1,
        borderColor: highlighted ? "#22c55e" : colors.border,
        borderLeftWidth: 3,
        borderLeftColor: highlighted ? "#22c55e" : accent,
        gap: 6,
      }}
    >
      {/* 标题行 */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6, flex: 1 }}>
          {hasChildren ? (
            <Pressable
              accessibilityRole="button"
              onPress={(e) => {
                e.stopPropagation?.();
                onToggleExpand();
              }}
              style={{
                width: 22,
                height: 22,
                borderRadius: 4,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: colors.surface1,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <Text style={{ color: colors.foreground, fontSize: 11, fontWeight: "700" }}>
                {isExpanded ? "▾" : "▸"}
              </Text>
            </Pressable>
          ) : null}
          <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "600", flex: 1 }} numberOfLines={2}>
            #{task.id} {task.title}
          </Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
          <View style={{ paddingHorizontal: 5, paddingVertical: 1, borderRadius: 4, backgroundColor: colors.surface1, borderWidth: 1, borderColor: colors.border }}>
            <Text style={{ color: colors.foregroundMuted, fontSize: 10, fontWeight: "600" }}>
              r{task.revision ?? 1}
            </Text>
          </View>
          <StatusBadge status={task.status} waitKind={task.waitKind} theme={theme} />
        </View>
      </View>

      {/* 标签 & 告警徽标 */}
      {tags.length > 0 || unreadCount > 0 || effectiveStale || isWorkflowTask || isUserPaused || isManualTask || isHumanAction ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
          {tags.map((tag) => (
            <TagChip key={tag.id} tag={tag} />
          ))}
          {isManualTask ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#f59e0b22" }}>
              <Text style={{ color: "#d97706", fontSize: 10, fontWeight: "600" }}>👤 人工参与</Text>
            </View>
          ) : null}
          {isHumanAction ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#f59e0b22" }}>
              <Text style={{ color: "#d97706", fontSize: 10, fontWeight: "600" }}>
                ✋ 待人工处理{task.waitReason ? ` · ${task.waitReason.slice(0, 18)}` : ""}
              </Text>
            </View>
          ) : null}
          {isUserPaused ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#8b5cf622" }}>
              <Text style={{ color: "#8b5cf6", fontSize: 10, fontWeight: "600" }}>
                💤 已休眠{task.waitReason ? ` · ${task.waitReason.slice(0, 18)}` : " · 待恢复续跑"}
              </Text>
            </View>
          ) : null}
          {isWorkflowTask ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#6366f122" }}>
              <Text style={{ color: "#6366f1", fontSize: 10, fontWeight: "600" }}>
                WF:{formatShortWorkflowRef(task.workflowId) || "Workflow"}
              </Text>
            </View>
          ) : null}
          {isWorkflowVerifyPhase ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#3b82f622" }}>
              <Text style={{ color: "#3b82f6", fontSize: 10, fontWeight: "600" }}>Verify步骤</Text>
            </View>
          ) : !isWorkflowApproval && isWorkflowTask && task.workflowRunId && task.status === "Running" && !task.sessionId ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#64748b22" }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 10, fontWeight: "600" }}>流程调度中</Text>
            </View>
          ) : null}
          {unreadCount > 0 ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#3b82f622" }}>
              <Text style={{ color: "#3b82f6", fontSize: 10, fontWeight: "600" }}>💬 未读 {unreadCount}</Text>
            </View>
          ) : null}
          {effectiveStale ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#ef444422" }}>
              <Text style={{ color: "#ef4444", fontSize: 10, fontWeight: "600" }}>⚠ 会话疑似失联</Text>
            </View>
          ) : null}
        </View>
      ) : null}

      {/* 子单进度条 */}
      {subtaskProgress && subtaskProgress.effectiveTotalCount > 0 ? (
        <View style={{ gap: 3 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
              子单进度：{subtaskProgress.completedCount}/{subtaskProgress.effectiveTotalCount}（{subtaskProgress.completionPercent}%）
            </Text>
            {subtaskProgress.failedCount > 0 ? (
              <Text style={{ color: "#ef4444", fontSize: 10 }}>失败 {subtaskProgress.failedCount}</Text>
            ) : null}
          </View>
          <View style={{ height: 5, borderRadius: 3, backgroundColor: colors.surface1, overflow: "hidden" }}>
            <View
              style={{
                width: `${Math.min(100, Math.max(0, subtaskProgress.completionPercent))}%`,
                height: "100%",
                backgroundColor: subtaskProgress.failedCount > 0 ? "#ef4444" : "#22c55e",
              }}
            />
          </View>
        </View>
      ) : null}

      {/* 元数据行 */}
      <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
        {task.adapterName}/{task.model} · P{task.priority}
        {task.mergedCommitHash ? ` · ${shortHash(task.mergedCommitHash)}` : task.branchName ? ` · ${task.branchName}` : ""}
        {task.dependencyIds.length > 0 ? ` · 依赖 ${task.dependencyIds.map((d) => `#${d}`).join(",")}` : ""}
      </Text>

      {task.lastError ? (() => {
        const failureInfo = classifyTaskMergeFailure(task.lastError);
        return (
          <Text style={{ color: failureInfo?.isTransientNetwork ? "#d97706" : "#ef4444", fontSize: 11 }} numberOfLines={2}>
            {failureInfo?.isTransientNetwork ? `🌐 ${failureInfo.label}（代码无异常）：` : failureInfo ? `[${failureInfo.label}] ` : "错误："}
            {task.lastError}
          </Text>
        );
      })() : null}

      {/* 快捷操作按钮 */}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 2 }}>
        {canStartNow ? (
          <BoardButton label="▶ 立即执行" variant="primary" size="xs" disabled={busy} theme={theme} onPress={() => onAction("start-now")} />
        ) : null}
        {task.status === "Draft" ? (
          <BoardButton label="发布" variant="primary" size="xs" disabled={busy} theme={theme} onPress={() => onAction("publish")} />
        ) : null}
        {task.status === "PlanReady" ? (
          <BoardButton label="✓ 批准开工" variant="success" size="xs" disabled={busy} theme={theme} onPress={() => onAction("approve-plan")} />
        ) : null}
        {isHumanAction ? (
          <BoardButton label="✓ 确认完成" variant="success" size="xs" disabled={busy} theme={theme} onPress={() => onAction("complete")} />
        ) : null}
        {task.status === "Waiting" &&
        task.waitKind !== "WorkflowApproval" &&
        task.waitKind !== "UserPaused" &&
        task.waitKind !== "HumanAction" ? (
          <BoardButton label="⚡ 强制唤醒" variant="warn" size="xs" disabled={busy} theme={theme} onPress={() => onAction("force-wake")} />
        ) : null}
        {task.status === "Failed" || task.status === "Cancelled" ? (
          <BoardButton label="↻ 重新激活" variant="primary" size="xs" disabled={busy} theme={theme} onPress={() => onAction("retry")} />
        ) : null}
        {task.isArchived ? (
          <BoardButton label="📤 取消归档" size="xs" disabled={busy} theme={theme} onPress={() => onAction("archive")} />
        ) : task.status === "Done" || task.status === "Cancelled" ? (
          <BoardButton label="📦 归档" size="xs" disabled={busy} theme={theme} onPress={() => onAction("archive")} />
        ) : null}
      </View>
    </Pressable>
  );
}
