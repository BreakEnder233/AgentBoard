namespace AgentBoard.Core.Models;

/// <summary>
/// 单个仓库运行态持久化数据结构（保存于仓库数据目录 runtime-state.json）。
/// 持久化用户手动切换、性能计划或全局休眠生效的运行期冻结开关（自动派发暂停、队列暂停与休眠状态），确保跨重启不丢态。
/// </summary>
public sealed class PersistedRuntimeState
{
    public bool? DispatchPaused { get; set; }
    public bool? QueuesPaused { get; set; }
    public bool? HibernateActive { get; set; }
    public DateTimeOffset? UpdatedAtUtc { get; set; }
}
