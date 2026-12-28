using AgentBoard.Core.Enums;

namespace AgentBoard.Server.Services;

/// <summary>
/// 面向 UI / HTTP API / MCP 展示的已登记仓库摘要。
/// </summary>
public sealed class BoardRepositorySummary
{
    public string Id { get; init; } = string.Empty;
    public string Name { get; init; } = string.Empty;
    public string Path { get; init; } = string.Empty;
    public string BaseBranch { get; init; } = string.Empty;
    public string DataDirectory { get; init; } = string.Empty;
    public string WorktreeRoot { get; init; } = string.Empty;
    public bool Exists { get; init; }
    public bool IsGitRepository { get; init; }
    public Enum_VcsKind VcsKind { get; init; } = Enum_VcsKind.Directory;
    public Enum_WorkspaceIsolationMode WorkspaceIsolationMode { get; init; } = Enum_WorkspaceIsolationMode.Auto;
    public Enum_WorkspaceIsolationMode EffectiveIsolationMode { get; init; } = Enum_WorkspaceIsolationMode.Isolated;
    public string? IsolationModeReason { get; init; }
    public Enum_ScopeEnforcementMode ScopeEnforcement { get; init; } = Enum_ScopeEnforcementMode.EnforceWhenDeclared;
    public Enum_ReviewPolicy ReviewPolicy { get; init; } = Enum_ReviewPolicy.Agent;
    public Enum_WorkflowDraftApprovalPolicy WorkflowDraftApprovalPolicy { get; init; } = Enum_WorkflowDraftApprovalPolicy.AutoPromote;
    public bool AllowAgentSelfExpandScope { get; init; }
    public IReadOnlyList<string> DefaultAllowedScopes { get; init; } = [];
    public bool IsLoaded { get; init; }
    public bool IsActive { get; init; }
    public bool RequireWalkthroughByDefault { get; init; }
    public bool RequireParentAuditRound { get; init; } = true;
    public string? ConfiguredDefaultAdapter { get; init; }
    public string? ConfiguredDefaultModel { get; init; }
    public string EffectiveDefaultAdapter { get; init; } = string.Empty;
    public string EffectiveDefaultModel { get; init; } = string.Empty;
    public string? LoadError { get; init; }
    public int ActiveTaskCount { get; init; }
    public int RunningTaskCount { get; init; }
    public int MergeQueuedCount { get; init; }
    public long? ActiveMergeTaskId { get; init; }
    public int ActiveTestCount { get; init; }
    public bool QueuesPaused { get; init; }
    public DateTimeOffset AddedAtUtc { get; init; }
    public DateTimeOffset? LastOpenedAtUtc { get; init; }
}
