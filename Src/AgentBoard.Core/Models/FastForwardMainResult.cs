namespace AgentBoard.Core.Models;

/// <summary>
/// 强制快进本地主干分支到远端的执行结果。
/// </summary>
public sealed class FastForwardMainResult
{
    public bool Succeeded { get; init; }
    public string BaseBranch { get; init; } = string.Empty;
    public string RemoteName { get; init; } = string.Empty;
    public string? PreviousCommitHash { get; init; }
    public string? NewCommitHash { get; init; }
    public bool CleanedUntracked { get; init; }
    public string Message { get; init; } = string.Empty;
}
