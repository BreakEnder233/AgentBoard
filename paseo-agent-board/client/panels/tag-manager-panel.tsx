import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import {
  type BoardSnapshotOutput,
  type BoardTag,
  queryBoardDataRpc,
  runBoardActionRpc,
} from "../../shared/board";
import {
  BoardButton,
  ChipButton,
  PanelContainer,
  TagChip,
  buildFlatTagTree,
  getInputStyle,
} from "../ui-primitives";
import { formatShortWorkflowRef, resolveWorkflowInputs } from "../workflow-helpers";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

/* ===================== 4. 标签管理面板 ===================== */
export function TagManagerPanel({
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
  const flatTags = buildFlatTagTree(snapshot.tags);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [color, setColor] = useState("#6366f1");
  const [description, setDescription] = useState("");
  const [defaultModel, setDefaultModel] = useState("");
  const [defaultWorkflowId, setDefaultWorkflowId] = useState("");
  const [workflowInputValues, setWorkflowInputValues] = useState<Record<string, string>>({});

  const workflowsQuery = useQuery({
    queryKey: ["agentboard", "workflows"],
    queryFn: () => runQuery({ kind: "workflows", workflowKind: "workflow" }),
  });
  const workflowList = workflowsQuery.data?.workflows ?? [];

  const workflowItemQuery = useQuery({
    queryKey: ["agentboard", "workflowItem", defaultWorkflowId],
    queryFn: () => runQuery({ kind: "workflow-item", workflowId: defaultWorkflowId }),
    enabled: defaultWorkflowId.trim().length > 0,
  });
  const workflowInputSpecs = resolveWorkflowInputs(workflowItemQuery.data?.workflowItem);

  const startEdit = (tag: BoardTag) => {
    setEditingId(tag.id);
    setName(tag.name);
    setColor(tag.color || "#6366f1");
    setDescription(tag.description);
    setDefaultModel(tag.defaultModel ?? "");
    setDefaultWorkflowId(tag.defaultWorkflowId ?? "");
    setWorkflowInputValues(tag.defaultWorkflowInputs ? { ...tag.defaultWorkflowInputs } : {});
  };

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setColor("#6366f1");
    setDescription("");
    setDefaultModel("");
    setDefaultWorkflowId("");
    setWorkflowInputValues({});
  };

  const saveTag = () => {
    if (!name.trim()) return;
    const trimmedWf = defaultWorkflowId.trim();
    const mergedInputs: Record<string, string> = {};
    if (trimmedWf) {
      for (const spec of workflowInputSpecs) {
        const val = workflowInputValues[spec.name] ?? spec.defaultValue ?? "";
        if (val !== "") mergedInputs[spec.name] = val;
      }
      for (const [k, v] of Object.entries(workflowInputValues)) {
        if (v !== "") mergedInputs[k] = v;
      }
    }
    const hasInputs = Object.keys(mergedInputs).length > 0;
    const tagPayload: Record<string, unknown> = {
      name: name.trim(),
      color: color.trim() || "#6366f1",
      description: description.trim(),
      defaultModel: defaultModel.trim() || null,
      defaultWorkflowId: trimmedWf || null,
      ...(trimmedWf && hasInputs ? { defaultWorkflowInputs: mergedInputs } : {}),
      ...(editingId !== null && !trimmedWf ? { clearDefaultWorkflowId: true } : {}),
      ...(editingId !== null && (!trimmedWf || !hasInputs) ? { clearDefaultWorkflowInputs: true } : {}),
    };
    if (editingId) {
      onAction({ action: "update-tag", tagId: editingId, tag: tagPayload });
    } else {
      onAction({ action: "create-tag", tag: tagPayload });
    }
    resetForm();
  };

  const PRESET_COLORS = ["#6366f1", "#3b82f6", "#22c55e", "#f59e0b", "#ef4444", "#a855f7", "#06b6d4", "#ec4899"];

  return (
    <PanelContainer
      title="树形标签管理"
      subtitle={`共 ${snapshot.tags.length} 个标签`}
      theme={theme}
      onClose={onClose}
      headerRight={
        <BoardButton
          label="导入默认标签"
          size="xs"
          disabled={busy}
          theme={theme}
          onPress={() => onAction({ action: "seed-default-tags" })}
        />
      }
    >
      <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
        <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
          {editingId ? `编辑标签 #${editingId}` : "新建标签"}
        </Text>
        <TextInput value={name} onChangeText={setName} placeholder="标签名称（如：协调 / 程序 / QA）*" placeholderTextColor={colors.foregroundMuted} style={inputStyle} />
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
          {PRESET_COLORS.map((c) => (
            <Pressable
              key={c}
              accessibilityRole="button"
              onPress={() => setColor(c)}
              style={{
                width: 22,
                height: 22,
                borderRadius: 999,
                backgroundColor: c,
                borderWidth: color === c ? 2 : 0,
                borderColor: colors.foreground,
              }}
            />
          ))}
        </View>
        <TextInput value={description} onChangeText={setDescription} placeholder="职责说明（可选）" placeholderTextColor={colors.foregroundMuted} style={inputStyle} />
        <TextInput value={defaultModel} onChangeText={setDefaultModel} placeholder="默认模型 ID（可选）" placeholderTextColor={colors.foregroundMuted} style={inputStyle} />
        <View style={{ gap: 6 }}>
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>默认工作流模板（可选，未显式指定模式建单时继承 Workflow）</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            <ChipButton
              label="不指定"
              active={!defaultWorkflowId.trim()}
              theme={theme}
              onPress={() => {
                setDefaultWorkflowId("");
                setWorkflowInputValues({});
              }}
            />
            {workflowList.map((wf) => (
              <ChipButton
                key={wf.canonicalRef}
                label={`${wf.name || wf.bareId} (${wf.canonicalRef})`}
                active={defaultWorkflowId === wf.canonicalRef}
                theme={theme}
                onPress={() => {
                  setDefaultWorkflowId(wf.canonicalRef);
                  setWorkflowInputValues({});
                }}
              />
            ))}
          </View>
          <TextInput
            value={defaultWorkflowId}
            onChangeText={(next) => {
              setDefaultWorkflowId(next);
              setWorkflowInputValues({});
            }}
            placeholder="默认工作流引用，如 builtin:plan-review-implement"
            placeholderTextColor={colors.foregroundMuted}
            style={inputStyle}
          />
          {defaultWorkflowId.trim() ? (
            workflowInputSpecs.length > 0 ? (
              <View style={{ gap: 6, padding: 8, borderRadius: 6, backgroundColor: colors.surface1, borderWidth: 1, borderColor: colors.border }}>
                <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>工作流声明参数 (inputs)</Text>
                {workflowInputSpecs.map((spec) => (
                  <View key={spec.name} style={{ gap: 3 }}>
                    <Text style={{ color: colors.foreground, fontSize: 11 }}>
                      {spec.name}
                      {spec.required ? " *" : ""} ({spec.type || "string"})
                      {spec.description ? ` · ${spec.description}` : ""}
                    </Text>
                    <TextInput
                      value={workflowInputValues[spec.name] ?? spec.defaultValue ?? ""}
                      onChangeText={(val) => setWorkflowInputValues((prev) => ({ ...prev, [spec.name]: val }))}
                      placeholder={spec.defaultValue ?? `输入 ${spec.name}`}
                      placeholderTextColor={colors.foregroundMuted}
                      style={inputStyle}
                    />
                  </View>
                ))}
              </View>
            ) : (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>该工作流未声明额外 inputs 参数。</Text>
            )
          ) : null}
        </View>
        <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 6 }}>
          {editingId ? <BoardButton label="取消编辑" size="xs" theme={theme} onPress={resetForm} /> : null}
          <BoardButton label={editingId ? "保存修改" : "创建标签"} variant="primary" size="xs" disabled={busy} theme={theme} onPress={saveTag} />
        </View>
      </View>

      <View style={{ gap: 6 }}>
        {flatTags.map(({ tag, depth }) => (
          <View
            key={tag.id}
            style={{
              padding: 8,
              marginLeft: depth * 14,
              borderRadius: 6,
              backgroundColor: colors.surface0,
              borderWidth: 1,
              borderColor: colors.border,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 8,
            }}
          >
            <View style={{ flex: 1, flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 6 }}>
              <TagChip tag={tag} />
              {tag.defaultModel ? (
                <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>模型: {tag.defaultModel}</Text>
              ) : null}
              {tag.defaultWorkflowId ? (
                <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#6366f122" }}>
                  <Text style={{ color: "#6366f1", fontSize: 10, fontWeight: "600" }}>
                    WF:{formatShortWorkflowRef(tag.defaultWorkflowId)}
                  </Text>
                </View>
              ) : null}
              {tag.description ? (
                <Text style={{ color: colors.foregroundMuted, fontSize: 11 }} numberOfLines={1}>
                  {tag.description}
                </Text>
              ) : null}
            </View>
            <View style={{ flexDirection: "row", gap: 6 }}>
              <BoardButton label="编辑" size="xs" theme={theme} onPress={() => startEdit(tag)} />
              <BoardButton
                label="删除"
                variant="danger"
                size="xs"
                disabled={busy}
                theme={theme}
                onPress={() => onAction({ action: "delete-tag", tagId: tag.id, deletePolicy: "PromoteChildren" })}
              />
            </View>
          </View>
        ))}
      </View>
    </PanelContainer>
  );
}
