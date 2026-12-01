using AgentBoard.Core.Models;

namespace AgentBoard.Core.Storage;

public interface ITaskTimelineRepository
{
    IReadOnlyList<TaskStageSpan> GetSpansForTask(long taskId);
    IReadOnlyList<TaskStageSpan> GetAllSpans();
    IReadOnlyList<TaskStageSpan> GetSpansOverlappingWindow(DateTimeOffset fromUtc, DateTimeOffset toUtc);
}
