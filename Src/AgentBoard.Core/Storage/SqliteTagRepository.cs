using System.Text.Json;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

public sealed class SqliteTagRepository : ITagRepository
{
    private const string DEFAULT_TAGS_SEEDED_KEY = "default_tags_seeded";
    private readonly string _connectionString;
    private readonly Lock _syncRoot = new();

    public SqliteTagRepository(string databasePath)
    {
        _connectionString = SqliteConnectionHelper.BuildConnectionString(databasePath);
    }

    public IReadOnlyList<TagItem> GetAllTags()
    {
        lock (_syncRoot)
        {
            List<TagItem> result = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                SELECT Id, Name, ParentId, Color, Description, DefaultModel, DefaultVerifyPreset,
                       DefaultRequireWalkthrough, PromptHint, SortOrder, CreatedAtUtc, UpdatedAtUtc, DefaultWorkflowId, DefaultWorkflowInputsJson
                FROM Tags
                ORDER BY SortOrder ASC, Id ASC;
                """;
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                result.Add(ReadTag(reader));
            }
            return result;
        }
    }

    public TagItem? GetTag(long tagId)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                SELECT Id, Name, ParentId, Color, Description, DefaultModel, DefaultVerifyPreset,
                       DefaultRequireWalkthrough, PromptHint, SortOrder, CreatedAtUtc, UpdatedAtUtc, DefaultWorkflowId, DefaultWorkflowInputsJson
                FROM Tags
                WHERE Id = $id;
                """;
            command.Parameters.AddWithValue("$id", tagId);
            using SqliteDataReader reader = command.ExecuteReader();
            return reader.Read() ? ReadTag(reader) : null;
        }
    }

    public long InsertTag(TagItem tag)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                INSERT INTO Tags (
                    Name, ParentId, Color, Description, DefaultModel, DefaultVerifyPreset,
                    DefaultRequireWalkthrough, PromptHint, SortOrder, CreatedAtUtc, UpdatedAtUtc, DefaultWorkflowId, DefaultWorkflowInputsJson
                ) VALUES (
                    $name, $parentId, $color, $description, $defaultModel, $defaultVerifyPreset,
                    $defaultRequireWalkthrough, $promptHint, $sortOrder, $createdAtUtc, $updatedAtUtc, $defaultWorkflowId, $defaultWorkflowInputsJson
                );
                SELECT last_insert_rowid();
                """;
            BindTagParameters(command, tag);
            long id = (long)(command.ExecuteScalar() ?? throw new InvalidOperationException("插入标签失败。"));
            tag.Id = id;
            return id;
        }
    }

    public void UpdateTag(TagItem tag)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                UPDATE Tags SET
                    Name = $name,
                    ParentId = $parentId,
                    Color = $color,
                    Description = $description,
                    DefaultModel = $defaultModel,
                    DefaultVerifyPreset = $defaultVerifyPreset,
                    DefaultRequireWalkthrough = $defaultRequireWalkthrough,
                    PromptHint = $promptHint,
                    SortOrder = $sortOrder,
                    UpdatedAtUtc = $updatedAtUtc,
                    DefaultWorkflowId = $defaultWorkflowId,
                    DefaultWorkflowInputsJson = $defaultWorkflowInputsJson
                WHERE Id = $id;
                """;
            command.Parameters.AddWithValue("$id", tag.Id);
            BindTagParameters(command, tag);
            command.ExecuteNonQuery();
        }
    }

    public void DeleteTag(long tagId, Enum_TagDeletePolicy policy)
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteTransaction transaction = connection.BeginTransaction();
            try
            {
                long? parentId = null;
                using (SqliteCommand getCmd = connection.CreateCommand())
                {
                    getCmd.Transaction = transaction;
                    getCmd.CommandText = "SELECT ParentId FROM Tags WHERE Id = $id;";
                    getCmd.Parameters.AddWithValue("$id", tagId);
                    object? raw = getCmd.ExecuteScalar();
                    if (raw is long pid)
                    {
                        parentId = pid;
                    }
                }

                if (policy == Enum_TagDeletePolicy.PromoteChildren)
                {
                    using SqliteCommand promoteCmd = connection.CreateCommand();
                    promoteCmd.Transaction = transaction;
                    promoteCmd.CommandText = "UPDATE Tags SET ParentId = $newParentId WHERE ParentId = $id;";
                    promoteCmd.Parameters.AddWithValue("$newParentId", (object?)parentId ?? DBNull.Value);
                    promoteCmd.Parameters.AddWithValue("$id", tagId);
                    promoteCmd.ExecuteNonQuery();

                    DeleteSingleTag(connection, transaction, tagId);
                }
                else
                {
                    List<long> toDelete = CollectSubtreeIds(connection, transaction, tagId);
                    for (int i = toDelete.Count - 1; i >= 0; i--)
                    {
                        DeleteSingleTag(connection, transaction, toDelete[i]);
                    }
                }

                transaction.Commit();
            }
            catch
            {
                transaction.Rollback();
                throw;
            }
        }
    }

    public bool IsDefaultTagsSeeded()
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = "SELECT Value FROM BoardMetadata WHERE Key = $key;";
            command.Parameters.AddWithValue("$key", DEFAULT_TAGS_SEEDED_KEY);
            try
            {
                object? raw = command.ExecuteScalar();
                return string.Equals(raw?.ToString(), "1", StringComparison.Ordinal);
            }
            catch (SqliteException)
            {
                return false;
            }
        }
    }

    public void MarkDefaultTagsSeeded()
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                CREATE TABLE IF NOT EXISTS BoardMetadata (
                    Key TEXT PRIMARY KEY,
                    Value TEXT NOT NULL
                );
                INSERT OR REPLACE INTO BoardMetadata (Key, Value)
                VALUES ($key, '1');
                """;
            command.Parameters.AddWithValue("$key", DEFAULT_TAGS_SEEDED_KEY);
            command.ExecuteNonQuery();
        }
    }

    private static List<long> CollectSubtreeIds(SqliteConnection connection, SqliteTransaction transaction, long rootId)
    {
        List<long> result = [rootId];
        Queue<long> queue = new();
        queue.Enqueue(rootId);

        while (queue.Count > 0)
        {
            long current = queue.Dequeue();
            using SqliteCommand cmd = connection.CreateCommand();
            cmd.Transaction = transaction;
            cmd.CommandText = "SELECT Id FROM Tags WHERE ParentId = $parentId;";
            cmd.Parameters.AddWithValue("$parentId", current);
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                long childId = reader.GetInt64(0);
                result.Add(childId);
                queue.Enqueue(childId);
            }
        }

        return result;
    }

    private static void DeleteSingleTag(SqliteConnection connection, SqliteTransaction transaction, long tagId)
    {
        using SqliteCommand cmd = connection.CreateCommand();
        cmd.Transaction = transaction;
        cmd.CommandText = "DELETE FROM Tags WHERE Id = $id;";
        cmd.Parameters.AddWithValue("$id", tagId);
        cmd.ExecuteNonQuery();
    }

    private static void BindTagParameters(SqliteCommand command, TagItem tag)
    {
        command.Parameters.AddWithValue("$name", tag.Name);
        command.Parameters.AddWithValue("$parentId", (object?)tag.ParentId ?? DBNull.Value);
        command.Parameters.AddWithValue("$color", tag.Color);
        command.Parameters.AddWithValue("$description", tag.Description);
        command.Parameters.AddWithValue("$defaultModel", (object?)tag.DefaultModel ?? DBNull.Value);
        command.Parameters.AddWithValue("$defaultVerifyPreset", (object?)tag.DefaultVerifyPreset ?? DBNull.Value);
        command.Parameters.AddWithValue("$defaultRequireWalkthrough", tag.DefaultRequireWalkthrough.HasValue ? (tag.DefaultRequireWalkthrough.Value ? 1 : 0) : DBNull.Value);
        command.Parameters.AddWithValue("$promptHint", (object?)tag.PromptHint ?? DBNull.Value);
        command.Parameters.AddWithValue("$sortOrder", tag.SortOrder);
        command.Parameters.AddWithValue("$createdAtUtc", tag.CreatedAtUtc.ToString("O"));
        command.Parameters.AddWithValue("$updatedAtUtc", tag.UpdatedAtUtc.ToString("O"));
        command.Parameters.AddWithValue("$defaultWorkflowId", (object?)tag.DefaultWorkflowId ?? DBNull.Value);
        string? defaultWorkflowInputsJson = tag.DefaultWorkflowInputs is { Count: > 0 } ? JsonSerializer.Serialize(tag.DefaultWorkflowInputs) : null;
        command.Parameters.AddWithValue("$defaultWorkflowInputsJson", (object?)defaultWorkflowInputsJson ?? DBNull.Value);
    }

    private static TagItem ReadTag(SqliteDataReader reader)
    {
        return new TagItem
        {
            Id = reader.GetInt64(0),
            Name = reader.GetString(1),
            ParentId = reader.IsDBNull(2) ? null : reader.GetInt64(2),
            Color = reader.GetString(3),
            Description = reader.GetString(4),
            DefaultModel = reader.IsDBNull(5) ? null : reader.GetString(5),
            DefaultVerifyPreset = reader.IsDBNull(6) ? null : reader.GetString(6),
            DefaultRequireWalkthrough = reader.IsDBNull(7) ? null : reader.GetInt32(7) != 0,
            PromptHint = reader.IsDBNull(8) ? null : reader.GetString(8),
            SortOrder = reader.GetInt32(9),
            CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(10)),
            UpdatedAtUtc = DateTimeOffset.Parse(reader.GetString(11)),
            DefaultWorkflowId = reader.IsDBNull(12) ? null : reader.GetString(12),
            DefaultWorkflowInputs = SqliteTaskRepository.ReadStringDictionaryJson(reader, 13)
        };
    }
}
