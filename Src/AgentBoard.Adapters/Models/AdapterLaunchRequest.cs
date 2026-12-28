using System.Diagnostics.CodeAnalysis;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Models;

public sealed class AdapterLaunchRequest
{
    private Enum_ReadOnlyModeKind? _explicitReadOnlyModeKind;
    private bool? _legacyReadOnlyMode;
    private TaskItem? _task;

    /// <summary>
    /// 会话归属载体类型（默认 <see cref="LaunchOwnerKind.Task"/> 保持向后兼容）。
    /// </summary>
    public LaunchOwnerKind OwnerKind { get; init; } = LaunchOwnerKind.Task;

    /// <summary>
    /// 工单上下文（Task 模式必填；Delegation 模式可省略或显式传 null）。
    /// 保留非空 getter 签名并标注 <see cref="AllowNullAttribute"/> 以兼容旧调用直接访问 <c>request.Task.Id</c>，
    /// 同时允许 Delegation 启动请求不构造伪造 <see cref="TaskItem"/>。
    /// </summary>
    [AllowNull]
    public TaskItem Task
    {
        get => _task!;
        init => _task = value;
    }

    /// <summary>
    /// Delegated（wfd_*）只读托管委派启动上下文；仅在 <see cref="OwnerKind"/> 为 <see cref="LaunchOwnerKind.Delegation"/> 时使用。
    /// </summary>
    public DelegationLaunchContext? Delegation { get; init; }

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

    public bool IsDelegation => OwnerKind == LaunchOwnerKind.Delegation;

    /// <summary>
    /// 实际启动模型：优先使用步骤级 <see cref="ModelOverride"/>，未指定时回退到工单默认 <see cref="TaskItem.Model"/>。
    /// </summary>
    public string EffectiveModel => !string.IsNullOrWhiteSpace(ModelOverride)
        ? ModelOverride.Trim()
        : (_task?.Model ?? string.Empty);

    public string? EffectiveRepositoryId => !string.IsNullOrWhiteSpace(RepositoryId)
        ? RepositoryId.Trim()
        : (!string.IsNullOrWhiteSpace(Delegation?.RepoId) ? Delegation.RepoId.Trim() : null);

    public string? EffectiveWorkingDirectory =>
        !string.IsNullOrWhiteSpace(Delegation?.WorkingDirectory)
            ? Delegation.WorkingDirectory.Trim()
            : (!string.IsNullOrWhiteSpace(WorktreePath) ? WorktreePath.Trim() : RepositoryRoot?.Trim());

    public DelegationLaunchContext RequireDelegationContext()
    {
        if (Delegation is null || string.IsNullOrWhiteSpace(Delegation.RunId))
        {
            throw new InvalidOperationException("Delegation 启动请求必须提供包含有效 RunId 的 DelegationLaunchContext。");
        }

        return Delegation;
    }

    public TaskItem RequireTask()
    {
        if (_task is null)
        {
            throw new InvalidOperationException("Task 启动请求必须提供非空的 Task。");
        }

        return _task;
    }
}
