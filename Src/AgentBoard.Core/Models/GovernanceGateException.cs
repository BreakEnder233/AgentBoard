namespace AgentBoard.Core.Models;

/// <summary>
/// 治理门禁拒绝异常（方案篡改、改动越界、黑名单触犯、评审缺失或失效等），携带结构化明细供 MCP 与 HTTP 返回。
/// </summary>
public sealed class GovernanceGateException : InvalidOperationException
{
    public GovernanceGateException(
        string code,
        long taskId,
        string message,
        IReadOnlyList<string>? outOfScopeFiles = null,
        IReadOnlyList<string>? excludedViolations = null,
        string? candidateFingerprint = null,
        IReadOnlyList<string>? suggestedActions = null,
        long? pendingRevisionId = null)
        : base(message)
    {
        Code = code;
        TaskId = taskId;
        OutOfScopeFiles = outOfScopeFiles ?? [];
        ExcludedViolations = excludedViolations ?? [];
        CandidateFingerprint = candidateFingerprint;
        SuggestedActions = suggestedActions ?? [];
        PendingRevisionId = pendingRevisionId;
    }

    public string Code { get; }
    public long TaskId { get; }
    public IReadOnlyList<string> OutOfScopeFiles { get; }
    public IReadOnlyList<string> ExcludedViolations { get; }
    public string? CandidateFingerprint { get; }
    public IReadOnlyList<string> SuggestedActions { get; }
    public long? PendingRevisionId { get; }

    public object ToPayload()
    {
        return new
        {
            error = Message,
            code = Code,
            taskId = TaskId,
            outOfScopeFiles = OutOfScopeFiles,
            excludedViolations = ExcludedViolations,
            candidateFingerprint = CandidateFingerprint,
            suggestedActions = SuggestedActions,
            pendingRevisionId = PendingRevisionId
        };
    }
}
