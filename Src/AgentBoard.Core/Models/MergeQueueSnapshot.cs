namespace AgentBoard.Core.Models;

/// <summary>
/// 全局串行合并队列的实时执行与排队快照。
/// </summary>
public sealed class MergeQueueSnapshot
{
    public bool QueuesPaused { get; init; }
    public long? MergeLockTaskId { get; init; }
    public ActiveMergeStatus? Active { get; init; }
    public IReadOnlyList<MergeQueueEntrySnapshot> Queued { get; init; } = [];
}
