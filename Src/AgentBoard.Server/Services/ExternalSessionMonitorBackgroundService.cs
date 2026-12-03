using AgentBoard.Adapters.Models;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Server.Constants;

namespace AgentBoard.Server.Services;

public sealed class ExternalSessionMonitorBackgroundService : BackgroundService
{
    private readonly TaskBoardService _boardService;
    private readonly TaskExecutionCoordinator _coordinator;
    private readonly IGitWorkspaceManager _gitManager;
    private readonly CollaborationWaitHub _collaborationWaitHub;
    private readonly MergeWaitHub _mergeWaitHub;
    private readonly TestExecutionQueueService _testQueueService;
    private readonly ILogger<ExternalSessionMonitorBackgroundService> _logger;
    private readonly HashSet<long> _idleNotifiedTaskIds = [];
    private readonly HashSet<long> _missingSessionNotifiedTaskIds = [];
    private readonly Dictionary<long, DateTimeOffset> _managedIdleSinceUtc = [];

    public ExternalSessionMonitorBackgroundService(
        TaskBoardService boardService,
        TaskExecutionCoordinator coordinator,
        IGitWorkspaceManager gitManager,
        CollaborationWaitHub collaborationWaitHub,
        MergeWaitHub mergeWaitHub,
        TestExecutionQueueService testQueueService,
        ILogger<ExternalSessionMonitorBackgroundService> logger)
    {
        _boardService = boardService;
        _coordinator = coordinator;
        _gitManager = gitManager;
        _collaborationWaitHub = collaborationWaitHub;
        _mergeWaitHub = mergeWaitHub;
        _testQueueService = testQueueService;
        _logger = logger;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                await PollExternalSessionsAsync(stoppingToken).ConfigureAwait(false);
                await PollManagedSessionHealthAsync(DateTimeOffset.UtcNow, stoppingToken).ConfigureAwait(false);
                await _coordinator.ProcessPendingMergeRetryFallbacksAsync(stoppingToken).ConfigureAwait(false);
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
                    cachedBaseHash = await _gitManager.GetBaseBranchHeadHashAsync(fetchRemote: true, cancellationToken).ConfigureAwait(false);
                    baseHashChecked = true;
                }

                bool hasNewMainCommit = !string.IsNullOrWhiteSpace(cachedBaseHash) &&
                                        !string.Equals(cachedBaseHash, task.BaselineCommitHash, StringComparison.OrdinalIgnoreCase);

                if (hasNewMainCommit)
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
        IReadOnlyList<TaskItem> activeTasks = _boardService.GetActiveManagedExecutionTasks();
        HashSet<long> activeIds = activeTasks.Select(t => t.Id).ToHashSet();

        foreach (long trackedId in _managedIdleSinceUtc.Keys.Where(id => !activeIds.Contains(id)).ToList())
        {
            _managedIdleSinceUtc.Remove(trackedId);
        }

        _missingSessionNotifiedTaskIds.RemoveWhere(id => !activeIds.Contains(id));

        List<long> staleIds = [];
        int staleThresholdSeconds = Math.Max(30, _boardService.Config.StaleSessionIdleSeconds);
        int orphanGraceSeconds = Math.Max(30, _boardService.Config.OrphanDispatchGraceSeconds);
        DateTimeOffset now = nowUtc;

        foreach (TaskItem task in activeTasks)
        {
            if (cancellationToken.IsCancellationRequested)
            {
                break;
            }

            if (string.IsNullOrWhiteSpace(task.SessionId))
            {
                _managedIdleSinceUtc.Remove(task.Id);
                _missingSessionNotifiedTaskIds.Remove(task.Id);

                if (_coordinator.TryGetDispatchStartedAtUtc(task.Id, out DateTimeOffset startedAtUtc))
                {
                    if ((now - startedAtUtc).TotalSeconds < orphanGraceSeconds)
                    {
                        continue;
                    }

                    _logger.LogWarning("工单 #{TaskId} 处于派发中超过 {GraceSeconds} 秒仍未绑定会话，自动退回排队", task.Id, orphanGraceSeconds);
                    _boardService.ReturnClaimedTaskToQueued(
                        task.Id,
                        $"运行期巡检发现工单派发超过 {orphanGraceSeconds} 秒仍未绑定会话，已自动退回排队等待重新派发。");
                    continue;
                }

                _logger.LogWarning("运行期巡检发现工单 #{TaskId} 处于 {Status} 但无绑定会话且不在派发中，自动退回排队", task.Id, task.Status);
                _boardService.ReturnClaimedTaskToQueued(
                    task.Id,
                    "运行期巡检发现工单处于执行中但未绑定有效会话且不在派发中，已自动退回排队重新派发。");
                continue;
            }

            if (_testQueueService.HasActiveOrQueuedRunForTask(task.Id) ||
                _mergeWaitHub.HasActiveWaiter(task.Id) ||
                _collaborationWaitHub.HasActiveWaiter(task.Id))
            {
                _managedIdleSinceUtc.Remove(task.Id);
                continue;
            }

            AdapterSessionStatus? liveStatus = await _coordinator.TryGetLiveSessionStatusAsync(task, cancellationToken).ConfigureAwait(false);
            if (liveStatus is null)
            {
                continue;
            }

            if (liveStatus.RunState == Enum_SessionRunState.NotFound)
            {
                _managedIdleSinceUtc.Remove(task.Id);
                staleIds.Add(task.Id);
                if (_missingSessionNotifiedTaskIds.Add(task.Id))
                {
                    _boardService.AppendTaskNotice(
                        task.Id,
                        $"健康巡检发现关联会话（{task.SessionId}）在远端已不存在，请直接在看板点击“重置回排队”重新拉起会话。");
                }
                continue;
            }

            _missingSessionNotifiedTaskIds.Remove(task.Id);

            if (liveStatus.RunState is Enum_SessionRunState.Idle or Enum_SessionRunState.Exited)
            {
                if (!_managedIdleSinceUtc.TryGetValue(task.Id, out DateTimeOffset idleSince))
                {
                    idleSince = now;
                    _managedIdleSinceUtc[task.Id] = idleSince;
                }

                if ((now - idleSince).TotalSeconds >= staleThresholdSeconds)
                {
                    staleIds.Add(task.Id);
                }
            }
            else
            {
                _managedIdleSinceUtc.Remove(task.Id);
            }
        }

        _boardService.Runtime.ReplaceStaleSessionTaskIds(staleIds);
    }

    private void SweepExpiredWaitingTasks()
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        foreach (TaskItem waitingTask in _boardService.GetWaitingTasks())
        {
            if (waitingTask.WaitTimeoutAtUtc.HasValue &&
                now >= waitingTask.WaitTimeoutAtUtc.Value &&
                !_collaborationWaitHub.HasActiveWaiter(waitingTask.Id))
            {
                _boardService.ResumeFromWaiting(waitingTask.Id, "等待已超时且无活跃等待连接，系统已自动恢复工单状态。");
            }
        }
    }
}
