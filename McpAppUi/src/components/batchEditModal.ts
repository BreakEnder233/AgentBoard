import type { BoardTransport } from '../transport';
import type { BatchUpdateTasksPayload, BoardPayload, ModelTierKey, TaskItem, WorkflowInputSpec, WorkflowLibrarySummary } from '../types';
import { STATUS_LABELS, buildFlatTagTree, esc, resolveDefaultAdapterName, showToast } from '../utils';
import { closeModal, openModal, registerModal } from '../utils/modalManager';
import {
  collectWorkflowInputValues,
  loadWorkflowCatalog,
  loadWorkflowInputs,
  normalizeWorkflowInputsForSubmit,
  renderDynamicWorkflowInputsHtml,
  renderWorkflowOptionsHtml
} from '../utils/workflowUi';
import {
  mountModelSelector,
  renderTierShortcutBar,
  type ModelSelectorController
} from './modelSelector';

type BatchModelMode = 'keep' | 'default' | 'tier' | 'custom';
type BatchTagMode = '' | 'add' | 'remove' | 'replace';

const BATCH_MODE_LABELS: Record<string, string> = {
  AutoImplement: '自动开发',
  PlanOnly: '仅制定方案',
  Workflow: '工作流编排',
  Manual: '人工参与'
};

export interface BatchEditModalController {
  open(boardState: BoardPayload, tasks: TaskItem[]): void;
  refresh(boardState: BoardPayload): void;
  close(): void;
}

export function createBatchEditModal(
  transport: BoardTransport,
  onSaved: (clearSelection: boolean) => Promise<void>,
  onOpenUserConfig?: () => void
): BatchEditModalController {
  const modal = document.getElementById('batchEditModal')!;
  const titleEl = document.getElementById('batchEditModalTitle')!;
  const subtitleEl = document.getElementById('batchEditModalSub')!;
  const noticeEl = document.getElementById('batchEditNotice')!;
  const form = document.getElementById('batchEditForm') as HTMLFormElement;

  const inPriority = document.getElementById('bePriority') as HTMLInputElement;
  const inPriorityHint = document.getElementById('bePriorityHint')!;
  const inMode = document.getElementById('beMode') as HTMLSelectElement;
  const beWorkflowWrap = document.getElementById('beWorkflowWrap')!;
  const inWorkflowId = document.getElementById('beWorkflowId') as HTMLSelectElement;
  const inWorkflowMeta = document.getElementById('beWorkflowMeta')!;
  const inClearWorkflow = document.getElementById('beClearWorkflow') as HTMLInputElement;
  const inWorkflowInputsHost = document.getElementById('beWorkflowInputsHost')!;
  const inAutoMerge = document.getElementById('beAutoMerge') as HTMLSelectElement;
  const inRequireWalkthrough = document.getElementById('beRequireWalkthrough') as HTMLSelectElement;
  const inPreset = document.getElementById('bePreset') as HTMLSelectElement;
  const inParent = document.getElementById('beParentTask') as HTMLSelectElement;

  const inModelMode = document.getElementById('beModelMode') as HTMLSelectElement;
  const modelTierHost = document.getElementById('beTierShortcutHost')!;
  const modelCustomWrap = document.getElementById('beModelCustomWrap')!;
  const inAdapter = document.getElementById('beAdapter') as HTMLSelectElement;
  const inModelSelectorHost = document.getElementById('beModelSelectorHost')!;
  const modelHintEl = document.getElementById('beModelHint')!;

  const inTagMode = document.getElementById('beTagMode') as HTMLSelectElement;
  const tagPickerWrap = document.getElementById('beTagPickerWrap')!;
  const tagPicker = document.getElementById('beTagPicker')!;

  const publishWrap = document.getElementById('bePublishDraftsWrap')!;
  const inPublishDrafts = document.getElementById('bePublishDrafts') as HTMLInputElement;
  const publishLabel = document.getElementById('bePublishDraftsLabel')!;

  const summaryEl = document.getElementById('beChangeSummary')!;
  const submitBtn = document.getElementById('submitBatchEditBtn') as HTMLButtonElement;

  let currentBoard: BoardPayload | null = null;
  let targetTasks: TaskItem[] = [];
  let modelMode: BatchModelMode = 'keep';
  let selectedTierKey: ModelTierKey | null = null;
  let selectedTagIds = new Set<number>();
  let modelSelector: ModelSelectorController | null = null;
  let workflowCatalog: WorkflowLibrarySummary[] = [];
  let workflowInputSpecs: WorkflowInputSpec[] = [];
  let workflowLoadSeq = 0;

  const isAllWorkflowLocked = (): boolean => {
    const editable = getEditableTasks();
    return editable.length > 0 && editable.every(t => Boolean(t.workflowRunId));
  };

  const syncWorkflowSection = async (explicitWorkflowId?: string | null) => {
    try {
      const editable = getEditableTasks();
      const hasExistingWorkflow = editable.some(t => t.executionMode === 'Workflow' || Boolean(t.workflowId));
      const showSection = inMode.value === 'Workflow' || (inMode.value === '' && hasExistingWorkflow);
      beWorkflowWrap.classList.toggle('hidden', !showSection);

      const allLocked = isAllWorkflowLocked();
      inMode.disabled = allLocked;
      inWorkflowId.disabled = allLocked || inClearWorkflow.checked;
      inClearWorkflow.disabled = allLocked || inMode.value === 'Workflow';
      if (inMode.value === 'Workflow') {
        inClearWorkflow.checked = false;
      }

      if (!showSection) {
        inWorkflowMeta.textContent = '';
        inWorkflowInputsHost.classList.add('hidden');
        inWorkflowInputsHost.innerHTML = '';
        return;
      }

      const seq = ++workflowLoadSeq;
      const currentVal = explicitWorkflowId !== undefined ? (explicitWorkflowId || '') : inWorkflowId.value;
      try {
        workflowCatalog = await loadWorkflowCatalog(transport, currentBoard?.activeRepositoryId);
      } catch {
        workflowCatalog = [];
      }
      if (seq !== workflowLoadSeq) return;

      inWorkflowId.innerHTML = renderWorkflowOptionsHtml(workflowCatalog, currentVal, '— 保持各工单原样 —');
      inWorkflowId.value = currentVal;

      const selectedWf = workflowCatalog.find(w => w.canonicalRef === currentVal);
      inWorkflowMeta.textContent = selectedWf
        ? [selectedWf.description, selectedWf.hasCommandVerify ? '含 command 验证' : ''].filter(Boolean).join(' · ')
        : '';

      if (!currentVal || inClearWorkflow.checked) {
        workflowInputSpecs = [];
        inWorkflowInputsHost.classList.add('hidden');
        inWorkflowInputsHost.innerHTML = '';
        return;
      }

      inWorkflowInputsHost.classList.remove('hidden');
      inWorkflowInputsHost.innerHTML = '<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';
      try {
        workflowInputSpecs = await loadWorkflowInputs(transport, currentVal);
      } catch {
        workflowInputSpecs = [];
      }
      if (seq !== workflowLoadSeq) return;
      inWorkflowInputsHost.innerHTML = renderDynamicWorkflowInputsHtml(workflowInputSpecs, {}, allLocked, 'be');
      updateChangeSummary();
    } catch {
      // ignore non-fatal workflow form sync error
    }
  };

  const getEditableTasks = (): TaskItem[] =>
    targetTasks.filter(t => t.status !== 'Done' && t.status !== 'Cancelled');

  const markFieldModified = (el: HTMLElement | null, modified: boolean) => {
    const field = el?.closest('.field');
    if (field) field.classList.toggle('is-batch-modified', modified);
  };

  const renderModelSection = () => {
    inModelMode.value = modelMode;
    modelCustomWrap.classList.toggle('hidden', modelMode !== 'custom');
    markFieldModified(inModelMode, modelMode !== 'keep');

    if (currentBoard) {
      const defAdapter = resolveDefaultAdapterName(currentBoard);
      const defModel = currentBoard.config?.defaultModel || 'pro';
      if (modelMode === 'keep') {
        modelHintEl.textContent = '当前未修改：各工单维持各自原有的运行环境与模型。';
      } else if (modelMode === 'default') {
        modelHintEl.textContent = `将重置为跟随默认配置（当前：${defAdapter} / ${defModel}），后续默认模型变更时未开始工单会自动同步。`;
      } else if (modelMode === 'tier' && selectedTierKey) {
        modelHintEl.textContent = `将绑定至用户级 ${selectedTierKey.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`;
      } else {
        modelHintEl.textContent = '将统一设为下方指定的具体运行环境与模型。';
      }
    }

    renderTierShortcutBar(
      modelTierHost,
      currentBoard,
      {
        adapterName: modelMode === 'custom' ? inAdapter.value : 'auto',
        model: modelMode === 'tier' ? (selectedTierKey || '') : (modelMode === 'custom' ? (modelSelector?.getValue() || '') : '')
      },
      {
        onSelectTier: (tierKey, summary) => {
          modelMode = 'tier';
          selectedTierKey = tierKey;
          if (!summary.isConfigured) {
            showToast(`${tierKey.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`);
          }
          renderModelSection();
          updateChangeSummary();
        },
        onOpenTierConfig: onOpenUserConfig ? () => onOpenUserConfig() : undefined
      }
    );

    const barEl = modelTierHost.querySelector<HTMLElement>('.tier-shortcut-bar');
    if (barEl) {
      const keepBtn = document.createElement('button');
      keepBtn.type = 'button';
      keepBtn.className = `btn btn-xs${modelMode === 'keep' ? ' btn-primary' : ''}`;
      keepBtn.textContent = modelMode === 'keep' ? '✓ 保持原样' : '保持原样';
      keepBtn.onclick = () => {
        modelMode = 'keep';
        selectedTierKey = null;
        renderModelSection();
        updateChangeSummary();
      };
      barEl.prepend(keepBtn);

      const defBtn = document.createElement('button');
      defBtn.type = 'button';
      defBtn.className = `btn btn-xs${modelMode === 'default' ? ' btn-primary' : ''}`;
      defBtn.textContent = modelMode === 'default' ? '✓ 跟随默认' : '跟随默认';
      defBtn.onclick = () => {
        modelMode = 'default';
        selectedTierKey = null;
        renderModelSection();
        updateChangeSummary();
      };
      barEl.appendChild(defBtn);
    }
  };

  const populateCustomModelSelect = (adapterName: string, targetModel: string) => {
    if (!currentBoard) return;
    const options = currentBoard.modelsByAdapter?.[adapterName] || [];
    const effectiveModel = targetModel || options[0]?.modelId || '';
    if (!modelSelector) {
      modelSelector = mountModelSelector(inModelSelectorHost, {
        transport,
        boardState: currentBoard,
        adapterName,
        value: effectiveModel,
        allowEmpty: false,
        includeTierOptions: false,
        allowCustom: true,
        allowSaveCustom: true,
        onChange: () => {
          updateChangeSummary();
        }
      });
    } else {
      modelSelector.setState({
        boardState: currentBoard,
        adapterName,
        value: effectiveModel
      });
    }
  };

  const renderTagPicker = () => {
    const tagMode = inTagMode.value as BatchTagMode;
    tagPickerWrap.classList.toggle('hidden', !tagMode);
    markFieldModified(inTagMode, Boolean(tagMode));
    if (!tagMode || !currentBoard) return;

    const flat = buildFlatTagTree(currentBoard.snapshot?.tags || []);
    if (flat.length === 0) {
      tagPicker.innerHTML = '<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';
      return;
    }

    tagPicker.innerHTML = flat.map(({ tag, depth }) => {
      const checked = selectedTagIds.has(tag.id) ? 'checked' : '';
      return `
        <label class="picker-row" style="padding-left:${depth * 14 + 4}px;">
          <input type="checkbox" value="${tag.id}" ${checked} />
          <span class="color-dot" style="background:${esc(tag.color)};"></span>
          <span>${esc(tag.name)}</span>
        </label>
      `;
    }).join('');

    tagPicker.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach(cb => {
      cb.onchange = () => {
        const tid = Number(cb.value);
        if (cb.checked) selectedTagIds.add(tid);
        else selectedTagIds.delete(tid);
        updateChangeSummary();
      };
    });
  };

  const buildPayloadAndChangedLabels = (): { payload: BatchUpdateTasksPayload; labels: string[] } => {
    const editableIds = getEditableTasks().map(t => t.id);
    const payload: BatchUpdateTasksPayload = { taskIds: editableIds };
    const labels: string[] = [];

    const rawPri = inPriority.value.trim();
    if (rawPri !== '') {
      payload.priority = Number(rawPri);
      labels.push(`优先级 → P${rawPri}`);
    }
    markFieldModified(inPriority, rawPri !== '');

    if (inMode.value) {
      payload.executionMode = inMode.value;
      const modeText = BATCH_MODE_LABELS[inMode.value] || inMode.value;
      labels.push(`执行模式 → ${modeText}`);
    }
    markFieldModified(inMode, Boolean(inMode.value));

    if (inClearWorkflow.checked && !inClearWorkflow.disabled) {
      payload.clearWorkflowId = true;
      payload.clearWorkflowInputs = true;
      labels.push('清空工作流绑定');
    } else if (inWorkflowId.value && !beWorkflowWrap.classList.contains('hidden')) {
      payload.workflowId = inWorkflowId.value;
      labels.push(`工作流 → ${inWorkflowId.value}`);
      if (!isAllWorkflowLocked()) {
        const normalizedInputs = normalizeWorkflowInputsForSubmit(collectWorkflowInputValues(inWorkflowInputsHost));
        if (normalizedInputs) {
          payload.workflowInputs = normalizedInputs;
          labels.push(`工作流参数 (${Object.keys(normalizedInputs).length} 项)`);
        }
      }
    }
    markFieldModified(inWorkflowId, Boolean(inWorkflowId.value || inClearWorkflow.checked));

    if (inAutoMerge.value) {
      payload.autoMerge = inAutoMerge.value === 'true';
      labels.push(`交付方式 → ${payload.autoMerge ? '验证合入主干' : '仅保留分支'}`);
    }
    markFieldModified(inAutoMerge, Boolean(inAutoMerge.value));

    if (inRequireWalkthrough.value) {
      payload.requireWalkthrough = inRequireWalkthrough.value === 'true';
      labels.push(`Walkthrough → ${payload.requireWalkthrough ? '必须提交' : '不强制'}`);
    }
    markFieldModified(inRequireWalkthrough, Boolean(inRequireWalkthrough.value));

    if (modelMode === 'default') {
      payload.useDefaultModel = true;
      labels.push('模型 → 跟随默认');
    } else if (modelMode === 'tier' && selectedTierKey) {
      payload.adapterName = 'auto';
      payload.model = selectedTierKey;
      labels.push(`模型 → ${selectedTierKey.toUpperCase()} 档位`);
    } else if (modelMode === 'custom') {
      const mVal = modelSelector?.getValue()?.trim() || '';
      if (inAdapter.value && mVal) {
        payload.adapterName = inAdapter.value;
        payload.model = mVal;
        labels.push(`模型 → ${inAdapter.value} / ${mVal}`);
      }
    }

    if (inPreset.value) {
      payload.verifyPreset = inPreset.value;
      labels.push(`验证预设 → ${inPreset.value}`);
    }
    markFieldModified(inPreset, Boolean(inPreset.value));

    if (inParent.value === '__clear__') {
      payload.clearParentTaskId = true;
      labels.push('所属父工单 → 设为顶层');
    } else if (inParent.value) {
      payload.parentTaskId = Number(inParent.value);
      labels.push(`所属父工单 → #${inParent.value}`);
    }
    markFieldModified(inParent, Boolean(inParent.value));

    const tagMode = inTagMode.value as BatchTagMode;
    if (tagMode === 'replace') {
      payload.tagIds = [...selectedTagIds];
      labels.push(`标签覆盖 (${selectedTagIds.size} 项)`);
    } else if (tagMode === 'add' && selectedTagIds.size > 0) {
      payload.addTagIds = [...selectedTagIds];
      labels.push(`追加标签 (+${selectedTagIds.size})`);
    } else if (tagMode === 'remove' && selectedTagIds.size > 0) {
      payload.removeTagIds = [...selectedTagIds];
      labels.push(`移除标签 (-${selectedTagIds.size})`);
    }

    if (inPublishDrafts.checked && !publishWrap.classList.contains('hidden')) {
      payload.publishDrafts = true;
      labels.push('同时发布草稿工单');
    }

    return { payload, labels };
  };

  const updateChangeSummary = () => {
    const editable = getEditableTasks();
    const { labels } = buildPayloadAndChangedLabels();
    if (editable.length === 0) {
      summaryEl.textContent = '所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。';
      submitBtn.disabled = true;
      return;
    }

    if (labels.length === 0) {
      summaryEl.textContent = `尚未改动任何字段（共 ${editable.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`;
      submitBtn.disabled = true;
      return;
    }

    summaryEl.textContent = `将更新 ${editable.length} 条工单的 ${labels.length} 项改动：${labels.join(' · ')}（其余字段维持各工单原样）。`;
    submitBtn.disabled = false;
  };

  inPriority.oninput = updateChangeSummary;
  inMode.onchange = () => {
    void syncWorkflowSection();
    updateChangeSummary();
  };
  inWorkflowId.onchange = () => {
    void syncWorkflowSection(inWorkflowId.value);
    updateChangeSummary();
  };
  inClearWorkflow.onchange = () => {
    void syncWorkflowSection();
    updateChangeSummary();
  };
  inWorkflowInputsHost.oninput = updateChangeSummary;
  inAutoMerge.onchange = updateChangeSummary;
  inRequireWalkthrough.onchange = updateChangeSummary;
  inPreset.onchange = updateChangeSummary;
  inParent.onchange = updateChangeSummary;
  inPublishDrafts.onchange = updateChangeSummary;

  inModelMode.onchange = () => {
    const next = inModelMode.value as BatchModelMode;
    modelMode = next;
    if (next === 'tier' && !selectedTierKey) {
      selectedTierKey = 'pro';
    } else if (next !== 'tier') {
      selectedTierKey = null;
    }
    if (next === 'custom' && currentBoard) {
      const adapterName = inAdapter.value || resolveDefaultAdapterName(currentBoard);
      const opts = currentBoard.modelsByAdapter?.[adapterName] || [];
      populateCustomModelSelect(adapterName, modelSelector?.getValue() || opts[0]?.modelId || currentBoard.config?.defaultModel || 'pro');
    }
    renderModelSection();
    updateChangeSummary();
  };

  inAdapter.onchange = () => {
    const nextAdapter = inAdapter.value;
    const currentModel = modelSelector?.getValue() || '';
    const nextOptions = currentBoard?.modelsByAdapter?.[nextAdapter] || [];
    const stillMatches = nextOptions.some(o => o.modelId.toLowerCase() === currentModel.toLowerCase());
    populateCustomModelSelect(nextAdapter, stillMatches ? currentModel : (nextOptions[0]?.modelId || currentModel));
    updateChangeSummary();
  };

  inTagMode.onchange = () => {
    renderTagPicker();
    updateChangeSummary();
  };

  const open = (boardState: BoardPayload, tasks: TaskItem[]) => {
    currentBoard = boardState;
    targetTasks = [...tasks];
    modelMode = 'keep';
    selectedTierKey = null;
    selectedTagIds = new Set();

    const editable = getEditableTasks();
    const terminalCount = targetTasks.length - editable.length;
    const draftCount = editable.filter(t => t.status === 'Draft').length;
    const boundRunCount = editable.filter(t => Boolean(t.workflowRunId)).length;

    titleEl.textContent = `批量编辑工单（已选 ${targetTasks.length} 条）`;
    const previewIds = targetTasks.slice(0, 12).map(t => `#${t.id}`).join('、');
    subtitleEl.textContent = `${previewIds}${targetTasks.length > 12 ? ` 等共 ${targetTasks.length} 条` : ''} · 未改动的字段将在各工单内维持原样`;

    const notices: string[] = [];
    if (terminalCount > 0) {
      notices.push(`包含 ${terminalCount} 条已终结工单，提交时将自动跳过，仅更新其余 ${editable.length} 条未终结工单。`);
    }
    if (boundRunCount > 0) {
      notices.push(`其中 ${boundRunCount} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`);
    }
    if (notices.length > 0) {
      noticeEl.textContent = `提示：${notices.join(' ')}`;
      noticeEl.classList.remove('hidden');
    } else {
      noticeEl.classList.add('hidden');
    }

    form.reset();
    inPriority.value = '';
    const priorities = [...new Set(editable.map(t => t.priority))];
    if (priorities.length === 1) {
      inPriorityHint.textContent = `当前一致：P${priorities[0]}（留空保持原样）`;
    } else if (priorities.length > 1) {
      inPriorityHint.textContent = `当前混合：P${Math.min(...priorities)} ~ P${Math.max(...priorities)}（留空保持各自原样）`;
    } else {
      inPriorityHint.textContent = '留空保持各工单原样';
    }

    inMode.value = '';
    inWorkflowId.innerHTML = '<option value="">— 保持各工单原样 —</option>';
    inWorkflowId.value = '';
    inClearWorkflow.checked = false;
    workflowInputSpecs = [];
    inAutoMerge.value = '';
    inRequireWalkthrough.value = '';

    inAdapter.innerHTML = (boardState.adapters || [])
      .map(a => `<option value="${esc(a.name)}">${esc(a.displayName || a.name)} (${a.isAvailable ? '就绪' : '未连'})</option>`)
      .join('');
    inAdapter.value = resolveDefaultAdapterName(boardState);

    const presets = [...new Set(['default', ...(boardState.config?.verifyPresets || []), 'skip'])];
    inPreset.innerHTML = [
      '<option value="">— 保持各工单原样 —</option>',
      ...presets.map(p => `<option value="${esc(p)}">${p === 'default' ? '默认验证' : p === 'skip' ? '跳过验证' : esc(p)}</option>`)
    ].join('');
    inPreset.value = '';

    const selectedIdSet = new Set(targetTasks.map(t => t.id));
    const parentCandidates = (boardState.snapshot?.tasks || []).filter(
      t => !t.isArchived && !selectedIdSet.has(t.id) && t.status !== 'Cancelled'
    );
    inParent.innerHTML = [
      '<option value="">— 保持各工单原样 —</option>',
      '<option value="__clear__">设为顶层工单（清空所属父工单）</option>',
      ...parentCandidates.map(t => `<option value="${t.id}">#${t.id} [${esc(STATUS_LABELS[t.status] || t.status)}] ${esc(t.title)}</option>`)
    ].join('');
    inParent.value = '';

    inTagMode.value = '';
    tagPickerWrap.classList.add('hidden');

    if (draftCount > 0) {
      publishWrap.classList.remove('hidden');
      inPublishDrafts.checked = false;
      publishLabel.textContent = `同时发布其中 ${draftCount} 条草稿工单进入调度`;
    } else {
      publishWrap.classList.add('hidden');
      inPublishDrafts.checked = false;
    }

    renderModelSection();
    void syncWorkflowSection('');
    updateChangeSummary();
    openModal('batchEditModal');
  };

  const close = () => {
    modelSelector?.destroy();
    modelSelector = null;
    targetTasks = [];
    closeModal('batchEditModal');
  };

  registerModal({
    id: 'batchEditModal',
    onClose: close
  });

  document.getElementById('closeBatchEditModalBtn')!.onclick = close;
  document.getElementById('cancelBatchEditBtn')!.onclick = close;

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    void (async () => {
      try {
        const { payload, labels } = buildPayloadAndChangedLabels();
        if (payload.taskIds.length === 0) {
          showToast('没有可编辑的未终结工单');
          return;
        }
        if (labels.length === 0) {
          showToast('请至少修改一个字段后再保存');
          return;
        }

        if (modelMode === 'custom') {
          const isCustomModel = Boolean(modelSelector?.isCustomValue());
          const shouldSaveCustom = Boolean(modelSelector?.shouldSaveCustom());
          if (isCustomModel && shouldSaveCustom && payload.adapterName && payload.model) {
            await transport.saveModel(payload.adapterName, payload.model, payload.model, '批量编辑时保存的自定义模型');
          }
        }

        submitBtn.disabled = true;
        submitBtn.textContent = '正在应用...';
        const res = await transport.batchUpdateTasks(payload);
        if (res.failedTasks && res.failedTasks.length > 0) {
          const firstErr = res.failedTasks[0];
          showToast(`${res.message}（例如 #${firstErr.taskId}：${firstErr.error}）`);
        } else {
          showToast(res.message || `已批量更新 ${res.updatedCount} 条工单`);
        }
        close();
        await onSaved(res.updatedCount > 0);
      } catch (err) {
        showToast(`批量修改失败：${(err as Error).message}`);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = '应用批量修改';
      }
    })();
  });

  const refresh = (boardState: BoardPayload) => {
    currentBoard = boardState;
    if (!modal.classList.contains('hidden')) {
      modelSelector?.setState({ boardState });
      renderModelSection();
    }
  };

  return { open, refresh, close };
}
