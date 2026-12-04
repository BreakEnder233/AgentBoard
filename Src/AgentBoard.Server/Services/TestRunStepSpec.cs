using AgentBoard.Core.Enums;
using AgentBoard.Git.Models;

namespace AgentBoard.Server.Services;

internal sealed class TestRunStepSpec
{
    public required string DisplayCommand { get; init; }
    public string? ShellCommand { get; init; }
    public string? Executable { get; init; }
    public IReadOnlyList<string>? Arguments { get; init; }
    public string? ParallelBatchId { get; init; }
    public Enum_TestParallelPolicy ParallelPolicy { get; init; } = Enum_TestParallelPolicy.Default;
    public int? OverrideMaxCpuCores { get; init; }
    public int? OverrideCoreStartOffset { get; init; }

    public ExpandedVerifyStep ToExpandedVerifyStep() => new()
    {
        DisplayCommand = DisplayCommand,
        ShellCommand = ShellCommand,
        Executable = Executable,
        Arguments = Arguments,
        ParallelBatchId = ParallelBatchId,
        ParallelPolicy = ParallelPolicy,
        OverrideMaxCpuCores = OverrideMaxCpuCores,
        OverrideCoreStartOffset = OverrideCoreStartOffset
    };

    public static TestRunStepSpec FromExpandedVerifyStep(ExpandedVerifyStep step) => new()
    {
        DisplayCommand = step.DisplayCommand,
        ShellCommand = step.ShellCommand,
        Executable = step.Executable,
        Arguments = step.Arguments,
        ParallelBatchId = step.ParallelBatchId,
        ParallelPolicy = step.ParallelPolicy,
        OverrideMaxCpuCores = step.OverrideMaxCpuCores,
        OverrideCoreStartOffset = step.OverrideCoreStartOffset
    };
}
