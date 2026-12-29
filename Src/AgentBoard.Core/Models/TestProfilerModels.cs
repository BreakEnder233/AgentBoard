using System.Text.Json.Serialization;

namespace AgentBoard.Core.Models;

public sealed class TestDiagnosticItem
{
    public required string Code { get; init; }
    public required string Severity { get; init; }
    public required string Title { get; init; }
    public required string Message { get; init; }
    public string? Suggestion { get; init; }
    public string? StepCommand { get; init; }
}

public sealed class ParsedTestCaseResult
{
    public required string SuiteKey { get; init; }
    public required string CaseName { get; init; }
    public required long DurationMs { get; init; }
    public required string Outcome { get; init; }
    public string? ErrorSummary { get; init; }
    public string? StackTrace { get; init; }
}

public sealed class ParsedTestReport
{
    public required string Format { get; init; }
    public IReadOnlyList<ParsedTestCaseResult> Cases { get; init; } = [];
}

public sealed class PersistedTestUnitDurationSample
{
    public required string SuiteKey { get; init; }
    public required int CaseCount { get; init; }
    public required long TotalDurationMs { get; init; }
    public required long MaxCaseDurationMs { get; init; }
    public required int FailedCount { get; init; }
    public required int PassedCount { get; init; }
    public required string RunId { get; init; }
    public required DateTimeOffset RecordedAtUtc { get; init; }
}

public sealed class TestFlakyRecord
{
    public required string CaseKey { get; init; }
    public required string SuiteKey { get; init; }
    public required string CaseName { get; init; }
    public int PassCount { get; set; }
    public int FailCount { get; set; }
    public int FlakyTransitions { get; set; }
    public string LastOutcome { get; set; } = string.Empty;
    public string? LastErrorSummary { get; set; }
    public DateTimeOffset LastSeenAtUtc { get; set; }
}

public sealed class StepProfileSummary
{
    public required string StepCommand { get; init; }
    public required string ShortLabel { get; init; }
    public required long WallDurationMs { get; init; }
    public required long CumulativeCaseDurationMs { get; init; }
    public required int AllocatedCores { get; init; }
    public required double EffectiveParallelism { get; init; }
    public required double ParallelismEfficiencyRatio { get; init; }
    public required int TotalCases { get; init; }
    public required int FailedCases { get; init; }
    public bool IsSerialBottleneck { get; init; }
}

public sealed class SlowTestUnitSummary
{
    public required string SuiteKey { get; init; }
    public required long MedianDurationMs { get; init; }
    public required long LatestDurationMs { get; init; }
    public required int CaseCount { get; init; }
    public required double SharePercent { get; init; }
    public long? DeltaVsBaselineMs { get; init; }
    public int SampleCount { get; init; }
}

public sealed class SlowTestCaseSummary
{
    public required string SuiteKey { get; init; }
    public required string CaseName { get; init; }
    public required long DurationMs { get; init; }
    public required string Outcome { get; init; }
}

public sealed class DurationRegressionItem
{
    public required string Scope { get; init; }
    public required string TargetKey { get; init; }
    public required long BaselineMs { get; init; }
    public required long CurrentMs { get; init; }
    public required long DeltaMs { get; init; }
    public required double DeltaPercent { get; init; }
}

public sealed class TestRunProfileSummary
{
    public required string RunId { get; init; }
    public required long TaskId { get; init; }
    public required string VerifyPreset { get; init; }
    public bool IsFullSuiteRun { get; init; }
    public bool ExcludedFromBaseline { get; init; }
    public required DateTimeOffset RecordedAtUtc { get; init; }
    public int TotalCases { get; init; }
    public int PassedCases { get; init; }
    public int FailedCases { get; init; }
    public int SkippedCases { get; init; }
    public long WallDurationMs { get; init; }
    public long CumulativeCaseDurationMs { get; init; }
    public int AllocatedCores { get; init; }
    public double EffectiveParallelism { get; init; }
    public double ParallelismEfficiencyRatio { get; init; }
    public IReadOnlyList<StepProfileSummary> StepProfiles { get; init; } = [];
    public IReadOnlyList<SlowTestUnitSummary> TopSlowSuites { get; init; } = [];
    public IReadOnlyList<SlowTestCaseSummary> TopSlowCases { get; init; } = [];
    public IReadOnlyList<DurationRegressionItem> Regressions { get; init; } = [];
    public IReadOnlyList<TestDiagnosticItem> Diagnostics { get; init; } = [];
}

public sealed class TestRunTrendPoint
{
    public required string RunId { get; init; }
    public required long TaskId { get; init; }
    public required string VerifyPreset { get; init; }
    public required long WallDurationMs { get; init; }
    public required long CumulativeCaseDurationMs { get; init; }
    public required double EffectiveParallelism { get; init; }
    public required int TotalCases { get; init; }
    public required int FailedCases { get; init; }
    public required DateTimeOffset RecordedAtUtc { get; init; }
}

public sealed class SmartTestConfigHealthSnapshot
{
    public string? ConfigSourcePath { get; init; }
    public string? ExternalSmartTestPath { get; init; }
    public bool HotReloaded { get; init; }
    public string? Preset { get; init; }
    public bool DynamicShardingEnabled { get; init; }
    public bool ProfilingEnabled { get; init; }
    public long AdvisorySlowClassMs { get; init; } = 30_000;
    public long AdvisorySlowCaseMs { get; init; } = 5_000;
    public required string Status { get; init; }
    public IReadOnlyList<string> Warnings { get; init; } = [];
}

public sealed class TestProfilerRadarReport
{
    public required DateTimeOffset GeneratedAtUtc { get; init; }
    public TestRunProfileSummary? LatestProfile { get; init; }
    public IReadOnlyList<TestRunTrendPoint> RecentRuns { get; init; } = [];
    public IReadOnlyList<SlowTestUnitSummary> SlowestSuites { get; init; } = [];
    public IReadOnlyList<TestFlakyRecord> FlakyTests { get; init; } = [];
    public IReadOnlyList<TestDiagnosticItem> ActiveDiagnostics { get; init; } = [];
    public SmartTestConfigHealthSnapshot? ConfigHealth { get; init; }
}
