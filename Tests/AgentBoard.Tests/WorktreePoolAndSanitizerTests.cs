using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class WorktreePoolAndSanitizerTests : IDisposable
{
    private readonly string _rootDir;
    private readonly string _remoteBareDir;
    private readonly string _mainRepoDir;
    private readonly string _worktreeRootDir;
    private readonly string _dbPath;
    private readonly ProcessRunner _runner = new();

    public WorktreePoolAndSanitizerTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), "AgentBoardPoolB4Tests", Guid.NewGuid().ToString("N"));
        _remoteBareDir = Path.Combine(_rootDir, "remote.git");
        _mainRepoDir = Path.Combine(_rootDir, "repo");
        _worktreeRootDir = Path.Combine(_rootDir, "wt");
        _dbPath = Path.Combine(_rootDir, "board.db");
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
            // 忽略临时 Git 文件句柄延迟释放。
        }
    }

    // 行为: AgentBoard/常驻_merge在连续两次合并后保留目录与obj缓存并无条件清空content与运行残留
    [Fact]
    public async Task PersistentMergeWorktree_ReusesDirectoryAndObj_WhileAlwaysClearingRuntimeArtifacts()
    {
        await InitGitRepoAsync();
        BoardProjectConfig config = BuildConfig();
        GitWorkspaceManager manager = new(config, _runner);

        await RunMergeWithCommitAsync(manager, 1, "Engine/src/Core/Foo.cs", "class Foo {}\n", "feat 1");
        string mergePath = Path.Combine(_worktreeRootDir, WorktreePoolConsts.MERGE_SLOT_NAME);
        Assert.True(Directory.Exists(mergePath));
        Assert.False(File.Exists(Path.Combine(mergePath, ".pool-meta.json")));

        string objKeep = SeedObjFiles(mergePath);
        List<string> ghosts = SeedRuntimeGhostArtifacts(mergePath);

        MergeExecutionResult merge2 = await RunMergeWithCommitAsync(manager, 2, "Engine/src/Core/Bar.cs", "class Bar {}\n", "feat 2");
        Assert.True(merge2.Succeeded, merge2.FailureReason + "\n" + merge2.OutputLog);
        Assert.True(Directory.Exists(mergePath));
        Assert.True(File.Exists(objKeep));
        foreach (string ghost in ghosts)
        {
            Assert.False(File.Exists(ghost) || Directory.Exists(ghost), $"幽灵残留未被清理：{ghost}");
        }

        WorktreePoolSlotMetadata meta = manager.GetSlotMetadata(WorktreePoolConsts.MERGE_SLOT_NAME);
        Assert.False(meta.Dirty);
        Assert.Equal(merge2.MergedCommitHash, meta.LastCommitHash);
        Assert.Equal("HEAD", await RequireGitOutputAsync(["rev-parse", "--abbrev-ref", "HEAD"], mergePath));
    }

    // 行为: AgentBoard/常驻_merge复用失败时安全降级重建并在合并冲突中止后标记Dirty防止污染后续合入
    [Fact]
    public async Task PersistentMergeWorktree_RebuildsOnBrokenGit_AndMarksDirtyOnConflictAbort()
    {
        await InitGitRepoAsync();
        BoardProjectConfig config = BuildConfig();
        GitWorkspaceManager manager = new(config, _runner);

        await RunMergeWithCommitAsync(manager, 1, "README.md", "base-line\n", "update readme 1");
        string mergePath = Path.Combine(_worktreeRootDir, WorktreePoolConsts.MERGE_SLOT_NAME);
        string mergeGitFile = Path.Combine(mergePath, WorktreePoolConsts.GIT_FILE_NAME);
        File.SetAttributes(mergeGitFile, FileAttributes.Normal);
        await File.WriteAllTextAsync(mergeGitFile, "corrupted-gitdir");

        MergeExecutionResult rebuiltMerge = await RunMergeWithCommitAsync(manager, 2, "Engine/A.cs", "class A {}\n", "feat A");
        Assert.True(rebuiltMerge.Succeeded, rebuiltMerge.OutputLog);

        WorktreeLease conflictLease = await manager.CreateTaskWorktreeAsync(3, CancellationToken.None);
        await WriteAndCommitAsync(conflictLease.WorktreePath, "README.md", "conflicting-edit\n", "conflict readme");
        await RunMergeWithCommitAsync(manager, 4, "README.md", "winner-edit\n", "winner readme");

        string winnerObj = SeedObjFiles(mergePath);
        MergeExecutionResult conflictRes = await manager.RebaseVerifyAndMergeAsync(BuildTask(3, conflictLease), CancellationToken.None);
        Assert.False(conflictRes.Succeeded);
        Assert.Equal(Enum_MergeFailureKind.RebaseConflict, conflictRes.FailureKind);
        Assert.True(manager.GetSlotMetadata(WorktreePoolConsts.MERGE_SLOT_NAME).Dirty);
        Assert.Equal("HEAD", await RequireGitOutputAsync(["rev-parse", "--abbrev-ref", "HEAD"], mergePath));

        await RunMergeWithCommitAsync(manager, 5, "Engine/B.cs", "class B {}\n", "feat B");
        Assert.False(File.Exists(winnerObj));
    }

    // 行为: AgentBoard/工单池合并归还pool_0后清空WorktreePath且下一任务直接复用并清除运行残留
    [Fact]
    public async Task PoolLeaseAndReturn_ReusesPool0_ClearsTaskWorktreePath_AndCleansRuntimeGhostFiles()
    {
        await InitGitRepoAsync();
        (TaskBoardService board, GitWorkspaceManager manager, TaskExecutionCoordinator coordinator) = CreateFullHarness();

        TaskItem task1 = CreatePublishedTask(board, "池化合入单1");
        TaskItem claimed1 = board.TryClaimNextQueuedTask(coordinator.CanDispatchTask)!;
        await coordinator.DispatchClaimedTaskAsync(claimed1, CancellationToken.None);

        TaskItem bound1 = board.GetTaskDetail(task1.Id)!.Task;
        Assert.Equal("pool-0", Path.GetFileName(bound1.WorktreePath));

        await WriteAndCommitAsync(bound1.WorktreePath!, "Engine/src/Core/Feature1.cs", "class Feature1 {}\n", "feat 1");
        string keepObj = SeedObjFiles(bound1.WorktreePath!);
        List<string> ghosts = SeedRuntimeGhostArtifacts(bound1.WorktreePath!);

        board.MarkSubmittedForMerge(task1.Id, "done 1");
        await coordinator.ProcessMergeAsync(board.PeekNextMergeTask()!, CancellationToken.None);

        TaskItem done1 = board.GetTaskDetail(task1.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, done1.Status);
        Assert.Null(done1.WorktreePath);
        Assert.True(Directory.Exists(bound1.WorktreePath!));
        Assert.False((await RunGitAsync(["rev-parse", "--verify", done1.BranchName!], _mainRepoDir)).Succeeded);
        foreach (string ghost in ghosts)
        {
            Assert.False(File.Exists(ghost) || Directory.Exists(ghost), $"归还时未清理残留：{ghost}");
        }

        List<string> preLeaseGhosts = SeedRuntimeGhostArtifacts(bound1.WorktreePath!);
        TaskItem task2 = CreatePublishedTask(board, "池化复用单2");
        TaskItem claimed2 = board.TryClaimNextQueuedTask(coordinator.CanDispatchTask)!;
        await coordinator.DispatchClaimedTaskAsync(claimed2, CancellationToken.None);

        TaskItem bound2 = board.GetTaskDetail(task2.Id)!.Task;
        Assert.Equal(bound1.WorktreePath, bound2.WorktreePath);
        Assert.Equal($"task/t-{task2.Id}", bound2.BranchName);
        Assert.True(File.Exists(keepObj));
        foreach (string ghost in preLeaseGhosts)
        {
            Assert.False(File.Exists(ghost) || Directory.Exists(ghost), $"租借时未清理残留：{ghost}");
        }
    }

    // 行为: AgentBoard/构建配置变动或Godot脚本删改或Dirty标记时强制全清obj与bin而普通代码变动保留增量缓存
    [Theory]
    [InlineData("csproj", true)]
    [InlineData("directory-build", true)]
    [InlineData("global-json", true)]
    [InlineData("godot-delete", true)]
    [InlineData("godot-rename", true)]
    [InlineData("dirty-meta", true)]
    [InlineData("normal-cs-and-godot-add", false)]
    public async Task ArtifactSanitizer_ClearsBuildOutputsOnlyWhenTopologyInvalidatedOrDirty(string scenario, bool expectCleared)
    {
        await InitGitRepoAsync();
        await WriteAndCommitAsync(_mainRepoDir, "Engine/src/Core/Core.csproj", "<Project />\n", "init csproj");
        await WriteAndCommitAsync(_mainRepoDir, "Godot/galaxy-box/Scripts/OldHud.cs", "class OldHud {}\n", "init godot script");
        await RequireGitAsync(["push", "origin", "main"], _mainRepoDir);

        BoardProjectConfig config = BuildConfig();
        GitWorkspaceManager manager = new(config, _runner);
        WorktreeLease lease1 = await manager.CreateTaskWorktreeAsync(1, CancellationToken.None);
        string objEngine = SeedObjFiles(lease1.WorktreePath);
        string objGodot = Path.Combine(lease1.WorktreePath, "Godot", "galaxy-box", ".godot", "mono", "temp", "obj", "g.cache");
        string binGodot = Path.Combine(lease1.WorktreePath, "Godot", "galaxy-box", ".godot", "mono", "temp", "bin", "Debug", "g.dll");
        Directory.CreateDirectory(Path.GetDirectoryName(objGodot)!);
        Directory.CreateDirectory(Path.GetDirectoryName(binGodot)!);
        await File.WriteAllTextAsync(objGodot, "obj");
        await File.WriteAllTextAsync(binGodot, "bin");
        await manager.RemoveTaskWorktreeAsync(1, lease1.BranchName, lease1.WorktreePath, deleteBranch: true, CancellationToken.None);

        await ApplyTopologyChangeOnMainAsync(scenario);

        WorktreeLease lease2 = await manager.CreateTaskWorktreeAsync(2, CancellationToken.None);
        Assert.Equal(lease1.WorktreePath, lease2.WorktreePath);
        Assert.Equal(!expectCleared, File.Exists(objEngine));
        Assert.Equal(!expectCleared, File.Exists(objGodot));
        Assert.Equal(!expectCleared, File.Exists(binGodot));
    }

    // 行为: AgentBoard/服务重启后依据DB占用事实源保护活跃与未归档分支交付槽位且归档后自动释放回池
    [Fact]
    public async Task DatabaseOccupancySourceOfTruth_ProtectsActiveAndBranchDeliveredSlotsAcrossRestart()
    {
        await InitGitRepoAsync();
        (TaskBoardService board1, GitWorkspaceManager manager1, TaskExecutionCoordinator coord1) = CreateFullHarness();

        TaskItem activeTask = await DispatchAndCommitAsync(board1, coord1, "活跃任务", autoMerge: true, "a.txt", "a\n");
        TaskItem branchTask = await DispatchAndCommitAsync(board1, coord1, "分支交付任务", autoMerge: false, "b.txt", "b\n");
        TaskItem mergedTask = await DispatchAndCommitAsync(board1, coord1, "已合入任务", autoMerge: true, "c.txt", "c\n");

        await coord1.SubmitTaskDeliverableAsync(branchTask.Id, "branch ready", CancellationToken.None);
        board1.MarkSubmittedForMerge(mergedTask.Id, "merge ready");
        await coord1.ProcessMergeAsync(board1.PeekNextMergeTask()!, CancellationToken.None);

        string activeSlot = board1.GetTaskDetail(activeTask.Id)!.Task.WorktreePath!;
        string branchSlot = board1.GetTaskDetail(branchTask.Id)!.Task.WorktreePath!;
        Assert.Equal("pool-0", Path.GetFileName(activeSlot));
        Assert.Equal("pool-1", Path.GetFileName(branchSlot));
        Assert.Null(board1.GetTaskDetail(mergedTask.Id)!.Task.WorktreePath);
        Assert.True(Directory.Exists(branchSlot));

        // 模拟服务重启：用相同数据库重新构造全新的 TaskBoardService 与 GitWorkspaceManager
        (TaskBoardService board2, GitWorkspaceManager manager2, TaskExecutionCoordinator coord2) = CreateFullHarness();
        TaskItem newTask = CreatePublishedTask(board2, "重启后新单");
        await coord2.DispatchClaimedTaskAsync(board2.TryClaimNextQueuedTask(coord2.CanDispatchTask)!, CancellationToken.None);
        string reusedSlot = board2.GetTaskDetail(newTask.Id)!.Task.WorktreePath!;
        Assert.Equal("pool-2", Path.GetFileName(reusedSlot));
        Assert.NotEqual(activeSlot, reusedSlot);
        Assert.NotEqual(branchSlot, reusedSlot);

        // 人工归档分支交付工单后，pool-1 自动归还入池并可被下一单安全复用
        await coord2.ArchiveTaskAsync(branchTask.Id, archived: true, CancellationToken.None);
        Assert.Null(board2.GetTaskDetail(branchTask.Id)!.Task.WorktreePath);

        TaskItem afterArchiveTask = CreatePublishedTask(board2, "归档释放后复用单");
        await coord2.DispatchClaimedTaskAsync(board2.TryClaimNextQueuedTask(coord2.CanDispatchTask)!, CancellationToken.None);
        Assert.Equal(branchSlot, board2.GetTaskDetail(afterArchiveTask.Id)!.Task.WorktreePath);
    }

    // 行为: AgentBoard/重启恢复排队测试队列时丢弃已终结或WorktreePath不匹配的过期记录防止池槽易主串台
    [Fact]
    public void TestQueueRestorePersistedState_DiscardsStaleRecordsWithMismatchedWorktreeOrStatus()
    {
        Directory.CreateDirectory(_worktreeRootDir);
        string pool0 = Directory.CreateDirectory(Path.Combine(_worktreeRootDir, "pool-0")).FullName;
        string pool1 = Directory.CreateDirectory(Path.Combine(_worktreeRootDir, "pool-1")).FullName;
        string pool2 = Directory.CreateDirectory(Path.Combine(_worktreeRootDir, "pool-2")).FullName;

        BoardProjectConfig config = BuildConfig();
        config.VerifyCommands = ["echo ok"];
        SqliteTaskRepository taskRepo = new(_dbPath);
        taskRepo.Initialize();
        SqliteTestQueueStateRepository stateRepo = new(_dbPath);
        stateRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, config, notifier);

        TaskItem tDone = CreatePublishedTask(board, "已合并任务");
        board.TryClaimNextQueuedTask(_ => true);
        board.BindExecutionContext(tDone.Id, "s1", "t1", "task/t-1", pool0);
        board.MarkMergeSucceeded(tDone.Id, "commit1", clearWorktreeLocation: true);

        TaskItem tMoved = CreatePublishedTask(board, "易主改槽任务");
        board.TryClaimNextQueuedTask(_ => true);
        board.BindExecutionContext(tMoved.Id, "s2", "t2", "task/t-2", pool1);

        TaskItem tValid = CreatePublishedTask(board, "有效匹配任务");
        board.TryClaimNextQueuedTask(_ => true);
        board.BindExecutionContext(tValid.Id, "s3", "t3", "task/t-3", pool2);

        stateRepo.UpsertQueuedRun(BuildPersistedRun("run-done", tDone.Id, pool0));
        stateRepo.UpsertQueuedRun(BuildPersistedRun("run-moved", tMoved.Id, pool0));
        stateRepo.UpsertQueuedRun(BuildPersistedRun("run-valid", tValid.Id, pool2));

        board.Runtime.UpdateRuntimeSettings(null, null, queuesPaused: true);
        TestExecutionQueueService queue = new(board, _runner, notifier, NullLogger<TestExecutionQueueService>.Instance, stateRepository: stateRepo);

        TestQueueSnapshot snap = queue.GetSnapshot();
        Assert.Single(snap.Queued);
        Assert.Equal("run-valid", snap.Queued[0].RunId);
        Assert.Single(stateRepo.LoadQueuedRuns());
        Assert.Equal("run-valid", stateRepo.LoadQueuedRuns()[0].RunId);
    }

    // 行为: AgentBoard/pool_0遇Windows文件锁或活跃测试未结束时自动标为Quarantined并切换借出pool_1绝不卡死派发
    [Fact]
    public async Task QuarantineOnWindowsFileLockAndActiveTest_SwitchesToPool1WithoutBlockingDispatch()
    {
        await InitGitRepoAsync();
        BoardProjectConfig config = BuildConfig();
        StubBusyTestCoordinator busyTests = new();
        GitWorkspaceManager manager = new(config, _runner, testSlotCoordinator: busyTests);

        WorktreeLease lease1 = await manager.CreateTaskWorktreeAsync(1, CancellationToken.None);
        string pool0 = lease1.WorktreePath;
        busyTests.ActiveTaskIds.Add(1);
        await manager.RemoveTaskWorktreeAsync(1, lease1.BranchName, pool0, deleteBranch: true, CancellationToken.None);
        Assert.True(manager.GetSlotMetadata("pool-0").Quarantined);

        WorktreeLease lease2 = await manager.CreateTaskWorktreeAsync(2, CancellationToken.None);
        string pool1 = lease2.WorktreePath;
        Assert.Equal("pool-1", Path.GetFileName(pool1));
        await manager.RemoveTaskWorktreeAsync(2, lease2.BranchName, pool1, deleteBranch: true, CancellationToken.None);

        // 在 pool-1 真实持有 FileShare.None 锁住 content 文件，模拟 Windows 句柄占用导致清理失败
        string lockedFile = Path.Combine(pool1, "Engine", "src", "Core", "bin", "Debug", "net10.0", "content", "locked.dat");
        Directory.CreateDirectory(Path.GetDirectoryName(lockedFile)!);
        await File.WriteAllTextAsync(lockedFile, "locked");
        using FileStream lockStream = new(lockedFile, FileMode.Open, FileAccess.ReadWrite, FileShare.None);

        WorktreeLease lease3 = await manager.CreateTaskWorktreeAsync(3, CancellationToken.None);
        Assert.True(manager.GetSlotMetadata("pool-1").Quarantined);
        Assert.Equal("pool-2", Path.GetFileName(lease3.WorktreePath));
    }

    // 行为: AgentBoard/孤儿检测保护健康空闲槽并识别超容或隔离或损坏槽以及历史t_*目录且可清理
    [Fact]
    public async Task ListOrphanWorktreesAndCleanup_HandlesPoolSlotsCapacityQuarantineAndLegacyDirs()
    {
        await InitGitRepoAsync();
        BoardProjectConfig config = BuildConfig();
        config.WorktreePoolMaxSize = 10;

        List<string> occupied = [];
        GitWorkspaceManager manager = new(config, _runner, occupiedWorktreePathsProvider: () => occupied);
        await RunMergeWithCommitAsync(manager, 100, "seed.txt", "seed\n", "seed merge");

        WorktreeLease l1 = await CreateTrackedLeaseAsync(manager, occupied, 1); // pool-0 (占用)
        WorktreeLease l2 = await CreateTrackedLeaseAsync(manager, occupied, 2); // pool-1 (归还成健康空闲)
        WorktreeLease l3 = await CreateTrackedLeaseAsync(manager, occupied, 3); // pool-2 (归还后超容量)
        WorktreeLease l4 = await CreateTrackedLeaseAsync(manager, occupied, 4); // pool-3 (锁住隔离)
        WorktreeLease l5 = await CreateTrackedLeaseAsync(manager, occupied, 5); // pool-4 (.git 损坏)

        await ReleaseTrackedLeaseAsync(manager, occupied, 2, l2);
        await ReleaseTrackedLeaseAsync(manager, occupied, 3, l3);
        await QuarantineWithLockedTempFileAsync(manager, occupied, 4, l4);
        occupied.Remove(l5.WorktreePath);
        File.Delete(Path.Combine(l5.WorktreePath, WorktreePoolConsts.GIT_FILE_NAME));

        config.WorktreePoolMaxSize = 2;
        string legacy88 = Path.Combine(_worktreeRootDir, "t-88");
        await RequireGitAsync(["worktree", "add", "-B", "task/t-88", legacy88, "main"], _mainRepoDir);

        IReadOnlyList<OrphanWorktreeInfo> orphans = await manager.ListOrphanWorktreesAsync(new Dictionary<long, TaskItem>(), CancellationToken.None);
        HashSet<string> orphanFolders = orphans.Select(o => Path.GetFileName(o.WorktreePath)).ToHashSet(StringComparer.OrdinalIgnoreCase);

        Assert.Equal(["pool-2", "pool-3", "pool-4", "t-88"], orphanFolders.OrderBy(x => x).ToArray());
        int cleaned = await manager.CleanupOrphanWorktreesAsync(orphans, deleteBranches: true, CancellationToken.None);
        Assert.Equal(4, cleaned);
        Assert.True(Directory.Exists(l1.WorktreePath));
        Assert.True(Directory.Exists(l2.WorktreePath));
        Assert.True(Directory.Exists(Path.Combine(_worktreeRootDir, WorktreePoolConsts.MERGE_SLOT_NAME)));
        Assert.False(File.Exists(Path.Combine(_worktreeRootDir, WorktreePoolConsts.POOL_META_FOLDER, "pool-3.json")));
    }

    // 行为: AgentBoard/DI容器注册GitWorkspaceManager后可自动注入TaskBoardService正常解析实例
    [Fact]
    public void DependencyInjection_ResolvesGitWorkspaceManagerWithTaskBoardService()
    {
        BoardProjectConfig config = BuildConfig();
        ServiceCollection services = new();
        services.AddSingleton(config);
        services.AddSingleton<BoardChangeNotifier>();
        services.AddSingleton<BoardRuntimeController>();
        services.AddSingleton<ITaskRepository>(_ =>
        {
            SqliteTaskRepository repo = new(_dbPath);
            repo.Initialize();
            return repo;
        });
        services.AddSingleton<TaskBoardService>();
        services.AddSingleton<IProcessRunner, ProcessRunner>();
        services.AddSingleton<IGitWorkspaceManager, GitWorkspaceManager>();

        using ServiceProvider provider = services.BuildServiceProvider();
        IGitWorkspaceManager resolved = provider.GetRequiredService<IGitWorkspaceManager>();
        Assert.IsType<GitWorkspaceManager>(resolved);
    }

    private (TaskBoardService Board, GitWorkspaceManager Manager, TaskExecutionCoordinator Coordinator) CreateFullHarness()
    {
        BoardProjectConfig config = BuildConfig();
        SqliteTaskRepository repo = new(_dbPath);
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        BoardRuntimeController runtime = new(config, notifier);
        TaskBoardService board = new(repo, config, notifier, runtimeController: runtime);
        GitWorkspaceManager manager = new(config, _runner, runtimeController: runtime, boardService: board);
        SessionWakeHub wakeHub = new(notifier);
        HarnessAdapterRegistry registry = new([new StubAdapter()]);
        TaskExecutionCoordinator coordinator = new(board, manager, registry, wakeHub, NullLogger<TaskExecutionCoordinator>.Instance);
        return (board, manager, coordinator);
    }

    private async Task<TaskItem> DispatchAndCommitAsync(
        TaskBoardService board,
        TaskExecutionCoordinator coordinator,
        string title,
        bool autoMerge,
        string relativeFile,
        string content)
    {
        TaskItem created = board.CreateTask(new CreateTaskRequest
        {
            Title = title,
            AutoMerge = autoMerge,
            AdapterName = "stub",
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(coordinator.CanDispatchTask)!;
        await coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        TaskItem updated = board.GetTaskDetail(created.Id)!.Task;
        await WriteAndCommitAsync(updated.WorktreePath!, relativeFile, content, $"commit {title}");
        return updated;
    }

    private async Task<MergeExecutionResult> RunMergeWithCommitAsync(
        GitWorkspaceManager manager,
        long taskId,
        string relativeFile,
        string content,
        string message)
    {
        WorktreeLease lease = await manager.CreateTaskWorktreeAsync(taskId, CancellationToken.None);
        await WriteAndCommitAsync(lease.WorktreePath, relativeFile, content, message);
        MergeExecutionResult res = await manager.RebaseVerifyAndMergeAsync(BuildTask(taskId, lease), CancellationToken.None);
        await manager.RemoveTaskWorktreeAsync(taskId, lease.BranchName, lease.WorktreePath, deleteBranch: true, CancellationToken.None);
        return res;
    }

    private static async Task<WorktreeLease> CreateTrackedLeaseAsync(GitWorkspaceManager manager, List<string> occupied, long taskId)
    {
        WorktreeLease lease = await manager.CreateTaskWorktreeAsync(taskId, CancellationToken.None);
        occupied.Add(lease.WorktreePath);
        return lease;
    }

    private static async Task ReleaseTrackedLeaseAsync(GitWorkspaceManager manager, List<string> occupied, long taskId, WorktreeLease lease)
    {
        occupied.Remove(lease.WorktreePath);
        await manager.RemoveTaskWorktreeAsync(taskId, lease.BranchName, lease.WorktreePath, deleteBranch: true, CancellationToken.None);
    }

    private static async Task QuarantineWithLockedTempFileAsync(GitWorkspaceManager manager, List<string> occupied, long taskId, WorktreeLease lease)
    {
        occupied.Remove(lease.WorktreePath);
        string lockedFile = Path.Combine(lease.WorktreePath, "Temp", "lock.bin");
        Directory.CreateDirectory(Path.GetDirectoryName(lockedFile)!);
        await File.WriteAllTextAsync(lockedFile, "x");
        using FileStream fs = new(lockedFile, FileMode.Open, FileAccess.ReadWrite, FileShare.None);
        await manager.RemoveTaskWorktreeAsync(taskId, lease.BranchName, lease.WorktreePath, deleteBranch: true, CancellationToken.None);
    }

    private async Task ApplyTopologyChangeOnMainAsync(string scenario)
    {
        if (scenario == "dirty-meta")
        {
            string metaPath = Path.Combine(_worktreeRootDir, WorktreePoolConsts.POOL_META_FOLDER, "pool-0.json");
            string text = await File.ReadAllTextAsync(metaPath);
            await File.WriteAllTextAsync(metaPath, text.Replace("\"Dirty\": false", "\"Dirty\": true", StringComparison.Ordinal));
            return;
        }

        await RequireGitAsync(["pull", "origin", "main"], _mainRepoDir);
        switch (scenario)
        {
            case "csproj":
                await WriteAndCommitAsync(_mainRepoDir, "Engine/src/Core/Core.csproj", "<Project><PropertyGroup /></Project>\n", "edit csproj");
                break;
            case "directory-build":
                await WriteAndCommitAsync(_mainRepoDir, "Directory.Build.props", "<Project />\n", "add Directory.Build.props");
                break;
            case "global-json":
                await WriteAndCommitAsync(_mainRepoDir, "global.json", "{}\n", "add global.json");
                break;
            case "godot-delete":
                File.Delete(Path.Combine(_mainRepoDir, "Godot", "galaxy-box", "Scripts", "OldHud.cs"));
                await RequireGitAsync(["add", "-A"], _mainRepoDir);
                await RequireGitAsync(["commit", "-m", "delete godot script"], _mainRepoDir);
                break;
            case "godot-rename":
                string oldScript = Path.Combine(_mainRepoDir, "Godot", "galaxy-box", "Scripts", "OldHud.cs");
                string newScript = Path.Combine(_mainRepoDir, "Godot", "galaxy-box", "Scripts", "RenamedHud.cs");
                File.Move(oldScript, newScript);
                await RequireGitAsync(["add", "-A"], _mainRepoDir);
                await RequireGitAsync(["commit", "-m", "rename godot script"], _mainRepoDir);
                break;
            default:
                await WriteAndCommitAsync(_mainRepoDir, "Engine/src/Core/Helper.cs", "class Helper {}\n", "add cs");
                await WriteAndCommitAsync(_mainRepoDir, "Godot/galaxy-box/Scripts/NewHud.cs", "class NewHud {}\n", "add godot cs");
                break;
        }
        await RequireGitAsync(["push", "origin", "main"], _mainRepoDir);
    }

    private static string SeedObjFiles(string root)
    {
        string objFile = Path.Combine(root, "Engine", "src", "Core", "obj", "Debug", "net10.0", "cached.txt");
        Directory.CreateDirectory(Path.GetDirectoryName(objFile)!);
        File.WriteAllText(objFile, "obj-cache");
        string godotObj = Path.Combine(root, "Godot", "galaxy-box", ".godot", "mono", "temp", "obj", "godot.cache");
        Directory.CreateDirectory(Path.GetDirectoryName(godotObj)!);
        File.WriteAllText(godotObj, "godot-cache");
        return objFile;
    }

    private static List<string> SeedRuntimeGhostArtifacts(string root)
    {
        List<string> paths =
        [
            Path.Combine(root, "Engine", "src", "Core", "bin", "Debug", "net10.0", "content", "ghost.dat"),
            Path.Combine(root, "Engine", "tests", "Core.Tests", "bin", "Debug", "net10.0", "TestContent", "ghost.dat"),
            Path.Combine(root, "Godot", "galaxy-box", ".godot", "mono", "temp", "bin", "Debug", "content", "ghost.dat"),
            Path.Combine(root, "TestResults", "trx.xml"),
            Path.Combine(root, "Engine", "tests", "Core.Tests", "TestResults", "inner.trx"),
            Path.Combine(root, "Temp", "tmp.txt"),
            Path.Combine(root, "local", "db.txt"),
            Path.Combine(root, "saves", "s1.sav"),
            Path.Combine(root, "Engine", "tests", "Core.Tests", "bin", "Debug", "net10.0", "testhost.exe")
        ];

        foreach (string p in paths)
        {
            Directory.CreateDirectory(Path.GetDirectoryName(p)!);
            File.WriteAllText(p, "ghost");
        }
        return paths;
    }

    private static PersistedQueuedTestRun BuildPersistedRun(string runId, long taskId, string workdir) => new()
    {
        RunId = runId,
        TaskId = taskId,
        TaskTitle = $"Task {taskId}",
        Kind = Enum_TestRunKind.Preset,
        VerifyPreset = "default",
        WorkingDirectory = workdir,
        Priority = 50,
        EnqueuedAtUtc = DateTimeOffset.UtcNow
    };

    private static TaskItem CreatePublishedTask(TaskBoardService board, string title) =>
        board.CreateTask(new CreateTaskRequest { Title = title, AdapterName = "stub", PublishImmediately = true });

    private BoardProjectConfig BuildConfig() => new()
    {
        RepositoryName = "PoolB4Repo",
        RepositoryRoot = _mainRepoDir,
        BaseBranch = "main",
        RemoteName = "origin",
        AutoPush = true,
        DefaultAdapter = "stub",
        WorktreeRoot = _worktreeRootDir,
        DataDirectory = _rootDir
    };

    private static TaskItem BuildTask(long id, WorktreeLease lease) => new()
    {
        Id = id,
        Title = $"Task-{id}",
        BranchName = lease.BranchName,
        WorktreePath = lease.WorktreePath,
        Status = Enum_TaskStatus.MergeQueued
    };

    private async Task InitGitRepoAsync()
    {
        Directory.CreateDirectory(_remoteBareDir);
        Directory.CreateDirectory(_mainRepoDir);
        await RequireGitAsync(["init", "--bare", "--initial-branch=main"], _remoteBareDir);
        await RequireGitAsync(["init", "--initial-branch=main"], _mainRepoDir);
        await RequireGitAsync(["config", "user.name", "AgentBoard Test"], _mainRepoDir);
        await RequireGitAsync(["config", "user.email", "test@agentboard.local"], _mainRepoDir);
        await RequireGitAsync(["remote", "add", "origin", _remoteBareDir], _mainRepoDir);
        await WriteAndCommitAsync(_mainRepoDir, ".gitignore", "[Bb]in/\n[Oo]bj/\n.godot/\nTestResults/\n/Temp/\nlocal/\n/saves/\n", "add gitignore");
        await WriteAndCommitAsync(_mainRepoDir, "README.md", "init\n", "initial");
        await RequireGitAsync(["push", "-u", "origin", "main"], _mainRepoDir);
    }

    private async Task WriteAndCommitAsync(string repoPath, string relativeFile, string content, string message)
    {
        string full = Path.Combine(repoPath, relativeFile.Replace('/', Path.DirectorySeparatorChar));
        Directory.CreateDirectory(Path.GetDirectoryName(full)!);
        await File.WriteAllTextAsync(full, content);
        await RequireGitAsync(["add", "-A"], repoPath);
        await RequireGitAsync(["commit", "-m", message], repoPath);
    }

    private async Task<string> RequireGitOutputAsync(IReadOnlyList<string> args, string dir)
    {
        CommandExecutionResult res = await RunGitAsync(args, dir);
        Assert.True(res.Succeeded, $"git {string.Join(' ', args)} failed: {res.CombinedOutput}");
        return res.StandardOutput.Trim();
    }

    private async Task RequireGitAsync(IReadOnlyList<string> args, string dir)
    {
        CommandExecutionResult res = await RunGitAsync(args, dir);
        Assert.True(res.Succeeded, $"git {string.Join(' ', args)} failed: {res.CombinedOutput}");
    }

    private Task<CommandExecutionResult> RunGitAsync(IReadOnlyList<string> args, string dir) =>
        _runner.RunAsync("git", args, dir, TimeSpan.FromSeconds(30), CancellationToken.None);

    private sealed class StubBusyTestCoordinator : ITestSlotCoordinator
    {
        public HashSet<long> ActiveTaskIds { get; } = [];
        public Task<T> RunWithMergeVerifySlotAsync<T>(long taskId, string taskTitle, string verifyPreset, Func<CancellationToken, Action<int, int, string>, Task<T>> action, CancellationToken cancellationToken) =>
            action(cancellationToken, (_, _, _) => { });
        public bool TryFindReusableVerifiedTree(long taskId, string verifyPreset, string treeHash, out string? verifiedRunId)
        {
            verifiedRunId = null;
            return false;
        }
        public bool HasActiveOrQueuedRunForTask(long taskId) => ActiveTaskIds.Contains(taskId);
    }

    private sealed class StubAdapter : IHarnessAdapter
    {
        public string Name => "stub";
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = $"sess-{request.Task.Id}", SessionTitle = request.SessionTitle, OpenHint = "s" });
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle, OpenHint = sessionId });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<IReadOnlyList<string>> ListTaskSessionIdsAsync(long taskId, CancellationToken cancellationToken) => Task.FromResult<IReadOnlyList<string>>([]);
        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? currentTitle, string mergedCommitHash, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
