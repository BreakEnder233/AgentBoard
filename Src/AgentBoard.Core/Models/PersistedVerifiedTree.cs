namespace AgentBoard.Core.Models;

/// <summary>
/// 持久化在 SQLite 中的已验证干净代码树记录，确保热更新重启后合并队列仍可复用先前的托管测试通过结果。
/// </summary>
public sealed class PersistedVerifiedTree
{
    public required long TaskId { get; init; }
    public required string PresetKey { get; init; }
    public required string TreeHash { get; init; }
    public string? CommitHash { get; init; }
    public string? PresetCommandHash { get; init; }
    public required string RunId { get; init; }
    public required DateTimeOffset VerifiedAtUtc { get; init; }
}
