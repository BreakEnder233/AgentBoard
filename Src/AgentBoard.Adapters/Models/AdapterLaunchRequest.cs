using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Models;

public sealed class AdapterLaunchRequest
{
    private Enum_ReadOnlyModeKind? _explicitReadOnlyModeKind;
    private bool? _legacyReadOnlyMode;

    public required TaskItem Task { get; init; }
    public required string SessionTitle { get; init; }
    public required string Prompt { get; init; }
    public required Enum_ExecutionMode ExecutionMode { get; init; }
    public string? RepositoryRoot { get; init; }
    public string? WorktreePath { get; init; }
    public string? ModelOverride { get; init; }

    /// <summary>
    /// 两级只读语义：区分严格禁网只读（StrictNoNetwork）与需要调用 agentboard CLI 联网的交互只读（InteractiveCli）。
    /// </summary>
    public Enum_ReadOnlyModeKind ReadOnlyModeKind
    {
        get => _explicitReadOnlyModeKind
            ?? (_legacyReadOnlyMode == true ? Enum_ReadOnlyModeKind.StrictNoNetwork : Enum_ReadOnlyModeKind.None);
        init => _explicitReadOnlyModeKind = value;
    }

    /// <summary>
    /// 向后兼容只读布尔映射：写入 <c>true</c> 时默认映射为 <see cref="Enum_ReadOnlyModeKind.StrictNoNetwork"/>。
    /// </summary>
    public bool ReadOnlyMode
    {
        get => ReadOnlyModeKind != Enum_ReadOnlyModeKind.None;
        init => _legacyReadOnlyMode = value;
    }

    public string? PromptTempDirectory { get; init; }
    public string? RepositoryId { get; init; }
    public string? ToolProfile { get; init; }
    public string? ServerUrl { get; init; }
    public IReadOnlyList<string> Tags { get; init; } = [];

    /// <summary>
    /// 实际启动模型：优先使用步骤级 <see cref="ModelOverride"/>，未指定时回退到工单默认 <see cref="TaskItem.Model"/>。
    /// </summary>
    public string EffectiveModel => !string.IsNullOrWhiteSpace(ModelOverride)
        ? ModelOverride.Trim()
        : Task.Model;
}
