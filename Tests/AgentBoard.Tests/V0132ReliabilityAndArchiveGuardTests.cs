using System.Collections.Concurrent;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// v0.13.2 可靠性、归档边界保护、单实例锁、事件唤醒与适配器预检回归测试。
/// </summary>
public sealed class V0132ReliabilityAndArchiveGuardTests : IDisposable
{
    private readonly TempDirectoryScope _temp = new("ab-v0132-guard");

    public void Dispose()
    {
        _temp.Dispose();
    }

    // 行为: ServerInstanceLock 对同一 (userHome, port) 强制 OS 独占文件锁，阻止重复进程抢开 SQLite；释放后允许重新获取
    [Fact]
    public void ServerInstanceLock_ExclusivePerPort_BlocksDuplicateAndReleasesOnDispose()
    {
        string userHome = _temp.CreateSubDirectory("lock-home");

        Assert.True(ServerInstanceLock.TryAcquire(userHome, 38123, out ServerInstanceLock? first, out string? owner1, out string lockPath));
        Assert.NotNull(first);
        Assert.Null(owner1);
        Assert.True(File.Exists(lockPath));

        Assert.False(ServerInstanceLock.TryAcquire(userHome, 38123, out ServerInstanceLock? second, out string? owner2, out _));
        Assert.Null(second);
        Assert.False(string.IsNullOrWhiteSpace(owner2));
        Assert.Contains("port=38123", owner2!, StringComparison.Ordinal);

        // 不同端口互不阻塞
        Assert.True(ServerInstanceLock.TryAcquire(userHome, 38124, out ServerInstanceLock? otherPort, out _, out _));
        Assert.NotNull(otherPort);
        otherPort!.Dispose();

        // 释放后可再次获取
        first!.Dispose();
        Assert.True(ServerInstanceLock.TryAcquire(userHome, 38123, out ServerInstanceLock? reacquired, out _, out _));
        Assert.NotNull(reacquired);
        reacquired!.Dispose();
    }

    // 行为: SessionWakeHub.WaitForDispatchAsync 在等待期间工单进入 Done/Failed 时会通过 BoardChangeNotifier 立即复核退出，不再永久卡死
    [Fact]
    public async Task SessionWakeHub_WaitForDispatch_WakesImmediatelyWhenTaskReachesTerminalState()
    {
        BoardChangeNotifier notifier = new();
        SessionWakeHub wakeHub = new(notifier);
        Enum_TaskStatus currentStatus = Enum_TaskStatus.Queued;

        Task<SessionWakeSignal> waitTask = wakeHub.WaitForDispatchAsync(
            taskId: 42,
            cancellationToken: CancellationToken.None,
            probeImmediateState: () => currentStatus == Enum_TaskStatus.Done
                ? new SessionWakeSignal { Outcome = "CANCELLED", TaskId = 42, Reason = "工单 #42 已完成" }
                : null);

        await TestAsyncWaitHelper.WaitUntilAsync(
            () => wakeHub.HasActiveWaiter(42),
            failureMessage: "等待者未注册到 SessionWakeHub");

        currentStatus = Enum_TaskStatus.Done;
        notifier.NotifyChanged("task_done:42");

        SessionWakeSignal signal = await waitTask.WaitAsync(TimeSpan.FromSeconds(10));
        Assert.Equal("CANCELLED", signal.Outcome);
        Assert.Equal(42, signal.TaskId);
        Assert.Contains("已完成", signal.Reason, StringComparison.Ordinal);
        Assert.False(wakeHub.HasActiveWaiter(42));
    }

    // 行为: 归档工单（含父子单树）时，所有非 AgentBoard 拉起的外部/绑定/设计/发起会话在全 5 大 Harness 下均严禁被归档，仅归档 AgentBoard 拉起的施工会话
    [Theory]
    [InlineData(AdapterConsts.ADAPTER_ANTIGRAVITY)]
    [InlineData(AdapterConsts.ADAPTER_PASEO)]
    [InlineData(AdapterConsts.ADAPTER_CLAUDE_CODE)]
    [InlineData(AdapterConsts.ADAPTER_CODEX)]
    [InlineData("dsh-remote")]
    public async Task TaskSessionArchiveService_NeverArchivesExternalBoundOrCreatorSessions_AcrossAllFiveHarnesses(string adapterName)
    {
        RecordingArchiveAdapter adapter = new(adapterName);
        await using BoardRepositoryContext ctx = CreateRepoContext($"archive-{adapterName}", adapterName, [adapter]);

        // 1) 父单：外部发起者 + bind-wait 绑定会话 + SourceDesign 会话 + AgentBoard 拉起的仲裁会话
        TaskItem parent = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "父单：外部会话保护校验",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = adapterName,
            CreatorSessionId = "sess-creator-human",
            CreatorAdapterName = adapterName,
            PublishImmediately = true
        });
        ctx.BoardService.BindWaitingSession(parent.Id, "sess-bound-lead", adapterName);
        ctx.BoardService.RegisterAssociatedSession(parent.Id, "sess-source-design", adapterName: adapterName, purpose: "SourceDesign");
        ctx.BoardService.RegisterAssociatedSession(parent.Id, "sess-agentboard-arb", adapterName: adapterName, purpose: "Arbitration");

        // 2) 子单：由 AgentBoard 拉起的施工会话（应被归档），但 CreatorSessionId 是外部主管（不得被归档）
        TaskItem child = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "子单：AgentBoard 拉起施工会话",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = adapterName,
            CreatorSessionId = "sess-creator-human",
            CreatorAdapterName = adapterName,
            PublishImmediately = true
        });
        ctx.BoardService.BindExecutionContext(child.Id, "sess-agentboard-worker", "worker", null, null, adapterName, "default");

        // 3) 外部追踪工单（ExternalSession）：主会话绝不能被归档
        TaskItem extTask = ctx.BoardService.AttachExistingSession(
            new AttachSessionTaskRequest
            {
                SessionId = "sess-attached-external",
                AdapterName = adapterName,
                Title = "外部追踪会话"
            },
            "外部追踪会话",
            baselineCommitHash: null);

        await ctx.Coordinator.ArchiveTaskAsync(parent.Id, archived: true, includeSubtasks: true, CancellationToken.None, syncSessionsInBackground: false);
        await ctx.Coordinator.ArchiveTaskAsync(extTask.Id, archived: true, includeSubtasks: false, CancellationToken.None, syncSessionsInBackground: false);

        Assert.Contains("sess-agentboard-arb", adapter.ArchivedSessionIds);
        Assert.Contains("sess-agentboard-worker", adapter.ArchivedSessionIds);
        Assert.DoesNotContain("sess-creator-human", adapter.ArchivedSessionIds);
        Assert.DoesNotContain("sess-bound-lead", adapter.ArchivedSessionIds);
        Assert.DoesNotContain("sess-source-design", adapter.ArchivedSessionIds);
        Assert.DoesNotContain("sess-attached-external", adapter.ArchivedSessionIds);
    }

    // 行为: 父单未绑定会话或其适配器不可用时，ResolveOrchestratorSession 回退到子单自身健康在线的 CreatorSessionId，不静默失联
    [Fact]
    public async Task ParentEscalationCoordinator_ResolveOrchestratorSession_FallsBackToChildCreatorWhenParentAdapterUnavailable()
    {
        RecordingArchiveAdapter brokenAg = new("antigravity", isAvailable: false, supportsResume: true, supportsLiveSteering: true);
        RecordingArchiveAdapter onlinePaseo = new("paseo", isAvailable: true, supportsResume: true, supportsLiveSteering: true);
        await using BoardRepositoryContext ctx = CreateRepoContext("escalate-fallback", "paseo", [brokenAg, onlinePaseo]);

        TaskItem parent = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "父单（绑定了离线适配器）",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "antigravity",
            CreatorSessionId = "ag-offline-sess",
            CreatorAdapterName = "antigravity",
            PublishImmediately = true
        });
        TaskItem child = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "子单（由在线 Paseo 会话创建）",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "antigravity",
            CreatorSessionId = "paseo-online-creator",
            CreatorAdapterName = "paseo",
            PublishImmediately = true
        });

        OrchestratorSessionResolution? resolved = ctx.ParentEscalationCoordinator.ResolveOrchestratorSession(child);
        Assert.NotNull(resolved);
        Assert.Equal("paseo-online-creator", resolved!.SessionId);
        Assert.Equal("paseo", resolved.AdapterName);
        Assert.Equal("TaskCreator", resolved.SourceKind);
        Assert.Equal(parent.Id, resolved.ParentTaskId);
    }

    // 行为: 顶层独立工单由子工作会话合入完成后自动通过 ROOT_TASK_COMPLETED 唤醒 CreatorSessionId
    [Fact]
    public async Task TaskBoardService_RootTaskMerged_NotifiesCreatorSessionViaEventBus()
    {
        RecordingArchiveAdapter paseo = new("paseo", isAvailable: true, supportsResume: true, supportsLiveSteering: true);
        await using BoardRepositoryContext ctx = CreateRepoContext("root-complete-wake", "paseo", [paseo]);
        ctx.Config.OrchestratorEventDebounceSeconds = 0;

        TaskItem rootTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "顶层独立工单",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "paseo",
            CreatorSessionId = "designer-main-session",
            CreatorAdapterName = "paseo",
            PublishImmediately = true
        });
        ctx.BoardService.TryClaimNextQueuedTask();
        ctx.BoardService.BindExecutionContext(rootTask.Id, "worker-separate-session", "worker", null, null, "paseo", "default");
        ctx.BoardService.MarkMergeSucceeded(rootTask.Id, "abc1234567890", detail: "合并成功");

        await TestAsyncWaitHelper.WaitUntilAsync(
            () => paseo.SentPrompts.Any(p => p.SessionId == "designer-main-session"),
            failureMessage: "顶层独立工单合入完成后未自动唤醒 CreatorSessionId");

        (string sid, string prompt) = paseo.SentPrompts.First(p => p.SessionId == "designer-main-session");
        Assert.Equal("designer-main-session", sid);
        Assert.Contains("ROOT_TASK_COMPLETED", prompt, StringComparison.Ordinal);
        Assert.Contains($"#{rootTask.Id}", prompt, StringComparison.Ordinal);
    }

    // 行为: 创建/发布工单前适配器预检在目标离线或与创建者环境不一致且未显式指定时返回清晰告警，匹配且在线时返回 null
    [Fact]
    public void BoardApiEndpoints_BuildAdapterPreflightWarning_ReportsOfflineAndMismatch()
    {
        RecordingArchiveAdapter offlineAg = new("antigravity", isAvailable: false);
        RecordingArchiveAdapter onlinePaseo = new("paseo", isAvailable: true);
        HarnessAdapterRegistry registry = new([offlineAg, onlinePaseo]);

        TaskItem offlineTask = new() { Id = 10, AdapterName = "antigravity", ExecutionMode = Enum_ExecutionMode.AutoImplement };
        string? offlineWarn = BoardApiEndpoints.BuildAdapterPreflightWarning(registry, offlineTask, explicitAdapterName: null, creatorAdapterName: "paseo");
        Assert.NotNull(offlineWarn);
        Assert.Contains("离线/不可用", offlineWarn!, StringComparison.Ordinal);
        Assert.Contains("paseo", offlineWarn!, StringComparison.Ordinal);

        TaskItem mismatchTask = new() { Id = 11, AdapterName = "paseo", ExecutionMode = Enum_ExecutionMode.AutoImplement };
        string? mismatchWarn = BoardApiEndpoints.BuildAdapterPreflightWarning(registry, mismatchTask, explicitAdapterName: null, creatorAdapterName: "codex");
        Assert.NotNull(mismatchWarn);
        Assert.Contains("codex", mismatchWarn!, StringComparison.Ordinal);

        Assert.Null(BoardApiEndpoints.BuildAdapterPreflightWarning(registry, mismatchTask, explicitAdapterName: "paseo", creatorAdapterName: "codex"));
        Assert.Null(BoardApiEndpoints.BuildAdapterPreflightWarning(registry, mismatchTask, explicitAdapterName: null, creatorAdapterName: "paseo"));
    }

    // 行为: WakeBoundSession 父单在无长轮询 wait-dispatch 客户端但绑定了支持续跑的适配器会话时，自动通过适配器原地直唤派发
    [Fact]
    public async Task TaskExecutionCoordinator_WakeBoundSession_AutoDispatchesViaDirectAdapterWake()
    {
        RecordingArchiveAdapter paseo = new("paseo", isAvailable: true, supportsResume: true, supportsLiveSteering: true);
        await using BoardRepositoryContext ctx = CreateRepoContext("wake-bound-direct", "paseo", [paseo]);

        TaskItem parent = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "父单：全子单终态原地直唤",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo",
            PublishImmediately = true
        });
        ctx.BoardService.BindWaitingSession(parent.Id, "paseo-lead-001", "paseo");

        // 无任何 agentboard wait task 长轮询客户端，仅凭 CanDispatchTask + TryDirectWakeBoundSessionAsync 即可自动认领并直唤
        Assert.False(ctx.WakeHub.HasActiveWaiter(parent.Id));
        Assert.True(ctx.Coordinator.CanDispatchTask(ctx.BoardService.GetTaskDetail(parent.Id)!.Task));

        TaskItem? claimed = ctx.BoardService.TryClaimNextQueuedTask(ctx.Coordinator.CanDispatchTask);
        Assert.NotNull(claimed);
        Assert.Equal(parent.Id, claimed!.Id);

        await ctx.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        await TestAsyncWaitHelper.WaitUntilAsync(
            () => paseo.SentPrompts.Any(p => p.SessionId == "paseo-lead-001"),
            failureMessage: "WakeBoundSession 父单未通过适配器原地直唤触发");

        TaskItem? updated = ctx.BoardService.GetTaskDetail(parent.Id)?.Task;
        Assert.NotNull(updated);
        Assert.Equal(Enum_TaskStatus.Planning, updated!.Status);
    }

    // 行为: wf retry-step 允许恢复孤立 WaitingMerge（Task != MergeQueued），同时拒绝真正已入合入队列的 WaitingMerge
    [Fact]
    public async Task WorkflowCoordinator_RetryStep_RecoversOrphanedWaitingMerge_AndRejectsActiveMergeQueued()
    {
        RecordingArchiveAdapter paseo = new("paseo", isAvailable: true, supportsResume: true, supportsLiveSteering: true);
        await using BoardRepositoryContext ctx = CreateRepoContext("wf-orphan-merge", "paseo", [paseo]);

        string wfDir = Path.Combine(ctx.Config.RepositoryRoot, ".agentboard", "workflows");
        Directory.CreateDirectory(wfDir);
        string yaml = """
            schemaVersion: 1
            id: orphan-merge-test
            name: Orphan Merge Test
            kind: workflow
            entry: prep
            steps:
              - id: prep
                kind: agent
                prompt: "prepare"
                next: deliver
              - id: deliver
                kind: deliver
                mode: complete
            """;
        File.WriteAllText(Path.Combine(wfDir, "orphan-merge-test.yaml"), yaml);

        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "孤立 WaitingMerge 恢复校验",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:orphan-merge-test",
            AdapterName = "paseo",
            CreatorSessionId = "orch-lead-sess",
            CreatorAdapterName = "paseo",
            PublishImmediately = true
        }, out string? orchToken);
        OrchestratorCallerIdentity caller = new(
            CallerSessionId: "orch-lead-sess",
            OrchestratorToken: orchToken,
            CallerAdapterName: "paseo");
        TaskItem? claimed = ctx.BoardService.TryClaimNextQueuedTask();
        Assert.NotNull(claimed);

        WorkflowTaskOperationResult started = await ctx.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimed!, CancellationToken.None);
        Assert.True(started.Succeeded, string.Join("; ", started.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        string runId = started.Run!.RunId;

        // 将工作流与当前执行记录模拟置为卡在 deliver 的 WaitingMerge（类似 5s HTTP 超时中断场景）
        WorkflowRunRecord run = ctx.WorkflowRunRepository.GetRun(runId)!;
        DateTimeOffset now = DateTimeOffset.UtcNow;
        WorkflowStepExecutionRecord deliverExec = new()
        {
            ExecutionId = "exec_orphan_deliver",
            RunId = runId,
            Sequence = 2,
            StepId = "deliver",
            StepKind = WorkflowStepKind.Deliver,
            Status = WorkflowStepExecutionStatus.WaitingMerge,
            StartedAtUtc = now
        };
        ctx.WorkflowRunRepository.InsertStepExecution(deliverExec);
        run.Status = WorkflowRunStatus.WaitingMerge;
        run.CurrentStepId = "deliver";
        run.CurrentExecutionId = deliverExec.ExecutionId;
        run.UpdatedAtUtc = now;
        ctx.WorkflowRunRepository.UpdateRun(run);

        // 1) 当工单真的在 MergeQueued 时，必须拒绝 retry-step
        ctx.BoardService.MarkSubmittedForMerge(task.Id, "模拟已入合入队列", allowWorkflowEngineCaller: true);
        WorkflowTaskOperationResult blockedRes = await ctx.WorkflowCoordinator.RetryStepAsync(
            runId,
            new WorkflowRetryStepRequest { StepId = "deliver", Reason = "测试活跃合入保护", Caller = caller },
            CancellationToken.None);
        Assert.False(blockedRes.Succeeded);
        Assert.Contains(blockedRes.Diagnostics, d => d.Code == "RETRY_STEP_INVALID_STATUS");

        // 2) 当工单未在 MergeQueued（Running 孤立 WaitingMerge）时，允许精准重试并驱动 deliver(complete) 完单
        ctx.BoardService.MarkMergeRetryNeededWithOutcome(
            task.Id,
            "回退到 Running 模拟孤立 WaitingMerge",
            null,
            Enum_MergeFailureKind.VerifyFailed,
            null);
        WorkflowTaskOperationResult recovered = await ctx.WorkflowCoordinator.RetryStepAsync(
            runId,
            new WorkflowRetryStepRequest { StepId = "deliver", Reason = "恢复孤立 WaitingMerge", Caller = caller },
            CancellationToken.None);
        Assert.True(recovered.Succeeded, string.Join("; ", recovered.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));

        await TestAsyncWaitHelper.WaitUntilAsync(
            () => ctx.BoardService.GetTaskDetail(task.Id)?.Task.Status == Enum_TaskStatus.Done,
            failureMessage: "孤立 WaitingMerge 经 wf retry-step 恢复后未完成交付");
    }

    private BoardRepositoryContext CreateRepoContext(
        string name,
        string defaultAdapter,
        IReadOnlyList<IHarnessAdapter> adapters)
    {
        string repoRoot = _temp.CreateSubDirectory(name);
        string dataDir = Path.Combine(repoRoot, ".agentboard-data");
        Directory.CreateDirectory(dataDir);
        BoardProjectConfig cfg = new()
        {
            RepositoryId = name,
            RepositoryName = name,
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            DefaultAdapter = defaultAdapter,
            DefaultModel = "default"
        };
        RegisteredRepositoryEntry entry = new()
        {
            Id = cfg.RepositoryId,
            Name = cfg.RepositoryName,
            Path = cfg.RepositoryRoot
        };
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new(adapters);
        return new BoardRepositoryContext(
            entry,
            cfg,
            notifier,
            registry,
            new ProcessRunner(),
            performancePlanService: null,
            loggerFactory: NullLoggerFactory.Instance);
    }

    private sealed class RecordingArchiveAdapter : IHarnessAdapter
    {
        public RecordingArchiveAdapter(
            string name,
            bool isAvailable = true,
            bool supportsResume = true,
            bool supportsLiveSteering = true)
        {
            Name = name;
            IsAvailable = isAvailable;
            Capabilities = new HarnessCapabilities
            {
                SupportsSessionResume = supportsResume,
                SupportsLiveSteering = supportsLiveSteering,
                SupportsLiveProbe = true
            };
        }

        public string Name { get; }
        public bool IsAvailable { get; }
        public string StatusSummary => IsAvailable ? "Online" : "Offline";
        public HarnessCapabilities Capabilities { get; }

        public ConcurrentBag<string> ArchivedSessionIds { get; } = [];
        public ConcurrentQueue<(string SessionId, string Prompt)> SentPrompts { get; } = new();

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"launched-{Guid.NewGuid():N}"[..16],
                SessionTitle = request.SessionTitle,
                OpenHint = "test"
            });

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            SentPrompts.Enqueue((sessionId, prompt));
            return Task.FromResult(true);
        }

        public Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken = default)
        {
            SentPrompts.Enqueue((sessionId, prompt));
            return Task.FromResult(true);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Idle,
                Summary = "Idle"
            });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
        {
            if (archived)
            {
                ArchivedSessionIds.Add(sessionId);
            }
            return Task.FromResult(true);
        }

        public string BuildSessionOpenHint(string sessionId) => $"{Name}:{sessionId}";
    }
}
