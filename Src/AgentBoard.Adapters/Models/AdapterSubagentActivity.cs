namespace AgentBoard.Adapters.Models;

public sealed class AdapterSubagentActivity
{
    public int TotalCount { get; init; }
    public int RunningCount { get; init; }
    public DateTimeOffset? LatestUpdateTimeUtc { get; init; }
}
