import type {
  ActiveMergeStatus,
  AdapterStatusItem,
  MergeQueueEntrySnapshot,
  ScheduledTaskItem,
  TaskAttachment,
  TaskCommitInspection,
  TaskGovernanceDetailPayload,
  TaskItem,
  TaskSteeringListPayload,
  VcsCheckpointInfo,
  WorkflowAnalyticsPayload,
  WorkflowPendingApprovalPayload,
  WorkflowRetryMode,
  WorkflowRunDetailPayload,
  WorkflowValidatePayload
} from '../../types';
import type { DocViewerOpenOptions } from '../docViewerModal';
import type { WorkflowDagCanvasController } from '../workflowDagCanvas';

export interface DetailDrawerCallbacks {
  onRefresh: () => Promise<void>;
  onSelectTask: (taskId: number) => void;
  onEditTask: (task: TaskItem, attachments?: TaskAttachment[]) => void;
  onCreateSubtask: (parentTaskId: number) => void;
  onOpenDocument: (options: DocViewerOpenOptions) => void;
  onOpenTaskLogs: (taskId: number) => void;
  onOpenTestLogFile: (runId: string) => void;
  onCloseDrawer: () => void;
}

export interface DetailDrawerContext {
  schedules: ScheduledTaskItem[];
  allTasksById: Map<number, TaskItem>;
  activeMerge?: ActiveMergeStatus | null;
  mergeQueueEntry?: MergeQueueEntrySnapshot;
  hibernateActive?: boolean;
  adapters?: AdapterStatusItem[];
}

// 集中封装详情抽屉的 27 个模块级可变缓存与会话状态，避免 4 秒轮询刷没用户输入。
export const detailDrawerState = {
  mountedTaskId: null as number | null,
  commitInspectCache: new Map<number, TaskCommitInspection>(),
  archivedSubtasksExpandedByParent: new Set<number>(),
  pendingMsgAttachmentsByTask: new Map<number, TaskAttachment[]>(),
  msgUploadingCount: 0,

  workflowRunCache: new Map<string, WorkflowRunDetailPayload>(),
  workflowRunLastFetchAt: new Map<string, number>(),
  workflowAnalyticsCache: new Map<string, WorkflowAnalyticsPayload>(),
  workflowAnalyticsError: new Map<string, string>(),
  workflowAnalyticsLastFetchAt: new Map<string, number>(),
  workflowPreviewCache: new Map<string, WorkflowValidatePayload>(),
  workflowApprovalCache: new Map<string, WorkflowPendingApprovalPayload>(),
  workflowApprovalError: new Map<string, string>(),
  workflowFetchInFlight: new Set<string>(),
  workflowApprovalDraftByRun: new Map<string, string>(),
  workflowRetryModeByTask: new Map<number, WorkflowRetryMode>(),

  manualCompleteSummaryDraftByTask: new Map<number, string>(),
  manualCommitHashDraftByTask: new Map<number, string>(),
  manualAssistInstructionDraftByTask: new Map<number, string>(),
  manualAssistAdapterByTask: new Map<number, string>(),
  manualAssistExpandedByTask: new Set<number>(),

  governanceDetailCache: new Map<number, TaskGovernanceDetailPayload>(),
  governanceFetchInFlight: new Set<number>(),

  checkpointsCache: new Map<number, VcsCheckpointInfo[]>(),
  checkpointsFetchInFlight: new Set<number>(),
  checkpointsOpenByTask: new Set<number>(),

  steeringCache: new Map<number, TaskSteeringListPayload>(),
  steeringFetchInFlight: new Set<number>(),
  steeringLastFetchAt: new Map<number, number>(),

  currentTaskRevisionById: new Map<number, number>(),
  lastRenderedHumanSlotKey: '',
  detailRuntimeCanvas: null as WorkflowDagCanvasController | null,
  detailWfViewMode: 'graph' as 'graph' | 'strip',
  foldOpenByKey: new Map<string, boolean>(),
  reopenFormOpenByTask: new Set<number>(),
  reopenReasonDraftByTask: new Map<number, string>(),
  reopenResumeByTask: new Map<number, boolean>()
};

export function isDetailFoldOpen(taskId: number, foldKey: string, defaultOpen = false): boolean {
  const key = `${taskId}:${foldKey}`;
  if (detailDrawerState.foldOpenByKey.has(key)) {
    return Boolean(detailDrawerState.foldOpenByKey.get(key));
  }
  return defaultOpen;
}

export function setDetailFoldOpen(taskId: number, foldKey: string, open: boolean): void {
  detailDrawerState.foldOpenByKey.set(`${taskId}:${foldKey}`, open);
}

export function openDetailCheckpointsForTask(taskId: number): void {
  detailDrawerState.checkpointsOpenByTask.add(taskId);
  detailDrawerState.checkpointsCache.delete(taskId);
}

export function destroyDetailRuntimeCanvas(): void {
  if (detailDrawerState.detailRuntimeCanvas) {
    detailDrawerState.detailRuntimeCanvas.destroy();
    detailDrawerState.detailRuntimeCanvas = null;
  }
}

export function getWorkflowApprovalCacheKey(runId: string, wfRun?: WorkflowRunDetailPayload): string {
  return `${runId}:${wfRun?.run?.currentExecutionId || wfRun?.run?.currentStepId || ''}`;
}

export function clearWorkflowApprovalCacheForRun(runId: string): void {
  const prefix = `${runId}:`;
  for (const key of [...detailDrawerState.workflowApprovalCache.keys()]) {
    if (key === runId || key.startsWith(prefix)) {
      detailDrawerState.workflowApprovalCache.delete(key);
    }
  }
  for (const key of [...detailDrawerState.workflowApprovalError.keys()]) {
    if (key === runId || key.startsWith(prefix)) {
      detailDrawerState.workflowApprovalError.delete(key);
    }
  }
  const cachedRun = detailDrawerState.workflowRunCache.get(runId);
  if (cachedRun && cachedRun.pendingApproval) {
    detailDrawerState.workflowRunCache.set(runId, { ...cachedRun, pendingApproval: null });
  }
}

export function resetDetailDrawerState(): void {
  detailDrawerState.mountedTaskId = null;
  detailDrawerState.msgUploadingCount = 0;
  detailDrawerState.lastRenderedHumanSlotKey = '';
  destroyDetailRuntimeCanvas();
}

export function clearDetailDrawerCaches(): void {
  detailDrawerState.commitInspectCache.clear();
  detailDrawerState.archivedSubtasksExpandedByParent.clear();
  detailDrawerState.pendingMsgAttachmentsByTask.clear();
  detailDrawerState.workflowRunCache.clear();
  detailDrawerState.workflowRunLastFetchAt.clear();
  detailDrawerState.steeringCache.clear();
  detailDrawerState.steeringFetchInFlight.clear();
  detailDrawerState.steeringLastFetchAt.clear();
  detailDrawerState.workflowAnalyticsCache.clear();
  detailDrawerState.workflowAnalyticsError.clear();
  detailDrawerState.workflowAnalyticsLastFetchAt.clear();
  detailDrawerState.workflowPreviewCache.clear();
  detailDrawerState.workflowApprovalCache.clear();
  detailDrawerState.workflowApprovalError.clear();
  detailDrawerState.workflowApprovalDraftByRun.clear();
  detailDrawerState.workflowRetryModeByTask.clear();
  detailDrawerState.manualCompleteSummaryDraftByTask.clear();
  detailDrawerState.manualCommitHashDraftByTask.clear();
  detailDrawerState.manualAssistInstructionDraftByTask.clear();
  detailDrawerState.manualAssistAdapterByTask.clear();
  detailDrawerState.manualAssistExpandedByTask.clear();
  detailDrawerState.governanceDetailCache.clear();
  detailDrawerState.governanceFetchInFlight.clear();
  detailDrawerState.checkpointsCache.clear();
  detailDrawerState.checkpointsFetchInFlight.clear();
  detailDrawerState.checkpointsOpenByTask.clear();
  detailDrawerState.currentTaskRevisionById.clear();
  detailDrawerState.lastRenderedHumanSlotKey = '';
  detailDrawerState.foldOpenByKey.clear();
  detailDrawerState.reopenFormOpenByTask.clear();
  detailDrawerState.reopenReasonDraftByTask.clear();
  detailDrawerState.reopenResumeByTask.clear();
}

export function hasUnsavedDetailChanges(): boolean {
  if (detailDrawerState.mountedTaskId === null) return false;
  if (detailDrawerState.msgUploadingCount > 0) return true;
  const pending = detailDrawerState.pendingMsgAttachmentsByTask.get(detailDrawerState.mountedTaskId);
  if (pending && pending.length > 0) return true;
  const msgInput = document.getElementById('msgContent') as HTMLInputElement | null;
  if (msgInput && msgInput.value.trim().length > 0) return true;
  return false;
}
