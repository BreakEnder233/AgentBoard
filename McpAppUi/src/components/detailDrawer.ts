import type { BoardTransport } from '../transport';
import type {
  TaskAttachment,
  TaskDetailPayload,
  TaskItem,
  TaskStorageFileInfo,
  WorkflowRetryMode
} from '../types';
import {
  MESSAGE_KIND_LABELS,
  STATUS_LABELS,
  classifyTaskMergeFailure,
  confirmAction,
  copyTextWithToast,
  esc,
  formatCountdown,
  formatTime,
  getTaskStatusLabel,
  shortHash,
  showToast
} from '../utils';
import { handleStaleRevisionConflict } from '../utils/conflictGuard';
import { openModal } from '../utils/modalManager';
import { topoSortSiblings } from '../utils/topoSort';
import { formatShortWorkflowRef } from '../utils/workflowUi';
import {
  bindAttachmentInteractions,
  extractFilesFromClipboard,
  openImageLightbox,
  renderAttachmentGalleryHtml,
  renderPendingAttachmentStripHtml,
  uploadFilesBatch,
  wireDropZone
} from './attachmentWidgets';
import { renderCheckpointsSlot } from './detailDrawer/checkpointsSlot';
import {
  formatModelSourceTag,
  renderCommitInspection,
  renderDepBadge,
  renderDetailActivityTag,
  renderSourceSchedulePrecheckHtml,
  renderStageSpansSection
} from './detailDrawer/commitsAndSpans';
import { renderGovernanceScopeSlot } from './detailDrawer/governanceSlot';
import { renderHumanActionDetailSlot } from './detailDrawer/humanActionSlot';
import {
  clearDetailDrawerCaches,
  destroyDetailRuntimeCanvas,
  detailDrawerState,
  hasUnsavedDetailChanges,
  isDetailFoldOpen,
  openDetailCheckpointsForTask,
  resetDetailDrawerState,
  setDetailFoldOpen,
  type DetailDrawerCallbacks,
  type DetailDrawerContext
} from './detailDrawer/state';
import { bindSteeringFormEvent, renderSteeringSlot } from './detailDrawer/steeringSlot';
import { hydrateWorkflowData, renderWorkflowDetailSlot } from './detailDrawer/workflowSlot';
import { computeFallbackSubtaskProgress, renderSubtaskProgressBar } from './subtaskProgressBar';
import { renderDetailMergeProgressSection, renderDetailTestProgressSection } from './testProgressBar';

export {
  clearDetailDrawerCaches,
  hasUnsavedDetailChanges,
  openDetailCheckpointsForTask,
  resetDetailDrawerState,
  type DetailDrawerCallbacks,
  type DetailDrawerContext
};

export function renderDetailDrawer(
  payload: TaskDetailPayload,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks,
  ctx: DetailDrawerContext
): void {
  if (!payload?.detail?.task) {
    throw new Error('工单详情数据不完整');
  }
  const { detail, sessionOpenHint } = payload;
  const t = detail.task;
  const bodyEl = document.getElementById('detailBody')!;

  const isWorkflowApprovalHeader = t.status === 'Waiting' && t.waitKind === 'WorkflowApproval';
  const isHumanActionHeader = t.status === 'Waiting' && t.waitKind === 'HumanAction';
  const isUserPausedHeader = t.status === 'Waiting' && t.waitKind === 'UserPaused';
  const detailIdEl = document.getElementById('detailId')!;
  detailIdEl.textContent = `#${t.id}`;
  detailIdEl.className = `task-key task-key-lg ${t.status === 'Failed' ? 'task-key-err' : (t.status === 'PlanReady' || isWorkflowApprovalHeader || isHumanActionHeader) ? 'task-key-warn' : ''}`;
  detailIdEl.onclick = () => copyTextWithToast(`#${t.id}`, '已复制工单编号');

  const detailRevEl = document.getElementById('detailRevision');
  if (detailRevEl) {
    const rev = t.revision ?? 1;
    detailRevEl.textContent = `r${rev}`;
    detailRevEl.title = `工单乐观并发修订号 r${rev}`;
  }

  const st = document.getElementById('detailStatus')!;
  st.textContent = getTaskStatusLabel(t.status, t.waitKind);
  st.className = `status-badge st-${isUserPausedHeader ? 'UserPaused' : isHumanActionHeader ? 'HumanAction' : t.status}`;
  document.getElementById('detailTitle')!.textContent = t.title;

  const isSameTaskMounted = detailDrawerState.mountedTaskId === t.id && Boolean(bodyEl.querySelector('#detailSlotTop'));

  // 首次打开或切换工单时创建“静态表单壳 + 动态内容槽”，静默刷新时绝不销毁输入框与提交检查区。
  if (!isSameTaskMounted) {
    destroyDetailRuntimeCanvas();
    detailDrawerState.lastRenderedHumanSlotKey = '';
    detailDrawerState.mountedTaskId = t.id;
    bodyEl.innerHTML = `
      <div id="detailSlotTop" class="stack-sm"></div>
      <div id="detailSlotHuman" class="stack-sm"></div>
      <div id="detailSlotWorkflowApproval" class="stack-sm"></div>
      <div id="detailSlotPendingGov" class="stack-sm"></div>
      <div id="detailSlotInfo" class="stack-sm"></div>
      <div id="detailSlotSubtasks" class="stack-sm"></div>
      <div class="section">
        <div class="section-head">
          <h3 id="detailMsgHeading">工单信箱 / 紧急协调消息</h3>
          <span id="detailMsgAckWrap"></span>
        </div>
        <div id="detailMsgList" class="msg-list"></div>
        <div id="msgComposerWrap" class="msg-composer-wrap">
          <div id="msgPendingAtts" class="att-pending-strip hidden"></div>
          <form id="sendMsgForm" class="msg-form">
            <select id="msgKind" class="inline-select">
              <option value="Instruction">紧急指令（合入前拦截提醒）</option>
              <option value="Question">提问确认</option>
              <option value="Reply">回复说明</option>
              <option value="Notice">普通提醒</option>
            </select>
            <input id="msgContent" type="text" placeholder="发送消息、Ctrl+V 粘贴参考图或拖拽图片/文件到此处..." />
            <button type="button" class="btn btn-sm" id="msgAddImgBtn" title="添加参考图 / 图片">🖼</button>
            <button type="button" class="btn btn-sm" id="msgAddFileBtn" title="添加文件附件">📎</button>
            <input id="msgAttImageInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="msgAttFileInput" type="file" multiple class="hidden" />
            <button type="submit" class="btn btn-primary btn-sm" id="msgSendBtn">发送</button>
          </form>
        </div>
      </div>
      <div class="detail-tech-divider">工程详情与诊断信息（按需展开）</div>
      <div id="detailSlotWorkflow" class="stack-sm"></div>
      <details id="detailSteeringSection" class="section detail-fold">
        <summary class="detail-fold-summary">
          <span class="detail-fold-title" id="detailSteeringHeading">🧭 补充指令（下一步生效）</span>
          <span id="detailSteeringMeta" class="detail-fold-meta"></span>
        </summary>
        <div class="detail-fold-body">
          <div id="detailSteeringCapHint" class="text-muted" style="font-size:12px;margin-bottom:6px;"></div>
          <div id="detailSteeringList" class="msg-list" style="margin-bottom:8px;"></div>
          <form id="steerTaskForm" class="msg-form" style="flex-direction:column;align-items:stretch;gap:6px;">
            <input id="steerContent" type="text" placeholder="运行中追加纠偏或补充指令（不中断当前会话，默认在下一步骤边界注入）..." />
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;">
                <input id="steerLiveCheck" type="checkbox" />
                <span>尝试即时追发（若当前 Harness 支持，失败自动降级入队）</span>
              </label>
              <button type="submit" class="btn btn-primary btn-sm" id="steerSendBtn">发送补充指令</button>
            </div>
          </form>
        </div>
      </details>
      <div id="detailSlotGovernance" class="stack-sm"></div>
      <div id="detailSlotTechMeta" class="stack-sm"></div>
      <div id="detailSlotCheckpoints" class="stack-sm"></div>
      <details id="detailCommitsFold" class="section detail-fold">
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🔍 Git 提交与改动检查</span>
          <span class="detail-fold-meta">点击展开按需读取分支提交与 DiffStat</span>
        </summary>
        <div class="detail-fold-body">
          <div style="display:flex;justify-content:flex-end;margin-bottom:6px;">
            <button type="button" class="btn btn-sm" id="actInspectCommits">🔍 检查提交情况</button>
          </div>
          <div id="commitInspectArea" class="text-muted">点击按钮读取分支提交记录、领先/落后主干数、未提交改动与文件统计。</div>
        </div>
      </details>
      <div id="detailSlotRelations" class="stack-sm"></div>
      <div id="detailSlotEvents"></div>
      <div id="detailSlotCancel"></div>
    `;

    // 如果之前查过此工单的提交检查，立即恢复展示
    const cachedCommit = detailDrawerState.commitInspectCache.get(t.id);
    if (cachedCommit) {
      const area = document.getElementById('commitInspectArea');
      if (area) {
        try {
          area.innerHTML = renderCommitInspection(cachedCommit);
        } catch {
          detailDrawerState.commitInspectCache.delete(t.id);
        }
      }
    }
    const commitsFold = document.getElementById('detailCommitsFold') as HTMLDetailsElement | null;
    if (commitsFold) {
      commitsFold.open = isDetailFoldOpen(t.id, 'commits', Boolean(cachedCommit));
      commitsFold.addEventListener('toggle', () => {
        if (detailDrawerState.mountedTaskId !== null) {
          setDetailFoldOpen(detailDrawerState.mountedTaskId, 'commits', commitsFold.open);
        }
      });
    }

    try {
      bindStaticShellEvents(t.id, transport, callbacks);
    } catch (err) {
      detailDrawerState.mountedTaskId = null;
      throw err;
    }
  }

  const prevScrollTop = bodyEl.scrollTop;
  const msgListEl = document.getElementById('detailMsgList')!;
  const prevMsgScrollTop = msgListEl.scrollTop;

  try {
    updateDynamicSlots(payload, transport, callbacks, ctx, sessionOpenHint);
  } catch (err) {
    if (!isSameTaskMounted) {
      detailDrawerState.mountedTaskId = null;
    }
    throw err;
  }

  bodyEl.scrollTop = prevScrollTop;
  msgListEl.scrollTop = prevMsgScrollTop;
  const drawerEl = document.getElementById('detailDrawer')!;
  if (drawerEl.classList.contains('hidden')) {
    openModal('detailDrawer');
  }
}

function updateDynamicSlots(
  payload: TaskDetailPayload,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks,
  ctx: DetailDrawerContext,
  sessionOpenHint: string
): void {
  const {
    detail,
    liveSessionState,
    waiterConnected,
    collabWaiterConnected,
    mergeWaiterConnected,
    pendingMergeRetry,
    isStaleSession,
    sessionActivity
  } = payload;
  const t = detail.task;
  const subtasks = Array.isArray(detail.subtasks) ? detail.subtasks : [];
  const prerequisites = Array.isArray(detail.prerequisites) ? detail.prerequisites : [];
  const dependents = Array.isArray(detail.dependents) ? detail.dependents : [];
  const events = Array.isArray(detail.events) ? detail.events : [];
  const messages = Array.isArray(detail.messages) ? detail.messages : [];
  const tags = Array.isArray(detail.tags) ? detail.tags : [];
  const stageSpans = Array.isArray(detail.stageSpans) ? detail.stageSpans : [];
  const taskAttachments = Array.isArray(detail.attachments) ? detail.attachments : [];
  const workspaceFiles = Array.isArray(detail.workspaceFiles) ? detail.workspaceFiles : [];
  const schedules = Array.isArray(ctx.schedules) ? ctx.schedules : [];

  const isManualTask = t.executionMode === 'Manual';
  const isHumanAction = t.status === 'Waiting' && t.waitKind === 'HumanAction';
  const isWorkflowTask = t.executionMode === 'Workflow' || Boolean(t.workflowId || t.workflowRunId);
  const isWorkflowApproval = t.status === 'Waiting' && t.waitKind === 'WorkflowApproval';
  const isUserPaused = t.status === 'Waiting' && t.waitKind === 'UserPaused';
  const wfRun = t.workflowRunId ? detailDrawerState.workflowRunCache.get(t.workflowRunId) : undefined;
  const wfExecutions = Array.isArray(wfRun?.executions) ? wfRun.executions : [];
  const currentWfExec = wfExecutions.find(e => e.stepId === wfRun?.run?.currentStepId)
    || wfExecutions[wfExecutions.length - 1];
  const currentStepKind = currentWfExec?.stepKind;
  const isWorkflowVerifyPhase = isWorkflowTask && (
    wfRun?.run?.status === 'WaitingVerify'
    || sessionActivity?.kind === 'WaitingTest'
    || currentStepKind === 'Verify'
  );
  const isServerSideWorkflowStep = isWorkflowTask && (
    isWorkflowApproval
    || isWorkflowVerifyPhase
    || wfRun?.run?.status === 'WaitingApproval'
    || currentStepKind === 'Deliver'
    || currentStepKind === 'Approval'
    || (t.status === 'Running' && !t.sessionId)
  );
  const effectiveLiveSessionState = (isServerSideWorkflowStep || isUserPaused) ? undefined : liveSessionState;
  const effectiveIsStaleSession = (isServerSideWorkflowStep || isUserPaused || isManualTask) ? false : isStaleSession;
  const effectiveSessionActivity = (isServerSideWorkflowStep || isUserPaused || isManualTask) && sessionActivity && (
    sessionActivity.kind === 'SuspectedStale' || sessionActivity.kind === 'SessionNotFound'
  )
    ? undefined
    : sessionActivity;

  const actions: string[] = [];
  if (!['Done', 'Cancelled'].includes(t.status)) {
    actions.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>');
  }
  if (t.status === 'Draft') {
    actions.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>');
  }
  if (t.status === 'Queued' && !isManualTask) {
    const unmetDeps = prerequisites.filter(p => p.status !== 'Done' && p.status !== 'Cancelled');
    const depBlocked = unmetDeps.length > 0;
    const hibernateBlocked = Boolean(ctx.hibernateActive);
    const tip = hibernateBlocked
      ? '当前仓库处于休眠冻结中，请先在顶栏点击「恢复全部」后再启动工单'
      : depBlocked
        ? `前置依赖 ${unmetDeps.map(d => `#${d.taskId}`).join('、')} 尚未完成`
        : '忽略暂停派发开关，在槽位不满时立即开始执行此工单';
    actions.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${(depBlocked || hibernateBlocked) ? 'disabled' : ''} title="${esc(tip)}">▶ 立即开始执行</button>`);
  }
  if (t.status === 'Waiting' && !isWorkflowApproval && !isUserPaused && !isHumanAction) {
    actions.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>');
  }
  if (!isWorkflowTask && !isManualTask && t.dispatchMode === 'WakeBoundSession' && ['Draft', 'Blocked', 'Queued', 'Failed'].includes(t.status)) {
    actions.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>');
  }
  if (!isWorkflowTask && !isManualTask && t.status === 'PlanReady') {
    actions.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>');
  }
  if (!isWorkflowTask && !isManualTask && t.executionMode !== 'ExternalSession' && ['Running', 'Waiting', 'Failed'].includes(t.status)) {
    actions.push(`<button type="button" class="btn btn-sm" id="actMerge">${t.autoMerge ? '手动送入合并队列' : '手动标记分支交付'}</button>`);
  }
  if (!isWorkflowTask && !isManualTask && ['Running', 'Planning', 'PlanReady', 'Waiting', 'MergeQueued', 'Failed'].includes(t.status)) {
    actions.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');
  }
  const isOrphanRunning = !isServerSideWorkflowStep
    && !isManualTask
    && t.executionMode !== 'ExternalSession'
    && ['Running', 'Planning'].includes(t.status)
    && !t.sessionId;
  const isSessionNotFound = effectiveLiveSessionState === 'NotFound';
  const canRequeue = !isServerSideWorkflowStep
    && !isManualTask
    && t.executionMode !== 'ExternalSession'
    && ['Running', 'Planning', 'Waiting'].includes(t.status)
    && (effectiveIsStaleSession || isOrphanRunning || isSessionNotFound);

  if (canRequeue) {
    actions.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>');
  }
  if (t.status === 'Failed' || t.status === 'Cancelled') {
    if (isWorkflowTask && t.workflowRunId) {
      const savedRetryMode = detailDrawerState.workflowRetryModeByTask.get(t.id) || 'ResumeFailedStep';
      actions.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${savedRetryMode === 'ResumeFailedStep' ? 'selected' : ''}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${savedRetryMode === 'RestartWorkflow' ? 'selected' : ''}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `);
    } else {
      actions.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');
    }
  }
  if (t.status === 'Done' && !t.isArchived && t.executionMode !== 'ExternalSession') {
    actions.push('<button type="button" class="btn btn-warn btn-sm" id="actReopenToggle" title="基于最新主干原单重开返工，优先热续跑原执行会话">↺ 原单重开返工</button>');
  }
  if (isWorkflowTask && !['Done', 'Cancelled'].includes(t.status)) {
    actions.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>');
  }
  actions.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>');
  actions.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');
  const hasSubtasks = subtasks.length > 0;
  if (t.isArchived) {
    actions.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>');
    if (hasSubtasks) {
      actions.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${subtasks.length})</button>`);
    }
  } else {
    actions.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>');
    if (hasSubtasks) {
      actions.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${subtasks.length})</button>`);
    }
  }

  const warnings: string[] = [];
  if (t.isArchived) {
    warnings.push(`<div class="banner banner-warn">📦 该工单已于 ${formatTime(t.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`);
  }
  const failureInfo = t.status === 'Failed' || Boolean(t.lastError)
    ? classifyTaskMergeFailure(t.lastError, events)
    : null;
  if (t.status === 'Failed' && failureInfo?.isTransientNetwork) {
    warnings.push(
      `<div class="banner banner-warn">🌐 <strong>${esc(failureInfo.label)}（区别于代码冲突/验证失败）</strong>：${esc(failureInfo.hint)}</div>`
    );
  } else if (t.lastError) {
    warnings.push(
      `<div class="banner banner-err">⚠ <strong>${failureInfo ? esc(failureInfo.label) : '最近异常'}</strong>：${esc(t.lastError)}</div>`
    );
  }
  if (pendingMergeRetry) {
    warnings.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');
  }
  const blockingSchedules = schedules.filter(s => s.hasOverlapWarning && s.lastTaskId === t.id);
  for (const sch of blockingSchedules) {
    warnings.push(`<div class="banner banner-err">⚠ ${esc(sch.overlapWarningMessage || `该工单尚未完成，已阻塞定时任务「${sch.name}」创建新工单。`)}</div>`);
  }
  if (isOrphanRunning) {
    warnings.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>');
  } else if (isSessionNotFound) {
    warnings.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>');
  } else if (effectiveIsStaleSession) {
    warnings.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>');
  }
  if ((t.reopenCount ?? 0) > 0 && t.reopenReason && !['Done', 'Cancelled'].includes(t.status)) {
    warnings.push(`<div class="banner banner-warn">🔁 <strong>原单重开返工 #${t.reopenCount}</strong>：${esc(t.reopenReason)}</div>`);
  }
  if (detail.unreadMessageCount > 0 && !collabWaiterConnected) {
    warnings.push(`<div class="banner banner-warn">✉ 当前有 ${detail.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);
  }

  const activeMergeForTask = ctx.activeMerge && ctx.activeMerge.taskId === t.id ? ctx.activeMerge : null;
  const mergeProgressHtml = t.status === 'MergeQueued' || activeMergeForTask
    ? renderDetailMergeProgressSection(activeMergeForTask, ctx.mergeQueueEntry)
    : '';
  const testProgressHtml = renderDetailTestProgressSection(payload.latestTestRun);

  const reopenFormOpen = t.status === 'Done' && !t.isArchived && t.executionMode !== 'ExternalSession' && detailDrawerState.reopenFormOpenByTask.has(t.id);
  const reopenDraft = detailDrawerState.reopenReasonDraftByTask.get(t.id) || '';
  const reopenResumeChecked = detailDrawerState.reopenResumeByTask.get(t.id) ?? true;
  const reopenCardHtml = reopenFormOpen
    ? `
      <div class="wf-approval-card" id="detailReopenCard">
        <div class="wf-approval-head">
          <span class="wf-approval-title">↺ 原单重开返工（#${t.id}）</span>
          <span class="text-faint" style="font-size:11px;">基于最新主干分配新隔离工作区，父单与未启动下游自动回退阻塞等待重审</span>
        </div>
        <textarea id="reopenReasonInput" rows="2" placeholder="填写打回精修/返工要求（必填）...">${esc(reopenDraft)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;">
            <input id="reopenResumeCheck" type="checkbox" ${reopenResumeChecked ? 'checked' : ''} />
            <span>优先热续跑原执行会话（保留原设计与上下文缓存）</span>
          </label>
          <div class="action-bar">
            <button type="button" class="btn btn-sm" id="actReopenCancel">取消</button>
            <button type="button" class="btn btn-warn btn-sm" id="actReopenConfirm">↺ 确认重开返工</button>
          </div>
        </div>
      </div>
    `
    : '';

  // 刷新前保存重开说明草稿，防止轮询清空输入
  const prevReopenInput = document.getElementById('reopenReasonInput') as HTMLTextAreaElement | null;
  if (prevReopenInput && reopenFormOpen) {
    detailDrawerState.reopenReasonDraftByTask.set(t.id, prevReopenInput.value);
  }

  document.getElementById('detailSlotTop')!.innerHTML = `
    <div class="action-bar">${actions.join('')}</div>
    ${reopenCardHtml}
    ${warnings.join('')}
    ${mergeProgressHtml}
    ${testProgressHtml}
  `;

  renderHumanActionDetailSlot(payload, transport, callbacks, ctx, sessionOpenHint);
  renderWorkflowDetailSlot(payload, transport, callbacks, ctx, sessionOpenHint);
  renderGovernanceScopeSlot(payload, transport, callbacks);
  renderCheckpointsSlot(payload, transport, callbacks);

  // 基本与 Git 信息槽
  const tagsHtml = tags.length
    ? tags.map(tg => `<span class="tag tag-custom" style="border-color:${esc(tg.color)};color:${esc(tg.color)};">${esc(tg.name)}</span>`).join(' ')
    : '<span class="text-muted">未打标签</span>';

  const parentHtml = detail.parentTask
    ? `<button type="button" class="link-chip" data-jump-task="${detail.parentTask.id}">↑ #${detail.parentTask.id} [${esc(STATUS_LABELS[detail.parentTask.status] || detail.parentTask.status)}] ${esc(detail.parentTask.title)}</button>`
    : '<span class="text-muted">顶层工单</span>';

  const waitingInfoRow = t.status === 'Waiting'
    ? (isUserPaused
        ? `
          <div class="kv-k">休眠挂起</div>
          <div>
            <strong>💤 已休眠（工作区与进度已保留）</strong><br/>
            原因：${esc(t.waitReason || '用户或性能计划触发休眠')}<br/>
            <span class="text-muted">点击顶栏「恢复全部」后将按并发上限自动原地续跑或同工作区续跑。</span>
          </div>
        `
        : isWorkflowApproval
          ? `
            <div class="kv-k">审批等待</div>
            <div>
              <strong>工作流人工审批关卡</strong>（<code>${esc(t.waitReason || 'WorkflowApproval')}</code>）
            </div>
          `
          : isHumanAction
            ? `
              <div class="kv-k">人工参与</div>
              <div>
                <strong>👤 等待人工处理并确认完成</strong>（不占 AI 并发槽，AI 禁止自动完单）
              </div>
            `
            : `
            <div class="kv-k">协作等待</div>
            <div>
              目标：${t.waitingForTaskIds?.length ? t.waitingForTaskIds.map(id => `#${id}`).join(', ') : '等待信箱消息'}（${esc(t.waitMode || 'All')}）<br/>
              倒计时：<strong>${esc(formatCountdown(t.waitTimeoutAtUtc))}</strong>（监听：${collabWaiterConnected ? '在线' : '离线'}）
              ${t.waitReason ? `<br/>原因：${esc(t.waitReason)}` : ''}
            </div>
          `)
    : '';

  const sourceSchedule = t.scheduledTaskId ? schedules.find(s => s.id === t.scheduledTaskId) : null;
  const scheduleRowHtml = t.scheduledTaskId
    ? `
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${esc(sourceSchedule ? `${sourceSchedule.name} (#${sourceSchedule.id})` : `定时任务 #${t.scheduledTaskId}`)}</span>
        ${t.scheduledIssueKey ? `<span class="tag tag-parent">问题类型：${esc(t.scheduledIssueKey)}</span>` : ''}
        ${renderSourceSchedulePrecheckHtml(sourceSchedule)}
      </div>
    `
    : '';

  const mergeWaitRow = t.status === 'MergeQueued'
    ? `<div class="kv-k">合入回告</div><div>${mergeWaiterConnected ? '<span class="tag tag-hash">原会话在线等待合入结果</span>' : '<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`
    : '';

  const allSessionIds = Array.from(new Set([...(t.sessionIds || []), ...(t.sessionId ? [t.sessionId] : [])].filter(Boolean)));
  const extraSessionsHtml = allSessionIds.length > 1
    ? `<div class="text-muted" style="margin-top:4px;">共关联 ${allSessionIds.length} 个会话（归档时将一并归档）：${allSessionIds.map(s => `<code>${esc(s)}</code>`).join('、')}</div>`
    : '';

  const spansHtml = renderStageSpansSection(stageSpans);
  const storageDirPath = detail.storageDirPath || '';
  const isTerminal = ['Done', 'Cancelled'].includes(t.status);
  const canWriteStorage = !isTerminal && !t.isArchived;

  const walkthroughFile = t.walkthroughDocPath
    ? workspaceFiles.find(f => f.relativePath.toLowerCase() === t.walkthroughDocPath!.toLowerCase())
    : workspaceFiles.find(f => f.role === 'walkthrough');
  const planFile = t.planDocPath
    ? workspaceFiles.find(f => f.relativePath.toLowerCase() === t.planDocPath!.toLowerCase())
    : workspaceFiles.find(f => f.role === 'plan');

  const gov = detail.governance;
  const hasEffectiveSubtasks = subtasks.some(s => s.status !== 'Cancelled');
  const auditRoundCount = gov?.parentAuditRoundCount ?? 0;
  const auditPassed = gov?.latestParentAuditVerdict === 'Passed' && !gov?.parentAuditStale;
  const auditReportPath = gov?.latestParentAuditReportPath || null;
  const showParentAuditCard = hasEffectiveSubtasks && Boolean(gov?.requireParentAuditRound || auditRoundCount > 0);
  const parentAuditCardHtml = showParentAuditCard
    ? `
      <div class="section">
        <div class="wt-banner-card ${auditPassed ? 'wt-ready' : 'wt-missing'}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${auditPassed
                ? `✅ 父单独立审计已达成共识（第 ${auditRoundCount} 轮）`
                : auditRoundCount > 0
                  ? (gov?.parentAuditStale
                    ? `⚠️ 第 ${auditRoundCount} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`
                    : `🔄 第 ${auditRoundCount} 轮独立审计未达成共识（${esc(gov?.latestParentAuditVerdict || 'Pending')}，待修正并重审）`)
                  : '🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）'}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${gov?.latestParentAuditorId
                ? `最新审查：${esc(gov.latestParentAuditorId)}${auditReportPath ? ` · ${esc(auditReportPath)}` : ''}`
                : '须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。'}
            </div>
          </div>
          <div class="action-bar">
            ${auditReportPath ? '<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>' : ''}
            ${!isTerminal && !t.isArchived && !auditPassed ? '<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>' : ''}
          </div>
        </div>
      </div>
    `
    : '';

  const walkthroughCardHtml = (t.requireWalkthrough || walkthroughFile)
    ? `
      <div class="section">
        <div class="wt-banner-card ${walkthroughFile ? 'wt-ready' : 'wt-missing'}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${walkthroughFile ? '✅ Walkthrough 文档已提交' : '📝 本工单要求提交 Walkthrough 文档（未填写不允许关闭）'}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${walkthroughFile
                ? `${esc(walkthroughFile.relativePath)} · ${(walkthroughFile.sizeBytes / 1024).toFixed(1)} KB · 更新于 ${esc(formatTime(walkthroughFile.updatedAtUtc))}`
                : '尚未写入 walkthrough.md，AI 或人工需将其写入工单专属存储空间后再关闭。'}
            </div>
          </div>
          <div class="action-bar">
            ${walkthroughFile ? `<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">📖 阅读 Walkthrough</button>` : ''}
            ${canWriteStorage ? `<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${walkthroughFile ? '✏ 编辑' : '✍ 编写 Walkthrough'}</button>` : ''}
          </div>
        </div>
      </div>
    `
    : '';

  const docWorkspaceFiles = workspaceFiles.filter(f => !f.isImage);
  const workspaceFileListHtml = docWorkspaceFiles.length > 0
    ? `
      <div class="ws-file-list">
        ${docWorkspaceFiles.map(f => {
          const roleTag = f.role === 'walkthrough'
            ? '<span class="tag tag-hash">Walkthrough</span>'
            : f.role === 'plan'
              ? '<span class="tag tag-warn">方案</span>'
              : f.isMarkdown
                ? '<span class="tag">MD</span>'
                : f.isText
                  ? '<span class="tag">文本</span>'
                  : '<span class="tag">文件</span>';
          const sizeText = f.sizeBytes < 1024 ? `${f.sizeBytes} B` : `${(f.sizeBytes / 1024).toFixed(1)} KB`;
          return `
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${esc(f.relativePath)}" data-ws-istext="${f.isText ? '1' : '0'}" title="${esc(f.storagePath)}">
                ${roleTag}
                <span class="ws-file-path">${esc(f.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${sizeText}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${f.isText ? `<button type="button" class="btn btn-xs" data-ws-preview="${esc(f.relativePath)}">📖 阅读</button>` : ''}
                ${f.isText && canWriteStorage ? `<button type="button" class="btn btn-xs" data-ws-edit="${esc(f.relativePath)}">✏</button>` : ''}
                <button type="button" class="btn btn-xs" data-ws-download="${esc(f.relativePath)}" title="下载">⬇</button>
                ${canWriteStorage ? `<button type="button" class="btn btn-xs" data-ws-delete="${esc(f.relativePath)}" title="删除">🗑</button>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `
    : '';

  const imageAttachments = taskAttachments.filter(a => a.isImage);
  const workspaceImageFiles = workspaceFiles.filter(f => f.isImage && !imageAttachments.some(a => a.id === f.attachmentId));
  const extraNonImageAttachments = taskAttachments.filter(a => !a.isImage && !workspaceFiles.some(f => f.attachmentId === a.id));
  const galleryItems: TaskAttachment[] = [
    ...imageAttachments,
    ...extraNonImageAttachments
  ];
  const taskAttGalleryHtml = galleryItems.length > 0
    ? renderAttachmentGalleryHtml(galleryItems, transport, { canDelete: canWriteStorage })
    : '';
  const extraWsImagesHtml = workspaceImageFiles.length > 0
    ? `
      <div class="ws-file-list" style="margin-top:6px;">
        ${workspaceImageFiles.map(f => `
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${esc(f.relativePath)}" title="${esc(f.storagePath)}">
              <span class="tag">🖼 图片</span>
              <span class="ws-file-path">${esc(f.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(f.sizeBytes / 1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${esc(f.relativePath)}">🔍 预览</button>
              <button type="button" class="btn btn-xs" data-ws-download="${esc(f.relativePath)}">⬇</button>
              ${canWriteStorage ? `<button type="button" class="btn btn-xs" data-ws-delete="${esc(f.relativePath)}">🗑</button>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `
    : '';

  const totalStorageCount = Math.max(workspaceFiles.length, taskAttachments.length);
  const emptyStorageHint = totalStorageCount === 0
    ? `<div class="text-muted" style="font-size:12px;">${canWriteStorage ? '暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）' : '该工单存储空间内暂无文档或附件'}</div>`
    : '';

  const contextRefs = t.contextRefs || [];
  const excludedScopes = t.excludedScopes || [];
  const changedFiles = t.changedFiles || [];
  const parentCtx = detail.parentContext;
  const hasContextSection = Boolean(parentCtx?.sharedContextDocRelativePath) || contextRefs.length > 0 || excludedScopes.length > 0;
  const ctxFoldOpen = isDetailFoldOpen(t.id, 'context_pack', false);
  const contextMetaParts: string[] = [];
  if (parentCtx?.sharedContextDocRelativePath) contextMetaParts.push(`父单 #${parentCtx.parentTaskId} 底稿`);
  if (contextRefs.length > 0) contextMetaParts.push(`锚点 ${contextRefs.length}`);
  if (excludedScopes.length > 0) contextMetaParts.push(`排除 ${excludedScopes.length}`);
  const contextSectionHtml = hasContextSection
    ? `
      <details class="section detail-fold" id="detailContextFold" ${ctxFoldOpen ? 'open' : ''}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🧩 上下文复用包</span>
          <span class="detail-fold-meta">${esc(contextMetaParts.join(' · '))}</span>
        </summary>
        <div class="detail-fold-body">
          ${parentCtx?.sharedContextDocRelativePath
            ? `<div style="margin-bottom:6px;"><button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 阅读父单底稿（#${parentCtx.parentTaskId}/${esc(parentCtx.sharedContextDocRelativePath)}）</button></div>`
            : ''}
          <div class="kv">
            ${parentCtx?.sharedContextDocRelativePath
              ? `<div class="kv-k">继承父单底稿</div><div class="mono">#${parentCtx.parentTaskId} / ${esc(parentCtx.sharedContextDocRelativePath)}${parentCtx.sharedContextTotalBytes ? ` <span class="text-muted">（${(parentCtx.sharedContextTotalBytes / 1024).toFixed(1)} KB${parentCtx.sharedContextTruncated ? '，派发时截取前段' : ''}）</span>` : ''}</div>`
              : ''}
            ${contextRefs.length > 0
              ? `<div class="kv-k">代码锚点（${contextRefs.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${contextRefs.map(r => esc(r)).join('\n')}</div>`
              : ''}
            ${excludedScopes.length > 0
              ? `<div class="kv-k">已排除区域</div><div class="tag-row">${excludedScopes.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</div>`
              : ''}
          </div>
        </div>
      </details>
    `
    : '';
  const changedFilesRowHtml = changedFiles.length > 0
    ? `<div class="kv-k">实际改动文件（${changedFiles.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${changedFiles.map(f => esc(f)).join('\n')}</div>`
    : '';

  // 人类优先摘要卡（交付摘要 / 方案摘要 / 所属父单与标签快速概览）
  const reviewQualityPill = gov?.latestReviewVerdict && gov.latestReviewVerdict !== 'None'
    ? (gov.latestReviewVerdict === 'Passed'
      ? (gov.latestReviewIsIndependent
        ? `<span class="tag tag-hash" title="独立审查人：${esc(gov.latestReviewReviewer || '-')} (${esc(gov.latestReviewReviewerRole || '-')})">🛡️ 独立审查通过</span>`
        : `<span class="tag tag-warn" title="提交方内联自检声明（reviewer=${esc(gov.latestReviewReviewer || 'agent')}），非独立审查">⚠️ 仅内联自检</span>`)
      : `<span class="tag tag-warn">🔍 审查：${esc(gov.latestReviewVerdict)}</span>`)
    : '';
  const quickMetaPills = [
    detail.parentTask ? `<button type="button" class="link-chip" data-jump-task="${detail.parentTask.id}">↑ 父单 #${detail.parentTask.id} ${esc(detail.parentTask.title)}</button>` : '',
    ...tags.map(tg => `<span class="tag tag-custom" style="border-color:${esc(tg.color)};color:${esc(tg.color)};">${esc(tg.name)}</span>`),
    reviewQualityPill,
    (t.reopenCount ?? 0) > 0 ? `<span class="tag tag-warn">🔁 返工 #${t.reopenCount}</span>` : '',
    t.mergedCommitHash ? `<span class="tag tag-hash mono">已合入 ${esc(shortHash(t.mergedCommitHash))}</span>` : (t.deliveredBranchHash ? `<span class="tag tag-branch mono">分支 ${esc(shortHash(t.deliveredBranchHash))}</span>` : ''),
    `<span class="tag">P${t.priority}</span>`,
    `<span class="tag">${esc(t.adapterName)} / ${esc(t.model)}</span>`
  ].filter(Boolean).join(' ');

  const summaryHighlightsHtml = (t.completionSummary || t.planSummary)
    ? `
      <div class="section">
        ${t.completionSummary ? `
          <div style="margin-bottom:${t.planSummary ? '8px' : '0'};">
            <h3>✅ 交付摘要</h3>
            <div class="desc-box">${esc(t.completionSummary)}</div>
          </div>
        ` : ''}
        ${t.planSummary ? `
          <div>
            <h3>📝 方案摘要</h3>
            <div class="desc-box">${esc(t.planSummary)}${t.planDocPath ? `\n${esc(t.planDocPath)}` : ''}</div>
          </div>
        ` : ''}
      </div>
    `
    : '';

  document.getElementById('detailSlotInfo')!.innerHTML = `
    <div class="detail-quick-meta-bar">${quickMetaPills}</div>
    ${walkthroughCardHtml}
    ${parentAuditCardHtml}
    ${summaryHighlightsHtml}
    ${isManualTask ? '' : `
      <div class="section">
        <h3>需求描述</h3>
        <div class="desc-box">${esc(t.description || '（无详细描述）')}</div>
      </div>
    `}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>工单存储空间 · 文档与附件（${totalStorageCount}）</h3>
        <div class="action-bar">
          ${planFile ? `<button type="button" class="btn btn-xs" id="detailReadPlanBtn">📖 方案文档</button>` : ''}
          ${canWriteStorage ? `
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">✍ 新建文档</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">🖼 添加图片</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">📎 添加文件</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          ` : '<span class="tag">归档/终态只读保留</span>'}
        </div>
      </div>
      ${storageDirPath ? `
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${esc(storageDirPath)}">📁 ${esc(storageDirPath)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">📋 复制目录</button>
          </div>
        </div>
      ` : ''}
      ${workspaceFileListHtml}
      <div id="detailTaskAttGallery">${taskAttGalleryHtml}</div>
      ${extraWsImagesHtml}
      ${emptyStorageHint}
    </div>
  `;

  const techMetaFoldOpen = isDetailFoldOpen(t.id, 'exec_meta', false);
  const techMetaSummary = [
    `${t.adapterName}/${t.model}`,
    t.branchName ? t.branchName : '',
    changedFiles.length > 0 ? `${changedFiles.length} 文件改动` : '',
    stageSpans.length > 0 ? `${stageSpans.length} 阶段` : ''
  ].filter(Boolean).join(' · ');

  const techMetaHost = document.getElementById('detailSlotTechMeta');
  if (techMetaHost) {
    techMetaHost.innerHTML = `
      ${contextSectionHtml}
      <details class="section detail-fold" id="detailExecMetaFold" ${techMetaFoldOpen ? 'open' : ''}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🛠 执行、会话与 Git 元数据</span>
          <span class="detail-fold-meta mono">${esc(techMetaSummary)}</span>
        </summary>
        <div class="detail-fold-body">
          <div style="display:flex;justify-content:flex-end;margin-bottom:6px;">
            <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
          </div>
          <div class="kv">
            <div class="kv-k">类型标签</div><div>${tagsHtml}</div>
            <div class="kv-k">所属父单</div><div>${parentHtml}</div>
            ${scheduleRowHtml}
            <div class="kv-k">模式 / 交付</div><div>${t.executionMode === 'Manual' ? '👤 人工参与（不自动调度 AI · 需人工确认完成）' : `${t.executionMode === 'PlanOnly' ? '仅制定方案' : t.executionMode === 'ExternalSession' ? '绑定现有会话' : t.executionMode === 'Workflow' ? `工作流编排（${esc(formatShortWorkflowRef(t.workflowId) || t.workflowId || '默认')}）` : '自动开发'} · ${t.autoMerge ? '验证合入主干' : '仅分支交付'}`} · P${t.priority}${isManualTask ? '' : ` · ${t.requireWalkthrough ? '要求 Walkthrough' : '不要求 Walkthrough'}`}</div>
            <div class="kv-k">${isManualTask ? '协助环境' : '环境 / 模型'}</div><div>${isManualTask ? (t.sessionId ? `${esc(t.adapterName)} / <strong>${esc(t.model)}</strong>` : '<span class="text-muted">按需手动拉起 AI 协助会话</span>') : `${esc(t.adapterName)} / <strong>${esc(t.model)}</strong>${formatModelSourceTag(t.modelSource)} · 验证：${esc(t.verifyPreset)}`}</div>
            <div class="kv-k">派发方式</div><div>${t.dispatchMode === 'WakeBoundSession' ? `唤醒原会话（${waiterConnected ? '在线' : '离线'}）` : '新开会话'}</div>
            ${mergeWaitRow}
            ${waitingInfoRow}
            <div class="kv-k">关联会话</div>
            <div class="mono">
              ${esc(t.sessionTitle || '-')}${effectiveLiveSessionState ? ` [${esc(effectiveLiveSessionState)}]` : ''}${renderDetailActivityTag(effectiveSessionActivity)}<br/>
              ${effectiveSessionActivity?.lastUpdateTimeUtc ? `<span class="text-muted">最近活跃：${esc(formatTime(effectiveSessionActivity.lastUpdateTimeUtc))}</span><br/>` : ''}
              ${sessionOpenHint ? `${esc(sessionOpenHint)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>` : '-'}
              ${extraSessionsHtml}
            </div>
            <div class="kv-k">分支 / 目录</div><div class="mono">${esc(t.branchName || '-')}<br/>${esc(t.worktreePath || '-')}</div>
            <div class="kv-k">合入 / 交付</div>
            <div class="mono">
              ${t.mergedCommitHash ? `主干：${esc(t.mergedCommitHash)}` : t.deliveredBranchHash ? `分支：${esc(t.deliveredBranchHash)}` : '-'}
              ${(t.previousMergedCommits && t.previousMergedCommits.length > 0) ? `<br/><span class="text-muted">历史合入：${t.previousMergedCommits.map(c => esc(shortHash(c))).join(' → ')}</span>` : ''}
            </div>
            ${t.walkthroughDocPath ? `<div class="kv-k">Walkthrough</div><div class="mono">${esc(t.walkthroughDocPath)}</div>` : ''}
            ${changedFilesRowHtml}
            ${t.lastError ? `<div class="kv-k">${failureInfo?.isTransientNetwork ? '网络故障说明' : '最近异常'}</div><div style="color:${failureInfo?.isTransientNetwork ? 'var(--warn)' : 'var(--err)'};white-space:pre-wrap;">${failureInfo ? `<span class="tag ${failureInfo.isTransientNetwork ? 'tag-warn' : 'tag-err'}">${esc(failureInfo.label)}</span> ` : ''}${esc(t.lastError)}</div>` : ''}
          </div>
          ${spansHtml ? `<div style="margin-top:8px;">${spansHtml}</div>` : ''}
        </div>
      </details>
    `;

    const ctxFoldEl = document.getElementById('detailContextFold') as HTMLDetailsElement | null;
    if (ctxFoldEl) {
      ctxFoldEl.addEventListener('toggle', () => setDetailFoldOpen(t.id, 'context_pack', ctxFoldEl.open));
    }
    const execFoldEl = document.getElementById('detailExecMetaFold') as HTMLDetailsElement | null;
    if (execFoldEl) {
      execFoldEl.addEventListener('toggle', () => setDetailFoldOpen(t.id, 'exec_meta', execFoldEl.open));
    }
  }

  // 信箱动态槽（不碰底部表单输入框！）
  detailDrawerState.currentTaskRevisionById.set(t.id, t.revision ?? 1);
  renderSteeringSlot(t, transport);
  document.getElementById('detailMsgHeading')!.textContent = `工单信箱 / 紧急协调消息（${messages.length}）`;
  document.getElementById('detailMsgAckWrap')!.innerHTML = messages.some(m => !m.ackedAtUtc)
    ? '<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>'
    : '';

  const msgListEl = document.getElementById('detailMsgList')!;
  const allMsgAttachments: TaskAttachment[] = [];
  msgListEl.innerHTML = messages.length > 0
    ? messages.map(m => {
        const sender = m.senderRole === 'User'
          ? '用户'
          : m.fromTaskId ? `工单 #${m.fromTaskId}` : m.senderRole;
        const readTag = m.ackedAtUtc
          ? '<span class="tag tag-hash">已确认</span>'
          : m.readAtUtc
            ? '<span class="tag">已送达</span>'
            : '<span class="tag tag-warn">未读</span>';
        const msgAtts = m.attachments || [];
        if (msgAtts.length > 0) {
          allMsgAttachments.push(...msgAtts);
        }
        const msgAttHtml = msgAtts.length > 0
          ? `<div class="msg-attachments">${renderAttachmentGalleryHtml(msgAtts, transport, { canDelete: false, compact: true })}</div>`
          : '';
        const bodyHtml = m.content
          ? `<div class="msg-body">${esc(m.content)}</div>`
          : (msgAtts.length > 0 ? '' : '<div class="msg-body text-muted">（空消息）</div>');
        return `
          <div class="msg-item ${m.readAtUtc ? '' : 'msg-unread'}">
            <div class="msg-head">
              <span><strong>${esc(sender)}</strong> · <span class="tag">${esc(MESSAGE_KIND_LABELS[m.kind] || m.kind)}</span> ${readTag}</span>
              <span class="text-muted">${formatTime(m.createdAtUtc)}</span>
            </div>
            ${bodyHtml}
            ${msgAttHtml}
          </div>
        `;
      }).join('')
    : '<div class="text-muted">暂无工单信箱消息</div>';

  if (allMsgAttachments.length > 0) {
    bindAttachmentInteractions(msgListEl, allMsgAttachments, transport);
  }

  // 子单（拓扑分层 + 已归档子单折叠）与前置/下游关系槽
  const lookupMap = new Map<number, TaskItem>(ctx.allTasksById);
  for (const sub of subtasks) lookupMap.set(sub.id, sub);

  const activeSubtasks = subtasks.filter(s => !s.isArchived);
  const archivedSubtasks = subtasks.filter(s => s.isArchived);
  const subtaskProgress = detail.subtaskProgress || computeFallbackSubtaskProgress(subtasks);
  const subtaskProgressHtml = renderSubtaskProgressBar(subtaskProgress, 'detail');

  const renderSubtaskList = (items: TaskItem[]): string => {
    if (items.length === 0) return '<span class="text-muted">暂无活跃子工单</span>';
    const topo = topoSortSiblings(items, lookupMap);
    const showWaves = topo.hasInternalDeps && topo.waveCount > 1;
    const waveCounts = new Map<number, number>();
    for (const n of topo.nodes) waveCounts.set(n.waveIndex, (waveCounts.get(n.waveIndex) || 0) + 1);

    let lastWave = -1;
    const parts: string[] = [];
    if (topo.hasCycle) {
      parts.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');
    }

    for (const node of topo.nodes) {
      if (showWaves && node.waveIndex !== lastWave) {
        lastWave = node.waveIndex;
        const cnt = waveCounts.get(node.waveIndex) || 1;
        const label = node.inCycle
          ? '依赖环兜底'
          : `第 ${node.waveIndex + 1} 批${cnt > 1 ? ` · 可并行 ×${cnt}` : ''}`;
        parts.push(`<div class="wave-group-head"><span class="wave-pill">${esc(label)}</span></div>`);
      }

      const sub = node.task;
      const depPills = [
        ...node.inSiblingDeps.map(depId => renderDepBadge(depId, lookupMap, false)),
        ...node.externalDeps.map(depId => renderDepBadge(depId, lookupMap, true))
      ].join('');

      parts.push(`
        <div class="subtask-row" data-jump-task="${sub.id}">
          <span class="task-key task-key-sm">#${sub.id}</span>
          <span class="status-badge st-${esc(sub.status)}">${esc(STATUS_LABELS[sub.status] || sub.status)}</span>
          <span style="flex:1;min-width:120px;">${esc(sub.title)}</span>
          ${depPills}
          ${sub.mergedCommitHash ? `<span class="tag tag-hash">${esc(shortHash(sub.mergedCommitHash))}</span>` : ''}
          ${!sub.mergedCommitHash && sub.deliveredBranchHash ? `<span class="tag tag-branch">分支@${esc(shortHash(sub.deliveredBranchHash))}</span>` : ''}
        </div>
      `);
    }
    return parts.join('');
  };

  const archivedSubExpanded = detailDrawerState.archivedSubtasksExpandedByParent.has(t.id);
  const archivedSubHtml = archivedSubtasks.length > 0
    ? `
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${archivedSubtasks.length})</span>
        <span>${archivedSubExpanded ? '▾' : '▸'}</span>
      </button>
      ${archivedSubExpanded ? `<div class="stack-sm">${renderSubtaskList(archivedSubtasks)}</div>` : ''}
    `
    : '';

  const prereqHtml = prerequisites.length
    ? prerequisites.map(p => `
        <div class="subtask-row" data-jump-task="${p.taskId}">
          <span class="task-key task-key-sm">#${p.taskId}</span>
          <span class="status-badge st-${esc(p.status)}">${esc(STATUS_LABELS[p.status] || p.status)}</span>
          <span>${esc(p.title)}</span>
          ${p.mergedCommitHash ? `<span class="tag tag-hash">${esc(shortHash(p.mergedCommitHash))}</span>` : ''}
        </div>
      `).join('')
    : '<span class="text-muted">无前置任务</span>';

  const depHtml = dependents.length
    ? dependents.map(d => `<button type="button" class="link-chip" data-jump-task="${d.id}">#${d.id} ${esc(d.title)}</button>`).join(' ')
    : '<span class="text-muted">无下游任务</span>';

  // 有子单时在上方人类关注区直接展示子工单进度；前置/下游依赖放入下方默认折叠区
  const subtasksSlot = document.getElementById('detailSlotSubtasks');
  if (subtasksSlot) {
    subtasksSlot.innerHTML = subtasks.length > 0
      ? `
        <div class="section">
          <div class="section-head">
            <h3>子工单（活跃 ${activeSubtasks.length}${archivedSubtasks.length > 0 ? ` · 已归档 ${archivedSubtasks.length}` : ''}）</h3>
            <span class="text-faint">按前置依赖拓扑排序</span>
          </div>
          ${subtaskProgressHtml}
          <div class="stack-sm">${renderSubtaskList(activeSubtasks)}</div>
          ${archivedSubHtml}
        </div>
      `
      : '';
  }

  const hasDeps = prerequisites.length > 0 || dependents.length > 0;
  const relFoldOpen = isDetailFoldOpen(t.id, 'relations', false);
  document.getElementById('detailSlotRelations')!.innerHTML = hasDeps
    ? `
      <details class="section detail-fold" id="detailRelationsFold" ${relFoldOpen ? 'open' : ''}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🔗 前置与下游依赖</span>
          <span class="detail-fold-meta">前置 ${prerequisites.length} · 下游 ${dependents.length}</span>
        </summary>
        <div class="detail-fold-body">
          <h3>前置依赖</h3>
          <div class="stack-sm">${prereqHtml}</div>
          <h3 style="margin-top:11px;">下游依赖</h3>
          <div class="action-bar">${depHtml}</div>
        </div>
      </details>
    `
    : '';
  const relFoldEl = document.getElementById('detailRelationsFold') as HTMLDetailsElement | null;
  if (relFoldEl) {
    relFoldEl.addEventListener('toggle', () => setDetailFoldOpen(t.id, 'relations', relFoldEl.open));
  }

  // 事件日志槽（默认折叠）
  const eventsFoldOpen = isDetailFoldOpen(t.id, 'events', false);
  const eventsHtml = events.slice().reverse().map(ev => `
    <div class="event-item">
      <div class="event-time">${formatTime(ev.createdAtUtc)} · ${esc(ev.kind)}</div>
      <div>${esc(ev.message)}</div>
      ${ev.detail ? `<pre class="event-detail">${esc(ev.detail)}</pre>` : ''}
    </div>
  `).join('');

  document.getElementById('detailSlotEvents')!.innerHTML = `
    <details class="section detail-fold" id="detailEventsFold" ${eventsFoldOpen ? 'open' : ''}>
      <summary class="detail-fold-summary">
        <span class="detail-fold-title">📜 事件记录</span>
        <span class="detail-fold-meta">共 ${events.length} 条</span>
      </summary>
      <div class="detail-fold-body">
        <div>${eventsHtml || '<div class="text-muted">暂无事件记录</div>'}</div>
      </div>
    </details>
  `;
  const eventsFoldEl = document.getElementById('detailEventsFold') as HTMLDetailsElement | null;
  if (eventsFoldEl) {
    eventsFoldEl.addEventListener('toggle', () => setDetailFoldOpen(t.id, 'events', eventsFoldEl.open));
  }

  // 撤销区（默认折叠防误触）
  const canCancel = t.status !== 'Done' && t.status !== 'Cancelled';
  const cancelSlot = document.getElementById('detailSlotCancel')!;
  if (canCancel && !cancelSlot.querySelector('#actCancel')) {
    const cancelFoldOpen = isDetailFoldOpen(t.id, 'cancel', false);
    cancelSlot.innerHTML = `
      <details class="section detail-fold detail-fold-danger" id="detailCancelFold" ${cancelFoldOpen ? 'open' : ''}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">⚠️ 撤销任务</span>
          <span class="detail-fold-meta">危险操作 · 展开确认</span>
        </summary>
        <div class="detail-fold-body">
          <div class="action-bar">
            <select id="cancelPolicy" class="inline-select">
              <option value="KeepDependentsBlocked">下游保持阻塞</option>
              <option value="DetachDependents">解除下游依赖</option>
              <option value="CancelDependents">连带取消下游</option>
            </select>
            <label class="checkbox-inline"><input type="checkbox" id="cancelCleanWt" /> 清理 Worktree</label>
            <button type="button" class="btn btn-danger btn-sm" id="actCancel">确认撤销</button>
          </div>
        </div>
      </details>
    `;
    const cancelFoldEl = document.getElementById('detailCancelFold') as HTMLDetailsElement | null;
    if (cancelFoldEl) {
      cancelFoldEl.addEventListener('toggle', () => setDetailFoldOpen(t.id, 'cancel', cancelFoldEl.open));
    }
  } else if (!canCancel) {
    cancelSlot.innerHTML = '';
  }

  bindDynamicSlotEvents(t, sessionOpenHint, transport, callbacks, payload, ctx);
  void hydrateWorkflowData(payload, transport, (runUpdated) => {
    if (runUpdated) {
      updateDynamicSlots(payload, transport, callbacks, ctx, sessionOpenHint);
    } else {
      renderHumanActionDetailSlot(payload, transport, callbacks, ctx, sessionOpenHint);
      renderWorkflowDetailSlot(payload, transport, callbacks, ctx, sessionOpenHint);
      renderGovernanceScopeSlot(payload, transport, callbacks);
      renderCheckpointsSlot(payload, transport, callbacks);
    }
  });
}

function bindStaticShellEvents(
  taskId: number,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks
): void {
  const inspectBtn = document.getElementById('actInspectCommits');
  if (inspectBtn) {
    inspectBtn.onclick = () => {
      void (async () => {
        const area = document.getElementById('commitInspectArea')!;
        area.textContent = '正在读取 Git 提交信息...';
        try {
          const info = await transport.inspectCommits(taskId);
          const html = renderCommitInspection(info);
          detailDrawerState.commitInspectCache.set(taskId, info);
          area.innerHTML = html;
        } catch (err) {
          area.innerHTML = `<div class="banner banner-err">${esc((err as Error).message)}</div>`;
        }
      })();
    };
  }

  const msgForm = document.getElementById('sendMsgForm') as HTMLFormElement | null;
  const msgComposerWrap = document.getElementById('msgComposerWrap');
  const msgPendingAttsEl = document.getElementById('msgPendingAtts');
  const msgContentInput = document.getElementById('msgContent') as HTMLInputElement | null;
  const msgAddImgBtn = document.getElementById('msgAddImgBtn');
  const msgAddFileBtn = document.getElementById('msgAddFileBtn');
  const msgImgInput = document.getElementById('msgAttImageInput') as HTMLInputElement | null;
  const msgFileInput = document.getElementById('msgAttFileInput') as HTMLInputElement | null;

  const getPendingList = () => detailDrawerState.pendingMsgAttachmentsByTask.get(taskId) || [];
  const renderPendingMsgAtts = () => {
    if (!msgPendingAttsEl) return;
    const list = getPendingList();
    msgPendingAttsEl.classList.toggle('hidden', list.length === 0 && detailDrawerState.msgUploadingCount === 0);
    const uploadingBadge = detailDrawerState.msgUploadingCount > 0
      ? `<span class="tag tag-wait">⏳ 正在上传 ${detailDrawerState.msgUploadingCount} 个附件...</span>`
      : '';
    msgPendingAttsEl.innerHTML = renderPendingAttachmentStripHtml(list, transport) + uploadingBadge;
    bindAttachmentInteractions(msgPendingAttsEl, list, transport, {
      onRemovePending: async (att) => {
        const next = getPendingList().filter(a => a.id !== att.id);
        detailDrawerState.pendingMsgAttachmentsByTask.set(taskId, next);
        renderPendingMsgAtts();
        await transport.deleteAttachment(att.id).catch(() => {});
      }
    });
  };

  const uploadMsgFiles = async (files: File[]) => {
    if (files.length === 0) return;
    detailDrawerState.msgUploadingCount += files.length;
    renderPendingMsgAtts();
    try {
      const current = getPendingList();
      const uploaded = await uploadFilesBatch(files, transport, {
        maxCount: 10,
        currentCount: current.length
      });
      if (uploaded.length > 0) {
        detailDrawerState.pendingMsgAttachmentsByTask.set(taskId, [...current, ...uploaded]);
        showToast(`已附加 ${uploaded.length} 个文件，点击发送即可发出`);
      }
    } catch (err) {
      showToast(`附件上传失败：${(err as Error).message}`);
    } finally {
      detailDrawerState.msgUploadingCount = Math.max(0, detailDrawerState.msgUploadingCount - files.length);
      renderPendingMsgAtts();
    }
  };

  renderPendingMsgAtts();

  if (msgAddImgBtn && msgImgInput) {
    msgAddImgBtn.onclick = () => { msgImgInput.value = ''; msgImgInput.click(); };
    msgImgInput.onchange = () => {
      const files = msgImgInput.files ? Array.from(msgImgInput.files) : [];
      if (files.length > 0) void uploadMsgFiles(files);
    };
  }
  if (msgAddFileBtn && msgFileInput) {
    msgAddFileBtn.onclick = () => { msgFileInput.value = ''; msgFileInput.click(); };
    msgFileInput.onchange = () => {
      const files = msgFileInput.files ? Array.from(msgFileInput.files) : [];
      if (files.length > 0) void uploadMsgFiles(files);
    };
  }
  if (msgComposerWrap) {
    wireDropZone(msgComposerWrap, (files) => { void uploadMsgFiles(files); });
  }
  if (msgContentInput) {
    msgContentInput.addEventListener('paste', (ev) => {
      const pasted = extractFilesFromClipboard(ev.clipboardData);
      if (pasted.length > 0) {
        ev.preventDefault();
        void uploadMsgFiles(pasted);
      }
    });
  }

  bindSteeringFormEvent(taskId, transport, callbacks);

  if (msgForm) {
    msgForm.onsubmit = (ev) => {
      ev.preventDefault();
      void (async () => {
        try {
          if (detailDrawerState.msgUploadingCount > 0) {
            showToast('请等待附件上传完成后再发送');
            return;
          }
          const kind = (document.getElementById('msgKind') as HTMLSelectElement).value;
          const input = document.getElementById('msgContent') as HTMLInputElement;
          const content = input.value.trim();
          const pending = getPendingList();
          if (!content && pending.length === 0) {
            showToast('请输入消息内容或添加图片/文件附件');
            return;
          }
          await transport.sendMessage(taskId, content, kind, pending.map(a => a.id));
          input.value = '';
          detailDrawerState.pendingMsgAttachmentsByTask.delete(taskId);
          renderPendingMsgAtts();
          showToast(pending.length > 0 ? `已发送消息（含 ${pending.length} 个附件）` : '已写入工单信箱');
          await callbacks.onRefresh();
        } catch (err) {
          showToast(`发送失败：${(err as Error).message}`);
        }
      })();
    };
  }
}

function bindDynamicSlotEvents(
  task: TaskItem,
  sessionOpenHint: string,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks,
  payload: TaskDetailPayload,
  ctx: DetailDrawerContext
): void {
  const wire = (id: string, fn: () => Promise<void>) => {
    const btn = document.getElementById(id);
    if (btn) btn.onclick = () => { void fn().catch(e => showToast((e as Error).message)); };
  };

  const editBtn = document.getElementById('actEdit');
  if (editBtn) editBtn.onclick = () => callbacks.onEditTask(task, payload.detail.attachments || []);

  const taskAttSection = document.getElementById('detailTaskAttSection');
  const taskAttGallery = document.getElementById('detailTaskAttGallery');
  const taskAttachments = payload.detail.attachments || [];
  if (taskAttGallery && taskAttachments.length > 0) {
    bindAttachmentInteractions(taskAttGallery, taskAttachments, transport, {
      onDelete: async (att) => {
        await transport.deleteAttachment(att.id);
        showToast(`已移除附件：${att.fileName}`);
        await callbacks.onRefresh();
      }
    });
  }

  const isTerminal = ['Done', 'Cancelled'].includes(task.status);
  const canWriteStorage = !isTerminal && !task.isArchived;
  const workspaceFiles: TaskStorageFileInfo[] = payload.detail.workspaceFiles || [];
  const walkthroughFile = task.walkthroughDocPath
    ? workspaceFiles.find(f => f.relativePath.toLowerCase() === task.walkthroughDocPath!.toLowerCase())
    : workspaceFiles.find(f => f.role === 'walkthrough');
  const planFile = task.planDocPath
    ? workspaceFiles.find(f => f.relativePath.toLowerCase() === task.planDocPath!.toLowerCase())
    : workspaceFiles.find(f => f.role === 'plan');

  // 托管测试进度条上的“查看测试日志”按钮
  document.querySelectorAll<HTMLButtonElement>('#detailSlotTop [data-open-test-log]').forEach(btn => {
    btn.onclick = () => {
      const runId = btn.dataset.openTestLog;
      if (runId) callbacks.onOpenTestLogFile(runId);
    };
  });

  // 查看本工单运行日志
  const openLogsBtn = document.getElementById('detailOpenTaskLogsBtn');
  if (openLogsBtn) openLogsBtn.onclick = () => callbacks.onOpenTaskLogs(task.id);

  // 打开 / 复制工单存储目录路径
  const openStorageFolder = async () => {
    const res = await transport.openTaskStorageFolder(task.id);
    showToast(res.message || `已打开工单 #${task.id} 文件空间`);
  };
  wire('actOpenStorageDir', openStorageFolder);
  wire('detailOpenStorageDirBtn', openStorageFolder);

  const copyStorageDirBtn = document.getElementById('detailCopyStorageDirBtn');
  if (copyStorageDirBtn && payload.detail.storageDirPath) {
    copyStorageDirBtn.onclick = () => copyTextWithToast(payload.detail.storageDirPath!, '已复制工单存储空间目录');
  }

  // Walkthrough / 方案文档 / 新建文档快捷按钮
  const readWtBtn = document.getElementById('detailReadWalkthroughBtn');
  if (readWtBtn && walkthroughFile) {
    readWtBtn.onclick = () => callbacks.onOpenDocument({
      taskId: task.id,
      taskTitle: task.title,
      relativePath: walkthroughFile.relativePath,
      mode: 'preview',
      readOnly: !canWriteStorage,
      onSaved: callbacks.onRefresh
    });
  }
  const editWtBtn = document.getElementById('detailEditWalkthroughBtn');
  if (editWtBtn) {
    editWtBtn.onclick = () => callbacks.onOpenDocument({
      taskId: task.id,
      taskTitle: task.title,
      relativePath: walkthroughFile?.relativePath || task.walkthroughDocPath || 'walkthrough.md',
      mode: 'edit',
      readOnly: false,
      defaultMarkAsWalkthrough: true,
      initialTemplate: 'walkthrough',
      onSaved: callbacks.onRefresh
    });
  }
  const auditReportPath = payload.detail.governance?.latestParentAuditReportPath || null;
  const readParentAuditBtn = document.getElementById('detailReadParentAuditBtn');
  if (readParentAuditBtn && auditReportPath) {
    readParentAuditBtn.onclick = () => callbacks.onOpenDocument({
      taskId: task.id,
      taskTitle: task.title,
      relativePath: auditReportPath,
      mode: 'preview',
      readOnly: true
    });
  }
  const approveParentAuditBtn = document.getElementById('detailApproveParentAuditBtn') as HTMLButtonElement | null;
  if (approveParentAuditBtn) {
    approveParentAuditBtn.onclick = () => {
      void (async () => {
        const ok = await confirmAction(
          `确认由人工签发父单 #${task.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,
          '确认父单审计通过',
          '确认通过'
        );
        if (!ok) return;
        approveParentAuditBtn.disabled = true;
        try {
          await transport.recordParentAudit(task.id, {
            verdict: 'Passed',
            auditorId: `user:ui-${Date.now()}`,
            summary: '人工在看板确认父单独立审计通过'
          });
          showToast(`已记录父单 #${task.id} 审计通过`);
          await callbacks.onRefresh();
        } catch (err) {
          showToast(`记录父单审计失败：${(err as Error).message}`);
          approveParentAuditBtn.disabled = false;
        }
      })();
    };
  }
  const readPlanBtn = document.getElementById('detailReadPlanBtn');
  if (readPlanBtn && planFile) {
    readPlanBtn.onclick = () => callbacks.onOpenDocument({
      taskId: task.id,
      taskTitle: task.title,
      relativePath: planFile.relativePath,
      mode: 'preview',
      readOnly: !canWriteStorage,
      onSaved: callbacks.onRefresh
    });
  }
  const readParentCtxBtn = document.getElementById('detailReadParentContextBtn');
  const parentCtx = payload.detail.parentContext;
  if (readParentCtxBtn && parentCtx?.sharedContextDocRelativePath) {
    readParentCtxBtn.onclick = () => callbacks.onOpenDocument({
      taskId: parentCtx.parentTaskId,
      taskTitle: parentCtx.parentTitle,
      relativePath: parentCtx.sharedContextDocRelativePath!,
      mode: 'preview',
      readOnly: true
    });
  }
  const newDocBtn = document.getElementById('detailNewDocBtn');
  if (newDocBtn) {
    newDocBtn.onclick = () => callbacks.onOpenDocument({
      taskId: task.id,
      taskTitle: task.title,
      mode: 'edit',
      readOnly: false,
      initialTemplate: 'plan',
      onSaved: callbacks.onRefresh
    });
  }

  // 工单存储空间文件列表交互（阅读、编辑、预览图片、下载、删除）
  if (taskAttSection) {
    taskAttSection.querySelectorAll<HTMLElement>('[data-ws-open]').forEach(el => {
      el.onclick = () => {
        const rel = el.dataset.wsOpen || '';
        const isText = el.dataset.wsIstext === '1';
        if (!rel) return;
        if (isText) {
          callbacks.onOpenDocument({
            taskId: task.id,
            taskTitle: task.title,
            relativePath: rel,
            mode: 'preview',
            readOnly: !canWriteStorage,
            onSaved: callbacks.onRefresh
          });
        } else {
          void transport.downloadTaskFile(task.id, rel).catch(e => showToast(`下载失败：${(e as Error).message}`));
        }
      };
    });
    taskAttSection.querySelectorAll<HTMLButtonElement>('[data-ws-preview]').forEach(btn => {
      btn.onclick = () => {
        const rel = btn.dataset.wsPreview || '';
        if (!rel) return;
        callbacks.onOpenDocument({
          taskId: task.id,
          taskTitle: task.title,
          relativePath: rel,
          mode: 'preview',
          readOnly: !canWriteStorage,
          onSaved: callbacks.onRefresh
        });
      };
    });
    taskAttSection.querySelectorAll<HTMLButtonElement>('[data-ws-edit]').forEach(btn => {
      btn.onclick = () => {
        const rel = btn.dataset.wsEdit || '';
        if (!rel) return;
        callbacks.onOpenDocument({
          taskId: task.id,
          taskTitle: task.title,
          relativePath: rel,
          mode: 'edit',
          readOnly: false,
          onSaved: callbacks.onRefresh
        });
      };
    });
    taskAttSection.querySelectorAll<HTMLElement>('[data-ws-open-img]').forEach(el => {
      el.onclick = () => {
        const rel = el.dataset.wsOpenImg || '';
        const fileInfo = workspaceFiles.find(f => f.relativePath === rel);
        if (!rel || !fileInfo) return;
        void transport.getTaskFileUrl(task.id, rel, fileInfo.mimeType).then(url => {
          const fakeAtt: TaskAttachment = {
            id: fileInfo.attachmentId || `file:${task.id}:${rel}`,
            taskId: task.id,
            ownerKind: 'Task',
            fileName: fileInfo.fileName,
            mimeType: fileInfo.mimeType,
            sizeBytes: fileInfo.sizeBytes,
            isImage: true,
            storagePath: fileInfo.storagePath,
            relativePath: fileInfo.relativePath,
            createdAtUtc: fileInfo.updatedAtUtc,
            downloadUrl: url
          };
          void openImageLightbox(fakeAtt, transport, url);
        }).catch(e => showToast(`预览图片失败：${(e as Error).message}`));
      };
    });
    taskAttSection.querySelectorAll<HTMLButtonElement>('[data-ws-download]').forEach(btn => {
      btn.onclick = () => {
        const rel = btn.dataset.wsDownload || '';
        if (!rel) return;
        void transport.downloadTaskFile(task.id, rel).catch(e => showToast(`下载失败：${(e as Error).message}`));
      };
    });
    taskAttSection.querySelectorAll<HTMLButtonElement>('[data-ws-delete]').forEach(btn => {
      btn.onclick = () => {
        const rel = btn.dataset.wsDelete || '';
        if (!rel) return;
        void transport.deleteTaskFile(task.id, rel)
          .then(() => {
            showToast(`已删除文件：${rel}`);
            return callbacks.onRefresh();
          })
          .catch(e => showToast(`删除失败：${(e as Error).message}`));
      };
    });
  }

  if (canWriteStorage && taskAttSection) {
    const uploadToTask = async (files: File[]) => {
      if (files.length === 0) return;
      try {
        const uploaded = await uploadFilesBatch(files, transport, {
          taskId: task.id,
          maxCount: 50,
          currentCount: taskAttachments.length
        });
        if (uploaded.length > 0) {
          showToast(`已为工单 #${task.id} 添加 ${uploaded.length} 个附件`);
          await callbacks.onRefresh();
        }
      } catch (err) {
        showToast(`上传附件失败：${(err as Error).message}`);
      }
    };

    wireDropZone(taskAttSection, (files) => { void uploadToTask(files); });

    const addImgBtn = document.getElementById('detailAddImgBtn');
    const addFileBtn = document.getElementById('detailAddFileBtn');
    const imgInput = document.getElementById('detailAttImgInput') as HTMLInputElement | null;
    const fileInput = document.getElementById('detailAttFileInput') as HTMLInputElement | null;
    if (addImgBtn && imgInput) {
      addImgBtn.onclick = () => { imgInput.value = ''; imgInput.click(); };
      imgInput.onchange = () => {
        const files = imgInput.files ? Array.from(imgInput.files) : [];
        if (files.length > 0) void uploadToTask(files);
      };
    }
    if (addFileBtn && fileInput) {
      addFileBtn.onclick = () => { fileInput.value = ''; fileInput.click(); };
      fileInput.onchange = () => {
        const files = fileInput.files ? Array.from(fileInput.files) : [];
        if (files.length > 0) void uploadToTask(files);
      };
    }
  }

  const subBtn = document.getElementById('actCreateSub');
  if (subBtn) subBtn.onclick = () => callbacks.onCreateSubtask(task.id);

  const copySessionBtn = document.getElementById('copySessionBtn');
  if (copySessionBtn) {
    copySessionBtn.onclick = () => copyTextWithToast(sessionOpenHint, '已复制会话标识');
  }

  const toggleArchivedSubsBtn = document.getElementById('toggleArchivedSubsBtn');
  if (toggleArchivedSubsBtn) {
    toggleArchivedSubsBtn.onclick = () => {
      if (detailDrawerState.archivedSubtasksExpandedByParent.has(task.id)) {
        detailDrawerState.archivedSubtasksExpandedByParent.delete(task.id);
      } else {
        detailDrawerState.archivedSubtasksExpandedByParent.add(task.id);
      }
      updateDynamicSlots(payload, transport, callbacks, ctx, sessionOpenHint);
    };
  }

  document.getElementById('detailBody')!.querySelectorAll<HTMLElement>('[data-jump-task]').forEach(el => {
    el.onclick = () => callbacks.onSelectTask(Number(el.dataset.jumpTask));
  });
  document.getElementById('detailBody')!.querySelectorAll<HTMLElement>('[data-dep-jump]').forEach(el => {
    el.onclick = (ev) => {
      ev.stopPropagation();
      callbacks.onSelectTask(Number(el.dataset.depJump));
    };
  });

  wire('actPublish', async () => {
    await transport.publishTask(task.id);
    showToast(`工单 #${task.id} 已发布`);
    await callbacks.onRefresh();
  });

  wire('actStartNow', async () => {
    await transport.startTaskNow(task.id);
    showToast(`工单 #${task.id} 已手动开始执行`);
    await callbacks.onRefresh();
  });

  wire('actForceWake', async () => {
    await transport.forceWake(task.id, '用户从详情抽屉点击强制唤醒');
    showToast(`工单 #${task.id} 已强制唤醒`);
    await callbacks.onRefresh();
  });

  wire('actSwitchNew', async () => {
    await transport.switchToNewSession(task.id);
    showToast(`工单 #${task.id} 已改由新会话启动`);
    await callbacks.onRefresh();
  });

  wire('actApprove', async () => {
    try {
      await transport.approvePlan(task.id, true, {
        expectedRevision: task.revision,
        expectedPlanSha256: task.currentPlanSha256 ?? undefined
      });
      showToast(`工单 #${task.id} 已批准并开工`);
      await callbacks.onRefresh();
    } catch (err) {
      const handled = await handleStaleRevisionConflict(err, {
        actionLabel: `批准工单 #${task.id} 方案`,
        onRefresh: () => callbacks.onRefresh()
      });
      if (!handled) throw err;
    }
  });

  wire('actMerge', async () => {
    const res = await transport.submitForMerge(task.id, '人工手动触发交付', true);
    if (res?.blockedByMissingTestVerification || res?.blockedByUnreadMessages) {
      showToast(String(res.message || '提交被门禁拦截，请先完成未读消息确认或托管测试验证'), { isError: true });
    } else {
      showToast(task.autoMerge ? `工单 #${task.id} 已进入合并队列` : `工单 #${task.id} 已标记分支交付完成`);
    }
    await callbacks.onRefresh();
  });

  wire('actComplete', async () => {
    await transport.completeTask(task.id, '人工确认完成');
    showToast(`工单 #${task.id} 已标记完成`);
    await callbacks.onRefresh();
  });

  const retryModeEl = document.getElementById('wfRetryMode') as HTMLSelectElement | null;
  if (retryModeEl) {
    retryModeEl.onchange = () => {
      detailDrawerState.workflowRetryModeByTask.set(task.id, retryModeEl.value as WorkflowRetryMode);
    };
  }

  const reopenToggleBtn = document.getElementById('actReopenToggle');
  if (reopenToggleBtn) {
    reopenToggleBtn.onclick = () => {
      if (detailDrawerState.reopenFormOpenByTask.has(task.id)) {
        detailDrawerState.reopenFormOpenByTask.delete(task.id);
      } else {
        detailDrawerState.reopenFormOpenByTask.add(task.id);
      }
      updateDynamicSlots(payload, transport, callbacks, ctx, sessionOpenHint);
      const inputEl = document.getElementById('reopenReasonInput') as HTMLTextAreaElement | null;
      inputEl?.focus();
    };
  }

  const reopenReasonInput = document.getElementById('reopenReasonInput') as HTMLTextAreaElement | null;
  if (reopenReasonInput) {
    reopenReasonInput.oninput = () => {
      detailDrawerState.reopenReasonDraftByTask.set(task.id, reopenReasonInput.value);
    };
  }
  const reopenResumeCheck = document.getElementById('reopenResumeCheck') as HTMLInputElement | null;
  if (reopenResumeCheck) {
    reopenResumeCheck.onchange = () => {
      detailDrawerState.reopenResumeByTask.set(task.id, reopenResumeCheck.checked);
    };
  }
  const reopenCancelBtn = document.getElementById('actReopenCancel');
  if (reopenCancelBtn) {
    reopenCancelBtn.onclick = () => {
      detailDrawerState.reopenFormOpenByTask.delete(task.id);
      updateDynamicSlots(payload, transport, callbacks, ctx, sessionOpenHint);
    };
  }
  wire('actReopenConfirm', async () => {
    const reasonEl = document.getElementById('reopenReasonInput') as HTMLTextAreaElement | null;
    const resumeEl = document.getElementById('reopenResumeCheck') as HTMLInputElement | null;
    const reason = (reasonEl?.value || detailDrawerState.reopenReasonDraftByTask.get(task.id) || '').trim();
    if (!reason) {
      showToast('请填写原单重开返工原因', { isError: true });
      reasonEl?.focus();
      return;
    }
    const resumePreviousSession = resumeEl ? resumeEl.checked : (detailDrawerState.reopenResumeByTask.get(task.id) ?? true);
    try {
      await transport.reopenTask(task.id, {
        reason,
        resumePreviousSession,
        expectedRevision: task.revision
      });
      detailDrawerState.reopenFormOpenByTask.delete(task.id);
      detailDrawerState.reopenReasonDraftByTask.delete(task.id);
      showToast(`工单 #${task.id} 已原单重开返工（${resumePreviousSession ? '将优先热续跑原会话' : '将冷启新会话'}）`);
      await callbacks.onRefresh();
    } catch (err) {
      const handled = await handleStaleRevisionConflict(err, {
        actionLabel: `原单重开工单 #${task.id}`,
        onRefresh: () => callbacks.onRefresh()
      });
      if (!handled) throw err;
    }
  });

  wire('actRetry', async () => {
    const mode = (retryModeEl?.value as WorkflowRetryMode | undefined) || detailDrawerState.workflowRetryModeByTask.get(task.id);
    await transport.retryTask(task.id, mode);
    showToast(`工单 #${task.id} 已重新激活${mode ? ` (${mode})` : ''}`);
    await callbacks.onRefresh();
  });

  wire('actWorkflowAbort', async () => {
    const ok = await confirmAction(
      `确定强制中止工单 #${task.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,
      '强制中止工作流',
      '确认中止',
      true
    );
    if (!ok) return;
    await transport.cancelTask(task.id, 'KeepDependentsBlocked', false, '用户在详情抽屉强制中止工作流');
    showToast(`工单 #${task.id} 工作流已中止并撤销（下游依赖保持阻塞）`);
    await callbacks.onRefresh();
  });

  wire('actRequeue', async () => {
    await transport.requeueTask(task.id, '用户在详情抽屉点击重置回排队');
    showToast(`工单 #${task.id} 已重置回排队，等待调度器重新派发`);
    await callbacks.onRefresh();
  });

  wire('actArchive', async () => {
    const res = await transport.archiveTask(task.id, true, false);
    showToast(res.message || `工单 #${task.id} 已归档`);
    callbacks.onCloseDrawer();
    await callbacks.onRefresh();
  });

  wire('actArchiveTree', async () => {
    const res = await transport.archiveTask(task.id, true, true);
    showToast(res.message || `工单 #${task.id} 及子单已归档`);
    callbacks.onCloseDrawer();
    await callbacks.onRefresh();
  });

  wire('actUnarchive', async () => {
    const res = await transport.archiveTask(task.id, false, false);
    showToast(res.message || `工单 #${task.id} 已取消归档`);
    await callbacks.onRefresh();
  });

  wire('actUnarchiveTree', async () => {
    const res = await transport.archiveTask(task.id, false, true);
    showToast(res.message || `工单 #${task.id} 及子单已取消归档`);
    await callbacks.onRefresh();
  });

  wire('actCancel', async () => {
    const policy = (document.getElementById('cancelPolicy') as HTMLSelectElement).value;
    const cleanWt = (document.getElementById('cancelCleanWt') as HTMLInputElement).checked;
    const res = (await transport.cancelTask(task.id, policy, cleanWt)) as { cancelled?: unknown[]; cancelledIds?: unknown[] } | null;
    const cancelledCount = Array.isArray(res?.cancelled)
      ? res.cancelled.length
      : Array.isArray(res?.cancelledIds)
        ? res.cancelledIds.length
        : 1;
    showToast(cancelledCount > 1 ? `工单 #${task.id} 及关联的 ${cancelledCount - 1} 条工单已撤销` : `工单 #${task.id} 已撤销`);
    await callbacks.onRefresh();
  });

  wire('actAckMsgs', async () => {
    await transport.ackMessages(task.id);
    showToast('已全部标为已确认');
    await callbacks.onRefresh();
  });
}
