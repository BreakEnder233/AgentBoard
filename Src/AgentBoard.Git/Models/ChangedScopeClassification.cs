using AgentBoard.Core.Configuration;

namespace AgentBoard.Git.Models;

/// <summary>
/// 改动面分类结果，决定构建裁剪与测试分片策略（仓库级可配置、语言无关）。
/// </summary>
public sealed class ChangedScopeClassification
{
    public bool FallbackToFull { get; set; }
    public bool HasCoreTestImpact { get; set; }
    public bool HasSourceChange { get; set; }
    public bool HasBroadTestSupportChange { get; set; }
    public bool IsPureDocsOnly { get; set; }
    public List<string> NormalizedPaths { get; } = [];
    public HashSet<string> SelectedSuites { get; } = new(StringComparer.OrdinalIgnoreCase);
    public HashSet<string> TestOnlyClassNames { get; } = new(StringComparer.OrdinalIgnoreCase);
    public List<DeclarativeTestShardConfig> MatchedExtraSteps { get; } = [];
    public List<DeclarativeTestShardConfig> MatchedDeclarativeShards { get; } = [];
    public List<string> FallbackTriggerPaths { get; } = [];
}
