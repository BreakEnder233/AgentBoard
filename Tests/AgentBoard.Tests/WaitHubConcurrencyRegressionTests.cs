using System.Collections.Concurrent;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Tests;

public sealed class WaitHubConcurrencyRegressionTests : IDisposable
{
    private readonly TempDirectoryScope _tempDir = new("ab-waithub-race");
    private readonly string _dbPath;
    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier = new();
    private readonly BoardRuntimeController _runtime;
    private readonly SqliteTaskRepository _taskRepo;
    private readonly SqliteTagRepository _tagRepo;
    private readonly SqliteTaskTimelineRepository _timelineRepo;
    private readonly SqliteTaskMessageRepository _messageRepo;
    private readonly TagService _tagService;
    private readonly TaskMessageService _messageService;
    private readonly TaskBoardService _boardService;
    private readonly CollaborationWaitHub _collabWaitHub;
    private readonly MergeWaitHub _mergeWaitHub;
    private readonly SessionWakeHub _sessionWakeHub;

    public WaitHubConcurrencyRegressionTests()
    {
        _dbPath = _tempDir.Combine("board.db");
        _config = new BoardProjectConfig
        {
            RepositoryName = "WaitHubRaceTest",
            RepositoryRoot = _tempDir.RootPath,
            DataDirectory = _tempDir.RootPath,
            BaseBranch = "main",
            MaxConcurrency = 4,
            MaxMergeRetries = 50,
            MaxUpstreamConflictRetries = 0,
            DefaultWaitTimeoutSeconds = 300,
            MaxWaitTimeoutSeconds = 3600
        };

        _taskRepo = new SqliteTaskRepository(_dbPath);
        _taskRepo.Initialize();
        _tagRepo = new SqliteTagRepository(_dbPath, _taskRepo);
        _timelineRepo = new SqliteTaskTimelineRepository(_dbPath, _taskRepo);
        _messageRepo = new SqliteTaskMessageRepository(_dbPath, _taskRepo);

        _runtime = new BoardRuntimeController(_config, _notifier);
        _tagService = new TagService(_tagRepo, _notifier);
        _messageService = new TaskMessageService(_taskRepo, _messageRepo, _notifier);
        _boardService = new TaskBoardService(_taskRepo, _config, _notifier, _tagService, _timelineRepo, _messageService, _runtime);
        _collabWaitHub = new CollaborationWaitHub(_boardService, _messageService, _notifier);
        _mergeWaitHub = new MergeWaitHub(_boardService, _notifier);
        _sessionWakeHub = new SessionWakeHub(_notifier);
    }

    public void Dispose()
    {
        _tempDir.Dispose();
    }

    // 行为: CollaborationWaitHub 的 WaitAsync 与 ForceWakeWithDetails 均拒绝 UserPaused 工单
    [Fact]
    public async Task CollaborationWaitHub_WaitAsyncAndForceWake_RejectUserPaused()
    {
        TaskItem task = CreateRunningTask("休眠挂起工单");
        _boardService.MarkTaskUserPaused(task.Id, "人工休眠挂起");

        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            _collabWaitHub.WaitAsync(task.Id, CancellationToken.None));

        Assert.Throws<InvalidOperationException>(() =>
            _collabWaitHub.ForceWakeWithDetails(task.Id, "尝试绕过休眠挂起"));
        Assert.False(_collabWaitHub.HasActiveWaiter(task.Id));
    }

    // 行为: CollaborationWaitHub 取消令牌触发时同步认领摘除 waiter，HasActiveWaiter 立即为 false
    [Fact]
    public async Task CollaborationWaitHub_Cancel_ImmediatelyClearsHasActiveWaiter()
    {
        TaskItem parent = CreateRunningTask("母单");
        TaskItem child = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "子单",
            ParentTaskId = parent.Id,
            PublishImmediately = false
        });
        _boardService.BeginWaitingForTasks(parent.Id, [child.Id], Enum_WaitMode.All, timeoutSeconds: 120, reason: "等待子单");

        using CancellationTokenSource cts = new();
        Task<CollaborationWakeSignal> waitTask = _collabWaitHub.WaitAsync(parent.Id, cts.Token);
        Assert.True(_collabWaitHub.HasActiveWaiter(parent.Id));

        cts.Cancel();
        Assert.False(_collabWaitHub.HasActiveWaiter(parent.Id));

        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => waitTask.WaitAsync(TimeSpan.FromSeconds(15)));
        Assert.False(_collabWaitHub.HasActiveWaiter(parent.Id));
    }

    // 行为: CollaborationWaitHub 在 ForceWake 与消息触发并发争抢下严格单一认领，绝不丢失或重复消费未读消息
    [Fact]
    public async Task CollaborationWaitHub_ForceWakeVsMessageRace_SingleClaimPreservesUnreadMessages()
    {
        TaskItem parent = CreateRunningTask("母单并发测试");
        TaskItem child = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "子单并发测试",
            ParentTaskId = parent.Id,
            PublishImmediately = false
        });

        for (int round = 0; round < 25; round++)
        {
            _boardService.BeginWaitingForTasks(parent.Id, [child.Id], Enum_WaitMode.All, timeoutSeconds: 120, reason: $"round-{round}");
            Task<CollaborationWakeSignal> waitTask = _collabWaitHub.WaitAsync(parent.Id, CancellationToken.None);
            Assert.True(_collabWaitHub.HasActiveWaiter(parent.Id));

            string marker = $"round-msg-{round}-{Guid.NewGuid():N}";
            using ManualResetEventSlim startGate = new(false);

            Task sendTask = Task.Run(() =>
            {
                startGate.Wait();
                _messageService.SendMessage(parent.Id, new SendTaskMessageRequest
                {
                    FromTaskId = child.Id,
                    Kind = Enum_MessageKind.Question,
                    Content = marker
                });
            });

            Task<CollaborationWaitHub.ForceWakeResult> forceTask = Task.Run(() =>
            {
                startGate.Wait();
                return _collabWaitHub.ForceWakeWithDetails(parent.Id, $"force-{round}");
            });

            startGate.Set();
            await Task.WhenAll(sendTask, forceTask).WaitAsync(TimeSpan.FromSeconds(15));
            CollaborationWakeSignal signal = await waitTask.WaitAsync(TimeSpan.FromSeconds(15));
            CollaborationWaitHub.ForceWakeResult forceResult = await forceTask;

            Assert.True(
                signal.Outcome is "FORCE_WOKEN" or "MESSAGE_RECEIVED",
                $"round={round} 出现非预期 Outcome={signal.Outcome}");
            Assert.Equal(signal.Outcome == "FORCE_WOKEN", forceResult.WokeActiveWaiter);

            // 若 ForceWake 先于 SendMessage 消费信箱，则该消息必仍保留在未读信箱中，绝不会静默丢失。
            bool deliveredInSignal = signal.UnreadMessages.Any(m => string.Equals(m.Content, marker, StringComparison.Ordinal));
            IReadOnlyList<TaskMessage> remainingUnread = _messageService.ConsumeUnreadMessages(parent.Id, markAcked: false);
            bool retainedInInbox = remainingUnread.Any(m => string.Equals(m.Content, marker, StringComparison.Ordinal));

            Assert.True(deliveredInSignal ^ retainedInInbox, $"round={round} 消息既不能丢失也不能重复消费（signal={deliveredInSignal}, inbox={retainedInInbox}）");
            Assert.False(_collabWaitHub.HasActiveWaiter(parent.Id));
        }
    }

    // 行为: CollaborationWaitHub 认领 waiter 后若 ForceWakeWithDetails 或 monitorTask 内部抛异常，必须向 WaitAsync 传播异常而不永久挂死
    [Fact]
    public async Task CollaborationWaitHub_PostClaimException_PropagatesToWaiterWithoutHanging()
    {
        FaultInjectingMessageRepository faultingMessageRepo = new(_messageRepo);
        TaskMessageService faultingMessageService = new(_taskRepo, faultingMessageRepo, _notifier);
        CollaborationWaitHub hub = new(_boardService, faultingMessageService, _notifier);

        TaskItem parent = CreateRunningTask("异常防挂死母单");
        TaskItem child = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "异常防挂死子单",
            ParentTaskId = parent.Id,
            PublishImmediately = false
        });

        // 1) ForceWakeWithDetails 认领后在 ConsumeUnreadMessages 阶段抛异常 -> WaitAsync 不得挂死，必须收到同异常
        _boardService.BeginWaitingForTasks(parent.Id, [child.Id], Enum_WaitMode.All, timeoutSeconds: 120, reason: "force-fault");
        Task<CollaborationWakeSignal> forceWaitTask = hub.WaitAsync(parent.Id, CancellationToken.None);
        Assert.True(hub.HasActiveWaiter(parent.Id));

        faultingMessageRepo.ThrowOnMarkRead = true;
        _messageService.SendMessage(parent.Id, new SendTaskMessageRequest
        {
            SenderRole = Enum_MessageSenderRole.System,
            Kind = Enum_MessageKind.Notice,
            Content = "触发 MarkRead 写入路径的例行系统通知"
        });

        InvalidOperationException forceEx = Assert.Throws<InvalidOperationException>(() =>
            hub.ForceWakeWithDetails(parent.Id, "触发认领后异常"));
        Assert.Contains("injected-mark-read-failure", forceEx.Message, StringComparison.Ordinal);

        InvalidOperationException waiterEx1 = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            forceWaitTask.WaitAsync(TimeSpan.FromSeconds(15)));
        Assert.Contains("injected-mark-read-failure", waiterEx1.Message, StringComparison.Ordinal);
        Assert.False(hub.HasActiveWaiter(parent.Id));

        faultingMessageRepo.ThrowOnMarkRead = false;
        _messageService.MarkAllMessagesRead(parent.Id);

        // 2) monitorTask 认领后在 CommitAndBuildSignal 阶段抛异常 -> WaitAsync 同样必须收到异常而不挂死
        _boardService.BeginWaitingForTasks(parent.Id, [child.Id], Enum_WaitMode.All, timeoutSeconds: 120, reason: "monitor-fault");
        Task<CollaborationWakeSignal> monitorWaitTask = hub.WaitAsync(parent.Id, CancellationToken.None);
        Assert.True(hub.HasActiveWaiter(parent.Id));

        faultingMessageRepo.ThrowOnMarkRead = true;
        _messageService.SendMessage(parent.Id, new SendTaskMessageRequest
        {
            FromTaskId = child.Id,
            Kind = Enum_MessageKind.Question,
            Content = "触发 monitorTask 唤醒并抛异常"
        });

        InvalidOperationException waiterEx2 = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            monitorWaitTask.WaitAsync(TimeSpan.FromSeconds(15)));
        Assert.Contains("injected-mark-read-failure", waiterEx2.Message, StringComparison.Ordinal);
        Assert.False(hub.HasActiveWaiter(parent.Id));
    }

    // 行为: MergeWaitHub.BeginRetryPreparation 在 Running 准备期阻止误判 STATE_CHANGED，正常投递 MERGE_RETRY
    [Fact]
    public async Task MergeWaitHub_BeginRetryPreparation_PreventsPrematureStateChanged_AndDeliversMergeRetry()
    {
        TaskItem task = CreateRunningTask("合并准备屏障工单");
        _boardService.BindExecutionContext(task.Id, "sess-orig-1", "原会话", $"task/t-{task.Id}", _tempDir.RootPath);
        _boardService.MarkSubmittedForMerge(task.Id, "提交合并");

        using (_mergeWaitHub.BeginRetryPreparation(task.Id))
        {
            _boardService.MarkMergeRetryNeededWithOutcome(task.Id, "变基冲突", outputLog: null, Enum_MergeFailureKind.RebaseConflict, baseHeadHash: null);
            Assert.Equal(Enum_TaskStatus.Running, _boardService.GetTaskDetail(task.Id)!.Task.Status);

            Task<MergeOutcomeSignal> waitTask = _mergeWaitHub.WaitForMergeOutcomeAsync(task.Id, CancellationToken.None);
            Assert.False(waitTask.IsCompleted);
            Assert.True(_mergeWaitHub.HasActiveWaiter(task.Id));

            Enum_MergeRetryDeliveryStatus delivery = _mergeWaitHub.DeliverOrQueueMergeRetry(
                task.Id,
                "main",
                "变基冲突",
                "请解决冲突后重新提交",
                "sess-orig-1",
                retryCount: 1,
                queueIfNoWaiter: true);

            Assert.Equal(Enum_MergeRetryDeliveryStatus.DeliveredImmediately, delivery);
            MergeOutcomeSignal signal = await waitTask.WaitAsync(TimeSpan.FromSeconds(15));
            Assert.Equal("MERGE_RETRY", signal.Outcome);
            Assert.Equal("请解决冲突后重新提交", signal.RetryPrompt);
        }
    }

    // 行为: MergeWaitHub.BeginRetryPreparation 引用计数归零且无 pending retry 时，锁外补发终态/状态变化信号且不掩盖原异常
    [Fact]
    public async Task MergeWaitHub_BeginRetryPreparation_DisposeFallback_SettlesWaiterAndNeverMasksException()
    {
        // 1) 中途直接进入 Failed 未调 DeliverOrQueueMergeRetry -> Dispose 归零后唤醒 MERGE_FAILED
        TaskItem failedTask = CreateRunningTask("准备期转失败工单");
        _boardService.MarkSubmittedForMerge(failedTask.Id, "提交合并");

        Task<MergeOutcomeSignal> failedWaitTask;
        using (_mergeWaitHub.BeginRetryPreparation(failedTask.Id))
        {
            _boardService.MarkMergeRetryNeededWithOutcome(failedTask.Id, "首次重试", outputLog: null, Enum_MergeFailureKind.VerifyFailed, baseHeadHash: null);
            failedWaitTask = _mergeWaitHub.WaitForMergeOutcomeAsync(failedTask.Id, CancellationToken.None);
            Assert.True(_mergeWaitHub.HasActiveWaiter(failedTask.Id));

            _boardService.MarkBlockedOrFailed(failedTask.Id, "超过最大重试次数", isBlockedReport: false);
        }

        MergeOutcomeSignal failedSignal = await failedWaitTask.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.Equal("MERGE_FAILED", failedSignal.Outcome);
        Assert.False(_mergeWaitHub.HasActiveWaiter(failedTask.Id));

        // 2) 嵌套 BeginRetryPreparation 且内层抛异常 -> 原异常不被掩盖，外层引用计数归零后补发 STATE_CHANGED
        TaskItem exTask = CreateRunningTask("准备期抛异常工单");
        _boardService.MarkSubmittedForMerge(exTask.Id, "提交合并");

        Task<MergeOutcomeSignal>? exWaitTask = null;
        InvalidOperationException caught = Assert.Throws<InvalidOperationException>((Action)(() =>
        {
            using IDisposable outer = _mergeWaitHub.BeginRetryPreparation(exTask.Id);
            using (IDisposable inner = _mergeWaitHub.BeginRetryPreparation(exTask.Id))
            {
                _boardService.MarkMergeRetryNeededWithOutcome(exTask.Id, "中途异常", outputLog: null, Enum_MergeFailureKind.VerifyFailed, baseHeadHash: null);
                exWaitTask = _mergeWaitHub.WaitForMergeOutcomeAsync(exTask.Id, CancellationToken.None);
                Assert.True(_mergeWaitHub.HasActiveWaiter(exTask.Id));
            }

            // 内层释放后引用计数仍为 1，waiter 仍保持活跃等待
            Assert.True(_mergeWaitHub.HasActiveWaiter(exTask.Id));
            throw new InvalidOperationException("original-retry-prep-failure");
        }));

        Assert.Equal("original-retry-prep-failure", caught.Message);
        Assert.NotNull(exWaitTask);
        MergeOutcomeSignal stateSignal = await exWaitTask!.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.Equal("STATE_CHANGED", stateSignal.Outcome);
        Assert.False(_mergeWaitHub.HasActiveWaiter(exTask.Id));
    }

    // 行为: MergeWaitHub.DeliverOrQueueMergeRetry 与 Cancel 并发争抢时绝不丢失 MERGE_RETRY
    [Fact]
    public async Task MergeWaitHub_DeliverOrQueueVsCancelRace_ZeroLostMergeRetry()
    {
        TaskItem task = CreateRunningTask("并发取消与重试工单");
        _boardService.BindExecutionContext(task.Id, "sess-race", "原会话", $"task/t-{task.Id}", _tempDir.RootPath);

        for (int round = 0; round < 35; round++)
        {
            _boardService.MarkSubmittedForMerge(task.Id, $"submit-{round}");
            using CancellationTokenSource cts = new();
            Task<MergeOutcomeSignal> waitTask = _mergeWaitHub.WaitForMergeOutcomeAsync(task.Id, cts.Token);
            Assert.True(_mergeWaitHub.HasActiveWaiter(task.Id));

            MergeRetryOutcome retryOutcome = _boardService.MarkMergeRetryNeededWithOutcome(
                task.Id,
                $"conflict-{round}",
                outputLog: null,
                Enum_MergeFailureKind.RebaseConflict,
                baseHeadHash: $"head-{round}");

            using ManualResetEventSlim startGate = new(false);
            Task cancelTask = Task.Run(() =>
            {
                startGate.Wait();
                cts.Cancel();
            });

            Task<Enum_MergeRetryDeliveryStatus> deliverTask = Task.Run(() =>
            {
                startGate.Wait();
                return _mergeWaitHub.DeliverOrQueueMergeRetry(
                    task.Id,
                    "main",
                    $"conflict-{round}",
                    $"fix-prompt-{round}",
                    "sess-race",
                    retryOutcome.Task.RetryCount,
                    queueIfNoWaiter: true,
                    upstreamConflictRetryCount: retryOutcome.Task.UpstreamConflictRetryCount,
                    countedAsFailure: retryOutcome.CountedAsFailure);
            });

            startGate.Set();
            await Task.WhenAll(cancelTask, deliverTask).WaitAsync(TimeSpan.FromSeconds(15));
            Enum_MergeRetryDeliveryStatus deliveryStatus = await deliverTask;

            if (deliveryStatus == Enum_MergeRetryDeliveryStatus.DeliveredImmediately)
            {
                MergeOutcomeSignal signal = await waitTask.WaitAsync(TimeSpan.FromSeconds(15));
                Assert.Equal("MERGE_RETRY", signal.Outcome);
                Assert.Equal($"fix-prompt-{round}", signal.RetryPrompt);
                Assert.False(_mergeWaitHub.HasPendingRetry(task.Id));
            }
            else
            {
                Assert.Equal(Enum_MergeRetryDeliveryStatus.QueuedForOriginalSession, deliveryStatus);
                await Assert.ThrowsAnyAsync<OperationCanceledException>(() => waitTask.WaitAsync(TimeSpan.FromSeconds(15)));
                Assert.True(_mergeWaitHub.HasPendingRetry(task.Id));

                // 重连必须立刻接取到缓存的 MERGE_RETRY，零丢失
                MergeOutcomeSignal queuedSignal = await _mergeWaitHub
                    .WaitForMergeOutcomeAsync(task.Id, CancellationToken.None)
                    .WaitAsync(TimeSpan.FromSeconds(15));
                Assert.Equal("MERGE_RETRY", queuedSignal.Outcome);
                Assert.Equal($"fix-prompt-{round}", queuedSignal.RetryPrompt);
                Assert.False(_mergeWaitHub.HasPendingRetry(task.Id));
            }
        }
    }

    // 行为: MergeWaitHub.ClearPendingRetry(taskId, expectedRetryToken) 仅清理匹配令牌，防止旧快照误删新重试
    [Fact]
    public void MergeWaitHub_ClearPendingRetryWithToken_RejectsStaleToken()
    {
        TaskItem task = CreateRunningTask("令牌校验工单");
        _boardService.BindExecutionContext(task.Id, "sess-token", "原会话", $"task/t-{task.Id}", _tempDir.RootPath);

        _mergeWaitHub.DeliverOrQueueMergeRetry(task.Id, "main", "err-1", "prompt-1", "sess-token", retryCount: 1, queueIfNoWaiter: true);
        PendingMergeRetrySnapshot first = Assert.Single(_mergeWaitHub.GetPendingRetrySnapshots());

        _mergeWaitHub.DeliverOrQueueMergeRetry(task.Id, "main", "err-2", "prompt-2", "sess-token", retryCount: 2, queueIfNoWaiter: true);
        PendingMergeRetrySnapshot second = Assert.Single(_mergeWaitHub.GetPendingRetrySnapshots());
        Assert.NotEqual(first.RetryToken, second.RetryToken);

        Assert.False(_mergeWaitHub.ClearPendingRetry(task.Id, first.RetryToken));
        Assert.True(_mergeWaitHub.HasPendingRetry(task.Id));

        Assert.True(_mergeWaitHub.ClearPendingRetry(task.Id, second.RetryToken));
        Assert.False(_mergeWaitHub.HasPendingRetry(task.Id));
    }

    // 行为: SessionWakeHub 注册后二次复核避免无限挂起，且在并发 TryDeliverDispatch 抢先认领时保留真实派发信号
    [Fact]
    public async Task SessionWakeHub_DoubleCheckProbe_AvoidsHangAndPreservesConcurrentDispatch()
    {
        // 1) 注册后二次复核命中即时状态 -> 立即返回并清理 waiter
        SessionWakeSignal immediateSignal = await _sessionWakeHub.WaitForDispatchAsync(
            taskId: 101,
            CancellationToken.None,
            probeImmediateState: () =>
            {
                Assert.True(_sessionWakeHub.HasActiveWaiter(101));
                return new SessionWakeSignal
                {
                    Outcome = "CANCELLED",
                    TaskId = 101,
                    Reason = "工单已完成"
                };
            }).WaitAsync(TimeSpan.FromSeconds(15));
        Assert.Equal("CANCELLED", immediateSignal.Outcome);
        Assert.False(_sessionWakeHub.HasActiveWaiter(101));

        // 2) 复核回调执行期间 TryDeliverDispatch 并发抢先认领 -> 优先返回真实 DISPATCHED 信号
        SessionWakeSignal concurrentDispatched = await _sessionWakeHub.WaitForDispatchAsync(
            taskId: 102,
            CancellationToken.None,
            probeImmediateState: () =>
            {
                bool delivered = _sessionWakeHub.TryDeliverDispatch(102, new SessionWakeSignal
                {
                    Outcome = "DISPATCHED",
                    TaskId = 102,
                    Title = "并发派发命中",
                    Prompt = "real-dispatch-prompt"
                });
                Assert.True(delivered);
                return new SessionWakeSignal
                {
                    Outcome = "REPLACED",
                    TaskId = 102,
                    Reason = "过期复核信号不应覆盖已投递派发"
                };
            }).WaitAsync(TimeSpan.FromSeconds(15));
        Assert.Equal("DISPATCHED", concurrentDispatched.Outcome);
        Assert.Equal("real-dispatch-prompt", concurrentDispatched.Prompt);
        Assert.False(_sessionWakeHub.HasActiveWaiter(102));

        // 3) 取消时同步摘除 waiter
        using CancellationTokenSource cts = new();
        Task<SessionWakeSignal> waiting = _sessionWakeHub.WaitForDispatchAsync(103, cts.Token);
        Assert.True(_sessionWakeHub.HasActiveWaiter(103));
        cts.Cancel();
        Assert.False(_sessionWakeHub.HasActiveWaiter(103));
        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => waiting.WaitAsync(TimeSpan.FromSeconds(15)));
    }

    // 行为: BoardApiEndpoints.TryBuildImmediateDispatchWaitSignal 覆盖缺失/Cancelled/Done/Failed/切换新会话 Running
    [Fact]
    public void BoardApiEndpoints_TryBuildImmediateDispatchWaitSignal_CoversAllNonWaitingStates()
    {
        SessionWakeSignal? missing = BoardApiEndpoints.TryBuildImmediateDispatchWaitSignal(null, 999);
        Assert.NotNull(missing);
        Assert.Equal("CANCELLED", missing.Outcome);

        TaskItem cancelled = _boardService.CreateTask(new CreateTaskRequest { Title = "已取消", PublishImmediately = false });
        _boardService.CancelTask(cancelled.Id, Enum_CancelCascadePolicy.DetachDependents, "作废");
        SessionWakeSignal? cancelledSig = BoardApiEndpoints.TryBuildImmediateDispatchWaitSignal(_boardService.GetTaskDetail(cancelled.Id), cancelled.Id);
        Assert.Equal("CANCELLED", cancelledSig?.Outcome);

        TaskItem done = CreateRunningTask("已完成");
        _boardService.MarkCompletedManually(done.Id, "hash-done", "完成", autoDetected: false);
        SessionWakeSignal? doneSig = BoardApiEndpoints.TryBuildImmediateDispatchWaitSignal(_boardService.GetTaskDetail(done.Id), done.Id);
        Assert.Equal("CANCELLED", doneSig?.Outcome);

        TaskItem failed = CreateRunningTask("已失败");
        _boardService.MarkBlockedOrFailed(failed.Id, "出错", isBlockedReport: false);
        SessionWakeSignal? failedSig = BoardApiEndpoints.TryBuildImmediateDispatchWaitSignal(_boardService.GetTaskDetail(failed.Id), failed.Id);
        Assert.Equal("CANCELLED", failedSig?.Outcome);

        // CreateNewSession + Running -> 停止等待
        TaskItem runningNewSession = CreateRunningTask("已切换新会话运行中");
        SessionWakeSignal? newSessionSig = BoardApiEndpoints.TryBuildImmediateDispatchWaitSignal(
            _boardService.GetTaskDetail(runningNewSession.Id),
            runningNewSession.Id);
        Assert.Equal("REPLACED", newSessionSig?.Outcome);

        // WakeBoundSession + Queued / Running -> 必须继续等待 TryDeliverDispatch
        TaskItem boundWaiting = _boardService.CreateTask(new CreateTaskRequest { Title = "绑定原会话等待", PublishImmediately = true });
        _boardService.BindWaitingSession(boundWaiting.Id, "sess-bound", "原会话", "antigravity", out _, out _);
        Assert.Null(BoardApiEndpoints.TryBuildImmediateDispatchWaitSignal(_boardService.GetTaskDetail(boundWaiting.Id), boundWaiting.Id));

        TaskItem? claimedBound = _boardService.TryClaimNextQueuedTask();
        Assert.Equal(boundWaiting.Id, claimedBound?.Id);
        Assert.Null(BoardApiEndpoints.TryBuildImmediateDispatchWaitSignal(_boardService.GetTaskDetail(boundWaiting.Id), boundWaiting.Id));
    }

    // 行为: WorkflowWaitHub 指定 runId 时不按 taskMatches 误唤醒其他执行记录，且伪唤醒原位替换 TCS 不导致 HasActiveWaiter 抖动
    [Fact]
    public async Task WorkflowWaitHub_RunIdScopingAndSpuriousWakeupInPlaceTcsReplacement()
    {
        WorkflowWaitHub hub = new(_notifier);
        int probesRun1 = 0;
        int probesRun2 = 0;
        bool resolveRun1 = false;
        bool resolveRun2 = false;
        bool observedInactiveDuringRun1Probe = false;
        TaskCompletionSource<bool> spuriousReplacedBarrier = new(TaskCreationOptions.RunContinuationsAsynchronously);

        Task<WorkflowStepWaitSignal> wait1 = hub.WaitAsync(
            "wfr-1",
            "exec-1",
            taskId: 42,
            probeCompletedState: () =>
            {
                int count = Interlocked.Increment(ref probesRun1);
                if (count > 1 && !hub.HasActiveWaiter("wfr-1", "exec-1"))
                {
                    observedInactiveDuringRun1Probe = true;
                }

                // 第 1 次为注册前快路径，第 2 次为注册后双检，第 3 次为伪唤醒复核，第 4 次为原位替换 nextTcs 后的双检。
                if (count >= 4)
                {
                    spuriousReplacedBarrier.TrySetResult(true);
                }

                return Volatile.Read(ref resolveRun1)
                    ? new WorkflowStepWaitSignal { Outcome = "COMPLETED", RunId = "wfr-1", ExecutionId = "exec-1", TaskId = 42, RunStatus = WorkflowRunStatus.Completed, IsTerminal = true }
                    : null;
            },
            CancellationToken.None);

        Task<WorkflowStepWaitSignal> wait2 = hub.WaitAsync(
            "wfr-2",
            "exec-2",
            taskId: 42,
            probeCompletedState: () =>
            {
                Interlocked.Increment(ref probesRun2);
                return Volatile.Read(ref resolveRun2)
                    ? new WorkflowStepWaitSignal { Outcome = "COMPLETED", RunId = "wfr-2", ExecutionId = "exec-2", TaskId = 42, RunStatus = WorkflowRunStatus.Completed, IsTerminal = true }
                    : null;
            },
            CancellationToken.None);

        Assert.True(hub.HasActiveWaiter("wfr-1", "exec-1"));
        Assert.True(hub.HasActiveWaiter("wfr-2", "exec-2"));
        int run2ProbesBefore = Volatile.Read(ref probesRun2);

        // 对 wfr-1/exec-1 触发伪唤醒（同时传入 taskId=42），等待其完成原位 TCS 替换；不得误唤醒 wfr-2/exec-2。
        hub.NotifyExecutionChanged("wfr-1", "exec-1", taskId: 42);
        await spuriousReplacedBarrier.Task.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.True(hub.HasActiveWaiter("wfr-1", "exec-1"));
        Assert.False(wait1.IsCompleted);
        Assert.False(wait2.IsCompleted);
        Assert.Equal(run2ProbesBefore, Volatile.Read(ref probesRun2));

        // 触发真实完成信号唤醒原位替换后的 nextTcs
        Volatile.Write(ref resolveRun1, true);
        hub.NotifyExecutionChanged("wfr-1", "exec-1", taskId: 42);

        WorkflowStepWaitSignal sig1 = await wait1.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.Equal("COMPLETED", sig1.Outcome);
        Assert.False(observedInactiveDuringRun1Probe);
        Assert.False(wait2.IsCompleted);
        Assert.Equal(run2ProbesBefore, Volatile.Read(ref probesRun2));

        // 仅当 runId 为空时按 taskMatches 广播唤醒 wfr-2
        Volatile.Write(ref resolveRun2, true);
        hub.NotifyExecutionChanged(string.Empty, executionId: null, taskId: 42);
        WorkflowStepWaitSignal sig2 = await wait2.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.Equal("COMPLETED", sig2.Outcome);
        Assert.False(hub.HasActiveWaiterForTask(42));
    }

    // 行为: DelegatedWorkflowWaitHub 伪唤醒时原位替换 TCS，HasActiveWaiter 与 ActiveWaiterCount 全程不抖动
    [Fact]
    public async Task DelegatedWorkflowWaitHub_SpuriousWakeup_KeepsActiveWaiterCountStable()
    {
        DelegatedWorkflowWaitHub hub = new(_notifier);
        int probeCount = 0;
        bool ready = false;
        bool observedFlicker = false;
        TaskCompletionSource<bool> firstSpuriousDone = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> secondSpuriousDone = new(TaskCreationOptions.RunContinuationsAsynchronously);

        Task<DelegatedRunWaitSignal> waitTask = hub.WaitForTerminalAsync(
            "wfd-stable-1",
            probeTerminalState: () =>
            {
                int current = Interlocked.Increment(ref probeCount);
                if (current > 1 && (!hub.HasActiveWaiter("wfd-stable-1") || hub.ActiveWaiterCount != 1))
                {
                    observedFlicker = true;
                }

                if (current >= 4)
                {
                    firstSpuriousDone.TrySetResult(true);
                }

                if (current >= 6)
                {
                    secondSpuriousDone.TrySetResult(true);
                }

                return Volatile.Read(ref ready)
                    ? new DelegatedRunWaitSignal { Outcome = "COMPLETED", RunId = "wfd-stable-1", RunStatus = WorkflowRunStatus.Completed, IsTerminal = true }
                    : null;
            },
            CancellationToken.None);

        Assert.True(hub.HasActiveWaiter("wfd-stable-1"));
        Assert.Equal(1, hub.ActiveWaiterCount);

        // 连续两次确定的伪唤醒 + 原位替换 TCS
        hub.NotifyRunChanged("wfd-stable-1");
        await firstSpuriousDone.Task.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.True(hub.HasActiveWaiter("wfd-stable-1"));
        Assert.Equal(1, hub.ActiveWaiterCount);

        hub.NotifyRunChanged("wfd-stable-1");
        await secondSpuriousDone.Task.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.True(hub.HasActiveWaiter("wfd-stable-1"));
        Assert.Equal(1, hub.ActiveWaiterCount);

        Volatile.Write(ref ready, true);
        hub.NotifyRunChanged("wfd-stable-1");

        DelegatedRunWaitSignal signal = await waitTask.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.Equal("COMPLETED", signal.Outcome);
        Assert.False(observedFlicker);
        Assert.False(hub.HasActiveWaiter("wfd-stable-1"));
        Assert.Equal(0, hub.ActiveWaiterCount);
    }

    // 行为: TaskMessageService.ConsumeUnreadMessages 在高并发消费与发送下事务原子执行，每条消息至多被消费一次
    [Fact]
    public async Task TaskMessageService_ConsumeUnreadMessages_ConcurrentCallers_ZeroDuplicateDelivery()
    {
        TaskItem task = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "并发消费信箱测试",
            PublishImmediately = false
        });

        const int totalMessages = 40;
        ConcurrentBag<long> sentIds = [];
        ConcurrentBag<long> consumedIds = [];
        int producersDone = 0;

        Task producer = Task.Run(() =>
        {
            for (int i = 0; i < totalMessages; i++)
            {
                TaskMessage msg = _messageService.SendMessage(task.Id, new SendTaskMessageRequest
                {
                    SenderRole = Enum_MessageSenderRole.User,
                    Kind = Enum_MessageKind.Instruction,
                    Content = $"concurrent-msg-{i}"
                });
                sentIds.Add(msg.Id);
            }

            Volatile.Write(ref producersDone, 1);
        });

        Task[] consumers = Enumerable.Range(0, 6)
            .Select(_ => Task.Run(() =>
            {
                while (Volatile.Read(ref producersDone) == 0)
                {
                    foreach (TaskMessage m in _messageService.ConsumeUnreadMessages(task.Id, markAcked: false))
                    {
                        consumedIds.Add(m.Id);
                    }
                }

                // 排空最后一波
                foreach (TaskMessage m in _messageService.ConsumeUnreadMessages(task.Id, markAcked: false))
                {
                    consumedIds.Add(m.Id);
                }
            }))
            .ToArray();

        await Task.WhenAll(consumers.Prepend(producer)).WaitAsync(TimeSpan.FromSeconds(15));

        foreach (TaskMessage m in _messageService.ConsumeUnreadMessages(task.Id, markAcked: false))
        {
            consumedIds.Add(m.Id);
        }

        List<long> consumedList = consumedIds.ToList();
        Assert.Equal(totalMessages, sentIds.Count);
        Assert.Equal(totalMessages, consumedList.Count);
        Assert.Equal(sentIds.OrderBy(id => id), consumedList.OrderBy(id => id));
        Assert.Empty(_messageService.GetMessages(task.Id, unreadOnly: true));
    }

    // 行为: 独立构造 SqliteTaskMessageRepository（未共享 ISqliteTransactionScope）时 ConsumeUnreadMessages 单连接事务原子执行且零自死锁
    [Fact]
    public async Task TaskMessageService_StandaloneMessageRepository_ConsumeUnreadMessages_AtomicAndDeadlockFree()
    {
        TaskItem task = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "独立消息仓储原子消费测试",
            PublishImmediately = false
        });

        SqliteTaskMessageRepository standaloneRepo = new(_dbPath);
        TaskMessageService standaloneService = new(_taskRepo, standaloneRepo, _notifier);

        const int totalMessages = 20;
        ConcurrentBag<long> sentIds = [];
        ConcurrentBag<long> consumedIds = [];

        for (int i = 0; i < totalMessages; i++)
        {
            TaskMessage msg = standaloneService.SendMessage(task.Id, new SendTaskMessageRequest
            {
                SenderRole = Enum_MessageSenderRole.User,
                Kind = Enum_MessageKind.Instruction,
                Content = $"standalone-msg-{i}"
            });
            sentIds.Add(msg.Id);
        }

        Task[] consumers = Enumerable.Range(0, 6)
            .Select(_ => Task.Run(() =>
            {
                foreach (TaskMessage m in standaloneService.ConsumeUnreadMessages(task.Id, markAcked: false))
                {
                    consumedIds.Add(m.Id);
                }
            }))
            .ToArray();

        await Task.WhenAll(consumers).WaitAsync(TimeSpan.FromSeconds(15));

        List<long> consumedList = consumedIds.ToList();
        Assert.Equal(totalMessages, consumedList.Count);
        Assert.Equal(sentIds.OrderBy(id => id), consumedList.OrderBy(id => id));
        Assert.Empty(standaloneService.GetMessages(task.Id, unreadOnly: true));
    }

    private TaskItem CreateRunningTask(string title)
    {
        TaskItem created = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = title,
            PublishImmediately = true
        });
        TaskItem? claimed = _boardService.TryClaimNextQueuedTask();
        Assert.NotNull(claimed);
        Assert.Equal(created.Id, claimed.Id);
        return claimed;
    }

    private sealed class FaultInjectingMessageRepository(ITaskMessageRepository inner) : ITaskMessageRepository
    {
        public bool ThrowOnMarkRead { get; set; }

        public long InsertMessage(TaskMessage message) => inner.InsertMessage(message);

        public IReadOnlyList<TaskMessage> GetMessages(long taskId, bool unreadOnly = false, int limit = 200)
            => inner.GetMessages(taskId, unreadOnly, limit);

        public IReadOnlyDictionary<long, int> GetUnreadCountsByTask() => inner.GetUnreadCountsByTask();

        public int MarkMessagesRead(long taskId, IReadOnlyList<long>? messageIds, DateTimeOffset atUtc)
        {
            if (ThrowOnMarkRead)
            {
                throw new InvalidOperationException("injected-mark-read-failure");
            }

            return inner.MarkMessagesRead(taskId, messageIds, atUtc);
        }

        public int MarkMessagesAcked(long taskId, IReadOnlyList<long>? messageIds, DateTimeOffset atUtc)
            => inner.MarkMessagesAcked(taskId, messageIds, atUtc);

        public IReadOnlyList<TaskMessage> GetUnreadByKind(long taskId, Enum_MessageKind kind)
            => inner.GetUnreadByKind(taskId, kind);
    }
}
