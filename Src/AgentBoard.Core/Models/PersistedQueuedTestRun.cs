using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

/// <summary>
/// 持久化在 SQLite 中、尚未开始运行的排队托管测试条目，供热更新重启后无缝恢复并保留原 RunId。
/// </summary>
public sealed class PersistedQueuedTestRun
{
    public required string RunId { get; init; }
    public required long TaskId { get; init; }
    public required string TaskTitle { get; init; }
    public required Enum_TestRunKind Kind { get; init; }
    public required string VerifyPreset { get; init; }
    public string? Filter { get; init; }
    public string? TestTarget { get; init; }
    public required string WorkingDirectory { get; init; }
    public required int Priority { get; init; }
    public required DateTimeOffset EnqueuedAtUtc { get; init; }
}
