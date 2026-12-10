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

public sealed class LargeRepoInPlaceBackupTests : IDisposable
{
    private readonly string _rootDir;

    public LargeRepoInPlaceBackupTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), $"agentboard-largerepo-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_rootDir);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_rootDir))
            {
                ClearAllReadOnly(_rootDir);
                Directory.Delete(_rootDir, recursive: true);
            }
        }
        catch
        {
            // 忽略测试清理时的文件句柄延迟。
        }
    }

    [Fact]
    public async Task Directory_AutoOversizedByBytes_SwitchesToInPlaceBackup_BacksUpOnlyAffectedFiles_AndDelivers()
    {
        string repoDir = Path.Combine(_rootDir, "dir-large");
        string dataDir = Path.Combine(_rootDir, "dir-large-data");
        string wtDir = Path.Combine(_rootDir, "dir-large-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        Directory.CreateDirectory(Path.Combine(repoDir, "docs"));
        Directory.CreateDirectory(Path.Combine(repoDir, "assets"));

        File.WriteAllText(Path.Combine(repoDir, "src", "app.py"), "print('v0')\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "docs", "guide.md"), "# Guide v0\n", Encoding.UTF8);
        // 写入超过阈值的大体积资产文件（不在任务范围内）
        File.WriteAllBytes(Path.Combine(repoDir, "assets", "giant.bin"), new byte[10_000]);

        BoardProjectConfig config = new()
        {
            RepositoryName = "LargeDirRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Auto,
            SnapshotMaxFiles = 100,
            SnapshotMaxTotalBytes = 2048,
            RequireTestBeforeSubmit = false,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared
        };

        var (board, govSvc, provider, coordinator) = BuildDirectoryHarness(config);

        Assert.Equal(Enum_WorkspaceIsolationMode.InPlaceBackup, provider.Capabilities.EffectiveIsolationMode);
        Assert.True(provider.Capabilities.UsesInPlaceWorkspace);
        Assert.False(provider.Capabilities.SupportsParallelExecution);
        Assert.False(provider.Capabilities.SupportsParallelTest);

        string? baselineId = await provider.GetBaselineIdAsync(false, CancellationToken.None);
        Assert.NotNull(baselineId);
        Assert.StartsWith("dir-inplace-", baselineId!, StringComparison.Ordinal);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "超大目录原地局部备份修改",
            AllowedScopes = ["src/"],
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(_ => true)!;

        VcsWorkspaceLease lease = await provider.IsolateAsync(claimed, CancellationToken.None);
        Assert.True(lease.IsInPlace);
        Assert.Equal(Path.GetFullPath(repoDir), Path.GetFullPath(lease.WorkspacePath));
        Assert.NotNull(lease.BackupPath);
        Assert.True(File.Exists(Path.Combine(lease.BackupPath!, "src", "app.py")));
        Assert.False(File.Exists(Path.Combine(lease.BackupPath!, "assets", "giant.bin")));
        Assert.False(File.Exists(Path.Combine(lease.BackupPath!, "docs", "guide.md")));
        Assert.False(Directory.Exists(wtDir));

        board.BindWorktreeLocation(claimed.Id, lease.BranchName, lease.WorkspacePath, lease.BaselineId);

        // 原地修改批准范围内的文件，并尝试越界写 docs/guide.md
        File.WriteAllText(Path.Combine(repoDir, "src", "app.py"), "print('v1')\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "docs", "guide.md"), "# Unauthorized\n", Encoding.UTF8);

        GovernanceGateException scopeEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.SubmitTaskDeliverableAsync(claimed.Id, "try out of scope", CancellationToken.None));
        Assert.Equal("SCOPE_VIOLATION", scopeEx.Code);
        Assert.Contains("docs/guide.md", scopeEx.OutOfScopeFiles);

        // 恢复 docs/guide.md 后正式扩范围，应只补备份 docs/
        File.WriteAllText(Path.Combine(repoDir, "docs", "guide.md"), "# Guide v0\n", Encoding.UTF8);
        var (_, addedPaths) = govSvc.ApproveExpandScope(
            claimed.Id,
            paths: ["docs/"],
            approvalText: "批准顺带更新 guide.md",
            approvedBy: "user",
            approvalSource: "user:ui");
        await provider.HydrateExpandedScopesAsync(board.GetTaskDetail(claimed.Id)!.Task, addedPaths, CancellationToken.None);
        Assert.True(File.Exists(Path.Combine(lease.BackupPath!, "docs", "guide.md")));

        File.WriteAllText(Path.Combine(repoDir, "docs", "guide.md"), "# Guide v1\n", Encoding.UTF8);

        VcsCandidateSnapshot snap = await provider.CaptureCandidateAsync(board.GetTaskDetail(claimed.Id)!.Task, CancellationToken.None);
        govSvc.RecordReview(
            claimed.Id,
            Enum_ReviewVerdict.Passed,
            snap.BaselineId,
            snap.Fingerprint,
            snap.Files,
            reportPath: null,
            reportContent: "in-place review ok",
            findings: null,
            reviewer: "agent-reviewer",
            reviewerRole: "agent");

        await coordinator.SubmitTaskDeliverableAsync(claimed.Id, "deliver in-place", CancellationToken.None);
        await coordinator.ProcessMergeAsync(board.GetTaskDetail(claimed.Id)!.Task, CancellationToken.None);

        TaskItem done = board.GetTaskDetail(claimed.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, done.Status);
        Assert.Null(done.WorktreePath);
        Assert.True(Directory.Exists(repoDir));
        Assert.Equal("print('v1')\n", File.ReadAllText(Path.Combine(repoDir, "src", "app.py")));
        Assert.Equal("# Guide v1\n", File.ReadAllText(Path.Combine(repoDir, "docs", "guide.md")));
        Assert.Equal(10_000, new FileInfo(Path.Combine(repoDir, "assets", "giant.bin")).Length);
        Assert.True(govSvc.GetGovernanceDetail(claimed.Id).LatestDelivery!.ByteVerified);
    }

    [Fact]
    public async Task Directory_InPlaceBackup_CancelRollsBackBackedUpEditsAndDeletesAddedFiles()
    {
        string repoDir = Path.Combine(_rootDir, "dir-rollback");
        string dataDir = Path.Combine(_rootDir, "dir-rollback-data");
        string wtDir = Path.Combine(_rootDir, "dir-rollback-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        Directory.CreateDirectory(Path.Combine(repoDir, "assets"));

        File.WriteAllText(Path.Combine(repoDir, "src", "keep.txt"), "orig-keep\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "src", "todelete.txt"), "orig-delete\n", Encoding.UTF8);
        File.WriteAllBytes(Path.Combine(repoDir, "assets", "giant.bin"), new byte[8192]);

        BoardProjectConfig config = new()
        {
            RepositoryName = "RollbackDir",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Auto,
            SnapshotMaxFiles = 100,
            SnapshotMaxTotalBytes = 2048,
            RequireTestBeforeSubmit = false
        };

        var (board, _, provider, coordinator) = BuildDirectoryHarness(config);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "取消时原地回滚测试",
            AllowedScopes = ["src/"],
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(_ => true)!;
        VcsWorkspaceLease lease = await provider.IsolateAsync(claimed, CancellationToken.None);
        board.BindWorktreeLocation(claimed.Id, lease.BranchName, lease.WorkspacePath, lease.BaselineId);

        File.WriteAllText(Path.Combine(repoDir, "src", "keep.txt"), "modified-temp\n", Encoding.UTF8);
        File.Delete(Path.Combine(repoDir, "src", "todelete.txt"));
        Directory.CreateDirectory(Path.Combine(repoDir, "src", "nested"));
        File.WriteAllText(Path.Combine(repoDir, "src", "nested", "new.txt"), "brand-new\n", Encoding.UTF8);

        await coordinator.CancelTaskAsync(claimed.Id, Enum_CancelCascadePolicy.DetachDependents, cleanupWorktree: true, "取消回滚", CancellationToken.None);

        Assert.True(Directory.Exists(repoDir));
        Assert.Equal("orig-keep\n", File.ReadAllText(Path.Combine(repoDir, "src", "keep.txt")));
        Assert.Equal("orig-delete\n", File.ReadAllText(Path.Combine(repoDir, "src", "todelete.txt")));
        Assert.False(File.Exists(Path.Combine(repoDir, "src", "nested", "new.txt")));
        Assert.False(Directory.Exists(Path.Combine(repoDir, "src", "nested")));
        Assert.Equal(8192, new FileInfo(Path.Combine(repoDir, "assets", "giant.bin")).Length);
    }

    [Fact]
    public async Task Directory_AutoUnderLimit_UsesIsolatedCopy_WithParallelCapabilities()
    {
        string repoDir = Path.Combine(_rootDir, "dir-small");
        string dataDir = Path.Combine(_rootDir, "dir-small-data");
        string wtDir = Path.Combine(_rootDir, "dir-small-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        File.WriteAllText(Path.Combine(repoDir, "src", "small.txt"), "hello\n", Encoding.UTF8);

        BoardProjectConfig config = new()
        {
            RepositoryName = "SmallDirRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Auto,
            SnapshotMaxFiles = 100,
            SnapshotMaxTotalBytes = 1024 * 1024
        };

        DirectorySnapshotWorkspaceProvider provider = new(config);
        Assert.Equal(Enum_WorkspaceIsolationMode.Isolated, provider.Capabilities.EffectiveIsolationMode);
        Assert.False(provider.Capabilities.UsesInPlaceWorkspace);
        Assert.True(provider.Capabilities.SupportsParallelExecution);
        Assert.True(provider.Capabilities.SupportsParallelTest);

        VcsWorkspaceLease lease = await provider.IsolateAsync(new TaskItem { Id = 1, Title = "Small" }, CancellationToken.None);
        Assert.False(lease.IsInPlace);
        Assert.NotEqual(Path.GetFullPath(repoDir), Path.GetFullPath(lease.WorkspacePath));
    }

    [Fact]
    public async Task Svn_AutoOversized_SwitchesToInPlaceBackup_SkipsSvnExport_ProtectsPreExistingDirty_AndRollsBackOnCancel()
    {
        string svnRepo = Path.Combine(_rootDir, "svn-large");
        string dataDir = Path.Combine(_rootDir, "svn-large-data");
        string wtDir = Path.Combine(_rootDir, "svn-large-wt");
        Directory.CreateDirectory(Path.Combine(svnRepo, ".svn"));
        Directory.CreateDirectory(Path.Combine(svnRepo, "src"));
        Directory.CreateDirectory(Path.Combine(svnRepo, "assets"));

        File.WriteAllText(Path.Combine(svnRepo, "src", "clean.txt"), "clean-v0\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(svnRepo, "src", "predirty.txt"), "user-wip-v0\n", Encoding.UTF8);
        File.WriteAllBytes(Path.Combine(svnRepo, "assets", "big.pak"), new byte[10_000]);

        FakeSvnCliRunner fakeSvn = new();
        fakeSvn.DirtyStatuses["src/predirty.txt"] = 'M';

        BoardProjectConfig cfg = new()
        {
            RepositoryRoot = svnRepo,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Auto,
            SnapshotMaxFiles = 100,
            SnapshotMaxTotalBytes = 2048,
            SvnAutoCommit = true
        };

        SvnWorkspaceProvider svnProvider = new(cfg, fakeSvn);
        Assert.Equal(Enum_WorkspaceIsolationMode.InPlaceBackup, svnProvider.Capabilities.EffectiveIsolationMode);
        Assert.True(svnProvider.Capabilities.UsesInPlaceWorkspace);
        Assert.False(svnProvider.Capabilities.SupportsParallelExecution);
        Assert.False(svnProvider.Capabilities.SupportsParallelTest);

        string? rev = await svnProvider.GetBaselineIdAsync(false, CancellationToken.None);
        Assert.NotNull(rev);
        Assert.StartsWith("r42:inplace", rev!, StringComparison.Ordinal);

        // Task 1: 取消并回滚（不得调用 svn export，且不得破坏 predirty.txt）
        TaskItem t1 = new() { Id = 1, Title = "SVN 原地回滚", AllowedScopes = ["src/"], ExecutionMode = Enum_ExecutionMode.AutoImplement };
        VcsWorkspaceLease lease1 = await svnProvider.IsolateAsync(t1, CancellationToken.None);
        Assert.True(lease1.IsInPlace);
        Assert.Equal(Path.GetFullPath(svnRepo), Path.GetFullPath(lease1.WorkspacePath));
        Assert.DoesNotContain(fakeSvn.Commands, c => c.StartsWith("export ", StringComparison.Ordinal));
        t1.WorktreePath = lease1.WorkspacePath;

        File.WriteAllText(Path.Combine(svnRepo, "src", "clean.txt"), "clean-dirty-attempt\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(svnRepo, "src", "predirty.txt"), "overwritten-wip\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(svnRepo, "src", "added.txt"), "added-by-t1\n", Encoding.UTF8);
        fakeSvn.DirtyStatuses["src/clean.txt"] = 'M';
        fakeSvn.DirtyStatuses["src/added.txt"] = '?';

        await svnProvider.ReleaseIsolationAsync(t1, deleteBranch: false, CancellationToken.None);

        Assert.True(Directory.Exists(svnRepo));
        Assert.Equal("clean-v0\n", File.ReadAllText(Path.Combine(svnRepo, "src", "clean.txt")));
        Assert.Equal("user-wip-v0\n", File.ReadAllText(Path.Combine(svnRepo, "src", "predirty.txt")));
        Assert.False(File.Exists(Path.Combine(svnRepo, "src", "added.txt")));
        Assert.DoesNotContain(fakeSvn.Commands, c => c.StartsWith("revert ", StringComparison.Ordinal) && c.Contains("src/predirty.txt"));
        Assert.Contains(fakeSvn.Commands, c => c.StartsWith("revert ", StringComparison.Ordinal) && c.Contains("src/clean.txt"));

        // Task 2: 正常原地修改并交付（未改动的 predirty.txt 不应混入候选集或 commit）
        fakeSvn.Commands.Clear();
        fakeSvn.DirtyStatuses.Clear();
        fakeSvn.DirtyStatuses["src/predirty.txt"] = 'M';

        TaskItem t2 = new() { Id = 2, Title = "SVN 原地交付", AllowedScopes = ["src/"], ExecutionMode = Enum_ExecutionMode.AutoImplement };
        VcsWorkspaceLease lease2 = await svnProvider.IsolateAsync(t2, CancellationToken.None);
        t2.WorktreePath = lease2.WorkspacePath;

        File.WriteAllText(Path.Combine(svnRepo, "src", "clean.txt"), "clean-v1\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(svnRepo, "src", "deliver.txt"), "new-file\n", Encoding.UTF8);
        fakeSvn.DirtyStatuses["src/clean.txt"] = 'M';
        fakeSvn.DirtyStatuses["src/deliver.txt"] = '?';

        VcsCandidateSnapshot cand2 = await svnProvider.CaptureCandidateAsync(t2, CancellationToken.None);
        Assert.DoesNotContain("src/predirty.txt", cand2.ChangedPaths);
        Assert.Contains("src/clean.txt", cand2.ChangedPaths);
        Assert.Contains("src/deliver.txt", cand2.ChangedPaths);

        VcsApplyResult applyRes = await svnProvider.ApplyToBaselineAsync(t2, cand2, null, CancellationToken.None);
        Assert.True(applyRes.Succeeded);
        Assert.Equal("r43", applyRes.DeliveredRef);
        Assert.Contains(fakeSvn.Commands, c => c.StartsWith("add ", StringComparison.Ordinal) && c.Contains("src/deliver.txt"));
        Assert.Contains(fakeSvn.Commands, c => c.StartsWith("commit ", StringComparison.Ordinal) && !c.Contains("src/predirty.txt"));
        Assert.Equal("user-wip-v0\n", File.ReadAllText(Path.Combine(svnRepo, "src", "predirty.txt")));
    }

    [Fact]
    public async Task Svn_InPlaceBackup_IgnoresRootDotPropertyChanges_DirectoryEntries_AndExternals_DuringIsolateAndCapture()
    {
        string svnRepo = Path.Combine(_rootDir, "svn-root-dot");
        string dataDir = Path.Combine(_rootDir, "svn-root-dot-data");
        string wtDir = Path.Combine(_rootDir, "svn-root-dot-wt");
        Directory.CreateDirectory(Path.Combine(svnRepo, ".svn"));
        Directory.CreateDirectory(Path.Combine(svnRepo, "src"));
        Directory.CreateDirectory(Path.Combine(svnRepo, "externals", "lib"));
        Directory.CreateDirectory(Path.Combine(svnRepo, "assets"));

        File.WriteAllText(Path.Combine(svnRepo, "src", "clean.txt"), "clean-v0\n", Encoding.UTF8);
        File.WriteAllBytes(Path.Combine(svnRepo, "assets", "big.pak"), new byte[10_000]);

        FakeSvnCliRunner fakeSvn = new();
        // 模拟真实 SVN 工作副本常见的根目录属性变更（` M      .`）、目录属性变更、svn:externals 与状态摘要行
        fakeSvn.ExtraRawStatusLines.AddRange([
            " M      .",
            " M      src",
            "X       externals/lib",
            "Performing status on external item at 'externals/lib':",
            "Status against revision: 42"
        ]);

        BoardProjectConfig cfg = new()
        {
            RepositoryRoot = svnRepo,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Auto,
            SnapshotMaxFiles = 100,
            SnapshotMaxTotalBytes = 2048,
            SvnAutoCommit = false
        };

        SvnWorkspaceProvider svnProvider = new(cfg, fakeSvn);
        TaskItem task = new() { Id = 11, Title = "SVN 根目录点号状态容错", AllowedScopes = ["src/"], ExecutionMode = Enum_ExecutionMode.AutoImplement };

        // 派发隔离不应因 ` M      .` 抛出 `范围路径不允许包含 '.' 或 '..' 目录穿越段：.`
        VcsWorkspaceLease lease = await svnProvider.IsolateAsync(task, CancellationToken.None);
        Assert.True(lease.IsInPlace);
        task.WorktreePath = lease.WorkspacePath;

        // 仅修改合法文件，`.`、目录项 `src` 与外部项 `externals/lib` 均不得混入候选改动集
        File.WriteAllText(Path.Combine(svnRepo, "src", "clean.txt"), "clean-v1\n", Encoding.UTF8);
        fakeSvn.DirtyStatuses["src/clean.txt"] = 'M';

        VcsCandidateSnapshot candidate = await svnProvider.CaptureCandidateAsync(task, CancellationToken.None);
        Assert.Single(candidate.ChangedPaths);
        Assert.Contains("src/clean.txt", candidate.ChangedPaths);
        Assert.DoesNotContain(".", candidate.ChangedPaths);
        Assert.DoesNotContain("src", candidate.ChangedPaths);
        Assert.DoesNotContain("externals/lib", candidate.ChangedPaths);

        VcsApplyResult applyRes = await svnProvider.ApplyToBaselineAsync(task, candidate, null, CancellationToken.None);
        Assert.True(applyRes.Succeeded);
    }

    [Fact]
    public async Task Git_AutoOversized_SwitchesToInPlaceBackup_NoWorktreeOrMergeSlot_PreservesPreDirtyAndUntracked_MergesAndRollsBack()
    {
        string repoDir = Path.Combine(_rootDir, "git-large");
        string dataDir = Path.Combine(_rootDir, "git-large-data");
        string wtDir = Path.Combine(_rootDir, "git-large-wt");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtDir);

        ProcessRunner runner = new();
        await InitGitRepoAsync(runner, repoDir);

        File.WriteAllText(Path.Combine(repoDir, "tracked.txt"), "v0\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "wip.txt"), "wip-base\n", Encoding.UTF8);
        File.WriteAllBytes(Path.Combine(repoDir, "asset.bin"), new byte[10_000]);
        await RunGitAsync(runner, repoDir, ["add", "-A"]);
        await RunGitAsync(runner, repoDir, ["commit", "-m", "initial commit"]);

        BoardProjectConfig config = new()
        {
            RepositoryName = "LargeGitRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = string.Empty,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Auto,
            GitWorktreeMaxFiles = 100,
            GitWorktreeMaxTotalBytes = 2048,
            AutoPush = false,
            RequireTestBeforeSubmit = false,
            ReviewPolicy = Enum_ReviewPolicy.None,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared
        };

        GitWorkspaceManager gitManager = new(config, runner);
        GitVcsWorkspaceProvider gitProvider = new(gitManager, config, runner);

        Assert.Equal(Enum_WorkspaceIsolationMode.InPlaceBackup, gitProvider.Capabilities.EffectiveIsolationMode);
        Assert.True(gitProvider.Capabilities.UsesInPlaceWorkspace);
        Assert.False(gitProvider.Capabilities.SupportsParallelExecution);
        Assert.False(gitProvider.Capabilities.SupportsParallelTest);

        // 在启动前制造主仓库既有脏追踪文件（wip.txt）和既有未跟踪文件（user_notes.txt）
        File.WriteAllText(Path.Combine(repoDir, "wip.txt"), "wip-dirty-local\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "user_notes.txt"), "do-not-delete\n", Encoding.UTF8);

        // 1. AutoMerge = true：原地分支执行 + 不生成 pool-* / _merge + 快进 main + 恢复 wip.txt 与保留 user_notes.txt
        TaskItem t1 = new()
        {
            Id = 1,
            Title = "Git 原地合并",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AutoMerge = true,
            AllowedScopes = ["tracked.txt"]
        };
        VcsWorkspaceLease lease1 = await gitProvider.IsolateAsync(t1, CancellationToken.None);
        Assert.True(lease1.IsInPlace);
        Assert.Equal("task/t-1", lease1.BranchName);
        Assert.Equal(Path.GetFullPath(repoDir), Path.GetFullPath(lease1.WorkspacePath));
        Assert.Empty(Directory.GetDirectories(wtDir));

        t1.BranchName = lease1.BranchName;
        t1.WorktreePath = lease1.WorkspacePath;
        t1.BaselineCommitHash = lease1.BaselineId;

        File.WriteAllText(Path.Combine(repoDir, "tracked.txt"), "v1\n", Encoding.UTF8);
        await RunGitAsync(runner, repoDir, ["add", "tracked.txt"]);
        await RunGitAsync(runner, repoDir, ["commit", "-m", "feat: update tracked"]);

        // 存在未变更的既有未跟踪文件时，VerifyCleanAsync / CaptureCandidateAsync 均视为干净
        Assert.True(await gitProvider.VerifyCleanAsync(t1, CancellationToken.None));
        VcsCandidateSnapshot snap1 = await gitProvider.CaptureCandidateAsync(t1, CancellationToken.None);
        Assert.True(snap1.IsClean);
        Assert.Contains("tracked.txt", snap1.ChangedPaths);
        Assert.DoesNotContain("user_notes.txt", snap1.ChangedPaths);

        VcsApplyResult mergeRes1 = await gitProvider.ApplyToBaselineAsync(t1, snap1, null, CancellationToken.None);
        Assert.True(mergeRes1.Succeeded);
        t1.Status = Enum_TaskStatus.Done;
        await gitProvider.ReleaseIsolationAsync(t1, deleteBranch: true, CancellationToken.None);

        Assert.True(Directory.Exists(repoDir));
        Assert.Empty(Directory.GetDirectories(wtDir));
        Assert.Equal("v1\n", File.ReadAllText(Path.Combine(repoDir, "tracked.txt")));
        Assert.Equal("wip-dirty-local\n", File.ReadAllText(Path.Combine(repoDir, "wip.txt")));
        Assert.Equal("do-not-delete\n", File.ReadAllText(Path.Combine(repoDir, "user_notes.txt")));
        CommandExecutionResult branchAfterMerge = await RunGitAsync(runner, repoDir, ["rev-parse", "--abbrev-ref", "HEAD"]);
        Assert.Equal("main", branchAfterMerge.StandardOutput.Trim());

        // 2. 取消回滚测试：切出 task/t-2 后修改文件并新增未跟踪文件，取消后应回退回 main、删掉任务新建文件、并还原 wip.txt 与 user_notes.txt
        TaskItem t2 = new() { Id = 2, Title = "Git 原地取消回滚", ExecutionMode = Enum_ExecutionMode.AutoImplement };
        VcsWorkspaceLease lease2 = await gitProvider.IsolateAsync(t2, CancellationToken.None);
        t2.BranchName = lease2.BranchName;
        t2.WorktreePath = lease2.WorkspacePath;
        t2.Status = Enum_TaskStatus.Cancelled;

        File.WriteAllText(Path.Combine(repoDir, "tracked.txt"), "aborted-edit\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "task2_temp.txt"), "temp\n", Encoding.UTF8);

        await gitProvider.ReleaseIsolationAsync(t2, deleteBranch: true, CancellationToken.None);

        Assert.Equal("v1\n", File.ReadAllText(Path.Combine(repoDir, "tracked.txt")));
        Assert.False(File.Exists(Path.Combine(repoDir, "task2_temp.txt")));
        Assert.Equal("wip-dirty-local\n", File.ReadAllText(Path.Combine(repoDir, "wip.txt")));
        Assert.Equal("do-not-delete\n", File.ReadAllText(Path.Combine(repoDir, "user_notes.txt")));
        CommandExecutionResult branchAfterCancel = await RunGitAsync(runner, repoDir, ["rev-parse", "--abbrev-ref", "HEAD"]);
        Assert.Equal("main", branchAfterCancel.StandardOutput.Trim());

        // 3. AutoMerge = false：保留任务分支但主工作区切回 main 并释放占用
        TaskItem t3 = new() { Id = 3, Title = "Git 保留分支交付", ExecutionMode = Enum_ExecutionMode.AutoImplement, AutoMerge = false };
        VcsWorkspaceLease lease3 = await gitProvider.IsolateAsync(t3, CancellationToken.None);
        t3.BranchName = lease3.BranchName;
        t3.WorktreePath = lease3.WorkspacePath;

        File.WriteAllText(Path.Combine(repoDir, "tracked.txt"), "branch-only-v2\n", Encoding.UTF8);
        await RunGitAsync(runner, repoDir, ["add", "tracked.txt"]);
        await RunGitAsync(runner, repoDir, ["commit", "-m", "feat: branch only"]);

        t3.Status = Enum_TaskStatus.Done;
        await gitProvider.ReleaseIsolationAsync(t3, deleteBranch: false, CancellationToken.None);

        CommandExecutionResult headAfterBranchDelivery = await RunGitAsync(runner, repoDir, ["rev-parse", "--abbrev-ref", "HEAD"]);
        Assert.Equal("main", headAfterBranchDelivery.StandardOutput.Trim());
        CommandExecutionResult verifyT3Branch = await RunGitAsync(runner, repoDir, ["rev-parse", "--verify", "refs/heads/task/t-3"]);
        Assert.True(verifyT3Branch.Succeeded);
    }

    [Fact]
    public async Task InPlaceBackup_EnforcesSerialTaskExecution_AndSerialTestQueue()
    {
        string repoDir = Path.Combine(_rootDir, "serial-repo");
        string dataDir = Path.Combine(_rootDir, "serial-data");
        string wtDir = Path.Combine(_rootDir, "serial-wt");
        Directory.CreateDirectory(repoDir);
        File.WriteAllBytes(Path.Combine(repoDir, "big.bin"), new byte[8192]);

        BoardProjectConfig config = new()
        {
            RepositoryName = "SerialRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            MaxConcurrency = 4,
            MaxConcurrentTestRuns = 4,
            VerifyCommands = ["echo step1"]
        };

        var (board, _, provider, coordinator) = BuildDirectoryHarness(config);
        board.Runtime.SetWorkspaceIsolationState(
            provider.Capabilities.EffectiveIsolationMode,
            provider.Capabilities.UsesInPlaceWorkspace,
            provider.Capabilities.IsolationModeReason);

        TaskItem t1 = board.CreateTask(new CreateTaskRequest { Title = "写任务1", ExecutionMode = Enum_ExecutionMode.AutoImplement, PublishImmediately = true });
        TaskItem t2 = board.CreateTask(new CreateTaskRequest { Title = "写任务2", ExecutionMode = Enum_ExecutionMode.AutoImplement, PublishImmediately = true });
        TaskItem tPlan = board.CreateTask(new CreateTaskRequest { Title = "只读方案任务", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });

        TaskItem? claimed1 = board.TryClaimNextQueuedTask(coordinator.CanDispatchTask);
        Assert.NotNull(claimed1);
        Assert.Equal(t1.Id, claimed1!.Id);

        // 写任务1占用期间，写任务2不可认领，但只读 PlanOnly 任务可以认领
        TaskItem? claimedDuringActive = board.TryClaimNextQueuedTask(coordinator.CanDispatchTask);
        Assert.NotNull(claimedDuringActive);
        Assert.Equal(tPlan.Id, claimedDuringActive!.Id);

        TaskItem? blockedWrite = board.TryClaimNextQueuedTask(coordinator.CanDispatchTask);
        Assert.Null(blockedWrite);

        Assert.Throws<InvalidOperationException>(() => board.ClaimSpecificQueuedTask(t2.Id, coordinator.CanDispatchTask));

        // 写任务1终结后，写任务2可正常认领
        board.CancelTask(t1.Id, Enum_CancelCascadePolicy.DetachDependents, "done");
        TaskItem? claimed2 = board.TryClaimNextQueuedTask(coordinator.CanDispatchTask);
        Assert.NotNull(claimed2);
        Assert.Equal(t2.Id, claimed2!.Id);

        // 验证测试队列强制串行（即使 MaxConcurrentTestRuns=4，原地备份模式也钳制为 1）
        ConcurrencyTrackingTestRunner testRunner = new();
        TestExecutionQueueService testQueue = new(
            board,
            testRunner,
            new BoardChangeNotifier(),
            NullLogger<TestExecutionQueueService>.Instance,
            vcsProvider: provider);

        Assert.Equal(1, testQueue.GetSnapshot().MaxConcurrentTestRuns);
        board.BindWorktreeLocation(t2.Id, null, repoDir, "base");

        TaskItem t3 = board.CreateTask(new CreateTaskRequest { Title = "测试任务3", ExecutionMode = Enum_ExecutionMode.AutoImplement, PublishImmediately = true });
        board.CancelTask(t2.Id, Enum_CancelCascadePolicy.DetachDependents, "switch");
        TaskItem claimed3 = board.TryClaimNextQueuedTask(coordinator.CanDispatchTask)!;
        board.BindWorktreeLocation(claimed3.Id, null, repoDir, "base");

        TestRunRecord runA = testQueue.EnqueueTaskTestRun(claimed3.Id, verifyPreset: "default");
        TestRunRecord runB = testQueue.EnqueueTaskTestRun(t2.Id, verifyPreset: "default");
        await Task.WhenAll(
            testQueue.WaitForCompletionAsync(runA.RunId, CancellationToken.None),
            testQueue.WaitForCompletionAsync(runB.RunId, CancellationToken.None));

        Assert.Equal(1, testRunner.MaxObservedConcurrency);
    }

    [Fact]
    public void InPlaceBackup_PromptAndConfigRoundTrip()
    {
        string repoDir = Path.Combine(_rootDir, "cfg-repo");
        Directory.CreateDirectory(repoDir);
        File.WriteAllText(Path.Combine(repoDir, ".agentboard.json"), """
        {
          "workspaceIsolationMode": "InPlaceBackup",
          "gitWorktreeMaxFiles": 25000,
          "gitWorktreeMaxTotalBytes": 1073741824,
          "inPlaceStatIndexMaxFiles": 200000
        }
        """);

        BoardProjectConfig loaded = BoardConfigLoader.Load(repoDir);
        Assert.True(loaded.HasExplicitWorkspaceIsolationMode);
        Assert.Equal(Enum_WorkspaceIsolationMode.InPlaceBackup, loaded.WorkspaceIsolationMode);
        Assert.Equal(25_000, loaded.GitWorktreeMaxFiles);
        Assert.Equal(1073741824L, loaded.GitWorktreeMaxTotalBytes);
        Assert.Equal(200_000, loaded.InPlaceStatIndexMaxFiles);

        string userHome = Path.Combine(_rootDir, "user-home");
        UserBoardConfigStore store = new(userHome);
        RegisteredRepositoryEntry entry = store.UpsertRepository(
            repoDir,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.InPlaceBackup);
        Assert.Equal(Enum_WorkspaceIsolationMode.InPlaceBackup, entry.WorkspaceIsolationMode);
        RegisteredRepositoryEntry reloaded = store.Load().Repositories.Single();
        Assert.Equal(Enum_WorkspaceIsolationMode.InPlaceBackup, reloaded.WorkspaceIsolationMode);

        TaskItem task = new()
        {
            Id = 7,
            Title = "大仓修改",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            WorktreePath = repoDir,
            BranchName = "task/t-7"
        };
        TaskDetailSnapshot detail = new() { Task = task, Prerequisites = [], Dependents = [], Events = [] };

        VcsCapabilities gitInPlaceCaps = VcsCapabilities.GitDefault.WithIsolationMode(
            Enum_WorkspaceIsolationMode.InPlaceBackup,
            "仓库体积超过 2 GB");
        string gitPrompt = TaskPromptBuilder.BuildInitialPrompt(detail, loaded, repoDir, "task/t-7", vcsCapabilities: gitInPlaceCaps);
        Assert.Contains("原地局部备份模式", gitPrompt);
        Assert.DoesNotContain("严禁改动主目录", gitPrompt);

        string retryPrompt = TaskPromptBuilder.BuildMergeRetryPrompt(task, "verify failed", "err", vcsCapabilities: gitInPlaceCaps, config: loaded);
        Assert.Contains("原地局部备份模式", retryPrompt);
        Assert.DoesNotContain("切勿修改主仓库目录", retryPrompt);

        VcsCapabilities dirInPlaceCaps = VcsCapabilities.DirectoryDefault.WithIsolationMode(
            Enum_WorkspaceIsolationMode.InPlaceBackup,
            "文件数超出限制");
        string dirPrompt = TaskPromptBuilder.BuildInitialPrompt(detail, loaded, repoDir, null, vcsCapabilities: dirInPlaceCaps);
        Assert.Contains("原地受影响文件备份模式", dirPrompt);
        Assert.DoesNotContain("严禁改动主目录", dirPrompt);
    }

    private static (
        TaskBoardService Board,
        TaskGovernanceService Governance,
        DirectorySnapshotWorkspaceProvider Provider,
        TaskExecutionCoordinator Coordinator)
        BuildDirectoryHarness(BoardProjectConfig config)
    {
        SqliteTaskRepository taskRepo = new(config.ResolveDatabasePath());
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attSvc = new(new SqliteTaskAttachmentRepository(config.ResolveDatabasePath()), taskRepo, config, notifier);
        TaskStorageService storageSvc = new(taskRepo, config, notifier, attSvc);
        TaskGovernanceService govSvc = new(taskRepo, govRepo, config, storageSvc, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, attachmentService: attSvc, storageService: storageSvc, governanceService: govSvc);
        DirectorySnapshotWorkspaceProvider provider = new(config);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            new HarnessAdapterRegistry([new StubAvailableAdapter()]),
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: provider,
            governanceService: govSvc);
        return (board, govSvc, provider, coordinator);
    }

    private static async Task InitGitRepoAsync(ProcessRunner runner, string repoDir)
    {
        CommandExecutionResult initRes = await RunGitAsync(runner, repoDir, ["init", "-b", "main"]);
        if (!initRes.Succeeded)
        {
            await RunGitAsync(runner, repoDir, ["init"]);
            await RunGitAsync(runner, repoDir, ["symbolic-ref", "HEAD", "refs/heads/main"]);
        }

        await RunGitAsync(runner, repoDir, ["config", "user.name", "AgentBoard Test"]);
        await RunGitAsync(runner, repoDir, ["config", "user.email", "test@agentboard.local"]);
        await RunGitAsync(runner, repoDir, ["config", "core.autocrlf", "false"]);
    }

    private static Task<CommandExecutionResult> RunGitAsync(ProcessRunner runner, string workingDir, IReadOnlyList<string> args) =>
        runner.RunAsync("git", args, workingDir, TimeSpan.FromSeconds(30), CancellationToken.None);

    private static void ClearAllReadOnly(string dir)
    {
        foreach (string file in Directory.EnumerateFiles(dir, "*", SearchOption.AllDirectories))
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
    }

    private sealed class FakeSvnCliRunner : IProcessRunner
    {
        private int _rev = 42;
        public List<string> Commands { get; } = [];
        public Dictionary<string, char> DirtyStatuses { get; } = new(StringComparer.OrdinalIgnoreCase);
        public List<string> ExtraRawStatusLines { get; } = [];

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

            if (arguments.Count >= 1 && arguments[0] == "status")
            {
                StringBuilder sb = new();
                foreach (string rawLine in ExtraRawStatusLines)
                {
                    sb.AppendLine(rawLine);
                }
                foreach ((string path, char status) in DirtyStatuses)
                {
                    sb.Append(status).Append("       ").AppendLine(path);
                }
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = sb.ToString() });
            }

            if (arguments.Count >= 1 && arguments[0] == "revert")
            {
                foreach (string arg in arguments.Skip(1))
                {
                    if (arg.StartsWith('-')) continue;
                    DirtyStatuses.Remove(arg);
                }
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "Reverted" });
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

    private sealed class ConcurrencyTrackingTestRunner : IProcessRunner
    {
        private int _active;
        public int MaxObservedConcurrency { get; private set; }

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });

        public async Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            int cur = Interlocked.Increment(ref _active);
            if (cur > MaxObservedConcurrency)
            {
                MaxObservedConcurrency = cur;
            }

            try
            {
                await Task.Delay(60, cancellationToken).ConfigureAwait(false);
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" };
            }
            finally
            {
                Interlocked.Decrement(ref _active);
            }
        }
    }

    private sealed class StubAvailableAdapter : IHarnessAdapter
    {
        public string Name => "antigravity";
        public bool IsAvailable => true;
        public string StatusSummary => "ok";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = $"sess-{request.Task.Id}", SessionTitle = request.SessionTitle });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
