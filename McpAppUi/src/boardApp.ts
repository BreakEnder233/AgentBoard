import { createBatchEditModal } from './components/batchEditModal';
import { clearDetailDrawerCaches, hasUnsavedDetailChanges, openDetailCheckpointsForTask, renderDetailDrawer, resetDetailDrawerState } from './components/detailDrawer';
import { createDocViewerModal } from './components/docViewerModal';
import { createExtensionPanelModal } from './components/extensionPanel';
import { createFollowAgentController } from './components/followAgent';
import { startLiveClock, tickLiveClock } from './components/liveClock';
import { createLogViewerModal } from './components/logViewerModal';
import { createMaintenanceModal } from './components/maintenanceModal';
import { renderPerformancePlanModal, type PerformancePlanModalCallbacks } from './components/performancePlanModal';
import { positionPopover, renderQueuePopoverContent, renderResourcePopoverContent } from './components/queuePopover';
import { createRepoManagerModal, renderRepoSwitcherPopover, renderZeroRepoEmptyView } from './components/repoManagerModal';
import { createScheduleModal } from './components/scheduleModal';
import { createSessionLocalWorkflowDrawer } from './components/sessionLocalWorkflowDrawer';
import { createSystemModal, type SystemLifecycleUiMode } from './components/systemModal';
import { createTagManagerModal } from './components/tagManagerModal';
import { createTaskModal } from './components/taskModal';
import { createTestProfilerModal } from './components/testProfilerModal';
import { createUpdateModal, formatVersionTag } from './components/updateModal';
import type { BoardTransport } from './transport';
import type {
  BoardPayload,
  FilterState,
  HibernateOperationReport,
  HibernateStatusSnapshot,
  ResumeOperationReport,
  TaskDetailPayload,
  TaskItem,
  TaskLedgerSummaryReport,
  TestRunRecord,
  TimelineRangePreset,
  TimelineReport
} from './types';
import { buildFilterParams, buildFlatTagTree, confirmAction, copyTextWithToast, esc, formatMsDuration, showToast } from './utils';
import { svgIcon, type IconName } from './utils/icons';
import { closeModal, getTopModalId, openModal, registerModal, requestCloseModal } from './utils/modalManager';
import { invalidateWorkflowCatalogCache } from './utils/workflowUi';
import {
  describeThemePreference,
  getResolvedTheme,
  getThemePreference,
  initThemeSystem,
  onThemeChange,
  setThemePreference,
  type ThemePreference
} from './utils/theme';
import { renderBoardView, scrollBoardToSection, scrollBoardToTask, unmountBoardView } from './views/boardView';
import { handleStaleRevisionConflict } from './utils/conflictGuard';
import { renderTimelineView } from './views/timelineView';
import { createWorkflowStudioView } from './views/workflowStudioView';

type ActiveView = 'board' | 'timeline' | 'workflows';

function parseLocationHashView(): { view?: ActiveView; ref?: string } {
  try {
    const raw = (window.location.hash || '').replace(/^#/, '');
    if (!raw) return {};
    const params = new URLSearchParams(raw);
    const v = params.get('view');
    const ref = params.get('ref') || undefined;
    if (v === 'board' || v === 'timeline' || v === 'workflows') {
      return { view: v, ref };
    }
  } catch {
    // ignore sandboxed location hash restrictions
  }
  return {};
}

function updateLocationHashView(view: ActiveView, ref?: string | null): void {
  try {
    if (view === 'workflows') {
      const next = ref ? `#view=workflows&ref=${encodeURIComponent(ref)}` : '#view=workflows';
      if (window.location.hash !== next) {
        window.history.replaceState(null, '', next);
      }
    } else if (window.location.hash.startsWith('#view=')) {
      window.history.replaceState(null, '', `#view=${view}`);
    }
  } catch {
    // ignore sandboxed history restrictions
  }
}

export function mountBoardApp(transport: BoardTransport): void {
  initThemeSystem();

  let boardState: BoardPayload | null = null;
  let timelineReport: TimelineReport | null = null;
  let ledgerReport: TaskLedgerSummaryReport | null = null;
  let selectedTaskId: number | null = null;
  const initialHash = parseLocationHashView();
  let activeView: ActiveView = initialHash.view || 'board';
  let pendingWorkflowRef: string | null = initialHash.ref || null;
  let workflowStudioMounted = false;
  let archivedSectionExpanded = false;
  const collapsedTaskIds = new Set<number>();
  const selectedTaskIds = new Set<number>();
  let lastSelectedTaskId: number | null = null;
  let timelineIncludeArchived = true;
  let timelineRangePreset: TimelineRangePreset = '24h';
  const detailPayloadCache = new Map<number, TaskDetailPayload>();
  let detailRequestSeq = 0;
  let refreshInFlight = false;
  let refreshPending = false;
  let pendingSilent = true;
  let pendingForceRender = false;
  let searchDebounceTimer: number | undefined;
  let lastBoardSignature = '';
  let lastTimelineSignature = '';
  let lastLedgerSignature = '';
  let lastSeenPerfEventId: string | null = null;
  let perfEventInitialized = false;
  let isUpdateReconnecting = false;
  let updateReconnectMessage = '';
  let systemLifecycleMode: SystemLifecycleUiMode = 'normal';
  let systemLifecycleMessage = '';
  let hibernateStatus: HibernateStatusSnapshot | null = null;
  let lastHibernateReport: HibernateOperationReport | null = null;
  let hibernateActionBusy: 'suspend' | 'resume' | null = null;
  let hibernateStatusInFlight = false;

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
  const systemAlertBarEl = document.getElementById('systemAlertBar')!;
  const hibernateBannerEl = document.getElementById('hibernateBanner')!;
  const batchActionBarEl = document.getElementById('batchActionBar')!;
  const hibernateBtn = document.getElementById('hibernateBtn') as HTMLButtonElement;
  const pauseDispatchBtn = document.getElementById('pauseDispatchBtn') as HTMLButtonElement;
  const hibernateReportBodyEl = document.getElementById('hibernateReportBody')!;
  const closeHibernateReportBtn = document.getElementById('closeHibernateReportBtn')!;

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

  const sessionLocalBtn = document.getElementById('sessionLocalBtn')!;
  const sessionLocalBadge = document.getElementById('sessionLocalBadge')!;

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
    if (activeView === 'timeline' && boardState && timelineReport && hasActiveRepo(boardState)) {
      renderMainView();
    }
  });
  toolsMenuPopoverEl.querySelectorAll<HTMLButtonElement>('[data-theme-pref]').forEach(btn => {
    btn.onclick = () => {
      const nextPref = btn.dataset.themePref as ThemePreference;
      const resolved = setThemePreference(nextPref);
      showToast(`已切换主题：${describeThemePreference(nextPref, resolved)}`);
    };
  });

  startLiveClock();

  const closeAllPopovers = (except?: HTMLElement) => {
    for (const pop of [repoPopoverEl, followAgentPopoverEl, queuePopoverEl, resourcePopoverEl, toolsMenuPopoverEl, filterPopoverEl]) {
      if (pop !== except) pop.classList.add('hidden');
    }
  };

  const followAgent = createFollowAgentController({
    onLocateTask: (taskId) => {
      if (activeView !== 'board') {
        activeView = 'board';
        updateLocationHashView('board');
        renderMainView();
      }
      if (!scrollBoardToTask(mainEl, taskId)) {
        void refreshAll(true, true).then(() => {
          scrollBoardToTask(mainEl, taskId);
        });
      }
    },
    onOpenTaskDetail: (taskId) => {
      void openDetail(taskId, false);
    },
    onRollbackCheckpoint: (taskId) => {
      openDetailCheckpointsForTask(taskId);
      void openDetail(taskId, false).then(() => {
        const cpEl = document.getElementById('detailSlotCheckpoints');
        cpEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    },
    onReconnect: () => {
      transport.reconnectLiveStream?.();
      void refreshAll(true, false);
    }
  });

  transport.setLiveEventCallbacks?.({
    onConnectionState: (state) => {
      followAgent.setConnectionState(state);
    },
    onConnectedMeta: (meta) => {
      if (typeof meta.latestSeq === 'number') {
        followAgent.setRepoMeta({ latestSeq: meta.latestSeq });
      }
    },
    onActivity: (evt) => {
      followAgent.handleActivity(evt);
    },
    onResyncRequired: (info) => {
      followAgent.handleResyncRequired(info);
      void refreshAll(true, true);
    }
  });

  const resetViewStateForRepositoryChange = () => {
    closeDetailDrawer();
    clearDetailDrawerCaches();
    invalidateWorkflowCatalogCache();
    testProfilerModal.reset();
    extensionPanelModal.reset();
    sessionLocalDrawer.resetCaches();
    archivedSectionExpanded = false;
    collapsedTaskIds.clear();
    selectedTaskIds.clear();
    lastSelectedTaskId = null;
    detailPayloadCache.clear();
    filterState.selectedTagId = null;
    filterState.search = '';
    filterTagSelect.value = '';
    filterSearch.value = '';
    timelineReport = null;
    ledgerReport = null;
    lastBoardSignature = '';
    lastTimelineSignature = '';
    lastLedgerSignature = '';
    workflowStudio.resetForRepositoryChange();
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
    closeModal('detailDrawer');
  };

  registerModal({
    id: 'detailDrawer',
    onClose: closeDetailDrawer,
    hasUnsavedChanges: hasUnsavedDetailChanges,
    unsavedMessage: '信箱中有未发送的消息或附件，已阻止点击外侧关闭'
  });

  registerModal({
    id: 'attachModal',
    onClose: () => closeModal('attachModal'),
    hasUnsavedChanges: () => {
      const modal = document.getElementById('attachModal');
      if (!modal || modal.classList.contains('hidden')) return false;
      const sid = (document.getElementById('inAttachSessionId') as HTMLInputElement).value.trim();
      const title = (document.getElementById('inAttachTitle') as HTMLInputElement).value.trim();
      const desc = (document.getElementById('inAttachDesc') as HTMLTextAreaElement).value.trim();
      return Boolean(sid || title || desc);
    },
    unsavedMessage: '绑定会话表单有未保存输入，已阻止点击外侧关闭'
  });

  registerModal({
    id: 'perfPlanModal',
    onClose: () => closeModal('perfPlanModal')
  });

  registerModal({
    id: 'fastForwardModal',
    onClose: () => closeModal('fastForwardModal')
  });

  const openUserTierConfig = () => {
    repoManagerModal.open(boardState, 'user');
  };

  const taskModal = createTaskModal(
    transport,
    async () => {
      await refreshAll(false, true);
    },
    openUserTierConfig
  );

  const batchEditModal = createBatchEditModal(
    transport,
    async (clearSelection) => {
      if (clearSelection) {
        selectedTaskIds.clear();
        lastSelectedTaskId = null;
      }
      await refreshAll(false, true);
    },
    openUserTierConfig
  );

  const tagManager = createTagManagerModal(transport, async () => {
    await refreshAll(false, true);
  });

  const maintenanceModal = createMaintenanceModal(
    transport,
    async () => {
      await refreshAll(false, true);
    },
    openUserTierConfig
  );

  const docViewer = createDocViewerModal(transport);
  const logViewer = createLogViewerModal(transport);
  const testProfilerModal = createTestProfilerModal(transport, (title, description) => {
    if (hasActiveRepo(boardState)) {
      taskModal.openCreate(boardState, null, { title, description });
    }
  });
  const extensionPanelModal = createExtensionPanelModal(transport);
  const updateModal = createUpdateModal(transport, {
    onOpenUpdateFeedSettings: () => {
      repoManagerModal.open(boardState, 'user');
    },
    onReconnectingChange: (reconnecting, message) => {
      isUpdateReconnecting = reconnecting;
      updateReconnectMessage = message || '新版服务正在重启，预计 2~10 秒自动重连...';
      const warningSchedules = (boardState?.snapshot?.scheduledTasks || []).filter(s => s.hasOverlapWarning);
      renderSystemAlertBar(warningSchedules);
    },
    onStatusLoaded: (status) => {
      const metaEl = document.getElementById('menuUpdateMeta');
      if (metaEl) {
        const ver = formatVersionTag(status.currentVersion);
        metaEl.textContent = status.lastCheck?.hasUpdate ? `${ver} · 有新版` : ver;
      }
    },
    onUpdateCompleted: async () => {
      await refreshAll(false, true);
    }
  });

  const systemModal = createSystemModal(transport, {
    onLifecycleModeChange: (mode, message) => {
      systemLifecycleMode = mode;
      systemLifecycleMessage = message || '';
      const warningSchedules = (boardState?.snapshot?.scheduledTasks || []).filter(s => s.hasOverlapWarning);
      renderSystemAlertBar(warningSchedules);
    },
    onRestartCompleted: async () => {
      await refreshAll(false, true);
    }
  });

  const scheduleModal = createScheduleModal(
    transport,
    async () => {
      await refreshAll(false, true);
    },
    (taskId) => {
      void openDetail(taskId, false);
    },
    openUserTierConfig
  );

  const sessionLocalDrawer = createSessionLocalWorkflowDrawer(transport, {
    onCountsChanged: (activeCount, approvalCount) => {
      const metaEl = document.getElementById('menuSessionLocalMeta');
      if (metaEl) {
        metaEl.textContent = approvalCount > 0
          ? `⚠ ${approvalCount} 待审`
          : activeCount > 0 ? `${activeCount} 运行` : '';
      }
      if (approvalCount > 0) {
        sessionLocalBadge.textContent = String(approvalCount);
        sessionLocalBadge.classList.remove('hidden');
        sessionLocalBtn.classList.add('btn-warn');
      } else if (activeCount > 0) {
        sessionLocalBadge.textContent = String(activeCount);
        sessionLocalBadge.classList.remove('hidden');
        sessionLocalBtn.classList.remove('btn-warn');
      } else {
        sessionLocalBadge.classList.add('hidden');
        sessionLocalBtn.classList.remove('btn-warn');
      }
    },
    onOpenLibrary: (wfId) => {
      openWorkflowStudio(wfId);
    }
  });

  const workflowStudio = createWorkflowStudioView(transport, {
    onLibraryChanged: async () => {
      await refreshAll(false, true);
    },
    onStartSessionLocal: (wfId) => {
      void sessionLocalDrawer.open(wfId);
    },
    onSelectedRefChange: (ref) => {
      if (activeView === 'workflows') {
        updateLocationHashView('workflows', ref);
      }
    },
    onOpenUserTierConfig: openUserTierConfig
  });

  function openWorkflowStudio(ref?: string): void {
    if (ref) pendingWorkflowRef = ref;
    if (activeView !== 'workflows') {
      activeView = 'workflows';
      updateLocationHashView('workflows', ref || workflowStudio.getSelectedRef());
      renderMainView();
    } else if (ref) {
      updateLocationHashView('workflows', ref);
      void workflowStudio.openRef(ref);
    }
  }

  const popoverCallbacks = {
    onSelectTask: (taskId: number) => { void openDetail(taskId, false); },
    onUpdateRuntime: async (
      dispatchPaused?: boolean,
      maxConcurrency?: number,
      maxConcurrentTestRuns?: number,
      testMaxCpuCores?: number,
      clearMergeLock?: boolean,
      queuesPaused?: boolean
    ) => {
      try {
        await transport.updateRuntime(dispatchPaused, maxConcurrency, maxConcurrentTestRuns, testMaxCpuCores, clearMergeLock, queuesPaused);
        if (clearMergeLock) showToast('已手动解除合并独占锁');
        if (queuesPaused !== undefined) showToast(queuesPaused ? '已暂停合并与测试队列' : '已恢复合并与测试队列');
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
        void syncHibernateStatus(true);
      } catch (err) {
        showToast(`应用性能预设失败：${(err as Error).message}`);
      }
    },
    onOpenPerformancePlanModal: () => {
      closeAllPopovers();
      void openPerformancePlanModal();
    },
    onOpenTestProfilerModal: () => {
      closeAllPopovers();
      if (hasActiveRepo(boardState)) {
        void testProfilerModal.open(boardState);
      }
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
      void syncHibernateStatus(true);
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
    openModal('perfPlanModal');
    try {
      if (boardState?.performancePlan) {
        renderPerformancePlanModal(boardState.performancePlan, perfPlanCallbacks);
      }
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
    const hint = document.getElementById('fastForwardTargetHint');
    if (hint) {
      hint.textContent = `目标仓库：${boardState.snapshot.repositoryName} · 本地分支：${boardState.snapshot.baseBranch}`;
    }
    (document.getElementById('fastForwardCleanUntracked') as HTMLInputElement).checked = false;
    openModal('fastForwardModal');
  }

  async function jumpToArchivedSection(): Promise<void> {
    try {
      if (!hasActiveRepo(boardState)) {
        showToast('请先添加或选择一个 Git 仓库');
        return;
      }
      if (activeView !== 'board') {
        activeView = 'board';
      }
      if (!archivedSectionExpanded) {
        archivedSectionExpanded = true;
        await refreshAll(false, true);
      } else {
        renderMainView();
      }
      window.requestAnimationFrame(() => {
        scrollBoardToSection(mainEl, 'archived');
      });
    } catch (err) {
      showToast(`跳转归档区失败：${(err as Error).message}`);
    }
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
    unmountBoardView(mainEl);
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

  type ActiveBoardPayload = BoardPayload & { hasActiveRepository: true; snapshot: NonNullable<BoardPayload['snapshot']> };

  function hasActiveRepo(state: BoardPayload | null): state is ActiveBoardPayload {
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
      if (isUpdateReconnecting || systemLifecycleMode !== 'normal') {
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
      renderHibernateControlsAndBanner();
      if (!resourcePopoverEl.classList.contains('hidden')) {
        renderResourcePopoverContent(resourcePopoverEl, boardState, popoverCallbacks);
      }
      if (!repoPopoverEl.classList.contains('hidden')) {
        renderRepoSwitcherPopover(repoPopoverEl, boardState, repoSwitcherCallbacks);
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

    renderHibernateControlsAndBanner();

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
    renderBatchActionBar();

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
    if (isUpdateReconnecting) {
      systemAlertBarEl.classList.add('is-reconnecting');
      systemAlertBarEl.classList.remove('hidden');
      systemAlertBarEl.innerHTML = `
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${svgIcon('refresh', 12)}<span>${esc(updateReconnectMessage || '新版服务正在重启，预计 2~10 秒自动重连...')}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;
      const openUpdBtn = systemAlertBarEl.querySelector<HTMLButtonElement>('#alertOpenUpdateModalBtn');
      if (openUpdBtn) openUpdBtn.onclick = () => updateModal.open();
      return;
    }

    if (systemLifecycleMode === 'restarting') {
      systemAlertBarEl.classList.add('is-reconnecting');
      systemAlertBarEl.classList.remove('hidden');
      systemAlertBarEl.innerHTML = `
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${svgIcon('refresh', 12)}<span>${esc(systemLifecycleMessage || 'AgentBoard 服务正在重启，预计 2~10 秒自动重连...')}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;
      const openSysBtn = systemAlertBarEl.querySelector<HTMLButtonElement>('#alertOpenSystemModalBtn');
      if (openSysBtn) openSysBtn.onclick = () => systemModal.open();
      return;
    }

    if (systemLifecycleMode === 'stopped') {
      systemAlertBarEl.classList.remove('is-reconnecting');
      systemAlertBarEl.classList.remove('hidden');
      systemAlertBarEl.innerHTML = `
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${svgIcon('power', 12)}<span>${esc(systemLifecycleMessage || 'AgentBoard 后台服务已关闭，自动同步已暂停。')}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;
      const openSysBtn = systemAlertBarEl.querySelector<HTMLButtonElement>('#alertOpenSystemModalBtn');
      if (openSysBtn) openSysBtn.onclick = () => systemModal.open();
      const reconnectBtn = systemAlertBarEl.querySelector<HTMLButtonElement>('#alertReconnectSystemBtn');
      if (reconnectBtn) reconnectBtn.onclick = () => { void systemModal.reconnect(); };
      return;
    }

    systemAlertBarEl.classList.remove('is-reconnecting');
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
        void popoverCallbacks.onUpdateRuntime(undefined, undefined, undefined, undefined, undefined, false);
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

  function getEffectiveHibernateReport(): HibernateOperationReport | null {
    return lastHibernateReport || hibernateStatus?.lastSuspendReport || null;
  }

  function getEffectiveHibernateSummary() {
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
        refreshAll(false, true)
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
        refreshAll(false, true)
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

  function renderBatchActionBar(): void {
    if (!boardState || !hasActiveRepo(boardState) || activeView !== 'board') {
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
        renderMainView();
      };
    }

    batchActionBarEl.querySelector<HTMLButtonElement>('#batchSelectAllVisibleBtn')!.onclick = () => {
      for (const t of visibleTasks) selectedTaskIds.add(t.id);
      renderMainView();
    };

    batchActionBarEl.querySelector<HTMLButtonElement>('#batchClearSelectionBtn')!.onclick = () => {
      selectedTaskIds.clear();
      lastSelectedTaskId = null;
      renderMainView();
    };

    const editBtn = batchActionBarEl.querySelector<HTMLButtonElement>('#batchOpenEditBtn');
    if (editBtn) {
      editBtn.onclick = () => {
        if (boardState && selectedTasks.length > 0) {
          batchEditModal.open(boardState, selectedTasks);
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
            await refreshAll(false, true);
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
          await refreshAll(false, true);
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
            if (selectedTaskId !== null && ids.includes(selectedTaskId)) closeDetailDrawer();
            showToast(res.message || `已批量归档 ${ids.length} 条工单`);
            selectedTaskIds.clear();
            await refreshAll(false, true);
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
            await refreshAll(false, true);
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
          await refreshAll(false, true);
        })();
      };
    }
  }

  function renderMainView(): void {
    if (!boardState) return;
    renderHeaderAndPopovers();

    if (activeView === 'workflows') {
      batchActionBarEl.classList.add('hidden');
      unmountBoardView(mainEl);
      const refToOpen = pendingWorkflowRef;
      pendingWorkflowRef = null;
      if (!workflowStudioMounted) {
        workflowStudioMounted = true;
        void workflowStudio.mount(mainEl, boardState, refToOpen);
      } else {
        workflowStudio.updateBoardState(boardState);
        if (refToOpen) void workflowStudio.openRef(refToOpen);
      }
      tickLiveClock();
      return;
    }

    if (workflowStudioMounted) {
      workflowStudio.unmount();
      workflowStudioMounted = false;
    }

    if (!hasActiveRepo(boardState)) {
      batchActionBarEl.classList.add('hidden');
      unmountBoardView(mainEl);
      renderZeroRepoEmptyView(mainEl, boardState, transport, {
        onRepositoryChanged: async () => {
          resetViewStateForRepositoryChange();
          await refreshAll(false, true);
        },
        onUserConfigUpdated: async () => {
          await refreshAll(false, true);
        },
        onOpenWorkflowLibrary: () => {
          openWorkflowStudio();
        },
        onOpenSessionLocal: () => {
          void sessionLocalDrawer.open();
        }
      });
      return;
    }

    if (activeView === 'board') {
      renderBoardView(
        mainEl,
        boardState,
        { archivedSectionExpanded, collapsedTaskIds, selectedTaskIds },
        {
          onSelectTask: (id) => { void openDetail(id, false); },
          onToggleTaskSelection: (id, checked, shiftKey, orderedVisibleIds) => {
            if (shiftKey && lastSelectedTaskId !== null && orderedVisibleIds.length > 0) {
              const startIdx = orderedVisibleIds.indexOf(lastSelectedTaskId);
              const endIdx = orderedVisibleIds.indexOf(id);
              if (startIdx >= 0 && endIdx >= 0) {
                const lo = Math.min(startIdx, endIdx);
                const hi = Math.max(startIdx, endIdx);
                for (let i = lo; i <= hi; i++) {
                  if (checked) selectedTaskIds.add(orderedVisibleIds[i]);
                  else selectedTaskIds.delete(orderedVisibleIds[i]);
                }
              } else {
                if (checked) selectedTaskIds.add(id);
                else selectedTaskIds.delete(id);
              }
            } else {
              if (checked) selectedTaskIds.add(id);
              else selectedTaskIds.delete(id);
            }
            lastSelectedTaskId = id;
            renderMainView();
          },
          onToggleSectionSelection: (ids, checked) => {
            for (const id of ids) {
              if (checked) selectedTaskIds.add(id);
              else selectedTaskIds.delete(id);
            }
            renderMainView();
          },
          onOpenTaskFolder: (id) => {
            void (async () => {
              try {
                const res = await transport.openTaskStorageFolder(id);
                showToast(res.message || `已打开工单 #${id} 文件空间`);
              } catch (err) {
                showToast(`打开文件空间失败：${(err as Error).message}`);
              }
            })();
          },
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
              const targetTask = boardState?.snapshot?.tasks?.find(item => item.id === id);
              try {
                await transport.approvePlan(id, true, {
                  expectedRevision: targetTask?.revision,
                  expectedPlanSha256: targetTask?.currentPlanSha256 ?? undefined
                });
                showToast(`工单 #${id} 已批准并开工`);
                await refreshAll(false, true);
              } catch (err) {
                const handled = await handleStaleRevisionConflict(err, {
                  actionLabel: `批准工单 #${id} 方案`,
                  onRefresh: () => refreshAll(false, true)
                });
                if (!handled) {
                  showToast(`批准失败：${(err as Error).message}`);
                }
              }
            })();
          },
          onCompleteManualTask: (id) => {
            void (async () => {
              const target = boardState?.snapshot?.tasks?.find(item => item.id === id);
              const ok = await confirmAction(
                `确认人工参与工单 #${id}${target ? `《${target.title}》` : ''}已完成并解锁下游依赖工单吗？（如需填写处理备注或拉起 AI 协助会话，请点“取消”后点击卡片进入详情页）`,
                '确认完成人工工单',
                '确认完成'
              );
              if (!ok) return;
              try {
                await transport.completeTask(id, '人工确认完成');
                showToast(`人工参与工单 #${id} 已确认完成`);
                await refreshAll(false, true);
              } catch (err) {
                showToast(`标记完成失败：${(err as Error).message}`);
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
              } catch (err) {
                showToast(`批量归档失败：${(err as Error).message}`);
              }
            })();
          },
          onToggleTreeNode: (taskId) => {
            if (collapsedTaskIds.has(taskId)) {
              collapsedTaskIds.delete(taskId);
            } else {
              collapsedTaskIds.add(taskId);
            }
            renderMainView();
          },
          onSetTreeCollapsedAll: (parentIds, collapsed) => {
            for (const id of parentIds) {
              if (collapsed) collapsedTaskIds.add(id);
              else collapsedTaskIds.delete(id);
            }
            renderMainView();
          },
          onToggleArchivedSection: () => {
            archivedSectionExpanded = !archivedSectionExpanded;
            void refreshAll(false, true);
          }
        }
      );
    } else {
      unmountBoardView(mainEl);
      if (timelineReport) {
        renderTimelineView(mainEl, timelineReport, boardState.snapshot.tags || [], {
          onSelectTask: (id) => { void openDetail(id, false); },
          includeArchived: timelineIncludeArchived,
          onToggleIncludeArchived: () => {
            timelineIncludeArchived = !timelineIncludeArchived;
            void refreshAll(false, true);
          },
          rangePreset: filterState.timePreset !== 'all'
            ? (filterState.timePreset === 'custom' ? 'custom' : filterState.timePreset)
            : timelineRangePreset,
          onChangeRangePreset: (preset) => {
            timelineRangePreset = preset;
            if (filterState.timePreset !== 'all') {
              filterState.timePreset = 'all';
              filterTimePreset.value = 'all';
              customTimeWrap.classList.add('hidden');
            }
            void refreshAll(false, true);
          },
          ledgerReport
        });
      } else {
        mainEl.className = 'tree-page';
        mainEl.innerHTML = '<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>';
      }
    }

    tickLiveClock();
    taskModal.refresh(boardState);
    batchEditModal.refresh(boardState);
    tagManager.refresh(boardState);
    maintenanceModal.refresh(boardState);
    scheduleModal.refresh(boardState);
  }

  function cacheDetailPayload(taskId: number, payload: TaskDetailPayload): void {
    detailPayloadCache.delete(taskId);
    detailPayloadCache.set(taskId, payload);
    if (detailPayloadCache.size > 40) {
      const oldestKey = detailPayloadCache.keys().next().value;
      if (oldestKey !== undefined) {
        detailPayloadCache.delete(oldestKey);
      }
    }
  }

  function buildOptimisticDetailPayload(taskId: number): TaskDetailPayload | null {
    const snap = boardState?.snapshot;
    if (!snap) return null;
    const allTasks = snap.tasks || [];
    const task = allTasks.find(t => t.id === taskId);
    if (!task) return null;

    const byId = new Map<number, TaskItem>(allTasks.map(t => [t.id, t]));
    const tagById = new Map((snap.tags || []).map(tg => [tg.id, tg]));
    const parentTask = task.parentTaskId ? (byId.get(task.parentTaskId) ?? null) : null;
    const subtasks = allTasks.filter(t => t.parentTaskId === taskId);
    const dependents = allTasks.filter(t => (t.dependencyIds || []).includes(taskId));
    const prerequisites = (task.dependencyIds || [])
      .map(depId => byId.get(depId))
      .filter((dep): dep is TaskItem => Boolean(dep))
      .map(dep => ({
        taskId: dep.id,
        title: dep.title,
        status: dep.status,
        mergedCommitHash: dep.mergedCommitHash ?? null
      }));
    const tags = (task.tagIds || [])
      .map(id => tagById.get(id))
      .filter((tg): tg is NonNullable<typeof tg> => Boolean(tg));

    const testQueue = boardState?.testQueue;
    const candidateRuns: TestRunRecord[] = [
      ...(testQueue?.running || []),
      ...(testQueue?.queued || []),
      ...(testQueue?.recentCompleted || [])
    ];
    const latestTestRun = candidateRuns.find(r => r.taskId === taskId) ?? null;

    return {
      detail: {
        task,
        parentTask,
        subtasks,
        subtaskProgress: snap.subtaskProgressByTaskId?.[String(taskId)] ?? null,
        tags,
        prerequisites,
        dependents,
        events: [],
        stageSpans: [],
        messages: [],
        attachments: [],
        workspaceFiles: [],
        unreadMessageCount: snap.unreadMessageCounts?.[String(taskId)] ?? 0
      },
      sessionOpenHint: '',
      liveSessionState: null,
      waiterConnected: (boardState?.connectedWaiterTaskIds || []).includes(taskId),
      collabWaiterConnected: (boardState?.connectedCollabWaiterTaskIds || []).includes(taskId),
      mergeWaiterConnected: (boardState?.connectedMergeWaiterTaskIds || []).includes(taskId),
      pendingMergeRetry: (boardState?.pendingMergeRetryTaskIds || []).includes(taskId),
      isStaleSession: (snap.staleSessionTaskIds || []).includes(taskId),
      sessionActivity: snap.sessionActivities?.[String(taskId)] ?? null,
      latestTestRun
    };
  }

  function renderDetailPayload(payload: TaskDetailPayload): void {
    if (!payload?.detail?.task) {
      throw new Error('工单详情数据不完整');
    }
    const allTasksById = new Map<number, TaskItem>((boardState?.snapshot?.tasks || []).map(t => [t.id, t]));
    const activeMerge = boardState?.mergeQueue?.active ?? null;
    const mergeQueueEntry = boardState?.mergeQueue?.queued?.find(q => q.taskId === payload.detail.task.id);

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
        schedules: boardState?.snapshot?.scheduledTasks || [],
        allTasksById,
        activeMerge,
        mergeQueueEntry,
        hibernateActive: Boolean(boardState?.snapshot?.hibernateActive),
        adapters: boardState?.adapters || []
      }
    );
    tickLiveClock();
  }

  async function openDetail(taskId: number, silent: boolean): Promise<void> {
    if (silent) {
      const drawerEl = document.getElementById('detailDrawer');
      if (!drawerEl || drawerEl.classList.contains('hidden')) return;
    }

    const reqSeq = ++detailRequestSeq;
    selectedTaskId = taskId;

    if (!silent) {
      const cached = detailPayloadCache.get(taskId);
      let renderedCached = false;
      if (cached) {
        try {
          renderDetailPayload(cached);
          renderedCached = true;
        } catch {
          detailPayloadCache.delete(taskId);
        }
      }
      if (!renderedCached) {
        try {
          const optimisticPayload = buildOptimisticDetailPayload(taskId);
          if (optimisticPayload) {
            renderDetailPayload(optimisticPayload);
            const eventsSlot = document.getElementById('detailSlotEvents');
            if (eventsSlot) {
              eventsSlot.innerHTML = '<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>';
            }
          }
        } catch {
          // ignore optimistic pre-render errors and wait for authoritative server payload
        }
      }
    }

    try {
      const payload = await transport.getTask(taskId);
      if (reqSeq !== detailRequestSeq || selectedTaskId !== taskId) {
        return;
      }
      if (!payload?.detail?.task) {
        throw new Error('服务端返回的工单详情格式异常');
      }
      renderDetailPayload(payload);
      cacheDetailPayload(taskId, payload);
    } catch (err) {
      if (isUpdateReconnecting || systemLifecycleMode !== 'normal') return;
      if (!silent && reqSeq === detailRequestSeq && selectedTaskId === taskId) {
        showToast(`读取详情失败：${(err as Error).message}`);
      }
    }
  }

  async function refreshAll(silent = false, forceRender = false): Promise<void> {
    if (silent && systemLifecycleMode === 'stopped') return;
    if (refreshInFlight) {
      refreshPending = true;
      pendingForceRender = pendingForceRender || forceRender;
      pendingSilent = pendingSilent && silent;
      return;
    }
    refreshInFlight = true;
    try {
      const boardParams = buildFilterParams(filterState, archivedSectionExpanded);
      const nextBoard = await transport.getSnapshot(boardParams);
      const nextBoardSig = computeBoardSignature(nextBoard);
      const boardChanged = forceRender || !boardState || nextBoardSig !== lastBoardSignature;
      boardState = nextBoard;
      lastBoardSignature = nextBoardSig;
      followAgent.setRepoMeta({
        repoName: nextBoard.snapshot?.repositoryName || '',
        boardRevision: typeof nextBoard.boardRevision === 'number'
          ? nextBoard.boardRevision
          : (nextBoard.snapshot?.tasks || []).reduce((acc, item) => acc + (item.revision ?? 1), 0),
        latestSeq: nextBoard.latestActivitySeq
      });

      let timelineChanged = false;
      if (activeView === 'timeline' && hasActiveRepo(boardState)) {
        const effectiveTimelineFilter: FilterState = filterState.timePreset === 'all'
          ? { ...filterState, timePreset: timelineRangePreset }
          : filterState;
        const tlParams = buildFilterParams(effectiveTimelineFilter, timelineIncludeArchived);
        const [nextTimeline, nextLedger] = await Promise.all([
          transport.getTimeline(tlParams),
          transport.getLedgerAnalytics({ fromUtc: tlParams.fromUtc, toUtc: tlParams.toUtc }).catch(() => null)
        ]);
        const nextTlSig = JSON.stringify(nextTimeline);
        const nextLedgerSig = JSON.stringify(nextLedger);
        timelineChanged = forceRender || !timelineReport || nextTlSig !== lastTimelineSignature || nextLedgerSig !== lastLedgerSignature;
        timelineReport = nextTimeline;
        ledgerReport = nextLedger;
        lastTimelineSignature = nextTlSig;
        lastLedgerSignature = nextLedgerSig;
      }

      if (boardChanged || timelineChanged) {
        renderMainView();
      } else {
        renderHeaderAndPopovers();
      }

      const snapHibernated = hasActiveRepo(boardState) && (
        Boolean(boardState.snapshot.hibernateActive) || (boardState.snapshot.userPausedTaskCount ?? 0) > 0
      );
      if (snapHibernated || hibernateStatus?.hibernateActive || (hibernateStatus?.userPausedTaskCount ?? 0) > 0) {
        void syncHibernateStatus(true);
      }

      if (selectedTaskId !== null && hasActiveRepo(boardState)) {
        await openDetail(selectedTaskId, true);
      }
      if (activeView === 'workflows' && workflowStudioMounted) {
        void workflowStudio.refreshCatalogOnly();
      }
      void sessionLocalDrawer.refreshIfOpen();
    } catch (err) {
      if (isUpdateReconnecting || systemLifecycleMode !== 'normal') return;
      const msg = (err as Error).message || String(err);
      if (!boardState) {
        renderErrorState('暂时无法读取 AgentBoard 数据（将自动重试）', msg);
      } else if (!silent) {
        showToast(`刷新失败：${msg}`);
      }
    } finally {
      refreshInFlight = false;
      if (refreshPending) {
        const nextSilent = pendingSilent;
        const nextForceRender = pendingForceRender;
        refreshPending = false;
        pendingSilent = true;
        pendingForceRender = false;
        if (!(nextSilent && systemLifecycleMode === 'stopped')) {
          void refreshAll(nextSilent, nextForceRender);
        }
      }
    }
  }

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
    }, 'left');
  };
  followAgentBtn.onclick = (ev) => {
    ev.stopPropagation();
    togglePopover(followAgentPopoverEl, followAgentBtn, () => {
      followAgent.renderPopover();
    }, 'right');
  };
  queuePillBtn.onclick = (ev) => {
    ev.stopPropagation();
    if (!hasActiveRepo(boardState)) {
      repoManagerModal.open(boardState, 'repos');
      return;
    }
    togglePopover(queuePopoverEl, queuePillBtn, () => {
      if (boardState) renderQueuePopoverContent(queuePopoverEl, boardState, popoverCallbacks);
    }, 'right');
  };
  resourcePillBtn.onclick = (ev) => {
    ev.stopPropagation();
    togglePopover(resourcePopoverEl, resourcePillBtn, () => {
      if (boardState) renderResourcePopoverContent(resourcePopoverEl, boardState, popoverCallbacks);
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

  // 顶栏与菜单动作
  refreshBtn.onclick = () => { void refreshAll(false, true); };
  createBtn.onclick = () => { closeAllPopovers(); if (hasActiveRepo(boardState)) taskModal.openCreate(boardState, null); };
  sessionLocalBtn.onclick = () => { closeAllPopovers(); void sessionLocalDrawer.open(); };
  archiveBoxBtn.onclick = () => { closeAllPopovers(); void jumpToArchivedSection(); };
  document.getElementById('menuWorkflowLibraryBtn')!.onclick = () => { closeAllPopovers(); openWorkflowStudio(); };
  document.getElementById('menuSessionWorkflowsBtn')!.onclick = () => { closeAllPopovers(); void sessionLocalDrawer.open(); };
  document.getElementById('menuRepoMgrBtn')!.onclick = () => { closeAllPopovers(); repoManagerModal.open(boardState, 'repos'); };
  document.getElementById('menuPerfPlanBtn')!.onclick = () => { closeAllPopovers(); void openPerformancePlanModal(); };
  document.getElementById('menuTestProfilerBtn')!.onclick = () => {
    closeAllPopovers();
    if (hasActiveRepo(boardState)) void testProfilerModal.open(boardState);
    else showToast('请先添加或选择一个 Git 仓库');
  };
  document.getElementById('menuExtensionsBtn')!.onclick = () => {
    closeAllPopovers();
    void extensionPanelModal.open(boardState);
  };
  document.getElementById('menuFastForwardMainBtn')!.onclick = () => { closeAllPopovers(); openFastForwardModal(); };
  document.getElementById('menuScheduleBtn')!.onclick = () => { closeAllPopovers(); if (hasActiveRepo(boardState)) scheduleModal.open(boardState); else showToast('请先添加或选择一个 Git 仓库'); };
  document.getElementById('menuTagBtn')!.onclick = () => { closeAllPopovers(); if (hasActiveRepo(boardState)) tagManager.open(boardState); else showToast('请先添加或选择一个 Git 仓库'); };
  document.getElementById('menuMaintBtn')!.onclick = () => { closeAllPopovers(); if (hasActiveRepo(boardState)) maintenanceModal.open(boardState); else showToast('请先添加或选择一个 Git 仓库'); };
  document.getElementById('menuLogsBtn')!.onclick = () => { closeAllPopovers(); void logViewer.openLiveLogs(); };
  document.getElementById('menuUpdateBtn')!.onclick = () => { closeAllPopovers(); updateModal.open(); };
  document.getElementById('menuSystemBtn')!.onclick = () => { closeAllPopovers(); systemModal.open(); };
  document.getElementById('menuAttachBtn')!.onclick = () => {
    closeAllPopovers();
    if (!hasActiveRepo(boardState)) {
      showToast('请先添加或选择一个 Git 仓库');
      return;
    }
    openModal('attachModal', { focusSelector: '#inAttachSessionId' });
  };

  document.getElementById('closeAttachBtn')!.onclick = () => closeModal('attachModal');
  document.getElementById('cancelAttachBtn')!.onclick = () => closeModal('attachModal');
  document.getElementById('closePerfPlanModalBtn')!.onclick = () => closeModal('perfPlanModal');
  document.getElementById('closeFastForwardModalBtn')!.onclick = () => closeModal('fastForwardModal');
  document.getElementById('cancelFastForwardBtn')!.onclick = () => closeModal('fastForwardModal');

  document.getElementById('confirmFastForwardBtn')!.onclick = () => {
    const btn = document.getElementById('confirmFastForwardBtn') as HTMLButtonElement;
    const cleanUntracked = (document.getElementById('fastForwardCleanUntracked') as HTMLInputElement).checked;
    btn.disabled = true;
    btn.textContent = '正在快进...';
    void transport.fastForwardMain(cleanUntracked)
      .then(res => {
        closeModal('fastForwardModal');
        showToast(res.message || '本地 main 已快进至远端');
        return refreshAll(false, true);
      })
      .catch(err => {
        showToast(`快进本地 main 失败：${(err as Error).message}`);
      })
      .finally(() => {
        btn.disabled = false;
        btn.textContent = '确认快进本地 main';
      });
  };

  document.getElementById('closeDetailBtn')!.onclick = () => {
    requestCloseModal('detailDrawer', 'button');
  };

  const switchView = (next: ActiveView) => {
    if (activeView === next) return;
    activeView = next;
    updateLocationHashView(next, next === 'workflows' ? workflowStudio.getSelectedRef() : null);
    renderMainView();
    if (next === 'timeline') {
      void refreshAll(false, true);
    }
  };
  document.getElementById('viewBoardBtn')!.onclick = () => switchView('board');
  document.getElementById('viewTimelineBtn')!.onclick = () => switchView('timeline');
  document.getElementById('viewWorkflowsBtn')!.onclick = () => switchView('workflows');

  window.addEventListener('hashchange', () => {
    const parsed = parseLocationHashView();
    if (!parsed.view) return;
    if (parsed.view === 'workflows') {
      openWorkflowStudio(parsed.ref);
    } else {
      switchView(parsed.view);
    }
  });

  hibernateBtn.onclick = () => {
    const info = getEffectiveHibernateSummary();
    if (info.isHibernated || info.userPausedCount > 0) {
      void handleResumeAll();
    } else {
      void handleHibernateAll();
    }
  };

  pauseDispatchBtn.onclick = () => {
    if (!hasActiveRepo(boardState)) return;
    const nextPaused = !boardState.snapshot.dispatchPaused;
    void popoverCallbacks.onUpdateRuntime(nextPaused).then(() => {
      showToast(nextPaused ? '已暂停自动派发新任务（不中断现有会话）' : '已恢复自动派发');
    }).catch(err => {
      showToast(`更新派发状态失败：${(err as Error).message}`);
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
        closeModal('attachModal');
        showToast(`已绑定现有会话为工单 #${created.id}`);
        await refreshAll(false, true);
      } catch (err) {
        showToast(`绑定失败：${(err as Error).message}`);
      }
    })();
  });

  // 研发工具标配快捷键：Esc 关闭浮层（模态框由 modalManager 按栈顶处理），/ 聚焦搜索，1/2 切视图
  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      closeAllPopovers();
      if (getTopModalId() === null && selectedTaskIds.size > 0) {
        selectedTaskIds.clear();
        lastSelectedTaskId = null;
        renderMainView();
      }
      return;
    }

    if (getTopModalId() !== null) return;

    const tag = (ev.target as HTMLElement | null)?.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    if (isTyping || ev.ctrlKey || ev.metaKey || ev.altKey) return;

    if (ev.key === '/') {
      if (activeView !== 'workflows') {
        ev.preventDefault();
        filterSearch.focus();
        filterSearch.select();
      }
    } else if (ev.key === '1') {
      switchView('board');
    } else if (ev.key === '2') {
      switchView('timeline');
    } else if (ev.key === '3') {
      switchView('workflows');
    }
  });

  window.addEventListener('error', (ev) => {
    renderErrorState('看板脚本运行异常', ev.message || '未知脚本错误');
  });
  window.addEventListener('unhandledrejection', (ev) => {
    if (isUpdateReconnecting || systemLifecycleMode !== 'normal') return;
    const reason = ev.reason instanceof Error ? ev.reason.message : String(ev.reason ?? '未知异步错误');
    renderErrorState('看板异步请求异常', reason);
  });

  void (async () => {
    try {
      await transport.connect(
        (initialPayload) => {
          if (!initialPayload || typeof initialPayload !== 'object' || (!('snapshot' in initialPayload) && !('hasActiveRepository' in initialPayload))) {
            return;
          }
          boardState = initialPayload;
          lastBoardSignature = computeBoardSignature(initialPayload);
          followAgent.setRepoMeta({
            repoName: initialPayload.snapshot?.repositoryName || '',
            boardRevision: typeof initialPayload.boardRevision === 'number'
              ? initialPayload.boardRevision
              : (initialPayload.snapshot?.tasks || []).reduce((acc, item) => acc + (item.revision ?? 1), 0),
            latestSeq: initialPayload.latestActivitySeq
          });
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
      // 仅调用一次本地只读状态接口，用于展示当前版本号、上次热更新结果与休眠状态（零外网请求）
      void updateModal.loadInitialStatus();
      void syncHibernateStatus(true);
    } catch (err) {
      renderErrorState('连接 AgentBoard 失败', (err as Error).message || String(err));
    }
  })();
}
