using AgentBoard.Core.Models;

namespace AgentBoard.Core.Vcs;

public sealed class VcsPreCommitGuardContext
{
    public required long TaskId { get; init; }
    public required Dictionary<string, VcsFileEntry> CandidateFiles { get; init; }
    public IReadOnlySet<string> UpstreamChangedPaths { get; init; } = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
    public List<string> AutoMergedFiles { get; } = [];
    public bool IsGitRebase { get; init; }
    public string? CandidateWorkspacePath { get; init; }
    public string? BaselineRefOverride { get; init; }
    /// <summary>
    /// 指示合并管线是否在当前变基/合入候选树上真实执行（或合法复用非 docs-only 的代码验证）并通过了合并前验证测试。
    /// </summary>
    public bool MergeVerificationPassed { get; init; }
}

public interface IVcsWorkspaceProvider
{
    VcsCapabilities Capabilities { get; }
    Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken);
    Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken);
    Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken);
    Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken);
    Task<VcsPrepareCandidateResult> PrepareCandidateAsync(
        TaskItem task,
        string? commitSummary,
        IReadOnlyList<string>? allowedScopes,
        IReadOnlyList<string>? excludedScopes,
        CancellationToken cancellationToken)
        => Task.FromResult(VcsPrepareCandidateResult.NoOp);
    Task<VcsPrepareCandidateResult> PrepareCandidateAsync(
        TaskItem task,
        string? commitSummary,
        IReadOnlyList<string>? allowedScopes,
        IReadOnlyList<string>? excludedScopes,
        IReadOnlyList<string>? approvedExcludedExemptions,
        CancellationToken cancellationToken)
        => PrepareCandidateAsync(task, commitSummary, allowedScopes, excludedScopes, cancellationToken);
    Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken);
    Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken);
    Task<byte[]?> ExportBaselineBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
        => Task.FromResult<byte[]?>(null);
    Task<byte[]?> ExportBaselineBytesAsync(
        TaskItem task,
        string relativePath,
        string? baselineRefOverride,
        CancellationToken cancellationToken)
        => ExportBaselineBytesAsync(task, relativePath, cancellationToken);
    Task<VcsApplyResult> ApplyToBaselineAsync(
        TaskItem task,
        VcsCandidateSnapshot? expectedSubmittedCandidate,
        Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
        CancellationToken cancellationToken);
    Task<VcsApplyResult> ApplyToBaselineAsync(
        TaskItem task,
        VcsCandidateSnapshot? expectedSubmittedCandidate,
        Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
        string? targetBranchOverride,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(targetBranchOverride))
        {
            return ApplyToBaselineAsync(task, expectedSubmittedCandidate, preCommitGuard, cancellationToken);
        }

        return Task.FromResult(new VcsApplyResult
        {
            Succeeded = false,
            FailureKind = Enums.Enum_MergeFailureKind.WorkspaceInvalid,
            FailureReason = $"[WORKFLOW_VCS_BRANCH_UNSUPPORTED] 当前 VCS（{Capabilities.VcsKind}）不支持自定义目标分支合入（targetBranch={targetBranchOverride}）。"
        });
    }
    Task<VcsBranchPublishResult> PushBranchAsync(
        TaskItem task,
        string? remoteBranchName,
        bool allowForceWithLease,
        CancellationToken cancellationToken)
        => Task.FromResult(new VcsBranchPublishResult
        {
            Succeeded = false,
            RemoteBranch = remoteBranchName,
            FailureKind = Enums.Enum_MergeFailureKind.WorkspaceInvalid,
            FailureCode = "WORKFLOW_VCS_BRANCH_UNSUPPORTED",
            FailureReason = $"[WORKFLOW_VCS_BRANCH_UNSUPPORTED] 当前 VCS（{Capabilities.VcsKind}）不支持远端分支推送。"
        });
    Task<VcsBranchPublishResult> MergeBranchForwardOnlyAsync(
        TaskItem task,
        string targetBranch,
        VcsCandidateSnapshot? expectedSubmittedCandidate,
        Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
        CancellationToken cancellationToken)
        => Task.FromResult(new VcsBranchPublishResult
        {
            Succeeded = false,
            TargetBranch = targetBranch,
            FailureKind = Enums.Enum_MergeFailureKind.WorkspaceInvalid,
            FailureCode = "WORKFLOW_VCS_BRANCH_UNSUPPORTED",
            FailureReason = $"[WORKFLOW_VCS_BRANCH_UNSUPPORTED] 当前 VCS（{Capabilities.VcsKind}）不支持多分支前向合入（targetBranch={targetBranch}）。"
        });
    Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken);
    Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken);
    string FilterInPlacePorcelainStatus(long taskId, string porcelainOutput)
        => porcelainOutput ?? string.Empty;
    Task HydrateExpandedScopesAsync(TaskItem task, IReadOnlyList<string> addedPaths, CancellationToken cancellationToken)
        => Task.CompletedTask;
    void InvalidateIsolationModeCache() { }

    Task<VcsCheckpointInfo> SaveCheckpointAsync(
        TaskItem task,
        string? label,
        CancellationToken cancellationToken)
        => throw new NotSupportedException($"[CHECKPOINT_UNSUPPORTED] 当前 VCS（{Capabilities.VcsKind}）未实现检查点保存能力。");

    Task<IReadOnlyList<VcsCheckpointInfo>> ListCheckpointsAsync(
        TaskItem task,
        CancellationToken cancellationToken)
        => Task.FromResult<IReadOnlyList<VcsCheckpointInfo>>([]);

    Task<VcsCheckpointDiffResult> DiffCheckpointAsync(
        TaskItem task,
        string? fromCheckpointId,
        int maxBytes,
        CancellationToken cancellationToken)
        => throw new NotSupportedException($"[CHECKPOINT_UNSUPPORTED] 当前 VCS（{Capabilities.VcsKind}）未实现检查点 Diff 能力。");

    Task<string> ComputeWorkspaceFingerprintAsync(
        TaskItem task,
        CancellationToken cancellationToken)
        => ComputeWorkspaceFingerprintDefaultAsync(task, cancellationToken);

    private async Task<string> ComputeWorkspaceFingerprintDefaultAsync(
        TaskItem task,
        CancellationToken cancellationToken)
    {
        VcsCandidateSnapshot snap = await CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
        return snap.Fingerprint ?? string.Empty;
    }

    Task<VcsCheckpointRollbackResult> RollbackToCheckpointAsync(
        TaskItem task,
        string checkpointId,
        CancellationToken cancellationToken)
        => Task.FromResult(new VcsCheckpointRollbackResult
        {
            Succeeded = false,
            CheckpointId = checkpointId,
            ErrorCode = "CHECKPOINT_UNSUPPORTED",
            ErrorMessage = $"[CHECKPOINT_UNSUPPORTED] 当前 VCS（{Capabilities.VcsKind}）未实现检查点回滚能力。"
        });

    Task<VcsCheckpointRollbackResult> RollbackToCheckpointAsync(
        TaskItem task,
        string checkpointId,
        VcsCheckpointRollbackOptions? options,
        CancellationToken cancellationToken)
        => RollbackToCheckpointAsync(task, checkpointId, cancellationToken);

    Task<string?> VerifyReadyForDeliveryAsync(
        TaskItem task,
        CancellationToken cancellationToken)
        => Task.FromResult<string?>(null);

    Task<VcsCommitInspection?> InspectCommitsAsync(
        TaskItem task,
        int maxCommits,
        bool includeDiffStat,
        CancellationToken cancellationToken)
        => Task.FromResult<VcsCommitInspection?>(null);

    Task<IReadOnlyList<VcsOrphanWorkspaceInfo>> ListOrphanWorkspacesAsync(
        IReadOnlyDictionary<long, TaskItem> taskById,
        CancellationToken cancellationToken)
        => Task.FromResult<IReadOnlyList<VcsOrphanWorkspaceInfo>>([]);

    Task<int> CleanupOrphanWorkspacesAsync(
        IReadOnlyList<VcsOrphanWorkspaceInfo> targets,
        bool deleteBranches,
        IReadOnlyDictionary<long, TaskItem>? taskById,
        CancellationToken cancellationToken)
        => Task.FromResult(0);

    Task<int> CleanupOrphanBranchesAsync(
        IReadOnlyDictionary<long, TaskItem> taskById,
        CancellationToken cancellationToken)
        => Task.FromResult(0);

    Task<bool> DeleteResidualTaskBranchAsync(
        string branchName,
        CancellationToken cancellationToken)
        => Task.FromResult(false);

    Task<FastForwardMainResult> ForceFastForwardLocalMainAsync(
        bool cleanUntracked,
        CancellationToken cancellationToken)
        => Task.FromResult(new FastForwardMainResult
        {
            Succeeded = true,
            Message = $"当前仓库为非 Git 模式（{Capabilities.VcsKind}），无需快进本地主分支。"
        });

    Task<string> CaptureMainWorkspaceTamperGuardAsync(
        IReadOnlyList<TaskItem> effectiveSubtasks,
        CancellationToken cancellationToken)
        => Task.FromResult(string.Empty);
}
