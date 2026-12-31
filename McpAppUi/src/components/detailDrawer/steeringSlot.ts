import type { BoardTransport } from '../../transport';
import type { TaskItem, TaskSteeringNote } from '../../types';
import { esc, formatTime, showToast } from '../../utils';
import { handleStaleRevisionConflict } from '../../utils/conflictGuard';
import { detailDrawerState, isDetailFoldOpen, setDetailFoldOpen, type DetailDrawerCallbacks } from './state';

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

export function bindSteeringFormEvent(
  taskId: number,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks
): void {
  const steerForm = document.getElementById('steerTaskForm') as HTMLFormElement | null;
  if (!steerForm) return;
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
        const expectedRevision = detailDrawerState.currentTaskRevisionById.get(taskId);
        const res = await transport.steerTask(taskId, {
          content,
          live,
          deliveryMode: live ? 'LiveIfSupported' : 'NextStepBoundary',
          author: 'human',
          expectedRevision
        });
        if (input) input.value = '';
        detailDrawerState.steeringCache.delete(taskId);
        detailDrawerState.steeringLastFetchAt.delete(taskId);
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

export function renderSteeringSlot(task: TaskItem, transport: BoardTransport): void {
  const section = document.getElementById('detailSteeringSection');
  const heading = document.getElementById('detailSteeringHeading');
  const metaEl = document.getElementById('detailSteeringMeta');
  const capHintEl = document.getElementById('detailSteeringCapHint');
  const listEl = document.getElementById('detailSteeringList');
  const formEl = document.getElementById('steerTaskForm') as HTMLFormElement | null;
  if (!section || !heading || !metaEl || !capHintEl || !listEl) return;

  const isTerminal = task.status === 'Done' || task.status === 'Cancelled' || Boolean(task.isArchived);
  const cached = detailDrawerState.steeringCache.get(task.id);
  const now = Date.now();
  const lastFetched = detailDrawerState.steeringLastFetchAt.get(task.id) ?? 0;

  if (!detailDrawerState.steeringFetchInFlight.has(task.id) && (!cached || now - lastFetched >= 5000)) {
    detailDrawerState.steeringFetchInFlight.add(task.id);
    detailDrawerState.steeringLastFetchAt.set(task.id, now);
    void transport.listSteeringNotes(task.id).then(res => {
      detailDrawerState.steeringCache.set(task.id, res);
      if (detailDrawerState.mountedTaskId === task.id) {
        renderSteeringSlot(task, transport);
      }
    }).catch(() => {
      // 忽略暂态刷新失败，保留缓存。
    }).finally(() => {
      detailDrawerState.steeringFetchInFlight.delete(task.id);
    });
  }

  const notes = cached?.notes ?? [];
  const pendingCount = cached?.pendingCount ?? notes.filter(n => !n.consumedAtUtc).length;

  // 终态且无历史补充指令时隐藏；其余默认折叠（有待消费指令时自动展开，用户手动切换后保留状态）。
  if (isTerminal && notes.length === 0) {
    section.classList.add('hidden');
    return;
  }
  section.classList.remove('hidden');

  if (section instanceof HTMLDetailsElement) {
    const shouldOpen = isDetailFoldOpen(task.id, 'steering', pendingCount > 0);
    if (section.open !== shouldOpen) {
      section.open = shouldOpen;
    }
    if (!section.dataset.foldBound) {
      section.dataset.foldBound = '1';
      section.addEventListener('toggle', () => {
        if (detailDrawerState.mountedTaskId !== null) {
          setDetailFoldOpen(detailDrawerState.mountedTaskId, 'steering', section.open);
        }
      });
    }
  }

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
