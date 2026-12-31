using System.Collections.Concurrent;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class SmartTestAndQueuePriorityTests : IDisposable
{
    private readonly string _tempDir;
    private readonly string _dbPath;

    public SmartTestAndQueuePriorityTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"agentboard-smart-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempDir);
        _dbPath = Path.Combine(_tempDir, "board.db");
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
            // Windows 临时目录释放延迟时忽略。
        }
    }

    private static SmartTestConfig LoadSampleSmartTestConfig()
    {
        string path = Path.Combine(AppContext.BaseDirectory, "TestData", "SampleGalaxyBoxSmartTest.json");
        JsonSerializerOptions options = new()
        {
            PropertyNameCaseInsensitive = true,
            Converters = { new JsonStringEnumConverter() }
        };
        return JsonSerializer.Deserialize<SmartTestConfig>(File.ReadAllText(path), options)!;
    }

    [Fact]
    public void SmartExpander_DocsAndGodotOnlyChanges_SkipsCoreTests()
    {
        string[] knownDirs = ["Rpg", "Server", "Net", "Content", "Physics"];
        TestAffinityConfig affinity = new()
        {
            AliasSections = new Dictionary<string, IReadOnlyDictionary<string, string[]>>
            {
                ["aliases"] = new Dictionary<string, string[]> { ["Items"] = ["Server"] }
            }
        };

        List<ExpandedVerifyStep> steps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Docs/DESIGN.md", "Godot/galaxy-box/scripts/Hud.cs"],
            LoadSampleSmartTestConfig(),
            knownDirs,
            affinity,
            workingDirectory: null,
            forceFullSharded: false);

        Assert.Empty(steps);
    }

    [Fact]
    public void SmartExpander_LocalCoreModuleChange_SelectsOnlyAffectedDirsWithoutServer()
    {
        string[] knownDirs = ["Rpg", "Server", "Net", "Content", "Physics"];
        TestAffinityConfig affinity = new()
        {
            AliasSections = new Dictionary<string, IReadOnlyDictionary<string, string[]>>
            {
                ["aliases"] = new Dictionary<string, string[]> { ["Items"] = ["Server"] }
            }
        };

        List<ExpandedVerifyStep> steps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Engine/src/GalaxyBox.Core/Rpg/QuestService.cs", "Docs/Core/Rpg/README.md"],
            LoadSampleSmartTestConfig(),
            knownDirs,
            affinity,
            workingDirectory: null,
            forceFullSharded: false);

        Assert.Single(steps);
        Assert.Equal("dotnet", steps[0].Executable);
        Assert.NotNull(steps[0].Arguments);
        string filter = steps[0].Arguments![^1];
        Assert.Contains("FullyQualifiedName~GalaxyBox.Core.Tests.Rpg.", filter);
        Assert.Contains("ArchitectureTests", filter);
        Assert.DoesNotContain("ServerHost", filter);
    }

    [Fact]
    public void SmartExpander_TestOnlyFileChange_UsesPinpointClassFilter()
    {
        string[] knownDirs = ["Rpg", "Server", "Net"];
        List<ExpandedVerifyStep> steps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Engine/tests/GalaxyBox.Core.Tests/Server/ServerHostGravityTests.cs"],
            LoadSampleSmartTestConfig(),
            knownDirs,
            TestAffinityConfig.Empty,
            workingDirectory: null,
            forceFullSharded: false);

        Assert.Single(steps);
        Assert.Equal("FullyQualifiedName~ServerHostGravityTests", steps[0].Arguments![^1]);
    }

    [Fact]
    public void SmartExpander_ModdingBaseLayerChange_ProducesNineBalancedZeroLeakShards()
    {
        string[] knownDirs = ["Rpg", "Server", "Net", "Content", "Physics"];
        List<ExpandedVerifyStep> steps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Engine/src/GalaxyBox.Modding/Contracts/ItemDef.cs"],
            LoadSampleSmartTestConfig(),
            knownDirs,
            TestAffinityConfig.Empty,
            workingDirectory: null,
            forceFullSharded: false);

        Assert.Equal(9, steps.Count);
        Assert.Contains(steps, s => s.Arguments![^1] == "Isolation=Physics");
        Assert.Contains(steps, s => s.Arguments![^1].Contains("FullyQualifiedName!~GalaxyBox.Core.Tests.Server."));
        Assert.Contains(steps, s => s.Arguments![^1].Contains("Isolation=Server&Isolation!=Physics"));
        Assert.Contains(steps, s => s.Arguments![^1].Contains("FullyQualifiedName!~E2ETests"));
    }

    [Fact]
    public async Task ManagedTestQueue_YieldsToPendingMergeQueue_AndAllowsMergeLockOwnerImmediately()
    {
        (TaskBoardService board, SqliteTaskTimelineRepository timeline, TestExecutionQueueService queue, StepGateRunner runner) =
            CreateTestHarness(["step-1"]);

        TaskItem mergeTask = CreateRunningTaskWithWorktree(board, "待合入工单", priority: 50);
        board.MarkSubmittedForMerge(mergeTask.Id, "ready");

        TaskItem devTask = CreateRunningTaskWithWorktree(board, "开发测试工单", priority: 90);
        TaskItem lockTask = CreateRunningTaskWithWorktree(board, "冲突独占工单", priority: 40);

        // 1. 存在待合入工单时，普通开发测试必须保持排队让路。
        TestRunRecord devRun = queue.EnqueueTaskTestRun(devTask.Id);
        Assert.Equal(Enum_TestRunStatus.Queued, devRun.Status);
        await Task.Delay(80);
        Assert.Equal(Enum_TestRunStatus.Queued, queue.GetRun(devRun.RunId)!.Status);

        // 2. 独占锁持有者（冲突修复单）不受普通让路阻塞，必须立刻开跑以尽快解锁合并队列。
        board.Runtime.SetMergeLockTaskId(lockTask.Id);
        TestRunRecord lockRun = queue.EnqueueTaskTestRun(lockTask.Id);
        await runner.WaitStepStartedAsync(1, TestAsyncWaitHelper.DefaultTimeout);
        runner.ReleaseAll();
        TestRunRecord lockDone = (await queue.WaitForCompletionAsync(lockRun.RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, lockDone.Status);

        // 3. 锁持有者测试完成但仍在 Running 修复期间，测试队列不再空转，普通单直接开跑并完成；
        //    此前 devRun 在无锁 MergeQueued 阶段确已处于 Queued 排队等待过。
        TestRunRecord devDone = (await queue.WaitForCompletionAsync(devRun.RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, devDone.Status);

        board.MarkMergeSucceeded(mergeTask.Id, "abc12345");
        board.Runtime.ClearMergeLockIfHeldBy(lockTask.Id);
        queue.NotifyConcurrencyLimitChanged();

        // 4. 校验时间线统计能准确还原排队长度峰值（devRun 在合并等待期间确有排队时段）。
        TimelineAnalyticsService analytics = new(
            new SqliteTaskRepository(_dbPath),
            timeline,
            new TagService(new SqliteTagRepository(_dbPath), new BoardChangeNotifier()),
            board.Runtime);
        TimelineReport report = analytics.BuildReport(DateTimeOffset.UtcNow.AddMinutes(-5), DateTimeOffset.UtcNow.AddMinutes(1));
        Assert.True(report.PeakQueuedTestCount >= 1);
        Assert.Contains(report.ConcurrencySeries, p => p.QueuedTestCount >= 1);
    }

    [Fact]
    public async Task ManagedTestQueue_PreemptsMultiStepDevTestAtShardBoundary_AndResumesWithoutRepeatingStep()
    {
        (TaskBoardService board, _, TestExecutionQueueService queue, StepGateRunner runner) =
            CreateTestHarness(["shard-1", "shard-2"]);

        TaskItem devTask = CreateRunningTaskWithWorktree(board, "多分片开发单", priority: 50);
        TaskItem incomingMerge = CreateRunningTaskWithWorktree(board, "新到合并单", priority: 50);

        TestRunRecord devRun = queue.EnqueueTaskTestRun(devTask.Id);
        await runner.WaitStepStartedAsync(1, TestAsyncWaitHelper.DefaultTimeout);

        // 在第 1 分片运行期间有新单进入合并队列：放行第 1 分片后，应立刻在分片边界让出槽位，不继续跑第 2 分片。
        board.MarkSubmittedForMerge(incomingMerge.Id, "ready");
        runner.ReleaseStep(1);

        await TestAsyncWaitHelper.WaitUntilAsync(
            () => queue.GetRun(devRun.RunId)?.Status == Enum_TestRunStatus.Queued,
            failureMessage: "等待多步测试在分片边界让出槽位回归 Queued 超时",
            diagnosticsProvider: () => $"status={queue.GetRun(devRun.RunId)?.Status}");

        TestRunRecord paused = queue.GetRun(devRun.RunId)!;
        Assert.Equal(Enum_TestRunStatus.Queued, paused.Status);
        Assert.Equal(1, paused.CompletedStepCount);
        Assert.Equal(["shard-1"], runner.ExecutedCommands);

        // 合并队列排空后恢复执行，直接从第 2 分片续跑，不会重跑 shard-1。
        board.MarkMergeSucceeded(incomingMerge.Id, "def67890");
        runner.ReleaseAll();
        queue.NotifyConcurrencyLimitChanged();

        TestRunRecord completed = (await queue.WaitForCompletionAsync(devRun.RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, completed.Status);
        Assert.Equal(["shard-1", "shard-2"], runner.ExecutedCommands);
    }

    [Fact]
    public async Task EnqueueTaskTestRunAsync_ExpandsDocsOnlyStepsAtEnqueue_AndPrioritizesOverHeavyTests()
    {
        (TaskBoardService board, _, TestExecutionQueueService queue, StepGateRunner runner) =
            CreateTestHarness([
                "dotnet build Engine/GalaxyBox.sln",
                "dotnet build Godot/galaxy-box/GalaxyBox.csproj",
                "@smart-dotnet-test",
                "pwsh -File Tools/TestGuard/RunTestGuard.ps1 -CheckAll"
            ]);

        TaskItem runningTask = CreateRunningTaskWithWorktree(board, "占用槽位的重型单", priority: 50);
        TaskItem heavyQueuedTask = CreateRunningTaskWithWorktree(board, "排队的重型代码单", priority: 50);
        TaskItem docsTask = CreateRunningTaskWithWorktree(board, "纯文档收尾单", priority: 50);

        string coreTestsProjPath = Path.Combine(docsTask.WorktreePath!, "Engine", "tests", "GalaxyBox.Core.Tests", "GalaxyBox.Core.Tests.csproj");
        Directory.CreateDirectory(Path.GetDirectoryName(coreTestsProjPath)!);
        File.WriteAllText(coreTestsProjPath, "<Project Sdk=\"Microsoft.NET.Sdk\" />");

        TestRunRecord runningRun = queue.EnqueueTaskTestRun(runningTask.Id);
        await runner.WaitStepStartedAsync(1, TestAsyncWaitHelper.DefaultTimeout);

        TestRunRecord heavyRun = queue.EnqueueTaskTestRun(heavyQueuedTask.Id);

        runner.GitDiffOutput = "Docs/Core/Simulation/ItemsAndGameplay.md\n";
        TestRunRecord docsRun = await queue.EnqueueTaskTestRunAsync(docsTask.Id);

        Assert.Single(docsRun.PlannedSteps);
        Assert.Equal("pwsh -File Tools/TestGuard/RunTestGuard.ps1 -CheckAll", docsRun.PlannedSteps[0].Command);
        Assert.Equal(1, docsRun.QueuePosition);
        Assert.Equal(2, queue.GetRun(heavyRun.RunId)!.QueuePosition);

        runner.GitDiffOutput = string.Empty;
        runner.ReleaseAll();

        TestRunRecord runningDone = (await queue.WaitForCompletionAsync(runningRun.RunId, CancellationToken.None))!;
        TestRunRecord docsDone = (await queue.WaitForCompletionAsync(docsRun.RunId, CancellationToken.None))!;
        TestRunRecord heavyDone = (await queue.WaitForCompletionAsync(heavyRun.RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, runningDone.Status);
        Assert.Equal(Enum_TestRunStatus.Succeeded, docsDone.Status);
        Assert.Equal(Enum_TestRunStatus.Succeeded, heavyDone.Status);
        Assert.True(docsDone.StartedAtUtc <= heavyDone.StartedAtUtc);
    }

    private (TaskBoardService Board, SqliteTaskTimelineRepository Timeline, TestExecutionQueueService Queue, StepGateRunner Runner)
        CreateTestHarness(IReadOnlyList<string> verifyCommands)
    {
        BoardProjectConfig config = new()
        {
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrentTestRuns = 1,
            VerifyCommands = [.. verifyCommands],
            SmartTest = LoadSampleSmartTestConfig()
        };
        SqliteTaskRepository taskRepo = new(_dbPath);
        taskRepo.Initialize();
        SqliteTaskTimelineRepository timelineRepo = new(_dbPath);
        BoardChangeNotifier notifier = new();
        BoardRuntimeController runtime = new(config, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, runtimeController: runtime);
        StepGateRunner runner = new();
        TestExecutionQueueService queue = new(
            board,
            runner,
            notifier,
            NullLogger<TestExecutionQueueService>.Instance,
            timelineRepo,
            new SqliteTestQueueStateRepository(_dbPath));
        return (board, timelineRepo, queue, runner);
    }

    private TaskItem CreateRunningTaskWithWorktree(TaskBoardService board, string title, int priority)
    {
        board.CreateTask(new CreateTaskRequest
        {
            Title = title,
            Priority = priority,
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(_ => true)!;
        string wt = Path.Combine(_tempDir, $"wt-{claimed.Id}");
        Directory.CreateDirectory(wt);
        return board.BindExecutionContext(claimed.Id, $"sess-{claimed.Id}", title, $"task/t-{claimed.Id}", wt);
    }

    private sealed class StepGateRunner : IProcessRunner
    {
        private readonly Lock _lock = new();
        private readonly ConcurrentDictionary<int, TaskCompletionSource<bool>> _stepStarted = new();
        private readonly ConcurrentDictionary<int, TaskCompletionSource<bool>> _stepRelease = new();
        private readonly List<string> _executedCommands = [];
        private int _shellCount;
        private bool _releaseAll;
        public string GitDiffOutput { get; set; } = string.Empty;

        public IReadOnlyList<string> ExecutedCommands
        {
            get
            {
                lock (_lock)
                {
                    return [.. _executedCommands];
                }
            }
        }

        public Task WaitStepStartedAsync(int stepNumber, TimeSpan timeout)
        {
            return _stepStarted
                .GetOrAdd(stepNumber, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously))
                .Task.WaitAsync(timeout);
        }

        public void ReleaseStep(int stepNumber)
        {
            _stepRelease
                .GetOrAdd(stepNumber, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously))
                .TrySetResult(true);
        }

        public void ReleaseAll()
        {
            _releaseAll = true;
            foreach (TaskCompletionSource<bool> tcs in _stepRelease.Values)
            {
                tcs.TrySetResult(true);
            }
        }

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            string output = arguments.Contains("status", StringComparer.OrdinalIgnoreCase)
                ? string.Empty
                : arguments.Contains("diff", StringComparer.OrdinalIgnoreCase)
                    ? GitDiffOutput
                    : "mock-hash";
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = output });
        }

        public async Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            int seq;
            lock (_lock)
            {
                _shellCount++;
                seq = _shellCount;
                _executedCommands.Add(shellCommand);
            }

            _stepStarted
                .GetOrAdd(seq, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously))
                .TrySetResult(true);

            if (!_releaseAll)
            {
                TaskCompletionSource<bool> gate = _stepRelease
                    .GetOrAdd(seq, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously));
                await gate.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
            }

            return new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" };
        }
    }
}
