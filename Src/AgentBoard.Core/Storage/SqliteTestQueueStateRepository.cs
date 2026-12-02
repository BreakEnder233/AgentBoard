using System.Globalization;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

public sealed class SqliteTestQueueStateRepository : ITestQueueStateRepository
{
    private readonly string _connectionString;
    private readonly Lock _syncRoot = new();

    public SqliteTestQueueStateRepository(string databasePath)
    {
        _connectionString = SqliteConnectionHelper.BuildConnectionString(databasePath);
    }

    public void Initialize()
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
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
                    RunId TEXT NOT NULL,
                    VerifiedAtUtc TEXT NOT NULL,
                    PRIMARY KEY (TaskId, PresetKey)
                );
                """;
            command.ExecuteNonQuery();
        }
    }

    public void UpsertQueuedRun(PersistedQueuedTestRun entry)
    {
        ArgumentNullException.ThrowIfNull(entry);
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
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
                """;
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
        }
    }

    public void DeleteQueuedRun(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return;
        }

        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = "DELETE FROM QueuedTestRuns WHERE RunId = $runId;";
            command.Parameters.AddWithValue("$runId", runId);
            command.ExecuteNonQuery();
        }
    }

    public IReadOnlyList<PersistedQueuedTestRun> LoadQueuedRuns()
    {
        lock (_syncRoot)
        {
            List<PersistedQueuedTestRun> rows = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                SELECT RunId, TaskId, TaskTitle, Kind, VerifyPreset, Filter, TestTarget, WorkingDirectory, Priority, EnqueuedAtUtc
                FROM QueuedTestRuns
                ORDER BY Priority DESC, EnqueuedAtUtc ASC;
                """;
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

            return rows;
        }
    }

    public void UpsertVerifiedTree(PersistedVerifiedTree record)
    {
        ArgumentNullException.ThrowIfNull(record);
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                INSERT INTO VerifiedTestTrees (TaskId, PresetKey, TreeHash, RunId, VerifiedAtUtc)
                VALUES ($taskId, $presetKey, $treeHash, $runId, $verifiedAtUtc)
                ON CONFLICT(TaskId, PresetKey) DO UPDATE SET
                    TreeHash = excluded.TreeHash,
                    RunId = excluded.RunId,
                    VerifiedAtUtc = excluded.VerifiedAtUtc;
                """;
            command.Parameters.AddWithValue("$taskId", record.TaskId);
            command.Parameters.AddWithValue("$presetKey", record.PresetKey);
            command.Parameters.AddWithValue("$treeHash", record.TreeHash);
            command.Parameters.AddWithValue("$runId", record.RunId);
            command.Parameters.AddWithValue("$verifiedAtUtc", record.VerifiedAtUtc.ToString("O", CultureInfo.InvariantCulture));
            command.ExecuteNonQuery();
        }
    }

    public IReadOnlyList<PersistedVerifiedTree> LoadVerifiedTrees()
    {
        lock (_syncRoot)
        {
            List<PersistedVerifiedTree> rows = [];
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                SELECT TaskId, PresetKey, TreeHash, RunId, VerifiedAtUtc
                FROM VerifiedTestTrees;
                """;
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                rows.Add(new PersistedVerifiedTree
                {
                    TaskId = reader.GetInt64(0),
                    PresetKey = reader.GetString(1),
                    TreeHash = reader.GetString(2),
                    RunId = reader.GetString(3),
                    VerifiedAtUtc = DateTimeOffset.Parse(reader.GetString(4), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind)
                });
            }

            return rows;
        }
    }
}
