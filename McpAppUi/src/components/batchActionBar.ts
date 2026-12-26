import { hasActiveRepo, type ActiveView } from '../app/refreshController';
import type { BoardTransport } from '../transport';
import type { BoardPayload, TaskItem } from '../types';
import { confirmAction, showToast } from '../utils';
import { svgIcon } from '../utils/icons';

export interface BatchActionBarDeps {
  batchActionBarEl: HTMLElement;
  transport: BoardTransport;
  getBoardState: () => BoardPayload | null;
  getActiveView: () => ActiveView;
  selectedTaskIds: Set<number>;
  clearLastSelectedTaskId: () => void;
  getSelectedTaskId: () => number | null;
  onCloseDetailDrawer: () => void;
  onOpenBatchEdit: (boardState: BoardPayload, tasks: TaskItem[]) => void;
  onRenderMainView: () => void;
  onRefreshAll: (silent?: boolean, forceRender?: boolean) => Promise<void>;
}

export function renderBatchActionBar(deps: BatchActionBarDeps): void {
  const { batchActionBarEl, transport, selectedTaskIds } = deps;
  const boardState = deps.getBoardState();

  if (!boardState || !hasActiveRepo(boardState) || deps.getActiveView() !== 'board') {
    batchActionBarEl.classList.add('hidden');
    batchActionBarEl.innerHTML = '';
    return;
  }

  const visibleTasks = boardState.snapshot.tasks || [];
  const visibleMap = new Map<number, TaskItem>(visibleTasks.map(t => [t.id, t]));
  for (const id of [...selectedTaskIds]) {
    if (!visibleMap.has(id)) {
      selectedTaskIds.delete(id);
    }
  }

  if (selectedTaskIds.size === 0) {
    batchActionBarEl.classList.add('hidden');
    batchActionBarEl.innerHTML = '';
    return;
  }

  const selectedTasks = [...selectedTaskIds]
    .map(id => visibleMap.get(id))
    .filter((t): t is TaskItem => Boolean(t));

  const editableTasks = selectedTasks.filter(t => t.status !== 'Done' && t.status !== 'Cancelled');
  const draftTasks = selectedTasks.filter(t => !t.isArchived && t.status === 'Draft');
  const retryableTasks = selectedTasks.filter(t => !t.isArchived && (t.status === 'Failed' || t.status === 'Cancelled'));
  const unarchivedTasks = selectedTasks.filter(t => !t.isArchived);
  const archivedTasks = selectedTasks.filter(t => Boolean(t.isArchived));
  const cancellableTasks = selectedTasks.filter(t => !t.isArchived && t.status !== 'Done' && t.status !== 'Cancelled');
  const visibleNotStarted = visibleTasks.filter(t => !t.isArchived && ['Draft', 'Blocked', 'Queued'].includes(t.status));

  batchActionBarEl.classList.remove('hidden');
  batchActionBarEl.innerHTML = `
    <div class="batch-bar-left">
      <span class="batch-count-pill">已选 <strong>${selectedTasks.length}</strong> 条工单</span>
      ${visibleNotStarted.length > 0 ? `<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${visibleNotStarted.length})</button>` : ''}
      <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${visibleTasks.length})</button>
      <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
    </div>
    <div class="batch-bar-actions">
      <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${editableTasks.length === 0 ? 'disabled title="所选工单均为终态，无法编辑"' : 'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${svgIcon('edit', 12)}<span>批量编辑${editableTasks.length > 0 ? ` (${editableTasks.length})` : ''}</span></button>
      ${draftTasks.length > 0 ? `<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${svgIcon('play', 12)}<span>发布 (${draftTasks.length})</span></button>` : ''}
      ${retryableTasks.length > 0 ? `<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${svgIcon('rotate-ccw', 12)}<span>重激活 (${retryableTasks.length})</span></button>` : ''}
      ${unarchivedTasks.length > 0 ? `<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${svgIcon('archive', 12)}<span>归档 (${unarchivedTasks.length})</span></button>` : ''}
      ${archivedTasks.length > 0 ? `<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${svgIcon('archive-restore', 12)}<span>恢复 (${archivedTasks.length})</span></button>` : ''}
      ${cancellableTasks.length > 0 ? `<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${svgIcon('x', 12)}<span>撤销 (${cancellableTasks.length})</span></button>` : ''}
    </div>
  `;

  const selNotStartedBtn = batchActionBarEl.querySelector<HTMLButtonElement>('#batchSelectNotStartedBtn');
  if (selNotStartedBtn) {
    selNotStartedBtn.onclick = () => {
      selectedTaskIds.clear();
      for (const t of visibleNotStarted) selectedTaskIds.add(t.id);
      deps.onRenderMainView();
    };
  }

  batchActionBarEl.querySelector<HTMLButtonElement>('#batchSelectAllVisibleBtn')!.onclick = () => {
    for (const t of visibleTasks) selectedTaskIds.add(t.id);
    deps.onRenderMainView();
  };

  batchActionBarEl.querySelector<HTMLButtonElement>('#batchClearSelectionBtn')!.onclick = () => {
    selectedTaskIds.clear();
    deps.clearLastSelectedTaskId();
    deps.onRenderMainView();
  };

  const editBtn = batchActionBarEl.querySelector<HTMLButtonElement>('#batchOpenEditBtn');
  if (editBtn) {
    editBtn.onclick = () => {
      const latestBoard = deps.getBoardState();
      if (latestBoard && selectedTasks.length > 0) {
        deps.onOpenBatchEdit(latestBoard, selectedTasks);
      }
    };
  }

  const publishBtn = batchActionBarEl.querySelector<HTMLButtonElement>('#batchPublishBtn');
  if (publishBtn) {
    publishBtn.onclick = () => {
      void (async () => {
        try {
          const res = await transport.batchUpdateTasks({
            taskIds: draftTasks.map(t => t.id),
            publishDrafts: true
          });
          showToast(res.message || `已批量发布 ${res.updatedCount} 条草稿工单`);
          selectedTaskIds.clear();
          await deps.onRefreshAll(false, true);
        } catch (err) {
          showToast(`批量发布失败：${(err as Error).message}`);
        }
      })();
    };
  }

  const runBatchTaskLoop = async (
    tasks: TaskItem[],
    actionLabel: string,
    op: (task: TaskItem) => Promise<unknown>
  ): Promise<{ okCount: number; failures: string[] }> => {
    let okCount = 0;
    const failures: string[] = [];
    for (const t of tasks) {
      try {
        await op(t);
        okCount++;
      } catch (err) {
        const reason = err instanceof Error ? err.message : String(err);
        console.warn(`[AgentBoard] 批量${actionLabel}工单 #${t.id} 失败:`, err);
        failures.push(`#${t.id}: ${reason}`);
      }
    }
    return { okCount, failures };
  };

  const formatBatchFailureToast = (actionLabel: string, okCount: number, failures: string[]): string => {
    if (failures.length === 0) {
      return `已批量${actionLabel} ${okCount} 条工单`;
    }
    const preview = failures.slice(0, 3).join('；');
    const extra = failures.length > 3 ? ` 等 ${failures.length} 项` : '';
    return `已${actionLabel} ${okCount} 条工单，${failures.length} 条失败（${preview}${extra}）`;
  };

  const retryBtn = batchActionBarEl.querySelector<HTMLButtonElement>('#batchRetryBtn');
  if (retryBtn) {
    retryBtn.onclick = () => {
      void (async () => {
        const { okCount, failures } = await runBatchTaskLoop(
          retryableTasks,
          '重新激活',
          (t) => transport.retryTask(t.id)
        );
        showToast(formatBatchFailureToast('重新激活', okCount, failures));
        selectedTaskIds.clear();
        await deps.onRefreshAll(false, true);
      })();
    };
  }

  const archiveBtn = batchActionBarEl.querySelector<HTMLButtonElement>('#batchArchiveBtn');
  if (archiveBtn) {
    archiveBtn.onclick = () => {
      void (async () => {
        const ok = await confirmAction(
          `确定批量归档已选的 ${unarchivedTasks.length} 条工单吗？`,
          '批量归档工单',
          '确认归档'
        );
        if (!ok) return;
        try {
          const ids = unarchivedTasks.map(t => t.id);
          const res = await transport.archiveTasksBatch(ids, true);
          const selectedTaskId = deps.getSelectedTaskId();
          if (selectedTaskId !== null && ids.includes(selectedTaskId)) deps.onCloseDetailDrawer();
          showToast(res.message || `已批量归档 ${ids.length} 条工单`);
          selectedTaskIds.clear();
          await deps.onRefreshAll(false, true);
        } catch (err) {
          showToast(`批量归档失败：${(err as Error).message}`);
        }
      })();
    };
  }

  const unarchiveBtn = batchActionBarEl.querySelector<HTMLButtonElement>('#batchUnarchiveBtn');
  if (unarchiveBtn) {
    unarchiveBtn.onclick = () => {
      void (async () => {
        try {
          const ids = archivedTasks.map(t => t.id);
          const res = await transport.archiveTasksBatch(ids, false);
          showToast(res.message || `已批量恢复 ${ids.length} 条工单`);
          selectedTaskIds.clear();
          await deps.onRefreshAll(false, true);
        } catch (err) {
          showToast(`批量恢复失败：${(err as Error).message}`);
        }
      })();
    };
  }

  const cancelBtn = batchActionBarEl.querySelector<HTMLButtonElement>('#batchCancelBtn');
  if (cancelBtn) {
    cancelBtn.onclick = () => {
      void (async () => {
        const ok = await confirmAction(
          `确定批量撤销已选的 ${cancellableTasks.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,
          '批量撤销工单',
          '确认撤销',
          true
        );
        if (!ok) return;
        const { okCount, failures } = await runBatchTaskLoop(
          cancellableTasks,
          '撤销',
          (t) => transport.cancelTask(t.id, 'KeepDependentsBlocked', false)
        );
        showToast(formatBatchFailureToast('撤销', okCount, failures));
        selectedTaskIds.clear();
        await deps.onRefreshAll(false, true);
      })();
    };
  }
}
