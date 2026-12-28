using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;

namespace AgentBoard.Server.Endpoints.Requests;

public sealed class AddRepositoryApiRequest
{
    public string Path { get; set; } = string.Empty;
    public string? Name { get; set; }
    public string? BaseBranch { get; set; }
    public bool CreateDirectory { get; set; }
    public bool InitializeGit { get; set; }
    public bool CreateInitialCommit { get; set; } = true;
    public bool Activate { get; set; } = true;
    public bool? RequireWalkthrough { get; set; }
    public bool? RequireParentAuditRound { get; set; }
    public Enum_VcsKind? VcsKind { get; set; }
    public Enum_WorkspaceIsolationMode? WorkspaceIsolationMode { get; set; }
    public Enum_ScopeEnforcementMode? ScopeEnforcement { get; set; }
    public Enum_ReviewPolicy? ReviewPolicy { get; set; }
    public Enum_WorkflowDraftApprovalPolicy? WorkflowDraftApprovalPolicy { get; set; }
    public bool? AllowAgentSelfExpandScope { get; set; }
    public List<string>? DefaultAllowedScopes { get; set; }
    public string? DefaultAdapter { get; set; }
    public string? DefaultModel { get; set; }
}

public sealed class UpdateRepositorySettingsApiRequest
{
    public bool? RequireWalkthrough { get; set; }
    public bool? RequireParentAuditRound { get; set; }
    public string? Name { get; set; }
    public string? BaseBranch { get; set; }
    public Enum_VcsKind? VcsKind { get; set; }
    public Enum_WorkspaceIsolationMode? WorkspaceIsolationMode { get; set; }
    public Enum_ScopeEnforcementMode? ScopeEnforcement { get; set; }
    public Enum_ReviewPolicy? ReviewPolicy { get; set; }
    public Enum_WorkflowDraftApprovalPolicy? WorkflowDraftApprovalPolicy { get; set; }
    public bool? AllowAgentSelfExpandScope { get; set; }
    public List<string>? DefaultAllowedScopes { get; set; }
    public string? DefaultAdapter { get; set; }
    public string? DefaultModel { get; set; }
}

public sealed class SwitchActiveRepositoryApiRequest
{
    public string RepoId { get; set; } = string.Empty;
}

public sealed class UpdateUserConfigApiRequest
{
    public string? DefaultAdapter { get; set; }
    public string? DefaultModel { get; set; }
    public UserModelTiersPatch? ModelTiers { get; set; }
    public string? DefaultWorktreeRoot { get; set; }
    public string? ServerHost { get; set; }
    public int? ServerPort { get; set; }
    public string? UpdateFeedUrl { get; set; }
    public bool? NotifyOnHumanActionReady { get; set; }
}

public sealed class CreateDirectoryApiRequest
{
    public string ParentPath { get; set; } = string.Empty;
    public string FolderName { get; set; } = string.Empty;
}
