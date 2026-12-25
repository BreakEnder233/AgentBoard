using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

/// <summary>
/// SQLite 幂等执行台账（表 CliIdempotencyRecords，主键 (RepoId, Tool, IdempotencyKey)，默认 24h TTL 自动清理）。
/// 同键同规范化请求摘要返回缓存回执（replayed=true, stateChanged=false）；同键异摘要返回 DigestConflict（409 IDEMPOTENCY_KEY_CONFLICT）。
/// </summary>
public sealed class CliIdempotencyStore
{
    public const string GLOBAL_REPO_SCOPE = "__global__";
    public static readonly TimeSpan DefaultTtl = TimeSpan.FromHours(24);

    private readonly string _connectionString;
    private readonly Lock _syncRoot = new();
    private DateTimeOffset _lastCleanupUtc = DateTimeOffset.MinValue;

    public CliIdempotencyStore(string databasePath)
    {
        string fullPath = Path.GetFullPath(databasePath);
        string? dir = Path.GetDirectoryName(fullPath);
        if (!string.IsNullOrWhiteSpace(dir))
        {
            Directory.CreateDirectory(dir);
        }

        _connectionString = SqliteConnectionHelper.BuildConnectionString(fullPath);
    }

    public void Initialize()
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand cmd = connection.CreateCommand();
            cmd.CommandText = """
                PRAGMA journal_mode = WAL;
                PRAGMA busy_timeout = 5000;

                CREATE TABLE IF NOT EXISTS CliIdempotencyRecords (
                    RepoId TEXT NOT NULL,
                    Tool TEXT NOT NULL,
                    IdempotencyKey TEXT NOT NULL,
                    RequestSha256 TEXT NOT NULL,
                    HttpStatusCode INTEGER NOT NULL,
                    ResponseDataJson TEXT NOT NULL,
                    ResponseText TEXT NOT NULL,
                    ReceiptId TEXT NOT NULL,
                    BoundTaskId INTEGER NULL,
                    RevisionBefore INTEGER NULL,
                    RevisionAfter INTEGER NULL,
                    Verified INTEGER NULL,
                    CreatedAtUtc TEXT NOT NULL,
                    ExpiresAtUtc TEXT NOT NULL,
                    PRIMARY KEY (RepoId, Tool, IdempotencyKey)
                );

                CREATE INDEX IF NOT EXISTS IX_CliIdempotencyRecords_ExpiresAt
                    ON CliIdempotencyRecords(ExpiresAtUtc);
                """;
            cmd.ExecuteNonQuery();
        }
    }

    public CliIdempotencyLookupResult Lookup(
        string? repoId,
        string tool,
        string idempotencyKey,
        string requestSha256,
        DateTimeOffset? nowUtc = null)
    {
        string normalizedRepo = NormalizeRepoScope(repoId);
        string normalizedTool = tool.Trim();
        string normalizedKey = idempotencyKey.Trim();
        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;

        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            MaybeCleanupExpiredLocked(connection, now);

            CliIdempotencyRecord? record = ReadRecordLocked(connection, normalizedRepo, normalizedTool, normalizedKey);
            if (record is null)
            {
                return new CliIdempotencyLookupResult(CliIdempotencyLookupStatus.Miss, null);
            }

            if (record.ExpiresAtUtc <= now)
            {
                DeleteRecordLocked(connection, normalizedRepo, normalizedTool, normalizedKey);
                return new CliIdempotencyLookupResult(CliIdempotencyLookupStatus.Miss, null);
            }

            if (!string.Equals(record.RequestSha256, requestSha256, StringComparison.OrdinalIgnoreCase))
            {
                return new CliIdempotencyLookupResult(CliIdempotencyLookupStatus.DigestConflict, record);
            }

            return new CliIdempotencyLookupResult(CliIdempotencyLookupStatus.ReplayHit, record);
        }
    }

    public void Save(CliIdempotencyRecord record, TimeSpan? ttl = null, DateTimeOffset? nowUtc = null)
    {
        ArgumentNullException.ThrowIfNull(record);

        DateTimeOffset now = nowUtc ?? (record.CreatedAtUtc == default ? DateTimeOffset.UtcNow : record.CreatedAtUtc);
        DateTimeOffset expiresAt = record.ExpiresAtUtc == default ? now + (ttl ?? DefaultTtl) : record.ExpiresAtUtc;
        string normalizedRepo = NormalizeRepoScope(record.RepoId);

        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            MaybeCleanupExpiredLocked(connection, now);

            using SqliteCommand cmd = connection.CreateCommand();
            cmd.CommandText = """
                INSERT INTO CliIdempotencyRecords (
                    RepoId, Tool, IdempotencyKey, RequestSha256, HttpStatusCode,
                    ResponseDataJson, ResponseText, ReceiptId, BoundTaskId,
                    RevisionBefore, RevisionAfter, Verified, CreatedAtUtc, ExpiresAtUtc
                ) VALUES (
                    $repoId, $tool, $key, $sha, $status,
                    $dataJson, $text, $receiptId, $boundTaskId,
                    $revBefore, $revAfter, $verified, $createdAt, $expiresAt
                )
                ON CONFLICT(RepoId, Tool, IdempotencyKey) DO UPDATE SET
                    RequestSha256 = excluded.RequestSha256,
                    HttpStatusCode = excluded.HttpStatusCode,
                    ResponseDataJson = excluded.ResponseDataJson,
                    ResponseText = excluded.ResponseText,
                    ReceiptId = excluded.ReceiptId,
                    BoundTaskId = excluded.BoundTaskId,
                    RevisionBefore = excluded.RevisionBefore,
                    RevisionAfter = excluded.RevisionAfter,
                    Verified = excluded.Verified,
                    CreatedAtUtc = excluded.CreatedAtUtc,
                    ExpiresAtUtc = excluded.ExpiresAtUtc;
                """;
            cmd.Parameters.AddWithValue("$repoId", normalizedRepo);
            cmd.Parameters.AddWithValue("$tool", record.Tool.Trim());
            cmd.Parameters.AddWithValue("$key", record.IdempotencyKey.Trim());
            cmd.Parameters.AddWithValue("$sha", record.RequestSha256.Trim());
            cmd.Parameters.AddWithValue("$status", record.HttpStatusCode);
            cmd.Parameters.AddWithValue("$dataJson", record.ResponseDataJson ?? "null");
            cmd.Parameters.AddWithValue("$text", record.ResponseText ?? string.Empty);
            cmd.Parameters.AddWithValue("$receiptId", record.ReceiptId ?? string.Empty);
            cmd.Parameters.AddWithValue("$boundTaskId", (object?)record.BoundTaskId ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$revBefore", (object?)record.RevisionBefore ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$revAfter", (object?)record.RevisionAfter ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$verified", record.Verified.HasValue ? (record.Verified.Value ? 1 : 0) : DBNull.Value);
            cmd.Parameters.AddWithValue("$createdAt", now.ToString("O"));
            cmd.Parameters.AddWithValue("$expiresAt", expiresAt.ToString("O"));
            cmd.ExecuteNonQuery();
        }
    }

    public int PurgeExpired(DateTimeOffset? nowUtc = null)
    {
        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            return DeleteExpiredLocked(connection, now);
        }
    }

    public static string NormalizeRepoScope(string? repoId)
    {
        return string.IsNullOrWhiteSpace(repoId) ? GLOBAL_REPO_SCOPE : repoId.Trim();
    }

    private void MaybeCleanupExpiredLocked(SqliteConnection connection, DateTimeOffset now)
    {
        if (now - _lastCleanupUtc < TimeSpan.FromMinutes(10))
        {
            return;
        }

        _lastCleanupUtc = now;
        DeleteExpiredLocked(connection, now);
    }

    private static int DeleteExpiredLocked(SqliteConnection connection, DateTimeOffset now)
    {
        using SqliteCommand cmd = connection.CreateCommand();
        cmd.CommandText = "DELETE FROM CliIdempotencyRecords WHERE ExpiresAtUtc <= $now;";
        cmd.Parameters.AddWithValue("$now", now.ToString("O"));
        return cmd.ExecuteNonQuery();
    }

    private static void DeleteRecordLocked(SqliteConnection connection, string repoId, string tool, string key)
    {
        using SqliteCommand cmd = connection.CreateCommand();
        cmd.CommandText = "DELETE FROM CliIdempotencyRecords WHERE RepoId = $repoId AND Tool = $tool AND IdempotencyKey = $key;";
        cmd.Parameters.AddWithValue("$repoId", repoId);
        cmd.Parameters.AddWithValue("$tool", tool);
        cmd.Parameters.AddWithValue("$key", key);
        cmd.ExecuteNonQuery();
    }

    private static CliIdempotencyRecord? ReadRecordLocked(SqliteConnection connection, string repoId, string tool, string key)
    {
        using SqliteCommand cmd = connection.CreateCommand();
        cmd.CommandText = """
            SELECT RepoId, Tool, IdempotencyKey, RequestSha256, HttpStatusCode,
                   ResponseDataJson, ResponseText, ReceiptId, BoundTaskId,
                   RevisionBefore, RevisionAfter, Verified, CreatedAtUtc, ExpiresAtUtc
            FROM CliIdempotencyRecords
            WHERE RepoId = $repoId AND Tool = $tool AND IdempotencyKey = $key;
            """;
        cmd.Parameters.AddWithValue("$repoId", repoId);
        cmd.Parameters.AddWithValue("$tool", tool);
        cmd.Parameters.AddWithValue("$key", key);

        using SqliteDataReader reader = cmd.ExecuteReader();
        if (!reader.Read())
        {
            return null;
        }

        return new CliIdempotencyRecord
        {
            RepoId = reader.GetString(0),
            Tool = reader.GetString(1),
            IdempotencyKey = reader.GetString(2),
            RequestSha256 = reader.GetString(3),
            HttpStatusCode = reader.GetInt32(4),
            ResponseDataJson = reader.GetString(5),
            ResponseText = reader.GetString(6),
            ReceiptId = reader.GetString(7),
            BoundTaskId = reader.IsDBNull(8) ? null : reader.GetInt64(8),
            RevisionBefore = reader.IsDBNull(9) ? null : reader.GetInt64(9),
            RevisionAfter = reader.IsDBNull(10) ? null : reader.GetInt64(10),
            Verified = reader.IsDBNull(11) ? null : reader.GetInt32(11) != 0,
            CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(12)),
            ExpiresAtUtc = DateTimeOffset.Parse(reader.GetString(13))
        };
    }
}
