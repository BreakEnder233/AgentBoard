namespace AgentBoard.Core.Vcs;

/// <summary>
/// VCS 中立候选提交预处理结果：
/// Git 在测试入队或交卷前可自动暂存并提交范围内脏改动；
/// SVN / Directory 等无本地提交模型的 VCS 默认返回 <see cref="NoOp"/>。
/// </summary>
public sealed record VcsPrepareCandidateResult(
    bool AutoCommitted,
    string? CommitHash,
    IReadOnlyList<string> StagedPaths,
    string? Notice)
{
    public static VcsPrepareCandidateResult NoOp { get; } = new(false, null, [], null);
}
