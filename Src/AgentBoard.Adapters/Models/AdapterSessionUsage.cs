namespace AgentBoard.Adapters.Models;

public sealed class AdapterSessionUsage
{
    public string SessionId { get; init; } = string.Empty;
    public string AdapterName { get; init; } = string.Empty;
    public string Model { get; init; } = string.Empty;
    public long InputTokens { get; init; }
    public long OutputTokens { get; init; }
    public long CachedTokens { get; init; }
    public decimal EstimatedCostUsd { get; init; }
    public long DurationMs { get; init; }
    public string Source { get; init; } = string.Empty;
}
