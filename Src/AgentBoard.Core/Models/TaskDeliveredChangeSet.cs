using AgentBoard.Core.Enums;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Core.Models;

public sealed class TaskDeliveredChangeSet
{
    public long Id { get; set; }
    public long TaskId { get; set; }
    public Enum_VcsKind VcsKind { get; set; } = Enum_VcsKind.Git;
    public string? BaselineId { get; set; }
    public string DeliveredRef { get; set; } = string.Empty;
    public string TreeOrManifestHash { get; set; } = string.Empty;
    public Dictionary<string, VcsFileEntry> Files { get; set; } = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, VcsFileEntry> SubmittedFiles { get; set; } = new(StringComparer.OrdinalIgnoreCase);
    public List<string> AutoMergedFiles { get; set; } = [];
    public bool ByteVerified { get; set; }
    public string? VerificationNote { get; set; }
    public DateTimeOffset DeliveredAtUtc { get; set; }
}
