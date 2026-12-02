using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

public static class SubtaskProgressCalculator
{
    public static IReadOnlyDictionary<long, SubtaskProgressSummary> BuildByParentTaskId(
        IReadOnlyList<TaskItem> allTasks)
    {
        Dictionary<long, List<TaskItem>> childrenByParent = [];
        foreach (TaskItem task in allTasks)
        {
            if (!task.ParentTaskId.HasValue)
            {
                continue;
            }

            long parentId = task.ParentTaskId.Value;
            if (!childrenByParent.TryGetValue(parentId, out List<TaskItem>? list))
            {
                list = [];
                childrenByParent[parentId] = list;
            }

            list.Add(task);
        }

        Dictionary<long, SubtaskProgressSummary> result = new(childrenByParent.Count);
        foreach ((long parentId, List<TaskItem> children) in childrenByParent)
        {
            result[parentId] = Calculate(children);
        }

        return result;
    }

    public static SubtaskProgressSummary? CalculateOrNull(IReadOnlyList<TaskItem> subtasks)
    {
        return subtasks.Count == 0 ? null : Calculate(subtasks);
    }

    public static SubtaskProgressSummary Calculate(IReadOnlyList<TaskItem> subtasks)
    {
        int total = subtasks.Count;
        int completed = 0;
        int cancelled = 0;
        int failed = 0;
        int active = 0;

        foreach (TaskItem sub in subtasks)
        {
            switch (sub.Status)
            {
                case Enum_TaskStatus.Done:
                    completed++;
                    break;
                case Enum_TaskStatus.Cancelled:
                    cancelled++;
                    break;
                case Enum_TaskStatus.Failed:
                    failed++;
                    break;
                default:
                    active++;
                    break;
            }
        }

        int effectiveTotal = total - cancelled;
        double percent = effectiveTotal > 0
            ? Math.Round(completed * 100.0 / effectiveTotal, 1, MidpointRounding.AwayFromZero)
            : 0.0;

        return new SubtaskProgressSummary
        {
            TotalCount = total,
            EffectiveTotalCount = effectiveTotal,
            CompletedCount = completed,
            CancelledCount = cancelled,
            ActiveCount = active,
            FailedCount = failed,
            CompletionPercent = percent
        };
    }
}
