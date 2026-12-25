namespace AgentBoard.Core.Models;

public sealed class RepoLesson
{
    public long Id { get; set; }
    public string Category { get; set; } = "general";
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public long? SourceTaskId { get; set; }
    public List<string> Tags { get; set; } = [];
    public string? CreatedBy { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
    public DateTimeOffset UpdatedAtUtc { get; set; }
}

public sealed class RecordRepoLessonRequest
{
    public required string Title { get; set; }
    public required string Content { get; set; }
    public string Category { get; set; } = "general";
    public long? SourceTaskId { get; set; }
    public List<string> Tags { get; set; } = [];
    public string? CreatedBy { get; set; }
}

public sealed class KnowledgeSearchHit
{
    public string SourceKind { get; set; } = string.Empty;
    public string SourceId { get; set; } = string.Empty;
    public long? TaskId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Snippet { get; set; } = string.Empty;
    public string Tags { get; set; } = string.Empty;
    public double Score { get; set; }
    public string MatchMode { get; set; } = "fts5";
}

public sealed class KnowledgeSearchResult
{
    public string Query { get; set; } = string.Empty;
    public int TotalHits { get; set; }
    public bool Fts5Used { get; set; }
    public bool FallbackUsed { get; set; }
    public List<KnowledgeSearchHit> Hits { get; set; } = [];
}

public sealed record RecordRepoLessonsBatchResult(
    IReadOnlyList<RepoLesson> Lessons,
    int InsertedCount,
    int UpdatedCount);

public sealed record KnowledgeReindexResult(
    int TasksIndexed,
    int LessonsIndexed,
    int AuditsIndexed,
    bool Fts5Available);

public static class LessonLifecycleStatuses
{
    public const string Active = "Active";
    public const string CandidatePromotion = "CandidatePromotion";
    public const string Promoted = "Promoted";
    public const string Retired = "Retired";

    public static bool TryNormalize(string? raw, out string normalized)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            normalized = string.Empty;
            return false;
        }

        string compact = raw.Trim()
            .Replace("_", string.Empty, StringComparison.Ordinal)
            .Replace("-", string.Empty, StringComparison.Ordinal)
            .ToLowerInvariant();

        switch (compact)
        {
            case "active":
                normalized = Active;
                return true;
            case "candidatepromotion":
            case "promotioncandidate":
                normalized = CandidatePromotion;
                return true;
            case "promoted":
            case "markpromoted":
                normalized = Promoted;
                return true;
            case "retired":
            case "retire":
                normalized = Retired;
                return true;
            default:
                normalized = string.Empty;
                return false;
        }
    }
}

public static class LessonLifecycleRecommendations
{
    public const string None = "None";
    public const string PromotionCandidate = "PromotionCandidate";
    public const string RetirementCandidate = "RetirementCandidate";
}

public sealed class RepoLessonUsageStats
{
    public long LessonId { get; set; }
    public int InjectedCount { get; set; }
    public List<long> DistinctTaskIds { get; set; } = [];
    public string DistinctTaskIdsJson { get; set; } = "[]";
    public int SubsequentReworkCount { get; set; }
    public int SubsequentSuccessCount { get; set; }
    public string LifecycleStatus { get; set; } = LessonLifecycleStatuses.Active;
    public string? PromotedTargetRef { get; set; }
    public DateTimeOffset? LastInjectedAtUtc { get; set; }
    public DateTimeOffset UpdatedAtUtc { get; set; }

    public int DistinctTaskCount => DistinctTaskIds.Count;
    public int EvaluatedOutcomeCount => SubsequentReworkCount + SubsequentSuccessCount;
    public double? SubsequentReworkRate => EvaluatedOutcomeCount > 0
        ? Math.Round((double)SubsequentReworkCount / EvaluatedOutcomeCount, 4)
        : null;
}

public sealed class RepoLessonLifecycleOptions
{
    public int MinDistinctTasksForPromotion { get; init; } = 3;
    public int MinInjectionsForRetirementCheck { get; init; } = 5;
    public double BaselineReworkRate { get; init; } = 0.35;
    public double PromotionMaxReworkRateDeltaBelowBaseline { get; init; } = 0.15;
    public int StaleUnusedDays { get; init; } = 30;
    public bool PersistStatusTransitions { get; init; } = true;
    public DateTimeOffset? NowUtc { get; init; }
}

public sealed class RepoLessonLifecycleEntry
{
    public long LessonId { get; set; }
    public string Category { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public List<string> Tags { get; set; } = [];
    public string LifecycleStatus { get; set; } = LessonLifecycleStatuses.Active;
    public string Recommendation { get; set; } = LessonLifecycleRecommendations.None;
    public string? RecommendationReason { get; set; }
    public string? SuggestedTargetKind { get; set; }
    public string? SuggestedTargetRef { get; set; }
    public string? PromotedTargetRef { get; set; }
    public int InjectedCount { get; set; }
    public int DistinctTaskCount { get; set; }
    public List<long> DistinctTaskIds { get; set; } = [];
    public int SubsequentReworkCount { get; set; }
    public int SubsequentSuccessCount { get; set; }
    public double? SubsequentReworkRate { get; set; }
    public double MdlUtilityScore { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
    public DateTimeOffset UpdatedAtUtc { get; set; }
    public DateTimeOffset? LastInjectedAtUtc { get; set; }
}

public sealed class RepoLessonLifecycleReport
{
    public DateTimeOffset EvaluatedAtUtc { get; set; }
    public double BaselineReworkRate { get; set; }
    public int TotalLessons { get; set; }
    public int ActiveCount { get; set; }
    public int CandidatePromotionCount { get; set; }
    public int PromotedCount { get; set; }
    public int RetiredCount { get; set; }
    public int RetirementCandidateCount { get; set; }
    public List<RepoLessonLifecycleEntry> PromotionCandidates { get; set; } = [];
    public List<RepoLessonLifecycleEntry> RetirementCandidates { get; set; } = [];
    public List<RepoLessonLifecycleEntry> Entries { get; set; } = [];
}
