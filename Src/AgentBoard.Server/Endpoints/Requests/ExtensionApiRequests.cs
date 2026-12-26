using System.Text.Json;

namespace AgentBoard.Server.Endpoints.Requests;

public sealed class PlanExtensionApiRequest
{
    public string? ExtensionRef { get; set; }
    public string? Command { get; set; }
    public JsonElement? Input { get; set; }
    public long? TaskId { get; set; }
    public long? IfRevision { get; set; }
}

public sealed class RunExtensionApiRequest
{
    public string? PlanId { get; set; }
    public string? Key { get; set; }
    public string? IdempotencyKey { get; set; }
}

public sealed class VerifyExtensionApiRequest
{
    public string? JobId { get; set; }
    public string? Key { get; set; }
    public string? IdempotencyKey { get; set; }
}
