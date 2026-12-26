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
    private readonly SessionWakeHub _wakeHub;
    private readonly RecordingAdapter _adapter = new();
    private readonly StubMergeVcsProvider _gitManager = new();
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
        _wakeHub = new SessionWakeHub(_notifier);
        _coordinator = new TaskExecutionCoordinator(
            _boardService,
            registry,
            _wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            _gitManager,
            mergeWaitHub: _mergeWaitHub,
            messageService: _messageService);

        _mcp = new BoardMcpToolDispatcher(
            _boardService,
            _coordinator,
            registry,
            _wakeHub,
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
        _config.RequireWaitMergeAfterSubmit = true;
        TaskItem task = CreateRunningTask("合入通知测试", "conv-merge-001");
        JsonDocument submitResp = await CallMcpToolAsync("board_submit_for_merge", new
        {
            taskId = task.Id,
            summary = "开发与测试已完成"
        });

        string? waitCmd = submitResp.RootElement.GetProperty("waitMergeCommand").GetString();
        Assert.Contains($"agentboard wait merge {task.Id}", waitCmd);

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

    // 行为: AgentBoard/合并冲突快失败早于wait-merge连接时缓存修复指令并投递回原会话而不新开Fix会话
    [Fact]
    public async Task ProcessMergeRetry_FastConflictBeforeWaiterConnects_DeliversBackToOriginalSessionWithoutLaunchingFix()
    {
        _config.PreferFreshFixSessionOnMergeFailure = false;
        _gitManager.NextMergeResult = new MergeExecutionResult
        {
            Succeeded = false,
            FailureReason = "将分支 task/t-1 变基到 origin/main 时发生冲突。",
            OutputLog = "CONFLICT (content): Merge conflict in Foo.cs"
        };

        TaskItem task = CreateRunningTask("快速变基冲突回投原会话", "conv-orig-conflict");
        _boardService.MarkSubmittedForMerge(task.Id, "提交合并");

        TaskItem queuedTask = _boardService.PeekNextMergeTask()!;
        await _coordinator.ProcessMergeAsync(queuedTask, CancellationToken.None);

        Assert.Equal(0, _adapter.LaunchCount);
        Assert.True(_mergeWaitHub.HasPendingRetry(task.Id));

        MergeOutcomeSignal signal = await _mergeWaitHub.WaitForMergeOutcomeAsync(task.Id, CancellationToken.None);
        Assert.Equal("MERGE_RETRY", signal.Outcome);
        Assert.Contains("变基", signal.RetryPrompt);
        Assert.Contains("Foo.cs", signal.RetryPrompt);
        Assert.False(_mergeWaitHub.HasPendingRetry(task.Id));
        Assert.Equal(0, _adapter.LaunchCount);
    }

    // 行为: AgentBoard/合并失败待原会话接取期间若原会话持续运行不新开Fix，仅在确认空闲超时后兜底
    [Fact]
    public async Task ProcessPendingMergeRetryFallbacks_WaitsWhileOriginalRunning_ThenLaunchesFixAfterIdleGrace()
    {
        _config.PreferFreshFixSessionOnMergeFailure = false;
        _config.MergeRetryOriginalSessionGraceSeconds = 30;
        _config.MergeRetryOriginalSessionIdleConfirmSeconds = 10;
        _config.MergeRetryOriginalSessionMaxWaitSeconds = 180;
        _gitManager.NextMergeResult = new MergeExecutionResult { Succeeded = false, FailureReason = "rebase conflict", OutputLog = "conflict" };

        TaskItem task = CreateRunningTask("兜底宽限测试", "conv-orig-idle");
        _boardService.MarkSubmittedForMerge(task.Id, "提交合并");
        await _coordinator.ProcessMergeAsync(_boardService.PeekNextMergeTask()!, CancellationToken.None);

        DateTimeOffset t0 = _mergeWaitHub.GetPendingRetrySnapshots().Single().CreatedAtUtc;
        _adapter.NextRunState = Enum_SessionRunState.Running;
        await _coordinator.ProcessPendingMergeRetryFallbacksAsync(CancellationToken.None, t0.AddSeconds(60));
        Assert.Equal(0, _adapter.LaunchCount);

        _adapter.NextRunState = Enum_SessionRunState.Idle;
        await _coordinator.ProcessPendingMergeRetryFallbacksAsync(CancellationToken.None, t0.AddSeconds(65));
        Assert.Equal(0, _adapter.LaunchCount);

        await _coordinator.ProcessPendingMergeRetryFallbacksAsync(CancellationToken.None, t0.AddSeconds(80));
        Assert.Equal(1, _adapter.LaunchCount);
        Assert.False(_mergeWaitHub.HasPendingRetry(task.Id));
    }

    // 行为: AgentBoard/归档工单时同步归档该工单历史绑定与适配器发现的全部关联会话
    [Fact]
    public async Task ArchiveTask_SyncsAllAssociatedHistoricalAndDiscoveredSessions()
    {
        TaskItem task = CreateRunningTask("多会话归档工单", "conv-dev-1");
        _boardService.BindExecutionContext(task.Id, "conv-fix-1", $"[#{task.Id}][Fix-1] 多会话归档工单", task.BranchName, task.WorktreePath);
        _boardService.MarkCompletedManually(task.Id, "feedface", "修复并完成");
        _adapter.DiscoveredSessionsByTask[task.Id] = ["conv-legacy-0", "conv-dev-1"];

        JsonDocument archivedResp = await CallMcpToolAsync("board_archive_task", new { taskId = task.Id, archived = true });
        Assert.Equal(3, archivedResp.RootElement.GetProperty("archivedSessionCount").GetInt32());
        Assert.Equal(3, archivedResp.RootElement.GetProperty("totalSessionCount").GetInt32());
        Assert.Contains(("conv-dev-1", true), _adapter.ArchiveCalls);
        Assert.Contains(("conv-fix-1", true), _adapter.ArchiveCalls);
        Assert.Contains(("conv-legacy-0", true), _adapter.ArchiveCalls);

        _adapter.ArchiveCalls.Clear();
        await CallMcpToolAsync("board_archive_task", new { taskId = task.Id, archived = false });
        Assert.Equal(3, _adapter.ArchiveCalls.Count(call => !call.Archived));
    }

    // 行为: AgentBoard/归档父工单开启含子单时级联归档全部子单与全部关联会话
    [Fact]
    public async Task ArchiveTask_WithIncludeSubtasks_ArchivesParentSubtasksAndAllSessions()
    {
        TaskItem parent = CreateRunningTask("统筹父单", "conv-parent");
        TaskItem sub1 = _boardService.CreateTask(new CreateTaskRequest { Title = "子单1", ParentTaskId = parent.Id, PublishImmediately = true });
        TaskItem sub2 = _boardService.CreateTask(new CreateTaskRequest { Title = "子单2", ParentTaskId = parent.Id, PublishImmediately = true });
        _boardService.BindExecutionContext(sub1.Id, "conv-sub-1", "子单1会话", "task/t-sub1", _tempDir);
        _boardService.BindExecutionContext(sub2.Id, "conv-sub-2", "子单2会话", "task/t-sub2", _tempDir);

        JsonDocument resp = await CallMcpToolAsync("board_archive_task", new { taskId = parent.Id, archived = true, includeSubtasks = true });
        Assert.Equal(3, resp.RootElement.GetProperty("archivedTaskCount").GetInt32());
        Assert.Equal(3, resp.RootElement.GetProperty("archivedSessionCount").GetInt32());
        Assert.Empty(_boardService.GetBoardSnapshot().Tasks);
        Assert.Contains(("conv-parent", true), _adapter.ArchiveCalls);
        Assert.Contains(("conv-sub-1", true), _adapter.ArchiveCalls);
        Assert.Contains(("conv-sub-2", true), _adapter.ArchiveCalls);
    }

    // 行为: AgentBoard/看板点击归档启用后台会话同步时立即返回且不阻塞于外部适配器耗时
    [Fact]
    public async Task ArchiveTask_BackgroundSessionSync_ReturnsImmediatelyAndSyncsAdapterInBackground()
    {
        TaskItem parent = CreateRunningTask("快速归档父单", "conv-fast-parent");
        TaskItem child = _boardService.CreateTask(new CreateTaskRequest { Title = "快速归档子单", ParentTaskId = parent.Id, PublishImmediately = true });
        _boardService.BindExecutionContext(child.Id, "conv-fast-child", "子单会话", "task/t-fast-child", _tempDir);

        TaskCompletionSource<bool> releaseAdapter = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> allSynced = new(TaskCreationOptions.RunContinuationsAsynchronously);
        _adapter.ArchiveGate = releaseAdapter.Task;
        _adapter.OnArchiveCall = count =>
        {
            if (count >= 2)
            {
                allSynced.TrySetResult(true);
            }
        };

        TaskArchiveResult result = await _coordinator.ArchiveTaskAsync(
            parent.Id,
            archived: true,
            includeSubtasks: true,
            CancellationToken.None,
            syncSessionsInBackground: true);

        Assert.True(result.Task.IsArchived);
        Assert.True(result.SessionSyncPending);
        Assert.Equal(2, result.ArchivedTaskCount);
        Assert.Empty(_boardService.GetBoardSnapshot().Tasks);

        releaseAdapter.TrySetResult(true);
        await allSynced.Task.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.Contains(("conv-fast-parent", true), _adapter.ArchiveCalls);
        Assert.Contains(("conv-fast-child", true), _adapter.ArchiveCalls);
    }

    // 行为: AgentBoard/批量归档全部已完成工单在后台异步同步会话并单次立即返回
    [Fact]
    public async Task ArchiveTasksBatch_ViaMcp_ArchivesAllImmediatelyAndSyncsSessionsInBackground()
    {
        TaskItem t1 = CreateRunningTask("已完成工单1", "conv-done-1");
        TaskItem t2 = CreateRunningTask("已完成工单2", "conv-done-2");
        _boardService.MarkCompletedManually(t1.Id, "sha-1", "done");
        _boardService.MarkCompletedManually(t2.Id, "sha-2", "done");

        TaskCompletionSource<bool> releaseAdapter = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> allSynced = new(TaskCreationOptions.RunContinuationsAsynchronously);
        _adapter.ArchiveGate = releaseAdapter.Task;
        _adapter.OnArchiveCall = count =>
        {
            if (count >= 2)
            {
                allSynced.TrySetResult(true);
            }
        };

        JsonDocument resp = await CallMcpToolAsync("board_archive_task", new
        {
            taskId = t1.Id,
            taskIds = new[] { t1.Id, t2.Id },
            archived = true,
            syncInBackground = true
        });

        Assert.Equal(2, resp.RootElement.GetProperty("archivedTaskCount").GetInt32());
        Assert.True(resp.RootElement.GetProperty("sessionSyncPending").GetBoolean());
        Assert.Empty(_boardService.GetBoardSnapshot().Tasks);

        releaseAdapter.TrySetResult(true);
        await allSynced.Task.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.Contains(("conv-done-1", true), _adapter.ArchiveCalls);
        Assert.Contains(("conv-done-2", true), _adapter.ArchiveCalls);
    }

    // 行为: AgentBoard/归档父单即使未显式开启含子单也默认递归归档全部子孙工单及关联会话
    [Fact]
    public async Task ArchiveTask_ParentWithoutIncludeSubtasks_RecursivelyArchivesAllDescendants()
    {
        TaskItem parent = CreateRunningTask("递归父单", "conv-rec-parent");
        TaskItem child = _boardService.CreateTask(new CreateTaskRequest { Title = "递归子单", ParentTaskId = parent.Id, PublishImmediately = true });
        TaskItem grandchild = _boardService.CreateTask(new CreateTaskRequest { Title = "递归孙单", ParentTaskId = child.Id, PublishImmediately = true });
        _boardService.BindExecutionContext(child.Id, "conv-rec-child", "子单会话", "task/t-rec-child", _tempDir);
        _boardService.BindExecutionContext(grandchild.Id, "conv-rec-grandchild", "孙单会话", "task/t-rec-grandchild", _tempDir);

        JsonDocument resp = await CallMcpToolAsync("board_archive_task", new { taskId = parent.Id, archived = true });
        Assert.Equal(3, resp.RootElement.GetProperty("archivedTaskCount").GetInt32());
        Assert.Equal(3, resp.RootElement.GetProperty("archivedSessionCount").GetInt32());
        Assert.Empty(_boardService.GetBoardSnapshot().Tasks);
        Assert.Contains(("conv-rec-parent", true), _adapter.ArchiveCalls);
        Assert.Contains(("conv-rec-child", true), _adapter.ArchiveCalls);
        Assert.Contains(("conv-rec-grandchild", true), _adapter.ArchiveCalls);
    }

    // 行为: AgentBoard/批量归档包含父单时自动递归展开归档全部子单
    [Fact]
    public async Task ArchiveTasksBatch_WithParentTask_RecursivelyArchivesDescendants()
    {
        TaskItem parent = CreateRunningTask("批量父单", "conv-batch-parent");
        TaskItem standalone = CreateRunningTask("独立单", "conv-batch-standalone");
        TaskItem child = _boardService.CreateTask(new CreateTaskRequest { Title = "批量子单", ParentTaskId = parent.Id, PublishImmediately = true });
        _boardService.BindExecutionContext(child.Id, "conv-batch-child", "子单会话", "task/t-batch-child", _tempDir);

        TaskArchiveResult result = await _coordinator.ArchiveTasksBatchAsync(
            [parent.Id, standalone.Id],
            archived: true,
            CancellationToken.None,
            syncSessionsInBackground: false);

        Assert.Equal(3, result.ArchivedTaskCount);
        Assert.Equal(3, result.ArchivedSessionCount);
        Assert.Empty(_boardService.GetBoardSnapshot().Tasks);
        Assert.Contains(("conv-batch-parent", true), _adapter.ArchiveCalls);
        Assert.Contains(("conv-batch-child", true), _adapter.ArchiveCalls);
        Assert.Contains(("conv-batch-standalone", true), _adapter.ArchiveCalls);
    }

    // 行为: AgentBoard/绑定原会话的总单未完成全部直接子单前保持阻塞，子单完成后即使开发槽满也立即唤醒收尾
    [Fact]
    public void WakeBoundParentTask_GuardsUnfinishedSubtasks_AndWakesImmediatelyEvenWhenSlotsAreFull()
    {
        TaskItem parent = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "统筹收尾总单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AutoMerge = false,
            Priority = 50,
            PublishImmediately = false
        });
        _boardService.BindWaitingSession(parent.Id, "conv-designer-parent", "设计会话");
        TaskItem sub = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "子工单",
            ParentTaskId = parent.Id,
            PublishImmediately = false
        });

        // 即使漏填 dependencyIds，存在未完成直接子单时发布总单仍必须进入 Blocked 而非提前 Queued
        TaskItem publishedParent = _boardService.PublishTask(parent.Id);
        Assert.Equal(Enum_TaskStatus.Blocked, publishedParent.Status);

        _boardService.PublishTask(sub.Id);
        TaskItem claimedSub = _boardService.TryClaimNextQueuedTask(_ => true)!;
        Assert.Equal(sub.Id, claimedSub.Id);

        // 先让一条普通开发单占满唯一的并发槽，再完成子单
        CreateRunningTask("占用槽位的普通开发单", "conv-busy-1");
        _boardService.Runtime.UpdateRuntimeSettings(dispatchPaused: null, maxConcurrency: 1);
        _boardService.MarkCompletedManually(sub.Id, "sha-sub", "子工单已完成");

        // 子单完成后总单自动解锁进入 Queued，且尽管开发槽已满 (1/1)，仍可立刻认领唤醒原会话收尾
        TaskItem unlockedParent = _boardService.GetTaskDetail(parent.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Queued, unlockedParent.Status);

        TaskItem? claimed = _boardService.TryClaimNextQueuedTask(task => task.Id == parent.Id);
        Assert.NotNull(claimed);
        Assert.Equal(parent.Id, claimed!.Id);
        Assert.Equal(Enum_TaskStatus.Planning, claimed.Status);
    }

    // 行为: AgentBoard/父单将全部子单设为前置并绑定当前会话等待，子单全部完成后自动唤醒父会话收尾
    [Fact]
    public async Task DesignerParentTask_DependsOnAllSubtasksAndBindsWaitSession_WakesWhenAllSubtasksDone()
    {
        TaskItem parent = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "设计统筹总单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AutoMerge = false,
            PublishImmediately = false
        });
        IReadOnlyList<TaskItem> subs = _boardService.CreateTaskBatch(
        [
            new BatchTaskSpec { TempKey = "s1", Title = "子单A", ParentTaskId = parent.Id, PublishImmediately = false },
            new BatchTaskSpec { TempKey = "s2", Title = "子单B", ParentTaskId = parent.Id, DependsOnTempKeys = ["s1"], PublishImmediately = false }
        ]);
        _boardService.UpdateTask(parent.Id, new UpdateTaskRequest { DependencyIds = subs.Select(s => s.Id).ToList() });
        _boardService.BindWaitingSession(parent.Id, "conv-designer", "设计师总单会话");
        foreach (TaskItem sub in subs) _boardService.PublishTask(sub.Id);
        TaskItem publishedParent = _boardService.PublishTask(parent.Id);
        Assert.Equal(Enum_TaskStatus.Blocked, publishedParent.Status);

        Task<SessionWakeSignal> wakeTask = _wakeHub.WaitForDispatchAsync(parent.Id, CancellationToken.None);
        _boardService.MarkCompletedManually(_boardService.TryClaimNextQueuedTask(_ => true)!.Id, "aaa111", "子单A完成");
        Assert.Equal(Enum_TaskStatus.Blocked, _boardService.GetTaskDetail(parent.Id)!.Task.Status);
        _boardService.MarkCompletedManually(_boardService.TryClaimNextQueuedTask(_ => true)!.Id, "bbb222", "子单B完成");

        TaskItem claimedParent = _boardService.TryClaimNextQueuedTask(_coordinator.CanDispatchTask)!;
        Assert.Equal(parent.Id, claimedParent.Id);
        await _coordinator.DispatchClaimedTaskAsync(claimedParent, CancellationToken.None);

        SessionWakeSignal signal = await wakeTask.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.Equal("DISPATCHED", signal.Outcome);
        Assert.Contains("统筹父单自动收尾", signal.Prompt);
        Assert.Contains("子单A完成", signal.Prompt);
        Assert.Contains("子单B完成", signal.Prompt);
    }

    // 行为: AgentBoard/上游主干持续推进导致的连续变基冲突不累计失败次数且正常回投原会话
    [Fact]
    public async Task ProcessMergeRetry_UpstreamAdvanceRebaseConflicts_DoNotAccumulateRetryCount()
    {
        _config.PreferFreshFixSessionOnMergeFailure = false;
        TaskItem task = CreateRunningTask("上游推进冲突不计数", "conv-upstream-rebase");
        string[] baseHashes = ["base-commit-001", "base-commit-002", "base-commit-003"];

        for (int i = 0; i < baseHashes.Length; i++)
        {
            _boardService.MarkSubmittedForMerge(task.Id, $"第 {i + 1} 次提交合并");
            _gitManager.NextMergeResult = new MergeExecutionResult
            {
                Succeeded = false,
                FailureKind = Enum_MergeFailureKind.RebaseConflict,
                BaseHeadHash = baseHashes[i],
                FailureReason = $"将分支 task/t-{task.Id} 变基到 origin/main 时发生冲突。",
                OutputLog = $"CONFLICT in Docs/ARCHITECTURE.md at {baseHashes[i]}"
            };

            await _coordinator.ProcessMergeAsync(_boardService.PeekNextMergeTask()!, CancellationToken.None);

            TaskItem latest = _boardService.GetTaskDetail(task.Id)!.Task;
            Assert.Equal(Enum_TaskStatus.Running, latest.Status);
            Assert.Equal(0, latest.RetryCount);
            Assert.Equal(i + 1, latest.UpstreamConflictRetryCount);
            Assert.Equal(baseHashes[i], latest.LastMergeConflictBaseHash);
            Assert.True(_mergeWaitHub.HasPendingRetry(task.Id));

            MergeOutcomeSignal signal = await _mergeWaitHub.WaitForMergeOutcomeAsync(task.Id, CancellationToken.None);
            Assert.Equal("MERGE_RETRY", signal.Outcome);
            Assert.Contains("不计入失败次数", signal.Message);
            Assert.False(_mergeWaitHub.HasPendingRetry(task.Id));
        }

        Assert.Equal(0, _adapter.LaunchCount);
    }

    // 行为: AgentBoard/主干未推进时重复变基冲突照常累计失败次数并在超上限后转需介入
    [Fact]
    public async Task ProcessMergeRetry_SameBaseHashRebaseConflict_AccumulatesRetryCountAndFailsOverLimit()
    {
        _config.PreferFreshFixSessionOnMergeFailure = false;
        TaskItem task = CreateRunningTask("同基线重复冲突计数", "conv-same-base");
        const string sameBaseHash = "base-commit-fixed";

        for (int attempt = 1; attempt <= 4; attempt++)
        {
            _boardService.MarkSubmittedForMerge(task.Id, $"提交 #{attempt}");
            _gitManager.NextMergeResult = new MergeExecutionResult
            {
                Succeeded = false,
                FailureKind = Enum_MergeFailureKind.RebaseConflict,
                BaseHeadHash = sameBaseHash,
                FailureReason = "变基冲突未解决",
                OutputLog = "CONFLICT in Foo.cs"
            };

            await _coordinator.ProcessMergeAsync(_boardService.PeekNextMergeTask()!, CancellationToken.None);
            if (attempt < 4)
            {
                _ = await _mergeWaitHub.WaitForMergeOutcomeAsync(task.Id, CancellationToken.None);
            }
        }

        TaskItem finalTask = _boardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Failed, finalTask.Status);
        Assert.Equal(3, finalTask.RetryCount);
        Assert.Equal(1, finalTask.UpstreamConflictRetryCount);
    }

    // 行为: AgentBoard/远端非快进推送拒绝不计入失败次数但受上游冲突保护上限约束
    [Fact]
    public async Task ProcessMergeRetry_PushRejectedAndUpstreamLimit_ProtectsAgainstInfiniteLoop()
    {
        _config.PreferFreshFixSessionOnMergeFailure = false;
        _config.MaxUpstreamConflictRetries = 2;
        TaskItem task = CreateRunningTask("推送被拒与上限保护", "conv-push-rejected");

        for (int attempt = 1; attempt <= 3; attempt++)
        {
            _boardService.MarkSubmittedForMerge(task.Id, $"提交 #{attempt}");
            _gitManager.NextMergeResult = new MergeExecutionResult
            {
                Succeeded = false,
                FailureKind = Enum_MergeFailureKind.PushRejected,
                BaseHeadHash = $"base-push-{attempt}",
                FailureReason = "推送到远端 origin/main 失败。",
                OutputLog = "! [rejected] HEAD -> main (non-fast-forward)"
            };

            await _coordinator.ProcessMergeAsync(_boardService.PeekNextMergeTask()!, CancellationToken.None);
            if (attempt <= 2)
            {
                _ = await _mergeWaitHub.WaitForMergeOutcomeAsync(task.Id, CancellationToken.None);
            }
        }

        TaskItem finalTask = _boardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Failed, finalTask.Status);
        Assert.Equal(0, finalTask.RetryCount);
        Assert.Equal(3, finalTask.UpstreamConflictRetryCount);
    }

    // 行为: AgentBoard/合并重试提示词按失败类型分流，纯推送被拒变基无冲突时不要求重跑全量测试
    [Fact]
    public void BuildMergeRetryPrompt_DifferentiatesPushRejectedAndVerifyFailed()
    {
        TaskItem task = new()
        {
            Id = 121,
            Title = "分流测试",
            BranchName = "task/t-121",
            WorktreePath = "D:/wt/121"
        };

        string pushRejectedPrompt = AgentBoard.Adapters.Prompts.TaskPromptBuilder.BuildMergeRetryPrompt(
            task, "推送被拒", "non-fast-forward", Enum_MergeFailureKind.PushRejected);
        Assert.Contains("无需重跑 `agentboard test run`", pushRejectedPrompt);

        string verifyFailedPrompt = AgentBoard.Adapters.Prompts.TaskPromptBuilder.BuildMergeRetryPrompt(
            task, "测试失败", "Assert failed", Enum_MergeFailureKind.VerifyFailed);
        Assert.DoesNotContain("无需重跑 `agentboard test run`", verifyFailedPrompt);
        Assert.Contains("agentboard test run --task 121 --wait", verifyFailedPrompt);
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
        public Enum_SessionRunState NextRunState { get; set; } = Enum_SessionRunState.Idle;
        private readonly Lock _recordLock = new();
        public List<string> MergedSessionIds { get; } = [];
        public (string SessionId, bool Archived)? LastArchiveCall { get; private set; }
        public List<(string SessionId, bool Archived)> ArchiveCalls { get; } = [];
        public Dictionary<long, List<string>> DiscoveredSessionsByTask { get; } = [];
        public Task? ArchiveGate { get; set; }
        public Action<int>? OnArchiveCall { get; set; }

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
            Task.FromResult(new AdapterSessionStatus { RunState = NextRunState, OpenHint = sessionId });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public async Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
        {
            if (ArchiveGate is not null)
            {
                await ArchiveGate.WaitAsync(cancellationToken).ConfigureAwait(false);
            }

            int totalCount;
            lock (_recordLock)
            {
                LastArchiveCall = (sessionId, archived);
                ArchiveCalls.Add((sessionId, archived));
                totalCount = ArchiveCalls.Count;
            }
            OnArchiveCall?.Invoke(totalCount);
            return true;
        }

        public Task<IReadOnlyList<string>> ListTaskSessionIdsAsync(long taskId, CancellationToken cancellationToken)
        {
            return Task.FromResult<IReadOnlyList<string>>(
                DiscoveredSessionsByTask.TryGetValue(taskId, out List<string>? list) ? list : []);
        }

        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? currentTitle, string mergedCommitHash, CancellationToken cancellationToken)
        {
            MergedSessionIds.Add(sessionId);
            return Task.FromResult(true);
        }

        public string BuildSessionOpenHint(string sessionId) => $"conversation://{sessionId}";
    }

    private sealed class StubMergeVcsProvider : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => VcsCapabilities.GitDefault;
        public MergeExecutionResult NextMergeResult { get; set; } = new()
        {
            Succeeded = true,
            MergedCommitHash = "abc123456789",
            OutputLog = "merged ok"
        };

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("abc123456789");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsWorkspaceLease { BranchName = $"task/t-{task.Id}", WorkspacePath = Path.GetTempPath(), BaselineId = "abc123456789" });
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) =>
            Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(null);
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot { BaselineId = "abc123456789", Fingerprint = "abc123456789", CommitOrRevision = "abc123456789", IsClean = true });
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
            Task.FromResult<string?>("abc123456789");
        public Task<VcsCommitInspection?> InspectCommitsAsync(TaskItem task, int maxCommits, bool includeDiffStat, CancellationToken cancellationToken) =>
            Task.FromResult<VcsCommitInspection?>(new VcsCommitInspection { TaskId = task.Id });
    }
}
