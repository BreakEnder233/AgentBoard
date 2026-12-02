using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

/// <summary>
/// 当前正在串行合入中的工单实时阶段快照。
/// </summary>
public sealed class ActiveMergeStatus
{
    public required long TaskId { get; init; }
    public required string TaskTitle { get; init; }
    public required Enum_MergeStage Stage { get; init; }
    public required string StageLabel { get; init; }
    public required int StageIndex { get; init; }
    public required int TotalStages { get; init; }
    public required DateTimeOffset StartedAtUtc { get; init; }
    public required DateTimeOffset StageStartedAtUtc { get; init; }
    public string? DetailNote { get; init; }
    public string? ReusedVerifiedRunId { get; init; }
    public string? VerifyRunId { get; init; }
    public long? EstimatedRemainingMs { get; init; }
}
