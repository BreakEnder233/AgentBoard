using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

public sealed class SqliteTaskRepository : ITaskRepository
{
    private readonly string _connectionString;
    private readonly Lock _syncRoot = new();
    private SqliteConnection? _activeTransactionConnection;
    private SqliteTransaction? _activeTransaction;

    public SqliteTaskRepository(string databasePath)
    {
        SqliteConnectionStringBuilder builder = new()
        {
            DataSource = databasePath,
            Mode = SqliteOpenMode.ReadWriteCreate,
            Cache = SqliteCacheMode.Shared
        };
        _connectionString = builder.ToString();
    }

    public void Initialize()
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = OpenConnection();
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                PRAGMA journal_mode = WAL;
                PRAGMA foreign_keys = ON;

                CREATE TABLE IF NOT EXISTS Tasks (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    Title TEXT NOT NULL,
                    Description TEXT NOT NULL,
                    Priority INTEGER NOT NULL,
                    ExecutionMode INTEGER NOT NULL,
                    DispatchMode INTEGER NOT NULL DEFAULT 0,
                    Status INTEGER NOT NULL,
                    AutoMerge INTEGER NOT NULL,
                    AdapterName TEXT NOT NULL,
                    Model TEXT NOT NULL,
                    VerifyPreset TEXT NOT NULL,
                    SessionId TEXT NULL,
                    SessionTitle TEXT NULL,
                    BranchName TEXT NULL,
                    WorktreePath TEXT NULL,
                    PlanSummary TEXT NULL,
                    PlanDocPath TEXT NULL,
                    CompletionSummary TEXT NULL,
                    MergedCommitHash TEXT NULL,
                    BaselineCommitHash TEXT NULL,
                    AutoCompleteOnIdlePush INTEGER NOT NULL DEFAULT 0,
                    LastError TEXT NULL,
                    RetryCount INTEGER NOT NULL DEFAULT 0,
                    CreatedAtUtc TEXT NOT NULL,
                    UpdatedAtUtc TEXT NOT NULL,
                    CompletedAtUtc TEXT NULL
                );

                CREATE TABLE IF NOT EXISTS TaskDependencies (
                    TaskId INTEGER NOT NULL,
                    DependsOnTaskId INTEGER NOT NULL,
                    PRIMARY KEY (TaskId, DependsOnTaskId),
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE,
                    FOREIGN KEY (DependsOnTaskId) REFERENCES Tasks(Id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS TaskEvents (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    TaskId INTEGER NOT NULL,
                    Kind INTEGER NOT NULL,
                    Message TEXT NOT NULL,
                    Detail TEXT NULL,
                    CreatedAtUtc TEXT NOT NULL,
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE
                );

                CREATE INDEX IF NOT EXISTS IX_TaskEvents_TaskId_Id ON TaskEvents(TaskId, Id DESC);
                CREATE INDEX IF NOT EXISTS IX_TaskDependencies_DependsOn ON TaskDependencies(DependsOnTaskId);
                """;
            command.ExecuteNonQuery();
            EnsureColumnExists(connection, "Tasks", "BaselineCommitHash", "TEXT NULL");
            EnsureColumnExists(connection, "Tasks", "AutoCompleteOnIdlePush", "INTEGER NOT NULL DEFAULT 0");
            EnsureColumnExists(connection, "Tasks", "DispatchMode", "INTEGER NOT NULL DEFAULT 0");
        }
    }

    public void ExecuteInTransaction(Action action)
    {
        lock (_syncRoot)
        {
            if (_activeTransaction is not null)
            {
                action();
                return;
            }

            using SqliteConnection connection = OpenConnection();
            using SqliteTransaction transaction = connection.BeginTransaction();
            _activeTransactionConnection = connection;
            _activeTransaction = transaction;
            try
            {
                action();
                transaction.Commit();
            }
            catch
            {
                transaction.Rollback();
                throw;
            }
            finally
            {
                _activeTransaction = null;
                _activeTransactionConnection = null;
            }
        }
    }

    public IReadOnlyList<TaskItem> GetAllTasks()
    {
        lock (_syncRoot)
        {
            return WithConnection(connection =>
            {
                Dictionary<long, List<long>> dependencyMap = LoadAllDependencies(connection);
                List<TaskItem> result = [];
                using SqliteCommand command = CreateCommand(connection, """
                    SELECT Id, Title, Description, Priority, ExecutionMode, DispatchMode, Status, AutoMerge,
                           AdapterName, Model, VerifyPreset, SessionId, SessionTitle, BranchName,
                           WorktreePath, PlanSummary, PlanDocPath, CompletionSummary,
                           MergedCommitHash, BaselineCommitHash, AutoCompleteOnIdlePush,
                           LastError, RetryCount, CreatedAtUtc, UpdatedAtUtc, CompletedAtUtc
                    FROM Tasks
                    ORDER BY Priority DESC, Id ASC;
                    """);
                using SqliteDataReader reader = command.ExecuteReader();
                while (reader.Read())
                {
                    TaskItem item = ReadTaskItem(reader);
                    if (dependencyMap.TryGetValue(item.Id, out List<long>? deps))
                    {
                        item.DependencyIds = deps;
                    }
                    result.Add(item);
                }

                return result;
            });
        }
    }

    public TaskItem? GetTask(long taskId)
    {
        lock (_syncRoot)
        {
            return WithConnection(connection =>
            {
                using SqliteCommand command = CreateCommand(connection, """
                    SELECT Id, Title, Description, Priority, ExecutionMode, DispatchMode, Status, AutoMerge,
                           AdapterName, Model, VerifyPreset, SessionId, SessionTitle, BranchName,
                           WorktreePath, PlanSummary, PlanDocPath, CompletionSummary,
                           MergedCommitHash, BaselineCommitHash, AutoCompleteOnIdlePush,
                           LastError, RetryCount, CreatedAtUtc, UpdatedAtUtc, CompletedAtUtc
                    FROM Tasks
                    WHERE Id = $id;
                    """);
                command.Parameters.AddWithValue("$id", taskId);
                using SqliteDataReader reader = command.ExecuteReader();
                if (!reader.Read())
                {
                    return null;
                }

                TaskItem item = ReadTaskItem(reader);
                item.DependencyIds = LoadDependenciesForTask(connection, taskId);
                return item;
            });
        }
    }

    public IReadOnlyList<TaskEvent> GetTaskEvents(long taskId, int limit)
    {
        lock (_syncRoot)
        {
            return WithConnection(connection =>
            {
                List<TaskEvent> events = [];
                using SqliteCommand command = CreateCommand(connection, """
                    SELECT Id, TaskId, Kind, Message, Detail, CreatedAtUtc
                    FROM TaskEvents
                    WHERE TaskId = $taskId
                    ORDER BY Id DESC
                    LIMIT $limit;
                    """);
                command.Parameters.AddWithValue("$taskId", taskId);
                command.Parameters.AddWithValue("$limit", Math.Max(1, limit));
                using SqliteDataReader reader = command.ExecuteReader();
                while (reader.Read())
                {
                    events.Add(new TaskEvent
                    {
                        Id = reader.GetInt64(0),
                        TaskId = reader.GetInt64(1),
                        Kind = (Enum_EventKind)reader.GetInt32(2),
                        Message = reader.GetString(3),
                        Detail = reader.IsDBNull(4) ? null : reader.GetString(4),
                        CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(5))
                    });
                }

                events.Reverse();
                return events;
            });
        }
    }

    public long InsertTask(TaskItem item)
    {
        lock (_syncRoot)
        {
            return WithConnection(connection =>
            {
                using SqliteCommand command = CreateCommand(connection, """
                    INSERT INTO Tasks (
                        Title, Description, Priority, ExecutionMode, DispatchMode, Status, AutoMerge,
                        AdapterName, Model, VerifyPreset, SessionId, SessionTitle, BranchName,
                        WorktreePath, PlanSummary, PlanDocPath, CompletionSummary,
                        MergedCommitHash, BaselineCommitHash, AutoCompleteOnIdlePush,
                        LastError, RetryCount, CreatedAtUtc, UpdatedAtUtc, CompletedAtUtc
                    ) VALUES (
                        $title, $description, $priority, $executionMode, $dispatchMode, $status, $autoMerge,
                        $adapterName, $model, $verifyPreset, $sessionId, $sessionTitle, $branchName,
                        $worktreePath, $planSummary, $planDocPath, $completionSummary,
                        $mergedCommitHash, $baselineCommitHash, $autoCompleteOnIdlePush,
                        $lastError, $retryCount, $createdAtUtc, $updatedAtUtc, $completedAtUtc
                    );
                    SELECT last_insert_rowid();
                    """);
                BindTaskParameters(command, item);
                long insertedId = (long)(command.ExecuteScalar() ?? throw new InvalidOperationException("插入工单失败。"));
                item.Id = insertedId;
                ReplaceDependenciesInternal(connection, insertedId, item.DependencyIds);
                return insertedId;
            });
        }
    }

    public void UpdateTask(TaskItem item)
    {
        lock (_syncRoot)
        {
            WithConnection(connection =>
            {
                using SqliteCommand command = CreateCommand(connection, """
                    UPDATE Tasks SET
                        Title = $title,
                        Description = $description,
                        Priority = $priority,
                        ExecutionMode = $executionMode,
                        DispatchMode = $dispatchMode,
                        Status = $status,
                        AutoMerge = $autoMerge,
                        AdapterName = $adapterName,
                        Model = $model,
                        VerifyPreset = $verifyPreset,
                        SessionId = $sessionId,
                        SessionTitle = $sessionTitle,
                        BranchName = $branchName,
                        WorktreePath = $worktreePath,
                        PlanSummary = $planSummary,
                        PlanDocPath = $planDocPath,
                        CompletionSummary = $completionSummary,
                        MergedCommitHash = $mergedCommitHash,
                        BaselineCommitHash = $baselineCommitHash,
                        AutoCompleteOnIdlePush = $autoCompleteOnIdlePush,
                        LastError = $lastError,
                        RetryCount = $retryCount,
                        CreatedAtUtc = $createdAtUtc,
                        UpdatedAtUtc = $updatedAtUtc,
                        CompletedAtUtc = $completedAtUtc
                    WHERE Id = $id;
                    """);
                command.Parameters.AddWithValue("$id", item.Id);
                BindTaskParameters(command, item);
                command.ExecuteNonQuery();
                return 0;
            });
        }
    }

    public void ReplaceDependencies(long taskId, IReadOnlyList<long> dependencyIds)
    {
        lock (_syncRoot)
        {
            WithConnection(connection =>
            {
                ReplaceDependenciesInternal(connection, taskId, dependencyIds);
                return 0;
            });
        }
    }

    public void RemoveDependencyEdge(long taskId, long dependsOnTaskId)
    {
        lock (_syncRoot)
        {
            WithConnection(connection =>
            {
                using SqliteCommand command = CreateCommand(connection, """
                    DELETE FROM TaskDependencies
                    WHERE TaskId = $taskId AND DependsOnTaskId = $dependsOnTaskId;
                    """);
                command.Parameters.AddWithValue("$taskId", taskId);
                command.Parameters.AddWithValue("$dependsOnTaskId", dependsOnTaskId);
                command.ExecuteNonQuery();
                return 0;
            });
        }
    }

    public void AppendEvent(long taskId, Enum_EventKind kind, string message, string? detail = null)
    {
        lock (_syncRoot)
        {
            WithConnection(connection =>
            {
                using SqliteCommand command = CreateCommand(connection, """
                    INSERT INTO TaskEvents (TaskId, Kind, Message, Detail, CreatedAtUtc)
                    VALUES ($taskId, $kind, $message, $detail, $createdAtUtc);
                    """);
                command.Parameters.AddWithValue("$taskId", taskId);
                command.Parameters.AddWithValue("$kind", (int)kind);
                command.Parameters.AddWithValue("$message", message);
                command.Parameters.AddWithValue("$detail", (object?)detail ?? DBNull.Value);
                command.Parameters.AddWithValue("$createdAtUtc", DateTimeOffset.UtcNow.ToString("O"));
                command.ExecuteNonQuery();
                return 0;
            });
        }
    }

    private SqliteConnection OpenConnection()
    {
        SqliteConnection connection = new(_connectionString);
        connection.Open();
        using SqliteCommand pragma = connection.CreateCommand();
        pragma.CommandText = "PRAGMA foreign_keys = ON;";
        pragma.ExecuteNonQuery();
        return connection;
    }

    private T WithConnection<T>(Func<SqliteConnection, T> callback)
    {
        if (_activeTransactionConnection is not null)
        {
            return callback(_activeTransactionConnection);
        }

        using SqliteConnection connection = OpenConnection();
        return callback(connection);
    }

    private SqliteCommand CreateCommand(SqliteConnection connection, string sql)
    {
        SqliteCommand command = connection.CreateCommand();
        command.CommandText = sql;
        if (_activeTransaction is not null && ReferenceEquals(connection, _activeTransactionConnection))
        {
            command.Transaction = _activeTransaction;
        }
        return command;
    }

    private void ReplaceDependenciesInternal(SqliteConnection connection, long taskId, IReadOnlyList<long> dependencyIds)
    {
        using (SqliteCommand deleteCommand = CreateCommand(connection, "DELETE FROM TaskDependencies WHERE TaskId = $taskId;"))
        {
            deleteCommand.Parameters.AddWithValue("$taskId", taskId);
            deleteCommand.ExecuteNonQuery();
        }

        foreach (long dependencyId in dependencyIds.Distinct())
        {
            using SqliteCommand insertCommand = CreateCommand(connection, """
                INSERT INTO TaskDependencies (TaskId, DependsOnTaskId)
                VALUES ($taskId, $dependsOnTaskId);
                """);
            insertCommand.Parameters.AddWithValue("$taskId", taskId);
            insertCommand.Parameters.AddWithValue("$dependsOnTaskId", dependencyId);
            insertCommand.ExecuteNonQuery();
        }
    }

    private Dictionary<long, List<long>> LoadAllDependencies(SqliteConnection connection)
    {
        Dictionary<long, List<long>> map = [];
        using SqliteCommand command = CreateCommand(connection, """
            SELECT TaskId, DependsOnTaskId
            FROM TaskDependencies
            ORDER BY TaskId ASC, DependsOnTaskId ASC;
            """);
        using SqliteDataReader reader = command.ExecuteReader();
        while (reader.Read())
        {
            long taskId = reader.GetInt64(0);
            long dependsOnId = reader.GetInt64(1);
            if (!map.TryGetValue(taskId, out List<long>? list))
            {
                list = [];
                map[taskId] = list;
            }
            list.Add(dependsOnId);
        }
        return map;
    }

    private List<long> LoadDependenciesForTask(SqliteConnection connection, long taskId)
    {
        List<long> list = [];
        using SqliteCommand command = CreateCommand(connection, """
            SELECT DependsOnTaskId
            FROM TaskDependencies
            WHERE TaskId = $taskId
            ORDER BY DependsOnTaskId ASC;
            """);
        command.Parameters.AddWithValue("$taskId", taskId);
        using SqliteDataReader reader = command.ExecuteReader();
        while (reader.Read())
        {
            list.Add(reader.GetInt64(0));
        }
        return list;
    }

    private static void BindTaskParameters(SqliteCommand command, TaskItem item)
    {
        command.Parameters.AddWithValue("$title", item.Title);
        command.Parameters.AddWithValue("$description", item.Description);
        command.Parameters.AddWithValue("$priority", item.Priority);
        command.Parameters.AddWithValue("$executionMode", (int)item.ExecutionMode);
        command.Parameters.AddWithValue("$dispatchMode", (int)item.DispatchMode);
        command.Parameters.AddWithValue("$status", (int)item.Status);
        command.Parameters.AddWithValue("$autoMerge", item.AutoMerge ? 1 : 0);
        command.Parameters.AddWithValue("$adapterName", item.AdapterName);
        command.Parameters.AddWithValue("$model", item.Model);
        command.Parameters.AddWithValue("$verifyPreset", item.VerifyPreset);
        command.Parameters.AddWithValue("$sessionId", (object?)item.SessionId ?? DBNull.Value);
        command.Parameters.AddWithValue("$sessionTitle", (object?)item.SessionTitle ?? DBNull.Value);
        command.Parameters.AddWithValue("$branchName", (object?)item.BranchName ?? DBNull.Value);
        command.Parameters.AddWithValue("$worktreePath", (object?)item.WorktreePath ?? DBNull.Value);
        command.Parameters.AddWithValue("$planSummary", (object?)item.PlanSummary ?? DBNull.Value);
        command.Parameters.AddWithValue("$planDocPath", (object?)item.PlanDocPath ?? DBNull.Value);
        command.Parameters.AddWithValue("$completionSummary", (object?)item.CompletionSummary ?? DBNull.Value);
        command.Parameters.AddWithValue("$mergedCommitHash", (object?)item.MergedCommitHash ?? DBNull.Value);
        command.Parameters.AddWithValue("$baselineCommitHash", (object?)item.BaselineCommitHash ?? DBNull.Value);
        command.Parameters.AddWithValue("$autoCompleteOnIdlePush", item.AutoCompleteOnIdlePush ? 1 : 0);
        command.Parameters.AddWithValue("$lastError", (object?)item.LastError ?? DBNull.Value);
        command.Parameters.AddWithValue("$retryCount", item.RetryCount);
        command.Parameters.AddWithValue("$createdAtUtc", item.CreatedAtUtc.ToString("O"));
        command.Parameters.AddWithValue("$updatedAtUtc", item.UpdatedAtUtc.ToString("O"));
        command.Parameters.AddWithValue("$completedAtUtc", item.CompletedAtUtc.HasValue ? item.CompletedAtUtc.Value.ToString("O") : DBNull.Value);
    }

    private static TaskItem ReadTaskItem(SqliteDataReader reader)
    {
        return new TaskItem
        {
            Id = reader.GetInt64(0),
            Title = reader.GetString(1),
            Description = reader.GetString(2),
            Priority = reader.GetInt32(3),
            ExecutionMode = (Enum_ExecutionMode)reader.GetInt32(4),
            DispatchMode = (Enum_SessionDispatchMode)reader.GetInt32(5),
            Status = (Enum_TaskStatus)reader.GetInt32(6),
            AutoMerge = reader.GetInt32(7) != 0,
            AdapterName = reader.GetString(8),
            Model = reader.GetString(9),
            VerifyPreset = reader.GetString(10),
            SessionId = reader.IsDBNull(11) ? null : reader.GetString(11),
            SessionTitle = reader.IsDBNull(12) ? null : reader.GetString(12),
            BranchName = reader.IsDBNull(13) ? null : reader.GetString(13),
            WorktreePath = reader.IsDBNull(14) ? null : reader.GetString(14),
            PlanSummary = reader.IsDBNull(15) ? null : reader.GetString(15),
            PlanDocPath = reader.IsDBNull(16) ? null : reader.GetString(16),
            CompletionSummary = reader.IsDBNull(17) ? null : reader.GetString(17),
            MergedCommitHash = reader.IsDBNull(18) ? null : reader.GetString(18),
            BaselineCommitHash = reader.IsDBNull(19) ? null : reader.GetString(19),
            AutoCompleteOnIdlePush = reader.GetInt32(20) != 0,
            LastError = reader.IsDBNull(21) ? null : reader.GetString(21),
            RetryCount = reader.GetInt32(22),
            CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(23)),
            UpdatedAtUtc = DateTimeOffset.Parse(reader.GetString(24)),
            CompletedAtUtc = reader.IsDBNull(25) ? null : DateTimeOffset.Parse(reader.GetString(25))
        };
    }

    private static void EnsureColumnExists(SqliteConnection connection, string tableName, string columnName, string columnDefinition)
    {
        using SqliteCommand checkCommand = connection.CreateCommand();
        checkCommand.CommandText = $"PRAGMA table_info({tableName});";
        using SqliteDataReader reader = checkCommand.ExecuteReader();
        while (reader.Read())
        {
            if (string.Equals(reader.GetString(1), columnName, StringComparison.OrdinalIgnoreCase))
            {
                return;
            }
        }

        using SqliteCommand alterCommand = connection.CreateCommand();
        alterCommand.CommandText = $"ALTER TABLE {tableName} ADD COLUMN {columnName} {columnDefinition};";
        alterCommand.ExecuteNonQuery();
    }
}
