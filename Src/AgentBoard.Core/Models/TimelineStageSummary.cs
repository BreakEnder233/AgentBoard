using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class TimelineStageSummary
{
    public Enum_TaskStatus Status { get; set; }
    public int SpanCount { get; set; }
    public double TotalSeconds { get; set; }
    public double AverageSeconds { get; set; }
    public double MaxSeconds { get; set; }
}
