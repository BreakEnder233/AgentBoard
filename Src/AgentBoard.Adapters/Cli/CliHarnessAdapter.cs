using System.Collections.Concurrent;
using System.Diagnostics;
using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Text.RegularExpressions;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Adapters.Cli;

public sealed class CliHarnessAdapter : IHarnessAdapter, IModelRefreshableHarnessAdapter, IDisposable
{
    public const string CODEX_SESSION_MAP_FILE_NAME = "codex-session-map.json";
    public const string CLAUDE_SESSION_MAP_FILE_NAME = "claude-session-map.json";
    private const int MAX_CLI_STDOUT_CAPTURE_BYTES = 32 * 1024;
    private const int MAX_CLI_USAGE_CACHE_ENTRIES = 500;
    internal const int MAX_PERSISTED_NATIVE_SESSION_ENTRIES = 500;
    private const int MAX_CAPTURED_LINE_CHARS = 512 * 1024;
    private const int MAX_CLI_LAST_OUTPUT_CHARS = 16384;
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);
    private static readonly JsonSerializerOptions SessionMapJsonOptions = new()
    {
        WriteIndented = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull
    };
    private static readonly Regex NativeSessionIdTextRegex = new(
        @"(?:^|[\s|\[\(\{,])(?:session\s*id|thread[_\s]*id)\s*[:=]\s*[""']?([A-Za-z0-9._-]{6,128})[""']?",
        RegexOptions.IgnoreCase | RegexOptions.Compiled);

    private readonly record struct SessionMcpBinding(long TaskId, string? RepositoryId, string? ToolProfile, string? ServerUrl);

    private readonly CliHarnessProfile _profile;
    private readonly ILogger _logger;
    private readonly ConcurrentDictionary<string, Process> _runningProcesses = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, byte> _resumingSessions = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, (string WorkingDir, long AccessSeq)> _sessionWorkingDirs = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, (SessionMcpBinding Binding, long AccessSeq)> _sessionMcpBindings = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, AdapterSessionUsage> _sessionUsage = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, string> _sessionLastOutput = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, Task> _stdoutDrainTasks = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, PersistedNativeSessionEntry> _nativeSessionEntries = new(StringComparer.Ordinal);
    private readonly Lock _sessionStoreLock = new();
    private readonly Lock _sessionStateTrimLock = new();
    private long _sessionStateAccessSeq;
    private int _disposed;
    private readonly string _fallbackWorkingDir;
    private static readonly TimeSpan FailedDiscoveryRetryInterval = TimeSpan.FromSeconds(30);
    private readonly Lock _modelsLock = new();
    private IReadOnlyList<AdapterModelOption> _cachedDiscoveredModels = [];
    private bool _hasSucceededDiscovery;
    private DateTimeOffset? _lastFailedDiscoveryUtc;
    private bool _discoveryInFlight;

    /// <summary>
    /// 当托管 CLI 子进程输出流排空并退出后触发（携带最新用量快照，供异步 Token Backfill 订阅）。
    /// </summary>
    public event Action<string, AdapterSessionUsage?>? SessionProcessExited;

    public CliHarnessAdapter(CliHarnessProfile profile, string fallbackWorkingDir = "", ILogger? logger = null)
    {
        _profile = profile;
        _fallbackWorkingDir = fallbackWorkingDir;
        _logger = logger ?? NullLogger<CliHarnessAdapter>.Instance;
        if (!string.IsNullOrWhiteSpace(_profile.SessionIdStorePath))
        {
            LoadNativeSessionStore();
        }
    }

    public void Dispose()
    {
        if (Interlocked.Exchange(ref _disposed, 1) != 0)
        {
            return;
        }

        foreach (KeyValuePair<string, Process> pair in _runningProcesses.ToArray())
        {
            if (_runningProcesses.TryRemove(pair.Key, out Process? process))
            {
                int? pid = null;
                try
                {
                    pid = process.Id;
                }
                catch
                {
                    // 忽略已退出进程的 Id 读取异常。
                }

                TryKillProcess(process);
                string persistedEntryKey = TryFindSessionEntry(pair.Key, null, out string resolvedKey, out _)
                    ? resolvedKey
                    : pair.Key;
                ClearPersistedProcessInfo(persistedEntryKey, pid);
                try
                {
                    process.Dispose();
                }
                catch
                {
                    // 忽略已释放进程句柄异常。
                }
            }
        }
    }

    public void RememberSessionWorkingDirectory(string sessionId, string? workingDirectory)
    {
        if (string.IsNullOrWhiteSpace(sessionId) || string.IsNullOrWhiteSpace(workingDirectory))
        {
            return;
        }

        string trimmedId = sessionId.Trim();
        string trimmedDir = workingDirectory.Trim();
        SetTrackedWorkingDirectory(trimmedId, trimmedDir);

        lock (_sessionStoreLock)
        {
            if (_nativeSessionEntries.TryGetValue(trimmedId, out PersistedNativeSessionEntry? existing))
            {
                if (!string.Equals(existing.WorkingDirectory, trimmedDir, StringComparison.Ordinal))
                {
                    PersistedNativeSessionEntry updated = CloneSessionEntry(existing);
                    updated.WorkingDirectory = trimmedDir;
                    updated.UpdatedAtUtc = DateTimeOffset.UtcNow;
                    _nativeSessionEntries[trimmedId] = updated;
                    PersistNativeSessionStoreCore();
                }
            }
            else if (!_profile.CaptureNativeSessionIdFromOutput &&
                     !string.IsNullOrWhiteSpace(_profile.SessionIdStorePath))
            {
                _nativeSessionEntries[trimmedId] = new PersistedNativeSessionEntry
                {
                    NativeSessionId = trimmedId,
                    WorkingDirectory = trimmedDir,
                    UpdatedAtUtc = DateTimeOffset.UtcNow
                };
                PersistNativeSessionStoreCore();
            }
        }
    }

    private void SetTrackedWorkingDirectory(string sessionId, string workingDir)
    {
        long seq = Interlocked.Increment(ref _sessionStateAccessSeq);
        _sessionWorkingDirs[sessionId] = (workingDir, seq);
        if (_sessionWorkingDirs.Count > MAX_PERSISTED_NATIVE_SESSION_ENTRIES)
        {
            TrimSessionWorkingDirs(excludeKey: sessionId);
        }
    }

    private void TrimSessionWorkingDirs(string excludeKey)
    {
        lock (_sessionStateTrimLock)
        {
            int excess = _sessionWorkingDirs.Count - MAX_PERSISTED_NATIVE_SESSION_ENTRIES;
            if (excess <= 0)
            {
                return;
            }

            List<string> candidates = _sessionWorkingDirs
                .Where(pair => !string.Equals(pair.Key, excludeKey, StringComparison.Ordinal) &&
                               !_runningProcesses.ContainsKey(pair.Key))
                .OrderBy(pair => pair.Value.AccessSeq)
                .Take(excess)
                .Select(pair => pair.Key)
                .ToList();

            foreach (string staleKey in candidates)
            {
                _sessionWorkingDirs.TryRemove(staleKey, out _);
            }
        }
    }

    private void SetTrackedMcpBinding(string sessionId, SessionMcpBinding binding)
    {
        long seq = Interlocked.Increment(ref _sessionStateAccessSeq);
        _sessionMcpBindings[sessionId] = (binding, seq);
        if (_sessionMcpBindings.Count > MAX_PERSISTED_NATIVE_SESSION_ENTRIES)
        {
            TrimSessionMcpBindings(excludeKey: sessionId);
        }
    }

    private void TrimSessionMcpBindings(string excludeKey)
    {
        lock (_sessionStateTrimLock)
        {
            int excess = _sessionMcpBindings.Count - MAX_PERSISTED_NATIVE_SESSION_ENTRIES;
            if (excess <= 0)
            {
                return;
            }

            List<string> candidates = _sessionMcpBindings
                .Where(pair => !string.Equals(pair.Key, excludeKey, StringComparison.Ordinal) &&
                               !_runningProcesses.ContainsKey(pair.Key))
                .OrderBy(pair => pair.Value.AccessSeq)
                .Take(excess)
                .Select(pair => pair.Key)
                .ToList();

            foreach (string staleKey in candidates)
            {
                _sessionMcpBindings.TryRemove(staleKey, out _);
            }
        }
    }

    private bool TryGetTrackedWorkingDirectory(string sessionId, out string? workingDir)
    {
        if (_sessionWorkingDirs.TryGetValue(sessionId, out (string WorkingDir, long AccessSeq) entry))
        {
            long seq = Interlocked.Increment(ref _sessionStateAccessSeq);
            _sessionWorkingDirs[sessionId] = (entry.WorkingDir, seq);
            workingDir = entry.WorkingDir;
            return true;
        }

        if (TryFindSessionEntry(sessionId, null, out string matchedKey, out PersistedNativeSessionEntry? persisted) &&
            !string.IsNullOrWhiteSpace(persisted?.WorkingDirectory))
        {
            SetTrackedWorkingDirectory(matchedKey, persisted.WorkingDirectory);
            workingDir = persisted.WorkingDirectory;
            return true;
        }

        workingDir = null;
        return false;
    }

    private bool TryGetTrackedMcpBinding(string sessionId, out SessionMcpBinding binding)
    {
        if (_sessionMcpBindings.TryGetValue(sessionId, out (SessionMcpBinding Binding, long AccessSeq) entry))
        {
            long seq = Interlocked.Increment(ref _sessionStateAccessSeq);
            _sessionMcpBindings[sessionId] = (entry.Binding, seq);
            binding = entry.Binding;
            return true;
        }

        binding = default;
        return false;
    }

    internal int TrackedWorkingDirCount => _sessionWorkingDirs.Count;
    internal int TrackedMcpBindingCount => _sessionMcpBindings.Count;
    internal bool HasTrackedSessionState(string sessionId) =>
        _sessionWorkingDirs.ContainsKey(sessionId) || _sessionMcpBindings.ContainsKey(sessionId);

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
        SupportsDynamicModelSync = _profile.DynamicModelDiscoverer is not null,
        SupportsInterruptWithoutArchive = _profile.PromptProfile?.SupportsInterruptWithoutArchive ?? true,
        SupportsSessionResume = _profile.SupportsSessionResume,
        SupportsLiveSteering = _profile.SupportsLiveSteering,
        SteeringDegradationReason = _profile.SteeringDegradationReason
            ?? (_profile.SupportsLiveSteering ? null : $"{_profile.Name} CLI 为一次性无交互子进程，运行中无法安全中插输入；补充指令将在下一步骤边界注入。"),
        PromptProfile = _profile.PromptProfile ?? HarnessPromptProfile.Generic
    };

    public string ResolveUnconfiguredTierFallback(string tierKey, string fallbackModel)
    {
        if (string.IsNullOrWhiteSpace(tierKey) || _profile.ModelAliasMap is null)
        {
            return fallbackModel;
        }

        string normalized = tierKey.Trim().ToLowerInvariant();
        if (_profile.ModelAliasMap.TryGetValue(normalized, out string? mapped) && !string.IsNullOrWhiteSpace(mapped))
        {
            return mapped.Trim();
        }

        if (normalized is "flash_lite" or "flash-lite"
            && _profile.ModelAliasMap.TryGetValue("lite", out string? liteMapped)
            && !string.IsNullOrWhiteSpace(liteMapped))
        {
            return liteMapped.Trim();
        }

        return fallbackModel;
    }

    public IReadOnlyList<AdapterModelOption> GetBuiltInModels()
    {
        IReadOnlyList<AdapterModelOption> discovered = GetDiscoveredModelsLazy();
        Dictionary<string, AdapterModelOption> byId = new(StringComparer.OrdinalIgnoreCase);

        foreach (AdapterModelOption item in discovered)
        {
            byId[item.ModelId] = item;
        }

        foreach (AdapterModelOption item in _profile.BuiltInModels)
        {
            if (!byId.ContainsKey(item.ModelId))
            {
                byId[item.ModelId] = item;
            }
        }

        return byId.Values
            .OrderBy(m => m.SortOrder)
            .ThenBy(m => m.ModelId, StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    public async Task<IReadOnlyList<AdapterModelOption>> RefreshModelsAsync(CancellationToken cancellationToken)
    {
        if (_profile.DynamicModelDiscoverer is not null)
        {
            try
            {
                IReadOnlyList<AdapterModelOption> discovered = await _profile.DynamicModelDiscoverer(cancellationToken).ConfigureAwait(false);
                lock (_modelsLock)
                {
                    _cachedDiscoveredModels = discovered.ToList();
                    _hasSucceededDiscovery = true;
                    _lastFailedDiscoveryUtc = null;
                }
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                throw;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "刷新 CLI 适配器 {Adapter} 模型列表失败，继续使用已有缓存与内置预设。", _profile.Name);
                lock (_modelsLock)
                {
                    _lastFailedDiscoveryUtc = DateTimeOffset.UtcNow;
                }
            }
        }

        return GetBuiltInModels();
    }

    public bool IsAvailable => !string.IsNullOrWhiteSpace(ResolveExecutablePath(_profile.Executable));

    public string StatusSummary => IsAvailable
        ? $"本机可用（命令：{_profile.Executable}）"
        : $"未在 PATH 中找到命令：{_profile.Executable}";

    public async Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
    {
        ObjectDisposedException.ThrowIf(Volatile.Read(ref _disposed) != 0, this);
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

        string? resolvedModel = ResolveLaunchModel(request.EffectiveModel);
        Enum_ReadOnlyModeKind readOnlyModeKind = request.ReadOnlyModeKind;
        string effectivePrompt = readOnlyModeKind switch
        {
            Enum_ReadOnlyModeKind.InteractiveCli when _profile.PrependInteractiveReadOnlyPromptNotice &&
                !request.Prompt.StartsWith("[只读", StringComparison.Ordinal) =>
                $"[只读模式（InteractiveCli）] 严禁修改、新建或删除代码仓库内的任何源码文件，仅允许读取代码、向工单存储空间写入文档并调用 agentboard CLI；服务端将在提交/推进前强校验工作区树指纹。\n\n{request.Prompt}",
            Enum_ReadOnlyModeKind.StrictNoNetwork when _profile.PrependStrictReadOnlyPromptNotice &&
                !request.Prompt.StartsWith("[只读", StringComparison.Ordinal) =>
                $"[只读审查模式] 严禁修改、新建或删除工作区内的任何文件，严禁执行写入或提交命令；服务端将在会话结束后校验工作区树指纹。\n\n{request.Prompt}",
            _ => request.Prompt
        };
        IReadOnlyList<string> effectiveDirectTemplates = BuildEffectiveLaunchTemplates(_profile.ArgumentTemplates, resolvedModel, readOnlyModeKind);
        IReadOnlyList<string> effectiveStdinTemplates = BuildEffectiveLaunchTemplates(_profile.StdinArgumentTemplates, resolvedModel, readOnlyModeKind);

        bool useStdin = ShouldUseStdin(
            effectivePrompt,
            effectiveDirectTemplates,
            effectiveStdinTemplates,
            resolvedExe,
            resolvedModel,
            workingDir,
            sessionId);
        IReadOnlyList<string> templates = useStdin ? effectiveStdinTemplates : effectiveDirectTemplates;

        ProcessStartInfo startInfo = new()
        {
            FileName = resolvedExe,
            WorkingDirectory = workingDir,
            UseShellExecute = false,
            CreateNoWindow = true,
            RedirectStandardInput = useStdin,
            RedirectStandardOutput = true,
            RedirectStandardError = true
        };
        ApplyAgentBoardEnvironment(startInfo, request.Task.Id, request.RepositoryId, request.ToolProfile, sessionId, request.ServerUrl);

        foreach (string template in templates)
        {
            startInfo.ArgumentList.Add(ExpandTemplate(template, effectivePrompt, resolvedModel, workingDir, sessionId));
        }

        Process process = new() { StartInfo = startInfo, EnableRaisingEvents = false };
        process.Start();
        (int? startedPid, DateTimeOffset? processStartTimeUtc) = TryCaptureProcessIdentity(process);
        _runningProcesses[sessionId] = process;
        SetTrackedWorkingDirectory(sessionId, workingDir);
        SetTrackedMcpBinding(sessionId, new SessionMcpBinding(request.Task.Id, request.RepositoryId, request.ToolProfile, request.ServerUrl));
        RecordSessionLaunchMetadata(
            sessionId,
            nativeSessionId: _profile.CaptureNativeSessionIdFromOutput ? null : sessionId,
            workingDir,
            resolvedModel,
            readOnlyModeKind,
            request.Task.Id,
            request.RepositoryId,
            request.ToolProfile,
            request.ServerUrl,
            startedPid,
            processStartTimeUtc);

        process.Exited += (_, _) => HandleTrackedProcessExited(sessionId, process, startedPid);
        try
        {
            process.EnableRaisingEvents = true;
            if (process.HasExited)
            {
                HandleTrackedProcessExited(sessionId, process, startedPid);
            }
        }
        catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
        {
            HandleTrackedProcessExited(sessionId, process, startedPid);
        }

        TrackStdoutDrain(sessionId, process, startedPid);

        if (useStdin)
        {
            try
            {
                await WriteUtf8PromptToStdinAsync(process, effectivePrompt, cancellationToken).ConfigureAwait(false);
            }
            catch
            {
                _runningProcesses.TryRemove(new KeyValuePair<string, Process>(sessionId, process));
                _sessionWorkingDirs.TryRemove(sessionId, out _);
                _sessionMcpBindings.TryRemove(sessionId, out _);
                TryKillProcess(process);
                ClearPersistedProcessInfo(sessionId, startedPid);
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
        ObjectDisposedException.ThrowIf(Volatile.Read(ref _disposed) != 0, this);
        if (!_profile.SupportsSessionResume ||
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
        if (!_resumingSessions.TryAdd(trimmedId, 0))
        {
            _logger.LogWarning(
                "CLI 适配器 {Adapter} 会话 {SessionId} 正在并发续跑中，已拒绝重入调用以防覆盖托管子进程句柄。",
                _profile.Name,
                trimmedId);
            return false;
        }

        Process? process = null;
        int? startedPid = null;
        string entryKey = trimmedId;
        try
        {
            if (await IsTrackedSessionStillRunningAfterGraceAsync(trimmedId, cancellationToken).ConfigureAwait(false))
            {
                _logger.LogWarning(
                    "CLI 适配器 {Adapter} 会话 {SessionId} 当前仍有运行中子进程，拒绝并发续跑以防覆盖托管句柄。",
                    _profile.Name,
                    trimmedId);
                return false;
            }

            string effectiveResumeSessionId = trimmedId;
            if (_profile.CaptureNativeSessionIdFromOutput && !_profile.UseGuidSessionId)
            {
                string? resolvedNativeId = await TryResolveNativeSessionIdAsync(trimmedId, cancellationToken).ConfigureAwait(false);
                if (string.IsNullOrWhiteSpace(resolvedNativeId))
                {
                    return false;
                }

                effectiveResumeSessionId = resolvedNativeId;
            }

            TryFindSessionEntry(trimmedId, effectiveResumeSessionId, out entryKey, out PersistedNativeSessionEntry? persistedEntry);
            if (persistedEntry?.Pid is int livePid && livePid > 0 &&
                persistedEntry.ProcessStartTimeUtc is DateTimeOffset liveStartUtc &&
                await IsPersistedProcessStillAliveAfterGraceAsync(livePid, liveStartUtc, cancellationToken).ConfigureAwait(false))
            {
                _logger.LogWarning(
                    "CLI 适配器 {Adapter} 会话 {SessionId} 的持久化进程（PID={Pid}）仍在运行中，拒绝并发续跑。",
                    _profile.Name,
                    trimmedId,
                    livePid);
                return false;
            }

            string workingDir = ResolveResumeWorkingDirectory(trimmedId, persistedEntry);
            string? resolvedModel = persistedEntry?.ResolvedModel;
            Enum_ReadOnlyModeKind readOnlyModeKind = persistedEntry?.EffectiveReadOnlyModeKind ?? Enum_ReadOnlyModeKind.None;

            IReadOnlyList<string> effectiveDirectResumeTemplates = BuildEffectiveLaunchTemplates(
                _profile.ResumeArgumentTemplates,
                resolvedModel,
                readOnlyModeKind);
            IReadOnlyList<string> effectiveStdinResumeTemplates = BuildEffectiveLaunchTemplates(
                _profile.StdinResumeArgumentTemplates,
                resolvedModel,
                readOnlyModeKind);

            bool useStdin = ShouldUseStdin(
                prompt,
                effectiveDirectResumeTemplates,
                effectiveStdinResumeTemplates,
                resolvedExe,
                resolvedModel,
                workingDir,
                effectiveResumeSessionId);
            IReadOnlyList<string> templates = useStdin ? effectiveStdinResumeTemplates : effectiveDirectResumeTemplates;

            ProcessStartInfo startInfo = new()
            {
                FileName = resolvedExe,
                WorkingDirectory = workingDir,
                UseShellExecute = false,
                CreateNoWindow = true,
                RedirectStandardInput = useStdin,
                RedirectStandardOutput = true,
                RedirectStandardError = true
            };
            string bindingSessionId = !string.IsNullOrWhiteSpace(entryKey) ? entryKey : trimmedId;
            if (TryGetTrackedMcpBinding(bindingSessionId, out SessionMcpBinding binding) ||
                TryGetTrackedMcpBinding(trimmedId, out binding))
            {
                ApplyAgentBoardEnvironment(startInfo, binding.TaskId, binding.RepositoryId, binding.ToolProfile, bindingSessionId, binding.ServerUrl);
            }
            else if (persistedEntry?.TaskId is long persistedTaskId)
            {
                SessionMcpBinding restoredBinding = new(persistedTaskId, persistedEntry.RepositoryId, persistedEntry.ToolProfile, persistedEntry.ServerUrl);
                SetTrackedMcpBinding(bindingSessionId, restoredBinding);
                ApplyAgentBoardEnvironment(startInfo, persistedTaskId, persistedEntry.RepositoryId, persistedEntry.ToolProfile, bindingSessionId, persistedEntry.ServerUrl);
            }
            else
            {
                // 防止服务端重启后未命中内存与持久化绑定表时继承宿主进程残留的 AGENTBOARD_* 环境变量导致跨仓串台。
                startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_TASK_ID);
                startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_REPO_ID);
                startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_ROLE);
                startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE);
                startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_SESSION_ID);
                PrependAgentBoardBinToPath(startInfo);
            }

            foreach (string template in templates)
            {
                startInfo.ArgumentList.Add(ExpandTemplate(template, prompt, resolvedModel, workingDir, effectiveResumeSessionId));
            }

            if (IsTrackedSessionRunning(trimmedId))
            {
                return false;
            }

            process = new Process { StartInfo = startInfo, EnableRaisingEvents = false };
            if (!process.Start())
            {
                process.Dispose();
                process = null;
                return false;
            }

            if (!_runningProcesses.TryAdd(trimmedId, process))
            {
                _logger.LogWarning(
                    "CLI 适配器 {Adapter} 会话 {SessionId} 在拉起续跑子进程时检测到并发活跃句柄，已中止重复子进程。",
                    _profile.Name,
                    trimmedId);
                TryKillProcess(process);
                process.Dispose();
                process = null;
                return false;
            }

            DateTimeOffset? processStartTimeUtc;
            (startedPid, processStartTimeUtc) = TryCaptureProcessIdentity(process);
            RecordSessionProcessIdentity(entryKey, effectiveResumeSessionId, workingDir, startedPid, processStartTimeUtc);

            process.Exited += (_, _) => HandleTrackedProcessExited(trimmedId, process, startedPid, entryKey);
            try
            {
                process.EnableRaisingEvents = true;
                if (process.HasExited)
                {
                    HandleTrackedProcessExited(trimmedId, process, startedPid, entryKey);
                }
            }
            catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
            {
                HandleTrackedProcessExited(trimmedId, process, startedPid, entryKey);
            }

            TrackStdoutDrain(trimmedId, process, startedPid, entryKey);

            if (useStdin)
            {
                await WriteUtf8PromptToStdinAsync(process, prompt, cancellationToken).ConfigureAwait(false);
            }

            return true;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            if (process is not null)
            {
                _runningProcesses.TryRemove(new KeyValuePair<string, Process>(trimmedId, process));
                TryKillProcess(process);
                ClearPersistedProcessInfo(entryKey, startedPid);
            }
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "CLI 适配器 {Adapter} 续跑会话 {SessionId} 失败。", _profile.Name, trimmedId);
            if (process is not null)
            {
                _runningProcesses.TryRemove(new KeyValuePair<string, Process>(trimmedId, process));
                TryKillProcess(process);
                ClearPersistedProcessInfo(entryKey, startedPid);
            }
            return false;
        }
        finally
        {
            _resumingSessions.TryRemove(trimmedId, out _);
        }
    }

    private static readonly TimeSpan ResumeRunningProcessGraceWindow = TimeSpan.FromMilliseconds(400);

    private async Task<bool> IsTrackedSessionStillRunningAfterGraceAsync(string key, CancellationToken cancellationToken)
    {
        if (!_runningProcesses.TryGetValue(key, out Process? existing))
        {
            return false;
        }

        if (IsProcessExitedSafe(existing))
        {
            _runningProcesses.TryRemove(new KeyValuePair<string, Process>(key, existing));
            return false;
        }

        using CancellationTokenSource graceCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        graceCts.CancelAfter(ResumeRunningProcessGraceWindow);
        try
        {
            await existing.WaitForExitAsync(graceCts.Token).ConfigureAwait(false);
            _runningProcesses.TryRemove(new KeyValuePair<string, Process>(key, existing));
            return false;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (OperationCanceledException)
        {
            return !IsProcessExitedSafe(existing);
        }
        catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
        {
            _runningProcesses.TryRemove(new KeyValuePair<string, Process>(key, existing));
            return false;
        }
    }

    private static async Task<bool> IsPersistedProcessStillAliveAfterGraceAsync(
        int pid,
        DateTimeOffset expectedStartTimeUtc,
        CancellationToken cancellationToken)
    {
        if (!IsPersistedProcessAlive(pid, expectedStartTimeUtc))
        {
            return false;
        }

        try
        {
            using Process candidate = Process.GetProcessById(pid);
            if (candidate.HasExited)
            {
                return false;
            }

            DateTimeOffset actualStartUtc = new(candidate.StartTime.ToUniversalTime(), TimeSpan.Zero);
            if ((actualStartUtc - expectedStartTimeUtc).Duration() > TimeSpan.FromSeconds(2))
            {
                return false;
            }

            using CancellationTokenSource graceCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            graceCts.CancelAfter(ResumeRunningProcessGraceWindow);
            await candidate.WaitForExitAsync(graceCts.Token).ConfigureAwait(false);
            return false;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (OperationCanceledException)
        {
            return IsPersistedProcessAlive(pid, expectedStartTimeUtc);
        }
        catch
        {
            return false;
        }
    }

    private bool IsTrackedSessionRunning(string key)
    {
        if (_runningProcesses.TryGetValue(key, out Process? existing))
        {
            if (!IsProcessExitedSafe(existing))
            {
                return true;
            }

            _runningProcesses.TryRemove(new KeyValuePair<string, Process>(key, existing));
        }

        return false;
    }

    public async Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
    {
        string key = sessionId?.Trim() ?? string.Empty;
        if (string.IsNullOrEmpty(key))
        {
            return new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.NotFound,
                OpenHint = BuildSessionOpenHint(key)
            };
        }

        Enum_SessionRunState state = Enum_SessionRunState.NotFound;
        bool trackedInMemory = false;
        bool knownSession = false;
        string? matchedEntryKey = null;

        if (_runningProcesses.TryGetValue(key, out Process? process))
        {
            trackedInMemory = true;
            knownSession = true;
            try
            {
                if (process.HasExited)
                {
                    state = Enum_SessionRunState.Exited;
                    _runningProcesses.TryRemove(new KeyValuePair<string, Process>(key, process));
                }
                else
                {
                    state = Enum_SessionRunState.Running;
                }
            }
            catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
            {
                state = Enum_SessionRunState.Exited;
                _runningProcesses.TryRemove(new KeyValuePair<string, Process>(key, process));
            }
        }

        if (!trackedInMemory &&
            TryFindSessionEntry(key, null, out string entryKey, out PersistedNativeSessionEntry? persisted))
        {
            knownSession = true;
            matchedEntryKey = entryKey;
            if (persisted?.Pid is int persistedPid && persistedPid > 0 &&
                persisted.ProcessStartTimeUtc is DateTimeOffset expectedStartUtc)
            {
                if (IsPersistedProcessAlive(persistedPid, expectedStartUtc))
                {
                    state = Enum_SessionRunState.Running;
                }
                else
                {
                    ClearPersistedProcessInfo(entryKey, persistedPid);
                    state = Enum_SessionRunState.Exited;
                }
            }
            else
            {
                state = Enum_SessionRunState.Exited;
            }
        }

        if (!knownSession &&
            (_sessionLastOutput.ContainsKey(key) || _sessionWorkingDirs.ContainsKey(key)))
        {
            knownSession = true;
            state = Enum_SessionRunState.Exited;
        }

        string? summary = null;
        if (state == Enum_SessionRunState.Exited)
        {
            if (_stdoutDrainTasks.TryGetValue(key, out Task? drainTask) && !drainTask.IsCompleted)
            {
                try
                {
                    await drainTask.WaitAsync(TimeSpan.FromMilliseconds(500), cancellationToken).ConfigureAwait(false);
                }
                catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
                {
                    throw;
                }
                catch (Exception ex)
                {
                    _logger.LogDebug(ex, "等待 CLI 会话 {SessionId} stdout 排空超时或中断，降级读取已有输出缓存。", key);
                }
            }

            if (!_sessionLastOutput.TryGetValue(key, out summary) &&
                !string.IsNullOrWhiteSpace(matchedEntryKey) &&
                !string.Equals(matchedEntryKey, key, StringComparison.Ordinal))
            {
                _sessionLastOutput.TryGetValue(matchedEntryKey, out summary);
            }
        }

        return new AdapterSessionStatus
        {
            RunState = state,
            Summary = summary,
            OpenHint = BuildSessionOpenHint(key)
        };
    }

    public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
    {
        string key = sessionId?.Trim() ?? string.Empty;
        if (string.IsNullOrEmpty(key))
        {
            return Task.FromResult(false);
        }

        if (_runningProcesses.TryRemove(key, out Process? process))
        {
            int? pid = null;
            try
            {
                pid = process.Id;
            }
            catch
            {
                // 忽略已退出进程的 Id 读取异常。
            }

            string persistedEntryKey = TryFindSessionEntry(key, null, out string resolvedEntryKey, out _)
                ? resolvedEntryKey
                : key;

            try
            {
                if (!process.HasExited)
                {
                    process.Kill(entireProcessTree: true);
                }
                ClearPersistedProcessInfo(persistedEntryKey, pid);
                return Task.FromResult(true);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "取消 CLI 会话 {SessionId} 时终止进程失败。", key);
                ClearPersistedProcessInfo(persistedEntryKey, pid);
                return Task.FromResult(false);
            }
        }

        if (TryFindSessionEntry(key, null, out string entryKey, out PersistedNativeSessionEntry? persisted) &&
            persisted?.Pid is int persistedPid && persistedPid > 0 &&
            persisted.ProcessStartTimeUtc is DateTimeOffset expectedStartUtc)
        {
            bool killed = TryKillPersistedProcess(persistedPid, expectedStartUtc);
            ClearPersistedProcessInfo(entryKey, persistedPid);
            return Task.FromResult(killed);
        }

        return Task.FromResult(false);
    }

    public async Task<AdapterSessionUsage?> GetSessionUsageAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return null;
        }

        string key = sessionId.Trim();
        if (_stdoutDrainTasks.TryGetValue(key, out Task? drainTask) && !drainTask.IsCompleted)
        {
            bool processStillRunning = _runningProcesses.TryGetValue(key, out Process? proc) && !IsProcessExitedSafe(proc);
            // 若子进程仍在运行（例如卡在 wf advance 等待服务端返回）且流式回调已实时捕获用量，
            // 仅做极短等待即刻返回实时快照，避免 500ms 阻塞；进程已退出或尚无实时快照时等待至多 500ms 排空尾行。
            TimeSpan waitBudget = processStillRunning && _sessionUsage.ContainsKey(key)
                ? TimeSpan.FromMilliseconds(25)
                : TimeSpan.FromMilliseconds(500);
            try
            {
                await drainTask.WaitAsync(waitBudget, cancellationToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                throw;
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "查询 CLI 会话 {SessionId} 用量时等待 stdout 排空未完成，降级返回实时快照。", key);
            }
        }

        return _sessionUsage.TryGetValue(key, out AdapterSessionUsage? usage) ? usage : null;
    }

    public async Task<AdapterSessionUsage?> WaitForSessionExitAndUsageAsync(
        string sessionId,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return null;
        }

        string key = sessionId.Trim();
        if (_stdoutDrainTasks.TryGetValue(key, out Task? drainTask) && !drainTask.IsCompleted)
        {
            await drainTask.WaitAsync(cancellationToken).ConfigureAwait(false);
        }

        if (_runningProcesses.TryGetValue(key, out Process? process))
        {
            try
            {
                if (!process.HasExited)
                {
                    await process.WaitForExitAsync(cancellationToken).ConfigureAwait(false);
                }
            }
            catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
            {
                // 进程句柄已被回收，视作已退出。
            }
        }

        return _sessionUsage.TryGetValue(key, out AdapterSessionUsage? usage) ? usage : null;
    }

    private static bool IsProcessExitedSafe(Process process)
    {
        try
        {
            return process.HasExited;
        }
        catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
        {
            return true;
        }
    }

    internal void TryRecordSessionUsage(string sessionId, AdapterSessionUsage usage)
    {
        if (string.IsNullOrWhiteSpace(sessionId) || usage is null)
        {
            return;
        }

        EnsureUsageCacheCapacity(sessionId);

        _sessionUsage.AddOrUpdate(
            sessionId,
            usage,
            (_, existing) => AdapterUsageParser.CombineSessionUsage(sessionId, existing, usage));
    }

    private void SetSessionUsageSnapshot(string sessionId, AdapterSessionUsage usage)
    {
        if (string.IsNullOrWhiteSpace(sessionId) || usage is null)
        {
            return;
        }

        EnsureUsageCacheCapacity(sessionId);
        _sessionUsage[sessionId] = usage;
    }

    private void EnsureUsageCacheCapacity(string sessionId)
    {
        if (_sessionUsage.Count >= MAX_CLI_USAGE_CACHE_ENTRIES && !_sessionUsage.ContainsKey(sessionId))
        {
            foreach (string staleKey in _sessionUsage.Keys.Take(MAX_CLI_USAGE_CACHE_ENTRIES / 2))
            {
                _sessionUsage.TryRemove(staleKey, out _);
                _sessionLastOutput.TryRemove(staleKey, out _);
                _stdoutDrainTasks.TryRemove(staleKey, out _);
            }
        }
    }

    internal static AdapterSessionUsage? TryParseCliUsageOutput(string adapterName, string sessionId, string? outputText)
    {
        return AdapterUsageParser.TryParseFromCliOutput(adapterName, sessionId, outputText);
    }

    public bool TryGetNativeSessionId(string sessionId, out string? nativeSessionId)
    {
        nativeSessionId = null;
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        string trimmed = sessionId.Trim();
        // 获取 _sessionStoreLock 以确保返回 true 时对应的 PersistNativeSessionStoreCore 磁盘写入已完成（消除重启读取竞态）
        lock (_sessionStoreLock)
        {
            if (_nativeSessionEntries.TryGetValue(trimmed, out PersistedNativeSessionEntry? entry) &&
                !string.IsNullOrWhiteSpace(entry.NativeSessionId))
            {
                nativeSessionId = entry.NativeSessionId;
                return true;
            }
        }

        return false;
    }

    public static bool TryExtractNativeSessionIdFromLine(string? line, out string nativeSessionId)
    {
        nativeSessionId = string.Empty;
        if (string.IsNullOrWhiteSpace(line))
        {
            return false;
        }

        string trimmed = line.Trim();
        if (trimmed.StartsWith('{') && trimmed.EndsWith('}'))
        {
            try
            {
                using JsonDocument doc = JsonDocument.Parse(trimmed);
                if (doc.RootElement.ValueKind == JsonValueKind.Object)
                {
                    if (TryReadNonEmptyStringProperty(doc.RootElement, "thread_id", out string threadId) &&
                        IsPlausibleNativeSessionId(threadId))
                    {
                        nativeSessionId = threadId;
                        return true;
                    }

                    string? eventType = TryReadNonEmptyStringProperty(doc.RootElement, "type", out string parsedType)
                        ? parsedType
                        : null;
                    bool isSessionStartEvent = string.Equals(eventType, "thread.started", StringComparison.OrdinalIgnoreCase)
                        || string.Equals(eventType, "session.started", StringComparison.OrdinalIgnoreCase);
                    if (isSessionStartEvent)
                    {
                        foreach (string propName in new[] { "threadId", "session_id", "sessionId", "id" })
                        {
                            if (TryReadNonEmptyStringProperty(doc.RootElement, propName, out string candidate) &&
                                IsPlausibleNativeSessionId(candidate))
                            {
                                nativeSessionId = candidate;
                                return true;
                            }
                        }
                    }
                }
            }
            catch (JsonException)
            {
                // 非法或截断 JSON 行继续走纯文本兜底正则匹配。
            }
        }

        Match match = NativeSessionIdTextRegex.Match(trimmed);
        if (match.Success)
        {
            string candidate = match.Groups[1].Value.Trim();
            if (IsPlausibleNativeSessionId(candidate))
            {
                nativeSessionId = candidate;
                return true;
            }
        }

        return false;
    }

    private static bool TryReadNonEmptyStringProperty(JsonElement obj, string propertyName, out string value)
    {
        value = string.Empty;
        if (obj.TryGetProperty(propertyName, out JsonElement prop) && prop.ValueKind == JsonValueKind.String)
        {
            string? text = prop.GetString()?.Trim();
            if (!string.IsNullOrWhiteSpace(text))
            {
                value = text;
                return true;
            }
        }

        return false;
    }

    private static bool IsPlausibleNativeSessionId(string value)
    {
        if (string.IsNullOrWhiteSpace(value) || value.Length is < 6 or > 128)
        {
            return false;
        }

        foreach (char ch in value)
        {
            if (char.IsWhiteSpace(ch))
            {
                return false;
            }
        }

        return value.Any(char.IsLetterOrDigit);
    }

    private string ResolveResumeWorkingDirectory(string sessionId, PersistedNativeSessionEntry? persistedEntry = null)
    {
        if (TryGetTrackedWorkingDirectory(sessionId, out string? knownDir) &&
            !string.IsNullOrWhiteSpace(knownDir) &&
            Directory.Exists(knownDir))
        {
            return knownDir;
        }

        if (persistedEntry is not null &&
            !string.IsNullOrWhiteSpace(persistedEntry.WorkingDirectory) &&
            Directory.Exists(persistedEntry.WorkingDirectory))
        {
            SetTrackedWorkingDirectory(sessionId, persistedEntry.WorkingDirectory);
            return persistedEntry.WorkingDirectory;
        }

        if (_nativeSessionEntries.TryGetValue(sessionId, out PersistedNativeSessionEntry? entry) &&
            !string.IsNullOrWhiteSpace(entry.WorkingDirectory) &&
            Directory.Exists(entry.WorkingDirectory))
        {
            SetTrackedWorkingDirectory(sessionId, entry.WorkingDirectory);
            return entry.WorkingDirectory;
        }

        if (!string.IsNullOrWhiteSpace(_fallbackWorkingDir) && Directory.Exists(_fallbackWorkingDir))
        {
            return _fallbackWorkingDir;
        }

        return Directory.GetCurrentDirectory();
    }

    private async Task<string?> TryResolveNativeSessionIdAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (TryGetNativeSessionId(sessionId, out string? mapped) && !string.IsNullOrWhiteSpace(mapped))
        {
            return mapped;
        }

        if (_stdoutDrainTasks.TryGetValue(sessionId, out Task? drainTask) && !drainTask.IsCompleted)
        {
            try
            {
                await drainTask.WaitAsync(TimeSpan.FromMilliseconds(500), cancellationToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                throw;
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "等待 CLI 会话 {SessionId} 捕获原生会话 ID 超时或中断，继续读取已有映射。", sessionId);
            }
        }

        if (TryGetNativeSessionId(sessionId, out mapped) && !string.IsNullOrWhiteSpace(mapped))
        {
            return mapped;
        }

        // 若调用方直接传入已记录的真实原生 thread_id，也允许原地续跑。
        foreach (PersistedNativeSessionEntry entry in _nativeSessionEntries.Values)
        {
            if (string.Equals(entry.NativeSessionId, sessionId, StringComparison.Ordinal))
            {
                return entry.NativeSessionId;
            }
        }

        return null;
    }

    private void TryCaptureNativeSessionIdFromOutputLine(string sessionId, string line)
    {
        if (TryExtractNativeSessionIdFromLine(line, out string nativeId))
        {
            RecordNativeSessionId(sessionId, nativeId);
        }
    }

    private bool TryFindSessionEntry(
        string sessionId,
        string? nativeSessionId,
        out string matchedKey,
        out PersistedNativeSessionEntry? matchedEntry)
    {
        matchedKey = sessionId;
        if (_nativeSessionEntries.TryGetValue(sessionId, out matchedEntry))
        {
            return true;
        }

        foreach ((string key, PersistedNativeSessionEntry entry) in _nativeSessionEntries)
        {
            if (string.Equals(entry.NativeSessionId, sessionId, StringComparison.Ordinal) ||
                (!string.IsNullOrWhiteSpace(nativeSessionId) &&
                 string.Equals(entry.NativeSessionId, nativeSessionId, StringComparison.Ordinal)))
            {
                matchedKey = key;
                matchedEntry = entry;
                return true;
            }
        }

        matchedEntry = null;
        return false;
    }

    private void RecordSessionLaunchMetadata(
        string sessionId,
        string? nativeSessionId,
        string workingDir,
        string? resolvedModel,
        Enum_ReadOnlyModeKind readOnlyModeKind,
        long taskId,
        string? repositoryId,
        string? toolProfile,
        string? serverUrl,
        int? pid,
        DateTimeOffset? processStartTimeUtc)
    {
        string trimmedKey = sessionId.Trim();
        lock (_sessionStoreLock)
        {
            _nativeSessionEntries.TryGetValue(trimmedKey, out PersistedNativeSessionEntry? existing);
            PersistedNativeSessionEntry entry = existing is not null
                ? CloneSessionEntry(existing)
                : new PersistedNativeSessionEntry();

            if (!string.IsNullOrWhiteSpace(nativeSessionId))
            {
                entry.NativeSessionId = nativeSessionId.Trim();
            }

            if (!string.IsNullOrWhiteSpace(workingDir))
            {
                entry.WorkingDirectory = workingDir.Trim();
            }

            entry.ResolvedModel = NormalizeOptionalString(resolvedModel);
            entry.ReadOnlyMode = readOnlyModeKind != Enum_ReadOnlyModeKind.None;
            entry.ReadOnlyModeKind = readOnlyModeKind;
            entry.TaskId = taskId;
            entry.RepositoryId = NormalizeOptionalString(repositoryId);
            entry.ToolProfile = NormalizeOptionalString(toolProfile);
            entry.ServerUrl = NormalizeOptionalString(serverUrl);
            entry.Pid = pid;
            entry.ProcessStartTimeUtc = processStartTimeUtc;
            entry.UpdatedAtUtc = DateTimeOffset.UtcNow;

            _nativeSessionEntries[trimmedKey] = entry;
            PersistNativeSessionStoreCore();
        }
    }

    private void RecordSessionProcessIdentity(
        string entryKey,
        string? nativeSessionId,
        string workingDir,
        int? pid,
        DateTimeOffset? processStartTimeUtc)
    {
        if (string.IsNullOrWhiteSpace(entryKey))
        {
            return;
        }

        string trimmedKey = entryKey.Trim();
        lock (_sessionStoreLock)
        {
            _nativeSessionEntries.TryGetValue(trimmedKey, out PersistedNativeSessionEntry? existing);
            PersistedNativeSessionEntry entry = existing is not null
                ? CloneSessionEntry(existing)
                : new PersistedNativeSessionEntry();

            if (string.IsNullOrWhiteSpace(entry.NativeSessionId) && !string.IsNullOrWhiteSpace(nativeSessionId))
            {
                entry.NativeSessionId = nativeSessionId.Trim();
            }

            if (string.IsNullOrWhiteSpace(entry.WorkingDirectory) && !string.IsNullOrWhiteSpace(workingDir))
            {
                entry.WorkingDirectory = workingDir.Trim();
            }

            entry.Pid = pid;
            entry.ProcessStartTimeUtc = processStartTimeUtc;
            entry.UpdatedAtUtc = DateTimeOffset.UtcNow;

            _nativeSessionEntries[trimmedKey] = entry;
            PersistNativeSessionStoreCore();
        }
    }

    private void ClearPersistedProcessInfo(string entryKey, int? expectedPid)
    {
        if (string.IsNullOrWhiteSpace(entryKey))
        {
            return;
        }

        string trimmedKey = entryKey.Trim();
        lock (_sessionStoreLock)
        {
            if (!_nativeSessionEntries.TryGetValue(trimmedKey, out PersistedNativeSessionEntry? existing))
            {
                return;
            }

            if (!existing.Pid.HasValue && !existing.ProcessStartTimeUtc.HasValue)
            {
                return;
            }

            if (expectedPid.HasValue && existing.Pid.HasValue && existing.Pid.Value != expectedPid.Value)
            {
                // 已有更新的续跑进程接管该会话，切勿覆盖新进程的 PID 记录。
                return;
            }

            PersistedNativeSessionEntry updated = CloneSessionEntry(existing);
            updated.Pid = null;
            updated.ProcessStartTimeUtc = null;
            updated.UpdatedAtUtc = DateTimeOffset.UtcNow;
            _nativeSessionEntries[trimmedKey] = updated;
            PersistNativeSessionStoreCore();
        }
    }

    private void HandleTrackedProcessExited(string sessionId, Process process, int? startedPid, string? entryKey = null)
    {
        _runningProcesses.TryRemove(new KeyValuePair<string, Process>(sessionId, process));
        ClearPersistedProcessInfo(entryKey ?? sessionId, startedPid);
    }

    private static (int? Pid, DateTimeOffset? StartTimeUtc) TryCaptureProcessIdentity(Process process)
    {
        try
        {
            int pid = process.Id;
            DateTimeOffset startTimeUtc = new(process.StartTime.ToUniversalTime(), TimeSpan.Zero);
            return (pid, startTimeUtc);
        }
        catch
        {
            return (null, null);
        }
    }

    private static bool IsPersistedProcessAlive(int pid, DateTimeOffset expectedStartTimeUtc)
    {
        if (pid <= 0)
        {
            return false;
        }

        try
        {
            using Process candidate = Process.GetProcessById(pid);
            if (candidate.HasExited)
            {
                return false;
            }

            DateTimeOffset actualStartUtc = new(candidate.StartTime.ToUniversalTime(), TimeSpan.Zero);
            return (actualStartUtc - expectedStartTimeUtc).Duration() <= TimeSpan.FromSeconds(2);
        }
        catch
        {
            return false;
        }
    }

    private static bool TryKillPersistedProcess(int pid, DateTimeOffset expectedStartTimeUtc)
    {
        if (pid <= 0)
        {
            return false;
        }

        try
        {
            using Process candidate = Process.GetProcessById(pid);
            if (candidate.HasExited)
            {
                return false;
            }

            DateTimeOffset actualStartUtc = new(candidate.StartTime.ToUniversalTime(), TimeSpan.Zero);
            if ((actualStartUtc - expectedStartTimeUtc).Duration() > TimeSpan.FromSeconds(2))
            {
                return false;
            }

            candidate.Kill(entireProcessTree: true);
            return true;
        }
        catch
        {
            return false;
        }
    }

    private static PersistedNativeSessionEntry CloneSessionEntry(PersistedNativeSessionEntry source) => new()
    {
        NativeSessionId = source.NativeSessionId,
        WorkingDirectory = source.WorkingDirectory,
        ResolvedModel = source.ResolvedModel,
        ReadOnlyMode = source.ReadOnlyMode,
        ReadOnlyModeKind = source.ReadOnlyModeKind,
        TaskId = source.TaskId,
        RepositoryId = source.RepositoryId,
        ToolProfile = source.ToolProfile,
        ServerUrl = source.ServerUrl,
        Pid = source.Pid,
        ProcessStartTimeUtc = source.ProcessStartTimeUtc,
        UpdatedAtUtc = source.UpdatedAtUtc
    };

    private static string? NormalizeOptionalString(string? value)
    {
        return string.IsNullOrWhiteSpace(value) ? null : value.Trim();
    }

    private void RecordNativeSessionId(string sessionId, string nativeSessionId)
    {
        if (string.IsNullOrWhiteSpace(sessionId) || string.IsNullOrWhiteSpace(nativeSessionId))
        {
            return;
        }

        string trimmedKey = sessionId.Trim();
        string trimmedNative = nativeSessionId.Trim();
        string? workingDir = _sessionWorkingDirs.TryGetValue(trimmedKey, out (string WorkingDir, long AccessSeq) wdEntry)
            ? wdEntry.WorkingDir
            : null;

        lock (_sessionStoreLock)
        {
            if (_nativeSessionEntries.TryGetValue(trimmedKey, out PersistedNativeSessionEntry? existing) &&
                string.Equals(existing.NativeSessionId, trimmedNative, StringComparison.Ordinal) &&
                (string.IsNullOrWhiteSpace(workingDir) ||
                 string.Equals(existing.WorkingDirectory, workingDir, StringComparison.Ordinal)))
            {
                return;
            }

            PersistedNativeSessionEntry updated = existing is not null
                ? CloneSessionEntry(existing)
                : new PersistedNativeSessionEntry();
            updated.NativeSessionId = trimmedNative;
            updated.WorkingDirectory = !string.IsNullOrWhiteSpace(workingDir) ? workingDir : existing?.WorkingDirectory;
            updated.UpdatedAtUtc = DateTimeOffset.UtcNow;

            _nativeSessionEntries[trimmedKey] = updated;
            PersistNativeSessionStoreCore();
        }
    }

    private void LoadNativeSessionStore()
    {
        string? storePath = _profile.SessionIdStorePath;
        if (string.IsNullOrWhiteSpace(storePath) || !File.Exists(storePath))
        {
            return;
        }

        try
        {
            string? json = null;
            for (int attempt = 0; attempt < 4; attempt++)
            {
                try
                {
                    json = File.ReadAllText(storePath);
                    break;
                }
                catch (IOException) when (attempt < 3)
                {
                    Thread.Sleep(20);
                }
            }

            if (string.IsNullOrWhiteSpace(json))
            {
                return;
            }

            using JsonDocument doc = JsonDocument.Parse(json);
            if (doc.RootElement.ValueKind != JsonValueKind.Object)
            {
                return;
            }

            if (doc.RootElement.TryGetProperty("sessions", out JsonElement sessionsProp) &&
                sessionsProp.ValueKind == JsonValueKind.Object)
            {
                PersistedNativeSessionStore? parsed = JsonSerializer.Deserialize<PersistedNativeSessionStore>(json, SessionMapJsonOptions);
                if (parsed?.Sessions is null)
                {
                    return;
                }

                foreach ((string key, PersistedNativeSessionEntry entry) in parsed.Sessions)
                {
                    if (string.IsNullOrWhiteSpace(key) || entry is null)
                    {
                        continue;
                    }

                    string normalizedNative = entry.NativeSessionId?.Trim() ?? string.Empty;
                    string? normalizedWorkingDir = NormalizeOptionalString(entry.WorkingDirectory);
                    string? normalizedModel = NormalizeOptionalString(entry.ResolvedModel);
                    string? normalizedRepoId = NormalizeOptionalString(entry.RepositoryId);
                    string? normalizedToolProfile = NormalizeOptionalString(entry.ToolProfile);
                    string? normalizedServerUrl = NormalizeOptionalString(entry.ServerUrl);
                    int? normalizedPid = entry.Pid is > 0 ? entry.Pid : null;
                    Enum_ReadOnlyModeKind effectiveReadOnlyKind = entry.EffectiveReadOnlyModeKind;

                    if (string.IsNullOrEmpty(normalizedNative) &&
                        normalizedWorkingDir is null &&
                        normalizedModel is null &&
                        effectiveReadOnlyKind == Enum_ReadOnlyModeKind.None &&
                        !entry.TaskId.HasValue &&
                        normalizedPid is null)
                    {
                        continue;
                    }

                    string normalizedKey = key.Trim();
                    _nativeSessionEntries[normalizedKey] = new PersistedNativeSessionEntry
                    {
                        NativeSessionId = normalizedNative,
                        WorkingDirectory = normalizedWorkingDir,
                        ResolvedModel = normalizedModel,
                        ReadOnlyMode = effectiveReadOnlyKind != Enum_ReadOnlyModeKind.None,
                        ReadOnlyModeKind = effectiveReadOnlyKind,
                        TaskId = entry.TaskId,
                        RepositoryId = normalizedRepoId,
                        ToolProfile = normalizedToolProfile,
                        ServerUrl = normalizedServerUrl,
                        Pid = normalizedPid,
                        ProcessStartTimeUtc = normalizedPid.HasValue ? entry.ProcessStartTimeUtc : null,
                        UpdatedAtUtc = entry.UpdatedAtUtc == default ? DateTimeOffset.UtcNow : entry.UpdatedAtUtc
                    };
                    if (!string.IsNullOrWhiteSpace(normalizedWorkingDir))
                    {
                        SetTrackedWorkingDirectory(normalizedKey, normalizedWorkingDir);
                    }
                    if (entry.TaskId is long persistedTaskId)
                    {
                        SetTrackedMcpBinding(normalizedKey, new SessionMcpBinding(persistedTaskId, normalizedRepoId, normalizedToolProfile, normalizedServerUrl));
                    }
                }

                return;
            }

            // 兼容扁平格式：{ "pseudo-session-id": "native-thread-id" }
            foreach (JsonProperty prop in doc.RootElement.EnumerateObject())
            {
                if (prop.Value.ValueKind == JsonValueKind.String)
                {
                    string? nativeVal = prop.Value.GetString()?.Trim();
                    if (!string.IsNullOrWhiteSpace(prop.Name) && !string.IsNullOrWhiteSpace(nativeVal))
                    {
                        _nativeSessionEntries[prop.Name.Trim()] = new PersistedNativeSessionEntry
                        {
                            NativeSessionId = nativeVal,
                            UpdatedAtUtc = DateTimeOffset.UtcNow
                        };
                    }
                }
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "读取 CLI 适配器 {Adapter} 会话映射文件失败：{Path}，已忽略损坏数据。", _profile.Name, storePath);
        }
    }

    private void PersistNativeSessionStoreCore()
    {
        List<KeyValuePair<string, PersistedNativeSessionEntry>> ordered = _nativeSessionEntries
            .OrderByDescending(pair => _runningProcesses.ContainsKey(pair.Key) ? 1 : 0)
            .ThenByDescending(pair => pair.Value.UpdatedAtUtc)
            .Take(MAX_PERSISTED_NATIVE_SESSION_ENTRIES)
            .ToList();

        if (_nativeSessionEntries.Count > MAX_PERSISTED_NATIVE_SESSION_ENTRIES)
        {
            HashSet<string> keepKeys = ordered.Select(pair => pair.Key).ToHashSet(StringComparer.Ordinal);
            foreach (string staleKey in _nativeSessionEntries.Keys)
            {
                if (!keepKeys.Contains(staleKey))
                {
                    _nativeSessionEntries.TryRemove(staleKey, out _);
                }
            }
        }

        string? storePath = _profile.SessionIdStorePath;
        if (string.IsNullOrWhiteSpace(storePath))
        {
            return;
        }

        try
        {
            string? dir = Path.GetDirectoryName(storePath);
            if (!string.IsNullOrWhiteSpace(dir))
            {
                Directory.CreateDirectory(dir);
            }

            PersistedNativeSessionStore payload = new()
            {
                Sessions = ordered.ToDictionary(pair => pair.Key, pair => pair.Value, StringComparer.Ordinal)
            };
            string tmpPath = $"{storePath}.{Guid.NewGuid():N}.tmp";
            string json = JsonSerializer.Serialize(payload, SessionMapJsonOptions);
            try
            {
                File.WriteAllText(tmpPath, json, Utf8NoBom);
                File.Move(tmpPath, storePath, overwrite: true);
            }
            finally
            {
                if (File.Exists(tmpPath))
                {
                    try
                    {
                        File.Delete(tmpPath);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogDebug(ex, "清理 CLI 会话映射临时文件失败：{TmpPath}", tmpPath);
                    }
                }
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "持久化 CLI 适配器 {Adapter} 会话映射文件失败：{Path}", _profile.Name, storePath);
        }
    }

    private void TryRecordSessionLastOutput(string sessionId, string outputText)
    {
        if (string.IsNullOrWhiteSpace(sessionId) || string.IsNullOrWhiteSpace(outputText))
        {
            return;
        }

        if (_sessionLastOutput.Count >= MAX_CLI_USAGE_CACHE_ENTRIES && !_sessionLastOutput.ContainsKey(sessionId))
        {
            foreach (string staleKey in _sessionLastOutput.Keys.Take(MAX_CLI_USAGE_CACHE_ENTRIES / 2))
            {
                _sessionLastOutput.TryRemove(staleKey, out _);
                _stdoutDrainTasks.TryRemove(staleKey, out _);
            }
        }

        string trimmed = outputText.Trim();
        if (trimmed.Length > MAX_CLI_LAST_OUTPUT_CHARS)
        {
            trimmed = trimmed[^MAX_CLI_LAST_OUTPUT_CHARS..];
        }

        _sessionLastOutput[sessionId] = trimmed;
    }

    private void TrackStdoutDrain(string sessionId, Process process, int? startedPid, string? entryKey = null)
    {
        AdapterSessionUsage? baselineUsage = _sessionUsage.TryGetValue(sessionId, out AdapterSessionUsage? existing)
            ? existing
            : null;
        Task drainTask = DrainStdoutForUsageAsync(process, _profile.Name, sessionId, startedPid, entryKey ?? sessionId, baselineUsage);
        _stdoutDrainTasks[sessionId] = drainTask;
    }

    private async Task DrainStdoutForUsageAsync(
        Process process,
        string adapterName,
        string sessionId,
        int? startedPid,
        string entryKey,
        AdapterSessionUsage? baselineUsage)
    {
        AdapterUsageParser.CliUsageStreamAccumulator streamAccumulator = new(adapterName, sessionId);
        try
        {
            void OnOutputLine(string line)
            {
                if (_profile.CaptureNativeSessionIdFromOutput)
                {
                    TryCaptureNativeSessionIdFromOutputLine(sessionId, line);
                }

                if (streamAccumulator.TryProcessLine(line, out AdapterSessionUsage? processUsage, out string? unpackedResult))
                {
                    if (processUsage is not null)
                    {
                        AdapterSessionUsage combined = AdapterUsageParser.CombineSessionUsage(sessionId, baselineUsage, processUsage);
                        SetSessionUsageSnapshot(sessionId, combined);
                    }

                    if (!string.IsNullOrWhiteSpace(unpackedResult))
                    {
                        TryRecordSessionLastOutput(sessionId, unpackedResult);
                    }
                }
            }

            Task<string?> stdoutTask = ReadTailTextAsync(process.StandardOutput.BaseStream, OnOutputLine);
            Task<string?> stderrTask = ReadTailTextAsync(process.StandardError.BaseStream, OnOutputLine);
            string?[] texts = await Task.WhenAll(stdoutTask, stderrTask).ConfigureAwait(false);

            string? unpackedFinalText = streamAccumulator.UnpackedResultText;
            string? primaryText = !string.IsNullOrWhiteSpace(unpackedFinalText)
                ? unpackedFinalText
                : (!string.IsNullOrWhiteSpace(texts[0]) ? texts[0] : texts[1]);
            if (!string.IsNullOrWhiteSpace(primaryText))
            {
                TryRecordSessionLastOutput(sessionId, primaryText);
            }

            // EOF 若流式已采集到结构化用量，严禁再用 tail 二次解析叠加
            if (!streamAccumulator.HasStructuredUsage)
            {
                AdapterSessionUsage? parsed = TryParseCliUsageOutput(adapterName, sessionId, texts[0])
                    ?? TryParseCliUsageOutput(adapterName, sessionId, texts[1]);
                if (parsed is not null)
                {
                    AdapterSessionUsage combined = AdapterUsageParser.CombineSessionUsage(sessionId, baselineUsage, parsed);
                    SetSessionUsageSnapshot(sessionId, combined);
                }
            }
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "读取 CLI 会话 {SessionId} stdout/stderr 流发生异常（可能因进程被取消或提前关闭）。", sessionId);
        }
        finally
        {
            try
            {
                if (!process.HasExited)
                {
                    using CancellationTokenSource exitCts = new(TimeSpan.FromSeconds(1));
                    await process.WaitForExitAsync(exitCts.Token).ConfigureAwait(false);
                }

                if (process.HasExited)
                {
                    HandleTrackedProcessExited(sessionId, process, startedPid, entryKey);
                    process.Dispose();
                }
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "回收 CLI 会话 {SessionId} 进程句柄时发生异常。", sessionId);
            }

            try
            {
                AdapterSessionUsage? finalUsage = _sessionUsage.TryGetValue(sessionId, out AdapterSessionUsage? latest)
                    ? latest
                    : null;
                SessionProcessExited?.Invoke(sessionId, finalUsage);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "执行 CLI 会话 {SessionId} 退出订阅回调时发生未捕获异常。", sessionId);
            }
        }
    }

    private static async Task<string?> ReadTailTextAsync(Stream stream, Action<string>? onLine = null)
    {
        byte[] buffer = new byte[4096];
        using MemoryStream tailStream = new();
        Decoder? decoder = onLine is not null ? Utf8NoBom.GetDecoder() : null;
        char[]? charBuffer = onLine is not null ? new char[4096] : null;
        StringBuilder? lineBuilder = onLine is not null ? new StringBuilder() : null;

        while (true)
        {
            int read = await stream.ReadAsync(buffer, CancellationToken.None).ConfigureAwait(false);
            if (read <= 0)
            {
                break;
            }

            if (onLine is not null && decoder is not null && charBuffer is not null && lineBuilder is not null)
            {
                int decodedCount = decoder.GetChars(buffer, 0, read, charBuffer, 0, flush: false);
                for (int i = 0; i < decodedCount; i++)
                {
                    char ch = charBuffer[i];
                    if (ch == '\n')
                    {
                        string completedLine = lineBuilder.ToString().TrimEnd('\r');
                        lineBuilder.Clear();
                        if (!string.IsNullOrWhiteSpace(completedLine))
                        {
                            onLine(completedLine);
                        }
                    }
                    else if (lineBuilder.Length < MAX_CAPTURED_LINE_CHARS)
                    {
                        lineBuilder.Append(ch);
                    }
                }
            }

            tailStream.Write(buffer, 0, read);
            if (tailStream.Length > MAX_CLI_STDOUT_CAPTURE_BYTES * 2)
            {
                byte[] raw = tailStream.GetBuffer();
                int total = (int)tailStream.Length;
                int start = Math.Max(0, total - MAX_CLI_STDOUT_CAPTURE_BYTES);
                byte[] trimmed = new byte[total - start];
                Buffer.BlockCopy(raw, start, trimmed, 0, trimmed.Length);
                tailStream.SetLength(0);
                tailStream.Write(trimmed, 0, trimmed.Length);
            }
        }

        if (onLine is not null && decoder is not null && charBuffer is not null && lineBuilder is not null)
        {
            int flushCount = decoder.GetChars(buffer, 0, 0, charBuffer, 0, flush: true);
            for (int i = 0; i < flushCount && lineBuilder.Length < MAX_CAPTURED_LINE_CHARS; i++)
            {
                lineBuilder.Append(charBuffer[i]);
            }

            if (lineBuilder.Length > 0)
            {
                string trailingLine = lineBuilder.ToString().TrimEnd('\r');
                lineBuilder.Clear();
                if (!string.IsNullOrWhiteSpace(trailingLine))
                {
                    onLine(trailingLine);
                }
            }
        }

        if (tailStream.Length == 0)
        {
            return null;
        }

        byte[] finalBytes = tailStream.ToArray();
        int offset = finalBytes.Length > MAX_CLI_STDOUT_CAPTURE_BYTES
            ? finalBytes.Length - MAX_CLI_STDOUT_CAPTURE_BYTES
            : 0;
        return Utf8NoBom.GetString(finalBytes, offset, finalBytes.Length - offset);
    }

    public string BuildSessionOpenHint(string sessionId)
    {
        string displaySessionId = TryGetNativeSessionId(sessionId, out string? nativeId) && !string.IsNullOrWhiteSpace(nativeId)
            ? nativeId
            : sessionId;
        if (string.IsNullOrWhiteSpace(_profile.OpenHintTemplate))
        {
            return $"CLI 会话：{displaySessionId}";
        }

        return _profile.OpenHintTemplate.Replace("{sessionId}", displaySessionId, StringComparison.Ordinal);
    }

    private sealed class PersistedNativeSessionEntry
    {
        public string NativeSessionId { get; set; } = string.Empty;
        public string? WorkingDirectory { get; set; }
        public string? ResolvedModel { get; set; }
        public bool ReadOnlyMode { get; set; }
        public Enum_ReadOnlyModeKind? ReadOnlyModeKind { get; set; }
        public long? TaskId { get; set; }
        public string? RepositoryId { get; set; }
        public string? ToolProfile { get; set; }
        public string? ServerUrl { get; set; }
        public int? Pid { get; set; }
        public DateTimeOffset? ProcessStartTimeUtc { get; set; }
        public DateTimeOffset UpdatedAtUtc { get; set; }

        [JsonIgnore]
        public Enum_ReadOnlyModeKind EffectiveReadOnlyModeKind =>
            ReadOnlyModeKind ?? (ReadOnlyMode ? Enum_ReadOnlyModeKind.StrictNoNetwork : Enum_ReadOnlyModeKind.None);
    }

    private sealed class PersistedNativeSessionStore
    {
        public Dictionary<string, PersistedNativeSessionEntry> Sessions { get; set; } = new(StringComparer.Ordinal);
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

    private IReadOnlyList<AdapterModelOption> GetDiscoveredModelsLazy()
    {
        if (_profile.DynamicModelDiscoverer is null)
        {
            return [];
        }

        IReadOnlyList<AdapterModelOption> snapshot;
        bool shouldStartRefresh = false;
        DateTimeOffset now = DateTimeOffset.UtcNow;
        lock (_modelsLock)
        {
            snapshot = _cachedDiscoveredModels;
            bool retryEligible = !_hasSucceededDiscovery &&
                (!_lastFailedDiscoveryUtc.HasValue || (now - _lastFailedDiscoveryUtc.Value) >= FailedDiscoveryRetryInterval);
            if (retryEligible && !_discoveryInFlight)
            {
                _discoveryInFlight = true;
                shouldStartRefresh = true;
            }
        }

        if (shouldStartRefresh)
        {
            _ = Task.Run(RefreshDiscoveredModelsInBackgroundAsync);
        }

        return snapshot;
    }

    private async Task RefreshDiscoveredModelsInBackgroundAsync()
    {
        try
        {
            IReadOnlyList<AdapterModelOption> discovered = await _profile.DynamicModelDiscoverer!(CancellationToken.None)
                .ConfigureAwait(false);
            List<AdapterModelOption> copy = discovered.ToList();
            lock (_modelsLock)
            {
                _cachedDiscoveredModels = copy;
                _hasSucceededDiscovery = true;
                _lastFailedDiscoveryUtc = null;
            }
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "后台刷新 CLI 适配器 {Adapter} 模型列表失败。", _profile.Name);
            lock (_modelsLock)
            {
                _lastFailedDiscoveryUtc = DateTimeOffset.UtcNow;
            }
        }
        finally
        {
            lock (_modelsLock)
            {
                _discoveryInFlight = false;
            }
        }
    }

    private string? ResolveLaunchModel(string? requestedModel)
    {
        if (string.IsNullOrWhiteSpace(requestedModel))
        {
            return null;
        }

        string trimmed = requestedModel.Trim();
        if (string.Equals(trimmed, "auto", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(trimmed, "default", StringComparison.OrdinalIgnoreCase))
        {
            return null;
        }

        if (_profile.ModelAliasMap is not null &&
            _profile.ModelAliasMap.TryGetValue(trimmed, out string? mapped) &&
            !string.IsNullOrWhiteSpace(mapped))
        {
            return mapped.Trim();
        }

        return trimmed;
    }

    internal IReadOnlyList<string> BuildEffectiveLaunchTemplates(
        IReadOnlyList<string> baseTemplates,
        string? resolvedModel,
        Enum_ReadOnlyModeKind readOnlyModeKind)
    {
        if (baseTemplates.Count == 0)
        {
            return baseTemplates;
        }

        List<string> result = [.. BuildTemplatesWithModelFlag(baseTemplates, resolvedModel)];
        if (readOnlyModeKind == Enum_ReadOnlyModeKind.None)
        {
            if (_profile.WriteModeExtraArguments.Count > 0)
            {
                int insertIndex = Math.Clamp(_profile.WriteModeFlagInsertIndex, 0, result.Count);
                result.InsertRange(insertIndex, _profile.WriteModeExtraArguments);
            }

            return result;
        }

        IReadOnlyList<string> roArgs = readOnlyModeKind switch
        {
            Enum_ReadOnlyModeKind.InteractiveCli when _profile.InteractiveReadOnlyExtraArguments.Count > 0 => _profile.InteractiveReadOnlyExtraArguments,
            Enum_ReadOnlyModeKind.StrictNoNetwork when _profile.StrictReadOnlyExtraArguments.Count > 0 => _profile.StrictReadOnlyExtraArguments,
            _ => _profile.ReadOnlyExtraArguments
        };

        if (roArgs.Count > 0)
        {
            int insertIndex = Math.Clamp(_profile.ReadOnlyFlagInsertIndex, 0, result.Count);
            result.InsertRange(insertIndex, roArgs);
        }

        return result;
    }

    private IReadOnlyList<string> BuildTemplatesWithModelFlag(IReadOnlyList<string> baseTemplates, string? resolvedModel)
    {
        if (baseTemplates.Count == 0 ||
            string.IsNullOrWhiteSpace(_profile.ModelArgumentFlag) ||
            string.IsNullOrWhiteSpace(resolvedModel) ||
            baseTemplates.Any(t => t.Contains("{model}", StringComparison.Ordinal)))
        {
            return baseTemplates;
        }

        List<string> result = [.. baseTemplates];
        int insertIndex = Math.Clamp(_profile.ModelFlagInsertIndex, 0, result.Count);
        result.Insert(insertIndex, _profile.ModelArgumentFlag);
        result.Insert(insertIndex + 1, resolvedModel);
        return result;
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

    internal static void ApplyAgentBoardEnvironment(
        ProcessStartInfo startInfo,
        long taskId,
        string? repositoryId,
        string? toolProfile,
        string? sessionId = null,
        string? serverUrl = null,
        IReadOnlyDictionary<string, string?>? sourceEnv = null)
    {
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

        startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_TASK_ID] = taskId.ToString(CultureInfo.InvariantCulture);

        if (!string.IsNullOrWhiteSpace(repositoryId))
        {
            startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_REPO_ID] = repositoryId.Trim();
        }
        else
        {
            startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_REPO_ID);
        }

        if (!string.IsNullOrWhiteSpace(toolProfile))
        {
            string normalizedRole = toolProfile.Trim();
            startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE] = normalizedRole;
            startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_ROLE] = normalizedRole;
        }
        else
        {
            startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE);
            startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_ROLE);
        }

        if (!string.IsNullOrWhiteSpace(sessionId))
        {
            startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_SESSION_ID] = sessionId.Trim();
        }
        else
        {
            startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_SESSION_ID);
        }

        string effectiveServerUrl = ResolveAgentBoardServerUrl(serverUrl, sourceEnv);
        startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_SERVER_URL] = effectiveServerUrl;

        PrependAgentBoardBinToPath(startInfo, userHomeOverride: null, sourceEnv: sourceEnv);
    }

    internal static string ResolveAgentBoardServerUrl(
        string? explicitServerUrl = null,
        IReadOnlyDictionary<string, string?>? sourceEnv = null)
    {
        if (!string.IsNullOrWhiteSpace(explicitServerUrl))
        {
            return explicitServerUrl.Trim().TrimEnd('/');
        }

        string? envUrl = sourceEnv is not null
            ? TryGetEnvValue(sourceEnv, AdapterConsts.ENV_AGENTBOARD_SERVER_URL)
            : Environment.GetEnvironmentVariable(AdapterConsts.ENV_AGENTBOARD_SERVER_URL);
        if (!string.IsNullOrWhiteSpace(envUrl))
        {
            return envUrl.Trim().TrimEnd('/');
        }

        return $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}";
    }

    internal static void PrependAgentBoardBinToPath(
        ProcessStartInfo startInfo,
        string? userHomeOverride = null,
        IReadOnlyDictionary<string, string?>? sourceEnv = null)
    {
        string? effectiveHomeOverride = userHomeOverride;
        if (string.IsNullOrWhiteSpace(effectiveHomeOverride) && sourceEnv is not null)
        {
            effectiveHomeOverride = TryGetEnvValue(sourceEnv, UserConfigConsts.USER_HOME_ENV_VAR);
        }

        string userHome = UserBoardConfigStore.ResolveUserHomeDirectory(effectiveHomeOverride);
        string binDir = Path.Combine(userHome, "bin");
        string pathKey = "PATH";
        string? existingPath = null;

        foreach (string key in startInfo.Environment.Keys)
        {
            if (string.Equals(key, "PATH", StringComparison.OrdinalIgnoreCase))
            {
                pathKey = key;
                existingPath = startInfo.Environment[key];
                break;
            }
        }

        if (string.IsNullOrWhiteSpace(existingPath))
        {
            startInfo.Environment[pathKey] = binDir;
            return;
        }

        StringComparison cmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
        string[] segments = existingPath.Split(Path.PathSeparator, StringSplitOptions.RemoveEmptyEntries);
        if (segments.Length > 0 && string.Equals(segments[0].Trim(), binDir, cmp))
        {
            return;
        }

        startInfo.Environment[pathKey] = $"{binDir}{Path.PathSeparator}{existingPath}";
    }

    private static string? TryGetEnvValue(IReadOnlyDictionary<string, string?> env, string name)
    {
        if (env.TryGetValue(name, out string? exact))
        {
            return exact;
        }

        foreach ((string key, string? value) in env)
        {
            if (string.Equals(key, name, StringComparison.OrdinalIgnoreCase))
            {
                return value;
            }
        }

        return null;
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
