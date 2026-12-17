import type { BoardTransport } from '../transport';
import type { BoardPayload, ScheduledTaskItem, WorkflowInputSpec, WorkflowLibrarySummary } from '../types';
import { STATUS_LABELS, buildFlatTagTree, describePrecheckOutcome, esc, formatTime, resolveDefaultAdapterName, showToast } from '../utils';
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
import {
  mountModelSelector,
  renderTierShortcutBar,
  type ModelSelectorController
} from './modelSelector';

export interface ScheduleModalController {
  open(boardState: BoardPayload): void;
  refresh(boardState: BoardPayload): void;
}

export function createScheduleModal(
  transport: BoardTransport,
  onChanged: () => Promise<void>,
  onJumpTask: (taskId: number) => void,
  onOpenUserConfig?: () => void
): ScheduleModalController {
  const modal = document.getElementById('scheduleModal')!;
  const listEl = document.getElementById('scheduleList')!;
  const form = document.getElementById('scheduleForm') as HTMLFormElement;
  const formTitle = document.getElementById('scheduleFormTitle')!;

  const inName = document.getElementById('schName') as HTMLInputElement;
  const inKind = document.getElementById('schKind') as HTMLSelectElement;
  const intervalWrap = document.getElementById('schIntervalWrap')!;
  const cronWrap = document.getElementById('schCronWrap')!;
  const inInterval = document.getElementById('schIntervalMinutes') as HTMLInputElement;
  const inCron = document.getElementById('schCronExpr') as HTMLInputElement;
  const inCronPreset = document.getElementById('schCronPreset') as HTMLSelectElement;
  const inPrecheckCommand = document.getElementById('schPrecheckCommand') as HTMLTextAreaElement;
  const inPrecheckTimeout = document.getElementById('schPrecheckTimeout') as HTMLInputElement;
  const inTitleTpl = document.getElementById('schTitleTemplate') as HTMLInputElement;
  const inDesc = document.getElementById('schDesc') as HTMLTextAreaElement;
  const inPriority = document.getElementById('schPriority') as HTMLInputElement;
  const inMode = document.getElementById('schMode') as HTMLSelectElement;
  const schWorkflowWrap = document.getElementById('schWorkflowWrap')!;
  const inWorkflowId = document.getElementById('schWorkflowId') as HTMLSelectElement;
  const inWorkflowMeta = document.getElementById('schWorkflowMeta')!;
  const inWorkflowInputsHost = document.getElementById('schWorkflowInputsHost')!;
  const inAutoMerge = document.getElementById('schAutoMerge') as HTMLSelectElement;
  const tierShortcutHost = document.getElementById('schTierShortcutHost')!;
  const inAdapter = document.getElementById('schAdapter') as HTMLSelectElement;
  const inModelHost = document.getElementById('schModelSelectorHost')!;
  const inPreset = document.getElementById('schPreset') as HTMLSelectElement;
  const tagPickerEl = document.getElementById('schTagPicker')!;
  const inEnabled = document.getElementById('schEnabled') as HTMLInputElement;
  const inPublish = document.getElementById('schPublish') as HTMLInputElement;

  let currentBoard: BoardPayload | null = null;
  let editingScheduleId: number | null = null;
  let selectedTagIds = new Set<number>();
  let modelSelector: ModelSelectorController | null = null;
  let workflowCatalog: WorkflowLibrarySummary[] = [];
  let workflowInputSpecs: WorkflowInputSpec[] = [];
  let workflowInputValues: Record<string, string> = {};
  let workflowLoadSeq = 0;

  const syncKindVisibility = () => {
    const isCron = inKind.value === 'Cron';
    intervalWrap.classList.toggle('hidden', isCron);
    cronWrap.classList.toggle('hidden', !isCron);
  };

  const syncWorkflowSection = async (explicitWorkflowId?: string | null, preserveInputs = true) => {
    try {
      const isWorkflowMode = inMode.value === 'Workflow';
      schWorkflowWrap.classList.toggle('hidden', !isWorkflowMode);
      if (!isWorkflowMode) {
        inWorkflowMeta.textContent = '';
        inWorkflowInputsHost.classList.add('hidden');
        inWorkflowInputsHost.innerHTML = '';
        return;
      }

      const seq = ++workflowLoadSeq;
      workflowInputValues = preserveInputs
        ? { ...workflowInputValues, ...collectWorkflowInputValues(inWorkflowInputsHost) }
        : {};
      const currentValue = explicitWorkflowId !== undefined ? (explicitWorkflowId || '') : inWorkflowId.value;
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
      inWorkflowInputsHost.innerHTML = renderDynamicWorkflowInputsHtml(workflowInputSpecs, workflowInputValues, false, 'sch');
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
        model: modelSelector?.getValue() || ''
      },
      {
        onSelectTier: (tierKey, summary) => {
          if (inAdapter.value === 'auto') {
            populateModelsForAdapter('auto', tierKey);
          } else if (summary.isConfigured) {
            const matchedAdapter = (currentBoard?.adapters || []).find(a => a.name.toLowerCase() === summary.adapterName.toLowerCase());
            if (matchedAdapter) {
              inAdapter.value = matchedAdapter.name;
            }
            populateModelsForAdapter(inAdapter.value, summary.model);
          } else {
            populateModelsForAdapter(inAdapter.value, tierKey);
            showToast(`${tierKey.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);
          }
          renderTierBar();
        },
        onOpenTierConfig: onOpenUserConfig
      }
    );
  };

  const populateModelsForAdapter = (adapterName: string, preferredModel?: string) => {
    if (!currentBoard) return;
    const isAuto = adapterName === 'auto';
    const effectiveAdapter = isAuto ? resolveDefaultAdapterName(currentBoard) : adapterName;
    const models = currentBoard.modelsByAdapter?.[effectiveAdapter] || [];
    const fallbackModel = preferredModel
      ?? (isAuto ? 'flash' : (currentBoard.config.defaultModel || models[0]?.modelId || 'pro'));

    if (!modelSelector) {
      modelSelector = mountModelSelector(inModelHost, {
        transport,
        boardState: currentBoard,
        adapterName,
        value: fallbackModel,
        allowEmpty: false,
        includeTierOptions: isAuto,
        allowCustom: true,
        onChange: () => renderTierBar()
      });
    } else {
      modelSelector.setState({
        boardState: currentBoard,
        adapterName,
        value: fallbackModel,
        includeTierOptions: isAuto
      });
    }
    renderTierBar();
  };

  const populateSelectors = (preferredAdapter?: string, preferredModel?: string, preferredPreset?: string) => {
    if (!currentBoard) return;
    const defaultAdapter = resolveDefaultAdapterName(currentBoard);
    const adapters = currentBoard.adapters || [];
    const adapterOptions = [
      `<option value="auto">自动（跟随用户档位 / 默认环境：${esc(defaultAdapter)}）</option>`,
      ...adapters.map(a => `<option value="${esc(a.name)}">${esc(a.displayName || a.name)} (${a.isAvailable ? '就绪' : '未连'})</option>`)
    ];
    if (preferredAdapter && preferredAdapter !== 'auto' && !adapters.some(a => a.name === preferredAdapter)) {
      adapterOptions.push(`<option value="${esc(preferredAdapter)}">${esc(preferredAdapter)}</option>`);
    }
    inAdapter.innerHTML = adapterOptions.join('');
    const chosenAdapter = preferredAdapter || defaultAdapter;
    inAdapter.value = chosenAdapter;

    populateModelsForAdapter(chosenAdapter, preferredModel);

    const presets = [...new Set(['default', ...(currentBoard.config?.verifyPresets || []), 'skip'])];
    inPreset.innerHTML = presets
      .map(p => `<option value="${esc(p)}">${p === 'default' ? '默认验证' : p === 'skip' ? '跳过验证' : esc(p)}</option>`)
      .join('');
    inPreset.value = preferredPreset || 'default';

    const flatTags = buildFlatTagTree(currentBoard.snapshot?.tags || []);
    if (flatTags.length === 0) {
      tagPickerEl.innerHTML = '<div class="empty-col">暂无标签</div>';
      return;
    }

    tagPickerEl.innerHTML = flatTags.map(({ tag, depth }) => `
      <label class="picker-row" style="padding-left:${depth * 14 + 4}px;">
        <input type="checkbox" data-sch-tag="${tag.id}" ${selectedTagIds.has(tag.id) ? 'checked' : ''} />
        <span class="color-dot" style="background:${esc(tag.color)};"></span>
        <span class="picker-text">${esc(tag.name)}</span>
      </label>
    `).join('');

    tagPickerEl.querySelectorAll<HTMLInputElement>('[data-sch-tag]').forEach(cb => {
      cb.onchange = () => {
        const id = Number(cb.dataset.schTag);
        if (cb.checked) selectedTagIds.add(id);
        else selectedTagIds.delete(id);
      };
    });
  };

  const resetForm = () => {
    editingScheduleId = null;
    selectedTagIds = new Set<number>();
    formTitle.textContent = '新建定时任务';
    form.reset();
    inKind.value = 'Interval';
    inInterval.value = '60';
    inCron.value = '0 9 * * *';
    inCronPreset.value = '';
    inPrecheckCommand.value = '';
    inPrecheckTimeout.value = '0';
    inPriority.value = '50';
    inMode.value = 'AutoImplement';
    inWorkflowId.innerHTML = '<option value="">— 请选择工作流模板 —</option>';
    inWorkflowId.value = '';
    workflowInputSpecs = [];
    workflowInputValues = {};
    inAutoMerge.value = currentBoard?.config.autoMergeByDefault === false ? 'false' : 'true';
    inEnabled.checked = true;
    inPublish.checked = true;
    syncKindVisibility();
    void syncWorkflowSection('', false);
    populateSelectors();
  };

  const startEdit = (item: ScheduledTaskItem) => {
    editingScheduleId = item.id;
    selectedTagIds = new Set<number>(item.tagIds || []);
    formTitle.textContent = `编辑定时任务 #${item.id}：${item.name}`;
    inName.value = item.name;
    inKind.value = item.scheduleKind;
    inInterval.value = String(item.intervalMinutes || 60);
    inCron.value = item.cronExpression || '0 9 * * *';
    inCronPreset.value = '';
    inPrecheckCommand.value = item.precheckCommand || '';
    inPrecheckTimeout.value = String(typeof item.precheckTimeoutSeconds === 'number' && item.precheckTimeoutSeconds >= 0 ? item.precheckTimeoutSeconds : 0);
    inTitleTpl.value = item.taskTitleTemplate;
    inDesc.value = item.taskDescription || '';
    inPriority.value = String(item.priority);
    if (!Array.from(inMode.options).some(opt => opt.value === item.executionMode) && item.executionMode) {
      const opt = document.createElement('option');
      opt.value = item.executionMode;
      opt.textContent = item.executionMode;
      opt.hidden = true;
      inMode.appendChild(opt);
    }
    inMode.value = item.executionMode || 'AutoImplement';
    const initialWfId = item.workflowId || '';
    inWorkflowId.innerHTML = initialWfId
      ? `<option value="">— 请选择工作流模板 —</option><option value="${esc(initialWfId)}">${esc(initialWfId)}</option>`
      : '<option value="">— 请选择工作流模板 —</option>';
    inWorkflowId.value = initialWfId;
    inAutoMerge.value = item.autoMerge ? 'true' : 'false';
    inEnabled.checked = item.enabled;
    inPublish.checked = item.publishImmediately;
    workflowInputValues = item.workflowInputs ? { ...item.workflowInputs } : {};
    syncKindVisibility();
    void syncWorkflowSection(initialWfId, true);
    populateSelectors(item.adapterName, item.model, item.verifyPreset);
  };

  const describeRule = (item: ScheduledTaskItem): string => {
    if (item.scheduleKind === 'Cron') {
      return `Cron: ${item.cronExpression || '-'}`;
    }
    const mins = item.intervalMinutes;
    if (mins % 1440 === 0) return `每 ${mins / 1440} 天`;
    if (mins % 60 === 0) return `每 ${mins / 60} 小时`;
    return `每 ${mins} 分钟`;
  };

  const renderPrecheckSection = (item: ScheduledTaskItem): string => {
    const hasPrecheckConfig = Boolean(item.precheckCommand && item.precheckCommand.trim());
    const hasPrecheckState = item.lastPrecheckOutcome && item.lastPrecheckOutcome !== 'None';
    if (!hasPrecheckConfig && !hasPrecheckState && (item.healthySkipCount || 0) <= 0) {
      return '';
    }

    const meta = describePrecheckOutcome(item.lastPrecheckOutcome);
    const timeoutText = item.precheckTimeoutSeconds > 0 ? `${item.precheckTimeoutSeconds}s` : '不限时';
    const checkedTimeHtml = item.lastPrecheckAtUtc
      ? `<span class="text-muted">最近检查：${esc(formatTime(item.lastPrecheckAtUtc))}</span>`
      : '';
    const cmdHtml = hasPrecheckConfig
      ? `<div class="schedule-precheck-cmd" title="${esc(item.precheckCommand)}">命令 (${timeoutText})：${esc(item.precheckCommand)}</div>`
      : '';
    const summaryHtml = item.lastPrecheckSummary
      ? `<div class="schedule-precheck-summary" title="${esc(item.lastPrecheckSummary)}">${esc(item.lastPrecheckSummary)}</div>`
      : '';

    return `
      <div class="schedule-precheck-box ${meta.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${meta.tagClass}">${esc(meta.label)}</span>
            <span class="tag">健康跳过 ${item.healthySkipCount || 0} 次</span>
          </span>
          ${checkedTimeHtml}
        </div>
        ${cmdHtml}
        ${summaryHtml}
      </div>
    `;
  };

  const renderList = () => {
    if (!currentBoard) return;
    const schedules = currentBoard.snapshot?.scheduledTasks || [];
    if (schedules.length === 0) {
      listEl.innerHTML = '<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';
      return;
    }

    listEl.innerHTML = schedules.map(item => {
      const lastStatusText = item.lastTaskStatus ? (STATUS_LABELS[item.lastTaskStatus] || item.lastTaskStatus) : '已移除';
      const isBlocking = Boolean(item.lastTaskId && item.lastTaskStatus && !['Done', 'Cancelled'].includes(item.lastTaskStatus));
      const hasPrecheck = Boolean(item.precheckCommand && item.precheckCommand.trim());
      const precheckOutcomeMeta = describePrecheckOutcome(item.lastPrecheckOutcome);
      const lastTaskHtml = item.lastTaskId
        ? `<button type="button" class="link-chip" data-jump-sch-task="${item.lastTaskId}">上次工单 #${item.lastTaskId} [${esc(lastStatusText)}]</button>`
        : '<span class="task-id">尚未触发建单</span>';

      const precheckSectionHtml = renderPrecheckSection(item);
      const warningBanner = item.hasOverlapWarning
        ? `
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${esc(item.overlapWarningMessage || '检测到上次工单未完成，已跳过本次触发。')}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${item.lastTaskId ? `<button type="button" class="btn btn-sm" data-jump-sch-task="${item.lastTaskId}">查看阻塞工单 #${item.lastTaskId}</button>` : ''}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${item.id}">消除警告</button>
            </div>
          </div>
        `
        : '';

      const precheckBadgeHtml = hasPrecheck || (item.lastPrecheckOutcome && item.lastPrecheckOutcome !== 'None')
        ? `<span class="tag ${precheckOutcomeMeta.tagClass}">${esc(precheckOutcomeMeta.label)}</span>`
        : '';
      const skipCounterText = hasPrecheck || (item.healthySkipCount || 0) > 0
        ? ` · 健康跳过 ${item.healthySkipCount || 0} 次`
        : '';

      return `
        <div class="schedule-card ${item.hasOverlapWarning || item.lastPrecheckOutcome === 'Failed' ? 'schedule-card-warn' : ''}">
          <div class="card-top">
            <div>
              <strong>${esc(item.name)}</strong>
              <span class="tag ${item.enabled ? 'tag-hash' : ''}">${item.enabled ? '运行中' : '已停用'}</span>
              <span class="tag tag-schedule">${esc(describeRule(item))}</span>
              ${item.executionMode === 'Workflow' || item.workflowId ? `<span class="tag tag-wf">WF:${esc(formatShortWorkflowRef(item.workflowId) || 'Workflow')}</span>` : ''}
              ${precheckBadgeHtml}
              ${!hasPrecheck && isBlocking ? '<span class="tag tag-warn">上个工单进行中</span>' : ''}
            </div>
            <span class="task-id">#${item.id} · 建单 ${item.triggerCount} 次${skipCounterText}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${esc(item.taskTitleTemplate)} · ${esc(item.model)} · P${item.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${item.enabled ? esc(formatTime(item.nextRunAtUtc)) : '已停用'}</strong>
            ${item.lastTriggeredAtUtc ? ` · 上次建单：${esc(formatTime(item.lastTriggeredAtUtc))}` : ''}
          </div>
          ${precheckSectionHtml}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${lastTaskHtml}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${item.id}" data-next-enabled="${item.enabled ? 'false' : 'true'}">${item.enabled ? '停用' : '启用'}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${item.id}">${hasPrecheck ? '立即体检' : '立即触发'}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${item.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${item.id}">删除</button>
            </div>
          </div>
          ${warningBanner}
        </div>
      `;
    }).join('');

    const byId = new Map(schedules.map(s => [s.id, s]));

    listEl.querySelectorAll<HTMLButtonElement>('[data-jump-sch-task]').forEach(btn => {
      btn.onclick = () => {
        closeModal('scheduleModal');
        onJumpTask(Number(btn.dataset.jumpSchTask));
      };
    });

    listEl.querySelectorAll<HTMLButtonElement>('[data-toggle-sch]').forEach(btn => {
      btn.onclick = () => {
        const id = Number(btn.dataset.toggleSch);
        const nextEnabled = btn.dataset.nextEnabled === 'true';
        void (async () => {
          try {
            await transport.toggleSchedule(id, nextEnabled);
            showToast(nextEnabled ? '定时任务已启用' : '定时任务已停用');
            await onChanged();
          } catch (err) {
            showToast(`切换失败：${(err as Error).message}`);
          }
        })();
      };
    });

    listEl.querySelectorAll<HTMLButtonElement>('[data-trigger-sch]').forEach(btn => {
      btn.onclick = () => {
        const id = Number(btn.dataset.triggerSch);
        const origText = btn.textContent || '立即触发';
        btn.disabled = true;
        btn.textContent = '执行中…';
        void (async () => {
          try {
            const res = await transport.triggerScheduleNow(id);
            showToast(res.message || (res.created ? '已触发创建工单' : '检查完成'));
            await onChanged();
          } catch (err) {
            showToast(`触发失败：${(err as Error).message}`);
          } finally {
            btn.disabled = false;
            btn.textContent = origText;
          }
        })();
      };
    });

    listEl.querySelectorAll<HTMLButtonElement>('[data-clear-sch-warn]').forEach(btn => {
      btn.onclick = () => {
        const id = Number(btn.dataset.clearSchWarn);
        void (async () => {
          try {
            await transport.clearScheduleWarning(id);
            showToast('警告标识已消除');
            await onChanged();
          } catch (err) {
            showToast(`消除失败：${(err as Error).message}`);
          }
        })();
      };
    });

    listEl.querySelectorAll<HTMLButtonElement>('[data-edit-sch]').forEach(btn => {
      btn.onclick = () => {
        const item = byId.get(Number(btn.dataset.editSch));
        if (item) startEdit(item);
      };
    });

    listEl.querySelectorAll<HTMLButtonElement>('[data-del-sch]').forEach(btn => {
      btn.onclick = () => {
        const id = Number(btn.dataset.delSch);
        void (async () => {
          try {
            await transport.deleteSchedule(id);
            showToast('定时任务已删除');
            if (editingScheduleId === id) resetForm();
            await onChanged();
          } catch (err) {
            showToast(`删除失败：${(err as Error).message}`);
          }
        })();
      };
    });
  };

  inKind.onchange = syncKindVisibility;
  inMode.onchange = () => {
    void syncWorkflowSection(undefined, true);
  };
  inWorkflowId.onchange = () => {
    workflowInputValues = {};
    void syncWorkflowSection(inWorkflowId.value, false);
  };
  inAdapter.onchange = () => {
    const nextAdapter = inAdapter.value;
    const curModel = modelSelector?.getValue() || '';
    const nextEffective = nextAdapter === 'auto' ? resolveDefaultAdapterName(currentBoard) : nextAdapter;
    const nextModels = currentBoard?.modelsByAdapter?.[nextEffective] || [];
    const keepModel = nextAdapter === 'auto' || nextModels.some(m => m.modelId.toLowerCase() === curModel.toLowerCase());
    populateModelsForAdapter(nextAdapter, keepModel ? curModel : (nextModels[0]?.modelId || curModel));
  };
  inCronPreset.onchange = () => {
    if (inCronPreset.value) {
      inCron.value = inCronPreset.value;
    }
  };

  const closeSchedule = () => {
    modelSelector?.destroy();
    modelSelector = null;
    closeModal('scheduleModal');
  };

  registerModal({
    id: 'scheduleModal',
    onClose: closeSchedule
  });
  document.getElementById('closeScheduleModalBtn')!.onclick = closeSchedule;
  document.getElementById('resetScheduleFormBtn')!.onclick = () => resetForm();

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    void (async () => {
      try {
        if (inMode.value === 'Workflow' && !inWorkflowId.value) {
          showToast('选择工作流编排模式时请选择工作流模板');
          return;
        }
        let normalizedWorkflowInputs: Record<string, string> | undefined;
        if (inMode.value === 'Workflow' && inWorkflowId.value) {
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
        const precheckCommand = inPrecheckCommand.value.trim();
        const parsedTimeout = Number(inPrecheckTimeout.value);
        const precheckTimeoutSeconds = Number.isFinite(parsedTimeout) && inPrecheckTimeout.value.trim() !== ''
          ? Math.max(0, Math.round(parsedTimeout))
          : 0;

        const payload: Record<string, unknown> = {
          name: inName.value.trim(),
          enabled: inEnabled.checked,
          scheduleKind: inKind.value,
          intervalMinutes: Number(inInterval.value) || 60,
          cronExpression: inKind.value === 'Cron' ? inCron.value.trim() : null,
          taskTitleTemplate: inTitleTpl.value.trim(),
          taskDescription: inDesc.value.trim(),
          priority: Number(inPriority.value) || 50,
          executionMode: inMode.value,
          workflowId: inMode.value === 'Workflow' ? inWorkflowId.value : null,
          clearWorkflowId: editingScheduleId !== null && inMode.value !== 'Workflow',
          ...(inMode.value === 'Workflow' && normalizedWorkflowInputs ? { workflowInputs: normalizedWorkflowInputs } : {}),
          clearWorkflowInputs: editingScheduleId !== null && (inMode.value !== 'Workflow' || !normalizedWorkflowInputs),
          autoMerge: inAutoMerge.value === 'true',
          adapterName: inAdapter.value,
          model: modelSelector?.getValue() || 'pro',
          verifyPreset: inPreset.value,
          tagIds: [...selectedTagIds],
          publishImmediately: inPublish.checked,
          precheckCommand: precheckCommand || null,
          clearPrecheckCommand: editingScheduleId !== null && !precheckCommand,
          precheckTimeoutSeconds
        };

        if (editingScheduleId !== null) {
          await transport.updateSchedule(editingScheduleId, payload);
          showToast('定时任务已更新');
        } else {
          await transport.createSchedule(payload);
          showToast('定时任务已创建');
        }

        resetForm();
        await onChanged();
      } catch (err) {
        showToast(`保存定时任务失败：${(err as Error).message}`);
      }
    })();
  });

  return {
    open(boardState: BoardPayload) {
      currentBoard = boardState;
      resetForm();
      renderList();
      openModal('scheduleModal', { focusSelector: '#schName' });
    },
    refresh(boardState: BoardPayload) {
      currentBoard = boardState;
      if (!modal.classList.contains('hidden')) {
        modelSelector?.setState({ boardState });
        renderTierBar();
        renderList();
      }
    }
  };
}
