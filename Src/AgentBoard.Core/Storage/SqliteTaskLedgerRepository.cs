using System.Globalization;
using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

public sealed class SqliteTaskLedgerRepository
{
    private readonly ISqliteTransactionScope _scope;

    public SqliteTaskLedgerRepository(ISqliteTransactionScope scope)
    {
        _scope = scope ?? throw new ArgumentNullException(nameof(scope));
    }

    public SqliteTaskLedgerRepository(string databasePath)
    {
        SqliteTaskRepository repo = new(databasePath);
        repo.Initialize();
        _scope = repo;
    }

    public long UpsertEntry(TaskLedgerEntry entry)
    {
        ArgumentNullException.ThrowIfNull(entry);
        string sessionId = entry.SessionId?.Trim() ?? string.Empty;
        string adapterName = string.IsNullOrWhiteSpace(entry.AdapterName) ? "unknown" : entry.AdapterName.Trim();
        string model = entry.Model?.Trim() ?? string.Empty;
        string phase = string.IsNullOrWhiteSpace(entry.Phase) ? "execution" : entry.Phase.Trim();
        string usageSource = string.IsNullOrWhiteSpace(entry.UsageSource) ? "none" : entry.UsageSource.Trim();
        DateTimeOffset recordedAt = entry.RecordedAtUtc == default ? DateTimeOffset.UtcNow : entry.RecordedAtUtc;
        string recordedAtIso = recordedAt.ToUniversalTime().ToString("O");

        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            if (!string.IsNullOrEmpty(sessionId))
            {
                using SqliteCommand findCmd = CreateCommand(conn, tx, """
                    SELECT Id, InputTokens, OutputTokens, CachedTokens, EstimatedCostUsd, DurationMs, Model, UsageSource
                    FROM TaskLedger
                    WHERE TaskId = $taskId AND SessionId = $sessionId AND Phase = $phase COLLATE NOCASE
                    ORDER BY Id DESC
                    LIMIT 1;
                    """);
                findCmd.Parameters.AddWithValue("$taskId", entry.TaskId);
                findCmd.Parameters.AddWithValue("$sessionId", sessionId);
                findCmd.Parameters.AddWithValue("$phase", phase);

                using SqliteDataReader reader = findCmd.ExecuteReader();
                if (reader.Read())
                {
                    long existingId = reader.GetInt64(0);
                    long nextInput = Math.Max(reader.GetInt64(1), Math.Max(0, entry.InputTokens));
                    long nextOutput = Math.Max(reader.GetInt64(2), Math.Max(0, entry.OutputTokens));
                    long nextCached = Math.Max(reader.GetInt64(3), Math.Max(0, entry.CachedTokens));
                    decimal nextCost = Math.Max(Convert.ToDecimal(reader.GetDouble(4), CultureInfo.InvariantCulture), Math.Max(0m, entry.EstimatedCostUsd));
                    long nextDuration = Math.Max(reader.GetInt64(5), Math.Max(0, entry.DurationMs));
                    string existingModel = reader.GetString(6);
                    string existingSource = reader.GetString(7);
                    string nextModel = string.IsNullOrWhiteSpace(model) ? existingModel : model;
                    string nextSource = usageSource is "duration_only" or "none" && existingSource is not ("duration_only" or "none")
                        ? existingSource
                        : usageSource;
                    reader.Close();

                    using SqliteCommand updateCmd = CreateCommand(conn, tx, """
                        UPDATE TaskLedger SET
                            AdapterName = $adapterName,
                            Model = $model,
                            InputTokens = $inputTokens,
                            OutputTokens = $outputTokens,
                            CachedTokens = $cachedTokens,
                            EstimatedCostUsd = $estimatedCostUsd,
                            DurationMs = $durationMs,
                            UsageSource = $usageSource,
                            RecordedAtUtc = $recordedAtUtc
                        WHERE Id = $id;
                        """);
                    updateCmd.Parameters.AddWithValue("$id", existingId);
                    updateCmd.Parameters.AddWithValue("$adapterName", adapterName);
                    updateCmd.Parameters.AddWithValue("$model", nextModel);
                    updateCmd.Parameters.AddWithValue("$inputTokens", nextInput);
                    updateCmd.Parameters.AddWithValue("$outputTokens", nextOutput);
                    updateCmd.Parameters.AddWithValue("$cachedTokens", nextCached);
                    updateCmd.Parameters.AddWithValue("$estimatedCostUsd", (double)nextCost);
                    updateCmd.Parameters.AddWithValue("$durationMs", nextDuration);
                    updateCmd.Parameters.AddWithValue("$usageSource", nextSource);
                    updateCmd.Parameters.AddWithValue("$recordedAtUtc", recordedAtIso);
                    updateCmd.ExecuteNonQuery();
                    entry.Id = existingId;
                    return existingId;
                }
            }

            using SqliteCommand insertCmd = CreateCommand(conn, tx, """
                INSERT INTO TaskLedger (
                    TaskId, SessionId, AdapterName, Model, Phase,
                    InputTokens, OutputTokens, CachedTokens, EstimatedCostUsd,
                    DurationMs, UsageSource, RecordedAtUtc
                ) VALUES (
                    $taskId, $sessionId, $adapterName, $model, $phase,
                    $inputTokens, $outputTokens, $cachedTokens, $estimatedCostUsd,
                    $durationMs, $usageSource, $recordedAtUtc
                );
                SELECT last_insert_rowid();
                """);
            insertCmd.Parameters.AddWithValue("$taskId", entry.TaskId);
            insertCmd.Parameters.AddWithValue("$sessionId", sessionId);
            insertCmd.Parameters.AddWithValue("$adapterName", adapterName);
            insertCmd.Parameters.AddWithValue("$model", model);
            insertCmd.Parameters.AddWithValue("$phase", phase);
            insertCmd.Parameters.AddWithValue("$inputTokens", Math.Max(0, entry.InputTokens));
            insertCmd.Parameters.AddWithValue("$outputTokens", Math.Max(0, entry.OutputTokens));
            insertCmd.Parameters.AddWithValue("$cachedTokens", Math.Max(0, entry.CachedTokens));
            insertCmd.Parameters.AddWithValue("$estimatedCostUsd", (double)Math.Max(0m, entry.EstimatedCostUsd));
            insertCmd.Parameters.AddWithValue("$durationMs", Math.Max(0, entry.DurationMs));
            insertCmd.Parameters.AddWithValue("$usageSource", usageSource);
            insertCmd.Parameters.AddWithValue("$recordedAtUtc", recordedAtIso);
            long id = (long)(insertCmd.ExecuteScalar() ?? throw new InvalidOperationException("写入 TaskLedger 失败。"));
            entry.Id = id;
            return id;
        });
    }

    public IReadOnlyList<TaskLedgerEntry> GetEntriesByTask(long taskId)
    {
        return QueryEntries(fromUtc: null, toUtc: null, taskId: taskId, limit: 500);
    }

    public IReadOnlyList<TaskLedgerEntry> QueryEntries(
        DateTimeOffset? fromUtc,
        DateTimeOffset? toUtc,
        long? taskId = null,
        int limit = 2000)
    {
        int clampedLimit = Math.Clamp(limit, 1, 20_000);
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            List<string> predicates = [];
            using SqliteCommand cmd = CreateCommand(conn, tx, string.Empty);

            if (taskId.HasValue)
            {
                predicates.Add("TaskId = $taskId");
                cmd.Parameters.AddWithValue("$taskId", taskId.Value);
            }
            if (fromUtc.HasValue)
            {
                predicates.Add("RecordedAtUtc >= $fromUtc");
                cmd.Parameters.AddWithValue("$fromUtc", fromUtc.Value.ToUniversalTime().ToString("O"));
            }
            if (toUtc.HasValue)
            {
                predicates.Add("RecordedAtUtc <= $toUtc");
                cmd.Parameters.AddWithValue("$toUtc", toUtc.Value.ToUniversalTime().ToString("O"));
            }

            string whereSql = predicates.Count > 0 ? $"WHERE {string.Join(" AND ", predicates)}" : string.Empty;
            cmd.CommandText = $"""
                SELECT Id, TaskId, SessionId, AdapterName, Model, Phase,
                       InputTokens, OutputTokens, CachedTokens, EstimatedCostUsd,
                       DurationMs, UsageSource, RecordedAtUtc
                FROM TaskLedger
                {whereSql}
                ORDER BY RecordedAtUtc DESC, Id DESC
                LIMIT $limit;
                """;
            cmd.Parameters.AddWithValue("$limit", clampedLimit);

            List<TaskLedgerEntry> rows = [];
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                rows.Add(new TaskLedgerEntry
                {
                    Id = reader.GetInt64(0),
                    TaskId = reader.GetInt64(1),
                    SessionId = reader.GetString(2),
                    AdapterName = reader.GetString(3),
                    Model = reader.GetString(4),
                    Phase = reader.GetString(5),
                    InputTokens = reader.GetInt64(6),
                    OutputTokens = reader.GetInt64(7),
                    CachedTokens = reader.GetInt64(8),
                    EstimatedCostUsd = Convert.ToDecimal(reader.GetDouble(9), CultureInfo.InvariantCulture),
                    DurationMs = reader.GetInt64(10),
                    UsageSource = reader.GetString(11),
                    RecordedAtUtc = DateTimeOffset.Parse(reader.GetString(12), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind)
                });
            }

            return rows;
        });
    }

    private static SqliteCommand CreateCommand(SqliteConnection conn, SqliteTransaction? tx, string sql)
    {
        SqliteCommand cmd = conn.CreateCommand();
        cmd.CommandText = sql;
        if (tx is not null)
        {
            cmd.Transaction = tx;
        }
        return cmd;
    }
}
