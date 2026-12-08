namespace AgentBoard.Server.Endpoints.Requests;

public sealed class UploadAttachmentBase64ApiRequest
{
    public string FileName { get; set; } = string.Empty;
    public string? MimeType { get; set; }
    public string ContentBase64 { get; set; } = string.Empty;
    public long? TaskId { get; set; }
    public long? MessageId { get; set; }
    public string? Caption { get; set; }
    public string? RelativePath { get; set; }
    public bool Overwrite { get; set; }
}
