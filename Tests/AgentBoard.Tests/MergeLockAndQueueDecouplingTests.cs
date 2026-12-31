using System.Collections.Concurrent;
using AgentBoard.Core.Configuration;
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

public sealed class MergeLockAndQueueDecouplingTests : IDisposable
{
    private readonly string _rootDir;
    private readonly string _dbPath;
    private readonly ProcessRunner _realRunner = new();

    public MergeLockAndQueueDecouplingTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), "AgentBoardB3Decouple", Guid.NewGuid().ToString("N"));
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

    // 行为: AgentBoard/合并独占锁持有者Running未提交测试期间普通测试正常跑完且无Yield活锁
    [Fact]
    public async Task LockOwnerRunningWithoutTest_NormalMultiStepTestsCompleteWithoutYieldLivelock()
    {
        (TaskBoardService board, TestExecutionQueueService queue, ControlledShellRunner runner) = CreateQueueHarness(["step-1", "step-2"], maxTestRuns: 2);

        TaskItem lockOwner = CreateRunningTask(board, "冲突修补单A", priority: 50);
        TaskItem bystanderMerge = CreateRunningTask(board, "旁观高优待合单D", priority: 90);
        board.MarkSubmittedForMerge(lockOwner.Id, "r1");
        board.MarkSubmittedForMerge(bystanderMerge.Id, "r2");
        board.MarkMergeRetryNeededWithOutcome(lockOwner.Id, "冲突", "log", Enum_MergeFailureKind.RebaseConflict, "base-1");

        Assert.Equal(lockOwner.Id, board.Runtime.MergeLockTaskId);
        Assert.False(board.HasExecutableMergeWork());
        Assert.Null(board.PeekNextMergeTask());

        TaskItem devB = CreateRunningTask(board, "开发单B", priority: 50);
        TaskItem devC = CreateRunningTask(board, "开发单C", priority: 50);
        runner.AutoComplete = true;

        TestRunRecord runB = queue.EnqueueTaskTestRun(devB.Id);
        TestRunRecord runC = queue.EnqueueTaskTestRun(devC.Id);
        TestRunRecord doneB = (await queue.WaitForCompletionAsync(runB.RunId, CancellationToken.None).WaitAsync(TestAsyncWaitHelper.DefaultTimeout))!;
        TestRunRecord doneC = (await queue.WaitForCompletionAsync(runC.RunId, CancellationToken.None).WaitAsync(TestAsyncWaitHelper.DefaultTimeout))!;

        Assert.Equal(Enum_TestRunStatus.Succeeded, doneB.Status);
        Assert.Equal(Enum_TestRunStatus.Succeeded, doneC.Status);
        Assert.Equal(2, doneB.Steps.Count);
        Assert.Equal(2, doneC.Steps.Count);
        Assert.DoesNotContain("Yield", doneB.Summary);
        Assert.Null(board.PeekNextMergeTask());
    }

    // 行为: AgentBoard/合并独占锁持有者提交测试瞬间普通测试在步骤边界让路且锁持有者优先运行
    [Fact]
    public async Task LockOwnerEnqueuesTest_PreemptsNormalTestAtStepBoundaryAndRunsFirst()
    {
        (TaskBoardService board, TestExecutionQueueService queue, ControlledShellRunner runner) = CreateQueueHarness(["step-1", "step-2"], maxTestRuns: 1);

        TaskItem lockOwner = CreateRunningTask(board, "冲突修补单A", priority: 40);
        board.MarkSubmittedForMerge(lockOwner.Id, "r1");
        board.MarkMergeRetryNeededWithOutcome(lockOwner.Id, "冲突", "log", Enum_MergeFailureKind.RebaseConflict, "base-1");

        TaskItem devB = CreateRunningTask(board, "普通开发单B", priority: 90);
        TestRunRecord runB = queue.EnqueueTaskTestRun(devB.Id);
        await runner.WaitStepEnteredAsync(1, TestAsyncWaitHelper.DefaultTimeout);

        TestRunRecord runA = queue.EnqueueTaskTestRun(lockOwner.Id);
        Assert.Equal(Enum_TestRunStatus.Queued, runA.Status);

        runner.ReleaseStep(1);
        await runner.WaitWorkdirCountAsync(lockOwner.WorktreePath!, 1, TestAsyncWaitHelper.DefaultTimeout);
        Assert.Equal(Enum_TestRunStatus.Queued, queue.GetRun(runB.RunId)!.Status);
        Assert.Equal(1, queue.GetRun(runB.RunId)!.CompletedStepCount);

        runner.AutoComplete = true;
        runner.ReleaseAll();

        TestRunRecord doneA = (await queue.WaitForCompletionAsync(runA.RunId, CancellationToken.None).WaitAsync(TestAsyncWaitHelper.DefaultTimeout))!;
        TestRunRecord doneB = (await queue.WaitForCompletionAsync(runB.RunId, CancellationToken.None).WaitAsync(TestAsyncWaitHelper.DefaultTimeout))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, doneA.Status);
        Assert.Equal(Enum_TestRunStatus.Succeeded, doneB.Status);
        Assert.Equal(2, runner.GetCallCount(devB.WorktreePath!));
    }

    // 行为: AgentBoard/合并验证耗时期间与SetupCommands耗时期间并发创建Worktree不被全局锁阻塞
    [Fact]
    public async Task GitMutationLockSplit_ConcurrentCreateWorktreeNotBlockedByVerifyOrSetup()
    {
        string bareDir = Path.Combine(_rootDir, "remote.git");
        string repoDir = Path.Combine(_rootDir, "repo");
        string wtRoot = Path.Combine(_rootDir, "wt");
        await InitGitRepoAsync(bareDir, repoDir);

        BlockingVerifyRunner blockingRunner = new(_realRunner);
        BoardProjectConfig config = new()
        {
            RepositoryName = "LockSplitRepo",
            RepositoryRoot = repoDir,
            BaseBranch = "main",
            RemoteName = "origin",
            AutoPush = true,
            WorktreeRoot = wtRoot,
            DataDirectory = _rootDir,
            VerifyCommands = ["echo slow-verify"],
            SetupCommands = ["echo setup-step"]
        };

        GitWorkspaceManager manager = new(config, blockingRunner);
        WorktreeLease lease1 = await manager.CreateTaskWorktreeAsync(1, CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(lease1.WorktreePath, "feat1.txt"), "1\n");
        await RequireGitAsync(["add", "-A"], lease1.WorktreePath);
        await RequireGitAsync(["commit", "-m", "feat1"], lease1.WorktreePath);

        TaskItem mergeTask1 = new() { Id = 1, Title = "Merge1", BranchName = lease1.BranchName, WorktreePath = lease1.WorktreePath, Status = Enum_TaskStatus.MergeQueued };
        blockingRunner.BlockVerifyCommands = true;
        Task<MergeExecutionResult> mergeOperation = manager.RebaseVerifyAndMergeAsync(mergeTask1, CancellationToken.None);
        await blockingRunner.VerifyEntered.Task.WaitAsync(TimeSpan.FromSeconds(30));

        // 验证耗时停滞期间，并发 CreateTaskWorktreeAsync 必须不被阻塞且能立刻完成建树
        blockingRunner.BlockSetupCommands = true;
        Task<WorktreeLease> createLease2Task = manager.CreateTaskWorktreeAsync(2, CancellationToken.None);
        await blockingRunner.SetupEntered.Task.WaitAsync(TimeSpan.FromSeconds(30));

        // 即使工单2停留在 SetupCommands 锁外区，工单3也能在短锁内建好分支并进入 SetupCommands
        Task<WorktreeLease> createLease3Task = manager.CreateTaskWorktreeAsync(3, CancellationToken.None);
        blockingRunner.ReleaseSetup();
        WorktreeLease lease2 = await createLease2Task.WaitAsync(TimeSpan.FromSeconds(30));
        WorktreeLease lease3 = await createLease3Task.WaitAsync(TimeSpan.FromSeconds(30));
        Assert.True(Directory.Exists(lease2.WorktreePath));
        Assert.True(Directory.Exists(lease3.WorktreePath));

        blockingRunner.ReleaseVerify();
        MergeExecutionResult mergeResult = await mergeOperation.WaitAsync(TimeSpan.FromSeconds(30));
        Assert.True(mergeResult.Succeeded, mergeResult.FailureReason + "\n" + mergeResult.OutputLog);
    }

    // 行为: 入队秒取消在单调版本戳 + 串行持久化 Channel 下永不复活，且 SQLite 写盘延迟绝不阻塞 _syncRoot 入队/取消/快照
    [Fact]
    public async Task RapidEnqueueAndImmediateCancel_NeverResurrectsQueuedRunInSqlite_AndDoesNotBlockSyncRoot()
    {
        BoardProjectConfig config = new()
        {
            RepositoryName = "RapidCancelRepo",
            RepositoryRoot = _rootDir,
            DataDirectory = _rootDir,
            MaxConcurrentTestRuns = 1,
            VerifyCommands = ["echo verify"]
        };
        SqliteTaskRepository taskRepo = new(_dbPath);
        taskRepo.Initialize();
        SqliteTestQueueStateRepository sqliteStateRepo = new(_dbPath, taskRepo);
        sqliteStateRepo.Initialize();
        GatedStateRepositoryDecorator gatedRepo = new(sqliteStateRepo);
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, config, notifier);
        board.Runtime.UpdateRuntimeSettings(null, null, queuesPaused: true);

        ControlledShellRunner runner = new();
        await using TestExecutionQueueService queue = new(
            board,
            runner,
            notifier,
            NullLogger<TestExecutionQueueService>.Instance,
            stateRepository: gatedRepo);

        TaskItem task = CreateRunningTask(board, "秒取消压测单", priority: 50);

        // 1) 阻塞后台 UpsertQueuedRun 写盘，验证入队/取消/快照均不被 SQLite I/O 阻塞，且旧 Upsert 不会复活已取消项。
        gatedRepo.BlockNextUpsert();
        TestRunRecord run1 = queue.EnqueueTaskTestRun(task.Id);
        Assert.Equal(Enum_TestRunStatus.Queued, run1.Status);

        // 立即在同一微秒级窗口内取消并查询快照，验证 _syncRoot 完全不被后台 DB 写盘卡住。
        Assert.True(queue.CancelQueuedRun(run1.RunId, "入队秒取消"));
        TestQueueSnapshot midSnap = queue.GetSnapshot();
        Assert.Equal(0, midSnap.QueuedCount);

        // 连续 40 轮“入队 -> 秒取消”及“入队 -> 新入队顶替 -> 秒取消”高压交错。
        for (int i = 0; i < 40; i++)
        {
            TestRunRecord a = queue.EnqueueTaskTestRun(task.Id);
            TestRunRecord b = queue.EnqueueTaskTestRun(task.Id);
            Assert.True(queue.CancelQueuedRun(b.RunId, $"burst-cancel-{i}"));
            Assert.Equal(Enum_TestRunStatus.Cancelled, queue.GetRun(a.RunId)!.Status);
            Assert.Equal(Enum_TestRunStatus.Cancelled, queue.GetRun(b.RunId)!.Status);
        }

        gatedRepo.ReleaseBlockedUpsert();
        await queue.DisposeAsync();

        // 排空后 SQLite QueuedTestRuns 必须为空，绝不复活任何已取消项。
        Assert.Empty(sqliteStateRepo.LoadQueuedRuns());

        // 模拟重启恢复：新队列实例不应恢复任何已取消排队项。
        await using TestExecutionQueueService restoredQueue = new(
            board,
            runner,
            notifier,
            NullLogger<TestExecutionQueueService>.Instance,
            stateRepository: sqliteStateRepo);
        Assert.Equal(0, restoredQueue.GetSnapshot().QueuedCount);
    }

    // 行为: 同工单双测试并发完成时，旧测试滞后完成绝不覆盖新测试的已验证代码树（内存与 SQLite 一致）
    [Fact]
    public async Task ConcurrentTestCompletions_NeverOverwriteNewerVerifiedTreeWithOlder()
    {
        BoardProjectConfig config = new()
        {
            RepositoryName = "ConcurrentTreeRepo",
            RepositoryRoot = _rootDir,
            DataDirectory = _rootDir,
            MaxConcurrentTestRuns = 2,
            VerifyCommands = ["echo verify"]
        };
        SqliteTaskRepository taskRepo = new(_dbPath);
        taskRepo.Initialize();
        SqliteTestQueueStateRepository sqliteStateRepo = new(_dbPath, taskRepo);
        sqliteStateRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, config, notifier);

        PerRunTreeHashRunner runner = new();
        await using TestExecutionQueueService queue = new(
            board,
            runner,
            notifier,
            NullLogger<TestExecutionQueueService>.Instance,
            stateRepository: sqliteStateRepo);

        TaskItem task = CreateRunningTask(board, "双测并发完成单", priority: 50);

        // 先启动旧测试 runOld（树哈希 tree-old-v1），停在执行门控处。
        runner.SetNextTreeHash("tree-old-v1");
        TestRunRecord runOld = queue.EnqueueTaskTestRun(task.Id);
        await runner.WaitRunEnteredAsync(1, TestAsyncWaitHelper.DefaultTimeout);

        // 再启动新测试 runNew（树哈希 tree-new-v2），利用第二槽位并发运行并率先完成。
        runner.SetNextTreeHash("tree-new-v2");
        TestRunRecord runNew = queue.EnqueueTaskTestRun(task.Id);
        await runner.WaitRunEnteredAsync(2, TestAsyncWaitHelper.DefaultTimeout);

        runner.ReleaseRun(2);
        TestRunRecord doneNew = (await queue.WaitForCompletionAsync(runNew.RunId, CancellationToken.None).WaitAsync(TestAsyncWaitHelper.DefaultTimeout))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, doneNew.Status);
        Assert.True(doneNew.ReusableForMerge);

        // 旧测试滞后完成，绝对禁止覆盖新测试的 tree-new-v2。
        runner.ReleaseRun(1);
        TestRunRecord doneOld = (await queue.WaitForCompletionAsync(runOld.RunId, CancellationToken.None).WaitAsync(TestAsyncWaitHelper.DefaultTimeout))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, doneOld.Status);

        await queue.DisposeAsync();

        Assert.True(queue.TryFindReusableVerifiedTree(task.Id, "default", "tree-new-v2", out string? memRunId));
        Assert.Equal(runNew.RunId, memRunId);
        Assert.False(queue.TryFindReusableVerifiedTree(task.Id, "default", "tree-old-v1", out _));

        PersistedVerifiedTree persisted = Assert.Single(sqliteStateRepo.LoadVerifiedTrees());
        Assert.Equal(task.Id, persisted.TaskId);
        Assert.Equal("tree-new-v2", persisted.TreeHash);
        Assert.Equal(runNew.RunId, persisted.RunId);
    }

    private (TaskBoardService Board, TestExecutionQueueService Queue, ControlledShellRunner Runner) CreateQueueHarness(
        IReadOnlyList<string> verifyCommands,
        int maxTestRuns)
    {
        BoardProjectConfig config = new()
        {
            RepositoryName = "B3QueueRepo",
            RepositoryRoot = _rootDir,
            DataDirectory = _rootDir,
            MaxConcurrentTestRuns = maxTestRuns,
            VerifyCommands = [.. verifyCommands]
        };
        SqliteTaskRepository taskRepo = new(_dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, config, notifier);
        ControlledShellRunner runner = new();
        TestExecutionQueueService queue = new(board, runner, notifier, NullLogger<TestExecutionQueueService>.Instance);
        return (board, queue, runner);
    }

    private TaskItem CreateRunningTask(TaskBoardService board, string title, int priority)
    {
        board.CreateTask(new CreateTaskRequest { Title = title, Priority = priority, PublishImmediately = true });
        TaskItem claimed = board.TryClaimNextQueuedTask(_ => true)!;
        string wt = Path.Combine(_rootDir, $"wt-{claimed.Id}");
        Directory.CreateDirectory(wt);
        return board.BindExecutionContext(claimed.Id, $"s-{claimed.Id}", title, $"task/t-{claimed.Id}", wt);
    }

    private async Task InitGitRepoAsync(string bareDir, string repoDir)
    {
        Directory.CreateDirectory(bareDir);
        Directory.CreateDirectory(repoDir);
        await RequireGitAsync(["init", "--bare", "--initial-branch=main"], bareDir);
        await RequireGitAsync(["init", "--initial-branch=main"], repoDir);
        await RequireGitAsync(["config", "user.name", "AgentBoard Test"], repoDir);
        await RequireGitAsync(["config", "user.email", "test@agentboard.local"], repoDir);
        await RequireGitAsync(["remote", "add", "origin", bareDir], repoDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "README.md"), "init\n");
        await RequireGitAsync(["add", "-A"], repoDir);
        await RequireGitAsync(["commit", "-m", "init"], repoDir);
        await RequireGitAsync(["push", "-u", "origin", "main"], repoDir);
    }

    private async Task RequireGitAsync(IReadOnlyList<string> args, string dir)
    {
        CommandExecutionResult res = await _realRunner.RunAsync("git", args, dir, TimeSpan.FromSeconds(30), CancellationToken.None);
        Assert.True(res.Succeeded, $"git {string.Join(' ', args)} failed: {res.CombinedOutput}");
    }

    private sealed class ControlledShellRunner : IProcessRunner
    {
        private readonly Lock _lock = new();
        private readonly ConcurrentDictionary<string, int> _countByDir = new(StringComparer.OrdinalIgnoreCase);
        private readonly ConcurrentDictionary<int, TaskCompletionSource<bool>> _entered = new();
        private readonly ConcurrentDictionary<int, TaskCompletionSource<bool>> _release = new();
        private int _seq;
        public bool AutoComplete { get; set; }

        public int GetCallCount(string workdir) => _countByDir.GetValueOrDefault(workdir);

        public Task WaitStepEnteredAsync(int stepSeq, TimeSpan timeout) =>
            _entered.GetOrAdd(stepSeq, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously)).Task.WaitAsync(timeout);

        public async Task WaitWorkdirCountAsync(string workdir, int minCount, TimeSpan timeout)
        {
            DateTimeOffset deadline = DateTimeOffset.UtcNow.Add(timeout);
            while (DateTimeOffset.UtcNow < deadline && GetCallCount(workdir) < minCount)
            {
                await Task.Delay(15);
            }
            Assert.True(GetCallCount(workdir) >= minCount);
        }

        public void ReleaseStep(int stepSeq) =>
            _release.GetOrAdd(stepSeq, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously)).TrySetResult(true);

        public void ReleaseAll()
        {
            AutoComplete = true;
            foreach (TaskCompletionSource<bool> tcs in _release.Values) tcs.TrySetResult(true);
        }

        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken)
        {
            string stdout = arguments.Count > 0 && arguments[0] == "status" ? string.Empty : "mock-hash";
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = stdout });
        }

        public async Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken)
        {
            int seq;
            lock (_lock) { seq = ++_seq; }
            _countByDir.AddOrUpdate(workingDirectory, 1, (_, c) => c + 1);
            _entered.GetOrAdd(seq, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously)).TrySetResult(true);
            if (!AutoComplete)
            {
                await _release.GetOrAdd(seq, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously)).Task.WaitAsync(cancellationToken).ConfigureAwait(false);
            }
            return new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" };
        }
    }

    private sealed class BlockingVerifyRunner(IProcessRunner inner) : IProcessRunner
    {
        public bool BlockVerifyCommands { get; set; }
        public bool BlockSetupCommands { get; set; }
        public TaskCompletionSource<bool> VerifyEntered { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);
        public TaskCompletionSource<bool> SetupEntered { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);
        private readonly TaskCompletionSource<bool> _verifyGate = new(TaskCreationOptions.RunContinuationsAsynchronously);
        private readonly TaskCompletionSource<bool> _setupGate = new(TaskCreationOptions.RunContinuationsAsynchronously);

        public void ReleaseVerify() => _verifyGate.TrySetResult(true);
        public void ReleaseSetup() => _setupGate.TrySetResult(true);

        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            inner.RunAsync(fileName, arguments, workingDirectory, timeout, cancellationToken);

        public async Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken)
        {
            if (BlockVerifyCommands && shellCommand.Contains("slow-verify", StringComparison.Ordinal))
            {
                VerifyEntered.TrySetResult(true);
                await _verifyGate.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
            }
            else if (BlockSetupCommands && shellCommand.Contains("setup-step", StringComparison.Ordinal))
            {
                SetupEntered.TrySetResult(true);
                await _setupGate.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
            }

            return new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" };
        }
    }

    private sealed class GatedStateRepositoryDecorator(ITestQueueStateRepository inner) : ITestQueueStateRepository
    {
        private readonly ManualResetEventSlim _upsertGate = new(initialState: true);
        private int _blockNext;

        public void BlockNextUpsert()
        {
            _upsertGate.Reset();
            Volatile.Write(ref _blockNext, 1);
        }

        public void ReleaseBlockedUpsert()
        {
            Volatile.Write(ref _blockNext, 0);
            _upsertGate.Set();
        }

        public void Initialize() => inner.Initialize();

        public void UpsertQueuedRun(PersistedQueuedTestRun entry)
        {
            if (Interlocked.CompareExchange(ref _blockNext, 0, 1) == 1)
            {
                _upsertGate.Wait(TimeSpan.FromSeconds(10));
            }

            inner.UpsertQueuedRun(entry);
        }

        public void DeleteQueuedRun(string runId) => inner.DeleteQueuedRun(runId);
        public IReadOnlyList<PersistedQueuedTestRun> LoadQueuedRuns() => inner.LoadQueuedRuns();
        public void UpsertVerifiedTree(PersistedVerifiedTree record) => inner.UpsertVerifiedTree(record);
        public IReadOnlyList<PersistedVerifiedTree> LoadVerifiedTrees() => inner.LoadVerifiedTrees();
    }

    private sealed class PerRunTreeHashRunner : IProcessRunner
    {
        private readonly Lock _lock = new();
        private readonly ConcurrentDictionary<int, TaskCompletionSource<bool>> _entered = new();
        private readonly ConcurrentDictionary<int, TaskCompletionSource<bool>> _release = new();
        private readonly ConcurrentDictionary<int, string> _hashByRun = new();
        private readonly AsyncLocal<int> _currentRunSeq = new();
        private string _nextHash = "tree-default";
        private int _seq;
        private int _preCaptureSeq;

        public void SetNextTreeHash(string hash)
        {
            lock (_lock)
            {
                _nextHash = hash;
            }
        }

        public Task WaitRunEnteredAsync(int runSeq, TimeSpan timeout) =>
            _entered.GetOrAdd(runSeq, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously))
                .Task.WaitAsync(timeout);

        public void ReleaseRun(int runSeq) =>
            _release.GetOrAdd(runSeq, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously))
                .TrySetResult(true);

        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken)
        {
            if (arguments.Count > 0 && arguments[0] == "status")
            {
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });
            }

            if (arguments.Count >= 2 && arguments[0] == "rev-parse")
            {
                int seq = _currentRunSeq.Value;
                if (seq == 0 && arguments[1] == "HEAD")
                {
                    lock (_lock)
                    {
                        seq = ++_preCaptureSeq;
                        _hashByRun[seq] = _nextHash;
                        _currentRunSeq.Value = seq;
                    }
                }

                string hash = _hashByRun.GetValueOrDefault(seq, _nextHash);
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = hash });
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public async Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken)
        {
            int seq = _currentRunSeq.Value;
            if (seq == 0)
            {
                lock (_lock)
                {
                    seq = ++_seq;
                }
            }

            _entered.GetOrAdd(seq, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously)).TrySetResult(true);
            await _release.GetOrAdd(seq, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously)).Task.WaitAsync(cancellationToken).ConfigureAwait(false);
            return new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" };
        }
    }
}
