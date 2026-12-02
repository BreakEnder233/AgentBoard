import type { BoardTransport } from '../transport';
import type { TaskItem } from '../types';
import { STATUS_LABELS, esc, formatTime, shortHash, showToast } from '../utils';

export interface ArchiveDrawerController {
  open: () => void;
  close: () => void;
  isOpen: () => boolean;
  refreshIfOpen: () => void;
}

const PAGE_SIZE = 40;

export function createArchiveDrawer(
  transport: BoardTransport,
  callbacks: {
    onSelectTask: (taskId: number) => void;
    onBoardChanged: () => Promise<void>;
  }
): ArchiveDrawerController {
  const drawerEl = document.getElementById('archiveDrawer')!;
  const titleEl = document.getElementById('archiveDrawerTitle')!;
  const searchEl = document.getElementById('archiveSearchInput') as HTMLInputElement;
  const summaryEl = document.getElementById('archiveSummaryText')!;
  const listEl = document.getElementById('archiveListContainer')!;
  const prevBtn = document.getElementById('archivePrevBtn') as HTMLButtonElement;
  const nextBtn = document.getElementById('archiveNextBtn') as HTMLButtonElement;
  const pageInfoEl = document.getElementById('archivePageInfo')!;

  let currentOffset = 0;
  let totalCount = 0;
  let searchText = '';
  let searchTimer: number | undefined;
  let loading = false;

  const isOpen = () => !drawerEl.classList.contains('hidden');

  async function loadPage(): Promise<void> {
    if (loading) return;
    loading = true;
    listEl.innerHTML = '<div class="empty-col">正在按需加载已归档工单...</div>';
    try {
      const page = await transport.listArchivedTasks({
        search: searchText.trim() || undefined,
        limit: PAGE_SIZE,
        offset: currentOffset
      });
      totalCount = page.totalCount;
      titleEl.textContent = `已归档历史工单（共 ${totalCount} 条）`;
      renderRows(page.tasks);
    } catch (err) {
      listEl.innerHTML = `<div class="banner banner-err">加载归档箱失败：${esc((err as Error).message)}</div>`;
    } finally {
      loading = false;
    }
  }

  function renderRows(tasks: TaskItem[]): void {
    const startIdx = totalCount === 0 ? 0 : currentOffset + 1;
    const endIdx = Math.min(totalCount, currentOffset + tasks.length);
    summaryEl.textContent = totalCount > 0
      ? `按归档时间倒序显示第 ${startIdx}–${endIdx} 条，共 ${totalCount} 条（主看板已默认隐藏这些历史工单）`
      : (searchText.trim() ? '没有匹配搜索条件的已归档工单。' : '目前还没有已归档工单。');

    const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
    const curPage = Math.floor(currentOffset / PAGE_SIZE) + 1;
    pageInfoEl.textContent = `第 ${curPage} / ${totalPages} 页`;
    prevBtn.disabled = currentOffset <= 0;
    nextBtn.disabled = currentOffset + PAGE_SIZE >= totalCount;

    if (tasks.length === 0) {
      listEl.innerHTML = '<div class="empty-col">暂无已归档工单</div>';
      return;
    }

    listEl.innerHTML = tasks.map(t => `
      <div class="archive-row" data-archive-open="${t.id}">
        <div class="archive-row-main">
          <div class="archive-row-top">
            <span class="task-key task-key-sm">#${t.id}</span>
            <span class="status-badge st-${esc(t.status)}">${esc(STATUS_LABELS[t.status] || t.status)}</span>
            <span class="archive-row-title" title="${esc(t.title)}">${esc(t.title)}</span>
          </div>
          <div class="card-meta">
            <span class="text-muted">归档于 ${esc(formatTime(t.archivedAtUtc || t.updatedAtUtc))}</span>
            ${t.mergedCommitHash ? `<span class="tag tag-hash">${esc(shortHash(t.mergedCommitHash))}</span>` : ''}
            ${t.deliveredBranchHash && !t.mergedCommitHash ? `<span class="tag tag-branch">分支@${esc(shortHash(t.deliveredBranchHash))}</span>` : ''}
          </div>
        </div>
        <button type="button" class="btn btn-sm" data-unarchive-id="${t.id}" title="取消归档并恢复回看板">📤 恢复</button>
      </div>
    `).join('');

    listEl.querySelectorAll<HTMLElement>('[data-archive-open]').forEach(row => {
      row.onclick = () => callbacks.onSelectTask(Number(row.dataset.archiveOpen));
    });

    listEl.querySelectorAll<HTMLButtonElement>('[data-unarchive-id]').forEach(btn => {
      btn.onclick = (ev) => {
        ev.stopPropagation();
        const id = Number(btn.dataset.unarchiveId);
        void (async () => {
          try {
            const res = await transport.archiveTask(id, false, false);
            showToast(res.message || `工单 #${id} 已取消归档`);
            await loadPage();
            await callbacks.onBoardChanged();
          } catch (err) {
            showToast(`取消归档失败：${(err as Error).message}`);
          }
        })();
      };
    });
  }

  document.getElementById('closeArchiveDrawerBtn')!.onclick = () => drawerEl.classList.add('hidden');
  document.getElementById('archiveRefreshBtn')!.onclick = () => { void loadPage(); };
  drawerEl.addEventListener('click', (ev) => {
    if (ev.target === drawerEl) drawerEl.classList.add('hidden');
  });

  prevBtn.onclick = () => {
    if (currentOffset <= 0) return;
    currentOffset = Math.max(0, currentOffset - PAGE_SIZE);
    void loadPage();
  };
  nextBtn.onclick = () => {
    if (currentOffset + PAGE_SIZE >= totalCount) return;
    currentOffset += PAGE_SIZE;
    void loadPage();
  };

  searchEl.oninput = () => {
    searchText = searchEl.value;
    currentOffset = 0;
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => { void loadPage(); }, 260);
  };

  return {
    open: () => {
      currentOffset = 0;
      drawerEl.classList.remove('hidden');
      void loadPage();
    },
    close: () => {
      drawerEl.classList.add('hidden');
    },
    isOpen,
    refreshIfOpen: () => {
      if (isOpen()) void loadPage();
    }
  };
}
