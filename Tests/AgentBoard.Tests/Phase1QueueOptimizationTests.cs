using System.Collections.Concurrent;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class Phase1QueueOptimizationTests : IDisposable
{
    private readonly string _rootDir;
    private readonly string _dbPath;
    private readonly ProcessRunner _realRunner = new();

    public Phase1QueueOptimizationTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), "AgentBoardPhase1Opt", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_rootDir);
        _dbPath = Path.Combine(_rootDir, "board.db");
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_rootDir))
            {
                Directory.Delete(_rootDir, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理延迟。
        }
    }

    // 行为: AgentBoard/并发测试槽位>=2时合并验证仅预留1槽位其余槽位继续跑普通测试并动态隔离优先级
    [Fact]
    public async Task MergeVerify_WithTwoSlots_AllowsNormalTestInRemainingSlotWithBelowNormalBudget()
    {
        (TaskBoardService board, TestExecutionQueueService queue, BudgetCapturingRunner runner) = CreateQueueHarness(maxTestRuns: 2, maxCpuCores: 8);
        TaskItem mergeTask = CreateRunningTask(board, "合并单M", priority: 50);
        TaskItem normalTask = CreateRunningTask(board, "普通开发单N", priority: 50);
        board.MarkSubmittedForMerge(mergeTask.Id, "r-merge");

        TaskCompletionSource<bool> mergeEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> mergeRelease = new(TaskCreationOptions.RunContinuationsAsynchronously);
        Task<bool> mergeRun = queue.RunWithMergeVerifySlotAsync(mergeTask.Id, mergeTask.Title, "default", async (_, _) =>
        {
            mergeEntered.TrySetResult(true);
            await mergeRelease.Task;
            return true;
        }, CancellationToken.None);
        await mergeEntered.Task.WaitAsync(TimeSpan.FromSeconds(5));

        TestRunRecord normalRun = queue.EnqueueTaskTestRun(normalTask.Id);
        TestRunRecord doneNormal = (await queue.WaitForCompletionAsync(normalRun.RunId, CancellationToken.None).WaitAsync(TimeSpan.FromSeconds(5)))!;

        Assert.Equal(Enum_TestRunStatus.Succeeded, doneNormal.Status);
        ProcessExecutionOptions captured = Assert.Single(runner.CapturedOptions);
        StepResourceBudget expectedBudget = TestSlotAllocationPolicy.ResolveDynamicBudget(
            configuredMaxCpuCores: 8,
            defaultBelowNormalPriority: false,
            runningTotalCount: 2,
            runningHighPriorityCount: 1,
            isCurrentHighPriority: false);
        Assert.True(captured.UseBelowNormalPriority);
        Assert.Equal(expectedBudget.MaxCpuCores, captured.MaxCpuCores);

        mergeRelease.TrySetResult(true);
        Assert.True(await mergeRun.WaitAsync(TimeSpan.FromSeconds(5)));
    }

    // 行为: AgentBoard/动态资源预算按单跑满核与高优并发60比40切分核数
    [Theory]
    [InlineData(8, 1, 0, false, 8, false)]
    [InlineData(8, 2, 1, true, 5, false)]
    [InlineData(8, 2, 1, false, 3, true)]
    [InlineData(8, 2, 0, false, 4, false)]
    public void DynamicResourceBudget_SplitsCoresAndPriorityAsExpected(
        int configuredCores,
        int runningTotal,
        int runningHighPriority,
        bool isCurrentHighPriority,
        int expectedCores,
        bool expectedBelowNormal)
    {
        StepResourceBudget budget = TestSlotAllocationPolicy.ResolveDynamicBudget(
            configuredCores,
            defaultBelowNormalPriority: false,
            runningTotal,
            runningHighPriority,
            isCurrentHighPriority,
            logicalProcessorCountOverride: 16);

        Assert.Equal(expectedCores, budget.MaxCpuCores);
        Assert.Equal(expectedBelowNormal, budget.UseBelowNormalPriority);
    }

    // 行为: AgentBoard/合并独占锁修复期间不相交路径工单可绕行合入而重叠或共享文件工单被拦截
    [Fact]
    public void MergeLockBypass_AllowsDisjointCandidateAndBlocksOverlapOrSharedFiles()
    {
        (TaskBoardService board, _, _) = CreateQueueHarness(maxTestRuns: 2, maxCpuCores: 8);
        TaskItem lockOwner = CreateRunningTask(board, "锁持有者A", priority: 50);
        TaskItem sharedTask = CreateRunningTask(board, "改csproj单B", priority: 90);
        TaskItem overlapTask = CreateRunningTask(board, "改重叠文件单C", priority: 80);
        TaskItem disjointTask = CreateRunningTask(board, "不相交单D", priority: 60);

        board.MarkSubmittedForMerge(lockOwner.Id, "rA");
        board.MarkMergeRetryNeededWithOutcome(lockOwner.Id, "冲突", "log", Enum_MergeFailureKind.RebaseConflict, "base-1");
        board.MarkSubmittedForMerge(sharedTask.Id, "rB");
        board.MarkSubmittedForMerge(overlapTask.Id, "rC");
        board.MarkSubmittedForMerge(disjointTask.Id, "rD");

        Dictionary<long, HashSet<string>> paths = new()
        {
            [lockOwner.Id] = ["Engine/src/Core/World.cs"],
            [sharedTask.Id] = ["Engine/src/Core/GalaxyBox.Core.csproj"],
            [overlapTask.Id] = ["Engine/src/Core/World.cs", "Engine/src/Core/Other.cs"],
            [disjointTask.Id] = ["Docs/Guide.md", "Engine/src/Net/Packet.cs"]
        };

        TaskItem? picked = board.PeekNextMergeTask(
            isFastMergeSelector: null,
            canBypassMergeLock: (owner, cand) => MergeQueueBypassPolicy.CanBypassMergeLock(paths[owner.Id], paths[cand.Id]));
        Assert.NotNull(picked);
        Assert.Equal(disjointTask.Id, picked!.Id);

        board.MarkSubmittedForMerge(lockOwner.Id, "rA-fixed");
        TaskItem? ownerReclaimed = board.PeekNextMergeTask(
            isFastMergeSelector: null,
            canBypassMergeLock: (owner, cand) => MergeQueueBypassPolicy.CanBypassMergeLock(paths[owner.Id], paths[cand.Id]));
        Assert.Equal(lockOwner.Id, ownerReclaimed!.Id);
    }

    // 行为: AgentBoard/合并队列同重试层级下秒合单优先于需重跑测试的重单且不越过重试单
    [Fact]
    public void MergeQueueOrdering_PrioritizesFastMergeWithinSameRetryTier()
    {
        (TaskBoardService board, _, _) = CreateQueueHarness(maxTestRuns: 2, maxCpuCores: 8);
        TaskItem heavyHighPrio = CreateRunningTask(board, "重单高优", priority: 90);
        TaskItem fastLowPrio = CreateRunningTask(board, "秒合单低优", priority: 40, verifyPreset: "docs-only");
        TaskItem retriedHeavy = CreateRunningTask(board, "重试重单", priority: 30);

        board.MarkSubmittedForMerge(heavyHighPrio.Id, "r1");
        board.MarkSubmittedForMerge(fastLowPrio.Id, "r2");
        board.MarkSubmittedForMerge(retriedHeavy.Id, "r3");
        board.MarkMergeRetryNeededWithOutcome(retriedHeavy.Id, "测试失败", "log", Enum_MergeFailureKind.VerifyFailed, "base-1");
        board.MarkSubmittedForMerge(retriedHeavy.Id, "r3-retry");

        IReadOnlyList<TaskItem> ordered = board.GetOrderedMergeQueue(task =>
            MergeQueueBypassPolicy.IsFastMergeCandidate(task, board.Config.ResolveVerifyCommands(task.VerifyPreset), hasVerifiedTree: false));

        Assert.Equal([retriedHeavy.Id, fastLowPrio.Id, heavyHighPrio.Id], ordered.Select(t => t.Id).ToArray());
    }

    // 行为: AgentBoard/测试前git-merge-tree冲突预检精准识别冲突文件且不污染工作区
    [Fact]
    public async Task GitMergeConflictPrechecker_DetectsRealConflictsWithoutModifyingWorktree()
    {
        string repoDir = Path.Combine(_rootDir, "repo");
        string wtConflict = Path.Combine(_rootDir, "wt-conflict");
        string wtClean = Path.Combine(_rootDir, "wt-clean");
        Directory.CreateDirectory(repoDir);

        await RequireGitAsync(["init", "--initial-branch=main"], repoDir);
        await RequireGitAsync(["config", "user.name", "Test"], repoDir);
        await RequireGitAsync(["config", "user.email", "test@local"], repoDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "shared.txt"), "line1\n");
        await RequireGitAsync(["add", "-A"], repoDir);
        await RequireGitAsync(["commit", "-m", "init"], repoDir);

        await RequireGitAsync(["worktree", "add", "-b", "feat/conflict", wtConflict, "main"], repoDir);
        await RequireGitAsync(["worktree", "add", "-b", "feat/clean", wtClean, "main"], repoDir);

        await File.WriteAllTextAsync(Path.Combine(repoDir, "shared.txt"), "main-edit\n");
        await RequireGitAsync(["add", "-A"], repoDir);
        await RequireGitAsync(["commit", "-m", "main change"], repoDir);

        await File.WriteAllTextAsync(Path.Combine(wtConflict, "shared.txt"), "branch-edit\n");
        await RequireGitAsync(["add", "-A"], wtConflict);
        await RequireGitAsync(["commit", "-m", "conflict change"], wtConflict);

        await File.WriteAllTextAsync(Path.Combine(wtClean, "other.txt"), "clean-edit\n");
        await RequireGitAsync(["add", "-A"], wtClean);
        await RequireGitAsync(["commit", "-m", "clean change"], wtClean);

        BoardProjectConfig config = new() { RepositoryRoot = repoDir, BaseBranch = "main", RemoteName = string.Empty };
        MergeConflictPrecheckResult conflictRes = await GitMergeConflictPrechecker.CheckAsync(_realRunner, config, wtConflict, CancellationToken.None);
        MergeConflictPrecheckResult cleanRes = await GitMergeConflictPrechecker.CheckAsync(_realRunner, config, wtClean, CancellationToken.None);

        Assert.True(conflictRes.HasConflicts);
        Assert.Contains("shared.txt", conflictRes.ConflictingFiles, StringComparer.OrdinalIgnoreCase);
        Assert.False(cleanRes.HasConflicts);

        CommandExecutionResult statusAfter = await _realRunner.RunAsync("git", ["status", "--porcelain"], wtConflict, TimeSpan.FromSeconds(10), CancellationToken.None);
        Assert.True(string.IsNullOrWhiteSpace(statusAfter.StandardOutput));
    }

    private (TaskBoardService Board, TestExecutionQueueService Queue, BudgetCapturingRunner Runner) CreateQueueHarness(
        int maxTestRuns,
        int maxCpuCores)
    {
        BoardProjectConfig config = new()
        {
            RepositoryName = "Phase1Repo",
            RepositoryRoot = _rootDir,
            DataDirectory = _rootDir,
            MaxConcurrentTestRuns = maxTestRuns,
            TestMaxCpuCores = maxCpuCores,
            VerifyCommands = ["echo verify-step"]
        };
        SqliteTaskRepository repo = new(_dbPath);
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(repo, config, notifier);
        BudgetCapturingRunner runner = new();
        TestExecutionQueueService queue = new(board, runner, notifier, NullLogger<TestExecutionQueueService>.Instance);
        return (board, queue, runner);
    }

    private TaskItem CreateRunningTask(TaskBoardService board, string title, int priority, string verifyPreset = "default")
    {
        board.CreateTask(new CreateTaskRequest
        {
            Title = title,
            Priority = priority,
            VerifyPreset = verifyPreset,
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(_ => true)!;
        string wt = Path.Combine(_rootDir, $"wt-{claimed.Id}");
        Directory.CreateDirectory(wt);
        return board.BindExecutionContext(claimed.Id, $"s-{claimed.Id}", title, $"task/t-{claimed.Id}", wt);
    }

    private async Task RequireGitAsync(IReadOnlyList<string> args, string dir)
    {
        CommandExecutionResult res = await _realRunner.RunAsync("git", args, dir, TimeSpan.FromSeconds(30), CancellationToken.None);
        Assert.True(res.Succeeded, $"git {string.Join(' ', args)} failed: {res.CombinedOutput}");
    }

    private sealed class BudgetCapturingRunner : IProcessRunner
    {
        public ConcurrentQueue<ProcessExecutionOptions> CapturedOptions { get; } = new();

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            string stdout = arguments.Count > 0 && arguments[0] == "status" ? string.Empty : "mock-hash";
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = stdout });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            ProcessExecutionOptions? options,
            CancellationToken cancellationToken)
        {
            if (options is not null)
            {
                CapturedOptions.Enqueue(options);
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }
    }
}
