import { hasActiveRepo, type ActiveView } from '../app/refreshController';
import type { BoardPayload, FilterState } from '../types';
import { buildFlatTagTree, confirmAction, esc, formatMsDuration, showToast } from '../utils';
import { svgIcon, type IconName } from '../utils/icons';
import {
  describeThemePreference,
  getResolvedTheme,
  getThemePreference,
  onThemeChange,
  setThemePreference,
  type ThemePreference
} from '../utils/theme';
import {
  positionPopover,
  renderQueuePopoverContent,
  renderResourcePopoverContent,
  type PopoverCallbacks
} from './queuePopover';
import { renderRepoSwitcherPopover } from './repoManagerModal';
import type { SystemLifecycleUiMode } from './systemModal';

export interface RepoSwitcherCallbacks {
  onSwitchRepo: (repoId: string) => Promise<void>;
  onOpenManager: (tab: 'repos' | 'user') => void;
}

export interface HeaderToolbarDeps {
  getBoardState: () => BoardPayload | null;
  getActiveView: () => ActiveView;
  filterState: FilterState;
  popoverCallbacks: PopoverCallbacks;
  repoSwitcherCallbacks: RepoSwitcherCallbacks;
  isUpdateReconnecting: () => boolean;
  getUpdateReconnectMessage: () => string;
  getSystemLifecycleMode: () => SystemLifecycleUiMode;
  getSystemLifecycleMessage: () => string;
  onRenderHibernateControlsAndBanner: () => void;
  onRenderBatchActionBar: () => void;
  onRenderFollowAgentPopover: () => void;
  onOpenUpdateModal: () => void;
  onOpenSystemModal: () => void;
  onReconnectSystem: () => Promise<void>;
  onOpenScheduleModal: (boardState: BoardPayload) => void;
  onOpenDetail: (taskId: number) => void;
  onOpenRepoManager: (boardState: BoardPayload | null, tab: 'repos' | 'user') => void;
  onTimelineThemeChanged: () => void;
  onRefreshAll: (silent?: boolean, forceRender?: boolean) => Promise<void>;
}

export interface HeaderToolbarController {
  closeAllPopovers(except?: HTMLElement): void;
  renderHeaderAndPopovers(): void;
  renderSystemAlertBar(warningSchedules: NonNullable<BoardPayload['snapshot']['scheduledTasks']>): void;
  resetFilterInputs(): void;
  hideCustomTimeWrap(): void;
  focusSearch(): void;
}

export function createHeaderToolbarController(deps: HeaderToolbarDeps): HeaderToolbarController {
  let lastSeenPerfEventId: string | null = null;
  let perfEventInitialized = false;
  let searchDebounceTimer: number | undefined;

  const systemAlertBarEl = document.getElementById('systemAlertBar')!;
  const repoPopoverEl = document.getElementById('repoPopover')!;
  const followAgentPopoverEl = document.getElementById('followAgentPopover')!;
  const queuePopoverEl = document.getElementById('queuePopover')!;
  const resourcePopoverEl = document.getElementById('resourcePopover')!;
  const toolsMenuPopoverEl = document.getElementById('toolsMenuPopover')!;
  const filterPopoverEl = document.getElementById('filterPopover')!;

  const repoBadgeBtn = document.getElementById('repoBadge')!;
  const followAgentBtn = document.getElementById('followAgentBtn')!;
  const viewSwitchEl = document.querySelector<HTMLElement>('.view-switch')!;
  const queuePillBtn = document.getElementById('queuePillBtn')!;
  const resourcePillBtn = document.getElementById('resourcePillBtn')!;
  const toolsMenuBtn = document.getElementById('toolsMenuBtn')!;
  const moreFilterBtn = document.getElementById('moreFilterBtn')!;
  const refreshBtn = document.getElementById('refreshBtn')!;
  const createBtn = document.getElementById('createBtn')!;
  const filterBarEl = document.querySelector<HTMLElement>('.filterbar')!;

  const filterTimePreset = document.getElementById('filterTimePreset') as HTMLSelectElement;
  const customTimeWrap = document.getElementById('customTimeWrap')!;
  const filterCustomFrom = document.getElementById('filterCustomFrom') as HTMLInputElement;
  const filterCustomTo = document.getElementById('filterCustomTo') as HTMLInputElement;
  const filterTerminalOnly = document.getElementById('filterTerminalOnly') as HTMLInputElement;
  const filterTagSelect = document.getElementById('filterTagSelect') as HTMLSelectElement;
  const filterIncludeChildTags = document.getElementById('filterIncludeChildTags') as HTMLInputElement;
  const filterSearch = document.getElementById('filterSearch') as HTMLInputElement;
  const filterCountBadge = document.getElementById('filterCountBadge')!;
  const clearFilterBtn = document.getElementById('clearFilterBtn')!;
  const activeFilterCountEl = document.getElementById('activeFilterCount')!;
  const archiveBoxBtn = document.getElementById('archiveBoxBtn')!;

  const initToolbarAndMenuIcons = () => {
    refreshBtn.innerHTML = `${svgIcon('refresh', 13)}<span>刷新</span>`;
    createBtn.innerHTML = `${svgIcon('plus', 13)}<span>新建</span>`;
    toolsMenuPopoverEl.querySelectorAll<HTMLElement>('[data-menu-icon]').forEach(el => {
      const iconName = el.dataset.menuIcon as IconName | undefined;
      if (iconName) {
        const text = el.textContent || '';
        el.innerHTML = `${svgIcon(iconName, 14)}<span>${esc(text)}</span>`;
      }
    });
    const themeIconMap: Record<ThemePreference, IconName> = {
      system: 'monitor',
      light: 'sun',
      dark: 'moon'
    };
    toolsMenuPopoverEl.querySelectorAll<HTMLButtonElement>('[data-theme-pref]').forEach(btn => {
      const pref = btn.dataset.themePref as ThemePreference;
      const text = btn.textContent || '';
      btn.innerHTML = `${svgIcon(themeIconMap[pref], 12)}<span>${esc(text)}</span>`;
    });
  };

  const updateThemeSegmentUi = () => {
    const pref = getThemePreference();
    const resolved = getResolvedTheme();
    toolsMenuPopoverEl.querySelectorAll<HTMLButtonElement>('[data-theme-pref]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.themePref === pref);
    });
    toolsMenuBtn.title = `外观主题（${describeThemePreference(pref, resolved)}）、调度管理、仓库与维护`;
  };

  initToolbarAndMenuIcons();
  updateThemeSegmentUi();
  onThemeChange(() => {
    updateThemeSegmentUi();
    deps.onTimelineThemeChanged();
  });
  toolsMenuPopoverEl.querySelectorAll<HTMLButtonElement>('[data-theme-pref]').forEach(btn => {
    btn.onclick = () => {
      const nextPref = btn.dataset.themePref as ThemePreference;
      const resolved = setThemePreference(nextPref);
      showToast(`已切换主题：${describeThemePreference(nextPref, resolved)}`);
    };
  });

  const closeAllPopovers = (except?: HTMLElement) => {
    for (const pop of [repoPopoverEl, followAgentPopoverEl, queuePopoverEl, resourcePopoverEl, toolsMenuPopoverEl, filterPopoverEl]) {
      if (pop !== except) pop.classList.add('hidden');
    }
  };

  const togglePopover = (
    panel: HTMLElement,
    anchor: HTMLElement,
    onOpen?: () => void,
    align: 'auto' | 'left' | 'right' = 'auto'
  ) => {
    const willOpen = panel.classList.contains('hidden');
    closeAllPopovers(panel);
    if (!willOpen) {
      panel.classList.add('hidden');
      return;
    }
    if (onOpen) onOpen();
    panel.classList.remove('hidden');
    positionPopover(panel, anchor, align);
  };

  repoBadgeBtn.onclick = (ev) => {
    ev.stopPropagation();
    togglePopover(repoPopoverEl, repoBadgeBtn, () => {
      const boardState = deps.getBoardState();
      if (boardState) renderRepoSwitcherPopover(repoPopoverEl, boardState, deps.repoSwitcherCallbacks);
    }, 'left');
  };
  followAgentBtn.onclick = (ev) => {
    ev.stopPropagation();
    togglePopover(followAgentPopoverEl, followAgentBtn, () => {
      deps.onRenderFollowAgentPopover();
    }, 'right');
  };
  queuePillBtn.onclick = (ev) => {
    ev.stopPropagation();
    const boardState = deps.getBoardState();
    if (!hasActiveRepo(boardState)) {
      deps.onOpenRepoManager(boardState, 'repos');
      return;
    }
    togglePopover(queuePopoverEl, queuePillBtn, () => {
      const latest = deps.getBoardState();
      if (latest) renderQueuePopoverContent(queuePopoverEl, latest, deps.popoverCallbacks);
    }, 'right');
  };
  resourcePillBtn.onclick = (ev) => {
    ev.stopPropagation();
    togglePopover(resourcePopoverEl, resourcePillBtn, () => {
      const boardState = deps.getBoardState();
      if (boardState) renderResourcePopoverContent(resourcePopoverEl, boardState, deps.popoverCallbacks);
    }, 'right');
  };
  toolsMenuBtn.onclick = (ev) => {
    ev.stopPropagation();
    togglePopover(toolsMenuPopoverEl, toolsMenuBtn, undefined, 'right');
  };
  moreFilterBtn.onclick = (ev) => {
    ev.stopPropagation();
    togglePopover(filterPopoverEl, moreFilterBtn, undefined, 'left');
  };

  window.addEventListener('resize', () => closeAllPopovers());

  document.addEventListener('click', (ev) => {
    const target = ev.target as HTMLElement;
    if (
      !repoPopoverEl.contains(target) &&
      !followAgentPopoverEl.contains(target) &&
      !queuePopoverEl.contains(target) &&
      !resourcePopoverEl.contains(target) &&
      !toolsMenuPopoverEl.contains(target) &&
      !filterPopoverEl.contains(target)
    ) {
      closeAllPopovers();
    }
  });

  // 筛选交互
  const { filterState } = deps;
  filterTimePreset.onchange = () => {
    filterState.timePreset = filterTimePreset.value as FilterState['timePreset'];
    customTimeWrap.classList.toggle('hidden', filterState.timePreset !== 'custom');
    void deps.onRefreshAll(false, true);
  };
  filterCustomFrom.onchange = () => { filterState.customFrom = filterCustomFrom.value; void deps.onRefreshAll(false, true); };
  filterCustomTo.onchange = () => { filterState.customTo = filterCustomTo.value; void deps.onRefreshAll(false, true); };
  filterTerminalOnly.onchange = () => { filterState.filterTerminalOnly = filterTerminalOnly.checked; void deps.onRefreshAll(false, true); };
  filterTagSelect.onchange = () => {
    filterState.selectedTagId = filterTagSelect.value ? Number(filterTagSelect.value) : null;
    void deps.onRefreshAll(false, true);
  };
  filterIncludeChildTags.onchange = () => { filterState.includeChildTags = filterIncludeChildTags.checked; void deps.onRefreshAll(false, true); };
  filterSearch.oninput = () => {
    filterState.search = filterSearch.value;
    window.clearTimeout(searchDebounceTimer);
    searchDebounceTimer = window.setTimeout(() => { void deps.onRefreshAll(true, true); }, 250);
  };
  clearFilterBtn.onclick = () => {
    filterState.timePreset = 'all';
    filterState.customFrom = '';
    filterState.customTo = '';
    filterState.filterTerminalOnly = true;
    filterState.search = '';
    filterState.selectedTagId = null;
    filterState.includeChildTags = true;
    filterTimePreset.value = 'all';
    customTimeWrap.classList.add('hidden');
    filterCustomFrom.value = '';
    filterCustomTo.value = '';
    filterTerminalOnly.checked = true;
    filterTagSelect.value = '';
    filterIncludeChildTags.checked = true;
    filterSearch.value = '';
    void deps.onRefreshAll(false, true);
  };

  function renderSystemAlertBar(warningSchedules: NonNullable<BoardPayload['snapshot']['scheduledTasks']>): void {
    if (deps.isUpdateReconnecting()) {
      systemAlertBarEl.classList.add('is-reconnecting');
      systemAlertBarEl.classList.remove('hidden');
      systemAlertBarEl.innerHTML = `
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${svgIcon('refresh', 12)}<span>${esc(deps.getUpdateReconnectMessage() || '新版服务正在重启，预计 2~10 秒自动重连...')}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;
      const openUpdBtn = systemAlertBarEl.querySelector<HTMLButtonElement>('#alertOpenUpdateModalBtn');
      if (openUpdBtn) openUpdBtn.onclick = () => deps.onOpenUpdateModal();
      return;
    }

    const lifecycleMode = deps.getSystemLifecycleMode();
    if (lifecycleMode === 'restarting') {
      systemAlertBarEl.classList.add('is-reconnecting');
      systemAlertBarEl.classList.remove('hidden');
      systemAlertBarEl.innerHTML = `
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${svgIcon('refresh', 12)}<span>${esc(deps.getSystemLifecycleMessage() || 'AgentBoard 服务正在重启，预计 2~10 秒自动重连...')}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;
      const openSysBtn = systemAlertBarEl.querySelector<HTMLButtonElement>('#alertOpenSystemModalBtn');
      if (openSysBtn) openSysBtn.onclick = () => deps.onOpenSystemModal();
      return;
    }

    if (lifecycleMode === 'stopped') {
      systemAlertBarEl.classList.remove('is-reconnecting');
      systemAlertBarEl.classList.remove('hidden');
      systemAlertBarEl.innerHTML = `
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${svgIcon('power', 12)}<span>${esc(deps.getSystemLifecycleMessage() || 'AgentBoard 后台服务已关闭，自动同步已暂停。')}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;
      const openSysBtn = systemAlertBarEl.querySelector<HTMLButtonElement>('#alertOpenSystemModalBtn');
      if (openSysBtn) openSysBtn.onclick = () => deps.onOpenSystemModal();
      const reconnectBtn = systemAlertBarEl.querySelector<HTMLButtonElement>('#alertReconnectSystemBtn');
      if (reconnectBtn) reconnectBtn.onclick = () => { void deps.onReconnectSystem(); };
      return;
    }

    systemAlertBarEl.classList.remove('is-reconnecting');
    const boardState = deps.getBoardState();
    if (!boardState || !hasActiveRepo(boardState)) {
      systemAlertBarEl.classList.add('hidden');
      systemAlertBarEl.innerHTML = '';
      return;
    }
    const { snapshot } = boardState;
    const chips: string[] = [];

    const isQueuesPaused = Boolean(snapshot.queuesPaused || boardState.mergeQueue?.queuesPaused || boardState.testQueue?.queuesPaused);
    if (isQueuesPaused && !snapshot.hibernateActive) {
      chips.push(`
        <button type="button" class="alert-chip alert-chip-warn" id="alertResumeQueuesBtn" title="点击立即恢复当前仓库的合并与测试队列">
          ${svgIcon('pause', 12)}<span>合并与测试队列已暂停（点击恢复）</span>
        </button>
      `);
    }

    if (snapshot.mergeLockTaskId) {
      chips.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${snapshot.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${svgIcon('lock', 12)}<span>合并独占中 #${snapshot.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);
    }

    for (const sch of warningSchedules) {
      chips.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${sch.lastTaskId || 0}" title="${esc(sch.overlapWarningMessage || '')}">
          ${svgIcon('alert', 12)}<span>定时「${esc(sch.name)}」阻塞（跳 ${sch.skippedCount} 次）</span>
        </button>
      `);
    }

    const staleIds = snapshot.staleSessionTaskIds || [];
    if (staleIds.length > 0) {
      chips.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${staleIds[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${svgIcon('alert', 12)}<span>${staleIds.length} 个会话空闲疑卡住（#${staleIds.slice(0, 3).join(', #')}${staleIds.length > 3 ? '…' : ''}）</span>
        </button>
      `);
    }

    if (chips.length === 0) {
      systemAlertBarEl.classList.add('hidden');
      systemAlertBarEl.innerHTML = '';
      return;
    }

    systemAlertBarEl.classList.remove('hidden');
    systemAlertBarEl.innerHTML = `
      <div class="alert-strip-items">${chips.join('')}</div>
      ${warningSchedules.length > 0 ? '<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>' : ''}
    `;

    const resumeQueuesAlertBtn = systemAlertBarEl.querySelector<HTMLButtonElement>('#alertResumeQueuesBtn');
    if (resumeQueuesAlertBtn) {
      resumeQueuesAlertBtn.onclick = () => {
        void deps.popoverCallbacks.onUpdateRuntime(undefined, undefined, undefined, undefined, undefined, false);
      };
    }

    systemAlertBarEl.querySelectorAll<HTMLButtonElement>('[data-alert-unlock-lock]').forEach(btn => {
      btn.onclick = () => {
        const lockedId = Number(btn.dataset.alertUnlockLock);
        void (async () => {
          const ok = await confirmAction(
            `确定手动解除工单 #${lockedId} 的合并独占锁，放行其他排队工单合入吗？`,
            '解除合并独占锁',
            '确认解除'
          );
          if (!ok) return;
          void deps.popoverCallbacks.onUpdateRuntime(undefined, undefined, undefined, undefined, true);
        })();
      };
    });

    systemAlertBarEl.querySelectorAll<HTMLButtonElement>('[data-alert-schedule-task]').forEach(btn => {
      btn.onclick = () => {
        const tid = Number(btn.dataset.alertScheduleTask);
        if (tid > 0) deps.onOpenDetail(tid);
        else {
          const latest = deps.getBoardState();
          if (latest) deps.onOpenScheduleModal(latest);
        }
      };
    });

    systemAlertBarEl.querySelectorAll<HTMLButtonElement>('[data-alert-jump-task]').forEach(btn => {
      btn.onclick = () => { deps.onOpenDetail(Number(btn.dataset.alertJumpTask)); };
    });

    const openSchBtn = systemAlertBarEl.querySelector<HTMLButtonElement>('#alertOpenScheduleBtn');
    if (openSchBtn) {
      openSchBtn.onclick = () => {
        const latest = deps.getBoardState();
        if (latest) deps.onOpenScheduleModal(latest);
      };
    }
  }

  function renderHeaderAndPopovers(): void {
    const boardState = deps.getBoardState();
    if (!boardState) return;
    const activeView = deps.getActiveView();
    const repos = boardState.repositories || [];
    const repoMetaEl = document.getElementById('menuRepoMgrMeta');
    if (repoMetaEl) {
      repoMetaEl.textContent = repos.length > 0 ? `${repos.length} 仓库` : '未添加';
    }

    const perfMetaEl = document.getElementById('menuPerfPlanMeta');
    if (perfMetaEl) {
      const perf = boardState.performancePlan;
      if (!perf) {
        perfMetaEl.textContent = '';
      } else if (!perf.enabled) {
        perfMetaEl.textContent = '已停用';
      } else if (perf.nextTrigger) {
        perfMetaEl.textContent = `下次 ${perf.nextTrigger.displayText}`;
      } else {
        perfMetaEl.textContent = (perf.presets || []).length > 0 ? `${perf.presets.length} 预设` : '';
      }
    }

    if (!hasActiveRepo(boardState)) {
      repoBadgeBtn.textContent = repos.length > 0 ? `选择仓库 (${repos.length}) ▾` : '+ 添加 / 新建仓库 ▾';
      // 零仓库模式下保持视图切换栏可见，允许直接进入工作流 Studio 编辑全局/内置流程与运行 session_local
      viewSwitchEl.classList.remove('hidden');
      filterBarEl.classList.add('hidden');
      document.getElementById('viewBoardBtn')!.classList.toggle('active', activeView === 'board');
      document.getElementById('viewTimelineBtn')!.classList.toggle('active', activeView === 'timeline');
      document.getElementById('viewWorkflowsBtn')!.classList.toggle('active', activeView === 'workflows');
      if (deps.isUpdateReconnecting() || deps.getSystemLifecycleMode() !== 'normal') {
        renderSystemAlertBar([]);
      } else {
        systemAlertBarEl.classList.add('hidden');
      }
      document.getElementById('slotLiveDot')!.className = 'live-dot';
      const readyCount = (boardState.adapters || []).filter(a => a.isAvailable).length;
      document.getElementById('resourcePillText')!.textContent = `运行环境 ${readyCount}/${(boardState.adapters || []).length}`;
      document.getElementById('queueLiveDot')!.className = 'live-dot';
      document.getElementById('queuePillText')!.textContent = '无仓库';
      queuePillBtn.classList.remove('is-active', 'is-test-running', 'is-warn');
      document.getElementById('pauseDispatchBtn')!.classList.add('hidden');
      document.getElementById('createBtn')!.classList.add('hidden');
      document.getElementById('menuScheduleMeta')!.textContent = '';
      document.getElementById('toolsAlertBadge')!.classList.add('hidden');
      archiveBoxBtn.textContent = '已归档 (0)';
      archiveBoxBtn.classList.add('hidden');
      deps.onRenderHibernateControlsAndBanner();
      if (!resourcePopoverEl.classList.contains('hidden')) {
        renderResourcePopoverContent(resourcePopoverEl, boardState, deps.popoverCallbacks);
      }
      if (!repoPopoverEl.classList.contains('hidden')) {
        renderRepoSwitcherPopover(repoPopoverEl, boardState, deps.repoSwitcherCallbacks);
      }
      return;
    }

    viewSwitchEl.classList.remove('hidden');
    filterBarEl.classList.toggle('hidden', activeView === 'workflows');
    document.getElementById('createBtn')!.classList.remove('hidden');

    const { snapshot, testQueue, mergeQueue } = boardState;

    repoBadgeBtn.textContent = `${snapshot.repositoryName} · ${snapshot.baseBranch} ▾`;

    // 资源态势胶囊
    const totalCores = Math.max(1, snapshot.totalLogicalProcessors ?? 16);
    const configuredCores = snapshot.testMaxCpuCores ?? 0;
    const coresShort = configuredCores > 0 && configuredCores < totalCores ? `${configuredCores}核` : '满核';
    const slotDot = document.getElementById('slotLiveDot')!;
    slotDot.className = snapshot.dispatchPaused
      ? 'live-dot is-warn'
      : snapshot.activeSlotCount > 0
        ? 'live-dot is-run'
        : 'live-dot';
    const cpuPct = boardState.performancePlan?.currentMaxCpuPerformancePercent;
    const cpuShort = cpuPct !== null && cpuPct !== undefined && cpuPct < 100 ? ` · CPU ${cpuPct}%` : '';
    document.getElementById('resourcePillText')!.textContent = `槽位 ${snapshot.activeSlotCount}/${snapshot.maxConcurrency} · ${coresShort}${cpuShort}`;

    const latestPerfEvent = boardState.performancePlan?.recentEvents?.[0];
    if (!perfEventInitialized) {
      perfEventInitialized = true;
      lastSeenPerfEventId = latestPerfEvent?.eventId || null;
    } else if (latestPerfEvent && latestPerfEvent.eventId !== lastSeenPerfEventId) {
      lastSeenPerfEventId = latestPerfEvent.eventId;
      if (latestPerfEvent.triggerSource === 'schedule') {
        showToast(`性能计划已自动触发「${latestPerfEvent.presetName}」：${latestPerfEvent.summary}`);
      }
    }

    // 测试/合并队列实况胶囊
    const activeMerge = mergeQueue?.active;
    const queuedMerges = mergeQueue?.queued?.length ?? 0;
    const runningTests = testQueue?.running || [];
    const queuedTests = testQueue?.queued?.length ?? 0;
    const queueDot = document.getElementById('queueLiveDot')!;
    const queueTextEl = document.getElementById('queuePillText')!;

    queuePillBtn.classList.remove('is-active', 'is-test-running', 'is-warn');
    const isQueuesPaused = Boolean(snapshot.queuesPaused || mergeQueue?.queuesPaused || testQueue?.queuesPaused);
    if (activeMerge) {
      queuePillBtn.classList.add('is-active');
      queueDot.className = 'live-dot is-merge';
      const extraCount = queuedMerges + queuedTests;
      queueTextEl.textContent = `合入 #${activeMerge.taskId} ${activeMerge.stageLabel}${extraCount > 0 ? ` (+${extraCount})` : ''}`;
    } else if (runningTests.length > 0) {
      queuePillBtn.classList.add('is-test-running');
      queueDot.className = 'live-dot is-test';
      const first = runningTests[0];
      const stepPart = (first.totalStepCount || 0) > 0
        ? ` ${Math.min(first.currentStepIndex || (first.completedStepCount || 0) + 1, first.totalStepCount!)}/${first.totalStepCount}`
        : '';
      const remPart = first.estimatedRemainingMs ? ` ~${formatMsDuration(first.estimatedRemainingMs)}` : '';
      const extraCount = Math.max(0, runningTests.length - 1) + queuedTests + queuedMerges;
      queueTextEl.textContent = `测试 #${first.taskId}${stepPart}${remPart}${extraCount > 0 ? ` (+${extraCount})` : ''}`;
    } else if (isQueuesPaused && !snapshot.hibernateActive) {
      queuePillBtn.classList.add('is-warn');
      queueDot.className = 'live-dot is-warn';
      const pendingCount = queuedMerges + queuedTests;
      queueTextEl.textContent = pendingCount > 0 ? `队列已暂停 (${pendingCount})` : '队列已暂停';
    } else if (queuedMerges > 0 || queuedTests > 0) {
      queuePillBtn.classList.add('is-warn');
      queueDot.className = 'live-dot is-warn';
      queueTextEl.textContent = `队列等待 ${queuedMerges + queuedTests}`;
    } else {
      queueDot.className = 'live-dot';
      queueTextEl.textContent = '验证空闲';
    }

    deps.onRenderHibernateControlsAndBanner();

    // 定时任务告警 + 工具菜单小红点
    const schedules = snapshot.scheduledTasks || [];
    const warningSchedules = schedules.filter(s => s.hasOverlapWarning);
    const enabledSchedules = schedules.filter(s => s.enabled).length;
    document.getElementById('menuScheduleMeta')!.textContent = warningSchedules.length > 0
      ? `⚠ ${warningSchedules.length} 告警`
      : enabledSchedules > 0 ? `${enabledSchedules} 启用` : '';
    const toolsBadge = document.getElementById('toolsAlertBadge')!;
    if (warningSchedules.length > 0) {
      toolsBadge.textContent = String(warningSchedules.length);
      toolsBadge.classList.remove('hidden');
    } else {
      toolsBadge.classList.add('hidden');
    }

    // 已归档计数（看板视图显示跳转按钮，时间线视图由内部控件控制归档）
    const archivedCount = snapshot.archivedTaskCount ?? 0;
    archiveBoxBtn.textContent = `已归档 (${archivedCount})`;
    archiveBoxBtn.classList.toggle('hidden', activeView !== 'board');

    // 标签下拉与活跃筛选指示
    const flatTags = buildFlatTagTree(snapshot.tags || []);
    const currentSelected = filterState.selectedTagId !== null ? String(filterState.selectedTagId) : '';
    filterTagSelect.innerHTML = [
      '<option value="">全部标签</option>',
      ...flatTags.map(n => `<option value="${n.tag.id}">${'　'.repeat(n.depth)}${esc(n.tag.name)}</option>`)
    ].join('');
    filterTagSelect.value = currentSelected;

    let extraFilterCount = 0;
    if (filterState.timePreset !== 'all') extraFilterCount++;
    if (!filterState.filterTerminalOnly) extraFilterCount++;
    if (!filterState.includeChildTags) extraFilterCount++;
    activeFilterCountEl.textContent = String(extraFilterCount);
    activeFilterCountEl.classList.toggle('hidden', extraFilterCount === 0);

    const hasAnyFilter = extraFilterCount > 0 || Boolean(filterState.search.trim()) || filterState.selectedTagId !== null;
    clearFilterBtn.classList.toggle('hidden', !hasAnyFilter);

    const snapshotTasks = Array.isArray(snapshot.tasks) ? snapshot.tasks : [];
    const activeTotal = snapshot.activeTotalTaskCount ?? snapshotTasks.filter(t => !t.isArchived).length;
    const visibleActiveCount = snapshotTasks.filter(t => !t.isArchived).length;
    filterCountBadge.textContent = visibleActiveCount === activeTotal
      ? `活跃 ${activeTotal} 条`
      : `显示 ${visibleActiveCount} / ${activeTotal} 条`;

    document.getElementById('viewBoardBtn')!.classList.toggle('active', activeView === 'board');
    document.getElementById('viewTimelineBtn')!.classList.toggle('active', activeView === 'timeline');
    document.getElementById('viewWorkflowsBtn')!.classList.toggle('active', activeView === 'workflows');

    renderSystemAlertBar(warningSchedules);
    deps.onRenderBatchActionBar();

    if (!queuePopoverEl.classList.contains('hidden')) {
      renderQueuePopoverContent(queuePopoverEl, boardState, deps.popoverCallbacks);
    }
    if (!resourcePopoverEl.classList.contains('hidden')) {
      renderResourcePopoverContent(resourcePopoverEl, boardState, deps.popoverCallbacks);
    }
    if (!repoPopoverEl.classList.contains('hidden')) {
      renderRepoSwitcherPopover(repoPopoverEl, boardState, deps.repoSwitcherCallbacks);
    }
  }

  return {
    closeAllPopovers,
    renderHeaderAndPopovers,
    renderSystemAlertBar,
    resetFilterInputs() {
      filterTagSelect.value = '';
      filterSearch.value = '';
    },
    hideCustomTimeWrap() {
      filterTimePreset.value = 'all';
      customTimeWrap.classList.add('hidden');
    },
    focusSearch() {
      filterSearch.focus();
      filterSearch.select();
    }
  };
}
