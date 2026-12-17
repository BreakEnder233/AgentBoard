import type { BoardTransport } from '../transport';
import type { BoardPayload, TagItem, WorkflowInputSpec, WorkflowLibrarySummary } from '../types';
import { buildFlatTagTree, esc, resolveDefaultAdapterName, showToast } from '../utils';
import { closeModal, openModal, registerModal } from '../utils/modalManager';
import {
  collectWorkflowInputValues,
  formatShortWorkflowRef,
  loadWorkflowCatalog,
  loadWorkflowInputs,
  normalizeWorkflowInputsForSubmit,
  renderDynamicWorkflowInputsHtml,
  renderWorkflowOptionsHtml
} from '../utils/workflowUi';
import { mountColorPicker, PRESET_TAG_COLORS, type ColorPickerController } from './colorPicker';
import { mountModelSelector, type ModelSelectorController } from './modelSelector';

export interface TagManagerController {
  open(boardState: BoardPayload): void;
  refresh(boardState: BoardPayload): void;
}

export function createTagManagerModal(
  transport: BoardTransport,
  onChanged: () => Promise<void>
): TagManagerController {
  const modal = document.getElementById('tagModal')!;
  const treeEl = document.getElementById('tagTreeList')!;
  const form = document.getElementById('tagForm') as HTMLFormElement;
  const formTitle = document.getElementById('tagFormTitle')!;
  const inName = document.getElementById('tagName') as HTMLInputElement;
  const inParent = document.getElementById('tagParent') as HTMLSelectElement;
  const colorHost = document.getElementById('tagColorPickerHost')!;
  const inDesc = document.getElementById('tagDesc') as HTMLInputElement;
  const inDefaultModelHost = document.getElementById('tagDefaultModelHost')!;
  const inDefaultPreset = document.getElementById('tagDefaultPreset') as HTMLSelectElement;
  const inDefaultWalkthrough = document.getElementById('tagDefaultWalkthrough') as HTMLSelectElement;
  const inDefaultWorkflowId = document.getElementById('tagDefaultWorkflowId') as HTMLSelectElement;
  const inWorkflowMeta = document.getElementById('tagWorkflowMeta')!;
  const inWorkflowInputsHost = document.getElementById('tagWorkflowInputsHost')!;
  const inPromptHint = document.getElementById('tagPromptHint') as HTMLTextAreaElement;
  const inSortOrder = document.getElementById('tagSortOrder') as HTMLInputElement;
  const deletePolicySelect = document.getElementById('tagDeletePolicy') as HTMLSelectElement;

  const colorPicker: ColorPickerController = mountColorPicker(colorHost, {
    initialColor: PRESET_TAG_COLORS[0]
  });

  let currentBoard: BoardPayload | null = null;
  let editingTagId: number | null = null;
  let defaultModelSelector: ModelSelectorController | null = null;
  let workflowCatalog: WorkflowLibrarySummary[] = [];
  let workflowInputSpecs: WorkflowInputSpec[] = [];
  let workflowInputValues: Record<string, string> = {};
  let workflowLoadSeq = 0;

  const syncTagWorkflowSection = async (preserveInputs = true, explicitWorkflowId?: string | null) => {
    try {
      const seq = ++workflowLoadSeq;
      workflowInputValues = preserveInputs
        ? { ...workflowInputValues, ...collectWorkflowInputValues(inWorkflowInputsHost) }
        : {};
      const currentValue = explicitWorkflowId !== undefined ? (explicitWorkflowId || '') : inDefaultWorkflowId.value;
      if (currentValue && !Array.from(inDefaultWorkflowId.options).some(o => o.value === currentValue)) {
        inDefaultWorkflowId.innerHTML = `<option value="">（不指定 / 继承父级或默认）</option><option value="${esc(currentValue)}">${esc(currentValue)}</option>`;
        inDefaultWorkflowId.value = currentValue;
      }

      try {
        workflowCatalog = await loadWorkflowCatalog(transport, currentBoard?.activeRepositoryId);
      } catch {
        workflowCatalog = [];
      }
      if (seq !== workflowLoadSeq) return;

      inDefaultWorkflowId.innerHTML = renderWorkflowOptionsHtml(workflowCatalog, currentValue, '（不指定 / 继承父级或默认）');
      inDefaultWorkflowId.value = currentValue;

      const selectedWf = workflowCatalog.find(w => w.canonicalRef === currentValue);
      inWorkflowMeta.textContent = selectedWf
        ? [selectedWf.description, selectedWf.hasCommandVerify ? '含 command 验证' : ''].filter(Boolean).join(' · ')
        : '';

      if (!currentValue) {
        workflowInputSpecs = [];
        inWorkflowInputsHost.classList.add('hidden');
        inWorkflowInputsHost.innerHTML = '';
        return;
      }

      inWorkflowInputsHost.classList.remove('hidden');
      inWorkflowInputsHost.innerHTML = '<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';
      try {
        workflowInputSpecs = await loadWorkflowInputs(transport, currentValue);
      } catch {
        workflowInputSpecs = [];
      }
      if (seq !== workflowLoadSeq) return;
      inWorkflowInputsHost.innerHTML = renderDynamicWorkflowInputsHtml(workflowInputSpecs, workflowInputValues, false, 'tag');
    } catch {
      // ignore non-fatal workflow form sync error
    }
  };

  const populateParentAndPresets = (excludeTagId: number | null, selectedModel = '') => {
    if (!currentBoard) return;
    const flat = buildFlatTagTree(currentBoard.snapshot?.tags || []);
    inParent.innerHTML = [
      '<option value="">（根级标签）</option>',
      ...flat
        .filter(n => n.tag.id !== excludeTagId)
        .map(n => `<option value="${n.tag.id}">${'　'.repeat(n.depth)}${esc(n.tag.name)}</option>`)
    ].join('');

    const defaultAdapter = resolveDefaultAdapterName(currentBoard);
    if (!defaultModelSelector) {
      defaultModelSelector = mountModelSelector(inDefaultModelHost, {
        transport,
        boardState: currentBoard,
        adapterName: defaultAdapter,
        value: selectedModel,
        allowEmpty: true,
        emptyLabel: '（不指定 / 继承父级或全局默认）',
        includeTierOptions: true,
        allowCustom: true
      });
    } else {
      defaultModelSelector.setState({
        boardState: currentBoard,
        adapterName: defaultAdapter,
        value: selectedModel,
        includeTierOptions: true
      });
    }

    const presets = [...new Set(['default', ...(currentBoard.config?.verifyPresets || []), 'skip'])];
    inDefaultPreset.innerHTML = [
      '<option value="">（不指定 / 继承父级或默认）</option>',
      ...presets.map(p => `<option value="${esc(p)}">${p === 'default' ? '默认验证' : p === 'skip' ? '跳过验证' : esc(p)}</option>`)
    ].join('');
  };

  const resetForm = (presetParentId: number | null = null) => {
    editingTagId = null;
    formTitle.textContent = presetParentId ? `新建子标签（父标签 #${presetParentId}）` : '新建标签';
    form.reset();
    colorPicker.setValue(PRESET_TAG_COLORS[0]);
    inSortOrder.value = '0';
    inDefaultWalkthrough.value = '';
    workflowInputValues = {};
    inDefaultWorkflowId.innerHTML = '<option value="">（不指定 / 继承父级或默认）</option>';
    inDefaultWorkflowId.value = '';
    populateParentAndPresets(null, '');
    inParent.value = presetParentId ? String(presetParentId) : '';
    void syncTagWorkflowSection(false, '');
  };

  const startEdit = (tag: TagItem) => {
    editingTagId = tag.id;
    formTitle.textContent = `编辑标签 #${tag.id}：${tag.name}`;
    populateParentAndPresets(tag.id, tag.defaultModel || '');
    inName.value = tag.name;
    inParent.value = tag.parentId ? String(tag.parentId) : '';
    colorPicker.setValue(tag.color || PRESET_TAG_COLORS[0]);
    inDesc.value = tag.description || '';
    inDefaultPreset.value = tag.defaultVerifyPreset || '';
    inDefaultWalkthrough.value = tag.defaultRequireWalkthrough === true ? 'true' : tag.defaultRequireWalkthrough === false ? 'false' : '';
    workflowInputValues = tag.defaultWorkflowInputs ? { ...tag.defaultWorkflowInputs } : {};
    inPromptHint.value = tag.promptHint || '';
    inSortOrder.value = String(tag.sortOrder || 0);
    void syncTagWorkflowSection(true, tag.defaultWorkflowId || '');
  };

  const renderTree = () => {
    if (!currentBoard) return;
    const tags = currentBoard.snapshot?.tags || [];
    const flat = buildFlatTagTree(tags);
    if (flat.length === 0) {
      treeEl.innerHTML = '<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';
      return;
    }

    treeEl.innerHTML = flat.map(({ tag, depth }) => `
      <div class="tag-tree-row" style="padding-left:${depth * 16 + 8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${esc(tag.color)};"></span>
          <strong>${esc(tag.name)}</strong>
          ${tag.defaultModel ? `<span class="tag">${esc(tag.defaultModel)}</span>` : ''}
          ${tag.defaultVerifyPreset ? `<span class="tag">${esc(tag.defaultVerifyPreset)}</span>` : ''}
          ${tag.defaultWorkflowId ? `<span class="tag tag-wf">WF:${esc(formatShortWorkflowRef(tag.defaultWorkflowId))}</span>` : ''}
          ${tag.defaultRequireWalkthrough === true ? '<span class="tag tag-warn">需WT</span>' : tag.defaultRequireWalkthrough === false ? '<span class="tag">免WT</span>' : ''}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${tag.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${tag.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${tag.id}">删</button>
        </div>
      </div>
    `).join('');

    const byId = new Map((currentBoard.snapshot?.tags || []).map(t => [t.id, t]));
    treeEl.querySelectorAll<HTMLButtonElement>('[data-add-child]').forEach(btn => {
      btn.onclick = () => resetForm(Number(btn.dataset.addChild));
    });
    treeEl.querySelectorAll<HTMLButtonElement>('[data-edit-tag]').forEach(btn => {
      btn.onclick = () => {
        const tag = byId.get(Number(btn.dataset.editTag));
        if (tag) startEdit(tag);
      };
    });
    treeEl.querySelectorAll<HTMLButtonElement>('[data-del-tag]').forEach(btn => {
      btn.onclick = () => {
        const id = Number(btn.dataset.delTag);
        void (async () => {
          try {
            await transport.deleteTag(id, deletePolicySelect.value);
            showToast('标签已移除');
            if (editingTagId === id) resetForm();
            await onChanged();
          } catch (err) {
            showToast(`删除失败：${(err as Error).message}`);
          }
        })();
      };
    });
  };

  const close = () => {
    defaultModelSelector?.destroy();
    defaultModelSelector = null;
    closeModal('tagModal');
  };
  registerModal({
    id: 'tagModal',
    onClose: close
  });

  document.getElementById('closeTagModalBtn')!.onclick = close;
  document.getElementById('resetTagFormBtn')!.onclick = () => resetForm();
  inDefaultWorkflowId.onchange = () => {
    workflowInputValues = {};
    void syncTagWorkflowSection(false, inDefaultWorkflowId.value);
  };
  document.getElementById('seedDefaultTagsBtn')!.onclick = () => {
    void (async () => {
      try {
        const res = await transport.seedDefaultTags();
        showToast(res.createdCount > 0 ? `已补充导入 ${res.createdCount} 个默认标签` : '默认标签已全部存在，无需重复导入');
        await onChanged();
      } catch (err) {
        showToast(`导入默认标签失败：${(err as Error).message}`);
      }
    })();
  };

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    void (async () => {
      try {
        const parentVal = inParent.value ? Number(inParent.value) : null;
        const payload: Record<string, unknown> = {
          name: inName.value.trim(),
          color: colorPicker.getValue() || PRESET_TAG_COLORS[0],
          description: inDesc.value.trim(),
          sortOrder: Number(inSortOrder.value) || 0
        };

        const selectedDefaultModel = defaultModelSelector?.getValue() || '';
        const collectedWorkflowInputs = inDefaultWorkflowId.value
          ? normalizeWorkflowInputsForSubmit({
              ...workflowInputValues,
              ...collectWorkflowInputValues(inWorkflowInputsHost)
            })
          : undefined;
        if (editingTagId !== null) {
          if (parentVal !== null) payload.parentId = parentVal;
          else payload.clearParentId = true;
          if (selectedDefaultModel) payload.defaultModel = selectedDefaultModel;
          else payload.clearDefaultModel = true;
          if (inDefaultPreset.value) payload.defaultVerifyPreset = inDefaultPreset.value;
          else payload.clearDefaultVerifyPreset = true;
          if (inDefaultWalkthrough.value === 'true') payload.defaultRequireWalkthrough = true;
          else if (inDefaultWalkthrough.value === 'false') payload.defaultRequireWalkthrough = false;
          else payload.clearDefaultRequireWalkthrough = true;
          if (inDefaultWorkflowId.value) {
            payload.defaultWorkflowId = inDefaultWorkflowId.value;
            if (collectedWorkflowInputs) payload.defaultWorkflowInputs = collectedWorkflowInputs;
            else payload.clearDefaultWorkflowInputs = true;
          } else {
            payload.clearDefaultWorkflowId = true;
            payload.clearDefaultWorkflowInputs = true;
          }
          if (inPromptHint.value.trim()) payload.promptHint = inPromptHint.value.trim();
          else payload.clearPromptHint = true;

          await transport.updateTag(editingTagId, payload);
          showToast('标签已更新');
        } else {
          if (parentVal !== null) payload.parentId = parentVal;
          if (selectedDefaultModel) payload.defaultModel = selectedDefaultModel;
          if (inDefaultPreset.value) payload.defaultVerifyPreset = inDefaultPreset.value;
          if (inDefaultWalkthrough.value === 'true') payload.defaultRequireWalkthrough = true;
          else if (inDefaultWalkthrough.value === 'false') payload.defaultRequireWalkthrough = false;
          if (inDefaultWorkflowId.value) {
            payload.defaultWorkflowId = inDefaultWorkflowId.value;
            if (collectedWorkflowInputs) payload.defaultWorkflowInputs = collectedWorkflowInputs;
          }
          if (inPromptHint.value.trim()) payload.promptHint = inPromptHint.value.trim();

          await transport.createTag(payload);
          showToast('标签已创建');
        }

        resetForm();
        await onChanged();
      } catch (err) {
        showToast(`保存标签失败：${(err as Error).message}`);
      }
    })();
  });

  return {
    open(boardState: BoardPayload) {
      currentBoard = boardState;
      resetForm();
      renderTree();
      openModal('tagModal', { focusSelector: '#tagName' });
    },
    refresh(boardState: BoardPayload) {
      currentBoard = boardState;
      if (!modal.classList.contains('hidden')) {
        defaultModelSelector?.setState({ boardState });
        renderTree();
      }
    }
  };
}
