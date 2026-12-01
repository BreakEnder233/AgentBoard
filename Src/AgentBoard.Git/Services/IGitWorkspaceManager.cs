using AgentBoard.Core.Models;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

public interface IGitWorkspaceManager
{
    Task<string?> GetBaseBranchHeadHashAsync(bool fetchRemote, CancellationToken cancellationToken);
    Task<WorktreeLease> CreateTaskWorktreeAsync(long taskId, CancellationToken cancellationToken);
    Task RemoveTaskWorktreeAsync(long taskId, string? branchName, string? worktreePath, bool deleteBranch, CancellationToken cancellationToken);
    Task<MergeExecutionResult> RebaseVerifyAndMergeAsync(TaskItem task, CancellationToken cancellationToken);
}
