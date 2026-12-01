using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

public interface IProcessRunner
{
    Task<CommandExecutionResult> RunAsync(
        string fileName,
        IReadOnlyList<string> arguments,
        string workingDirectory,
        TimeSpan timeout,
        CancellationToken cancellationToken);

    Task<CommandExecutionResult> RunShellCommandAsync(
        string shellCommand,
        string workingDirectory,
        TimeSpan timeout,
        CancellationToken cancellationToken);
}
