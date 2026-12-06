namespace AgentBoard.Core.Constants;

/// <summary>
/// 性能计划子系统常量。
/// </summary>
public static class PerformancePlanConsts
{
    public const int MIN_CPU_PERFORMANCE_PERCENT = 5;
    public const int MAX_CPU_PERFORMANCE_PERCENT = 100;
    public const int MAX_RECENT_HISTORY_ENTRIES = 30;
    public const int DEFAULT_TRIGGER_GRACE_MINUTES = 2;
    public const string STORE_FILE_NAME = "performance-plans.json";
    public const string TRIGGER_SOURCE_SCHEDULE = "schedule";
    public const string TRIGGER_SOURCE_MANUAL = "manual";
}
