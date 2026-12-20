using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

public sealed class SqliteScheduledTaskRepository : IScheduledTaskRepository
{
    private const string SELECT_COLUMNS = """
        Id, Name, Enabled, ScheduleKind, IntervalMinutes, CronExpression,
        TaskTitleTemplate, TaskDescription, Priority, ExecutionMode, AutoMerge,
        AdapterName, Model, VerifyPreset, TagIdsJson, PublishImmediately,
        LastTaskId, LastTriggeredAtUtc, NextRunAtUtc, TriggerCount,
        HasOverlapWarning, OverlapWarningMessage, OverlapWarningAtUtc, SkippedCount,
        CreatedAtUtc, UpdatedAtUtc,
        PrecheckCommand, PrecheckTimeoutSeconds, LastPrecheckAtUtc, LastPrecheckOutcome,
        LastPrecheckSummary, HealthySkipCount, WorkflowId, WorkflowInputsJson
        """;

    private readonly string _connectionString;
    private readonly ISqliteTransactionScope? _transactionScope;
    private readonly Lock _syncRoot = new();

    public SqliteScheduledTaskRepository(string databasePath, ISqliteTransactionScope? transactionScope = null)
    {
        _connectionString = SqliteConnectionHelper.BuildConnectionString(databasePath);
        _transactionScope = transactionScope;
    }

    public IReadOnlyList<ScheduledTaskItem> GetAllSchedules()
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<ScheduledTaskItem> result = [];
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, $"""
                SELECT {SELECT_COLUMNS}
                FROM ScheduledTasks
                ORDER BY Enabled DESC, Id ASC;
                """);
            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                result.Add(ReadSchedule(reader));
            }
            return (IReadOnlyList<ScheduledTaskItem>)result;
        });
    }

    public ScheduledTaskItem? GetSchedule(long scheduleId)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, $"""
                SELECT {SELECT_COLUMNS}
                FROM ScheduledTasks
                WHERE Id = $id;
                """);
            command.Parameters.AddWithValue("$id", scheduleId);
            using SqliteDataReader reader = command.ExecuteReader();
            return reader.Read() ? ReadSchedule(reader) : null;
        });
    }

    public long InsertSchedule(ScheduledTaskItem schedule)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                INSERT INTO ScheduledTasks (
                    Name, Enabled, ScheduleKind, IntervalMinutes, CronExpression,
                    TaskTitleTemplate, TaskDescription, Priority, ExecutionMode, AutoMerge,
                    AdapterName, Model, VerifyPreset, TagIdsJson, PublishImmediately,
                    LastTaskId, LastTriggeredAtUtc, NextRunAtUtc, TriggerCount,
                    HasOverlapWarning, OverlapWarningMessage, OverlapWarningAtUtc, SkippedCount,
                    CreatedAtUtc, UpdatedAtUtc,
                    PrecheckCommand, PrecheckTimeoutSeconds, LastPrecheckAtUtc, LastPrecheckOutcome,
                    LastPrecheckSummary, HealthySkipCount, WorkflowId, WorkflowInputsJson
                ) VALUES (
                    $name, $enabled, $scheduleKind, $intervalMinutes, $cronExpression,
                    $taskTitleTemplate, $taskDescription, $priority, $executionMode, $autoMerge,
                    $adapterName, $model, $verifyPreset, $tagIdsJson, $publishImmediately,
                    $lastTaskId, $lastTriggeredAtUtc, $nextRunAtUtc, $triggerCount,
                    $hasOverlapWarning, $overlapWarningMessage, $overlapWarningAtUtc, $skippedCount,
                    $createdAtUtc, $updatedAtUtc,
                    $precheckCommand, $precheckTimeoutSeconds, $lastPrecheckAtUtc, $lastPrecheckOutcome,
                    $lastPrecheckSummary, $healthySkipCount, $workflowId, $workflowInputsJson
                );
                SELECT last_insert_rowid();
                """);
            BindParameters(command, schedule);
            long id = (long)(command.ExecuteScalar() ?? throw new InvalidOperationException("插入定时任务失败。"));
            schedule.Id = id;
            return id;
        });
    }

    public void UpdateSchedule(ScheduledTaskItem schedule)
    {
        SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                UPDATE ScheduledTasks SET
                    Name = $name,
                    Enabled = $enabled,
                    ScheduleKind = $scheduleKind,
                    IntervalMinutes = $intervalMinutes,
                    CronExpression = $cronExpression,
                    TaskTitleTemplate = $taskTitleTemplate,
                    TaskDescription = $taskDescription,
                    Priority = $priority,
                    ExecutionMode = $executionMode,
                    AutoMerge = $autoMerge,
                    AdapterName = $adapterName,
                    Model = $model,
                    VerifyPreset = $verifyPreset,
                    TagIdsJson = $tagIdsJson,
                    PublishImmediately = $publishImmediately,
                    LastTaskId = $lastTaskId,
                    LastTriggeredAtUtc = $lastTriggeredAtUtc,
                    NextRunAtUtc = $nextRunAtUtc,
                    TriggerCount = $triggerCount,
                    HasOverlapWarning = $hasOverlapWarning,
                    OverlapWarningMessage = $overlapWarningMessage,
                    OverlapWarningAtUtc = $overlapWarningAtUtc,
                    SkippedCount = $skippedCount,
                    PrecheckCommand = $precheckCommand,
                    PrecheckTimeoutSeconds = $precheckTimeoutSeconds,
                    LastPrecheckAtUtc = $lastPrecheckAtUtc,
                    LastPrecheckOutcome = $lastPrecheckOutcome,
                    LastPrecheckSummary = $lastPrecheckSummary,
                    HealthySkipCount = $healthySkipCount,
                    WorkflowId = $workflowId,
                    WorkflowInputsJson = $workflowInputsJson,
                    UpdatedAtUtc = $updatedAtUtc
                WHERE Id = $id;
                """);
            command.Parameters.AddWithValue("$id", schedule.Id);
            BindParameters(command, schedule);
            command.ExecuteNonQuery();
        });
    }

    public bool DeleteSchedule(long scheduleId)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, "DELETE FROM ScheduledTasks WHERE Id = $id;");
            command.Parameters.AddWithValue("$id", scheduleId);
            return command.ExecuteNonQuery() > 0;
        });
    }

    private static void BindParameters(SqliteCommand command, ScheduledTaskItem schedule)
    {
        command.Parameters.AddWithValue("$name", schedule.Name);
        command.Parameters.AddWithValue("$enabled", schedule.Enabled ? 1 : 0);
        command.Parameters.AddWithValue("$scheduleKind", (int)schedule.ScheduleKind);
        command.Parameters.AddWithValue("$intervalMinutes", schedule.IntervalMinutes);
        command.Parameters.AddWithValue("$cronExpression", (object?)schedule.CronExpression ?? DBNull.Value);
        command.Parameters.AddWithValue("$taskTitleTemplate", schedule.TaskTitleTemplate);
        command.Parameters.AddWithValue("$taskDescription", schedule.TaskDescription);
        command.Parameters.AddWithValue("$priority", schedule.Priority);
        command.Parameters.AddWithValue("$executionMode", (int)schedule.ExecutionMode);
        command.Parameters.AddWithValue("$autoMerge", schedule.AutoMerge ? 1 : 0);
        command.Parameters.AddWithValue("$adapterName", schedule.AdapterName);
        command.Parameters.AddWithValue("$model", schedule.Model);
        command.Parameters.AddWithValue("$verifyPreset", schedule.VerifyPreset);
        command.Parameters.AddWithValue("$tagIdsJson", JsonSerializer.Serialize(schedule.TagIds));
        command.Parameters.AddWithValue("$publishImmediately", schedule.PublishImmediately ? 1 : 0);
        command.Parameters.AddWithValue("$lastTaskId", (object?)schedule.LastTaskId ?? DBNull.Value);
        command.Parameters.AddWithValue("$lastTriggeredAtUtc", (object?)schedule.LastTriggeredAtUtc?.ToString("O") ?? DBNull.Value);
        command.Parameters.AddWithValue("$nextRunAtUtc", (object?)schedule.NextRunAtUtc?.ToString("O") ?? DBNull.Value);
        command.Parameters.AddWithValue("$triggerCount", schedule.TriggerCount);
        command.Parameters.AddWithValue("$hasOverlapWarning", schedule.HasOverlapWarning ? 1 : 0);
        command.Parameters.AddWithValue("$overlapWarningMessage", (object?)schedule.OverlapWarningMessage ?? DBNull.Value);
        command.Parameters.AddWithValue("$overlapWarningAtUtc", (object?)schedule.OverlapWarningAtUtc?.ToString("O") ?? DBNull.Value);
        command.Parameters.AddWithValue("$skippedCount", schedule.SkippedCount);
        command.Parameters.AddWithValue("$precheckCommand", (object?)schedule.PrecheckCommand ?? DBNull.Value);
        command.Parameters.AddWithValue("$precheckTimeoutSeconds", schedule.PrecheckTimeoutSeconds);
        command.Parameters.AddWithValue("$lastPrecheckAtUtc", (object?)schedule.LastPrecheckAtUtc?.ToString("O") ?? DBNull.Value);
        command.Parameters.AddWithValue("$lastPrecheckOutcome", (int)schedule.LastPrecheckOutcome);
        command.Parameters.AddWithValue("$lastPrecheckSummary", (object?)schedule.LastPrecheckSummary ?? DBNull.Value);
        command.Parameters.AddWithValue("$healthySkipCount", schedule.HealthySkipCount);
        command.Parameters.AddWithValue("$workflowId", (object?)schedule.WorkflowId ?? DBNull.Value);
        string? workflowInputsJson = schedule.WorkflowInputs is { Count: > 0 } ? JsonSerializer.Serialize(schedule.WorkflowInputs) : null;
        command.Parameters.AddWithValue("$workflowInputsJson", (object?)workflowInputsJson ?? DBNull.Value);
        command.Parameters.AddWithValue("$createdAtUtc", schedule.CreatedAtUtc.ToString("O"));
        command.Parameters.AddWithValue("$updatedAtUtc", schedule.UpdatedAtUtc.ToString("O"));
    }

    private static ScheduledTaskItem ReadSchedule(SqliteDataReader reader)
    {
        string rawTags = reader.IsDBNull(14) ? "[]" : reader.GetString(14);
        List<long> tagIds = JsonSerializer.Deserialize<List<long>>(rawTags) ?? [];

        int rawTimeout = reader.IsDBNull(27) ? BoardCoreConsts.DEFAULT_SCHEDULE_PRECHECK_TIMEOUT_SECONDS : reader.GetInt32(27);
        int rawOutcome = reader.IsDBNull(29) ? 0 : reader.GetInt32(29);
        Enum_PrecheckOutcome outcome = Enum.IsDefined((Enum_PrecheckOutcome)rawOutcome)
            ? (Enum_PrecheckOutcome)rawOutcome
            : Enum_PrecheckOutcome.None;

        return new ScheduledTaskItem
        {
            Id = reader.GetInt64(0),
            Name = reader.GetString(1),
            Enabled = reader.GetInt64(2) != 0,
            ScheduleKind = (Enum_ScheduleKind)reader.GetInt32(3),
            IntervalMinutes = reader.GetInt32(4),
            CronExpression = reader.IsDBNull(5) ? null : reader.GetString(5),
            TaskTitleTemplate = reader.GetString(6),
            TaskDescription = reader.GetString(7),
            Priority = reader.GetInt32(8),
            ExecutionMode = (Enum_ExecutionMode)reader.GetInt32(9),
            AutoMerge = reader.GetInt64(10) != 0,
            AdapterName = reader.GetString(11),
            Model = reader.GetString(12),
            VerifyPreset = reader.GetString(13),
            TagIds = tagIds,
            PublishImmediately = reader.GetInt64(15) != 0,
            LastTaskId = reader.IsDBNull(16) ? null : reader.GetInt64(16),
            LastTriggeredAtUtc = reader.IsDBNull(17) ? null : DateTimeOffset.Parse(reader.GetString(17)),
            NextRunAtUtc = reader.IsDBNull(18) ? null : DateTimeOffset.Parse(reader.GetString(18)),
            TriggerCount = reader.GetInt32(19),
            HasOverlapWarning = reader.GetInt64(20) != 0,
            OverlapWarningMessage = reader.IsDBNull(21) ? null : reader.GetString(21),
            OverlapWarningAtUtc = reader.IsDBNull(22) ? null : DateTimeOffset.Parse(reader.GetString(22)),
            SkippedCount = reader.GetInt32(23),
            CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(24)),
            UpdatedAtUtc = DateTimeOffset.Parse(reader.GetString(25)),
            PrecheckCommand = reader.IsDBNull(26) ? null : reader.GetString(26),
            PrecheckTimeoutSeconds = rawTimeout >= 0 ? rawTimeout : BoardCoreConsts.DEFAULT_SCHEDULE_PRECHECK_TIMEOUT_SECONDS,
            LastPrecheckAtUtc = reader.IsDBNull(28) ? null : DateTimeOffset.Parse(reader.GetString(28)),
            LastPrecheckOutcome = outcome,
            LastPrecheckSummary = reader.IsDBNull(30) ? null : reader.GetString(30),
            HealthySkipCount = reader.IsDBNull(31) ? 0 : reader.GetInt32(31),
            WorkflowId = reader.IsDBNull(32) ? null : reader.GetString(32),
            WorkflowInputs = SqliteTaskRepository.ReadStringDictionaryJson(reader, 33)
        };
    }
}
