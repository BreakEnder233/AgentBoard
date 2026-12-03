using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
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
    private readonly FakeRecoveryGitManager _gitManager = new();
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
            _gitManager,
            registry,
            _wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            collaborationWaitHub: _collabWaitHub,
            mergeWaitHub: _mergeWaitHub,
            messageService: _messageService);

        _monitor = new ExternalSessionMonitorBackgroundService(
            _boardService,
            _coordinator,
            _gitManager,
            _collabWaitHub,
            _mergeWaitHub,
            _testQueueService,
            NullLogger<ExternalSessionMonitorBackgroundService>.Instance);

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

    // 行为: AgentBoard/统筹父单默认登记原设计会话无需长挂等待，子单全完成后自动拉起新收尾会话并统一归档全部会话
    [Fact]
    public async Task CoordinatorParent_RegistersDesignSession_AutoLaunchesWrapUpSession_AndArchivesBoth()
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
        Assert.Equal(3, archiveResp.RootElement.GetProperty("archivedSessionCount").GetInt32());
        Assert.Contains(("conv-designer-orig", true), _adapter.ArchiveCalls);
        Assert.Contains((afterWrapUp.SessionId!, true), _adapter.ArchiveCalls);
        Assert.Contains(("conv-child-1", true), _adapter.ArchiveCalls);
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
            return Task.FromResult(new AdapterSessionStatus { RunState = NextRunState, OpenHint = sessionId });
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

    private sealed class FakeRecoveryGitManager : IGitWorkspaceManager
    {
        public MergeExecutionResult NextMergeResult { get; set; } = new() { Succeeded = true, MergedCommitHash = "abc123456" };

        public string? OverrideRoot { get; set; }

        public Task<WorktreeLease> CreateTaskWorktreeAsync(long taskId, CancellationToken cancellationToken)
        {
            string wtDir = Path.Combine(Path.GetTempPath(), "AgentBoardRecoveryOptTests");
            return Task.FromResult(new WorktreeLease
            {
                BranchName = $"task/t-{taskId}",
                WorktreePath = Path.Combine(OverrideRoot ?? wtDir, $"wt-{taskId}"),
                BaseCommitHash = "mainhead123"
            });
        }

        public Task<MergeExecutionResult> RebaseVerifyAndMergeAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(NextMergeResult);

        public Task<string> VerifyBranchReadyForDeliveryAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult("branchhash123");

        public Task<TaskCommitInspection> InspectTaskCommitsAsync(TaskItem task, int maxCommits, bool includeDiffStat, CancellationToken cancellationToken)
            => Task.FromResult(new TaskCommitInspection());

        public Task RemoveTaskWorktreeAsync(long taskId, string? branchName, string? worktreePath, bool deleteBranch, CancellationToken cancellationToken)
            => Task.CompletedTask;

        public Task<string?> GetBaseBranchHeadHashAsync(bool fetchRemote, CancellationToken cancellationToken)
            => Task.FromResult<string?>("mainhead123");

        public Task<IReadOnlyList<OrphanWorktreeInfo>> ListOrphanWorktreesAsync(IReadOnlyDictionary<long, TaskItem> tasksById, CancellationToken cancellationToken)
            => Task.FromResult<IReadOnlyList<OrphanWorktreeInfo>>([]);

        public Task<int> CleanupOrphanWorktreesAsync(IReadOnlyList<OrphanWorktreeInfo> targets, bool deleteBranches, CancellationToken cancellationToken)
            => Task.FromResult(0);
    }
}
