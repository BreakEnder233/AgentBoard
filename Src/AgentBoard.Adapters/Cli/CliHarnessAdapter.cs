using System.Collections.Concurrent;
using System.Diagnostics;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;

namespace AgentBoard.Adapters.Cli;

public sealed class CliHarnessAdapter : IHarnessAdapter
{
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);
    private readonly CliHarnessProfile _profile;
    private readonly ConcurrentDictionary<string, Process> _runningProcesses = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, string> _sessionWorkingDirs = new(StringComparer.Ordinal);
    private readonly string _fallbackWorkingDir;

    public CliHarnessAdapter(CliHarnessProfile profile, string fallbackWorkingDir = "")
    {
        _profile = profile;
        _fallbackWorkingDir = fallbackWorkingDir;
    }

    public string Name => _profile.Name;

    public HarnessCapabilities Capabilities => new()
    {
        DisplayName = _profile.Name switch
        {
            Constants.AdapterConsts.ADAPTER_CLAUDE_CODE => Constants.AdapterConsts.DISPLAY_NAME_CLAUDE_CODE,
            Constants.AdapterConsts.ADAPTER_CODEX => Constants.AdapterConsts.DISPLAY_NAME_CODEX,
            _ => _profile.Name
        },
        TransportKind = Enum_HarnessTransportKind.LocalCli,
        SupportsLiveProbe = false,
        SupportsConnectionConfig = false,
        SupportsDynamicModelSync = false,
        PromptProfile = HarnessPromptProfile.Generic
    };

    public bool IsAvailable => !string.IsNullOrWhiteSpace(ResolveExecutablePath(_profile.Executable));

    public string StatusSummary => IsAvailable
        ? $"本机可用（命令：{_profile.Executable}）"
        : $"未在 PATH 中找到命令：{_profile.Executable}";

    public async Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
    {
        string? resolvedExe = ResolveExecutablePath(_profile.Executable);
        if (string.IsNullOrWhiteSpace(resolvedExe))
        {
            throw new InvalidOperationException($"运行环境 {_profile.Name} 未安装或不在 PATH 中（缺少 {_profile.Executable}）。");
        }

        string sessionId = _profile.UseGuidSessionId
            ? Guid.NewGuid().ToString("D")
            : $"{_profile.Name}-{request.Task.Id}-{Guid.NewGuid():N}"[..Math.Min(36, _profile.Name.Length + 20)];
        string workingDir = !string.IsNullOrWhiteSpace(request.WorktreePath) && Directory.Exists(request.WorktreePath)
            ? request.WorktreePath
            : (!string.IsNullOrWhiteSpace(request.RepositoryRoot) && Directory.Exists(request.RepositoryRoot)
                ? request.RepositoryRoot
                : (!string.IsNullOrWhiteSpace(_fallbackWorkingDir) ? _fallbackWorkingDir : Directory.GetCurrentDirectory()));

        bool useStdin = ShouldUseStdin(
            request.Prompt,
            _profile.ArgumentTemplates,
            _profile.StdinArgumentTemplates,
            resolvedExe,
            request.Task.Model,
            workingDir,
            sessionId);
        IReadOnlyList<string> templates = useStdin ? _profile.StdinArgumentTemplates : _profile.ArgumentTemplates;

        ProcessStartInfo startInfo = new()
        {
            FileName = resolvedExe,
            WorkingDirectory = workingDir,
            UseShellExecute = false,
            CreateNoWindow = true,
            RedirectStandardInput = useStdin
        };

        foreach (string template in templates)
        {
            startInfo.ArgumentList.Add(ExpandTemplate(template, request.Prompt, request.Task.Model, workingDir, sessionId));
        }

        Process process = new() { StartInfo = startInfo, EnableRaisingEvents = true };
        process.Exited += (_, _) => _runningProcesses.TryRemove(sessionId, out _);
        process.Start();
        _runningProcesses[sessionId] = process;
        _sessionWorkingDirs[sessionId] = workingDir;

        if (useStdin)
        {
            try
            {
                await WriteUtf8PromptToStdinAsync(process, request.Prompt, cancellationToken).ConfigureAwait(false);
            }
            catch
            {
                _runningProcesses.TryRemove(sessionId, out _);
                TryKillProcess(process);
                throw;
            }
        }

        return new AdapterLaunchResult
        {
            SessionId = sessionId,
            SessionTitle = request.SessionTitle,
            OpenHint = BuildSessionOpenHint(sessionId)
        };
    }

    public async Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
    {
        if ((_profile.ResumeArgumentTemplates.Count == 0 && _profile.StdinResumeArgumentTemplates.Count == 0) ||
            string.IsNullOrWhiteSpace(sessionId) ||
            string.IsNullOrWhiteSpace(prompt))
        {
            return false;
        }

        string? resolvedExe = ResolveExecutablePath(_profile.Executable);
        if (string.IsNullOrWhiteSpace(resolvedExe))
        {
            return false;
        }

        string trimmedId = sessionId.Trim();
        string workingDir = _sessionWorkingDirs.TryGetValue(trimmedId, out string? knownDir) && Directory.Exists(knownDir)
            ? knownDir
            : (!string.IsNullOrWhiteSpace(_fallbackWorkingDir) && Directory.Exists(_fallbackWorkingDir)
                ? _fallbackWorkingDir
                : Directory.GetCurrentDirectory());

        bool useStdin = ShouldUseStdin(
            prompt,
            _profile.ResumeArgumentTemplates,
            _profile.StdinResumeArgumentTemplates,
            resolvedExe,
            string.Empty,
            workingDir,
            trimmedId);
        IReadOnlyList<string> templates = useStdin ? _profile.StdinResumeArgumentTemplates : _profile.ResumeArgumentTemplates;

        Process? process = null;
        try
        {
            ProcessStartInfo startInfo = new()
            {
                FileName = resolvedExe,
                WorkingDirectory = workingDir,
                UseShellExecute = false,
                CreateNoWindow = true,
                RedirectStandardInput = useStdin
            };

            foreach (string template in templates)
            {
                startInfo.ArgumentList.Add(ExpandTemplate(template, prompt, string.Empty, workingDir, trimmedId));
            }

            process = new Process { StartInfo = startInfo, EnableRaisingEvents = true };
            process.Exited += (_, _) => _runningProcesses.TryRemove(trimmedId, out _);
            if (!process.Start())
            {
                return false;
            }

            _runningProcesses[trimmedId] = process;

            if (useStdin)
            {
                await WriteUtf8PromptToStdinAsync(process, prompt, cancellationToken).ConfigureAwait(false);
            }

            return true;
        }
        catch
        {
            if (process is not null)
            {
                _runningProcesses.TryRemove(trimmedId, out _);
                TryKillProcess(process);
            }
            return false;
        }
    }

    public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (_runningProcesses.TryGetValue(sessionId, out Process? process))
        {
            Enum_SessionRunState state = process.HasExited ? Enum_SessionRunState.Exited : Enum_SessionRunState.Running;
            return Task.FromResult(new AdapterSessionStatus
            {
                RunState = state,
                OpenHint = BuildSessionOpenHint(sessionId)
            });
        }

        return Task.FromResult(new AdapterSessionStatus
        {
            RunState = Enum_SessionRunState.Exited,
            OpenHint = BuildSessionOpenHint(sessionId)
        });
    }

    public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (_runningProcesses.TryRemove(sessionId, out Process? process))
        {
            try
            {
                if (!process.HasExited)
                {
                    process.Kill(entireProcessTree: true);
                }
                return Task.FromResult(true);
            }
            catch
            {
                return Task.FromResult(false);
            }
        }

        return Task.FromResult(false);
    }

    public string BuildSessionOpenHint(string sessionId)
    {
        if (string.IsNullOrWhiteSpace(_profile.OpenHintTemplate))
        {
            return $"CLI 会话：{sessionId}";
        }

        return _profile.OpenHintTemplate.Replace("{sessionId}", sessionId, StringComparison.Ordinal);
    }

    private static string? ResolveExecutablePath(string executable)
    {
        if (Path.IsPathRooted(executable) && File.Exists(executable))
        {
            return executable;
        }

        string? pathEnv = Environment.GetEnvironmentVariable("PATH");
        if (string.IsNullOrWhiteSpace(pathEnv))
        {
            return null;
        }

        string[] extensions = OperatingSystem.IsWindows()
            ? ["", ".exe", ".cmd", ".bat"]
            : [""];

        foreach (string dir in pathEnv.Split(Path.PathSeparator, StringSplitOptions.RemoveEmptyEntries))
        {
            foreach (string ext in extensions)
            {
                string candidate = Path.Combine(dir.Trim(), executable + ext);
                if (File.Exists(candidate))
                {
                    return candidate;
                }
            }
        }

        return null;
    }

    private static bool IsWindowsBatchWrapper(string executablePath)
    {
        return OperatingSystem.IsWindows() &&
               (executablePath.EndsWith(".cmd", StringComparison.OrdinalIgnoreCase) ||
                executablePath.EndsWith(".bat", StringComparison.OrdinalIgnoreCase));
    }

    private static bool ShouldUseStdin(
        string prompt,
        IReadOnlyList<string> directTemplates,
        IReadOnlyList<string> stdinTemplates,
        string resolvedExe,
        string? model,
        string workingDir,
        string sessionId)
    {
        if (stdinTemplates.Count == 0)
        {
            return false;
        }

        if (directTemplates.Count == 0)
        {
            return true;
        }

        List<string> otherArgs = new(directTemplates.Count + 1) { resolvedExe };
        foreach (string template in directTemplates)
        {
            otherArgs.Add(ExpandTemplate(template, string.Empty, model, workingDir, sessionId));
        }

        return CliCommandLineGuard.ExceedsDirectArgLimit(prompt, otherArgs, IsWindowsBatchWrapper(resolvedExe));
    }

    private static string ExpandTemplate(
        string template,
        string prompt,
        string? model,
        string workingDir,
        string sessionId)
    {
        return template
            .Replace("{prompt}", prompt, StringComparison.Ordinal)
            .Replace("{model}", model ?? string.Empty, StringComparison.Ordinal)
            .Replace("{worktree}", workingDir, StringComparison.Ordinal)
            .Replace("{sessionId}", sessionId, StringComparison.Ordinal);
    }

    private static async Task WriteUtf8PromptToStdinAsync(Process process, string prompt, CancellationToken cancellationToken)
    {
        try
        {
            byte[] payload = Utf8NoBom.GetBytes(prompt);
            await process.StandardInput.BaseStream.WriteAsync(payload, cancellationToken).ConfigureAwait(false);
            await process.StandardInput.BaseStream.FlushAsync(cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            try
            {
                process.StandardInput.Close();
            }
            catch
            {
                // 忽略子进程提前退出导致的标准输入关闭异常。
            }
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
}
