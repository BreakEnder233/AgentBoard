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
