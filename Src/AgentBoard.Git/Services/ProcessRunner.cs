using System.Diagnostics;
using System.Text;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

public sealed class ProcessRunner : IProcessRunner
{
    private static readonly TimeSpan TimeoutStreamDrainWait = TimeSpan.FromSeconds(2);
    private static readonly TimeSpan CancelStreamDrainWait = TimeSpan.FromMilliseconds(500);

    public Task<CommandExecutionResult> RunAsync(
        string fileName,
        IReadOnlyList<string> arguments,
        string workingDirectory,
        TimeSpan timeout,
        CancellationToken cancellationToken) =>
        RunAsync(fileName, arguments, workingDirectory, timeout, options: null, cancellationToken);

    public async Task<CommandExecutionResult> RunAsync(
        string fileName,
        IReadOnlyList<string> arguments,
        string workingDirectory,
        TimeSpan timeout,
        ProcessExecutionOptions? options,
        CancellationToken cancellationToken)
    {
        ProcessStartInfo startInfo = new()
        {
            FileName = fileName,
            WorkingDirectory = workingDirectory,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true,
            StandardOutputEncoding = Encoding.UTF8,
            StandardErrorEncoding = Encoding.UTF8
        };

        IReadOnlyList<string> effectiveArguments = ProcessExecutionPolicyHelper.ApplyCommandPoliciesToArguments(
            fileName,
            arguments,
            options);
        foreach (string argument in effectiveArguments)
        {
            startInfo.ArgumentList.Add(argument);
        }

        ProcessExecutionPolicyHelper.ApplyStartInfoOptions(startInfo, options);

        using Process process = new() { StartInfo = startInfo };
        process.Start();
        ProcessExecutionPolicyHelper.ApplyRunningProcessOptions(process, options);

        using CancellationTokenSource streamCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        Task<string> stdoutTask = process.StandardOutput.ReadToEndAsync(streamCts.Token);
        Task<string> stderrTask = process.StandardError.ReadToEndAsync(streamCts.Token);

        bool timedOut = false;
        if (ProcessTimeoutHelper.IsFinite(timeout))
        {
            using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            timeoutCts.CancelAfter(timeout);

            try
            {
                await process.WaitForExitAsync(timeoutCts.Token).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
            {
                timedOut = true;
                TryKillProcessTree(process);
            }
            catch (OperationCanceledException)
            {
                TryKillProcessTree(process);
                await DrainStreamsSafelyOnCancelAsync(stdoutTask, stderrTask, streamCts).ConfigureAwait(false);
                throw;
            }
        }
        else
        {
            try
            {
                await process.WaitForExitAsync(cancellationToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
                TryKillProcessTree(process);
                await DrainStreamsSafelyOnCancelAsync(stdoutTask, stderrTask, streamCts).ConfigureAwait(false);
                throw;
            }
        }

        string stdout;
        string stderr;
        if (timedOut)
        {
            (stdout, stderr) = await DrainTextStreamsBoundedAsync(stdoutTask, stderrTask, streamCts, TimeoutStreamDrainWait).ConfigureAwait(false);
        }
        else
        {
            stdout = await SafeAwaitOutputAsync(stdoutTask).ConfigureAwait(false);
            stderr = await SafeAwaitOutputAsync(stderrTask).ConfigureAwait(false);
        }

        return new CommandExecutionResult
        {
            ExitCode = timedOut ? -1 : process.ExitCode,
            StandardOutput = stdout,
            StandardError = timedOut ? $"{stderr}\n命令执行超时（超过 {timeout.TotalSeconds:F0} 秒）。".Trim() : stderr,
            TimedOut = timedOut
        };
    }

    public Task<RawCommandExecutionResult> RunRawBytesAsync(
        string fileName,
        IReadOnlyList<string> arguments,
        string workingDirectory,
        TimeSpan timeout,
        CancellationToken cancellationToken) =>
        RunRawBytesAsync(fileName, arguments, workingDirectory, timeout, options: null, cancellationToken);

    public async Task<RawCommandExecutionResult> RunRawBytesAsync(
        string fileName,
        IReadOnlyList<string> arguments,
        string workingDirectory,
        TimeSpan timeout,
        ProcessExecutionOptions? options,
        CancellationToken cancellationToken)
    {
        ProcessStartInfo startInfo = new()
        {
            FileName = fileName,
            WorkingDirectory = workingDirectory,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true,
            StandardErrorEncoding = Encoding.UTF8
        };

        IReadOnlyList<string> effectiveArguments = ProcessExecutionPolicyHelper.ApplyCommandPoliciesToArguments(
            fileName,
            arguments,
            options);
        foreach (string argument in effectiveArguments)
        {
            startInfo.ArgumentList.Add(argument);
        }

        ProcessExecutionPolicyHelper.ApplyStartInfoOptions(startInfo, options);

        using Process process = new() { StartInfo = startInfo };
        process.Start();
        ProcessExecutionPolicyHelper.ApplyRunningProcessOptions(process, options);

        using CancellationTokenSource streamCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        Task<byte[]> stdoutTask = ReadAllBytesAsync(process.StandardOutput.BaseStream, streamCts.Token);
        Task<string> stderrTask = process.StandardError.ReadToEndAsync(streamCts.Token);

        bool timedOut = false;
        if (ProcessTimeoutHelper.IsFinite(timeout))
        {
            using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            timeoutCts.CancelAfter(timeout);

            try
            {
                await process.WaitForExitAsync(timeoutCts.Token).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
            {
                timedOut = true;
                TryKillProcessTree(process);
            }
            catch (OperationCanceledException)
            {
                TryKillProcessTree(process);
                await DrainStreamsSafelyOnCancelAsync(stdoutTask, stderrTask, streamCts).ConfigureAwait(false);
                throw;
            }
        }
        else
        {
            try
            {
                await process.WaitForExitAsync(cancellationToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
                TryKillProcessTree(process);
                await DrainStreamsSafelyOnCancelAsync(stdoutTask, stderrTask, streamCts).ConfigureAwait(false);
                throw;
            }
        }

        byte[] stdoutBytes;
        string stderr;
        if (timedOut)
        {
            (stdoutBytes, stderr) = await DrainRawStreamsBoundedAsync(stdoutTask, stderrTask, streamCts, TimeoutStreamDrainWait).ConfigureAwait(false);
        }
        else
        {
            stdoutBytes = await SafeAwaitBytesAsync(stdoutTask).ConfigureAwait(false);
            stderr = await SafeAwaitOutputAsync(stderrTask).ConfigureAwait(false);
        }

        return new RawCommandExecutionResult
        {
            ExitCode = timedOut ? -1 : process.ExitCode,
            StandardOutputBytes = stdoutBytes,
            StandardError = timedOut ? $"{stderr}\n命令执行超时（超过 {timeout.TotalSeconds:F0} 秒）。".Trim() : stderr,
            TimedOut = timedOut
        };
    }

    private static async Task<(string Stdout, string Stderr)> DrainTextStreamsBoundedAsync(
        Task<string> stdoutTask,
        Task<string> stderrTask,
        CancellationTokenSource streamCts,
        TimeSpan maxWait)
    {
        try
        {
            await Task.WhenAll(stdoutTask, stderrTask).WaitAsync(maxWait).ConfigureAwait(false);
        }
        catch (TimeoutException)
        {
            TryCancelSafe(streamCts);
        }
        catch
        {
            // 单个流任务异常由下方分别安全读取，避免中断超时结果返回。
        }

        ObserveUnfinishedTask(stdoutTask);
        ObserveUnfinishedTask(stderrTask);
        string stdout = stdoutTask.IsCompletedSuccessfully ? stdoutTask.Result : string.Empty;
        string stderr = stderrTask.IsCompletedSuccessfully ? stderrTask.Result : string.Empty;
        return (stdout, stderr);
    }

    private static async Task<(byte[] StdoutBytes, string Stderr)> DrainRawStreamsBoundedAsync(
        Task<byte[]> stdoutTask,
        Task<string> stderrTask,
        CancellationTokenSource streamCts,
        TimeSpan maxWait)
    {
        try
        {
            await Task.WhenAll(stdoutTask, stderrTask).WaitAsync(maxWait).ConfigureAwait(false);
        }
        catch (TimeoutException)
        {
            TryCancelSafe(streamCts);
        }
        catch
        {
            // 单个流任务异常由下方分别安全读取，避免中断超时结果返回。
        }

        ObserveUnfinishedTask(stdoutTask);
        ObserveUnfinishedTask(stderrTask);
        byte[] stdoutBytes = stdoutTask.IsCompletedSuccessfully ? stdoutTask.Result : [];
        string stderr = stderrTask.IsCompletedSuccessfully ? stderrTask.Result : string.Empty;
        return (stdoutBytes, stderr);
    }

    private static async Task DrainStreamsSafelyOnCancelAsync(
        Task stdoutTask,
        Task stderrTask,
        CancellationTokenSource streamCts)
    {
        TryCancelSafe(streamCts);
        try
        {
            await Task.WhenAll(stdoutTask, stderrTask).WaitAsync(CancelStreamDrainWait).ConfigureAwait(false);
        }
        catch
        {
            // 取消路径仅做有界安全排空，吞并 TimeoutException/OperationCanceledException/IOException 防止退出 using 泄漏异常。
        }

        ObserveUnfinishedTask(stdoutTask);
        ObserveUnfinishedTask(stderrTask);
    }

    private static void TryCancelSafe(CancellationTokenSource cts)
    {
        try
        {
            cts.Cancel();
        }
        catch
        {
            // 忽略已释放/并发取消异常。
        }
    }

    private static void ObserveUnfinishedTask(Task task)
    {
        if (task.IsCompleted)
        {
            if (task.IsFaulted)
            {
                _ = task.Exception;
            }
            return;
        }

        _ = task.ContinueWith(
            static t => _ = t.Exception,
            CancellationToken.None,
            TaskContinuationOptions.OnlyOnFaulted | TaskContinuationOptions.ExecuteSynchronously,
            TaskScheduler.Default);
    }

    private static async Task<byte[]> ReadAllBytesAsync(Stream stream, CancellationToken cancellationToken)
    {
        using MemoryStream ms = new();
        await stream.CopyToAsync(ms, cancellationToken).ConfigureAwait(false);
        return ms.ToArray();
    }

    private static async Task<byte[]> SafeAwaitBytesAsync(Task<byte[]> outputTask)
    {
        try
        {
            return await outputTask.ConfigureAwait(false);
        }
        catch
        {
            return [];
        }
    }

    public Task<CommandExecutionResult> RunShellCommandAsync(
        string shellCommand,
        string workingDirectory,
        TimeSpan timeout,
        CancellationToken cancellationToken) =>
        RunShellCommandAsync(shellCommand, workingDirectory, timeout, options: null, cancellationToken);

    /// <summary>
    /// Windows 下在 PowerShell 子进程执行用户命令前显式统一切换为无 BOM 的 UTF-8 输出编码，
    /// 避免在默认 GBK（代码页 936）控制台的中文 Windows 机器上与父进程 StandardOutputEncoding=UTF8 错配导致中文乱码。
    /// </summary>
    private const string PowerShellUtf8Preamble =
        "$__abUtf8 = [System.Text.UTF8Encoding]::new($false); try { [Console]::OutputEncoding = $__abUtf8 } catch {}; $OutputEncoding = $__abUtf8";

    public Task<CommandExecutionResult> RunShellCommandAsync(
        string shellCommand,
        string workingDirectory,
        TimeSpan timeout,
        ProcessExecutionOptions? options,
        CancellationToken cancellationToken)
    {
        string effectiveCommand = ProcessExecutionPolicyHelper.ApplyCommandPoliciesToShellCommand(shellCommand, options);
        if (OperatingSystem.IsWindows())
        {
            string shellExe = ResolveWindowsShell();
            string[] args = BuildWindowsShellArguments(shellExe, effectiveCommand);
            return RunAsync(shellExe, args, workingDirectory, timeout, options, cancellationToken);
        }

        return RunAsync("/bin/bash", ["-lc", effectiveCommand], workingDirectory, timeout, options, cancellationToken);
    }

    public static string[] BuildWindowsShellArguments(string shellExe, string effectiveCommand)
    {
        if (string.Equals(shellExe, "cmd.exe", StringComparison.OrdinalIgnoreCase))
        {
            return ["/c", effectiveCommand];
        }

        string wrappedCommand = $"{PowerShellUtf8Preamble}\n{effectiveCommand}";
        return ["-NoProfile", "-Command", wrappedCommand];
    }

    private static string ResolveWindowsShell()
    {
        string? pathEnv = Environment.GetEnvironmentVariable("PATH");
        if (!string.IsNullOrWhiteSpace(pathEnv))
        {
            foreach (string dir in pathEnv.Split(Path.PathSeparator, StringSplitOptions.RemoveEmptyEntries))
            {
                string pwshCandidate = Path.Combine(dir.Trim(), "pwsh.exe");
                if (File.Exists(pwshCandidate))
                {
                    return pwshCandidate;
                }
            }
        }

        return "powershell.exe";
    }

    private static void TryKillProcessTree(Process process)
    {
        try
        {
            if (!process.HasExited)
            {
                process.Kill(entireProcessTree: true);
            }
        }
        catch
        {
            // 进程可能在终止瞬间已自行退出。
        }
    }

    private static async Task<string> SafeAwaitOutputAsync(Task<string> outputTask)
    {
        try
        {
            return await outputTask.ConfigureAwait(false);
        }
        catch
        {
            return string.Empty;
        }
    }
}
