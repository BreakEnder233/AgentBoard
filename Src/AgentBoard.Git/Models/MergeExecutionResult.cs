using AgentBoard.Core.Enums;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Git.Models;

public sealed class MergeExecutionResult
{
    public bool Succeeded { get; init; }
    public string? MergedCommitHash { get; init; }
    public string? MergedTreeHash { get; init; }
    public Enum_MergeFailureKind FailureKind { get; init; } = Enum_MergeFailureKind.None;
    public string? BaseHeadHash { get; init; }
    public string? FailureReason { get; init; }
    public string OutputLog { get; init; } = string.Empty;
    public bool PushedToRemote { get; init; }
    public bool LocalBaseBranchUpdated { get; init; }
    public string? LocalBaseBranchSyncMessage { get; init; }
    public Dictionary<string, VcsFileEntry> DeliveredFiles { get; init; } = new(StringComparer.OrdinalIgnoreCase);
    public List<string> AutoMergedFiles { get; init; } = [];
}
