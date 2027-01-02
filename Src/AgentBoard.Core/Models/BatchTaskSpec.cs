using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class BatchTaskSpec
{
    public string TempKey { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public long? ParentTaskId { get; set; }
    public string? ParentTempKey { get; set; }
    public int Priority { get; set; } = BoardCoreConsts.DEFAULT_PRIORITY;
    public Enum_ExecutionMode? ExecutionMode { get; set; }
    public string? WorkflowId { get; set; }
    public Dictionary<string, string>? WorkflowInputs { get; set; }
    public JsonElement? WorkflowRecipe { get; set; }
    public bool? AutoMerge { get; set; }
    public bool? RequireWalkthrough { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
    public string? VerifyPreset { get; set; }
    public int? ReviewTimeoutSeconds { get; set; }
    public string? BaseBranchOverride { get; set; }
    public List<long> ExistingDependencyIds { get; set; } = [];
    public List<string> DependsOnTempKeys { get; set; } = [];
    public List<long> TagIds { get; set; } = [];
    public List<string> AttachmentIds { get; set; } = [];
    public List<string> AttachmentPaths { get; set; } = [];
    public List<string> ContextRefs { get; set; } = [];
    public List<string> ExcludedScopes { get; set; } = [];
    public List<string> AllowedScopes { get; set; } = [];
    public string? SharedContextContent { get; set; }
    public bool PublishImmediately { get; set; }
    public string? CreatorSessionId { get; set; }
    public string? CreatorAdapterName { get; set; }
    [JsonIgnore]
    public string? OrchestratorTokenHash { get; set; }
}
