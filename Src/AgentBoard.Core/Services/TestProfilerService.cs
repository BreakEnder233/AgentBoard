using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

public sealed class TestRunProfileInput
{
    public required string RunId { get; init; }
    public required long TaskId { get; init; }
    public required string VerifyPreset { get; init; }
    public bool IsFullSuiteRun { get; init; }
    public bool ExcludedFromBaseline { get; init; }
    public required long TotalWallDurationMs { get; init; }
    public required int DefaultAllocatedCores { get; init; }
    public required IReadOnlyList<TestRunStepResult> Steps { get; init; }
    public IReadOnlyList<StepLabelRule>? StepLabelRules { get; init; }
    public TestProfilingConfig? ProfilingConfig { get; init; }
    public IReadOnlyList<TestDiagnosticItem>? InitialDiagnostics { get; init; }
}

/// <summary>
/// 托管测试性能画像与瓶颈雷达服务：统计 Suite/用例耗时、有效并行度、慢测排行、
/// 回归监控与并发不稳定用例，并自动生成可操作诊断建议。
/// </summary>
public sealed class TestProfilerService
{
    private const int MAX_SUITE_SAMPLES_PER_KEY = 20;
    private const int MAX_RECENT_PROFILES = 40;
    private const int MAX_IN_MEMORY_PASSED_CASES = 50_000;

    private readonly ITestQueueStateRepository? _stateRepository;
    private readonly Lock _syncRoot = new();
    private readonly Dictionary<string, List<PersistedTestUnitDurationSample>> _suiteHistory = new(StringComparer.OrdinalIgnoreCase);
    private readonly List<TestRunProfileSummary> _recentProfiles = [];
    private readonly Dictionary<string, TestRunProfileSummary> _profilesByRunId = new(StringComparer.OrdinalIgnoreCase);
    private readonly Dictionary<string, TestFlakyRecord> _flakyByCaseKey = new(StringComparer.OrdinalIgnoreCase);
    private readonly Dictionary<string, int> _recentlyPassedCounts = new(StringComparer.OrdinalIgnoreCase);

    public TestProfilerService(ITestQueueStateRepository? stateRepository = null)
    {
        _stateRepository = stateRepository;
        LoadInitialState();
    }

    public static string BuildFlakyCaseKey(string? suiteKey, string? caseName)
    {
        string suite = string.IsNullOrWhiteSpace(suiteKey) ? "default" : suiteKey.Trim();
        string name = string.IsNullOrWhiteSpace(caseName) ? string.Empty : caseName.Trim();
        return $"{suite}::{name}";
    }

    /// <summary>
    /// 只读采样当前已知的历史双态波动（Flaky）用例键快照（<c>SuiteKey::CaseName</c>）。
    /// 必须在调用 <see cref="RecordRunResults"/> 之前采样，且仅纳入同时满足
    /// <c>FlakyTransitions &gt;= 1 &amp;&amp; FailCount &gt;= 1 &amp;&amp; PassCount &gt;= 1</c> 的历史记录，
    /// 杜绝“一直绿、本轮首败”被当场计入 Flaky 而误判重试。
    /// </summary>
    public IReadOnlySet<string> GetKnownFlakySnapshotBeforeRecord()
    {
        lock (_syncRoot)
        {
            HashSet<string> snapshot = new(StringComparer.OrdinalIgnoreCase);
            foreach (TestFlakyRecord record in _flakyByCaseKey.Values)
            {
                if (record.FlakyTransitions >= 1 &&
                    record.FailCount >= 1 &&
                    record.PassCount >= 1 &&
                    !string.IsNullOrWhiteSpace(record.CaseKey))
                {
                    snapshot.Add(record.CaseKey);
                }
            }

            return snapshot;
        }
    }

    public IReadOnlyDictionary<string, long> GetHistoricalSuiteMedians()
    {
        lock (_syncRoot)
        {
            Dictionary<string, long> medians = new(StringComparer.OrdinalIgnoreCase);
            foreach (var (suiteKey, samples) in _suiteHistory)
            {
                if (samples.Count == 0)
                {
                    continue;
                }

                long[] durations = samples.Select(s => s.TotalDurationMs).OrderBy(v => v).ToArray();
                int mid = durations.Length / 2;
                medians[suiteKey] = durations.Length % 2 == 1
                    ? durations[mid]
                    : (durations[mid - 1] + durations[mid]) / 2;
            }

            return medians;
        }
    }

    public long? GetFullSuiteBaselineCases(int window = 5)
    {
        int cap = Math.Clamp(window, 1, MAX_RECENT_PROFILES);
        lock (_syncRoot)
        {
            List<int> counts = _recentProfiles
                .Where(p => !p.ExcludedFromBaseline &&
                            p.TotalCases >= 20 &&
                            (p.IsFullSuiteRun || string.Equals(p.VerifyPreset, "full", StringComparison.OrdinalIgnoreCase)))
                .OrderByDescending(p => p.RecordedAtUtc)
                .Take(cap)
                .Select(p => p.TotalCases)
                .OrderBy(c => c)
                .ToList();
            if (counts.Count == 0)
            {
                return null;
            }

            int mid = counts.Count / 2;
            return counts.Count % 2 == 1
                ? counts[mid]
                : (counts[mid - 1] + counts[mid]) / 2L;
        }
    }

    public TestRunProfileSummary? GetRunProfile(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return null;
        }

        lock (_syncRoot)
        {
            if (_profilesByRunId.TryGetValue(runId.Trim(), out TestRunProfileSummary? cached))
            {
                return cached;
            }
        }

        return _stateRepository?.LoadTestRunProfile(runId.Trim());
    }

    public TestRunProfileSummary RecordRunResults(TestRunProfileInput input)
    {
        ArgumentNullException.ThrowIfNull(input);

        DateTimeOffset now = DateTimeOffset.UtcNow;
        TestProfilingConfig cfg = input.ProfilingConfig ?? new TestProfilingConfig();
        long wallMs = input.TotalWallDurationMs > 0
            ? input.TotalWallDurationMs
            : Math.Max(0, input.Steps.Sum(s => Math.Max(0, s.DurationMs)));

        List<ParsedTestCaseResult> allCases = [];
        List<StepProfileSummary> stepProfiles = new(input.Steps.Count);
        long cumulativeCaseMs = 0;
        int maxStepAllocatedCores = 0;

        foreach (TestRunStepResult step in input.Steps)
        {
            IReadOnlyList<ParsedTestCaseResult> stepCases = step.CollectedReport?.Cases ?? [];
            if (stepCases.Count > 0)
            {
                allCases.AddRange(stepCases);
            }

            long stepCaseMs = stepCases.Sum(c => Math.Max(0, c.DurationMs));
            cumulativeCaseMs += stepCaseMs;
            int stepCores = step.AllocatedCores > 0
                ? step.AllocatedCores
                : (input.DefaultAllocatedCores > 0 ? input.DefaultAllocatedCores : 1);
            maxStepAllocatedCores = Math.Max(maxStepAllocatedCores, stepCores);

            long stepWallMs = Math.Max(1, step.DurationMs);
            double effPar = stepCaseMs > 0 ? Math.Round((double)stepCaseMs / stepWallMs, 2) : 0;
            double effRatio = stepCores > 0 ? Math.Round(effPar / stepCores, 3) : 0;
            bool isSerialBottleneck = stepCaseMs > 0
                && step.DurationMs >= 15_000
                && stepCores >= 4
                && effPar < stepCores * cfg.LowParallelismEfficiencyRatio
                && effPar < 2.5;

            stepProfiles.Add(new StepProfileSummary
            {
                StepCommand = step.Command,
                ShortLabel = TestStepLabelHelper.BuildShortLabel(step.Command, input.StepLabelRules),
                WallDurationMs = step.DurationMs,
                CumulativeCaseDurationMs = stepCaseMs,
                AllocatedCores = stepCores,
                EffectiveParallelism = effPar,
                ParallelismEfficiencyRatio = effRatio,
                TotalCases = stepCases.Count,
                FailedCases = stepCases.Count(c => string.Equals(c.Outcome, "Failed", StringComparison.Ordinal)),
                IsSerialBottleneck = isSerialBottleneck
            });
        }

        int totalAllocatedCores = Math.Max(
            input.DefaultAllocatedCores > 0 ? input.DefaultAllocatedCores : 1,
            maxStepAllocatedCores);
        double runEffPar = wallMs > 0 && cumulativeCaseMs > 0 ? Math.Round((double)cumulativeCaseMs / wallMs, 2) : 0;
        double runEffRatio = totalAllocatedCores > 0 ? Math.Round(runEffPar / totalAllocatedCores, 3) : 0;

        int passedCases = allCases.Count(c => string.Equals(c.Outcome, "Passed", StringComparison.Ordinal));
        int failedCases = allCases.Count(c => string.Equals(c.Outcome, "Failed", StringComparison.Ordinal));
        int skippedCases = allCases.Count(c => string.Equals(c.Outcome, "Skipped", StringComparison.Ordinal));

        List<PersistedTestUnitDurationSample> newSuiteSamples = [];
        List<SlowTestUnitSummary> topSlowSuites = [];
        List<SlowTestCaseSummary> topSlowCases = [];
        List<DurationRegressionItem> regressions = [];
        List<TestFlakyRecord> updatedFlakyRecords = [];
        List<string> hitFlakyCases = [];

        lock (_syncRoot)
        {
            Dictionary<string, long> priorMedians = ComputeSuiteMediansUnderLock();

            // 1. 按 Suite 聚合用例耗时，先做基线回归比对，再写入新样本。
            foreach (IGrouping<string, ParsedTestCaseResult> grp in allCases.GroupBy(c => c.SuiteKey, StringComparer.OrdinalIgnoreCase))
            {
                long totalSuiteMs = grp.Sum(c => Math.Max(0, c.DurationMs));
                long maxCaseMs = grp.Max(c => Math.Max(0, c.DurationMs));
                int grpPassed = grp.Count(c => string.Equals(c.Outcome, "Passed", StringComparison.Ordinal));
                int grpFailed = grp.Count(c => string.Equals(c.Outcome, "Failed", StringComparison.Ordinal));
                int count = grp.Count();

                PersistedTestUnitDurationSample sample = new()
                {
                    SuiteKey = grp.Key,
                    CaseCount = count,
                    TotalDurationMs = totalSuiteMs,
                    MaxCaseDurationMs = maxCaseMs,
                    FailedCount = grpFailed,
                    PassedCount = grpPassed,
                    RunId = input.RunId,
                    RecordedAtUtc = now
                };
                if (!input.ExcludedFromBaseline)
                {
                    newSuiteSamples.Add(sample);
                }

                long? baselineMs = priorMedians.TryGetValue(grp.Key, out long prior) ? prior : null;
                int existingSamples = _suiteHistory.TryGetValue(grp.Key, out var hList) ? hList.Count : 0;
                long? deltaMs = baselineMs.HasValue ? totalSuiteMs - baselineMs.Value : null;
                double sharePct = cumulativeCaseMs > 0
                    ? Math.Round(totalSuiteMs * 100.0 / cumulativeCaseMs, 1)
                    : 0;

                topSlowSuites.Add(new SlowTestUnitSummary
                {
                    SuiteKey = grp.Key,
                    MedianDurationMs = baselineMs ?? totalSuiteMs,
                    LatestDurationMs = totalSuiteMs,
                    CaseCount = count,
                    SharePercent = sharePct,
                    DeltaVsBaselineMs = deltaMs,
                    SampleCount = existingSamples + 1
                });

                if (existingSamples >= 2 &&
                    baselineMs.HasValue &&
                    baselineMs.Value > 0 &&
                    deltaMs.HasValue &&
                    deltaMs.Value >= 2_000)
                {
                    double deltaPct = deltaMs.Value * 100.0 / baselineMs.Value;
                    if (deltaPct >= cfg.RegressionThresholdPercent)
                    {
                        regressions.Add(new DurationRegressionItem
                        {
                            Scope = "Suite",
                            TargetKey = grp.Key,
                            BaselineMs = baselineMs.Value,
                            CurrentMs = totalSuiteMs,
                            DeltaMs = deltaMs.Value,
                            DeltaPercent = Math.Round(deltaPct, 1)
                        });
                    }
                }
            }

            // 2. 对比整轮总耗时回归（仅对比相同 VerifyPreset 且已有至少 2 次样本）。
            long? presetBaselineWallMs = ComputePresetWallBaselineUnderLock(input.VerifyPreset);
            if (presetBaselineWallMs.HasValue && presetBaselineWallMs.Value > 0 && wallMs > 0)
            {
                long runDeltaMs = wallMs - presetBaselineWallMs.Value;
                double runDeltaPct = runDeltaMs * 100.0 / presetBaselineWallMs.Value;
                if (runDeltaMs >= cfg.RegressionMinDeltaMs && runDeltaPct >= cfg.RegressionThresholdPercent)
                {
                    regressions.Insert(0, new DurationRegressionItem
                    {
                        Scope = "Run",
                        TargetKey = input.VerifyPreset,
                        BaselineMs = presetBaselineWallMs.Value,
                        CurrentMs = wallMs,
                        DeltaMs = runDeltaMs,
                        DeltaPercent = Math.Round(runDeltaPct, 1)
                    });
                }
            }

            // 3. 更新不稳定（Flaky）用例翻转追踪（仅将发生过失败的用例持久化至 SQLite，避免纯绿用例撑爆数据库）。
            foreach (ParsedTestCaseResult c in allCases)
            {
                if (!string.Equals(c.Outcome, "Passed", StringComparison.Ordinal) &&
                    !string.Equals(c.Outcome, "Failed", StringComparison.Ordinal))
                {
                    continue;
                }

                string caseKey = BuildFlakyCaseKey(c.SuiteKey, c.CaseName);
                bool isFail = string.Equals(c.Outcome, "Failed", StringComparison.Ordinal);
                if (!_flakyByCaseKey.TryGetValue(caseKey, out TestFlakyRecord? flaky))
                {
                    if (!isFail)
                    {
                        if (_recentlyPassedCounts.Count >= MAX_IN_MEMORY_PASSED_CASES && !_recentlyPassedCounts.ContainsKey(caseKey))
                        {
                            _recentlyPassedCounts.Clear();
                        }
                        _recentlyPassedCounts[caseKey] = _recentlyPassedCounts.GetValueOrDefault(caseKey) + 1;
                        continue;
                    }

                    _recentlyPassedCounts.Remove(caseKey, out int priorPassCount);
                    flaky = new TestFlakyRecord
                    {
                        CaseKey = caseKey,
                        SuiteKey = c.SuiteKey,
                        CaseName = c.CaseName,
                        PassCount = priorPassCount,
                        FailCount = 1,
                        FlakyTransitions = priorPassCount > 0 ? 1 : 0,
                        LastOutcome = "Failed",
                        LastErrorSummary = string.IsNullOrWhiteSpace(c.ErrorSummary) ? null : c.ErrorSummary,
                        LastSeenAtUtc = now
                    };
                    _flakyByCaseKey[caseKey] = flaky;
                    if (flaky.FlakyTransitions > 0)
                    {
                        hitFlakyCases.Add($"{c.SuiteKey}.{c.CaseName}");
                    }
                    updatedFlakyRecords.Add(flaky);
                    continue;
                }

                bool flippedNow = !string.IsNullOrEmpty(flaky.LastOutcome) &&
                                  !string.Equals(flaky.LastOutcome, c.Outcome, StringComparison.Ordinal);
                if (flippedNow)
                {
                    flaky.FlakyTransitions++;
                }

                if (isFail)
                {
                    flaky.FailCount++;
                    if (!string.IsNullOrWhiteSpace(c.ErrorSummary))
                    {
                        flaky.LastErrorSummary = c.ErrorSummary;
                    }
                }
                else
                {
                    flaky.PassCount++;
                }

                flaky.LastOutcome = c.Outcome;
                flaky.LastSeenAtUtc = now;

                if (flippedNow || (isFail && flaky.FlakyTransitions > 0))
                {
                    hitFlakyCases.Add($"{c.SuiteKey}.{c.CaseName}");
                }

                updatedFlakyRecords.Add(flaky);
            }

            // 4. 写入内存历史缓存。
            foreach (PersistedTestUnitDurationSample sample in newSuiteSamples)
            {
                AppendSuiteSampleUnderLock(sample);
            }
        }

        List<SlowTestUnitSummary> orderedSlowSuites = topSlowSuites
            .OrderByDescending(s => s.LatestDurationMs)
            .ToList();

        topSlowSuites = orderedSlowSuites
            .Take(15)
            .ToList();

        List<ParsedTestCaseResult> orderedAllCases = allCases
            .OrderByDescending(c => c.DurationMs)
            .ToList();

        topSlowCases = orderedAllCases
            .Take(15)
            .Select(c => new SlowTestCaseSummary
            {
                SuiteKey = c.SuiteKey,
                CaseName = c.CaseName,
                DurationMs = c.DurationMs,
                Outcome = c.Outcome
            })
            .ToList();

        regressions = regressions
            .OrderByDescending(r => r.Scope == "Run" ? 1 : 0)
            .ThenByDescending(r => r.DeltaMs)
            .Take(10)
            .ToList();

        List<TestDiagnosticItem> diagnostics = BuildDiagnostics(
            input,
            wallMs,
            stepProfiles,
            orderedSlowSuites,
            orderedAllCases,
            regressions,
            hitFlakyCases,
            cfg);

        TestRunProfileSummary profile = new()
        {
            RunId = input.RunId,
            TaskId = input.TaskId,
            VerifyPreset = input.VerifyPreset,
            IsFullSuiteRun = input.IsFullSuiteRun,
            ExcludedFromBaseline = input.ExcludedFromBaseline,
            RecordedAtUtc = now,
            TotalCases = allCases.Count,
            PassedCases = passedCases,
            FailedCases = failedCases,
            SkippedCases = skippedCases,
            WallDurationMs = wallMs,
            CumulativeCaseDurationMs = cumulativeCaseMs,
            AllocatedCores = totalAllocatedCores,
            EffectiveParallelism = runEffPar,
            ParallelismEfficiencyRatio = runEffRatio,
            StepProfiles = stepProfiles,
            TopSlowSuites = topSlowSuites,
            TopSlowCases = topSlowCases,
            Regressions = regressions,
            Diagnostics = diagnostics
        };

        lock (_syncRoot)
        {
            _profilesByRunId[profile.RunId] = profile;
            _recentProfiles.Insert(0, profile);
            while (_recentProfiles.Count > MAX_RECENT_PROFILES)
            {
                TestRunProfileSummary removed = _recentProfiles[^1];
                _recentProfiles.RemoveAt(_recentProfiles.Count - 1);
                _profilesByRunId.Remove(removed.RunId);
            }
        }

        PersistProfileArtifacts(newSuiteSamples, profile, updatedFlakyRecords);
        return profile;
    }

    public TestProfilerRadarReport GetRepositoryRadar(
        int topCount,
        int recentRunsLimit,
        SmartTestConfigHealthSnapshot? configHealth = null,
        IReadOnlyList<TestDiagnosticItem>? extraDiagnostics = null)
    {
        int clampedTop = Math.Clamp(topCount, 1, 50);
        int clampedRecent = Math.Clamp(recentRunsLimit, 1, 40);

        lock (_syncRoot)
        {
            List<TestRunProfileSummary> recentProfiles = _recentProfiles.Take(clampedRecent).ToList();
            TestRunProfileSummary? latest = recentProfiles.FirstOrDefault();

            List<TestRunTrendPoint> trends = recentProfiles
                .OrderBy(p => p.RecordedAtUtc)
                .Select(p => new TestRunTrendPoint
                {
                    RunId = p.RunId,
                    TaskId = p.TaskId,
                    VerifyPreset = p.VerifyPreset,
                    WallDurationMs = p.WallDurationMs,
                    CumulativeCaseDurationMs = p.CumulativeCaseDurationMs,
                    EffectiveParallelism = p.EffectiveParallelism,
                    TotalCases = p.TotalCases,
                    FailedCases = p.FailedCases,
                    RecordedAtUtc = p.RecordedAtUtc
                })
                .ToList();

            Dictionary<string, long> medians = ComputeSuiteMediansUnderLock();
            List<SlowTestUnitSummary> slowestSuites = _suiteHistory
                .Where(kvp => kvp.Value.Count > 0)
                .Select(kvp =>
                {
                    PersistedTestUnitDurationSample latestSample = kvp.Value[^1];
                    long median = medians.GetValueOrDefault(kvp.Key, latestSample.TotalDurationMs);
                    return new SlowTestUnitSummary
                    {
                        SuiteKey = kvp.Key,
                        MedianDurationMs = median,
                        LatestDurationMs = latestSample.TotalDurationMs,
                        CaseCount = latestSample.CaseCount,
                        SharePercent = 0,
                        DeltaVsBaselineMs = kvp.Value.Count >= 2 ? latestSample.TotalDurationMs - median : null,
                        SampleCount = kvp.Value.Count
                    };
                })
                .OrderByDescending(s => s.MedianDurationMs)
                .ThenByDescending(s => s.LatestDurationMs)
                .Take(clampedTop)
                .ToList();

            long sumTopMs = Math.Max(1, slowestSuites.Sum(s => s.MedianDurationMs));
            slowestSuites = slowestSuites
                .Select(s => new SlowTestUnitSummary
                {
                    SuiteKey = s.SuiteKey,
                    MedianDurationMs = s.MedianDurationMs,
                    LatestDurationMs = s.LatestDurationMs,
                    CaseCount = s.CaseCount,
                    SharePercent = Math.Round(s.MedianDurationMs * 100.0 / sumTopMs, 1),
                    DeltaVsBaselineMs = s.DeltaVsBaselineMs,
                    SampleCount = s.SampleCount
                })
                .ToList();

            List<TestFlakyRecord> flakyTests = _flakyByCaseKey.Values
                .Where(f => f.FlakyTransitions > 0 || f.FailCount > 0)
                .OrderByDescending(f => f.FlakyTransitions)
                .ThenByDescending(f => f.FailCount)
                .ThenByDescending(f => f.LastSeenAtUtc)
                .Take(clampedTop)
                .ToList();

            List<TestDiagnosticItem> activeDiagnostics = [];
            if (extraDiagnostics is { Count: > 0 })
            {
                activeDiagnostics.AddRange(extraDiagnostics);
            }
            if (latest?.Diagnostics is { Count: > 0 })
            {
                foreach (TestDiagnosticItem diag in latest.Diagnostics)
                {
                    if (!activeDiagnostics.Any(existing =>
                        string.Equals(existing.Code, diag.Code, StringComparison.OrdinalIgnoreCase) &&
                        string.Equals(existing.StepCommand, diag.StepCommand, StringComparison.OrdinalIgnoreCase)))
                    {
                        activeDiagnostics.Add(diag);
                    }
                }
            }

            return new TestProfilerRadarReport
            {
                GeneratedAtUtc = DateTimeOffset.UtcNow,
                LatestProfile = latest,
                RecentRuns = trends,
                SlowestSuites = slowestSuites,
                FlakyTests = flakyTests,
                ActiveDiagnostics = activeDiagnostics,
                ConfigHealth = configHealth
            };
        }
    }

    private static List<TestDiagnosticItem> BuildDiagnostics(
        TestRunProfileInput input,
        long wallMs,
        List<StepProfileSummary> stepProfiles,
        List<SlowTestUnitSummary> orderedSlowSuites,
        List<ParsedTestCaseResult> orderedAllCases,
        List<DurationRegressionItem> regressions,
        List<string> hitFlakyCases,
        TestProfilingConfig cfg)
    {
        List<TestDiagnosticItem> diagnostics = [];
        if (input.InitialDiagnostics is { Count: > 0 })
        {
            diagnostics.AddRange(input.InitialDiagnostics);
        }

        // 1. 分片失衡检测（排除纯编译步骤，只对比实际测试步骤）。
        List<StepProfileSummary> testSteps = stepProfiles
            .Where(s => s.TotalCases > 0 || !IsLikelyPureBuildCommand(s.StepCommand))
            .ToList();
        long testStepDurationSum = testSteps.Sum(s => Math.Max(0, s.WallDurationMs));
        if (testSteps.Count >= 2 && testStepDurationSum >= 30_000)
        {
            StepProfileSummary? heaviest = testSteps.OrderByDescending(s => s.WallDurationMs).FirstOrDefault();
            if (heaviest is not null && heaviest.WallDurationMs >= 20_000)
            {
                double sharePct = heaviest.WallDurationMs * 100.0 / testStepDurationSum;
                if (sharePct >= cfg.ShardImbalanceThresholdPercent)
                {
                    diagnostics.Add(new TestDiagnosticItem
                    {
                        Code = "SHARD_IMBALANCE",
                        Severity = "Warning",
                        Title = $"分片负载严重不均（{heaviest.ShortLabel} 占 {sharePct:F0}%）",
                        Message = $"步骤 [{heaviest.ShortLabel}] 耗时 {heaviest.WallDurationMs / 1000.0:F1}s，占本轮测试步骤总耗时的 {sharePct:F1}%。",
                        Suggestion = "可启用 dynamicSharding（按历史耗时自动装箱均衡）或为同组串行分片设置 parallelGroup 并发。",
                        StepCommand = heaviest.StepCommand
                    });
                }
            }
        }

        // 2. Debug 构建长测试提示。
        bool usesDotnet = input.Steps.Any(s => s.Command.Contains("dotnet", StringComparison.OrdinalIgnoreCase));
        bool mentionsRelease = input.Steps.Any(s =>
            s.Command.Contains("-c Release", StringComparison.OrdinalIgnoreCase) ||
            s.Command.Contains("--configuration Release", StringComparison.OrdinalIgnoreCase));
        if (wallMs >= 60_000 && usesDotnet && !mentionsRelease && !cfg.SuppressDebugBuildHint)
        {
            diagnostics.Add(new TestDiagnosticItem
            {
                Code = "DEBUG_BUILD_SLOW_SUITE",
                Severity = "Warning",
                Title = "长耗时 .NET 测试套件疑似使用 Debug 构建",
                Message = $"本轮耗时 {wallMs / 1000.0:F1}s，且步骤命令未显式使用 `-c Release`。",
                Suggestion = "将验证构建与 `--no-build` 测试命令统一切换为 `-c Release` 通常可显著缩短执行时间。"
            });
        }

        // 3. 进程内串行瓶颈 / 低核利用率雷达。
        foreach (StepProfileSummary bottleneck in stepProfiles.Where(s => s.IsSerialBottleneck))
        {
            string topHint = orderedSlowSuites.Count > 0
                ? $"最慢套件：{string.Join("、", orderedSlowSuites.Take(3).Select(s => $"{s.SuiteKey}({s.LatestDurationMs / 1000.0:F1}s)"))}。"
                : string.Empty;
            diagnostics.Add(new TestDiagnosticItem
            {
                Code = "LOW_PARALLELISM_EFFICIENCY",
                Severity = "Warning",
                Title = $"步骤存在串行锁或共享集合瓶颈（有效并行度 {bottleneck.EffectiveParallelism:F2}x / 分配 {bottleneck.AllocatedCores} 核）",
                Message = $"步骤 [{bottleneck.ShortLabel}] 挂钟耗时 {bottleneck.WallDurationMs / 1000.0:F1}s，但用例累计时间仅 {bottleneck.CumulativeCaseDurationMs / 1000.0:F1}s（并行效率 {bottleneck.ParallelismEfficiencyRatio * 100:F0}%）。{topHint}",
                Suggestion = "检查最慢测试类是否共享独占 [Collection] / 全局静态状态，或拆分到多进程分片中并行执行。",
                StepCommand = bottleneck.StepCommand
            });
        }

        // 4. 耗时显著回归告警。
        if (regressions.Count > 0)
        {
            DurationRegressionItem topReg = regressions[0];
            diagnostics.Add(new TestDiagnosticItem
            {
                Code = "DURATION_REGRESSION",
                Severity = "Warning",
                Title = $"检测到测试耗时明显回归（+{topReg.DeltaPercent:F0}% / +{topReg.DeltaMs / 1000.0:F1}s）",
                Message = $"{topReg.Scope} [{topReg.TargetKey}] 从历史中位 {topReg.BaselineMs / 1000.0:F1}s 涨至 {topReg.CurrentMs / 1000.0:F1}s。",
                Suggestion = "排查本轮新增或修改的测试类，是否存在昂贵初始化未复用或循环/世界规模过大问题。"
            });
        }

        // 5. 并发不稳定用例追踪。
        if (hitFlakyCases.Count > 0)
        {
            string sampleList = string.Join("、", hitFlakyCases.Distinct(StringComparer.OrdinalIgnoreCase).Take(3));
            diagnostics.Add(new TestDiagnosticItem
            {
                Code = "FLAKY_TEST_DETECTED",
                Severity = "Warning",
                Title = $"发现 {hitFlakyCases.Distinct(StringComparer.OrdinalIgnoreCase).Count()} 个存在通败翻转的不稳定用例",
                Message = $"示例用例：{sampleList}。",
                Suggestion = "建议检查并发共享状态/端口争用/定时器竞态，或在分片隔离桶中对相关套件降低并发线程数（如 ServerSafe）。"
            });
        }

        int maxAdvisoryItems = Math.Clamp(cfg.MaxSlowAdvisoryItems, 0, 50);

        // 6. 慢测试类并行短板检测（双门槛防刷屏：同时满足绝对耗时与挂钟耗时占比）。
        if (cfg.AdvisorySlowClassMs > 0 && maxAdvisoryItems > 0 && orderedSlowSuites.Count > 0)
        {
            long safeWallMs = Math.Max(1, wallMs);
            List<(SlowTestUnitSummary Suite, double WallSharePct)> bottleneckSuites = orderedSlowSuites
                .Select(s => (Suite: s, WallSharePct: Math.Clamp(s.LatestDurationMs * 100.0 / safeWallMs, 0.0, 100.0)))
                .Where(x => x.Suite.LatestDurationMs >= cfg.AdvisorySlowClassMs &&
                            x.WallSharePct >= cfg.SlowClassWallSharePercent)
                .ToList();

            if (bottleneckSuites.Count > 0)
            {
                List<(SlowTestUnitSummary Suite, double WallSharePct)> topBottlenecks = bottleneckSuites
                    .Take(maxAdvisoryItems)
                    .ToList();
                var top1 = topBottlenecks[0];
                string itemDetails = string.Join(
                    "、",
                    topBottlenecks.Select(x =>
                        $"{x.Suite.SuiteKey}({x.Suite.LatestDurationMs / 1000.0:F1}s, 占挂钟 {x.WallSharePct:F0}%, {x.Suite.CaseCount} 用例)"));
                string overflowHint = bottleneckSuites.Count > topBottlenecks.Count
                    ? $"（仅展示前 {topBottlenecks.Count}/{bottleneckSuites.Count} 个）"
                    : string.Empty;

                diagnostics.Add(new TestDiagnosticItem
                {
                    Code = "SLOW_TEST_CLASS_BOTTLENECK",
                    Severity = "Warning",
                    Title = $"检测到 {bottleneckSuites.Count} 个慢测试类并行短板（Top1 {top1.Suite.SuiteKey} {top1.Suite.LatestDurationMs / 1000.0:F1}s / 占挂钟 {top1.WallSharePct:F0}%）",
                    Message = $"以下测试类同时超过耗时阈值 {cfg.AdvisorySlowClassMs / 1000.0:F1}s 与挂钟占比阈值 {cfg.SlowClassWallSharePercent:F0}%：{itemDetails}{overflowHint}。",
                    Suggestion = "主流测试框架默认按测试类并行、类内串行执行；建议拆分过重测试类、复用共享夹具（如 IClassFixture）或减少类内串行等待以降低尾延迟。"
                });
            }
        }

        // 7. 超慢单用例观察提示（仅观察提醒，绝不阻断测试通过）。
        if (cfg.AdvisorySlowCaseMs > 0 && maxAdvisoryItems > 0 && orderedAllCases.Count > 0)
        {
            List<ParsedTestCaseResult> slowCases = orderedAllCases
                .Where(c => c.DurationMs >= cfg.AdvisorySlowCaseMs)
                .ToList();

            if (slowCases.Count > 0)
            {
                List<ParsedTestCaseResult> topCases = slowCases
                    .Take(maxAdvisoryItems)
                    .ToList();
                ParsedTestCaseResult top1 = topCases[0];
                string caseDetails = string.Join(
                    "、",
                    topCases.Select(c => $"{c.SuiteKey}.{c.CaseName}({c.DurationMs / 1000.0:F1}s)"));
                string overflowHint = slowCases.Count > topCases.Count
                    ? $"（仅展示前 {topCases.Count}/{slowCases.Count} 个）"
                    : string.Empty;

                diagnostics.Add(new TestDiagnosticItem
                {
                    Code = "SLOW_TEST_CASE_ADVISORY",
                    Severity = "Warning",
                    Title = $"检测到 {slowCases.Count} 个超慢单用例（>= {cfg.AdvisorySlowCaseMs / 1000.0:F1}s，Top1 {top1.DurationMs / 1000.0:F1}s）",
                    Message = $"耗时最高的单用例：{caseDetails}{overflowHint}。",
                    Suggestion = "建议排查超慢单用例是否存在固定 Sleep/超时轮询、重复冷启动外部进程或过重初始化，必要时拆分为更轻量的测试。"
                });
            }
        }

        return diagnostics;
    }

    private static bool IsLikelyPureBuildCommand(string command)
    {
        return command.Contains("dotnet build", StringComparison.OrdinalIgnoreCase) &&
               !command.Contains("dotnet test", StringComparison.OrdinalIgnoreCase);
    }

    private long? ComputePresetWallBaselineUnderLock(string verifyPreset)
    {
        List<long> priorWalls = _recentProfiles
            .Where(p => !p.ExcludedFromBaseline &&
                        string.Equals(p.VerifyPreset, verifyPreset, StringComparison.OrdinalIgnoreCase) &&
                        p.WallDurationMs > 0)
            .Take(15)
            .Select(p => p.WallDurationMs)
            .OrderBy(v => v)
            .ToList();
        if (priorWalls.Count < 2)
        {
            return null;
        }

        int mid = priorWalls.Count / 2;
        return priorWalls.Count % 2 == 1
            ? priorWalls[mid]
            : (priorWalls[mid - 1] + priorWalls[mid]) / 2;
    }

    private Dictionary<string, long> ComputeSuiteMediansUnderLock()
    {
        Dictionary<string, long> medians = new(StringComparer.OrdinalIgnoreCase);
        foreach (var (suiteKey, samples) in _suiteHistory)
        {
            if (samples.Count == 0)
            {
                continue;
            }

            long[] sorted = samples.Select(s => s.TotalDurationMs).OrderBy(v => v).ToArray();
            int mid = sorted.Length / 2;
            medians[suiteKey] = sorted.Length % 2 == 1
                ? sorted[mid]
                : (sorted[mid - 1] + sorted[mid]) / 2;
        }

        return medians;
    }

    private void AppendSuiteSampleUnderLock(PersistedTestUnitDurationSample sample)
    {
        if (!_suiteHistory.TryGetValue(sample.SuiteKey, out List<PersistedTestUnitDurationSample>? list))
        {
            list = [];
            _suiteHistory[sample.SuiteKey] = list;
        }
        list.Add(sample);
        if (list.Count > MAX_SUITE_SAMPLES_PER_KEY)
        {
            list.RemoveAt(0);
        }
    }

    private void LoadInitialState()
    {
        if (_stateRepository is null)
        {
            return;
        }

        try
        {
            IReadOnlyList<PersistedTestUnitDurationSample> suiteSamples = _stateRepository.LoadRecentTestUnitDurationSamples(MAX_SUITE_SAMPLES_PER_KEY);
            IReadOnlyList<TestRunProfileSummary> profiles = _stateRepository.LoadRecentTestRunProfiles(MAX_RECENT_PROFILES);
            IReadOnlyList<TestFlakyRecord> flaky = _stateRepository.LoadFlakyRecords(0);

            lock (_syncRoot)
            {
                foreach (PersistedTestUnitDurationSample sample in suiteSamples)
                {
                    if (!string.IsNullOrWhiteSpace(sample.SuiteKey))
                    {
                        AppendSuiteSampleUnderLock(sample);
                    }
                }

                foreach (TestRunProfileSummary profile in profiles.OrderByDescending(p => p.RecordedAtUtc))
                {
                    _recentProfiles.Add(profile);
                    _profilesByRunId[profile.RunId] = profile;
                }

                foreach (TestFlakyRecord record in flaky)
                {
                    if (!string.IsNullOrWhiteSpace(record.CaseKey))
                    {
                        _flakyByCaseKey[record.CaseKey] = record;
                    }
                }
            }
        }
        catch
        {
            // 历史画像加载失败按冷启动处理，不影响主验证队列。
        }
    }

    private void PersistProfileArtifacts(
        List<PersistedTestUnitDurationSample> suiteSamples,
        TestRunProfileSummary profile,
        List<TestFlakyRecord> flakyRecords)
    {
        if (_stateRepository is null)
        {
            return;
        }

        try
        {
            if (suiteSamples.Count > 0)
            {
                _stateRepository.AppendTestUnitDurationSamples(suiteSamples);
            }
            _stateRepository.UpsertTestRunProfile(profile);
            if (flakyRecords.Count > 0)
            {
                _stateRepository.UpsertFlakyRecords(flakyRecords);
            }
        }
        catch
        {
            // 画像持久化失败不影响测试运行结论返回。
        }
    }
}
