using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Workflow.Dsl;

/// <summary>
/// 三阶段 Fail-Closed Policy 评估阶段。
/// </summary>
public enum WorkflowPolicyEvaluationStage
{
    /// <summary>Stage 1：建单 / 更新（空/宽泛 AllowedScopes 或 WarnOnly 下保守并集激活，excludeDocsOnlyAtDelivery 不豁免）。</summary>
    CreateOrUpdate = 0,

    /// <summary>Stage 2：扩范围 / 改标签（新增 Policy 未被当前冻结图满足时阻断并返回 409 POLICY_REQUIRES_SPLICE）。</summary>
    ScopeOrTagExpansion = 1,

    /// <summary>Stage 3：交付/合入前终验（基于 6-VCS 真实 changedPaths，评估 excludeDocsOnlyAtDelivery 并核验最终 CandidateFingerprint 账本）。</summary>
    Delivery = 2,

    /// <summary>运行期热插桩（Runtime Splice）单调性与策略校验。</summary>
    Splice = 3
}

/// <summary>
/// 内置策略核心能力标识符常量。
/// </summary>
public static class WorkflowPolicyCapabilities
{
    public const string CodeVerify = "code_verify";
    public const string IndependentReview = "independent_review";
    public const string HumanApproval = "human_approval";

    public static bool IsStrictlyDerivedCoreCapability(string? capability)
    {
        if (string.IsNullOrWhiteSpace(capability))
        {
            return false;
        }

        string trimmed = capability.Trim();
        return string.Equals(trimmed, CodeVerify, StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, IndependentReview, StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, HumanApproval, StringComparison.OrdinalIgnoreCase);
    }
}

/// <summary>
/// Policy 评估输入上下文。
/// </summary>
public sealed class WorkflowPolicyContext
{
    public required BoardProjectConfig Config { get; init; }
    public WorkflowPolicyEvaluationStage Stage { get; init; } = WorkflowPolicyEvaluationStage.CreateOrUpdate;
    public IReadOnlyList<string> AllowedScopes { get; init; } = [];
    public IReadOnlyList<string> ChangedPaths { get; init; } = [];
    public IReadOnlyList<string> TaskTags { get; init; } = [];
    public IReadOnlyDictionary<string, string>? WorkflowInputs { get; init; }
    public string? TaskVerifyPreset { get; init; }
    public Enum_ExecutionMode ExecutionMode { get; init; } = Enum_ExecutionMode.Workflow;
    public string? DefaultModel { get; init; }
}

/// <summary>
/// 单条 Policy 违规明细。
/// </summary>
public sealed record WorkflowPolicyViolation(
    string Code,
    string Message,
    string? RuleId = null,
    string? StepId = null,
    string? MissingCapability = null);

/// <summary>
/// 当前阶段全部命中策略规则合并后的有效不变量集合。
/// </summary>
public sealed record EffectiveWorkflowPolicy(
    IReadOnlyList<WorkflowPolicyRule> MatchedRules,
    IReadOnlySet<string> RequiredCapabilities,
    bool ForbidVerifyFilter,
    bool ForbidSkipPreset,
    string? MinReviewModelTier,
    bool ForbidAutoImplementDowngrade,
    bool EnforceNewTestAntiCheat,
    bool UsedWorstCaseScopeUnion)
{
    public bool HasActivePolicies => MatchedRules.Count > 0;
}

/// <summary>
/// 工作流图或执行模式针对有效 Policy 的完整评估结果。
/// </summary>
public sealed record WorkflowPolicyEvaluationResult(
    bool Passed,
    EffectiveWorkflowPolicy EffectivePolicy,
    IReadOnlySet<string> DerivedCapabilities,
    IReadOnlyList<string> MissingCapabilities,
    IReadOnlyList<WorkflowPolicyViolation> Violations,
    IReadOnlySet<string> WriteStepIds,
    IReadOnlySet<string> DeliveryTerminalStepIds)
{
    public IReadOnlyList<WorkflowDiagnostic> ToDiagnostics()
    {
        return Violations
            .Select(v => new WorkflowDiagnostic(v.Code, v.Message, v.StepId))
            .ToList();
    }
}

/// <summary>
/// Stage 3 交付期基于真实执行账本与最终 CandidateFingerprint 的核验上下文。
/// </summary>
public sealed class WorkflowDeliveryLedgerContext
{
    public CompiledWorkflowGraph? Graph { get; init; }
    public WorkflowRunRecord? Run { get; init; }
    public IReadOnlyList<WorkflowStepExecutionRecord> StepExecutions { get; init; } = [];
    public string? FinalCandidateFingerprint { get; init; }
    public bool HasPassedManagedTestForCandidate { get; init; }
    public bool HasPassedIndependentReviewForCandidate { get; init; }
}

/// <summary>
/// 运行期单调热插桩（Runtime Splice）校验结果（供 B1-4 调用）。
/// </summary>
public sealed record WorkflowMonotonicSpliceResult(
    bool Passed,
    EffectiveWorkflowPolicy EffectivePolicy,
    IReadOnlySet<string> OldDerivedCapabilities,
    IReadOnlySet<string> NewDerivedCapabilities,
    IReadOnlyList<string> LostCapabilities,
    IReadOnlyList<string> MissingCapabilities,
    IReadOnlyList<WorkflowPolicyViolation> Violations)
{
    public IReadOnlyList<WorkflowDiagnostic> ToDiagnostics()
    {
        return Violations
            .Select(v => new WorkflowDiagnostic(v.Code, v.Message, v.StepId))
            .ToList();
    }
}
