import type { BoardTransport } from '../transport';
import type { FileSystemBrowseResult } from '../types';
import { esc, showToast } from '../utils';
import { svgIcon } from '../utils/icons';
import { closeModal, openModal, registerModal } from '../utils/modalManager';

export interface PathPickerOptions {
  title?: string;
  initialPath?: string;
  mode?: 'directory' | 'all';
  allowCreateFolder?: boolean;
}

interface ActivePickerSession {
  transport: BoardTransport;
  mode: 'directory' | 'all';
  allowCreateFolder: boolean;
  currentPath: string;
  selectedPath: string;
  includeHidden: boolean;
  filterText: string;
  lastResult: FileSystemBrowseResult | null;
  resolve: (value: string | null) => void;
}

let wired = false;
let session: ActivePickerSession | null = null;

function ensureElements() {
  return {
    modal: document.getElementById('pathPickerModal')!,
    titleEl: document.getElementById('pathPickerTitle')!,
    quickBarEl: document.getElementById('pathPickerQuickBar')!,
    breadcrumbsEl: document.getElementById('pathPickerBreadcrumbs')!,
    addressInput: document.getElementById('pathPickerAddressInput') as HTMLInputElement,
    goBtn: document.getElementById('pathPickerGoBtn') as HTMLButtonElement,
    upBtn: document.getElementById('pathPickerUpBtn') as HTMLButtonElement,
    rootsBtn: document.getElementById('pathPickerRootsBtn') as HTMLButtonElement,
    refreshBtn: document.getElementById('pathPickerRefreshBtn') as HTMLButtonElement,
    hiddenCb: document.getElementById('pathPickerHiddenCb') as HTMLInputElement,
    filterInput: document.getElementById('pathPickerFilterInput') as HTMLInputElement,
    newFolderToggleBtn: document.getElementById('pathPickerNewFolderToggleBtn') as HTMLButtonElement,
    newFolderWrap: document.getElementById('pathPickerNewFolderWrap')!,
    newFolderInput: document.getElementById('pathPickerNewFolderInput') as HTMLInputElement,
    newFolderCreateBtn: document.getElementById('pathPickerNewFolderCreateBtn') as HTMLButtonElement,
    newFolderCancelBtn: document.getElementById('pathPickerNewFolderCancelBtn') as HTMLButtonElement,
    listEl: document.getElementById('pathPickerList')!,
    noticeEl: document.getElementById('pathPickerNotice')!,
    selectedPreviewEl: document.getElementById('pathPickerSelectedPreview')!,
    confirmBtn: document.getElementById('pathPickerConfirmBtn') as HTMLButtonElement,
    cancelBtn: document.getElementById('pathPickerCancelBtn') as HTMLButtonElement,
    closeBtn: document.getElementById('closePathPickerBtn') as HTMLButtonElement
  };
}

function finishSession(result: string | null): void {
  if (!session) return;
  const resolve = session.resolve;
  session = null;
  closeModal('pathPickerModal');
  resolve(result);
}

async function loadPath(targetPath: string | undefined): Promise<void> {
  if (!session) return;
  const els = ensureElements();
  els.listEl.innerHTML = `<div class="empty-col" style="padding:24px;">正在读取目录...</div>`;
  els.noticeEl.classList.add('hidden');
  try {
    const res = await session.transport.browseFileSystem({
      path: targetPath,
      mode: session.mode,
      includeHidden: session.includeHidden
    });
    if (!session) return;
    session.lastResult = res;
    session.currentPath = res.currentPath || '';
    if (session.mode === 'directory') {
      session.selectedPath = res.currentPath || '';
    }
    if (res.requestedPathMissing) {
      els.noticeEl.textContent = res.currentPath
        ? `原路径不存在，已自动定位到最近上级目录：${res.currentPath}`
        : '原路径不存在，已切换至磁盘根目录列表。';
      els.noticeEl.classList.remove('hidden');
    }
    renderBrowserState();
  } catch (err) {
    els.listEl.innerHTML = `<div class="banner banner-err">读取目录失败：${esc((err as Error).message)}</div>`;
  }
}

function renderBrowserState(): void {
  if (!session || !session.lastResult) return;
  const els = ensureElements();
  const res = session.lastResult;

  els.addressInput.value = res.currentPath || '';
  els.upBtn.disabled = res.isRootList && !res.parentPath;
  els.newFolderToggleBtn.classList.toggle('hidden', !session.allowCreateFolder || !res.currentPath);
  if (!res.currentPath) {
    els.newFolderWrap.classList.add('hidden');
  }

  // 快捷入口栏
  els.quickBarEl.innerHTML = (res.quickAccess || [])
    .map(q => {
      const iconName = q.kind === 'home'
        ? 'home'
        : q.kind === 'drive'
          ? 'hard-drive'
          : q.kind === 'repo'
            ? 'git-branch'
            : 'folder';
      const active = res.currentPath && res.currentPath.toLowerCase() === q.fullPath.toLowerCase() ? 'is-active' : '';
      return `<button type="button" class="path-quick-chip ${active}" data-pp-jump="${esc(q.fullPath)}" title="${esc(q.fullPath)}">${svgIcon(iconName, 12)}<span>${esc(q.label)}</span></button>`;
    })
    .join('');

  els.quickBarEl.querySelectorAll<HTMLButtonElement>('[data-pp-jump]').forEach(btn => {
    btn.onclick = () => {
      void loadPath(btn.dataset.ppJump || '');
    };
  });

  // 面包屑
  const crumbsHtml = [
    `<button type="button" class="path-crumb-btn ${res.isRootList ? 'is-active' : ''}" data-pp-crumb="__roots__" title="磁盘与根目录">${svgIcon('hard-drive', 12)}<span>根目录</span></button>`,
    ...(res.breadcrumbs || []).map((c, idx, arr) => {
      const isLast = idx === arr.length - 1;
      return `<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${isLast ? 'is-active' : ''}" data-pp-crumb="${esc(c.fullPath)}" title="${esc(c.fullPath)}">${esc(c.label)}</button>`;
    })
  ].join('');
  els.breadcrumbsEl.innerHTML = crumbsHtml;
  els.breadcrumbsEl.querySelectorAll<HTMLButtonElement>('[data-pp-crumb]').forEach(btn => {
    btn.onclick = () => {
      const target = btn.dataset.ppCrumb || '';
      void loadPath(target === '__roots__' ? '__roots__' : target);
    };
  });

  // 列表过滤与渲染
  const query = session.filterText.trim().toLowerCase();
  const entries = (res.entries || []).filter(e => !query || e.name.toLowerCase().includes(query));

  if (entries.length === 0) {
    els.listEl.innerHTML = `<div class="empty-col" style="padding:20px;">${query ? '当前筛选无匹配目录或文件' : '该目录下没有子文件夹'}</div>`;
  } else {
    els.listEl.innerHTML = entries
      .map(entry => {
        const isSelected = Boolean(session?.selectedPath && session.selectedPath.toLowerCase() === entry.fullPath.toLowerCase());
        const iconName = entry.isDirectory
          ? (entry.isGitRepository ? 'git-branch' : 'folder')
          : 'file-text';
        const gitTag = entry.isGitRepository
          ? '<span class="tag tag-hash">Git 仓库</span>'
          : '';
        const sizeTag = !entry.isDirectory && typeof entry.sizeBytes === 'number'
          ? `<span class="text-faint mono">${entry.sizeBytes < 1024 ? `${entry.sizeBytes} B` : `${(entry.sizeBytes / 1024).toFixed(1)} KB`}</span>`
          : '';
        const pickBtn = entry.isDirectory || session?.mode === 'all'
          ? `<button type="button" class="btn btn-xs ${isSelected ? 'btn-primary' : ''}" data-pp-select="${esc(entry.fullPath)}">选中</button>`
          : '';
        const enterHint = entry.isDirectory
          ? `<span class="text-faint" style="font-size:10.5px;">进入</span>`
          : '';
        return `
          <div class="path-entry-row ${isSelected ? 'is-selected' : ''}" data-pp-row="${esc(entry.fullPath)}" data-pp-dir="${entry.isDirectory ? '1' : '0'}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${entry.isGitRepository ? 'is-git' : ''}">${svgIcon(iconName, 15)}</span>
              <span class="path-entry-name" title="${esc(entry.fullPath)}">${esc(entry.name)}</span>
              ${gitTag}
            </div>
            <div class="path-entry-actions">
              ${sizeTag}
              ${enterHint}
              ${pickBtn}
            </div>
          </div>
        `;
      })
      .join('');

    if (res.truncated) {
      els.listEl.insertAdjacentHTML('beforeend', '<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>');
    }

    els.listEl.querySelectorAll<HTMLElement>('[data-pp-row]').forEach(row => {
      const fullPath = row.dataset.ppRow || '';
      const isDir = row.dataset.ppDir === '1';
      row.onclick = () => {
        if (!session) return;
        if (isDir) {
          void loadPath(fullPath);
        } else {
          session.selectedPath = fullPath;
          renderSelectionFooter();
          renderBrowserState();
        }
      };
      row.ondblclick = () => {
        if (!session) return;
        if (!isDir || session.mode === 'directory') {
          finishSession(fullPath);
        }
      };
    });

    els.listEl.querySelectorAll<HTMLButtonElement>('[data-pp-select]').forEach(btn => {
      btn.onclick = (ev) => {
        ev.stopPropagation();
        if (!session) return;
        session.selectedPath = btn.dataset.ppSelect || '';
        renderSelectionFooter();
        // 高亮选中行
        els.listEl.querySelectorAll<HTMLElement>('[data-pp-row]').forEach(r => {
          const matched = (r.dataset.ppRow || '').toLowerCase() === session?.selectedPath.toLowerCase();
          r.classList.toggle('is-selected', matched);
        });
      };
    });
  }

  renderSelectionFooter();
}

function renderSelectionFooter(): void {
  if (!session) return;
  const els = ensureElements();
  const chosen = session.selectedPath || session.currentPath || '';
  els.selectedPreviewEl.textContent = chosen || '请进入或选择一个目录';
  els.confirmBtn.disabled = !chosen;
}

function wirePathPickerEvents(): void {
  if (wired) return;
  wired = true;
  const els = ensureElements();

  registerModal({
    id: 'pathPickerModal',
    onClose: () => {
      if (session) {
        const resolve = session.resolve;
        session = null;
        resolve(null);
      }
    }
  });

  els.closeBtn.onclick = () => finishSession(null);
  els.cancelBtn.onclick = () => finishSession(null);
  els.confirmBtn.onclick = () => {
    const chosen = session?.selectedPath || session?.currentPath || '';
    if (!chosen) return;
    finishSession(chosen);
  };

  els.goBtn.onclick = () => {
    void loadPath(els.addressInput.value.trim() || '__roots__');
  };
  els.addressInput.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      void loadPath(els.addressInput.value.trim() || '__roots__');
    }
  });
  els.upBtn.onclick = () => {
    if (!session?.lastResult) return;
    void loadPath(session.lastResult.parentPath || '__roots__');
  };
  els.rootsBtn.onclick = () => {
    void loadPath('__roots__');
  };
  els.refreshBtn.onclick = () => {
    if (!session) return;
    void loadPath(session.currentPath || '__roots__');
  };
  els.hiddenCb.onchange = () => {
    if (!session) return;
    session.includeHidden = els.hiddenCb.checked;
    void loadPath(session.currentPath || '__roots__');
  };
  els.filterInput.oninput = () => {
    if (!session) return;
    session.filterText = els.filterInput.value;
    renderBrowserState();
  };

  els.newFolderToggleBtn.onclick = () => {
    const willOpen = els.newFolderWrap.classList.contains('hidden');
    els.newFolderWrap.classList.toggle('hidden', !willOpen);
    if (willOpen) {
      els.newFolderInput.value = '';
      els.newFolderInput.focus();
    }
  };
  els.newFolderCancelBtn.onclick = () => {
    els.newFolderWrap.classList.add('hidden');
  };
  const doCreateFolder = async () => {
    if (!session || !session.currentPath) return;
    const folderName = els.newFolderInput.value.trim();
    if (!folderName) {
      showToast('请输入新文件夹名称');
      els.newFolderInput.focus();
      return;
    }
    els.newFolderCreateBtn.disabled = true;
    try {
      const created = await session.transport.createDirectory(session.currentPath, folderName);
      els.newFolderWrap.classList.add('hidden');
      showToast(`已创建目录：${created.name}`);
      await loadPath(created.fullPath);
    } catch (err) {
      showToast(`创建目录失败：${(err as Error).message}`);
    } finally {
      els.newFolderCreateBtn.disabled = false;
    }
  };
  els.newFolderCreateBtn.onclick = () => { void doCreateFolder(); };
  els.newFolderInput.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      void doCreateFolder();
    }
  });
}

export function openPathPicker(
  transport: BoardTransport,
  options: PathPickerOptions = {}
): Promise<string | null> {
  wirePathPickerEvents();
  if (session) {
    session.resolve(null);
    session = null;
  }

  const els = ensureElements();
  els.titleEl.textContent = options.title || '选择本地目录路径';
  els.filterInput.value = '';
  els.hiddenCb.checked = false;
  els.newFolderWrap.classList.add('hidden');

  return new Promise<string | null>((resolve) => {
    session = {
      transport,
      mode: options.mode || 'directory',
      allowCreateFolder: Boolean(options.allowCreateFolder),
      currentPath: options.initialPath?.trim() || '',
      selectedPath: options.initialPath?.trim() || '',
      includeHidden: false,
      filterText: '',
      lastResult: null,
      resolve
    };
    openModal('pathPickerModal', { focusSelector: '#pathPickerAddressInput' });
    void loadPath(options.initialPath?.trim() || undefined);
  });
}

/**
 * 为路径输入框挂载统一的路径选择器按钮（幂等）。
 */
export function attachPathPicker(
  inputEl: HTMLInputElement | null,
  transport: BoardTransport,
  options: PathPickerOptions = {}
): void {
  if (!inputEl || inputEl.dataset.pathPickerWired === '1') return;
  inputEl.dataset.pathPickerWired = '1';

  const wrapper = document.createElement('div');
  wrapper.className = 'path-input-group';
  const parent = inputEl.parentElement;
  if (parent) {
    parent.insertBefore(wrapper, inputEl);
    wrapper.appendChild(inputEl);
  }

  const pickBtn = document.createElement('button');
  pickBtn.type = 'button';
  pickBtn.className = 'btn btn-sm path-browse-btn';
  pickBtn.title = options.title || '浏览并选择路径';
  pickBtn.innerHTML = `${svgIcon('folder', 13)}<span>选择路径</span>`;
  pickBtn.onclick = () => {
    void openPathPicker(transport, {
      ...options,
      initialPath: inputEl.value.trim() || options.initialPath
    }).then((picked) => {
      if (!picked) return;
      inputEl.value = picked;
      inputEl.dispatchEvent(new Event('input', { bubbles: true }));
      inputEl.dispatchEvent(new Event('change', { bubbles: true }));
    });
  };
  wrapper.appendChild(pickBtn);
}
