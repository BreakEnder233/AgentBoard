import type { BoardTransport } from '../transport';
import type { UpdateOperationState, UpdateStatusPayload } from '../types';
import { confirmAction, esc, formatTime, shortHash, showToast } from '../utils';
import { svgIcon } from '../utils/icons';
import { closeModal, isModalOpen, openModal, registerModal } from '../utils/modalManager';

export interface UpdateModalCallbacks {
  onOpenUpdateFeedSettings: () => void;
  onReconnectingChange: (reconnecting: boolean, message?: string) => void;
  onStatusLoaded?: (status: UpdateStatusPayload) => void;
  onUpdateCompleted?: (status: UpdateStatusPayload) => Promise<void>;
}

const POLL_INTERVAL_MS = 600;
const RECONNECT_TIMEOUT_MS = 180_000;

const ACTIVE_STATES = new Set<UpdateOperationState>([
  'Checking',
  'Downloading',
  'Verifying',
  'Extracting',
  'Pulling',
  'Draining',
  'Switching'
]);

const CANCELLABLE_STATES = new Set<UpdateOperationState>([
  'Downloading',
  'Verifying',
  'Extracting',
  'Pulling',
  'Draining'
]);

export function formatVersionTag(version?: string | null): string {
  const trimmed = (version || '').trim();
  if (!trimmed) return 'dev';
  if (/^v\d/i.test(trimmed)) return trimmed;
  if (/^\d/.test(trimmed)) return `v${trimmed}`;
  return trimmed;
}

function formatBytes(bytes?: number | null): string {
  if (bytes === null || bytes === undefined || !Number.isFinite(bytes) || bytes < 0) return '-';
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1)} MB`;
  return `${(mb / 1024).toFixed(2)} GB`;
}

function formatSpeed(bytesPerSecond?: number | null): string {
  if (bytesPerSecond === null || bytesPerSecond === undefined || !Number.isFinite(bytesPerSecond) || bytesPerSecond <= 0) {
    return '';
  }
  return `${formatBytes(bytesPerSecond)}/s`;
}

function describeStageCopy(status: UpdateStatusPayload, reconnecting: boolean): { title: string; meta: string; percent: number | null; indeterminate: boolean } {
  if (reconnecting || status.state === 'Switching') {
    return {
      title: status.stageMessage || '正在切换新版服务并自动重连...',
      meta: '切换中',
      percent: null,
      indeterminate: true
    };
  }
  switch (status.state) {
    case 'Checking':
      return { title: status.stageMessage || '正在检查更新...', meta: '检查中', percent: null, indeterminate: true };
    case 'Downloading': {
      const pct = status.progressPercent !== null && Number.isFinite(status.progressPercent)
        ? Math.max(0, Math.min(100, status.progressPercent))
        : null;
      const downloadedStr = formatBytes(status.downloadedBytes);
      const totalStr = status.totalBytes ? ` / ${formatBytes(status.totalBytes)}` : '';
      const speedStr = formatSpeed(status.bytesPerSecond);
      const detailParts = [
        pct !== null ? `下载中 ${Math.round(pct)}%` : '下载中',
        `${downloadedStr}${totalStr}${speedStr ? ` (${speedStr})` : ''}`
      ];
      return {
        title: detailParts.join(' · '),
        meta: pct !== null ? `${Math.round(pct)}%` : downloadedStr,
        percent: pct,
        indeterminate: pct === null
      };
    }
    case 'Verifying':
      return { title: status.stageMessage || '校验 SHA256...', meta: '校验中', percent: null, indeterminate: true };
    case 'Extracting':
      return { title: status.stageMessage || '解压发行包...', meta: '解压中', percent: null, indeterminate: true };
    case 'Pulling':
      return { title: status.stageMessage || '拉取最新源码...', meta: '拉取中', percent: null, indeterminate: true };
    case 'Draining':
      return { title: status.stageMessage || '等待在途队列排空...', meta: '排空中', percent: null, indeterminate: true };
    default:
      return { title: status.stageMessage || '处理中...', meta: '', percent: status.progressPercent, indeterminate: status.progressPercent === null };
  }
}

export function createUpdateModal(transport: BoardTransport, callbacks: UpdateModalCallbacks) {
  const bodyEl = document.getElementById('updateModalBody')!;
  const closeBtn = document.getElementById('closeUpdateModalBtn')!;

  let currentStatus: UpdateStatusPayload | null = null;
  let loadingStatus = false;
  let checkingNow = false;
  let cancellingNow = false;
  let dismissingNow = false;
  let forceDuringMerge = false;
  let loadError: string | null = null;

  // 热更新切换与无感重连状态
  let activeApplyInProgress = false;
  let initialBootId: string | null = null;
  let applyStartedAtMs: number | null = null;
  let isReconnecting = false;
  let reconnectingStartedAt: number | null = null;
  let reconnectTimeoutError: string | null = null;
  let pollTimer: number | undefined;
  let pollInFlight = false;
  let startupToastShown = false;

  const isFreshLastResult = (lr: UpdateStatusPayload['lastResult'], startedAtMs: number | null): boolean => {
    if (!lr) return false;
    if (startedAtMs !== null && lr.finishedAtUtc) {
      const finishedMs = Date.parse(lr.finishedAtUtc);
      if (Number.isFinite(finishedMs) && finishedMs < startedAtMs - 5000) {
        return false;
      }
    }
    return true;
  };

  const close = () => {
    closeModal('updateModal');
  };

  registerModal({
    id: 'updateModal',
    onClose: close
  });
  closeBtn.onclick = close;

  const setReconnecting = (next: boolean, msg?: string) => {
    if (isReconnecting === next && !msg) return;
    isReconnecting = next;
    if (next && reconnectingStartedAt === null) {
      reconnectingStartedAt = Date.now();
    } else if (!next) {
      reconnectingStartedAt = null;
    }
    callbacks.onReconnectingChange(next, msg);
  };

  const stopPolling = () => {
    if (pollTimer !== undefined) {
      window.clearTimeout(pollTimer);
      pollTimer = undefined;
    }
  };

  const scheduleNextPoll = () => {
    stopPolling();
    pollTimer = window.setTimeout(() => {
      void pollOnce();
    }, POLL_INTERVAL_MS);
  };

  const applyStatus = (next: UpdateStatusPayload) => {
    currentStatus = next;
    loadError = null;
    callbacks.onStatusLoaded?.(next);
  };

  const handleRestartCompleted = (next: UpdateStatusPayload) => {
    const startedAtMs = applyStartedAtMs;
    const freshResult = isFreshLastResult(next.lastResult, startedAtMs) ? next.lastResult : null;
    const normalizedNext: UpdateStatusPayload = freshResult ? next : { ...next, lastResult: null };

    stopPolling();
    activeApplyInProgress = false;
    initialBootId = null;
    applyStartedAtMs = null;
    reconnectTimeoutError = null;
    setReconnecting(false);
    applyStatus(normalizedNext);
    render();

    if (freshResult && (freshResult.rolledBack || !freshResult.succeeded)) {
      const msg = freshResult.message
        || (freshResult.rolledBack
          ? `更新失败并已自动回滚至 ${formatVersionTag(freshResult.fromVersion)}`
          : `更新未成功（${formatVersionTag(freshResult.fromVersion)} → ${formatVersionTag(freshResult.toVersion)}）`);
      showToast(msg, { isError: true, durationMs: 12000 });
      return;
    }

    const verLabel = formatVersionTag(freshResult?.toVersion || normalizedNext.currentVersion);
    if (transport.mode === 'web') {
      void transport.dismissUpdateResult().catch(() => {});
      showToast(`已热更新至 ${verLabel}，正在加载最新界面...`);
      window.setTimeout(() => {
        window.location.reload();
      }, 800);
    } else {
      void callbacks.onUpdateCompleted?.(normalizedNext);
      showToast(`已更新至 ${verLabel}，重新打开看板面板可加载最新界面`, { durationMs: 8000 });
    }
  };

  async function pollOnce(): Promise<void> {
    if (pollInFlight) return;
    pollInFlight = true;
    try {
      const next = await transport.getUpdateStatus();

      // 检测到服务端重启完成（bootId 发生变化）
      if (activeApplyInProgress && initialBootId && next.bootId && next.bootId !== initialBootId) {
        handleRestartCompleted(next);
        return;
      }

      applyStatus(next);

      if (next.state === 'Switching') {
        activeApplyInProgress = true;
        if (!initialBootId) initialBootId = next.bootId;
        if (applyStartedAtMs === null) applyStartedAtMs = Date.now();
        setReconnecting(true, '新版服务正在重启，预计 2~10 秒自动重连...');
        render();
        scheduleNextPoll();
        return;
      }

      if (ACTIVE_STATES.has(next.state)) {
        render();
        scheduleNextPoll();
        return;
      }

      // 进入 Idle 或 Failed（未发生重启，例如用户取消或在切换前失败）
      stopPolling();
      const wasActiveApply = activeApplyInProgress;
      activeApplyInProgress = false;
      initialBootId = null;
      applyStartedAtMs = null;
      setReconnecting(false);
      render();

      if (wasActiveApply && next.state === 'Failed' && next.errorMessage) {
        showToast(`更新失败：${next.errorMessage}`, { isError: true });
      }
    } catch {
      // 重启瞬间的网络中断属于预期行为：若正在热更新则自动进入/保持无感重连
      if (activeApplyInProgress || isReconnecting || currentStatus?.state === 'Switching') {
        if (!isReconnecting) {
          setReconnecting(true, '新版服务正在重启，预计 2~10 秒自动重连...');
        }
        const elapsed = reconnectingStartedAt ? Date.now() - reconnectingStartedAt : 0;
        if (elapsed >= RECONNECT_TIMEOUT_MS) {
          stopPolling();
          activeApplyInProgress = false;
          setReconnecting(false);
          reconnectTimeoutError = '等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。';
          render();
          showToast(reconnectTimeoutError, { isError: true });
          return;
        }
        render();
        scheduleNextPoll();
      } else {
        stopPolling();
      }
    } finally {
      pollInFlight = false;
    }
  }

  function startPolling(): void {
    stopPolling();
    scheduleNextPoll();
  }

  async function refreshStatusReadOnly(): Promise<UpdateStatusPayload | null> {
    loadingStatus = true;
    loadError = null;
    if (isModalOpen('updateModal')) render();
    try {
      const status = await transport.getUpdateStatus();
      applyStatus(status);
      if (ACTIVE_STATES.has(status.state)) {
        if (status.state !== 'Checking') {
          activeApplyInProgress = true;
          if (!initialBootId) initialBootId = status.bootId;
          if (applyStartedAtMs === null) applyStartedAtMs = Date.now();
        }
        if (status.state === 'Switching') {
          setReconnecting(true, '新版服务正在重启，预计 2~10 秒自动重连...');
        }
        startPolling();
      }
      return status;
    } catch (err) {
      loadError = (err as Error).message || '读取更新状态失败';
      return null;
    } finally {
      loadingStatus = false;
      if (isModalOpen('updateModal')) render();
    }
  }

  async function handleCheckForUpdates(): Promise<void> {
    if (checkingNow || activeApplyInProgress || isReconnecting) return;
    checkingNow = true;
    reconnectTimeoutError = null;
    loadError = null;
    render();
    try {
      const status = await transport.checkForUpdates();
      applyStatus(status);
      if (status.state === 'Failed' && status.errorMessage) {
        showToast(`检查更新失败：${status.errorMessage}`, { isError: true });
      } else if (status.lastCheck) {
        if (status.lastCheck.hasUpdate) {
          showToast(`发现新版本 ${formatVersionTag(status.lastCheck.latestVersion)}`);
        } else {
          showToast('当前已是最新版本');
        }
      }
    } catch (err) {
      const msg = (err as Error).message || '检查更新失败';
      loadError = msg;
      showToast(`检查更新失败：${msg}`, { isError: true });
    } finally {
      checkingNow = false;
      render();
    }
  }

  async function handleApplyUpdate(): Promise<void> {
    if (!currentStatus || !currentStatus.lastCheck?.canApply || activeApplyInProgress || isReconnecting) return;

    const hasActiveQueue = currentStatus.activeMergeCount > 0 || currentStatus.activeTestCount > 0;
    if (forceDuringMerge && hasActiveQueue) {
      const ok = await confirmAction(
        `当前仍有 ${currentStatus.activeMergeCount} 个在途合并与 ${currentStatus.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,
        '确认强制立即切换',
        '强制切换并更新',
        true
      );
      if (!ok) return;
    }

    initialBootId = currentStatus.bootId;
    activeApplyInProgress = true;
    applyStartedAtMs = Date.now();
    reconnectTimeoutError = null;
    loadError = null;
    render();

    try {
      const status = await transport.applyUpdate(forceDuringMerge);
      applyStatus(status);
      if (status.bootId && initialBootId && status.bootId !== initialBootId) {
        handleRestartCompleted(status);
        return;
      }
      if (status.state === 'Switching') {
        setReconnecting(true, '新版服务正在重启，预计 2~10 秒自动重连...');
      }
      if (ACTIVE_STATES.has(status.state)) {
        render();
        startPolling();
      } else {
        activeApplyInProgress = false;
        initialBootId = null;
        applyStartedAtMs = null;
        render();
        if (status.state === 'Failed' && status.errorMessage) {
          showToast(`启动热更新失败：${status.errorMessage}`, { isError: true });
        }
      }
    } catch (err) {
      const msg = (err as Error).message || '触发更新失败';
      activeApplyInProgress = false;
      initialBootId = null;
      applyStartedAtMs = null;
      loadError = msg;
      render();
      showToast(`触发更新失败：${msg}`, { isError: true });
    }
  }

  async function handleCancelUpdate(): Promise<void> {
    if (cancellingNow) return;
    cancellingNow = true;
    render();
    try {
      const status = await transport.cancelUpdate();
      applyStatus(status);
      if (!ACTIVE_STATES.has(status.state)) {
        stopPolling();
        activeApplyInProgress = false;
        initialBootId = null;
        applyStartedAtMs = null;
        setReconnecting(false);
      }
      showToast('已请求取消更新');
    } catch (err) {
      showToast(`取消更新失败：${(err as Error).message}`, { isError: true });
    } finally {
      cancellingNow = false;
      render();
    }
  }

  async function handleDismissResult(): Promise<void> {
    if (dismissingNow) return;
    dismissingNow = true;
    render();
    try {
      const status = await transport.dismissUpdateResult();
      applyStatus(status);
    } catch (err) {
      showToast(`关闭更新结果提示失败：${(err as Error).message}`, { isError: true });
    } finally {
      dismissingNow = false;
      render();
    }
  }

  function render(): void {
    if (!isModalOpen('updateModal')) return;

    if (loadingStatus && !currentStatus) {
      bodyEl.innerHTML = '<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';
      return;
    }

    if (!currentStatus) {
      bodyEl.innerHTML = `
        <div class="banner banner-err">${esc(loadError || '暂时无法获取更新状态')}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;
      const retryBtn = bodyEl.querySelector<HTMLButtonElement>('#updateRetryLoadBtn');
      if (retryBtn) retryBtn.onclick = () => { void refreshStatusReadOnly(); };
      return;
    }

    const st = currentStatus;
    const isRelease = st.installMode === 'ReleaseBundle';
    const modeBadge = isRelease
      ? '<span class="tag tag-hash">预编译自包含包</span>'
      : '<span class="tag">Git 源码模式</span>';
    const shortCommit = shortHash(st.currentCommit);
    const isBusy = checkingNow || isReconnecting || ACTIVE_STATES.has(st.state);
    const showProgress = isReconnecting || ACTIVE_STATES.has(st.state);
    const canCancel = !isReconnecting && CANCELLABLE_STATES.has(st.state);

    const modeDetailHtml = isRelease
      ? `
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${esc(st.effectiveFeedUrl || st.defaultFeedUrl || '默认 GitHub Releases')}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${isBusy ? 'disabled' : ''}>修改更新源</button>
        </div>
      `
      : `
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${esc(st.gitBranch || '未知分支')}${st.gitUpstream ? ` → ${esc(st.gitUpstream)}` : '（未配置追踪上游）'}</span>
          </div>
        </div>
      `;

    // 上次更新结果横幅（成功或回滚告警）
    let lastResultHtml = '';
    if (st.lastResult) {
      const lr = st.lastResult;
      const isRollbackOrFail = lr.rolledBack || !lr.succeeded;
      const bannerClass = isRollbackOrFail ? 'banner-err' : 'banner-ok';
      const titleText = lr.rolledBack
        ? `上次更新失败，已自动回滚至 ${formatVersionTag(lr.fromVersion)}`
        : lr.succeeded
          ? `已成功更新：${formatVersionTag(lr.fromVersion)} → ${formatVersionTag(lr.toVersion)}`
          : `上次更新未成功（${formatVersionTag(lr.fromVersion)} → ${formatVersionTag(lr.toVersion)}）`;
      lastResultHtml = `
        <div class="banner ${bannerClass} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${esc(titleText)}</strong></div>
            ${lr.message ? `<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${esc(lr.message)}</div>` : ''}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${esc(formatTime(lr.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${dismissingNow ? 'disabled' : ''}>知道了</button>
        </div>
      `;
    }

    // 报错与重连超时横幅
    const errText = reconnectTimeoutError || loadError || (st.state === 'Failed' ? st.errorMessage : null);
    const errorHtml = errText
      ? `<div class="banner banner-err">${esc(errText)}</div>`
      : '';

    // 实时进度盒（复用 .test-progress-box / .test-progress-fill）
    let progressHtml = '';
    if (showProgress) {
      const stage = describeStageCopy(st, isReconnecting);
      const fillWidth = stage.percent !== null ? `${Math.max(2, Math.min(100, stage.percent))}%` : '100%';
      const fillClass = (isReconnecting || st.state === 'Switching')
        ? 'test-progress-fill is-merge'
        : 'test-progress-fill is-running';
      const boxClass = (isReconnecting || st.state === 'Switching')
        ? 'test-progress-box test-progress-detail is-merge-active'
        : 'test-progress-box test-progress-detail is-running';
      const reconnectNote = (isReconnecting || st.state === 'Switching')
        ? `<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${st.installMode === 'GitSource' ? '（源码模式需重新编译，耗时较长请耐心等待）' : ''}...</div>`
        : '';
      progressHtml = `
        <div class="${boxClass}">
          <div class="test-progress-head">
            <span><strong>${esc(stage.title)}</strong></span>
            <span class="test-progress-meta">${esc(stage.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${fillClass}" style="width:${fillWidth};"></span>
          </div>
          ${reconnectNote}
          ${canCancel ? `
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${cancellingNow ? 'disabled' : ''}>${cancellingNow ? '取消中...' : '取消更新'}</button>
            </div>
          ` : ''}
        </div>
      `;
    }

    // 检查结果区域
    let checkSectionHtml = '';
    const check = st.lastCheck;
    if (check && !isReconnecting && st.state !== 'Switching') {
      if (!check.hasUpdate) {
        checkSectionHtml = `
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${esc(formatVersionTag(check.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${esc(formatTime(check.checkedAtUtc))}</span>
            </div>
          </div>
        `;
      } else {
        const metaChips: string[] = [];
        if (check.assetSizeBytes) {
          metaChips.push(`<span class="tag">包体积 ${esc(formatBytes(check.assetSizeBytes))}</span>`);
        }
        if (check.latestCommit) {
          metaChips.push(`<span class="tag mono">${esc(shortHash(check.latestCommit))}</span>`);
        }
        if (!isRelease && check.behindCount > 0) {
          metaChips.push(`<span class="tag tag-hash">落后 ${check.behindCount} 提交</span>`);
        }
        if (!isRelease && check.aheadCount > 0) {
          metaChips.push(`<span class="tag tag-warn">领先 ${check.aheadCount} 提交</span>`);
        }
        if (!isRelease && check.dirtyFileCount > 0) {
          metaChips.push(`<span class="tag tag-warn">未提交改动 ${check.dirtyFileCount} 项</span>`);
        }
        if (check.publishedAtUtc) {
          metaChips.push(`<span class="text-muted" style="font-size:11px;">发布于 ${esc(formatTime(check.publishedAtUtc))}</span>`);
        }

        const queueHintHtml = (st.activeMergeCount > 0 || st.activeTestCount > 0)
          ? `
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${st.activeMergeCount}</strong> 个在途合并、<strong>${st.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `
          : '';

        const blockedHtml = !check.canApply
          ? `
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${esc(check.blockedReason || '当前环境状态不满足自动更新条件')}
            </div>
          `
          : '';

        const forceCheckboxHtml = check.canApply && !showProgress
          ? `
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${forceDuringMerge ? 'checked' : ''} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `
          : '';

        checkSectionHtml = `
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${esc(formatTime(check.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${esc(formatVersionTag(check.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${esc(formatVersionTag(check.latestVersion))}</strong>
              ${metaChips.join('')}
            </div>
            ${check.releaseNotes ? `<pre class="update-notes-pre">${esc(check.releaseNotes)}</pre>` : ''}
            ${queueHintHtml}
            ${blockedHtml}
            ${forceCheckboxHtml}
          </div>
        `;
      }
    } else if (!check && !showProgress) {
      checkSectionHtml = `
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `;
    }

    const canClickApply = Boolean(check?.hasUpdate && check?.canApply && !isBusy);
    const showApplyBtn = Boolean(check?.hasUpdate);

    bodyEl.innerHTML = `
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${esc(formatVersionTag(st.currentVersion))}</span>
            ${shortCommit ? `<span class="tag mono" title="${esc(st.currentCommit)}">${esc(shortCommit)}</span>` : ''}
            ${modeBadge}
          </div>
          ${st.builtAtUtc ? `<span class="text-muted" style="font-size:11px;">构建于 ${esc(formatTime(st.builtAtUtc))}</span>` : ''}
        </div>
        ${st.installDirectory ? `<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${esc(st.installDirectory)}</div>` : ''}
        ${modeDetailHtml}
      </div>

      ${lastResultHtml}
      ${errorHtml}
      ${progressHtml}
      ${checkSectionHtml}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${isBusy ? 'disabled' : ''}>
          ${svgIcon('refresh', 13)}<span>${checkingNow ? '检查中...' : '检查更新'}</span>
        </button>
        <div class="action-bar">
          ${showApplyBtn ? `
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${canClickApply ? '' : 'disabled'}>
              ${svgIcon('download', 13)}<span>一键下载并热更新</span>
            </button>
          ` : ''}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">关闭</button>
        </div>
      </div>
    `;

    const editFeedBtn = bodyEl.querySelector<HTMLButtonElement>('#updateEditFeedBtn');
    if (editFeedBtn) {
      editFeedBtn.onclick = () => {
        close();
        callbacks.onOpenUpdateFeedSettings();
      };
    }

    const dismissBtn = bodyEl.querySelector<HTMLButtonElement>('#updateDismissResultBtn');
    if (dismissBtn) {
      dismissBtn.onclick = () => { void handleDismissResult(); };
    }

    const cancelBtn = bodyEl.querySelector<HTMLButtonElement>('#updateCancelBtn');
    if (cancelBtn) {
      cancelBtn.onclick = () => { void handleCancelUpdate(); };
    }

    const forceCb = bodyEl.querySelector<HTMLInputElement>('#updateForceDuringMergeCb');
    if (forceCb) {
      forceCb.onchange = () => {
        forceDuringMerge = forceCb.checked;
      };
    }

    const checkBtn = bodyEl.querySelector<HTMLButtonElement>('#updateCheckBtn');
    if (checkBtn) {
      checkBtn.onclick = () => { void handleCheckForUpdates(); };
    }

    const applyBtn = bodyEl.querySelector<HTMLButtonElement>('#updateApplyBtn');
    if (applyBtn) {
      applyBtn.onclick = () => { void handleApplyUpdate(); };
    }

    const closeFootBtn = bodyEl.querySelector<HTMLButtonElement>('#updateCloseFootBtn');
    if (closeFootBtn) {
      closeFootBtn.onclick = close;
    }
  }

  return {
    open() {
      openModal('updateModal');
      render();
      // 严格只读：仅拉取本地状态，绝不发外网检查请求
      void refreshStatusReadOnly();
    },
    close,
    /**
     * 页面初始化时仅调用一次本地只读 getUpdateStatus()（零外网请求），
     * 用于更新菜单版本号，并在热更新重启后存在 lastResult 时弹出一次性结果提示。
     */
    async loadInitialStatus(): Promise<UpdateStatusPayload | null> {
      try {
        const status = await transport.getUpdateStatus();
        applyStatus(status);
        if (ACTIVE_STATES.has(status.state)) {
          if (status.state !== 'Checking') {
            activeApplyInProgress = true;
            initialBootId = status.bootId;
            if (applyStartedAtMs === null) applyStartedAtMs = Date.now();
          }
          if (status.state === 'Switching') {
            setReconnecting(true, '新版服务正在重启，预计 2~10 秒自动重连...');
          }
          startPolling();
        }
        if (!startupToastShown && status.lastResult) {
          startupToastShown = true;
          const lr = status.lastResult;
          if (lr.rolledBack) {
            showToast(
              `上次更新失败，已自动回滚至 ${formatVersionTag(lr.fromVersion)}${lr.message ? `：${lr.message}` : ''}`,
              { isError: true, durationMs: 12000 }
            );
          } else if (lr.succeeded) {
            showToast(`已成功热更新至 ${formatVersionTag(lr.toVersion)}`, { durationMs: 6000 });
          } else {
            showToast(`上次更新未完成：${lr.message || '请打开软件更新查看详情'}`, { isError: true, durationMs: 10000 });
          }
        }
        return status;
      } catch {
        // 初始化读取失败静默忽略，不阻塞主看板加载
        return null;
      }
    }
  };
}
