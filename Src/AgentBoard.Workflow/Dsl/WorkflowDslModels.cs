using System.Globalization;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Text.RegularExpressions;
using YamlDotNet.Serialization;

namespace AgentBoard.Workflow.Dsl;

/// <summary>
/// 内部二态标量代理：用于 JSON 侧同时兼容整数字面量（3）与模板字符串（"{{inputs.maxReviewRounds}}"），
/// 同时保持 C# 属性 MaxIterations 为 int? 零破坏兼容。
/// </summary>
internal readonly record struct FlexibleIntOrTemplate(int? IntValue, string? TemplateValue)
{
    public static FlexibleIntOrTemplate FromInt(int value) => new(value, null);
    public static FlexibleIntOrTemplate FromTemplate(string template) => new(null, template);
}

internal sealed class FlexibleIntOrTemplateJsonConverter : JsonConverter<FlexibleIntOrTemplate?>
{
    public override FlexibleIntOrTemplate? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        switch (reader.TokenType)
        {
            case JsonTokenType.Null:
                return null;
            case JsonTokenType.Number:
                if (reader.TryGetInt32(out int numVal))
                {
                    return FlexibleIntOrTemplate.FromInt(numVal);
                }
                throw new JsonException("maxIterations 数值必须为 32 位整数。");
            case JsonTokenType.String:
                string? raw = reader.GetString();
                if (string.IsNullOrWhiteSpace(raw))
                {
                    return null;
                }
                string trimmed = raw.Trim();
                if (int.TryParse(trimmed, NumberStyles.Integer, CultureInfo.InvariantCulture, out int parsed))
                {
                    return FlexibleIntOrTemplate.FromInt(parsed);
                }
                return FlexibleIntOrTemplate.FromTemplate(trimmed);
            default:
                throw new JsonException($"无法将 JSON 标记 {reader.TokenType} 转换为整数或模板字符串。");
        }
    }

    public override void Write(Utf8JsonWriter writer, FlexibleIntOrTemplate? value, JsonSerializerOptions options)
    {
        if (!value.HasValue)
        {
            writer.WriteNullValue();
            return;
        }

        if (!string.IsNullOrWhiteSpace(value.Value.TemplateValue))
        {
            writer.WriteStringValue(value.Value.TemplateValue);
        }
        else if (value.Value.IntValue.HasValue)
        {
            writer.WriteNumberValue(value.Value.IntValue.Value);
        }
        else
        {
            writer.WriteNullValue();
        }
    }
}

/// <summary>
/// 内部二态布尔代理：用于 JSON 侧同时兼容布尔字面量（true/false）与模板字符串（"{{inputs.*}}"）。
/// </summary>
internal readonly record struct FlexibleBoolOrTemplate(bool? BoolValue, string? TemplateValue)
{
    public static FlexibleBoolOrTemplate FromBool(bool value) => new(value, null);
    public static FlexibleBoolOrTemplate FromTemplate(string template) => new(null, template);
}

internal sealed class FlexibleBoolOrTemplateJsonConverter : JsonConverter<FlexibleBoolOrTemplate?>
{
    public override FlexibleBoolOrTemplate? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        switch (reader.TokenType)
        {
            case JsonTokenType.Null:
                return null;
            case JsonTokenType.True:
                return FlexibleBoolOrTemplate.FromBool(true);
            case JsonTokenType.False:
                return FlexibleBoolOrTemplate.FromBool(false);
            case JsonTokenType.String:
                string? raw = reader.GetString();
                if (string.IsNullOrWhiteSpace(raw))
                {
                    return null;
                }
                string trimmed = raw.Trim();
                if (bool.TryParse(trimmed, out bool parsed))
                {
                    return FlexibleBoolOrTemplate.FromBool(parsed);
                }
                return FlexibleBoolOrTemplate.FromTemplate(trimmed);
            default:
                throw new JsonException($"无法将 JSON 标记 {reader.TokenType} 转换为布尔值或模板字符串。");
        }
    }

    public override void Write(Utf8JsonWriter writer, FlexibleBoolOrTemplate? value, JsonSerializerOptions options)
    {
        if (!value.HasValue)
        {
            writer.WriteNullValue();
            return;
        }

        if (!string.IsNullOrWhiteSpace(value.Value.TemplateValue))
        {
            writer.WriteStringValue(value.Value.TemplateValue);
        }
        else if (value.Value.BoolValue.HasValue)
        {
            writer.WriteBooleanValue(value.Value.BoolValue.Value);
        }
        else
        {
            writer.WriteNullValue();
        }
    }
}

/// <summary>
/// 宽松标量转字符串 JSON 转换器：兼容 JSON 数字、布尔值与字符串（如 budgets.maxTotalTokens: 100000 或 "{{inputs.maxTokens}}"）。
/// </summary>
public sealed class FlexibleScalarToStringJsonConverter : JsonConverter<string?>
{
    public override string? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        return reader.TokenType switch
        {
            JsonTokenType.Null => null,
            JsonTokenType.String => reader.GetString(),
            JsonTokenType.True => "true",
            JsonTokenType.False => "false",
            JsonTokenType.Number => ReadNumberAsString(ref reader),
            _ => throw new JsonException($"无法将 JSON 标记 {reader.TokenType} 转换为标量字符串。")
        };
    }

    public override void Write(Utf8JsonWriter writer, string? value, JsonSerializerOptions options)
    {
        if (value is null)
        {
            writer.WriteNullValue();
        }
        else
        {
            writer.WriteStringValue(value);
        }
    }

    private static string ReadNumberAsString(ref Utf8JsonReader reader)
    {
        if (reader.TryGetInt64(out long longVal))
        {
            return longVal.ToString(CultureInfo.InvariantCulture);
        }

        if (reader.TryGetDecimal(out decimal decVal))
        {
            return decVal.ToString(CultureInfo.InvariantCulture);
        }

        return reader.GetDouble().ToString("G17", CultureInfo.InvariantCulture);
    }
}

public static partial class WorkflowLimits
{
    public const int MaxYamlBytes = 256 * 1024;
    public const int MaxCheckArtifactBytes = 2 * 1024 * 1024;
    public const int MaxYamlEvents = 20_000;
    public const int MaxYamlNestingDepth = 32;
    public const int DefaultMaxTotalSteps = 50;
    public const int MaxAllowedTotalSteps = 1000;
    public const int MaxSubflowDepth = 5;
    public const int MinMaxIterations = 1;
    public const int MaxMaxIterations = 50;
    public const int DefaultMaxSlotReuseTurns = 4;
    public const int MinMaxSlotReuseTurns = 1;
    public const int MaxMaxSlotReuseTurns = 12;
    public const int DefaultMaxExitConditionRejections = 3;
    public const int MinMaxExitConditionRejections = 1;
    public const int MaxMaxExitConditionRejections = 10;
    public const int MaxSkillBytes = 32 * 1024;
    public const int MaxStepSkillsTotalBytes = 64 * 1024;
    public const int MaxSkillsPerStep = 8;
    public const int MaxParallelBranches = 6;
    public const int DefaultContextPrefixMaxBytes = 6144;
    public const int MinContextPrefixMaxBytes = 256;
    public const int MaxContextPrefixMaxBytes = 32768;
    public const int MaxContextPrefixFiles = 5;
    public const int DefaultDiffMaxBytes = 16384;
    public const int MinDiffMaxBytes = 1024;
    public const int MaxDiffMaxBytes = 65536;
    public const int DefaultKnowledgeMaxItems = 5;
    public const int MaxKnowledgeMaxItems = 20;
    public const int DefaultKnowledgeMaxBytes = 2048;
    public const int MinKnowledgeMaxBytes = 256;
    public const int MaxKnowledgeMaxBytes = 16 * 1024;
    public const int DefaultPinnedKnowledgeItemMaxBytes = 240;
    public const int DefaultSearchKnowledgeItemMaxBytes = 320;

    [GeneratedRegex("^[a-z0-9][a-z0-9/_-]{0,95}$", RegexOptions.Compiled | RegexOptions.CultureInvariant)]
    public static partial Regex BareWorkflowIdRegex();

    [GeneratedRegex("^[a-zA-Z0-9][a-zA-Z0-9._-]{0,95}$", RegexOptions.Compiled | RegexOptions.CultureInvariant)]
    public static partial Regex BareSkillIdRegex();

    [GeneratedRegex("^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$", RegexOptions.Compiled | RegexOptions.CultureInvariant)]
    public static partial Regex StepIdRegex();

    public static bool IsValidBareSkillId(string? id)
    {
        if (string.IsNullOrWhiteSpace(id))
        {
            return false;
        }

        if (!BareSkillIdRegex().IsMatch(id))
        {
            return false;
        }

        if (id.Contains("..", StringComparison.Ordinal) || id.Contains('/') || id.Contains('\\'))
        {
            return false;
        }

        return true;
    }

    public static bool IsValidBareWorkflowId(string? id)
    {
        if (string.IsNullOrWhiteSpace(id))
        {
            return false;
        }

        if (!BareWorkflowIdRegex().IsMatch(id))
        {
            return false;
        }

        if (id.StartsWith('/') || id.EndsWith('/') || id.Contains("//", StringComparison.Ordinal) || id.Contains("..", StringComparison.Ordinal))
        {
            return false;
        }

        return true;
    }

    public static bool IsValidStepId(string? stepId)
    {
        return !string.IsNullOrWhiteSpace(stepId) && StepIdRegex().IsMatch(stepId);
    }
}

public static class WorkflowTargets
{
    public const string Escalate = "$escalate";
    public const string Fail = "$fail";

    public static bool IsBuiltinTerminal(string? target)
    {
        return string.Equals(target, Escalate, StringComparison.Ordinal)
            || string.Equals(target, Fail, StringComparison.Ordinal);
    }
}

public enum WorkflowKind
{
    Workflow = 0,
    Subflow = 1
}

public enum WorkflowSourceLayer
{
    Builtin = 0,
    Global = 1,
    Repo = 2
}

public enum WorkflowSaveScope
{
    Global = 0,
    Repo = 1,
    TaskWorktree = 2
}

public enum WorkflowStepKind
{
    Agent = 0,
    Approval = 1,
    Verify = 2,
    Decision = 3,
    Deliver = 4,
    Subflow = 5,
    Publish = 6,
    Parallel = 7
}

public enum WorkflowApprovalMode
{
    RequiredHuman = 0,
    OrchestratorOrHuman = 1
}

public enum WorkflowParallelJoinMode
{
    All = 0,
    FailFast = 1
}

public enum WorkflowCheckpointMode
{
    None = 0,
    Before = 1,
    After = 2,
    Both = 3
}

public enum WorkflowDiffMode
{
    None = 0,
    Round = 1,
    Cumulative = 2,
    SinceLastReview = 3
}

public enum WorkflowPublishMode
{
    PushBranch = 0,
    MergeBranch = 1
}

public enum WorkflowWorkspaceMode
{
    Inherit = 0,
    ReadOnly = 1,
    Isolated = 2
}

public enum WorkflowSessionMode
{
    Reuse = 0,
    Fresh = 1
}

public enum WorkflowSessionLocalFallback
{
    SameSession = 0,
    Subagent = 1,
    Error = 2
}

public enum WorkflowVerifyMode
{
    TestQueue = 0,
    Command = 1,
    Check = 2,
    CheckPreset = 3
}

public enum WorkflowCheckMatchMode
{
    All = 0,
    Any = 1
}

public enum WorkflowCheckKind
{
    ArtifactExists = 0,
    RequiredOutputs = 1,
    Verdict = 2,
    ReviewerIndependent = 3,
    TestPassed = 4,
    WorkspaceClean = 5,
    HasChanges = 6,
    ScopeCompliant = 7,
    Expression = 8
}

public enum WorkflowDeliverMode
{
    Auto = 0,
    MergeQueue = 1,
    BranchOnly = 2,
    Complete = 3
}

public enum WorkflowDecisionRole
{
    Pass = 0,
    Fail = 1,
    Escalate = 2
}

public enum WorkflowEvidenceKind
{
    None = 0,
    Plan = 1,
    Review = 2,
    Code = 3,
    Walkthrough = 4,
    Artifact = 5
}

public enum WorkflowGovernanceBridge
{
    None = 0,
    SubmitPlan = 1,
    UpdatePlan = 2,
    RecordReview = 3,
    RecordParentAudit = 4,
    RecordLesson = 5
}

public enum WorkflowEdgeKind
{
    Next = 0,
    OnApprove = 1,
    OnReject = 2,
    OnPass = 3,
    OnFail = 4,
    DecisionBranch = 5,
    OnMergeFail = 6,
    OnMaxIterations = 7,
    Skip = 8,
    OnBudgetExceeded = 9
}

public sealed class WorkflowContextPrefixSpec
{
    public List<string> Files { get; set; } = [];
    public int? MaxBytes { get; set; }
    public bool? IncludeMissingHint { get; set; }
}

public sealed class WorkflowBudgetsSpec
{
    [JsonConverter(typeof(FlexibleScalarToStringJsonConverter))]
    public string? MaxTotalTokens { get; set; }

    [JsonConverter(typeof(FlexibleScalarToStringJsonConverter))]
    public string? MaxEstimatedCostUsd { get; set; }

    public string? OnBudgetExceeded { get; set; }
}

public sealed class WorkflowBrickMetadata
{
    public bool Enabled { get; set; } = true;
    public string? Phase { get; set; }
    public List<string> Tags { get; set; } = [];
    public List<string> Capabilities { get; set; } = [];
    public List<string> CompatibleCarriers { get; set; } = [];
    public string? WorkspaceRequirement { get; set; }
    public List<string> LockedInputs { get; set; } = [];
    public Dictionary<string, string> DefaultExitMap { get; set; } = new(StringComparer.Ordinal);
}

public sealed class WorkflowDefinition
{
    public int SchemaVersion { get; set; } = 1;
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public WorkflowKind Kind { get; set; } = WorkflowKind.Workflow;
    public string Entry { get; set; } = string.Empty;
    public int? MaxTotalSteps { get; set; }
    public WorkflowBrickMetadata? Brick { get; set; }
    public Dictionary<string, WorkflowInputSpec> Inputs { get; set; } = new(StringComparer.Ordinal);
    public List<string> Exits { get; set; } = [];
    public WorkflowContextPrefixSpec? ContextPrefix { get; set; }
    public WorkflowBudgetsSpec? Budgets { get; set; }
    public WorkflowDefaultsSpec? Defaults { get; set; }
    public List<WorkflowStepDefinition> Steps { get; set; } = [];
}

public sealed class WorkflowInputSpec
{
    public string Type { get; set; } = "string";
    public bool Required { get; set; }
    public string? Default { get; set; }
    public string? Description { get; set; }
}

public sealed class WorkflowKnowledgeSpec
{
    public bool? Enabled { get; set; }
    public string? SourceKind { get; set; }
    public string? Category { get; set; }
    public string? Scope { get; set; }
    public string? Mode { get; set; }
    public int? MaxItems { get; set; }
    public int? MaxBytes { get; set; }
    public string? Query { get; set; }
}

public sealed class WorkflowDefaultsSpec
{
    public string? Adapter { get; set; }
    public string? Model { get; set; }
    public WorkflowWorkspaceMode? Workspace { get; set; }
    public WorkflowSessionMode? Session { get; set; }
    public WorkflowSessionLocalFallback? SessionLocalFallback { get; set; }
    public int? MaxSlotReuseTurns { get; set; }
    public string? VerifyPreset { get; set; }
    public List<string> Skills { get; set; } = [];
    public WorkflowKnowledgeSpec? Knowledge { get; set; }
}

public sealed class WorkflowArtifactSpec
{
    public string Path { get; set; } = string.Empty;
    public bool Required { get; set; } = true;
    public string? Role { get; set; }
    public string? Description { get; set; }
}

public sealed class WorkflowCheckSpec
{
    public string? ArtifactPath { get; set; }
    public string? VerdictField { get; set; }
    public List<string> PassValues { get; set; } = [];
    public List<string> FailValues { get; set; } = [];
    public string? Expression { get; set; }
    public bool RequireCleanCandidate { get; set; }
    public bool RequireCandidateMatch { get; set; }
    public string? Match { get; set; }
    public List<WorkflowCheckItemSpec> Checks { get; set; } = [];
}

public sealed class WorkflowCheckItemSpec
{
    /// <summary>
    /// 纯只读确定性检查原语：artifact_exists | required_outputs | verdict | reviewer_independent |
    /// test_passed | workspace_clean | has_changes | scope_compliant | expression
    /// </summary>
    public string Kind { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? When { get; set; }

    // artifact_exists & verdict
    public string? ArtifactPath { get; set; }
    /// <summary>
    /// 沙箱根目录范围：storage（默认）| workspace | auto（先 storage，再 workspace）。
    /// </summary>
    public string? PathScope { get; set; }
    public bool? NonEmpty { get; set; }
    public long? MinBytes { get; set; }
    public long? MaxBytes { get; set; }
    public string? ContainsRegex { get; set; }
    public string? NotContainsRegex { get; set; }
    public List<string> RequiredJsonKeys { get; set; } = [];
    public List<string> RequiredJsonArrayKeys { get; set; } = [];

    // verdict
    public string? VerdictField { get; set; }
    public List<string> PassValues { get; set; } = [];
    public List<string> FailValues { get; set; } = [];
    public int? MaxBlockingFindings { get; set; }

    // reviewer_independent
    public string? AgainstStepId { get; set; }
    public List<string> StepIds { get; set; } = [];
    public bool? RequireDistinctReviewers { get; set; }
    public bool? RequireCandidateMatch { get; set; }
    [JsonConverter(typeof(FlexibleScalarToStringJsonConverter))]
    public string? RequireCandidateMatchMode { get; set; }

    // test_passed
    public string? VerifyPreset { get; set; }

    // expression
    public string? Expression { get; set; }
}

public sealed class WorkflowExitConditionsSpec
{
    public string? Match { get; set; }
    public int? MaxRejections { get; set; }
    public List<WorkflowCheckItemSpec> Checks { get; set; } = [];
}

public sealed class WorkflowDecisionBranch
{
    public string Name { get; set; } = string.Empty;
    public string Target { get; set; } = string.Empty;
    public WorkflowDecisionRole Role { get; set; } = WorkflowDecisionRole.Pass;
    public bool? CountsTowardLoop { get; set; }
    public bool StartsNewRound { get; set; }
    public string? Description { get; set; }

    public bool EffectiveCountsTowardLoop => CountsTowardLoop ?? (Role == WorkflowDecisionRole.Fail);
}

public sealed class WorkflowParallelBranchDefinition
{
    public string Id { get; set; } = string.Empty;
    public string? Title { get; set; }
    public string? Description { get; set; }
    public string? When { get; set; }
    public WorkflowWorkspaceMode? Workspace { get; set; }
    public WorkflowSessionMode? Session { get; set; }
    public string? SessionKey { get; set; }
    public int? MaxSlotReuseTurns { get; set; }
    public WorkflowSessionLocalFallback? SessionLocalFallback { get; set; }
    public string? Adapter { get; set; }
    public string? Model { get; set; }
    public string? Prompt { get; set; }
    public string? PromptFile { get; set; }
    public List<string> Skills { get; set; } = [];
    public WorkflowKnowledgeSpec? Knowledge { get; set; }
    public WorkflowEvidenceKind? EvidenceKind { get; set; }
    public WorkflowGovernanceBridge? GovernanceBridge { get; set; }
    public string? GovernanceBridgeEnabled { get; set; }
    public List<WorkflowArtifactSpec> Outputs { get; set; } = [];
    public WorkflowExitConditionsSpec? ExitConditions { get; set; }
    [JsonConverter(typeof(FlexibleScalarToStringJsonConverter))]
    public string? IncludeDiff { get; set; }
    public int? DiffMaxBytes { get; set; }
}

public sealed class WorkflowStepDefinition
{
    public string Id { get; set; } = string.Empty;
    public string? Title { get; set; }
    public WorkflowStepKind Kind { get; set; } = WorkflowStepKind.Agent;
    public string? Description { get; set; }
    public string? When { get; set; }

    // Loop bounds
    [JsonIgnore]
    public int? MaxIterations { get; set; }
    [JsonIgnore]
    public string? MaxIterationsTemplate { get; set; }

    [JsonInclude]
    [JsonPropertyName("maxIterations")]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonConverter(typeof(FlexibleIntOrTemplateJsonConverter))]
    [YamlIgnore]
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
    public bool IsSyntheticRetryGate { get; set; }

    [JsonIgnore]
    public bool AutoConvergeAtMaxIterations { get; set; }
    [JsonIgnore]
    public string? AutoConvergeAtMaxIterationsTemplate { get; set; }

    [JsonInclude]
    [JsonPropertyName("autoConvergeAtMaxIterations")]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonConverter(typeof(FlexibleBoolOrTemplateJsonConverter))]
    [YamlIgnore]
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

    // Checkpoints, diff injection & host resource lock
    public WorkflowCheckpointMode? Checkpoint { get; set; }
    public string? CheckpointLabel { get; set; }
    [JsonConverter(typeof(FlexibleScalarToStringJsonConverter))]
    public string? IncludeDiff { get; set; }
    public int? DiffMaxBytes { get; set; }
    public string? ResourceLock { get; set; }

    // Parallel fan-out fields
    public WorkflowParallelJoinMode? JoinMode { get; set; }

    [JsonIgnore]
    public bool SkipPassedBranches { get; set; }
    [JsonIgnore]
    public string? SkipPassedBranchesTemplate { get; set; }

    [JsonInclude]
    [JsonPropertyName("skipPassedBranches")]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonConverter(typeof(FlexibleBoolOrTemplateJsonConverter))]
    [YamlIgnore]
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

    public List<WorkflowParallelBranchDefinition> ParallelBranches { get; set; } = [];

    // Agent fields
    public WorkflowWorkspaceMode? Workspace { get; set; }
    public WorkflowSessionMode? Session { get; set; }
    public string? SessionKey { get; set; }
    public int? MaxSlotReuseTurns { get; set; }
    public WorkflowSessionLocalFallback? SessionLocalFallback { get; set; }
    public string? Adapter { get; set; }
    public string? Model { get; set; }
    public string? Prompt { get; set; }
    public string? PromptFile { get; set; }
    public List<string> Skills { get; set; } = [];
    public WorkflowKnowledgeSpec? Knowledge { get; set; }
    public WorkflowEvidenceKind? EvidenceKind { get; set; }
    public WorkflowGovernanceBridge? GovernanceBridge { get; set; }
    public string? GovernanceBridgeEnabled { get; set; }
    public bool PreserveProposedScopes { get; set; }
    public List<WorkflowArtifactSpec> Outputs { get; set; } = [];
    public WorkflowExitConditionsSpec? ExitConditions { get; set; }
    public string? Next { get; set; }
    public bool StartsNewRound { get; set; }

    // Approval fields
    public string? ApprovalMode { get; set; }
    public List<string> ArtifactPaths { get; set; } = [];
    public string? OnApprove { get; set; }
    public string? OnReject { get; set; }
    public bool RequireNoteOnReject { get; set; }

    // Verify / Deliver shared 'mode' field (parsed according to Kind)
    public string? Mode { get; set; }

    // Verify fields
    public WorkflowVerifyMode? VerifyMode { get; set; }
    public string? VerifyPreset { get; set; }
    public string? TestTarget { get; set; }
    public string? Filter { get; set; }
    public string? Command { get; set; }
    public string? Executable { get; set; }
    public List<string> Args { get; set; } = [];
    public string? WorkingDirectory { get; set; }
    public int? TimeoutSeconds { get; set; }
    public bool? RequireCleanCandidate { get; set; }
    public string? CheckPreset { get; set; }
    public WorkflowCheckSpec? Check { get; set; }
    public string? Match { get; set; }
    public List<WorkflowCheckItemSpec> Checks { get; set; } = [];
    public string? OnPass { get; set; }
    public string? OnFail { get; set; }

    // Decision fields
    public List<WorkflowDecisionBranch> Branches { get; set; } = [];

    // Deliver / Publish fields
    public WorkflowDeliverMode? DeliverMode { get; set; }
    public WorkflowPublishMode? PublishMode { get; set; }
    public string? TargetBranch { get; set; }
    public bool? PushBranch { get; set; }
    public string? RemoteBranch { get; set; }
    public string? SummaryTemplate { get; set; }
    public string? WalkthroughPath { get; set; }
    public string? OnMergeFail { get; set; }

    // Subflow fields
    public string? Uses { get; set; }
    public Dictionary<string, string> With { get; set; } = new(StringComparer.Ordinal);
    public Dictionary<string, string> Exits { get; set; } = new(StringComparer.Ordinal);
}

public sealed record WorkflowDiagnostic(
    string Code,
    string Message,
    string? StepId = null,
    bool IsWarning = false);
