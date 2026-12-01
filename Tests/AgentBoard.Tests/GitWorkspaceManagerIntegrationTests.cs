using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;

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
        Assert.False(string.IsNullOrWhiteSpace(merge1.MergedCommitHash));

        Assert.True(merge2.Succeeded, merge2.FailureReason + "\n" + merge2.OutputLog);
        Assert.True(merge2.PushedToRemote);
        Assert.NotEqual(merge1.MergedCommitHash, merge2.MergedCommitHash);

        // 验证远端 main 已经包含两个并发任务的新文件。
        CommandExecutionResult lsTree = await RunGitAsync(["ls-tree", "--name-only", "HEAD"], _remoteBareDir);
        Assert.Contains("feature-a.txt", lsTree.StandardOutput);
        Assert.Contains("feature-b.txt", lsTree.StandardOutput);

        // 验证主工作区的未提交文件完好无损。
        Assert.Equal("user-uncommitted-work", await File.ReadAllTextAsync(dirtyFilePath));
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
        Assert.Contains("验证失败", verifyResult.FailureReason);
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
