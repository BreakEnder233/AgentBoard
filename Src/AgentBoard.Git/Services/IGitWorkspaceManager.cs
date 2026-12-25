using AgentBoard.Core.Models;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

public interface IGitWorkspaceManager
{
    Task<string?> GetBaseBranchHeadHashAsync(bool fetchRemote, CancellationToken cancellationToken);
    Task<WorktreeLease> CreateTaskWorktreeAsync(long taskId, CancellationToken cancellationToken);
    Task RemoveTaskWorktreeAsync(long taskId, string? branchName, string? worktreePath, bool deleteBranch, CancellationToken cancellationToken);
    Task<MergeExecutionResult> RebaseVerifyAndMergeAsync(TaskItem task, CancellationToken cancellationToken);
    Task<TaskCommitInspection> InspectTaskCommitsAsync(TaskItem task, int maxCommits, bool includeDiffStat, CancellationToken cancellationToken);
    Task<string> VerifyBranchReadyForDeliveryAsync(TaskItem task, CancellationToken cancellationToken);
    Task<IReadOnlyList<OrphanWorktreeInfo>> ListOrphanWorktreesAsync(IReadOnlyDictionary<long, TaskItem> taskById, CancellationToken cancellationToken);
    Task<int> CleanupOrphanWorktreesAsync(IReadOnlyList<OrphanWorktreeInfo> targets, bool deleteBranches, CancellationToken cancellationToken);
    Task<IReadOnlyList<string>> ListOrphanTaskBranchesAsync(IReadOnlyDictionary<long, TaskItem> taskById, CancellationToken cancellationToken)
        => Task.FromResult<IReadOnlyList<string>>([]);
    Task<int> CleanupOrphanTaskBranchesAsync(IReadOnlyDictionary<long, TaskItem> taskById, CancellationToken cancellationToken)
        => Task.FromResult(0);
    Task<bool> DeleteTaskBranchIfNotCheckedOutAsync(string branchName, CancellationToken cancellationToken)
        => Task.FromResult(false);
    Task<IReadOnlySet<string>?> GetTaskChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult<IReadOnlySet<string>?>(null);
    Task<FastForwardMainResult> ForceFastForwardLocalMainAsync(bool cleanUntracked, CancellationToken cancellationToken)
        => Task.FromResult(new FastForwardMainResult { Succeeded = false, Message = "当前 Git 管理器未实现强制快进本地主干。" });
}
