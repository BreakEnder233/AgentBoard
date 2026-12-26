import { hasActiveRepo } from '../app/refreshController';
import type { BoardTransport } from '../transport';
import type {
  BoardPayload,
  HibernateOperationReport,
  HibernateStatusSnapshot,
  ResumeOperationReport
} from '../types';
import { confirmAction, copyTextWithToast, esc, showToast } from '../utils';
import { svgIcon } from '../utils/icons';
import { closeModal, openModal, registerModal } from '../utils/modalManager';

export interface HibernatePanelDeps {
  getBoardState: () => BoardPayload | null;
  onRefreshAll: (silent?: boolean, forceRender?: boolean) => Promise<void>;
  onToggleDispatchPaused: (nextPaused: boolean) => Promise<void>;
}

export interface HibernatePanelController {
  renderControlsAndBanner(): void;
  syncStatus(silent?: boolean): Promise<HibernateStatusSnapshot | null>;
  isTrackingActive(): boolean;
}

export function createHibernatePanelController(
  transport: BoardTransport,
  deps: HibernatePanelDeps
): HibernatePanelController {
  let hibernateStatus: HibernateStatusSnapshot | null = null;
  let lastHibernateReport: HibernateOperationReport | null = null;
  let hibernateActionBusy: 'suspend' | 'resume' | null = null;
  let hibernateStatusInFlight = false;

  const hibernateBannerEl = document.getElementById('hibernateBanner')!;
  const hibernateBtn = document.getElementById('hibernateBtn') as HTMLButtonElement;
  const pauseDispatchBtn = document.getElementById('pauseDispatchBtn') as HTMLButtonElement;
  const hibernateReportBodyEl = document.getElementById('hibernateReportBody')!;
  const closeHibernateReportBtn = document.getElementById('closeHibernateReportBtn')!;

  function getEffectiveHibernateReport(): HibernateOperationReport | null {
    return lastHibernateReport || hibernateStatus?.lastSuspendReport || null;
  }

  function getEffectiveHibernateSummary() {
    const boardState = deps.getBoardState();
    const activeRepo = hasActiveRepo(boardState) ? boardState.snapshot : null;
    const snapHibernated = Boolean(activeRepo?.hibernateActive);
    const snapUserPaused = activeRepo?.userPausedTaskCount ?? 0;
    const statusHibernated = Boolean(hibernateStatus?.hibernateActive);
    const statusUserPaused = hibernateStatus?.userPausedTaskCount ?? 0;
    const isHibernated = snapHibernated || statusHibernated;
    const userPausedCount = Math.max(snapUserPaused, statusUserPaused);
    const report = isHibernated ? getEffectiveHibernateReport() : null;
    const manualStops = isHibernated
      ? (hibernateStatus?.manualStopRequired !== undefined
          ? hibernateStatus.manualStopRequired
          : (report?.manualStopRequired || []))
      : [];
    const pendingMerges = isHibernated
      ? (hibernateStatus?.pendingMerges !== undefined
          ? hibernateStatus.pendingMerges
          : (report?.pendingMerges || []))
      : [];
    const errors = isHibernated && report ? (report.errors || []) : [];
    const activeMerges = hibernateStatus
      ? hibernateStatus.activeMergeCount
      : (activeRepo?.activeMergeTaskId ? 1 : 0);
    const activeTests = hibernateStatus
      ? hibernateStatus.activeTestCount
      : (boardState?.testQueue?.running?.length ?? 0);
    const runningTasks = hibernateStatus
      ? hibernateStatus.runningTaskCount
      : (activeRepo?.tasks || []).filter(t => !t.isArchived && t.executionMode !== 'ExternalSession' && (t.status === 'Running' || t.status === 'Planning')).length;

    const unsafeReasons: string[] = [];
    if (manualStops.length > 0) unsafeReasons.push(`${manualStops.length} 个会话需人工停止`);
    if (pendingMerges.length > 0 || activeMerges > 0) unsafeReasons.push(`${Math.max(pendingMerges.length, activeMerges)} 个原子合并进行中`);
    if (activeTests > 0) unsafeReasons.push(`${activeTests} 个测试仍在运行`);
    if (isHibernated && runningTasks > 0) unsafeReasons.push(`${runningTasks} 个运行中工单未挂起`);

    const safeToShutdown = isHibernated
      && unsafeReasons.length === 0
      && (hibernateStatus ? hibernateStatus.safeToShutdown : true);

    return {
      activeRepo,
      isHibernated,
      userPausedCount,
      report,
      manualStops,
      pendingMerges,
      errors,
      activeMerges,
      activeTests,
      runningTasks,
      unsafeReasons,
      safeToShutdown,
      hibernatedRepoCount: hibernateStatus?.hibernatedRepoCount ?? (snapHibernated ? 1 : 0),
      totalRepoCount: hibernateStatus?.totalRepoCount ?? (boardState?.repositories?.length || (activeRepo ? 1 : 0))
    };
  }

  function renderHibernateControlsAndBanner(): void {
    const info = getEffectiveHibernateSummary();
    const hasRepos = info.totalRepoCount > 0 || Boolean(info.activeRepo);
    const showHibernateBtn = hasRepos || info.isHibernated || info.userPausedCount > 0;

    hibernateBtn.classList.toggle('hidden', !showHibernateBtn);
    hibernateBtn.disabled = hibernateActionBusy !== null;
    if (hibernateActionBusy === 'suspend') {
      hibernateBtn.innerHTML = `${svgIcon('moon', 12)}<span>休眠中…</span>`;
      hibernateBtn.className = 'btn btn-hibernate-active btn-sm';
    } else if (hibernateActionBusy === 'resume') {
      hibernateBtn.innerHTML = `${svgIcon('play', 12)}<span>恢复中…</span>`;
      hibernateBtn.className = 'btn btn-hibernate-active btn-sm';
    } else if (info.isHibernated || info.userPausedCount > 0) {
      hibernateBtn.innerHTML = `${svgIcon('play', 12)}<span>恢复全部</span>`;
      hibernateBtn.className = 'btn btn-hibernate-active btn-sm';
      hibernateBtn.title = `一键恢复全部已休眠仓库与 ${info.userPausedCount} 个已挂起会话`;
    } else {
      hibernateBtn.innerHTML = `${svgIcon('moon', 12)}<span>休眠</span>`;
      hibernateBtn.className = 'btn btn-sm';
      hibernateBtn.title = '一键休眠全部仓库与运行中 AI 会话（保留工作区，支持关机续跑）';
    }

    if (!info.activeRepo || info.activeRepo.hibernateActive) {
      pauseDispatchBtn.classList.add('hidden');
    } else {
      pauseDispatchBtn.classList.remove('hidden');
      pauseDispatchBtn.disabled = hibernateActionBusy !== null;
      pauseDispatchBtn.innerHTML = info.activeRepo.dispatchPaused
        ? `${svgIcon('play', 12)}<span>恢复派发</span>`
        : `${svgIcon('pause', 12)}<span>仅停派发</span>`;
      pauseDispatchBtn.className = info.activeRepo.dispatchPaused ? 'btn btn-warn btn-sm' : 'btn btn-ghost btn-sm';
      pauseDispatchBtn.title = info.activeRepo.dispatchPaused
        ? '恢复当前仓库自动派发新任务'
        : '仅暂停当前仓库自动派发新任务（不中断正在运行的会话）';
    }

    const shouldShowBanner = info.isHibernated || info.userPausedCount > 0 || info.manualStops.length > 0 || info.pendingMerges.length > 0;
    if (!shouldShowBanner) {
      hibernateBannerEl.classList.add('hidden');
      hibernateBannerEl.innerHTML = '';
      return;
    }

    const warnCount = info.manualStops.length + info.pendingMerges.length + info.errors.length;
    hibernateBannerEl.classList.remove('hidden');
    hibernateBannerEl.classList.toggle('is-unsafe', info.isHibernated && !info.safeToShutdown);

    const repoPart = info.totalRepoCount > 1
      ? `（${info.hibernatedRepoCount}/${info.totalRepoCount} 仓库已冻结）`
      : '';

    const statusPillHtml = info.isHibernated
      ? (info.safeToShutdown
          ? '<span class="hibernate-safe-pill is-safe">✓ 可安全关机（工作区与进度已完整保留）</span>'
          : `<span class="hibernate-safe-pill is-unsafe">⚠ 暂不可关机：${esc(info.unsafeReasons.join('；') || '请刷新确认')}</span>`)
      : '<span class="hibernate-safe-pill is-safe">将按并发槽上限自动续跑</span>';

    const titleText = info.isHibernated
      ? `💤 全局休眠中${repoPart}`
      : '💤 存在待续跑的休眠会话';

    hibernateBannerEl.innerHTML = `
      <div class="hibernate-banner-info">
        <span class="hibernate-banner-title">${esc(titleText)}</span>
        <span>已挂起 <strong>${info.userPausedCount}</strong> 个会话</span>
        ${statusPillHtml}
      </div>
      <div class="hibernate-banner-actions">
        ${warnCount > 0
          ? `<button type="button" id="hibernateBannerDetailBtn" class="btn btn-warn btn-xs">查看待处理清单 (${warnCount})</button>`
          : (info.report || hibernateStatus
              ? '<button type="button" id="hibernateBannerDetailBtn" class="btn btn-xs">休眠详情</button>'
              : '')}
        <button type="button" id="hibernateBannerRefreshBtn" class="btn btn-ghost btn-xs" title="重新检测休眠与关机安全状态">刷新状态</button>
        <button type="button" id="hibernateBannerResumeBtn" class="btn btn-primary btn-xs" ${hibernateActionBusy !== null ? 'disabled' : ''}>▶ 一键恢复全部</button>
      </div>
    `;

    const detailBtn = hibernateBannerEl.querySelector<HTMLButtonElement>('#hibernateBannerDetailBtn');
    if (detailBtn) detailBtn.onclick = () => openHibernateReportModal();
    const refreshStatusBtn = hibernateBannerEl.querySelector<HTMLButtonElement>('#hibernateBannerRefreshBtn');
    if (refreshStatusBtn) {
      refreshStatusBtn.onclick = () => {
        void syncHibernateStatus(false);
      };
    }
    const resumeBannerBtn = hibernateBannerEl.querySelector<HTMLButtonElement>('#hibernateBannerResumeBtn');
    if (resumeBannerBtn) {
      resumeBannerBtn.onclick = () => {
        void handleResumeAll();
      };
    }
  }

  function renderHibernateReportModal(): void {
    const info = getEffectiveHibernateSummary();
    const report = info.report;
    const status = hibernateStatus;

    const subEl = document.getElementById('hibernateReportSub');
    if (subEl) {
      subEl.textContent = info.isHibernated
        ? (info.safeToShutdown
            ? '全部仓库与运行中会话已安全挂起，工作区/分支/备份已完整保留，可安全关机'
            : '存在需人工确认或正在排空的事项，处理完毕后再关机')
        : '休眠状态总览与最近一次休眠报告';
    }

    const metricsHtml = `
      <div class="hibernate-report-section" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag">冻结仓库：${status ? `${status.hibernatedRepoCount}/${status.totalRepoCount}` : (report?.pausedRepoCount ?? info.hibernatedRepoCount)}</span>
          <span class="tag tag-paused">已挂起会话：${info.userPausedCount}</span>
          ${report ? `<span class="tag">已中止测试：${report.cancelledTestRunCount}</span>` : ''}
          ${report ? `<span class="tag">已排空合并：${report.drainedMergeCount}</span>` : ''}
        </div>
        <span class="hibernate-safe-pill ${info.safeToShutdown ? 'is-safe' : 'is-unsafe'}">
          ${info.safeToShutdown ? '✓ 可安全关机' : '⚠ 暂不可关机'}
        </span>
      </div>
    `;

    const manualStopsHtml = info.manualStops.length > 0
      ? `
        <div class="hibernate-report-section is-warn">
          <div style="font-weight:700;color:var(--warn);margin-bottom:6px;">⚠ 需人工手动停止的会话（${info.manualStops.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            以下运行环境不支持远程无归档中断推理。为避免误归档，AgentBoard 已切入休眠并锁定队列，请在对应客户端中手动停止生成后再关机：
          </div>
          ${info.manualStops.map(item => `
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${item.taskId} ${esc(item.title)}</strong> <span class="tag">${esc(item.adapterName)}</span> <span class="tag">${esc(item.repoName)}</span></div>
                <div class="mono text-muted" style="font-size:11px;margin-top:3px;word-break:break-all;">会话 ID：${esc(item.sessionId)}</div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${esc(item.reason)}</div>
              </div>
              <button type="button" class="btn btn-xs hib-copy-sid-btn" data-sid="${esc(item.sessionId)}">复制会话 ID</button>
            </div>
          `).join('')}
        </div>
      `
      : '';

    const pendingMergesHtml = info.pendingMerges.length > 0
      ? `
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⛔ 仍在执行中的原子合并（${info.pendingMerges.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为防止破坏主分支或主目录完整性，未强行终止以下合并操作。请等待其完成后点击「重新检测状态」：
          </div>
          ${info.pendingMerges.map(item => `
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${item.taskId} ${esc(item.title || '合并中工单')}</strong> <span class="tag">${esc(item.repoName)}</span></div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${esc(item.message)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      `
      : '';

    const errorsHtml = info.errors.length > 0
      ? `
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⚠ 休眠过程异常（${info.errors.length}）</div>
          ${info.errors.map(e => `<div style="font-size:12px;margin-bottom:4px;">• ${esc(e)}</div>`).join('')}
        </div>
      `
      : '';

    const suspendedTasks = report?.suspendedTasks || [];
    const suspendedHtml = suspendedTasks.length > 0
      ? `
        <div class="hibernate-report-section">
          <div style="font-weight:600;margin-bottom:6px;">已挂起工单明细（${suspendedTasks.length}）</div>
          ${suspendedTasks.map(item => `
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div>
                  <strong>#${item.taskId} ${esc(item.title)}</strong>
                  <span class="tag">${esc(item.adapterName)}</span>
                  <span class="tag">${esc(item.vcsKind)}</span>
                  ${item.manualStopRequired
                    ? '<span class="tag tag-warn">待人工停止</span>'
                    : item.sessionInterrupted
                      ? '<span class="tag tag-ok">已中断推理</span>'
                      : '<span class="tag tag-paused">已休眠</span>'}
                </div>
                ${item.note ? `<div class="text-muted" style="font-size:11.5px;margin-top:2px;">${esc(item.note)}</div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      `
      : '';

    const emptySafeHtml = !manualStopsHtml && !pendingMergesHtml && !errorsHtml && !suspendedHtml
      ? '<div class="hibernate-report-section"><div class="text-muted" style="font-size:12px;">当前无待处理的异常或人工停止项。工作区、分支与备份已完整保留。</div></div>'
      : '';

    hibernateReportBodyEl.innerHTML = `
      ${metricsHtml}
      ${manualStopsHtml}
      ${pendingMergesHtml}
      ${errorsHtml}
      ${suspendedHtml}
      ${emptySafeHtml}
      <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
        <button type="button" id="hibModalRefreshBtn" class="btn btn-sm">刷新检测状态</button>
        ${(info.isHibernated || info.userPausedCount > 0)
          ? `<button type="button" id="hibModalResumeBtn" class="btn btn-primary btn-sm" ${hibernateActionBusy !== null ? 'disabled' : ''}>▶ 一键恢复全部</button>`
          : ''}
        <button type="button" id="hibModalCloseBtn" class="btn btn-sm">关闭</button>
      </div>
    `;

    hibernateReportBodyEl.querySelectorAll<HTMLButtonElement>('.hib-copy-sid-btn').forEach(btn => {
      btn.onclick = () => {
        const sid = btn.dataset.sid || '';
        if (sid) copyTextWithToast(sid, '已复制会话 ID');
      };
    });
    const modalRefreshBtn = hibernateReportBodyEl.querySelector<HTMLButtonElement>('#hibModalRefreshBtn');
    if (modalRefreshBtn) {
      modalRefreshBtn.onclick = () => {
        void syncHibernateStatus(false).then(() => renderHibernateReportModal());
      };
    }
    const modalResumeBtn = hibernateReportBodyEl.querySelector<HTMLButtonElement>('#hibModalResumeBtn');
    if (modalResumeBtn) {
      modalResumeBtn.onclick = () => {
        closeModal('hibernateReportModal');
        void handleResumeAll();
      };
    }
    const modalCloseBtn = hibernateReportBodyEl.querySelector<HTMLButtonElement>('#hibModalCloseBtn');
    if (modalCloseBtn) modalCloseBtn.onclick = () => closeModal('hibernateReportModal');
  }

  function openHibernateReportModal(): void {
    renderHibernateReportModal();
    openModal('hibernateReportModal');
  }

  registerModal({
    id: 'hibernateReportModal',
    onClose: () => closeModal('hibernateReportModal')
  });
  closeHibernateReportBtn.onclick = () => closeModal('hibernateReportModal');

  async function syncHibernateStatus(silent = true): Promise<HibernateStatusSnapshot | null> {
    if (hibernateStatusInFlight) return hibernateStatus;
    hibernateStatusInFlight = true;
    try {
      const next = await transport.getHibernateStatus({ scope: 'all' });
      hibernateStatus = next;
      lastHibernateReport = next.hibernateActive ? (next.lastSuspendReport ?? null) : null;
      renderHibernateControlsAndBanner();
      if (!silent) {
        const summary = getEffectiveHibernateSummary();
        showToast(
          next.hibernateActive
            ? (summary.safeToShutdown
                ? `休眠状态已刷新：已挂起 ${next.userPausedTaskCount} 个会话，当前可安全关机`
                : `休眠状态已刷新：暂不可关机（${summary.unsafeReasons.join('；') || '仍有待处理事项'}）`)
            : '休眠状态已刷新：当前处于正常运行状态'
        );
      }
      return next;
    } catch (err) {
      if (!silent) {
        showToast(`查询休眠状态失败：${(err as Error).message}`, { isError: true });
      }
      return null;
    } finally {
      hibernateStatusInFlight = false;
    }
  }

  async function handleHibernateAll(): Promise<void> {
    if (hibernateActionBusy) return;
    const confirmed = await confirmAction(
      '将冻结全部仓库派发与队列、等待在途原子合并安全落盘、中止运行中托管测试并挂起所有运行中的托管 AI 会话（工作区、分支与备份完整保留，支持电脑关机后恢复续跑）。确定立即一键休眠吗？',
      '💤 全局一键休眠',
      '确认休眠全部',
      false
    );
    if (!confirmed) return;

    hibernateActionBusy = 'suspend';
    renderHibernateControlsAndBanner();
    try {
      const report = await transport.hibernateAll({
        scope: 'all',
        reason: '用户点击顶栏一键休眠'
      });
      lastHibernateReport = report;
      await Promise.all([
        syncHibernateStatus(true),
        deps.onRefreshAll(false, true)
      ]);

      const hasActionableWarnings =
        (report.manualStopRequired?.length ?? 0) > 0
        || (report.pendingMerges?.length ?? 0) > 0
        || (report.errors?.length ?? 0) > 0;

      if (hasActionableWarnings || !report.safeToShutdown) {
        showToast(
          `已休眠 ${report.suspendedTaskCount} 个会话，存在 ${(report.manualStopRequired?.length ?? 0) + (report.pendingMerges?.length ?? 0)} 项待处理提醒`,
          { isError: false, durationMs: 5000 }
        );
        openHibernateReportModal();
      } else {
        const testPart = report.cancelledTestRunCount > 0 ? `、中止 ${report.cancelledTestRunCount} 个测试` : '';
        const mergePart = report.drainedMergeCount > 0 ? `、排空 ${report.drainedMergeCount} 个合并` : '';
        showToast(`💤 已全局休眠：挂起 ${report.suspendedTaskCount} 个会话${testPart}${mergePart}，当前可安全关机`, { durationMs: 5000 });
      }
    } catch (err) {
      showToast(`全局休眠失败：${(err as Error).message}`, { isError: true });
    } finally {
      hibernateActionBusy = null;
      renderHibernateControlsAndBanner();
    }
  }

  async function handleResumeAll(): Promise<void> {
    if (hibernateActionBusy) return;
    hibernateActionBusy = 'resume';
    renderHibernateControlsAndBanner();
    try {
      const report: ResumeOperationReport = await transport.resumeAll({
        scope: 'all',
        reason: '用户点击顶栏一键恢复'
      });
      lastHibernateReport = null;
      await Promise.all([
        syncHibernateStatus(true),
        deps.onRefreshAll(false, true)
      ]);
      const parts: string[] = [];
      if (report.resumedInPlaceCount > 0) parts.push(`原地续跑 ${report.resumedInPlaceCount}`);
      if (report.resumedFreshSessionCount > 0) parts.push(`新会话续跑 ${report.resumedFreshSessionCount}`);
      if (report.deferredByConcurrencyCount > 0) parts.push(`并发延后 ${report.deferredByConcurrencyCount}`);
      const detail = parts.length > 0 ? `（${parts.join('、')}）` : '';
      if (report.errors?.length > 0) {
        showToast(`已恢复 ${report.resumedRepoCount} 个仓库${detail}，但有 ${report.errors.length} 项错误：${report.errors[0]}`, { isError: true, durationMs: 6000 });
      } else {
        showToast(`▶ 已恢复 ${report.resumedRepoCount} 个仓库${detail}`, { durationMs: 4500 });
      }
    } catch (err) {
      showToast(`恢复休眠失败：${(err as Error).message}`, { isError: true });
    } finally {
      hibernateActionBusy = null;
      renderHibernateControlsAndBanner();
    }
  }

  hibernateBtn.onclick = () => {
    const info = getEffectiveHibernateSummary();
    if (info.isHibernated || info.userPausedCount > 0) {
      void handleResumeAll();
    } else {
      void handleHibernateAll();
    }
  };

  pauseDispatchBtn.onclick = () => {
    const boardState = deps.getBoardState();
    if (!hasActiveRepo(boardState)) return;
    const nextPaused = !boardState.snapshot.dispatchPaused;
    void deps.onToggleDispatchPaused(nextPaused).then(() => {
      showToast(nextPaused ? '已暂停自动派发新任务（不中断现有会话）' : '已恢复自动派发');
    }).catch(err => {
      showToast(`更新派发状态失败：${(err as Error).message}`);
    });
  };

  return {
    renderControlsAndBanner: renderHibernateControlsAndBanner,
    syncStatus: syncHibernateStatus,
    isTrackingActive: () => Boolean(hibernateStatus?.hibernateActive) || (hibernateStatus?.userPausedTaskCount ?? 0) > 0
  };
}
