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
