import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables
} from '@modelcontextprotocol/ext-apps';
import type { BoardTransport } from './transport';
import type {
  AdapterModelOption,
  AntigravityProbeResult,
  ArchivedTasksPage,
  BoardPayload,
  FastForwardMainResult,
  OrphanWorktreeInfo,
  PerformancePlanEventRecord,
  PerformancePlanSnapshot,
  PerformancePreset,
  PerformanceScheduleRule,
  ScheduledTaskItem,
  ScheduleTriggerResult,
  TagItem,
  TaskArchiveResult,
  TaskCommitInspection,
  TaskDetailPayload,
  TimelineReport
} from './types';

interface ToolResultLike {
  structuredContent?: unknown;
  content?: Array<{ type: string; text?: string }>;
  isError?: boolean;
}

function extractStructured<T>(result: ToolResultLike): T {
  if (result.isError) {
    const errText = result.content?.map(c => c.text ?? '').join('\n') || '工具调用失败';
    throw new Error(errText);
  }
  if (result.structuredContent !== undefined) {
    return result.structuredContent as T;
  }
  const text = result.content?.[0]?.text ?? '{}';
  return JSON.parse(text) as T;
}

export class McpBoardTransport implements BoardTransport {
  readonly mode = 'mcp' as const;
  private readonly app = new App({ name: 'AgentBoard', version: '0.2.0' }, {});

  private async callTool<T>(name: string, args: Record<string, unknown> = {}): Promise<T> {
    const result = await this.app.callServerTool({ name, arguments: args });
    return extractStructured<T>(result as ToolResultLike);
  }

  async connect(
    onInitialPayload: (payload: BoardPayload) => void,
    onLiveChange: () => void,
    onStatusText: (text: string) => void
  ): Promise<void> {
    this.app.ontoolinput = () => {
      onStatusText('已收到工具调用，正在同步看板工单数据...');
    };

    this.app.ontoolresult = (result) => {
      try {
        const payload = extractStructured<BoardPayload>(result as ToolResultLike);
        onInitialPayload(payload);
      } catch {
        onLiveChange();
      }
    };

    this.app.onhostcontextchanged = (ctx) => {
      if (ctx.theme) applyDocumentTheme(ctx.theme);
      if (ctx.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
    };

    let connected = false;
    for (let attempt = 1; attempt <= 5 && !connected; attempt++) {
      try {
        await this.app.connect();
        connected = true;
      } catch (err) {
        onStatusText(`连接宿主桥接失败（第 ${attempt} 次重试中）：${(err as Error).message}`);
        await new Promise(resolve => window.setTimeout(resolve, 1500));
      }
    }

    if (!connected) {
      throw new Error('未能连接到 Antigravity 插件宿主，请重新打开面板或刷新 MCP 服务。');
    }

    const ctx = this.app.getHostContext();
    if (ctx?.theme) applyDocumentTheme(ctx.theme);
    if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables);

    window.setInterval(() => onLiveChange(), 4000);
  }

  getSnapshot(filterParams: Record<string, unknown>): Promise<BoardPayload> {
    return this.callTool<BoardPayload>('board_get_snapshot', filterParams);
  }

  async listArchivedTasks(params: { search?: string; limit: number; offset: number }): Promise<ArchivedTasksPage> {
    const res = await this.callTool<{ totalCount?: number; count?: number; offset?: number; limit?: number; tasks?: ArchivedTasksPage['tasks'] }>(
      'board_list_tasks',
      {
        archivedOnly: true,
        includeArchived: true,
        search: params.search || undefined,
        limit: params.limit,
        offset: params.offset
      }
    );
    return {
      totalCount: res.totalCount ?? res.count ?? (res.tasks?.length ?? 0),
      offset: res.offset ?? params.offset,
      limit: res.limit ?? params.limit,
      tasks: res.tasks || []
    };
  }

  getTask(taskId: number): Promise<TaskDetailPayload> {
    return this.callTool<TaskDetailPayload>('board_get_task', { taskId });
  }

  createTask(payload: Record<string, unknown>): Promise<{ id: number }> {
    return this.callTool<{ id: number }>('board_create_task', payload);
  }

  updateTask(taskId: number, payload: Record<string, unknown>): Promise<unknown> {
    return this.callTool('board_update_task', { taskId, ...payload });
  }

  attachSession(payload: Record<string, unknown>): Promise<{ id: number }> {
    return this.callTool<{ id: number }>('board_attach_session', payload);
  }

  publishTask(taskId: number): Promise<unknown> {
    return this.callTool('board_publish_task', { taskId });
  }

  switchToNewSession(taskId: number): Promise<unknown> {
    return this.callTool('board_switch_to_new_session', { taskId });
  }

  approvePlan(taskId: number, launchNewSession: boolean): Promise<unknown> {
    return this.callTool('board_approve_plan', { taskId, launchNewSession });
  }

  submitForMerge(taskId: number, summary: string, acknowledgeMessages = false): Promise<Record<string, unknown>> {
    return this.callTool<Record<string, unknown>>('board_submit_for_merge', {
      taskId,
      summary,
      acknowledgeMessages
    });
  }

  completeTask(taskId: number, summary: string): Promise<unknown> {
    return this.callTool('board_complete_task', { taskId, summary });
  }

  retryTask(taskId: number): Promise<unknown> {
    return this.callTool('board_retry_task', { taskId });
  }

  startTaskNow(taskId: number): Promise<unknown> {
    return this.callTool('board_start_task_now', { taskId });
  }

  requeueTask(taskId: number, reason?: string): Promise<unknown> {
    return this.callTool('board_requeue_task', { taskId, reason });
  }

  archiveTask(taskId: number, archived: boolean, includeSubtasks = false): Promise<TaskArchiveResult> {
    return this.callTool<TaskArchiveResult>('board_archive_task', {
      taskId,
      archived,
      includeSubtasks,
      syncInBackground: true
    });
  }

  archiveTasksBatch(taskIds: number[], archived: boolean): Promise<TaskArchiveResult> {
    return this.callTool<TaskArchiveResult>('board_archive_task', {
      taskId: taskIds[0],
      taskIds,
      archived,
      syncInBackground: true
    });
  }

  cancelTask(taskId: number, cascadePolicy: string, cleanupWorktree: boolean): Promise<unknown> {
    return this.callTool('board_cancel_task', { taskId, cascadePolicy, cleanupWorktree });
  }

  forceWake(taskId: number, reason?: string): Promise<unknown> {
    return this.callTool('board_force_wake', { taskId, reason });
  }

  getTimeline(filterParams: Record<string, unknown>): Promise<TimelineReport> {
    return this.callTool<TimelineReport>('board_get_timeline', filterParams);
  }

  inspectCommits(taskId: number): Promise<TaskCommitInspection> {
    return this.callTool<TaskCommitInspection>('board_inspect_task_commits', { taskId, includeDiffStat: true });
  }

  sendMessage(taskId: number, content: string, kind: string): Promise<unknown> {
    return this.callTool('board_send_message', { targetTaskId: taskId, senderRole: 'User', kind, content });
  }

  ackMessages(taskId: number): Promise<unknown> {
    return this.callTool('board_list_messages', { taskId, markRead: true, ackAll: true });
  }

  createTag(payload: Record<string, unknown>): Promise<TagItem> {
    return this.callTool<TagItem>('board_manage_tags', { action: 'create', ...payload });
  }

  updateTag(tagId: number, payload: Record<string, unknown>): Promise<TagItem> {
    return this.callTool<TagItem>('board_manage_tags', { action: 'update', tagId, ...payload });
  }

  deleteTag(tagId: number, policy: string): Promise<unknown> {
    return this.callTool('board_manage_tags', { action: 'delete', tagId, policy });
  }

  saveModel(adapterName: string, modelId: string, displayName: string, description: string): Promise<AdapterModelOption> {
    return this.callTool<AdapterModelOption>('board_list_models', {
      action: 'save',
      adapterName,
      modelId,
      displayName,
      description
    });
  }

  deleteModel(adapterName: string, modelId: string): Promise<unknown> {
    return this.callTool('board_list_models', { action: 'delete', adapterName, modelId });
  }

  updateRuntime(
    dispatchPaused?: boolean,
    maxConcurrency?: number,
    maxConcurrentTestRuns?: number,
    testMaxCpuCores?: number,
    clearMergeLock?: boolean
  ): Promise<unknown> {
    return this.callTool('board_update_runtime', {
      dispatchPaused,
      maxConcurrency,
      maxConcurrentTestRuns,
      testMaxCpuCores,
      clearMergeLock
    });
  }

  async listOrphanWorktrees(): Promise<OrphanWorktreeInfo[]> {
    const res = await this.callTool<{ worktrees: OrphanWorktreeInfo[] }>('board_manage_worktrees', { action: 'list' });
    return res.worktrees || [];
  }

  cleanupOrphanWorktrees(paths: string[], deleteBranches: boolean): Promise<{ cleaned: number }> {
    return this.callTool<{ cleaned: number }>('board_manage_worktrees', {
      action: 'cleanup',
      worktreePaths: paths,
      deleteBranches
    });
  }

  fastForwardMain(cleanUntracked: boolean): Promise<FastForwardMainResult> {
    return this.callTool<FastForwardMainResult>('board_fast_forward_main', { cleanUntracked });
  }

  getPerformancePlans(): Promise<PerformancePlanSnapshot> {
    return this.callTool<PerformancePlanSnapshot>('board_manage_performance_plans', { action: 'get' });
  }

  setPerformancePlanEnabled(enabled: boolean): Promise<PerformancePlanSnapshot> {
    return this.callTool<PerformancePlanSnapshot>('board_manage_performance_plans', { action: 'set_enabled', enabled });
  }

  savePerformancePreset(preset: Partial<PerformancePreset>): Promise<{ preset: PerformancePreset; snapshot: PerformancePlanSnapshot }> {
    return this.callTool('board_manage_performance_plans', { action: 'save_preset', ...preset });
  }

  deletePerformancePreset(presetId: string): Promise<PerformancePlanSnapshot> {
    return this.callTool<PerformancePlanSnapshot>('board_manage_performance_plans', { action: 'delete_preset', presetId });
  }

  applyPerformancePreset(presetId: string, notify = false): Promise<{ record: PerformancePlanEventRecord; snapshot: PerformancePlanSnapshot }> {
    return this.callTool('board_manage_performance_plans', { action: 'apply_preset', presetId, notify });
  }

  savePerformanceRule(rule: Partial<PerformanceScheduleRule>): Promise<{ rule: PerformanceScheduleRule; snapshot: PerformancePlanSnapshot }> {
    return this.callTool('board_manage_performance_plans', { action: 'save_rule', ...rule });
  }

  deletePerformanceRule(ruleId: string): Promise<PerformancePlanSnapshot> {
    return this.callTool<PerformancePlanSnapshot>('board_manage_performance_plans', { action: 'delete_rule', ruleId });
  }

  togglePerformanceRule(ruleId: string, enabled: boolean): Promise<{ rule: PerformanceScheduleRule; snapshot: PerformancePlanSnapshot }> {
    return this.callTool('board_manage_performance_plans', { action: 'toggle_rule', ruleId, enabled });
  }

  applyPerformanceTemplate(replaceExisting = false): Promise<PerformancePlanSnapshot> {
    return this.callTool<PerformancePlanSnapshot>('board_manage_performance_plans', { action: 'apply_template', replaceExisting });
  }

  createSchedule(payload: Record<string, unknown>): Promise<ScheduledTaskItem> {
    return this.callTool<ScheduledTaskItem>('board_manage_schedules', { action: 'create', ...payload });
  }

  updateSchedule(scheduleId: number, payload: Record<string, unknown>): Promise<ScheduledTaskItem> {
    return this.callTool<ScheduledTaskItem>('board_manage_schedules', { action: 'update', scheduleId, ...payload });
  }

  deleteSchedule(scheduleId: number): Promise<unknown> {
    return this.callTool('board_manage_schedules', { action: 'delete', scheduleId });
  }

  toggleSchedule(scheduleId: number, enabled: boolean): Promise<ScheduledTaskItem> {
    return this.callTool<ScheduledTaskItem>('board_manage_schedules', { action: 'toggle', scheduleId, enabled });
  }

  triggerScheduleNow(scheduleId: number): Promise<ScheduleTriggerResult> {
    return this.callTool<ScheduleTriggerResult>('board_manage_schedules', { action: 'trigger_now', scheduleId });
  }

  clearScheduleWarning(scheduleId: number): Promise<ScheduledTaskItem> {
    return this.callTool<ScheduledTaskItem>('board_manage_schedules', { action: 'clear_warning', scheduleId });
  }

  probeAntigravity(): Promise<AntigravityProbeResult> {
    return this.callTool<AntigravityProbeResult>('board_manage_antigravity', { action: 'probe' });
  }

  connectAntigravity(payload: { lsAddress: string; csrfToken: string; projectId?: string }): Promise<AntigravityProbeResult> {
    return this.callTool<AntigravityProbeResult>('board_manage_antigravity', {
      action: 'connect',
      lsAddress: payload.lsAddress,
      csrfToken: payload.csrfToken,
      projectId: payload.projectId
    });
  }
}
