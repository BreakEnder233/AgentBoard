import type { BoardTransport } from '../transport';
import type { ScheduledTaskItem, TaskCommitInspection, TaskDetailPayload, TaskItem } from '../types';
import {
  MESSAGE_KIND_LABELS,
  STAGE_COLORS,
  STATUS_LABELS,
  esc,
  formatCountdown,
  formatDuration,
  formatTime,
  shortHash,
  showToast
} from '../utils';
import { computeFallbackSubtaskProgress, renderSubtaskProgressBar } from './subtaskProgressBar';
import { renderDetailTestProgressSection } from './testProgressBar';

export interface DetailDrawerCallbacks {
  onRefresh: () => Promise<void>;
  onSelectTask: (taskId: number) => void;
  onEditTask: (task: TaskItem) => void;
  onCreateSubtask: (parentTaskId: number) => void;
  onCloseDrawer: () => void;
}

export function renderDetailDrawer(
  payload: TaskDetailPayload,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks,
  schedules: ScheduledTaskItem[] = []
): void {
  const { detail, sessionOpenHint, liveSessionState, waiterConnected, collabWaiterConnected, mergeWaiterConnected, pendingMergeRetry, isStaleSession } = payload;
  const t = detail.task;

  document.getElementById('detailId')!.textContent = `#${t.id}`;
  const st = document.getElementById('detailStatus')!;
  st.textContent = STATUS_LABELS[t.status] || t.status;
  st.className = `status-badge st-${t.status}`;
  document.getElementById('detailTitle')!.textContent = t.title;

  const actions: string[] = [];
  if (!['Done', 'Cancelled'].includes(t.status)) {
    actions.push('<button class="btn btn-sm" id="actEdit">编辑工单</button>');
  }
  if (t.status === 'Draft') {
    actions.push('<button class="btn btn-primary btn-sm" id="actPublish">发布工单</button>');
  }
  if (t.status === 'Waiting') {
    actions.push('<button class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>');
  }
  if (t.dispatchMode === 'WakeBoundSession' && ['Draft', 'Blocked', 'Queued', 'Failed'].includes(t.status)) {
    actions.push('<button class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>');
  }
  if (t.status === 'PlanReady') {
    actions.push('<button class="btn btn-success btn-sm" id="actApprove">批准方案并开干</button>');
  }
  if (t.executionMode !== 'ExternalSession' && ['Running', 'Waiting', 'Failed'].includes(t.status)) {
    actions.push(`<button class="btn btn-sm" id="actMerge">${t.autoMerge ? '手动送入合并队列' : '手动标记分支交付'}</button>`);
  }
  if (['Running', 'Planning', 'PlanReady', 'Waiting', 'MergeQueued', 'Failed'].includes(t.status)) {
    actions.push('<button class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');
  }
  if (t.status === 'Failed' || t.status === 'Cancelled') {
    actions.push('<button class="btn btn-primary btn-sm" id="actRetry">重新激活</button>');
  }
  actions.push('<button class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');
  const hasSubtasks = (detail.subtasks?.length || 0) > 0;
  if (t.isArchived) {
    actions.push('<button class="btn btn-sm" id="actUnarchive" title="取消归档并同步恢复全部关联 Antigravity 会话">📤 取消归档</button>');
    if (hasSubtasks) {
      actions.push(`<button class="btn btn-sm" id="actUnarchiveTree" title="同时取消归档本工单及全部子工单的关联会话">📤 恢复含子单(${detail.subtasks.length})</button>`);
    }
  } else {
    actions.push('<button class="btn btn-sm" id="actArchive" title="归档此工单并同步归档全部关联 Antigravity 会话">📦 归档工单与会话</button>');
    if (hasSubtasks) {
      actions.push(`<button class="btn btn-sm" id="actArchiveTree" title="同时归档本工单、全部子工单及其关联会话">📦 归档含子单(${detail.subtasks.length})</button>`);
    }
  }

  const warnings: string[] = [];
  if (t.isArchived) {
    warnings.push(`<div class="banner banner-warn">📦 该工单已于 ${formatTime(t.archivedAtUtc)} 归档（默认不在看板展示，可随时点击上方“取消归档”恢复）。</div>`);
  }
  if (pendingMergeRetry) {
    warnings.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取（运行 waitMergeCommand 后将直接在原会话中继续修复，避免新开 Fix 会话）。</div>');
  }
  const blockingSchedules = schedules.filter(s => s.hasOverlapWarning && s.lastTaskId === t.id);
  for (const sch of blockingSchedules) {
    warnings.push(`<div class="banner banner-err">⚠ ${esc(sch.overlapWarningMessage || `该工单尚未完成，已阻塞定时任务「${sch.name}」创建新工单。`)}</div>`);
  }
  if (isStaleSession) {
    warnings.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看。</div>');
  }
  if (detail.unreadMessageCount > 0 && !collabWaiterConnected) {
    warnings.push(`<div class="banner banner-warn">✉ 当前有 ${detail.unreadMessageCount} 条未读信箱消息（目标会话未挂协作监听，将在其调用看板工具或交卷前收到）。</div>`);
  }

  const tagsHtml = detail.tags?.length
    ? detail.tags.map(tg => `<span class="tag tag-custom" style="border-color:${esc(tg.color)};color:${esc(tg.color)};">${esc(tg.name)}</span>`).join(' ')
    : '<span class="task-id">未打标签</span>';

  const parentHtml = detail.parentTask
    ? `<button class="link-chip" data-jump-task="${detail.parentTask.id}">↑ #${detail.parentTask.id} [${esc(STATUS_LABELS[detail.parentTask.status] || detail.parentTask.status)}] ${esc(detail.parentTask.title)}</button>`
    : '<span class="task-id">顶层工单</span>';

  const subtaskProgress = detail.subtaskProgress || computeFallbackSubtaskProgress(detail.subtasks || []);
  const subtaskProgressHtml = renderSubtaskProgressBar(subtaskProgress, 'detail');

  const subtasksHtml = detail.subtasks?.length
    ? detail.subtasks.map(sub => `
        <div class="subtask-row" data-jump-task="${sub.id}">
          <span class="status-badge st-${esc(sub.status)}">${esc(STATUS_LABELS[sub.status] || sub.status)}</span>
          <strong>#${sub.id}</strong>
          <span>${esc(sub.title)}</span>
          ${sub.mergedCommitHash ? `<span class="tag tag-hash">${esc(shortHash(sub.mergedCommitHash))}</span>` : ''}
          ${!sub.mergedCommitHash && sub.deliveredBranchHash ? `<span class="tag tag-branch">分支@${esc(shortHash(sub.deliveredBranchHash))}</span>` : ''}
        </div>
      `).join('')
    : '<span class="task-id">暂无子工单</span>';

  const spansHtml = renderStageSpansSection(detail.stageSpans || []);

  const prereqHtml = detail.prerequisites.length
    ? detail.prerequisites.map(p => `
        <div class="subtask-row" data-jump-task="${p.taskId}">
          <span class="status-badge st-${esc(p.status)}">${esc(STATUS_LABELS[p.status] || p.status)}</span>
          <strong>#${p.taskId}</strong> ${esc(p.title)}
          ${p.mergedCommitHash ? `<span class="tag tag-hash">${esc(shortHash(p.mergedCommitHash))}</span>` : ''}
        </div>
      `).join('')
    : '<span class="task-id">无前置任务</span>';

  const depHtml = detail.dependents.length
    ? detail.dependents.map(d => `<button class="link-chip" data-jump-task="${d.id}">#${d.id} ${esc(d.title)}</button>`).join(' ')
    : '<span class="task-id">无下游任务</span>';

  const messagesHtml = (detail.messages || []).length > 0
    ? detail.messages.map(m => {
        const sender = m.senderRole === 'User'
          ? '用户'
          : m.fromTaskId ? `工单 #${m.fromTaskId}` : m.senderRole;
        const readTag = m.ackedAtUtc
          ? '<span class="tag tag-hash">已确认</span>'
          : m.readAtUtc
            ? '<span class="tag">已送达</span>'
            : '<span class="tag tag-warn">未读</span>';
        return `
          <div class="msg-item ${m.readAtUtc ? '' : 'msg-unread'}">
            <div class="msg-head">
              <span><strong>${esc(sender)}</strong> · <span class="tag">${esc(MESSAGE_KIND_LABELS[m.kind] || m.kind)}</span> ${readTag}</span>
              <span class="task-id">${formatTime(m.createdAtUtc)}</span>
            </div>
            <div class="msg-body">${esc(m.content)}</div>
          </div>
        `;
      }).join('')
    : '<div class="task-id">暂无工单信箱消息</div>';

  const canCancel = t.status !== 'Done' && t.status !== 'Cancelled';
  const cancelHtml = canCancel ? `
    <div class="section">
      <h3>撤销任务</h3>
      <div class="action-bar">
        <select id="cancelPolicy" class="inline-select">
          <option value="KeepDependentsBlocked">下游保持阻塞</option>
          <option value="DetachDependents">解除下游依赖</option>
          <option value="CancelDependents">连带取消下游</option>
        </select>
        <label class="checkbox-inline"><input type="checkbox" id="cancelCleanWt" /> 清理 Worktree</label>
        <button class="btn btn-danger btn-sm" id="actCancel">确认撤销</button>
      </div>
    </div>
  ` : '';

  const eventsHtml = detail.events.slice().reverse().map(ev => `
    <div class="event-item">
      <div class="event-time">${formatTime(ev.createdAtUtc)} · ${esc(ev.kind)}</div>
      <div>${esc(ev.message)}</div>
      ${ev.detail ? `<pre class="event-detail">${esc(ev.detail)}</pre>` : ''}
    </div>
  `).join('');

  const waitingInfoRow = t.status === 'Waiting'
    ? `
      <div class="kv-k">协作等待</div>
      <div>
        目标：${t.waitingForTaskIds?.length ? t.waitingForTaskIds.map(id => `#${id}`).join(', ') : '等待信箱消息'}（${esc(t.waitMode || 'All')}）<br/>
        倒计时：<strong>${esc(formatCountdown(t.waitTimeoutAtUtc))}</strong>（监听：${collabWaiterConnected ? '在线' : '离线'}）
        ${t.waitReason ? `<br/>原因：${esc(t.waitReason)}` : ''}
      </div>
    `
    : '';

  const sourceSchedule = t.scheduledTaskId ? schedules.find(s => s.id === t.scheduledTaskId) : null;
  const scheduleRowHtml = t.scheduledTaskId
    ? `<div class="kv-k">来源定时</div><div><span class="tag tag-schedule">⏱ ${esc(sourceSchedule ? `${sourceSchedule.name} (#${sourceSchedule.id})` : `定时任务 #${t.scheduledTaskId}`)}</span></div>`
    : '';

  const mergeWaitRow = t.status === 'MergeQueued'
    ? `<div class="kv-k">合入回告</div><div>${mergeWaiterConnected ? '<span class="tag tag-hash">原会话在线等待合入结果</span>' : '<span class="task-id">合并完成后将自动同步原会话状态</span>'}</div>`
    : '';

  const allSessionIds = Array.from(new Set([...(t.sessionIds || []), ...(t.sessionId ? [t.sessionId] : [])].filter(Boolean)));
  const extraSessionsHtml = allSessionIds.length > 1
    ? `<div class="task-id" style="margin-top:4px;">共关联 ${allSessionIds.length} 个会话（归档时将一并处理）：${allSessionIds.map(s => `<code>${esc(s)}</code>`).join('、')}</div>`
    : '';

  const testProgressHtml = renderDetailTestProgressSection(payload.latestTestRun);

  document.getElementById('detailBody')!.innerHTML = `
    <div class="action-bar">${actions.join('')}</div>
    ${warnings.join('')}
    ${testProgressHtml}

    <div class="section">
      <h3>需求描述</h3>
      <div class="desc-box">${esc(t.description || '（无详细描述）')}</div>
    </div>

    <div class="section">
      <h3>执行与 Git 信息</h3>
      <div class="kv">
        <div class="kv-k">类型标签</div><div>${tagsHtml}</div>
        <div class="kv-k">所属父单</div><div>${parentHtml}</div>
        ${scheduleRowHtml}
        <div class="kv-k">模式 / 交付</div><div>${t.executionMode === 'PlanOnly' ? '仅制定方案' : t.executionMode === 'ExternalSession' ? '绑定现有会话' : '自动开发'} · ${t.autoMerge ? '验证合入主干' : '仅分支交付'} · P${t.priority}</div>
        <div class="kv-k">环境 / 模型</div><div>${esc(t.adapterName)} / <strong>${esc(t.model)}</strong> · 验证：${esc(t.verifyPreset)}</div>
        <div class="kv-k">派发方式</div><div>${t.dispatchMode === 'WakeBoundSession' ? `唤醒原会话（${waiterConnected ? '在线' : '离线'}）` : '新开会话'}</div>
        ${mergeWaitRow}
        ${waitingInfoRow}
        <div class="kv-k">关联会话</div>
        <div class="mono">
          ${esc(t.sessionTitle || '-')}${liveSessionState ? ` [${esc(liveSessionState)}]` : ''}<br/>
          ${sessionOpenHint ? `${esc(sessionOpenHint)} <button class="btn btn-sm" id="copySessionBtn">复制</button>` : '-'}
          ${extraSessionsHtml}
        </div>
        <div class="kv-k">分支 / 目录</div><div class="mono">${esc(t.branchName || '-')}<br/>${esc(t.worktreePath || '-')}</div>
        <div class="kv-k">合入 / 交付</div>
        <div class="mono">
          ${t.mergedCommitHash ? `主干：${esc(t.mergedCommitHash)}` : t.deliveredBranchHash ? `分支：${esc(t.deliveredBranchHash)}` : '-'}
        </div>
        ${t.planSummary ? `<div class="kv-k">方案摘要</div><div class="desc-box">${esc(t.planSummary)}${t.planDocPath ? `\n${esc(t.planDocPath)}` : ''}</div>` : ''}
        ${t.completionSummary ? `<div class="kv-k">交付摘要</div><div class="desc-box">${esc(t.completionSummary)}</div>` : ''}
        ${t.lastError ? `<div class="kv-k">最近异常</div><div style="color:var(--err);white-space:pre-wrap;">${esc(t.lastError)}</div>` : ''}
      </div>
    </div>

    ${spansHtml}

    <div class="section">
      <div class="section-head">
        <h3>Git 提交与改动检查</h3>
        <button class="btn btn-sm" id="actInspectCommits">🔍 检查提交情况</button>
      </div>
      <div id="commitInspectArea" class="task-id">点击按钮读取分支提交记录、领先/落后主干数、未提交改动与文件统计。</div>
    </div>

    <div class="section">
      <div class="section-head">
        <h3>工单信箱 / 紧急协调消息（${detail.messages?.length || 0}）</h3>
        ${(detail.messages || []).some(m => !m.ackedAtUtc) ? '<button class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>' : ''}
      </div>
      <div class="msg-list">${messagesHtml}</div>
      <form id="sendMsgForm" class="msg-form">
        <select id="msgKind" class="inline-select">
          <option value="Instruction">紧急指令（合入前拦截提醒）</option>
          <option value="Question">提问确认</option>
          <option value="Reply">回复说明</option>
          <option value="Notice">普通提醒</option>
        </select>
        <input id="msgContent" type="text" placeholder="向该工单信箱发送协调消息（等待中实时唤醒，超时也会自动吐出）..." required />
        <button type="submit" class="btn btn-primary btn-sm">发送</button>
      </form>
    </div>

    <div class="section">
      <h3>子工单（${detail.subtasks?.length || 0}）</h3>
      ${subtaskProgressHtml}
      <div class="stack-sm">${subtasksHtml}</div>
      <h3 style="margin-top:10px;">前置依赖</h3>
      <div class="stack-sm">${prereqHtml}</div>
      <h3 style="margin-top:10px;">下游依赖</h3>
      <div class="action-bar">${depHtml}</div>
    </div>

    ${cancelHtml}

    <div class="section">
      <h3>事件记录（最近 ${detail.events.length} 条）</h3>
      <div>${eventsHtml}</div>
    </div>
  `;

  bindDetailEvents(t, sessionOpenHint, transport, callbacks);
  document.getElementById('detailDrawer')!.classList.remove('hidden');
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
      <span><i class="legend-dot" style="background:${STAGE_COLORS[span.status] || '#64748b'};"></i>${esc(STATUS_LABELS[span.status] || span.status)} #${span.attempt}</span>
      <span class="task-id">${formatTime(span.startedAtUtc)} → ${span.endedAtUtc ? formatTime(span.endedAtUtc) : '进行中'}</span>
      <strong>${formatDuration(sec)}</strong>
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
  const dirtyHtml = info.dirtyFiles.length > 0
    ? `<div style="color:var(--warn);margin-top:6px;">未提交改动（${info.dirtyFiles.length}）：<pre class="event-detail">${esc(info.dirtyFiles.join('\n'))}</pre></div>`
    : '<div style="color:var(--ok);margin-top:4px;">工作区干净（无未提交文件）</div>';

  const commitsHtml = info.commits.length > 0
    ? info.commits.map(c => `
        <div class="commit-row">
          <span class="tag tag-hash">${esc(c.shortHash)}</span>
          <span>${esc(c.subject)}</span>
          <span class="task-id">${esc(c.author)} · ${formatTime(c.committedAtUtc)}</span>
        </div>
      `).join('')
    : '<div class="task-id">暂无相对主分支的新提交</div>';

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

function bindDetailEvents(
  task: TaskItem,
  sessionOpenHint: string,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks
): void {
  const wire = (id: string, fn: () => Promise<void>) => {
    const btn = document.getElementById(id);
    if (btn) btn.onclick = () => { void fn().catch(e => showToast((e as Error).message)); };
  };

  const editBtn = document.getElementById('actEdit');
  if (editBtn) editBtn.onclick = () => callbacks.onEditTask(task);

  const subBtn = document.getElementById('actCreateSub');
  if (subBtn) subBtn.onclick = () => callbacks.onCreateSubtask(task.id);

  const copySessionBtn = document.getElementById('copySessionBtn');
  if (copySessionBtn) {
    copySessionBtn.onclick = () => {
      void navigator.clipboard.writeText(sessionOpenHint);
      showToast('已复制会话标识');
    };
  }

  document.querySelectorAll<HTMLElement>('[data-jump-task]').forEach(el => {
    el.onclick = () => callbacks.onSelectTask(Number(el.dataset.jumpTask));
  });

  wire('actPublish', async () => {
    await transport.publishTask(task.id);
    showToast(`工单 #${task.id} 已发布`);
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
    await transport.approvePlan(task.id, true);
    showToast(`工单 #${task.id} 已批准并开工`);
    await callbacks.onRefresh();
  });

  wire('actMerge', async () => {
    await transport.submitForMerge(task.id, '人工手动触发交付', true);
    showToast(task.autoMerge ? `工单 #${task.id} 已进入合并队列` : `工单 #${task.id} 已标记分支交付完成`);
    await callbacks.onRefresh();
  });

  wire('actComplete', async () => {
    await transport.completeTask(task.id, '人工确认完成');
    showToast(`工单 #${task.id} 已标记完成`);
    await callbacks.onRefresh();
  });

  wire('actRetry', async () => {
    await transport.retryTask(task.id);
    showToast(`工单 #${task.id} 已重新激活`);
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
    await transport.cancelTask(task.id, policy, cleanWt);
    showToast(`工单 #${task.id} 已撤销`);
    await callbacks.onRefresh();
  });

  wire('actInspectCommits', async () => {
    const area = document.getElementById('commitInspectArea')!;
    area.textContent = '正在读取 Git 提交信息...';
    const info = await transport.inspectCommits(task.id);
    area.innerHTML = renderCommitInspection(info);
  });

  wire('actAckMsgs', async () => {
    await transport.ackMessages(task.id);
    showToast('已全部标为已确认');
    await callbacks.onRefresh();
  });

  const msgForm = document.getElementById('sendMsgForm') as HTMLFormElement | null;
  if (msgForm) {
    msgForm.onsubmit = (ev) => {
      ev.preventDefault();
      void (async () => {
        try {
          const kind = (document.getElementById('msgKind') as HTMLSelectElement).value;
          const input = document.getElementById('msgContent') as HTMLInputElement;
          const content = input.value.trim();
          if (!content) return;
          await transport.sendMessage(task.id, content, kind);
          input.value = '';
          showToast('已写入工单信箱');
          await callbacks.onRefresh();
        } catch (err) {
          showToast(`发送失败：${(err as Error).message}`);
        }
      })();
    };
  }
}
