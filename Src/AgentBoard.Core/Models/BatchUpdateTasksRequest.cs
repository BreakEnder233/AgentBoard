using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

/// <summary>
/// 批量修改工单请求：仅非空字段会应用到目标工单，未改动的字段在各个工单内维持原样。
/// </summary>
public sealed class BatchUpdateTasksRequest
{
    public List<long> TaskIds { get; set; } = [];
    public int? Priority { get; set; }
    public Enum_ExecutionMode? ExecutionMode { get; set; }
    public string? WorkflowId { get; set; }
    public bool ClearWorkflowId { get; set; }
    public Dictionary<string, string>? WorkflowInputs { get; set; }
    public bool ClearWorkflowInputs { get; set; }
    public bool? AutoMerge { get; set; }
    public bool? RequireWalkthrough { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
    public bool UseDefaultModel { get; set; }
    public string? VerifyPreset { get; set; }
    public int? ReviewTimeoutSeconds { get; set; }
    public bool ClearReviewTimeoutSeconds { get; set; }
    public string? BaseBranchOverride { get; set; }
    public bool ClearBaseBranchOverride { get; set; }
    public long? ParentTaskId { get; set; }
    public bool ClearParentTaskId { get; set; }
    public List<long>? TagIds { get; set; }
    public List<long>? AddTagIds { get; set; }
    public List<long>? RemoveTagIds { get; set; }
    public List<long>? DependencyIds { get; set; }
    public List<long>? AddDependencyIds { get; set; }
    public List<long>? RemoveDependencyIds { get; set; }
    public List<string>? AllowedScopes { get; set; }
    public List<string>? ExcludedScopes { get; set; }
    public bool? PublishDrafts { get; set; }
}
