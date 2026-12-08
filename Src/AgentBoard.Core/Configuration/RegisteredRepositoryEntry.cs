namespace AgentBoard.Core.Configuration;

/// <summary>
/// 用户级配置中登记的单个 Git 仓库条目。
/// </summary>
public sealed class RegisteredRepositoryEntry
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Path { get; set; } = string.Empty;
    public string? BaseBranch { get; set; }
    public string? DataDirectoryOverride { get; set; }
    public string? WorktreeRootOverride { get; set; }
    public bool? RequireWalkthrough { get; set; }
    public DateTimeOffset AddedAtUtc { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset? LastOpenedAtUtc { get; set; }
}
