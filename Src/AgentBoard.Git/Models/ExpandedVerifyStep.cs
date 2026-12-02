namespace AgentBoard.Git.Models;

/// <summary>
/// 展开后的单条验证步骤：支持原生命令直调（避免壳层转义筛选表达式）或常规 Shell 命令。
/// </summary>
public sealed class ExpandedVerifyStep
{
    public required string DisplayCommand { get; init; }
    public string? ShellCommand { get; init; }
    public string? Executable { get; init; }
    public IReadOnlyList<string>? Arguments { get; init; }
}
