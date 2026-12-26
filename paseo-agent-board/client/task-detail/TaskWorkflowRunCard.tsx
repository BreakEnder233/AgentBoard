import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { Text, TextInput, View } from "react-native";
import {
  type BoardTask,
  type WorkflowGraphPreview,
  type WorkflowRunDetail,
  queryBoardDataRpc,
  type runBoardActionRpc,
} from "../../shared/board";
import { BoardButton, getInputStyle } from "../ui-primitives";
import {
  buildStepProgressNodes,
  getStepStatusStyle,
  resolveParallelBranchStates,
} from "../workflow-helpers";
import {
  ParallelBranchStatusPanel,
  WorkflowRoundAnalyticsView,
  WorkflowStepProgressStrip,
} from "../workflow-views";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

export function TaskWorkflowApprovalCard({
  task,
  wfRun,
  busy,
  theme,
  onAction,
  onInvalidate,
}: {
  task: BoardTask;
  wfRun: WorkflowRunDetail | null;
  busy: boolean;
  theme: PluginScreenProps["theme"];
  onAction: (
    payload: ActionPayload,
    onDone?: (res?: { ok: boolean; errorCode?: string | null; divergedFiles?: string[]; message?: string }) => void,
  ) => void;
  onInvalidate: () => void;
}) {
  const colors = theme.colors;
  const inputStyle = getInputStyle(theme);
  const runQuery = useRpc(queryBoardDataRpc);

  const [approvalNote, setApprovalNote] = useState("");
  const [approvalNoteError, setApprovalNoteError] = useState<string | null>(null);

  const isWorkflowApprovalWait = task.status === "Waiting" && task.waitKind === "WorkflowApproval";

  const wfApprovalQuery = useQuery({
    queryKey: [
      "agentboard",
      "workflowApproval",
      task.workflowRunId ?? "",
      wfRun?.run.currentExecutionId ?? wfRun?.run.currentStepId ?? "",
    ],
    queryFn: () => runQuery({ kind: "workflow-approval", runId: task.workflowRunId! }),
    enabled: Boolean(
      isWorkflowApprovalWait &&
        task.workflowRunId &&
        !wfRun?.pendingApproval?.approvalNonce,
    ),
  });

  if (!isWorkflowApprovalWait || !task.workflowRunId) {
    return null;
  }

  const pendingApproval = wfRun?.pendingApproval ?? wfApprovalQuery.data?.workflowApproval ?? null;

  return (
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
                onInvalidate();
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
                onInvalidate();
              },
            );
          }}
        />
      </View>
    </View>
  );
}

export function TaskWorkflowRunCard({
  task,
  wfRun,
  wfPreview,
  isTerminal,
  isWorkflowApprovalWait,
  compact,
  theme,
}: {
  task: BoardTask;
  wfRun: WorkflowRunDetail | null;
  wfPreview: WorkflowGraphPreview | null;
  isTerminal: boolean;
  isWorkflowApprovalWait: boolean;
  compact: boolean;
  theme: PluginScreenProps["theme"];
}) {
  const colors = theme.colors;
  const runQuery = useRpc(queryBoardDataRpc);

  const [expandedStepId, setExpandedStepId] = useState<string | null>(null);
  const [roundsExpanded, setRoundsExpanded] = useState(false);

  useEffect(() => {
    setExpandedStepId(null);
    setRoundsExpanded(false);
  }, [task.id]);

  const wfTraceQuery = useQuery({
    queryKey: ["agentboard", "workflowTrace", task.workflowRunId ?? ""],
    queryFn: () => runQuery({ kind: "workflow-trace", runId: task.workflowRunId! }),
    enabled: Boolean(task.workflowRunId && expandedStepId),
    refetchInterval: expandedStepId && !isTerminal ? 5000 : false,
  });

  const wfAnalyticsQuery = useQuery({
    queryKey: ["agentboard", "workflowAnalyticsRun", task.workflowRunId ?? ""],
    queryFn: () => runQuery({ kind: "workflow-analytics", runId: task.workflowRunId!, includeRounds: true }),
    enabled: Boolean(task.workflowRunId),
    refetchInterval: !isTerminal ? 8000 : false,
  });

  const wfAnalytics = wfAnalyticsQuery.data?.workflowAnalytics ?? null;

  const stepProgressNodes = useMemo(
    () => buildStepProgressNodes(wfPreview, wfRun?.executions ?? [], wfRun?.run.currentStepId),
    [wfPreview, wfRun],
  );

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

  return (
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
  );
}
