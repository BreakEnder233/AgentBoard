namespace AgentBoard.Server.Endpoints.Requests;

public sealed class ArchiveTasksBatchApiRequest
{
    public List<long> TaskIds { get; set; } = [];
    public bool Archived { get; set; } = true;
    public bool WaitForSessionSync { get; set; }
}
