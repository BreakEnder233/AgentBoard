namespace AgentBoard.Server.Logging;

public sealed class BoardLogEntry
{
    public long Id { get; init; }
    public DateTimeOffset TimestampUtc { get; init; }
    public string Level { get; init; } = string.Empty;
    public string Category { get; init; } = string.Empty;
    public int EventId { get; init; }
    public string Message { get; init; } = string.Empty;
    public string? Exception { get; init; }
    public long? TaskId { get; init; }
}
