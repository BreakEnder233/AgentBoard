namespace AgentBoard.Adapters.Models;

public sealed class AntigravityProbeResult
{
    public bool Connected { get; init; }
    public string LsAddress { get; init; } = string.Empty;
    public string ProjectId { get; init; } = string.Empty;
    public string StatusSummary { get; init; } = string.Empty;
    public string Message { get; init; } = string.Empty;
}
