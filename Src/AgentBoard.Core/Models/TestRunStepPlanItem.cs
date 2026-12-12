namespace AgentBoard.Core.Models;

/// <summary>
/// 托管测试或合并验证的单个计划步骤状态与耗时预期。
/// </summary>
public sealed class TestRunStepPlanItem
{
    public required int Index { get; init; }
    public required string Command { get; init; }
    public required string ShortLabel { get; init; }
    public required string Status { get; init; }
    public long? ActualDurationMs { get; init; }
    public long? EstimatedDurationMs { get; init; }
    public int? ExitCode { get; init; }
    public string? ParallelBatchId { get; init; }
    public int? OverrideMaxCpuCores { get; init; }
    public int? OverrideCoreStartOffset { get; init; }
}
