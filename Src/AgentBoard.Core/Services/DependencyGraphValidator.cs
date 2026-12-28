using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

public static class DependencyGraphValidator
{
    public static void EnsureNoCycle(
        IReadOnlyCollection<TaskItem> allTasks,
        long targetTaskId,
        IReadOnlyCollection<long> candidateDependencies,
        long? candidateParentTaskId = null,
        bool hasParentOverride = false,
        bool targetIsArchived = false)
    {
        if (targetTaskId > 0 && candidateDependencies.Contains(targetTaskId))
        {
            throw new InvalidOperationException($"工单 #{targetTaskId} 不能依赖自己。");
        }

        Dictionary<long, HashSet<long>> adjacency = [];

        static void AddEdge(Dictionary<long, HashSet<long>> graph, long fromId, long toId)
        {
            if (!graph.TryGetValue(fromId, out HashSet<long>? targets))
            {
                targets = [];
                graph[fromId] = targets;
            }
            targets.Add(toId);
        }

        bool targetFoundInAllTasks = false;
        foreach (TaskItem task in allTasks)
        {
            if (task.Id == targetTaskId)
            {
                targetFoundInAllTasks = true;
                foreach (long depId in candidateDependencies)
                {
                    AddEdge(adjacency, targetTaskId, depId);
                }

                long? effectiveParentId = hasParentOverride ? candidateParentTaskId : task.ParentTaskId;
                bool effectiveArchived = hasParentOverride ? targetIsArchived : task.IsArchived;
                if (!effectiveArchived && effectiveParentId.HasValue)
                {
                    // 隐式依赖边：父单自动隐式依赖名下所有未归档直接子单（Parent -> Child）
                    AddEdge(adjacency, effectiveParentId.Value, targetTaskId);
                }
            }
            else
            {
                foreach (long depId in task.DependencyIds)
                {
                    AddEdge(adjacency, task.Id, depId);
                }

                if (!task.IsArchived && task.ParentTaskId.HasValue)
                {
                    AddEdge(adjacency, task.ParentTaskId.Value, task.Id);
                }
            }
        }

        if (!targetFoundInAllTasks)
        {
            foreach (long depId in candidateDependencies)
            {
                AddEdge(adjacency, targetTaskId, depId);
            }

            if (hasParentOverride && !targetIsArchived && candidateParentTaskId.HasValue)
            {
                AddEdge(adjacency, candidateParentTaskId.Value, targetTaskId);
            }
        }

        if (!adjacency.TryGetValue(targetTaskId, out HashSet<long>? initialTargets) || initialTargets.Count == 0)
        {
            return;
        }

        HashSet<long> visited = [];
        Stack<long> stack = new();
        foreach (long depId in initialTargets)
        {
            stack.Push(depId);
        }

        while (stack.Count > 0)
        {
            long current = stack.Pop();
            if (current == targetTaskId)
            {
                string targetLabel = targetTaskId > 0 ? $"工单 #{targetTaskId}" : "新工单";
                throw new InvalidOperationException(
                    $"依赖设置形成循环引用（含父单自动隐式依赖未归档直接子单规则），涉及{targetLabel}。");
            }

            if (!visited.Add(current))
            {
                continue;
            }

            if (adjacency.TryGetValue(current, out HashSet<long>? nextTargets))
            {
                foreach (long next in nextTargets)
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

        // 第一阶段：按创建先后约束（父单与显式前置必须先落库）拓扑排序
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

        // 第二阶段：执行期依赖环检测（显式依赖 Child -> Dep 叠加隐式父子依赖 Parent -> Child）
        // 拦截子单或其下游依赖反向显式依赖其祖先父单导致的永久 Blocked 死锁。
        Dictionary<string, HashSet<string>> executionGraph = new(StringComparer.Ordinal);
        static void AddBatchEdge(Dictionary<string, HashSet<string>> graph, string fromKey, string toKey)
        {
            if (!graph.TryGetValue(fromKey, out HashSet<string>? targets))
            {
                targets = new HashSet<string>(StringComparer.Ordinal);
                graph[fromKey] = targets;
            }
            targets.Add(toKey);
        }

        foreach (BatchTaskSpec spec in specs)
        {
            foreach (string rawDepKey in spec.DependsOnTempKeys)
            {
                AddBatchEdge(executionGraph, spec.TempKey, rawDepKey.Trim());
            }

            if (!string.IsNullOrWhiteSpace(spec.ParentTempKey))
            {
                string parentKey = spec.ParentTempKey.Trim();
                AddBatchEdge(executionGraph, parentKey, spec.TempKey);
            }
        }

        Dictionary<string, int> execVisitState = new(StringComparer.Ordinal);
        void VisitExecutionGraph(string key)
        {
            if (execVisitState.TryGetValue(key, out int state))
            {
                if (state == 1)
                {
                    throw new InvalidOperationException(
                        $"批量建单中的内部依赖存在循环引用（含父单自动隐式依赖直接子单规则）：{key}");
                }
                return;
            }

            execVisitState[key] = 1;
            if (executionGraph.TryGetValue(key, out HashSet<string>? nextKeys))
            {
                foreach (string nextKey in nextKeys)
                {
                    VisitExecutionGraph(nextKey);
                }
            }
            execVisitState[key] = 2;
        }

        foreach (BatchTaskSpec spec in specs)
        {
            VisitExecutionGraph(spec.TempKey);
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
