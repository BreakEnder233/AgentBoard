using System.Collections.Concurrent;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class StageCBuildAndBatchTests : IDisposable
{
    private readonly string _tempDir;
    private readonly string _dbPath;

    public StageCBuildAndBatchTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"agentboard-stagec-c1-{Guid.NewGuid():N}");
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
            // 忽略临时目录清理延迟。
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

    // 行为: AgentBoard/纯文档、Godot、工具与非Godot引擎改动按安全规则裁剪无关构建并合并构建与守卫批次
    [Fact]
    public void ExpandFromChangedPaths_PrunesIrrelevantBuildsAndBatchesFirstBuildWithTestGuard()
    {
        string[] raw =
        [
            "dotnet build Engine/GalaxyBox.sln",
            "dotnet build Godot/galaxy-box/GalaxyBox.csproj",
            "@smart-dotnet-test",
            "pwsh -File Tools/TestGuard/RunTestGuard.ps1 -CheckAll"
        ];
        string[] dirs = ["Rpg", "Server", "Net"];
        SmartTestConfig smartTest = LoadSampleSmartTestConfig();

        List<ExpandedVerifyStep> docsOnly = SmartTestStepExpander.ExpandFromChangedPaths(
            raw, ["Docs/DESIGN.md", "Temp/note.txt", "README.md"], smartTest, dirs, TestAffinityConfig.Empty, null, 8, 16);
        Assert.Single(docsOnly);
        Assert.Contains("RunTestGuard.ps1", docsOnly[0].DisplayCommand);
        Assert.Null(docsOnly[0].ParallelBatchId);

        List<ExpandedVerifyStep> godotOnly = SmartTestStepExpander.ExpandFromChangedPaths(
            raw, ["Godot/galaxy-box/scripts/Hud.cs", "Docs/DESIGN.md"], smartTest, dirs, TestAffinityConfig.Empty, null, 8, 16);
        Assert.Equal(2, godotOnly.Count);
        Assert.All(godotOnly, s => Assert.Equal(ProcessPolicyConsts.PARALLEL_BATCH_BUILD_AND_GUARD, s.ParallelBatchId));

        List<ExpandedVerifyStep> agentBoardOnly = SmartTestStepExpander.ExpandFromChangedPaths(
            raw, ["Tools/AgentBoard/Src/AgentBoard.Git/Services/SmartTestStepExpander.cs", "README.md"],
            smartTest, dirs, TestAffinityConfig.Empty, null, 8, 16);
        Assert.Single(agentBoardOnly);
        Assert.Contains("AgentBoard.sln", agentBoardOnly[0].DisplayCommand);

        List<ExpandedVerifyStep> testGuardOnly = SmartTestStepExpander.ExpandFromChangedPaths(
            raw, ["Tools/TestGuard/Services/IsolationTraitChecker.cs", "Docs/TEST.md"],
            smartTest, dirs, TestAffinityConfig.Empty, null, 8, 16);
        Assert.Single(testGuardOnly);
        Assert.Contains("TestGuard.sln", testGuardOnly[0].DisplayCommand);
    }

    // 行为: AgentBoard/非Godot引擎范围跳过Godot构建而Core改动保留串行Godot构建；full预设绝对底线保底Engine构建
    [Fact]
    public void ExpandFromChangedPaths_KeepsEngineBuildBeforeCoreTestsAndSerializesSecondGodotBuild()
    {
        string[] raw =
        [
            "dotnet build Engine/GalaxyBox.sln",
            "dotnet build Godot/galaxy-box/GalaxyBox.csproj",
            "@smart-dotnet-test",
            "pwsh -File Tools/TestGuard/RunTestGuard.ps1 -CheckAll"
        ];
        string[] dirs = ["Rpg", "Server", "Net"];
        SmartTestConfig smartTest = LoadSampleSmartTestConfig();

        List<ExpandedVerifyStep> nonGodot = SmartTestStepExpander.ExpandFromChangedPaths(
            raw, ["Engine/src/GalaxyBox.Server/Program.cs", "Engine/tests/GalaxyBox.Core.Tests/Rpg/QuestTests.cs", "Docs/A.md"],
            smartTest, dirs, TestAffinityConfig.Empty, null, 8, 16);
        Assert.DoesNotContain(nonGodot, s => s.DisplayCommand.Contains("GalaxyBox.csproj"));
        Assert.Equal(ProcessPolicyConsts.PARALLEL_BATCH_BUILD_AND_GUARD, nonGodot[0].ParallelBatchId);
        Assert.Equal(ProcessPolicyConsts.PARALLEL_BATCH_BUILD_AND_GUARD, nonGodot[1].ParallelBatchId);

        List<ExpandedVerifyStep> coreChange = SmartTestStepExpander.ExpandFromChangedPaths(
            raw, ["Engine/src/GalaxyBox.Core/Rpg/Quest.cs"], smartTest, dirs, TestAffinityConfig.Empty, null, 8, 16);
        Assert.Equal(ProcessPolicyConsts.PARALLEL_BATCH_BUILD_AND_GUARD, coreChange[0].ParallelBatchId);
        Assert.Equal(ProcessPolicyConsts.PARALLEL_BATCH_BUILD_AND_GUARD, coreChange[1].ParallelBatchId);
        Assert.Contains("GalaxyBox.csproj", coreChange[2].DisplayCommand);
        Assert.Null(coreChange[2].ParallelBatchId);
        Assert.All(coreChange.Where(s => s.DisplayCommand.Contains("dotnet build")), s =>
        {
            Assert.DoesNotContain("--no-restore", s.DisplayCommand);
            Assert.DoesNotContain("--no-dependencies", s.DisplayCommand);
        });

        string[] fullRaw = [raw[0], raw[1], "@smart-dotnet-test:full", raw[3]];
        List<ExpandedVerifyStep> fullDocs = SmartTestStepExpander.ExpandFromChangedPaths(
            fullRaw, ["Docs/DESIGN.md"], smartTest, dirs, TestAffinityConfig.Empty, null, 8, 16);
        Assert.Contains("GalaxyBox.sln", fullDocs[0].DisplayCommand);
        Assert.True(CoreTestShardPlanner.IsCoreTestStep(fullDocs[2], smartTest.SuiteSharding));
    }

    // 行为: AgentBoard/并行批次真实并发执行并在收尾后按固定声明顺序无交错归并日志与步骤结果
    [Fact]
    public async Task BatchRunner_RunsParallelBatchConcurrentlyAndCommitsLogsAndResultsInOrder()
    {
        ConcurrentBatchRunner runner = new();
        List<string> logs = [];
        List<TestRunStepResult> committed = [];
        List<IReadOnlyList<int>> startingActive = [];
        List<ExpandedVerifyStep> steps =
        [
            new() { DisplayCommand = "step-first-slow", ShellCommand = "step-first-slow", ParallelBatchId = "batch-1" },
            new() { DisplayCommand = "step-second-fast", ShellCommand = "step-second-fast", ParallelBatchId = "batch-1" }
        ];

        Task<VerifyBatchRunOutcome> runTask = VerifyStepBatchRunner.RunAsync(new VerifyBatchRunRequest
        {
            Steps = steps,
            StartStepIndex = 0,
            WorkingDirectory = _tempDir,
            Config = new BoardProjectConfig { RepositoryRoot = _tempDir, DataDirectory = _tempDir },
            ProcessRunner = runner,
            OnBatchStarting = (active, _) => startingActive.Add(active),
            AppendLogLine = line => logs.Add(line),
            OnStepCommitted = (res, _) => committed.Add(res)
        });

        await runner.WaitShellStartedCountAsync(2, TestAsyncWaitHelper.DefaultTimeout);
        runner.Complete("step-second-fast", exitCode: 0, output: "fast-out");
        await Task.Delay(30);
        runner.Complete("step-first-slow", exitCode: 0, output: "slow-out");

        VerifyBatchRunOutcome outcome = await runTask;
        Assert.True(outcome.Succeeded);
        Assert.Equal([[1, 2]], startingActive);
        Assert.Equal(["step-first-slow", "step-second-fast"], committed.Select(c => c.Command).ToArray());
        int firstIdx = logs.FindIndex(l => l.Contains("step-first-slow"));
        int secondIdx = logs.FindIndex(l => l.Contains("step-second-fast"));
        Assert.True(firstIdx >= 0 && secondIdx > firstIdx);
    }

    // 行为: AgentBoard/并行批次支持进度展示、ETA组内取Max以及批次边界让路且续跑不重复已完成批次
    [Fact]
    public async Task QueueService_ParallelBatchProgressEtaAndBatchBoundaryYield_WorkCorrectly()
    {
        string[] smartPreset =
        [
            "dotnet build Engine/GalaxyBox.sln",
            "dotnet build Godot/galaxy-box/GalaxyBox.csproj",
            "@smart-dotnet-test",
            "pwsh -File Tools/TestGuard/RunTestGuard.ps1 -CheckAll"
        ];
        TestDurationStatsService stats = new();
        stats.RecordSample(smartPreset[0], 8, 10_000);
        stats.RecordSample(smartPreset[3], 8, 25_000);
        stats.RecordSample(smartPreset[1], 8, 15_000);

        (TaskBoardService board, TestExecutionQueueService queue, ConcurrentBatchRunner runner) = CreateQueueHarness(stats, smartPreset);
        runner.ChangedFilesDiffOutput = "Engine/src/GalaxyBox.Core/Rpg/Quest.cs\n";
        TaskItem devTask = CreateRunningTaskWithCoreStub(board, "并行队列单");
        TestRunRecord devRun = queue.EnqueueTaskTestRun(devTask.Id);
        await runner.WaitShellStartedCountAsync(2, TestAsyncWaitHelper.DefaultTimeout);

        TestRunRecord live = queue.GetRun(devRun.RunId)!;
        Assert.Equal("并行批次 (2 项进行中)", live.CurrentStepCommand);
        Assert.Equal(2, live.PlannedSteps.Count(p => p.Status == "Running"));
        Assert.Equal(40_000, live.EstimatedTotalMs);

        TaskItem mergeTask = CreateRunningTaskWithCoreStub(board, "合并单");
        board.MarkSubmittedForMerge(mergeTask.Id, "ready");
        runner.Complete(smartPreset[0], 0, "ok-build");
        runner.Complete(smartPreset[3], 0, "ok-guard");

        await WaitUntilStatusAsync(queue, devRun.RunId, Enum_TestRunStatus.Queued);
        TestRunRecord yielded = queue.GetRun(devRun.RunId)!;
        Assert.Equal(2, yielded.CompletedStepCount);
        Assert.DoesNotContain(smartPreset[1], runner.StartedCommands);

        board.MarkMergeSucceeded(mergeTask.Id, "hash-1");
        runner.AutoCompleteRemaining = true;
        queue.NotifyConcurrencyLimitChanged();
        TestRunRecord done = (await queue.WaitForCompletionAsync(devRun.RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, done.Status);
        Assert.Equal(1, runner.StartedCommands.Count(c => c == smartPreset[0]));
    }

    // 行为: AgentBoard/并行批次默认 Fail-Fast 终止兄弟步骤（关闭 VerifyFailFastInBatch 时保留兄弟收尾输出）；Queued等待ETA按并行Max估算
    [Fact]
    public async Task QueueService_ParallelBatchFailureAndQueuedMaxEta_WorkCorrectly()
    {
        string[] godotPreset =
        [
            "dotnet build Engine/GalaxyBox.sln",
            "dotnet build Godot/galaxy-box/GalaxyBox.csproj",
            "@smart-dotnet-test",
            "pwsh -File Tools/TestGuard/RunTestGuard.ps1 -CheckAll"
        ];
        TestDurationStatsService stats = new();
        stats.RecordSample(godotPreset[1], 8, 12_000);
        stats.RecordSample(godotPreset[3], 8, 30_000);

        (TaskBoardService board, TestExecutionQueueService queue, ConcurrentBatchRunner runner) = CreateQueueHarness(stats, godotPreset);
        runner.ChangedFilesDiffOutput = "Godot/galaxy-box/scripts/Hud.cs\n";
        TaskItem runningTask = CreateRunningTaskWithCoreStub(board, "占位单");
        TaskItem queuedTask = CreateRunningTaskWithCoreStub(board, "排队ETA单");

        TestRunRecord r1 = queue.EnqueueTaskTestRun(runningTask.Id);
        await runner.WaitShellStartedCountAsync(2, TestAsyncWaitHelper.DefaultTimeout);
        TestRunRecord r2 = queue.EnqueueTaskTestRun(queuedTask.Id);

        TestQueueSnapshot snap = queue.GetSnapshot();
        TestRunRecord? queuedRec = snap.Queued.FirstOrDefault(q => q.RunId == r2.RunId);
        Assert.NotNull(queuedRec);
        Assert.InRange(queuedRec!.EstimatedRemainingMs!.Value, 2_000, 30_000);

        runner.AutoCompleteRemaining = true;
        runner.Complete(godotPreset[1], 1, "godot-compile-error");
        TestRunRecord failed = (await queue.WaitForCompletionAsync(r1.RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Failed, failed.Status);
        Assert.Equal(2, failed.Steps.Count);
        Assert.False(failed.Steps[0].Succeeded);
        Assert.False(failed.Steps[1].Succeeded);
        Assert.Contains("[FailFast]", failed.Steps[1].OutputSnippet);

        TestRunRecord r2Done = (await queue.WaitForCompletionAsync(r2.RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, r2Done.Status);
    }

    // 行为: AgentBoard/关闭 VerifyFailFastInBatch 时并行批次子步骤失败仍保留兄弟步骤完整收尾输出
    [Fact]
    public async Task QueueService_ParallelBatchFailure_PreservesSiblingOutput_WhenFailFastDisabled()
    {
        string[] godotPreset =
        [
            "dotnet build Engine/GalaxyBox.sln",
            "dotnet build Godot/galaxy-box/GalaxyBox.csproj",
            "@smart-dotnet-test",
            "pwsh -File Tools/TestGuard/RunTestGuard.ps1 -CheckAll"
        ];
        TestDurationStatsService stats = new();
        (TaskBoardService board, TestExecutionQueueService queue, ConcurrentBatchRunner runner) = CreateQueueHarness(
            stats,
            godotPreset,
            verifyFailFastInBatch: false);
        runner.ChangedFilesDiffOutput = "Godot/galaxy-box/scripts/Hud.cs\n";
        TaskItem runningTask = CreateRunningTaskWithCoreStub(board, "非FailFast占位单");

        TestRunRecord r1 = queue.EnqueueTaskTestRun(runningTask.Id);
        await runner.WaitShellStartedCountAsync(2, TestAsyncWaitHelper.DefaultTimeout);

        runner.Complete(godotPreset[1], 1, "godot-compile-error");
        runner.Complete(godotPreset[3], 0, "guard-ok");
        TestRunRecord failed = (await queue.WaitForCompletionAsync(r1.RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Failed, failed.Status);
        Assert.Equal(2, failed.Steps.Count);
        Assert.False(failed.Steps[0].Succeeded);
        Assert.True(failed.Steps[1].Succeeded);
        Assert.Contains("guard-ok", failed.Steps[1].OutputSnippet);
    }

    private static async Task WaitUntilStatusAsync(TestExecutionQueueService queue, string runId, Enum_TestRunStatus target)
    {
        await TestAsyncWaitHelper.WaitUntilAsync(
            () => queue.GetRun(runId)?.Status == target,
            failureMessage: $"等待测试任务 {runId} 进入状态 {target} 超时",
            diagnosticsProvider: () => $"status={queue.GetRun(runId)?.Status}");
        Assert.Equal(target, queue.GetRun(runId)?.Status);
    }

    private (TaskBoardService Board, TestExecutionQueueService Queue, ConcurrentBatchRunner Runner)
        CreateQueueHarness(TestDurationStatsService stats, IReadOnlyList<string> verifyCommands, bool verifyFailFastInBatch = true)
    {
        BoardProjectConfig config = new()
        {
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrentTestRuns = 1,
            TestMaxCpuCores = 8,
            VerifyFailFastInBatch = verifyFailFastInBatch,
            VerifyCommands = [.. verifyCommands],
            SmartTest = LoadSampleSmartTestConfig()
        };
        SqliteTaskRepository taskRepo = new(_dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, config, notifier, runtimeController: new BoardRuntimeController(config, notifier));
        ConcurrentBatchRunner runner = new();
        TestExecutionQueueService queue = new(
            board,
            runner,
            notifier,
            NullLogger<TestExecutionQueueService>.Instance,
            durationStats: stats);
        return (board, queue, runner);
    }

    private TaskItem CreateRunningTaskWithCoreStub(TaskBoardService board, string title)
    {
        board.CreateTask(new CreateTaskRequest { Title = title, Priority = 50, PublishImmediately = true });
        TaskItem claimed = board.TryClaimNextQueuedTask(_ => true)!;
        string wt = Path.Combine(_tempDir, $"wt-{claimed.Id}");
        string csprojDir = Path.Combine(wt, "Engine", "tests", "GalaxyBox.Core.Tests", "Rpg");
        Directory.CreateDirectory(csprojDir);
        File.WriteAllText(Path.Combine(wt, "Engine", "tests", "GalaxyBox.Core.Tests", "GalaxyBox.Core.Tests.csproj"), "<Project />");
        return board.BindExecutionContext(claimed.Id, $"sess-{claimed.Id}", title, $"task/t-{claimed.Id}", wt);
    }

    private sealed class ConcurrentBatchRunner : IProcessRunner
    {
        private readonly ConcurrentDictionary<string, TaskCompletionSource<(int ExitCode, string Output)>> _gates = new();
        private readonly List<string> _started = [];
        private readonly Lock _lock = new();

        public string ChangedFilesDiffOutput { get; set; } = string.Empty;
        public bool AutoCompleteRemaining { get; set; }

        public IReadOnlyList<string> StartedCommands
        {
            get { lock (_lock) { return [.. _started]; } }
        }

        public void Complete(string command, int exitCode, string output) =>
            _gates.GetOrAdd(command, _ => new(TaskCreationOptions.RunContinuationsAsynchronously))
                .TrySetResult((exitCode, output));

        public Task WaitShellStartedCountAsync(int expectedCount, TimeSpan timeout)
            => TestAsyncWaitHelper.WaitUntilAsync(
                () =>
                {
                    lock (_lock)
                    {
                        return _started.Count >= expectedCount;
                    }
                },
                timeout: timeout < TestAsyncWaitHelper.DefaultTimeout ? TestAsyncWaitHelper.DefaultTimeout : timeout,
                pollIntervalMs: 15,
                failureMessage: $"等待 {expectedCount} 个并发命令启动超时",
                diagnosticsProvider: () =>
                {
                    lock (_lock)
                    {
                        return $"started={_started.Count}";
                    }
                });

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            if (string.Equals(fileName, GitConsts.GIT_EXECUTABLE, StringComparison.OrdinalIgnoreCase))
            {
                string outText = arguments.Contains("diff", StringComparer.OrdinalIgnoreCase)
                    ? ChangedFilesDiffOutput
                    : arguments.Contains("status", StringComparer.OrdinalIgnoreCase) ? string.Empty : "mock-hash";
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = outText });
            }

            string cmdText = $"{fileName} {string.Join(' ', arguments)}";
            lock (_lock) { _started.Add(cmdText); }
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public async Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            lock (_lock) { _started.Add(shellCommand); }
            if (AutoCompleteRemaining)
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" };
            }

            TaskCompletionSource<(int ExitCode, string Output)> gate = _gates.GetOrAdd(
                shellCommand,
                _ => new(TaskCreationOptions.RunContinuationsAsynchronously));
            (int exitCode, string output) = await gate.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
            return new CommandExecutionResult { ExitCode = exitCode, StandardOutput = output };
        }
    }
}
