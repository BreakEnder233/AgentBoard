using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

public static class TaskStateMachine
{
    public static bool OccupiesExecutionSlot(TaskItem task)
    {
        return task.ExecutionMode != Enum_ExecutionMode.ExternalSession &&
               task.Status is Enum_TaskStatus.Planning or Enum_TaskStatus.Running;
    }

    public static bool CanMarkCompletedManually(Enum_TaskStatus status)
    {
        return status is Enum_TaskStatus.Running
            or Enum_TaskStatus.Planning
            or Enum_TaskStatus.PlanReady
            or Enum_TaskStatus.MergeQueued
            or Enum_TaskStatus.Failed;
    }

    public static bool IsTerminal(Enum_TaskStatus status)
    {
        return status is Enum_TaskStatus.Done or Enum_TaskStatus.Cancelled;
    }

    public static bool CanEditDependencies(Enum_TaskStatus status)
    {
        return status is Enum_TaskStatus.Draft or Enum_TaskStatus.Blocked or Enum_TaskStatus.Queued or Enum_TaskStatus.Failed;
    }

    public static bool CanCancel(Enum_TaskStatus status)
    {
        return !IsTerminal(status);
    }

    public static bool CanPublish(Enum_TaskStatus status)
    {
        return status == Enum_TaskStatus.Draft;
    }

    public static bool CanRetry(Enum_TaskStatus status)
    {
        return status is Enum_TaskStatus.Failed or Enum_TaskStatus.Cancelled;
    }

    public static bool CanSubmitPlan(Enum_TaskStatus status)
    {
        return status is Enum_TaskStatus.Planning or Enum_TaskStatus.PlanReady;
    }

    public static bool CanStartImplementation(Enum_TaskStatus status)
    {
        return status is Enum_TaskStatus.PlanReady or Enum_TaskStatus.Planning;
    }

    public static bool CanSubmitForMerge(Enum_TaskStatus status)
    {
        return status is Enum_TaskStatus.Running or Enum_TaskStatus.Failed;
    }
}
