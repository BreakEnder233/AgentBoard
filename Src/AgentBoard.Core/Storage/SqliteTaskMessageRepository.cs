using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

public sealed class SqliteTaskMessageRepository : ITaskMessageRepository
{
    private readonly string _connectionString;
    private readonly Lock _syncRoot = new();

    public SqliteTaskMessageRepository(string databasePath)
    {
        _connectionString = SqliteConnectionHelper.BuildConnectionString(databasePath);
    }

    public long InsertMessage(TaskMessage message)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                INSERT INTO TaskMessages (
                    TaskId, FromTaskId, FromSessionId, SenderRole, Kind, Content,
                    CreatedAtUtc, ReadAtUtc, AckedAtUtc
                ) VALUES (
                    $taskId, $fromTaskId, $fromSessionId, $senderRole, $kind, $content,
                    $createdAtUtc, $readAtUtc, $ackedAtUtc
                );
                SELECT last_insert_rowid();
                """;
            command.Parameters.AddWithValue("$taskId", message.TaskId);
            command.Parameters.AddWithValue("$fromTaskId", (object?)message.FromTaskId ?? DBNull.Value);
            command.Parameters.AddWithValue("$fromSessionId", (object?)message.FromSessionId ?? DBNull.Value);
            command.Parameters.AddWithValue("$senderRole", (int)message.SenderRole);
            command.Parameters.AddWithValue("$kind", (int)message.Kind);
            command.Parameters.AddWithValue("$content", message.Content);
            command.Parameters.AddWithValue("$createdAtUtc", message.CreatedAtUtc.ToString("O"));
            command.Parameters.AddWithValue("$readAtUtc", message.ReadAtUtc.HasValue ? message.ReadAtUtc.Value.ToString("O") : DBNull.Value);
            command.Parameters.AddWithValue("$ackedAtUtc", message.AckedAtUtc.HasValue ? message.AckedAtUtc.Value.ToString("O") : DBNull.Value);
            long id = (long)(command.ExecuteScalar() ?? throw new InvalidOperationException("写入工单消息失败。"));
            message.Id = id;
            return id;
        }
    }

    public IReadOnlyList<TaskMessage> GetMessages(long taskId, bool unreadOnly = false, int limit = 200)
    {
        lock (_syncRoot)
        {
            List<TaskMessage> messages = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            string unreadClause = unreadOnly ? "AND ReadAtUtc IS NULL" : string.Empty;
            command.CommandText = $"""
                SELECT Id, TaskId, FromTaskId, FromSessionId, SenderRole, Kind, Content,
                       CreatedAtUtc, ReadAtUtc, AckedAtUtc
                FROM TaskMessages
                WHERE TaskId = $taskId {unreadClause}
                ORDER BY Id DESC
                LIMIT $limit;
                """;
            command.Parameters.AddWithValue("$taskId", taskId);
            command.Parameters.AddWithValue("$limit", Math.Max(1, limit));
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                messages.Add(ReadMessage(reader));
            }
            messages.Reverse();
            return messages;
        }
    }

    public IReadOnlyDictionary<long, int> GetUnreadCountsByTask()
    {
        lock (_syncRoot)
        {
            Dictionary<long, int> map = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                SELECT TaskId, COUNT(1)
                FROM TaskMessages
                WHERE ReadAtUtc IS NULL
                GROUP BY TaskId;
                """;
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                map[reader.GetInt64(0)] = reader.GetInt32(1);
            }
            return map;
        }
    }

    public int MarkMessagesRead(long taskId, IReadOnlyList<long>? messageIds, DateTimeOffset atUtc)
    {
        return UpdateTimestampColumn(taskId, messageIds, "ReadAtUtc", atUtc);
    }

    public int MarkMessagesAcked(long taskId, IReadOnlyList<long>? messageIds, DateTimeOffset atUtc)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            string timestamp = atUtc.ToString("O");
            if (messageIds is null || messageIds.Count == 0)
            {
                using SqliteCommand command = connection.CreateCommand();
                command.CommandText = """
                    UPDATE TaskMessages
                    SET ReadAtUtc = COALESCE(ReadAtUtc, $atUtc),
                        AckedAtUtc = COALESCE(AckedAtUtc, $atUtc)
                    WHERE TaskId = $taskId AND AckedAtUtc IS NULL;
                    """;
                command.Parameters.AddWithValue("$atUtc", timestamp);
                command.Parameters.AddWithValue("$taskId", taskId);
                return command.ExecuteNonQuery();
            }

            int updated = 0;
            foreach (long msgId in messageIds.Distinct())
            {
                using SqliteCommand command = connection.CreateCommand();
                command.CommandText = """
                    UPDATE TaskMessages
                    SET ReadAtUtc = COALESCE(ReadAtUtc, $atUtc),
                        AckedAtUtc = COALESCE(AckedAtUtc, $atUtc)
                    WHERE TaskId = $taskId AND Id = $msgId;
                    """;
                command.Parameters.AddWithValue("$atUtc", timestamp);
                command.Parameters.AddWithValue("$taskId", taskId);
                command.Parameters.AddWithValue("$msgId", msgId);
                updated += command.ExecuteNonQuery();
            }
            return updated;
        }
    }

    public IReadOnlyList<TaskMessage> GetUnreadByKind(long taskId, Enum_MessageKind kind)
    {
        lock (_syncRoot)
        {
            List<TaskMessage> list = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                SELECT Id, TaskId, FromTaskId, FromSessionId, SenderRole, Kind, Content,
                       CreatedAtUtc, ReadAtUtc, AckedAtUtc
                FROM TaskMessages
                WHERE TaskId = $taskId AND Kind = $kind AND AckedAtUtc IS NULL
                ORDER BY Id ASC;
                """;
            command.Parameters.AddWithValue("$taskId", taskId);
            command.Parameters.AddWithValue("$kind", (int)kind);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadMessage(reader));
            }
            return list;
        }
    }

    private int UpdateTimestampColumn(long taskId, IReadOnlyList<long>? messageIds, string columnName, DateTimeOffset atUtc)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            string timestamp = atUtc.ToString("O");
            if (messageIds is null || messageIds.Count == 0)
            {
                using SqliteCommand command = connection.CreateCommand();
                command.CommandText = $"""
                    UPDATE TaskMessages
                    SET {columnName} = $atUtc
                    WHERE TaskId = $taskId AND {columnName} IS NULL;
                    """;
                command.Parameters.AddWithValue("$atUtc", timestamp);
                command.Parameters.AddWithValue("$taskId", taskId);
                return command.ExecuteNonQuery();
            }

            int updated = 0;
            foreach (long msgId in messageIds.Distinct())
            {
                using SqliteCommand command = connection.CreateCommand();
                command.CommandText = $"""
                    UPDATE TaskMessages
                    SET {columnName} = $atUtc
                    WHERE TaskId = $taskId AND Id = $msgId AND {columnName} IS NULL;
                    """;
                command.Parameters.AddWithValue("$atUtc", timestamp);
                command.Parameters.AddWithValue("$taskId", taskId);
                command.Parameters.AddWithValue("$msgId", msgId);
                updated += command.ExecuteNonQuery();
            }
            return updated;
        }
    }

    private static TaskMessage ReadMessage(SqliteDataReader reader)
    {
        return new TaskMessage
        {
            Id = reader.GetInt64(0),
            TaskId = reader.GetInt64(1),
            FromTaskId = reader.IsDBNull(2) ? null : reader.GetInt64(2),
            FromSessionId = reader.IsDBNull(3) ? null : reader.GetString(3),
            SenderRole = (Enum_MessageSenderRole)reader.GetInt32(4),
            Kind = (Enum_MessageKind)reader.GetInt32(5),
            Content = reader.GetString(6),
            CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(7)),
            ReadAtUtc = reader.IsDBNull(8) ? null : DateTimeOffset.Parse(reader.GetString(8)),
            AckedAtUtc = reader.IsDBNull(9) ? null : DateTimeOffset.Parse(reader.GetString(9))
        };
    }
}
