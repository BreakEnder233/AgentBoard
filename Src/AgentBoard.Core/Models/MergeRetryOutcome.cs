using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class MergeRetryOutcome
{
    public required TaskItem Task { get; init; }
    public required Enum_MergeFailureKind FailureKind { get; init; }
    public required bool CountedAsFailure { get; init; }
    public required bool IsUpstreamConflict { get; init; }
}
