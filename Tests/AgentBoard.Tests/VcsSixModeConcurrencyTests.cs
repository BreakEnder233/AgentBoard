using System.Collections.Concurrent;
using System.Text;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Protocol;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// 全 6-VCS（Git / SVN / Directory × Worktree / Isolated / InPlaceBackup）、ProcessRunner、
/// InPlaceLeaseLockStore、VcsCheckpointStore、ReadOnlyWorkspaceGuardService 与 CheckpointRollbackGuard 并发确定性回归测试。
/// </summary>
public sealed class VcsSixModeConcurrencyTests
{
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);

    // 行为: ProcessRunner.RunAsync 与 RunRawBytesAsync 在超时及取消路径下有界排空输出流且不抛 ObjectDisposedException
    [Fact]
    public async Task ProcessRunner_TimeoutAndCancellation_BoundStreamDrainAndDoNotThrowObjectDisposed()
    {
        using TempDirectoryScope temp = new("ab-proc-drain");
        ProcessRunner runner = new();

        string sleepExe = OperatingSystem.IsWindows() ? "cmd.exe" : "/bin/sh";
        string[] sleepArgs = OperatingSystem.IsWindows()
            ? ["/c", "echo READY && ping -n 20 127.0.0.1 >nul"]
            : ["-c", "echo READY; sleep 20"];

        // 1) RunAsync 超时路径：杀进程树并有界排空（不挂死）
        CommandExecutionResult textTimeout = await runner.RunAsync(
            sleepExe,
            sleepArgs,
            temp.RootPath,
            TimeSpan.FromMilliseconds(350),
            CancellationToken.None);
        Assert.True(textTimeout.TimedOut);
        Assert.Equal(-1, textTimeout.ExitCode);

        // 2) RunRawBytesAsync 超时路径
        RawCommandExecutionResult rawTimeout = await runner.RunRawBytesAsync(
            sleepExe,
            sleepArgs,
            temp.RootPath,
            TimeSpan.FromMilliseconds(350),
            CancellationToken.None);
        Assert.True(rawTimeout.TimedOut);
        Assert.Equal(-1, rawTimeout.ExitCode);

        // 3) RunAsync 取消路径：退出 using Process 前安全排空不泄漏 ObjectDisposedException
        using (CancellationTokenSource cancelCts = new(TimeSpan.FromMilliseconds(300)))
        {
            await Assert.ThrowsAnyAsync<OperationCanceledException>(() =>
                runner.RunAsync(sleepExe, sleepArgs, temp.RootPath, TimeSpan.FromSeconds(30), cancelCts.Token));
        }

        // 4) RunRawBytesAsync 取消路径
        using (CancellationTokenSource rawCancelCts = new(TimeSpan.FromMilliseconds(300)))
        {
            await Assert.ThrowsAnyAsync<OperationCanceledException>(() =>
                runner.RunRawBytesAsync(sleepExe, sleepArgs, temp.RootPath, TimeSpan.FromSeconds(30), rawCancelCts.Token));
        }
    }

    // 行为: Git Worktree 模式下 pending 租约在未终态且 DB 尚未绑定到精确新槽位时不被过早淘汰，且 CleanupOrphansAsync 锁内二次复核跳过新认领槽位
    [Fact]
    public async Task GitWorktree_PendingLeasePruneAndOrphanCleanupRecheck_ProtectActiveSlots()
    {
        using TempDirectoryScope temp = new("ab-git-wt-race");
        string repoDir = temp.CreateSubDirectory("repo");
        string worktreeRoot = temp.CreateSubDirectory("worktrees");
        string dataDir = temp.CreateSubDirectory("data");
        ProcessRunner runner = new();

        await TestGitHelper.InitRepoAsync(runner, repoDir);
        File.WriteAllText(Path.Combine(repoDir, "README.md"), "init\n", Utf8NoBom);
        await TestGitHelper.CommitAllAsync(runner, repoDir, "init");

        BoardProjectConfig config = new()
        {
            RepositoryRoot = repoDir,
            WorktreeRoot = worktreeRoot,
            DataDirectory = dataDir,
            BaseBranch = "main",
            RemoteName = string.Empty,
            AutoPush = false,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            WorktreePoolMaxSize = 1
        };

        SqliteTaskRepository db = new(Path.Combine(dataDir, "board.db"));
        db.Initialize();
        TaskBoardService board = new(db, config, new BoardChangeNotifier());

        // 1) 验证 WorktreeOccupancyTracker.PruneAndApplyPendingLeases：任务已有旧 WorktreePath(pool-0)，新租约 pool-1 在 DB 绑定前不得被淘汰
        TaskItem task1 = board.CreateTask(new CreateTaskRequest
        {
            Title = "Rebind slot task",
            Description = "test pending lease retention",
            PublishImmediately = true
        });
        _ = board.TryClaimNextQueuedTask(t => t.Id == task1.Id);
        string oldSlotPath = Path.Combine(worktreeRoot, "pool-0");
        string newSlotPath = Path.Combine(worktreeRoot, "pool-1");
        board.BindWorktreeLocation(task1.Id, "task/t-1", oldSlotPath, "abc1234");

        WorktreeOccupancyTracker tracker = new(board, occupiedWorktreePathsProvider: null);
        tracker.TrackActiveLease(newSlotPath, task1.Id);
        tracker.MarkLeaseSetupCompleted(newSlotPath);

        // DB 仍指向 pool-0（非精确新槽位 pool-1）-> pool-1 必须保持受保护
        HashSet<string> occupiedBeforeRebind = tracker.BuildOccupiedPathSet();
        Assert.Contains(WorktreeGitCommandHelper.NormalizePath(oldSlotPath), occupiedBeforeRebind);
        Assert.Contains(WorktreeGitCommandHelper.NormalizePath(newSlotPath), occupiedBeforeRebind);

        // DB 更新到精确新槽位 pool-1 后，仍受 DB 保护，且若任务进入终态后无未合入分支则淘汰
        board.BindWorktreeLocation(task1.Id, "task/t-1", newSlotPath, "abc1234");
        HashSet<string> occupiedAfterRebind = tracker.BuildOccupiedPathSet();
        Assert.Contains(WorktreeGitCommandHelper.NormalizePath(newSlotPath), occupiedAfterRebind);

        // 验证终态任务淘汰未绑定 pending 租约
        string thirdSlotPath = Path.Combine(worktreeRoot, "pool-2");
        tracker.TrackActiveLease(thirdSlotPath, task1.Id);
        tracker.MarkLeaseSetupCompleted(thirdSlotPath);
        board.CancelTask(task1.Id, Enum_CancelCascadePolicy.DetachDependents, "test cancel");
        HashSet<string> occupiedAfterCancel = tracker.BuildOccupiedPathSet();
        Assert.DoesNotContain(WorktreeGitCommandHelper.NormalizePath(thirdSlotPath), occupiedAfterCancel);

        // 2) 验证 CleanupOrphanWorktreesAsync 锁内二次复核占用集：跳过 ListOrphan 后被并发认领的活跃槽位
        GitWorkspaceManager gitManager = new(config, runner, boardService: board);
        TaskItem taskA = board.CreateTask(new CreateTaskRequest { Title = "Task A", Description = "A", PublishImmediately = true });
        TaskItem taskB = board.CreateTask(new CreateTaskRequest { Title = "Task B", Description = "B", PublishImmediately = true });
        _ = board.TryClaimNextQueuedTask(t => t.Id == taskA.Id);
        _ = board.TryClaimNextQueuedTask(t => t.Id == taskB.Id);

        WorktreeLease leaseA = await gitManager.CreateTaskWorktreeAsync(taskA.Id, CancellationToken.None);
        board.BindWorktreeLocation(taskA.Id, leaseA.BranchName, leaseA.WorktreePath, leaseA.BaseCommitHash);

        WorktreeLease leaseB = await gitManager.CreateTaskWorktreeAsync(taskB.Id, CancellationToken.None);
        board.BindWorktreeLocation(taskB.Id, leaseB.BranchName, leaseB.WorktreePath, leaseB.BaseCommitHash);

        // 取消 taskB 使其槽位变成孤儿（WorktreePoolMaxSize = 1）
        board.CancelTask(taskB.Id, Enum_CancelCascadePolicy.DetachDependents, "cancel B");
        // 故意不调用 RemoveTaskWorktreeAsync，而是直接用 ListOrphanWorktreesAsync 扫出已终态工单检出在分支上的可回收孤儿
        Dictionary<long, TaskItem> snapshotBefore = board.ListTasks(new TaskFilterQuery { IncludeArchived = true }).ToDictionary(t => t.Id);
        IReadOnlyList<OrphanWorktreeInfo> staleOrphans = await gitManager.ListOrphanWorktreesAsync(snapshotBefore, CancellationToken.None);
        OrphanWorktreeInfo? targetB = staleOrphans.FirstOrDefault(o =>
            string.Equals(WorktreeGitCommandHelper.NormalizePath(o.WorktreePath), WorktreeGitCommandHelper.NormalizePath(leaseB.WorktreePath), StringComparison.OrdinalIgnoreCase));
        Assert.NotNull(targetB);

        // 模拟 List -> Cleanup 间隙内，新工单 taskC 绑定/占用了该槽位
        TaskItem taskC = board.CreateTask(new CreateTaskRequest { Title = "Task C", Description = "C", PublishImmediately = true });
        _ = board.TryClaimNextQueuedTask(t => t.Id == taskC.Id);
        board.BindWorktreeLocation(taskC.Id, leaseB.BranchName, leaseB.WorktreePath, leaseB.BaseCommitHash);

        Dictionary<long, TaskItem> snapshotAfter = board.ListTasks(new TaskFilterQuery { IncludeArchived = true }).ToDictionary(t => t.Id);
        int cleaned = await gitManager.CleanupOrphanWorktreesAsync([targetB!], deleteBranches: true, snapshotAfter, CancellationToken.None);

        Assert.Equal(0, cleaned);
        Assert.True(Directory.Exists(leaseB.WorktreePath));
    }

    // 行为: Git InPlaceBackup 模式下 ForceFastForwardLocalMainAsync 拦截活跃原地写持有者与活跃只读委派租约，且检查点回滚强检活跃租约与非终态
    [Fact]
    public async Task GitInPlaceBackup_ForceFastForwardGuardsContention_AndRollbackEnforcesActiveLeaseAndNonTerminal()
    {
        using TempDirectoryScope temp = new("ab-git-inplace-race");
        string remoteDir = temp.CreateSubDirectory("remote.git");
        string repoDir = temp.CreateSubDirectory("repo");
        string dataDir = temp.CreateSubDirectory("data");
        ProcessRunner runner = new();

        await TestGitHelper.InitBareRepoAsync(runner, remoteDir);
        await TestGitHelper.InitRepoAsync(runner, repoDir);
        File.WriteAllText(Path.Combine(repoDir, "app.txt"), "v1\n", Utf8NoBom);
        await TestGitHelper.CommitAllAsync(runner, repoDir, "init");
        await TestGitHelper.RunGitOrThrowAsync(runner, repoDir, ["remote", "add", "origin", remoteDir]);
        await TestGitHelper.RunGitOrThrowAsync(runner, repoDir, ["push", "-u", "origin", "main"]);

        BoardProjectConfig config = new()
        {
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            BaseBranch = "main",
            RemoteName = "origin",
            AutoPush = true,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };

        InPlaceReadLeaseRegistry readLeaseRegistry = new();
        SqliteTaskRepository db = new(Path.Combine(dataDir, "board.db"));
        db.Initialize();
        TaskBoardService board = new(db, config, new BoardChangeNotifier(), inPlaceReadLeaseRegistry: readLeaseRegistry);
        GitWorkspaceManager gitManager = new(config, runner, boardService: board, inPlaceReadLeaseRegistry: readLeaseRegistry);
        GitVcsWorkspaceProvider provider = new(gitManager, config, runner);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "Git InPlace task",
            Description = "test git inplace guards",
            PublishImmediately = true
        });
        task = board.TryClaimNextQueuedTask(t => t.Id == task.Id)!;

        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        Assert.True(lease.IsInPlace);
        task.WorktreePath = lease.WorkspacePath;
        task.BranchName = lease.BranchName;
        task.BaselineCommitHash = lease.BaselineId;

        File.WriteAllText(Path.Combine(repoDir, "app.txt"), "v2-in-progress\n", Utf8NoBom);
        VcsCheckpointInfo cp1 = await provider.SaveCheckpointAsync(task, "cp1", CancellationToken.None);

        // 1) 活跃 InPlace 写持有者在场时，ForceFastForwardLocalMainAsync 必须拒绝且不得破坏本地修改
        FastForwardMainResult blockedByWrite = await gitManager.ForceFastForwardLocalMainAsync(cleanUntracked: true, CancellationToken.None);
        Assert.False(blockedByWrite.Succeeded);
        Assert.Contains($"#{task.Id}", blockedByWrite.Message, StringComparison.Ordinal);
        Assert.Equal("v2-in-progress\n", File.ReadAllText(Path.Combine(repoDir, "app.txt"), Utf8NoBom));

        // 2) 终态任务禁止回滚（对齐 SVN 强检非终态）
        TaskItem terminalCopy = new()
        {
            Id = task.Id,
            Title = task.Title,
            Status = Enum_TaskStatus.Cancelled,
            WorktreePath = task.WorktreePath,
            BranchName = task.BranchName,
            BaselineCommitHash = task.BaselineCommitHash
        };
        InvalidOperationException terminalRbEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            provider.RollbackToCheckpointAsync(terminalCopy, "cp-any", new VcsCheckpointRollbackOptions { Force = true }, CancellationToken.None));
        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", terminalRbEx.Message, StringComparison.Ordinal);

        // 3) 释放（回滚）后，IsRolledBack=true -> Save/Diff/Rollback 全部报 CHECKPOINT_WORKSPACE_INVALID
        task.Status = Enum_TaskStatus.Cancelled;
        await provider.ReleaseIsolationAsync(task, deleteBranch: true, CancellationToken.None);
        board.CancelTask(task.Id, Enum_CancelCascadePolicy.DetachDependents, "cancel inplace task");

        InvalidOperationException releasedSaveEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            provider.SaveCheckpointAsync(task, "after-release", CancellationToken.None));
        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", releasedSaveEx.Message, StringComparison.Ordinal);

        InvalidOperationException releasedRbEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            provider.RollbackToCheckpointAsync(task, cp1.CheckpointId, new VcsCheckpointRollbackOptions { Force = true }, CancellationToken.None));
        Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", releasedRbEx.Message, StringComparison.Ordinal);

        // 4) 活跃只读委派租约在场时，ForceFastForwardLocalMainAsync 必须拒绝
        Assert.True(readLeaseRegistry.Register("wfd_reader_1"));
        FastForwardMainResult blockedByReader = await gitManager.ForceFastForwardLocalMainAsync(cleanUntracked: false, CancellationToken.None);
        Assert.False(blockedByReader.Succeeded);
        Assert.Contains("只读", blockedByReader.Message, StringComparison.Ordinal);

        // 5) 释放只读委派租约后，ForceFastForwardLocalMainAsync 成功
        Assert.True(readLeaseRegistry.Release("wfd_reader_1"));
        FastForwardMainResult okFf = await gitManager.ForceFastForwardLocalMainAsync(cleanUntracked: false, CancellationToken.None);
        Assert.True(okFf.Succeeded, okFf.Message);
    }

    // 行为: InPlaceLeaseLockStore.TryGetActiveHolder 消除建立期盲区，且 VcsFileSystemHelper 原子写与共享读在并发争抢下零失败、零残留 .tmp
    [Fact]
    public async Task InPlaceLeaseLockStore_AndAtomicFileIo_EliminateInitBlindSpotAndSurviveConcurrency()
    {
        using TempDirectoryScope temp = new("ab-lease-atomic-io");
        BoardProjectConfig config = new()
        {
            RepositoryRoot = temp.CreateSubDirectory("repo"),
            DataDirectory = temp.CreateSubDirectory("data")
        };

        InPlaceLeaseLockStore store = new(config, InPlaceLeaseLockStore.DIRECTORY_MARKER_FILE);

        // 1) 建立期（Acquire 已落内存 _activeTaskId 但 manifest 尚未写盘，resolver 返回 Missing）：TryGetActiveHolder 必须识别为活跃
        store.Acquire(77, _ => InPlaceManifestState.Missing, id => $"conflict {id}");
        Assert.True(store.TryGetActiveHolder(_ => InPlaceManifestState.Missing, out long holderId));
        Assert.Equal(77, holderId);

        // 当 resolver 返回 Released 时，释放内存占位并返回 false
        Assert.False(store.TryGetActiveHolder(_ => InPlaceManifestState.Released, out long afterReleaseHolder));
        Assert.Equal(0, afterReleaseHolder);
        store.Release(77);

        // 2) 并发原子写与共享读压测
        string targetFile = Path.Combine(temp.RootPath, "concurrent-manifest.json");
        VcsFileSystemHelper.WriteTextAtomicWithRetry(targetFile, "{\"version\":0}");

        int workers = 6;
        int iterationsPerWorker = 25;
        ConcurrentBag<Exception> errors = [];
        Task[] tasks = Enumerable.Range(0, workers).Select(workerId => Task.Run(() =>
        {
            try
            {
                for (int i = 0; i < iterationsPerWorker; i++)
                {
                    if ((workerId + i) % 2 == 0)
                    {
                        string payload = JsonSerializer.Serialize(new { worker = workerId, step = i });
                        VcsFileSystemHelper.WriteTextAtomicWithRetry(targetFile, payload);
                    }
                    else
                    {
                        string json = VcsFileSystemHelper.ReadAllTextSharedWithRetry(targetFile);
                        using JsonDocument doc = JsonDocument.Parse(json);
                        Assert.Equal(JsonValueKind.Object, doc.RootElement.ValueKind);
                    }
                }
            }
            catch (Exception ex)
            {
                errors.Add(ex);
            }
        })).ToArray();

        await Task.WhenAll(tasks);
        Assert.Empty(errors);
        Assert.Empty(Directory.GetFiles(temp.RootPath, "*.tmp"));
    }

    // 行为: VcsCheckpointStore.PathLocks 改用 RefCountedAsyncLock，清理时安全退役不泄漏且支持并发读写与后续重建
    [Fact]
    public async Task VcsCheckpointStore_PathLocks_RetireCleanlyWithoutObjectDisposedException()
    {
        using TempDirectoryScope temp = new("ab-cp-lock-retire");
        string repoDir = temp.CreateSubDirectory("repo");
        string dataDir = temp.CreateSubDirectory("data");
        string sampleFile = Path.Combine(repoDir, "a.txt");
        File.WriteAllText(sampleFile, "hello", Utf8NoBom);

        BoardProjectConfig config = new()
        {
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory
        };

        VcsCheckpointStore store = new(config, Enum_VcsKind.Directory);
        string cpRoot = store.GetCheckpointsRootPath(901);

        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> delta = new(StringComparer.OrdinalIgnoreCase)
        {
            ["a.txt"] = new VcsCheckpointStore.CheckpointCaptureFile("a.txt", VcsFileChangeKind.Modified, sampleFile, 5, File.GetLastWriteTimeUtc(sampleFile).Ticks, null)
        };

        Task<VcsCheckpointInfo>[] saveTasks = Enumerable.Range(0, 6)
            .Select(i => store.SaveAsync(901, $"cp-{i}", Enum_WorkspaceIsolationMode.Isolated, "base-1", null, delta, CancellationToken.None))
            .ToArray();
        VcsCheckpointInfo[] saved = await Task.WhenAll(saveTasks);
        Assert.Equal(6, saved.Length);
        Assert.True(VcsCheckpointStore.HasCachedPathLockForDiagnostics(cpRoot));

        VcsCheckpointStore.CleanupTaskCheckpoints(config, Enum_VcsKind.Directory, 901);
        Assert.False(VcsCheckpointStore.HasCachedPathLockForDiagnostics(cpRoot));
        Assert.False(Directory.Exists(cpRoot));

        // 退役后再次保存与列出，验证重建新锁正常无 ObjectDisposedException
        VcsCheckpointInfo rebuilt = await store.SaveAsync(901, "rebuilt", Enum_WorkspaceIsolationMode.Isolated, "base-2", null, delta, CancellationToken.None);
        Assert.False(string.IsNullOrWhiteSpace(rebuilt.CheckpointId));
        IReadOnlyList<VcsCheckpointInfo> listed = await store.ListAsync(901, CancellationToken.None);
        Assert.Single(listed);

        VcsCheckpointStore.CleanupTaskCheckpoints(config, Enum_VcsKind.Directory, 901);
        Assert.False(VcsCheckpointStore.HasCachedPathLockForDiagnostics(cpRoot));
    }

    // 行为: Directory Isolated 并发写回由 _repoWriteLock 串行化；Directory InPlaceBackup 具备 64KB Watcher、溢出严格限定 ScopedRoots 有界补扫与优雅降级、回滚租约校验以及 CheckpointRollbackGuard 只读租约拦截
    [Fact]
    public async Task DirectoryIsolatedAndInPlace_ConcurrentApply_WatcherOverflowBoundedRescan_AndRollbackGuards()
    {
        // Part 1: Directory Isolated 并发 ApplyToBaselineAsync 串行化安全写回
        using (TempDirectoryScope isoTemp = new("ab-dir-iso-race"))
        {
            string repoDir = isoTemp.CreateSubDirectory("repo");
            string worktreeRoot = isoTemp.CreateSubDirectory("worktrees");
            string dataDir = isoTemp.CreateSubDirectory("data");
            File.WriteAllText(Path.Combine(repoDir, "a.txt"), "base-a", Utf8NoBom);
            File.WriteAllText(Path.Combine(repoDir, "b.txt"), "base-b", Utf8NoBom);

            BoardProjectConfig isoConfig = new()
            {
                RepositoryRoot = repoDir,
                WorktreeRoot = worktreeRoot,
                DataDirectory = dataDir,
                VcsKind = Enum_VcsKind.Directory,
                WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
            };

            using DirectorySnapshotWorkspaceProvider isoProvider = new(isoConfig);
            TaskItem t1 = new() { Id = 11, Title = "Dir Iso 1" };
            TaskItem t2 = new() { Id = 12, Title = "Dir Iso 2" };
            VcsWorkspaceLease l1 = await isoProvider.IsolateAsync(t1, CancellationToken.None);
            VcsWorkspaceLease l2 = await isoProvider.IsolateAsync(t2, CancellationToken.None);
            t1.WorktreePath = l1.WorkspacePath;
            t2.WorktreePath = l2.WorkspacePath;

            File.WriteAllText(Path.Combine(l1.WorkspacePath, "a.txt"), "updated-a", Utf8NoBom);
            File.WriteAllText(Path.Combine(l2.WorkspacePath, "b.txt"), "updated-b", Utf8NoBom);

            Task<VcsApplyResult> apply1 = isoProvider.ApplyToBaselineAsync(t1, null, null, CancellationToken.None);
            Task<VcsApplyResult> apply2 = isoProvider.ApplyToBaselineAsync(t2, null, null, CancellationToken.None);
            VcsApplyResult[] results = await Task.WhenAll(apply1, apply2);

            Assert.All(results, r => Assert.True(r.Succeeded, r.FailureReason));
            Assert.Equal("updated-a", File.ReadAllText(Path.Combine(repoDir, "a.txt"), Utf8NoBom));
            Assert.Equal("updated-b", File.ReadAllText(Path.Combine(repoDir, "b.txt"), Utf8NoBom));
        }

        // Part 2: Directory InPlaceBackup 64KB Watcher + 有界溢出补扫 + 优雅降级 + 回滚强检 + CheckpointRollbackGuard 只读租约拦截
        using (TempDirectoryScope inPlaceTemp = new("ab-dir-inplace-race"))
        {
            string repoDir = inPlaceTemp.CreateSubDirectory("repo");
            string dataDir = inPlaceTemp.CreateSubDirectory("data");
            Directory.CreateDirectory(Path.Combine(repoDir, "src"));
            Directory.CreateDirectory(Path.Combine(repoDir, "outside"));
            File.WriteAllText(Path.Combine(repoDir, "src", "keep.txt"), "v1", Utf8NoBom);
            File.WriteAllText(Path.Combine(repoDir, "outside", "f1.txt"), "o1", Utf8NoBom);
            File.WriteAllText(Path.Combine(repoDir, "outside", "f2.txt"), "o2", Utf8NoBom);

            BoardProjectConfig cfg = new()
            {
                RepositoryRoot = repoDir,
                DataDirectory = dataDir,
                VcsKind = Enum_VcsKind.Directory,
                WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
                InPlaceStatIndexMaxFiles = 1, // 强制触发 StatIndexTruncated = true
                SnapshotMaxFiles = 10,
                SnapshotMaxTotalBytes = 1024 * 1024
            };

            InPlaceReadLeaseRegistry readLeaseRegistry = new();
            SqliteTaskRepository db = new(Path.Combine(dataDir, "board.db"));
            db.Initialize();
            TaskBoardService board = new(db, cfg, new BoardChangeNotifier(), inPlaceReadLeaseRegistry: readLeaseRegistry);
            using DirectorySnapshotWorkspaceProvider provider = new(cfg);

            TaskItem task = board.CreateTask(new CreateTaskRequest
            {
                Title = "Dir InPlace Overflow",
                Description = "test bounded overflow",
                AllowedScopes = ["src/"],
                PublishImmediately = true
            });
            task = board.TryClaimNextQueuedTask(t => t.Id == task.Id)!;

            VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
            Assert.True(lease.IsInPlace);
            task.WorktreePath = lease.WorkspacePath;
            task.BaselineCommitHash = lease.BaselineId;

            // 验证 Watcher 缓冲区已提升至 64KB
            Assert.Equal(InPlaceFileWatcherRegistry.WATCHER_INTERNAL_BUFFER_SIZE_BYTES, provider.GetActiveWatcherBufferSizeForTest(task.Id));

            // 模拟 Watcher 丢事件并溢出：在 scoped 内与 scoped 外分别写入新文件
            provider.SimulateWatcherDropEventsAndOverflowForTest(task.Id);
            File.WriteAllText(Path.Combine(repoDir, "src", "missed_by_watcher.txt"), "new-in-scope", Utf8NoBom);
            File.WriteAllText(Path.Combine(repoDir, "outside", "unscanned_extra.txt"), "new-outside", Utf8NoBom);

            // 验证有界溢出补扫严格限定在 manifest.ScopedRoots 内：发现 src/ 文件且严禁越界扫描 outside/
            VcsCandidateSnapshot snap = await provider.CaptureCandidateAsync(task, CancellationToken.None);
            Assert.Contains("src/missed_by_watcher.txt", snap.ChangedPaths);
            Assert.DoesNotContain("outside/unscanned_extra.txt", snap.ChangedPaths);
            Assert.NotNull(provider.GetOverflowWarningForTest(task.Id));
            Assert.Contains("WATCHER_OVERFLOW", provider.GetOverflowWarningForTest(task.Id)!, StringComparison.Ordinal);

            // 保存检查点并测试 CheckpointRollbackGuard 在活跃只读委派租约存在时拒绝回滚
            VcsCheckpointInfo cp = await provider.SaveCheckpointAsync(task, "cp1", CancellationToken.None);
            Assert.True(readLeaseRegistry.Register("wfd_ro_block"));
            GovernanceGateException guardEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
                CheckpointRollbackGuard.ExecuteRollbackAsync(
                    task,
                    cp.CheckpointId,
                    new VcsCheckpointRollbackOptions { Force = true },
                    expectedRevision: null,
                    provider,
                    board,
                    workflowStateProbe: null,
                    actorChannel: "test",
                    CancellationToken.None));
            Assert.Equal(CliErrorCodes.CHECKPOINT_ROLLBACK_FORBIDDEN, guardEx.Code);
            Assert.Contains("只读", guardEx.Message, StringComparison.Ordinal);
            Assert.True(readLeaseRegistry.Release("wfd_ro_block"));

            // 释放后（IsRolledBack=true），回滚必须报 CHECKPOINT_WORKSPACE_INVALID（对齐 SVN）
            task.Status = Enum_TaskStatus.Cancelled;
            await provider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
            InvalidOperationException rbAfterRelease = await Assert.ThrowsAsync<InvalidOperationException>(() =>
                provider.RollbackToCheckpointAsync(task, "cp-missing", new VcsCheckpointRollbackOptions { Force = true }, CancellationToken.None));
            Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", rbAfterRelease.Message, StringComparison.Ordinal);

            // 测试无 ScopedRoots 时溢出不无界扫描大仓根目录而是优雅降级带警告
            TaskItem unscopedTask = board.CreateTask(new CreateTaskRequest
            {
                Title = "Dir InPlace Unscoped Overflow",
                Description = "no scopes"
            });
            VcsWorkspaceLease unscopedLease = await provider.IsolateAsync(unscopedTask, CancellationToken.None);
            unscopedTask.WorktreePath = unscopedLease.WorkspacePath;
            provider.SimulateWatcherOverflowForTest(unscopedTask.Id);
            _ = await provider.CaptureCandidateAsync(unscopedTask, CancellationToken.None);
            Assert.Contains("WATCHER_OVERFLOW_DEGRADED", provider.GetOverflowWarningForTest(unscopedTask.Id) ?? string.Empty, StringComparison.Ordinal);
            unscopedTask.Status = Enum_TaskStatus.Cancelled;
            await provider.ReleaseIsolationAsync(unscopedTask, deleteBranch: false, CancellationToken.None);
        }
    }

    // 行为: Directory InPlaceBackup 截断模式在 Watcher 溢出后扩范围并取消/回滚，以及初始预备份截断时，均绝不误删主仓既有文件
    [Fact]
    public async Task DirectoryInPlace_WatcherOverflowAfterScopeExpandOrTruncatedPreBackup_NeverDeletesPreExistingRepoFiles()
    {
        // 场景 A：StatIndex 截断 + Watcher 溢出 -> 扩范围 extra/ -> 既有文件 extra/preexisting.txt 不得误标 Added，取消/回滚零误删
        using (TempDirectoryScope temp = new("ab-dir-overflow-nodelete"))
        {
            string repoDir = temp.CreateSubDirectory("repo");
            string dataDir = temp.CreateSubDirectory("data");
            Directory.CreateDirectory(Path.Combine(repoDir, "src"));
            Directory.CreateDirectory(Path.Combine(repoDir, "extra"));
            File.WriteAllText(Path.Combine(repoDir, "src", "keep.txt"), "src-v1", Utf8NoBom);
            string preExistingPath = Path.Combine(repoDir, "extra", "preexisting.txt");
            File.WriteAllText(preExistingPath, "important-existing-content", Utf8NoBom);
            File.SetLastWriteTimeUtc(preExistingPath, DateTime.UtcNow.AddMinutes(-10));
            File.WriteAllText(Path.Combine(repoDir, "extra", "other.txt"), "other-existing", Utf8NoBom);
            File.SetLastWriteTimeUtc(Path.Combine(repoDir, "extra", "other.txt"), DateTime.UtcNow.AddMinutes(-10));

            BoardProjectConfig cfg = new()
            {
                RepositoryRoot = repoDir,
                DataDirectory = dataDir,
                VcsKind = Enum_VcsKind.Directory,
                WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
                InPlaceStatIndexMaxFiles = 1, // 强制 StatIndexTruncated = true，使 extra/preexisting.txt 不在 StatIndex 内
                SnapshotMaxFiles = 100,
                SnapshotMaxTotalBytes = 1024 * 1024
            };

            using DirectorySnapshotWorkspaceProvider provider = new(cfg);
            TaskItem task = new()
            {
                Id = 401,
                Title = "Dir InPlace Overflow Expand Rollback",
                AllowedScopes = ["src/"]
            };

            VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
            task.WorktreePath = lease.WorkspacePath;
            task.BaselineCommitHash = lease.BaselineId;

            VcsCheckpointInfo cp0 = await provider.SaveCheckpointAsync(task, "cp0", CancellationToken.None);

            // 1) 模拟 Watcher 溢出，再执行扩范围 extra/（fail-closed 拒绝把 extra/preexisting.txt 写入 Entries）
            provider.SimulateWatcherDropEventsAndOverflowForTest(task.Id);
            await provider.HydrateExpandedScopesAsync(task, ["extra/"], CancellationToken.None);

            // 2) 溢出补扫后，未改动的既有文件 extra/preexisting.txt 绝不得误判为 Added
            VcsCandidateSnapshot snapUntouched = await provider.CaptureCandidateAsync(task, CancellationToken.None);
            Assert.DoesNotContain("extra/preexisting.txt", snapUntouched.ChangedPaths);

            // 3) 若 extra/preexisting.txt 在隔离后被改动，必须按 Modified（非 Added）上报，且检查点回滚 fail-closed 返回 CHECKPOINT_BASELINE_UNAVAILABLE 零写入
            File.WriteAllText(preExistingPath, "touched-after-isolate", Utf8NoBom);
            File.SetLastWriteTimeUtc(preExistingPath, DateTime.UtcNow.AddSeconds(2));
            VcsCandidateSnapshot snapTouched = await provider.CaptureCandidateAsync(task, CancellationToken.None);
            Assert.True(snapTouched.Files.TryGetValue("extra/preexisting.txt", out VcsFileEntry? touchedEntry));
            Assert.Equal(VcsFileChangeKind.Modified, touchedEntry!.ChangeKind);

            VcsCheckpointRollbackResult cpRollback = await provider.RollbackToCheckpointAsync(
                task,
                cp0.CheckpointId,
                new VcsCheckpointRollbackOptions { Force = true },
                CancellationToken.None);
            Assert.False(cpRollback.Succeeded);
            Assert.Equal("CHECKPOINT_BASELINE_UNAVAILABLE", cpRollback.ErrorCode);
            Assert.True(File.Exists(preExistingPath));
            Assert.Equal("touched-after-isolate", File.ReadAllText(preExistingPath, Utf8NoBom));

            // 4) 同时在完整预备份的 src/ 中新建文件，取消任务触发 ReleaseIsolationAsync -> src/ 新建文件被安全清理，但 extra/preexisting.txt 与 extra/other.txt 完好无损
            string createdInBackedScope = Path.Combine(repoDir, "src", "brand_new.txt");
            File.WriteAllText(createdInBackedScope, "new-file", Utf8NoBom);
            task.Status = Enum_TaskStatus.Cancelled;
            await provider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);

            Assert.False(File.Exists(createdInBackedScope));
            Assert.True(File.Exists(preExistingPath));
            Assert.True(File.Exists(Path.Combine(repoDir, "extra", "other.txt")));
            Assert.Equal("other-existing", File.ReadAllText(Path.Combine(repoDir, "extra", "other.txt"), Utf8NoBom));
        }

        // 场景 B：初始预备份命中 SnapshotMaxFiles 截断（ScopeBackupTruncated = true）+ Watcher 溢出 + 取消回滚 -> 截断遗漏的既有文件绝不被误删
        using (TempDirectoryScope truncTemp = new("ab-dir-trunc-prebackup"))
        {
            string repoDir = truncTemp.CreateSubDirectory("repo");
            string dataDir = truncTemp.CreateSubDirectory("data");
            Directory.CreateDirectory(Path.Combine(repoDir, "src"));
            string f1 = Path.Combine(repoDir, "src", "a_existing.txt");
            string f2 = Path.Combine(repoDir, "src", "b_existing.txt");
            File.WriteAllText(f1, "keep-a", Utf8NoBom);
            File.WriteAllText(f2, "keep-b", Utf8NoBom);
            File.SetLastWriteTimeUtc(f1, DateTime.UtcNow.AddMinutes(-10));
            File.SetLastWriteTimeUtc(f2, DateTime.UtcNow.AddMinutes(-10));

            BoardProjectConfig cfg = new()
            {
                RepositoryRoot = repoDir,
                DataDirectory = dataDir,
                VcsKind = Enum_VcsKind.Directory,
                WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
                InPlaceStatIndexMaxFiles = 1,
                SnapshotMaxFiles = 1, // 强制初始 preBackupPatterns 截断
                SnapshotMaxTotalBytes = 1024 * 1024
            };

            using DirectorySnapshotWorkspaceProvider provider = new(cfg);
            TaskItem task = new()
            {
                Id = 402,
                Title = "Dir InPlace Truncated PreBackup",
                AllowedScopes = ["src/"]
            };

            VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
            task.WorktreePath = lease.WorkspacePath;
            task.BaselineCommitHash = lease.BaselineId;

            provider.SimulateWatcherDropEventsAndOverflowForTest(task.Id);
            task.Status = Enum_TaskStatus.Cancelled;
            await provider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);

            Assert.True(File.Exists(f1));
            Assert.True(File.Exists(f2));
            Assert.Equal("keep-a", File.ReadAllText(f1, Utf8NoBom));
            Assert.Equal("keep-b", File.ReadAllText(f2, Utf8NoBom));
        }
    }

    // 行为: SVN Isolated 并发写回由 _repoWriteLock 串行化；SVN InPlaceBackup 具备 64KB Watcher 且溢出时扩范围 fail-closed 保守保护
    [Fact]
    public async Task SvnIsolatedAndInPlace_ConcurrentApplySerialized_AndWatcherOverflowFailsClosedOnExpand()
    {
        // Part 1: SVN Isolated 并发 ApplyToBaselineAsync 串行化
        using (TempDirectoryScope isoTemp = new("ab-svn-iso-race"))
        {
            string repoDir = isoTemp.CreateSubDirectory("repo");
            string worktreeRoot = isoTemp.CreateSubDirectory("worktrees");
            string dataDir = isoTemp.CreateSubDirectory("data");
            File.WriteAllText(Path.Combine(repoDir, "x.txt"), "base-x", Utf8NoBom);
            File.WriteAllText(Path.Combine(repoDir, "y.txt"), "base-y", Utf8NoBom);

            BoardProjectConfig isoCfg = new()
            {
                RepositoryRoot = repoDir,
                WorktreeRoot = worktreeRoot,
                DataDirectory = dataDir,
                VcsKind = Enum_VcsKind.Svn,
                WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
                SvnAutoCommit = false
            };

            FakeSvnProcessRunner fakeSvn = new();
            using SvnWorkspaceProvider svnProvider = new(isoCfg, fakeSvn);
            TaskItem t1 = new() { Id = 21, Title = "SVN Iso 1", AllowedScopes = ["x.txt"] };
            TaskItem t2 = new() { Id = 22, Title = "SVN Iso 2", AllowedScopes = ["y.txt"] };
            VcsWorkspaceLease l1 = await svnProvider.IsolateAsync(t1, CancellationToken.None);
            VcsWorkspaceLease l2 = await svnProvider.IsolateAsync(t2, CancellationToken.None);
            t1.WorktreePath = l1.WorkspacePath;
            t2.WorktreePath = l2.WorkspacePath;

            File.WriteAllText(Path.Combine(l1.WorkspacePath, "x.txt"), "svn-x-v2", Utf8NoBom);
            File.WriteAllText(Path.Combine(l2.WorkspacePath, "y.txt"), "svn-y-v2", Utf8NoBom);

            VcsApplyResult[] applyResults = await Task.WhenAll(
                svnProvider.ApplyToBaselineAsync(t1, null, null, CancellationToken.None),
                svnProvider.ApplyToBaselineAsync(t2, null, null, CancellationToken.None));

            Assert.All(applyResults, r => Assert.True(r.Succeeded, r.FailureReason));
            Assert.Equal("svn-x-v2", File.ReadAllText(Path.Combine(repoDir, "x.txt"), Utf8NoBom));
            Assert.Equal("svn-y-v2", File.ReadAllText(Path.Combine(repoDir, "y.txt"), Utf8NoBom));
        }

        // Part 2: SVN InPlaceBackup 64KB Watcher + 溢出时扩范围 fail-closed
        using (TempDirectoryScope inPlaceTemp = new("ab-svn-inplace-race"))
        {
            string repoDir = inPlaceTemp.CreateSubDirectory("repo");
            string dataDir = inPlaceTemp.CreateSubDirectory("data");
            Directory.CreateDirectory(Path.Combine(repoDir, "src"));
            Directory.CreateDirectory(Path.Combine(repoDir, "extra"));
            File.WriteAllText(Path.Combine(repoDir, "src", "main.cs"), "v1", Utf8NoBom);
            string extraFile = Path.Combine(repoDir, "extra", "secret.cs");
            File.WriteAllText(extraFile, "orig", Utf8NoBom);
            File.SetLastWriteTimeUtc(extraFile, DateTime.UtcNow.AddMinutes(-5));

            BoardProjectConfig cfg = new()
            {
                RepositoryRoot = repoDir,
                DataDirectory = dataDir,
                VcsKind = Enum_VcsKind.Svn,
                WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
                SvnAutoCommit = false
            };

            FakeSvnProcessRunner fakeSvn = new();
            using SvnWorkspaceProvider svnProvider = new(cfg, fakeSvn);
            TaskItem task = new()
            {
                Id = 31,
                Title = "SVN InPlace Overflow Expand",
                AllowedScopes = ["src/"]
            };

            VcsWorkspaceLease lease = await svnProvider.IsolateAsync(task, CancellationToken.None);
            Assert.True(lease.IsInPlace);
            task.WorktreePath = lease.WorkspacePath;
            task.BaselineCommitHash = lease.BaselineId;

            Assert.Equal(InPlaceFileWatcherRegistry.WATCHER_INTERNAL_BUFFER_SIZE_BYTES, svnProvider.GetActiveWatcherBufferSizeForTest(task.Id));

            // 模拟 Watcher 溢出后执行扩范围水合：必须 fail-closed 拒绝将 extra/secret.cs 补录进 ScopeBackups
            svnProvider.SimulateWatcherOverflowForTest(task.Id);
            await svnProvider.HydrateExpandedScopesAsync(task, ["extra/"], CancellationToken.None);

            string manifestPath = Path.Combine(dataDir, "vcs-snapshots", $"svn-task-{task.Id}", "svn-inplace.json");
            Assert.True(File.Exists(manifestPath));
            SvnWorkspaceProvider.SvnInPlaceManifest? manifest = JsonSerializer.Deserialize<SvnWorkspaceProvider.SvnInPlaceManifest>(
                VcsFileSystemHelper.ReadAllTextSharedWithRetry(manifestPath),
                BoardJsonOptions.McpCompact);
            Assert.NotNull(manifest);
            Assert.DoesNotContain("extra/secret.cs", manifest!.ScopeBackups.Keys);
            Assert.DoesNotContain("extra/secret.cs", manifest.PreExistingDirty.Keys);
            Assert.Contains("extra/", manifest.ScopedRoots);

            // 终态工单禁止检查点回滚
            task.Status = Enum_TaskStatus.Done;
            InvalidOperationException termEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
                svnProvider.RollbackToCheckpointAsync(task, "cp-missing", new VcsCheckpointRollbackOptions { Force = true }, CancellationToken.None));
            Assert.Contains("CHECKPOINT_WORKSPACE_INVALID", termEx.Message, StringComparison.Ordinal);

            task.Status = Enum_TaskStatus.Cancelled;
            await svnProvider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
        }
    }

    // 行为: ReadOnlyWorkspaceGuardService 原子落盘无 .tmp 残留，且 RefreshSharedMainReadOnlyBaselines 绝不复活并发清理或外部删除的基线
    [Fact]
    public async Task ReadOnlyWorkspaceGuardService_AtomicPersistence_AndRefreshNeverResurrectsClearedBaselines()
    {
        using TempDirectoryScope temp = new("ab-ro-guard-race");
        string repoDir = temp.CreateSubDirectory("repo");
        string dataDir = temp.CreateSubDirectory("data");
        File.WriteAllText(Path.Combine(repoDir, "doc.txt"), "v1", Utf8NoBom);

        BoardProjectConfig config = new()
        {
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };

        ReadOnlyWorkspaceGuardService guard = new(config);

        // 1) 记录两条共享主仓基线：plan:1 与 plan:2
        _ = guard.RecordReadOnlyWorkspaceBaseline(1, "plan:1", repoDir);
        _ = guard.RecordReadOnlyWorkspaceBaseline(2, "plan:2", repoDir);

        string baselinesDir = Path.Combine(dataDir, "readonly-baselines");
        Assert.True(Directory.Exists(baselinesDir));
        Assert.Empty(Directory.GetFiles(baselinesDir, "*.tmp"));

        // 2) 清理 plan:1 后执行刷新，绝不得复活 plan:1，同时 plan:2 正常刷新到最新文件状态
        guard.ClearReadOnlyWorkspaceBaseline("plan:1");
        File.WriteAllText(Path.Combine(repoDir, "doc.txt"), "v2", Utf8NoBom);
        int refreshed = guard.RefreshSharedMainReadOnlyBaselines(repoDir);
        Assert.Equal(1, refreshed);

        ReadOnlyWorkspaceVerificationResult verifyCleared = guard.VerifyReadOnlyWorkspaceUntampered(1, "plan:1", throwOnViolation: false);
        Assert.False(verifyCleared.HadBaseline);
        ReadOnlyWorkspaceVerificationResult verifyKept = guard.VerifyReadOnlyWorkspaceUntampered(2, "plan:2", throwOnViolation: false);
        Assert.True(verifyKept.HadBaseline);
        Assert.True(verifyKept.Passed);

        // 3) 并发竞态压测：同时运行 RefreshSharedMainReadOnlyBaselines 与 ClearReadOnlyWorkspaceBaseline，
        //    WhenAll 后直接断言（不做二次 Clear）验证被清理项绝不复活且对应磁盘基线文件已不存在
        for (int round = 0; round < 12; round++)
        {
            long taskId = 100 + round;
            string scopeKey = $"plan:{taskId}";
            _ = guard.RecordReadOnlyWorkspaceBaseline(taskId, scopeKey, repoDir);
            File.WriteAllText(Path.Combine(repoDir, "doc.txt"), $"round-{round}", Utf8NoBom);

            Task refreshTask = Task.Run(() => guard.RefreshSharedMainReadOnlyBaselines(repoDir));
            Task clearTask = Task.Run(() => guard.ClearReadOnlyWorkspaceBaseline(scopeKey));
            await Task.WhenAll(refreshTask, clearTask);

            ReadOnlyWorkspaceVerificationResult verify = guard.VerifyReadOnlyWorkspaceUntampered(taskId, scopeKey, throwOnViolation: false);
            Assert.False(verify.HadBaseline);
            string expectedDiskFile = Path.Combine(baselinesDir, $"plan_{taskId}.json");
            Assert.False(File.Exists(expectedDiskFile));
        }

        Assert.Empty(Directory.GetFiles(baselinesDir, "*.tmp"));

        // 4) 模拟外部实例删除磁盘基线文件：新实例刷新后不应复活已删除基线
        ReadOnlyWorkspaceGuardService restartedGuard = new(config);
        Assert.True(restartedGuard.VerifyReadOnlyWorkspaceUntampered(2, "plan:2", throwOnViolation: false).HadBaseline);
        foreach (string f in Directory.GetFiles(baselinesDir, "*.json"))
        {
            File.Delete(f);
        }

        int refreshedAfterExternalDelete = restartedGuard.RefreshSharedMainReadOnlyBaselines(repoDir);
        Assert.Equal(0, refreshedAfterExternalDelete);
        Assert.Empty(Directory.GetFiles(baselinesDir, "*.json"));
        Assert.False(restartedGuard.VerifyReadOnlyWorkspaceUntampered(2, "plan:2", throwOnViolation: false).HadBaseline);
    }

    private sealed class FakeSvnProcessRunner : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => RunAsync(fileName, arguments, workingDirectory, timeout, options: null, cancellationToken);

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            ProcessExecutionOptions? options,
            CancellationToken cancellationToken)
        {
            string sub = arguments.Count > 0 ? arguments[0] : string.Empty;
            if (string.Equals(sub, "info", StringComparison.OrdinalIgnoreCase))
            {
                return Task.FromResult(new CommandExecutionResult
                {
                    ExitCode = 0,
                    StandardOutput = "42\n"
                });
            }

            if (string.Equals(sub, "status", StringComparison.OrdinalIgnoreCase))
            {
                return Task.FromResult(new CommandExecutionResult
                {
                    ExitCode = 0,
                    StandardOutput = string.Empty
                });
            }

            if (string.Equals(sub, "add", StringComparison.OrdinalIgnoreCase) ||
                string.Equals(sub, "delete", StringComparison.OrdinalIgnoreCase) ||
                string.Equals(sub, "revert", StringComparison.OrdinalIgnoreCase))
            {
                return Task.FromResult(new CommandExecutionResult
                {
                    ExitCode = 0,
                    StandardOutput = string.Empty
                });
            }

            return Task.FromResult(new CommandExecutionResult
            {
                ExitCode = 1,
                StandardError = $"unsupported fake svn subcommand: {sub}"
            });
        }

        public Task<RawCommandExecutionResult> RunRawBytesAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => RunRawBytesAsync(fileName, arguments, workingDirectory, timeout, options: null, cancellationToken);

        public Task<RawCommandExecutionResult> RunRawBytesAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            ProcessExecutionOptions? options,
            CancellationToken cancellationToken)
        {
            return Task.FromResult(new RawCommandExecutionResult
            {
                ExitCode = 1,
                StandardError = "not found"
            });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => RunShellCommandAsync(shellCommand, workingDirectory, timeout, options: null, cancellationToken);

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            ProcessExecutionOptions? options,
            CancellationToken cancellationToken)
        {
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0 });
        }
    }
}
