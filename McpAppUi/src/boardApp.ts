import {
  createRefreshController,
  hasActiveRepo,
  parseLocationHashView,
  updateLocationHashView,
  type ActiveView
} from './app/refreshController';
import { renderBatchActionBar } from './components/batchActionBar';
import { createBatchEditModal } from './components/batchEditModal';
import { createBrickCatalogAndDraftModal } from './components/brickCatalogAndDraftModal';
import { createDelegatedWorkflowDrawer } from './components/delegatedWorkflowDrawer';
import {
  clearDetailDrawerCaches,
  hasUnsavedDetailChanges,
  openDetailCheckpointsForTask,
  renderDetailDrawer,
  resetDetailDrawerState
} from './components/detailDrawer';
import { createDocViewerModal } from './components/docViewerModal';
import { createExtensionPanelModal } from './components/extensionPanel';
import { createFollowAgentController } from './components/followAgent';
import { createHeaderToolbarController, type RepoSwitcherCallbacks } from './components/headerToolbar';
import { createHibernatePanelController } from './components/hibernatePanel';
import { startLiveClock, tickLiveClock } from './components/liveClock';
import { createLogViewerModal } from './components/logViewerModal';
import { createMaintenanceModal } from './components/maintenanceModal';
import { renderPerformancePlanModal, type PerformancePlanModalCallbacks } from './components/performancePlanModal';
import type { PopoverCallbacks } from './components/queuePopover';
import { createRepoManagerModal, renderZeroRepoEmptyView } from './components/repoManagerModal';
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
  TaskDetailPayload,
  TaskItem,
  TaskLedgerSummaryReport,
  TestRunRecord,
  TimelineRangePreset,
  TimelineReport
} from './types';
import { confirmAction, esc, showToast } from './utils';
import { handleStaleRevisionConflict } from './utils/conflictGuard';
import { closeModal, getTopModalId, openModal, registerModal, requestCloseModal } from './utils/modalManager';
import { initThemeSystem } from './utils/theme';
import { invalidateWorkflowCatalogCache } from './utils/workflowUi';
import { renderBoardView, scrollBoardToSection, scrollBoardToTask, unmountBoardView } from './views/boardView';
import { renderTimelineView } from './views/timelineView';
import { createWorkflowStudioView } from './views/workflowStudioView';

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
  let isUpdateReconnecting = false;
  let updateReconnectMessage = '';
  let systemLifecycleMode: SystemLifecycleUiMode = 'normal';
  let systemLifecycleMessage = '';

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
  const batchActionBarEl = document.getElementById('batchActionBar')!;
  const refreshBtn = document.getElementById('refreshBtn')!;
  const createBtn = document.getElementById('createBtn')!;
  const archiveBoxBtn = document.getElementById('archiveBoxBtn')!;
  const sessionLocalBtn = document.getElementById('sessionLocalBtn')!;
  const sessionLocalBadge = document.getElementById('sessionLocalBadge')!;
  const delegatedBtn = document.getElementById('delegatedBtn')!;
  const delegatedBadge = document.getElementById('delegatedBadge')!;
  const brickDraftBtn = document.getElementById('brickDraftBtn')!;
  const brickDraftBadge = document.getElementById('brickDraftBadge')!;

  startLiveClock();

  const followAgent = createFollowAgentController({
    onLocateTask: (taskId) => {
      if (activeView !== 'board') {
        activeView = 'board';
        updateLocationHashView('board');
        renderMainView();
      }
      if (!scrollBoardToTask(mainEl, taskId)) {
        void refreshController.refreshAll(true, true).then(() => {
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
      void refreshController.refreshAll(true, false);
    }
  });

  const resetViewStateForRepositoryChange = () => {
    closeDetailDrawer();
    clearDetailDrawerCaches();
    invalidateWorkflowCatalogCache();
    testProfilerModal.reset();
    extensionPanelModal.reset();
    sessionLocalDrawer.resetCaches();
    brickCatalogAndDraftModal.resetCaches();
    delegatedWorkflowDrawer.resetCaches();
    archivedSectionExpanded = false;
    collapsedTaskIds.clear();
    selectedTaskIds.clear();
    lastSelectedTaskId = null;
    detailPayloadCache.clear();
    filterState.selectedTagId = null;
    filterState.search = '';
    headerToolbar.resetFilterInputs();
    timelineReport = null;
    ledgerReport = null;
    refreshController.resetSignatures();
    workflowStudio.resetForRepositoryChange();
  };

  const repoManagerModal = createRepoManagerModal(transport, {
    onRepositoryChanged: async () => {
      resetViewStateForRepositoryChange();
      await refreshController.refreshAll(false, true);
    },
    onUserConfigUpdated: async () => {
      await refreshController.refreshAll(false, true);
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
      await refreshController.refreshAll(false, true);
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
      await refreshController.refreshAll(false, true);
    },
    openUserTierConfig
  );

  const tagManager = createTagManagerModal(transport, async () => {
    await refreshController.refreshAll(false, true);
  });

  const maintenanceModal = createMaintenanceModal(
    transport,
    async () => {
      await refreshController.refreshAll(false, true);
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
      headerToolbar.renderSystemAlertBar(warningSchedules);
    },
    onStatusLoaded: (status) => {
      const metaEl = document.getElementById('menuUpdateMeta');
      if (metaEl) {
        const ver = formatVersionTag(status.currentVersion);
        metaEl.textContent = status.lastCheck?.hasUpdate ? `${ver} · 有新版` : ver;
      }
    },
    onUpdateCompleted: async () => {
      await refreshController.refreshAll(false, true);
    }
  });

  const systemModal = createSystemModal(transport, {
    onLifecycleModeChange: (mode, message) => {
      systemLifecycleMode = mode;
      systemLifecycleMessage = message || '';
      const warningSchedules = (boardState?.snapshot?.scheduledTasks || []).filter(s => s.hasOverlapWarning);
      headerToolbar.renderSystemAlertBar(warningSchedules);
    },
    onRestartCompleted: async () => {
      await refreshController.refreshAll(false, true);
    }
  });

  const scheduleModal = createScheduleModal(
    transport,
    async () => {
      await refreshController.refreshAll(false, true);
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

  const brickCatalogAndDraftModal = createBrickCatalogAndDraftModal(transport, {
    onPendingCountChanged: (pendingCount) => {
      const metaEl = document.getElementById('menuBrickDraftMeta');
      if (metaEl) {
        metaEl.textContent = pendingCount > 0 ? `⚠ ${pendingCount} 待审` : '';
      }
      if (pendingCount > 0) {
        brickDraftBadge.textContent = String(pendingCount);
        brickDraftBadge.classList.remove('hidden');
        brickDraftBtn.classList.add('btn-warn');
      } else {
        brickDraftBadge.classList.add('hidden');
        brickDraftBtn.classList.remove('btn-warn');
      }
    },
    onOpenWorkflowStudio: (wfRef) => {
      openWorkflowStudio(wfRef);
    },
    onOpenTaskDetail: (taskId) => {
      void openDetail(taskId, false);
    },
    onLibraryChanged: async () => {
      await refreshController.refreshAll(true, false);
    }
  });

  const delegatedWorkflowDrawer = createDelegatedWorkflowDrawer(transport, {
    onCountsChanged: (activeCount) => {
      const metaEl = document.getElementById('menuDelegationsMeta');
      if (metaEl) {
        metaEl.textContent = activeCount > 0 ? `${activeCount} 活跃` : '';
      }
      if (activeCount > 0) {
        delegatedBadge.textContent = String(activeCount);
        delegatedBadge.classList.remove('hidden');
      } else {
        delegatedBadge.classList.add('hidden');
      }
    },
    onOpenWorkflowStudio: (wfRef) => {
      openWorkflowStudio(wfRef);
    }
  });

  const workflowStudio = createWorkflowStudioView(transport, {
    onLibraryChanged: async () => {
      await refreshController.refreshAll(false, true);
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

  const popoverCallbacks: PopoverCallbacks = {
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
        await refreshController.refreshAll(false, true);
      } catch (err) {
        showToast(`更新运行配置失败：${(err as Error).message}`);
      }
    },
    onProbeAntigravity: async () => {
      try {
        const res = await transport.probeAntigravity();
        showToast(res.message || (res.connected ? 'Antigravity 连接正常' : 'Antigravity 未连接'));
        await refreshController.refreshAll(false, true);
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
          await refreshController.refreshAll(false, true);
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
        await refreshController.refreshAll(false, true);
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
        await refreshController.refreshAll(false, true);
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
        await refreshController.refreshAll(false, true);
        void hibernatePanel.syncStatus(true);
      } catch (err) {
        showToast(`应用性能预设失败：${(err as Error).message}`);
      }
    },
    onOpenPerformancePlanModal: () => {
      headerToolbar.closeAllPopovers();
      void openPerformancePlanModal();
    },
    onOpenTestProfilerModal: () => {
      headerToolbar.closeAllPopovers();
      if (hasActiveRepo(boardState)) {
        void testProfilerModal.open(boardState);
      }
    },
    onShowToast: (msg: string) => {
      showToast(msg);
    }
  };

  const repoSwitcherCallbacks: RepoSwitcherCallbacks = {
    onSwitchRepo: async (repoId: string) => {
      try {
        const res = await transport.switchRepository(repoId);
        showToast(`已切换仓库：${res.repository.name}`);
        resetViewStateForRepositoryChange();
        await refreshController.refreshAll(false, true);
      } catch (err) {
        showToast(`切换仓库失败：${(err as Error).message}`);
      }
    },
    onOpenManager: (tab: 'repos' | 'user') => {
      repoManagerModal.open(boardState, tab);
    }
  };

  const hibernatePanel = createHibernatePanelController(transport, {
    getBoardState: () => boardState,
    onRefreshAll: (silent, forceRender) => refreshController.refreshAll(silent, forceRender),
    onToggleDispatchPaused: (nextPaused) => popoverCallbacks.onUpdateRuntime(nextPaused)
  });

  const renderBatchBar = () => {
    renderBatchActionBar({
      batchActionBarEl,
      transport,
      getBoardState: () => boardState,
      getActiveView: () => activeView,
      selectedTaskIds,
      clearLastSelectedTaskId: () => { lastSelectedTaskId = null; },
      getSelectedTaskId: () => selectedTaskId,
      onCloseDetailDrawer: closeDetailDrawer,
      onOpenBatchEdit: (state, tasks) => batchEditModal.open(state, tasks),
      onRenderMainView: renderMainView,
      onRefreshAll: (silent, forceRender) => refreshController.refreshAll(silent, forceRender)
    });
  };

  const headerToolbar = createHeaderToolbarController({
    getBoardState: () => boardState,
    getActiveView: () => activeView,
    filterState,
    popoverCallbacks,
    repoSwitcherCallbacks,
    isUpdateReconnecting: () => isUpdateReconnecting,
    getUpdateReconnectMessage: () => updateReconnectMessage,
    getSystemLifecycleMode: () => systemLifecycleMode,
    getSystemLifecycleMessage: () => systemLifecycleMessage,
    onRenderHibernateControlsAndBanner: () => hibernatePanel.renderControlsAndBanner(),
    onRenderBatchActionBar: renderBatchBar,
    onRenderFollowAgentPopover: () => followAgent.renderPopover(),
    onOpenUpdateModal: () => updateModal.open(),
    onOpenSystemModal: () => systemModal.open(),
    onReconnectSystem: () => systemModal.reconnect(),
    onOpenScheduleModal: (state) => scheduleModal.open(state),
    onOpenDetail: (taskId) => { void openDetail(taskId, false); },
    onOpenRepoManager: (state, tab) => repoManagerModal.open(state, tab),
    onTimelineThemeChanged: () => {
      if (activeView === 'timeline' && boardState && timelineReport && hasActiveRepo(boardState)) {
        renderMainView();
      }
    },
    onRefreshAll: (silent, forceRender) => refreshController.refreshAll(silent, forceRender)
  });

  const refreshController = createRefreshController(transport, {
    getBoardState: () => boardState,
    setBoardState: (next) => { boardState = next; },
    getTimelineReport: () => timelineReport,
    setTimelineReport: (next) => { timelineReport = next; },
    setLedgerReport: (next) => { ledgerReport = next; },
    getActiveView: () => activeView,
    getFilterState: () => filterState,
    getArchivedSectionExpanded: () => archivedSectionExpanded,
    getTimelineIncludeArchived: () => timelineIncludeArchived,
    getTimelineRangePreset: () => timelineRangePreset,
    getSelectedTaskId: () => selectedTaskId,
    isWorkflowStudioMounted: () => workflowStudioMounted,
    isUpdateReconnecting: () => isUpdateReconnecting,
    getSystemLifecycleMode: () => systemLifecycleMode,
    isHibernateTrackingActive: () => hibernatePanel.isTrackingActive(),
    onFollowAgentRepoMeta: (meta) => followAgent.setRepoMeta(meta),
    liveEventCallbacks: {
      onConnectionState: (state) => followAgent.setConnectionState(state),
      onConnectedMeta: (meta) => {
        if (typeof meta.latestSeq === 'number') {
          followAgent.setRepoMeta({ latestSeq: meta.latestSeq });
        }
      },
      onActivity: (evt) => followAgent.handleActivity(evt),
      onResyncRequired: (info) => followAgent.handleResyncRequired(info)
    },
    onRenderMainView: () => renderMainView(),
    onRenderHeaderAndPopovers: () => headerToolbar.renderHeaderAndPopovers(),
    onSyncHibernateStatus: (silent) => { void hibernatePanel.syncStatus(silent); },
    onOpenDetailSilent: (taskId) => openDetail(taskId, true),
    onRefreshWorkflowCatalog: () => { void workflowStudio.refreshCatalogOnly(); },
    onRefreshSessionLocalIfOpen: () => {
      void sessionLocalDrawer.refreshIfOpen();
      void delegatedWorkflowDrawer.refreshIfOpen();
      void brickCatalogAndDraftModal.refreshIfOpen();
    },
    onRenderErrorState: (title, detail) => renderErrorState(title, detail),
    onInitialConnected: () => {
      // 仅调用一次本地只读状态接口，用于展示当前版本号、上次热更新结果与休眠状态（零外网请求）
      void updateModal.loadInitialStatus();
      void hibernatePanel.syncStatus(true);
    }
  });

  const perfPlanCallbacks: PerformancePlanModalCallbacks = {
    onRefresh: () => transport.getPerformancePlans(),
    onSetEnabled: async (enabled) => {
      const next = await transport.setPerformancePlanEnabled(enabled);
      await refreshController.refreshAll(true, true);
      return next;
    },
    onSavePreset: async (preset) => {
      const res = await transport.savePerformancePreset(preset);
      await refreshController.refreshAll(true, true);
      return res.snapshot;
    },
    onDeletePreset: async (presetId) => {
      const next = await transport.deletePerformancePreset(presetId);
      await refreshController.refreshAll(true, true);
      return next;
    },
    onApplyPreset: async (presetId, notify) => {
      const res = await transport.applyPerformancePreset(presetId, notify);
      await refreshController.refreshAll(true, true);
      void hibernatePanel.syncStatus(true);
      return res;
    },
    onSaveRule: async (rule) => {
      const res = await transport.savePerformanceRule(rule);
      await refreshController.refreshAll(true, true);
      return res.snapshot;
    },
    onDeleteRule: async (ruleId) => {
      const next = await transport.deletePerformanceRule(ruleId);
      await refreshController.refreshAll(true, true);
      return next;
    },
    onToggleRule: async (ruleId, enabled) => {
      const res = await transport.togglePerformanceRule(ruleId, enabled);
      await refreshController.refreshAll(true, true);
      return res.snapshot;
    },
    onApplyTemplate: async (replaceExisting) => {
      const next = await transport.applyPerformanceTemplate(replaceExisting);
      await refreshController.refreshAll(true, true);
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
        await refreshController.refreshAll(false, true);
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
    if (btn) btn.onclick = () => { void refreshController.refreshAll(false, true); };
  }

  function renderMainView(): void {
    if (!boardState) return;
    headerToolbar.renderHeaderAndPopovers();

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
          await refreshController.refreshAll(false, true);
        },
        onUserConfigUpdated: async () => {
          await refreshController.refreshAll(false, true);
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
                await refreshController.refreshAll(false, true);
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
                await refreshController.refreshAll(false, true);
              } catch (err) {
                const handled = await handleStaleRevisionConflict(err, {
                  actionLabel: `批准工单 #${id} 方案`,
                  onRefresh: () => refreshController.refreshAll(false, true)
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
                await refreshController.refreshAll(false, true);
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
                await refreshController.refreshAll(false, true);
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
                await refreshController.refreshAll(false, true);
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
                await refreshController.refreshAll(false, true);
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
                await refreshController.refreshAll(false, true);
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
            void refreshController.refreshAll(false, true);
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
            void refreshController.refreshAll(false, true);
          },
          rangePreset: filterState.timePreset !== 'all'
            ? (filterState.timePreset === 'custom' ? 'custom' : filterState.timePreset)
            : timelineRangePreset,
          onChangeRangePreset: (preset) => {
            timelineRangePreset = preset;
            if (filterState.timePreset !== 'all') {
              filterState.timePreset = 'all';
              headerToolbar.hideCustomTimeWrap();
            }
            void refreshController.refreshAll(false, true);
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
        onRefresh: () => refreshController.refreshAll(true, true),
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

  // 顶栏与菜单动作
  refreshBtn.onclick = () => { void refreshController.refreshAll(false, true); };
  createBtn.onclick = () => { headerToolbar.closeAllPopovers(); if (hasActiveRepo(boardState)) taskModal.openCreate(boardState, null); };
  sessionLocalBtn.onclick = () => { headerToolbar.closeAllPopovers(); void sessionLocalDrawer.open(); };
  delegatedBtn.onclick = () => { headerToolbar.closeAllPopovers(); void delegatedWorkflowDrawer.open(); };
  brickDraftBtn.onclick = () => { headerToolbar.closeAllPopovers(); void brickCatalogAndDraftModal.open(); };
  archiveBoxBtn.onclick = () => { headerToolbar.closeAllPopovers(); void jumpToArchivedSection(); };
  document.getElementById('menuWorkflowLibraryBtn')!.onclick = () => { headerToolbar.closeAllPopovers(); openWorkflowStudio(); };
  document.getElementById('menuBrickDraftBtn')!.onclick = () => { headerToolbar.closeAllPopovers(); void brickCatalogAndDraftModal.open(); };
  document.getElementById('menuDelegationsBtn')!.onclick = () => { headerToolbar.closeAllPopovers(); void delegatedWorkflowDrawer.open(); };
  document.getElementById('menuSessionWorkflowsBtn')!.onclick = () => { headerToolbar.closeAllPopovers(); void sessionLocalDrawer.open(); };
  document.getElementById('menuRepoMgrBtn')!.onclick = () => { headerToolbar.closeAllPopovers(); repoManagerModal.open(boardState, 'repos'); };
  document.getElementById('menuPerfPlanBtn')!.onclick = () => { headerToolbar.closeAllPopovers(); void openPerformancePlanModal(); };
  document.getElementById('menuTestProfilerBtn')!.onclick = () => {
    headerToolbar.closeAllPopovers();
    if (hasActiveRepo(boardState)) void testProfilerModal.open(boardState);
    else showToast('请先添加或选择一个 Git 仓库');
  };
  document.getElementById('menuExtensionsBtn')!.onclick = () => {
    headerToolbar.closeAllPopovers();
    void extensionPanelModal.open(boardState);
  };
  document.getElementById('menuFastForwardMainBtn')!.onclick = () => { headerToolbar.closeAllPopovers(); openFastForwardModal(); };
  document.getElementById('menuScheduleBtn')!.onclick = () => { headerToolbar.closeAllPopovers(); if (hasActiveRepo(boardState)) scheduleModal.open(boardState); else showToast('请先添加或选择一个 Git 仓库'); };
  document.getElementById('menuTagBtn')!.onclick = () => { headerToolbar.closeAllPopovers(); if (hasActiveRepo(boardState)) tagManager.open(boardState); else showToast('请先添加或选择一个 Git 仓库'); };
  document.getElementById('menuMaintBtn')!.onclick = () => { headerToolbar.closeAllPopovers(); if (hasActiveRepo(boardState)) maintenanceModal.open(boardState); else showToast('请先添加或选择一个 Git 仓库'); };
  document.getElementById('menuLogsBtn')!.onclick = () => { headerToolbar.closeAllPopovers(); void logViewer.openLiveLogs(); };
  document.getElementById('menuUpdateBtn')!.onclick = () => { headerToolbar.closeAllPopovers(); updateModal.open(); };
  document.getElementById('menuSystemBtn')!.onclick = () => { headerToolbar.closeAllPopovers(); systemModal.open(); };
  document.getElementById('menuAttachBtn')!.onclick = () => {
    headerToolbar.closeAllPopovers();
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
        return refreshController.refreshAll(false, true);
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
      void refreshController.refreshAll(false, true);
    }
  };
  document.getElementById('viewBoardBtn')!.onclick = () => switchView('board');
  document.getElementById('viewTimelineBtn')!.onclick = () => switchView('timeline');
  document.getElementById('viewWorkflowsBtn')!.onclick = () => switchView('workflows');

  refreshController.bindHashChange({
    onOpenWorkflowStudio: (ref) => openWorkflowStudio(ref),
    onSwitchView: (view) => switchView(view)
  });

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
        await refreshController.refreshAll(false, true);
      } catch (err) {
        showToast(`绑定失败：${(err as Error).message}`);
      }
    })();
  });

  // 研发工具标配快捷键：Esc 关闭浮层（模态框由 modalManager 按栈顶处理），/ 聚焦搜索，1/2/3 切视图
  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      headerToolbar.closeAllPopovers();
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
        headerToolbar.focusSearch();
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

  refreshController.connectAndStart();
}
