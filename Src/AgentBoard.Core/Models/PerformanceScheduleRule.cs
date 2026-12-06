namespace AgentBoard.Core.Models;

/// <summary>
/// 性能计划定时规则：在指定星期与本地时间点自动应用某个性能预设。
/// </summary>
public sealed class PerformanceScheduleRule
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public bool Enabled { get; set; } = true;
    public string PresetId { get; set; } = string.Empty;

    /// <summary>
    /// 生效星期列表（0=周日，1=周一 ... 6=周六，与 System.DayOfWeek 数值一致）。
    /// </summary>
    public List<int> DaysOfWeek { get; set; } = [0, 1, 2, 3, 4, 5, 6];

    /// <summary>
    /// 本地触发时间（HH:mm，如 "20:00"、"00:00"、"09:00"）。
    /// </summary>
    public string TimeOfDay { get; set; } = "09:00";

    /// <summary>
    /// 自动触发时是否发送系统消息提示。
    /// </summary>
    public bool NotifyOnTrigger { get; set; } = true;

    /// <summary>
    /// 最近一次自动触发的本地日期键（yyyy-MM-dd），防止同一天重复触发。
    /// </summary>
    public string? LastTriggeredDateKey { get; set; }

    public DateTimeOffset? LastTriggeredAtUtc { get; set; }
}
