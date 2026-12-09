import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import {
  type BoardTask,
  type TaskCommitInspection,
  getTaskDetailRpc,
  queryBoardDataRpc,
  type runBoardActionRpc,
} from "../shared/board";
import {
  BoardButton,
  ChipButton,
  MESSAGE_KIND_LABELS,
  PanelContainer,
  STATUS_LABELS,
  StatusBadge,
  TagChip,
  formatShortTime,
  getInputStyle,
  shortHash,
} from "./ui-primitives";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

export function TaskDetailPanel({
  taskId,
  theme,
  compact,
  busy,
  navigation,
  onAction,
  onSelectTask,
  onEditTask,
  onCreateSubtask,
  onOpenTaskLogs,
  onClose,
}: {
  taskId: number;
  theme: PluginScreenProps["theme"];
  compact: boolean;
  busy: boolean;
  navigation?: PluginScreenProps["navigation"];
  onAction: (payload: ActionPayload, onDone?: () => void) => void;
  onSelectTask: (nextTaskId: number) => void;
  onEditTask: (task: BoardTask) => void;
  onCreateSubtask: (parentTaskId: number) => void;
  onOpenTaskLogs: (taskId: number) => void;
  onClose: () => void;
}) {
  const colors = theme.colors;
  const queryClient = useQueryClient();
  const fetchDetail = useRpc(getTaskDetailRpc);
  const runQuery = useRpc(queryBoardDataRpc);

  const [msgKind, setMsgKind] = useState<"Instruction" | "Question" | "Reply" | "Notice">("Instruction");
  const [msgContent, setMsgContent] = useState("");
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancelPolicy, setCancelPolicy] = useState<"KeepDependentsBlocked" | "DetachDependents" | "CancelDependents">("KeepDependentsBlocked");
  const [cancelCleanup, setCancelCleanup] = useState(true);

  const [commits, setCommits] = useState<TaskCommitInspection | null>(null);
  const [commitsLoading, setCommitsLoading] = useState(false);
  const [commitsError, setCommitsError] = useState<string | null>(null);

  const [activeDocPath, setActiveDocPath] = useState<string | null>(null);
  const [docContent, setDocContent] = useState("");
  const [docLoading, setDocLoading] = useState(false);
  const [docEditMode, setDocEditMode] = useState(false);
  const [newDocPath, setNewDocPath] = useState("plan.md");

  const detailQuery = useQuery({
    queryKey: ["agentboard", "taskDetail", taskId],
    queryFn: () => fetchDetail({ taskId }),
    refetchInterval: 5000,
  });

  const detail = detailQuery.data;
  const task = detail?.task ?? null;
  const inputStyle = getInputStyle(theme);

  const invalidateDetail = () => {
    void queryClient.invalidateQueries({ queryKey: ["agentboard", "taskDetail", taskId] });
  };

  const handleInspectCommits = async () => {
    setCommitsLoading(true);
    setCommitsError(null);
    try {
      const res = await runQuery({ kind: "commits", taskId });
      if (res.ok && res.commits) {
        setCommits(res.commits);
      } else {
        setCommitsError(res.error || "无法读取提交信息");
      }
    } catch (e) {
      setCommitsError(e instanceof Error ? e.message : "检查提交失败");
    } finally {
      setCommitsLoading(false);
    }
  };

  const handleOpenDoc = async (relativePath: string) => {
    setActiveDocPath(relativePath);
    setDocEditMode(false);
    setDocLoading(true);
    try {
      const res = await runQuery({ kind: "task-file", taskId, relativePath });
      setDocContent(res.ok ? (res.taskFileContent ?? "") : `读取失败：${res.error ?? "未知错误"}`);
    } catch (e) {
      setDocContent(e instanceof Error ? e.message : "读取失败");
    } finally {
      setDocLoading(false);
    }
  };

  const handleSaveDoc = () => {
    const path = (activeDocPath || newDocPath).trim();
    if (!path) return;
    onAction(
      {
        action: "write-task-file",
        taskId,
        relativePath: path,
        fileContent: docContent,
        markAsPlan: path.toLowerCase().endsWith("plan.md"),
        markAsWalkthrough: path.toLowerCase().endsWith("walkthrough.md"),
      },
      () => {
        setDocEditMode(false);
        invalidateDetail();
      },
    );
  };

  const handleSendMessage = () => {
    const text = msgContent.trim();
    if (!text) return;
    onAction(
      {
        action: "send-message",
        taskId,
        messageKind: msgKind,
        messageContent: text,
      },
      () => {
        setMsgContent("");
        invalidateDetail();
      },
    );
  };

  if (detailQuery.isLoading && !task) {
    return (
      <PanelContainer title={`工单 #${taskId}`} theme={theme} onClose={onClose}>
        <Text style={{ color: colors.foregroundMuted, fontSize: 13 }}>正在加载工单详情...</Text>
      </PanelContainer>
    );
  }

  if (!task || !detail?.ok) {
    return (
      <PanelContainer title={`工单 #${taskId}`} theme={theme} onClose={onClose}>
        <Text style={{ color: "#ef4444", fontSize: 13 }}>{detail?.error || "未找到该工单"}</Text>
      </PanelContainer>
    );
  }

  const isTerminal = task.status === "Done" || task.status === "Cancelled";
  const unmetDeps = detail.prerequisites.filter((p) => p.status !== "Done" && p.status !== "Cancelled");
  const canOpenPaseoAgent = Boolean(
    navigation?.openAgent && task.sessionId && task.adapterName.toLowerCase() === "paseo",
  );
  const canRequeue =
    task.executionMode !== "ExternalSession" &&
    ["Running", "Planning", "Waiting"].includes(task.status) &&
    (detail.isStaleSession || !task.sessionId || detail.liveSessionState === "NotFound");

  return (
    <PanelContainer
      title={`#${task.id} ${task.title}`}
      subtitle={`${task.adapterName} / ${task.model} · ${task.executionMode} · 优先级 ${task.priority}`}
      theme={theme}
      onClose={onClose}
      headerRight={
        <>
          <StatusBadge status={task.status} theme={theme} />
          <BoardButton label="刷新" size="xs" theme={theme} onPress={() => void detailQuery.refetch()} />
        </>
      }
    >
      {/* 告警提示 */}
      {task.isArchived ? (
        <View style={{ padding: 8, borderRadius: 6, backgroundColor: "#f59e0b18", borderWidth: 1, borderColor: "#f59e0b66" }}>
          <Text style={{ color: "#d97706", fontSize: 12 }}>
            📦 该工单已于 {formatShortTime(task.archivedAtUtc)} 归档，可点击下方「取消归档」恢复。
          </Text>
        </View>
      ) : null}
      {detail.isStaleSession ? (
        <View style={{ padding: 8, borderRadius: 6, backgroundColor: "#ef444418", borderWidth: 1, borderColor: "#ef444466" }}>
          <Text style={{ color: "#ef4444", fontSize: 12 }}>
            ⚠ 检测到会话疑似失联或已退出（状态：{detail.liveSessionState ?? "未知"}），可尝试「重置回排队」。
          </Text>
        </View>
      ) : null}
      {task.lastError ? (
        <View style={{ padding: 8, borderRadius: 6, backgroundColor: "#ef444418", borderWidth: 1, borderColor: "#ef444466" }}>
          <Text style={{ color: "#ef4444", fontSize: 12 }}>错误：{task.lastError}</Text>
        </View>
      ) : null}

      {/* 操作栏 */}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
        {canOpenPaseoAgent ? (
          <BoardButton
            label="💬 打开 Paseo 会话"
            variant="primary"
            theme={theme}
            onPress={() => navigation?.openAgent({ agentId: task.sessionId! })}
          />
        ) : null}
        {!isTerminal ? (
          <BoardButton label="编辑工单" disabled={busy} theme={theme} onPress={() => onEditTask(task)} />
        ) : null}
        {task.status === "Draft" ? (
          <BoardButton
            label="发布工单"
            variant="primary"
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "publish", taskId: task.id }, invalidateDetail)}
          />
        ) : null}
        {task.status === "Queued" ? (
          <BoardButton
            label="▶ 立即开始执行"
            variant="primary"
            disabled={busy || unmetDeps.length > 0}
            theme={theme}
            onPress={() => onAction({ action: "start-now", taskId: task.id }, invalidateDetail)}
          />
        ) : null}
        {task.status === "PlanReady" ? (
          <BoardButton
            label="✓ 批准方案并开工"
            variant="success"
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "approve-plan", taskId: task.id, launchNewSession: true }, invalidateDetail)}
          />
        ) : null}
        {task.status === "Waiting" ? (
          <BoardButton
            label="⚡ 强制唤醒"
            variant="warn"
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "force-wake", taskId: task.id }, invalidateDetail)}
          />
        ) : null}
        {task.dispatchMode === "WakeBoundSession" && ["Draft", "Blocked", "Queued", "Failed"].includes(task.status) ? (
          <BoardButton
            label="改由新会话启动"
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "switch-new-session", taskId: task.id }, invalidateDetail)}
          />
        ) : null}
        {task.executionMode !== "ExternalSession" && ["Running", "Waiting", "Failed"].includes(task.status) ? (
          <BoardButton
            label={task.autoMerge ? "送入合并队列" : "标记分支交付"}
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "submit-merge", taskId: task.id }, invalidateDetail)}
          />
        ) : null}
        {["Running", "Planning", "PlanReady", "Waiting", "MergeQueued", "Failed"].includes(task.status) ? (
          <BoardButton
            label="标记已完成"
            variant="success"
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "complete", taskId: task.id }, invalidateDetail)}
          />
        ) : null}
        {canRequeue ? (
          <BoardButton
            label="↻ 重置回排队"
            variant="warn"
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "requeue", taskId: task.id }, invalidateDetail)}
          />
        ) : null}
        {task.status === "Failed" || task.status === "Cancelled" ? (
          <BoardButton
            label="↻ 重新激活"
            variant="primary"
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "retry", taskId: task.id }, invalidateDetail)}
          />
        ) : null}
        <BoardButton label="+ 派发子单" disabled={busy} theme={theme} onPress={() => onCreateSubtask(task.id)} />
        <BoardButton label="📋 查看日志" theme={theme} onPress={() => onOpenTaskLogs(task.id)} />
        {task.isArchived ? (
          <>
            <BoardButton
              label="📤 取消归档"
              disabled={busy}
              theme={theme}
              onPress={() => onAction({ action: "archive", taskId: task.id, archived: false, includeSubtasks: false }, invalidateDetail)}
            />
            {detail.subtasks.length > 0 ? (
              <BoardButton
                label={`📤 恢复含子单(${detail.subtasks.length})`}
                disabled={busy}
                theme={theme}
                onPress={() => onAction({ action: "archive", taskId: task.id, archived: false, includeSubtasks: true }, invalidateDetail)}
              />
            ) : null}
          </>
        ) : (
          <BoardButton
            label="📦 归档"
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "archive", taskId: task.id, archived: true }, invalidateDetail)}
          />
        )}
        {!isTerminal ? (
          <BoardButton
            label="撤销工单"
            variant="danger"
            disabled={busy}
            theme={theme}
            onPress={() => setCancelOpen((v) => !v)}
          />
        ) : null}
      </View>

      {/* 撤销确认区 */}
      {cancelOpen ? (
        <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: "#ef4444", gap: 8 }}>
          <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "600" }}>确认撤销工单 #{task.id}？</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            <ChipButton
              label="下游保持阻塞"
              active={cancelPolicy === "KeepDependentsBlocked"}
              theme={theme}
              onPress={() => setCancelPolicy("KeepDependentsBlocked")}
            />
            <ChipButton
              label="解除下游依赖"
              active={cancelPolicy === "DetachDependents"}
              theme={theme}
              onPress={() => setCancelPolicy("DetachDependents")}
            />
            <ChipButton
              label="级联撤销下游"
              active={cancelPolicy === "CancelDependents"}
              theme={theme}
              onPress={() => setCancelPolicy("CancelDependents")}
            />
          </View>
          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <ChipButton
              label={cancelCleanup ? "☑ 清理 Worktree" : "☐ 保留 Worktree"}
              active={cancelCleanup}
              theme={theme}
              onPress={() => setCancelCleanup((v) => !v)}
            />
            <View style={{ flexDirection: "row", gap: 6 }}>
              <BoardButton label="取消" size="xs" theme={theme} onPress={() => setCancelOpen(false)} />
              <BoardButton
                label="确认撤销"
                variant="danger"
                size="xs"
                disabled={busy}
                theme={theme}
                onPress={() => {
                  setCancelOpen(false);
                  onAction(
                    {
                      action: "cancel",
                      taskId: task.id,
                      cascadePolicy: cancelPolicy,
                      cleanupWorktree: cancelCleanup,
                    },
                    invalidateDetail,
                  );
                }}
              />
            </View>
          </View>
        </View>
      ) : null}

      {/* 基本信息与描述 */}
      <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 6 }}>
        {detail.tags.length > 0 ? (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 5 }}>
            {detail.tags.map((tag) => (
              <TagChip key={tag.id} tag={tag} />
            ))}
          </View>
        ) : null}
        <Text style={{ color: colors.foreground, fontSize: 13, lineHeight: 19 }}>
          {task.description || "（无详细描述）"}
        </Text>
        <View style={{ flexDirection: compact ? "column" : "row", flexWrap: "wrap", gap: 8, paddingTop: 4 }}>
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
            交付：{task.autoMerge ? "验证并合入主分支" : "仅保留分支"}
          </Text>
          {task.verifyPreset ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>验证预设：{task.verifyPreset}</Text>
          ) : null}
          {task.branchName ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>分支：{task.branchName}</Text>
          ) : null}
          {task.mergedCommitHash ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>已合入：{shortHash(task.mergedCommitHash)}</Text>
          ) : null}
          {task.sessionId ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>会话：{task.sessionId}</Text>
          ) : null}
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
            创建：{formatShortTime(task.createdAtUtc)}
            {task.completedAtUtc ? ` · 完成：${formatShortTime(task.completedAtUtc)}` : ""}
          </Text>
        </View>
        {task.completionSummary ? (
          <Text style={{ color: colors.foreground, fontSize: 12, paddingTop: 4 }}>
            完成摘要：{task.completionSummary}
          </Text>
        ) : null}
      </View>

      {/* 关联工单（父单 / 前置 / 子单 / 下游） */}
      {detail.parentTask || detail.prerequisites.length > 0 || detail.subtasks.length > 0 || detail.dependents.length > 0 ? (
        <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 6 }}>
          <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>关联工单</Text>
          {detail.parentTask ? (
            <Pressable accessibilityRole="button" onPress={() => onSelectTask(detail.parentTask!.id)}>
              <Text style={{ color: colors.foreground, fontSize: 12 }}>
                ↑ 父单：#{detail.parentTask.id} {detail.parentTask.title}（{STATUS_LABELS[detail.parentTask.status] ?? detail.parentTask.status}）
              </Text>
            </Pressable>
          ) : null}
          {detail.prerequisites.length > 0 ? (
            <View style={{ gap: 3 }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>前置依赖 ({detail.prerequisites.length})：</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                {detail.prerequisites.map((p) => (
                  <ChipButton
                    key={p.taskId}
                    label={`#${p.taskId} ${p.title.slice(0, 18)} (${STATUS_LABELS[p.status] ?? p.status})`}
                    theme={theme}
                    onPress={() => onSelectTask(p.taskId)}
                  />
                ))}
              </View>
            </View>
          ) : null}
          {detail.subtasks.length > 0 ? (
            <View style={{ gap: 3 }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                子工单 ({detail.subtasks.length}
                {detail.subtaskProgress ? ` · ${detail.subtaskProgress.completionPercent}% 完成` : ""})：
              </Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                {detail.subtasks.map((s) => (
                  <ChipButton
                    key={s.id}
                    label={`#${s.id} ${s.title.slice(0, 18)} (${STATUS_LABELS[s.status] ?? s.status})`}
                    theme={theme}
                    onPress={() => onSelectTask(s.id)}
                  />
                ))}
              </View>
            </View>
          ) : null}
          {detail.dependents.length > 0 ? (
            <View style={{ gap: 3 }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>下游工单 ({detail.dependents.length})：</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                {detail.dependents.map((d) => (
                  <ChipButton
                    key={d.id}
                    label={`#${d.id} ${d.title.slice(0, 18)}`}
                    theme={theme}
                    onPress={() => onSelectTask(d.id)}
                  />
                ))}
              </View>
            </View>
          ) : null}
        </View>
      ) : null}

      {/* 工单文档存储空间 */}
      <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
          <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
            工单文档 ({detail.workspaceFiles.length})
          </Text>
          <View style={{ flexDirection: "row", gap: 6 }}>
            <BoardButton
              label="+ 新建/编辑 plan.md"
              size="xs"
              theme={theme}
              onPress={() => {
                setActiveDocPath("plan.md");
                setNewDocPath("plan.md");
                setDocEditMode(true);
                void handleOpenDoc("plan.md").then(() => setDocEditMode(true));
              }}
            />
            <BoardButton
              label="+ walkthrough.md"
              size="xs"
              theme={theme}
              onPress={() => {
                setActiveDocPath("walkthrough.md");
                setNewDocPath("walkthrough.md");
                void handleOpenDoc("walkthrough.md").then(() => setDocEditMode(true));
              }}
            />
          </View>
        </View>

        {detail.workspaceFiles.length > 0 ? (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            {detail.workspaceFiles.map((f) => (
              <ChipButton
                key={f.relativePath}
                label={`${f.role === "plan" ? "📐 " : f.role === "walkthrough" ? "📘 " : "📄 "}${f.relativePath}`}
                active={activeDocPath === f.relativePath}
                theme={theme}
                onPress={() => void handleOpenDoc(f.relativePath)}
              />
            ))}
          </View>
        ) : (
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>暂无工单文档。</Text>
        )}

        {activeDocPath ? (
          <View style={{ gap: 6, paddingTop: 4, borderTopWidth: 1, borderTopColor: colors.border }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
              <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "600" }}>{activeDocPath}</Text>
              <View style={{ flexDirection: "row", gap: 6 }}>
                <BoardButton
                  label={docEditMode ? "预览" : "编辑"}
                  size="xs"
                  theme={theme}
                  onPress={() => setDocEditMode((v) => !v)}
                />
                {docEditMode ? (
                  <BoardButton label="💾 保存" variant="primary" size="xs" disabled={busy} theme={theme} onPress={handleSaveDoc} />
                ) : null}
                <BoardButton label="收起" size="xs" theme={theme} onPress={() => setActiveDocPath(null)} />
              </View>
            </View>
            {docLoading ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>加载中...</Text>
            ) : docEditMode ? (
              <TextInput
                value={docContent}
                onChangeText={setDocContent}
                multiline
                numberOfLines={8}
                textAlignVertical="top"
                style={{ ...inputStyle, minHeight: 160, fontSize: 12 }}
              />
            ) : (
              <Text style={{ color: colors.foreground, fontSize: 12, lineHeight: 18 }}>
                {docContent || "（空文档）"}
              </Text>
            )}
          </View>
        ) : null}
      </View>

      {/* Git 提交与改动检查 */}
      <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 6 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>Git 提交与改动检查</Text>
          <BoardButton
            label={commitsLoading ? "检查中..." : "🔍 检查提交情况"}
            size="xs"
            disabled={commitsLoading}
            theme={theme}
            onPress={() => void handleInspectCommits()}
          />
        </View>
        {commitsError ? <Text style={{ color: "#ef4444", fontSize: 12 }}>{commitsError}</Text> : null}
        {commits ? (
          <View style={{ gap: 4 }}>
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              分支：{commits.branchName ?? "无"} · 领先 +{commits.aheadCount} / 落后 -{commits.behindCount} · 未提交文件：{commits.dirtyFiles.length}
            </Text>
            {commits.note ? <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>{commits.note}</Text> : null}
            {commits.commits.slice(0, 8).map((c) => (
              <Text key={c.shortHash + c.subject} style={{ color: colors.foreground, fontSize: 11 }}>
                • {c.shortHash} {c.subject} ({c.author})
              </Text>
            ))}
            {commits.diffStat ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>{commits.diffStat}</Text>
            ) : null}
          </View>
        ) : (
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
            点击按钮读取分支提交记录、领先/落后主干数与未提交改动。
          </Text>
        )}
      </View>

      {/* 工单信箱 */}
      <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
            工单信箱 / 紧急协调消息 ({detail.messages.length}
            {detail.unreadMessageCount > 0 ? ` · 未读 ${detail.unreadMessageCount}` : ""})
          </Text>
          {detail.unreadMessageCount > 0 ? (
            <BoardButton
              label="全部标为已确认"
              size="xs"
              disabled={busy}
              theme={theme}
              onPress={() => onAction({ action: "ack-messages", taskId: task.id }, invalidateDetail)}
            />
          ) : null}
        </View>

        {detail.messages.length === 0 ? (
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>暂无信箱消息。</Text>
        ) : (
          <View style={{ gap: 6 }}>
            {detail.messages.slice(-10).map((m) => (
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

      {/* 最近事件 */}
      {detail.events.length > 0 ? (
        <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 4 }}>
          <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
            最近事件（{detail.events.length}）
          </Text>
          {detail.events.slice(-8).reverse().map((ev, idx) => (
            <Text key={`${ev.createdAtUtc}-${idx}`} style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              {formatShortTime(ev.createdAtUtc)} · {ev.message}
            </Text>
          ))}
        </View>
      ) : null}
    </PanelContainer>
  );
}
