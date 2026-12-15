using AgentBoard.Core.Models;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Server.Services;

/// <summary>
/// 工作流合并队列单控权观察者：
/// 当活跃 task_bound 工作流工单在串行合并队列中合入成功或失败时，由 WorkflowCoordinator 接管单事务收口或 onMergeFail 推进，
/// 彻底跳过传统 MergeRetryCoordinator 避免双状态机竞争。
/// </summary>
public interface IWorkflowMergeObserver
{
    bool HasActiveWorkflowRun(long taskId);

    Task<bool> OnMergeSucceededAsync(
        TaskItem task,
        VcsApplyResult applyResult,
        bool worktreeCleaned,
        IReadOnlySet<string>? deliveredChangedPaths,
        CancellationToken cancellationToken);

    Task<bool> OnMergeFailedAsync(
        TaskItem task,
        VcsApplyResult applyResult,
        string failureReason,
        CancellationToken cancellationToken);
}
