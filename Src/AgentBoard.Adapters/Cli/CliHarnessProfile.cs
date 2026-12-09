namespace AgentBoard.Adapters.Cli;

public sealed class CliHarnessProfile
{
    public required string Name { get; init; }
    public required string Executable { get; init; }
    public required IReadOnlyList<string> ArgumentTemplates { get; init; }
    public IReadOnlyList<string> ResumeArgumentTemplates { get; init; } = [];
    public IReadOnlyList<string> StdinArgumentTemplates { get; init; } = [];
    public IReadOnlyList<string> StdinResumeArgumentTemplates { get; init; } = [];
    public bool UseGuidSessionId { get; init; }
    public string OpenHintTemplate { get; init; } = string.Empty;
}
