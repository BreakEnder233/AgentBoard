import type { BoardTransport } from '../transport';
import type { BoardPayload, OrphanWorktreeInfo } from '../types';
import { esc, resolveDefaultAdapterName, showToast } from '../utils';
import { closeModal, openModal, registerModal } from '../utils/modalManager';

export interface MaintenanceModalController {
  open(boardState: BoardPayload): void;
  refresh(boardState: BoardPayload): void;
}

export function createMaintenanceModal(
  transport: BoardTransport,
  onChanged: () => Promise<void>,
  onOpenUserConfig?: () => void
): MaintenanceModalController {
  const modal = document.getElementById('maintModal')!;
  const modelAdapterSelect = document.getElementById('maintModelAdapter') as HTMLSelectElement;
  const refreshModelsBtn = document.getElementById('maintRefreshModelsBtn') as HTMLButtonElement | null;
  const openTierConfigBtn = document.getElementById('maintOpenTierConfigBtn') as HTMLButtonElement | null;
  const modelListEl = document.getElementById('maintModelList')!;
  const modelForm = document.getElementById('maintModelForm') as HTMLFormElement;
  const modelIdInput = document.getElementById('maintModelId') as HTMLInputElement;
  const modelNameInput = document.getElementById('maintModelName') as HTMLInputElement;
  const modelDescInput = document.getElementById('maintModelDesc') as HTMLInputElement;
  const wtListEl = document.getElementById('maintWorktreeList')!;
  const wtScanBtn = document.getElementById('scanWorktreesBtn')!;
  const wtCleanAllBtn = document.getElementById('cleanAllWorktreesBtn')!;
  const wtDeleteBranchCb = document.getElementById('cleanDeleteBranches') as HTMLInputElement;

  let currentBoard: BoardPayload | null = null;
  let lastOrphans: OrphanWorktreeInfo[] = [];

  const renderModels = () => {
    if (!currentBoard) return;
    const adapter = modelAdapterSelect.value || resolveDefaultAdapterName(currentBoard);
    const adapterMeta = currentBoard.adapters?.find(a => a.name === adapter);
    if (refreshModelsBtn) {
      const canRefresh = Boolean(adapterMeta?.capabilities?.supportsDynamicModelSync);
      refreshModelsBtn.classList.toggle('hidden', !canRefresh);
    }
    const models = currentBoard.modelsByAdapter?.[adapter] || [];
    modelListEl.innerHTML = models.length > 0
      ? models.map(m => `
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${esc(m.displayName)}</strong>
              <span class="tag mono">${esc(m.modelId)}</span>
              <span class="tag">${esc(m.source)}</span>
              ${m.description ? `<span class="task-id">${esc(m.description)}</span>` : ''}
            </div>
            ${m.isCustom ? `<button type="button" class="btn btn-danger btn-sm" data-del-model="${esc(m.modelId)}">删除</button>` : '<span class="task-id">内置/配置</span>'}
          </div>
        `).join('')
      : '<div class="task-id">暂无模型项</div>';

    modelListEl.querySelectorAll<HTMLButtonElement>('[data-del-model]').forEach(btn => {
      btn.onclick = () => {
        const modelId = btn.dataset.delModel!;
        void (async () => {
          try {
            await transport.deleteModel(adapter, modelId);
            showToast(`已移除自定义模型 ${modelId}`);
            await onChanged();
          } catch (err) {
            showToast(`删除失败：${(err as Error).message}`);
          }
        })();
      };
    });
  };

  const renderOrphans = () => {
    if (lastOrphans.length === 0) {
      wtListEl.innerHTML = '<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';
      return;
    }

    wtListEl.innerHTML = lastOrphans.map((o, idx) => `
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${esc(o.worktreePath)}</div>
          <div class="task-id">${esc(o.branchName || '(无分支)')} · ${esc(o.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${idx}">清理</button>
      </div>
    `).join('');

    wtListEl.querySelectorAll<HTMLButtonElement>('[data-clean-idx]').forEach(btn => {
      btn.onclick = () => {
        const target = lastOrphans[Number(btn.dataset.cleanIdx)];
        if (!target) return;
        void (async () => {
          try {
            const res = await transport.cleanupOrphanWorktrees([target.worktreePath], wtDeleteBranchCb.checked);
            showToast(`已清理 ${res.cleaned} 个工作树`);
            await scanWorktrees();
          } catch (err) {
            showToast(`清理失败：${(err as Error).message}`);
          }
        })();
      };
    });
  };

  const scanWorktrees = async () => {
    wtListEl.innerHTML = '<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';
    try {
      const orphans = await transport.listOrphanWorktrees();
      lastOrphans = Array.isArray(orphans) ? orphans : [];
      renderOrphans();
    } catch (err) {
      wtListEl.innerHTML = `<div style="color:var(--err);padding:6px;">扫描失败：${esc((err as Error).message)}</div>`;
    }
  };

  registerModal({
    id: 'maintModal',
    onClose: () => closeModal('maintModal')
  });
  document.getElementById('closeMaintModalBtn')!.onclick = () => closeModal('maintModal');
  modelAdapterSelect.onchange = renderModels;
  if (refreshModelsBtn) {
    refreshModelsBtn.onclick = () => {
      const adapter = modelAdapterSelect.value || resolveDefaultAdapterName(currentBoard);
      if (!adapter) return;
      refreshModelsBtn.disabled = true;
      refreshModelsBtn.textContent = '刷新中...';
      void (async () => {
        try {
          const res = await transport.refreshAdapterModels(adapter);
          showToast(`已刷新 ${adapter} 模型列表（${(res.models || []).length} 个）`);
          await onChanged();
        } catch (err) {
          showToast(`刷新模型失败：${(err as Error).message}`);
        } finally {
          refreshModelsBtn.disabled = false;
          refreshModelsBtn.textContent = '刷新模型';
        }
      })();
    };
  }
  if (openTierConfigBtn && onOpenUserConfig) {
    openTierConfigBtn.onclick = () => {
      closeModal('maintModal');
      onOpenUserConfig();
    };
  }
  wtScanBtn.onclick = () => { void scanWorktrees(); };
  wtCleanAllBtn.onclick = () => {
    void (async () => {
      try {
        const res = await transport.cleanupOrphanWorktrees([], wtDeleteBranchCb.checked);
        showToast(`共清理 ${res.cleaned} 个残留工作树`);
        await scanWorktrees();
      } catch (err) {
        showToast(`批量清理失败：${(err as Error).message}`);
      }
    })();
  };

  modelForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    void (async () => {
      try {
        const adapter = modelAdapterSelect.value || resolveDefaultAdapterName(currentBoard);
        await transport.saveModel(adapter, modelIdInput.value.trim(), modelNameInput.value.trim(), modelDescInput.value.trim());
        modelForm.reset();
        showToast('模型选项已保存');
        await onChanged();
      } catch (err) {
        showToast(`保存失败：${(err as Error).message}`);
      }
    })();
  });

  return {
    open(boardState: BoardPayload) {
      currentBoard = boardState;
      const defaultAdapter = resolveDefaultAdapterName(boardState);
      modelAdapterSelect.innerHTML = (boardState.adapters || [])
        .map(a => `<option value="${esc(a.name)}" ${a.name === defaultAdapter ? 'selected' : ''}>${esc(a.displayName || a.name)}</option>`)
        .join('');
      renderModels();
      openModal('maintModal');
      void scanWorktrees();
    },
    refresh(boardState: BoardPayload) {
      currentBoard = boardState;
      if (!modal.classList.contains('hidden')) {
        renderModels();
      }
    }
  };
}
