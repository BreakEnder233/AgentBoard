namespace AgentBoard.Server.Endpoints.Requests;

public sealed class ImportAttachmentPathApiRequest
{
    public string LocalPath { get; set; } = string.Empty;
    public long? TaskId { get; set; }
    public long? MessageId { get; set; }
    public string? Caption { get; set; }
}
