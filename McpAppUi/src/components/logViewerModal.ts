import type { BoardTransport } from '../transport';
import type { BoardLogEntry, BoardLogFileInfo } from '../types';
import { copyTextWithToast, esc, formatTime, showToast } from '../utils';
import { closeModal, openModal, registerModal } from '../utils/modalManager';

export interface LogViewerController {
  openLiveLogs: (taskId?: number) => Promise<void>;
  openLogFile: (kind: 'server' | 'test', fileName: string) => Promise<void>;
  close: () => void;
}

export function createLogViewerModal(transport: BoardTransport): LogViewerController {
  const modal = document.getElementById('logViewerModal')!;
  const tabLiveBtn = document.getElementById('logTabLiveBtn') as HTMLButtonElement;
  const tabFilesBtn = document.getElementById('logTabFilesBtn') as HTMLButtonElement;
  const livePanel = document.getElementById('logLivePanel')!;
  const filesPanel = document.getElementById('logFilesPanel')!;
  const levelSelect = document.getElementById('logLevelSelect') as HTMLSelectElement;
  const taskIdInput = document.getElementById('logTaskIdInput') as HTMLInputElement;
  const searchInput = document.getElementById('logSearchInput') as HTMLInputElement;
  const autoRefreshCb = document.getElementById('logAutoRefreshCb') as HTMLInputElement;
  const refreshLiveBtn = document.getElementById('logRefreshLiveBtn') as HTMLButtonElement;
  const liveMetaEl = document.getElementById('logLiveMeta')!;
  const liveListEl = document.getElementById('logLiveList')!;

  const fileKindSelect = document.getElementById('logFileKindSelect') as HTMLSelectElement;
  const fileSelect = document.getElementById('logFileSelect') as HTMLSelectElement;
  const tailLinesSelect = document.getElementById('logTailLinesSelect') as HTMLSelectElement;
  const refreshFileBtn = document.getElementById('logRefreshFileBtn') as HTMLButtonElement;
  const copyLogPathBtn = document.getElementById('logCopyPathBtn') as HTMLButtonElement;
  const fileMetaEl = document.getElementById('logFileMeta')!;
  const fileContentEl = document.getElementById('logFileContent')!;
  const closeBtn = document.getElementById('closeLogViewerBtn') as HTMLButtonElement;

  let activeTab: 'live' | 'files' = 'live';
  let refreshTimer: number | null = null;
  let cachedFiles: BoardLogFileInfo[] = [];
  let currentFilePath = '';

  const stopTimer = () => {
    if (refreshTimer !== null) {
      window.clearInterval(refreshTimer);
      refreshTimer = null;
    }
  };

  const syncTimer = () => {
    stopTimer();
    if (!modal.classList.contains('hidden') && activeTab === 'live' && autoRefreshCb.checked) {
      refreshTimer = window.setInterval(() => {
        void loadLiveLogs();
      }, 3000);
    }
  };

  const switchTab = (tab: 'live' | 'files') => {
    activeTab = tab;
    tabLiveBtn.classList.toggle('active', tab === 'live');
    tabFilesBtn.classList.toggle('active', tab === 'files');
    livePanel.classList.toggle('hidden', tab !== 'live');
    filesPanel.classList.toggle('hidden', tab !== 'files');
    syncTimer();
  };

  const renderLogEntries = (entries: BoardLogEntry[]) => {
    if (entries.length === 0) {
      liveListEl.innerHTML = '<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';
      return;
    }

    const ordered = [...entries].reverse();
    liveListEl.innerHTML = ordered.map(entry => {
      const levelLower = (entry.level || 'Information').toLowerCase();
      const levelCls = levelLower === 'error' || levelLower === 'critical'
        ? 'log-lvl-err'
        : levelLower === 'warning'
          ? 'log-lvl-warn'
          : levelLower === 'debug' || levelLower === 'trace'
            ? 'log-lvl-dbg'
            : 'log-lvl-inf';
      const shortCat = (entry.category || '').split('.').slice(-2).join('.');
      return `
        <div class="log-entry-row ${levelCls}">
          <div class="log-entry-head">
            <span class="mono text-faint">${esc(formatTime(entry.timestampUtc))}</span>
            <span class="log-lvl-pill">${esc(entry.level)}</span>
            <span class="mono text-muted" title="${esc(entry.category)}">${esc(shortCat)}</span>
            ${entry.taskId ? `<span class="tag tag-parent">#${entry.taskId}</span>` : ''}
          </div>
          <div class="log-entry-msg">${esc(entry.message)}</div>
          ${entry.exception ? `<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${esc(entry.exception)}</pre></details>` : ''}
        </div>
      `;
    }).join('');
  };

  const loadLiveLogs = async () => {
    try {
      const rawTaskId = taskIdInput.value.trim().replace(/^#/, '');
      const taskId = rawTaskId && /^\d+$/.test(rawTaskId) ? Number(rawTaskId) : undefined;
      const res = await transport.queryLogs({
        level: levelSelect.value || undefined,
        search: searchInput.value.trim() || undefined,
        taskId,
        limit: 300
      });
      liveMetaEl.textContent = `共 ${res.count} 条 · 服务端日志目录：${res.logsDirectory}`;
      renderLogEntries(res.entries || []);
    } catch (err) {
      liveMetaEl.textContent = `读取日志失败：${(err as Error).message}`;
    }
  };

  const loadLogFilesList = async (preferredKind?: 'server' | 'test', preferredFile?: string) => {
    try {
      const kind = (fileKindSelect.value as 'all' | 'server' | 'test') || 'all';
      const res = await transport.listLogFiles(kind);
      cachedFiles = res.files || [];
      if (cachedFiles.length === 0) {
        fileSelect.innerHTML = '<option value="">（暂无日志文件）</option>';
        fileMetaEl.textContent = `服务端目录：${res.logsDirectory} · 测试日志目录：${res.testLogsDirectory}`;
        fileContentEl.textContent = '暂无可查看的日志文件。';
        return;
      }

      fileSelect.innerHTML = cachedFiles.map(f => {
        const sizeKb = (f.sizeBytes / 1024).toFixed(1);
        const prefix = f.kind === 'test' ? '[测试]' : '[服务]';
        const val = `${f.kind}::${f.fileName}`;
        return `<option value="${esc(val)}">${esc(prefix)} ${esc(f.fileName)} (${sizeKb} KB)</option>`;
      }).join('');

      if (preferredKind && preferredFile) {
        const targetVal = `${preferredKind}::${preferredFile}`;
        const matched = cachedFiles.find(f => `${f.kind}::${f.fileName}`.toLowerCase() === targetVal.toLowerCase());
        if (matched) {
          fileSelect.value = `${matched.kind}::${matched.fileName}`;
        }
      }

      await loadSelectedLogFile();
    } catch (err) {
      fileMetaEl.textContent = `加载日志文件列表失败：${(err as Error).message}`;
    }
  };

  const loadSelectedLogFile = async () => {
    const val = fileSelect.value;
    if (!val || !val.includes('::')) return;
    const [kind, fileName] = val.split('::');
    const tailLines = Number(tailLinesSelect.value) || 400;
    fileContentEl.textContent = '正在读取日志...';
    try {
      const res = await transport.readLogFileTail(kind === 'test' ? 'test' : 'server', fileName, tailLines);
      currentFilePath = res.file.fullPath;
      fileMetaEl.textContent = `${res.file.fullPath} · 共 ${res.totalLines} 行${res.truncated ? `（仅展示最后 ${tailLines} 行）` : ''}`;
      fileContentEl.textContent = res.content || '（日志文件为空）';
      fileContentEl.scrollTop = fileContentEl.scrollHeight;
    } catch (err) {
      fileContentEl.textContent = `读取日志文件失败：${(err as Error).message}`;
    }
  };

  const openLiveLogs = async (taskId?: number) => {
    taskIdInput.value = taskId ? String(taskId) : '';
    openModal('logViewerModal');
    switchTab('live');
    await loadLiveLogs();
  };

  const openLogFile = async (kind: 'server' | 'test', fileName: string) => {
    fileKindSelect.value = kind;
    openModal('logViewerModal');
    switchTab('files');
    await loadLogFilesList(kind, fileName);
  };

  const close = () => {
    stopTimer();
    closeModal('logViewerModal');
  };

  registerModal({
    id: 'logViewerModal',
    onClose: close
  });

  tabLiveBtn.onclick = () => { switchTab('live'); void loadLiveLogs(); };
  tabFilesBtn.onclick = () => { switchTab('files'); void loadLogFilesList(); };
  levelSelect.onchange = () => { void loadLiveLogs(); };
  refreshLiveBtn.onclick = () => { void loadLiveLogs(); };
  autoRefreshCb.onchange = syncTimer;
  searchInput.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') void loadLiveLogs();
  });
  taskIdInput.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') void loadLiveLogs();
  });

  fileKindSelect.onchange = () => { void loadLogFilesList(); };
  fileSelect.onchange = () => { void loadSelectedLogFile(); };
  tailLinesSelect.onchange = () => { void loadSelectedLogFile(); };
  refreshFileBtn.onclick = () => { void loadSelectedLogFile(); };
  copyLogPathBtn.onclick = () => {
    if (currentFilePath) copyTextWithToast(currentFilePath, '已复制日志路径');
    else showToast('当前没有选中的日志文件');
  };
  closeBtn.onclick = close;

  return { openLiveLogs, openLogFile, close };
}
