using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Services;

namespace AgentBoard.Git.Models;

/// <summary>
/// 并行/串行步骤批次公共执行请求。
/// </summary>
public sealed class VerifyBatchRunRequest
{
    public required IReadOnlyList<ExpandedVerifyStep> Steps { get; init; }
    public int StartStepIndex { get; init; }
    public required string WorkingDirectory { get; init; }
    public required BoardProjectConfig Config { get; init; }
    public int? EffectiveTestMaxCpuCores { get; init; }
    public Func<StepResourceBudget>? ResolveDynamicResourceBudget { get; init; }
    public required IProcessRunner ProcessRunner { get; init; }
    public TimeSpan? StepTimeout { get; init; }
    public CancellationToken CancellationToken { get; init; }
    public bool FailFastInBatch { get; init; } = true;
    public int OutputSnippetMaxLength { get; init; } = GitConsts.MAX_LOG_SNIPPET_LENGTH;
    public string? ReportTempRootDirectory { get; init; }
    public bool EnableTestReportCollection { get; init; }
    public IReadOnlyList<string>? ExtraReportGlobs { get; init; }
    public Func<int, bool>? ShouldYieldBeforeBatch { get; init; }
    public Action<IReadOnlyList<int>, string>? OnBatchStarting { get; init; }
    public Action<string>? AppendLogLine { get; init; }
    public Action<TestRunStepResult, int>? OnStepCommitted { get; init; }
    public Action<int, int, string>? OnBatchCompleted { get; init; }
}
