using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Storage;

public interface ITaskTimelineRepository
{
    IReadOnlyList<TaskStageSpan> GetSpansForTask(long taskId);
    IReadOnlyList<TaskStageSpan> GetAllSpans();
    IReadOnlyList<TaskStageSpan> GetSpansOverlappingWindow(DateTimeOffset fromUtc, DateTimeOffset toUtc);
    IReadOnlyDictionary<long, DateTimeOffset> GetCurrentStageStartedAtByTask();
    void RecordTestRunEnqueued(string runId, long taskId, Enum_TestRunKind kind, string verifyPreset, DateTimeOffset enqueuedAtUtc);
    void RecordTestRunStarted(string runId, long taskId, Enum_TestRunKind kind, string verifyPreset, DateTimeOffset startedAtUtc);
    void RecordTestRunCompleted(string runId, Enum_TestRunStatus status, DateTimeOffset endedAtUtc);
    IReadOnlyList<TestRunSpan> GetAllTestRunSpans();
    IReadOnlyList<TestRunSpan> GetTestRunSpansOverlappingWindow(DateTimeOffset fromUtc, DateTimeOffset toUtc);
}
