import type { BoardTransport } from '../../transport';
import type { TaskDetailPayload } from '../../types';
import { esc, formatTime, showToast } from '../../utils';
import { handleStaleRevisionConflict, handleWorkspaceDivergedConflict } from '../../utils/conflictGuard';
import { detailDrawerState, type DetailDrawerCallbacks } from './state';

export function renderCheckpointsSlot(
  payload: TaskDetailPayload,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks
): void {
  const host = document.getElementById('detailSlotCheckpoints');
  if (!host) return;
  const task = payload.detail.task;
  const isOpen = detailDrawerState.checkpointsOpenByTask.has(task.id);
  const cached = detailDrawerState.checkpointsCache.get(task.id);

  if (isOpen && !cached && !detailDrawerState.checkpointsFetchInFlight.has(task.id)) {
    detailDrawerState.checkpointsFetchInFlight.add(task.id);
    void transport.listCheckpoints(task.id)
      .then(res => {
        detailDrawerState.checkpointsCache.set(task.id, Array.isArray(res?.checkpoints) ? res.checkpoints : []);
        if (detailDrawerState.mountedTaskId === task.id) {
          renderCheckpointsSlot(payload, transport, callbacks);
        }
      })
      .catch(() => {
        detailDrawerState.checkpointsCache.set(task.id, []);
        if (detailDrawerState.mountedTaskId === task.id) {
          renderCheckpointsSlot(payload, transport, callbacks);
        }
      })
      .finally(() => {
        detailDrawerState.checkpointsFetchInFlight.delete(task.id);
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
    if (detailDrawerState.checkpointsOpenByTask.has(task.id)) {
      detailDrawerState.checkpointsOpenByTask.delete(task.id);
    } else {
      detailDrawerState.checkpointsOpenByTask.add(task.id);
    }
    renderCheckpointsSlot(payload, transport, callbacks);
  });

  host.querySelector<HTMLButtonElement>('#actRefreshCheckpoints')?.addEventListener('click', () => {
    detailDrawerState.checkpointsCache.delete(task.id);
    renderCheckpointsSlot(payload, transport, callbacks);
  });

  host.querySelector<HTMLButtonElement>('#actSaveCheckpoint')?.addEventListener('click', () => {
    const inputEl = document.getElementById('detailCheckpointLabelInput') as HTMLInputElement | null;
    const label = inputEl?.value.trim() || undefined;
    void (async () => {
      try {
        await transport.saveCheckpoint(task.id, label);
        detailDrawerState.checkpointsCache.delete(task.id);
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
          detailDrawerState.checkpointsCache.delete(task.id);
          showToast(`工单 #${task.id} 已回滚至检查点 ${checkpointId}`);
          await callbacks.onRefresh();
        } catch (err) {
          const handledDiverged = await handleWorkspaceDivergedConflict(err, {
            checkpointId,
            onForceRollback: async () => {
              await transport.rollbackCheckpoint(task.id, checkpointId, true);
              detailDrawerState.checkpointsCache.delete(task.id);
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
