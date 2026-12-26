using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Server.Services;

/// <summary>
/// 工单仓外检查点统一应用服务（供 HTTP <c>CheckpointApiEndpoints</c> 与 MCP <c>BoardMcpToolDispatcher</c> 同级调用），
/// 与 <see cref="CheckpointRollbackGuard"/> 统一托管全 6 种 VCS/隔离模式的 save / list / diff / fingerprint / rollback。
/// </summary>
public static class CheckpointService
{
    public static void EnsureRollbackAllowed(
        TaskItem task,
        WorkflowRuntimeStateProbe? workflowStateProbe)
        => CheckpointRollbackGuard.EnsureRollbackAllowed(task, workflowStateProbe);

    public static async Task<object> ExecuteSaveAsync(
        TaskItem task,
        string? label,
        IVcsWorkspaceProvider vcsProvider,
        TaskBoardService boardService,
        CancellationToken cancellationToken)
    {
        if (vcsProvider.Capabilities.UsesInPlaceWorkspace
            && boardService.HasActiveInPlaceWorkspaceHolder(task.Id, out long holderTaskId))
        {
            throw new GovernanceGateException(
                "CHECKPOINT_WORKSPACE_CONFLICT",
                task.Id,
                $"[CHECKPOINT_WORKSPACE_CONFLICT] 当前原地工作区正被工单 #{holderTaskId} 持有，工单 #{task.Id} 无法保存检查点。");
        }

        try
        {
            VcsCheckpointInfo info = await vcsProvider
                .SaveCheckpointAsync(task, label, cancellationToken)
                .ConfigureAwait(false);
            return new
            {
                taskId = task.Id,
                checkpointId = info.CheckpointId,
                checkpoint = info
            };
        }
        catch (NotSupportedException ex)
        {
            throw new GovernanceGateException("CHECKPOINT_UNSUPPORTED", task.Id, ex.Message);
        }
    }

    public static async Task<object> ExecuteListAsync(
        TaskItem task,
        IVcsWorkspaceProvider vcsProvider,
        CancellationToken cancellationToken)
    {
        IReadOnlyList<VcsCheckpointInfo> checkpoints = await vcsProvider
            .ListCheckpointsAsync(task, cancellationToken)
            .ConfigureAwait(false);
        return new
        {
            taskId = task.Id,
            count = checkpoints.Count,
            checkpoints
        };
    }

    public static async Task<object> ExecuteDiffAsync(
        TaskItem task,
        string? fromCheckpointId,
        int? maxBytes,
        IVcsWorkspaceProvider vcsProvider,
        CancellationToken cancellationToken)
    {
        int effectiveMaxBytes = maxBytes.HasValue
            ? Math.Clamp(maxBytes.Value, 1024, 4 * 1024 * 1024)
            : 131_072;
        try
        {
            VcsCheckpointDiffResult diff = await vcsProvider
                .DiffCheckpointAsync(task, fromCheckpointId, effectiveMaxBytes, cancellationToken)
                .ConfigureAwait(false);
            return new
            {
                taskId = task.Id,
                mode = diff.Mode,
                fromCheckpointId = diff.FromCheckpointId,
                baselineId = diff.BaselineId,
                fromGitHeadCommit = diff.FromGitHeadCommit,
                currentGitHeadCommit = diff.CurrentGitHeadCommit,
                files = diff.Files,
                totalAddedLines = diff.TotalAddedLines,
                totalRemovedLines = diff.TotalRemovedLines,
                unifiedDiff = diff.UnifiedDiff,
                truncated = diff.Truncated,
                maxBytes = diff.MaxBytes
            };
        }
        catch (NotSupportedException ex)
        {
            throw new GovernanceGateException("CHECKPOINT_UNSUPPORTED", task.Id, ex.Message);
        }
    }

    public static async Task<object> ExecuteFingerprintAsync(
        TaskItem task,
        IVcsWorkspaceProvider vcsProvider,
        CancellationToken cancellationToken)
    {
        string fingerprint = await vcsProvider
            .ComputeWorkspaceFingerprintAsync(task, cancellationToken)
            .ConfigureAwait(false);
        return new
        {
            taskId = task.Id,
            revision = task.Revision,
            workspaceFingerprint = fingerprint
        };
    }

    public static Task<object> ExecuteRollbackAsync(
        TaskItem task,
        string checkpointId,
        IVcsWorkspaceProvider vcsProvider,
        TaskBoardService boardService,
        WorkflowRuntimeStateProbe? workflowStateProbe,
        CancellationToken cancellationToken,
        VcsCheckpointRollbackOptions? options = null,
        long? expectedRevision = null,
        string? actorChannel = null)
        => CheckpointRollbackGuard.ExecuteRollbackAsync(
            task,
            checkpointId,
            options,
            expectedRevision,
            vcsProvider,
            boardService,
            workflowStateProbe,
            actorChannel,
            cancellationToken);
}
