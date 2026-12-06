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

type FilterKey = "all" | "running" | "review" | "blocked" | "merging" | "done" | "failed";

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: "all", label: "全部" },
  { key: "running", label: "执行中" },
  { key: "review", label: "待审方案" },
  { key: "blocked", label: "阻塞" },
  { key: "merging", label: "合并中" },
  { key: "done", label: "已完成" },
  { key: "failed", label: "失败" },
];

const STATUS_LABELS: Record<string, string> = {
  Draft: "草稿",
  Ready: "待派发",
  Blocked: "阻塞",
  Planning: "规划中",
  PlanReview: "待审方案",
  Implementing: "开发中",
  Merging: "合并中",
  MergeConflict: "合并冲突",
  Completed: "已完成",
  Failed: "失败",
  Cancelled: "已取消",
};

function matchesFilter(task: BoardTask, filter: FilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "running") {
    return task.status === "Planning" || task.status === "Implementing" || task.status === "Ready";
  }
  if (filter === "review") return task.status === "PlanReview";
  if (filter === "blocked") return task.status === "Blocked";
  if (filter === "merging") return task.status === "Merging" || task.status === "MergeConflict";
  if (filter === "done") return task.status === "Completed";
  if (filter === "failed") return task.status === "Failed" || task.status === "Cancelled";
  return true;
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
  const filteredTasks = useMemo(() => {
    const list = data?.tasks ?? [];
    return list.filter((t) => matchesFilter(t, filter));
  }, [data?.tasks, filter]);

  const colors = theme.colors;
  const pad = layout.compact ? 12 : 20;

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
              ? `默认运行环境：${data.defaultAdapter} / ${data.defaultModel} · 槽位 ${data.activeSlotCount}/${data.maxConcurrency}`
              : data?.error ?? "正在连接本地 AgentBoard 服务..."}
          </Text>
        </View>

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          <Pressable
            accessibilityRole="button"
            onPress={() => void boardQuery.refetch()}
            style={{
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderRadius: 6,
              backgroundColor: colors.surface1,
              borderWidth: 1,
              borderColor: colors.border,
            }}
          >
            <Text style={{ color: colors.foreground, fontSize: 12 }}>刷新</Text>
          </Pressable>

          {data?.online ? (
            <Pressable
              accessibilityRole="button"
              onPress={() =>
                actionMutation.mutate({
                  action: "toggle-dispatch",
                  dispatchPaused: !data.dispatchPaused,
                })
              }
              style={{
                paddingHorizontal: 10,
                paddingVertical: 6,
                borderRadius: 6,
                backgroundColor: colors.surface1,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <Text style={{ color: colors.foreground, fontSize: 12 }}>
                {data.dispatchPaused ? "恢复派发" : "暂停派发"}
              </Text>
            </Pressable>
          ) : null}

          <Pressable
            accessibilityRole="button"
            onPress={() => void openExternal(data?.serverUrl ?? "http://127.0.0.1:18490")}
            style={{
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderRadius: 6,
              backgroundColor: colors.surface1,
              borderWidth: 1,
              borderColor: colors.border,
            }}
          >
            <Text style={{ color: colors.foreground, fontSize: 12 }}>浏览器打开完整看板</Text>
          </Pressable>
        </View>
      </View>

      {data?.online ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          <StatCard label="活跃工单" value={String(data.activeTotalTaskCount)} theme={theme} />
          <StatCard label="并发槽位" value={`${data.activeSlotCount} / ${data.maxConcurrency}`} theme={theme} />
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
              data.activeTestTaskId
                ? `#${data.activeTestTaskId}（排队 ${data.testQueuedCount}）`
                : `空闲（排队 ${data.testQueuedCount}）`
            }
            theme={theme}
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
                {item.label}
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
        {task.status === "PlanReview" ? (
          <ActionButton label="批准开工" disabled={busy} theme={theme} onPress={() => onAction("approve-plan")} />
        ) : null}
        {task.status === "Failed" || task.status === "MergeConflict" ? (
          <ActionButton label="重试" disabled={busy} theme={theme} onPress={() => onAction("retry")} />
        ) : null}
        {task.status === "Planning" || task.status === "Implementing" || task.status === "Ready" ? (
          <ActionButton label="取消" disabled={busy} theme={theme} onPress={() => onAction("cancel")} />
        ) : null}
        {task.status === "Completed" || task.status === "Cancelled" ? (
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
