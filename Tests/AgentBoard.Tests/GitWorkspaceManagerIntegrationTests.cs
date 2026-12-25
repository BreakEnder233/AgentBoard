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

public sealed class GitWorkspaceManagerIntegrationTests : IDisposable
{
    private readonly string _rootDir;
    private readonly string _remoteBareDir;
    private readonly string _mainRepoDir;
    private readonly string _worktreeRootDir;
    private readonly ProcessRunner _runner = new();

    public GitWorkspaceManagerIntegrationTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), "AgentBoardGitTests", Guid.NewGuid().ToString("N"));
        _remoteBareDir = Path.Combine(_rootDir, "remote.git");
        _mainRepoDir = Path.Combine(_rootDir, "repo");
        _worktreeRootDir = Path.Combine(_rootDir, "wt");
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
            // 临时 Git 文件句柄释放延迟时忽略清理失败。
        }
    }

    [Fact]
    public async Task ParallelWorktrees_MergeSequentiallyAndPushToRemote_WithoutTouchingDirtyMainWorkspace()
    {
        await InitializeRemoteAndLocalRepoAsync();

        // 在主工作区故意制造未提交脏改动，验证合并流程绝不破坏主工作区。
        string dirtyFilePath = Path.Combine(_mainRepoDir, "local-wip.txt");
        await File.WriteAllTextAsync(dirtyFilePath, "user-uncommitted-work");

        BoardProjectConfig config = BuildConfig();
        GitWorkspaceManager manager = new(config, _runner);

        WorktreeLease lease1 = await manager.CreateTaskWorktreeAsync(1, CancellationToken.None);
        WorktreeLease lease2 = await manager.CreateTaskWorktreeAsync(2, CancellationToken.None);

        await File.WriteAllTextAsync(Path.Combine(lease1.WorktreePath, "feature-a.txt"), "A\n");
        await CommitAllAsync(lease1.WorktreePath, "add feature A");

        await File.WriteAllTextAsync(Path.Combine(lease2.WorktreePath, "feature-b.txt"), "B\n");
        await CommitAllAsync(lease2.WorktreePath, "add feature B");

        TaskItem task1 = BuildTask(1, lease1);
        TaskItem task2 = BuildTask(2, lease2);

        MergeExecutionResult merge1 = await manager.RebaseVerifyAndMergeAsync(task1, CancellationToken.None);
        MergeExecutionResult merge2 = await manager.RebaseVerifyAndMergeAsync(task2, CancellationToken.None);

        Assert.True(merge1.Succeeded, merge1.FailureReason + "\n" + merge1.OutputLog);
        Assert.True(merge1.PushedToRemote);
        Assert.True(merge1.LocalBaseBranchUpdated, merge1.OutputLog);
        Assert.False(string.IsNullOrWhiteSpace(merge1.MergedCommitHash));

        Assert.True(merge2.Succeeded, merge2.FailureReason + "\n" + merge2.OutputLog);
        Assert.True(merge2.PushedToRemote);
        Assert.True(merge2.LocalBaseBranchUpdated, merge2.OutputLog);
        Assert.NotEqual(merge1.MergedCommitHash, merge2.MergedCommitHash);

        // 验证远端 main 与本地 main 都已自动快进并包含两个并发任务的新文件。
        CommandExecutionResult lsTree = await RunGitAsync(["ls-tree", "--name-only", "HEAD"], _remoteBareDir);
        Assert.Contains("feature-a.txt", lsTree.StandardOutput);
        Assert.Contains("feature-b.txt", lsTree.StandardOutput);

        CommandExecutionResult localHead = await RunGitAsync(["rev-parse", "HEAD"], _mainRepoDir);
        Assert.Equal(merge2.MergedCommitHash, localHead.StandardOutput.Trim());
        Assert.True(File.Exists(Path.Combine(_mainRepoDir, "feature-a.txt")));
        Assert.True(File.Exists(Path.Combine(_mainRepoDir, "feature-b.txt")));

        // 验证主工作区的未跟踪文件完好无损。
        Assert.Equal("user-uncommitted-work", await File.ReadAllTextAsync(dirtyFilePath));
    }

    [Fact]
    public async Task LocalMainFastForward_SkipsWhenTrackedFileDirty_AndCatchesUpOnNextMerge()
    {
        await InitializeRemoteAndLocalRepoAsync();
        BoardProjectConfig config = BuildConfig();
        GitWorkspaceManager manager = new(config, _runner);

        string readmePath = Path.Combine(_mainRepoDir, "README.md");
        await File.WriteAllTextAsync(readmePath, "local-tracked-wip\n");

        WorktreeLease lease1 = await manager.CreateTaskWorktreeAsync(31, CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(lease1.WorktreePath, "step1.txt"), "1\n");
        await CommitAllAsync(lease1.WorktreePath, "add step 1");

        MergeExecutionResult merge1 = await manager.RebaseVerifyAndMergeAsync(BuildTask(31, lease1), CancellationToken.None);
        Assert.True(merge1.Succeeded, merge1.FailureReason + "\n" + merge1.OutputLog);
        Assert.True(merge1.PushedToRemote);
        Assert.False(merge1.LocalBaseBranchUpdated);
        Assert.Equal("local-tracked-wip\n", await File.ReadAllTextAsync(readmePath));

        // 还原主工作区已跟踪文件的修改，并保留一个无关未跟踪文件，下一次合并应将本地 main 一次性快进追平。
        await RequireGitAsync(["checkout", "--", "README.md"], _mainRepoDir);
        string untrackedUid = Path.Combine(_mainRepoDir, "sample.cs.uid");
        await File.WriteAllTextAsync(untrackedUid, "uid://sample");

        WorktreeLease lease2 = await manager.CreateTaskWorktreeAsync(32, CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(lease2.WorktreePath, "step2.txt"), "2\n");
        await CommitAllAsync(lease2.WorktreePath, "add step 2");

        MergeExecutionResult merge2 = await manager.RebaseVerifyAndMergeAsync(BuildTask(32, lease2), CancellationToken.None);
        Assert.True(merge2.Succeeded, merge2.FailureReason + "\n" + merge2.OutputLog);
        Assert.True(merge2.LocalBaseBranchUpdated, merge2.OutputLog);

        CommandExecutionResult localHead = await RunGitAsync(["rev-parse", "HEAD"], _mainRepoDir);
        Assert.Equal(merge2.MergedCommitHash, localHead.StandardOutput.Trim());
        Assert.True(File.Exists(Path.Combine(_mainRepoDir, "step1.txt")));
        Assert.True(File.Exists(Path.Combine(_mainRepoDir, "step2.txt")));
        Assert.Equal("uid://sample", await File.ReadAllTextAsync(untrackedUid));
    }

    [Fact]
    public async Task LocalOnlyAutoPushDisabled_MergesSequentiallyIntoLocalMain()
    {
        await InitializeRemoteAndLocalRepoAsync();
        BoardProjectConfig config = BuildConfig();
        config.AutoPush = false;
        GitWorkspaceManager manager = new(config, _runner);

        WorktreeLease lease1 = await manager.CreateTaskWorktreeAsync(41, CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(lease1.WorktreePath, "local-a.txt"), "A\n");
        await CommitAllAsync(lease1.WorktreePath, "local A");
        MergeExecutionResult merge1 = await manager.RebaseVerifyAndMergeAsync(BuildTask(41, lease1), CancellationToken.None);
        Assert.True(merge1.Succeeded, merge1.FailureReason + "\n" + merge1.OutputLog);
        Assert.False(merge1.PushedToRemote);
        Assert.True(merge1.LocalBaseBranchUpdated);

        WorktreeLease lease2 = await manager.CreateTaskWorktreeAsync(42, CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(lease2.WorktreePath, "local-b.txt"), "B\n");
        await CommitAllAsync(lease2.WorktreePath, "local B");
        MergeExecutionResult merge2 = await manager.RebaseVerifyAndMergeAsync(BuildTask(42, lease2), CancellationToken.None);
        Assert.True(merge2.Succeeded, merge2.FailureReason + "\n" + merge2.OutputLog);
        Assert.False(merge2.PushedToRemote);
        Assert.True(merge2.LocalBaseBranchUpdated);

        CommandExecutionResult localHead = await RunGitAsync(["rev-parse", "HEAD"], _mainRepoDir);
        Assert.Equal(merge2.MergedCommitHash, localHead.StandardOutput.Trim());
        Assert.True(File.Exists(Path.Combine(_mainRepoDir, "local-a.txt")));
        Assert.True(File.Exists(Path.Combine(_mainRepoDir, "local-b.txt")));
    }

    [Fact]
    public async Task RebaseVerifyAndMerge_FailsOnDirtyWorktreeConflictOrVerifyFailure()
    {
        await InitializeRemoteAndLocalRepoAsync();

        BoardProjectConfig config = BuildConfig();
        GitWorkspaceManager manager = new(config, _runner);

        // 场景1：Worktree 有未提交改动被拒绝合并。
        WorktreeLease dirtyLease = await manager.CreateTaskWorktreeAsync(10, CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(dirtyLease.WorktreePath, "dirty.txt"), "uncommitted");
        MergeExecutionResult dirtyMerge = await manager.RebaseVerifyAndMergeAsync(BuildTask(10, dirtyLease), CancellationToken.None);
        Assert.False(dirtyMerge.Succeeded);
        Assert.Equal(Enum_MergeFailureKind.WorkspaceInvalid, dirtyMerge.FailureKind);
        Assert.Contains("未提交", dirtyMerge.FailureReason);

        // 场景2：两分支修改同一行，第二个分支 rebase 冲突失败。
        WorktreeLease conflictA = await manager.CreateTaskWorktreeAsync(11, CancellationToken.None);
        WorktreeLease conflictB = await manager.CreateTaskWorktreeAsync(12, CancellationToken.None);

        await File.WriteAllTextAsync(Path.Combine(conflictA.WorktreePath, "README.md"), "line-from-A\n");
        await CommitAllAsync(conflictA.WorktreePath, "edit by A");
        MergeExecutionResult okA = await manager.RebaseVerifyAndMergeAsync(BuildTask(11, conflictA), CancellationToken.None);
        Assert.True(okA.Succeeded);

        await File.WriteAllTextAsync(Path.Combine(conflictB.WorktreePath, "README.md"), "line-from-B\n");
        await CommitAllAsync(conflictB.WorktreePath, "edit by B");
        MergeExecutionResult conflictResult = await manager.RebaseVerifyAndMergeAsync(BuildTask(12, conflictB), CancellationToken.None);
        Assert.False(conflictResult.Succeeded);
        Assert.Equal(Enum_MergeFailureKind.RebaseConflict, conflictResult.FailureKind);
        Assert.Equal(okA.MergedCommitHash, conflictResult.BaseHeadHash);
        Assert.Contains("冲突", conflictResult.FailureReason);

        // 场景3：验证命令失败时阻止合并推送。
        BoardProjectConfig failVerifyConfig = BuildConfig();
        failVerifyConfig.VerifyCommands = ["exit 1"];
        GitWorkspaceManager verifyManager = new(failVerifyConfig, _runner);

        WorktreeLease verifyLease = await verifyManager.CreateTaskWorktreeAsync(13, CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(verifyLease.WorktreePath, "check.txt"), "ok\n");
        await CommitAllAsync(verifyLease.WorktreePath, "add check");
        MergeExecutionResult verifyResult = await verifyManager.RebaseVerifyAndMergeAsync(BuildTask(13, verifyLease), CancellationToken.None);
        Assert.False(verifyResult.Succeeded);
        Assert.Equal(Enum_MergeFailureKind.VerifyFailed, verifyResult.FailureKind);
        Assert.Contains("验证失败", verifyResult.FailureReason);
    }

    [Fact]
    public async Task InspectCommits_BranchDelivery_AndOrphanWorktreeCleanup_WorkEndToEnd()
    {
        await InitializeRemoteAndLocalRepoAsync();
        BoardProjectConfig config = BuildConfig();
        GitWorkspaceManager manager = new(config, _runner);

        WorktreeLease lease = await manager.CreateTaskWorktreeAsync(20, CancellationToken.None);
        TaskItem task = BuildTask(20, lease);
        task.AutoMerge = false;
        task.Status = Enum_TaskStatus.Running;

        // 未提交时，Inspect 应发现脏文件，且分支交付校验应拒绝。
        await File.WriteAllTextAsync(Path.Combine(lease.WorktreePath, "sprite.txt"), "pixel-data\n");
        TaskCommitInspection dirtyInspect = await manager.InspectTaskCommitsAsync(task, 10, includeDiffStat: true, CancellationToken.None);
        Assert.True(dirtyInspect.WorktreeExists);
        Assert.Single(dirtyInspect.DirtyFiles);
        await Assert.ThrowsAsync<InvalidOperationException>(() => manager.VerifyBranchReadyForDeliveryAsync(task, CancellationToken.None));

        // 提交后，Inspect 应返回提交与改动统计，分支交付返回 commit hash。
        await CommitAllAsync(lease.WorktreePath, "generate sprite asset");
        string deliveredHash = await manager.VerifyBranchReadyForDeliveryAsync(task, CancellationToken.None);
        Assert.False(string.IsNullOrWhiteSpace(deliveredHash));

        TaskCommitInspection cleanInspect = await manager.InspectTaskCommitsAsync(task, 10, includeDiffStat: true, CancellationToken.None);
        Assert.Empty(cleanInspect.DirtyFiles);
        Assert.Equal(1, cleanInspect.AheadCount);
        Assert.Single(cleanInspect.Commits);
        Assert.Contains("sprite.txt", cleanInspect.DiffStat);

        // 未归档的分支交付池槽位处于保护占用态，不会被误判为孤儿；历史 t-* 残留目录仍可被检出并一键清理。
        task.Status = Enum_TaskStatus.Done;
        task.DeliveredBranchHash = deliveredHash;
        Dictionary<long, TaskItem> map = new() { [task.Id] = task };
        Assert.Empty(await manager.ListOrphanWorktreesAsync(map, CancellationToken.None));

        string legacyOrphanPath = Path.Combine(_worktreeRootDir, "t-99");
        await RequireGitAsync(["worktree", "add", "-B", "task/t-99", legacyOrphanPath, "main"], _mainRepoDir);
        IReadOnlyList<OrphanWorktreeInfo> orphans = await manager.ListOrphanWorktreesAsync(map, CancellationToken.None);
        Assert.Single(orphans);
        Assert.Equal(99, orphans[0].ParsedTaskId);

        int cleaned = await manager.CleanupOrphanWorktreesAsync(orphans, deleteBranches: true, CancellationToken.None);
        Assert.Equal(1, cleaned);
        Assert.False(Directory.Exists(legacyOrphanPath));
    }

    // 行为: AgentBoard/托管测试通过后无代码文件冲突变基直接复用免重复验证，未验证新提交则强制执行验证
    [Fact]
    public async Task ManagedTestQueue_SkipsRetestOnConflictFreeRebase_AndRunsVerifyWhenBranchModifiedAfterTest()
    {
        await InitializeRemoteAndLocalRepoAsync();
        BoardProjectConfig config = BuildConfig();
        config.VerifyCommands = ["echo verify-ran"];

        CountingProcessRunner countingRunner = new(_runner);
        BoardChangeNotifier notifier = new();
        SqliteTaskRepository repo = new(Path.Combine(_rootDir, "reuse-board.db"));
        repo.Initialize();
        TaskBoardService boardService = new(repo, config, notifier);
        TestExecutionQueueService testQueue = new(boardService, countingRunner, notifier, NullLogger<TestExecutionQueueService>.Instance);
        GitWorkspaceManager manager = new(config, countingRunner, testQueue);

        TaskItem taskA = boardService.CreateTask(new CreateTaskRequest { Title = "复用单A", PublishImmediately = true });
        TaskItem taskB = boardService.CreateTask(new CreateTaskRequest { Title = "无冲突变基单B", PublishImmediately = true });
        TaskItem taskC = boardService.CreateTask(new CreateTaskRequest { Title = "测后改代码单C", PublishImmediately = true });
        WorktreeLease leaseA = await manager.CreateTaskWorktreeAsync(taskA.Id, CancellationToken.None);
        WorktreeLease leaseB = await manager.CreateTaskWorktreeAsync(taskB.Id, CancellationToken.None);
        WorktreeLease leaseC = await manager.CreateTaskWorktreeAsync(taskC.Id, CancellationToken.None);
        boardService.BindExecutionContext(taskA.Id, "sA", "A", leaseA.BranchName, leaseA.WorktreePath);
        boardService.BindExecutionContext(taskB.Id, "sB", "B", leaseB.BranchName, leaseB.WorktreePath);
        boardService.BindExecutionContext(taskC.Id, "sC", "C", leaseC.BranchName, leaseC.WorktreePath);

        await File.WriteAllTextAsync(Path.Combine(leaseA.WorktreePath, "a.txt"), "A\n");
        await CommitAllAsync(leaseA.WorktreePath, "add a");
        await File.WriteAllTextAsync(Path.Combine(leaseB.WorktreePath, "b.txt"), "B\n");
        await CommitAllAsync(leaseB.WorktreePath, "add b");
        await File.WriteAllTextAsync(Path.Combine(leaseC.WorktreePath, "c.txt"), "C1\n");
        await CommitAllAsync(leaseC.WorktreePath, "add c1");

        // 三个工单都先跑托管测试并在干净代码树上通过
        TestRunRecord recA = (await testQueue.WaitForCompletionAsync(testQueue.EnqueueTaskTestRun(taskA.Id).RunId, CancellationToken.None))!;
        TestRunRecord recB = (await testQueue.WaitForCompletionAsync(testQueue.EnqueueTaskTestRun(taskB.Id).RunId, CancellationToken.None))!;
        TestRunRecord recC = (await testQueue.WaitForCompletionAsync(testQueue.EnqueueTaskTestRun(taskC.Id).RunId, CancellationToken.None))!;
        Assert.True(recA.ReusableForMerge);
        Assert.True(recB.ReusableForMerge);
        Assert.True(recC.ReusableForMerge);
        Assert.Equal(3, countingRunner.ShellCommandCount);

        // A 直接合入：跳过重复验证（ShellCommandCount 仍为 3）
        MergeExecutionResult mergeA = await manager.RebaseVerifyAndMergeAsync(boardService.GetTaskDetail(taskA.Id)!.Task, CancellationToken.None);
        Assert.True(mergeA.Succeeded, mergeA.OutputLog);
        Assert.Contains("[验证复用]", mergeA.OutputLog);
        Assert.Equal(3, countingRunner.ShellCommandCount);

        // B 合入：虽然后于 A 合入（主干已推进），但无代码文件冲突变基成功，同样复用跳过重复测试（仍为 3）
        MergeExecutionResult mergeB = await manager.RebaseVerifyAndMergeAsync(boardService.GetTaskDetail(taskB.Id)!.Task, CancellationToken.None);
        Assert.True(mergeB.Succeeded, mergeB.OutputLog);
        Assert.Contains("[验证复用]", mergeB.OutputLog);
        Assert.Equal(3, countingRunner.ShellCommandCount);

        // C 在托管测试通过后又改了代码并提交新 commit，未重新跑托管测试，合并时必须强制执行验证（变为 4）
        await File.WriteAllTextAsync(Path.Combine(leaseC.WorktreePath, "c.txt"), "C2\n");
        await CommitAllAsync(leaseC.WorktreePath, "modify c after test");
        MergeExecutionResult mergeC = await manager.RebaseVerifyAndMergeAsync(boardService.GetTaskDetail(taskC.Id)!.Task, CancellationToken.None);
        Assert.True(mergeC.Succeeded, mergeC.OutputLog);
        Assert.DoesNotContain("[验证复用]", mergeC.OutputLog);
        Assert.Equal(4, countingRunner.ShellCommandCount);
    }

    // 行为: AgentBoard/合并推送因远端主干推进被拒时，在队列内自动重变基并复用已有测试完成合入
    [Fact]
    public async Task RebaseVerifyAndMerge_AutoRebasesAndReusesTests_WhenFirstPushRejectedByRemoteAdvance()
    {
        await InitializeRemoteAndLocalRepoAsync();
        string otherRepoDir = Path.Combine(_rootDir, "other-clone");
        await RequireGitAsync(["clone", _remoteBareDir, otherRepoDir], _rootDir);
        await RequireGitAsync(["config", "user.name", "Other Dev"], otherRepoDir);
        await RequireGitAsync(["config", "user.email", "other@agentboard.local"], otherRepoDir);

        BoardProjectConfig config = BuildConfig();
        config.VerifyCommands = ["echo verify-ran"];

        bool remotePushed = false;
        PushInterceptRunner interceptRunner = new(_runner, async () =>
        {
            if (remotePushed) return;
            remotePushed = true;
            await File.WriteAllTextAsync(Path.Combine(otherRepoDir, "upstream.txt"), "remote advanced\n");
            await CommitAllAsync(otherRepoDir, "upstream advance");
            await RequireGitAsync(["push", "origin", "main"], otherRepoDir);
        });

        BoardChangeNotifier notifier = new();
        SqliteTaskRepository repo = new(Path.Combine(_rootDir, "auto-rebase-board.db"));
        repo.Initialize();
        TaskBoardService boardService = new(repo, config, notifier);
        TestExecutionQueueService testQueue = new(boardService, interceptRunner, notifier, NullLogger<TestExecutionQueueService>.Instance);
        GitWorkspaceManager manager = new(config, interceptRunner, testQueue);

        TaskItem task = boardService.CreateTask(new CreateTaskRequest { Title = "推送被拒自动重变基", PublishImmediately = true });
        WorktreeLease lease = await manager.CreateTaskWorktreeAsync(task.Id, CancellationToken.None);
        boardService.BindExecutionContext(task.Id, "s-auto", "Auto", lease.BranchName, lease.WorktreePath);
        await File.WriteAllTextAsync(Path.Combine(lease.WorktreePath, "feature.txt"), "F\n");
        await CommitAllAsync(lease.WorktreePath, "add feature");

        TestRunRecord rec = (await testQueue.WaitForCompletionAsync(testQueue.EnqueueTaskTestRun(task.Id).RunId, CancellationToken.None))!;
        Assert.True(rec.ReusableForMerge);
        Assert.Equal(1, interceptRunner.ShellCommandCount);

        MergeExecutionResult mergeResult = await manager.RebaseVerifyAndMergeAsync(boardService.GetTaskDetail(task.Id)!.Task, CancellationToken.None);
        Assert.True(mergeResult.Succeeded, mergeResult.OutputLog);
        Assert.True(remotePushed);
        Assert.Contains("[AutoRebaseOnPushRejected]", mergeResult.OutputLog);
        Assert.Contains("[验证复用]", mergeResult.OutputLog);
        Assert.Equal(1, interceptRunner.ShellCommandCount);
    }

    // 行为: AgentBoard/已配置远端且开启AutoPush时，git fetch持续失败严禁静默降级写本地main造成分叉
    [Fact]
    public async Task RebaseVerifyAndMerge_RefusesSilentLocalFallback_WhenConfiguredRemoteFetchFails()
    {
        await InitializeRemoteAndLocalRepoAsync();
        BoardProjectConfig config = BuildConfig();

        string initialHead = (await RunGitAsync(["rev-parse", "HEAD"], _mainRepoDir)).StandardOutput.Trim();
        GitWorkspaceManager setupManager = new(config, _runner);
        WorktreeLease lease = await setupManager.CreateTaskWorktreeAsync(51, CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(lease.WorktreePath, "feature-no-split.txt"), "safe\n");
        await CommitAllAsync(lease.WorktreePath, "add safe feature");

        FetchFaultRunner faultRunner = new(_runner, failFirstFetchCount: 10);
        GitWorkspaceManager mergeManager = new(config, faultRunner);
        MergeExecutionResult result = await mergeManager.RebaseVerifyAndMergeAsync(BuildTask(51, lease), CancellationToken.None);

        Assert.False(result.Succeeded);
        Assert.Equal(Enum_MergeFailureKind.TransientNetworkFailed, result.FailureKind);
        Assert.Contains("拒绝静默降级到本地 main", result.FailureReason);
        Assert.Equal(3, faultRunner.FailedFetchCount);

        // 本地 main 与远端 origin/main 均必须保持原提交不动，严禁产生分叉。
        string localHeadAfter = (await RunGitAsync(["rev-parse", "HEAD"], _mainRepoDir)).StandardOutput.Trim();
        string remoteHeadAfter = (await RunGitAsync(["rev-parse", "HEAD"], _remoteBareDir)).StandardOutput.Trim();
        Assert.Equal(initialHead, localHeadAfter);
        Assert.Equal(initialHead, remoteHeadAfter);
    }

    // 行为: AgentBoard/远端git fetch瞬态抖动时自动短退避重试并在恢复后正常推送远端与快进本地main
    [Fact]
    public async Task RebaseVerifyAndMerge_RetriesTransientRemoteFetchFailure_AndPushesToRemote()
    {
        await InitializeRemoteAndLocalRepoAsync();
        BoardProjectConfig config = BuildConfig();

        GitWorkspaceManager setupManager = new(config, _runner);
        WorktreeLease lease = await setupManager.CreateTaskWorktreeAsync(52, CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(lease.WorktreePath, "feature-transient.txt"), "recovered\n");
        await CommitAllAsync(lease.WorktreePath, "add recovered feature");

        FetchFaultRunner faultRunner = new(_runner, failFirstFetchCount: 2);
        GitWorkspaceManager mergeManager = new(config, faultRunner);
        MergeExecutionResult result = await mergeManager.RebaseVerifyAndMergeAsync(BuildTask(52, lease), CancellationToken.None);

        Assert.True(result.Succeeded, result.FailureReason + "\n" + result.OutputLog);
        Assert.True(result.PushedToRemote);
        Assert.True(result.LocalBaseBranchUpdated);
        Assert.Equal(2, faultRunner.FailedFetchCount);

        string localHeadAfter = (await RunGitAsync(["rev-parse", "HEAD"], _mainRepoDir)).StandardOutput.Trim();
        string remoteHeadAfter = (await RunGitAsync(["rev-parse", "HEAD"], _remoteBareDir)).StandardOutput.Trim();
        Assert.Equal(result.MergedCommitHash, localHeadAfter);
        Assert.Equal(result.MergedCommitHash, remoteHeadAfter);
    }

    // 行为: AgentBoard/已配置远端且开启AutoPush时，创建Worktree遇远端fetch持续失败直接报错而非降级旧本地main
    [Fact]
    public async Task CreateTaskWorktree_Throws_WhenConfiguredRemoteFetchFails()
    {
        await InitializeRemoteAndLocalRepoAsync();
        BoardProjectConfig config = BuildConfig();

        FetchFaultRunner faultRunner = new(_runner, failFirstFetchCount: 10);
        GitWorkspaceManager manager = new(config, faultRunner);

        InvalidOperationException ex = await Assert.ThrowsAsync<InvalidOperationException>(
            () => manager.CreateTaskWorktreeAsync(53, CancellationToken.None));
        Assert.Contains("拒绝静默降级到本地 main", ex.Message);
        Assert.Equal(3, faultRunner.FailedFetchCount);
    }

    private sealed class FetchFaultRunner(IProcessRunner inner, int failFirstFetchCount) : IProcessRunner
    {
        public int FailedFetchCount { get; private set; }

        public Task<CommandExecutionResult> RunAsync(
            string executable,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            if (string.Equals(executable, "git", StringComparison.OrdinalIgnoreCase) &&
                arguments.Count > 0 &&
                string.Equals(arguments[0], "fetch", StringComparison.OrdinalIgnoreCase) &&
                FailedFetchCount < failFirstFetchCount)
            {
                FailedFetchCount++;
                return Task.FromResult(new CommandExecutionResult
                {
                    ExitCode = 128,
                    StandardOutput = string.Empty,
                    StandardError = "fatal: unable to access remote (simulated transient network failure)"
                });
            }

            return inner.RunAsync(executable, arguments, workingDirectory, timeout, cancellationToken);
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            return inner.RunShellCommandAsync(shellCommand, workingDirectory, timeout, cancellationToken);
        }
    }

    private sealed class PushInterceptRunner(IProcessRunner inner, Func<Task> beforeFirstPush) : IProcessRunner
    {
        private bool _intercepted;
        public int ShellCommandCount { get; private set; }

        public async Task<CommandExecutionResult> RunAsync(
            string executable,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            if (!_intercepted &&
                string.Equals(executable, "git", StringComparison.OrdinalIgnoreCase) &&
                arguments.Count > 0 &&
                string.Equals(arguments[0], "push", StringComparison.OrdinalIgnoreCase))
            {
                _intercepted = true;
                await beforeFirstPush().ConfigureAwait(false);
            }

            return await inner.RunAsync(executable, arguments, workingDirectory, timeout, cancellationToken).ConfigureAwait(false);
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            ShellCommandCount++;
            return inner.RunShellCommandAsync(shellCommand, workingDirectory, timeout, cancellationToken);
        }
    }

    private sealed class CountingProcessRunner(IProcessRunner inner) : IProcessRunner
    {
        public int ShellCommandCount { get; private set; }

        public Task<CommandExecutionResult> RunAsync(
            string executable,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            return inner.RunAsync(executable, arguments, workingDirectory, timeout, cancellationToken);
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            ShellCommandCount++;
            return inner.RunShellCommandAsync(shellCommand, workingDirectory, timeout, cancellationToken);
        }
    }

    private BoardProjectConfig BuildConfig()
    {
        return new BoardProjectConfig
        {
            RepositoryName = "GitTest",
            RepositoryRoot = _mainRepoDir,
            BaseBranch = "main",
            RemoteName = "origin",
            AutoPush = true,
            WorktreeRoot = _worktreeRootDir,
            DataDirectory = _rootDir
        };
    }

    private static TaskItem BuildTask(long id, WorktreeLease lease)
    {
        return new TaskItem
        {
            Id = id,
            Title = $"Task-{id}",
            BranchName = lease.BranchName,
            WorktreePath = lease.WorktreePath,
            Status = Enum_TaskStatus.MergeQueued
        };
    }

    private async Task InitializeRemoteAndLocalRepoAsync()
    {
        Directory.CreateDirectory(_remoteBareDir);
        Directory.CreateDirectory(_mainRepoDir);

        await RequireGitAsync(["init", "--bare", "--initial-branch=main"], _remoteBareDir);
        await RequireGitAsync(["init", "--initial-branch=main"], _mainRepoDir);
        await RequireGitAsync(["config", "user.name", "AgentBoard Test"], _mainRepoDir);
        await RequireGitAsync(["config", "user.email", "test@agentboard.local"], _mainRepoDir);
        await RequireGitAsync(["remote", "add", "origin", _remoteBareDir], _mainRepoDir);

        await File.WriteAllTextAsync(Path.Combine(_mainRepoDir, "README.md"), "initial\n");
        await CommitAllAsync(_mainRepoDir, "initial commit");
        await RequireGitAsync(["push", "-u", "origin", "main"], _mainRepoDir);
    }

    private async Task CommitAllAsync(string repoPath, string message)
    {
        await RequireGitAsync(["add", "-A"], repoPath);
        await RequireGitAsync(["commit", "-m", message], repoPath);
    }

    private async Task RequireGitAsync(IReadOnlyList<string> args, string dir)
    {
        CommandExecutionResult result = await RunGitAsync(args, dir);
        Assert.True(result.Succeeded, $"git {string.Join(' ', args)} failed: {result.CombinedOutput}");
    }

    private Task<CommandExecutionResult> RunGitAsync(IReadOnlyList<string> args, string dir)
    {
        return _runner.RunAsync("git", args, dir, TimeSpan.FromSeconds(30), CancellationToken.None);
    }
}
