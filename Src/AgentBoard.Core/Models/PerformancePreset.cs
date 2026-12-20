namespace AgentBoard.Core.Models;

/// <summary>
/// 性能预设：定义一组可一键应用或由定时计划自动触发的性能与派发参数。
/// 所有动作字段均可为 null，表示应用该预设时保持对应项当前值不变。
/// </summary>
public sealed class PerformancePreset
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public bool? DispatchPaused { get; set; }
    public bool? SuspendActiveSessions { get; set; }
    public int? MaxCpuPerformancePercent { get; set; }
    public int? TestMaxCpuCores { get; set; }
    public int? MaxConcurrency { get; set; }
    public int? MaxConcurrentTestRuns { get; set; }
}
