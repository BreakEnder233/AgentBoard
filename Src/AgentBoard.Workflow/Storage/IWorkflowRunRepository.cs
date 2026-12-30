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

    /// <summary>
    /// 基于 <c>GraphVersion</c>（以及可选 <c>CurrentExecutionId</c>）的 CAS 原子更新；
    /// 命中并发版本漂移时返回 false，绝不静默覆盖。
    /// </summary>
    bool TryUpdateRunWithCas(
        WorkflowRunRecord run,
        int expectedGraphVersion,
        string? expectedCurrentExecutionId,
        bool checkCurrentExecutionId = true);

    /// <summary>
    /// 基于 <c>GraphVersion</c> + <c>CurrentExecutionId</c> 的 CAS 原子更新，冲突时抛出
    /// <see cref="AgentBoard.Core.Models.GovernanceGateException"/>（<c>STALE_GRAPH_VERSION</c>，HTTP 409）。
    /// </summary>
    void UpdateRunWithCasOrThrow(
        WorkflowRunRecord run,
        int expectedGraphVersion,
        string? expectedCurrentExecutionId,
        bool checkCurrentExecutionId = true);

    WorkflowSpliceOperationRecord? GetSpliceOperationByIdempotencyKey(string runId, string idempotencyKey);
    void InsertSpliceOperation(WorkflowSpliceOperationRecord operation);
    IReadOnlyList<WorkflowSpliceOperationRecord> ListSpliceOperations(string runId);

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

    /// <summary>
    /// 原子 CAS 标记步骤已触发过 1 次 Flaky 自动重试（仅 <c>FlakyAutoRetried: 0 -&gt; 1</c> 时返回 true）。
    /// </summary>
    bool TryMarkStepFlakyAutoRetried(string runId, string executionId);

    /// <summary>
    /// 原子 CAS 标记未终结步骤已发送空闲轻推（仅 <c>IdleNudgedAtUtc IS NULL AND EndedAtUtc IS NULL</c> 时返回 true）。
    /// </summary>
    bool TryMarkStepIdleNudged(string runId, string executionId, DateTimeOffset utcNow);

    /// <summary>
    /// 原子 CAS 标记未终结步骤已触发空闲停滞升级唤醒（仅 <c>IdleEscalatedAtUtc IS NULL AND EndedAtUtc IS NULL</c> 时返回 true）。
    /// </summary>
    bool TryMarkStepIdleEscalated(string runId, string executionId, DateTimeOffset utcNow);

    /// <summary>
    /// 原子 CAS 标记未终结步骤的空闲看门狗时间戳（支持单独或同时标记 <c>IdleNudgedAtUtc</c> / <c>IdleEscalatedAtUtc</c>）。
    /// </summary>
    bool TryMarkStepIdleWatchdog(
        string runId,
        string executionId,
        DateTimeOffset? nudgedAtUtc,
        DateTimeOffset? escalatedAtUtc);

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
