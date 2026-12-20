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

    Task<CommandExecutionResult> RunAsync(
        string fileName,
        IReadOnlyList<string> arguments,
        string workingDirectory,
        TimeSpan timeout,
        ProcessExecutionOptions? options,
        CancellationToken cancellationToken) =>
        RunAsync(fileName, arguments, workingDirectory, timeout, cancellationToken);

    Task<CommandExecutionResult> RunShellCommandAsync(
        string shellCommand,
        string workingDirectory,
        TimeSpan timeout,
        CancellationToken cancellationToken);

    Task<CommandExecutionResult> RunShellCommandAsync(
        string shellCommand,
        string workingDirectory,
        TimeSpan timeout,
        ProcessExecutionOptions? options,
        CancellationToken cancellationToken) =>
        RunShellCommandAsync(shellCommand, workingDirectory, timeout, cancellationToken);

    Task<RawCommandExecutionResult> RunRawBytesAsync(
        string fileName,
        IReadOnlyList<string> arguments,
        string workingDirectory,
        TimeSpan timeout,
        CancellationToken cancellationToken) =>
        RunRawBytesAsync(fileName, arguments, workingDirectory, timeout, options: null, cancellationToken);

    async Task<RawCommandExecutionResult> RunRawBytesAsync(
        string fileName,
        IReadOnlyList<string> arguments,
        string workingDirectory,
        TimeSpan timeout,
        ProcessExecutionOptions? options,
        CancellationToken cancellationToken)
    {
        CommandExecutionResult textResult = await RunAsync(
            fileName,
            arguments,
            workingDirectory,
            timeout,
            options,
            cancellationToken).ConfigureAwait(false);
        return new RawCommandExecutionResult
        {
            ExitCode = textResult.ExitCode,
            StandardOutputBytes = System.Text.Encoding.UTF8.GetBytes(textResult.StandardOutput),
            StandardError = textResult.StandardError,
            TimedOut = textResult.TimedOut
        };
    }
}
