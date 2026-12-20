using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Vcs;

public sealed class VcsCapabilities
{
    public Enum_VcsKind VcsKind { get; init; } = Enum_VcsKind.Git;
    public bool SupportsBranch { get; init; }
    public bool SupportsLocalCommit { get; init; }
    public bool SupportsAutoStageCommit { get; init; }
    public bool SupportsMerge { get; init; }
    public bool SupportsRemoteBranchPush { get; init; }
    public bool SupportsMultiBranchMerge { get; init; }
    public bool SupportsAtomicDelivery { get; init; }
    public bool RequiresSerializedWrite { get; init; }
    public Enum_WorkspaceIsolationMode EffectiveIsolationMode { get; init; } = Enum_WorkspaceIsolationMode.Isolated;
    public bool UsesInPlaceWorkspace { get; init; }
    public bool SupportsParallelExecution { get; init; } = true;
    public bool SupportsParallelTest { get; init; } = true;
    public string? IsolationModeReason { get; init; }

    public VcsCapabilities WithIsolationMode(Enum_WorkspaceIsolationMode mode, string? reason = null)
    {
        bool inPlace = mode == Enum_WorkspaceIsolationMode.InPlaceBackup;
        return new VcsCapabilities
        {
            VcsKind = VcsKind,
            SupportsBranch = SupportsBranch,
            SupportsLocalCommit = SupportsLocalCommit,
            SupportsAutoStageCommit = SupportsAutoStageCommit,
            SupportsMerge = SupportsMerge,
            SupportsRemoteBranchPush = SupportsRemoteBranchPush,
            SupportsMultiBranchMerge = SupportsMultiBranchMerge && !inPlace,
            SupportsAtomicDelivery = SupportsAtomicDelivery,
            RequiresSerializedWrite = RequiresSerializedWrite,
            EffectiveIsolationMode = mode,
            UsesInPlaceWorkspace = inPlace,
            SupportsParallelExecution = !inPlace,
            SupportsParallelTest = !inPlace,
            IsolationModeReason = reason
        };
    }

    public static VcsCapabilities GitDefault { get; } = new()
    {
        VcsKind = Enum_VcsKind.Git,
        SupportsBranch = true,
        SupportsLocalCommit = true,
        SupportsAutoStageCommit = true,
        SupportsMerge = true,
        SupportsRemoteBranchPush = true,
        SupportsMultiBranchMerge = true,
        SupportsAtomicDelivery = true,
        RequiresSerializedWrite = true
    };

    public static VcsCapabilities SvnDefault { get; } = new()
    {
        VcsKind = Enum_VcsKind.Svn,
        SupportsBranch = false,
        SupportsLocalCommit = false,
        SupportsMerge = false,
        SupportsRemoteBranchPush = false,
        SupportsMultiBranchMerge = false,
        SupportsAtomicDelivery = true,
        RequiresSerializedWrite = true
    };

    public static VcsCapabilities DirectoryDefault { get; } = new()
    {
        VcsKind = Enum_VcsKind.Directory,
        SupportsBranch = false,
        SupportsLocalCommit = false,
        SupportsMerge = false,
        SupportsRemoteBranchPush = false,
        SupportsMultiBranchMerge = false,
        SupportsAtomicDelivery = true,
        RequiresSerializedWrite = true
    };
}
