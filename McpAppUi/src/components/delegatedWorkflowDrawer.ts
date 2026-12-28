import type { BoardTransport } from '../transport';
import type {
  DelegatedDecisionBriefPreview,
  DelegatedRunDetailPayload,
  WorkflowRunSummary
} from '../types';
import { confirmAction, copyTextWithToast, esc, formatDuration, formatTime, showToast } from '../utils';
import { renderMarkdownHtml } from '../utils/markdown';
import { closeModal, openModal, registerModal } from '../utils/modalManager';
import {
  formatShortWorkflowRef,
  getWorkflowRunStatusMeta,
  getWorkflowStepStatusMeta
} from '../utils/workflowUi';

export interface DelegatedWorkflowDrawerController {
  open(preferredRunId?: string): Promise<void>;
  refreshBadge(): Promise<void>;
  refreshIfOpen(): Promise<void>;
  resetCaches(): void;
  close(): void;
}

interface DelegationTreeNode {
  run: WorkflowRunSummary;
  depth: number;
  children: DelegationTreeNode[];
}

function formatTokensShort(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return '0';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(Math.round(n));
}

function buildDelegationTree(runs: WorkflowRunSummary[]): DelegationTreeNode[] {
  const byId = new Map<string, DelegationTreeNode>();
  const ordered = [...runs].sort((a, b) => {
    const da = a.delegationDepth ?? 0;
    const db = b.delegationDepth ?? 0;
    if (da !== db) return da - db;
    return new Date(b.createdAtUtc).getTime() - new Date(a.createdAtUtc).getTime();
  });

  for (const run of ordered) {
    byId.set(run.runId, {
      run,
      depth: Math.max(0, run.delegationDepth ?? 0),
      children: []
    });
  }

  const roots: DelegationTreeNode[] = [];
  for (const node of byId.values()) {
    const parentId = node.run.parentRunId?.trim();
    if (parentId && parentId !== node.run.runId && byId.has(parentId)) {
      byId.get(parentId)!.children.push(node);
    } else {
      roots.push(node);
    }
  }

  const sortSubtree = (nodes: DelegationTreeNode[]) => {
    nodes.sort((a, b) => new Date(b.run.createdAtUtc).getTime() - new Date(a.run.createdAtUtc).getTime());
    for (const n of nodes) sortSubtree(n.children);
  };
  sortSubtree(roots);
  return roots;
}

function flattenTree(nodes: DelegationTreeNode[], indentLevel = 0): Array<{ run: WorkflowRunSummary; indent: number; childCount: number }> {
  const out: Array<{ run: WorkflowRunSummary; indent: number; childCount: number }> = [];
  for (const node of nodes) {
    out.push({ run: node.run, indent: indentLevel, childCount: node.children.length });
    if (node.children.length > 0) {
      out.push(...flattenTree(node.children, indentLevel + 1));
    }
  }
  return out;
}

function formatDispatchModeBadge(mode?: string | null): string {
  const m = (mode || '').trim();
  if (!m) return '<span class="tag">dispatch:default</span>';
  if (m.includes('degraded')) {
    return `<span class="tag tag-warn" title="委派调度已降级">${esc(m)}</span>`;
  }
  return `<span class="tag tag-wf">${esc(m)}</span>`;
}

function formatIsolationBadge(guarantee?: string | null): string {
  const g = (guarantee || '').trim();
  if (!g) return '<span class="tag">isolation:default</span>';
  if (g.includes('best_effort') || g.includes('dirty')) {
    return `<span class="tag tag-warn" title="隔离降级为尽力而为">${esc(g)}</span>`;
  }
  return `<span class="tag tag-ok">${esc(g)}</span>`;
}

function renderStructuredBriefFieldsHtml(parsed: Record<string, unknown>): string {
  const entries = Object.entries(parsed);
  if (entries.length === 0) return '';
  return `
    <div class="l4-brief-kv-grid">
      ${entries.map(([key, value]) => {
        let renderedVal = '';
        if (typeof value === 'string') {
          renderedVal = `<div class="l4-brief-val">${esc(value)}</div>`;
        } else if (typeof value === 'number' || typeof value === 'boolean') {
          renderedVal = `<div class="l4-brief-val mono">${esc(String(value))}</div>`;
        } else if (Array.isArray(value)) {
          renderedVal = value.length > 0
            ? `<ul class="l4-brief-list">${value.slice(0, 12).map(item => `<li>${esc(typeof item === 'string' ? item : JSON.stringify(item))}</li>`).join('')}</ul>`
            : '<span class="text-faint">[]</span>';
        } else if (value && typeof value === 'object') {
          renderedVal = `<pre class="l4-brief-inline-json mono">${esc(JSON.stringify(value, null, 2))}</pre>`;
        } else {
          renderedVal = '<span class="text-faint">-</span>';
        }
        return `
          <div class="l4-brief-kv-card">
            <div class="l4-brief-k mono">${esc(key)}</div>
            ${renderedVal}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderDecisionBriefSectionHtml(
  brief: DelegatedDecisionBriefPreview | null | undefined,
  mode: 'md' | 'json'
): string {
  if (!brief || (!brief.hasMarkdown && !brief.hasJson)) {
    return `
      <div class="section">
        <div class="section-head"><h3>Decision Brief 预览</h3></div>
        <div class="text-faint" style="font-size:11.5px;">该只读委派尚未产出 <code>decision-brief.md</code> 或 <code>decision-brief.json</code>。</div>
      </div>
    `;
  }

  const effectiveMode: 'md' | 'json' = mode === 'json'
    ? (brief.hasJson ? 'json' : 'md')
    : (brief.hasMarkdown ? 'md' : 'json');

  const truncatedNotice = (effectiveMode === 'md' && brief.markdownTruncated)
    || (effectiveMode === 'json' && brief.jsonTruncated)
    ? '<span class="tag tag-warn">已按安全上限截断预览</span>'
    : '';

  const structuredHtml = brief.parsedJson && typeof brief.parsedJson === 'object'
    ? renderStructuredBriefFieldsHtml(brief.parsedJson)
    : '';

  const bodyHtml = effectiveMode === 'md' && brief.markdownPreview
    ? `<div class="l4-brief-md">${renderMarkdownHtml(brief.markdownPreview)}</div>`
    : `<pre class="l4-code-pre mono">${esc(brief.jsonPreview || brief.markdownPreview || '')}</pre>`;

  return `
    <div class="section">
      <div class="section-head">
        <h3>Decision Brief 预览</h3>
        <div class="action-bar" style="gap:5px;">
          ${truncatedNotice}
          ${brief.hasMarkdown && brief.hasJson ? `
            <div class="view-switch">
              <button type="button" class="view-btn ${effectiveMode === 'md' ? 'active' : ''}" id="wfdBriefModeMdBtn">Markdown</button>
              <button type="button" class="view-btn ${effectiveMode === 'json' ? 'active' : ''}" id="wfdBriefModeJsonBtn">JSON</button>
            </div>
          ` : ''}
          <button type="button" class="btn btn-xs" id="wfdCopyBriefBtn">复制</button>
        </div>
      </div>
      ${structuredHtml}
      ${bodyHtml}
    </div>
  `;
}

export function createDelegatedWorkflowDrawer(
  transport: BoardTransport,
  callbacks: {
    onCountsChanged?: (activeCount: number) => void;
    onOpenWorkflowStudio?: (workflowRef: string) => void;
  } = {}
): DelegatedWorkflowDrawerController {
  const modal = document.getElementById('delegatedWorkflowModal')!;
  const closeBtn = document.getElementById('closeDelegatedModalBtn') as HTMLButtonElement;
  const refreshBtn = document.getElementById('wfdRefreshBtn') as HTMLButtonElement;
  const activeOnlyCb = document.getElementById('wfdActiveOnlyCb') as HTMLInputElement;
  const treeListEl = document.getElementById('wfdTreeList')!;
  const detailHostEl = document.getElementById('wfdDetailHost')!;

  let runs: WorkflowRunSummary[] = [];
  let selectedRunId: string | null = null;
  let selectedDetail: DelegatedRunDetailPayload | null = null;
  let briefMode: 'md' | 'json' = 'md';
  let loadEpoch = 0;
  let detailEpoch = 0;
  let badgeEpoch = 0;
  let cancelBusy = false;

  const notifyCounts = (list: WorkflowRunSummary[]) => {
    const activeCount = list.filter(r => !r.isTerminal).length;
    callbacks.onCountsChanged?.(activeCount);
  };

  const renderTreeList = () => {
    const visible = activeOnlyCb.checked ? runs.filter(r => !r.isTerminal) : runs;
    if (visible.length === 0) {
      treeListEl.innerHTML = `<div class="empty-col" style="padding:16px;">${
        activeOnlyCb.checked
          ? '暂无活跃的只读委派（wfd_*）。取消勾选“仅看活跃”可查看近期历史。'
          : '暂无只读委派记录（wfd_*）。组长通过 <code>agentboard wf delegate</code> 发起探索与对抗评审后将在此展示。'
      }</div>`;
      return;
    }

    const flat = flattenTree(buildDelegationTree(visible));
    treeListEl.innerHTML = flat.map(({ run, indent, childCount }) => {
      const meta = getWorkflowRunStatusMeta(run.status);
      const isSelected = selectedRunId === run.runId;
      const usedTok = (run.totalInputTokens || 0) + (run.totalOutputTokens || 0);
      const maxTok = run.allocatedMaxTokens || 0;
      const tokLabel = maxTok > 0
        ? `${formatTokensShort(usedTok)}/${formatTokensShort(maxTok)}`
        : formatTokensShort(usedTok);
      const padLeft = Math.min(indent, 3) * 14;

      return `
        <button type="button" class="wf-lib-item l4-wfd-tree-item ${isSelected ? 'is-selected' : ''}" data-wfd-run="${esc(run.runId)}" style="margin-left:${padLeft}px;">
          <div class="wf-lib-item-top">
            <span style="display:flex;align-items:center;gap:4px;min-width:0;">
              ${indent > 0 ? '<span class="text-faint mono">└</span>' : ''}
              <span class="tag tag-wf mono">D${run.delegationDepth ?? 0}</span>
              <strong class="wf-lib-item-name">${esc(run.workflowName || formatShortWorkflowRef(run.workflowId))}</strong>
            </span>
            <span class="tag ${meta.cls}">${esc(meta.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${esc(run.runId)}${childCount > 0 ? ` · ${childCount} 子委派` : ''}</div>
          <div class="wf-lib-item-badges">
            ${formatDispatchModeBadge(run.effectiveDispatchMode)}
            ${formatIsolationBadge(run.isolationGuarantee)}
            <span class="tag ${run.budgetExceededTriggered ? 'tag-err' : ''}" title="Token 用量">Tok ${esc(tokLabel)}</span>
          </div>
        </button>
      `;
    }).join('');

    treeListEl.querySelectorAll<HTMLButtonElement>('[data-wfd-run]').forEach(btn => {
      btn.onclick = () => {
        const rid = btn.dataset.wfdRun;
        if (rid) void selectRun(rid);
      };
    });
  };

  const renderDetail = () => {
    if (!selectedDetail?.run) {
      detailHostEl.innerHTML = '<div class="empty-col" style="padding:22px;">选择左侧一条只读委派（wfd_*）查看多级树血缘、隔离担保、预算用量与 Decision Brief 预览。</div>';
      return;
    }

    const detail = selectedDetail;
    const run = detail.run;
    const statusMeta = getWorkflowRunStatusMeta(run.status);
    const usedTok = (run.totalInputTokens || 0) + (run.totalOutputTokens || 0);
    const cachedTok = run.totalCachedTokens || 0;
    const maxTok = run.allocatedMaxTokens || 0;
    const tokPct = maxTok > 0 ? Math.min(100, Math.round((usedTok / maxTok) * 100)) : 0;
    const costUsd = run.totalEstimatedCostUsd || 0;
    const maxCostUsd = run.allocatedMaxCostUsd || 0;
    const executions = Array.isArray(detail.executions) ? detail.executions : [];
    const descendants = Array.isArray(detail.descendants) ? detail.descendants : [];

    const execRowsHtml = executions.slice(-15).reverse().map(ex => {
      const sm = getWorkflowStepStatusMeta(ex.status);
      const dur = ex.endedAtUtc
        ? formatDuration(Math.max(0, (new Date(ex.endedAtUtc).getTime() - new Date(ex.startedAtUtc).getTime()) / 1000))
        : '进行中';
      const note = ex.error || ex.summary || '';
      return `
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${sm.cls}">${sm.icon} ${esc(ex.stepId)}</span>
          <span class="tag">${esc(ex.stepKind)}</span>
          ${ex.model ? `<span class="tag mono">${esc(ex.model)}</span>` : ''}
          ${ex.verdict ? `<span class="tag tag-plan">结论:${esc(ex.verdict)}</span>` : ''}
          <span class="text-faint wf-exec-dur">${esc(dur)}</span>
          ${note ? `<div class="wf-exec-note">${esc(note)}</div>` : ''}
        </div>
      `;
    }).join('');

    const descendantsHtml = descendants.length > 0
      ? `
        <div class="section">
          <div class="section-head"><h3>下级对抗/探索子委派 (${descendants.length})</h3></div>
          <div class="l4-descendant-list">
            ${descendants.map(d => {
              const dm = getWorkflowRunStatusMeta(d.status);
              const dTok = (d.totalInputTokens || 0) + (d.totalOutputTokens || 0);
              return `
                <button type="button" class="l4-descendant-row" data-jump-wfd="${esc(d.runId)}">
                  <span class="tag tag-wf mono">D${d.delegationDepth ?? 0}</span>
                  <strong class="mono">${esc(d.runId)}</strong>
                  <span class="text-muted">${esc(d.workflowName || formatShortWorkflowRef(d.workflowId))}</span>
                  <span class="tag ${dm.cls}" style="margin-left:auto;">${esc(dm.label)}</span>
                  <span class="text-faint mono" style="font-size:10.5px;">${formatTokensShort(dTok)} tok</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `
      : '';

    detailHostEl.innerHTML = `
      <div class="l4-detail-head">
        <div style="min-width:0;flex:1;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="tag tag-wf mono">Depth ${detail.delegationDepth ?? run.delegationDepth ?? 0}</span>
            <strong>${esc(run.workflowName || run.workflowId)}</strong>
            <span class="tag ${statusMeta.cls}">${esc(statusMeta.label)}</span>
            <button type="button" class="btn btn-xs mono" id="wfdCopyIdBtn" title="复制 Run ID">${esc(run.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:4px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <span>模板: <code>${esc(run.workflowId)}</code></span>
            ${detail.rootRunId ? `<span>Root: <button type="button" class="btn btn-ghost btn-xs mono" data-jump-wfd="${esc(detail.rootRunId)}">${esc(detail.rootRunId)}</button></span>` : ''}
            ${detail.parentRunId ? `<span>Parent: <button type="button" class="btn btn-ghost btn-xs mono" data-jump-wfd="${esc(detail.parentRunId)}">${esc(detail.parentRunId)}</button></span>` : ''}
            ${run.adapterName || run.model ? `<span>执行器: <code>${esc(run.adapterName || '')}${run.model ? ` / ${esc(run.model)}` : ''}</code></span>` : ''}
          </div>
        </div>
        <div class="action-bar" style="flex-shrink:0;">
          ${callbacks.onOpenWorkflowStudio ? '<button type="button" class="btn btn-xs" id="wfdOpenTplBtn">查看模板</button>' : ''}
          ${!run.isTerminal ? `<button type="button" class="btn btn-danger btn-xs" id="wfdCancelRunBtn" ${cancelBusy ? 'disabled' : ''}>✕ 取消委派</button>` : ''}
        </div>
      </div>

      ${detail.dirtyWorkspaceWarning ? '<div class="banner banner-warn">⚠ 写忙诚实降级（dirtyWorkspaceWarning）：当前只读委派读取了含活跃写工单的 InPlaceBackup 工作区。</div>' : ''}
      ${run.budgetExceededTriggered ? '<div class="banner banner-err">⚠ 已触发预算超支保护（budgetExceededTriggered），已广播级联取消。</div>' : ''}
      ${run.lastError ? `<div class="banner banner-err">${esc(run.lastError)}</div>` : ''}
      ${run.outcomeSummary ? `<div class="banner banner-info">${esc(run.outcomeSummary)}</div>` : ''}

      <div class="l4-kpi-grid">
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">调度模式 (dispatchMode)</span>
          <div>${formatDispatchModeBadge(detail.effectiveDispatchMode ?? run.effectiveDispatchMode)}</div>
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">隔离担保 (isolationGuarantee)</span>
          <div>${formatIsolationBadge(detail.isolationGuarantee ?? run.isolationGuarantee)}</div>
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">Token 预算用量</span>
          <strong class="l4-kpi-val mono">${formatTokensShort(usedTok)}${maxTok > 0 ? ` / ${formatTokensShort(maxTok)} (${tokPct}%)` : ''}</strong>
          ${maxTok > 0 ? `<div class="l4-budget-bar"><div class="l4-budget-fill ${tokPct >= 90 ? 'is-danger' : ''}" style="width:${tokPct}%;"></div></div>` : ''}
          ${cachedTok > 0 ? `<span class="text-faint" style="font-size:10px;">含缓存 ${formatTokensShort(cachedTok)}</span>` : ''}
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">估算费用 / 步数</span>
          <strong class="l4-kpi-val mono">$${costUsd.toFixed(4)}${maxCostUsd > 0 ? ` / $${maxCostUsd.toFixed(2)}` : ''} · ${run.totalStepsExecuted}/${detail.maxTotalSteps} 步</strong>
          <span class="text-faint" style="font-size:10px;">更新于 ${esc(formatTime(run.updatedAtUtc))}</span>
        </div>
      </div>

      <div class="l4-path-meta">
        ${detail.workspacePath ? `<div><span class="text-faint">只读工作区:</span> <code class="mono">${esc(detail.workspacePath)}</code></div>` : ''}
        ${detail.artifactsDirectory ? `<div><span class="text-faint">产物目录:</span> <code class="mono">${esc(detail.artifactsDirectory)}</code></div>` : ''}
      </div>

      ${renderDecisionBriefSectionHtml(detail.decisionBrief, briefMode)}
      ${descendantsHtml}

      <div class="section">
        <div class="section-head"><h3>执行历史 (${executions.length})</h3></div>
        <div class="wf-exec-list">${execRowsHtml || '<div class="text-faint" style="font-size:11.5px;">暂无步骤执行记录</div>'}</div>
      </div>
    `;

    detailHostEl.querySelector('#wfdCopyIdBtn')?.addEventListener('click', () => {
      copyTextWithToast(run.runId, '已复制 wfd_* Run ID');
    });
    detailHostEl.querySelector('#wfdOpenTplBtn')?.addEventListener('click', () => {
      close();
      callbacks.onOpenWorkflowStudio?.(run.workflowId);
    });
    detailHostEl.querySelectorAll<HTMLButtonElement>('[data-jump-wfd]').forEach(btn => {
      btn.onclick = () => {
        const target = btn.dataset.jumpWfd;
        if (target && target !== selectedRunId) {
          void selectRun(target);
        }
      };
    });
    detailHostEl.querySelector('#wfdBriefModeMdBtn')?.addEventListener('click', () => {
      briefMode = 'md';
      renderDetail();
    });
    detailHostEl.querySelector('#wfdBriefModeJsonBtn')?.addEventListener('click', () => {
      briefMode = 'json';
      renderDetail();
    });
    detailHostEl.querySelector('#wfdCopyBriefBtn')?.addEventListener('click', () => {
      const content = briefMode === 'json'
        ? (detail.decisionBrief?.jsonPreview || detail.decisionBrief?.markdownPreview || '')
        : (detail.decisionBrief?.markdownPreview || detail.decisionBrief?.jsonPreview || '');
      if (content) copyTextWithToast(content, '已复制 Decision Brief 预览内容');
    });
    detailHostEl.querySelector('#wfdCancelRunBtn')?.addEventListener('click', () => {
      void (async () => {
        const ok = await confirmAction(
          `确定取消只读委派 ${run.runId} 吗？取消将级联中止其全部活跃下级子委派。`,
          '取消只读委派',
          '确认取消',
          true
        );
        if (!ok) return;
        cancelBusy = true;
        renderDetail();
        try {
          const res = await transport.cancelDelegation(run.runId, '用户在只读委派观测抽屉取消');
          showToast(`已取消委派 ${run.runId}（共中止 ${res.cancelledCount || 1} 条运行）`);
          await loadRuns(run.runId);
        } catch (err) {
          showToast(`取消委派失败：${(err as Error).message}`, { isError: true });
        } finally {
          cancelBusy = false;
          if (!modal.classList.contains('hidden')) renderDetail();
        }
      })();
    });
  };

  const selectRun = async (runId: string) => {
    selectedRunId = runId;
    const myLoadEpoch = loadEpoch;
    const myDetailEpoch = ++detailEpoch;
    renderTreeList();
    try {
      const detail = await transport.getDelegation(runId);
      if (myLoadEpoch !== loadEpoch || myDetailEpoch !== detailEpoch || selectedRunId !== runId) return;
      selectedDetail = detail;
      renderDetail();
    } catch (err) {
      if (myLoadEpoch === loadEpoch && myDetailEpoch === detailEpoch && selectedRunId === runId) {
        detailHostEl.innerHTML = `<div class="banner banner-err">加载只读委派详情失败：${esc((err as Error).message)}</div>`;
      }
    }
  };

  const loadRuns = async (preferredRunId?: string) => {
    const epoch = ++loadEpoch;
    try {
      const res = await transport.listDelegations({ limit: 100 });
      if (epoch !== loadEpoch) return;
      runs = Array.isArray(res?.runs) ? res.runs : [];
      notifyCounts(runs);
      renderTreeList();

      const targetId = preferredRunId
        || (selectedRunId && runs.some(r => r.runId === selectedRunId) ? selectedRunId : null)
        || runs.find(r => !r.isTerminal)?.runId
        || runs[0]?.runId
        || null;

      if (targetId) {
        await selectRun(targetId);
      } else {
        selectedRunId = null;
        selectedDetail = null;
        renderDetail();
      }
    } catch (err) {
      if (epoch !== loadEpoch) return;
      treeListEl.innerHTML = `<div class="banner banner-err">${esc((err as Error).message)}</div>`;
    }
  };

  const close = () => {
    closeModal('delegatedWorkflowModal');
  };

  registerModal({ id: 'delegatedWorkflowModal', onClose: close });
  closeBtn.onclick = close;
  refreshBtn.onclick = () => { void loadRuns(); };
  activeOnlyCb.onchange = renderTreeList;

  return {
    async open(preferredRunId?: string) {
      openModal('delegatedWorkflowModal');
      await loadRuns(preferredRunId);
    },
    async refreshBadge() {
      const epoch = ++badgeEpoch;
      try {
        const res = await transport.listDelegations({ activeOnly: true, limit: 50 });
        if (epoch !== badgeEpoch) return;
        notifyCounts(Array.isArray(res?.runs) ? res.runs : []);
      } catch {
        // ignore transient badge polling error
      }
    },
    async refreshIfOpen() {
      if (!modal.classList.contains('hidden')) {
        if (cancelBusy) return;
        await loadRuns();
      } else {
        await this.refreshBadge();
      }
    },
    resetCaches() {
      loadEpoch++;
      detailEpoch++;
      badgeEpoch++;
      runs = [];
      selectedRunId = null;
      selectedDetail = null;
    },
    close
  };
}
