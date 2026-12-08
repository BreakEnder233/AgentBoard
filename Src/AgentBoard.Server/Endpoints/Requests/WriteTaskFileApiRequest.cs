namespace AgentBoard.Server.Endpoints.Requests;

public sealed class WriteTaskFileApiRequest
{
    public string Content { get; set; } = string.Empty;
    public string? Caption { get; set; }
    public bool MarkAsPlan { get; set; }
    public bool MarkAsWalkthrough { get; set; }
}
