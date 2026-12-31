using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class SessionRecoveryAndTokenOptTests : IDisposable
{
    private readonly string _tempDir;
    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier = new();
    private readonly SqliteTaskRepository _taskRepo;
    private readonly SqliteTaskMessageRepository _messageRepo;
    private readonly TaskMessageService _messageService;
    private readonly TaskBoardService _boardService;
    private readonly MergeWaitHub _mergeWaitHub;
    private readonly SessionWakeHub _wakeHub;
    private readonly CollaborationWaitHub _collabWaitHub;
    private readonly TestExecutionQueueService _testQueueService;
    private readonly FakeRecoveryAdapter _adapter = new();
    private readonly FakeRecoveryVcsProvider _gitManager = new();
    private readonly TaskExecutionCoordinator _coordinator;
    private readonly ExternalSessionMonitorBackgroundService _monitor;
    private readonly BoardMcpToolDispatcher _mcp;

    public SessionRecoveryAndTokenOptTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardRecoveryOptTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
        _gitManager.OverrideRoot = _tempDir;
        string dbPath = Path.Combine(_tempDir, "board.db");

        _config = new BoardProjectConfig
        {
            RepositoryName = "RecoveryOptTest",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            BaseBranch = "main",
            MaxConcurrency = 4,
            MaxMergeRetries = 2,
            DispatchWorktreeTimeoutSeconds = 5,
            DispatchLaunchTimeoutSeconds = 5,
            OrphanDispatchGraceSeconds = 30
        };

        _taskRepo = new SqliteTaskRepository(dbPath);
        _taskRepo.Initialize();
        _messageRepo = new SqliteTaskMessageRepository(dbPath);
        _messageService = new TaskMessageService(_taskRepo, _messageRepo, _notifier);
        _boardService = new TaskBoardService(_taskRepo, _config, _notifier, messageService: _messageService);
        _mergeWaitHub = new MergeWaitHub(_boardService, _notifier);
        _wakeHub = new SessionWakeHub(_notifier);
        _collabWaitHub = new CollaborationWaitHub(_boardService, _messageService, _notifier);
        _testQueueService = new TestExecutionQueueService(
            _boardService,
            new ProcessRunner(),
            _notifier,
            NullLogger<TestExecutionQueueService>.Instance);

        HarnessAdapterRegistry registry = new([_adapter]);
        _coordinator = new TaskExecutionCoordinator(
            _boardService,
            registry,
            _wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            _gitManager,
            collaborationWaitHub: _collabWaitHub,
            mergeWaitHub: _mergeWaitHub,
            messageService: _messageService);

        _monitor = new ExternalSessionMonitorBackgroundService(
            _boardService,
            _coordinator,
            _collabWaitHub,
            _mergeWaitHub,
            _testQueueService,
            NullLogger<ExternalSessionMonitorBackgroundService>.Instance,
            _gitManager,
            _wakeHub);

        _mcp = new BoardMcpToolDispatcher(
            _boardService,
            _coordinator,
            registry,
            _wakeHub,
            messageService: _messageService,
            collabWaitHub: _collabWaitHub,
            mergeWaitHub: _mergeWaitHub);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempDir))
            {
                Directory.Delete(_tempDir, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录句柄延迟释放。
        }
    }

    // 行为: AgentBoard/启动自检自动将无会话Running与Planning工单退回排队或阻塞，且不误伤外部会话
    [Fact]
    public void StartupRecovery_RequeuesOrphanRunningAndPlanningTasks_WithoutTouchingExternalOrBoundSessions()
    {
        TaskItem orphanRun = _boardService.CreateTask(new CreateTaskRequest { Title = "无会话运行单", PublishImmediately = true });
        _boardService.TryClaimNextQueuedTask(_ => true);
        TaskItem orphanPlan = _boardService.CreateTask(new CreateTaskRequest { Title = "无会话规划单", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });
        _boardService.TryClaimNextQueuedTask(_ => true);
        TaskItem boundRun = _boardService.CreateTask(new CreateTaskRequest { Title = "正常绑定会话单", PublishImmediately = true });
        _boardService.TryClaimNextQueuedTask(_ => true);
        _boardService.BindExecutionContext(boundRun.Id, "conv-live-1", "正常会话", "task/t-3", _tempDir);

        TaskSchedulerBackgroundService scheduler = new(_boardService, _coordinator, _notifier, NullLogger<TaskSchedulerBackgroundService>.Instance);
        IReadOnlyList<TaskItem> recovered = scheduler.RecoverOrphanedTasksOnStartup();

        Assert.Equal(2, recovered.Count);
        Assert.Equal(Enum_TaskStatus.Queued, _boardService.GetTaskDetail(orphanRun.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Queued, _boardService.GetTaskDetail(orphanPlan.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Running, _boardService.GetTaskDetail(boundRun.Id)!.Task.Status);
    }

    // 行为: AgentBoard/运行期巡检对不在派发中的无会话工单自动回退排队，同时豁免正在派发中的工单
    [Fact]
    public async Task HealthMonitor_RequeuesOrphanOutsideInFlight_AndSkipsActiveInFlightDispatch()
    {
        TaskItem orphan = _boardService.CreateTask(new CreateTaskRequest { Title = "孤立无会话单", PublishImmediately = true });
        _boardService.TryClaimNextQueuedTask(_ => true);
        TaskItem launching = _boardService.CreateTask(new CreateTaskRequest { Title = "正在派发单", PublishImmediately = true });
        TaskItem claimedLaunching = _boardService.TryClaimNextQueuedTask(_ => true)!;

        TaskCompletionSource<bool> releaseLaunch = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> enteredLaunch = new(TaskCreationOptions.RunContinuationsAsynchronously);
        _adapter.OnLaunchAsync = async _ =>
        {
            enteredLaunch.TrySetResult(true);
            await releaseLaunch.Task;
            return new AdapterLaunchResult { SessionId = "conv-in-flight", SessionTitle = "派发完成会话" };
        };

        Task dispatchTask = _coordinator.DispatchClaimedTaskAsync(claimedLaunching, CancellationToken.None);
        await enteredLaunch.Task.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.True(_coordinator.IsDispatchInFlight(launching.Id));

        await _monitor.PollManagedSessionHealthAsync(DateTimeOffset.UtcNow, CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Queued, _boardService.GetTaskDetail(orphan.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Running, _boardService.GetTaskDetail(launching.Id)!.Task.Status);

        releaseLaunch.TrySetResult(true);
        await dispatchTask;
        Assert.False(_coordinator.IsDispatchInFlight(launching.Id));
        Assert.Equal("conv-in-flight", _boardService.GetTaskDetail(launching.Id)!.Task.SessionId);
    }

    // 行为: AgentBoard/远端明确返回会话不存在时立即标为僵死告警，支持通过重置回排队保留旧会话历史
    [Fact]
    public async Task HealthMonitor_MarksNotFoundSessionStaleImmediately_AndRequeuePreservesSessionHistory()
    {
        TaskItem task = _boardService.CreateTask(new CreateTaskRequest { Title = "会话丢失工单", PublishImmediately = true });
        _boardService.TryClaimNextQueuedTask(_ => true);
        _boardService.BindExecutionContext(task.Id, "conv-vanished", "已消失会话", "task/t-1", _tempDir);

        _adapter.NextRunState = Enum_SessionRunState.NotFound;
        await _monitor.PollManagedSessionHealthAsync(DateTimeOffset.UtcNow, CancellationToken.None);
        Assert.True(_boardService.Runtime.IsStaleSession(task.Id));

        JsonDocument requeueResp = await CallMcpToolAsync("board_requeue_task", new { taskId = task.Id, reason = "会话不存在" });
        Assert.Equal("Queued", requeueResp.RootElement.GetProperty("status").GetString());
        TaskItem updated = _boardService.GetTaskDetail(task.Id)!.Task;
        Assert.Null(updated.SessionId);
        Assert.Contains("conv-vanished", updated.SessionIds);
        Assert.False(_boardService.Runtime.IsStaleSession(task.Id));
    }

    // 行为: AgentBoard/派发创建Worktree后立即落库并在拉起会话超时时快速失败不阻塞调度
    [Fact]
    public async Task Dispatch_PersistsWorktreeEarly_AndFailsFastOnLaunchTimeout()
    {
        _config.DispatchLaunchTimeoutSeconds = 1;
        TaskItem task = _boardService.CreateTask(new CreateTaskRequest { Title = "拉起会话超时测试", PublishImmediately = true });
        TaskItem claimed = _boardService.TryClaimNextQueuedTask(_ => true)!;

        _adapter.OnLaunchAsync = async ct =>
        {
            await Task.Delay(TimeSpan.FromSeconds(10), ct);
            return new AdapterLaunchResult { SessionId = "never", SessionTitle = "never" };
        };

        await _coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        TaskItem failed = _boardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Failed, failed.Status);
        Assert.Equal($"task/t-{task.Id}", failed.BranchName);
        Assert.Equal(Path.Combine(_tempDir, $"wt-{task.Id}"), failed.WorktreePath);
        Assert.Contains("超时", failed.LastError);
    }

    // 行为: AgentBoard/提交合并默认即交即走，失败直接新开轻量化Fix会话，新旧会话全记入工单并一起归档
    [Fact]
    public async Task MergeSubmit_FireAndForget_LaunchesFreshFixOnFailure_AndArchivesAllSessionsTogether()
    {
        TaskItem task = _boardService.CreateTask(new CreateTaskRequest { Title = "即交即走合并测试", PublishImmediately = true });
        _boardService.TryClaimNextQueuedTask(_ => true);
        _boardService.BindExecutionContext(task.Id, "conv-dev-orig", "[#1][Dev] 即交即走合并测试", "task/t-1", _tempDir);

        JsonDocument submitResp = await CallMcpToolAsync("board_submit_for_merge", new { taskId = task.Id, summary = "完成开发" });
        Assert.Equal(JsonValueKind.Null, submitResp.RootElement.GetProperty("waitMergeCommand").ValueKind);

        _gitManager.NextMergeResult = new MergeExecutionResult { Succeeded = false, FailureReason = "单元测试失败", OutputLog = "Assert failed" };
        await _coordinator.ProcessMergeAsync(_boardService.PeekNextMergeTask()!, CancellationToken.None);

        Assert.Single(_adapter.LaunchedRequests);
        TaskItem afterFix = _boardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal("conv-fix-1", afterFix.SessionId);
        Assert.Contains("conv-dev-orig", afterFix.SessionIds);
        Assert.Contains("conv-fix-1", afterFix.SessionIds);

        _gitManager.NextMergeResult = new MergeExecutionResult { Succeeded = true, MergedCommitHash = "deadbeef1234" };
        _boardService.MarkSubmittedForMerge(task.Id, "修复重提");
        await _coordinator.ProcessMergeAsync(_boardService.PeekNextMergeTask()!, CancellationToken.None);
        Assert.Contains("conv-dev-orig", _adapter.MergedSessionIds);
        Assert.Contains("conv-fix-1", _adapter.MergedSessionIds);

        JsonDocument archiveResp = await CallMcpToolAsync("board_archive_task", new { taskId = task.Id, archived = true });
        Assert.Equal(2, archiveResp.RootElement.GetProperty("archivedSessionCount").GetInt32());
        Assert.Contains(("conv-dev-orig", true), _adapter.ArchiveCalls);
        Assert.Contains(("conv-fix-1", true), _adapter.ArchiveCalls);
    }

    // 行为: AgentBoard/统筹父单默认登记原设计会话无需长挂等待，子单全完成后自动拉起新收尾会话；归档时仅归档 AgentBoard 拉起的会话，严禁归档外部原设计会话
    [Fact]
    public async Task CoordinatorParent_RegistersDesignSession_AutoLaunchesWrapUpSession_AndArchivesOnlyAgentBoardLaunchedSessions()
    {
        TaskItem parent = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "统筹总单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AutoMerge = false,
            PublishImmediately = false
        });
        TaskItem child = _boardService.CreateTask(new CreateTaskRequest { Title = "子单A", ParentTaskId = parent.Id, PublishImmediately = false });
        _boardService.UpdateTask(parent.Id, new UpdateTaskRequest { DependencyIds = [child.Id] });

        JsonDocument bindResp = await CallMcpToolAsync("board_bind_wait_session", new { taskId = parent.Id, sessionId = "conv-designer-orig" });
        Assert.Equal(JsonValueKind.Null, bindResp.RootElement.GetProperty("waitCommand").ValueKind);
        Assert.Equal("CreateNewSession", bindResp.RootElement.GetProperty("dispatchMode").GetString());

        _boardService.PublishTask(child.Id);
        _boardService.PublishTask(parent.Id);
        Assert.Equal(Enum_TaskStatus.Blocked, _boardService.GetTaskDetail(parent.Id)!.Task.Status);

        _boardService.TryClaimNextQueuedTask(_ => true);
        _boardService.BindExecutionContext(child.Id, "conv-child-1", "子单A会话", "task/t-2", _tempDir);
        _boardService.MarkCompletedManually(child.Id, "aaa111", "子单A已交付");

        TaskItem claimedParent = _boardService.TryClaimNextQueuedTask(_coordinator.CanDispatchTask)!;
        Assert.Equal(parent.Id, claimedParent.Id);
        await _coordinator.DispatchClaimedTaskAsync(claimedParent, CancellationToken.None);

        Assert.Single(_adapter.LaunchedRequests);
        Assert.Contains("[收尾]", _adapter.LaunchedRequests[0].SessionTitle);
        Assert.Contains("子单A已交付", _adapter.LaunchedRequests[0].Prompt);

        TaskItem afterWrapUp = _boardService.GetTaskDetail(parent.Id)!.Task;
        Assert.Contains("conv-designer-orig", afterWrapUp.SessionIds);
        Assert.Contains(afterWrapUp.SessionId!, afterWrapUp.SessionIds);

        JsonDocument archiveResp = await CallMcpToolAsync("board_archive_task", new { taskId = parent.Id, archived = true, includeSubtasks = true });
        Assert.Equal(2, archiveResp.RootElement.GetProperty("archivedSessionCount").GetInt32());
        Assert.DoesNotContain(("conv-designer-orig", true), _adapter.ArchiveCalls);
        Assert.Contains((afterWrapUp.SessionId!, true), _adapter.ArchiveCalls);
        Assert.Contains(("conv-child-1", true), _adapter.ArchiveCalls);
    }

    // 行为: AgentBoard/健康巡检区分等待任务、子代理活跃与真正无更新的怀疑卡死状态
    [Fact]
    public async Task HealthMonitor_DistinguishesWaitingTask_SubagentActive_AndSuspectedStale()
    {
        DateTimeOffset now = new(2026, 12, 4, 14, 0, 0, TimeSpan.Zero);

        TaskItem dispatchWaiting = _boardService.CreateTask(new CreateTaskRequest { Title = "等待派发单", PublishImmediately = true });
        _boardService.TryClaimNextQueuedTask(_ => true);
        _boardService.BindExecutionContext(dispatchWaiting.Id, "conv-wait-dispatch", "等待派发", "task/t-1", _tempDir);

        TaskItem subagentTask = _boardService.CreateTask(new CreateTaskRequest { Title = "子代理活跃单", PublishImmediately = true });
        _boardService.TryClaimNextQueuedTask(_ => true);
        _boardService.BindExecutionContext(subagentTask.Id, "conv-subagent", "子代理", "task/t-2", _tempDir);

        TaskItem staleTask = _boardService.CreateTask(new CreateTaskRequest { Title = "真正卡死单", PublishImmediately = true });
        _boardService.TryClaimNextQueuedTask(_ => true);
        _boardService.BindExecutionContext(staleTask.Id, "conv-stale", "卡死会话", "task/t-3", _tempDir);

        using CancellationTokenSource waitCts = new();
        Task dispatchWait = _wakeHub.WaitForDispatchAsync(dispatchWaiting.Id, waitCts.Token);

        _adapter.SessionStatusBySessionId["conv-subagent"] = new AdapterSessionStatus
        {
            RunState = Enum_SessionRunState.Idle,
            UpdateTimeUtc = now.AddMinutes(-10),
            OpenHint = "conv-subagent"
        };
        _adapter.SubagentBySessionId["conv-subagent"] = new AdapterSubagentActivity
        {
            TotalCount = 2,
            RunningCount = 1,
            LatestUpdateTimeUtc = now.AddSeconds(-15)
        };

        _adapter.SessionStatusBySessionId["conv-stale"] = new AdapterSessionStatus
        {
            RunState = Enum_SessionRunState.Running,
            UpdateTimeUtc = now.AddMinutes(-10),
            OpenHint = "conv-stale"
        };
        _adapter.SubagentBySessionId["conv-stale"] = new AdapterSubagentActivity
        {
            TotalCount = 1,
            RunningCount = 0,
            LatestUpdateTimeUtc = now.AddMinutes(-8)
        };

        await _monitor.PollManagedSessionHealthAsync(now, CancellationToken.None);

        BoardSnapshot snapshot = _boardService.GetBoardSnapshot();
        Assert.Equal(Enum_SessionActivityKind.WaitingDispatch, snapshot.SessionActivities[dispatchWaiting.Id].Kind);
        Assert.Equal(Enum_SessionActivityKind.SubagentActive, snapshot.SessionActivities[subagentTask.Id].Kind);
        Assert.Equal(Enum_SessionActivityKind.SuspectedStale, snapshot.SessionActivities[staleTask.Id].Kind);
        Assert.DoesNotContain(dispatchWaiting.Id, snapshot.StaleSessionTaskIds);
        Assert.DoesNotContain(subagentTask.Id, snapshot.StaleSessionTaskIds);
        Assert.Contains(staleTask.Id, snapshot.StaleSessionTaskIds);

        // Exited 会话即使 UpdateTimeUtc 很新也严禁误判为 Active，须立即标记 SuspectedStale 并追加退出告警事件
        TaskItem exitedTask = _boardService.CreateTask(new CreateTaskRequest { Title = "远端已退出会话单", PublishImmediately = true });
        _boardService.TryClaimNextQueuedTask(_ => true);
        _boardService.BindExecutionContext(exitedTask.Id, "conv-exited", "已退出会话", "task/t-4", _tempDir);
        _adapter.SessionStatusBySessionId["conv-exited"] = new AdapterSessionStatus
        {
            RunState = Enum_SessionRunState.Exited,
            UpdateTimeUtc = now.AddSeconds(-5),
            OpenHint = "conv-exited"
        };
        await _monitor.PollManagedSessionHealthAsync(now.AddSeconds(1), CancellationToken.None);
        BoardSnapshot exitedSnap = _boardService.GetBoardSnapshot();
        Assert.Equal(Enum_SessionActivityKind.SuspectedStale, exitedSnap.SessionActivities[exitedTask.Id].Kind);
        Assert.Contains(exitedTask.Id, exitedSnap.StaleSessionTaskIds);
        Assert.Contains(_boardService.GetTaskDetail(exitedTask.Id)!.Events, e => e.Message.Contains("已退出（Exited）", StringComparison.Ordinal));

        waitCts.Cancel();
        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => dispatchWait);
    }

    // 行为: AgentBoard/健康巡检对远端会话与子代理状态查询按间隔节流，避免频繁刷新
    [Fact]
    public async Task HealthMonitor_ThrottlesRemoteStatusAndSubagentQueries()
    {
        DateTimeOffset t0 = new(2026, 12, 4, 14, 0, 0, TimeSpan.Zero);
        TaskItem task = _boardService.CreateTask(new CreateTaskRequest { Title = "节流测试单", PublishImmediately = true });
        _boardService.TryClaimNextQueuedTask(_ => true);
        _boardService.BindExecutionContext(task.Id, "conv-throttle", "节流会话", "task/t-1", _tempDir);

        _adapter.SessionStatusBySessionId["conv-throttle"] = new AdapterSessionStatus
        {
            RunState = Enum_SessionRunState.Running,
            UpdateTimeUtc = t0.AddSeconds(-5),
            OpenHint = "conv-throttle"
        };

        await _monitor.PollManagedSessionHealthAsync(t0, CancellationToken.None);
        await _monitor.PollManagedSessionHealthAsync(t0.AddSeconds(10), CancellationToken.None);
        Assert.Equal(1, _adapter.StatusQueryCount);

        await _monitor.PollManagedSessionHealthAsync(t0.AddSeconds(35), CancellationToken.None);
        Assert.Equal(2, _adapter.StatusQueryCount);
    }

    // 行为: AgentBoard/Running 且 UpdateTimeUtc 为 null 的会话连续超时后自动转为 SuspectedStale，恢复有效时间戳后清除僵死标记
    [Fact]
    public async Task HealthMonitor_MarksRunningSessionWithoutTimestampSuspectedStaleAfterThreshold_AndRecoversWhenTimestampReturns()
    {
        _config.StaleSessionIdleSeconds = 60;
        DateTimeOffset t0 = new(2026, 12, 4, 15, 0, 0, TimeSpan.Zero);

        TaskItem task = _boardService.CreateTask(new CreateTaskRequest { Title = "无时间戳Running超时测试", PublishImmediately = true });
        _boardService.TryClaimNextQueuedTask(_ => true);
        _boardService.BindExecutionContext(task.Id, "conv-no-ts-running", "无时间戳会话", "task/t-1", _tempDir);

        _adapter.SessionStatusBySessionId["conv-no-ts-running"] = new AdapterSessionStatus
        {
            RunState = Enum_SessionRunState.Running,
            UpdateTimeUtc = null,
            OpenHint = "conv-no-ts-running"
        };

        // 首次巡检开始计时，尚未超时 -> Active
        await _monitor.PollManagedSessionHealthAsync(t0, CancellationToken.None);
        BoardSnapshot snap0 = _boardService.GetBoardSnapshot();
        Assert.Equal(Enum_SessionActivityKind.Active, snap0.SessionActivities[task.Id].Kind);
        Assert.DoesNotContain(task.Id, snap0.StaleSessionTaskIds);

        // 尚未达到 60 秒阈值 -> 仍为 Active
        await _monitor.PollManagedSessionHealthAsync(t0.AddSeconds(35), CancellationToken.None);
        BoardSnapshot snap35 = _boardService.GetBoardSnapshot();
        Assert.Equal(Enum_SessionActivityKind.Active, snap35.SessionActivities[task.Id].Kind);
        Assert.DoesNotContain(task.Id, snap35.StaleSessionTaskIds);

        // 达到/超过 60 秒阈值 -> 转为 SuspectedStale
        await _monitor.PollManagedSessionHealthAsync(t0.AddSeconds(70), CancellationToken.None);
        BoardSnapshot snap70 = _boardService.GetBoardSnapshot();
        Assert.Equal(Enum_SessionActivityKind.SuspectedStale, snap70.SessionActivities[task.Id].Kind);
        Assert.Contains(task.Id, snap70.StaleSessionTaskIds);

        // 后续远端恢复返回近期时间戳 -> 恢复 Active 并解除僵死标记
        _adapter.SessionStatusBySessionId["conv-no-ts-running"] = new AdapterSessionStatus
        {
            RunState = Enum_SessionRunState.Running,
            UpdateTimeUtc = t0.AddSeconds(100),
            OpenHint = "conv-no-ts-running"
        };
        await _monitor.PollManagedSessionHealthAsync(t0.AddSeconds(105), CancellationToken.None);
        BoardSnapshot snap105 = _boardService.GetBoardSnapshot();
        Assert.Equal(Enum_SessionActivityKind.Active, snap105.SessionActivities[task.Id].Kind);
        Assert.DoesNotContain(task.Id, snap105.StaleSessionTaskIds);
    }

    private async Task<JsonDocument> CallMcpToolAsync(string toolName, object arguments)
    {
        string requestJson = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        });

        string? responseJson = await _mcp.HandleJsonRpcAsync(requestJson, CancellationToken.None);
        Assert.NotNull(responseJson);
        using JsonDocument envelope = JsonDocument.Parse(responseJson!);
        JsonElement result = envelope.RootElement.GetProperty("result");
        Assert.False(result.GetProperty("isError").GetBoolean(), result.ToString());
        return JsonDocument.Parse(result.GetProperty("structuredContent").GetRawText());
    }

    private sealed class FakeRecoveryAdapter : IHarnessAdapter
    {
        private int _launchSeq;
        public string Name => "antigravity";
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public Enum_SessionRunState NextRunState { get; set; } = Enum_SessionRunState.Running;
        public Dictionary<string, AdapterSessionStatus> SessionStatusBySessionId { get; } = [];
        public Dictionary<string, AdapterSubagentActivity> SubagentBySessionId { get; } = [];
        public int StatusQueryCount { get; private set; }
        public Func<CancellationToken, Task<AdapterLaunchResult>>? OnLaunchAsync { get; set; }
        public List<AdapterLaunchRequest> LaunchedRequests { get; } = [];
        public List<string> MergedSessionIds { get; } = [];
        public List<(string SessionId, bool Archived)> ArchiveCalls { get; } = [];

        public IReadOnlyList<AdapterModelOption> GetBuiltInModels() => [];

        public async Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchedRequests.Add(request);
            if (OnLaunchAsync is not null)
            {
                return await OnLaunchAsync(cancellationToken).ConfigureAwait(false);
            }

            int seq = Interlocked.Increment(ref _launchSeq);
            return new AdapterLaunchResult
            {
                SessionId = request.Tags.Contains("merge-fix") ? $"conv-fix-{seq}" : $"conv-launch-{seq}",
                SessionTitle = request.SessionTitle
            };
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            StatusQueryCount++;
            if (SessionStatusBySessionId.TryGetValue(sessionId, out AdapterSessionStatus? custom))
            {
                return Task.FromResult(custom);
            }

            return Task.FromResult(new AdapterSessionStatus { RunState = NextRunState, OpenHint = sessionId });
        }

        public Task<AdapterSubagentActivity?> GetSubagentActivityAsync(string parentSessionId, CancellationToken cancellationToken)
        {
            return Task.FromResult(SubagentBySessionId.TryGetValue(parentSessionId, out AdapterSubagentActivity? subagent) ? subagent : null);
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);

        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
        {
            ArchiveCalls.Add((sessionId, archived));
            return Task.FromResult(true);
        }

        public Task<IReadOnlyList<string>> ListTaskSessionIdsAsync(long taskId, CancellationToken cancellationToken)
            => Task.FromResult<IReadOnlyList<string>>([]);

        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? currentTitle, string mergedCommitHash, CancellationToken cancellationToken)
        {
            MergedSessionIds.Add(sessionId);
            return Task.FromResult(true);
        }

        public string BuildSessionOpenHint(string sessionId) => $"conversation://{sessionId}";
    }

    private sealed class FakeRecoveryVcsProvider : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => VcsCapabilities.GitDefault;
        public MergeExecutionResult NextMergeResult { get; set; } = new() { Succeeded = true, MergedCommitHash = "abc123456" };
        public string? OverrideRoot { get; set; }

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken)
            => Task.FromResult<string?>("mainhead123");

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            string wtDir = Path.Combine(Path.GetTempPath(), "AgentBoardRecoveryOptTests");
            return Task.FromResult(new VcsWorkspaceLease
            {
                BranchName = $"task/t-{task.Id}",
                WorkspacePath = Path.Combine(OverrideRoot ?? wtDir, $"wt-{task.Id}"),
                BaselineId = "mainhead123"
            });
        }

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
            => Task.CompletedTask;

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult<IReadOnlySet<string>?>(null);

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsCandidateSnapshot { BaselineId = "mainhead123", Fingerprint = "mainhead123", CommitOrRevision = "branchhash123", IsClean = true });

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
            => Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken)
            => Task.FromResult(new VcsApplyResult
            {
                Succeeded = NextMergeResult.Succeeded,
                DeliveredRef = NextMergeResult.MergedCommitHash,
                TreeOrManifestHash = NextMergeResult.MergedTreeHash ?? NextMergeResult.MergedCommitHash,
                BaseHeadHash = NextMergeResult.BaseHeadHash,
                FailureKind = NextMergeResult.FailureKind,
                FailureReason = NextMergeResult.FailureReason,
                OutputLog = NextMergeResult.OutputLog,
                PushedToRemote = NextMergeResult.PushedToRemote
            });

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);

        public Task<string?> VerifyReadyForDeliveryAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult<string?>("branchhash123");

        public Task<VcsCommitInspection?> InspectCommitsAsync(TaskItem task, int maxCommits, bool includeDiffStat, CancellationToken cancellationToken)
            => Task.FromResult<VcsCommitInspection?>(new VcsCommitInspection());
    }
}
