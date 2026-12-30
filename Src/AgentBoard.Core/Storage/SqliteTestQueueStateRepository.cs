using System.Globalization;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

public sealed class SqliteTestQueueStateRepository : ITestQueueStateRepository
{
    private static readonly JsonSerializerOptions ProfileJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _connectionString;
    private readonly ISqliteTransactionScope? _transactionScope;
    private readonly Lock _syncRoot = new();

    public SqliteTestQueueStateRepository(string databasePath, ISqliteTransactionScope? transactionScope = null)
    {
        _connectionString = SqliteConnectionHelper.BuildConnectionString(databasePath);
        _transactionScope = transactionScope;
    }

    public void Initialize()
    {
        SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                CREATE TABLE IF NOT EXISTS QueuedTestRuns (
                    RunId TEXT PRIMARY KEY,
                    TaskId INTEGER NOT NULL,
                    TaskTitle TEXT NOT NULL,
                    Kind TEXT NOT NULL,
                    VerifyPreset TEXT NOT NULL,
                    Filter TEXT NULL,
                    TestTarget TEXT NULL,
                    WorkingDirectory TEXT NOT NULL,
                    Priority INTEGER NOT NULL,
                    EnqueuedAtUtc TEXT NOT NULL
                );
                CREATE INDEX IF NOT EXISTS IX_QueuedTestRuns_Priority_Enqueued
                    ON QueuedTestRuns (Priority DESC, EnqueuedAtUtc ASC);

                CREATE TABLE IF NOT EXISTS VerifiedTestTrees (
                    TaskId INTEGER NOT NULL,
                    PresetKey TEXT NOT NULL,
                    TreeHash TEXT NOT NULL,
                    CommitHash TEXT NULL,
                    PresetCommandHash TEXT NULL,
                    RunId TEXT NOT NULL,
                    VerifiedAtUtc TEXT NOT NULL,
                    PRIMARY KEY (TaskId, PresetKey)
                );

                CREATE TABLE IF NOT EXISTS TestStepDurationHistory (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    CommandKey TEXT NOT NULL,
                    CpuCores INTEGER NOT NULL,
                    DurationMs INTEGER NOT NULL,
                    RecordedAtUtc TEXT NOT NULL
                );
                CREATE INDEX IF NOT EXISTS IX_TestStepDurationHistory_Key_Cores_Id
                    ON TestStepDurationHistory (CommandKey, CpuCores, Id DESC);

                CREATE TABLE IF NOT EXISTS TestUnitDurationHistory (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    SuiteKey TEXT NOT NULL,
                    CaseCount INTEGER NOT NULL,
                    TotalDurationMs INTEGER NOT NULL,
                    MaxCaseDurationMs INTEGER NOT NULL,
                    FailedCount INTEGER NOT NULL,
                    PassedCount INTEGER NOT NULL,
                    RunId TEXT NOT NULL,
                    RecordedAtUtc TEXT NOT NULL
                );
                CREATE INDEX IF NOT EXISTS IX_TestUnitDurationHistory_Suite_Id
                    ON TestUnitDurationHistory (SuiteKey, Id DESC);

                CREATE TABLE IF NOT EXISTS TestRunProfileHistory (
                    RunId TEXT PRIMARY KEY,
                    TaskId INTEGER NOT NULL,
                    VerifyPreset TEXT NOT NULL,
                    TotalCases INTEGER NOT NULL,
                    PassedCases INTEGER NOT NULL,
                    FailedCases INTEGER NOT NULL,
                    SkippedCases INTEGER NOT NULL,
                    WallDurationMs INTEGER NOT NULL,
                    CumulativeCaseDurationMs INTEGER NOT NULL,
                    AllocatedCores INTEGER NOT NULL,
                    EffectiveParallelism REAL NOT NULL,
                    ProfileJson TEXT NOT NULL,
                    RecordedAtUtc TEXT NOT NULL
                );
                CREATE INDEX IF NOT EXISTS IX_TestRunProfileHistory_RecordedAtUtc
                    ON TestRunProfileHistory (RecordedAtUtc DESC);

                CREATE TABLE IF NOT EXISTS TestFlakyHistory (
                    CaseKey TEXT PRIMARY KEY,
                    SuiteKey TEXT NOT NULL,
                    CaseName TEXT NOT NULL,
                    PassCount INTEGER NOT NULL,
                    FailCount INTEGER NOT NULL,
                    FlakyTransitions INTEGER NOT NULL,
                    LastOutcome TEXT NOT NULL,
                    LastErrorSummary TEXT NULL,
                    LastSeenAtUtc TEXT NOT NULL
                );
                CREATE INDEX IF NOT EXISTS IX_TestFlakyHistory_Transitions
                    ON TestFlakyHistory (FlakyTransitions DESC, FailCount DESC);
                """);
            command.ExecuteNonQuery();

            SqliteConnectionHelper.EnsureColumnExists(connection, "VerifiedTestTrees", "CommitHash", "TEXT NULL", tx);
            SqliteConnectionHelper.EnsureColumnExists(connection, "VerifiedTestTrees", "PresetCommandHash", "TEXT NULL", tx);

            using SqliteCommand pruneFlaky = SqliteConnectionHelper.CreateCommand(
                connection,
                tx,
                "DELETE FROM TestFlakyHistory WHERE FailCount = 0 AND FlakyTransitions = 0;");
            pruneFlaky.ExecuteNonQuery();
        });
    }

    public void UpsertQueuedRun(PersistedQueuedTestRun entry)
    {
        ArgumentNullException.ThrowIfNull(entry);
        SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                INSERT INTO QueuedTestRuns
                    (RunId, TaskId, TaskTitle, Kind, VerifyPreset, Filter, TestTarget, WorkingDirectory, Priority, EnqueuedAtUtc)
                VALUES
                    ($runId, $taskId, $taskTitle, $kind, $verifyPreset, $filter, $testTarget, $workingDirectory, $priority, $enqueuedAtUtc)
                ON CONFLICT(RunId) DO UPDATE SET
                    TaskTitle = excluded.TaskTitle,
                    Kind = excluded.Kind,
                    VerifyPreset = excluded.VerifyPreset,
                    Filter = excluded.Filter,
                    TestTarget = excluded.TestTarget,
                    WorkingDirectory = excluded.WorkingDirectory,
                    Priority = excluded.Priority,
                    EnqueuedAtUtc = excluded.EnqueuedAtUtc;
                """);
            command.Parameters.AddWithValue("$runId", entry.RunId);
            command.Parameters.AddWithValue("$taskId", entry.TaskId);
            command.Parameters.AddWithValue("$taskTitle", entry.TaskTitle);
            command.Parameters.AddWithValue("$kind", entry.Kind.ToString());
            command.Parameters.AddWithValue("$verifyPreset", entry.VerifyPreset);
            command.Parameters.AddWithValue("$filter", (object?)entry.Filter ?? DBNull.Value);
            command.Parameters.AddWithValue("$testTarget", (object?)entry.TestTarget ?? DBNull.Value);
            command.Parameters.AddWithValue("$workingDirectory", entry.WorkingDirectory);
            command.Parameters.AddWithValue("$priority", entry.Priority);
            command.Parameters.AddWithValue("$enqueuedAtUtc", entry.EnqueuedAtUtc.ToString("O", CultureInfo.InvariantCulture));
            command.ExecuteNonQuery();
        });
    }

    public void DeleteQueuedRun(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return;
        }

        SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, "DELETE FROM QueuedTestRuns WHERE RunId = $runId;");
            command.Parameters.AddWithValue("$runId", runId);
            command.ExecuteNonQuery();
        });
    }

    public IReadOnlyList<PersistedQueuedTestRun> LoadQueuedRuns()
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<PersistedQueuedTestRun> rows = [];
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                SELECT RunId, TaskId, TaskTitle, Kind, VerifyPreset, Filter, TestTarget, WorkingDirectory, Priority, EnqueuedAtUtc
                FROM QueuedTestRuns
                ORDER BY Priority DESC, EnqueuedAtUtc ASC;
                """);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                Enum_TestRunKind kind = Enum.TryParse(reader.GetString(3), ignoreCase: true, out Enum_TestRunKind parsed)
                    ? parsed
                    : Enum_TestRunKind.Preset;
                rows.Add(new PersistedQueuedTestRun
                {
                    RunId = reader.GetString(0),
                    TaskId = reader.GetInt64(1),
                    TaskTitle = reader.GetString(2),
                    Kind = kind,
                    VerifyPreset = reader.GetString(4),
                    Filter = reader.IsDBNull(5) ? null : reader.GetString(5),
                    TestTarget = reader.IsDBNull(6) ? null : reader.GetString(6),
                    WorkingDirectory = reader.GetString(7),
                    Priority = reader.GetInt32(8),
                    EnqueuedAtUtc = DateTimeOffset.Parse(reader.GetString(9), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind)
                });
            }

            return (IReadOnlyList<PersistedQueuedTestRun>)rows;
        });
    }

    public void UpsertVerifiedTree(PersistedVerifiedTree record)
    {
        ArgumentNullException.ThrowIfNull(record);
        SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                INSERT INTO VerifiedTestTrees (TaskId, PresetKey, TreeHash, CommitHash, PresetCommandHash, RunId, VerifiedAtUtc)
                VALUES ($taskId, $presetKey, $treeHash, $commitHash, $presetCommandHash, $runId, $verifiedAtUtc)
                ON CONFLICT(TaskId, PresetKey) DO UPDATE SET
                    TreeHash = excluded.TreeHash,
                    CommitHash = excluded.CommitHash,
                    PresetCommandHash = excluded.PresetCommandHash,
                    RunId = excluded.RunId,
                    VerifiedAtUtc = excluded.VerifiedAtUtc;
                """);
            command.Parameters.AddWithValue("$taskId", record.TaskId);
            command.Parameters.AddWithValue("$presetKey", record.PresetKey);
            command.Parameters.AddWithValue("$treeHash", record.TreeHash);
            command.Parameters.AddWithValue("$commitHash", (object?)record.CommitHash ?? DBNull.Value);
            command.Parameters.AddWithValue("$presetCommandHash", (object?)record.PresetCommandHash ?? DBNull.Value);
            command.Parameters.AddWithValue("$runId", record.RunId);
            command.Parameters.AddWithValue("$verifiedAtUtc", record.VerifiedAtUtc.ToString("O", CultureInfo.InvariantCulture));
            command.ExecuteNonQuery();
        });
    }

    public IReadOnlyList<PersistedVerifiedTree> LoadVerifiedTrees()
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<PersistedVerifiedTree> rows = [];
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                SELECT TaskId, PresetKey, TreeHash, CommitHash, PresetCommandHash, RunId, VerifiedAtUtc
                FROM VerifiedTestTrees;
                """);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                rows.Add(new PersistedVerifiedTree
                {
                    TaskId = reader.GetInt64(0),
                    PresetKey = reader.GetString(1),
                    TreeHash = reader.GetString(2),
                    CommitHash = reader.IsDBNull(3) ? null : reader.GetString(3),
                    PresetCommandHash = reader.IsDBNull(4) ? null : reader.GetString(4),
                    RunId = reader.GetString(5),
                    VerifiedAtUtc = DateTimeOffset.Parse(reader.GetString(6), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind)
                });
            }

            return (IReadOnlyList<PersistedVerifiedTree>)rows;
        });
    }

    public void AppendStepDurationSample(PersistedStepDurationSample sample)
    {
        ArgumentNullException.ThrowIfNull(sample);
        if (string.IsNullOrWhiteSpace(sample.CommandKey) || sample.DurationMs <= 0)
        {
            return;
        }

        SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand insert = SqliteConnectionHelper.CreateCommand(connection, tx, """
                INSERT INTO TestStepDurationHistory (CommandKey, CpuCores, DurationMs, RecordedAtUtc)
                VALUES ($commandKey, $cpuCores, $durationMs, $recordedAtUtc);
                """);
            insert.Parameters.AddWithValue("$commandKey", sample.CommandKey);
            insert.Parameters.AddWithValue("$cpuCores", sample.CpuCores);
            insert.Parameters.AddWithValue("$durationMs", sample.DurationMs);
            insert.Parameters.AddWithValue("$recordedAtUtc", sample.RecordedAtUtc.ToString("O", CultureInfo.InvariantCulture));
            insert.ExecuteNonQuery();

            using SqliteCommand trim = SqliteConnectionHelper.CreateCommand(connection, tx, """
                DELETE FROM TestStepDurationHistory
                WHERE CommandKey = $commandKey
                  AND CpuCores = $cpuCores
                  AND Id NOT IN (
                      SELECT Id FROM TestStepDurationHistory
                      WHERE CommandKey = $commandKey AND CpuCores = $cpuCores
                      ORDER BY Id DESC
                      LIMIT 20
                  );
                """);
            trim.Parameters.AddWithValue("$commandKey", sample.CommandKey);
            trim.Parameters.AddWithValue("$cpuCores", sample.CpuCores);
            trim.ExecuteNonQuery();
        });
    }

    public IReadOnlyList<PersistedStepDurationSample> LoadRecentStepDurationSamples(int maxSamplesPerKey)
    {
        int cap = Math.Max(1, maxSamplesPerKey);
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<PersistedStepDurationSample> rows = [];
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                SELECT CommandKey, CpuCores, DurationMs, RecordedAtUtc
                FROM TestStepDurationHistory
                ORDER BY Id ASC;
                """);
            Dictionary<(string, int), List<PersistedStepDurationSample>> grouped = [];
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                PersistedStepDurationSample item = new()
                {
                    CommandKey = reader.GetString(0),
                    CpuCores = reader.GetInt32(1),
                    DurationMs = reader.GetInt64(2),
                    RecordedAtUtc = DateTimeOffset.Parse(reader.GetString(3), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind)
                };
                var key = (item.CommandKey, item.CpuCores);
                if (!grouped.TryGetValue(key, out List<PersistedStepDurationSample>? list))
                {
                    list = [];
                    grouped[key] = list;
                }
                list.Add(item);
                if (list.Count > cap)
                {
                    list.RemoveAt(0);
                }
            }

            foreach (List<PersistedStepDurationSample> list in grouped.Values)
            {
                rows.AddRange(list);
            }

            return (IReadOnlyList<PersistedStepDurationSample>)rows;
        });
    }

    public void AppendTestUnitDurationSamples(IReadOnlyList<PersistedTestUnitDurationSample> samples)
    {
        if (samples.Count == 0)
        {
            return;
        }

        SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, ambientTx) =>
        {
            SqliteConnectionHelper.ExecuteInLocalOrAmbientTransaction(connection, ambientTx, (conn, tx) =>
            {
                HashSet<string> touchedSuites = new(StringComparer.OrdinalIgnoreCase);

                foreach (PersistedTestUnitDurationSample sample in samples)
                {
                    if (string.IsNullOrWhiteSpace(sample.SuiteKey))
                    {
                        continue;
                    }

                    using SqliteCommand insert = SqliteConnectionHelper.CreateCommand(conn, tx, """
                        INSERT INTO TestUnitDurationHistory
                            (SuiteKey, CaseCount, TotalDurationMs, MaxCaseDurationMs, FailedCount, PassedCount, RunId, RecordedAtUtc)
                        VALUES
                            ($suiteKey, $caseCount, $totalMs, $maxMs, $failedCount, $passedCount, $runId, $recordedAtUtc);
                        """);
                    insert.Parameters.AddWithValue("$suiteKey", sample.SuiteKey);
                    insert.Parameters.AddWithValue("$caseCount", sample.CaseCount);
                    insert.Parameters.AddWithValue("$totalMs", sample.TotalDurationMs);
                    insert.Parameters.AddWithValue("$maxMs", sample.MaxCaseDurationMs);
                    insert.Parameters.AddWithValue("$failedCount", sample.FailedCount);
                    insert.Parameters.AddWithValue("$passedCount", sample.PassedCount);
                    insert.Parameters.AddWithValue("$runId", sample.RunId);
                    insert.Parameters.AddWithValue("$recordedAtUtc", sample.RecordedAtUtc.ToString("O", CultureInfo.InvariantCulture));
                    insert.ExecuteNonQuery();
                    touchedSuites.Add(sample.SuiteKey);
                }

                foreach (string suiteKey in touchedSuites)
                {
                    using SqliteCommand trim = SqliteConnectionHelper.CreateCommand(conn, tx, """
                        DELETE FROM TestUnitDurationHistory
                        WHERE SuiteKey = $suiteKey
                          AND Id NOT IN (
                              SELECT Id FROM TestUnitDurationHistory
                              WHERE SuiteKey = $suiteKey
                              ORDER BY Id DESC
                              LIMIT 20
                          );
                        """);
                    trim.Parameters.AddWithValue("$suiteKey", suiteKey);
                    trim.ExecuteNonQuery();
                }
            });
        });
    }

    public IReadOnlyList<PersistedTestUnitDurationSample> LoadRecentTestUnitDurationSamples(int maxSamplesPerSuite)
    {
        int cap = Math.Max(1, maxSamplesPerSuite);
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<PersistedTestUnitDurationSample> rows = [];
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                SELECT SuiteKey, CaseCount, TotalDurationMs, MaxCaseDurationMs, FailedCount, PassedCount, RunId, RecordedAtUtc
                FROM TestUnitDurationHistory
                ORDER BY Id ASC;
                """);
            Dictionary<string, List<PersistedTestUnitDurationSample>> grouped = new(StringComparer.OrdinalIgnoreCase);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                PersistedTestUnitDurationSample item = new()
                {
                    SuiteKey = reader.GetString(0),
                    CaseCount = reader.GetInt32(1),
                    TotalDurationMs = reader.GetInt64(2),
                    MaxCaseDurationMs = reader.GetInt64(3),
                    FailedCount = reader.GetInt32(4),
                    PassedCount = reader.GetInt32(5),
                    RunId = reader.GetString(6),
                    RecordedAtUtc = DateTimeOffset.Parse(reader.GetString(7), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind)
                };

                if (!grouped.TryGetValue(item.SuiteKey, out List<PersistedTestUnitDurationSample>? list))
                {
                    list = [];
                    grouped[item.SuiteKey] = list;
                }
                list.Add(item);
                if (list.Count > cap)
                {
                    list.RemoveAt(0);
                }
            }

            foreach (List<PersistedTestUnitDurationSample> list in grouped.Values)
            {
                rows.AddRange(list);
            }

            return (IReadOnlyList<PersistedTestUnitDurationSample>)rows;
        });
    }

    public void UpsertTestRunProfile(TestRunProfileSummary profile)
    {
        ArgumentNullException.ThrowIfNull(profile);
        string profileJson = JsonSerializer.Serialize(profile, ProfileJsonOptions);
        SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, ambientTx) =>
        {
            SqliteConnectionHelper.ExecuteInLocalOrAmbientTransaction(connection, ambientTx, (conn, tx) =>
            {
                using (SqliteCommand upsert = SqliteConnectionHelper.CreateCommand(conn, tx, """
                    INSERT INTO TestRunProfileHistory
                        (RunId, TaskId, VerifyPreset, TotalCases, PassedCases, FailedCases, SkippedCases,
                         WallDurationMs, CumulativeCaseDurationMs, AllocatedCores, EffectiveParallelism, ProfileJson, RecordedAtUtc)
                    VALUES
                        ($runId, $taskId, $preset, $total, $passed, $failed, $skipped,
                         $wallMs, $cumMs, $cores, $effPar, $json, $recordedAtUtc)
                    ON CONFLICT(RunId) DO UPDATE SET
                        TaskId = excluded.TaskId,
                        VerifyPreset = excluded.VerifyPreset,
                        TotalCases = excluded.TotalCases,
                        PassedCases = excluded.PassedCases,
                        FailedCases = excluded.FailedCases,
                        SkippedCases = excluded.SkippedCases,
                        WallDurationMs = excluded.WallDurationMs,
                        CumulativeCaseDurationMs = excluded.CumulativeCaseDurationMs,
                        AllocatedCores = excluded.AllocatedCores,
                        EffectiveParallelism = excluded.EffectiveParallelism,
                        ProfileJson = excluded.ProfileJson,
                        RecordedAtUtc = excluded.RecordedAtUtc;
                    """))
                {
                    upsert.Parameters.AddWithValue("$runId", profile.RunId);
                    upsert.Parameters.AddWithValue("$taskId", profile.TaskId);
                    upsert.Parameters.AddWithValue("$preset", profile.VerifyPreset);
                    upsert.Parameters.AddWithValue("$total", profile.TotalCases);
                    upsert.Parameters.AddWithValue("$passed", profile.PassedCases);
                    upsert.Parameters.AddWithValue("$failed", profile.FailedCases);
                    upsert.Parameters.AddWithValue("$skipped", profile.SkippedCases);
                    upsert.Parameters.AddWithValue("$wallMs", profile.WallDurationMs);
                    upsert.Parameters.AddWithValue("$cumMs", profile.CumulativeCaseDurationMs);
                    upsert.Parameters.AddWithValue("$cores", profile.AllocatedCores);
                    upsert.Parameters.AddWithValue("$effPar", profile.EffectiveParallelism);
                    upsert.Parameters.AddWithValue("$json", profileJson);
                    upsert.Parameters.AddWithValue("$recordedAtUtc", profile.RecordedAtUtc.ToString("O", CultureInfo.InvariantCulture));
                    upsert.ExecuteNonQuery();
                }

                using (SqliteCommand trim = SqliteConnectionHelper.CreateCommand(conn, tx, """
                    DELETE FROM TestRunProfileHistory
                    WHERE RunId NOT IN (
                        SELECT RunId FROM TestRunProfileHistory
                        ORDER BY RecordedAtUtc DESC
                        LIMIT 100
                    );
                    """))
                {
                    trim.ExecuteNonQuery();
                }
            });
        });
    }

    public TestRunProfileSummary? LoadTestRunProfile(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return null;
        }

        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand cmd = SqliteConnectionHelper.CreateCommand(
                connection,
                tx,
                "SELECT ProfileJson FROM TestRunProfileHistory WHERE RunId = $runId LIMIT 1;");
            cmd.Parameters.AddWithValue("$runId", runId.Trim());
            object? raw = cmd.ExecuteScalar();
            if (raw is string json && !string.IsNullOrWhiteSpace(json))
            {
                return JsonSerializer.Deserialize<TestRunProfileSummary>(json, ProfileJsonOptions);
            }

            return null;
        });
    }

    public IReadOnlyList<TestRunProfileSummary> LoadRecentTestRunProfiles(int limit)
    {
        int cap = Math.Clamp(limit, 1, 100);
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<TestRunProfileSummary> result = [];
            using SqliteCommand cmd = SqliteConnectionHelper.CreateCommand(connection, tx, """
                SELECT ProfileJson FROM TestRunProfileHistory
                ORDER BY RecordedAtUtc DESC
                LIMIT $limit;
                """);
            cmd.Parameters.AddWithValue("$limit", cap);
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                string json = reader.GetString(0);
                TestRunProfileSummary? parsed = JsonSerializer.Deserialize<TestRunProfileSummary>(json, ProfileJsonOptions);
                if (parsed is not null)
                {
                    result.Add(parsed);
                }
            }

            return (IReadOnlyList<TestRunProfileSummary>)result;
        });
    }

    public void UpsertFlakyRecords(IReadOnlyList<TestFlakyRecord> records)
    {
        if (records.Count == 0)
        {
            return;
        }

        SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, ambientTx) =>
        {
            SqliteConnectionHelper.ExecuteInLocalOrAmbientTransaction(connection, ambientTx, (conn, tx) =>
            {
                foreach (TestFlakyRecord record in records)
                {
                    using SqliteCommand cmd = SqliteConnectionHelper.CreateCommand(conn, tx, """
                        INSERT INTO TestFlakyHistory
                            (CaseKey, SuiteKey, CaseName, PassCount, FailCount, FlakyTransitions, LastOutcome, LastErrorSummary, LastSeenAtUtc)
                        VALUES
                            ($caseKey, $suiteKey, $caseName, $passCount, $failCount, $transitions, $lastOutcome, $lastErr, $lastSeenAtUtc)
                        ON CONFLICT(CaseKey) DO UPDATE SET
                            SuiteKey = excluded.SuiteKey,
                            CaseName = excluded.CaseName,
                            PassCount = excluded.PassCount,
                            FailCount = excluded.FailCount,
                            FlakyTransitions = excluded.FlakyTransitions,
                            LastOutcome = excluded.LastOutcome,
                            LastErrorSummary = excluded.LastErrorSummary,
                            LastSeenAtUtc = excluded.LastSeenAtUtc;
                        """);
                    cmd.Parameters.AddWithValue("$caseKey", record.CaseKey);
                    cmd.Parameters.AddWithValue("$suiteKey", record.SuiteKey);
                    cmd.Parameters.AddWithValue("$caseName", record.CaseName);
                    cmd.Parameters.AddWithValue("$passCount", record.PassCount);
                    cmd.Parameters.AddWithValue("$failCount", record.FailCount);
                    cmd.Parameters.AddWithValue("$transitions", record.FlakyTransitions);
                    cmd.Parameters.AddWithValue("$lastOutcome", record.LastOutcome);
                    cmd.Parameters.AddWithValue("$lastErr", (object?)record.LastErrorSummary ?? DBNull.Value);
                    cmd.Parameters.AddWithValue("$lastSeenAtUtc", record.LastSeenAtUtc.ToString("O", CultureInfo.InvariantCulture));
                    cmd.ExecuteNonQuery();
                }
            });
        });
    }

    public int PruneNeverFailedFlakyRecords()
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand cmd = SqliteConnectionHelper.CreateCommand(
                connection,
                tx,
                "DELETE FROM TestFlakyHistory WHERE FailCount = 0 AND FlakyTransitions = 0;");
            return cmd.ExecuteNonQuery();
        });
    }

    public IReadOnlyList<TestFlakyRecord> LoadFlakyRecords(int limit = 0)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<TestFlakyRecord> rows = [];
            string sql = limit > 0
                ? """
                    SELECT CaseKey, SuiteKey, CaseName, PassCount, FailCount, FlakyTransitions, LastOutcome, LastErrorSummary, LastSeenAtUtc
                    FROM TestFlakyHistory
                    ORDER BY FlakyTransitions DESC, FailCount DESC, LastSeenAtUtc DESC
                    LIMIT $limit;
                    """
                : """
                    SELECT CaseKey, SuiteKey, CaseName, PassCount, FailCount, FlakyTransitions, LastOutcome, LastErrorSummary, LastSeenAtUtc
                    FROM TestFlakyHistory
                    ORDER BY FlakyTransitions DESC, FailCount DESC, LastSeenAtUtc DESC;
                    """;
            using SqliteCommand cmd = SqliteConnectionHelper.CreateCommand(connection, tx, sql);
            if (limit > 0)
            {
                cmd.Parameters.AddWithValue("$limit", Math.Clamp(limit, 1, 50_000));
            }
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                rows.Add(new TestFlakyRecord
                {
                    CaseKey = reader.GetString(0),
                    SuiteKey = reader.GetString(1),
                    CaseName = reader.GetString(2),
                    PassCount = reader.GetInt32(3),
                    FailCount = reader.GetInt32(4),
                    FlakyTransitions = reader.GetInt32(5),
                    LastOutcome = reader.GetString(6),
                    LastErrorSummary = reader.IsDBNull(7) ? null : reader.GetString(7),
                    LastSeenAtUtc = DateTimeOffset.Parse(reader.GetString(8), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind)
                });
            }

            return (IReadOnlyList<TestFlakyRecord>)rows;
        });
    }
}
