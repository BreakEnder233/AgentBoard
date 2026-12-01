using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

public static class DependencyGraphValidator
{
    public static void EnsureNoCycle(
        IReadOnlyCollection<TaskItem> allTasks,
        long targetTaskId,
        IReadOnlyCollection<long> candidateDependencies)
    {
        if (candidateDependencies.Contains(targetTaskId))
        {
            throw new InvalidOperationException($"工单 #{targetTaskId} 不能依赖自己。");
        }

        Dictionary<long, List<long>> adjacency = [];
        foreach (TaskItem task in allTasks)
        {
            adjacency[task.Id] = task.Id == targetTaskId
                ? [.. candidateDependencies.Distinct()]
                : [.. task.DependencyIds];
        }

        if (!adjacency.ContainsKey(targetTaskId))
        {
            adjacency[targetTaskId] = [.. candidateDependencies.Distinct()];
        }

        HashSet<long> visited = [];
        Stack<long> stack = new();
        foreach (long depId in adjacency[targetTaskId])
        {
            stack.Push(depId);
        }

        while (stack.Count > 0)
        {
            long current = stack.Pop();
            if (current == targetTaskId)
            {
                throw new InvalidOperationException($"依赖设置形成循环引用，涉及工单 #{targetTaskId}。");
            }

            if (!visited.Add(current))
            {
                continue;
            }

            if (adjacency.TryGetValue(current, out List<long>? parents))
            {
                foreach (long next in parents)
                {
                    stack.Push(next);
                }
            }
        }
    }

    public static IReadOnlyList<BatchTaskSpec> TopologicalSortBatch(IReadOnlyList<BatchTaskSpec> specs)
    {
        if (specs.Count == 0)
        {
            throw new ArgumentException("批量建单列表不能为空。", nameof(specs));
        }

        Dictionary<string, BatchTaskSpec> specByKey = new(StringComparer.Ordinal);
        for (int index = 0; index < specs.Count; index++)
        {
            BatchTaskSpec spec = specs[index];
            string key = string.IsNullOrWhiteSpace(spec.TempKey) ? $"item-{index + 1}" : spec.TempKey.Trim();
            spec.TempKey = key;
            if (!specByKey.TryAdd(key, spec))
            {
                throw new InvalidOperationException($"批量建单中存在重复的临时键：{key}");
            }
        }

        Dictionary<string, int> visitState = new(StringComparer.Ordinal);
        List<BatchTaskSpec> ordered = [];

        void Visit(string key)
        {
            if (visitState.TryGetValue(key, out int state))
            {
                if (state == 1)
                {
                    throw new InvalidOperationException($"批量建单中的内部依赖存在循环引用：{key}");
                }
                return;
            }

            visitState[key] = 1;
            BatchTaskSpec spec = specByKey[key];
            if (!string.IsNullOrWhiteSpace(spec.ParentTempKey))
            {
                string parentKey = spec.ParentTempKey.Trim();
                if (!specByKey.ContainsKey(parentKey))
                {
                    throw new InvalidOperationException($"批量建单中的父工单临时键不存在：{parentKey}");
                }
                Visit(parentKey);
            }
            foreach (string rawDepKey in spec.DependsOnTempKeys)
            {
                string depKey = rawDepKey.Trim();
                if (!specByKey.ContainsKey(depKey))
                {
                    throw new InvalidOperationException($"批量建单中的临时依赖键不存在：{depKey}");
                }
                Visit(depKey);
            }

            visitState[key] = 2;
            ordered.Add(spec);
        }

        foreach (BatchTaskSpec spec in specs)
        {
            Visit(spec.TempKey);
        }

        return ordered;
    }

    public static IReadOnlyList<long> CollectTransitiveDependents(IReadOnlyCollection<TaskItem> allTasks, long rootTaskId)
    {
        Dictionary<long, List<long>> reverseGraph = [];
        foreach (TaskItem task in allTasks)
        {
            foreach (long depId in task.DependencyIds)
            {
                if (!reverseGraph.TryGetValue(depId, out List<long>? dependents))
                {
                    dependents = [];
                    reverseGraph[depId] = dependents;
                }
                dependents.Add(task.Id);
            }
        }

        List<long> result = [];
        HashSet<long> visited = [rootTaskId];
        Queue<long> queue = new();
        queue.Enqueue(rootTaskId);

        while (queue.Count > 0)
        {
            long current = queue.Dequeue();
            if (!reverseGraph.TryGetValue(current, out List<long>? children))
            {
                continue;
            }

            foreach (long childId in children)
            {
                if (visited.Add(childId))
                {
                    result.Add(childId);
                    queue.Enqueue(childId);
                }
            }
        }

        return result;
    }
}
