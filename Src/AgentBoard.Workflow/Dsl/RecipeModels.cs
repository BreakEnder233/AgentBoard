using System.Text.Json.Serialization;

namespace AgentBoard.Workflow.Dsl;

public enum WorkflowRecipeMode
{
    Chain = 0,
    Extend = 1
}

public enum WorkflowRecipePatchOp
{
    InsertAfter = 0,
    InsertBefore = 1,
    Replace = 2
}

public sealed class WorkflowRecipeDraftRef
{
    public string DraftId { get; set; } = string.Empty;
    public string Sha256 { get; set; } = string.Empty;
}

public sealed class WorkflowRecipeOnExitRetrySpec
{
    public string Exit { get; set; } = string.Empty;
    public string FixPrompt { get; set; } = string.Empty;
    public string? FixModel { get; set; }
    public string? FixAdapter { get; set; }
    public string ReverifyFromStage { get; set; } = string.Empty;
    public int MaxRetries { get; set; } = 1;
}

public sealed class WorkflowRecipeStageSpec
{
    public string Id { get; set; } = string.Empty;
    public string? Title { get; set; }
    public string? Description { get; set; }

    // Subflow / Brick reference fields
    public string? Uses { get; set; }
    public WorkflowRecipeDraftRef? DraftRef { get; set; }
    public Dictionary<string, string>? With { get; set; }
    public Dictionary<string, string>? Exits { get; set; }
    public WorkflowRecipeOnExitRetrySpec? OnExitRetry { get; set; }

    // Inline step fields
    public string? Kind { get; set; }
    public string? When { get; set; }
    public string? Workspace { get; set; }
    public string? Session { get; set; }
    public string? SessionKey { get; set; }
    public int? MaxSlotReuseTurns { get; set; }
    public string? SessionLocalFallback { get; set; }
    public string? Adapter { get; set; }
    public string? Model { get; set; }
    public string? EvidenceKind { get; set; }
    public string? GovernanceBridge { get; set; }
    public string? GovernanceBridgeEnabled { get; set; }
    public bool PreserveProposedScopes { get; set; }
    public string? Prompt { get; set; }
    public List<string>? Skills { get; set; }
    public WorkflowKnowledgeSpec? Knowledge { get; set; }
    public List<WorkflowArtifactSpec>? Outputs { get; set; }
    public WorkflowExitConditionsSpec? ExitConditions { get; set; }
    public string? Checkpoint { get; set; }
    public string? CheckpointLabel { get; set; }
    [JsonConverter(typeof(FlexibleScalarToStringJsonConverter))]
    public string? IncludeDiff { get; set; }
    public int? DiffMaxBytes { get; set; }
    public string? ResourceLock { get; set; }
    public bool StartsNewRound { get; set; }

    // Verify / Deliver / Approval inline fields
    public string? Mode { get; set; }
    public string? VerifyMode { get; set; }
    public string? VerifyPreset { get; set; }
    public string? TestTarget { get; set; }
    public string? Filter { get; set; }
    public string? Command { get; set; }
    public string? Executable { get; set; }
    public List<string>? Args { get; set; }
    public string? WorkingDirectory { get; set; }
    public int? TimeoutSeconds { get; set; }
    public bool? RequireCleanCandidate { get; set; }
    public string? CheckPreset { get; set; }
    public WorkflowCheckSpec? Check { get; set; }
    public string? Match { get; set; }
    public List<WorkflowCheckItemSpec>? Checks { get; set; }
    public string? OnPass { get; set; }
    public string? OnFail { get; set; }

    [JsonIgnore]
    public int? MaxIterations { get; set; }
    [JsonIgnore]
    public string? MaxIterationsTemplate { get; set; }

    [JsonInclude]
    [JsonPropertyName("maxIterations")]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonConverter(typeof(FlexibleIntOrTemplateJsonConverter))]
    internal FlexibleIntOrTemplate? MaxIterationsJson
    {
        get => !string.IsNullOrWhiteSpace(MaxIterationsTemplate)
            ? FlexibleIntOrTemplate.FromTemplate(MaxIterationsTemplate)
            : (MaxIterations.HasValue ? FlexibleIntOrTemplate.FromInt(MaxIterations.Value) : null);
        set
        {
            if (!value.HasValue)
            {
                MaxIterations = null;
                MaxIterationsTemplate = null;
            }
            else if (value.Value.IntValue.HasValue)
            {
                MaxIterations = value.Value.IntValue.Value;
                MaxIterationsTemplate = null;
            }
            else
            {
                MaxIterations = null;
                MaxIterationsTemplate = value.Value.TemplateValue;
            }
        }
    }

    public string? OnMaxIterations { get; set; }

    [JsonIgnore]
    public bool AutoConvergeAtMaxIterations { get; set; }
    [JsonIgnore]
    public string? AutoConvergeAtMaxIterationsTemplate { get; set; }

    [JsonInclude]
    [JsonPropertyName("autoConvergeAtMaxIterations")]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonConverter(typeof(FlexibleBoolOrTemplateJsonConverter))]
    internal FlexibleBoolOrTemplate? AutoConvergeAtMaxIterationsJson
    {
        get => !string.IsNullOrWhiteSpace(AutoConvergeAtMaxIterationsTemplate)
            ? FlexibleBoolOrTemplate.FromTemplate(AutoConvergeAtMaxIterationsTemplate)
            : (AutoConvergeAtMaxIterations ? FlexibleBoolOrTemplate.FromBool(true) : null);
        set
        {
            if (!value.HasValue)
            {
                AutoConvergeAtMaxIterations = false;
                AutoConvergeAtMaxIterationsTemplate = null;
            }
            else if (value.Value.BoolValue.HasValue)
            {
                AutoConvergeAtMaxIterations = value.Value.BoolValue.Value;
                AutoConvergeAtMaxIterationsTemplate = null;
            }
            else
            {
                AutoConvergeAtMaxIterations = false;
                AutoConvergeAtMaxIterationsTemplate = value.Value.TemplateValue;
            }
        }
    }

    [JsonIgnore]
    public bool SkipPassedBranches { get; set; }
    [JsonIgnore]
    public string? SkipPassedBranchesTemplate { get; set; }

    [JsonInclude]
    [JsonPropertyName("skipPassedBranches")]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonConverter(typeof(FlexibleBoolOrTemplateJsonConverter))]
    internal FlexibleBoolOrTemplate? SkipPassedBranchesJson
    {
        get => !string.IsNullOrWhiteSpace(SkipPassedBranchesTemplate)
            ? FlexibleBoolOrTemplate.FromTemplate(SkipPassedBranchesTemplate)
            : (SkipPassedBranches ? FlexibleBoolOrTemplate.FromBool(true) : null);
        set
        {
            if (!value.HasValue)
            {
                SkipPassedBranches = false;
                SkipPassedBranchesTemplate = null;
            }
            else if (value.Value.BoolValue.HasValue)
            {
                SkipPassedBranches = value.Value.BoolValue.Value;
                SkipPassedBranchesTemplate = null;
            }
            else
            {
                SkipPassedBranches = false;
                SkipPassedBranchesTemplate = value.Value.TemplateValue;
            }
        }
    }

    // Approval fields
    public List<string>? ArtifactPaths { get; set; }
    public string? OnApprove { get; set; }
    public string? OnReject { get; set; }
    public bool RequireNoteOnReject { get; set; }

    // Deliver fields
    public string? DeliverMode { get; set; }
    public string? TargetBranch { get; set; }
    public bool? PushBranch { get; set; }
    public string? RemoteBranch { get; set; }
    public string? SummaryTemplate { get; set; }
    public string? WalkthroughPath { get; set; }
    public string? OnMergeFail { get; set; }
}

public sealed class WorkflowRecipePatchSpec
{
    public string Op { get; set; } = string.Empty;
    public string AnchorStepId { get; set; } = string.Empty;
    public string? AnchorExit { get; set; }
    public string? AnchorBranch { get; set; }
    public WorkflowRecipeStageSpec? Stage { get; set; }
}

public sealed class WorkflowRecipeDefaultsSpec
{
    public string? Adapter { get; set; }
    public string? Model { get; set; }
    public string? Workspace { get; set; }
    public string? Session { get; set; }
    public string? SessionLocalFallback { get; set; }
    public int? MaxSlotReuseTurns { get; set; }
    public string? VerifyPreset { get; set; }
    public List<string>? Skills { get; set; }
    public WorkflowKnowledgeSpec? Knowledge { get; set; }
}

public sealed class WorkflowRecipeSpec
{
    public int SchemaVersion { get; set; } = 1;
    public string? Id { get; set; }
    public string? Name { get; set; }
    public string? Description { get; set; }
    public string Mode { get; set; } = "chain";
    public int? MaxTotalSteps { get; set; }
    public WorkflowContextPrefixSpec? ContextPrefix { get; set; }
    public WorkflowBudgetsSpec? Budgets { get; set; }
    public WorkflowRecipeDefaultsSpec? Defaults { get; set; }
    public Dictionary<string, string>? Inputs { get; set; }

    // mode: chain
    public List<WorkflowRecipeStageSpec> Stages { get; set; } = [];

    // mode: extend
    public string? Extends { get; set; }
    public Dictionary<string, string>? OverrideInputs { get; set; }
    public List<WorkflowRecipePatchSpec> Patches { get; set; } = [];
}

public sealed record WorkflowRecipeDraftResolution(
    bool Approved,
    WorkflowSourceDocument? Document,
    string? ErrorCode = null,
    string? ErrorMessage = null);

public interface IWorkflowRecipeDraftResolver
{
    WorkflowRecipeDraftResolution ResolveApprovedDraft(WorkflowRecipeDraftRef draftRef);
}

public sealed record RecipeCompileResult(
    bool Succeeded,
    WorkflowDefinition? Definition,
    CompiledWorkflowGraph? Graph,
    string? CanonicalRecipeJson,
    string? CompiledGraphJson,
    string? CompiledSha256,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics);
