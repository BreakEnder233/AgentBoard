using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Constants;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

public sealed class ExternalSessionMonitorBackgroundService : BackgroundService
{
    private sealed record RemoteActivityCacheEntry(string SessionId, DateTimeOffset CheckedAtUtc, SessionActivityStatus Activity);

    private readonly TaskBoardService _boardService;
    private readonly TaskExecutionCoordinator _coordinator;
    private readonly IVcsWorkspaceProvider? _vcsProvider;
    private readonly CollaborationWaitHub _collaborationWaitHub;
    private readonly MergeWaitHub _mergeWaitHub;
    private readonly TestExecutionQueueService _testQueueService;
    private readonly SessionWakeHub? _wakeHub;
    private readonly TaskGovernanceService? _governanceService;
    private readonly ParentEscalationCoordinator? _escalationCoordinator;
    private readonly IWorkflowRunRepository? _workflowRunRepository;
    private readonly HarnessAdapterRegistry? _adapterRegistry;
    private readonly ILogger<ExternalSessionMonitorBackgroundService> _logger;
    private readonly HashSet<long> _idleNotifiedTaskIds = [];
    private readonly HashSet<long> _missingSessionNotifiedTaskIds = [];
    private readonly Dictionary<long, DateTimeOffset> _managedIdleSinceUtc = [];
    private readonly Dictionary<long, (string SessionId, DateTimeOffset SinceUtc)> _managedNoTimestampRunningSinceUtc = [];
    private readonly Dictionary<long, RemoteActivityCacheEntry> _remoteActivityCache = [];
    private readonly Dictionary<(long TaskId, string ExecutionId), DateTimeOffset> _watchdogIdleSinceUtc = [];

    public ExternalSessionMonitorBackgroundService(
        TaskBoardService boardService,
        TaskExecutionCoordinator coordinator,
        CollaborationWaitHub collaborationWaitHub,
        MergeWaitHub mergeWaitHub,
        TestExecutionQueueService testQueueService,
        ILogger<ExternalSessionMonitorBackgroundService> logger,
        IVcsWorkspaceProvider? vcsProvider = null,
        SessionWakeHub? wakeHub = null,
        TaskGovernanceService? governanceService = null,
        ParentEscalationCoordinator? escalationCoordinator = null,
        IWorkflowRunRepository? workflowRunRepository = null,
        HarnessAdapterRegistry? adapterRegistry = null)
    {
        _boardService = boardService;
        _coordinator = coordinator;
        _vcsProvider = vcsProvider;
        _collaborationWaitHub = collaborationWaitHub;
        _mergeWaitHub = mergeWaitHub;
        _testQueueService = testQueueService;
        _logger = logger;
        _wakeHub = wakeHub;
        _governanceService = governanceService;
        _escalationCoordinator = escalationCoordinator;
        _workflowRunRepository = workflowRunRepository;
        _adapterRegistry = adapterRegistry;
    }

    public ExternalSessionMonitorBackgroundService(
        TaskBoardService boardService,
        TaskExecutionCoordinator coordinator,
        GitWorkspaceManager? gitManager,
        CollaborationWaitHub collaborationWaitHub,
        MergeWaitHub mergeWaitHub,
        TestExecutionQueueService testQueueService,
        ILogger<ExternalSessionMonitorBackgroundService> logger,
        SessionWakeHub? wakeHub = null,
        IVcsWorkspaceProvider? vcsProvider = null,
        TaskGovernanceService? governanceService = null,
        ParentEscalationCoordinator? escalationCoordinator = null,
        IWorkflowRunRepository? workflowRunRepository = null,
        HarnessAdapterRegistry? adapterRegistry = null)
        : this(
            boardService,
            coordinator,
            collaborationWaitHub,
            mergeWaitHub,
            testQueueService,
            logger,
            vcsProvider ?? (gitManager is not null
                ? new GitVcsWorkspaceProvider(gitManager, boardService.Config, new ProcessRunner())
                : null),
            wakeHub,
            governanceService,
            escalationCoordinator,
            workflowRunRepository,
            adapterRegistry)
    {
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                await PollExternalSessionsAsync(stoppingToken).ConfigureAwait(false);
                await PollManagedSessionHealthAsync(DateTimeOffset.UtcNow, stoppingToken).ConfigureAwait(false);
                if (!_boardService.Runtime.HibernateActive)
                {
                    await _coordinator.ProcessPendingMergeRetryFallbacksAsync(stoppingToken).ConfigureAwait(false);
                }
                SweepExpiredWaitingTasks();
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
            {
                break;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "巡检会话健康与等待超时时发生异常");
            }

            try
            {
                await Task.Delay(TimeSpan.FromSeconds(ServerConsts.EXTERNAL_SESSION_POLL_SECONDS), stoppingToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
                break;
            }
        }
    }

    private async Task PollExternalSessionsAsync(CancellationToken cancellationToken)
    {
        IReadOnlyList<TaskItem> externalTasks = _boardService.GetActiveExternalSessionTasks();
        if (externalTasks.Count == 0)
        {
            _idleNotifiedTaskIds.Clear();
            return;
        }

        string? cachedBaseHash = null;
        bool baseHashChecked = false;

        foreach (TaskItem task in externalTasks)
        {
            if (cancellationToken.IsCancellationRequested)
            {
                break;
            }

            AdapterSessionStatus? liveStatus = await _coordinator.TryGetLiveSessionStatusAsync(task, cancellationToken).ConfigureAwait(false);
            if (liveStatus is null)
            {
                continue;
            }

            if (liveStatus.RunState == Enum_SessionRunState.Running)
            {
                _idleNotifiedTaskIds.Remove(task.Id);
                continue;
            }

            if (liveStatus.RunState is not (Enum_SessionRunState.Idle or Enum_SessionRunState.Exited))
            {
                continue;
            }

            if (task.AutoCompleteOnIdlePush)
            {
                if (!baseHashChecked)
                {
                    cachedBaseHash = _vcsProvider is not null
                        ? await _vcsProvider.GetBaselineIdAsync(refreshRemote: true, cancellationToken).ConfigureAwait(false)
                        : null;
                    baseHashChecked = true;
                }

                bool hasNewMainCommit = !string.IsNullOrWhiteSpace(cachedBaseHash) &&
                                        !string.Equals(cachedBaseHash, task.BaselineCommitHash, StringComparison.OrdinalIgnoreCase);

                if (hasNewMainCommit)
                {
                    try
                    {
                        await _coordinator.CompleteTaskManuallyAsync(
                            task.Id,
                            cachedBaseHash,
                            "监听到绑定的外部会话已空闲且主分支出现新提交，自动标记为已完成。",
                            autoDetected: true,
                            cancellationToken).ConfigureAwait(false);
                        _idleNotifiedTaskIds.Remove(task.Id);
                        continue;
                    }
                    catch (InvalidOperationException ex) when (task.RequireWalkthrough)
                    {
                        if (_idleNotifiedTaskIds.Add(task.Id))
                        {
                            _logger.LogWarning("工单 #{TaskId} 检测到新提交但因缺少 Walkthrough 文档暂缓自动关闭：{Message}", task.Id, ex.Message);
                            _boardService.AppendTaskNotice(task.Id, $"监听到主分支新提交，但因尚未填写 Walkthrough 文档暂未自动关闭：{ex.Message}");
                        }
                        continue;
                    }
                }
            }

            if (_idleNotifiedTaskIds.Add(task.Id))
            {
                string hint = task.AutoCompleteOnIdlePush
                    ? "绑定会话已变为空闲，但主分支尚无新推送；等待推送或可随时手动点击“标记已完成”。"
                    : "绑定会话已变为空闲，如已完成合并推送请点击“标记已完成”解锁下游工单。";
                _boardService.AppendTaskNotice(task.Id, hint);
            }
        }
    }

    public async Task PollManagedSessionHealthAsync(DateTimeOffset nowUtc, CancellationToken cancellationToken = default)
    {
        if (_boardService.Runtime.HibernateActive)
        {
            _managedIdleSinceUtc.Clear();
            _managedNoTimestampRunningSinceUtc.Clear();
            _remoteActivityCache.Clear();
            _missingSessionNotifiedTaskIds.Clear();
            _watchdogIdleSinceUtc.Clear();
            _boardService.Runtime.ReplaceSessionActivities([]);
            return;
        }

        IReadOnlyList<TaskItem> activeTasks = _boardService.GetActiveManagedExecutionTasks();
        HashSet<long> activeIds = activeTasks.Select(t => t.Id).ToHashSet();

        foreach (long trackedId in _managedIdleSinceUtc.Keys.Where(id => !activeIds.Contains(id)).ToList())
        {
            _managedIdleSinceUtc.Remove(trackedId);
        }

        foreach (long trackedId in _managedNoTimestampRunningSinceUtc.Keys.Where(id => !activeIds.Contains(id)).ToList())
        {
            _managedNoTimestampRunningSinceUtc.Remove(trackedId);
        }

        foreach (long cachedId in _remoteActivityCache.Keys.Where(id => !activeIds.Contains(id)).ToList())
        {
            _remoteActivityCache.Remove(cachedId);
        }

        foreach ((long TaskId, string ExecutionId) key in _watchdogIdleSinceUtc.Keys.Where(k => !activeIds.Contains(k.TaskId)).ToList())
        {
            _watchdogIdleSinceUtc.Remove(key);
        }

        _missingSessionNotifiedTaskIds.RemoveWhere(id => !activeIds.Contains(id));

        List<SessionActivityStatus> activities = [];
        int staleThresholdSeconds = Math.Max(30, _boardService.Config.StaleSessionIdleSeconds);
        int orphanGraceSeconds = Math.Max(0, _boardService.Config.OrphanDispatchGraceSeconds);
        TimeSpan remotePollInterval = TimeSpan.FromSeconds(ServerConsts.SESSION_ACTIVITY_REMOTE_POLL_SECONDS);
        DateTimeOffset now = nowUtc;

        foreach (TaskItem task in activeTasks)
        {
            if (cancellationToken.IsCancellationRequested)
            {
                break;
            }

            if (task.Status == Enum_TaskStatus.Waiting && task.WaitKind == Enum_WaitKind.UserPaused)
            {
                _managedIdleSinceUtc.Remove(task.Id);
                _managedNoTimestampRunningSinceUtc.Remove(task.Id);
                _missingSessionNotifiedTaskIds.Remove(task.Id);
                _remoteActivityCache.Remove(task.Id);
                RemoveWatchdogTrackingForTask(task.Id);
                continue;
            }

            // 前置检查：工作流服务端步骤（verify/deliver/步骤流转间隙）不依赖 Agent 会话，严禁误判为孤儿退回排队。
            if (_boardService.WorkflowStateProbe?.IsServerSideStepActive(task.Id) == true)
            {
                _managedIdleSinceUtc.Remove(task.Id);
                _managedNoTimestampRunningSinceUtc.Remove(task.Id);
                _missingSessionNotifiedTaskIds.Remove(task.Id);
                _remoteActivityCache.Remove(task.Id);
                RemoveWatchdogTrackingForTask(task.Id);
                bool waitingVerify = _boardService.WorkflowStateProbe.IsWaitingVerify(task.Id);
                activities.Add(new SessionActivityStatus
                {
                    TaskId = task.Id,
                    Kind = waitingVerify ? Enum_SessionActivityKind.WaitingTest : Enum_SessionActivityKind.Active,
                    Detail = waitingVerify ? "工作流托管验证执行中" : "工作流服务端步骤执行中"
                });
                continue;
            }

            WorkflowRunRecord? activeRun = _workflowRunRepository?.GetActiveRunByTaskId(task.Id);

            // 并行步骤（kind: parallel）存在多个活跃分支会话：聚合全部活跃分支健康状态，严禁因单一分支空闲或主会话切换而误判孤儿/假死。
            IReadOnlyList<string> activeParallelSessions = _boardService.WorkflowStateProbe?.GetActiveParallelSessions(task.Id) ?? [];
            if (activeParallelSessions.Count == 0 &&
                activeRun is { Status: WorkflowRunStatus.Running, ActiveParallelBranches.Count: > 0 })
            {
                activeParallelSessions = activeRun.ActiveParallelBranches
                    .Where(b => !b.IsTerminal && !string.IsNullOrWhiteSpace(b.SessionId))
                    .Select(b => b.SessionId!.Trim())
                    .Distinct(StringComparer.OrdinalIgnoreCase)
                    .ToList();
            }

            if (activeParallelSessions.Count > 0)
            {
                _managedNoTimestampRunningSinceUtc.Remove(task.Id);
                _missingSessionNotifiedTaskIds.Remove(task.Id);
                Dictionary<string, AdapterSessionStatus?> parallelStatuses = new(StringComparer.OrdinalIgnoreCase);
                SessionActivityStatus parallelActivity = await EvaluateParallelSessionsActivityAsync(
                    task,
                    activeParallelSessions,
                    staleThresholdSeconds,
                    now,
                    parallelStatuses,
                    cancellationToken).ConfigureAwait(false);
                activities.Add(parallelActivity);
                await EvaluateIdleStallWatchdogAsync(
                    task,
                    activeRun,
                    now,
                    singleStepLiveStatus: null,
                    parallelStatusesBySessionId: parallelStatuses,
                    cancellationToken).ConfigureAwait(false);
                continue;
            }

            if (string.IsNullOrWhiteSpace(task.SessionId))
            {
                _managedIdleSinceUtc.Remove(task.Id);
                _managedNoTimestampRunningSinceUtc.Remove(task.Id);
                _missingSessionNotifiedTaskIds.Remove(task.Id);
                _remoteActivityCache.Remove(task.Id);
                RemoveWatchdogTrackingForTask(task.Id);

                if (_coordinator.TryGetDispatchStartedAtUtc(task.Id, out DateTimeOffset startedAtUtc))
                {
                    if (orphanGraceSeconds <= 0 || (now - startedAtUtc).TotalSeconds < orphanGraceSeconds)
                    {
                        continue;
                    }

                    // 回队前先取消在途派发 CTS，彻底防止旧派发继续拉起造成双会话派发。
                    _coordinator.CancelInFlightDispatch(task.Id);
                    bool requeuedStuckDispatch = _boardService.TryReturnOrphanedClaimedTaskToQueued(
                        task.Id,
                        $"运行期巡检发现工单派发超过 {orphanGraceSeconds} 秒仍未绑定会话，已取消在途派发并自动退回排队等待重新派发。");
                    if (requeuedStuckDispatch)
                    {
                        _logger.LogWarning("工单 #{TaskId} 处于派发中超过 {GraceSeconds} 秒仍未绑定会话，已取消在途派发并自动退回排队", task.Id, orphanGraceSeconds);
                    }
                    continue;
                }

                bool requeuedOrphan = _boardService.TryReturnOrphanedClaimedTaskToQueued(
                    task.Id,
                    "运行期巡检发现工单处于执行中但未绑定有效会话且不在派发中，已自动退回排队重新派发。",
                    isInFlightCheck: _coordinator.IsDispatchInFlight);
                if (requeuedOrphan)
                {
                    _logger.LogWarning("运行期巡检发现工单 #{TaskId} 处于 {Status} 但无绑定会话且不在派发中，自动退回排队", task.Id, task.Status);
                }
                continue;
            }

            Enum_SessionActivityKind? waitingKind = ResolveLocalWaitingKind(task.Id);
            if (waitingKind.HasValue)
            {
                _managedIdleSinceUtc.Remove(task.Id);
                _managedNoTimestampRunningSinceUtc.Remove(task.Id);
                _remoteActivityCache.Remove(task.Id);
                RemoveWatchdogTrackingForTask(task.Id);
                activities.Add(new SessionActivityStatus
                {
                    TaskId = task.Id,
                    Kind = waitingKind.Value,
                    Detail = DescribeWaitingKind(waitingKind.Value)
                });
                continue;
            }

            if (_remoteActivityCache.TryGetValue(task.Id, out RemoteActivityCacheEntry? cached) &&
                string.Equals(cached.SessionId, task.SessionId, StringComparison.Ordinal) &&
                now - cached.CheckedAtUtc < remotePollInterval)
            {
                activities.Add(cached.Activity);
                continue;
            }

            AdapterSessionStatus? liveStatus = await _coordinator.TryGetLiveSessionStatusAsync(task, cancellationToken).ConfigureAwait(false);
            if (liveStatus is null)
            {
                continue;
            }

            SessionActivityStatus evaluated = await EvaluateRemoteSessionActivityAsync(
                task,
                liveStatus,
                staleThresholdSeconds,
                now,
                cancellationToken).ConfigureAwait(false);

            _remoteActivityCache[task.Id] = new RemoteActivityCacheEntry(task.SessionId, now, evaluated);
            activities.Add(evaluated);

            await EvaluateIdleStallWatchdogAsync(
                task,
                activeRun,
                now,
                singleStepLiveStatus: liveStatus,
                parallelStatusesBySessionId: null,
                cancellationToken).ConfigureAwait(false);
        }

        _boardService.Runtime.ReplaceSessionActivities(activities);
    }

    private Enum_SessionActivityKind? ResolveLocalWaitingKind(long taskId)
    {
        if (_testQueueService.HasActiveOrQueuedRunForTask(taskId))
        {
            return Enum_SessionActivityKind.WaitingTest;
        }

        if (_mergeWaitHub.HasActiveWaiter(taskId))
        {
            return Enum_SessionActivityKind.WaitingMerge;
        }

        if (_collaborationWaitHub.HasActiveWaiter(taskId))
        {
            return Enum_SessionActivityKind.WaitingCollab;
        }

        if (_wakeHub?.HasActiveWaiter(taskId) == true)
        {
            return Enum_SessionActivityKind.WaitingDispatch;
        }

        return null;
    }

    private static string DescribeWaitingKind(Enum_SessionActivityKind kind)
    {
        return kind switch
        {
            Enum_SessionActivityKind.WaitingTest => "正在等待托管测试完成",
            Enum_SessionActivityKind.WaitingMerge => "正在等待合入队列完成",
            Enum_SessionActivityKind.WaitingCollab => "正在等待子单或协作消息",
            Enum_SessionActivityKind.WaitingDispatch => "正在等待看板派发唤醒",
            _ => "等待任务中"
        };
    }

    private async Task<SessionActivityStatus> EvaluateRemoteSessionActivityAsync(
        TaskItem task,
        AdapterSessionStatus liveStatus,
        int staleThresholdSeconds,
        DateTimeOffset now,
        CancellationToken cancellationToken)
    {
        if (liveStatus.RunState == Enum_SessionRunState.NotFound)
        {
            _managedIdleSinceUtc.Remove(task.Id);
            _managedNoTimestampRunningSinceUtc.Remove(task.Id);
            if (_missingSessionNotifiedTaskIds.Add(task.Id))
            {
                _boardService.AppendTaskNotice(
                    task.Id,
                    $"健康巡检发现关联会话（{task.SessionId}）在远端已不存在，请直接在看板点击“重置回排队”重新拉起会话。");
            }

            return new SessionActivityStatus
            {
                TaskId = task.Id,
                Kind = Enum_SessionActivityKind.SessionNotFound,
                Detail = "关联会话在远端已不存在"
            };
        }

        _missingSessionNotifiedTaskIds.Remove(task.Id);

        DateTimeOffset? mainUpdateUtc = liveStatus.UpdateTimeUtc;
        if (liveStatus.RunState != Enum_SessionRunState.Exited
            && mainUpdateUtc.HasValue
            && (now - mainUpdateUtc.Value).TotalSeconds < staleThresholdSeconds)
        {
            _managedIdleSinceUtc.Remove(task.Id);
            _managedNoTimestampRunningSinceUtc.Remove(task.Id);
            return new SessionActivityStatus
            {
                TaskId = task.Id,
                Kind = Enum_SessionActivityKind.Active,
                LastUpdateTimeUtc = mainUpdateUtc,
                Detail = "主会话近期有更新"
            };
        }

        AdapterSubagentActivity? subagent = await _coordinator.TryGetSubagentActivityAsync(task, cancellationToken).ConfigureAwait(false);
        DateTimeOffset? latestUpdateUtc = MaxTimestamp(mainUpdateUtc, subagent?.LatestUpdateTimeUtc);
        int subagentCount = subagent?.TotalCount ?? 0;
        int runningSubagents = subagent?.RunningCount ?? 0;

        bool subagentRecentlyActive = subagent is not null &&
            (runningSubagents > 0 ||
             (subagent.LatestUpdateTimeUtc.HasValue &&
              (now - subagent.LatestUpdateTimeUtc.Value).TotalSeconds < staleThresholdSeconds));

        if (subagentRecentlyActive)
        {
            _managedIdleSinceUtc.Remove(task.Id);
            _managedNoTimestampRunningSinceUtc.Remove(task.Id);
            return new SessionActivityStatus
            {
                TaskId = task.Id,
                Kind = Enum_SessionActivityKind.SubagentActive,
                LastUpdateTimeUtc = latestUpdateUtc,
                SubagentCount = subagentCount,
                RunningSubagentCount = runningSubagents,
                Detail = runningSubagents > 0
                    ? $"有 {runningSubagents} 个子代理正在运行"
                    : "子代理近期有更新"
            };
        }

        if (liveStatus.RunState == Enum_SessionRunState.Exited)
        {
            _managedIdleSinceUtc.Remove(task.Id);
            _managedNoTimestampRunningSinceUtc.Remove(task.Id);
            if (_missingSessionNotifiedTaskIds.Add(task.Id))
            {
                _boardService.AppendTaskNotice(
                    task.Id,
                    $"健康巡检发现关联会话（{task.SessionId}）已退出（Exited）但工单未推进，请在看板点击“重置回排队”或“切新会话”继续执行。");
            }

            return new SessionActivityStatus
            {
                TaskId = task.Id,
                Kind = Enum_SessionActivityKind.SuspectedStale,
                LastUpdateTimeUtc = latestUpdateUtc,
                SubagentCount = subagentCount,
                RunningSubagentCount = runningSubagents,
                Detail = "关联会话已退出（Exited）但工单未推进"
            };
        }

        if (mainUpdateUtc.HasValue)
        {
            _managedIdleSinceUtc.Remove(task.Id);
            _managedNoTimestampRunningSinceUtc.Remove(task.Id);
            return new SessionActivityStatus
            {
                TaskId = task.Id,
                Kind = Enum_SessionActivityKind.SuspectedStale,
                LastUpdateTimeUtc = latestUpdateUtc,
                SubagentCount = subagentCount,
                RunningSubagentCount = runningSubagents,
                Detail = $"主会话与子代理均已超过 {staleThresholdSeconds} 秒无更新"
            };
        }

        if (liveStatus.RunState is Enum_SessionRunState.Idle or Enum_SessionRunState.Exited)
        {
            _managedNoTimestampRunningSinceUtc.Remove(task.Id);
            if (!_managedIdleSinceUtc.TryGetValue(task.Id, out DateTimeOffset idleSince))
            {
                idleSince = now;
                _managedIdleSinceUtc[task.Id] = idleSince;
            }

            if ((now - idleSince).TotalSeconds >= staleThresholdSeconds)
            {
                return new SessionActivityStatus
                {
                    TaskId = task.Id,
                    Kind = Enum_SessionActivityKind.SuspectedStale,
                    LastUpdateTimeUtc = latestUpdateUtc,
                    SubagentCount = subagentCount,
                    RunningSubagentCount = runningSubagents,
                    Detail = $"会话已连续空闲超过 {staleThresholdSeconds} 秒"
                };
            }
        }
        else if (liveStatus.RunState == Enum_SessionRunState.Running)
        {
            _managedIdleSinceUtc.Remove(task.Id);
            string currentSessionId = task.SessionId ?? string.Empty;
            if (!_managedNoTimestampRunningSinceUtc.TryGetValue(task.Id, out (string SessionId, DateTimeOffset SinceUtc) runningEntry) ||
                !string.Equals(runningEntry.SessionId, currentSessionId, StringComparison.Ordinal))
            {
                runningEntry = (currentSessionId, now);
                _managedNoTimestampRunningSinceUtc[task.Id] = runningEntry;
            }

            if ((now - runningEntry.SinceUtc).TotalSeconds >= staleThresholdSeconds)
            {
                return new SessionActivityStatus
                {
                    TaskId = task.Id,
                    Kind = Enum_SessionActivityKind.SuspectedStale,
                    LastUpdateTimeUtc = latestUpdateUtc,
                    SubagentCount = subagentCount,
                    RunningSubagentCount = runningSubagents,
                    Detail = $"会话处于 Running 但连续超过 {staleThresholdSeconds} 秒未返回活动时间戳"
                };
            }
        }
        else
        {
            _managedIdleSinceUtc.Remove(task.Id);
            _managedNoTimestampRunningSinceUtc.Remove(task.Id);
        }

        return new SessionActivityStatus
        {
            TaskId = task.Id,
            Kind = Enum_SessionActivityKind.Active,
            LastUpdateTimeUtc = latestUpdateUtc,
            SubagentCount = subagentCount,
            RunningSubagentCount = runningSubagents
        };
    }

    private async Task<SessionActivityStatus> EvaluateParallelSessionsActivityAsync(
        TaskItem task,
        IReadOnlyList<string> activeParallelSessions,
        int staleThresholdSeconds,
        DateTimeOffset now,
        Dictionary<string, AdapterSessionStatus?>? probedStatuses,
        CancellationToken cancellationToken)
    {
        int total = activeParallelSessions.Count;
        int activeCount = 0;
        int notFoundCount = 0;
        int idleCount = 0;
        DateTimeOffset? latestUpdateUtc = null;

        foreach (string sid in activeParallelSessions)
        {
            if (cancellationToken.IsCancellationRequested)
            {
                break;
            }

            string adapterName = TaskBoardService.ResolveCurrentSessionAdapter(task, sid);
            AdapterSessionStatus? liveStatus = await _coordinator
                .TryGetLiveSessionStatusForSessionAsync(adapterName, sid, cancellationToken)
                .ConfigureAwait(false);
            if (probedStatuses is not null)
            {
                probedStatuses[sid] = liveStatus;
            }

            if (liveStatus is null)
            {
                activeCount++;
                continue;
            }

            latestUpdateUtc = MaxTimestamp(latestUpdateUtc, liveStatus.UpdateTimeUtc);

            if (liveStatus.RunState == Enum_SessionRunState.NotFound)
            {
                notFoundCount++;
                continue;
            }

            if (liveStatus.RunState == Enum_SessionRunState.Running
                || (liveStatus.UpdateTimeUtc.HasValue && (now - liveStatus.UpdateTimeUtc.Value).TotalSeconds < staleThresholdSeconds))
            {
                activeCount++;
            }
            else
            {
                idleCount++;
            }
        }

        if (activeCount > 0)
        {
            _managedIdleSinceUtc.Remove(task.Id);
            return new SessionActivityStatus
            {
                TaskId = task.Id,
                Kind = Enum_SessionActivityKind.Active,
                LastUpdateTimeUtc = latestUpdateUtc,
                Detail = $"并行步骤运行中（{activeCount}/{total} 活跃分支）"
            };
        }

        if (notFoundCount == total)
        {
            _managedIdleSinceUtc.Remove(task.Id);
            return new SessionActivityStatus
            {
                TaskId = task.Id,
                Kind = Enum_SessionActivityKind.SessionNotFound,
                Detail = $"并行步骤全部 {total} 个分支会话在远端均不存在"
            };
        }

        if (!_managedIdleSinceUtc.TryGetValue(task.Id, out DateTimeOffset idleSince))
        {
            idleSince = now;
            _managedIdleSinceUtc[task.Id] = idleSince;
        }

        if ((now - idleSince).TotalSeconds >= staleThresholdSeconds)
        {
            return new SessionActivityStatus
            {
                TaskId = task.Id,
                Kind = Enum_SessionActivityKind.SuspectedStale,
                LastUpdateTimeUtc = latestUpdateUtc,
                Detail = $"并行步骤全部 {idleCount}/{total} 活跃分支均已连续空闲超过 {staleThresholdSeconds} 秒"
            };
        }

        return new SessionActivityStatus
        {
            TaskId = task.Id,
            Kind = Enum_SessionActivityKind.Active,
            LastUpdateTimeUtc = latestUpdateUtc,
            Detail = $"并行步骤等待汇合（{total} 活跃分支）"
        };
    }

    /// <summary>
    /// 两段式持久化空闲看门狗（R1-P0-4）：
    /// - 四重前置守卫：task.Status == Running &amp;&amp; !IsServerSideStepActive &amp;&amp; !ResolveLocalWaitingKind.HasValue &amp;&amp; !HasPendingScopeExpansion；
    /// - 支持 Parallel 逐分支独立计时 (taskId, branch.ExecutionId)，基准时间 max(idleObservedSince, stepExec.StartedAtUtc)；
    /// - 阶段 1 超 90s 先原子占位 TryMarkStepIdleNudged 后零 Token 轻推 1 次；
    /// - 阶段 2 超 180s 仍静止先原子占位 TryMarkStepIdleEscalated 后发射 CHILD_SESSION_IDLE_STALL 唤醒协调者（重启幂等防风暴）。
    /// </summary>
    private async Task EvaluateIdleStallWatchdogAsync(
        TaskItem task,
        WorkflowRunRecord? activeRun,
        DateTimeOffset now,
        AdapterSessionStatus? singleStepLiveStatus,
        Dictionary<string, AdapterSessionStatus?>? parallelStatusesBySessionId,
        CancellationToken cancellationToken)
    {
        if (_workflowRunRepository is null ||
            task.Status != Enum_TaskStatus.Running ||
            _boardService.WorkflowStateProbe?.IsServerSideStepActive(task.Id) == true ||
            ResolveLocalWaitingKind(task.Id).HasValue ||
            (_governanceService?.HasPendingScopeExpansion(task.Id) ?? false))
        {
            RemoveWatchdogTrackingForTask(task.Id);
            return;
        }

        if (activeRun is null || activeRun.IsTerminal || activeRun.Status != WorkflowRunStatus.Running)
        {
            RemoveWatchdogTrackingForTask(task.Id);
            return;
        }

        int nudgeAfterSeconds = _boardService.Config.ChildIdleNudgeAfterSeconds;
        int escalateAfterSeconds = _boardService.Config.ChildIdleEscalateAfterSeconds;
        if (nudgeAfterSeconds <= 0 && escalateAfterSeconds <= 0)
        {
            return;
        }

        if (activeRun.ActiveParallelBranches.Count > 0)
        {
            List<WorkflowActiveParallelBranch> activeBranches = activeRun.ActiveParallelBranches
                .Where(b => !b.IsTerminal && !string.IsNullOrWhiteSpace(b.ExecutionId))
                .ToList();
            HashSet<string> activeExecIds = activeBranches
                .Select(b => b.ExecutionId.Trim())
                .ToHashSet(StringComparer.Ordinal);
            PruneWatchdogTrackingForTaskExcept(task.Id, activeExecIds);

            foreach (WorkflowActiveParallelBranch branch in activeBranches)
            {
                if (cancellationToken.IsCancellationRequested)
                {
                    break;
                }

                if (string.IsNullOrWhiteSpace(branch.SessionId))
                {
                    continue;
                }

                string execId = branch.ExecutionId.Trim();
                string branchSessionId = branch.SessionId.Trim();
                WorkflowStepExecutionRecord? stepExec = _workflowRunRepository.GetStepExecution(execId);
                if (stepExec is null || stepExec.EndedAtUtc.HasValue)
                {
                    _watchdogIdleSinceUtc.Remove((task.Id, execId));
                    continue;
                }

                string adapterName = !string.IsNullOrWhiteSpace(branch.AdapterName)
                    ? branch.AdapterName.Trim()
                    : (!string.IsNullOrWhiteSpace(stepExec.AdapterName)
                        ? stepExec.AdapterName.Trim()
                        : TaskBoardService.ResolveCurrentSessionAdapter(task, branchSessionId));

                AdapterSessionStatus? liveStatus = null;
                if (parallelStatusesBySessionId is null ||
                    !parallelStatusesBySessionId.TryGetValue(branchSessionId, out liveStatus))
                {
                    liveStatus = await _coordinator
                        .TryGetLiveSessionStatusForSessionAsync(adapterName, branchSessionId, cancellationToken)
                        .ConfigureAwait(false);
                }

                string? stepToken = !string.IsNullOrWhiteSpace(branch.StepToken)
                    ? branch.StepToken
                    : stepExec.StepToken;

                await EvaluateSingleExecutionWatchdogAsync(
                    task,
                    activeRun,
                    stepExec,
                    branchSessionId,
                    adapterName,
                    stepToken,
                    liveStatus,
                    now,
                    nudgeAfterSeconds,
                    escalateAfterSeconds,
                    cancellationToken).ConfigureAwait(false);
            }

            return;
        }

        string? currentExecId = activeRun.CurrentExecutionId?.Trim();
        if (string.IsNullOrWhiteSpace(currentExecId))
        {
            RemoveWatchdogTrackingForTask(task.Id);
            return;
        }

        PruneWatchdogTrackingForTaskExcept(task.Id, new HashSet<string>(StringComparer.Ordinal) { currentExecId });
        WorkflowStepExecutionRecord? currentStepExec = _workflowRunRepository.GetStepExecution(currentExecId);
        if (currentStepExec is null || currentStepExec.EndedAtUtc.HasValue)
        {
            RemoveWatchdogTrackingForTask(task.Id);
            return;
        }

        string? targetSessionId = !string.IsNullOrWhiteSpace(currentStepExec.SessionId)
            ? currentStepExec.SessionId.Trim()
            : (!string.IsNullOrWhiteSpace(activeRun.SessionId)
                ? activeRun.SessionId.Trim()
                : task.SessionId?.Trim());
        if (string.IsNullOrWhiteSpace(targetSessionId))
        {
            return;
        }

        string targetAdapterName = !string.IsNullOrWhiteSpace(currentStepExec.AdapterName)
            ? currentStepExec.AdapterName.Trim()
            : (!string.IsNullOrWhiteSpace(activeRun.AdapterName)
                ? activeRun.AdapterName.Trim()
                : TaskBoardService.ResolveCurrentSessionAdapter(task, targetSessionId));

        AdapterSessionStatus? stepLiveStatus = singleStepLiveStatus is not null &&
            string.Equals(targetSessionId, task.SessionId?.Trim(), StringComparison.OrdinalIgnoreCase)
            ? singleStepLiveStatus
            : await _coordinator
                .TryGetLiveSessionStatusForSessionAsync(targetAdapterName, targetSessionId, cancellationToken)
                .ConfigureAwait(false);

        string? currentToken = !string.IsNullOrWhiteSpace(currentStepExec.StepToken)
            ? currentStepExec.StepToken
            : activeRun.CurrentStepToken;

        await EvaluateSingleExecutionWatchdogAsync(
            task,
            activeRun,
            currentStepExec,
            targetSessionId,
            targetAdapterName,
            currentToken,
            stepLiveStatus,
            now,
            nudgeAfterSeconds,
            escalateAfterSeconds,
            cancellationToken).ConfigureAwait(false);
    }

    private async Task EvaluateSingleExecutionWatchdogAsync(
        TaskItem task,
        WorkflowRunRecord activeRun,
        WorkflowStepExecutionRecord stepExec,
        string sessionId,
        string adapterName,
        string? stepToken,
        AdapterSessionStatus? liveStatus,
        DateTimeOffset now,
        int nudgeAfterSeconds,
        int escalateAfterSeconds,
        CancellationToken cancellationToken)
    {
        (long TaskId, string ExecutionId) trackKey = (task.Id, stepExec.ExecutionId);
        if (liveStatus is null)
        {
            return;
        }

        if (liveStatus.RunState == Enum_SessionRunState.Running)
        {
            _watchdogIdleSinceUtc.Remove(trackKey);
            return;
        }

        if (liveStatus.RunState is not (Enum_SessionRunState.Idle or Enum_SessionRunState.Exited or Enum_SessionRunState.NotFound))
        {
            _watchdogIdleSinceUtc.Remove(trackKey);
            return;
        }

        // 已持久化的阶段 2 升级不再重复触发（防重启风暴）
        if (stepExec.IdleEscalatedAtUtc.HasValue)
        {
            return;
        }

        if (!_watchdogIdleSinceUtc.TryGetValue(trackKey, out DateTimeOffset idleObservedSince))
        {
            idleObservedSince = stepExec.IdleNudgedAtUtc ?? now;
            _watchdogIdleSinceUtc[trackKey] = idleObservedSince;
        }

        // 基准时间：max(idleObservedSince, stepExec.StartedAtUtc)（并尊重更新的活动时间戳）
        DateTimeOffset baselineUtc = idleObservedSince >= stepExec.StartedAtUtc
            ? idleObservedSince
            : stepExec.StartedAtUtc;
        if (liveStatus.UpdateTimeUtc.HasValue && liveStatus.UpdateTimeUtc.Value > baselineUtc)
        {
            baselineUtc = liveStatus.UpdateTimeUtc.Value;
        }

        IHarnessAdapter? adapter = TryResolveAvailableAdapter(adapterName);
        bool canNudge = liveStatus.RunState == Enum_SessionRunState.Idle &&
            adapter is not null &&
            (adapter.Capabilities.SupportsSessionResume || adapter.Capabilities.SupportsLiveSteering);

        // 阶段 1：超 90s 且未轻推 -> 先原子占位 TryMarkStepIdleNudged，成功后再在锁外零 Token 轻推 1 次
        if (!stepExec.IdleNudgedAtUtc.HasValue && canNudge && nudgeAfterSeconds > 0)
        {
            if ((now - baselineUtc).TotalSeconds < nudgeAfterSeconds)
            {
                return;
            }

            bool claimedNudge = _workflowRunRepository!.TryMarkStepIdleNudged(activeRun.RunId, stepExec.ExecutionId, now);
            if (!claimedNudge)
            {
                return;
            }

            _watchdogIdleSinceUtc[trackKey] = now;
            string nudgePrompt = BuildIdleWatchdogNudgePrompt(activeRun.RunId, stepExec.StepId, stepToken, nudgeAfterSeconds);
            try
            {
                bool sent = adapter!.Capabilities.SupportsSessionResume
                    ? await adapter.SendPromptToSessionAsync(sessionId, nudgePrompt, cancellationToken).ConfigureAwait(false)
                    : await adapter.SendLiveSteeringPromptAsync(sessionId, nudgePrompt, cancellationToken).ConfigureAwait(false);
                _boardService.AppendTaskNotice(
                    task.Id,
                    sent
                        ? $"空闲看门狗检测到步骤 {stepExec.StepId} 会话（{sessionId}）静止超 {nudgeAfterSeconds}s，已轻推提醒调用 wf advance。"
                        : $"空闲看门狗检测到步骤 {stepExec.StepId} 会话（{sessionId}）静止超 {nudgeAfterSeconds}s，轻推未投递成功，将继续观察并在超期后升级协调者。",
                    detail: $"IdleWatchdogNudged; RunId={activeRun.RunId}; ExecutionId={stepExec.ExecutionId}; SessionId={sessionId}; Sent={sent}");
            }
            catch (Exception ex)
            {
                _logger.LogWarning(
                    ex,
                    "空闲看门狗向工单 #{TaskId} 步骤 {StepId} 会话 {SessionId} 发送阶段 1 轻推失败",
                    task.Id,
                    stepExec.StepId,
                    sessionId);
            }

            return;
        }

        // 阶段 2：超 180s（或轻推后又超宽限窗 / 不可轻推）仍静止 -> 先原子占位 TryMarkStepIdleEscalated，成功后再发射 CHILD_SESSION_IDLE_STALL
        bool shouldEscalate;
        if (stepExec.IdleNudgedAtUtc.HasValue)
        {
            int postNudgeWindowSeconds = nudgeAfterSeconds > 0 && escalateAfterSeconds > nudgeAfterSeconds
                ? escalateAfterSeconds - nudgeAfterSeconds
                : Math.Max(30, escalateAfterSeconds > 0 ? escalateAfterSeconds : nudgeAfterSeconds);
            DateTimeOffset postNudgeBaseline = baselineUtc >= stepExec.IdleNudgedAtUtc.Value
                ? baselineUtc
                : stepExec.IdleNudgedAtUtc.Value;
            shouldEscalate = escalateAfterSeconds > 0 &&
                (now - postNudgeBaseline).TotalSeconds >= postNudgeWindowSeconds;
        }
        else
        {
            int directThreshold = escalateAfterSeconds > 0
                ? escalateAfterSeconds
                : Math.Max(30, nudgeAfterSeconds);
            shouldEscalate = (now - baselineUtc).TotalSeconds >= directThreshold;
        }

        if (!shouldEscalate)
        {
            return;
        }

        bool claimedEscalate = _workflowRunRepository!.TryMarkStepIdleEscalated(activeRun.RunId, stepExec.ExecutionId, now);
        if (!claimedEscalate)
        {
            return;
        }

        int idleSeconds = (int)Math.Max(0, (now - baselineUtc).TotalSeconds);
        _boardService.AppendTaskNotice(
            task.Id,
            $"空闲看门狗检测到步骤 {stepExec.StepId} 会话（{sessionId}，状态：{liveStatus.RunState}）持续静止未推进，已升级通知协调者介入。",
            detail: $"IdleWatchdogEscalated; RunId={activeRun.RunId}; ExecutionId={stepExec.ExecutionId}; SessionId={sessionId}; RunState={liveStatus.RunState}");

        if (_escalationCoordinator is not null)
        {
            ParentEscalationEvent stallEvent = new()
            {
                ParentTaskId = task.ParentTaskId ?? 0,
                ChildTaskId = task.Id,
                ChildTaskTitle = task.Title,
                EscalationKind = "CHILD_SESSION_IDLE_STALL",
                Summary = $"工单 #{task.Id}《{task.Title}》步骤 {stepExec.StepId} 会话（{sessionId}，状态 {liveStatus.RunState}）静止超时仍未推进，请协调者检查进度或重试步骤。",
                Reason = $"RunId={activeRun.RunId}; ExecutionId={stepExec.ExecutionId}; SessionId={sessionId}; RunState={liveStatus.RunState}; IdleSeconds={idleSeconds}",
                StepId = stepExec.StepId,
                RunId = activeRun.RunId,
                EventGroup = "idle_stall",
                CorrelationId = $"{activeRun.RunId}:{stepExec.ExecutionId}"
            };
            try
            {
                await _escalationCoordinator
                    .TryWakeParentDesignerAsync(stallEvent, cancellationToken)
                    .ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(
                    ex,
                    "空闲看门狗向工单 #{TaskId} 步骤 {StepId} 协调者发射 CHILD_SESSION_IDLE_STALL 失败",
                    task.Id,
                    stepExec.StepId);
            }
        }
    }

    private IHarnessAdapter? TryResolveAvailableAdapter(string adapterName)
    {
        HarnessAdapterRegistry? registry = _adapterRegistry ?? _escalationCoordinator?.AdapterRegistry;
        if (registry is null || string.IsNullOrWhiteSpace(adapterName))
        {
            return null;
        }

        try
        {
            IHarnessAdapter resolved = registry.Resolve(adapterName);
            return resolved.IsAvailable ? resolved : null;
        }
        catch
        {
            return null;
        }
    }

    private static string BuildIdleWatchdogNudgePrompt(
        string runId,
        string stepId,
        string? stepToken,
        int nudgeAfterSeconds)
    {
        string tokenArg = string.IsNullOrWhiteSpace(stepToken) ? "<stepToken>" : stepToken.Trim();
        return $"[AgentBoard 空闲提醒] 步骤 `{stepId}` 会话已静止超 {nudgeAfterSeconds}s。若已完成请立即推进：`agentboard wf advance {runId} --token \"{tokenArg}\" -m \"<结果摘要>\"`；若仍在处理请继续执行。";
    }

    private void RemoveWatchdogTrackingForTask(long taskId)
    {
        foreach ((long TaskId, string ExecutionId) key in _watchdogIdleSinceUtc.Keys.Where(k => k.TaskId == taskId).ToList())
        {
            _watchdogIdleSinceUtc.Remove(key);
        }
    }

    private void PruneWatchdogTrackingForTaskExcept(long taskId, HashSet<string> retainedExecutionIds)
    {
        foreach ((long TaskId, string ExecutionId) key in _watchdogIdleSinceUtc.Keys
            .Where(k => k.TaskId == taskId && !retainedExecutionIds.Contains(k.ExecutionId))
            .ToList())
        {
            _watchdogIdleSinceUtc.Remove(key);
        }
    }

    private static DateTimeOffset? MaxTimestamp(DateTimeOffset? first, DateTimeOffset? second)
    {
        if (!first.HasValue)
        {
            return second;
        }

        if (!second.HasValue)
        {
            return first;
        }

        return first.Value >= second.Value ? first : second;
    }

    public void SweepExpiredWaitingTasks()
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        foreach (TaskItem waitingTask in _boardService.GetWaitingTasks())
        {
            if (waitingTask.WaitKind is Enum_WaitKind.WorkflowApproval or Enum_WaitKind.UserPaused or Enum_WaitKind.HumanAction)
            {
                continue;
            }

            if (waitingTask.WaitTimeoutAtUtc.HasValue &&
                now >= waitingTask.WaitTimeoutAtUtc.Value &&
                !_collaborationWaitHub.HasActiveWaiter(waitingTask.Id))
            {
                _boardService.ResumeFromWaiting(waitingTask.Id, "等待已超时且无活跃等待连接，系统已自动恢复工单状态。");
            }
        }
    }
}
