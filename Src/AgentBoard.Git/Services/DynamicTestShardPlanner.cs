using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Services;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 历史耗时驱动的动态装箱分片规划器（LPT 最长耗时优先）：
/// 按隔离桶与机器物理核预算自动将测试单元（类或子目录套件）切分为耗时均衡的多进程并发分片，
/// 免去人工手写静态分片边界或因新增慢测导致分片失衡的烦恼。
/// </summary>
public static class DynamicTestShardPlanner
{
    private const int MAX_FILTER_EXPRESSION_LENGTH = 6000;

    public static List<ExpandedVerifyStep> BuildBalancedSteps(
        IReadOnlyList<DiscoveredTestUnit> allUnits,
        SuiteShardingConfig suiteConfig,
        DynamicShardingConfig dynamicConfig,
        IReadOnlyDictionary<string, long> historicalMediansMs,
        int budgetCores,
        HashSet<string>? restrictToSuites = null)
    {
        if (allUnits.Count == 0)
        {
            return [];
        }

        List<DiscoveredTestUnit> candidateUnits = restrictToSuites is { Count: > 0 }
            ? allUnits.Where(u => !string.IsNullOrWhiteSpace(u.SuiteName) && restrictToSuites.Contains(u.SuiteName)).ToList()
            : allUnits.ToList();

        if (candidateUnits.Count == 0)
        {
            return [];
        }

        SuiteRunnerConfig runner = suiteConfig.Runner;
        IsolationDimensionConfig? iso = suiteConfig.IsolationDimension;
        List<ParallelShardCandidate> candidates = [];
        List<string> tagFilterExclusions = [];
        string? exclusiveExclusionFilter = null;
        HashSet<DiscoveredTestUnit> claimedBySuiteBuckets = [];

        bool manualHandlesExclusive = iso is not null &&
            !string.IsNullOrWhiteSpace(iso.ExclusiveTagFilter) &&
            dynamicConfig.IsolationBuckets.Any(b =>
                string.Equals(b.MatchFilter?.Trim(), iso.ExclusiveTagFilter.Trim(), StringComparison.OrdinalIgnoreCase));
        bool manualHandlesSerial = iso is not null &&
            !string.IsNullOrWhiteSpace(iso.SerialGroupSuite) &&
            dynamicConfig.IsolationBuckets.Any(b =>
                b.MatchSuitePatterns.Any(p => p.Contains(iso.SerialGroupSuite, StringComparison.OrdinalIgnoreCase)));

        // 0. 自动继承 SuiteSharding.IsolationDimension 约束，确保物理独占标签与串行组绝不混入默认逻辑池。
        if (iso is not null && !manualHandlesExclusive && !string.IsNullOrWhiteSpace(iso.ExclusiveTagFilter))
        {
            bool shouldRunExclusive = restrictToSuites is null ||
                iso.ExclusiveBearingSuites.Count == 0 ||
                restrictToSuites.Overlaps(iso.ExclusiveBearingSuites);
            if (shouldRunExclusive)
            {
                string exclFilter = BuildScopedExclusiveFilter(iso, runner, restrictToSuites);
                ExpandedVerifyStep exclStep = CoreTestShardPlanner.CreateSuiteStep(
                    suiteConfig,
                    iso.ExclusiveLabel,
                    exclFilter,
                    Enum_TestParallelPolicy.StrictSingleThread);
                int dedicated = Math.Max(1, iso.ExclusiveDedicatedCores ?? suiteConfig.ExclusivePairDedicatedCores);
                string exclGroup = !string.IsNullOrWhiteSpace(iso.ExclusiveParallelGroup)
                    ? iso.ExclusiveParallelGroup!
                    : dynamicConfig.ParallelGroup;
                candidates.Add(new ParallelShardCandidate(
                    exclStep,
                    exclGroup,
                    CoreWeight: 1,
                    MinCores: dedicated,
                    MaxCores: dedicated,
                    MinBudgetCoresForParallel: suiteConfig.MinCoresForParallelPair));
            }

            string notExcl = !string.IsNullOrWhiteSpace(iso.NotExclusiveTagFilter)
                ? iso.NotExclusiveTagFilter.Trim()
                : NegateSimpleFilter(iso.ExclusiveTagFilter.Trim());
            if (!string.IsNullOrWhiteSpace(notExcl))
            {
                tagFilterExclusions.Add(notExcl);
                exclusiveExclusionFilter = notExcl;
            }
        }

        if (iso is not null && !manualHandlesSerial)
        {
            if (!string.IsNullOrWhiteSpace(iso.SerialGroupSuite))
            {
                string serialSuite = iso.SerialGroupSuite.Trim();
                foreach (DiscoveredTestUnit u in candidateUnits)
                {
                    if (!string.IsNullOrWhiteSpace(u.SuiteName) &&
                        string.Equals(u.SuiteName, serialSuite, StringComparison.OrdinalIgnoreCase))
                    {
                        claimedBySuiteBuckets.Add(u);
                    }
                }
            }

            if (!string.IsNullOrWhiteSpace(iso.NotSerialTagFilter))
            {
                tagFilterExclusions.Add(iso.NotSerialTagFilter.Trim());
            }
        }

        // 1. 处理配置的自定义隔离桶。
        List<BucketExecutionPlan> bucketPlans = [];
        foreach (DynamicShardBucketRule bucket in dynamicConfig.IsolationBuckets)
        {
            bool hasSuitePatterns = bucket.MatchSuitePatterns.Count > 0;
            bool hasFilter = !string.IsNullOrWhiteSpace(bucket.MatchFilter);

            if (!hasSuitePatterns && hasFilter)
            {
                // 纯标签过滤器（例如物理/渲染隔离属性）：独立成桶，同时向默认池追加否定过滤。
                string label = string.IsNullOrWhiteSpace(bucket.Label) ? "Isolated" : bucket.Label;
                ExpandedVerifyStep tagStep = CoreTestShardPlanner.CreateSuiteStep(
                    suiteConfig,
                    label,
                    bucket.MatchFilter!.Trim(),
                    bucket.ParallelPolicy);
                string notClause = NegateSimpleFilter(bucket.MatchFilter!.Trim());
                if (!string.IsNullOrWhiteSpace(notClause))
                {
                    tagFilterExclusions.Add(notClause);
                }

                int? fixedCores = bucket.DedicatedCores is > 0 ? bucket.DedicatedCores : null;
                candidates.Add(new ParallelShardCandidate(
                    tagStep,
                    string.IsNullOrWhiteSpace(bucket.ParallelGroup) ? dynamicConfig.ParallelGroup : bucket.ParallelGroup,
                    bucket.CoreWeight,
                    bucket.MinCores ?? fixedCores,
                    bucket.MaxCores ?? fixedCores));
                continue;
            }

            if (hasSuitePatterns)
            {
                ScopePathMatcher.ScopeRuleSet rules = ScopePathMatcher.Compile(bucket.MatchSuitePatterns);
                List<DiscoveredTestUnit> matched = candidateUnits
                    .Where(u => !claimedBySuiteBuckets.Contains(u) && MatchesBucket(u, rules))
                    .ToList();
                if (matched.Count == 0)
                {
                    continue;
                }

                foreach (DiscoveredTestUnit u in matched)
                {
                    claimedBySuiteBuckets.Add(u);
                }

                bucketPlans.Add(new BucketExecutionPlan(
                    Label: string.IsNullOrWhiteSpace(bucket.Label) ? "Bucket" : bucket.Label,
                    Units: matched,
                    Policy: bucket.ParallelPolicy,
                    MaxShards: Math.Max(1, bucket.MaxShards),
                    ParallelGroup: bucket.ParallelGroup,
                    DedicatedCores: bucket.DedicatedCores,
                    MinCores: bucket.MinCores,
                    MaxCores: bucket.MaxCores,
                    CoreWeight: bucket.CoreWeight,
                    ExtraAndFilter: bucket.MatchFilter));
            }
        }

        // 2. 剩余单元进入默认主池进行 LPT 均衡切分。
        List<DiscoveredTestUnit> defaultUnits = candidateUnits
            .Where(u => !claimedBySuiteBuckets.Contains(u))
            .ToList();

        if (defaultUnits.Count > 0)
        {
            int reservedCoresInGroup = 0;
            if (!string.IsNullOrWhiteSpace(dynamicConfig.ParallelGroup))
            {
                foreach (ParallelShardCandidate cand in candidates)
                {
                    if (string.Equals(cand.ParallelGroup, dynamicConfig.ParallelGroup, StringComparison.OrdinalIgnoreCase) &&
                        (!cand.MinBudgetCoresForParallel.HasValue || budgetCores >= cand.MinBudgetCoresForParallel.Value))
                    {
                        int defaultMin = cand.Step.ParallelPolicy == Enum_TestParallelPolicy.StrictSingleThread || budgetCores < 4 ? 1 : 2;
                        reservedCoresInGroup += Math.Max(0, cand.MinCores ?? defaultMin);
                    }
                }

                foreach (BucketExecutionPlan bp in bucketPlans)
                {
                    string bpGroup = string.IsNullOrWhiteSpace(bp.ParallelGroup) ? dynamicConfig.ParallelGroup : bp.ParallelGroup;
                    if (string.Equals(bpGroup, dynamicConfig.ParallelGroup, StringComparison.OrdinalIgnoreCase))
                    {
                        int defaultMin = bp.Policy == Enum_TestParallelPolicy.StrictSingleThread || budgetCores < 4 ? 1 : 2;
                        int perBinMin = bp.MinCores ?? (bp.DedicatedCores is > 0 ? bp.DedicatedCores.Value : defaultMin);
                        int estBins = bp.Units.Count < Math.Max(2, dynamicConfig.MinUnitsToShard)
                            ? 1
                            : Math.Clamp(bp.Units.Count, 1, Math.Max(1, bp.MaxShards));
                        reservedCoresInGroup += perBinMin * estBins;
                    }
                }
            }

            int logicBudgetCores = Math.Max(1, budgetCores - reservedCoresInGroup);
            int autoShardCount = dynamicConfig.TargetShardCount > 0
                ? dynamicConfig.TargetShardCount
                : (logicBudgetCores <= 1
                    ? 1
                    : Math.Clamp(
                        logicBudgetCores / Math.Max(1, dynamicConfig.MinCoresPerShard),
                        1,
                        Math.Max(1, dynamicConfig.MaxShards)));
            string extraAnd = tagFilterExclusions.Count > 0
                ? string.Join(runner.FilterAndJoiner, tagFilterExclusions.Distinct(StringComparer.Ordinal))
                : string.Empty;

            bucketPlans.Add(new BucketExecutionPlan(
                Label: "Logic",
                Units: defaultUnits,
                Policy: dynamicConfig.DefaultParallelPolicy,
                MaxShards: autoShardCount,
                ParallelGroup: dynamicConfig.ParallelGroup,
                DedicatedCores: null,
                MinCores: null,
                MaxCores: null,
                CoreWeight: 1,
                ExtraAndFilter: extraAnd));
        }

        // 3. 对每个池执行 LPT 装箱并构造并行候选步骤。
        foreach (BucketExecutionPlan plan in bucketPlans)
        {
            List<(long EstMs, string Filter)> packedBins = PackUnitsIntoBalancedBins(
                plan.Units,
                plan.MaxShards,
                dynamicConfig.MinUnitsToShard,
                runner,
                historicalMediansMs,
                Math.Max(10, dynamicConfig.DefaultUnknownUnitDurationMs));

            for (int i = 0; i < packedBins.Count; i++)
            {
                var (estMs, binFilter) = packedBins[i];
                string combinedFilter = string.IsNullOrWhiteSpace(plan.ExtraAndFilter)
                    ? binFilter
                    : $"({binFilter}){runner.FilterAndJoiner}{plan.ExtraAndFilter}";

                string shardName = packedBins.Count > 1 ? $"{plan.Label}-{i + 1}" : plan.Label;
                string labelWithEst = $"{shardName} (~{Math.Max(1, (long)Math.Round(estMs / 1000.0))}s)";
                ExpandedVerifyStep step = CoreTestShardPlanner.CreateSuiteStep(
                    suiteConfig,
                    labelWithEst,
                    combinedFilter,
                    plan.Policy);

                int? fixedCores = plan.DedicatedCores is > 0 ? plan.DedicatedCores : null;
                candidates.Add(new ParallelShardCandidate(
                    step,
                    plan.ParallelGroup,
                    plan.CoreWeight ?? 1,
                    plan.MinCores ?? fixedCores,
                    plan.MaxCores ?? fixedCores));
            }
        }

        // 4. 自动追加 SuiteSharding.SerialGroupShards（当 MaxSerialShards > 1 且存在串行组发现单元时支持按历史耗时 LPT 动态拆分）。
        if (!manualHandlesSerial)
        {
            bool shouldRunSerialGroup = restrictToSuites is null
                || (!string.IsNullOrWhiteSpace(iso?.SerialGroupSuite) && restrictToSuites.Contains(iso.SerialGroupSuite))
                || iso?.SerialBearingSuites.Any(s => restrictToSuites.Contains(s)) == true;
            if (shouldRunSerialGroup)
            {
                bool emittedDynamicSerialShards = false;
                if (dynamicConfig.MaxSerialShards > 1 &&
                    iso is not null &&
                    !string.IsNullOrWhiteSpace(iso.SerialGroupSuite))
                {
                    string serialSuite = iso.SerialGroupSuite.Trim();
                    List<DiscoveredTestUnit> serialUnits = allUnits
                        .Where(u => !string.IsNullOrWhiteSpace(u.SuiteName) &&
                                    string.Equals(u.SuiteName, serialSuite, StringComparison.OrdinalIgnoreCase))
                        .ToList();
                    if (serialUnits.Count >= Math.Max(2, dynamicConfig.MinUnitsToShard))
                    {
                        int serialMaxShards = Math.Min(dynamicConfig.MaxSerialShards, Math.Max(1, budgetCores));
                        List<(long EstMs, string Filter)> serialBins = PackUnitsIntoBalancedBins(
                            serialUnits,
                            serialMaxShards,
                            dynamicConfig.MinUnitsToShard,
                            runner,
                            historicalMediansMs,
                            Math.Max(10, dynamicConfig.DefaultUnknownUnitDurationMs));
                        string? parallelGroup = suiteConfig.AutoParallelizeSerialGroupShards ? "serial-group-parallel" : null;
                        int? minBudget = parallelGroup is not null ? suiteConfig.MinCoresForParallelPair : null;
                        for (int idx = 0; idx < serialBins.Count; idx++)
                        {
                            var (estMs, binFilter) = serialBins[idx];
                            string effectiveFilter = string.IsNullOrWhiteSpace(exclusiveExclusionFilter)
                                ? binFilter
                                : $"({binFilter}){runner.FilterAndJoiner}{exclusiveExclusionFilter}";
                            string shardLabel = serialBins.Count > 1
                                ? $"{serialSuite}#{idx + 1} (~{Math.Max(1, (long)Math.Round(estMs / 1000.0))}s)"
                                : $"{serialSuite} (~{Math.Max(1, (long)Math.Round(estMs / 1000.0))}s)";
                            ExpandedVerifyStep serialStep = CoreTestShardPlanner.CreateSuiteStep(
                                suiteConfig,
                                shardLabel,
                                effectiveFilter,
                                Enum_TestParallelPolicy.StrictSingleThread);
                            candidates.Add(new ParallelShardCandidate(
                                serialStep,
                                parallelGroup,
                                CoreWeight: 1,
                                MinCores: 1,
                                MaxCores: 1,
                                minBudget));
                        }
                        emittedDynamicSerialShards = true;

                        bool shouldIncludeTagIso = !string.IsNullOrWhiteSpace(iso.SerialTagFilter) &&
                            (restrictToSuites is null ||
                             restrictToSuites.Any(s => !string.Equals(s, serialSuite, StringComparison.OrdinalIgnoreCase)));
                        if (shouldIncludeTagIso)
                        {
                            string excludeSerialSuite = runner.SuiteExcludeTemplate
                                .Replace("{suite}", serialSuite, StringComparison.OrdinalIgnoreCase)
                                .Trim();
                            List<string> tagClauses = [];
                            if (!string.IsNullOrWhiteSpace(excludeSerialSuite))
                            {
                                tagClauses.Add(excludeSerialSuite);
                            }
                            tagClauses.Add(iso.SerialTagFilter!.Trim());
                            if (!string.IsNullOrWhiteSpace(exclusiveExclusionFilter))
                            {
                                tagClauses.Add(exclusiveExclusionFilter);
                            }
                            string tagIsoFilter = string.Join(runner.FilterAndJoiner, tagClauses);
                            ExpandedVerifyStep tagIsoStep = CoreTestShardPlanner.CreateSuiteStep(
                                suiteConfig,
                                $"{serialSuite}-TagIso",
                                tagIsoFilter,
                                Enum_TestParallelPolicy.StrictSingleThread);
                            candidates.Add(new ParallelShardCandidate(
                                tagIsoStep,
                                parallelGroup,
                                CoreWeight: 1,
                                MinCores: 1,
                                MaxCores: 1,
                                minBudget));
                        }
                    }
                }

                if (!emittedDynamicSerialShards && suiteConfig.SerialGroupShards.Count > 0)
                {
                    foreach (SerialShardConfig serialCfg in suiteConfig.SerialGroupShards)
                    {
                        ExpandedVerifyStep serialStep = CoreTestShardPlanner.CreateSuiteStep(
                            suiteConfig,
                            serialCfg.Label,
                            serialCfg.Filter,
                            serialCfg.ParallelPolicy);
                        string? group = !string.IsNullOrWhiteSpace(serialCfg.ParallelGroup)
                            ? serialCfg.ParallelGroup
                            : (suiteConfig.AutoParallelizeSerialGroupShards ? "serial-group-parallel" : null);
                        int? minBudget = serialCfg.MinBudgetCoresForParallel ?? (group is not null ? suiteConfig.MinCoresForParallelPair : null);
                        candidates.Add(new ParallelShardCandidate(
                            serialStep,
                            group,
                            serialCfg.CoreWeight,
                            serialCfg.MinCores,
                            serialCfg.MaxCores,
                            minBudget));
                    }
                }
            }
        }

        return ParallelCoreBudgetAllocator.Allocate(
            candidates,
            budgetCores,
            suiteConfig.MaxParallelProcessesPerGroup);
    }

    private static string BuildScopedExclusiveFilter(
        IsolationDimensionConfig iso,
        SuiteRunnerConfig runner,
        HashSet<string>? restrictToSuites)
    {
        if (restrictToSuites is null ||
            restrictToSuites.Count == 0 ||
            (iso.FullExclusiveTriggerSuites.Count > 0 &&
             restrictToSuites.Any(s => iso.FullExclusiveTriggerSuites.Contains(s, StringComparer.OrdinalIgnoreCase))))
        {
            return iso.ExclusiveTagFilter;
        }

        List<string> matchedBearing = restrictToSuites
            .Where(s => iso.ExclusiveBearingSuites.Contains(s, StringComparer.OrdinalIgnoreCase))
            .OrderBy(s => s, StringComparer.OrdinalIgnoreCase)
            .ToList();
        if (matchedBearing.Count == 0)
        {
            return iso.ExclusiveTagFilter;
        }

        string suiteOr = string.Join(
            runner.FilterJoiner,
            matchedBearing.Select(s => runner.SuiteFilterTemplate.Replace("{suite}", s, StringComparison.OrdinalIgnoreCase)));
        return matchedBearing.Count > 1
            ? $"({suiteOr}){runner.FilterAndJoiner}{iso.ExclusiveTagFilter}"
            : $"{suiteOr}{runner.FilterAndJoiner}{iso.ExclusiveTagFilter}";
    }

    internal static List<(long EstMs, string Filter)> PackUnitsIntoBalancedBins(
        List<DiscoveredTestUnit> units,
        int maxShards,
        int minUnitsToShard,
        SuiteRunnerConfig runner,
        IReadOnlyDictionary<string, long> historicalMediansMs,
        long defaultUnknownMs)
    {
        int targetCount = units.Count < Math.Max(2, minUnitsToShard)
            ? 1
            : Math.Clamp(maxShards, 1, units.Count);

        List<(DiscoveredTestUnit Unit, long WeightMs)> weighted = units
            .Select(u => (u, EstimateUnitDurationMs(u, historicalMediansMs, defaultUnknownMs)))
            .OrderByDescending(x => x.Item2)
            .ThenBy(x => x.u.Key, StringComparer.OrdinalIgnoreCase)
            .ToList();

        List<(long TotalMs, List<DiscoveredTestUnit> Units)> bins = Enumerable.Range(0, targetCount)
            .Select(_ => (0L, new List<DiscoveredTestUnit>()))
            .ToList();

        foreach (var (unit, weightMs) in weighted)
        {
            int bestIdx = 0;
            for (int i = 1; i < bins.Count; i++)
            {
                if (bins[i].TotalMs < bins[bestIdx].TotalMs)
                {
                    bestIdx = i;
                }
            }

            bins[bestIdx] = (bins[bestIdx].TotalMs + weightMs, bins[bestIdx].Units);
            bins[bestIdx].Units.Add(unit);
        }

        // 若某些分片的类级过滤器过长（>6000字符），将仅落入单个分片的 Suite 折叠为 Suite 级过滤表达式。
        Dictionary<string, int> suiteBinCounts = new(StringComparer.OrdinalIgnoreCase);
        foreach (var bin in bins)
        {
            foreach (string s in bin.Units.Where(u => !string.IsNullOrWhiteSpace(u.SuiteName)).Select(u => u.SuiteName!).Distinct(StringComparer.OrdinalIgnoreCase))
            {
                suiteBinCounts[s] = suiteBinCounts.GetValueOrDefault(s) + 1;
            }
        }

        List<(long EstMs, string Filter)> result = [];
        foreach (var (totalMs, binUnits) in bins)
        {
            if (binUnits.Count == 0)
            {
                continue;
            }

            string filter = BuildFilterForBin(binUnits, runner, suiteBinCounts);
            if (!string.IsNullOrWhiteSpace(filter))
            {
                result.Add((totalMs, filter));
            }
        }

        return result;
    }

    private static string BuildFilterForBin(
        List<DiscoveredTestUnit> binUnits,
        SuiteRunnerConfig runner,
        Dictionary<string, int> suiteBinCounts)
    {
        List<string> clauses = binUnits
            .Select(u => RenderUnitClause(u, runner))
            .Distinct(StringComparer.Ordinal)
            .ToList();
        string joined = string.Join(runner.FilterJoiner, clauses);
        if (joined.Length <= MAX_FILTER_EXPRESSION_LENGTH)
        {
            return joined;
        }

        // 超出命令行安全长度阈值时，把独占某个 Suite 的类列表折叠为 Suite 过滤表达式。
        List<string> compacted = [];
        HashSet<string> collapsedSuites = new(StringComparer.OrdinalIgnoreCase);
        foreach (DiscoveredTestUnit unit in binUnits)
        {
            if (!unit.IsSuiteUnit &&
                !string.IsNullOrWhiteSpace(unit.SuiteName) &&
                suiteBinCounts.GetValueOrDefault(unit.SuiteName) == 1)
            {
                if (collapsedSuites.Add(unit.SuiteName))
                {
                    compacted.Add(runner.SuiteFilterTemplate.Replace("{suite}", unit.SuiteName, StringComparison.OrdinalIgnoreCase));
                }
            }
            else
            {
                compacted.Add(RenderUnitClause(unit, runner));
            }
        }

        return string.Join(runner.FilterJoiner, compacted.Distinct(StringComparer.Ordinal));
    }

    private static string RenderUnitClause(DiscoveredTestUnit unit, SuiteRunnerConfig runner)
    {
        return unit.IsSuiteUnit
            ? runner.SuiteFilterTemplate.Replace("{suite}", unit.FilterValue, StringComparison.OrdinalIgnoreCase)
            : runner.ClassFilterTemplate.Replace("{className}", unit.FilterValue, StringComparison.OrdinalIgnoreCase);
    }

    private static long EstimateUnitDurationMs(
        DiscoveredTestUnit unit,
        IReadOnlyDictionary<string, long> historicalMediansMs,
        long defaultUnknownMs)
    {
        if (historicalMediansMs.TryGetValue(unit.Key, out long exact))
        {
            return Math.Max(1, exact);
        }

        if (unit.IsSuiteUnit)
        {
            string prefix = unit.FilterValue.TrimEnd('.') + ".";
            long prefixSum = 0;
            bool anyPrefix = false;
            foreach (var (key, val) in historicalMediansMs)
            {
                if (key.StartsWith(prefix, StringComparison.OrdinalIgnoreCase) ||
                    (!string.IsNullOrWhiteSpace(unit.SuiteName) &&
                     key.Contains($".{unit.SuiteName}.", StringComparison.OrdinalIgnoreCase)))
                {
                    prefixSum += Math.Max(1, val);
                    anyPrefix = true;
                }
            }

            if (anyPrefix)
            {
                return prefixSum;
            }
        }

        return defaultUnknownMs;
    }

    private static bool MatchesBucket(DiscoveredTestUnit unit, ScopePathMatcher.ScopeRuleSet rules)
    {
        return rules.IsMatch(unit.Key)
            || (!string.IsNullOrWhiteSpace(unit.SuiteName) && rules.IsMatch(unit.SuiteName))
            || rules.IsMatch(unit.FilterValue);
    }

    private static string NegateSimpleFilter(string expr)
    {
        if (expr.Contains('=') && !expr.Contains("!=") && !expr.Contains('|') && !expr.Contains('&'))
        {
            return expr.Replace("=", "!=", StringComparison.Ordinal);
        }
        if (expr.Contains('~') && !expr.Contains("!~") && !expr.Contains('|') && !expr.Contains('&'))
        {
            return expr.Replace("~", "!~", StringComparison.Ordinal);
        }
        return $"!({expr})";
    }

    private sealed record BucketExecutionPlan(
        string Label,
        List<DiscoveredTestUnit> Units,
        Enum_TestParallelPolicy Policy,
        int MaxShards,
        string? ParallelGroup,
        int? DedicatedCores,
        int? MinCores,
        int? MaxCores,
        int? CoreWeight,
        string? ExtraAndFilter);
}
