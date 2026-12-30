namespace AgentBoard.Core.Vcs;

public sealed class VcsCandidateSnapshot
{
    public string BaselineId { get; init; } = string.Empty;
    public string Fingerprint { get; init; } = string.Empty;
    public string? CommitOrRevision { get; init; }
    public Dictionary<string, VcsFileEntry> Files { get; init; } = new(StringComparer.OrdinalIgnoreCase);
    public HashSet<string> ChangedPaths { get; init; } = new(StringComparer.OrdinalIgnoreCase);
    public bool IsClean { get; init; } = true;
    public IReadOnlyList<string> DirtyFiles { get; init; } = [];
    public bool IsFingerprintReliable { get; init; } = true;
}
