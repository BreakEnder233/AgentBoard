namespace AgentBoard.Core.Models;

/// <summary>
/// 单个仓库运行态持久化数据结构（保存于仓库数据目录 runtime-state.json）。
/// 仅持久化用户手动切换或性能计划生效的持久开关（如自动派发暂停态），不包含瞬时热更新队列暂停锁。
/// </summary>
public sealed class PersistedRuntimeState
{
    public bool? DispatchPaused { get; set; }
    public DateTimeOffset? UpdatedAtUtc { get; set; }
}
