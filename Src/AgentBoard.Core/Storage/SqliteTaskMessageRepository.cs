using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

public sealed class SqliteTaskMessageRepository : ITaskMessageRepository
{
    private readonly string _connectionString;
    private readonly ISqliteTransactionScope? _transactionScope;
    private readonly Lock _syncRoot = new();

    public SqliteTaskMessageRepository(string databasePath, ISqliteTransactionScope? transactionScope = null)
    {
        _connectionString = SqliteConnectionHelper.BuildConnectionString(databasePath);
        _transactionScope = transactionScope;
    }

    internal bool SharesTransactionScope(ISqliteTransactionScope? scope)
    {
        return scope is not null && ReferenceEquals(_transactionScope, scope);
    }

    internal IReadOnlyList<TaskMessage> ConsumeUnreadMessagesAtomic(
        long taskId,
        bool markAcked,
        DateTimeOffset atUtc,
        int limit = 200)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, ambientTx) =>
        {
            List<TaskMessage> unread = [];
            SqliteConnectionHelper.ExecuteInLocalOrAmbientTransaction(connection, ambientTx, (conn, tx) =>
            {
                using (SqliteCommand selectCmd = SqliteConnectionHelper.CreateCommand(conn, tx, """
                    SELECT Id, TaskId, FromTaskId, FromSessionId, SenderRole, Kind, Content,
                           CreatedAtUtc, ReadAtUtc, AckedAtUtc
                    FROM TaskMessages
                    WHERE TaskId = $taskId AND ReadAtUtc IS NULL
                    ORDER BY Id DESC
                    LIMIT $limit;
                    """))
                {
                    selectCmd.Parameters.AddWithValue("$taskId", taskId);
                    selectCmd.Parameters.AddWithValue("$limit", Math.Max(1, limit));
                    using SqliteDataReader reader = selectCmd.ExecuteReader();
                    while (reader.Read())
                    {
                        unread.Add(ReadMessage(reader));
                    }
                }

                if (unread.Count == 0)
                {
                    return;
                }

                unread.Reverse();
                string timestamp = atUtc.ToString("O");
                foreach (TaskMessage msg in unread)
                {
                    string updateSql = markAcked
                        ? """
                          UPDATE TaskMessages
                          SET ReadAtUtc = COALESCE(ReadAtUtc, $atUtc),
                              AckedAtUtc = COALESCE(AckedAtUtc, $atUtc)
                          WHERE TaskId = $taskId AND Id = $msgId;
                          """
                        : """
                          UPDATE TaskMessages
                          SET ReadAtUtc = $atUtc
                          WHERE TaskId = $taskId AND Id = $msgId AND ReadAtUtc IS NULL;
                          """;
                    using SqliteCommand updateCmd = SqliteConnectionHelper.CreateCommand(conn, tx, updateSql);
                    updateCmd.Parameters.AddWithValue("$atUtc", timestamp);
                    updateCmd.Parameters.AddWithValue("$taskId", taskId);
                    updateCmd.Parameters.AddWithValue("$msgId", msg.Id);
                    updateCmd.ExecuteNonQuery();
                }
            });

            return (IReadOnlyList<TaskMessage>)unread;
        });
    }

    public long InsertMessage(TaskMessage message)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                INSERT INTO TaskMessages (
                    TaskId, FromTaskId, FromSessionId, SenderRole, Kind, Content,
                    CreatedAtUtc, ReadAtUtc, AckedAtUtc
                ) VALUES (
                    $taskId, $fromTaskId, $fromSessionId, $senderRole, $kind, $content,
                    $createdAtUtc, $readAtUtc, $ackedAtUtc
                );
                SELECT last_insert_rowid();
                """);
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
        });
    }

    public IReadOnlyList<TaskMessage> GetMessages(long taskId, bool unreadOnly = false, int limit = 200)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<TaskMessage> messages = [];
            string unreadClause = unreadOnly ? "AND ReadAtUtc IS NULL" : string.Empty;
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, $"""
                SELECT Id, TaskId, FromTaskId, FromSessionId, SenderRole, Kind, Content,
                       CreatedAtUtc, ReadAtUtc, AckedAtUtc
                FROM TaskMessages
                WHERE TaskId = $taskId {unreadClause}
                ORDER BY Id DESC
                LIMIT $limit;
                """);
            command.Parameters.AddWithValue("$taskId", taskId);
            command.Parameters.AddWithValue("$limit", Math.Max(1, limit));
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                messages.Add(ReadMessage(reader));
            }
            messages.Reverse();
            return (IReadOnlyList<TaskMessage>)messages;
        });
    }

    public IReadOnlyDictionary<long, int> GetUnreadCountsByTask()
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            Dictionary<long, int> map = [];
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                SELECT TaskId, COUNT(1)
                FROM TaskMessages
                WHERE ReadAtUtc IS NULL
                GROUP BY TaskId;
                """);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                map[reader.GetInt64(0)] = reader.GetInt32(1);
            }
            return (IReadOnlyDictionary<long, int>)map;
        });
    }

    public int MarkMessagesRead(long taskId, IReadOnlyList<long>? messageIds, DateTimeOffset atUtc)
    {
        return UpdateTimestampColumn(taskId, messageIds, "ReadAtUtc", atUtc);
    }

    public int MarkMessagesAcked(long taskId, IReadOnlyList<long>? messageIds, DateTimeOffset atUtc)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            string timestamp = atUtc.ToString("O");
            if (messageIds is null || messageIds.Count == 0)
            {
                using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                    UPDATE TaskMessages
                    SET ReadAtUtc = COALESCE(ReadAtUtc, $atUtc),
                        AckedAtUtc = COALESCE(AckedAtUtc, $atUtc)
                    WHERE TaskId = $taskId AND AckedAtUtc IS NULL;
                    """);
                command.Parameters.AddWithValue("$atUtc", timestamp);
                command.Parameters.AddWithValue("$taskId", taskId);
                return command.ExecuteNonQuery();
            }

            int updated = 0;
            foreach (long msgId in messageIds.Distinct())
            {
                using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                    UPDATE TaskMessages
                    SET ReadAtUtc = COALESCE(ReadAtUtc, $atUtc),
                        AckedAtUtc = COALESCE(AckedAtUtc, $atUtc)
                    WHERE TaskId = $taskId AND Id = $msgId;
                    """);
                command.Parameters.AddWithValue("$atUtc", timestamp);
                command.Parameters.AddWithValue("$taskId", taskId);
                command.Parameters.AddWithValue("$msgId", msgId);
                updated += command.ExecuteNonQuery();
            }
            return updated;
        });
    }

    public IReadOnlyList<TaskMessage> GetUnreadByKind(long taskId, Enum_MessageKind kind)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<TaskMessage> list = [];
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                SELECT Id, TaskId, FromTaskId, FromSessionId, SenderRole, Kind, Content,
                       CreatedAtUtc, ReadAtUtc, AckedAtUtc
                FROM TaskMessages
                WHERE TaskId = $taskId AND Kind = $kind AND AckedAtUtc IS NULL
                ORDER BY Id ASC;
                """);
            command.Parameters.AddWithValue("$taskId", taskId);
            command.Parameters.AddWithValue("$kind", (int)kind);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadMessage(reader));
            }
            return (IReadOnlyList<TaskMessage>)list;
        });
    }

    private int UpdateTimestampColumn(long taskId, IReadOnlyList<long>? messageIds, string columnName, DateTimeOffset atUtc)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            string timestamp = atUtc.ToString("O");
            if (messageIds is null || messageIds.Count == 0)
            {
                using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, $"""
                    UPDATE TaskMessages
                    SET {columnName} = $atUtc
                    WHERE TaskId = $taskId AND {columnName} IS NULL;
                    """);
                command.Parameters.AddWithValue("$atUtc", timestamp);
                command.Parameters.AddWithValue("$taskId", taskId);
                return command.ExecuteNonQuery();
            }

            int updated = 0;
            foreach (long msgId in messageIds.Distinct())
            {
                using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, $"""
                    UPDATE TaskMessages
                    SET {columnName} = $atUtc
                    WHERE TaskId = $taskId AND Id = $msgId AND {columnName} IS NULL;
                    """);
                command.Parameters.AddWithValue("$atUtc", timestamp);
                command.Parameters.AddWithValue("$taskId", taskId);
                command.Parameters.AddWithValue("$msgId", msgId);
                updated += command.ExecuteNonQuery();
            }
            return updated;
        });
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
