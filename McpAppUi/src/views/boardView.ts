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
import { COLUMNS, STATUS_LABELS, confirmAction, esc, formatCountdown } from '../utils';
import { computeFallbackSubtaskProgress, renderSubtaskProgressBar } from '../components/subtaskProgressBar';
import {
  buildMergeQueueEntryMap,
  buildTestRunByTaskMap,
  renderCardMergeProgress,
  renderCardTestProgress
} from '../components/testProgressBar';

export interface BoardViewCallbacks {
  onSelectTask: (taskId: number) => void;
  onForceWake: (taskId: number) => void;
  onArchiveTask: (taskId: number, archived: boolean) => void;
  onBulkArchiveDone: (taskIds: number[]) => void;
  onApprovePlan: (taskId: number) => void;
  onRetryTask: (taskId: number) => void;
  onStartTaskNow: (taskId: number) => void;
  onMobileTabChange: (tab: string) => void;
  onToggleDoneCollapsed: () => void;
  onToggleCancelledExpanded: () => void;
}

export interface BoardViewUiState {
  activeMobileTab: string;
  doneColumnCollapsed: boolean;
  cancelledExpanded: boolean;
}

export function renderBoardView(
  container: HTMLElement,
  tabsEl: HTMLElement,
  boardState: BoardPayload,
  uiState: BoardViewUiState,
  callbacks: BoardViewCallbacks
): void {
  const { snapshot, mergeQueue } = boardState;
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
  const sessionActivities = snapshot.sessionActivities || {};
  const unreadCounts = snapshot.unreadMessageCounts || {};
  const subtaskProgressMap = buildSubtaskProgressMap(snapshot.tasks, snapshot.subtaskProgressByTaskId);
  const testRunByTaskMap = buildTestRunByTaskMap(boardState.testQueue);
  const mergeEntryByTaskMap = buildMergeQueueEntryMap(mergeQueue);
  const activeMerge = mergeQueue?.active ?? null;
  const activeMergeTaskId = activeMerge?.taskId ?? snapshot.activeMergeTaskId ?? null;

  // 窄屏首位“需关注”聚合计数：需介入 + 待批方案 + 疑卡住 + 定时阻塞
  const attentionItems = snapshot.tasks.filter(t =>
    t.status === 'Failed' ||
    t.status === 'PlanReady' ||
    staleSet.has(t.id) ||
    blockingSchedulesByTaskId.has(t.id)
  );

  tabsEl.innerHTML = [
    `<button class="tab-btn ${attentionItems.length > 0 ? 'is-alert' : ''} ${uiState.activeMobileTab === 'attention' ? 'active' : ''}" data-tab="attention">需关注 (${attentionItems.length})</button>`,
    ...COLUMNS.map(c => {
      const count = snapshot.tasks.filter(t => c.statuses.includes(t.status)).length;
      return `<button class="tab-btn ${uiState.activeMobileTab === c.key ? 'active' : ''}" data-tab="${c.key}">${esc(c.title)} (${count})</button>`;
    }),
    `<button class="tab-btn ${uiState.activeMobileTab === 'all' ? 'active' : ''}" data-tab="all">全部 (${snapshot.tasks.length})</button>`
  ].join('');

  tabsEl.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach(btn => {
    btn.onclick = () => callbacks.onMobileTabChange(btn.dataset.tab || 'attention');
  });

  const taskById = new Map(snapshot.tasks.map(t => [t.id, t]));
  const renderContext = {
    boardState,
    taskById,
    tagById,
    scheduleById,
    blockingSchedulesByTaskId,
    staleSet,
    sessionActivities,
    unreadCounts,
    subtaskProgressMap,
    testRunByTaskMap,
    mergeEntryByTaskMap,
    activeMerge,
    activeMergeTaskId
  };

  container.className = 'board-grid';

  // 窄屏选中“需关注”汇总 Tab 时直接渲染单列聚合卡片
  const isMobileAttention = uiState.activeMobileTab === 'attention' && window.innerWidth <= 780;
  if (isMobileAttention) {
    const sortedAttention = sortColumnTasks(attentionItems, 'attention', renderContext);
    const cardsHtml = sortedAttention.map(t => renderCard(t, renderContext)).join('')
      || '<div class="empty-col">目前一切顺畅，没有需要人工处理的卡点 🎉</div>';
    container.innerHTML = `
      <section class="column column-urgent">
        <div class="column-header">
          <span class="column-title-group"><i class="column-dot" style="background:var(--err);"></i><span>需要你关注</span></span>
          <span class="column-count">${sortedAttention.length}</span>
        </div>
        <div class="column-list" data-col-scroll="attention">${cardsHtml}</div>
      </section>
    `;
    wireCardButtons(container, callbacks);
    return;
  }

  container.innerHTML = COLUMNS.map(col => {
    const rawItems = snapshot.tasks.filter(t => col.statuses.includes(t.status));
    const hiddenCls = uiState.activeMobileTab !== 'all' && uiState.activeMobileTab !== col.key ? 'mobile-hidden' : '';

    // “已完成”列支持折叠成窄竖条
    if (col.key === 'done' && uiState.doneColumnCollapsed && window.innerWidth > 780) {
      return `
        <section class="column column-collapsed ${hiddenCls}" id="expandDoneColBtn" title="点击展开已完成列">
          <span class="column-count">${rawItems.length}</span>
          <span class="column-collapsed-title">已完成 ▸</span>
        </section>
      `;
    }

    let bodyHtml = '';
    let headerActionsHtml = '';

    if (col.key === 'active') {
      const runningItems = sortColumnTasks(rawItems.filter(t => t.status === 'Planning' || t.status === 'Running'), 'active', renderContext);
      const waitingItems = sortColumnTasks(rawItems.filter(t => t.status === 'Waiting'), 'waiting', renderContext);
      const runningHtml = runningItems.map(t => renderCard(t, renderContext)).join('')
        || '<div class="empty-col" style="padding:10px 6px;">暂无占槽执行中的工单</div>';
      const waitingHtml = waitingItems.length > 0
        ? `
          <div class="col-subhead col-subhead-sep">
            <span>⏳ 协作挂起等待</span>
            <span>${waitingItems.length}</span>
          </div>
          ${waitingItems.map(t => renderCard(t, renderContext)).join('')}
        `
        : '';
      bodyHtml = `
        <div class="col-subhead">
          <span>⚡ 占槽运行中</span>
          <span class="mono">${snapshot.activeSlotCount}/${snapshot.maxConcurrency}</span>
        </div>
        ${runningHtml}
        ${waitingHtml}
      `;
    } else if (col.key === 'done') {
      const doneItems = sortColumnTasks(rawItems.filter(t => t.status === 'Done'), 'done', renderContext);
      const cancelledItems = sortColumnTasks(rawItems.filter(t => t.status === 'Cancelled'), 'done', renderContext);
      const doneIds = doneItems.map(t => t.id);

      if (doneIds.length > 0) {
        headerActionsHtml += `<button type="button" class="btn btn-ghost btn-xs" id="bulkArchiveDoneBtn" title="一键归档当前列全部已完成工单（共 ${doneIds.length} 条）">📦 清空</button>`;
      }
      headerActionsHtml += `<button type="button" class="btn btn-ghost btn-xs" id="collapseDoneColBtn" title="折叠已完成列">◂</button>`;

      const doneHtml = doneItems.map(t => renderCard(t, renderContext)).join('')
        || '<div class="empty-col">暂无已完成工单</div>';
      const cancelledHtml = cancelledItems.length > 0
        ? `
          <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleCancelledBtn">
            <span>已撤销 (${cancelledItems.length})</span>
            <span>${uiState.cancelledExpanded ? '▾' : '▸'}</span>
          </button>
          ${uiState.cancelledExpanded ? cancelledItems.map(t => renderCard(t, renderContext)).join('') : ''}
        `
        : '';
      bodyHtml = `${doneHtml}${cancelledHtml}`;
    } else {
      const sorted = sortColumnTasks(rawItems, col.key, renderContext);
      bodyHtml = sorted.map(t => renderCard(t, renderContext)).join('')
        || `<div class="empty-col">${col.key === 'failed' ? '没有失败工单 👍' : '暂无工单'}</div>`;
    }

    const colExtraClass = col.columnClass || '';
    return `
      <section class="column ${colExtraClass} ${hiddenCls}">
        <div class="column-header">
          <span class="column-title-group">
            <i class="column-dot" style="background:${col.dotColor};"></i>
            <span>${esc(col.title)}</span>
            <span class="column-count">${rawItems.length}</span>
          </span>
          <span class="column-actions">${headerActionsHtml}</span>
        </div>
        <div class="column-list" data-col-scroll="${col.key}">${bodyHtml}</div>
      </section>
    `;
  }).join('');

  wireCardButtons(container, callbacks);

  const expandBtn = container.querySelector<HTMLElement>('#expandDoneColBtn');
  if (expandBtn) expandBtn.onclick = () => callbacks.onToggleDoneCollapsed();

  const collapseBtn = container.querySelector<HTMLButtonElement>('#collapseDoneColBtn');
  if (collapseBtn) collapseBtn.onclick = () => callbacks.onToggleDoneCollapsed();

  const toggleCancelledBtn = container.querySelector<HTMLButtonElement>('#toggleCancelledBtn');
  if (toggleCancelledBtn) toggleCancelledBtn.onclick = () => callbacks.onToggleCancelledExpanded();

  const bulkArchiveBtn = container.querySelector<HTMLButtonElement>('#bulkArchiveDoneBtn');
  if (bulkArchiveBtn) {
    bulkArchiveBtn.onclick = () => {
      const doneIds = snapshot.tasks.filter(t => t.status === 'Done' && !t.isArchived).map(t => t.id);
      if (doneIds.length === 0) return;
      void (async () => {
        const ok = await confirmAction(
          `确定将当前看板中全部 ${doneIds.length} 条已完成工单（含其关联子单）归档到归档箱吗？`,
          '批量归档已完成工单',
          '确认归档'
        );
        if (!ok) return;
        callbacks.onBulkArchiveDone(doneIds);
      })();
    };
  }
}

interface CardRenderContext {
  boardState: BoardPayload;
  taskById: Map<number, TaskItem>;
  tagById: Map<number, TagItem>;
  scheduleById: Map<number, ScheduledTaskItem>;
  blockingSchedulesByTaskId: Map<number, ScheduledTaskItem[]>;
  staleSet: Set<number>;
  sessionActivities: Record<string, SessionActivityStatus>;
  unreadCounts: Record<string, number>;
  subtaskProgressMap: Map<number, SubtaskProgressSummary>;
  testRunByTaskMap: Map<number, TestRunRecord>;
  mergeEntryByTaskMap: Map<number, MergeQueueEntrySnapshot>;
  activeMerge: ActiveMergeStatus | null;
  activeMergeTaskId: number | null;
}

function sortColumnTasks(tasks: TaskItem[], colKey: string, ctx: CardRenderContext): TaskItem[] {
  const list = [...tasks];
  if (colKey === 'merge') {
    list.sort((a, b) => {
      const aActive = ctx.activeMergeTaskId === a.id ? 0 : 1;
      const bActive = ctx.activeMergeTaskId === b.id ? 0 : 1;
      if (aActive !== bActive) return aActive - bActive;
      const aPos = ctx.mergeEntryByTaskMap.get(a.id)?.queuePosition ?? 9999;
      const bPos = ctx.mergeEntryByTaskMap.get(b.id)?.queuePosition ?? 9999;
      return aPos - bPos || b.priority - a.priority || a.id - b.id;
    });
    return list;
  }

  if (colKey === 'done') {
    list.sort((a, b) => {
      const ta = new Date(a.completedAtUtc || a.updatedAtUtc).getTime();
      const tb = new Date(b.completedAtUtc || b.updatedAtUtc).getTime();
      return tb - ta || b.id - a.id;
    });
    return list;
  }

  if (colKey === 'backlog') {
    const rank = (s: string) => (s === 'Queued' ? 0 : s === 'Blocked' ? 1 : 2);
    list.sort((a, b) => rank(a.status) - rank(b.status) || b.priority - a.priority || a.id - b.id);
    return list;
  }

  // 默认智能排序：阻塞/卡住/未读置顶 → 优先级降序 → 编号升序
  const urgencyScore = (t: TaskItem): number => {
    let score = 0;
    if (t.status === 'Failed') score += 40;
    if (ctx.blockingSchedulesByTaskId.has(t.id)) score += 30;
    if (ctx.staleSet.has(t.id)) score += 25;
    if (ctx.boardState.snapshot.mergeLockTaskId === t.id) score += 20;
    if (t.status === 'PlanReady') score += 15;
    if ((ctx.unreadCounts[String(t.id)] || 0) > 0) score += 10;
    if (ctx.testRunByTaskMap.get(t.id)?.status === 'Running') score += 5;
    return score;
  };

  list.sort((a, b) => urgencyScore(b) - urgencyScore(a) || b.priority - a.priority || a.id - b.id);
  return list;
}

function wireCardButtons(container: HTMLElement, callbacks: BoardViewCallbacks): void {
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
  container.querySelectorAll<HTMLButtonElement>('.card-approve-btn').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      callbacks.onApprovePlan(Number(btn.dataset.taskId));
    };
  });
  container.querySelectorAll<HTMLButtonElement>('.card-retry-btn').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      callbacks.onRetryTask(Number(btn.dataset.taskId));
    };
  });
  container.querySelectorAll<HTMLButtonElement>('.card-start-now-btn').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      callbacks.onStartTaskNow(Number(btn.dataset.taskId));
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

function canManualStartQueuedTask(t: TaskItem, ctx: CardRenderContext): boolean {
  if (t.status !== 'Queued') return false;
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

function renderCard(t: TaskItem, ctx: CardRenderContext): string {
  const blockingSchedules = ctx.blockingSchedulesByTaskId.get(t.id) || [];
  const isStale = ctx.staleSet.has(t.id);
  const sessionActivity = ctx.sessionActivities[String(t.id)];
  const unread = ctx.unreadCounts[String(t.id)] || 0;
  const attachmentCount = ctx.boardState.snapshot.attachmentCounts?.[String(t.id)] || 0;
  const isMergeLocked = ctx.boardState.snapshot.mergeLockTaskId === t.id;
  const testRun = ctx.testRunByTaskMap.get(t.id);

  // 卡片左侧语义条样式
  const stateCardCls = t.status === 'Failed'
    ? 'card-failed'
    : t.status === 'PlanReady'
      ? 'card-plan-ready'
      : t.status === 'Waiting'
        ? 'card-waiting'
        : t.status === 'MergeQueued'
          ? 'card-merging'
          : t.status === 'Running'
            ? 'card-running'
            : t.status === 'Planning'
              ? 'card-planning'
              : t.status === 'Done'
                ? 'card-done'
                : t.status === 'Cancelled'
                  ? 'card-cancelled'
                  : '';
  const keyExtraCls = t.status === 'Failed' ? 'task-key-err' : t.status === 'PlanReady' ? 'task-key-warn' : '';

  // 动态区（直出关键摘要 / 进度）
  const dynamicBlocks: string[] = [];
  if (t.status === 'Failed' && t.lastError) {
    dynamicBlocks.push(`<div class="card-excerpt card-excerpt-err" title="${esc(t.lastError)}">${esc(t.lastError)}</div>`);
  } else if (t.status === 'PlanReady' && t.planSummary) {
    dynamicBlocks.push(`<div class="card-excerpt card-excerpt-warn" title="${esc(t.planSummary)}">${esc(t.planSummary)}</div>`);
  }

  const subtaskHtml = renderSubtaskProgressBar(ctx.subtaskProgressMap.get(t.id), 'card');
  if (subtaskHtml) dynamicBlocks.push(subtaskHtml);

  if (t.status === 'MergeQueued') {
    const activeForThis = ctx.activeMerge && ctx.activeMerge.taskId === t.id ? ctx.activeMerge : null;
    const queuedForThis = ctx.mergeEntryByTaskMap.get(t.id);
    const mergeHtml = renderCardMergeProgress(activeForThis, queuedForThis, testRun);
    if (mergeHtml) dynamicBlocks.push(mergeHtml);
  } else {
    const testHtml = renderCardTestProgress(testRun, t.status);
    if (testHtml) dynamicBlocks.push(testHtml);
  }

  // 精简底行标签（只留高价值信息，去噪）
  const badges: string[] = [];
  if (t.parentTaskId) badges.push(`<span class="tag tag-parent">↑ #${t.parentTaskId}</span>`);
  if (unread > 0) badges.push(`<span class="tag tag-msg">✉ ${unread} 未读</span>`);
  if (attachmentCount > 0) badges.push(`<span class="tag" title="包含 ${attachmentCount} 个图片或文件附件">📎 ${attachmentCount}</span>`);
  if (t.requireWalkthrough) {
    badges.push(t.walkthroughDocPath
      ? `<span class="tag tag-hash" title="已提交 Walkthrough：${esc(t.walkthroughDocPath)}">✅ WT</span>`
      : '<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">📝 需WT</span>');
  } else if (t.walkthroughDocPath) {
    badges.push(`<span class="tag" title="Walkthrough：${esc(t.walkthroughDocPath)}">📖 WT</span>`);
  }
  if (isMergeLocked) badges.push('<span class="tag tag-warn">🔒 合并独占</span>');
  const activityBadge = renderSessionActivityBadge(sessionActivity, isStale);
  if (activityBadge) badges.push(activityBadge);
  for (const sch of blockingSchedules) {
    badges.push(`<span class="tag tag-err" title="${esc(sch.overlapWarningMessage || '')}">⚠ 阻塞定时:${esc(sch.name)}</span>`);
  }
  if (t.status === 'Waiting') {
    const targets = t.waitingForTaskIds?.length ? t.waitingForTaskIds.map(id => `#${id}`).join(',') : '信箱';
    badges.push(`<span class="tag tag-wait">等 ${targets} · ${esc(formatCountdown(t.waitTimeoutAtUtc))}</span>`);
  }
  if (t.executionMode === 'PlanOnly' && t.status !== 'PlanReady') {
    badges.push('<span class="tag tag-plan">仅Plan</span>');
  }
  if (t.dependencyIds?.length && ['Draft', 'Blocked', 'Queued'].includes(t.status)) {
    badges.push(`<span class="tag">前置 ${t.dependencyIds.slice(0, 3).map(id => `#${id}`).join(',')}${t.dependencyIds.length > 3 ? '…' : ''}</span>`);
  }

  // 自定义类型标签最多展示 2 个，其余悬停或详情可见
  const customTags = (t.tagIds || []).map(id => ctx.tagById.get(id)).filter((tg): tg is TagItem => Boolean(tg));
  for (const tag of customTags.slice(0, 2)) {
    badges.push(`<span class="tag tag-custom" style="border-color:${esc(tag.color)};color:${esc(tag.color)};">${esc(tag.name)}</span>`);
  }
  if (customTags.length > 2) {
    badges.push(`<span class="tag">+${customTags.length - 2}</span>`);
  }

  // 高频直达按钮（排队手动立即执行、失败一键重试、待批一键批准、等待一键唤醒、完成一键归档）
  const actions: string[] = [];
  if (canManualStartQueuedTask(t, ctx)) {
    actions.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${t.id}" title="满足前置条件且槽位未满，立即开始执行（无视暂停派发开关）">▶ 立即执行</button>`);
  }
  if (t.status === 'Failed') {
    actions.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${t.id}">↻ 重新激活</button>`);
  }
  if (t.status === 'PlanReady') {
    actions.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${t.id}">✓ 批准开工</button>`);
  }
  if (t.status === 'Waiting') {
    actions.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${t.id}">⚡ 强制唤醒</button>`);
  }
  if (t.status === 'Done' || t.status === 'Cancelled') {
    actions.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${t.id}" data-next-archived="true" title="归档此工单并同步归档关联会话">📦 归档</button>`);
  }

  const actionsHtml = actions.length > 0 ? `<div class="card-actions">${actions.join('')}</div>` : '';
  const scheduleWarnCls = blockingSchedules.length > 0 ? 'card-schedule-warn' : '';

  return `
    <article class="card ${stateCardCls} ${scheduleWarnCls}" data-task-id="${t.id}">
      <div class="card-top">
        <span class="task-key ${keyExtraCls}">#${t.id}</span>
        <span class="status-badge st-${esc(t.status)}">${esc(STATUS_LABELS[t.status] || t.status)}</span>
      </div>
      <div class="card-title" title="${esc(t.title)}">${esc(t.title)}</div>
      ${dynamicBlocks.join('')}
      <div class="card-footer">
        <div class="card-meta">${badges.join('')}</div>
        <span class="card-model-hint" title="优先级 P${t.priority} · 模型 ${esc(t.model)}">P${t.priority} · ${esc(t.model)}</span>
      </div>
      ${actionsHtml}
    </article>
  `;
}

function renderSessionActivityBadge(activity: SessionActivityStatus | undefined, isStaleFallback: boolean): string {
  const titleAttr = activity?.detail ? ` title="${esc(activity.detail)}"` : '';
  switch (activity?.kind) {
    case 'WaitingTest':
      return `<span class="tag tag-wait"${titleAttr}>⏳ 等待测试</span>`;
    case 'WaitingMerge':
      return `<span class="tag tag-wait"${titleAttr}>⏳ 等待合入</span>`;
    case 'WaitingCollab':
      return `<span class="tag tag-wait"${titleAttr}>⏳ 等待协作</span>`;
    case 'WaitingDispatch':
      return `<span class="tag tag-wait"${titleAttr}>⏳ 等待派发</span>`;
    case 'SubagentActive': {
      const countText = activity.runningSubagentCount > 0
        ? `(${activity.runningSubagentCount})`
        : activity.subagentCount > 0
          ? `(${activity.subagentCount})`
          : '';
      return `<span class="tag tag-branch"${titleAttr}>🤖 子代理活跃${countText}</span>`;
    }
    case 'SessionNotFound':
      return `<span class="tag tag-err"${titleAttr}>⚠ 会话已失联</span>`;
    case 'SuspectedStale':
      return `<span class="tag tag-err"${titleAttr}>⚠ 会话疑卡住</span>`;
    default:
      return isStaleFallback ? '<span class="tag tag-err">⚠ 会话疑卡住</span>' : '';
  }
}
