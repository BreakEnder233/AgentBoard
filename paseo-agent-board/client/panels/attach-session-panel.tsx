import type { PluginScreenProps } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useState } from "react";
import { TextInput, View } from "react-native";
import { runBoardActionRpc } from "../../shared/board";
import { BoardButton, ChipButton, PanelContainer, getInputStyle } from "../ui-primitives";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

/* ===================== 8. 绑定现有会话面板 ===================== */
export function AttachSessionPanel({
  theme,
  busy,
  onAction,
  onClose,
}: {
  theme: PluginScreenProps["theme"];
  busy: boolean;
  onAction: (payload: ActionPayload, onDone?: () => void) => void;
  onClose: () => void;
}) {
  const colors = theme.colors;
  const inputStyle = getInputStyle(theme);
  const [sessionId, setSessionId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [autoComplete, setAutoComplete] = useState(true);

  return (
    <PanelContainer title="绑定现有会话为追踪工单" theme={theme} onClose={onClose}>
      <TextInput value={sessionId} onChangeText={setSessionId} placeholder="现有会话 ID *" placeholderTextColor={colors.foregroundMuted} style={inputStyle} />
      <TextInput value={title} onChangeText={setTitle} placeholder="工单标题（留空自动读取会话标题）" placeholderTextColor={colors.foregroundMuted} style={inputStyle} />
      <TextInput value={description} onChangeText={setDescription} multiline numberOfLines={2} placeholder="说明（可选）" placeholderTextColor={colors.foregroundMuted} style={inputStyle} />
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
        <ChipButton
          label={autoComplete ? "☑ 会话空闲且主干有推送时自动完成" : "☐ 手动标记完成"}
          active={autoComplete}
          theme={theme}
          onPress={() => setAutoComplete((v) => !v)}
        />
        <BoardButton
          label="绑定并追踪"
          variant="primary"
          disabled={busy || !sessionId.trim()}
          theme={theme}
          onPress={() =>
            onAction(
              {
                action: "attach-session",
                sessionId: sessionId.trim(),
                title: title.trim() || undefined,
                description: description.trim() || undefined,
                autoCompleteOnIdlePush: autoComplete,
              },
              onClose,
            )
          }
        />
      </View>
    </PanelContainer>
  );
}
