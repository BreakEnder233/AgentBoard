namespace AgentBoard.Core.Models;

/// <summary>
/// 最近一次失败托管测试提取出的文件级与套件级因果证据。
/// </summary>
public sealed class TestFailureEvidence
{
    public required string RunId { get; init; }
    public required long TaskId { get; init; }
    public string? TreeHash { get; init; }
    public string? WorkingDirectory { get; init; }
    public IReadOnlySet<string> DirectFailedFiles { get; init; } = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
    public IReadOnlySet<string> FailedTestRoots { get; init; } = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
    public IReadOnlySet<string> FailedSuites { get; init; } = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
    public DateTimeOffset CapturedAtUtc { get; init; } = DateTimeOffset.UtcNow;
}

/// <summary>
/// 候选测试文件与最近失败测试证据的匹配结果（Tier 1 直接堆栈/编译报错命中；Tier 2 同测试项目根内 1-hop 直接引用）。
/// </summary>
public sealed record TestFailureEvidenceMatch(
    bool HasEvidence,
    int Tier,
    string? MatchedDirectFile,
    string? Reason);
