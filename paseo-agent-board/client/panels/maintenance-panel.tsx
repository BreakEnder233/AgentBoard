import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { type BoardSnapshotOutput, queryBoardDataRpc, runBoardActionRpc } from "../../shared/board";
import { BoardButton, ChipButton, PanelContainer, getInputStyle } from "../ui-primitives";
import { SoftwareUpdateCard } from "./software-update-panel";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

/* ===================== 6. 模型与工作树维护面板 ===================== */
export function MaintenancePanel({
  snapshot,
  theme,
  busy,
  onAction,
  onClose,
}: {
  snapshot: BoardSnapshotOutput;
  theme: PluginScreenProps["theme"];
  busy: boolean;
  onAction: (payload: ActionPayload) => void;
  onClose: () => void;
}) {
  const colors = theme.colors;
  const inputStyle = getInputStyle(theme);
  const runQuery = useRpc(queryBoardDataRpc);

  const [selectedAdapter, setSelectedAdapter] = useState(snapshot.defaultAdapter || "paseo");
  const [modelId, setModelId] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [deleteBranches, setDeleteBranches] = useState(false);

  const worktreesQuery = useQuery({
    queryKey: ["agentboard", "worktrees"],
    queryFn: () => runQuery({ kind: "worktrees" }),
  });

  const models = snapshot.modelsByAdapter[selectedAdapter] ?? [];
  const worktrees = worktreesQuery.data?.worktrees ?? [];

  return (
    <PanelContainer title="模型表与工作树维护" theme={theme} onClose={onClose}>
      {/* 模型表 */}
      <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
        <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>模型表配置</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          {snapshot.adapters.map((a) => (
            <ChipButton key={a.name} label={a.name} active={selectedAdapter === a.name} theme={theme} onPress={() => setSelectedAdapter(a.name)} />
          ))}
        </View>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          {models.map((m) => (
            <View
              key={m.modelId}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 6,
                backgroundColor: colors.surface1,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <Text style={{ color: colors.foreground, fontSize: 11 }}>{m.displayName || m.modelId}</Text>
              {m.isCustom ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => onAction({ action: "delete-model", adapterName: selectedAdapter, modelId: m.modelId })}
                >
                  <Text style={{ color: "#ef4444", fontSize: 11 }}>✕</Text>
                </Pressable>
              ) : null}
            </View>
          ))}
        </View>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          <TextInput value={modelId} onChangeText={setModelId} placeholder="模型 ID *" placeholderTextColor={colors.foregroundMuted} style={{ ...inputStyle, flex: 1, minWidth: 120 }} />
          <TextInput value={displayName} onChangeText={setDisplayName} placeholder="展示名（可选）" placeholderTextColor={colors.foregroundMuted} style={{ ...inputStyle, flex: 1, minWidth: 120 }} />
          <BoardButton
            label="+ 保存模型"
            variant="primary"
            size="xs"
            disabled={busy || !modelId.trim()}
            theme={theme}
            onPress={() => {
              onAction({ action: "save-model", adapterName: selectedAdapter, modelId: modelId.trim(), displayName: displayName.trim() });
              setModelId("");
              setDisplayName("");
            }}
          />
        </View>
      </View>

      {/* 残留工作树 */}
      <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
          <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
            残留工作树巡检 ({worktrees.length})
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            <ChipButton
              label={deleteBranches ? "☑ 同步删分支" : "☐ 保留分支"}
              active={deleteBranches}
              theme={theme}
              onPress={() => setDeleteBranches((v) => !v)}
            />
            <BoardButton label="重新扫描" size="xs" theme={theme} onPress={() => void worktreesQuery.refetch()} />
            {worktrees.length > 0 ? (
              <BoardButton
                label="一键清理全部"
                variant="danger"
                size="xs"
                disabled={busy}
                theme={theme}
                onPress={() =>
                  onAction({
                    action: "cleanup-worktrees",
                    worktreePaths: worktrees.map((w) => w.worktreePath),
                    deleteBranches,
                  })
                }
              />
            ) : null}
          </View>
        </View>
        {worktrees.length === 0 ? (
          <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>未发现残留工作树。</Text>
        ) : (
          worktrees.map((w) => (
            <View key={w.worktreePath} style={{ padding: 6, borderRadius: 6, backgroundColor: colors.surface1, gap: 2 }}>
              <Text style={{ color: colors.foreground, fontSize: 11 }}>{w.worktreePath}</Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                {w.branchName ? `分支: ${w.branchName} · ` : ""}
                {w.reason}
              </Text>
            </View>
          ))
        )}
      </View>
      {/* 软件更新卡片 */}
      <SoftwareUpdateCard theme={theme} />
    </PanelContainer>
  );
}
