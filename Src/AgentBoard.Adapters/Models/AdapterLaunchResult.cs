namespace AgentBoard.Adapters.Models;

public sealed class AdapterLaunchResult
{
    public required string SessionId { get; init; }
    public required string SessionTitle { get; init; }
    public string? OpenHint { get; init; }
}
