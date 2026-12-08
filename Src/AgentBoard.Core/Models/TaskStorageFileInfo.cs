using AgentBoard.Core.Constants;

namespace AgentBoard.Core.Models;

/// <summary>
/// 描述工单专属存储空间内的单个文件（支持任意子目录相对路径）。
/// </summary>
public sealed class TaskStorageFileInfo
{
    public long TaskId { get; init; }
    public string RelativePath { get; init; } = string.Empty;
    public string FileName { get; init; } = string.Empty;
    public string MimeType { get; init; } = AttachmentConsts.DEFAULT_MIME_TYPE;
    public long SizeBytes { get; init; }
    public bool IsImage { get; init; }
    public bool IsMarkdown { get; init; }
    public bool IsText { get; init; }
    public string StoragePath { get; init; } = string.Empty;
    public string FileUrl { get; init; } = string.Empty;
    public DateTimeOffset UpdatedAtUtc { get; init; }
    public string? AttachmentId { get; init; }
    public string? Caption { get; init; }
    public string Role { get; init; } = "file";
}
