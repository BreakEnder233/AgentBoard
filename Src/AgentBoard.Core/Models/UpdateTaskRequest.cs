using System.Text.Json;
using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class UpdateTaskRequest
{
    public string? Title { get; set; }
    public string? Description { get; set; }
    public long? ParentTaskId { get; set; }
    public bool ClearParentTaskId { get; set; }
    public int? Priority { get; set; }
    public Enum_ExecutionMode? ExecutionMode { get; set; }
    public string? WorkflowId { get; set; }
    public bool ClearWorkflowId { get; set; }
    public Dictionary<string, string>? WorkflowInputs { get; set; }
    public bool ClearWorkflowInputs { get; set; }
    public JsonElement? WorkflowRecipe { get; set; }
    public bool ClearWorkflowRecipe { get; set; }
    public bool? AutoMerge { get; set; }
    public bool? RequireWalkthrough { get; set; }
    public string? WalkthroughDocPath { get; set; }
    public bool ClearWalkthroughDocPath { get; set; }
    public string? PlanDocPath { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
    public bool UseDefaultModel { get; set; }
    public string? VerifyPreset { get; set; }
    public int? ReviewTimeoutSeconds { get; set; }
    public bool ClearReviewTimeoutSeconds { get; set; }
    public string? BaseBranchOverride { get; set; }
    public bool ClearBaseBranchOverride { get; set; }
    public List<long>? DependencyIds { get; set; }
    public List<long>? TagIds { get; set; }
    public List<string>? AttachmentIds { get; set; }
    public List<string>? AddAttachmentPaths { get; set; }
    public List<string>? RemoveAttachmentIds { get; set; }
    public List<string>? ContextRefs { get; set; }
    public List<string>? ExcludedScopes { get; set; }
    public List<string>? AllowedScopes { get; set; }
    public string? SharedContextContent { get; set; }
    public long? ExpectedRevision { get; set; }
}
