import { tickLiveClock } from '../components/liveClock';
import { computeFallbackSubtaskProgress, renderSubtaskProgressBar } from '../components/subtaskProgressBar';
import {
  buildMergeQueueEntryMap,
  buildTestRunByTaskMap,
  renderCardMergeProgress,
  renderCardTestProgress
} from '../components/testProgressBar';
import type {
  ActiveMergeStatus,
  BoardPayload,
  MergeQueueEntrySnapshot,
  ScheduledTaskItem,
  SessionActivityStatus,
  SubtaskProgressSummary,
  TagItem,
  TaskItem,
  TestRunRecord
} from '../types';
import { STATUS_LABELS, classifyTaskMergeFailure, confirmAction, esc, formatCountdown, formatDuration, getTaskStatusLabel, shortHash } from '../utils';
import { formatShortWorkflowRef } from '../utils/workflowUi';
import { svgIcon } from '../utils/icons';

export interface BoardViewCallbacks {
  onSelectTask: (taskId: number) => void;
  onToggleTaskSelection: (taskId: number, checked: boolean, shiftKey: boolean, orderedVisibleIds: number[]) => void;
  onToggleSectionSelection: (taskIds: number[], checked: boolean) => void;
  onOpenTaskFolder: (taskId: number) => void;
  onForceWake: (taskId: number) => void;
  onArchiveTask: (taskId: number, archived: boolean) => void;
  onBulkArchiveDone: (taskIds: number[]) => void;
  onApprovePlan: (taskId: number) => void;
  onCompleteManualTask: (taskId: number) => void;
  onRetryTask: (taskId: number) => void;
  onStartTaskNow: (taskId: number) => void;
  onToggleTreeNode: (taskId: number) => void;
  onSetTreeCollapsedAll: (parentIds: number[], collapsed: boolean) => void;
  onToggleArchivedSection: () => void;
}

export interface BoardViewUiState {
  archivedSectionExpanded: boolean;
  collapsedTaskIds: Set<number>;
  selectedTaskIds: Set<number>;
}

interface TreeNode {
  task: TaskItem;
  children: TreeNode[];
  parentInSameSection: boolean;
}

interface CardRenderContext {
  boardState: BoardPayload;
  taskById: Map<number, TaskItem>;
  tagById: Map<number, TagItem>;
  blockingSchedulesByTaskId: Map<number, ScheduledTaskItem[]>;
  staleSet: Set<number>;
  sessionActivities: Record<string, SessionActivityStatus>;
  unreadCounts: Record<string, number>;
  subtaskProgressMap: Map<number, SubtaskProgressSummary>;
  testRunByTaskMap: Map<number, TestRunRecord>;
  mergeEntryByTaskMap: Map<number, MergeQueueEntrySnapshot>;
  activeMerge: ActiveMergeStatus | null;
  statusEnteredAtByTask: Record<string, string>;
  collapsedTaskIds: Set<number>;
  selectedTaskIds: Set<number>;
}

type BoardSectionKind = 'attention' | 'main' | 'archived';

type VirtualBoardItem =
  | {
      kind: 'section-head';
      key: string;
      section: BoardSectionKind;
      estimatedHeight: number;
      isSolo: boolean;
      hasItems: boolean;
      isCollapsed: boolean;
      html: string;
    }
  | {
      kind: 'section-empty';
      key: string;
      section: BoardSectionKind;
      estimatedHeight: number;
      isLastInSection: boolean;
      html: string;
    }
  | {
      kind: 'task-row';
      key: string;
      section: BoardSectionKind;
      task: TaskItem;
      depth: number;
      hasChildren: boolean;
      isExpanded: boolean;
      isTreeSection: boolean;
      showEnteredWait: boolean;
      parentInSameSection: boolean;
      isLastInSection: boolean;
      estimatedHeight: number;
    }
  | {
      kind: 'section-gap';
      key: string;
      estimatedHeight: number;
    };

interface VirtualBoardState {
  container: HTMLElement;
  spacerEl: HTMLElement;
  windowEl: HTMLElement;
  items: VirtualBoardItem[];
  offsets: number[];
  totalHeight: number;
  measuredHeights: Map<string, number>;
  lastContainerWidth: number;
  lastRenderStart: number;
  lastRenderEnd: number;
  ctx: CardRenderContext;
  callbacks: BoardViewCallbacks;
  mainParentIds: number[];
  archivedParentIds: number[];
  doneIds: number[];
  sectionTaskIds: Record<BoardSectionKind, number[]>;
  orderedVisibleTaskIds: number[];
  scrollRafId: number | null;
  measureRafId: number | null;
  resizeObserver: ResizeObserver | null;
  onScroll: () => void;
  onClick: (ev: MouseEvent) => void;
  onKeyDown: (ev: KeyboardEvent) => void;
}

const NOT_STARTED_STATUSES = new Set(['Draft', 'Blocked', 'Queued']);
const IN_PROGRESS_STATUSES = new Set(['Planning', 'Running', 'Waiting', 'MergeQueued']);
const COMPLETED_STATUSES = new Set(['Done', 'Cancelled']);
const VIRTUAL_OVERSCAN = 8;

let activeBoardState: VirtualBoardState | null = null;

export function unmountBoardView(container: HTMLElement): void {
  if (activeBoardState && activeBoardState.container === container) {
    container.removeEventListener('scroll', activeBoardState.onScroll);
    container.removeEventListener('click', activeBoardState.onClick);
    container.removeEventListener('keydown', activeBoardState.onKeyDown);
    if (activeBoardState.resizeObserver) {
      activeBoardState.resizeObserver.disconnect();
    }
    if (activeBoardState.scrollRafId !== null) {
      window.cancelAnimationFrame(activeBoardState.scrollRafId);
    }
    if (activeBoardState.measureRafId !== null) {
      window.cancelAnimationFrame(activeBoardState.measureRafId);
    }
    activeBoardState = null;
  }
  delete container.dataset.vboardMounted;
}

export function scrollBoardToSection(container: HTMLElement, section: BoardSectionKind): void {
  const state = activeBoardState;
  if (!state || state.container !== container) return;
  const idx = state.items.findIndex(item => item.kind === 'section-head' && item.section === section);
  if (idx < 0) return;
  const targetTop = Math.max(0, (state.offsets[idx] ?? 0) - 8);
  container.scrollTo({ top: targetTop, behavior: 'smooth' });
}

export function scrollBoardToTask(container: HTMLElement, taskId: number): boolean {
  const state = activeBoardState;
  if (!state || state.container !== container) return false;
  const idx = state.items.findIndex(item => item.kind === 'task-row' && item.task.id === taskId);
  if (idx < 0) return false;
  const itemTop = state.offsets[idx] ?? 0;
  const viewH = container.clientHeight || window.innerHeight || 640;
  const targetTop = Math.max(0, itemTop - Math.round(viewH * 0.25));
  container.scrollTo({ top: targetTop, behavior: 'smooth' });
  renderVirtualWindow(state, false);
  return true;
}

export function renderBoardView(
  container: HTMLElement,
  boardState: BoardPayload,
  uiState: BoardViewUiState,
  callbacks: BoardViewCallbacks
): void {
  const { snapshot, mergeQueue } = boardState;
  const tasks = Array.isArray(snapshot?.tasks) ? snapshot.tasks : [];
  const tags = Array.isArray(snapshot?.tags) ? snapshot.tags : [];
  const tagById = new Map<number, TagItem>(tags.map(t => [t.id, t]));
  const blockingSchedulesByTaskId = new Map<number, ScheduledTaskItem[]>();
  for (const sch of snapshot?.scheduledTasks || []) {
    if (sch.hasOverlapWarning && sch.lastTaskId) {
      const list = blockingSchedulesByTaskId.get(sch.lastTaskId) || [];
      list.push(sch);
      blockingSchedulesByTaskId.set(sch.lastTaskId, list);
    }
  }

  const staleSet = new Set<number>(snapshot?.staleSessionTaskIds || []);
  const sessionActivities = snapshot?.sessionActivities || {};
  const unreadCounts = snapshot?.unreadMessageCounts || {};
  const subtaskProgressMap = buildSubtaskProgressMap(tasks, snapshot?.subtaskProgressByTaskId);
  const testRunByTaskMap = buildTestRunByTaskMap(boardState.testQueue);
  const mergeEntryByTaskMap = buildMergeQueueEntryMap(mergeQueue);
  const activeMerge = mergeQueue?.active ?? null;
  const taskById = new Map(tasks.map(t => [t.id, t]));
  const statusEnteredAtByTask = snapshot?.statusEnteredAtUtcByTaskId || {};

  const ctx: CardRenderContext = {
    boardState,
    taskById,
    tagById,
    blockingSchedulesByTaskId,
    staleSet,
    sessionActivities,
    unreadCounts,
    subtaskProgressMap,
    testRunByTaskMap,
    mergeEntryByTaskMap,
    activeMerge,
    statusEnteredAtByTask,
    collapsedTaskIds: uiState.collapsedTaskIds,
    selectedTaskIds: uiState.selectedTaskIds
  };

  // 1. 分区一：【需介入、待审核】按进入该状态的先后顺序排序（含工作流人工审批与人工参与工单）
  const isAttentionTask = (t: TaskItem): boolean =>
    !t.isArchived && (
      t.status === 'Failed'
      || t.status === 'PlanReady'
      || (t.status === 'Waiting' && (t.waitKind === 'WorkflowApproval' || t.waitKind === 'HumanAction'))
    );

  const attentionTasks = tasks
    .filter(isAttentionTask)
    .sort((a, b) => {
      const ta = resolveStatusEnteredMs(a, statusEnteredAtByTask);
      const tb = resolveStatusEnteredMs(b, statusEnteredAtByTask);
      return ta - tb || a.id - b.id;
    });

  // 2. 分区二：【未开始、进行中、已完成】按父子关系成树，同级按单号升序
  const mainTasks = tasks.filter(
    t => !t.isArchived && !isAttentionTask(t)
  );
  const mainForest = buildTaskForest(mainTasks);
  const mainParentIds = collectParentIds(mainForest);

  const notStartedCount = mainTasks.filter(t => NOT_STARTED_STATUSES.has(t.status)).length;
  const inProgressCount = mainTasks.filter(t => IN_PROGRESS_STATUSES.has(t.status)).length;
  const completedCount = mainTasks.filter(t => COMPLETED_STATUSES.has(t.status)).length;
  const doneIds = mainTasks.filter(t => t.status === 'Done').map(t => t.id);

  // 3. 分区三：【已归档】（默认收起）按父子关系成树，顶层按单号倒序，子单按单号升序
  const archivedTasks = tasks.filter(t => Boolean(t.isArchived));
  const archivedCountDisplay = uiState.archivedSectionExpanded
    ? archivedTasks.length
    : (snapshot.archivedTaskCount ?? archivedTasks.length);
  const archivedForest = uiState.archivedSectionExpanded ? buildTaskForest(archivedTasks, 'desc') : [];
  const archivedParentIds = collectParentIds(archivedForest);

  const state = ensureMountedVirtualBoard(container, ctx, callbacks);
  const containerWidth = container.clientWidth || window.innerWidth || 1024;
  if (state.lastContainerWidth > 0 && Math.abs(containerWidth - state.lastContainerWidth) > 12) {
    state.measuredHeights.clear();
  }
  state.lastContainerWidth = containerWidth;
  state.ctx = ctx;
  state.callbacks = callbacks;
  state.mainParentIds = mainParentIds;
  state.archivedParentIds = archivedParentIds;
  state.doneIds = doneIds;
  state.sectionTaskIds = {
    attention: attentionTasks.map(t => t.id),
    main: mainTasks.map(t => t.id),
    archived: uiState.archivedSectionExpanded ? archivedTasks.map(t => t.id) : []
  };

  const items = buildVirtualItems({
    attentionTasks,
    mainTasksCount: mainTasks.length,
    mainForest,
    mainParentIds,
    notStartedCount,
    inProgressCount,
    completedCount,
    doneIds,
    archivedCountDisplay,
    archivedForest,
    archivedParentIds,
    archivedExpanded: uiState.archivedSectionExpanded,
    collapsedTaskIds: uiState.collapsedTaskIds,
    selectedTaskIds: uiState.selectedTaskIds,
    sectionTaskIds: state.sectionTaskIds,
    containerWidth
  });

  state.orderedVisibleTaskIds = items
    .filter((item): item is Extract<VirtualBoardItem, { kind: 'task-row' }> => item.kind === 'task-row')
    .map(item => item.task.id);
  state.items = items;
  recomputeOffsets(state);
  renderVirtualWindow(state, true);
}

function ensureMountedVirtualBoard(
  container: HTMLElement,
  ctx: CardRenderContext,
  callbacks: BoardViewCallbacks
): VirtualBoardState {
  if (activeBoardState && activeBoardState.container === container && container.dataset.vboardMounted === '1') {
    return activeBoardState;
  }

  unmountBoardView(container);

  container.className = 'board-vertical';
  container.dataset.vboardMounted = '1';
  container.innerHTML = `
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;

  const spacerEl = container.querySelector<HTMLElement>('.vboard-spacer')!;
  const windowEl = container.querySelector<HTMLElement>('.vboard-window')!;

  const state: VirtualBoardState = {
    container,
    spacerEl,
    windowEl,
    items: [],
    offsets: [0],
    totalHeight: 0,
    measuredHeights: new Map<string, number>(),
    lastContainerWidth: container.clientWidth || window.innerWidth || 1024,
    lastRenderStart: -1,
    lastRenderEnd: -1,
    ctx,
    callbacks,
    mainParentIds: [],
    archivedParentIds: [],
    doneIds: [],
    sectionTaskIds: { attention: [], main: [], archived: [] },
    orderedVisibleTaskIds: [],
    scrollRafId: null,
    measureRafId: null,
    resizeObserver: null,
    onScroll: () => {
      if (state.scrollRafId !== null) return;
      state.scrollRafId = window.requestAnimationFrame(() => {
        state.scrollRafId = null;
        renderVirtualWindow(state, false);
      });
    },
    onClick: (ev: MouseEvent) => handleDelegatedClick(ev, state),
    onKeyDown: (ev: KeyboardEvent) => handleDelegatedKeyDown(ev, state)
  };

  container.addEventListener('scroll', state.onScroll, { passive: true });
  container.addEventListener('click', state.onClick);
  container.addEventListener('keydown', state.onKeyDown);

  if (typeof ResizeObserver !== 'undefined') {
    state.resizeObserver = new ResizeObserver(() => {
      const nextWidth = container.clientWidth || 0;
      if (nextWidth > 0 && Math.abs(nextWidth - state.lastContainerWidth) > 12) {
        state.lastContainerWidth = nextWidth;
        state.measuredHeights.clear();
        recomputeOffsets(state);
        renderVirtualWindow(state, true);
      } else {
        renderVirtualWindow(state, false);
      }
    });
    state.resizeObserver.observe(container);
  }

  activeBoardState = state;
  return state;
}

function buildVirtualItems(args: {
  attentionTasks: TaskItem[];
  mainTasksCount: number;
  mainForest: TreeNode[];
  mainParentIds: number[];
  notStartedCount: number;
  inProgressCount: number;
  completedCount: number;
  doneIds: number[];
  archivedCountDisplay: number;
  archivedForest: TreeNode[];
  archivedParentIds: number[];
  archivedExpanded: boolean;
  collapsedTaskIds: Set<number>;
  selectedTaskIds: Set<number>;
  sectionTaskIds: Record<BoardSectionKind, number[]>;
  containerWidth: number;
}): VirtualBoardItem[] {
  const items: VirtualBoardItem[] = [];
  const {
    attentionTasks,
    mainTasksCount,
    mainForest,
    mainParentIds,
    notStartedCount,
    inProgressCount,
    completedCount,
    doneIds,
    archivedCountDisplay,
    archivedForest,
    archivedParentIds,
    archivedExpanded,
    collapsedTaskIds,
    selectedTaskIds,
    sectionTaskIds,
    containerWidth
  } = args;

  const renderSectionSelectCheckbox = (section: BoardSectionKind): string => {
    const ids = sectionTaskIds[section] || [];
    if (ids.length === 0) return '';
    const selectedCount = ids.filter(id => selectedTaskIds.has(id)).length;
    const allChecked = selectedCount > 0 && selectedCount === ids.length;
    const partial = selectedCount > 0 && selectedCount < ids.length;
    return `
      <label class="section-select-wrap" data-section-select-wrap="${section}" title="${allChecked ? '取消全选本分区工单' : `全选本分区全部 ${ids.length} 条工单`}">
        <input type="checkbox" class="section-select-check${partial ? ' is-partial' : ''}" data-section-select="${section}" ${allChecked ? 'checked' : ''} />
      </label>
    `;
  };

  const attentionFailCount = attentionTasks.filter(t => t.status === 'Failed').length;
  const attentionPlanCount = attentionTasks.filter(t => t.status === 'PlanReady').length;

  // 分区一：需介入 · 待审核
  items.push({
    kind: 'section-head',
    key: 'head:attention',
    section: 'attention',
    estimatedHeight: 46,
    isSolo: false,
    hasItems: attentionTasks.length > 0,
    isCollapsed: false,
    html: `
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${renderSectionSelectCheckbox('attention')}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${attentionTasks.length > 0 ? 'is-alert' : ''}">${attentionTasks.length}</span>
          ${attentionFailCount > 0 ? `<span class="tag tag-err">需介入 ${attentionFailCount}</span>` : ''}
          ${attentionPlanCount > 0 ? `<span class="tag tag-warn">待审核 ${attentionPlanCount}</span>` : ''}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">按进入该状态先后排序</span>
        </div>
      </div>
    `
  });

  if (attentionTasks.length === 0) {
    items.push({
      kind: 'section-empty',
      key: 'empty:attention',
      section: 'attention',
      estimatedHeight: 42,
      isLastInSection: true,
      html: `<div class="section-empty-inline">${svgIcon('check', 14)}<span>当前没有需要介入或待审核的工单</span></div>`
    });
  } else {
    attentionTasks.forEach((task, idx) => {
      items.push({
        kind: 'task-row',
        key: `task:att:${task.id}`,
        section: 'attention',
        task,
        depth: 0,
        hasChildren: false,
        isExpanded: false,
        isTreeSection: false,
        showEnteredWait: true,
        parentInSameSection: false,
        isLastInSection: idx === attentionTasks.length - 1,
        estimatedHeight: estimateTaskRowHeight(task, containerWidth)
      });
    });
  }

  items.push({ kind: 'section-gap', key: 'gap:after-attention', estimatedHeight: 14 });

  // 分区二：未开始 · 进行中 · 已完成
  items.push({
    kind: 'section-head',
    key: 'head:main',
    section: 'main',
    estimatedHeight: 48,
    isSolo: false,
    hasItems: mainForest.length > 0,
    isCollapsed: false,
    html: `
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${renderSectionSelectCheckbox('main')}
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">未开始 · 进行中 · 已完成</h2>
          <span class="section-count">${mainTasksCount}</span>
          <span class="section-breakdown">
            <span class="tag">未开始 ${notStartedCount}</span>
            <span class="tag tag-plan">进行中 ${inProgressCount}</span>
            <span class="tag tag-ok">已完成 ${completedCount}</span>
          </span>
        </div>
        <div class="board-section-actions">
          <span class="text-faint board-order-hint">按父子关系 · 同级按单号排序</span>
          ${mainParentIds.length > 0 ? `
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="全部展开父单">${svgIcon('chevron-down', 12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="全部收起父单">${svgIcon('chevron-right', 12)}<span>收起</span></button>
          ` : ''}
          ${doneIds.length > 0 ? `
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="将当前全部已完成工单（含子单）归档">
              ${svgIcon('archive', 13)}<span>归档已完成 (${doneIds.length})</span>
            </button>
          ` : ''}
        </div>
      </div>
    `
  });

  const mainFlat = flattenForest(mainForest, collapsedTaskIds);
  if (mainFlat.length === 0) {
    items.push({
      kind: 'section-empty',
      key: 'empty:main',
      section: 'main',
      estimatedHeight: 42,
      isLastInSection: true,
      html: `<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>`
    });
  } else {
    mainFlat.forEach((entry, idx) => {
      items.push({
        kind: 'task-row',
        key: `task:main:${entry.node.task.id}`,
        section: 'main',
        task: entry.node.task,
        depth: entry.depth,
        hasChildren: entry.hasChildren,
        isExpanded: entry.isExpanded,
        isTreeSection: true,
        showEnteredWait: false,
        parentInSameSection: entry.node.parentInSameSection,
        isLastInSection: idx === mainFlat.length - 1,
        estimatedHeight: estimateTaskRowHeight(entry.node.task, containerWidth)
      });
    });
  }

  items.push({ kind: 'section-gap', key: 'gap:after-main', estimatedHeight: 14 });

  // 分区三：已归档
  items.push({
    kind: 'section-head',
    key: 'head:archived',
    section: 'archived',
    estimatedHeight: archivedExpanded ? 48 : 44,
    isSolo: !archivedExpanded,
    hasItems: archivedExpanded && archivedForest.length > 0,
    isCollapsed: !archivedExpanded,
    html: `
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${archivedExpanded ? 'true' : 'false'}">
        <div class="board-section-title-group">
          ${archivedExpanded ? renderSectionSelectCheckbox('archived') : ''}
          <span class="section-collapse-caret">${svgIcon(archivedExpanded ? 'chevron-down' : 'chevron-right', 15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">已归档</h2>
          <span class="section-count">${archivedCountDisplay}</span>
          <span class="text-faint">${archivedExpanded ? '按父子关系 · 顶层按单号倒序' : '默认收起 · 点击展开历史工单'}</span>
        </div>
        <div class="board-section-actions">
          ${archivedExpanded && archivedParentIds.length > 0 ? `
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${svgIcon('chevron-down', 12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${svgIcon('chevron-right', 12)}<span>收起</span></button>
          ` : ''}
        </div>
      </div>
    `
  });

  if (archivedExpanded) {
    const archivedFlat = flattenForest(archivedForest, collapsedTaskIds);
    if (archivedFlat.length === 0) {
      items.push({
        kind: 'section-empty',
        key: 'empty:archived',
        section: 'archived',
        estimatedHeight: 42,
        isLastInSection: true,
        html: `<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>`
      });
    } else {
      archivedFlat.forEach((entry, idx) => {
        items.push({
          kind: 'task-row',
          key: `task:arch:${entry.node.task.id}`,
          section: 'archived',
          task: entry.node.task,
          depth: entry.depth,
          hasChildren: entry.hasChildren,
          isExpanded: entry.isExpanded,
          isTreeSection: true,
          showEnteredWait: false,
          parentInSameSection: entry.node.parentInSameSection,
          isLastInSection: idx === archivedFlat.length - 1,
          estimatedHeight: estimateTaskRowHeight(entry.node.task, containerWidth)
        });
      });
    }
  }

  return items;
}

function estimateTaskRowHeight(task: TaskItem, containerWidth: number): number {
  const hasExcerpt = (task.status === 'Failed' && Boolean(task.lastError)) || (task.status === 'PlanReady' && Boolean(task.planSummary));
  if (containerWidth <= 720) {
    return hasExcerpt ? 122 : 106;
  }
  if (containerWidth <= 1080) {
    return hasExcerpt ? 96 : 80;
  }
  return hasExcerpt ? 68 : 52;
}

function recomputeOffsets(state: VirtualBoardState): void {
  const offsets = new Array<number>(state.items.length + 1);
  offsets[0] = 0;
  for (let i = 0; i < state.items.length; i++) {
    const item = state.items[i];
    const h = state.measuredHeights.get(item.key) ?? item.estimatedHeight;
    offsets[i + 1] = offsets[i] + h;
  }
  state.offsets = offsets;
  state.totalHeight = offsets[state.items.length] ?? 0;
  state.spacerEl.style.height = `${Math.max(0, Math.round(state.totalHeight))}px`;
}

function findStartIndex(offsets: number[], targetY: number, itemCount: number): number {
  if (itemCount <= 0) return 0;
  let lo = 0;
  let hi = itemCount - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (offsets[mid] <= targetY) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

function renderVirtualWindow(state: VirtualBoardState, forceContentUpdate: boolean): void {
  const count = state.items.length;
  if (count === 0) {
    state.windowEl.innerHTML = '';
    state.lastRenderStart = -1;
    state.lastRenderEnd = -1;
    return;
  }

  const scrollTop = Math.max(0, state.container.scrollTop);
  const viewH = Math.max(200, state.container.clientHeight || window.innerHeight || 640);
  const viewBottom = scrollTop + viewH;

  const rawStart = findStartIndex(state.offsets, scrollTop, count);
  let rawEnd = rawStart;
  while (rawEnd < count - 1 && state.offsets[rawEnd + 1] < viewBottom) {
    rawEnd++;
  }

  const startIdx = Math.max(0, rawStart - VIRTUAL_OVERSCAN);
  const endIdx = Math.min(count - 1, rawEnd + VIRTUAL_OVERSCAN);

  if (!forceContentUpdate && startIdx === state.lastRenderStart && endIdx === state.lastRenderEnd) {
    return;
  }

  state.lastRenderStart = startIdx;
  state.lastRenderEnd = endIdx;

  const htmlParts: string[] = [];
  for (let i = startIdx; i <= endIdx; i++) {
    htmlParts.push(renderVirtualRow(state.items[i], state.ctx));
  }

  const startOffset = state.offsets[startIdx] ?? 0;
  state.windowEl.style.transform = `translate3d(0, ${Math.round(startOffset)}px, 0)`;
  state.windowEl.innerHTML = htmlParts.join('');
  tickLiveClock();

  scheduleHeightMeasurement(state, startIdx);
}

function scheduleHeightMeasurement(state: VirtualBoardState, startIdx: number): void {
  if (state.measureRafId !== null) {
    window.cancelAnimationFrame(state.measureRafId);
  }
  state.measureRafId = window.requestAnimationFrame(() => {
    state.measureRafId = null;
    const children = state.windowEl.children;
    if (!children.length) return;

    const prevStartOffset = state.offsets[startIdx] ?? 0;
    let changed = false;

    for (let i = 0; i < children.length; i++) {
      const el = children[i] as HTMLElement;
      const key = el.dataset.vkey;
      if (!key) continue;
      const measured = el.offsetHeight;
      if (measured > 0) {
        const prev = state.measuredHeights.get(key);
        if (prev === undefined || Math.abs(prev - measured) >= 1) {
          state.measuredHeights.set(key, measured);
          changed = true;
        }
      }
    }

    if (!changed) return;

    recomputeOffsets(state);
    const nextStartOffset = state.offsets[startIdx] ?? 0;
    state.windowEl.style.transform = `translate3d(0, ${Math.round(nextStartOffset)}px, 0)`;

    const delta = nextStartOffset - prevStartOffset;
    if (state.container.scrollTop > 0 && Math.abs(delta) >= 1 && Math.abs(delta) < 160) {
      state.container.scrollTop = Math.max(0, state.container.scrollTop + delta);
    }
  });
}

function renderVirtualRow(item: VirtualBoardItem, ctx: CardRenderContext): string {
  if (item.kind === 'section-gap') {
    return `<div class="vrow-section-gap" data-vkey="${esc(item.key)}"></div>`;
  }

  if (item.kind === 'section-head') {
    const secCls = `vsec-${item.section}`;
    const soloCls = item.isSolo ? 'is-last-in-section' : '';
    const hasCls = item.hasItems ? 'is-has-items' : 'is-empty';
    const collCls = item.isCollapsed ? 'is-collapsed' : '';
    return `<div class="vrow-item vrow-section-head ${secCls} ${hasCls} ${collCls} ${soloCls}" data-vkey="${esc(item.key)}">${item.html}</div>`;
  }

  if (item.kind === 'section-empty') {
    const secCls = `vsec-${item.section}`;
    const lastCls = item.isLastInSection ? 'is-last-in-section' : '';
    return `<div class="vrow-item vrow-section-empty ${secCls} ${lastCls}" data-vkey="${esc(item.key)}">${item.html}</div>`;
  }

  const visualDepth = Math.min(item.depth, 6);
  let guidesHtml = '';
  for (let d = 0; d < visualDepth; d++) {
    guidesHtml += '<span class="vtree-guide" aria-hidden="true"></span>';
  }

  const cardHtml = renderHorizontalCard(item.task, ctx, {
    depth: item.depth,
    hasChildren: item.hasChildren,
    isExpanded: item.isExpanded,
    isTreeSection: item.isTreeSection,
    showEnteredWait: item.showEnteredWait,
    parentInSameSection: item.parentInSameSection
  });

  const secCls = `vsec-${item.section}`;
  const lastCls = item.isLastInSection ? 'is-last-in-section' : '';
  return `
    <div class="vrow-item vrow-task-wrap ${secCls} ${lastCls}" data-vkey="${esc(item.key)}">
      <div class="vtree-indent-row">
        ${guidesHtml}
        <div class="vtree-card-slot">${cardHtml}</div>
      </div>
    </div>
  `;
}

function handleDelegatedClick(ev: MouseEvent, state: VirtualBoardState): void {
  const target = ev.target as HTMLElement | null;
  if (!target) return;

  const sectionSelectEl = target.closest<HTMLInputElement>('[data-section-select]');
  if (sectionSelectEl) {
    ev.stopPropagation();
    const sec = sectionSelectEl.dataset.sectionSelect as BoardSectionKind;
    const ids = state.sectionTaskIds[sec] || [];
    state.callbacks.onToggleSectionSelection(ids, sectionSelectEl.checked);
    return;
  }

  const sectionSelectWrap = target.closest<HTMLElement>('[data-section-select-wrap]');
  if (sectionSelectWrap) {
    ev.stopPropagation();
    return;
  }

  const cardSelectEl = target.closest<HTMLInputElement>('.card-select-check');
  if (cardSelectEl) {
    ev.stopPropagation();
    state.callbacks.onToggleTaskSelection(
      Number(cardSelectEl.dataset.taskId),
      cardSelectEl.checked,
      ev.shiftKey,
      state.orderedVisibleTaskIds
    );
    return;
  }

  const cardSelectWrap = target.closest<HTMLElement>('.card-select-wrap');
  if (cardSelectWrap) {
    ev.stopPropagation();
    return;
  }

  const openFolderBtn = target.closest<HTMLElement>('.card-open-folder-btn');
  if (openFolderBtn) {
    ev.stopPropagation();
    state.callbacks.onOpenTaskFolder(Number(openFolderBtn.dataset.taskId));
    return;
  }

  const treeToggle = target.closest<HTMLElement>('[data-toggle-tree]');
  if (treeToggle) {
    ev.stopPropagation();
    state.callbacks.onToggleTreeNode(Number(treeToggle.dataset.toggleTree));
    return;
  }

  const forceWakeBtn = target.closest<HTMLElement>('.card-force-wake');
  if (forceWakeBtn) {
    ev.stopPropagation();
    state.callbacks.onForceWake(Number(forceWakeBtn.dataset.taskId));
    return;
  }

  const archiveBtn = target.closest<HTMLElement>('.card-archive-btn');
  if (archiveBtn) {
    ev.stopPropagation();
    state.callbacks.onArchiveTask(Number(archiveBtn.dataset.taskId), archiveBtn.dataset.nextArchived === 'true');
    return;
  }

  const approveBtn = target.closest<HTMLElement>('.card-approve-btn');
  if (approveBtn) {
    ev.stopPropagation();
    state.callbacks.onApprovePlan(Number(approveBtn.dataset.taskId));
    return;
  }

  const completeManualBtn = target.closest<HTMLElement>('.card-complete-manual-btn');
  if (completeManualBtn) {
    ev.stopPropagation();
    state.callbacks.onCompleteManualTask(Number(completeManualBtn.dataset.taskId));
    return;
  }

  const retryBtn = target.closest<HTMLElement>('.card-retry-btn');
  if (retryBtn) {
    ev.stopPropagation();
    state.callbacks.onRetryTask(Number(retryBtn.dataset.taskId));
    return;
  }

  const startNowBtn = target.closest<HTMLElement>('.card-start-now-btn');
  if (startNowBtn) {
    ev.stopPropagation();
    state.callbacks.onStartTaskNow(Number(startNowBtn.dataset.taskId));
    return;
  }

  if (target.closest('#expandAllMainTreeBtn')) {
    ev.stopPropagation();
    state.callbacks.onSetTreeCollapsedAll(state.mainParentIds, false);
    return;
  }
  if (target.closest('#collapseAllMainTreeBtn')) {
    ev.stopPropagation();
    state.callbacks.onSetTreeCollapsedAll(state.mainParentIds, true);
    return;
  }
  if (target.closest('#expandAllArchivedTreeBtn')) {
    ev.stopPropagation();
    state.callbacks.onSetTreeCollapsedAll(state.archivedParentIds, false);
    return;
  }
  if (target.closest('#collapseAllArchivedTreeBtn')) {
    ev.stopPropagation();
    state.callbacks.onSetTreeCollapsedAll(state.archivedParentIds, true);
    return;
  }

  if (target.closest('#bulkArchiveDoneBtn')) {
    ev.stopPropagation();
    const targetDoneIds = [...state.doneIds];
    if (targetDoneIds.length === 0) return;
    void (async () => {
      const ok = await confirmAction(
        `确定将当前看板中全部 ${targetDoneIds.length} 条已完成工单（含其关联子单）归档吗？`,
        '批量归档已完成工单',
        '确认归档'
      );
      if (!ok) return;
      state.callbacks.onBulkArchiveDone(targetDoneIds);
    })();
    return;
  }

  if (target.closest('[data-action="toggle-archived-section"]')) {
    state.callbacks.onToggleArchivedSection();
    return;
  }

  const cardEl = target.closest<HTMLElement>('.task-row-card');
  if (cardEl && cardEl.dataset.taskId) {
    const taskId = Number(cardEl.dataset.taskId);
    if (ev.ctrlKey || ev.metaKey) {
      ev.preventDefault();
      state.callbacks.onToggleTaskSelection(
        taskId,
        !state.ctx.selectedTaskIds.has(taskId),
        false,
        state.orderedVisibleTaskIds
      );
      return;
    }
    state.callbacks.onSelectTask(taskId);
  }
}

function handleDelegatedKeyDown(ev: KeyboardEvent, state: VirtualBoardState): void {
  const target = ev.target as HTMLElement | null;
  if (!target) return;
  if (ev.key !== 'Enter' && ev.key !== ' ') return;

  if (target.dataset.action === 'toggle-archived-section') {
    ev.preventDefault();
    state.callbacks.onToggleArchivedSection();
    return;
  }

  if (target.classList.contains('task-row-card') && target.dataset.taskId) {
    ev.preventDefault();
    state.callbacks.onSelectTask(Number(target.dataset.taskId));
  }
}

function flattenForest(
  nodes: TreeNode[],
  collapsedTaskIds: Set<number>
): Array<{ node: TreeNode; depth: number; hasChildren: boolean; isExpanded: boolean }> {
  const result: Array<{ node: TreeNode; depth: number; hasChildren: boolean; isExpanded: boolean }> = [];
  const walk = (list: TreeNode[], depth: number) => {
    for (const node of list) {
      const hasChildren = node.children.length > 0;
      const isExpanded = !collapsedTaskIds.has(node.task.id);
      result.push({ node, depth, hasChildren, isExpanded });
      if (hasChildren && isExpanded) {
        walk(node.children, depth + 1);
      }
    }
  };
  walk(nodes, 0);
  return result;
}

function resolveStatusEnteredMs(task: TaskItem, enteredMap: Record<string, string>): number {
  const iso = enteredMap[String(task.id)] || task.updatedAtUtc || task.createdAtUtc;
  const ms = new Date(iso).getTime();
  return Number.isFinite(ms) ? ms : 0;
}

function buildTaskForest(tasks: TaskItem[], rootOrder: 'asc' | 'desc' = 'asc'): TreeNode[] {
  const byId = new Map<number, TaskItem>(tasks.map(t => [t.id, t]));
  const childrenMap = new Map<number, TaskItem[]>();
  const roots: TaskItem[] = [];

  for (const t of tasks) {
    if (t.parentTaskId && byId.has(t.parentTaskId) && t.parentTaskId !== t.id) {
      const list = childrenMap.get(t.parentTaskId) || [];
      list.push(t);
      childrenMap.set(t.parentTaskId, list);
    } else {
      roots.push(t);
    }
  }

  const rootCmp = rootOrder === 'desc'
    ? (a: TaskItem, b: TaskItem) => b.id - a.id
    : (a: TaskItem, b: TaskItem) => a.id - b.id;
  roots.sort(rootCmp);
  for (const list of childrenMap.values()) {
    list.sort((a, b) => a.id - b.id);
  }

  const visited = new Set<number>();
  const buildNode = (task: TaskItem, parentInSameSection: boolean): TreeNode => {
    visited.add(task.id);
    const rawChildren = childrenMap.get(task.id) || [];
    const childNodes: TreeNode[] = [];
    for (const child of rawChildren) {
      if (!visited.has(child.id)) {
        childNodes.push(buildNode(child, true));
      }
    }
    return { task, children: childNodes, parentInSameSection };
  };

  const forest = roots.map(r => buildNode(r, false));
  // 防环兜底：若有孤立环未挂到根节点，按顶层排序方向补出
  const leftovers = tasks.filter(t => !visited.has(t.id)).sort(rootCmp);
  for (const item of leftovers) {
    if (!visited.has(item.id)) {
      forest.push(buildNode(item, false));
    }
  }
  return forest;
}

function collectParentIds(nodes: TreeNode[]): number[] {
  const ids: number[] = [];
  const walk = (list: TreeNode[]) => {
    for (const n of list) {
      if (n.children.length > 0) {
        ids.push(n.task.id);
        walk(n.children);
      }
    }
  };
  walk(nodes);
  return ids;
}

function renderHorizontalCard(
  t: TaskItem,
  ctx: CardRenderContext,
  opts: {
    depth: number;
    hasChildren: boolean;
    isExpanded: boolean;
    isTreeSection: boolean;
    showEnteredWait: boolean;
    parentInSameSection?: boolean;
  }
): string {
  const blockingSchedules = ctx.blockingSchedulesByTaskId.get(t.id) || [];
  const isManualTask = t.executionMode === 'Manual';
  const isHumanAction = t.status === 'Waiting' && t.waitKind === 'HumanAction';
  const isWorkflowTask = t.executionMode === 'Workflow' || Boolean(t.workflowId || t.workflowRunId);
  const isWorkflowApproval = t.status === 'Waiting' && t.waitKind === 'WorkflowApproval';
  const isUserPaused = t.status === 'Waiting' && t.waitKind === 'UserPaused';
  const wfRunStatus = ctx.boardState.workflowRunStatusByTaskId?.[String(t.id)];
  const sessionActivity = ctx.sessionActivities[String(t.id)];
  const isWorkflowVerifyPhase = isWorkflowTask && (wfRunStatus === 'WaitingVerify' || sessionActivity?.kind === 'WaitingTest');
  const isWorkflowMergePhase = isWorkflowTask && (wfRunStatus === 'WaitingMerge' || sessionActivity?.kind === 'WaitingMerge');
  const isWorkflowServerPhase = isWorkflowTask && (
    isWorkflowApproval
    || isWorkflowVerifyPhase
    || isWorkflowMergePhase
    || wfRunStatus === 'WaitingApproval'
    || wfRunStatus === 'WaitingVerify'
    || wfRunStatus === 'WaitingMerge'
    || sessionActivity?.kind === 'WaitingTest'
    || sessionActivity?.kind === 'WaitingMerge'
    || sessionActivity?.kind === 'WaitingDispatch'
    || (t.status === 'Running' && !t.sessionId)
  );
  const isStale = (isWorkflowServerPhase || isUserPaused || isManualTask) ? false : ctx.staleSet.has(t.id);
  const effectiveSessionActivity = (isWorkflowServerPhase || isUserPaused || isManualTask) && sessionActivity && (
    sessionActivity.kind === 'SuspectedStale' || sessionActivity.kind === 'SessionNotFound'
  )
    ? undefined
    : sessionActivity;
  const unread = ctx.unreadCounts[String(t.id)] || 0;
  const attachmentCount = ctx.boardState.snapshot.attachmentCounts?.[String(t.id)] || 0;
  const isMergeLocked = ctx.boardState.snapshot.mergeLockTaskId === t.id;
  const testRun = ctx.testRunByTaskMap.get(t.id);

  const stateCardCls = isUserPaused
    ? 'card-st-UserPaused'
    : isHumanAction
      ? 'card-st-HumanAction'
      : `card-st-${t.status}`;
  const keyExtraCls = t.status === 'Failed'
    ? 'task-key-err'
    : (t.status === 'PlanReady' || isWorkflowApproval || isHumanAction)
      ? 'task-key-warn'
      : '';
  const scheduleWarnCls = blockingSchedules.length > 0 ? 'card-schedule-warn' : '';
  const archivedCls = t.isArchived ? 'card-is-archived' : '';
  const isSelected = ctx.selectedTaskIds.has(t.id);
  const selectedCls = isSelected ? 'card-is-selected' : '';

  // 左区：三角折叠器 + 单号 + 状态 + 标题 + 关键摘要
  let toggleHtml = '';
  if (opts.isTreeSection) {
    if (opts.hasChildren) {
      toggleHtml = `
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${t.id}" aria-expanded="${opts.isExpanded ? 'true' : 'false'}" title="${opts.isExpanded ? '收起子单' : '展开子单'}">
          ${svgIcon(opts.isExpanded ? 'chevron-down' : 'chevron-right', 14)}
        </button>
      `;
    } else {
      toggleHtml = '<span class="tree-toggle-spacer" aria-hidden="true"></span>';
    }
  }

  let subExcerptHtml = '';
  if (t.status === 'Failed' && t.lastError) {
    const failureInfo = classifyTaskMergeFailure(t.lastError);
    if (failureInfo?.isTransientNetwork) {
      subExcerptHtml = `<div class="row-excerpt row-excerpt-warn" title="${esc(failureInfo.hint)}">🌐 ${esc(failureInfo.label)}（代码无异常）：${esc(t.lastError)}</div>`;
    } else {
      subExcerptHtml = `<div class="row-excerpt row-excerpt-err" title="${esc(t.lastError)}">${failureInfo ? `[${esc(failureInfo.label)}] ` : ''}${esc(t.lastError)}</div>`;
    }
  } else if (t.status === 'PlanReady' && t.planSummary) {
    subExcerptHtml = `<div class="row-excerpt row-excerpt-warn" title="${esc(t.planSummary)}">${esc(t.planSummary)}</div>`;
  } else if (isHumanAction && t.description) {
    const firstLine = t.description
      .split(/\r?\n/)
      .map(line => line.replace(/^[#>*\-\s]+/, '').trim())
      .find(Boolean);
    if (firstLine) {
      subExcerptHtml = `<div class="row-excerpt row-excerpt-warn" title="${esc(firstLine)}">${esc(firstLine)}</div>`;
    }
  }

  // 中区：测试进度、合并进度、剩余时间、等待耗时、子单完成率、会话实时状态
  const centerBlocks: string[] = [];

  if (opts.showEnteredWait) {
    const enteredIso = ctx.statusEnteredAtByTask[String(t.id)] || t.updatedAtUtc || t.createdAtUtc;
    const elapsedSec = Math.max(0, (Date.now() - new Date(enteredIso).getTime()) / 1000);
    centerBlocks.push(`
      <span class="telemetry-pill ${t.status === 'Failed' ? 'is-err' : 'is-warn'}" title="进入当前状态时间">
        ${svgIcon('clock', 12)}
        <span data-live-since="${esc(enteredIso)}" data-live-prefix="已等待 ">已等待 ${esc(formatDuration(elapsedSec))}</span>
      </span>
    `);
  }

  if (t.status === 'Waiting') {
    if (isUserPaused) {
      const pauseReasonShort = t.waitReason
        ? (t.waitReason.length > 22 ? `${t.waitReason.slice(0, 22)}…` : t.waitReason)
        : '待恢复续跑';
      centerBlocks.push(`
        <span class="telemetry-pill is-paused" title="${esc(t.waitReason || '工单已休眠，恢复全部后自动续跑')}">
          ${svgIcon('moon', 12)}
          <span>💤 已休眠 · ${esc(pauseReasonShort)}</span>
        </span>
      `);
    } else if (isWorkflowApproval) {
      centerBlocks.push(`
        <span class="telemetry-pill is-warn" title="${esc(t.waitReason || '工作流挂起等待人工审批')}">
          ${svgIcon('check', 12)}
          <span>待人工审批</span>
        </span>
      `);
    } else if (isHumanAction) {
      centerBlocks.push(`
        <span class="telemetry-pill is-warn" title="人工参与工单已就绪，请打开详情查看操作指引并确认完成">
          ${svgIcon('check', 12)}
          <span>👤 待人工处理</span>
        </span>
      `);
    } else {
      const targets = t.waitingForTaskIds?.length ? t.waitingForTaskIds.map(id => `#${id}`).join(',') : '信箱';
      centerBlocks.push(`
        <span class="telemetry-pill is-wait" title="${esc(t.waitReason || '协作挂起等待')}">
          ${svgIcon('clock', 12)}
          <span>等 ${esc(targets)} · ${esc(formatCountdown(t.waitTimeoutAtUtc))}</span>
        </span>
      `);
    }
  }

  const subtaskHtml = renderSubtaskProgressBar(ctx.subtaskProgressMap.get(t.id), 'row');
  if (subtaskHtml) {
    centerBlocks.push(subtaskHtml);
  }

  if (t.status === 'MergeQueued') {
    const activeForThis = ctx.activeMerge && ctx.activeMerge.taskId === t.id ? ctx.activeMerge : null;
    const queuedForThis = ctx.mergeEntryByTaskMap.get(t.id);
    const mergeHtml = renderCardMergeProgress(activeForThis, queuedForThis, testRun);
    if (mergeHtml) centerBlocks.push(`<div class="row-progress-slot">${mergeHtml}</div>`);
  } else {
    const testHtml = renderCardTestProgress(testRun, t.status, true);
    if (testHtml) centerBlocks.push(`<div class="row-progress-slot">${testHtml}</div>`);
  }

  const activityBadge = renderSessionActivityBadge(effectiveSessionActivity, isStale);
  if (activityBadge) {
    centerBlocks.push(activityBadge);
  }

  // 右区：高价值徽标 + 快捷操作按钮
  const badges: string[] = [];
  if (t.parentTaskId && !opts.parentInSameSection) {
    badges.push(`<span class="tag tag-parent" title="所属父工单 #${t.parentTaskId}">${svgIcon('arrow-up', 10)}#${t.parentTaskId}</span>`);
  }
  if (unread > 0) {
    badges.push(`<span class="tag tag-msg">${svgIcon('mail', 11)}<span>${unread}</span></span>`);
  }
  if (attachmentCount > 0) {
    badges.push(`<span class="tag" title="含 ${attachmentCount} 个附件">${svgIcon('paperclip', 11)}<span>${attachmentCount}</span></span>`);
  }
  if (t.requireWalkthrough) {
    badges.push(t.walkthroughDocPath
      ? `<span class="tag tag-hash" title="已提交 Walkthrough：${esc(t.walkthroughDocPath)}">${svgIcon('check', 11)}<span>WT</span></span>`
      : `<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${svgIcon('file-text', 11)}<span>需WT</span></span>`);
  } else if (t.walkthroughDocPath) {
    badges.push(`<span class="tag" title="Walkthrough：${esc(t.walkthroughDocPath)}">${svgIcon('file-text', 11)}<span>WT</span></span>`);
  }
  if (isMergeLocked) {
    badges.push(`<span class="tag tag-warn">${svgIcon('lock', 11)}<span>合并锁</span></span>`);
  }
  for (const sch of blockingSchedules) {
    badges.push(`<span class="tag tag-err" title="${esc(sch.overlapWarningMessage || '')}">${svgIcon('alert', 11)}<span>阻塞:${esc(sch.name)}</span></span>`);
  }
  if (isManualTask) {
    badges.push('<span class="tag tag-manual" title="人工参与工单：不自动调度 AI，需人工处理并确认完成">👤 人工参与</span>');
  }
  if (t.executionMode === 'PlanOnly' && t.status !== 'PlanReady') {
    badges.push('<span class="tag tag-plan">仅Plan</span>');
  }
  if (isWorkflowTask) {
    const shortRef = formatShortWorkflowRef(t.workflowId) || 'Workflow';
    badges.push(`<span class="tag tag-wf" title="工作流：${esc(t.workflowId || 'Workflow')}${t.workflowRunId ? ` (${esc(t.workflowRunId)})` : ''}">WF:${esc(shortRef)}</span>`);
    if (isWorkflowVerifyPhase) {
      badges.push('<span class="tag tag-plan">Verify步骤</span>');
    } else if (isWorkflowMergePhase) {
      badges.push('<span class="tag tag-plan">Merge步骤</span>');
    } else if (!isWorkflowApproval && t.workflowRunId && t.status === 'Running' && !t.sessionId) {
      badges.push('<span class="tag">流程调度中</span>');
    }
  }
  if (t.dependencyIds?.length && ['Draft', 'Blocked', 'Queued'].includes(t.status)) {
    badges.push(`<span class="tag">前置 ${t.dependencyIds.slice(0, 2).map(id => `#${id}`).join(',')}${t.dependencyIds.length > 2 ? '…' : ''}</span>`);
  }
  if (t.mergedCommitHash && (t.status === 'Done' || t.isArchived)) {
    badges.push(`<span class="tag tag-hash">${esc(shortHash(t.mergedCommitHash))}</span>`);
  } else if (t.deliveredBranchHash && (t.status === 'Done' || t.isArchived)) {
    badges.push(`<span class="tag tag-branch">分支@${esc(shortHash(t.deliveredBranchHash))}</span>`);
  }

  const customTags = (t.tagIds || []).map(id => ctx.tagById.get(id)).filter((tg): tg is TagItem => Boolean(tg));
  for (const tag of customTags.slice(0, 2)) {
    badges.push(`<span class="tag tag-custom" style="border-color:${esc(tag.color)};color:${esc(tag.color)};">${esc(tag.name)}</span>`);
  }
  if (customTags.length > 2) {
    badges.push(`<span class="tag">+${customTags.length - 2}</span>`);
  }

  const actions: string[] = [];
  actions.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${t.id}" title="打开工单 #${t.id} 文件空间">${svgIcon('folder', 12)}</button>`);
  if (!t.isArchived && canManualStartQueuedTask(t, ctx)) {
    actions.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${t.id}" title="立即开始执行">${svgIcon('play', 11)}<span>立即执行</span></button>`);
  }
  if (!t.isArchived && (t.status === 'Failed' || t.status === 'Cancelled')) {
    actions.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${t.id}">${svgIcon('rotate-ccw', 11)}<span>重新激活</span></button>`);
  }
  if (!t.isArchived && t.status === 'PlanReady') {
    actions.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${t.id}">${svgIcon('check', 11)}<span>批准开工</span></button>`);
  }
  if (!t.isArchived && isHumanAction) {
    actions.push(`<button type="button" class="btn btn-success btn-xs card-complete-manual-btn" data-task-id="${t.id}" title="快速确认该人工参与工单已完成（点击卡片可查看完整操作说明、填写备注或拉起 AI 协助会话）">${svgIcon('check', 11)}<span>确认完成</span></button>`);
  }
  if (!t.isArchived && t.status === 'Waiting' && t.waitKind !== 'WorkflowApproval' && t.waitKind !== 'UserPaused' && t.waitKind !== 'HumanAction') {
    actions.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${t.id}">${svgIcon('zap', 11)}<span>唤醒</span></button>`);
  }
  if (!t.isArchived && (t.status === 'Done' || t.status === 'Cancelled')) {
    actions.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${t.id}" data-next-archived="true" title="归档此工单">${svgIcon('archive', 12)}<span>归档</span></button>`);
  }
  if (t.isArchived) {
    actions.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${t.id}" data-next-archived="false" title="取消归档并恢复回看板">${svgIcon('archive-restore', 12)}<span>恢复</span></button>`);
  }

  return `
    <article class="task-row-card ${stateCardCls} ${scheduleWarnCls} ${archivedCls} ${selectedCls}" data-task-id="${t.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${t.id}" ${isSelected ? 'checked' : ''} />
        </label>
        ${toggleHtml}
        <span class="task-key ${keyExtraCls}">#${t.id}</span>
        <span class="tag tag-rev mono" title="工单乐观并发修订号 r${t.revision ?? 1}">r${t.revision ?? 1}</span>
        <span class="status-badge st-${esc(isUserPaused ? 'UserPaused' : isHumanAction ? 'HumanAction' : t.status)}">${esc(getTaskStatusLabel(t.status, t.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${esc(t.title)}">${esc(t.title)}</div>
          ${subExcerptHtml}
        </div>
      </div>
      <div class="row-center">
        ${centerBlocks.join('')}
      </div>
      <div class="row-right">
        <div class="row-meta">${badges.join('')}</div>
        <span class="row-model-hint" title="${isManualTask ? `优先级 P${t.priority} · 人工参与（不自动调度 AI）` : `优先级 P${t.priority} · 模型 ${esc(t.model)}`}">P${t.priority} · ${isManualTask ? '人工参与' : esc(t.model)}</span>
        ${actions.length > 0 ? `<div class="row-actions">${actions.join('')}</div>` : ''}
      </div>
    </article>
  `;
}

function buildSubtaskProgressMap(
  tasks: TaskItem[],
  serverMap?: Record<string, SubtaskProgressSummary>
): Map<number, SubtaskProgressSummary> {
  const result = new Map<number, SubtaskProgressSummary>();
  if (serverMap) {
    for (const [key, summary] of Object.entries(serverMap)) {
      const id = Number(key);
      if (Number.isFinite(id) && summary && summary.totalCount > 0) {
        result.set(id, summary);
      }
    }
    return result;
  }

  const byParent = new Map<number, TaskItem[]>();
  for (const t of tasks) {
    if (!t.parentTaskId) continue;
    const list = byParent.get(t.parentTaskId) || [];
    list.push(t);
    byParent.set(t.parentTaskId, list);
  }
  for (const [parentId, children] of byParent.entries()) {
    const summary = computeFallbackSubtaskProgress(children);
    if (summary) result.set(parentId, summary);
  }
  return result;
}

function canManualStartQueuedTask(t: TaskItem, ctx: CardRenderContext): boolean {
  if (t.status !== 'Queued' || t.executionMode === 'Manual') return false;
  if (ctx.boardState.snapshot.activeSlotCount >= ctx.boardState.snapshot.maxConcurrency) {
    return false;
  }
  const deps = t.dependencyIds || [];
  for (const depId of deps) {
    const dep = ctx.taskById.get(depId);
    if (dep && dep.status !== 'Done' && dep.status !== 'Cancelled') {
      return false;
    }
  }
  return true;
}

function renderSessionActivityBadge(activity: SessionActivityStatus | undefined, isStaleFallback: boolean): string {
  const titleAttr = activity?.detail ? ` title="${esc(activity.detail)}"` : '';
  switch (activity?.kind) {
    case 'WaitingTest':
      return `<span class="tag tag-wait"${titleAttr}>${svgIcon('flask', 11)}<span>等待测试</span></span>`;
    case 'WaitingMerge':
      return `<span class="tag tag-wait"${titleAttr}>${svgIcon('git-merge', 11)}<span>等待合入</span></span>`;
    case 'WaitingCollab':
      return `<span class="tag tag-wait"${titleAttr}>${svgIcon('clock', 11)}<span>等待协作</span></span>`;
    case 'WaitingDispatch':
      return `<span class="tag tag-wait"${titleAttr}>${svgIcon('clock', 11)}<span>等待派发</span></span>`;
    case 'SubagentActive': {
      const countText = activity.runningSubagentCount > 0
        ? `(${activity.runningSubagentCount})`
        : activity.subagentCount > 0
          ? `(${activity.subagentCount})`
          : '';
      return `<span class="tag tag-branch"${titleAttr}>${svgIcon('bot', 11)}<span>子代理${countText}</span></span>`;
    }
    case 'SessionNotFound':
      return `<span class="tag tag-err"${titleAttr}>${svgIcon('alert', 11)}<span>会话失联</span></span>`;
    case 'SuspectedStale':
      return `<span class="tag tag-err"${titleAttr}>${svgIcon('alert', 11)}<span>疑卡住</span></span>`;
    default:
      return isStaleFallback ? `<span class="tag tag-err">${svgIcon('alert', 11)}<span>疑卡住</span></span>` : '';
  }
}
