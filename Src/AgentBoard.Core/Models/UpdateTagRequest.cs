namespace AgentBoard.Core.Models;

public sealed class UpdateTagRequest
{
    public string? Name { get; set; }
    public long? ParentId { get; set; }
    public bool ClearParentId { get; set; }
    public string? Color { get; set; }
    public string? Description { get; set; }
    public string? DefaultModel { get; set; }
    public bool ClearDefaultModel { get; set; }
    public string? DefaultVerifyPreset { get; set; }
    public bool ClearDefaultVerifyPreset { get; set; }
    public bool? DefaultRequireWalkthrough { get; set; }
    public bool ClearDefaultRequireWalkthrough { get; set; }
    public string? DefaultWorkflowId { get; set; }
    public bool ClearDefaultWorkflowId { get; set; }
    public Dictionary<string, string>? DefaultWorkflowInputs { get; set; }
    public bool ClearDefaultWorkflowInputs { get; set; }
    public string? PromptHint { get; set; }
    public bool ClearPromptHint { get; set; }
    public int? SortOrder { get; set; }
}
