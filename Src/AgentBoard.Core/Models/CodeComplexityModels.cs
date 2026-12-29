using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

/// <summary>
/// 生产代码复杂度单条违规记录（供 Roslyn 复杂度分析器与交付门禁透出）。
/// </summary>
public sealed record CodeComplexityViolation
{
    public required string FilePath { get; init; }
    public required string MemberName { get; init; }
    public required string Metric { get; init; }
    public int ActualValue { get; init; }
    public int Threshold { get; init; }
    public int? BaselineValue { get; init; }
    public int LineNumber { get; init; }
    public string Message { get; init; } = string.Empty;
}

/// <summary>
/// 生产代码复杂度评估结果：区分零违规（<see cref="Passed"/>）与是否阻断交付（<see cref="ShouldBlock"/>）。
/// </summary>
public sealed record CodeComplexityEvaluationResult
{
    public bool Passed { get; init; }
    public Enum_GuardEnforcementMode EffectiveEnforcementMode { get; init; } = Enum_GuardEnforcementMode.Advisory;
    public bool ShouldBlock { get; init; }
    public int EvaluatedFiles { get; init; }
    public int EvaluatedMembers { get; init; }
    public IReadOnlyList<CodeComplexityViolation> Violations { get; init; } = [];
    public IReadOnlyList<string> SkippedBaselineUnavailableFiles { get; init; } = [];
    public IReadOnlyList<string> ExemptionWarnings { get; init; } = [];

    public static CodeComplexityEvaluationResult Empty(Enum_GuardEnforcementMode effectiveEnforcementMode) => new()
    {
        Passed = true,
        EffectiveEnforcementMode = effectiveEnforcementMode,
        ShouldBlock = false,
        EvaluatedFiles = 0,
        EvaluatedMembers = 0,
        Violations = [],
        SkippedBaselineUnavailableFiles = [],
        ExemptionWarnings = []
    };
}
