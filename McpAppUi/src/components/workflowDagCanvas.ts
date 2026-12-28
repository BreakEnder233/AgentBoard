import type {
  WorkflowCurrentPromptPayload,
  WorkflowRunSummary,
  WorkflowSpliceHistoryEntry,
  WorkflowStepExecutionSummary
} from '../types';
import { copyTextWithToast, esc, formatDuration, formatTime } from '../utils';
import { normalizeTierKey } from './modelSelector';
import { getWorkflowStepStatusMeta } from '../utils/workflowUi';
import {
  computeDagLayout,
  type DagDirection,
  type DagGraphInput,
  type DagLayoutResult,
  type PositionedDagEdge,
  type PositionedDagNode
} from '../utils/dagLayout';

export interface CanvasViewport {
  tx: number;
  ty: number;
  scale: number;
}

export interface RuntimeGraphOverlayData {
  run?: WorkflowRunSummary | null;
  executions: WorkflowStepExecutionSummary[];
  currentPrompt?: WorkflowCurrentPromptPayload | null;
  isApprovalWait?: boolean;
  onOpenArtifact?: (artifactPath: string) => void;
}

export interface DagCanvasOptions {
  mode: 'studio' | 'runtime';
  direction?: DagDirection;
  readOnly?: boolean;
  initialViewport?: CanvasViewport | null;
  onSelectionChange?: (selectedStepIds: string[], selectedEdge: PositionedDagEdge | null) => void;
  onConnectPort?: (fromStepId: string, portKind: string, toStepId: string) => void;
  onDeleteEdge?: (edge: PositionedDagEdge) => void;
  onNodeDoubleClick?: (stepId: string) => void;
  onViewportChange?: (vp: CanvasViewport) => void;
}

export interface WorkflowDagCanvasController {
  render(input: DagGraphInput, options?: {
    direction?: DagDirection;
    readOnly?: boolean;
    selectedStepIds?: string[];
    selectedEdgeId?: string | null;
    runtimeOverlay?: RuntimeGraphOverlayData | null;
    fitIfFirst?: boolean;
  }): void;
  setInteractionTool(tool: 'pan' | 'select'): void;
  fitToView(): void;
  zoomBy(factor: number): void;
  centerOnNodes(stepIds: string[]): void;
  getViewport(): CanvasViewport;
  setViewport(vp: CanvasViewport): void;
  getLayout(): DagLayoutResult | null;
  destroy(): void;
}

const KIND_META: Record<string, { icon: string; label: string; cls: string }> = {
  agent: { icon: '🤖', label: 'Agent', cls: 'wf-kind-agent' },
  parallel: { icon: '⑂', label: '并行', cls: 'wf-kind-parallel' },
  approval: { icon: '🛡', label: '审批', cls: 'wf-kind-approval' },
  verify: { icon: '✓', label: '验证', cls: 'wf-kind-verify' },
  decision: { icon: '❖', label: '决策', cls: 'wf-kind-decision' },
  publish: { icon: '↗', label: '发布', cls: 'wf-kind-publish' },
  deliver: { icon: '🚀', label: '交付', cls: 'wf-kind-deliver' },
  subflow: { icon: '⧉', label: '子流程', cls: 'wf-kind-subflow' }
};

function getPortsForKind(kind: string): Array<{ portKind: string; label: string; cls: string }> {
  switch (kind) {
    case 'approval':
      return [
        { portKind: 'onApprove', label: '批准', cls: 'is-happy' },
        { portKind: 'onReject', label: '驳回', cls: 'is-fail' }
      ];
    case 'verify':
    case 'publish':
      return [
        { portKind: 'onPass', label: '通过', cls: 'is-happy' },
        { portKind: 'onFail', label: '失败', cls: 'is-fail' }
      ];
    case 'decision':
      return [{ portKind: 'decisionBranch', label: '+分支', cls: 'is-happy' }];
    case 'deliver':
      return [{ portKind: 'onMergeFail', label: '合入失败', cls: 'is-fail' }];
    case 'subflow':
      return [{ portKind: 'subflowExit', label: '出口', cls: 'is-happy' }];
    case 'parallel':
    default:
      return [{ portKind: 'next', label: '下一步', cls: 'is-happy' }];
  }
}

function formatModelBadgeHtml(model?: string | null): string {
  if (!model) return '';
  const tier = normalizeTierKey(model);
  if (tier === 'pro') return '<span class="wf-chip wf-chip-pro">PRO</span>';
  if (tier === 'flash') return '<span class="wf-chip wf-chip-flash">FLASH</span>';
  if (tier === 'lite') return '<span class="wf-chip wf-chip-lite">LITE</span>';
  const short = model.length > 16 ? `${model.slice(0, 15)}…` : model;
  return `<span class="wf-chip wf-chip-model" title="${esc(model)}">${esc(short)}</span>`;
}

function formatTokensShort(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

function buildSpliceLookup(
  spliceHistory?: WorkflowSpliceHistoryEntry[] | null
): {
  byStepId: Map<string, WorkflowSpliceHistoryEntry>;
  byDomainId: Map<string, WorkflowSpliceHistoryEntry>;
} {
  const byStepId = new Map<string, WorkflowSpliceHistoryEntry>();
  const byDomainId = new Map<string, WorkflowSpliceHistoryEntry>();
  if (!Array.isArray(spliceHistory)) return { byStepId, byDomainId };
  for (const entry of spliceHistory) {
    if (!entry) continue;
    if (entry.insertedDomainId) {
      byDomainId.set(entry.insertedDomainId, entry);
    }
    if (entry.insertedEntryStepId) {
      byStepId.set(entry.insertedEntryStepId, entry);
    }
    if (Array.isArray(entry.insertedStepIds)) {
      for (const sid of entry.insertedStepIds) {
        if (sid) byStepId.set(sid, entry);
      }
    }
  }
  return { byStepId, byDomainId };
}

interface RuntimeParallelBranchState {
  branchId: string;
  compiledId: string;
  title?: string | null;
  status: string;
  icon: string;
  cls: string;
  model?: string | null;
  adapter?: string | null;
  sessionId?: string | null;
  verdict?: string | null;
}

function computeRuntimeNodeMeta(
  node: PositionedDagNode,
  overlay: RuntimeGraphOverlayData
): {
  statusCls: string;
  statusIcon: string;
  statusLabel: string;
  loopText: string;
  telemetryText: string;
  isCurrent: boolean;
  parallelSummary?: string;
  parallelBranches?: RuntimeParallelBranchState[];
} {
  const execs = overlay.executions.filter(e => e.stepId === node.id);
  const childExecs = node.kind === 'parallel'
    ? overlay.executions.filter(e => e.stepId.startsWith(`${node.id}/`))
    : [];
  const latest = execs[execs.length - 1];
  const run = overlay.run;
  const isCurrent = Boolean(run?.currentStepId && run.currentStepId === node.id && !run.isTerminal);
  let status = latest?.status || 'Pending';
  if (isCurrent && (overlay.isApprovalWait || run?.waitingApproval || run?.status === 'WaitingApproval')) {
    status = 'WaitingApproval';
  } else if (isCurrent && run?.status === 'WaitingVerify') {
    if (!latest || latest.status === 'Pending' || latest.status === 'Running' || latest.status === 'WaitingVerify') status = 'WaitingVerify';
  } else if (isCurrent && run?.status === 'WaitingMerge') {
    if (!latest || latest.status === 'Pending' || latest.status === 'Running' || latest.status === 'WaitingMerge') status = 'WaitingMerge';
  } else if (isCurrent && run?.status === 'Running') {
    if (!latest || latest.status === 'Pending' || latest.status === 'Running') status = 'Running';
  }

  let statusCls = 'rt-pending';
  let statusIcon = '○';
  let statusLabel = '待执行';
  if (status === 'Completed' || status === 'Done') {
    statusCls = 'rt-done';
    statusIcon = '✓';
    statusLabel = '已完成';
  } else if (status === 'Running') {
    statusCls = 'rt-running';
    statusIcon = '●';
    statusLabel = '执行中';
  } else if (status === 'WaitingVerify') {
    statusCls = 'rt-running';
    statusIcon = '🧪';
    statusLabel = '验证中';
  } else if (status === 'WaitingMerge') {
    statusCls = 'rt-running';
    statusIcon = '🔀';
    statusLabel = '合入中';
  } else if (status === 'WaitingApproval') {
    statusCls = 'rt-approval';
    statusIcon = '⏳';
    statusLabel = '待审批';
  } else if (status === 'Skipped') {
    statusCls = 'rt-skipped';
    statusIcon = '↷';
    statusLabel = '已跳过';
  } else if (status === 'Failed' || status === 'Escalated') {
    statusCls = 'rt-failed';
    statusIcon = '✕';
    statusLabel = status === 'Escalated' ? '已升级' : '失败';
  } else if (status === 'Cancelled') {
    statusCls = 'rt-cancelled';
    statusIcon = '⊘';
    statusLabel = '已中止';
  }

  // 并行分支实时状态与多会话进度
  let parallelSummary: string | undefined;
  let parallelBranches: RuntimeParallelBranchState[] | undefined;
  if (node.kind === 'parallel') {
    const activeByCompiled = new Map(
      (run?.activeParallelBranches || []).map(ab => [ab.compiledBranchId, ab])
    );
    const latestBranchExecById = new Map<string, WorkflowStepExecutionSummary>();
    for (const ce of childExecs) {
      latestBranchExecById.set(ce.stepId, ce);
    }

    const declared = node.parallelBranches && node.parallelBranches.length > 0
      ? node.parallelBranches
      : [...new Set([
          ...(node.parallelBranchIds || []),
          ...childExecs.map(e => e.stepId),
          ...(run?.activeParallelBranches || [])
            .filter(ab => ab.compiledBranchId.startsWith(`${node.id}/`))
            .map(ab => ab.compiledBranchId)
        ])].map(cid => ({
          id: cid.includes('/') ? cid.slice(cid.lastIndexOf('/') + 1) : cid,
          compiledId: cid,
          title: null as string | null,
          model: null as string | null,
          adapter: null as string | null
        }));

    if (declared.length > 0) {
      parallelBranches = declared.map(br => {
        const active = activeByCompiled.get(br.compiledId);
        const bex = latestBranchExecById.get(br.compiledId);
        const brStatus = active?.status || bex?.status || (isCurrent ? 'Pending' : 'Pending');
        const sm = getWorkflowStepStatusMeta(brStatus);
        return {
          branchId: br.id,
          compiledId: br.compiledId,
          title: br.title,
          status: brStatus,
          icon: sm.icon,
          cls: sm.cls,
          model: active?.model || bex?.model || br.model || null,
          adapter: active?.adapterName || bex?.adapterName || br.adapter || null,
          sessionId: active?.sessionId || null,
          verdict: active?.verdict || bex?.verdict || null
        };
      });
      const doneCnt = parallelBranches.filter(b => b.status === 'Completed' || b.status === 'Done' || b.status === 'Skipped').length;
      const runCnt = parallelBranches.filter(b => b.status === 'Running').length;
      parallelSummary = runCnt > 0
        ? `⑂ ${doneCnt}/${parallelBranches.length} (运行:${runCnt})`
        : `⑂ ${doneCnt}/${parallelBranches.length}`;
    }
  }

  // 循环实测计数 ↺ 2/3
  let loopCount = 0;
  if (run?.loopDomainIterations) {
    for (const [key, val] of Object.entries(run.loopDomainIterations)) {
      if (key === node.id || key.endsWith(`::${node.id}`)) {
        loopCount = Math.max(loopCount, val);
      }
    }
  }
  const attempts = run?.stepGlobalAttempts?.[node.id] || execs.length;
  let loopText = '';
  if (node.maxIterations && (loopCount > 0 || attempts > 1)) {
    loopText = `↺ ${Math.max(loopCount, attempts)}/${node.maxIterations}`;
  } else if (attempts > 1) {
    loopText = `↺ ×${attempts}`;
  }

  // 耗时与 Token（含并行子分支汇总）
  const parts: string[] = [];
  if (latest?.startedAtUtc) {
    const startMs = new Date(latest.startedAtUtc).getTime();
    const endMs = latest.endedAtUtc ? new Date(latest.endedAtUtc).getTime() : Date.now();
    const sec = Math.max(0, (endMs - startMs) / 1000);
    if (Number.isFinite(sec)) parts.push(formatDuration(sec));
  }
  const allRelevantExecs = [...execs, ...childExecs];
  const totalTok = allRelevantExecs.reduce((s, e) => s + (e.inputTokens || 0) + (e.outputTokens || 0), 0);
  if (totalTok > 0) parts.push(`${formatTokensShort(totalTok)} tok`);

  return {
    statusCls,
    statusIcon,
    statusLabel,
    loopText,
    telemetryText: parts.join(' · '),
    isCurrent,
    parallelSummary,
    parallelBranches
  };
}

export function createWorkflowDagCanvas(
  hostEl: HTMLElement,
  opts: DagCanvasOptions
): WorkflowDagCanvasController {
  const uid = `wfc_${Math.random().toString(36).slice(2, 8)}`;
  let direction: DagDirection = opts.direction || 'TD';
  let readOnly = Boolean(opts.readOnly);
  let interactionTool: 'pan' | 'select' = 'pan';
  let layout: DagLayoutResult | null = null;
  let selectedStepIds = new Set<string>();
  let selectedEdgeId: string | null = null;
  let runtimeOverlay: RuntimeGraphOverlayData | null = null;
  let hasFittedOnce = Boolean(opts.initialViewport);
  let viewport: CanvasViewport = opts.initialViewport
    ? { ...opts.initialViewport }
    : { tx: 20, ty: 20, scale: 1 };

  hostEl.innerHTML = `
    <div class="wf-dag-root ${opts.mode === 'runtime' ? 'is-runtime' : 'is-studio'}">
      <div class="wf-dag-stage" tabindex="0">
        <div class="wf-canvas-world">
          <svg class="wf-svg-layer" aria-hidden="true"></svg>
          <div class="wf-html-layer"></div>
        </div>
        <div class="wf-marquee-box hidden"></div>
        <div class="wf-edge-floating-bar hidden"></div>
        ${opts.mode === 'runtime' ? `
          <div class="wf-runtime-mini-controls">
            <button type="button" class="btn btn-xs" data-rt-act="fit" title="适配视图">适配</button>
            <button type="button" class="btn btn-xs" data-rt-act="zoomIn" title="放大">+</button>
            <button type="button" class="btn btn-xs" data-rt-act="zoomOut" title="缩小">−</button>
          </div>
        ` : ''}
      </div>
      ${opts.mode === 'runtime' ? '<div class="wf-runtime-step-detail hidden"></div>' : ''}
    </div>
  `;

  const stageEl = hostEl.querySelector<HTMLElement>('.wf-dag-stage')!;
  const worldEl = hostEl.querySelector<HTMLElement>('.wf-canvas-world')!;
  const svgEl = hostEl.querySelector<SVGSVGElement>('.wf-svg-layer')!;
  const htmlLayerEl = hostEl.querySelector<HTMLElement>('.wf-html-layer')!;
  const marqueeEl = hostEl.querySelector<HTMLElement>('.wf-marquee-box')!;
  const edgeBarEl = hostEl.querySelector<HTMLElement>('.wf-edge-floating-bar')!;
  const rtDetailEl = hostEl.querySelector<HTMLElement>('.wf-runtime-step-detail');

  let dragMode: null | 'pan' | 'marquee' | 'connect' = null;
  let dragStartClient = { x: 0, y: 0 };
  let dragStartVp = { tx: 0, ty: 0 };
  let connectSource: { stepId: string; portKind: string; x: number; y: number } | null = null;
  let hoveredNodeId: string | null = null;
  let destroyed = false;

  const applyWorldTransform = () => {
    worldEl.style.transform = `translate3d(${viewport.tx.toFixed(1)}px, ${viewport.ty.toFixed(1)}px, 0) scale(${viewport.scale.toFixed(3)})`;
    opts.onViewportChange?.({ ...viewport });
  };

  const clientToWorld = (clientX: number, clientY: number) => {
    const rect = stageEl.getBoundingClientRect();
    return {
      x: (clientX - rect.left - viewport.tx) / viewport.scale,
      y: (clientY - rect.top - viewport.ty) / viewport.scale
    };
  };

  const fitToView = () => {
    if (!layout || layout.nodes.length === 0) return;
    const rect = stageEl.getBoundingClientRect();
    const w = Math.max(240, rect.width || stageEl.clientWidth || 640);
    const h = Math.max(180, rect.height || stageEl.clientHeight || 360);
    const pad = 24;
    const scaleX = (w - pad * 2) / Math.max(1, layout.width);
    const scaleY = (h - pad * 2) / Math.max(1, layout.height);
    const nextScale = Math.max(0.32, Math.min(opts.mode === 'runtime' ? 1.05 : 1.12, Math.min(scaleX, scaleY)));
    viewport = {
      scale: nextScale,
      tx: Math.max(pad, (w - layout.width * nextScale) / 2),
      ty: Math.max(pad, (h - layout.height * nextScale) / 2)
    };
    hasFittedOnce = true;
    applyWorldTransform();
  };

  const zoomBy = (factor: number, anchorClient?: { x: number; y: number }) => {
    const rect = stageEl.getBoundingClientRect();
    const cx = anchorClient ? anchorClient.x - rect.left : rect.width / 2;
    const cy = anchorClient ? anchorClient.y - rect.top : rect.height / 2;
    const prev = viewport.scale;
    const next = Math.max(0.25, Math.min(2.2, prev * factor));
    const ratio = next / prev;
    viewport = {
      scale: next,
      tx: cx - (cx - viewport.tx) * ratio,
      ty: cy - (cy - viewport.ty) * ratio
    };
    applyWorldTransform();
  };

  const centerOnNodes = (stepIds: string[]) => {
    if (!layout || stepIds.length === 0) return;
    const pts = stepIds.map(id => layout!.nodeMap.get(id)).filter((v): v is PositionedDagNode => Boolean(v));
    if (pts.length === 0) return;
    const minX = Math.min(...pts.map(p => p.x));
    const minY = Math.min(...pts.map(p => p.y));
    const maxX = Math.max(...pts.map(p => p.x + p.w));
    const maxY = Math.max(...pts.map(p => p.y + p.h));
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    const rect = stageEl.getBoundingClientRect();
    viewport.tx = rect.width / 2 - midX * viewport.scale;
    viewport.ty = rect.height / 2 - midY * viewport.scale;
    applyWorldTransform();
  };

  const emitSelection = () => {
    const edge = selectedEdgeId && layout ? (layout.edges.find(e => e.id === selectedEdgeId) || null) : null;
    updateEdgeFloatingBar(edge);
    opts.onSelectionChange?.([...selectedStepIds], edge);
    if (opts.mode === 'runtime') {
      renderRuntimeStepDetail();
    }
  };

  const updateEdgeFloatingBar = (edge: PositionedDagEdge | null) => {
    if (!edge || opts.mode !== 'studio' || readOnly || !opts.onDeleteEdge) {
      edgeBarEl.classList.add('hidden');
      edgeBarEl.innerHTML = '';
      return;
    }
    edgeBarEl.classList.remove('hidden');
    edgeBarEl.innerHTML = `
      <span class="mono" style="font-size:11px;">${esc(edge.from)} → ${esc(edge.to)} (${esc(edge.label || edge.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${uid}_delEdge">删除连线</button>
    `;
    edgeBarEl.querySelector<HTMLButtonElement>(`#${uid}_delEdge`)?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      opts.onDeleteEdge?.(edge);
    });
  };

  const applyHoverHighlight = () => {
    if (!layout) return;
    const nodeEls = htmlLayerEl.querySelectorAll<HTMLElement>('.wf-node-card');
    const edgeGroups = svgEl.querySelectorAll<SVGGElement>('g[data-edge-id]');
    if (!hoveredNodeId) {
      nodeEls.forEach(el => { el.classList.remove('is-related', 'is-dimmed', 'is-loop-member'); });
      edgeGroups.forEach(g => { g.classList.remove('is-related', 'is-dimmed'); });
      return;
    }
    const relatedNodes = new Set<string>([hoveredNodeId]);
    const loopMembers = layout.loopCycleMap.get(hoveredNodeId) || new Set<string>();
    for (const m of loopMembers) relatedNodes.add(m);
    const relatedEdges = new Set<string>();
    for (const e of layout.edges) {
      if (e.from === hoveredNodeId || e.to === hoveredNodeId || (loopMembers.has(e.from) && loopMembers.has(e.to))) {
        relatedEdges.add(e.id);
        relatedNodes.add(e.from);
        relatedNodes.add(e.to);
      }
    }
    nodeEls.forEach(el => {
      const id = el.dataset.stepId || '';
      el.classList.toggle('is-related', relatedNodes.has(id));
      el.classList.toggle('is-loop-member', loopMembers.has(id) && id !== hoveredNodeId);
      el.classList.toggle('is-dimmed', !relatedNodes.has(id));
    });
    edgeGroups.forEach(g => {
      const id = g.dataset.edgeId || '';
      g.classList.toggle('is-related', relatedEdges.has(id));
      g.classList.toggle('is-dimmed', !relatedEdges.has(id));
    });
  };

  const syncSelectionClasses = () => {
    htmlLayerEl.querySelectorAll<HTMLElement>('.wf-node-card').forEach(el => {
      el.classList.toggle('is-selected', selectedStepIds.has(el.dataset.stepId || ''));
    });
    svgEl.querySelectorAll<SVGGElement>('g[data-edge-id]').forEach(g => {
      g.classList.toggle('is-selected', g.dataset.edgeId === selectedEdgeId);
    });
  };

  const renderRuntimeStepDetail = () => {
    if (!rtDetailEl || opts.mode !== 'runtime') return;
    const stepId = [...selectedStepIds][0];
    if (!stepId || !layout || !runtimeOverlay) {
      rtDetailEl.classList.add('hidden');
      rtDetailEl.innerHTML = '';
      return;
    }
    const node = layout.nodeMap.get(stepId);
    if (!node) {
      rtDetailEl.classList.add('hidden');
      return;
    }
    const execs = runtimeOverlay.executions
      .filter(e => e.stepId === stepId || (node.kind === 'parallel' && e.stepId.startsWith(`${stepId}/`)))
      .slice()
      .reverse();
    const activeBranchByExecId = new Map(
      (runtimeOverlay.run?.activeParallelBranches || []).map(ab => [ab.executionId, ab])
    );
    const isActivePrompt = runtimeOverlay.currentPrompt?.stepId === stepId && !runtimeOverlay.run?.isTerminal;
    const km = KIND_META[node.kind] || KIND_META.agent;
    const spliceLookup = buildSpliceLookup(runtimeOverlay.run?.spliceHistory);
    const spliceOrigin = spliceLookup.byStepId.get(stepId) || (node.subflowDomainId ? spliceLookup.byDomainId.get(node.subflowDomainId) : undefined);

    const spliceOriginHtml = spliceOrigin
      ? `
        <div class="wf-rt-splice-origin">
          <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
            <span class="tag tag-splice">⚡ 运行期热插桩 v${spliceOrigin.graphVersionBefore}→v${spliceOrigin.graphVersionAfter}</span>
            <span class="tag mono">${esc(spliceOrigin.operation)}</span>
            <span class="tag mono">锚点: ${esc(spliceOrigin.anchorStepId)}${spliceOrigin.anchorExit ? `:${esc(spliceOrigin.anchorExit)}` : ''}${spliceOrigin.anchorBranch ? `@${esc(spliceOrigin.anchorBranch)}` : ''}</span>
            <span class="tag mono">${esc(spliceOrigin.brickRef)}</span>
            ${spliceOrigin.draftId ? `<span class="tag tag-warn mono">draft:${esc(spliceOrigin.draftId)}</span>` : ''}
          </div>
          ${spliceOrigin.reason ? `<div class="wf-rt-note" style="margin-top:3px;">原因: ${esc(spliceOrigin.reason)}</div>` : ''}
          <div class="text-faint" style="font-size:10.5px;margin-top:2px;">
            ${spliceOrigin.actor ? `操作者: ${esc(spliceOrigin.actor)} · ` : ''}${esc(formatTime(spliceOrigin.createdAtUtc))}
          </div>
        </div>
      `
      : '';

    const attemptsHtml = execs.length > 0
      ? execs.map(ex => {
          const dur = ex.startedAtUtc
            ? formatDuration(Math.max(0, ((ex.endedAtUtc ? new Date(ex.endedAtUtc).getTime() : Date.now()) - new Date(ex.startedAtUtc).getTime()) / 1000))
            : '-';
          const tok = (ex.inputTokens || 0) + (ex.outputTokens || 0);
          const isBranchExec = ex.stepId !== stepId && ex.stepId.startsWith(`${stepId}/`);
          const branchLabel = isBranchExec ? ex.stepId.slice(stepId.length + 1) : (ex.parallelBranchId || '');
          const activeBr = activeBranchByExecId.get(ex.executionId);
          const sm = getWorkflowStepStatusMeta(ex.status);
          return `
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                ${branchLabel ? `<span class="tag tag-wf mono">⑂ ${esc(branchLabel)}</span>` : ''}
                <span class="tag">#${ex.globalAttempt}${ex.loopIteration > 0 ? ` / 环#${ex.loopIteration}` : ''}</span>
                <span class="tag ${sm.cls}">${sm.icon} ${esc(sm.label)}</span>
                ${ex.adapterName ? `<span class="tag">${esc(ex.adapterName)}</span>` : ''}
                ${ex.model ? `<span class="tag mono">${esc(ex.model)}</span>` : ''}
                ${activeBr?.sessionId ? `<span class="tag mono" title="会话 ID: ${esc(activeBr.sessionId)}">sess:${esc(activeBr.sessionId.slice(0, 8))}</span>` : ''}
                ${ex.verdict ? `<span class="tag tag-plan">结论: ${esc(ex.verdict)}</span>` : ''}
                ${ex.nextStepId ? `<span class="tag">→ ${esc(ex.nextStepId)}</span>` : ''}
                <span class="text-faint" style="margin-left:auto;">${esc(dur)}${tok > 0 ? ` · ${formatTokensShort(tok)} tok` : ''} · ${esc(formatTime(ex.startedAtUtc))}</span>
              </div>
              ${ex.artifactPath ? `
                <div class="wf-rt-artifact">
                  <span>产物:</span>
                  <button type="button" class="btn btn-ghost btn-xs mono" data-open-artifact="${esc(ex.artifactPath)}">${esc(ex.artifactPath)}</button>
                </div>
              ` : ''}
              ${ex.summary ? `<div class="wf-rt-note">${esc(ex.summary)}</div>` : ''}
              ${ex.error ? `<div class="wf-rt-note is-err">${esc(ex.error)}</div>` : ''}
            </div>
          `;
        }).join('')
      : '<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>';

    const promptHtml = isActivePrompt && (runtimeOverlay.currentPrompt?.fullPrompt || runtimeOverlay.currentPrompt?.prompt)
      ? `
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${esc(runtimeOverlay.currentPrompt.fullPrompt || runtimeOverlay.currentPrompt.prompt || '')}</pre>
        </details>
      `
      : '';

    rtDetailEl.classList.remove('hidden');
    rtDetailEl.innerHTML = `
      <div class="wf-rt-detail-head">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>${km.icon}</span>
          <strong>${esc(node.label)}</strong>
          <code class="text-muted">${esc(node.id)}</code>
          <span class="tag">${esc(km.label)}</span>
          ${spliceOrigin ? `<span class="tag tag-splice">⚡ Splice v${spliceOrigin.graphVersionAfter}</span>` : ''}
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="${uid}_closeRtDetail">收起</button>
      </div>
      ${spliceOriginHtml}
      <div class="wf-rt-attempts">${attemptsHtml}</div>
      ${promptHtml}
    `;

    rtDetailEl.querySelector(`#${uid}_closeRtDetail`)?.addEventListener('click', () => {
      selectedStepIds.clear();
      syncSelectionClasses();
      rtDetailEl.classList.add('hidden');
    });
    rtDetailEl.querySelectorAll<HTMLButtonElement>('[data-open-artifact]').forEach(btn => {
      btn.onclick = () => {
        const p = btn.dataset.openArtifact || '';
        if (!p) return;
        if (runtimeOverlay?.onOpenArtifact) {
          runtimeOverlay.onOpenArtifact(p);
        } else {
          copyTextWithToast(p, '已复制产物路径');
        }
      };
    });
  };

  const renderGraph = (input: DagGraphInput) => {
    layout = computeDagLayout(input, direction);
    svgEl.setAttribute('width', String(layout.width));
    svgEl.setAttribute('height', String(layout.height));
    svgEl.setAttribute('viewBox', `0 0 ${layout.width} ${layout.height}`);
    worldEl.style.width = `${layout.width}px`;
    worldEl.style.height = `${layout.height}px`;

    // 1. 底层 SVG：箭头、子流程虚线框、连线与 14px 热区
    const activeStepId = runtimeOverlay?.run && !runtimeOverlay.run.isTerminal ? runtimeOverlay.run.currentStepId : null;
    const latestExec = runtimeOverlay?.executions[runtimeOverlay.executions.length - 1];
    const spliceLookup = buildSpliceLookup(runtimeOverlay?.run?.spliceHistory);

    const subflowSvg = layout.subflowBoxes.map(box => {
      const splicedEntry = spliceLookup.byDomainId.get(box.domainId);
      const splicedCls = splicedEntry ? ' is-spliced-subflow' : '';
      const splicedPrefix = splicedEntry ? `⚡[v${splicedEntry.graphVersionAfter} Splice] ` : '';
      return `
      <g class="wf-subflow-group${splicedCls}">
        <rect class="wf-subflow-box" x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${box.x + 10}" y="${box.y + 16}">${splicedPrefix}⧉ ${esc(box.domainId)} (${esc(box.subflowRef)})</text>
      </g>
    `;
    }).join('');

    const edgesSvg = layout.edges.map(edge => {
      const isSelected = edge.id === selectedEdgeId;
      const isRtActive = Boolean(
        activeStepId && (edge.to === activeStepId && latestExec?.stepId === edge.from || edge.from === activeStepId)
      );
      const markerId = edge.isLoopEdge
        ? `${uid}_arr_loop`
        : edge.isFail
          ? `${uid}_arr_fail`
          : edge.isHappy
            ? `${uid}_arr_happy`
            : `${uid}_arr_def`;
      const cls = [
        'wf-edge-group',
        edge.isLoopEdge ? 'is-loop' : '',
        edge.isFail ? 'is-fail' : '',
        edge.isHappy ? 'is-happy' : '',
        isSelected ? 'is-selected' : '',
        isRtActive ? 'is-runtime-active' : ''
      ].filter(Boolean).join(' ');

      const baseLabel = edge.isLoopEdge && edge.maxIterations
        ? `${edge.label || '回环'} ≤${edge.maxIterations}`
        : edge.label;
      const labelText = edge.startsNewRound
        ? `${baseLabel ? `${baseLabel} · ` : ''}↻新轮`
        : baseLabel;
      const pillW = labelText ? Math.max(32, labelText.length * 10 + 14) : 0;
      const labelSvg = labelText
        ? `<g class="wf-edge-label-g" transform="translate(${edge.labelX.toFixed(1)}, ${edge.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-pillW / 2).toFixed(1)}" y="-9" width="${pillW}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${esc(labelText)}</text>
           </g>`
        : '';

      return `
        <g class="${cls}" data-edge-id="${esc(edge.id)}">
          <path class="wf-edge-path" d="${edge.path}" marker-end="url(#${markerId})"></path>
          <path class="wf-edge-hit" d="${edge.path}"></path>
          ${labelSvg}
        </g>
      `;
    }).join('');

    svgEl.innerHTML = `
      <defs>
        <marker id="${uid}_arr_def" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="wf-arrow-def"></path>
        </marker>
        <marker id="${uid}_arr_happy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="wf-arrow-happy"></path>
        </marker>
        <marker id="${uid}_arr_fail" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="wf-arrow-fail"></path>
        </marker>
        <marker id="${uid}_arr_loop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="wf-arrow-loop"></path>
        </marker>
      </defs>
      ${subflowSvg}
      ${edgesSvg}
      <path class="wf-edge-draft hidden" id="${uid}_draftPath" d=""></path>
    `;

    // 2. 顶层 HTML 节点卡片
    htmlLayerEl.innerHTML = layout.nodes.map(node => {
      const km = KIND_META[node.kind] || KIND_META.agent;
      const isSelected = selectedStepIds.has(node.id);
      const rt = runtimeOverlay ? computeRuntimeNodeMeta(node, runtimeOverlay) : null;
      const spliceEntry = spliceLookup.byStepId.get(node.id)
        || (node.subflowDomainId ? spliceLookup.byDomainId.get(node.subflowDomainId) : undefined);

      const metaChips: string[] = [];
      if (spliceEntry) {
        const tip = `运行期热插桩 v${spliceEntry.graphVersionBefore}→v${spliceEntry.graphVersionAfter} · ${spliceEntry.operation} @ ${spliceEntry.anchorStepId}${spliceEntry.reason ? ` · ${spliceEntry.reason}` : ''}`;
        metaChips.push(`<span class="wf-chip wf-chip-splice" title="${esc(tip)}">⚡ Splice v${spliceEntry.graphVersionAfter}</span>`);
      }
      if (node.kind === 'agent' && node.model) metaChips.push(formatModelBadgeHtml(node.model));
      if (node.skills && node.skills.length > 0) {
        const shown = node.skills.slice(0, 2).map(s => s.replace(/^(repo|global|user|builtin):/i, ''));
        for (const sk of shown) metaChips.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${esc(sk)}">${esc(sk)}</span>`);
        if (node.skills.length > 2) metaChips.push(`<span class="wf-chip wf-chip-skill">+${node.skills.length - 2}</span>`);
      }
      if (node.exitCheckCount && node.exitCheckCount > 0) {
        metaChips.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${node.exitCheckCount}</span>`);
      }
      if (node.verifyMode) metaChips.push(`<span class="wf-chip">${esc(node.verifyMode)}</span>`);
      if (node.publishMode) metaChips.push(`<span class="wf-chip wf-chip-branch">${esc(node.publishMode)}</span>`);
      if (node.deliverMode) metaChips.push(`<span class="wf-chip wf-chip-branch">${esc(node.deliverMode)}</span>`);
      if (node.kind === 'parallel' && node.joinMode) {
        metaChips.push(`<span class="wf-chip wf-chip-join" title="并行汇合策略">join:${esc(node.joinMode)}</span>`);
      }
      if (rt?.parallelSummary) {
        metaChips.push(`<span class="wf-chip wf-chip-tel" title="并行分支进度">${esc(rt.parallelSummary)}</span>`);
      }
      if (node.checkpoint) {
        metaChips.push(`<span class="wf-chip wf-chip-cp" title="检查点策略: ${esc(node.checkpoint)}">📌 ${esc(node.checkpoint)}</span>`);
      }
      if (node.includeDiff) {
        metaChips.push(`<span class="wf-chip wf-chip-diff" title="自动注入 Diff: ${esc(node.includeDiff)}">Δ ${esc(node.includeDiff)}</span>`);
      }
      if (node.resourceLock) {
        metaChips.push(`<span class="wf-chip wf-chip-lock" title="宿主资源锁: ${esc(node.resourceLock)}">🔒 ${esc(node.resourceLock)}</span>`);
      }
      if (node.targetBranch) metaChips.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${esc(node.targetBranch)}</span>`);
      if (node.uses) metaChips.push(`<span class="wf-chip wf-chip-subflow" title="${esc(node.uses)}">uses:${esc(node.uses.replace(/^(builtin|global|repo):/i, ''))}</span>`);
      if (node.when) metaChips.push(`<span class="wf-chip" title="when: ${esc(node.when)}">when</span>`);
      if (node.maxIterations && !rt?.loopText) metaChips.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${node.maxIterations}</span>`);
      if (rt?.loopText) metaChips.push(`<span class="wf-chip wf-chip-loop">${esc(rt.loopText)}</span>`);
      if (rt?.telemetryText) metaChips.push(`<span class="wf-chip wf-chip-tel">${esc(rt.telemetryText)}</span>`);

      let parallelBranchesHtml = '';
      if (node.kind === 'parallel') {
        if (rt?.parallelBranches && rt.parallelBranches.length > 0) {
          parallelBranchesHtml = `<div class="wf-parallel-branches">${rt.parallelBranches.map(br => `
            <div class="wf-parallel-branch-row ${br.cls}" title="${esc(`${br.compiledId}${br.sessionId ? ` · 会话 ${br.sessionId}` : ''}${br.verdict ? ` · 结论 ${br.verdict}` : ''}`)}">
              <span class="wf-parallel-branch-dot">${br.icon}</span>
              <span class="wf-parallel-branch-name mono">${esc(br.branchId)}</span>
              ${br.verdict ? `<span class="wf-parallel-branch-meta">${esc(br.verdict)}</span>` : br.model ? `<span class="wf-parallel-branch-meta">${esc(br.model.length > 10 ? `${br.model.slice(0, 9)}…` : br.model)}</span>` : ''}
            </div>
          `).join('')}</div>`;
        } else if (node.parallelBranches && node.parallelBranches.length > 0) {
          parallelBranchesHtml = `<div class="wf-parallel-branches">${node.parallelBranches.map(br => `
            <div class="wf-parallel-branch-row" title="${esc(`${br.id}${br.title ? ` (${br.title})` : ''}${br.model ? ` · ${br.model}` : ''}`)}">
              <span class="wf-parallel-branch-dot">⑂</span>
              <span class="wf-parallel-branch-name mono">${esc(br.id)}</span>
              ${br.model ? `<span class="wf-parallel-branch-meta">${esc(br.model.length > 10 ? `${br.model.slice(0, 9)}…` : br.model)}</span>` : ''}
            </div>
          `).join('')}</div>`;
        }
      }

      const alerts: string[] = [];
      for (const eb of node.escapeBadges) {
        alerts.push(`<span class="wf-esc-badge is-${eb.kind}" title="${esc(eb.label)}">⚡ ${esc(eb.label)}</span>`);
      }
      for (const de of node.danglingEdges) {
        alerts.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${esc(de.originalTarget)})</span>`);
      }

      const portsHtml = opts.mode === 'studio' && !readOnly
        ? `<div class="wf-node-ports">
             ${getPortsForKind(node.kind).map(p =>
               `<button type="button" class="wf-port ${p.cls}" data-port-from="${esc(node.id)}" data-port-kind="${esc(p.portKind)}" title="拖拽连线：${esc(p.label)}">●</button>`
             ).join('')}
           </div>`
        : '';

      const cardClasses = [
        'wf-node-card',
        km.cls,
        isSelected ? 'is-selected' : '',
        node.isEntry ? 'is-entry' : '',
        node.errorCount > 0 ? 'has-error' : '',
        spliceEntry ? 'is-spliced-node' : '',
        rt ? rt.statusCls : '',
        rt?.isCurrent ? 'is-current-step' : ''
      ].filter(Boolean).join(' ');

      return `
        <div class="${cardClasses}" data-step-id="${esc(node.id)}" style="left:${node.x}px;top:${node.y}px;width:${node.w}px;min-height:${node.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${rt ? rt.statusIcon : km.icon}</span>
            <span class="wf-node-title" title="${esc(node.label)}">${esc(node.label)}</span>
            ${node.isEntry ? '<span class="wf-node-entry-dot" title="入口步骤">IN</span>' : ''}
            ${node.errorCount > 0 ? `<span class="wf-node-err-dot" title="${node.errorCount} 个校验错误">!${node.errorCount}</span>` : ''}
          </div>
          <div class="wf-node-id mono">${esc(node.id)} <span class="wf-node-kind-lbl">· ${esc(km.label)}</span></div>
          ${metaChips.length > 0 ? `<div class="wf-node-chips">${metaChips.join('')}</div>` : ''}
          ${parallelBranchesHtml}
          ${alerts.length > 0 ? `<div class="wf-node-alerts">${alerts.join('')}</div>` : ''}
          ${portsHtml}
        </div>
      `;
    }).join('');

    // 绑定节点事件
    htmlLayerEl.querySelectorAll<HTMLElement>('.wf-node-card').forEach(card => {
      const stepId = card.dataset.stepId || '';
      card.addEventListener('mouseenter', () => {
        hoveredNodeId = stepId;
        applyHoverHighlight();
      });
      card.addEventListener('mouseleave', () => {
        if (hoveredNodeId === stepId) {
          hoveredNodeId = null;
          applyHoverHighlight();
        }
      });
      card.addEventListener('click', (ev) => {
        ev.stopPropagation();
        selectedEdgeId = null;
        if (opts.mode === 'studio' && (ev.shiftKey || ev.ctrlKey || ev.metaKey)) {
          if (selectedStepIds.has(stepId)) selectedStepIds.delete(stepId);
          else selectedStepIds.add(stepId);
        } else {
          selectedStepIds = new Set([stepId]);
        }
        syncSelectionClasses();
        emitSelection();
      });
      card.addEventListener('dblclick', (ev) => {
        ev.stopPropagation();
        opts.onNodeDoubleClick?.(stepId);
      });
    });

    // 绑定连线端口拖拽
    htmlLayerEl.querySelectorAll<HTMLButtonElement>('.wf-port').forEach(portBtn => {
      portBtn.addEventListener('pointerdown', (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
        const fromId = portBtn.dataset.portFrom || '';
        const portKind = portBtn.dataset.portKind || 'next';
        const pt = clientToWorld(ev.clientX, ev.clientY);
        dragMode = 'connect';
        connectSource = { stepId: fromId, portKind, x: pt.x, y: pt.y };
        stageEl.classList.add('is-connecting');
      });
    });

    // 绑定边点击选中
    svgEl.querySelectorAll<SVGGElement>('g[data-edge-id]').forEach(g => {
      g.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const edgeId = g.dataset.edgeId || null;
        selectedStepIds.clear();
        selectedEdgeId = selectedEdgeId === edgeId ? null : edgeId;
        syncSelectionClasses();
        emitSelection();
      });
    });

    applyWorldTransform();
    if (opts.mode === 'runtime') {
      renderRuntimeStepDetail();
    }
  };

  // 画布缩放、平移、框选与端口连线交互
  const onWheel = (ev: WheelEvent) => {
    ev.preventDefault();
    const factor = ev.deltaY < 0 ? 1.12 : 1 / 1.12;
    zoomBy(factor, { x: ev.clientX, y: ev.clientY });
  };

  const onPointerDown = (ev: PointerEvent) => {
    if (ev.button !== 0 && ev.button !== 1) return;
    const target = ev.target as HTMLElement | null;
    if (target?.closest('.wf-node-card') || target?.closest('.wf-runtime-mini-controls') || target?.closest('.wf-edge-floating-bar')) {
      return;
    }
    dragStartClient = { x: ev.clientX, y: ev.clientY };
    if (opts.mode === 'studio' && (ev.shiftKey || interactionTool === 'select') && ev.button === 0) {
      dragMode = 'marquee';
      marqueeEl.classList.remove('hidden');
      const rect = stageEl.getBoundingClientRect();
      marqueeEl.style.left = `${ev.clientX - rect.left}px`;
      marqueeEl.style.top = `${ev.clientY - rect.top}px`;
      marqueeEl.style.width = '0px';
      marqueeEl.style.height = '0px';
    } else {
      dragMode = 'pan';
      dragStartVp = { tx: viewport.tx, ty: viewport.ty };
      stageEl.classList.add('is-panning');
    }
  };

  const onPointerMove = (ev: PointerEvent) => {
    if (!dragMode || destroyed) return;
    if (dragMode === 'pan') {
      viewport.tx = dragStartVp.tx + (ev.clientX - dragStartClient.x);
      viewport.ty = dragStartVp.ty + (ev.clientY - dragStartClient.y);
      applyWorldTransform();
    } else if (dragMode === 'marquee') {
      const rect = stageEl.getBoundingClientRect();
      const x1 = Math.min(dragStartClient.x, ev.clientX) - rect.left;
      const y1 = Math.min(dragStartClient.y, ev.clientY) - rect.top;
      const w = Math.abs(ev.clientX - dragStartClient.x);
      const h = Math.abs(ev.clientY - dragStartClient.y);
      marqueeEl.style.left = `${x1}px`;
      marqueeEl.style.top = `${y1}px`;
      marqueeEl.style.width = `${w}px`;
      marqueeEl.style.height = `${h}px`;
    } else if (dragMode === 'connect' && connectSource) {
      const pt = clientToWorld(ev.clientX, ev.clientY);
      const draftPath = svgEl.querySelector<SVGPathElement>(`#${uid}_draftPath`);
      if (draftPath) {
        draftPath.classList.remove('hidden');
        const sx = connectSource.x;
        const sy = connectSource.y;
        const dx = (pt.x - sx) * 0.45;
        const dy = (pt.y - sy) * 0.45;
        const d = direction === 'TD'
          ? `M ${sx} ${sy} C ${sx} ${sy + dy}, ${pt.x} ${pt.y - dy}, ${pt.x} ${pt.y}`
          : `M ${sx} ${sy} C ${sx + dx} ${sy}, ${pt.x - dx} ${pt.y}, ${pt.x} ${pt.y}`;
        draftPath.setAttribute('d', d);
      }
    }
  };

  const onPointerUp = (ev: PointerEvent) => {
    if (!dragMode || destroyed) return;
    const mode = dragMode;
    dragMode = null;
    stageEl.classList.remove('is-panning', 'is-connecting');

    if (mode === 'pan') {
      const moved = Math.hypot(ev.clientX - dragStartClient.x, ev.clientY - dragStartClient.y);
      if (moved < 5) {
        // 点击空白处清除选择
        if (selectedStepIds.size > 0 || selectedEdgeId) {
          selectedStepIds.clear();
          selectedEdgeId = null;
          syncSelectionClasses();
          emitSelection();
        }
      }
    } else if (mode === 'marquee') {
      marqueeEl.classList.add('hidden');
      if (layout) {
        const p1 = clientToWorld(Math.min(dragStartClient.x, ev.clientX), Math.min(dragStartClient.y, ev.clientY));
        const p2 = clientToWorld(Math.max(dragStartClient.x, ev.clientX), Math.max(dragStartClient.y, ev.clientY));
        const nextSet = ev.shiftKey ? new Set(selectedStepIds) : new Set<string>();
        for (const n of layout.nodes) {
          const overlaps = n.x < p2.x && n.x + n.w > p1.x && n.y < p2.y && n.y + n.h > p1.y;
          if (overlaps) nextSet.add(n.id);
        }
        selectedStepIds = nextSet;
        selectedEdgeId = null;
        syncSelectionClasses();
        emitSelection();
      }
    } else if (mode === 'connect' && connectSource) {
      const draftPath = svgEl.querySelector<SVGPathElement>(`#${uid}_draftPath`);
      if (draftPath) draftPath.classList.add('hidden');
      const targetEl = document.elementFromPoint(ev.clientX, ev.clientY)?.closest<HTMLElement>('.wf-node-card');
      const toStepId = targetEl?.dataset.stepId;
      if (toStepId && toStepId !== connectSource.stepId) {
        opts.onConnectPort?.(connectSource.stepId, connectSource.portKind, toStepId);
      }
      connectSource = null;
    }
  };

  stageEl.addEventListener('wheel', onWheel, { passive: false });
  stageEl.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);

  hostEl.querySelectorAll<HTMLButtonElement>('[data-rt-act]').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      const act = btn.dataset.rtAct;
      if (act === 'fit') fitToView();
      else if (act === 'zoomIn') zoomBy(1.18);
      else if (act === 'zoomOut') zoomBy(1 / 1.18);
    };
  });

  return {
    render(input, renderOpts = {}) {
      if (renderOpts.direction) direction = renderOpts.direction;
      if (renderOpts.readOnly !== undefined) readOnly = renderOpts.readOnly;
      if (renderOpts.selectedStepIds !== undefined) selectedStepIds = new Set(renderOpts.selectedStepIds);
      if (renderOpts.selectedEdgeId !== undefined) selectedEdgeId = renderOpts.selectedEdgeId;
      if (renderOpts.runtimeOverlay !== undefined) runtimeOverlay = renderOpts.runtimeOverlay;
      renderGraph(input);
      if (renderOpts.fitIfFirst && !hasFittedOnce) {
        window.requestAnimationFrame(() => { if (!destroyed) fitToView(); });
      }
    },
    setInteractionTool(tool) {
      interactionTool = tool;
      stageEl.classList.toggle('is-select-tool', tool === 'select');
    },
    fitToView,
    zoomBy(factor) { zoomBy(factor); },
    centerOnNodes,
    getViewport() { return { ...viewport }; },
    setViewport(vp) { viewport = { ...vp }; hasFittedOnce = true; applyWorldTransform(); },
    getLayout() { return layout; },
    destroy() {
      destroyed = true;
      stageEl.removeEventListener('wheel', onWheel);
      stageEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    }
  };
}
