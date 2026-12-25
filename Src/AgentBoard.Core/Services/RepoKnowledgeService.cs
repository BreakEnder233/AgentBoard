using System.Globalization;
using System.Text;
using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Core.Services;

/// <summary>
/// 仓库级知识库与全文检索服务：
/// 持久化高价值复盘教训（<c>RepoLessons</c>），并通过 FTS5（<c>TaskKnowledgeFts</c>）索引工单结论、Walkthrough、父单审计与教训，
/// 在 CJK 无分词或 FTS5 缺失时自动回退至参数化 LIKE 子串检索。
/// </summary>
public sealed class RepoKnowledgeService
{
    private const int MAX_WALKTHROUGH_INDEX_CHARS = 8 * 1024;

    private readonly ISqliteTransactionScope _scope;
    private readonly ITaskRepository _taskRepository;
    private readonly ITaskGovernanceRepository? _governanceRepository;
    private readonly TaskStorageService? _storageService;
    private readonly BoardChangeNotifier? _notifier;
    private readonly ILogger _logger;
    private volatile bool _fts5Available = true;
    private volatile bool _usageStatsTableEnsured;

    public RepoKnowledgeService(
        ISqliteTransactionScope scope,
        ITaskRepository taskRepository,
        ITaskGovernanceRepository? governanceRepository = null,
        TaskStorageService? storageService = null,
        BoardChangeNotifier? notifier = null,
        ILogger? logger = null)
    {
        _scope = scope ?? throw new ArgumentNullException(nameof(scope));
        _taskRepository = taskRepository ?? throw new ArgumentNullException(nameof(taskRepository));
        _governanceRepository = governanceRepository;
        _storageService = storageService;
        _notifier = notifier;
        _logger = logger ?? NullLogger<RepoKnowledgeService>.Instance;
        if (taskRepository is SqliteTaskRepository sqliteRepo)
        {
            _fts5Available = sqliteRepo.IsFts5Supported;
        }
    }

    public RepoLesson RecordLesson(RecordRepoLessonRequest request)
    {
        ArgumentNullException.ThrowIfNull(request);
        if (string.IsNullOrWhiteSpace(request.Title))
        {
            throw new ArgumentException("教训标题（title）不能为空。", nameof(request));
        }

        if (string.IsNullOrWhiteSpace(request.Content))
        {
            throw new ArgumentException("教训正文（content）不能为空。", nameof(request));
        }

        if (request.SourceTaskId.HasValue && _taskRepository.GetTask(request.SourceTaskId.Value) is null)
        {
            throw new KeyNotFoundException($"找不到关联工单 #{request.SourceTaskId.Value}。");
        }

        string category = string.IsNullOrWhiteSpace(request.Category) ? "general" : request.Category.Trim();
        string title = request.Title.Trim();
        string content = request.Content.Trim();
        List<string> tags = (request.Tags ?? [])
            .Select(t => t?.Trim() ?? string.Empty)
            .Where(t => !string.IsNullOrWhiteSpace(t))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();
        string? createdBy = string.IsNullOrWhiteSpace(request.CreatedBy) ? null : request.CreatedBy.Trim();
        DateTimeOffset now = DateTimeOffset.UtcNow;

        RepoLesson lesson = _scope.ExecuteWithConnection((conn, tx) =>
        {
            using SqliteCommand cmd = CreateCommand(conn, tx, """
                INSERT INTO RepoLessons (Category, Title, Content, SourceTaskId, TagsJson, CreatedBy, CreatedAtUtc, UpdatedAtUtc)
                VALUES ($category, $title, $content, $sourceTaskId, $tagsJson, $createdBy, $createdAtUtc, $updatedAtUtc);
                SELECT last_insert_rowid();
                """);
            cmd.Parameters.AddWithValue("$category", category);
            cmd.Parameters.AddWithValue("$title", title);
            cmd.Parameters.AddWithValue("$content", content);
            cmd.Parameters.AddWithValue("$sourceTaskId", (object?)request.SourceTaskId ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$tagsJson", tags.Count > 0 ? JsonSerializer.Serialize(tags, BoardJsonOptions.McpCompact) : DBNull.Value);
            cmd.Parameters.AddWithValue("$createdBy", (object?)createdBy ?? DBNull.Value);
            cmd.Parameters.AddWithValue("$createdAtUtc", now.ToString("O"));
            cmd.Parameters.AddWithValue("$updatedAtUtc", now.ToString("O"));
            long id = (long)(cmd.ExecuteScalar() ?? throw new InvalidOperationException("写入仓库教训失败。"));

            RepoLesson created = new()
            {
                Id = id,
                Category = category,
                Title = title,
                Content = content,
                SourceTaskId = request.SourceTaskId,
                Tags = tags,
                CreatedBy = createdBy,
                CreatedAtUtc = now,
                UpdatedAtUtc = now
            };

            TryUpsertFtsRow(
                conn,
                tx,
                sourceKind: "lesson",
                sourceId: $"lesson:{created.Id}",
                taskId: created.SourceTaskId,
                title: created.Title,
                body: $"[{created.Category}] {created.Content}",
                tags: string.Join(' ', created.Tags));

            return created;
        });

        _notifier?.NotifyChanged("repo_knowledge_updated");
        return lesson;
    }

    public const int MaxBatchLessonCount = 20;

    public RecordRepoLessonsBatchResult RecordLessonsBatch(IReadOnlyList<RecordRepoLessonRequest> requests)
    {
        ArgumentNullException.ThrowIfNull(requests);
        if (requests.Count == 0)
        {
            return new RecordRepoLessonsBatchResult([], 0, 0);
        }

        if (requests.Count > MaxBatchLessonCount)
        {
            throw new ArgumentException($"单次批量写入教训数量（{requests.Count}）超过上限 {MaxBatchLessonCount}。", nameof(requests));
        }

        List<(string Category, string Title, string Content, long? SourceTaskId, List<string> Tags, string? CreatedBy)> normalized = new(requests.Count);
        HashSet<long> checkedTaskIds = [];
        for (int i = 0; i < requests.Count; i++)
        {
            RecordRepoLessonRequest req = requests[i]
                ?? throw new ArgumentException($"第 {i} 条教训请求不能为空。", nameof(requests));
            if (string.IsNullOrWhiteSpace(req.Title))
            {
                throw new ArgumentException($"第 {i} 条教训标题（title）不能为空。", nameof(requests));
            }

            if (string.IsNullOrWhiteSpace(req.Content))
            {
                throw new ArgumentException($"第 {i} 条教训正文（content）不能为空。", nameof(requests));
            }

            if (req.SourceTaskId.HasValue && checkedTaskIds.Add(req.SourceTaskId.Value))
            {
                if (_taskRepository.GetTask(req.SourceTaskId.Value) is null)
                {
                    throw new KeyNotFoundException($"找不到关联工单 #{req.SourceTaskId.Value}。");
                }
            }

            string category = string.IsNullOrWhiteSpace(req.Category) ? "general" : req.Category.Trim();
            string title = req.Title.Trim();
            string content = req.Content.Trim();
            List<string> tags = (req.Tags ?? [])
                .Select(t => t?.Trim() ?? string.Empty)
                .Where(t => !string.IsNullOrWhiteSpace(t))
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList();
            string? createdBy = string.IsNullOrWhiteSpace(req.CreatedBy) ? null : req.CreatedBy.Trim();
            normalized.Add((category, title, content, req.SourceTaskId, tags, createdBy));
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;
        List<RepoLesson> resultLessons = new(normalized.Count);
        int insertedCount = 0;
        int updatedCount = 0;

        _taskRepository.ExecuteInTransaction(() =>
        {
            _scope.ExecuteWithConnection((conn, tx) =>
            {
                foreach ((string category, string title, string content, long? sourceTaskId, List<string> tags, string? createdBy) in normalized)
                {
                    RepoLesson? existing = FindLessonByKey(conn, tx, category, title, sourceTaskId);
                    if (existing is not null)
                    {
                        List<string> mergedTags = existing.Tags
                            .Concat(tags)
                            .Distinct(StringComparer.OrdinalIgnoreCase)
                            .ToList();
                        string? effectiveCreatedBy = createdBy ?? existing.CreatedBy;

                        using SqliteCommand updateCmd = CreateCommand(conn, tx, """
                            UPDATE RepoLessons
                            SET Content = $content,
                                TagsJson = $tagsJson,
                                CreatedBy = $createdBy,
                                UpdatedAtUtc = $updatedAtUtc
                            WHERE Id = $id;
                            """);
                        updateCmd.Parameters.AddWithValue("$content", content);
                        updateCmd.Parameters.AddWithValue("$tagsJson", mergedTags.Count > 0 ? JsonSerializer.Serialize(mergedTags, BoardJsonOptions.McpCompact) : DBNull.Value);
                        updateCmd.Parameters.AddWithValue("$createdBy", (object?)effectiveCreatedBy ?? DBNull.Value);
                        updateCmd.Parameters.AddWithValue("$updatedAtUtc", now.ToString("O"));
                        updateCmd.Parameters.AddWithValue("$id", existing.Id);
                        updateCmd.ExecuteNonQuery();

                        RepoLesson updated = new()
                        {
                            Id = existing.Id,
                            Category = existing.Category,
                            Title = existing.Title,
                            Content = content,
                            SourceTaskId = existing.SourceTaskId,
                            Tags = mergedTags,
                            CreatedBy = effectiveCreatedBy,
                            CreatedAtUtc = existing.CreatedAtUtc,
                            UpdatedAtUtc = now
                        };

                        TryUpsertFtsRow(
                            conn,
                            tx,
                            sourceKind: "lesson",
                            sourceId: $"lesson:{updated.Id}",
                            taskId: updated.SourceTaskId,
                            title: updated.Title,
                            body: $"[{updated.Category}] {updated.Content}",
                            tags: string.Join(' ', updated.Tags));

                        resultLessons.Add(updated);
                        updatedCount++;
                    }
                    else
                    {
                        using SqliteCommand insertCmd = CreateCommand(conn, tx, """
                            INSERT INTO RepoLessons (Category, Title, Content, SourceTaskId, TagsJson, CreatedBy, CreatedAtUtc, UpdatedAtUtc)
                            VALUES ($category, $title, $content, $sourceTaskId, $tagsJson, $createdBy, $createdAtUtc, $updatedAtUtc);
                            SELECT last_insert_rowid();
                            """);
                        insertCmd.Parameters.AddWithValue("$category", category);
                        insertCmd.Parameters.AddWithValue("$title", title);
                        insertCmd.Parameters.AddWithValue("$content", content);
                        insertCmd.Parameters.AddWithValue("$sourceTaskId", (object?)sourceTaskId ?? DBNull.Value);
                        insertCmd.Parameters.AddWithValue("$tagsJson", tags.Count > 0 ? JsonSerializer.Serialize(tags, BoardJsonOptions.McpCompact) : DBNull.Value);
                        insertCmd.Parameters.AddWithValue("$createdBy", (object?)createdBy ?? DBNull.Value);
                        insertCmd.Parameters.AddWithValue("$createdAtUtc", now.ToString("O"));
                        insertCmd.Parameters.AddWithValue("$updatedAtUtc", now.ToString("O"));
                        long id = (long)(insertCmd.ExecuteScalar() ?? throw new InvalidOperationException("批量写入仓库教训失败。"));

                        RepoLesson created = new()
                        {
                            Id = id,
                            Category = category,
                            Title = title,
                            Content = content,
                            SourceTaskId = sourceTaskId,
                            Tags = tags,
                            CreatedBy = createdBy,
                            CreatedAtUtc = now,
                            UpdatedAtUtc = now
                        };

                        TryUpsertFtsRow(
                            conn,
                            tx,
                            sourceKind: "lesson",
                            sourceId: $"lesson:{created.Id}",
                            taskId: created.SourceTaskId,
                            title: created.Title,
                            body: $"[{created.Category}] {created.Content}",
                            tags: string.Join(' ', created.Tags));

                        resultLessons.Add(created);
                        insertedCount++;
                    }
                }

                return 0;
            });
        });

        _notifier?.NotifyChanged("repo_knowledge_updated");
        return new RecordRepoLessonsBatchResult(resultLessons, insertedCount, updatedCount);
    }

    private RepoLesson? FindLessonByKey(
        SqliteConnection conn,
        SqliteTransaction? tx,
        string category,
        string title,
        long? sourceTaskId)
    {
        using SqliteCommand cmd = CreateCommand(conn, tx, sourceTaskId.HasValue
            ? """
              SELECT Id, Category, Title, Content, SourceTaskId, TagsJson, CreatedBy, CreatedAtUtc, UpdatedAtUtc
              FROM RepoLessons
              WHERE Category = $category COLLATE NOCASE
                AND Title = $title COLLATE NOCASE
                AND SourceTaskId = $sourceTaskId
              ORDER BY Id ASC
              LIMIT 1;
              """
            : """
              SELECT Id, Category, Title, Content, SourceTaskId, TagsJson, CreatedBy, CreatedAtUtc, UpdatedAtUtc
              FROM RepoLessons
              WHERE Category = $category COLLATE NOCASE
                AND Title = $title COLLATE NOCASE
                AND SourceTaskId IS NULL
              ORDER BY Id ASC
              LIMIT 1;
              """);
        cmd.Parameters.AddWithValue("$category", category);
        cmd.Parameters.AddWithValue("$title", title);
        if (sourceTaskId.HasValue)
        {
            cmd.Parameters.AddWithValue("$sourceTaskId", sourceTaskId.Value);
        }

        using SqliteDataReader reader = cmd.ExecuteReader();
        return reader.Read() ? ReadLesson(reader) : null;
    }

    public IReadOnlyList<RepoLesson> ListLessonsFiltered(
        string? category = null,
        long? sourceTaskId = null,
        string scope = "repo",
        int limit = 50,
        bool ascending = false)
    {
        int clampedLimit = Math.Clamp(limit, 1, 500);
        string? trimmedCategory = string.IsNullOrWhiteSpace(category) ? null : category.Trim();
        string normalizedScope = string.IsNullOrWhiteSpace(scope) ? "repo" : scope.Trim().ToLowerInvariant();
        if (normalizedScope is not ("repo" or "task" or "task_first"))
        {
            throw new ArgumentException($"不支持的教训筛选范围 '{scope}'，允许值：repo, task, task_first。", nameof(scope));
        }

        if (normalizedScope == "task" && !sourceTaskId.HasValue)
        {
            return [];
        }

        string idDir = ascending ? "ASC" : "DESC";

        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            List<string> whereParts = [];
            if (trimmedCategory is not null)
            {
                whereParts.Add("Category = $category COLLATE NOCASE");
            }

            if (normalizedScope == "task")
            {
                whereParts.Add("SourceTaskId = $sourceTaskId");
            }

            string whereSql = whereParts.Count > 0 ? "WHERE " + string.Join(" AND ", whereParts) : string.Empty;
            string orderSql = normalizedScope == "task_first" && sourceTaskId.HasValue
                ? $"ORDER BY CASE WHEN SourceTaskId = $sourceTaskId THEN 0 ELSE 1 END ASC, Id {idDir}"
                : $"ORDER BY Id {idDir}";

            using SqliteCommand cmd = CreateCommand(conn, tx, $"""
                SELECT Id, Category, Title, Content, SourceTaskId, TagsJson, CreatedBy, CreatedAtUtc, UpdatedAtUtc
                FROM RepoLessons
                {whereSql}
                {orderSql}
                LIMIT $limit;
                """);

            if (trimmedCategory is not null)
            {
                cmd.Parameters.AddWithValue("$category", trimmedCategory);
            }

            if (sourceTaskId.HasValue && normalizedScope is "task" or "task_first")
            {
                cmd.Parameters.AddWithValue("$sourceTaskId", sourceTaskId.Value);
            }

            cmd.Parameters.AddWithValue("$limit", clampedLimit);

            List<RepoLesson> list = [];
            using SqliteDataReader reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                list.Add(ReadLesson(reader));
            }
            return list;
        });
    }

    public IReadOnlyList<RepoLesson> ListLessons(string? category = null, int limit = 50)
    {
        return ListLessonsFiltered(category: category, sourceTaskId: null, scope: "repo", limit: limit, ascending: false);
    }

    public RepoLessonUsageStats? GetLessonUsageStats(long lessonId)
    {
        if (lessonId <= 0)
        {
            return null;
        }

        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            EnsureUsageStatsTable(conn, tx);
            return ReadLessonUsageStatsById(conn, tx, lessonId);
        });
    }

    public RepoLessonUsageStats RecordLessonInjection(
        long lessonId,
        long taskId,
        DateTimeOffset? nowUtc = null)
    {
        if (lessonId <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(lessonId), "教训 ID 必须为正整数。");
        }

        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            EnsureUsageStatsTable(conn, tx);
            EnsureLessonExists(conn, tx, lessonId);

            RepoLessonUsageStats stats = ReadLessonUsageStatsById(conn, tx, lessonId) ?? new RepoLessonUsageStats
            {
                LessonId = lessonId,
                LifecycleStatus = LessonLifecycleStatuses.Active
            };

            stats.InjectedCount += 1;
            if (taskId > 0 && !stats.DistinctTaskIds.Contains(taskId))
            {
                stats.DistinctTaskIds.Add(taskId);
                stats.DistinctTaskIds.Sort();
            }

            stats.DistinctTaskIdsJson = JsonSerializer.Serialize(stats.DistinctTaskIds, BoardJsonOptions.McpCompact);
            stats.LastInjectedAtUtc = now;
            stats.UpdatedAtUtc = now;

            UpsertLessonUsageStats(conn, tx, stats);
            return stats;
        });
    }

    public IReadOnlyList<RepoLessonUsageStats> RecordLessonTaskOutcome(
        long taskId,
        bool hadRework,
        DateTimeOffset? nowUtc = null)
    {
        if (taskId <= 0)
        {
            return [];
        }

        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            EnsureUsageStatsTable(conn, tx);
            List<RepoLessonUsageStats> allStats = ReadAllLessonUsageStats(conn, tx);
            List<RepoLessonUsageStats> updated = [];

            foreach (RepoLessonUsageStats stats in allStats)
            {
                if (!stats.DistinctTaskIds.Contains(taskId))
                {
                    continue;
                }

                if (hadRework)
                {
                    stats.SubsequentReworkCount += 1;
                }
                else
                {
                    stats.SubsequentSuccessCount += 1;
                }

                stats.UpdatedAtUtc = now;
                UpsertLessonUsageStats(conn, tx, stats);
                updated.Add(stats);
            }

            return (IReadOnlyList<RepoLessonUsageStats>)updated;
        });
    }

    public RepoLessonUsageStats UpdateLessonLifecycle(
        long lessonId,
        string status,
        string? promotedRef = null,
        DateTimeOffset? nowUtc = null)
    {
        if (lessonId <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(lessonId), "教训 ID 必须为正整数。");
        }

        if (!LessonLifecycleStatuses.TryNormalize(status, out string normalizedStatus))
        {
            throw new ArgumentException(
                $"不支持的教训生命周期状态 '{status}'（允许值：Active / CandidatePromotion / Promoted / Retired）。",
                nameof(status));
        }

        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
        RepoLessonUsageStats updated = _scope.ExecuteWithConnection((conn, tx) =>
        {
            EnsureUsageStatsTable(conn, tx);
            EnsureLessonExists(conn, tx, lessonId);

            RepoLessonUsageStats stats = ReadLessonUsageStatsById(conn, tx, lessonId) ?? new RepoLessonUsageStats
            {
                LessonId = lessonId,
                DistinctTaskIds = [],
                DistinctTaskIdsJson = "[]"
            };

            stats.LifecycleStatus = normalizedStatus;
            if (promotedRef is not null)
            {
                stats.PromotedTargetRef = string.IsNullOrWhiteSpace(promotedRef) ? null : promotedRef.Trim();
            }

            stats.UpdatedAtUtc = now;
            UpsertLessonUsageStats(conn, tx, stats);
            return stats;
        });

        _notifier?.NotifyChanged("repo_knowledge_updated");
        return updated;
    }

    public RepoLessonLifecycleReport EvaluateLessonLifecycle(RepoLessonLifecycleOptions? options = null)
    {
        RepoLessonLifecycleOptions opts = options ?? new RepoLessonLifecycleOptions();
        DateTimeOffset now = opts.NowUtc ?? DateTimeOffset.UtcNow;
        int minDistinctTasks = Math.Max(1, opts.MinDistinctTasksForPromotion);
        int minInjectionsForRetire = Math.Max(1, opts.MinInjectionsForRetirementCheck);
        double baseline = Math.Clamp(opts.BaselineReworkRate, 0.01d, 0.99d);
        double promotionMaxReworkRate = Math.Max(0d, baseline - Math.Max(0d, opts.PromotionMaxReworkRateDeltaBelowBaseline));
        int staleDays = Math.Max(1, opts.StaleUnusedDays);

        bool anyPersistedChange = false;
        RepoLessonLifecycleReport report = _scope.ExecuteWithConnection((conn, tx) =>
        {
            EnsureUsageStatsTable(conn, tx);

            List<RepoLesson> lessons = [];
            using (SqliteCommand lessonCmd = CreateCommand(conn, tx, """
                SELECT Id, Category, Title, Content, SourceTaskId, TagsJson, CreatedBy, CreatedAtUtc, UpdatedAtUtc
                FROM RepoLessons
                ORDER BY Id ASC;
                """))
            using (SqliteDataReader reader = lessonCmd.ExecuteReader())
            {
                while (reader.Read())
                {
                    lessons.Add(ReadLesson(reader));
                }
            }

            Dictionary<long, RepoLessonUsageStats> statsByLessonId = ReadAllLessonUsageStats(conn, tx)
                .ToDictionary(s => s.LessonId);

            List<RepoLessonLifecycleEntry> entries = new(lessons.Count);
            List<RepoLessonLifecycleEntry> promoCandidates = [];
            List<RepoLessonLifecycleEntry> retireCandidates = [];

            foreach (RepoLesson lesson in lessons)
            {
                statsByLessonId.TryGetValue(lesson.Id, out RepoLessonUsageStats? stats);

                string status = stats?.LifecycleStatus ?? LessonLifecycleStatuses.Active;
                int injectedCount = stats?.InjectedCount ?? 0;
                List<long> distinctTaskIds = stats?.DistinctTaskIds is { Count: > 0 }
                    ? [.. stats.DistinctTaskIds]
                    : [];
                int distinctTaskCount = distinctTaskIds.Count;
                int reworkCount = stats?.SubsequentReworkCount ?? 0;
                int successCount = stats?.SubsequentSuccessCount ?? 0;
                int evaluatedOutcomes = reworkCount + successCount;
                double? reworkRate = evaluatedOutcomes > 0
                    ? Math.Round((double)reworkCount / evaluatedOutcomes, 4)
                    : null;
                DateTimeOffset? lastInjectedAt = stats?.LastInjectedAtUtc;

                double mdlScore = ComputeMdlUtilityScore(distinctTaskCount, injectedCount, successCount, reworkCount);

                string recommendation = LessonLifecycleRecommendations.None;
                string? recommendationReason = null;
                string? suggestedTargetKind = null;
                string? suggestedTargetRef = null;

                bool isTerminalLifecycle = string.Equals(status, LessonLifecycleStatuses.Promoted, StringComparison.Ordinal)
                    || string.Equals(status, LessonLifecycleStatuses.Retired, StringComparison.Ordinal);

                if (!isTerminalLifecycle)
                {
                    bool meetsPromotionByOutcome = distinctTaskCount >= minDistinctTasks
                        && evaluatedOutcomes > 0
                        && (reworkRate!.Value <= promotionMaxReworkRate
                            || (reworkCount == 0 && successCount >= minDistinctTasks));

                    if (meetsPromotionByOutcome)
                    {
                        (suggestedTargetKind, suggestedTargetRef) = BuildSuggestedPromotionTarget(lesson);
                        recommendation = LessonLifecycleRecommendations.PromotionCandidate;
                        recommendationReason =
                            $"跨 {distinctTaskCount} 个独立工单复用且后续返工率 {reworkRate!.Value:P1} 低于基线 {baseline:P1}（成功 {successCount} / 返工 {reworkCount}），建议晋升为 {suggestedTargetKind}（{suggestedTargetRef}）。";

                        if (opts.PersistStatusTransitions
                            && !string.Equals(status, LessonLifecycleStatuses.CandidatePromotion, StringComparison.Ordinal))
                        {
                            status = LessonLifecycleStatuses.CandidatePromotion;
                            RepoLessonUsageStats toSave = stats ?? new RepoLessonUsageStats
                            {
                                LessonId = lesson.Id,
                                DistinctTaskIds = distinctTaskIds,
                                DistinctTaskIdsJson = JsonSerializer.Serialize(distinctTaskIds, BoardJsonOptions.McpCompact)
                            };
                            toSave.LifecycleStatus = status;
                            toSave.UpdatedAtUtc = now;
                            UpsertLessonUsageStats(conn, tx, toSave);
                            anyPersistedChange = true;
                        }
                    }
                    else
                    {
                        bool highInjectionIneffective = injectedCount >= minInjectionsForRetire
                            && evaluatedOutcomes > 0
                            && reworkRate!.Value > baseline;

                        double daysSinceUpdated = (now - lesson.UpdatedAtUtc).TotalDays;
                        bool zeroHitExpired = injectedCount == 0 && daysSinceUpdated >= staleDays;

                        double? daysSinceLastInjected = lastInjectedAt.HasValue
                            ? (now - lastInjectedAt.Value).TotalDays
                            : null;
                        bool longDormantLowReuse = daysSinceLastInjected.HasValue
                            && daysSinceLastInjected.Value >= staleDays * 2
                            && distinctTaskCount < minDistinctTasks;

                        if (highInjectionIneffective)
                        {
                            recommendation = LessonLifecycleRecommendations.RetirementCandidate;
                            recommendationReason =
                                $"高频注入 {injectedCount} 次但后续返工率 {reworkRate!.Value:P1} 高于基线 {baseline:P1}（返工 {reworkCount} / 成功 {successCount}），建议淘汰或重写。";
                        }
                        else if (zeroHitExpired)
                        {
                            recommendation = LessonLifecycleRecommendations.RetirementCandidate;
                            recommendationReason =
                                $"已存在 {(int)Math.Floor(daysSinceUpdated)} 天仍零命中注入（过期阈值 {staleDays} 天），建议归档淘汰。";
                        }
                        else if (longDormantLowReuse)
                        {
                            recommendation = LessonLifecycleRecommendations.RetirementCandidate;
                            recommendationReason =
                                $"距上次注入已超过 {(int)Math.Floor(daysSinceLastInjected!.Value)} 天且复用工单仅 {distinctTaskCount} 个，建议淘汰清理。";
                        }

                        if (opts.PersistStatusTransitions
                            && string.Equals(status, LessonLifecycleStatuses.CandidatePromotion, StringComparison.Ordinal))
                        {
                            status = LessonLifecycleStatuses.Active;
                            if (stats is not null)
                            {
                                stats.LifecycleStatus = status;
                                stats.UpdatedAtUtc = now;
                                UpsertLessonUsageStats(conn, tx, stats);
                                anyPersistedChange = true;
                            }
                        }
                    }
                }

                RepoLessonLifecycleEntry entry = new()
                {
                    LessonId = lesson.Id,
                    Category = lesson.Category,
                    Title = lesson.Title,
                    Tags = [.. lesson.Tags],
                    LifecycleStatus = status,
                    Recommendation = recommendation,
                    RecommendationReason = recommendationReason,
                    SuggestedTargetKind = suggestedTargetKind,
                    SuggestedTargetRef = suggestedTargetRef,
                    PromotedTargetRef = stats?.PromotedTargetRef,
                    InjectedCount = injectedCount,
                    DistinctTaskCount = distinctTaskCount,
                    DistinctTaskIds = distinctTaskIds,
                    SubsequentReworkCount = reworkCount,
                    SubsequentSuccessCount = successCount,
                    SubsequentReworkRate = reworkRate,
                    MdlUtilityScore = mdlScore,
                    CreatedAtUtc = lesson.CreatedAtUtc,
                    UpdatedAtUtc = lesson.UpdatedAtUtc,
                    LastInjectedAtUtc = lastInjectedAt
                };

                entries.Add(entry);
                if (recommendation == LessonLifecycleRecommendations.PromotionCandidate)
                {
                    promoCandidates.Add(entry);
                }
                else if (recommendation == LessonLifecycleRecommendations.RetirementCandidate)
                {
                    retireCandidates.Add(entry);
                }
            }

            return new RepoLessonLifecycleReport
            {
                EvaluatedAtUtc = now,
                BaselineReworkRate = Math.Round(baseline, 4),
                TotalLessons = entries.Count,
                ActiveCount = entries.Count(e => e.LifecycleStatus == LessonLifecycleStatuses.Active),
                CandidatePromotionCount = entries.Count(e => e.LifecycleStatus == LessonLifecycleStatuses.CandidatePromotion),
                PromotedCount = entries.Count(e => e.LifecycleStatus == LessonLifecycleStatuses.Promoted),
                RetiredCount = entries.Count(e => e.LifecycleStatus == LessonLifecycleStatuses.Retired),
                RetirementCandidateCount = retireCandidates.Count,
                PromotionCandidates = promoCandidates.OrderByDescending(e => e.MdlUtilityScore).ThenBy(e => e.LessonId).ToList(),
                RetirementCandidates = retireCandidates.OrderBy(e => e.MdlUtilityScore).ThenBy(e => e.LessonId).ToList(),
                Entries = entries
            };
        });

        if (anyPersistedChange)
        {
            _notifier?.NotifyChanged("repo_knowledge_updated");
        }

        return report;
    }

    private void EnsureUsageStatsTable(SqliteConnection conn, SqliteTransaction? tx)
    {
        if (_usageStatsTableEnsured && tx is null)
        {
            return;
        }

        using SqliteCommand cmd = CreateCommand(conn, tx, """
            CREATE TABLE IF NOT EXISTS RepoLessonUsageStats (
                LessonId INTEGER PRIMARY KEY,
                InjectedCount INTEGER NOT NULL DEFAULT 0,
                DistinctTaskIdsJson TEXT NOT NULL DEFAULT '[]',
                SubsequentReworkCount INTEGER NOT NULL DEFAULT 0,
                SubsequentSuccessCount INTEGER NOT NULL DEFAULT 0,
                LifecycleStatus TEXT NOT NULL DEFAULT 'Active',
                PromotedTargetRef TEXT NULL,
                LastInjectedAtUtc TEXT NULL,
                UpdatedAtUtc TEXT NOT NULL,
                FOREIGN KEY (LessonId) REFERENCES RepoLessons(Id) ON DELETE CASCADE
            );

            CREATE INDEX IF NOT EXISTS IX_RepoLessonUsageStats_Status
                ON RepoLessonUsageStats(LifecycleStatus, InjectedCount DESC);
            """);
        cmd.ExecuteNonQuery();
        if (tx is null)
        {
            _usageStatsTableEnsured = true;
        }
    }

    private static void EnsureLessonExists(SqliteConnection conn, SqliteTransaction? tx, long lessonId)
    {
        using SqliteCommand cmd = CreateCommand(conn, tx, "SELECT COUNT(1) FROM RepoLessons WHERE Id = $id;");
        cmd.Parameters.AddWithValue("$id", lessonId);
        long count = Convert.ToInt64(cmd.ExecuteScalar() ?? 0L, CultureInfo.InvariantCulture);
        if (count == 0)
        {
            throw new KeyNotFoundException($"找不到仓库教训 #{lessonId}。");
        }
    }

    private RepoLessonUsageStats? ReadLessonUsageStatsById(SqliteConnection conn, SqliteTransaction? tx, long lessonId)
    {
        using SqliteCommand cmd = CreateCommand(conn, tx, """
            SELECT LessonId, InjectedCount, DistinctTaskIdsJson, SubsequentReworkCount, SubsequentSuccessCount,
                   LifecycleStatus, PromotedTargetRef, LastInjectedAtUtc, UpdatedAtUtc
            FROM RepoLessonUsageStats
            WHERE LessonId = $lessonId;
            """);
        cmd.Parameters.AddWithValue("$lessonId", lessonId);
        using SqliteDataReader reader = cmd.ExecuteReader();
        return reader.Read() ? ReadLessonUsageStats(reader) : null;
    }

    private List<RepoLessonUsageStats> ReadAllLessonUsageStats(SqliteConnection conn, SqliteTransaction? tx)
    {
        List<RepoLessonUsageStats> list = [];
        using SqliteCommand cmd = CreateCommand(conn, tx, """
            SELECT LessonId, InjectedCount, DistinctTaskIdsJson, SubsequentReworkCount, SubsequentSuccessCount,
                   LifecycleStatus, PromotedTargetRef, LastInjectedAtUtc, UpdatedAtUtc
            FROM RepoLessonUsageStats
            ORDER BY LessonId ASC;
            """);
        using SqliteDataReader reader = cmd.ExecuteReader();
        while (reader.Read())
        {
            list.Add(ReadLessonUsageStats(reader));
        }

        return list;
    }

    private static void UpsertLessonUsageStats(SqliteConnection conn, SqliteTransaction? tx, RepoLessonUsageStats stats)
    {
        string taskIdsJson = JsonSerializer.Serialize(stats.DistinctTaskIds, BoardJsonOptions.McpCompact);
        stats.DistinctTaskIdsJson = taskIdsJson;

        using SqliteCommand cmd = CreateCommand(conn, tx, """
            INSERT INTO RepoLessonUsageStats (
                LessonId, InjectedCount, DistinctTaskIdsJson, SubsequentReworkCount, SubsequentSuccessCount,
                LifecycleStatus, PromotedTargetRef, LastInjectedAtUtc, UpdatedAtUtc
            ) VALUES (
                $lessonId, $injectedCount, $distinctTaskIdsJson, $reworkCount, $successCount,
                $lifecycleStatus, $promotedTargetRef, $lastInjectedAtUtc, $updatedAtUtc
            )
            ON CONFLICT(LessonId) DO UPDATE SET
                InjectedCount = excluded.InjectedCount,
                DistinctTaskIdsJson = excluded.DistinctTaskIdsJson,
                SubsequentReworkCount = excluded.SubsequentReworkCount,
                SubsequentSuccessCount = excluded.SubsequentSuccessCount,
                LifecycleStatus = excluded.LifecycleStatus,
                PromotedTargetRef = excluded.PromotedTargetRef,
                LastInjectedAtUtc = excluded.LastInjectedAtUtc,
                UpdatedAtUtc = excluded.UpdatedAtUtc;
            """);
        cmd.Parameters.AddWithValue("$lessonId", stats.LessonId);
        cmd.Parameters.AddWithValue("$injectedCount", Math.Max(0, stats.InjectedCount));
        cmd.Parameters.AddWithValue("$distinctTaskIdsJson", taskIdsJson);
        cmd.Parameters.AddWithValue("$reworkCount", Math.Max(0, stats.SubsequentReworkCount));
        cmd.Parameters.AddWithValue("$successCount", Math.Max(0, stats.SubsequentSuccessCount));
        cmd.Parameters.AddWithValue("$lifecycleStatus", string.IsNullOrWhiteSpace(stats.LifecycleStatus) ? LessonLifecycleStatuses.Active : stats.LifecycleStatus);
        cmd.Parameters.AddWithValue("$promotedTargetRef", (object?)stats.PromotedTargetRef ?? DBNull.Value);
        cmd.Parameters.AddWithValue("$lastInjectedAtUtc", stats.LastInjectedAtUtc.HasValue ? stats.LastInjectedAtUtc.Value.ToString("O") : DBNull.Value);
        cmd.Parameters.AddWithValue("$updatedAtUtc", stats.UpdatedAtUtc.ToString("O"));
        cmd.ExecuteNonQuery();
    }

    private RepoLessonUsageStats ReadLessonUsageStats(SqliteDataReader reader)
    {
        string rawTaskIds = reader.IsDBNull(2) ? "[]" : reader.GetString(2);
        List<long> taskIds = ParseDistinctTaskIdsJson(rawTaskIds);
        return new RepoLessonUsageStats
        {
            LessonId = reader.GetInt64(0),
            InjectedCount = reader.GetInt32(1),
            DistinctTaskIds = taskIds,
            DistinctTaskIdsJson = rawTaskIds,
            SubsequentReworkCount = reader.GetInt32(3),
            SubsequentSuccessCount = reader.GetInt32(4),
            LifecycleStatus = reader.IsDBNull(5) ? LessonLifecycleStatuses.Active : reader.GetString(5),
            PromotedTargetRef = reader.IsDBNull(6) ? null : reader.GetString(6),
            LastInjectedAtUtc = reader.IsDBNull(7)
                ? null
                : DateTimeOffset.Parse(reader.GetString(7), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind),
            UpdatedAtUtc = DateTimeOffset.Parse(reader.GetString(8), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind)
        };
    }

    private List<long> ParseDistinctTaskIdsJson(string json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return [];
        }

        try
        {
            List<long>? parsed = JsonSerializer.Deserialize<List<long>>(json, BoardJsonOptions.McpCompact);
            return parsed is null
                ? []
                : parsed.Where(id => id > 0).Distinct().OrderBy(id => id).ToList();
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "解析教训使用统计的 DistinctTaskIdsJson 失败，已回退为空列表。");
            return [];
        }
    }

    private static double ComputeMdlUtilityScore(int distinctTasks, int injectedCount, int successCount, int reworkCount)
    {
        int totalOutcomes = successCount + reworkCount;
        if (totalOutcomes <= 0)
        {
            return Math.Round(distinctTasks * 0.25d, 4);
        }

        double successRatio = (double)successCount / totalOutcomes;
        double reworkRatio = (double)reworkCount / totalOutcomes;
        double compressionBenefit = distinctTasks * successRatio * (1.0d - reworkRatio);
        double noisePenalty = reworkRatio * Math.Max(1, injectedCount) * 0.5d;
        return Math.Round(compressionBenefit - noisePenalty, 4);
    }

    private static (string TargetKind, string TargetRef) BuildSuggestedPromotionTarget(RepoLesson lesson)
    {
        string slug = BuildLessonSlug(lesson);
        string categoryLower = (lesson.Category ?? string.Empty).Trim().ToLowerInvariant();
        bool preferCheckPreset = categoryLower is "ci" or "ci-stability" or "test" or "testing" or "verify" or "lint" or "gate" or "check" or "build" or "security"
            || lesson.Tags.Any(t => t.Trim().ToLowerInvariant() is "ci" or "test" or "lint" or "verify" or "gate" or "check-preset" or "check_preset" or "static-analysis");

        return preferCheckPreset
            ? ("CheckPreset", $"CheckPreset:{slug}")
            : ("Skill", $"repo:.agentboard/skills/{slug}/SKILL.md");
    }

    private static string BuildLessonSlug(RepoLesson lesson)
    {
        StringBuilder sb = new();
        bool prevDash = false;
        foreach (char ch in lesson.Title)
        {
            if (ch is >= 'a' and <= 'z' or >= 'A' and <= 'Z' or >= '0' and <= '9')
            {
                sb.Append(char.ToLowerInvariant(ch));
                prevDash = false;
            }
            else if (sb.Length > 0 && !prevDash)
            {
                sb.Append('-');
                prevDash = true;
            }

            if (sb.Length >= 40)
            {
                break;
            }
        }

        string slug = sb.ToString().Trim('-');
        return string.IsNullOrWhiteSpace(slug) ? $"lesson-{lesson.Id}" : slug;
    }

    public void TryIndexTaskQuietly(TaskItem task, string? walkthroughText = null)
    {
        try
        {
            IndexTask(task, walkthroughText);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "静默索引工单 #{TaskId} 至知识库失败（已跳过，不阻断主生命周期）。", task?.Id);
        }
    }

    public void IndexTask(TaskItem task, string? walkthroughText = null)
    {
        ArgumentNullException.ThrowIfNull(task);
        if (!_fts5Available)
        {
            return;
        }

        string? resolvedWalkthrough = walkthroughText ?? TryLoadTaskWalkthroughText(task);
        string body = BuildTaskIndexBody(task, resolvedWalkthrough);
        string tags = $"status:{task.Status} adapter:{task.AdapterName} mode:{task.ExecutionMode}";

        _scope.ExecuteWithConnection((conn, tx) =>
        {
            TryUpsertFtsRow(
                conn,
                tx,
                sourceKind: "task",
                sourceId: $"task:{task.Id}",
                taskId: task.Id,
                title: $"#{task.Id} {task.Title}",
                body: body,
                tags: tags);
            return 0;
        });
    }

    public void TryIndexParentAuditQuietly(TaskParentAuditRound round, string? taskTitle = null)
    {
        try
        {
            IndexParentAudit(round, taskTitle);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "静默索引父单 #{TaskId} 第 {Round} 轮审计至知识库失败（已跳过）。", round?.TaskId, round?.RoundNumber);
        }
    }

    public void IndexParentAudit(TaskParentAuditRound round, string? taskTitle = null)
    {
        ArgumentNullException.ThrowIfNull(round);
        if (!_fts5Available)
        {
            return;
        }

        string titlePrefix = string.IsNullOrWhiteSpace(taskTitle) ? $"父单 #{round.TaskId}" : $"父单 #{round.TaskId} {taskTitle.Trim()}";
        string body = BuildAuditIndexBody(round);
        _scope.ExecuteWithConnection((conn, tx) =>
        {
            TryUpsertFtsRow(
                conn,
                tx,
                sourceKind: "audit",
                sourceId: $"audit:{round.TaskId}:{round.RoundNumber}",
                taskId: round.TaskId,
                title: $"{titlePrefix} 独立审计 R{round.RoundNumber} ({round.Verdict})",
                body: body,
                tags: $"audit verdict:{round.Verdict}");
            return 0;
        });
    }

    /// <summary>
    /// 静默将终态工作流运行摘要索引进 TaskKnowledgeFts（仅全文索引，绝不写入 RepoLessons）。
    /// </summary>
    public void TryIndexWorkflowRunQuietly(
        string runId,
        string workflowId,
        string? workflowName,
        string status,
        long? taskId,
        string? outcomeSummary,
        string? stepSummaryText = null,
        string? tags = null)
    {
        try
        {
            IndexWorkflowRun(runId, workflowId, workflowName, status, taskId, outcomeSummary, stepSummaryText, tags);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "静默索引工作流运行 {RunId}（Workflow={WorkflowId}）至知识库失败（已跳过）。", runId, workflowId);
        }
    }

    public void IndexWorkflowRun(
        string runId,
        string workflowId,
        string? workflowName,
        string status,
        long? taskId,
        string? outcomeSummary,
        string? stepSummaryText = null,
        string? tags = null)
    {
        if (string.IsNullOrWhiteSpace(runId) || !_fts5Available)
        {
            return;
        }

        string displayName = string.IsNullOrWhiteSpace(workflowName) ? workflowId : workflowName.Trim();
        string title = taskId.HasValue
            ? $"工作流 #{taskId.Value} {displayName} ({status})"
            : $"工作流 {displayName} ({status})";

        StringBuilder body = new();
        body.AppendLine($"[工作流] {workflowId} | RunId={runId} | Status={status}");
        if (!string.IsNullOrWhiteSpace(outcomeSummary))
        {
            string trimmedOutcome = outcomeSummary.Trim();
            body.AppendLine($"[运行结论] {(trimmedOutcome.Length > 2000 ? trimmedOutcome[..2000] : trimmedOutcome)}");
        }
        if (!string.IsNullOrWhiteSpace(stepSummaryText))
        {
            string trimmedSteps = stepSummaryText.Trim();
            body.AppendLine($"[步骤摘要] {(trimmedSteps.Length > 4000 ? trimmedSteps[..4000] : trimmedSteps)}");
        }

        string effectiveTags = string.IsNullOrWhiteSpace(tags)
            ? $"workflow:{workflowId} status:{status}"
            : $"workflow:{workflowId} status:{status} {tags.Trim()}";

        _scope.ExecuteWithConnection((conn, tx) =>
        {
            TryUpsertFtsRow(
                conn,
                tx,
                sourceKind: "workflow",
                sourceId: $"workflow:{runId.Trim()}",
                taskId: taskId,
                title: title,
                body: body.ToString().Trim(),
                tags: effectiveTags);
            return 0;
        });
    }

    public KnowledgeReindexResult RebuildIndex()
    {
        if (!_fts5Available)
        {
            return new KnowledgeReindexResult(0, 0, 0, Fts5Available: false);
        }

        IReadOnlyList<TaskItem> tasks = _taskRepository.GetAllTasks();
        Dictionary<long, string> taskTitles = tasks.ToDictionary(t => t.Id, t => t.Title);

        int tasksIndexed = 0;
        int lessonsIndexed = 0;
        int auditsIndexed = 0;

        _taskRepository.ExecuteInTransaction(() =>
        {
            _scope.ExecuteWithConnection((conn, tx) =>
            {
                using (SqliteCommand clearCmd = CreateCommand(conn, tx, "DELETE FROM TaskKnowledgeFts;"))
                {
                    clearCmd.ExecuteNonQuery();
                }

                foreach (TaskItem task in tasks)
                {
                    string? walkthrough = TryLoadTaskWalkthroughText(task);
                    TryUpsertFtsRow(
                        conn,
                        tx,
                        sourceKind: "task",
                        sourceId: $"task:{task.Id}",
                        taskId: task.Id,
                        title: $"#{task.Id} {task.Title}",
                        body: BuildTaskIndexBody(task, walkthrough),
                        tags: $"status:{task.Status} adapter:{task.AdapterName} mode:{task.ExecutionMode}");
                    tasksIndexed++;

                    if (_governanceRepository is not null)
                    {
                        foreach (TaskParentAuditRound round in _governanceRepository.GetParentAuditRounds(task.Id))
                        {
                            string tTitle = taskTitles.TryGetValue(round.TaskId, out string? t) ? t : string.Empty;
                            TryUpsertFtsRow(
                                conn,
                                tx,
                                sourceKind: "audit",
                                sourceId: $"audit:{round.TaskId}:{round.RoundNumber}",
                                taskId: round.TaskId,
                                title: $"父单 #{round.TaskId} {tTitle} 独立审计 R{round.RoundNumber} ({round.Verdict})",
                                body: BuildAuditIndexBody(round),
                                tags: $"audit verdict:{round.Verdict}");
                            auditsIndexed++;
                        }
                    }
                }

                List<RepoLesson> lessons = [];
                using (SqliteCommand lessonCmd = CreateCommand(conn, tx, """
                    SELECT Id, Category, Title, Content, SourceTaskId, TagsJson, CreatedBy, CreatedAtUtc, UpdatedAtUtc
                    FROM RepoLessons
                    ORDER BY Id ASC;
                    """))
                {
                    using SqliteDataReader reader = lessonCmd.ExecuteReader();
                    while (reader.Read())
                    {
                        lessons.Add(ReadLesson(reader));
                    }
                }

                foreach (RepoLesson lesson in lessons)
                {
                    TryUpsertFtsRow(
                        conn,
                        tx,
                        sourceKind: "lesson",
                        sourceId: $"lesson:{lesson.Id}",
                        taskId: lesson.SourceTaskId,
                        title: lesson.Title,
                        body: $"[{lesson.Category}] {lesson.Content}",
                        tags: string.Join(' ', lesson.Tags));
                    lessonsIndexed++;
                }

                // Re-index terminal workflow runs so RebuildIndex never wipes sourceKind="workflow" entries.
                List<(string RunId, long? TaskId, string WfId, string WfName, string StatusName, string? Outcome, string? LastErr)> terminalRuns = [];
                try
                {
                    using SqliteCommand wfCmd = CreateCommand(conn, tx, """
                        SELECT RunId, TaskId, WorkflowId, WorkflowName, Status, OutcomeSummary, LastError
                        FROM WorkflowRuns
                        WHERE CompletedAtUtc IS NOT NULL
                        ORDER BY UpdatedAtUtc DESC;
                        """);
                    using SqliteDataReader wfReader = wfCmd.ExecuteReader();
                    while (wfReader.Read())
                    {
                        terminalRuns.Add((
                            wfReader.GetString(0),
                            wfReader.IsDBNull(1) ? null : wfReader.GetInt64(1),
                            wfReader.GetString(2),
                            wfReader.GetString(3),
                            wfReader.IsDBNull(4) ? "Terminal" : wfReader.GetValue(4)?.ToString() ?? "Terminal",
                            wfReader.IsDBNull(5) ? null : wfReader.GetString(5),
                            wfReader.IsDBNull(6) ? null : wfReader.GetString(6)));
                    }
                }
                catch (SqliteException)
                {
                    // 极简核心测试库可能尚未初始化 WorkflowRuns 表，跳过即可。
                }

                foreach (var wf in terminalRuns)
                {
                    string displayName = string.IsNullOrWhiteSpace(wf.WfName) ? wf.WfId : wf.WfName.Trim();
                    string title = wf.TaskId.HasValue
                        ? $"工作流 #{wf.TaskId.Value} {displayName} ({wf.StatusName})"
                        : $"工作流 {displayName} ({wf.StatusName})";
                    StringBuilder wfBody = new();
                    wfBody.AppendLine($"[工作流] {wf.WfId} | RunId={wf.RunId} | Status={wf.StatusName}");
                    if (!string.IsNullOrWhiteSpace(wf.Outcome))
                    {
                        string trimmedOutcome = wf.Outcome.Trim();
                        wfBody.AppendLine($"[运行结论] {(trimmedOutcome.Length > 2000 ? trimmedOutcome[..2000] : trimmedOutcome)}");
                    }
                    if (!string.IsNullOrWhiteSpace(wf.LastErr))
                    {
                        string trimmedErr = wf.LastErr.Trim();
                        wfBody.AppendLine($"[错误] {(trimmedErr.Length > 1000 ? trimmedErr[..1000] : trimmedErr)}");
                    }

                    TryUpsertFtsRow(
                        conn,
                        tx,
                        sourceKind: "workflow",
                        sourceId: $"workflow:{wf.RunId.Trim()}",
                        taskId: wf.TaskId,
                        title: title,
                        body: wfBody.ToString().Trim(),
                        tags: $"workflow:{wf.WfId} status:{wf.StatusName}");
                }

                return 0;
            });
        });

        return new KnowledgeReindexResult(tasksIndexed, lessonsIndexed, auditsIndexed, _fts5Available);
    }

    public KnowledgeSearchResult Search(string query, string? sourceKind = null, int limit = 15)
    {
        if (string.IsNullOrWhiteSpace(query))
        {
            return new KnowledgeSearchResult
            {
                Query = string.Empty,
                TotalHits = 0,
                Fts5Used = false,
                FallbackUsed = false,
                Hits = []
            };
        }

        string trimmedQuery = query.Trim();
        int clampedLimit = Math.Clamp(limit, 1, 100);
        string? normalizedKind = NormalizeSourceKind(sourceKind);

        if (_fts5Available)
        {
            EnsureFtsPopulatedLazy();
        }

        List<KnowledgeSearchHit> hits = [];
        bool ftsUsed = false;
        bool fallbackUsed = false;

        List<string> tokens = ExtractQueryTokens(trimmedQuery);
        if (_fts5Available && tokens.Count > 0)
        {
            string andExpr = BuildSafeFts5QueryFromTokens(tokens, useOr: false);
            hits = TryQueryFts5(andExpr, normalizedKind, clampedLimit, out bool okAnd);
            ftsUsed = okAnd;

            if (okAnd && hits.Count == 0 && tokens.Count > 1)
            {
                string orExpr = BuildSafeFts5QueryFromTokens(tokens, useOr: true);
                hits = TryQueryFts5(orExpr, normalizedKind, clampedLimit, out bool okOr);
                ftsUsed = okOr;
            }
        }

        if (hits.Count == 0)
        {
            hits = SearchViaLikeFallback(trimmedQuery, tokens, normalizedKind, clampedLimit);
            fallbackUsed = true;
        }

        return new KnowledgeSearchResult
        {
            Query = trimmedQuery,
            TotalHits = hits.Count,
            Fts5Used = ftsUsed && !fallbackUsed,
            FallbackUsed = fallbackUsed,
            Hits = hits
        };
    }

    private static string BuildSafeFts5QueryFromTokens(List<string> tokens, bool useOr)
    {
        if (tokens.Count == 0)
        {
            return string.Empty;
        }

        string joiner = useOr ? " OR " : " AND ";
        return string.Join(joiner, tokens.Select(t => $"\"{t.Replace("\"", "\"\"", StringComparison.Ordinal)}\""));
    }

    private static List<string> ExtractQueryTokens(string rawQuery)
    {
        List<string> tokens = [];
        StringBuilder current = new();
        foreach (char c in rawQuery)
        {
            if (char.IsLetterOrDigit(c) || c == '_')
            {
                current.Append(c);
            }
            else if (current.Length > 0)
            {
                tokens.Add(current.ToString());
                current.Clear();
            }
        }

        if (current.Length > 0)
        {
            tokens.Add(current.ToString());
        }

        return tokens
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .Take(12)
            .ToList();
    }

    private void EnsureFtsPopulatedLazy()
    {
        bool needsPopulate = _scope.ExecuteWithConnection((conn, tx) =>
        {
            try
            {
                long ftsCount = ExecuteCount(conn, tx, "SELECT COUNT(1) FROM TaskKnowledgeFts;");
                if (ftsCount > 0)
                {
                    return false;
                }

                long taskCount = ExecuteCount(conn, tx, "SELECT COUNT(1) FROM Tasks;");
                long lessonCount = ExecuteCount(conn, tx, "SELECT COUNT(1) FROM RepoLessons;");
                return taskCount > 0 || lessonCount > 0;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "探测 TaskKnowledgeFts FTS5 表失败，已降级为 LIKE 检索。");
                _fts5Available = false;
                return false;
            }
        });

        if (needsPopulate)
        {
            try
            {
                RebuildIndex();
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "延迟重建知识库 FTS5 索引失败，继续走回退检索。");
            }
        }
    }

    private List<KnowledgeSearchHit> TryQueryFts5(
        string ftsMatchExpression,
        string? sourceKind,
        int limit,
        out bool succeeded)
    {
        if (string.IsNullOrWhiteSpace(ftsMatchExpression))
        {
            succeeded = true;
            return [];
        }

        try
        {
            List<KnowledgeSearchHit> hits = _scope.ExecuteWithConnection((conn, tx) =>
            {
                List<KnowledgeSearchHit> rows = [];
                using SqliteCommand cmd = CreateCommand(conn, tx, sourceKind is null
                    ? """
                      SELECT SourceKind, SourceId, TaskId, Title, snippet(TaskKnowledgeFts, 4, '[', ']', '...', 24), Tags, bm25(TaskKnowledgeFts)
                      FROM TaskKnowledgeFts
                      WHERE TaskKnowledgeFts MATCH $match
                      ORDER BY bm25(TaskKnowledgeFts) ASC
                      LIMIT $limit;
                      """
                    : """
                      SELECT SourceKind, SourceId, TaskId, Title, snippet(TaskKnowledgeFts, 4, '[', ']', '...', 24), Tags, bm25(TaskKnowledgeFts)
                      FROM TaskKnowledgeFts
                      WHERE TaskKnowledgeFts MATCH $match AND SourceKind = $kind
                      ORDER BY bm25(TaskKnowledgeFts) ASC
                      LIMIT $limit;
                      """);
                cmd.Parameters.AddWithValue("$match", ftsMatchExpression);
                if (sourceKind is not null)
                {
                    cmd.Parameters.AddWithValue("$kind", sourceKind);
                }
                cmd.Parameters.AddWithValue("$limit", limit);

                using SqliteDataReader reader = cmd.ExecuteReader();
                while (reader.Read())
                {
                    rows.Add(new KnowledgeSearchHit
                    {
                        SourceKind = reader.GetString(0),
                        SourceId = reader.GetString(1),
                        TaskId = reader.IsDBNull(2) ? null : reader.GetInt64(2),
                        Title = reader.IsDBNull(3) ? string.Empty : reader.GetString(3),
                        Snippet = reader.IsDBNull(4) ? string.Empty : reader.GetString(4),
                        Tags = reader.IsDBNull(5) ? string.Empty : reader.GetString(5),
                        Score = reader.IsDBNull(6) ? 0d : Math.Round(-reader.GetDouble(6), 3),
                        MatchMode = "fts5"
                    });
                }
                return rows;
            });

            succeeded = true;
            return hits;
        }
        catch (SqliteException ex)
        {
            _logger.LogDebug(ex, "FTS5 查询执行失败（表达式={Match}），将回退至 LIKE 检索。", ftsMatchExpression);
            succeeded = false;
            return [];
        }
    }

    private List<KnowledgeSearchHit> SearchViaLikeFallback(
        string rawQuery,
        List<string> tokens,
        string? sourceKind,
        int limit)
    {
        List<string> terms = tokens.Count > 0 ? tokens : [rawQuery];
        string primaryTerm = rawQuery.Length <= 80 ? rawQuery : terms[0];
        List<KnowledgeSearchHit> phraseHits = QueryLikeTerms(terms: [primaryTerm], primaryTerm, sourceKind, limit);
        if (phraseHits.Count > 0 || terms.Count <= 1)
        {
            return phraseHits;
        }

        return QueryLikeTerms(terms, terms[0], sourceKind, limit);
    }

    private List<KnowledgeSearchHit> QueryLikeTerms(
        IReadOnlyList<string> terms,
        string highlightTerm,
        string? sourceKind,
        int limit)
    {
        return _scope.ExecuteWithConnection((conn, tx) =>
        {
            List<KnowledgeSearchHit> results = [];

            if (sourceKind is null or "lesson")
            {
                using SqliteCommand cmd = conn.CreateCommand();
                cmd.Transaction = tx;
                string whereClause = BuildLikeAndClause(
                    cmd,
                    terms,
                    "(Title || ' ' || Content || ' ' || Category || ' ' || COALESCE(TagsJson, ''))");
                cmd.CommandText = $"""
                    SELECT Id, Category, Title, Content, SourceTaskId, TagsJson
                    FROM RepoLessons
                    WHERE {whereClause}
                    ORDER BY Id DESC
                    LIMIT $limit;
                    """;
                cmd.Parameters.AddWithValue("$limit", limit);
                using SqliteDataReader reader = cmd.ExecuteReader();
                while (reader.Read())
                {
                    long id = reader.GetInt64(0);
                    string cat = reader.GetString(1);
                    string title = reader.GetString(2);
                    string content = reader.GetString(3);
                    long? sourceTaskId = reader.IsDBNull(4) ? null : reader.GetInt64(4);
                    string tags = string.Join(' ', ReadTagsJson(reader, 5));
                    results.Add(new KnowledgeSearchHit
                    {
                        SourceKind = "lesson",
                        SourceId = $"lesson:{id}",
                        TaskId = sourceTaskId,
                        Title = title,
                        Snippet = BuildExcerpt($"[{cat}] {content}", highlightTerm),
                        Tags = tags,
                        Score = 2.0,
                        MatchMode = "like_fallback"
                    });
                }
            }

            if (sourceKind is null or "task")
            {
                using SqliteCommand cmd = conn.CreateCommand();
                cmd.Transaction = tx;
                string whereClause = BuildLikeAndClause(
                    cmd,
                    terms,
                    "(Title || ' ' || Description || ' ' || COALESCE(PlanSummary, '') || ' ' || COALESCE(CompletionSummary, ''))");
                cmd.CommandText = $"""
                    SELECT Id, Title, Description, PlanSummary, CompletionSummary, Status, AdapterName
                    FROM Tasks
                    WHERE {whereClause}
                    ORDER BY Id DESC
                    LIMIT $limit;
                    """;
                cmd.Parameters.AddWithValue("$limit", limit);
                using SqliteDataReader reader = cmd.ExecuteReader();
                while (reader.Read())
                {
                    long id = reader.GetInt64(0);
                    string title = reader.GetString(1);
                    string desc = reader.GetString(2);
                    string? plan = reader.IsDBNull(3) ? null : reader.GetString(3);
                    string? completion = reader.IsDBNull(4) ? null : reader.GetString(4);
                    string combined = string.Join('\n', new[] { completion, plan, desc }.Where(s => !string.IsNullOrWhiteSpace(s)));
                    results.Add(new KnowledgeSearchHit
                    {
                        SourceKind = "task",
                        SourceId = $"task:{id}",
                        TaskId = id,
                        Title = $"#{id} {title}",
                        Snippet = BuildExcerpt(combined, highlightTerm),
                        Tags = $"adapter:{reader.GetString(6)}",
                        Score = 1.5,
                        MatchMode = "like_fallback"
                    });
                }
            }

            if (sourceKind is null or "audit")
            {
                using SqliteCommand cmd = conn.CreateCommand();
                cmd.Transaction = tx;
                string whereClause = BuildLikeAndClause(
                    cmd,
                    terms,
                    "(COALESCE(Summary, '') || ' ' || COALESCE(FindingsJson, ''))");
                cmd.CommandText = $"""
                    SELECT TaskId, RoundNumber, Verdict, Summary, FindingsJson
                    FROM TaskParentAuditRounds
                    WHERE {whereClause}
                    ORDER BY Id DESC
                    LIMIT $limit;
                    """;
                cmd.Parameters.AddWithValue("$limit", limit);
                using SqliteDataReader reader = cmd.ExecuteReader();
                while (reader.Read())
                {
                    long taskId = reader.GetInt64(0);
                    int roundNum = reader.GetInt32(1);
                    int verdict = reader.GetInt32(2);
                    string? summary = reader.IsDBNull(3) ? null : reader.GetString(3);
                    string? findings = reader.IsDBNull(4) ? null : reader.GetString(4);
                    string combined = string.Join('\n', new[] { summary, findings }.Where(s => !string.IsNullOrWhiteSpace(s)));
                    results.Add(new KnowledgeSearchHit
                    {
                        SourceKind = "audit",
                        SourceId = $"audit:{taskId}:{roundNum}",
                        TaskId = taskId,
                        Title = $"父单 #{taskId} 独立审计 R{roundNum} ({(Enums.Enum_ReviewVerdict)verdict})",
                        Snippet = BuildExcerpt(combined, highlightTerm),
                        Tags = "audit",
                        Score = 1.0,
                        MatchMode = "like_fallback"
                    });
                }
            }

            if (sourceKind is null or "workflow")
            {
                try
                {
                    using SqliteCommand cmd = conn.CreateCommand();
                    cmd.Transaction = tx;
                    string whereClause = BuildLikeAndClause(
                        cmd,
                        terms,
                        "(WorkflowId || ' ' || WorkflowName || ' ' || COALESCE(OutcomeSummary, '') || ' ' || COALESCE(LastError, ''))");
                    cmd.CommandText = $"""
                        SELECT RunId, TaskId, WorkflowId, WorkflowName, Status, OutcomeSummary, LastError
                        FROM WorkflowRuns
                        WHERE CompletedAtUtc IS NOT NULL AND {whereClause}
                        ORDER BY UpdatedAtUtc DESC
                        LIMIT $limit;
                        """;
                    cmd.Parameters.AddWithValue("$limit", limit);
                    using SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {
                        string runId = reader.GetString(0);
                        long? taskId = reader.IsDBNull(1) ? null : reader.GetInt64(1);
                        string wfId = reader.GetString(2);
                        string wfName = reader.GetString(3);
                        int statusVal = reader.GetInt32(4);
                        string? outcome = reader.IsDBNull(5) ? null : reader.GetString(5);
                        string? lastErr = reader.IsDBNull(6) ? null : reader.GetString(6);
                        string combined = string.Join('\n', new[] { outcome, lastErr }.Where(s => !string.IsNullOrWhiteSpace(s)));
                        results.Add(new KnowledgeSearchHit
                        {
                            SourceKind = "workflow",
                            SourceId = $"workflow:{runId}",
                            TaskId = taskId,
                            Title = taskId.HasValue ? $"工作流 #{taskId.Value} {wfName}" : $"工作流 {wfName}",
                            Snippet = BuildExcerpt(combined, highlightTerm),
                            Tags = $"workflow:{wfId} status:{statusVal}",
                            Score = 1.2,
                            MatchMode = "like_fallback"
                        });
                    }
                }
                catch (SqliteException)
                {
                    // 极简核心测试库可能尚未初始化 WorkflowRuns 表，跳过即可。
                }
            }

            return results
                .OrderByDescending(h => h.Score)
                .ThenByDescending(h => h.TaskId ?? 0)
                .Take(limit)
                .ToList();
        });
    }

    private static string BuildLikeAndClause(SqliteCommand cmd, IReadOnlyList<string> terms, string columnExpr)
    {
        List<string> clauses = new(terms.Count);
        for (int i = 0; i < terms.Count; i++)
        {
            string paramName = $"$pat{i}";
            clauses.Add($"{columnExpr} LIKE {paramName} ESCAPE '\\' COLLATE NOCASE");
            cmd.Parameters.AddWithValue(paramName, $"%{EscapeLikePattern(terms[i])}%");
        }

        return string.Join(" AND ", clauses);
    }

    private void TryUpsertFtsRow(
        SqliteConnection conn,
        SqliteTransaction? tx,
        string sourceKind,
        string sourceId,
        long? taskId,
        string title,
        string body,
        string tags)
    {
        if (!_fts5Available)
        {
            return;
        }

        try
        {
            using (SqliteCommand deleteCmd = CreateCommand(conn, tx, "DELETE FROM TaskKnowledgeFts WHERE SourceId = $sourceId;"))
            {
                deleteCmd.Parameters.AddWithValue("$sourceId", sourceId);
                deleteCmd.ExecuteNonQuery();
            }

            using SqliteCommand insertCmd = CreateCommand(conn, tx, """
                INSERT INTO TaskKnowledgeFts (SourceKind, SourceId, TaskId, Title, Body, Tags)
                VALUES ($sourceKind, $sourceId, $taskId, $title, $body, $tags);
                """);
            insertCmd.Parameters.AddWithValue("$sourceKind", sourceKind);
            insertCmd.Parameters.AddWithValue("$sourceId", sourceId);
            insertCmd.Parameters.AddWithValue("$taskId", (object?)taskId ?? DBNull.Value);
            insertCmd.Parameters.AddWithValue("$title", title);
            insertCmd.Parameters.AddWithValue("$body", body);
            insertCmd.Parameters.AddWithValue("$tags", tags);
            insertCmd.ExecuteNonQuery();
        }
        catch (SqliteException ex)
        {
            _logger.LogWarning(ex, "写入 TaskKnowledgeFts FTS5 索引失败（SourceId={SourceId}），后续将降级为 LIKE 检索。", sourceId);
            _fts5Available = false;
        }
    }

    private string? TryLoadTaskWalkthroughText(TaskItem task)
    {
        if (_storageService is null || string.IsNullOrWhiteSpace(task.WalkthroughDocPath))
        {
            return null;
        }

        try
        {
            (_, string text, _, _, _) = _storageService.ReadTextDocument(task.Id, task.WalkthroughDocPath);
            if (string.IsNullOrWhiteSpace(text))
            {
                return null;
            }

            return text.Length > MAX_WALKTHROUGH_INDEX_CHARS
                ? text[..MAX_WALKTHROUGH_INDEX_CHARS]
                : text;
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "读取工单 #{TaskId} Walkthrough 文档（{Path}）用于知识索引失败。", task.Id, task.WalkthroughDocPath);
            return null;
        }
    }

    private static string BuildTaskIndexBody(TaskItem task, string? walkthroughText)
    {
        StringBuilder sb = new();
        if (!string.IsNullOrWhiteSpace(task.CompletionSummary))
        {
            sb.AppendLine($"[交付总结] {task.CompletionSummary.Trim()}");
        }
        if (!string.IsNullOrWhiteSpace(task.PlanSummary))
        {
            sb.AppendLine($"[方案摘要] {task.PlanSummary.Trim()}");
        }
        if (!string.IsNullOrWhiteSpace(task.Description))
        {
            string desc = task.Description.Trim();
            sb.AppendLine(desc.Length > 4000 ? desc[..4000] : desc);
        }
        if (!string.IsNullOrWhiteSpace(walkthroughText))
        {
            sb.AppendLine($"[Walkthrough] {walkthroughText.Trim()}");
        }
        return sb.ToString().Trim();
    }

    private static string BuildAuditIndexBody(TaskParentAuditRound round)
    {
        StringBuilder sb = new();
        if (!string.IsNullOrWhiteSpace(round.Summary))
        {
            sb.AppendLine(round.Summary.Trim());
        }
        if (round.Findings.Count > 0)
        {
            sb.AppendLine(string.Join("\n", round.Findings));
        }
        return sb.ToString().Trim();
    }

    private static string BuildExcerpt(string text, string term, int maxLength = 220)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return string.Empty;
        }

        string normalized = text.Replace("\r\n", " ", StringComparison.Ordinal).Replace('\n', ' ').Trim();
        int idx = string.IsNullOrWhiteSpace(term)
            ? -1
            : normalized.IndexOf(term, StringComparison.OrdinalIgnoreCase);
        if (idx < 0 || normalized.Length <= maxLength)
        {
            return normalized.Length <= maxLength ? normalized : normalized[..maxLength] + "...";
        }

        int start = Math.Max(0, idx - maxLength / 3);
        int len = Math.Min(maxLength, normalized.Length - start);
        string prefix = start > 0 ? "..." : string.Empty;
        string suffix = start + len < normalized.Length ? "..." : string.Empty;
        return $"{prefix}{normalized.Substring(start, len)}{suffix}";
    }

    private static string EscapeLikePattern(string input)
    {
        return input
            .Replace("\\", "\\\\", StringComparison.Ordinal)
            .Replace("%", "\\%", StringComparison.Ordinal)
            .Replace("_", "\\_", StringComparison.Ordinal);
    }

    private static string? NormalizeSourceKind(string? sourceKind)
    {
        if (string.IsNullOrWhiteSpace(sourceKind))
        {
            return null;
        }

        string trimmed = sourceKind.Trim().ToLowerInvariant();
        return trimmed switch
        {
            "task" or "lesson" or "audit" or "workflow" => trimmed,
            "all" => null,
            _ => throw new ArgumentException($"不支持的知识来源筛选：{sourceKind}（仅支持 all/task/lesson/audit/workflow）。", nameof(sourceKind))
        };
    }

    private static long ExecuteCount(SqliteConnection conn, SqliteTransaction? tx, string sql)
    {
        using SqliteCommand cmd = CreateCommand(conn, tx, sql);
        object? val = cmd.ExecuteScalar();
        return val is null or DBNull ? 0L : Convert.ToInt64(val, CultureInfo.InvariantCulture);
    }

    private RepoLesson ReadLesson(SqliteDataReader reader) => new()
    {
        Id = reader.GetInt64(0),
        Category = reader.GetString(1),
        Title = reader.GetString(2),
        Content = reader.GetString(3),
        SourceTaskId = reader.IsDBNull(4) ? null : reader.GetInt64(4),
        Tags = ReadTagsJson(reader, 5),
        CreatedBy = reader.IsDBNull(6) ? null : reader.GetString(6),
        CreatedAtUtc = DateTimeOffset.Parse(reader.GetString(7), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind),
        UpdatedAtUtc = DateTimeOffset.Parse(reader.GetString(8), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind)
    };

    private List<string> ReadTagsJson(SqliteDataReader reader, int ordinal)
    {
        if (reader.IsDBNull(ordinal))
        {
            return [];
        }

        try
        {
            return JsonSerializer.Deserialize<List<string>>(reader.GetString(ordinal), BoardJsonOptions.McpCompact) ?? [];
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "解析仓库教训 TagsJson 失败，已回退为空标签列表。");
            return [];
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
}
