namespace AgentBoard.Git.Models;

public sealed class TaskCommitInfo
{
    public string Hash { get; set; } = string.Empty;
    public string ShortHash { get; set; } = string.Empty;
    public string Subject { get; set; } = string.Empty;
    public string Author { get; set; } = string.Empty;
    public DateTimeOffset CommittedAtUtc { get; set; }
}
