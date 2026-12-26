import type { BoardTransport } from '../transport';
import type {
  ActiveMergeStatus,
  AdapterStatusItem,
  MergeQueueEntrySnapshot,
  ScheduledTaskItem,
  SessionActivityStatus,
  TaskAttachment,
  TaskCommitInspection,
  TaskDetailPayload,
  TaskGovernanceDetailPayload,
  TaskItem,
  TaskSteeringListPayload,
  TaskSteeringNote,
  TaskStorageFileInfo,
  VcsCheckpointInfo,
  WorkflowAnalyticsPayload,
  WorkflowPendingApprovalPayload,
  WorkflowRetryMode,
  WorkflowRunDetailPayload,
  WorkflowStepExecutionSummary,
  WorkflowValidatePayload
} from '../types';
import {
  MESSAGE_KIND_LABELS,
  SCOPE_REVISION_STATUS_LABELS,
  STAGE_COLORS,
  STATUS_LABELS,
  classifyTaskMergeFailure,
  confirmAction,
  copyTextWithToast,
  describePrecheckOutcome,
  esc,
  formatCountdown,
  formatDuration,
  formatTime,
  getTaskStatusLabel,
  shortHash,
  showToast
} from '../utils';
import {
  formatShortWorkflowRef,
  getWorkflowStepStatusMeta,
  renderWorkflowRoundAnalyticsHtml
} from '../utils/workflowUi';
import { topoSortSiblings } from '../utils/topoSort';
import { renderMarkdownHtml } from '../utils/markdown';
import {
  bindAttachmentInteractions,
  extractFilesFromClipboard,
  openImageLightbox,
  renderAttachmentGalleryHtml,
  renderPendingAttachmentStripHtml,
  uploadFilesBatch,
  wireDropZone
} from './attachmentWidgets';
import type { DocViewerOpenOptions } from './docViewerModal';
import { computeFallbackSubtaskProgress, renderSubtaskProgressBar } from './subtaskProgressBar';
import { renderDetailMergeProgressSection, renderDetailTestProgressSection } from './testProgressBar';
import { createWorkflowDagCanvas, type WorkflowDagCanvasController } from './workflowDagCanvas';
import { buildDagFromPreview } from '../utils/dagLayout';
import { openModal } from '../utils/modalManager';
import { handleStaleRevisionConflict, handleWorkspaceDivergedConflict } from '../utils/conflictGuard';

export interface DetailDrawerCallbacks {
  onRefresh: () => Promise<void>;
  onSelectTask: (taskId: number) => void;
  onEditTask: (task: TaskItem, attachments?: TaskAttachment[]) => void;
  onCreateSubtask: (parentTaskId: number) => void;
  onOpenDocument: (options: DocViewerOpenOptions) => void;
  onOpenTaskLogs: (taskId: number) => void;
  onOpenTestLogFile: (runId: string) => void;
  onCloseDrawer: () => void;
}

export interface DetailDrawerContext {
  schedules: ScheduledTaskItem[];
  allTasksById: Map<number, TaskItem>;
  activeMerge?: ActiveMergeStatus | null;
  mergeQueueEntry?: MergeQueueEntrySnapshot;
  hibernateActive?: boolean;
  adapters?: AdapterStatusItem[];
}

// 缓存同一工单的提交检查结果、折叠状态、工作流运行快照与消息待发附件队列，避免 4 秒轮询刷没用户输入。
let mountedTaskId: number | null = null;
const commitInspectCache = new Map<number, TaskCommitInspection>();
const archivedSubtasksExpandedByParent = new Set<number>();
const pendingMsgAttachmentsByTask = new Map<number, TaskAttachment[]>();
let msgUploadingCount = 0;

const workflowRunCache = new Map<string, WorkflowRunDetailPayload>();
const workflowRunLastFetchAt = new Map<string, number>();
const workflowAnalyticsCache = new Map<string, WorkflowAnalyticsPayload>();
const workflowAnalyticsError = new Map<string, string>();
const workflowAnalyticsLastFetchAt = new Map<string, number>();
const workflowPreviewCache = new Map<string, WorkflowValidatePayload>();
const workflowApprovalCache = new Map<string, WorkflowPendingApprovalPayload>();
const workflowApprovalError = new Map<string, string>();
const workflowFetchInFlight = new Set<string>();
const workflowApprovalDraftByRun = new Map<string, string>();
const workflowRetryModeByTask = new Map<number, WorkflowRetryMode>();
const manualCompleteSummaryDraftByTask = new Map<number, string>();
const manualCommitHashDraftByTask = new Map<number, string>();
const manualAssistInstructionDraftByTask = new Map<number, string>();
const manualAssistAdapterByTask = new Map<number, string>();
const manualAssistExpandedByTask = new Set<number>();
const governanceDetailCache = new Map<number, TaskGovernanceDetailPayload>();
const governanceFetchInFlight = new Set<number>();
const checkpointsCache = new Map<number, VcsCheckpointInfo[]>();
const checkpointsFetchInFlight = new Set<number>();
const checkpointsOpenByTask = new Set<number>();
const steeringCache = new Map<number, TaskSteeringListPayload>();
const steeringFetchInFlight = new Set<number>();
const steeringLastFetchAt = new Map<number, number>();
let currentTaskRevisionById = new Map<number, number>();
let lastRenderedHumanSlotKey = '';

export function openDetailCheckpointsForTask(taskId: number): void {
  checkpointsOpenByTask.add(taskId);
  checkpointsCache.delete(taskId);
}
let detailRuntimeCanvas: WorkflowDagCanvasController | null = null;
let detailWfViewMode: 'graph' | 'strip' = 'graph';

function destroyDetailRuntimeCanvas(): void {
  if (detailRuntimeCanvas) {
    detailRuntimeCanvas.destroy();
    detailRuntimeCanvas = null;
  }
}

function getWorkflowApprovalCacheKey(runId: string, wfRun?: WorkflowRunDetailPayload): string {
  return `${runId}:${wfRun?.run?.currentExecutionId || wfRun?.run?.currentStepId || ''}`;
}

function clearWorkflowApprovalCacheForRun(runId: string): void {
  const prefix = `${runId}:`;
  for (const key of [...workflowApprovalCache.keys()]) {
    if (key === runId || key.startsWith(prefix)) {
      workflowApprovalCache.delete(key);
    }
  }
  for (const key of [...workflowApprovalError.keys()]) {
    if (key === runId || key.startsWith(prefix)) {
      workflowApprovalError.delete(key);
    }
  }
  const cachedRun = workflowRunCache.get(runId);
  if (cachedRun && cachedRun.pendingApproval) {
    workflowRunCache.set(runId, { ...cachedRun, pendingApproval: null });
  }
}

export function resetDetailDrawerState(): void {
  mountedTaskId = null;
  msgUploadingCount = 0;
  lastRenderedHumanSlotKey = '';
  destroyDetailRuntimeCanvas();
}

export function clearDetailDrawerCaches(): void {
  commitInspectCache.clear();
  archivedSubtasksExpandedByParent.clear();
  pendingMsgAttachmentsByTask.clear();
  workflowRunCache.clear();
  workflowRunLastFetchAt.clear();
  steeringCache.clear();
  steeringFetchInFlight.clear();
  steeringLastFetchAt.clear();
  workflowAnalyticsCache.clear();
  workflowAnalyticsError.clear();
  workflowAnalyticsLastFetchAt.clear();
  workflowPreviewCache.clear();
  workflowApprovalCache.clear();
  workflowApprovalError.clear();
  workflowApprovalDraftByRun.clear();
  workflowRetryModeByTask.clear();
  manualCompleteSummaryDraftByTask.clear();
  manualCommitHashDraftByTask.clear();
  manualAssistInstructionDraftByTask.clear();
  manualAssistAdapterByTask.clear();
  manualAssistExpandedByTask.clear();
  governanceDetailCache.clear();
  governanceFetchInFlight.clear();
  checkpointsCache.clear();
  checkpointsFetchInFlight.clear();
  checkpointsOpenByTask.clear();
  lastRenderedHumanSlotKey = '';
}

export function hasUnsavedDetailChanges(): boolean {
  if (mountedTaskId === null) return false;
  if (msgUploadingCount > 0) return true;
  const pending = pendingMsgAttachmentsByTask.get(mountedTaskId);
  if (pending && pending.length > 0) return true;
  const msgInput = document.getElementById('msgContent') as HTMLInputElement | null;
  if (msgInput && msgInput.value.trim().length > 0) return true;
  return false;
}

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

  const isSameTaskMounted = mountedTaskId === t.id && Boolean(bodyEl.querySelector('#detailSlotTop'));

  // 首次打开或切换工单时创建“静态表单壳 + 动态内容槽”，静默刷新时绝不销毁输入框与提交检查区。
  if (!isSameTaskMounted) {
    destroyDetailRuntimeCanvas();
    lastRenderedHumanSlotKey = '';
    mountedTaskId = t.id;
    bodyEl.innerHTML = `
      <div id="detailSlotTop" class="stack-sm"></div>
      <div id="detailSlotHuman" class="stack-sm"></div>
      <div id="detailSlotWorkflow" class="stack-sm"></div>
      <div id="detailSteeringSection" class="section">
        <div class="section-head">
          <h3 id="detailSteeringHeading">补充指令（下一步生效）</h3>
          <span id="detailSteeringMeta" class="text-muted"></span>
        </div>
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
      <div id="detailSlotGovernance" class="stack-sm"></div>
      <div id="detailSlotCheckpoints" class="stack-sm"></div>
      <div id="detailSlotInfo" class="stack-sm"></div>
      <div class="section">
        <div class="section-head">
          <h3>Git 提交与改动检查</h3>
          <button type="button" class="btn btn-sm" id="actInspectCommits">🔍 检查提交情况</button>
        </div>
        <div id="commitInspectArea" class="text-muted">点击按钮读取分支提交记录、领先/落后主干数、未提交改动与文件统计。</div>
      </div>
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
      <div id="detailSlotRelations" class="stack-sm"></div>
      <div id="detailSlotCancel"></div>
      <div id="detailSlotEvents"></div>
    `;

    // 如果之前查过此工单的提交检查，立即恢复展示
    const cachedCommit = commitInspectCache.get(t.id);
    if (cachedCommit) {
      const area = document.getElementById('commitInspectArea');
      if (area) {
        try {
          area.innerHTML = renderCommitInspection(cachedCommit);
        } catch {
          commitInspectCache.delete(t.id);
        }
      }
    }

    try {
      bindStaticShellEvents(t.id, transport, callbacks);
    } catch (err) {
      mountedTaskId = null;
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
      mountedTaskId = null;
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
  const wfRun = t.workflowRunId ? workflowRunCache.get(t.workflowRunId) : undefined;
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
      const savedRetryMode = workflowRetryModeByTask.get(t.id) || 'ResumeFailedStep';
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
  if (detail.unreadMessageCount > 0 && !collabWaiterConnected) {
    warnings.push(`<div class="banner banner-warn">✉ 当前有 ${detail.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);
  }

  const activeMergeForTask = ctx.activeMerge && ctx.activeMerge.taskId === t.id ? ctx.activeMerge : null;
  const mergeProgressHtml = t.status === 'MergeQueued' || activeMergeForTask
    ? renderDetailMergeProgressSection(activeMergeForTask, ctx.mergeQueueEntry)
    : '';
  const testProgressHtml = renderDetailTestProgressSection(payload.latestTestRun);

  document.getElementById('detailSlotTop')!.innerHTML = `
    <div class="action-bar">${actions.join('')}</div>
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
  const contextSectionHtml = hasContextSection
    ? `
      <div class="section">
        <div class="section-head">
          <h3>上下文复用包</h3>
          ${parentCtx?.sharedContextDocRelativePath
            ? `<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 父单底稿（#${parentCtx.parentTaskId}/${esc(parentCtx.sharedContextDocRelativePath)}）</button>`
            : ''}
        </div>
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
    `
    : '';
  const changedFilesRowHtml = changedFiles.length > 0
    ? `<div class="kv-k">实际改动文件（${changedFiles.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${changedFiles.map(f => esc(f)).join('\n')}</div>`
    : '';

  document.getElementById('detailSlotInfo')!.innerHTML = `
    ${walkthroughCardHtml}
    ${parentAuditCardHtml}
    ${isManualTask ? '' : `
      <div class="section">
        <h3>需求描述</h3>
        <div class="desc-box">${esc(t.description || '（无详细描述）')}</div>
      </div>
    `}
    ${contextSectionHtml}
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
    <div class="section">
      <div class="section-head">
        <h3>执行与 Git 信息</h3>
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
        </div>
        ${t.planSummary ? `<div class="kv-k">方案摘要</div><div class="desc-box">${esc(t.planSummary)}${t.planDocPath ? `\n${esc(t.planDocPath)}` : ''}</div>` : ''}
        ${t.walkthroughDocPath ? `<div class="kv-k">Walkthrough</div><div class="mono">${esc(t.walkthroughDocPath)}</div>` : ''}
        ${t.completionSummary ? `<div class="kv-k">交付摘要</div><div class="desc-box">${esc(t.completionSummary)}</div>` : ''}
        ${changedFilesRowHtml}
        ${t.lastError ? `<div class="kv-k">${failureInfo?.isTransientNetwork ? '网络故障说明' : '最近异常'}</div><div style="color:${failureInfo?.isTransientNetwork ? 'var(--warn)' : 'var(--err)'};white-space:pre-wrap;">${failureInfo ? `<span class="tag ${failureInfo.isTransientNetwork ? 'tag-warn' : 'tag-err'}">${esc(failureInfo.label)}</span> ` : ''}${esc(t.lastError)}</div>` : ''}
      </div>
    </div>
    ${spansHtml}
  `;

  // 信箱动态槽（不碰底部表单输入框！）
  currentTaskRevisionById.set(t.id, t.revision ?? 1);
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

  const archivedSubExpanded = archivedSubtasksExpandedByParent.has(t.id);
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

  document.getElementById('detailSlotRelations')!.innerHTML = `
    <div class="section">
      <div class="section-head">
        <h3>子工单（活跃 ${activeSubtasks.length}${archivedSubtasks.length > 0 ? ` · 已归档 ${archivedSubtasks.length}` : ''}）</h3>
        <span class="text-faint">按前置依赖拓扑排序</span>
      </div>
      ${subtaskProgressHtml}
      <div class="stack-sm">${renderSubtaskList(activeSubtasks)}</div>
      ${archivedSubHtml}
      <h3 style="margin-top:11px;">前置依赖</h3>
      <div class="stack-sm">${prereqHtml}</div>
      <h3 style="margin-top:11px;">下游依赖</h3>
      <div class="action-bar">${depHtml}</div>
    </div>
  `;

  // 撤销区
  const canCancel = t.status !== 'Done' && t.status !== 'Cancelled';
  const cancelSlot = document.getElementById('detailSlotCancel')!;
  if (canCancel && !cancelSlot.querySelector('#actCancel')) {
    cancelSlot.innerHTML = `
      <div class="section">
        <h3>撤销任务</h3>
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
    `;
  } else if (!canCancel) {
    cancelSlot.innerHTML = '';
  }

  // 事件日志槽
  const eventsHtml = events.slice().reverse().map(ev => `
    <div class="event-item">
      <div class="event-time">${formatTime(ev.createdAtUtc)} · ${esc(ev.kind)}</div>
      <div>${esc(ev.message)}</div>
      ${ev.detail ? `<pre class="event-detail">${esc(ev.detail)}</pre>` : ''}
    </div>
  `).join('');

  document.getElementById('detailSlotEvents')!.innerHTML = `
    <div class="section">
      <h3>事件记录（最近 ${events.length} 条）</h3>
      <div>${eventsHtml}</div>
    </div>
  `;

  bindDynamicSlotEvents(t, sessionOpenHint, transport, callbacks, payload, ctx);
  void hydrateWorkflowData(payload, transport, callbacks, ctx, sessionOpenHint);
}

function formatModelSourceTag(modelSource?: string | null): string {
  if (!modelSource) return '';
  if (modelSource === 'default') {
    return ' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';
  }
  if (modelSource.startsWith('tier:')) {
    const tier = modelSource.slice('tier:'.length).toUpperCase();
    return ` <span class="tag tag-plan" title="跟随用户 ${esc(tier)} 模型档位配置，档位修改时未开始工单会自动同步">${esc(tier)} 档位</span>`;
  }
  return '';
}

function renderDepBadge(depId: number, map: Map<number, TaskItem>, isExternal: boolean): string {
  const dep = map.get(depId);
  if (!dep) {
    return `<span class="dep-pill ${isExternal ? 'dep-pill-ext' : ''}" data-dep-jump="${depId}">${isExternal ? '↗ ' : '← '}#${depId}</span>`;
  }
  const done = dep.status === 'Done';
  const cls = done ? 'dep-pill-done' : isExternal ? 'dep-pill-ext' : 'dep-pill-wait';
  const icon = done ? '✓' : isExternal ? '↗' : '⏳';
  return `<span class="dep-pill ${cls}" data-dep-jump="${dep.id}" title="${esc(`#${dep.id} [${STATUS_LABELS[dep.status] || dep.status}] ${dep.title}`)}">${icon} #${dep.id}</span>`;
}

function renderStageSpansSection(spans: TaskDetailPayload['detail']['stageSpans']): string {
  if (!spans || spans.length === 0) return '';
  const nowMs = Date.now();
  const durations = spans.map(s => {
    const start = new Date(s.startedAtUtc).getTime();
    const end = s.endedAtUtc ? new Date(s.endedAtUtc).getTime() : nowMs;
    return { span: s, sec: Math.max(0.5, (end - start) / 1000) };
  });
  const totalSec = durations.reduce((sum, item) => sum + item.sec, 0) || 1;
  const barHtml = durations.map(({ span, sec }) => {
    const pct = (sec / totalSec) * 100;
    const color = STAGE_COLORS[span.status] || '#64748b';
    const tip = `${STATUS_LABELS[span.status] || span.status}（第${span.attempt}次）：${formatDuration(sec)}`;
    return `<div style="width:${pct.toFixed(2)}%;background:${color};height:100%;" title="${esc(tip)}"></div>`;
  }).join('');

  const listHtml = durations.map(({ span, sec }) => `
    <div class="span-row">
      <span><i class="legend-dot" style="background:${STAGE_COLORS[span.status] || '#64748b'};margin-right:5px;"></i>${esc(STATUS_LABELS[span.status] || span.status)} #${span.attempt}</span>
      <span class="text-muted">${formatTime(span.startedAtUtc)} → ${span.endedAtUtc ? formatTime(span.endedAtUtc) : '进行中'}</span>
      <strong class="mono">${formatDuration(sec)}</strong>
    </div>
  `).join('');

  return `
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${formatDuration(totalSec)}）</h3>
      </div>
      <div class="mini-stage-bar">${barHtml}</div>
      <div class="span-list">${listHtml}</div>
    </div>
  `;
}

function renderCommitInspection(info: TaskCommitInspection): string {
  const dirtyFiles = Array.isArray(info?.dirtyFiles) ? info.dirtyFiles : [];
  const commits = Array.isArray(info?.commits) ? info.commits : [];

  const dirtyHtml = dirtyFiles.length > 0
    ? `<div style="color:var(--warn);margin-top:6px;">未提交改动（${dirtyFiles.length}）：<pre class="event-detail">${esc(dirtyFiles.join('\n'))}</pre></div>`
    : '<div style="color:var(--ok);margin-top:4px;">工作区干净（无未提交文件）</div>';

  const commitsHtml = commits.length > 0
    ? commits.map(c => `
        <div class="commit-row">
          <span class="tag tag-hash">${esc(c.shortHash)}</span>
          <span>${esc(c.subject)}</span>
          <span class="text-muted">${esc(c.author)} · ${formatTime(c.committedAtUtc)}</span>
        </div>
      `).join('')
    : '<div class="text-muted">暂无相对主分支的新提交</div>';

  return `
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">分支 / 基线</div><div class="mono">${esc(info.branchName || '-')} vs ${esc(info.baseRef || '-')}（领先 ${info.aheadCount} / 落后 ${info.behindCount}）</div>
      <div class="kv-k">目录存在</div><div>${info.worktreeExists ? '是' : '否'} ${info.note ? `· ${esc(info.note)}` : ''}</div>
    </div>
    ${dirtyHtml}
    <div style="margin-top:6px;">${commitsHtml}</div>
    ${info.diffStat ? `<pre class="event-detail" style="margin-top:6px;">${esc(info.diffStat)}</pre>` : ''}
  `;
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
          commitInspectCache.set(taskId, info);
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

  const getPendingList = () => pendingMsgAttachmentsByTask.get(taskId) || [];
  const renderPendingMsgAtts = () => {
    if (!msgPendingAttsEl) return;
    const list = getPendingList();
    msgPendingAttsEl.classList.toggle('hidden', list.length === 0 && msgUploadingCount === 0);
    const uploadingBadge = msgUploadingCount > 0
      ? `<span class="tag tag-wait">⏳ 正在上传 ${msgUploadingCount} 个附件...</span>`
      : '';
    msgPendingAttsEl.innerHTML = renderPendingAttachmentStripHtml(list, transport) + uploadingBadge;
    bindAttachmentInteractions(msgPendingAttsEl, list, transport, {
      onRemovePending: async (att) => {
        const next = getPendingList().filter(a => a.id !== att.id);
        pendingMsgAttachmentsByTask.set(taskId, next);
        renderPendingMsgAtts();
        await transport.deleteAttachment(att.id).catch(() => {});
      }
    });
  };

  const uploadMsgFiles = async (files: File[]) => {
    if (files.length === 0) return;
    msgUploadingCount += files.length;
    renderPendingMsgAtts();
    try {
      const current = getPendingList();
      const uploaded = await uploadFilesBatch(files, transport, {
        maxCount: 10,
        currentCount: current.length
      });
      if (uploaded.length > 0) {
        pendingMsgAttachmentsByTask.set(taskId, [...current, ...uploaded]);
        showToast(`已附加 ${uploaded.length} 个文件，点击发送即可发出`);
      }
    } catch (err) {
      showToast(`附件上传失败：${(err as Error).message}`);
    } finally {
      msgUploadingCount = Math.max(0, msgUploadingCount - files.length);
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

  const steerForm = document.getElementById('steerTaskForm') as HTMLFormElement | null;
  if (steerForm) {
    steerForm.onsubmit = (ev) => {
      ev.preventDefault();
      void (async () => {
        const input = document.getElementById('steerContent') as HTMLInputElement | null;
        const liveCheck = document.getElementById('steerLiveCheck') as HTMLInputElement | null;
        const content = input?.value.trim() || '';
        if (!content) {
          showToast('请输入补充指令内容');
          return;
        }
        try {
          const live = Boolean(liveCheck?.checked);
          const expectedRevision = currentTaskRevisionById.get(taskId);
          const res = await transport.steerTask(taskId, {
            content,
            live,
            deliveryMode: live ? 'LiveIfSupported' : 'NextStepBoundary',
            author: 'human',
            expectedRevision
          });
          if (input) input.value = '';
          steeringCache.delete(taskId);
          steeringLastFetchAt.delete(taskId);
          if (res.liveDelivered) {
            showToast(`补充指令 #${res.note.id} 已即时追发至活跃会话`);
          } else if (res.degradedToQueue) {
            showToast(`即时追发已安全降级排队：${res.degradationReason || '将在下一步骤边界注入'}`);
          } else {
            showToast(`补充指令 #${res.note.id} 已排队（r${res.revisionAfter}），将在下一步生效`);
          }
          await callbacks.onRefresh();
        } catch (err) {
          const handledStale = await handleStaleRevisionConflict(err, {
            actionLabel: `向工单 #${taskId} 追加补充指令`,
            onRefresh: () => callbacks.onRefresh()
          });
          if (handledStale) {
            return;
          }
          showToast(`发送补充指令失败：${(err as Error).message}`);
        }
      })();
    };
  }

  if (msgForm) {
    msgForm.onsubmit = (ev) => {
      ev.preventDefault();
      void (async () => {
        try {
          if (msgUploadingCount > 0) {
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
          pendingMsgAttachmentsByTask.delete(taskId);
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
      if (archivedSubtasksExpandedByParent.has(task.id)) {
        archivedSubtasksExpandedByParent.delete(task.id);
      } else {
        archivedSubtasksExpandedByParent.add(task.id);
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
      workflowRetryModeByTask.set(task.id, retryModeEl.value as WorkflowRetryMode);
    };
  }

  wire('actRetry', async () => {
    const mode = (retryModeEl?.value as WorkflowRetryMode | undefined) || workflowRetryModeByTask.get(task.id);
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

function renderDetailActivityTag(activity: SessionActivityStatus | null | undefined): string {
  if (!activity || activity.kind === 'None') {
    return '';
  }

  const titleAttr = activity.detail ? ` title="${esc(activity.detail)}"` : '';
  switch (activity.kind) {
    case 'WaitingTest':
      return ` <span class="tag tag-wait"${titleAttr}>⏳ 等待测试</span>`;
    case 'WaitingMerge':
      return ` <span class="tag tag-wait"${titleAttr}>⏳ 等待合入</span>`;
    case 'WaitingCollab':
      return ` <span class="tag tag-wait"${titleAttr}>⏳ 等待协作</span>`;
    case 'WaitingDispatch':
      return ` <span class="tag tag-wait"${titleAttr}>⏳ 等待派发</span>`;
    case 'SubagentActive':
      return ` <span class="tag tag-branch"${titleAttr}>🤖 子代理活跃${activity.runningSubagentCount > 0 ? `(${activity.runningSubagentCount})` : ''}</span>`;
    case 'SuspectedStale':
      return ` <span class="tag tag-err"${titleAttr}>⚠ 会话疑卡住</span>`;
    case 'SessionNotFound':
      return ` <span class="tag tag-err"${titleAttr}>⚠ 会话已失联</span>`;
    case 'Active':
      return ` <span class="tag tag-hash"${titleAttr}>● 活跃</span>`;
    default:
      return '';
  }
}

function renderSourceSchedulePrecheckHtml(schedule: ScheduledTaskItem | null | undefined): string {
  if (!schedule) {
    return '';
  }

  const hasPrecheckConfig = Boolean(schedule.precheckCommand && schedule.precheckCommand.trim());
  const hasPrecheckState = schedule.lastPrecheckOutcome && schedule.lastPrecheckOutcome !== 'None';
  if (!hasPrecheckConfig && !hasPrecheckState && (schedule.healthySkipCount || 0) <= 0) {
    return '';
  }

  const meta = describePrecheckOutcome(schedule.lastPrecheckOutcome);
  const checkedAtText = schedule.lastPrecheckAtUtc ? ` · ${formatTime(schedule.lastPrecheckAtUtc)}` : '';
  const summaryText = schedule.lastPrecheckSummary
    ? `<div class="schedule-precheck-summary" style="margin-top:3px;">${esc(schedule.lastPrecheckSummary)}</div>`
    : '';

  return `
    <div class="schedule-precheck-box ${meta.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${meta.tagClass}">${esc(meta.label)}</span>
          <span class="tag">健康跳过 ${schedule.healthySkipCount || 0} 次</span>
        </span>
        <span class="text-muted">最近检查${esc(checkedAtText || '：-')}</span>
      </div>
      ${summaryText}
    </div>
  `;
}

function renderWorkflowStepProgressHtml(
  task: TaskItem,
  wfRun: WorkflowRunDetailPayload | undefined,
  previewPayload: WorkflowValidatePayload | undefined
): string {
  const preview = previewPayload?.preview;
  const executions = Array.isArray(wfRun?.executions) ? wfRun.executions : [];
  const latestExecByStep = new Map<string, WorkflowStepExecutionSummary>();
  for (const ex of executions) {
    latestExecByStep.set(ex.stepId, ex);
  }

  const orderedNodes: Array<{ id: string; label: string; kind: string; parallelBranchIds?: string[] | null }> = [];
  if (preview?.nodes?.length) {
    for (const node of preview.nodes) {
      orderedNodes.push({
        id: node.id,
        label: node.label || node.id,
        kind: node.kind || 'step',
        parallelBranchIds: node.parallelBranchIds
      });
    }
  } else {
    const seen = new Set<string>();
    for (const ex of executions) {
      if (ex.stepId.includes('/') && seen.has(ex.stepId.split('/')[0])) continue;
      if (seen.has(ex.stepId)) continue;
      seen.add(ex.stepId);
      orderedNodes.push({
        id: ex.stepId,
        label: ex.stepId,
        kind: ex.stepKind
      });
    }
    if (wfRun?.run?.currentStepId && !seen.has(wfRun.run.currentStepId)) {
      orderedNodes.push({
        id: wfRun.run.currentStepId,
        label: wfRun.run.currentStepId,
        kind: 'step'
      });
    }
  }

  if (orderedNodes.length === 0) {
    return `
      <div class="text-muted" style="font-size:12px;">
        ${task.workflowRunId ? '正在加载工作流步骤进度…' : '工作流已绑定，等待调度器启动工作流实例后展示步骤进度。'}
      </div>
    `;
  }

  const currentStepId = wfRun?.run?.currentStepId || '';
  const runStatus = wfRun?.run?.status || (task.status === 'Queued' ? 'Pending' : task.status);

  const pillsHtml = orderedNodes.map((node, idx) => {
    const ex = latestExecByStep.get(node.id);
    const isCurrent = currentStepId === node.id;
    let derivedStatus = ex?.status || 'Pending';
    if (isCurrent && task.status === 'Waiting' && task.waitKind === 'WorkflowApproval') {
      derivedStatus = 'WaitingApproval';
    } else if (isCurrent && runStatus === 'WaitingVerify') {
      if (!ex || ex.status === 'Pending' || ex.status === 'Running' || ex.status === 'WaitingVerify') {
        derivedStatus = 'WaitingVerify';
      }
    } else if (isCurrent && runStatus === 'WaitingMerge') {
      if (!ex || ex.status === 'Pending' || ex.status === 'Running' || ex.status === 'WaitingMerge') {
        derivedStatus = 'WaitingMerge';
      }
    } else if (isCurrent && (runStatus === 'Running' || task.status === 'Running')) {
      if (!ex || ex.status === 'Pending' || ex.status === 'Running') {
        derivedStatus = 'Running';
      }
    }
    const meta = getWorkflowStepStatusMeta(derivedStatus);
    const iterText = ex && (ex.globalAttempt > 1 || ex.loopIteration > 0)
      ? `<span class="wf-step-iter">#${ex.globalAttempt}${ex.loopIteration > 0 ? `/L${ex.loopIteration}` : ''}</span>`
      : '';
    let parallelBadge = '';
    if (node.kind.toLowerCase() === 'parallel') {
      const branchIds = node.parallelBranchIds?.length
        ? node.parallelBranchIds
        : [...new Set(executions.filter(e => e.stepId.startsWith(`${node.id}/`)).map(e => e.stepId))];
      if (branchIds.length > 0) {
        const doneCount = branchIds.filter(bid => {
          const be = latestExecByStep.get(bid);
          return be && (be.status === 'Completed' || be.status === 'Done' || be.status === 'Skipped');
        }).length;
        parallelBadge = `<span class="wf-step-iter">⑂${doneCount}/${branchIds.length}</span>`;
      }
    }
    return `
      ${idx > 0 ? '<span class="wf-step-arrow" aria-hidden="true">→</span>' : ''}
      <div class="wf-step-pill ${meta.cls}${isCurrent ? ' is-current' : ''}" title="${esc(`${node.id} (${node.kind}) · ${meta.label}`)}">
        <span class="wf-step-icon">${meta.icon}</span>
        <span class="wf-step-name">${esc(node.label)}</span>
        <span class="wf-step-kind">${esc(node.kind)}</span>
        ${parallelBadge}
        ${iterText}
      </div>
    `;
  }).join('');

  return `<div class="wf-progress-strip">${pillsHtml}</div>`;
}

function renderActiveParallelBranchesHtml(wfRun: WorkflowRunDetailPayload | undefined): string {
  if (!wfRun?.run) return '';
  const activeBranches = wfRun.run.activeParallelBranches || [];
  const currentStepId = wfRun.run.currentStepId || '';
  const executions = Array.isArray(wfRun.executions) ? wfRun.executions : [];
  const currentBranchExecs = currentStepId
    ? executions.filter(e => e.stepId.startsWith(`${currentStepId}/`))
    : [];

  if (activeBranches.length === 0 && currentBranchExecs.length === 0) {
    return '';
  }

  const rows = activeBranches.length > 0
    ? activeBranches.map(ab => {
        const sm = getWorkflowStepStatusMeta(ab.status);
        return `<span class="tag ${sm.cls}" title="${esc(`${ab.compiledBranchId}${ab.sessionId ? ` · 会话 ${ab.sessionId}` : ''}${ab.error ? ` · ${ab.error}` : ''}`)}">${sm.icon} ⑂ ${esc(ab.branchId)}${ab.model ? ` (${esc(ab.model)})` : ''}${ab.sessionId ? ` · ${esc(ab.sessionId.slice(0, 6))}` : ''}</span>`;
      })
    : currentBranchExecs.map(ex => {
        const sm = getWorkflowStepStatusMeta(ex.status);
        const brName = ex.stepId.slice(currentStepId.length + 1);
        return `<span class="tag ${sm.cls}" title="${esc(`${ex.stepId} · ${sm.label}`)}">${sm.icon} ⑂ ${esc(brName)}${ex.model ? ` (${esc(ex.model)})` : ''}${ex.verdict ? ` · ${esc(ex.verdict)}` : ''}</span>`;
      });

  return `
    <div class="wf-parallel-active-strip">
      <span class="text-muted" style="font-size:11px;font-weight:600;">并行分支状态：</span>
      ${rows.join('')}
    </div>
  `;
}

function renderWorkflowLoopRecordsHtml(
  wfRun: WorkflowRunDetailPayload | undefined,
  previewPayload: WorkflowValidatePayload | undefined
): string {
  if (!wfRun?.run) return '';
  const loopEntries = Object.entries(wfRun.run.loopDomainIterations || {});
  const boundaries = Array.isArray(previewPayload?.preview?.loopBoundaries) ? previewPayload!.preview!.loopBoundaries : [];
  const executions = Array.isArray(wfRun.executions) ? wfRun.executions : [];

  const domainBadges = loopEntries.map(([domainId, count]) => {
    const boundary = boundaries.find(b => b.loopKey === domainId || b.subflowDomainId === domainId || b.stepId === domainId);
    const maxText = boundary ? ` / ${boundary.maxIterations} (超限→${boundary.onMaxIterations})` : '';
    return `<span class="tag tag-wf" title="循环域 ${esc(domainId)}">🔁 ${esc(domainId)}: ${count}${esc(maxText)}</span>`;
  });

  if (domainBadges.length === 0 && executions.length === 0) {
    return '';
  }

  const rowsHtml = executions.slice(-12).reverse().map(ex => {
    const meta = getWorkflowStepStatusMeta(ex.status);
    const edgeText = ex.transitionEdgeKind ? `边:${ex.transitionEdgeKind}` : '';
    const verdictText = ex.verdict ? `结论:${ex.verdict}` : '';
    const nextText = ex.nextStepId ? `→ ${ex.nextStepId}` : '';
    const loopTag = ex.loopIteration > 0 ? `循环#${ex.loopIteration}` : `第${ex.globalAttempt}次`;
    const note = ex.error || ex.summary || '';
    const dur = ex.endedAtUtc
      ? formatDuration(Math.max(0, (new Date(ex.endedAtUtc).getTime() - new Date(ex.startedAtUtc).getTime()) / 1000))
      : '进行中';
    return `
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${meta.cls}">${meta.icon} ${esc(ex.stepId)}</span>
        <span class="tag">${esc(ex.stepKind)}</span>
        <span class="tag">${esc(loopTag)}</span>
        ${edgeText ? `<span class="tag tag-plan">${esc(edgeText)}</span>` : ''}
        ${verdictText ? `<span class="tag">${esc(verdictText)}</span>` : ''}
        ${nextText ? `<span class="tag">${esc(nextText)}</span>` : ''}
        <span class="text-faint wf-exec-dur">${esc(dur)}</span>
        ${note ? `<div class="wf-exec-note">${esc(note)}</div>` : ''}
      </div>
    `;
  }).join('');

  return `
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>执行与循环轮次记录</strong>
        <div class="wf-loop-domains">${domainBadges.join(' ') || '<span class="text-faint">暂无有界循环迭代</span>'}</div>
      </div>
      ${rowsHtml ? `<div class="wf-exec-list">${rowsHtml}</div>` : ''}
    </div>
  `;
}

function renderHumanActionDetailSlot(
  payload: TaskDetailPayload,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks,
  ctx: DetailDrawerContext,
  sessionOpenHint: string
): void {
  const host = document.getElementById('detailSlotHuman');
  if (!host) return;
  const task = payload.detail.task;
  if (task.executionMode !== 'Manual') {
    host.innerHTML = '';
    lastRenderedHumanSlotKey = '';
    return;
  }

  // 在重渲染前抢先保留用户正在输入的草稿
  const prevSummaryEl = host.querySelector<HTMLTextAreaElement>('#humanCompleteSummary');
  if (prevSummaryEl) manualCompleteSummaryDraftByTask.set(task.id, prevSummaryEl.value);
  const prevCommitEl = host.querySelector<HTMLInputElement>('#humanCompleteCommit');
  if (prevCommitEl) manualCommitHashDraftByTask.set(task.id, prevCommitEl.value);
  const prevAssistInstrEl = host.querySelector<HTMLTextAreaElement>('#humanAssistInstruction');
  if (prevAssistInstrEl) manualAssistInstructionDraftByTask.set(task.id, prevAssistInstrEl.value);
  const prevAssistAdapterEl = host.querySelector<HTMLSelectElement>('#humanAssistAdapter');
  if (prevAssistAdapterEl) manualAssistAdapterByTask.set(task.id, prevAssistAdapterEl.value);

  const prerequisites = Array.isArray(payload.detail.prerequisites) ? payload.detail.prerequisites : [];
  const unmetDeps = prerequisites.filter(p => p.status !== 'Done' && p.status !== 'Cancelled');
  const isTerminal = task.status === 'Done' || task.status === 'Cancelled';
  const isReady = task.status === 'Waiting' && task.waitKind === 'HumanAction';
  const canConfirmComplete = !isTerminal && (isReady || task.status === 'Failed');
  const assistExpanded = manualAssistExpandedByTask.has(task.id);
  const adapters = ctx.adapters || [];

  const renderSig = JSON.stringify({
    id: task.id,
    status: task.status,
    waitKind: task.waitKind,
    desc: task.description,
    sessionId: task.sessionId || '',
    sessionTitle: task.sessionTitle || '',
    openHint: sessionOpenHint || '',
    unmetIds: unmetDeps.map(d => d.taskId),
    assistExpanded,
    adapters: adapters.map(a => `${a.name}:${a.isAvailable ? 1 : 0}`)
  });

  if (renderSig === lastRenderedHumanSlotKey && host.children.length > 0) {
    return;
  }
  lastRenderedHumanSlotKey = renderSig;

  const renderedDescHtml = task.description?.trim()
    ? renderMarkdownHtml(task.description)
    : '<p class="text-muted">（未填写操作说明，可点击上方「编辑工单」补充面向人类的 Markdown 指引）</p>';

  const summaryDraft = manualCompleteSummaryDraftByTask.get(task.id) ?? '';
  const commitDraft = manualCommitHashDraftByTask.get(task.id) ?? '';
  const assistInstrDraft = manualAssistInstructionDraftByTask.get(task.id) ?? '';
  const assistAdapterDraft = manualAssistAdapterByTask.get(task.id) ?? '';

  const adapterOptionsHtml = [
    `<option value=""${!assistAdapterDraft ? ' selected' : ''}>跟随当前仓库/用户默认环境</option>`,
    ...adapters.map(a => {
      const label = a.displayName || a.name;
      return `<option value="${esc(a.name)}"${assistAdapterDraft === a.name ? ' selected' : ''}>${esc(label)}（${a.isAvailable ? '就绪' : '未连'}）</option>`;
    })
  ].join('');

  const statusHeadline = isReady
    ? '👤 已就绪 · 等待您人工处理并确认完成'
    : task.status === 'Blocked'
      ? `⏳ 等待前置完成（${unmetDeps.map(d => `#${d.taskId}`).join('、') || '前置未就绪'}）`
      : task.status === 'Draft'
        ? '📝 草稿状态 · 发布后按前置依赖自动流转'
        : task.status === 'Failed'
          ? '⚠️ 当前处于需介入状态 · 可处理后确认完成或重新激活'
          : '';

  const assistSessionLinkHtml = task.sessionId
    ? `
      <div class="text-muted" style="font-size:11.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <span>最近协助会话：<strong>${esc(task.sessionTitle || task.sessionId)}</strong></span>
        ${sessionOpenHint ? `<code style="font-size:11px;">${esc(sessionOpenHint)}</code><button type="button" class="btn btn-xs" id="humanCopyAssistSessionBtn">复制</button>` : ''}
      </div>
    `
    : '';

  const workbenchHtml = !isTerminal
    ? `
      <div class="human-workbench-card ${task.status === 'Blocked' ? 'is-blocked' : ''}" id="humanWorkbenchCard">
        <div class="human-workbench-head">
          <div>
            <div style="font-weight:700;font-size:13px;">${esc(statusHeadline)}</div>
            <div class="text-muted" style="font-size:11.5px;margin-top:2px;">
              本工单为【人工参与】关卡，不自动调度 AI，且禁止 AI 通过 CLI/MCP 自动完单。
            </div>
          </div>
          <div class="action-bar">
            <button type="button" class="btn btn-sm" id="humanAssistToggleBtn" title="拉起一个 AI 会话协助调整上下游工单、修改计划或排查前置成果问题">
              🤖 ${assistExpanded ? '收起 AI 协助面板' : '拉起 AI 会话进行调整'}
            </button>
          </div>
        </div>
        ${assistSessionLinkHtml}
        ${canConfirmComplete ? `
          <div class="human-workbench-form">
            <label class="field">
              <span>处理备注 / 操作结果（可选，确认完成后会自动带入下游 AI 工单上下文）</span>
              <textarea id="humanCompleteSummary" rows="2" placeholder="例如：已审核通过并完成受保护分支推送 / 已在生产控制台完成密钥配置...">${esc(summaryDraft)}</textarea>
            </label>
            <div class="field-row" style="align-items:flex-end;">
              <label class="field" style="flex:1;">
                <span>相关提交哈希（可选，如手动推送 Git 受保护分支后的 commit）</span>
                <input id="humanCompleteCommit" type="text" class="mono" value="${esc(commitDraft)}" placeholder="留空表示无代码提交" />
              </label>
              <button type="button" class="btn btn-success" id="humanCompleteBtn" style="height:34px;flex-shrink:0;">✓ 确认完成并解锁下游</button>
            </div>
          </div>
        ` : ''}
        ${assistExpanded ? `
          <div class="human-assist-box" id="humanAssistBox">
            <div class="human-assist-box-head">
              <span>🤖 拉起 AI 协助会话（不改变本单待人工状态，不创建 Worktree）</span>
            </div>
            <label class="field">
              <span>补充指示（可选：告诉 AI 需要修改哪些下游工单、调整计划或核查什么问题）</span>
              <textarea id="humanAssistInstruction" rows="3" placeholder="例如：审核发现前置接口字段命名不规范，请帮我调整下游工单 #12 的描述并新增一个修复子单...">${esc(assistInstrDraft)}</textarea>
            </label>
            <div class="field-row" style="align-items:flex-end;">
              <label class="field" style="flex:1;">
                <span>执行环境（Harness）</span>
                <select id="humanAssistAdapter">${adapterOptionsHtml}</select>
              </label>
              <button type="button" class="btn btn-primary btn-sm" id="humanAssistLaunchBtn" style="height:32px;flex-shrink:0;">🚀 立即拉起 AI 协助会话</button>
            </div>
          </div>
        ` : ''}
      </div>
    `
    : '';

  host.innerHTML = `
    <div class="human-guide-card">
      <div class="human-guide-head">
        <div class="human-guide-title">
          <span class="tag tag-manual">👤 人工参与</span>
          <span>人工操作说明</span>
        </div>
        <span class="text-faint" style="font-size:11px;">Markdown 渲染</span>
      </div>
      <div class="md-body human-guide-body" id="humanGuideMarkdownBody">${renderedDescHtml}</div>
    </div>
    ${workbenchHtml}
  `;

  // 绑定 Markdown 内相对文档链接点击预览
  const mdBodyEl = host.querySelector<HTMLElement>('#humanGuideMarkdownBody');
  if (mdBodyEl) {
    mdBodyEl.querySelectorAll<HTMLAnchorElement>('a.md-rel-link').forEach(link => {
      link.onclick = (ev) => {
        ev.preventDefault();
        const rel = link.dataset.mdRelLink;
        if (!rel) return;
        callbacks.onOpenDocument({
          taskId: task.id,
          taskTitle: task.title,
          relativePath: rel,
          readOnly: isTerminal || Boolean(task.isArchived)
        });
      };
    });
  }

  const summaryEl = host.querySelector<HTMLTextAreaElement>('#humanCompleteSummary');
  if (summaryEl) {
    summaryEl.oninput = () => manualCompleteSummaryDraftByTask.set(task.id, summaryEl.value);
  }
  const commitEl = host.querySelector<HTMLInputElement>('#humanCompleteCommit');
  if (commitEl) {
    commitEl.oninput = () => manualCommitHashDraftByTask.set(task.id, commitEl.value);
  }
  const assistInstrEl = host.querySelector<HTMLTextAreaElement>('#humanAssistInstruction');
  if (assistInstrEl) {
    assistInstrEl.oninput = () => manualAssistInstructionDraftByTask.set(task.id, assistInstrEl.value);
  }
  const assistAdapterEl = host.querySelector<HTMLSelectElement>('#humanAssistAdapter');
  if (assistAdapterEl) {
    assistAdapterEl.onchange = () => manualAssistAdapterByTask.set(task.id, assistAdapterEl.value);
  }

  const copyAssistBtn = host.querySelector<HTMLButtonElement>('#humanCopyAssistSessionBtn');
  if (copyAssistBtn && sessionOpenHint) {
    copyAssistBtn.onclick = () => copyTextWithToast(sessionOpenHint, '已复制协助会话标识');
  }

  const toggleAssistBtn = host.querySelector<HTMLButtonElement>('#humanAssistToggleBtn');
  if (toggleAssistBtn) {
    toggleAssistBtn.onclick = () => {
      if (manualAssistExpandedByTask.has(task.id)) {
        manualAssistExpandedByTask.delete(task.id);
      } else {
        manualAssistExpandedByTask.add(task.id);
      }
      renderHumanActionDetailSlot(payload, transport, callbacks, ctx, sessionOpenHint);
    };
  }

  const completeBtn = host.querySelector<HTMLButtonElement>('#humanCompleteBtn');
  if (completeBtn) {
    completeBtn.onclick = () => {
      void (async () => {
        const note = (summaryEl?.value || '').trim() || '人工确认完成';
        const commitHash = (commitEl?.value || '').trim() || undefined;
        completeBtn.disabled = true;
        completeBtn.textContent = '提交中...';
        try {
          await transport.completeTask(task.id, note, commitHash);
          manualCompleteSummaryDraftByTask.delete(task.id);
          manualCommitHashDraftByTask.delete(task.id);
          manualAssistExpandedByTask.delete(task.id);
          lastRenderedHumanSlotKey = '';
          showToast(`人工参与工单 #${task.id} 已确认完成，已解锁下游工单`);
          await callbacks.onRefresh();
        } catch (err) {
          showToast(`确认完成失败：${(err as Error).message}`);
          completeBtn.disabled = false;
          completeBtn.textContent = '✓ 确认完成并解锁下游';
        }
      })();
    };
  }

  const launchAssistBtn = host.querySelector<HTMLButtonElement>('#humanAssistLaunchBtn');
  if (launchAssistBtn) {
    launchAssistBtn.onclick = () => {
      void (async () => {
        const instruction = (assistInstrEl?.value || '').trim() || undefined;
        const adapterName = (assistAdapterEl?.value || '').trim() || undefined;
        launchAssistBtn.disabled = true;
        launchAssistBtn.textContent = '正在拉起会话...';
        try {
          const res = await transport.launchAssistSession(task.id, { instruction, adapterName });
          manualAssistInstructionDraftByTask.delete(task.id);
          lastRenderedHumanSlotKey = '';
          showToast(`已拉起 AI 协助会话：${res.sessionTitle || res.sessionId}（${res.adapterName}）`);
          await callbacks.onRefresh();
        } catch (err) {
          showToast(`拉起 AI 协助会话失败：${(err as Error).message}`);
          launchAssistBtn.disabled = false;
          launchAssistBtn.textContent = '🚀 立即拉起 AI 协助会话';
        }
      })();
    };
  }
}

function renderWorkflowDetailSlot(
  payload: TaskDetailPayload,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks,
  _ctx: DetailDrawerContext,
  _sessionOpenHint: string
): void {
  const host = document.getElementById('detailSlotWorkflow');
  if (!host) return;
  const task = payload.detail.task;
  const isWorkflowTask = task.executionMode === 'Workflow' || Boolean(task.workflowId || task.workflowRunId);
  if (!isWorkflowTask) {
    destroyDetailRuntimeCanvas();
    host.innerHTML = '';
    delete host.dataset.wfSig;
    return;
  }

  const runId = task.workflowRunId || '';
  const wfRun = runId ? workflowRunCache.get(runId) : undefined;
  const wfAnalytics = runId ? workflowAnalyticsCache.get(runId) : undefined;
  const wfAnalyticsErr = runId ? workflowAnalyticsError.get(runId) : undefined;
  const wfExecutions = Array.isArray(wfRun?.executions) ? wfRun.executions : [];
  const preview = task.workflowId ? workflowPreviewCache.get(task.workflowId) : undefined;
  const isApprovalWait = task.status === 'Waiting' && task.waitKind === 'WorkflowApproval';
  const approvalCacheKey = runId ? getWorkflowApprovalCacheKey(runId, wfRun) : '';
  const cachedApproval = approvalCacheKey ? workflowApprovalCache.get(approvalCacheKey) : undefined;
  const pendingApproval = cachedApproval || wfRun?.pendingApproval || null;
  const approvalErr = approvalCacheKey ? workflowApprovalError.get(approvalCacheKey) : undefined;
  const maxSteps = wfRun?.maxTotalSteps || preview?.preview?.maxTotalSteps || 50;

  const sig = JSON.stringify({
    taskId: task.id,
    status: task.status,
    waitKind: task.waitKind,
    waitReason: task.waitReason,
    workflowId: task.workflowId,
    runId,
    runStatus: wfRun?.run?.status,
    currentStepId: wfRun?.run?.currentStepId,
    currentExecutionId: wfRun?.run?.currentExecutionId,
    currentRound: wfRun?.run?.currentRound,
    budgetExceeded: wfRun?.run?.budgetExceededTriggered,
    activeBranches: wfRun?.run?.activeParallelBranches?.map(b => `${b.branchId}:${b.status}:${b.sessionId || ''}`),
    totalSteps: wfRun?.run?.totalStepsExecuted,
    maxSteps,
    execLen: wfExecutions.length,
    lastExec: wfExecutions[wfExecutions.length - 1]?.status,
    lastExecUpdated: wfExecutions[wfExecutions.length - 1]?.endedAtUtc,
    hasPreview: Boolean(preview?.preview?.nodes?.length),
    approvalStep: pendingApproval?.stepId,
    approvalNonce: pendingApproval?.approvalNonce || '',
    requireNoteOnReject: Boolean(pendingApproval?.requireNoteOnReject),
    approvalErr,
    analyticsRounds: wfAnalytics?.rounds?.length ?? -1,
    analyticsTokens: wfAnalytics ? `${wfAnalytics.totalInputTokens}:${wfAnalytics.totalOutputTokens}:${wfAnalytics.totalCachedTokens}:${wfAnalytics.totalEstimatedCostUsd}` : '',
    analyticsErr: wfAnalyticsErr || '',
    viewMode: detailWfViewMode
  });

  if (host.dataset.wfSig === sig) {
    return;
  }

  // 在重新渲染前保存用户在审批意见框中的草稿，避免后台轮询或状态切换冲掉输入。
  const prevNoteEl = document.getElementById('wfApprovalNote') as HTMLTextAreaElement | null;
  if (prevNoteEl && runId) {
    workflowApprovalDraftByRun.set(runId, prevNoteEl.value);
  }
  destroyDetailRuntimeCanvas();
  host.dataset.wfSig = sig;

  let approvalCardHtml = '';
  if (isApprovalWait && runId) {
    const nonce = pendingApproval?.approvalNonce || '';
    const promptText = pendingApproval?.prompt || task.waitReason || '工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。';
    const draftVal = workflowApprovalDraftByRun.get(runId) || '';
    approvalCardHtml = `
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${esc(pendingApproval?.stepId || wfRun?.run?.currentStepId || 'approval')}</span>
            ${pendingApproval?.requireNoteOnReject ? '<span class="tag tag-warn">驳回必填说明</span>' : ''}
          </span>
        </div>
        <div class="wf-approval-prompt">${esc(promptText)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${pendingApproval?.requireNoteOnReject ? '填写审批意见（驳回时必须填写原因说明）...' : '填写审批意见或驳回修改指导（驳回时建议填写原因）...'}">${esc(draftVal)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${nonce
              ? '审批凭证已就绪，点击批准或驳回将立即驱动工作流推进。'
              : approvalErr
                ? `获取审批凭证失败：${esc(approvalErr)}`
                : '正在通过安全通道获取审批凭证 (approvalNonce)…'}
          </span>
          <div class="action-bar">
            ${!nonce ? '<button type="button" class="btn btn-sm" id="actWfRefreshApproval">刷新审批凭证</button>' : ''}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${nonce ? '' : 'disabled'}>✕ 驳回</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${nonce ? '' : 'disabled'}>✓ 批准并继续</button>
          </div>
        </div>
      </div>
    `;
  }

  const totalExecuted = wfRun?.run?.totalStepsExecuted ?? 0;
  const runStatusText = wfRun?.run?.status || (task.workflowRunId ? '加载中…' : '待启动');
  const currentRound = wfRun?.run?.currentRound ?? (wfAnalytics?.rounds?.length || 0);
  const canRenderGraph = Boolean(preview?.preview?.nodes?.length);
  const useGraphView = canRenderGraph && detailWfViewMode === 'graph';
  const analyticsHtml = runId
    ? renderWorkflowRoundAnalyticsHtml(wfAnalytics, {
        loading: !wfAnalytics && !wfAnalyticsErr,
        error: wfAnalyticsErr,
        refreshBtnId: 'actWfRefreshAnalytics',
        budgetExceededTriggered: wfRun?.run?.budgetExceededTriggered
      })
    : '';

  host.innerHTML = `
    ${approvalCardHtml}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>工作流执行进度</h3>
        <div class="action-bar" style="gap:6px;">
          <span class="text-muted" style="font-size:11.5px;">
            <code>${esc(task.workflowId || 'Workflow')}</code>
            · 状态 <strong>${esc(runStatusText)}</strong>
            · 步数 ${totalExecuted}/${maxSteps}
            ${currentRound > 0 ? ` · 轮次 <strong>R${currentRound}</strong>` : ''}
            ${wfRun?.run?.currentStepId ? ` · 当前 <code>${esc(wfRun.run.currentStepId)}</code>` : ''}
          </span>
          ${canRenderGraph ? `<button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${useGraphView ? '精简条' : '图视图'}</button>` : ''}
        </div>
      </div>
      ${useGraphView ? '<div id="detailWfGraphHost"></div>' : renderWorkflowStepProgressHtml(task, wfRun, preview)}
      ${renderActiveParallelBranchesHtml(wfRun)}
      ${renderWorkflowLoopRecordsHtml(wfRun, preview)}
      ${analyticsHtml}
    </div>
  `;

  document.getElementById('actWfToggleViewMode')?.addEventListener('click', () => {
    detailWfViewMode = detailWfViewMode === 'graph' ? 'strip' : 'graph';
    delete host.dataset.wfSig;
    renderWorkflowDetailSlot(payload, transport, callbacks, _ctx, _sessionOpenHint);
  });

  document.getElementById('actWfRefreshAnalytics')?.addEventListener('click', () => {
    if (!runId) return;
    workflowAnalyticsLastFetchAt.delete(runId);
    workflowAnalyticsError.delete(runId);
    void transport.getWorkflowAnalytics({ runId, includeRounds: true })
      .then(res => {
        workflowAnalyticsCache.set(runId, res);
        workflowAnalyticsLastFetchAt.set(runId, Date.now());
        if (mountedTaskId === task.id) {
          delete host.dataset.wfSig;
          renderWorkflowDetailSlot(payload, transport, callbacks, _ctx, _sessionOpenHint);
        }
      })
      .catch(err => {
        workflowAnalyticsError.set(runId, (err as Error).message);
        if (mountedTaskId === task.id) {
          delete host.dataset.wfSig;
          renderWorkflowDetailSlot(payload, transport, callbacks, _ctx, _sessionOpenHint);
        }
      });
  });

  if (useGraphView && preview?.preview) {
    const graphHost = document.getElementById('detailWfGraphHost');
    if (graphHost) {
      detailRuntimeCanvas = createWorkflowDagCanvas(graphHost, {
        mode: 'runtime',
        direction: 'LR',
        readOnly: true
      });
      detailRuntimeCanvas.render(buildDagFromPreview(preview.preview), {
        direction: 'LR',
        readOnly: true,
        fitIfFirst: true,
        runtimeOverlay: {
          run: wfRun?.run,
          executions: wfExecutions,
          currentPrompt: wfRun?.currentPrompt,
          isApprovalWait,
          onOpenArtifact: (artifactPath) => {
            callbacks.onOpenDocument({
              taskId: task.id,
              taskTitle: task.title,
              relativePath: artifactPath,
              mode: 'preview'
            });
          }
        }
      });
    }
  }

  if (isApprovalWait && runId) {
    const noteEl = document.getElementById('wfApprovalNote') as HTMLTextAreaElement | null;
    if (noteEl) {
      noteEl.oninput = () => {
        workflowApprovalDraftByRun.set(runId, noteEl.value);
      };
    }

    const refreshApprovalMetadata = () => {
      clearWorkflowApprovalCacheForRun(runId);
      const key = getWorkflowApprovalCacheKey(runId, workflowRunCache.get(runId));
      void transport.getWorkflowApproval(runId).then(res => {
        workflowApprovalCache.set(key, res);
        workflowApprovalError.delete(key);
        try {
          renderWorkflowDetailSlot(payload, transport, callbacks, _ctx, _sessionOpenHint);
        } catch (renderErr) {
          showToast(`刷新工作流视图失败：${(renderErr as Error).message}`);
        }
      }).catch(err => {
        workflowApprovalError.set(key, (err as Error).message);
        try {
          renderWorkflowDetailSlot(payload, transport, callbacks, _ctx, _sessionOpenHint);
        } catch {
          // ignore render errors during error recovery
        }
      });
    };

    const refreshBtn = document.getElementById('actWfRefreshApproval') as HTMLButtonElement | null;
    if (refreshBtn) {
      refreshBtn.onclick = refreshApprovalMetadata;
    }

    const resolveApproval = async (approved: boolean) => {
      const approveBtn = document.getElementById('actWfApprove') as HTMLButtonElement | null;
      const rejectBtn = document.getElementById('actWfReject') as HTMLButtonElement | null;
      try {
        const currentRun = workflowRunCache.get(runId);
        const currentKey = getWorkflowApprovalCacheKey(runId, currentRun);
        const latestApproval = workflowApprovalCache.get(currentKey) || currentRun?.pendingApproval;
        const nonce = latestApproval?.approvalNonce;
        if (!nonce) {
          showToast('尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证');
          return;
        }
        const noteElNow = document.getElementById('wfApprovalNote') as HTMLTextAreaElement | null;
        const note = noteElNow?.value.trim() || undefined;
        if (!approved && latestApproval?.requireNoteOnReject && !note) {
          showToast('该审批步骤要求驳回时必须填写原因说明');
          noteElNow?.focus();
          return;
        }
        if (approveBtn) approveBtn.disabled = true;
        if (rejectBtn) rejectBtn.disabled = true;
        await transport.resolveWorkflowApproval(runId, {
          approved,
          approvalNonce: nonce,
          note,
          expectedTaskRevision: task.revision
        });
        workflowApprovalDraftByRun.delete(runId);
        clearWorkflowApprovalCacheForRun(runId);
        workflowRunLastFetchAt.delete(runId);
        showToast(approved ? '已批准工作流审批，工作流将继续推进' : '已驳回当前工作流步骤');
        await callbacks.onRefresh();
      } catch (err) {
        const handled = await handleStaleRevisionConflict(err, {
          actionLabel: `工作流审批（工单 #${task.id}）`,
          onRefresh: () => callbacks.onRefresh()
        });
        if (!handled) {
          showToast(`工作流审批操作失败：${(err as Error).message}`);
        }
        clearWorkflowApprovalCacheForRun(runId);
        workflowRunLastFetchAt.delete(runId);
        refreshApprovalMetadata();
        if (approveBtn) approveBtn.disabled = false;
        if (rejectBtn) rejectBtn.disabled = false;
      }
    };

    const approveBtn = document.getElementById('actWfApprove');
    if (approveBtn) approveBtn.onclick = () => { void resolveApproval(true); };
    const rejectBtn = document.getElementById('actWfReject');
    if (rejectBtn) rejectBtn.onclick = () => { void resolveApproval(false); };
  }
}

async function hydrateWorkflowData(
  payload: TaskDetailPayload,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks,
  ctx: DetailDrawerContext,
  sessionOpenHint: string
): Promise<void> {
  const task = payload.detail.task;
  const isWorkflowTask = task.executionMode === 'Workflow' || Boolean(task.workflowId || task.workflowRunId);
  if (!isWorkflowTask) return;

  const tasks: Array<Promise<boolean>> = [];

  if (task.workflowId && !workflowPreviewCache.has(task.workflowId)) {
    const key = `preview:${task.workflowId}`;
    if (!workflowFetchInFlight.has(key)) {
      workflowFetchInFlight.add(key);
      tasks.push(
        transport.validateWorkflow(task.workflowId)
          .then(res => {
            workflowPreviewCache.set(task.workflowId!, res);
            return true;
          })
          .catch(() => false)
          .finally(() => { workflowFetchInFlight.delete(key); })
      );
    }
  }

  let runUpdated = false;
  if (task.workflowRunId) {
    const runId = task.workflowRunId;
    const cachedRun = workflowRunCache.get(runId);
    const lastAt = workflowRunLastFetchAt.get(runId) || 0;
    const isTerminalTask = ['Done', 'Cancelled'].includes(task.status);
    const shouldRefreshRun = !cachedRun || (!isTerminalTask && Date.now() - lastAt > 3000);
    if (shouldRefreshRun) {
      const key = `run:${runId}`;
      if (!workflowFetchInFlight.has(key)) {
        workflowFetchInFlight.add(key);
        workflowRunLastFetchAt.set(runId, Date.now());
        tasks.push(
          transport.getWorkflowRun(runId)
            .then(res => {
              if (!res?.run) return false;
              workflowRunCache.set(runId, res);
              if (res.run.status !== 'WaitingApproval' && !res.run.waitingApproval) {
                clearWorkflowApprovalCacheForRun(runId);
              } else if (res.pendingApproval?.approvalNonce) {
                const key = getWorkflowApprovalCacheKey(runId, res);
                workflowApprovalCache.set(key, res.pendingApproval);
                workflowApprovalError.delete(key);
              }
              runUpdated = true;
              return true;
            })
            .catch(() => false)
            .finally(() => { workflowFetchInFlight.delete(key); })
        );
      }
    }

    const cachedAnalytics = workflowAnalyticsCache.get(runId);
    const lastAnalyticsAt = workflowAnalyticsLastFetchAt.get(runId) || 0;
    const shouldRefreshAnalytics = !cachedAnalytics || (!isTerminalTask && Date.now() - lastAnalyticsAt > 5000);
    if (shouldRefreshAnalytics) {
      const aKey = `analytics:${runId}`;
      if (!workflowFetchInFlight.has(aKey)) {
        workflowFetchInFlight.add(aKey);
        workflowAnalyticsLastFetchAt.set(runId, Date.now());
        tasks.push(
          transport.getWorkflowAnalytics({ runId, includeRounds: true })
            .then(res => {
              workflowAnalyticsCache.set(runId, res);
              workflowAnalyticsError.delete(runId);
              return true;
            })
            .catch(err => {
              workflowAnalyticsError.set(runId, (err as Error).message);
              return true;
            })
            .finally(() => { workflowFetchInFlight.delete(aKey); })
        );
      }
    }

    const isApprovalWait = task.status === 'Waiting' && task.waitKind === 'WorkflowApproval';
    if (isApprovalWait) {
      const currentRun = workflowRunCache.get(runId);
      const approvalKey = getWorkflowApprovalCacheKey(runId, currentRun);
      const hasNonce = Boolean(currentRun?.pendingApproval?.approvalNonce || workflowApprovalCache.get(approvalKey)?.approvalNonce);
      const appKey = `approval:${approvalKey}`;
      if (!hasNonce && !workflowFetchInFlight.has(appKey)) {
        workflowFetchInFlight.add(appKey);
        tasks.push(
          transport.getWorkflowApproval(runId)
            .then(res => {
              const latestKey = getWorkflowApprovalCacheKey(runId, workflowRunCache.get(runId));
              workflowApprovalCache.set(latestKey, res);
              workflowApprovalError.delete(latestKey);
              return true;
            })
            .catch(err => {
              const latestKey = getWorkflowApprovalCacheKey(runId, workflowRunCache.get(runId));
              workflowApprovalError.set(latestKey, (err as Error).message);
              return true;
            })
            .finally(() => { workflowFetchInFlight.delete(appKey); })
        );
      }
    } else {
      clearWorkflowApprovalCacheForRun(runId);
    }
  }

  if (tasks.length === 0) return;
  try {
    const results = await Promise.all(tasks);
    if (mountedTaskId !== task.id) return;
    if (results.some(Boolean)) {
      if (runUpdated) {
        updateDynamicSlots(payload, transport, callbacks, ctx, sessionOpenHint);
      } else {
        renderHumanActionDetailSlot(payload, transport, callbacks, ctx, sessionOpenHint);
  renderWorkflowDetailSlot(payload, transport, callbacks, ctx, sessionOpenHint);
  renderGovernanceScopeSlot(payload, transport, callbacks);
  renderCheckpointsSlot(payload, transport, callbacks);
      }
    }
  } catch (err) {
    showToast(`同步工作流详情失败：${(err as Error).message}`);
  }
}


function renderGovernanceScopeSlot(
  payload: TaskDetailPayload,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks
): void {
  const host = document.getElementById('detailSlotGovernance');
  if (!host) return;
  const task = payload.detail.task;
  const gov = payload.detail.governance;
  const pendingCount = gov?.pendingExpandCount ?? 0;
  const hasGovernanceActivity = Boolean(
    gov && (pendingCount > 0 || (gov.scopeRevision ?? 0) > 0 || (gov.excludedScopeCount ?? 0) > 0 || ['Done', 'Cancelled', 'Failed'].includes(task.status))
  );

  if (!hasGovernanceActivity) {
    governanceDetailCache.delete(task.id);
    host.innerHTML = '';
    return;
  }

  const cached = governanceDetailCache.get(task.id);
  if (!cached && !governanceFetchInFlight.has(task.id)) {
    governanceFetchInFlight.add(task.id);
    void transport.getTaskGovernance(task.id)
      .then(res => {
        governanceDetailCache.set(task.id, res);
        if (mountedTaskId === task.id) {
          renderGovernanceScopeSlot(payload, transport, callbacks);
        }
      })
      .catch(() => {
        // ignore transient governance fetch failure
      })
      .finally(() => {
        governanceFetchInFlight.delete(task.id);
      });
  }

  const allRevisions = cached?.scopeRevisions || [];
  const pendingList = cached
    ? (cached.pendingScopeRevisions && cached.pendingScopeRevisions.length > 0
      ? cached.pendingScopeRevisions
      : allRevisions.filter(r => r.status === 'Pending'))
    : [];
  const historyList = allRevisions.filter(r => r.status !== 'Pending');

  if (pendingCount <= 0 && pendingList.length === 0 && historyList.length === 0) {
    host.innerHTML = '';
    return;
  }

  const renderStatusTag = (status: string): string => {
    const label = SCOPE_REVISION_STATUS_LABELS[status] || status;
    const cls = status === 'Approved'
      ? 'tag-hash'
      : status === 'Pending'
        ? 'tag-warn'
        : status === 'Rejected'
          ? 'tag-err'
          : '';
    return `<span class="tag ${cls}">${esc(label)}</span>`;
  };

  host.innerHTML = `
    <div class="section" style="${pendingCount > 0 ? 'border-color:color-mix(in srgb, var(--warn) 60%, var(--border));' : ''}">
      <div class="section-head">
        <h3>${pendingCount > 0 ? `⚠ 待审批扩范围申请（${pendingCount} · r${task.revision ?? 1}）` : `🛡 范围变更与豁免记录（${historyList.length} · r${task.revision ?? 1}）`}</h3>
        <button type="button" class="btn btn-xs" id="actRefreshGovScope">刷新申请</button>
      </div>
      ${pendingCount > 0 && pendingList.length === 0
        ? '<div class="text-muted" style="font-size:12px;">正在加载待审批扩范围明细…</div>'
        : pendingList.map(req => `
            <div class="checkpoint-row" style="margin-top:4px;flex-direction:column;align-items:stretch;gap:6px;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div style="min-width:0;flex:1;">
                  <div>
                    <strong>申请 #${req.id}</strong> ${renderStatusTag(req.status)}
                    ${req.isExcludedOverride ? ' <span class="tag tag-warn">黑名单精确豁免</span>' : ''}
                    · <span class="mono">${esc((req.addedPaths || []).join(', '))}</span>
                  </div>
                  ${req.reason ? `<div class="text-muted" style="font-size:11.5px;margin-top:2px;">理由：${esc(req.reason)}</div>` : ''}
                </div>
                <button type="button" class="btn btn-success btn-xs" data-approve-scope-id="${req.id}">✓ 批准扩范围</button>
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:11.5px;">
                <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
                  <input type="checkbox" data-override-scope-id="${req.id}" ${req.isExcludedOverride ? 'checked' : ''} />
                  <span>允许黑名单精确豁免 (allowExcludedOverride)</span>
                </label>
                <input type="text" data-approval-text-id="${req.id}" placeholder="审批意见/豁免依据（豁免时必填）" style="flex:1;min-width:160px;font-size:11.5px;padding:2px 6px;" />
              </div>
            </div>
          `).join('')}
      ${historyList.length > 0
        ? `
          <div style="margin-top:${pendingList.length > 0 ? '8px' : '2px'};display:flex;flex-direction:column;gap:4px;">
            ${historyList.slice().reverse().map(rev => `
              <div class="checkpoint-row" style="margin-top:2px;">
                <div style="min-width:0;flex:1;font-size:12px;">
                  <div>
                    <strong>#${rev.id}${rev.revision > 0 ? ` · Rev.${rev.revision}` : ''}</strong>
                    ${renderStatusTag(rev.status)}
                    ${rev.isExcludedOverride ? ' <span class="tag tag-warn">黑名单精确豁免</span>' : ''}
                    · <span class="mono">${esc((rev.addedPaths || []).join(', '))}</span>
                  </div>
                  ${(rev.approvalText || rev.reason) ? `<div class="text-muted" style="font-size:11.5px;margin-top:2px;">${esc(rev.approvalText || rev.reason || '')}</div>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        `
        : ''}
    </div>
  `;

  host.querySelector<HTMLButtonElement>('#actRefreshGovScope')?.addEventListener('click', () => {
    governanceDetailCache.delete(task.id);
    renderGovernanceScopeSlot(payload, transport, callbacks);
  });

  host.querySelectorAll<HTMLButtonElement>('[data-approve-scope-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pendingRevisionId = Number(btn.dataset.approveScopeId);
      const overrideEl = host.querySelector<HTMLInputElement>(`[data-override-scope-id="${pendingRevisionId}"]`);
      const approvalInput = host.querySelector<HTMLInputElement>(`[data-approval-text-id="${pendingRevisionId}"]`);
      const allowExcludedOverride = Boolean(overrideEl?.checked);
      const rawApprovalText = approvalInput?.value.trim() || '';
      const approvalText = rawApprovalText || (allowExcludedOverride ? '人工在看板 UI 批准黑名单精确豁免' : undefined);
      btn.disabled = true;
      void (async () => {
        try {
          await transport.approveExpandScope(task.id, {
            pendingRevisionId,
            allowExcludedOverride,
            ...(approvalText ? { approvalText } : {}),
            expectedRevision: task.revision
          });
          governanceDetailCache.delete(task.id);
          showToast(`工单 #${task.id} 扩范围申请 #${pendingRevisionId} 已批准${allowExcludedOverride ? '（含黑名单精确豁免）' : ''}`);
          await callbacks.onRefresh();
        } catch (err) {
          const handled = await handleStaleRevisionConflict(err, {
            actionLabel: `批准工单 #${task.id} 扩范围申请 #${pendingRevisionId}`,
            onRefresh: async () => {
              governanceDetailCache.delete(task.id);
              await callbacks.onRefresh();
            }
          });
          if (!handled) {
            showToast(`批准扩范围失败：${(err as Error).message}`);
          }
          btn.disabled = false;
        }
      })();
    });
  });
}

function renderCheckpointsSlot(
  payload: TaskDetailPayload,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks
): void {
  const host = document.getElementById('detailSlotCheckpoints');
  if (!host) return;
  const task = payload.detail.task;
  const isOpen = checkpointsOpenByTask.has(task.id);
  const cached = checkpointsCache.get(task.id);

  if (isOpen && !cached && !checkpointsFetchInFlight.has(task.id)) {
    checkpointsFetchInFlight.add(task.id);
    void transport.listCheckpoints(task.id)
      .then(res => {
        checkpointsCache.set(task.id, Array.isArray(res?.checkpoints) ? res.checkpoints : []);
        if (mountedTaskId === task.id) {
          renderCheckpointsSlot(payload, transport, callbacks);
        }
      })
      .catch(() => {
        checkpointsCache.set(task.id, []);
        if (mountedTaskId === task.id) {
          renderCheckpointsSlot(payload, transport, callbacks);
        }
      })
      .finally(() => {
        checkpointsFetchInFlight.delete(task.id);
      });
  }

  const list = cached || [];
  const rollbackForbidden = task.executionMode === 'PlanOnly';

  host.innerHTML = `
    <div class="section">
      <div class="section-head">
        <h3>📍 检查点（Checkpoints${cached ? ` · ${list.length}` : ''}）</h3>
        <div class="action-bar" style="gap:5px;">
          ${isOpen ? '<button type="button" class="btn btn-xs" id="actRefreshCheckpoints">刷新</button>' : ''}
          <button type="button" class="btn btn-xs" id="actToggleCheckpoints">${isOpen ? '收起' : '展开管理 / 回滚'}</button>
        </div>
      </div>
      ${isOpen ? `
        <div class="action-bar" style="margin-bottom:6px;">
          <input id="detailCheckpointLabelInput" type="text" placeholder="可选检查点标签（如 before-fix）" style="flex:1;min-width:160px;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:6px;padding:4px 8px;font-size:12px;" />
          <button type="button" class="btn btn-primary btn-xs" id="actSaveCheckpoint">+ 保存检查点</button>
        </div>
        ${rollbackForbidden ? '<div class="banner banner-warn" style="margin-bottom:6px;font-size:11.5px;">🔒 PlanOnly 只读方案模式下禁止执行检查点回滚。</div>' : ''}
        ${!cached
          ? '<div class="text-muted" style="font-size:12px;">正在读取检查点列表…</div>'
          : list.length === 0
            ? '<div class="text-muted" style="font-size:12px;">暂无检查点记录。</div>'
            : `<div class="stack-sm">
                ${list.map(cp => `
                  <div class="checkpoint-row">
                    <div style="min-width:0;flex:1;">
                      <strong class="mono">${esc(cp.checkpointId)}</strong>
                      ${cp.label ? ` · ${esc(cp.label)}` : ''}
                      <div class="text-muted" style="font-size:11px;">${cp.changedFileCount} 文件 · ${esc(formatTime(cp.createdAtUtc))}</div>
                    </div>
                    <button type="button" class="btn btn-warn btn-xs" data-rollback-cp="${esc(cp.checkpointId)}" ${rollbackForbidden ? 'disabled' : ''}>↺ 回滚到此检查点</button>
                  </div>
                `).join('')}
              </div>`}
      ` : '<div class="text-muted" style="font-size:11.5px;">支持全 VCS 检查点保存与带人工分叉保护（409 WORKSPACE_DIVERGED）的安全回滚。</div>'}
    </div>
  `;

  host.querySelector<HTMLButtonElement>('#actToggleCheckpoints')?.addEventListener('click', () => {
    if (checkpointsOpenByTask.has(task.id)) {
      checkpointsOpenByTask.delete(task.id);
    } else {
      checkpointsOpenByTask.add(task.id);
    }
    renderCheckpointsSlot(payload, transport, callbacks);
  });

  host.querySelector<HTMLButtonElement>('#actRefreshCheckpoints')?.addEventListener('click', () => {
    checkpointsCache.delete(task.id);
    renderCheckpointsSlot(payload, transport, callbacks);
  });

  host.querySelector<HTMLButtonElement>('#actSaveCheckpoint')?.addEventListener('click', () => {
    const inputEl = document.getElementById('detailCheckpointLabelInput') as HTMLInputElement | null;
    const label = inputEl?.value.trim() || undefined;
    void (async () => {
      try {
        await transport.saveCheckpoint(task.id, label);
        checkpointsCache.delete(task.id);
        showToast(`工单 #${task.id} 已保存检查点`);
        renderCheckpointsSlot(payload, transport, callbacks);
      } catch (err) {
        showToast(`保存检查点失败：${(err as Error).message}`);
      }
    })();
  });

  host.querySelectorAll<HTMLButtonElement>('[data-rollback-cp]').forEach(btn => {
    btn.addEventListener('click', () => {
      const checkpointId = btn.dataset.rollbackCp || '';
      if (!checkpointId) return;
      btn.disabled = true;
      void (async () => {
        try {
          await transport.rollbackCheckpoint(task.id, checkpointId, false);
          checkpointsCache.delete(task.id);
          showToast(`工单 #${task.id} 已回滚至检查点 ${checkpointId}`);
          await callbacks.onRefresh();
        } catch (err) {
          const handledDiverged = await handleWorkspaceDivergedConflict(err, {
            checkpointId,
            onForceRollback: async () => {
              await transport.rollbackCheckpoint(task.id, checkpointId, true);
              checkpointsCache.delete(task.id);
              showToast(`工单 #${task.id} 已强制回滚至检查点 ${checkpointId}`);
              await callbacks.onRefresh();
            }
          });
          if (!handledDiverged) {
            const handledStale = await handleStaleRevisionConflict(err, {
              actionLabel: `回滚工单 #${task.id} 检查点 ${checkpointId}`,
              onRefresh: () => callbacks.onRefresh()
            });
            if (!handledStale) {
              showToast(`回滚检查点失败：${(err as Error).message}`);
            }
          }
          btn.disabled = false;
        }
      })();
    });
  });
}

function renderSteeringStatusBadge(note: TaskSteeringNote): string {
  if (note.consumedAtUtc) {
    if (note.deliveryChannel === 'live_delivered') {
      return '<span class="tag tag-hash">已即时投递</span>';
    }
    const execHint = note.consumedByStepExecutionId ? ` · ${esc(note.consumedByStepExecutionId)}` : '';
    return `<span class="tag tag-hash">已消费${execHint}</span>`;
  }
  if (note.deliveryChannel === 'degraded_to_step_boundary') {
    return '<span class="tag tag-warn">已降级排队（下一步生效）</span>';
  }
  return '<span class="tag tag-warn">已排队（下一步生效）</span>';
}

function renderSteeringSlot(task: TaskItem, transport: BoardTransport): void {
  const section = document.getElementById('detailSteeringSection');
  const heading = document.getElementById('detailSteeringHeading');
  const metaEl = document.getElementById('detailSteeringMeta');
  const capHintEl = document.getElementById('detailSteeringCapHint');
  const listEl = document.getElementById('detailSteeringList');
  const formEl = document.getElementById('steerTaskForm') as HTMLFormElement | null;
  if (!section || !heading || !metaEl || !capHintEl || !listEl) return;

  const isTerminal = task.status === 'Done' || task.status === 'Cancelled' || Boolean(task.isArchived);
  const cached = steeringCache.get(task.id);
  const now = Date.now();
  const lastFetched = steeringLastFetchAt.get(task.id) ?? 0;

  if (!steeringFetchInFlight.has(task.id) && (!cached || now - lastFetched >= 5000)) {
    steeringFetchInFlight.add(task.id);
    steeringLastFetchAt.set(task.id, now);
    void transport.listSteeringNotes(task.id).then(res => {
      steeringCache.set(task.id, res);
      if (mountedTaskId === task.id) {
        renderSteeringSlot(task, transport);
      }
    }).catch(() => {
      // 忽略暂态刷新失败，保留缓存。
    }).finally(() => {
      steeringFetchInFlight.delete(task.id);
    });
  }

  const notes = cached?.notes ?? [];
  const pendingCount = cached?.pendingCount ?? notes.filter(n => !n.consumedAtUtc).length;

  // 终态且无历史补充指令时隐藏；运行中/排队/等待/规划态或已有记录时始终展示。
  if (isTerminal && notes.length === 0) {
    section.classList.add('hidden');
    return;
  }
  section.classList.remove('hidden');

  heading.textContent = pendingCount > 0
    ? `补充指令（下一步生效 · 待消费 ${pendingCount}）`
    : `补充指令（下一步生效 · 共 ${notes.length}）`;
  metaEl.textContent = cached?.adapterName
    ? `${cached.adapterName}${cached.supportsLiveSteering ? ' · 支持即时追发' : ' · 仅步骤边界安全排队'}`
    : '';

  if (cached && cached.supportsLiveSteering === false && cached.steeringDegradationReason) {
    capHintEl.textContent = `ℹ ${cached.steeringDegradationReason}`;
  } else if (cached && cached.supportsLiveSteering) {
    capHintEl.textContent = '默认在下一步骤边界注入动态尾部（不破坏 Prefix Cache）；勾选即时追发可尝试原地投递活跃会话。';
  } else {
    capHintEl.textContent = '追加的纠偏指令默认在下一步骤边界自动注入动态尾部，无需取消或重启当前步骤。';
  }

  if (formEl) {
    formEl.classList.toggle('hidden', isTerminal);
  }

  listEl.innerHTML = notes.length > 0
    ? notes.map(n => `
        <div class="msg-item ${n.consumedAtUtc ? '' : 'msg-unread'}">
          <div class="msg-head">
            <span><strong>${esc(n.author || 'human')}</strong> · <span class="tag">#${n.id} · r${n.baseRevision}</span> ${renderSteeringStatusBadge(n)}</span>
            <span class="text-muted">${formatTime(n.createdAtUtc)}</span>
          </div>
          <div class="msg-body">${esc(n.content)}</div>
        </div>
      `).join('')
    : '<div class="text-muted">暂无运行中补充指令</div>';
}
