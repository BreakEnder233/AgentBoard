namespace AgentBoard.Adapters.Models;

public sealed class AdapterSessionStatus
{
    public required Enum_SessionRunState RunState { get; init; }
    public string? Title { get; init; }
    public string? Summary { get; init; }
    public string? OpenHint { get; init; }
    public DateTimeOffset? UpdateTimeUtc { get; init; }
}
