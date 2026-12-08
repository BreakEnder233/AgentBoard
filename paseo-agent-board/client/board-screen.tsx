import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import {
  type BoardTask,
  getBoardSnapshotRpc,
  runBoardActionRpc,
} from "../shared/board";
import { CreateTaskPanel } from "./create-task-panel";
import { PerformancePlanPanel } from "./performance-panel";
import { openExternal } from "./web";

type FilterKey = "all" | "active" | "plan_ready" | "merge" | "backlog" | "failed" | "done";

const FILTERS: Array<{ key: FilterKey; label: string; statuses: string[] | null }> = [
  { key: "all", label: "全部", statuses: null },
  { key: "active", label: "执行中", statuses: ["Planning", "Running", "Waiting"] },
  { key: "plan_ready", label: "待批方案", statuses: ["PlanReady"] },
  { key: "merge", label: "合并队列", statuses: ["MergeQueued"] },
  { key: "backlog", label: "待派发", statuses: ["Queued", "Blocked", "Draft"] },
  { key: "failed", label: "需介入", statuses: ["Failed"] },
  { key: "done", label: "已完成", statuses: ["Done", "Cancelled"] },
];

const STATUS_LABELS: Record<string, string> = {
  Draft: "草稿",
  Blocked: "等待前置",
  Queued: "排队就绪",
  Planning: "规划中",
  PlanReady: "待批方案",
  Running: "开发中",
  Waiting: "协作等待",
  MergeQueued: "等待合入",
  Done: "已完成",
  Failed: "需介入",
  Cancelled: "已撤销",
};

function matchesFilter(task: BoardTask, filter: FilterKey): boolean {
  const def = FILTERS.find((item) => item.key === filter);
  if (!def || def.statuses === null) {
    return true;
  }
  return def.statuses.includes(task.status);
}

export function AgentBoardScreen({ theme, layout }: PluginScreenProps) {
  const queryClient = useQueryClient();
  const fetchSnapshot = useRpc(getBoardSnapshotRpc);
  const executeAction = useRpc(runBoardActionRpc);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [feedback, setFeedback] = useState<{ text: string; isError: boolean } | null>(null);
  const [createTaskOpen, setCreateTaskOpen] = useState(false);
  const [archiveAllConfirmOpen, setArchiveAllConfirmOpen] = useState(false);
  const [archiveIncludeCancelled, setArchiveIncludeCancelled] = useState(true);
  const [perfPanelOpen, setPerfPanelOpen] = useState(false);
  const [ffConfirmOpen, setFfConfirmOpen] = useState(false);
  const [ffCleanUntracked, setFfCleanUntracked] = useState(false);
  const lastPerfEventIdRef = useRef<string | null>(null);
  const perfEventInitRef = useRef(false);

  const boardQuery = useQuery({
    queryKey: ["agentboard", "snapshot"],
    queryFn: () => fetchSnapshot({}),
    refetchInterval: 5000,
  });

  const actionMutation = useMutation({
    mutationFn: executeAction,
    onSuccess: (res, variables) => {
      setFeedback({ text: res.message, isError: !res.ok });
      if (res.ok && variables.action === "create-task") {
        setCreateTaskOpen(false);
      }
      if (res.ok && variables.action === "archive-batch") {
        setArchiveAllConfirmOpen(false);
      }
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "snapshot"] });
    },
    onError: (err) => {
      setFeedback({ text: err instanceof Error ? err.message : "执行失败", isError: true });
    },
  });

  const data = boardQuery.data;
  const allTasks = data?.tasks ?? [];
  const taskById = useMemo(() => new Map(allTasks.map((t) => [t.id, t])), [allTasks]);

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

  const filterCounts = useMemo(() => {
    const counts: Record<FilterKey, number> = {
      all: allTasks.length,
      active: 0,
      plan_ready: 0,
      merge: 0,
      backlog: 0,
      failed: 0,
      done: 0,
    };
    for (const task of allTasks) {
      for (const item of FILTERS) {
        if (item.statuses !== null && item.statuses.includes(task.status)) {
          counts[item.key] += 1;
        }
      }
    }
    return counts;
  }, [allTasks]);

  const filteredTasks = useMemo(
    () => allTasks.filter((t) => matchesFilter(t, filter)),
    [allTasks, filter],
  );

  const doneTaskIds = useMemo(
    () => allTasks.filter((t) => t.status === "Done").map((t) => t.id),
    [allTasks],
  );
  const cancelledTaskIds = useMemo(
    () => allTasks.filter((t) => t.status === "Cancelled").map((t) => t.id),
    [allTasks],
  );
  const allArchivableTaskIds = useMemo(
    () => [...doneTaskIds, ...cancelledTaskIds],
    [doneTaskIds, cancelledTaskIds],
  );
  const pendingArchiveIds = useMemo(
    () => (archiveIncludeCancelled || doneTaskIds.length === 0 ? allArchivableTaskIds : doneTaskIds),
    [archiveIncludeCancelled, doneTaskIds, allArchivableTaskIds],
  );

  const colors = theme.colors;
  const pad = layout.compact ? 12 : 20;
  const maxCpu = Math.max(1, data?.totalLogicalProcessors ?? 16);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.surface0 }}
      contentContainerStyle={{ padding: pad, gap: 12 }}
    >
      <View
        style={{
          flexDirection: layout.compact ? "column" : "row",
          justifyContent: "space-between",
          alignItems: layout.compact ? "flex-start" : "center",
          gap: 10,
        }}
      >
        <View style={{ gap: 2 }}>
          <Text style={{ color: colors.foreground, fontSize: layout.compact ? 18 : 22, fontWeight: "700" }}>
            {data?.repositoryName ? `${data.repositoryName} · AgentBoard` : "AgentBoard 看板"}
          </Text>
          <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>
            {data?.online
              ? data.hasActiveRepository
                ? `默认环境：${data.defaultAdapter} / ${data.defaultModel} · 槽位 ${data.activeSlotCount}/${data.maxConcurrency}`
                : `无仓库模式 · 请在浏览器看板 (${data.serverUrl}) 中添加或新建 Git 仓库`
              : data?.error ?? "正在连接本地 AgentBoard 服务..."}
          </Text>
          {data?.online && data.repositories.length > 0 && (!data.hasActiveRepository || data.repositories.length > 1) ? (
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
              {data.repositories.map((repo) => (
                <SmallButton
                  key={repo.id}
                  label={`${repo.isActive ? "✓ " : ""}${repo.name} (${repo.activeTaskCount})`}
                  disabled={actionMutation.isPending || repo.isActive}
                  theme={theme}
                  onPress={() => actionMutation.mutate({ action: "switch-repo", repoId: repo.id })}
                />
              ))}
            </View>
          ) : null}
        </View>

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          <SmallButton label="刷新" theme={theme} onPress={() => void boardQuery.refetch()} />

          {data?.online && data.hasActiveRepository ? (
            <>
              <SmallButton
                label={createTaskOpen ? "收起新建" : "+ 新建工单"}
                disabled={actionMutation.isPending}
                theme={theme}
                onPress={() => setCreateTaskOpen((v) => !v)}
              />
              {allArchivableTaskIds.length > 0 ? (
                <SmallButton
                  label={`全部归档 (${allArchivableTaskIds.length})`}
                  disabled={actionMutation.isPending}
                  theme={theme}
                  onPress={() => setArchiveAllConfirmOpen((v) => !v)}
                />
              ) : null}
              <SmallButton
                label={data.dispatchPaused ? "恢复派发" : "暂停派发"}
                disabled={actionMutation.isPending}
                theme={theme}
                onPress={() =>
                  actionMutation.mutate({
                    action: "update-runtime",
                    dispatchPaused: !data.dispatchPaused,
                  })
                }
              />
              <SmallButton
                label={data.queuesPaused ? "恢复队列" : "暂停队列"}
                disabled={actionMutation.isPending}
                theme={theme}
                onPress={() =>
                  actionMutation.mutate({
                    action: "update-runtime",
                    queuesPaused: !data.queuesPaused,
                  })
                }
              />
              <SmallButton
                label={perfPanelOpen ? "收起性能计划" : "性能计划"}
                theme={theme}
                onPress={() => setPerfPanelOpen((v) => !v)}
              />
              <SmallButton
                label={`快进本地 ${data.baseBranch || "main"}`}
                disabled={actionMutation.isPending}
                theme={theme}
                onPress={() => setFfConfirmOpen((v) => !v)}
              />
            </>
          ) : null}

          <SmallButton
            label="浏览器打开完整看板"
            theme={theme}
            onPress={() => void openExternal(data?.serverUrl ?? "http://127.0.0.1:18490")}
          />
        </View>
      </View>

      {data?.online && data.hasActiveRepository ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          <StatCard label="活跃工单" value={String(data.activeTotalTaskCount)} theme={theme} />
          <StatCard
            label="合并队列"
            value={
              data.activeMergeTaskId
                ? `#${data.activeMergeTaskId}（排队 ${data.mergeQueuedCount}）`
                : `空闲（排队 ${data.mergeQueuedCount}）`
            }
            theme={theme}
          />
          <StatCard
            label="测试队列"
            value={
              data.activeTestCount > 0
                ? `运行 ${data.activeTestCount}/${data.maxConcurrentTestRuns}（排队 ${data.testQueuedCount}）`
                : `空闲（排队 ${data.testQueuedCount}）`
            }
            theme={theme}
          />
          {data.performancePlan ? (
            <StatCard
              label="最大 CPU 性能"
              value={
                data.performancePlan.currentMaxCpuPerformancePercent !== null
                  ? `${data.performancePlan.currentMaxCpuPerformancePercent}%${
                      data.performancePlan.nextTrigger
                        ? ` · 下次 ${data.performancePlan.nextTrigger.displayText}`
                        : ""
                    }`
                  : data.performancePlan.nextTrigger
                    ? `下次 ${data.performancePlan.nextTrigger.displayText}`
                    : "未配置"
              }
              theme={theme}
            />
          ) : null}

          <StepperCard
            label="执行并发"
            valueText={`${data.activeSlotCount} / ${data.maxConcurrency}`}
            canDecrement={data.maxConcurrency > 1}
            canIncrement={data.maxConcurrency < 32}
            busy={actionMutation.isPending}
            theme={theme}
            onDecrement={() =>
              actionMutation.mutate({
                action: "update-runtime",
                maxConcurrency: Math.max(1, data.maxConcurrency - 1),
              })
            }
            onIncrement={() =>
              actionMutation.mutate({
                action: "update-runtime",
                maxConcurrency: Math.min(32, data.maxConcurrency + 1),
              })
            }
          />

          <StepperCard
            label="测试并发"
            valueText={`${data.maxConcurrentTestRuns}`}
            canDecrement={data.maxConcurrentTestRuns > 1}
            canIncrement={data.maxConcurrentTestRuns < 16}
            busy={actionMutation.isPending}
            theme={theme}
            onDecrement={() =>
              actionMutation.mutate({
                action: "update-runtime",
                maxConcurrentTestRuns: Math.max(1, data.maxConcurrentTestRuns - 1),
              })
            }
            onIncrement={() =>
              actionMutation.mutate({
                action: "update-runtime",
                maxConcurrentTestRuns: Math.min(16, data.maxConcurrentTestRuns + 1),
              })
            }
          />

          <StepperCard
            label={`测试核心数（共 ${maxCpu} 核）`}
            valueText={data.testMaxCpuCores <= 0 ? "自动" : `${data.testMaxCpuCores} 核`}
            canDecrement={data.testMaxCpuCores > 0}
            canIncrement={data.testMaxCpuCores < maxCpu}
            busy={actionMutation.isPending}
            theme={theme}
            onDecrement={() =>
              actionMutation.mutate({
                action: "update-runtime",
                testMaxCpuCores: Math.max(0, data.testMaxCpuCores - 1),
              })
            }
            onIncrement={() =>
              actionMutation.mutate({
                action: "update-runtime",
                testMaxCpuCores: Math.min(maxCpu, data.testMaxCpuCores + 1),
              })
            }
          />
        </View>
      ) : null}

      {data?.online && createTaskOpen ? (
        <CreateTaskPanel
          snapshot={data}
          theme={theme}
          compact={layout.compact}
          busy={actionMutation.isPending}
          onCancel={() => setCreateTaskOpen(false)}
          onSubmit={(createTask) =>
            actionMutation.mutate({
              action: "create-task",
              createTask,
            })
          }
        />
      ) : null}

      {data?.online && archiveAllConfirmOpen && allArchivableTaskIds.length > 0 ? (
        <View
          style={{
            padding: 12,
            borderRadius: 8,
            backgroundColor: colors.surface1,
            borderWidth: 1,
            borderColor: colors.foreground,
            gap: 8,
          }}
        >
          <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "700" }}>
            确认全部归档 {pendingArchiveIds.length} 条已结束工单？
          </Text>
          <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>
            将把所选工单（含关联子单与会话）移入归档箱，当前共有已完成 {doneTaskIds.length} 条、已撤销 {cancelledTaskIds.length} 条。
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            {doneTaskIds.length > 0 && cancelledTaskIds.length > 0 ? (
              <SmallButton
                label={archiveIncludeCancelled ? `☑ 同时归档已撤销工单 (${cancelledTaskIds.length})` : `☐ 同时归档已撤销工单 (${cancelledTaskIds.length})`}
                theme={theme}
                onPress={() => setArchiveIncludeCancelled((v) => !v)}
              />
            ) : (
              <View />
            )}
            <View style={{ flexDirection: "row", gap: 8 }}>
              <SmallButton label="取消" theme={theme} onPress={() => setArchiveAllConfirmOpen(false)} />
              <SmallButton
                label={`确认归档 (${pendingArchiveIds.length})`}
                disabled={actionMutation.isPending || pendingArchiveIds.length === 0}
                theme={theme}
                onPress={() =>
                  actionMutation.mutate({
                    action: "archive-batch",
                    taskIds: pendingArchiveIds,
                    archived: true,
                  })
                }
              />
            </View>
          </View>
        </View>
      ) : null}

      {data?.online && ffConfirmOpen ? (
        <View
          style={{
            padding: 12,
            borderRadius: 8,
            backgroundColor: colors.surface1,
            borderWidth: 1,
            borderColor: colors.foreground,
            gap: 8,
          }}
        >
          <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "700" }}>
            确认快进本地 {data.baseBranch || "main"} 到远端？
          </Text>
          <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>
            将拉取远端最新提交并执行 git reset --hard，抛弃主仓库所有未提交改动及本地未推送提交。
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <SmallButton
              label={ffCleanUntracked ? "☑ 同时清理未跟踪文件 (git clean -fd)" : "☐ 同时清理未跟踪文件 (git clean -fd)"}
              theme={theme}
              onPress={() => setFfCleanUntracked((v) => !v)}
            />
            <View style={{ flexDirection: "row", gap: 8 }}>
              <SmallButton label="取消" theme={theme} onPress={() => setFfConfirmOpen(false)} />
              <SmallButton
                label="确认快进"
                disabled={actionMutation.isPending}
                theme={theme}
                onPress={() => {
                  setFfConfirmOpen(false);
                  actionMutation.mutate({
                    action: "fast-forward-main",
                    cleanUntracked: ffCleanUntracked,
                  });
                }}
              />
            </View>
          </View>
        </View>
      ) : null}

      {data?.online && data.performancePlan && data.performancePlan.presets.length > 0 && !perfPanelOpen ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 6 }}>
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>快捷性能预设：</Text>
          {data.performancePlan.presets.map((p) => {
            const active = data.performancePlan?.activePresetId === p.id;
            return (
              <SmallButton
                key={p.id}
                label={active ? `● ${p.name}` : p.name}
                disabled={actionMutation.isPending}
                theme={theme}
                onPress={() =>
                  actionMutation.mutate({
                    action: "perf-apply-preset",
                    presetId: p.id,
                    notify: false,
                  })
                }
              />
            );
          })}
        </View>
      ) : null}

      {data?.online && data.performancePlan && perfPanelOpen ? (
        <PerformancePlanPanel
          plan={data.performancePlan}
          theme={theme}
          busy={actionMutation.isPending}
          onAction={(payload) => actionMutation.mutate(payload)}
        />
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
          <Text style={{ color: colors.foreground, fontSize: 12, flex: 1 }}>{feedback.text}</Text>
          <Pressable accessibilityRole="button" onPress={() => setFeedback(null)}>
            <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>关闭</Text>
          </Pressable>
        </View>
      ) : null}

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
        {FILTERS.map((item) => {
          const active = filter === item.key;
          const count = filterCounts[item.key];
          return (
            <Pressable
              key={item.key}
              accessibilityRole="button"
              onPress={() => setFilter(item.key)}
              style={{
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 999,
                backgroundColor: active ? colors.foreground : colors.surface1,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <Text
                style={{
                  color: active ? colors.surface0 : colors.foreground,
                  fontSize: 12,
                  fontWeight: active ? "600" : "400",
                }}
              >
                {item.label} ({count})
              </Text>
            </Pressable>
          );
        })}
      </View>

      {filteredTasks.length === 0 ? (
        <View
          style={{
            padding: 20,
            borderRadius: 8,
            backgroundColor: colors.surface1,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <Text style={{ color: colors.foregroundMuted, fontSize: 13 }}>
            {data?.online ? "当前筛选条件下没有工单。" : "AgentBoard 服务离线，启动后将自动刷新。"}
          </Text>
        </View>
      ) : (
        <View style={{ gap: 10 }}>
          {filteredTasks.map((task) => {
            const canStartNow =
              task.status === "Queued" &&
              (data?.activeSlotCount ?? 0) < (data?.maxConcurrency ?? 0) &&
              task.dependencyIds.every((depId) => {
                const dep = taskById.get(depId);
                return !dep || dep.status === "Done" || dep.status === "Cancelled";
              });
            return (
              <TaskCard
                key={task.id}
                task={task}
                canStartNow={canStartNow}
                theme={theme}
                busy={actionMutation.isPending}
                onAction={(action) => actionMutation.mutate({ action, taskId: task.id })}
              />
            );
          })}
        </View>
      )}
    </ScrollView>
  );
}

function SmallButton({
  label,
  disabled,
  theme,
  onPress,
}: {
  label: string;
  disabled?: boolean;
  theme: PluginScreenProps["theme"];
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={{
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 6,
        backgroundColor: theme.colors.surface1,
        borderWidth: 1,
        borderColor: theme.colors.border,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <Text style={{ color: theme.colors.foreground, fontSize: 12 }}>{label}</Text>
    </Pressable>
  );
}

function StatCard({
  label,
  value,
  theme,
}: {
  label: string;
  value: string;
  theme: PluginScreenProps["theme"];
}) {
  return (
    <View
      style={{
        minWidth: 130,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: theme.colors.surface1,
        borderWidth: 1,
        borderColor: theme.colors.border,
        gap: 2,
      }}
    >
      <Text style={{ color: theme.colors.foregroundMuted, fontSize: 11 }}>{label}</Text>
      <Text style={{ color: theme.colors.foreground, fontSize: 14, fontWeight: "600" }}>{value}</Text>
    </View>
  );
}

function StepperCard({
  label,
  valueText,
  canDecrement,
  canIncrement,
  busy,
  theme,
  onDecrement,
  onIncrement,
}: {
  label: string;
  valueText: string;
  canDecrement: boolean;
  canIncrement: boolean;
  busy: boolean;
  theme: PluginScreenProps["theme"];
  onDecrement: () => void;
  onIncrement: () => void;
}) {
  const colors = theme.colors;
  return (
    <View
      style={{
        minWidth: 155,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: colors.surface1,
        borderWidth: 1,
        borderColor: colors.border,
        gap: 4,
      }}
    >
      <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>{label}</Text>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <Pressable
          accessibilityRole="button"
          disabled={busy || !canDecrement}
          onPress={onDecrement}
          style={{
            width: 26,
            height: 24,
            borderRadius: 6,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: colors.surface0,
            borderWidth: 1,
            borderColor: colors.border,
            opacity: busy || !canDecrement ? 0.4 : 1,
          }}
        >
          <Text style={{ color: colors.foreground, fontSize: 14, fontWeight: "700" }}>-</Text>
        </Pressable>

        <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "600" }}>{valueText}</Text>

        <Pressable
          accessibilityRole="button"
          disabled={busy || !canIncrement}
          onPress={onIncrement}
          style={{
            width: 26,
            height: 24,
            borderRadius: 6,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: colors.surface0,
            borderWidth: 1,
            borderColor: colors.border,
            opacity: busy || !canIncrement ? 0.4 : 1,
          }}
        >
          <Text style={{ color: colors.foreground, fontSize: 14, fontWeight: "700" }}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

function TaskCard({
  task,
  canStartNow,
  theme,
  busy,
  onAction,
}: {
  task: BoardTask;
  canStartNow: boolean;
  theme: PluginScreenProps["theme"];
  busy: boolean;
  onAction: (action: "publish" | "approve-plan" | "retry" | "start-now" | "cancel" | "archive") => void;
}) {
  const colors = theme.colors;
  const statusLabel = STATUS_LABELS[task.status] ?? task.status;

  return (
    <View
      style={{
        padding: 12,
        borderRadius: 8,
        backgroundColor: colors.surface1,
        borderWidth: 1,
        borderColor: colors.border,
        gap: 6,
      }}
    >
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
        <Text style={{ color: colors.foreground, fontSize: 14, fontWeight: "600", flex: 1 }}>
          #{task.id} {task.title}
        </Text>
        <View
          style={{
            paddingHorizontal: 8,
            paddingVertical: 2,
            borderRadius: 999,
            backgroundColor: colors.surface0,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <Text style={{ color: colors.foreground, fontSize: 11 }}>{statusLabel}</Text>
        </View>
      </View>

      <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>
        环境：{task.adapterName} / {task.model} · 模式：{task.executionMode} · 优先级：{task.priority}
        {task.parentTaskId ? ` · 父单 #${task.parentTaskId}` : ""}
      </Text>

      {task.sessionId ? (
        <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>会话：{task.sessionId}</Text>
      ) : null}

      {task.lastError ? (
        <Text style={{ color: colors.foreground, fontSize: 12 }} numberOfLines={3}>
          错误：{task.lastError}
        </Text>
      ) : null}

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 2 }}>
        {canStartNow ? (
          <ActionButton label="▶ 立即执行" disabled={busy} theme={theme} onPress={() => onAction("start-now")} />
        ) : null}
        {task.status === "Draft" ? (
          <ActionButton label="发布" disabled={busy} theme={theme} onPress={() => onAction("publish")} />
        ) : null}
        {task.status === "PlanReady" ? (
          <ActionButton label="批准开工" disabled={busy} theme={theme} onPress={() => onAction("approve-plan")} />
        ) : null}
        {task.status === "Failed" ? (
          <ActionButton label="重试" disabled={busy} theme={theme} onPress={() => onAction("retry")} />
        ) : null}
        {task.status === "Planning" ||
        task.status === "Running" ||
        task.status === "Waiting" ||
        task.status === "Queued" ? (
          <ActionButton label="取消" disabled={busy} theme={theme} onPress={() => onAction("cancel")} />
        ) : null}
        {task.status === "Done" || task.status === "Cancelled" ? (
          <ActionButton label="归档" disabled={busy} theme={theme} onPress={() => onAction("archive")} />
        ) : null}
      </View>
    </View>
  );
}

function ActionButton({
  label,
  disabled,
  theme,
  onPress,
}: {
  label: string;
  disabled: boolean;
  theme: PluginScreenProps["theme"];
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={{
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
        backgroundColor: theme.colors.surface0,
        borderWidth: 1,
        borderColor: theme.colors.border,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <Text style={{ color: theme.colors.foreground, fontSize: 12 }}>{label}</Text>
    </Pressable>
  );
}
