using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

public sealed class SqliteSteeringNoteRepository : ISteeringNoteRepository
{
    private readonly string _connectionString;
    private readonly ISqliteTransactionScope? _transactionScope;
    private readonly Lock _syncRoot = new();

    public SqliteSteeringNoteRepository(string databasePath, ISqliteTransactionScope? transactionScope = null)
    {
        _connectionString = SqliteConnectionHelper.BuildConnectionString(databasePath);
        _transactionScope = transactionScope;
    }

    public long InsertNote(TaskSteeringNote note)
    {
        ArgumentNullException.ThrowIfNull(note);
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                INSERT INTO TaskSteeringNotes (
                    TaskId, WorkflowRunId, Author, Content, DeliveryMode,
                    BaseRevision, DeliveryChannel, CreatedAtUtc, ConsumedAtUtc, ConsumedByStepExecutionId
                ) VALUES (
                    $taskId, $workflowRunId, $author, $content, $deliveryMode,
                    $baseRevision, $deliveryChannel, $createdAtUtc, $consumedAtUtc, $consumedByStepExecutionId
                );
                SELECT last_insert_rowid();
                """);
            command.Parameters.AddWithValue("$taskId", note.TaskId);
            command.Parameters.AddWithValue("$workflowRunId", (object?)note.WorkflowRunId ?? DBNull.Value);
            command.Parameters.AddWithValue("$author", note.Author);
            command.Parameters.AddWithValue("$content", note.Content);
            command.Parameters.AddWithValue("$deliveryMode", note.DeliveryMode.ToString());
            command.Parameters.AddWithValue("$baseRevision", note.BaseRevision);
            command.Parameters.AddWithValue("$deliveryChannel", note.DeliveryChannel);
            command.Parameters.AddWithValue("$createdAtUtc", note.CreatedAtUtc.ToString("O"));
            command.Parameters.AddWithValue("$consumedAtUtc", note.ConsumedAtUtc.HasValue ? note.ConsumedAtUtc.Value.ToString("O") : DBNull.Value);
            command.Parameters.AddWithValue("$consumedByStepExecutionId", (object?)note.ConsumedByStepExecutionId ?? DBNull.Value);

            long id = (long)(command.ExecuteScalar() ?? throw new InvalidOperationException("写入运行中补充指令失败。"));
            note.Id = id;
            return id;
        });
    }

    public IReadOnlyList<TaskSteeringNote> GetNotes(
        long taskId,
        bool pendingOnly = false,
        string? workflowRunId = null,
        int limit = 200)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<TaskSteeringNote> notes = [];
            string pendingClause = pendingOnly ? "AND ConsumedAtUtc IS NULL" : string.Empty;
            string runClause = !string.IsNullOrWhiteSpace(workflowRunId)
                ? "AND (WorkflowRunId IS NULL OR WorkflowRunId = $workflowRunId)"
                : string.Empty;

            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, $"""
                SELECT Id, TaskId, WorkflowRunId, Author, Content, DeliveryMode,
                       BaseRevision, DeliveryChannel, CreatedAtUtc, ConsumedAtUtc, ConsumedByStepExecutionId
                FROM TaskSteeringNotes
                WHERE TaskId = $taskId {pendingClause} {runClause}
                ORDER BY Id DESC
                LIMIT $limit;
                """);
            command.Parameters.AddWithValue("$taskId", taskId);
            if (!string.IsNullOrWhiteSpace(workflowRunId))
            {
                command.Parameters.AddWithValue("$workflowRunId", workflowRunId.Trim());
            }
            command.Parameters.AddWithValue("$limit", Math.Clamp(limit, 1, 1000));

            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                notes.Add(ReadNote(reader));
            }

            notes.Reverse();
            return (IReadOnlyList<TaskSteeringNote>)notes;
        });
    }

    public int GetPendingCount(long taskId, string? workflowRunId = null)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            string runClause = !string.IsNullOrWhiteSpace(workflowRunId)
                ? "AND (WorkflowRunId IS NULL OR WorkflowRunId = $workflowRunId)"
                : string.Empty;
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, $"""
                SELECT COUNT(1)
                FROM TaskSteeringNotes
                WHERE TaskId = $taskId AND ConsumedAtUtc IS NULL {runClause};
                """);
            command.Parameters.AddWithValue("$taskId", taskId);
            if (!string.IsNullOrWhiteSpace(workflowRunId))
            {
                command.Parameters.AddWithValue("$workflowRunId", workflowRunId.Trim());
            }
            return Convert.ToInt32(command.ExecuteScalar() ?? 0);
        });
    }

    public TaskSteeringNote? GetNoteById(long noteId)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                SELECT Id, TaskId, WorkflowRunId, Author, Content, DeliveryMode,
                       BaseRevision, DeliveryChannel, CreatedAtUtc, ConsumedAtUtc, ConsumedByStepExecutionId
                FROM TaskSteeringNotes
                WHERE Id = $id;
                """);
            command.Parameters.AddWithValue("$id", noteId);
            using SqliteDataReader reader = command.ExecuteReader();
            return reader.Read() ? ReadNote(reader) : null;
        });
    }

    public IReadOnlyList<TaskSteeringNote> ConsumePendingAtomically(
        long taskId,
        string? workflowRunId,
        string consumedByStepExecutionId,
        DateTimeOffset consumedAtUtc,
        string defaultDeliveryChannel = SteeringDeliveryChannels.STEP_BOUNDARY)
    {
        if (string.IsNullOrWhiteSpace(consumedByStepExecutionId))
        {
            throw new ArgumentException("消费步骤执行 ID 不能为空。", nameof(consumedByStepExecutionId));
        }

        string trimmedExecId = consumedByStepExecutionId.Trim();
        string normalizedChannel = string.IsNullOrWhiteSpace(defaultDeliveryChannel)
            ? SteeringDeliveryChannels.STEP_BOUNDARY
            : defaultDeliveryChannel.Trim();
        string consumedTs = consumedAtUtc.ToString("O");

        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, outerTx) =>
        {
            SqliteTransaction? localTx = outerTx is null ? connection.BeginTransaction() : null;
            SqliteTransaction? activeTx = outerTx ?? localTx;
            try
            {
                List<TaskSteeringNote> pending = [];
                string runClause = !string.IsNullOrWhiteSpace(workflowRunId)
                    ? "AND (WorkflowRunId IS NULL OR WorkflowRunId = $workflowRunId)"
                    : string.Empty;

                using (SqliteCommand selectCmd = SqliteConnectionHelper.CreateCommand(connection, activeTx, $"""
                    SELECT Id, TaskId, WorkflowRunId, Author, Content, DeliveryMode,
                           BaseRevision, DeliveryChannel, CreatedAtUtc, ConsumedAtUtc, ConsumedByStepExecutionId
                    FROM TaskSteeringNotes
                    WHERE TaskId = $taskId AND ConsumedAtUtc IS NULL {runClause}
                    ORDER BY Id ASC;
                    """))
                {
                    selectCmd.Parameters.AddWithValue("$taskId", taskId);
                    if (!string.IsNullOrWhiteSpace(workflowRunId))
                    {
                        selectCmd.Parameters.AddWithValue("$workflowRunId", workflowRunId.Trim());
                    }

                    using SqliteDataReader reader = selectCmd.ExecuteReader();
                    while (reader.Read())
                    {
                        pending.Add(ReadNote(reader));
                    }
                }

                if (pending.Count == 0)
                {
                    localTx?.Commit();
                    return (IReadOnlyList<TaskSteeringNote>)pending;
                }

                foreach (TaskSteeringNote note in pending)
                {
                    string nextChannel = string.Equals(note.DeliveryChannel, SteeringDeliveryChannels.DEGRADED_TO_STEP_BOUNDARY, StringComparison.OrdinalIgnoreCase)
                        ? SteeringDeliveryChannels.DEGRADED_TO_STEP_BOUNDARY
                        : normalizedChannel;
                    using SqliteCommand updateCmd = SqliteConnectionHelper.CreateCommand(connection, activeTx, """
                        UPDATE TaskSteeringNotes
                        SET ConsumedAtUtc = $consumedAtUtc,
                            ConsumedByStepExecutionId = $consumedByStepExecutionId,
                            DeliveryChannel = $deliveryChannel
                        WHERE Id = $id AND ConsumedAtUtc IS NULL;
                        """);
                    updateCmd.Parameters.AddWithValue("$consumedAtUtc", consumedTs);
                    updateCmd.Parameters.AddWithValue("$consumedByStepExecutionId", trimmedExecId);
                    updateCmd.Parameters.AddWithValue("$deliveryChannel", nextChannel);
                    updateCmd.Parameters.AddWithValue("$id", note.Id);
                    updateCmd.ExecuteNonQuery();

                    note.ConsumedAtUtc = consumedAtUtc;
                    note.ConsumedByStepExecutionId = trimmedExecId;
                    note.DeliveryChannel = nextChannel;
                }

                localTx?.Commit();
                return (IReadOnlyList<TaskSteeringNote>)pending;
            }
            catch
            {
                localTx?.Rollback();
                throw;
            }
            finally
            {
                localTx?.Dispose();
            }
        });
    }

    public bool UpdateDeliveryState(
        long noteId,
        string deliveryChannel,
        DateTimeOffset? consumedAtUtc = null,
        string? consumedByStepExecutionId = null)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                UPDATE TaskSteeringNotes
                SET DeliveryChannel = $deliveryChannel,
                    ConsumedAtUtc = $consumedAtUtc,
                    ConsumedByStepExecutionId = $consumedByStepExecutionId
                WHERE Id = $id;
                """);
            command.Parameters.AddWithValue("$deliveryChannel", deliveryChannel.Trim());
            command.Parameters.AddWithValue("$consumedAtUtc", consumedAtUtc.HasValue ? consumedAtUtc.Value.ToString("O") : DBNull.Value);
            command.Parameters.AddWithValue("$consumedByStepExecutionId", string.IsNullOrWhiteSpace(consumedByStepExecutionId) ? DBNull.Value : consumedByStepExecutionId.Trim());
            command.Parameters.AddWithValue("$id", noteId);
            return command.ExecuteNonQuery() > 0;
        });
    }

    private static TaskSteeringNote ReadNote(SqliteDataReader reader)
    {
        string rawMode = reader.IsDBNull(5) ? string.Empty : reader.GetString(5);
        Enum_SteeringDeliveryMode mode = Enum.TryParse(rawMode, ignoreCase: true, out Enum_SteeringDeliveryMode parsedMode)
            ? parsedMode
            : Enum_SteeringDeliveryMode.NextStepBoundary;

        return new TaskSteeringNote
        {
            Id = reader.GetInt64(0),
            TaskId = reader.GetInt64(1),
            WorkflowRunId = reader.IsDBNull(2) ? null : reader.GetString(2),
            Author = reader.IsDBNull(3) ? "human" : reader.GetString(3),
            Content = reader.IsDBNull(4) ? string.Empty : reader.GetString(4),
            DeliveryMode = mode,
            BaseRevision = reader.IsDBNull(6) ? 1 : reader.GetInt64(6),
            DeliveryChannel = reader.IsDBNull(7) ? SteeringDeliveryChannels.QUEUED : reader.GetString(7),
            CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(8)),
            ConsumedAtUtc = reader.IsDBNull(9) ? null : DateTimeOffset.Parse(reader.GetString(9)),
            ConsumedByStepExecutionId = reader.IsDBNull(10) ? null : reader.GetString(10)
        };
    }
}
