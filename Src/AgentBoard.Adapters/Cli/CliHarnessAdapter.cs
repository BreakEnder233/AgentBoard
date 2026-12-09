using System.Collections.Concurrent;
using System.Diagnostics;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;

namespace AgentBoard.Adapters.Cli;

public sealed class CliHarnessAdapter : IHarnessAdapter
{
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

    public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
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

        ProcessStartInfo startInfo = new()
        {
            FileName = resolvedExe,
            WorkingDirectory = workingDir,
            UseShellExecute = false,
            CreateNoWindow = true
        };

        foreach (string template in _profile.ArgumentTemplates)
        {
            string expanded = template
                .Replace("{prompt}", request.Prompt, StringComparison.Ordinal)
                .Replace("{model}", request.Task.Model, StringComparison.Ordinal)
                .Replace("{worktree}", workingDir, StringComparison.Ordinal)
                .Replace("{sessionId}", sessionId, StringComparison.Ordinal);
            startInfo.ArgumentList.Add(expanded);
        }

        Process process = new() { StartInfo = startInfo, EnableRaisingEvents = true };
        process.Exited += (_, _) => _runningProcesses.TryRemove(sessionId, out _);
        process.Start();
        _runningProcesses[sessionId] = process;
        _sessionWorkingDirs[sessionId] = workingDir;

        return Task.FromResult(new AdapterLaunchResult
        {
            SessionId = sessionId,
            SessionTitle = request.SessionTitle,
            OpenHint = BuildSessionOpenHint(sessionId)
        });
    }

    public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
    {
        if (_profile.ResumeArgumentTemplates.Count == 0 ||
            string.IsNullOrWhiteSpace(sessionId) ||
            string.IsNullOrWhiteSpace(prompt))
        {
            return Task.FromResult(false);
        }

        string? resolvedExe = ResolveExecutablePath(_profile.Executable);
        if (string.IsNullOrWhiteSpace(resolvedExe))
        {
            return Task.FromResult(false);
        }

        string trimmedId = sessionId.Trim();
        string workingDir = _sessionWorkingDirs.TryGetValue(trimmedId, out string? knownDir) && Directory.Exists(knownDir)
            ? knownDir
            : (!string.IsNullOrWhiteSpace(_fallbackWorkingDir) && Directory.Exists(_fallbackWorkingDir)
                ? _fallbackWorkingDir
                : Directory.GetCurrentDirectory());

        try
        {
            ProcessStartInfo startInfo = new()
            {
                FileName = resolvedExe,
                WorkingDirectory = workingDir,
                UseShellExecute = false,
                CreateNoWindow = true
            };

            foreach (string template in _profile.ResumeArgumentTemplates)
            {
                string expanded = template
                    .Replace("{prompt}", prompt, StringComparison.Ordinal)
                    .Replace("{worktree}", workingDir, StringComparison.Ordinal)
                    .Replace("{sessionId}", trimmedId, StringComparison.Ordinal);
                startInfo.ArgumentList.Add(expanded);
            }

            Process process = new() { StartInfo = startInfo, EnableRaisingEvents = true };
            process.Exited += (_, _) => _runningProcesses.TryRemove(trimmedId, out _);
            if (!process.Start())
            {
                return Task.FromResult(false);
            }

            _runningProcesses[trimmedId] = process;
            return Task.FromResult(true);
        }
        catch
        {
            return Task.FromResult(false);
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
}
