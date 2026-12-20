using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

public sealed class SqliteTaskTimelineRepository : ITaskTimelineRepository
{
    private readonly string _connectionString;
    private readonly ISqliteTransactionScope? _transactionScope;
    private readonly Lock _syncRoot = new();

    public SqliteTaskTimelineRepository(string databasePath, ISqliteTransactionScope? transactionScope = null)
    {
        _connectionString = SqliteConnectionHelper.BuildConnectionString(databasePath);
        _transactionScope = transactionScope;
    }

    public IReadOnlyList<TaskStageSpan> GetSpansForTask(long taskId)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<TaskStageSpan> spans = [];
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                SELECT Id, TaskId, Status, StartedAtUtc, EndedAtUtc, Attempt, Note
                FROM TaskStageSpans
                WHERE TaskId = $taskId
                ORDER BY StartedAtUtc ASC, Id ASC;
                """);
            command.Parameters.AddWithValue("$taskId", taskId);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                spans.Add(ReadSpan(reader));
            }
            return (IReadOnlyList<TaskStageSpan>)spans;
        });
    }

    public IReadOnlyList<TaskStageSpan> GetAllSpans()
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<TaskStageSpan> spans = [];
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                SELECT Id, TaskId, Status, StartedAtUtc, EndedAtUtc, Attempt, Note
                FROM TaskStageSpans
                ORDER BY StartedAtUtc ASC, Id ASC;
                """);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                spans.Add(ReadSpan(reader));
            }
            return (IReadOnlyList<TaskStageSpan>)spans;
        });
    }

    public IReadOnlyList<TaskStageSpan> GetSpansOverlappingWindow(DateTimeOffset fromUtc, DateTimeOffset toUtc)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<TaskStageSpan> spans = [];
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                SELECT Id, TaskId, Status, StartedAtUtc, EndedAtUtc, Attempt, Note
                FROM TaskStageSpans
                WHERE StartedAtUtc <= $toUtc
                  AND (EndedAtUtc IS NULL OR EndedAtUtc >= $fromUtc)
                ORDER BY StartedAtUtc ASC, Id ASC;
                """);
            command.Parameters.AddWithValue("$fromUtc", fromUtc.ToString("O"));
            command.Parameters.AddWithValue("$toUtc", toUtc.ToString("O"));
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                spans.Add(ReadSpan(reader));
            }
            return (IReadOnlyList<TaskStageSpan>)spans;
        });
    }

    public IReadOnlyDictionary<long, DateTimeOffset> GetCurrentStageStartedAtByTask()
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            Dictionary<long, DateTimeOffset> result = [];
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                SELECT TaskId, StartedAtUtc
                FROM TaskStageSpans
                WHERE EndedAtUtc IS NULL
                ORDER BY Id ASC;
                """);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                long taskId = reader.GetInt64(0);
                if (DateTimeOffset.TryParse(reader.GetString(1), out DateTimeOffset startedAtUtc))
                {
                    result[taskId] = startedAtUtc;
                }
            }
            return (IReadOnlyDictionary<long, DateTimeOffset>)result;
        });
    }

    public void RecordTestRunEnqueued(string runId, long taskId, Enum_TestRunKind kind, string verifyPreset, DateTimeOffset enqueuedAtUtc)
    {
        SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            EnsureTestRunSpansTable(connection, tx);
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                INSERT OR IGNORE INTO TestRunSpans (RunId, TaskId, Kind, VerifyPreset, EnqueuedAtUtc, StartedAtUtc, EndedAtUtc, Status)
                VALUES ($runId, $taskId, $kind, $verifyPreset, $enqueuedAtUtc, '', NULL, $status);
                """);
            command.Parameters.AddWithValue("$runId", runId);
            command.Parameters.AddWithValue("$taskId", taskId);
            command.Parameters.AddWithValue("$kind", (int)kind);
            command.Parameters.AddWithValue("$verifyPreset", verifyPreset ?? string.Empty);
            command.Parameters.AddWithValue("$enqueuedAtUtc", enqueuedAtUtc.ToString("O"));
            command.Parameters.AddWithValue("$status", (int)Enum_TestRunStatus.Queued);
            command.ExecuteNonQuery();
        });
    }

    public void RecordTestRunStarted(string runId, long taskId, Enum_TestRunKind kind, string verifyPreset, DateTimeOffset startedAtUtc)
    {
        SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            EnsureTestRunSpansTable(connection, tx);
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                INSERT INTO TestRunSpans (RunId, TaskId, Kind, VerifyPreset, EnqueuedAtUtc, StartedAtUtc, EndedAtUtc, Status)
                VALUES ($runId, $taskId, $kind, $verifyPreset, $startedAtUtc, $startedAtUtc, NULL, $status)
                ON CONFLICT(RunId) DO UPDATE SET
                    StartedAtUtc = excluded.StartedAtUtc,
                    EndedAtUtc = NULL,
                    Status = excluded.Status;
                """);
            command.Parameters.AddWithValue("$runId", runId);
            command.Parameters.AddWithValue("$taskId", taskId);
            command.Parameters.AddWithValue("$kind", (int)kind);
            command.Parameters.AddWithValue("$verifyPreset", verifyPreset ?? string.Empty);
            command.Parameters.AddWithValue("$startedAtUtc", startedAtUtc.ToString("O"));
            command.Parameters.AddWithValue("$status", (int)Enum_TestRunStatus.Running);
            command.ExecuteNonQuery();
        });
    }

    public void RecordTestRunCompleted(string runId, Enum_TestRunStatus status, DateTimeOffset endedAtUtc)
    {
        SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            EnsureTestRunSpansTable(connection, tx);
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                UPDATE TestRunSpans
                SET EndedAtUtc = $endedAtUtc,
                    Status = $status
                WHERE RunId = $runId;
                """);
            command.Parameters.AddWithValue("$runId", runId);
            command.Parameters.AddWithValue("$endedAtUtc", endedAtUtc.ToString("O"));
            command.Parameters.AddWithValue("$status", (int)status);
            command.ExecuteNonQuery();
        });
    }

    public IReadOnlyList<TestRunSpan> GetAllTestRunSpans()
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<TestRunSpan> spans = [];
            EnsureTestRunSpansTable(connection, tx);
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                SELECT Id, RunId, TaskId, Kind, VerifyPreset, EnqueuedAtUtc, StartedAtUtc, EndedAtUtc, Status
                FROM TestRunSpans
                ORDER BY COALESCE(NULLIF(EnqueuedAtUtc, ''), StartedAtUtc) ASC, Id ASC;
                """);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                spans.Add(ReadTestRunSpan(reader));
            }
            return (IReadOnlyList<TestRunSpan>)spans;
        });
    }

    public IReadOnlyList<TestRunSpan> GetTestRunSpansOverlappingWindow(DateTimeOffset fromUtc, DateTimeOffset toUtc)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<TestRunSpan> spans = [];
            EnsureTestRunSpansTable(connection, tx);
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                SELECT Id, RunId, TaskId, Kind, VerifyPreset, EnqueuedAtUtc, StartedAtUtc, EndedAtUtc, Status
                FROM TestRunSpans
                WHERE COALESCE(NULLIF(EnqueuedAtUtc, ''), StartedAtUtc) <= $toUtc
                  AND (EndedAtUtc IS NULL OR EndedAtUtc >= $fromUtc)
                ORDER BY COALESCE(NULLIF(EnqueuedAtUtc, ''), StartedAtUtc) ASC, Id ASC;
                """);
            command.Parameters.AddWithValue("$fromUtc", fromUtc.ToString("O"));
            command.Parameters.AddWithValue("$toUtc", toUtc.ToString("O"));
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                spans.Add(ReadTestRunSpan(reader));
            }
            return (IReadOnlyList<TestRunSpan>)spans;
        });
    }

    private static void EnsureTestRunSpansTable(SqliteConnection connection, SqliteTransaction? tx)
    {
        using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
            CREATE TABLE IF NOT EXISTS TestRunSpans (
                Id INTEGER PRIMARY KEY AUTOINCREMENT,
                RunId TEXT NOT NULL UNIQUE,
                TaskId INTEGER NOT NULL,
                Kind INTEGER NOT NULL DEFAULT 0,
                VerifyPreset TEXT NOT NULL DEFAULT '',
                EnqueuedAtUtc TEXT NULL,
                StartedAtUtc TEXT NOT NULL,
                EndedAtUtc TEXT NULL,
                Status INTEGER NOT NULL DEFAULT 1
            );
            """);
        command.ExecuteNonQuery();

        SqliteConnectionHelper.EnsureColumnExists(connection, "TestRunSpans", "EnqueuedAtUtc", "TEXT NULL", tx);
    }

    private static TestRunSpan ReadTestRunSpan(SqliteDataReader reader)
    {
        string? rawEnqueued = reader.IsDBNull(5) ? null : reader.GetString(5);
        string? rawStarted = reader.IsDBNull(6) ? null : reader.GetString(6);
        DateTimeOffset? startedAtUtc = string.IsNullOrWhiteSpace(rawStarted)
            ? null
            : DateTimeOffset.Parse(rawStarted);
        DateTimeOffset enqueuedAtUtc = !string.IsNullOrWhiteSpace(rawEnqueued)
            ? DateTimeOffset.Parse(rawEnqueued)
            : startedAtUtc ?? DateTimeOffset.UtcNow;

        return new TestRunSpan
        {
            Id = reader.GetInt64(0),
            RunId = reader.GetString(1),
            TaskId = reader.GetInt64(2),
            Kind = (Enum_TestRunKind)reader.GetInt32(3),
            VerifyPreset = reader.GetString(4),
            EnqueuedAtUtc = enqueuedAtUtc,
            StartedAtUtc = startedAtUtc,
            EndedAtUtc = reader.IsDBNull(7) ? null : DateTimeOffset.Parse(reader.GetString(7)),
            Status = (Enum_TestRunStatus)reader.GetInt32(8)
        };
    }

    private static TaskStageSpan ReadSpan(SqliteDataReader reader)
    {
        return new TaskStageSpan
        {
            Id = reader.GetInt64(0),
            TaskId = reader.GetInt64(1),
            Status = (Enum_TaskStatus)reader.GetInt32(2),
            StartedAtUtc = DateTimeOffset.Parse(reader.GetString(3)),
            EndedAtUtc = reader.IsDBNull(4) ? null : DateTimeOffset.Parse(reader.GetString(4)),
            Attempt = reader.GetInt32(5),
            Note = reader.IsDBNull(6) ? null : reader.GetString(6)
        };
    }
}
