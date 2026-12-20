using System.Diagnostics;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class MultiVcsDirectoryAndSvnTests : IDisposable
{
    private readonly string _rootDir;

    public MultiVcsDirectoryAndSvnTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), $"agentboard-multivcs-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_rootDir);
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
            // 忽略文件释放延迟。
        }
    }

    [Fact]
    public async Task DirectorySnapshot_RealDiskEndToEnd_EnforcesScopeHydrationDriftReadOnlyAndByteVerify()
    {
        string repoDir = Path.Combine(_rootDir, "dir-repo");
        string dataDir = Path.Combine(repoDir, ".ab-data");
        string wtDir = Path.Combine(repoDir, ".ab-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        Directory.CreateDirectory(Path.Combine(repoDir, "docs"));
        Directory.CreateDirectory(Path.Combine(repoDir, "assets"));
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtDir);

        File.WriteAllText(Path.Combine(repoDir, "src", "app.py"), "print('v0')\n", Encoding.UTF8);
        string roTarget = Path.Combine(repoDir, "src", "readonly.txt");
        File.WriteAllText(roTarget, "immutable-v0\n", Encoding.UTF8);
        File.SetAttributes(roTarget, FileAttributes.ReadOnly);
        File.WriteAllText(Path.Combine(repoDir, "docs", "guide.md"), "# Guide v0\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "assets", "extra1.txt"), "1\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "assets", "extra2.txt"), "2\n", Encoding.UTF8);

        Assert.Equal(Enum_VcsKind.Directory, BoardRepositoryManager.DetectVcsKind(repoDir));

        // 设置 SnapshotMaxFiles=3 触发按 AllowedScopes 裁剪拷贝（验证大目录自动退化为 Scope 拷贝与扩容水合）
        BoardProjectConfig config = new()
        {
            RepositoryName = "BareDirRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            SnapshotMaxFiles = 3,
            RequireTestBeforeSubmit = false,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared
        };

        SqliteTaskRepository taskRepo = new(config.ResolveDatabasePath());
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attSvc = new(new SqliteTaskAttachmentRepository(config.ResolveDatabasePath()), taskRepo, config, notifier);
        TaskStorageService storageSvc = new(taskRepo, config, notifier, attSvc);
        TaskGovernanceService govSvc = new(taskRepo, govRepo, config, storageSvc, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, attachmentService: attSvc, storageService: storageSvc, governanceService: govSvc);
        DirectorySnapshotWorkspaceProvider dirProvider = new(config);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: dirProvider,
            governanceService: govSvc);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "目录快照完整闭环测试",
            AllowedScopes = ["src/"],
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(_ => true)!;

        // 1. 隔离快照（仅拷贝 src/，跳过 in-repo dataDir 与 wtDir）
        VcsWorkspaceLease lease = await dirProvider.IsolateAsync(claimed, CancellationToken.None);
        board.BindWorktreeLocation(claimed.Id, lease.BranchName, lease.WorkspacePath, lease.BaselineId);
        Assert.True(File.Exists(Path.Combine(lease.WorkspacePath, "src", "app.py")));
        Assert.True(File.Exists(Path.Combine(lease.WorkspacePath, "src", "readonly.txt")));
        Assert.False(File.Exists(Path.Combine(lease.WorkspacePath, "docs", "guide.md")));
        Assert.False(Directory.Exists(Path.Combine(lease.WorkspacePath, ".ab-data")));

        // Clear ReadOnly in isolated snapshot too and edit both src/app.py & src/readonly.txt & an out-of-scope docs/guide.md
        File.WriteAllText(Path.Combine(lease.WorkspacePath, "src", "app.py"), "print('v1')\n", Encoding.UTF8);
        File.SetAttributes(Path.Combine(lease.WorkspacePath, "src", "readonly.txt"), FileAttributes.Normal);
        File.WriteAllText(Path.Combine(lease.WorkspacePath, "src", "readonly.txt"), "updated-from-snapshot\n", Encoding.UTF8);
        Directory.CreateDirectory(Path.Combine(lease.WorkspacePath, "docs"));
        File.WriteAllText(Path.Combine(lease.WorkspacePath, "docs", "guide.md"), "# Unauthorized\n", Encoding.UTF8);

        // 2. Gate 2 拦截越界 docs/guide.md
        GovernanceGateException scopeEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.SubmitTaskDeliverableAsync(claimed.Id, "try out of scope", CancellationToken.None));
        Assert.Equal("SCOPE_VIOLATION", scopeEx.Code);
        Assert.Contains("docs/guide.md", scopeEx.OutOfScopeFiles);

        // 3. 删掉越界写入的临时 docs/guide.md 后，走正式扩范围审批并水合基线文件进快照
        File.Delete(Path.Combine(lease.WorkspacePath, "docs", "guide.md"));
        var (_, addedPaths) = govSvc.ApproveExpandScope(
            claimed.Id,
            paths: ["docs/"],
            approvalText: "批准顺带更新 guide.md",
            approvedBy: "user",
            approvalSource: "user:ui");
        await dirProvider.HydrateExpandedScopesAsync(board.GetTaskDetail(claimed.Id)!.Task, addedPaths, CancellationToken.None);

        // 水合后原先主目录的 docs/guide.md ("# Guide v0\n") 应已补入快照且未误标改动
        Assert.True(File.Exists(Path.Combine(lease.WorkspacePath, "docs", "guide.md")));
        Assert.Equal("# Guide v0\n", File.ReadAllText(Path.Combine(lease.WorkspacePath, "docs", "guide.md")));
        File.WriteAllText(Path.Combine(lease.WorkspacePath, "docs", "guide.md"), "# Guide v1\n", Encoding.UTF8);

        // 4. 测试非 Git TestExecutionQueueService 树哈希采集与跳过 git 预检
        config.SnapshotMaxFiles = 100;
        TestExecutionQueueService testQueue = new(board, new ProcessRunner(), notifier, NullLogger<TestExecutionQueueService>.Instance, vcsProvider: dirProvider);
        MergeConflictPrecheckResult precheck = await testQueue.CheckMergeConflictsBeforeTestAsync(claimed.Id, "default", null, CancellationToken.None);
        Assert.False(precheck.HasConflicts);

        // 5. 测试默认 ReviewPolicy.Agent 审阅门禁（直接校验无评审拦截 + 当前指纹 NeedsChanges 拦截交卷）与主目录基线漂移预检拦截 + 无损保护
        VcsCandidateSnapshot snapshot = await dirProvider.CaptureCandidateAsync(board.GetTaskDetail(claimed.Id)!.Task, CancellationToken.None);
        GovernanceGateException missingReviewEx = Assert.Throws<GovernanceGateException>(() =>
            govSvc.ValidateReviewForSubmit(board.GetTaskDetail(claimed.Id)!.Task, snapshot.Fingerprint));
        Assert.Equal("REVIEW_REQUIRED", missingReviewEx.Code);

        govSvc.RecordReview(
            claimed.Id,
            Enum_ReviewVerdict.NeedsChanges,
            snapshot.BaselineId,
            snapshot.Fingerprint,
            snapshot.Files,
            reportPath: null,
            reportContent: "directory snapshot review needs fix",
            findings: ["needs fix"],
            reviewer: "agent-reviewer",
            reviewerRole: "agent");
        GovernanceGateException blockedSubmitEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.SubmitTaskDeliverableAsync(claimed.Id, "submit while NeedsChanges", CancellationToken.None));
        Assert.Equal("REVIEW_NOT_PASSED", blockedSubmitEx.Code);

        govSvc.RecordReview(
            claimed.Id,
            Enum_ReviewVerdict.Passed,
            snapshot.BaselineId,
            snapshot.Fingerprint,
            snapshot.Files,
            reportPath: null,
            reportContent: "directory snapshot review ok",
            findings: null,
            reviewer: "agent-reviewer",
            reviewerRole: "agent");

        File.WriteAllText(Path.Combine(repoDir, "docs", "guide.md"), "# Concurrent Direct Edit On Main\n", Encoding.UTF8);
        TaskItem submittedForDrift = await coordinator.SubmitTaskDeliverableAsync(claimed.Id, "submit before drift check", CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.MergeQueued, submittedForDrift.Status);

        VcsApplyResult driftResult = await dirProvider.ApplyToBaselineAsync(
            submittedForDrift,
            expectedSubmittedCandidate: null,
            preCommitGuard: null,
            CancellationToken.None);
        Assert.False(driftResult.Succeeded);
        Assert.Equal("# Concurrent Direct Edit On Main\n", File.ReadAllText(Path.Combine(repoDir, "docs", "guide.md")));

        // 恢复主目录基线值并测原子写回与 ReadOnly 覆盖 + 失败回滚
        File.WriteAllText(Path.Combine(repoDir, "docs", "guide.md"), "# Guide v0\n", Encoding.UTF8);

        // 以允许只读共享、拒绝写覆盖的句柄锁定 src/app.py：Phase 1 只读校验放行，Phase 2 替换写入时失败触发整批回滚（docs/guide.md 必须回滚为 "# Guide v0\n"）
        using (FileStream lockStream = new(Path.Combine(repoDir, "src", "app.py"), FileMode.Open, FileAccess.Read, FileShare.ReadWrite))
        {
            VcsApplyResult failedApply = await dirProvider.ApplyToBaselineAsync(
                board.GetTaskDetail(claimed.Id)!.Task,
                expectedSubmittedCandidate: null,
                preCommitGuard: null,
                CancellationToken.None);
            Assert.False(failedApply.Succeeded);
        }
        Assert.Equal("# Guide v0\n", File.ReadAllText(Path.Combine(repoDir, "docs", "guide.md")));
        Assert.Equal("print('v0')\n", File.ReadAllText(Path.Combine(repoDir, "src", "app.py")));

        // 6. 释放锁后完整通过 ProcessMergeAsync 原子写回 + 逐字节校验 + 清空 ReadOnly 覆盖
        await coordinator.ProcessMergeAsync(board.GetTaskDetail(claimed.Id)!.Task, CancellationToken.None);
        TaskItem doneTask = board.GetTaskDetail(claimed.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, doneTask.Status);
        Assert.Equal("print('v1')\n", File.ReadAllText(Path.Combine(repoDir, "src", "app.py")));
        Assert.Equal("updated-from-snapshot\n", File.ReadAllText(roTarget));
        Assert.Equal("# Guide v1\n", File.ReadAllText(Path.Combine(repoDir, "docs", "guide.md")));
        Assert.True(govSvc.GetGovernanceDetail(claimed.Id).LatestDelivery!.ByteVerified);

        // 清掉 Target ReadOnly 以免 TearDown 报错
        File.SetAttributes(roTarget, FileAttributes.Normal);
    }

    [Fact]
    public async Task SvnRepository_AutoDetectsSvn_AndInvokesAddDeleteAndOptionalCommit()
    {
        string svnRepo = Path.Combine(_rootDir, "svn-repo");
        string dataDir = Path.Combine(_rootDir, "svn-data");
        string wtDir = Path.Combine(_rootDir, "svn-wt");
        Directory.CreateDirectory(Path.Combine(svnRepo, ".svn"));
        Directory.CreateDirectory(Path.Combine(svnRepo, "src"));
        File.WriteAllText(Path.Combine(svnRepo, "src", "keep.txt"), "keep-0\n");
        File.WriteAllText(Path.Combine(svnRepo, "src", "remove.txt"), "bye\n");

        Assert.Equal(Enum_VcsKind.Svn, BoardRepositoryManager.DetectVcsKind(svnRepo));

        StubSvnRunner stubSvn = new();
        BoardProjectConfig cfg = new()
        {
            RepositoryRoot = svnRepo,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Svn,
            SvnAutoCommit = false
        };
        SvnWorkspaceProvider svnProvider = new(cfg, stubSvn);

        string? rev = await svnProvider.GetBaselineIdAsync(false, CancellationToken.None);
        Assert.NotNull(rev);
        Assert.StartsWith("r42:", rev!, StringComparison.Ordinal);

        TaskItem task = new() { Id = 1, Title = "SVN 改动交付", ExecutionMode = Enum_ExecutionMode.AutoImplement };
        VcsWorkspaceLease lease = await svnProvider.IsolateAsync(task, CancellationToken.None);
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        File.WriteAllText(Path.Combine(lease.WorkspacePath, "src", "keep.txt"), "keep-1\n");
        File.WriteAllText(Path.Combine(lease.WorkspacePath, "src", "newfile.txt"), "added\n");
        File.Delete(Path.Combine(lease.WorkspacePath, "src", "remove.txt"));

        // 1. SvnAutoCommit=false：仅写回副本并执行 svn add / svn delete，不执行 svn commit
        VcsApplyResult resNoCommit = await svnProvider.ApplyToBaselineAsync(task, null, null, CancellationToken.None);
        Assert.True(resNoCommit.Succeeded);
        Assert.Contains(stubSvn.Commands, c => c.StartsWith("add ", StringComparison.Ordinal) && c.Contains("src/newfile.txt"));
        Assert.Contains(stubSvn.Commands, c => c.StartsWith("delete ", StringComparison.Ordinal) && c.Contains("src/remove.txt"));
        Assert.DoesNotContain(stubSvn.Commands, c => c.StartsWith("commit ", StringComparison.Ordinal));
        Assert.Equal("added\n", File.ReadAllText(Path.Combine(svnRepo, "src", "newfile.txt")));
        Assert.False(File.Exists(Path.Combine(svnRepo, "src", "remove.txt")));

        // 2. SvnAutoCommit=true：补充执行 svn commit 并记录新修订号
        stubSvn.Commands.Clear();
        cfg.SvnAutoCommit = true;
        File.WriteAllText(Path.Combine(svnRepo, "src", "new2.txt"), "ready\n");
        VcsWorkspaceLease lease2 = await svnProvider.IsolateAsync(new TaskItem { Id = 2, Title = "SVN Commit" }, CancellationToken.None);
        TaskItem task2 = new() { Id = 2, Title = "SVN Commit", WorktreePath = lease2.WorkspacePath, BaselineCommitHash = lease2.BaselineId };
        File.WriteAllText(Path.Combine(lease2.WorkspacePath, "src", "keep.txt"), "keep-2\n");

        VcsApplyResult resCommit = await svnProvider.ApplyToBaselineAsync(task2, null, null, CancellationToken.None);
        Assert.True(resCommit.Succeeded);
        Assert.Equal("r43", resCommit.DeliveredRef);
        Assert.Contains(stubSvn.Commands, c => c.StartsWith("commit ", StringComparison.Ordinal));
    }

    [Fact]
    public void NonGitPrompt_OmitsGitCommands_AndEmitsZeroGovernanceLinesWhenUnscoped()
    {
        BoardProjectConfig cfg = new()
        {
            RepositoryName = "PythonDirRepo",
            RepositoryRoot = _rootDir,
            VcsKind = Enum_VcsKind.Directory,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            ReviewPolicy = Enum_ReviewPolicy.None
        };
        TaskItem task = new()
        {
            Id = 5,
            Title = "无约束普通非Git工单",
            ExecutionMode = Enum_ExecutionMode.AutoImplement
        };

        string prompt = TaskPromptBuilder.BuildInitialPrompt(
            new TaskDetailSnapshot
            {
                Task = task,
                Prerequisites = [],
                Dependents = [],
                Events = []
            },
            cfg,
            Path.Combine(_rootDir, "snap-5"),
            branchName: null,
            vcsCapabilities: VcsCapabilities.DirectoryDefault);

        Assert.DoesNotContain("git commit", prompt);
        Assert.DoesNotContain("git merge", prompt);
        Assert.DoesNotContain("## 批准修改范围与治理约束", prompt);
    }

    private sealed class StubSvnRunner : IProcessRunner
    {
        private int _rev = 42;
        public List<string> Commands { get; } = [];

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            string line = string.Join(' ', arguments);
            Commands.Add(line);

            if (arguments.Count >= 2 && arguments[0] == "info" && arguments[1] == "--show-item")
            {
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = $"{_rev}\n" });
            }

            if (arguments.Count >= 1 && arguments[0] == "commit")
            {
                _rev++;
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = $"Committed revision {_rev}.\n" });
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }
}
