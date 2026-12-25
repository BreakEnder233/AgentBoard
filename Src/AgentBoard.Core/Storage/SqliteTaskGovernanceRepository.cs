using System.IO.Compression;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Vcs;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Core.Storage;

/// <summary>
/// 治理过程账本 SQLite 仓储：共享 <see cref="ISqliteTransactionScope"/>，确保与 Tasks 主表同库同事务原子提交，杜绝 SQLITE_BUSY 自锁。
/// </summary>
public sealed class SqliteTaskGovernanceRepository : ITaskGovernanceRepository
{
    internal const string MANIFEST_BLOB_PREFIX = "blob:";
    internal const int MANIFEST_DEDUP_MIN_BYTES = 256;

    private readonly ISqliteTransactionScope _scope;
    private readonly ILogger _logger;
    private volatile bool _scopeRevisionColumnsEnsured;

    public SqliteTaskGovernanceRepository(ISqliteTransactionScope scope, ILogger? logger = null)
    {
        _scope = scope;
        _logger = logger ?? NullLogger<SqliteTaskGovernanceRepository>.Instance;
    }

    public SqliteTaskGovernanceRepository(string databasePath, ILogger? logger = null)
    {
        _logger = logger ?? NullLogger<SqliteTaskGovernanceRepository>.Instance;
        SqliteTaskRepository repo = new(databasePath, logger);
        repo.Initialize();
        _scope = repo;
    }

    private void EnsureScopeRevisionColumns(SqliteConnection conn, SqliteTransaction? tx)
    {
        if (_scopeRevisionColumnsEnsured)
        {
            return;
        }

        SqliteConnectionHelper.EnsureColumnExists(
            conn,
            "TaskScopeRevisions",
            "IsExcludedOverride",
            "INTEGER NOT NULL DEFAULT 0",
            tx);
        _scopeRevisionColumnsEnsured = true;
    }

    public long InsertPlanVersion(TaskPlanVersion version)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                INSERT INTO TaskPlanVersions (TaskId, Version, PlanDocPath, Sha256, Summary, ProposedScopesJson, SubmittedBySessionId, CreatedAtUtc)
                VALUES ($taskId, $version, $planDocPath, $sha256, $summary, $proposedScopesJson, $submittedBySessionId, $createdAtUtc);
                SELECT last_insert_rowid();
                """);
            cmd.Parameters.AddWithValue("$taskId", version.TaskId);
            cmd.Parameters.AddWithValue("$version", version.Version);
            cmd.Parameters.AddWithValue("$planDocPath", (object?)version.PlanDocPath ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$sha256", version.Sha256);
            cmd.Parameters.AddWithValue("$summary", version.Summary);
            cmd.Parameters.AddWithValue("$proposedScopesJson", version.ProposedScopes.Count > 0 ? JsonSerializer.Serialize(version.ProposedScopes, BoardJsonOptions.McpCompact) : DBNull.Value);
            cmd.Parameters.AddWithValue("$submittedBySessionId", (object?)version.SubmittedBySessionId ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$createdAtUtc", version.CreatedAtUtc.ToString("O"));
            long id = (long)(cmd.ExecuteScalar() ?? throw new InvalidOperationException("插入方案版本失败。"));
            version.Id = id;
            return id;
        });
    }

    public IReadOnlyList<TaskPlanVersion> GetPlanVersions(long taskId)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            List<TaskPlanVersion> list = [];
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT Id, TaskId, Version, PlanDocPath, Sha256, Summary, ProposedScopesJson, SubmittedBySessionId, CreatedAtUtc
                FROM TaskPlanVersions
                WHERE TaskId = $taskId
                ORDER BY Version DESC, Id DESC;
                """);
            cmd.Parameters.AddWithValue("$taskId", taskId);
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadPlanVersion(reader));
            }
            return list;
        });
    }

    public TaskPlanVersion? GetLatestPlanVersion(long taskId)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT Id, TaskId, Version, PlanDocPath, Sha256, Summary, ProposedScopesJson, SubmittedBySessionId, CreatedAtUtc
                FROM TaskPlanVersions
                WHERE TaskId = $taskId
                ORDER BY Version DESC, Id DESC
                LIMIT 1;
                """);
            cmd.Parameters.AddWithValue("$taskId", taskId);
            using SqliteDataReader reader = cmd.ExecuteReader();
            return reader.Read() ? ReadPlanVersion(reader) : null;
        });
    }

    public long InsertScopeRevision(TaskScopeRevision revision)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            EnsureScopeRevisionColumns(conn, tx);
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                INSERT INTO TaskScopeRevisions (TaskId, Revision, PlanVersionId, AddedPathsJson, CumulativePathsJson, ApprovedBy, ApprovalSource, ApprovalText, Reason, Status, IsExcludedOverride, CreatedAtUtc)
                VALUES ($taskId, $revision, $planVersionId, $addedPathsJson, $cumulativePathsJson, $approvedBy, $approvalSource, $approvalText, $reason, $status, $isExcludedOverride, $createdAtUtc);
                SELECT last_insert_rowid();
                """);
            cmd.Parameters.AddWithValue("$taskId", revision.TaskId);
            cmd.Parameters.AddWithValue("$revision", revision.Revision);
            cmd.Parameters.AddWithValue("$planVersionId", (object?)revision.PlanVersionId ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$addedPathsJson", JsonSerializer.Serialize(revision.AddedPaths, BoardJsonOptions.McpCompact));
            cmd.Parameters.AddWithValue("$cumulativePathsJson", JsonSerializer.Serialize(revision.CumulativePaths, BoardJsonOptions.McpCompact));
            cmd.Parameters.AddWithValue("$approvedBy", revision.ApprovedBy);
            cmd.Parameters.AddWithValue("$approvalSource", revision.ApprovalSource);
            cmd.Parameters.AddWithValue("$approvalText", (object?)revision.ApprovalText ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$reason", (object?)revision.Reason ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$status", (int)revision.Status);
            cmd.Parameters.AddWithValue("$isExcludedOverride", revision.IsExcludedOverride ? 1 : 0);
            cmd.Parameters.AddWithValue("$createdAtUtc", revision.CreatedAtUtc.ToString("O"));
            long id = (long)(cmd.ExecuteScalar() ?? throw new InvalidOperationException("插入范围修订失败。"));
            revision.Id = id;
            return id;
        });
    }

    public void UpdateScopeRevision(TaskScopeRevision revision)
    {
        _scope.ExecuteWithConnection((conn, tx) =>
        {
            EnsureScopeRevisionColumns(conn, tx);
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                UPDATE TaskScopeRevisions SET
                    Revision = $revision,
                    AddedPathsJson = $addedPathsJson,
                    CumulativePathsJson = $cumulativePathsJson,
                    ApprovedBy = $approvedBy,
                    ApprovalSource = $approvalSource,
                    ApprovalText = $approvalText,
                    Reason = $reason,
                    Status = $status,
                    IsExcludedOverride = $isExcludedOverride
                WHERE Id = $id;
                """);
            cmd.Parameters.AddWithValue("$id", revision.Id);
            cmd.Parameters.AddWithValue("$revision", revision.Revision);
            cmd.Parameters.AddWithValue("$addedPathsJson", JsonSerializer.Serialize(revision.AddedPaths, BoardJsonOptions.McpCompact));
            cmd.Parameters.AddWithValue("$cumulativePathsJson", JsonSerializer.Serialize(revision.CumulativePaths, BoardJsonOptions.McpCompact));
            cmd.Parameters.AddWithValue("$approvedBy", revision.ApprovedBy);
            cmd.Parameters.AddWithValue("$approvalSource", revision.ApprovalSource);
            cmd.Parameters.AddWithValue("$approvalText", (object?)revision.ApprovalText ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$reason", (object?)revision.Reason ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$status", (int)revision.Status);
            cmd.Parameters.AddWithValue("$isExcludedOverride", revision.IsExcludedOverride ? 1 : 0);
            cmd.ExecuteNonQuery();
            return 0;
        });
    }

    public IReadOnlyList<TaskScopeRevision> GetScopeRevisions(long taskId)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            EnsureScopeRevisionColumns(conn, tx);
            List<TaskScopeRevision> list = [];
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT Id, TaskId, Revision, PlanVersionId, AddedPathsJson, CumulativePathsJson, ApprovedBy, ApprovalSource, ApprovalText, Reason, Status, CreatedAtUtc, IsExcludedOverride
                FROM TaskScopeRevisions
                WHERE TaskId = $taskId
                ORDER BY Id ASC;
                """);
            cmd.Parameters.AddWithValue("$taskId", taskId);
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadScopeRevision(reader));
            }
            return list;
        });
    }

    public IReadOnlyDictionary<long, int> GetPendingExpandCountsByTask()
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            Dictionary<long, int> map = [];
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT TaskId, COUNT(1)
                FROM TaskScopeRevisions
                WHERE Status = $pendingStatus
                GROUP BY TaskId;
                """);
            cmd.Parameters.AddWithValue("$pendingStatus", (int)Enum_ScopeRevisionStatus.Pending);
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                map[reader.GetInt64(0)] = reader.GetInt32(1);
            }
            return map;
        });
    }

    public long InsertReview(TaskReviewRecord review)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            object candidateFilesPayload = review.CandidateFiles.Count > 0
                ? SerializeManifestPayload(conn, tx, review.CandidateFiles, review.ReviewedAtUtc)
                : DBNull.Value;

            using SqliteCommand cmd = CreateCommand(conn, tx, """
                INSERT INTO TaskReviews (TaskId, ScopeRevision, BaseRef, CandidateFingerprint, CandidateFilesJson, PlanSha256, Verdict, ReportPath, ReportSha256, Reviewer, ReviewerRole, FindingsJson, ReviewedAtUtc)
                VALUES ($taskId, $scopeRevision, $baseRef, $candidateFingerprint, $candidateFilesJson, $planSha256, $verdict, $reportPath, $reportSha256, $reviewer, $reviewerRole, $findingsJson, $reviewedAtUtc);
                SELECT last_insert_rowid();
                """);
            cmd.Parameters.AddWithValue("$taskId", review.TaskId);
            cmd.Parameters.AddWithValue("$scopeRevision", review.ScopeRevision);
            cmd.Parameters.AddWithValue("$baseRef", (object?)review.BaseRef ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$candidateFingerprint", review.CandidateFingerprint);
            cmd.Parameters.AddWithValue("$candidateFilesJson", candidateFilesPayload);
            cmd.Parameters.AddWithValue("$planSha256", (object?)review.PlanSha256 ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$verdict", (int)review.Verdict);
            cmd.Parameters.AddWithValue("$reportPath", (object?)review.ReportPath ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$reportSha256", (object?)review.ReportSha256 ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$reviewer", review.Reviewer);
            cmd.Parameters.AddWithValue("$reviewerRole", review.ReviewerRole);
            cmd.Parameters.AddWithValue("$findingsJson", review.Findings.Count > 0 ? JsonSerializer.Serialize(review.Findings, BoardJsonOptions.McpCompact) : DBNull.Value);
            cmd.Parameters.AddWithValue("$reviewedAtUtc", review.ReviewedAtUtc.ToString("O"));
            long id = (long)(cmd.ExecuteScalar() ?? throw new InvalidOperationException("插入评审记录失败。"));
            review.Id = id;
            return id;
        });
    }

    public IReadOnlyList<TaskReviewRecord> GetReviews(long taskId)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            List<(TaskReviewRecord Record, string? RawCandidateFiles)> rawRows = [];
            using (SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT Id, TaskId, ScopeRevision, BaseRef, CandidateFingerprint, CandidateFilesJson, PlanSha256, Verdict, ReportPath, ReportSha256, Reviewer, ReviewerRole, FindingsJson, ReviewedAtUtc
                FROM TaskReviews
                WHERE TaskId = $taskId
                ORDER BY Id DESC;
                """))
            {
                cmd.Parameters.AddWithValue("$taskId", taskId);
                using SqliteDataReader reader = cmd.ExecuteReader();
                while (reader.Read())
                {
                    rawRows.Add(ReadReviewRaw(reader));
                }
            }

            Dictionary<string, string> blobCache = new(StringComparer.OrdinalIgnoreCase);
            List<TaskReviewRecord> list = new(rawRows.Count);
            foreach ((TaskReviewRecord rec, string? rawCandidateFiles) in rawRows)
            {
                string? json = ResolveManifestJson(conn, tx, rawCandidateFiles, blobCache);
                rec.CandidateFiles = ParseFileMap(json);
                list.Add(rec);
            }
            return list;
        });
    }

    public TaskReviewRecord? GetLatestReview(long taskId)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            (TaskReviewRecord Record, string? RawCandidateFiles)? row = null;
            using (SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT Id, TaskId, ScopeRevision, BaseRef, CandidateFingerprint, CandidateFilesJson, PlanSha256, Verdict, ReportPath, ReportSha256, Reviewer, ReviewerRole, FindingsJson, ReviewedAtUtc
                FROM TaskReviews
                WHERE TaskId = $taskId
                ORDER BY Id DESC
                LIMIT 1;
                """))
            {
                cmd.Parameters.AddWithValue("$taskId", taskId);
                using SqliteDataReader reader = cmd.ExecuteReader();
                if (reader.Read())
                {
                    row = ReadReviewRaw(reader);
                }
            }

            if (row is null)
            {
                return null;
            }

            Dictionary<string, string> blobCache = new(StringComparer.OrdinalIgnoreCase);
            string? json = ResolveManifestJson(conn, tx, row.Value.RawCandidateFiles, blobCache);
            row.Value.Record.CandidateFiles = ParseFileMap(json);
            return row.Value.Record;
        });
    }

    public long InsertDeliveredChangeSet(TaskDeliveredChangeSet changeSet)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            string filesPayload = SerializeManifestPayload(conn, tx, changeSet.Files, changeSet.DeliveredAtUtc);
            object submittedPayload = changeSet.SubmittedFiles.Count > 0
                ? SerializeManifestPayload(conn, tx, changeSet.SubmittedFiles, changeSet.DeliveredAtUtc)
                : DBNull.Value;
            object autoMergedPayload = changeSet.AutoMergedFiles.Count > 0
                ? SerializeManifestPayload(conn, tx, changeSet.AutoMergedFiles, changeSet.DeliveredAtUtc)
                : DBNull.Value;

            using SqliteCommand cmd = CreateCommand(conn, tx, """
                INSERT INTO TaskDeliveredChangeSets (TaskId, VcsKind, BaselineId, DeliveredRef, TreeOrManifestHash, FilesJson, SubmittedFilesJson, AutoMergedFilesJson, ByteVerified, VerificationNote, DeliveredAtUtc)
                VALUES ($taskId, $vcsKind, $baselineId, $deliveredRef, $treeOrManifestHash, $filesJson, $submittedFilesJson, $autoMergedFilesJson, $byteVerified, $verificationNote, $deliveredAtUtc);
                SELECT last_insert_rowid();
                """);
            cmd.Parameters.AddWithValue("$taskId", changeSet.TaskId);
            cmd.Parameters.AddWithValue("$vcsKind", (int)changeSet.VcsKind);
            cmd.Parameters.AddWithValue("$baselineId", (object?)changeSet.BaselineId ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$deliveredRef", changeSet.DeliveredRef);
            cmd.Parameters.AddWithValue("$treeOrManifestHash", changeSet.TreeOrManifestHash);
            cmd.Parameters.AddWithValue("$filesJson", filesPayload);
            cmd.Parameters.AddWithValue("$submittedFilesJson", submittedPayload);
            cmd.Parameters.AddWithValue("$autoMergedFilesJson", autoMergedPayload);
            cmd.Parameters.AddWithValue("$byteVerified", changeSet.ByteVerified ? 1 : 0);
            cmd.Parameters.AddWithValue("$verificationNote", (object?)changeSet.VerificationNote ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$deliveredAtUtc", changeSet.DeliveredAtUtc.ToString("O"));
            long id = (long)(cmd.ExecuteScalar() ?? throw new InvalidOperationException("插入交付变更集失败。"));
            changeSet.Id = id;
            return id;
        });
    }

    public IReadOnlyList<TaskDeliveredChangeSet> GetDeliveredChangeSets(long taskId)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            List<(TaskDeliveredChangeSet Record, string? RawFiles, string? RawSubmitted, string? RawAutoMerged)> rawRows = [];
            using (SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT Id, TaskId, VcsKind, BaselineId, DeliveredRef, TreeOrManifestHash, FilesJson, SubmittedFilesJson, AutoMergedFilesJson, ByteVerified, VerificationNote, DeliveredAtUtc
                FROM TaskDeliveredChangeSets
                WHERE TaskId = $taskId
                ORDER BY Id DESC;
                """))
            {
                cmd.Parameters.AddWithValue("$taskId", taskId);
                using SqliteDataReader reader = cmd.ExecuteReader();
                while (reader.Read())
                {
                    rawRows.Add(ReadDeliveredChangeSetRaw(reader));
                }
            }

            Dictionary<string, string> blobCache = new(StringComparer.OrdinalIgnoreCase);
            List<TaskDeliveredChangeSet> list = new(rawRows.Count);
            foreach ((TaskDeliveredChangeSet rec, string? rawFiles, string? rawSubmitted, string? rawAutoMerged) in rawRows)
            {
                rec.Files = ParseFileMap(ResolveManifestJson(conn, tx, rawFiles, blobCache));
                rec.SubmittedFiles = ParseFileMap(ResolveManifestJson(conn, tx, rawSubmitted, blobCache));
                rec.AutoMergedFiles = ParseStringList(ResolveManifestJson(conn, tx, rawAutoMerged, blobCache));
                list.Add(rec);
            }
            return list;
        });
    }

    public TaskDeliveredChangeSet? GetLatestDeliveredChangeSet(long taskId)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            (TaskDeliveredChangeSet Record, string? RawFiles, string? RawSubmitted, string? RawAutoMerged)? row = null;
            using (SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT Id, TaskId, VcsKind, BaselineId, DeliveredRef, TreeOrManifestHash, FilesJson, SubmittedFilesJson, AutoMergedFilesJson, ByteVerified, VerificationNote, DeliveredAtUtc
                FROM TaskDeliveredChangeSets
                WHERE TaskId = $taskId
                ORDER BY Id DESC
                LIMIT 1;
                """))
            {
                cmd.Parameters.AddWithValue("$taskId", taskId);
                using SqliteDataReader reader = cmd.ExecuteReader();
                if (reader.Read())
                {
                    row = ReadDeliveredChangeSetRaw(reader);
                }
            }

            if (row is null)
            {
                return null;
            }

            Dictionary<string, string> blobCache = new(StringComparer.OrdinalIgnoreCase);
            TaskDeliveredChangeSet rec = row.Value.Record;
            rec.Files = ParseFileMap(ResolveManifestJson(conn, tx, row.Value.RawFiles, blobCache));
            rec.SubmittedFiles = ParseFileMap(ResolveManifestJson(conn, tx, row.Value.RawSubmitted, blobCache));
            rec.AutoMergedFiles = ParseStringList(ResolveManifestJson(conn, tx, row.Value.RawAutoMerged, blobCache));
            return rec;
        });
    }

    public long InsertOrUpdateRound(TaskRoundRecord round)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            object submittedFilesPayload = round.SubmittedCandidateFiles.Count > 0
                ? SerializeManifestPayload(conn, tx, round.SubmittedCandidateFiles, round.OpenedAtUtc)
                : DBNull.Value;

            if (round.Id > 0)
            {
                using SqliteCommand updateCmd = CreateCommand(conn, tx, """
                    UPDATE TaskRoundRecords SET
                        TriggerEvent = $triggerEvent,
                        PlanVersion = $planVersion,
                        ScopeRevision = $scopeRevision,
                        CandidateFingerprint = $candidateFingerprint,
                        SubmittedBaselineId = $submittedBaselineId,
                        SubmittedCandidateFilesJson = $submittedCandidateFilesJson,
                        OutOfScopeCount = $outOfScopeCount,
                        ReviewVerdict = $reviewVerdict,
                        TestRunId = $testRunId,
                        TestStatus = $testStatus,
                        DeliveredRef = $deliveredRef,
                        UnresolvedJson = $unresolvedJson,
                        ClosedAtUtc = $closedAtUtc
                    WHERE Id = $id;
                    """);
                updateCmd.Parameters.AddWithValue("$id", round.Id);
                BindRoundParameters(updateCmd, round, submittedFilesPayload);
                updateCmd.ExecuteNonQuery();
                return round.Id;
            }

            using SqliteCommand insertCmd = CreateCommand(conn, tx, """
                INSERT INTO TaskRoundRecords (
                    TaskId, RoundNumber, TriggerEvent, PlanVersion, ScopeRevision, CandidateFingerprint,
                    SubmittedBaselineId, SubmittedCandidateFilesJson, OutOfScopeCount, ReviewVerdict,
                    TestRunId, TestStatus, DeliveredRef, UnresolvedJson, OpenedAtUtc, ClosedAtUtc
                ) VALUES (
                    $taskId, $roundNumber, $triggerEvent, $planVersion, $scopeRevision, $candidateFingerprint,
                    $submittedBaselineId, $submittedCandidateFilesJson, $outOfScopeCount, $reviewVerdict,
                    $testRunId, $testStatus, $deliveredRef, $unresolvedJson, $openedAtUtc, $closedAtUtc
                );
                SELECT last_insert_rowid();
                """);
            insertCmd.Parameters.AddWithValue("$taskId", round.TaskId);
            insertCmd.Parameters.AddWithValue("$roundNumber", round.RoundNumber);
            insertCmd.Parameters.AddWithValue("$openedAtUtc", round.OpenedAtUtc.ToString("O"));
            BindRoundParameters(insertCmd, round, submittedFilesPayload);
            long id = (long)(insertCmd.ExecuteScalar() ?? throw new InvalidOperationException("插入轮次记录失败。"));
            round.Id = id;
            return id;
        });
    }

    public IReadOnlyList<TaskRoundRecord> GetRounds(long taskId)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            List<(TaskRoundRecord Record, string? RawSubmittedFiles)> rawRows = [];
            using (SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT Id, TaskId, RoundNumber, TriggerEvent, PlanVersion, ScopeRevision, CandidateFingerprint,
                       SubmittedBaselineId, SubmittedCandidateFilesJson, OutOfScopeCount, ReviewVerdict,
                       TestRunId, TestStatus, DeliveredRef, UnresolvedJson, OpenedAtUtc, ClosedAtUtc
                FROM TaskRoundRecords
                WHERE TaskId = $taskId
                ORDER BY RoundNumber DESC, Id DESC;
                """))
            {
                cmd.Parameters.AddWithValue("$taskId", taskId);
                using SqliteDataReader reader = cmd.ExecuteReader();
                while (reader.Read())
                {
                    rawRows.Add(ReadRoundRaw(reader));
                }
            }

            Dictionary<string, string> blobCache = new(StringComparer.OrdinalIgnoreCase);
            List<TaskRoundRecord> list = new(rawRows.Count);
            foreach ((TaskRoundRecord rec, string? rawSubmittedFiles) in rawRows)
            {
                rec.SubmittedCandidateFiles = ParseFileMap(ResolveManifestJson(conn, tx, rawSubmittedFiles, blobCache));
                list.Add(rec);
            }
            return list;
        });
    }

    public TaskRoundRecord? GetLatestRound(long taskId)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            (TaskRoundRecord Record, string? RawSubmittedFiles)? row = null;
            using (SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT Id, TaskId, RoundNumber, TriggerEvent, PlanVersion, ScopeRevision, CandidateFingerprint,
                       SubmittedBaselineId, SubmittedCandidateFilesJson, OutOfScopeCount, ReviewVerdict,
                       TestRunId, TestStatus, DeliveredRef, UnresolvedJson, OpenedAtUtc, ClosedAtUtc
                FROM TaskRoundRecords
                WHERE TaskId = $taskId
                ORDER BY RoundNumber DESC, Id DESC
                LIMIT 1;
                """))
            {
                cmd.Parameters.AddWithValue("$taskId", taskId);
                using SqliteDataReader reader = cmd.ExecuteReader();
                if (reader.Read())
                {
                    row = ReadRoundRaw(reader);
                }
            }

            if (row is null)
            {
                return null;
            }

            Dictionary<string, string> blobCache = new(StringComparer.OrdinalIgnoreCase);
            row.Value.Record.SubmittedCandidateFiles = ParseFileMap(ResolveManifestJson(conn, tx, row.Value.RawSubmittedFiles, blobCache));
            return row.Value.Record;
        });
    }

    public long InsertParentAuditRound(TaskParentAuditRound round)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                INSERT INTO TaskParentAuditRounds (
                    TaskId, RoundNumber, AuditorId, AuditorRole, AggregateFingerprint, ParentCandidateFingerprint,
                    Verdict, Summary, FindingsJson, ReportPath, ReportSha256, AuditedCommitHash, BlockingFindingsCount, AuditedAtUtc
                ) VALUES (
                    $taskId, $roundNumber, $auditorId, $auditorRole, $aggregateFingerprint, $parentCandidateFingerprint,
                    $verdict, $summary, $findingsJson, $reportPath, $reportSha256, $auditedCommitHash, $blockingFindingsCount, $auditedAtUtc
                );
                SELECT last_insert_rowid();
                """);
            cmd.Parameters.AddWithValue("$taskId", round.TaskId);
            cmd.Parameters.AddWithValue("$roundNumber", round.RoundNumber);
            cmd.Parameters.AddWithValue("$auditorId", round.AuditorId);
            cmd.Parameters.AddWithValue("$auditorRole", round.AuditorRole);
            cmd.Parameters.AddWithValue("$aggregateFingerprint", round.AggregateFingerprint);
            cmd.Parameters.AddWithValue("$parentCandidateFingerprint", (object?)round.ParentCandidateFingerprint ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$verdict", (int)round.Verdict);
            cmd.Parameters.AddWithValue("$summary", (object?)round.Summary ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$findingsJson", round.Findings.Count > 0 ? JsonSerializer.Serialize(round.Findings, BoardJsonOptions.McpCompact) : DBNull.Value);
            cmd.Parameters.AddWithValue("$reportPath", (object?)round.ReportPath ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$reportSha256", (object?)round.ReportSha256 ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$auditedCommitHash", (object?)round.AuditedCommitHash ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$blockingFindingsCount", round.BlockingFindingsCount);
            cmd.Parameters.AddWithValue("$auditedAtUtc", round.AuditedAtUtc.ToString("O"));
            long id = (long)(cmd.ExecuteScalar() ?? throw new InvalidOperationException("插入父单独立审计轮次失败。"));
            round.Id = id;
            return id;
        });
    }

    public IReadOnlyList<TaskParentAuditRound> GetParentAuditRounds(long taskId)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            List<TaskParentAuditRound> list = [];
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT Id, TaskId, RoundNumber, AuditorId, AuditorRole, AggregateFingerprint, ParentCandidateFingerprint,
                       Verdict, Summary, FindingsJson, ReportPath, ReportSha256, AuditedAtUtc, AuditedCommitHash, BlockingFindingsCount
                FROM TaskParentAuditRounds
                WHERE TaskId = $taskId
                ORDER BY RoundNumber DESC, Id DESC;
                """);
            cmd.Parameters.AddWithValue("$taskId", taskId);
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadParentAuditRound(reader));
            }
            return list;
        });
    }

    public TaskParentAuditRound? GetLatestParentAuditRound(long taskId)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT Id, TaskId, RoundNumber, AuditorId, AuditorRole, AggregateFingerprint, ParentCandidateFingerprint,
                       Verdict, Summary, FindingsJson, ReportPath, ReportSha256, AuditedAtUtc, AuditedCommitHash, BlockingFindingsCount
                FROM TaskParentAuditRounds
                WHERE TaskId = $taskId
                ORDER BY RoundNumber DESC, Id DESC
                LIMIT 1;
                """);
            cmd.Parameters.AddWithValue("$taskId", taskId);
            using SqliteDataReader reader = cmd.ExecuteReader();
            return reader.Read() ? ReadParentAuditRound(reader) : null;
        });
    }

    public long InsertScaleWaiver(TaskScaleWaiver waiver)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                INSERT INTO TaskScaleWaivers (
                    TaskId, CandidateFingerprint, MaxAddedTestMethods, MaxAddedTestLines,
                    MaxTotalAddedTestFiles, AllowUnbounded, Reason, GrantedBy, GrantedAtUtc
                ) VALUES (
                    $taskId, $candidateFingerprint, $maxAddedTestMethods, $maxAddedTestLines,
                    $maxTotalAddedTestFiles, $allowUnbounded, $reason, $grantedBy, $grantedAtUtc
                );
                SELECT last_insert_rowid();
                """);
            cmd.Parameters.AddWithValue("$taskId", waiver.TaskId);
            cmd.Parameters.AddWithValue("$candidateFingerprint", (object?)waiver.CandidateFingerprint ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$maxAddedTestMethods", (object?)waiver.MaxAddedTestMethods ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$maxAddedTestLines", (object?)waiver.MaxAddedTestLines ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$maxTotalAddedTestFiles", (object?)waiver.MaxTotalAddedTestFiles ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$allowUnbounded", waiver.AllowUnbounded ? 1 : 0);
            cmd.Parameters.AddWithValue("$reason", waiver.Reason);
            cmd.Parameters.AddWithValue("$grantedBy", waiver.GrantedBy);
            cmd.Parameters.AddWithValue("$grantedAtUtc", waiver.GrantedAtUtc.ToString("O"));
            long id = (long)(cmd.ExecuteScalar() ?? throw new InvalidOperationException("插入测试规模豁免记录失败。"));
            waiver.Id = id;
            return id;
        });
    }

    public IReadOnlyList<TaskScaleWaiver> GetScaleWaivers(long taskId)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            List<TaskScaleWaiver> list = [];
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT Id, TaskId, CandidateFingerprint, MaxAddedTestMethods, MaxAddedTestLines,
                       Reason, GrantedBy, GrantedAtUtc, MaxTotalAddedTestFiles, AllowUnbounded
                FROM TaskScaleWaivers
                WHERE TaskId = $taskId
                ORDER BY Id DESC;
                """);
            cmd.Parameters.AddWithValue("$taskId", taskId);
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadScaleWaiver(reader));
            }
            return list;
        });
    }

    public TaskScaleWaiver? GetLatestScaleWaiver(long taskId)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                SELECT Id, TaskId, CandidateFingerprint, MaxAddedTestMethods, MaxAddedTestLines,
                       Reason, GrantedBy, GrantedAtUtc, MaxTotalAddedTestFiles, AllowUnbounded
                FROM TaskScaleWaivers
                WHERE TaskId = $taskId
                ORDER BY Id DESC
                LIMIT 1;
                """);
            cmd.Parameters.AddWithValue("$taskId", taskId);
            using SqliteDataReader reader = cmd.ExecuteReader();
            return reader.Read() ? ReadScaleWaiver(reader) : null;
        });
    }

    private static void BindRoundParameters(SqliteCommand cmd, TaskRoundRecord round, object submittedFilesPayload)
    {
        cmd.Parameters.AddWithValue("$triggerEvent", round.TriggerEvent);
        cmd.Parameters.AddWithValue("$planVersion", round.PlanVersion);
        cmd.Parameters.AddWithValue("$scopeRevision", round.ScopeRevision);
        cmd.Parameters.AddWithValue("$candidateFingerprint", (object?)round.CandidateFingerprint ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$submittedBaselineId", (object?)round.SubmittedBaselineId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$submittedCandidateFilesJson", submittedFilesPayload);
        cmd.Parameters.AddWithValue("$outOfScopeCount", round.OutOfScopeCount);
        cmd.Parameters.AddWithValue("$reviewVerdict", (int)round.ReviewVerdict);
        cmd.Parameters.AddWithValue("$testRunId", (object?)round.TestRunId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$testStatus", (object?)round.TestStatus ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$deliveredRef", (object?)round.DeliveredRef ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$unresolvedJson", round.Unresolved.Count > 0 ? JsonSerializer.Serialize(round.Unresolved, BoardJsonOptions.McpCompact) : DBNull.Value);
        cmd.Parameters.AddWithValue("$closedAtUtc", round.ClosedAtUtc.HasValue ? round.ClosedAtUtc.Value.ToString("O") : DBNull.Value);
    }

    private static string SerializeManifestPayload(
        SqliteConnection conn,
        SqliteTransaction? tx,
        object value,
        DateTimeOffset recordedAtUtc)
    {
        string json = JsonSerializer.Serialize(value, BoardJsonOptions.McpCompact);
        byte[] utf8 = Encoding.UTF8.GetBytes(json);
        if (utf8.Length < MANIFEST_DEDUP_MIN_BYTES)
        {
            return json;
        }

        string sha256 = Convert.ToHexString(SHA256.HashData(utf8)).ToLowerInvariant();
        byte[] compressed;
        using (MemoryStream ms = new())
        {
            using (GZipStream gz = new(ms, CompressionLevel.SmallestSize, leaveOpen: true))
            {
                gz.Write(utf8, 0, utf8.Length);
            }
            compressed = ms.ToArray();
        }

        using SqliteCommand blobCmd = CreateCommand(conn, tx, """
            INSERT OR IGNORE INTO FileManifestBlobs (Sha256, CompressedPayload, RawByteLength, CreatedAtUtc)
            VALUES ($sha256, $compressedPayload, $rawByteLength, $createdAtUtc);
            """);
        blobCmd.Parameters.AddWithValue("$sha256", sha256);
        blobCmd.Parameters.AddWithValue("$compressedPayload", compressed);
        blobCmd.Parameters.AddWithValue("$rawByteLength", utf8.LongLength);
        blobCmd.Parameters.AddWithValue("$createdAtUtc", recordedAtUtc.ToString("O"));
        blobCmd.ExecuteNonQuery();

        return MANIFEST_BLOB_PREFIX + sha256;
    }

    private string? ResolveManifestJson(
        SqliteConnection conn,
        SqliteTransaction? tx,
        string? raw,
        Dictionary<string, string> cache)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return raw;
        }

        if (!raw.StartsWith(MANIFEST_BLOB_PREFIX, StringComparison.OrdinalIgnoreCase))
        {
            return raw;
        }

        string sha = raw[MANIFEST_BLOB_PREFIX.Length..].Trim().ToLowerInvariant();
        if (string.IsNullOrWhiteSpace(sha))
        {
            return null;
        }

        if (cache.TryGetValue(sha, out string? cached))
        {
            return cached;
        }

        using SqliteCommand cmd = CreateCommand(conn, tx, """
            SELECT CompressedPayload FROM FileManifestBlobs WHERE Sha256 = $sha256 LIMIT 1;
            """);
        cmd.Parameters.AddWithValue("$sha256", sha);
        object? scalar = cmd.ExecuteScalar();
        if (scalar is not byte[] compressed || compressed.Length == 0)
        {
            return null;
        }

        try
        {
            using MemoryStream input = new(compressed);
            using GZipStream gz = new(input, CompressionMode.Decompress);
            using StreamReader reader = new(gz, Encoding.UTF8);
            string decompressed = reader.ReadToEnd();
            cache[sha] = decompressed;
            return decompressed;
        }
        catch (Exception ex) when (ex is InvalidDataException or IOException)
        {
            _logger.LogWarning(ex, "解压 FileManifestBlobs 快照失败（Sha256={Sha}），已跳过该损坏快照。", sha);
            return null;
        }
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

    private TaskPlanVersion ReadPlanVersion(SqliteDataReader reader) => new()
    {
        Id = reader.GetInt64(0),
        TaskId = reader.GetInt64(1),
        Version = reader.GetInt32(2),
        PlanDocPath = reader.IsDBNull(3) ? null : reader.GetString(3),
        Sha256 = reader.GetString(4),
        Summary = reader.GetString(5),
        ProposedScopes = ReadStringList(reader, 6),
        SubmittedBySessionId = reader.IsDBNull(7) ? null : reader.GetString(7),
        CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(8))
    };

    private TaskScopeRevision ReadScopeRevision(SqliteDataReader reader) => new()
    {
        Id = reader.GetInt64(0),
        TaskId = reader.GetInt64(1),
        Revision = reader.GetInt32(2),
        PlanVersionId = reader.IsDBNull(3) ? null : reader.GetInt64(3),
        AddedPaths = ReadStringList(reader, 4),
        CumulativePaths = ReadStringList(reader, 5),
        ApprovedBy = reader.GetString(6),
        ApprovalSource = reader.GetString(7),
        ApprovalText = reader.IsDBNull(8) ? null : reader.GetString(8),
        Reason = reader.IsDBNull(9) ? null : reader.GetString(9),
        Status = (Enum_ScopeRevisionStatus)reader.GetInt32(10),
        CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(11)),
        IsExcludedOverride = reader.FieldCount > 12 && !reader.IsDBNull(12) && reader.GetInt32(12) != 0
    };

    private (TaskReviewRecord Record, string? RawCandidateFiles) ReadReviewRaw(SqliteDataReader reader) =>
    (
        new TaskReviewRecord
        {
            Id = reader.GetInt64(0),
            TaskId = reader.GetInt64(1),
            ScopeRevision = reader.GetInt32(2),
            BaseRef = reader.IsDBNull(3) ? null : reader.GetString(3),
            CandidateFingerprint = reader.GetString(4),
            PlanSha256 = reader.IsDBNull(6) ? null : reader.GetString(6),
            Verdict = (Enum_ReviewVerdict)reader.GetInt32(7),
            ReportPath = reader.IsDBNull(8) ? null : reader.GetString(8),
            ReportSha256 = reader.IsDBNull(9) ? null : reader.GetString(9),
            Reviewer = reader.GetString(10),
            ReviewerRole = reader.GetString(11),
            Findings = ReadStringList(reader, 12),
            ReviewedAtUtc = DateTimeOffset.Parse(reader.GetString(13))
        },
        reader.IsDBNull(5) ? null : reader.GetString(5)
    );

    private static (TaskDeliveredChangeSet Record, string? RawFiles, string? RawSubmitted, string? RawAutoMerged) ReadDeliveredChangeSetRaw(SqliteDataReader reader) =>
    (
        new TaskDeliveredChangeSet
        {
            Id = reader.GetInt64(0),
            TaskId = reader.GetInt64(1),
            VcsKind = (Enum_VcsKind)reader.GetInt32(2),
            BaselineId = reader.IsDBNull(3) ? null : reader.GetString(3),
            DeliveredRef = reader.GetString(4),
            TreeOrManifestHash = reader.GetString(5),
            ByteVerified = reader.GetInt32(9) != 0,
            VerificationNote = reader.IsDBNull(10) ? null : reader.GetString(10),
            DeliveredAtUtc = DateTimeOffset.Parse(reader.GetString(11))
        },
        reader.IsDBNull(6) ? null : reader.GetString(6),
        reader.IsDBNull(7) ? null : reader.GetString(7),
        reader.IsDBNull(8) ? null : reader.GetString(8)
    );

    private (TaskRoundRecord Record, string? RawSubmittedFiles) ReadRoundRaw(SqliteDataReader reader) =>
    (
        new TaskRoundRecord
        {
            Id = reader.GetInt64(0),
            TaskId = reader.GetInt64(1),
            RoundNumber = reader.GetInt32(2),
            TriggerEvent = reader.GetString(3),
            PlanVersion = reader.GetInt32(4),
            ScopeRevision = reader.GetInt32(5),
            CandidateFingerprint = reader.IsDBNull(6) ? null : reader.GetString(6),
            SubmittedBaselineId = reader.IsDBNull(7) ? null : reader.GetString(7),
            OutOfScopeCount = reader.GetInt32(9),
            ReviewVerdict = (Enum_ReviewVerdict)reader.GetInt32(10),
            TestRunId = reader.IsDBNull(11) ? null : reader.GetString(11),
            TestStatus = reader.IsDBNull(12) ? null : reader.GetString(12),
            DeliveredRef = reader.IsDBNull(13) ? null : reader.GetString(13),
            Unresolved = ReadStringList(reader, 14),
            OpenedAtUtc = DateTimeOffset.Parse(reader.GetString(15)),
            ClosedAtUtc = reader.IsDBNull(16) ? null : DateTimeOffset.Parse(reader.GetString(16))
        },
        reader.IsDBNull(8) ? null : reader.GetString(8)
    );

    private TaskParentAuditRound ReadParentAuditRound(SqliteDataReader reader) => new()
    {
        Id = reader.GetInt64(0),
        TaskId = reader.GetInt64(1),
        RoundNumber = reader.GetInt32(2),
        AuditorId = reader.GetString(3),
        AuditorRole = reader.GetString(4),
        AggregateFingerprint = reader.GetString(5),
        ParentCandidateFingerprint = reader.IsDBNull(6) ? null : reader.GetString(6),
        Verdict = (Enum_ReviewVerdict)reader.GetInt32(7),
        Summary = reader.IsDBNull(8) ? null : reader.GetString(8),
        Findings = ReadStringList(reader, 9),
        ReportPath = reader.IsDBNull(10) ? null : reader.GetString(10),
        ReportSha256 = reader.IsDBNull(11) ? null : reader.GetString(11),
        AuditedAtUtc = DateTimeOffset.Parse(reader.GetString(12)),
        AuditedCommitHash = reader.FieldCount > 13 && !reader.IsDBNull(13) ? reader.GetString(13) : null,
        BlockingFindingsCount = reader.FieldCount > 14 && !reader.IsDBNull(14) ? reader.GetInt32(14) : 0
    };

    private static TaskScaleWaiver ReadScaleWaiver(SqliteDataReader reader) => new()
    {
        Id = reader.GetInt64(0),
        TaskId = reader.GetInt64(1),
        CandidateFingerprint = reader.IsDBNull(2) ? null : reader.GetString(2),
        MaxAddedTestMethods = reader.IsDBNull(3) ? null : reader.GetInt32(3),
        MaxAddedTestLines = reader.IsDBNull(4) ? null : reader.GetInt32(4),
        Reason = reader.GetString(5),
        GrantedBy = reader.GetString(6),
        GrantedAtUtc = DateTimeOffset.Parse(reader.GetString(7)),
        MaxTotalAddedTestFiles = reader.FieldCount > 8 && !reader.IsDBNull(8) ? reader.GetInt32(8) : null,
        AllowUnbounded = reader.FieldCount > 9 && !reader.IsDBNull(9) && reader.GetInt32(9) != 0
    };

    private List<string> ReadStringList(SqliteDataReader reader, int ordinal)
    {
        return reader.IsDBNull(ordinal) ? [] : ParseStringList(reader.GetString(ordinal));
    }

    private List<string> ParseStringList(string? json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return [];
        }

        try
        {
            return JsonSerializer.Deserialize<List<string>>(json, BoardJsonOptions.McpCompact) ?? [];
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "解析治理表字符串列表 JSON 失败，已回退为空列表。");
            return [];
        }
    }

    private Dictionary<string, VcsFileEntry> ParseFileMap(string? json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase);
        }

        try
        {
            Dictionary<string, VcsFileEntry>? parsed = JsonSerializer.Deserialize<Dictionary<string, VcsFileEntry>>(
                json,
                BoardJsonOptions.McpCompact);
            return parsed is null
                ? new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase)
                : new Dictionary<string, VcsFileEntry>(parsed, StringComparer.OrdinalIgnoreCase);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "解析治理表文件清单 JSON 失败，已回退为空字典。");
            return new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase);
        }
    }
}
