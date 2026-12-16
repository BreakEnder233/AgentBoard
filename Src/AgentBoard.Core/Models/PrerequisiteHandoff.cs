using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class PrerequisiteHandoff
{
    public long TaskId { get; set; }
    public string Title { get; set; } = string.Empty;
    public Enum_TaskStatus Status { get; set; }
    public string? MergedCommitHash { get; set; }
    public string? CompletionSummary { get; set; }
    public IReadOnlyList<string> ChangedFiles { get; set; } = [];
    public string? ReviewSummary { get; set; }
    public string? WalkthroughAbsolutePath { get; set; }
}
