import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import {
  type BoardSnapshotOutput,
  type BoardTag,
  type ScheduledTask,
  type UpdateOperationState,
  type UpdateStatus,
  type WorkflowDefinition,
  queryBoardDataRpc,
  runBoardActionRpc,
} from "../shared/board";
import {
  BoardButton,
  ChipButton,
  PanelContainer,
  TagChip,
  buildFlatTagTree,
  formatShortTime,
  getInputStyle,
} from "./ui-primitives";
import { openExternal } from "./web";
import {
  buildStepProgressNodes,
  formatShortWorkflowRef,
  getStepStatusStyle,
  resolveParallelBranchStates,
  resolveWorkflowInputs,
} from "./workflow-helpers";
import {
  ParallelBranchStatusPanel,
  WorkflowRoundAnalyticsView,
  WorkflowStepProgressStrip,
  WorkflowTopologyGraphView,
} from "./workflow-views";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

/* ===================== 1. 资源槽位与运行环境面板 ===================== */
export function ResourceAdaptersPanel({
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
  const maxCpu = Math.max(1, snapshot.totalLogicalProcessors || 16);

  return (
    <PanelContainer
      title="资源槽位与运行环境"
      subtitle={`槽位 ${snapshot.activeSlotCount}/${snapshot.maxConcurrency} · 逻辑核 ${maxCpu}`}
      theme={theme}
      onClose={onClose}
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        <StepperBox
          label="执行并发上限"
          valueText={`${snapshot.activeSlotCount} / ${snapshot.maxConcurrency}`}
          canDec={snapshot.maxConcurrency > 1}
          canInc={snapshot.maxConcurrency < 32}
          busy={busy}
          theme={theme}
          onDec={() => onAction({ action: "update-runtime", maxConcurrency: Math.max(1, snapshot.maxConcurrency - 1) })}
          onInc={() => onAction({ action: "update-runtime", maxConcurrency: Math.min(32, snapshot.maxConcurrency + 1) })}
        />
        <StepperBox
          label="测试并发上限"
          valueText={`${snapshot.maxConcurrentTestRuns}`}
          canDec={snapshot.maxConcurrentTestRuns > 1}
          canInc={snapshot.maxConcurrentTestRuns < 16}
          busy={busy}
          theme={theme}
          onDec={() =>
            onAction({ action: "update-runtime", maxConcurrentTestRuns: Math.max(1, snapshot.maxConcurrentTestRuns - 1) })
          }
          onInc={() =>
            onAction({ action: "update-runtime", maxConcurrentTestRuns: Math.min(16, snapshot.maxConcurrentTestRuns + 1) })
          }
        />
        <StepperBox
          label={`测试最大核数（共 ${maxCpu} 核）`}
          valueText={snapshot.testMaxCpuCores <= 0 ? "自动" : `${snapshot.testMaxCpuCores} 核`}
          canDec={snapshot.testMaxCpuCores > 0}
          canInc={snapshot.testMaxCpuCores < maxCpu}
          busy={busy}
          theme={theme}
          onDec={() => onAction({ action: "update-runtime", testMaxCpuCores: Math.max(0, snapshot.testMaxCpuCores - 1) })}
          onInc={() =>
            onAction({ action: "update-runtime", testMaxCpuCores: Math.min(maxCpu, snapshot.testMaxCpuCores + 1) })
          }
        />
      </View>

      <View style={{ gap: 6 }}>
        <Text style={{ color: colors.foregroundMuted, fontSize: 11, fontWeight: "700" }}>运行环境适配器</Text>
        {snapshot.adapters.map((ad) => (
          <View
            key={ad.name}
            style={{
              padding: 8,
              borderRadius: 6,
              backgroundColor: colors.surface0,
              borderWidth: 1,
              borderColor: colors.border,
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 8,
            }}
          >
            <View style={{ flex: 1, minWidth: 160, gap: 2 }}>
              <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "600" }}>
                {ad.isAvailable ? "● " : "○ "}
                {ad.displayName || ad.name}
                {ad.name === snapshot.defaultAdapter ? "（默认）" : ""}
              </Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                {ad.statusSummary || (ad.isAvailable ? "可用" : "不可用")}
              </Text>
            </View>
            <View style={{ flexDirection: "row", gap: 6 }}>
              {ad.supportsLiveProbe ? (
                <BoardButton
                  label="检测连接"
                  size="xs"
                  disabled={busy}
                  theme={theme}
                  onPress={() => onAction({ action: "probe-adapter", adapterName: ad.name })}
                />
              ) : null}
              {ad.supportsDynamicModelSync ? (
                <BoardButton
                  label="刷新模型"
                  size="xs"
                  disabled={busy}
                  theme={theme}
                  onPress={() => onAction({ action: "refresh-adapter-models", adapterName: ad.name })}
                />
              ) : null}
            </View>
          </View>
        ))}
      </View>
    </PanelContainer>
  );
}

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

/* ===================== 5. 运行日志查看面板 ===================== */
export function LogViewerPanel({
  initialTaskId,
  theme,
  onClose,
}: {
  initialTaskId?: number | null;
  theme: PluginScreenProps["theme"];
  onClose: () => void;
}) {
  const colors = theme.colors;
  const inputStyle = getInputStyle(theme);
  const runQuery = useRpc(queryBoardDataRpc);

  const [tab, setTab] = useState<"live" | "files">("live");
  const [level, setLevel] = useState("Information");
  const [taskIdText, setTaskIdText] = useState(initialTaskId ? String(initialTaskId) : "");
  const [search, setSearch] = useState("");
  const [selectedFile, setSelectedFile] = useState<{ kind: "server" | "test"; fileName: string } | null>(null);

  const parsedTaskId = Number(taskIdText.trim()) > 0 ? Number(taskIdText.trim()) : undefined;

  const liveQuery = useQuery({
    queryKey: ["agentboard", "logs", level, parsedTaskId, search],
    queryFn: () => runQuery({ kind: "logs", level, taskId: parsedTaskId, search: search.trim() || undefined, limit: 120 }),
    enabled: tab === "live",
    refetchInterval: 4000,
  });

  const filesQuery = useQuery({
    queryKey: ["agentboard", "logFiles"],
    queryFn: () => runQuery({ kind: "log-files", logKind: "all" }),
    enabled: tab === "files",
  });

  const fileContentQuery = useQuery({
    queryKey: ["agentboard", "logFileContent", selectedFile?.kind, selectedFile?.fileName],
    queryFn: () =>
      runQuery({
        kind: "log-file-content",
        logKind: selectedFile!.kind,
        file: selectedFile!.fileName,
        tailLines: 250,
      }),
    enabled: tab === "files" && Boolean(selectedFile),
  });

  return (
    <PanelContainer
      title="运行日志与排查中心"
      theme={theme}
      onClose={onClose}
      headerRight={
        <View style={{ flexDirection: "row", gap: 6 }}>
          <ChipButton label="实时日志" active={tab === "live"} theme={theme} onPress={() => setTab("live")} />
          <ChipButton label="历史与测试文件" active={tab === "files"} theme={theme} onPress={() => setTab("files")} />
        </View>
      }
    >
      {tab === "live" ? (
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            {["Information", "Warning", "Error", "Debug"].map((lv) => (
              <ChipButton key={lv} label={`${lv}+`} active={level === lv} theme={theme} onPress={() => setLevel(lv)} />
            ))}
          </View>
          <View style={{ flexDirection: "row", gap: 6 }}>
            <TextInput
              value={taskIdText}
              onChangeText={setTaskIdText}
              keyboardType="numeric"
              placeholder="工单 #编号"
              placeholderTextColor={colors.foregroundMuted}
              style={{ ...inputStyle, width: 95 }}
            />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="搜索日志关键字..."
              placeholderTextColor={colors.foregroundMuted}
              style={{ ...inputStyle, flex: 1 }}
            />
            <BoardButton label="刷新" size="xs" theme={theme} onPress={() => void liveQuery.refetch()} />
          </View>
          <View style={{ gap: 4 }}>
            {(liveQuery.data?.logs ?? []).slice(-60).reverse().map((entry) => (
              <View
                key={entry.id}
                style={{
                  padding: 6,
                  borderRadius: 6,
                  backgroundColor: colors.surface0,
                  borderWidth: 1,
                  borderColor: entry.level === "Error" ? "#ef444466" : colors.border,
                }}
              >
                <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                  {formatShortTime(entry.timestampUtc)} [{entry.level}] {entry.taskId ? `#${entry.taskId} ` : ""}
                  {entry.category}
                </Text>
                <Text style={{ color: colors.foreground, fontSize: 11 }}>{entry.message}</Text>
                {entry.exception ? (
                  <Text style={{ color: "#ef4444", fontSize: 10 }} numberOfLines={3}>
                    {entry.exception}
                  </Text>
                ) : null}
              </View>
            ))}
          </View>
        </View>
      ) : (
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            {(filesQuery.data?.logFiles ?? []).slice(0, 20).map((f) => (
              <ChipButton
                key={`${f.kind}-${f.fileName}`}
                label={`${f.kind === "test" ? "🧪 " : "📄 "}${f.fileName}`}
                active={selectedFile?.fileName === f.fileName}
                theme={theme}
                onPress={() => setSelectedFile({ kind: f.kind === "test" ? "test" : "server", fileName: f.fileName })}
              />
            ))}
          </View>
          {selectedFile ? (
            <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border }}>
              <Text style={{ color: colors.foreground, fontSize: 11, lineHeight: 16 }}>
                {fileContentQuery.isLoading ? "读取中..." : (fileContentQuery.data?.logFileContent ?? "（空文件）")}
              </Text>
            </View>
          ) : (
            <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>点击上方日志文件查看末尾内容。</Text>
          )}
        </View>
      )}
    </PanelContainer>
  );
}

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

/* ===================== 7.5 软件更新卡片与面板 ===================== */
const ACTIVE_UPDATE_STATES = new Set<UpdateOperationState>([
  "Checking",
  "Downloading",
  "Verifying",
  "Extracting",
  "Pulling",
  "Draining",
  "Switching",
]);

const CANCELLABLE_UPDATE_STATES = new Set<UpdateOperationState>([
  "Downloading",
  "Verifying",
  "Extracting",
  "Pulling",
  "Draining",
]);

function formatUpdateVersion(v?: string | null): string {
  const s = (v ?? "").trim();
  if (!s) return "dev";
  if (/^v\d/i.test(s)) return s;
  if (/^\d/.test(s)) return `v${s}`;
  return s;
}

function formatUpdateBytes(bytes?: number | null): string {
  if (bytes === null || bytes === undefined || !Number.isFinite(bytes) || bytes < 0) return "-";
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1)} MB`;
  return `${(mb / 1024).toFixed(2)} GB`;
}

export function SoftwareUpdateCard({ theme }: { theme: PluginScreenProps["theme"] }) {
  const colors = theme.colors;
  const queryClient = useQueryClient();
  const runQuery = useRpc(queryBoardDataRpc);
  const executeAction = useRpc(runBoardActionRpc);

  const [localStatus, setLocalStatus] = useState<UpdateStatus | null>(null);
  const [forceDuringMerge, setForceDuringMerge] = useState(false);
  const [applyInProgress, setApplyInProgress] = useState(false);
  const [waitingRestart, setWaitingRestart] = useState(false);
  const [notice, setNotice] = useState<{ text: string; isError: boolean } | null>(null);
  const initialBootIdRef = useRef<string | null>(null);
  const applyStartedAtRef = useRef<number | null>(null);

  const isStatusActive = localStatus ? ACTIVE_UPDATE_STATES.has(localStatus.state) : false;

  // 严格只读拉取本地更新状态（绝不自动触发外网检查）
  const statusQuery = useQuery({
    queryKey: ["agentboard", "updateStatus"],
    queryFn: () => runQuery({ kind: "update_status" }),
    refetchInterval: isStatusActive || applyInProgress || waitingRestart ? 1000 : false,
  });

  useEffect(() => {
    if (statusQuery.isError && applyInProgress) {
      setWaitingRestart(true);
    }
  }, [statusQuery.isError, applyInProgress]);

  useEffect(() => {
    const fetched = statusQuery.data?.updateStatus ?? null;
    if (!fetched) return;

    if ((applyInProgress || waitingRestart) && initialBootIdRef.current && fetched.bootId && fetched.bootId !== initialBootIdRef.current) {
      const startedAtMs = applyStartedAtRef.current;
      const rawResult = fetched.lastResult ?? null;
      const isFreshResult = (() => {
        if (!rawResult) return false;
        if (startedAtMs !== null && rawResult.finishedAtUtc) {
          const finishedMs = Date.parse(rawResult.finishedAtUtc);
          if (Number.isFinite(finishedMs) && finishedMs < startedAtMs - 5000) {
            return false;
          }
        }
        return true;
      })();
      const freshResult = isFreshResult ? rawResult : null;

      setLocalStatus(freshResult ? fetched : { ...fetched, lastResult: null });
      setApplyInProgress(false);
      setWaitingRestart(false);
      initialBootIdRef.current = null;
      applyStartedAtRef.current = null;
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "snapshot"] });
      if (freshResult && (freshResult.rolledBack || !freshResult.succeeded)) {
        setNotice({
          text:
            freshResult.message
            || (freshResult.rolledBack
              ? `更新失败并已自动回滚至 ${formatUpdateVersion(freshResult.fromVersion)}`
              : `更新未成功（${formatUpdateVersion(freshResult.fromVersion)} → ${formatUpdateVersion(freshResult.toVersion)}）`),
          isError: true,
        });
      } else {
        setNotice({
          text: `已热更新至 ${formatUpdateVersion(freshResult?.toVersion ?? fetched.currentVersion)}`,
          isError: false,
        });
      }
      return;
    }

    setLocalStatus(fetched);

    if (fetched.state === "Switching") {
      if (!initialBootIdRef.current) initialBootIdRef.current = fetched.bootId;
      if (applyStartedAtRef.current === null) applyStartedAtRef.current = Date.now();
      setApplyInProgress(true);
      setWaitingRestart(true);
    } else if (ACTIVE_UPDATE_STATES.has(fetched.state) && fetched.state !== "Checking") {
      if (!initialBootIdRef.current) initialBootIdRef.current = fetched.bootId;
      if (applyStartedAtRef.current === null) applyStartedAtRef.current = Date.now();
      setApplyInProgress(true);
    } else if ((applyInProgress || waitingRestart) && !ACTIVE_UPDATE_STATES.has(fetched.state) && fetched.bootId === initialBootIdRef.current) {
      setApplyInProgress(false);
      setWaitingRestart(false);
      initialBootIdRef.current = null;
      applyStartedAtRef.current = null;
      if (fetched.state === "Failed" && fetched.errorMessage) {
        setNotice({ text: `更新失败：${fetched.errorMessage}`, isError: true });
      }
    }
  }, [statusQuery.data, applyInProgress, waitingRestart, queryClient]);

  const updateMutation = useMutation({
    mutationFn: executeAction,
    onSuccess: (res, variables) => {
      if (res.updateStatus) {
        setLocalStatus(res.updateStatus);
      }
      if (variables.action === "update_apply" && res.ok) {
        if (!initialBootIdRef.current && res.updateStatus?.bootId) {
          initialBootIdRef.current = res.updateStatus.bootId;
        }
        if (applyStartedAtRef.current === null) {
          applyStartedAtRef.current = Date.now();
        }
        setApplyInProgress(true);
        if (res.updateStatus?.state === "Switching") {
          setWaitingRestart(true);
        }
      } else if (variables.action === "update_cancel" && res.ok) {
        if (!res.updateStatus || !ACTIVE_UPDATE_STATES.has(res.updateStatus.state)) {
          setApplyInProgress(false);
          setWaitingRestart(false);
          initialBootIdRef.current = null;
          applyStartedAtRef.current = null;
        }
      }
      if (res.message) {
        setNotice({ text: res.message, isError: !res.ok });
      }
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "updateStatus"] });
    },
    onError: (err, variables) => {
      if (variables.action === "update_apply") {
        setApplyInProgress(false);
        setWaitingRestart(false);
        initialBootIdRef.current = null;
        applyStartedAtRef.current = null;
      }
      setNotice({ text: err instanceof Error ? err.message : "更新操作失败", isError: true });
    },
  });

  const status = localStatus ?? statusQuery.data?.updateStatus ?? null;
  const active = Boolean(status && ACTIVE_UPDATE_STATES.has(status.state));
  const isBusy = updateMutation.isPending || active || applyInProgress || waitingRestart;
  const canCancel = Boolean(status && !waitingRestart && CANCELLABLE_UPDATE_STATES.has(status.state));
  const check = status?.lastCheck ?? null;
  const pct =
    status?.progressPercent !== null && status?.progressPercent !== undefined && Number.isFinite(status.progressPercent)
      ? Math.max(0, Math.min(100, status.progressPercent))
      : null;

  return (
    <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
        <View style={{ gap: 2 }}>
          <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
            软件更新 {status ? `· ${formatUpdateVersion(status.currentVersion)}` : ""}
          </Text>
          {status ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              {status.installMode === "ReleaseBundle" ? "预编译自包含包" : "Git 源码模式"}
              {status.currentCommit ? ` · ${status.currentCommit.slice(0, 8)}` : ""}
              {status.installMode === "GitSource" && status.gitBranch
                ? ` · ${status.gitBranch}${status.gitUpstream ? ` → ${status.gitUpstream}` : ""}`
                : ""}
            </Text>
          ) : null}
        </View>
        <BoardButton
          label={updateMutation.isPending && updateMutation.variables?.action === "update_check" ? "检查中..." : "检查更新"}
          size="xs"
          disabled={isBusy}
          theme={theme}
          onPress={() => {
            setNotice(null);
            updateMutation.mutate({ action: "update_check" });
          }}
        />
      </View>

      {status && status.installMode === "ReleaseBundle" ? (
        <Text style={{ color: colors.foregroundMuted, fontSize: 10 }} numberOfLines={2}>
          更新源：{status.effectiveFeedUrl || status.defaultFeedUrl || "默认 GitHub Releases"}
        </Text>
      ) : null}

      {status?.lastResult ? (
        <View
          style={{
            padding: 8,
            borderRadius: 6,
            backgroundColor: status.lastResult.rolledBack || !status.lastResult.succeeded ? "#ef444418" : "#22c55e18",
            borderWidth: 1,
            borderColor: status.lastResult.rolledBack || !status.lastResult.succeeded ? "#ef444466" : "#22c55e66",
            gap: 4,
          }}
        >
          <Text
            style={{
              color: status.lastResult.rolledBack || !status.lastResult.succeeded ? "#ef4444" : "#22c55e",
              fontSize: 11,
              fontWeight: "600",
            }}
          >
            {status.lastResult.rolledBack
              ? `上次更新失败并已回滚至 ${formatUpdateVersion(status.lastResult.fromVersion)}`
              : status.lastResult.succeeded
                ? `已更新：${formatUpdateVersion(status.lastResult.fromVersion)} → ${formatUpdateVersion(status.lastResult.toVersion)}`
                : "上次更新未完成"}
          </Text>
          {status.lastResult.message ? (
            <Text style={{ color: colors.foreground, fontSize: 11 }}>{status.lastResult.message}</Text>
          ) : null}
          <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
            <BoardButton
              label="知道了"
              size="xs"
              disabled={updateMutation.isPending}
              theme={theme}
              onPress={() => updateMutation.mutate({ action: "update_dismiss_result" })}
            />
          </View>
        </View>
      ) : null}

      {notice ? (
        <Text style={{ color: notice.isError ? "#ef4444" : "#22c55e", fontSize: 11 }}>{notice.text}</Text>
      ) : null}

      {status?.state === "Failed" && status.errorMessage ? (
        <Text style={{ color: "#ef4444", fontSize: 11 }}>更新失败：{status.errorMessage}</Text>
      ) : null}

      {active || waitingRestart ? (
        <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface1, borderWidth: 1, borderColor: colors.border, gap: 5 }}>
          <Text style={{ color: colors.foreground, fontSize: 11, fontWeight: "600" }}>
            {waitingRestart || status?.state === "Switching"
              ? "新版服务正在重启，预计 2~10 秒自动重连..."
              : status?.stageMessage || "正在更新..."}
          </Text>
          <View style={{ height: 6, borderRadius: 3, backgroundColor: colors.surface0, overflow: "hidden" }}>
            <View
              style={{
                width: `${pct !== null ? Math.max(4, pct) : 100}%`,
                height: "100%",
                backgroundColor: waitingRestart || status?.state === "Switching" ? "#06b6d4" : "#3b82f6",
              }}
            />
          </View>
          {status?.state === "Downloading" ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
              {formatUpdateBytes(status.downloadedBytes)}
              {status.totalBytes ? ` / ${formatUpdateBytes(status.totalBytes)}` : ""}
              {pct !== null ? ` (${Math.round(pct)}%)` : ""}
            </Text>
          ) : null}
          {canCancel ? (
            <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
              <BoardButton
                label="取消更新"
                size="xs"
                disabled={updateMutation.isPending}
                theme={theme}
                onPress={() => updateMutation.mutate({ action: "update_cancel" })}
              />
            </View>
          ) : null}
        </View>
      ) : null}

      {check && !waitingRestart && status?.state !== "Switching" ? (
        check.hasUpdate ? (
          <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface1, borderWidth: 1, borderColor: colors.border, gap: 6 }}>
            <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "600" }}>
              发现新版本：{formatUpdateVersion(check.currentVersion)} → {formatUpdateVersion(check.latestVersion)}
              {check.assetSizeBytes ? ` (${formatUpdateBytes(check.assetSizeBytes)})` : ""}
            </Text>
            {check.releaseNotes ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11, lineHeight: 16 }} numberOfLines={8}>
                {check.releaseNotes}
              </Text>
            ) : null}
            {status && (status.activeMergeCount > 0 || status.activeTestCount > 0) ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                当前有 {status.activeMergeCount} 个在途合并、{status.activeTestCount} 个在途测试，默认等待排空后切换。
              </Text>
            ) : null}
            {!check.canApply ? (
              <Text style={{ color: "#f59e0b", fontSize: 11 }}>
                ⚠ 暂不可自动更新：{check.blockedReason || "工作区状态不满足更新条件"}
              </Text>
            ) : (
              <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                <ChipButton
                  label={forceDuringMerge ? "☑ 强制立即切换" : "☐ 等待在途队列排空"}
                  active={forceDuringMerge}
                  theme={theme}
                  onPress={() => setForceDuringMerge((v) => !v)}
                />
                <BoardButton
                  label="一键下载并热更新"
                  variant="primary"
                  size="xs"
                  disabled={isBusy}
                  theme={theme}
                  onPress={() => {
                    if (status) initialBootIdRef.current = status.bootId;
                    applyStartedAtRef.current = Date.now();
                    setNotice(null);
                    updateMutation.mutate({ action: "update_apply", forceDuringMerge });
                  }}
                />
              </View>
            )}
          </View>
        ) : (
          <Text style={{ color: "#22c55e", fontSize: 11 }}>
            ✓ 当前已是最新版本（{formatUpdateVersion(check.currentVersion)}）
          </Text>
        )
      ) : !active && !waitingRestart ? (
        <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
          点击「检查更新」手动查询最新版本（不在后台静默请求外网）。
        </Text>
      ) : null}
    </View>
  );
}

export function SoftwareUpdatePanel({
  theme,
  onClose,
}: {
  theme: PluginScreenProps["theme"];
  onClose: () => void;
}) {
  return (
    <PanelContainer title="软件更新" subtitle="手动检查版本并一键热更新 AgentBoard 服务" theme={theme} onClose={onClose}>
      <SoftwareUpdateCard theme={theme} />
    </PanelContainer>
  );
}

/* ===================== 7.6 系统控制面板（重启 / 关闭） ===================== */
export function SystemControlPanel({
  theme,
  onClose,
}: {
  theme: PluginScreenProps["theme"];
  onClose: () => void;
}) {
  const colors = theme.colors;
  const queryClient = useQueryClient();
  const queryRpc = useRpc(queryBoardDataRpc);
  const actionRpc = useRpc(runBoardActionRpc);

  const [confirming, setConfirming] = useState<"restart" | "shutdown" | null>(null);
  const [waitingRestart, setWaitingRestart] = useState(false);
  const [stoppedNotice, setStoppedNotice] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const initialBootIdRef = useRef<string | null>(null);

  const statusQuery = useQuery({
    queryKey: ["agent-board", "system-status"],
    queryFn: () => queryRpc({ kind: "system_status" }),
    refetchInterval: waitingRestart ? 800 : false,
    retry: false,
  });

  const status = statusQuery.data?.ok ? (statusQuery.data.systemStatus ?? null) : null;

  useEffect(() => {
    const fetched = statusQuery.data?.ok ? statusQuery.data.systemStatus : null;
    if (!fetched) return;
    if (waitingRestart && initialBootIdRef.current && fetched.bootId && fetched.bootId !== initialBootIdRef.current) {
      setWaitingRestart(false);
      initialBootIdRef.current = null;
      setNotice({ ok: true, text: `AgentBoard 已重启完成（PID ${fetched.pid}）。` });
      void queryClient.invalidateQueries({ queryKey: ["agent-board"] });
    }
  }, [statusQuery.data, waitingRestart, queryClient]);

  const controlMutation = useMutation({
    mutationFn: (payload: ActionPayload) => actionRpc(payload),
    onSuccess: (res, vars) => {
      setConfirming(null);
      setNotice({ ok: res.ok, text: res.message });
      if (!res.ok) return;
      if (vars.action === "system_restart") {
        setStoppedNotice(false);
        setWaitingRestart(true);
      } else if (vars.action === "system_shutdown") {
        setWaitingRestart(false);
        setStoppedNotice(true);
        void queryClient.invalidateQueries({ queryKey: ["agent-board"] });
      }
    },
    onError: (err) => {
      setConfirming(null);
      setNotice({ ok: false, text: err instanceof Error ? err.message : "系统控制请求失败" });
    },
  });

  const busy = controlMutation.isPending || waitingRestart || Boolean(status?.isUpdating);

  return (
    <PanelContainer title="系统控制" subtitle="查看服务运行状态，重启或关闭本地 AgentBoard 服务" theme={theme} onClose={onClose}>
      <View style={{ gap: 8 }}>
        {status ? (
          <View
            style={{
              padding: 10,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: colors.border,
              backgroundColor: colors.surface1,
              gap: 4,
            }}
          >
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
              <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
                {formatUpdateVersion(status.version)} · {status.isDaemon ? "后台守护" : "前台运行"} · {status.installMode === "ReleaseBundle" ? "发行包" : "源码模式"}
              </Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>PID {status.pid}</Text>
            </View>
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              监听：{status.serverUrl} · 已加载仓库：{status.loadedRepositoryCount} 个
            </Text>
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              活跃负载：{status.runningTaskCount} 进行中工单 · {status.activeMergeCount} 在途合并 · {status.activeTestCount} 在途测试
            </Text>
          </View>
        ) : statusQuery.isFetching ? (
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>正在读取系统状态...</Text>
        ) : (
          <Text style={{ color: "#ef4444", fontSize: 11 }}>
            {statusQuery.data?.error || "当前无法连接到 AgentBoard 服务。"}
          </Text>
        )}

        {status?.isUpdating ? (
          <Text style={{ color: "#f59e0b", fontSize: 11 }}>
            ⚠ 正在执行软件更新，已暂时禁用重启与关闭操作。
          </Text>
        ) : null}

        {waitingRestart ? (
          <View style={{ padding: 8, borderRadius: 6, backgroundColor: "#06b6d418", borderWidth: 1, borderColor: "#06b6d455" }}>
            <Text style={{ color: "#06b6d4", fontSize: 11, fontWeight: "600" }}>
              ⟳ 正在重启 AgentBoard 服务，等待新实例上线并自动重连...
            </Text>
          </View>
        ) : null}

        {stoppedNotice ? (
          <View style={{ padding: 8, borderRadius: 6, backgroundColor: "#f59e0b18", borderWidth: 1, borderColor: "#f59e0b55", gap: 4 }}>
            <Text style={{ color: "#f59e0b", fontSize: 11, fontWeight: "600" }}>
              AgentBoard 服务已发送关闭指令。重新启动服务后可点击「刷新状态」恢复。
            </Text>
          </View>
        ) : null}

        {notice ? (
          <Text style={{ color: notice.ok ? "#22c55e" : "#ef4444", fontSize: 11 }}>{notice.text}</Text>
        ) : null}

        {confirming ? (
          <View
            style={{
              padding: 10,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: confirming === "shutdown" ? "#ef444466" : "#f59e0b66",
              backgroundColor: confirming === "shutdown" ? "#ef444412" : "#f59e0b12",
              gap: 8,
            }}
          >
            <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "600" }}>
              {confirming === "restart"
                ? "确认重启 AgentBoard 后台服务？服务将在数秒内重新上线。"
                : "确认关闭 AgentBoard 后台服务？关闭后看板将离线直到再次启动。"}
            </Text>
            <View style={{ flexDirection: "row", gap: 6 }}>
              <BoardButton
                label={confirming === "restart" ? "确认重启" : "确认关闭"}
                variant={confirming === "shutdown" ? "danger" : "primary"}
                size="xs"
                disabled={busy}
                theme={theme}
                onPress={() => {
                  if (confirming === "restart" && status) {
                    initialBootIdRef.current = status.bootId;
                  }
                  controlMutation.mutate({
                    action: confirming === "restart" ? "system_restart" : "system_shutdown",
                  });
                }}
              />
              <BoardButton label="取消" size="xs" theme={theme} onPress={() => setConfirming(null)} />
            </View>
          </View>
        ) : (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            <BoardButton
              label="重启 AgentBoard"
              variant="primary"
              size="xs"
              disabled={busy || !status}
              theme={theme}
              onPress={() => {
                setNotice(null);
                setConfirming("restart");
              }}
            />
            <BoardButton
              label="关闭 AgentBoard"
              variant="danger"
              size="xs"
              disabled={busy || !status}
              theme={theme}
              onPress={() => {
                setNotice(null);
                setConfirming("shutdown");
              }}
            />
            <BoardButton
              label={statusQuery.isFetching ? "刷新中..." : "刷新状态"}
              size="xs"
              disabled={statusQuery.isFetching || waitingRestart}
              theme={theme}
              onPress={() => {
                setStoppedNotice(false);
                void statusQuery.refetch();
                void queryClient.invalidateQueries({ queryKey: ["agent-board"] });
              }}
            />
          </View>
        )}
      </View>
    </PanelContainer>
  );
}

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

function StepperBox({
  label,
  valueText,
  canDec,
  canInc,
  busy,
  theme,
  onDec,
  onInc,
}: {
  label: string;
  valueText: string;
  canDec: boolean;
  canInc: boolean;
  busy: boolean;
  theme: PluginScreenProps["theme"];
  onDec: () => void;
  onInc: () => void;
}) {
  const colors = theme.colors;
  return (
    <View
      style={{
        minWidth: 145,
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: colors.surface0,
        borderWidth: 1,
        borderColor: colors.border,
        gap: 4,
      }}
    >
      <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>{label}</Text>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <BoardButton label="-" size="xs" disabled={busy || !canDec} theme={theme} onPress={onDec} />
        <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "700" }}>{valueText}</Text>
        <BoardButton label="+" size="xs" disabled={busy || !canInc} theme={theme} onPress={onInc} />
      </View>
    </View>
  );
}

/* ===================== 9. 轻量活跃流程 (session_local) 面板 ===================== */
export function SessionLocalWorkflowsPanel({
  theme,
  busy,
  presetWorkflowId,
  onAction,
  onClose,
}: {
  theme: PluginScreenProps["theme"];
  busy: boolean;
  presetWorkflowId?: string | null;
  onAction: (payload: ActionPayload, onDone?: () => void) => void;
  onClose: () => void;
}) {
  const colors = theme.colors;
  const inputStyle = getInputStyle(theme);
  const queryClient = useQueryClient();
  const runQuery = useRpc(queryBoardDataRpc);

  const [activeOnly, setActiveOnly] = useState(false);
  const [selectedRunId, setSelectedRunId] = useState<string | null>(null);
  const [launchOpen, setLaunchOpen] = useState(Boolean(presetWorkflowId));
  const [launchWfId, setLaunchWfId] = useState(presetWorkflowId ?? "");
  const [launchInputs, setLaunchInputs] = useState<Record<string, string>>({});
  const [approvalNote, setApprovalNote] = useState("");
  const [approvalNoteError, setApprovalNoteError] = useState<string | null>(null);
  const [expandedStepId, setExpandedStepId] = useState<string | null>(null);

  useEffect(() => {
    if (presetWorkflowId) {
      setLaunchOpen(true);
      setLaunchWfId(presetWorkflowId);
      setLaunchInputs({});
    }
  }, [presetWorkflowId]);

  const runsQuery = useQuery({
    queryKey: ["agentboard", "sessionLocalRuns", activeOnly],
    queryFn: () => runQuery({ kind: "workflow-runs", carrier: "session_local", activeOnly, limit: 50 }),
    refetchInterval: 4000,
  });
  const runs = runsQuery.data?.workflowRuns ?? [];
  const effectiveSelectedRunId =
    selectedRunId && runs.some((r) => r.runId === selectedRunId)
      ? selectedRunId
      : (runs.find((r) => !r.isTerminal)?.runId ?? runs[0]?.runId ?? null);

  useEffect(() => {
    setExpandedStepId(null);
  }, [effectiveSelectedRunId]);

  const detailQuery = useQuery({
    queryKey: ["agentboard", "workflowRun", effectiveSelectedRunId ?? ""],
    queryFn: () => runQuery({ kind: "workflow-run", runId: effectiveSelectedRunId! }),
    enabled: Boolean(effectiveSelectedRunId),
    refetchInterval: 4000,
  });
  const detail = detailQuery.data?.workflowRun ?? null;
  const isWaitingApproval = Boolean(
    detail && (detail.run.waitingApproval || detail.run.status === "WaitingApproval"),
  );

  const traceQuery = useQuery({
    queryKey: ["agentboard", "workflowTrace", effectiveSelectedRunId ?? ""],
    queryFn: () => runQuery({ kind: "workflow-trace", runId: effectiveSelectedRunId! }),
    enabled: Boolean(effectiveSelectedRunId && expandedStepId),
    refetchInterval: expandedStepId && detail && !detail.run.isTerminal ? 4000 : false,
  });

  const analyticsQuery = useQuery({
    queryKey: ["agentboard", "workflowAnalyticsRun", effectiveSelectedRunId ?? ""],
    queryFn: () => runQuery({ kind: "workflow-analytics", runId: effectiveSelectedRunId!, includeRounds: true }),
    enabled: Boolean(effectiveSelectedRunId),
    refetchInterval: detail && !detail.run.isTerminal ? 8000 : false,
  });
  const analytics = analyticsQuery.data?.workflowAnalytics ?? null;

  const detailValidateQuery = useQuery({
    queryKey: ["agentboard", "workflowValidate", detail?.run.workflowId ?? ""],
    queryFn: () => runQuery({ kind: "workflow-validate", workflowId: detail!.run.workflowId }),
    enabled: Boolean(detail?.run.workflowId),
  });
  const detailPreview = detailValidateQuery.data?.workflowValidation?.preview ?? null;

  const approvalQuery = useQuery({
    queryKey: [
      "agentboard",
      "workflowApproval",
      effectiveSelectedRunId ?? "",
      detail?.run.currentExecutionId ?? detail?.run.currentStepId ?? "",
    ],
    queryFn: () => runQuery({ kind: "workflow-approval", runId: effectiveSelectedRunId! }),
    enabled: Boolean(effectiveSelectedRunId && isWaitingApproval && !detail?.pendingApproval?.approvalNonce),
  });
  const pendingApproval = detail?.pendingApproval ?? approvalQuery.data?.workflowApproval ?? null;

  const workflowsQuery = useQuery({
    queryKey: ["agentboard", "workflows"],
    queryFn: () => runQuery({ kind: "workflows", workflowKind: "workflow" }),
    enabled: launchOpen,
  });
  const compatibleWorkflows = (workflowsQuery.data?.workflows ?? []).filter((w) => !w.hasCommandVerify);

  const launchItemQuery = useQuery({
    queryKey: ["agentboard", "workflowItem", launchWfId],
    queryFn: () => runQuery({ kind: "workflow-item", workflowId: launchWfId }),
    enabled: launchOpen && launchWfId.trim().length > 0,
  });
  const launchSpecs = resolveWorkflowInputs(launchItemQuery.data?.workflowItem);

  const stepProgressNodes = useMemo(
    () => buildStepProgressNodes(detailPreview, detail?.executions ?? [], detail?.run.currentStepId),
    [detail, detailPreview],
  );

  const activeParallelNode = useMemo(() => {
    if (!detail?.run.currentStepId) return null;
    return (
      stepProgressNodes.find(
        (n) =>
          n.id === detail.run.currentStepId &&
          (n.kind === "Parallel" || (n.branchIds?.length ?? 0) > 0),
      ) ?? null
    );
  }, [stepProgressNodes, detail?.run.currentStepId]);

  const activeParallelBranches = useMemo(() => {
    if (!activeParallelNode) return [];
    return resolveParallelBranchStates(activeParallelNode, detail?.executions ?? []);
  }, [activeParallelNode, detail?.executions]);

  const refreshLocalRuns = () => {
    void queryClient.invalidateQueries({ queryKey: ["agentboard", "sessionLocalRuns"] });
    void queryClient.invalidateQueries({ queryKey: ["agentboard", "sessionLocalBadge"] });
    if (effectiveSelectedRunId) {
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "workflowRun", effectiveSelectedRunId] });
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "workflowTrace", effectiveSelectedRunId] });
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "workflowAnalyticsRun", effectiveSelectedRunId] });
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "workflowApproval", effectiveSelectedRunId] });
    }
  };

  return (
    <PanelContainer
      title="轻量活跃流程 (session_local · wfl_*)"
      subtitle="零仓库模式亦可见，支持查看进度与人工审批"
      theme={theme}
      onClose={onClose}
      headerRight={
        <View style={{ flexDirection: "row", gap: 6 }}>
          <ChipButton
            label={activeOnly ? "仅看活跃" : "全部记录"}
            active={activeOnly}
            theme={theme}
            onPress={() => setActiveOnly((v) => !v)}
          />
          <BoardButton
            label={launchOpen ? "收起启动" : "+ 启动轻量流程"}
            variant="primary"
            size="xs"
            theme={theme}
            onPress={() => setLaunchOpen((v) => !v)}
          />
          <BoardButton label="刷新" size="xs" theme={theme} onPress={refreshLocalRuns} />
        </View>
      }
    >
      {launchOpen ? (
        <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
          <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>启动 session_local 轻量工作流</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            {compatibleWorkflows.map((wf) => (
              <ChipButton
                key={wf.canonicalRef}
                label={`${wf.name || wf.bareId} (${wf.canonicalRef})`}
                active={launchWfId === wf.canonicalRef}
                theme={theme}
                onPress={() => {
                  setLaunchWfId(wf.canonicalRef);
                  setLaunchInputs({});
                }}
              />
            ))}
          </View>
          <TextInput
            value={launchWfId}
            onChangeText={(next) => {
              setLaunchWfId(next);
              setLaunchInputs({});
            }}
            placeholder="工作流引用，如 builtin:independent-review-loop 或 builtin:plan-review-implement"
            placeholderTextColor={colors.foregroundMuted}
            style={inputStyle}
          />
          {launchSpecs.length > 0 ? (
            <View style={{ gap: 6 }}>
              {launchSpecs.map((spec) => (
                <View key={spec.name} style={{ gap: 3 }}>
                  <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                    {spec.name}{spec.required ? " *" : ""} ({spec.type || "string"})
                    {spec.description ? ` · ${spec.description}` : ""}
                  </Text>
                  <TextInput
                    value={launchInputs[spec.name] ?? spec.defaultValue ?? ""}
                    onChangeText={(val) => setLaunchInputs((prev) => ({ ...prev, [spec.name]: val }))}
                    placeholder={spec.defaultValue ?? `输入 ${spec.name}`}
                    placeholderTextColor={colors.foregroundMuted}
                    style={inputStyle}
                  />
                </View>
              ))}
            </View>
          ) : null}
          <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 6 }}>
            <BoardButton label="取消" size="xs" theme={theme} onPress={() => setLaunchOpen(false)} />
            <BoardButton
              label="启动 wfl_* 运行"
              variant="primary"
              size="xs"
              disabled={busy || !launchWfId.trim()}
              theme={theme}
              onPress={() => {
                const merged: Record<string, string> = {};
                for (const spec of launchSpecs) {
                  const v = launchInputs[spec.name] ?? spec.defaultValue;
                  if (v !== undefined && v !== "") merged[spec.name] = v;
                }
                for (const [k, v] of Object.entries(launchInputs)) {
                  if (v !== "") merged[k] = v;
                }
                onAction(
                  { action: "workflow-start-local", workflowId: launchWfId.trim(), workflowInputs: merged },
                  () => {
                    setLaunchOpen(false);
                    refreshLocalRuns();
                  },
                );
              }}
            />
          </View>
        </View>
      ) : null}

      {runs.length === 0 ? (
        <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>
          {runsQuery.isLoading ? "正在加载 session_local 流程…" : "暂无 session_local 工作流运行记录。"}
        </Text>
      ) : (
        <View style={{ gap: 6 }}>
          {runs.map((r) => {
            const active = r.runId === effectiveSelectedRunId;
            const waiting = r.waitingApproval || r.status === "WaitingApproval";
            return (
              <Pressable
                key={r.runId}
                accessibilityRole="button"
                onPress={() => setSelectedRunId(r.runId)}
                style={{
                  padding: 8,
                  borderRadius: 6,
                  backgroundColor: colors.surface0,
                  borderWidth: active ? 1.5 : 1,
                  borderColor: waiting ? "#f59e0b" : active ? colors.foreground : colors.border,
                  gap: 3,
                }}
              >
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700", flex: 1 }}>
                    {waiting ? "⏳ " : ""}
                    {r.workflowName || formatShortWorkflowRef(r.workflowId)} ({r.runId})
                  </Text>
                  <Text style={{ color: waiting ? "#d97706" : colors.foregroundMuted, fontSize: 11, fontWeight: "600" }}>
                    {r.status}
                  </Text>
                </View>
                <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                  模板：{r.workflowId} · 步数 {r.totalStepsExecuted}
                  {r.currentStepId ? ` · 当前：${r.currentStepId}` : ""}
                  {r.updatedAtUtc ? ` · ${formatShortTime(r.updatedAtUtc)}` : ""}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}

      {detail ? (
        <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700", flex: 1 }}>
              运行详情 · {detail.run.runId} ({detail.run.status}) · 步数 {detail.run.totalStepsExecuted}/
              {detail.maxTotalSteps || detailPreview?.maxTotalSteps || 50}
            </Text>
            {!detail.run.isTerminal ? (
              <BoardButton
                label="取消运行"
                variant="danger"
                size="xs"
                disabled={busy}
                theme={theme}
                onPress={() =>
                  onAction(
                    { action: "workflow-cancel-local", runId: detail.run.runId },
                    refreshLocalRuns,
                  )
                }
              />
            ) : null}
          </View>

          {detail.run.lastError ? (
            <Text style={{ color: "#ef4444", fontSize: 11 }}>错误：{detail.run.lastError}</Text>
          ) : null}
          {detail.run.outcomeSummary ? (
            <Text style={{ color: colors.foreground, fontSize: 11 }}>摘要：{detail.run.outcomeSummary}</Text>
          ) : null}

          {isWaitingApproval ? (
            <View style={{ padding: 10, borderRadius: 8, backgroundColor: "#f59e0b18", borderWidth: 1.5, borderColor: "#f59e0b", gap: 6 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
                <Text style={{ color: "#d97706", fontSize: 12, fontWeight: "700" }}>
                  ⚠ 人工审批关卡 · {pendingApproval?.stepId ?? detail.run.currentStepId ?? "approval"}
                </Text>
                {pendingApproval?.requireNoteOnReject ? (
                  <Text style={{ color: "#d97706", fontSize: 10, fontWeight: "700" }}>[驳回必填说明]</Text>
                ) : null}
              </View>
              <Text style={{ color: colors.foreground, fontSize: 12 }}>
                {pendingApproval?.prompt || detail.currentPrompt?.prompt || "请审阅当前轻量工作流阶段输出后决定批准或驳回。"}
              </Text>
              <TextInput
                value={approvalNote}
                onChangeText={(val) => {
                  setApprovalNote(val);
                  if (approvalNoteError) setApprovalNoteError(null);
                }}
                multiline
                numberOfLines={2}
                placeholder={
                  pendingApproval?.requireNoteOnReject
                    ? "填写审批意见（驳回时必须填写原因）..."
                    : "填写审批意见或驳回原因..."
                }
                placeholderTextColor={colors.foregroundMuted}
                style={{ ...inputStyle, minHeight: 48 }}
              />
              {approvalNoteError ? (
                <Text style={{ color: "#ef4444", fontSize: 11 }}>{approvalNoteError}</Text>
              ) : null}
              <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "flex-end", gap: 6 }}>
                {!pendingApproval?.approvalNonce ? (
                  <BoardButton label="刷新审批凭证" size="xs" theme={theme} onPress={() => void approvalQuery.refetch()} />
                ) : null}
                <BoardButton
                  label="✕ 驳回"
                  variant="danger"
                  size="xs"
                  disabled={busy || !pendingApproval?.approvalNonce}
                  theme={theme}
                  onPress={() => {
                    if (!pendingApproval?.approvalNonce) return;
                    const trimmedNote = approvalNote.trim();
                    if (pendingApproval.requireNoteOnReject && !trimmedNote) {
                      setApprovalNoteError("该审批步骤要求驳回时必须填写原因说明。");
                      return;
                    }
                    setApprovalNoteError(null);
                    onAction(
                      {
                        action: "workflow-approval",
                        runId: detail.run.runId,
                        approved: false,
                        approvalNonce: pendingApproval.approvalNonce,
                        note: trimmedNote || undefined,
                      },
                      () => {
                        setApprovalNote("");
                        refreshLocalRuns();
                      },
                    );
                  }}
                />
                <BoardButton
                  label="✓ 批准并继续"
                  variant="success"
                  size="xs"
                  disabled={busy || !pendingApproval?.approvalNonce}
                  theme={theme}
                  onPress={() => {
                    if (!pendingApproval?.approvalNonce) return;
                    setApprovalNoteError(null);
                    onAction(
                      {
                        action: "workflow-approval",
                        runId: detail.run.runId,
                        approved: true,
                        approvalNonce: pendingApproval.approvalNonce,
                        note: approvalNote.trim() || undefined,
                      },
                      () => {
                        setApprovalNote("");
                        refreshLocalRuns();
                      },
                    );
                  }}
                />
              </View>
            </View>
          ) : null}

          {/* 步骤进度条 */}
          {stepProgressNodes.length > 0 ? (
            <View style={{ gap: 5 }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11, fontWeight: "600" }}>步骤进度</Text>
              <WorkflowStepProgressStrip
                nodes={stepProgressNodes}
                executions={detail.executions}
                traceExecutions={traceQuery.data?.workflowTrace?.workflowStepExecutions}
                traceLoading={traceQuery.isLoading}
                currentStepId={detail.run.currentStepId}
                runStatus={detail.run.status}
                isWaitingApproval={isWaitingApproval}
                expandedStepId={expandedStepId}
                onToggleStep={(stepId) => setExpandedStepId((cur) => (cur === stepId ? null : stepId))}
                theme={theme}
              />
              {activeParallelBranches.length > 0 ? (
                <ParallelBranchStatusPanel
                  branches={activeParallelBranches}
                  title={`当前并行分支 · ${activeParallelNode?.label ?? activeParallelNode?.id ?? ""}`}
                  theme={theme}
                />
              ) : null}
            </View>
          ) : null}

          {analytics ? (
            <WorkflowRoundAnalyticsView analytics={analytics} theme={theme} />
          ) : null}

          {/* 当前步骤 Prompt 展示 */}
          {detail.currentPrompt && !detail.run.isTerminal ? (
            <View style={{ gap: 4, padding: 8, borderRadius: 6, backgroundColor: colors.surface1, borderWidth: 1, borderColor: colors.border }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                <Text style={{ color: colors.foreground, fontSize: 11, fontWeight: "700" }}>
                  当前步骤提示词 ({detail.currentPrompt.stepId ?? detail.run.currentStepId ?? "step"})
                </Text>
                {detail.currentPrompt.effectiveSessionMode ? (
                  <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                    {detail.currentPrompt.effectiveSessionMode}
                  </Text>
                ) : null}
              </View>
              <Text style={{ color: colors.foreground, fontSize: 11 }} selectable>
                {detail.currentPrompt.fullPrompt || detail.currentPrompt.prompt || "（当前步骤为服务端自动执行或等待中）"}
              </Text>
            </View>
          ) : null}

          <View style={{ gap: 4 }}>
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              执行历史 ({detail.executions.length})
              {Object.entries(detail.run.loopDomainIterations).length > 0
                ? ` · 循环：${Object.entries(detail.run.loopDomainIterations).map(([k, v]) => `${k}:${v}`).join(", ")}`
                : ""}
            </Text>
            {detail.executions.slice(-8).reverse().map((ex) => {
              const st = getStepStatusStyle(ex.status);
              return (
                <View key={ex.executionId} style={{ padding: 6, borderRadius: 6, backgroundColor: colors.surface1, gap: 2 }}>
                  <Text style={{ color: st.color, fontSize: 11, fontWeight: "600" }}>
                    {st.icon} {ex.stepId} ({ex.stepKind}) · #{ex.globalAttempt}
                    {ex.loopIteration > 0 ? `/循环#${ex.loopIteration}` : ""}
                    {ex.verdict ? ` · ${ex.verdict}` : ""}
                    {ex.nextStepId ? ` → ${ex.nextStepId}` : ""}
                  </Text>
                  {ex.error || ex.summary ? (
                    <Text style={{ color: colors.foregroundMuted, fontSize: 11 }} numberOfLines={2}>
                      {ex.error || ex.summary}
                    </Text>
                  ) : null}
                </View>
              );
            })}
          </View>
        </View>
      ) : null}
    </PanelContainer>
  );
}

/* ===================== 10. 只读流程库浏览与步骤图预览面板 ===================== */
export function WorkflowLibraryPanel({
  theme,
  serverUrl,
  onStartSessionLocal,
  onClose,
}: {
  theme: PluginScreenProps["theme"];
  serverUrl?: string;
  onStartSessionLocal?: (workflowId: string) => void;
  onClose: () => void;
}) {
  const colors = theme.colors;
  const inputStyle = getInputStyle(theme);
  const runQuery = useRpc(queryBoardDataRpc);

  const [layerFilter, setLayerFilter] = useState<string>("");
  const [kindFilter, setKindFilter] = useState<string>("");
  const [search, setSearch] = useState("");
  const [selectedRef, setSelectedRef] = useState<string | null>(null);
  const [inspectorTab, setInspectorTab] = useState<"graph" | "mermaid" | "yaml" | "analytics">("graph");

  const systemStatusQuery = useQuery({
    queryKey: ["agentboard", "systemStatusForStudioUrl"],
    queryFn: () => runQuery({ kind: "system_status" }),
    enabled: !serverUrl,
  });
  const baseServerUrl = (serverUrl || systemStatusQuery.data?.systemStatus?.serverUrl || "http://127.0.0.1:18490").replace(/\/+$/, "");
  const buildStudioUrl = (wfRef?: string | null) =>
    wfRef
      ? `${baseServerUrl}/#view=workflows&ref=${encodeURIComponent(wfRef)}`
      : `${baseServerUrl}/#view=workflows`;

  const listQuery = useQuery({
    queryKey: ["agentboard", "workflowLibrary", "all"],
    queryFn: () => runQuery({ kind: "workflows", includeShadowed: false }),
  });

  const allWorkflows = listQuery.data?.workflows ?? [];
  const filteredWorkflows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allWorkflows.filter((w) => {
      if (layerFilter && w.layer.toLowerCase() !== layerFilter.toLowerCase()) return false;
      if (kindFilter && w.kind.toLowerCase() !== kindFilter.toLowerCase()) return false;
      if (!q) return true;
      return (
        w.canonicalRef.toLowerCase().includes(q) ||
        w.bareId.toLowerCase().includes(q) ||
        w.name.toLowerCase().includes(q) ||
        w.description.toLowerCase().includes(q)
      );
    });
  }, [allWorkflows, layerFilter, kindFilter, search]);

  const effectiveRef =
    selectedRef && filteredWorkflows.some((w) => w.canonicalRef === selectedRef)
      ? selectedRef
      : (filteredWorkflows[0]?.canonicalRef ?? null);
  const selectedSummary = filteredWorkflows.find((w) => w.canonicalRef === effectiveRef) ?? null;

  const itemQuery = useQuery({
    queryKey: ["agentboard", "workflowItem", effectiveRef ?? ""],
    queryFn: () => runQuery({ kind: "workflow-item", workflowId: effectiveRef! }),
    enabled: Boolean(effectiveRef),
  });

  const previewQuery = useQuery({
    queryKey: ["agentboard", "workflowPreview", effectiveRef ?? ""],
    queryFn: () => runQuery({ kind: "workflow-preview", workflowId: effectiveRef! }),
    enabled: Boolean(effectiveRef),
  });

  const libraryAnalyticsQuery = useQuery({
    queryKey: ["agentboard", "workflowLibraryAnalytics", effectiveRef ?? ""],
    queryFn: () =>
      runQuery({
        kind: "workflow-analytics",
        workflowId: effectiveRef!,
        carrier: "all",
        includeRounds: true,
        limit: 30,
      }),
    enabled: Boolean(effectiveRef && inspectorTab === "analytics"),
  });

  const item = itemQuery.data?.workflowItem ?? null;
  const preview = previewQuery.data?.workflowPreview ?? null;
  const graph = preview?.graph ?? item?.preview ?? null;

  const subflowRefs = useMemo(() => {
    const refs = new Set<string>();
    for (const d of graph?.subflowDomains ?? []) {
      if (d.subflowRef) refs.add(d.subflowRef);
    }
    return [...refs].sort();
  }, [graph?.subflowDomains]);

  const subflowDefsQuery = useQuery({
    queryKey: ["agentboard", "workflowSubflowDefs", subflowRefs.join(",")],
    queryFn: async () => {
      const entries = await Promise.all(
        subflowRefs.map(async (ref) => {
          const res = await runQuery({ kind: "workflow-item", workflowId: ref });
          return [ref, res.workflowItem?.definition ?? null] as const;
        }),
      );
      const map: Record<string, WorkflowDefinition | null> = {};
      for (const [ref, def] of entries) {
        map[ref] = def;
      }
      return map;
    },
    enabled: subflowRefs.length > 0,
  });

  return (
    <PanelContainer
      title="工作流模板库 (只读预览)"
      subtitle={`共 ${allWorkflows.length} 个模板（repo > global > builtin）`}
      theme={theme}
      onClose={onClose}
      headerRight={
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          <BoardButton
            label="在 Web Studio 中可视化编辑"
            variant="primary"
            size="xs"
            theme={theme}
            onPress={() => void openExternal(buildStudioUrl(effectiveRef))}
          />
          <BoardButton label="刷新" size="xs" theme={theme} onPress={() => void listQuery.refetch()} />
        </View>
      }
    >
      <View style={{ gap: 6 }}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="搜索模板 ID、名称或描述..."
          placeholderTextColor={colors.foregroundMuted}
          style={inputStyle}
        />
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          {(
            [
              { key: "", label: "全部层级" },
              { key: "Builtin", label: "内置" },
              { key: "Global", label: "全局" },
              { key: "Repo", label: "仓库" },
            ] as const
          ).map((opt) => (
            <ChipButton
              key={opt.key || "all-layer"}
              label={opt.label}
              active={layerFilter === opt.key}
              theme={theme}
              onPress={() => setLayerFilter(opt.key)}
            />
          ))}
          {(
            [
              { key: "", label: "全部类型" },
              { key: "Workflow", label: "主流程" },
              { key: "Subflow", label: "子流程" },
            ] as const
          ).map((opt) => (
            <ChipButton
              key={opt.key || "all-kind"}
              label={opt.label}
              active={kindFilter === opt.key}
              theme={theme}
              onPress={() => setKindFilter(opt.key)}
            />
          ))}
        </View>
      </View>

      {filteredWorkflows.length === 0 ? (
        <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>
          {listQuery.isLoading ? "正在加载工作流模板库…" : "没有匹配的工作流模板。"}
        </Text>
      ) : (
        <View style={{ gap: 6 }}>
          {filteredWorkflows.map((w) => {
            const active = w.canonicalRef === effectiveRef;
            return (
              <Pressable
                key={w.canonicalRef}
                accessibilityRole="button"
                onPress={() => setSelectedRef(w.canonicalRef)}
                style={{
                  padding: 8,
                  borderRadius: 6,
                  backgroundColor: colors.surface0,
                  borderWidth: active ? 1.5 : 1,
                  borderColor: active ? colors.foreground : colors.border,
                  gap: 2,
                }}
              >
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                  <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700", flex: 1 }}>
                    {w.name || w.bareId}
                  </Text>
                  <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                    {w.layer} · {w.kind === "Subflow" ? "子流程" : "主流程"}
                    {w.hasCommandVerify ? " · command" : ""}
                  </Text>
                </View>
                <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>{w.canonicalRef}</Text>
                {w.description ? (
                  <Text style={{ color: colors.foregroundMuted, fontSize: 11 }} numberOfLines={2}>
                    {w.description}
                  </Text>
                ) : null}
              </Pressable>
            );
          })}
        </View>
      )}

      {effectiveRef && selectedSummary ? (
        <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "700" }}>
                {selectedSummary.name || selectedSummary.bareId} ({selectedSummary.canonicalRef})
              </Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                层级：{selectedSummary.layer} · {selectedSummary.isReadOnly ? "只读内置" : "自定义"}
                {selectedSummary.hasCommandVerify ? " · 含 verify(command)" : ""}
                {item?.hasComments ? " · 含 YAML 注释" : ""}
              </Text>
            </View>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
              <BoardButton
                label="在 Web Studio 中可视化编辑"
                size="xs"
                theme={theme}
                onPress={() => void openExternal(buildStudioUrl(effectiveRef))}
              />
              {onStartSessionLocal && selectedSummary.kind !== "Subflow" && !selectedSummary.hasCommandVerify ? (
                <BoardButton
                  label="▶ 轻量运行"
                  variant="primary"
                  size="xs"
                  theme={theme}
                  onPress={() => onStartSessionLocal(selectedSummary.canonicalRef)}
                />
              ) : null}
            </View>
          </View>

          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            <ChipButton label="展平步骤图" active={inspectorTab === "graph"} theme={theme} onPress={() => setInspectorTab("graph")} />
            <ChipButton label="Mermaid 源码" active={inspectorTab === "mermaid"} theme={theme} onPress={() => setInspectorTab("mermaid")} />
            <ChipButton label="YAML 定义" active={inspectorTab === "yaml"} theme={theme} onPress={() => setInspectorTab("yaml")} />
            <ChipButton label="分轮/运行统计" active={inspectorTab === "analytics"} theme={theme} onPress={() => setInspectorTab("analytics")} />
          </View>

          {preview?.diagnostics?.length ? (
            <View style={{ gap: 3, padding: 6, borderRadius: 6, backgroundColor: "#f59e0b18", borderWidth: 1, borderColor: "#f59e0b66" }}>
              {preview.diagnostics.map((d, idx) => (
                <Text key={`${d.code}-${idx}`} style={{ color: d.isWarning ? "#d97706" : "#ef4444", fontSize: 11 }}>
                  [{d.code}] {d.message}
                </Text>
              ))}
            </View>
          ) : null}

          {inspectorTab === "graph" ? (
            previewQuery.isLoading && !graph ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>正在生成展平步骤图…</Text>
            ) : graph ? (
              <WorkflowTopologyGraphView
                graph={graph}
                definition={item?.definition}
                subflowDefinitions={subflowDefsQuery.data}
                theme={theme}
              />
            ) : (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>暂无展平步骤图数据。</Text>
            )
          ) : inspectorTab === "mermaid" ? (
            <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface1 }}>
              <Text style={{ color: colors.foreground, fontSize: 11 }} selectable>
                {preview?.mermaid || graph?.mermaid || "// 暂无 Mermaid 流程图源码"}
              </Text>
            </View>
          ) : inspectorTab === "analytics" ? (
            libraryAnalyticsQuery.isLoading ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>正在加载分轮与运行统计…</Text>
            ) : libraryAnalyticsQuery.data?.workflowAnalytics ? (
              <WorkflowRoundAnalyticsView
                analytics={libraryAnalyticsQuery.data.workflowAnalytics}
                theme={theme}
                title="模板运行与分轮统计"
              />
            ) : (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                {libraryAnalyticsQuery.data?.error || "暂无统计数据。"}
              </Text>
            )
          ) : (
            <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface1, gap: 4 }}>
              {item?.hasComments ? (
                <Text style={{ color: "#d97706", fontSize: 10 }}>
                  注：该 YAML 包含注释（hasComments=true），可视化保存可能会规范化重排注释。
                </Text>
              ) : null}
              <Text style={{ color: colors.foreground, fontSize: 11 }} selectable>
                {itemQuery.isLoading ? "正在读取 YAML…" : (item?.yamlContent || "# 暂无 YAML 内容")}
              </Text>
            </View>
          )}
        </View>
      ) : null}
    </PanelContainer>
  );
}
