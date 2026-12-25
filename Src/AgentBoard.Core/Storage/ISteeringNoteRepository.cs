using AgentBoard.Core.Models;

namespace AgentBoard.Core.Storage;

public interface ISteeringNoteRepository
{
    long InsertNote(TaskSteeringNote note);

    IReadOnlyList<TaskSteeringNote> GetNotes(
        long taskId,
        bool pendingOnly = false,
        string? workflowRunId = null,
        int limit = 200);

    int GetPendingCount(long taskId, string? workflowRunId = null);

    TaskSteeringNote? GetNoteById(long noteId);

    IReadOnlyList<TaskSteeringNote> ConsumePendingAtomically(
        long taskId,
        string? workflowRunId,
        string consumedByStepExecutionId,
        DateTimeOffset consumedAtUtc,
        string defaultDeliveryChannel = SteeringDeliveryChannels.STEP_BOUNDARY);

    bool UpdateDeliveryState(
        long noteId,
        string deliveryChannel,
        DateTimeOffset? consumedAtUtc = null,
        string? consumedByStepExecutionId = null);
}
