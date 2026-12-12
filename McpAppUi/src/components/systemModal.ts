import type { BoardTransport } from '../transport';
import type { SystemStatusPayload } from '../types';
import { confirmAction, esc, formatTime, showToast } from '../utils';
import { svgIcon } from '../utils/icons';
import { closeModal, isModalOpen, openModal, registerModal } from '../utils/modalManager';
import { formatVersionTag } from './updateModal';

export type SystemLifecycleUiMode = 'normal' | 'restarting' | 'stopped';

export interface SystemModalCallbacks {
  onLifecycleModeChange: (mode: SystemLifecycleUiMode, message?: string) => void;
  onRestartCompleted: () => Promise<void>;
}

const POLL_INTERVAL_MS = 600;
const RECONNECT_TIMEOUT_MS = 60_000;

function formatUptime(startedAtUtc?: string | null): string {
  if (!startedAtUtc) return '-';
  const startedMs = Date.parse(startedAtUtc);
  if (!Number.isFinite(startedMs)) return '-';
  const diffSec = Math.max(0, Math.floor((Date.now() - startedMs) / 1000));
  if (diffSec < 60) return `${diffSec} 秒`;
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins} 分钟`;
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (hours < 24) return remMins > 0 ? `${hours} 小时 ${remMins} 分钟` : `${hours} 小时`;
  const days = Math.floor(hours / 24);
  const remHours = hours % 24;
  return remHours > 0 ? `${days} 天 ${remHours} 小时` : `${days} 天`;
}

export function createSystemModal(transport: BoardTransport, callbacks: SystemModalCallbacks) {
  const bodyEl = document.getElementById('systemModalBody')!;
  const closeBtn = document.getElementById('closeSystemModalBtn')!;

  let currentStatus: SystemStatusPayload | null = null;
  let loadingStatus = false;
  let loadError: string | null = null;
  let submittingAction: 'restart' | 'shutdown' | null = null;

  let lifecycleMode: SystemLifecycleUiMode = 'normal';
  let initialBootId: string | null = null;
  let restartStartedAt: number | null = null;
  let reconnectError: string | null = null;
  let pollTimer: number | undefined;
  let pollInFlight = false;

  const close = () => {
    closeModal('systemModal');
  };

  registerModal({
    id: 'systemModal',
    onClose: close
  });
  closeBtn.onclick = close;

  const stopPolling = () => {
    if (pollTimer !== undefined) {
      window.clearTimeout(pollTimer);
      pollTimer = undefined;
    }
  };

  const setMode = (next: SystemLifecycleUiMode, message?: string) => {
    lifecycleMode = next;
    callbacks.onLifecycleModeChange(next, message);
  };

  const scheduleNextPoll = () => {
    stopPolling();
    pollTimer = window.setTimeout(() => {
      void pollRestartOnce();
    }, POLL_INTERVAL_MS);
  };

  async function pollRestartOnce(): Promise<void> {
    if (pollInFlight || lifecycleMode !== 'restarting') return;
    pollInFlight = true;
    try {
      const next = await transport.getSystemStatus();
      if (initialBootId && next.bootId && next.bootId !== initialBootId) {
        stopPolling();
        currentStatus = next;
        loadError = null;
        reconnectError = null;
        initialBootId = null;
        restartStartedAt = null;
        submittingAction = null;
        setMode('normal');
        transport.resumeAutoSync();
        if (isModalOpen('systemModal')) render();
        showToast(`AgentBoard 已重启完成（PID ${next.pid}）`);
        await callbacks.onRestartCompleted();
        return;
      }

      // 服务端尚未退出旧进程，继续轮询等待
      const elapsed = restartStartedAt ? Date.now() - restartStartedAt : 0;
      if (elapsed >= RECONNECT_TIMEOUT_MS) {
        stopPolling();
        reconnectError = '等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。';
        setMode('normal');
        if (isModalOpen('systemModal')) render();
        showToast(reconnectError, { isError: true });
        return;
      }

      scheduleNextPoll();
    } catch {
      // 重启切换间隙连接断开属预期行为，继续等待新进程就绪
      const elapsed = restartStartedAt ? Date.now() - restartStartedAt : 0;
      if (elapsed >= RECONNECT_TIMEOUT_MS) {
        stopPolling();
        reconnectError = '等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。';
        setMode('normal');
        if (isModalOpen('systemModal')) render();
        showToast(reconnectError, { isError: true });
        return;
      }
      scheduleNextPoll();
    } finally {
      pollInFlight = false;
    }
  }

  async function refreshStatus(): Promise<void> {
    if (lifecycleMode === 'restarting') return;
    loadingStatus = true;
    loadError = null;
    if (isModalOpen('systemModal')) render();
    try {
      const status = await transport.getSystemStatus();
      currentStatus = status;
      loadError = null;
      reconnectError = null;
      if (lifecycleMode === 'stopped') {
        setMode('normal');
        transport.resumeAutoSync();
        await callbacks.onRestartCompleted();
      }
    } catch (err) {
      loadError = (err as Error).message || '无法连接到 AgentBoard 服务';
    } finally {
      loadingStatus = false;
      if (isModalOpen('systemModal')) render();
    }
  }

  function buildActiveWorkloadNotice(st: SystemStatusPayload | null): string {
    if (!st) return '';
    const parts: string[] = [];
    if (st.runningTaskCount > 0) parts.push(`${st.runningTaskCount} 个进行中工单`);
    if (st.activeMergeCount > 0) parts.push(`${st.activeMergeCount} 个在途合并`);
    if (st.activeTestCount > 0) parts.push(`${st.activeTestCount} 个在途测试`);
    return parts.join('、');
  }

  async function handleRestart(): Promise<void> {
    if (submittingAction || lifecycleMode === 'restarting') return;
    const workload = buildActiveWorkloadNotice(currentStatus);
    const confirmMsg = workload
      ? `当前仍有 ${workload}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`
      : '确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。';

    const ok = await confirmAction(confirmMsg, '重启 AgentBoard', '确认重启', false);
    if (!ok) return;

    submittingAction = 'restart';
    loadError = null;
    reconnectError = null;
    initialBootId = currentStatus?.bootId || null;
    render();

    try {
      const res = await transport.restartSystem();
      if (!initialBootId && res.bootId) {
        initialBootId = res.bootId;
      }
      submittingAction = null;
      restartStartedAt = Date.now();
      setMode('restarting', 'AgentBoard 服务正在重启，预计 2~10 秒自动重连...');
      render();
      scheduleNextPoll();
    } catch (err) {
      submittingAction = null;
      const msg = (err as Error).message || '发起重启失败';
      loadError = msg;
      render();
      showToast(`重启失败：${msg}`, { isError: true });
    }
  }

  async function handleShutdown(): Promise<void> {
    if (submittingAction || lifecycleMode === 'restarting') return;
    const workload = buildActiveWorkloadNotice(currentStatus);
    const confirmMsg = workload
      ? `当前仍有 ${workload}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`
      : '确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。';

    const ok = await confirmAction(confirmMsg, '关闭 AgentBoard', '确认关闭', true);
    if (!ok) return;

    submittingAction = 'shutdown';
    loadError = null;
    reconnectError = null;
    render();

    try {
      await transport.shutdownSystem();
      submittingAction = null;
      stopPolling();
      transport.stopAutoSync();
      setMode('stopped', 'AgentBoard 服务已关闭，已暂停自动同步。');
      render();
      showToast('已发送关闭指令，AgentBoard 服务正在停止');
    } catch (err) {
      submittingAction = null;
      const msg = (err as Error).message || '发起关闭失败';
      loadError = msg;
      render();
      showToast(`关闭失败：${msg}`, { isError: true });
    }
  }

  async function handleReconnectAfterStop(): Promise<void> {
    if (loadingStatus) return;
    loadingStatus = true;
    loadError = null;
    render();
    try {
      const status = await transport.getSystemStatus();
      currentStatus = status;
      setMode('normal');
      transport.resumeAutoSync();
      showToast(`已重新连接到 AgentBoard（PID ${status.pid}）`);
      await callbacks.onRestartCompleted();
    } catch (err) {
      loadError = (err as Error).message || '服务尚未启动，暂时无法连接';
      showToast('AgentBoard 服务尚未运行', { isError: true });
    } finally {
      loadingStatus = false;
      if (isModalOpen('systemModal')) render();
    }
  }

  function render(): void {
    const st = currentStatus;
    const isRestarting = lifecycleMode === 'restarting';
    const isStopped = lifecycleMode === 'stopped';
    const isUpdating = Boolean(st?.isUpdating);
    const controlsDisabled = isRestarting || isStopped || isUpdating || submittingAction !== null;

    const statusCardsHtml = st
      ? `
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${esc(formatVersionTag(st.version))}</span>
              <span class="tag">${st.isDaemon ? '后台守护进程' : '前台运行'}</span>
              <span class="tag">${st.installMode === 'ReleaseBundle' ? '自包含发行包' : '源码模式'}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${st.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">监听地址</span>
              <span class="mono">${esc(st.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已运行时长</span>
              <span title="启动于 ${esc(formatTime(st.startedAtUtc))}">${esc(formatUptime(st.startedAtUtc))}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已加载仓库</span>
              <span>${st.loadedRepositoryCount} 个</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">活跃负载</span>
              <span>${st.runningTaskCount} 工单 · ${st.activeMergeCount} 合并 · ${st.activeTestCount} 测试</span>
            </div>
          </div>
        </div>
      `
      : loadingStatus
        ? `<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>`
        : '';

    let stateBannerHtml = '';
    if (isRestarting) {
      stateBannerHtml = `
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <span><strong>正在重启 AgentBoard 服务并等待自动重连...</strong></span>
            <span class="test-progress-meta">重启中</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="test-progress-fill is-merge" style="width:100%;"></span>
          </div>
          <div class="text-muted" style="font-size:11.5px;">旧进程优雅停机后将自动拉起新实例，预计 2~10 秒恢复连接。</div>
        </div>
      `;
    } else if (isStopped) {
      stateBannerHtml = `
        <div class="banner banner-warn system-stopped-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>AgentBoard 后台服务已关闭</strong></div>
            <div style="margin-top:3px;font-size:11.5px;line-height:1.45;">
              自动同步已暂停。如需恢复使用，请手动重新启动服务（或重新触发客户端自动启动）后点击右侧「重新连接」。
            </div>
          </div>
          <button type="button" id="systemReconnectBtn" class="btn btn-primary btn-xs" ${loadingStatus ? 'disabled' : ''}>
            ${loadingStatus ? '连接中...' : '重新连接'}
          </button>
        </div>
      `;
    } else if (isUpdating) {
      stateBannerHtml = `
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;
    } else {
      const workload = buildActiveWorkloadNotice(st);
      if (workload) {
        stateBannerHtml = `
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${esc(workload)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `;
      }
    }

    const errText = reconnectError || loadError;
    const errorHtml = errText ? `<div class="banner banner-err">${esc(errText)}</div>` : '';

    bodyEl.innerHTML = `
      <div class="stack-sm">
        ${statusCardsHtml}
        ${stateBannerHtml}
        ${errorHtml}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${svgIcon('refresh', 14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${controlsDisabled ? 'disabled' : ''}>
              ${svgIcon('refresh', 13)}<span>${submittingAction === 'restart' ? '正在重启...' : '重启服务'}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${svgIcon('power', 14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${controlsDisabled ? 'disabled' : ''}>
              ${svgIcon('power', 13)}<span>${submittingAction === 'shutdown' ? '正在关闭...' : '关闭服务'}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${isStopped ? '服务当前处于已关闭状态' : '仅本机回环地址允许执行系统控制操作'}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${loadingStatus || isRestarting ? 'disabled' : ''}>
              ${svgIcon('refresh', 12)}<span>${loadingStatus ? '刷新中...' : '刷新状态'}</span>
            </button>
          </div>
        </div>
      </div>
    `;

    const restartBtn = bodyEl.querySelector<HTMLButtonElement>('#systemRestartBtn');
    if (restartBtn) restartBtn.onclick = () => { void handleRestart(); };

    const shutdownBtn = bodyEl.querySelector<HTMLButtonElement>('#systemShutdownBtn');
    if (shutdownBtn) shutdownBtn.onclick = () => { void handleShutdown(); };

    const refreshBtn = bodyEl.querySelector<HTMLButtonElement>('#systemRefreshBtn');
    if (refreshBtn) refreshBtn.onclick = () => { void refreshStatus(); };

    const reconnectBtn = bodyEl.querySelector<HTMLButtonElement>('#systemReconnectBtn');
    if (reconnectBtn) reconnectBtn.onclick = () => { void handleReconnectAfterStop(); };
  }

  return {
    open(): void {
      openModal('systemModal');
      render();
      if (lifecycleMode !== 'restarting' && lifecycleMode !== 'stopped') {
        void refreshStatus();
      }
    },
    reconnect(): Promise<void> {
      return handleReconnectAfterStop();
    },
    getMode(): SystemLifecycleUiMode {
      return lifecycleMode;
    }
  };
}
