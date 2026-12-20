using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Vcs;

/// <summary>
/// 分阶段分支发布结果（publish(mode: push_branch / merge_branch) 与 deliver(mode: branch_only, pushBranch: true)）。
/// </summary>
public sealed class VcsBranchPublishResult
{
    public bool Succeeded { get; init; }
    public string? TargetBranch { get; init; }
    public string? RemoteBranch { get; init; }
    public string? CommitHash { get; init; }
    public string? TreeHash { get; init; }
    public string? BaseHeadHash { get; init; }
    public bool PushedToRemote { get; init; }
    public bool LocalTargetBranchUpdated { get; init; }
    public string? LocalTargetBranchSyncMessage { get; init; }
    public Enum_MergeFailureKind FailureKind { get; init; } = Enum_MergeFailureKind.None;
    public string? FailureCode { get; init; }
    public string? FailureReason { get; init; }
    public string OutputLog { get; init; } = string.Empty;
}
