using AgentBoard.Core.Models;

namespace AgentBoard.Server.Endpoints.Requests;

public sealed class AntigravityHandshakeRequest
{
    public string LsAddress { get; set; } = string.Empty;
    public string CsrfToken { get; set; } = string.Empty;
    public string? ProjectId { get; set; }
    public string? EnvironmentId { get; set; }
    public List<AdapterModelOption>? Models { get; set; }
}
