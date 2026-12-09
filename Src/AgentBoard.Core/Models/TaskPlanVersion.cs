namespace AgentBoard.Core.Models;

public sealed class TaskPlanVersion
{
    public long Id { get; set; }
    public long TaskId { get; set; }
    public int Version { get; set; }
    public string? PlanDocPath { get; set; }
    public string Sha256 { get; set; } = string.Empty;
    public string Summary { get; set; } = string.Empty;
    public List<string> ProposedScopes { get; set; } = [];
    public string? SubmittedBySessionId { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
}
