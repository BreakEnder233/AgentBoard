using System.Collections.Concurrent;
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

public sealed class TestExecutionQueueTests : IDisposable
{
    private readonly string _tempDir;
    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier = new();
    private readonly SqliteTaskRepository _repo;
    private readonly TaskBoardService _boardService;
    private readonly ControlledProcessRunner _runner = new();
    private readonly TestExecutionQueueService _testQueue;

    public TestExecutionQueueTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardTestQueueTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);

        _config = new BoardProjectConfig
        {
            RepositoryName = "TestQueueRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrency = 8,
            MaxConcurrentTestRuns = 2,
            VerifyCommands = ["echo verify-step"]
        };

        _repo = new SqliteTaskRepository(Path.Combine(_tempDir, "board.db"));
        _repo.Initialize();
        _boardService = new TaskBoardService(_repo, _config, _notifier);
        _testQueue = new TestExecutionQueueService(
            _boardService,
            _runner,
            _notifier,
            NullLogger<TestExecutionQueueService>.Instance);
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
            // 忽略临时目录释放延迟。
        }
    }

    // 行为: AgentBoard/托管测试队列严格限制并发槽位，允许合并验证与重试工单插队但不顶替运行中任务
    [Fact]
    public async Task TestQueue_LimitsConcurrency_PrioritizesMergeAndRetry_WithoutPreemptingRunning()
    {
        TaskItem t1 = CreateRunningTask("开发单1", priority: 50);
        TaskItem t2 = CreateRunningTask("开发单2", priority: 50);
        TaskItem t3 = CreateRunningTask("普通排队单3", priority: 80);
        TaskItem tRetry = CreateRunningTask("合并失败重试单", priority: 40);
        _boardService.MarkSubmittedForMerge(tRetry.Id, "提交");
        _boardService.MarkMergeRetryNeededWithOutcome(tRetry.Id, "验证失败", "verify failed", Enum_MergeFailureKind.VerifyFailed, "base-1");

        TestRunRecord r1 = _testQueue.EnqueueTaskTestRun(t1.Id);
        TestRunRecord r2 = _testQueue.EnqueueTaskTestRun(t2.Id);
        await _runner.WaitUntilStartedCountAsync(2);

        TestRunRecord r3 = _testQueue.EnqueueTaskTestRun(t3.Id);
        TestRunRecord rRetry = _testQueue.EnqueueTaskTestRun(tRetry.Id);

        TaskCompletionSource<bool> mergeSlotEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> releaseMergeSlot = new(TaskCreationOptions.RunContinuationsAsynchronously);
        Task<string> mergeTask = _testQueue.RunWithMergeVerifySlotAsync(
            999,
            "合并插队单",
            "default",
            async (_, reportProgress) =>
            {
                reportProgress(0, 2, "dotnet build");
                mergeSlotEntered.TrySetResult(true);
                await releaseMergeSlot.Task;
                reportProgress(2, 2, "dotnet test");
                return "merged-ok";
            },
            CancellationToken.None);

        TestQueueSnapshot snap = _testQueue.GetSnapshot();
        Assert.Equal(2, snap.ActiveCount);
        Assert.Equal(3, snap.QueuedCount);
        Assert.Equal(Enum_TestRunKind.MergeVerify, snap.Queued[0].Kind);
        Assert.Equal(tRetry.Id, snap.Queued[1].TaskId);
        Assert.Equal(t3.Id, snap.Queued[2].TaskId);
        Assert.False(mergeSlotEntered.Task.IsCompleted);

        // 放行 t1：MergeVerify 插队拿到槽位，t2 未被顶替仍在运行
        _runner.ReleaseWorkdir(t1.WorktreePath!);
        await mergeSlotEntered.Task.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.Equal(Enum_TestRunStatus.Succeeded, (await _testQueue.WaitForCompletionAsync(r1.RunId, CancellationToken.None))!.Status);
        Assert.Equal(Enum_TestRunStatus.Running, _testQueue.GetRun(r2.RunId)!.Status);

        // 释放合并槽：重试工单 tRetry 优先于普通工单 t3 拿到槽位
        releaseMergeSlot.TrySetResult(true);
        Assert.Equal("merged-ok", await mergeTask.WaitAsync(TimeSpan.FromSeconds(5)));
        await _runner.WaitUntilWorkdirStartedAsync(tRetry.WorktreePath!);
        Assert.Equal(Enum_TestRunStatus.Queued, _testQueue.GetRun(r3.RunId)!.Status);

        // 动态调大并发到 3：t3 立刻拉起执行
        _boardService.Runtime.UpdateRuntimeSettings(null, null, maxConcurrentTestRuns: 3);
        _testQueue.NotifyConcurrencyLimitChanged();
        await _runner.WaitUntilWorkdirStartedAsync(t3.WorktreePath!);

        _runner.ReleaseAll();
        Assert.Equal(Enum_TestRunStatus.Succeeded, (await _testQueue.WaitForCompletionAsync(r2.RunId, CancellationToken.None))!.Status);
        Assert.Equal(Enum_TestRunStatus.Succeeded, (await _testQueue.WaitForCompletionAsync(rRetry.RunId, CancellationToken.None))!.Status);
        Assert.Equal(Enum_TestRunStatus.Succeeded, (await _testQueue.WaitForCompletionAsync(r3.RunId, CancellationToken.None))!.Status);
    }

    // 行为: AgentBoard/合并队列中曾失败或上游冲突退回的工单优先于新提交工单出队
    [Fact]
    public void PeekNextMergeTask_PrioritizesPreviouslyFailedOrConflictedTasks()
    {
        TaskItem freshHigh = CreateRunningTask("首次高优单", priority: 100);
        TaskItem retriedOnce = CreateRunningTask("重试一次单", priority: 50);
        TaskItem retriedTwice = CreateRunningTask("上游冲突两次单", priority: 30);

        _boardService.MarkSubmittedForMerge(retriedOnce.Id, "首次提交");
        _boardService.MarkMergeRetryNeededWithOutcome(retriedOnce.Id, "测试失败", "log", Enum_MergeFailureKind.VerifyFailed, "h1");

        _boardService.MarkSubmittedForMerge(retriedTwice.Id, "首次提交");
        _boardService.MarkMergeRetryNeededWithOutcome(retriedTwice.Id, "冲突1", "log", Enum_MergeFailureKind.RebaseConflict, "h1");
        _boardService.MarkSubmittedForMerge(retriedTwice.Id, "二次提交");
        _boardService.MarkMergeRetryNeededWithOutcome(retriedTwice.Id, "冲突2", "log", Enum_MergeFailureKind.RebaseConflict, "h2");

        _boardService.MarkSubmittedForMerge(freshHigh.Id, "首次提交");
        _boardService.MarkSubmittedForMerge(retriedOnce.Id, "修复重提");
        _boardService.MarkSubmittedForMerge(retriedTwice.Id, "修复重提");

        Assert.Equal(retriedTwice.Id, _boardService.PeekNextMergeTask()!.Id);
        _boardService.MarkMergeSucceeded(retriedTwice.Id, "commit-a");

        Assert.Equal(retriedOnce.Id, _boardService.PeekNextMergeTask()!.Id);
        _boardService.MarkMergeSucceeded(retriedOnce.Id, "commit-b");

        Assert.Equal(freshHigh.Id, _boardService.PeekNextMergeTask()!.Id);
    }

    // 行为: AgentBoard/MCP托管测试工具可提交队列、查询队列快照并热更新测试并发上限
    [Fact]
    public async Task McpTestTools_EnqueueQueryAndUpdateTestConcurrencyLimit()
    {
        TaskItem task = CreateRunningTask("MCP测试工具单", priority: 50);
        _runner.AutoComplete = true;

        HarnessAdapterRegistry registry = new([new NoopAdapter()]);
        SessionWakeHub wakeHub = new(_notifier);
        TaskExecutionCoordinator coordinator = new(
            _boardService,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            new NoopVcsWorkspaceProvider());
        BoardMcpToolDispatcher mcp = new(
            _boardService,
            coordinator,
            registry,
            wakeHub,
            testQueueService: _testQueue);

        using JsonDocument runResp = await CallToolAsync(mcp, "board_run_tests", new { taskId = task.Id, verifyPreset = "default" });
        string runId = runResp.RootElement.GetProperty("runId").GetString()!;
        Assert.Contains($"agentboard wait test {runId}", runResp.RootElement.GetProperty("waitTestCommand").GetString());

        TestRunRecord? completed = await _testQueue.WaitForCompletionAsync(runId, CancellationToken.None);
        Assert.NotNull(completed);
        Assert.Equal(Enum_TestRunStatus.Succeeded, completed!.Status);

        using JsonDocument runtimeResp = await CallToolAsync(mcp, "board_update_runtime", new { maxConcurrentTestRuns = 4, testMaxCpuCores = 1 });
        Assert.Equal(4, runtimeResp.RootElement.GetProperty("maxConcurrentTestRuns").GetInt32());
        int expectedCores = Environment.ProcessorCount > 1 ? 1 : 0;
        Assert.Equal(expectedCores, runtimeResp.RootElement.GetProperty("testMaxCpuCores").GetInt32());
        Assert.Equal(expectedCores, _boardService.GetBoardSnapshot().TestMaxCpuCores);
        Assert.True(_boardService.GetBoardSnapshot().TotalLogicalProcessors >= 1);

        using JsonDocument queueResp = await CallToolAsync(mcp, "board_get_test_queue", new { });
        Assert.Equal(4, queueResp.RootElement.GetProperty("maxConcurrentTestRuns").GetInt32());
    }

    // 行为: AgentBoard/QueuesPaused与HibernateActive时TestQueueSnapshot暴露告警诊断且board_update_runtime可恢复队列
    [Fact]
    public async Task QueuesPausedAndHibernate_ExposeDiagnostics_AndMcpUpdateRuntimeResumesQueuedRun()
    {
        _boardService.Runtime.UpdateRuntimeSettings(null, null, maxConcurrentTestRuns: 1);
        _boardService.Runtime.SetHibernateState(hibernateActive: true, dispatchPaused: true, queuesPaused: true, persist: false);

        TestQueueSnapshot hibernateSnap = _testQueue.GetSnapshot();
        Assert.True(hibernateSnap.QueuesPaused);
        Assert.Contains(hibernateSnap.Diagnostics, d => d.Code == "QUEUES_PAUSED_HIBERNATE" && d.Severity == "Warning");

        _boardService.Runtime.SetHibernateState(hibernateActive: false, dispatchPaused: false, queuesPaused: true, persist: false);
        TestQueueSnapshot pausedSnap = _testQueue.GetSnapshot();
        Assert.True(pausedSnap.QueuesPaused);
        Assert.Contains(pausedSnap.Diagnostics, d => d.Code == "QUEUES_PAUSED" && d.Severity == "Warning");

        TaskItem task = CreateRunningTask("MCP恢复队列测试", priority: 50);
        HarnessAdapterRegistry registry = new([]);
        SessionWakeHub wakeHub = new(_notifier);
        TaskExecutionCoordinator coordinator = new(
            _boardService,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            new NoopVcsWorkspaceProvider());
        BoardMcpToolDispatcher mcp = new(
            _boardService,
            coordinator,
            registry,
            wakeHub,
            testQueueService: _testQueue);

        using JsonDocument runResp = await CallToolAsync(mcp, "board_run_tests", new { taskId = task.Id, verifyPreset = "default" });
        string runId = runResp.RootElement.GetProperty("runId").GetString()!;
        Assert.True(runResp.RootElement.GetProperty("queuesPaused").GetBoolean());
        Assert.Contains("queuesPaused=true", runResp.RootElement.GetProperty("instruction").GetString());
        Assert.Equal("Queued", runResp.RootElement.GetProperty("status").GetString());

        using JsonDocument resumeResp = await CallToolAsync(mcp, "board_update_runtime", new { queuesPaused = false });
        Assert.False(resumeResp.RootElement.GetProperty("queuesPaused").GetBoolean());

        _runner.ReleaseWorkdir(task.WorktreePath!);
        TestRunRecord? completed = await _testQueue.WaitForCompletionAsync(runId, CancellationToken.None);
        Assert.NotNull(completed);
        Assert.Equal(Enum_TestRunStatus.Succeeded, completed!.Status);

        TestQueueSnapshot resumedSnap = _testQueue.GetSnapshot();
        Assert.False(resumedSnap.QueuesPaused);
        Assert.DoesNotContain(resumedSnap.Diagnostics, d => d.Code is "QUEUES_PAUSED" or "QUEUES_PAUSED_HIBERNATE");
    }

    // 行为: AgentBoard/托管测试与合并验证实时上报步骤进度并持久化测试并发时段供并行度曲线统计
    [Fact]
    public async Task TestProgressAndTimeline_TracksLiveStepProgressAndTestConcurrencyCurve()
    {
        SqliteTaskTimelineRepository timelineRepo = new(Path.Combine(_tempDir, "board.db"));
        SqliteTagRepository tagRepo = new(Path.Combine(_tempDir, "board.db"));
        TagService tagService = new(tagRepo, _notifier);
        TimelineAnalyticsService timelineService = new(_repo, timelineRepo, tagService, _boardService.Runtime);

        TestExecutionQueueService trackedQueue = new(
            _boardService,
            _runner,
            _notifier,
            NullLogger<TestExecutionQueueService>.Instance,
            timelineRepo);

        TaskItem t1 = CreateRunningTask("进度与曲线单1", priority: 50);
        TaskItem t2 = CreateRunningTask("进度与曲线单2", priority: 50);

        DateTimeOffset windowStart = DateTimeOffset.UtcNow.AddSeconds(-1);
        TestRunRecord r1 = trackedQueue.EnqueueTaskTestRun(t1.Id);
        TestRunRecord r2 = trackedQueue.EnqueueTaskTestRun(t2.Id);
        await _runner.WaitUntilStartedCountAsync(2);

        TestRunRecord? live1 = trackedQueue.GetLatestRunForTask(t1.Id);
        Assert.NotNull(live1);
        Assert.Equal(Enum_TestRunStatus.Running, live1!.Status);
        Assert.Equal(1, live1.TotalStepCount);
        Assert.Equal(1, live1.CurrentStepIndex);
        Assert.Equal("echo verify-step", live1.CurrentStepCommand);

        await Task.Delay(50);
        _runner.ReleaseAll();
        await trackedQueue.WaitForCompletionAsync(r1.RunId, CancellationToken.None);
        await trackedQueue.WaitForCompletionAsync(r2.RunId, CancellationToken.None);

        TimelineReport report = timelineService.BuildReport(windowStart, DateTimeOffset.UtcNow.AddSeconds(1));
        Assert.Equal(2, report.MaxConcurrentTestRuns);
        Assert.Equal(2, report.PeakTestConcurrency);
        Assert.True(report.AverageTestConcurrency > 0);
        Assert.Contains(report.ConcurrencySeries, p => p.ActiveTestCount == 2);
    }

    // 行为: AgentBoard/托管测试运行或排队中的工单不会在零消耗等待期间被误判为停滞会话
    [Fact]
    public async Task ManagedSessionHealth_ExemptsTasksWithActiveOrQueuedManagedTests()
    {
        TaskItem runningTestTask = CreateRunningTask("测试运行中单", priority: 50);
        TaskItem queuedTestTask = CreateRunningTask("测试排队中单", priority: 50);
        TaskItem idleTask = CreateRunningTask("无等待闲置单", priority: 50);
        _boardService.Runtime.UpdateRuntimeSettings(null, null, maxConcurrentTestRuns: 1);

        TestRunRecord run1 = _testQueue.EnqueueTaskTestRun(runningTestTask.Id);
        await _runner.WaitUntilStartedCountAsync(1);
        TestRunRecord run2 = _testQueue.EnqueueTaskTestRun(queuedTestTask.Id);

        TaskExecutionCoordinator coordinator = new(
            _boardService, new HarnessAdapterRegistry([new NoopAdapter()]),
            new SessionWakeHub(_notifier), NullLogger<TaskExecutionCoordinator>.Instance, new NoopVcsWorkspaceProvider());
        TaskMessageService messageService = new(_repo, new SqliteTaskMessageRepository(Path.Combine(_tempDir, "board.db")), _notifier);
        ExternalSessionMonitorBackgroundService monitor = new(
            _boardService, coordinator,
            new CollaborationWaitHub(_boardService, messageService, _notifier), new MergeWaitHub(_boardService, _notifier),
            _testQueue, NullLogger<ExternalSessionMonitorBackgroundService>.Instance, new NoopVcsWorkspaceProvider());

        DateTimeOffset t0 = DateTimeOffset.UtcNow;
        await monitor.PollManagedSessionHealthAsync(t0);
        await monitor.PollManagedSessionHealthAsync(t0.AddSeconds(_config.StaleSessionIdleSeconds + 5));

        IReadOnlyList<long> staleDuringTest = _boardService.Runtime.GetStaleSessionTaskIds();
        Assert.DoesNotContain(runningTestTask.Id, staleDuringTest);
        Assert.DoesNotContain(queuedTestTask.Id, staleDuringTest);
        Assert.Contains(idleTask.Id, staleDuringTest);

        _runner.ReleaseAll();
        await _testQueue.WaitForCompletionAsync(run1.RunId, CancellationToken.None);
        await _testQueue.WaitForCompletionAsync(run2.RunId, CancellationToken.None);

        DateTimeOffset tAfter = t0.AddSeconds(_config.StaleSessionIdleSeconds + 10);
        await monitor.PollManagedSessionHealthAsync(tAfter);
        Assert.DoesNotContain(runningTestTask.Id, _boardService.Runtime.GetStaleSessionTaskIds());
        await monitor.PollManagedSessionHealthAsync(tAfter.AddSeconds(_config.StaleSessionIdleSeconds + 5));
        Assert.Contains(runningTestTask.Id, _boardService.Runtime.GetStaleSessionTaskIds());
    }

    // 行为: AgentBoard/进程限流策略正确计算CPU亲和掩码并清理工作区testhost.exe副本保留testhost.dll
    [Fact]
    public void ProcessExecutionPolicy_ComputesAffinityMaskAndRemovesPerWorktreeTestHostExe()
    {
        Assert.Equal((nint)0, ProcessExecutionPolicyHelper.BuildProcessorAffinityMask(0, 16));
        Assert.Equal((nint)0, ProcessExecutionPolicyHelper.BuildProcessorAffinityMask(16, 16));
        Assert.Equal((nint)0x5555, ProcessExecutionPolicyHelper.BuildProcessorAffinityMask(8, 16));
        Assert.Equal((nint)0x0055, ProcessExecutionPolicyHelper.BuildProcessorAffinityMask(4, 16));
        Assert.Equal(4, ProcessExecutionPolicyHelper.ResolveXunitMaxParallelThreads(8, 16));
        Assert.Equal(
            "dotnet test Engine/GalaxyBox.sln --no-build -- xUnit.MaxParallelThreads=4",
            ProcessExecutionPolicyHelper.ApplyXunitParallelLimitToShellCommand(
                "dotnet test Engine/GalaxyBox.sln --no-build",
                new ProcessExecutionOptions { MaxCpuCores = 8 },
                totalLogicalProcessorsOverride: 16));

        System.Diagnostics.ProcessStartInfo startInfo = new("dotnet");
        ProcessExecutionPolicyHelper.ApplyStartInfoOptions(startInfo, new ProcessExecutionOptions { MaxCpuCores = 1, UseBelowNormalPriority = true });
        if (Environment.ProcessorCount > 1)
        {
            Assert.Equal("1", startInfo.Environment["DOTNET_PROCESSOR_COUNT"]);
            Assert.Equal("1", startInfo.Environment["MSBUILDDISABLENODEREUSE"]);
            Assert.Equal("1", startInfo.Environment["DOTNET_CLI_DO_NOT_USE_MSBUILD_SERVER"]);
            Assert.Equal("false", startInfo.Environment["UseSharedCompilation"]);
        }

        string testBin = Path.Combine(_tempDir, "Engine", "tests", "GalaxyBox.Core.Tests", "bin", "Debug", "net10.0");
        Directory.CreateDirectory(testBin);
        string exePath = Path.Combine(testBin, "testhost.exe");
        string dllPath = Path.Combine(testBin, "testhost.dll");
        File.WriteAllText(exePath, "stub");
        File.WriteAllText(dllPath, "stub");

        int removed = ProcessExecutionPolicyHelper.RemovePerWorktreeTestHostExecutables(_tempDir);
        if (OperatingSystem.IsWindows())
        {
            Assert.Equal(1, removed);
            Assert.False(File.Exists(exePath));
            Assert.True(File.Exists(dllPath));
        }
    }

    // 行为: AgentBoard/热更新队列暂停仅排空运行中任务并保留排队测试与已验证树缓存供重启恢复
    [Fact]
    public async Task QueuesPausedAndPersistence_DrainsActiveOnlyAndRestoresQueuedRunsAndVerifiedTrees()
    {
        SqliteTestQueueStateRepository stateRepo = new(Path.Combine(_tempDir, "board.db"));
        stateRepo.Initialize();
        _boardService.Runtime.UpdateRuntimeSettings(null, null, maxConcurrentTestRuns: 1);

        TestExecutionQueueService queue1 = new(
            _boardService, _runner, _notifier, NullLogger<TestExecutionQueueService>.Instance, stateRepository: stateRepo);

        TaskItem t1 = CreateRunningTask("排空当前单", priority: 50);
        TaskItem t2 = CreateRunningTask("保留排队单", priority: 60);
        TestRunRecord r1 = queue1.EnqueueTaskTestRun(t1.Id);
        await _runner.WaitUntilStartedCountAsync(1);

        _boardService.Runtime.UpdateRuntimeSettings(null, null, queuesPaused: true);
        TestRunRecord r2 = queue1.EnqueueTaskTestRun(t2.Id);
        Assert.Equal(Enum_TestRunStatus.Queued, r2.Status);

        _runner.ReleaseWorkdir(t1.WorktreePath!);
        TestRunRecord? done1 = await queue1.WaitForCompletionAsync(r1.RunId, CancellationToken.None);
        Assert.Equal(Enum_TestRunStatus.Succeeded, done1!.Status);
        Assert.True(done1.ReusableForMerge);

        // 队列暂停状态下，t1 完成后 t2 仍保持 Queued 且不会自动开跑。
        Assert.Equal(0, queue1.GetSnapshot().ActiveCount);
        Assert.Equal(1, queue1.GetSnapshot().QueuedCount);

        // 模拟热更新重启：解除暂停并构建新实例，原 RunId 排队测试与 t1 的代码树缓存均完整恢复。
        _boardService.Runtime.UpdateRuntimeSettings(null, null, queuesPaused: false);
        ControlledProcessRunner runner2 = new() { AutoComplete = true };
        TestExecutionQueueService queue2 = new(
            _boardService, runner2, _notifier, NullLogger<TestExecutionQueueService>.Instance, stateRepository: stateRepo);

        Assert.True(queue2.TryFindReusableVerifiedTree(t1.Id, "default", "mock-hash", out string? restoredRunId));
        Assert.Equal(r1.RunId, restoredRunId);

        TestRunRecord? done2 = await queue2.WaitForCompletionAsync(r2.RunId, CancellationToken.None);
        Assert.NotNull(done2);
        Assert.Equal(Enum_TestRunStatus.Succeeded, done2!.Status);
        await queue1.DisposeAsync();
        await queue2.DisposeAsync();
        Assert.Empty(stateRepo.LoadQueuedRuns());
    }

    // 行为: SmartTestAdvisorService 零调度锁依赖，可独立执行配置健康检查、预览展开与草案生成
    [Fact]
    public async Task SmartTestAdvisorService_WorksIndependentlyWithoutQueueLock()
    {
        _config.SmartTest = new SmartTestConfig
        {
            FallbackCommand = "echo full-suite",
            Shards =
            [
                new DeclarativeTestShardConfig
                {
                    Label = "Core",
                    ShellCommand = "echo core-suite",
                    MatchPatterns = ["Src/**"]
                }
            ]
        };

        SmartTestAdvisorService advisor = new(_boardService, _runner, _notifier);
        SmartTestConfigHealthSnapshot health = advisor.GetConfigHealthSnapshot();
        Assert.NotNull(health);

        SmartTestPreviewResult preview = await advisor.PreviewSmartTestAsync(
            preset: null,
            changedPaths: ["Src/Demo.cs"],
            forceFull: false,
            cancellationToken: CancellationToken.None);
        Assert.NotNull(preview);
        Assert.NotNull(preview.ConfigHealth);
        Assert.Single(preview.ChangedPaths);
        Assert.NotEmpty(preview.PreviewSteps);

        SmartTestAutoDraftResult draft = advisor.GenerateSmartTestDraft(preset: null, writeFile: false);
        Assert.NotNull(draft);
        Assert.Equal(_testQueue.SmartTestAdvisor.GetConfigHealthSnapshot().Status, _testQueue.GetConfigHealthSnapshot().Status);
        Assert.Equal(_testQueue.SmartTestAdvisor.GetConfigHealthSnapshot().Preset, _testQueue.GetConfigHealthSnapshot().Preset);
    }

    // 行为: AgentBoard/合并冲突独占锁定合并队列阻止其他工单插队，直至合入成功或失败超限转需介入后自动解锁
    [Fact]
    public void MergeConflictExclusiveLock_BlocksOtherMergesUntilSucceededOrFailed()
    {
        TaskItem conflicted = CreateRunningTask("冲突单", priority: 50);
        TaskItem bystander = CreateRunningTask("旁观高优单", priority: 90);
        _boardService.MarkSubmittedForMerge(conflicted.Id, "提交1");
        _boardService.MarkSubmittedForMerge(bystander.Id, "提交2");

        // 冲突单遇到变基冲突 -> 立即独占合并锁，期间即使旁观高优单在 MergeQueued 也不会被拉入合入。
        _boardService.MarkMergeRetryNeededWithOutcome(
            conflicted.Id, "rebase 冲突", "conflict", Enum_MergeFailureKind.RebaseConflict, "base-1");
        Assert.Equal(conflicted.Id, _boardService.Runtime.MergeLockTaskId);
        Assert.Null(_boardService.PeekNextMergeTask());

        // 冲突单重提后优先被拉入；若随后因别的原因失败但未超限仍保持独占，超限转 Failed 后自动解锁放行旁观单。
        _boardService.MarkSubmittedForMerge(conflicted.Id, "冲突已解重提");
        Assert.Equal(conflicted.Id, _boardService.PeekNextMergeTask()!.Id);
        _boardService.MarkMergeRetryNeededWithOutcome(
            conflicted.Id, "验证失败1", "err", Enum_MergeFailureKind.VerifyFailed, "base-1");
        Assert.Equal(conflicted.Id, _boardService.Runtime.MergeLockTaskId);
        Assert.Null(_boardService.PeekNextMergeTask());

        _boardService.MarkSubmittedForMerge(conflicted.Id, "修复重提2");
        _boardService.MarkMergeRetryNeededWithOutcome(
            conflicted.Id, "验证失败2", "err", Enum_MergeFailureKind.VerifyFailed, "base-1");
        _boardService.MarkSubmittedForMerge(conflicted.Id, "修复重提3");
        _boardService.MarkMergeRetryNeededWithOutcome(
            conflicted.Id, "验证失败3超限", "err", Enum_MergeFailureKind.VerifyFailed, "base-1");
        Assert.Equal(Enum_TaskStatus.Failed, _boardService.GetTaskDetail(conflicted.Id)!.Task.Status);
        Assert.Null(_boardService.Runtime.MergeLockTaskId);
        Assert.Equal(bystander.Id, _boardService.PeekNextMergeTask()!.Id);

        // 验证合入成功同样立即解锁。
        _boardService.MarkMergeRetryNeededWithOutcome(
            bystander.Id, "push 被拒", "non-ff", Enum_MergeFailureKind.PushRejected, "base-2");
        Assert.Equal(bystander.Id, _boardService.Runtime.MergeLockTaskId);
        _boardService.MarkSubmittedForMerge(bystander.Id, "重提");
        _boardService.MarkMergeSucceeded(bystander.Id, "commit-ok");
        Assert.Null(_boardService.Runtime.MergeLockTaskId);
    }

    private TaskItem CreateRunningTask(string title, int priority)
    {
        TaskItem created = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = title,
            Priority = priority,
            PublishImmediately = true
        });
        TaskItem claimed = _boardService.TryClaimNextQueuedTask(_ => true)!;
        string wtDir = Path.Combine(_tempDir, $"wt-{claimed.Id}");
        Directory.CreateDirectory(wtDir);
        return _boardService.BindExecutionContext(claimed.Id, $"sess-{claimed.Id}", title, $"task/t-{claimed.Id}", wtDir);
    }

    private static async Task<JsonDocument> CallToolAsync(BoardMcpToolDispatcher mcp, string name, object arguments)
    {
        string body = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name, arguments }
        });
        string? raw = await mcp.HandleJsonRpcAsync(body, CancellationToken.None);
        using JsonDocument envelope = JsonDocument.Parse(raw!);
        JsonElement result = envelope.RootElement.GetProperty("result");
        Assert.False(result.GetProperty("isError").GetBoolean(), result.GetRawText());
        return JsonDocument.Parse(result.GetProperty("structuredContent").GetRawText());
    }

    private sealed class ControlledProcessRunner : IProcessRunner
    {
        private readonly ConcurrentDictionary<string, TaskCompletionSource<bool>> _startedByWorkdir = new(StringComparer.OrdinalIgnoreCase);
        private readonly ConcurrentDictionary<string, TaskCompletionSource<bool>> _releaseByWorkdir = new(StringComparer.OrdinalIgnoreCase);
        private int _startedCount;
        private readonly List<(int Target, TaskCompletionSource<bool> Tcs)> _countWaiters = [];
        private readonly Lock _lock = new();

        public bool AutoComplete { get; set; }

        public Task WaitUntilStartedCountAsync(int target)
        {
            lock (_lock)
            {
                if (_startedCount >= target)
                {
                    return Task.CompletedTask;
                }

                TaskCompletionSource<bool> tcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
                _countWaiters.Add((target, tcs));
                return tcs.Task.WaitAsync(TimeSpan.FromSeconds(5));
            }
        }

        public Task WaitUntilWorkdirStartedAsync(string workdir)
        {
            return _startedByWorkdir
                .GetOrAdd(workdir, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously))
                .Task.WaitAsync(TimeSpan.FromSeconds(5));
        }

        public void ReleaseWorkdir(string workdir)
        {
            _releaseByWorkdir
                .GetOrAdd(workdir, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously))
                .TrySetResult(true);
        }

        public void ReleaseAll()
        {
            AutoComplete = true;
            foreach (TaskCompletionSource<bool> tcs in _releaseByWorkdir.Values)
            {
                tcs.TrySetResult(true);
            }
        }

        public Task<CommandExecutionResult> RunAsync(
            string executable,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            // 供 git status / rev-parse 快速返回
            string output = arguments.Count > 0 && arguments[0] == "status" ? string.Empty : "mock-hash";
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = output });
        }

        public async Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            _startedByWorkdir
                .GetOrAdd(workingDirectory, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously))
                .TrySetResult(true);

            lock (_lock)
            {
                _startedCount++;
                foreach ((int target, TaskCompletionSource<bool> tcs) in _countWaiters)
                {
                    if (_startedCount >= target)
                    {
                        tcs.TrySetResult(true);
                    }
                }
            }

            if (!AutoComplete)
            {
                TaskCompletionSource<bool> gate = _releaseByWorkdir
                    .GetOrAdd(workingDirectory, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously));
                await gate.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
            }

            return new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" };
        }
    }

    private sealed class NoopAdapter : IHarnessAdapter
    {
        public string Name => "antigravity";
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "s", SessionTitle = request.SessionTitle, OpenHint = "s" });
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle, OpenHint = sessionId });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<IReadOnlyList<string>> ListTaskSessionIdsAsync(long taskId, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlyList<string>>([]);
        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? currentTitle, string mergedCommitHash, CancellationToken cancellationToken) =>
            Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class NoopVcsWorkspaceProvider : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => VcsCapabilities.GitDefault;
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) => Task.FromResult<string?>("h");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsWorkspaceLease { BranchName = $"task/t-{task.Id}", WorkspacePath = Path.GetTempPath(), BaselineId = "h" });
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(null);
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot { BaselineId = "h", Fingerprint = "h", CommitOrRevision = "h", IsClean = true });
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "h" });
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<string?> VerifyReadyForDeliveryAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult<string?>("h");
        public Task<VcsCommitInspection?> InspectCommitsAsync(TaskItem task, int maxCommits, bool includeDiffStat, CancellationToken cancellationToken) =>
            Task.FromResult<VcsCommitInspection?>(new VcsCommitInspection { TaskId = task.Id });
    }
}
