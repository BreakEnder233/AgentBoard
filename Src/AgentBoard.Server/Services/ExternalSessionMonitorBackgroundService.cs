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
    private readonly ILogger<ExternalSessionMonitorBackgroundService> _logger;
    private readonly HashSet<long> _idleNotifiedTaskIds = [];

    public ExternalSessionMonitorBackgroundService(
        TaskBoardService boardService,
        TaskExecutionCoordinator coordinator,
        IGitWorkspaceManager gitManager,
        ILogger<ExternalSessionMonitorBackgroundService> logger)
    {
        _boardService = boardService;
        _coordinator = coordinator;
        _gitManager = gitManager;
        _logger = logger;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                await PollExternalSessionsAsync(stoppingToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
            {
                break;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "巡检外部绑定会话状态时发生异常");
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
}
