namespace AgentBoard.Core.Models;

public sealed class TimelineConcurrencyPoint
{
    public DateTimeOffset AtUtc { get; set; }
    public int ActiveExecutionCount { get; set; }
    public int WaitingCount { get; set; }
    public int MergeQueuedCount { get; set; }
    public int PlanReadyCount { get; set; }
    public int ActiveTestCount { get; set; }
    public int QueuedTestCount { get; set; }
}
