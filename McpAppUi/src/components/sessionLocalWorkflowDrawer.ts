import type { BoardTransport } from '../transport';
import type {
  WorkflowAnalyticsPayload,
  WorkflowInputSpec,
  WorkflowLibrarySummary,
  WorkflowPendingApprovalPayload,
  WorkflowRunDetailPayload,
  WorkflowRunSummary,
  WorkflowValidatePayload
} from '../types';
import { confirmAction, copyTextWithToast, esc, formatTime, showToast } from '../utils';
import { closeModal, openModal, registerModal } from '../utils/modalManager';
import {
  collectWorkflowInputValues,
  formatShortWorkflowRef,
  getWorkflowRunStatusMeta,
  getWorkflowStepStatusMeta,
  loadWorkflowCatalog,
  loadWorkflowInputs,
  renderWorkflowOptionsHtml,
  renderWorkflowRoundAnalyticsHtml
} from '../utils/workflowUi';
import { buildDagFromPreview } from '../utils/dagLayout';
import { createWorkflowDagCanvas, type WorkflowDagCanvasController } from './workflowDagCanvas';

export interface SessionLocalDrawerController {
  open(presetWorkflowId?: string): Promise<void>;
  refreshBadge(): Promise<void>;
  refreshIfOpen(): Promise<void>;
  resetCaches(): void;
  close(): void;
}

function renderLocalInputsHtml(specs: WorkflowInputSpec[]): string {
  if (specs.length === 0) {
    return '<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>';
  }
  const rows = specs.map(spec => {
    const val = spec.defaultValue ?? '';
    const reqMark = spec.required ? ' <span style="color:var(--err);">*</span>' : '';
    const desc = spec.description ? `<span class="text-faint" style="font-size:11px;">${esc(spec.description)}</span>` : '';
    return `
      <label class="field">
        <span>${esc(spec.name)}${reqMark} <code class="text-faint">(${esc(spec.type || 'string')})</code></span>
        <input type="text" data-wf-input="${esc(spec.name)}" value="${esc(val)}" placeholder="${esc(spec.defaultValue ?? `输入 ${spec.name}`)}" />
        ${desc}
      </label>
    `;
  }).join('');
  return `<div class="wf-inputs-grid">${rows}</div>`;
}

export function createSessionLocalWorkflowDrawer(
  transport: BoardTransport,
  callbacks: {
    onCountsChanged?: (activeCount: number, approvalCount: number) => void;
    onOpenLibrary?: (workflowId?: string) => void;
  } = {}
): SessionLocalDrawerController {
  const modal = document.getElementById('sessionLocalModal')!;
  const closeBtn = document.getElementById('closeSessionLocalModalBtn') as HTMLButtonElement;
  const refreshBtn = document.getElementById('wfLocalRefreshBtn') as HTMLButtonElement;
  const activeOnlyCheckbox = document.getElementById('wfLocalActiveOnly') as HTMLInputElement;
  const toggleLaunchBtn = document.getElementById('wfLocalToggleLaunchBtn') as HTMLButtonElement;
  const launchWrapEl = document.getElementById('wfLocalLaunchWrap')!;
  const launchForm = document.getElementById('wfLocalLaunchForm') as HTMLFormElement;
  const launchWfSelect = document.getElementById('wfLocalLaunchWfId') as HTMLSelectElement;
  const launchWfMeta = document.getElementById('wfLocalLaunchMeta')!;
  const launchInputsHost = document.getElementById('wfLocalLaunchInputsHost')!;
  const launchSubmitBtn = document.getElementById('wfLocalLaunchSubmitBtn') as HTMLButtonElement;
  const runListEl = document.getElementById('wfLocalRunList')!;
  const detailHostEl = document.getElementById('wfLocalDetailHost')!;

  let runs: WorkflowRunSummary[] = [];
  let selectedRunId: string | null = null;
  let selectedDetail: WorkflowRunDetailPayload | null = null;
  let approvalCache = new Map<string, WorkflowPendingApprovalPayload>();
  let approvalErrorMap = new Map<string, string>();
  let approvalDraftByRun = new Map<string, string>();
  let analyticsCache = new Map<string, WorkflowAnalyticsPayload>();
  let analyticsErrorMap = new Map<string, string>();
  let previewCache = new Map<string, WorkflowValidatePayload>();
  let launchCatalog: WorkflowLibrarySummary[] = [];
  let launchInputSpecs: WorkflowInputSpec[] = [];
  let launchSeq = 0;
  let localRuntimeCanvas: WorkflowDagCanvasController | null = null;
  let localWfViewMode: 'graph' | 'strip' = 'graph';

  const destroyLocalCanvas = () => {
    if (localRuntimeCanvas) {
      localRuntimeCanvas.destroy();
      localRuntimeCanvas = null;
    }
  };

  const getApprovalKey = (runId: string, detail?: WorkflowRunDetailPayload | null): string =>
    `${runId}:${detail?.run?.currentExecutionId || detail?.run?.currentStepId || ''}`;

  const clearApprovalCacheForRun = (runId: string): void => {
    const prefix = `${runId}:`;
    for (const key of [...approvalCache.keys()]) {
      if (key === runId || key.startsWith(prefix)) approvalCache.delete(key);
    }
    for (const key of [...approvalErrorMap.keys()]) {
      if (key === runId || key.startsWith(prefix)) approvalErrorMap.delete(key);
    }
  };

  const notifyCounts = (allRuns: WorkflowRunSummary[]) => {
    const activeCount = allRuns.filter(r => !r.isTerminal).length;
    const approvalCount = allRuns.filter(r => r.waitingApproval || r.status === 'WaitingApproval').length;
    callbacks.onCountsChanged?.(activeCount, approvalCount);
  };

  const syncLaunchInputs = async (explicitWorkflowId?: string) => {
    const seq = ++launchSeq;
    const wfId = explicitWorkflowId !== undefined ? explicitWorkflowId : launchWfSelect.value;
    try {
      launchCatalog = await loadWorkflowCatalog(transport, null);
    } catch {
      launchCatalog = [];
    }
    if (seq !== launchSeq) return;

    const compatible = launchCatalog.filter(w => (!w.kind || w.kind === 'Workflow') && !w.hasCommandVerify);
    launchWfSelect.innerHTML = renderWorkflowOptionsHtml(compatible, wfId, '— 选择可轻量运行的工作流 —');
    launchWfSelect.value = wfId;

    const matched = compatible.find(w => w.canonicalRef === wfId);
    launchWfMeta.textContent = matched?.description || '';

    if (!wfId) {
      launchInputSpecs = [];
      launchInputsHost.innerHTML = '';
      launchInputsHost.classList.add('hidden');
      return;
    }

    launchInputsHost.classList.remove('hidden');
    launchInputsHost.innerHTML = '<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';
    try {
      launchInputSpecs = await loadWorkflowInputs(transport, wfId);
    } catch {
      launchInputSpecs = [];
    }
    if (seq !== launchSeq) return;
    launchInputsHost.innerHTML = renderLocalInputsHtml(launchInputSpecs);
  };

  const renderRunList = () => {
    const visibleRuns = activeOnlyCheckbox.checked
      ? runs.filter(r => !r.isTerminal)
      : runs;

    if (visibleRuns.length === 0) {
      runListEl.innerHTML = `<div class="empty-col" style="padding:14px;">${
        activeOnlyCheckbox.checked
          ? '暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。'
          : '暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。'
      }</div>`;
      return;
    }

    runListEl.innerHTML = visibleRuns.map(r => {
      const meta = getWorkflowRunStatusMeta(r.status);
      const isSelected = selectedRunId === r.runId;
      const isApproval = r.waitingApproval || r.status === 'WaitingApproval';
      return `
        <button type="button" class="wf-lib-item ${isSelected ? 'is-selected' : ''}${isApproval ? ' is-approval-item' : ''}" data-local-run="${esc(r.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${esc(r.workflowName || formatShortWorkflowRef(r.workflowId))}</strong>
            <span class="tag ${meta.cls}">${esc(meta.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${esc(r.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${r.totalStepsExecuted}</span>
            ${r.currentStepId ? `<span class="tag tag-plan">当前: ${esc(r.currentStepId)}</span>` : ''}
            <span class="text-faint" style="font-size:10.5px;">${esc(formatTime(r.updatedAtUtc))}</span>
          </div>
        </button>
      `;
    }).join('');

    runListEl.querySelectorAll<HTMLButtonElement>('[data-local-run]').forEach(btn => {
      btn.onclick = () => {
        const rid = btn.dataset.localRun;
        if (rid) void selectRun(rid);
      };
    });
  };

  const renderDetail = () => {
    const prevNote = document.getElementById('wfLocalApprovalNote') as HTMLTextAreaElement | null;
    if (prevNote && selectedRunId) {
      approvalDraftByRun.set(selectedRunId, prevNote.value);
    }

    if (!selectedDetail?.run) {
      if (detailHostEl.dataset.wfLocalSig !== '__empty__') {
        destroyLocalCanvas();
        detailHostEl.dataset.wfLocalSig = '__empty__';
        detailHostEl.innerHTML = '<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>';
      }
      return;
    }

    const { run, currentPrompt } = selectedDetail;
    const executions = Array.isArray(selectedDetail.executions) ? selectedDetail.executions : [];
    const isApprovalWait = run.waitingApproval || run.status === 'WaitingApproval';
    const approvalKey = getApprovalKey(run.runId, selectedDetail);
    const pendingApproval = selectedDetail.pendingApproval || approvalCache.get(approvalKey) || null;
    const approvalErr = approvalErrorMap.get(approvalKey);
    const runAnalytics = analyticsCache.get(run.runId);
    const runAnalyticsErr = analyticsErrorMap.get(run.runId);
    const preview = previewCache.get(run.workflowId);
    const statusMeta = getWorkflowRunStatusMeta(run.status);
    const maxSteps = selectedDetail.maxTotalSteps || preview?.preview?.maxTotalSteps || 50;

    const detailSig = JSON.stringify({
      runId: run.runId,
      status: run.status,
      isTerminal: run.isTerminal,
      waitingApproval: isApprovalWait,
      currentStepId: run.currentStepId,
      currentExecutionId: run.currentExecutionId,
      totalStepsExecuted: run.totalStepsExecuted,
      maxSteps,
      lastError: run.lastError,
      outcomeSummary: run.outcomeSummary,
      execLen: executions.length,
      lastExecStatus: executions[executions.length - 1]?.status,
      lastExecEnded: executions[executions.length - 1]?.endedAtUtc,
      loopDomains: run.loopDomainIterations,
      hasPreview: Boolean(preview?.preview?.nodes?.length),
      approvalStep: pendingApproval?.stepId,
      approvalNonce: pendingApproval?.approvalNonce || '',
      requireNoteOnReject: Boolean(pendingApproval?.requireNoteOnReject),
      approvalErr,
      analyticsRounds: runAnalytics?.rounds?.length ?? -1,
      analyticsTokens: runAnalytics ? `${runAnalytics.totalInputTokens}:${runAnalytics.totalOutputTokens}:${runAnalytics.totalCachedTokens}:${runAnalytics.totalEstimatedCostUsd}` : '',
      analyticsErr: runAnalyticsErr || '',
      promptStep: currentPrompt?.stepId,
      promptText: currentPrompt?.fullPrompt || currentPrompt?.prompt || '',
      viewMode: localWfViewMode
    });

    if (detailHostEl.dataset.wfLocalSig === detailSig) {
      return;
    }
    destroyLocalCanvas();
    detailHostEl.dataset.wfLocalSig = detailSig;

    let approvalCardHtml = '';
    if (isApprovalWait) {
      const nonce = pendingApproval?.approvalNonce || '';
      const promptText = pendingApproval?.prompt || currentPrompt?.prompt || '工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。';
      const draftNote = approvalDraftByRun.get(run.runId) || '';
      approvalCardHtml = `
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${esc(pendingApproval?.stepId || run.currentStepId || 'approval')})</span>
            ${pendingApproval?.requireNoteOnReject ? '<span class="tag tag-warn">驳回必填说明</span>' : ''}
          </div>
          <div class="wf-approval-prompt">${esc(promptText)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${pendingApproval?.requireNoteOnReject ? '填写审批备注（驳回时必须填写原因）...' : '填写审批备注或驳回原因...'}">${esc(draftNote)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${nonce
                ? '审批凭证 (approvalNonce) 已就绪'
                : approvalErr
                  ? `获取审批凭证失败：${esc(approvalErr)}`
                  : '正在安全通道获取审批凭证…'}
            </span>
            <div class="action-bar">
              ${!nonce ? '<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">刷新审批凭证</button>' : ''}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${nonce ? '' : 'disabled'}>✕ 驳回</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${nonce ? '' : 'disabled'}>✓ 批准并继续</button>
            </div>
          </div>
        </div>
      `;
    }

    // Step progress pills
    const latestExecByStep = new Map(executions.map(e => [e.stepId, e]));
    const nodes = preview?.preview?.nodes?.length
      ? preview.preview.nodes.map(n => ({ id: n.id, label: n.label || n.id, kind: n.kind, parallelBranchIds: n.parallelBranchIds }))
      : executions.reduce<Array<{ id: string; label: string; kind: string; parallelBranchIds?: string[] | null }>>((acc, ex) => {
          if (ex.stepId.includes('/') && acc.some(item => item.id === ex.stepId.split('/')[0])) {
            return acc;
          }
          if (!acc.some(item => item.id === ex.stepId)) {
            acc.push({ id: ex.stepId, label: ex.stepId, kind: ex.stepKind });
          }
          return acc;
        }, []);

    const progressHtml = nodes.length > 0
      ? `<div class="wf-progress-strip">${nodes.map((n, idx) => {
          const ex = latestExecByStep.get(n.id);
          const isCur = run.currentStepId === n.id;
          let st = ex?.status || 'Pending';
          if (isCur && isApprovalWait) st = 'WaitingApproval';
          else if (isCur && run.status === 'WaitingVerify' && (!ex || ex.status === 'Pending' || ex.status === 'Running')) st = 'WaitingVerify';
          else if (isCur && run.status === 'WaitingMerge' && (!ex || ex.status === 'Pending' || ex.status === 'Running')) st = 'WaitingMerge';
          else if (isCur && run.status === 'Running' && (!ex || ex.status === 'Pending')) st = 'Running';
          const sm = getWorkflowStepStatusMeta(st);
          const iter = ex && (ex.globalAttempt > 1 || ex.loopIteration > 0)
            ? `<span class="wf-step-iter">#${ex.globalAttempt}${ex.loopIteration > 0 ? `/L${ex.loopIteration}` : ''}</span>`
            : '';
          let parallelBadge = '';
          if (n.kind.toLowerCase() === 'parallel') {
            const branchIds = n.parallelBranchIds?.length
              ? n.parallelBranchIds
              : [...new Set(executions.filter(e => e.stepId.startsWith(`${n.id}/`)).map(e => e.stepId))];
            if (branchIds.length > 0) {
              const doneCnt = branchIds.filter(bid => {
                const be = latestExecByStep.get(bid);
                return be && (be.status === 'Completed' || be.status === 'Done' || be.status === 'Skipped');
              }).length;
              parallelBadge = `<span class="wf-step-iter">⑂${doneCnt}/${branchIds.length}</span>`;
            }
          }
          return `
            ${idx > 0 ? '<span class="wf-step-arrow">→</span>' : ''}
            <div class="wf-step-pill ${sm.cls}${isCur ? ' is-current' : ''}">
              <span>${sm.icon}</span>
              <span class="wf-step-name">${esc(n.label)}</span>
              <span class="wf-step-kind">${esc(n.kind)}</span>
              ${parallelBadge}
              ${iter}
            </div>
          `;
        }).join('')}</div>`
      : '<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>';

    const loopEntries = Object.entries(run.loopDomainIterations || {});
    const loopBadges = loopEntries.map(([d, c]) => `<span class="tag tag-wf">🔁 ${esc(d)}: ${c}</span>`).join(' ');

    const execRowsHtml = executions.slice(-15).reverse().map(ex => {
      const sm = getWorkflowStepStatusMeta(ex.status);
      const note = ex.error || ex.summary || '';
      return `
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${sm.cls}">${sm.icon} ${esc(ex.stepId)}</span>
          <span class="tag">${esc(ex.stepKind)}</span>
          <span class="tag">${ex.loopIteration > 0 ? `循环#${ex.loopIteration}` : `第${ex.globalAttempt}次`}</span>
          ${ex.verdict ? `<span class="tag">结论:${esc(ex.verdict)}</span>` : ''}
          ${ex.nextStepId ? `<span class="tag">→ ${esc(ex.nextStepId)}</span>` : ''}
          ${note ? `<div class="wf-exec-note">${esc(note)}</div>` : ''}
        </div>
      `;
    }).join('');

    const canRenderGraph = Boolean(preview?.preview?.nodes?.length);
    const useGraphView = canRenderGraph && localWfViewMode === 'graph';

    detailHostEl.innerHTML = `
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${esc(run.workflowName || run.workflowId)}</strong>
            <span class="tag ${statusMeta.cls}">${esc(statusMeta.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${esc(run.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${esc(run.workflowId)}</code> · 步数 ${run.totalStepsExecuted}/${maxSteps}
            ${run.storageDirPath ? ` · 存储: <code class="mono">${esc(run.storageDirPath)}</code>` : ''}
          </div>
        </div>
        <div class="action-bar">
          ${callbacks.onOpenLibrary ? '<button type="button" class="btn btn-xs" id="wfLocalViewTplBtn">在工作流视图打开</button>' : ''}
          ${!run.isTerminal ? '<button type="button" class="btn btn-danger btn-xs" id="wfLocalCancelRunBtn">取消运行</button>' : ''}
        </div>
      </div>

      ${run.lastError ? `<div class="banner banner-err">${esc(run.lastError)}</div>` : ''}
      ${run.outcomeSummary ? `<div class="banner banner-info">${esc(run.outcomeSummary)}</div>` : ''}
      ${approvalCardHtml}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${loopBadges || '<span class="text-faint">无循环迭代</span>'}</div>
            ${canRenderGraph ? `<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${useGraphView ? '精简条' : '图视图'}</button>` : ''}
          </div>
        </div>
        ${useGraphView ? '<div id="wfLocalGraphHost"></div>' : progressHtml}
      </div>

      ${currentPrompt && !run.isTerminal ? `
        <div class="section">
          <div class="section-head">
            <h3>当前步骤提示词 (${esc(currentPrompt.stepId || '')})</h3>
            ${currentPrompt.effectiveSessionMode ? `<span class="tag">${esc(currentPrompt.effectiveSessionMode)}</span>` : ''}
          </div>
          <pre class="wf-local-prompt-pre">${esc(currentPrompt.fullPrompt || currentPrompt.prompt || '（当前步骤为服务端自动执行或等待中）')}</pre>
        </div>
      ` : ''}

      <div class="section">
        <div class="section-head">
          <h3>执行历史 (${executions.length})</h3>
        </div>
        <div class="wf-exec-list">${execRowsHtml || '<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>

      ${renderWorkflowRoundAnalyticsHtml(runAnalytics, {
        loading: !runAnalytics && !runAnalyticsErr,
        error: runAnalyticsErr,
        refreshBtnId: 'wfLocalRefreshAnalyticsBtn',
        budgetExceededTriggered: run.budgetExceededTriggered
      })}
    `;

    document.getElementById('wfLocalToggleGraphBtn')?.addEventListener('click', () => {
      localWfViewMode = localWfViewMode === 'graph' ? 'strip' : 'graph';
      delete detailHostEl.dataset.wfLocalSig;
      renderDetail();
    });

    document.getElementById('wfLocalRefreshAnalyticsBtn')?.addEventListener('click', () => {
      void transport.getWorkflowAnalytics({ runId: run.runId, includeRounds: true })
        .then(res => {
          analyticsCache.set(run.runId, res);
          analyticsErrorMap.delete(run.runId);
          if (selectedRunId === run.runId) {
            delete detailHostEl.dataset.wfLocalSig;
            renderDetail();
          }
        })
        .catch(err => {
          analyticsErrorMap.set(run.runId, (err as Error).message);
          if (selectedRunId === run.runId) {
            delete detailHostEl.dataset.wfLocalSig;
            renderDetail();
          }
        });
    });

    if (useGraphView && preview?.preview) {
      const graphHost = document.getElementById('wfLocalGraphHost');
      if (graphHost) {
        localRuntimeCanvas = createWorkflowDagCanvas(graphHost, {
          mode: 'runtime',
          direction: 'LR',
          readOnly: true
        });
        localRuntimeCanvas.render(buildDagFromPreview(preview.preview), {
          direction: 'LR',
          readOnly: true,
          fitIfFirst: true,
          runtimeOverlay: {
            run,
            executions,
            currentPrompt,
            isApprovalWait
          }
        });
      }
    }

    document.getElementById('wfLocalCopyIdBtn')?.addEventListener('click', () => {
      copyTextWithToast(run.runId, '已复制 session_local Run ID');
    });
    document.getElementById('wfLocalViewTplBtn')?.addEventListener('click', () => {
      close();
      callbacks.onOpenLibrary?.(run.workflowId);
    });
    document.getElementById('wfLocalCancelRunBtn')?.addEventListener('click', () => {
      void (async () => {
        const ok = await confirmAction(`确定取消轻量流程 ${run.runId} 吗？`, '取消轻量流程', '确认取消', true);
        if (!ok) return;
        try {
          await transport.cancelSessionLocalWorkflow(run.runId, '用户在轻量流程面板取消运行');
          showToast(`已取消 ${run.runId}`);
          await loadRuns(run.runId);
        } catch (err) {
          showToast(`取消失败：${(err as Error).message}`);
        }
      })();
    });

    if (isApprovalWait) {
      const noteEl = document.getElementById('wfLocalApprovalNote') as HTMLTextAreaElement | null;
      if (noteEl) {
        noteEl.oninput = () => approvalDraftByRun.set(run.runId, noteEl.value);
      }
      document.getElementById('wfLocalRefreshNonceBtn')?.addEventListener('click', () => {
        clearApprovalCacheForRun(run.runId);
        delete detailHostEl.dataset.wfLocalSig;
        void selectRun(run.runId);
      });
      const resolve = async (approved: boolean) => {
        try {
          const currentApproval = selectedDetail?.pendingApproval || approvalCache.get(getApprovalKey(run.runId, selectedDetail));
          const nonce = currentApproval?.approvalNonce;
          if (!nonce) {
            showToast('尚未获取到审批凭证 (approvalNonce)');
            return;
          }
          const noteElNow = document.getElementById('wfLocalApprovalNote') as HTMLTextAreaElement | null;
          const note = noteElNow?.value.trim() || undefined;
          if (!approved && currentApproval?.requireNoteOnReject && !note) {
            showToast('该审批步骤要求驳回时必须填写原因说明');
            noteElNow?.focus();
            return;
          }
          await transport.resolveWorkflowApproval(run.runId, { approved, approvalNonce: nonce, note });
          approvalDraftByRun.delete(run.runId);
          clearApprovalCacheForRun(run.runId);
          delete detailHostEl.dataset.wfLocalSig;
          showToast(approved ? '已批准轻量流程继续执行' : '已驳回轻量流程当前步骤');
          await loadRuns(run.runId);
        } catch (err) {
          showToast(`审批失败：${(err as Error).message}`);
          clearApprovalCacheForRun(run.runId);
          delete detailHostEl.dataset.wfLocalSig;
          await selectRun(run.runId);
        }
      };
      document.getElementById('wfLocalApproveBtn')?.addEventListener('click', () => { void resolve(true); });
      document.getElementById('wfLocalRejectBtn')?.addEventListener('click', () => { void resolve(false); });
    }
  };

  const selectRun = async (runId: string) => {
    try {
      selectedRunId = runId;
      renderRunList();
      const detail = await transport.getWorkflowRun(runId);
      if (selectedRunId !== runId) return;
      if (!detail?.run) {
        throw new Error('工作流运行详情数据不完整');
      }
      selectedDetail = detail;

      const isApproval = detail.run.waitingApproval || detail.run.status === 'WaitingApproval';
      const key = getApprovalKey(runId, detail);
      if (!isApproval) {
        clearApprovalCacheForRun(runId);
      } else if (detail.pendingApproval?.approvalNonce) {
        approvalCache.set(key, detail.pendingApproval);
        approvalErrorMap.delete(key);
      } else if (!approvalCache.get(key)?.approvalNonce) {
        try {
          const ap = await transport.getWorkflowApproval(runId);
          if (selectedRunId === runId) {
            approvalCache.set(key, ap);
            approvalErrorMap.delete(key);
          }
        } catch (err) {
          approvalErrorMap.set(key, (err as Error).message);
        }
      }

      if (detail.run.workflowId && !previewCache.has(detail.run.workflowId)) {
        try {
          const pv = await transport.validateWorkflow(detail.run.workflowId);
          previewCache.set(detail.run.workflowId, pv);
        } catch {
          // ignore preview load failure
        }
      }

      try {
        const analytics = await transport.getWorkflowAnalytics({ runId, includeRounds: true });
        if (selectedRunId === runId) {
          analyticsCache.set(runId, analytics);
          analyticsErrorMap.delete(runId);
        }
      } catch (err) {
        if (selectedRunId === runId) {
          analyticsErrorMap.set(runId, (err as Error).message);
        }
      }

      if (selectedRunId === runId) {
        renderDetail();
      }
    } catch (err) {
      destroyLocalCanvas();
      delete detailHostEl.dataset.wfLocalSig;
      detailHostEl.innerHTML = `<div class="banner banner-err">读取运行详情失败：${esc((err as Error).message)}</div>`;
    }
  };

  const loadRuns = async (preferredRunId?: string) => {
    try {
      const res = await transport.listWorkflowRuns({ carrier: 'session_local', limit: 50 });
      runs = res.runs || [];
      notifyCounts(runs);
      renderRunList();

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
      runListEl.innerHTML = `<div class="banner banner-err">${esc((err as Error).message)}</div>`;
    }
  };

  const close = () => {
    destroyLocalCanvas();
    closeModal('sessionLocalModal');
  };

  registerModal({ id: 'sessionLocalModal', onClose: close });
  closeBtn.onclick = close;
  refreshBtn.onclick = () => { void loadRuns(); };
  activeOnlyCheckbox.onchange = renderRunList;

  toggleLaunchBtn.onclick = () => {
    const nextOpen = launchWrapEl.classList.contains('hidden');
    launchWrapEl.classList.toggle('hidden', !nextOpen);
    if (nextOpen) {
      void syncLaunchInputs();
    }
  };
  launchWfSelect.onchange = () => {
    void syncLaunchInputs(launchWfSelect.value);
  };

  launchForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    void (async () => {
      const wfId = launchWfSelect.value;
      if (!wfId) {
        showToast('请选择要启动的工作流模板');
        return;
      }
      const inputs = collectWorkflowInputValues(launchInputsHost);
      for (const spec of launchInputSpecs) {
        if (spec.required && !(inputs[spec.name] ?? '').trim()) {
          showToast(`请填写必填参数：${spec.name}`);
          return;
        }
      }
      launchSubmitBtn.disabled = true;
      launchSubmitBtn.textContent = '启动中…';
      try {
        const res = await transport.startSessionLocalWorkflow({
          workflowId: wfId,
          inputs: Object.keys(inputs).length > 0 ? inputs : undefined
        });
        const newRunId = res.run?.runId;
        launchWrapEl.classList.add('hidden');
        showToast(newRunId ? `已启动轻量流程 ${newRunId}` : '已启动轻量流程');
        await loadRuns(newRunId);
      } catch (err) {
        showToast(`启动失败：${(err as Error).message}`);
      } finally {
        launchSubmitBtn.disabled = false;
        launchSubmitBtn.textContent = '启动 wfl_* 运行';
      }
    })();
  });

  return {
    async open(presetWorkflowId?: string) {
      openModal('sessionLocalModal');
      try {
        if (presetWorkflowId) {
          launchWrapEl.classList.remove('hidden');
          await syncLaunchInputs(presetWorkflowId);
        } else {
          launchWrapEl.classList.add('hidden');
        }
        await loadRuns();
      } catch (err) {
        showToast(`打开轻量流程面板失败：${(err as Error).message}`);
      }
    },
    async refreshBadge() {
      try {
        const res = await transport.listWorkflowRuns({ carrier: 'session_local', activeOnly: true, limit: 30 });
        notifyCounts(Array.isArray(res?.runs) ? res.runs : []);
      } catch {
        // ignore transient badge polling error
      }
    },
    async refreshIfOpen() {
      try {
        if (!modal.classList.contains('hidden')) {
          await loadRuns();
        } else {
          await this.refreshBadge();
        }
      } catch {
        // ignore transient refresh error
      }
    },
    resetCaches() {
      destroyLocalCanvas();
      previewCache.clear();
      approvalCache.clear();
      approvalErrorMap.clear();
      approvalDraftByRun.clear();
      analyticsCache.clear();
      analyticsErrorMap.clear();
      selectedRunId = null;
      selectedDetail = null;
      runs = [];
      delete detailHostEl.dataset.wfLocalSig;
    },
    close
  };
}
