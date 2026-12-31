using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Constants;

namespace AgentBoard.Server.Services;

public sealed class MergeQueueBackgroundService : BackgroundService
{
    private readonly TaskBoardService _boardService;
    private readonly TaskExecutionCoordinator _coordinator;
    private readonly BoardChangeNotifier _notifier;
    private readonly ILogger<MergeQueueBackgroundService> _logger;
    private readonly TestExecutionQueueService? _testQueueService;
    private readonly IVcsWorkspaceProvider? _vcsProvider;

    public MergeQueueBackgroundService(
        TaskBoardService boardService,
        TaskExecutionCoordinator coordinator,
        BoardChangeNotifier notifier,
        ILogger<MergeQueueBackgroundService> logger,
        TestExecutionQueueService? testQueueService = null,
        GitWorkspaceManager? gitWorkspaceManager = null,
        IVcsWorkspaceProvider? vcsProvider = null)
    {
        _boardService = boardService;
        _coordinator = coordinator;
        _notifier = notifier;
        _logger = logger;
        _testQueueService = testQueueService;
        _vcsProvider = vcsProvider ?? (gitWorkspaceManager is not null
            ? new GitVcsWorkspaceProvider(gitWorkspaceManager, boardService.Config, new ProcessRunner())
            : null);
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        (Guid subId, var reader) = _notifier.Subscribe();
        try
        {
            while (!stoppingToken.IsCancellationRequested)
            {
                await DrainMergeQueueAsync(stoppingToken).ConfigureAwait(false);

                using CancellationTokenSource waitCts = CancellationTokenSource.CreateLinkedTokenSource(stoppingToken);
                waitCts.CancelAfter(TimeSpan.FromSeconds(ServerConsts.MERGE_QUEUE_POLL_SECONDS));
                try
                {
                    await reader.WaitToReadAsync(waitCts.Token).ConfigureAwait(false);
                    while (reader.TryRead(out _))
                    {
                        // 排空积压事件通知。
                    }
                }
                catch (OperationCanceledException) when (!stoppingToken.IsCancellationRequested)
                {
                    // 巡检周期到期。
                }
            }
        }
        finally
        {
            _notifier.Unsubscribe(subId);
        }
    }

    private async Task DrainMergeQueueAsync(CancellationToken cancellationToken)
    {
        while (!cancellationToken.IsCancellationRequested)
        {
            if (_boardService.Runtime.QueuesPaused || _boardService.Runtime.HibernateActive)
            {
                break;
            }

            TaskItem? nextMergeTask;
            try
            {
                nextMergeTask = await SelectNextMergeTaskAsync(cancellationToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                break;
            }

            if (nextMergeTask is null)
            {
                break;
            }

            if (!_boardService.Runtime.TryBeginActiveMerge(nextMergeTask.Id))
            {
                break;
            }

            try
            {
                await _coordinator.ProcessMergeAsync(nextMergeTask, cancellationToken).ConfigureAwait(false);
                if (BoardConfigHotReloader.TryRefreshMainConfigInPlace(_boardService.Config))
                {
                    _logger.LogInformation("检测到主分支仓库配置已变更，已自动热重载最新验证与 SmartTest 规则。");
                    _notifier.NotifyChanged("config_hot_reloaded");
                }
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                _logger.LogInformation("串行合并队列因服务停机取消优雅退出，工单 #{TaskId} 保持现状不标失败", nextMergeTask.Id);
                break;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "串行合并队列处理工单 #{TaskId} 时出现未捕获异常", nextMergeTask.Id);
                _boardService.MarkBlockedOrFailed(nextMergeTask.Id, $"合并队列内部异常：{ex.Message}", isBlockedReport: false);
            }
            finally
            {
                _boardService.Runtime.SetActiveMergeTaskId(null);
            }
        }

        // 每次合并循环结束（可能已排空或独占锁刚变动）立即唤醒托管测试队列，避免开发测试空等。
        _testQueueService?.NotifyConcurrencyLimitChanged();
    }

    private async Task<TaskItem?> SelectNextMergeTaskAsync(CancellationToken cancellationToken)
    {
        bool IsFastMerge(TaskItem task)
        {
            IReadOnlyList<string> commands = _boardService.Config.ResolveVerifyCommands(task.VerifyPreset);
            bool hasVerifiedTree = _testQueueService?.HasAnyVerifiedTreeForTask(task.Id, task.VerifyPreset) == true;
            return MergeQueueBypassPolicy.IsFastMergeCandidate(task, commands, hasVerifiedTree);
        }

        long? lockTaskId = _boardService.Runtime.MergeLockTaskId;
        if (!lockTaskId.HasValue || _vcsProvider is null)
        {
            return _boardService.PeekNextMergeTask(IsFastMerge, canBypassMergeLock: null);
        }

        TaskItem? lockOwner = _boardService.GetTaskDetail(lockTaskId.Value)?.Task;
        if (lockOwner is null || lockOwner.Status == Enum_TaskStatus.MergeQueued)
        {
            return _boardService.PeekNextMergeTask(IsFastMerge, canBypassMergeLock: null);
        }

        IReadOnlyList<TaskItem> candidates = _boardService.GetOrderedMergeQueue(IsFastMerge);
        if (candidates.Count == 0)
        {
            return null;
        }

        IReadOnlySet<string>? lockOwnerPaths = await _vcsProvider
            .ListChangedPathsAsync(lockOwner, cancellationToken)
            .ConfigureAwait(false);
        if (lockOwnerPaths is null || lockOwnerPaths.Count == 0)
        {
            return _boardService.PeekNextMergeTask(IsFastMerge, canBypassMergeLock: null);
        }

        Dictionary<long, IReadOnlySet<string>?> candidatePathsById = new(candidates.Count);
        foreach (TaskItem candidate in candidates)
        {
            if (candidate.Id == lockOwner.Id)
            {
                continue;
            }

            candidatePathsById[candidate.Id] = await _vcsProvider
                .ListChangedPathsAsync(candidate, cancellationToken)
                .ConfigureAwait(false);
        }

        TaskItem? selected = _boardService.PeekNextMergeTask(
            IsFastMerge,
            (_, candidate) => candidatePathsById.TryGetValue(candidate.Id, out IReadOnlySet<string>? paths)
                              && MergeQueueBypassPolicy.CanBypassMergeLock(
                                  lockOwnerPaths,
                                  paths,
                                  _boardService.Config.SharedHighCouplingPaths));
        if (selected is not null && selected.Id != lockOwner.Id)
        {
            _logger.LogInformation(
                "工单 #{TaskId} 改动路径与合并独占锁持有者 #{LockTaskId} 完全不相交，绕行独占锁先行合入",
                selected.Id,
                lockOwner.Id);
        }

        return selected;
    }
}
