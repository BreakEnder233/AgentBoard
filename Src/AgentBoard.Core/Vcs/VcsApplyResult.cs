using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Vcs;

public sealed class VcsApplyResult
{
    public bool Succeeded { get; init; }
    public string? DeliveredRef { get; init; }
    public string? TreeOrManifestHash { get; init; }
    public string? BaseHeadHash { get; init; }
    public Dictionary<string, VcsFileEntry> DeliveredFiles { get; init; } = new(StringComparer.OrdinalIgnoreCase);
    public List<string> AutoMergedFiles { get; init; } = [];
    public List<string> Conflicts { get; init; } = [];
    public Enum_MergeFailureKind FailureKind { get; init; } = Enum_MergeFailureKind.None;
    public string? FailureReason { get; init; }
    public string OutputLog { get; init; } = string.Empty;
    public bool PushedToRemote { get; init; }
    public bool LocalBaseBranchUpdated { get; init; }
    public string? LocalBaseBranchSyncMessage { get; init; }
}
