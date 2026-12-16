using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

public sealed class SqliteTaskAttachmentRepository : ITaskAttachmentRepository
{
    private const string SELECT_COLUMNS = """
        Id, TaskId, MessageId, OwnerKind, FileName, MimeType, SizeBytes,
        IsImage, StoragePath, RelativePath, SourcePath, Sha256, Caption, CreatedAtUtc, UpdatedAtUtc
        """;

    private readonly string _connectionString;
    private readonly Lock _syncRoot = new();

    public SqliteTaskAttachmentRepository(string databasePath)
    {
        _connectionString = SqliteConnectionHelper.BuildConnectionString(databasePath);
    }

    public void InsertAttachment(TaskAttachment attachment)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                INSERT INTO TaskAttachments (
                    Id, TaskId, MessageId, OwnerKind, FileName, MimeType, SizeBytes,
                    IsImage, StoragePath, RelativePath, SourcePath, Sha256, Caption, CreatedAtUtc, UpdatedAtUtc
                ) VALUES (
                    $id, $taskId, $messageId, $ownerKind, $fileName, $mimeType, $sizeBytes,
                    $isImage, $storagePath, $relativePath, $sourcePath, $sha256, $caption, $createdAtUtc, $updatedAtUtc
                );
                """;
            command.Parameters.AddWithValue("$id", attachment.Id);
            command.Parameters.AddWithValue("$taskId", (object?)attachment.TaskId ?? DBNull.Value);
            command.Parameters.AddWithValue("$messageId", (object?)attachment.MessageId ?? DBNull.Value);
            command.Parameters.AddWithValue("$ownerKind", (int)attachment.OwnerKind);
            command.Parameters.AddWithValue("$fileName", attachment.FileName);
            command.Parameters.AddWithValue("$mimeType", attachment.MimeType);
            command.Parameters.AddWithValue("$sizeBytes", attachment.SizeBytes);
            command.Parameters.AddWithValue("$isImage", attachment.IsImage ? 1 : 0);
            command.Parameters.AddWithValue("$storagePath", attachment.StoragePath);
            command.Parameters.AddWithValue("$relativePath", (object?)attachment.RelativePath ?? DBNull.Value);
            command.Parameters.AddWithValue("$sourcePath", (object?)attachment.SourcePath ?? DBNull.Value);
            command.Parameters.AddWithValue("$sha256", (object?)attachment.Sha256 ?? DBNull.Value);
            command.Parameters.AddWithValue("$caption", (object?)attachment.Caption ?? DBNull.Value);
            command.Parameters.AddWithValue("$createdAtUtc", attachment.CreatedAtUtc.ToString("O"));
            command.Parameters.AddWithValue("$updatedAtUtc", attachment.UpdatedAtUtc.HasValue ? attachment.UpdatedAtUtc.Value.ToString("O") : DBNull.Value);
            command.ExecuteNonQuery();
        }
    }

    public TaskAttachment? GetAttachment(string attachmentId)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = $"""
                SELECT {SELECT_COLUMNS}
                FROM TaskAttachments
                WHERE Id = $id;
                """;
            command.Parameters.AddWithValue("$id", attachmentId);
            using SqliteDataReader reader = command.ExecuteReader();
            return reader.Read() ? ReadAttachment(reader) : null;
        }
    }

    public TaskAttachment? GetTaskAttachmentByRelativePath(long taskId, string relativePath)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = $"""
                SELECT {SELECT_COLUMNS}
                FROM TaskAttachments
                WHERE TaskId = $taskId AND OwnerKind = $ownerKind AND RelativePath = $relativePath COLLATE NOCASE
                LIMIT 1;
                """;
            command.Parameters.AddWithValue("$taskId", taskId);
            command.Parameters.AddWithValue("$ownerKind", (int)Enum_AttachmentOwnerKind.Task);
            command.Parameters.AddWithValue("$relativePath", relativePath);
            using SqliteDataReader reader = command.ExecuteReader();
            return reader.Read() ? ReadAttachment(reader) : null;
        }
    }

    public IReadOnlyList<TaskAttachment> GetTaskAttachments(long taskId)
    {
        lock (_syncRoot)
        {
            List<TaskAttachment> list = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = $"""
                SELECT {SELECT_COLUMNS}
                FROM TaskAttachments
                WHERE TaskId = $taskId AND OwnerKind = $ownerKind
                ORDER BY CreatedAtUtc ASC, Id ASC;
                """;
            command.Parameters.AddWithValue("$taskId", taskId);
            command.Parameters.AddWithValue("$ownerKind", (int)Enum_AttachmentOwnerKind.Task);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadAttachment(reader));
            }
            return list;
        }
    }

    public IReadOnlyList<TaskAttachment> GetMessageAttachmentsByTask(long taskId)
    {
        lock (_syncRoot)
        {
            List<TaskAttachment> list = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = $"""
                SELECT {SELECT_COLUMNS}
                FROM TaskAttachments
                WHERE TaskId = $taskId AND OwnerKind = $ownerKind AND MessageId IS NOT NULL
                ORDER BY MessageId ASC, CreatedAtUtc ASC, Id ASC;
                """;
            command.Parameters.AddWithValue("$taskId", taskId);
            command.Parameters.AddWithValue("$ownerKind", (int)Enum_AttachmentOwnerKind.Message);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadAttachment(reader));
            }
            return list;
        }
    }

    public IReadOnlyList<TaskAttachment> GetMessageAttachments(long messageId)
    {
        lock (_syncRoot)
        {
            List<TaskAttachment> list = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = $"""
                SELECT {SELECT_COLUMNS}
                FROM TaskAttachments
                WHERE MessageId = $messageId AND OwnerKind = $ownerKind
                ORDER BY CreatedAtUtc ASC, Id ASC;
                """;
            command.Parameters.AddWithValue("$messageId", messageId);
            command.Parameters.AddWithValue("$ownerKind", (int)Enum_AttachmentOwnerKind.Message);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadAttachment(reader));
            }
            return list;
        }
    }

    public IReadOnlyDictionary<long, int> GetAttachmentCountsByTask()
    {
        lock (_syncRoot)
        {
            Dictionary<long, int> map = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                SELECT TaskId, COUNT(1)
                FROM TaskAttachments
                WHERE TaskId IS NOT NULL AND OwnerKind IN (1, 2)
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

    public bool UpdateOwner(string attachmentId, long? taskId, long? messageId, Enum_AttachmentOwnerKind ownerKind)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                UPDATE TaskAttachments
                SET TaskId = $taskId,
                    MessageId = $messageId,
                    OwnerKind = $ownerKind
                WHERE Id = $id;
                """;
            command.Parameters.AddWithValue("$taskId", (object?)taskId ?? DBNull.Value);
            command.Parameters.AddWithValue("$messageId", (object?)messageId ?? DBNull.Value);
            command.Parameters.AddWithValue("$ownerKind", (int)ownerKind);
            command.Parameters.AddWithValue("$id", attachmentId);
            return command.ExecuteNonQuery() > 0;
        }
    }

    public bool UpdateAttachmentStorageAndContent(TaskAttachment attachment)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                UPDATE TaskAttachments
                SET TaskId = $taskId,
                    MessageId = $messageId,
                    OwnerKind = $ownerKind,
                    FileName = $fileName,
                    MimeType = $mimeType,
                    SizeBytes = $sizeBytes,
                    IsImage = $isImage,
                    StoragePath = $storagePath,
                    RelativePath = $relativePath,
                    SourcePath = $sourcePath,
                    Sha256 = $sha256,
                    Caption = $caption,
                    UpdatedAtUtc = $updatedAtUtc
                WHERE Id = $id;
                """;
            command.Parameters.AddWithValue("$id", attachment.Id);
            command.Parameters.AddWithValue("$taskId", (object?)attachment.TaskId ?? DBNull.Value);
            command.Parameters.AddWithValue("$messageId", (object?)attachment.MessageId ?? DBNull.Value);
            command.Parameters.AddWithValue("$ownerKind", (int)attachment.OwnerKind);
            command.Parameters.AddWithValue("$fileName", attachment.FileName);
            command.Parameters.AddWithValue("$mimeType", attachment.MimeType);
            command.Parameters.AddWithValue("$sizeBytes", attachment.SizeBytes);
            command.Parameters.AddWithValue("$isImage", attachment.IsImage ? 1 : 0);
            command.Parameters.AddWithValue("$storagePath", attachment.StoragePath);
            command.Parameters.AddWithValue("$relativePath", (object?)attachment.RelativePath ?? DBNull.Value);
            command.Parameters.AddWithValue("$sourcePath", (object?)attachment.SourcePath ?? DBNull.Value);
            command.Parameters.AddWithValue("$sha256", (object?)attachment.Sha256 ?? DBNull.Value);
            command.Parameters.AddWithValue("$caption", (object?)attachment.Caption ?? DBNull.Value);
            command.Parameters.AddWithValue("$updatedAtUtc", attachment.UpdatedAtUtc.HasValue ? attachment.UpdatedAtUtc.Value.ToString("O") : DBNull.Value);
            return command.ExecuteNonQuery() > 0;
        }
    }

    public bool DeleteAttachment(string attachmentId)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = "DELETE FROM TaskAttachments WHERE Id = $id;";
            command.Parameters.AddWithValue("$id", attachmentId);
            return command.ExecuteNonQuery() > 0;
        }
    }

    public int CountBySha256(string sha256)
    {
        if (string.IsNullOrWhiteSpace(sha256))
        {
            return 0;
        }

        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = "SELECT COUNT(1) FROM TaskAttachments WHERE Sha256 = $sha256 COLLATE NOCASE;";
            command.Parameters.AddWithValue("$sha256", sha256.Trim());
            return Convert.ToInt32(command.ExecuteScalar() ?? 0);
        }
    }

    private static TaskAttachment ReadAttachment(SqliteDataReader reader)
    {
        return new TaskAttachment
        {
            Id = reader.GetString(0),
            TaskId = reader.IsDBNull(1) ? null : reader.GetInt64(1),
            MessageId = reader.IsDBNull(2) ? null : reader.GetInt64(2),
            OwnerKind = (Enum_AttachmentOwnerKind)reader.GetInt32(3),
            FileName = reader.GetString(4),
            MimeType = reader.GetString(5),
            SizeBytes = reader.GetInt64(6),
            IsImage = reader.GetInt32(7) != 0,
            StoragePath = reader.GetString(8),
            RelativePath = reader.IsDBNull(9) ? null : reader.GetString(9),
            SourcePath = reader.IsDBNull(10) ? null : reader.GetString(10),
            Sha256 = reader.IsDBNull(11) ? null : reader.GetString(11),
            Caption = reader.IsDBNull(12) ? null : reader.GetString(12),
            CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(13)),
            UpdatedAtUtc = reader.IsDBNull(14) ? null : DateTimeOffset.Parse(reader.GetString(14))
        };
    }
}
