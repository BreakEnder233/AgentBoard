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
        string? CurrentStepModel = null,
        string? CurrentExecutionId = null,
        string? CurrentStepResourceLock = null,
        IReadOnlyList<string>? ActiveParallelSessions = null,
        IReadOnlyList<string>? ActiveParallelAdapters = null);

    private readonly IWorkflowRunRepository _workflowRepository;
    private readonly Func<WorkflowLibraryStore> _libraryStoreFactory;
    private readonly WorkflowResourceLockManager? _resourceLockManager;
    private readonly IWorkflowGraphResolver? _graphResolver;
    private readonly ConcurrentDictionary<long, TaskWorkflowProbeSnapshot> _snapshots = new();
    private readonly ConcurrentDictionary<long, int> _serverTransitionDepth = new();
    private readonly ConcurrentDictionary<string, (DateTime? MtimeUtc, bool RequiresInPlace)> _entryInPlaceCache = new(StringComparer.Ordinal);

    public WorkflowRuntimeStateProbe(
        IWorkflowRunRepository workflowRepository,
        Func<WorkflowLibraryStore> libraryStoreFactory,
        WorkflowResourceLockManager? resourceLockManager = null,
        IWorkflowGraphResolver? graphResolver = null)
    {
        _workflowRepository = workflowRepository ?? throw new ArgumentNullException(nameof(workflowRepository));
        _libraryStoreFactory = libraryStoreFactory ?? throw new ArgumentNullException(nameof(libraryStoreFactory));
        _resourceLockManager = resourceLockManager;
        _graphResolver = graphResolver;
    }

    public void UpdateFromRun(long taskId, WorkflowRunRecord? run, CompiledWorkflowGraph? graph = null)
    {
        if (run is null || run.IsTerminal)
        {
            _snapshots.TryRemove(taskId, out _);
            return;
        }

        CompiledWorkflowGraph? effectiveGraph = null;
        CompiledWorkflowStep? step = null;
        if (!string.IsNullOrWhiteSpace(run.CurrentStepId))
        {
            effectiveGraph = graph ?? WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
            step = effectiveGraph.FindStep(run.CurrentStepId);
        }

        string? renderedResourceLock = null;
        if (step is not null && effectiveGraph is not null && !string.IsNullOrWhiteSpace(step.ResourceLock))
        {
            try
            {
                renderedResourceLock = WorkflowPromptComposer.RenderResourceLock(run, effectiveGraph, step);
            }
            catch
            {
                renderedResourceLock = step.ResourceLock.Trim();
            }
        }

        List<string>? activeParallelSessions = null;
        List<string>? activeParallelAdapters = null;
        if (step?.Kind == WorkflowStepKind.Parallel && run.ActiveParallelBranches.Count > 0)
        {
            activeParallelSessions = [];
            activeParallelAdapters = [];
            foreach (WorkflowActiveParallelBranch branch in run.ActiveParallelBranches)
            {
                if (branch.IsTerminal)
                {
                    continue;
                }

                if (!string.IsNullOrWhiteSpace(branch.SessionId))
                {
                    activeParallelSessions.Add(branch.SessionId.Trim());
                }

                string? resolvedAdapter = branch.AdapterName;
                if (effectiveGraph is not null)
                {
                    CompiledWorkflowParallelBranch? branchDef = step.ParallelBranches.FirstOrDefault(
                        b => string.Equals(b.CompiledBranchId, branch.CompiledBranchId, StringComparison.Ordinal));
                    if (branchDef is not null)
                    {
                        try
                        {
                            (string? renderedAdapter, _) = WorkflowPromptComposer.RenderStepRouting(
                                run,
                                effectiveGraph,
                                branchDef.ToSyntheticAgentStep(step.Next));
                            if (!string.IsNullOrWhiteSpace(renderedAdapter))
                            {
                                resolvedAdapter = renderedAdapter;
                            }
                        }
                        catch
                        {
                            // 保留原值，避免探针刷新失败。
                        }
                    }
                }

                if (!string.IsNullOrWhiteSpace(resolvedAdapter))
                {
                    activeParallelAdapters.Add(resolvedAdapter.Trim());
                }
            }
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
            CurrentStepModel: step?.Model,
            CurrentExecutionId: run.CurrentExecutionId,
            CurrentStepResourceLock: renderedResourceLock,
            ActiveParallelSessions: activeParallelSessions,
            ActiveParallelAdapters: activeParallelAdapters);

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

        // 尚未启动 WorkflowRun：优先通过统一解析器 IWorkflowGraphResolver 加载冻结图或缓存入口元数据（绝不拿伪 WorkflowId 调 LoadAndCompile）。
        if (_graphResolver is not null)
        {
            try
            {
                return _graphResolver.ResolveEntryMetadata(task)?.RequiresInPlace ?? false;
            }
            catch
            {
                return false;
            }
        }

        if (task.HasWorkflowRecipe || string.IsNullOrWhiteSpace(task.WorkflowId))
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

    public string? GetCurrentStepResourceLock(long taskId)
    {
        TaskWorkflowProbeSnapshot? snapshot = GetSnapshot(taskId);
        return snapshot?.CurrentStepResourceLock;
    }

    public IReadOnlyList<string> GetActiveParallelSessions(long taskId)
    {
        TaskWorkflowProbeSnapshot? snapshot = GetSnapshot(taskId);
        return snapshot?.ActiveParallelSessions is { Count: > 0 } sessions ? sessions : [];
    }

    public IReadOnlyList<string> GetActiveParallelAdapters(long taskId)
    {
        TaskWorkflowProbeSnapshot? snapshot = GetSnapshot(taskId);
        return snapshot?.ActiveParallelAdapters is { Count: > 0 } adapters ? adapters : [];
    }

    public string? ResolvePendingResourceLock(TaskItem task, out string? runId, out string? executionId)
    {
        ArgumentNullException.ThrowIfNull(task);
        TaskWorkflowProbeSnapshot? snapshot = GetSnapshot(task.Id);
        if (snapshot is not null)
        {
            runId = snapshot.RunId;
            executionId = snapshot.CurrentExecutionId;
            return snapshot.CurrentStepResourceLock;
        }

        runId = null;
        executionId = null;
        if (task.ExecutionMode != Enum_ExecutionMode.Workflow)
        {
            return null;
        }

        if (_graphResolver is not null)
        {
            try
            {
                return _graphResolver.ResolveEntryMetadata(task)?.EntryResourceLock;
            }
            catch
            {
                return null;
            }
        }

        if (task.HasWorkflowRecipe || string.IsNullOrWhiteSpace(task.WorkflowId))
        {
            return null;
        }

        try
        {
            WorkflowCompileResult compiled = _libraryStoreFactory().LoadAndCompile(task.WorkflowId.Trim());
            if (!compiled.Succeeded || compiled.Graph is null)
            {
                return null;
            }

            CompiledWorkflowStep? entry = ResolveEffectiveEntryStep(compiled.Graph, task.WorkflowInputs);
            if (entry is null || string.IsNullOrWhiteSpace(entry.ResourceLock))
            {
                return null;
            }

            return WorkflowPromptComposer.RenderResourceLockFromInputs(compiled.Graph, entry, task.WorkflowInputs);
        }
        catch
        {
            return null;
        }
    }

    public bool TryGetResourceLockContentionReason(TaskItem task, out string? reason)
    {
        ArgumentNullException.ThrowIfNull(task);
        if (_resourceLockManager is null || task.ExecutionMode != Enum_ExecutionMode.Workflow)
        {
            reason = null;
            return false;
        }

        string? lockKey = ResolvePendingResourceLock(task, out string? runId, out string? executionId);
        if (string.IsNullOrWhiteSpace(lockKey))
        {
            reason = null;
            return false;
        }

        if (_resourceLockManager.IsAvailableFor(lockKey, runId, executionId, out WorkflowResourceLockOwner? holder))
        {
            reason = null;
            return false;
        }

        reason = holder is not null
            ? $"宿主资源锁 '{lockKey}' 正被仓库 {holder.RepoId} 工单 #{holder.TaskId}（Run={holder.RunId}）占用"
            : $"宿主资源锁 '{lockKey}' 正被其他工作流占用";
        return true;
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
