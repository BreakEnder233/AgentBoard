import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import {
  type BoardSnapshotOutput,
  type ScheduledTask,
  queryBoardDataRpc,
  runBoardActionRpc,
} from "../../shared/board";
import { BoardButton, ChipButton, PanelContainer, formatShortTime, getInputStyle } from "../ui-primitives";
import { formatShortWorkflowRef, resolveWorkflowInputs } from "../workflow-helpers";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

/* ===================== 3. 定时任务管理面板 ===================== */
export function ScheduleManagerPanel({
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
  const inputStyle = getInputStyle(theme);
  const runQuery = useRpc(queryBoardDataRpc);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [kind, setKind] = useState<"Interval" | "Cron">("Interval");
  const [intervalMinutes, setIntervalMinutes] = useState("60");
  const [cronExpression, setCronExpression] = useState("0 9 * * *");
  const [titleTemplate, setTitleTemplate] = useState("[定时巡检] {date}");
  const [description, setDescription] = useState("");
  const [precheckCommand, setPrecheckCommand] = useState("");
  const [executionMode, setExecutionMode] = useState<string>("AutoImplement");
  const [workflowId, setWorkflowId] = useState("");

  const workflowsQuery = useQuery({
    queryKey: ["agentboard", "workflows"],
    queryFn: () => runQuery({ kind: "workflows", workflowKind: "workflow" }),
    enabled: formOpen && executionMode === "Workflow",
  });
  const workflowList = workflowsQuery.data?.workflows ?? [];

  const workflowItemQuery = useQuery({
    queryKey: ["agentboard", "workflowItem", workflowId],
    queryFn: () => runQuery({ kind: "workflow-item", workflowId }),
    enabled: formOpen && executionMode === "Workflow" && workflowId.trim().length > 0,
  });
  const workflowInputSpecs = resolveWorkflowInputs(workflowItemQuery.data?.workflowItem);
  const [workflowInputValues, setWorkflowInputValues] = useState<Record<string, string>>({});
  const [editingOriginal, setEditingOriginal] = useState<ScheduledTask | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const openEdit = (sch: ScheduledTask) => {
    setEditingId(sch.id);
    setEditingOriginal(sch);
    setFormError(null);
    setName(sch.name);
    setKind(sch.scheduleKind === "Cron" ? "Cron" : "Interval");
    setIntervalMinutes(String(sch.intervalMinutes));
    setCronExpression(sch.cronExpression ?? "0 9 * * *");
    setTitleTemplate(sch.taskTitleTemplate);
    setDescription(sch.taskDescription);
    setPrecheckCommand(sch.precheckCommand ?? "");
    setExecutionMode(sch.executionMode || "AutoImplement");
    setWorkflowId(sch.workflowId ?? "");
    setWorkflowInputValues(sch.workflowInputs ? { ...sch.workflowInputs } : {});
    setFormOpen(true);
  };

  const openNew = () => {
    setEditingId(null);
    setEditingOriginal(null);
    setFormError(null);
    setName("");
    setKind("Interval");
    setIntervalMinutes("60");
    setCronExpression("0 9 * * *");
    setTitleTemplate("[定时巡检] {date}");
    setDescription("");
    setPrecheckCommand("");
    setExecutionMode("AutoImplement");
    setWorkflowId("");
    setWorkflowInputValues({});
    setFormOpen(true);
  };

  const submitForm = () => {
    if (!name.trim() || !titleTemplate.trim()) {
      setFormError("请填写定时任务名称和工单标题模板。");
      return;
    }
    if (executionMode === "Workflow" && !workflowId.trim()) {
      setFormError("选择工作流模式时请指定工作流模板。");
      return;
    }

    let normalizedInputs: Record<string, string> | undefined;
    if (executionMode === "Workflow" && workflowId.trim()) {
      const merged: Record<string, string> = {};
      for (const spec of workflowInputSpecs) {
        const rawVal = workflowInputValues[spec.name] ?? spec.defaultValue ?? "";
        if (spec.required && !rawVal.trim()) {
          setFormError(`请填写工作流必填参数：${spec.name}`);
          return;
        }
        if (rawVal !== "") {
          merged[spec.name] = rawVal;
        }
      }
      for (const [k, v] of Object.entries(workflowInputValues)) {
        if (v !== "") merged[k] = v;
      }
      if (Object.keys(merged).length > 0) {
        normalizedInputs = merged;
      }
    }

    setFormError(null);
    const orig = editingOriginal;
    const payload = {
      name: name.trim(),
      scheduleKind: kind,
      intervalMinutes: Math.max(1, Number(intervalMinutes) || 60),
      cronExpression: kind === "Cron" ? cronExpression.trim() : null,
      taskTitleTemplate: titleTemplate.trim(),
      taskDescription: description.trim(),
      precheckCommand: precheckCommand.trim() || null,
      clearPrecheckCommand: editingId !== null && !precheckCommand.trim(),
      precheckTimeoutSeconds: orig ? orig.precheckTimeoutSeconds : 0,
      adapterName: orig ? orig.adapterName : snapshot.defaultAdapter,
      model: orig ? orig.model : snapshot.defaultModel,
      priority: orig ? orig.priority : 50,
      verifyPreset: orig ? orig.verifyPreset : "default",
      tagIds: orig ? orig.tagIds : [],
      executionMode,
      workflowId: executionMode === "Workflow" ? workflowId.trim() : null,
      clearWorkflowId: editingId !== null && executionMode !== "Workflow",
      ...(executionMode === "Workflow" && normalizedInputs ? { workflowInputs: normalizedInputs } : {}),
      clearWorkflowInputs: editingId !== null && (executionMode !== "Workflow" || !normalizedInputs),
      autoMerge: orig ? orig.autoMerge : snapshot.autoMergeByDefault,
      publishImmediately: orig ? orig.publishImmediately : true,
      enabled: orig ? orig.enabled : true,
    };
    if (editingId) {
      onAction({ action: "update-schedule", scheduleId: editingId, schedule: payload });
    } else {
      onAction({ action: "create-schedule", schedule: payload });
    }
    setFormOpen(false);
  };

  return (
    <PanelContainer
      title="定时任务管理"
      subtitle={`共 ${snapshot.scheduledTasks.length} 条定时任务`}
      theme={theme}
      onClose={onClose}
      headerRight={<BoardButton label="+ 新建定时任务" variant="primary" size="xs" theme={theme} onPress={openNew} />}
    >
      {formOpen ? (
        <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.foreground, gap: 8 }}>
          <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
            {editingId ? `编辑定时任务 #${editingId}` : "新建定时任务"}
          </Text>
          <TextInput value={name} onChangeText={setName} placeholder="定时任务名称 *" placeholderTextColor={colors.foregroundMuted} style={inputStyle} />
          <View style={{ flexDirection: "row", gap: 6 }}>
            <ChipButton label="固定间隔" active={kind === "Interval"} theme={theme} onPress={() => setKind("Interval")} />
            <ChipButton label="Cron 表达式" active={kind === "Cron"} theme={theme} onPress={() => setKind("Cron")} />
          </View>
          {kind === "Interval" ? (
            <TextInput value={intervalMinutes} onChangeText={setIntervalMinutes} keyboardType="numeric" placeholder="间隔分钟数 (如 60)" placeholderTextColor={colors.foregroundMuted} style={inputStyle} />
          ) : (
            <TextInput value={cronExpression} onChangeText={setCronExpression} placeholder="5段 Cron，如 0 9 * * *" placeholderTextColor={colors.foregroundMuted} style={inputStyle} />
          )}
          <TextInput value={titleTemplate} onChangeText={setTitleTemplate} placeholder="工单标题模板 *" placeholderTextColor={colors.foregroundMuted} style={inputStyle} />
          <TextInput value={description} onChangeText={setDescription} multiline numberOfLines={2} placeholder="工单需求说明（可选）" placeholderTextColor={colors.foregroundMuted} style={inputStyle} />
          <TextInput value={precheckCommand} onChangeText={setPrecheckCommand} placeholder="前置检查命令（可选，0 Token 本地脚本）" placeholderTextColor={colors.foregroundMuted} style={inputStyle} />
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            <ChipButton label="自动开发" active={executionMode === "AutoImplement"} theme={theme} onPress={() => setExecutionMode("AutoImplement")} />
            <ChipButton label="仅出方案" active={executionMode === "PlanOnly"} theme={theme} onPress={() => setExecutionMode("PlanOnly")} />
            <ChipButton label="工作流 (Workflow)" active={executionMode === "Workflow"} theme={theme} onPress={() => setExecutionMode("Workflow")} />
            <ChipButton label="人工参与 (Manual)" active={executionMode === "Manual"} theme={theme} onPress={() => setExecutionMode("Manual")} />
          </View>
          {executionMode === "Workflow" ? (
            <View style={{ gap: 6 }}>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                {workflowList.map((wf) => (
                  <ChipButton
                    key={wf.canonicalRef}
                    label={`${wf.name || wf.bareId} (${wf.canonicalRef})`}
                    active={workflowId === wf.canonicalRef}
                    theme={theme}
                    onPress={() => {
                      setWorkflowId(wf.canonicalRef);
                      setWorkflowInputValues({});
                    }}
                  />
                ))}
              </View>
              <TextInput
                value={workflowId}
                onChangeText={(next) => {
                  setWorkflowId(next);
                  setWorkflowInputValues({});
                }}
                placeholder="工作流模板引用，如 builtin:plan-review-implement"
                placeholderTextColor={colors.foregroundMuted}
                style={inputStyle}
              />
              {workflowId.trim() ? (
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
                  <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                    该工作流未声明额外 inputs 参数，将直接使用定时模板标题与描述。
                  </Text>
                )
              ) : null}
            </View>
          ) : null}
          {formError ? <Text style={{ color: "#ef4444", fontSize: 11 }}>{formError}</Text> : null}
          <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 6 }}>
            <BoardButton label="取消" size="xs" theme={theme} onPress={() => setFormOpen(false)} />
            <BoardButton label="保存" variant="primary" size="xs" disabled={busy} theme={theme} onPress={submitForm} />
          </View>
        </View>
      ) : null}

      {snapshot.scheduledTasks.length === 0 ? (
        <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>暂无定时任务。</Text>
      ) : (
        snapshot.scheduledTasks.map((sch) => (
          <View
            key={sch.id}
            style={{
              padding: 10,
              borderRadius: 8,
              backgroundColor: colors.surface0,
              borderWidth: 1,
              borderColor: sch.hasOverlapWarning ? "#ef4444" : colors.border,
              gap: 6,
            }}
          >
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "600", flex: 1 }}>
                {sch.enabled ? "● " : "○ "}
                {sch.name}
              </Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                {sch.scheduleKind === "Cron" ? sch.cronExpression : `每 ${sch.intervalMinutes} 分钟`}
              </Text>
            </View>
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              模板：{sch.taskTitleTemplate} · 已触发 {sch.triggerCount} 次
              {sch.executionMode === "Manual" ? " · 人工参与" : ""}
              {sch.executionMode === "Workflow" || sch.workflowId ? ` · WF:${formatShortWorkflowRef(sch.workflowId) || "Workflow"}` : ""}
              {sch.nextRunAtUtc ? ` · 下次 ${formatShortTime(sch.nextRunAtUtc)}` : ""}
            </Text>
            {sch.hasOverlapWarning && sch.overlapWarningMessage ? (
              <Text style={{ color: "#ef4444", fontSize: 11 }}>⚠ {sch.overlapWarningMessage}</Text>
            ) : null}
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
              <BoardButton
                label={sch.enabled ? "停用" : "启用"}
                size="xs"
                disabled={busy}
                theme={theme}
                onPress={() => onAction({ action: "toggle-schedule", scheduleId: sch.id, enabled: !sch.enabled })}
              />
              <BoardButton
                label="▶ 立即触发"
                variant="primary"
                size="xs"
                disabled={busy}
                theme={theme}
                onPress={() => onAction({ action: "trigger-schedule", scheduleId: sch.id })}
              />
              {sch.lastTaskId ? (
                <BoardButton label={`查看 #${sch.lastTaskId}`} size="xs" theme={theme} onPress={() => onSelectTask(sch.lastTaskId!)} />
              ) : null}
              {sch.hasOverlapWarning ? (
                <BoardButton
                  label="清除告警"
                  variant="warn"
                  size="xs"
                  disabled={busy}
                  theme={theme}
                  onPress={() => onAction({ action: "clear-schedule-warning", scheduleId: sch.id })}
                />
              ) : null}
              <BoardButton label="编辑" size="xs" theme={theme} onPress={() => openEdit(sch)} />
              <BoardButton
                label="删除"
                variant="danger"
                size="xs"
                disabled={busy}
                theme={theme}
                onPress={() => onAction({ action: "delete-schedule", scheduleId: sch.id })}
              />
            </View>
          </View>
        ))
      )}
    </PanelContainer>
  );
}
