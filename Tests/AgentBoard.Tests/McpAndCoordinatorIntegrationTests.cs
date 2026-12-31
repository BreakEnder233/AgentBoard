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

public sealed class McpAndCoordinatorIntegrationTests : IDisposable
{
    private readonly string _tempDir;
    private readonly TaskBoardService _boardService;
    private readonly FakeVcsWorkspaceProvider _fakeGit;
    private readonly FakeHarnessAdapter _fakeAdapter;
    private readonly SessionWakeHub _wakeHub;
    private readonly TaskExecutionCoordinator _coordinator;
    private readonly BoardMcpToolDispatcher _mcp;

    public McpAndCoordinatorIntegrationTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardMcpTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = "McpRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            DefaultAdapter = "fake",
            MaxConcurrency = 2,
            MaxMergeRetries = 1
        };

        SqliteTaskRepository repository = new(config.ResolveDatabasePath());
        repository.Initialize();
        BoardChangeNotifier notifier = new();
        _boardService = new TaskBoardService(repository, config, notifier);
        _fakeGit = new FakeVcsWorkspaceProvider();
        _fakeAdapter = new FakeHarnessAdapter("fake");
        HarnessAdapterRegistry registry = new([_fakeAdapter]);
        _wakeHub = new SessionWakeHub(notifier);
        _coordinator = new TaskExecutionCoordinator(_boardService, registry, _wakeHub, NullLogger<TaskExecutionCoordinator>.Instance, _fakeGit);
        _mcp = new BoardMcpToolDispatcher(_boardService, _coordinator, registry, _wakeHub);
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

    [Fact]
    public async Task McpBatchCreateAndPlanToMergeLifecycle_WorksEndToEnd()
    {
        string batchRpc = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new
            {
                name = "board_create_task_batch",
                arguments = new
                {
                    tasks = new object[]
                    {
                        new { tempKey = "design", title = "协议设计", executionMode = "PlanOnly", priority = 90, publishImmediately = true },
                        new { tempKey = "impl", title = "客户端实现", dependsOnTempKeys = new[] { "design" }, priority = 80, publishImmediately = true }
                    }
                }
            }
        });

        string? batchResp = await _mcp.HandleJsonRpcAsync(batchRpc, CancellationToken.None);
        Assert.NotNull(batchResp);
        using (JsonDocument doc = JsonDocument.Parse(batchResp))
        {
            Assert.False(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }

        TaskItem? claimed = _boardService.TryClaimNextQueuedTask(_coordinator.CanDispatchTask);
        Assert.NotNull(claimed);
        await _coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        Assert.Single(_fakeAdapter.LaunchRequests);
        Assert.Equal(Enum_TaskStatus.Planning, _boardService.GetTaskDetail(claimed.Id)!.Task.Status);

        await CallMcpToolAsync("board_submit_plan", new { taskId = claimed.Id, summary = "已规划协议字段", planDocPath = "Temp/protocol.md" });
        Assert.Equal(Enum_TaskStatus.PlanReady, _boardService.GetTaskDetail(claimed.Id)!.Task.Status);

        await CallMcpToolAsync("board_start_implementation", new { taskId = claimed.Id });
        TaskItem running = _boardService.GetTaskDetail(claimed.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Running, running.Status);
        Assert.Equal("task/t-1", running.BranchName);

        await CallMcpToolAsync("board_submit_for_merge", new { taskId = claimed.Id, summary = "已完成协议与测试" });
        await _coordinator.ProcessMergeAsync(_boardService.PeekNextMergeTask()!, CancellationToken.None);

        TaskItem doneDesign = _boardService.GetTaskDetail(1)!.Task;
        TaskItem unlockedImpl = _boardService.GetTaskDetail(2)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, doneDesign.Status);
        Assert.Equal("deadbeef001", doneDesign.MergedCommitHash);
        Assert.Equal(Enum_TaskStatus.Queued, unlockedImpl.Status);
    }

    [Fact]
    public async Task MergeFailure_AutoRetriesOnceAndThenMarksFailed()
    {
        _fakeGit.NextMergeResult = new MergeExecutionResult
        {
            Succeeded = false,
            FailureReason = "构建失败",
            OutputLog = "CS0103 error"
        };

        TaskItem task = _boardService.CreateTask(new CreateTaskRequest { Title = "易错任务", PublishImmediately = true });
        TaskItem claimed = _boardService.TryClaimNextQueuedTask(_coordinator.CanDispatchTask)!;
        await _coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        // 第一次提交合并失败 -> 在重试额度内（MaxMergeRetries=1），自动拉起修复会话并回到 Running。
        _boardService.MarkSubmittedForMerge(task.Id, "第一次交卷");
        await _coordinator.ProcessMergeAsync(_boardService.PeekNextMergeTask()!, CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Running, _boardService.GetTaskDetail(task.Id)!.Task.Status);
        Assert.Equal(2, _fakeAdapter.LaunchRequests.Count);

        // 第二次提交合并仍失败 -> 超过重试上限，标记为 Failed 不再自动重试。
        _boardService.MarkSubmittedForMerge(task.Id, "第二次交卷");
        await _coordinator.ProcessMergeAsync(_boardService.PeekNextMergeTask()!, CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Failed, _boardService.GetTaskDetail(task.Id)!.Task.Status);
        Assert.Equal(2, _fakeAdapter.LaunchRequests.Count);
    }

    [Fact]
    public async Task McpApp_ExposesResourcesEntrypointsAndSelfContainedHtml()
    {
        string initResp = (await _mcp.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}""",
            CancellationToken.None))!;
        using (JsonDocument initDoc = JsonDocument.Parse(initResp))
        {
            Assert.True(initDoc.RootElement.GetProperty("result").GetProperty("capabilities").TryGetProperty("resources", out _));
        }

        string listToolsResp = (await _mcp.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}""",
            CancellationToken.None))!;
        using (JsonDocument toolsDoc = JsonDocument.Parse(listToolsResp))
        {
            JsonElement openTool = toolsDoc.RootElement.GetProperty("result").GetProperty("tools")
                .EnumerateArray()
                .First(t => t.GetProperty("name").GetString() == "open_agent_board");
            JsonElement meta = openTool.GetProperty("_meta");
            Assert.Equal("ui://agentboard/board.html", meta.GetProperty("ui").GetProperty("resourceUri").GetString());
            Assert.Equal(2, meta.GetProperty("com.google.antigravity/ui").GetProperty("entrypoints").GetArrayLength());
        }

        string readResp = (await _mcp.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":3,"method":"resources/read","params":{"uri":"ui://agentboard/board.html"}}""",
            CancellationToken.None))!;
        using (JsonDocument resDoc = JsonDocument.Parse(readResp))
        {
            JsonElement item = resDoc.RootElement.GetProperty("result").GetProperty("contents")[0];
            Assert.Equal("text/html;profile=mcp-app", item.GetProperty("mimeType").GetString());
            string html = item.GetProperty("text").GetString()!;
            Assert.Contains("AgentBoard", html);
            Assert.Contains("<script>", html);
        }
    }

    [Fact]
    public async Task AttachExistingSession_AndManualComplete_UnlocksDownstreamTaskWithoutOccupyingSlot()
    {
        _fakeGit.BaseHeadHash = "baseline0001";
        _fakeAdapter.SessionTitle = "已有并发会话";
        _fakeAdapter.SessionState = Enum_SessionRunState.Running;

        await CallMcpToolAsync("board_attach_session", new
        {
            sessionId = "ext-session-1",
            autoCompleteOnIdlePush = true
        });

        TaskItem attached = _boardService.GetTaskDetail(1)!.Task;
        Assert.Equal("已有并发会话", attached.Title);
        Assert.Equal(Enum_ExecutionMode.ExternalSession, attached.ExecutionMode);
        Assert.Equal(Enum_TaskStatus.Running, attached.Status);
        Assert.Equal("baseline0001", attached.BaselineCommitHash);
        // 外部绑定会话不占用看板调度并发槽。
        Assert.Equal(0, _boardService.GetBoardSnapshot().ActiveSlotCount);

        TaskItem downstream = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "等待外部会话完成",
            DependencyIds = [attached.Id],
            PublishImmediately = true
        });
        Assert.Equal(Enum_TaskStatus.Blocked, downstream.Status);

        _fakeGit.BaseHeadHash = "merged9999";
        await CallMcpToolAsync("board_complete_task", new
        {
            taskId = attached.Id,
            summary = "已合并推送"
        });

        Assert.Equal(Enum_TaskStatus.Done, _boardService.GetTaskDetail(attached.Id)!.Task.Status);
        Assert.Equal("merged9999", _boardService.GetTaskDetail(attached.Id)!.Task.MergedCommitHash);
        Assert.Equal(Enum_TaskStatus.Queued, _boardService.GetTaskDetail(downstream.Id)!.Task.Status);
    }

    [Fact]
    public async Task WakeBoundSession_WaitsForConnectionAndWakesExistingSessionWithoutLaunchingNewOne()
    {
        TaskItem task = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "唤醒原会话开发",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            PublishImmediately = true
        });

        await CallMcpToolAsync("board_bind_wait_session", new
        {
            taskId = task.Id,
            sessionId = "current-session-42",
            sessionTitle = "当前讨论会话",
            wakeExistingSession = true
        });

        // 等待连接未上线前，调度器不认领也不误判失败。
        Assert.Null(_boardService.TryClaimNextQueuedTask(_coordinator.CanDispatchTask));

        // 模拟原会话发起长连接等待。
        Task<SessionWakeSignal> waitTask = _wakeHub.WaitForDispatchAsync(task.Id, CancellationToken.None);
        Assert.True(_wakeHub.HasActiveWaiter(task.Id));

        TaskItem? claimed = _boardService.TryClaimNextQueuedTask(_coordinator.CanDispatchTask);
        Assert.NotNull(claimed);
        await _coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        SessionWakeSignal signal = await waitTask;
        Assert.Equal("DISPATCHED", signal.Outcome);
        Assert.Equal($"task/t-{task.Id}", signal.BranchName);
        Assert.Equal($"D:/fake-wt/t-{task.Id}", signal.WorktreePath);
        // 绝没有通过适配器新开会话。
        Assert.Empty(_fakeAdapter.LaunchRequests);

        // 验证切换回新开会话模式与撤销唤醒退出。
        TaskItem task2 = _boardService.CreateTask(new CreateTaskRequest { Title = "取消唤醒测试", PublishImmediately = true });
        _boardService.BindWaitingSession(task2.Id, "sess-cancel", null);
        Task<SessionWakeSignal> cancelWait = _wakeHub.WaitForDispatchAsync(task2.Id, CancellationToken.None);
        await _coordinator.CancelTaskAsync(task2.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, false, "测试取消", CancellationToken.None);
        SessionWakeSignal cancelSignal = await cancelWait;
        Assert.Equal("CANCELLED", cancelSignal.Outcome);
    }

    [Fact]
    public async Task CancelTaskAsync_ParentTask_CancelsSubtaskSessionsAndReleasesSubtaskWorktrees()
    {
        TaskItem parent = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "父单协调撤销",
            AdapterName = "fake",
            PublishImmediately = false
        });
        TaskItem sub = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "运行中子单",
            ParentTaskId = parent.Id,
            AdapterName = "fake",
            PublishImmediately = true
        });

        TaskItem? claimedSub = _boardService.TryClaimNextQueuedTask(t => t.Id == sub.Id);
        Assert.NotNull(claimedSub);
        await _coordinator.DispatchClaimedTaskAsync(claimedSub, CancellationToken.None);

        TaskItem runningSub = _boardService.GetTaskDetail(sub.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Running, runningSub.Status);
        Assert.False(string.IsNullOrWhiteSpace(runningSub.SessionId));
        Assert.False(string.IsNullOrWhiteSpace(runningSub.WorktreePath));
        string subSessionId = runningSub.SessionId!;

        IReadOnlyList<TaskItem> cancelled = await _coordinator.CancelTaskAsync(
            parent.Id,
            Enum_CancelCascadePolicy.KeepDependentsBlocked,
            cleanupWorktree: true,
            reason: "撤销整棵父单任务树",
            CancellationToken.None);

        Assert.Equal(2, cancelled.Count);
        Assert.Equal(Enum_TaskStatus.Cancelled, _boardService.GetTaskDetail(parent.Id)!.Task.Status);
        TaskItem cancelledSub = _boardService.GetTaskDetail(sub.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Cancelled, cancelledSub.Status);
        Assert.Null(cancelledSub.WorktreePath);
        Assert.Contains(subSessionId, _fakeAdapter.CancelledSessionIds);
        Assert.Contains(sub.Id, _fakeGit.RemovedWorktreeTaskIds);
    }

    private async Task CallMcpToolAsync(string name, object arguments)
    {
        string rpc = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = Guid.NewGuid().ToString("N"),
            method = "tools/call",
            @params = new { name, arguments }
        });

        string? resp = await _mcp.HandleJsonRpcAsync(rpc, CancellationToken.None);
        Assert.NotNull(resp);
        using JsonDocument doc = JsonDocument.Parse(resp);
        Assert.False(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean(), resp);
    }

    [Fact]
    public async Task TryGetLiveSessionStatusFastAsync_SkipsNonActiveOrArchivedAndCachesWithinTtl()
    {
        TaskItem runningTask = new()
        {
            Id = 101,
            Title = "Running task",
            AdapterName = "fake",
            SessionId = "sess-run",
            Status = Enum_TaskStatus.Running,
            IsArchived = false
        };
        TaskItem doneTask = new()
        {
            Id = 102,
            Title = "Done task",
            AdapterName = "fake",
            SessionId = "sess-done",
            Status = Enum_TaskStatus.Done,
            IsArchived = false
        };
        TaskItem queuedTask = new()
        {
            Id = 103,
            Title = "Queued task",
            AdapterName = "fake",
            SessionId = "sess-queued",
            Status = Enum_TaskStatus.Queued,
            IsArchived = false
        };
        TaskItem archivedRunning = new()
        {
            Id = 104,
            Title = "Archived running task",
            AdapterName = "fake",
            SessionId = "sess-arch",
            Status = Enum_TaskStatus.Running,
            IsArchived = true
        };

        Assert.Null(await _coordinator.TryGetLiveSessionStatusFastAsync(doneTask, CancellationToken.None));
        Assert.Null(await _coordinator.TryGetLiveSessionStatusFastAsync(queuedTask, CancellationToken.None));
        Assert.Null(await _coordinator.TryGetLiveSessionStatusFastAsync(archivedRunning, CancellationToken.None));
        Assert.Equal(0, _fakeAdapter.GetStatusCallCount);

        AdapterSessionStatus? first = await _coordinator.TryGetLiveSessionStatusFastAsync(runningTask, CancellationToken.None);
        AdapterSessionStatus? second = await _coordinator.TryGetLiveSessionStatusFastAsync(runningTask, CancellationToken.None);

        Assert.NotNull(first);
        Assert.NotNull(second);
        Assert.Equal(Enum_SessionRunState.Running, first!.RunState);
        Assert.Equal(1, _fakeAdapter.GetStatusCallCount);
    }

    [Fact]
    public async Task TryGetLiveSessionStatusFastAsync_RespectsFastTimeoutWhenAdapterSlow()
    {
        // 拉大慢桩延迟至 10s，并给 2 核 CI 留足 2500ms 快速返回预算（若未触发快速超时将卡满 10s，保持 100% 阻塞检测力）
        _fakeAdapter.GetStatusDelay = TimeSpan.FromSeconds(10);
        TaskItem slowRunningTask = new()
        {
            Id = 201,
            Title = "Slow probe task",
            AdapterName = "fake",
            SessionId = "sess-slow",
            Status = Enum_TaskStatus.Running,
            IsArchived = false
        };

        var sw = System.Diagnostics.Stopwatch.StartNew();
        AdapterSessionStatus? result = await _coordinator.TryGetLiveSessionStatusFastAsync(
            slowRunningTask,
            CancellationToken.None,
            TimeSpan.FromMilliseconds(60));
        sw.Stop();

        Assert.Null(result);
        Assert.True(sw.ElapsedMilliseconds < 2500, $"Expected fast timeout return well before slow adapter delay (10s), elapsed={sw.ElapsedMilliseconds}ms");
    }

    internal sealed class FakeVcsWorkspaceProvider : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => VcsCapabilities.GitDefault;
        public string? BaseHeadHash { get; set; } = "base0000000";

        public MergeExecutionResult NextMergeResult { get; set; } = new()
        {
            Succeeded = true,
            MergedCommitHash = "deadbeef001",
            PushedToRemote = true
        };

        public List<long> RemovedWorktreeTaskIds { get; } = [];

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult(BaseHeadHash);

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsWorkspaceLease
            {
                BranchName = $"task/t-{task.Id}",
                WorkspacePath = $"D:/fake-wt/t-{task.Id}",
                BaselineId = "0000000000"
            });

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
        {
            RemovedWorktreeTaskIds.Add(task.Id);
            return Task.CompletedTask;
        }

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(null);

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot
            {
                BaselineId = BaseHeadHash ?? string.Empty,
                Fingerprint = "fp-fake",
                CommitOrRevision = "branchcommit123456",
                IsClean = true
            });

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult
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

        public Task<string?> VerifyReadyForDeliveryAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("branchcommit123456");

        public Task<VcsCommitInspection?> InspectCommitsAsync(TaskItem task, int maxCommits, bool includeDiffStat, CancellationToken cancellationToken) =>
            Task.FromResult<VcsCommitInspection?>(new VcsCommitInspection
            {
                TaskId = task.Id,
                BranchName = task.BranchName,
                WorktreePath = task.WorktreePath,
                BranchExists = !string.IsNullOrWhiteSpace(task.BranchName),
                AheadCount = 1,
                MergedCommitHash = task.MergedCommitHash,
                DeliveredBranchHash = task.DeliveredBranchHash
            });

        public Task<int> CleanupOrphanWorkspacesAsync(
            IReadOnlyList<VcsOrphanWorkspaceInfo> targets,
            bool deleteBranches,
            IReadOnlyDictionary<long, TaskItem>? taskById,
            CancellationToken cancellationToken) =>
            Task.FromResult(targets.Count);
    }

    internal sealed class FakeHarnessAdapter(string name) : IHarnessAdapter
    {
        public List<AdapterLaunchRequest> LaunchRequests { get; } = [];
        public List<string> CancelledSessionIds { get; } = [];
        public string? SessionTitle { get; set; }
        public Enum_SessionRunState SessionState { get; set; } = Enum_SessionRunState.Running;
        public int GetStatusCallCount { get; private set; }
        public TimeSpan GetStatusDelay { get; set; } = TimeSpan.Zero;
        public string Name { get; } = name;
        public bool IsAvailable => true;
        public string StatusSummary => "模拟可用";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchRequests.Add(request);
            string id = $"sess-{LaunchRequests.Count}";
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = id,
                SessionTitle = request.SessionTitle,
                OpenHint = $"fake://{id}"
            });
        }

        public async Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            GetStatusCallCount++;
            if (GetStatusDelay > TimeSpan.Zero)
            {
                await Task.Delay(GetStatusDelay, cancellationToken).ConfigureAwait(false);
            }

            return new AdapterSessionStatus
            {
                RunState = SessionState,
                Title = SessionTitle
            };
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            CancelledSessionIds.Add(sessionId);
            return Task.FromResult(true);
        }

        public string BuildSessionOpenHint(string sessionId) => $"fake://{sessionId}";
    }
}
