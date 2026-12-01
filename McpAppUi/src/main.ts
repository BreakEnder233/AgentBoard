import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps';

interface TaskItem {
  id: number;
  title: string;
  description: string;
  priority: number;
  executionMode: string;
  dispatchMode?: string;
  status: string;
  adapterName: string;
  model: string;
  verifyPreset: string;
  sessionId?: string | null;
  sessionTitle?: string | null;
  branchName?: string | null;
  worktreePath?: string | null;
  planSummary?: string | null;
  planDocPath?: string | null;
  completionSummary?: string | null;
  mergedCommitHash?: string | null;
  baselineCommitHash?: string | null;
  autoCompleteOnIdlePush?: boolean;
  lastError?: string | null;
  dependencyIds: number[];
}

interface BoardPayload {
  snapshot: {
    repositoryName: string;
    repositoryRoot: string;
    baseBranch: string;
    maxConcurrency: number;
    activeSlotCount: number;
    tasks: TaskItem[];
  };
  adapters: Array<{ name: string; isAvailable: boolean; statusSummary: string }>;
  connectedWaiterTaskIds?: number[];
  config: {
    defaultAdapter: string;
    defaultModel: string;
    verifyPresets: string[];
  };
}

interface TaskDetailPayload {
  detail: {
    task: TaskItem;
    prerequisites: Array<{ taskId: number; title: string; status: string; mergedCommitHash?: string | null }>;
    dependents: TaskItem[];
    events: Array<{ kind: string; message: string; detail?: string | null; createdAtUtc: string }>;
  };
  sessionOpenHint: string;
  liveSessionState?: string | null;
  waiterConnected?: boolean;
}

const COLUMNS = [
  { key: 'draft_blocked', title: '草稿 / 阻塞', statuses: ['Draft', 'Blocked'] },
  { key: 'queued', title: '排队就绪', statuses: ['Queued'] },
  { key: 'active', title: '规划 / 开发中', statuses: ['Planning', 'Running'] },
  { key: 'plan_ready', title: '待批方案', statuses: ['PlanReady'] },
  { key: 'merge', title: '合并队列', statuses: ['MergeQueued'] },
  { key: 'done', title: '已完成', statuses: ['Done'] },
  { key: 'closed', title: '需介入 / 撤销', statuses: ['Failed', 'Cancelled'] }
];

const STATUS_LABELS: Record<string, string> = {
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

const app = new App({ name: 'AgentBoard', version: '0.1.0' }, {});
let boardState: BoardPayload | null = null;
let selectedTaskId: number | null = null;
let activeMobileTab = 'all';
let pollInFlight = false;

function esc(value: unknown): string {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function showToast(msg: string): void {
  const el = document.getElementById('toast')!;
  el.textContent = msg;
  el.classList.remove('hidden');
  window.clearTimeout((el as unknown as { _t?: number })._t);
  (el as unknown as { _t?: number })._t = window.setTimeout(() => el.classList.add('hidden'), 3000);
}

function extractStructured<T>(result: { structuredContent?: unknown; content?: Array<{ type: string; text?: string }>; isError?: boolean }): T {
  if (result.isError) {
    const errText = result.content?.map(c => c.text ?? '').join('\n') || '工具调用失败';
    throw new Error(errText);
  }
  if (result.structuredContent) {
    return result.structuredContent as T;
  }
  const text = result.content?.[0]?.text ?? '{}';
  return JSON.parse(text) as T;
}

async function callTool<T>(name: string, args: Record<string, unknown> = {}): Promise<T> {
  const result = await app.callServerTool({ name, arguments: args });
  return extractStructured<T>(result as { structuredContent?: unknown; content?: Array<{ type: string; text?: string }>; isError?: boolean });
}

function renderAll(): void {
  if (!boardState) return;
  const { snapshot, adapters } = boardState;

  document.getElementById('repoBadge')!.textContent = `${snapshot.repositoryName} (${snapshot.baseBranch})`;
  document.getElementById('slotBadge')!.textContent = `运行槽 ${snapshot.activeSlotCount}/${snapshot.maxConcurrency}`;
  document.getElementById('adapterBadges')!.innerHTML = adapters
    .map(a => `<span class="pill ${a.isAvailable ? 'pill-ok' : 'pill-warn'}" title="${esc(a.statusSummary)}">${esc(a.name)}: ${a.isAvailable ? '就绪' : '未连'}</span>`)
    .join('');

  const tabsEl = document.getElementById('filterTabs')!;
  tabsEl.innerHTML = [
    `<button class="tab-btn ${activeMobileTab === 'all' ? 'active' : ''}" data-tab="all">全部 (${snapshot.tasks.length})</button>`,
    ...COLUMNS.map(c => {
      const count = snapshot.tasks.filter(t => c.statuses.includes(t.status)).length;
      return `<button class="tab-btn ${activeMobileTab === c.key ? 'active' : ''}" data-tab="${c.key}">${esc(c.title)} (${count})</button>`;
    })
  ].join('');

  tabsEl.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach(btn => {
    btn.onclick = () => {
      activeMobileTab = btn.dataset.tab || 'all';
      renderAll();
    };
  });

  const gridEl = document.getElementById('boardColumns')!;
  gridEl.innerHTML = COLUMNS.map(col => {
    const items = snapshot.tasks.filter(t => col.statuses.includes(t.status));
    const hiddenCls = activeMobileTab !== 'all' && activeMobileTab !== col.key ? 'mobile-hidden' : '';
    const cards = items.map(renderCard).join('') || '<div class="task-id" style="padding:6px;">暂无工单</div>';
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

  gridEl.querySelectorAll<HTMLElement>('.card').forEach(el => {
    el.onclick = () => { void openDetail(Number(el.dataset.taskId), false); };
  });
}

function renderCard(t: TaskItem): string {
  const tags: string[] = [`<span class="tag tag-prio">P${t.priority}</span>`];
  if (t.executionMode === 'PlanOnly') tags.push('<span class="tag tag-plan">仅Plan</span>');
  if (t.executionMode === 'ExternalSession') {
    tags.push('<span class="tag tag-plan">外绑会话</span>');
    if (t.autoCompleteOnIdlePush && t.status === 'Running') tags.push('<span class="tag">监听推送</span>');
  }
  if (t.dispatchMode === 'WakeBoundSession' && ['Draft', 'Blocked', 'Queued'].includes(t.status)) {
    const connected = (boardState?.connectedWaiterTaskIds || []).includes(t.id);
    tags.push(`<span class="tag ${connected ? 'tag-hash' : 'tag-err'}">唤醒原会话(${connected ? '在线' : '离线'})</span>`);
  }
  if (t.dependencyIds?.length) tags.push(`<span class="tag">前置 ${t.dependencyIds.map(id => `#${id}`).join(',')}</span>`);
  if (t.mergedCommitHash) tags.push(`<span class="tag tag-hash">${esc(t.mergedCommitHash.slice(0, 10))}</span>`);
  if (t.status === 'Failed') tags.push('<span class="tag tag-err">需处理</span>');

  return `
    <article class="card ${t.status === 'PlanReady' ? 'card-plan-ready' : ''}" data-task-id="${t.id}">
      <div class="card-top">
        <span class="task-id">#${t.id} · ${esc(t.adapterName)}</span>
        <span class="status-badge st-${esc(t.status)}">${esc(STATUS_LABELS[t.status] || t.status)}</span>
      </div>
      <div class="card-title">${esc(t.title)}</div>
      <div class="card-meta">${tags.join('')}</div>
    </article>
  `;
}

function renderErrorState(title: string, detail: string): void {
  if (boardState) {
    showToast(`${title}：${detail}`);
    return;
  }

  const gridEl = document.getElementById('boardColumns');
  if (!gridEl) return;
  gridEl.innerHTML = `
    <div style="grid-column:1/-1;padding:28px 18px;text-align:center;color:var(--text-muted);">
      <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${esc(title)}</div>
      <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${esc(detail)}</div>
      <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
    </div>
  `;
  const btn = document.getElementById('retryBootBtn');
  if (btn) {
    btn.onclick = () => { void refreshBoard(false); };
  }
}

async function refreshBoard(silent = false): Promise<void> {
  if (pollInFlight) return;
  pollInFlight = true;
  try {
    boardState = await callTool<BoardPayload>('board_get_snapshot', {});
    renderAll();
    if (selectedTaskId !== null) {
      await openDetail(selectedTaskId, true);
    }
  } catch (err) {
    const msg = (err as Error).message || String(err);
    if (!boardState) {
      renderErrorState('暂时无法读取 AgentBoard 数据（将自动重试）', msg);
    } else if (!silent) {
      showToast(`刷新失败：${msg}`);
    }
  } finally {
    pollInFlight = false;
  }
}

async function openDetail(taskId: number, silent: boolean): Promise<void> {
  try {
    selectedTaskId = taskId;
    const { detail, sessionOpenHint, liveSessionState, waiterConnected } = await callTool<TaskDetailPayload>('board_get_task', { taskId });
    const t = detail.task;

    document.getElementById('detailId')!.textContent = `#${t.id}`;
    const st = document.getElementById('detailStatus')!;
    st.textContent = STATUS_LABELS[t.status] || t.status;
    st.className = `status-badge st-${t.status}`;
    document.getElementById('detailTitle')!.textContent = t.title;

    const actions: string[] = [];
    if (t.status === 'Draft') actions.push('<button class="btn btn-primary btn-sm" id="actPublish">发布工单</button>');
    if (t.dispatchMode === 'WakeBoundSession' && ['Draft', 'Blocked', 'Queued', 'Failed'].includes(t.status)) {
      actions.push('<button class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>');
    }
    if (t.status === 'PlanReady') actions.push('<button class="btn btn-success btn-sm" id="actApprove">批准方案并开干</button>');
    if (t.executionMode !== 'ExternalSession' && (t.status === 'Running' || t.status === 'Failed')) actions.push('<button class="btn btn-sm" id="actMerge">手动送入合并队列</button>');
    if (['Running', 'Planning', 'PlanReady', 'MergeQueued', 'Failed'].includes(t.status)) actions.push('<button class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');
    if (t.status === 'Failed' || t.status === 'Cancelled') actions.push('<button class="btn btn-primary btn-sm" id="actRetry">重新激活</button>');

    const canCancel = t.status !== 'Done' && t.status !== 'Cancelled';
    const cancelHtml = canCancel ? `
      <div class="section">
        <h3>撤销任务</h3>
        <div class="action-bar">
          <select id="cancelPolicy" style="background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:5px;padding:4px 6px;font-size:11px;">
            <option value="KeepDependentsBlocked">下游保持阻塞</option>
            <option value="DetachDependents">解除下游依赖</option>
            <option value="CancelDependents">连带取消下游</option>
          </select>
          <label style="font-size:11px;display:flex;align-items:center;gap:4px;">
            <input type="checkbox" id="cancelCleanWt" /> 清理 Worktree
          </label>
          <button class="btn btn-danger btn-sm" id="actCancel">确认撤销</button>
        </div>
      </div>
    ` : '';

    const prereqHtml = detail.prerequisites.length
      ? detail.prerequisites.map(p => `<div><span class="status-badge st-${esc(p.status)}">${esc(STATUS_LABELS[p.status] || p.status)}</span> <strong>#${p.taskId}</strong> ${esc(p.title)} ${p.mergedCommitHash ? `<span class="tag tag-hash">${esc(p.mergedCommitHash.slice(0, 10))}</span>` : ''}</div>`).join('')
      : '<span class="task-id">无前置任务</span>';

    const eventsHtml = detail.events.slice().reverse().map(ev => `
      <div class="event-item">
        <div class="event-time">${new Date(ev.createdAtUtc).toLocaleString('zh-CN', { hour12: false })} · ${esc(ev.kind)}</div>
        <div>${esc(ev.message)}</div>
        ${ev.detail ? `<pre class="event-detail">${esc(ev.detail)}</pre>` : ''}
      </div>
    `).join('');

    document.getElementById('detailBody')!.innerHTML = `
      ${actions.length ? `<div class="action-bar">${actions.join('')}</div>` : ''}
      <div class="section">
        <h3>需求描述</h3>
        <div style="white-space:pre-wrap;line-height:1.45;">${esc(t.description || '（无详细描述）')}</div>
      </div>
      <div class="section">
        <h3>执行信息</h3>
        <div class="kv">
          <div class="kv-k">模式 / 优先级</div><div>${t.executionMode === 'PlanOnly' ? '仅制定方案' : t.executionMode === 'ExternalSession' ? `绑定现有会话${t.autoCompleteOnIdlePush ? '（监听推送）' : ''}` : '自动开发并合入'} · P${t.priority}</div>
          <div class="kv-k">派发方式</div><div>${t.dispatchMode === 'WakeBoundSession' ? `唤醒已绑定原会话（${waiterConnected ? '在线' : '离线'}）` : '新开会话'}</div>
          <div class="kv-k">环境 / 模型</div><div>${esc(t.adapterName)} / ${esc(t.model)}</div>
          <div class="kv-k">关联会话</div><div class="mono">${esc(t.sessionTitle || '-')}${liveSessionState ? ` [${esc(liveSessionState)}]` : ''}<br/>${esc(sessionOpenHint || '-')}</div>
          ${t.baselineCommitHash ? `<div class="kv-k">绑定基线</div><div class="mono">${esc(t.baselineCommitHash)}</div>` : ''}
          <div class="kv-k">分支 / Worktree</div><div class="mono">${esc(t.branchName || '-')}<br/>${esc(t.worktreePath || '-')}</div>
          <div class="kv-k">合入提交</div><div class="mono">${esc(t.mergedCommitHash || '-')}</div>
          ${t.planSummary ? `<div class="kv-k">方案摘要</div><div style="white-space:pre-wrap;">${esc(t.planSummary)}${t.planDocPath ? `\n${esc(t.planDocPath)}` : ''}</div>` : ''}
          ${t.completionSummary ? `<div class="kv-k">交付摘要</div><div style="white-space:pre-wrap;">${esc(t.completionSummary)}</div>` : ''}
          ${t.lastError ? `<div class="kv-k">最近异常</div><div style="color:var(--err);white-space:pre-wrap;">${esc(t.lastError)}</div>` : ''}
        </div>
      </div>
      <div class="section">
        <h3>前置依赖</h3>
        <div>${prereqHtml}</div>
      </div>
      ${cancelHtml}
      <div class="section">
        <h3>事件记录</h3>
        <div>${eventsHtml}</div>
      </div>
    `;

    bindDetailButtons(t.id);
    document.getElementById('detailDrawer')!.classList.remove('hidden');
  } catch (err) {
    if (!silent) showToast(`读取详情失败：${(err as Error).message}`);
  }
}

function bindDetailButtons(taskId: number): void {
  const wire = (id: string, fn: () => Promise<void>) => {
    const btn = document.getElementById(id);
    if (btn) btn.onclick = () => { void fn().catch(e => showToast((e as Error).message)); };
  };

  wire('actPublish', async () => {
    await callTool('board_publish_task', { taskId });
    showToast(`工单 #${taskId} 已发布`);
    await refreshBoard();
  });

  wire('actSwitchNew', async () => {
    await callTool('board_switch_to_new_session', { taskId });
    showToast(`工单 #${taskId} 已改由新会话启动`);
    await refreshBoard();
  });

  wire('actApprove', async () => {
    await callTool('board_approve_plan', { taskId, launchNewSession: true });
    showToast(`工单 #${taskId} 已批准并开工`);
    await refreshBoard();
  });

  wire('actMerge', async () => {
    await callTool('board_submit_for_merge', { taskId, summary: '从侧边栏看板手动送入合并队列' });
    showToast(`工单 #${taskId} 已进入合并队列`);
    await refreshBoard();
  });

  wire('actComplete', async () => {
    await callTool('board_complete_task', { taskId, summary: '人工确认该会话已完成合并推送' });
    showToast(`工单 #${taskId} 已标记完成，下游工单已自动解锁`);
    await refreshBoard();
  });

  wire('actRetry', async () => {
    await callTool('board_retry_task', { taskId });
    showToast(`工单 #${taskId} 已重新激活`);
    await refreshBoard();
  });

  wire('actCancel', async () => {
    const cascadePolicy = (document.getElementById('cancelPolicy') as HTMLSelectElement).value;
    const cleanupWorktree = (document.getElementById('cancelCleanWt') as HTMLInputElement).checked;
    await callTool('board_cancel_task', { taskId, cascadePolicy, cleanupWorktree });
    showToast(`工单 #${taskId} 已撤销`);
    await refreshBoard();
  });
}

function openCreateModal(): void {
  if (!boardState) return;
  const { adapters, config, snapshot } = boardState;

  document.getElementById('inAdapter')!.innerHTML = adapters
    .map(a => `<option value="${esc(a.name)}" ${a.name === config.defaultAdapter ? 'selected' : ''}>${esc(a.name)} (${a.isAvailable ? '就绪' : '未连'})</option>`)
    .join('');

  const presets = [...new Set(['default', ...(config.verifyPresets || []), 'skip'])];
  document.getElementById('inPreset')!.innerHTML = presets
    .map(p => `<option value="${esc(p)}">${p === 'default' ? '默认验证' : p === 'skip' ? '跳过验证' : esc(p)}</option>`)
    .join('');

  (document.getElementById('inModel') as HTMLInputElement).value = config.defaultModel || 'pro';

  const candidates = snapshot.tasks.filter(t => t.status !== 'Cancelled');
  document.getElementById('depPicker')!.innerHTML = candidates.length
    ? candidates.map(t => `<label style="display:flex;align-items:center;gap:6px;font-size:12px;"><input type="checkbox" value="${t.id}" /> #${t.id} [${esc(STATUS_LABELS[t.status] || t.status)}] ${esc(t.title)}</label>`).join('')
    : '<span class="task-id">暂无可选前置</span>';

  document.getElementById('createModal')!.classList.remove('hidden');
}

document.getElementById('refreshBtn')!.onclick = () => { void refreshBoard(false); };
document.getElementById('attachBtn')!.onclick = () => document.getElementById('attachModal')!.classList.remove('hidden');
document.getElementById('closeAttachBtn')!.onclick = () => document.getElementById('attachModal')!.classList.add('hidden');
document.getElementById('cancelAttachBtn')!.onclick = () => document.getElementById('attachModal')!.classList.add('hidden');
document.getElementById('createBtn')!.onclick = openCreateModal;

document.getElementById('attachForm')!.addEventListener('submit', (ev) => {
  ev.preventDefault();
  void (async () => {
    try {
      const created = await callTool<{ id: number }>('board_attach_session', {
        sessionId: (document.getElementById('inAttachSessionId') as HTMLInputElement).value.trim(),
        title: (document.getElementById('inAttachTitle') as HTMLInputElement).value.trim() || undefined,
        description: (document.getElementById('inAttachDesc') as HTMLTextAreaElement).value.trim(),
        autoCompleteOnIdlePush: (document.getElementById('inAttachAutoComplete') as HTMLInputElement).checked
      });
      (document.getElementById('attachForm') as HTMLFormElement).reset();
      (document.getElementById('inAttachAutoComplete') as HTMLInputElement).checked = true;
      document.getElementById('attachModal')!.classList.add('hidden');
      showToast(`已绑定现有会话为工单 #${created.id}`);
      await refreshBoard();
    } catch (err) {
      showToast(`绑定失败：${(err as Error).message}`);
    }
  })();
});
document.getElementById('closeCreateBtn')!.onclick = () => document.getElementById('createModal')!.classList.add('hidden');
document.getElementById('cancelCreateBtn')!.onclick = () => document.getElementById('createModal')!.classList.add('hidden');
document.getElementById('closeDetailBtn')!.onclick = () => {
  selectedTaskId = null;
  document.getElementById('detailDrawer')!.classList.add('hidden');
};

document.getElementById('createForm')!.addEventListener('submit', (ev) => {
  ev.preventDefault();
  void (async () => {
    try {
      const dependencyIds = [...document.querySelectorAll<HTMLInputElement>('#depPicker input:checked')].map(el => Number(el.value));
      const created = await callTool<{ id: number }>('board_create_task', {
        title: (document.getElementById('inTitle') as HTMLInputElement).value.trim(),
        description: (document.getElementById('inDesc') as HTMLTextAreaElement).value.trim(),
        priority: Number((document.getElementById('inPriority') as HTMLInputElement).value),
        executionMode: (document.getElementById('inMode') as HTMLSelectElement).value,
        adapterName: (document.getElementById('inAdapter') as HTMLSelectElement).value,
        model: (document.getElementById('inModel') as HTMLInputElement).value.trim(),
        verifyPreset: (document.getElementById('inPreset') as HTMLSelectElement).value,
        dependencyIds,
        publishImmediately: (document.getElementById('inPublish') as HTMLInputElement).checked
      });
      (document.getElementById('createForm') as HTMLFormElement).reset();
      (document.getElementById('inPriority') as HTMLInputElement).value = '50';
      (document.getElementById('inPublish') as HTMLInputElement).checked = true;
      document.getElementById('createModal')!.classList.add('hidden');
      showToast(`已创建工单 #${created.id}`);
      await refreshBoard();
    } catch (err) {
      showToast(`创建失败：${(err as Error).message}`);
    }
  })();
});

// 全局异常兜底，避免任何未捕获脚本错误导致白屏。
window.addEventListener('error', (ev) => {
  renderErrorState('看板脚本运行异常', ev.message || '未知脚本错误');
});
window.addEventListener('unhandledrejection', (ev) => {
  const reason = ev.reason instanceof Error ? ev.reason.message : String(ev.reason ?? '未知异步错误');
  renderErrorState('看板异步请求异常', reason);
});

// 必须在 app.connect() 之前注册回调。
app.ontoolinput = () => {
  const sub = document.getElementById('bootSubText');
  if (sub && !boardState) {
    sub.textContent = '已收到工具调用，正在同步看板工单数据...';
  }
};

app.ontoolresult = (result) => {
  try {
    boardState = extractStructured<BoardPayload>(result as { structuredContent?: unknown; content?: Array<{ type: string; text?: string }>; isError?: boolean });
    renderAll();
  } catch (err) {
    if (!boardState) {
      renderErrorState('解析初始看板数据失败，正在重试', (err as Error).message);
    }
    void refreshBoard(true);
  }
};

app.onhostcontextchanged = (ctx) => {
  if (ctx.theme) applyDocumentTheme(ctx.theme);
  if (ctx.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
};

async function init(): Promise<void> {
  let connected = false;
  for (let attempt = 1; attempt <= 5 && !connected; attempt++) {
    try {
      await app.connect();
      connected = true;
    } catch (err) {
      const msg = (err as Error).message || String(err);
      renderErrorState(`连接宿主桥接失败（第 ${attempt} 次重试中）`, msg);
      await new Promise(resolve => window.setTimeout(resolve, 1500));
    }
  }

  if (!connected) {
    renderErrorState('未能连接到 Antigravity 插件宿主', '请关闭并重新打开 AgentBoard 面板，或在扩展管理页刷新 MCP 服务。');
    return;
  }

  const ctx = app.getHostContext();
  if (ctx?.theme) applyDocumentTheme(ctx.theme);
  if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
  if (!boardState) {
    await refreshBoard(false);
  }
  window.setInterval(() => { void refreshBoard(true); }, 4000);
}

void init();
