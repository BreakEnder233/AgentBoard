namespace AgentBoard.Server.Endpoints.Requests;

public sealed class ArchiveTaskApiRequest
{
    public bool Archived { get; set; } = true;
    public bool IncludeSubtasks { get; set; }
    public bool? WaitForSessionSync { get; set; }
}
