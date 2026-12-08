namespace AgentBoard.Server.Logging;

public sealed class BoardLogFileInfo
{
    public string Kind { get; init; } = "server";
    public string FileName { get; init; } = string.Empty;
    public string FullPath { get; init; } = string.Empty;
    public long SizeBytes { get; init; }
    public DateTimeOffset LastModifiedUtc { get; init; }
}
