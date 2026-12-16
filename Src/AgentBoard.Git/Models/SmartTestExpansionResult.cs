using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;

namespace AgentBoard.Git.Models;

/// <summary>
/// 智能测试展开的完整结果，除可执行步骤外还携带配置健康度与回退诊断信息。
/// </summary>
public sealed class SmartTestExpansionResult
{
    public required List<ExpandedVerifyStep> Steps { get; init; }
    public required BoardProjectConfig EffectiveConfig { get; init; }
    public List<TestDiagnosticItem> Diagnostics { get; } = [];
    public bool UsedUnconfiguredFallback { get; init; }
    public bool UsedAutoPreset { get; init; }
    public string? AutoPresetId { get; init; }
    public bool TriggeredFullFallback { get; init; }
    public IReadOnlyList<string> FallbackTriggerPaths { get; init; } = [];
    public bool IsFullSuiteRun { get; init; }
    public bool ContainsSmartToken { get; init; }
    public string? ConfigSourcePath { get; init; }
    public string? ExternalSmartTestPath { get; init; }
    public bool ConfigHotReloaded { get; init; }
    public string? ModeSummary { get; init; }
}
