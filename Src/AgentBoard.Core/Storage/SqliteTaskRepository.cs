using System.Text.Json;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Core.Storage;

public sealed class SqliteTaskRepository : ITaskRepository, ISqliteTransactionScope
{
    private const string TASK_SELECT_COLUMNS = """
        Id, ParentTaskId, Title, Description, Priority, ExecutionMode, DispatchMode, Status, AutoMerge,
        AdapterName, Model, VerifyPreset, SessionId, SessionTitle, BranchName,
        WorktreePath, PlanSummary, PlanDocPath, CompletionSummary,
        MergedCommitHash, DeliveredBranchHash, BaselineCommitHash, AutoCompleteOnIdlePush,
        LastError, RetryCount, WaitingSinceUtc, WaitTimeoutAtUtc, WaitingForTaskIdsJson,
        WaitMode, WaitResumeStatus, WaitReason, CreatedAtUtc, UpdatedAtUtc, CompletedAtUtc, ScheduledTaskId, IsArchived, ArchivedAtUtc, SessionIdsJson,
        LastMergeConflictBaseHash, UpstreamConflictRetryCount, ScheduledIssueKey,
        RequireWalkthrough, WalkthroughDocPath,
        ContextRefsJson, ExcludedScopesJson, ChangedFilesJson,
        AllowedScopesJson, CurrentPlanVersion, CurrentPlanSha256, CurrentScopeRevision, LatestReviewVerdict, LatestReviewCandidateHash, ModelSource,
        WorkflowId, WorkflowRunId, WaitKind, SessionRecordsJson, WorkflowInputsJson, BaseBranchOverride, SessionLaunchedReadOnly, Revision, HasWorkflowRecipe, CompiledRecipeSha256,
        CreatorSessionId, CreatorAdapterName, OrchestratorTokenHash,
        ReopenCount, ReopenReason, ReopenResumeSessionId, PreviousMergedCommitsJson, ReviewTimeoutSeconds
        """;

    private readonly string _connectionString;
    private readonly ILogger _logger;
    private readonly Lock _syncRoot = new();
    private SqliteConnection? _activeTransactionConnection;
    private SqliteTransaction? _activeTransaction;

    public bool IsFts5Supported { get; private set; }

    public SqliteTaskRepository(string databasePath, ILogger? logger = null)
    {
        _connectionString = SqliteConnectionHelper.BuildConnectionString(databasePath);
        _logger = logger ?? NullLogger<SqliteTaskRepository>.Instance;
    }

    public void Initialize()
    {
        lock (_syncRoot)
        {
            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            using SqliteCommand command = connection.CreateCommand();
            command.CommandText = """
                PRAGMA journal_mode = WAL;
                PRAGMA foreign_keys = ON;
                PRAGMA busy_timeout = 5000;

                CREATE TABLE IF NOT EXISTS Tasks (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    ParentTaskId INTEGER NULL,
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
                    DeliveredBranchHash TEXT NULL,
                    BaselineCommitHash TEXT NULL,
                    AutoCompleteOnIdlePush INTEGER NOT NULL DEFAULT 0,
                    LastError TEXT NULL,
                    RetryCount INTEGER NOT NULL DEFAULT 0,
                    WaitingSinceUtc TEXT NULL,
                    WaitTimeoutAtUtc TEXT NULL,
                    WaitingForTaskIdsJson TEXT NULL,
                    WaitMode INTEGER NOT NULL DEFAULT 0,
                    WaitResumeStatus INTEGER NULL,
                    WaitReason TEXT NULL,
                    CreatedAtUtc TEXT NOT NULL,
                    UpdatedAtUtc TEXT NOT NULL,
                    CompletedAtUtc TEXT NULL,
                    ScheduledTaskId INTEGER NULL,
                    IsArchived INTEGER NOT NULL DEFAULT 0,
                    ArchivedAtUtc TEXT NULL,
                    SessionIdsJson TEXT NULL,
                    LastMergeConflictBaseHash TEXT NULL,
                    UpstreamConflictRetryCount INTEGER NOT NULL DEFAULT 0,
                    ScheduledIssueKey TEXT NULL,
                    Revision INTEGER NOT NULL DEFAULT 1,
                    CreatorSessionId TEXT NULL,
                    CreatorAdapterName TEXT NULL,
                    OrchestratorTokenHash TEXT NULL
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

                CREATE TABLE IF NOT EXISTS Tags (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    Name TEXT NOT NULL,
                    ParentId INTEGER NULL,
                    Color TEXT NOT NULL,
                    Description TEXT NOT NULL DEFAULT '',
                    DefaultModel TEXT NULL,
                    DefaultVerifyPreset TEXT NULL,
                    PromptHint TEXT NULL,
                    SortOrder INTEGER NOT NULL DEFAULT 0,
                    CreatedAtUtc TEXT NOT NULL,
                    UpdatedAtUtc TEXT NOT NULL,
                    FOREIGN KEY (ParentId) REFERENCES Tags(Id) ON DELETE SET NULL
                );

                CREATE TABLE IF NOT EXISTS BoardMetadata (
                    Key TEXT PRIMARY KEY,
                    Value TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS TaskTags (
                    TaskId INTEGER NOT NULL,
                    TagId INTEGER NOT NULL,
                    PRIMARY KEY (TaskId, TagId),
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE,
                    FOREIGN KEY (TagId) REFERENCES Tags(Id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS TaskStageSpans (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    TaskId INTEGER NOT NULL,
                    Status INTEGER NOT NULL,
                    StartedAtUtc TEXT NOT NULL,
                    EndedAtUtc TEXT NULL,
                    Attempt INTEGER NOT NULL DEFAULT 1,
                    Note TEXT NULL,
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS TaskMessages (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    TaskId INTEGER NOT NULL,
                    FromTaskId INTEGER NULL,
                    FromSessionId TEXT NULL,
                    SenderRole INTEGER NOT NULL DEFAULT 1,
                    Kind INTEGER NOT NULL DEFAULT 0,
                    Content TEXT NOT NULL,
                    CreatedAtUtc TEXT NOT NULL,
                    ReadAtUtc TEXT NULL,
                    AckedAtUtc TEXT NULL,
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS TaskSteeringNotes (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    TaskId INTEGER NOT NULL,
                    WorkflowRunId TEXT NULL,
                    Author TEXT NOT NULL DEFAULT 'human',
                    Content TEXT NOT NULL,
                    DeliveryMode TEXT NOT NULL DEFAULT 'NextStepBoundary',
                    BaseRevision INTEGER NOT NULL DEFAULT 1,
                    DeliveryChannel TEXT NOT NULL DEFAULT 'queued',
                    CreatedAtUtc TEXT NOT NULL,
                    ConsumedAtUtc TEXT NULL,
                    ConsumedByStepExecutionId TEXT NULL,
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS AdapterModels (
                    AdapterName TEXT NOT NULL,
                    ModelId TEXT NOT NULL,
                    DisplayName TEXT NOT NULL,
                    Description TEXT NOT NULL DEFAULT '',
                    SortOrder INTEGER NOT NULL DEFAULT 0,
                    PRIMARY KEY (AdapterName, ModelId)
                );

                CREATE TABLE IF NOT EXISTS ScheduledTasks (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    Name TEXT NOT NULL,
                    Enabled INTEGER NOT NULL DEFAULT 1,
                    ScheduleKind INTEGER NOT NULL DEFAULT 0,
                    IntervalMinutes INTEGER NOT NULL DEFAULT 60,
                    CronExpression TEXT NULL,
                    TaskTitleTemplate TEXT NOT NULL,
                    TaskDescription TEXT NOT NULL DEFAULT '',
                    Priority INTEGER NOT NULL DEFAULT 50,
                    ExecutionMode INTEGER NOT NULL DEFAULT 0,
                    AutoMerge INTEGER NOT NULL DEFAULT 1,
                    AdapterName TEXT NOT NULL,
                    Model TEXT NOT NULL,
                    VerifyPreset TEXT NOT NULL,
                    TagIdsJson TEXT NOT NULL DEFAULT '[]',
                    PublishImmediately INTEGER NOT NULL DEFAULT 1,
                    LastTaskId INTEGER NULL,
                    LastTriggeredAtUtc TEXT NULL,
                    NextRunAtUtc TEXT NULL,
                    TriggerCount INTEGER NOT NULL DEFAULT 0,
                    HasOverlapWarning INTEGER NOT NULL DEFAULT 0,
                    OverlapWarningMessage TEXT NULL,
                    OverlapWarningAtUtc TEXT NULL,
                    SkippedCount INTEGER NOT NULL DEFAULT 0,
                    PrecheckCommand TEXT NULL,
                    PrecheckTimeoutSeconds INTEGER NOT NULL DEFAULT 0,
                    LastPrecheckAtUtc TEXT NULL,
                    LastPrecheckOutcome INTEGER NOT NULL DEFAULT 0,
                    LastPrecheckSummary TEXT NULL,
                    HealthySkipCount INTEGER NOT NULL DEFAULT 0,
                    CreatedAtUtc TEXT NOT NULL,
                    UpdatedAtUtc TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS TestRunSpans (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    RunId TEXT NOT NULL UNIQUE,
                    TaskId INTEGER NOT NULL,
                    Kind INTEGER NOT NULL DEFAULT 0,
                    VerifyPreset TEXT NOT NULL DEFAULT '',
                    StartedAtUtc TEXT NOT NULL,
                    EndedAtUtc TEXT NULL,
                    Status INTEGER NOT NULL DEFAULT 1
                );

                CREATE TABLE IF NOT EXISTS TaskAttachments (
                    Id TEXT PRIMARY KEY,
                    TaskId INTEGER NULL,
                    MessageId INTEGER NULL,
                    OwnerKind INTEGER NOT NULL DEFAULT 0,
                    FileName TEXT NOT NULL,
                    MimeType TEXT NOT NULL,
                    SizeBytes INTEGER NOT NULL,
                    IsImage INTEGER NOT NULL DEFAULT 0,
                    StoragePath TEXT NOT NULL,
                    RelativePath TEXT NULL,
                    SourcePath TEXT NULL,
                    Sha256 TEXT NULL,
                    Caption TEXT NULL,
                    CreatedAtUtc TEXT NOT NULL,
                    UpdatedAtUtc TEXT NULL,
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE,
                    FOREIGN KEY (MessageId) REFERENCES TaskMessages(Id) ON DELETE CASCADE
                );

                CREATE INDEX IF NOT EXISTS IX_TaskEvents_TaskId_Id ON TaskEvents(TaskId, Id DESC);
                CREATE INDEX IF NOT EXISTS IX_TaskDependencies_DependsOn ON TaskDependencies(DependsOnTaskId);
                CREATE INDEX IF NOT EXISTS IX_TaskTags_TagId ON TaskTags(TagId);
                CREATE INDEX IF NOT EXISTS IX_TaskStageSpans_TaskId_Start ON TaskStageSpans(TaskId, StartedAtUtc ASC);
                CREATE INDEX IF NOT EXISTS IX_TaskStageSpans_Window ON TaskStageSpans(StartedAtUtc, EndedAtUtc);
                CREATE INDEX IF NOT EXISTS IX_TestRunSpans_Window ON TestRunSpans(StartedAtUtc, EndedAtUtc);
                CREATE INDEX IF NOT EXISTS IX_TestRunSpans_TaskId ON TestRunSpans(TaskId, StartedAtUtc ASC);
                CREATE INDEX IF NOT EXISTS IX_TaskMessages_TaskId_Id ON TaskMessages(TaskId, Id ASC);
                CREATE INDEX IF NOT EXISTS IX_TaskMessages_Unread ON TaskMessages(TaskId, ReadAtUtc);
                CREATE INDEX IF NOT EXISTS IX_TaskSteeringNotes_TaskId_Pending ON TaskSteeringNotes(TaskId, ConsumedAtUtc, Id ASC);
                CREATE INDEX IF NOT EXISTS IX_TaskAttachments_TaskId ON TaskAttachments(TaskId, OwnerKind, CreatedAtUtc ASC);
                CREATE INDEX IF NOT EXISTS IX_TaskAttachments_MessageId ON TaskAttachments(MessageId, CreatedAtUtc ASC);

                CREATE TABLE IF NOT EXISTS TaskPlanVersions (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    TaskId INTEGER NOT NULL,
                    Version INTEGER NOT NULL,
                    PlanDocPath TEXT NULL,
                    Sha256 TEXT NOT NULL,
                    Summary TEXT NOT NULL DEFAULT '',
                    ProposedScopesJson TEXT NULL,
                    SubmittedBySessionId TEXT NULL,
                    CreatedAtUtc TEXT NOT NULL,
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS TaskScopeRevisions (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    TaskId INTEGER NOT NULL,
                    Revision INTEGER NOT NULL,
                    PlanVersionId INTEGER NULL,
                    AddedPathsJson TEXT NOT NULL DEFAULT '[]',
                    CumulativePathsJson TEXT NOT NULL DEFAULT '[]',
                    ApprovedBy TEXT NOT NULL DEFAULT '',
                    ApprovalSource TEXT NOT NULL DEFAULT '',
                    ApprovalText TEXT NULL,
                    Reason TEXT NULL,
                    Status INTEGER NOT NULL DEFAULT 0,
                    IsExcludedOverride INTEGER NOT NULL DEFAULT 0,
                    CreatedAtUtc TEXT NOT NULL,
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS TaskReviews (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    TaskId INTEGER NOT NULL,
                    ScopeRevision INTEGER NOT NULL DEFAULT 0,
                    BaseRef TEXT NULL,
                    CandidateFingerprint TEXT NOT NULL,
                    CandidateFilesJson TEXT NULL,
                    PlanSha256 TEXT NULL,
                    Verdict INTEGER NOT NULL,
                    ReportPath TEXT NULL,
                    ReportSha256 TEXT NULL,
                    Reviewer TEXT NOT NULL DEFAULT '',
                    ReviewerRole TEXT NOT NULL DEFAULT 'agent',
                    FindingsJson TEXT NULL,
                    ReviewedAtUtc TEXT NOT NULL,
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS TaskDeliveredChangeSets (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    TaskId INTEGER NOT NULL,
                    VcsKind INTEGER NOT NULL DEFAULT 1,
                    BaselineId TEXT NULL,
                    DeliveredRef TEXT NOT NULL,
                    TreeOrManifestHash TEXT NOT NULL,
                    FilesJson TEXT NOT NULL DEFAULT '{}',
                    SubmittedFilesJson TEXT NULL,
                    AutoMergedFilesJson TEXT NULL,
                    ByteVerified INTEGER NOT NULL DEFAULT 0,
                    VerificationNote TEXT NULL,
                    DeliveredAtUtc TEXT NOT NULL,
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS TaskRoundRecords (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    TaskId INTEGER NOT NULL,
                    RoundNumber INTEGER NOT NULL,
                    TriggerEvent TEXT NOT NULL DEFAULT '',
                    PlanVersion INTEGER NOT NULL DEFAULT 0,
                    ScopeRevision INTEGER NOT NULL DEFAULT 0,
                    CandidateFingerprint TEXT NULL,
                    SubmittedBaselineId TEXT NULL,
                    SubmittedCandidateFilesJson TEXT NULL,
                    OutOfScopeCount INTEGER NOT NULL DEFAULT 0,
                    ReviewVerdict INTEGER NOT NULL DEFAULT 0,
                    TestRunId TEXT NULL,
                    TestStatus TEXT NULL,
                    DeliveredRef TEXT NULL,
                    UnresolvedJson TEXT NULL,
                    OpenedAtUtc TEXT NOT NULL,
                    ClosedAtUtc TEXT NULL,
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS TaskParentAuditRounds (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    TaskId INTEGER NOT NULL,
                    RoundNumber INTEGER NOT NULL,
                    AuditorId TEXT NOT NULL,
                    AuditorRole TEXT NOT NULL DEFAULT 'independent_subagent',
                    AggregateFingerprint TEXT NOT NULL,
                    ParentCandidateFingerprint TEXT NULL,
                    Verdict INTEGER NOT NULL,
                    Summary TEXT NULL,
                    FindingsJson TEXT NULL,
                    ReportPath TEXT NULL,
                    ReportSha256 TEXT NULL,
                    AuditedCommitHash TEXT NULL,
                    BlockingFindingsCount INTEGER NOT NULL DEFAULT 0,
                    AuditedAtUtc TEXT NOT NULL,
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS TaskScaleWaivers (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    TaskId INTEGER NOT NULL,
                    CandidateFingerprint TEXT NULL,
                    MaxAddedTestMethods INTEGER NULL,
                    MaxAddedTestLines INTEGER NULL,
                    MaxTotalAddedTestFiles INTEGER NULL,
                    AllowUnbounded INTEGER NOT NULL DEFAULT 0,
                    Reason TEXT NOT NULL,
                    GrantedBy TEXT NOT NULL,
                    GrantedAtUtc TEXT NOT NULL,
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS FileManifestBlobs (
                    Sha256 TEXT PRIMARY KEY,
                    CompressedPayload BLOB NOT NULL,
                    RawByteLength INTEGER NOT NULL,
                    CreatedAtUtc TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS RepoLessons (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    Category TEXT NOT NULL DEFAULT 'general',
                    Title TEXT NOT NULL,
                    Content TEXT NOT NULL,
                    SourceTaskId INTEGER NULL,
                    TagsJson TEXT NULL,
                    CreatedBy TEXT NULL,
                    CreatedAtUtc TEXT NOT NULL,
                    UpdatedAtUtc TEXT NOT NULL,
                    FOREIGN KEY (SourceTaskId) REFERENCES Tasks(Id) ON DELETE SET NULL
                );

                CREATE TABLE IF NOT EXISTS TaskLedger (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    TaskId INTEGER NOT NULL,
                    SessionId TEXT NOT NULL DEFAULT '',
                    AdapterName TEXT NOT NULL,
                    Model TEXT NOT NULL DEFAULT '',
                    Phase TEXT NOT NULL DEFAULT 'execution',
                    InputTokens INTEGER NOT NULL DEFAULT 0,
                    OutputTokens INTEGER NOT NULL DEFAULT 0,
                    CachedTokens INTEGER NOT NULL DEFAULT 0,
                    EstimatedCostUsd REAL NOT NULL DEFAULT 0,
                    DurationMs INTEGER NOT NULL DEFAULT 0,
                    UsageSource TEXT NOT NULL DEFAULT 'none',
                    RecordedAtUtc TEXT NOT NULL,
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS TaskWorkflowRecipes (
                    TaskId INTEGER PRIMARY KEY,
                    RecipeJson TEXT NOT NULL,
                    CompiledGraphJson TEXT NOT NULL,
                    CompiledSha256 TEXT NOT NULL,
                    UpdatedAtUtc TEXT NOT NULL,
                    FOREIGN KEY (TaskId) REFERENCES Tasks(Id) ON DELETE CASCADE
                );

                CREATE INDEX IF NOT EXISTS IX_TaskPlanVersions_TaskId ON TaskPlanVersions(TaskId, Version DESC);
                CREATE INDEX IF NOT EXISTS IX_TaskScopeRevisions_TaskId ON TaskScopeRevisions(TaskId, Revision DESC);
                CREATE INDEX IF NOT EXISTS IX_TaskReviews_TaskId ON TaskReviews(TaskId, Id DESC);
                CREATE INDEX IF NOT EXISTS IX_TaskDeliveredChangeSets_TaskId ON TaskDeliveredChangeSets(TaskId, Id DESC);
                CREATE INDEX IF NOT EXISTS IX_TaskRoundRecords_TaskId ON TaskRoundRecords(TaskId, RoundNumber DESC);
                CREATE INDEX IF NOT EXISTS IX_TaskParentAuditRounds_TaskId ON TaskParentAuditRounds(TaskId, RoundNumber DESC, Id DESC);
                CREATE INDEX IF NOT EXISTS IX_TaskScaleWaivers_TaskId ON TaskScaleWaivers(TaskId, Id DESC);
                CREATE INDEX IF NOT EXISTS IX_RepoLessons_Category ON RepoLessons(Category, Id DESC);
                CREATE INDEX IF NOT EXISTS IX_RepoLessons_SourceTaskId_Category ON RepoLessons(SourceTaskId, Category, Id ASC);
                CREATE INDEX IF NOT EXISTS IX_TaskLedger_TaskId ON TaskLedger(TaskId, Id DESC);
                CREATE INDEX IF NOT EXISTS IX_TaskLedger_RecordedAt ON TaskLedger(RecordedAtUtc DESC);
                """;
            command.ExecuteNonQuery();

            try
            {
                using SqliteCommand ftsCmd = connection.CreateCommand();
                ftsCmd.CommandText = """
                    CREATE VIRTUAL TABLE IF NOT EXISTS TaskKnowledgeFts USING fts5(
                        SourceKind UNINDEXED,
                        SourceId UNINDEXED,
                        TaskId UNINDEXED,
                        Title,
                        Body,
                        Tags,
                        tokenize='unicode61'
                    );
                    """;
                ftsCmd.ExecuteNonQuery();
                IsFts5Supported = true;
            }
            catch (Exception ex)
            {
                IsFts5Supported = false;
                _logger.LogWarning(ex, "初始化 TaskKnowledgeFts FTS5 虚拟表失败，已自动降级为 LIKE 检索。");
            }

            using (SqliteCommand closeOrphanTestSpans = connection.CreateCommand())
            {
                closeOrphanTestSpans.CommandText = """
                    UPDATE TestRunSpans
                    SET EndedAtUtc = $endedAtUtc,
                        Status = $cancelledStatus
                    WHERE EndedAtUtc IS NULL;
                    """;
                closeOrphanTestSpans.Parameters.AddWithValue("$endedAtUtc", DateTimeOffset.UtcNow.ToString("O"));
                closeOrphanTestSpans.Parameters.AddWithValue("$cancelledStatus", (int)Enum_TestRunStatus.Cancelled);
                closeOrphanTestSpans.ExecuteNonQuery();
            }

            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "BaselineCommitHash", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "AutoCompleteOnIdlePush", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "DispatchMode", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "ParentTaskId", "INTEGER NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "DeliveredBranchHash", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "WaitingSinceUtc", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "WaitTimeoutAtUtc", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "WaitingForTaskIdsJson", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "WaitMode", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "WaitResumeStatus", "INTEGER NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "WaitReason", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "TaskScopeRevisions", "IsExcludedOverride", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "TaskParentAuditRounds", "AuditedCommitHash", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "TaskParentAuditRounds", "BlockingFindingsCount", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "TaskScaleWaivers", "MaxTotalAddedTestFiles", "INTEGER NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "TaskScaleWaivers", "AllowUnbounded", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "ScheduledTaskId", "INTEGER NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "IsArchived", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "ArchivedAtUtc", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "SessionIdsJson", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "LastMergeConflictBaseHash", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "UpstreamConflictRetryCount", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "ScheduledIssueKey", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "RequireWalkthrough", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "WalkthroughDocPath", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "ContextRefsJson", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "ExcludedScopesJson", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "ChangedFilesJson", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "AllowedScopesJson", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "CurrentPlanVersion", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "CurrentPlanSha256", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "CurrentScopeRevision", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "LatestReviewVerdict", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "LatestReviewCandidateHash", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "ModelSource", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "WorkflowId", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "WorkflowRunId", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "WaitKind", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "SessionRecordsJson", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "WorkflowInputsJson", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "BaseBranchOverride", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "SessionLaunchedReadOnly", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "Revision", "INTEGER NOT NULL DEFAULT 1");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "HasWorkflowRecipe", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "CompiledRecipeSha256", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "CreatorSessionId", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "CreatorAdapterName", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "OrchestratorTokenHash", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "ReopenCount", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "ReopenReason", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "ReopenResumeSessionId", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "PreviousMergedCommitsJson", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tasks", "ReviewTimeoutSeconds", "INTEGER NULL");

            SqliteConnectionHelper.EnsureColumnExists(connection, "Tags", "DefaultRequireWalkthrough", "INTEGER NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tags", "DefaultWorkflowId", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "Tags", "DefaultWorkflowInputsJson", "TEXT NULL");

            SqliteConnectionHelper.EnsureColumnExists(connection, "TaskAttachments", "RelativePath", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "TaskAttachments", "UpdatedAtUtc", "TEXT NULL");

            SqliteConnectionHelper.EnsureColumnExists(connection, "ScheduledTasks", "PrecheckCommand", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "ScheduledTasks", "PrecheckTimeoutSeconds", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "ScheduledTasks", "LastPrecheckAtUtc", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "ScheduledTasks", "LastPrecheckOutcome", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "ScheduledTasks", "LastPrecheckSummary", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "ScheduledTasks", "HealthySkipCount", "INTEGER NOT NULL DEFAULT 0");
            SqliteConnectionHelper.EnsureColumnExists(connection, "ScheduledTasks", "WorkflowId", "TEXT NULL");
            SqliteConnectionHelper.EnsureColumnExists(connection, "ScheduledTasks", "WorkflowInputsJson", "TEXT NULL");

            using (SqliteCommand indexCmd = connection.CreateCommand())
            {
                indexCmd.CommandText = "CREATE INDEX IF NOT EXISTS IX_Tasks_ScheduledTask_IssueKey ON Tasks(ScheduledTaskId, ScheduledIssueKey);";
                indexCmd.ExecuteNonQuery();
            }

            BackfillMissingStageSpans(connection);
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

            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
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
                Dictionary<long, List<long>> tagMap = LoadAllTaskTags(connection);
                List<TaskItem> result = [];
                using SqliteCommand command = CreateCommand(connection, $"""
                    SELECT {TASK_SELECT_COLUMNS}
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
                    if (tagMap.TryGetValue(item.Id, out List<long>? tags))
                    {
                        item.TagIds = tags;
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
                using SqliteCommand command = CreateCommand(connection, $"""
                    SELECT {TASK_SELECT_COLUMNS}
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
                item.TagIds = LoadTagIdsForTask(connection, taskId);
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
                        ParentTaskId, Title, Description, Priority, ExecutionMode, DispatchMode, Status, AutoMerge,
                        AdapterName, Model, VerifyPreset, SessionId, SessionTitle, BranchName,
                        WorktreePath, PlanSummary, PlanDocPath, CompletionSummary,
                        MergedCommitHash, DeliveredBranchHash, BaselineCommitHash, AutoCompleteOnIdlePush,
                        LastError, RetryCount, WaitingSinceUtc, WaitTimeoutAtUtc, WaitingForTaskIdsJson,
                        WaitMode, WaitResumeStatus, WaitReason, CreatedAtUtc, UpdatedAtUtc, CompletedAtUtc, ScheduledTaskId, IsArchived, ArchivedAtUtc, SessionIdsJson,
                        LastMergeConflictBaseHash, UpstreamConflictRetryCount, ScheduledIssueKey,
                        RequireWalkthrough, WalkthroughDocPath,
                        ContextRefsJson, ExcludedScopesJson, ChangedFilesJson,
                        AllowedScopesJson, CurrentPlanVersion, CurrentPlanSha256, CurrentScopeRevision, LatestReviewVerdict, LatestReviewCandidateHash, ModelSource,
                        WorkflowId, WorkflowRunId, WaitKind, SessionRecordsJson, WorkflowInputsJson, BaseBranchOverride, SessionLaunchedReadOnly, Revision, HasWorkflowRecipe, CompiledRecipeSha256,
                        CreatorSessionId, CreatorAdapterName, OrchestratorTokenHash,
                        ReopenCount, ReopenReason, ReopenResumeSessionId, PreviousMergedCommitsJson, ReviewTimeoutSeconds
                    ) VALUES (
                        $parentTaskId, $title, $description, $priority, $executionMode, $dispatchMode, $status, $autoMerge,
                        $adapterName, $model, $verifyPreset, $sessionId, $sessionTitle, $branchName,
                        $worktreePath, $planSummary, $planDocPath, $completionSummary,
                        $mergedCommitHash, $deliveredBranchHash, $baselineCommitHash, $autoCompleteOnIdlePush,
                        $lastError, $retryCount, $waitingSinceUtc, $waitTimeoutAtUtc, $waitingForTaskIdsJson,
                        $waitMode, $waitResumeStatus, $waitReason, $createdAtUtc, $updatedAtUtc, $completedAtUtc, $scheduledTaskId, $isArchived, $archivedAtUtc, $sessionIdsJson,
                        $lastMergeConflictBaseHash, $upstreamConflictRetryCount, $scheduledIssueKey,
                        $requireWalkthrough, $walkthroughDocPath,
                        $contextRefsJson, $excludedScopesJson, $changedFilesJson,
                        $allowedScopesJson, $currentPlanVersion, $currentPlanSha256, $currentScopeRevision, $latestReviewVerdict, $latestReviewCandidateHash, $modelSource,
                        $workflowId, $workflowRunId, $waitKind, $sessionRecordsJson, $workflowInputsJson, $baseBranchOverride, $sessionLaunchedReadOnly, $revision, $hasWorkflowRecipe, $compiledRecipeSha256,
                        $creatorSessionId, $creatorAdapterName, $orchestratorTokenHash,
                        $reopenCount, $reopenReason, $reopenResumeSessionId, $previousMergedCommitsJson, $reviewTimeoutSeconds
                    );
                    SELECT last_insert_rowid();
                    """);
                long initialRevision = Math.Max(1L, item.Revision);
                item.Revision = initialRevision;
                BindTaskParameters(command, item);
                command.Parameters.AddWithValue("$revision", initialRevision);
                long insertedId = (long)(command.ExecuteScalar() ?? throw new InvalidOperationException("插入工单失败。"));
                item.Id = insertedId;
                ReplaceDependenciesInternal(connection, insertedId, item.DependencyIds);
                ReplaceTaskTagsInternal(connection, insertedId, item.TagIds);
                RecordStageTransitionInternal(connection, insertedId, item.Status, item.CreatedAtUtc, "工单创建");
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
                        ParentTaskId = $parentTaskId,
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
                        DeliveredBranchHash = $deliveredBranchHash,
                        BaselineCommitHash = $baselineCommitHash,
                        AutoCompleteOnIdlePush = $autoCompleteOnIdlePush,
                        LastError = $lastError,
                        RetryCount = $retryCount,
                        WaitingSinceUtc = $waitingSinceUtc,
                        WaitTimeoutAtUtc = $waitTimeoutAtUtc,
                        WaitingForTaskIdsJson = $waitingForTaskIdsJson,
                        WaitMode = $waitMode,
                        WaitResumeStatus = $waitResumeStatus,
                        WaitReason = $waitReason,
                        CreatedAtUtc = $createdAtUtc,
                        UpdatedAtUtc = $updatedAtUtc,
                        CompletedAtUtc = $completedAtUtc,
                        ScheduledTaskId = $scheduledTaskId,
                        IsArchived = $isArchived,
                        ArchivedAtUtc = $archivedAtUtc,
                        SessionIdsJson = $sessionIdsJson,
                        LastMergeConflictBaseHash = $lastMergeConflictBaseHash,
                        UpstreamConflictRetryCount = $upstreamConflictRetryCount,
                        ScheduledIssueKey = $scheduledIssueKey,
                        RequireWalkthrough = $requireWalkthrough,
                        WalkthroughDocPath = $walkthroughDocPath,
                        ContextRefsJson = $contextRefsJson,
                        ExcludedScopesJson = $excludedScopesJson,
                        ChangedFilesJson = $changedFilesJson,
                        AllowedScopesJson = $allowedScopesJson,
                        CurrentPlanVersion = $currentPlanVersion,
                        CurrentPlanSha256 = $currentPlanSha256,
                        CurrentScopeRevision = $currentScopeRevision,
                        LatestReviewVerdict = $latestReviewVerdict,
                        LatestReviewCandidateHash = $latestReviewCandidateHash,
                        ModelSource = $modelSource,
                        WorkflowId = $workflowId,
                        WorkflowRunId = $workflowRunId,
                        WaitKind = $waitKind,
                        SessionRecordsJson = $sessionRecordsJson,
                        WorkflowInputsJson = $workflowInputsJson,
                        BaseBranchOverride = $baseBranchOverride,
                        SessionLaunchedReadOnly = $sessionLaunchedReadOnly,
                        HasWorkflowRecipe = $hasWorkflowRecipe,
                        CompiledRecipeSha256 = $compiledRecipeSha256,
                        CreatorSessionId = $creatorSessionId,
                        CreatorAdapterName = $creatorAdapterName,
                        OrchestratorTokenHash = $orchestratorTokenHash,
                        ReopenCount = $reopenCount,
                        ReopenReason = $reopenReason,
                        ReopenResumeSessionId = $reopenResumeSessionId,
                        PreviousMergedCommitsJson = $previousMergedCommitsJson,
                        ReviewTimeoutSeconds = $reviewTimeoutSeconds,
                        Revision = Revision + 1
                    WHERE Id = $id;
                    """);
                command.Parameters.AddWithValue("$id", item.Id);
                BindTaskParameters(command, item);
                command.ExecuteNonQuery();

                long? updatedRevision = TryReadTaskRevisionInternal(connection, item.Id);
                if (updatedRevision.HasValue)
                {
                    item.Revision = updatedRevision.Value;
                }
                return 0;
            });
        }
    }

    public long GetTaskRevision(long taskId)
    {
        lock (_syncRoot)
        {
            return WithConnection(connection => TryReadTaskRevisionInternal(connection, taskId) ?? 0L);
        }
    }

    public void EnsureTaskRevision(long taskId, long expectedRevision, string? reason = null)
    {
        lock (_syncRoot)
        {
            WithConnection(connection =>
            {
                long? current = TryReadTaskRevisionInternal(connection, taskId);
                if (!current.HasValue)
                {
                    throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                }

                if (current.Value != expectedRevision)
                {
                    string? lastReason = TryGetLatestEventMessageInternal(connection, taskId) ?? reason;
                    throw new StaleRevisionException(taskId, expectedRevision, current.Value, lastReason);
                }

                return 0;
            });
        }
    }

    public long BumpTaskRevision(long taskId, long? expectedRevision = null, string? reason = null)
    {
        lock (_syncRoot)
        {
            return WithConnection(connection =>
            {
                long? current = TryReadTaskRevisionInternal(connection, taskId);
                if (!current.HasValue)
                {
                    throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                }

                if (expectedRevision.HasValue && current.Value != expectedRevision.Value)
                {
                    string? lastReason = TryGetLatestEventMessageInternal(connection, taskId) ?? reason;
                    throw new StaleRevisionException(taskId, expectedRevision.Value, current.Value, lastReason);
                }

                using SqliteCommand cmd = CreateCommand(connection, expectedRevision.HasValue
                    ? """
                      UPDATE Tasks
                      SET Revision = Revision + 1,
                          UpdatedAtUtc = $updatedAtUtc
                      WHERE Id = $id AND Revision = $expectedRevision;
                      """
                    : """
                      UPDATE Tasks
                      SET Revision = Revision + 1,
                          UpdatedAtUtc = $updatedAtUtc
                      WHERE Id = $id;
                      """);
                cmd.Parameters.AddWithValue("$id", taskId);
                cmd.Parameters.AddWithValue("$updatedAtUtc", DateTimeOffset.UtcNow.ToString("O"));
                if (expectedRevision.HasValue)
                {
                    cmd.Parameters.AddWithValue("$expectedRevision", expectedRevision.Value);
                }

                int rows = cmd.ExecuteNonQuery();
                if (rows == 0)
                {
                    long latest = TryReadTaskRevisionInternal(connection, taskId) ?? 0L;
                    if (expectedRevision.HasValue && latest > 0)
                    {
                        string? lastReason = TryGetLatestEventMessageInternal(connection, taskId) ?? reason;
                        throw new StaleRevisionException(taskId, expectedRevision.Value, latest, lastReason);
                    }

                    throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                }

                return TryReadTaskRevisionInternal(connection, taskId) ?? (current.Value + 1);
            });
        }
    }

    private long? TryReadTaskRevisionInternal(SqliteConnection connection, long taskId)
    {
        using SqliteCommand cmd = CreateCommand(connection, "SELECT Revision FROM Tasks WHERE Id = $id;");
        cmd.Parameters.AddWithValue("$id", taskId);
        object? raw = cmd.ExecuteScalar();
        if (raw is null or DBNull)
        {
            return null;
        }

        return Math.Max(1L, Convert.ToInt64(raw));
    }

    private string? TryGetLatestEventMessageInternal(SqliteConnection connection, long taskId)
    {
        using SqliteCommand cmd = CreateCommand(connection, """
            SELECT Message
            FROM TaskEvents
            WHERE TaskId = $taskId
            ORDER BY Id DESC
            LIMIT 1;
            """);
        cmd.Parameters.AddWithValue("$taskId", taskId);
        object? raw = cmd.ExecuteScalar();
        return raw is string s && !string.IsNullOrWhiteSpace(s) ? s.Trim() : null;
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

    public void ReplaceTaskTags(long taskId, IReadOnlyList<long> tagIds)
    {
        lock (_syncRoot)
        {
            WithConnection(connection =>
            {
                ReplaceTaskTagsInternal(connection, taskId, tagIds);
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

    public void RecordStageTransition(long taskId, Enum_TaskStatus? newStatus, DateTimeOffset atUtc, string? note = null)
    {
        lock (_syncRoot)
        {
            WithConnection(connection =>
            {
                RecordStageTransitionInternal(connection, taskId, newStatus, atUtc, note);
                return 0;
            });
        }
    }

    public TaskWorkflowRecipeRecord? GetTaskWorkflowRecipe(long taskId)
    {
        lock (_syncRoot)
        {
            return WithConnection(connection =>
            {
                using SqliteCommand command = CreateCommand(connection, """
                    SELECT TaskId, RecipeJson, CompiledGraphJson, CompiledSha256, UpdatedAtUtc
                    FROM TaskWorkflowRecipes
                    WHERE TaskId = $taskId;
                    """);
                command.Parameters.AddWithValue("$taskId", taskId);
                using SqliteDataReader reader = command.ExecuteReader();
                if (!reader.Read())
                {
                    return null;
                }

                return new TaskWorkflowRecipeRecord(
                    TaskId: reader.GetInt64(0),
                    RecipeJson: reader.GetString(1),
                    CompiledGraphJson: reader.GetString(2),
                    CompiledSha256: reader.GetString(3),
                    UpdatedAtUtc: DateTimeOffset.Parse(reader.GetString(4)));
            });
        }
    }

    public void UpsertTaskWorkflowRecipe(TaskWorkflowRecipeRecord recipe)
    {
        ArgumentNullException.ThrowIfNull(recipe);
        lock (_syncRoot)
        {
            WithConnection(connection =>
            {
                using SqliteCommand command = CreateCommand(connection, """
                    INSERT INTO TaskWorkflowRecipes (TaskId, RecipeJson, CompiledGraphJson, CompiledSha256, UpdatedAtUtc)
                    VALUES ($taskId, $recipeJson, $compiledGraphJson, $compiledSha256, $updatedAtUtc)
                    ON CONFLICT(TaskId) DO UPDATE SET
                        RecipeJson = excluded.RecipeJson,
                        CompiledGraphJson = excluded.CompiledGraphJson,
                        CompiledSha256 = excluded.CompiledSha256,
                        UpdatedAtUtc = excluded.UpdatedAtUtc;
                    """);
                command.Parameters.AddWithValue("$taskId", recipe.TaskId);
                command.Parameters.AddWithValue("$recipeJson", recipe.RecipeJson);
                command.Parameters.AddWithValue("$compiledGraphJson", recipe.CompiledGraphJson);
                command.Parameters.AddWithValue("$compiledSha256", recipe.CompiledSha256);
                command.Parameters.AddWithValue("$updatedAtUtc", recipe.UpdatedAtUtc.ToString("O"));
                command.ExecuteNonQuery();
                return 0;
            });
        }
    }

    public void DeleteTaskWorkflowRecipe(long taskId)
    {
        lock (_syncRoot)
        {
            WithConnection(connection =>
            {
                using SqliteCommand command = CreateCommand(connection, """
                    DELETE FROM TaskWorkflowRecipes
                    WHERE TaskId = $taskId;
                    """);
                command.Parameters.AddWithValue("$taskId", taskId);
                command.ExecuteNonQuery();
                return 0;
            });
        }
    }

    public T ExecuteWithConnection<T>(Func<SqliteConnection, SqliteTransaction?, T> callback)
    {
        lock (_syncRoot)
        {
            if (_activeTransactionConnection is not null)
            {
                return callback(_activeTransactionConnection, _activeTransaction);
            }

            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            return callback(connection, null);
        }
    }

    private T WithConnection<T>(Func<SqliteConnection, T> callback)
    {
        if (_activeTransactionConnection is not null)
        {
            return callback(_activeTransactionConnection);
        }

        using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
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

    private void RecordStageTransitionInternal(
        SqliteConnection connection,
        long taskId,
        Enum_TaskStatus? newStatus,
        DateTimeOffset atUtc,
        string? note)
    {
        string timestamp = atUtc.ToString("O");
        using (SqliteCommand closeCmd = CreateCommand(connection, """
            UPDATE TaskStageSpans
            SET EndedAtUtc = $endedAtUtc
            WHERE TaskId = $taskId AND EndedAtUtc IS NULL;
            """))
        {
            closeCmd.Parameters.AddWithValue("$endedAtUtc", timestamp);
            closeCmd.Parameters.AddWithValue("$taskId", taskId);
            closeCmd.ExecuteNonQuery();
        }

        if (!newStatus.HasValue || newStatus.Value is Enum_TaskStatus.Done or Enum_TaskStatus.Cancelled)
        {
            return;
        }

        int attempt = 1;
        using (SqliteCommand countCmd = CreateCommand(connection, """
            SELECT COUNT(1)
            FROM TaskStageSpans
            WHERE TaskId = $taskId AND Status = $status;
            """))
        {
            countCmd.Parameters.AddWithValue("$taskId", taskId);
            countCmd.Parameters.AddWithValue("$status", (int)newStatus.Value);
            object? scalar = countCmd.ExecuteScalar();
            if (scalar is long count)
            {
                attempt = (int)count + 1;
            }
        }

        using SqliteCommand insertCmd = CreateCommand(connection, """
            INSERT INTO TaskStageSpans (TaskId, Status, StartedAtUtc, EndedAtUtc, Attempt, Note)
            VALUES ($taskId, $status, $startedAtUtc, NULL, $attempt, $note);
            """);
        insertCmd.Parameters.AddWithValue("$taskId", taskId);
        insertCmd.Parameters.AddWithValue("$status", (int)newStatus.Value);
        insertCmd.Parameters.AddWithValue("$startedAtUtc", timestamp);
        insertCmd.Parameters.AddWithValue("$attempt", attempt);
        insertCmd.Parameters.AddWithValue("$note", (object?)note ?? DBNull.Value);
        insertCmd.ExecuteNonQuery();
    }

    private void BackfillMissingStageSpans(SqliteConnection connection)
    {
        List<(long Id, Enum_TaskStatus Status, string CreatedAt, string UpdatedAt, string? CompletedAt)> missingTasks = [];
        using (SqliteCommand cmd = connection.CreateCommand())
        {
            cmd.CommandText = """
                SELECT t.Id, t.Status, t.CreatedAtUtc, t.UpdatedAtUtc, t.CompletedAtUtc
                FROM Tasks t
                WHERE NOT EXISTS (SELECT 1 FROM TaskStageSpans s WHERE s.TaskId = t.Id);
                """;
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                missingTasks.Add((
                    reader.GetInt64(0),
                    (Enum_TaskStatus)reader.GetInt32(1),
                    reader.GetString(2),
                    reader.GetString(3),
                    reader.IsDBNull(4) ? null : reader.GetString(4)));
            }
        }

        foreach (var item in missingTasks)
        {
            bool isTerminal = item.Status is Enum_TaskStatus.Done or Enum_TaskStatus.Cancelled;
            Enum_TaskStatus spanStatus = isTerminal ? Enum_TaskStatus.Running : item.Status;
            string? endedAt = isTerminal ? (item.CompletedAt ?? item.UpdatedAt) : null;

            using SqliteCommand insertCmd = connection.CreateCommand();
            insertCmd.CommandText = """
                INSERT INTO TaskStageSpans (TaskId, Status, StartedAtUtc, EndedAtUtc, Attempt, Note)
                VALUES ($taskId, $status, $startedAtUtc, $endedAtUtc, 1, '历史工单自动回填');
                """;
            insertCmd.Parameters.AddWithValue("$taskId", item.Id);
            insertCmd.Parameters.AddWithValue("$status", (int)spanStatus);
            insertCmd.Parameters.AddWithValue("$startedAtUtc", item.CreatedAt);
            insertCmd.Parameters.AddWithValue("$endedAtUtc", (object?)endedAt ?? DBNull.Value);
            insertCmd.ExecuteNonQuery();
        }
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

    private void ReplaceTaskTagsInternal(SqliteConnection connection, long taskId, IReadOnlyList<long> tagIds)
    {
        using (SqliteCommand deleteCommand = CreateCommand(connection, "DELETE FROM TaskTags WHERE TaskId = $taskId;"))
        {
            deleteCommand.Parameters.AddWithValue("$taskId", taskId);
            deleteCommand.ExecuteNonQuery();
        }

        foreach (long tagId in tagIds.Distinct())
        {
            using SqliteCommand insertCommand = CreateCommand(connection, """
                INSERT INTO TaskTags (TaskId, TagId)
                VALUES ($taskId, $tagId);
                """);
            insertCommand.Parameters.AddWithValue("$taskId", taskId);
            insertCommand.Parameters.AddWithValue("$tagId", tagId);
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

    private Dictionary<long, List<long>> LoadAllTaskTags(SqliteConnection connection)
    {
        Dictionary<long, List<long>> map = [];
        using SqliteCommand command = CreateCommand(connection, """
            SELECT TaskId, TagId
            FROM TaskTags
            ORDER BY TaskId ASC, TagId ASC;
            """);
        using SqliteDataReader reader = command.ExecuteReader();
        while (reader.Read())
        {
            long taskId = reader.GetInt64(0);
            long tagId = reader.GetInt64(1);
            if (!map.TryGetValue(taskId, out List<long>? list))
            {
                list = [];
                map[taskId] = list;
            }
            list.Add(tagId);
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

    private List<long> LoadTagIdsForTask(SqliteConnection connection, long taskId)
    {
        List<long> list = [];
        using SqliteCommand command = CreateCommand(connection, """
            SELECT TagId
            FROM TaskTags
            WHERE TaskId = $taskId
            ORDER BY TagId ASC;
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
        command.Parameters.AddWithValue("$parentTaskId", (object?)item.ParentTaskId ?? DBNull.Value);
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
        command.Parameters.AddWithValue("$deliveredBranchHash", (object?)item.DeliveredBranchHash ?? DBNull.Value);
        command.Parameters.AddWithValue("$baselineCommitHash", (object?)item.BaselineCommitHash ?? DBNull.Value);
        command.Parameters.AddWithValue("$autoCompleteOnIdlePush", item.AutoCompleteOnIdlePush ? 1 : 0);
        command.Parameters.AddWithValue("$lastError", (object?)item.LastError ?? DBNull.Value);
        command.Parameters.AddWithValue("$retryCount", item.RetryCount);
        command.Parameters.AddWithValue("$waitingSinceUtc", item.WaitingSinceUtc.HasValue ? item.WaitingSinceUtc.Value.ToString("O") : DBNull.Value);
        command.Parameters.AddWithValue("$waitTimeoutAtUtc", item.WaitTimeoutAtUtc.HasValue ? item.WaitTimeoutAtUtc.Value.ToString("O") : DBNull.Value);
        string? waitTargetsJson = item.WaitingForTaskIds.Count > 0 ? JsonSerializer.Serialize(item.WaitingForTaskIds) : null;
        command.Parameters.AddWithValue("$waitingForTaskIdsJson", (object?)waitTargetsJson ?? DBNull.Value);
        command.Parameters.AddWithValue("$waitMode", (int)item.WaitMode);
        command.Parameters.AddWithValue("$waitResumeStatus", item.WaitResumeStatus.HasValue ? (int)item.WaitResumeStatus.Value : DBNull.Value);
        command.Parameters.AddWithValue("$waitReason", (object?)item.WaitReason ?? DBNull.Value);
        command.Parameters.AddWithValue("$createdAtUtc", item.CreatedAtUtc.ToString("O"));
        command.Parameters.AddWithValue("$updatedAtUtc", item.UpdatedAtUtc.ToString("O"));
        command.Parameters.AddWithValue("$completedAtUtc", item.CompletedAtUtc.HasValue ? item.CompletedAtUtc.Value.ToString("O") : DBNull.Value);
        command.Parameters.AddWithValue("$scheduledTaskId", (object?)item.ScheduledTaskId ?? DBNull.Value);
        command.Parameters.AddWithValue("$isArchived", item.IsArchived ? 1 : 0);
        command.Parameters.AddWithValue("$archivedAtUtc", item.ArchivedAtUtc.HasValue ? item.ArchivedAtUtc.Value.ToString("O") : DBNull.Value);
        string? sessionIdsJson = item.SessionIds.Count > 0 ? JsonSerializer.Serialize(item.SessionIds) : null;
        command.Parameters.AddWithValue("$sessionIdsJson", (object?)sessionIdsJson ?? DBNull.Value);
        command.Parameters.AddWithValue("$lastMergeConflictBaseHash", (object?)item.LastMergeConflictBaseHash ?? DBNull.Value);
        command.Parameters.AddWithValue("$upstreamConflictRetryCount", item.UpstreamConflictRetryCount);
        command.Parameters.AddWithValue("$scheduledIssueKey", (object?)item.ScheduledIssueKey ?? DBNull.Value);
        command.Parameters.AddWithValue("$requireWalkthrough", item.RequireWalkthrough ? 1 : 0);
        command.Parameters.AddWithValue("$walkthroughDocPath", (object?)item.WalkthroughDocPath ?? DBNull.Value);
        string? contextRefsJson = item.ContextRefs.Count > 0 ? JsonSerializer.Serialize(item.ContextRefs) : null;
        command.Parameters.AddWithValue("$contextRefsJson", (object?)contextRefsJson ?? DBNull.Value);
        string? excludedScopesJson = item.ExcludedScopes.Count > 0 ? JsonSerializer.Serialize(item.ExcludedScopes) : null;
        command.Parameters.AddWithValue("$excludedScopesJson", (object?)excludedScopesJson ?? DBNull.Value);
        string? changedFilesJson = item.ChangedFiles.Count > 0 ? JsonSerializer.Serialize(item.ChangedFiles) : null;
        command.Parameters.AddWithValue("$changedFilesJson", (object?)changedFilesJson ?? DBNull.Value);
        string? allowedScopesJson = item.AllowedScopes.Count > 0 ? JsonSerializer.Serialize(item.AllowedScopes) : null;
        command.Parameters.AddWithValue("$allowedScopesJson", (object?)allowedScopesJson ?? DBNull.Value);
        command.Parameters.AddWithValue("$currentPlanVersion", item.CurrentPlanVersion);
        command.Parameters.AddWithValue("$currentPlanSha256", (object?)item.CurrentPlanSha256 ?? DBNull.Value);
        command.Parameters.AddWithValue("$currentScopeRevision", item.CurrentScopeRevision);
        command.Parameters.AddWithValue("$latestReviewVerdict", (int)item.LatestReviewVerdict);
        command.Parameters.AddWithValue("$latestReviewCandidateHash", (object?)item.LatestReviewCandidateHash ?? DBNull.Value);
        command.Parameters.AddWithValue("$modelSource", (object?)item.ModelSource ?? DBNull.Value);
        command.Parameters.AddWithValue("$workflowId", (object?)item.WorkflowId ?? DBNull.Value);
        command.Parameters.AddWithValue("$workflowRunId", (object?)item.WorkflowRunId ?? DBNull.Value);
        command.Parameters.AddWithValue("$waitKind", (int)item.WaitKind);
        string? sessionRecordsJson = item.SessionRecords.Count > 0
            ? JsonSerializer.Serialize(item.SessionRecords.Select(PersistedTaskSessionRecord.FromModel).ToList())
            : null;
        command.Parameters.AddWithValue("$sessionRecordsJson", (object?)sessionRecordsJson ?? DBNull.Value);
        string? workflowInputsJson = item.WorkflowInputs is { Count: > 0 } ? JsonSerializer.Serialize(item.WorkflowInputs) : null;
        command.Parameters.AddWithValue("$workflowInputsJson", (object?)workflowInputsJson ?? DBNull.Value);
        command.Parameters.AddWithValue("$baseBranchOverride", (object?)item.BaseBranchOverride ?? DBNull.Value);
        command.Parameters.AddWithValue("$sessionLaunchedReadOnly", item.SessionLaunchedReadOnly ? 1 : 0);
        command.Parameters.AddWithValue("$hasWorkflowRecipe", item.HasWorkflowRecipe ? 1 : 0);
        command.Parameters.AddWithValue("$compiledRecipeSha256", (object?)item.CompiledRecipeSha256 ?? DBNull.Value);
        command.Parameters.AddWithValue("$creatorSessionId", (object?)item.CreatorSessionId ?? DBNull.Value);
        command.Parameters.AddWithValue("$creatorAdapterName", (object?)item.CreatorAdapterName ?? DBNull.Value);
        command.Parameters.AddWithValue("$orchestratorTokenHash", (object?)item.OrchestratorTokenHash ?? DBNull.Value);
        command.Parameters.AddWithValue("$reopenCount", item.ReopenCount);
        command.Parameters.AddWithValue("$reopenReason", (object?)item.ReopenReason ?? DBNull.Value);
        command.Parameters.AddWithValue("$reopenResumeSessionId", (object?)item.ReopenResumeSessionId ?? DBNull.Value);
        string? prevMergedJson = item.PreviousMergedCommits.Count > 0 ? JsonSerializer.Serialize(item.PreviousMergedCommits) : null;
        command.Parameters.AddWithValue("$previousMergedCommitsJson", (object?)prevMergedJson ?? DBNull.Value);
        command.Parameters.AddWithValue("$reviewTimeoutSeconds", (object?)item.ReviewTimeoutSeconds ?? DBNull.Value);
    }

    private TaskItem ReadTaskItem(SqliteDataReader reader)
    {
        long taskId = reader.GetInt64(0);
        List<long> waitingForIds = [];
        if (!reader.IsDBNull(27))
        {
            try
            {
                waitingForIds = JsonSerializer.Deserialize<List<long>>(reader.GetString(27)) ?? [];
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "工单 #{TaskId} 的 WaitingForTaskIdsJson 解析失败，已回退为空列表。", taskId);
                waitingForIds = [];
            }
        }

        string? sessionId = reader.IsDBNull(12) ? null : reader.GetString(12);
        List<string> sessionIds = [];
        if (!reader.IsDBNull(37))
        {
            try
            {
                List<string>? parsed = JsonSerializer.Deserialize<List<string>>(reader.GetString(37));
                if (parsed is not null)
                {
                    foreach (string raw in parsed)
                    {
                        string trimmed = raw.Trim();
                        if (!string.IsNullOrWhiteSpace(trimmed) &&
                            !sessionIds.Contains(trimmed, StringComparer.OrdinalIgnoreCase))
                        {
                            sessionIds.Add(trimmed);
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "工单 #{TaskId} 的 SessionIdsJson 解析失败，已回退为空列表。", taskId);
                sessionIds = [];
            }
        }

        if (!string.IsNullOrWhiteSpace(sessionId) &&
            !sessionIds.Contains(sessionId.Trim(), StringComparer.OrdinalIgnoreCase))
        {
            sessionIds.Add(sessionId.Trim());
        }

        bool scopeCorrupted = false;
        List<string>? scopeCorruptionErrors = null;
        List<string> excludedScopes = ReadScopeListJson(reader, 44, taskId, "ExcludedScopesJson", ref scopeCorrupted, ref scopeCorruptionErrors);
        List<string> allowedScopes = ReadScopeListJson(reader, 46, taskId, "AllowedScopesJson", ref scopeCorrupted, ref scopeCorruptionErrors);

        return new TaskItem
        {
            Id = taskId,
            ParentTaskId = reader.IsDBNull(1) ? null : reader.GetInt64(1),
            Title = reader.GetString(2),
            Description = reader.GetString(3),
            Priority = reader.GetInt32(4),
            ExecutionMode = (Enum_ExecutionMode)reader.GetInt32(5),
            DispatchMode = (Enum_SessionDispatchMode)reader.GetInt32(6),
            Status = (Enum_TaskStatus)reader.GetInt32(7),
            AutoMerge = reader.GetInt32(8) != 0,
            AdapterName = reader.GetString(9),
            Model = reader.GetString(10),
            VerifyPreset = reader.GetString(11),
            SessionId = sessionId,
            SessionTitle = reader.IsDBNull(13) ? null : reader.GetString(13),
            SessionIds = sessionIds,
            BranchName = reader.IsDBNull(14) ? null : reader.GetString(14),
            WorktreePath = reader.IsDBNull(15) ? null : reader.GetString(15),
            PlanSummary = reader.IsDBNull(16) ? null : reader.GetString(16),
            PlanDocPath = reader.IsDBNull(17) ? null : reader.GetString(17),
            CompletionSummary = reader.IsDBNull(18) ? null : reader.GetString(18),
            MergedCommitHash = reader.IsDBNull(19) ? null : reader.GetString(19),
            DeliveredBranchHash = reader.IsDBNull(20) ? null : reader.GetString(20),
            BaselineCommitHash = reader.IsDBNull(21) ? null : reader.GetString(21),
            AutoCompleteOnIdlePush = reader.GetInt32(22) != 0,
            LastError = reader.IsDBNull(23) ? null : reader.GetString(23),
            RetryCount = reader.GetInt32(24),
            WaitingSinceUtc = reader.IsDBNull(25) ? null : DateTimeOffset.Parse(reader.GetString(25)),
            WaitTimeoutAtUtc = reader.IsDBNull(26) ? null : DateTimeOffset.Parse(reader.GetString(26)),
            WaitingForTaskIds = waitingForIds,
            WaitMode = (Enum_WaitMode)reader.GetInt32(28),
            WaitResumeStatus = reader.IsDBNull(29) ? null : (Enum_TaskStatus)reader.GetInt32(29),
            WaitReason = reader.IsDBNull(30) ? null : reader.GetString(30),
            CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(31)),
            UpdatedAtUtc = DateTimeOffset.Parse(reader.GetString(32)),
            CompletedAtUtc = reader.IsDBNull(33) ? null : DateTimeOffset.Parse(reader.GetString(33)),
            ScheduledTaskId = reader.IsDBNull(34) ? null : reader.GetInt64(34),
            IsArchived = reader.GetInt32(35) != 0,
            ArchivedAtUtc = reader.IsDBNull(36) ? null : DateTimeOffset.Parse(reader.GetString(36)),
            LastMergeConflictBaseHash = reader.IsDBNull(38) ? null : reader.GetString(38),
            UpstreamConflictRetryCount = reader.GetInt32(39),
            ScheduledIssueKey = reader.IsDBNull(40) ? null : reader.GetString(40),
            RequireWalkthrough = reader.GetInt32(41) != 0,
            WalkthroughDocPath = reader.IsDBNull(42) ? null : reader.GetString(42),
            ContextRefs = ReadStringListJson(reader, 43, taskId, "ContextRefsJson"),
            ExcludedScopes = excludedScopes,
            ChangedFiles = ReadStringListJson(reader, 45, taskId, "ChangedFilesJson"),
            AllowedScopes = allowedScopes,
            ScopeConfigCorrupted = scopeCorrupted,
            ScopeCorruptionError = scopeCorruptionErrors is { Count: > 0 } ? string.Join("；", scopeCorruptionErrors) : null,
            CurrentPlanVersion = reader.GetInt32(47),
            CurrentPlanSha256 = reader.IsDBNull(48) ? null : reader.GetString(48),
            CurrentScopeRevision = reader.GetInt32(49),
            LatestReviewVerdict = (Enum_ReviewVerdict)reader.GetInt32(50),
            LatestReviewCandidateHash = reader.IsDBNull(51) ? null : reader.GetString(51),
            ModelSource = reader.IsDBNull(52) ? null : reader.GetString(52),
            WorkflowId = reader.IsDBNull(53) ? null : reader.GetString(53),
            WorkflowRunId = reader.IsDBNull(54) ? null : reader.GetString(54),
            WaitKind = reader.IsDBNull(55) ? Enum_WaitKind.None : (Enum_WaitKind)reader.GetInt32(55),
            SessionRecords = ReadSessionRecordsJson(reader, 56, taskId),
            WorkflowInputs = ReadStringDictionaryJson(reader, 57, taskId, _logger),
            BaseBranchOverride = reader.IsDBNull(58) ? null : reader.GetString(58),
            SessionLaunchedReadOnly = !reader.IsDBNull(59) && reader.GetInt32(59) != 0,
            Revision = reader.IsDBNull(60) ? 1L : Math.Max(1L, reader.GetInt64(60)),
            HasWorkflowRecipe = !reader.IsDBNull(61) && reader.GetInt32(61) != 0,
            CompiledRecipeSha256 = reader.IsDBNull(62) ? null : reader.GetString(62),
            CreatorSessionId = reader.IsDBNull(63) ? null : reader.GetString(63),
            CreatorAdapterName = reader.IsDBNull(64) ? null : reader.GetString(64),
            OrchestratorTokenHash = reader.IsDBNull(65) ? null : reader.GetString(65),
            ReopenCount = reader.IsDBNull(66) ? 0 : reader.GetInt32(66),
            ReopenReason = reader.IsDBNull(67) ? null : reader.GetString(67),
            ReopenResumeSessionId = reader.IsDBNull(68) ? null : reader.GetString(68),
            PreviousMergedCommits = ReadStringListJson(reader, 69, taskId, "PreviousMergedCommitsJson"),
            ReviewTimeoutSeconds = reader.IsDBNull(70) ? null : reader.GetInt32(70)
        };
    }

    internal static Dictionary<string, string>? ReadStringDictionaryJson(
        SqliteDataReader reader,
        int ordinal,
        long taskId = 0,
        ILogger? logger = null)
    {
        if (reader.IsDBNull(ordinal))
        {
            return null;
        }

        try
        {
            Dictionary<string, string>? parsed = JsonSerializer.Deserialize<Dictionary<string, string>>(reader.GetString(ordinal));
            return parsed is { Count: > 0 } ? new Dictionary<string, string>(parsed, StringComparer.Ordinal) : null;
        }
        catch (Exception ex)
        {
            logger?.LogWarning(ex, "工单 #{TaskId} 的 WorkflowInputsJson 解析失败，已回退为空字典。", taskId);
            return null;
        }
    }

    private sealed record PersistedTaskSessionRecord(
        string SessionId,
        string AdapterName,
        string Model,
        string? StepId = null,
        DateTimeOffset CreatedAtUtc = default,
        string? Purpose = null,
        bool IsReadOnly = false,
        string? OrchestratorTokenHash = null)
    {
        public static PersistedTaskSessionRecord FromModel(TaskSessionRecord r) =>
            new(r.SessionId, r.AdapterName, r.Model, r.StepId, r.CreatedAtUtc, r.Purpose, r.IsReadOnly, r.OrchestratorTokenHash);

        public TaskSessionRecord ToModel() =>
            new(SessionId, AdapterName, Model, StepId, CreatedAtUtc, Purpose, IsReadOnly, OrchestratorTokenHash);
    }

    private List<TaskSessionRecord> ReadSessionRecordsJson(SqliteDataReader reader, int ordinal, long taskId)
    {
        if (reader.IsDBNull(ordinal))
        {
            return [];
        }

        try
        {
            List<PersistedTaskSessionRecord>? parsed = JsonSerializer.Deserialize<List<PersistedTaskSessionRecord>>(reader.GetString(ordinal));
            if (parsed is null || parsed.Count == 0)
            {
                return [];
            }

            List<TaskSessionRecord> result = new(parsed.Count);
            foreach (PersistedTaskSessionRecord item in parsed)
            {
                if (!string.IsNullOrWhiteSpace(item.SessionId))
                {
                    result.Add(item.ToModel());
                }
            }
            return result;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "工单 #{TaskId} 的 SessionRecordsJson 解析失败，已回退为空列表。", taskId);
            return [];
        }
    }

    private List<string> ReadScopeListJson(
        SqliteDataReader reader,
        int ordinal,
        long taskId,
        string fieldName,
        ref bool scopeCorrupted,
        ref List<string>? corruptionErrors)
    {
        if (reader.IsDBNull(ordinal))
        {
            return [];
        }

        try
        {
            List<string>? parsed = JsonSerializer.Deserialize<List<string>>(reader.GetString(ordinal));
            if (parsed is null || parsed.Count == 0)
            {
                return [];
            }

            List<string> result = new(parsed.Count);
            foreach (string raw in parsed)
            {
                if (raw is null)
                {
                    continue;
                }

                string trimmed = raw.Trim();
                if (!string.IsNullOrWhiteSpace(trimmed))
                {
                    result.Add(trimmed);
                }
            }
            return result;
        }
        catch (Exception ex)
        {
            scopeCorrupted = true;
            corruptionErrors ??= [];
            corruptionErrors.Add($"{fieldName} JSON 损坏：{ex.Message}");
            _logger.LogError(
                ex,
                "工单 #{TaskId} 的安全范围字段 {FieldName} JSON 损坏，已标记 ScopeConfigCorrupted=true 以在派发/续跑/交付门禁 Fail-Closed 阻断。",
                taskId,
                fieldName);
            return [];
        }
    }

    private List<string> ReadStringListJson(SqliteDataReader reader, int ordinal, long taskId, string fieldName)
    {
        if (reader.IsDBNull(ordinal))
        {
            return [];
        }

        try
        {
            List<string>? parsed = JsonSerializer.Deserialize<List<string>>(reader.GetString(ordinal));
            if (parsed is null || parsed.Count == 0)
            {
                return [];
            }

            List<string> result = new(parsed.Count);
            foreach (string raw in parsed)
            {
                if (raw is null)
                {
                    continue;
                }

                string trimmed = raw.Trim();
                if (!string.IsNullOrWhiteSpace(trimmed))
                {
                    result.Add(trimmed);
                }
            }
            return result;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "工单 #{TaskId} 的 {FieldName} JSON 解析失败，已回退为空列表。", taskId, fieldName);
            return [];
        }
    }

    public SqliteCompactionResult RunMaintenanceCompaction(
        double minFreelistRatio = 0.20,
        int maxIncrementalPages = 2000)
    {
        double clampedRatio = Math.Clamp(minFreelistRatio, 0.0, 1.0);
        int clampedPages = Math.Max(1, maxIncrementalPages);

        lock (_syncRoot)
        {
            if (_activeTransaction is not null)
            {
                return new SqliteCompactionResult(
                    Compacted: false,
                    SkippedReason: "active_transaction_in_progress",
                    Mode: "none",
                    PagesBefore: 0,
                    PagesAfter: 0,
                    FreelistBefore: 0,
                    FreelistAfter: 0,
                    ReclaimedBytes: 0);
            }

            using SqliteConnection connection = SqliteConnectionHelper.Open(_connectionString);
            long pageSize = ExecuteScalarInt64(connection, "PRAGMA page_size;");
            long pagesBefore = ExecuteScalarInt64(connection, "PRAGMA page_count;");
            long freelistBefore = ExecuteScalarInt64(connection, "PRAGMA freelist_count;");
            long autoVacuum = ExecuteScalarInt64(connection, "PRAGMA auto_vacuum;");

            if (pagesBefore <= 0 || freelistBefore <= 0)
            {
                return new SqliteCompactionResult(false, "no_freelist_pages", "none", pagesBefore, pagesBefore, freelistBefore, freelistBefore, 0);
            }

            double ratio = (double)freelistBefore / pagesBefore;
            if (ratio < clampedRatio)
            {
                return new SqliteCompactionResult(false, $"freelist_ratio_below_threshold:{ratio:F3}", "none", pagesBefore, pagesBefore, freelistBefore, freelistBefore, 0);
            }

            try
            {
                using (SqliteCommand checkpointCmd = connection.CreateCommand())
                {
                    checkpointCmd.CommandText = "PRAGMA wal_checkpoint(TRUNCATE);";
                    checkpointCmd.ExecuteNonQuery();
                }

                string mode;
                if (autoVacuum == 2)
                {
                    mode = "incremental_vacuum";
                    using SqliteCommand vacuumCmd = connection.CreateCommand();
                    vacuumCmd.CommandText = $"PRAGMA incremental_vacuum({clampedPages});";
                    vacuumCmd.ExecuteNonQuery();
                }
                else
                {
                    mode = "vacuum";
                    using SqliteCommand vacuumCmd = connection.CreateCommand();
                    vacuumCmd.CommandText = "VACUUM;";
                    vacuumCmd.ExecuteNonQuery();
                }

                using (SqliteCommand checkpointAfterCmd = connection.CreateCommand())
                {
                    checkpointAfterCmd.CommandText = "PRAGMA wal_checkpoint(TRUNCATE);";
                    checkpointAfterCmd.ExecuteNonQuery();
                }

                long pagesAfter = ExecuteScalarInt64(connection, "PRAGMA page_count;");
                long freelistAfter = ExecuteScalarInt64(connection, "PRAGMA freelist_count;");
                long reclaimedPages = Math.Max(0, pagesBefore - pagesAfter);
                long reclaimedBytes = reclaimedPages * Math.Max(0, pageSize);

                return new SqliteCompactionResult(
                    Compacted: true,
                    SkippedReason: null,
                    Mode: mode,
                    PagesBefore: pagesBefore,
                    PagesAfter: pagesAfter,
                    FreelistBefore: freelistBefore,
                    FreelistAfter: freelistAfter,
                    ReclaimedBytes: reclaimedBytes);
            }
            catch (SqliteException ex) when (ex.SqliteErrorCode is 5 or 6)
            {
                return new SqliteCompactionResult(false, "database_busy", "none", pagesBefore, pagesBefore, freelistBefore, freelistBefore, 0);
            }
        }
    }

    private static long ExecuteScalarInt64(SqliteConnection connection, string sql)
    {
        using SqliteCommand cmd = connection.CreateCommand();
        cmd.CommandText = sql;
        object? raw = cmd.ExecuteScalar();
        return raw is null or DBNull ? 0L : Convert.ToInt64(raw);
    }
}

public sealed record SqliteCompactionResult(
    bool Compacted,
    string? SkippedReason,
    string Mode,
    long PagesBefore,
    long PagesAfter,
    long FreelistBefore,
    long FreelistAfter,
    long ReclaimedBytes);
