import type { BoardPayload, ScheduledTaskItem, SubtaskProgressSummary, TagItem, TaskItem, TestRunRecord } from '../types';
import { COLUMNS, STATUS_LABELS, esc, formatCountdown, shortHash } from '../utils';
import { computeFallbackSubtaskProgress, renderSubtaskProgressBar } from '../components/subtaskProgressBar';
import { buildTestRunByTaskMap, renderCardTestProgress } from '../components/testProgressBar';

export interface BoardViewCallbacks {
  onSelectTask: (taskId: number) => void;
  onForceWake: (taskId: number) => void;
  onArchiveTask: (taskId: number, archived: boolean) => void;
  onMobileTabChange: (tab: string) => void;
}

export function renderBoardView(
  container: HTMLElement,
  tabsEl: HTMLElement,
  boardState: BoardPayload,
  activeMobileTab: string,
  callbacks: BoardViewCallbacks
): void {
  const { snapshot } = boardState;
  const tagById = new Map<number, TagItem>(snapshot.tags.map(t => [t.id, t]));
  const scheduleById = new Map<number, ScheduledTaskItem>((snapshot.scheduledTasks || []).map(s => [s.id, s]));
  const blockingSchedulesByTaskId = new Map<number, ScheduledTaskItem[]>();
  for (const sch of snapshot.scheduledTasks || []) {
    if (sch.hasOverlapWarning && sch.lastTaskId) {
      const list = blockingSchedulesByTaskId.get(sch.lastTaskId) || [];
      list.push(sch);
      blockingSchedulesByTaskId.set(sch.lastTaskId, list);
    }
  }
  const staleSet = new Set<number>(snapshot.staleSessionTaskIds || []);
  const unreadCounts = snapshot.unreadMessageCounts || {};
  const subtaskProgressMap = buildSubtaskProgressMap(snapshot.tasks, snapshot.subtaskProgressByTaskId);
  const testRunByTaskMap = buildTestRunByTaskMap(boardState.testQueue);

  tabsEl.innerHTML = [
    `<button class="tab-btn ${activeMobileTab === 'all' ? 'active' : ''}" data-tab="all">全部 (${snapshot.tasks.length})</button>`,
    ...COLUMNS.map(c => {
      const count = snapshot.tasks.filter(t => c.statuses.includes(t.status)).length;
      return `<button class="tab-btn ${activeMobileTab === c.key ? 'active' : ''}" data-tab="${c.key}">${esc(c.title)} (${count})</button>`;
    })
  ].join('');

  tabsEl.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach(btn => {
    btn.onclick = () => callbacks.onMobileTabChange(btn.dataset.tab || 'all');
  });

  container.className = 'board-grid';
  container.innerHTML = COLUMNS.map(col => {
    const items = snapshot.tasks.filter(t => col.statuses.includes(t.status));
    const hiddenCls = activeMobileTab !== 'all' && activeMobileTab !== col.key ? 'mobile-hidden' : '';
    const cards = items.map(t => renderCard(t, boardState, tagById, scheduleById, blockingSchedulesByTaskId, staleSet, unreadCounts, subtaskProgressMap, testRunByTaskMap)).join('')
      || '<div class="empty-col">暂无工单</div>';
    return `
      <section class="column ${hiddenCls}">
        <div class="column-header">
          <span>${esc(col.title)}</span>
          <span class="column-count">${items.length}</span>
        </div>
        <div class="column-list">${cards}</div>
      </section>
    `;
  }).join('');

  container.querySelectorAll<HTMLElement>('.card').forEach(cardEl => {
    cardEl.onclick = () => callbacks.onSelectTask(Number(cardEl.dataset.taskId));
  });

  container.querySelectorAll<HTMLButtonElement>('.card-force-wake').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      callbacks.onForceWake(Number(btn.dataset.taskId));
    };
  });

  container.querySelectorAll<HTMLButtonElement>('.card-archive-btn').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      callbacks.onArchiveTask(Number(btn.dataset.taskId), btn.dataset.nextArchived === 'true');
    };
  });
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

function renderCard(
  t: TaskItem,
  boardState: BoardPayload,
  tagById: Map<number, TagItem>,
  scheduleById: Map<number, ScheduledTaskItem>,
  blockingSchedulesByTaskId: Map<number, ScheduledTaskItem[]>,
  staleSet: Set<number>,
  unreadCounts: Record<string, number>,
  subtaskProgressMap: Map<number, SubtaskProgressSummary>,
  testRunByTaskMap: Map<number, TestRunRecord>
): string {
  const badges: string[] = [`<span class="tag tag-prio">P${t.priority}</span>`];

  if (t.parentTaskId) {
    badges.push(`<span class="tag tag-parent">↑ #${t.parentTaskId}</span>`);
  }

  if (t.scheduledTaskId) {
    const srcSchedule = scheduleById.get(t.scheduledTaskId);
    const label = srcSchedule ? `⏱ ${srcSchedule.name}` : `⏱ 定时#${t.scheduledTaskId}`;
    badges.push(`<span class="tag tag-schedule">${esc(label)}</span>`);
  }

  for (const tid of t.tagIds || []) {
    const tag = tagById.get(tid);
    if (tag) {
      badges.push(`<span class="tag tag-custom" style="border-color:${esc(tag.color)};color:${esc(tag.color)};">${esc(tag.name)}</span>`);
    }
  }

  if (t.executionMode === 'PlanOnly') badges.push('<span class="tag tag-plan">仅Plan</span>');
  if (!t.autoMerge && t.executionMode !== 'ExternalSession') badges.push('<span class="tag tag-branch">分支交付</span>');
  if (t.executionMode === 'ExternalSession') {
    badges.push('<span class="tag tag-plan">外绑会话</span>');
    if (t.autoCompleteOnIdlePush && t.status === 'Running') badges.push('<span class="tag">监听推送</span>');
  }

  if (t.dispatchMode === 'WakeBoundSession' && ['Draft', 'Blocked', 'Queued'].includes(t.status)) {
    const connected = (boardState.connectedWaiterTaskIds || []).includes(t.id);
    badges.push(`<span class="tag ${connected ? 'tag-hash' : 'tag-err'}">唤醒原会话(${connected ? '在线' : '离线'})</span>`);
  }

  if (t.status === 'Waiting') {
    const collabOnline = (boardState.connectedCollabWaiterTaskIds || []).includes(t.id);
    const targetsText = t.waitingForTaskIds?.length ? t.waitingForTaskIds.map(id => `#${id}`).join(',') : '信箱';
    badges.push(`<span class="tag tag-wait">等 ${targetsText} · ${esc(formatCountdown(t.waitTimeoutAtUtc))}</span>`);
    badges.push(`<span class="tag ${collabOnline ? 'tag-hash' : 'tag-warn'}">${collabOnline ? '监听在线' : '监听离线'}</span>`);
  }

  if (t.status === 'MergeQueued') {
    const mergeWaitOnline = (boardState.connectedMergeWaiterTaskIds || []).includes(t.id);
    badges.push(`<span class="tag ${mergeWaitOnline ? 'tag-hash' : ''}">${mergeWaitOnline ? '原会话等合入(在线)' : '待合入主分支'}</span>`);
  }

  if (t.isArchived) {
    badges.push('<span class="tag">📦 已归档</span>');
  }

  if (t.dependencyIds?.length) {
    badges.push(`<span class="tag">前置 ${t.dependencyIds.map(id => `#${id}`).join(',')}</span>`);
  }
  if (t.mergedCommitHash) {
    badges.push(`<span class="tag tag-hash">${esc(shortHash(t.mergedCommitHash))}</span>`);
  } else if (t.deliveredBranchHash) {
    badges.push(`<span class="tag tag-branch">分支@${esc(shortHash(t.deliveredBranchHash))}</span>`);
  }

  const unread = unreadCounts[String(t.id)] || 0;
  if (unread > 0) {
    badges.push(`<span class="tag tag-msg">✉ ${unread} 未读</span>`);
  }
  const blockingSchedules = blockingSchedulesByTaskId.get(t.id) || [];
  for (const sch of blockingSchedules) {
    badges.push(`<span class="tag tag-err" title="${esc(sch.overlapWarningMessage || '')}">⚠ 阻塞定时：${esc(sch.name)} (跳${sch.skippedCount}次)</span>`);
  }
  if (staleSet.has(t.id)) {
    badges.push('<span class="tag tag-err">⚠ 会话空闲疑卡住</span>');
  }
  if (t.status === 'Failed') {
    badges.push('<span class="tag tag-err">需处理</span>');
  }

  const cardActions: string[] = [];
  if (t.status === 'Waiting') {
    cardActions.push(`<button class="btn btn-warn btn-sm card-force-wake" data-task-id="${t.id}">⚡ 强制唤醒会话</button>`);
  }
  if (t.isArchived) {
    cardActions.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${t.id}" data-next-archived="false" title="取消归档并同步恢复 Antigravity 会话">📤 取消归档</button>`);
  } else if (t.status === 'Done' || t.status === 'Cancelled') {
    cardActions.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${t.id}" data-next-archived="true" title="归档此工单并同步归档 Antigravity 会话">📦 归档</button>`);
  }

  const cardActionBar = cardActions.length > 0
    ? `<div class="action-bar" style="margin-top:6px;">${cardActions.join('')}</div>`
    : '';

  const scheduleWarnCls = blockingSchedules.length > 0 ? 'card-schedule-warn' : '';
  const archivedCls = t.isArchived ? 'card-archived' : '';
  const subtaskProgressHtml = renderSubtaskProgressBar(subtaskProgressMap.get(t.id), 'card');
  const testProgressHtml = renderCardTestProgress(testRunByTaskMap.get(t.id), t.status);

  return `
    <article class="card ${t.status === 'PlanReady' ? 'card-plan-ready' : ''} ${t.status === 'Waiting' ? 'card-waiting' : ''} ${scheduleWarnCls} ${archivedCls}" data-task-id="${t.id}">
      <div class="card-top">
        <span class="task-id">#${t.id} · ${esc(t.model)}</span>
        <span class="status-badge st-${esc(t.status)}">${esc(STATUS_LABELS[t.status] || t.status)}</span>
      </div>
      <div class="card-title">${esc(t.title)}</div>
      ${subtaskProgressHtml}
      ${testProgressHtml}
      <div class="card-meta">${badges.join('')}</div>
      ${cardActionBar}
    </article>
  `;
}
