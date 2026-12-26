import type { PluginScreenProps } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useEffect, useState } from "react";
import { Text, TextInput, View } from "react-native";
import { type BoardSnapshotOutput, runBoardActionRpc } from "../../shared/board";
import { BoardButton, ChipButton, PanelContainer, getInputStyle } from "../ui-primitives";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

/* ===================== 7. 仓库管理与逐用户配置面板 ===================== */
export function RepoManagerPanel({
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
  const [newPath, setNewPath] = useState("");
  const [newName, setNewName] = useState("");
  const [newBranch, setNewBranch] = useState("main");
  const [updateFeedUrl, setUpdateFeedUrl] = useState(snapshot.userConfig?.updateFeedUrl ?? "");

  useEffect(() => {
    setUpdateFeedUrl(snapshot.userConfig?.updateFeedUrl ?? "");
  }, [snapshot.userConfig?.updateFeedUrl]);

  return (
    <PanelContainer
      title="仓库管理"
      subtitle={`已登记 ${snapshot.repositories.length} 个仓库`}
      theme={theme}
      onClose={onClose}
    >
      <View style={{ gap: 6 }}>
        {snapshot.repositories.map((repo) => (
          <View
            key={repo.id}
            style={{
              padding: 8,
              borderRadius: 6,
              backgroundColor: colors.surface0,
              borderWidth: 1,
              borderColor: repo.isActive ? colors.foreground : colors.border,
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 8,
            }}
          >
            <View style={{ flex: 1, minWidth: 180, gap: 2 }}>
              <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "600" }}>
                {repo.isActive ? "✓ " : ""}
                {repo.name} ({repo.baseBranch})
                {repo.vcsKind && repo.vcsKind !== "Git" && repo.vcsKind !== "Auto"
                  ? ` [${repo.vcsKind === "Svn" ? "SVN" : repo.vcsKind === "Directory" ? "目录" : repo.vcsKind}]`
                  : ""}
              </Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 10 }} numberOfLines={1}>
                {repo.path} · 活跃 {repo.activeTaskCount} / 运行 {repo.runningTaskCount}
              </Text>
            </View>
            <View style={{ flexDirection: "row", gap: 6, flexWrap: "wrap" }}>
              <ChipButton
                label={`父单审计: ${repo.requireParentAuditRound !== false ? "开" : "关"}`}
                active={repo.requireParentAuditRound !== false}
                disabled={busy}
                theme={theme}
                onPress={() =>
                  onAction({
                    action: "update-repo",
                    repoId: repo.id,
                    repoPayload: {
                      requireParentAuditRound: repo.requireParentAuditRound === false,
                    },
                  })
                }
              />
              {!repo.isActive ? (
                <BoardButton
                  label="切换"
                  variant="primary"
                  size="xs"
                  disabled={busy}
                  theme={theme}
                  onPress={() => onAction({ action: "switch-repo", repoId: repo.id })}
                />
              ) : null}
              <BoardButton
                label="移除"
                variant="danger"
                size="xs"
                disabled={busy}
                theme={theme}
                onPress={() => onAction({ action: "remove-repo", repoId: repo.id, force: false })}
              />
            </View>
          </View>
        ))}
      </View>

      <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 6 }}>
        <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>添加本地仓库</Text>
        <TextInput value={newPath} onChangeText={setNewPath} placeholder="本地路径，例如 D:\Workspace\MyRepo *" placeholderTextColor={colors.foregroundMuted} style={inputStyle} />
        <View style={{ flexDirection: "row", gap: 6 }}>
          <TextInput value={newName} onChangeText={setNewName} placeholder="展示名称（可选）" placeholderTextColor={colors.foregroundMuted} style={{ ...inputStyle, flex: 1 }} />
          <TextInput value={newBranch} onChangeText={setNewBranch} placeholder="主分支 (main)" placeholderTextColor={colors.foregroundMuted} style={{ ...inputStyle, width: 100 }} />
        </View>
        <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
          <BoardButton
            label="+ 添加并切换"
            variant="primary"
            size="xs"
            disabled={busy || !newPath.trim()}
            theme={theme}
            onPress={() => {
              onAction({
                action: "add-repo",
                repoPayload: {
                  path: newPath.trim(),
                  name: newName.trim() || undefined,
                  baseBranch: newBranch.trim() || "main",
                  activate: true,
                },
              });
              setNewPath("");
              setNewName("");
            }}
          />
        </View>
      </View>

      {/* 逐用户更新源配置 */}
      <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 6 }}>
        <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>逐用户配置 · 自定义更新源 URL</Text>
        <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
          可选（预编译包模式生效）；留空将恢复默认 GitHub Releases。
        </Text>
        <TextInput
          value={updateFeedUrl}
          onChangeText={setUpdateFeedUrl}
          placeholder="留空默认使用 GitHub Releases，可填自定义 manifest.json 或镜像前缀"
          placeholderTextColor={colors.foregroundMuted}
          style={inputStyle}
        />
        <Text style={{ color: colors.foregroundMuted, fontSize: 10 }} numberOfLines={2}>
          当前实际生效地址：{snapshot.userConfig?.effectiveUpdateFeedUrl || "默认 GitHub Releases"}
        </Text>
        <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 6 }}>
          {updateFeedUrl.trim().length > 0 ? (
            <BoardButton
              label="恢复默认"
              size="xs"
              disabled={busy}
              theme={theme}
              onPress={() => {
                setUpdateFeedUrl("");
                onAction({ action: "update-user-config", userConfig: { updateFeedUrl: "" } });
              }}
            />
          ) : null}
          <BoardButton
            label="保存更新源"
            variant="primary"
            size="xs"
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "update-user-config", userConfig: { updateFeedUrl: updateFeedUrl.trim() } })}
          />
        </View>
      </View>
    </PanelContainer>
  );
}
