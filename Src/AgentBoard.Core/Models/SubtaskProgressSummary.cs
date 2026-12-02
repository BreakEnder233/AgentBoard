namespace AgentBoard.Core.Models;

public sealed class SubtaskProgressSummary
{
    public int TotalCount { get; init; }
    public int EffectiveTotalCount { get; init; }
    public int CompletedCount { get; init; }
    public int CancelledCount { get; init; }
    public int ActiveCount { get; init; }
    public int FailedCount { get; init; }
    public double CompletionPercent { get; init; }
}
