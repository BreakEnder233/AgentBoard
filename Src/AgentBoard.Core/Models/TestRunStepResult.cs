using System.Text.Json.Serialization;

namespace AgentBoard.Core.Models;

public sealed class TestRunStepResult
{
    public required string Command { get; init; }
    public required int ExitCode { get; init; }
    public required bool Succeeded { get; init; }
    public required long DurationMs { get; init; }
    public string OutputSnippet { get; init; } = string.Empty;
    public int AllocatedCores { get; init; }

    [JsonIgnore]
    public ParsedTestReport? CollectedReport { get; init; }
}
