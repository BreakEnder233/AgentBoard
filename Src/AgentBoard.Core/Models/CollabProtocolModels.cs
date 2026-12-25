namespace AgentBoard.Core.Models;

/// <summary>
/// SQLite 持久化幂等执行台账记录（主键 (RepoId, Tool, IdempotencyKey)，24h TTL 自动清理）。
/// </summary>
public sealed class CliIdempotencyRecord
{
    public string RepoId { get; set; } = string.Empty;
    public string Tool { get; set; } = string.Empty;
    public string IdempotencyKey { get; set; } = string.Empty;
    public string RequestSha256 { get; set; } = string.Empty;
    public int HttpStatusCode { get; set; } = 200;
    public string ResponseDataJson { get; set; } = "null";
    public string ResponseText { get; set; } = string.Empty;
    public string ReceiptId { get; set; } = string.Empty;
    public long? BoundTaskId { get; set; }
    public long? RevisionBefore { get; set; }
    public long? RevisionAfter { get; set; }
    public bool? Verified { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
    public DateTimeOffset ExpiresAtUtc { get; set; }
}

public enum CliIdempotencyLookupStatus
{
    Miss,
    ReplayHit,
    DigestConflict
}

public sealed record CliIdempotencyLookupResult(
    CliIdempotencyLookupStatus Status,
    CliIdempotencyRecord? Record);
