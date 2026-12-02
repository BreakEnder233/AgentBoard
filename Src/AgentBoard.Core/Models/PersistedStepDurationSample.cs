namespace AgentBoard.Core.Models;

/// <summary>
/// 持久化的测试步骤成功耗时样本，用于估算历史预期耗时。
/// </summary>
public sealed class PersistedStepDurationSample
{
    public required string CommandKey { get; init; }
    public required int CpuCores { get; init; }
    public required long DurationMs { get; init; }
    public required DateTimeOffset RecordedAtUtc { get; init; }
}
