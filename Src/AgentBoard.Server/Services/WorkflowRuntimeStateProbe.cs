using System.Collections.Concurrent;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

/// <summary>
/// 无反向锁工作流运行态探针：
/// 仅维护无锁内存快照（ConcurrentDictionary）与只读 SQLite 回退，严禁等待 WorkflowCoordinator 锁，
/// 确保锁序严格单向（TaskBoardService._mutationLock → Repository._syncRoot）。
/// </summary>
public sealed class WorkflowRuntimeStateProbe : IWorkflowRuntimeStateProbe
{
    public sealed record TaskWorkflowProbeSnapshot(
        string RunId,
        WorkflowRunStatus RunStatus,
        string? CurrentStepId,
        WorkflowStepKind? CurrentStepKind,
        WorkflowWorkspaceMode CurrentWorkspaceMode,
        WorkflowVerifyMode? CurrentVerifyMode,
        WorkflowDeliverMode? CurrentDeliverMode,
        string? CurrentStepAdapter,
        string? CurrentStepModel = null);

    private readonly IWorkflowRunRepository _workflowRepository;
    private readonly Func<WorkflowLibraryStore> _libraryStoreFactory;
    private readonly ConcurrentDictionary<long, TaskWorkflowProbeSnapshot> _snapshots = new();
    private readonly ConcurrentDictionary<long, int> _serverTransitionDepth = new();
    private readonly ConcurrentDictionary<string, (DateTime? MtimeUtc, bool RequiresInPlace)> _entryInPlaceCache = new(StringComparer.Ordinal);

    public WorkflowRuntimeStateProbe(
        IWorkflowRunRepository workflowRepository,
        Func<WorkflowLibraryStore> libraryStoreFactory)
    {
        _workflowRepository = workflowRepository ?? throw new ArgumentNullException(nameof(workflowRepository));
        _libraryStoreFactory = libraryStoreFactory ?? throw new ArgumentNullException(nameof(libraryStoreFactory));
    }

    public void UpdateFromRun(long taskId, WorkflowRunRecord? run, CompiledWorkflowGraph? graph = null)
    {
        if (run is null || run.IsTerminal)
        {
            _snapshots.TryRemove(taskId, out _);
            return;
        }

        CompiledWorkflowStep? step = null;
        if (!string.IsNullOrWhiteSpace(run.CurrentStepId))
        {
            CompiledWorkflowGraph effectiveGraph = graph ?? WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
            step = effectiveGraph.FindStep(run.CurrentStepId);
        }

        TaskWorkflowProbeSnapshot snapshot = new(
            RunId: run.RunId,
            RunStatus: run.Status,
            CurrentStepId: run.CurrentStepId,
            CurrentStepKind: step?.Kind,
            CurrentWorkspaceMode: step?.Workspace ?? WorkflowWorkspaceMode.Inherit,
            CurrentVerifyMode: step?.VerifyMode,
            CurrentDeliverMode: step?.DeliverMode,
            CurrentStepAdapter: step?.Adapter,
            CurrentStepModel: step?.Model);

        _snapshots[taskId] = snapshot;
    }

    public void ClearTask(long taskId)
    {
        _snapshots.TryRemove(taskId, out _);
    }

    public void EnterServerSideTransition(long taskId)
    {
        _serverTransitionDepth.AddOrUpdate(taskId, 1, (_, current) => current + 1);
    }

    public void ExitServerSideTransition(long taskId)
    {
        _serverTransitionDepth.AddOrUpdate(
            taskId,
            0,
            (_, current) => current <= 1 ? 0 : current - 1);
        if (_serverTransitionDepth.TryGetValue(taskId, out int depth) && depth <= 0)
        {
            _serverTransitionDepth.TryRemove(new KeyValuePair<long, int>(taskId, 0));
        }
    }

    public TaskWorkflowProbeSnapshot? GetSnapshot(long taskId)
    {
        if (_snapshots.TryGetValue(taskId, out TaskWorkflowProbeSnapshot? cached))
        {
            return cached;
        }

        return TryLoadReadOnlySnapshot(taskId);
    }

    public bool IsServerSideStepActive(long taskId)
    {
        if (_serverTransitionDepth.TryGetValue(taskId, out int depth) && depth > 0)
        {
            return true;
        }

        TaskWorkflowProbeSnapshot? snapshot = GetSnapshot(taskId);
        if (snapshot is null)
        {
            return false;
        }

        if (snapshot.RunStatus is WorkflowRunStatus.WaitingVerify or WorkflowRunStatus.WaitingMerge)
        {
            return true;
        }

        return snapshot.CurrentStepKind is WorkflowStepKind.Verify or WorkflowStepKind.Deliver or WorkflowStepKind.Publish;
    }

    public bool RequiresInPlaceWorkspace(TaskItem task)
    {
        ArgumentNullException.ThrowIfNull(task);

        if (!string.IsNullOrWhiteSpace(task.WorktreePath))
        {
            return true;
        }

        if (task.ExecutionMode != Enum_ExecutionMode.Workflow)
        {
            return task.ExecutionMode == Enum_ExecutionMode.AutoImplement;
        }

        TaskWorkflowProbeSnapshot? snapshot = GetSnapshot(task.Id);
        if (snapshot is not null)
        {
            return StepRequiresIsolatedWorkspace(
                snapshot.CurrentStepKind,
                snapshot.CurrentWorkspaceMode,
                snapshot.CurrentVerifyMode,
                snapshot.CurrentDeliverMode);
        }

        // 尚未启动 WorkflowRun：只读编译检查入口步骤是否需要隔离工作区（实现 InPlaceBackup 懒隔离）。
        if (string.IsNullOrWhiteSpace(task.WorkflowId))
        {
            return false;
        }

        try
        {
            string workflowRef = task.WorkflowId.Trim();
            WorkflowLibraryStore library = _libraryStoreFactory();
            bool hasCustomInputs = task.WorkflowInputs is { Count: > 0 };
            if (!hasCustomInputs
                && library.TryGetWorkflowCacheKeyAndTimestamp(workflowRef, out string cacheKey, out DateTime? lastWriteUtc)
                && _entryInPlaceCache.TryGetValue(cacheKey, out (DateTime? MtimeUtc, bool RequiresInPlace) cached)
                && cached.MtimeUtc == lastWriteUtc)
            {
                return cached.RequiresInPlace;
            }

            WorkflowCompileResult compiled = library.LoadAndCompile(workflowRef);
            bool requiresInPlace = false;
            bool entryHasConditionalWhen = false;
            if (compiled.Succeeded && compiled.Graph is not null)
            {
                CompiledWorkflowStep? rawEntry = compiled.Graph.FindStep(compiled.Graph.EntryStepId);
                entryHasConditionalWhen = rawEntry is not null && !string.IsNullOrWhiteSpace(rawEntry.When);
                CompiledWorkflowStep? entryStep = ResolveEffectiveEntryStep(compiled.Graph, task.WorkflowInputs);
                if (entryStep is not null)
                {
                    requiresInPlace = StepRequiresIsolatedWorkspace(
                        entryStep.Kind,
                        entryStep.Workspace,
                        entryStep.VerifyMode,
                        entryStep.DeliverMode);
                }
            }

            if (!hasCustomInputs && !entryHasConditionalWhen
                && library.TryGetWorkflowCacheKeyAndTimestamp(workflowRef, out string saveCacheKey, out DateTime? saveLastWriteUtc)
                && !string.IsNullOrEmpty(saveCacheKey))
            {
                if (_entryInPlaceCache.Count > 256)
                {
                    _entryInPlaceCache.Clear();
                }
                _entryInPlaceCache[saveCacheKey] = (saveLastWriteUtc, requiresInPlace);
            }

            return requiresInPlace;
        }
        catch
        {
            return false;
        }
    }

    public static CompiledWorkflowStep? ResolveEffectiveEntryStep(
        CompiledWorkflowGraph graph,
        IReadOnlyDictionary<string, string>? workflowInputs)
    {
        CompiledWorkflowStep? current = graph.FindStep(graph.EntryStepId);
        int maxHops = Math.Max(1, graph.Steps.Count + 1);
        HashSet<string> visited = new(StringComparer.Ordinal);
        for (int hop = 0; hop < maxHops && current is not null; hop++)
        {
            if (current.Kind is not (WorkflowStepKind.Agent or WorkflowStepKind.Approval)
                || string.IsNullOrWhiteSpace(current.When))
            {
                return current;
            }

            if (WorkflowGuardEvaluator.EvaluateWhenConditionFromInputs(graph, current, workflowInputs))
            {
                return current;
            }

            if (!visited.Add(current.Id))
            {
                return current;
            }

            CompiledWorkflowEdge? skipEdge = current.OutgoingEdges.FirstOrDefault(
                e => e.Kind == WorkflowEdgeKind.Skip);
            if (skipEdge is null
                || string.Equals(skipEdge.ToStepId, WorkflowTargets.Escalate, StringComparison.Ordinal)
                || string.Equals(skipEdge.ToStepId, WorkflowTargets.Fail, StringComparison.Ordinal)
                || skipEdge.ToStepId.StartsWith("$exit:", StringComparison.Ordinal))
            {
                return null;
            }

            current = graph.FindStep(skipEdge.ToStepId);
        }

        return current;
    }

    public Dictionary<long, string> BuildRunStatusMap(IEnumerable<TaskItem> tasks)
    {
        Dictionary<long, string> result = [];
        foreach (TaskItem task in tasks)
        {
            if (task.ExecutionMode != Enum_ExecutionMode.Workflow || string.IsNullOrWhiteSpace(task.WorkflowRunId))
            {
                continue;
            }

            TaskWorkflowProbeSnapshot? snapshot = GetSnapshot(task.Id);
            if (snapshot is not null)
            {
                result[task.Id] = snapshot.RunStatus.ToString();
            }
        }

        return result;
    }

    public bool IsWaitingVerify(long taskId)
    {
        TaskWorkflowProbeSnapshot? snapshot = GetSnapshot(taskId);
        return snapshot is { RunStatus: WorkflowRunStatus.WaitingVerify };
    }

    public static bool StepRequiresIsolatedWorkspace(
        WorkflowStepKind? kind,
        WorkflowWorkspaceMode workspace,
        WorkflowVerifyMode? verifyMode,
        WorkflowDeliverMode? deliverMode)
    {
        return kind switch
        {
            WorkflowStepKind.Agent => workspace == WorkflowWorkspaceMode.Isolated,
            WorkflowStepKind.Verify => verifyMode is WorkflowVerifyMode.TestQueue or WorkflowVerifyMode.Command or WorkflowVerifyMode.CheckPreset,
            WorkflowStepKind.Deliver => deliverMode is WorkflowDeliverMode.Auto
                or WorkflowDeliverMode.MergeQueue
                or WorkflowDeliverMode.BranchOnly,
            WorkflowStepKind.Publish => true,
            _ => false
        };
    }

    private TaskWorkflowProbeSnapshot? TryLoadReadOnlySnapshot(long taskId)
    {
        try
        {
            WorkflowRunRecord? activeRun = _workflowRepository.GetActiveRunByTaskId(taskId);
            if (activeRun is null || activeRun.IsTerminal)
            {
                return null;
            }

            UpdateFromRun(taskId, activeRun);
            return _snapshots.TryGetValue(taskId, out TaskWorkflowProbeSnapshot? loaded) ? loaded : null;
        }
        catch
        {
            return null;
        }
    }
}
