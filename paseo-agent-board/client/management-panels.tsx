import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import {
  type BoardSnapshotOutput,
  type BoardTag,
  type ScheduledTask,
  queryBoardDataRpc,
  type runBoardActionRpc,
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
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [kind, setKind] = useState<"Interval" | "Cron">("Interval");
  const [intervalMinutes, setIntervalMinutes] = useState("60");
  const [cronExpression, setCronExpression] = useState("0 9 * * *");
  const [titleTemplate, setTitleTemplate] = useState("[定时巡检] {date}");
  const [description, setDescription] = useState("");
  const [precheckCommand, setPrecheckCommand] = useState("");

  const openEdit = (sch: ScheduledTask) => {
    setEditingId(sch.id);
    setName(sch.name);
    setKind(sch.scheduleKind === "Cron" ? "Cron" : "Interval");
    setIntervalMinutes(String(sch.intervalMinutes));
    setCronExpression(sch.cronExpression ?? "0 9 * * *");
    setTitleTemplate(sch.taskTitleTemplate);
    setDescription(sch.taskDescription);
    setPrecheckCommand(sch.precheckCommand ?? "");
    setFormOpen(true);
  };

  const openNew = () => {
    setEditingId(null);
    setName("");
    setKind("Interval");
    setIntervalMinutes("60");
    setCronExpression("0 9 * * *");
    setTitleTemplate("[定时巡检] {date}");
    setDescription("");
    setPrecheckCommand("");
    setFormOpen(true);
  };

  const submitForm = () => {
    if (!name.trim() || !titleTemplate.trim()) return;
    const payload = {
      name: name.trim(),
      scheduleKind: kind,
      intervalMinutes: Math.max(1, Number(intervalMinutes) || 60),
      cronExpression: kind === "Cron" ? cronExpression.trim() : null,
      taskTitleTemplate: titleTemplate.trim(),
      taskDescription: description.trim(),
      precheckCommand: precheckCommand.trim() || null,
      adapterName: snapshot.defaultAdapter,
      model: snapshot.defaultModel,
      priority: 50,
      executionMode: "AutoImplement",
      autoMerge: snapshot.autoMergeByDefault,
      publishImmediately: true,
      enabled: true,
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
  const flatTags = buildFlatTagTree(snapshot.tags);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [color, setColor] = useState("#6366f1");
  const [description, setDescription] = useState("");
  const [defaultModel, setDefaultModel] = useState("");

  const startEdit = (tag: BoardTag) => {
    setEditingId(tag.id);
    setName(tag.name);
    setColor(tag.color || "#6366f1");
    setDescription(tag.description);
    setDefaultModel(tag.defaultModel ?? "");
  };

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setColor("#6366f1");
    setDescription("");
    setDefaultModel("");
  };

  const saveTag = () => {
    if (!name.trim()) return;
    const tagPayload = {
      name: name.trim(),
      color: color.trim() || "#6366f1",
      description: description.trim(),
      defaultModel: defaultModel.trim() || null,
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
              </Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 10 }} numberOfLines={1}>
                {repo.path} · 活跃 {repo.activeTaskCount} / 运行 {repo.runningTaskCount}
              </Text>
            </View>
            <View style={{ flexDirection: "row", gap: 6 }}>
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
