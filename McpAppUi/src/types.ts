export interface TagItem {
  id: number;
  name: string;
  parentId?: number | null;
  color: string;
  description: string;
  defaultModel?: string | null;
  defaultVerifyPreset?: string | null;
  promptHint?: string | null;
  sortOrder: number;
}

export interface AdapterModelOption {
  adapterName: string;
  modelId: string;
  displayName: string;
  description: string;
  source: string;
  isCustom: boolean;
  sortOrder: number;
}

export interface TaskStageSpan {
  id: number;
  taskId: number;
  status: string;
  startedAtUtc: string;
  endedAtUtc?: string | null;
  attempt: number;
  note?: string | null;
}

export interface TaskMessage {
  id: number;
  taskId: number;
  fromTaskId?: number | null;
  fromSessionId?: string | null;
  senderRole: string;
  kind: string;
  content: string;
  createdAtUtc: string;
  readAtUtc?: string | null;
  ackedAtUtc?: string | null;
}

export interface TaskItem {
  id: number;
  parentTaskId?: number | null;
  title: string;
  description: string;
  priority: number;
  executionMode: string;
  dispatchMode?: string;
  status: string;
  autoMerge: boolean;
  adapterName: string;
  model: string;
  verifyPreset: string;
  sessionId?: string | null;
  sessionTitle?: string | null;
  branchName?: string | null;
  worktreePath?: string | null;
  planSummary?: string | null;
  planDocPath?: string | null;
  completionSummary?: string | null;
  mergedCommitHash?: string | null;
  deliveredBranchHash?: string | null;
  baselineCommitHash?: string | null;
  autoCompleteOnIdlePush?: boolean;
  lastError?: string | null;
  retryCount: number;
  dependencyIds: number[];
  tagIds: number[];
  waitingSinceUtc?: string | null;
  waitTimeoutAtUtc?: string | null;
  waitingForTaskIds?: number[];
  waitMode?: string;
  waitReason?: string | null;
  createdAtUtc: string;
  updatedAtUtc: string;
  completedAtUtc?: string | null;
}

export interface BoardPayload {
  snapshot: {
    repositoryName: string;
    repositoryRoot: string;
    baseBranch: string;
    maxConcurrency: number;
    activeSlotCount: number;
    dispatchPaused: boolean;
    totalTaskCount: number;
    tasks: TaskItem[];
    tags: TagItem[];
    unreadMessageCounts: Record<string, number>;
    staleSessionTaskIds: number[];
    generatedAtUtc: string;
  };
  adapters: Array<{ name: string; isAvailable: boolean; statusSummary: string }>;
  modelsByAdapter: Record<string, AdapterModelOption[]>;
  connectedWaiterTaskIds?: number[];
  connectedCollabWaiterTaskIds?: number[];
  config: {
    defaultAdapter: string;
    defaultModel: string;
    autoMergeByDefault: boolean;
    autoPush: boolean;
    defaultWaitTimeoutSeconds: number;
    maxWaitTimeoutSeconds: number;
    verifyPresets: string[];
  };
}

export interface TaskDetailPayload {
  detail: {
    task: TaskItem;
    parentTask?: TaskItem | null;
    subtasks: TaskItem[];
    tags: TagItem[];
    prerequisites: Array<{ taskId: number; title: string; status: string; mergedCommitHash?: string | null }>;
    dependents: TaskItem[];
    events: Array<{ kind: string; message: string; detail?: string | null; createdAtUtc: string }>;
    stageSpans: TaskStageSpan[];
    messages: TaskMessage[];
    unreadMessageCount: number;
  };
  sessionOpenHint: string;
  liveSessionState?: string | null;
  waiterConnected?: boolean;
  collabWaiterConnected?: boolean;
  isStaleSession?: boolean;
}

export interface TimelineReport {
  windowStartUtc: string;
  windowEndUtc: string;
  maxConcurrency: number;
  peakActiveConcurrency: number;
  averageActiveConcurrency: number;
  concurrencySeries: Array<{
    atUtc: string;
    activeExecutionCount: number;
    waitingCount: number;
    mergeQueuedCount: number;
    planReadyCount: number;
  }>;
  stageSummaries: Array<{
    status: string;
    spanCount: number;
    totalSeconds: number;
    averageSeconds: number;
    maxSeconds: number;
  }>;
  tasks: Array<{
    taskId: number;
    parentTaskId?: number | null;
    title: string;
    currentStatus: string;
    model: string;
    tagIds: number[];
    createdAtUtc: string;
    completedAtUtc?: string | null;
    spans: TaskStageSpan[];
  }>;
}

export interface TaskCommitInspection {
  taskId: number;
  branchName?: string | null;
  worktreePath?: string | null;
  worktreeExists: boolean;
  branchExists: boolean;
  baseRef?: string | null;
  aheadCount: number;
  behindCount: number;
  mergedCommitHash?: string | null;
  deliveredBranchHash?: string | null;
  dirtyFiles: string[];
  commits: Array<{
    hash: string;
    shortHash: string;
    subject: string;
    author: string;
    committedAtUtc: string;
  }>;
  diffStat?: string | null;
  note?: string | null;
}

export interface OrphanWorktreeInfo {
  worktreePath: string;
  branchName?: string | null;
  parsedTaskId?: number | null;
  reason: string;
}

export interface FilterState {
  timePreset: 'all' | 'today' | '7d' | '30d' | 'custom';
  customFrom: string;
  customTo: string;
  filterTerminalOnly: boolean;
  search: string;
  selectedTagId: number | null;
  includeChildTags: boolean;
}
