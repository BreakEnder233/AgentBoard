using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Protocol;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

/// <summary>
/// 检查点回滚统一安全与诚实回滚守卫（供 HTTP、MCP 与 CLI 共用）：
/// - 拦截 PlanOnly 与活跃工作流 ReadOnly/Parallel 步骤；
/// - 拦截 InPlaceBackup 原地工作区被其他工单占用时的跨单回滚；
/// - 校验乐观并发 <c>expectedRevision</c>（冲突抛 409 <see cref="StaleRevisionException"/>）；
/// - 透传 <see cref="VcsCheckpointRollbackOptions"/>，命中人工分叉默认抛 409 <see cref="WorkspaceDivergedException"/>（零文件写入）；
/// - 强制回滚（<c>force=true</c>）成功时自动向工单事件账本写入审计记录。
/// </summary>
public static class CheckpointRollbackGuard
{
    public static void EnsureRollbackAllowed(
        TaskItem task,
        WorkflowRuntimeStateProbe? workflowStateProbe)
    {
        if (task.ExecutionMode == Enum_ExecutionMode.PlanOnly)
        {
            throw new GovernanceGateException(
                CliErrorCodes.CHECKPOINT_ROLLBACK_FORBIDDEN,
                task.Id,
                $"[{CliErrorCodes.CHECKPOINT_ROLLBACK_FORBIDDEN}] 工单 #{task.Id} 为 PlanOnly（只读方案）模式，严禁执行检查点回滚。");
        }

        WorkflowRuntimeStateProbe.TaskWorkflowProbeSnapshot? snapshot = workflowStateProbe?.GetSnapshot(task.Id);
        if (snapshot is not null
            && snapshot.RunStatus is not (WorkflowRunStatus.Completed or WorkflowRunStatus.Failed or WorkflowRunStatus.Cancelled or WorkflowRunStatus.Escalated)
            && (snapshot.CurrentWorkspaceMode == WorkflowWorkspaceMode.ReadOnly
                || snapshot.CurrentStepKind == WorkflowStepKind.Parallel))
        {
            throw new GovernanceGateException(
                CliErrorCodes.CHECKPOINT_ROLLBACK_FORBIDDEN,
                task.Id,
                $"[{CliErrorCodes.CHECKPOINT_ROLLBACK_FORBIDDEN}] 工单 #{task.Id} 当前活跃工作流步骤 '{snapshot.CurrentStepId}' 处于只读模式（{snapshot.CurrentStepKind}/{snapshot.CurrentWorkspaceMode}），严禁执行检查点回滚。");
        }
    }

    public static async Task<object> ExecuteRollbackAsync(
        TaskItem task,
        string checkpointId,
        VcsCheckpointRollbackOptions? options,
        long? expectedRevision,
        IVcsWorkspaceProvider vcsProvider,
        TaskBoardService boardService,
        WorkflowRuntimeStateProbe? workflowStateProbe,
        string? actorChannel,
        CancellationToken cancellationToken)
    {
        string trimmedId = (checkpointId ?? string.Empty).Trim();
        if (string.IsNullOrWhiteSpace(trimmedId))
        {
            throw new ArgumentException("缺少必填参数：checkpointId。");
        }

        if (expectedRevision.HasValue && task.Revision != expectedRevision.Value)
        {
            throw new StaleRevisionException(
                task.Id,
                expectedRevision.Value,
                task.Revision,
                lastReason: "checkpoint_rollback");
        }

        EnsureRollbackAllowed(task, workflowStateProbe);

        if (vcsProvider.Capabilities.UsesInPlaceWorkspace
            && boardService.HasActiveInPlaceContention(task.Id, out long holderTaskId, out bool blockedByReadLease))
        {
            string reason = blockedByReadLease
                ? $"[{CliErrorCodes.CHECKPOINT_ROLLBACK_FORBIDDEN}] 当前原地工作区存在活跃只读委派租约，工单 #{task.Id} 严禁执行检查点回滚。"
                : $"[{CliErrorCodes.CHECKPOINT_ROLLBACK_FORBIDDEN}] 当前原地工作区正被工单 #{holderTaskId} 持有，工单 #{task.Id} 严禁执行检查点回滚。";
            throw new GovernanceGateException(
                CliErrorCodes.CHECKPOINT_ROLLBACK_FORBIDDEN,
                task.Id,
                reason);
        }

        VcsCheckpointRollbackResult result = await vcsProvider
            .RollbackToCheckpointAsync(task, trimmedId, options, cancellationToken)
            .ConfigureAwait(false);

        if (!result.Succeeded)
        {
            if (result.DivergenceBlocked ||
                string.Equals(result.ErrorCode, CliErrorCodes.WORKSPACE_DIVERGED, StringComparison.OrdinalIgnoreCase))
            {
                throw new WorkspaceDivergedException(
                    task.Id,
                    string.IsNullOrWhiteSpace(result.CheckpointId) ? trimmedId : result.CheckpointId,
                    result.ExpectedWorkspaceFingerprint,
                    result.CurrentWorkspaceFingerprint,
                    result.DivergedFiles,
                    result.ErrorMessage);
            }

            if (string.Equals(result.ErrorCode, "CHECKPOINT_NOT_FOUND", StringComparison.OrdinalIgnoreCase))
            {
                throw new KeyNotFoundException(
                    result.ErrorMessage ?? $"[CHECKPOINT_NOT_FOUND] 未找到工单 #{task.Id} 的检查点 '{trimmedId}'。");
            }

            throw new GovernanceGateException(
                string.IsNullOrWhiteSpace(result.ErrorCode) ? "CHECKPOINT_ROLLBACK_FAILED" : result.ErrorCode,
                task.Id,
                result.ErrorMessage ?? $"工单 #{task.Id} 回滚检查点 '{trimmedId}' 失败。");
        }

        bool forced = options?.Force == true;
        if (forced)
        {
            string channel = string.IsNullOrWhiteSpace(actorChannel) ? "unknown" : actorChannel.Trim();
            string divergedSummary = result.DivergedFiles.Count > 0
                ? string.Join(",", result.DivergedFiles)
                : "<none>";
            string detail =
                $"CheckpointId={result.CheckpointId}; Force=true; Channel={channel}; ExpectedFingerprint={result.ExpectedWorkspaceFingerprint ?? "<none>"}; PostFingerprint={result.CurrentWorkspaceFingerprint ?? "<none>"}; OverwrittenDivergedFiles={divergedSummary}; Restored={result.RestoredFiles.Count}; Deleted={result.DeletedFiles.Count}";
            boardService.AppendTaskNotice(
                task.Id,
                $"[CHECKPOINT_FORCE_ROLLBACK] 已强制回滚检查点 {result.CheckpointId}（force=true，覆盖分叉文件：{result.DivergedFiles.Count}，恢复：{result.RestoredFiles.Count}，删除：{result.DeletedFiles.Count}）。",
                detail);
        }

        return new
        {
            taskId = task.Id,
            succeeded = result.Succeeded,
            checkpointId = result.CheckpointId,
            restoredGitHeadCommit = result.RestoredGitHeadCommit,
            expectedWorkspaceFingerprint = result.ExpectedWorkspaceFingerprint,
            currentWorkspaceFingerprint = result.CurrentWorkspaceFingerprint,
            divergedFiles = result.DivergedFiles,
            divergenceBlocked = result.DivergenceBlocked,
            forced,
            restoredFiles = result.RestoredFiles,
            deletedFiles = result.DeletedFiles,
            unchangedFiles = result.UnchangedFiles,
            missingBaselineFiles = result.MissingBaselineFiles,
            rollback = result
        };
    }
}
