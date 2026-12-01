namespace AgentBoard.Adapters.Models;

public sealed class AntigravityConnectionInfo
{
    public string LsAddress { get; set; } = string.Empty;
    public string CsrfToken { get; set; } = string.Empty;
    public string ProjectId { get; set; } = string.Empty;
    public string? EnvironmentId { get; set; }
    public DateTimeOffset UpdatedAtUtc { get; set; }

    public bool IsConfigured =>
        !string.IsNullOrWhiteSpace(LsAddress) &&
        !string.IsNullOrWhiteSpace(CsrfToken);
}
