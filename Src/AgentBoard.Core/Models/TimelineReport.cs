namespace AgentBoard.Core.Models;

public sealed class TimelineReport
{
    public DateTimeOffset WindowStartUtc { get; set; }
    public DateTimeOffset WindowEndUtc { get; set; }
    public int MaxConcurrency { get; set; }
    public int MaxConcurrentTestRuns { get; set; }
    public int PeakActiveConcurrency { get; set; }
    public double AverageActiveConcurrency { get; set; }
    public int PeakTestConcurrency { get; set; }
    public double AverageTestConcurrency { get; set; }
    public int PeakQueuedTestCount { get; set; }
    public double AverageQueuedTestCount { get; set; }
    public int ExcludedArchivedTaskCount { get; set; }
    public IReadOnlyList<TimelineConcurrencyPoint> ConcurrencySeries { get; set; } = [];
    public IReadOnlyList<TimelineStageSummary> StageSummaries { get; set; } = [];
    public IReadOnlyList<TimelineTaskRow> Tasks { get; set; } = [];
}
