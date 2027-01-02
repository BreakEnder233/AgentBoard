using System.Globalization;
using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;
using AgentBoard.Workflow.Dsl;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Workflow.Storage;

/// <summary>
/// SQLite 工作流运行态仓储：
/// - 共享构造（ISqliteTransactionScope）：与仓库 agent-board.db 共享连接与事务，确保 task_bound 工单与工作流状态单事务原子提交；
/// - 独立构造（databasePath）：面向 session_local（~/.agentboard/workflow-runs.db），内置独立 WAL 连接与可重入事务作用域。
/// </summary>
public sealed class SqliteWorkflowRunRepository : IWorkflowRunRepository
{
    private readonly ISqliteTransactionScope _scope;
    private readonly StandaloneSqliteTransactionScope? _standaloneScope;
    private readonly AsyncLocal<(SqliteConnection Connection, SqliteTransaction Transaction)?> _localSharedTransaction = new();

    public SqliteWorkflowRunRepository(ISqliteTransactionScope transactionScope)
    {
        _scope = transactionScope ?? throw new ArgumentNullException(nameof(transactionScope));
    }

    public SqliteWorkflowRunRepository(string databasePath)
    {
        if (string.IsNullOrWhiteSpace(databasePath))
        {
            throw new ArgumentException("数据库路径不能为空。", nameof(databasePath));
        }

        string fullPath = Path.GetFullPath(databasePath);
        string? dir = Path.GetDirectoryName(fullPath);
        if (!string.IsNullOrWhiteSpace(dir))
        {
            Directory.CreateDirectory(dir);
        }

        _standaloneScope = new StandaloneSqliteTransactionScope(fullPath);
        _scope = _standaloneScope;
    }

    public void Initialize()
    {
        ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                CREATE TABLE IF NOT EXISTS WorkflowRuns (
                    RunId TEXT PRIMARY KEY,
                    CarrierKind INTEGER NOT NULL,
                    TaskId INTEGER NULL,
                    RepoId TEXT NULL,
                    WorkflowId TEXT NOT NULL,
                    WorkflowName TEXT NOT NULL,
                    WorkflowSourceSha256 TEXT NOT NULL,
                    CompiledGraphJson TEXT NOT NULL,
                    GraphVersion INTEGER NOT NULL DEFAULT 1,
                    SpliceHistoryJson TEXT NULL,
                    InputsJson TEXT NOT NULL,
                    Status INTEGER NOT NULL,
                    CurrentStepId TEXT NULL,
                    CurrentExecutionId TEXT NULL,
                    ActiveSubflowDomainId TEXT NULL,
                    CurrentStepToken TEXT NULL,
                    ApprovalNonce TEXT NULL,
                    TotalStepsExecuted INTEGER NOT NULL,
                    StepGlobalAttemptsJson TEXT NOT NULL,
                    StepDomainAttemptsJson TEXT NOT NULL DEFAULT '{}',
                    LoopDomainIterationsJson TEXT NOT NULL,
                    StepOutputsJson TEXT NOT NULL,
                    ActiveParallelBranchesJson TEXT NOT NULL DEFAULT '[]',
                    SessionSlotsJson TEXT NOT NULL DEFAULT '{}',
                    ReviewCheckpointsJson TEXT NOT NULL DEFAULT '{}',
                    ReviewBranchStatesJson TEXT NOT NULL DEFAULT '{}',
                    TotalInputTokens INTEGER NOT NULL DEFAULT 0,
                    TotalOutputTokens INTEGER NOT NULL DEFAULT 0,
                    TotalCachedTokens INTEGER NOT NULL DEFAULT 0,
                    TotalEstimatedCostUsd REAL NOT NULL DEFAULT 0,
                    BudgetExceededTriggered INTEGER NOT NULL DEFAULT 0,
                    CurrentRound INTEGER NOT NULL DEFAULT 1,
                    RoundStartCheckpointId TEXT NULL,
                    LastCheckpointId TEXT NULL,
                    StorageDirPath TEXT NULL,
                    SessionId TEXT NULL,
                    AdapterName TEXT NULL,
                    Model TEXT NULL,
                    LastError TEXT NULL,
                    OutcomeSummary TEXT NULL,
                    ParentRunId TEXT NULL,
                    RootRunId TEXT NULL,
                    DelegationDepth INTEGER NOT NULL DEFAULT 0,
                    AllocatedMaxTokens INTEGER NULL,
                    AllocatedMaxCostUsd REAL NULL,
                    EffectiveDispatchMode TEXT NULL,
                    IsolationGuarantee TEXT NULL,
                    CreatorSessionId TEXT NULL,
                    CreatorAdapterName TEXT NULL,
                    OrchestratorTokenHash TEXT NULL,
                    CreatedAtUtc TEXT NOT NULL,
                    UpdatedAtUtc TEXT NOT NULL,
                    CompletedAtUtc TEXT NULL
                );

                CREATE INDEX IF NOT EXISTS IX_WorkflowRuns_TaskId_Status
                    ON WorkflowRuns(TaskId, Status);
                CREATE INDEX IF NOT EXISTS IX_WorkflowRuns_Carrier_Status_Updated
                    ON WorkflowRuns(CarrierKind, Status, UpdatedAtUtc DESC);

                CREATE TABLE IF NOT EXISTS WorkflowStepExecutions (
                    ExecutionId TEXT PRIMARY KEY,
                    RunId TEXT NOT NULL,
                    Sequence INTEGER NOT NULL,
                    StepId TEXT NOT NULL,
                    StepKind INTEGER NOT NULL,
                    SubflowInstanceId TEXT NULL,
                    SubflowDomainId TEXT NULL,
                    ParentExecutionId TEXT NULL,
                    ParallelBranchId TEXT NULL,
                    RoundIndex INTEGER NOT NULL DEFAULT 1,
                    GlobalAttempt INTEGER NOT NULL,
                    LoopIteration INTEGER NOT NULL,
                    StepToken TEXT NOT NULL,
                    Status INTEGER NOT NULL,
                    SessionId TEXT NULL,
                    AdapterName TEXT NULL,
                    Model TEXT NULL,
                    TestRunId TEXT NULL,
                    CandidateFingerprint TEXT NULL,
                    Verdict TEXT NULL,
                    NextStepId TEXT NULL,
                    TransitionEdgeKind TEXT NULL,
                    OutputJson TEXT NULL,
                    MetricsJson TEXT NULL,
                    BeforeCheckpointId TEXT NULL,
                    AfterCheckpointId TEXT NULL,
                    Error TEXT NULL,
                    InputTokens INTEGER NOT NULL DEFAULT 0,
                    OutputTokens INTEGER NOT NULL DEFAULT 0,
                    CachedTokens INTEGER NOT NULL DEFAULT 0,
                    EstimatedCostUsd REAL NOT NULL DEFAULT 0,
                    UsageSource TEXT NULL,
                    AdvanceRejectionCount INTEGER NOT NULL DEFAULT 0,
                    ReworkCauseKind INTEGER NOT NULL DEFAULT 0,
                    ReworkCauseConfidence INTEGER NOT NULL DEFAULT 0,
                    ReworkCauseNote TEXT NULL,
                    FlakyAutoRetried INTEGER NOT NULL DEFAULT 0,
                    IdleNudgedAtUtc TEXT NULL,
                    IdleEscalatedAtUtc TEXT NULL,
                    StartedAtUtc TEXT NOT NULL,
                    EndedAtUtc TEXT NULL,
                    FOREIGN KEY (RunId) REFERENCES WorkflowRuns(RunId) ON DELETE CASCADE
                );

                CREATE INDEX IF NOT EXISTS IX_WorkflowStepExecutions_RunId_Sequence
                    ON WorkflowStepExecutions(RunId, Sequence);

                CREATE TABLE IF NOT EXISTS WorkflowSpliceOperations (
                    SpliceId TEXT PRIMARY KEY,
                    RunId TEXT NOT NULL,
                    GraphVersionBefore INTEGER NOT NULL,
                    GraphVersionAfter INTEGER NOT NULL,
                    IdempotencyKey TEXT NOT NULL,
                    RequestSha256 TEXT NOT NULL,
                    ResponseJson TEXT NOT NULL,
                    CreatedAtUtc TEXT NOT NULL,
                    UNIQUE (RunId, IdempotencyKey),
                    FOREIGN KEY (RunId) REFERENCES WorkflowRuns(RunId) ON DELETE CASCADE
                );

                CREATE INDEX IF NOT EXISTS IX_WorkflowSpliceOperations_RunId_Created
                    ON WorkflowSpliceOperations(RunId, CreatedAtUtc DESC);
                """);
            cmd.ExecuteNonQuery();
            EnsureRunColumns(conn, tx);
            EnsureStepExecutionColumns(conn, tx);
            using (SqliteCommand idxCmd = CreateCommand(conn, tx, """
                CREATE INDEX IF NOT EXISTS IX_WorkflowRuns_RootRunId_Status
                    ON WorkflowRuns(RootRunId, Status);
                CREATE INDEX IF NOT EXISTS IX_WorkflowRuns_ParentRunId
                    ON WorkflowRuns(ParentRunId);
                """))
            {
                idxCmd.ExecuteNonQuery();
            }
            return 0;
        });
    }

    private static void EnsureRunColumns(SqliteConnection conn, SqliteTransaction? tx)
    {
        HashSet<string> existing = new(StringComparer.OrdinalIgnoreCase);
        using (SqliteCommand infoCmd = CreateCommand(conn, tx, "PRAGMA table_info(WorkflowRuns);"))
        using (SqliteDataReader reader = infoCmd.ExecuteReader())
        {
            while (reader.Read())
            {
                existing.Add(reader.GetString(1));
            }
        }

        (string Column, string Definition)[] migrations =
        [
            ("ActiveParallelBranchesJson", "TEXT NOT NULL DEFAULT '[]'"),
            ("TotalInputTokens", "INTEGER NOT NULL DEFAULT 0"),
            ("TotalOutputTokens", "INTEGER NOT NULL DEFAULT 0"),
            ("TotalCachedTokens", "INTEGER NOT NULL DEFAULT 0"),
            ("TotalEstimatedCostUsd", "REAL NOT NULL DEFAULT 0"),
            ("BudgetExceededTriggered", "INTEGER NOT NULL DEFAULT 0"),
            ("CurrentRound", "INTEGER NOT NULL DEFAULT 1"),
            ("RoundStartCheckpointId", "TEXT NULL"),
            ("LastCheckpointId", "TEXT NULL"),
            ("GraphVersion", "INTEGER NOT NULL DEFAULT 1"),
            ("SpliceHistoryJson", "TEXT NULL"),
            ("ParentRunId", "TEXT NULL"),
            ("RootRunId", "TEXT NULL"),
            ("DelegationDepth", "INTEGER NOT NULL DEFAULT 0"),
            ("AllocatedMaxTokens", "INTEGER NULL"),
            ("AllocatedMaxCostUsd", "REAL NULL"),
            ("EffectiveDispatchMode", "TEXT NULL"),
            ("IsolationGuarantee", "TEXT NULL"),
            ("SessionSlotsJson", "TEXT NOT NULL DEFAULT '{}'"),
            ("ReviewCheckpointsJson", "TEXT NOT NULL DEFAULT '{}'"),
            ("ReviewBranchStatesJson", "TEXT NOT NULL DEFAULT '{}'"),
            ("CreatorSessionId", "TEXT NULL"),
            ("CreatorAdapterName", "TEXT NULL"),
            ("OrchestratorTokenHash", "TEXT NULL"),
            ("StepDomainAttemptsJson", "TEXT NOT NULL DEFAULT '{}'")
        ];

        foreach ((string column, string definition) in migrations)
        {
            if (existing.Contains(column))
            {
                continue;
            }

            using SqliteCommand alterCmd = CreateCommand(
                conn,
                tx,
                $"ALTER TABLE WorkflowRuns ADD COLUMN {column} {definition};");
            alterCmd.ExecuteNonQuery();
        }
    }

    private static void EnsureStepExecutionColumns(SqliteConnection conn, SqliteTransaction? tx)
    {
        HashSet<string> existing = new(StringComparer.OrdinalIgnoreCase);
        using (SqliteCommand infoCmd = CreateCommand(conn, tx, "PRAGMA table_info(WorkflowStepExecutions);"))
        using (SqliteDataReader reader = infoCmd.ExecuteReader())
        {
            while (reader.Read())
            {
                existing.Add(reader.GetString(1));
            }
        }

        (string Column, string Definition)[] migrations =
        [
            ("InputTokens", "INTEGER NOT NULL DEFAULT 0"),
            ("OutputTokens", "INTEGER NOT NULL DEFAULT 0"),
            ("CachedTokens", "INTEGER NOT NULL DEFAULT 0"),
            ("EstimatedCostUsd", "REAL NOT NULL DEFAULT 0"),
            ("UsageSource", "TEXT NULL"),
            ("AdvanceRejectionCount", "INTEGER NOT NULL DEFAULT 0"),
            ("ParentExecutionId", "TEXT NULL"),
            ("ParallelBranchId", "TEXT NULL"),
            ("RoundIndex", "INTEGER NOT NULL DEFAULT 1"),
            ("MetricsJson", "TEXT NULL"),
            ("BeforeCheckpointId", "TEXT NULL"),
            ("AfterCheckpointId", "TEXT NULL"),
            ("ReworkCauseKind", "INTEGER NOT NULL DEFAULT 0"),
            ("ReworkCauseConfidence", "INTEGER NOT NULL DEFAULT 0"),
            ("ReworkCauseNote", "TEXT NULL"),
            ("FlakyAutoRetried", "INTEGER NOT NULL DEFAULT 0"),
            ("IdleNudgedAtUtc", "TEXT NULL"),
            ("IdleEscalatedAtUtc", "TEXT NULL")
        ];

        foreach ((string column, string definition) in migrations)
        {
            if (existing.Contains(column))
            {
                continue;
            }

            using SqliteCommand alterCmd = CreateCommand(
                conn,
                tx,
                $"ALTER TABLE WorkflowStepExecutions ADD COLUMN {column} {definition};");
            alterCmd.ExecuteNonQuery();
        }
    }

    public T ExecuteInTransaction<T>(Func<T> action)
    {
        ArgumentNullException.ThrowIfNull(action);
        if (_standaloneScope is not null)
        {
            return _standaloneScope.ExecuteInTransaction(action);
        }

        if (_localSharedTransaction.Value.HasValue)
        {
            return action();
        }

        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            if (tx is not null)
            {
                return action();
            }

            using SqliteTransaction localTx = conn.BeginTransaction();
            _localSharedTransaction.Value = (conn, localTx);
            try
            {
                T result = action();
                localTx.Commit();
                return result;
            }
            catch
            {
                localTx.Rollback();
                throw;
            }
            finally
            {
                _localSharedTransaction.Value = null;
            }
        });
    }

    private T ExecuteWithScopedConnection<T>(Func<SqliteConnection, SqliteTransaction?, T> callback)
    {
        (SqliteConnection Connection, SqliteTransaction Transaction)? local = _localSharedTransaction.Value;
        if (local.HasValue)
        {
            return callback(local.Value.Connection, local.Value.Transaction);
        }

        return _scope.ExecuteWithConnection(callback);
    }

    public void InsertRun(WorkflowRunRecord run)
    {
        ArgumentNullException.ThrowIfNull(run);
        ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                INSERT INTO WorkflowRuns (
                    RunId, CarrierKind, TaskId, RepoId, WorkflowId, WorkflowName, WorkflowSourceSha256,
                    CompiledGraphJson, InputsJson, Status, CurrentStepId, CurrentExecutionId, ActiveSubflowDomainId,
                    CurrentStepToken, ApprovalNonce, TotalStepsExecuted, StepGlobalAttemptsJson,
                    LoopDomainIterationsJson, StepOutputsJson, StorageDirPath, SessionId, AdapterName, Model,
                    LastError, OutcomeSummary, CreatedAtUtc, UpdatedAtUtc, CompletedAtUtc,
                    ActiveParallelBranchesJson, TotalInputTokens, TotalOutputTokens, TotalCachedTokens,
                    TotalEstimatedCostUsd, BudgetExceededTriggered, CurrentRound, RoundStartCheckpointId, LastCheckpointId,
                    GraphVersion, SpliceHistoryJson,
                    ParentRunId, RootRunId, DelegationDepth, AllocatedMaxTokens, AllocatedMaxCostUsd,
                    EffectiveDispatchMode, IsolationGuarantee,
                    SessionSlotsJson, ReviewCheckpointsJson, ReviewBranchStatesJson,
                    CreatorSessionId, CreatorAdapterName, OrchestratorTokenHash, StepDomainAttemptsJson
                ) VALUES (
                    $runId, $carrierKind, $taskId, $repoId, $workflowId, $workflowName, $workflowSourceSha256,
                    $compiledGraphJson, $inputsJson, $status, $currentStepId, $currentExecutionId, $activeSubflowDomainId,
                    $currentStepToken, $approvalNonce, $totalStepsExecuted, $stepGlobalAttemptsJson,
                    $loopDomainIterationsJson, $stepOutputsJson, $storageDirPath, $sessionId, $adapterName, $model,
                    $lastError, $outcomeSummary, $createdAtUtc, $updatedAtUtc, $completedAtUtc,
                    $activeParallelBranchesJson, $totalInputTokens, $totalOutputTokens, $totalCachedTokens,
                    $totalEstimatedCostUsd, $budgetExceededTriggered, $currentRound, $roundStartCheckpointId, $lastCheckpointId,
                    $graphVersion, $spliceHistoryJson,
                    $parentRunId, $rootRunId, $delegationDepth, $allocatedMaxTokens, $allocatedMaxCostUsd,
                    $effectiveDispatchMode, $isolationGuarantee,
                    $sessionSlotsJson, $reviewCheckpointsJson, $reviewBranchStatesJson,
                    $creatorSessionId, $creatorAdapterName, $orchestratorTokenHash, $stepDomainAttemptsJson
                );
                """);
            BindRunParameters(cmd, run);
            cmd.ExecuteNonQuery();
            return 0;
        });
    }

    public void UpdateRun(WorkflowRunRecord run)
    {
        ArgumentNullException.ThrowIfNull(run);
        ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                UPDATE WorkflowRuns SET
                    CarrierKind = $carrierKind,
                    TaskId = $taskId,
                    RepoId = $repoId,
                    WorkflowId = $workflowId,
                    WorkflowName = $workflowName,
                    WorkflowSourceSha256 = $workflowSourceSha256,
                    CompiledGraphJson = $compiledGraphJson,
                    InputsJson = $inputsJson,
                    Status = $status,
                    CurrentStepId = $currentStepId,
                    CurrentExecutionId = $currentExecutionId,
                    ActiveSubflowDomainId = $activeSubflowDomainId,
                    CurrentStepToken = $currentStepToken,
                    ApprovalNonce = $approvalNonce,
                    TotalStepsExecuted = $totalStepsExecuted,
                    StepGlobalAttemptsJson = $stepGlobalAttemptsJson,
                    LoopDomainIterationsJson = $loopDomainIterationsJson,
                    StepOutputsJson = $stepOutputsJson,
                    StorageDirPath = $storageDirPath,
                    SessionId = $sessionId,
                    AdapterName = $adapterName,
                    Model = $model,
                    LastError = $lastError,
                    OutcomeSummary = $outcomeSummary,
                    CreatedAtUtc = $createdAtUtc,
                    UpdatedAtUtc = $updatedAtUtc,
                    CompletedAtUtc = $completedAtUtc,
                    ActiveParallelBranchesJson = $activeParallelBranchesJson,
                    TotalInputTokens = $totalInputTokens,
                    TotalOutputTokens = $totalOutputTokens,
                    TotalCachedTokens = $totalCachedTokens,
                    TotalEstimatedCostUsd = $totalEstimatedCostUsd,
                    BudgetExceededTriggered = $budgetExceededTriggered,
                    CurrentRound = $currentRound,
                    RoundStartCheckpointId = $roundStartCheckpointId,
                    LastCheckpointId = $lastCheckpointId,
                    GraphVersion = $graphVersion,
                    SpliceHistoryJson = $spliceHistoryJson,
                    ParentRunId = $parentRunId,
                    RootRunId = $rootRunId,
                    DelegationDepth = $delegationDepth,
                    AllocatedMaxTokens = $allocatedMaxTokens,
                    AllocatedMaxCostUsd = $allocatedMaxCostUsd,
                    EffectiveDispatchMode = $effectiveDispatchMode,
                    IsolationGuarantee = $isolationGuarantee,
                    SessionSlotsJson = $sessionSlotsJson,
                    ReviewCheckpointsJson = $reviewCheckpointsJson,
                    ReviewBranchStatesJson = $reviewBranchStatesJson,
                    CreatorSessionId = $creatorSessionId,
                    CreatorAdapterName = $creatorAdapterName,
                    OrchestratorTokenHash = $orchestratorTokenHash,
                    StepDomainAttemptsJson = $stepDomainAttemptsJson
                WHERE RunId = $runId;
                """);
            BindRunParameters(cmd, run);
            int affected = cmd.ExecuteNonQuery();
            if (affected == 0)
            {
                throw new InvalidOperationException($"工作流运行记录 '{run.RunId}' 不存在，无法更新。");
            }

            return affected;
        });
    }

    public bool TryUpdateRunWithCas(
        WorkflowRunRecord run,
        int expectedGraphVersion,
        string? expectedCurrentExecutionId,
        bool checkCurrentExecutionId = true)
    {
        ArgumentNullException.ThrowIfNull(run);
        return ExecuteWithScopedConnection((conn, tx) =>
        {
            string casCondition = checkCurrentExecutionId
                ? "WHERE RunId = $runId AND GraphVersion = $expectedGraphVersion AND ((CurrentExecutionId IS NULL AND $expectedCurrentExecutionId IS NULL) OR CurrentExecutionId = $expectedCurrentExecutionId)"
                : "WHERE RunId = $runId AND GraphVersion = $expectedGraphVersion";

            using SqliteCommand cmd = CreateCommand(conn, tx, $"""
                UPDATE WorkflowRuns SET
                    CarrierKind = $carrierKind,
                    TaskId = $taskId,
                    RepoId = $repoId,
                    WorkflowId = $workflowId,
                    WorkflowName = $workflowName,
                    WorkflowSourceSha256 = $workflowSourceSha256,
                    CompiledGraphJson = $compiledGraphJson,
                    InputsJson = $inputsJson,
                    Status = $status,
                    CurrentStepId = $currentStepId,
                    CurrentExecutionId = $currentExecutionId,
                    ActiveSubflowDomainId = $activeSubflowDomainId,
                    CurrentStepToken = $currentStepToken,
                    ApprovalNonce = $approvalNonce,
                    TotalStepsExecuted = $totalStepsExecuted,
                    StepGlobalAttemptsJson = $stepGlobalAttemptsJson,
                    LoopDomainIterationsJson = $loopDomainIterationsJson,
                    StepOutputsJson = $stepOutputsJson,
                    StorageDirPath = $storageDirPath,
                    SessionId = $sessionId,
                    AdapterName = $adapterName,
                    Model = $model,
                    LastError = $lastError,
                    OutcomeSummary = $outcomeSummary,
                    CreatedAtUtc = $createdAtUtc,
                    UpdatedAtUtc = $updatedAtUtc,
                    CompletedAtUtc = $completedAtUtc,
                    ActiveParallelBranchesJson = $activeParallelBranchesJson,
                    TotalInputTokens = $totalInputTokens,
                    TotalOutputTokens = $totalOutputTokens,
                    TotalCachedTokens = $totalCachedTokens,
                    TotalEstimatedCostUsd = $totalEstimatedCostUsd,
                    BudgetExceededTriggered = $budgetExceededTriggered,
                    CurrentRound = $currentRound,
                    RoundStartCheckpointId = $roundStartCheckpointId,
                    LastCheckpointId = $lastCheckpointId,
                    GraphVersion = $graphVersion,
                    SpliceHistoryJson = $spliceHistoryJson,
                    ParentRunId = $parentRunId,
                    RootRunId = $rootRunId,
                    DelegationDepth = $delegationDepth,
                    AllocatedMaxTokens = $allocatedMaxTokens,
                    AllocatedMaxCostUsd = $allocatedMaxCostUsd,
                    EffectiveDispatchMode = $effectiveDispatchMode,
                    IsolationGuarantee = $isolationGuarantee,
                    SessionSlotsJson = $sessionSlotsJson,
                    ReviewCheckpointsJson = $reviewCheckpointsJson,
                    ReviewBranchStatesJson = $reviewBranchStatesJson,
                    CreatorSessionId = $creatorSessionId,
                    CreatorAdapterName = $creatorAdapterName,
                    OrchestratorTokenHash = $orchestratorTokenHash,
                    StepDomainAttemptsJson = $stepDomainAttemptsJson
                {casCondition};
                """);
            BindRunParameters(cmd, run);
            cmd.Parameters.AddWithValue("$expectedGraphVersion", expectedGraphVersion);
            if (checkCurrentExecutionId)
            {
                cmd.Parameters.AddWithValue("$expectedCurrentExecutionId", (object?)expectedCurrentExecutionId ?? DBNull.Value);
            }

            return cmd.ExecuteNonQuery() > 0;
        });
    }

    public void UpdateRunWithCasOrThrow(
        WorkflowRunRecord run,
        int expectedGraphVersion,
        string? expectedCurrentExecutionId,
        bool checkCurrentExecutionId = true)
    {
        if (TryUpdateRunWithCas(run, expectedGraphVersion, expectedCurrentExecutionId, checkCurrentExecutionId))
        {
            return;
        }

        WorkflowRunRecord? actual = GetRun(run.RunId);
        if (actual is null)
        {
            throw new KeyNotFoundException($"找不到工作流运行记录 '{run.RunId}'。");
        }

        string execDetail = checkCurrentExecutionId
            ? $"（期望 GraphVersion={expectedGraphVersion}, CurrentExecutionId={expectedCurrentExecutionId ?? "<null>"}；实际 GraphVersion={actual.GraphVersion}, CurrentExecutionId={actual.CurrentExecutionId ?? "<null>"}）"
            : $"（期望 GraphVersion={expectedGraphVersion}；实际 GraphVersion={actual.GraphVersion}）";
        throw new GovernanceGateException(
            "STALE_GRAPH_VERSION",
            actual.TaskId ?? run.TaskId ?? 0,
            $"工作流运行 '{run.RunId}' 状态或图版本已发生并发变更{execDetail}，请重新读取最新状态后再试。",
            suggestedActions: [$"agentboard wf status {run.RunId}"]);
    }

    public WorkflowSpliceOperationRecord? GetSpliceOperationByIdempotencyKey(string runId, string idempotencyKey)
    {
        if (string.IsNullOrWhiteSpace(runId) || string.IsNullOrWhiteSpace(idempotencyKey))
        {
            return null;
        }

        return ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT SpliceId, RunId, GraphVersionBefore, GraphVersionAfter, IdempotencyKey, RequestSha256, ResponseJson, CreatedAtUtc
                FROM WorkflowSpliceOperations
                WHERE RunId = $runId AND IdempotencyKey = $idempotencyKey
                LIMIT 1;
                """);
            cmd.Parameters.AddWithValue("$runId", runId.Trim());
            cmd.Parameters.AddWithValue("$idempotencyKey", idempotencyKey.Trim());
            using SqliteDataReader reader = cmd.ExecuteReader();
            return reader.Read() ? ReadSpliceOperation(reader) : null;
        });
    }

    public void InsertSpliceOperation(WorkflowSpliceOperationRecord operation)
    {
        ArgumentNullException.ThrowIfNull(operation);
        ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                INSERT INTO WorkflowSpliceOperations (
                    SpliceId, RunId, GraphVersionBefore, GraphVersionAfter, IdempotencyKey, RequestSha256, ResponseJson, CreatedAtUtc
                ) VALUES (
                    $spliceId, $runId, $graphVersionBefore, $graphVersionAfter, $idempotencyKey, $requestSha256, $responseJson, $createdAtUtc
                );
                """);
            cmd.Parameters.AddWithValue("$spliceId", operation.SpliceId);
            cmd.Parameters.AddWithValue("$runId", operation.RunId);
            cmd.Parameters.AddWithValue("$graphVersionBefore", operation.GraphVersionBefore);
            cmd.Parameters.AddWithValue("$graphVersionAfter", operation.GraphVersionAfter);
            cmd.Parameters.AddWithValue("$idempotencyKey", operation.IdempotencyKey);
            cmd.Parameters.AddWithValue("$requestSha256", operation.RequestSha256);
            cmd.Parameters.AddWithValue("$responseJson", operation.ResponseJson);
            cmd.Parameters.AddWithValue("$createdAtUtc", operation.CreatedAtUtc.ToString("O"));
            cmd.ExecuteNonQuery();
            return 0;
        });
    }

    public IReadOnlyList<WorkflowSpliceOperationRecord> ListSpliceOperations(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return [];
        }

        return ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT SpliceId, RunId, GraphVersionBefore, GraphVersionAfter, IdempotencyKey, RequestSha256, ResponseJson, CreatedAtUtc
                FROM WorkflowSpliceOperations
                WHERE RunId = $runId
                ORDER BY CreatedAtUtc ASC, SpliceId ASC;
                """);
            cmd.Parameters.AddWithValue("$runId", runId.Trim());
            List<WorkflowSpliceOperationRecord> list = [];
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadSpliceOperation(reader));
            }

            return list;
        });
    }

    private static WorkflowSpliceOperationRecord ReadSpliceOperation(SqliteDataReader reader)
    {
        return new WorkflowSpliceOperationRecord
        {
            SpliceId = reader.GetString(0),
            RunId = reader.GetString(1),
            GraphVersionBefore = reader.GetInt32(2),
            GraphVersionAfter = reader.GetInt32(3),
            IdempotencyKey = reader.GetString(4),
            RequestSha256 = reader.GetString(5),
            ResponseJson = reader.GetString(6),
            CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(7), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind)
        };
    }

    public WorkflowRunRecord? GetRun(string runId)
    {
        return ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, $"""
                SELECT {RunSelectColumns}
                FROM WorkflowRuns
                WHERE RunId = $runId;
                """);
            cmd.Parameters.AddWithValue("$runId", runId);
            using SqliteDataReader reader = cmd.ExecuteReader();
            return reader.Read() ? ReadRun(reader) : null;
        });
    }

    public WorkflowRunRecord? GetLatestRunByTaskId(long taskId)
    {
        return ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, $"""
                SELECT {RunSelectColumns}
                FROM WorkflowRuns
                WHERE TaskId = $taskId
                ORDER BY CreatedAtUtc DESC, RunId DESC
                LIMIT 1;
                """);
            cmd.Parameters.AddWithValue("$taskId", taskId);
            using SqliteDataReader reader = cmd.ExecuteReader();
            return reader.Read() ? ReadRun(reader) : null;
        });
    }

    public WorkflowRunRecord? GetActiveRunByTaskId(long taskId)
    {
        return ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, $"""
                SELECT {RunSelectColumns}
                FROM WorkflowRuns
                WHERE TaskId = $taskId
                  AND Status IN (0, 1, 2, 3)
                ORDER BY CreatedAtUtc DESC, RunId DESC
                LIMIT 1;
                """);
            cmd.Parameters.AddWithValue("$taskId", taskId);
            using SqliteDataReader reader = cmd.ExecuteReader();
            return reader.Read() ? ReadRun(reader) : null;
        });
    }

    public IReadOnlyList<WorkflowRunRecord> ListRuns(
        WorkflowCarrierKind? carrierKind = null,
        WorkflowRunStatus? status = null,
        bool activeOnly = false,
        int limit = 100,
        int offset = 0)
    {
        return ExecuteWithScopedConnection((conn, tx) =>
        {
            List<string> conditions = [];
            if (carrierKind.HasValue)
            {
                conditions.Add("CarrierKind = $carrierKind");
            }

            if (status.HasValue)
            {
                conditions.Add("Status = $status");
            }
            else if (activeOnly)
            {
                conditions.Add("Status IN (0, 1, 2, 3)");
            }

            string whereClause = conditions.Count > 0 ? "WHERE " + string.Join(" AND ", conditions) : string.Empty;
            using SqliteCommand cmd = CreateCommand(conn, tx, $"""
                SELECT {RunSelectColumns}
                FROM WorkflowRuns
                {whereClause}
                ORDER BY UpdatedAtUtc DESC, RunId DESC
                LIMIT $limit OFFSET $offset;
                """);
            if (carrierKind.HasValue)
            {
                cmd.Parameters.AddWithValue("$carrierKind", (int)carrierKind.Value);
            }

            if (status.HasValue)
            {
                cmd.Parameters.AddWithValue("$status", (int)status.Value);
            }

            cmd.Parameters.AddWithValue("$limit", Math.Clamp(limit, 1, 1000));
            cmd.Parameters.AddWithValue("$offset", Math.Max(0, offset));

            List<WorkflowRunRecord> list = [];
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadRun(reader));
            }

            return list;
        });
    }

    public IReadOnlyList<WorkflowRunRecord> ListChildRuns(string parentRunId, bool activeOnly = false)
    {
        if (string.IsNullOrWhiteSpace(parentRunId))
        {
            return [];
        }

        return ExecuteWithScopedConnection((conn, tx) =>
        {
            string activeCondition = activeOnly ? " AND Status IN (0, 1, 2, 3)" : string.Empty;
            using SqliteCommand cmd = CreateCommand(conn, tx, $"""
                SELECT {RunSelectColumns}
                FROM WorkflowRuns
                WHERE ParentRunId = $parentRunId{activeCondition}
                ORDER BY CreatedAtUtc ASC, RunId ASC;
                """);
            cmd.Parameters.AddWithValue("$parentRunId", parentRunId.Trim());
            List<WorkflowRunRecord> list = [];
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadRun(reader));
            }

            return list;
        });
    }

    public IReadOnlyList<WorkflowRunRecord> ListRunsByRootRunId(string rootRunId, bool activeOnly = false)
    {
        if (string.IsNullOrWhiteSpace(rootRunId))
        {
            return [];
        }

        return ExecuteWithScopedConnection((conn, tx) =>
        {
            string activeCondition = activeOnly ? " AND Status IN (0, 1, 2, 3)" : string.Empty;
            using SqliteCommand cmd = CreateCommand(conn, tx, $"""
                SELECT {RunSelectColumns}
                FROM WorkflowRuns
                WHERE (RootRunId = $rootRunId OR RunId = $rootRunId){activeCondition}
                ORDER BY DelegationDepth ASC, CreatedAtUtc ASC, RunId ASC;
                """);
            cmd.Parameters.AddWithValue("$rootRunId", rootRunId.Trim());
            List<WorkflowRunRecord> list = [];
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadRun(reader));
            }

            return list;
        });
    }

    public void InsertStepExecution(WorkflowStepExecutionRecord execution)
    {
        ArgumentNullException.ThrowIfNull(execution);
        ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                INSERT INTO WorkflowStepExecutions (
                    ExecutionId, RunId, Sequence, StepId, StepKind, SubflowInstanceId, SubflowDomainId,
                    GlobalAttempt, LoopIteration, StepToken, Status, SessionId, AdapterName, Model,
                    TestRunId, CandidateFingerprint, Verdict, NextStepId, TransitionEdgeKind, OutputJson,
                    Error, InputTokens, OutputTokens, CachedTokens, EstimatedCostUsd, UsageSource,
                    AdvanceRejectionCount, StartedAtUtc, EndedAtUtc,
                    ParentExecutionId, ParallelBranchId, RoundIndex, MetricsJson, BeforeCheckpointId, AfterCheckpointId,
                    ReworkCauseKind, ReworkCauseConfidence, ReworkCauseNote,
                    FlakyAutoRetried, IdleNudgedAtUtc, IdleEscalatedAtUtc
                ) VALUES (
                    $executionId, $runId, $sequence, $stepId, $stepKind, $subflowInstanceId, $subflowDomainId,
                    $globalAttempt, $loopIteration, $stepToken, $status, $sessionId, $adapterName, $model,
                    $testRunId, $candidateFingerprint, $verdict, $nextStepId, $transitionEdgeKind, $outputJson,
                    $error, $inputTokens, $outputTokens, $cachedTokens, $estimatedCostUsd, $usageSource,
                    $advanceRejectionCount, $startedAtUtc, $endedAtUtc,
                    $parentExecutionId, $parallelBranchId, $roundIndex, $metricsJson, $beforeCheckpointId, $afterCheckpointId,
                    $reworkCauseKind, $reworkCauseConfidence, $reworkCauseNote,
                    $flakyAutoRetried, $idleNudgedAtUtc, $idleEscalatedAtUtc
                );
                """);
            BindExecutionParameters(cmd, execution);
            cmd.ExecuteNonQuery();
            return 0;
        });
    }

    public void UpdateStepExecution(WorkflowStepExecutionRecord execution)
    {
        ArgumentNullException.ThrowIfNull(execution);
        ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                UPDATE WorkflowStepExecutions SET
                    Sequence = $sequence,
                    StepId = $stepId,
                    StepKind = $stepKind,
                    SubflowInstanceId = $subflowInstanceId,
                    SubflowDomainId = $subflowDomainId,
                    GlobalAttempt = $globalAttempt,
                    LoopIteration = $loopIteration,
                    StepToken = $stepToken,
                    Status = $status,
                    SessionId = $sessionId,
                    AdapterName = $adapterName,
                    Model = $model,
                    TestRunId = $testRunId,
                    CandidateFingerprint = $candidateFingerprint,
                    Verdict = $verdict,
                    NextStepId = $nextStepId,
                    TransitionEdgeKind = $transitionEdgeKind,
                    OutputJson = $outputJson,
                    Error = $error,
                    InputTokens = $inputTokens,
                    OutputTokens = $outputTokens,
                    CachedTokens = $cachedTokens,
                    EstimatedCostUsd = $estimatedCostUsd,
                    UsageSource = $usageSource,
                    AdvanceRejectionCount = $advanceRejectionCount,
                    StartedAtUtc = $startedAtUtc,
                    EndedAtUtc = $endedAtUtc,
                    ParentExecutionId = $parentExecutionId,
                    ParallelBranchId = $parallelBranchId,
                    RoundIndex = $roundIndex,
                    MetricsJson = $metricsJson,
                    BeforeCheckpointId = $beforeCheckpointId,
                    AfterCheckpointId = $afterCheckpointId,
                    ReworkCauseKind = $reworkCauseKind,
                    ReworkCauseConfidence = $reworkCauseConfidence,
                    ReworkCauseNote = $reworkCauseNote,
                    FlakyAutoRetried = $flakyAutoRetried,
                    IdleNudgedAtUtc = $idleNudgedAtUtc,
                    IdleEscalatedAtUtc = $idleEscalatedAtUtc
                WHERE ExecutionId = $executionId;
                """);
            BindExecutionParameters(cmd, execution);
            int affected = cmd.ExecuteNonQuery();
            if (affected == 0)
            {
                throw new InvalidOperationException($"步骤执行记录 '{execution.ExecutionId}' 不存在，无法更新。");
            }

            return affected;
        });
    }

    public bool UpdateStepReworkCause(
        string executionId,
        Enum_ReworkCauseKind causeKind,
        Enum_CauseConfidence confidence,
        string? note)
    {
        if (string.IsNullOrWhiteSpace(executionId))
        {
            return false;
        }

        string? normalizedNote = string.IsNullOrWhiteSpace(note) ? null : note.Trim();
        return ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                UPDATE WorkflowStepExecutions SET
                    ReworkCauseKind = $reworkCauseKind,
                    ReworkCauseConfidence = $reworkCauseConfidence,
                    ReworkCauseNote = $reworkCauseNote
                WHERE ExecutionId = $executionId;
                """);
            cmd.Parameters.AddWithValue("$reworkCauseKind", (int)causeKind);
            cmd.Parameters.AddWithValue("$reworkCauseConfidence", (int)confidence);
            cmd.Parameters.AddWithValue("$reworkCauseNote", (object?)normalizedNote ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$executionId", executionId.Trim());
            return cmd.ExecuteNonQuery() > 0;
        });
    }

    public bool TryMarkStepFlakyAutoRetried(string runId, string executionId)
    {
        if (string.IsNullOrWhiteSpace(runId) || string.IsNullOrWhiteSpace(executionId))
        {
            return false;
        }

        return ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                UPDATE WorkflowStepExecutions
                SET FlakyAutoRetried = 1
                WHERE RunId = $runId
                  AND ExecutionId = $executionId
                  AND FlakyAutoRetried = 0;
                """);
            cmd.Parameters.AddWithValue("$runId", runId.Trim());
            cmd.Parameters.AddWithValue("$executionId", executionId.Trim());
            return cmd.ExecuteNonQuery() == 1;
        });
    }

    public bool TryMarkStepIdleNudged(string runId, string executionId, DateTimeOffset utcNow)
    {
        if (string.IsNullOrWhiteSpace(runId) || string.IsNullOrWhiteSpace(executionId))
        {
            return false;
        }

        return ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                UPDATE WorkflowStepExecutions
                SET IdleNudgedAtUtc = $utcNow
                WHERE RunId = $runId
                  AND ExecutionId = $executionId
                  AND IdleNudgedAtUtc IS NULL
                  AND EndedAtUtc IS NULL;
                """);
            cmd.Parameters.AddWithValue("$utcNow", utcNow.ToString("O"));
            cmd.Parameters.AddWithValue("$runId", runId.Trim());
            cmd.Parameters.AddWithValue("$executionId", executionId.Trim());
            return cmd.ExecuteNonQuery() == 1;
        });
    }

    public bool TryMarkStepIdleEscalated(string runId, string executionId, DateTimeOffset utcNow)
    {
        if (string.IsNullOrWhiteSpace(runId) || string.IsNullOrWhiteSpace(executionId))
        {
            return false;
        }

        return ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                UPDATE WorkflowStepExecutions
                SET IdleEscalatedAtUtc = $utcNow
                WHERE RunId = $runId
                  AND ExecutionId = $executionId
                  AND IdleEscalatedAtUtc IS NULL
                  AND EndedAtUtc IS NULL;
                """);
            cmd.Parameters.AddWithValue("$utcNow", utcNow.ToString("O"));
            cmd.Parameters.AddWithValue("$runId", runId.Trim());
            cmd.Parameters.AddWithValue("$executionId", executionId.Trim());
            return cmd.ExecuteNonQuery() == 1;
        });
    }

    public bool TryMarkStepIdleWatchdog(
        string runId,
        string executionId,
        DateTimeOffset? nudgedAtUtc,
        DateTimeOffset? escalatedAtUtc)
    {
        if (string.IsNullOrWhiteSpace(runId) || string.IsNullOrWhiteSpace(executionId))
        {
            return false;
        }

        if (!nudgedAtUtc.HasValue && !escalatedAtUtc.HasValue)
        {
            return false;
        }

        if (nudgedAtUtc.HasValue && !escalatedAtUtc.HasValue)
        {
            return TryMarkStepIdleNudged(runId, executionId, nudgedAtUtc.Value);
        }

        if (!nudgedAtUtc.HasValue && escalatedAtUtc.HasValue)
        {
            return TryMarkStepIdleEscalated(runId, executionId, escalatedAtUtc.Value);
        }

        return ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                UPDATE WorkflowStepExecutions
                SET IdleNudgedAtUtc = $nudgedAtUtc,
                    IdleEscalatedAtUtc = $escalatedAtUtc
                WHERE RunId = $runId
                  AND ExecutionId = $executionId
                  AND IdleNudgedAtUtc IS NULL
                  AND IdleEscalatedAtUtc IS NULL
                  AND EndedAtUtc IS NULL;
                """);
            cmd.Parameters.AddWithValue("$nudgedAtUtc", nudgedAtUtc!.Value.ToString("O"));
            cmd.Parameters.AddWithValue("$escalatedAtUtc", escalatedAtUtc!.Value.ToString("O"));
            cmd.Parameters.AddWithValue("$runId", runId.Trim());
            cmd.Parameters.AddWithValue("$executionId", executionId.Trim());
            return cmd.ExecuteNonQuery() == 1;
        });
    }

    public WorkflowStepExecutionRecord? GetStepExecution(string executionId)
    {
        return ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, $"""
                SELECT {ExecutionSelectColumns}
                FROM WorkflowStepExecutions
                WHERE ExecutionId = $executionId;
                """);
            cmd.Parameters.AddWithValue("$executionId", executionId);
            using SqliteDataReader reader = cmd.ExecuteReader();
            return reader.Read() ? ReadExecution(reader) : null;
        });
    }

    public IReadOnlyList<WorkflowStepExecutionRecord> GetStepExecutions(string runId)
    {
        return ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, $"""
                SELECT {ExecutionSelectColumns}
                FROM WorkflowStepExecutions
                WHERE RunId = $runId
                ORDER BY Sequence ASC, ExecutionId ASC;
                """);
            cmd.Parameters.AddWithValue("$runId", runId);
            List<WorkflowStepExecutionRecord> list = [];
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadExecution(reader));
            }

            return list;
        });
    }

    public IReadOnlyList<string> PruneTerminalRuns(
        WorkflowCarrierKind carrierKind,
        int maxKeepCount,
        TimeSpan maxAge,
        DateTimeOffset nowUtc)
    {
        return ExecuteInTransaction(() => ExecuteWithScopedConnection((conn, tx) =>
        {
            List<(string RunId, DateTimeOffset CompletedOrUpdated, bool HasActiveTreeSibling)> terminalRuns = [];
            using (SqliteCommand selectCmd = CreateCommand(conn, tx, """
                SELECT RunId,
                       COALESCE(CompletedAtUtc, UpdatedAtUtc),
                       EXISTS (
                           SELECT 1
                           FROM WorkflowRuns active
                           WHERE active.CarrierKind = $carrierKind
                             AND active.Status NOT IN (4, 5, 6, 7)
                             AND COALESCE(NULLIF(active.RootRunId, ''), active.RunId) = COALESCE(NULLIF(WorkflowRuns.RootRunId, ''), WorkflowRuns.RunId)
                       )
                FROM WorkflowRuns
                WHERE CarrierKind = $carrierKind
                  AND Status IN (4, 5, 6, 7)
                ORDER BY COALESCE(CompletedAtUtc, UpdatedAtUtc) DESC, RunId DESC;
                """))
            {
                selectCmd.Parameters.AddWithValue("$carrierKind", (int)carrierKind);
                using SqliteDataReader reader = selectCmd.ExecuteReader();
                while (reader.Read())
                {
                    string id = reader.GetString(0);
                    DateTimeOffset ts = DateTimeOffset.Parse(reader.GetString(1), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind);
                    bool hasActiveTreeSibling = reader.GetInt64(2) != 0;
                    terminalRuns.Add((id, ts, hasActiveTreeSibling));
                }
            }

            DateTimeOffset cutoff = nowUtc - maxAge;
            int keepLimit = Math.Max(0, maxKeepCount);
            List<string> toDelete = [];
            for (int i = 0; i < terminalRuns.Count; i++)
            {
                bool expired = terminalRuns[i].CompletedOrUpdated < cutoff;
                bool overCount = i >= keepLimit && !terminalRuns[i].HasActiveTreeSibling;
                if (expired || overCount)
                {
                    toDelete.Add(terminalRuns[i].RunId);
                }
            }

            foreach (string runId in toDelete)
            {
                using SqliteCommand delSplice = CreateCommand(conn, tx, "DELETE FROM WorkflowSpliceOperations WHERE RunId = $runId;");
                delSplice.Parameters.AddWithValue("$runId", runId);
                delSplice.ExecuteNonQuery();

                using SqliteCommand delExec = CreateCommand(conn, tx, "DELETE FROM WorkflowStepExecutions WHERE RunId = $runId;");
                delExec.Parameters.AddWithValue("$runId", runId);
                delExec.ExecuteNonQuery();

                using SqliteCommand delRun = CreateCommand(conn, tx, "DELETE FROM WorkflowRuns WHERE RunId = $runId;");
                delRun.Parameters.AddWithValue("$runId", runId);
                delRun.ExecuteNonQuery();
            }

            return (IReadOnlyList<string>)toDelete;
        }));
    }

    private const string RunSelectColumns = """
        RunId, CarrierKind, TaskId, RepoId, WorkflowId, WorkflowName, WorkflowSourceSha256,
        CompiledGraphJson, InputsJson, Status, CurrentStepId, CurrentExecutionId, ActiveSubflowDomainId,
        CurrentStepToken, ApprovalNonce, TotalStepsExecuted, StepGlobalAttemptsJson,
        LoopDomainIterationsJson, StepOutputsJson, StorageDirPath, SessionId, AdapterName, Model,
        LastError, OutcomeSummary, CreatedAtUtc, UpdatedAtUtc, CompletedAtUtc,
        ActiveParallelBranchesJson, TotalInputTokens, TotalOutputTokens, TotalCachedTokens,
        TotalEstimatedCostUsd, BudgetExceededTriggered, CurrentRound, RoundStartCheckpointId, LastCheckpointId,
        GraphVersion, SpliceHistoryJson,
        ParentRunId, RootRunId, DelegationDepth, AllocatedMaxTokens, AllocatedMaxCostUsd,
        EffectiveDispatchMode, IsolationGuarantee,
        SessionSlotsJson, ReviewCheckpointsJson, ReviewBranchStatesJson,
        CreatorSessionId, CreatorAdapterName, OrchestratorTokenHash, StepDomainAttemptsJson
        """;

    private const string ExecutionSelectColumns = """
        ExecutionId, RunId, Sequence, StepId, StepKind, SubflowInstanceId, SubflowDomainId,
        GlobalAttempt, LoopIteration, StepToken, Status, SessionId, AdapterName, Model,
        TestRunId, CandidateFingerprint, Verdict, NextStepId, TransitionEdgeKind, OutputJson,
        Error, InputTokens, OutputTokens, CachedTokens, EstimatedCostUsd, UsageSource,
        AdvanceRejectionCount, StartedAtUtc, EndedAtUtc,
        ParentExecutionId, ParallelBranchId, RoundIndex, MetricsJson, BeforeCheckpointId, AfterCheckpointId,
        ReworkCauseKind, ReworkCauseConfidence, ReworkCauseNote,
        FlakyAutoRetried, IdleNudgedAtUtc, IdleEscalatedAtUtc
        """;

    private static void BindRunParameters(SqliteCommand cmd, WorkflowRunRecord run)
    {
        cmd.Parameters.AddWithValue("$runId", run.RunId);
        cmd.Parameters.AddWithValue("$carrierKind", (int)run.CarrierKind);
        cmd.Parameters.AddWithValue("$taskId", (object?)run.TaskId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$repoId", (object?)run.RepoId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$workflowId", run.WorkflowId);
        cmd.Parameters.AddWithValue("$workflowName", run.WorkflowName);
        cmd.Parameters.AddWithValue("$workflowSourceSha256", run.WorkflowSourceSha256);
        cmd.Parameters.AddWithValue("$compiledGraphJson", run.CompiledGraphJson);
        cmd.Parameters.AddWithValue("$inputsJson", run.InputsJson);
        cmd.Parameters.AddWithValue("$status", (int)run.Status);
        cmd.Parameters.AddWithValue("$currentStepId", (object?)run.CurrentStepId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$currentExecutionId", (object?)run.CurrentExecutionId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$activeSubflowDomainId", (object?)run.ActiveSubflowDomainId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$currentStepToken", (object?)run.CurrentStepToken ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$approvalNonce", (object?)run.ApprovalNonce ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$totalStepsExecuted", run.TotalStepsExecuted);
        cmd.Parameters.AddWithValue("$stepGlobalAttemptsJson", JsonSerializer.Serialize(run.StepGlobalAttempts, BoardJsonOptions.McpCompact));
        cmd.Parameters.AddWithValue("$loopDomainIterationsJson", JsonSerializer.Serialize(run.LoopDomainIterations, BoardJsonOptions.McpCompact));
        cmd.Parameters.AddWithValue("$stepOutputsJson", JsonSerializer.Serialize(run.StepOutputs, BoardJsonOptions.McpCompact));
        cmd.Parameters.AddWithValue("$storageDirPath", (object?)run.StorageDirPath ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$sessionId", (object?)run.SessionId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$adapterName", (object?)run.AdapterName ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$model", (object?)run.Model ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$lastError", (object?)run.LastError ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$outcomeSummary", (object?)run.OutcomeSummary ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$createdAtUtc", run.CreatedAtUtc.ToString("O"));
        cmd.Parameters.AddWithValue("$updatedAtUtc", run.UpdatedAtUtc.ToString("O"));
        cmd.Parameters.AddWithValue("$completedAtUtc", run.CompletedAtUtc.HasValue ? run.CompletedAtUtc.Value.ToString("O") : DBNull.Value);
        cmd.Parameters.AddWithValue("$activeParallelBranchesJson", JsonSerializer.Serialize(run.ActiveParallelBranches ?? [], BoardJsonOptions.McpCompact));
        cmd.Parameters.AddWithValue("$totalInputTokens", Math.Max(0L, run.TotalInputTokens));
        cmd.Parameters.AddWithValue("$totalOutputTokens", Math.Max(0L, run.TotalOutputTokens));
        cmd.Parameters.AddWithValue("$totalCachedTokens", Math.Max(0L, run.TotalCachedTokens));
        cmd.Parameters.AddWithValue("$totalEstimatedCostUsd", (double)Math.Max(0m, run.TotalEstimatedCostUsd));
        cmd.Parameters.AddWithValue("$budgetExceededTriggered", run.BudgetExceededTriggered ? 1 : 0);
        cmd.Parameters.AddWithValue("$currentRound", Math.Max(1, run.CurrentRound));
        cmd.Parameters.AddWithValue("$roundStartCheckpointId", (object?)run.RoundStartCheckpointId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$lastCheckpointId", (object?)run.LastCheckpointId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$graphVersion", Math.Max(1, run.GraphVersion));
        cmd.Parameters.AddWithValue("$spliceHistoryJson", (object?)run.SpliceHistoryJson ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$parentRunId", (object?)run.ParentRunId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$rootRunId", (object?)run.RootRunId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$delegationDepth", Math.Max(0, run.DelegationDepth));
        cmd.Parameters.AddWithValue("$allocatedMaxTokens", run.AllocatedMaxTokens.HasValue ? Math.Max(0L, run.AllocatedMaxTokens.Value) : DBNull.Value);
        cmd.Parameters.AddWithValue("$allocatedMaxCostUsd", run.AllocatedMaxCostUsd.HasValue ? (double)Math.Max(0m, run.AllocatedMaxCostUsd.Value) : DBNull.Value);
        cmd.Parameters.AddWithValue("$effectiveDispatchMode", (object?)run.EffectiveDispatchMode ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$isolationGuarantee", (object?)run.IsolationGuarantee ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$sessionSlotsJson", JsonSerializer.Serialize(run.SessionSlots ?? new Dictionary<string, WorkflowSessionSlot>(StringComparer.Ordinal), BoardJsonOptions.McpCompact));
        cmd.Parameters.AddWithValue("$reviewCheckpointsJson", JsonSerializer.Serialize(run.ReviewCheckpoints ?? new Dictionary<string, string>(StringComparer.Ordinal), BoardJsonOptions.McpCompact));
        cmd.Parameters.AddWithValue("$reviewBranchStatesJson", JsonSerializer.Serialize(run.ReviewBranchStates ?? new Dictionary<string, WorkflowReviewBranchState>(StringComparer.Ordinal), BoardJsonOptions.McpCompact));
        cmd.Parameters.AddWithValue("$creatorSessionId", (object?)run.CreatorSessionId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$creatorAdapterName", (object?)run.CreatorAdapterName ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$orchestratorTokenHash", (object?)run.OrchestratorTokenHash ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$stepDomainAttemptsJson", JsonSerializer.Serialize(run.StepDomainAttempts ?? new Dictionary<string, int>(StringComparer.Ordinal), BoardJsonOptions.McpCompact));
    }

    private static WorkflowRunRecord ReadRun(SqliteDataReader reader)
    {
        string attemptsJson = reader.IsDBNull(16) ? "{}" : reader.GetString(16);
        string loopsJson = reader.IsDBNull(17) ? "{}" : reader.GetString(17);
        string outputsJson = reader.IsDBNull(18) ? "{}" : reader.GetString(18);
        string parallelBranchesJson = reader.IsDBNull(28) ? "[]" : reader.GetString(28);
        string? sessionSlotsJson = reader.IsDBNull(46) ? null : reader.GetString(46);
        string? reviewCheckpointsJson = reader.IsDBNull(47) ? null : reader.GetString(47);
        string? reviewBranchStatesJson = reader.IsDBNull(48) ? null : reader.GetString(48);
        string? domainAttemptsJson = reader.FieldCount > 52 && !reader.IsDBNull(52) ? reader.GetString(52) : null;

        return new WorkflowRunRecord
        {
            RunId = reader.GetString(0),
            CarrierKind = (WorkflowCarrierKind)reader.GetInt32(1),
            TaskId = reader.IsDBNull(2) ? null : reader.GetInt64(2),
            RepoId = reader.IsDBNull(3) ? null : reader.GetString(3),
            WorkflowId = reader.GetString(4),
            WorkflowName = reader.GetString(5),
            WorkflowSourceSha256 = reader.GetString(6),
            CompiledGraphJson = reader.GetString(7),
            InputsJson = reader.GetString(8),
            Status = (WorkflowRunStatus)reader.GetInt32(9),
            CurrentStepId = reader.IsDBNull(10) ? null : reader.GetString(10),
            CurrentExecutionId = reader.IsDBNull(11) ? null : reader.GetString(11),
            ActiveSubflowDomainId = reader.IsDBNull(12) ? null : reader.GetString(12),
            CurrentStepToken = reader.IsDBNull(13) ? null : reader.GetString(13),
            ApprovalNonce = reader.IsDBNull(14) ? null : reader.GetString(14),
            TotalStepsExecuted = reader.GetInt32(15),
            StepGlobalAttempts = DeserializeDict<int>(attemptsJson),
            StepDomainAttempts = DeserializeDict<int>(domainAttemptsJson),
            LoopDomainIterations = DeserializeDict<int>(loopsJson),
            StepOutputs = DeserializeDict<WorkflowStepOutput>(outputsJson),
            StorageDirPath = reader.IsDBNull(19) ? null : reader.GetString(19),
            SessionId = reader.IsDBNull(20) ? null : reader.GetString(20),
            AdapterName = reader.IsDBNull(21) ? null : reader.GetString(21),
            Model = reader.IsDBNull(22) ? null : reader.GetString(22),
            LastError = reader.IsDBNull(23) ? null : reader.GetString(23),
            OutcomeSummary = reader.IsDBNull(24) ? null : reader.GetString(24),
            CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(25), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind),
            UpdatedAtUtc = DateTimeOffset.Parse(reader.GetString(26), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind),
            CompletedAtUtc = reader.IsDBNull(27)
                ? null
                : DateTimeOffset.Parse(reader.GetString(27), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind),
            ActiveParallelBranches = DeserializeList<WorkflowActiveParallelBranch>(parallelBranchesJson),
            TotalInputTokens = reader.IsDBNull(29) ? 0L : reader.GetInt64(29),
            TotalOutputTokens = reader.IsDBNull(30) ? 0L : reader.GetInt64(30),
            TotalCachedTokens = reader.IsDBNull(31) ? 0L : reader.GetInt64(31),
            TotalEstimatedCostUsd = reader.IsDBNull(32) ? 0m : Convert.ToDecimal(reader.GetDouble(32), CultureInfo.InvariantCulture),
            BudgetExceededTriggered = !reader.IsDBNull(33) && reader.GetInt32(33) != 0,
            CurrentRound = reader.IsDBNull(34) ? 1 : Math.Max(1, reader.GetInt32(34)),
            RoundStartCheckpointId = reader.IsDBNull(35) ? null : reader.GetString(35),
            LastCheckpointId = reader.IsDBNull(36) ? null : reader.GetString(36),
            GraphVersion = reader.IsDBNull(37) ? 1 : Math.Max(1, reader.GetInt32(37)),
            SpliceHistoryJson = reader.IsDBNull(38) ? null : reader.GetString(38),
            ParentRunId = reader.IsDBNull(39) ? null : reader.GetString(39),
            RootRunId = reader.IsDBNull(40) ? null : reader.GetString(40),
            DelegationDepth = reader.IsDBNull(41) ? 0 : Math.Max(0, reader.GetInt32(41)),
            AllocatedMaxTokens = reader.IsDBNull(42) ? null : reader.GetInt64(42),
            AllocatedMaxCostUsd = reader.IsDBNull(43) ? null : Convert.ToDecimal(reader.GetDouble(43), CultureInfo.InvariantCulture),
            EffectiveDispatchMode = reader.IsDBNull(44) ? null : reader.GetString(44),
            IsolationGuarantee = reader.IsDBNull(45) ? null : reader.GetString(45),
            SessionSlots = DeserializeDict<WorkflowSessionSlot>(sessionSlotsJson),
            ReviewCheckpoints = DeserializeDict<string>(reviewCheckpointsJson),
            ReviewBranchStates = DeserializeDict<WorkflowReviewBranchState>(reviewBranchStatesJson),
            CreatorSessionId = reader.IsDBNull(49) ? null : reader.GetString(49),
            CreatorAdapterName = reader.IsDBNull(50) ? null : reader.GetString(50),
            OrchestratorTokenHash = reader.IsDBNull(51) ? null : reader.GetString(51)
        };
    }

    private static void BindExecutionParameters(SqliteCommand cmd, WorkflowStepExecutionRecord execution)
    {
        cmd.Parameters.AddWithValue("$executionId", execution.ExecutionId);
        cmd.Parameters.AddWithValue("$runId", execution.RunId);
        cmd.Parameters.AddWithValue("$sequence", execution.Sequence);
        cmd.Parameters.AddWithValue("$stepId", execution.StepId);
        cmd.Parameters.AddWithValue("$stepKind", (int)execution.StepKind);
        cmd.Parameters.AddWithValue("$subflowInstanceId", (object?)execution.SubflowInstanceId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$subflowDomainId", (object?)execution.SubflowDomainId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$globalAttempt", execution.GlobalAttempt);
        cmd.Parameters.AddWithValue("$loopIteration", execution.LoopIteration);
        cmd.Parameters.AddWithValue("$stepToken", execution.StepToken);
        cmd.Parameters.AddWithValue("$status", (int)execution.Status);
        cmd.Parameters.AddWithValue("$sessionId", (object?)execution.SessionId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$adapterName", (object?)execution.AdapterName ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$model", (object?)execution.Model ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$testRunId", (object?)execution.TestRunId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$candidateFingerprint", (object?)execution.CandidateFingerprint ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$verdict", (object?)execution.Verdict ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$nextStepId", (object?)execution.NextStepId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$transitionEdgeKind", (object?)execution.TransitionEdgeKind ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$outputJson", execution.Output is not null
            ? JsonSerializer.Serialize(execution.Output, BoardJsonOptions.McpCompact)
            : DBNull.Value);
        cmd.Parameters.AddWithValue("$error", (object?)execution.Error ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$inputTokens", Math.Max(0L, execution.InputTokens));
        cmd.Parameters.AddWithValue("$outputTokens", Math.Max(0L, execution.OutputTokens));
        cmd.Parameters.AddWithValue("$cachedTokens", Math.Max(0L, execution.CachedTokens));
        cmd.Parameters.AddWithValue("$estimatedCostUsd", (double)Math.Max(0m, execution.EstimatedCostUsd));
        cmd.Parameters.AddWithValue("$usageSource", (object?)execution.UsageSource ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$advanceRejectionCount", Math.Max(0, execution.AdvanceRejectionCount));
        cmd.Parameters.AddWithValue("$startedAtUtc", execution.StartedAtUtc.ToString("O"));
        cmd.Parameters.AddWithValue("$endedAtUtc", execution.EndedAtUtc.HasValue ? execution.EndedAtUtc.Value.ToString("O") : DBNull.Value);
        cmd.Parameters.AddWithValue("$parentExecutionId", (object?)execution.ParentExecutionId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$parallelBranchId", (object?)execution.ParallelBranchId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$roundIndex", Math.Max(1, execution.RoundIndex));
        cmd.Parameters.AddWithValue("$metricsJson", (object?)execution.MetricsJson ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$beforeCheckpointId", (object?)execution.BeforeCheckpointId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$afterCheckpointId", (object?)execution.AfterCheckpointId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$reworkCauseKind", (int)execution.ReworkCauseKind);
        cmd.Parameters.AddWithValue("$reworkCauseConfidence", (int)execution.ReworkCauseConfidence);
        cmd.Parameters.AddWithValue("$reworkCauseNote", (object?)execution.ReworkCauseNote ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$flakyAutoRetried", execution.FlakyAutoRetried ? 1 : 0);
        cmd.Parameters.AddWithValue("$idleNudgedAtUtc", execution.IdleNudgedAtUtc.HasValue ? execution.IdleNudgedAtUtc.Value.ToString("O") : DBNull.Value);
        cmd.Parameters.AddWithValue("$idleEscalatedAtUtc", execution.IdleEscalatedAtUtc.HasValue ? execution.IdleEscalatedAtUtc.Value.ToString("O") : DBNull.Value);
    }

    private static WorkflowStepExecutionRecord ReadExecution(SqliteDataReader reader)
    {
        return new WorkflowStepExecutionRecord
        {
            ExecutionId = reader.GetString(0),
            RunId = reader.GetString(1),
            Sequence = reader.GetInt32(2),
            StepId = reader.GetString(3),
            StepKind = (WorkflowStepKind)reader.GetInt32(4),
            SubflowInstanceId = reader.IsDBNull(5) ? null : reader.GetString(5),
            SubflowDomainId = reader.IsDBNull(6) ? null : reader.GetString(6),
            GlobalAttempt = reader.GetInt32(7),
            LoopIteration = reader.GetInt32(8),
            StepToken = reader.GetString(9),
            Status = (WorkflowStepExecutionStatus)reader.GetInt32(10),
            SessionId = reader.IsDBNull(11) ? null : reader.GetString(11),
            AdapterName = reader.IsDBNull(12) ? null : reader.GetString(12),
            Model = reader.IsDBNull(13) ? null : reader.GetString(13),
            TestRunId = reader.IsDBNull(14) ? null : reader.GetString(14),
            CandidateFingerprint = reader.IsDBNull(15) ? null : reader.GetString(15),
            Verdict = reader.IsDBNull(16) ? null : reader.GetString(16),
            NextStepId = reader.IsDBNull(17) ? null : reader.GetString(17),
            TransitionEdgeKind = reader.IsDBNull(18) ? null : reader.GetString(18),
            Output = reader.IsDBNull(19)
                ? null
                : JsonSerializer.Deserialize<WorkflowStepOutput>(reader.GetString(19), BoardJsonOptions.McpCompact),
            Error = reader.IsDBNull(20) ? null : reader.GetString(20),
            InputTokens = reader.IsDBNull(21) ? 0L : reader.GetInt64(21),
            OutputTokens = reader.IsDBNull(22) ? 0L : reader.GetInt64(22),
            CachedTokens = reader.IsDBNull(23) ? 0L : reader.GetInt64(23),
            EstimatedCostUsd = reader.IsDBNull(24) ? 0m : Convert.ToDecimal(reader.GetDouble(24), CultureInfo.InvariantCulture),
            UsageSource = reader.IsDBNull(25) ? null : reader.GetString(25),
            AdvanceRejectionCount = reader.IsDBNull(26) ? 0 : reader.GetInt32(26),
            StartedAtUtc = DateTimeOffset.Parse(reader.GetString(27), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind),
            EndedAtUtc = reader.IsDBNull(28)
                ? null
                : DateTimeOffset.Parse(reader.GetString(28), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind),
            ParentExecutionId = reader.IsDBNull(29) ? null : reader.GetString(29),
            ParallelBranchId = reader.IsDBNull(30) ? null : reader.GetString(30),
            RoundIndex = reader.IsDBNull(31) ? 1 : Math.Max(1, reader.GetInt32(31)),
            MetricsJson = reader.IsDBNull(32) ? null : reader.GetString(32),
            BeforeCheckpointId = reader.IsDBNull(33) ? null : reader.GetString(33),
            AfterCheckpointId = reader.IsDBNull(34) ? null : reader.GetString(34),
            ReworkCauseKind = reader.IsDBNull(35) ? Enum_ReworkCauseKind.Unknown : (Enum_ReworkCauseKind)reader.GetInt32(35),
            ReworkCauseConfidence = reader.IsDBNull(36) ? Enum_CauseConfidence.Unknown : (Enum_CauseConfidence)reader.GetInt32(36),
            ReworkCauseNote = reader.IsDBNull(37) ? null : reader.GetString(37),
            FlakyAutoRetried = !reader.IsDBNull(38) && reader.GetInt32(38) != 0,
            IdleNudgedAtUtc = reader.IsDBNull(39)
                ? null
                : DateTimeOffset.Parse(reader.GetString(39), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind),
            IdleEscalatedAtUtc = reader.IsDBNull(40)
                ? null
                : DateTimeOffset.Parse(reader.GetString(40), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind)
        };
    }

    private static List<TItem> DeserializeList<TItem>(string json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return [];
        }

        return JsonSerializer.Deserialize<List<TItem>>(json, BoardJsonOptions.McpCompact) ?? [];
    }

    private static Dictionary<string, TValue> DeserializeDict<TValue>(string? json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return new Dictionary<string, TValue>(StringComparer.Ordinal);
        }

        string trimmed = json.Trim();
        if (string.Equals(trimmed, "null", StringComparison.OrdinalIgnoreCase))
        {
            return new Dictionary<string, TValue>(StringComparer.Ordinal);
        }

        Dictionary<string, TValue>? raw = JsonSerializer.Deserialize<Dictionary<string, TValue>>(trimmed, BoardJsonOptions.McpCompact);
        return raw is null
            ? new Dictionary<string, TValue>(StringComparer.Ordinal)
            : new Dictionary<string, TValue>(raw, StringComparer.Ordinal);
    }

    private static SqliteCommand CreateCommand(SqliteConnection connection, SqliteTransaction? transaction, string sql)
    {
        SqliteCommand cmd = connection.CreateCommand();
        cmd.Transaction = transaction;
        cmd.CommandText = sql;
        return cmd;
    }

    private sealed class StandaloneSqliteTransactionScope : ISqliteTransactionScope
    {
        private readonly string _connectionString;
        private readonly Lock _syncRoot = new();
        private SqliteConnection? _ambientConnection;
        private SqliteTransaction? _ambientTransaction;

        public StandaloneSqliteTransactionScope(string databasePath)
        {
            SqliteConnectionStringBuilder builder = new()
            {
                DataSource = databasePath,
                Mode = SqliteOpenMode.ReadWriteCreate,
                Cache = SqliteCacheMode.Shared
            };
            _connectionString = builder.ToString();
        }

        public T ExecuteWithConnection<T>(Func<SqliteConnection, SqliteTransaction?, T> callback)
        {
            lock (_syncRoot)
            {
                if (_ambientConnection is not null)
                {
                    return callback(_ambientConnection, _ambientTransaction);
                }

                using SqliteConnection conn = OpenConnection();
                return callback(conn, null);
            }
        }

        public T ExecuteInTransaction<T>(Func<T> action)
        {
            lock (_syncRoot)
            {
                if (_ambientConnection is not null)
                {
                    return action();
                }

                using SqliteConnection conn = OpenConnection();
                using SqliteTransaction tx = conn.BeginTransaction();
                _ambientConnection = conn;
                _ambientTransaction = tx;
                try
                {
                    T result = action();
                    tx.Commit();
                    return result;
                }
                catch
                {
                    tx.Rollback();
                    throw;
                }
                finally
                {
                    _ambientTransaction = null;
                    _ambientConnection = null;
                }
            }
        }

        private SqliteConnection OpenConnection()
        {
            SqliteConnection connection = new(_connectionString);
            connection.Open();
            using SqliteCommand pragma = connection.CreateCommand();
            pragma.CommandText = "PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;";
            pragma.ExecuteNonQuery();
            return connection;
        }
    }
}
