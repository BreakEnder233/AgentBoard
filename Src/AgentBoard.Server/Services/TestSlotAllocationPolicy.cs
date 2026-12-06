using AgentBoard.Core.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Server.Services;

/// <summary>
/// 测试槽位预留与动态资源分配策略：
/// 当并行测试槽位 >= 2 时仅为合并验证/独占锁预留 1 个高优槽位，其余槽位继续跑普通测试；
/// 并发运行时按高优优先切分 CPU 核数并将普通测试降为后台低优先级。
/// </summary>
public static class TestSlotAllocationPolicy
{
    public static int ComputeNormalTestSlotLimit(
        int totalSlots,
        bool queuesPaused,
        bool hasHighPriorityDemand,
        bool hasExecutableMergeWork)
    {
        if (queuesPaused || totalSlots <= 0)
        {
            return 0;
        }

        int reservedSlots = (hasHighPriorityDemand || hasExecutableMergeWork)
            ? TestSchedulingConsts.MERGE_VERIFY_RESERVED_SLOTS
            : 0;
        return Math.Max(0, totalSlots - reservedSlots);
    }

    public static bool ShouldYieldNormalTest(
        int totalSlots,
        int runningNormalCount,
        bool queuesPaused,
        bool hasHighPriorityDemand,
        bool hasExecutableMergeWork)
    {
        int normalLimit = ComputeNormalTestSlotLimit(
            totalSlots,
            queuesPaused,
            hasHighPriorityDemand,
            hasExecutableMergeWork);
        return runningNormalCount > normalLimit;
    }

    public static StepResourceBudget ResolveDynamicBudget(
        int configuredMaxCpuCores,
        bool defaultBelowNormalPriority,
        int runningTotalCount,
        int runningHighPriorityCount,
        bool isCurrentHighPriority,
        int? logicalProcessorCountOverride = null)
    {
        int logicalCores = Math.Max(1, logicalProcessorCountOverride ?? Environment.ProcessorCount);
        int totalCores = configuredMaxCpuCores > 0
            ? Math.Min(configuredMaxCpuCores, logicalCores)
            : logicalCores;

        if (runningTotalCount <= 1)
        {
            return new StepResourceBudget(
                MaxCpuCores: configuredMaxCpuCores > 0 ? totalCores : null,
                UseBelowNormalPriority: defaultBelowNormalPriority);
        }

        if (runningHighPriorityCount > 0)
        {
            int rawHighShare = (int)Math.Ceiling(
                totalCores * (double)TestSchedulingConsts.HIGH_PRIORITY_CPU_SHARE_NUMERATOR
                / TestSchedulingConsts.HIGH_PRIORITY_CPU_SHARE_DENOMINATOR);
            int maxHighShare = Math.Max(TestSchedulingConsts.MIN_DYNAMIC_CPU_CORES, totalCores - TestSchedulingConsts.MIN_DYNAMIC_CPU_CORES);
            int highShare = Math.Clamp(rawHighShare, TestSchedulingConsts.MIN_DYNAMIC_CPU_CORES, maxHighShare);

            if (isCurrentHighPriority)
            {
                int perHighCores = Math.Max(
                    TestSchedulingConsts.MIN_DYNAMIC_CPU_CORES,
                    highShare / Math.Max(1, runningHighPriorityCount));
                return new StepResourceBudget(
                    MaxCpuCores: perHighCores,
                    UseBelowNormalPriority: false);
            }

            int normalCount = Math.Max(1, runningTotalCount - runningHighPriorityCount);
            int remainingCores = Math.Max(TestSchedulingConsts.MIN_DYNAMIC_CPU_CORES, totalCores - highShare);
            int perNormalCores = Math.Max(TestSchedulingConsts.MIN_DYNAMIC_CPU_CORES, remainingCores / normalCount);
            return new StepResourceBudget(
                MaxCpuCores: perNormalCores,
                UseBelowNormalPriority: true);
        }

        int equalShare = Math.Max(
            TestSchedulingConsts.MIN_DYNAMIC_CPU_CORES,
            totalCores / Math.Max(1, runningTotalCount));
        return new StepResourceBudget(
            MaxCpuCores: equalShare,
            UseBelowNormalPriority: defaultBelowNormalPriority);
    }
}
