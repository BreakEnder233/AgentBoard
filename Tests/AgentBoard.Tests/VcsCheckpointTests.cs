using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Tests.TestHelpers;
using Xunit;

namespace AgentBoard.Tests;

public sealed class VcsCheckpointTests : IDisposable
{
    private readonly string _rootDir;
    private readonly ProcessRunner _processRunner = new();

    public VcsCheckpointTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), $"agentboard-cp-{Guid.NewGuid():N}");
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
    public async Task Git_Worktree_SaveListDiffRollback_AndReleaseCleanup_ZeroWorktreeOrRefPollution()
    {
        string repoDir = Path.Combine(_rootDir, "git-wt-repo");
        string dataDir = Path.Combine(_rootDir, "git-wt-data");
        string wtDir = Path.Combine(_rootDir, "git-wt-pool");
        await TestGitHelper.InitRepoAsync(_processRunner, repoDir);

        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        File.WriteAllText(Path.Combine(repoDir, "src", "base.txt"), "line1\nline2\nline3\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(repoDir, "src", "other.txt"), "other-v0\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(repoDir, "src", "todelete.txt"), "remove-me\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_processRunner, repoDir, "initial");

        BoardProjectConfig config = new()
        {
            RepositoryName = "GitWtCp",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };

        GitWorkspaceManager gitMgr = new(config, _processRunner);
        GitVcsWorkspaceProvider provider = new(gitMgr, config, _processRunner);

        TaskItem task = new() { Id = 101, Title = "Git Worktree Checkpoint Test" };
        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        task.BranchName = lease.BranchName;
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        // 1) 在工作区做一次提交 + 一次未提交修改 + 一个新建未跟踪文件 + 删除一个基线文件
        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "base.txt"), "line1\nline2-c1\nline3\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_processRunner, task.WorktreePath, "round 1 commit");
        string c1Head = (await TestGitHelper.RunGitOrThrowAsync(_processRunner, task.WorktreePath, ["rev-parse", "HEAD"])).StandardOutput.Trim();

        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "base.txt"), "line1\nline2-c1-uncommitted\nline3\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "untracked1.txt"), "hello-cp1\n", TestGitHelper.Utf8NoBom);
        File.Delete(Path.Combine(task.WorktreePath, "src", "todelete.txt"));

        VcsCheckpointInfo cp1 = await provider.SaveCheckpointAsync(task, "round-1", CancellationToken.None);
        Assert.Equal("round-1", cp1.Label);
        Assert.Equal(Enum_VcsKind.Git, cp1.VcsKind);
        Assert.Equal(Enum_WorkspaceIsolationMode.Isolated, cp1.IsolationMode);
        Assert.Equal(c1Head, cp1.GitHeadCommit);
        Assert.Equal(3, cp1.ChangedFileCount);
        Assert.Contains("src/base.txt", cp1.ChangedPaths);
        Assert.Contains("src/untracked1.txt", cp1.ChangedPaths);
        Assert.Contains("src/todelete.txt", cp1.ChangedPaths);

        // 验证仓外存储路径且零工作树污染、零 .git/refs 泄漏
        string cpRoot = Path.Combine(dataDir, "vcs-snapshots", "git-task-101", "checkpoints");
        Assert.True(File.Exists(Path.Combine(cpRoot, "index.json")));
        Assert.True(Directory.Exists(Path.Combine(cpRoot, "blobs")));
        Assert.True(Directory.Exists(Path.Combine(cpRoot, "manifests")));
        Assert.Empty(Directory.GetFiles(task.WorktreePath, "*.orig", SearchOption.AllDirectories));
        Assert.Empty(Directory.GetFiles(task.WorktreePath, "*.meta", SearchOption.AllDirectories));
        string refsOutput = (await TestGitHelper.RunGitOrThrowAsync(_processRunner, repoDir, ["for-each-ref", "--format=%(refname)"])).StandardOutput;
        Assert.DoesNotContain("checkpoint", refsOutput, StringComparison.OrdinalIgnoreCase);

        IReadOnlyList<VcsCheckpointInfo> listed = await provider.ListCheckpointsAsync(task, CancellationToken.None);
        Assert.Single(listed);
        Assert.Equal(cp1.CheckpointId, listed[0].CheckpointId);

        // 2) 检查点后继续修改、再做一次提交 C2、修改另一个基线文件、新建另一个未跟踪文件
        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "base.txt"), "line1\nline2-c2\nline3\nline4-c2\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "other.txt"), "other-dirty-after-cp1\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_processRunner, task.WorktreePath, "round 2 commit");
        string c2Head = (await TestGitHelper.RunGitOrThrowAsync(_processRunner, task.WorktreePath, ["rev-parse", "HEAD"])).StandardOutput.Trim();
        Assert.NotEqual(c1Head, c2Head);

        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "after-cp1.txt"), "new-in-round-2\n", TestGitHelper.Utf8NoBom);

        // 3) 验证 cumulative Diff（基线 -> 当前）和 round Diff（cp1 -> 当前）
        VcsCheckpointDiffResult cumDiff = await provider.DiffCheckpointAsync(task, null, 65536, CancellationToken.None);
        Assert.Equal("cumulative", cumDiff.Mode);
        Assert.Null(cumDiff.FromCheckpointId);
        Assert.Contains(cumDiff.Files, f => f.RelativePath == "src/base.txt" && f.AddedLines == 2 && f.RemovedLines == 1 && f.ChangedLineRanges.Count > 0);
        Assert.Contains(cumDiff.Files, f => f.RelativePath == "src/other.txt" && f.AddedLines == 1 && f.RemovedLines == 1);
        Assert.Contains(cumDiff.Files, f => f.RelativePath == "src/untracked1.txt" && f.ChangeKind == VcsFileChangeKind.Added);
        Assert.Contains(cumDiff.Files, f => f.RelativePath == "src/after-cp1.txt" && f.ChangeKind == VcsFileChangeKind.Added);
        Assert.Contains(cumDiff.Files, f => f.RelativePath == "src/todelete.txt" && f.ChangeKind == VcsFileChangeKind.Deleted);

        VcsCheckpointDiffResult roundDiff = await provider.DiffCheckpointAsync(task, cp1.CheckpointId, 65536, CancellationToken.None);
        Assert.Equal("round", roundDiff.Mode);
        Assert.Equal(cp1.CheckpointId, roundDiff.FromCheckpointId);
        Assert.Equal(c1Head, roundDiff.FromGitHeadCommit);
        Assert.Equal(c2Head, roundDiff.CurrentGitHeadCommit);
        Assert.DoesNotContain(roundDiff.Files, f => f.RelativePath == "src/untracked1.txt");
        Assert.DoesNotContain(roundDiff.Files, f => f.RelativePath == "src/todelete.txt");
        Assert.Contains(roundDiff.Files, f => f.RelativePath == "src/base.txt");
        Assert.Contains(roundDiff.Files, f => f.RelativePath == "src/other.txt");
        Assert.Contains(roundDiff.Files, f => f.RelativePath == "src/after-cp1.txt");

        // 4) 回滚到 cp1：先校验未受控改动默认被诚实回滚拦截（409 WORKSPACE_DIVERGED，零写入），再传 Force=true 正常回滚
        VcsCheckpointRollbackResult blocked = await provider.RollbackToCheckpointAsync(task, cp1.CheckpointId, CancellationToken.None);
        Assert.False(blocked.Succeeded);
        Assert.True(blocked.DivergenceBlocked);
        Assert.Equal("WORKSPACE_DIVERGED", blocked.ErrorCode);
        Assert.Contains("src/base.txt", blocked.DivergedFiles);
        Assert.Contains("src/other.txt", blocked.DivergedFiles);
        Assert.Contains("src/after-cp1.txt", blocked.DivergedFiles);
        Assert.Equal("new-in-round-2\n", File.ReadAllText(Path.Combine(task.WorktreePath, "src", "after-cp1.txt")));

        VcsCheckpointRollbackResult rollback = await provider.RollbackToCheckpointAsync(
            task,
            cp1.CheckpointId,
            new VcsCheckpointRollbackOptions { Force = true },
            CancellationToken.None);
        Assert.True(rollback.Succeeded, rollback.ErrorMessage);
        Assert.Equal(c1Head, rollback.RestoredGitHeadCommit);

        string headAfter = (await TestGitHelper.RunGitOrThrowAsync(_processRunner, task.WorktreePath, ["rev-parse", "HEAD"])).StandardOutput.Trim();
        Assert.Equal(c1Head, headAfter);
        Assert.Equal("line1\nline2-c1-uncommitted\nline3\n", File.ReadAllText(Path.Combine(task.WorktreePath, "src", "base.txt")));
        Assert.Equal("other-v0\n", File.ReadAllText(Path.Combine(task.WorktreePath, "src", "other.txt")));
        Assert.Equal("hello-cp1\n", File.ReadAllText(Path.Combine(task.WorktreePath, "src", "untracked1.txt")));
        Assert.False(File.Exists(Path.Combine(task.WorktreePath, "src", "todelete.txt")));
        Assert.False(File.Exists(Path.Combine(task.WorktreePath, "src", "after-cp1.txt")));

        VcsCheckpointDiffResult postRollbackDiff = await provider.DiffCheckpointAsync(task, cp1.CheckpointId, 65536, CancellationToken.None);
        Assert.Empty(postRollbackDiff.Files);

        // 5) ReleaseIsolation 清理 checkpoints 目录
        await provider.ReleaseIsolationAsync(task, deleteBranch: true, CancellationToken.None);
        Assert.False(Directory.Exists(cpRoot));
    }

    [Fact]
    public async Task Git_InPlaceBackup_ExcludesAndProtectsPreExistingUntracked_AndCleansUpOnRelease()
    {
        string repoDir = Path.Combine(_rootDir, "git-inplace-repo");
        string dataDir = Path.Combine(_rootDir, "git-inplace-data");
        await TestGitHelper.InitRepoAsync(_processRunner, repoDir);

        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        File.WriteAllText(Path.Combine(repoDir, "src", "app.txt"), "app-v0\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(repoDir, "src", "tracked-dirty.txt"), "tracked-v0\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_processRunner, repoDir, "initial");

        // 隔离前存在：既有未跟踪文件 + 既有已跟踪脏改动
        string preUntrackedPath = Path.Combine(repoDir, "local-notes.txt");
        File.WriteAllText(preUntrackedPath, "user-private-notes\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(repoDir, "src", "tracked-dirty.txt"), "user-wip-before-task\n", TestGitHelper.Utf8NoBom);

        BoardProjectConfig config = new()
        {
            RepositoryName = "GitInPlaceCp",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            BaseBranch = "main",
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };

        GitWorkspaceManager gitMgr = new(config, _processRunner);
        GitVcsWorkspaceProvider provider = new(gitMgr, config, _processRunner);

        TaskItem task = new() { Id = 102, Title = "Git InPlace Checkpoint Test" };
        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        Assert.True(lease.IsInPlace);
        task.BranchName = lease.BranchName;
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        // 修改应用代码并保存 cp1
        File.WriteAllText(Path.Combine(repoDir, "src", "app.txt"), "app-v1\n", TestGitHelper.Utf8NoBom);
        VcsCheckpointInfo cp1 = await provider.SaveCheckpointAsync(task, "inplace-r1", CancellationToken.None);
        Assert.Equal(Enum_WorkspaceIsolationMode.InPlaceBackup, cp1.IsolationMode);
        Assert.Contains("src/app.txt", cp1.ChangedPaths);
        Assert.DoesNotContain("local-notes.txt", cp1.ChangedPaths);
        Assert.DoesNotContain("src/tracked-dirty.txt", cp1.ChangedPaths);

        // cp1 后再提交并新建文件
        File.WriteAllText(Path.Combine(repoDir, "src", "app.txt"), "app-v2\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(repoDir, "src", "task-new.txt"), "temp-file\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.RunGitOrThrowAsync(_processRunner, repoDir, ["add", "src/app.txt"]);
        await TestGitHelper.RunGitOrThrowAsync(_processRunner, repoDir, ["commit", "-m", "round2"]);

        VcsCheckpointRollbackResult blocked = await provider.RollbackToCheckpointAsync(task, cp1.CheckpointId, CancellationToken.None);
        Assert.False(blocked.Succeeded);
        Assert.True(blocked.DivergenceBlocked);
        Assert.Equal("WORKSPACE_DIVERGED", blocked.ErrorCode);
        Assert.Contains("src/app.txt", blocked.DivergedFiles);
        Assert.Contains("src/task-new.txt", blocked.DivergedFiles);
        Assert.Equal("app-v2\n", File.ReadAllText(Path.Combine(repoDir, "src", "app.txt")));

        VcsCheckpointRollbackResult rollback = await provider.RollbackToCheckpointAsync(
            task,
            cp1.CheckpointId,
            new VcsCheckpointRollbackOptions { Force = true },
            CancellationToken.None);
        Assert.True(rollback.Succeeded, rollback.ErrorMessage);
        Assert.Equal("app-v1\n", File.ReadAllText(Path.Combine(repoDir, "src", "app.txt")));
        Assert.False(File.Exists(Path.Combine(repoDir, "src", "task-new.txt")));
        // 严格保护 PreExistingUntracked
        Assert.True(File.Exists(preUntrackedPath));
        Assert.Equal("user-private-notes\n", File.ReadAllText(preUntrackedPath));

        string cpRoot = Path.Combine(dataDir, "vcs-snapshots", "git-task-102", "checkpoints");
        Assert.True(Directory.Exists(cpRoot));

        // 取消释放：清理 checkpoints 并恢复原有 tracked-dirty 与保留 local-notes
        await provider.ReleaseIsolationAsync(task, deleteBranch: true, CancellationToken.None);
        Assert.False(Directory.Exists(cpRoot));
        Assert.Equal("user-private-notes\n", File.ReadAllText(preUntrackedPath));
        Assert.Equal("user-wip-before-task\n", File.ReadAllText(Path.Combine(repoDir, "src", "tracked-dirty.txt")));
    }

    [Fact]
    public async Task Directory_Isolated_SaveListDiffRollback_AndReleaseCleanup()
    {
        string repoDir = Path.Combine(_rootDir, "dir-iso-repo");
        string dataDir = Path.Combine(_rootDir, "dir-iso-data");
        string wtDir = Path.Combine(_rootDir, "dir-iso-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        File.WriteAllText(Path.Combine(repoDir, "src", "a.txt"), "a-v0\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(repoDir, "src", "b.txt"), "b-v0\n", TestGitHelper.Utf8NoBom);

        BoardProjectConfig config = new()
        {
            RepositoryName = "DirIsoCp",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };

        using DirectorySnapshotWorkspaceProvider provider = new(config);
        TaskItem task = new() { Id = 201, Title = "Dir Isolated Checkpoint" };
        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "a.txt"), "a-v1\nline2\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "c.txt"), "c-v1\n", TestGitHelper.Utf8NoBom);

        VcsCheckpointInfo cp1 = await provider.SaveCheckpointAsync(task, "dir-iso-1", CancellationToken.None);
        Assert.Equal(Enum_VcsKind.Directory, cp1.VcsKind);
        Assert.Equal(Enum_WorkspaceIsolationMode.Isolated, cp1.IsolationMode);
        Assert.Equal(2, cp1.ChangedFileCount);

        string cpRoot = Path.Combine(dataDir, "vcs-snapshots", "directory-task-201", "checkpoints");
        Assert.True(File.Exists(Path.Combine(cpRoot, "index.json")));

        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "a.txt"), "a-v2\nline2\nline3\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "b.txt"), "b-v2\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "extra.txt"), "extra\n", TestGitHelper.Utf8NoBom);

        VcsCheckpointDiffResult cumDiff = await provider.DiffCheckpointAsync(task, null, 65536, CancellationToken.None);
        Assert.Equal("cumulative", cumDiff.Mode);
        Assert.Equal(4, cumDiff.Files.Count);

        VcsCheckpointDiffResult roundDiff = await provider.DiffCheckpointAsync(task, cp1.CheckpointId, 65536, CancellationToken.None);
        Assert.Equal("round", roundDiff.Mode);
        Assert.Equal(3, roundDiff.Files.Count);
        Assert.DoesNotContain(roundDiff.Files, f => f.RelativePath == "src/c.txt");

        VcsCheckpointRollbackResult blockedDirIso = await provider.RollbackToCheckpointAsync(task, cp1.CheckpointId, CancellationToken.None);
        Assert.False(blockedDirIso.Succeeded);
        Assert.True(blockedDirIso.DivergenceBlocked);
        Assert.Equal("WORKSPACE_DIVERGED", blockedDirIso.ErrorCode);
        Assert.Contains("src/a.txt", blockedDirIso.DivergedFiles);
        Assert.Contains("src/b.txt", blockedDirIso.DivergedFiles);
        Assert.Contains("src/extra.txt", blockedDirIso.DivergedFiles);

        VcsCheckpointRollbackResult rb = await provider.RollbackToCheckpointAsync(
            task,
            cp1.CheckpointId,
            new VcsCheckpointRollbackOptions { Force = true },
            CancellationToken.None);
        Assert.True(rb.Succeeded, rb.ErrorMessage);
        Assert.Equal("a-v1\nline2\n", File.ReadAllText(Path.Combine(task.WorktreePath, "src", "a.txt")));
        Assert.Equal("b-v0\n", File.ReadAllText(Path.Combine(task.WorktreePath, "src", "b.txt")));
        Assert.Equal("c-v1\n", File.ReadAllText(Path.Combine(task.WorktreePath, "src", "c.txt")));
        Assert.False(File.Exists(Path.Combine(task.WorktreePath, "src", "extra.txt")));

        VcsCandidateSnapshot snapAfter = await provider.CaptureCandidateAsync(task, CancellationToken.None);
        Assert.Equal(2, snapAfter.Files.Count);
        Assert.DoesNotContain("src/b.txt", snapAfter.ChangedPaths);

        await provider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
        Assert.False(Directory.Exists(cpRoot));
    }

    [Fact]
    public async Task Directory_InPlaceBackup_RollbackRestoresTicks_AndDryRunBlocksMissingBaselineWithZeroWrites()
    {
        string repoDir = Path.Combine(_rootDir, "dir-inplace-repo");
        string dataDir = Path.Combine(_rootDir, "dir-inplace-data");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        Directory.CreateDirectory(Path.Combine(repoDir, "docs"));

        string srcApp = Path.Combine(repoDir, "src", "app.txt");
        string srcOther = Path.Combine(repoDir, "src", "other.txt");
        string docsGuide = Path.Combine(repoDir, "docs", "guide.md");
        File.WriteAllText(srcApp, "app-v0\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(srcOther, "other-v0\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(docsGuide, "guide-v0\n", TestGitHelper.Utf8NoBom);
        DateTime fixedBaseTime = new(2025, 1, 15, 8, 30, 0, DateTimeKind.Utc);
        File.SetLastWriteTimeUtc(srcOther, fixedBaseTime);

        BoardProjectConfig config = new()
        {
            RepositoryName = "DirInPlaceCp",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };

        using DirectorySnapshotWorkspaceProvider provider = new(config);
        TaskItem task = new()
        {
            Id = 202,
            Title = "Dir InPlace Checkpoint",
            AllowedScopes = ["src/"]
        };
        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        Assert.True(lease.IsInPlace);
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        // 1) 在允许范围内改动并保存 cp1
        File.WriteAllText(srcApp, "app-v1\n", TestGitHelper.Utf8NoBom);
        VcsCheckpointInfo cp1 = await provider.SaveCheckpointAsync(task, "inplace-1", CancellationToken.None);
        Assert.Equal(Enum_WorkspaceIsolationMode.InPlaceBackup, cp1.IsolationMode);

        // 2) 修改 src/other.txt（在 manifest.Entries 中有备份）并新建 src/temp.txt，然后回滚
        File.WriteAllText(srcApp, "app-v2\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(srcOther, "other-v2\n", TestGitHelper.Utf8NoBom);
        string tempFile = Path.Combine(repoDir, "src", "temp.txt");
        File.WriteAllText(tempFile, "temp\n", TestGitHelper.Utf8NoBom);

        VcsCheckpointRollbackResult rbDiverged = await provider.RollbackToCheckpointAsync(task, cp1.CheckpointId, CancellationToken.None);
        Assert.False(rbDiverged.Succeeded);
        Assert.True(rbDiverged.DivergenceBlocked);
        Assert.Equal("WORKSPACE_DIVERGED", rbDiverged.ErrorCode);
        Assert.Contains("src/app.txt", rbDiverged.DivergedFiles);
        Assert.Contains("src/other.txt", rbDiverged.DivergedFiles);
        Assert.Contains("src/temp.txt", rbDiverged.DivergedFiles);

        VcsCheckpointRollbackResult rbOk = await provider.RollbackToCheckpointAsync(
            task,
            cp1.CheckpointId,
            new VcsCheckpointRollbackOptions { Force = true },
            CancellationToken.None);
        Assert.True(rbOk.Succeeded, rbOk.ErrorMessage);
        Assert.Equal("app-v1\n", File.ReadAllText(srcApp));
        Assert.Equal("other-v0\n", File.ReadAllText(srcOther));
        Assert.Equal(fixedBaseTime.Ticks, File.GetLastWriteTimeUtc(srcOther).Ticks);
        Assert.False(File.Exists(tempFile));

        // 确认恢复 ticks 后 StatIndex 不再把 src/other.txt 误判为脏
        VcsCandidateSnapshot snapAfterOk = await provider.CaptureCandidateAsync(task, CancellationToken.None);
        Assert.DoesNotContain("src/other.txt", snapAfterOk.ChangedPaths);
        Assert.Contains("src/app.txt", snapAfterOk.ChangedPaths);

        // 3) Dry-Run 预检：同时修改 src/app.txt 与未在 manifest.Entries 备份的 docs/guide.md：
        //    默认回滚先触发 WORKSPACE_DIVERGED（零写入），传入 Force=true 后仍由 Dry-Run 预检拦截并返回 CHECKPOINT_BASELINE_UNAVAILABLE（零写入）
        File.WriteAllText(srcApp, "app-v3-must-stay\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(docsGuide, "guide-modified-without-backup\n", TestGitHelper.Utf8NoBom);

        VcsCheckpointRollbackResult rbDivergedBeforeDryRun = await provider.RollbackToCheckpointAsync(task, cp1.CheckpointId, CancellationToken.None);
        Assert.False(rbDivergedBeforeDryRun.Succeeded);
        Assert.True(rbDivergedBeforeDryRun.DivergenceBlocked);
        Assert.Equal("WORKSPACE_DIVERGED", rbDivergedBeforeDryRun.ErrorCode);
        Assert.Contains("docs/guide.md", rbDivergedBeforeDryRun.DivergedFiles);
        Assert.Equal("app-v3-must-stay\n", File.ReadAllText(srcApp));
        Assert.Equal("guide-modified-without-backup\n", File.ReadAllText(docsGuide));

        VcsCheckpointRollbackResult rbBlocked = await provider.RollbackToCheckpointAsync(
            task,
            cp1.CheckpointId,
            new VcsCheckpointRollbackOptions { Force = true },
            CancellationToken.None);
        Assert.False(rbBlocked.Succeeded);
        Assert.Equal("CHECKPOINT_BASELINE_UNAVAILABLE", rbBlocked.ErrorCode);
        Assert.Contains("docs/guide.md", rbBlocked.MissingBaselineFiles);
        // 零写入校验：src/app.txt 与 docs/guide.md 均保持调用前原状
        Assert.Equal("app-v3-must-stay\n", File.ReadAllText(srcApp));
        Assert.Equal("guide-modified-without-backup\n", File.ReadAllText(docsGuide));

        string cpRoot = Path.Combine(dataDir, "vcs-snapshots", "directory-task-202", "checkpoints");
        Assert.True(Directory.Exists(cpRoot));

        await provider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
        Assert.False(Directory.Exists(cpRoot));
    }

    [Fact]
    public async Task Svn_Isolated_DelegatesToSnapshotEngine_AndCleansUpCheckpoints()
    {
        string repoDir = Path.Combine(_rootDir, "svn-iso-repo");
        string dataDir = Path.Combine(_rootDir, "svn-iso-data");
        string wtDir = Path.Combine(_rootDir, "svn-iso-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        File.WriteAllText(Path.Combine(repoDir, "src", "mod.cs"), "class A {}\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(repoDir, "src", "keep.cs"), "class B {}\n", TestGitHelper.Utf8NoBom);

        FakeSvnCliRunner fakeSvn = new();
        BoardProjectConfig config = new()
        {
            RepositoryName = "SvnIsoCp",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };

        using SvnWorkspaceProvider provider = new(config, fakeSvn);
        TaskItem task = new() { Id = 301, Title = "SVN Isolated Checkpoint", AllowedScopes = ["src/"] };
        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        Assert.False(lease.IsInPlace);
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "mod.cs"), "class A { int X; }\n", TestGitHelper.Utf8NoBom);
        VcsCheckpointInfo cp1 = await provider.SaveCheckpointAsync(task, "svn-iso-1", CancellationToken.None);
        Assert.Equal(Enum_VcsKind.Svn, cp1.VcsKind);
        Assert.Equal(Enum_WorkspaceIsolationMode.Isolated, cp1.IsolationMode);

        string cpRoot = Path.Combine(dataDir, "vcs-snapshots", "svn-task-301", "checkpoints");
        Assert.True(File.Exists(Path.Combine(cpRoot, "index.json")));

        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "mod.cs"), "class A { int X; int Y; }\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(task.WorktreePath, "src", "added.cs"), "class C {}\n", TestGitHelper.Utf8NoBom);

        VcsCheckpointDiffResult roundDiff = await provider.DiffCheckpointAsync(task, cp1.CheckpointId, 65536, CancellationToken.None);
        Assert.Equal("round", roundDiff.Mode);
        Assert.Equal(2, roundDiff.Files.Count);

        VcsCheckpointRollbackResult rbBlockedSvnIso = await provider.RollbackToCheckpointAsync(task, cp1.CheckpointId, CancellationToken.None);
        Assert.False(rbBlockedSvnIso.Succeeded);
        Assert.True(rbBlockedSvnIso.DivergenceBlocked);
        Assert.Equal("WORKSPACE_DIVERGED", rbBlockedSvnIso.ErrorCode);
        Assert.Contains("src/mod.cs", rbBlockedSvnIso.DivergedFiles);
        Assert.Contains("src/added.cs", rbBlockedSvnIso.DivergedFiles);

        VcsCheckpointRollbackResult rb = await provider.RollbackToCheckpointAsync(
            task,
            cp1.CheckpointId,
            new VcsCheckpointRollbackOptions { Force = true },
            CancellationToken.None);
        Assert.True(rb.Succeeded, rb.ErrorMessage);
        Assert.Equal("class A { int X; }\n", File.ReadAllText(Path.Combine(task.WorktreePath, "src", "mod.cs")));
        Assert.False(File.Exists(Path.Combine(task.WorktreePath, "src", "added.cs")));

        await provider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
        Assert.False(Directory.Exists(cpRoot));
    }

    [Fact]
    public async Task Svn_InPlaceBackup_ProtectsPreExistingDirtyFromRevert_RevertsAddedBeforeDelete_AndRestoresTicks()
    {
        string repoDir = Path.Combine(_rootDir, "svn-inplace-repo");
        string dataDir = Path.Combine(_rootDir, "svn-inplace-data");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));

        string preDirtyPath = Path.Combine(repoDir, "src", "predirty.txt");
        string clean1Path = Path.Combine(repoDir, "src", "clean1.txt");
        string clean2Path = Path.Combine(repoDir, "src", "clean2.txt");

        File.WriteAllText(preDirtyPath, "user-predirty-orig\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(clean1Path, "clean1-v0\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(clean2Path, "clean2-v0\n", TestGitHelper.Utf8NoBom);

        DateTime preDirtyTicks = new(2025, 2, 10, 10, 0, 0, DateTimeKind.Utc);
        DateTime clean2Ticks = new(2025, 2, 11, 11, 0, 0, DateTimeKind.Utc);
        File.SetLastWriteTimeUtc(preDirtyPath, preDirtyTicks);
        File.SetLastWriteTimeUtc(clean2Path, clean2Ticks);

        FakeSvnCliRunner fakeSvn = new();
        fakeSvn.DirtyStatuses["src/predirty.txt"] = 'M';

        BoardProjectConfig config = new()
        {
            RepositoryName = "SvnInPlaceCp",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };

        using SvnWorkspaceProvider provider = new(config, fakeSvn);
        TaskItem task = new()
        {
            Id = 302,
            Title = "SVN InPlace Checkpoint",
            AllowedScopes = ["src/"]
        };
        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        Assert.True(lease.IsInPlace);
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        // 1) 修改 clean1 并保存 cp1（predirty 未改，不应进入 cp1）
        File.WriteAllText(clean1Path, "clean1-v1\n", TestGitHelper.Utf8NoBom);
        fakeSvn.DirtyStatuses["src/clean1.txt"] = 'M';
        VcsCheckpointInfo cp1 = await provider.SaveCheckpointAsync(task, "svn-inplace-1", CancellationToken.None);
        Assert.Contains("src/clean1.txt", cp1.ChangedPaths);
        Assert.DoesNotContain("src/predirty.txt", cp1.ChangedPaths);

        // 2) cp1 后修改 predirty、修改 clean2、修改 clean1、新增 after-cp1.txt
        File.WriteAllText(preDirtyPath, "predirty-touched-in-round2\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(clean1Path, "clean1-v2\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(clean2Path, "clean2-v2\n", TestGitHelper.Utf8NoBom);
        string addedAfterCp1 = Path.Combine(repoDir, "src", "after-cp1.txt");
        File.WriteAllText(addedAfterCp1, "new-scheduled-file\n", TestGitHelper.Utf8NoBom);
        fakeSvn.DirtyStatuses["src/clean2.txt"] = 'M';
        fakeSvn.DirtyStatuses["src/after-cp1.txt"] = 'A';

        VcsCheckpointDiffResult roundDiff = await provider.DiffCheckpointAsync(task, cp1.CheckpointId, 65536, CancellationToken.None);
        Assert.Equal("round", roundDiff.Mode);
        Assert.Contains(roundDiff.Files, f => f.RelativePath == "src/predirty.txt");
        Assert.Contains(roundDiff.Files, f => f.RelativePath == "src/clean1.txt");
        Assert.Contains(roundDiff.Files, f => f.RelativePath == "src/clean2.txt");
        Assert.Contains(roundDiff.Files, f => f.RelativePath == "src/after-cp1.txt");

        // 3) 回滚到 cp1：先校验未保存检查点的分叉编辑默认被 WORKSPACE_DIVERGED 零写入拦截，再传 Force=true 正常回滚
        fakeSvn.Commands.Clear();
        VcsCheckpointRollbackResult rbBlockedSvnInPlace = await provider.RollbackToCheckpointAsync(task, cp1.CheckpointId, CancellationToken.None);
        Assert.False(rbBlockedSvnInPlace.Succeeded);
        Assert.True(rbBlockedSvnInPlace.DivergenceBlocked);
        Assert.Equal("WORKSPACE_DIVERGED", rbBlockedSvnInPlace.ErrorCode);
        Assert.Contains("src/predirty.txt", rbBlockedSvnInPlace.DivergedFiles);
        Assert.Contains("src/clean1.txt", rbBlockedSvnInPlace.DivergedFiles);
        Assert.Contains("src/clean2.txt", rbBlockedSvnInPlace.DivergedFiles);
        Assert.Contains("src/after-cp1.txt", rbBlockedSvnInPlace.DivergedFiles);
        Assert.DoesNotContain(fakeSvn.Commands, c => c.StartsWith("revert", StringComparison.Ordinal));
        Assert.Equal("predirty-touched-in-round2\n", File.ReadAllText(preDirtyPath));

        fakeSvn.Commands.Clear();
        VcsCheckpointRollbackResult rb = await provider.RollbackToCheckpointAsync(
            task,
            cp1.CheckpointId,
            new VcsCheckpointRollbackOptions { Force = true },
            CancellationToken.None);
        Assert.True(rb.Succeeded, rb.ErrorMessage);

        // PreExistingDirty 严禁 svn revert，必须由 PreExistingBackupRootPath 还原并恢复 ticks
        Assert.DoesNotContain(fakeSvn.Commands, c => c.StartsWith("revert", StringComparison.Ordinal) && c.Contains("src/predirty.txt"));
        Assert.Equal("user-predirty-orig\n", File.ReadAllText(preDirtyPath));
        Assert.Equal(preDirtyTicks.Ticks, File.GetLastWriteTimeUtc(preDirtyPath).Ticks);

        // 后新建文件删除前先 svn revert --depth=empty <rel>
        Assert.Contains(fakeSvn.Commands, c => c == "revert --depth=empty src/after-cp1.txt");
        Assert.False(File.Exists(addedAfterCp1));

        // clean2 通过 svn revert --depth=empty 还原并恢复原始 ticks
        Assert.Contains(fakeSvn.Commands, c => c.StartsWith("revert --depth=empty", StringComparison.Ordinal) && c.Contains("src/clean2.txt"));
        Assert.Equal("clean2-v0\n", File.ReadAllText(clean2Path));
        Assert.Equal(clean2Ticks.Ticks, File.GetLastWriteTimeUtc(clean2Path).Ticks);

        // clean1 恢复到 cp1 内容
        Assert.Equal("clean1-v1\n", File.ReadAllText(clean1Path));

        string cpRoot = Path.Combine(dataDir, "vcs-snapshots", "svn-task-302", "checkpoints");
        Assert.True(Directory.Exists(cpRoot));

        await provider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
        Assert.False(Directory.Exists(cpRoot));
    }

    // 行为: SvnWorkspaceProvider InPlaceBackup 检查点系列方法（Save/Diff/ComputeFingerprint/Rollback）必须校验
    // 活跃租约、未交付/未回滚状态与 task.WorktreePath == repoRoot 一致性，任意违规均拒绝执行并抛出 CHECKPOINT_WORKSPACE_INVALID
    [Fact]
    public async Task Svn_InPlaceBackup_Checkpoints_EnforceActiveLeaseManifestStateAndWorktreePathConsistency()
    {
        string repoDir = Path.Combine(_rootDir, "svn-inplace-active-repo");
        string dataDir = Path.Combine(_rootDir, "svn-inplace-active-data");
        string otherDir = Path.Combine(_rootDir, "svn-inplace-other-dir");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        Directory.CreateDirectory(otherDir);

        string filePath = Path.Combine(repoDir, "src", "app.txt");
        File.WriteAllText(filePath, "app-v0\n", TestGitHelper.Utf8NoBom);

        FakeSvnCliRunner fakeSvn = new();
        BoardProjectConfig config = new()
        {
            RepositoryName = "SvnInPlaceActiveGuard",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };

        using SvnWorkspaceProvider provider = new(config, fakeSvn);
        TaskItem task1 = new()
        {
            Id = 303,
            Title = "SVN InPlace Active Guard 1",
            AllowedScopes = ["src/"]
        };
        VcsWorkspaceLease lease1 = await provider.IsolateAsync(task1, CancellationToken.None);
        Assert.True(lease1.IsInPlace);
        task1.WorktreePath = lease1.WorkspacePath;
        task1.BaselineCommitHash = lease1.BaselineId;

        File.WriteAllText(filePath, "app-v1\n", TestGitHelper.Utf8NoBom);
        fakeSvn.DirtyStatuses["src/app.txt"] = 'M';
        VcsCheckpointInfo cp1 = await provider.SaveCheckpointAsync(task1, "cp-1", CancellationToken.None);

        // 1) task.WorktreePath 与 repoRoot 不一致（含其他目录及 repoRoot 父目录）-> 全部拒绝
        foreach (string badPath in new[] { otherDir, _rootDir })
        {
            task1.WorktreePath = badPath;
            InvalidOperationException saveEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
                provider.SaveCheckpointAsync(task1, "bad-path", CancellationToken.None));
            Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", saveEx.Message);

            InvalidOperationException diffEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
                provider.DiffCheckpointAsync(task1, cp1.CheckpointId, 4096, CancellationToken.None));
            Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", diffEx.Message);

            InvalidOperationException fpEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
                provider.ComputeWorkspaceFingerprintAsync(task1, CancellationToken.None));
            Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", fpEx.Message);

            InvalidOperationException rbEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
                provider.RollbackToCheckpointAsync(task1, cp1.CheckpointId, new VcsCheckpointRollbackOptions { Force = true }, CancellationToken.None));
            Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", rbEx.Message);
        }

        // 2) 已交付（IsDelivered=true 且已释放租约，检查点尚未清盘）-> 全部拒绝
        task1.WorktreePath = lease1.WorkspacePath;
        VcsApplyResult applyRes = await provider.ApplyToBaselineAsync(task1, expectedSubmittedCandidate: null, preCommitGuard: null, CancellationToken.None);
        Assert.True(applyRes.Succeeded, applyRes.FailureReason);

        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", (await Assert.ThrowsAsync<InvalidOperationException>(() =>
            provider.SaveCheckpointAsync(task1, "after-deliver", CancellationToken.None))).Message);
        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", (await Assert.ThrowsAsync<InvalidOperationException>(() =>
            provider.DiffCheckpointAsync(task1, cp1.CheckpointId, 4096, CancellationToken.None))).Message);
        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", (await Assert.ThrowsAsync<InvalidOperationException>(() =>
            provider.ComputeWorkspaceFingerprintAsync(task1, CancellationToken.None))).Message);
        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", (await Assert.ThrowsAsync<InvalidOperationException>(() =>
            provider.RollbackToCheckpointAsync(task1, cp1.CheckpointId, new VcsCheckpointRollbackOptions { Force = true }, CancellationToken.None))).Message);

        task1.Status = Enum_TaskStatus.Done;
        await provider.ReleaseIsolationAsync(task1, deleteBranch: false, CancellationToken.None);

        // 3) 已回滚（IsRolledBack=true 且已释放租约）-> 全部拒绝
        TaskItem task2 = new()
        {
            Id = 304,
            Title = "SVN InPlace Active Guard 2",
            AllowedScopes = ["src/"]
        };
        VcsWorkspaceLease lease2 = await provider.IsolateAsync(task2, CancellationToken.None);
        task2.WorktreePath = lease2.WorkspacePath;
        task2.BaselineCommitHash = lease2.BaselineId;
        task2.Status = Enum_TaskStatus.Cancelled;
        await provider.ReleaseIsolationAsync(task2, deleteBranch: false, CancellationToken.None);

        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", (await Assert.ThrowsAsync<InvalidOperationException>(() =>
            provider.SaveCheckpointAsync(task2, "after-rollback", CancellationToken.None))).Message);
        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", (await Assert.ThrowsAsync<InvalidOperationException>(() =>
            provider.DiffCheckpointAsync(task2, null, 4096, CancellationToken.None))).Message);
        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", (await Assert.ThrowsAsync<InvalidOperationException>(() =>
            provider.ComputeWorkspaceFingerprintAsync(task2, CancellationToken.None))).Message);
        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", (await Assert.ThrowsAsync<InvalidOperationException>(() =>
            provider.RollbackToCheckpointAsync(task2, "cp-missing", new VcsCheckpointRollbackOptions { Force = true }, CancellationToken.None))).Message);

        // 4) 清单未终态但租约丢失（active-svn-inplace.json 被移除/易主）-> 使用新实例模拟重启后缺租约，全部拒绝
        TaskItem task3 = new()
        {
            Id = 305,
            Title = "SVN InPlace Active Guard 3",
            AllowedScopes = ["src/"]
        };
        VcsWorkspaceLease lease3 = await provider.IsolateAsync(task3, CancellationToken.None);
        task3.WorktreePath = lease3.WorkspacePath;
        task3.BaselineCommitHash = lease3.BaselineId;
        VcsCheckpointInfo cp3 = await provider.SaveCheckpointAsync(task3, "cp-3", CancellationToken.None);

        string leaseFile = Path.Combine(dataDir, "vcs-snapshots", "active-svn-inplace.json");
        Assert.True(File.Exists(leaseFile));
        File.Delete(leaseFile);

        using SvnWorkspaceProvider restartedProvider = new(config, fakeSvn);
        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", (await Assert.ThrowsAsync<InvalidOperationException>(() =>
            restartedProvider.SaveCheckpointAsync(task3, "no-lease", CancellationToken.None))).Message);
        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", (await Assert.ThrowsAsync<InvalidOperationException>(() =>
            restartedProvider.DiffCheckpointAsync(task3, cp3.CheckpointId, 4096, CancellationToken.None))).Message);
        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", (await Assert.ThrowsAsync<InvalidOperationException>(() =>
            restartedProvider.ComputeWorkspaceFingerprintAsync(task3, CancellationToken.None))).Message);
        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", (await Assert.ThrowsAsync<InvalidOperationException>(() =>
            restartedProvider.RollbackToCheckpointAsync(task3, cp3.CheckpointId, new VcsCheckpointRollbackOptions { Force = true }, CancellationToken.None))).Message);

        task3.Status = Enum_TaskStatus.Cancelled;
        await provider.ReleaseIsolationAsync(task3, deleteBranch: false, CancellationToken.None);
    }

    // 行为: Git 检查点回滚前对 cp.GitHeadCommit 与 baselineCommit 做可达性 Dry-Run 预检，
    // 当目标提交或基线提交不可达时返回 CHECKPOINT_BASELINE_UNAVAILABLE 且零写入（不静默跳过 git reset 留下半回滚状态，并保护 PreExistingUntracked）
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task Git_CheckpointRollback_PreflightBlocksUnreachableGitHeadOrBaselineWithZeroWrites(
        Enum_WorkspaceIsolationMode mode)
    {
        string repoDir = Path.Combine(_rootDir, $"git-preflight-repo-{mode}");
        string dataDir = Path.Combine(_rootDir, $"git-preflight-data-{mode}");
        string wtDir = Path.Combine(_rootDir, $"git-preflight-wt-{mode}");
        await TestGitHelper.InitRepoAsync(_processRunner, repoDir);

        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        File.WriteAllText(Path.Combine(repoDir, "src", "base.txt"), "base-v0\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_processRunner, repoDir, "initial");

        string preUntrackedPath = Path.Combine(repoDir, "user-keep.txt");
        if (mode == Enum_WorkspaceIsolationMode.InPlaceBackup)
        {
            File.WriteAllText(preUntrackedPath, "keep-pre-untracked\n", TestGitHelper.Utf8NoBom);
        }

        BoardProjectConfig config = new()
        {
            RepositoryName = $"GitPreflight-{mode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = mode
        };

        GitVcsWorkspaceProvider provider = new(new GitWorkspaceManager(config, _processRunner), config, _processRunner);
        TaskItem task = new() { Id = 150 + (int)mode, Title = $"Git Preflight {mode}" };
        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        task.BranchName = lease.BranchName;
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        // Round 1 提交并保存 cp1
        string baseFile = Path.Combine(task.WorktreePath, "src", "base.txt");
        File.WriteAllText(baseFile, "base-v1\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.RunGitOrThrowAsync(_processRunner, task.WorktreePath, ["add", "src/base.txt"]);
        await TestGitHelper.RunGitOrThrowAsync(_processRunner, task.WorktreePath, ["commit", "-m", "round1"]);
        VcsCheckpointInfo cp1 = await provider.SaveCheckpointAsync(task, "cp-1", CancellationToken.None);

        // Round 2 提交与新建文件
        string afterFile = Path.Combine(task.WorktreePath, "src", "after.txt");
        File.WriteAllText(baseFile, "base-v2-must-stay\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(afterFile, "after-v2-must-stay\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.RunGitOrThrowAsync(_processRunner, task.WorktreePath, ["add", "src/base.txt", "src/after.txt"]);
        await TestGitHelper.RunGitOrThrowAsync(_processRunner, task.WorktreePath, ["commit", "-m", "round2"]);
        string headBefore = (await TestGitHelper.RunGitOrThrowAsync(_processRunner, task.WorktreePath, ["rev-parse", "HEAD"])).StandardOutput.Trim();

        string manifestPath = Path.Combine(
            dataDir,
            "vcs-snapshots",
            $"git-task-{task.Id}",
            "checkpoints",
            "manifests",
            $"{cp1.CheckpointId}.json");
        string originalManifestJson = File.ReadAllText(manifestPath, Encoding.UTF8);

        // 1) 破坏 cp.GitHeadCommit 为不可达提交哈希 -> Dry-Run 拦截且零写入（HEAD 与工作区文件均保持原样）
        JsonNode corruptedHeadNode = JsonNode.Parse(originalManifestJson)!;
        corruptedHeadNode["gitHeadCommit"] = "deadbeefdeadbeefdeadbeefdeadbeefdeadbeef";
        File.WriteAllText(manifestPath, corruptedHeadNode.ToJsonString(), TestGitHelper.Utf8NoBom);

        VcsCheckpointRollbackResult unreachableHeadRes = await provider.RollbackToCheckpointAsync(
            task,
            cp1.CheckpointId,
            new VcsCheckpointRollbackOptions { Force = true },
            CancellationToken.None);
        Assert.False(unreachableHeadRes.Succeeded);
        Assert.Equal("CHECKPOINT_BASELINE_UNAVAILABLE", unreachableHeadRes.ErrorCode);
        Assert.Equal(headBefore, (await TestGitHelper.RunGitOrThrowAsync(_processRunner, task.WorktreePath, ["rev-parse", "HEAD"])).StandardOutput.Trim());
        Assert.Equal("base-v2-must-stay\n", File.ReadAllText(baseFile, Encoding.UTF8));
        Assert.Equal("after-v2-must-stay\n", File.ReadAllText(afterFile, Encoding.UTF8));
        if (mode == Enum_WorkspaceIsolationMode.InPlaceBackup)
        {
            Assert.Equal("keep-pre-untracked\n", File.ReadAllText(preUntrackedPath, Encoding.UTF8));
        }

        // 2) 恢复 gitHeadCommit 但破坏 cp.BaselineId 为不可达提交哈希 -> 同样零写入拦截
        JsonNode corruptedBaseNode = JsonNode.Parse(originalManifestJson)!;
        corruptedBaseNode["baselineId"] = "cafebabecafebabecafebabecafebabecafebabe";
        File.WriteAllText(manifestPath, corruptedBaseNode.ToJsonString(), TestGitHelper.Utf8NoBom);

        VcsCheckpointRollbackResult unreachableBaseRes = await provider.RollbackToCheckpointAsync(
            task,
            cp1.CheckpointId,
            new VcsCheckpointRollbackOptions { Force = true },
            CancellationToken.None);
        Assert.False(unreachableBaseRes.Succeeded);
        Assert.Equal("CHECKPOINT_BASELINE_UNAVAILABLE", unreachableBaseRes.ErrorCode);
        Assert.Equal(headBefore, (await TestGitHelper.RunGitOrThrowAsync(_processRunner, task.WorktreePath, ["rev-parse", "HEAD"])).StandardOutput.Trim());
        Assert.Equal("base-v2-must-stay\n", File.ReadAllText(baseFile, Encoding.UTF8));
        Assert.Equal("after-v2-must-stay\n", File.ReadAllText(afterFile, Encoding.UTF8));

        // 3) 恢复完整 manifest 后可正常回滚，且 PreExistingUntracked 仍完好
        File.WriteAllText(manifestPath, originalManifestJson, TestGitHelper.Utf8NoBom);
        VcsCheckpointRollbackResult okRes = await provider.RollbackToCheckpointAsync(
            task,
            cp1.CheckpointId,
            new VcsCheckpointRollbackOptions { Force = true },
            CancellationToken.None);
        Assert.True(okRes.Succeeded, okRes.ErrorMessage);
        Assert.Equal("base-v1\n", File.ReadAllText(baseFile, Encoding.UTF8));
        Assert.False(File.Exists(afterFile));
        if (mode == Enum_WorkspaceIsolationMode.InPlaceBackup)
        {
            Assert.Equal("keep-pre-untracked\n", File.ReadAllText(preUntrackedPath, Encoding.UTF8));
        }

        task.Status = Enum_TaskStatus.Cancelled;
        await provider.ReleaseIsolationAsync(task, deleteBranch: true, CancellationToken.None);
    }

    [Fact]
    public async Task CheckpointStore_AutoEvictsAtCap_GarbageCollectsUnreferencedBlobs_AndEnforcesDeltaLimits()
    {
        string repoDir = Path.Combine(_rootDir, "store-repo");
        string dataDir = Path.Combine(_rootDir, "store-data");
        Directory.CreateDirectory(repoDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = "StoreLimits",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory
        };

        // 1) 验证默认上限 30 淘汰并 GC 无引用 blob（保留共享 blob）
        VcsCheckpointStore store = new(config, Enum_VcsKind.Directory);
        string sharedFile = Path.Combine(repoDir, "shared.txt");
        File.WriteAllText(sharedFile, "constant-shared-content\n", TestGitHelper.Utf8NoBom);
        string sharedSha = TaskGovernanceService.ComputeFileSha256(sharedFile);

        string? firstUniqueSha = null;
        string? firstCpId = null;
        for (int i = 1; i <= 32; i++)
        {
            string uniqueFile = Path.Combine(repoDir, $"u-{i}.txt");
            File.WriteAllText(uniqueFile, $"unique-content-{i}\n", TestGitHelper.Utf8NoBom);
            if (i == 1)
            {
                firstUniqueSha = TaskGovernanceService.ComputeFileSha256(uniqueFile);
            }

            Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> delta = new(StringComparer.OrdinalIgnoreCase)
            {
                ["shared.txt"] = new("shared.txt", VcsFileChangeKind.Modified, sharedFile, new FileInfo(sharedFile).Length, 0, null),
                [$"u-{i}.txt"] = new($"u-{i}.txt", VcsFileChangeKind.Added, uniqueFile, new FileInfo(uniqueFile).Length, 0, null)
            };

            VcsCheckpointInfo saved = await store.SaveAsync(401, $"cp-{i}", Enum_WorkspaceIsolationMode.Isolated, "b0", null, delta, CancellationToken.None);
            firstCpId ??= saved.CheckpointId;
        }

        IReadOnlyList<VcsCheckpointInfo> all = await store.ListAsync(401, CancellationToken.None);
        Assert.Equal(VcsCheckpointStore.DEFAULT_MAX_CHECKPOINTS, all.Count);
        Assert.DoesNotContain(all, c => c.CheckpointId == firstCpId);
        Assert.False(store.HasBlob(401, firstUniqueSha));
        Assert.True(store.HasBlob(401, sharedSha));

        // 2) 验证单次 delta 文件数上限（500）与字节上限校验（超限零写入）
        VcsCheckpointStore tightStore = new(config, Enum_VcsKind.Directory, maxCheckpoints: 5, maxDeltaFiles: 2, maxDeltaBytes: 16);
        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> tooManyFiles = new(StringComparer.OrdinalIgnoreCase)
        {
            ["a.txt"] = new("a.txt", VcsFileChangeKind.Deleted, null, 0, 0, null),
            ["b.txt"] = new("b.txt", VcsFileChangeKind.Deleted, null, 0, 0, null),
            ["c.txt"] = new("c.txt", VcsFileChangeKind.Deleted, null, 0, 0, null)
        };
        InvalidOperationException fileLimitEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            tightStore.SaveAsync(402, "too-many", Enum_WorkspaceIsolationMode.Isolated, "b0", null, tooManyFiles, CancellationToken.None));
        Assert.Contains("CHECKPOINT_DELTA_LIMIT_EXCEEDED", fileLimitEx.Message);
        Assert.False(Directory.Exists(tightStore.GetCheckpointsRootPath(402)));

        string bigFile = Path.Combine(repoDir, "big.txt");
        File.WriteAllText(bigFile, new string('x', 64), TestGitHelper.Utf8NoBom);
        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> tooBig = new(StringComparer.OrdinalIgnoreCase)
        {
            ["big.txt"] = new("big.txt", VcsFileChangeKind.Added, bigFile, 64, 0, null)
        };
        InvalidOperationException byteLimitEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            tightStore.SaveAsync(403, "too-big", Enum_WorkspaceIsolationMode.Isolated, "b0", null, tooBig, CancellationToken.None));
        Assert.Contains("CHECKPOINT_DELTA_LIMIT_EXCEEDED", byteLimitEx.Message);
        Assert.False(Directory.Exists(tightStore.GetCheckpointsRootPath(403)));
    }

    [Fact]
    public async Task VcsTextDiffBuilder_ParsesHunkRanges_AndDefaultProviderInterfaceMethodsStayBackwardsCompatible()
    {
        string sampleDiff = """
            --- a/foo.cs
            +++ b/foo.cs
            @@ -1,3 +1,5 @@
             line1
            @@ -10 +12 @@
            @@ -20,2 +0,0 @@
            """;
        IReadOnlyList<string> ranges = VcsTextDiffBuilder.ParseHunkChangedLineRanges(sampleDiff);
        Assert.Equal(["1-5", "12", "-20-21"], ranges);

        // 验证带截断的 BuildBoundedCheckpointDiff 仍完整保留每文件行统计与 hunk 区间
        string longNew = string.Join('\n', Enumerable.Range(1, 50).Select(i => $"new-line-{i}")) + "\n";
        var (diffText, truncated, files, totalAdded, totalRemoved) = VcsTextDiffBuilder.BuildBoundedCheckpointDiff(
            [("src/large.txt", Encoding.UTF8.GetBytes("old-line\n"), Encoding.UTF8.GetBytes(longNew), VcsFileChangeKind.Modified)],
            maxBytes: 180);
        Assert.True(truncated);
        Assert.True(Encoding.UTF8.GetByteCount(diffText) <= 180);
        Assert.Single(files);
        Assert.Equal(50, totalAdded);
        Assert.Equal(1, totalRemoved);
        Assert.Equal(50, files[0].AddedLines);
        Assert.Equal(1, files[0].RemovedLines);
        Assert.NotEmpty(files[0].ChangedLineRanges);

        // 验证未实现检查点方法的自定义 IVcsWorkspaceProvider 桩通过默认接口实现保持编译与行为兼容
        IVcsWorkspaceProvider stub = new MinimalLegacyVcsProviderStub();
        Assert.Empty(await stub.ListCheckpointsAsync(new TaskItem { Id = 1 }, CancellationToken.None));
        VcsCheckpointRollbackResult rbRes = await stub.RollbackToCheckpointAsync(new TaskItem { Id = 1 }, "cp-1", CancellationToken.None);
        Assert.False(rbRes.Succeeded);
        Assert.Equal("CHECKPOINT_UNSUPPORTED", rbRes.ErrorCode);
    }

    private static void ClearAllReadOnly(string rootPath)
    {
        foreach (string file in Directory.EnumerateFiles(rootPath, "*", SearchOption.AllDirectories))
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

    private sealed class MinimalLegacyVcsProviderStub : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => VcsCapabilities.DirectoryDefault;
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) => Task.FromResult<string?>("b0");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsWorkspaceLease { WorkspacePath = ".", BaselineId = "b0" });
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>());
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot());
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) => Task.FromResult(new VcsApplyResult { Succeeded = true });
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
    }

    private sealed class FakeSvnCliRunner : IProcessRunner
    {
        public List<string> Commands { get; } = [];
        public Dictionary<string, char> DirtyStatuses { get; } = new(StringComparer.OrdinalIgnoreCase);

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
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "42\n" });
            }

            if (arguments.Count >= 1 && arguments[0] == "status")
            {
                StringBuilder sb = new();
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

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }
}
