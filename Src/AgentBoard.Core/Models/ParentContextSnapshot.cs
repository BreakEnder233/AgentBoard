namespace AgentBoard.Core.Models;

public sealed class ParentContextSnapshot
{
    public long ParentTaskId { get; init; }
    public string ParentTitle { get; init; } = string.Empty;
    public string ParentStorageDirPath { get; init; } = string.Empty;
    public string? SharedContextDocRelativePath { get; init; }
    public string? SharedContextDocAbsolutePath { get; init; }
    public string? SharedContextInlineContent { get; init; }
    public bool SharedContextTruncated { get; init; }
    public int SharedContextTotalLines { get; init; }
    public long SharedContextTotalBytes { get; init; }
    public IReadOnlyList<TaskStorageFileInfo> ReferenceFiles { get; init; } = [];
}
