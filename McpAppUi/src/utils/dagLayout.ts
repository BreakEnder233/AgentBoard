import type {
  WorkflowDefinition,
  WorkflowDiagnosticItem,
  WorkflowGraphPreview,
  WorkflowGraphSubflowDomainPreview,
  WorkflowStepDefinition
} from '../types';

export type DagDirection = 'TD' | 'LR';

export interface DanglingEdgeInfo {
  fromStepId: string;
  edgeKind: string;
  branchName?: string;
  exitName?: string;
  originalTarget: string;
  suggestedTarget?: string;
}

export interface DagEscapeBadge {
  label: string;
  target: string;
  kind: 'max_iter' | 'escalate' | 'fail';
}

export interface DagParallelBranchPreview {
  id: string;
  compiledId: string;
  title?: string | null;
  model?: string | null;
  adapter?: string | null;
  when?: string | null;
}

export interface DagNodeData {
  id: string;
  label: string;
  kind: string;
  isEntry?: boolean;
  isTerminal?: boolean;
  model?: string | null;
  workspace?: string | null;
  session?: string | null;
  skills?: string[];
  exitCheckCount?: number;
  verifyMode?: string | null;
  deliverMode?: string | null;
  publishMode?: string | null;
  targetBranch?: string | null;
  when?: string | null;
  uses?: string | null;
  joinMode?: string | null;
  parallelBranches?: DagParallelBranchPreview[];
  parallelBranchIds?: string[];
  checkpoint?: string | null;
  includeDiff?: string | null;
  resourceLock?: string | null;
  maxIterations?: number | null;
  onMaxIterations?: string | null;
  subflowDomainId?: string | null;
  subflowRef?: string | null;
  escapeBadges: DagEscapeBadge[];
  danglingEdges: DanglingEdgeInfo[];
  errorCount: number;
  warningCount: number;
}

export interface DagEdgeData {
  id: string;
  from: string;
  to: string;
  kind: string;
  label: string;
  branchName?: string | null;
  exitName?: string | null;
  isHappy: boolean;
  isFail: boolean;
  isLoopEdge: boolean;
  isBoundedLoopEdge?: boolean;
  maxIterations?: number | null;
  startsNewRound?: boolean;
}

export interface DagGraphInput {
  entryId: string;
  nodes: DagNodeData[];
  edges: DagEdgeData[];
  subflowDomains: WorkflowGraphSubflowDomainPreview[];
  loopCycleMap: Map<string, Set<string>>;
}

export interface PositionedDagNode extends DagNodeData {
  x: number;
  y: number;
  w: number;
  h: number;
  layer: number;
  lane: number;
}

export interface PositionedDagEdge extends DagEdgeData {
  path: string;
  labelX: number;
  labelY: number;
  loopTrack?: number;
}

export interface PositionedSubflowBox {
  domainId: string;
  subflowRef: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface DagLayoutResult {
  direction: DagDirection;
  width: number;
  height: number;
  nodes: PositionedDagNode[];
  edges: PositionedDagEdge[];
  subflowBoxes: PositionedSubflowBox[];
  nodeMap: Map<string, PositionedDagNode>;
  loopCycleMap: Map<string, Set<string>>;
}

export function normalizeStepKind(raw?: string | null): string {
  const s = (raw || 'agent').trim().toLowerCase();
  if (s === 'approval' || s === 'verify' || s === 'decision' || s === 'deliver' || s === 'publish' || s === 'subflow' || s === 'parallel') {
    return s;
  }
  return 'agent';
}

export function isBuiltinTerminalTarget(target?: string | null): boolean {
  return target === '$escalate' || target === '$fail';
}

function edgeLabelForKind(kind: string, branchName?: string | null, exitName?: string | null): string {
  if (exitName) return exitName;
  if (branchName) return branchName;
  switch (kind) {
    case 'onApprove':
    case 'OnApprove':
      return '批准';
    case 'onReject':
    case 'OnReject':
      return '驳回';
    case 'onPass':
    case 'OnPass':
      return '通过';
    case 'onFail':
    case 'OnFail':
      return '失败';
    case 'onMergeFail':
    case 'OnMergeFail':
      return '合入失败';
    case 'onMaxIterations':
    case 'OnMaxIterations':
      return '超限';
    case 'onBudgetExceeded':
    case 'OnBudgetExceeded':
      return '超预算';
    case 'Skip':
    case 'skip':
      return '跳过';
    default:
      return '';
  }
}

function classifyEdgePolarity(kind: string, decisionRole?: string | null): { isHappy: boolean; isFail: boolean } {
  const k = kind.toLowerCase();
  const r = (decisionRole || '').toLowerCase();
  if (k === 'onreject' || k === 'onfail' || k === 'onmergefail' || r === 'fail') {
    return { isHappy: false, isFail: true };
  }
  if (k === 'next' || k === 'onapprove' || k === 'onpass' || r === 'pass' || k === 'subflowexit') {
    return { isHappy: true, isFail: false };
  }
  return { isHappy: false, isFail: false };
}

function countStepChecks(step?: WorkflowStepDefinition | null): number {
  if (!step) return 0;
  let total = 0;
  if (step.exitConditions?.checks?.length) total += step.exitConditions.checks.length;
  if (step.checks?.length) total += step.checks.length;
  if (step.check?.checks?.length) total += step.check.checks.length;
  return total;
}

/**
 * 从作者级未展平 WorkflowDefinition 构建可编辑 DAG 输入（subflow 保持单节点卡片）。
 */
export function buildDagFromDefinition(
  def: WorkflowDefinition,
  diagnostics: WorkflowDiagnosticItem[] = [],
  danglingByStep: Record<string, DanglingEdgeInfo[]> = {}
): DagGraphInput {
  const steps = Array.isArray(def.steps) ? def.steps : [];
  const stepIdSet = new Set(steps.map(s => s.id));
  const exitSet = new Set((def.exits || []).map(e => e.trim()).filter(Boolean));
  const diagErrors = new Map<string, number>();
  const diagWarns = new Map<string, number>();

  for (const d of diagnostics) {
    if (!d.stepId) continue;
    const baseId = d.stepId.split('/')[0];
    if (d.isWarning) {
      diagWarns.set(baseId, (diagWarns.get(baseId) || 0) + 1);
    } else {
      diagErrors.set(baseId, (diagErrors.get(baseId) || 0) + 1);
    }
  }

  const nodes: DagNodeData[] = [];
  const rawEdges: DagEdgeData[] = [];
  let edgeSeq = 0;

  const pushEdgeOrEscape = (
    node: DagNodeData,
    from: string,
    target: string | null | undefined,
    kind: string,
    branchName?: string | null,
    decisionRole?: string | null,
    exitName?: string | null,
    startsNewRound = false
  ) => {
    const t = (target || '').trim();
    if (!t) return;
    if (isBuiltinTerminalTarget(t)) {
      node.escapeBadges.push({
        label: kind === 'onMaxIterations'
          ? `超限→${t}`
          : `${edgeLabelForKind(kind, branchName, exitName) || kind}→${t}`,
        target: t,
        kind: t === '$escalate' ? 'escalate' : 'fail'
      });
      return;
    }
    if (def.kind?.toLowerCase() === 'subflow' && exitSet.has(t) && !stepIdSet.has(t)) {
      node.escapeBadges.push({
        label: `出口:${t}`,
        target: t,
        kind: 'max_iter'
      });
      return;
    }
    if (kind === 'onMaxIterations') {
      node.escapeBadges.push({
        label: `超限→${t}`,
        target: t,
        kind: 'max_iter'
      });
      return;
    }
    if (!stepIdSet.has(t)) return;
    const { isHappy, isFail } = classifyEdgePolarity(kind, decisionRole);
    rawEdges.push({
      id: `e_${edgeSeq++}_${from}_${t}`,
      from,
      to: t,
      kind,
      label: edgeLabelForKind(kind, branchName, exitName),
      branchName: branchName || null,
      exitName: exitName || null,
      isHappy,
      isFail,
      isLoopEdge: false,
      maxIterations: node.maxIterations,
      startsNewRound
    });
  };

  for (const step of steps) {
    const kind = normalizeStepKind(step.kind);
    const effectiveMode = (step.mode || '').trim().toLowerCase();
    const parallelBranches: DagParallelBranchPreview[] | undefined = kind === 'parallel'
      ? (step.parallelBranches || []).map(b => ({
          id: b.id,
          compiledId: `${step.id}/${b.id}`,
          title: b.title || null,
          model: b.model || def.defaults?.model || null,
          adapter: b.adapter || def.defaults?.adapter || null,
          when: b.when || null
        }))
      : undefined;
    const node: DagNodeData = {
      id: step.id,
      label: step.title?.trim() || step.id,
      kind,
      isEntry: step.id === def.entry,
      isTerminal: kind === 'deliver',
      model: step.model || def.defaults?.model || null,
      workspace: step.workspace || def.defaults?.workspace || null,
      session: step.session || def.defaults?.session || null,
      skills: (step.skills && step.skills.length > 0 ? step.skills : def.defaults?.skills) || [],
      exitCheckCount: countStepChecks(step),
      verifyMode: kind === 'verify' ? (step.verifyMode || effectiveMode || 'test_queue') : null,
      deliverMode: kind === 'deliver' ? (step.deliverMode || effectiveMode || 'auto') : null,
      publishMode: kind === 'publish' ? (step.publishMode || effectiveMode || 'push_branch') : null,
      targetBranch: step.targetBranch || null,
      when: step.when || null,
      uses: step.uses || null,
      joinMode: kind === 'parallel' ? (step.joinMode || 'all') : null,
      parallelBranches,
      parallelBranchIds: parallelBranches?.map(b => b.compiledId),
      checkpoint: step.checkpoint && step.checkpoint.toLowerCase() !== 'none' ? step.checkpoint : null,
      includeDiff: step.includeDiff && step.includeDiff.toLowerCase() !== 'none' ? step.includeDiff : null,
      resourceLock: step.resourceLock?.trim() || null,
      maxIterations: step.maxIterations ?? null,
      onMaxIterations: step.onMaxIterations || null,
      escapeBadges: [],
      danglingEdges: danglingByStep[step.id] || [],
      errorCount: diagErrors.get(step.id) || 0,
      warningCount: diagWarns.get(step.id) || 0
    };

    if (step.onMaxIterations) {
      pushEdgeOrEscape(node, step.id, step.onMaxIterations, 'onMaxIterations');
    }
    if (kind === 'agent' || kind === 'parallel') {
      pushEdgeOrEscape(node, step.id, step.next, 'next');
    } else if (kind === 'approval') {
      pushEdgeOrEscape(node, step.id, step.onApprove, 'onApprove');
      pushEdgeOrEscape(node, step.id, step.onReject, 'onReject');
    } else if (kind === 'verify' || kind === 'publish') {
      pushEdgeOrEscape(node, step.id, step.onPass, 'onPass');
      pushEdgeOrEscape(node, step.id, step.onFail, 'onFail');
    } else if (kind === 'decision') {
      for (const b of step.branches || []) {
        pushEdgeOrEscape(node, step.id, b.target, 'decisionBranch', b.name, b.role, null, Boolean(b.startsNewRound));
      }
    } else if (kind === 'deliver') {
      pushEdgeOrEscape(node, step.id, step.onMergeFail, 'onMergeFail');
    } else if (kind === 'subflow') {
      for (const [exName, target] of Object.entries(step.exits || {})) {
        pushEdgeOrEscape(node, step.id, target, 'subflowExit', null, exName === 'fail' ? 'fail' : 'pass', exName);
      }
      if (step.next && Object.keys(step.exits || {}).length === 0) {
        pushEdgeOrEscape(node, step.id, step.next, 'next');
      }
    }

    nodes.push(node);
  }

  // DFS 回边检测（Happy Path 优先遍历，保证前向主干不误标为回边）
  const outMap = new Map<string, DagEdgeData[]>();
  for (const e of rawEdges) {
    const arr = outMap.get(e.from) || [];
    arr.push(e);
    outMap.set(e.from, arr);
  }
  for (const arr of outMap.values()) {
    arr.sort((a, b) => (a.isHappy === b.isHappy ? 0 : a.isHappy ? -1 : 1));
  }

  const visited = new Set<string>();
  const onStack = new Set<string>();
  const stackOrder: string[] = [];
  const loopCycleMap = new Map<string, Set<string>>();

  const dfs = (u: string) => {
    visited.add(u);
    onStack.add(u);
    stackOrder.push(u);
    for (const e of outMap.get(u) || []) {
      if (onStack.has(e.to)) {
        e.isLoopEdge = true;
        e.isBoundedLoopEdge = Boolean(e.maxIterations);
        const startIdx = stackOrder.indexOf(e.to);
        if (startIdx >= 0) {
          const cycleNodes = new Set(stackOrder.slice(startIdx));
          for (const cid of cycleNodes) {
            const existing = loopCycleMap.get(cid) || new Set<string>();
            for (const x of cycleNodes) existing.add(x);
            loopCycleMap.set(cid, existing);
          }
        }
      } else if (!visited.has(e.to)) {
        dfs(e.to);
      }
    }
    stackOrder.pop();
    onStack.delete(u);
  };

  if (def.entry && stepIdSet.has(def.entry)) {
    dfs(def.entry);
  }
  for (const n of nodes) {
    if (!visited.has(n.id)) dfs(n.id);
  }

  return {
    entryId: def.entry || nodes[0]?.id || '',
    nodes,
    edges: rawEdges,
    subflowDomains: [],
    loopCycleMap
  };
}

/**
 * 从后端编译器展平 WorkflowGraphPreview 构建 DAG 输入（含子流程虚线框与编译器 isLoopEdge）。
 */
export function buildDagFromPreview(
  preview: WorkflowGraphPreview,
  def?: WorkflowDefinition | null,
  diagnostics: WorkflowDiagnosticItem[] = []
): DagGraphInput {
  const defStepMap = new Map<string, WorkflowStepDefinition>();
  for (const s of def?.steps || []) {
    defStepMap.set(s.id, s);
  }
  const domainMap = new Map<string, WorkflowGraphSubflowDomainPreview>();
  for (const d of preview.subflowDomains || []) {
    domainMap.set(d.domainId, d);
  }

  const diagErrors = new Map<string, number>();
  const diagWarns = new Map<string, number>();
  for (const d of diagnostics) {
    if (!d.stepId) continue;
    if (d.isWarning) diagWarns.set(d.stepId, (diagWarns.get(d.stepId) || 0) + 1);
    else diagErrors.set(d.stepId, (diagErrors.get(d.stepId) || 0) + 1);
  }

  const nodeMap = new Map<string, DagNodeData>();
  const nodes: DagNodeData[] = [];
  for (const pn of preview.nodes || []) {
    const defStep = defStepMap.get(pn.id) || (pn.localStepId ? defStepMap.get(pn.localStepId) : undefined);
    const kind = normalizeStepKind(pn.kind);
    const domain = pn.subflowDomainId ? domainMap.get(pn.subflowDomainId) : undefined;
    const defBranchMap = new Map((defStep?.parallelBranches || []).map(b => [b.id, b]));
    const previewBranchIds = pn.parallelBranchIds && pn.parallelBranchIds.length > 0
      ? pn.parallelBranchIds
      : (defStep?.parallelBranches || []).map(b => `${pn.id}/${b.id}`);
    const parallelBranches: DagParallelBranchPreview[] | undefined = kind === 'parallel'
      ? previewBranchIds.map(cid => {
          const shortId = cid.includes('/') ? cid.slice(cid.lastIndexOf('/') + 1) : cid;
          const db = defBranchMap.get(shortId);
          return {
            id: shortId,
            compiledId: cid,
            title: db?.title || null,
            model: db?.model || def?.defaults?.model || null,
            adapter: db?.adapter || def?.defaults?.adapter || null,
            when: db?.when || null
          };
        })
      : undefined;
    const node: DagNodeData = {
      id: pn.id,
      label: pn.title || pn.label || pn.localStepId || pn.id,
      kind,
      isEntry: pn.isEntry || pn.id === preview.entryStepId,
      isTerminal: pn.isTerminal || kind === 'deliver',
      model: defStep?.model || def?.defaults?.model || null,
      workspace: pn.workspace || defStep?.workspace || null,
      session: pn.session || defStep?.session || null,
      skills: defStep?.skills || [],
      exitCheckCount: countStepChecks(defStep),
      verifyMode: pn.verifyMode || null,
      deliverMode: pn.deliverMode || null,
      publishMode: pn.publishMode || null,
      targetBranch: defStep?.targetBranch || null,
      when: pn.when || defStep?.when || null,
      joinMode: kind === 'parallel' ? (pn.joinMode || defStep?.joinMode || 'all') : null,
      parallelBranches,
      parallelBranchIds: kind === 'parallel' ? previewBranchIds : undefined,
      checkpoint: pn.checkpoint || (defStep?.checkpoint && defStep.checkpoint.toLowerCase() !== 'none' ? defStep.checkpoint : null),
      includeDiff: pn.includeDiff || (defStep?.includeDiff && defStep.includeDiff.toLowerCase() !== 'none' ? defStep.includeDiff : null),
      resourceLock: pn.resourceLock || defStep?.resourceLock || null,
      maxIterations: pn.maxIterations ?? null,
      onMaxIterations: pn.onMaxIterations || null,
      subflowDomainId: pn.subflowDomainId || null,
      subflowRef: domain?.subflowRef || null,
      escapeBadges: [],
      danglingEdges: [],
      errorCount: diagErrors.get(pn.id) || 0,
      warningCount: diagWarns.get(pn.id) || 0
    };
    nodes.push(node);
    nodeMap.set(node.id, node);
  }

  const edges: DagEdgeData[] = [];
  let seq = 0;
  for (const pe of preview.edges || []) {
    const fromNode = nodeMap.get(pe.fromStepId);
    if (!fromNode) continue;
    const kindLower = (pe.kind || '').toLowerCase();
    if (kindLower === 'onmaxiterations' || kindLower === 'onbudgetexceeded' || isBuiltinTerminalTarget(pe.toStepId)) {
      const target = pe.toStepId;
      const lbl = kindLower === 'onmaxiterations'
        ? `超限→${target}`
        : kindLower === 'onbudgetexceeded'
          ? `超预算→${target}`
          : `${edgeLabelForKind(pe.kind, pe.branchName, pe.sourceSubflowExit) || pe.kind}→${target}`;
      if (!fromNode.escapeBadges.some(b => b.label === lbl)) {
        fromNode.escapeBadges.push({
          label: lbl,
          target,
          kind: target === '$escalate' ? 'escalate' : target === '$fail' ? 'fail' : 'max_iter'
        });
      }
      continue;
    }
    if (!nodeMap.has(pe.toStepId)) continue;
    const { isHappy, isFail } = classifyEdgePolarity(pe.kind, pe.decisionRole);
    edges.push({
      id: `pe_${seq++}_${pe.fromStepId}_${pe.toStepId}`,
      from: pe.fromStepId,
      to: pe.toStepId,
      kind: pe.kind,
      label: edgeLabelForKind(pe.kind, pe.branchName, pe.sourceSubflowExit),
      branchName: pe.branchName || null,
      exitName: pe.sourceSubflowExit || null,
      isHappy,
      isFail,
      isLoopEdge: Boolean(pe.isLoopEdge),
      isBoundedLoopEdge: Boolean(pe.isBoundedLoopEdge),
      maxIterations: pe.maxIterations ?? fromNode.maxIterations,
      startsNewRound: Boolean(pe.startsNewRound)
    });
  }

  const loopCycleMap = new Map<string, Set<string>>();
  for (const lb of preview.loopBoundaries || []) {
    const cycle = new Set<string>(lb.cycleStepIds || [lb.stepId]);
    for (const cid of cycle) {
      const set = loopCycleMap.get(cid) || new Set<string>();
      for (const x of cycle) set.add(x);
      loopCycleMap.set(cid, set);
    }
  }

  return {
    entryId: preview.entryStepId || nodes[0]?.id || '',
    nodes,
    edges,
    subflowDomains: preview.subflowDomains || [],
    loopCycleMap
  };
}

function estimateNodeHeight(node: DagNodeData): number {
  let h = 76;
  const hasBadges = Boolean(
    node.model ||
    (node.skills && node.skills.length > 0) ||
    (node.exitCheckCount && node.exitCheckCount > 0) ||
    node.targetBranch ||
    node.verifyMode ||
    node.deliverMode ||
    node.publishMode ||
    node.joinMode ||
    node.checkpoint ||
    node.includeDiff ||
    node.resourceLock ||
    node.uses ||
    node.when
  );
  if (hasBadges) h += 22;
  if (node.kind === 'parallel') {
    const branchCount = Math.min(6, node.parallelBranches?.length || node.parallelBranchIds?.length || 0);
    if (branchCount > 0) h += branchCount * 20 + 10;
  }
  if (node.escapeBadges.length > 0 || node.danglingEdges.length > 0) h += 20;
  return h;
}

/**
 * 分层 DAG 布局：
 * - 前向边与回环边彻底分离；
 * - Happy Path 固定主干（TD 最左侧 / LR 最顶侧）；
 * - 嵌套回环边自动分配错道侧边轨道防重叠。
 */
export function computeDagLayout(input: DagGraphInput, direction: DagDirection = 'TD'): DagLayoutResult {
  const NODE_W = direction === 'TD' ? 224 : 210;
  const GAP_LAYER = direction === 'TD' ? 56 : 72;
  const GAP_LANE = direction === 'TD' ? 42 : 34;
  const PAD_X = 36;
  const PAD_Y = 36;

  const nodes = input.nodes;
  if (nodes.length === 0) {
    return {
      direction,
      width: 320,
      height: 180,
      nodes: [],
      edges: [],
      subflowBoxes: [],
      nodeMap: new Map(),
      loopCycleMap: input.loopCycleMap
    };
  }

  const forwardEdges = input.edges.filter(e => !e.isLoopEdge && e.from !== e.to);
  const loopEdges = input.edges.filter(e => e.isLoopEdge || e.from === e.to);

  const fwdOut = new Map<string, DagEdgeData[]>();
  const fwdIn = new Map<string, DagEdgeData[]>();
  for (const n of nodes) {
    fwdOut.set(n.id, []);
    fwdIn.set(n.id, []);
  }
  for (const e of forwardEdges) {
    fwdOut.get(e.from)?.push(e);
    fwdIn.get(e.to)?.push(e);
  }

  // 1. 最长路径拓扑分层（带环路安全保护）
  const inDeg = new Map<string, number>();
  for (const n of nodes) inDeg.set(n.id, (fwdIn.get(n.id) || []).length);

  const layerOf = new Map<string, number>();
  const queue: string[] = [];
  if (input.entryId && inDeg.get(input.entryId) === 0) {
    queue.push(input.entryId);
    layerOf.set(input.entryId, 0);
  }
  for (const n of nodes) {
    if (n.id !== input.entryId && (inDeg.get(n.id) || 0) === 0) {
      queue.push(n.id);
      layerOf.set(n.id, 0);
    }
  }
  if (queue.length === 0) {
    const first = input.entryId || nodes[0].id;
    queue.push(first);
    layerOf.set(first, 0);
  }

  const processed = new Set<string>();
  let head = 0;
  while (head < queue.length) {
    const u = queue[head++];
    if (processed.has(u)) continue;
    processed.add(u);
    const curL = layerOf.get(u) ?? 0;
    for (const e of fwdOut.get(u) || []) {
      const prev = layerOf.get(e.to) ?? -1;
      if (curL + 1 > prev) {
        layerOf.set(e.to, curL + 1);
      }
      const rem = (inDeg.get(e.to) || 1) - 1;
      inDeg.set(e.to, rem);
      if (rem <= 0 && !processed.has(e.to)) {
        queue.push(e.to);
      }
    }
  }
  // 处理极端残留环或未入队节点
  for (const n of nodes) {
    if (!layerOf.has(n.id)) {
      const parentLayers = (fwdIn.get(n.id) || [])
        .map(e => layerOf.get(e.from))
        .filter((v): v is number => v !== undefined);
      layerOf.set(n.id, parentLayers.length > 0 ? Math.max(...parentLayers) + 1 : 0);
    }
  }

  // 2. 识别 Happy Path 节点，固定至主干轨道 (lane 0)
  const happySet = new Set<string>();
  let cur: string | undefined = input.entryId || nodes[0].id;
  while (cur && !happySet.has(cur)) {
    happySet.add(cur);
    const outs: DagEdgeData[] = fwdOut.get(cur) || [];
    const nextHappy: DagEdgeData | undefined = outs.find(e => e.isHappy) || outs[0];
    cur = nextHappy?.to;
  }

  // 按层分组并按 Happy Path 优先 + 父节点重心排序
  const maxLayer = Math.max(0, ...[...layerOf.values()]);
  const layers: DagNodeData[][] = Array.from({ length: maxLayer + 1 }, () => []);
  for (const n of nodes) {
    layers[layerOf.get(n.id) ?? 0].push(n);
  }

  const laneOf = new Map<string, number>();
  for (let l = 0; l <= maxLayer; l++) {
    const row = layers[l];
    row.sort((a, b) => {
      const aHappy = happySet.has(a.id) ? 0 : 1;
      const bHappy = happySet.has(b.id) ? 0 : 1;
      if (aHappy !== bHappy) return aHappy - bHappy;
      const avgLane = (id: string) => {
        const ps = (fwdIn.get(id) || []).map(e => laneOf.get(e.from)).filter((v): v is number => v !== undefined);
        return ps.length ? ps.reduce((s, v) => s + v, 0) / ps.length : 99;
      };
      const diff = avgLane(a.id) - avgLane(b.id);
      if (Math.abs(diff) > 0.01) return diff;
      return a.id.localeCompare(b.id);
    });
    row.forEach((n, idx) => laneOf.set(n.id, idx));
  }

  // 3. 计算每个节点精确像素坐标
  const heightByNode = new Map<string, number>();
  for (const n of nodes) heightByNode.set(n.id, estimateNodeHeight(n));

  const layerSize: number[] = layers.map(row =>
    row.reduce((mx, n) => Math.max(mx, direction === 'TD' ? (heightByNode.get(n.id) || 88) : NODE_W), 88)
  );
  const layerOffset: number[] = [];
  let cursor = direction === 'TD' ? PAD_Y : PAD_X;
  for (let l = 0; l <= maxLayer; l++) {
    layerOffset.push(cursor);
    cursor += layerSize[l] + GAP_LAYER;
  }

  const maxLaneCount = Math.max(1, ...layers.map(r => r.length));
  const laneSlotSize: number[] = Array.from({ length: maxLaneCount }, () =>
    direction === 'TD' ? NODE_W : 96
  );
  if (direction === 'LR') {
    for (const n of nodes) {
      const ln = laneOf.get(n.id) || 0;
      laneSlotSize[ln] = Math.max(laneSlotSize[ln], heightByNode.get(n.id) || 92);
    }
  }
  const laneOffset: number[] = [];
  let laneCursor = direction === 'TD' ? PAD_X : PAD_Y;
  for (let ln = 0; ln < maxLaneCount; ln++) {
    laneOffset.push(laneCursor);
    laneCursor += laneSlotSize[ln] + GAP_LANE;
  }

  const positionedNodes: PositionedDagNode[] = [];
  const nodeMap = new Map<string, PositionedDagNode>();

  for (const n of nodes) {
    const l = layerOf.get(n.id) ?? 0;
    const ln = laneOf.get(n.id) ?? 0;
    const h = heightByNode.get(n.id) || 88;
    const x = direction === 'TD' ? laneOffset[ln] : layerOffset[l];
    const y = direction === 'TD' ? layerOffset[l] : laneOffset[ln];
    const pn: PositionedDagNode = { ...n, x, y, w: NODE_W, h, layer: l, lane: ln };
    positionedNodes.push(pn);
    nodeMap.set(pn.id, pn);
  }

  // 4. 子流程虚线框包围盒
  const subflowBoxes: PositionedSubflowBox[] = [];
  for (const dom of input.subflowDomains) {
    const members = dom.stepIds
      .map(id => nodeMap.get(id))
      .filter((v): v is PositionedDagNode => Boolean(v));
    if (members.length === 0) continue;
    const minX = Math.min(...members.map(m => m.x)) - 14;
    const minY = Math.min(...members.map(m => m.y)) - 26;
    const maxX = Math.max(...members.map(m => m.x + m.w)) + 14;
    const maxY = Math.max(...members.map(m => m.y + m.h)) + 14;
    subflowBoxes.push({
      domainId: dom.domainId,
      subflowRef: dom.subflowRef,
      x: minX,
      y: minY,
      w: maxX - minX,
      h: maxY - minY
    });
  }

  // 5. 生成前向三次贝塞尔路径
  const positionedEdges: PositionedDagEdge[] = [];
  const fwdByFrom = new Map<string, DagEdgeData[]>();
  for (const e of forwardEdges) {
    const arr = fwdByFrom.get(e.from) || [];
    arr.push(e);
    fwdByFrom.set(e.from, arr);
  }

  for (const e of forwardEdges) {
    const a = nodeMap.get(e.from);
    const b = nodeMap.get(e.to);
    if (!a || !b) continue;
    const siblings = fwdByFrom.get(e.from) || [e];
    const idx = siblings.indexOf(e);
    const spread = siblings.length > 1 ? (idx - (siblings.length - 1) / 2) * 20 : 0;

    if (direction === 'TD') {
      const sx = a.x + a.w / 2 + spread;
      const sy = a.y + a.h;
      const tx = b.x + b.w / 2;
      const ty = b.y;
      const dy = Math.max(28, Math.abs(ty - sy) * 0.48);
      const path = `M ${sx} ${sy} C ${sx} ${sy + dy}, ${tx} ${ty - dy}, ${tx} ${ty}`;
      positionedEdges.push({
        ...e,
        path,
        labelX: (sx + tx) / 2 + (Math.abs(sx - tx) < 12 ? 0 : (tx > sx ? 8 : -8)),
        labelY: (sy + ty) / 2
      });
    } else {
      const sx = a.x + a.w;
      const sy = a.y + a.h / 2 + spread * 0.7;
      const tx = b.x;
      const ty = b.y + b.h / 2;
      const dx = Math.max(28, Math.abs(tx - sx) * 0.48);
      const path = `M ${sx} ${sy} C ${sx + dx} ${sy}, ${tx - dx} ${ty}, ${tx} ${ty}`;
      positionedEdges.push({
        ...e,
        path,
        labelX: (sx + tx) / 2,
        labelY: (sy + ty) / 2 - 8
      });
    }
  }

  // 6. 错道侧边回环通道（按层区间贪心分配 track，互不遮挡）
  const maxNodeRight = Math.max(...positionedNodes.map(n => n.x + n.w));
  const maxNodeBottom = Math.max(...positionedNodes.map(n => n.y + n.h));
  const trackIntervals: Array<Array<[number, number]>> = [];

  const sortedLoops = [...loopEdges].sort((ea, eb) => {
    const a1 = nodeMap.get(ea.from);
    const b1 = nodeMap.get(ea.to);
    const a2 = nodeMap.get(eb.from);
    const b2 = nodeMap.get(eb.to);
    const span1 = a1 && b1 ? Math.abs(a1.layer - b1.layer) : 0;
    const span2 = a2 && b2 ? Math.abs(a2.layer - b2.layer) : 0;
    return span1 - span2;
  });

  let maxLoopChannelExtent = direction === 'TD' ? maxNodeRight : maxNodeBottom;

  for (const e of sortedLoops) {
    const a = nodeMap.get(e.from);
    const b = nodeMap.get(e.to);
    if (!a || !b) continue;
    const lo = Math.min(a.layer, b.layer);
    const hi = Math.max(a.layer, b.layer);
    let track = 0;
    while (track < trackIntervals.length) {
      const conflicts = trackIntervals[track].some(([l0, h0]) => !(hi < l0 || lo > h0));
      if (!conflicts) break;
      track++;
    }
    if (!trackIntervals[track]) trackIntervals[track] = [];
    trackIntervals[track].push([lo, hi]);

    if (direction === 'TD') {
      const channelX = maxNodeRight + 36 + track * 34;
      maxLoopChannelExtent = Math.max(maxLoopChannelExtent, channelX + 34);
      const sx = a.x + a.w;
      const sy = a.y + a.h * 0.62;
      const tx = b.x + b.w;
      const ty = b.y + b.h * 0.36;
      const dirY = ty < sy ? -1 : 1;
      const r = Math.min(12, Math.abs(ty - sy) / 2);
      const path = sy === ty
        ? `M ${sx} ${sy} C ${channelX} ${sy - 28}, ${channelX} ${ty + 28}, ${tx} ${ty}`
        : `M ${sx} ${sy} L ${channelX - r} ${sy} Q ${channelX} ${sy} ${channelX} ${sy + dirY * r} L ${channelX} ${ty - dirY * r} Q ${channelX} ${ty} ${channelX - r} ${ty} L ${tx} ${ty}`;
      positionedEdges.push({
        ...e,
        path,
        labelX: channelX,
        labelY: (sy + ty) / 2,
        loopTrack: track
      });
    } else {
      const channelY = maxNodeBottom + 34 + track * 30;
      maxLoopChannelExtent = Math.max(maxLoopChannelExtent, channelY + 26);
      const sx = a.x + a.w * 0.62;
      const sy = a.y + a.h;
      const tx = b.x + b.w * 0.36;
      const ty = b.y + b.h;
      const dirX = tx < sx ? -1 : 1;
      const r = Math.min(12, Math.abs(tx - sx) / 2);
      const path = sx === tx
        ? `M ${sx} ${sy} C ${sx - 28} ${channelY}, ${tx + 28} ${channelY}, ${tx} ${ty}`
        : `M ${sx} ${sy} L ${sx} ${channelY - r} Q ${sx} ${channelY} ${sx + dirX * r} ${channelY} L ${tx - dirX * r} ${channelY} Q ${tx} ${channelY} ${tx} ${channelY - r} L ${tx} ${ty}`;
      positionedEdges.push({
        ...e,
        path,
        labelX: (sx + tx) / 2,
        labelY: channelY - 4,
        loopTrack: track
      });
    }
  }

  const width = Math.max(360, (direction === 'TD' ? maxLoopChannelExtent : maxNodeRight) + PAD_X + 20);
  const height = Math.max(240, (direction === 'TD' ? maxNodeBottom : maxLoopChannelExtent) + PAD_Y + 20);

  return {
    direction,
    width,
    height,
    nodes: positionedNodes,
    edges: positionedEdges,
    subflowBoxes,
    nodeMap,
    loopCycleMap: input.loopCycleMap
  };
}
