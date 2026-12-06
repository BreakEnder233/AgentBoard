namespace AgentBoard.Core.Models;

/// <summary>
/// 性能计划持久化数据结构（保存于数据目录 performance-plans.json）。
/// </summary>
public sealed class PerformancePlanStoreData
{
    public bool Enabled { get; set; } = true;
    public string? ActivePresetId { get; set; }
    public List<PerformancePreset> Presets { get; set; } = [];
    public List<PerformanceScheduleRule> Rules { get; set; } = [];
    public List<PerformancePlanEventRecord> RecentEvents { get; set; } = [];
}
