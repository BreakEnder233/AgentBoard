using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Models;

public sealed class AdapterLaunchRequest
{
    public required TaskItem Task { get; init; }
    public required string SessionTitle { get; init; }
    public required string Prompt { get; init; }
    public required Enum_ExecutionMode ExecutionMode { get; init; }
    public string? RepositoryRoot { get; init; }
    public string? WorktreePath { get; init; }
    public string? ModelOverride { get; init; }
    public bool ReadOnlyMode { get; init; }
    public string? PromptTempDirectory { get; init; }
    public string? RepositoryId { get; init; }
    public string? ToolProfile { get; init; }
    public IReadOnlyList<string> Tags { get; init; } = [];

    /// <summary>
    /// 实际启动模型：优先使用步骤级 <see cref="ModelOverride"/>，未指定时回退到工单默认 <see cref="TaskItem.Model"/>。
    /// </summary>
    public string EffectiveModel => !string.IsNullOrWhiteSpace(ModelOverride)
        ? ModelOverride.Trim()
        : Task.Model;
}
