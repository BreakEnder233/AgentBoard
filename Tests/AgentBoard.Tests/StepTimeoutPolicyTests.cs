using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class StepTimeoutPolicyTests : IDisposable
{
    private readonly string _tempDir;

    public StepTimeoutPolicyTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardStepTimeoutTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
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

    // 行为: AgentBoard/ProcessRunner支持不限时执行并在外部取消时终止进程树
    [Fact]
    public async Task ProcessRunner_SupportsInfiniteTimeoutAndHonorsCancellation()
    {
        ProcessRunner runner = new();
        CommandExecutionResult ok = await runner.RunShellCommandAsync(
            OperatingSystem.IsWindows() ? "Write-Output 'ok'" : "echo ok",
            _tempDir,
            Timeout.InfiniteTimeSpan,
            CancellationToken.None);

        Assert.True(ok.Succeeded);
        Assert.False(ok.TimedOut);
        Assert.Contains("ok", ok.StandardOutput, StringComparison.Ordinal);

        using CancellationTokenSource cts = new(TimeSpan.FromMilliseconds(200));
        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => runner.RunShellCommandAsync(
            OperatingSystem.IsWindows() ? "Start-Sleep -Seconds 30" : "sleep 30",
            _tempDir,
            Timeout.InfiniteTimeSpan,
            cts.Token));
    }

    // 行为: AgentBoard/验证步骤默认不设超时且支持按项目配置正数限时
    [Fact]
    public async Task VerifyStepBatchRunner_DefaultsToInfiniteTimeout_AndHonorsConfiguredTimeout()
    {
        RecordingShellRunner runner = new();
        List<ExpandedVerifyStep> steps =
        [
            new ExpandedVerifyStep { DisplayCommand = "shell step", ShellCommand = "dotnet test" },
            new ExpandedVerifyStep { DisplayCommand = "exec step", Executable = "dotnet", Arguments = ["--info"] }
        ];

        VerifyBatchRunOutcome unlimitedOutcome = await VerifyStepBatchRunner.RunAsync(new VerifyBatchRunRequest
        {
            Steps = steps,
            WorkingDirectory = _tempDir,
            Config = new BoardProjectConfig { RepositoryRoot = _tempDir },
            ProcessRunner = runner,
            CancellationToken = CancellationToken.None
        });

        Assert.True(unlimitedOutcome.Succeeded);
        Assert.Equal(2, runner.RecordedTimeouts.Count);
        Assert.All(runner.RecordedTimeouts, t => Assert.Equal(Timeout.InfiniteTimeSpan, t));

        runner.RecordedTimeouts.Clear();

        VerifyBatchRunOutcome finiteOutcome = await VerifyStepBatchRunner.RunAsync(new VerifyBatchRunRequest
        {
            Steps = steps,
            WorkingDirectory = _tempDir,
            Config = new BoardProjectConfig { RepositoryRoot = _tempDir, VerifyStepTimeoutSeconds = 1234 },
            ProcessRunner = runner,
            CancellationToken = CancellationToken.None
        });

        Assert.True(finiteOutcome.Succeeded);
        Assert.Equal(2, runner.RecordedTimeouts.Count);
        Assert.All(runner.RecordedTimeouts, t => Assert.Equal(TimeSpan.FromSeconds(1234), t));
    }

    // 行为: AgentBoard/Git与Setup命令默认不限时并在显式配置时按配置秒数透传
    [Fact]
    public async Task GitWorkspaceManager_DefaultsSetupAndGitTimeoutsToInfinite_AndHonorsExplicitConfig()
    {
        string repoDir = Path.Combine(_tempDir, "git-repo");
        string dataDir = Path.Combine(_tempDir, "git-data");
        string wtDir = Path.Combine(_tempDir, "git-wt");
        await InitGitRepoAsync(repoDir);

        ProcessRunner realRunner = new();
        RecordingWrapperRunner recordingRunner = new(realRunner);

        BoardProjectConfig defaultCfg = new()
        {
            RepositoryName = "GitTimeoutTest",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            SetupCommands = ["echo setup-ok"]
        };

        GitWorkspaceManager defaultManager = new(defaultCfg, recordingRunner);
        WorktreeLease lease1 = await defaultManager.CreateTaskWorktreeAsync(1, CancellationToken.None);
        Assert.True(Directory.Exists(lease1.WorktreePath));
        Assert.NotEmpty(recordingRunner.GitTimeouts);
        Assert.Single(recordingRunner.ShellTimeouts);
        Assert.All(recordingRunner.GitTimeouts, t => Assert.Equal(Timeout.InfiniteTimeSpan, t));
        Assert.All(recordingRunner.ShellTimeouts, t => Assert.Equal(Timeout.InfiniteTimeSpan, t));

        await defaultManager.RemoveTaskWorktreeAsync(1, lease1.BranchName, lease1.WorktreePath, deleteBranch: true, CancellationToken.None);

        recordingRunner.GitTimeouts.Clear();
        recordingRunner.ShellTimeouts.Clear();

        BoardProjectConfig configuredCfg = new()
        {
            RepositoryName = "GitTimeoutTest",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            SetupCommands = ["echo setup-ok"],
            GitCommandTimeoutSeconds = 45,
            SetupCommandTimeoutSeconds = 75
        };

        GitWorkspaceManager configuredManager = new(configuredCfg, recordingRunner);
        WorktreeLease lease2 = await configuredManager.CreateTaskWorktreeAsync(2, CancellationToken.None);
        Assert.NotEmpty(recordingRunner.GitTimeouts);
        Assert.Single(recordingRunner.ShellTimeouts);
        Assert.All(recordingRunner.GitTimeouts, t => Assert.Equal(TimeSpan.FromSeconds(45), t));
        Assert.All(recordingRunner.ShellTimeouts, t => Assert.Equal(TimeSpan.FromSeconds(75), t));

        await configuredManager.RemoveTaskWorktreeAsync(2, lease2.BranchName, lease2.WorktreePath, deleteBranch: true, CancellationToken.None);
    }

    // 行为: AgentBoard/派发工作区隔离默认不设超时并在显式设置正数超时时快速失败
    [Fact]
    public async Task TaskExecutionCoordinator_DispatchWorktreeIsolation_UnlimitedByDefault_AndEnforcesOptInTimeout()
    {
        string dbPath = Path.Combine(_tempDir, "dispatch.db");
        BoardProjectConfig config = new()
        {
            RepositoryName = "DispatchTimeoutTest",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrency = 4
        };
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(repo, config, notifier);
        SlowIsolateVcsProvider vcs = new(_tempDir);
        StubAdapter adapter = new();
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            new HarnessAdapterRegistry([adapter]),
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs);

        TaskItem unlimitedTask = board.CreateTask(new CreateTaskRequest { Title = "默认不限时隔离派发", PublishImmediately = true });
        TaskItem claimed1 = board.TryClaimNextQueuedTask(_ => true)!;
        await coordinator.DispatchClaimedTaskAsync(claimed1, CancellationToken.None);

        Assert.False(vcs.LastTokenCanBeCanceled);
        Assert.Equal(Enum_TaskStatus.Running, board.GetTaskDetail(unlimitedTask.Id)!.Task.Status);

        config.DispatchWorktreeTimeoutSeconds = 1;
        vcs.WaitDuration = TimeSpan.FromSeconds(10);
        TaskItem timedOutTask = board.CreateTask(new CreateTaskRequest { Title = "显式限时隔离派发", PublishImmediately = true });
        TaskItem claimed2 = board.TryClaimNextQueuedTask(_ => true)!;
        await coordinator.DispatchClaimedTaskAsync(claimed2, CancellationToken.None);

        TaskItem failed = board.GetTaskDetail(timedOutTask.Id)!.Task;
        Assert.True(vcs.LastTokenCanBeCanceled);
        Assert.Equal(Enum_TaskStatus.Failed, failed.Status);
        Assert.Contains("超时", failed.LastError);
    }

    // 行为: AgentBoard/运行期巡检在宽限秒数为0时不强退在途派发并在设为正数时按宽限回收
    [Fact]
    public async Task ExternalSessionMonitor_DoesNotForceRequeueInFlightDispatchWhenOrphanGraceIsZero_AndHonorsOptInGrace()
    {
        string dbPath = Path.Combine(_tempDir, "monitor.db");
        BoardProjectConfig config = new()
        {
            RepositoryName = "OrphanGraceTest",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrency = 4,
            DispatchWorktreeTimeoutSeconds = 0,
            DispatchLaunchTimeoutSeconds = 0,
            OrphanDispatchGraceSeconds = 0
        };
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(repo, config, notifier);
        TaskMessageService msgSvc = new(repo, new SqliteTaskMessageRepository(dbPath), notifier);
        CollaborationWaitHub collabHub = new(board, msgSvc, notifier);
        MergeWaitHub mergeHub = new(board, notifier);
        SessionWakeHub wakeHub = new(notifier);
        TestExecutionQueueService testQueue = new(board, new ProcessRunner(), notifier, NullLogger<TestExecutionQueueService>.Instance);

        TaskCompletionSource<bool> enteredLaunch = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> releaseLaunch = new(TaskCreationOptions.RunContinuationsAsynchronously);
        StubAdapter adapter = new()
        {
            OnLaunchAsync = async ct =>
            {
                enteredLaunch.TrySetResult(true);
                await releaseLaunch.Task.WaitAsync(ct).ConfigureAwait(false);
                return new AdapterLaunchResult { SessionId = "conv-late", SessionTitle = "完成" };
            }
        };

        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            new HarnessAdapterRegistry([adapter]),
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            collaborationWaitHub: collabHub,
            mergeWaitHub: mergeHub,
            messageService: msgSvc,
            vcsProvider: new SlowIsolateVcsProvider(_tempDir) { WaitDuration = TimeSpan.Zero });

        ExternalSessionMonitorBackgroundService monitor = new(
            board,
            coordinator,
            gitManager: null,
            collabHub,
            mergeHub,
            testQueue,
            NullLogger<ExternalSessionMonitorBackgroundService>.Instance,
            wakeHub);

        TaskItem realOrphan = board.CreateTask(new CreateTaskRequest { Title = "真孤儿无会话单", PublishImmediately = true });
        board.TryClaimNextQueuedTask(_ => true);

        TaskItem inFlightTask = board.CreateTask(new CreateTaskRequest { Title = "长耗时在途派发单", PublishImmediately = true });
        TaskItem claimedInFlight = board.TryClaimNextQueuedTask(_ => true)!;

        Task dispatchTask = coordinator.DispatchClaimedTaskAsync(claimedInFlight, CancellationToken.None);
        await enteredLaunch.Task.WaitAsync(TimeSpan.FromSeconds(5));

        await monitor.PollManagedSessionHealthAsync(DateTimeOffset.UtcNow.AddHours(2), CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Queued, board.GetTaskDetail(realOrphan.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Running, board.GetTaskDetail(inFlightTask.Id)!.Task.Status);

        config.OrphanDispatchGraceSeconds = 60;
        await monitor.PollManagedSessionHealthAsync(DateTimeOffset.UtcNow.AddSeconds(120), CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Queued, board.GetTaskDetail(inFlightTask.Id)!.Task.Status);

        releaseLaunch.TrySetResult(true);
        await dispatchTask;
    }

    // 行为: AgentBoard/定时前置检查0秒透传无限超时并支持大于旧1800秒上限的自定义超时
    [Fact]
    public async Task ScheduledTaskService_PassesInfiniteTimeoutWhenZero_AndSupportsLargeCustomPrecheckTimeout()
    {
        string dbPath = Path.Combine(_tempDir, "schedule.db");
        BoardProjectConfig config = new()
        {
            RepositoryName = "ScheduleTimeoutTest",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir
        };
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTagRepository tagRepo = new(dbPath);
        SqliteScheduledTaskRepository schRepo = new(dbPath);
        BoardChangeNotifier notifier = new();
        TagService tagService = new(tagRepo, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, tagService, scheduledTaskRepository: schRepo);
        TimeoutCapturingPrecheckRunner runner = new();
        ScheduledTaskService svc = new(schRepo, taskRepo, board, config, notifier, tagService, TimeZoneInfo.Utc, runner);

        DateTimeOffset t0 = DateTimeOffset.Parse("2026-12-10T00:00:00Z");
        ScheduledTaskItem unlimitedSchedule = svc.CreateSchedule(new CreateScheduledTaskRequest
        {
            Name = "默认不限时体检",
            TaskTitleTemplate = "[体检]",
            PrecheckCommand = "echo check"
        }, t0);

        Assert.Equal(0, unlimitedSchedule.PrecheckTimeoutSeconds);
        await svc.TriggerNowAsync(unlimitedSchedule.Id, t0.AddMinutes(1));
        Assert.Equal(Timeout.InfiniteTimeSpan, Assert.Single(runner.CapturedTimeouts));

        runner.CapturedTimeouts.Clear();

        ScheduledTaskItem customLong = svc.CreateSchedule(new CreateScheduledTaskRequest
        {
            Name = "超长3600秒体检",
            TaskTitleTemplate = "[体检长]",
            PrecheckCommand = "echo check",
            PrecheckTimeoutSeconds = 3600
        }, t0);

        Assert.Equal(3600, customLong.PrecheckTimeoutSeconds);
        await svc.TriggerNowAsync(customLong.Id, t0.AddMinutes(2));
        Assert.Equal(TimeSpan.FromSeconds(3600), Assert.Single(runner.CapturedTimeouts));
    }

    // 行为: AgentBoard/配置加载器对单步超时配置默认归零且将负数规范化为0
    [Fact]
    public void BoardConfigLoader_LoadsAndNormalizesStepTimeoutFields()
    {
        string emptyRepo = Path.Combine(_tempDir, "cfg-empty");
        Directory.CreateDirectory(emptyRepo);
        BoardProjectConfig defaults = BoardConfigLoader.Load(emptyRepo);
        Assert.Equal(0, defaults.VerifyStepTimeoutSeconds);
        Assert.Equal(0, defaults.SetupCommandTimeoutSeconds);
        Assert.Equal(0, defaults.GitCommandTimeoutSeconds);
        Assert.Equal(0, defaults.SvnCommandTimeoutSeconds);
        Assert.Equal(0, defaults.DispatchWorktreeTimeoutSeconds);
        Assert.Equal(0, defaults.OrphanDispatchGraceSeconds);

        string customRepo = Path.Combine(_tempDir, "cfg-custom");
        Directory.CreateDirectory(customRepo);
        File.WriteAllText(
            Path.Combine(customRepo, ".agentboard.json"),
            """
            {
              "verifyStepTimeoutSeconds": 2400,
              "setupCommandTimeoutSeconds": 600,
              "gitCommandTimeoutSeconds": 300,
              "svnCommandTimeoutSeconds": 500,
              "dispatchWorktreeTimeoutSeconds": 180,
              "orphanDispatchGraceSeconds": 240
            }
            """,
            Encoding.UTF8);
        BoardProjectConfig custom = BoardConfigLoader.Load(customRepo);
        Assert.Equal(2400, custom.VerifyStepTimeoutSeconds);
        Assert.Equal(600, custom.SetupCommandTimeoutSeconds);
        Assert.Equal(300, custom.GitCommandTimeoutSeconds);
        Assert.Equal(500, custom.SvnCommandTimeoutSeconds);
        Assert.Equal(180, custom.DispatchWorktreeTimeoutSeconds);
        Assert.Equal(240, custom.OrphanDispatchGraceSeconds);

        string negativeRepo = Path.Combine(_tempDir, "cfg-negative");
        Directory.CreateDirectory(negativeRepo);
        File.WriteAllText(
            Path.Combine(negativeRepo, ".agentboard.json"),
            """
            {
              "verifyStepTimeoutSeconds": -10,
              "setupCommandTimeoutSeconds": -5,
              "gitCommandTimeoutSeconds": -1,
              "svnCommandTimeoutSeconds": -2,
              "dispatchWorktreeTimeoutSeconds": -3,
              "dispatchLaunchTimeoutSeconds": -4,
              "orphanDispatchGraceSeconds": -6
            }
            """,
            Encoding.UTF8);
        BoardProjectConfig normalized = BoardConfigLoader.Load(negativeRepo);
        Assert.Equal(0, normalized.VerifyStepTimeoutSeconds);
        Assert.Equal(0, normalized.SetupCommandTimeoutSeconds);
        Assert.Equal(0, normalized.GitCommandTimeoutSeconds);
        Assert.Equal(0, normalized.SvnCommandTimeoutSeconds);
        Assert.Equal(0, normalized.DispatchWorktreeTimeoutSeconds);
        Assert.Equal(0, normalized.DispatchLaunchTimeoutSeconds);
        Assert.Equal(0, normalized.OrphanDispatchGraceSeconds);
    }

    private static async Task InitGitRepoAsync(string repoDir)
    {
        Directory.CreateDirectory(repoDir);
        ProcessRunner runner = new();
        TimeSpan timeout = TimeSpan.FromSeconds(30);
        await runner.RunAsync("git", ["init", "-b", "main"], repoDir, timeout, CancellationToken.None);
        await runner.RunAsync("git", ["config", "user.name", "Test"], repoDir, timeout, CancellationToken.None);
        await runner.RunAsync("git", ["config", "user.email", "test@local"], repoDir, timeout, CancellationToken.None);
        File.WriteAllText(Path.Combine(repoDir, "README.md"), "# Init\n", Encoding.UTF8);
        await runner.RunAsync("git", ["add", "-A"], repoDir, timeout, CancellationToken.None);
        await runner.RunAsync("git", ["commit", "-m", "init"], repoDir, timeout, CancellationToken.None);
    }

    private sealed class RecordingShellRunner : IProcessRunner
    {
        public List<TimeSpan> RecordedTimeouts { get; } = [];

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            RecordedTimeouts.Add(timeout);
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            RecordedTimeouts.Add(timeout);
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }
    }

    private sealed class RecordingWrapperRunner(IProcessRunner inner) : IProcessRunner
    {
        public List<TimeSpan> GitTimeouts { get; } = [];
        public List<TimeSpan> ShellTimeouts { get; } = [];

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            if (string.Equals(fileName, GitConsts.GIT_EXECUTABLE, StringComparison.OrdinalIgnoreCase))
            {
                GitTimeouts.Add(timeout);
            }
            return inner.RunAsync(fileName, arguments, workingDirectory, timeout, cancellationToken);
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            ShellTimeouts.Add(timeout);
            return inner.RunShellCommandAsync(shellCommand, workingDirectory, timeout, cancellationToken);
        }
    }

    private sealed class SlowIsolateVcsProvider(string rootDir) : IVcsWorkspaceProvider
    {
        public TimeSpan WaitDuration { get; set; } = TimeSpan.FromMilliseconds(50);
        public bool LastTokenCanBeCanceled { get; private set; }

        public VcsCapabilities Capabilities => VcsCapabilities.DirectoryDefault;

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("base-1");

        public async Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            LastTokenCanBeCanceled = cancellationToken.CanBeCanceled;
            if (WaitDuration > TimeSpan.Zero)
            {
                await Task.Delay(WaitDuration, cancellationToken).ConfigureAwait(false);
            }
            string ws = Path.Combine(rootDir, $"ab-slow-iso-{task.Id}");
            Directory.CreateDirectory(ws);
            return new VcsWorkspaceLease { WorkspacePath = ws, BaselineId = "base-1" };
        }

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult<IReadOnlySet<string>?>(null);
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot { IsClean = true, ChangedPaths = new HashSet<string>() });
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) => Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(TaskItem task, VcsCandidateSnapshot? expectedSubmittedCandidate, Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult { Succeeded = true });
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(!string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath));
    }

    private sealed class StubAdapter : IHarnessAdapter
    {
        private int _seq;
        public string Name => "antigravity";
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public Func<CancellationToken, Task<AdapterLaunchResult>>? OnLaunchAsync { get; set; }

        public IReadOnlyList<AdapterModelOption> GetBuiltInModels() => [];

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            if (OnLaunchAsync is not null)
            {
                return OnLaunchAsync(cancellationToken);
            }
            int seq = Interlocked.Increment(ref _seq);
            return Task.FromResult(new AdapterLaunchResult { SessionId = $"sess-{seq}", SessionTitle = request.SessionTitle });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running, OpenHint = sessionId });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<IReadOnlyList<string>> ListTaskSessionIdsAsync(long taskId, CancellationToken cancellationToken) => Task.FromResult<IReadOnlyList<string>>([]);
        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? currentTitle, string mergedCommitHash, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class TimeoutCapturingPrecheckRunner : IScheduledPrecheckRunner
    {
        public List<TimeSpan> CapturedTimeouts { get; } = [];

        public Task<ScheduledPrecheckExecutionResult> RunAsync(
            string command,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            CapturedTimeouts.Add(timeout);
            return Task.FromResult(new ScheduledPrecheckExecutionResult
            {
                ExitCode = 0,
                StandardOutput = """{"hasIssues":false,"summary":"ok","tasks":[]}"""
            });
        }
    }
}
