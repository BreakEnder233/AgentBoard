using AgentBoard.Core.Enums;

namespace AgentBoard.Git.Models;

/// <summary>
/// 展开后的单条验证步骤：支持原生命令直调、并行批次分组与物理核分档并发控制。
/// </summary>
public sealed class ExpandedVerifyStep
{
    public required string DisplayCommand { get; init; }
    public string? ShellCommand { get; init; }
    public string? Executable { get; init; }
    public IReadOnlyList<string>? Arguments { get; init; }
    public string? ParallelBatchId { get; init; }
    public Enum_TestParallelPolicy ParallelPolicy { get; init; } = Enum_TestParallelPolicy.Default;
    public int? OverrideMaxCpuCores { get; init; }
    public int? OverrideCoreStartOffset { get; init; }
}
