namespace AgentBoard.Git.Models;

/// <summary>
/// 单步测试执行前的动态 CPU 核数与进程优先级预算。
/// </summary>
public readonly record struct StepResourceBudget(
    int? MaxCpuCores,
    bool? UseBelowNormalPriority);
