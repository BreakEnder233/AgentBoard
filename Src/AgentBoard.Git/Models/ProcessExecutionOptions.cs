using AgentBoard.Core.Enums;

namespace AgentBoard.Git.Models;

/// <summary>
/// 外部命令执行时的资源节流与环境选项（用于限制后台测试/构建的 CPU 占用、并发分档与物理核偏移）。
/// </summary>
public sealed class ProcessExecutionOptions
{
    public int MaxCpuCores { get; init; }
    public bool UseBelowNormalPriority { get; init; }
    public int CoreStartOffset { get; init; }
    public nint? ExplicitAffinityMask { get; init; }
    public Enum_TestParallelPolicy ParallelPolicy { get; init; } = Enum_TestParallelPolicy.Default;
    public int? OverrideMaxCpuCores { get; init; }
    public int? OverrideCoreStartOffset { get; init; }
    public IReadOnlyDictionary<string, string>? EnvironmentVariables { get; init; }
}
