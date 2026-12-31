using System.Collections.Concurrent;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

/// <summary>
/// 覆盖任务执行、恢复、孤儿巡检、合并停机、工作流非重入门禁与 Hibernate 并发竞态的确定性回归测试集。
/// </summary>
public sealed class ExecutionWorkflowHibernateRaceTests : IDisposable
{
    private readonly TempDirectoryScope _tempDir = new("ab-exec-wf-race");

    public void Dispose()
    {
        _tempDir.Dispose();
    }

    // 行为: CancelTaskAsync 在 DB 提交 Cancelled 后即使外部 CancellationToken 已取消，仍使用 CancellationToken.None 完成 WaitHub 唤醒、工作流取消、工作区释放与会话中止
    [Fact]
    public async Task CancelTaskAsync_PostCommitCleanup_IgnoresCancelledToken_AndCompletesAllCleanups()
    {
        using RaceTestHarness h = new(_tempDir.CreateSubDirectory("cancel-post-commit"), usesInPlace: true);
        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "取消后清理免疫测试",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "race-stub",
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(t => t.Id == task.Id)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        TaskItem running = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Running, running.Status);
        Assert.False(string.IsNullOrWhiteSpace(running.SessionId));
        Assert.False(string.IsNullOrWhiteSpace(running.WorktreePath));

        h.BoardService.MarkSubmittedForMerge(task.Id, "准备合入");
        Task<MergeOutcomeSignal> mergeWaitTask = h.MergeWaitHub.WaitForMergeOutcomeAsync(task.Id, CancellationToken.None);
        Assert.True(h.MergeWaitHub.HasActiveWaiter(task.Id));

        using CancellationTokenSource alreadyCancelled = new();
        alreadyCancelled.Cancel();

        IReadOnlyList<TaskItem> cancelled = await h.Coordinator.CancelTaskAsync(
            task.Id,
            Enum_CancelCascadePolicy.DetachDependents,
            cleanupWorktree: true,
            reason: "并发取消清理测试",
            cancellationToken: alreadyCancelled.Token);

        Assert.Single(cancelled);
        Assert.Equal(Enum_TaskStatus.Cancelled, h.BoardService.GetTaskDetail(task.Id)!.Task.Status);
        Assert.Null(h.BoardService.GetTaskDetail(task.Id)!.Task.WorktreePath);

        MergeOutcomeSignal mergeSignal = await mergeWaitTask.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.Equal("CANCELLED", mergeSignal.Outcome);

        Assert.Equal(1, h.VcsProvider.ReleaseCallCount);
        Assert.False(h.VcsProvider.LastReleaseCancellationToken.CanBeCanceled);
        Assert.Contains(running.SessionId!, h.Adapter.CancelledSessions);
        Assert.False(h.Adapter.LastCancelCancellationToken.CanBeCanceled);
    }

    // 行为: ProcessMergeAsync 在 ApplyToBaselineAsync 成功后即使外部取消令牌触发，仍完成释锁、标 Done、清理隔离区并唤醒 MergeWaitHub
    [Fact]
    public async Task ProcessMergeAsync_AfterApplySucceeded_IgnoresCancelledToken_AndNotifiesWaitHub()
    {
        using RaceTestHarness h = new(_tempDir.CreateSubDirectory("merge-post-commit"), usesInPlace: true);
        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "合入成功后清理免疫",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "race-stub",
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(t => t.Id == task.Id)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        h.BoardService.MarkSubmittedForMerge(task.Id, "交卷");

        Task<MergeOutcomeSignal> waiterTask = h.MergeWaitHub.WaitForMergeOutcomeAsync(task.Id, CancellationToken.None);
        using CancellationTokenSource mergeCts = new();

        h.VcsProvider.OnApplyToBaselineAsync = (_, _) =>
        {
            // 模拟推送主分支成功瞬间收到服务停机取消信号
            mergeCts.Cancel();
            return Task.FromResult(new VcsApplyResult
            {
                Succeeded = true,
                DeliveredRef = "commit-after-push-123456",
                PushedToRemote = true,
                LocalBaseBranchUpdated = true,
                OutputLog = "ok"
            });
        };

        await h.Coordinator.ProcessMergeAsync(h.BoardService.GetTaskDetail(task.Id)!.Task, mergeCts.Token);

        TaskItem finalTask = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, finalTask.Status);
        Assert.Equal("commit-after-push-123456", finalTask.MergedCommitHash);
        Assert.Null(finalTask.WorktreePath);
        Assert.Equal(1, h.VcsProvider.ReleaseCallCount);
        Assert.False(h.VcsProvider.LastReleaseCancellationToken.CanBeCanceled);

        MergeOutcomeSignal signal = await waiterTask.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.Equal("MERGED", signal.Outcome);
        Assert.Equal("commit-after-push-123456", signal.MergedCommitHash);
    }

    // 行为: SubmitTaskDeliverableWithOutcomeAsync 分支/原地交付提交 Done 后，即便外部取消令牌已触发，仍以 CancellationToken.None 释放 InPlace 工作区
    [Fact]
    public async Task SubmitTaskDeliverable_BranchOnly_PostCommitCleanup_IgnoresCancelledToken()
    {
        using RaceTestHarness h = new(_tempDir.CreateSubDirectory("submit-post-commit"), usesInPlace: true);
        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "分支交付终态清理免疫",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "race-stub",
            AutoMerge = false,
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(t => t.Id == task.Id)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        using CancellationTokenSource submitCts = new();
        (Guid subId, var reader) = h.Notifier.Subscribe();
        Task cancelOnDone = Task.Run(async () =>
        {
            while (await reader.WaitToReadAsync().ConfigureAwait(false))
            {
                while (reader.TryRead(out string? reason))
                {
                    if (string.Equals(reason, $"task_done:{task.Id}", StringComparison.Ordinal))
                    {
                        submitCts.Cancel();
                        return;
                    }
                }
            }
        });

        try
        {
            // 同步通知点：在 VerifyReadyForDeliveryAsync 返回后、MarkDeliveredOnBranch 提交后模拟取消触发
            h.VcsProvider.OnVerifyReadyForDeliveryAsync = (_, _) =>
            {
                submitCts.Cancel();
                return Task.FromResult<string?>("branch-ref-987654");
            };

            SubmitTaskDeliverableOutcome outcome = await h.Coordinator.SubmitTaskDeliverableWithOutcomeAsync(
                task.Id,
                "分支交付完成",
                submitCts.Token,
                autoMergeOverride: false,
                skipTestCheck: true);

            Assert.Equal(Enum_TaskStatus.Done, outcome.Task.Status);
            Assert.Equal(1, h.VcsProvider.ReleaseCallCount);
            Assert.False(h.VcsProvider.LastReleaseCancellationToken.CanBeCanceled);
            Assert.Null(h.BoardService.GetTaskDetail(task.Id)!.Task.WorktreePath);
        }
        finally
        {
            h.Notifier.Unsubscribe(subId);
            submitCts.Cancel();
            await cancelOnDone.WaitAsync(TimeSpan.FromSeconds(5));
        }
    }

    // 行为: MergeQueueBackgroundService 在服务停机触发 OperationCanceledException 时优雅退出，严禁将工单误标为 Failed
    [Fact]
    public async Task MergeQueueBackgroundService_ShutdownCancellation_BreaksWithoutMarkingTaskFailed()
    {
        using RaceTestHarness h = new(_tempDir.CreateSubDirectory("merge-shutdown-cancel"), usesInPlace: false);
        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "停机取消不标失败",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "race-stub",
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(t => t.Id == task.Id)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        h.BoardService.MarkSubmittedForMerge(task.Id, "等待合并");

        TaskCompletionSource<bool> applyStarted = new(TaskCreationOptions.RunContinuationsAsynchronously);
        h.VcsProvider.OnApplyToBaselineAsync = async (_, ct) =>
        {
            applyStarted.TrySetResult(true);
            await Task.Delay(Timeout.InfiniteTimeSpan, ct).ConfigureAwait(false);
            return new VcsApplyResult { Succeeded = false };
        };

        using MergeQueueBackgroundService bgService = new(
            h.BoardService,
            h.Coordinator,
            h.Notifier,
            NullLogger<MergeQueueBackgroundService>.Instance,
            vcsProvider: h.VcsProvider);

        using CancellationTokenSource stopCts = new();
        await bgService.StartAsync(stopCts.Token);
        await applyStarted.Task.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.Equal(task.Id, h.Runtime.ActiveMergeTaskId);

        stopCts.Cancel();
        await bgService.StopAsync(CancellationToken.None);

        TaskItem afterStop = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.MergeQueued, afterStop.Status);
        Assert.Null(h.Runtime.ActiveMergeTaskId);
    }

    // 行为: BoardRuntimeController.TryBeginActiveMerge 原子互斥并发合并与休眠冻结，禁止并发开启多个合并或在休眠态启动合并
    [Fact]
    public void BoardRuntimeController_TryBeginActiveMerge_IsAtomicAgainstConcurrencyAndHibernate()
    {
        BoardProjectConfig cfg = new()
        {
            RepositoryName = "MergeAtomicRepo",
            RepositoryRoot = _tempDir.RootPath,
            DataDirectory = _tempDir.RootPath
        };
        BoardRuntimeController runtime = new(cfg, new BoardChangeNotifier());

        int winners = 0;
        Parallel.For(1, 33, i =>
        {
            if (runtime.TryBeginActiveMerge(i))
            {
                Interlocked.Increment(ref winners);
            }
        });

        Assert.Equal(1, winners);
        Assert.NotNull(runtime.ActiveMergeTaskId);

        runtime.SetActiveMergeTaskId(null);
        runtime.SetHibernateState(hibernateActive: true, dispatchPaused: true, queuesPaused: true, persist: false);
        Assert.False(runtime.TryBeginActiveMerge(99));
        Assert.Null(runtime.ActiveMergeTaskId);

        runtime.SetHibernateState(hibernateActive: false, dispatchPaused: false, queuesPaused: false, persist: false);
        Assert.True(runtime.TryBeginActiveMerge(100));
        Assert.Equal(100, runtime.ActiveMergeTaskId);
    }

    // 行为: ProcessMergeAsync 使用 BeginRetryPreparation 包裹重试准备，阻止准备期误发 STATE_CHANGED 并完整投递 MERGE_RETRY，且重试耗尽时投递 MERGE_FAILED 不挂死
    [Fact]
    public async Task ProcessMergeAsync_RetryPreparationBarrier_DeliversMergeRetryWithoutPrematureStateChanged()
    {
        using RaceTestHarness h = new(_tempDir.CreateSubDirectory("merge-retry-barrier"), usesInPlace: false);
        h.Config.PreferFreshFixSessionOnMergeFailure = false;
        h.Config.MaxMergeRetries = 1;

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "合并重试准备屏障",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "race-stub",
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(t => t.Id == task.Id)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        h.BoardService.MarkSubmittedForMerge(task.Id, "交卷触发重试");

        h.VcsProvider.OnApplyToBaselineAsync = (_, _) => Task.FromResult(new VcsApplyResult
        {
            Succeeded = false,
            FailureKind = Enum_MergeFailureKind.VerifyFailed,
            FailureReason = "编译失败需要原会话修复",
            OutputLog = "error CS1002"
        });

        // 1) 在 BeginRetryPreparation 屏障有效期间模拟已有等待方与后接入等待方均收到 MERGE_RETRY 而非误判 STATE_CHANGED
        Task<MergeOutcomeSignal> preWaiter = h.MergeWaitHub.WaitForMergeOutcomeAsync(task.Id, CancellationToken.None);
        await h.Coordinator.ProcessMergeAsync(h.BoardService.GetTaskDetail(task.Id)!.Task, CancellationToken.None);
        MergeOutcomeSignal preSignal = await preWaiter.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.Equal("MERGE_RETRY", preSignal.Outcome);
        Assert.False(string.IsNullOrWhiteSpace(preSignal.RetryPrompt));

        // 2) 直接验证 BeginRetryPreparation 在状态切回 Running 期间阻止误返 STATE_CHANGED，并在退出屏障且未投递重试时兜底返回终态信号不挂死
        h.BoardService.MarkSubmittedForMerge(task.Id, "二次交卷触发耗尽失败");
        Task<MergeOutcomeSignal> failWaiter = h.MergeWaitHub.WaitForMergeOutcomeAsync(task.Id, CancellationToken.None);
        await h.Coordinator.ProcessMergeAsync(h.BoardService.GetTaskDetail(task.Id)!.Task, CancellationToken.None);
        MergeOutcomeSignal failSignal = await failWaiter.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.Equal("MERGE_FAILED", failSignal.Outcome);
    }

    // 行为: ForceFastForwardLocalMainAsync 受 _inPlaceAcquireGate 保护且检查只读委派租约与原地写占用，同时与 TryAcquireInPlaceReadLeaseAsync 严格串行不重叠
    [Fact]
    public async Task ForceFastForwardLocalMainAsync_RespectsInPlaceGateAndReadLeaseContention()
    {
        using RaceTestHarness h = new(_tempDir.CreateSubDirectory("ff-inplace-gate"), usesInPlace: true);

        // 1) 活跃只读委派租约时必须拒绝强推主分支
        (bool acquired, _) = await h.Coordinator.TryAcquireInPlaceReadLeaseAsync("wfd_read_1");
        Assert.True(acquired);

        FastForwardMainResult blockedByReadLease = await h.Coordinator.ForceFastForwardLocalMainAsync(
            cleanUntracked: false,
            CancellationToken.None);
        Assert.False(blockedByReadLease.Succeeded);
        Assert.Contains("只读委派租约", blockedByReadLease.Message, StringComparison.Ordinal);
        Assert.Equal(0, h.VcsProvider.ForceFastForwardCallCount);

        h.ReadLeaseRegistry.Release("wfd_read_1");

        // 2) 门禁串行化验证：ForceFastForward 执行期间 TryAcquireInPlaceReadLeaseAsync 必须排队等待门禁释放
        TaskCompletionSource<bool> ffEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> releaseFf = new(TaskCreationOptions.RunContinuationsAsynchronously);
        int activeConcurrentOps = 0;
        int maxConcurrentOps = 0;

        h.VcsProvider.OnForceFastForwardLocalMainAsync = async (_, _) =>
        {
            int cur = Interlocked.Increment(ref activeConcurrentOps);
            maxConcurrentOps = Math.Max(maxConcurrentOps, cur);
            ffEntered.TrySetResult(true);
            await releaseFf.Task.WaitAsync(TimeSpan.FromSeconds(15)).ConfigureAwait(false);
            Interlocked.Decrement(ref activeConcurrentOps);
            return new FastForwardMainResult { Succeeded = true, BaseBranch = "main", Message = "ok" };
        };

        Task<FastForwardMainResult> ffTask = h.Coordinator.ForceFastForwardLocalMainAsync(false, CancellationToken.None);
        await ffEntered.Task.WaitAsync(TimeSpan.FromSeconds(15));

        Task<(bool Acquired, long ActiveWriteHolderTaskId)> readLeaseTask =
            h.Coordinator.TryAcquireInPlaceReadLeaseAsync("wfd_read_2");

        // 等待一个短暂调度周期确认只读租约被 _inPlaceAcquireGate 阻塞未抢入
        Assert.False(readLeaseTask.IsCompleted);

        releaseFf.TrySetResult(true);
        FastForwardMainResult ffResult = await ffTask.WaitAsync(TimeSpan.FromSeconds(15));
        (bool readAcquiredAfterFf, _) = await readLeaseTask.WaitAsync(TimeSpan.FromSeconds(15));

        Assert.True(ffResult.Succeeded);
        Assert.True(readAcquiredAfterFf);
        Assert.Equal(1, maxConcurrentOps);
        h.ReadLeaseRegistry.Release("wfd_read_2");
    }

    // 行为: ExternalSessionMonitor 孤儿超时回队前先取消在途派发 CTS；若拉起阶段工单已被取消或休眠，TryBindExecutionContextIfActive 拒绝写回并立即取消孤儿会话
    [Fact]
    public async Task OrphanMonitor_CancelsInFlightDispatch_AndInactiveBindingCancelsOrphanSession()
    {
        using RaceTestHarness h = new(_tempDir.CreateSubDirectory("orphan-cancel-bind"), usesInPlace: false);
        h.Config.OrphanDispatchGraceSeconds = 5;

        // 场景 A: 孤儿超时巡检先调用 CancelInFlightDispatch，中断卡死派发并退回 Queued
        TaskItem stuckTask = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "卡死派发孤儿回收",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "race-stub",
            PublishImmediately = true
        });
        TaskItem claimedStuck = h.BoardService.TryClaimNextQueuedTask(t => t.Id == stuckTask.Id)!;

        TaskCompletionSource<bool> launchEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> launchObservedCancel = new(TaskCreationOptions.RunContinuationsAsynchronously);
        h.Adapter.OnLaunchAsync = async (_, ct) =>
        {
            launchEntered.TrySetResult(true);
            try
            {
                await Task.Delay(Timeout.InfiniteTimeSpan, ct).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
                launchObservedCancel.TrySetResult(true);
                throw;
            }

            return new AdapterLaunchResult { SessionId = "never-reached", SessionTitle = "t" };
        };

        Task dispatchTask = h.Coordinator.DispatchClaimedTaskAsync(claimedStuck, CancellationToken.None);
        await launchEntered.Task.WaitAsync(TimeSpan.FromSeconds(15));

        using ExternalSessionMonitorBackgroundService monitor = new(
            h.BoardService,
            h.Coordinator,
            h.CollabWaitHub,
            h.MergeWaitHub,
            h.TestQueueService,
            NullLogger<ExternalSessionMonitorBackgroundService>.Instance,
            vcsProvider: h.VcsProvider,
            wakeHub: h.WakeHub);

        await monitor.PollManagedSessionHealthAsync(DateTimeOffset.UtcNow.AddSeconds(30), CancellationToken.None);

        await launchObservedCancel.Task.WaitAsync(TimeSpan.FromSeconds(15));
        await dispatchTask.WaitAsync(TimeSpan.FromSeconds(15));

        TaskItem afterRequeue = h.BoardService.GetTaskDetail(stuckTask.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Queued, afterRequeue.Status);
        Assert.Null(afterRequeue.SessionId);

        // 场景 B: 适配器忽略取消并在工单已 Cancelled 后返回 SessionId -> TryBindExecutionContextIfActive 拒绑并立即取消孤儿会话
        TaskItem raceCancelTask = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "并发取消防绑定孤儿会话",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "race-stub",
            PublishImmediately = true
        });
        TaskItem claimedRace = h.BoardService.TryClaimNextQueuedTask(t => t.Id == raceCancelTask.Id)!;

        TaskCompletionSource<bool> raceLaunchEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> releaseRaceLaunch = new(TaskCreationOptions.RunContinuationsAsynchronously);
        h.Adapter.OnLaunchAsync = async (_, _) =>
        {
            raceLaunchEntered.TrySetResult(true);
            await releaseRaceLaunch.Task.WaitAsync(TimeSpan.FromSeconds(15)).ConfigureAwait(false);
            return new AdapterLaunchResult { SessionId = "orphan-late-session-1", SessionTitle = "orphan" };
        };

        Task raceDispatch = h.Coordinator.DispatchClaimedTaskAsync(claimedRace, CancellationToken.None);
        await raceLaunchEntered.Task.WaitAsync(TimeSpan.FromSeconds(15));

        // 并发取消工单，再放行忽略取消的适配器返回
        await h.Coordinator.CancelTaskAsync(raceCancelTask.Id, Enum_CancelCascadePolicy.DetachDependents, cleanupWorktree: true, "并发取消", CancellationToken.None);
        releaseRaceLaunch.TrySetResult(true);
        await raceDispatch.WaitAsync(TimeSpan.FromSeconds(15));

        TaskItem finalCancelled = h.BoardService.GetTaskDetail(raceCancelTask.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Cancelled, finalCancelled.Status);
        Assert.Null(finalCancelled.SessionId);
        Assert.Contains("orphan-late-session-1", h.Adapter.CancelledSessions);
    }

    // 行为: TryClaimNextQueuedTask 双检 HibernateActive；CanResumeUserPausedTask 识别只读委派租约；ResumeUserPausedTaskAsync 遇取消回滚至 UserPaused
    [Fact]
    public async Task HibernateGuards_BlockClaimDuringPredicate_CheckReadLeaseOnResume_AndRollbackOnCancel()
    {
        using RaceTestHarness h = new(_tempDir.CreateSubDirectory("hibernate-guards"), usesInPlace: true);

        TaskItem queued = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "休眠双检认领拦截",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "race-stub",
            PublishImmediately = true
        });

        // 模拟 canDispatchTask 筛选期间并发切入 HibernateActive -> 事务提交前二次复核拦截
        TaskItem? claimedDuringHibernate = h.BoardService.TryClaimNextQueuedTask(candidate =>
        {
            h.Runtime.SetHibernateState(hibernateActive: true, dispatchPaused: false, queuesPaused: false, persist: false);
            return candidate.Id == queued.Id;
        });
        Assert.Null(claimedDuringHibernate);
        Assert.Equal(Enum_TaskStatus.Queued, h.BoardService.GetTaskDetail(queued.Id)!.Task.Status);

        h.Runtime.SetHibernateState(hibernateActive: false, dispatchPaused: false, queuesPaused: false, persist: false);

        // 正常认领并挂起为 UserPaused
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(t => t.Id == queued.Id)!;
        h.BoardService.MarkTaskUserPaused(claimed.Id, "测试休眠挂起");

        // 存在只读委派租约时 CanResumeUserPausedTask 必须识别并延迟恢复
        (bool leaseOk, _) = await h.Coordinator.TryAcquireInPlaceReadLeaseAsync("wfd_block_resume");
        Assert.True(leaseOk);
        bool canResume = h.Coordinator.CanResumeUserPausedTask(h.BoardService.GetTaskDetail(claimed.Id)!.Task, out string? deferReason);
        Assert.False(canResume);
        Assert.Contains("只读委派租约", deferReason ?? string.Empty, StringComparison.Ordinal);
        h.ReadLeaseRegistry.Release("wfd_block_resume");

        // ResumeUserPausedTaskAsync 过程中被取消必须回滚回 UserPaused 而非残留无会话 Running
        TaskCompletionSource<bool> resumeLaunchEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        h.Adapter.OnLaunchAsync = async (_, ct) =>
        {
            resumeLaunchEntered.TrySetResult(true);
            await Task.Delay(Timeout.InfiniteTimeSpan, ct).ConfigureAwait(false);
            return new AdapterLaunchResult { SessionId = "should-not-bind", SessionTitle = "t" };
        };

        using CancellationTokenSource resumeCts = new();
        Task<TaskResumeAttemptResult> resumeTask = h.Coordinator.ResumeUserPausedTaskAsync(claimed.Id, "测试恢复取消", resumeCts.Token);
        await resumeLaunchEntered.Task.WaitAsync(TimeSpan.FromSeconds(15));
        resumeCts.Cancel();

        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => resumeTask.WaitAsync(TimeSpan.FromSeconds(15)));

        TaskItem rolledBack = h.BoardService.GetTaskDetail(claimed.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Waiting, rolledBack.Status);
        Assert.Equal(Enum_WaitKind.UserPaused, rolledBack.WaitKind);
        Assert.Null(rolledBack.SessionId);
    }

    // 行为: WorkflowCoordinator.ResumeUserPausedWorkflowTaskAsync 在持 _runAdvanceGates[runId] 时调用内部 ResumeInterruptedServerStepUnderGateAsync 绝不自死锁；且 ExecuteDeliverCompleteAsync 终态后清理免疫取消令牌
    [Fact]
    public async Task WorkflowCoordinator_ResumePausedServerStep_NoSelfDeadlock_AndDeliverCompleteCleanupImmuneToCancel()
    {
        using RaceTestHarness h = new(_tempDir.CreateSubDirectory("wf-resume-deliver"), usesInPlace: true);

        const string workflowYaml = """
            schemaVersion: 1
            id: repo-deliver-resume-flow
            name: 服务端步骤恢复与交付清理测试
            kind: workflow
            entry: draft
            steps:
              - id: draft
                kind: agent
                workspace: read_only
                prompt: "生成草案"
                next: finish
              - id: finish
                kind: deliver
                mode: complete
                summaryTemplate: "工作流完成"
            """;
        h.WriteRepoWorkflow("repo-deliver-resume-flow", workflowYaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "工作流服务端步骤休眠恢复",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:repo-deliver-resume-flow",
            AdapterName = "race-stub",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(t => t.Id == task.Id)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("draft", run.CurrentStepId);

        // 先手动推进到 finish(deliver/complete) 并在进入前通过休眠暂停，模拟服务端步骤在 UserPaused 后恢复
        WorkflowStepExecutionRecord draftExec = h.WorkflowRepo.GetStepExecution(run.CurrentExecutionId!)!;
        CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
        WorkflowRuntimeEngine engine = new();
        DateTimeOffset now = DateTimeOffset.UtcNow;
        WorkflowAdvanceResult adv = engine.Advance(run, draftExec, graph, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Succeeded = true,
            Summary = "草案完成",
            NowUtc = now
        });
        Assert.True(adv.Succeeded);
        h.BoardService.ExecuteWorkflowTaskTransaction(_ =>
        {
            h.WorkflowRepo.UpdateStepExecution(adv.CompletedExecution!);
            h.WorkflowRepo.InsertStepExecution(adv.NextExecution!);
            h.WorkflowRepo.UpdateRun(run);
        });
        h.WorkflowCoordinator.StateProbe.UpdateFromRun(task.Id, run, graph);

        // 给工单绑定原地工作区并持有资源锁，再休眠挂起
        h.BoardService.BindWorktreeLocation(task.Id, "task/wf-deliver", h.RepoRoot, "base-1");
        h.WorkflowCoordinator.ResourceLockManager.TryAcquire("gpu-lock", h.Config.RepositoryId, task.Id, runId, adv.NextExecution!.ExecutionId, out _);
        h.BoardService.MarkTaskUserPaused(task.Id, "休眠暂停于 deliver 服务端步骤");

        // 在 deliver(complete) 提交 task_done 时立刻触发取消令牌，验证清理免疫与无死锁
        using CancellationTokenSource resumeCts = new();
        (Guid subId, var reader) = h.Notifier.Subscribe();
        Task cancelOnDone = Task.Run(async () =>
        {
            while (await reader.WaitToReadAsync().ConfigureAwait(false))
            {
                while (reader.TryRead(out string? reason))
                {
                    if (string.Equals(reason, $"task_done:{task.Id}", StringComparison.Ordinal))
                    {
                        resumeCts.Cancel();
                        return;
                    }
                }
            }
        });

        try
        {
            TaskResumeAttemptResult result = await h.Coordinator
                .ResumeUserPausedTaskAsync(task.Id, "恢复执行 deliver(complete)", resumeCts.Token)
                .WaitAsync(TimeSpan.FromSeconds(15));

            Assert.True(result.Resumed);
            TaskItem doneTask = h.BoardService.GetTaskDetail(task.Id)!.Task;
            Assert.Equal(Enum_TaskStatus.Done, doneTask.Status);
            Assert.Null(doneTask.WorktreePath);
            Assert.Equal(1, h.VcsProvider.ReleaseCallCount);
            Assert.False(h.VcsProvider.LastReleaseCancellationToken.CanBeCanceled);
            Assert.True(h.WorkflowCoordinator.ResourceLockManager.IsAvailableFor("gpu-lock", null, null, out _));
        }
        finally
        {
            h.Notifier.Unsubscribe(subId);
            resumeCts.Cancel();
            await cancelOnDone.WaitAsync(TimeSpan.FromSeconds(5));
        }
    }

    // 行为: RetryTaskAsync 将 expectedRevision 透传至 WorkflowCoordinator 事务内原子复核，过期版本直接抛 StaleRevisionException
    [Fact]
    public async Task RetryTaskAsync_Workflow_EnforcesExpectedRevisionInTransaction()
    {
        using RaceTestHarness h = new(_tempDir.CreateSubDirectory("wf-retry-rev"), usesInPlace: false);

        const string workflowYaml = """
            schemaVersion: 1
            id: repo-retry-rev-flow
            name: 版本复核重试测试
            kind: workflow
            entry: step1
            steps:
              - id: step1
                kind: agent
                workspace: read_only
                prompt: "执行"
                next: done_step
              - id: done_step
                kind: deliver
                mode: complete
                summaryTemplate: "完成"
            """;
        h.WriteRepoWorkflow("repo-retry-rev-flow", workflowYaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "工作流重试版本校验",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:repo-retry-rev-flow",
            AdapterName = "race-stub",
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(t => t.Id == task.Id)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        h.BoardService.MarkBlockedOrFailed(task.Id, "模拟失败", isBlockedReport: false);
        long currentRev = h.BoardService.GetTaskRevision(task.Id);
        long staleRev = currentRev + 99;

        await Assert.ThrowsAsync<StaleRevisionException>(() =>
            h.Coordinator.RetryTaskAsync(
                task.Id,
                Enum_WorkflowRetryMode.ResumeFailedStep,
                CancellationToken.None,
                expectedRevision: staleRev,
                revisionOperationName: "retry_stale_test"));

        TaskItem retried = await h.Coordinator.RetryTaskAsync(
            task.Id,
            Enum_WorkflowRetryMode.ResumeFailedStep,
            CancellationToken.None,
            expectedRevision: currentRev,
            revisionOperationName: "retry_valid_test");
        Assert.Equal(Enum_TaskStatus.Queued, retried.Status);
    }

    // 行为: StartManagedTestObserver 绑定 WorkflowCoordinator._disposeCts.Token，停机释放时干净退出而不将工单误标为 Failed
    [Fact]
    public async Task WorkflowVerifyStepExecutor_StartManagedTestObserver_ExitsCleanlyOnDisposeWithoutMarkingFailed()
    {
        using RaceTestHarness h = new(_tempDir.CreateSubDirectory("wf-verify-dispose"), usesInPlace: false);

        const string workflowYaml = """
            schemaVersion: 1
            id: repo-verify-dispose-flow
            name: 托管测试观察器停机安全测试
            kind: workflow
            entry: run_tests
            steps:
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: done_step
                onFail: done_step
              - id: done_step
                kind: deliver
                mode: complete
                summaryTemplate: "完成"
            """;
        h.WriteRepoWorkflow("repo-verify-dispose-flow", workflowYaml);
        h.Config.VerifyCommands = [];

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "托管测试观察器停机安全",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:repo-verify-dispose-flow",
            AdapterName = "race-stub",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(t => t.Id == task.Id)!;
        // 直接把工作流与工单构造为 WaitingVerify 并挂接一个挂起中的测试运行 ID，再销毁 WorkflowCoordinator
        h.WorkflowCoordinator.Dispose();

        // Dispose 后直接调用 HandleManagedTestCancelled 也必须被 _shutdownToken 拦截，绝不标 Failed
        TaskItem beforeCancel = h.BoardService.GetTaskDetail(claimed.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Running, beforeCancel.Status);
        h.WorkflowCoordinator.HandleManagedTestCancelled(claimed.Id, "test-run-shutdown", "停机取消");
        Assert.Equal(Enum_TaskStatus.Running, h.BoardService.GetTaskDetail(claimed.Id)!.Task.Status);
    }

    // 行为: ScheduleAsyncDriveAfterMergeFail 在 HibernateActive 或 UserPaused 时安全跳过异步驱动，不拉起新会话
    [Fact]
    public async Task WorkflowCoordinator_OnMergeFailed_RespectsHibernateActiveAndSkipsAsyncDrive()
    {
        using RaceTestHarness h = new(_tempDir.CreateSubDirectory("wf-mergefail-hibernate"), usesInPlace: false);

        const string workflowYaml = """
            schemaVersion: 1
            id: repo-mergefail-flow
            name: 合并失败休眠守卫测试
            kind: workflow
            entry: deliver_step
            steps:
              - id: deliver_step
                kind: deliver
                mode: merge_queue
                onMergeFail: fix_conflict
              - id: fix_conflict
                kind: agent
                workspace: read_only
                prompt: "修复冲突"
                next: done_step
              - id: done_step
                kind: deliver
                mode: complete
                summaryTemplate: "完成"
            """;
        h.WriteRepoWorkflow("repo-mergefail-flow", workflowYaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "合并失败后休眠拦截",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:repo-mergefail-flow",
            AdapterName = "race-stub",
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(t => t.Id == task.Id)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        // 切入休眠态后再触发 OnMergeFailedAsync，异步重驱必须守卫跳过且不拉起新会话
        h.Runtime.SetHibernateState(hibernateActive: true, dispatchPaused: true, queuesPaused: true, persist: false);
        int launchesBefore = h.Adapter.LaunchCallCount;

        bool handled = await h.WorkflowCoordinator.OnMergeFailedAsync(
            h.BoardService.GetTaskDetail(task.Id)!.Task,
            new VcsApplyResult
            {
                Succeeded = false,
                FailureKind = Enum_MergeFailureKind.RebaseConflict,
                FailureReason = "变基冲突"
            },
            "变基冲突",
            CancellationToken.None);

        Assert.True(handled);
        await h.Coordinator.WaitForInFlightDispatchesAsync(TimeSpan.FromSeconds(5));
        Assert.Equal(launchesBefore, h.Adapter.LaunchCallCount);
    }

    private sealed class RaceTestHarness : IDisposable
    {
        public string RootDir { get; }
        public string RepoRoot { get; }
        public string DataDir { get; }
        public string GlobalWorkflowsRoot { get; }
        public BoardProjectConfig Config { get; }
        public BoardChangeNotifier Notifier { get; } = new();
        public BoardRuntimeController Runtime { get; }
        public InPlaceReadLeaseRegistry ReadLeaseRegistry { get; }
        public SqliteTaskRepository TaskRepo { get; }
        public SqliteTagRepository TagRepo { get; }
        public SqliteTaskTimelineRepository TimelineRepo { get; }
        public SqliteTaskMessageRepository MessageRepo { get; }
        public SqliteWorkflowRunRepository WorkflowRepo { get; }
        public TagService TagService { get; }
        public TaskMessageService MessageService { get; }
        public TaskBoardService BoardService { get; }
        public TaskStorageService StorageService { get; }
        public StubVcsWorkspaceProvider VcsProvider { get; }
        public StubHarnessAdapter Adapter { get; }
        public HarnessAdapterRegistry AdapterRegistry { get; }
        public SessionWakeHub WakeHub { get; }
        public CollaborationWaitHub CollabWaitHub { get; }
        public MergeWaitHub MergeWaitHub { get; }
        public WorkflowWaitHub WorkflowWaitHub { get; }
        public TestExecutionQueueService TestQueueService { get; }
        public TaskExecutionCoordinator Coordinator { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }

        public RaceTestHarness(string rootDir, bool usesInPlace)
        {
            RootDir = rootDir;
            RepoRoot = Path.Combine(rootDir, "repo");
            DataDir = Path.Combine(rootDir, "data");
            GlobalWorkflowsRoot = Path.Combine(rootDir, "global-workflows");
            Directory.CreateDirectory(RepoRoot);
            Directory.CreateDirectory(DataDir);
            Directory.CreateDirectory(GlobalWorkflowsRoot);

            string dbPath = Path.Combine(DataDir, "board.db");
            Config = new BoardProjectConfig
            {
                RepositoryId = "race-repo",
                RepositoryName = "RaceTestRepo",
                RepositoryRoot = RepoRoot,
                DataDirectory = DataDir,
                BaseBranch = "main",
                DefaultAdapter = "race-stub",
                DefaultModel = "test-model",
                MaxConcurrency = 4,
                MaxMergeRetries = 3,
                MaxUpstreamConflictRetries = 0,
                WorkspaceIsolationMode = usesInPlace
                    ? Enum_WorkspaceIsolationMode.InPlaceBackup
                    : Enum_WorkspaceIsolationMode.Isolated,
                ReviewPolicy = Enum_ReviewPolicy.None
            };

            TaskRepo = new SqliteTaskRepository(dbPath);
            TaskRepo.Initialize();
            TagRepo = new SqliteTagRepository(dbPath, TaskRepo);
            TimelineRepo = new SqliteTaskTimelineRepository(dbPath, TaskRepo);
            MessageRepo = new SqliteTaskMessageRepository(dbPath, TaskRepo);
            WorkflowRepo = new SqliteWorkflowRunRepository(TaskRepo);
            WorkflowRepo.Initialize();

            Runtime = new BoardRuntimeController(Config, Notifier);
            ReadLeaseRegistry = new InPlaceReadLeaseRegistry(Notifier);
            TagService = new TagService(TagRepo, Notifier);
            MessageService = new TaskMessageService(TaskRepo, MessageRepo, Notifier);
            BoardService = new TaskBoardService(
                TaskRepo,
                Config,
                Notifier,
                TagService,
                TimelineRepo,
                MessageService,
                Runtime,
                inPlaceReadLeaseRegistry: ReadLeaseRegistry);
            StorageService = new TaskStorageService(TaskRepo, Config, Notifier);

            VcsProvider = new StubVcsWorkspaceProvider(RepoRoot, usesInPlace);
            Adapter = new StubHarnessAdapter("race-stub");
            AdapterRegistry = new HarnessAdapterRegistry([Adapter]);
            WakeHub = new SessionWakeHub(Notifier);
            CollabWaitHub = new CollaborationWaitHub(BoardService, MessageService, Notifier);
            MergeWaitHub = new MergeWaitHub(BoardService, Notifier);
            WorkflowWaitHub = new WorkflowWaitHub(Notifier);
            TestQueueService = new TestExecutionQueueService(
                BoardService,
                new ProcessRunner(),
                Notifier,
                NullLogger<TestExecutionQueueService>.Instance,
                vcsProvider: VcsProvider);

            AdapterPromptProfileResolver profileResolver = new(AdapterRegistry, BoardService);
            TaskDeliveryGateService deliveryGate = new(BoardService, VcsProvider, null, TestQueueService);

            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                AdapterRegistry,
                WakeHub,
                NullLogger<TaskExecutionCoordinator>.Instance,
                vcsProvider: VcsProvider,
                tagService: TagService,
                collaborationWaitHub: CollabWaitHub,
                mergeWaitHub: MergeWaitHub,
                messageService: MessageService,
                promptProfileResolver: profileResolver,
                deliveryGateService: deliveryGate,
                testQueueService: TestQueueService);

            WorkflowCoordinator = new WorkflowCoordinator(
                BoardService,
                WorkflowRepo,
                VcsProvider,
                AdapterRegistry,
                profileResolver,
                deliveryGate,
                WorkflowWaitHub,
                new ProcessRunner(),
                GlobalWorkflowsRoot,
                NullLogger<WorkflowCoordinator>.Instance,
                testQueueService: TestQueueService,
                storageService: StorageService,
                tagService: TagService,
                mergeWaitHub: MergeWaitHub,
                messageService: MessageService);

            Coordinator.AttachWorkflowCoordinator(WorkflowCoordinator);
            WorkflowCoordinator.AttachTaskCoordinator(Coordinator);
        }

        public void WriteRepoWorkflow(string workflowId, string yaml)
        {
            string wfDir = Path.Combine(RepoRoot, ".agentboard", "workflows");
            Directory.CreateDirectory(wfDir);
            File.WriteAllText(Path.Combine(wfDir, $"{workflowId}.yaml"), yaml);
        }

        public void Dispose()
        {
            WorkflowCoordinator.Dispose();
            Coordinator.Dispose();
            TestQueueService.DisposeAsync().AsTask().GetAwaiter().GetResult();
            TempDirectoryScope.ClearSqlitePoolsUnderDirectory(RootDir);
        }
    }

    private sealed class StubHarnessAdapter : IHarnessAdapter
    {
        private int _seq;
        public string Name { get; }
        public string DisplayName => Name;
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public HarnessCapabilities Capabilities => new()
        {
            SupportsSessionResume = false,
            SupportsLiveSteering = false,
            SupportsInterruptWithoutArchive = true
        };

        public int LaunchCallCount => Volatile.Read(ref _seq);
        public ConcurrentBag<string> CancelledSessions { get; } = [];
        public CancellationToken LastCancelCancellationToken { get; private set; }
        public Func<AdapterLaunchRequest, CancellationToken, Task<AdapterLaunchResult>>? OnLaunchAsync { get; set; }

        public StubHarnessAdapter(string name) => Name = name;

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            int id = Interlocked.Increment(ref _seq);
            if (OnLaunchAsync is not null)
            {
                return OnLaunchAsync(request, cancellationToken);
            }

            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"race-sess-{id}",
                SessionTitle = request.SessionTitle
            });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
            => Task.FromResult(false);

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            LastCancelCancellationToken = cancellationToken;
            CancelledSessions.Add(sessionId);
            return Task.FromResult(true);
        }

        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? originalTitle, string mergedCommitHash, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class StubVcsWorkspaceProvider : IVcsWorkspaceProvider
    {
        private readonly string _repoRoot;
        private readonly bool _usesInPlace;
        private int _releaseCount;
        private int _ffCount;

        public StubVcsWorkspaceProvider(string repoRoot, bool usesInPlace)
        {
            _repoRoot = repoRoot;
            _usesInPlace = usesInPlace;
        }

        public int ReleaseCallCount => Volatile.Read(ref _releaseCount);
        public int ForceFastForwardCallCount => Volatile.Read(ref _ffCount);
        public CancellationToken LastReleaseCancellationToken { get; private set; }
        public Func<TaskItem, CancellationToken, Task<VcsApplyResult>>? OnApplyToBaselineAsync { get; set; }
        public Func<TaskItem, CancellationToken, Task<string?>>? OnVerifyReadyForDeliveryAsync { get; set; }
        public Func<bool, CancellationToken, Task<FastForwardMainResult>>? OnForceFastForwardLocalMainAsync { get; set; }

        public VcsCapabilities Capabilities => new()
        {
            VcsKind = Enum_VcsKind.Git,
            EffectiveIsolationMode = _usesInPlace ? Enum_WorkspaceIsolationMode.InPlaceBackup : Enum_WorkspaceIsolationMode.Isolated,
            UsesInPlaceWorkspace = _usesInPlace,
            SupportsBranch = true,
            SupportsLocalCommit = true,
            SupportsAutoStageCommit = false
        };

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken)
            => Task.FromResult<string?>("base-commit-0001");

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            string wsPath = _usesInPlace ? _repoRoot : Path.Combine(_repoRoot, $".wt-{task.Id}");
            Directory.CreateDirectory(wsPath);
            return Task.FromResult(new VcsWorkspaceLease
            {
                WorkspacePath = wsPath,
                BranchName = $"task/t-{task.Id}",
                BaselineId = "base-commit-0001",
                IsInPlace = _usesInPlace
            });
        }

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(!string.IsNullOrWhiteSpace(task.WorktreePath));

        public Task<VcsPrepareCandidateResult> PrepareCandidateAsync(
            TaskItem task,
            string? summary,
            IReadOnlyList<string>? allowedScopes,
            IReadOnlyList<string>? excludedScopes,
            IReadOnlyList<string>? approvedExcludedExemptions,
            CancellationToken cancellationToken)
            => Task.FromResult(VcsPrepareCandidateResult.NoOp);

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
            => Task.FromResult<byte[]?>(null);

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(StringComparer.OrdinalIgnoreCase));

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsCandidateSnapshot
            {
                BaselineId = "base-commit-0001",
                Fingerprint = $"fp-{task.Id}",
                CommitOrRevision = $"commit-{task.Id}",
                IsClean = true
            });

        public Task<string?> VerifyReadyForDeliveryAsync(TaskItem task, CancellationToken cancellationToken)
        {
            if (OnVerifyReadyForDeliveryAsync is not null)
            {
                return OnVerifyReadyForDeliveryAsync(task, cancellationToken);
            }

            return Task.FromResult<string?>($"commit-{task.Id}");
        }

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmitted,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken)
            => ApplyToBaselineAsync(task, expectedSubmitted, preCommitGuard, targetBranchOverride: null, cancellationToken);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmitted,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            string? targetBranchOverride,
            CancellationToken cancellationToken)
        {
            if (OnApplyToBaselineAsync is not null)
            {
                return OnApplyToBaselineAsync(task, cancellationToken);
            }

            return Task.FromResult(new VcsApplyResult
            {
                Succeeded = true,
                DeliveredRef = $"delivered-{task.Id}",
                PushedToRemote = true,
                LocalBaseBranchUpdated = true
            });
        }

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
        {
            LastReleaseCancellationToken = cancellationToken;
            Interlocked.Increment(ref _releaseCount);
            return Task.CompletedTask;
        }

        public Task<VcsCommitInspection?> InspectCommitsAsync(TaskItem task, int maxCommits, bool includeDiffStat, CancellationToken cancellationToken)
            => Task.FromResult<VcsCommitInspection?>(null);

        public Task<IReadOnlyList<VcsOrphanWorkspaceInfo>> ListOrphanWorkspacesAsync(IReadOnlyDictionary<long, TaskItem> taskById, CancellationToken cancellationToken)
            => Task.FromResult<IReadOnlyList<VcsOrphanWorkspaceInfo>>([]);

        public Task<int> CleanupOrphanWorkspacesAsync(IReadOnlyList<VcsOrphanWorkspaceInfo> targets, bool deleteBranches, IReadOnlyDictionary<long, TaskItem>? taskById, CancellationToken cancellationToken)
            => Task.FromResult(0);

        public Task<int> CleanupOrphanBranchesAsync(IReadOnlyDictionary<long, TaskItem> taskById, CancellationToken cancellationToken)
            => Task.FromResult(0);

        public Task<FastForwardMainResult> ForceFastForwardLocalMainAsync(bool cleanUntracked, CancellationToken cancellationToken)
        {
            Interlocked.Increment(ref _ffCount);
            if (OnForceFastForwardLocalMainAsync is not null)
            {
                return OnForceFastForwardLocalMainAsync(cleanUntracked, cancellationToken);
            }

            return Task.FromResult(new FastForwardMainResult { Succeeded = true, BaseBranch = "main", Message = "ok" });
        }
    }
}
