import type { BoardTransport } from '../transport';
import type { BoardPayload, ModelTierKey, TagItem, TaskAttachment, TaskItem, WorkflowInputSpec, WorkflowLibrarySummary } from '../types';
import { STATUS_LABELS, buildFlatTagTree, esc, resolveDefaultAdapterName, showToast } from '../utils';
import {
  collectWorkflowInputValues,
  loadWorkflowCatalog,
  loadWorkflowInputs,
  normalizeWorkflowInputsForSubmit,
  renderDynamicWorkflowInputsHtml,
  renderWorkflowOptionsHtml
} from '../utils/workflowUi';
import {
  bindAttachmentInteractions,
  extractFilesFromClipboard,
  renderPendingAttachmentStripHtml,
  uploadFilesBatch,
  wireDropZone
} from './attachmentWidgets';
import { closeModal, openModal, registerModal } from '../utils/modalManager';
import { handleStaleRevisionConflict } from '../utils/conflictGuard';
import {
  getEffectiveTierSummary,
  mountModelSelector,
  normalizeTierKey,
  renderTierShortcutBar,
  type ModelSelectorController
} from './modelSelector';

export interface TaskModalController {
  openCreate(
    boardState: BoardPayload,
    presetParentId?: number | null,
    prefill?: { title?: string; description?: string }
  ): void;
  openEdit(boardState: BoardPayload, task: TaskItem, initialAttachments?: TaskAttachment[]): void;
  refresh(boardState: BoardPayload): void;
  close(): void;
}

export function createTaskModal(
  transport: BoardTransport,
  onSaved: () => Promise<void>,
  onOpenUserConfig?: () => void
): TaskModalController {
  const modal = document.getElementById('taskModal')!;
  const titleEl = document.getElementById('taskModalTitle')!;
  const form = document.getElementById('taskForm') as HTMLFormElement;
  const inTitle = document.getElementById('inTitle') as HTMLInputElement;
  const inDesc = document.getElementById('inDesc') as HTMLTextAreaElement;
  const inPriority = document.getElementById('inPriority') as HTMLInputElement;
  const inMode = document.getElementById('inMode') as HTMLSelectElement;
  const taskAutoMergeWrap = document.getElementById('taskAutoMergeWrap')!;
  const taskManualNotice = document.getElementById('taskManualNotice')!;
  const taskAiConfigWrap = document.getElementById('taskAiConfigWrap')!;
  const taskWalkthroughWrap = document.getElementById('taskWalkthroughWrap')!;
  const taskWorkflowLockNotice = document.getElementById('taskWorkflowLockNotice')!;
  const taskWorkflowWrap = document.getElementById('taskWorkflowWrap')!;
  const inWorkflowId = document.getElementById('inWorkflowId') as HTMLSelectElement;
  const inWorkflowMeta = document.getElementById('inWorkflowMeta')!;
  const inWorkflowInputsHost = document.getElementById('inWorkflowInputsHost')!;
  const inAutoMerge = document.getElementById('inAutoMerge') as HTMLSelectElement;
  const inParent = document.getElementById('inParentTask') as HTMLSelectElement;
  const tierShortcutHost = document.getElementById('taskTierShortcutHost')!;
  const inAdapter = document.getElementById('inAdapter') as HTMLSelectElement;
  const inModelSelectorHost = document.getElementById('inModelSelectorHost')!;
  const inPreset = document.getElementById('inPreset') as HTMLSelectElement;
  const inRequireWalkthrough = document.getElementById('inRequireWalkthrough') as HTMLInputElement;
  const inPublishWrap = document.getElementById('publishFieldWrap')!;
  const inPublish = document.getElementById('inPublish') as HTMLInputElement;
  const tagPicker = document.getElementById('tagPicker')!;
  const depSearchInput = document.getElementById('depSearchInput') as HTMLInputElement;
  const depShowDone = document.getElementById('depShowDone') as HTMLInputElement;
  const depSelectedChips = document.getElementById('depSelectedChips')!;
  const depPicker = document.getElementById('depPicker')!;
  const submitBtn = document.getElementById('submitTaskBtn')!;
  const addImgBtn = document.getElementById('taskAddImgBtn')!;
  const addFileBtn = document.getElementById('taskAddFileBtn')!;
  const imgInput = document.getElementById('taskAttImageInput') as HTMLInputElement;
  const fileInput = document.getElementById('taskAttFileInput') as HTMLInputElement;
  const dropZone = document.getElementById('taskAttDropZone')!;
  const attEmptyHint = document.getElementById('taskAttEmptyHint')!;
  const attListEl = document.getElementById('taskAttList')!;

  let currentBoard: BoardPayload | null = null;
  let editingTask: TaskItem | null = null;
  let selectedDepIds = new Set<number>();
  let selectedTagIds = new Set<number>();
  let draftAttachments: TaskAttachment[] = [];
  let newlyUploadedIds = new Set<string>();
  let uploadingCount = 0;
  let userTouchedModel = false;
  let userTouchedPreset = false;
  let userTouchedWalkthrough = false;
  let userTouchedMode = false;
  let userTouchedWorkflow = false;
  let selectedTierKey: ModelTierKey | null = null;
  let followDefaultModel = true;
  let initialFormSnapshot = '';
  let modelSelector: ModelSelectorController | null = null;
  let workflowCatalog: WorkflowLibrarySummary[] = [];
  let workflowInputSpecs: WorkflowInputSpec[] = [];
  let workflowInputValues: Record<string, string> = {};
  let workflowLoadSeq = 0;
  inRequireWalkthrough.onchange = () => { userTouchedWalkthrough = true; };

  const isWorkflowLocked = (): boolean => Boolean(editingTask?.workflowRunId);
  const isExecutionModeLocked = (): boolean => Boolean(
    editingTask && (
      editingTask.workflowRunId
      || !['Draft', 'Blocked', 'Queued'].includes(editingTask.status)
    )
  );
  const defaultDescPlaceholder = inDesc.placeholder || '';

  const syncModeUi = () => {
    const isManualMode = inMode.value === 'Manual';
    taskManualNotice.classList.toggle('hidden', !isManualMode);
    taskAutoMergeWrap.classList.toggle('hidden', isManualMode);
    taskAiConfigWrap.classList.toggle('hidden', isManualMode);
    taskWalkthroughWrap.classList.toggle('hidden', isManualMode);
    inDesc.placeholder = isManualMode
      ? '面向人类的操作指引（支持 Markdown 标题、列表、代码块、勾选框等），例如：\n## 操作步骤\n1. 审核上游改动与数据库迁移脚本\n2. 在控制台完成配置或推送受保护分支\n3. 完成后点击「确认完成」并备注结果'
      : defaultDescPlaceholder;
  };

  const syncWorkflowSection = async (preserveInputs = true, explicitWorkflowId?: string | null) => {
    try {
      const isWorkflowMode = inMode.value === 'Workflow';
      const locked = isWorkflowLocked();
      taskWorkflowLockNotice.classList.toggle('hidden', !locked);
      inMode.disabled = isExecutionModeLocked();
      inWorkflowId.disabled = locked;
      syncModeUi();
      taskWorkflowWrap.classList.toggle('hidden', !isWorkflowMode);
      if (!isWorkflowMode) {
        inWorkflowMeta.textContent = '';
        inWorkflowInputsHost.classList.add('hidden');
        inWorkflowInputsHost.innerHTML = '';
        return;
      }

      const seq = ++workflowLoadSeq;
      const prevValues = preserveInputs
        ? { ...workflowInputValues, ...collectWorkflowInputValues(inWorkflowInputsHost) }
        : {};
      workflowInputValues = prevValues;

      const currentValue = explicitWorkflowId !== undefined
        ? (explicitWorkflowId || '')
        : (inWorkflowId.value || editingTask?.workflowId || '');

      if (currentValue && !Array.from(inWorkflowId.options).some(o => o.value === currentValue)) {
        inWorkflowId.innerHTML = `<option value="">— 请选择工作流模板 —</option><option value="${esc(currentValue)}">${esc(currentValue)}</option>`;
        inWorkflowId.value = currentValue;
      }

      try {
        workflowCatalog = await loadWorkflowCatalog(transport, currentBoard?.activeRepositoryId);
      } catch {
        workflowCatalog = [];
      }
      if (seq !== workflowLoadSeq) return;

      inWorkflowId.innerHTML = renderWorkflowOptionsHtml(workflowCatalog, currentValue);
      inWorkflowId.value = currentValue;

      const selectedWf = workflowCatalog.find(w => w.canonicalRef === currentValue);
      inWorkflowMeta.textContent = selectedWf
        ? [selectedWf.description, selectedWf.hasCommandVerify ? '含 command 验证' : ''].filter(Boolean).join(' · ')
        : (currentValue ? '' : '请选择要执行的工作流模板');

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
      inWorkflowInputsHost.innerHTML = renderDynamicWorkflowInputsHtml(workflowInputSpecs, workflowInputValues, locked, 'task');
    } catch {
      // ignore non-fatal workflow form sync error
    }
  };

  const renderTierBar = () => {
    renderTierShortcutBar(
      tierShortcutHost,
      currentBoard,
      {
        adapterName: inAdapter.value,
        model: selectedTierKey || modelSelector?.getValue() || ''
      },
      {
        onSelectTier: (tierKey, summary) => {
          userTouchedModel = true;
          followDefaultModel = false;
          selectedTierKey = tierKey;
          if (summary.isConfigured) {
            if (currentBoard?.adapters?.some(a => a.name.toLowerCase() === summary.adapterName.toLowerCase())) {
              const exactAdapter = currentBoard.adapters.find(a => a.name.toLowerCase() === summary.adapterName.toLowerCase())!.name;
              inAdapter.value = exactAdapter;
            }
            populateModelSelect(inAdapter.value, summary.model);
          } else {
            populateModelSelect(inAdapter.value, tierKey);
            showToast(`${tierKey.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);
          }
          renderTierBar();
        },
        onOpenTierConfig: onOpenUserConfig
          ? () => {
              onOpenUserConfig();
            }
          : undefined
      }
    );

    const barEl = tierShortcutHost.querySelector<HTMLElement>('.tier-shortcut-bar');
    if (barEl && currentBoard) {
      const defAdapter = resolveDefaultAdapterName(currentBoard);
      const defModel = currentBoard.config?.defaultModel || 'pro';
      const defaultBtn = document.createElement('button');
      defaultBtn.type = 'button';
      defaultBtn.className = `btn btn-xs${followDefaultModel ? ' btn-primary' : ''}`;
      defaultBtn.title = `跟随当前默认配置（${defAdapter} / ${defModel}），默认配置变更时未开始工单会自动同步`;
      defaultBtn.textContent = followDefaultModel ? '✓ 跟随默认' : '跟随默认';
      defaultBtn.onclick = () => {
        userTouchedModel = true;
        followDefaultModel = true;
        selectedTierKey = null;
        inAdapter.value = defAdapter;
        populateModelSelect(defAdapter, defModel);
      };
      barEl.appendChild(defaultBtn);
    }
  };

  const captureFormSnapshot = (): string => JSON.stringify({
    title: inTitle.value,
    desc: inDesc.value,
    priority: inPriority.value,
    mode: inMode.value,
    workflowId: inWorkflowId.value,
    workflowInputs: inMode.value === 'Workflow'
      ? { ...workflowInputValues, ...collectWorkflowInputValues(inWorkflowInputsHost) }
      : {},
    autoMerge: inAutoMerge.value,
    parent: inParent.value,
    adapter: inAdapter.value,
    model: modelSelector?.getValue() || '',
    preset: inPreset.value,
    walkthrough: inRequireWalkthrough.checked,
    publish: inPublish.checked,
    deps: [...selectedDepIds].sort((a, b) => a - b),
    tags: [...selectedTagIds].sort((a, b) => a - b),
    attIds: draftAttachments.map(a => a.id)
  });

  const hasUnsavedChanges = (): boolean => {
    if (modal.classList.contains('hidden')) return false;
    if (uploadingCount > 0 || newlyUploadedIds.size > 0) return true;
    return captureFormSnapshot() !== initialFormSnapshot;
  };

  const renderTaskAttachments = () => {
    attEmptyHint.classList.toggle('hidden', draftAttachments.length > 0 || uploadingCount > 0);
    const uploadingBadge = uploadingCount > 0
      ? `<span class="tag tag-wait">⏳ 正在上传 ${uploadingCount} 个附件...</span>`
      : '';
    attListEl.innerHTML = renderPendingAttachmentStripHtml(draftAttachments, transport) + uploadingBadge;
    bindAttachmentInteractions(attListEl, draftAttachments, transport, {
      onRemovePending: async (att) => {
        draftAttachments = draftAttachments.filter(a => a.id !== att.id);
        renderTaskAttachments();
        if (newlyUploadedIds.has(att.id)) {
          newlyUploadedIds.delete(att.id);
          await transport.deleteAttachment(att.id).catch(() => {});
        }
      }
    });
  };

  const handleUploadFiles = async (files: File[]) => {
    if (files.length === 0) return;
    uploadingCount += files.length;
    renderTaskAttachments();
    try {
      const uploaded = await uploadFilesBatch(files, transport, {
        maxCount: 50,
        currentCount: draftAttachments.length
      });
      for (const att of uploaded) {
        draftAttachments.push(att);
        newlyUploadedIds.add(att.id);
      }
      if (uploaded.length > 0) {
        showToast(`已添加 ${uploaded.length} 个附件`);
      }
    } catch (err) {
      showToast(`上传附件失败：${(err as Error).message}`);
    } finally {
      uploadingCount = Math.max(0, uploadingCount - files.length);
      renderTaskAttachments();
    }
  };

  addImgBtn.onclick = () => { imgInput.value = ''; imgInput.click(); };
  addFileBtn.onclick = () => { fileInput.value = ''; fileInput.click(); };
  imgInput.onchange = () => {
    const files = imgInput.files ? Array.from(imgInput.files) : [];
    if (files.length > 0) void handleUploadFiles(files);
  };
  fileInput.onchange = () => {
    const files = fileInput.files ? Array.from(fileInput.files) : [];
    if (files.length > 0) void handleUploadFiles(files);
  };
  wireDropZone(dropZone, (files) => { void handleUploadFiles(files); });
  wireDropZone(inDesc, (files) => { void handleUploadFiles(files); });
  inDesc.addEventListener('paste', (ev) => {
    const pastedFiles = extractFilesFromClipboard(ev.clipboardData);
    if (pastedFiles.length > 0) {
      ev.preventDefault();
      void handleUploadFiles(pastedFiles);
    }
  });

  const populateModelSelect = (adapterName: string, targetModel: string) => {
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
          userTouchedModel = true;
          followDefaultModel = false;
          selectedTierKey = null;
          renderTierBar();
        }
      });
    } else {
      modelSelector.setState({
        boardState: currentBoard,
        adapterName,
        value: effectiveModel
      });
    }
    renderTierBar();
  };

  const renderTagPicker = () => {
    if (!currentBoard) return;
    const flat = buildFlatTagTree(currentBoard.snapshot.tags || []);
    if (flat.length === 0) {
      tagPicker.innerHTML = '<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';
      return;
    }

    tagPicker.innerHTML = flat.map(({ tag, depth }) => {
      const checked = selectedTagIds.has(tag.id) ? 'checked' : '';
      const hint = [
        tag.defaultModel ? `模型:${tag.defaultModel}` : '',
        tag.defaultVerifyPreset ? `验证:${tag.defaultVerifyPreset}` : '',
        tag.defaultWorkflowId ? `工作流:${tag.defaultWorkflowId}` : '',
        tag.defaultRequireWalkthrough === true ? '需WT' : tag.defaultRequireWalkthrough === false ? '免WT' : ''
      ]
        .filter(Boolean).join(' · ');
      return `
        <label class="picker-row" style="padding-left:${depth * 14 + 4}px;">
          <input type="checkbox" value="${tag.id}" ${checked} />
          <span class="color-dot" style="background:${esc(tag.color)};"></span>
          <span>${esc(tag.name)}</span>
          ${hint ? `<span class="task-id">(${esc(hint)})</span>` : ''}
        </label>
      `;
    }).join('');

    tagPicker.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach(cb => {
      cb.onchange = () => {
        const tid = Number(cb.value);
        if (cb.checked) selectedTagIds.add(tid);
        else selectedTagIds.delete(tid);

        if (!editingTask && currentBoard) {
          applyInheritedTagDefaults(currentBoard.snapshot?.tags || []);
        }
      };
    });
  };

  const applyInheritedTagDefaults = (allTags: TagItem[]) => {
    const byId = new Map(allTags.map(t => [t.id, t]));
    let defaultModel: string | null = null;
    let defaultPreset: string | null = null;
    let defaultRequireWt: boolean | null = null;
    let defaultWorkflowId: string | null = null;
    let defaultWorkflowInputs: Record<string, string> | null = null;
    for (const tid of selectedTagIds) {
      let cursor: number | null | undefined = tid;
      const seen = new Set<number>();
      while (cursor && !seen.has(cursor)) {
        seen.add(cursor);
        const tag = byId.get(cursor);
        if (!tag) break;
        if (!defaultModel && tag.defaultModel) defaultModel = tag.defaultModel;
        if (!defaultPreset && tag.defaultVerifyPreset) defaultPreset = tag.defaultVerifyPreset;
        if (!defaultWorkflowId && tag.defaultWorkflowId) {
          defaultWorkflowId = tag.defaultWorkflowId;
          if (tag.defaultWorkflowInputs && Object.keys(tag.defaultWorkflowInputs).length > 0) {
            defaultWorkflowInputs = { ...tag.defaultWorkflowInputs };
          }
        } else if (!defaultWorkflowInputs && tag.defaultWorkflowInputs && Object.keys(tag.defaultWorkflowInputs).length > 0) {
          defaultWorkflowInputs = { ...tag.defaultWorkflowInputs };
        }
        if (defaultRequireWt === null && typeof tag.defaultRequireWalkthrough === 'boolean') {
          defaultRequireWt = tag.defaultRequireWalkthrough;
        }
        cursor = tag.parentId;
      }
    }
    if (!userTouchedModel && defaultModel) {
      const tierKey = normalizeTierKey(defaultModel);
      if (tierKey && currentBoard) {
        followDefaultModel = false;
        selectedTierKey = tierKey;
        const tierSummary = getEffectiveTierSummary(currentBoard, tierKey);
        if (tierSummary.isConfigured) {
          const matchedAdapter = (currentBoard.adapters || []).find(a => a.name.toLowerCase() === tierSummary.adapterName.toLowerCase());
          if (matchedAdapter) {
            inAdapter.value = matchedAdapter.name;
          }
          populateModelSelect(inAdapter.value, tierSummary.model);
        } else {
          populateModelSelect(inAdapter.value, defaultModel);
        }
      } else {
        followDefaultModel = false;
        selectedTierKey = null;
        populateModelSelect(inAdapter.value, defaultModel);
      }
    } else if (!userTouchedModel && !defaultModel && currentBoard) {
      followDefaultModel = true;
      selectedTierKey = null;
      const defAdapter = resolveDefaultAdapterName(currentBoard);
      inAdapter.value = defAdapter;
      populateModelSelect(defAdapter, currentBoard.config?.defaultModel || 'pro');
    }
    if (!userTouchedPreset && defaultPreset) {
      inPreset.value = defaultPreset;
    }
    if (!userTouchedWalkthrough) {
      const hasParent = Boolean(inParent.value);
      inRequireWalkthrough.checked = hasParent
        ? false
        : (defaultRequireWt !== null
            ? defaultRequireWt
            : Boolean(currentBoard?.config?.requireWalkthroughByDefault));
    }
    if (!userTouchedMode && !userTouchedWorkflow) {
      if (defaultWorkflowId) {
        inMode.value = 'Workflow';
        workflowInputValues = defaultWorkflowInputs ? { ...defaultWorkflowInputs } : {};
        void syncWorkflowSection(true, defaultWorkflowId);
      } else if (inMode.value === 'Workflow') {
        inMode.value = 'AutoImplement';
        inWorkflowId.value = '';
        workflowInputValues = {};
        void syncWorkflowSection(false, '');
      }
    }
  };

  const renderDependencyPicker = () => {
    if (!currentBoard) return;
    const allTasks = currentBoard.snapshot?.tasks || [];
    const tagById = new Map((currentBoard.snapshot?.tags || []).map(t => [t.id, t]));
    const taskById = new Map(allTasks.map(t => [t.id, t]));
    const query = depSearchInput.value.trim().toLowerCase();
    const showDone = depShowDone.checked;
    const selfId = editingTask?.id ?? -1;

    // 渲染已选芯片
    if (selectedDepIds.size === 0) {
      depSelectedChips.innerHTML = '<span class="task-id">未选择前置工单</span>';
    } else {
      depSelectedChips.innerHTML = [...selectedDepIds].map(id => {
        const t = taskById.get(id);
        const label = t ? `#${t.id} ${t.title}` : `#${id}`;
        return `<span class="chip">#${id} ${esc(t ? t.title.slice(0, 22) : '')}<button type="button" class="chip-x" data-remove-dep="${id}" title="${esc(label)}">×</button></span>`;
      }).join('');
      depSelectedChips.querySelectorAll<HTMLButtonElement>('[data-remove-dep]').forEach(btn => {
        btn.onclick = () => {
          selectedDepIds.delete(Number(btn.dataset.removeDep));
          renderDependencyPicker();
        };
      });
    }

    const candidates = allTasks
      .filter(t => !t.isArchived && t.id !== selfId && t.status !== 'Cancelled')
      .filter(t => showDone || t.status !== 'Done' || selectedDepIds.has(t.id))
      .filter(t => {
        if (!query) return true;
        const normalized = query.startsWith('#') ? query.slice(1) : query;
        const tagNames = (t.tagIds || []).map(id => tagById.get(id)?.name || '').join(' ').toLowerCase();
        return String(t.id).includes(normalized)
          || t.title.toLowerCase().includes(query)
          || (STATUS_LABELS[t.status] || t.status).toLowerCase().includes(query)
          || tagNames.includes(query);
      })
      .sort((a, b) => {
        const aDone = a.status === 'Done' ? 1 : 0;
        const bDone = b.status === 'Done' ? 1 : 0;
        if (aDone !== bDone) return aDone - bDone;
        return b.id - a.id;
      });

    depPicker.innerHTML = candidates.length > 0
      ? candidates.slice(0, 80).map(t => {
          const checked = selectedDepIds.has(t.id) ? 'checked' : '';
          return `
            <label class="picker-row">
              <input type="checkbox" value="${t.id}" ${checked} />
              <span class="status-badge st-${esc(t.status)}">${esc(STATUS_LABELS[t.status] || t.status)}</span>
              <span class="task-key task-key-sm">#${t.id}</span>
              <span class="picker-text">${esc(t.title)}</span>
            </label>
          `;
        }).join('')
      : '<span class="task-id" style="padding:4px;">无匹配的前置工单</span>';

    depPicker.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach(cb => {
      cb.onchange = () => {
        const id = Number(cb.value);
        if (cb.checked) selectedDepIds.add(id);
        else selectedDepIds.delete(id);
        renderDependencyPicker();
      };
    });
  };

  inAdapter.onchange = () => {
    userTouchedModel = true;
    followDefaultModel = false;
    selectedTierKey = null;
    const nextAdapter = inAdapter.value;
    const currentModel = modelSelector?.getValue() || '';
    const nextOptions = currentBoard?.modelsByAdapter?.[nextAdapter] || [];
    const stillMatches = nextOptions.some(o => o.modelId.toLowerCase() === currentModel.toLowerCase());
    populateModelSelect(nextAdapter, stillMatches ? currentModel : (nextOptions[0]?.modelId || currentModel));
  };

  inPreset.onchange = () => {
    userTouchedPreset = true;
  };

  inMode.onchange = () => {
    userTouchedMode = true;
    void syncWorkflowSection(true);
  };

  inWorkflowId.onchange = () => {
    userTouchedWorkflow = true;
    workflowInputValues = {};
    void syncWorkflowSection(false, inWorkflowId.value);
  };

  inParent.onchange = () => {
    if (!editingTask && currentBoard) {
      applyInheritedTagDefaults(currentBoard.snapshot?.tags || []);
    }
  };

  depSearchInput.oninput = renderDependencyPicker;
  depShowDone.onchange = renderDependencyPicker;

  const populateCommon = (boardState: BoardPayload, selfId: number | null, selectedParentId: number | null, selectedAdapter: string, selectedModel: string, selectedPreset: string) => {
    currentBoard = boardState;
    inAdapter.innerHTML = (boardState.adapters || [])
      .map(a => `<option value="${esc(a.name)}">${esc(a.displayName || a.name)} (${a.isAvailable ? '就绪' : '未连'})</option>`)
      .join('');
    inAdapter.value = selectedAdapter;

    const presets = [...new Set(['default', ...(boardState.config?.verifyPresets || []), 'skip'])];
    inPreset.innerHTML = presets
      .map(p => `<option value="${esc(p)}">${p === 'default' ? '默认验证' : p === 'skip' ? '跳过验证' : esc(p)}</option>`)
      .join('');
    inPreset.value = presets.includes(selectedPreset) ? selectedPreset : 'default';

    const parentCandidates = (boardState.snapshot?.tasks || []).filter(t => !t.isArchived && t.id !== selfId && t.status !== 'Cancelled');
    inParent.innerHTML = [
      '<option value="">（无父工单 / 顶层工单）</option>',
      ...parentCandidates.map(t => `<option value="${t.id}">#${t.id} [${esc(STATUS_LABELS[t.status] || t.status)}] ${esc(t.title)}</option>`)
    ].join('');
    inParent.value = selectedParentId ? String(selectedParentId) : '';

    populateModelSelect(selectedAdapter, selectedModel);
    depSearchInput.value = '';
    depShowDone.checked = false;
    renderTagPicker();
    renderDependencyPicker();
  };

  const openCreate = (
    boardState: BoardPayload,
    presetParentId: number | null = null,
    prefill?: { title?: string; description?: string }
  ) => {
    editingTask = null;
    userTouchedModel = false;
    userTouchedPreset = false;
    userTouchedWalkthrough = false;
    userTouchedMode = false;
    userTouchedWorkflow = false;
    followDefaultModel = true;
    selectedTierKey = null;
    selectedDepIds = new Set();
    selectedTagIds = new Set();
    draftAttachments = [];
    newlyUploadedIds = new Set();
    uploadingCount = 0;
    workflowInputSpecs = [];
    workflowInputValues = {};

    titleEl.textContent = presetParentId ? `派发子工单（父工单 #${presetParentId}）` : '新建工单';
    submitBtn.textContent = '创建工单';
    inPublishWrap.classList.remove('hidden');

    form.reset();
    inPriority.value = '50';
    inMode.value = 'AutoImplement';
    inMode.disabled = false;
    inWorkflowId.disabled = false;
    inWorkflowId.innerHTML = '<option value="">— 请选择工作流模板 —</option>';
    inWorkflowId.value = '';
    inAutoMerge.value = boardState.config.autoMergeByDefault ? 'true' : 'false';
    inRequireWalkthrough.checked = presetParentId ? false : Boolean(boardState.config.requireWalkthroughByDefault);
    inPublish.checked = true;

    populateCommon(
      boardState,
      null,
      presetParentId,
      resolveDefaultAdapterName(boardState),
      boardState.config.defaultModel || 'pro',
      'default'
    );
    void syncWorkflowSection(false, '');
    renderTaskAttachments();
    if (prefill?.title) {
      inTitle.value = prefill.title;
    }
    if (prefill?.description) {
      inDesc.value = prefill.description;
    }
    initialFormSnapshot = captureFormSnapshot();
    openModal('taskModal', { focusSelector: '#inTitle' });
  };

  const openEdit = (boardState: BoardPayload, task: TaskItem, initialAttachments?: TaskAttachment[]) => {
    editingTask = task;
    userTouchedModel = false;
    userTouchedPreset = true;
    userTouchedWalkthrough = true;
    userTouchedMode = true;
    userTouchedWorkflow = Boolean(task.workflowId);
    workflowInputSpecs = [];
    workflowInputValues = task.workflowInputs ? { ...task.workflowInputs } : {};
    followDefaultModel = task.modelSource === 'default';
    selectedTierKey = task.modelSource?.startsWith('tier:')
      ? normalizeTierKey(task.modelSource.slice('tier:'.length))
      : null;
    selectedDepIds = new Set(task.dependencyIds || []);
    selectedTagIds = new Set(task.tagIds || []);
    draftAttachments = initialAttachments ? [...initialAttachments] : [];
    newlyUploadedIds = new Set();
    uploadingCount = 0;

    titleEl.textContent = `编辑工单 #${task.id} · r${task.revision ?? 1}`;
    submitBtn.textContent = '保存修改';
    inPublishWrap.classList.add('hidden');

    inTitle.value = task.title;
    inDesc.value = task.description;
    inPriority.value = String(task.priority);
    const hasModeOption = Array.from(inMode.options).some(opt => opt.value === task.executionMode);
    if (!hasModeOption && task.executionMode) {
      const opt = document.createElement('option');
      opt.value = task.executionMode;
      opt.textContent = task.executionMode;
      opt.hidden = true;
      inMode.appendChild(opt);
    }
    inMode.value = task.executionMode || 'AutoImplement';
    const initialWfId = task.workflowId || '';
    inWorkflowId.innerHTML = initialWfId
      ? `<option value="">— 请选择工作流模板 —</option><option value="${esc(initialWfId)}">${esc(initialWfId)}</option>`
      : '<option value="">— 请选择工作流模板 —</option>';
    inWorkflowId.value = initialWfId;
    inAutoMerge.value = task.autoMerge ? 'true' : 'false';
    inRequireWalkthrough.checked = Boolean(task.requireWalkthrough);

    populateCommon(
      boardState,
      task.id,
      task.parentTaskId ?? null,
      task.adapterName,
      task.model,
      task.verifyPreset
    );
    void syncWorkflowSection(true, initialWfId);
    renderTaskAttachments();
    initialFormSnapshot = captureFormSnapshot();
    openModal('taskModal', { focusSelector: '#inTitle' });

    if (!initialAttachments) {
      const targetId = task.id;
      void transport.getTask(targetId).then(res => {
        if (editingTask?.id === targetId && res?.detail?.attachments) {
          const addedByUser = draftAttachments.filter(a => newlyUploadedIds.has(a.id));
          draftAttachments = [...res.detail.attachments, ...addedByUser];
          renderTaskAttachments();
          initialFormSnapshot = captureFormSnapshot();
        }
      }).catch(() => {});
    }
  };

  const cleanupUnsavedUploads = () => {
    const ids = [...newlyUploadedIds];
    newlyUploadedIds.clear();
    for (const id of ids) {
      void transport.deleteAttachment(id).catch(() => {});
    }
  };

  const close = () => {
    cleanupUnsavedUploads();
    modelSelector?.destroy();
    modelSelector = null;
    closeModal('taskModal');
    editingTask = null;
    draftAttachments = [];
  };

  registerModal({
    id: 'taskModal',
    onClose: close,
    hasUnsavedChanges,
    unsavedMessage: '工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）'
  });

  document.getElementById('closeTaskModalBtn')!.onclick = close;
  document.getElementById('cancelTaskModalBtn')!.onclick = close;

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    void (async () => {
      try {
        const adapterName = inAdapter.value;
        const resolvedModel = modelSelector?.getValue() || '';
        const isManualMode = inMode.value === 'Manual';
        const isCustomModel = Boolean(modelSelector?.isCustomValue());
        const shouldSaveCustom = Boolean(modelSelector?.shouldSaveCustom());
        if (!isManualMode && !resolvedModel) {
          showToast('请选择或输入有效的模型 ID');
          return;
        }

        if (!isManualMode && isCustomModel && shouldSaveCustom) {
          await transport.saveModel(adapterName, resolvedModel, resolvedModel, '开单时保存的自定义模型');
        }

        if (uploadingCount > 0) {
          showToast('请等待附件上传完成后再提交');
          return;
        }

        const parentRaw = inParent.value;
        const parentTaskId = parentRaw ? Number(parentRaw) : undefined;
        const attachmentIds = draftAttachments.map(a => a.id);
        const lockedWorkflow = isWorkflowLocked();
        if (inMode.value === 'Workflow' && !inWorkflowId.value && !lockedWorkflow) {
          showToast('选择工作流编排模式时必须指定工作流模板');
          return;
        }
        let normalizedWorkflowInputs: Record<string, string> | undefined;
        if (!lockedWorkflow && inMode.value === 'Workflow' && inWorkflowId.value) {
          const collectedInputs = {
            ...workflowInputValues,
            ...collectWorkflowInputValues(inWorkflowInputsHost)
          };
          for (const spec of workflowInputSpecs) {
            if (spec.required && !(collectedInputs[spec.name] ?? '').trim()) {
              showToast(`请填写工作流必填参数：${spec.name}`);
              return;
            }
          }
          normalizedWorkflowInputs = normalizeWorkflowInputsForSubmit(collectedInputs);
        }
        const payload: Record<string, unknown> = {
          title: inTitle.value.trim(),
          description: inDesc.value.trim(),
          priority: Number(inPriority.value),
          executionMode: inMode.value,
          autoMerge: inAutoMerge.value === 'true',
          requireWalkthrough: inRequireWalkthrough.checked,
          verifyPreset: inPreset.value,
          dependencyIds: [...selectedDepIds],
          tagIds: [...selectedTagIds],
          attachmentIds
        };

        if (editingTask) {
          if (lockedWorkflow || isExecutionModeLocked()) {
            delete payload.executionMode;
          } else if (inMode.value === 'Workflow' && inWorkflowId.value) {
            payload.workflowId = inWorkflowId.value;
            if (normalizedWorkflowInputs) {
              payload.workflowInputs = normalizedWorkflowInputs;
            } else if (editingTask.workflowInputs && Object.keys(editingTask.workflowInputs).length > 0) {
              payload.clearWorkflowInputs = true;
            }
          } else {
            if (editingTask.workflowId) {
              payload.clearWorkflowId = true;
            }
            if (editingTask.workflowInputs && Object.keys(editingTask.workflowInputs).length > 0) {
              payload.clearWorkflowInputs = true;
            }
          }
          if (userTouchedModel) {
            if (followDefaultModel) {
              payload.useDefaultModel = true;
            } else if (selectedTierKey) {
              payload.adapterName = 'auto';
              payload.model = selectedTierKey;
            } else {
              payload.adapterName = adapterName;
              payload.model = resolvedModel;
            }
          }
          if (parentTaskId) {
            payload.parentTaskId = parentTaskId;
          } else {
            payload.clearParentTaskId = true;
          }
          // 运行中 AI 工单不能编辑依赖；人工参与工单在待人工处理阶段允许调整前置依赖
          const canEditDeps = ['Draft', 'Blocked', 'Queued', 'Failed'].includes(editingTask.status)
            || (editingTask.executionMode === 'Manual' && editingTask.status === 'Waiting' && editingTask.waitKind === 'HumanAction');
          if (!canEditDeps) {
            delete payload.dependencyIds;
          }
          if (typeof editingTask.revision === 'number' && editingTask.revision > 0) {
            payload.expectedRevision = editingTask.revision;
          }
          await transport.updateTask(editingTask.id, payload);
          newlyUploadedIds.clear();
          showToast(`工单 #${editingTask.id} 已保存修改`);
        } else {
          if (followDefaultModel) {
            // 未显式指定模型时留空，由后端按默认配置解析并标记 modelSource="default"
          } else if (selectedTierKey) {
            payload.adapterName = 'auto';
            payload.model = selectedTierKey;
          } else if (userTouchedModel) {
            payload.adapterName = adapterName;
            payload.model = resolvedModel;
          }
          if (parentTaskId) payload.parentTaskId = parentTaskId;
          if (inMode.value === 'Workflow' && inWorkflowId.value) {
            payload.workflowId = inWorkflowId.value;
            if (normalizedWorkflowInputs) {
              payload.workflowInputs = normalizedWorkflowInputs;
            }
          }
          payload.publishImmediately = inPublish.checked;
          const created = await transport.createTask(payload);
          newlyUploadedIds.clear();
          showToast(`已创建工单 #${created.id}`);
        }

        close();
        await onSaved();
      } catch (err) {
        const handled = await handleStaleRevisionConflict(err, {
          actionLabel: editingTask ? `保存工单 #${editingTask.id}` : '保存工单',
          onRefresh: async () => {
            close();
            await onSaved();
          }
        });
        if (!handled) {
          showToast(`操作失败：${(err as Error).message}`);
        }
      }
    })();
  });

  const refresh = (boardState: BoardPayload) => {
    currentBoard = boardState;
    if (!modal.classList.contains('hidden')) {
      modelSelector?.setState({ boardState });
      renderTierBar();
    }
  };

  return { openCreate, openEdit, refresh, close };
}
