import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import {
  type BoardTask,
  getBoardSnapshotRpc,
  runBoardActionRpc,
} from "../shared/board";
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
  const [feedback, setFeedback] = useState<string | null>(null);

  const boardQuery = useQuery({
    queryKey: ["agentboard", "snapshot"],
    queryFn: () => fetchSnapshot({}),
    refetchInterval: 5000,
  });

  const actionMutation = useMutation({
    mutationFn: executeAction,
    onSuccess: (res) => {
      setFeedback(res.message);
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "snapshot"] });
    },
    onError: (err) => {
      setFeedback(err instanceof Error ? err.message : "执行失败");
    },
  });

  const data = boardQuery.data;
  const allTasks = data?.tasks ?? [];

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
              ? `默认环境：${data.defaultAdapter} / ${data.defaultModel} · 槽位 ${data.activeSlotCount}/${data.maxConcurrency}`
              : data?.error ?? "正在连接本地 AgentBoard 服务..."}
          </Text>
        </View>

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          <SmallButton label="刷新" theme={theme} onPress={() => void boardQuery.refetch()} />

          {data?.online ? (
            <>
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
            </>
          ) : null}

          <SmallButton
            label="浏览器打开完整看板"
            theme={theme}
            onPress={() => void openExternal(data?.serverUrl ?? "http://127.0.0.1:18490")}
          />
        </View>
      </View>

      {data?.online ? (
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

      {feedback ? (
        <View
          style={{
            padding: 10,
            borderRadius: 8,
            backgroundColor: colors.surface1,
            borderWidth: 1,
            borderColor: colors.border,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text style={{ color: colors.foreground, fontSize: 12, flex: 1 }}>{feedback}</Text>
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
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              theme={theme}
              busy={actionMutation.isPending}
              onAction={(action) => actionMutation.mutate({ action, taskId: task.id })}
            />
          ))}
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
  theme,
  busy,
  onAction,
}: {
  task: BoardTask;
  theme: PluginScreenProps["theme"];
  busy: boolean;
  onAction: (action: "publish" | "approve-plan" | "retry" | "cancel" | "archive") => void;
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
