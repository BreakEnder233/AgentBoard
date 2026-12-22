import { Pressable, Text, View } from "react-native";
import type {
  WorkflowAnalyticsResult,
  WorkflowDefinition,
  WorkflowGraphEdge,
  WorkflowGraphNode,
  WorkflowGraphPreview,
  WorkflowStepExecution,
} from "../shared/board";
import { type BoardTheme, formatDurationSeconds, formatShortTime } from "./ui-primitives";
import {
  type ParallelBranchRuntimeState,
  type StepProgressNodeItem,
  buildWorkflowTopologyWaves,
  computeExecutionDurationSeconds,
  computeOverallCacheHitRate,
  formatBudgetsSummary,
  formatCacheHitRate,
  formatMetricGainPerMillion,
  formatMetricValue,
  formatShortCheckpointId,
  formatShortWorkflowRef,
  formatSignedMetricDelta,
  formatTokenCount,
  getStepStatusStyle,
  mergeStepExecutionsWithTrace,
  resolveParallelBranchStates,
  resolveStepDisplayMeta,
} from "./workflow-helpers";

export type { StepProgressNodeItem };

function SmallBadge({
  text,
  color,
  bg,
  borderColor,
}: {
  text: string;
  color: string;
  bg?: string;
  borderColor?: string;
}) {
  return (
    <View
      style={{
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        backgroundColor: bg ?? `${color}1a`,
        borderWidth: 1,
        borderColor: borderColor ?? `${color}55`,
      }}
    >
      <Text style={{ color, fontSize: 10, fontWeight: "600" }}>{text}</Text>
    </View>
  );
}

const MODEL_TIER_COLORS: Record<"pro" | "flash" | "lite" | "custom", string> = {
  pro: "#a855f7",
  flash: "#0ea5e9",
  lite: "#10b981",
  custom: "#6366f1",
};

function WorkflowStepCard({
  node,
  edges,
  definition,
  subflowDefinitions,
  graph,
  theme,
}: {
  node: WorkflowGraphNode;
  edges: WorkflowGraphEdge[];
  definition?: WorkflowDefinition | null;
  subflowDefinitions?: Record<string, WorkflowDefinition | null | undefined>;
  graph: WorkflowGraphPreview;
  theme: BoardTheme;
}) {
  const colors = theme.colors;
  const meta = resolveStepDisplayMeta(node, definition, subflowDefinitions, graph);
  const displayId = node.localStepId || node.id;
  const hasDistinctLabel = Boolean(node.label && node.label !== displayId && node.label !== node.id);

  return (
    <View
      style={{
        padding: 8,
        borderRadius: 6,
        backgroundColor: colors.surface1,
        borderWidth: 1,
        borderColor: node.isEntry || node.id === graph.entryStepId ? "#3b82f688" : colors.border,
        gap: 4,
      }}
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 5 }}>
        <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
          {hasDistinctLabel ? node.label : displayId}
        </Text>
        {hasDistinctLabel ? (
          <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>({displayId})</Text>
        ) : null}
        <SmallBadge text={node.kind} color={colors.foregroundMuted} bg={colors.surface0} borderColor={colors.border} />
        {node.isEntry || node.id === graph.entryStepId ? <SmallBadge text="入口" color="#3b82f6" /> : null}
        {node.isTerminal ? <SmallBadge text="终态" color="#16a34a" /> : null}
        {meta.joinMode ? (
          <SmallBadge
            text={`并行 join:${meta.joinMode} (${meta.parallelBranches.length}分支)`}
            color="#06b6d4"
          />
        ) : null}
        {meta.modelBadge ? (
          <SmallBadge
            text={`模型:${meta.modelBadge.label}`}
            color={MODEL_TIER_COLORS[meta.modelBadge.tierKind]}
          />
        ) : null}
        {meta.maxIterations ? (
          <SmallBadge
            text={`↺ ≤${meta.maxIterations}${meta.onMaxIterations ? ` → ${meta.onMaxIterations}` : ""}`}
            color="#d97706"
          />
        ) : null}
        {meta.branchTarget ? (
          <SmallBadge
            text={`${node.kind === "Publish" ? "分支发布" : "交付"} ${meta.branchTarget.mode} → ${meta.branchTarget.branch}`}
            color="#0ea5e9"
          />
        ) : null}
        {node.verifyMode ? (
          <SmallBadge
            text={`verify:${node.verifyMode}`}
            color={node.verifyMode === "Command" ? "#ef4444" : "#16a34a"}
          />
        ) : null}
        {meta.checkpoint ? (
          <SmallBadge
            text={`CP:${meta.checkpoint}${meta.checkpointLabel ? `(${meta.checkpointLabel})` : ""}`}
            color="#0ea5e9"
          />
        ) : null}
        {meta.includeDiff ? (
          <SmallBadge text={`diff:${meta.includeDiff}`} color="#6366f1" />
        ) : null}
        {meta.resourceLock ? (
          <SmallBadge text={`🔒 ${meta.resourceLock}`} color="#f59e0b" />
        ) : null}
        {meta.knowledgeSummary ? (
          <SmallBadge text={`知识:${meta.knowledgeSummary}`} color="#10b981" />
        ) : null}
        {node.workspace && node.workspace !== "Inherit" ? (
          <SmallBadge text={`ws:${node.workspace}`} color={colors.foregroundMuted} bg={colors.surface0} borderColor={colors.border} />
        ) : null}
        {node.session && node.session !== "Reuse" ? (
          <SmallBadge text={`sess:${node.session}`} color={colors.foregroundMuted} bg={colors.surface0} borderColor={colors.border} />
        ) : null}
      </View>

      {meta.parallelBranches.length > 0 ? (
        <View
          style={{
            padding: 6,
            borderRadius: 6,
            backgroundColor: "#06b6d40d",
            borderWidth: 1,
            borderColor: "#06b6d444",
            gap: 4,
          }}
        >
          <Text style={{ color: "#06b6d4", fontSize: 10, fontWeight: "700" }}>
            并行分支扇出 ({meta.parallelBranches.length})
          </Text>
          {meta.parallelBranches.map((br) => (
            <View
              key={br.compiledBranchId}
              style={{
                padding: 5,
                borderRadius: 5,
                backgroundColor: colors.surface0,
                borderWidth: 1,
                borderColor: colors.border,
                gap: 3,
              }}
            >
              <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 4 }}>
                <Text style={{ color: colors.foreground, fontSize: 11, fontWeight: "600" }}>
                  ⑂ {br.title}
                </Text>
                {br.title !== br.id ? (
                  <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>({br.id})</Text>
                ) : null}
                {br.modelBadge ? (
                  <SmallBadge text={`模型:${br.modelBadge.label}`} color={MODEL_TIER_COLORS[br.modelBadge.tierKind]} />
                ) : null}
                <SmallBadge
                  text={`ws:${br.workspace}`}
                  color={colors.foregroundMuted}
                  bg={colors.surface1}
                  borderColor={colors.border}
                />
                {br.includeDiff ? <SmallBadge text={`diff:${br.includeDiff}`} color="#6366f1" /> : null}
                {br.skills.map((sk) => (
                  <SmallBadge key={`${br.id}-${sk}`} text={sk} color="#8b5cf6" />
                ))}
              </View>
              {br.when ? (
                <Text style={{ color: colors.foregroundMuted, fontSize: 10 }} numberOfLines={1}>
                  条件 when: {br.when}
                </Text>
              ) : null}
            </View>
          ))}
        </View>
      ) : null}

      {meta.skills.length > 0 ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 4 }}>
          <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>Skills:</Text>
          {meta.skills.map((sk) => (
            <SmallBadge key={sk} text={sk} color="#8b5cf6" />
          ))}
        </View>
      ) : null}

      {meta.exitSummary ? (
        <Text style={{ color: "#d97706", fontSize: 10 }} numberOfLines={2}>
          {meta.exitSummary}
        </Text>
      ) : null}

      {node.when ? (
        <Text style={{ color: colors.foregroundMuted, fontSize: 10 }} numberOfLines={1}>
          条件 when: {node.when}
        </Text>
      ) : null}

      {edges.length > 0 ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, paddingTop: 2 }}>
          {edges.map((e, idx) => {
            const label = [
              e.branchName || e.kind,
              e.decisionRole ? `(${e.decisionRole})` : "",
            ]
              .filter(Boolean)
              .join(" ");
            return (
              <Text
                key={`${e.fromStepId}-${e.toStepId}-${idx}`}
                style={{
                  color: e.startsNewRound ? "#0ea5e9" : e.isLoopEdge ? "#d97706" : colors.foregroundMuted,
                  fontSize: 10,
                }}
              >
                {e.isLoopEdge ? "↺" : "→"} {label} → {e.toStepId}
                {e.startsNewRound ? " [新轮次]" : ""}
              </Text>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

/**
 * React Native 只读拓扑分层 + 子流程分组视图（无 DOM / 无 SVG）。
 */
export function WorkflowTopologyGraphView({
  graph,
  definition,
  subflowDefinitions,
  theme,
}: {
  graph: WorkflowGraphPreview;
  definition?: WorkflowDefinition | null;
  subflowDefinitions?: Record<string, WorkflowDefinition | null | undefined>;
  theme: BoardTheme;
}) {
  const colors = theme.colors;
  const waves = buildWorkflowTopologyWaves(graph);
  const edgesByFrom = new Map<string, WorkflowGraphEdge[]>();
  for (const edge of graph.edges ?? []) {
    const list = edgesByFrom.get(edge.fromStepId) ?? [];
    list.push(edge);
    edgesByFrom.set(edge.fromStepId, list);
  }

  const budgetsSummary = formatBudgetsSummary(graph.budgets);
  const contextFilesCount = graph.contextPrefix?.files?.length ?? 0;

  return (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
        <SmallBadge text={`入口: ${graph.entryStepId}`} color="#3b82f6" />
        <SmallBadge text={`节点 ${graph.nodeCount ?? graph.nodes.length}`} color={colors.foregroundMuted} bg={colors.surface1} borderColor={colors.border} />
        <SmallBadge text={`连边 ${graph.edgeCount ?? graph.edges?.length ?? 0}`} color={colors.foregroundMuted} bg={colors.surface1} borderColor={colors.border} />
        <SmallBadge text={`分层 ${waves.length} Wave`} color="#6366f1" />
        <SmallBadge text={`熔断 ${graph.maxTotalSteps}步`} color={colors.foregroundMuted} bg={colors.surface1} borderColor={colors.border} />
        {graph.hasCommandVerify ? <SmallBadge text="含 verify(command)" color="#ef4444" /> : null}
        {budgetsSummary ? <SmallBadge text={`预算: ${budgetsSummary}`} color="#f59e0b" /> : null}
        {contextFilesCount > 0 ? <SmallBadge text={`固定前缀: ${contextFilesCount}文件`} color="#10b981" /> : null}
      </View>

      {(graph.loopBoundaries ?? []).length > 0 ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 5 }}>
          {(graph.loopBoundaries ?? []).map((b) => (
            <SmallBadge
              key={b.loopKey || b.stepId}
              text={`↺ ${b.subflowDomainId || b.stepId} ≤${b.maxIterations} → ${b.onMaxIterations ?? "$escalate"}`}
              color="#d97706"
            />
          ))}
        </View>
      ) : null}

      <View style={{ gap: 8 }}>
        {waves.map((wave) => (
          <View
            key={`wave-${wave.waveIndex}`}
            style={{
              padding: 8,
              borderRadius: 8,
              backgroundColor: colors.surface0,
              borderWidth: 1,
              borderColor: colors.border,
              gap: 6,
            }}
          >
            <Text style={{ color: colors.foregroundMuted, fontSize: 10, fontWeight: "700" }}>
              WAVE {wave.waveIndex + 1}
            </Text>
            <View style={{ gap: 6 }}>
              {wave.items.map((item) => {
                if (item.kind === "node") {
                  return (
                    <WorkflowStepCard
                      key={item.node.id}
                      node={item.node}
                      edges={edgesByFrom.get(item.node.id) ?? []}
                      definition={definition}
                      subflowDefinitions={subflowDefinitions}
                      graph={graph}
                      theme={theme}
                    />
                  );
                }
                return (
                  <View
                    key={`subflow-${item.domainId}`}
                    style={{
                      padding: 8,
                      borderRadius: 8,
                      backgroundColor: "#6366f10c",
                      borderWidth: 1.5,
                      borderColor: "#6366f166",
                      gap: 6,
                    }}
                  >
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 4 }}>
                      <Text style={{ color: "#6366f1", fontSize: 11, fontWeight: "700" }}>
                        子流程分组 · {item.domainId}
                      </Text>
                      <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                        {formatShortWorkflowRef(item.subflowRef)} · {item.nodeCount} 步
                      </Text>
                    </View>
                    {item.waves.map((subWave) => (
                      <View key={`${item.domainId}-sw-${subWave.waveIndex}`} style={{ gap: 4 }}>
                        {item.waves.length > 1 ? (
                          <Text style={{ color: colors.foregroundMuted, fontSize: 9, fontWeight: "600" }}>
                            子层 {subWave.waveIndex + 1}
                          </Text>
                        ) : null}
                        {subWave.nodes.map((sNode) => (
                          <WorkflowStepCard
                            key={sNode.id}
                            node={sNode}
                            edges={edgesByFrom.get(sNode.id) ?? []}
                            definition={definition}
                            subflowDefinitions={subflowDefinitions}
                            graph={graph}
                            theme={theme}
                          />
                        ))}
                      </View>
                    ))}
                  </View>
                );
              })}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

export function ParallelBranchStatusPanel({
  branches,
  title,
  theme,
}: {
  branches: ParallelBranchRuntimeState[];
  title?: string;
  theme: BoardTheme;
}) {
  const colors = theme.colors;
  if (branches.length === 0) return null;

  return (
    <View
      style={{
        padding: 7,
        borderRadius: 6,
        backgroundColor: "#06b6d40d",
        borderWidth: 1,
        borderColor: "#06b6d444",
        gap: 5,
      }}
    >
      <Text style={{ color: "#06b6d4", fontSize: 11, fontWeight: "700" }}>
        {title || `并行分支状态 (${branches.length})`}
      </Text>
      <View style={{ gap: 4 }}>
        {branches.map((br) => {
          const st = getStepStatusStyle(br.status);
          const ex = br.exec;
          const durSec = ex ? computeExecutionDurationSeconds(ex) : null;
          const inTok = ex?.inputTokens ?? 0;
          const outTok = ex?.outputTokens ?? 0;
          const cachedTok = ex?.cachedTokens ?? 0;
          const hasTok = inTok > 0 || outTok > 0 || cachedTok > 0;
          return (
            <View
              key={br.compiledBranchId}
              style={{
                padding: 6,
                borderRadius: 5,
                backgroundColor: colors.surface0,
                borderWidth: 1,
                borderColor: colors.border,
                gap: 2,
              }}
            >
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 4 }}>
                <Text style={{ color: st.color, fontSize: 11, fontWeight: "700" }}>
                  {st.icon} ⑂ {br.branchId} · {st.label}
                </Text>
                <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                  {ex?.model ? `${ex.adapterName ? `${ex.adapterName}/` : ""}${ex.model}` : "待调度"}
                  {durSec !== null ? ` · ${formatDurationSeconds(durSec)}` : ""}
                </Text>
              </View>
              {(hasTok || ex?.verdict) ? (
                <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                  {ex?.verdict ? (
                    <Text style={{ color: colors.foreground, fontSize: 10, fontWeight: "600" }}>
                      裁决：{ex.verdict}
                    </Text>
                  ) : null}
                  {hasTok ? (
                    <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                      Token：输入 {formatTokenCount(inTok)} / 输出 {formatTokenCount(outTok)}
                      {cachedTok > 0 ? ` / 缓存 ${formatTokenCount(cachedTok)}` : ""}
                    </Text>
                  ) : null}
                </View>
              ) : null}
              {ex?.error ? (
                <Text style={{ color: "#ef4444", fontSize: 10 }} numberOfLines={2}>
                  错误：{ex.error}
                </Text>
              ) : ex?.summary ? (
                <Text style={{ color: colors.foregroundMuted, fontSize: 10 }} numberOfLines={2}>
                  {ex.summary}
                </Text>
              ) : null}
            </View>
          );
        })}
      </View>
    </View>
  );
}

/**
 * 可点击步骤状态胶囊条 + 就地展开步骤详情面板（供 TaskDetailPanel 与 SessionLocalWorkflowsPanel 共用）。
 */
export function WorkflowStepProgressStrip({
  nodes,
  executions,
  traceExecutions,
  traceLoading,
  currentStepId,
  runStatus,
  taskStatus,
  isWaitingApproval,
  expandedStepId,
  onToggleStep,
  theme,
}: {
  nodes: StepProgressNodeItem[];
  executions: WorkflowStepExecution[];
  traceExecutions?: WorkflowStepExecution[] | null;
  traceLoading?: boolean;
  currentStepId?: string | null;
  runStatus?: string;
  taskStatus?: string;
  isWaitingApproval: boolean;
  expandedStepId: string | null;
  onToggleStep: (stepId: string) => void;
  theme: BoardTheme;
}) {
  const colors = theme.colors;
  const mergedExecutions = mergeStepExecutionsWithTrace(executions, traceExecutions);
  const selectedNode = expandedStepId ? nodes.find((n) => n.id === expandedStepId) ?? null : null;
  const selectedBranchStates =
    selectedNode && (selectedNode.kind === "Parallel" || (selectedNode.branchIds?.length ?? 0) > 0)
      ? resolveParallelBranchStates(selectedNode, mergedExecutions)
      : [];
  const selectedExecs = expandedStepId
    ? mergedExecutions
        .filter((ex) => ex.stepId === expandedStepId)
        .sort((a, b) => a.sequence - b.sequence || a.globalAttempt - b.globalAttempt)
    : [];

  return (
    <View style={{ gap: 6 }}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
        {nodes.map((node, idx) => {
          const isCurrent = currentStepId === node.id;
          const isExpanded = expandedStepId === node.id;
          const isParallelNode = node.kind === "Parallel" || (node.branchIds?.length ?? 0) > 0;
          const branchStates = isParallelNode ? resolveParallelBranchStates(node, mergedExecutions) : [];
          const completedBranches = branchStates.filter(
            (b) => b.status === "Completed" || b.status === "Done" || b.status === "Skipped",
          ).length;
          let status = node.exec?.status ?? "Pending";
          if (isCurrent && isWaitingApproval) status = "WaitingApproval";
          else if (
            isCurrent &&
            (taskStatus === "Running" || runStatus === "Running" || runStatus === "WaitingVerify") &&
            status === "Pending"
          ) {
            status = "Running";
          }
          const st = getStepStatusStyle(status);
          return (
            <View key={node.id} style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
              {idx > 0 ? <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>→</Text> : null}
              <Pressable
                accessibilityRole="button"
                onPress={() => onToggleStep(node.id)}
                style={{
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 6,
                  borderWidth: isExpanded || isCurrent ? 1.5 : 1,
                  borderColor: isExpanded ? colors.foreground : isCurrent ? st.color : colors.border,
                  backgroundColor: st.bg,
                }}
              >
                <Text style={{ color: st.color, fontSize: 11, fontWeight: "600" }}>
                  {st.icon} {isParallelNode ? "⑂ " : ""}
                  {node.label}
                  {isParallelNode && branchStates.length > 0 ? ` (${completedBranches}/${branchStates.length})` : ""}
                  {node.exec && node.exec.loopIteration > 0 ? ` (L${node.exec.loopIteration})` : ""}
                  {isExpanded ? " ▾" : " ▸"}
                </Text>
              </Pressable>
            </View>
          );
        })}
      </View>

      {expandedStepId ? (
        <View
          style={{
            padding: 8,
            borderRadius: 8,
            backgroundColor: colors.surface1,
            borderWidth: 1,
            borderColor: colors.border,
            gap: 6,
          }}
        >
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
            <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700", flex: 1 }}>
              步骤详情 · {selectedNode?.label ?? expandedStepId}
              {selectedNode && selectedNode.label !== selectedNode.id ? ` (${selectedNode.id})` : ""}
              {selectedNode?.kind ? ` · ${selectedNode.kind}` : ""}
            </Text>
            <Pressable accessibilityRole="button" onPress={() => onToggleStep(expandedStepId)}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>收起</Text>
            </Pressable>
          </View>

          {selectedBranchStates.length > 0 ? (
            <ParallelBranchStatusPanel
              branches={selectedBranchStates}
              title={`并行分支明细 (${selectedBranchStates.length})`}
              theme={theme}
            />
          ) : null}

          {traceLoading && selectedExecs.length > 0 && !traceExecutions?.length ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>正在加载模型与单步 Token 明细…</Text>
          ) : null}

          {selectedExecs.length === 0 && selectedBranchStates.length === 0 ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              该步骤尚未产生执行记录（待执行）。
            </Text>
          ) : (
            <View style={{ gap: 6 }}>
              {selectedExecs.map((ex) => {
                const st = getStepStatusStyle(ex.status);
                const durSec = computeExecutionDurationSeconds(ex);
                const durText = durSec !== null ? formatDurationSeconds(durSec) : "进行中";
                const inTok = ex.inputTokens ?? 0;
                const outTok = ex.outputTokens ?? 0;
                const cachedTok = ex.cachedTokens ?? 0;
                const cost = ex.estimatedCostUsd ?? 0;
                const hasTokens = inTok > 0 || outTok > 0 || cachedTok > 0;
                const modelText = ex.model
                  ? ex.adapterName
                    ? `${ex.adapterName} / ${ex.model}`
                    : ex.model
                  : ex.stepKind === "Agent"
                    ? "未记录模型"
                    : "服务端执行";

                return (
                  <View
                    key={ex.executionId || `${ex.stepId}-${ex.sequence}-${ex.globalAttempt}`}
                    style={{
                      padding: 7,
                      borderRadius: 6,
                      backgroundColor: colors.surface0,
                      borderWidth: 1,
                      borderColor: colors.border,
                      gap: 4,
                    }}
                  >
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 4 }}>
                      <Text style={{ color: st.color, fontSize: 11, fontWeight: "700" }}>
                        {st.icon} 第 {ex.globalAttempt} 次尝试
                        {ex.loopIteration > 0 ? ` (循环 #${ex.loopIteration})` : ""} · {st.label}
                      </Text>
                      <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                        耗时 {durText}
                        {ex.startedAtUtc ? ` · ${formatShortTime(ex.startedAtUtc)}` : ""}
                      </Text>
                    </View>

                    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                      <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                        模型：{modelText}
                      </Text>
                      <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                        Token：
                        {hasTokens
                          ? `输入 ${formatTokenCount(inTok)} / 输出 ${formatTokenCount(outTok)}${cachedTok > 0 ? ` / 缓存 ${formatTokenCount(cachedTok)}` : ""}${cost > 0 ? ` · $${cost.toFixed(4)}` : ""}`
                          : "-"}
                      </Text>
                      {ex.verdict ? (
                        <Text style={{ color: colors.foreground, fontSize: 10, fontWeight: "600" }}>
                          裁决：{ex.verdict}
                        </Text>
                      ) : null}
                      {ex.nextStepId ? (
                        <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                          流转：{ex.transitionEdgeKind ?? "next"} → {ex.nextStepId}
                        </Text>
                      ) : null}
                      {(ex.advanceRejectionCount ?? 0) > 0 ? (
                        <Text style={{ color: "#d97706", fontSize: 10 }}>
                          门禁退回：{ex.advanceRejectionCount} 次
                        </Text>
                      ) : null}
                    </View>

                    {ex.skillsUsed && ex.skillsUsed.length > 0 ? (
                      <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                        Skills：{ex.skillsUsed.join(", ")}
                      </Text>
                    ) : null}

                    {ex.artifactPath ? (
                      <Text style={{ color: colors.foregroundMuted, fontSize: 10 }} selectable>
                        产物：{ex.artifactPath}
                      </Text>
                    ) : null}

                    {ex.error ? (
                      <Text style={{ color: "#ef4444", fontSize: 11 }} selectable>
                        错误：{ex.error}
                      </Text>
                    ) : null}

                    {ex.summary ? (
                      <Text style={{ color: colors.foreground, fontSize: 11 }} selectable>
                        摘要：{ex.summary}
                      </Text>
                    ) : null}
                  </View>
                );
              })}
            </View>
          )}
        </View>
      ) : null}
    </View>
  );
}

/**
 * 分轮 Token / Cache 命中率 / KPI 收益统计视图（React Native，支持单次运行与模板聚合分析）。
 */
export function WorkflowRoundAnalyticsView({
  analytics,
  theme,
  compact,
  title,
}: {
  analytics: WorkflowAnalyticsResult;
  theme: BoardTheme;
  compact?: boolean;
  title?: string;
}) {
  const colors = theme.colors;
  const rounds = analytics.rounds ?? [];
  const overallCacheRate = computeOverallCacheHitRate(analytics.totalInputTokens, analytics.totalCachedTokens);

  return (
    <View
      style={{
        padding: 8,
        borderRadius: 8,
        backgroundColor: colors.surface1,
        borderWidth: 1,
        borderColor: colors.border,
        gap: 8,
      }}
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
        <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
          {title || "分轮 Token / Cache / KPI 统计"}
        </Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 5 }}>
          {analytics.totalRuns > 1 ? (
            <SmallBadge
              text={`运行 ${analytics.totalRuns} · 完成率 ${(analytics.completionRate * 100).toFixed(0)}%`}
              color="#3b82f6"
            />
          ) : null}
          <SmallBadge text={`总输入 ${formatTokenCount(analytics.totalInputTokens)}`} color="#6366f1" />
          <SmallBadge
            text={`缓存 ${formatTokenCount(analytics.totalCachedTokens)} (${formatCacheHitRate(overallCacheRate)})`}
            color="#10b981"
          />
          <SmallBadge text={`输出 ${formatTokenCount(analytics.totalOutputTokens)}`} color="#0ea5e9" />
          {analytics.totalEstimatedCostUsd > 0 ? (
            <SmallBadge text={`$${analytics.totalEstimatedCostUsd.toFixed(4)}`} color="#f59e0b" />
          ) : null}
        </View>
      </View>

      {rounds.length === 0 ? (
        <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>暂无分轮统计数据。</Text>
      ) : (
        <View style={{ gap: 6 }}>
          {rounds.map((r) => {
            const metricEntries = Object.entries(r.metrics ?? {});
            const deltaKeys = Object.keys(r.metricDeltas ?? {});
            const allMetricKeys = [...new Set([...metricEntries.map(([k]) => k), ...deltaKeys])];
            const hasCp = Boolean(r.startCheckpointId || r.endCheckpointId);
            return (
              <View
                key={`round-${r.roundIndex}`}
                style={{
                  padding: 7,
                  borderRadius: 6,
                  backgroundColor: colors.surface0,
                  borderWidth: 1,
                  borderColor: colors.border,
                  gap: 4,
                }}
              >
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                    <SmallBadge text={`Round ${r.roundIndex}`} color="#6366f1" />
                    <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                      {r.stepExecutionCount} 步
                      {typeof r.durationSeconds === "number" ? ` · ${formatDurationSeconds(r.durationSeconds)}` : ""}
                    </Text>
                  </View>
                  {hasCp ? (
                    <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                      CP: {formatShortCheckpointId(r.startCheckpointId)} → {formatShortCheckpointId(r.endCheckpointId)}
                    </Text>
                  ) : null}
                </View>

                <View style={{ flexDirection: compact ? "column" : "row", flexWrap: "wrap", gap: compact ? 3 : 10 }}>
                  <Text style={{ color: colors.foreground, fontSize: 11 }}>
                    输入 {formatTokenCount(r.inputTokens)} · 缓存 {formatTokenCount(r.cachedTokens)} (命中{" "}
                    {formatCacheHitRate(r.cacheHitRate)}) · 输出 {formatTokenCount(r.outputTokens)}
                  </Text>
                  <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                    估算费用 ${r.estimatedCostUsd.toFixed(4)}
                  </Text>
                </View>

                {allMetricKeys.length > 0 ? (
                  <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 5, paddingTop: 2 }}>
                    {allMetricKeys.map((mKey) => {
                      const val = r.metrics?.[mKey];
                      const delta = r.metricDeltas?.[mKey];
                      const gain = r.metricGainPerMillionTokens?.[mKey];
                      const deltaColor =
                        typeof delta === "number" && delta > 0
                          ? "#16a34a"
                          : typeof delta === "number" && delta < 0
                            ? "#ef4444"
                            : colors.foregroundMuted;
                      return (
                        <View
                          key={`${r.roundIndex}-${mKey}`}
                          style={{
                            paddingHorizontal: 6,
                            paddingVertical: 3,
                            borderRadius: 4,
                            backgroundColor: colors.surface1,
                            borderWidth: 1,
                            borderColor: colors.border,
                          }}
                        >
                          <Text style={{ color: colors.foreground, fontSize: 10, fontWeight: "600" }}>
                            {mKey}: {formatMetricValue(val)}
                            {delta !== undefined ? (
                              <Text style={{ color: deltaColor }}> ({formatSignedMetricDelta(delta)})</Text>
                            ) : null}
                            {gain !== undefined && gain !== null ? (
                              <Text style={{ color: colors.foregroundMuted }}> · {formatMetricGainPerMillion(gain)}</Text>
                            ) : null}
                          </Text>
                        </View>
                      );
                    })}
                  </View>
                ) : null}
              </View>
            );
          })}
        </View>
      )}

      {analytics.modelUsage.length > 0 ? (
        <View style={{ gap: 4, paddingTop: 4, borderTopWidth: 1, borderTopColor: colors.border }}>
          <Text style={{ color: colors.foregroundMuted, fontSize: 10, fontWeight: "700" }}>
            分模型用量 ({analytics.modelUsage.length})
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            {analytics.modelUsage.map((m) => (
              <Text
                key={`${m.adapterName}-${m.model}`}
                style={{ color: colors.foregroundMuted, fontSize: 10 }}
              >
                {m.adapterName}/{m.model} ({m.stepExecutionCount}次): 入{formatTokenCount(m.inputTokens)} / 缓
                {formatTokenCount(m.cachedTokens)} / 出{formatTokenCount(m.outputTokens)}
                {m.estimatedCostUsd > 0 ? ` · $${m.estimatedCostUsd.toFixed(4)}` : ""}
              </Text>
            ))}
          </View>
        </View>
      ) : null}
    </View>
  );
}
