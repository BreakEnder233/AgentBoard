using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Configuration;

/// <summary>
/// 用户级配置中登记的单个仓库条目（支持 Git / SVN / Directory）。
/// </summary>
public sealed class RegisteredRepositoryEntry
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Path { get; set; } = string.Empty;
    public string? BaseBranch { get; set; }
    public string? DataDirectoryOverride { get; set; }
    public string? WorktreeRootOverride { get; set; }
    public bool? RequireWalkthrough { get; set; }
    public bool? RequireParentAuditRound { get; set; }
    public Enum_VcsKind? VcsKind { get; set; }
    public Enum_ScopeEnforcementMode? ScopeEnforcement { get; set; }
    public Enum_ReviewPolicy? ReviewPolicy { get; set; }
    public Enum_WorkflowDraftApprovalPolicy? WorkflowDraftApprovalPolicy { get; set; }
    public bool? AllowAgentSelfExpandScope { get; set; }
    public List<string>? DefaultAllowedScopes { get; set; }
    public Enum_WorkspaceIsolationMode? WorkspaceIsolationMode { get; set; }
    public string? DefaultAdapter { get; set; }
    public string? DefaultModel { get; set; }
    public DateTimeOffset AddedAtUtc { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset? LastOpenedAtUtc { get; set; }
}
