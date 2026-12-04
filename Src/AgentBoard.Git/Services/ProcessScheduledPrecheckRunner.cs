using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 基于子进程（Windows 优先 pwsh/powershell，非 Windows 使用 bash）执行定时任务本地前置检查，
/// 超时时自动强杀整个进程树并捕获标准输出与标准错误。
/// </summary>
public sealed class ProcessScheduledPrecheckRunner : IScheduledPrecheckRunner
{
    private static readonly IReadOnlyDictionary<string, string> DefaultEnvVars = new Dictionary<string, string>
    {
        ["PYTHONUTF8"] = "1",
        ["PYTHONIOENCODING"] = "utf-8"
    };

    private readonly IProcessRunner _processRunner;

    public ProcessScheduledPrecheckRunner(IProcessRunner? processRunner = null)
    {
        _processRunner = processRunner ?? new ProcessRunner();
    }

    public async Task<ScheduledPrecheckExecutionResult> RunAsync(
        string command,
        string workingDirectory,
        TimeSpan timeout,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(command))
        {
            return new ScheduledPrecheckExecutionResult
            {
                ExitCode = -1,
                StartFailed = true,
                ErrorMessage = "前置检查命令为空。"
            };
        }

        if (string.IsNullOrWhiteSpace(workingDirectory) || !Directory.Exists(workingDirectory))
        {
            return new ScheduledPrecheckExecutionResult
            {
                ExitCode = -1,
                StartFailed = true,
                ErrorMessage = $"前置检查工作目录不存在：{workingDirectory}"
            };
        }

        ProcessExecutionOptions options = new()
        {
            EnvironmentVariables = DefaultEnvVars
        };

        try
        {
            CommandExecutionResult raw = await _processRunner.RunShellCommandAsync(
                command,
                workingDirectory,
                timeout,
                options,
                cancellationToken).ConfigureAwait(false);

            return new ScheduledPrecheckExecutionResult
            {
                ExitCode = raw.ExitCode,
                StandardOutput = raw.StandardOutput,
                StandardError = raw.StandardError,
                TimedOut = raw.TimedOut,
                StartFailed = false
            };
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            return new ScheduledPrecheckExecutionResult
            {
                ExitCode = -1,
                StartFailed = true,
                ErrorMessage = ex.Message
            };
        }
    }
}
