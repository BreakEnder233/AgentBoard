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

public sealed class MergeNotifyAndArchiveTests : IDisposable
{
    private readonly string _tempDir;
    private readonly string _dbPath;
    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier = new();
    private readonly SqliteTaskRepository _taskRepo;
    private readonly SqliteTaskMessageRepository _messageRepo;
    private readonly TaskMessageService _messageService;
    private readonly TaskBoardService _boardService;
    private readonly MergeWaitHub _mergeWaitHub;
    private readonly RecordingAdapter _adapter = new();
    private readonly StubMergeGitManager _gitManager = new();
    private readonly TaskExecutionCoordinator _coordinator;
    private readonly BoardMcpToolDispatcher _mcp;

    public MergeNotifyAndArchiveTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardMergeArchiveTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
        _dbPath = Path.Combine(_tempDir, "board.db");

        _config = new BoardProjectConfig
        {
            RepositoryName = "MergeArchiveTest",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            BaseBranch = "main",
            MaxConcurrency = 4,
            MaxMergeRetries = 2
        };

        _taskRepo = new SqliteTaskRepository(_dbPath);
        _taskRepo.Initialize();
        _messageRepo = new SqliteTaskMessageRepository(_dbPath);
        _messageService = new TaskMessageService(_taskRepo, _messageRepo, _notifier);
        _boardService = new TaskBoardService(_taskRepo, _config, _notifier, messageService: _messageService);
        _mergeWaitHub = new MergeWaitHub(_boardService, _notifier);

        HarnessAdapterRegistry registry = new([_adapter]);
        SessionWakeHub wakeHub = new(_notifier);
        _coordinator = new TaskExecutionCoordinator(
            _boardService,
            _gitManager,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            mergeWaitHub: _mergeWaitHub,
            messageService: _messageService);

        _mcp = new BoardMcpToolDispatcher(
            _boardService,
            _coordinator,
            registry,
            wakeHub,
            messageService: _messageService,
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
            // 忽略临时文件句柄延迟释放。
        }
    }

    // 行为: AgentBoard/合入主分支后自动唤醒等待中的原会话并同步会话合入标记
    [Fact]
    public async Task ProcessMergeSucceeded_WakesOriginalSessionAndUpdatesAdapterMetadata()
    {
        TaskItem task = CreateRunningTask("合入通知测试", "conv-merge-001");
        JsonDocument submitResp = await CallMcpToolAsync("board_submit_for_merge", new
        {
            taskId = task.Id,
            summary = "开发与测试已完成"
        });

        string? waitCmd = submitResp.RootElement.GetProperty("waitMergeCommand").GetString();
        Assert.Contains($"--wait-merge {task.Id}", waitCmd);

        Task<MergeOutcomeSignal> waitTask = _mergeWaitHub.WaitForMergeOutcomeAsync(task.Id, CancellationToken.None);
        Assert.True(_mergeWaitHub.HasActiveWaiter(task.Id));

        TaskItem queuedTask = _boardService.PeekNextMergeTask()!;
        await _coordinator.ProcessMergeAsync(queuedTask, CancellationToken.None);

        MergeOutcomeSignal signal = await waitTask.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.Equal("MERGED", signal.Outcome);
        Assert.Equal("abc123456789", signal.MergedCommitHash);
        Assert.Equal("main", signal.BaseBranch);
        Assert.Contains("conv-merge-001", _adapter.MergedSessionIds);
        Assert.NotEmpty(_messageService.GetMessages(task.Id));
    }

    // 行为: AgentBoard/合并失败重试时优先直接唤醒等待中的原会话而非新开会话
    [Fact]
    public async Task ProcessMergeRetry_WakesWaitingOriginalSessionWithoutLaunchingNewSession()
    {
        _gitManager.NextMergeResult = new MergeExecutionResult
        {
            Succeeded = false,
            FailureReason = "dotnet test 失败",
            OutputLog = "Assert.Equal failure"
        };

        TaskItem task = CreateRunningTask("合并重试原会话", "conv-retry-001");
        _boardService.MarkSubmittedForMerge(task.Id, "提交合并");

        Task<MergeOutcomeSignal> waitTask = _mergeWaitHub.WaitForMergeOutcomeAsync(task.Id, CancellationToken.None);
        TaskItem queuedTask = _boardService.PeekNextMergeTask()!;
        await _coordinator.ProcessMergeAsync(queuedTask, CancellationToken.None);

        MergeOutcomeSignal signal = await waitTask.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.Equal("MERGE_RETRY", signal.Outcome);
        Assert.Contains("dotnet test 失败", signal.RetryPrompt);
        Assert.Equal(0, _adapter.LaunchCount);
    }

    // 行为: AgentBoard/归档与取消归档工单时同步归档Antigravity会话并过滤默认看板
    [Fact]
    public async Task ArchiveTask_SyncsAdapterSessionAndHidesFromDefaultBoardUntilIncluded()
    {
        TaskItem task = CreateRunningTask("待归档工单", "conv-archive-001");
        _boardService.MarkCompletedManually(task.Id, "deadbeef", "已完成");

        JsonDocument archivedResp = await CallMcpToolAsync("board_archive_task", new
        {
            taskId = task.Id,
            archived = true
        });
        Assert.True(archivedResp.RootElement.GetProperty("isArchived").GetBoolean());
        Assert.True(archivedResp.RootElement.GetProperty("sessionArchived").GetBoolean());
        Assert.Equal(("conv-archive-001", true), _adapter.LastArchiveCall);

        // 默认看板隐藏已归档工单，开启 IncludeArchived 后可见
        Assert.Empty(_boardService.GetBoardSnapshot().Tasks);
        Assert.Single(_boardService.GetBoardSnapshot(new TaskFilterQuery { IncludeArchived = true }).Tasks);

        // 取消归档并同步恢复会话
        JsonDocument restoredResp = await CallMcpToolAsync("board_archive_task", new
        {
            taskId = task.Id,
            archived = false
        });
        Assert.False(restoredResp.RootElement.GetProperty("isArchived").GetBoolean());
        Assert.Equal(("conv-archive-001", false), _adapter.LastArchiveCall);
        Assert.Single(_boardService.GetBoardSnapshot().Tasks);
    }

    private TaskItem CreateRunningTask(string title, string sessionId)
    {
        TaskItem created = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = title,
            AdapterName = _adapter.Name,
            AutoMerge = true,
            PublishImmediately = true
        });
        TaskItem claimed = _boardService.TryClaimNextQueuedTask(_ => true)!;
        return _boardService.BindExecutionContext(claimed.Id, sessionId, $"[#{claimed.Id}][Dev] {title}", $"task/t-{claimed.Id}", _tempDir);
    }

    private async Task<JsonDocument> CallMcpToolAsync(string toolName, object arguments)
    {
        string body = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        });
        string? raw = await _mcp.HandleJsonRpcAsync(body, CancellationToken.None);
        Assert.NotNull(raw);
        using JsonDocument envelope = JsonDocument.Parse(raw!);
        JsonElement result = envelope.RootElement.GetProperty("result");
        Assert.False(result.GetProperty("isError").GetBoolean());
        return JsonDocument.Parse(result.GetProperty("structuredContent").GetRawText());
    }

    private sealed class RecordingAdapter : IHarnessAdapter
    {
        public string Name => "antigravity";
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public int LaunchCount { get; private set; }
        public List<string> MergedSessionIds { get; } = [];
        public (string SessionId, bool Archived)? LastArchiveCall { get; private set; }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchCount++;
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"launched-{LaunchCount}",
                SessionTitle = request.SessionTitle,
                OpenHint = $"conversation://launched-{LaunchCount}"
            });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle, OpenHint = sessionId });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
        {
            LastArchiveCall = (sessionId, archived);
            return Task.FromResult(true);
        }

        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? currentTitle, string mergedCommitHash, CancellationToken cancellationToken)
        {
            MergedSessionIds.Add(sessionId);
            return Task.FromResult(true);
        }

        public string BuildSessionOpenHint(string sessionId) => $"conversation://{sessionId}";
    }

    private sealed class StubMergeGitManager : IGitWorkspaceManager
    {
        public MergeExecutionResult NextMergeResult { get; set; } = new()
        {
            Succeeded = true,
            MergedCommitHash = "abc123456789",
            OutputLog = "merged ok"
        };

        public Task<string?> GetBaseBranchHeadHashAsync(bool fetchRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("abc123456789");
        public Task<WorktreeLease> CreateTaskWorktreeAsync(long taskId, CancellationToken cancellationToken) =>
            Task.FromResult(new WorktreeLease { BranchName = $"task/t-{taskId}", WorktreePath = Path.GetTempPath(), BaseCommitHash = "abc123456789" });
        public Task RemoveTaskWorktreeAsync(long taskId, string? branchName, string? worktreePath, bool deleteBranch, CancellationToken cancellationToken) =>
            Task.CompletedTask;
        public Task<MergeExecutionResult> RebaseVerifyAndMergeAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(NextMergeResult);
        public Task<TaskCommitInspection> InspectTaskCommitsAsync(TaskItem task, int maxCommits, bool includeDiffStat, CancellationToken cancellationToken) =>
            Task.FromResult(new TaskCommitInspection { TaskId = task.Id });
        public Task<string> VerifyBranchReadyForDeliveryAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult("abc123456789");
        public Task<IReadOnlyList<OrphanWorktreeInfo>> ListOrphanWorktreesAsync(IReadOnlyDictionary<long, TaskItem> taskById, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlyList<OrphanWorktreeInfo>>([]);
        public Task<int> CleanupOrphanWorktreesAsync(IReadOnlyList<OrphanWorktreeInfo> targets, bool deleteBranches, CancellationToken cancellationToken) =>
            Task.FromResult(0);
    }
}
