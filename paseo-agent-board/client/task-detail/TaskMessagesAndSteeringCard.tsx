import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import {
  type BoardTask,
  type TaskMessage,
  queryBoardDataRpc,
  type runBoardActionRpc,
} from "../../shared/board";
import {
  BoardButton,
  ChipButton,
  MESSAGE_KIND_LABELS,
  formatShortTime,
  getInputStyle,
} from "../ui-primitives";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

export function TaskMessagesAndSteeringCard({
  task,
  messages,
  unreadMessageCount,
  isTerminal,
  compact,
  busy,
  theme,
  onAction,
  onInvalidate,
}: {
  task: BoardTask;
  messages: TaskMessage[];
  unreadMessageCount: number;
  isTerminal: boolean;
  compact: boolean;
  busy: boolean;
  theme: PluginScreenProps["theme"];
  onAction: (
    payload: ActionPayload,
    onDone?: (res?: { ok: boolean; errorCode?: string | null; divergedFiles?: string[]; message?: string }) => void,
  ) => void;
  onInvalidate: () => void;
}) {
  const colors = theme.colors;
  const inputStyle = getInputStyle(theme);
  const runQuery = useRpc(queryBoardDataRpc);

  const [msgKind, setMsgKind] = useState<"Instruction" | "Question" | "Reply" | "Notice">("Instruction");
  const [msgContent, setMsgContent] = useState("");
  const [steerContent, setSteerContent] = useState("");
  const [steerLive, setSteerLive] = useState(false);

  const steeringQuery = useQuery({
    queryKey: ["agentboard", "steering", task.id],
    queryFn: () => runQuery({ kind: "steering", taskId: task.id }),
    refetchInterval: !isTerminal ? 5000 : false,
  });

  const handleSendMessage = () => {
    const text = msgContent.trim();
    if (!text) return;
    onAction(
      {
        action: "send-message",
        taskId: task.id,
        messageKind: msgKind,
        messageContent: text,
      },
      () => {
        setMsgContent("");
        onInvalidate();
      },
    );
  };

  const steeringData = steeringQuery.data?.steering ?? null;
  const steeringNotes = steeringData?.notes ?? [];
  const pendingSteeringCount = steeringData?.pendingCount ?? steeringNotes.filter((n) => !n.consumedAtUtc).length;
  const showSteeringCard = !isTerminal || steeringNotes.length > 0;

  return (
    <>
      {/* 运行中补充指令（下一步生效） */}
      {showSteeringCard ? (
        <View
          style={{
            padding: 10,
            borderRadius: 8,
            backgroundColor: colors.surface0,
            borderWidth: 1,
            borderColor: pendingSteeringCount > 0 ? "#f59e0b" : colors.border,
            gap: 8,
          }}
        >
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
            <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
              补充指令（下一步生效{pendingSteeringCount > 0 ? ` · 待消费 ${pendingSteeringCount}` : ` · 共 ${steeringNotes.length}`}）
            </Text>
            {steeringData?.adapterName ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                {steeringData.adapterName} · {steeringData.supportsLiveSteering ? "支持即时追发" : "仅步骤边界安全排队"}
              </Text>
            ) : null}
          </View>
          {steeringData?.supportsLiveSteering === false && steeringData.steeringDegradationReason ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              ℹ {steeringData.steeringDegradationReason}
            </Text>
          ) : null}
          {steeringNotes.length > 0 ? (
            <View style={{ gap: 6 }}>
              {steeringNotes.slice(-8).map((n) => {
                const statusLabel = n.consumedAtUtc
                  ? n.deliveryChannel === "live_delivered"
                    ? "✓ 已即时投递"
                    : `✓ 已消费${n.consumedByStepExecutionId ? ` (${n.consumedByStepExecutionId})` : ""}`
                  : n.deliveryChannel === "degraded_to_step_boundary"
                    ? "⏳ 已降级排队（下一步生效）"
                    : "⏳ 已排队（下一步生效）";
                return (
                  <View
                    key={n.id}
                    style={{
                      padding: 8,
                      borderRadius: 6,
                      backgroundColor: colors.surface1,
                      borderWidth: 1,
                      borderColor: n.consumedAtUtc ? colors.border : "#f59e0b",
                      gap: 3,
                    }}
                  >
                    <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                      #{n.id} · {n.author} · r{n.baseRevision} · {statusLabel} · {formatShortTime(n.createdAtUtc)}
                    </Text>
                    <Text style={{ color: colors.foreground, fontSize: 12 }}>{n.content}</Text>
                  </View>
                );
              })}
            </View>
          ) : (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>暂无运行中补充指令。</Text>
          )}
          {!isTerminal ? (
            <View style={{ gap: 6 }}>
              <View style={{ flexDirection: compact ? "column" : "row", gap: 6 }}>
                <TextInput
                  value={steerContent}
                  onChangeText={setSteerContent}
                  placeholder="追加运行中补充/纠偏指令（默认下一步骤边界生效，不破坏 Prefix Cache）..."
                  placeholderTextColor={colors.foregroundMuted}
                  editable={!busy}
                  style={{ ...inputStyle, flex: 1 }}
                />
                <BoardButton
                  label="发送补充指令"
                  variant="primary"
                  disabled={busy || steerContent.trim().length === 0}
                  theme={theme}
                  onPress={() => {
                    const trimmed = steerContent.trim();
                    if (!trimmed) return;
                    onAction(
                      {
                        action: "steer-task",
                        taskId: task.id,
                        messageContent: trimmed,
                        steerLive,
                        steerDeliveryMode: steerLive ? "LiveIfSupported" : "NextStepBoundary",
                        steerAuthor: "human",
                        expectedRevision: task.revision,
                      },
                      (res) => {
                        if (res?.ok !== false) {
                          setSteerContent("");
                        }
                        onInvalidate();
                      },
                    );
                  }}
                />
              </View>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                <ChipButton
                  label="下一步骤边界注入（推荐）"
                  active={!steerLive}
                  theme={theme}
                  onPress={() => setSteerLive(false)}
                />
                <ChipButton
                  label="尝试即时追发（失败安全降级）"
                  active={steerLive}
                  theme={theme}
                  onPress={() => setSteerLive(true)}
                />
              </View>
            </View>
          ) : null}
        </View>
      ) : null}

      {/* 工单信箱 */}
      <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
            工单信箱 / 紧急协调消息 ({messages.length}
            {unreadMessageCount > 0 ? ` · 未读 ${unreadMessageCount}` : ""})
          </Text>
          {unreadMessageCount > 0 ? (
            <BoardButton
              label="全部标为已确认"
              size="xs"
              disabled={busy}
              theme={theme}
              onPress={() => onAction({ action: "ack-messages", taskId: task.id }, onInvalidate)}
            />
          ) : null}
        </View>

        {messages.length === 0 ? (
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>暂无信箱消息。</Text>
        ) : (
          <View style={{ gap: 6 }}>
            {messages.slice(-10).map((m) => (
              <View
                key={m.id}
                style={{
                  padding: 8,
                  borderRadius: 6,
                  backgroundColor: colors.surface1,
                  borderWidth: 1,
                  borderColor: colors.border,
                  gap: 3,
                }}
              >
                <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                  [{MESSAGE_KIND_LABELS[m.kind] ?? m.kind}] {m.senderRole} · {formatShortTime(m.createdAtUtc)}
                  {m.ackedAtUtc ? " · ✓已确认" : m.readAtUtc ? " · 已读" : " · 未读"}
                </Text>
                <Text style={{ color: colors.foreground, fontSize: 12 }}>{m.content}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={{ gap: 6 }}>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 5 }}>
            {(["Instruction", "Question", "Reply", "Notice"] as const).map((k) => (
              <ChipButton
                key={k}
                label={MESSAGE_KIND_LABELS[k]}
                active={msgKind === k}
                theme={theme}
                onPress={() => setMsgKind(k)}
              />
            ))}
          </View>
          <View style={{ flexDirection: compact ? "column" : "row", gap: 6 }}>
            <TextInput
              value={msgContent}
              onChangeText={setMsgContent}
              placeholder="输入协调消息或紧急指令..."
              placeholderTextColor={colors.foregroundMuted}
              editable={!busy}
              style={{ ...inputStyle, flex: 1 }}
            />
            <BoardButton
              label="发送"
              variant="primary"
              disabled={busy || msgContent.trim().length === 0}
              theme={theme}
              onPress={handleSendMessage}
            />
          </View>
        </View>
      </View>
    </>
  );
}
