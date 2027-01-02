using System.Text.Json;

namespace AgentBoard.Server.Endpoints.Requests;

public sealed class SimulateWorkflowApiRequest
{
    public string? WorkflowId { get; set; }
    public string? YamlContent { get; set; }
    public string? Layer { get; set; }
    public string? Scope { get; set; }
    public string? Carrier { get; set; }
    public Dictionary<string, string>? Inputs { get; set; }
    public JsonElement? ScriptedOutcomes { get; set; }
}

public sealed class ValidateWorkflowApiRequest
{
    public string? WorkflowId { get; set; }
    public string? YamlContent { get; set; }
    public string? Layer { get; set; }
    public string? Scope { get; set; }
}

public sealed class ValidateRecipeApiRequest
{
    public string? RecipeJson { get; set; }
    public JsonElement? Recipe { get; set; }
    public JsonElement? Batch { get; set; }
    public List<string>? AllowedScopes { get; set; }
    public List<long>? TagIds { get; set; }
    public string? VerifyPreset { get; set; }
    public bool? AllowUnapprovedDrafts { get; set; }
    public Dictionary<string, string>? InlineDrafts { get; set; }
}

public sealed class ParseWorkflowApiRequest
{
    public string? YamlContent { get; set; }
    public string? WorkflowId { get; set; }
    public string? Layer { get; set; }
    public string? Scope { get; set; }
}

public sealed class SerializeWorkflowApiRequest
{
    public JsonElement? Definition { get; set; }
    public string? WorkflowId { get; set; }
    public string? Layer { get; set; }
    public string? Scope { get; set; }
}

public sealed class SaveWorkflowApiRequest
{
    public string WorkflowId { get; set; } = string.Empty;
    public string YamlContent { get; set; } = string.Empty;
    public string? Scope { get; set; }
    public string? Layer { get; set; }
    public long? TaskId { get; set; }
    public bool? TrustCommandVerify { get; set; }
    public string? ExpectedSourceSha256 { get; set; }
}

public sealed class StartSessionLocalWorkflowApiRequest
{
    public string WorkflowId { get; set; } = string.Empty;
    public Dictionary<string, string>? Inputs { get; set; }
    public string? SessionId { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
}

public sealed class AdvanceSessionLocalWorkflowApiRequest
{
    public string StepToken { get; set; } = string.Empty;
    public string? StepId { get; set; }
    public bool? Succeeded { get; set; }
    public string? BranchName { get; set; }
    public string? Verdict { get; set; }
    public string? Summary { get; set; }
    public string? Output { get; set; }
    public string? ArtifactPath { get; set; }
    public Dictionary<string, string>? Artifacts { get; set; }
    public Dictionary<string, string>? Fields { get; set; }
    public string? Error { get; set; }
    public string? SessionId { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
    public string? ReworkCauseKind { get; set; }
    public string? ReworkCauseNote { get; set; }
    public string? FaultKind { get; set; }
}

public sealed class ResolveWorkflowApprovalApiRequest
{
    public bool Approved { get; set; }
    public string ApprovalNonce { get; set; } = string.Empty;
    public string? Note { get; set; }
    public List<string>? ApprovedScopes { get; set; }
    public long? ExpectedTaskRevision { get; set; }
    public string? ReworkCauseKind { get; set; }
    public string? ReworkCauseNote { get; set; }
    public string? FaultKind { get; set; }
}

public sealed class ResolveWorkflowEscalationApiRequest
{
    public string Decision { get; set; } = "approve";
    public string? Note { get; set; }
    public bool? AutoApprovePreDeliveryApproval { get; set; }
    public long? ExpectedTaskRevision { get; set; }
    public long? IfRevision { get; set; }
}

public sealed class UpdateLessonLifecycleApiRequest
{
    public string? Action { get; set; }
    public string? Status { get; set; }
    public string? PromotedTargetRef { get; set; }
    public string? TargetRef { get; set; }
}

public sealed class CancelWorkflowRunApiRequest
{
    public string? Reason { get; set; }
}

public sealed class SubmitWorkflowDraftApiRequest
{
    public string? AssetKind { get; set; }
    public string BareId { get; set; } = string.Empty;
    public string ContentText { get; set; } = string.Empty;
    public long? SourceTaskId { get; set; }
    public string? SourceRunId { get; set; }
}

public sealed class ApproveWorkflowDraftTrialApiRequest
{
    public string ExpectedContentSha256 { get; set; } = string.Empty;
    public string? ApprovedBy { get; set; }
    public string? ApprovalSource { get; set; }
}

public sealed class PromoteWorkflowDraftApiRequest
{
    public string ExpectedContentSha256 { get; set; } = string.Empty;
    public string? TargetLayer { get; set; }
    public string? ApprovedBy { get; set; }
    public string? ApprovalSource { get; set; }
}

public sealed class RejectWorkflowDraftApiRequest
{
    public string? RejectedBy { get; set; }
    public string? ApprovalSource { get; set; }
}

public sealed class WorkflowDraftRefApiDto
{
    public string DraftId { get; set; } = string.Empty;
    public string Sha256 { get; set; } = string.Empty;
}

public sealed class SpliceWorkflowRunApiRequest
{
    public int? ExpectedGraphVersion { get; set; }
    public int? IfGraphVersion { get; set; }
    public long? ExpectedTaskRevision { get; set; }
    public long? IfRevision { get; set; }
    public string? Op { get; set; }
    public string? Operation { get; set; }
    public string? AnchorStepId { get; set; }
    public string? AnchorStep { get; set; }
    public string? AnchorExit { get; set; }
    public string? Exit { get; set; }
    public string? AnchorBranch { get; set; }
    public string? Branch { get; set; }
    public string? BrickRef { get; set; }
    public string? Brick { get; set; }
    public WorkflowDraftRefApiDto? DraftRef { get; set; }
    public Dictionary<string, string>? With { get; set; }
    public Dictionary<string, string>? Exits { get; set; }
    public string? Reason { get; set; }
    public string? IdempotencyKey { get; set; }
    public string? Actor { get; set; }
}

public sealed class RetryWorkflowStepApiRequest
{
    public string? StepId { get; set; }
    public string? Reason { get; set; }
    public long? ExpectedTaskRevision { get; set; }
    public long? IfRevision { get; set; }
}

public sealed class ResolveWorkflowApprovalByOrchestratorApiRequest
{
    public bool Approved { get; set; }
    public string? Note { get; set; }
    public List<string>? ApprovedScopes { get; set; }
    public long? ExpectedTaskRevision { get; set; }
    public long? IfRevision { get; set; }
}

public sealed class SteerDelegationApiRequest
{
    public string? Message { get; set; }
    public string? Summary { get; set; }
    public string? Output { get; set; }
    public bool? Live { get; set; }
    public string? Actor { get; set; }
}
