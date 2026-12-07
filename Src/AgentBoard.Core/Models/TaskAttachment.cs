using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class TaskAttachment
{
    public string Id { get; set; } = string.Empty;
    public long? TaskId { get; set; }
    public long? MessageId { get; set; }
    public Enum_AttachmentOwnerKind OwnerKind { get; set; } = Enum_AttachmentOwnerKind.Unassigned;
    public string FileName { get; set; } = string.Empty;
    public string MimeType { get; set; } = AttachmentConsts.DEFAULT_MIME_TYPE;
    public long SizeBytes { get; set; }
    public bool IsImage { get; set; }
    public string StoragePath { get; set; } = string.Empty;
    public string? SourcePath { get; set; }
    public string? Sha256 { get; set; }
    public string? Caption { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
    public string DownloadUrl => $"{AttachmentConsts.DOWNLOAD_URL_PREFIX}{Id}";
}
