import { createArchiveDrawer } from './components/archiveDrawer';
import { renderDetailDrawer, resetDetailDrawerState } from './components/detailDrawer';
import { createDocViewerModal } from './components/docViewerModal';
import { startLiveClock, tickLiveClock } from './components/liveClock';
import { createLogViewerModal } from './components/logViewerModal';
import { createMaintenanceModal } from './components/maintenanceModal';
import { renderPerformancePlanModal, type PerformancePlanModalCallbacks } from './components/performancePlanModal';
import { positionPopover, renderQueuePopoverContent, renderResourcePopoverContent } from './components/queuePopover';
import { createRepoManagerModal, renderRepoSwitcherPopover, renderZeroRepoEmptyView } from './components/repoManagerModal';
import { createScheduleModal } from './components/scheduleModal';
import { createTagManagerModal } from './components/tagManagerModal';
import { createTaskModal } from './components/taskModal';
import type { BoardTransport } from './transport';
import type { BoardPayload, FilterState, TaskItem, TimelineReport } from './types';
import { buildFilterParams, buildFlatTagTree, confirmAction, esc, formatMsDuration, showToast } from './utils';
import { renderBoardView } from './views/boardView';
import { renderTimelineView } from './views/timelineView';
import { renderTreeView } from './views/treeView';

type ActiveView = 'board' | 'tree' | 'timeline';

export function mountBoardApp(transport: BoardTransport): void {
  let boardState: BoardPayload | null = null;
  let timelineReport: TimelineReport | null = null;
  let selectedTaskId: number | null = null;
  let activeView: ActiveView = 'board';
  let activeMobileTab = 'attention';
  let mobileTabInitialized = false;
  let doneColumnCollapsed = false;
  let cancelledExpanded = false;
  let timelineIncludeArchived = false;
  let refreshInFlight = false;
  let searchDebounceTimer: number | undefined;
  let lastBoardSignature = '';
  let lastTimelineSignature = '';
  let lastSeenPerfEventId: string | null = null;
  let perfEventInitialized = false;

  const filterState: FilterState = {
    timePreset: 'all',
    customFrom: '',
    customTo: '',
    filterTerminalOnly: true,
    search: '',
    selectedTagId: null,
    includeChildTags: true,
    includeArchived: false
  };

  const mainEl = document.getElementById('mainContent')!;
  const filterTabsEl = document.getElementById('filterTabs')!;
  const systemAlertBarEl = document.getElementById('systemAlertBar')!;

  const repoPopoverEl = document.getElementById('repoPopover')!;
  const queuePopoverEl = document.getElementById('queuePopover')!;
  const resourcePopoverEl = document.getElementById('resourcePopover')!;
  const toolsMenuPopoverEl = document.getElementById('toolsMenuPopover')!;
  const filterPopoverEl = document.getElementById('filterPopover')!;

  const repoBadgeBtn = document.getElementById('repoBadge')!;
  const viewSwitchEl = document.querySelector<HTMLElement>('.view-switch')!;
  const queuePillBtn = document.getElementById('queuePillBtn')!;
  const resourcePillBtn = document.getElementById('resourcePillBtn')!;
  const toolsMenuBtn = document.getElementById('toolsMenuBtn')!;
  const moreFilterBtn = document.getElementById('moreFilterBtn')!;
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

  startLiveClock();

  const closeAllPopovers = (except?: HTMLElement) => {
    for (const pop of [repoPopoverEl, queuePopoverEl, resourcePopoverEl, toolsMenuPopoverEl, filterPopoverEl]) {
      if (pop !== except) pop.classList.add('hidden');
    }
  };

  const resetViewStateForRepositoryChange = () => {
    closeDetailDrawer();
    archiveDrawer.close();
    filterState.selectedTagId = null;
    filterState.search = '';
    filterTagSelect.value = '';
    filterSearch.value = '';
    mobileTabInitialized = false;
    timelineReport = null;
    lastBoardSignature = '';
    lastTimelineSignature = '';
  };

  const repoManagerModal = createRepoManagerModal(transport, {
    onRepositoryChanged: async () => {
      resetViewStateForRepositoryChange();
      await refreshAll(false, true);
    },
    onUserConfigUpdated: async () => {
      await refreshAll(false, true);
    }
  });

  const closeDetailDrawer = () => {
    selectedTaskId = null;
    resetDetailDrawerState();
    document.getElementById('detailDrawer')!.classList.add('hidden');
  };

  const taskModal = createTaskModal(transport, async () => {
    await refreshAll(false, true);
  });

  const tagManager = createTagManagerModal(transport, async () => {
    await refreshAll(false, true);
  });

  const maintenanceModal = createMaintenanceModal(transport, async () => {
    await refreshAll(false, true);
  });

  const docViewer = createDocViewerModal(transport);
  const logViewer = createLogViewerModal(transport);

  const scheduleModal = createScheduleModal(
    transport,
    async () => {
      await refreshAll(false, true);
    },
    (taskId) => {
      void openDetail(taskId, false);
    }
  );

  const archiveDrawer = createArchiveDrawer(transport, {
    onSelectTask: (taskId) => { void openDetail(taskId, false); },
    onBoardChanged: async () => { await refreshAll(false, true); }
  });

  const popoverCallbacks = {
    onSelectTask: (taskId: number) => { void openDetail(taskId, false); },
    onUpdateRuntime: async (
      dispatchPaused?: boolean,
      maxConcurrency?: number,
      maxConcurrentTestRuns?: number,
      testMaxCpuCores?: number,
      clearMergeLock?: boolean
    ) => {
      try {
        await transport.updateRuntime(dispatchPaused, maxConcurrency, maxConcurrentTestRuns, testMaxCpuCores, clearMergeLock);
        if (clearMergeLock) showToast('已手动解除合并独占锁');
        await refreshAll(false, true);
      } catch (err) {
        showToast(`更新运行配置失败：${(err as Error).message}`);
      }
    },
    onProbeAntigravity: async () => {
      try {
        const res = await transport.probeAntigravity();
        showToast(res.message || (res.connected ? 'Antigravity 连接正常' : 'Antigravity 未连接'));
        await refreshAll(false, true);
        return res;
      } catch (err) {
        showToast(`检测 Antigravity 连接失败：${(err as Error).message}`);
        return null;
      }
    },
    onConnectAntigravity: async (payload: { lsAddress: string; csrfToken: string; projectId?: string }) => {
      try {
        const res = await transport.connectAntigravity(payload);
        showToast(res.message || (res.connected ? 'Antigravity 已连接' : 'Antigravity 连接失败'));
        if (res.connected) {
          await refreshAll(false, true);
        }
        return res;
      } catch (err) {
        showToast(`连接 Antigravity 失败：${(err as Error).message}`);
        return null;
      }
    },
    onProbeAdapter: async (adapterName: string) => {
      try {
        const res = await transport.probeAdapter(adapterName);
        const fallback = res.connected ? `${adapterName} 连接正常` : `${adapterName} 未连接`;
        const synced = typeof res.syncedModelCount === 'number' && res.syncedModelCount > 0
          ? `（已同步 ${res.syncedModelCount} 个模型）`
          : '';
        showToast(`${res.message || fallback}${synced}`);
        await refreshAll(false, true);
        return res;
      } catch (err) {
        showToast(`检测 ${adapterName} 连接失败：${(err as Error).message}`);
        return null;
      }
    },
    onRefreshAdapterModels: async (adapterName: string) => {
      try {
        const res = await transport.refreshAdapterModels(adapterName);
        const count = res.models?.length ?? 0;
        showToast(`已刷新 ${res.adapterName || adapterName} 模型列表（共 ${count} 个模型）`);
        await refreshAll(false, true);
        return res;
      } catch (err) {
        showToast(`刷新 ${adapterName} 模型失败：${(err as Error).message}`);
        return null;
      }
    },
    onApplyPerformancePreset: async (presetId: string) => {
      try {
        const res = await transport.applyPerformancePreset(presetId, false);
        showToast(
          res.record.succeeded
            ? `已应用性能预设「${res.record.presetName}」：${res.record.summary}`
            : `预设「${res.record.presetName}」部分失败：${res.record.errorMessage || res.record.summary}`
        );
        await refreshAll(false, true);
      } catch (err) {
        showToast(`应用性能预设失败：${(err as Error).message}`);
      }
    },
    onOpenPerformancePlanModal: () => {
      closeAllPopovers();
      void openPerformancePlanModal();
    },
    onShowToast: (msg: string) => {
      showToast(msg);
    }
  };

  const perfPlanCallbacks: PerformancePlanModalCallbacks = {
    onRefresh: () => transport.getPerformancePlans(),
    onSetEnabled: async (enabled) => {
      const next = await transport.setPerformancePlanEnabled(enabled);
      await refreshAll(true, true);
      return next;
    },
    onSavePreset: async (preset) => {
      const res = await transport.savePerformancePreset(preset);
      await refreshAll(true, true);
      return res.snapshot;
    },
    onDeletePreset: async (presetId) => {
      const next = await transport.deletePerformancePreset(presetId);
      await refreshAll(true, true);
      return next;
    },
    onApplyPreset: async (presetId, notify) => {
      const res = await transport.applyPerformancePreset(presetId, notify);
      await refreshAll(true, true);
      return res;
    },
    onSaveRule: async (rule) => {
      const res = await transport.savePerformanceRule(rule);
      await refreshAll(true, true);
      return res.snapshot;
    },
    onDeleteRule: async (ruleId) => {
      const next = await transport.deletePerformanceRule(ruleId);
      await refreshAll(true, true);
      return next;
    },
    onToggleRule: async (ruleId, enabled) => {
      const res = await transport.togglePerformanceRule(ruleId, enabled);
      await refreshAll(true, true);
      return res.snapshot;
    },
    onApplyTemplate: async (replaceExisting) => {
      const next = await transport.applyPerformanceTemplate(replaceExisting);
      await refreshAll(true, true);
      return next;
    },
    onConfirm: (title, message, okText = '确定', danger = false) => confirmAction(message, title, okText, danger),
    onShowToast: (msg) => showToast(msg)
  };

  async function openPerformancePlanModal(): Promise<void> {
    const modal = document.getElementById('perfPlanModal')!;
    modal.classList.remove('hidden');
    if (boardState?.performancePlan) {
      renderPerformancePlanModal(boardState.performancePlan, perfPlanCallbacks);
    }
    try {
      const latest = await transport.getPerformancePlans();
      renderPerformancePlanModal(latest, perfPlanCallbacks);
    } catch (err) {
      showToast(`加载性能计划失败：${(err as Error).message}`);
    }
  }

  function openFastForwardModal(): void {
    if (!boardState || !boardState.snapshot) {
      showToast('请先添加或选择一个 Git 仓库');
      return;
    }
    const modal = document.getElementById('fastForwardModal')!;
    const hint = document.getElementById('fastForwardTargetHint');
    if (hint) {
      hint.textContent = `目标仓库：${boardState.snapshot.repositoryName} · 本地分支：${boardState.snapshot.baseBranch}`;
    }
    (document.getElementById('fastForwardCleanUntracked') as HTMLInputElement).checked = false;
    modal.classList.remove('hidden');
  }

  function computeBoardSignature(payload: BoardPayload): string {
    const restSnapshot = payload.snapshot
      ? (() => {
        const { generatedAtUtc: _ignored, ...rest } = payload.snapshot;
        return rest;
      })()
      : null;
    return JSON.stringify({
      hasActiveRepository: payload.hasActiveRepository !== false && Boolean(payload.snapshot),
      activeRepositoryId: payload.activeRepositoryId ?? null,
      repositories: payload.repositories ?? [],
      userConfig: payload.userConfig ?? null,
      snapshot: restSnapshot,
      adapters: payload.adapters,
      modelsByAdapter: payload.modelsByAdapter,
      connectedWaiterTaskIds: payload.connectedWaiterTaskIds,
      connectedCollabWaiterTaskIds: payload.connectedCollabWaiterTaskIds,
      connectedMergeWaiterTaskIds: payload.connectedMergeWaiterTaskIds,
      pendingMergeRetryTaskIds: payload.pendingMergeRetryTaskIds,
      testQueue: payload.testQueue,
      mergeQueue: payload.mergeQueue,
      performancePlan: payload.performancePlan
    });
  }

  function renderErrorState(title: string, detail: string): void {
    if (boardState) {
      showToast(`${title}：${detail}`);
      return;
    }
    mainEl.className = 'tree-page';
    mainEl.innerHTML = `
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${esc(title)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${esc(detail)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;
    const btn = document.getElementById('retryBootBtn');
    if (btn) btn.onclick = () => { void refreshAll(false, true); };
  }

  function hasActiveRepo(state: BoardPayload | null): state is BoardPayload {
    return Boolean(state && state.hasActiveRepository !== false && state.snapshot);
  }

  function renderHeaderAndPopovers(): void {
    if (!boardState) return;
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
        perfMetaEl.textContent = perf.presets.length > 0 ? `${perf.presets.length} 预设` : '';
      }
    }

    if (!hasActiveRepo(boardState)) {
      repoBadgeBtn.textContent = repos.length > 0 ? `选择仓库 (${repos.length}) ▾` : '+ 添加 / 新建仓库 ▾';
      viewSwitchEl.classList.add('hidden');
      filterBarEl.classList.add('hidden');
      systemAlertBarEl.classList.add('hidden');
      document.getElementById('slotLiveDot')!.className = 'live-dot';
      const readyCount = (boardState.adapters || []).filter(a => a.isAvailable).length;
      document.getElementById('resourcePillText')!.textContent = `运行环境 ${readyCount}/${(boardState.adapters || []).length}`;
      document.getElementById('queueLiveDot')!.className = 'live-dot';
      document.getElementById('queuePillText')!.textContent = '无仓库';
      queuePillBtn.classList.remove('is-active', 'is-test-running', 'is-warn');
      document.getElementById('pauseDispatchBtn')!.classList.add('hidden');
      document.getElementById('createBtn')!.classList.add('hidden');
      document.getElementById('menuScheduleMeta')!.textContent = '';
      document.getElementById('menuArchiveMeta')!.textContent = '';
      document.getElementById('toolsAlertBadge')!.classList.add('hidden');
      archiveBoxBtn.textContent = '📦 归档箱 (0)';
      if (!resourcePopoverEl.classList.contains('hidden')) {
        renderResourcePopoverContent(resourcePopoverEl, boardState, popoverCallbacks);
      }
      if (!repoPopoverEl.classList.contains('hidden')) {
        renderRepoSwitcherPopover(repoPopoverEl, boardState, repoSwitcherCallbacks);
      }
      return;
    }

    viewSwitchEl.classList.remove('hidden');
    filterBarEl.classList.remove('hidden');
    document.getElementById('pauseDispatchBtn')!.classList.remove('hidden');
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

    // 检测后台自动性能计划触发事件并在前端同步弹出提示
    const latestPerfEvent = boardState.performancePlan?.recentEvents?.[0];
    if (!perfEventInitialized) {
      perfEventInitialized = true;
      lastSeenPerfEventId = latestPerfEvent?.eventId || null;
    } else if (latestPerfEvent && latestPerfEvent.eventId !== lastSeenPerfEventId) {
      lastSeenPerfEventId = latestPerfEvent.eventId;
      if (latestPerfEvent.triggerSource === 'schedule') {
        showToast(`🎛 性能计划已自动触发「${latestPerfEvent.presetName}」：${latestPerfEvent.summary}`);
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
    if (activeMerge) {
      queuePillBtn.classList.add('is-active');
      queueDot.className = 'live-dot is-merge';
      const extraCount = queuedMerges + queuedTests;
      queueTextEl.textContent = `🔀 #${activeMerge.taskId} ${activeMerge.stageLabel}${extraCount > 0 ? ` (+${extraCount})` : ''}`;
    } else if (runningTests.length > 0) {
      queuePillBtn.classList.add('is-test-running');
      queueDot.className = 'live-dot is-test';
      const first = runningTests[0];
      const stepPart = (first.totalStepCount || 0) > 0
        ? ` ${Math.min(first.currentStepIndex || (first.completedStepCount || 0) + 1, first.totalStepCount!)}/${first.totalStepCount}`
        : '';
      const remPart = first.estimatedRemainingMs ? ` ~${formatMsDuration(first.estimatedRemainingMs)}` : '';
      const extraCount = Math.max(0, runningTests.length - 1) + queuedTests + queuedMerges;
      queueTextEl.textContent = `🧪 #${first.taskId}${stepPart}${remPart}${extraCount > 0 ? ` (+${extraCount})` : ''}`;
    } else if (queuedMerges > 0 || queuedTests > 0) {
      queuePillBtn.classList.add('is-warn');
      queueDot.className = 'live-dot is-warn';
      queueTextEl.textContent = `⏳ 队列等待 ${queuedMerges + queuedTests}`;
    } else {
      queueDot.className = 'live-dot';
      queueTextEl.textContent = '验证空闲';
    }

    const pauseBtn = document.getElementById('pauseDispatchBtn')!;
    pauseBtn.textContent = snapshot.dispatchPaused ? '▶ 恢复' : '⏸ 暂停';
    pauseBtn.className = snapshot.dispatchPaused ? 'btn btn-warn btn-sm' : 'btn btn-sm';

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

    // 归档箱计数
    const archivedCount = snapshot.archivedTaskCount ?? 0;
    archiveBoxBtn.textContent = `📦 归档箱 (${archivedCount})`;
    document.getElementById('menuArchiveMeta')!.textContent = `${archivedCount} 条`;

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

    const activeTotal = snapshot.activeTotalTaskCount ?? snapshot.tasks.length;
    filterCountBadge.textContent = snapshot.tasks.length === activeTotal
      ? `当前 ${activeTotal} 条`
      : `显示 ${snapshot.tasks.length} / ${activeTotal} 条`;

    // 视图高亮
    document.getElementById('viewBoardBtn')!.classList.toggle('active', activeView === 'board');
    document.getElementById('viewTreeBtn')!.classList.toggle('active', activeView === 'tree');
    document.getElementById('viewTimelineBtn')!.classList.toggle('active', activeView === 'timeline');

    // 唯一系统级隐蔽告警条（合并独占锁、定时阻塞、疑卡住会话）
    renderSystemAlertBar(warningSchedules);

    // 若队列、资源或仓库悬浮面板正打开，仅局部更新其内容而不关闭！
    if (!queuePopoverEl.classList.contains('hidden')) {
      renderQueuePopoverContent(queuePopoverEl, boardState, popoverCallbacks);
    }
    if (!resourcePopoverEl.classList.contains('hidden')) {
      renderResourcePopoverContent(resourcePopoverEl, boardState, popoverCallbacks);
    }
    if (!repoPopoverEl.classList.contains('hidden')) {
      renderRepoSwitcherPopover(repoPopoverEl, boardState, repoSwitcherCallbacks);
    }
  }

  function renderSystemAlertBar(warningSchedules: NonNullable<BoardPayload['snapshot']['scheduledTasks']>): void {
    if (!boardState) return;
    const { snapshot } = boardState;
    const chips: string[] = [];

    if (snapshot.mergeLockTaskId) {
      chips.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${snapshot.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          🔒 合并独占中 #${snapshot.mergeLockTaskId}（点击解锁）
        </button>
      `);
    }

    for (const sch of warningSchedules) {
      chips.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${sch.lastTaskId || 0}" title="${esc(sch.overlapWarningMessage || '')}">
          ⚠ 定时「${esc(sch.name)}」阻塞（跳 ${sch.skippedCount} 次）
        </button>
      `);
    }

    const staleIds = snapshot.staleSessionTaskIds || [];
    if (staleIds.length > 0) {
      chips.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${staleIds[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ⚠ ${staleIds.length} 个会话空闲疑卡住（#${staleIds.slice(0, 3).join(', #')}${staleIds.length > 3 ? '…' : ''}）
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
          void popoverCallbacks.onUpdateRuntime(undefined, undefined, undefined, undefined, true);
        })();
      };
    });

    systemAlertBarEl.querySelectorAll<HTMLButtonElement>('[data-alert-schedule-task]').forEach(btn => {
      btn.onclick = () => {
        const tid = Number(btn.dataset.alertScheduleTask);
        if (tid > 0) void openDetail(tid, false);
        else if (boardState) scheduleModal.open(boardState);
      };
    });

    systemAlertBarEl.querySelectorAll<HTMLButtonElement>('[data-alert-jump-task]').forEach(btn => {
      btn.onclick = () => { void openDetail(Number(btn.dataset.alertJumpTask), false); };
    });

    const openSchBtn = systemAlertBarEl.querySelector<HTMLButtonElement>('#alertOpenScheduleBtn');
    if (openSchBtn) openSchBtn.onclick = () => { if (boardState) scheduleModal.open(boardState); };
  }

  function captureMainScrollState(): { mainLeft: number; mainTop: number; colScrolls: Map<string, number> } {
    const colScrolls = new Map<string, number>();
    mainEl.querySelectorAll<HTMLElement>('[data-col-scroll]').forEach(el => {
      if (el.dataset.colScroll) colScrolls.set(el.dataset.colScroll, el.scrollTop);
    });
    return {
      mainLeft: mainEl.scrollLeft,
      mainTop: mainEl.scrollTop,
      colScrolls
    };
  }

  function restoreMainScrollState(state: { mainLeft: number; mainTop: number; colScrolls: Map<string, number> }): void {
    mainEl.scrollLeft = state.mainLeft;
    mainEl.scrollTop = state.mainTop;
    mainEl.querySelectorAll<HTMLElement>('[data-col-scroll]').forEach(el => {
      const key = el.dataset.colScroll;
      if (key && state.colScrolls.has(key)) {
        el.scrollTop = state.colScrolls.get(key)!;
      }
    });
  }

  function renderMainView(): void {
    if (!boardState) return;
    renderHeaderAndPopovers();

    if (!hasActiveRepo(boardState)) {
      filterTabsEl.classList.add('force-hidden');
      renderZeroRepoEmptyView(mainEl, boardState, transport, {
        onRepositoryChanged: async () => {
          resetViewStateForRepositoryChange();
          await refreshAll(false, true);
        },
        onUserConfigUpdated: async () => {
          await refreshAll(false, true);
        }
      });
      return;
    }

    // 窄屏首次自动决定默认 Tab：有待关注项就默认看“需关注”，否则默认看“执行中”
    if (!mobileTabInitialized) {
      mobileTabInitialized = true;
      const hasAttention = boardState.snapshot.tasks.some(t => t.status === 'Failed' || t.status === 'PlanReady')
        || (boardState.snapshot.staleSessionTaskIds?.length ?? 0) > 0;
      activeMobileTab = hasAttention ? 'attention' : 'active';
    }

    const scrollSnapshot = captureMainScrollState();

    if (activeView === 'board') {
      filterTabsEl.classList.remove('force-hidden');
      renderBoardView(
        mainEl,
        filterTabsEl,
        boardState,
        { activeMobileTab, doneColumnCollapsed, cancelledExpanded },
        {
          onSelectTask: (id) => { void openDetail(id, false); },
          onForceWake: (id) => {
            void (async () => {
              try {
                await transport.forceWake(id, '用户从看板卡片点击强制唤醒');
                showToast(`工单 #${id} 已强制唤醒`);
                await refreshAll(false, true);
              } catch (err) {
                showToast(`强制唤醒失败：${(err as Error).message}`);
              }
            })();
          },
          onApprovePlan: (id) => {
            void (async () => {
              try {
                await transport.approvePlan(id, true);
                showToast(`工单 #${id} 已批准并开工`);
                await refreshAll(false, true);
              } catch (err) {
                showToast(`批准失败：${(err as Error).message}`);
              }
            })();
          },
          onRetryTask: (id) => {
            void (async () => {
              try {
                await transport.retryTask(id);
                showToast(`工单 #${id} 已重新激活`);
                await refreshAll(false, true);
              } catch (err) {
                showToast(`重新激活失败：${(err as Error).message}`);
              }
            })();
          },
          onStartTaskNow: (id) => {
            void (async () => {
              try {
                await transport.startTaskNow(id);
                showToast(`工单 #${id} 已手动开始执行`);
                await refreshAll(false, true);
              } catch (err) {
                showToast(`手动开始执行失败：${(err as Error).message}`);
              }
            })();
          },
          onArchiveTask: (id, archived) => {
            void (async () => {
              try {
                const res = await transport.archiveTask(id, archived);
                showToast(res.message || (archived ? `工单 #${id} 已归档` : `工单 #${id} 已取消归档`));
                if (archived && selectedTaskId === id) closeDetailDrawer();
                await refreshAll(false, true);
                archiveDrawer.refreshIfOpen();
              } catch (err) {
                showToast(`归档操作失败：${(err as Error).message}`);
              }
            })();
          },
          onBulkArchiveDone: (taskIds) => {
            if (!taskIds.length) return;
            void (async () => {
              showToast(`正在归档 ${taskIds.length} 条已完成工单...`);
              try {
                const res = await transport.archiveTasksBatch(taskIds, true);
                if (selectedTaskId !== null && taskIds.includes(selectedTaskId)) {
                  closeDetailDrawer();
                }
                showToast(res.message || `已归档 ${res.archivedTaskCount ?? taskIds.length} 条已完成工单`);
                await refreshAll(false, true);
                archiveDrawer.refreshIfOpen();
              } catch (err) {
                showToast(`批量归档失败：${(err as Error).message}`);
              }
            })();
          },
          onMobileTabChange: (tab) => {
            activeMobileTab = tab;
            renderMainView();
          },
          onToggleDoneCollapsed: () => {
            doneColumnCollapsed = !doneColumnCollapsed;
            renderMainView();
          },
          onToggleCancelledExpanded: () => {
            cancelledExpanded = !cancelledExpanded;
            renderMainView();
          }
        }
      );
      restoreMainScrollState(scrollSnapshot);
    } else if (activeView === 'tree') {
      filterTabsEl.classList.add('force-hidden');
      renderTreeView(
        mainEl,
        boardState,
        (id) => { void openDetail(id, false); },
        (parentId) => { if (boardState) taskModal.openCreate(boardState, parentId); }
      );
      restoreMainScrollState(scrollSnapshot);
    } else {
      filterTabsEl.classList.add('force-hidden');
      if (timelineReport) {
        renderTimelineView(mainEl, timelineReport, boardState.snapshot.tags || [], {
          onSelectTask: (id) => { void openDetail(id, false); },
          includeArchived: timelineIncludeArchived,
          onToggleIncludeArchived: () => {
            timelineIncludeArchived = !timelineIncludeArchived;
            void refreshAll(false, true);
          }
        });
      } else {
        mainEl.className = 'tree-page';
        mainEl.innerHTML = '<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>';
      }
    }

    tickLiveClock();
    tagManager.refresh(boardState);
    maintenanceModal.refresh(boardState);
    scheduleModal.refresh(boardState);
  }

  async function openDetail(taskId: number, silent: boolean): Promise<void> {
    try {
      selectedTaskId = taskId;
      const payload = await transport.getTask(taskId);
      const allTasksById = new Map<number, TaskItem>((boardState?.snapshot.tasks || []).map(t => [t.id, t]));
      const activeMerge = boardState?.mergeQueue?.active ?? null;
      const mergeQueueEntry = boardState?.mergeQueue?.queued?.find(q => q.taskId === taskId);

      renderDetailDrawer(
        payload,
        transport,
        {
          onRefresh: () => refreshAll(true, true),
          onSelectTask: (nextId) => { void openDetail(nextId, false); },
          onEditTask: (task, attachments) => { if (boardState) taskModal.openEdit(boardState, task, attachments); },
          onCreateSubtask: (parentId) => { if (boardState) taskModal.openCreate(boardState, parentId); },
          onOpenDocument: (options) => { void docViewer.openDocument(options); },
          onOpenTaskLogs: (tid) => { void logViewer.openLiveLogs(tid); },
          onOpenTestLogFile: (runId) => {
            const fileName = runId.startsWith('run-') ? `${runId}.log` : `run-${runId}.log`;
            void logViewer.openLogFile('test', fileName);
          },
          onCloseDrawer: closeDetailDrawer
        },
        {
          schedules: boardState?.snapshot.scheduledTasks || [],
          allTasksById,
          activeMerge,
          mergeQueueEntry
        }
      );
      tickLiveClock();
    } catch (err) {
      if (!silent) showToast(`读取详情失败：${(err as Error).message}`);
    }
  }

  async function refreshAll(silent = false, forceRender = false): Promise<void> {
    if (refreshInFlight) return;
    refreshInFlight = true;
    try {
      const boardParams = buildFilterParams(filterState, false);
      const nextBoard = await transport.getSnapshot(boardParams);
      const nextBoardSig = computeBoardSignature(nextBoard);
      const boardChanged = forceRender || !boardState || nextBoardSig !== lastBoardSignature;
      boardState = nextBoard;
      lastBoardSignature = nextBoardSig;

      let timelineChanged = false;
      if (activeView === 'timeline' && hasActiveRepo(boardState)) {
        const tlParams = buildFilterParams(filterState, timelineIncludeArchived);
        const nextTimeline = await transport.getTimeline(tlParams);
        const nextTlSig = JSON.stringify(nextTimeline);
        timelineChanged = forceRender || !timelineReport || nextTlSig !== lastTimelineSignature;
        timelineReport = nextTimeline;
        lastTimelineSignature = nextTlSig;
      }

      if (boardChanged || timelineChanged) {
        renderMainView();
      } else {
        renderHeaderAndPopovers();
      }

      if (selectedTaskId !== null && hasActiveRepo(boardState)) {
        await openDetail(selectedTaskId, true);
      }
    } catch (err) {
      const msg = (err as Error).message || String(err);
      if (!boardState) {
        renderErrorState('暂时无法读取 AgentBoard 数据（将自动重试）', msg);
      } else if (!silent) {
        showToast(`刷新失败：${msg}`);
      }
    } finally {
      refreshInFlight = false;
    }
  }

  // 顶栏与浮层开关
  const togglePopover = (panel: HTMLElement, anchor: HTMLElement, onOpen?: () => void) => {
    const willOpen = panel.classList.contains('hidden');
    closeAllPopovers(panel);
    if (!willOpen) {
      panel.classList.add('hidden');
      return;
    }
    if (onOpen) onOpen();
    panel.classList.remove('hidden');
    positionPopover(panel, anchor);
  };

  const repoSwitcherCallbacks = {
    onSwitchRepo: async (repoId: string) => {
      try {
        const res = await transport.switchRepository(repoId);
        showToast(`已切换仓库：${res.repository.name}`);
        resetViewStateForRepositoryChange();
        await refreshAll(false, true);
      } catch (err) {
        showToast(`切换仓库失败：${(err as Error).message}`);
      }
    },
    onOpenManager: (tab: 'repos' | 'user') => {
      repoManagerModal.open(boardState, tab);
    }
  };

  repoBadgeBtn.onclick = (ev) => {
    ev.stopPropagation();
    togglePopover(repoPopoverEl, repoBadgeBtn, () => {
      if (boardState) renderRepoSwitcherPopover(repoPopoverEl, boardState, repoSwitcherCallbacks);
    });
  };
  queuePillBtn.onclick = (ev) => {
    ev.stopPropagation();
    if (!hasActiveRepo(boardState)) {
      repoManagerModal.open(boardState, 'repos');
      return;
    }
    togglePopover(queuePopoverEl, queuePillBtn, () => {
      if (boardState) renderQueuePopoverContent(queuePopoverEl, boardState, popoverCallbacks);
    });
  };
  resourcePillBtn.onclick = (ev) => {
    ev.stopPropagation();
    togglePopover(resourcePopoverEl, resourcePillBtn, () => {
      if (boardState) renderResourcePopoverContent(resourcePopoverEl, boardState, popoverCallbacks);
    });
  };
  toolsMenuBtn.onclick = (ev) => {
    ev.stopPropagation();
    togglePopover(toolsMenuPopoverEl, toolsMenuBtn);
  };
  moreFilterBtn.onclick = (ev) => {
    ev.stopPropagation();
    togglePopover(filterPopoverEl, moreFilterBtn);
  };

  document.addEventListener('click', (ev) => {
    const target = ev.target as HTMLElement;
    if (
      !repoPopoverEl.contains(target) &&
      !queuePopoverEl.contains(target) &&
      !resourcePopoverEl.contains(target) &&
      !toolsMenuPopoverEl.contains(target) &&
      !filterPopoverEl.contains(target)
    ) {
      closeAllPopovers();
    }
  });

  // 顶栏与菜单动作
  document.getElementById('refreshBtn')!.onclick = () => { void refreshAll(false, true); };
  document.getElementById('createBtn')!.onclick = () => { closeAllPopovers(); if (hasActiveRepo(boardState)) taskModal.openCreate(boardState, null); };
  archiveBoxBtn.onclick = () => { closeAllPopovers(); if (hasActiveRepo(boardState)) archiveDrawer.open(); };
  document.getElementById('menuRepoMgrBtn')!.onclick = () => { closeAllPopovers(); repoManagerModal.open(boardState, 'repos'); };
  document.getElementById('menuArchiveBtn')!.onclick = () => { closeAllPopovers(); if (hasActiveRepo(boardState)) archiveDrawer.open(); else showToast('请先添加或选择一个 Git 仓库'); };
  document.getElementById('menuPerfPlanBtn')!.onclick = () => { closeAllPopovers(); void openPerformancePlanModal(); };
  document.getElementById('menuFastForwardMainBtn')!.onclick = () => { closeAllPopovers(); openFastForwardModal(); };
  document.getElementById('menuScheduleBtn')!.onclick = () => { closeAllPopovers(); if (hasActiveRepo(boardState)) scheduleModal.open(boardState); else showToast('请先添加或选择一个 Git 仓库'); };
  document.getElementById('menuTagBtn')!.onclick = () => { closeAllPopovers(); if (hasActiveRepo(boardState)) tagManager.open(boardState); else showToast('请先添加或选择一个 Git 仓库'); };
  document.getElementById('menuMaintBtn')!.onclick = () => { closeAllPopovers(); if (hasActiveRepo(boardState)) maintenanceModal.open(boardState); else showToast('请先添加或选择一个 Git 仓库'); };
  document.getElementById('menuLogsBtn')!.onclick = () => { closeAllPopovers(); void logViewer.openLiveLogs(); };
  document.getElementById('menuAttachBtn')!.onclick = () => {
    closeAllPopovers();
    if (!hasActiveRepo(boardState)) {
      showToast('请先添加或选择一个 Git 仓库');
      return;
    }
    document.getElementById('attachModal')!.classList.remove('hidden');
  };
  document.getElementById('closeAttachBtn')!.onclick = () => document.getElementById('attachModal')!.classList.add('hidden');
  document.getElementById('cancelAttachBtn')!.onclick = () => document.getElementById('attachModal')!.classList.add('hidden');
  document.getElementById('closePerfPlanModalBtn')!.onclick = () => document.getElementById('perfPlanModal')!.classList.add('hidden');
  document.getElementById('perfPlanModal')!.addEventListener('click', (ev) => {
    if (ev.target === document.getElementById('perfPlanModal')) {
      document.getElementById('perfPlanModal')!.classList.add('hidden');
    }
  });
  document.getElementById('closeFastForwardModalBtn')!.onclick = () => document.getElementById('fastForwardModal')!.classList.add('hidden');
  document.getElementById('cancelFastForwardBtn')!.onclick = () => document.getElementById('fastForwardModal')!.classList.add('hidden');
  document.getElementById('fastForwardModal')!.addEventListener('click', (ev) => {
    if (ev.target === document.getElementById('fastForwardModal')) {
      document.getElementById('fastForwardModal')!.classList.add('hidden');
    }
  });
  document.getElementById('confirmFastForwardBtn')!.onclick = () => {
    const btn = document.getElementById('confirmFastForwardBtn') as HTMLButtonElement;
    const cleanUntracked = (document.getElementById('fastForwardCleanUntracked') as HTMLInputElement).checked;
    btn.disabled = true;
    btn.textContent = '正在快进...';
    void transport.fastForwardMain(cleanUntracked)
      .then(res => {
        document.getElementById('fastForwardModal')!.classList.add('hidden');
        showToast(res.message || '本地 main 已快进至远端');
        return refreshAll(false, true);
      })
      .catch(err => {
        showToast(`快进本地 main 失败：${(err as Error).message}`);
      })
      .finally(() => {
        btn.disabled = false;
        btn.textContent = '⚡ 确认快进本地 main';
      });
  };
  document.getElementById('closeDetailBtn')!.onclick = closeDetailDrawer;
  document.getElementById('detailDrawer')!.addEventListener('click', (ev) => {
    if (ev.target === document.getElementById('detailDrawer')) closeDetailDrawer();
  });

  const switchView = (next: ActiveView) => {
    if (activeView === next) return;
    activeView = next;
    renderMainView();
    if (next === 'timeline') {
      void refreshAll(false, true);
    }
  };
  document.getElementById('viewBoardBtn')!.onclick = () => switchView('board');
  document.getElementById('viewTreeBtn')!.onclick = () => switchView('tree');
  document.getElementById('viewTimelineBtn')!.onclick = () => switchView('timeline');

  document.getElementById('pauseDispatchBtn')!.onclick = () => {
    if (!boardState) return;
    const nextPaused = !boardState.snapshot.dispatchPaused;
    void popoverCallbacks.onUpdateRuntime(nextPaused).then(() => {
      showToast(nextPaused ? '已暂停自动派发新任务' : '已恢复自动派发');
    });
  };

  // 筛选交互
  filterTimePreset.onchange = () => {
    filterState.timePreset = filterTimePreset.value as FilterState['timePreset'];
    customTimeWrap.classList.toggle('hidden', filterState.timePreset !== 'custom');
    void refreshAll(false, true);
  };
  filterCustomFrom.onchange = () => { filterState.customFrom = filterCustomFrom.value; void refreshAll(false, true); };
  filterCustomTo.onchange = () => { filterState.customTo = filterCustomTo.value; void refreshAll(false, true); };
  filterTerminalOnly.onchange = () => { filterState.filterTerminalOnly = filterTerminalOnly.checked; void refreshAll(false, true); };
  filterTagSelect.onchange = () => {
    filterState.selectedTagId = filterTagSelect.value ? Number(filterTagSelect.value) : null;
    void refreshAll(false, true);
  };
  filterIncludeChildTags.onchange = () => { filterState.includeChildTags = filterIncludeChildTags.checked; void refreshAll(false, true); };
  filterSearch.oninput = () => {
    filterState.search = filterSearch.value;
    window.clearTimeout(searchDebounceTimer);
    searchDebounceTimer = window.setTimeout(() => { void refreshAll(true, true); }, 250);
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
    void refreshAll(false, true);
  };

  // 绑定现有会话弹窗提交
  document.getElementById('attachForm')!.addEventListener('submit', (ev) => {
    ev.preventDefault();
    void (async () => {
      try {
        const created = await transport.attachSession({
          sessionId: (document.getElementById('inAttachSessionId') as HTMLInputElement).value.trim(),
          title: (document.getElementById('inAttachTitle') as HTMLInputElement).value.trim() || undefined,
          description: (document.getElementById('inAttachDesc') as HTMLTextAreaElement).value.trim(),
          autoCompleteOnIdlePush: (document.getElementById('inAttachAutoComplete') as HTMLInputElement).checked
        });
        (document.getElementById('attachForm') as HTMLFormElement).reset();
        (document.getElementById('inAttachAutoComplete') as HTMLInputElement).checked = true;
        document.getElementById('attachModal')!.classList.add('hidden');
        showToast(`已绑定现有会话为工单 #${created.id}`);
        await refreshAll(false, true);
      } catch (err) {
        showToast(`绑定失败：${(err as Error).message}`);
      }
    })();
  });

  // 研发工具标配快捷键：Esc 关闭弹层/抽屉，/ 聚焦搜索，1/2/3 切视图
  window.addEventListener('keydown', (ev) => {
    const tag = (ev.target as HTMLElement | null)?.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

    if (ev.key === 'Escape') {
      closeAllPopovers();
      for (const modalId of ['repoManagerModal', 'taskModal', 'attachModal', 'scheduleModal', 'tagModal', 'maintModal', 'perfPlanModal', 'fastForwardModal']) {
        const el = document.getElementById(modalId);
        if (el && !el.classList.contains('hidden')) {
          el.classList.add('hidden');
          return;
        }
      }
      if (selectedTaskId !== null) {
        closeDetailDrawer();
        return;
      }
      if (archiveDrawer.isOpen()) {
        archiveDrawer.close();
      }
      return;
    }

    if (isTyping || ev.ctrlKey || ev.metaKey || ev.altKey) return;

    if (ev.key === '/') {
      ev.preventDefault();
      filterSearch.focus();
      filterSearch.select();
    } else if (ev.key === '1') {
      switchView('board');
    } else if (ev.key === '2') {
      switchView('tree');
    } else if (ev.key === '3') {
      switchView('timeline');
    }
  });

  window.addEventListener('error', (ev) => {
    renderErrorState('看板脚本运行异常', ev.message || '未知脚本错误');
  });
  window.addEventListener('unhandledrejection', (ev) => {
    const reason = ev.reason instanceof Error ? ev.reason.message : String(ev.reason ?? '未知异步错误');
    renderErrorState('看板异步请求异常', reason);
  });

  void (async () => {
    try {
      await transport.connect(
        (initialPayload) => {
          boardState = initialPayload;
          lastBoardSignature = computeBoardSignature(initialPayload);
          renderMainView();
        },
        () => { void refreshAll(true, false); },
        (statusText) => {
          const sub = document.getElementById('bootSubText');
          if (sub && !boardState) sub.textContent = statusText;
        }
      );

      if (!boardState) {
        await refreshAll(false, true);
      }
    } catch (err) {
      renderErrorState('连接 AgentBoard 失败', (err as Error).message || String(err));
    }
  })();
}
