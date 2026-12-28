using System.Globalization;
using AgentBoard.Core.Storage;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Workflow.Storage;

/// <summary>
/// 仓外工作流草稿资产 SQLite 仓储（表 <c>WorkflowDraftAssets</c>）：
/// - 共享构造（<see cref="ISqliteTransactionScope"/>）：与仓库 <c>agent-board.db</c> 共享连接与事务；
/// - 独立构造（<c>databasePath</c>）：支持独立 WAL SQLite 数据库与可重入事务作用域。
/// </summary>
public sealed class SqliteWorkflowDraftRepository : IWorkflowDraftRepository
{
    private readonly ISqliteTransactionScope _scope;
    private readonly StandaloneSqliteTransactionScope? _standaloneScope;
    private readonly AsyncLocal<(SqliteConnection Connection, SqliteTransaction Transaction)?> _localSharedTransaction = new();

    public SqliteWorkflowDraftRepository(ISqliteTransactionScope transactionScope)
    {
        _scope = transactionScope ?? throw new ArgumentNullException(nameof(transactionScope));
    }

    public SqliteWorkflowDraftRepository(string databasePath)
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
                CREATE TABLE IF NOT EXISTS WorkflowDraftAssets (
                    DraftId TEXT PRIMARY KEY,
                    RepoId TEXT NULL,
                    AssetKind INTEGER NOT NULL,
                    BareId TEXT NOT NULL,
                    SourceTaskId INTEGER NULL,
                    SourceRunId TEXT NULL,
                    ContentText TEXT NOT NULL,
                    ContentSha256 TEXT NOT NULL,
                    ApprovalStatus INTEGER NOT NULL,
                    ApprovedBy TEXT NULL,
                    ApprovedAtUtc TEXT NULL,
                    PromotedTargetRef TEXT NULL,
                    CreatedAtUtc TEXT NOT NULL
                );

                CREATE INDEX IF NOT EXISTS IX_WorkflowDraftAssets_Repo_Status_Created
                    ON WorkflowDraftAssets(RepoId, ApprovalStatus, CreatedAtUtc DESC);
                CREATE INDEX IF NOT EXISTS IX_WorkflowDraftAssets_Task_Run
                    ON WorkflowDraftAssets(SourceTaskId, SourceRunId, CreatedAtUtc DESC);
                """);
            cmd.ExecuteNonQuery();
            return 0;
        });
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

    public void InsertDraft(WorkflowDraftAssetRecord draft)
    {
        ArgumentNullException.ThrowIfNull(draft);
        ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                INSERT INTO WorkflowDraftAssets (
                    DraftId, RepoId, AssetKind, BareId, SourceTaskId, SourceRunId,
                    ContentText, ContentSha256, ApprovalStatus, ApprovedBy, ApprovedAtUtc,
                    PromotedTargetRef, CreatedAtUtc
                ) VALUES (
                    $draftId, $repoId, $assetKind, $bareId, $sourceTaskId, $sourceRunId,
                    $contentText, $contentSha256, $approvalStatus, $approvedBy, $approvedAtUtc,
                    $promotedTargetRef, $createdAtUtc
                );
                """);
            BindDraftParameters(cmd, draft);
            cmd.ExecuteNonQuery();
            return 0;
        });
    }

    public void UpdateDraft(WorkflowDraftAssetRecord draft)
    {
        ArgumentNullException.ThrowIfNull(draft);
        ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                UPDATE WorkflowDraftAssets SET
                    RepoId = $repoId,
                    AssetKind = $assetKind,
                    BareId = $bareId,
                    SourceTaskId = $sourceTaskId,
                    SourceRunId = $sourceRunId,
                    ContentText = $contentText,
                    ContentSha256 = $contentSha256,
                    ApprovalStatus = $approvalStatus,
                    ApprovedBy = $approvedBy,
                    ApprovedAtUtc = $approvedAtUtc,
                    PromotedTargetRef = $promotedTargetRef,
                    CreatedAtUtc = $createdAtUtc
                WHERE DraftId = $draftId;
                """);
            BindDraftParameters(cmd, draft);
            int affected = cmd.ExecuteNonQuery();
            if (affected == 0)
            {
                throw new InvalidOperationException($"工作流草稿资产 '{draft.DraftId}' 不存在，无法更新。");
            }

            return affected;
        });
    }

    public WorkflowDraftAssetRecord? GetDraft(string draftId)
    {
        if (string.IsNullOrWhiteSpace(draftId))
        {
            return null;
        }

        return ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, $"""
                SELECT {SelectColumns}
                FROM WorkflowDraftAssets
                WHERE DraftId = $draftId;
                """);
            cmd.Parameters.AddWithValue("$draftId", draftId.Trim());
            using SqliteDataReader reader = cmd.ExecuteReader();
            return reader.Read() ? ReadDraft(reader) : null;
        });
    }

    public IReadOnlyList<WorkflowDraftAssetRecord> ListDrafts(
        string? repoId = null,
        WorkflowDraftAssetKind? assetKind = null,
        WorkflowDraftApprovalStatus? approvalStatus = null,
        long? sourceTaskId = null,
        string? sourceRunId = null,
        int limit = 100,
        int offset = 0)
    {
        int clampedLimit = Math.Clamp(limit, 1, 500);
        int clampedOffset = Math.Max(0, offset);

        return ExecuteWithScopedConnection((conn, tx) =>
        {
            List<string> whereClauses = [];
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.Transaction = tx;

            if (!string.IsNullOrWhiteSpace(repoId))
            {
                whereClauses.Add("RepoId = $repoId");
                cmd.Parameters.AddWithValue("$repoId", repoId.Trim());
            }

            if (assetKind.HasValue)
            {
                whereClauses.Add("AssetKind = $assetKind");
                cmd.Parameters.AddWithValue("$assetKind", (int)assetKind.Value);
            }

            if (approvalStatus.HasValue)
            {
                whereClauses.Add("ApprovalStatus = $approvalStatus");
                cmd.Parameters.AddWithValue("$approvalStatus", (int)approvalStatus.Value);
            }

            if (sourceTaskId.HasValue)
            {
                whereClauses.Add("SourceTaskId = $sourceTaskId");
                cmd.Parameters.AddWithValue("$sourceTaskId", sourceTaskId.Value);
            }

            if (!string.IsNullOrWhiteSpace(sourceRunId))
            {
                whereClauses.Add("SourceRunId = $sourceRunId");
                cmd.Parameters.AddWithValue("$sourceRunId", sourceRunId.Trim());
            }

            string whereSql = whereClauses.Count > 0
                ? "WHERE " + string.Join(" AND ", whereClauses)
                : string.Empty;

            cmd.CommandText = $"""
                SELECT {SelectColumns}
                FROM WorkflowDraftAssets
                {whereSql}
                ORDER BY CreatedAtUtc DESC, DraftId DESC
                LIMIT $limit OFFSET $offset;
                """;
            cmd.Parameters.AddWithValue("$limit", clampedLimit);
            cmd.Parameters.AddWithValue("$offset", clampedOffset);

            List<WorkflowDraftAssetRecord> items = [];
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                items.Add(ReadDraft(reader));
            }

            return items;
        });
    }

    public bool DeleteDraft(string draftId)
    {
        if (string.IsNullOrWhiteSpace(draftId))
        {
            return false;
        }

        return ExecuteWithScopedConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                DELETE FROM WorkflowDraftAssets
                WHERE DraftId = $draftId;
                """);
            cmd.Parameters.AddWithValue("$draftId", draftId.Trim());
            return cmd.ExecuteNonQuery() > 0;
        });
    }

    private const string SelectColumns = """
        DraftId, RepoId, AssetKind, BareId, SourceTaskId, SourceRunId,
        ContentText, ContentSha256, ApprovalStatus, ApprovedBy, ApprovedAtUtc,
        PromotedTargetRef, CreatedAtUtc
        """;

    private T ExecuteWithScopedConnection<T>(Func<SqliteConnection, SqliteTransaction?, T> callback)
    {
        (SqliteConnection Connection, SqliteTransaction Transaction)? local = _localSharedTransaction.Value;
        if (local.HasValue)
        {
            return callback(local.Value.Connection, local.Value.Transaction);
        }

        return _scope.ExecuteWithConnection(callback);
    }

    private static void BindDraftParameters(SqliteCommand cmd, WorkflowDraftAssetRecord draft)
    {
        cmd.Parameters.AddWithValue("$draftId", draft.DraftId);
        cmd.Parameters.AddWithValue("$repoId", (object?)draft.RepoId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$assetKind", (int)draft.AssetKind);
        cmd.Parameters.AddWithValue("$bareId", draft.BareId);
        cmd.Parameters.AddWithValue("$sourceTaskId", draft.SourceTaskId.HasValue ? draft.SourceTaskId.Value : DBNull.Value);
        cmd.Parameters.AddWithValue("$sourceRunId", (object?)draft.SourceRunId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$contentText", draft.ContentText);
        cmd.Parameters.AddWithValue("$contentSha256", draft.ContentSha256);
        cmd.Parameters.AddWithValue("$approvalStatus", (int)draft.ApprovalStatus);
        cmd.Parameters.AddWithValue("$approvedBy", (object?)draft.ApprovedBy ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$approvedAtUtc", draft.ApprovedAtUtc.HasValue ? draft.ApprovedAtUtc.Value.ToString("O") : DBNull.Value);
        cmd.Parameters.AddWithValue("$promotedTargetRef", (object?)draft.PromotedTargetRef ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$createdAtUtc", draft.CreatedAtUtc.ToString("O"));
    }

    private static WorkflowDraftAssetRecord ReadDraft(SqliteDataReader reader)
    {
        return new WorkflowDraftAssetRecord
        {
            DraftId = reader.GetString(0),
            RepoId = reader.IsDBNull(1) ? null : reader.GetString(1),
            AssetKind = (WorkflowDraftAssetKind)reader.GetInt32(2),
            BareId = reader.GetString(3),
            SourceTaskId = reader.IsDBNull(4) ? null : reader.GetInt64(4),
            SourceRunId = reader.IsDBNull(5) ? null : reader.GetString(5),
            ContentText = reader.GetString(6),
            ContentSha256 = reader.GetString(7),
            ApprovalStatus = (WorkflowDraftApprovalStatus)reader.GetInt32(8),
            ApprovedBy = reader.IsDBNull(9) ? null : reader.GetString(9),
            ApprovedAtUtc = reader.IsDBNull(10)
                ? null
                : DateTimeOffset.Parse(reader.GetString(10), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind),
            PromotedTargetRef = reader.IsDBNull(11) ? null : reader.GetString(11),
            CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(12), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind)
        };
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
