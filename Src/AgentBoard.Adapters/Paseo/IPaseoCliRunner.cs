namespace AgentBoard.Adapters.Paseo;

public interface IPaseoCliRunner
{
    bool IsCliInstalled { get; }
    bool SupportsDirectMultiLineArgs { get; }
    string? ResolvedCliPath { get; }

    Task<PaseoCliResult> RunAsync(
        IReadOnlyList<string> arguments,
        string? workingDirectory,
        CancellationToken cancellationToken);
}
