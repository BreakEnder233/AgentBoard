import type { BoardTransport } from '../transport';
import type {
  WorkflowBrickDetailPayload,
  WorkflowBrickSummaryItem,
  WorkflowDraftAssetRecord,
  WorkflowSplicePromotionCandidateItem
} from '../types';
import { copyTextWithToast, esc, formatDuration, formatTime, shortHash, showToast } from '../utils';
import { closeModal, openModal, registerModal } from '../utils/modalManager';
import { invalidateWorkflowCatalogCache } from '../utils/workflowUi';

export type BrickDraftTab = 'bricks' | 'drafts' | 'promotions';

export interface BrickCatalogAndDraftModalController {
  open(initialTab?: BrickDraftTab): Promise<void>;
  refreshBadge(): Promise<void>;
  refreshIfOpen(): Promise<void>;
  resetCaches(): void;
  close(): void;
}

interface DiffLine {
  kind: 'ctx' | 'add' | 'del';
  oldNo?: number;
  newNo?: number;
  text: string;
}

function formatTokensShort(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return '0';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(Math.round(n));
}

function formatPercent(rate?: number | null): string {
  if (rate === null || rate === undefined || !Number.isFinite(rate)) return '-';
  return `${Math.round(rate * 100)}%`;
}

function layerTagHtml(layer: string): string {
  if (layer === 'Repo') return '<span class="tag tag-branch">Repo</span>';
  if (layer === 'Global') return '<span class="tag tag-plan">Global</span>';
  return '<span class="tag">Builtin</span>';
}

function trustTagHtml(trustLevel?: string | null): string {
  const norm = (trustLevel || '').toLowerCase();
  if (norm === 'builtin') return '<span class="tag tag-wf">builtin</span>';
  if (norm === 'verified') return '<span class="tag tag-ok">verified</span>';
  return `<span class="tag tag-warn">${esc(trustLevel || 'draft')}</span>`;
}

function draftStatusTagHtml(status: string): string {
  switch (status) {
    case 'Pending':
      return '<span class="tag tag-warn">待审批</span>';
    case 'TrialApproved':
      return '<span class="tag tag-plan">已准试用</span>';
    case 'Promoted':
      return '<span class="tag tag-ok">已晋升</span>';
    case 'Rejected':
      return '<span class="tag tag-err">已拒绝</span>';
    default:
      return `<span class="tag">${esc(status)}</span>`;
  }
}

function draftKindTagHtml(kind: string): string {
  if (kind === 'CheckPresetProposal') {
    return '<span class="tag tag-warn">CheckPreset 提案</span>';
  }
  return '<span class="tag tag-wf">Draft Brick</span>';
}

/**
 * 轻量逐行 Diff（适用于 YAML/JSON 草稿审阅，超大文本自动降级为摘要展示避免主线程卡顿）。
 */
function computeUnifiedLineDiff(oldText: string, newText: string): DiffLine[] {
  const a = oldText.replace(/\r\n/g, '\n').split('\n');
  const b = newText.replace(/\r\n/g, '\n').split('\n');
  if (a.length * b.length > 160_000) {
    return [
      ...a.slice(0, 120).map((text, idx) => ({ kind: 'del' as const, oldNo: idx + 1, text })),
      ...b.slice(0, 120).map((text, idx) => ({ kind: 'add' as const, newNo: idx + 1, text }))
    ];
  }

  const m = a.length;
  const n = b.length;
  const dp: Uint16Array[] = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? (dp[i + 1][j + 1] + 1) : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const lines: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      lines.push({ kind: 'ctx', oldNo: i + 1, newNo: j + 1, text: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      lines.push({ kind: 'del', oldNo: i + 1, text: a[i] });
      i++;
    } else {
      lines.push({ kind: 'add', newNo: j + 1, text: b[j] });
      j++;
    }
  }
  while (i < m) {
    lines.push({ kind: 'del', oldNo: i + 1, text: a[i] });
    i++;
  }
  while (j < n) {
    lines.push({ kind: 'add', newNo: j + 1, text: b[j] });
    j++;
  }
  return lines;
}

function renderDiffHtml(oldText: string | null, newText: string): string {
  if (oldText === null) {
    const lines = newText.replace(/\r\n/g, '\n').split('\n');
    return `
      <div class="l4-diff-box mono">
        ${lines.map((line, idx) => `
          <div class="l4-diff-line is-add">
            <span class="l4-diff-no">${idx + 1}</span>
            <span class="l4-diff-sign">+</span>
            <span class="l4-diff-txt">${esc(line)}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  const diffLines = computeUnifiedLineDiff(oldText, newText);
  const added = diffLines.filter(l => l.kind === 'add').length;
  const removed = diffLines.filter(l => l.kind === 'del').length;
  return `
    <div class="l4-diff-summary">
      <span class="tag tag-ok">+${added} 新增</span>
      <span class="tag tag-err">-${removed} 删除</span>
      <span class="text-faint" style="font-size:11px;">与当前受信任同名 Brick 对比</span>
    </div>
    <div class="l4-diff-box mono">
      ${diffLines.map(line => `
        <div class="l4-diff-line is-${line.kind}">
          <span class="l4-diff-no">${line.oldNo ?? ''}/${line.newNo ?? ''}</span>
          <span class="l4-diff-sign">${line.kind === 'add' ? '+' : line.kind === 'del' ? '-' : ' '}</span>
          <span class="l4-diff-txt">${esc(line.text)}</span>
        </div>
      `).join('')}
    </div>
  `;
}

export function createBrickCatalogAndDraftModal(
  transport: BoardTransport,
  callbacks: {
    onPendingCountChanged?: (pendingCount: number) => void;
    onOpenWorkflowStudio?: (workflowRef: string) => void;
    onOpenTaskDetail?: (taskId: number) => void;
    onLibraryChanged?: () => Promise<void> | void;
  } = {}
): BrickCatalogAndDraftModalController {
  const modal = document.getElementById('brickDraftModal')!;
  const closeBtn = document.getElementById('closeBrickDraftModalBtn') as HTMLButtonElement;
  const refreshBtn = document.getElementById('brickDraftRefreshBtn') as HTMLButtonElement;
  const tabBricksBtn = document.getElementById('brickTabCatalogBtn') as HTMLButtonElement;
  const tabDraftsBtn = document.getElementById('brickTabDraftsBtn') as HTMLButtonElement;
  const tabPromotionsBtn = document.getElementById('brickTabPromotionsBtn') as HTMLButtonElement;
  const draftTabBadge = document.getElementById('brickDraftTabBadge')!;
  const promoTabBadge = document.getElementById('brickPromoTabBadge')!;
  const bodyEl = document.getElementById('brickDraftModalBody')!;

  let activeTab: BrickDraftTab = 'bricks';
  let hasRepoLibrary = false;

  // Brick catalog state
  let bricks: WorkflowBrickSummaryItem[] = [];
  let brickSearch = '';
  let brickLayerFilter = '';
  let brickPhaseFilter = '';
  let brickIncludeShadowed = false;
  let brickIncludeDisabled = false;
  let selectedBrickRef: string | null = null;
  let brickDetailCache = new Map<string, WorkflowBrickDetailPayload>();

  // Draft approval state
  let drafts: WorkflowDraftAssetRecord[] = [];
  let draftKindFilter = '';
  let draftStatusFilter = '';
  let selectedDraftId: string | null = null;
  let draftPreviewMode: 'diff' | 'raw' = 'diff';
  let draftTargetLayer: 'repo' | 'global' = 'repo';
  let draftActionBusy = false;
  let draftsError: string | null = null;

  // Splice promotion candidates state
  let candidates: WorkflowSplicePromotionCandidateItem[] = [];
  let promotionsError: string | null = null;
  let loadEpoch = 0;
  let badgeEpoch = 0;

  const updateTabUi = () => {
    tabBricksBtn.classList.toggle('active', activeTab === 'bricks');
    tabDraftsBtn.classList.toggle('active', activeTab === 'drafts');
    tabPromotionsBtn.classList.toggle('active', activeTab === 'promotions');

    const pendingCount = drafts.filter(d => d.approvalStatus === 'Pending').length;
    draftTabBadge.textContent = String(pendingCount);
    draftTabBadge.classList.toggle('hidden', pendingCount === 0);
    callbacks.onPendingCountChanged?.(pendingCount);

    promoTabBadge.textContent = String(candidates.length);
    promoTabBadge.classList.toggle('hidden', candidates.length === 0);
  };

  const ensureBrickDetail = async (brickRef: string): Promise<WorkflowBrickDetailPayload | null> => {
    if (brickDetailCache.has(brickRef)) {
      return brickDetailCache.get(brickRef)!;
    }
    const epoch = loadEpoch;
    try {
      const detail = await transport.getBrick(brickRef);
      if (epoch !== loadEpoch) return null;
      brickDetailCache.set(brickRef, detail);
      return detail;
    } catch {
      return null;
    }
  };

  const renderBricksTab = () => {
    const q = brickSearch.trim().toLowerCase();
    const phases = [...new Set(bricks.map(b => b.brick?.phase).filter((p): p is string => Boolean(p)))].sort();
    const filtered = bricks.filter(b => {
      if (brickLayerFilter && b.layer !== brickLayerFilter) return false;
      if (brickPhaseFilter && (b.brick?.phase || '') !== brickPhaseFilter) return false;
      if (!q) return true;
      const hay = [
        b.canonicalRef,
        b.bareId,
        b.name,
        b.description,
        b.brick?.phase || '',
        ...(b.brick?.tags || []),
        ...(b.brick?.capabilities || [])
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (selectedBrickRef && !filtered.some(b => b.canonicalRef === selectedBrickRef)) {
      selectedBrickRef = filtered[0]?.canonicalRef ?? null;
    } else if (!selectedBrickRef && filtered.length > 0) {
      selectedBrickRef = filtered[0].canonicalRef;
    }

    const selectedSummary = filtered.find(b => b.canonicalRef === selectedBrickRef) ?? null;
    const selectedDetail = selectedSummary ? brickDetailCache.get(selectedSummary.canonicalRef) ?? null : null;

    const listHtml = filtered.length > 0
      ? filtered.map(b => {
          const isSel = b.canonicalRef === selectedBrickRef;
          const m = b.analytics;
          const totalTok = m ? (m.totalInputTokens + m.totalOutputTokens) : 0;
          return `
            <button type="button" class="wf-lib-item ${isSel ? 'is-selected' : ''}" data-brick-ref="${esc(b.canonicalRef)}">
              <div class="wf-lib-item-top">
                <strong class="wf-lib-item-name">${esc(b.name || b.bareId)}</strong>
                <span class="action-bar" style="gap:3px;">${layerTagHtml(b.layer)}${trustTagHtml(b.trustLevel)}</span>
              </div>
              <div class="wf-lib-item-ref mono">${esc(b.canonicalRef)}</div>
              <div class="wf-lib-item-badges">
                ${b.brick?.phase ? `<span class="tag tag-plan">${esc(b.brick.phase)}</span>` : ''}
                ${(b.brick?.capabilities || []).slice(0, 2).map(c => `<span class="tag tag-ok">⚡ ${esc(c)}</span>`).join('')}
                ${(b.brick?.tags || []).slice(0, 2).map(t => `<span class="tag">#${esc(t)}</span>`).join('')}
                ${b.shadowedBy ? `<span class="tag tag-warn">被 ${esc(b.shadowedBy)} 遮蔽</span>` : ''}
                ${b.brick && !b.brick.enabled ? '<span class="tag tag-err">已禁用</span>' : ''}
              </div>
              <div class="l4-mini-metrics">
                <span>调用 <strong>${m?.invocationCount ?? 0}</strong></span>
                <span>通过率 <strong>${m && m.invocationCount > 0 ? formatPercent(m.passRate) : '-'}</strong></span>
                <span>均耗 <strong>${m?.averageDurationSeconds ? formatDuration(m.averageDurationSeconds) : '-'}</strong></span>
                <span>Token <strong>${totalTok > 0 ? formatTokensShort(totalTok) : '-'}</strong></span>
              </div>
            </button>
          `;
        }).join('')
      : '<div class="empty-col" style="padding:18px;">未匹配到符合条件的 Brick 积木。</div>';

    let detailHtml = '<div class="empty-col" style="padding:20px;">选择左侧一个 Brick 查看能力声明、契约参数、历史统计与 YAML 源码。</div>';
    if (selectedSummary) {
      const m = selectedDetail?.analytics ?? selectedSummary.analytics;
      const meta = selectedSummary.brick;
      const totalTok = m ? (m.totalInputTokens + m.totalOutputTokens) : 0;
      const inputsEntries = Object.entries(selectedSummary.inputs || {});
      detailHtml = `
        <div class="l4-detail-head">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>${esc(selectedSummary.name || selectedSummary.bareId)}</strong>
              ${layerTagHtml(selectedSummary.layer)}
              ${trustTagHtml(selectedSummary.trustLevel)}
              ${meta?.phase ? `<span class="tag tag-plan">阶段: ${esc(meta.phase)}</span>` : ''}
              ${selectedSummary.hasCommandVerify ? '<span class="tag tag-warn">含 verify(command)</span>' : ''}
            </div>
            <div class="mono text-faint" style="font-size:11px;margin-top:3px;">${esc(selectedSummary.canonicalRef)} · sha:${esc(shortHash(selectedSummary.sourceSha256))}</div>
            ${selectedSummary.description ? `<div class="text-muted" style="font-size:12px;margin-top:4px;">${esc(selectedSummary.description)}</div>` : ''}
          </div>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-xs" id="brickCopyRefBtn">复制引用</button>
            ${callbacks.onOpenWorkflowStudio ? '<button type="button" class="btn btn-primary btn-xs" id="brickOpenStudioBtn">在工作流 Studio 打开</button>' : ''}
          </div>
        </div>

        <div class="l4-kpi-grid">
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">历史调用 / 运行</span>
            <strong class="l4-kpi-val">${m ? `${m.invocationCount} / ${m.runCount}` : '0 / 0'}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">通过率</span>
            <strong class="l4-kpi-val">${m && m.invocationCount > 0 ? formatPercent(m.passRate) : '-'}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">平均耗时</span>
            <strong class="l4-kpi-val">${m?.averageDurationSeconds ? formatDuration(m.averageDurationSeconds) : '-'}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">累计 Token / 费用</span>
            <strong class="l4-kpi-val">${totalTok > 0 ? formatTokensShort(totalTok) : '0'}${m && m.totalEstimatedCostUsd > 0 ? ` · $${m.totalEstimatedCostUsd.toFixed(3)}` : ''}</strong>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><h3>能力声明与契约边界</h3></div>
          <div class="l4-meta-rows">
            <div class="l4-meta-row">
              <span class="l4-meta-k">能力声明 (capabilities)</span>
              <div class="l4-chip-wrap">${(meta?.capabilities || []).length > 0 ? meta.capabilities.map(c => `<span class="tag tag-ok">⚡ ${esc(c)}</span>`).join('') : '<span class="text-faint">无</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">标签 (tags)</span>
              <div class="l4-chip-wrap">${(meta?.tags || []).length > 0 ? meta.tags.map(t => `<span class="tag">#${esc(t)}</span>`).join('') : '<span class="text-faint">无</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">兼容载体 (carriers)</span>
              <div class="l4-chip-wrap">${(meta?.compatibleCarriers || []).length > 0 ? meta.compatibleCarriers.map(c => `<span class="tag tag-wf">${esc(c)}</span>`).join('') : '<span class="text-faint">默认全部</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">出口 (exits)</span>
              <div class="l4-chip-wrap">${(selectedSummary.exits || []).length > 0 ? selectedSummary.exits!.map(e => `<span class="tag mono">${esc(e)}</span>`).join('') : '<span class="text-faint">无</span>'}</div>
            </div>
            ${meta?.workspaceRequirement ? `
              <div class="l4-meta-row">
                <span class="l4-meta-k">工作区要求</span>
                <span class="tag mono">${esc(meta.workspaceRequirement)}</span>
              </div>
            ` : ''}
            ${inputsEntries.length > 0 ? `
              <div class="l4-meta-row">
                <span class="l4-meta-k">输入参数 (inputs)</span>
                <div class="l4-chip-wrap">${inputsEntries.map(([k, spec]) => `<span class="tag mono" title="${esc(spec.description || '')}">${esc(k)}${spec.required ? '*' : ''}</span>`).join('')}</div>
              </div>
            ` : ''}
          </div>
        </div>

        <div class="section">
          <div class="section-head">
            <h3>Brick YAML 定义</h3>
            ${selectedDetail?.yamlContent ? '<button type="button" class="btn btn-xs" id="brickCopyYamlBtn">复制 YAML</button>' : ''}
          </div>
          ${selectedDetail
            ? `<pre class="l4-code-pre mono">${esc(selectedDetail.yamlContent || '')}</pre>`
            : '<div class="text-faint" style="font-size:11.5px;">正在加载 YAML 源码…</div>'}
        </div>
      `;
    }

    let listContainer = bodyEl.querySelector<HTMLElement>('#brickCatalogList');
    let inspectorContainer = bodyEl.querySelector<HTMLElement>('#brickCatalogInspector');
    const existingFilterBar = bodyEl.querySelector<HTMLElement>('#brickCatalogFilterBar');

    if (!existingFilterBar || !listContainer || !inspectorContainer) {
      bodyEl.innerHTML = `
        <div class="l4-filter-bar" id="brickCatalogFilterBar">
          <input type="text" id="brickSearchInput" value="${esc(brickSearch)}" placeholder="搜索 Brick 名称 / 标签 / 能力 / 阶段..." style="flex:1;min-width:180px;" />
          <select id="brickLayerSel" class="inline-select">
            <option value="">全部层级</option>
            <option value="Builtin" ${brickLayerFilter === 'Builtin' ? 'selected' : ''}>Builtin 内置</option>
            <option value="Global" ${brickLayerFilter === 'Global' ? 'selected' : ''}>Global 用户</option>
            <option value="Repo" ${brickLayerFilter === 'Repo' ? 'selected' : ''}>Repo 仓库</option>
          </select>
          <select id="brickPhaseSel" class="inline-select">
            <option value="">全部阶段</option>
            ${phases.map(p => `<option value="${esc(p)}" ${brickPhaseFilter === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}
          </select>
          <label class="checkbox-inline" style="font-size:11.5px;">
            <input type="checkbox" id="brickShadowedCb" ${brickIncludeShadowed ? 'checked' : ''} />
            <span>含被遮蔽</span>
          </label>
          <label class="checkbox-inline" style="font-size:11.5px;">
            <input type="checkbox" id="brickDisabledCb" ${brickIncludeDisabled ? 'checked' : ''} />
            <span>含已禁用</span>
          </label>
        </div>
        <div class="wf-lib-split">
          <div class="wf-lib-sidebar">
            <div class="wf-lib-list" id="brickCatalogList"></div>
          </div>
          <div class="wf-lib-inspector" id="brickCatalogInspector"></div>
        </div>
      `;

      const searchInput = bodyEl.querySelector<HTMLInputElement>('#brickSearchInput');
      if (searchInput) {
        searchInput.oninput = () => {
          brickSearch = searchInput.value;
          renderBricksTab();
        };
      }
      const layerSel = bodyEl.querySelector<HTMLSelectElement>('#brickLayerSel');
      if (layerSel) {
        layerSel.onchange = () => {
          brickLayerFilter = layerSel.value;
          renderBricksTab();
        };
      }
      const phaseSel = bodyEl.querySelector<HTMLSelectElement>('#brickPhaseSel');
      if (phaseSel) {
        phaseSel.onchange = () => {
          brickPhaseFilter = phaseSel.value;
          renderBricksTab();
        };
      }
      const shadowCb = bodyEl.querySelector<HTMLInputElement>('#brickShadowedCb');
      if (shadowCb) {
        shadowCb.onchange = () => {
          brickIncludeShadowed = shadowCb.checked;
          void loadAllData();
        };
      }
      const disabledCb = bodyEl.querySelector<HTMLInputElement>('#brickDisabledCb');
      if (disabledCb) {
        disabledCb.onchange = () => {
          brickIncludeDisabled = disabledCb.checked;
          void loadAllData();
        };
      }

      listContainer = bodyEl.querySelector<HTMLElement>('#brickCatalogList')!;
      inspectorContainer = bodyEl.querySelector<HTMLElement>('#brickCatalogInspector')!;
    } else {
      // 保留搜索框与下拉焦点不重建 DOM，仅同步阶段候选列表
      const phaseSel = bodyEl.querySelector<HTMLSelectElement>('#brickPhaseSel');
      if (phaseSel) {
        const expectedValues = ['', ...phases];
        const currentValues = Array.from(phaseSel.options).map(o => o.value);
        if (expectedValues.length !== currentValues.length || expectedValues.some((v, idx) => v !== currentValues[idx])) {
          phaseSel.innerHTML = `<option value="">全部阶段</option>${phases.map(p => `<option value="${esc(p)}" ${brickPhaseFilter === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}`;
        }
        phaseSel.value = brickPhaseFilter;
      }
    }

    listContainer.innerHTML = listHtml;
    inspectorContainer.innerHTML = detailHtml;

    listContainer.querySelectorAll<HTMLButtonElement>('[data-brick-ref]').forEach(btn => {
      btn.onclick = () => {
        const ref = btn.dataset.brickRef || '';
        if (!ref) return;
        selectedBrickRef = ref;
        renderBricksTab();
        if (!brickDetailCache.has(ref)) {
          const epoch = loadEpoch;
          void ensureBrickDetail(ref).then((loaded) => {
            if (loaded && epoch === loadEpoch && activeTab === 'bricks' && selectedBrickRef === ref) {
              renderBricksTab();
            }
          });
        }
      };
    });

    if (selectedSummary && !selectedDetail) {
      const targetRef = selectedSummary.canonicalRef;
      const epoch = loadEpoch;
      void ensureBrickDetail(targetRef).then((loaded) => {
        if (loaded && epoch === loadEpoch && activeTab === 'bricks' && selectedBrickRef === targetRef) {
          renderBricksTab();
        }
      });
    }

    inspectorContainer.querySelector('#brickCopyRefBtn')?.addEventListener('click', () => {
      if (selectedSummary) copyTextWithToast(selectedSummary.canonicalRef, '已复制 Brick 引用');
    });
    inspectorContainer.querySelector('#brickOpenStudioBtn')?.addEventListener('click', () => {
      if (!selectedSummary) return;
      close();
      callbacks.onOpenWorkflowStudio?.(selectedSummary.canonicalRef);
    });
    inspectorContainer.querySelector('#brickCopyYamlBtn')?.addEventListener('click', () => {
      if (selectedDetail?.yamlContent) copyTextWithToast(selectedDetail.yamlContent, '已复制 Brick YAML');
    });
  };

  const renderDraftsTab = () => {
    const filtered = drafts.filter(d => {
      if (draftKindFilter && d.assetKind !== draftKindFilter) return false;
      if (draftStatusFilter && d.approvalStatus !== draftStatusFilter) return false;
      return true;
    });

    if (selectedDraftId && !filtered.some(d => d.draftId === selectedDraftId)) {
      selectedDraftId = filtered[0]?.draftId ?? null;
    } else if (!selectedDraftId && filtered.length > 0) {
      selectedDraftId = filtered.find(d => d.approvalStatus === 'Pending')?.draftId ?? filtered[0].draftId;
    }

    const selected = filtered.find(d => d.draftId === selectedDraftId) ?? null;

    // 查找是否存在同名受信任 Brick 作为 diff 基线
    const baselineBrick = selected && selected.assetKind === 'Brick'
      ? (bricks.find(b => b.bareId === selected.bareId && !b.shadowedBy) ?? bricks.find(b => b.bareId === selected.bareId) ?? null)
      : null;
    const baselineDetail = baselineBrick ? brickDetailCache.get(baselineBrick.canonicalRef) ?? null : null;
    if (baselineBrick && !baselineDetail) {
      void ensureBrickDetail(baselineBrick.canonicalRef).then(() => {
        if (activeTab === 'drafts' && selectedDraftId === selected?.draftId) {
          renderDraftsTab();
        }
      });
    }

    const listHtml = draftsError
      ? `<div class="banner banner-err">${esc(draftsError)}</div>`
      : filtered.length > 0
        ? filtered.map(d => {
            const isSel = d.draftId === selectedDraftId;
            const isPending = d.approvalStatus === 'Pending';
            return `
              <button type="button" class="wf-lib-item ${isSel ? 'is-selected' : ''}${isPending ? ' is-approval-item' : ''}" data-draft-id="${esc(d.draftId)}">
                <div class="wf-lib-item-top">
                  <strong class="wf-lib-item-name">${esc(d.bareId)}</strong>
                  ${draftStatusTagHtml(d.approvalStatus)}
                </div>
                <div class="wf-lib-item-ref mono">${esc(d.draftId)}</div>
                <div class="wf-lib-item-badges">
                  ${draftKindTagHtml(d.assetKind)}
                  ${d.sourceTaskId ? `<span class="tag">#${d.sourceTaskId}</span>` : ''}
                  <span class="text-faint mono" style="font-size:10px;">sha:${esc(shortHash(d.contentSha256))}</span>
                </div>
              </button>
            `;
          }).join('')
        : '<div class="empty-col" style="padding:18px;">暂无待审或历史草稿资产（Draft Brick / CheckPresetProposal）。</div>';

    let detailHtml = '<div class="empty-col" style="padding:20px;">选择左侧一条草稿资产查看内容 Diff 并进行轻量独立审批。</div>';
    if (selected) {
      const canApproveTrial = selected.approvalStatus === 'Pending';
      const canPromote = selected.approvalStatus === 'Pending' || selected.approvalStatus === 'TrialApproved';
      const canReject = selected.approvalStatus === 'Pending' || selected.approvalStatus === 'TrialApproved';
      const isBrick = selected.assetKind === 'Brick';
      const showDiff = draftPreviewMode === 'diff';

      detailHtml = `
        <div class="l4-detail-head">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>${esc(selected.bareId)}</strong>
              ${draftKindTagHtml(selected.assetKind)}
              ${draftStatusTagHtml(selected.approvalStatus)}
            </div>
            <div class="mono text-faint" style="font-size:11px;margin-top:3px;">
              ${esc(selected.draftId)} · SHA-256: <button type="button" class="btn btn-ghost btn-xs mono" id="draftCopyShaBtn" title="复制完整 SHA-256">${esc(shortHash(selected.contentSha256))}</button>
              · 创建于 ${esc(formatTime(selected.createdAtUtc))}
            </div>
            <div class="action-bar" style="gap:6px;margin-top:4px;font-size:11px;">
              ${selected.sourceTaskId ? `<button type="button" class="btn btn-xs" id="draftOpenTaskBtn">来源工单 #${selected.sourceTaskId}</button>` : ''}
              ${selected.sourceRunId ? `<span class="tag mono">来源运行: ${esc(selected.sourceRunId)}</span>` : ''}
              ${selected.approvedBy ? `<span class="text-faint">审批人: ${esc(selected.approvedBy)} ${selected.approvedAtUtc ? `(${esc(formatTime(selected.approvedAtUtc))})` : ''}</span>` : ''}
            </div>
          </div>
        </div>

        ${selected.approvalStatus === 'Promoted' && selected.promotedTargetRef ? `
          <div class="banner banner-info" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span>✓ 已晋升至受信任库：<code>${esc(selected.promotedTargetRef)}</code></span>
            ${isBrick && callbacks.onOpenWorkflowStudio ? '<button type="button" class="btn btn-xs" id="draftOpenPromotedBtn">在 Studio 打开</button>' : ''}
          </div>
        ` : ''}

        ${(canApproveTrial || canPromote || canReject) ? `
          <div class="l4-approval-strip">
            <div class="l4-approval-strip-info">
              <strong>轻量独立审批</strong>
              <span class="text-faint">校验内容指纹 <code>${esc(shortHash(selected.contentSha256))}</code>，点击即生效（无重型弹窗打断）。</span>
            </div>
            <div class="action-bar" style="gap:6px;flex-wrap:wrap;">
              ${canApproveTrial ? `<button type="button" class="btn btn-sm" id="draftApproveTrialBtn" ${draftActionBusy ? 'disabled' : ''}>✓ 批准试用</button>` : ''}
              ${canPromote ? `
                ${isBrick ? `
                  <select id="draftTargetLayerSel" class="inline-select" title="晋升目标层" ${draftActionBusy ? 'disabled' : ''}>
                    <option value="repo" ${draftTargetLayer === 'repo' ? 'selected' : ''} ${!hasRepoLibrary ? 'disabled' : ''}>晋升至 Repo 层</option>
                    <option value="global" ${draftTargetLayer === 'global' || !hasRepoLibrary ? 'selected' : ''}>晋升至 Global 层</option>
                  </select>
                ` : ''}
                <button type="button" class="btn btn-success btn-sm" id="draftPromoteBtn" ${draftActionBusy ? 'disabled' : ''}>⬆ 晋升至受信任库</button>
              ` : ''}
              ${canReject ? `<button type="button" class="btn btn-danger btn-sm" id="draftRejectBtn" ${draftActionBusy ? 'disabled' : ''}>✕ 拒绝</button>` : ''}
            </div>
          </div>
        ` : ''}

        <div class="section">
          <div class="section-head">
            <h3>草稿内容预览与差异</h3>
            <div class="action-bar" style="gap:4px;">
              <div class="view-switch">
                <button type="button" class="view-btn ${showDiff ? 'active' : ''}" id="draftViewDiffBtn">差异对比</button>
                <button type="button" class="view-btn ${!showDiff ? 'active' : ''}" id="draftViewRawBtn">原文</button>
              </div>
              <button type="button" class="btn btn-xs" id="draftCopyContentBtn">复制内容</button>
            </div>
          </div>
          ${showDiff
            ? renderDiffHtml(baselineDetail?.yamlContent ?? null, selected.contentText)
            : `<pre class="l4-code-pre mono">${esc(selected.contentText)}</pre>`}
        </div>
      `;
    }

    bodyEl.innerHTML = `
      <div class="l4-filter-bar">
        <select id="draftKindSel" class="inline-select">
          <option value="">全部草稿类型</option>
          <option value="Brick" ${draftKindFilter === 'Brick' ? 'selected' : ''}>Draft Brick</option>
          <option value="CheckPresetProposal" ${draftKindFilter === 'CheckPresetProposal' ? 'selected' : ''}>CheckPresetProposal</option>
        </select>
        <select id="draftStatusSel" class="inline-select">
          <option value="">全部状态</option>
          <option value="Pending" ${draftStatusFilter === 'Pending' ? 'selected' : ''}>待审批 (Pending)</option>
          <option value="TrialApproved" ${draftStatusFilter === 'TrialApproved' ? 'selected' : ''}>已准试用 (TrialApproved)</option>
          <option value="Promoted" ${draftStatusFilter === 'Promoted' ? 'selected' : ''}>已晋升 (Promoted)</option>
          <option value="Rejected" ${draftStatusFilter === 'Rejected' ? 'selected' : ''}>已拒绝 (Rejected)</option>
        </select>
        <span class="text-faint" style="font-size:11.5px;margin-left:auto;">共 ${filtered.length} 条草稿</span>
      </div>
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${listHtml}</div>
        </div>
        <div class="wf-lib-inspector">${detailHtml}</div>
      </div>
    `;

    bodyEl.querySelector<HTMLSelectElement>('#draftKindSel')?.addEventListener('change', (ev) => {
      draftKindFilter = (ev.target as HTMLSelectElement).value;
      renderDraftsTab();
    });
    bodyEl.querySelector<HTMLSelectElement>('#draftStatusSel')?.addEventListener('change', (ev) => {
      draftStatusFilter = (ev.target as HTMLSelectElement).value;
      renderDraftsTab();
    });
    bodyEl.querySelectorAll<HTMLButtonElement>('[data-draft-id]').forEach(btn => {
      btn.onclick = () => {
        selectedDraftId = btn.dataset.draftId || null;
        renderDraftsTab();
      };
    });

    if (!selected) return;

    bodyEl.querySelector('#draftCopyShaBtn')?.addEventListener('click', () => {
      copyTextWithToast(selected.contentSha256, '已复制草稿 SHA-256 指纹');
    });
    bodyEl.querySelector('#draftCopyContentBtn')?.addEventListener('click', () => {
      copyTextWithToast(selected.contentText, '已复制草稿内容');
    });
    bodyEl.querySelector('#draftViewDiffBtn')?.addEventListener('click', () => {
      draftPreviewMode = 'diff';
      renderDraftsTab();
    });
    bodyEl.querySelector('#draftViewRawBtn')?.addEventListener('click', () => {
      draftPreviewMode = 'raw';
      renderDraftsTab();
    });
    bodyEl.querySelector('#draftOpenTaskBtn')?.addEventListener('click', () => {
      if (selected.sourceTaskId) {
        close();
        callbacks.onOpenTaskDetail?.(selected.sourceTaskId);
      }
    });
    bodyEl.querySelector('#draftOpenPromotedBtn')?.addEventListener('click', () => {
      if (selected.promotedTargetRef) {
        close();
        callbacks.onOpenWorkflowStudio?.(selected.promotedTargetRef);
      }
    });
    bodyEl.querySelector<HTMLSelectElement>('#draftTargetLayerSel')?.addEventListener('change', (ev) => {
      draftTargetLayer = (ev.target as HTMLSelectElement).value === 'global' ? 'global' : 'repo';
    });

    const runDraftAction = async (label: string, fn: () => Promise<unknown>) => {
      if (draftActionBusy) return;
      draftActionBusy = true;
      renderDraftsTab();
      try {
        await fn();
        invalidateWorkflowCatalogCache();
        brickDetailCache.clear();
        showToast(label);
        await loadAllData();
        await callbacks.onLibraryChanged?.();
      } catch (err) {
        showToast(`操作失败：${(err as Error).message}`, { isError: true });
      } finally {
        draftActionBusy = false;
        if (!modal.classList.contains('hidden')) renderActiveTab();
      }
    };

    bodyEl.querySelector('#draftApproveTrialBtn')?.addEventListener('click', () => {
      void runDraftAction(`已批准试用草稿 ${selected.bareId}`, () =>
        transport.approveDraftForTrial(selected.draftId, { expectedContentSha256: selected.contentSha256 })
      );
    });
    bodyEl.querySelector('#draftPromoteBtn')?.addEventListener('click', () => {
      const targetLayer: 'repo' | 'global' = selected.assetKind === 'Brick'
        ? (hasRepoLibrary ? draftTargetLayer : 'global')
        : 'repo';
      void runDraftAction(`已晋升 ${selected.bareId} 至受信任库`, () =>
        transport.promoteDraft(selected.draftId, {
          expectedContentSha256: selected.contentSha256,
          targetLayer
        })
      );
    });
    bodyEl.querySelector('#draftRejectBtn')?.addEventListener('click', () => {
      void runDraftAction(`已拒绝草稿 ${selected.bareId}`, () =>
        transport.rejectDraft(selected.draftId)
      );
    });
  };

  const renderPromotionsTab = () => {
    if (promotionsError) {
      bodyEl.innerHTML = `<div class="banner banner-err">读取 Splice 沉淀建议失败：${esc(promotionsError)}</div>`;
      return;
    }

    if (candidates.length === 0) {
      bodyEl.innerHTML = `
        <div class="empty-col" style="padding:28px;">
          <div style="font-weight:600;margin-bottom:4px;">暂无 Splice 沉淀建议（SplicePromotionCandidates）</div>
          <div class="text-faint" style="font-size:12px;">
            当某块 Brick 在运行期热插桩（wf splice）中高频出现且插桩后完成率较高时，系统会自动聚合推荐将其沉淀为固化模板或 Recipe（不污染文本经验表）。
          </div>
        </div>
      `;
      return;
    }

    bodyEl.innerHTML = `
      <div class="l4-promo-list">
        ${candidates.map(c => `
          <div class="l4-promo-card">
            <div class="l4-promo-head">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="tag tag-wf mono">⚡ ${esc(c.operation)}</span>
                <strong class="mono">${esc(c.brickRef)}</strong>
                <span class="tag">锚点: <code>${esc(c.anchorStepId)}${c.anchorExit ? `:${esc(c.anchorExit)}` : ''}</code></span>
              </div>
              <div class="action-bar" style="gap:5px;">
                <span class="tag tag-ok">插桩后完成率 ${formatPercent(c.postSpliceCompletionRate)} (${c.postSpliceCompletedRunCount}/${c.distinctRunCount})</span>
                <span class="tag">${c.spliceCount} 次 / ${c.distinctTaskCount} 工单</span>
              </div>
            </div>
            <div class="l4-promo-rec">${esc(c.recommendation)}</div>
            ${c.workflowIds.length > 0 ? `
              <div class="l4-chip-wrap" style="margin-top:6px;">
                <span class="text-faint" style="font-size:11px;">关联模板：</span>
                ${c.workflowIds.map(wfId => `<button type="button" class="btn btn-xs mono" data-promo-wf="${esc(wfId)}">${esc(wfId)}</button>`).join('')}
              </div>
            ` : ''}
            ${c.sampleReasons.length > 0 ? `
              <div class="l4-promo-reasons">
                <span class="text-faint" style="font-size:11px;">典型插桩原因：</span>
                ${c.sampleReasons.map(r => `<span class="tag">${esc(r)}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    `;

    bodyEl.querySelectorAll<HTMLButtonElement>('[data-promo-wf]').forEach(btn => {
      btn.onclick = () => {
        const wfId = btn.dataset.promoWf;
        if (wfId) {
          close();
          callbacks.onOpenWorkflowStudio?.(wfId);
        }
      };
    });
  };

  const renderActiveTab = () => {
    updateTabUi();
    if (activeTab === 'bricks') renderBricksTab();
    else if (activeTab === 'drafts') renderDraftsTab();
    else renderPromotionsTab();
  };

  const loadAllData = async () => {
    const epoch = ++loadEpoch;
    const [bricksRes, draftsRes, analyticsRes] = await Promise.allSettled([
      transport.listBricks({
        includeShadowed: brickIncludeShadowed,
        includeDisabled: brickIncludeDisabled
      }),
      transport.listDrafts({ limit: 100 }),
      transport.getWorkflowAnalytics({ carrier: 'all', limit: 100 })
    ]);

    if (epoch !== loadEpoch) return;

    if (bricksRes.status === 'fulfilled') {
      bricks = Array.isArray(bricksRes.value?.bricks) ? bricksRes.value.bricks : [];
      hasRepoLibrary = Boolean(bricksRes.value?.hasRepoLibrary);
      if (!hasRepoLibrary) draftTargetLayer = 'global';
    }
    if (draftsRes.status === 'fulfilled') {
      drafts = Array.isArray(draftsRes.value?.drafts) ? draftsRes.value.drafts : [];
      draftsError = null;
    } else {
      drafts = [];
      const msg = (draftsRes.reason as Error)?.message || String(draftsRes.reason || '');
      draftsError = msg.includes('仓库') ? '请先选择或关联一个仓库以管理仓外草稿审批。' : msg;
    }
    if (analyticsRes.status === 'fulfilled') {
      candidates = Array.isArray(analyticsRes.value?.splicePromotionCandidates)
        ? analyticsRes.value.splicePromotionCandidates
        : [];
      promotionsError = null;
    } else {
      candidates = [];
      promotionsError = (analyticsRes.reason as Error)?.message || String(analyticsRes.reason || '');
    }

    renderActiveTab();
  };

  const close = () => {
    closeModal('brickDraftModal');
  };

  registerModal({ id: 'brickDraftModal', onClose: close });
  closeBtn.onclick = close;
  refreshBtn.onclick = () => {
    brickDetailCache.clear();
    void loadAllData();
  };
  tabBricksBtn.onclick = () => {
    activeTab = 'bricks';
    renderActiveTab();
  };
  tabDraftsBtn.onclick = () => {
    activeTab = 'drafts';
    renderActiveTab();
  };
  tabPromotionsBtn.onclick = () => {
    activeTab = 'promotions';
    renderActiveTab();
  };

  return {
    async open(initialTab?: BrickDraftTab) {
      if (initialTab) activeTab = initialTab;
      openModal('brickDraftModal');
      bodyEl.innerHTML = '<div class="empty-col" style="padding:24px;">正在加载 Brick 目录、待审草稿与沉淀建议…</div>';
      try {
        await loadAllData();
      } catch (err) {
        showToast(`打开 Brick 与草稿面板失败：${(err as Error).message}`);
      }
    },
    async refreshBadge() {
      const epoch = ++badgeEpoch;
      try {
        const res = await transport.listDrafts({ status: 'Pending', limit: 50 });
        if (epoch !== badgeEpoch) return;
        const pendingCount = Array.isArray(res?.drafts) ? res.drafts.length : 0;
        callbacks.onPendingCountChanged?.(pendingCount);
      } catch {
        if (epoch !== badgeEpoch) return;
        callbacks.onPendingCountChanged?.(0);
      }
    },
    async refreshIfOpen() {
      if (!modal.classList.contains('hidden')) {
        // 避免在用户审批提交或正在输入搜索词期间被后台 SSE 强行重建视图
        if (draftActionBusy) return;
        const activeEl = document.activeElement as HTMLElement | null;
        if (activeEl && activeEl.id === 'brickSearchInput') {
          await this.refreshBadge();
          return;
        }
        await loadAllData();
      } else {
        await this.refreshBadge();
      }
    },
    resetCaches() {
      loadEpoch++;
      badgeEpoch++;
      bricks = [];
      drafts = [];
      candidates = [];
      brickDetailCache.clear();
      selectedBrickRef = null;
      selectedDraftId = null;
      draftsError = null;
      promotionsError = null;
    },
    close
  };
}
