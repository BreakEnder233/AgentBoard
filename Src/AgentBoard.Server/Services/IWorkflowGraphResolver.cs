using AgentBoard.Core.Models;
using AgentBoard.Workflow.Dsl;

namespace AgentBoard.Server.Services;

public sealed record WorkflowEntryAdapterSpec(
    string? Adapter,
    string? Model);

/// <summary>
/// 轻量工作流入口元数据投影（按 CompiledRecipeSha256 或文件指纹缓存，供探针与调度器零反序列化开销使用）。
/// </summary>
public sealed record WorkflowEntryMetadata(
    string CacheKey,
    string? EntryStepId,
    WorkflowStepKind? EntryStepKind,
    bool RequiresInPlace,
    IReadOnlyList<WorkflowEntryAdapterSpec> EntryAdapters,
    string? EntryResourceLock,
    bool EntryHasConditionalWhen);

public sealed record WorkflowGraphResolveResult(
    bool Succeeded,
    CompiledWorkflowGraph? Graph,
    bool FromColdRecipe,
    string? CompiledSha256,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics);

/// <summary>
/// 统一工作流图解析器：
/// - 若工单 HasWorkflowRecipe=true，按 TaskId 从独立冷表 TaskWorkflowRecipes 懒加载冻结 CompiledWorkflowGraph（严禁拿伪 WorkflowId 调 LoadAndCompile）；
/// - 否则按 WorkflowId 走三层 WorkflowLibraryStore.LoadAndCompile；
/// - 并按 CompiledRecipeSha256 缓存轻量入口元数据（RequiresInPlace / EntryAdapters / EntryResourceLock）。
/// </summary>
public interface IWorkflowGraphResolver
{
    WorkflowGraphResolveResult ResolveForTask(TaskItem task);
    WorkflowEntryMetadata? ResolveEntryMetadata(TaskItem task);
}
