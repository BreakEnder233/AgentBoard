using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Configuration;

/// <summary>
/// 仓库级、语言无关的智能测试展开与分片配置（支持简单声明分片、高级套件发现、动态装箱分片与零配置预设）。
/// </summary>
public sealed class SmartTestConfig
{
    public string? Preset { get; set; }
    public bool AutoParallelizeDeclarativeShards { get; set; } = true;
    public List<DeclarativeTestShardConfig> Shards { get; set; } = [];
    public List<string> ZeroImpactPatterns { get; set; } = [];
    public List<string> FallbackFullPatterns { get; set; } = [];
    public List<CommandPruneRuleConfig> CommandPruneRules { get; set; } = [];
    public ParallelBatchRuleConfig? ParallelBatchRule { get; set; }
    public List<ParallelBatchRuleConfig> ParallelBatchRules { get; set; } = [];
    public string? FilterCommandTemplate { get; set; }
    public string? FallbackCommand { get; set; }
    public SuiteShardingConfig? SuiteSharding { get; set; }
    public DynamicShardingConfig? DynamicSharding { get; set; }
    public TestProfilingConfig? Profiling { get; set; }
}

public sealed class DeclarativeTestShardConfig
{
    public string Label { get; set; } = string.Empty;
    public string? ShellCommand { get; set; }
    public string? Executable { get; set; }
    public List<string> Arguments { get; set; } = [];
    public List<string> MatchPatterns { get; set; } = [];
    public Enum_TestParallelPolicy ParallelPolicy { get; set; } = Enum_TestParallelPolicy.Default;
    public bool AlwaysRun { get; set; }
    public string? RequiredFile { get; set; }
    public string? ParallelGroup { get; set; }
    public int? CoreWeight { get; set; }
    public int? MinCores { get; set; }
    public int? MaxCores { get; set; }
    public int? MinBudgetCoresForParallel { get; set; }
}

public sealed class CommandPruneRuleConfig
{
    public string CommandContains { get; set; } = string.Empty;
    public List<string> SkipWhenAllMatch { get; set; } = [];
    public List<string> SkipWhenNoCoreTestsAndAllMatch { get; set; } = [];
    public List<string> SkipWhenAnyMatchAndNoCoreTests { get; set; } = [];
    public bool EnsurePresentBeforeCoreTests { get; set; }
    public string? DefaultCommand { get; set; }
}

public sealed class ParallelBatchRuleConfig
{
    public string FirstCommandContains { get; set; } = string.Empty;
    public string SecondCommandContains { get; set; } = string.Empty;
    public List<string> CommandsContain { get; set; } = [];
    public string BatchId { get; set; } = "build-and-guard";
}

public sealed class SuiteShardingConfig
{
    public SuiteRunnerConfig Runner { get; set; } = new();
    public SuiteTestDiscoveryConfig TestDiscovery { get; set; } = new();
    public string? AffinityFilePath { get; set; }
    public List<SmartTestPathRuleConfig> PathRules { get; set; } = [];
    public IsolationDimensionConfig? IsolationDimension { get; set; }
    public List<LogicShardConfig> LogicFullShards { get; set; } = [];
    public List<SerialShardConfig> SerialGroupShards { get; set; } = [];
    public int MinCoresForParallelPair { get; set; } = 6;
    public int ExclusivePairDedicatedCores { get; set; } = 2;
    public string ParallelPairBatchId { get; set; } = "physics-and-logic";
    public int ExclusivePairStartOffset { get; set; } = 0;
    public int LogicPairStartOffset { get; set; } = 2;
    public bool AutoParallelizeLogicFullShards { get; set; } = true;
    public bool AutoParallelizeSerialGroupShards { get; set; } = true;
    public bool AutoDynamicLogicSharding { get; set; } = true;
    public int MaxParallelProcessesPerGroup { get; set; } = 0;
}

public sealed class SuiteRunnerConfig
{
    public string Executable { get; set; } = "dotnet";
    public List<string> ArgumentsTemplate { get; set; } = [];
    public string? ShellCommandTemplate { get; set; }
    public string FilterJoiner { get; set; } = "|";
    public string FilterAndJoiner { get; set; } = "&";
    public string SuiteFilterTemplate { get; set; } = "FullyQualifiedName~{suite}.";
    public string SuiteExcludeTemplate { get; set; } = "FullyQualifiedName!~{suite}.";
    public string ClassFilterTemplate { get; set; } = "FullyQualifiedName~{className}";
    public string? ArchitectureFilter { get; set; }
    public string ArchitectureLabel { get; set; } = "Architecture";
    public string? FallbackCommand { get; set; }
}

public sealed class SuiteTestDiscoveryConfig
{
    public string TestRootPath { get; set; } = string.Empty;
    public string? RequiredProjectPath { get; set; }
    public List<string> IgnoredFolders { get; set; } = ["bin", "obj", "TestResults"];
    public string? TestFileSuffix { get; set; } = "Tests.cs";
    public List<string> FallbackOnFolderNames { get; set; } = [];
    public string? CoreTestsPrefix { get; set; }
}

public sealed class SmartTestPathRuleConfig
{
    public string? MatchPrefix { get; set; }
    public List<string> MatchPatterns { get; set; } = [];
    public int? ExtractSubdirSegment { get; set; }
    public bool MatchKnownTestDir { get; set; }
    public string? AffinitySection { get; set; }
    public List<string> TargetSuites { get; set; } = [];
    public bool FallbackToFullIfUnmatched { get; set; }
    public bool MarksCoreImpact { get; set; } = true;
    public bool MarksSourceChange { get; set; } = true;
    public bool ZeroCoreImpact { get; set; }
    public DeclarativeTestShardConfig? ExtraStep { get; set; }
}

public sealed class IsolationDimensionConfig
{
    public string ExclusiveTagFilter { get; set; } = string.Empty;
    public string NotExclusiveTagFilter { get; set; } = string.Empty;
    public string ExclusiveLabel { get; set; } = "Exclusive";
    public List<string> ExclusiveBearingSuites { get; set; } = [];
    public List<string> FullExclusiveTriggerSuites { get; set; } = [];
    public string? ExclusiveParallelGroup { get; set; }
    public int? ExclusiveDedicatedCores { get; set; }
    public string? SerialGroupSuite { get; set; }
    public string? SerialTagFilter { get; set; }
    public string? NotSerialTagFilter { get; set; }
    public List<string> SerialBearingSuites { get; set; } = [];
}

public sealed class LogicShardConfig
{
    public string Label { get; set; } = string.Empty;
    public List<string> Suites { get; set; } = [];
    public bool CatchAll { get; set; }
    public Enum_TestParallelPolicy ParallelPolicy { get; set; } = Enum_TestParallelPolicy.LogicFast;
    public bool PairWithExclusive { get; set; }
    public string? ParallelGroup { get; set; }
    public int? CoreWeight { get; set; }
    public int? MinCores { get; set; }
    public int? MaxCores { get; set; }
    public int? MinBudgetCoresForParallel { get; set; }
}

public sealed class SerialShardConfig
{
    public string Label { get; set; } = string.Empty;
    public string Filter { get; set; } = string.Empty;
    public Enum_TestParallelPolicy ParallelPolicy { get; set; } = Enum_TestParallelPolicy.ServerSafe;
    public string? ParallelGroup { get; set; }
    public int? CoreWeight { get; set; }
    public int? MinCores { get; set; }
    public int? MaxCores { get; set; }
    public int? MinBudgetCoresForParallel { get; set; }
}

public sealed class DynamicShardingConfig
{
    public bool Enabled { get; set; } = true;
    public int TargetShardCount { get; set; }
    public int MaxShards { get; set; } = 4;
    public int MaxSerialShards { get; set; } = 1;
    public int MinCoresPerShard { get; set; } = 2;
    public int MinUnitsToShard { get; set; } = 4;
    public string ParallelGroup { get; set; } = "auto-balanced-shards";
    public string DiscoveryMode { get; set; } = "auto";
    public int DiscoveryCacheSeconds { get; set; } = 300;
    public List<DynamicShardBucketRule> IsolationBuckets { get; set; } = [];
    public Enum_TestParallelPolicy DefaultParallelPolicy { get; set; } = Enum_TestParallelPolicy.LogicFast;
    public long DefaultUnknownUnitDurationMs { get; set; } = 1_000;
}

public sealed class DynamicShardBucketRule
{
    public string Label { get; set; } = string.Empty;
    public string? MatchFilter { get; set; }
    public List<string> MatchSuitePatterns { get; set; } = [];
    public Enum_TestParallelPolicy ParallelPolicy { get; set; } = Enum_TestParallelPolicy.ServerSafe;
    public int MaxShards { get; set; } = 1;
    public string? ParallelGroup { get; set; }
    public int? DedicatedCores { get; set; }
    public int? MinCores { get; set; }
    public int? MaxCores { get; set; }
    public int? CoreWeight { get; set; }
}

public sealed class TestProfilingConfig
{
    public bool Enabled { get; set; } = true;
    public List<string> ExtraReportGlobs { get; set; } = [];
    public double RegressionThresholdPercent { get; set; } = 25.0;
    public long RegressionMinDeltaMs { get; set; } = 15_000;
    public double ShardImbalanceThresholdPercent { get; set; } = 60.0;
    public double LowParallelismEfficiencyRatio { get; set; } = 0.35;
    public long AdvisorySlowClassMs { get; set; } = 30_000;
    public long AdvisorySlowCaseMs { get; set; } = 5_000;
    public double SlowClassWallSharePercent { get; set; } = 35.0;
    public int MaxSlowAdvisoryItems { get; set; } = 5;
    public bool SuppressDebugBuildHint { get; set; }
}
