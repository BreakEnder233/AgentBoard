namespace AgentBoard.Git.Models;

/// <summary>
/// 产物卫生清理执行结果摘要。
/// </summary>
public sealed class WorktreeSanitizeResult
{
    public bool RuntimeArtifactsCleared { get; init; }
    public bool BuildOutputsCleared { get; init; }
    public string? BuildOutputClearReason { get; init; }
}
