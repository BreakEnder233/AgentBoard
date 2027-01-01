using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

public static class TaskStateMachine
{
    public static bool OccupiesExecutionSlot(TaskItem task)
    {
        // Waiting 状态主动释放并发槽，避免父工单等待子工单时发生槽位死锁；
        // Manual（人工参与）与 ExternalSession 不占 AI 并发执行槽。
        return task.ExecutionMode is not (Enum_ExecutionMode.ExternalSession or Enum_ExecutionMode.Manual) &&
               task.Status is Enum_TaskStatus.Planning or Enum_TaskStatus.Running;
    }

    public static bool CanMarkCompletedManually(Enum_TaskStatus status)
    {
        return status is Enum_TaskStatus.Running
            or Enum_TaskStatus.Planning
            or Enum_TaskStatus.PlanReady
            or Enum_TaskStatus.Waiting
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

    public static bool CanEditDependencies(TaskItem task)
    {
        if (CanEditDependencies(task.Status))
        {
            return true;
        }

        return task.ExecutionMode == Enum_ExecutionMode.Manual
            && task.Status == Enum_TaskStatus.Waiting
            && task.WaitKind == Enum_WaitKind.HumanAction;
    }

    public static bool CanEnterWaiting(Enum_TaskStatus status)
    {
        return status is Enum_TaskStatus.Running or Enum_TaskStatus.Planning or Enum_TaskStatus.Waiting;
    }

    public static bool CanMarkUserPaused(Enum_TaskStatus status)
    {
        return status is Enum_TaskStatus.Running or Enum_TaskStatus.Planning;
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

    public static bool CanReopen(Enum_TaskStatus status)
    {
        return status == Enum_TaskStatus.Done;
    }

    public static bool CanSubmitPlan(Enum_TaskStatus status)
    {
        return status is Enum_TaskStatus.Planning or Enum_TaskStatus.PlanReady or Enum_TaskStatus.Waiting;
    }

    public static bool CanStartImplementation(Enum_TaskStatus status)
    {
        return status is Enum_TaskStatus.PlanReady or Enum_TaskStatus.Planning;
    }

    public static bool CanSubmitForMerge(Enum_TaskStatus status)
    {
        return status is Enum_TaskStatus.Running or Enum_TaskStatus.Waiting or Enum_TaskStatus.Failed;
    }
}
