using System.Collections.Concurrent;
using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

public sealed class WorkflowGraphResolver : IWorkflowGraphResolver
{
    private const int MaxCacheEntries = 512;

    private readonly ITaskRepository _taskRepository;
    private readonly Func<WorkflowLibraryStore> _libraryStoreFactory;
    private readonly ConcurrentDictionary<string, WorkflowEntryMetadata> _recipeEntryCache = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, (DateTime? MtimeUtc, WorkflowEntryMetadata Metadata)> _workflowEntryCache = new(StringComparer.Ordinal);

    public WorkflowGraphResolver(
        ITaskRepository taskRepository,
        Func<WorkflowLibraryStore> libraryStoreFactory)
    {
        _taskRepository = taskRepository ?? throw new ArgumentNullException(nameof(taskRepository));
        _libraryStoreFactory = libraryStoreFactory ?? throw new ArgumentNullException(nameof(libraryStoreFactory));
    }

    public WorkflowGraphResolveResult ResolveForTask(TaskItem task)
    {
        ArgumentNullException.ThrowIfNull(task);

        if (task.HasWorkflowRecipe)
        {
            TaskWorkflowRecipeRecord? cold = _taskRepository.GetTaskWorkflowRecipe(task.Id);
            if (cold is null || string.IsNullOrWhiteSpace(cold.CompiledGraphJson))
            {
                return new WorkflowGraphResolveResult(
                    Succeeded: false,
                    Graph: null,
                    FromColdRecipe: true,
                    CompiledSha256: task.CompiledRecipeSha256,
                    Diagnostics: [new WorkflowDiagnostic("TASK_RECIPE_NOT_FOUND", $"工单 #{task.Id} 声明了 HasWorkflowRecipe=true，但冷表 TaskWorkflowRecipes 中不存在冻结图记录。")]);
            }

            try
            {
                CompiledWorkflowGraph? graph = JsonSerializer.Deserialize<CompiledWorkflowGraph>(cold.CompiledGraphJson, BoardJsonOptions.McpCompact);
                if (graph is null)
                {
                    return new WorkflowGraphResolveResult(
                        Succeeded: false,
                        Graph: null,
                        FromColdRecipe: true,
                        CompiledSha256: cold.CompiledSha256,
                        Diagnostics: [new WorkflowDiagnostic("TASK_RECIPE_DESERIALIZE_FAILED", $"工单 #{task.Id} 冷表 CompiledGraphJson 反序列化为空。")]);
                }

                return new WorkflowGraphResolveResult(
                    Succeeded: true,
                    Graph: graph,
                    FromColdRecipe: true,
                    CompiledSha256: cold.CompiledSha256,
                    Diagnostics: []);
            }
            catch (Exception ex)
            {
                return new WorkflowGraphResolveResult(
                    Succeeded: false,
                    Graph: null,
                    FromColdRecipe: true,
                    CompiledSha256: cold.CompiledSha256,
                    Diagnostics: [new WorkflowDiagnostic("TASK_RECIPE_DESERIALIZE_FAILED", $"工单 #{task.Id} 冷表 CompiledGraphJson 反序列化失败：{ex.Message}")]);
            }
        }

        if (string.IsNullOrWhiteSpace(task.WorkflowId))
        {
            return new WorkflowGraphResolveResult(
                Succeeded: false,
                Graph: null,
                FromColdRecipe: false,
                CompiledSha256: null,
                Diagnostics: [new WorkflowDiagnostic("WORKFLOW_ID_MISSING", $"工单 #{task.Id} 未配置 WorkflowId。")]);
        }

        WorkflowCompileResult compiled = _libraryStoreFactory().LoadAndCompile(task.WorkflowId.Trim());
        return new WorkflowGraphResolveResult(
            Succeeded: compiled.Succeeded && compiled.Graph is not null,
            Graph: compiled.Graph,
            FromColdRecipe: false,
            CompiledSha256: compiled.Graph?.SourceSha256,
            Diagnostics: compiled.Diagnostics);
    }

    public WorkflowEntryMetadata? ResolveEntryMetadata(TaskItem task)
    {
        ArgumentNullException.ThrowIfNull(task);

        bool hasCustomInputs = task.WorkflowInputs is { Count: > 0 };

        if (task.HasWorkflowRecipe)
        {
            string? sha = string.IsNullOrWhiteSpace(task.CompiledRecipeSha256)
                ? null
                : task.CompiledRecipeSha256.Trim();
            if (!hasCustomInputs && sha is not null && _recipeEntryCache.TryGetValue(sha, out WorkflowEntryMetadata? cached))
            {
                return cached;
            }

            WorkflowGraphResolveResult resolved = ResolveForTask(task);
            if (!resolved.Succeeded || resolved.Graph is null)
            {
                return null;
            }

            string effectiveSha = !string.IsNullOrWhiteSpace(resolved.CompiledSha256)
                ? resolved.CompiledSha256
                : sha ?? $"task:{task.Id}";
            WorkflowEntryMetadata metadata = ComputeEntryMetadata(resolved.Graph, task.WorkflowInputs, $"recipe:{effectiveSha}");

            if (!hasCustomInputs && !metadata.EntryHasConditionalWhen && !string.IsNullOrWhiteSpace(resolved.CompiledSha256))
            {
                if (_recipeEntryCache.Count >= MaxCacheEntries)
                {
                    _recipeEntryCache.Clear();
                }

                _recipeEntryCache[resolved.CompiledSha256] = metadata;
            }

            return metadata;
        }

        if (string.IsNullOrWhiteSpace(task.WorkflowId))
        {
            return null;
        }

        string workflowRef = task.WorkflowId.Trim();
        WorkflowLibraryStore library = _libraryStoreFactory();
        if (!hasCustomInputs
            && library.TryGetWorkflowCacheKeyAndTimestamp(workflowRef, out string cacheKey, out DateTime? lastWriteUtc)
            && _workflowEntryCache.TryGetValue(cacheKey, out (DateTime? MtimeUtc, WorkflowEntryMetadata Metadata) cachedWf)
            && cachedWf.MtimeUtc == lastWriteUtc)
        {
            return cachedWf.Metadata;
        }

        WorkflowCompileResult compiled = library.LoadAndCompile(workflowRef);
        if (!compiled.Succeeded || compiled.Graph is null)
        {
            return null;
        }

        string effectiveKey = library.TryGetWorkflowCacheKeyAndTimestamp(workflowRef, out string saveCacheKey, out DateTime? saveLastWriteUtc)
            && !string.IsNullOrEmpty(saveCacheKey)
            ? saveCacheKey
            : workflowRef;
        WorkflowEntryMetadata wfMeta = ComputeEntryMetadata(compiled.Graph, task.WorkflowInputs, effectiveKey);

        if (!hasCustomInputs && !wfMeta.EntryHasConditionalWhen && !string.IsNullOrEmpty(saveCacheKey))
        {
            if (_workflowEntryCache.Count >= MaxCacheEntries)
            {
                _workflowEntryCache.Clear();
            }

            _workflowEntryCache[saveCacheKey] = (saveLastWriteUtc, wfMeta);
        }

        return wfMeta;
    }

    public static WorkflowEntryMetadata ComputeEntryMetadata(
        CompiledWorkflowGraph graph,
        IReadOnlyDictionary<string, string>? workflowInputs,
        string cacheKey)
    {
        ArgumentNullException.ThrowIfNull(graph);

        CompiledWorkflowStep? rawEntry = graph.FindStep(graph.EntryStepId);
        bool entryHasConditionalWhen = rawEntry is not null && !string.IsNullOrWhiteSpace(rawEntry.When);
        CompiledWorkflowStep? entry = WorkflowRuntimeStateProbe.ResolveEffectiveEntryStep(graph, workflowInputs);
        if (entry is null)
        {
            return new WorkflowEntryMetadata(
                CacheKey: cacheKey,
                EntryStepId: null,
                EntryStepKind: null,
                RequiresInPlace: false,
                EntryAdapters: [],
                EntryResourceLock: null,
                EntryHasConditionalWhen: entryHasConditionalWhen);
        }

        bool requiresInPlace = WorkflowRuntimeStateProbe.StepRequiresIsolatedWorkspace(
            entry.Kind,
            entry.Workspace,
            entry.VerifyMode,
            entry.DeliverMode);

        List<WorkflowEntryAdapterSpec> entryAdapters = [];
        if (entry.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision)
        {
            (string? adapter, string? model) = WorkflowPromptComposer.RenderStepRoutingFromInputs(graph, entry, workflowInputs);
            entryAdapters.Add(new WorkflowEntryAdapterSpec(adapter, model));
        }
        else if (entry.Kind == WorkflowStepKind.Parallel)
        {
            foreach (CompiledWorkflowParallelBranch branch in entry.ParallelBranches)
            {
                CompiledWorkflowStep synthetic = branch.ToSyntheticAgentStep(entry.Next);
                if (!string.IsNullOrWhiteSpace(branch.When)
                    && !WorkflowGuardEvaluator.EvaluateWhenConditionFromInputs(graph, synthetic, workflowInputs))
                {
                    continue;
                }

                (string? bAdapter, string? bModel) = WorkflowPromptComposer.RenderStepRoutingFromInputs(graph, synthetic, workflowInputs);
                entryAdapters.Add(new WorkflowEntryAdapterSpec(bAdapter, bModel));
            }
        }

        string? entryResourceLock = !string.IsNullOrWhiteSpace(entry.ResourceLock)
            ? WorkflowPromptComposer.RenderResourceLockFromInputs(graph, entry, workflowInputs)
            : null;

        return new WorkflowEntryMetadata(
            CacheKey: cacheKey,
            EntryStepId: entry.Id,
            EntryStepKind: entry.Kind,
            RequiresInPlace: requiresInPlace,
            EntryAdapters: entryAdapters,
            EntryResourceLock: entryResourceLock,
            EntryHasConditionalWhen: entryHasConditionalWhen);
    }
}
