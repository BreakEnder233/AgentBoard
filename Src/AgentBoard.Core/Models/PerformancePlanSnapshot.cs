namespace AgentBoard.Core.Models;

/// <summary>
/// 性能计划完整快照（用于界面展示与快照同步）。
/// </summary>
public sealed class PerformancePlanSnapshot
{
    public bool Enabled { get; init; }
    public int? CurrentMaxCpuPerformancePercent { get; init; }
    public bool CpuControlSupported { get; init; }
    public bool SystemNotificationSupported { get; init; }
    public string? ActivePresetId { get; init; }
    public string? ActivePresetName { get; init; }
    public PerformanceNextTriggerInfo? NextTrigger { get; init; }
    public IReadOnlyList<PerformancePreset> Presets { get; init; } = [];
    public IReadOnlyList<PerformanceScheduleRule> Rules { get; init; } = [];
    public IReadOnlyList<PerformancePlanEventRecord> RecentEvents { get; init; } = [];
}
