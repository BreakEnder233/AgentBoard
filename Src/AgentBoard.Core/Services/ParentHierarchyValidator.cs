using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

public static class ParentHierarchyValidator
{
    public static void ValidateParentAssignment(
        Dictionary<long, TaskItem> taskById,
        long? childTaskId,
        long parentTaskId,
        int maxDepth,
        int maxSubtasksPerParent)
    {
        if (childTaskId.HasValue && childTaskId.Value == parentTaskId)
        {
            throw new InvalidOperationException($"工单 #{parentTaskId} 不能将自己设为父工单。");
        }

        if (!taskById.TryGetValue(parentTaskId, out TaskItem? parent))
        {
            throw new KeyNotFoundException($"找不到父工单 #{parentTaskId}。");
        }

        int depth = 1;
        long? cursor = parent.ParentTaskId;
        HashSet<long> visited = [parentTaskId];
        while (cursor.HasValue)
        {
            if (childTaskId.HasValue && cursor.Value == childTaskId.Value)
            {
                throw new InvalidOperationException($"父子工单关系形成循环引用（涉及工单 #{childTaskId.Value}）。");
            }

            if (!visited.Add(cursor.Value))
            {
                throw new InvalidOperationException("父子工单层级数据存在环，无法继续关联。");
            }

            depth++;
            if (depth > Math.Max(1, maxDepth))
            {
                throw new InvalidOperationException($"子工单嵌套深度已超过上限（最多 {maxDepth} 层），请避免无限拆分子单。");
            }

            cursor = taskById.TryGetValue(cursor.Value, out TaskItem? ancestor) ? ancestor.ParentTaskId : null;
        }

        int existingChildrenCount = taskById.Values.Count(t =>
            t.ParentTaskId == parentTaskId &&
            t.Status != Enum_TaskStatus.Cancelled &&
            (!childTaskId.HasValue || t.Id != childTaskId.Value));
        if (existingChildrenCount >= Math.Max(1, maxSubtasksPerParent))
        {
            throw new InvalidOperationException($"父工单 #{parentTaskId} 的子工单数量已达上限（{maxSubtasksPerParent} 条）。");
        }
    }
}
