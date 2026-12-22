namespace AgentBoard.Core.Models;

public sealed class TestQueueSnapshot
{
    public required int MaxConcurrentTestRuns { get; init; }
    public required int ActiveCount { get; init; }
    public required int QueuedCount { get; init; }
    public bool QueuesPaused { get; init; }
    public IReadOnlyList<TestRunRecord> Running { get; init; } = [];
    public IReadOnlyList<TestRunRecord> Queued { get; init; } = [];
    public IReadOnlyList<TestRunRecord> RecentCompleted { get; init; } = [];
    public IReadOnlyList<TestDiagnosticItem> Diagnostics { get; init; } = [];
}
