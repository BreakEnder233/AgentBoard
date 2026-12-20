import { Pressable, Text, View } from "react-native";
import type {
  WorkflowDefinition,
  WorkflowGraphEdge,
  WorkflowGraphNode,
  WorkflowGraphPreview,
  WorkflowStepExecution,
} from "../shared/board";
import { type BoardTheme, formatDurationSeconds, formatShortTime } from "./ui-primitives";
import {
  buildWorkflowTopologyWaves,
  computeExecutionDurationSeconds,
  formatShortWorkflowRef,
  formatTokenCount,
  getStepStatusStyle,
  mergeStepExecutionsWithTrace,
  resolveStepDisplayMeta,
} from "./workflow-helpers";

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
        {node.workspace && node.workspace !== "Inherit" ? (
          <SmallBadge text={`ws:${node.workspace}`} color={colors.foregroundMuted} bg={colors.surface0} borderColor={colors.border} />
        ) : null}
        {node.session && node.session !== "Reuse" ? (
          <SmallBadge text={`sess:${node.session}`} color={colors.foregroundMuted} bg={colors.surface0} borderColor={colors.border} />
        ) : null}
      </View>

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
                  color: e.isLoopEdge ? "#d97706" : colors.foregroundMuted,
                  fontSize: 10,
                }}
              >
                {e.isLoopEdge ? "↺" : "→"} {label} → {e.toStepId}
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

  return (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
        <SmallBadge text={`入口: ${graph.entryStepId}`} color="#3b82f6" />
        <SmallBadge text={`节点 ${graph.nodeCount ?? graph.nodes.length}`} color={colors.foregroundMuted} bg={colors.surface1} borderColor={colors.border} />
        <SmallBadge text={`连边 ${graph.edgeCount ?? graph.edges?.length ?? 0}`} color={colors.foregroundMuted} bg={colors.surface1} borderColor={colors.border} />
        <SmallBadge text={`分层 ${waves.length} Wave`} color="#6366f1" />
        <SmallBadge text={`熔断 ${graph.maxTotalSteps}步`} color={colors.foregroundMuted} bg={colors.surface1} borderColor={colors.border} />
        {graph.hasCommandVerify ? <SmallBadge text="含 verify(command)" color="#ef4444" /> : null}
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

export interface StepProgressNodeItem {
  id: string;
  label: string;
  kind: string;
  exec?: WorkflowStepExecution;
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
                  {st.icon} {node.label}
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

          {traceLoading && selectedExecs.length > 0 && !traceExecutions?.length ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>正在加载模型与单步 Token 明细…</Text>
          ) : null}

          {selectedExecs.length === 0 ? (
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
