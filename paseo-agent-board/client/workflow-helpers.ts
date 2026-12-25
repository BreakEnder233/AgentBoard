import type {
  MergeFailureKind,
  TaskEvent,
  WorkflowBudgetsSpec,
  WorkflowCompiledBudgets,
  WorkflowDefinition,
  WorkflowExitConditions,
  WorkflowGraphEdge,
  WorkflowGraphNode,
  WorkflowGraphPreview,
  WorkflowInputDefinition,
  WorkflowItem,
  WorkflowKnowledgeSpec,
  WorkflowParallelBranchDefinition,
  WorkflowStepDefinition,
  WorkflowStepExecution,
  WorkflowSubflowDomainPreview,
} from "../shared/board";

export const SCOPE_REVISION_STATUS_LABELS: Record<string, string> = {
  Approved: "已批准",
  Pending: "待审批",
  Rejected: "已驳回",
  Superseded: "已失效/终态关闭",
};

export const MERGE_FAILURE_KIND_LABELS: Record<string, string> = {
  None: "无",
  RebaseConflict: "变基冲突",
  VerifyFailed: "验证失败",
  PushRejected: "推送被拒",
  WorkspaceInvalid: "工作区无效",
  InternalError: "内部异常",
  DeliveryVerificationFailed: "交付校验失败",
  TransientNetworkFailed: "纯网络抖动故障",
};

export interface ClassifiedMergeFailure {
  kind: MergeFailureKind;
  label: string;
  isTransientNetwork: boolean;
  hint: string;
}

export function classifyTaskMergeFailure(
  lastError: string | null | undefined,
  events?: TaskEvent[],
): ClassifiedMergeFailure | null {
  const errText = (lastError ?? "").trim();
  const latestFailEvent = events
    ?.slice()
    .reverse()
    .find((e) => e.kind === "MergeFailed" || e.kind === "DeliveryMismatch");
  const combined = `${errText}\n${latestFailEvent?.message ?? ""}`;
  if (!combined.trim()) return null;

  if (
    /TRANSIENT_NETWORK_FAILED|纯网络故障|瞬时网络故障|纯网络抖动|不计入代码修复失败次数|不会拉起\s*LLM\s*修复会话|svn commit 遇瞬时网络故障/i.test(
      combined,
    )
  ) {
    return {
      kind: "TransientNetworkFailed",
      label: MERGE_FAILURE_KIND_LABELS.TransientNetworkFailed,
      isTransientNetwork: true,
      hint: "远端网络瞬时抖动导致推送/提交失败（代码变更与本地验证均无异常，未计入修复失败次数），待网络恢复后直接重试合入即可。",
    };
  }
  if (/交付校验未通过|DeliveryVerificationFailed|DeliveryMismatch|READ_ONLY_REVIEW_MUTATED_WORKTREE/i.test(combined)) {
    return {
      kind: "DeliveryVerificationFailed",
      label: MERGE_FAILURE_KIND_LABELS.DeliveryVerificationFailed,
      isTransientNetwork: false,
      hint: "交付范围或字节校验未通过（区别于网络故障），请核查改动范围与审阅结论。",
    };
  }
  if (/推送被拒|PUSH_REJECTED/i.test(combined)) {
    return {
      kind: "PushRejected",
      label: MERGE_FAILURE_KIND_LABELS.PushRejected,
      isTransientNetwork: false,
      hint: "上游主干已推进导致推送被拒，需同步最新主干后重交卷。",
    };
  }
  if (/变基冲突|REBASE_CONFLICT/i.test(combined)) {
    return {
      kind: "RebaseConflict",
      label: MERGE_FAILURE_KIND_LABELS.RebaseConflict,
      isTransientNetwork: false,
      hint: "合入主干时发生代码变基冲突，需解决冲突后重新验证提交。",
    };
  }
  if (/验证失败|VerifyFailed|测试失败/i.test(combined)) {
    return {
      kind: "VerifyFailed",
      label: MERGE_FAILURE_KIND_LABELS.VerifyFailed,
      isTransientNetwork: false,
      hint: "合入前构建或测试验证未通过，需修复代码或测试后重新提交。",
    };
  }
  return null;
}

export interface WorkflowInputSpec {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description?: string;
}

function stripYamlQuotes(raw: string): string {
  const s = raw.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

function stripInlineYamlComment(raw: string): string {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (ch === "#" && !inSingle && !inDouble && (i === 0 || raw[i - 1] === " " || raw[i - 1] === "\t")) {
      return raw.slice(0, i).trim();
    }
  }
  return raw.trim();
}

function isTopLevelInputsHeader(trimmed: string): boolean {
  if (!trimmed.startsWith("inputs:")) return false;
  const rest = trimmed.slice("inputs:".length).trim();
  return rest.length === 0 || rest.startsWith("#");
}

/**
 * 优先直接消费后端 GET /api/workflows/item 返回的结构化 definition.inputs；
 * 仅在后端未提供 definition 时安全降级扫描顶层 inputs 块。
 */
export function resolveWorkflowInputs(workflowItem?: WorkflowItem | null): WorkflowInputSpec[] {
  const structuredInputs = workflowItem?.definition?.inputs;
  if (structuredInputs && typeof structuredInputs === "object") {
    return Object.entries(structuredInputs).map(([name, spec]) => ({
      name,
      type: spec.type || "string",
      required: Boolean(spec.required),
      defaultValue:
        spec.default !== undefined && spec.default !== null && spec.default !== ""
          ? String(spec.default)
          : undefined,
      description: spec.description ?? undefined,
    }));
  }
  return parseWorkflowInputsFromYaml(workflowItem?.yamlContent);
}

/**
 * 仅作无结构化 definition 时的安全兜底，优先使用 resolveWorkflowInputs(workflowItem)。
 */
export function parseWorkflowInputsFromYaml(yamlContent?: string | null): WorkflowInputSpec[] {
  if (!yamlContent) return [];
  const lines = yamlContent.replace(/\r\n/g, "\n").split("\n");
  const result: WorkflowInputSpec[] = [];

  let inInputsBlock = false;
  let inputsIndent = -1;
  let currentIndent = -1;
  let current: WorkflowInputSpec | null = null;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const indent = rawLine.length - rawLine.trimStart().length;

    if (!inInputsBlock) {
      if (indent === 0 && isTopLevelInputsHeader(trimmed)) {
        inInputsBlock = true;
        inputsIndent = indent;
      }
      continue;
    }

    if (indent <= inputsIndent) break;

    const cleanLine = stripInlineYamlComment(trimmed);
    const kvIdx = cleanLine.indexOf(":");
    if (kvIdx <= 0) continue;
    const key = cleanLine.slice(0, kvIdx).trim();
    const val = cleanLine.slice(kvIdx + 1).trim();

    if (current === null || indent <= currentIndent) {
      if (current) result.push(current);
      currentIndent = indent;
      current = {
        name: stripYamlQuotes(key),
        type: "string",
        required: false,
        defaultValue: val ? stripYamlQuotes(val) : undefined,
      };
    } else if (current) {
      if (key === "type" && val) current.type = stripYamlQuotes(val);
      else if (key === "required") current.required = val.toLowerCase() === "true";
      else if (key === "default" && val !== "null" && val !== "~") current.defaultValue = stripYamlQuotes(val);
      else if (key === "description" && val) current.description = stripYamlQuotes(val);
    }
  }

  if (current) result.push(current);
  return result;
}

export function formatShortWorkflowRef(workflowId?: string | null): string {
  if (!workflowId) return "";
  return workflowId.replace(/^(builtin|global|repo):/i, "");
}

export function getStepStatusStyle(status: string): {
  icon: string;
  label: string;
  color: string;
  bg: string;
} {
  switch (status) {
    case "Completed":
    case "Done":
      return { icon: "✓", label: "已完成", color: "#16a34a", bg: "#16a34a1a" };
    case "Running":
      return { icon: "●", label: "执行中", color: "#3b82f6", bg: "#3b82f61a" };
    case "WaitingApproval":
      return { icon: "⏳", label: "待审批", color: "#d97706", bg: "#f59e0b22" };
    case "WaitingVerify":
      return { icon: "🧪", label: "验证中", color: "#06b6d4", bg: "#06b6d41a" };
    case "WaitingMerge":
      return { icon: "🔀", label: "待合入", color: "#0ea5e9", bg: "#0ea5e91a" };
    case "Skipped":
      return { icon: "↷", label: "已跳过", color: "#64748b", bg: "#64748b1a" };
    case "Failed":
      return { icon: "✕", label: "失败", color: "#ef4444", bg: "#ef44441a" };
    case "Escalated":
      return { icon: "✕", label: "升级中断", color: "#ef4444", bg: "#ef44441a" };
    case "Cancelled":
      return { icon: "⊘", label: "已中止", color: "#64748b", bg: "#64748b1a" };
    default:
      return { icon: "○", label: "待执行", color: "#64748b", bg: "transparent" };
  }
}

export interface TopoNodeWave {
  waveIndex: number;
  nodes: WorkflowGraphNode[];
}

export type TopoWaveItem =
  | { kind: "node"; node: WorkflowGraphNode }
  | {
      kind: "subflow";
      domainId: string;
      subflowRef: string;
      entryStepId: string;
      waves: TopoNodeWave[];
      nodeCount: number;
    };

export interface WorkflowTopologyWave {
  waveIndex: number;
  items: TopoWaveItem[];
}

function layerItemsTopologically<T>(
  ids: string[],
  itemById: Map<string, T>,
  forwardEdges: Array<{ from: string; to: string }>,
  entryId?: string | null,
): Array<{ waveIndex: number; items: T[] }> {
  if (ids.length === 0) return [];

  const indexOrder = new Map<string, number>();
  ids.forEach((id, idx) => indexOrder.set(id, idx));

  const inDegree = new Map<string, number>();
  const adj = new Map<string, string[]>();
  const wave = new Map<string, number>();

  for (const id of ids) {
    inDegree.set(id, 0);
    adj.set(id, []);
    wave.set(id, 0);
  }

  const seenEdge = new Set<string>();
  for (const edge of forwardEdges) {
    if (edge.from === edge.to) continue;
    if (!itemById.has(edge.from) || !itemById.has(edge.to)) continue;
    const key = `${edge.from}\0${edge.to}`;
    if (seenEdge.has(key)) continue;
    seenEdge.add(key);
    adj.get(edge.from)!.push(edge.to);
    inDegree.set(edge.to, (inDegree.get(edge.to) ?? 0) + 1);
  }

  const ready: string[] = ids.filter((id) => (inDegree.get(id) ?? 0) === 0);
  const sortQueue = () => {
    ready.sort((a, b) => {
      const wa = wave.get(a) ?? 0;
      const wb = wave.get(b) ?? 0;
      if (wa !== wb) return wa - wb;
      if (entryId) {
        if (a === entryId && b !== entryId) return -1;
        if (b === entryId && a !== entryId) return 1;
      }
      return (indexOrder.get(a) ?? 0) - (indexOrder.get(b) ?? 0);
    });
  };
  sortQueue();

  const visited = new Set<string>();
  while (ready.length > 0) {
    const cur = ready.shift()!;
    if (visited.has(cur)) continue;
    visited.add(cur);
    const curWave = wave.get(cur) ?? 0;

    let pushed = false;
    for (const nxt of adj.get(cur) ?? []) {
      const nextWave = Math.max(wave.get(nxt) ?? 0, curWave + 1);
      wave.set(nxt, nextWave);
      const deg = (inDegree.get(nxt) ?? 0) - 1;
      inDegree.set(nxt, deg);
      if (deg <= 0 && !visited.has(nxt)) {
        ready.push(nxt);
        pushed = true;
      }
    }
    if (pushed) sortQueue();
  }

  // 安全兜底：若存在未标记 isLoopEdge 的环，按顺序追加到最末波次
  if (visited.size < ids.length) {
    let maxWave = 0;
    for (const id of visited) {
      maxWave = Math.max(maxWave, wave.get(id) ?? 0);
    }
    let fallbackWave = visited.size > 0 ? maxWave + 1 : 0;
    for (const id of ids) {
      if (visited.has(id)) continue;
      visited.add(id);
      wave.set(id, fallbackWave);
      for (const nxt of adj.get(id) ?? []) {
        if (!visited.has(nxt)) {
          wave.set(nxt, Math.max(wave.get(nxt) ?? 0, fallbackWave + 1));
        }
      }
      fallbackWave++;
    }
  }

  const byWave = new Map<number, T[]>();
  for (const id of ids) {
    const w = wave.get(id) ?? 0;
    const item = itemById.get(id);
    if (!item) continue;
    const list = byWave.get(w) ?? [];
    list.push(item);
    byWave.set(w, list);
  }

  const waveKeys = [...byWave.keys()].sort((a, b) => a - b);
  return waveKeys.map((rawIdx, compactIdx) => ({
    waveIndex: compactIdx,
    items: byWave.get(rawIdx)!,
  }));
}

/**
 * 轻量纯 TS 拓扑分层 + 子流程分组函数：
 * 1) 复用 edge.isLoopEdge 排除回边，按拓扑层级 Wave 分组渲染；
 * 2) 将同一 subflowDomainId 的步骤归入子流程分组卡，并在子流程内部同样按 Wave 分层。
 */
export function buildWorkflowTopologyWaves(graph: WorkflowGraphPreview): WorkflowTopologyWave[] {
  const nodes = graph.nodes ?? [];
  if (nodes.length === 0) return [];

  const edges: WorkflowGraphEdge[] = graph.edges ?? [];
  const forwardEdges = edges
    .filter((e) => !e.isLoopEdge && e.fromStepId !== e.toStepId)
    .map((e) => ({ from: e.fromStepId, to: e.toStepId }));

  const nodeById = new Map<string, WorkflowGraphNode>(nodes.map((n) => [n.id, n]));
  const domainMetaById = new Map<string, WorkflowSubflowDomainPreview>(
    (graph.subflowDomains ?? []).map((d) => [d.domainId, d]),
  );

  const unitIds: string[] = [];
  const unitById = new Map<string, TopoWaveItem>();
  const unitKeyForNode = new Map<string, string>();
  const domainNodesMap = new Map<string, WorkflowGraphNode[]>();

  for (const node of nodes) {
    const domainId = node.subflowDomainId?.trim();
    if (domainId) {
      const unitKey = `domain:${domainId}`;
      unitKeyForNode.set(node.id, unitKey);
      const list = domainNodesMap.get(domainId) ?? [];
      list.push(node);
      domainNodesMap.set(domainId, list);
      if (!unitById.has(unitKey)) {
        unitIds.push(unitKey);
        const meta = domainMetaById.get(domainId);
        unitById.set(unitKey, {
          kind: "subflow",
          domainId,
          subflowRef: meta?.subflowRef || domainId,
          entryStepId: meta?.entryStepId || node.id,
          waves: [],
          nodeCount: 0,
        });
      }
    } else {
      const unitKey = `node:${node.id}`;
      unitKeyForNode.set(node.id, unitKey);
      unitIds.push(unitKey);
      unitById.set(unitKey, { kind: "node", node });
    }
  }

  for (const [domainId, domainNodes] of domainNodesMap.entries()) {
    const unitKey = `domain:${domainId}`;
    const entry = unitById.get(unitKey);
    if (!entry || entry.kind !== "subflow") continue;
    const domainNodeIds = domainNodes.map((n) => n.id);
    const domainNodeById = new Map(domainNodes.map((n) => [n.id, n]));
    const internalEdges = forwardEdges.filter(
      (e) => domainNodeById.has(e.from) && domainNodeById.has(e.to),
    );
    const layered = layerItemsTopologically(domainNodeIds, domainNodeById, internalEdges, entry.entryStepId);
    entry.waves = layered.map((w) => ({ waveIndex: w.waveIndex, nodes: w.items }));
    entry.nodeCount = domainNodes.length;
  }

  const topForwardEdges: Array<{ from: string; to: string }> = [];
  for (const edge of forwardEdges) {
    if (!nodeById.has(edge.from) || !nodeById.has(edge.to)) continue;
    const fromUnit = unitKeyForNode.get(edge.from);
    const toUnit = unitKeyForNode.get(edge.to);
    if (fromUnit && toUnit && fromUnit !== toUnit) {
      topForwardEdges.push({ from: fromUnit, to: toUnit });
    }
  }

  const entryUnit = graph.entryStepId ? unitKeyForNode.get(graph.entryStepId) : undefined;
  return layerItemsTopologically(unitIds, unitById, topForwardEdges, entryUnit);
}

export interface StepModelBadge {
  label: string;
  tierKind: "pro" | "flash" | "lite" | "custom";
}

export interface ResolvedParallelBranchMeta {
  id: string;
  compiledBranchId: string;
  title: string;
  modelBadge: StepModelBadge | null;
  skills: string[];
  workspace: string;
  includeDiff: string | null;
  when: string | null;
}

export interface StepDisplayMeta {
  modelBadge: StepModelBadge | null;
  skills: string[];
  exitSummary: string | null;
  branchTarget: { mode: string; branch: string } | null;
  maxIterations: number | null;
  onMaxIterations: string | null;
  joinMode: string | null;
  parallelBranches: ResolvedParallelBranchMeta[];
  checkpoint: string | null;
  checkpointLabel: string | null;
  includeDiff: string | null;
  resourceLock: string | null;
  knowledgeSummary: string | null;
}

const CHECK_KIND_LABELS: Record<string, string> = {
  required_outputs: "必选产物",
  workspace_clean: "工作区干净",
  has_changes: "存在改动",
  verdict: "裁决标记",
  reviewer_independent: "独立审查",
  test_passed: "测试通过",
  scope_compliant: "范围合规",
  artifact_exists: "产物存在",
  expression: "表达式",
};

function resolveInputTemplate(
  raw: string | null | undefined,
  inputs?: Record<string, WorkflowInputDefinition>,
  withArgs?: Record<string, string>,
  fallbackInputs?: Record<string, WorkflowInputDefinition>,
): string | null {
  if (!raw) return null;
  let current = raw.trim();
  if (!current) return null;

  for (let pass = 0; pass < 2; pass++) {
    let changed = false;
    current = current.replace(/\{\{\s*inputs\.([a-zA-Z0-9_-]+)\s*\}\}/g, (_m, key: string) => {
      if (withArgs && withArgs[key] !== undefined) {
        changed = true;
        return withArgs[key];
      }
      const inp = inputs?.[key] ?? fallbackInputs?.[key];
      if (inp && inp.default !== undefined && inp.default !== null && inp.default !== "") {
        changed = true;
        return String(inp.default);
      }
      return `inputs.${key}`;
    });
    if (!changed) break;
  }

  return current.trim() || null;
}

function classifyModelTier(model: string): "pro" | "flash" | "lite" | "custom" {
  const lower = model.trim().toLowerCase();
  if (lower === "pro" || lower.endsWith("/pro")) return "pro";
  if (lower === "flash" || lower.endsWith("/flash")) return "flash";
  if (lower === "lite" || lower.endsWith("/lite")) return "lite";
  return "custom";
}

function formatExitConditionsSummary(exit: WorkflowExitConditions | null | undefined): string | null {
  if (!exit || !exit.checks || exit.checks.length === 0) return null;
  const matchLabel = (exit.match || "all").toLowerCase() === "any" ? "任一" : "全部";
  const maxRej = exit.maxRejections ?? 3;
  const parts = exit.checks.map((c) => CHECK_KIND_LABELS[c.kind] || c.kind);
  return `退出门禁(${matchLabel}·≤${maxRej}次): ${parts.join("、")}`;
}

export function formatKnowledgeSummary(knowledge?: WorkflowKnowledgeSpec | null): string | null {
  if (!knowledge || knowledge.enabled === false) return null;
  const parts: string[] = [];
  if (knowledge.mode) parts.push(knowledge.mode);
  if (knowledge.category) parts.push(`分类:${knowledge.category}`);
  if (knowledge.scope) parts.push(`范围:${knowledge.scope}`);
  if (parts.length === 0 && knowledge.enabled) parts.push("启用");
  return parts.length > 0 ? parts.join(" · ") : null;
}

export function formatBudgetsSummary(
  budgets?: WorkflowCompiledBudgets | WorkflowBudgetsSpec | null,
): string | null {
  if (!budgets) return null;
  const parts: string[] = [];
  const compiled = budgets as WorkflowCompiledBudgets;
  const tokRaw = budgets.maxTotalTokens ?? compiled.maxTotalTokensTemplate;
  if (tokRaw !== null && tokRaw !== undefined && String(tokRaw).trim() !== "") {
    const num = Number(tokRaw);
    parts.push(Number.isFinite(num) ? `Token≤${formatTokenCount(num)}` : `Token≤${tokRaw}`);
  }
  const costRaw = budgets.maxEstimatedCostUsd ?? compiled.maxEstimatedCostUsdTemplate;
  if (costRaw !== null && costRaw !== undefined && String(costRaw).trim() !== "") {
    const num = Number(costRaw);
    parts.push(Number.isFinite(num) ? `费用≤$${num.toFixed(2)}` : `费用≤$${costRaw}`);
  }
  if (parts.length === 0) return null;
  if (budgets.onBudgetExceeded) {
    parts.push(`超限→${budgets.onBudgetExceeded}`);
  }
  return parts.join(" · ");
}

function buildResolvedParallelBranches(
  node: WorkflowGraphNode,
  defStep: WorkflowStepDefinition | undefined,
  definition: WorkflowDefinition | null | undefined,
  subflowCallStep: WorkflowStepDefinition | undefined,
  subflowDef: WorkflowDefinition | null | undefined,
): ResolvedParallelBranchMeta[] {
  const defBranches: WorkflowParallelBranchDefinition[] =
    defStep?.parallelBranches?.length
      ? defStep.parallelBranches
      : defStep?.parallel?.length
        ? defStep.parallel
        : [];
  const branchIds = node.parallelBranchIds ?? [];
  const defById = new Map(defBranches.map((b) => [b.id, b]));
  const result: ResolvedParallelBranchMeta[] = [];
  const seen = new Set<string>();

  const toMeta = (
    branchId: string,
    compiledBranchId: string,
    b?: WorkflowParallelBranchDefinition,
  ): ResolvedParallelBranchMeta => {
    const rawModel =
      b?.model ||
      defStep?.model ||
      subflowDef?.defaults?.model ||
      definition?.defaults?.model ||
      null;
    const resolvedModel = resolveInputTemplate(
      rawModel,
      definition?.inputs,
      subflowCallStep?.with,
      subflowDef?.inputs,
    );
    const skillSet = new Set<string>();
    for (const sk of definition?.defaults?.skills ?? []) skillSet.add(sk);
    for (const sk of subflowDef?.defaults?.skills ?? []) skillSet.add(sk);
    for (const sk of defStep?.skills ?? []) skillSet.add(sk);
    for (const sk of b?.skills ?? []) skillSet.add(sk);
    return {
      id: branchId,
      compiledBranchId,
      title: b?.title?.trim() || branchId,
      modelBadge: resolvedModel
        ? { label: resolvedModel, tierKind: classifyModelTier(resolvedModel) }
        : null,
      skills: [...skillSet],
      workspace: b?.workspace || "read_only",
      includeDiff: b?.includeDiff ?? defStep?.includeDiff ?? null,
      when: b?.when ?? null,
    };
  };

  for (const compiledId of branchIds) {
    const slashIdx = compiledId.lastIndexOf("/");
    const localId = slashIdx >= 0 ? compiledId.slice(slashIdx + 1) : compiledId;
    seen.add(localId);
    result.push(toMeta(localId, compiledId, defById.get(localId)));
  }

  for (const b of defBranches) {
    if (seen.has(b.id)) continue;
    result.push(toMeta(b.id, `${node.id}/${b.id}`, b));
  }

  return result;
}

/**
 * 结合展平节点、顶层 WorkflowDefinition 与子流程 Definition 解析步骤展示元数据：
 * Model Tier 徽标、Skill 标签、退出条件摘要、publish/deliver 目标分支与循环上限。
 */
export function resolveStepDisplayMeta(
  node: WorkflowGraphNode,
  definition?: WorkflowDefinition | null,
  subflowDefinitions?: Record<string, WorkflowDefinition | null | undefined>,
  graph?: WorkflowGraphPreview | null,
): StepDisplayMeta {
  const domain = node.subflowDomainId
    ? graph?.subflowDomains?.find((d) => d.domainId === node.subflowDomainId)
    : undefined;
  const subflowCallStep: WorkflowStepDefinition | undefined = node.subflowDomainId
    ? definition?.steps?.find((s) => s.id === (node.subflowInstanceId || node.subflowDomainId))
    : undefined;
  const subflowDef = domain && subflowDefinitions ? subflowDefinitions[domain.subflowRef] : undefined;

  const defStep: WorkflowStepDefinition | undefined = node.subflowDomainId
    ? subflowDef?.steps?.find((s) => s.id === (node.localStepId || node.id))
    : definition?.steps?.find((s) => s.id === node.id);

  // 1. Model Tier 徽标（仅 Agent 步骤或显式配置 model）
  const rawModel =
    defStep?.model ||
    (node.kind === "Agent" ? subflowDef?.defaults?.model || definition?.defaults?.model : null) ||
    null;
  const resolvedModel = resolveInputTemplate(
    rawModel,
    definition?.inputs,
    subflowCallStep?.with,
    subflowDef?.inputs,
  );
  const modelBadge: StepModelBadge | null = resolvedModel
    ? { label: resolvedModel, tierKind: classifyModelTier(resolvedModel) }
    : null;

  // 2. Skill 标签
  const skillSet = new Set<string>();
  if (node.kind === "Agent") {
    for (const sk of definition?.defaults?.skills ?? []) skillSet.add(sk);
    for (const sk of subflowDef?.defaults?.skills ?? []) skillSet.add(sk);
  }
  for (const sk of defStep?.skills ?? []) skillSet.add(sk);
  const skills = [...skillSet];

  // 3. 退出条件摘要
  const exitSummary = formatExitConditionsSummary(defStep?.exitConditions);

  // 4. publish / deliver 目标分支
  let branchTarget: { mode: string; branch: string } | null = null;
  if (node.kind === "Publish" || node.kind === "Deliver") {
    const rawTarget = defStep?.targetBranch || defStep?.remoteBranch || null;
    const resolvedTarget = resolveInputTemplate(
      rawTarget,
      definition?.inputs,
      subflowCallStep?.with,
      subflowDef?.inputs,
    );
    if (node.kind === "Publish") {
      const mode = node.publishMode || defStep?.publishMode || defStep?.mode || "push_branch";
      branchTarget = {
        mode,
        branch: resolvedTarget || (mode.toLowerCase().includes("push") ? "当前任务分支" : "目标集成分支"),
      };
    } else {
      const mode = node.deliverMode || defStep?.deliverMode || defStep?.mode || "auto";
      branchTarget = {
        mode,
        branch: resolvedTarget || (mode.toLowerCase().includes("branch") ? "保留分支" : "仓库默认主干"),
      };
    }
  }

  // 5. 循环上限
  const loopBoundary = graph?.loopBoundaries?.find((lb) => lb.stepId === node.id);
  const maxIterations = node.maxIterations ?? loopBoundary?.maxIterations ?? defStep?.maxIterations ?? null;
  const onMaxIterations = node.onMaxIterations ?? loopBoundary?.onMaxIterations ?? defStep?.onMaxIterations ?? null;

  // 6. 并行扇出、检查点、Diff、资源锁与知识配置
  const isParallel = node.kind === "Parallel" || (node.parallelBranchIds?.length ?? 0) > 0;
  const joinMode = isParallel ? (node.joinMode || defStep?.joinMode || defStep?.join || "All") : null;
  const parallelBranches = isParallel
    ? buildResolvedParallelBranches(node, defStep, definition, subflowCallStep, subflowDef)
    : [];
  const checkpoint = node.checkpoint || defStep?.checkpoint || null;
  const checkpointLabel = defStep?.checkpointLabel ?? null;
  const includeDiff = node.includeDiff || defStep?.includeDiff || null;
  const resourceLock = node.resourceLock || defStep?.resourceLock || null;
  const knowledgeSummary = formatKnowledgeSummary(
    defStep?.knowledge ?? (node.kind === "Agent" ? subflowDef?.defaults?.knowledge ?? definition?.defaults?.knowledge : null),
  );

  return {
    modelBadge,
    skills,
    exitSummary,
    branchTarget,
    maxIterations: maxIterations && maxIterations > 0 ? maxIterations : null,
    onMaxIterations,
    joinMode,
    parallelBranches,
    checkpoint,
    checkpointLabel,
    includeDiff,
    resourceLock,
    knowledgeSummary,
  };
}

/**
 * 合并 /api/workflows/runs/{runId} 与 /api/workflows/runs/{runId}/trace 的执行明细，
 * 为步骤详情展开提供完整的模型、单步 Token 与耗时数据。
 */
export function mergeStepExecutionsWithTrace(
  executions: WorkflowStepExecution[],
  traceExecutions?: WorkflowStepExecution[] | null,
): WorkflowStepExecution[] {
  if (!traceExecutions || traceExecutions.length === 0) return executions;

  const traceByExecId = new Map<string, WorkflowStepExecution>();
  const traceByKey = new Map<string, WorkflowStepExecution>();
  for (const tx of traceExecutions) {
    if (tx.executionId) traceByExecId.set(tx.executionId, tx);
    traceByKey.set(`${tx.stepId}\0${tx.globalAttempt}\0${tx.sequence}`, tx);
  }

  const seenExecIds = new Set<string>();
  const merged = executions.map((ex) => {
    if (ex.executionId) seenExecIds.add(ex.executionId);
    const tx =
      (ex.executionId ? traceByExecId.get(ex.executionId) : undefined) ??
      traceByKey.get(`${ex.stepId}\0${ex.globalAttempt}\0${ex.sequence}`);
    if (!tx) return ex;
    return {
      ...ex,
      adapterName: ex.adapterName ?? tx.adapterName,
      model: ex.model ?? tx.model,
      durationSeconds: ex.durationSeconds ?? tx.durationSeconds,
      inputTokens: ex.inputTokens ?? tx.inputTokens,
      outputTokens: ex.outputTokens ?? tx.outputTokens,
      cachedTokens: ex.cachedTokens ?? tx.cachedTokens,
      estimatedCostUsd: ex.estimatedCostUsd ?? tx.estimatedCostUsd,
      skillsUsed: ex.skillsUsed?.length ? ex.skillsUsed : tx.skillsUsed,
      advanceRejectionCount: ex.advanceRejectionCount ?? tx.advanceRejectionCount,
      artifactPath: ex.artifactPath ?? tx.artifactPath,
      summary: ex.summary ?? tx.summary,
      error: ex.error ?? tx.error,
    };
  });

  for (const tx of traceExecutions) {
    if (tx.executionId && !seenExecIds.has(tx.executionId)) {
      merged.push(tx);
    }
  }
  return merged;
}

export function formatTokenCount(count: number | null | undefined): string {
  if (count === null || count === undefined || !Number.isFinite(count)) return "0";
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(2)}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}k`;
  return String(Math.round(count));
}

export function computeExecutionDurationSeconds(exec: WorkflowStepExecution): number | null {
  if (typeof exec.durationSeconds === "number" && Number.isFinite(exec.durationSeconds)) {
    return Math.max(0, exec.durationSeconds);
  }
  if (!exec.startedAtUtc || !exec.endedAtUtc) return null;
  const start = new Date(exec.startedAtUtc).getTime();
  const end = new Date(exec.endedAtUtc).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end)) return null;
  return Math.max(0, (end - start) / 1000);
}

export interface StepProgressNodeItem {
  id: string;
  label: string;
  kind: string;
  exec?: WorkflowStepExecution;
  branchIds?: string[];
  branchExecs?: WorkflowStepExecution[];
}

export interface ParallelBranchRuntimeState {
  branchId: string;
  compiledBranchId: string;
  status: string;
  exec?: WorkflowStepExecution;
}

function getBranchIdFromCompiled(compiledBranchId: string): string {
  const idx = compiledBranchId.lastIndexOf("/");
  return idx >= 0 ? compiledBranchId.slice(idx + 1) : compiledBranchId;
}

function pickLatestByBranch(
  branchExecs: WorkflowStepExecution[],
  explicitBranchIds?: string[],
): WorkflowStepExecution[] {
  const latestMap = new Map<string, WorkflowStepExecution>();
  for (const ex of branchExecs) {
    const key = ex.parallelBranchId || ex.stepId;
    const prev = latestMap.get(key);
    if (!prev || ex.sequence >= prev.sequence) {
      latestMap.set(key, ex);
    }
  }
  if (explicitBranchIds && explicitBranchIds.length > 0) {
    const ordered: WorkflowStepExecution[] = [];
    for (const bid of explicitBranchIds) {
      const hit = latestMap.get(bid);
      if (hit) ordered.push(hit);
    }
    for (const [key, val] of latestMap.entries()) {
      if (!explicitBranchIds.includes(key)) ordered.push(val);
    }
    return ordered;
  }
  return [...latestMap.values()];
}

/**
 * 构建步骤进度条条目：兼容常规节点与 kind: parallel 节点（聚合分支执行记录）。
 */
export function buildStepProgressNodes(
  preview: WorkflowGraphPreview | null | undefined,
  executions: WorkflowStepExecution[],
  currentStepId?: string | null,
): StepProgressNodeItem[] {
  const latestByStep = new Map<string, WorkflowStepExecution>();
  for (const ex of executions) {
    const prev = latestByStep.get(ex.stepId);
    if (!prev || ex.sequence >= prev.sequence) {
      latestByStep.set(ex.stepId, ex);
    }
  }

  if (preview?.nodes?.length) {
    return preview.nodes.map((node) => {
      const exec = latestByStep.get(node.id);
      const isParallel = node.kind === "Parallel" || (node.parallelBranchIds?.length ?? 0) > 0;
      if (!isParallel) {
        return {
          id: node.id,
          label: node.label || node.id,
          kind: node.kind,
          exec,
        };
      }
      const branchIdSet = new Set(node.parallelBranchIds ?? []);
      const matchingExecs = executions.filter(
        (ex) =>
          branchIdSet.has(ex.stepId) ||
          (ex.parallelBranchId && branchIdSet.has(ex.parallelBranchId)) ||
          (exec && ex.parentExecutionId && ex.parentExecutionId === exec.executionId) ||
          ex.stepId.startsWith(`${node.id}/`),
      );
      return {
        id: node.id,
        label: node.label || node.id,
        kind: node.kind,
        exec,
        branchIds: node.parallelBranchIds ?? [],
        branchExecs: pickLatestByBranch(matchingExecs, node.parallelBranchIds),
      };
    });
  }

  const branchExecsByParentId = new Map<string, WorkflowStepExecution[]>();
  const parallelStepIds = new Set(
    executions.filter((ex) => ex.stepKind === "Parallel").map((ex) => ex.stepId),
  );
  for (const ex of executions) {
    const slashIdx = ex.stepId.lastIndexOf("/");
    const guessedParent = slashIdx > 0 ? ex.stepId.slice(0, slashIdx) : null;
    if (guessedParent && parallelStepIds.has(guessedParent)) {
      const list = branchExecsByParentId.get(guessedParent) ?? [];
      list.push(ex);
      branchExecsByParentId.set(guessedParent, list);
    }
  }

  const seen = new Set<string>();
  const list: StepProgressNodeItem[] = [];
  for (const ex of executions) {
    const slashIdx = ex.stepId.lastIndexOf("/");
    const guessedParent = slashIdx > 0 ? ex.stepId.slice(0, slashIdx) : null;
    if (guessedParent && parallelStepIds.has(guessedParent)) continue;
    if (seen.has(ex.stepId)) continue;
    seen.add(ex.stepId);
    const branchExecs = branchExecsByParentId.get(ex.stepId);
    list.push({
      id: ex.stepId,
      label: ex.stepId,
      kind: ex.stepKind,
      exec: latestByStep.get(ex.stepId),
      branchIds: branchExecs ? pickLatestByBranch(branchExecs).map((b) => b.stepId) : undefined,
      branchExecs: branchExecs ? pickLatestByBranch(branchExecs) : undefined,
    });
  }
  if (currentStepId && !seen.has(currentStepId)) {
    list.push({ id: currentStepId, label: currentStepId, kind: "step" });
  }
  return list;
}

/**
 * 解析 Parallel 步骤各分支的当前运行状态与最新执行明细。
 */
export function resolveParallelBranchStates(
  node: Pick<StepProgressNodeItem, "id" | "exec" | "branchIds" | "branchExecs">,
  executions: WorkflowStepExecution[],
): ParallelBranchRuntimeState[] {
  const orderedIds: string[] = [];
  const seen = new Set<string>();
  for (const id of node.branchIds ?? []) {
    if (!seen.has(id)) {
      seen.add(id);
      orderedIds.push(id);
    }
  }

  const branchExecs = executions.filter(
    (ex) =>
      seen.has(ex.stepId) ||
      (ex.parallelBranchId && seen.has(ex.parallelBranchId)) ||
      (node.exec?.executionId && ex.parentExecutionId === node.exec.executionId) ||
      ex.stepId.startsWith(`${node.id}/`),
  );

  // If the parent parallel step has multiple attempts, prefer executions from the latest parent attempt
  // while still keeping branch IDs ordered.
  const latestByBranch = new Map<string, WorkflowStepExecution>();
  for (const ex of branchExecs) {
    const key = ex.parallelBranchId || ex.stepId;
    if (!seen.has(key)) {
      seen.add(key);
      orderedIds.push(key);
    }
    const prev = latestByBranch.get(key);
    if (!prev || ex.sequence >= prev.sequence) {
      latestByBranch.set(key, ex);
    }
  }

  for (const bex of node.branchExecs ?? []) {
    const key = bex.parallelBranchId || bex.stepId;
    if (!seen.has(key)) {
      seen.add(key);
      orderedIds.push(key);
    }
    if (!latestByBranch.has(key)) {
      latestByBranch.set(key, bex);
    }
  }

  return orderedIds.map((compiledId) => {
    const exec = latestByBranch.get(compiledId);
    return {
      branchId: getBranchIdFromCompiled(compiledId),
      compiledBranchId: compiledId,
      status: exec?.status ?? "Pending",
      exec,
    };
  });
}

export function formatCacheHitRate(rate: number | null | undefined): string {
  if (rate === null || rate === undefined || !Number.isFinite(rate)) return "-";
  return `${(Math.max(0, Math.min(1, rate)) * 100).toFixed(1)}%`;
}

export function computeOverallCacheHitRate(inputTokens: number, cachedTokens: number): number | null {
  if (!Number.isFinite(inputTokens) || !Number.isFinite(cachedTokens) || inputTokens <= 0) {
    return null;
  }
  const effectiveInput = cachedTokens > inputTokens ? inputTokens + cachedTokens : inputTokens;
  if (effectiveInput <= 0) return null;
  const ratio = cachedTokens / effectiveInput;
  return Number.isFinite(ratio) ? Math.max(0, Math.min(1, ratio)) : null;
}

export function formatMetricValue(val: number | null | undefined): string {
  if (val === null || val === undefined || !Number.isFinite(val)) return "-";
  if (Number.isInteger(val)) return String(val);
  return Math.abs(val) >= 100 ? val.toFixed(1) : val.toFixed(3).replace(/\.?0+$/, "");
}

export function formatSignedMetricDelta(delta: number | null | undefined): string {
  if (delta === null || delta === undefined || !Number.isFinite(delta)) return "-";
  const sign = delta > 0 ? "+" : "";
  return `${sign}${formatMetricValue(delta)}`;
}

export function formatMetricGainPerMillion(gain: number | null | undefined): string {
  if (gain === null || gain === undefined || !Number.isFinite(gain)) return "-";
  const sign = gain > 0 ? "+" : "";
  return `${sign}${gain.toFixed(2)}/1M`;
}

export function formatShortCheckpointId(checkpointId: string | null | undefined): string {
  if (!checkpointId) return "-";
  const trimmed = checkpointId.trim();
  if (trimmed.length <= 14) return trimmed;
  return `${trimmed.slice(0, 12)}…`;
}
