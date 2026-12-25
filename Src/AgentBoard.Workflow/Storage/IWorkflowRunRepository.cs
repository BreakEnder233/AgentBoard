using AgentBoard.Core.Enums;

namespace AgentBoard.Workflow.Storage;

/// <summary>
/// 工作流运行态持久化仓储契约，同时支持共享 ISqliteTransactionScope（task_bound）与独立 SQLite 数据库（session_local）。
/// </summary>
public interface IWorkflowRunRepository
{
    void Initialize();

    void InsertRun(WorkflowRunRecord run);
    void UpdateRun(WorkflowRunRecord run);
    WorkflowRunRecord? GetRun(string runId);
    WorkflowRunRecord? GetLatestRunByTaskId(long taskId);
    WorkflowRunRecord? GetActiveRunByTaskId(long taskId);
    IReadOnlyList<WorkflowRunRecord> ListRuns(
        WorkflowCarrierKind? carrierKind = null,
        WorkflowRunStatus? status = null,
        bool activeOnly = false,
        int limit = 100,
        int offset = 0);

    void InsertStepExecution(WorkflowStepExecutionRecord execution);
    void UpdateStepExecution(WorkflowStepExecutionRecord execution);
    bool UpdateStepReworkCause(
        string executionId,
        Enum_ReworkCauseKind causeKind,
        Enum_CauseConfidence confidence,
        string? note);
    WorkflowStepExecutionRecord? GetStepExecution(string executionId);
    IReadOnlyList<WorkflowStepExecutionRecord> GetStepExecutions(string runId);

    /// <summary>
    /// 清理超过保留数量上限或过期时间的已终结工作流运行记录（返回被清理的 RunId 列表，供上层同步清理产物目录）。
    /// </summary>
    IReadOnlyList<string> PruneTerminalRuns(
        WorkflowCarrierKind carrierKind,
        int maxKeepCount,
        TimeSpan maxAge,
        DateTimeOffset nowUtc);

    T ExecuteInTransaction<T>(Func<T> action);
}
