namespace AgentBoard.Server.Services;

internal sealed class TestRunStepSpec
{
    public required string DisplayCommand { get; init; }
    public string? ShellCommand { get; init; }
    public string? Executable { get; init; }
    public IReadOnlyList<string>? Arguments { get; init; }
}
