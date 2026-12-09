import type { PluginScreenProps } from "@getpaseo/plugin/client";
import { useEffect, useMemo, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import type { BoardSnapshotOutput, BoardTask, CreateTaskInput } from "../shared/board";
import {
  BoardButton,
  ChipButton,
  buildFlatTagTree,
  getInputStyle,
} from "./ui-primitives";

function parseIdList(raw: string): number[] {
  return raw
    .split(/[\s,，、#]+/)
    .map((token) => Number(token.trim()))
    .filter((id) => Number.isInteger(id) && id > 0);
}

function parseOptionalId(raw: string): number | null {
  const cleaned = raw.trim().replace(/^#/, "");
  if (!cleaned) return null;
  const value = Number(cleaned);
  return Number.isInteger(value) && value > 0 ? value : null;
}

export function CreateTaskPanel({
  snapshot,
  editingTask,
  initialParentTaskId,
  theme,
  compact,
  busy,
  onSubmit,
  onCancel,
}: {
  snapshot: BoardSnapshotOutput;
  editingTask?: BoardTask | null;
  initialParentTaskId?: number | null;
  theme: PluginScreenProps["theme"];
  compact: boolean;
  busy: boolean;
  onSubmit: (input: CreateTaskInput, editingTaskId?: number) => void;
  onCancel: () => void;
}) {
  const colors = theme.colors;
  const isEditing = Boolean(editingTask);
  const adapterList = useMemo(() => {
    if (snapshot.adapters.length > 0) return snapshot.adapters;
    return [{
      name: snapshot.defaultAdapter || "paseo",
      displayName: snapshot.defaultAdapter || "paseo",
      isAvailable: true,
      statusSummary: "",
      supportsLiveProbe: false,
      supportsDynamicModelSync: false,
    }];
  }, [snapshot.adapters, snapshot.defaultAdapter]);

  const flatTags = useMemo(() => buildFlatTagTree(snapshot.tags), [snapshot.tags]);

  const [title, setTitle] = useState(editingTask?.title ?? "");
  const [description, setDescription] = useState(editingTask?.description ?? "");
  const [executionMode, setExecutionMode] = useState<"AutoImplement" | "PlanOnly">(
    editingTask?.executionMode === "PlanOnly" ? "PlanOnly" : "AutoImplement",
  );
  const [priorityText, setPriorityText] = useState(String(editingTask?.priority ?? 50));
  const [adapterName, setAdapterName] = useState(
    editingTask?.adapterName || snapshot.defaultAdapter || adapterList[0]?.name || "paseo",
  );
  const [model, setModel] = useState(editingTask?.model || snapshot.defaultModel || "pro");
  const [customModelMode, setCustomModelMode] = useState(false);
  const [verifyPreset, setVerifyPreset] = useState(editingTask?.verifyPreset ?? "");
  const [autoMerge, setAutoMerge] = useState(editingTask ? editingTask.autoMerge : snapshot.autoMergeByDefault);
  const [requireWalkthrough, setRequireWalkthrough] = useState(
    editingTask ? editingTask.requireWalkthrough : snapshot.requireWalkthroughByDefault,
  );
  const [publishImmediately, setPublishImmediately] = useState(true);
  const [selectedTagIds, setSelectedTagIds] = useState<number[]>(editingTask?.tagIds ?? []);
  const [parentTaskIdText, setParentTaskIdText] = useState(
    editingTask?.parentTaskId
      ? String(editingTask.parentTaskId)
      : initialParentTaskId
        ? String(initialParentTaskId)
        : "",
  );
  const [dependencyIdsText, setDependencyIdsText] = useState(
    editingTask?.dependencyIds?.length ? editingTask.dependencyIds.join(", ") : "",
  );
  const [advancedOpen, setAdvancedOpen] = useState(
    Boolean(editingTask?.parentTaskId || editingTask?.dependencyIds?.length || initialParentTaskId),
  );
  const [localError, setLocalError] = useState<string | null>(null);

  const modelOptions = useMemo(
    () => snapshot.modelsByAdapter[adapterName] ?? [],
    [snapshot.modelsByAdapter, adapterName],
  );

  useEffect(() => {
    if (customModelMode || modelOptions.length === 0) return;
    const matched = modelOptions.some((option) => option.modelId === model);
    if (!matched && !isEditing) {
      setModel(modelOptions[0].modelId);
    }
  }, [adapterName, modelOptions, model, customModelMode, isEditing]);

  const handleAdapterChange = (nextAdapter: string) => {
    setAdapterName(nextAdapter);
    const nextOptions = snapshot.modelsByAdapter[nextAdapter] ?? [];
    if (nextOptions.length > 0) {
      const hasDefault =
        nextAdapter === snapshot.defaultAdapter &&
        nextOptions.some((option) => option.modelId === snapshot.defaultModel);
      setCustomModelMode(false);
      setModel(hasDefault ? snapshot.defaultModel : nextOptions[0].modelId);
    }
  };

  const toggleTag = (tagId: number) => {
    setSelectedTagIds((prev) => {
      const exists = prev.includes(tagId);
      const next = exists ? prev.filter((id) => id !== tagId) : [...prev, tagId];
      if (!exists) {
        const tag = snapshot.tags.find((t) => t.id === tagId);
        if (tag?.defaultModel) {
          setModel(tag.defaultModel);
        }
        if (tag?.defaultVerifyPreset) {
          setVerifyPreset(tag.defaultVerifyPreset);
        }
        if (tag?.defaultRequireWalkthrough !== null && tag?.defaultRequireWalkthrough !== undefined) {
          setRequireWalkthrough(tag.defaultRequireWalkthrough);
        }
      }
      return next;
    });
  };

  const handleSubmit = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setLocalError("请输入工单标题。");
      return;
    }
    const trimmedModel = model.trim();
    if (!trimmedModel) {
      setLocalError("请选择或输入有效的模型 ID。");
      return;
    }
    const parsedPriority = Number(priorityText.trim());
    const priority = Number.isFinite(parsedPriority) ? Math.round(parsedPriority) : 50;
    const parentTaskId = parseOptionalId(parentTaskIdText);
    const dependencyIds = parseIdList(dependencyIdsText);

    setLocalError(null);
    onSubmit(
      {
        title: trimmedTitle,
        description: description.trim(),
        executionMode,
        priority,
        autoMerge,
        adapterName,
        model: trimmedModel,
        verifyPreset: verifyPreset || undefined,
        parentTaskId,
        dependencyIds,
        tagIds: selectedTagIds,
        requireWalkthrough,
        publishImmediately,
      },
      editingTask?.id,
    );
  };

  const inputStyle = getInputStyle(theme);

  return (
    <View
      style={{
        padding: 12,
        borderRadius: 10,
        backgroundColor: colors.surface1,
        borderWidth: 1,
        borderColor: colors.border,
        gap: 10,
      }}
    >
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
        <Text style={{ color: colors.foreground, fontSize: 15, fontWeight: "700" }}>
          {editingTask
            ? `编辑工单 #${editingTask.id}`
            : initialParentTaskId
              ? `派发子单（父单 #${initialParentTaskId}）`
              : "新建工单"}
        </Text>
        <Pressable accessibilityRole="button" onPress={onCancel}>
          <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>✕ 关闭</Text>
        </Pressable>
      </View>

      <View style={{ gap: 4 }}>
        <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>工单标题 *</Text>
        <TextInput
          value={title}
          onChangeText={(value) => {
            setTitle(value);
            if (localError) setLocalError(null);
          }}
          placeholder="例如：修复背包拖拽排序边界问题"
          placeholderTextColor={colors.foregroundMuted}
          editable={!busy}
          style={inputStyle}
        />
      </View>

      <View style={{ gap: 4 }}>
        <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>需求描述与验收标准</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="补充背景、改动范围与验收要点（可选）"
          placeholderTextColor={colors.foregroundMuted}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
          editable={!busy}
          style={{ ...inputStyle, minHeight: 74 }}
        />
      </View>

      <View style={{ flexDirection: compact ? "column" : "row", gap: 10 }}>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>执行模式</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            <ChipButton
              label="自动开发"
              active={executionMode === "AutoImplement"}
              disabled={busy}
              theme={theme}
              onPress={() => setExecutionMode("AutoImplement")}
            />
            <ChipButton
              label="仅出方案 (PlanOnly)"
              active={executionMode === "PlanOnly"}
              disabled={busy}
              theme={theme}
              onPress={() => setExecutionMode("PlanOnly")}
            />
          </View>
        </View>

        <View style={{ width: compact ? undefined : 110, gap: 4 }}>
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>优先级 (0-1000)</Text>
          <TextInput
            value={priorityText}
            onChangeText={setPriorityText}
            keyboardType="numeric"
            placeholder="50"
            placeholderTextColor={colors.foregroundMuted}
            editable={!busy}
            style={inputStyle}
          />
        </View>
      </View>

      <View style={{ gap: 4 }}>
        <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>运行环境</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          {adapterList.map((adapter) => (
            <ChipButton
              key={adapter.name}
              label={adapter.isAvailable ? adapter.displayName || adapter.name : `${adapter.name} (不可用)`}
              active={adapterName === adapter.name}
              disabled={busy}
              theme={theme}
              onPress={() => handleAdapterChange(adapter.name)}
            />
          ))}
        </View>
      </View>

      <View style={{ gap: 4 }}>
        <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>模型</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          {modelOptions.map((option) => (
            <ChipButton
              key={option.modelId}
              label={option.displayName || option.modelId}
              active={!customModelMode && model === option.modelId}
              disabled={busy}
              theme={theme}
              onPress={() => {
                setCustomModelMode(false);
                setModel(option.modelId);
              }}
            />
          ))}
          <ChipButton
            label="自定义模型"
            active={customModelMode || modelOptions.length === 0}
            disabled={busy}
            theme={theme}
            onPress={() => setCustomModelMode(true)}
          />
        </View>
        {customModelMode || modelOptions.length === 0 ? (
          <TextInput
            value={model}
            onChangeText={setModel}
            placeholder="输入模型 ID，例如 pro / flash / codex/gpt-5.4"
            placeholderTextColor={colors.foregroundMuted}
            editable={!busy}
            style={inputStyle}
          />
        ) : null}
      </View>

      {flatTags.length > 0 ? (
        <View style={{ gap: 4 }}>
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
            工单类型标签（勾选可自动套用默认模型与验证预设）
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            {flatTags.map(({ tag, depth }) => (
              <ChipButton
                key={tag.id}
                label={`${depth > 0 ? "└ " : ""}${tag.name}`}
                active={selectedTagIds.includes(tag.id)}
                accentColor={tag.color}
                disabled={busy}
                theme={theme}
                onPress={() => toggleTag(tag.id)}
              />
            ))}
          </View>
        </View>
      ) : null}

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
        {!isEditing ? (
          <ChipButton
            label={publishImmediately ? "☑ 创建后立即发布" : "☐ 存为草稿"}
            active={publishImmediately}
            disabled={busy}
            theme={theme}
            onPress={() => setPublishImmediately((v) => !v)}
          />
        ) : null}
        <ChipButton
          label={autoMerge ? "☑ 验证并合入主分支" : "☐ 仅保留分支"}
          active={autoMerge}
          disabled={busy}
          theme={theme}
          onPress={() => setAutoMerge((v) => !v)}
        />
        <ChipButton
          label={requireWalkthrough ? "☑ 必须提交 Walkthrough" : "☐ 不强制 Walkthrough"}
          active={requireWalkthrough}
          disabled={busy}
          theme={theme}
          onPress={() => setRequireWalkthrough((v) => !v)}
        />
        <ChipButton
          label={advancedOpen ? "收起高级选项" : "高级选项（验证预设 / 父单 / 依赖）"}
          active={advancedOpen}
          disabled={busy}
          theme={theme}
          onPress={() => setAdvancedOpen((v) => !v)}
        />
      </View>

      {advancedOpen ? (
        <View style={{ gap: 8, paddingTop: 4 }}>
          {snapshot.verifyPresets.length > 0 ? (
            <View style={{ gap: 4 }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>验证预设</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                <ChipButton
                  label="默认"
                  active={verifyPreset === ""}
                  disabled={busy}
                  theme={theme}
                  onPress={() => setVerifyPreset("")}
                />
                {snapshot.verifyPresets.map((preset) => (
                  <ChipButton
                    key={preset}
                    label={preset}
                    active={verifyPreset === preset}
                    disabled={busy}
                    theme={theme}
                    onPress={() => setVerifyPreset(preset)}
                  />
                ))}
              </View>
            </View>
          ) : null}

          <View style={{ flexDirection: compact ? "column" : "row", gap: 8 }}>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>所属父工单编号（可选）</Text>
              <TextInput
                value={parentTaskIdText}
                onChangeText={setParentTaskIdText}
                keyboardType="numeric"
                placeholder="例如：12"
                placeholderTextColor={colors.foregroundMuted}
                editable={!busy}
                style={inputStyle}
              />
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>前置依赖工单（逗号分隔）</Text>
              <TextInput
                value={dependencyIdsText}
                onChangeText={setDependencyIdsText}
                placeholder="例如：10, 11"
                placeholderTextColor={colors.foregroundMuted}
                editable={!busy}
                style={inputStyle}
              />
            </View>
          </View>
        </View>
      ) : null}

      {localError ? <Text style={{ color: "#ef4444", fontSize: 12 }}>{localError}</Text> : null}

      <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 8, paddingTop: 4 }}>
        <BoardButton label="取消" disabled={busy} theme={theme} onPress={onCancel} />
        <BoardButton
          label={busy ? "提交中..." : isEditing ? "保存修改" : publishImmediately ? "创建并发布" : "存为草稿"}
          variant="primary"
          disabled={busy}
          theme={theme}
          onPress={handleSubmit}
        />
      </View>
    </View>
  );
}
