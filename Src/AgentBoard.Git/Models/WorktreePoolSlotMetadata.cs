namespace AgentBoard.Git.Models;

/// <summary>
/// 存放在 Worktree 根目录外 .pool-meta 目录下的槽位状态元数据。
/// </summary>
public sealed class WorktreePoolSlotMetadata
{
    public string SlotName { get; set; } = string.Empty;
    public string? LastCommitHash { get; set; }
    public bool Dirty { get; set; }
    public bool Quarantined { get; set; }
    public long? QuarantinedTaskId { get; set; }
    public string? QuarantineReason { get; set; }
    public DateTimeOffset LastUpdatedUtc { get; set; }
}
