namespace AgentBoard.Server.Services;

/// <summary>
/// 工单提交合并/交付前的测试验证检查结果。
/// </summary>
public sealed record SubmitTestVerificationCheckResult(
    bool IsAllowed,
    string? HeadTreeHash = null,
    string? RecommendedPreset = null,
    string? BlockReason = null);
