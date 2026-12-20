using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class EngineeringGuardsPhase1Tests : IDisposable
{
    private readonly string _rootDir;
    private readonly ProcessRunner _runner = new();

    public EngineeringGuardsPhase1Tests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), $"ab-eng-guards-1-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_rootDir);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_rootDir))
            {
                foreach (string file in Directory.EnumerateFiles(_rootDir, "*", SearchOption.AllDirectories))
                {
                    try
                    {
                        FileAttributes attrs = File.GetAttributes(file);
                        if ((attrs & FileAttributes.ReadOnly) != 0)
                        {
                            File.SetAttributes(file, attrs & ~FileAttributes.ReadOnly);
                        }
                    }
                    catch { }
                }
                Directory.Delete(_rootDir, recursive: true);
            }
        }
        catch { }
    }

    // 行为: Git Worktree 模式下 PrepareCandidateAsync 自动精准暂存并提交范围内新增/修改/删除文件，对越界与黑名单脏文件抛 GovernanceGateException 且不污染提交历史
    [Fact]
    public async Task GitWorktree_PrepareCandidateAsync_AutoStagesInScopeChanges_AndBlocksOutOfScopeOrExcluded()
    {
        string repoDir = Path.Combine(_rootDir, "git-wt-repo");
        string dataDir = Path.Combine(_rootDir, "git-wt-data");
        string wtDir = Path.Combine(_rootDir, "git-wt-pool");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtDir);

        await InitGitRepoAsync(repoDir);
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        Directory.CreateDirectory(Path.Combine(repoDir, "docs"));
        File.WriteAllText(Path.Combine(repoDir, "src", "keep.txt"), "v0\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "src", "remove.txt"), "to-delete\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "src", "secret.txt"), "secret-v0\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "docs", "readme.md"), "doc-v0\n", Encoding.UTF8);
        await RequireGitAsync(repoDir, ["add", "-A"]);
        await RequireGitAsync(repoDir, ["commit", "-m", "initial"]);

        BoardProjectConfig config = new()
        {
            RepositoryName = "GitWtPrep",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = string.Empty,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            AutoStageInScopeChangesOnVerifyOrSubmit = true
        };

        GitWorkspaceManager gitManager = new(config, _runner);
        GitVcsWorkspaceProvider provider = new(gitManager, config, _runner);
        Assert.True(provider.Capabilities.SupportsAutoStageCommit);

        TaskItem task = new()
        {
            Id = 101,
            Title = "自动提交范围内改动",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AllowedScopes = ["src/**"],
            ExcludedScopes = ["src/secret.txt"]
        };
        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        task.BranchName = lease.BranchName;
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        // 1. 干净工作区返回 NoOp
        VcsPrepareCandidateResult cleanRes = await provider.PrepareCandidateAsync(task, "clean", task.AllowedScopes, task.ExcludedScopes, CancellationToken.None);
        Assert.False(cleanRes.AutoCommitted);
        Assert.Empty(cleanRes.StagedPaths);

        // 2. 范围内新增 + 修改 + 删除 -> 自动精准提交
        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "keep.txt"), "v1\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "added.txt"), "new-file\n", Encoding.UTF8);
        File.Delete(Path.Combine(task.WorktreePath, "src", "remove.txt"));

        VcsPrepareCandidateResult commitRes = await provider.PrepareCandidateAsync(
            task,
            "implement feature",
            task.AllowedScopes,
            task.ExcludedScopes,
            CancellationToken.None);
        Assert.True(commitRes.AutoCommitted);
        Assert.False(string.IsNullOrWhiteSpace(commitRes.CommitHash));
        Assert.Contains("src/keep.txt", commitRes.StagedPaths);
        Assert.Contains("src/added.txt", commitRes.StagedPaths);
        Assert.Contains("src/remove.txt", commitRes.StagedPaths);
        Assert.True(await provider.VerifyCleanAsync(task, CancellationToken.None));

        string subject1 = (await RequireGitAsync(task.WorktreePath, ["log", "-1", "--pretty=%s"])).Trim();
        Assert.Equal("[#101] implement feature", subject1);

        // 3. 缺省提交摘要使用标准模板
        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "keep.txt"), "v2\n", Encoding.UTF8);
        VcsPrepareCandidateResult defaultSummaryRes = await provider.PrepareCandidateAsync(
            task,
            commitSummary: null,
            task.AllowedScopes,
            task.ExcludedScopes,
            CancellationToken.None);
        Assert.True(defaultSummaryRes.AutoCommitted);
        string subject2 = (await RequireGitAsync(task.WorktreePath, ["log", "-1", "--pretty=%s"])).Trim();
        Assert.Equal("chore(task-#101): auto-commit in-scope workspace changes", subject2);
        string headBeforeViolation = (await RequireGitAsync(task.WorktreePath, ["rev-parse", "HEAD"])).Trim();

        // 4. 越界脏文件 -> 立即抛 SCOPE_VIOLATION，绝不提交
        File.WriteAllText(Path.Combine(task.WorktreePath, "docs", "readme.md"), "illegal-out-of-scope\n", Encoding.UTF8);
        GovernanceGateException scopeEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            provider.PrepareCandidateAsync(task, "should block", task.AllowedScopes, task.ExcludedScopes, CancellationToken.None));
        Assert.Equal("SCOPE_VIOLATION", scopeEx.Code);
        Assert.Contains("docs/readme.md", scopeEx.OutOfScopeFiles);
        Assert.Equal(headBeforeViolation, (await RequireGitAsync(task.WorktreePath, ["rev-parse", "HEAD"])).Trim());
        Assert.Empty((await RequireGitAsync(task.WorktreePath, ["diff", "--cached", "--name-only"])).Trim());
        await RequireGitAsync(task.WorktreePath, ["checkout", "--", "docs/readme.md"]);

        // 5. 命中 ExcludedScopes -> 立即抛 EXCLUDED_SCOPE_FORBIDDEN，绝不提交
        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "secret.txt"), "tampered\n", Encoding.UTF8);
        GovernanceGateException excludedEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            provider.PrepareCandidateAsync(task, "should block excluded", task.AllowedScopes, task.ExcludedScopes, CancellationToken.None));
        Assert.Equal("EXCLUDED_SCOPE_FORBIDDEN", excludedEx.Code);
        Assert.Contains("src/secret.txt", excludedEx.ExcludedViolations);
        Assert.Equal(headBeforeViolation, (await RequireGitAsync(task.WorktreePath, ["rev-parse", "HEAD"])).Trim());
        await RequireGitAsync(task.WorktreePath, ["checkout", "--", "src/secret.txt"]);

        // 6. 关闭开关时返回 NoOp，不自动提交
        config.AutoStageInScopeChangesOnVerifyOrSubmit = false;
        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "keep.txt"), "v3-uncommitted\n", Encoding.UTF8);
        VcsPrepareCandidateResult disabledRes = await provider.PrepareCandidateAsync(task, "disabled", task.AllowedScopes, task.ExcludedScopes, CancellationToken.None);
        Assert.False(disabledRes.AutoCommitted);
        Assert.False(await provider.VerifyCleanAsync(task, CancellationToken.None));
    }

    // 行为: Git InPlaceBackup 模式下 PrepareCandidateAsync 自动过滤预登记受保护未跟踪文件，仅精准暂存并提交工单范围内改动
    [Fact]
    public async Task GitInPlaceBackup_PrepareCandidateAsync_ProtectsPreExistingUntracked_AndCommitsOnlyInScopeChanges()
    {
        string repoDir = Path.Combine(_rootDir, "git-inplace-prep");
        string dataDir = Path.Combine(_rootDir, "git-inplace-prep-data");
        string wtDir = Path.Combine(_rootDir, "git-inplace-prep-wt");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtDir);

        await InitGitRepoAsync(repoDir);
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        File.WriteAllText(Path.Combine(repoDir, "src", "app.txt"), "v0\n", Encoding.UTF8);
        await RequireGitAsync(repoDir, ["add", "-A"]);
        await RequireGitAsync(repoDir, ["commit", "-m", "initial"]);

        // 启动前制造受保护既有未跟踪文件
        File.WriteAllText(Path.Combine(repoDir, "local-protected.env"), "SECRET=1\n", Encoding.UTF8);

        BoardProjectConfig config = new()
        {
            RepositoryName = "GitInPlacePrep",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = string.Empty,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            AutoPush = false
        };

        GitWorkspaceManager gitManager = new(config, _runner);
        GitVcsWorkspaceProvider provider = new(gitManager, config, _runner);
        Assert.True(provider.Capabilities.UsesInPlaceWorkspace);
        Assert.True(provider.Capabilities.SupportsAutoStageCommit);

        TaskItem task = new()
        {
            Id = 202,
            Title = "原地自动提交",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AutoMerge = true,
            AllowedScopes = ["src/**"]
        };
        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        Assert.True(lease.IsInPlace);
        task.BranchName = lease.BranchName;
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        // 仅存在受保护既有未跟踪文件 -> 返回 NoOp
        VcsPrepareCandidateResult noopRes = await provider.PrepareCandidateAsync(task, "noop", task.AllowedScopes, task.ExcludedScopes, CancellationToken.None);
        Assert.False(noopRes.AutoCommitted);

        // 在范围内修改并新增文件，不碰 local-protected.env
        File.WriteAllText(Path.Combine(repoDir, "src", "app.txt"), "v1\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "src", "extra.txt"), "extra\n", Encoding.UTF8);

        VcsPrepareCandidateResult autoRes = await provider.PrepareCandidateAsync(task, "inplace feature", task.AllowedScopes, task.ExcludedScopes, CancellationToken.None);
        Assert.True(autoRes.AutoCommitted);
        Assert.Contains("src/app.txt", autoRes.StagedPaths);
        Assert.Contains("src/extra.txt", autoRes.StagedPaths);
        Assert.DoesNotContain("local-protected.env", autoRes.StagedPaths);

        string committedFiles = await RequireGitAsync(repoDir, ["show", "--name-only", "--pretty=format:", "HEAD"]);
        Assert.Contains("src/app.txt", committedFiles);
        Assert.Contains("src/extra.txt", committedFiles);
        Assert.DoesNotContain("local-protected.env", committedFiles);
        Assert.Equal("SECRET=1\n", File.ReadAllText(Path.Combine(repoDir, "local-protected.env")));
        Assert.True(await provider.VerifyCleanAsync(task, CancellationToken.None));

        VcsCandidateSnapshot snap = await provider.CaptureCandidateAsync(task, CancellationToken.None);
        VcsApplyResult applyRes = await provider.ApplyToBaselineAsync(task, snap, null, CancellationToken.None);
        Assert.True(applyRes.Succeeded);
        task.Status = Enum_TaskStatus.Done;
        await provider.ReleaseIsolationAsync(task, deleteBranch: true, CancellationToken.None);

        Assert.Equal("v1\n", File.ReadAllText(Path.Combine(repoDir, "src", "app.txt")));
        Assert.Equal("SECRET=1\n", File.ReadAllText(Path.Combine(repoDir, "local-protected.env")));
        CommandExecutionResult hooksAfterDelivery = await RunGitRawAsync(repoDir, ["config", "--worktree", "--get", "core.hooksPath"], options: null);
        Assert.False(hooksAfterDelivery.Succeeded);
        Assert.False(Directory.Exists(GitWorkspaceHookGuard.GetInPlaceHookDirectory(config, 202)));
    }

    // 行为: Directory（Isolated/InPlaceBackup）与 SVN（Isolated/InPlaceBackup）均不支持本地自动提交，Capabilities.SupportsAutoStageCommit=false 且 PrepareCandidateAsync 安全返回 NoOp
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task NonGitVcsProviders_PrepareCandidateAsync_ReturnsNoOp_AndCapabilitiesFalse(Enum_WorkspaceIsolationMode mode)
    {
        string repoDir = Path.Combine(_rootDir, $"nongit-{mode}");
        string dataDir = Path.Combine(_rootDir, $"nongit-{mode}-data");
        string wtDir = Path.Combine(_rootDir, $"nongit-{mode}-wt");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtDir);
        File.WriteAllText(Path.Combine(repoDir, "file.txt"), "hello\n", Encoding.UTF8);

        BoardProjectConfig dirConfig = new()
        {
            RepositoryName = "DirRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = mode
        };
        DirectorySnapshotWorkspaceProvider dirProvider = new(dirConfig);
        Assert.False(dirProvider.Capabilities.SupportsAutoStageCommit);
        TaskItem task = new() { Id = 1, Title = "Dir Task", WorktreePath = repoDir };
        VcsPrepareCandidateResult dirRes = await dirProvider.PrepareCandidateAsync(task, "summary", ["**"], [], CancellationToken.None);
        Assert.Equal(VcsPrepareCandidateResult.NoOp, dirRes);

        BoardProjectConfig svnConfig = new()
        {
            RepositoryName = "SvnRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = mode
        };
        SvnWorkspaceProvider svnProvider = new(svnConfig, _runner);
        Assert.False(svnProvider.Capabilities.SupportsAutoStageCommit);
        VcsPrepareCandidateResult svnRes = await svnProvider.PrepareCandidateAsync(task, "summary", ["**"], [], CancellationToken.None);
        Assert.Equal(VcsPrepareCandidateResult.NoOp, svnRes);
    }

    // 行为: TestExecutionQueueService.EnqueueTaskTestRunAsync 与 TaskExecutionCoordinator.SubmitTaskDeliverableAsync 在免手动 git commit 情况下自动暂存提交范围内改动并拦截越界脏文件
    [Fact]
    public async Task CoordinatorAndTestQueue_AutoCommitInScopeChanges_OnRunTestsAndSubmit()
    {
        string repoDir = Path.Combine(_rootDir, "coord-auto-repo");
        string dataDir = Path.Combine(_rootDir, "coord-auto-data");
        string wtDir = Path.Combine(_rootDir, "coord-auto-wt");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtDir);

        await InitGitRepoAsync(repoDir);
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        Directory.CreateDirectory(Path.Combine(repoDir, "other"));
        File.WriteAllText(Path.Combine(repoDir, "src", "a.txt"), "a0\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "src", "b.txt"), "b0\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "other", "c.txt"), "c0\n", Encoding.UTF8);
        await RequireGitAsync(repoDir, ["add", "-A"]);
        await RequireGitAsync(repoDir, ["commit", "-m", "init"]);

        BoardProjectConfig config = new()
        {
            RepositoryName = "CoordAutoRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = string.Empty,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            ReviewPolicy = Enum_ReviewPolicy.None,
            RequireTestBeforeSubmit = false,
            AutoPush = false,
            AutoStageInScopeChangesOnVerifyOrSubmit = true,
            VerifyCommands = ["echo ok"]
        };

        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, att);
        TaskMessageService msg = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storage, notifier, msg);
        TaskBoardService board = new(taskRepo, config, notifier, messageService: msg, attachmentService: att, storageService: storage, governanceService: gov);

        GitWorkspaceManager git = new(config, _runner, boardService: board);
        GitVcsWorkspaceProvider vcs = new(git, config, _runner);
        TestExecutionQueueService testQueue = new(board, _runner, notifier, NullLogger<TestExecutionQueueService>.Instance, vcsProvider: vcs);
        TaskDeliveryGateService deliveryGate = new(board, vcs, gov, testQueue, storage);
        using TaskExecutionCoordinator coord = new(
            board, git, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            messageService: msg, vcsProvider: vcs, governanceService: gov,
            processRunner: _runner, deliveryGateService: deliveryGate, testQueueService: testQueue);

        // 1. TestExecutionQueueService.EnqueueTaskTestRunAsync 自动提交范围内脏文件
        TaskItem t1 = board.CreateTask(new CreateTaskRequest
        {
            Title = "跑测自动提交",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        TaskItem claimed1 = board.TryClaimNextQueuedTask(t => t.Id == t1.Id)!;
        VcsWorkspaceLease lease1 = await vcs.IsolateAsync(claimed1, CancellationToken.None);
        board.BindWorktreeLocation(claimed1.Id, lease1.BranchName!, lease1.WorkspacePath, lease1.BaselineId);

        File.WriteAllText(Path.Combine(lease1.WorkspacePath, "src", "a.txt"), "a1-via-test\n", Encoding.UTF8);
        Assert.False(await vcs.VerifyCleanAsync(board.GetTask(claimed1.Id)!, CancellationToken.None));

        TestRunRecord run = await testQueue.EnqueueTaskTestRunAsync(claimed1.Id, verifyPreset: "default", cancellationToken: CancellationToken.None);
        Assert.False(string.IsNullOrWhiteSpace(run.RunId));
        Assert.True(await vcs.VerifyCleanAsync(board.GetTask(claimed1.Id)!, CancellationToken.None));
        await testQueue.CancelRunsForTaskAsync(claimed1.Id, "cleanup test", cancellationToken: CancellationToken.None);

        // 2. 越界脏文件在 EnqueueTaskTestRunAsync 即被阻断且不提交
        File.WriteAllText(Path.Combine(lease1.WorkspacePath, "other", "c.txt"), "c1-out-of-scope\n", Encoding.UTF8);
        GovernanceGateException testScopeEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            testQueue.EnqueueTaskTestRunAsync(claimed1.Id, verifyPreset: "default", cancellationToken: CancellationToken.None));
        Assert.Equal("SCOPE_VIOLATION", testScopeEx.Code);
        Assert.Contains("other/c.txt", testScopeEx.OutOfScopeFiles);

        // 3. SubmitTaskDeliverableAsync（分支交付）免手动 git commit 直接交卷成功
        TaskItem t2 = board.CreateTask(new CreateTaskRequest
        {
            Title = "交卷自动提交",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AutoMerge = false,
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        TaskItem claimed2 = board.TryClaimNextQueuedTask(t => t.Id == t2.Id)!;
        VcsWorkspaceLease lease2 = await vcs.IsolateAsync(claimed2, CancellationToken.None);
        board.BindWorktreeLocation(claimed2.Id, lease2.BranchName!, lease2.WorkspacePath, lease2.BaselineId);

        File.WriteAllText(Path.Combine(lease2.WorkspacePath, "src", "b.txt"), "b1-via-submit\n", Encoding.UTF8);
        TaskItem delivered = await coord.SubmitTaskDeliverableAsync(claimed2.Id, "deliver b1 without manual commit", CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Done, delivered.Status);
        Assert.True(await vcs.VerifyCleanAsync(board.GetTask(claimed2.Id)!, CancellationToken.None));
        string subject = (await RequireGitAsync(lease2.WorkspacePath, ["log", "-1", "--pretty=%s"])).Trim();
        Assert.Equal($"[#{claimed2.Id}] deliver b1 without manual commit", subject);
    }

    // 行为: Git Worktree 原生钩子护栏拦截直推保护分支与任务分支手工 merge，AGENTBOARD_INTERNAL_GIT_OP=1 正常放行，释放 Worktree 时清理配置与钩子目录
    [Fact]
    public async Task GitWorkspaceHookGuard_Worktree_BlocksDirectPushAndManualMerge_AllowsInternalBypass_AndCleansUpOnRelease()
    {
        string bareRemote = Path.Combine(_rootDir, "hook-remote.git");
        string repoDir = Path.Combine(_rootDir, "hook-main");
        string dataDir = Path.Combine(_rootDir, "hook-data");
        string wtDir = Path.Combine(_rootDir, "hook-wt");
        Directory.CreateDirectory(bareRemote);
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtDir);

        await RequireGitAsync(bareRemote, ["init", "--bare", "-b", "main"]);
        await InitGitRepoAsync(repoDir);
        await RequireGitAsync(repoDir, ["remote", "add", "origin", bareRemote]);
        File.WriteAllText(Path.Combine(repoDir, "base.txt"), "base-v0\n", Encoding.UTF8);
        await RequireGitAsync(repoDir, ["add", "-A"]);
        await RequireGitAsync(repoDir, ["commit", "-m", "initial"]);
        await RequireGitAsync(repoDir, ["push", "-u", "origin", "main"]);
        await RequireGitAsync(repoDir, ["branch", "release/v1"]);
        await RequireGitAsync(repoDir, ["push", "-u", "origin", "release/v1"]);

        BoardProjectConfig config = new()
        {
            RepositoryName = "HookWtRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = "origin",
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            EnableWorkspaceGitHookGuards = true
        };

        GitWorkspaceManager manager = new(config, _runner);
        WorktreeLease lease = await manager.CreateTaskWorktreeAsync(10, baseBranchOverride: "release/v1", CancellationToken.None);

        string hookDir = GitWorkspaceHookGuard.GetWorktreeHookDirectory(config, 10);
        Assert.True(Directory.Exists(hookDir));
        Assert.True(File.Exists(Path.Combine(hookDir, "pre-push")));
        Assert.True(File.Exists(Path.Combine(hookDir, "pre-merge-commit")));

        // 在任务分支提交改动
        File.WriteAllText(Path.Combine(lease.WorktreePath, "feature.txt"), "feat-1\n", Encoding.UTF8);
        await RequireGitAsync(lease.WorktreePath, ["add", "feature.txt"]);
        await RequireGitAsync(lease.WorktreePath, ["commit", "-m", "feat: add feature"]);

        // 1. 无内部环境变量时拦截直推 main 与自定义基线 release/v1
        CommandExecutionResult blockedMainPush = await RunGitRawAsync(lease.WorktreePath, ["push", "origin", "HEAD:main"], options: null);
        Assert.False(blockedMainPush.Succeeded);
        Assert.Contains("[AgentBoard Git Guard]", blockedMainPush.CombinedOutput);

        CommandExecutionResult blockedOverridePush = await RunGitRawAsync(lease.WorktreePath, ["push", "origin", "HEAD:release/v1"], options: null);
        Assert.False(blockedOverridePush.Succeeded);
        Assert.Contains("[AgentBoard Git Guard]", blockedOverridePush.CombinedOutput);

        // 2. 推送非保护任务分支应放行
        CommandExecutionResult allowedTaskPush = await RunGitRawAsync(lease.WorktreePath, ["push", "origin", $"HEAD:{lease.BranchName}"], options: null);
        Assert.True(allowedTaskPush.Succeeded, allowedTaskPush.CombinedOutput);

        // 3. 携带 AGENTBOARD_INTERNAL_GIT_OP=1 时放行推送保护分支
        CommandExecutionResult internalPush = await RunGitRawAsync(
            lease.WorktreePath,
            ["push", "origin", "HEAD:release/v1"],
            GitWorkspaceHookGuard.InternalGitExecutionOptions);
        Assert.True(internalPush.Succeeded, internalPush.CombinedOutput);

        // 4. 在主干制造分叉提交后，无内部环境变量时拦截任务分支手工 git merge
        File.WriteAllText(Path.Combine(repoDir, "upstream.txt"), "up-1\n", Encoding.UTF8);
        await RequireGitAsync(repoDir, ["add", "upstream.txt"]);
        await RequireGitAsync(repoDir, ["commit", "-m", "upstream commit"]);
        await RequireGitAsync(repoDir, ["push", "origin", "main"]);
        await RequireGitAsync(lease.WorktreePath, ["fetch", "origin", "main"]);

        CommandExecutionResult blockedMerge = await RunGitRawAsync(lease.WorktreePath, ["merge", "origin/main", "--no-edit"], options: null);
        Assert.False(blockedMerge.Succeeded);
        Assert.Contains("[AgentBoard Git Guard]", blockedMerge.CombinedOutput);
        await RunGitRawAsync(lease.WorktreePath, ["merge", "--abort"], GitWorkspaceHookGuard.InternalGitExecutionOptions);

        // 5. 携带 AGENTBOARD_INTERNAL_GIT_OP=1 时放行 merge
        CommandExecutionResult internalMerge = await RunGitRawAsync(
            lease.WorktreePath,
            ["merge", "origin/main", "--no-edit"],
            GitWorkspaceHookGuard.InternalGitExecutionOptions);
        Assert.True(internalMerge.Succeeded, internalMerge.CombinedOutput);

        // 6. 释放 Worktree 时卸载 worktree core.hooksPath 并删除钩子目录
        await manager.RemoveTaskWorktreeAsync(10, lease.BranchName, lease.WorktreePath, deleteBranch: true, CancellationToken.None);
        Assert.False(Directory.Exists(hookDir));
        if (Directory.Exists(lease.WorktreePath))
        {
            CommandExecutionResult hooksPathAfter = await RunGitRawAsync(lease.WorktreePath, ["config", "--worktree", "--get", "core.hooksPath"], options: null);
            Assert.False(hooksPathAfter.Succeeded);
        }

        // 7. 关闭 EnableWorkspaceGitHookGuards=false 时不挂载钩子
        config.EnableWorkspaceGitHookGuards = false;
        WorktreeLease noGuardLease = await manager.CreateTaskWorktreeAsync(11, CancellationToken.None);
        Assert.False(Directory.Exists(GitWorkspaceHookGuard.GetWorktreeHookDirectory(config, 11)));
        CommandExecutionResult noGuardHooks = await RunGitRawAsync(noGuardLease.WorktreePath, ["config", "--worktree", "--get", "core.hooksPath"], options: null);
        Assert.False(noGuardHooks.Succeeded);
    }

    // 行为: Git InPlaceBackup 原生钩子护栏通过 pre-commit 阻断误暂存受保护未跟踪文件，且在回滚与交付时完整还原原有 core.hooksPath
    [Fact]
    public async Task GitWorkspaceHookGuard_InPlaceBackup_BlocksProtectedUntrackedPreCommit_AndRestoresOriginalHooksPath()
    {
        string bareRemote = Path.Combine(_rootDir, "inplace-hook-remote.git");
        string repoDir = Path.Combine(_rootDir, "inplace-hook-main");
        string dataDir = Path.Combine(_rootDir, "inplace-hook-data");
        string wtDir = Path.Combine(_rootDir, "inplace-hook-wt");
        Directory.CreateDirectory(bareRemote);
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtDir);

        await RequireGitAsync(bareRemote, ["init", "--bare", "-b", "main"]);
        await InitGitRepoAsync(repoDir);
        await RequireGitAsync(repoDir, ["remote", "add", "origin", bareRemote]);
        File.WriteAllText(Path.Combine(repoDir, "tracked.txt"), "v0\n", Encoding.UTF8);
        await RequireGitAsync(repoDir, ["add", "-A"]);
        await RequireGitAsync(repoDir, ["commit", "-m", "init"]);
        await RequireGitAsync(repoDir, ["push", "-u", "origin", "main"]);

        // 预先在主仓配置原有 worktree 级 core.hooksPath，验证释放/回滚后完整还原
        await RequireGitAsync(repoDir, ["config", "--local", "core.repositoryformatversion", "1"]);
        await RequireGitAsync(repoDir, ["config", "--local", "extensions.worktreeConfig", "true"]);
        await RequireGitAsync(repoDir, ["config", "--worktree", "core.hooksPath", ".githooks-original"]);

        // 预先放置既有未跟踪文件
        File.WriteAllText(Path.Combine(repoDir, "protected-local.env"), "TOKEN=keep\n", Encoding.UTF8);

        BoardProjectConfig config = new()
        {
            RepositoryName = "InPlaceHookRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = "origin",
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            EnableWorkspaceGitHookGuards = true
        };

        GitWorkspaceManager manager = new(config, _runner);
        WorktreeLease lease = await manager.CreateInPlaceTaskWorktreeAsync(20, CancellationToken.None);

        string activeHooksPath = (await RequireGitAsync(repoDir, ["config", "--worktree", "--get", "core.hooksPath"])).Trim();
        Assert.Contains("git-task-20", activeHooksPath);

        // 1. 误跑 git add -A 把受保护未跟踪文件暂存 -> pre-commit 钩子立即阻断
        File.WriteAllText(Path.Combine(repoDir, "tracked.txt"), "v1\n", Encoding.UTF8);
        await RequireGitAsync(repoDir, ["add", "-A"]);
        CommandExecutionResult blockedCommit = await RunGitRawAsync(repoDir, ["commit", "-m", "accidental commit"], options: null);
        Assert.False(blockedCommit.Succeeded);
        Assert.Contains("[AgentBoard Git Guard]", blockedCommit.CombinedOutput);
        Assert.Contains("protected-local.env", blockedCommit.CombinedOutput);

        // 2. 取消暂存受保护文件后，仅提交 tracked.txt 正常放行
        await RequireGitAsync(repoDir, ["reset", "HEAD", "--", "protected-local.env"]);
        CommandExecutionResult allowedCommit = await RunGitRawAsync(repoDir, ["commit", "-m", "clean tracked commit"], options: null);
        Assert.True(allowedCommit.Succeeded, allowedCommit.CombinedOutput);

        // 3. 无内部环境变量时直推 main 被拦截
        CommandExecutionResult blockedPush = await RunGitRawAsync(repoDir, ["push", "origin", "HEAD:main"], options: null);
        Assert.False(blockedPush.Succeeded);
        Assert.Contains("[AgentBoard Git Guard]", blockedPush.CombinedOutput);

        // 4. 取消回滚 -> 完整还原原有 core.hooksPath（.githooks-original）并清理临时钩子目录
        await manager.RemoveTaskWorktreeAsync(20, lease.BranchName, lease.WorktreePath, deleteBranch: true, treatAsDelivered: false, CancellationToken.None);
        string restoredHooksPath = (await RequireGitAsync(repoDir, ["config", "--worktree", "--get", "core.hooksPath"])).Trim();
        Assert.Equal(".githooks-original", restoredHooksPath);
        Assert.False(Directory.Exists(GitWorkspaceHookGuard.GetInPlaceHookDirectory(config, 20)));
        Assert.Equal("TOKEN=keep\n", File.ReadAllText(Path.Combine(repoDir, "protected-local.env")));
    }

    // 行为: ScopePathMatcher 对仓库内与 Worktree 内绝对路径自动剥离前缀并保留目录自动补 /**，严格拒绝前缀碰撞、.. 穿越、仓库外绝对路径与根目录本身
    [Fact]
    public async Task ScopePathMatcher_AbsolutePathsInsideWorktreeOrRepo_AutoNormalize_AndRejectExternalOrTraversal()
    {
        string repoDir = Path.Combine(_rootDir, "scope-repo");
        string wtDir = Path.Combine(_rootDir, "scope-wt", "pool-0");
        string nestedWtDir = Path.Combine(repoDir, ".worktrees", "pool-nested");
        string siblingDir = Path.Combine(_rootDir, "scope-wt", "pool-0-evil");
        Directory.CreateDirectory(Path.Combine(repoDir, "Src", "Core"));
        Directory.CreateDirectory(Path.Combine(wtDir, "Src", "Core"));
        Directory.CreateDirectory(Path.Combine(wtDir, "Src", "NewWtOnlyDir"));
        Directory.CreateDirectory(Path.Combine(nestedWtDir, "Src"));
        Directory.CreateDirectory(siblingDir);

        // 1. 仓库内绝对文件路径（含 2 参旧重载兼容）
        string repoFileAbs = Path.Combine(repoDir, "Src", "Core", "App.cs");
        Assert.Equal("Src/Core/App.cs", ScopePathMatcher.NormalizeAndValidateScopePattern(repoFileAbs, repoDir));
        Assert.Equal("Src/Core/App.cs", ScopePathMatcher.NormalizeAndValidateScopePattern(repoFileAbs, repoDir, wtDir));

        // 2. Worktree 内绝对文件路径、目录（仅存在于 Worktree）、glob 与含 .. 的合法文件名
        string wtFileAbs = Path.Combine(wtDir, "Src", "Core", "Widget.cs");
        Assert.Equal("Src/Core/Widget.cs", ScopePathMatcher.NormalizeAndValidateScopePattern(wtFileAbs, repoDir, wtDir));

        string wtOnlyDirAbs = Path.Combine(wtDir, "Src", "NewWtOnlyDir");
        Assert.Equal("Src/NewWtOnlyDir/**", ScopePathMatcher.NormalizeAndValidateScopePattern(wtOnlyDirAbs, repoDir, wtDir));

        string wtGlobAbs = Path.Combine(wtDir, "Src", "Core", "*.cs");
        Assert.Equal("Src/Core/*.cs", ScopePathMatcher.NormalizeAndValidateScopePattern(wtGlobAbs, repoDir, wtDir));

        string wtDoubleDotFileName = Path.Combine(wtDir, "Src", "foo..bar.cs");
        Assert.Equal("Src/foo..bar.cs", ScopePathMatcher.NormalizeAndValidateScopePattern(wtDoubleDotFileName, repoDir, wtDir));

        // 3. Worktree 嵌套在仓库内时优先剥离更长的 Worktree 前缀
        string nestedFileAbs = Path.Combine(nestedWtDir, "Src", "Nested.cs");
        Assert.Equal("Src/Nested.cs", ScopePathMatcher.NormalizeAndValidateScopePattern(nestedFileAbs, repoDir, nestedWtDir));

        // 4. 前缀碰撞（pool-0-evil）、.. 穿越、仓库外部绝对路径与根目录本身均严格抛出 ArgumentException
        Assert.Throws<ArgumentException>(() =>
            ScopePathMatcher.NormalizeAndValidateScopePattern(Path.Combine(siblingDir, "Src", "Evil.cs"), repoDir, wtDir));
        Assert.Throws<ArgumentException>(() =>
            ScopePathMatcher.NormalizeAndValidateScopePattern(wtDir + Path.DirectorySeparatorChar + "Src" + Path.DirectorySeparatorChar + ".." + Path.DirectorySeparatorChar + "Src" + Path.DirectorySeparatorChar + "A.cs", repoDir, wtDir));
        Assert.Throws<ArgumentException>(() =>
            ScopePathMatcher.NormalizeAndValidateScopePattern(Path.Combine(Path.GetTempPath(), "outside-unrelated.txt"), repoDir, wtDir));
        Assert.Throws<ArgumentException>(() =>
            ScopePathMatcher.NormalizeAndValidateScopePattern(wtDir, repoDir, wtDir));
        Assert.Throws<ArgumentException>(() =>
            ScopePathMatcher.NormalizeAndValidateScopePattern(repoDir + Path.DirectorySeparatorChar, repoDir, wtDir));

        // 5. 端到端验证 TaskGovernanceService / TaskBoardService / DirectorySnapshotWorkspaceProvider / SvnWorkspaceProvider
        string dataDir = Path.Combine(_rootDir, "scope-data");
        Directory.CreateDirectory(dataDir);
        File.WriteAllText(Path.Combine(repoDir, "Src", "Core", "App.cs"), "class App {}\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "Src", "Core", "Extra.cs"), "class Extra {}\n", Encoding.UTF8);

        BoardProjectConfig dirConfig = new()
        {
            RepositoryName = "ScopeDirRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = Path.Combine(_rootDir, "scope-dir-wt"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            AllowAgentSelfExpandScope = true
        };
        string dbPath = dirConfig.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, dirConfig, notifier);
        TaskStorageService storage = new(taskRepo, dirConfig, notifier, att);
        TaskMessageService msg = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskGovernanceService gov = new(taskRepo, govRepo, dirConfig, storage, notifier, msg);
        TaskBoardService board = new(taskRepo, dirConfig, notifier, messageService: msg, attachmentService: att, storageService: storage, governanceService: gov);

        TaskItem created = board.CreateTask(new CreateTaskRequest
        {
            Title = "绝对路径容错验证",
            AllowedScopes = [Path.Combine(repoDir, "Src", "Core", "App.cs")],
            PublishImmediately = true
        });
        Assert.Equal(["Src/Core/App.cs"], created.AllowedScopes);

        DirectorySnapshotWorkspaceProvider dirProvider = new(dirConfig);
        TaskItem claimed = board.TryClaimNextQueuedTask(t => t.Id == created.Id)!;
        VcsWorkspaceLease dirLease = await dirProvider.IsolateAsync(claimed, CancellationToken.None);
        board.BindWorktreeLocation(claimed.Id, string.Empty, dirLease.WorkspacePath, dirLease.BaselineId);

        // RequestExpandScope 传入 Worktree 绝对路径 -> 自动归一化为 Src/Core/Extra.cs
        (TaskScopeRevision _, bool autoApproved, IReadOnlyList<string> newlyAdded) = gov.RequestExpandScope(
            claimed.Id,
            [Path.Combine(dirLease.WorkspacePath, "Src", "Core", "Extra.cs")],
            "需要读取 Extra.cs");
        Assert.True(autoApproved);
        Assert.Equal(["Src/Core/Extra.cs"], newlyAdded);

        // HydrateExpandedScopesAsync（Directory & SVN）传入绝对路径也能安全归一化并水合
        TaskItem updatedTask = board.GetTask(claimed.Id)!;
        await dirProvider.HydrateExpandedScopesAsync(
            updatedTask,
            [Path.Combine(dirLease.WorkspacePath, "Src", "Core", "Extra.cs")],
            CancellationToken.None);
        Assert.True(File.Exists(Path.Combine(dirLease.WorkspacePath, "Src", "Core", "Extra.cs")));

        BoardProjectConfig svnConfig = new()
        {
            RepositoryName = "ScopeSvnRepo",
            RepositoryRoot = repoDir,
            DataDirectory = Path.Combine(_rootDir, "scope-svn-data"),
            WorktreeRoot = Path.Combine(_rootDir, "scope-svn-wt"),
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };
        SvnWorkspaceProvider svnProvider = new(svnConfig, _runner);
        TaskItem svnTask = new()
        {
            Id = 99,
            Title = "SVN 绝对路径水合",
            AllowedScopes = ["Src/Core/App.cs"]
        };
        VcsWorkspaceLease svnLease = await svnProvider.IsolateAsync(svnTask, CancellationToken.None);
        svnTask.WorktreePath = svnLease.WorkspacePath;
        await svnProvider.HydrateExpandedScopesAsync(
            svnTask,
            [Path.Combine(svnLease.WorkspacePath, "Src", "Core", "Extra.cs")],
            CancellationToken.None);
        Assert.True(File.Exists(Path.Combine(svnLease.WorkspacePath, "Src", "Core", "Extra.cs")));
    }

    private async Task InitGitRepoAsync(string dir)
    {
        await RequireGitAsync(dir, ["init", "-b", "main"]);
        await RequireGitAsync(dir, ["config", "user.name", "Tester"]);
        await RequireGitAsync(dir, ["config", "user.email", "tester@example.com"]);
    }

    private async Task<string> RequireGitAsync(string workingDir, IReadOnlyList<string> args)
    {
        CommandExecutionResult res = await RunGitRawAsync(workingDir, args, options: null);
        Assert.True(res.Succeeded, $"git {string.Join(' ', args)} failed: {res.CombinedOutput}");
        return res.StandardOutput;
    }

    private Task<CommandExecutionResult> RunGitRawAsync(
        string workingDir,
        IReadOnlyList<string> args,
        ProcessExecutionOptions? options)
    {
        return _runner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            args,
            workingDir,
            TimeSpan.FromSeconds(30),
            options,
            CancellationToken.None);
    }
}
