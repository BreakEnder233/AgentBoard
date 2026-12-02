using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

public sealed class SqliteTaskTimelineRepository : ITaskTimelineRepository
{
    private readonly string _connectionString;
    private readonly Lock _syncRoot = new();

    public SqliteTaskTimelineRepository(string databasePath)
    {
        _connectionString = SqliteConnectionHelper.BuildConnectionString(databasePath);
    }

    public IReadOnlyList<TaskStageSpan> GetSpansForTask(long taskId)
    {
        lock (_syncRoot)
        {
            List<TaskStageSpan> spans = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                SELECT Id, TaskId, Status, StartedAtUtc, EndedAtUtc, Attempt, Note
                FROM TaskStageSpans
                WHERE TaskId = $taskId
                ORDER BY StartedAtUtc ASC, Id ASC;
                """;
            command.Parameters.AddWithValue("$taskId", taskId);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                spans.Add(ReadSpan(reader));
            }
            return spans;
        }
    }

    public IReadOnlyList<TaskStageSpan> GetAllSpans()
    {
        lock (_syncRoot)
        {
            List<TaskStageSpan> spans = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                SELECT Id, TaskId, Status, StartedAtUtc, EndedAtUtc, Attempt, Note
                FROM TaskStageSpans
                ORDER BY StartedAtUtc ASC, Id ASC;
                """;
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                spans.Add(ReadSpan(reader));
            }
            return spans;
        }
    }

    public IReadOnlyList<TaskStageSpan> GetSpansOverlappingWindow(DateTimeOffset fromUtc, DateTimeOffset toUtc)
    {
        lock (_syncRoot)
        {
            List<TaskStageSpan> spans = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                SELECT Id, TaskId, Status, StartedAtUtc, EndedAtUtc, Attempt, Note
                FROM TaskStageSpans
                WHERE StartedAtUtc <= $toUtc
                  AND (EndedAtUtc IS NULL OR EndedAtUtc >= $fromUtc)
                ORDER BY StartedAtUtc ASC, Id ASC;
                """;
            command.Parameters.AddWithValue("$fromUtc", fromUtc.ToString("O"));
            command.Parameters.AddWithValue("$toUtc", toUtc.ToString("O"));
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                spans.Add(ReadSpan(reader));
            }
            return spans;
        }
    }

    public void RecordTestRunStarted(string runId, long taskId, Enum_TestRunKind kind, string verifyPreset, DateTimeOffset startedAtUtc)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            EnsureTestRunSpansTable(connection);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                INSERT OR REPLACE INTO TestRunSpans (RunId, TaskId, Kind, VerifyPreset, StartedAtUtc, EndedAtUtc, Status)
                VALUES ($runId, $taskId, $kind, $verifyPreset, $startedAtUtc, NULL, $status);
                """;
            command.Parameters.AddWithValue("$runId", runId);
            command.Parameters.AddWithValue("$taskId", taskId);
            command.Parameters.AddWithValue("$kind", (int)kind);
            command.Parameters.AddWithValue("$verifyPreset", verifyPreset ?? string.Empty);
            command.Parameters.AddWithValue("$startedAtUtc", startedAtUtc.ToString("O"));
            command.Parameters.AddWithValue("$status", (int)Enum_TestRunStatus.Running);
            command.ExecuteNonQuery();
        }
    }

    public void RecordTestRunCompleted(string runId, Enum_TestRunStatus status, DateTimeOffset endedAtUtc)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            EnsureTestRunSpansTable(connection);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                UPDATE TestRunSpans
                SET EndedAtUtc = $endedAtUtc,
                    Status = $status
                WHERE RunId = $runId;
                """;
            command.Parameters.AddWithValue("$runId", runId);
            command.Parameters.AddWithValue("$endedAtUtc", endedAtUtc.ToString("O"));
            command.Parameters.AddWithValue("$status", (int)status);
            command.ExecuteNonQuery();
        }
    }

    public IReadOnlyList<TestRunSpan> GetAllTestRunSpans()
    {
        lock (_syncRoot)
        {
            List<TestRunSpan> spans = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            EnsureTestRunSpansTable(connection);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                SELECT Id, RunId, TaskId, Kind, VerifyPreset, StartedAtUtc, EndedAtUtc, Status
                FROM TestRunSpans
                ORDER BY StartedAtUtc ASC, Id ASC;
                """;
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                spans.Add(ReadTestRunSpan(reader));
            }
            return spans;
        }
    }

    public IReadOnlyList<TestRunSpan> GetTestRunSpansOverlappingWindow(DateTimeOffset fromUtc, DateTimeOffset toUtc)
    {
        lock (_syncRoot)
        {
            List<TestRunSpan> spans = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            EnsureTestRunSpansTable(connection);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                SELECT Id, RunId, TaskId, Kind, VerifyPreset, StartedAtUtc, EndedAtUtc, Status
                FROM TestRunSpans
                WHERE StartedAtUtc <= $toUtc
                  AND (EndedAtUtc IS NULL OR EndedAtUtc >= $fromUtc)
                ORDER BY StartedAtUtc ASC, Id ASC;
                """;
            command.Parameters.AddWithValue("$fromUtc", fromUtc.ToString("O"));
            command.Parameters.AddWithValue("$toUtc", toUtc.ToString("O"));
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                spans.Add(ReadTestRunSpan(reader));
            }
            return spans;
        }
    }

    private static void EnsureTestRunSpansTable(SqliteConnection connection)
    {
        using SqliteCommand command = connection.CreateCommand();
        command.CommandText = """
            CREATE TABLE IF NOT EXISTS TestRunSpans (
                Id INTEGER PRIMARY KEY AUTOINCREMENT,
                RunId TEXT NOT NULL UNIQUE,
                TaskId INTEGER NOT NULL,
                Kind INTEGER NOT NULL DEFAULT 0,
                VerifyPreset TEXT NOT NULL DEFAULT '',
                StartedAtUtc TEXT NOT NULL,
                EndedAtUtc TEXT NULL,
                Status INTEGER NOT NULL DEFAULT 1
            );
            """;
        command.ExecuteNonQuery();
    }

    private static TestRunSpan ReadTestRunSpan(SqliteDataReader reader)
    {
        return new TestRunSpan
        {
            Id = reader.GetInt64(0),
            RunId = reader.GetString(1),
            TaskId = reader.GetInt64(2),
            Kind = (Enum_TestRunKind)reader.GetInt32(3),
            VerifyPreset = reader.GetString(4),
            StartedAtUtc = DateTimeOffset.Parse(reader.GetString(5)),
            EndedAtUtc = reader.IsDBNull(6) ? null : DateTimeOffset.Parse(reader.GetString(6)),
            Status = (Enum_TestRunStatus)reader.GetInt32(7)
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
