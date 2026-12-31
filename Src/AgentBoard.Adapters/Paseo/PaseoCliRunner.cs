using System.Diagnostics;
using System.Text;
using AgentBoard.Adapters.Constants;

namespace AgentBoard.Adapters.Paseo;

public sealed class PaseoCliRunner : IPaseoCliRunner
{
    private static readonly string[] s_transientContextEnvVars =
    [
        AdapterConsts.ENV_PASEO_AGENT_ID,
        AdapterConsts.ENV_PASEO_WORKSPACE_ID,
        AdapterConsts.ENV_PASEO_AGENT_CWD
    ];

    private readonly string? _resolvedCliPath;
    private readonly BundledElectronLaunchInfo? _bundledLaunchInfo;

    public PaseoCliRunner(string? explicitCliPath = null)
    {
        _resolvedCliPath = ResolveCliPath(explicitCliPath);
        _bundledLaunchInfo = TryResolveBundledElectronLaunch(_resolvedCliPath);
    }

    public static void ClearCurrentProcessTransientPaseoContextEnvVars()
    {
        foreach (string envName in s_transientContextEnvVars)
        {
            Environment.SetEnvironmentVariable(envName, null);
        }
    }

    public bool IsCliInstalled => !string.IsNullOrWhiteSpace(_resolvedCliPath);

    public bool SupportsDirectMultiLineArgs => _bundledLaunchInfo is not null || !OperatingSystem.IsWindows();

    public string? ResolvedCliPath => _resolvedCliPath;

    internal TimeSpan CommandTimeout { get; init; } = TimeSpan.FromSeconds(AdapterConsts.PASEO_COMMAND_TIMEOUT_SECONDS);

    internal TimeSpan PostKillDrainTimeout { get; init; } = TimeSpan.FromSeconds(2);

    public async Task<PaseoCliResult> RunAsync(
        IReadOnlyList<string> arguments,
        string? workingDirectory,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(_resolvedCliPath))
        {
            return new PaseoCliResult(-1, string.Empty, "未找到 paseo CLI，请确认已安装 Paseo Desktop 或将 paseo 加入 PATH。");
        }

        ProcessStartInfo startInfo = BuildStartInfo(arguments, workingDirectory);
        using Process process = new() { StartInfo = startInfo };

        process.Start();

        // 使用全异步 ReadToEndAsync 替代事件回调 + 非线程安全 StringBuilder，彻底消除并发写损坏与提前退出截断 JSON。
        Task<string> stdOutTask = process.StandardOutput.ReadToEndAsync();
        Task<string> stdErrTask = process.StandardError.ReadToEndAsync();

        TimeSpan effectiveTimeout = CommandTimeout > TimeSpan.Zero
            ? CommandTimeout
            : TimeSpan.FromSeconds(AdapterConsts.PASEO_COMMAND_TIMEOUT_SECONDS);
        TimeSpan drainTimeout = PostKillDrainTimeout > TimeSpan.Zero
            ? PostKillDrainTimeout
            : TimeSpan.FromSeconds(2);

        using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeoutCts.CancelAfter(effectiveTimeout);

        try
        {
            await process.WaitForExitAsync(timeoutCts.Token).ConfigureAwait(false);
            await Task.WhenAll(stdOutTask, stdErrTask).WaitAsync(timeoutCts.Token).ConfigureAwait(false);
        }
        catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
        {
            TryKillProcess(process);
            (string partialOut, _) = await DrainStreamsBoundedAsync(stdOutTask, stdErrTask, drainTimeout).ConfigureAwait(false);
            int timeoutSeconds = Math.Max(1, (int)Math.Ceiling(effectiveTimeout.TotalSeconds));
            return new PaseoCliResult(-1, partialOut.Trim(), $"执行 paseo 命令超时（超过 {timeoutSeconds} 秒）。");
        }
        catch
        {
            TryKillProcess(process);
            _ = await DrainStreamsBoundedAsync(stdOutTask, stdErrTask, TimeSpan.FromMilliseconds(500)).ConfigureAwait(false);
            throw;
        }

        string stdOut = stdOutTask.IsCompletedSuccessfully ? stdOutTask.Result : string.Empty;
        string stdErr = stdErrTask.IsCompletedSuccessfully ? stdErrTask.Result : string.Empty;
        return new PaseoCliResult(process.ExitCode, stdOut.Trim(), stdErr.Trim());
    }

    private static async Task<(string StdOut, string StdErr)> DrainStreamsBoundedAsync(
        Task<string> stdOutTask,
        Task<string> stdErrTask,
        TimeSpan timeout)
    {
        try
        {
            await Task.WhenAll(stdOutTask, stdErrTask).WaitAsync(timeout).ConfigureAwait(false);
        }
        catch
        {
            // 超时或流关闭时观察并吞并后台异常，避免退出 using Process 后触发 UnobservedTaskException。
            _ = stdOutTask.ContinueWith(
                static t => _ = t.Exception,
                CancellationToken.None,
                TaskContinuationOptions.OnlyOnFaulted | TaskContinuationOptions.ExecuteSynchronously,
                TaskScheduler.Default);
            _ = stdErrTask.ContinueWith(
                static t => _ = t.Exception,
                CancellationToken.None,
                TaskContinuationOptions.OnlyOnFaulted | TaskContinuationOptions.ExecuteSynchronously,
                TaskScheduler.Default);
        }

        string stdOut = stdOutTask.IsCompletedSuccessfully ? stdOutTask.Result : string.Empty;
        string stdErr = stdErrTask.IsCompletedSuccessfully ? stdErrTask.Result : string.Empty;
        return (stdOut, stdErr);
    }

    internal ProcessStartInfo BuildStartInfo(
        IReadOnlyList<string> arguments,
        string? workingDirectory,
        IReadOnlyDictionary<string, string?>? sourceEnv = null)
    {
        ProcessStartInfo startInfo = new()
        {
            UseShellExecute = false,
            CreateNoWindow = true,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            StandardOutputEncoding = Encoding.UTF8,
            StandardErrorEncoding = Encoding.UTF8
        };

        if (sourceEnv is not null)
        {
            startInfo.Environment.Clear();
            foreach ((string key, string? value) in sourceEnv)
            {
                if (!string.IsNullOrWhiteSpace(key) && value is not null)
                {
                    startInfo.Environment[key] = value;
                }
            }
        }

        // 剥离瞬态 Paseo 会话上下文，防止调用方会话归档后子进程携带已失效的 Caller agent ID。
        foreach (string envName in s_transientContextEnvVars)
        {
            RemoveEnvironmentVariableCaseInsensitive(startInfo.Environment, envName);
        }

        if (!string.IsNullOrWhiteSpace(workingDirectory) && Directory.Exists(workingDirectory))
        {
            startInfo.WorkingDirectory = workingDirectory;
        }

        if (_bundledLaunchInfo is not null)
        {
            // 直连 Paseo.exe 的 Node 运行模式，绕过 Windows .cmd 批处理对多行与引号参数的截断问题。
            startInfo.FileName = _bundledLaunchInfo.AppExecutable;
            startInfo.Environment["ELECTRON_RUN_AS_NODE"] = "1";
            startInfo.Environment["PASEO_NODE_ENV"] = "production";
            startInfo.Environment["PASEO_CLI"] = _bundledLaunchInfo.CliCmdPath;

            startInfo.ArgumentList.Add("--disable-warning=DEP0040");
            startInfo.ArgumentList.Add(_bundledLaunchInfo.RunnerScriptPath);
            startInfo.ArgumentList.Add("node-script");
            startInfo.ArgumentList.Add(_bundledLaunchInfo.CliEntryScriptPath);
            foreach (string arg in arguments)
            {
                startInfo.ArgumentList.Add(arg);
            }

            return startInfo;
        }

        startInfo.FileName = _resolvedCliPath!;
        foreach (string arg in arguments)
        {
            startInfo.ArgumentList.Add(arg);
        }

        return startInfo;
    }

    private static string? ResolveCliPath(string? explicitCliPath)
    {
        if (!string.IsNullOrWhiteSpace(explicitCliPath) && File.Exists(explicitCliPath))
        {
            return Path.GetFullPath(explicitCliPath);
        }

        string? fromEnv = Environment.GetEnvironmentVariable("PASEO_CLI");
        if (!string.IsNullOrWhiteSpace(fromEnv) && File.Exists(fromEnv))
        {
            return Path.GetFullPath(fromEnv);
        }

        string pathEnv = Environment.GetEnvironmentVariable("PATH") ?? string.Empty;
        string[] extensions = OperatingSystem.IsWindows() ? [".exe", ".cmd", ".bat", ""] : [""];
        foreach (string dir in pathEnv.Split(Path.PathSeparator, StringSplitOptions.RemoveEmptyEntries))
        {
            foreach (string ext in extensions)
            {
                string candidate = Path.Combine(dir.Trim(), $"paseo{ext}");
                if (File.Exists(candidate))
                {
                    return Path.GetFullPath(candidate);
                }
            }
        }

        if (OperatingSystem.IsWindows())
        {
            string localAppData = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
            string[] windowsFallbacks =
            [
                Path.Combine(localAppData, "Programs", "Paseo", "resources", "bin", "paseo.cmd"),
                @"C:\Program Files\Paseo\resources\bin\paseo.cmd"
            ];

            foreach (string fallback in windowsFallbacks)
            {
                if (File.Exists(fallback))
                {
                    return Path.GetFullPath(fallback);
                }
            }
        }

        return null;
    }

    private static BundledElectronLaunchInfo? TryResolveBundledElectronLaunch(string? cliPath)
    {
        if (!OperatingSystem.IsWindows() || string.IsNullOrWhiteSpace(cliPath))
        {
            return null;
        }

        string? targetCmd = ResolveBundledCmdPath(cliPath);
        if (string.IsNullOrWhiteSpace(targetCmd) || !File.Exists(targetCmd))
        {
            return null;
        }

        string? binDir = Path.GetDirectoryName(targetCmd);
        string? resourcesDir = binDir is null ? null : Directory.GetParent(binDir)?.FullName;
        string? appRootDir = resourcesDir is null ? null : Directory.GetParent(resourcesDir)?.FullName;
        if (string.IsNullOrWhiteSpace(resourcesDir) || string.IsNullOrWhiteSpace(appRootDir))
        {
            return null;
        }

        string appExe = Path.Combine(appRootDir, "Paseo.exe");
        string runnerScript = Path.Combine(resourcesDir, "app.asar.unpacked", "dist", "daemon", "node-entrypoint-runner.js");
        string cliEntryScript = Path.Combine(resourcesDir, "app.asar", "node_modules", "@getpaseo", "cli", "dist", "index.js");

        if (!File.Exists(appExe) || !File.Exists(runnerScript))
        {
            return null;
        }

        return new BundledElectronLaunchInfo(appExe, runnerScript, cliEntryScript, targetCmd);
    }

    private static string? ResolveBundledCmdPath(string cliPath)
    {
        if (!cliPath.EndsWith(".cmd", StringComparison.OrdinalIgnoreCase))
        {
            return null;
        }

        try
        {
            string content = File.ReadAllText(cliPath);
            const string marker = "set \"BUNDLED_CLI=";
            int idx = content.IndexOf(marker, StringComparison.OrdinalIgnoreCase);
            if (idx >= 0)
            {
                int start = idx + marker.Length;
                int end = content.IndexOf('"', start);
                if (end > start)
                {
                    string forwarded = content[start..end].Trim();
                    if (File.Exists(forwarded))
                    {
                        return Path.GetFullPath(forwarded);
                    }
                }
            }
        }
        catch
        {
            // 读取包装脚本失败时按原路径尝试解析。
        }

        return cliPath;
    }

    private static void RemoveEnvironmentVariableCaseInsensitive(IDictionary<string, string?> environment, string name)
    {
        List<string> matchedKeys = [];
        foreach (string key in environment.Keys)
        {
            if (string.Equals(key, name, StringComparison.OrdinalIgnoreCase))
            {
                matchedKeys.Add(key);
            }
        }

        foreach (string key in matchedKeys)
        {
            environment.Remove(key);
        }
    }

    private static void TryKillProcess(Process process)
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
            // 忽略进程已退出时的竞态异常。
        }
    }

    private sealed record BundledElectronLaunchInfo(
        string AppExecutable,
        string RunnerScriptPath,
        string CliEntryScriptPath,
        string CliCmdPath);
}
