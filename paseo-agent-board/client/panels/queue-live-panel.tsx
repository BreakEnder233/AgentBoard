import type { PluginScreenProps } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { Pressable, Text, View } from "react-native";
import { type BoardSnapshotOutput, runBoardActionRpc } from "../../shared/board";
import { BoardButton, PanelContainer } from "../ui-primitives";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

/* ===================== 2. 合并与测试队列实况面板 ===================== */
export function QueueLivePanel({
  snapshot,
  theme,
  busy,
  onAction,
  onSelectTask,
  onClose,
}: {
  snapshot: BoardSnapshotOutput;
  theme: PluginScreenProps["theme"];
  busy: boolean;
  onAction: (payload: ActionPayload) => void;
  onSelectTask: (taskId: number) => void;
  onClose: () => void;
}) {
  const colors = theme.colors;
  const mq = snapshot.mergeQueue;
  const tq = snapshot.testQueue;

  return (
    <PanelContainer
      title="合并与测试队列实况"
      subtitle={snapshot.queuesPaused ? "队列已暂停" : "队列运行中"}
      theme={theme}
      onClose={onClose}
      headerRight={
        <BoardButton
          label={snapshot.queuesPaused ? "恢复队列" : "暂停队列"}
          variant={snapshot.queuesPaused ? "primary" : "default"}
          size="xs"
          disabled={busy}
          theme={theme}
          onPress={() => onAction({ action: "update-runtime", queuesPaused: !snapshot.queuesPaused })}
        />
      }
    >
      {/* 合并队列 */}
      <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 6 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
            合并交付队列（排队 {mq?.queued.length ?? 0}）
          </Text>
          {snapshot.mergeLockTaskId ? (
            <BoardButton
              label={`🔓 解除合并锁 (#${snapshot.mergeLockTaskId})`}
              variant="warn"
              size="xs"
              disabled={busy}
              theme={theme}
              onPress={() => onAction({ action: "update-runtime", clearMergeLock: true })}
            />
          ) : null}
        </View>
        {mq?.active ? (
          <Pressable accessibilityRole="button" onPress={() => onSelectTask(mq.active!.taskId)}>
            <Text style={{ color: "#06b6d4", fontSize: 12, fontWeight: "600" }}>
              ▶ 正在合入 #{mq.active.taskId} {mq.active.taskTitle} · {mq.active.stageLabel} ({mq.active.stageIndex}/{mq.active.totalStages})
            </Text>
          </Pressable>
        ) : (
          <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>当前无进行中的合入任务。</Text>
        )}
        {(mq?.queued ?? []).map((entry) => (
          <Pressable
            key={entry.taskId}
            accessibilityRole="button"
            onPress={() => onSelectTask(entry.taskId)}
            style={{ paddingVertical: 3 }}
          >
            <Text style={{ color: colors.foreground, fontSize: 12 }}>
              #{entry.queuePosition} · 工单 #{entry.taskId} {entry.taskTitle}
              {entry.blockedByMergeLock ? "（等待合并锁）" : ""}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* 测试队列 */}
      <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 6 }}>
        <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
          托管测试队列（运行 {tq?.activeCount ?? 0}/{tq?.maxConcurrentTestRuns ?? 1} · 排队 {tq?.queuedCount ?? 0}）
        </Text>
        {(tq?.running ?? []).length === 0 ? (
          <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>当前无运行中的测试。</Text>
        ) : (
          (tq?.running ?? []).map((run) => (
            <Pressable key={run.runId} accessibilityRole="button" onPress={() => onSelectTask(run.taskId)}>
              <Text style={{ color: "#3b82f6", fontSize: 12 }}>
                ▶ #{run.taskId} {run.taskTitle} · {run.verifyPreset} ({run.completedStepCount}/{run.totalStepCount})
              </Text>
            </Pressable>
          ))
        )}
        {(tq?.queued ?? []).map((run) => (
          <Pressable key={run.runId} accessibilityRole="button" onPress={() => onSelectTask(run.taskId)}>
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              排队 #{run.queuePosition} · 工单 #{run.taskId} {run.taskTitle}
            </Text>
          </Pressable>
        ))}
        {(tq?.recentCompleted ?? []).length > 0 ? (
          <View style={{ gap: 2, paddingTop: 4, borderTopWidth: 1, borderTopColor: colors.border }}>
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>最近完成：</Text>
            {(tq?.recentCompleted ?? []).slice(0, 5).map((run) => (
              <Text key={run.runId} style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                {run.status === "Succeeded" ? "✓" : "✕"} #{run.taskId} {run.taskTitle} ({run.verifyPreset})
              </Text>
            ))}
          </View>
        ) : null}
      </View>
    </PanelContainer>
  );
}
