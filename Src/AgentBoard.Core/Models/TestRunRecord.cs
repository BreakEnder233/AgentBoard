using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class TestRunRecord
{
    public required string RunId { get; init; }
    public required long TaskId { get; init; }
    public required string TaskTitle { get; init; }
    public required Enum_TestRunKind Kind { get; init; }
    public required string VerifyPreset { get; init; }
    public string? Filter { get; init; }
    public required string WorkingDirectory { get; init; }
    public required int Priority { get; init; }
    public required Enum_TestRunStatus Status { get; init; }
    public int QueuePosition { get; init; }
    public int TotalStepCount { get; init; }
    public int CompletedStepCount { get; init; }
    public int CurrentStepIndex { get; init; }
    public string? CurrentStepCommand { get; init; }
    public DateTimeOffset? CurrentStepStartedAtUtc { get; init; }
    public long? EstimatedTotalMs { get; init; }
    public long? EstimatedRemainingMs { get; init; }
    public string? CommitHash { get; init; }
    public string? TreeHash { get; init; }
    public bool ReusableForMerge { get; init; }
    public required DateTimeOffset EnqueuedAtUtc { get; init; }
    public DateTimeOffset? StartedAtUtc { get; init; }
    public DateTimeOffset? CompletedAtUtc { get; init; }
    public string? Summary { get; init; }
    public string? ErrorMessage { get; init; }
    public string? LogFilePath { get; init; }
    public IReadOnlyList<TestRunStepResult> Steps { get; init; } = [];
    public IReadOnlyList<TestRunStepPlanItem> PlannedSteps { get; init; } = [];
    public IReadOnlyList<TestDiagnosticItem> Diagnostics { get; init; } = [];
    public TestRunProfileSummary? Profile { get; init; }
}
