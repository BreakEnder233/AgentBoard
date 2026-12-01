const COLUMNS = [
  { key: 'draft_blocked', title: '草稿 / 等待前置', statuses: ['Draft', 'Blocked'] },
  { key: 'queued', title: '排队就绪', statuses: ['Queued'] },
  { key: 'active', title: '规划 / 开发中', statuses: ['Planning', 'Running'] },
  { key: 'plan_ready', title: '方案待审批', statuses: ['PlanReady'] },
  { key: 'merge', title: '串行合并队列', statuses: ['MergeQueued'] },
  { key: 'done', title: '已完成', statuses: ['Done'] },
  { key: 'closed', title: '需介入 / 已撤销', statuses: ['Failed', 'Cancelled'] }
];

const STATUS_LABELS = {
  Draft: '草稿',
  Blocked: '等待前置',
  Queued: '排队就绪',
  Planning: '规划中',
  PlanReady: '待批方案',
  Running: '开发中',
  MergeQueued: '等待合入',
  Done: '已完成',
  Failed: '需介入',
  Cancelled: '已撤销'
};

let boardState = null;
let selectedTaskId = null;

async function apiJson(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const text = await response.text();
  const data = text ? JSON.parse(text) : {};
  if (!response.ok) {
    throw new Error(data.error || `请求失败（HTTP ${response.status}）`);
  }
  return data;
}

function showToast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.remove('hidden');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add('hidden'), 3200);
}

function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function shortHash(hash) {
  return hash ? hash.slice(0, 10) : '';
}

function formatTime(iso) {
  if (!iso) return '-';
  return new Date(iso).toLocaleString('zh-CN', { hour12: false });
}

async function loadBoard() {
  try {
    boardState = await apiJson('/api/board');
    renderHeader();
    renderColumns();
    if (selectedTaskId !== null) {
      await openTaskDetail(selectedTaskId, true);
    }
  } catch (err) {
    showToast(`刷新失败：${err.message}`);
  }
}

function renderHeader() {
  const { snapshot, adapters } = boardState;
  document.getElementById('repoBadge').textContent = `${snapshot.repositoryName} (${snapshot.baseBranch})`;
  document.getElementById('slotBadge').textContent = `运行槽 ${snapshot.activeSlotCount} / ${snapshot.maxConcurrency}`;

  const badgesEl = document.getElementById('adapterBadges');
  badgesEl.innerHTML = adapters.map(a => `
    <span class="pill ${a.isAvailable ? 'pill-ok' : 'pill-warn'}" title="${escapeHtml(a.statusSummary)}">
      ${escapeHtml(a.name)}: ${a.isAvailable ? '已就绪' : '未就绪'}
    </span>
  `).join('');
}

function renderColumns() {
  const tasks = boardState.snapshot.tasks;
  const container = document.getElementById('boardColumns');
  container.innerHTML = COLUMNS.map(col => {
    const colTasks = tasks.filter(t => col.statuses.includes(t.status));
    const cardsHtml = colTasks.map(renderCard).join('');
    return `
      <section class="column">
        <div class="column-header">
          <span>${escapeHtml(col.title)}</span>
          <span class="column-count">${colTasks.length}</span>
        </div>
        <div class="column-list">${cardsHtml || '<div class="task-id" style="padding:8px;">暂无工单</div>'}</div>
      </section>
    `;
  }).join('');

  container.querySelectorAll('.card').forEach(cardEl => {
    cardEl.addEventListener('click', () => {
      const id = Number(cardEl.dataset.taskId);
      openTaskDetail(id, false);
    });
  });
}

function renderCard(task) {
  const tags = [];
  tags.push(`<span class="tag tag-prio">P${task.priority}</span>`);
  if (task.executionMode === 'PlanOnly') {
    tags.push('<span class="tag tag-plan">仅Plan</span>');
  } else if (task.executionMode === 'ExternalSession') {
    tags.push('<span class="tag tag-plan">外绑会话</span>');
    if (task.autoCompleteOnIdlePush && task.status === 'Running') {
      tags.push('<span class="tag">监听推送</span>');
    }
  }
  if (task.dispatchMode === 'WakeBoundSession' && ['Draft', 'Blocked', 'Queued'].includes(task.status)) {
    const connected = (boardState.connectedWaiterTaskIds || []).includes(task.id);
    tags.push(`<span class="tag ${connected ? 'tag-hash' : 'tag-err'}">唤醒原会话(${connected ? '在线' : '离线'})</span>`);
  }
  if (task.dependencyIds && task.dependencyIds.length > 0) {
    tags.push(`<span class="tag">前置: ${task.dependencyIds.map(id => `#${id}`).join(', ')}</span>`);
  }
  if (task.mergedCommitHash) {
    tags.push(`<span class="tag tag-hash">${escapeHtml(shortHash(task.mergedCommitHash))}</span>`);
  }
  if (task.lastError && task.status === 'Failed') {
    tags.push('<span class="tag tag-err">需处理</span>');
  }

  return `
    <article class="card ${task.status === 'PlanReady' ? 'card-plan-ready' : ''}" data-task-id="${task.id}">
      <div class="card-top">
        <span class="task-id">#${task.id} · ${escapeHtml(task.adapterName)}</span>
        <span class="status-badge st-${task.status}">${escapeHtml(STATUS_LABELS[task.status] || task.status)}</span>
      </div>
      <div class="card-title">${escapeHtml(task.title)}</div>
      <div class="card-meta">${tags.join('')}</div>
    </article>
  `;
}

async function openTaskDetail(taskId, silent) {
  try {
    selectedTaskId = taskId;
    const { detail, sessionOpenHint, liveSessionState, waiterConnected } = await apiJson(`/api/tasks/${taskId}`);
    const task = detail.task;

    document.getElementById('detailId').textContent = `#${task.id}`;
    const statusEl = document.getElementById('detailStatusBadge');
    statusEl.textContent = STATUS_LABELS[task.status] || task.status;
    statusEl.className = `status-badge st-${task.status}`;
    document.getElementById('detailTitle').textContent = task.title;

    const actions = [];
    if (task.status === 'Draft') {
      actions.push(`<button class="btn btn-primary btn-sm" id="actPublish">发布工单</button>`);
    }
    if (task.dispatchMode === 'WakeBoundSession' && ['Draft', 'Blocked', 'Queued', 'Failed'].includes(task.status)) {
      actions.push(`<button class="btn btn-secondary btn-sm" id="actSwitchNewSession">改由新会话启动</button>`);
    }
    if (task.status === 'PlanReady') {
      actions.push(`<button class="btn btn-success btn-sm" id="actApprovePlan">批准方案并自动开干</button>`);
    }
    if (task.executionMode !== 'ExternalSession' && (task.status === 'Running' || task.status === 'Failed')) {
      actions.push(`<button class="btn btn-secondary btn-sm" id="actSubmitMerge">手动送入合并队列</button>`);
    }
    if (['Running', 'Planning', 'PlanReady', 'MergeQueued', 'Failed'].includes(task.status)) {
      actions.push(`<button class="btn btn-success btn-sm" id="actCompleteNow">标记已完成</button>`);
    }
    if (task.status === 'Failed' || task.status === 'Cancelled') {
      actions.push(`<button class="btn btn-primary btn-sm" id="actRetry">重新激活</button>`);
    }

    const canCancel = task.status !== 'Done' && task.status !== 'Cancelled';
    const cancelBlock = canCancel ? `
      <div class="section">
        <h3>撤销任务</h3>
        <div class="action-bar">
          <select id="cancelCascadePolicy" style="background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:6px;padding:5px 8px;font-size:12px;">
            <option value="KeepDependentsBlocked">下游任务保持阻塞</option>
            <option value="DetachDependents">解除下游对本任务的依赖</option>
            <option value="CancelDependents">连带取消所有下游任务</option>
          </select>
          <label class="checkbox-field" style="font-size:12px;">
            <input type="checkbox" id="cancelCleanupWt" />
            <span>清理 Worktree</span>
          </label>
          <button class="btn btn-danger btn-sm" id="actCancel">确认撤销</button>
        </div>
      </div>
    ` : '';

    const prereqHtml = detail.prerequisites.length > 0
      ? detail.prerequisites.map(p => `
          <div style="margin-bottom:4px;">
            <span class="status-badge st-${p.status}">${escapeHtml(STATUS_LABELS[p.status] || p.status)}</span>
            <strong>#${p.taskId}</strong> ${escapeHtml(p.title)}
            ${p.mergedCommitHash ? `<span class="tag tag-hash">${escapeHtml(shortHash(p.mergedCommitHash))}</span>` : ''}
          </div>
        `).join('')
      : '<span class="task-id">无前置任务</span>';

    const depHtml = detail.dependents.length > 0
      ? detail.dependents.map(d => `<span class="tag">#${d.id} ${escapeHtml(d.title)}</span>`).join(' ')
      : '<span class="task-id">无下游任务</span>';

    const eventsHtml = detail.events.slice().reverse().map(ev => `
      <div class="event-item">
        <div class="event-time">${formatTime(ev.createdAtUtc)} · ${escapeHtml(ev.kind)}</div>
        <div>${escapeHtml(ev.message)}</div>
        ${ev.detail ? `<pre class="event-detail">${escapeHtml(ev.detail)}</pre>` : ''}
      </div>
    `).join('');

    document.getElementById('detailContent').innerHTML = `
      ${actions.length > 0 ? `<div class="action-bar">${actions.join('')}</div>` : ''}
      <div class="section">
        <h3>需求描述</h3>
        <div style="white-space:pre-wrap;font-size:13px;line-height:1.5;">${escapeHtml(task.description || '（无详细描述）')}</div>
      </div>
      <div class="section">
        <h3>执行与 Git 信息</h3>
        <div class="kv-grid">
          <div class="kv-label">执行模式</div><div>${task.executionMode === 'PlanOnly' ? '仅制定方案（PlanOnly）' : task.executionMode === 'ExternalSession' ? `绑定现有会话${task.autoCompleteOnIdlePush ? '（自动监听主分支推送）' : '（手动点击完成）'}` : '自动开发并合入'}</div>
          <div class="kv-label">会话派发方式</div><div>${task.dispatchMode === 'WakeBoundSession' ? `唤醒已绑定原会话（等待连接：${waiterConnected ? '在线' : '离线'}）` : '由调度器新开会话'}</div>
          <div class="kv-label">优先级</div><div>${task.priority}</div>
          <div class="kv-label">运行环境 / 模型</div><div>${escapeHtml(task.adapterName)} / ${escapeHtml(task.model)}</div>
          <div class="kv-label">关联会话</div>
          <div class="mono">
            ${task.sessionTitle ? `${escapeHtml(task.sessionTitle)}<br/>` : ''}
            ${liveSessionState ? `<span class="tag">实时状态：${escapeHtml(liveSessionState)}</span><br/>` : ''}
            ${sessionOpenHint ? `<span>${escapeHtml(sessionOpenHint)}</span> <button class="btn btn-secondary btn-sm" id="copySessionBtn">复制</button>` : '-'}
          </div>
          ${task.baselineCommitHash ? `<div class="kv-label">绑定基线提交</div><div class="mono">${escapeHtml(task.baselineCommitHash)}</div>` : ''}
          <div class="kv-label">分支 / Worktree</div>
          <div class="mono">${escapeHtml(task.branchName || '-')}<br/>${escapeHtml(task.worktreePath || '-')}</div>
          <div class="kv-label">合入提交 Hash</div>
          <div class="mono">
            ${task.mergedCommitHash ? `${escapeHtml(task.mergedCommitHash)} <button class="btn btn-secondary btn-sm" id="copyHashBtn">复制</button>` : '-'}
          </div>
          ${task.planSummary ? `<div class="kv-label">方案摘要</div><div style="white-space:pre-wrap;">${escapeHtml(task.planSummary)}${task.planDocPath ? `\n文件：${escapeHtml(task.planDocPath)}` : ''}</div>` : ''}
          ${task.completionSummary ? `<div class="kv-label">交付摘要</div><div style="white-space:pre-wrap;">${escapeHtml(task.completionSummary)}</div>` : ''}
          ${task.lastError ? `<div class="kv-label">最近异常</div><div style="color:#ff9aa3;white-space:pre-wrap;">${escapeHtml(task.lastError)}</div>` : ''}
        </div>
      </div>
      <div class="section">
        <h3>前置依赖</h3>
        <div>${prereqHtml}</div>
        <h3 style="margin-top:12px;">下游依赖</h3>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${depHtml}</div>
      </div>
      ${cancelBlock}
      <div class="section">
        <h3>事件记录（最近 ${detail.events.length} 条）</h3>
        <div class="event-list">${eventsHtml}</div>
      </div>
    `;

    bindDetailActions(task, sessionOpenHint);
    document.getElementById('detailDrawer').classList.remove('hidden');
  } catch (err) {
    if (!silent) showToast(`加载详情失败：${err.message}`);
  }
}

function bindDetailActions(task, sessionOpenHint) {
  const copySessionBtn = document.getElementById('copySessionBtn');
  if (copySessionBtn) {
    copySessionBtn.onclick = () => {
      navigator.clipboard.writeText(sessionOpenHint);
      showToast('已复制会话标识');
    };
  }

  const copyHashBtn = document.getElementById('copyHashBtn');
  if (copyHashBtn && task.mergedCommitHash) {
    copyHashBtn.onclick = () => {
      navigator.clipboard.writeText(task.mergedCommitHash);
      showToast('已复制提交 Hash');
    };
  }

  const actPublish = document.getElementById('actPublish');
  if (actPublish) {
    actPublish.onclick = async () => {
      await apiJson(`/api/tasks/${task.id}/publish`, { method: 'POST' });
      showToast(`工单 #${task.id} 已发布`);
      await loadBoard();
    };
  }

  const actSwitchNewSession = document.getElementById('actSwitchNewSession');
  if (actSwitchNewSession) {
    actSwitchNewSession.onclick = async () => {
      await apiJson(`/api/tasks/${task.id}/switch-new-session`, { method: 'POST' });
      showToast(`工单 #${task.id} 已改由新会话启动`);
      await loadBoard();
    };
  }

  const actApprovePlan = document.getElementById('actApprovePlan');
  if (actApprovePlan) {
    actApprovePlan.onclick = async () => {
      await apiJson(`/api/tasks/${task.id}/approve-plan`, {
        method: 'POST',
        body: JSON.stringify({ launchNewSession: true })
      });
      showToast(`工单 #${task.id} 已批准并启动开发`);
      await loadBoard();
    };
  }

  const actSubmitMerge = document.getElementById('actSubmitMerge');
  if (actSubmitMerge) {
    actSubmitMerge.onclick = async () => {
      await apiJson(`/api/tasks/${task.id}/submit-merge`, {
        method: 'POST',
        body: JSON.stringify({ completionSummary: '人工手动送入合并队列' })
      });
      showToast(`工单 #${task.id} 已进入合并队列`);
      await loadBoard();
    };
  }

  const actCompleteNow = document.getElementById('actCompleteNow');
  if (actCompleteNow) {
    actCompleteNow.onclick = async () => {
      await apiJson(`/api/tasks/${task.id}/complete`, {
        method: 'POST',
        body: JSON.stringify({ completionSummary: '人工确认该会话已完成合并推送' })
      });
      showToast(`工单 #${task.id} 已标记为已完成，下游工单已自动解锁`);
      await loadBoard();
    };
  }

  const actRetry = document.getElementById('actRetry');
  if (actRetry) {
    actRetry.onclick = async () => {
      await apiJson(`/api/tasks/${task.id}/retry`, { method: 'POST' });
      showToast(`工单 #${task.id} 已重新激活`);
      await loadBoard();
    };
  }

  const actCancel = document.getElementById('actCancel');
  if (actCancel) {
    actCancel.onclick = async () => {
      const cascadePolicy = document.getElementById('cancelCascadePolicy').value;
      const cleanupWorktree = document.getElementById('cancelCleanupWt').checked;
      await apiJson(`/api/tasks/${task.id}/cancel`, {
        method: 'POST',
        body: JSON.stringify({ cascadePolicy, cleanupWorktree })
      });
      showToast(`工单 #${task.id} 已撤销`);
      await loadBoard();
    };
  }
}

function openCreateModal() {
  if (!boardState) return;
  const { adapters, config, snapshot } = boardState;

  const adapterSelect = document.getElementById('inputAdapter');
  adapterSelect.innerHTML = adapters.map(a =>
    `<option value="${escapeHtml(a.name)}" ${a.name === config.defaultAdapter ? 'selected' : ''}>${escapeHtml(a.name)} (${a.isAvailable ? '就绪' : '未连'})</option>`
  ).join('');

  const presetSelect = document.getElementById('inputVerifyPreset');
  const presets = ['default', ...(config.verifyPresets || []), 'skip'];
  presetSelect.innerHTML = [...new Set(presets)].map(p =>
    `<option value="${escapeHtml(p)}">${p === 'default' ? '默认完整验证' : p === 'skip' ? '跳过验证' : escapeHtml(p)}</option>`
  ).join('');

  document.getElementById('inputModel').value = config.defaultModel || 'pro';

  const depPicker = document.getElementById('dependencyPicker');
  const activeCandidates = snapshot.tasks.filter(t => t.status !== 'Cancelled');
  depPicker.innerHTML = activeCandidates.length > 0
    ? activeCandidates.map(t => `
        <label class="dep-option">
          <input type="checkbox" value="${t.id}" />
          <span>#${t.id} [${escapeHtml(STATUS_LABELS[t.status] || t.status)}] ${escapeHtml(t.title)}</span>
        </label>
      `).join('')
    : '<span class="task-id">暂无可选前置工单</span>';

  document.getElementById('createModal').classList.remove('hidden');
}

function closeCreateModal() {
  document.getElementById('createModal').classList.add('hidden');
}

function closeDetailDrawer() {
  selectedTaskId = null;
  document.getElementById('detailDrawer').classList.add('hidden');
}

document.getElementById('refreshBtn').addEventListener('click', loadBoard);
document.getElementById('createTaskBtn').addEventListener('click', openCreateModal);
document.getElementById('attachSessionBtn').addEventListener('click', () => {
  document.getElementById('attachModal').classList.remove('hidden');
});
document.getElementById('closeDrawerBtn').addEventListener('click', closeDetailDrawer);
document.getElementById('closeDrawerBackdrop').addEventListener('click', closeDetailDrawer);
document.querySelectorAll('[data-close-modal]').forEach(el => {
  el.addEventListener('click', () => {
    const targetId = el.getAttribute('data-close-modal');
    if (targetId) document.getElementById(targetId).classList.add('hidden');
  });
});

document.getElementById('attachSessionForm').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const payload = {
    sessionId: document.getElementById('attachSessionId').value.trim(),
    title: document.getElementById('attachTitle').value.trim() || null,
    description: document.getElementById('attachDescription').value.trim(),
    autoCompleteOnIdlePush: document.getElementById('attachAutoComplete').checked
  };
  try {
    const created = await apiJson('/api/tasks/attach-session', { method: 'POST', body: JSON.stringify(payload) });
    document.getElementById('attachSessionForm').reset();
    document.getElementById('attachAutoComplete').checked = true;
    document.getElementById('attachModal').classList.add('hidden');
    showToast(`已绑定现有会话为工单 #${created.id}`);
    await loadBoard();
  } catch (err) {
    showToast(`绑定失败：${err.message}`);
  }
});

document.getElementById('createTaskForm').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const depIds = [...document.querySelectorAll('#dependencyPicker input:checked')].map(el => Number(el.value));
  const payload = {
    title: document.getElementById('inputTitle').value.trim(),
    description: document.getElementById('inputDescription').value.trim(),
    priority: Number(document.getElementById('inputPriority').value),
    executionMode: document.getElementById('inputMode').value,
    adapterName: document.getElementById('inputAdapter').value,
    model: document.getElementById('inputModel').value.trim(),
    verifyPreset: document.getElementById('inputVerifyPreset').value,
    dependencyIds: depIds,
    publishImmediately: document.getElementById('inputPublish').checked
  };

  try {
    const created = await apiJson('/api/tasks', { method: 'POST', body: JSON.stringify(payload) });
    document.getElementById('createTaskForm').reset();
    document.getElementById('inputPriority').value = 50;
    document.getElementById('inputPublish').checked = true;
    closeCreateModal();
    showToast(`已创建工单 #${created.id}`);
    await loadBoard();
  } catch (err) {
    showToast(`创建失败：${err.message}`);
  }
});

function connectSse() {
  const source = new EventSource('/api/events');
  source.addEventListener('board_changed', () => loadBoard());
  source.onerror = () => {
    source.close();
    setTimeout(connectSse, 3000);
  };
}

loadBoard();
connectSse();
