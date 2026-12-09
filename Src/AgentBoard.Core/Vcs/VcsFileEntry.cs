namespace AgentBoard.Core.Vcs;

public sealed class VcsFileEntry
{
    public string RelativePath { get; init; } = string.Empty;
    public VcsFileChangeKind ChangeKind { get; init; } = VcsFileChangeKind.Modified;
    public string? Sha256 { get; init; }
    public string? BaselineSha256 { get; init; }
    public long SizeBytes { get; init; }
}
