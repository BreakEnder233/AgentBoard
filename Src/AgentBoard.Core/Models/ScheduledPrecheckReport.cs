namespace AgentBoard.Core.Models;

/// <summary>
/// 本地前置检查命令输出的标准化协议报告。
/// </summary>
public sealed class ScheduledPrecheckReport
{
    public bool HasIssues { get; init; }
    public string? Summary { get; init; }
    public IReadOnlyList<ScheduledPrecheckTaskDraft> Tasks { get; init; } = [];
}
