namespace AgentBoard.Adapters.Models;

/// <summary>
/// 适配器启动会话的归属载体类型：区分常规工单（Task）与无界面只读委派（Delegation / wfd_*）。
/// </summary>
public enum LaunchOwnerKind
{
    Task = 0,
    Delegation = 1
}
