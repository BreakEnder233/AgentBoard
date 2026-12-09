using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Vcs;

public sealed class VcsCapabilities
{
    public Enum_VcsKind VcsKind { get; init; } = Enum_VcsKind.Git;
    public bool SupportsBranch { get; init; }
    public bool SupportsLocalCommit { get; init; }
    public bool SupportsMerge { get; init; }
    public bool SupportsAtomicDelivery { get; init; }
    public bool RequiresSerializedWrite { get; init; }

    public static VcsCapabilities GitDefault { get; } = new()
    {
        VcsKind = Enum_VcsKind.Git,
        SupportsBranch = true,
        SupportsLocalCommit = true,
        SupportsMerge = true,
        SupportsAtomicDelivery = true,
        RequiresSerializedWrite = true
    };

    public static VcsCapabilities SvnDefault { get; } = new()
    {
        VcsKind = Enum_VcsKind.Svn,
        SupportsBranch = false,
        SupportsLocalCommit = false,
        SupportsMerge = false,
        SupportsAtomicDelivery = true,
        RequiresSerializedWrite = true
    };

    public static VcsCapabilities DirectoryDefault { get; } = new()
    {
        VcsKind = Enum_VcsKind.Directory,
        SupportsBranch = false,
        SupportsLocalCommit = false,
        SupportsMerge = false,
        SupportsAtomicDelivery = true,
        RequiresSerializedWrite = true
    };
}
