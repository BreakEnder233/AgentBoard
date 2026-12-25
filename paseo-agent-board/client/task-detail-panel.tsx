import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import {
  type BoardTask,
  type TaskCommitInspection,
  getTaskDetailRpc,
  queryBoardDataRpc,
  type runBoardActionRpc,
} from "../shared/board";
import {
  buildStepProgressNodes,
  formatShortWorkflowRef,
  getStepStatusStyle,
  resolveParallelBranchStates,
} from "./workflow-helpers";
import {
  ParallelBranchStatusPanel,
  WorkflowRoundAnalyticsView,
  WorkflowStepProgressStrip,
} from "./workflow-views";
import {
  BoardButton,
  ChipButton,
  MESSAGE_KIND_LABELS,
  PanelContainer,
  SCOPE_REVISION_STATUS_LABELS,
  STATUS_LABELS,
  StatusBadge,
  TagChip,
  classifyTaskMergeFailure,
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
  onAction: (
    payload: ActionPayload,
    onDone?: (res?: { ok: boolean; errorCode?: string | null; divergedFiles?: string[]; message?: string }) => void,
  ) => void;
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
  const [steerContent, setSteerContent] = useState("");
  const [steerLive, setSteerLive] = useState(false);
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

  const [approvalNote, setApprovalNote] = useState("");
  const [approvalNoteError, setApprovalNoteError] = useState<string | null>(null);
  const [retryMode, setRetryMode] = useState<"ResumeFailedStep" | "RestartWorkflow">("ResumeFailedStep");
  const [abortConfirmOpen, setAbortConfirmOpen] = useState(false);
  const [expandedStepId, setExpandedStepId] = useState<string | null>(null);
  const [roundsExpanded, setRoundsExpanded] = useState(false);
  const [checkpointsOpen, setCheckpointsOpen] = useState(false);
  const [cpLabel, setCpLabel] = useState("");
  const [selectedCpDiffId, setSelectedCpDiffId] = useState<string | null>(null);
  const [divergedRollback, setDivergedRollback] = useState<{
    checkpointId: string;
    message: string;
    divergedFiles: string[];
  } | null>(null);
  const [overrideByReqId, setOverrideByReqId] = useState<Record<number, boolean>>({});
  const [approvalTextByReqId, setApprovalTextByReqId] = useState<Record<number, string>>({});

  useEffect(() => {
    setExpandedStepId(null);
    setRoundsExpanded(false);
    setCheckpointsOpen(false);
    setSelectedCpDiffId(null);
    setDivergedRollback(null);
  }, [taskId]);

  const detailQuery = useQuery({
    queryKey: ["agentboard", "taskDetail", taskId],
    queryFn: () => fetchDetail({ taskId }),
    refetchInterval: 5000,
  });

  const detail = detailQuery.data;
  const task = detail?.task ?? null;
  const inputStyle = getInputStyle(theme);
  const isTerminalTask = task?.status === "Done" || task?.status === "Cancelled";
  const isManualTask = Boolean(task && task.executionMode === "Manual");
  const isHumanActionWait = Boolean(
    task && task.status === "Waiting" && task.waitKind === "HumanAction",
  );
  const isWorkflowTask = Boolean(
    task && (task.executionMode === "Workflow" || task.workflowId || task.workflowRunId),
  );
  const isWorkflowApprovalWait = Boolean(
    task && task.status === "Waiting" && task.waitKind === "WorkflowApproval",
  );
  const isUserPausedWait = Boolean(
    task && task.status === "Waiting" && task.waitKind === "UserPaused",
  );

  const wfRunQuery = useQuery({
    queryKey: ["agentboard", "workflowRun", task?.workflowRunId ?? ""],
    queryFn: () => runQuery({ kind: "workflow-run", runId: task!.workflowRunId! }),
    enabled: Boolean(isWorkflowTask && task?.workflowRunId),
    refetchInterval: !isTerminalTask ? 5000 : false,
  });

  const wfValidateQuery = useQuery({
    queryKey: ["agentboard", "workflowValidate", task?.workflowId ?? ""],
    queryFn: () => runQuery({ kind: "workflow-validate", workflowId: task!.workflowId! }),
    enabled: Boolean(isWorkflowTask && task?.workflowId),
  });

  const wfTraceQuery = useQuery({
    queryKey: ["agentboard", "workflowTrace", task?.workflowRunId ?? ""],
    queryFn: () => runQuery({ kind: "workflow-trace", runId: task!.workflowRunId! }),
    enabled: Boolean(isWorkflowTask && task?.workflowRunId && expandedStepId),
    refetchInterval: expandedStepId && !isTerminalTask ? 5000 : false,
  });

  const wfAnalyticsQuery = useQuery({
    queryKey: ["agentboard", "workflowAnalyticsRun", task?.workflowRunId ?? ""],
    queryFn: () => runQuery({ kind: "workflow-analytics", runId: task!.workflowRunId!, includeRounds: true }),
    enabled: Boolean(isWorkflowTask && task?.workflowRunId),
    refetchInterval: !isTerminalTask ? 8000 : false,
  });

  const checkpointsQuery = useQuery({
    queryKey: ["agentboard", "checkpoints", taskId],
    queryFn: () => runQuery({ kind: "checkpoints", taskId }),
    enabled: Boolean(checkpointsOpen),
  });

  const steeringQuery = useQuery({
    queryKey: ["agentboard", "steering", taskId],
    queryFn: () => runQuery({ kind: "steering", taskId }),
    enabled: Boolean(task),
    refetchInterval: !isTerminalTask ? 5000 : false,
  });

  const govSummary = detail?.governance ?? null;
  const shouldFetchGovernance = Boolean(
    task &&
      (govSummary?.pendingExpandCount ||
        govSummary?.scopeRevision ||
        govSummary?.excludedScopeCount ||
        isTerminalTask ||
        task.status === "Failed"),
  );
  const governanceQuery = useQuery({
    queryKey: ["agentboard", "governance", taskId],
    queryFn: () => runQuery({ kind: "governance", taskId }),
    enabled: shouldFetchGovernance,
    refetchInterval: !isTerminalTask ? 6000 : false,
  });

  const checkpointDiffQuery = useQuery({
    queryKey: ["agentboard", "checkpointDiff", taskId, selectedCpDiffId ?? ""],
    queryFn: () =>
      runQuery({
        kind: "checkpoint-diff",
        taskId,
        fromCheckpointId: selectedCpDiffId ?? undefined,
        maxBytes: 32768,
      }),
    enabled: Boolean(checkpointsOpen && selectedCpDiffId !== null),
  });

  const wfRun = wfRunQuery.data?.workflowRun ?? null;
  const wfAnalytics = wfAnalyticsQuery.data?.workflowAnalytics ?? null;
  const wfApprovalQuery = useQuery({
    queryKey: [
      "agentboard",
      "workflowApproval",
      task?.workflowRunId ?? "",
      wfRun?.run.currentExecutionId ?? wfRun?.run.currentStepId ?? "",
    ],
    queryFn: () => runQuery({ kind: "workflow-approval", runId: task!.workflowRunId! }),
    enabled: Boolean(
      isWorkflowApprovalWait &&
        task?.workflowRunId &&
        !wfRun?.pendingApproval?.approvalNonce,
    ),
  });
  const pendingApproval = wfRun?.pendingApproval ?? wfApprovalQuery.data?.workflowApproval ?? null;
  const wfPreview = wfValidateQuery.data?.workflowValidation?.preview ?? null;

  // [P0-5] 所有 Hook 必须在任何条件早返回之前调用
  const stepProgressNodes = useMemo(() => {
    if (!task) return [];
    return buildStepProgressNodes(wfPreview, wfRun?.executions ?? [], wfRun?.run.currentStepId);
  }, [task, wfPreview, wfRun]);

  const activeParallelNode = useMemo(() => {
    if (!wfRun?.run.currentStepId) return null;
    return (
      stepProgressNodes.find(
        (n) =>
          n.id === wfRun.run.currentStepId &&
          (n.kind === "Parallel" || (n.branchIds?.length ?? 0) > 0),
      ) ?? null
    );
  }, [stepProgressNodes, wfRun?.run.currentStepId]);

  const activeParallelBranches = useMemo(() => {
    if (!activeParallelNode) return [];
    return resolveParallelBranchStates(activeParallelNode, wfRun?.executions ?? []);
  }, [activeParallelNode, wfRun?.executions]);

  const invalidateDetail = () => {
    void queryClient.invalidateQueries({ queryKey: ["agentboard", "taskDetail", taskId] });
    void queryClient.invalidateQueries({ queryKey: ["agentboard", "steering", taskId] });
    void queryClient.invalidateQueries({ queryKey: ["agentboard", "governance", taskId] });
    if (checkpointsOpen) {
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "checkpoints", taskId] });
    }
    if (task?.workflowRunId) {
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "workflowRun", task.workflowRunId] });
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "workflowTrace", task.workflowRunId] });
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "workflowAnalyticsRun", task.workflowRunId] });
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "workflowApproval", task.workflowRunId] });
    }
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
  const latestExec =
    wfRun?.executions.find((e) => e.stepId === wfRun.run.currentStepId) ??
    wfRun?.executions[wfRun.executions.length - 1];
  const isServerSideWorkflowStep =
    isWorkflowTask &&
    (isWorkflowApprovalWait ||
      wfRun?.run.status === "WaitingVerify" ||
      wfRun?.run.status === "WaitingApproval" ||
      latestExec?.stepKind === "Verify" ||
      latestExec?.stepKind === "Deliver" ||
      latestExec?.stepKind === "Publish" ||
      latestExec?.stepKind === "Parallel" ||
      latestExec?.stepKind === "Approval" ||
      (task.status === "Running" && !task.sessionId));
  const currentWfPreviewNode = wfRun?.run.currentStepId
    ? wfPreview?.nodes.find((n) => n.id === wfRun.run.currentStepId)
    : undefined;
  const rollbackBlockedByWorkflow = Boolean(
    isWorkflowTask &&
      wfRun &&
      !wfRun.run.isTerminal &&
      (currentWfPreviewNode?.kind === "Parallel" || currentWfPreviewNode?.workspace === "ReadOnly"),
  );
  const rollbackForbidden = task.executionMode === "PlanOnly" || rollbackBlockedByWorkflow;
  const showStaleWarning = !isServerSideWorkflowStep && !isUserPausedWait && !isManualTask && detail.isStaleSession;
  const canRequeue =
    !isServerSideWorkflowStep &&
    !isManualTask &&
    task.executionMode !== "ExternalSession" &&
    ["Running", "Planning", "Waiting"].includes(task.status) &&
    (detail.isStaleSession || !task.sessionId || detail.liveSessionState === "NotFound");

  return (
    <PanelContainer
      title={`#${task.id} ${task.title}`}
      subtitle={`r${task.revision ?? 1} · ${task.adapterName} / ${task.model} · ${task.executionMode === "Workflow" ? `工作流 (${formatShortWorkflowRef(task.workflowId) || "Workflow"})` : task.executionMode} · 优先级 ${task.priority}`}
      theme={theme}
      onClose={onClose}
      headerRight={
        <>
          <StatusBadge status={task.status} waitKind={task.waitKind} theme={theme} />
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
      {isHumanActionWait ? (
        <View style={{ padding: 8, borderRadius: 6, backgroundColor: "#f59e0b18", borderWidth: 1, borderColor: "#f59e0b66" }}>
          <Text style={{ color: "#d97706", fontSize: 12 }}>
            👤 该工单为人工参与模式，已就绪等待人工处理{task.waitReason ? `：${task.waitReason}` : ""}。处理完成后请点击下方「确认完成」。
          </Text>
        </View>
      ) : null}
      {isUserPausedWait ? (
        <View style={{ padding: 8, borderRadius: 6, backgroundColor: "#8b5cf618", borderWidth: 1, borderColor: "#8b5cf666" }}>
          <Text style={{ color: "#8b5cf6", fontSize: 12 }}>
            💤 工单已休眠（工作区与进度已保留）{task.waitReason ? `：${task.waitReason}` : ""}。点击顶栏「恢复全部」后将自动续跑。
          </Text>
        </View>
      ) : null}
      {showStaleWarning ? (
        <View style={{ padding: 8, borderRadius: 6, backgroundColor: "#ef444418", borderWidth: 1, borderColor: "#ef444466" }}>
          <Text style={{ color: "#ef4444", fontSize: 12 }}>
            ⚠ 检测到会话疑似失联或已退出（状态：{detail.liveSessionState ?? "未知"}），可尝试「重置回排队」。
          </Text>
        </View>
      ) : null}
      {task.lastError ? (() => {
        const failureInfo = classifyTaskMergeFailure(task.lastError, detail.events);
        const isNet = Boolean(failureInfo?.isTransientNetwork);
        return (
          <View
            style={{
              padding: 8,
              borderRadius: 6,
              backgroundColor: isNet ? "#f59e0b18" : "#ef444418",
              borderWidth: 1,
              borderColor: isNet ? "#f59e0b66" : "#ef444466",
              gap: 3,
            }}
          >
            <Text style={{ color: isNet ? "#d97706" : "#ef4444", fontSize: 12, fontWeight: "700" }}>
              {isNet ? `🌐 ${failureInfo!.label}（区别于代码冲突/验证失败）` : failureInfo ? `⚠ ${failureInfo.label}` : "⚠ 最近异常"}
            </Text>
            <Text style={{ color: isNet ? "#d97706" : "#ef4444", fontSize: 12 }}>{task.lastError}</Text>
            {isNet ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>{failureInfo!.hint}</Text>
            ) : null}
          </View>
        );
      })() : null}

      {/* 范围扩充审批与历史（支持 Superseded 与 IsExcludedOverride 标识） */}
      {(() => {
        const govDetail = governanceQuery.data?.governance ?? null;
        const revisions = govDetail?.scopeRevisions ?? [];
        const pendingRevs = govDetail?.pendingScopeRevisions ?? revisions.filter((r) => r.status === "Pending");
        const historyRevs = revisions.filter((r) => r.status !== "Pending");
        const pendingCount = govSummary?.pendingExpandCount ?? pendingRevs.length;
        if (pendingCount <= 0 && pendingRevs.length === 0 && historyRevs.length === 0) return null;

        return (
          <View
            style={{
              padding: 10,
              borderRadius: 8,
              backgroundColor: colors.surface0,
              borderWidth: 1,
              borderColor: pendingCount > 0 ? "#f59e0b" : colors.border,
              gap: 8,
            }}
          >
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
              <Text style={{ color: pendingCount > 0 ? "#d97706" : colors.foreground, fontSize: 12, fontWeight: "700" }}>
                {pendingCount > 0
                  ? `⚠ 待审批扩范围申请 (${pendingCount} · r${task.revision ?? 1})`
                  : `🛡 范围变更与豁免记录 (${historyRevs.length} · r${task.revision ?? 1})`}
              </Text>
              <BoardButton label="刷新" size="xs" theme={theme} onPress={() => void governanceQuery.refetch()} />
            </View>
            {pendingRevs.map((req) => {
              const overrideChecked = overrideByReqId[req.id] ?? Boolean(req.isExcludedOverride);
              const approvalDraft = approvalTextByReqId[req.id] ?? "";
              return (
                <View
                  key={req.id}
                  style={{
                    padding: 8,
                    borderRadius: 6,
                    backgroundColor: colors.surface1,
                    borderWidth: 1,
                    borderColor: "#f59e0b88",
                    gap: 6,
                  }}
                >
                  <Text style={{ color: colors.foreground, fontSize: 11.5, fontWeight: "600" }}>
                    申请 #{req.id} · [{SCOPE_REVISION_STATUS_LABELS[req.status] ?? req.status}]
                    {req.isExcludedOverride ? " [黑名单精确豁免]" : ""} · {req.addedPaths.join(", ")}
                  </Text>
                  {req.reason ? (
                    <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>理由：{req.reason}</Text>
                  ) : null}
                  <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
                    <ChipButton
                      label={overrideChecked ? "☑ 允许黑名单精确豁免" : "☐ 允许黑名单精确豁免"}
                      active={overrideChecked}
                      theme={theme}
                      onPress={() => setOverrideByReqId((prev) => ({ ...prev, [req.id]: !overrideChecked }))}
                    />
                    <BoardButton
                      label="✓ 批准扩范围"
                      variant="success"
                      size="xs"
                      disabled={busy}
                      theme={theme}
                      onPress={() => {
                        const effectiveText =
                          approvalDraft.trim() || (overrideChecked ? "人工在 Paseo 面板批准黑名单精确豁免" : undefined);
                        onAction(
                          {
                            action: "approve-expand",
                            taskId: task.id,
                            pendingRevisionId: req.id,
                            allowExcludedOverride: overrideChecked,
                            approvalText: effectiveText,
                            expectedRevision: task.revision,
                          },
                          invalidateDetail,
                        );
                      }}
                    />
                  </View>
                  <TextInput
                    value={approvalDraft}
                    onChangeText={(txt) => setApprovalTextByReqId((prev) => ({ ...prev, [req.id]: txt }))}
                    placeholder="审批意见/豁免依据（开启豁免时必填）..."
                    placeholderTextColor={colors.foregroundMuted}
                    style={{ ...inputStyle, fontSize: 11 }}
                  />
                </View>
              );
            })}
            {historyRevs.slice().reverse().map((rev) => (
              <View
                key={rev.id}
                style={{
                  padding: 7,
                  borderRadius: 6,
                  backgroundColor: colors.surface1,
                  borderWidth: 1,
                  borderColor: colors.border,
                  gap: 2,
                }}
              >
                <Text style={{ color: colors.foreground, fontSize: 11, fontWeight: "600" }}>
                  #{rev.id}
                  {rev.revision > 0 ? ` · Rev.${rev.revision}` : ""} · [{SCOPE_REVISION_STATUS_LABELS[rev.status] ?? rev.status}]
                  {rev.isExcludedOverride ? " [黑名单精确豁免]" : ""} · {rev.addedPaths.join(", ")}
                </Text>
                {rev.approvalText || rev.reason ? (
                  <Text style={{ color: colors.foregroundMuted, fontSize: 10.5 }}>
                    {rev.approvalText || rev.reason}
                  </Text>
                ) : null}
              </View>
            ))}
          </View>
        );
      })()}

      {/* 突出显示的工作流人工审批卡片 */}
      {isWorkflowApprovalWait && task.workflowRunId ? (
        <View
          style={{
            padding: 12,
            borderRadius: 8,
            backgroundColor: "#f59e0b18",
            borderWidth: 1.5,
            borderColor: "#f59e0b",
            gap: 8,
          }}
        >
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
            <Text style={{ color: "#d97706", fontSize: 13, fontWeight: "700" }}>⚠ 工作流人工审批关卡</Text>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              {pendingApproval?.requireNoteOnReject ? (
                <Text style={{ color: "#d97706", fontSize: 10, fontWeight: "700" }}>[驳回必填说明]</Text>
              ) : null}
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                {pendingApproval?.stepId ?? wfRun?.run.currentStepId ?? "approval"}
              </Text>
            </View>
          </View>
          <Text style={{ color: colors.foreground, fontSize: 12 }}>
            {pendingApproval?.prompt || task.waitReason || "请审阅当前工作流阶段产物并决定批准或驳回。"}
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
                ? "填写审批意见（驳回时必须填写原因说明）..."
                : "填写审批意见或驳回修改建议（可选）..."
            }
            placeholderTextColor={colors.foregroundMuted}
            style={{ ...inputStyle, minHeight: 54 }}
          />
          {approvalNoteError ? (
            <Text style={{ color: "#ef4444", fontSize: 11 }}>{approvalNoteError}</Text>
          ) : null}
          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "flex-end", gap: 6 }}>
            {!pendingApproval?.approvalNonce ? (
              <BoardButton
                label="刷新审批凭证"
                size="xs"
                theme={theme}
                onPress={() => void wfApprovalQuery.refetch()}
              />
            ) : null}
            <BoardButton
              label="✕ 驳回"
              variant="danger"
              size="xs"
              disabled={busy || !pendingApproval?.approvalNonce}
              theme={theme}
              onPress={() => {
                if (!pendingApproval?.approvalNonce || !task.workflowRunId) return;
                const trimmedNote = approvalNote.trim();
                if (pendingApproval.requireNoteOnReject && !trimmedNote) {
                  setApprovalNoteError("该审批步骤要求驳回时必须填写原因说明。");
                  return;
                }
                setApprovalNoteError(null);
                onAction(
                  {
                    action: "workflow-approval",
                    runId: task.workflowRunId,
                    approved: false,
                    approvalNonce: pendingApproval.approvalNonce,
                    note: trimmedNote || undefined,
                    expectedTaskRevision: task.revision,
                  },
                  (res) => {
                    if (res?.ok !== false) {
                      setApprovalNote("");
                    }
                    invalidateDetail();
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
                if (!pendingApproval?.approvalNonce || !task.workflowRunId) return;
                onAction(
                  {
                    action: "workflow-approval",
                    runId: task.workflowRunId,
                    approved: true,
                    approvalNonce: pendingApproval.approvalNonce,
                    note: approvalNote.trim() || undefined,
                    expectedTaskRevision: task.revision,
                  },
                  (res) => {
                    if (res?.ok !== false) {
                      setApprovalNote("");
                    }
                    invalidateDetail();
                  },
                );
              }}
            />
          </View>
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
        {!isWorkflowTask && task.status === "PlanReady" ? (
          <BoardButton
            label="✓ 批准方案并开工"
            variant="success"
            disabled={busy}
            theme={theme}
            onPress={() =>
              onAction(
                {
                  action: "approve-plan",
                  taskId: task.id,
                  launchNewSession: true,
                  expectedRevision: task.revision,
                  expectedPlanSha256: task.currentPlanSha256 ?? undefined,
                },
                invalidateDetail,
              )
            }
          />
        ) : null}
        {task.status === "Waiting" && !isWorkflowApprovalWait && !isUserPausedWait && !isHumanActionWait ? (
          <BoardButton
            label="⚡ 强制唤醒"
            variant="warn"
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "force-wake", taskId: task.id }, invalidateDetail)}
          />
        ) : null}
        {!isWorkflowTask && !isManualTask && task.dispatchMode === "WakeBoundSession" && ["Draft", "Blocked", "Queued", "Failed"].includes(task.status) ? (
          <BoardButton
            label="改由新会话启动"
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "switch-new-session", taskId: task.id }, invalidateDetail)}
          />
        ) : null}
        {!isWorkflowTask && !isManualTask && task.executionMode !== "ExternalSession" && ["Running", "Waiting", "Failed"].includes(task.status) ? (
          <BoardButton
            label={task.autoMerge ? "送入合并队列" : "标记分支交付"}
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "submit-merge", taskId: task.id }, invalidateDetail)}
          />
        ) : null}
        {!isWorkflowTask && ["Running", "Planning", "PlanReady", "Waiting", "MergeQueued", "Failed"].includes(task.status) ? (
          <BoardButton
            label={isManualTask ? "✓ 确认完成" : "标记已完成"}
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
          isWorkflowTask && task.workflowRunId ? (
            <>
              <ChipButton
                label="断点续跑"
                active={retryMode === "ResumeFailedStep"}
                disabled={busy}
                theme={theme}
                onPress={() => setRetryMode("ResumeFailedStep")}
              />
              <ChipButton
                label="重头重跑"
                active={retryMode === "RestartWorkflow"}
                disabled={busy}
                theme={theme}
                onPress={() => setRetryMode("RestartWorkflow")}
              />
              <BoardButton
                label="↻ 重试工作流"
                variant="primary"
                disabled={busy}
                theme={theme}
                onPress={() => onAction({ action: "retry", taskId: task.id, retryMode }, invalidateDetail)}
              />
            </>
          ) : (
            <BoardButton
              label="↻ 重新激活"
              variant="primary"
              disabled={busy}
              theme={theme}
              onPress={() => onAction({ action: "retry", taskId: task.id }, invalidateDetail)}
            />
          )
        ) : null}
        {isWorkflowTask && !isTerminal ? (
          <BoardButton
            label="⛔ 强制中止工作流"
            variant="danger"
            disabled={busy}
            theme={theme}
            onPress={() => setAbortConfirmOpen((v) => !v)}
          />
        ) : null}
        <BoardButton label="+ 派发子单" disabled={busy} theme={theme} onPress={() => onCreateSubtask(task.id)} />
        <BoardButton label="📋 查看日志" theme={theme} onPress={() => onOpenTaskLogs(task.id)} />
        <BoardButton
          label={checkpointsOpen ? "收起检查点" : "📍 检查点"}
          theme={theme}
          onPress={() => setCheckpointsOpen((v) => !v)}
        />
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

      {abortConfirmOpen ? (
        <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: "#ef4444", gap: 8 }}>
          <Text style={{ color: "#ef4444", fontSize: 12, fontWeight: "700" }}>
            确认强制中止工作流并撤销当前工单 #{task.id}？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），工作树与执行记录将保留供排查。
          </Text>
          <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 6 }}>
            <BoardButton label="取消" size="xs" theme={theme} onPress={() => setAbortConfirmOpen(false)} />
            <BoardButton
              label="确认强制中止"
              variant="danger"
              size="xs"
              disabled={busy}
              theme={theme}
              onPress={() => {
                setAbortConfirmOpen(false);
                onAction(
                  {
                    action: "cancel",
                    taskId: task.id,
                    cascadePolicy: "KeepDependentsBlocked",
                    cleanupWorktree: false,
                    reason: "用户在详情面板强制中止工作流",
                  },
                  invalidateDetail,
                );
              }}
            />
          </View>
        </View>
      ) : null}

      {/* 工作流只读步骤进度与循环轮次记录 */}
      {isWorkflowTask ? (
        <View
          style={{
            padding: 10,
            borderRadius: 8,
            backgroundColor: colors.surface0,
            borderWidth: 1,
            borderColor: colors.border,
            gap: 8,
          }}
        >
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
            <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "700" }}>工作流执行进度</Text>
            <View style={{ flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                {task.workflowId ?? "Workflow"} · {wfRun?.run.status ?? (task.workflowRunId ? "加载中…" : "待启动")} · 步数{" "}
                {wfRun?.run.totalStepsExecuted ?? 0}/{wfRun?.maxTotalSteps || wfPreview?.maxTotalSteps || 50}
              </Text>
              {wfAnalytics ? (
                <BoardButton
                  label={roundsExpanded ? "收起分轮统计" : `📊 分轮/KPI (${wfAnalytics.rounds?.length ?? 0})`}
                  size="xs"
                  theme={theme}
                  onPress={() => setRoundsExpanded((v) => !v)}
                />
              ) : null}
            </View>
          </View>
          {stepProgressNodes.length > 0 ? (
            <WorkflowStepProgressStrip
              nodes={stepProgressNodes}
              executions={wfRun?.executions ?? []}
              traceExecutions={wfTraceQuery.data?.workflowTrace?.workflowStepExecutions}
              traceLoading={wfTraceQuery.isLoading}
              currentStepId={wfRun?.run.currentStepId}
              runStatus={wfRun?.run.status}
              taskStatus={task.status}
              isWaitingApproval={isWorkflowApprovalWait}
              expandedStepId={expandedStepId}
              onToggleStep={(stepId) => setExpandedStepId((cur) => (cur === stepId ? null : stepId))}
              theme={theme}
            />
          ) : (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              {task.workflowRunId ? "正在加载步骤进度…" : "尚未启动工作流实例。"}
            </Text>
          )}
          {activeParallelBranches.length > 0 ? (
            <ParallelBranchStatusPanel
              branches={activeParallelBranches}
              title={`当前并行步骤分支状态 · ${activeParallelNode?.label ?? activeParallelNode?.id ?? ""}`}
              theme={theme}
            />
          ) : null}
          {roundsExpanded && wfAnalytics ? (
            <WorkflowRoundAnalyticsView analytics={wfAnalytics} theme={theme} compact={compact} />
          ) : null}
          {wfRun ? (
            <View style={{ gap: 4, paddingTop: 4, borderTopWidth: 1, borderTopColor: colors.border }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                循环域计数：
                {Object.entries(wfRun.run.loopDomainIterations).length > 0
                  ? Object.entries(wfRun.run.loopDomainIterations)
                      .map(([domainId, cnt]) => {
                        const b = wfPreview?.loopBoundaries?.find(
                          (x) => x.loopKey === domainId || x.subflowDomainId === domainId || x.stepId === domainId,
                        );
                        return `${domainId}: ${cnt}${b ? `/${b.maxIterations}` : ""}`;
                      })
                      .join(" · ")
                  : "暂无循环迭代"}
              </Text>
              {wfRun.executions.slice(-8).reverse().map((ex) => {
                const st = getStepStatusStyle(ex.status);
                return (
                  <View key={ex.executionId} style={{ padding: 6, borderRadius: 6, backgroundColor: colors.surface1, gap: 2 }}>
                    <Text style={{ color: st.color, fontSize: 11, fontWeight: "600" }}>
                      {st.icon} {ex.stepId} ({ex.stepKind}) · #{ex.globalAttempt}
                      {ex.loopIteration > 0 ? `/循环#${ex.loopIteration}` : ""}
                      {ex.transitionEdgeKind ? ` · ${ex.transitionEdgeKind}` : ""}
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
          ) : null}
        </View>
      ) : null}

      {/* 检查点管理 (仓外 Delta+CAS Checkpoint) */}
      {checkpointsOpen ? (
        <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
            <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
              检查点 (Checkpoints · {(checkpointsQuery.data?.checkpoints ?? []).length})
            </Text>
            <View style={{ flexDirection: "row", gap: 6 }}>
              <BoardButton label="基线累计 Diff" size="xs" theme={theme} onPress={() => setSelectedCpDiffId("")} />
              <BoardButton label="刷新" size="xs" theme={theme} onPress={() => void checkpointsQuery.refetch()} />
            </View>
          </View>

          <View style={{ flexDirection: compact ? "column" : "row", gap: 6 }}>
            <TextInput
              value={cpLabel}
              onChangeText={setCpLabel}
              placeholder="检查点标签（可选，如 before-refactor）"
              placeholderTextColor={colors.foregroundMuted}
              style={{ ...inputStyle, flex: 1 }}
            />
            <BoardButton
              label="+ 保存检查点"
              variant="primary"
              size="xs"
              disabled={busy}
              theme={theme}
              onPress={() =>
                onAction(
                  { action: "checkpoint-save", taskId: task.id, checkpointLabel: cpLabel.trim() || undefined },
                  () => {
                    setCpLabel("");
                    void checkpointsQuery.refetch();
                  },
                )
              }
            />
          </View>

          {rollbackForbidden ? (
            <Text style={{ color: "#d97706", fontSize: 11 }}>
              🔒 当前为 {task.executionMode === "PlanOnly" ? "PlanOnly 只读方案" : "只读/并行活跃工作流步骤"}，禁止执行检查点回滚。
            </Text>
          ) : null}

          {checkpointsQuery.isLoading ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>正在读取检查点列表…</Text>
          ) : checkpointsQuery.data && !checkpointsQuery.data.ok ? (
            <Text style={{ color: "#ef4444", fontSize: 11 }}>{checkpointsQuery.data.error || "读取检查点失败"}</Text>
          ) : (checkpointsQuery.data?.checkpoints ?? []).length === 0 ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>暂无检查点记录。</Text>
          ) : (
            <View style={{ gap: 5 }}>
              {(checkpointsQuery.data?.checkpoints ?? []).map((cp) => (
                <View
                  key={cp.checkpointId}
                  style={{
                    padding: 7,
                    borderRadius: 6,
                    backgroundColor: colors.surface1,
                    borderWidth: 1,
                    borderColor: selectedCpDiffId === cp.checkpointId ? colors.foreground : colors.border,
                    gap: 4,
                  }}
                >
                  <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
                    <Text style={{ color: colors.foreground, fontSize: 11, fontWeight: "700" }}>
                      {cp.checkpointId}
                      {cp.label ? ` · ${cp.label}` : ""}
                    </Text>
                    <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                      {cp.changedFileCount} 文件 · {formatShortTime(cp.createdAtUtc)}
                    </Text>
                  </View>
                  <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                    <BoardButton
                      label="查看 Diff"
                      size="xs"
                      theme={theme}
                      onPress={() => setSelectedCpDiffId(cp.checkpointId)}
                    />
                    <BoardButton
                      label="↺ 回滚到此检查点"
                      variant="warn"
                      size="xs"
                      disabled={busy || rollbackForbidden}
                      theme={theme}
                      onPress={() =>
                        onAction(
                          { action: "checkpoint-rollback", taskId: task.id, checkpointId: cp.checkpointId },
                          (res) => {
                            if (res && !res.ok && res.errorCode === "WORKSPACE_DIVERGED") {
                              setDivergedRollback({
                                checkpointId: cp.checkpointId,
                                message: res.message || "工作区存在分叉改动，请确认后强制回滚。",
                                divergedFiles: res.divergedFiles ?? [],
                              });
                              return;
                            }
                            setDivergedRollback(null);
                            invalidateDetail();
                          },
                        )
                      }
                    />
                  </View>
                </View>
              ))}
            </View>
          )}

          {divergedRollback ? (
            <View
              style={{
                padding: 8,
                borderRadius: 6,
                backgroundColor: "#ef444418",
                borderWidth: 1,
                borderColor: "#ef4444",
                gap: 6,
              }}
            >
              <Text style={{ color: "#ef4444", fontSize: 11.5, fontWeight: "700" }}>
                ⚠ 工作区分叉冲突（409 WORKSPACE_DIVERGED · {divergedRollback.checkpointId}）
              </Text>
              <Text style={{ color: colors.foreground, fontSize: 11 }}>{divergedRollback.message}</Text>
              {divergedRollback.divergedFiles.length > 0 ? (
                <View style={{ gap: 2 }}>
                  {divergedRollback.divergedFiles.slice(0, 10).map((f) => (
                    <Text key={f} style={{ color: colors.foregroundMuted, fontSize: 10.5 }}>
                      • {f}
                    </Text>
                  ))}
                </View>
              ) : null}
              <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 6 }}>
                <BoardButton label="取消" size="xs" theme={theme} onPress={() => setDivergedRollback(null)} />
                <BoardButton
                  label="确认强制回滚"
                  variant="danger"
                  size="xs"
                  disabled={busy}
                  theme={theme}
                  onPress={() =>
                    onAction(
                      {
                        action: "checkpoint-rollback",
                        taskId: task.id,
                        checkpointId: divergedRollback.checkpointId,
                        force: true,
                      },
                      () => {
                        setDivergedRollback(null);
                        invalidateDetail();
                      },
                    )
                  }
                />
              </View>
            </View>
          ) : null}

          {selectedCpDiffId !== null ? (
            <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface1, borderWidth: 1, borderColor: colors.border, gap: 4 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <Text style={{ color: colors.foreground, fontSize: 11, fontWeight: "700" }}>
                  检查点 Diff ({selectedCpDiffId || "基线累计"})
                </Text>
                <BoardButton label="关闭" size="xs" theme={theme} onPress={() => setSelectedCpDiffId(null)} />
              </View>
              {checkpointDiffQuery.isLoading ? (
                <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>正在计算 Diff…</Text>
              ) : checkpointDiffQuery.data?.checkpointDiff ? (
                <>
                  <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                    模式：{checkpointDiffQuery.data.checkpointDiff.mode} · 文件 {checkpointDiffQuery.data.checkpointDiff.files.length} · +
                    {checkpointDiffQuery.data.checkpointDiff.totalAddedLines} / -{checkpointDiffQuery.data.checkpointDiff.totalRemovedLines}
                    {checkpointDiffQuery.data.checkpointDiff.truncated ? "（已截断）" : ""}
                  </Text>
                  <Text style={{ color: colors.foreground, fontSize: 10 }} selectable>
                    {checkpointDiffQuery.data.checkpointDiff.unifiedDiff || "（无代码差异）"}
                  </Text>
                </>
              ) : (
                <Text style={{ color: "#ef4444", fontSize: 11 }}>
                  {checkpointDiffQuery.data?.error || "无法计算 Diff"}
                </Text>
              )}
            </View>
          ) : null}
        </View>
      ) : null}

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

      {/* 运行中补充指令（下一步生效） */}
      {(() => {
        const steeringData = steeringQuery.data?.steering ?? null;
        const steeringNotes = steeringData?.notes ?? [];
        const pendingSteeringCount = steeringData?.pendingCount ?? steeringNotes.filter((n) => !n.consumedAtUtc).length;
        if (isTerminal && steeringNotes.length === 0) return null;
        return (
          <View
            style={{
              padding: 10,
              borderRadius: 8,
              backgroundColor: colors.surface0,
              borderWidth: 1,
              borderColor: pendingSteeringCount > 0 ? "#f59e0b" : colors.border,
              gap: 8,
            }}
          >
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
              <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
                补充指令（下一步生效{pendingSteeringCount > 0 ? ` · 待消费 ${pendingSteeringCount}` : ` · 共 ${steeringNotes.length}`}）
              </Text>
              {steeringData?.adapterName ? (
                <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                  {steeringData.adapterName} · {steeringData.supportsLiveSteering ? "支持即时追发" : "仅步骤边界安全排队"}
                </Text>
              ) : null}
            </View>
            {steeringData?.supportsLiveSteering === false && steeringData.steeringDegradationReason ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                ℹ {steeringData.steeringDegradationReason}
              </Text>
            ) : null}
            {steeringNotes.length > 0 ? (
              <View style={{ gap: 6 }}>
                {steeringNotes.slice(-8).map((n) => {
                  const statusLabel = n.consumedAtUtc
                    ? n.deliveryChannel === "live_delivered"
                      ? "✓ 已即时投递"
                      : `✓ 已消费${n.consumedByStepExecutionId ? ` (${n.consumedByStepExecutionId})` : ""}`
                    : n.deliveryChannel === "degraded_to_step_boundary"
                      ? "⏳ 已降级排队（下一步生效）"
                      : "⏳ 已排队（下一步生效）";
                  return (
                    <View
                      key={n.id}
                      style={{
                        padding: 8,
                        borderRadius: 6,
                        backgroundColor: colors.surface1,
                        borderWidth: 1,
                        borderColor: n.consumedAtUtc ? colors.border : "#f59e0b",
                        gap: 3,
                      }}
                    >
                      <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                        #{n.id} · {n.author} · r{n.baseRevision} · {statusLabel} · {formatShortTime(n.createdAtUtc)}
                      </Text>
                      <Text style={{ color: colors.foreground, fontSize: 12 }}>{n.content}</Text>
                    </View>
                  );
                })}
              </View>
            ) : (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>暂无运行中补充指令。</Text>
            )}
            {!isTerminal ? (
              <View style={{ gap: 6 }}>
                <View style={{ flexDirection: compact ? "column" : "row", gap: 6 }}>
                  <TextInput
                    value={steerContent}
                    onChangeText={setSteerContent}
                    placeholder="追加运行中补充/纠偏指令（默认下一步骤边界生效，不破坏 Prefix Cache）..."
                    placeholderTextColor={colors.foregroundMuted}
                    editable={!busy}
                    style={{ ...inputStyle, flex: 1 }}
                  />
                  <BoardButton
                    label="发送补充指令"
                    variant="primary"
                    disabled={busy || steerContent.trim().length === 0}
                    theme={theme}
                    onPress={() => {
                      const trimmed = steerContent.trim();
                      if (!trimmed) return;
                      onAction(
                        {
                          action: "steer-task",
                          taskId: task.id,
                          messageContent: trimmed,
                          steerLive,
                          steerDeliveryMode: steerLive ? "LiveIfSupported" : "NextStepBoundary",
                          steerAuthor: "human",
                          expectedRevision: task.revision,
                        },
                        (res) => {
                          if (res?.ok !== false) {
                            setSteerContent("");
                          }
                          invalidateDetail();
                        },
                      );
                    }}
                  />
                </View>
                <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                  <ChipButton
                    label="下一步骤边界注入（推荐）"
                    active={!steerLive}
                    theme={theme}
                    onPress={() => setSteerLive(false)}
                  />
                  <ChipButton
                    label="尝试即时追发（失败安全降级）"
                    active={steerLive}
                    theme={theme}
                    onPress={() => setSteerLive(true)}
                  />
                </View>
              </View>
            ) : null}
          </View>
        );
      })()}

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
