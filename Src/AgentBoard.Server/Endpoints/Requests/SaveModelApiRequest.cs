namespace AgentBoard.Server.Endpoints.Requests;

public sealed class SaveModelApiRequest
{
    public string AdapterName { get; set; } = string.Empty;
    public string ModelId { get; set; } = string.Empty;
    public string? DisplayName { get; set; }
    public string? Description { get; set; }
}
