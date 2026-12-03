namespace AgentBoard.Git.Models;

/// <summary>
/// 描述单个物理核心的能效等级、物理核序号及其包含的逻辑处理器索引列表。
/// </summary>
public sealed record CpuCoreInfo(
    byte EfficiencyClass,
    int PhysicalCoreIndex,
    IReadOnlyList<int> LogicalProcessorIndices);
