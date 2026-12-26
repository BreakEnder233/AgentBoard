import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { queryBoardDataRpc, runBoardActionRpc } from "../../shared/board";
import { BoardButton, ChipButton, PanelContainer, formatShortTime, getInputStyle } from "../ui-primitives";
import {
  buildStepProgressNodes,
  formatShortWorkflowRef,
  getStepStatusStyle,
  resolveParallelBranchStates,
  resolveWorkflowInputs,
} from "../workflow-helpers";
import {
  ParallelBranchStatusPanel,
  WorkflowRoundAnalyticsView,
  WorkflowStepProgressStrip,
} from "../workflow-views";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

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
