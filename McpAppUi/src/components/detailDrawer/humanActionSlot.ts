import type { BoardTransport } from '../../transport';
import type { TaskDetailPayload } from '../../types';
import { copyTextWithToast, esc, showToast } from '../../utils';
import { renderMarkdownHtml } from '../../utils/markdown';
import {
  detailDrawerState,
  type DetailDrawerCallbacks,
  type DetailDrawerContext
} from './state';

export function renderHumanActionDetailSlot(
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
    detailDrawerState.lastRenderedHumanSlotKey = '';
    return;
  }

  // 在重渲染前抢先保留用户正在输入的草稿
  const prevSummaryEl = host.querySelector<HTMLTextAreaElement>('#humanCompleteSummary');
  if (prevSummaryEl) detailDrawerState.manualCompleteSummaryDraftByTask.set(task.id, prevSummaryEl.value);
  const prevCommitEl = host.querySelector<HTMLInputElement>('#humanCompleteCommit');
  if (prevCommitEl) detailDrawerState.manualCommitHashDraftByTask.set(task.id, prevCommitEl.value);
  const prevAssistInstrEl = host.querySelector<HTMLTextAreaElement>('#humanAssistInstruction');
  if (prevAssistInstrEl) detailDrawerState.manualAssistInstructionDraftByTask.set(task.id, prevAssistInstrEl.value);
  const prevAssistAdapterEl = host.querySelector<HTMLSelectElement>('#humanAssistAdapter');
  if (prevAssistAdapterEl) detailDrawerState.manualAssistAdapterByTask.set(task.id, prevAssistAdapterEl.value);

  const prerequisites = Array.isArray(payload.detail.prerequisites) ? payload.detail.prerequisites : [];
  const unmetDeps = prerequisites.filter(p => p.status !== 'Done' && p.status !== 'Cancelled');
  const isTerminal = task.status === 'Done' || task.status === 'Cancelled';
  const isReady = task.status === 'Waiting' && task.waitKind === 'HumanAction';
  const canConfirmComplete = !isTerminal && (isReady || task.status === 'Failed');
  const assistExpanded = detailDrawerState.manualAssistExpandedByTask.has(task.id);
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

  if (renderSig === detailDrawerState.lastRenderedHumanSlotKey && host.children.length > 0) {
    return;
  }
  detailDrawerState.lastRenderedHumanSlotKey = renderSig;

  const renderedDescHtml = task.description?.trim()
    ? renderMarkdownHtml(task.description)
    : '<p class="text-muted">（未填写操作说明，可点击上方「编辑工单」补充面向人类的 Markdown 指引）</p>';

  const summaryDraft = detailDrawerState.manualCompleteSummaryDraftByTask.get(task.id) ?? '';
  const commitDraft = detailDrawerState.manualCommitHashDraftByTask.get(task.id) ?? '';
  const assistInstrDraft = detailDrawerState.manualAssistInstructionDraftByTask.get(task.id) ?? '';
  const assistAdapterDraft = detailDrawerState.manualAssistAdapterByTask.get(task.id) ?? '';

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
    summaryEl.oninput = () => detailDrawerState.manualCompleteSummaryDraftByTask.set(task.id, summaryEl.value);
  }
  const commitEl = host.querySelector<HTMLInputElement>('#humanCompleteCommit');
  if (commitEl) {
    commitEl.oninput = () => detailDrawerState.manualCommitHashDraftByTask.set(task.id, commitEl.value);
  }
  const assistInstrEl = host.querySelector<HTMLTextAreaElement>('#humanAssistInstruction');
  if (assistInstrEl) {
    assistInstrEl.oninput = () => detailDrawerState.manualAssistInstructionDraftByTask.set(task.id, assistInstrEl.value);
  }
  const assistAdapterEl = host.querySelector<HTMLSelectElement>('#humanAssistAdapter');
  if (assistAdapterEl) {
    assistAdapterEl.onchange = () => detailDrawerState.manualAssistAdapterByTask.set(task.id, assistAdapterEl.value);
  }

  const copyAssistBtn = host.querySelector<HTMLButtonElement>('#humanCopyAssistSessionBtn');
  if (copyAssistBtn && sessionOpenHint) {
    copyAssistBtn.onclick = () => copyTextWithToast(sessionOpenHint, '已复制协助会话标识');
  }

  const toggleAssistBtn = host.querySelector<HTMLButtonElement>('#humanAssistToggleBtn');
  if (toggleAssistBtn) {
    toggleAssistBtn.onclick = () => {
      if (detailDrawerState.manualAssistExpandedByTask.has(task.id)) {
        detailDrawerState.manualAssistExpandedByTask.delete(task.id);
      } else {
        detailDrawerState.manualAssistExpandedByTask.add(task.id);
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
          detailDrawerState.manualCompleteSummaryDraftByTask.delete(task.id);
          detailDrawerState.manualCommitHashDraftByTask.delete(task.id);
          detailDrawerState.manualAssistExpandedByTask.delete(task.id);
          detailDrawerState.lastRenderedHumanSlotKey = '';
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
          detailDrawerState.manualAssistInstructionDraftByTask.delete(task.id);
          detailDrawerState.lastRenderedHumanSlotKey = '';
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
