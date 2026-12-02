using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class TestRunSpan
{
    public long Id { get; set; }
    public required string RunId { get; set; }
    public long TaskId { get; set; }
    public Enum_TestRunKind Kind { get; set; }
    public string VerifyPreset { get; set; } = string.Empty;
    public DateTimeOffset EnqueuedAtUtc { get; set; }
    public DateTimeOffset? StartedAtUtc { get; set; }
    public DateTimeOffset? EndedAtUtc { get; set; }
    public Enum_TestRunStatus Status { get; set; }
}
