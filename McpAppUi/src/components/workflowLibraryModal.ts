import type { BoardTransport } from '../transport';
import type {
  WorkflowDiagnosticItem,
  WorkflowGraphPreview,
  WorkflowItemPayload,
  WorkflowLibrarySummary,
  WorkflowListPayload,
  WorkflowValidatePayload
} from '../types';
import { confirmAction, copyTextWithToast, esc, showToast } from '../utils';
import { closeModal, openModal, registerModal } from '../utils/modalManager';
import { invalidateWorkflowCatalogCache } from '../utils/workflowUi';

export interface WorkflowLibraryModalController {
  open(initialRef?: string): Promise<void>;
  refreshIfOpen(): Promise<void>;
  close(): void;
}

type InspectorTab = 'graph' | 'mermaid' | 'yaml';

const STARTER_WORKFLOW_YAML = `schemaVersion: 1
id: custom-flow
name: 自定义工作流
description: 自定义多步骤工作流模板
kind: workflow
entry: implement
maxTotalSteps: 40
steps:
  - id: implement
    title: 实现需求
    kind: agent
    workspace: isolated
    session: fresh
    prompt: 请完成需求开发并提交改动。
    next: verify_tests
  - id: verify_tests
    title: 运行托管测试
    kind: verify
    mode: test_queue
    onPass: deliver_done
    onFail: fix_tests
  - id: fix_tests
    title: 修复测试失败
    kind: agent
    session: reuse
    prompt: 请修复测试失败并重新提交。
    maxIterations: 3
    onMaxIterations: $escalate
    next: verify_tests
  - id: deliver_done
    title: 交付合入
    kind: deliver
    mode: auto
`;

function formatLayerBadge(layer: string): { cls: string; text: string } {
  switch (layer) {
    case 'Repo':
      return { cls: 'tag-wf', text: '仓库' };
    case 'Global':
      return { cls: 'tag-hash', text: '全局' };
    case 'Builtin':
      return { cls: 'tag-plan', text: '内置' };
    default:
      return { cls: '', text: layer };
  }
}

function renderDiagnosticsHtml(
  diagnostics: WorkflowDiagnosticItem[],
  sessionLocalDiagnostics: WorkflowDiagnosticItem[]
): string {
  const blocks: string[] = [];
  if (diagnostics.length > 0) {
    blocks.push(`
      <div class="wf-lib-diag-list">
        ${diagnostics.map(d => `
          <div class="banner ${d.isWarning ? 'banner-warn' : 'banner-err'}" style="margin:0;padding:6px 8px;font-size:11.5px;">
            <strong>[${esc(d.code)}]</strong>${d.stepId ? ` <code>${esc(d.stepId)}</code>` : ''} ${esc(d.message)}
          </div>
        `).join('')}
      </div>
    `);
  }
  if (sessionLocalDiagnostics.length > 0) {
    blocks.push(`
      <div class="wf-lib-diag-list" style="margin-top:6px;">
        <div class="text-faint" style="font-size:11px;">session_local 兼容性提示：</div>
        ${sessionLocalDiagnostics.map(d => `
          <div class="banner banner-warn" style="margin:0;padding:5px 8px;font-size:11px;">
            <strong>[${esc(d.code)}]</strong> ${esc(d.message)}
          </div>
        `).join('')}
      </div>
    `);
  }
  return blocks.join('');
}

function renderFlattenedGraphHtml(preview: WorkflowGraphPreview | null | undefined): string {
  if (!preview) {
    return '<div class="empty-col" style="padding:18px;">暂无展平步骤图（请先修复 YAML 校验错误后点击“校验与预览”）。</div>';
  }

  const edgesByFrom = new Map<string, NonNullable<WorkflowGraphPreview['edges']>>();
  for (const edge of preview.edges || []) {
    const list = edgesByFrom.get(edge.fromStepId) || [];
    list.push(edge);
    edgesByFrom.set(edge.fromStepId, list);
  }

  const domainsHtml = (preview.subflowDomains || []).length > 0
    ? `
      <div class="wf-lib-meta-box">
        <div class="wf-lib-meta-title">子流程展平域 (${preview.subflowDomains!.length})</div>
        <div class="wf-lib-chip-row">
          ${preview.subflowDomains!.map(d => {
            const stepIds = Array.isArray(d.stepIds) ? d.stepIds : [];
            return `
              <span class="tag tag-wf" title="入口: ${esc(d.entryStepId)} · 步骤数: ${stepIds.length}">
                ${esc(d.domainId)} ← ${esc(d.subflowRef)} (${stepIds.length}步)
              </span>
            `;
          }).join('')}
        </div>
      </div>
    `
    : '';

  const loopsHtml = (preview.loopBoundaries || []).length > 0
    ? `
      <div class="wf-lib-meta-box">
        <div class="wf-lib-meta-title">有界循环边界 (${preview.loopBoundaries.length})</div>
        <div class="wf-lib-chip-row">
          ${preview.loopBoundaries.map(lb => `
            <span class="tag tag-warn" title="环内节点: ${esc((lb.cycleStepIds || []).join(', '))}">
              🔁 ${esc(lb.stepId)} · 上限 ${lb.maxIterations} 次${lb.onMaxIterations ? ` → ${esc(lb.onMaxIterations)}` : ''}
            </span>
          `).join('')}
        </div>
      </div>
    `
    : '';

  const nodesHtml = (preview.nodes || []).map((node, idx) => {
    const outgoing = edgesByFrom.get(node.id) || [];
    const caps: string[] = [];
    if (node.isEntry || node.id === preview.entryStepId) caps.push('<span class="tag tag-hash">入口</span>');
    if (node.isTerminal) caps.push('<span class="tag tag-plan">终结</span>');
    if (node.subflowDomainId) caps.push(`<span class="tag tag-wf" title="所属子流程域">${esc(node.subflowDomainId)}</span>`);
    if (node.workspace && node.workspace !== 'Inherit') caps.push(`<span class="tag">ws:${esc(node.workspace)}</span>`);
    if (node.session && node.session !== 'Reuse') caps.push(`<span class="tag">sess:${esc(node.session)}</span>`);
    if (node.verifyMode) caps.push(`<span class="tag ${node.verifyMode === 'Command' ? 'tag-err' : 'tag-plan'}">verify:${esc(node.verifyMode)}</span>`);
    if (node.deliverMode) caps.push(`<span class="tag tag-hash">deliver:${esc(node.deliverMode)}</span>`);
    if (node.maxIterations) caps.push(`<span class="tag tag-warn">max:${node.maxIterations}</span>`);

    const edgesHtml = outgoing.length > 0
      ? outgoing.map(e => {
          const edgeLabel = [
            e.kind,
            e.branchName ? `[${e.branchName}]` : '',
            e.decisionRole ? `(${e.decisionRole})` : ''
          ].filter(Boolean).join(' ');
          return `
            <span class="wf-lib-edge-pill ${e.isLoopEdge ? 'is-loop' : ''}${e.isTerminalTarget ? ' is-term' : ''}">
              ${e.isLoopEdge ? '↺ ' : '→ '}
              <span class="text-muted">${esc(edgeLabel)}</span>
              <strong>${esc(e.toStepId)}</strong>
            </span>
          `;
        }).join('')
      : '<span class="text-faint" style="font-size:11px;">（无出边 / 终态）</span>';

    return `
      <div class="wf-lib-node-card">
        <div class="wf-lib-node-head">
          <span class="task-key task-key-sm">#${idx + 1}</span>
          <strong class="mono">${esc(node.id)}</strong>
          ${node.label && node.label !== node.id ? `<span class="text-muted">(${esc(node.label)})</span>` : ''}
          <span class="tag">${esc(node.kind)}</span>
          ${caps.join('')}
        </div>
        <div class="wf-lib-node-edges">${edgesHtml}</div>
      </div>
    `;
  }).join('');

  return `
    <div class="wf-lib-graph-summary">
      <span class="tag tag-wf">入口: ${esc(preview.entryStepId)}</span>
      <span class="tag">节点: ${preview.nodeCount ?? (preview.nodes || []).length}</span>
      <span class="tag">连边: ${preview.edgeCount ?? (preview.edges || []).length}</span>
      <span class="tag">全局步数熔断: ${preview.maxTotalSteps}</span>
      ${preview.hasCommandVerify ? '<span class="tag tag-err">⚠ 含 verify(command)</span>' : ''}
    </div>
    ${domainsHtml}
    ${loopsHtml}
    <div class="wf-lib-node-list">${nodesHtml}</div>
  `;
}

export function createWorkflowLibraryModal(
  transport: BoardTransport,
  callbacks: {
    onLibraryChanged?: () => Promise<void>;
    onStartSessionLocal?: (workflowId: string) => void;
  } = {}
): WorkflowLibraryModalController {
  const modal = document.getElementById('workflowLibraryModal')!;
  const listEl = document.getElementById('wfLibList')!;
  const rootHintEl = document.getElementById('wfLibRootHint')!;
  const layerFilterEl = document.getElementById('wfLibLayerFilter') as HTMLSelectElement;
  const kindFilterEl = document.getElementById('wfLibKindFilter') as HTMLSelectElement;
  const searchEl = document.getElementById('wfLibSearch') as HTMLInputElement;
  const includeShadowedEl = document.getElementById('wfLibIncludeShadowed') as HTMLInputElement;
  const refreshBtn = document.getElementById('wfLibRefreshBtn') as HTMLButtonElement;
  const newBtn = document.getElementById('wfLibNewBtn') as HTMLButtonElement;
  const closeBtn = document.getElementById('closeWorkflowLibraryBtn') as HTMLButtonElement;

  const detailTitleEl = document.getElementById('wfLibDetailTitle')!;
  const detailMetaEl = document.getElementById('wfLibDetailMeta')!;
  const detailActionsEl = document.getElementById('wfLibDetailActions')!;
  const detailDiagEl = document.getElementById('wfLibDetailDiag')!;
  const graphPaneEl = document.getElementById('wfLibPaneGraph')!;
  const mermaidPaneEl = document.getElementById('wfLibPaneMermaid')!;
  const yamlPaneEl = document.getElementById('wfLibPaneYaml')!;
  const mermaidCodeEl = document.getElementById('wfLibMermaidCode')!;
  const copyMermaidBtn = document.getElementById('wfLibCopyMermaidBtn') as HTMLButtonElement;

  const yamlTextarea = document.getElementById('wfLibYamlEditor') as HTMLTextAreaElement;
  const saveBareIdInput = document.getElementById('wfLibSaveId') as HTMLInputElement;
  const saveScopeSelect = document.getElementById('wfLibSaveScope') as HTMLSelectElement;
  const trustWrapEl = document.getElementById('wfLibTrustWrap')!;
  const trustCheckbox = document.getElementById('wfLibTrustCommandVerify') as HTMLInputElement;
  const trustHintEl = document.getElementById('wfLibTrustHint')!;
  const validateBtn = document.getElementById('wfLibValidateBtn') as HTMLButtonElement;
  const saveBtn = document.getElementById('wfLibSaveBtn') as HTMLButtonElement;

  let listPayload: WorkflowListPayload | null = null;
  let selectedRef: string | null = null;
  let selectedItem: WorkflowItemPayload | null = null;
  let selectedSummary: WorkflowLibrarySummary | null = null;
  let validationState: WorkflowValidatePayload | null = null;
  let activeTab: InspectorTab = 'graph';
  let isNewDraft = false;
  let loading = false;
  let saving = false;

  const normalizeEditableWorkflowId = (raw: string): string => raw.trim().replace(/^(global|repo):/i, '');

  const syncTabs = () => {
    modal.querySelectorAll<HTMLButtonElement>('[data-wflib-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.wflibTab === activeTab);
    });
    graphPaneEl.classList.toggle('hidden', activeTab !== 'graph');
    mermaidPaneEl.classList.toggle('hidden', activeTab !== 'mermaid');
    yamlPaneEl.classList.toggle('hidden', activeTab !== 'yaml');
  };

  modal.querySelectorAll<HTMLButtonElement>('[data-wflib-tab]').forEach(btn => {
    btn.onclick = () => {
      activeTab = (btn.dataset.wflibTab as InspectorTab) || 'graph';
      syncTabs();
    };
  });

  const syncTrustAndScopeUi = () => {
    const hasRepo = Boolean(listPayload?.hasRepoLibrary);
    const repoOpt = saveScopeSelect.querySelector<HTMLOptionElement>('option[value="repo"]');
    if (repoOpt) {
      repoOpt.disabled = !hasRepo;
      repoOpt.textContent = hasRepo ? '仓库库 (repo:.agentboard/workflows)' : '仓库库 (当前无活跃仓库)';
    }
    if (!hasRepo && saveScopeSelect.value === 'repo') {
      saveScopeSelect.value = 'global';
    }

    const hasCmd = Boolean(validationState?.hasCommandVerify ?? selectedItem?.hasCommandVerify);
    const isMcp = transport.mode === 'mcp';
    trustWrapEl.classList.toggle('hidden', !hasCmd);
    if (hasCmd) {
      trustCheckbox.disabled = isMcp;
      if (isMcp) {
        trustCheckbox.checked = false;
        trustHintEl.textContent = '当前处于 MCP App 通道：按安全策略 MCP 严禁保存含 verify(mode: command) 的流程，请在浏览器 Web 看板中人工授信保存。';
      } else {
        trustHintEl.textContent = '检测到 verify(mode: command)：执行静态命令需人工显式授信；仅在确认命令无注入且工作区可信时勾选保存。';
      }
    } else {
      trustCheckbox.checked = false;
    }

    const blockedByMcpCmd = hasCmd && isMcp;
    saveBtn.disabled = saving || blockedByMcpCmd;
    saveBtn.title = blockedByMcpCmd
      ? 'MCP 通道禁止保存含 verify(mode: command) 的工作流，请前往浏览器 Web 看板人工授信保存'
      : '';
  };

  const renderList = () => {
    if (!listPayload) {
      listEl.innerHTML = '<div class="empty-col" style="padding:14px;">正在加载流程库…</div>';
      return;
    }

    const roots: string[] = [];
    if (listPayload.globalWorkflowsRoot) roots.push(`全局: ${listPayload.globalWorkflowsRoot}`);
    if (listPayload.repoWorkflowsRoot) roots.push(`仓库: ${listPayload.repoWorkflowsRoot}`);
    rootHintEl.textContent = roots.join(' · ') || '三层流程库（repo > global > builtin）';

    const query = searchEl.value.trim().toLowerCase();
    const layerVal = layerFilterEl.value;
    const kindVal = kindFilterEl.value;
    const filtered = (listPayload.workflows || []).filter(w => {
      if (layerVal && String(w.layer || '').toLowerCase() !== layerVal.toLowerCase()) return false;
      if (kindVal && String(w.kind || '').toLowerCase() !== kindVal.toLowerCase()) return false;
      if (!query) return true;
      return String(w.canonicalRef || '').toLowerCase().includes(query)
        || String(w.bareId || '').toLowerCase().includes(query)
        || String(w.name || '').toLowerCase().includes(query)
        || String(w.description || '').toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="empty-col" style="padding:14px;">没有匹配的工作流模板。</div>';
      return;
    }

    listEl.innerHTML = filtered.map(w => {
      const lb = formatLayerBadge(w.layer);
      const isSelected = !isNewDraft && selectedRef === w.canonicalRef;
      return `
        <button type="button" class="wf-lib-item ${isSelected ? 'is-selected' : ''}" data-wf-ref="${esc(w.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${esc(w.name || w.bareId)}</strong>
            <span class="tag ${lb.cls}">${esc(lb.text)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${esc(w.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${w.kind === 'Subflow' ? '子流程' : '主流程'}</span>
            ${w.isReadOnly ? '<span class="tag">只读</span>' : ''}
            ${w.hasCommandVerify ? '<span class="tag tag-err">command验证</span>' : ''}
            ${w.shadowedBy ? `<span class="tag tag-warn">被 ${esc(w.shadowedBy)} 遮蔽</span>` : ''}
          </div>
          ${w.description ? `<div class="wf-lib-item-desc">${esc(w.description)}</div>` : ''}
        </button>
      `;
    }).join('');

    listEl.querySelectorAll<HTMLButtonElement>('[data-wf-ref]').forEach(btn => {
      btn.onclick = () => {
        const ref = btn.dataset.wfRef;
        if (ref) void selectWorkflow(ref);
      };
    });
  };

  const renderInspector = () => {
    syncTabs();
    syncTrustAndScopeUi();

    if (!isNewDraft && !selectedItem) {
      detailTitleEl.textContent = '请选择左侧工作流模板';
      detailMetaEl.textContent = '支持查看展平步骤图、Mermaid 源码、YAML 定义，以及复制/编辑/删除流程。';
      detailActionsEl.innerHTML = '';
      detailDiagEl.innerHTML = '';
      graphPaneEl.innerHTML = '<div class="empty-col" style="padding:20px;">未选中工作流</div>';
      mermaidCodeEl.textContent = '';
      return;
    }

    const preview = validationState?.preview ?? null;
    if (isNewDraft) {
      detailTitleEl.textContent = '新建自定义工作流';
      detailMetaEl.textContent = '编辑右侧 YAML，点击“校验与预览”检查 DAG 与验证规则，再保存到全局或当前仓库。';
    } else if (selectedItem) {
      detailTitleEl.textContent = `${selectedSummary?.name || selectedItem.bareId} (${selectedItem.canonicalRef})`;
      const metaParts = [
        `层级: ${selectedItem.layer}`,
        selectedItem.isReadOnly ? '只读内置' : '可编辑',
        selectedItem.sourceSha256 ? `SHA: ${selectedItem.sourceSha256.slice(0, 10)}` : '',
        selectedItem.filePath || ''
      ].filter(Boolean);
      detailMetaEl.textContent = metaParts.join(' · ');
    }

    const actionButtons: string[] = [];
    if (!isNewDraft && selectedItem) {
      actionButtons.push('<button type="button" class="btn btn-sm" id="wfLibCopyGlobalBtn">复制到全局</button>');
      if (listPayload?.hasRepoLibrary) {
        actionButtons.push('<button type="button" class="btn btn-sm" id="wfLibCopyRepoBtn">复制到仓库</button>');
      }
      if (
        selectedSummary?.kind !== 'Subflow'
        && validationState?.valid !== false
        && validationState?.sessionLocalCompatible !== false
        && !selectedItem.hasCommandVerify
        && callbacks.onStartSessionLocal
      ) {
        actionButtons.push('<button type="button" class="btn btn-primary btn-sm" id="wfLibStartLocalBtn">▶ 轻量运行 (session_local)</button>');
      }
      if (!selectedItem.isReadOnly && selectedItem.layer !== 'Builtin') {
        actionButtons.push('<button type="button" class="btn btn-danger btn-sm" id="wfLibDeleteBtn">删除流程</button>');
      }
    }
    detailActionsEl.innerHTML = actionButtons.join('');

    const diags = validationState?.diagnostics || selectedItem?.diagnostics || [];
    const localDiags = validationState?.sessionLocalDiagnostics || [];
    detailDiagEl.innerHTML = renderDiagnosticsHtml(diags, localDiags);
    graphPaneEl.innerHTML = renderFlattenedGraphHtml(preview);
    mermaidCodeEl.textContent = preview?.mermaid || '// 当前工作流暂无 Mermaid 图源码';

    const copyToScope = (targetScope: 'global' | 'repo') => {
      if (!selectedItem) return;
      saveScopeSelect.value = targetScope;
      saveBareIdInput.value = selectedItem.layer === 'Builtin'
        ? `${selectedItem.bareId}-custom`
        : selectedItem.bareId;
      activeTab = 'yaml';
      syncTabs();
      syncTrustAndScopeUi();
      showToast(`已切换至 YAML 编辑区，目标：${targetScope}:${saveBareIdInput.value}（可修改 ID 后点击“保存到流程库”）`);
    };

    const copyGlobalBtn = document.getElementById('wfLibCopyGlobalBtn');
    if (copyGlobalBtn) copyGlobalBtn.onclick = () => copyToScope('global');
    const copyRepoBtn = document.getElementById('wfLibCopyRepoBtn');
    if (copyRepoBtn) copyRepoBtn.onclick = () => copyToScope('repo');
    const startLocalBtn = document.getElementById('wfLibStartLocalBtn');
    if (startLocalBtn && selectedItem) {
      startLocalBtn.onclick = () => {
        close();
        callbacks.onStartSessionLocal?.(selectedItem!.canonicalRef);
      };
    }
    const delBtn = document.getElementById('wfLibDeleteBtn');
    if (delBtn && selectedItem) {
      delBtn.onclick = () => { void deleteSelectedWorkflow(); };
    }
  };

  const validateCurrentYaml = async (useRefOnly = false) => {
    const yamlContent = yamlTextarea.value;
    const bareId = normalizeEditableWorkflowId(saveBareIdInput.value) || selectedItem?.bareId || 'inline';
    const scope = (saveScopeSelect.value === 'repo' && listPayload?.hasRepoLibrary ? 'repo' : 'global') as 'global' | 'repo';
    try {
      const payload = useRefOnly && selectedItem && !isNewDraft
        ? { workflowId: selectedItem.canonicalRef }
        : { workflowId: bareId, yamlContent, scope };
      const res = await transport.validateWorkflow(payload);
      validationState = res;
      if (!res.preview) {
        try {
          const pg = await transport.previewWorkflowGraph(payload);
          if (pg.graph) {
            validationState = { ...res, preview: pg.graph };
          }
        } catch {
          // ignore secondary preview failure
        }
      }
      renderInspector();
    } catch (err) {
      showToast(`校验失败：${(err as Error).message}`);
    }
  };

  const selectWorkflow = async (ref: string) => {
    try {
      isNewDraft = false;
      selectedRef = ref;
      selectedSummary = (listPayload?.workflows || []).find(w => w.canonicalRef === ref) || null;
      renderList();
      graphPaneEl.innerHTML = '<div class="empty-col" style="padding:18px;">正在加载工作流定义与展平步骤图…</div>';
      const item = await transport.getWorkflow(ref);
      selectedItem = item;
      yamlTextarea.value = item.yamlContent || '';
      saveBareIdInput.value = item.layer === 'Builtin' ? `${item.bareId}-custom` : item.bareId;
      saveScopeSelect.value = item.layer === 'Repo' && listPayload?.hasRepoLibrary ? 'repo' : 'global';
      trustCheckbox.checked = false;
      await validateCurrentYaml(true);
    } catch (err) {
      selectedItem = null;
      validationState = null;
      showToast(`读取工作流失败：${(err as Error).message}`);
      try {
        renderInspector();
      } catch {
        // ignore secondary inspector render failure
      }
    }
  };

  const loadLibrary = async (preferredRef?: string) => {
    if (loading) return;
    loading = true;
    try {
      const raw = await transport.listWorkflows({
        includeShadowed: includeShadowedEl.checked
      });
      const workflows = Array.isArray(raw?.workflows) ? raw.workflows : [];
      listPayload = { ...raw, workflows };
      renderList();
      const targetRef = preferredRef
        || (selectedRef && workflows.some(w => w.canonicalRef === selectedRef) ? selectedRef : null)
        || workflows[0]?.canonicalRef
        || null;
      if (targetRef && !isNewDraft) {
        await selectWorkflow(targetRef);
      } else {
        renderInspector();
      }
    } catch (err) {
      listEl.innerHTML = `<div class="banner banner-err">${esc((err as Error).message)}</div>`;
    } finally {
      loading = false;
    }
  };

  const saveCurrentWorkflow = async () => {
    const bareId = normalizeEditableWorkflowId(saveBareIdInput.value);
    if (!bareId) {
      showToast('请输入合法的工作流 ID（小写字母/数字/连字符/下划线/斜杠）');
      return;
    }
    const scope = saveScopeSelect.value === 'repo' && listPayload?.hasRepoLibrary ? 'repo' : 'global';
    const yamlContent = yamlTextarea.value;
    if (!yamlContent.trim()) {
      showToast('YAML 内容不能为空');
      return;
    }
    const trustCommandVerify = transport.mode === 'web' && trustCheckbox.checked;
    saving = true;
    saveBtn.disabled = true;
    saveBtn.textContent = '保存中…';
    try {
      const res = await transport.saveWorkflow({
        workflowId: bareId,
        yamlContent,
        scope,
        trustCommandVerify
      });
      invalidateWorkflowCatalogCache();
      isNewDraft = false;
      showToast(`已保存工作流：${res.canonicalRef}`);
      await loadLibrary(res.canonicalRef);
      await callbacks.onLibraryChanged?.();
    } catch (err) {
      showToast(`保存失败：${(err as Error).message}`);
    } finally {
      saving = false;
      saveBtn.textContent = '保存到流程库';
      syncTrustAndScopeUi();
    }
  };

  const deleteSelectedWorkflow = async () => {
    if (!selectedItem || selectedItem.isReadOnly || selectedItem.layer === 'Builtin') {
      showToast('内置只读工作流不可删除');
      return;
    }
    const targetLayer = selectedItem.layer === 'Repo' ? 'repo' : 'global';
    const ok = await confirmAction(
      `确定删除自定义工作流 ${selectedItem.canonicalRef} 吗？（将从磁盘移除对应 YAML 文件，不影响已在运行的工作流快照）`,
      '删除工作流',
      '确认删除',
      true
    );
    if (!ok) return;

    try {
      await transport.deleteWorkflow(selectedItem.canonicalRef, targetLayer);
      invalidateWorkflowCatalogCache();
      selectedRef = null;
      selectedItem = null;
      selectedSummary = null;
      validationState = null;
      showToast('工作流已删除');
      await loadLibrary();
      await callbacks.onLibraryChanged?.();
    } catch (err) {
      showToast(`删除失败：${(err as Error).message}`);
    }
  };

  const close = () => {
    closeModal('workflowLibraryModal');
  };

  registerModal({ id: 'workflowLibraryModal', onClose: close });
  closeBtn.onclick = close;
  refreshBtn.onclick = () => { void loadLibrary(); };
  layerFilterEl.onchange = renderList;
  kindFilterEl.onchange = renderList;
  searchEl.oninput = renderList;
  includeShadowedEl.onchange = () => { void loadLibrary(); };
  saveScopeSelect.onchange = syncTrustAndScopeUi;

  newBtn.onclick = () => {
    isNewDraft = true;
    selectedRef = null;
    selectedItem = null;
    selectedSummary = null;
    validationState = null;
    yamlTextarea.value = STARTER_WORKFLOW_YAML;
    saveBareIdInput.value = 'custom-flow';
    saveScopeSelect.value = listPayload?.hasRepoLibrary ? 'repo' : 'global';
    trustCheckbox.checked = false;
    activeTab = 'yaml';
    renderList();
    renderInspector();
    void validateCurrentYaml(false);
  };

  validateBtn.onclick = () => { void validateCurrentYaml(false); };
  saveBtn.onclick = () => { void saveCurrentWorkflow(); };
  copyMermaidBtn.onclick = () => {
    const code = mermaidCodeEl.textContent || '';
    if (code.trim()) {
      copyTextWithToast(code, '已复制 Mermaid 流程图源码');
    }
  };

  return {
    async open(initialRef?: string) {
      activeTab = 'graph';
      syncTabs();
      openModal('workflowLibraryModal');
      try {
        await loadLibrary(initialRef);
      } catch (err) {
        showToast(`打开工作流库失败：${(err as Error).message}`);
      }
    },
    async refreshIfOpen() {
      if (!modal.classList.contains('hidden')) {
        try {
          await loadLibrary();
        } catch {
          // ignore transient refresh failure
        }
      }
    },
    close
  };
}
