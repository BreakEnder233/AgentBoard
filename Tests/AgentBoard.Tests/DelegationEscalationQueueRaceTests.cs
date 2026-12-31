using System.Collections.Concurrent;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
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
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// 委派服务（DelegatedWorkflowService）、父单升级（ParentEscalationCoordinator）、
/// 测试队列（TestExecutionQueueService / TestQueueEntry）、用量回填（SessionUsageLedgerCollector）
/// 与仓库上下文释放（BoardRepositoryContext）确定性并发竞态回归测试。
/// </summary>
public sealed class DelegationEscalationQueueRaceTests : IDisposable
{
    private readonly TempDirectoryScope _temp = new("ab-t2a-race");

    public void Dispose()
    {
        _temp.Dispose();
    }

    // 行为: ValidateAndSliceChildBudgetLocked 扣除 TotalCachedTokens 前缀缓存后再计算子委派剩余预算，防止高缓存命中率误杀合法 Depth 2 子委派
    [Fact]
    public async Task DelegatedWorkflow_ChildBudgetSlice_ExcludesCachedPrefixTokens()
    {
        string userHome = _temp.CreateSubDirectory("deleg-cached-budget");
        SeedReadOnlyWorkflow(userHome, "ro-budget-cache");

        DelegatedWorkflowWaitHub waitHub = new();
        RecordingManagedAdapter adapter = new("managed-cache", supportsResume: true, supportsLiveSteering: true);
        using DelegatedWorkflowService service = new(
            userHome,
            waitHub,
            new StubProcessRunner(),
            adapterRegistry: new HarnessAdapterRegistry([adapter]));

        DelegatedWorkflowOperationResult root = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-budget-cache",
            AdapterName = adapter.Name,
            MaxTokens = 1000
        });
        Assert.True(root.Succeeded);
        Assert.NotNull(root.Run);

        // 原始输入 2000 + 输出 100 = 2100 > 1000，但其中 1800 为前缀缓存命中，实际有效消耗仅 (2000 - 1800) + 100 = 300，剩余 700
        DelegatedUsageBackfillResult backfill = await service.RecordUsageBackfillAsync(
            root.Run!.RunId,
            inputTokensDelta: 2000,
            outputTokensDelta: 100,
            cachedTokensDelta: 1800);
        Assert.True(backfill.Recorded);
        Assert.False(backfill.BudgetExceeded);
        Assert.Equal(300L, backfill.TreeTotalTokens);

        // 申请 650 <= 剩余 700 必须放行
        DelegatedWorkflowOperationResult child = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-budget-cache",
            ParentRunId = root.Run.RunId,
            AdapterName = adapter.Name,
            MaxTokens = 650
        });
        Assert.True(child.Succeeded);
        Assert.Equal(650L, child.Run!.AllocatedMaxTokens);

        // 申请 750 > 剩余 700 仍应准确拦截
        GovernanceGateException overEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            service.StartDelegationAsync(new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "global:ro-budget-cache",
                ParentRunId = root.Run.RunId,
                AdapterName = adapter.Name,
                MaxTokens = 750
            }));
        Assert.Equal("DELEGATION_BUDGET_EXCEEDED", overEx.Code);
    }

    // 行为: 委派超预算取消与失败收口在调用方 CancellationToken 已取消时仍完整执行，且严格按 NotifyWaitHub -> ReleaseRunResources -> NotifyCreator -> CancelSession 顺序执行
    [Fact]
    public async Task DelegatedWorkflow_TerminalCleanup_ImmuneToCallerCancellation_AndFollowsStrictOrder()
    {
        string userHome = _temp.CreateSubDirectory("deleg-terminal-order");
        SeedReadOnlyWorkflow(userHome, "ro-order");

        ConcurrentQueue<string> orderLog = new();
        DelegatedWorkflowWaitHub waitHub = new();
        BoardChangeNotifier notifier = new();
        (Guid subId, var subReader) = notifier.Subscribe();
        using CancellationTokenSource subCts = new();
        Task notifierPump = Task.Run(async () =>
        {
            try
            {
                await foreach (string reason in subReader.ReadAllAsync(subCts.Token).ConfigureAwait(false))
                {
                    if (reason.Contains("inplace_read_lease_released", StringComparison.OrdinalIgnoreCase))
                    {
                        orderLog.Enqueue("release_lease");
                    }
                }
            }
            catch (OperationCanceledException)
            {
            }
        });

        bool leaseReleasedBeforeCreatorNotify = false;
        BoardRepositoryContext? repoCtxRef = null;
        RecordingManagedAdapter adapter = new("paseo-order", supportsResume: true, supportsLiveSteering: true)
        {
            CurrentRunState = Enum_SessionRunState.Idle,
            OnSendPrompt = (sid, prompt) =>
            {
                if (prompt.Contains("DELEGATION_COMPLETED", StringComparison.Ordinal))
                {
                    leaseReleasedBeforeCreatorNotify = repoCtxRef is not null &&
                        repoCtxRef.InPlaceReadLeaseRegistry.GetActiveReaderRunIds().Count == 0;
                    orderLog.Enqueue($"notify_creator:{sid}");
                }
            },
            OnCancelSession = sid => orderLog.Enqueue($"cancel_session:{sid}")
        };

        string repoRoot = _temp.CreateSubDirectory("repo-inplace");
        BoardProjectConfig cfg = BuildProjectConfig(repoRoot, "repo-order", Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup);
        await using BoardRepositoryContext repoCtx = CreateRepoContext(cfg, notifier, new HarnessAdapterRegistry([adapter]), new StubProcessRunner());
        repoCtxRef = repoCtx;

        using DelegatedWorkflowService service = new(
            userHome,
            waitHub,
            new StubProcessRunner(),
            repoContextResolver: _ => repoCtx,
            adapterRegistry: new HarnessAdapterRegistry([adapter]),
            notifier: notifier);

        DelegatedWorkflowOperationResult root = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-order",
            RepoId = repoCtx.RepoId,
            AdapterName = adapter.Name,
            CreatorSessionId = "creator-sess-1",
            CreatorAdapterName = adapter.Name,
            MaxTokens = 500
        });
        Assert.True(root.Succeeded);
        Assert.True(repoCtx.InPlaceReadLeaseRegistry.Contains(root.Run!.RunId));

        TaskCompletionSource<bool> waitHubSignalled = new(TaskCreationOptions.RunContinuationsAsynchronously);
        Task<DelegatedRunWaitSignal> waitTask = Task.Run(async () =>
        {
            DelegatedRunWaitSignal sig = await service.WaitForTerminalAsync(root.Run!.RunId, CancellationToken.None);
            orderLog.Enqueue("waithub_woke");
            waitHubSignalled.TrySetResult(true);
            return sig;
        });

        // 等待 WaitHub 真正挂入监听
        await WaitUntilAsync(() => waitHub.HasActiveWaiter(root.Run!.RunId), TimeSpan.FromSeconds(5));

        using CancellationTokenSource alreadyCancelledCts = new();
        alreadyCancelledCts.Cancel();

        DelegatedUsageBackfillResult overflow = await service.RecordUsageBackfillAsync(
            root.Run!.RunId,
            inputTokensDelta: 600,
            outputTokensDelta: 0,
            cancellationToken: alreadyCancelledCts.Token);
        Assert.True(overflow.BudgetExceeded);

        DelegatedRunWaitSignal signal = await waitTask.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.Equal("CANCELLED", signal.Outcome);
        await waitHubSignalled.Task.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.Empty(repoCtx.InPlaceReadLeaseRegistry.GetActiveReaderRunIds());

        // 确保异步订阅循环已消费 release_lease 通知
        await WaitUntilAsync(() => orderLog.Contains("release_lease"), TimeSpan.FromSeconds(5));

        List<string> events = orderLog.ToList();
        int idxCreator = events.FindIndex(e => e.StartsWith("notify_creator:", StringComparison.Ordinal));
        int idxCancel = events.FindIndex(e => e.StartsWith("cancel_session:", StringComparison.Ordinal));
        Assert.True(idxCreator >= 0, $"缺少 notify_creator 事件：{string.Join(", ", events)}");
        Assert.True(idxCancel >= 0, $"缺少 cancel_session 事件：{string.Join(", ", events)}");
        Assert.True(idxCreator < idxCancel, $"发起者回调应早于取消活会话：{string.Join(" -> ", events)}");
        Assert.True(leaseReleasedBeforeCreatorNotify, "InPlaceReadLease 必须在回调发起者之前释放");

        // 再验 MarkRunFailedAndCascadeAsync 在调用方 CT 已取消时同样按序完成清理与通知
        leaseReleasedBeforeCreatorNotify = false;
        orderLog.Clear();
        DelegatedWorkflowOperationResult run2 = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-order",
            RepoId = repoCtx.RepoId,
            AdapterName = adapter.Name,
            CreatorSessionId = "creator-sess-2",
            CreatorAdapterName = adapter.Name
        });
        Assert.True(run2.Succeeded);
        Assert.True(repoCtx.InPlaceReadLeaseRegistry.Contains(run2.Run!.RunId));

        bool markedFailed = await service.MarkRunFailedAndCascadeAsync(
            run2.Run!.RunId,
            "模拟受管步骤故障",
            alreadyCancelledCts.Token);
        Assert.True(markedFailed);
        Assert.Empty(repoCtx.InPlaceReadLeaseRegistry.GetActiveReaderRunIds());

        await WaitUntilAsync(() => orderLog.Contains("release_lease"), TimeSpan.FromSeconds(5));
        List<string> failEvents = orderLog.ToList();
        int fCreator = failEvents.FindIndex(e => e.StartsWith("notify_creator:creator-sess-2", StringComparison.Ordinal));
        int fCancel = failEvents.FindIndex(e => e.StartsWith("cancel_session:", StringComparison.Ordinal));
        Assert.True(fCreator >= 0 && fCancel > fCreator,
            $"失败收口顺序异常：{string.Join(" -> ", failEvents)}");
        Assert.True(leaseReleasedBeforeCreatorNotify, "失败收口时 InPlaceReadLease 必须在回调发起者之前释放");

        subCts.Cancel();
        notifier.Unsubscribe(subId);
        await notifierPump;
    }

    // 行为: StartDelegationAsync 早退不泄漏 _inFlightSlotDepths 槽位，且 TryLaunchCurrentManagedStepAsync 在运行并发终结时立即取消孤儿会话
    [Fact]
    public async Task DelegatedWorkflow_StartEarlyReturnDoesNotLeakSlot_AndOrphanLaunchedSessionIsCancelled()
    {
        string userHome = _temp.CreateSubDirectory("deleg-slot-orphan");
        // 含必填输入参数的工作流，触发 _engine.StartRun 失败早退
        SeedReadOnlyWorkflow(userHome, "ro-req-input", """
            schemaVersion: 1
            id: ro-req-input
            kind: workflow
            name: Required Input Workflow
            entry: explore
            inputs:
              requiredTopic:
                type: string
                required: true
            steps:
              - id: explore
                kind: agent
                workspace: read_only
                prompt: "Explore {{inputs.requiredTopic}}"
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """);
        SeedReadOnlyWorkflow(userHome, "ro-simple");

        DelegatedWorkflowWaitHub waitHub = new();
        RecordingManagedAdapter adapter = new("paseo-slot", supportsResume: true, supportsLiveSteering: true);
        DelegatedWorkflowService? serviceRef = null;
        bool cancelDuringLaunch = false;
        adapter.OnLaunchSession = (req, ct) =>
        {
            if (cancelDuringLaunch && serviceRef is not null && req.Delegation is not null)
            {
                // 模拟外部并发取消在 LaunchSessionAsync 尚未返回时将 run 置为 Cancelled
                serviceRef.CancelRunAsync(req.Delegation.RunId, "并发取消制造孤儿会话", CancellationToken.None).GetAwaiter().GetResult();
            }
        };

        // MaxConcurrentDelegations=2 -> Depth 1 上限仅为 1，若早退泄漏槽位则后续启动必失败
        using DelegatedWorkflowService service = new(
            userHome,
            waitHub,
            new StubProcessRunner(),
            adapterRegistry: new HarnessAdapterRegistry([adapter]),
            maxConcurrentDelegations: 2);
        serviceRef = service;

        DelegatedWorkflowOperationResult earlyFail = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-req-input",
            AdapterName = adapter.Name
        });
        Assert.False(earlyFail.Succeeded);

        // 槽位未泄漏，可正常启动唯一 Depth 1 槽位；且 Launch 期间并发取消产生的孤儿会话被立即取消
        cancelDuringLaunch = true;
        DelegatedWorkflowOperationResult run = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-simple",
            AdapterName = adapter.Name
        });
        Assert.True(run.Succeeded);
        WorkflowRunRecord? refreshed = service.GetRun(run.Run!.RunId);
        Assert.NotNull(refreshed);
        Assert.Equal(WorkflowRunStatus.Cancelled, refreshed!.Status);
        Assert.NotEmpty(adapter.CancelledSessions);
        Assert.Single(adapter.LaunchedSessions);
        Assert.Contains(adapter.LaunchedSessions[0], adapter.CancelledSessions);
    }

    // 行为: StartDelegationAsync 第 6 步入库事务内二次复核父运行终态，阻止工作区准备间隙父已终结产生的孤儿子委派
    [Fact]
    public async Task DelegatedWorkflow_StartChild_RechecksParentTerminalInTransactionBeforeInsert()
    {
        string userHome = _temp.CreateSubDirectory("deleg-parent-recheck");
        string repoRoot = _temp.CreateSubDirectory("repo-recheck");
        SeedReadOnlyWorkflow(userHome, "ro-recheck");

        DelegatedWorkflowWaitHub waitHub = new();
        RecordingManagedAdapter adapter = new("paseo-recheck", supportsResume: true, supportsLiveSteering: true);
        TaskCompletionSource<bool> enteredWorkspaceProbe = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> allowWorkspaceProceed = new(TaskCreationOptions.RunContinuationsAsynchronously);

        BlockingGitProcessRunner blockingRunner = new(enteredWorkspaceProbe, allowWorkspaceProceed);
        BoardProjectConfig cfg = BuildProjectConfig(repoRoot, "repo-recheck", Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.InPlaceBackup);
        await using BoardRepositoryContext repoCtx = CreateRepoContext(cfg, new BoardChangeNotifier(), new HarnessAdapterRegistry([adapter]), blockingRunner);

        // 先占住 InPlaceBackup 写锁，使子委派进入 IsGitUnbornHeadAsync（被 blockingRunner 卡住）
        TaskItem writerTask = repoCtx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "写锁占位工单",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            PublishImmediately = true
        });
        repoCtx.BoardService.TryClaimNextQueuedTask(t => t.Id == writerTask.Id);
        repoCtx.BoardService.BindExecutionContext(writerTask.Id, "writer-sess", writerTask.Title, "task/t-1", repoRoot);

        using DelegatedWorkflowService service = new(
            userHome,
            waitHub,
            blockingRunner,
            repoContextResolver: _ => repoCtx,
            adapterRegistry: new HarnessAdapterRegistry([adapter]));

        // 父委派使用 allowDirtyInPlace 直接启动（不触发阻塞）
        DelegatedWorkflowOperationResult parent = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-recheck",
            RepoId = repoCtx.RepoId,
            AdapterName = adapter.Name,
            AllowDirtyInPlace = true
        });
        Assert.True(parent.Succeeded);

        // 启动子委派：会在步骤 4 AcquireReadWorkspaceAsync -> IsGitUnbornHeadAsync 处挂起
        blockingRunner.ArmBlockOnce();
        Task<DelegatedWorkflowOperationResult> childTask = service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-recheck",
            RepoId = repoCtx.RepoId,
            ParentRunId = parent.Run!.RunId,
            AdapterName = adapter.Name,
            AllowDirtyInPlace = true
        });

        await enteredWorkspaceProbe.Task.WaitAsync(TimeSpan.FromSeconds(5));

        // 在子委派挂起期间取消父委派
        await service.CancelRunAsync(parent.Run.RunId, "父委派提前终止", CancellationToken.None);

        // 放行步骤 4，步骤 6 事务内必须二次复核到父已终结并抛出 DELEGATION_PARENT_TERMINAL
        allowWorkspaceProceed.TrySetResult(true);
        GovernanceGateException ex = await Assert.ThrowsAsync<GovernanceGateException>(() => childTask.WaitAsync(TimeSpan.FromSeconds(5)));
        Assert.Equal("DELEGATION_PARENT_TERMINAL", ex.Code);
        Assert.Single(service.ListTreeRuns(parent.Run.RunId));
    }

    // 行为: ParentEscalationCoordinator 离线唤醒仅标记实际内联消息 ID 已读，按能力区分 Running/Idle 路由，且 Guid 槽位令牌防止并发失败误清其他成功槽位
    [Fact]
    public async Task ParentEscalation_OfflineWake_MarksOnlyInlinedIds_RoutesByCapability_AndUsesGuidSlotToken()
    {
        (BoardProjectConfig cfg, TaskBoardService board, TaskMessageService msg, TaskGovernanceService gov, CollaborationWaitHub collabHub, SessionWakeHub wakeHub) =
            CreateCoreStack("esc-offline-ids");

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "离线唤醒精确已读工单",
            AdapterName = "paseo-cap",
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        board.BindExecutionContext(task.Id, "sess-cap-1", task.Title, null, cfg.RepositoryRoot, adapterName: "paseo-cap");

        TaskMessage msg1 = msg.SendMessage(task.Id, new SendTaskMessageRequest
        {
            SenderRole = Enum_MessageSenderRole.User,
            Kind = Enum_MessageKind.Instruction,
            Content = "第一条待内联消息"
        });

        TaskMessage? concurrentMsg2 = null;
        RecordingManagedAdapter paseoAdapter = new("paseo-cap", supportsResume: true, supportsLiveSteering: true)
        {
            CurrentRunState = Enum_SessionRunState.Idle,
            OnSendPrompt = (_, _) =>
            {
                // 模拟在 SendPromptToSessionAsync 执行期间并发到达新消息 #2
                concurrentMsg2 = msg.SendMessage(task.Id, new SendTaskMessageRequest
                {
                    SenderRole = Enum_MessageSenderRole.User,
                    Kind = Enum_MessageKind.Instruction,
                    Content = "发送期间并发到达的新消息 #2"
                });
            }
        };

        RecordingManagedAdapter runningCliNoSteering = new("codex-nosteer", supportsResume: true, supportsLiveSteering: false)
        {
            CurrentRunState = Enum_SessionRunState.Running
        };

        RecordingManagedAdapter noResumeAdapter = new("ag-noresume", supportsResume: false, supportsLiveSteering: false)
        {
            CurrentRunState = Enum_SessionRunState.Idle
        };

        DateTimeOffset frozenNow = new(2026, 12, 31, 12, 0, 0, TimeSpan.Zero);
        using ParentEscalationCoordinator coordinator = new(
            board,
            new HarnessAdapterRegistry([paseoAdapter, runningCliNoSteering, noResumeAdapter]),
            collabHub,
            wakeHub,
            NullLogger.Instance,
            msg,
            gov)
        {
            UtcNowProvider = () => frozenNow
        };

        // 1) 仅标记实际内联的 msg1 已读，并发新到达的 msg2 必须保持未读
        bool wokeIdle = await coordinator.TryWakeOfflineSessionAsync(task.Id, "唤醒处理消息1", CancellationToken.None);
        Assert.True(wokeIdle);
        Assert.NotNull(concurrentMsg2);
        IReadOnlyList<TaskMessage> unreadAfter = msg.GetMessages(task.Id, unreadOnly: true);
        Assert.Single(unreadAfter);
        Assert.Equal(concurrentMsg2!.Id, unreadAfter[0].Id);
        Assert.NotEqual(msg1.Id, unreadAfter[0].Id);

        // 2) Running + SupportsLiveSteering=true -> 走 SendLiveSteeringPromptAsync 而非 SendPromptToSessionAsync
        paseoAdapter.CurrentRunState = Enum_SessionRunState.Running;
        paseoAdapter.OnSendPrompt = null;
        frozenNow = frozenNow.AddSeconds(10);
        bool wokeLive = await coordinator.TryWakeOfflineSessionAsync(task.Id, "运行中热插话", CancellationToken.None);
        Assert.True(wokeLive);
        Assert.Single(paseoAdapter.SentLiveSteering);
        Assert.Single(paseoAdapter.SentPrompts);

        // 3) Running + SupportsLiveSteering=false -> 严禁调用 SendPromptToSessionAsync 防双启
        TaskItem cliTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "Running无插话CLI工单",
            AdapterName = runningCliNoSteering.Name,
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == cliTask.Id);
        board.BindExecutionContext(cliTask.Id, "cli-sess-1", cliTask.Title, null, cfg.RepositoryRoot, adapterName: runningCliNoSteering.Name);
        bool wokeCliRunning = await coordinator.TryWakeOfflineSessionAsync(cliTask.Id, "尝试唤醒Running CLI", CancellationToken.None);
        Assert.False(wokeCliRunning);
        Assert.Empty(runningCliNoSteering.SentPrompts);
        Assert.Empty(runningCliNoSteering.SentLiveSteering);

        // 4) Idle + SupportsSessionResume=false -> 不调用 SendPromptToSessionAsync
        TaskItem agTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "不支持续跑工单",
            AdapterName = noResumeAdapter.Name,
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == agTask.Id);
        board.BindExecutionContext(agTask.Id, "ag-sess-1", agTask.Title, null, cfg.RepositoryRoot, adapterName: noResumeAdapter.Name);
        bool wokeNoResume = await coordinator.TryWakeOfflineSessionAsync(agTask.Id, "尝试唤醒AG", CancellationToken.None);
        Assert.False(wokeNoResume);
        Assert.Empty(noResumeAdapter.SentPrompts);

        // 5) Guid 槽位令牌隔离：同一冻结时间戳下，先发失败回调绝不能清掉后发成功占用的去重槽位
        TaskCompletionSource<bool> firstEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> releaseFirstFailure = new(TaskCreationOptions.RunContinuationsAsynchronously);
        int callNum = 0;
        paseoAdapter.CurrentRunState = Enum_SessionRunState.Idle;
        paseoAdapter.OnSendPromptAsync = async (_, _, _) =>
        {
            int seq = Interlocked.Increment(ref callNum);
            if (seq == 1)
            {
                firstEntered.TrySetResult(true);
                await releaseFirstFailure.Task.ConfigureAwait(false);
                return false;
            }

            return true;
        };

        frozenNow = frozenNow.AddSeconds(10);
        Task<bool> firstFailTask = coordinator.TryWakeOfflineSessionAsync(task.Id, "原因A", CancellationToken.None);
        await firstEntered.Task.WaitAsync(TimeSpan.FromSeconds(5));

        // 不同显式原因 B 在同一冻结时间戳成功占用槽位
        bool secondOk = await coordinator.TryWakeOfflineSessionAsync(task.Id, "原因B", CancellationToken.None);
        Assert.True(secondOk);

        // 释放第一次失败：其 Guid 令牌与当前槽位不同，不得清除原因 B 的槽位
        releaseFirstFailure.TrySetResult(true);
        Assert.False(await firstFailTask.WaitAsync(TimeSpan.FromSeconds(5)));

        // 立即用相同原因 B 再次唤醒，应仍命中去重返回 false
        bool dupB = await coordinator.TryWakeOfflineSessionAsync(task.Id, "原因B", CancellationToken.None);
        Assert.False(dupB);
    }

    // 行为: ParentEscalationCoordinator 按 (ChildTaskId, EventGroup) 队列化延时唤醒不互相覆写、守卫 HibernateActive、Dispose 中断挂起唤醒并回收 RefCountedAsyncLock
    [Fact]
    public async Task ParentEscalation_DeferredQueuePreservesMultipleChildren_RespectsHibernateAndDispose_AndRollsBackFailedDispatch()
    {
        (BoardProjectConfig cfg, TaskBoardService board, TaskMessageService msg, TaskGovernanceService gov, CollaborationWaitHub collabHub, SessionWakeHub wakeHub) =
            CreateCoreStack("esc-deferred-queue");
        cfg.OrchestratorEventDebounceSeconds = 30;
        cfg.ArbitrationBurstCooldownSeconds = 0;

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "父单多子延时队列",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "codex-def",
            PublishImmediately = true
        });
        board.RegisterAssociatedSession(parent.Id, "parent-orch-1", "常驻主管", adapterName: "codex-def", purpose: "OrchestratorBindWait");

        TaskItem child1 = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单1",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = true
        });
        TaskItem child2 = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单2",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/B.cs"],
            PublishImmediately = true
        });

        var (rev1, _, _) = gov.RequestExpandScope(child1.Id, ["Src/A2.cs"], "子单1扩范围");

        TaskCompletionSource<bool> bothDeliveredTcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        ConcurrentBag<string> deliveredPrompts = [];
        RecordingManagedAdapter codex = new("codex-def", supportsResume: true, supportsLiveSteering: false)
        {
            CurrentRunState = Enum_SessionRunState.Running,
            OnSendPrompt = (_, prompt) =>
            {
                deliveredPrompts.Add(prompt);
                if (deliveredPrompts.Any(p => p.Contains($"#{child1.Id}", StringComparison.Ordinal)) &&
                    deliveredPrompts.Any(p => p.Contains($"#{child2.Id}", StringComparison.Ordinal)))
                {
                    bothDeliveredTcs.TrySetResult(true);
                }
            }
        };

        DateTimeOffset fakeNow = new(2026, 12, 31, 13, 0, 0, TimeSpan.Zero);
        using ParentEscalationCoordinator coordinator = new(
            board,
            new HarnessAdapterRegistry([codex]),
            collabHub,
            wakeHub,
            NullLogger.Instance,
            msg,
            gov)
        {
            UtcNowProvider = () => fakeNow,
            DeferredWakePollDelay = TimeSpan.FromMilliseconds(25),
            MaxDeferredWakeAttempts = 10
        };

        // 1) 父单 Running 时，两个不同子单的升级事件依次进入延后队列，绝不能互相覆盖丢失
        bool w1 = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child1.Id,
            ChildTaskTitle = child1.Title,
            EscalationKind = "ScopeExpandPending",
            PendingScopeRevisionId = rev1.Id,
            RequestedPaths = ["Src/A2.cs"],
            Reason = "子单1扩范围"
        }, CancellationToken.None);
        bool w2 = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child2.Id,
            ChildTaskTitle = child2.Title,
            EscalationKind = "CHILD_SESSION_IDLE_STALL",
            Summary = "子单2停滞"
        }, CancellationToken.None);
        Assert.False(w1);
        Assert.False(w2);

        // 转 Idle 后两条事件均被完整送达
        codex.CurrentRunState = Enum_SessionRunState.Idle;
        await bothDeliveredTcs.Task.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.Contains(deliveredPrompts, p => p.Contains($"#{child1.Id}", StringComparison.Ordinal));
        Assert.Contains(deliveredPrompts, p => p.Contains($"#{child2.Id}", StringComparison.Ordinal));

        // 无并发持锁后 RefCountedAsyncLock 应已自动回收
        await WaitUntilAsync(() => coordinator.ActiveArbitrationLockCount == 0, TimeSpan.FromSeconds(5));

        // 2) HibernateActive=true 时全部唤醒入口直接守卫拒放
        board.Runtime.SetHibernateState(true, persist: false);
        bool hibWake = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child2.Id,
            ChildTaskTitle = child2.Title,
            EscalationKind = "CHILD_TOOL_FAULT_HANDOFF",
            Summary = "休眠期间事件"
        }, CancellationToken.None);
        Assert.False(hibWake);
        board.Runtime.SetHibernateState(false, persist: false);

        // 3) OnParentEscalationRaised 失败时回滚 _recentDispatches 槽位（相同冻结时间戳下恢复可用后立即可重试成功）
        codex.IsAvailable = false;
        TaskCompletionSource<bool> retryDelivered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        codex.OnSendPrompt = (_, prompt) =>
        {
            if (prompt.Contains("回滚后重试成功", StringComparison.Ordinal))
            {
                retryDelivered.TrySetResult(true);
            }
        };

        ParentEscalationEvent retryEvt = new()
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child2.Id,
            ChildTaskTitle = child2.Title,
            EscalationKind = "CHILD_TOOL_FAULT_HANDOFF",
            CorrelationId = "rollback-corr-1",
            Summary = "回滚后重试成功"
        };
        coordinator.OnParentEscalationRaised(retryEvt);
        // 等待第一次火发失败记录 AdapterUnavailable 事件
        await WaitUntilAsync(
            () => board.GetTaskDetail(parent.Id)!.Events.Any(e => e.Detail?.Contains("AdapterUnavailable", StringComparison.Ordinal) == true),
            TimeSpan.FromSeconds(10));

        // 适配器恢复可用，在相同冻结时间戳下等待后台任务完成 _recentDispatches 槽位回滚后触发成功
        // （若回滚逻辑回归，因 fakeNow 冻结且 debounce=30s，所有重试均会被旧槽位去重并必超时失败）
        codex.IsAvailable = true;
        await WaitUntilAsync(() =>
        {
            if (!retryDelivered.Task.IsCompleted)
            {
                coordinator.OnParentEscalationRaised(retryEvt);
            }

            return retryDelivered.Task.IsCompleted;
        }, TimeSpan.FromSeconds(10));
        Assert.True(await retryDelivered.Task);

        // 4) Dispose 取消挂起中的 DeferredWakeDelayAsync
        TaskCompletionSource<CancellationToken> delayObservedCt = new(TaskCreationOptions.RunContinuationsAsynchronously);
        codex.CurrentRunState = Enum_SessionRunState.Running;
        coordinator.DeferredWakeDelayAsync = async (_, ct) =>
        {
            delayObservedCt.TrySetResult(ct);
            await Task.Delay(Timeout.InfiniteTimeSpan, ct).ConfigureAwait(false);
        };
        fakeNow = fakeNow.AddMinutes(1);
        await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child2.Id,
            ChildTaskTitle = child2.Title,
            EscalationKind = "CHILD_SESSION_IDLE_STALL",
            CorrelationId = "dispose-cancel-1",
            Summary = "等待Dispose取消"
        }, CancellationToken.None);

        CancellationToken observedCt = await delayObservedCt.Task.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.False(observedCt.IsCancellationRequested);
        coordinator.Dispose();
        Assert.True(observedCt.IsCancellationRequested);
    }

    // 行为: TestExecutionQueueService 在 YieldEntryAtStepBoundaryAsync 落盘间隙被取消时不重入队；取消回调在锁外执行不死锁；DisposeAsync 排空运行中任务且不触发工作流取消回调
    [Fact]
    public async Task TestQueue_YieldCancelRace_LockFreeCancel_AndDisposeDrain_AreDeterministic()
    {
        string repoRoot = _temp.CreateSubDirectory("repo-testq");
        BoardProjectConfig cfg = BuildProjectConfig(repoRoot, "repo-testq", Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated);
        cfg.VerifyCommands = ["step-1", "step-2"];
        cfg.MaxConcurrentTestRuns = 1;

        BoardChangeNotifier notifier = new();
        SqliteTaskRepository taskRepo = new(cfg.ResolveDatabasePath(), NullLogger<SqliteTaskRepository>.Instance);
        taskRepo.Initialize();
        TaskBoardService board = new(taskRepo, cfg, notifier);

        // 场景 A：YieldEntryAtStepBoundaryAsync 在 FlushPersistenceAsync 期间被 CancelRunsForTask 取消 -> 必须转 Cancelled 不得重入队
        TaskCompletionSource<bool> yieldFlushEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> releaseYieldFlush = new(TaskCreationOptions.RunContinuationsAsynchronously);
        BlockingYieldTimelineRepository blockingTimelineRepo = new(yieldFlushEntered, releaseYieldFlush);

        ScriptedProcessRunner runnerA = new((cmd, args, ct) =>
        {
            // step-1 完成后立刻置 QueuesPaused=true，迫使在 step-1 -> step-2 边界触发 YieldEntryAtStepBoundaryAsync
            board.Runtime.UpdateRuntimeSettings(dispatchPaused: null, maxConcurrency: null, queuesPaused: true, persist: false);
            return Task.FromResult(new CommandExecutionResult
            {
                ExitCode = 0,
                StandardOutput = "step-1 ok",
                StandardError = string.Empty
            });
        });

        await using (TestExecutionQueueService queueA = new(
            board,
            runnerA,
            notifier,
            NullLogger<TestExecutionQueueService>.Instance,
            timelineRepository: blockingTimelineRepo))
        {
            TaskItem taskA = board.CreateTask(new CreateTaskRequest
            {
                Title = "让步间隙取消测试",
                PublishImmediately = true
            });
            board.TryClaimNextQueuedTask(t => t.Id == taskA.Id);
            board.BindExecutionContext(taskA.Id, "sess-q-a", taskA.Title, null, repoRoot);

            TestRunRecord runA = queueA.EnqueueTaskTestRun(taskA.Id);
            await yieldFlushEntered.Task.WaitAsync(TimeSpan.FromSeconds(5));

            // 在 YieldEntryAtStepBoundaryAsync 落盘屏障中发起取消
            int cancelledCount = queueA.CancelRunsForTask(taskA.Id, "让步边界并发取消");
            Assert.Equal(1, cancelledCount);

            releaseYieldFlush.TrySetResult(true);
            TestRunRecord? finalA = await queueA.WaitForCompletionAsync(runA.RunId, CancellationToken.None).WaitAsync(TimeSpan.FromSeconds(5));
            Assert.NotNull(finalA);
            Assert.Equal(Enum_TestRunStatus.Cancelled, finalA!.Status);
            Assert.Equal(0, queueA.GetSnapshot().QueuedCount);
            Assert.Equal(0, queueA.ActiveCount);
        }

        board.Runtime.UpdateRuntimeSettings(dispatchPaused: null, maxConcurrency: null, queuesPaused: false, persist: false);

        // 场景 B：RunCancellation.Cancel() 在锁外执行，取消回调跨线程访问 queue.ActiveCount 绝不死锁
        TaskCompletionSource<bool> stepStartedB = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> cancelCallbackCompleted = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TestExecutionQueueService? queueBRef = null;
        ScriptedProcessRunner runnerB = new(async (_, _, ct) =>
        {
            TaskCompletionSource<bool> cancelledTcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
            using CancellationTokenRegistration reg = ct.Register(() =>
            {
                // 若 Cancel() 在 _syncRoot 内同步执行，另起线程同步等待 ActiveCount 将死锁
                int active = Task.Run(() => queueBRef!.ActiveCount).GetAwaiter().GetResult();
                Assert.True(active >= 0);
                cancelCallbackCompleted.TrySetResult(true);
                cancelledTcs.TrySetCanceled(ct);
            });
            stepStartedB.TrySetResult(true);
            await cancelledTcs.Task.ConfigureAwait(false);
            return new CommandExecutionResult { ExitCode = 0 };
        });

        await using (TestExecutionQueueService queueB = new(
            board,
            runnerB,
            notifier,
            NullLogger<TestExecutionQueueService>.Instance))
        {
            queueBRef = queueB;
            TaskItem taskB = board.CreateTask(new CreateTaskRequest
            {
                Title = "锁外取消无死锁测试",
                PublishImmediately = true
            });
            board.TryClaimNextQueuedTask(t => t.Id == taskB.Id);
            board.BindExecutionContext(taskB.Id, "sess-q-b", taskB.Title, null, repoRoot);

            TestRunRecord runB = queueB.EnqueueTaskTestRun(taskB.Id);
            await stepStartedB.Task.WaitAsync(TimeSpan.FromSeconds(5));

            await queueB.CancelRunsForTaskAsync(taskB.Id, "验证锁外取消", TimeSpan.FromSeconds(5), CancellationToken.None);
            await cancelCallbackCompleted.Task.WaitAsync(TimeSpan.FromSeconds(5));
            TestRunRecord? finalB = await queueB.WaitForCompletionAsync(runB.RunId, CancellationToken.None).WaitAsync(TimeSpan.FromSeconds(5));
            Assert.Equal(Enum_TestRunStatus.Cancelled, finalB!.Status);
        }

        // 场景 C：DisposeAsync 取消并排空运行中托管测试后再释放持久化通道，且不触发工作流业务取消回调
        TaskCompletionSource<bool> stepStartedC = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> processCancelledC = new(TaskCreationOptions.RunContinuationsAsynchronously);
        ScriptedProcessRunner runnerC = new(async (_, _, ct) =>
        {
            stepStartedC.TrySetResult(true);
            try
            {
                await Task.Delay(Timeout.InfiniteTimeSpan, ct).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
                processCancelledC.TrySetResult(true);
                throw;
            }
            return new CommandExecutionResult { ExitCode = 0 };
        });

        int workflowCancelCallbacks = 0;
        TestExecutionQueueService queueC = new(
            board,
            runnerC,
            notifier,
            NullLogger<TestExecutionQueueService>.Instance);
        queueC.SetWorkflowTestCancelHandler((_, _, _) => Interlocked.Increment(ref workflowCancelCallbacks));

        TaskItem taskC = board.CreateTask(new CreateTaskRequest
        {
            Title = "停机排空测试",
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == taskC.Id);
        board.BindExecutionContext(taskC.Id, "sess-q-c", taskC.Title, null, repoRoot);

        _ = await queueC.EnqueueWorkflowManagedTestRunAsync(taskC.Id);
        await stepStartedC.Task.WaitAsync(TimeSpan.FromSeconds(5));

        await queueC.DisposeAsync();
        Assert.True(await processCancelledC.Task.WaitAsync(TimeSpan.FromSeconds(5)));
        Assert.Equal(0, workflowCancelCallbacks);
        Assert.Equal(0, queueC.ActiveCount);
    }

    // 行为: SessionUsageLedgerCollector 暴露可选覆盖参数与 repoId 隔离键并支持停机取消；BoardRepositoryContext.DisposeAsync 仅释放仓级 ParentEscalationCoordinator 而绝不释放全局单例 DelegatedWorkflowService
    [Fact]
    public async Task UsageCollectorOverridesAndIsolation_AndBoardRepositoryContextDoesNotDisposeGlobalDelegatedService()
    {
        string repoRoot1 = _temp.CreateSubDirectory("repo-ctx-1");
        string repoRoot2 = _temp.CreateSubDirectory("repo-ctx-2");
        string userHome = _temp.CreateSubDirectory("home-ctx-shared");
        SeedReadOnlyWorkflow(userHome, "ro-shared");

        BoardProjectConfig cfg1 = BuildProjectConfig(repoRoot1, "repo-alpha", Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated);
        BoardProjectConfig cfg2 = BuildProjectConfig(repoRoot2, "repo-beta", Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated);

        TaskCompletionSource<bool> alphaBackfillDone = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> betaBackfillDone = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> releaseBackfills = new(TaskCreationOptions.RunContinuationsAsynchronously);
        int backfillCalls = 0;

        BackfillCapableAdapter backfillAdapter = new("backfill-stub", async (sid, ct) =>
        {
            int seq = Interlocked.Increment(ref backfillCalls);
            await releaseBackfills.Task.WaitAsync(ct).ConfigureAwait(false);
            if (seq == 1)
            {
                alphaBackfillDone.TrySetResult(true);
            }
            else if (seq == 2)
            {
                betaBackfillDone.TrySetResult(true);
            }

            return new AdapterSessionUsage
            {
                AdapterName = "backfill-stub",
                Model = "m-1",
                InputTokens = 120,
                OutputTokens = 30,
                Source = "backfill"
            };
        });

        HarnessAdapterRegistry registry = new([backfillAdapter]);
        BoardChangeNotifier notifier = new();
        using DelegatedWorkflowService sharedDelegated = new(
            userHome,
            new DelegatedWorkflowWaitHub(),
            new StubProcessRunner(),
            adapterRegistry: registry);

        BoardRepositoryContext ctx1 = CreateRepoContext(cfg1, notifier, registry, new StubProcessRunner(), sharedDelegated);
        await using BoardRepositoryContext ctx2 = CreateRepoContext(cfg2, notifier, registry, new StubProcessRunner(), sharedDelegated);

        TaskItem t1 = ctx1.BoardService.CreateTask(new CreateTaskRequest { Title = "Repo1 Task", PublishImmediately = true });
        TaskItem t2 = ctx2.BoardService.CreateTask(new CreateTaskRequest { Title = "Repo2 Task", PublishImmediately = true });
        Assert.Equal(t1.Id, t2.Id); // 两仓均从 #1 起步

        // 1) 相同 (taskId, sessionId, phase) 在不同 repoId 下互不碰撞，且无需改静态属性即可用 asyncBackfillInitialDelayOverride=Zero
        await SessionUsageLedgerCollector.TryCollectAndRecordAsync(
            ctx1.TaskLedgerService,
            registry,
            NullLogger.Instance,
            t1.Id,
            backfillAdapter.Name,
            "shared-sid-1",
            "m-1",
            "execution",
            100,
            CancellationToken.None,
            asyncBackfillInitialDelayOverride: TimeSpan.Zero,
            asyncBackfillTimeoutOverride: TimeSpan.FromSeconds(5),
            repoId: ctx1.RepoId,
            backfillShutdownToken: CancellationToken.None);

        await SessionUsageLedgerCollector.TryCollectAndRecordAsync(
            ctx2.TaskLedgerService,
            backfillAdapter,
            NullLogger.Instance,
            t2.Id,
            "shared-sid-1",
            "m-1",
            "execution",
            100,
            CancellationToken.None,
            asyncBackfillInitialDelayOverride: TimeSpan.Zero,
            asyncBackfillTimeoutOverride: TimeSpan.FromSeconds(5),
            repoId: ctx2.RepoId,
            backfillShutdownToken: CancellationToken.None);

        releaseBackfills.TrySetResult(true);
        await Task.WhenAll(alphaBackfillDone.Task, betaBackfillDone.Task).WaitAsync(TimeSpan.FromSeconds(5));
        await WaitUntilAsync(
            () => ctx1.TaskLedgerService.GetTaskLedger(t1.Id).Sum(e => e.InputTokens) == 120 &&
                  ctx2.TaskLedgerService.GetTaskLedger(t2.Id).Sum(e => e.InputTokens) == 120,
            TimeSpan.FromSeconds(5));

        // 2) backfillShutdownToken 已取消时不调度后台回填
        using CancellationTokenSource shutdownCts = new();
        shutdownCts.Cancel();
        int beforeCancelledCalls = Volatile.Read(ref backfillCalls);
        await SessionUsageLedgerCollector.TryCollectAndRecordAsync(
            ctx2.TaskLedgerService,
            backfillAdapter,
            NullLogger.Instance,
            t2.Id,
            "cancelled-sid",
            "m-1",
            "review",
            50,
            CancellationToken.None,
            asyncBackfillInitialDelayOverride: TimeSpan.Zero,
            repoId: ctx2.RepoId,
            backfillShutdownToken: shutdownCts.Token);
        Assert.Equal(beforeCancelledCalls, Volatile.Read(ref backfillCalls));

        // 3) 卸载 ctx1 时释放其自有的 ParentEscalationCoordinator，但绝不释放共享单例 DelegatedWorkflowService
        ParentEscalationCoordinator ctx1Escalation = ctx1.ParentEscalationCoordinator;
        await ctx1.DisposeAsync();

        bool wakeAfterDispose = await ctx1Escalation.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = 0,
            ChildTaskId = t1.Id,
            ChildTaskTitle = t1.Title,
            EscalationKind = "CHILD_FAILED"
        }, CancellationToken.None);
        Assert.False(wakeAfterDispose);

        // 全局单例 DelegatedWorkflowService 仍可正常启动委派（其 _roWorktreeGate 未被误释放）
        DelegatedWorkflowOperationResult afterCtx1Dispose = await sharedDelegated.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-shared",
            RepoRoot = repoRoot2,
            AdapterName = backfillAdapter.Name
        });
        Assert.True(afterCtx1Dispose.Succeeded);
    }

    private static BoardProjectConfig BuildProjectConfig(
        string repoRoot,
        string repoId,
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string dataDir = Path.Combine(repoRoot, ".agentboard-data");
        Directory.CreateDirectory(dataDir);
        return new BoardProjectConfig
        {
            RepositoryId = repoId,
            RepositoryName = repoId,
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            VcsKind = vcsKind,
            WorkspaceIsolationMode = isolationMode,
            DefaultAdapter = AdapterConsts.ADAPTER_PASEO
        };
    }

    private static BoardRepositoryContext CreateRepoContext(
        BoardProjectConfig cfg,
        BoardChangeNotifier notifier,
        HarnessAdapterRegistry registry,
        IProcessRunner processRunner,
        DelegatedWorkflowService? delegatedWorkflowService = null)
    {
        RegisteredRepositoryEntry entry = new()
        {
            Id = cfg.RepositoryId,
            Name = cfg.RepositoryName,
            Path = cfg.RepositoryRoot
        };
        return new BoardRepositoryContext(
            entry,
            cfg,
            notifier,
            registry,
            processRunner,
            performancePlanService: null,
            loggerFactory: NullLoggerFactory.Instance,
            delegatedWorkflowService: delegatedWorkflowService);
    }

    private (BoardProjectConfig Config, TaskBoardService Board, TaskMessageService Messages, TaskGovernanceService Governance, CollaborationWaitHub CollabHub, SessionWakeHub WakeHub)
        CreateCoreStack(string name)
    {
        string repoRoot = _temp.CreateSubDirectory(name);
        BoardProjectConfig cfg = BuildProjectConfig(repoRoot, name, Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated);
        BoardChangeNotifier notifier = new();
        SqliteTaskRepository taskRepo = new(cfg.ResolveDatabasePath(), NullLogger<SqliteTaskRepository>.Instance);
        taskRepo.Initialize();
        SqliteTaskMessageRepository msgRepo = new(cfg.ResolveDatabasePath(), taskRepo);
        TaskMessageService msg = new(taskRepo, msgRepo, notifier);
        SqliteTaskGovernanceRepository govRepo = new(taskRepo, NullLogger<SqliteTaskGovernanceRepository>.Instance);
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(cfg.ResolveDatabasePath(), taskRepo), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier, msg, logger: NullLogger<TaskGovernanceService>.Instance);
        TaskBoardService board = new(taskRepo, cfg, notifier, messageService: msg, attachmentService: att, storageService: storage, governanceService: gov);
        CollaborationWaitHub collabHub = new(board, msg, notifier);
        SessionWakeHub wakeHub = new(notifier);
        return (cfg, board, msg, gov, collabHub, wakeHub);
    }

    private static void SeedReadOnlyWorkflow(string userHome, string workflowId, string? yamlContent = null)
    {
        string dir = Path.Combine(userHome, "workflows");
        Directory.CreateDirectory(dir);
        string yaml = yamlContent ?? $$"""
            schemaVersion: 1
            id: {{workflowId}}
            kind: workflow
            name: Read-only Delegated Test ({{workflowId}})
            entry: explore
            steps:
              - id: explore
                kind: agent
                workspace: read_only
                prompt: "Read only exploration"
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """;
        File.WriteAllText(Path.Combine(dir, $"{workflowId}.yaml"), yaml, new UTF8Encoding(false));
    }

    private static async Task WaitUntilAsync(Func<bool> predicate, TimeSpan timeout)
    {
        DateTimeOffset deadline = DateTimeOffset.UtcNow + timeout;
        while (DateTimeOffset.UtcNow < deadline)
        {
            if (predicate())
            {
                return;
            }

            await Task.Delay(20).ConfigureAwait(false);
        }

        Assert.True(predicate(), $"等待条件在 {timeout.TotalSeconds:0.#}s 内未满足。");
    }

    private sealed class RecordingManagedAdapter : IHarnessAdapter
    {
        private int _seq;
        public RecordingManagedAdapter(string name, bool supportsResume, bool supportsLiveSteering)
        {
            Name = name;
            Capabilities = new HarnessCapabilities
            {
                DisplayName = name,
                SupportsSessionResume = supportsResume,
                SupportsLiveSteering = supportsLiveSteering,
                SupportsInterruptWithoutArchive = false,
                PromptProfile = HarnessPromptProfile.Generic
            };
        }

        public string Name { get; }
        public bool IsAvailable { get; set; } = true;
        public string StatusSummary => IsAvailable ? "ok" : "unavailable";
        public HarnessCapabilities Capabilities { get; }
        public Enum_SessionRunState CurrentRunState { get; set; } = Enum_SessionRunState.Idle;

        public List<string> LaunchedSessions { get; } = [];
        public List<(string SessionId, string Prompt)> SentPrompts { get; } = [];
        public List<(string SessionId, string Prompt)> SentLiveSteering { get; } = [];
        public List<string> CancelledSessions { get; } = [];

        public Action<AdapterLaunchRequest, CancellationToken>? OnLaunchSession { get; set; }
        public Action<string, string>? OnSendPrompt { get; set; }
        public Func<string, string, CancellationToken, Task<bool>>? OnSendPromptAsync { get; set; }
        public Action<string>? OnCancelSession { get; set; }

        public string BuildSessionOpenHint(string sessionId) => sessionId;

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            OnLaunchSession?.Invoke(request, cancellationToken);
            string sid = $"{Name}-sess-{Interlocked.Increment(ref _seq)}";
            lock (LaunchedSessions)
            {
                LaunchedSessions.Add(sid);
            }
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = sid,
                SessionTitle = request.SessionTitle
            });
        }

        public async Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            lock (SentPrompts)
            {
                SentPrompts.Add((sessionId, prompt));
            }
            if (OnSendPromptAsync is not null)
            {
                return await OnSendPromptAsync(sessionId, prompt, cancellationToken).ConfigureAwait(false);
            }
            OnSendPrompt?.Invoke(sessionId, prompt);
            return true;
        }

        public Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken = default)
        {
            lock (SentLiveSteering)
            {
                SentLiveSteering.Add((sessionId, prompt));
            }
            OnSendPrompt?.Invoke(sessionId, prompt);
            return Task.FromResult(true);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = CurrentRunState });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            lock (CancelledSessions)
            {
                CancelledSessions.Add(sessionId);
            }
            OnCancelSession?.Invoke(sessionId);
            return Task.FromResult(true);
        }

        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken) =>
            Task.FromResult(true);
    }

    private sealed class BackfillCapableAdapter(
        string name,
        Func<string, CancellationToken, Task<AdapterSessionUsage?>> onWaitExitUsage) : IHarnessAdapter
    {
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public HarnessCapabilities Capabilities { get; } = new()
        {
            DisplayName = name,
            SupportsSessionResume = true,
            SupportsLiveSteering = true
        };

        public string BuildSessionOpenHint(string sessionId) => sessionId;
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = $"{name}-launched-1", SessionTitle = request.SessionTitle });
        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken) =>
            Task.FromResult(true);
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);
        public Task<AdapterSessionUsage?> GetSessionUsageAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult<AdapterSessionUsage?>(null);
        public Task<AdapterSessionUsage?> WaitForSessionExitAndUsageAsync(string sessionId, CancellationToken cancellationToken) =>
            onWaitExitUsage(sessionId, cancellationToken);
    }

    private sealed class StubProcessRunner : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty, StandardError = string.Empty });

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            ProcessExecutionOptions? options,
            CancellationToken cancellationToken)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty, StandardError = string.Empty });

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty, StandardError = string.Empty });
    }

    private sealed class ScriptedProcessRunner(
        Func<string, IReadOnlyList<string>, CancellationToken, Task<CommandExecutionResult>> handler) : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => handler(fileName, arguments, cancellationToken);

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            ProcessExecutionOptions? options,
            CancellationToken cancellationToken)
            => handler(fileName, arguments, cancellationToken);

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => handler("shell", [shellCommand], cancellationToken);
    }

    private sealed class BlockingGitProcessRunner(
        TaskCompletionSource<bool> enteredProbe,
        TaskCompletionSource<bool> allowProceed) : IProcessRunner
    {
        private int _armed;

        public void ArmBlockOnce() => Interlocked.Exchange(ref _armed, 1);

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => RunAsync(fileName, arguments, workingDirectory, timeout, options: null, cancellationToken);

        public async Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            ProcessExecutionOptions? options,
            CancellationToken cancellationToken)
        {
            if (arguments.Count >= 2 &&
                string.Equals(arguments[0], "rev-parse", StringComparison.OrdinalIgnoreCase) &&
                Interlocked.Exchange(ref _armed, 0) == 1)
            {
                enteredProbe.TrySetResult(true);
                await allowProceed.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
            }

            // 返回 unborn HEAD 失败，使 allowDirtyInPlace 顺利进入步骤 6 事务复核
            return new CommandExecutionResult
            {
                ExitCode = 1,
                StandardOutput = string.Empty,
                StandardError = "unborn head"
            };
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty, StandardError = string.Empty });
    }

    private sealed class BlockingYieldTimelineRepository(
        TaskCompletionSource<bool> enteredYieldCompleted,
        TaskCompletionSource<bool> releaseYieldCompleted) : ITaskTimelineRepository
    {
        public IReadOnlyList<TaskStageSpan> GetSpansForTask(long taskId) => [];
        public IReadOnlyList<TaskStageSpan> GetAllSpans() => [];
        public IReadOnlyList<TaskStageSpan> GetSpansOverlappingWindow(DateTimeOffset fromUtc, DateTimeOffset toUtc) => [];
        public IReadOnlyDictionary<long, DateTimeOffset> GetCurrentStageStartedAtByTask() => new Dictionary<long, DateTimeOffset>();
        public void RecordTestRunEnqueued(string runId, long taskId, Enum_TestRunKind kind, string verifyPreset, DateTimeOffset enqueuedAtUtc) { }
        public void RecordTestRunStarted(string runId, long taskId, Enum_TestRunKind kind, string verifyPreset, DateTimeOffset startedAtUtc) { }

        public void RecordTestRunCompleted(string runId, Enum_TestRunStatus status, DateTimeOffset endedAtUtc)
        {
            if (status == Enum_TestRunStatus.Yielded)
            {
                enteredYieldCompleted.TrySetResult(true);
                releaseYieldCompleted.Task.Wait(TimeSpan.FromSeconds(5));
            }
        }

        public IReadOnlyList<TestRunSpan> GetAllTestRunSpans() => [];
        public IReadOnlyList<TestRunSpan> GetTestRunSpansOverlappingWindow(DateTimeOffset fromUtc, DateTimeOffset toUtc) => [];
    }
}
