using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

/// <summary>
/// 工作流运行态只读探针（供 Core 调度门控与 Server 巡检使用）。
/// 实现仅允许读取无锁内存快照或只读 SQLite，严禁反向等待 WorkflowCoordinator 锁，
/// 以确保锁序单向性（TaskBoardService._mutationLock → Repository._syncRoot）。
/// </summary>
public interface IWorkflowRuntimeStateProbe
{
    /// <summary>
    /// 判断指定工单当前是否正在执行无需 Agent 会话的服务端步骤（如 verify / deliver / 步骤流转间隙），
    /// 用于防止孤儿会话恢复与健康巡检误判回收。
    /// </summary>
    bool IsServerSideStepActive(long taskId);

    /// <summary>
    /// 判断指定工作流工单当前活动步骤或待执行步骤是否需要占用原地工作区（InPlaceBackup 模式）。
    /// </summary>
    bool RequiresInPlaceWorkspace(TaskItem task);

    /// <summary>
    /// 判断指定工单当前是否处于工作流托管测试等待状态（WaitingVerify），用于禁止外部测试顶替。
    /// </summary>
    bool IsWaitingVerify(long taskId);

    /// <summary>
    /// 返回指定工单当前活跃步骤声明的宿主资源锁键名（未配置或无活跃运行时返回 null）。
    /// </summary>
    string? GetCurrentStepResourceLock(long taskId) => null;

    /// <summary>
    /// 返回指定工单当前活跃并行步骤（kind: parallel）全部未终结分支的会话 ID 清单。
    /// </summary>
    IReadOnlyList<string> GetActiveParallelSessions(long taskId) => [];

    /// <summary>
    /// 返回指定工单当前活跃并行步骤（kind: parallel）全部未终结分支的目标适配器名称清单。
    /// </summary>
    IReadOnlyList<string> GetActiveParallelAdapters(long taskId) => [];

    /// <summary>
    /// 只读判断指定排队工单是否正被宿主资源锁阻塞；若被占用则返回 true 及可读原因（供手动启动精准提示）。
    /// </summary>
    bool TryGetResourceLockContentionReason(TaskItem task, out string? reason)
    {
        reason = null;
        return false;
    }
}
