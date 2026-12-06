namespace AgentBoard.Core.Constants;

/// <summary>
/// 测试队列槽位预留与动态 CPU 核数切分常量。
/// </summary>
public static class TestSchedulingConsts
{
    public const int MERGE_VERIFY_RESERVED_SLOTS = 1;
    public const int HIGH_PRIORITY_CPU_SHARE_NUMERATOR = 6;
    public const int HIGH_PRIORITY_CPU_SHARE_DENOMINATOR = 10;
    public const int MIN_DYNAMIC_CPU_CORES = 1;
}
