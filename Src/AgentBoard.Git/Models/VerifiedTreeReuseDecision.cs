namespace AgentBoard.Git.Models;

/// <summary>
/// 合并前已验证代码树缓存复用判定结果。
/// </summary>
public sealed record VerifiedTreeReuseDecision(
    bool Matched,
    bool IsDocOnlyReuse,
    string? ReusedRunId);
