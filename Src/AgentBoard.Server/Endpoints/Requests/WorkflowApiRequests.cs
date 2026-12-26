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
