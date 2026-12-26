import {
  createWorkflowDagCanvas,
  type WorkflowDagCanvasController
} from '../../components/workflowDagCanvas';
import {
  createWorkflowPropertyInspector,
  type WorkflowInspectorController
} from '../../components/workflowPropertyInspector';
import type { BoardTransport } from '../../transport';
import { copyTextWithToast, esc, showToast } from '../../utils';
import { buildDagFromDefinition, buildDagFromPreview } from '../../utils/dagLayout';
import { getTopModalId } from '../../utils/modalManager';
import {
  clearWorkflowClipboard,
  getWorkflowClipboard,
  subscribeWorkflowClipboard
} from '../../utils/workflowClipboard';
import { invalidateWorkflowCatalogCache } from '../../utils/workflowUi';
import type {
  GraphViewMode,
  StudioPane,
  WorkflowStudioCallbacks,
  WorkflowStudioDomAdapter,
  WorkflowStudioStore
} from './studioStore';

function layerBadgeHtml(layer: string): string {
  if (layer === 'Repo') return '<span class="tag tag-branch">Repo</span>';
  if (layer === 'Global') return '<span class="tag tag-plan">Global</span>';
  return '<span class="tag">Builtin</span>';
}

export interface WorkflowStudioDomController extends WorkflowStudioDomAdapter {
  mount(hostEl: HTMLElement): void;
  unmount(): void;
}

export function createWorkflowStudioDom(
  store: WorkflowStudioStore,
  transport: BoardTransport,
  callbacks: WorkflowStudioCallbacks = {}
): WorkflowStudioDomController {
  const { state } = store;

  let mountedHost: HTMLElement | null = null;
  let canvasCtrl: WorkflowDagCanvasController | null = null;
  let inspectorCtrl: WorkflowInspectorController | null = null;
  let unsubscribeClipboard: (() => void) | null = null;
  let keydownHandler: ((ev: KeyboardEvent) => void) | null = null;

  const isMounted = () => Boolean(mountedHost && mountedHost.querySelector('.wf-studio'));

  const renderSidebarList = () => {
    if (!mountedHost) return;
    const listEl = mountedHost.querySelector<HTMLElement>('#wfStudioList');
    if (!listEl) return;
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = state.workflows.filter(w => {
      if (!state.includeShadowed && w.shadowedBy) return false;
      if (state.layerFilter && w.layer !== state.layerFilter) return false;
      if (state.kindFilter && w.kind !== state.kindFilter) return false;
      if (!q) return true;
      return `${w.canonicalRef} ${w.bareId} ${w.name} ${w.description}`.toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';
      return;
    }

    listEl.innerHTML = filtered.map(w => {
      const active = state.selectedRef === w.canonicalRef && !state.isNewDraft;
      return `
        <button type="button" class="wf-lib-item ${active ? 'is-selected' : ''}" data-studio-ref="${esc(w.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${esc(w.name || w.bareId)}</strong>
            ${layerBadgeHtml(w.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${esc(w.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${w.kind === 'Subflow' ? '子流程' : '主流程'}</span>
            ${w.isReadOnly ? '<span class="tag">只读</span>' : ''}
            ${w.hasCommandVerify ? '<span class="tag tag-warn">command</span>' : ''}
            ${w.shadowedBy ? `<span class="tag tag-warn">被 ${esc(w.shadowedBy)} 遮蔽</span>` : ''}
          </div>
        </button>
      `;
    }).join('');

    listEl.querySelectorAll<HTMLButtonElement>('[data-studio-ref]').forEach(btn => {
      btn.onclick = () => {
        const ref = btn.dataset.studioRef;
        if (ref) void store.loadWorkflowByRef(ref);
      };
    });
  };

  const renderClipboardTray = () => {
    if (!mountedHost) return;
    const trayEl = mountedHost.querySelector<HTMLElement>('#wfClipboardTray');
    if (!trayEl) return;
    const clip = getWorkflowClipboard();
    if (!clip) {
      trayEl.classList.add('hidden');
      trayEl.innerHTML = '';
      return;
    }
    const canAnchor = state.selectedStepIds.length === 1;
    trayEl.classList.remove('hidden');
    trayEl.innerHTML = `
      <span class="wf-clip-info">📋 已复制 <strong>${clip.steps.length}</strong> 个节点 <span class="text-muted mono">(${esc(clip.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${canAnchor ? `<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${esc(state.selectedStepIds[0])} 后粘贴">接在选中后</button>` : ''}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `;
    trayEl.querySelector('#wfClipPasteBtn')?.addEventListener('click', () => { void store.handleSmartPaste(false); });
    trayEl.querySelector('#wfClipPasteAfterBtn')?.addEventListener('click', () => { void store.handleSmartPaste(true); });
    trayEl.querySelector('#wfClipClearBtn')?.addEventListener('click', () => { clearWorkflowClipboard(); });
  };

  const renderDiskConflictBanner = () => {
    if (!mountedHost) return;
    const el = mountedHost.querySelector<HTMLElement>('#wfDiskConflictBanner');
    if (!el) return;
    if (!state.diskConflictSha) {
      el.classList.add('hidden');
      el.innerHTML = '';
      return;
    }
    el.classList.remove('hidden');
    el.innerHTML = `
      <span>⚠ 磁盘版本已更新${state.isDirty ? '（当前草稿有未保存修改）' : ''} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${state.isDirty ? '<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>' : ''}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `;
    el.querySelector('#wfReloadDiskBtn')?.addEventListener('click', () => {
      if (state.selectedRef) void store.loadWorkflowByRef(state.selectedRef, true);
    });
    el.querySelector('#wfForceOverwriteBtn')?.addEventListener('click', () => {
      void store.handleSaveWorkflow(true);
    });
    el.querySelector('#wfIgnoreDiskBtn')?.addEventListener('click', () => {
      state.diskConflictIgnoredSha = state.diskConflictSha;
      state.diskConflictSha = null;
      renderDiskConflictBanner();
    });
  };

  const updateDiagnosticsUi = () => {
    if (!mountedHost) return;
    const bar = mountedHost.querySelector<HTMLElement>('#wfStudioDiagBar');
    if (!bar) return;
    if (state.diagnostics.length === 0) {
      bar.classList.add('hidden');
      bar.innerHTML = '';
      return;
    }
    const errCount = state.diagnostics.filter(d => !d.isWarning).length;
    bar.classList.remove('hidden');
    bar.innerHTML = `
      <div class="wf-diag-chips">
        ${state.diagnostics.slice(0, 6).map(d => `
          <button type="button" class="wf-diag-chip ${d.isWarning ? 'is-warn' : 'is-err'}" data-diag-step="${esc(d.stepId || '')}" title="${esc(d.message)}">
            ${d.isWarning ? '⚠' : '✕'} [${esc(d.code)}] ${d.stepId ? `${esc(d.stepId)}: ` : ''}${esc(d.message)}
          </button>
        `).join('')}
        ${state.diagnostics.length > 6 ? `<span class="text-muted" style="font-size:11px;">+${state.diagnostics.length - 6} 条诊断</span>` : ''}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${errCount > 0 ? `${errCount} 错误` : '仅警告'}</span>
    `;
    bar.querySelectorAll<HTMLButtonElement>('[data-diag-step]').forEach(btn => {
      btn.onclick = () => {
        const sid = btn.dataset.diagStep?.split('/')[0];
        if (!sid || !state.draftDef) return;
        if (state.draftDef.steps.some(s => s.id === sid)) {
          state.selectedStepIds = [sid];
          state.activePane = 'canvas';
          renderAllPanes(false);
          canvasCtrl?.centerOnNodes([sid]);
        }
      };
    });
  };

  const renderToolbarState = () => {
    if (!mountedHost) return;
    const titleEl = mountedHost.querySelector<HTMLElement>('#wfStudioTitle');
    const metaEl = mountedHost.querySelector<HTMLElement>('#wfStudioMeta');
    if (titleEl) {
      titleEl.innerHTML = `
        <span>${esc(state.draftDef?.name || state.draftDef?.id || '未选择工作流')}</span>
        ${state.isDirty ? '<span class="wf-dirty-dot" title="有未保存改动">●</span>' : ''}
        ${layerBadgeHtml(state.loadedLayer)}
        ${state.loadedReadOnly ? '<span class="tag">只读</span>' : ''}
      `;
    }
    if (metaEl) {
      metaEl.textContent = state.selectedRef || (state.draftDef ? `${state.draftScope}:${state.draftDef.id} (草稿)` : '');
    }

    const undoBtn = mountedHost.querySelector<HTMLButtonElement>('#wfUndoBtn');
    const redoBtn = mountedHost.querySelector<HTMLButtonElement>('#wfRedoBtn');
    if (undoBtn) undoBtn.disabled = state.loadedReadOnly || state.undoStack.length === 0;
    if (redoBtn) redoBtn.disabled = state.loadedReadOnly || state.redoStack.length === 0;

    const saveBtn = mountedHost.querySelector<HTMLButtonElement>('#wfSaveBtn');
    const forkBtn = mountedHost.querySelector<HTMLButtonElement>('#wfForkBtn');
    const delBtn = mountedHost.querySelector<HTMLButtonElement>('#wfDeleteBtn');
    const runBtn = mountedHost.querySelector<HTMLButtonElement>('#wfRunLocalBtn');
    const scopeSel = mountedHost.querySelector<HTMLSelectElement>('#wfSaveScopeSel');
    if (saveBtn) {
      saveBtn.classList.toggle('hidden', state.loadedReadOnly);
      saveBtn.disabled = state.hasCommandVerify && transport.mode === 'mcp';
    }
    if (forkBtn) forkBtn.classList.toggle('hidden', !state.loadedReadOnly);
    if (delBtn) delBtn.classList.toggle('hidden', state.loadedReadOnly || state.isNewDraft || !state.selectedRef);
    if (runBtn) {
      const canRun = Boolean(
        state.selectedRef
        && !state.isDirty
        && state.sessionLocalCompatible
        && (state.draftDef?.kind || 'workflow').toLowerCase() !== 'subflow'
      );
      runBtn.classList.toggle('hidden', !canRun);
    }
    if (scopeSel) {
      scopeSel.classList.toggle('hidden', state.loadedReadOnly);
      const repoOpt = scopeSel.querySelector<HTMLOptionElement>('option[value="repo"]');
      if (repoOpt) repoOpt.disabled = !state.hasRepoLibrary;
      scopeSel.value = state.draftScope;
    }

    // 授信 verify(command) 提示
    const trustBar = mountedHost.querySelector<HTMLElement>('#wfTrustBar');
    if (trustBar) {
      trustBar.classList.toggle('hidden', !state.hasCommandVerify || state.loadedReadOnly);
      const cb = trustBar.querySelector<HTMLInputElement>('#wfStudioTrustCommandVerify');
      const hint = trustBar.querySelector<HTMLElement>('#wfStudioTrustHint');
      if (cb) {
        cb.disabled = transport.mode === 'mcp';
        cb.checked = state.trustCommandVerify;
      }
      if (hint) {
        hint.textContent = transport.mode === 'mcp'
          ? 'MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。'
          : '勾选后将记录人工授信审计日志并允许保存。';
      }
    }

    // 视图切换按钮高亮
    mountedHost.querySelectorAll<HTMLButtonElement>('[data-studio-pane]').forEach(b => {
      b.classList.toggle('active', b.dataset.studioPane === state.activePane);
    });
    mountedHost.querySelectorAll<HTMLButtonElement>('[data-graph-mode]').forEach(b => {
      b.classList.toggle('active', b.dataset.graphMode === state.graphViewMode);
    });
    const dirBtn = mountedHost.querySelector<HTMLButtonElement>('#wfDirToggleBtn');
    if (dirBtn) dirBtn.textContent = state.direction === 'TD' ? '方向: 纵向' : '方向: 横向';
    const toolBtn = mountedHost.querySelector<HTMLButtonElement>('#wfToolToggleBtn');
    if (toolBtn) toolBtn.textContent = state.interactionTool === 'pan' ? '抓手' : '框选';

    renderClipboardTray();
  };

  const updateYamlAndMetaUi = () => {
    if (!mountedHost) return;
    const yamlTa = mountedHost.querySelector<HTMLTextAreaElement>('#wfStudioYamlEditor');
    if (yamlTa) {
      yamlTa.readOnly = state.loadedReadOnly;
      if (document.activeElement !== yamlTa) {
        yamlTa.value = state.draftYaml;
      }
    }
    const mermaidEl = mountedHost.querySelector<HTMLElement>('#wfStudioMermaidPre');
    if (mermaidEl) {
      mermaidEl.textContent = state.preview?.mermaid || '（当前工作流尚未编译出 Mermaid 源码）';
    }
    updateDiagnosticsUi();
    renderToolbarState();
  };

  const syncResponsiveOverlays = () => {
    if (!mountedHost) return;
    const root = mountedHost.querySelector<HTMLElement>('.wf-studio');
    if (!root) return;
    root.classList.toggle('is-lib-open', state.libraryDrawerOpen);
    root.classList.toggle('is-sheet-open', state.narrowSheetOpen);
  };

  const renderInspectorOnly = () => {
    if (!inspectorCtrl || !state.draftDef) return;
    const subflows = state.workflows.filter(w => w.kind === 'Subflow');
    inspectorCtrl.render({
      transport,
      boardState: state.boardState,
      def: state.draftDef,
      selectedStepIds: state.selectedStepIds,
      readOnly: state.loadedReadOnly,
      skills: state.skills,
      schema: state.schema,
      subflows,
      danglingByStep: state.danglingByStep,
      onMutate: (mutator, label) => { void store.mutateDefinition(mutator, label); },
      onSelectSteps: (ids) => {
        state.selectedStepIds = ids;
        renderCanvasAndInspector();
      },
      onResolveDangling: (stepId, info, targetId) => store.handleResolveDangling(stepId, info, targetId),
      onDismissDangling: (stepId, idx) => store.handleDismissDangling(stepId, idx),
      onCopySelection: () => store.handleCopySelection(),
      onDeleteSelection: () => { void store.handleDeleteSelection(); },
      onSaveAsSubflow: () => { void store.handleSaveAsSubflow(); },
      onForkWorkflow: () => { void store.forkCurrentToCustom(); },
      onOpenUserTierConfig: callbacks.onOpenUserTierConfig,
      onCloseSheet: () => {
        state.narrowSheetOpen = false;
        syncResponsiveOverlays();
      }
    });
  };

  const renderCanvasOnly = (fitIfFirst = false) => {
    if (!mountedHost) return;
    if (canvasCtrl && (state.draftDef || state.preview)) {
      const input = state.graphViewMode === 'flattened' && state.preview
        ? buildDagFromPreview(state.preview, state.draftDef, state.diagnostics)
        : state.draftDef
          ? buildDagFromDefinition(state.draftDef, state.diagnostics, state.danglingByStep)
          : buildDagFromPreview(state.preview!, null, state.diagnostics);
      canvasCtrl.render(input, {
        direction: state.direction,
        readOnly: state.loadedReadOnly || state.graphViewMode === 'flattened',
        selectedStepIds: state.selectedStepIds,
        selectedEdgeId: state.selectedEdge?.id || null,
        fitIfFirst
      });
    }
    renderClipboardTray();
  };

  const renderCanvasAndInspector = (fitIfFirst = false) => {
    if (!mountedHost) return;
    renderCanvasOnly(fitIfFirst);
    renderInspectorOnly();
  };

  const renderAllPanes = (fitIfFirst = false) => {
    if (!mountedHost) return;
    mountedHost.querySelector<HTMLElement>('#wfPaneCanvas')?.classList.toggle('hidden', state.activePane !== 'canvas');
    mountedHost.querySelector<HTMLElement>('#wfPaneYaml')?.classList.toggle('hidden', state.activePane !== 'yaml');
    mountedHost.querySelector<HTMLElement>('#wfPaneMermaid')?.classList.toggle('hidden', state.activePane !== 'mermaid');
    renderSidebarList();
    renderToolbarState();
    renderDiskConflictBanner();
    updateYamlAndMetaUi();
    renderCanvasAndInspector(fitIfFirst);
    syncResponsiveOverlays();
  };

  const buildShellHtml = (): string => `
    <div class="wf-studio" data-wf-studio="true">
      <aside class="wf-studio-sidebar">
        <div class="wf-studio-side-head">
          <strong>工作流库</strong>
          <div class="action-bar" style="gap:4px;">
            <button type="button" id="wfNewFlowBtn" class="btn btn-primary btn-xs">+ 新建</button>
            <button type="button" id="wfNewSubflowBtn" class="btn btn-xs" title="新建可复用子流程">+ 子流程</button>
            <button type="button" id="wfRefreshLibBtn" class="btn btn-ghost btn-xs" title="刷新目录">↻</button>
            <button type="button" id="wfCloseLibDrawerBtn" class="btn btn-ghost btn-xs wf-only-tablet" title="关闭抽屉">✕</button>
          </div>
        </div>
        <div class="wf-lib-filters">
          <input id="wfStudioSearch" type="text" value="${esc(state.searchQuery)}" placeholder="搜索 ID / 名称 / 描述..." />
          <div class="wf-insp-row">
            <select id="wfStudioLayerFilter">
              <option value="">全部层级</option>
              <option value="Repo" ${state.layerFilter === 'Repo' ? 'selected' : ''}>仓库 (Repo)</option>
              <option value="Global" ${state.layerFilter === 'Global' ? 'selected' : ''}>全局 (Global)</option>
              <option value="Builtin" ${state.layerFilter === 'Builtin' ? 'selected' : ''}>内置 (Builtin)</option>
            </select>
            <select id="wfStudioKindFilter">
              <option value="">全部类型</option>
              <option value="Workflow" ${state.kindFilter === 'Workflow' ? 'selected' : ''}>主流程</option>
              <option value="Subflow" ${state.kindFilter === 'Subflow' ? 'selected' : ''}>子流程</option>
            </select>
          </div>
          <label class="checkbox-inline" style="font-size:11px;">
            <input id="wfStudioIncludeShadowed" type="checkbox" ${state.includeShadowed ? 'checked' : ''} />
            <span>显示被遮蔽模板</span>
          </label>
        </div>
        <div id="wfStudioList" class="wf-lib-list wf-studio-list"></div>
      </aside>
      <div class="wf-studio-lib-backdrop" id="wfLibBackdrop"></div>

      <section class="wf-studio-main">
        <header class="wf-studio-toolbar">
          <div class="wf-toolbar-row">
            <div class="wf-toolbar-left">
              <button type="button" id="wfToggleLibBtn" class="btn btn-xs wf-only-tablet" title="展开工作流列表">☰ 流程库</button>
              <div class="wf-title-block">
                <div id="wfStudioTitle" class="wf-studio-title">加载中…</div>
                <div id="wfStudioMeta" class="wf-studio-meta mono"></div>
              </div>
            </div>
            <div class="wf-toolbar-actions">
              <select id="wfSaveScopeSel" class="wf-scope-sel" title="保存目标库">
                <option value="global">全局库</option>
                <option value="repo">仓库库</option>
              </select>
              <button type="button" id="wfForkBtn" class="btn btn-primary btn-xs hidden">派生副本</button>
              <button type="button" id="wfSaveBtn" class="btn btn-primary btn-xs">保存</button>
              <button type="button" id="wfRunLocalBtn" class="btn btn-xs hidden" title="启动轻量 session_local 运行">▶ 试运行</button>
              <button type="button" id="wfDeleteBtn" class="btn btn-danger btn-xs hidden">删除</button>
              <button type="button" id="wfToggleSheetBtn" class="btn btn-xs wf-only-narrow">属性</button>
            </div>
          </div>

          <div class="wf-toolbar-row wf-toolbar-sub">
            <div class="wf-toolbar-group">
              <div class="view-switch">
                <button type="button" class="view-btn active" data-studio-pane="canvas">画布</button>
                <button type="button" class="view-btn" data-studio-pane="yaml">YAML</button>
                <button type="button" class="view-btn" data-studio-pane="mermaid">Mermaid</button>
              </div>
              <div class="view-switch" title="作者视图可编辑子流程单卡；展平视图展示编译后的子流程虚线框">
                <button type="button" class="view-btn active" data-graph-mode="author">作者</button>
                <button type="button" class="view-btn" data-graph-mode="flattened">展平</button>
              </div>
              <button type="button" id="wfDirToggleBtn" class="btn btn-xs">方向: 纵向</button>
              <button type="button" id="wfToolToggleBtn" class="btn btn-xs" title="切换画布拖动抓手与框选多选工具">抓手</button>
              <button type="button" id="wfFitBtn" class="btn btn-xs" title="适配视图 (0)">适配</button>
              <button type="button" id="wfZoomInBtn" class="btn btn-xs">+</button>
              <button type="button" id="wfZoomOutBtn" class="btn btn-xs">−</button>
            </div>
            <div class="wf-toolbar-group">
              <select id="wfAddStepSel" class="wf-add-step-sel" title="向画布新增步骤节点">
                <option value="">+ 添加节点…</option>
                <option value="agent">🤖 Agent 步骤</option>
                <option value="parallel">⑂ Parallel 并行只读扇出</option>
                <option value="approval">🛡 Approval 审批</option>
                <option value="verify">✓ Verify 验证</option>
                <option value="decision">❖ Decision 决策</option>
                <option value="publish">↗ Publish 阶段推分支</option>
                <option value="deliver">🚀 Deliver 终态交付</option>
                <option value="subflow">⧉ Subflow 子流程</option>
              </select>
              <button type="button" id="wfUndoBtn" class="btn btn-xs" title="撤销 (Ctrl+Z)">↶</button>
              <button type="button" id="wfRedoBtn" class="btn btn-xs" title="重做 (Ctrl+Shift+Z)">↷</button>
            </div>
          </div>

          <div id="wfClipboardTray" class="wf-clipboard-tray hidden"></div>
          <div id="wfDiskConflictBanner" class="banner banner-warn wf-disk-banner hidden"></div>
          <div id="wfTrustBar" class="banner banner-warn wf-trust-bar hidden">
            <label class="checkbox-inline" style="font-size:11.5px;color:var(--text);">
              <input id="wfStudioTrustCommandVerify" type="checkbox" />
              <span><strong>人工授信 verify(command)</strong></span>
            </label>
            <span id="wfStudioTrustHint" class="text-muted" style="font-size:11px;"></span>
          </div>
          <div id="wfStudioDiagBar" class="wf-diag-bar hidden"></div>
        </header>

        <div class="wf-studio-stage-wrap">
          <div id="wfPaneCanvas" class="wf-pane-fill"></div>
          <div id="wfPaneYaml" class="wf-pane-fill wf-yaml-pane hidden">
            <div class="wf-yaml-head">
              <span class="text-muted" style="font-size:11.5px;">规范 YAML 源码（支持保留手工 # 注释并直接保存）</span>
              <div class="action-bar" style="gap:5px;">
                <button type="button" id="wfYamlValidateBtn" class="btn btn-xs">校验并同步画布</button>
                <button type="button" id="wfYamlCopyBtn" class="btn btn-xs">复制 YAML</button>
              </div>
            </div>
            <textarea id="wfStudioYamlEditor" class="wf-studio-yaml-ta mono" spellcheck="false" placeholder="在此编写或编辑工作流 YAML..."></textarea>
          </div>
          <div id="wfPaneMermaid" class="wf-pane-fill wf-yaml-pane hidden">
            <div class="wf-yaml-head">
              <span class="text-muted" style="font-size:11.5px;">编译器生成的 Mermaid 流程图源码</span>
              <button type="button" id="wfCopyMermaidBtn" class="btn btn-xs">复制 Mermaid</button>
            </div>
            <pre id="wfStudioMermaidPre" class="wf-studio-mermaid-pre mono"></pre>
          </div>
        </div>
      </section>

      <aside class="wf-studio-inspector" id="wfStudioInspector"></aside>
    </div>
  `;

  const bindShellEvents = (host: HTMLElement) => {
    const canvasHost = host.querySelector<HTMLElement>('#wfPaneCanvas')!;
    const inspectorHost = host.querySelector<HTMLElement>('#wfStudioInspector')!;

    canvasCtrl = createWorkflowDagCanvas(canvasHost, {
      mode: 'studio',
      direction: state.direction,
      readOnly: state.loadedReadOnly,
      initialViewport: state.savedViewport,
      onSelectionChange: (ids, edge) => {
        state.selectedStepIds = ids;
        state.selectedEdge = edge;
        if (ids.length > 0 && host.clientWidth < 720) {
          state.narrowSheetOpen = true;
          syncResponsiveOverlays();
        }
        renderInspectorOnly();
        renderClipboardTray();
      },
      onConnectPort: (fromId, portKind, toId) => {
        store.handleConnectPort(fromId, portKind, toId);
      },
      onDeleteEdge: (edge) => {
        state.selectedEdge = edge;
        void store.handleDeleteSelection();
      },
      onNodeDoubleClick: (stepId) => {
        state.selectedStepIds = [stepId];
        state.narrowSheetOpen = true;
        syncResponsiveOverlays();
        renderInspectorOnly();
      },
      onViewportChange: (vp) => {
        state.savedViewport = vp;
      }
    });
    canvasCtrl.setInteractionTool(state.interactionTool);

    inspectorCtrl = createWorkflowPropertyInspector(inspectorHost);

    // 侧边栏筛选与按钮
    const searchEl = host.querySelector<HTMLInputElement>('#wfStudioSearch')!;
    searchEl.oninput = () => { state.searchQuery = searchEl.value; renderSidebarList(); };
    const layerSel = host.querySelector<HTMLSelectElement>('#wfStudioLayerFilter')!;
    layerSel.onchange = () => { state.layerFilter = layerSel.value; renderSidebarList(); };
    const kindSel = host.querySelector<HTMLSelectElement>('#wfStudioKindFilter')!;
    kindSel.onchange = () => { state.kindFilter = kindSel.value; renderSidebarList(); };
    const shadowCb = host.querySelector<HTMLInputElement>('#wfStudioIncludeShadowed')!;
    shadowCb.onchange = () => { state.includeShadowed = shadowCb.checked; renderSidebarList(); };

    host.querySelector('#wfNewFlowBtn')?.addEventListener('click', () => { void store.startNewWorkflow('workflow'); });
    host.querySelector('#wfNewSubflowBtn')?.addEventListener('click', () => { void store.startNewWorkflow('subflow'); });
    host.querySelector('#wfRefreshLibBtn')?.addEventListener('click', () => {
      invalidateWorkflowCatalogCache();
      void store.loadCatalog();
    });

    // 响应式抽屉与窄屏 Sheet
    host.querySelector('#wfToggleLibBtn')?.addEventListener('click', () => {
      state.libraryDrawerOpen = !state.libraryDrawerOpen;
      syncResponsiveOverlays();
    });
    host.querySelector('#wfCloseLibDrawerBtn')?.addEventListener('click', () => {
      state.libraryDrawerOpen = false;
      syncResponsiveOverlays();
    });
    host.querySelector('#wfLibBackdrop')?.addEventListener('click', () => {
      state.libraryDrawerOpen = false;
      syncResponsiveOverlays();
    });
    host.querySelector('#wfToggleSheetBtn')?.addEventListener('click', () => {
      state.narrowSheetOpen = !state.narrowSheetOpen;
      syncResponsiveOverlays();
    });

    // 顶栏操作
    host.querySelector('#wfSaveBtn')?.addEventListener('click', () => { void store.handleSaveWorkflow(false); });
    host.querySelector('#wfForkBtn')?.addEventListener('click', () => { void store.forkCurrentToCustom(); });
    host.querySelector('#wfDeleteBtn')?.addEventListener('click', () => { void store.handleDeleteWorkflow(); });
    host.querySelector('#wfRunLocalBtn')?.addEventListener('click', () => {
      if (state.selectedRef) callbacks.onStartSessionLocal?.(state.selectedRef);
    });
    host.querySelector<HTMLSelectElement>('#wfSaveScopeSel')?.addEventListener('change', (ev) => {
      const val = (ev.target as HTMLSelectElement).value as 'global' | 'repo';
      state.draftScope = val === 'repo' && state.hasRepoLibrary ? 'repo' : 'global';
    });
    host.querySelector<HTMLInputElement>('#wfStudioTrustCommandVerify')?.addEventListener('change', (ev) => {
      state.trustCommandVerify = (ev.target as HTMLInputElement).checked;
    });

    // 画布工具栏
    host.querySelectorAll<HTMLButtonElement>('[data-studio-pane]').forEach(btn => {
      btn.onclick = () => {
        const next = btn.dataset.studioPane as StudioPane;
        if (next === state.activePane) return;
        const leavingYaml = state.activePane === 'yaml';
        state.activePane = next;
        renderAllPanes(false);
        if (leavingYaml && state.isDirty) {
          void store.syncFromYaml();
        }
      };
    });
    host.querySelectorAll<HTMLButtonElement>('[data-graph-mode]').forEach(btn => {
      btn.onclick = () => {
        const next = btn.dataset.graphMode as GraphViewMode;
        if (next === state.graphViewMode) return;
        state.graphViewMode = next;
        if (next === 'flattened' && !state.preview && state.draftDef) {
          void store.syncFromDefinition(true);
        } else {
          renderToolbarState();
          renderCanvasAndInspector(false);
        }
      };
    });
    host.querySelector('#wfDirToggleBtn')?.addEventListener('click', () => {
      state.direction = state.direction === 'TD' ? 'LR' : 'TD';
      renderToolbarState();
      renderCanvasAndInspector(false);
      window.requestAnimationFrame(() => canvasCtrl?.fitToView());
    });
    host.querySelector('#wfToolToggleBtn')?.addEventListener('click', () => {
      state.interactionTool = state.interactionTool === 'pan' ? 'select' : 'pan';
      canvasCtrl?.setInteractionTool(state.interactionTool);
      renderToolbarState();
    });
    host.querySelector('#wfFitBtn')?.addEventListener('click', () => canvasCtrl?.fitToView());
    host.querySelector('#wfZoomInBtn')?.addEventListener('click', () => canvasCtrl?.zoomBy(1.18));
    host.querySelector('#wfZoomOutBtn')?.addEventListener('click', () => canvasCtrl?.zoomBy(1 / 1.18));
    host.querySelector('#wfUndoBtn')?.addEventListener('click', () => store.applyUndoRedo('undo'));
    host.querySelector('#wfRedoBtn')?.addEventListener('click', () => store.applyUndoRedo('redo'));

    const addSel = host.querySelector<HTMLSelectElement>('#wfAddStepSel')!;
    addSel.onchange = () => {
      const k = addSel.value;
      addSel.value = '';
      if (k) void store.handleAddStep(k);
    };

    // YAML & Mermaid
    const yamlTa = host.querySelector<HTMLTextAreaElement>('#wfStudioYamlEditor')!;
    yamlTa.oninput = () => {
      store.cancelPendingSync();
      state.draftYaml = yamlTa.value;
      if (!state.loadedReadOnly) {
        state.isDirty = true;
        state.yamlDirtyFromDef = false;
        renderToolbarState();
      }
    };
    host.querySelector('#wfYamlValidateBtn')?.addEventListener('click', () => {
      void store.syncFromYaml().then(ok => {
        showToast(ok ? 'YAML 校验通过，已同步画布' : 'YAML 存在校验错误，请查看诊断条');
      });
    });
    host.querySelector('#wfYamlCopyBtn')?.addEventListener('click', () => {
      copyTextWithToast(state.draftYaml, '已复制工作流 YAML');
    });
    host.querySelector('#wfCopyMermaidBtn')?.addEventListener('click', () => {
      if (state.preview?.mermaid) copyTextWithToast(state.preview.mermaid, '已复制 Mermaid 源码');
    });

    unsubscribeClipboard = subscribeWorkflowClipboard(() => {
      if (isMounted()) renderClipboardTray();
    });

    // 完整快捷键（输入框/弹窗聚焦时自动禁用）
    keydownHandler = (ev: KeyboardEvent) => {
      if (!isMounted()) return;
      if (getTopModalId() !== null) return;
      const target = ev.target as HTMLElement | null;
      const tag = target?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(target?.isContentEditable);
      if (isTyping) {
        if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 's') {
          ev.preventDefault();
          void store.handleSaveWorkflow(false);
        }
        return;
      }

      const mod = ev.ctrlKey || ev.metaKey;
      const key = ev.key.toLowerCase();
      if (mod && key === 'z' && !ev.shiftKey) {
        ev.preventDefault();
        store.applyUndoRedo('undo');
      } else if ((mod && key === 'z' && ev.shiftKey) || (mod && key === 'y')) {
        ev.preventDefault();
        store.applyUndoRedo('redo');
      } else if (mod && key === 'c' && state.selectedStepIds.length > 0) {
        ev.preventDefault();
        store.handleCopySelection();
      } else if (mod && key === 'v' && getWorkflowClipboard()) {
        ev.preventDefault();
        void store.handleSmartPaste(false);
      } else if (mod && key === 's') {
        ev.preventDefault();
        void store.handleSaveWorkflow(false);
      } else if (mod && key === 'a' && state.activePane === 'canvas' && state.draftDef) {
        ev.preventDefault();
        state.selectedStepIds = (state.draftDef.steps || []).map(s => s.id);
        renderCanvasAndInspector(false);
      } else if (
        (ev.key === 'Delete' || ev.key === 'Backspace')
        && state.activePane === 'canvas'
        && !state.loadedReadOnly
        && (state.selectedStepIds.length > 0 || state.selectedEdge)
      ) {
        ev.preventDefault();
        void store.handleDeleteSelection();
      } else if (!mod && ev.key === '0' && state.activePane === 'canvas') {
        ev.preventDefault();
        canvasCtrl?.fitToView();
      } else if (ev.key === 'Escape') {
        if (state.narrowSheetOpen) {
          state.narrowSheetOpen = false;
          syncResponsiveOverlays();
        } else if (state.libraryDrawerOpen) {
          state.libraryDrawerOpen = false;
          syncResponsiveOverlays();
        } else if (state.selectedStepIds.length > 0 || state.selectedEdge) {
          state.selectedStepIds = [];
          state.selectedEdge = null;
          renderCanvasAndInspector(false);
        }
      }
    };
    window.addEventListener('keydown', keydownHandler);
  };

  const unmount = () => {
    store.cancelPendingSync();
    if (canvasCtrl) {
      state.savedViewport = canvasCtrl.getViewport();
      canvasCtrl.destroy();
      canvasCtrl = null;
    }
    if (inspectorCtrl) {
      inspectorCtrl.destroy();
      inspectorCtrl = null;
    }
    if (unsubscribeClipboard) {
      unsubscribeClipboard();
      unsubscribeClipboard = null;
    }
    if (keydownHandler) {
      window.removeEventListener('keydown', keydownHandler);
      keydownHandler = null;
    }
    mountedHost = null;
  };

  return {
    mount(hostEl) {
      unmount();
      mountedHost = hostEl;
      hostEl.className = 'wf-studio-host';
      hostEl.innerHTML = buildShellHtml();
      bindShellEvents(hostEl);
    },
    unmount,
    isMounted,
    renderSidebarList,
    renderClipboardTray,
    renderDiskConflictBanner,
    updateDiagnosticsUi,
    renderToolbarState,
    updateYamlAndMetaUi,
    renderInspectorOnly,
    renderCanvasOnly,
    renderCanvasAndInspector,
    renderAllPanes,
    centerOnNodes(ids) {
      canvasCtrl?.centerOnNodes(ids);
    },
    async flushFocusedInspectorInput() {
      const inspectorEl = mountedHost?.querySelector<HTMLElement>('#wfStudioInspector');
      const activeEl = document.activeElement as HTMLElement | null;
      if (inspectorEl && activeEl && inspectorEl.contains(activeEl)) {
        activeEl.blur();
        await Promise.resolve();
      }
    },
    isInspectorFocused() {
      const inspectorEl = mountedHost?.querySelector<HTMLElement>('#wfStudioInspector');
      return Boolean(inspectorEl && document.activeElement && inspectorEl.contains(document.activeElement));
    },
    setCatalogError(message) {
      const listEl = mountedHost?.querySelector<HTMLElement>('#wfStudioList');
      if (listEl) listEl.innerHTML = `<div class="banner banner-err">${esc(message)}</div>`;
    }
  };
}
