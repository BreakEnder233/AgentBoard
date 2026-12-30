using System.Text;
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
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class V013TestReuseFlakyProfilerAndVisualTopologyTests : IDisposable
{
    private readonly string _tempRoot;

    public V013TestReuseFlakyProfilerAndVisualTopologyTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-v013-w1-3-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        if (Directory.Exists(_tempRoot))
        {
            try { Directory.Delete(_tempRoot, recursive: true); } catch { /* ignore */ }
        }
    }

    // 行为: VerifiedTestTrees 幂等迁移 PresetCommandHash 列，旧库 DBNull 安全加载，且 TestQueuePersistenceWorker 透传写入 PresetCommandHash
    [Fact]
    public async Task SqliteVerifiedTrees_MigratesPresetCommandHash_HandlesDbNull_AndPersistsViaWorker()
    {
        string dbPath = Path.Combine(_tempRoot, "legacy-queue.db");
        using (SqliteConnection conn = new(new SqliteConnectionStringBuilder { DataSource = dbPath, Mode = SqliteOpenMode.ReadWriteCreate }.ToString()))
        {
            conn.Open();
            using SqliteCommand createLegacy = conn.CreateCommand();
            createLegacy.CommandText = """
                CREATE TABLE VerifiedTestTrees (
                    TaskId INTEGER NOT NULL,
                    PresetKey TEXT NOT NULL,
                    TreeHash TEXT NOT NULL,
                    CommitHash TEXT NULL,
                    RunId TEXT NOT NULL,
                    VerifiedAtUtc TEXT NOT NULL,
                    PRIMARY KEY (TaskId, PresetKey)
                );
                INSERT INTO VerifiedTestTrees (TaskId, PresetKey, TreeHash, CommitHash, RunId, VerifiedAtUtc)
                VALUES (10, 'default', 'legacy-tree-1', 'commit-legacy', 'run-legacy', '2026-01-01T00:00:00.0000000+00:00');
                """;
            createLegacy.ExecuteNonQuery();
        }

        SqliteTestQueueStateRepository repo = new(dbPath);
        repo.Initialize();
        // 再次调用 Initialize 验证幂等
        repo.Initialize();

        IReadOnlyList<PersistedVerifiedTree> afterMigrate = repo.LoadVerifiedTrees();
        PersistedVerifiedTree legacy = Assert.Single(afterMigrate);
        Assert.Equal(10, legacy.TaskId);
        Assert.Equal("legacy-tree-1", legacy.TreeHash);
        Assert.Null(legacy.PresetCommandHash);

        await using TestQueuePersistenceWorker worker = new(repo, timelineRepository: null, NullLogger.Instance);
        DateTimeOffset verifiedAt = DateTimeOffset.UtcNow;
        worker.EnqueuePersistVerifiedTree(
            taskId: 11,
            presetKey: "default",
            treeHash: "tree-v13",
            commitHash: "commit-v13",
            runId: "run-v13",
            verifiedAtUtc: verifiedAt,
            presetCommandHash: "sha256-preset-cmd-abc");
        await worker.FlushAsync();

        IReadOnlyList<PersistedVerifiedTree> loaded = repo.LoadVerifiedTrees();
        PersistedVerifiedTree v13 = Assert.Single(loaded, x => x.TaskId == 11);
        Assert.Equal("tree-v13", v13.TreeHash);
        Assert.Equal("commit-v13", v13.CommitHash);
        Assert.Equal("sha256-preset-cmd-abc", v13.PresetCommandHash);
        Assert.Equal("run-v13", v13.RunId);
    }

    // 行为: Git Worktree 模式下同树指纹+同 PresetCommandHash 放行复用；仅 Commit 一致、脏改动、filter/testTarget、命令哈希变化、缺哈希旧记录均 Fail-Closed 拒绝
    [Fact]
    public async Task VerifiedTreeReuse_GitWorktree_EnforcesAllSixFailClosedGates()
    {
        string repoDir = Path.Combine(_tempRoot, "git-wt-repo");
        string dataDir = Path.Combine(_tempRoot, "git-wt-data");
        string wtDir = Path.Combine(_tempRoot, "git-wt-pool");
        ProcessRunner runner = new();
        await TestGitHelper.InitRepoAsync(runner, repoDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "app.txt"), "v1\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(runner, repoDir, "init");

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "git-wt",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            VerifyCommands = ["dotnet test --filter Unit"],
            VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)
            {
                ["default"] = ["dotnet test --filter Unit"],
                ["full"] = ["dotnet test --filter Unit", "dotnet test --filter Integration"]
            }
        };

        (TaskBoardService board, VerifiedTreeReuseService reuse, Lock syncRoot, GitVcsWorkspaceProvider vcs) =
            CreateGitBoardAndReuseService(cfg, runner);
        TaskItem task = CreateAndBindTask(board, "Git WT reuse", ["app.txt"]);
        VcsWorkspaceLease lease = await vcs.IsolateAsync(task, CancellationToken.None);
        board.BindExecutionContext(task.Id, "s1", task.Title, lease.BranchName, lease.WorkspacePath);
        task = board.GetTask(task.Id)!;

        await File.WriteAllTextAsync(Path.Combine(task.WorktreePath!, "app.txt"), "v2\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(runner, task.WorktreePath!, "change v2");

        VcsCandidateSnapshot cleanSnap = await vcs.CaptureCandidateAsync(task, CancellationToken.None);
        Assert.True(cleanSnap.IsClean);
        Assert.Empty(cleanSnap.DirtyFiles);
        Assert.True(cleanSnap.IsFingerprintReliable);
        Assert.False(string.IsNullOrWhiteSpace(cleanSnap.Fingerprint));

        string? fullHash = VerifiedTreeReuseService.ComputePresetCommandHash(cfg, "full");
        Assert.False(string.IsNullOrWhiteSpace(fullHash));

        // 缺 PresetCommandHash 的旧记录必须 Fail-Closed 拒绝
        lock (syncRoot)
        {
            Assert.True(reuse.TryRecordVerifiedTreeUnderLock(
                task.Id, "default", cleanSnap.Fingerprint, cleanSnap.CommitOrRevision, "run-no-hash", 1, out _, out _));
        }
        Assert.False(reuse.TryFindReusableVerifiedCandidate(task.Id, "default", null, null, cleanSnap, cfg, out _, out string? noHashReason));
        Assert.Equal("PRESET_COMMAND_HASH_MISMATCH", noHashReason);

        // 写入带 PresetCommandHash 的 full 通过记录 -> 同 preset 与被覆盖 default 均命中
        lock (syncRoot)
        {
            Assert.True(reuse.TryRecordVerifiedTreeUnderLock(
                task.Id, "full", cleanSnap.Fingerprint, cleanSnap.CommitOrRevision, fullHash, "run-full-1", 2, out _, out _));
        }
        Assert.True(reuse.TryFindReusableVerifiedCandidate(task.Id, "full", null, null, cleanSnap, cfg, out PersistedVerifiedTree? exactHit, out _));
        Assert.Equal("run-full-1", exactHit!.RunId);
        Assert.True(reuse.TryFindReusableVerifiedCandidate(task.Id, "default", null, null, cleanSnap, cfg, out PersistedVerifiedTree? coverHit, out _));
        Assert.Equal("run-full-1", coverHit!.RunId);

        // 门槛 1：带 filter 或 testTarget 拒绝
        Assert.False(reuse.TryFindReusableVerifiedCandidate(task.Id, "default", "MyFilter", null, cleanSnap, cfg, out _, out string? filterReason));
        Assert.Equal("FILTER_OR_TARGET_SPECIFIED", filterReason);
        Assert.False(reuse.TryFindReusableVerifiedCandidate(task.Id, "default", null, "Tests/A.csproj", cleanSnap, cfg, out _, out string? targetReason));
        Assert.Equal("FILTER_OR_TARGET_SPECIFIED", targetReason);

        // 门槛 4：严禁仅凭 CommitOrRevision 放行（CommitOrRevision 相同但 Fingerprint 不同）
        VcsCandidateSnapshot commitOnlySameSnap = new()
        {
            BaselineId = cleanSnap.BaselineId,
            CommitOrRevision = cleanSnap.CommitOrRevision,
            Fingerprint = "different-tree-fingerprint-9999",
            IsClean = true,
            DirtyFiles = [],
            IsFingerprintReliable = true
        };
        Assert.False(reuse.TryFindReusableVerifiedCandidate(task.Id, "full", null, null, commitOnlySameSnap, cfg, out _, out string? fpReason));
        Assert.Equal("NO_MATCHING_VERIFIED_TREE", fpReason);

        // 门槛 5：Preset 命令列表变更后哈希失效，立即拒绝
        BoardProjectConfig editedCfg = new()
        {
            RepositoryId = cfg.RepositoryId,
            RepositoryRoot = cfg.RepositoryRoot,
            DataDirectory = cfg.DataDirectory,
            WorktreeRoot = cfg.WorktreeRoot,
            BaseBranch = cfg.BaseBranch,
            VcsKind = Enum_VcsKind.Git,
            VerifyCommands = ["dotnet test --filter Unit"],
            VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)
            {
                ["default"] = ["dotnet test --filter Unit"],
                ["full"] = ["dotnet test --filter Unit", "dotnet test --filter Integration", "dotnet test --filter E2E"]
            }
        };
        Assert.False(reuse.TryFindReusableVerifiedCandidate(task.Id, "full", null, null, cleanSnap, editedCfg, out _, out string? cmdHashReason));
        Assert.Equal("PRESET_COMMAND_HASH_MISMATCH", cmdHashReason);

        // 门槛 2：1 字节工作区脏改后拒绝
        await File.WriteAllTextAsync(Path.Combine(task.WorktreePath!, "app.txt"), "v2!\n", TestGitHelper.Utf8NoBom);
        VcsCandidateSnapshot dirtySnap = await vcs.CaptureCandidateAsync(task, CancellationToken.None);
        Assert.False(dirtySnap.IsClean);
        Assert.NotEmpty(dirtySnap.DirtyFiles);
        Assert.False(reuse.TryFindReusableVerifiedCandidate(task.Id, "full", null, null, dirtySnap, cfg, out _, out string? dirtyReason));
        Assert.Equal("WORKSPACE_DIRTY", dirtyReason);

        await vcs.ReleaseIsolationAsync(task, deleteBranch: true, CancellationToken.None);
    }

    // 行为: Git InPlaceBackup 模式受保护未跟踪文件无变动时允许复用；一旦被修改或删除则置 IsClean=false/IsFingerprintReliable=false 并纳入 DirtyFiles 拒绝复用
    [Fact]
    public async Task VerifiedTreeReuse_GitInPlaceBackup_DetectsModifiedOrDeletedProtectedUntrackedFile()
    {
        string repoDir = Path.Combine(_tempRoot, "git-ip-repo");
        string dataDir = Path.Combine(_tempRoot, "git-ip-data");
        ProcessRunner runner = new();
        await TestGitHelper.InitRepoAsync(runner, repoDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "tracked.txt"), "base\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(runner, repoDir, "init");

        // 预存未跟踪文件（受保护）
        string protectedFile = Path.Combine(repoDir, "local-notes.tmp");
        await File.WriteAllTextAsync(protectedFile, "user-local-secret\n", TestGitHelper.Utf8NoBom);

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "git-inplace",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            BaseBranch = "main",
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            VerifyCommands = ["dotnet test"]
        };

        (TaskBoardService board, VerifiedTreeReuseService reuse, Lock syncRoot, GitVcsWorkspaceProvider vcs) =
            CreateGitBoardAndReuseService(cfg, runner);
        TaskItem task = CreateAndBindTask(board, "Git InPlace reuse", ["tracked.txt"]);
        VcsWorkspaceLease lease = await vcs.IsolateAsync(task, CancellationToken.None);
        Assert.True(lease.IsInPlace);
        board.BindExecutionContext(task.Id, "s-ip", task.Title, lease.BranchName, lease.WorkspacePath);
        task = board.GetTask(task.Id)!;

        await File.WriteAllTextAsync(Path.Combine(repoDir, "tracked.txt"), "v2\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.RunGitOrThrowAsync(runner, repoDir, ["add", "tracked.txt"]);
        await TestGitHelper.RunGitOrThrowAsync(runner, repoDir, ["commit", "-m", "v2"]);

        VcsCandidateSnapshot cleanSnap = await vcs.CaptureCandidateAsync(task, CancellationToken.None);
        Assert.True(cleanSnap.IsClean);
        Assert.Empty(cleanSnap.DirtyFiles);
        Assert.True(cleanSnap.IsFingerprintReliable);

        string? cmdHash = VerifiedTreeReuseService.ComputePresetCommandHash(cfg, "default");
        lock (syncRoot)
        {
            reuse.TryRecordVerifiedTreeUnderLock(task.Id, "default", cleanSnap.Fingerprint, cleanSnap.CommitOrRevision, cmdHash, "run-ip-1", 1, out _, out _);
        }
        Assert.True(reuse.TryFindReusableVerifiedCandidate(task.Id, "default", null, null, cleanSnap, cfg, out _, out _));

        // 改动受保护未跟踪文件 -> 必须拦截并纳入 DirtyFiles
        await File.WriteAllTextAsync(protectedFile, "user-local-secret-modified-longer\n", TestGitHelper.Utf8NoBom);
        VcsCandidateSnapshot modSnap = await vcs.CaptureCandidateAsync(task, CancellationToken.None);
        Assert.False(modSnap.IsClean);
        Assert.False(modSnap.IsFingerprintReliable);
        Assert.Contains(modSnap.DirtyFiles, d => d.Contains("local-notes.tmp", StringComparison.OrdinalIgnoreCase));
        Assert.False(reuse.TryFindReusableVerifiedCandidate(task.Id, "default", null, null, modSnap, cfg, out _, out _));

        // 删除受保护未跟踪文件 -> 即使 git status 不再输出它，仍必须检测并纳入 DirtyFiles 拒绝复用
        File.Delete(protectedFile);
        VcsCandidateSnapshot delSnap = await vcs.CaptureCandidateAsync(task, CancellationToken.None);
        Assert.False(delSnap.IsClean);
        Assert.False(delSnap.IsFingerprintReliable);
        Assert.Contains(delSnap.DirtyFiles, d => d.Contains("local-notes.tmp", StringComparison.OrdinalIgnoreCase));
        Assert.False(reuse.TryFindReusableVerifiedCandidate(task.Id, "default", null, null, delSnap, cfg, out _, out _));

        await vcs.ReleaseIsolationAsync(task, deleteBranch: true, CancellationToken.None);
    }

    // 行为: Directory Isolated 与 Directory InPlaceBackup（正常 vs StatIndexTruncated=true）全覆盖复用正反例
    [Fact]
    public async Task VerifiedTreeReuse_DirectoryIsolatedAndInPlaceBackup_HandlesCleanDirtyAndTruncatedStatIndex()
    {
        // 1) Directory Isolated
        string isoRepo = Path.Combine(_tempRoot, "dir-iso-repo");
        Directory.CreateDirectory(isoRepo);
        await File.WriteAllTextAsync(Path.Combine(isoRepo, "a.cs"), "class A {}\n", TestGitHelper.Utf8NoBom);

        BoardProjectConfig isoCfg = new()
        {
            RepositoryId = "dir-iso",
            RepositoryRoot = isoRepo,
            DataDirectory = Path.Combine(_tempRoot, "dir-iso-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "dir-iso-wt"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            VerifyCommands = ["dotnet test"]
        };

        using DirectorySnapshotWorkspaceProvider isoVcs = new(isoCfg);
        (TaskBoardService isoBoard, VerifiedTreeReuseService isoReuse, Lock isoLock) = CreateBoardAndReuseService(isoCfg, () => isoVcs);
        TaskItem isoTask = CreateAndBindTask(isoBoard, "Dir Isolated", ["a.cs"]);
        VcsWorkspaceLease isoLease = await isoVcs.IsolateAsync(isoTask, CancellationToken.None);
        isoBoard.BindExecutionContext(isoTask.Id, "s-di", isoTask.Title, isoLease.BranchName, isoLease.WorkspacePath);
        isoTask = isoBoard.GetTask(isoTask.Id)!;

        await File.WriteAllTextAsync(Path.Combine(isoTask.WorktreePath!, "a.cs"), "class A { int X; }\n", TestGitHelper.Utf8NoBom);
        VcsCandidateSnapshot isoSnap1 = await isoVcs.CaptureCandidateAsync(isoTask, CancellationToken.None);
        Assert.True(isoSnap1.IsClean);
        Assert.True(isoSnap1.IsFingerprintReliable);

        string? isoHash = VerifiedTreeReuseService.ComputePresetCommandHash(isoCfg, "default");
        lock (isoLock)
        {
            isoReuse.TryRecordVerifiedTreeUnderLock(isoTask.Id, "default", isoSnap1.Fingerprint, isoSnap1.CommitOrRevision, isoHash, "run-di-1", 1, out _, out _);
        }
        Assert.True(isoReuse.TryFindReusableVerifiedCandidate(isoTask.Id, "default", null, null, isoSnap1, isoCfg, out _, out _));

        // 1 字节改动 -> 指纹变化，拒绝复用
        await File.WriteAllTextAsync(Path.Combine(isoTask.WorktreePath!, "a.cs"), "class A { int Y; }\n", TestGitHelper.Utf8NoBom);
        VcsCandidateSnapshot isoSnap2 = await isoVcs.CaptureCandidateAsync(isoTask, CancellationToken.None);
        Assert.NotEqual(isoSnap1.Fingerprint, isoSnap2.Fingerprint);
        Assert.False(isoReuse.TryFindReusableVerifiedCandidate(isoTask.Id, "default", null, null, isoSnap2, isoCfg, out _, out _));
        await isoVcs.ReleaseIsolationAsync(isoTask, deleteBranch: false, CancellationToken.None);

        // 2) Directory InPlaceBackup（未截断 -> 允许复用；StatIndexTruncated=true -> IsFingerprintReliable=false 拒绝复用）
        string ipRepo = Path.Combine(_tempRoot, "dir-ip-repo");
        Directory.CreateDirectory(ipRepo);
        await File.WriteAllTextAsync(Path.Combine(ipRepo, "f1.cs"), "1\n", TestGitHelper.Utf8NoBom);
        await File.WriteAllTextAsync(Path.Combine(ipRepo, "f2.cs"), "2\n", TestGitHelper.Utf8NoBom);
        await File.WriteAllTextAsync(Path.Combine(ipRepo, "f3.cs"), "3\n", TestGitHelper.Utf8NoBom);

        BoardProjectConfig ipOkCfg = new()
        {
            RepositoryId = "dir-ip-ok",
            RepositoryRoot = ipRepo,
            DataDirectory = Path.Combine(_tempRoot, "dir-ip-ok-data"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            InPlaceStatIndexMaxFiles = 100,
            VerifyCommands = ["dotnet test"]
        };

        using DirectorySnapshotWorkspaceProvider ipOkVcs = new(ipOkCfg);
        (TaskBoardService ipOkBoard, VerifiedTreeReuseService ipOkReuse, Lock ipOkLock) = CreateBoardAndReuseService(ipOkCfg, () => ipOkVcs);
        TaskItem ipOkTask = CreateAndBindTask(ipOkBoard, "Dir IP OK", ["f1.cs"]);
        VcsWorkspaceLease ipOkLease = await ipOkVcs.IsolateAsync(ipOkTask, CancellationToken.None);
        ipOkBoard.BindExecutionContext(ipOkTask.Id, "s-ipok", ipOkTask.Title, ipOkLease.BranchName, ipOkLease.WorkspacePath);
        ipOkTask = ipOkBoard.GetTask(ipOkTask.Id)!;

        VcsCandidateSnapshot ipOkSnap = await ipOkVcs.CaptureCandidateAsync(ipOkTask, CancellationToken.None);
        Assert.True(ipOkSnap.IsFingerprintReliable);
        lock (ipOkLock)
        {
            ipOkReuse.TryRecordVerifiedTreeUnderLock(
                ipOkTask.Id, "default", ipOkSnap.Fingerprint, ipOkSnap.CommitOrRevision,
                VerifiedTreeReuseService.ComputePresetCommandHash(ipOkCfg, "default"), "run-dip-ok", 1, out _, out _);
        }
        Assert.True(ipOkReuse.TryFindReusableVerifiedCandidate(ipOkTask.Id, "default", null, null, ipOkSnap, ipOkCfg, out _, out _));
        await ipOkVcs.ReleaseIsolationAsync(ipOkTask, deleteBranch: false, CancellationToken.None);

        // 截断模式：InPlaceStatIndexMaxFiles = 1 小于文件总数 3 -> StatIndexTruncated = true -> IsFingerprintReliable = false
        BoardProjectConfig ipTruncCfg = new()
        {
            RepositoryId = "dir-ip-trunc",
            RepositoryRoot = ipRepo,
            DataDirectory = Path.Combine(_tempRoot, "dir-ip-trunc-data"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            InPlaceStatIndexMaxFiles = 1,
            VerifyCommands = ["dotnet test"]
        };

        using DirectorySnapshotWorkspaceProvider ipTruncVcs = new(ipTruncCfg);
        (TaskBoardService ipTruncBoard, VerifiedTreeReuseService ipTruncReuse, Lock ipTruncLock) = CreateBoardAndReuseService(ipTruncCfg, () => ipTruncVcs);
        TaskItem ipTruncTask = CreateAndBindTask(ipTruncBoard, "Dir IP Trunc", ["f1.cs"]);
        VcsWorkspaceLease ipTruncLease = await ipTruncVcs.IsolateAsync(ipTruncTask, CancellationToken.None);
        ipTruncBoard.BindExecutionContext(ipTruncTask.Id, "s-iptr", ipTruncTask.Title, ipTruncLease.BranchName, ipTruncLease.WorkspacePath);
        ipTruncTask = ipTruncBoard.GetTask(ipTruncTask.Id)!;

        VcsCandidateSnapshot truncSnap = await ipTruncVcs.CaptureCandidateAsync(ipTruncTask, CancellationToken.None);
        Assert.False(truncSnap.IsFingerprintReliable);
        lock (ipTruncLock)
        {
            ipTruncReuse.TryRecordVerifiedTreeUnderLock(
                ipTruncTask.Id, "default", truncSnap.Fingerprint, truncSnap.CommitOrRevision,
                VerifiedTreeReuseService.ComputePresetCommandHash(ipTruncCfg, "default"), "run-dip-trunc", 1, out _, out _);
        }
        Assert.False(ipTruncReuse.TryFindReusableVerifiedCandidate(ipTruncTask.Id, "default", null, null, truncSnap, ipTruncCfg, out _, out string? truncReason));
        Assert.Equal("FINGERPRINT_UNRELIABLE", truncReason);
        await ipTruncVcs.ReleaseIsolationAsync(ipTruncTask, deleteBranch: false, CancellationToken.None);
    }

    // 行为: SVN Isolated 与 SVN InPlaceBackup 复用校验：修订号一致放行，SVN 修订号漂移或外部基线无法验证时置 IsFingerprintReliable=false 拒绝复用
    [Fact]
    public async Task VerifiedTreeReuse_SvnIsolatedAndInPlaceBackup_BlocksRevisionDriftAndUnverifiableBaseline()
    {
        // 1) SVN Isolated
        string svnIsoRepo = Path.Combine(_tempRoot, "svn-iso-repo");
        Directory.CreateDirectory(Path.Combine(svnIsoRepo, ".svn"));
        await File.WriteAllTextAsync(Path.Combine(svnIsoRepo, "s.cs"), "class S {}\n", TestGitHelper.Utf8NoBom);

        StubSvnProcessRunner isoSvnRunner = new() { CurrentRevision = "100" };
        BoardProjectConfig svnIsoCfg = new()
        {
            RepositoryId = "svn-iso",
            RepositoryRoot = svnIsoRepo,
            DataDirectory = Path.Combine(_tempRoot, "svn-iso-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "svn-iso-wt"),
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            VerifyCommands = ["dotnet test"]
        };

        using SvnWorkspaceProvider svnIsoVcs = new(svnIsoCfg, isoSvnRunner, NullLogger<SvnWorkspaceProvider>.Instance);
        (TaskBoardService svnIsoBoard, VerifiedTreeReuseService svnIsoReuse, Lock svnIsoLock) = CreateBoardAndReuseService(svnIsoCfg, () => svnIsoVcs);
        TaskItem svnIsoTask = CreateAndBindTask(svnIsoBoard, "SVN Iso", ["s.cs"]);
        VcsWorkspaceLease svnIsoLease = await svnIsoVcs.IsolateAsync(svnIsoTask, CancellationToken.None);
        svnIsoBoard.BindExecutionContext(svnIsoTask.Id, "s-si", svnIsoTask.Title, svnIsoLease.BranchName, svnIsoLease.WorkspacePath);
        svnIsoTask = svnIsoBoard.GetTask(svnIsoTask.Id)!;

        await File.WriteAllTextAsync(Path.Combine(svnIsoTask.WorktreePath!, "s.cs"), "class S { int A; }\n", TestGitHelper.Utf8NoBom);
        VcsCandidateSnapshot svnIsoSnap = await svnIsoVcs.CaptureCandidateAsync(svnIsoTask, CancellationToken.None);
        Assert.True(svnIsoSnap.IsFingerprintReliable);
        lock (svnIsoLock)
        {
            svnIsoReuse.TryRecordVerifiedTreeUnderLock(
                svnIsoTask.Id, "default", svnIsoSnap.Fingerprint, svnIsoSnap.CommitOrRevision,
                VerifiedTreeReuseService.ComputePresetCommandHash(svnIsoCfg, "default"), "run-svn-iso", 1, out _, out _);
        }
        Assert.True(svnIsoReuse.TryFindReusableVerifiedCandidate(svnIsoTask.Id, "default", null, null, svnIsoSnap, svnIsoCfg, out _, out _));
        await svnIsoVcs.ReleaseIsolationAsync(svnIsoTask, deleteBranch: false, CancellationToken.None);

        // 2) SVN InPlaceBackup
        string svnIpRepo = Path.Combine(_tempRoot, "svn-ip-repo");
        Directory.CreateDirectory(Path.Combine(svnIpRepo, ".svn"));
        Directory.CreateDirectory(Path.Combine(svnIpRepo, "src"));
        await File.WriteAllTextAsync(Path.Combine(svnIpRepo, "src", "code.cs"), "class C {}\n", TestGitHelper.Utf8NoBom);

        StubSvnProcessRunner ipSvnRunner = new() { CurrentRevision = "42" };
        BoardProjectConfig svnIpCfg = new()
        {
            RepositoryId = "svn-ip",
            RepositoryRoot = svnIpRepo,
            DataDirectory = Path.Combine(_tempRoot, "svn-ip-data"),
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            VerifyCommands = ["dotnet test"]
        };

        using SvnWorkspaceProvider svnIpVcs = new(svnIpCfg, ipSvnRunner, NullLogger<SvnWorkspaceProvider>.Instance);
        (TaskBoardService svnIpBoard, VerifiedTreeReuseService svnIpReuse, Lock svnIpLock) = CreateBoardAndReuseService(svnIpCfg, () => svnIpVcs);
        TaskItem svnIpTask = CreateAndBindTask(svnIpBoard, "SVN IP", ["src/"]);
        VcsWorkspaceLease svnIpLease = await svnIpVcs.IsolateAsync(svnIpTask, CancellationToken.None);
        Assert.True(svnIpLease.IsInPlace);
        svnIpBoard.BindExecutionContext(svnIpTask.Id, "s-sip", svnIpTask.Title, svnIpLease.BranchName, svnIpLease.WorkspacePath);
        svnIpTask = svnIpBoard.GetTask(svnIpTask.Id)!;

        await File.WriteAllTextAsync(Path.Combine(svnIpRepo, "src", "code.cs"), "class C { int V = 1; }\n", TestGitHelper.Utf8NoBom);
        ipSvnRunner.DirtyStatuses["src/code.cs"] = 'M';

        VcsCandidateSnapshot svnIpSnap = await svnIpVcs.CaptureCandidateAsync(svnIpTask, CancellationToken.None);
        Assert.True(svnIpSnap.IsFingerprintReliable);
        lock (svnIpLock)
        {
            svnIpReuse.TryRecordVerifiedTreeUnderLock(
                svnIpTask.Id, "default", svnIpSnap.Fingerprint, svnIpSnap.CommitOrRevision,
                VerifiedTreeReuseService.ComputePresetCommandHash(svnIpCfg, "default"), "run-svn-ip", 1, out _, out _);
        }
        Assert.True(svnIpReuse.TryFindReusableVerifiedCandidate(svnIpTask.Id, "default", null, null, svnIpSnap, svnIpCfg, out _, out _));

        // 外部 SVN 修订号漂移（42 -> 43）-> IsFingerprintReliable = false，拒绝复用
        ipSvnRunner.CurrentRevision = "43";
        VcsCandidateSnapshot driftedSnap = await svnIpVcs.CaptureCandidateAsync(svnIpTask, CancellationToken.None);
        Assert.False(driftedSnap.IsFingerprintReliable);
        Assert.False(svnIpReuse.TryFindReusableVerifiedCandidate(svnIpTask.Id, "default", null, null, driftedSnap, svnIpCfg, out _, out string? driftReason));
        Assert.Equal("FINGERPRINT_UNRELIABLE", driftReason);

        // 外部基线不可验证（svn info 失败）-> IsFingerprintReliable = false，拒绝复用
        ipSvnRunner.CurrentRevision = null;
        VcsCandidateSnapshot unverifiedSnap = await svnIpVcs.CaptureCandidateAsync(svnIpTask, CancellationToken.None);
        Assert.False(unverifiedSnap.IsFingerprintReliable);
        Assert.False(svnIpReuse.TryFindReusableVerifiedCandidate(svnIpTask.Id, "default", null, null, unverifiedSnap, svnIpCfg, out _, out _));

        await svnIpVcs.ReleaseIsolationAsync(svnIpTask, deleteBranch: false, CancellationToken.None);
    }

    // 行为: 运行前 Flaky 快照严防“一直绿、本轮首败”误判，并严格执行 5 重 Fail-Closed 判定
    [Fact]
    public void FlakySnapshotAndFiveFoldFailClosed_NeverMisclassifiesFirstFailure_AndEnforcesAllFiveGates()
    {
        TestProfilerService profiler = new();

        // 1) 用例 AlwaysGreen 连续绿 2 轮；用例 NeverPassed 连续失败 2 轮；用例 KnownFlaky 经历 绿->红->绿
        RecordSingleRun(profiler, "r1", [
            MakeCase("SuiteA", "AlwaysGreen", "Passed"),
            MakeCase("SuiteA", "NeverPassed", "Failed", "boom"),
            MakeCase("SuiteA", "KnownFlaky", "Passed")
        ]);
        RecordSingleRun(profiler, "r2", [
            MakeCase("SuiteA", "AlwaysGreen", "Passed"),
            MakeCase("SuiteA", "NeverPassed", "Failed", "boom"),
            MakeCase("SuiteA", "KnownFlaky", "Failed", "timeout flake")
        ]);
        RecordSingleRun(profiler, "r3", [
            MakeCase("SuiteA", "AlwaysGreen", "Passed"),
            MakeCase("SuiteA", "KnownFlaky", "Passed")
        ]);

        // 在 RecordRunResults 之前采样运行前快照
        IReadOnlySet<string> priorSnapshot = profiler.GetKnownFlakySnapshotBeforeRecord();
        Assert.Contains("SuiteA::KnownFlaky", priorSnapshot);
        Assert.DoesNotContain("SuiteA::AlwaysGreen", priorSnapshot);
        Assert.DoesNotContain("SuiteA::NeverPassed", priorSnapshot);

        // 反例 A：AlwaysGreen 本轮首败 -> 绝不得判为 AllFailuresKnownFlakyPriorToRun=true
        TestRunStepResult firstFailStep = MakeStep(
            "dotnet test",
            exitCode: 1,
            succeeded: false,
            outputSnippet: "Failed SuiteA.AlwaysGreen\nError Message:\n Assert.Equal() Failure",
            cases: [MakeCase("SuiteA", "AlwaysGreen", "Failed", "Assert.Equal() Failure")]);
        var firstFailAnalysis = TestExecutionQueueService.AnalyzeRunFailure(
            [firstFailStep], coverageDropTripped: false, failureMessage: "test failed", fullLogText: null, priorSnapshot);
        Assert.False(firstFailAnalysis.HasCompileError);
        Assert.False(firstFailAnalysis.AllFailuresKnownFlakyPriorToRun);
        Assert.Single(firstFailAnalysis.FailedCases);
        Assert.Empty(firstFailAnalysis.PriorFlakyMatchedCases);

        // 即使本轮随后写入 profiler，也不得影响本轮已采样的运行前判定
        RecordSingleRun(profiler, "r4", [MakeCase("SuiteA", "AlwaysGreen", "Failed", "Assert.Equal() Failure")]);
        Assert.False(firstFailAnalysis.AllFailuresKnownFlakyPriorToRun);

        // 正例：仅 1 个历史双态波动用例失败 + 无编译错 + 全部非零步有结构化报告 -> true
        TestRunStepResult flakyStep = MakeStep(
            "dotnet test",
            exitCode: 1,
            succeeded: false,
            outputSnippet: "Failed SuiteA.KnownFlaky\nError Message:\n transient port conflict",
            cases:
            [
                MakeCase("SuiteA", "AlwaysGreen", "Passed"),
                MakeCase("SuiteA", "KnownFlaky", "Failed", "transient port conflict")
            ]);
        var flakyAnalysis = TestExecutionQueueService.AnalyzeRunFailure(
            [flakyStep], coverageDropTripped: false, failureMessage: "test failed", fullLogText: null, priorSnapshot);
        Assert.False(flakyAnalysis.HasCompileError);
        Assert.True(flakyAnalysis.AllFailuresKnownFlakyPriorToRun);
        Assert.Equal("SuiteA::KnownFlaky", Assert.Single(flakyAnalysis.PriorFlakyMatchedCases));

        // 反例 B：FailedCases.Count == 0 恒为 false
        TestRunStepResult crashStep = MakeStep("dotnet test", exitCode: 139, succeeded: false, outputSnippet: "Segmentation fault", cases: null);
        var zeroFailedCasesAnalysis = TestExecutionQueueService.AnalyzeRunFailure(
            [crashStep], coverageDropTripped: false, failureMessage: "crash", fullLogText: null, priorSnapshot);
        Assert.False(zeroFailedCasesAnalysis.AllFailuresKnownFlakyPriorToRun);

        // 反例 C：另一非零步骤无结构化报告（混合 1 步已知 Flaky + 1 步无报告崩溃）-> false
        var mixedUnstructuredAnalysis = TestExecutionQueueService.AnalyzeRunFailure(
            [flakyStep, crashStep], coverageDropTripped: false, failureMessage: "mixed", fullLogText: null, priorSnapshot);
        Assert.False(mixedUnstructuredAnalysis.AllFailuresKnownFlakyPriorToRun);

        // 反例 D：超过 5 个已知 Flaky 同时失败（6 个）-> 触发 > 5 Fail-Closed -> false
        HashSet<string> sixFlakySnapshot = new(StringComparer.OrdinalIgnoreCase)
        {
            "S::F1", "S::F2", "S::F3", "S::F4", "S::F5", "S::F6"
        };
        TestRunStepResult sixFailStep = MakeStep(
            "dotnet test",
            exitCode: 1,
            succeeded: false,
            outputSnippet: "6 failed",
            cases:
            [
                MakeCase("S", "F1", "Failed", "e1"),
                MakeCase("S", "F2", "Failed", "e2"),
                MakeCase("S", "F3", "Failed", "e3"),
                MakeCase("S", "F4", "Failed", "e4"),
                MakeCase("S", "F5", "Failed", "e5"),
                MakeCase("S", "F6", "Failed", "e6")
            ]);
        var overCapAnalysis = TestExecutionQueueService.AnalyzeRunFailure(
            [sixFailStep], coverageDropTripped: false, failureMessage: "too many", fullLogText: null, sixFlakySnapshot);
        Assert.False(overCapAnalysis.AllFailuresKnownFlakyPriorToRun);

        // 反例 E：存在编译错误步骤 -> HasCompileError=true -> false
        TestRunStepResult compileStep = MakeStep(
            "dotnet build",
            exitCode: 1,
            succeeded: false,
            outputSnippet: "Src/Foo.cs(12,5): error CS1002: ; expected",
            cases: null);
        var compileAnalysis = TestExecutionQueueService.AnalyzeRunFailure(
            [flakyStep, compileStep], coverageDropTripped: false, failureMessage: "compile failed", fullLogText: null, priorSnapshot);
        Assert.True(compileAnalysis.HasCompileError);
        Assert.False(compileAnalysis.AllFailuresKnownFlakyPriorToRun);
    }

    // 行为: BuildFailureDiagnosticSummary 实现三档安全降级、单条 <= 140 字、三档均附完整日志路径且总额 <= 1.5 KB
    [Fact]
    public void TestRunRecord_BuildFailureDiagnosticSummary_ThreeTiersAndByteBudget()
    {
        const string logPath = @"D:\logs\run-t1-diag.log";

        // 档位 1：12 条失败用例 -> 仅展示 Top 10、单条 <= 140 字符、附完整日志且总字节 <= 1536
        List<TestRunFailedCaseSummary> twelveCases = Enumerable.Range(1, 12)
            .Select(i => new TestRunFailedCaseSummary
            {
                SuiteKey = "MySuite",
                CaseName = $"Case_{i:D2}",
                ErrorFirstLine = $"Assertion failure #{i}: " + new string('X', 200)
            })
            .ToList();
        TestRunRecord tier1Record = CreateFailedRecord(
            logPath,
            steps: [MakeStep("dotnet test AgentBoard.sln", exitCode: 1, succeeded: false, outputSnippet: "failed", cases: null)],
            failedCases: twelveCases,
            hasCompileError: false);
        string tier1Summary = tier1Record.BuildFailureDiagnosticSummary();
        Assert.True(Encoding.UTF8.GetByteCount(tier1Summary) <= TestRunRecord.DEFAULT_FAILURE_DIAGNOSTIC_MAX_BYTES);
        Assert.Contains($"完整日志：{logPath}", tier1Summary, StringComparison.Ordinal);
        Assert.Contains("exit=1", tier1Summary, StringComparison.Ordinal);
        Assert.Contains("MySuite.Case_01", tier1Summary, StringComparison.Ordinal);
        Assert.DoesNotContain("MySuite.Case_11", tier1Summary, StringComparison.Ordinal);
        foreach (string line in tier1Summary.Split('\n'))
        {
            if (line.StartsWith("- MySuite.Case_", StringComparison.Ordinal))
            {
                Assert.True(line.Length <= TestRunRecord.MAX_FAILED_CASE_LINE_CHARS, $"单条超长({line.Length}): {line}");
            }
        }

        // 档位 2：无 FailedCases 但 HasCompileError=true -> 提取前 5 条编译报错 + 完整日志
        StringBuilder compileOut = new();
        for (int i = 1; i <= 7; i++)
        {
            compileOut.AppendLine($"Src/File{i}.cs({i},10): error CS010{i}: symbol missing {i}");
        }
        TestRunRecord tier2Record = CreateFailedRecord(
            logPath,
            steps: [MakeStep("dotnet build AgentBoard.sln", exitCode: 1, succeeded: false, outputSnippet: compileOut.ToString(), cases: null)],
            failedCases: [],
            hasCompileError: true);
        string tier2Summary = tier2Record.BuildFailureDiagnosticSummary();
        Assert.True(Encoding.UTF8.GetByteCount(tier2Summary) <= TestRunRecord.DEFAULT_FAILURE_DIAGNOSTIC_MAX_BYTES);
        Assert.Contains($"完整日志：{logPath}", tier2Summary, StringComparison.Ordinal);
        Assert.Contains("error CS0101", tier2Summary, StringComparison.Ordinal);
        Assert.Contains("error CS0105", tier2Summary, StringComparison.Ordinal);
        Assert.DoesNotContain("error CS0106", tier2Summary, StringComparison.Ordinal);

        // 档位 3：无 FailedCases 且无编译错（进程崩溃/超时）-> 尾部诊断 <= 600 B + 完整日志
        StringBuilder crashOut = new();
        for (int i = 1; i <= 40; i++)
        {
            crashOut.AppendLine($"[trace-{i:D2}] verbose noise line " + new string('z', 40));
        }
        crashOut.AppendLine("Fatal error. Process aborted with exit code 134.");
        TestRunRecord tier3Record = CreateFailedRecord(
            logPath,
            steps: [MakeStep("dotnet test AgentBoard.sln", exitCode: 134, succeeded: false, outputSnippet: crashOut.ToString(), cases: null)],
            failedCases: [],
            hasCompileError: false);
        string tier3Summary = tier3Record.BuildFailureDiagnosticSummary();
        Assert.True(Encoding.UTF8.GetByteCount(tier3Summary) <= TestRunRecord.DEFAULT_FAILURE_DIAGNOSTIC_MAX_BYTES);
        Assert.Contains($"完整日志：{logPath}", tier3Summary, StringComparison.Ordinal);
        Assert.Contains("Fatal error. Process aborted with exit code 134.", tier3Summary, StringComparison.Ordinal);
        Assert.DoesNotContain("[trace-01]", tier3Summary, StringComparison.Ordinal);
    }

    // 行为: WorkflowValidator 对 approval -> verify(test_queue) 且 onFail 可达回 approval 发出 Warning POST_APPROVAL_VERIFY_ONFAIL_LOOP_RISK；
    //       改指专用 fix_tests_after_waiver -> confirm_tests_after_waiver 闭环或常规方案审批则零告警；desk-visual-lead SKILL.md 同步契约且 <= 5 KB
    [Fact]
    public void WorkflowValidator_AndVisualLeadSkill_EnforcePostApprovalVerifyAntiLoopTopology()
    {
        WorkflowCompiler compiler = new();

        const string badLoopYaml = """
            schemaVersion: 1
            id: visual-waiver-bad-loop
            name: 视觉豁免回环反例
            kind: workflow
            entry: implement
            maxTotalSteps: 30
            steps:
              - id: implement
                kind: agent
                workspace: isolated
                prompt: 实现视觉改动
                next: visual_approval
              - id: visual_approval
                kind: approval
                prompt: 请人工视觉审核
                requireNoteOnReject: true
                maxIterations: 3
                onMaxIterations: $escalate
                onApprove: confirm_tests_after_waiver
                onReject: implement
              - id: confirm_tests_after_waiver
                kind: verify
                mode: test_queue
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: deliver
                onFail: implement
              - id: deliver
                kind: deliver
                mode: merge_queue
            """;

        WorkflowCompileResult badCompiled = compiler.CompileFromYaml(badLoopYaml);
        Assert.True(badCompiled.Succeeded, string.Join(" | ", badCompiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        WorkflowDiagnostic loopWarning = Assert.Single(
            badCompiled.Diagnostics,
            d => string.Equals(d.Code, "POST_APPROVAL_VERIFY_ONFAIL_LOOP_RISK", StringComparison.Ordinal));
        Assert.True(loopWarning.IsWarning);
        Assert.Equal("confirm_tests_after_waiver", loopWarning.StepId);
        Assert.Contains("fix_tests_after_waiver", loopWarning.Message, StringComparison.Ordinal);

        const string goodClosedLoopYaml = """
            schemaVersion: 1
            id: visual-waiver-good-loop
            name: 视觉豁免专用闭环正例
            kind: workflow
            entry: implement
            maxTotalSteps: 30
            steps:
              - id: implement
                kind: agent
                workspace: isolated
                prompt: 实现视觉改动
                next: visual_approval
              - id: visual_approval
                kind: approval
                prompt: 请人工视觉审核
                requireNoteOnReject: true
                maxIterations: 3
                onMaxIterations: $escalate
                onApprove: confirm_tests_after_waiver
                onReject: implement
              - id: confirm_tests_after_waiver
                kind: verify
                mode: test_queue
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: deliver
                onFail: fix_tests_after_waiver
              - id: fix_tests_after_waiver
                kind: agent
                workspace: isolated
                prompt: 仅修复测试回归，不破坏已批准视觉基线
                next: confirm_tests_after_waiver
              - id: deliver
                kind: deliver
                mode: merge_queue
            """;

        WorkflowCompileResult goodCompiled = compiler.CompileFromYaml(goodClosedLoopYaml);
        Assert.True(goodCompiled.Succeeded, string.Join(" | ", goodCompiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.DoesNotContain(
            goodCompiled.Diagnostics,
            d => string.Equals(d.Code, "POST_APPROVAL_VERIFY_ONFAIL_LOOP_RISK", StringComparison.Ordinal));

        // 校验 plugin/skills/desk-visual-lead/SKILL.md 体积 <= 5 KB 且包含防回环与既有必含关键词
        string repoRoot = LocateRepoRoot();
        string visualSkillPath = Path.Combine(repoRoot, "plugin", "skills", "desk-visual-lead", "SKILL.md");
        Assert.True(File.Exists(visualSkillPath));
        byte[] rawBytes = File.ReadAllBytes(visualSkillPath);
        Assert.True(rawBytes.Length <= 5120, $"desk-visual-lead/SKILL.md 超过 5 KB 上限：{rawBytes.Length} B");
        string skillText = Encoding.UTF8.GetString(rawBytes);
        foreach (string required in new[]
        {
            "brick list --tag visual",
            "approval",
            "artifactPaths",
            "wf splice",
            "POST_APPROVAL_VERIFY_ONFAIL_LOOP_RISK",
            "fix_tests_after_waiver",
            "confirm_tests_after_waiver"
        })
        {
            Assert.Contains(required, skillText, StringComparison.Ordinal);
        }
    }

    private static (TaskBoardService Board, VerifiedTreeReuseService Reuse, Lock SyncRoot, GitVcsWorkspaceProvider Vcs)
        CreateGitBoardAndReuseService(BoardProjectConfig cfg, IProcessRunner runner)
    {
        GitWorkspaceManager gitMgr = new(cfg, runner);
        GitVcsWorkspaceProvider vcs = new(gitMgr, cfg, runner);
        (TaskBoardService board, VerifiedTreeReuseService reuse, Lock syncRoot) = CreateBoardAndReuseService(cfg, () => vcs, runner);
        return (board, reuse, syncRoot, vcs);
    }

    private static (TaskBoardService Board, VerifiedTreeReuseService Reuse, Lock SyncRoot)
        CreateBoardAndReuseService(BoardProjectConfig cfg, Func<IVcsWorkspaceProvider?> getVcs, IProcessRunner? runner = null)
    {
        SqliteTaskRepository taskRepo = new(cfg.ResolveDatabasePath());
        taskRepo.Initialize();
        TaskBoardService board = new(taskRepo, cfg, new BoardChangeNotifier());
        Lock syncRoot = new();
        VerifiedTreeReuseService reuse = new(board, runner ?? new ProcessRunner(), NullLogger.Instance, syncRoot, getVcs);
        return (board, reuse, syncRoot);
    }

    private static TaskItem CreateAndBindTask(TaskBoardService board, string title, List<string> scopes)
    {
        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = title,
            AllowedScopes = scopes,
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        return board.GetTask(task.Id)!;
    }

    private static void RecordSingleRun(TestProfilerService profiler, string runId, IReadOnlyList<ParsedTestCaseResult> cases)
    {
        bool anyFailed = cases.Any(static c => string.Equals(c.Outcome, "Failed", StringComparison.OrdinalIgnoreCase));
        TestRunStepResult step = MakeStep("dotnet test", exitCode: anyFailed ? 1 : 0, succeeded: !anyFailed, outputSnippet: string.Empty, cases: cases);
        profiler.RecordRunResults(new TestRunProfileInput
        {
            RunId = runId,
            TaskId = 1,
            VerifyPreset = "default",
            TotalWallDurationMs = 100,
            DefaultAllocatedCores = 2,
            Steps = [step]
        });
    }

    private static ParsedTestCaseResult MakeCase(string suite, string name, string outcome, string? err = null) => new()
    {
        SuiteKey = suite,
        CaseName = name,
        DurationMs = 15,
        Outcome = outcome,
        ErrorSummary = err
    };

    private static TestRunStepResult MakeStep(
        string command,
        int exitCode,
        bool succeeded,
        string outputSnippet,
        IReadOnlyList<ParsedTestCaseResult>? cases) => new()
    {
        Command = command,
        ExitCode = exitCode,
        Succeeded = succeeded,
        DurationMs = 50,
        OutputSnippet = outputSnippet,
        AllocatedCores = 2,
        CollectedReport = cases is null ? null : new ParsedTestReport { Format = "trx", Cases = cases }
    };

    private static TestRunRecord CreateFailedRecord(
        string logPath,
        IReadOnlyList<TestRunStepResult> steps,
        IReadOnlyList<TestRunFailedCaseSummary> failedCases,
        bool hasCompileError) => new()
    {
        RunId = "run-diag-1",
        TaskId = 1,
        TaskTitle = "Diag Test",
        Kind = Enum_TestRunKind.Preset,
        VerifyPreset = "default",
        WorkingDirectory = ".",
        Priority = 0,
        Status = Enum_TestRunStatus.Failed,
        EnqueuedAtUtc = DateTimeOffset.UtcNow,
        LogFilePath = logPath,
        Steps = steps,
        FailedCases = failedCases,
        HasCompileError = hasCompileError
    };

    private static string LocateRepoRoot()
    {
        DirectoryInfo? dir = new(AppContext.BaseDirectory);
        while (dir is not null)
        {
            if (File.Exists(Path.Combine(dir.FullName, "AgentBoard.sln")))
            {
                return dir.FullName;
            }
            dir = dir.Parent;
        }

        throw new InvalidOperationException("无法定位 AgentBoard.sln 仓库根目录。");
    }

    private sealed class StubSvnProcessRunner : IProcessRunner
    {
        public string? CurrentRevision { get; set; } = "42";
        public Dictionary<string, char> DirtyStatuses { get; } = new(StringComparer.OrdinalIgnoreCase);

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            if (arguments.Count >= 1 && arguments[0] == "info")
            {
                if (string.IsNullOrWhiteSpace(CurrentRevision))
                {
                    return Task.FromResult(new CommandExecutionResult { ExitCode = 1, StandardError = "svn: E155007: not a working copy" });
                }

                string stdout = arguments.Contains("--show-item")
                    ? CurrentRevision
                    : $"Revision: {CurrentRevision}\n";
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = stdout });
            }

            if (arguments.Count >= 1 && arguments[0] == "status")
            {
                StringBuilder sb = new();
                foreach ((string path, char status) in DirtyStatuses)
                {
                    sb.AppendLine($"{status}       {path}");
                }
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = sb.ToString() });
            }

            if (arguments.Count >= 1 && arguments[0] == "export")
            {
                return Task.FromResult(new CommandExecutionResult { ExitCode = 1, StandardError = "stub export fallback" });
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }
}
