namespace AgentBoard.Git.Models;

/// <summary>
/// 公共步骤批次执行器的最终汇总结果。
/// </summary>
public sealed class VerifyBatchRunOutcome
{
    public bool Succeeded { get; init; }
    public bool Yielded { get; init; }
    public int NextStepIndex { get; init; }
    public string? FailureMessage { get; init; }
}
