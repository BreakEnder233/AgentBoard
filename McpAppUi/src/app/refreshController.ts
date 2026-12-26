import type { SystemLifecycleUiMode } from '../components/systemModal';
import type { BoardTransport, LiveEventCallbacks } from '../transport';
import type {
  BoardPayload,
  FilterState,
  TaskLedgerSummaryReport,
  TimelineRangePreset,
  TimelineReport
} from '../types';
import { buildFilterParams, showToast } from '../utils';

export type ActiveView = 'board' | 'timeline' | 'workflows';

export type ActiveBoardPayload = BoardPayload & {
  hasActiveRepository: true;
  snapshot: NonNullable<BoardPayload['snapshot']>;
};

export function hasActiveRepo(state: BoardPayload | null): state is ActiveBoardPayload {
  return Boolean(state && state.hasActiveRepository !== false && state.snapshot);
}

export function parseLocationHashView(): { view?: ActiveView; ref?: string } {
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

export function updateLocationHashView(view: ActiveView, ref?: string | null): void {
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

export function computeBoardSignature(payload: BoardPayload): string {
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

export interface RefreshControllerDeps {
  getBoardState: () => BoardPayload | null;
  setBoardState: (next: BoardPayload) => void;
  getTimelineReport: () => TimelineReport | null;
  setTimelineReport: (next: TimelineReport | null) => void;
  setLedgerReport: (next: TaskLedgerSummaryReport | null) => void;
  getActiveView: () => ActiveView;
  getFilterState: () => FilterState;
  getArchivedSectionExpanded: () => boolean;
  getTimelineIncludeArchived: () => boolean;
  getTimelineRangePreset: () => TimelineRangePreset;
  getSelectedTaskId: () => number | null;
  isWorkflowStudioMounted: () => boolean;
  isUpdateReconnecting: () => boolean;
  getSystemLifecycleMode: () => SystemLifecycleUiMode;
  isHibernateTrackingActive: () => boolean;
  onFollowAgentRepoMeta: (meta: { repoName?: string; boardRevision?: number; latestSeq?: number }) => void;
  liveEventCallbacks?: LiveEventCallbacks;
  onRenderMainView: () => void;
  onRenderHeaderAndPopovers: () => void;
  onSyncHibernateStatus: (silent: boolean) => void;
  onOpenDetailSilent: (taskId: number) => Promise<void>;
  onRefreshWorkflowCatalog: () => void;
  onRefreshSessionLocalIfOpen: () => void;
  onRenderErrorState: (title: string, detail: string) => void;
  onInitialConnected?: () => void;
}

export interface RefreshController {
  refreshAll(silent?: boolean, forceRender?: boolean): Promise<void>;
  resetSignatures(): void;
  connectAndStart(): void;
  bindHashChange(handlers: { onOpenWorkflowStudio: (ref?: string) => void; onSwitchView: (view: ActiveView) => void }): void;
}

export function createRefreshController(
  transport: BoardTransport,
  deps: RefreshControllerDeps
): RefreshController {
  let refreshInFlight = false;
  let refreshPending = false;
  let pendingSilent = true;
  let pendingForceRender = false;
  let lastBoardSignature = '';
  let lastTimelineSignature = '';
  let lastLedgerSignature = '';

  const applyFollowAgentMeta = (payload: BoardPayload): void => {
    deps.onFollowAgentRepoMeta({
      repoName: payload.snapshot?.repositoryName || '',
      boardRevision: typeof payload.boardRevision === 'number'
        ? payload.boardRevision
        : (payload.snapshot?.tasks || []).reduce((acc, item) => acc + (item.revision ?? 1), 0),
      latestSeq: payload.latestActivitySeq
    });
  };

  async function refreshAll(silent = false, forceRender = false): Promise<void> {
    if (silent && deps.getSystemLifecycleMode() === 'stopped') return;
    if (refreshInFlight) {
      refreshPending = true;
      pendingForceRender = pendingForceRender || forceRender;
      pendingSilent = pendingSilent && silent;
      return;
    }
    refreshInFlight = true;
    try {
      const filterState = deps.getFilterState();
      const boardParams = buildFilterParams(filterState, deps.getArchivedSectionExpanded());
      const nextBoard = await transport.getSnapshot(boardParams);
      const nextBoardSig = computeBoardSignature(nextBoard);
      const prevBoard = deps.getBoardState();
      const boardChanged = forceRender || !prevBoard || nextBoardSig !== lastBoardSignature;
      deps.setBoardState(nextBoard);
      lastBoardSignature = nextBoardSig;
      applyFollowAgentMeta(nextBoard);

      let timelineChanged = false;
      if (deps.getActiveView() === 'timeline' && hasActiveRepo(nextBoard)) {
        const effectiveTimelineFilter: FilterState = filterState.timePreset === 'all'
          ? { ...filterState, timePreset: deps.getTimelineRangePreset() }
          : filterState;
        const tlParams = buildFilterParams(effectiveTimelineFilter, deps.getTimelineIncludeArchived());
        const [nextTimeline, nextLedger] = await Promise.all([
          transport.getTimeline(tlParams),
          transport.getLedgerAnalytics({ fromUtc: tlParams.fromUtc, toUtc: tlParams.toUtc }).catch(() => null)
        ]);
        const nextTlSig = JSON.stringify(nextTimeline);
        const nextLedgerSig = JSON.stringify(nextLedger);
        timelineChanged = forceRender
          || !deps.getTimelineReport()
          || nextTlSig !== lastTimelineSignature
          || nextLedgerSig !== lastLedgerSignature;
        deps.setTimelineReport(nextTimeline);
        deps.setLedgerReport(nextLedger);
        lastTimelineSignature = nextTlSig;
        lastLedgerSignature = nextLedgerSig;
      }

      if (boardChanged || timelineChanged) {
        deps.onRenderMainView();
      } else {
        deps.onRenderHeaderAndPopovers();
      }

      const snapHibernated = hasActiveRepo(nextBoard) && (
        Boolean(nextBoard.snapshot.hibernateActive) || (nextBoard.snapshot.userPausedTaskCount ?? 0) > 0
      );
      if (snapHibernated || deps.isHibernateTrackingActive()) {
        deps.onSyncHibernateStatus(true);
      }

      const selectedTaskId = deps.getSelectedTaskId();
      if (selectedTaskId !== null && hasActiveRepo(nextBoard)) {
        await deps.onOpenDetailSilent(selectedTaskId);
      }
      if (deps.getActiveView() === 'workflows' && deps.isWorkflowStudioMounted()) {
        deps.onRefreshWorkflowCatalog();
      }
      deps.onRefreshSessionLocalIfOpen();
    } catch (err) {
      if (deps.isUpdateReconnecting() || deps.getSystemLifecycleMode() !== 'normal') return;
      const msg = (err as Error).message || String(err);
      if (!deps.getBoardState()) {
        deps.onRenderErrorState('暂时无法读取 AgentBoard 数据（将自动重试）', msg);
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
        if (!(nextSilent && deps.getSystemLifecycleMode() === 'stopped')) {
          void refreshAll(nextSilent, nextForceRender);
        }
      }
    }
  }

  if (deps.liveEventCallbacks) {
    transport.setLiveEventCallbacks?.({
      ...deps.liveEventCallbacks,
      onResyncRequired: (info) => {
        deps.liveEventCallbacks?.onResyncRequired?.(info);
        void refreshAll(true, true);
      }
    });
  }

  return {
    refreshAll,
    resetSignatures() {
      lastBoardSignature = '';
      lastTimelineSignature = '';
      lastLedgerSignature = '';
    },
    connectAndStart() {
      void (async () => {
        try {
          await transport.connect(
            (initialPayload) => {
              if (
                !initialPayload
                || typeof initialPayload !== 'object'
                || (!('snapshot' in initialPayload) && !('hasActiveRepository' in initialPayload))
              ) {
                return;
              }
              deps.setBoardState(initialPayload);
              lastBoardSignature = computeBoardSignature(initialPayload);
              applyFollowAgentMeta(initialPayload);
              deps.onRenderMainView();
            },
            () => { void refreshAll(true, false); },
            (statusText) => {
              const sub = document.getElementById('bootSubText');
              if (sub && !deps.getBoardState()) sub.textContent = statusText;
            }
          );

          if (!deps.getBoardState()) {
            await refreshAll(false, true);
          }
          deps.onInitialConnected?.();
        } catch (err) {
          deps.onRenderErrorState('连接 AgentBoard 失败', (err as Error).message || String(err));
        }
      })();
    },
    bindHashChange(handlers) {
      window.addEventListener('hashchange', () => {
        const parsed = parseLocationHashView();
        if (!parsed.view) return;
        if (parsed.view === 'workflows') {
          handlers.onOpenWorkflowStudio(parsed.ref);
        } else {
          handlers.onSwitchView(parsed.view);
        }
      });
    }
  };
}
