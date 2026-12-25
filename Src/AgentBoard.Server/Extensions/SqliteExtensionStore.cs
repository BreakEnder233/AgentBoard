using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Core.Extensions;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Server.Extensions;

/// <summary>
/// 声明式扩展计划（ExtensionPlans）与作业（ExtensionJobs）SQLite 持久化存储（WAL 模式，幂等建表，零破坏旧库）。
/// </summary>
public sealed class SqliteExtensionStore
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        WriteIndented = false,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _databaseDirectory;
    private readonly string _connectionString;
    private readonly Lock _syncRoot = new();
    private volatile bool _initialized;

    public SqliteExtensionStore(string databasePath)
    {
        string fullPath = Path.GetFullPath(databasePath);
        _databaseDirectory = Path.GetDirectoryName(fullPath) ?? string.Empty;

        _connectionString = new SqliteConnectionStringBuilder
        {
            DataSource = fullPath,
            Mode = SqliteOpenMode.ReadWriteCreate,
            Cache = SqliteCacheMode.Shared,
            Pooling = false
        }.ToString();
    }

    internal bool IsInitialized => _initialized;

    private SqliteConnection OpenConnection()
    {
        SqliteConnection conn = new(_connectionString);
        conn.Open();
        using SqliteCommand pragma = conn.CreateCommand();
        pragma.CommandText = "PRAGMA busy_timeout = 5000;";
        pragma.ExecuteNonQuery();
        return conn;
    }

    public void Initialize()
    {
        if (_initialized)
        {
            return;
        }

        lock (_syncRoot)
        {
            EnsureInitializedLocked();
        }
    }

    private void EnsureInitializedLocked()
    {
        if (_initialized)
        {
            return;
        }

        if (!string.IsNullOrWhiteSpace(_databaseDirectory))
        {
            Directory.CreateDirectory(_databaseDirectory);
        }

        using SqliteConnection conn = OpenConnection();
        using SqliteCommand cmd = conn.CreateCommand();
        cmd.CommandText = """
            PRAGMA journal_mode = WAL;
            PRAGMA busy_timeout = 5000;

            CREATE TABLE IF NOT EXISTS ExtensionPlans (
                PlanId TEXT NOT NULL PRIMARY KEY,
                Signature TEXT NOT NULL,
                RepoId TEXT NOT NULL,
                ExtensionRef TEXT NOT NULL,
                ExtensionId TEXT NOT NULL,
                ExtensionVersion TEXT NOT NULL,
                ExtensionKind TEXT NOT NULL,
                ManifestSha256 TEXT NOT NULL,
                Command TEXT NOT NULL,
                PermissionsJson TEXT NOT NULL,
                NormalizedInputJson TEXT NOT NULL,
                TaskId INTEGER NULL,
                IfRevision INTEGER NULL,
                TaskRevisionAtPlan INTEGER NULL,
                PreviewSummary TEXT NOT NULL,
                CreatedAtUtc TEXT NOT NULL,
                ExpiresAtUtc TEXT NOT NULL
            );

            CREATE INDEX IF NOT EXISTS IX_ExtensionPlans_ExpiresAt
                ON ExtensionPlans(ExpiresAtUtc);

            CREATE TABLE IF NOT EXISTS ExtensionJobs (
                JobId TEXT NOT NULL PRIMARY KEY,
                PlanId TEXT NOT NULL,
                PlanSignature TEXT NOT NULL,
                IdempotencyKey TEXT NOT NULL,
                RepoId TEXT NOT NULL,
                ExtensionRef TEXT NOT NULL,
                ExtensionId TEXT NOT NULL,
                Command TEXT NOT NULL,
                TaskId INTEGER NULL,
                Status TEXT NOT NULL,
                StatusHistoryJson TEXT NOT NULL,
                Terminal INTEGER NOT NULL,
                Passed INTEGER NOT NULL,
                StateChanged INTEGER NULL,
                Verified INTEGER NULL,
                Summary TEXT NOT NULL,
                OutputJson TEXT NULL,
                ArtifactsJson TEXT NOT NULL,
                ErrorCode TEXT NULL,
                ErrorMessage TEXT NULL,
                CreatedAtUtc TEXT NOT NULL,
                CompletedAtUtc TEXT NULL,
                UNIQUE (RepoId, IdempotencyKey)
            );

            CREATE INDEX IF NOT EXISTS IX_ExtensionJobs_RepoCreated
                ON ExtensionJobs(RepoId, CreatedAtUtc DESC);
            """;
        cmd.ExecuteNonQuery();
        _initialized = true;
    }

    public void SavePlan(ExtensionPlanRecord plan)
    {
        ArgumentNullException.ThrowIfNull(plan);
        lock (_syncRoot)
        {
            EnsureInitializedLocked();
            using SqliteConnection conn = OpenConnection();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = """
                INSERT INTO ExtensionPlans (
                    PlanId, Signature, RepoId, ExtensionRef, ExtensionId, ExtensionVersion, ExtensionKind,
                    ManifestSha256, Command, PermissionsJson, NormalizedInputJson,
                    TaskId, IfRevision, TaskRevisionAtPlan, PreviewSummary, CreatedAtUtc, ExpiresAtUtc
                ) VALUES (
                    $planId, $sig, $repoId, $extRef, $extId, $extVer, $extKind,
                    $sha, $command, $perms, $input,
                    $taskId, $ifRev, $taskRev, $preview, $created, $expires
                )
                ON CONFLICT(PlanId) DO UPDATE SET
                    Signature = excluded.Signature,
                    ExtensionRef = excluded.ExtensionRef,
                    ExtensionVersion = excluded.ExtensionVersion,
                    ExtensionKind = excluded.ExtensionKind,
                    ManifestSha256 = excluded.ManifestSha256,
                    PermissionsJson = excluded.PermissionsJson,
                    NormalizedInputJson = excluded.NormalizedInputJson,
                    TaskId = excluded.TaskId,
                    IfRevision = excluded.IfRevision,
                    TaskRevisionAtPlan = excluded.TaskRevisionAtPlan,
                    PreviewSummary = excluded.PreviewSummary,
                    CreatedAtUtc = excluded.CreatedAtUtc,
                    ExpiresAtUtc = excluded.ExpiresAtUtc;
                """;
            cmd.Parameters.AddWithValue("$planId", plan.PlanId);
            cmd.Parameters.AddWithValue("$sig", plan.Signature);
            cmd.Parameters.AddWithValue("$repoId", plan.RepoId);
            cmd.Parameters.AddWithValue("$extRef", plan.ExtensionRef);
            cmd.Parameters.AddWithValue("$extId", plan.ExtensionId);
            cmd.Parameters.AddWithValue("$extVer", plan.ExtensionVersion);
            cmd.Parameters.AddWithValue("$extKind", plan.ExtensionKind);
            cmd.Parameters.AddWithValue("$sha", plan.ManifestSha256);
            cmd.Parameters.AddWithValue("$command", plan.Command);
            cmd.Parameters.AddWithValue("$perms", JsonSerializer.Serialize(plan.Permissions, JsonOptions));
            cmd.Parameters.AddWithValue("$input", plan.NormalizedInput.ValueKind == JsonValueKind.Undefined
                ? "{}"
                : plan.NormalizedInput.GetRawText());
            cmd.Parameters.AddWithValue("$taskId", (object?)plan.TaskId ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$ifRev", (object?)plan.IfRevision ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$taskRev", (object?)plan.TaskRevisionAtPlan ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$preview", plan.PreviewSummary ?? string.Empty);
            cmd.Parameters.AddWithValue("$created", plan.CreatedAtUtc.ToString("O"));
            cmd.Parameters.AddWithValue("$expires", plan.ExpiresAtUtc.ToString("O"));
            cmd.ExecuteNonQuery();
        }
    }

    public ExtensionPlanRecord? GetPlan(string planId)
    {
        if (string.IsNullOrWhiteSpace(planId))
        {
            return null;
        }

        lock (_syncRoot)
        {
            EnsureInitializedLocked();
            using SqliteConnection conn = OpenConnection();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = """
                SELECT PlanId, Signature, RepoId, ExtensionRef, ExtensionId, ExtensionVersion, ExtensionKind,
                       ManifestSha256, Command, PermissionsJson, NormalizedInputJson,
                       TaskId, IfRevision, TaskRevisionAtPlan, PreviewSummary, CreatedAtUtc, ExpiresAtUtc
                FROM ExtensionPlans
                WHERE PlanId = $planId;
                """;
            cmd.Parameters.AddWithValue("$planId", planId.Trim());
            using SqliteDataReader reader = cmd.ExecuteReader();
            if (!reader.Read())
            {
                return null;
            }

            return ReadPlan(reader);
        }
    }

    public void SaveJob(ExtensionJobRecord job)
    {
        ArgumentNullException.ThrowIfNull(job);
        lock (_syncRoot)
        {
            EnsureInitializedLocked();
            using SqliteConnection conn = OpenConnection();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = """
                INSERT INTO ExtensionJobs (
                    JobId, PlanId, PlanSignature, IdempotencyKey, RepoId, ExtensionRef, ExtensionId,
                    Command, TaskId, Status, StatusHistoryJson, Terminal, Passed, StateChanged,
                    Verified, Summary, OutputJson, ArtifactsJson, ErrorCode, ErrorMessage,
                    CreatedAtUtc, CompletedAtUtc
                ) VALUES (
                    $jobId, $planId, $planSig, $key, $repoId, $extRef, $extId,
                    $command, $taskId, $status, $history, $terminal, $passed, $stateChanged,
                    $verified, $summary, $output, $artifacts, $errCode, $errMsg,
                    $created, $completed
                )
                ON CONFLICT(JobId) DO UPDATE SET
                    Status = excluded.Status,
                    StatusHistoryJson = excluded.StatusHistoryJson,
                    Terminal = excluded.Terminal,
                    Passed = excluded.Passed,
                    StateChanged = excluded.StateChanged,
                    Verified = excluded.Verified,
                    Summary = excluded.Summary,
                    OutputJson = excluded.OutputJson,
                    ArtifactsJson = excluded.ArtifactsJson,
                    ErrorCode = excluded.ErrorCode,
                    ErrorMessage = excluded.ErrorMessage,
                    CompletedAtUtc = excluded.CompletedAtUtc;
                """;
            cmd.Parameters.AddWithValue("$jobId", job.JobId);
            cmd.Parameters.AddWithValue("$planId", job.PlanId);
            cmd.Parameters.AddWithValue("$planSig", job.PlanSignature);
            cmd.Parameters.AddWithValue("$key", job.IdempotencyKey);
            cmd.Parameters.AddWithValue("$repoId", job.RepoId);
            cmd.Parameters.AddWithValue("$extRef", job.ExtensionRef);
            cmd.Parameters.AddWithValue("$extId", job.ExtensionId);
            cmd.Parameters.AddWithValue("$command", job.Command);
            cmd.Parameters.AddWithValue("$taskId", (object?)job.TaskId ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$status", job.Status);
            cmd.Parameters.AddWithValue("$history", JsonSerializer.Serialize(job.StatusHistory, JsonOptions));
            cmd.Parameters.AddWithValue("$terminal", job.Terminal ? 1 : 0);
            cmd.Parameters.AddWithValue("$passed", job.Passed ? 1 : 0);
            cmd.Parameters.AddWithValue("$stateChanged", job.StateChanged.HasValue ? (job.StateChanged.Value ? 1 : 0) : DBNull.Value);
            cmd.Parameters.AddWithValue("$verified", job.Verified.HasValue ? (job.Verified.Value ? 1 : 0) : DBNull.Value);
            cmd.Parameters.AddWithValue("$summary", job.Summary ?? string.Empty);
            cmd.Parameters.AddWithValue("$output", job.Output.HasValue && job.Output.Value.ValueKind != JsonValueKind.Undefined
                ? job.Output.Value.GetRawText()
                : (object)DBNull.Value);
            cmd.Parameters.AddWithValue("$artifacts", JsonSerializer.Serialize(job.Artifacts, JsonOptions));
            cmd.Parameters.AddWithValue("$errCode", (object?)job.ErrorCode ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$errMsg", (object?)job.ErrorMessage ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$created", job.CreatedAtUtc.ToString("O"));
            cmd.Parameters.AddWithValue("$completed", job.CompletedAtUtc.HasValue ? job.CompletedAtUtc.Value.ToString("O") : (object)DBNull.Value);
            cmd.ExecuteNonQuery();
        }
    }

    public ExtensionJobRecord? GetJobById(string jobId)
    {
        if (string.IsNullOrWhiteSpace(jobId))
        {
            return null;
        }

        lock (_syncRoot)
        {
            EnsureInitializedLocked();
            using SqliteConnection conn = OpenConnection();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = SelectJobSql + " WHERE JobId = $jobId;";
            cmd.Parameters.AddWithValue("$jobId", jobId.Trim());
            using SqliteDataReader reader = cmd.ExecuteReader();
            return reader.Read() ? ReadJob(reader) : null;
        }
    }

    public ExtensionJobRecord? GetJobByKey(string repoId, string idempotencyKey)
    {
        if (string.IsNullOrWhiteSpace(idempotencyKey))
        {
            return null;
        }

        lock (_syncRoot)
        {
            EnsureInitializedLocked();
            using SqliteConnection conn = OpenConnection();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = SelectJobSql + " WHERE RepoId = $repoId AND IdempotencyKey = $key;";
            cmd.Parameters.AddWithValue("$repoId", repoId);
            cmd.Parameters.AddWithValue("$key", idempotencyKey.Trim());
            using SqliteDataReader reader = cmd.ExecuteReader();
            return reader.Read() ? ReadJob(reader) : null;
        }
    }

    public IReadOnlyList<ExtensionJobRecord> ListJobs(string repoId, string? extensionRef = null, long? taskId = null, int limit = 30)
    {
        int clampedLimit = Math.Clamp(limit, 1, 200);
        lock (_syncRoot)
        {
            EnsureInitializedLocked();
            using SqliteConnection conn = OpenConnection();
            using SqliteCommand cmd = conn.CreateCommand();
            List<string> where = ["RepoId = $repoId"];
            cmd.Parameters.AddWithValue("$repoId", repoId);

            if (!string.IsNullOrWhiteSpace(extensionRef))
            {
                where.Add("(ExtensionRef = $extRef OR ExtensionId = $extRef)");
                cmd.Parameters.AddWithValue("$extRef", extensionRef.Trim());
            }

            if (taskId.HasValue && taskId.Value > 0)
            {
                where.Add("TaskId = $taskId");
                cmd.Parameters.AddWithValue("$taskId", taskId.Value);
            }

            cmd.CommandText = $"{SelectJobSql} WHERE {string.Join(" AND ", where)} ORDER BY CreatedAtUtc DESC LIMIT $limit;";
            cmd.Parameters.AddWithValue("$limit", clampedLimit);

            List<ExtensionJobRecord> list = [];
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadJob(reader));
            }

            return list;
        }
    }

    private const string SelectJobSql = """
        SELECT JobId, PlanId, PlanSignature, IdempotencyKey, RepoId, ExtensionRef, ExtensionId,
               Command, TaskId, Status, StatusHistoryJson, Terminal, Passed, StateChanged,
               Verified, Summary, OutputJson, ArtifactsJson, ErrorCode, ErrorMessage,
               CreatedAtUtc, CompletedAtUtc
        FROM ExtensionJobs
        """;

    private static ExtensionPlanRecord ReadPlan(SqliteDataReader r)
    {
        using JsonDocument inputDoc = JsonDocument.Parse(r.GetString(10));
        return new ExtensionPlanRecord
        {
            Protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            PlanId = r.GetString(0),
            Signature = r.GetString(1),
            RepoId = r.GetString(2),
            ExtensionRef = r.GetString(3),
            ExtensionId = r.GetString(4),
            ExtensionVersion = r.GetString(5),
            ExtensionKind = r.GetString(6),
            ManifestSha256 = r.GetString(7),
            Command = r.GetString(8),
            Permissions = JsonSerializer.Deserialize<List<string>>(r.GetString(9), JsonOptions) ?? [],
            NormalizedInput = inputDoc.RootElement.Clone(),
            TaskId = r.IsDBNull(11) ? null : r.GetInt64(11),
            IfRevision = r.IsDBNull(12) ? null : r.GetInt64(12),
            TaskRevisionAtPlan = r.IsDBNull(13) ? null : r.GetInt64(13),
            PreviewSummary = r.GetString(14),
            CreatedAtUtc = DateTimeOffset.Parse(r.GetString(15)),
            ExpiresAtUtc = DateTimeOffset.Parse(r.GetString(16))
        };
    }

    private static ExtensionJobRecord ReadJob(SqliteDataReader r)
    {
        JsonElement? output = null;
        if (!r.IsDBNull(16))
        {
            string rawOut = r.GetString(16);
            if (!string.IsNullOrWhiteSpace(rawOut))
            {
                using JsonDocument outDoc = JsonDocument.Parse(rawOut);
                output = outDoc.RootElement.Clone();
            }
        }

        return new ExtensionJobRecord
        {
            Protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            JobId = r.GetString(0),
            PlanId = r.GetString(1),
            PlanSignature = r.GetString(2),
            IdempotencyKey = r.GetString(3),
            RepoId = r.GetString(4),
            ExtensionRef = r.GetString(5),
            ExtensionId = r.GetString(6),
            Command = r.GetString(7),
            TaskId = r.IsDBNull(8) ? null : r.GetInt64(8),
            Status = r.GetString(9),
            StatusHistory = JsonSerializer.Deserialize<List<string>>(r.GetString(10), JsonOptions) ?? [],
            Terminal = r.GetInt32(11) != 0,
            Passed = r.GetInt32(12) != 0,
            StateChanged = r.IsDBNull(13) ? null : r.GetInt32(13) != 0,
            Replayed = false,
            Verified = r.IsDBNull(14) ? null : r.GetInt32(14) != 0,
            Summary = r.GetString(15),
            Output = output,
            Artifacts = JsonSerializer.Deserialize<List<ExtensionArtifactDescriptor>>(r.GetString(17), JsonOptions) ?? [],
            ErrorCode = r.IsDBNull(18) ? null : r.GetString(18),
            ErrorMessage = r.IsDBNull(19) ? null : r.GetString(19),
            CreatedAtUtc = DateTimeOffset.Parse(r.GetString(20)),
            CompletedAtUtc = r.IsDBNull(21) ? null : DateTimeOffset.Parse(r.GetString(21))
        };
    }
}
