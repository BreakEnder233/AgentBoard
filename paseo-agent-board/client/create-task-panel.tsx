import type { PluginScreenProps } from "@getpaseo/plugin/client";
import { useEffect, useMemo, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import type { BoardSnapshotOutput, CreateTaskInput } from "../shared/board";

function parseIdList(raw: string): number[] {
  return raw
    .split(/[\s,，、#]+/)
    .map((token) => Number(token.trim()))
    .filter((id) => Number.isInteger(id) && id > 0);
}

function parseOptionalId(raw: string): number | null {
  const cleaned = raw.trim().replace(/^#/, "");
  if (!cleaned) {
    return null;
  }
  const value = Number(cleaned);
  return Number.isInteger(value) && value > 0 ? value : null;
}

export function CreateTaskPanel({
  snapshot,
  theme,
  compact,
  busy,
  onSubmit,
  onCancel,
}: {
  snapshot: BoardSnapshotOutput;
  theme: PluginScreenProps["theme"];
  compact: boolean;
  busy: boolean;
  onSubmit: (input: CreateTaskInput) => void;
  onCancel: () => void;
}) {
  const colors = theme.colors;
  const adapterList = useMemo(() => {
    if (snapshot.adapters.length > 0) {
      return snapshot.adapters;
    }
    return [{ name: snapshot.defaultAdapter || "paseo", isAvailable: true }];
  }, [snapshot.adapters, snapshot.defaultAdapter]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [executionMode, setExecutionMode] = useState<"AutoImplement" | "PlanOnly">("AutoImplement");
  const [priorityText, setPriorityText] = useState("50");
  const [adapterName, setAdapterName] = useState(snapshot.defaultAdapter || adapterList[0]?.name || "paseo");
  const [model, setModel] = useState(snapshot.defaultModel || "pro");
  const [customModelMode, setCustomModelMode] = useState(false);
  const [verifyPreset, setVerifyPreset] = useState("");
  const [autoMerge, setAutoMerge] = useState(snapshot.autoMergeByDefault);
  const [publishImmediately, setPublishImmediately] = useState(true);
  const [parentTaskIdText, setParentTaskIdText] = useState("");
  const [dependencyIdsText, setDependencyIdsText] = useState("");
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const modelOptions = useMemo(
    () => snapshot.modelsByAdapter[adapterName] ?? [],
    [snapshot.modelsByAdapter, adapterName],
  );

  useEffect(() => {
    if (customModelMode) {
      return;
    }
    if (modelOptions.length === 0) {
      return;
    }
    const matched = modelOptions.some((option) => option.modelId === model);
    if (!matched) {
      setModel(modelOptions[0].modelId);
    }
  }, [adapterName, modelOptions, model, customModelMode]);

  const handleAdapterChange = (nextAdapter: string) => {
    setAdapterName(nextAdapter);
    const nextOptions = snapshot.modelsByAdapter[nextAdapter] ?? [];
    if (nextOptions.length > 0) {
      const hasDefault = nextAdapter === snapshot.defaultAdapter
        && nextOptions.some((option) => option.modelId === snapshot.defaultModel);
      setCustomModelMode(false);
      setModel(hasDefault ? snapshot.defaultModel : nextOptions[0].modelId);
    }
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
    onSubmit({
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
      publishImmediately,
    });
  };

  const inputStyle = {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 6,
    backgroundColor: colors.surface0,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.foreground,
    fontSize: 13,
  };

  return (
    <View
      style={{
        padding: 12,
        borderRadius: 8,
        backgroundColor: colors.surface1,
        borderWidth: 1,
        borderColor: colors.border,
        gap: 10,
      }}
    >
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
        <Text style={{ color: colors.foreground, fontSize: 14, fontWeight: "700" }}>新建工单</Text>
        <Pressable accessibilityRole="button" onPress={onCancel}>
          <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>收起</Text>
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
          style={{ ...inputStyle, minHeight: 72 }}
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
              label="仅出方案"
              active={executionMode === "PlanOnly"}
              disabled={busy}
              theme={theme}
              onPress={() => setExecutionMode("PlanOnly")}
            />
          </View>
        </View>

        <View style={{ width: compact ? undefined : 110, gap: 4 }}>
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>优先级</Text>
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
        <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>执行环境</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          {adapterList.map((adapter) => (
            <ChipButton
              key={adapter.name}
              label={adapter.isAvailable ? adapter.name : `${adapter.name} (不可用)`}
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

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        <ChipButton
          label={publishImmediately ? "☑ 创建后立即发布" : "☐ 存为草稿"}
          active={publishImmediately}
          disabled={busy}
          theme={theme}
          onPress={() => setPublishImmediately((value) => !value)}
        />
        <ChipButton
          label={autoMerge ? "☑ 自动合入" : "☐ 手动合入"}
          active={autoMerge}
          disabled={busy}
          theme={theme}
          onPress={() => setAutoMerge((value) => !value)}
        />
        <ChipButton
          label={advancedOpen ? "收起高级选项" : "高级选项（验证预设 / 父单 / 依赖）"}
          active={advancedOpen}
          disabled={busy}
          theme={theme}
          onPress={() => setAdvancedOpen((value) => !value)}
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

          <View style={{ flexDirection: compact ? "column" : "row", gap: 10 }}>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>父工单编号（可选）</Text>
              <TextInput
                value={parentTaskIdText}
                onChangeText={setParentTaskIdText}
                keyboardType="numeric"
                placeholder="例如：120"
                placeholderTextColor={colors.foregroundMuted}
                editable={!busy}
                style={inputStyle}
              />
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>前置依赖工单（逗号分隔，可选）</Text>
              <TextInput
                value={dependencyIdsText}
                onChangeText={setDependencyIdsText}
                placeholder="例如：121, 122"
                placeholderTextColor={colors.foregroundMuted}
                editable={!busy}
                style={inputStyle}
              />
            </View>
          </View>
        </View>
      ) : null}

      {localError ? (
        <Text style={{ color: "#ef4444", fontSize: 12 }}>{localError}</Text>
      ) : null}

      <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 8 }}>
        <Pressable
          accessibilityRole="button"
          disabled={busy}
          onPress={onCancel}
          style={{
            paddingHorizontal: 12,
            paddingVertical: 7,
            borderRadius: 6,
            backgroundColor: colors.surface0,
            borderWidth: 1,
            borderColor: colors.border,
            opacity: busy ? 0.5 : 1,
          }}
        >
          <Text style={{ color: colors.foreground, fontSize: 12 }}>取消</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          disabled={busy || title.trim().length === 0}
          onPress={handleSubmit}
          style={{
            paddingHorizontal: 14,
            paddingVertical: 7,
            borderRadius: 6,
            backgroundColor: colors.foreground,
            borderWidth: 1,
            borderColor: colors.foreground,
            opacity: busy || title.trim().length === 0 ? 0.5 : 1,
          }}
        >
          <Text style={{ color: colors.surface0, fontSize: 12, fontWeight: "600" }}>
            {busy ? "创建中..." : "创建工单"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

function ChipButton({
  label,
  active,
  disabled,
  theme,
  onPress,
}: {
  label: string;
  active: boolean;
  disabled?: boolean;
  theme: PluginScreenProps["theme"];
  onPress: () => void;
}) {
  const colors = theme.colors;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={{
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 6,
        backgroundColor: active ? colors.foreground : colors.surface0,
        borderWidth: 1,
        borderColor: active ? colors.foreground : colors.border,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <Text
        style={{
          color: active ? colors.surface0 : colors.foreground,
          fontSize: 12,
          fontWeight: active ? "600" : "400",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
