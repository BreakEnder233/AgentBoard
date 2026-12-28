namespace AgentBoard.Adapters.Models;

/// <summary>
/// Delegated（wfd_*）只读托管委派的适配器启动上下文。
/// </summary>
public sealed class DelegationLaunchContext
{
    public required string RunId { get; init; }
    public required string RootRunId { get; init; }
    public string? ParentRunId { get; init; }
    public int DelegationDepth { get; init; } = 1;
    public string? RepoId { get; init; }
    public string? WorkingDirectory { get; init; }
}
