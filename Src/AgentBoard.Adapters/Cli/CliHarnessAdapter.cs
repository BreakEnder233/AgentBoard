using System.Diagnostics;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Helpers;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Adapters.Cli;

public sealed class CliHarnessAdapter : IHarnessAdapter, IModelRefreshableHarnessAdapter, IDisposable
{
    public const string CODEX_SESSION_MAP_FILE_NAME = "codex-session-map.json";
    public const string CLAUDE_SESSION_MAP_FILE_NAME = "claude-session-map.json";
    internal const int MAX_PERSISTED_NATIVE_SESSION_ENTRIES = 500;

    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);
    private static readonly TimeSpan FailedDiscoveryRetryInterval = TimeSpan.FromSeconds(30);

    private readonly CliHarnessProfile _profile;
    private readonly ILogger _logger;
    private readonly string _fallbackWorkingDir;
    private readonly CliProcessTracker _processTracker = new();
    private readonly CliNativeSessionStore _sessionStore;
    private readonly CliStdoutDrainAndParser _stdoutDrain;

    private int _disposed;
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
        _sessionStore = new CliNativeSessionStore(
            profile.Name,
            profile.SessionIdStorePath,
            profile.CaptureNativeSessionIdFromOutput,
            fallbackWorkingDir,
            _processTracker.IsRunningKey,
            _logger);
        _stdoutDrain = new CliStdoutDrainAndParser(
            profile.Name,
            profile.CaptureNativeSessionIdFromOutput,
            _logger);
    }

    public void Dispose()
    {
        if (Interlocked.Exchange(ref _disposed, 1) != 0)
        {
            return;
        }

        _processTracker.DisposeAllProcesses((sessionKey, pid) =>
        {
            string persistedEntryKey = _sessionStore.TryFindSessionEntry(sessionKey, null, out string resolvedKey, out _)
                ? resolvedKey
                : sessionKey;
            _sessionStore.ClearPersistedProcessInfo(persistedEntryKey, pid);
        });
    }

    public void RememberSessionWorkingDirectory(string sessionId, string? workingDirectory) =>
        _sessionStore.RememberSessionWorkingDirectory(sessionId, workingDirectory);

    public bool CanResumeSessionInWorkingDirectory(string sessionId, string? targetWorkingDirectory)
    {
        if (!_profile.SupportsSessionResume || string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        if (string.IsNullOrWhiteSpace(targetWorkingDirectory))
        {
            return true;
        }

        string trimmedId = sessionId.Trim();
        string? knownDir = null;
        if (_sessionStore.TryGetTrackedWorkingDirectory(trimmedId, out string? tracked) && !string.IsNullOrWhiteSpace(tracked))
        {
            knownDir = tracked;
        }
        else if (_sessionStore.TryFindSessionEntry(trimmedId, null, out _, out CliNativeSessionStore.PersistedNativeSessionEntry? persisted)
                 && !string.IsNullOrWhiteSpace(persisted?.WorkingDirectory))
        {
            knownDir = persisted.WorkingDirectory;
        }

        if (string.IsNullOrWhiteSpace(knownDir))
        {
            return false;
        }

        try
        {
            string normKnown = Path.GetFullPath(knownDir).TrimEnd('\\', '/');
            string normTarget = Path.GetFullPath(targetWorkingDirectory.Trim()).TrimEnd('\\', '/');
            StringComparison cmp = OperatingSystem.IsWindows()
                ? StringComparison.OrdinalIgnoreCase
                : StringComparison.Ordinal;
            return string.Equals(normKnown, normTarget, cmp);
        }
        catch
        {
            return false;
        }
    }

    internal int TrackedWorkingDirCount => _sessionStore.TrackedWorkingDirCount;
    internal int TrackedMcpBindingCount => _sessionStore.TrackedMcpBindingCount;
    internal bool HasTrackedSessionState(string sessionId) => _sessionStore.HasTrackedSessionState(sessionId);

    public string Name => _profile.Name;

    public HarnessCapabilities Capabilities => new()
    {
        DisplayName = _profile.Name switch
        {
            AdapterConsts.ADAPTER_CLAUDE_CODE => AdapterConsts.DISPLAY_NAME_CLAUDE_CODE,
            AdapterConsts.ADAPTER_CODEX => AdapterConsts.DISPLAY_NAME_CODEX,
            _ => _profile.Name
        },
        TransportKind = Enum_HarnessTransportKind.LocalCli,
        SupportsLiveProbe = false,
        SupportsConnectionConfig = false,
        SupportsDynamicModelSync = _profile.DynamicModelDiscoverer is not null,
        SupportsInterruptWithoutArchive = _profile.PromptProfile?.SupportsInterruptWithoutArchive ?? true,
        SupportsSessionResume = _profile.SupportsSessionResume,
        SupportsLiveSteering = _profile.SupportsLiveSteering,
        SupportsAuthoritativeSessionLookup = false,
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

        bool isDelegation = request.IsDelegation;
        DelegationLaunchContext? delegation = isDelegation ? request.RequireDelegationContext() : null;
        TaskItem? task = isDelegation ? null : request.RequireTask();

        string sessionId;
        string cliArgumentSessionId;
        if (isDelegation)
        {
            string runId = delegation!.RunId.Trim();
            if (_profile.UseGuidSessionId)
            {
                // Claude Code --session-id 要求合法 UUID，外部追踪键统一使用 wfd- 前缀并映射至原生 UUID。
                cliArgumentSessionId = Guid.NewGuid().ToString("D");
                sessionId = $"wfd-{runId}-{cliArgumentSessionId[..8]}";
            }
            else
            {
                sessionId = $"wfd-{runId}-{Guid.NewGuid().ToString("N")[..8]}";
                cliArgumentSessionId = sessionId;
            }
        }
        else
        {
            sessionId = _profile.UseGuidSessionId
                ? Guid.NewGuid().ToString("D")
                : $"{_profile.Name}-{task!.Id}-{Guid.NewGuid():N}"[..Math.Min(36, _profile.Name.Length + 20)];
            cliArgumentSessionId = sessionId;
        }

        string? preferredDelegationDir = isDelegation && !string.IsNullOrWhiteSpace(delegation!.WorkingDirectory)
            ? delegation.WorkingDirectory.Trim()
            : null;
        string workingDir = !string.IsNullOrWhiteSpace(preferredDelegationDir) && Directory.Exists(preferredDelegationDir)
            ? preferredDelegationDir
            : (!string.IsNullOrWhiteSpace(request.WorktreePath) && Directory.Exists(request.WorktreePath)
                ? request.WorktreePath
                : (!string.IsNullOrWhiteSpace(request.RepositoryRoot) && Directory.Exists(request.RepositoryRoot)
                    ? request.RepositoryRoot
                    : (!string.IsNullOrWhiteSpace(_fallbackWorkingDir) ? _fallbackWorkingDir : Directory.GetCurrentDirectory())));

        string? resolvedModel = ResolveLaunchModel(request.EffectiveModel);
        Enum_ReadOnlyModeKind readOnlyModeKind = request.ReadOnlyModeKind;
        Enum_ReadOnlyModeKind effectivePrefixKind = readOnlyModeKind switch
        {
            Enum_ReadOnlyModeKind.InteractiveCli when _profile.PrependInteractiveReadOnlyPromptNotice => Enum_ReadOnlyModeKind.InteractiveCli,
            Enum_ReadOnlyModeKind.StrictNoNetwork when _profile.PrependStrictReadOnlyPromptNotice => Enum_ReadOnlyModeKind.StrictNoNetwork,
            _ => Enum_ReadOnlyModeKind.None
        };
        string effectivePrompt = ReadOnlyPromptPrefixHelper.ApplyIfNeeded(request.Prompt, effectivePrefixKind);
        IReadOnlyList<string> effectiveDirectTemplates = BuildEffectiveLaunchTemplates(_profile.ArgumentTemplates, resolvedModel, readOnlyModeKind);
        IReadOnlyList<string> effectiveStdinTemplates = BuildEffectiveLaunchTemplates(_profile.StdinArgumentTemplates, resolvedModel, readOnlyModeKind);

        bool useStdin = ShouldUseStdin(
            effectivePrompt,
            effectiveDirectTemplates,
            effectiveStdinTemplates,
            resolvedExe,
            resolvedModel,
            workingDir,
            cliArgumentSessionId);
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
        HarnessEnvironmentHelper.ApplyAgentBoardEnvironment(startInfo, request, sessionId);

        foreach (string template in templates)
        {
            startInfo.ArgumentList.Add(ExpandTemplate(template, effectivePrompt, resolvedModel, workingDir, cliArgumentSessionId));
        }

        Process process = new() { StartInfo = startInfo, EnableRaisingEvents = false };
        process.Start();
        (int? startedPid, DateTimeOffset? processStartTimeUtc) = CliProcessTracker.TryCaptureProcessIdentity(process);
        long launchGeneration = _processTracker.NextLaunchGeneration();
        RefCountedProcessHandle handle = new(process, launchGeneration, startedPid, processStartTimeUtc);
        _processTracker.RegisterLaunchedProcess(sessionId, handle);
        _sessionStore.SetTrackedWorkingDirectory(sessionId, workingDir);
        string? effectiveRepoId = request.EffectiveRepositoryId;
        _sessionStore.SetTrackedMcpBinding(
            sessionId,
            new CliNativeSessionStore.SessionMcpBinding(
                isDelegation ? null : task!.Id,
                effectiveRepoId,
                request.ToolProfile,
                request.ServerUrl,
                delegation));
        _sessionStore.RecordSessionLaunchMetadata(
            sessionId,
            nativeSessionId: _profile.CaptureNativeSessionIdFromOutput ? null : cliArgumentSessionId,
            workingDir,
            resolvedModel,
            readOnlyModeKind,
            isDelegation ? null : task!.Id,
            effectiveRepoId,
            request.ToolProfile,
            request.ServerUrl,
            startedPid,
            processStartTimeUtc,
            delegation);

        if (isDelegation)
        {
            _logger.LogInformation(
                "CLI 适配器 {Adapter} 启动只读委派会话 {SessionId}（runId={RunId}, rootRunId={RootRunId}, depth={Depth}, pid={Pid}, cwd={WorkingDir}）。",
                _profile.Name,
                sessionId,
                delegation!.RunId,
                delegation.RootRunId,
                delegation.DelegationDepth,
                startedPid,
                workingDir);
        }

        // 必须先启动 TrackStdoutDrain 持有排空引用，再绑定 Exited 事件；
        // 避免极速退出的子进程在 AttachExitHandler 内同步触发 TryRemoveExact 提前把 refCount 归零导致漏读 stdout。
        TrackStdoutDrain(sessionId, handle, sessionId);
        CliProcessTracker.AttachExitHandler(handle, () => HandleTrackedProcessExited(sessionId, handle, sessionId));

        if (useStdin)
        {
            try
            {
                await WriteUtf8PromptToStdinAsync(handle, effectivePrompt, cancellationToken).ConfigureAwait(false);
            }
            catch
            {
                handle.TryKill();
                _processTracker.TryRemoveExact(sessionId, handle);
                _sessionStore.RemoveTrackedInMemoryState(sessionId);
                _sessionStore.ClearPersistedProcessInfo(sessionId, startedPid);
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
        if (!_processTracker.TryBeginResume(trimmedId))
        {
            _logger.LogWarning(
                "CLI 适配器 {Adapter} 会话 {SessionId} 正在并发续跑中，已拒绝重入调用以防覆盖托管子进程句柄。",
                _profile.Name,
                trimmedId);
            return false;
        }

        RefCountedProcessHandle? handle = null;
        int? startedPid = null;
        string entryKey = trimmedId;
        try
        {
            if (await _processTracker.IsTrackedSessionStillRunningAfterGraceAsync(trimmedId, cancellationToken).ConfigureAwait(false))
            {
                _logger.LogWarning(
                    "CLI 适配器 {Adapter} 会话 {SessionId} 当前仍有运行中子进程，拒绝并发续跑以防覆盖托管句柄。",
                    _profile.Name,
                    trimmedId);
                return false;
            }

            // 多轮恢复前有界等待上轮 stdout/stderr 排空完毕，确保 thread_id、上轮用量基线与尾行输出先落稳，
            // 同时配合 launchGeneration 彻底隔离可能超时的旧代次排空任务。
            await _stdoutDrain.WaitForDrainBoundedAsync(
                trimmedId,
                TimeSpan.FromSeconds(2),
                cancellationToken,
                "CLI 会话 {SessionId} 多轮恢复前等待上轮 stdout 排空超时，已按新代次隔离继续恢复。").ConfigureAwait(false);

            string effectiveResumeSessionId = trimmedId;
            if (_profile.CaptureNativeSessionIdFromOutput && !_profile.UseGuidSessionId)
            {
                string? resolvedNativeId = await TryResolveNativeSessionIdAsync(trimmedId, cancellationToken).ConfigureAwait(false);
                if (string.IsNullOrWhiteSpace(resolvedNativeId))
                {
                    _logger.LogDebug(
                        "CLI 适配器 {Adapter} 会话 {SessionId} 尚未捕获原生会话 ID，安全返回 false 以触发透明冷启动。",
                        _profile.Name,
                        trimmedId);
                    return false;
                }

                effectiveResumeSessionId = resolvedNativeId;
            }
            else if (_sessionStore.TryGetNativeSessionId(trimmedId, out string? mappedNativeId) &&
                     !string.IsNullOrWhiteSpace(mappedNativeId))
            {
                effectiveResumeSessionId = mappedNativeId;
            }

            if (_profile.ResumeArgumentTemplates.Count == 0 && _profile.StdinResumeArgumentTemplates.Count == 0)
            {
                return false;
            }

            _sessionStore.TryFindSessionEntry(trimmedId, effectiveResumeSessionId, out entryKey, out CliNativeSessionStore.PersistedNativeSessionEntry? persistedEntry);
            if (persistedEntry?.Pid is int livePid && livePid > 0 &&
                persistedEntry.ProcessStartTimeUtc is DateTimeOffset liveStartUtc &&
                await CliProcessTracker.IsPersistedProcessStillAliveAfterGraceAsync(livePid, liveStartUtc, cancellationToken).ConfigureAwait(false))
            {
                _logger.LogWarning(
                    "CLI 适配器 {Adapter} 会话 {SessionId} 的持久化进程（PID={Pid}）仍在运行中，拒绝并发续跑。",
                    _profile.Name,
                    trimmedId,
                    livePid);
                return false;
            }

            string workingDir = _sessionStore.ResolveResumeWorkingDirectory(trimmedId, persistedEntry);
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
            if (_sessionStore.TryGetTrackedMcpBinding(bindingSessionId, out CliNativeSessionStore.SessionMcpBinding binding) ||
                _sessionStore.TryGetTrackedMcpBinding(trimmedId, out binding))
            {
                if (binding.Delegation is not null)
                {
                    HarnessEnvironmentHelper.ApplyDelegationEnvironment(
                        startInfo,
                        binding.Delegation,
                        binding.RepositoryId,
                        binding.ToolProfile,
                        bindingSessionId,
                        binding.ServerUrl);
                }
                else if (binding.TaskId is long trackedTaskId)
                {
                    HarnessEnvironmentHelper.ApplyAgentBoardEnvironment(
                        startInfo,
                        trackedTaskId,
                        binding.RepositoryId,
                        binding.ToolProfile,
                        bindingSessionId,
                        binding.ServerUrl);
                }
            }
            else if (persistedEntry?.ToDelegationContext() is DelegationLaunchContext persistedDelegation)
            {
                CliNativeSessionStore.SessionMcpBinding restoredBinding = new(
                    null,
                    persistedEntry.RepositoryId,
                    persistedEntry.ToolProfile,
                    persistedEntry.ServerUrl,
                    persistedDelegation);
                _sessionStore.SetTrackedMcpBinding(bindingSessionId, restoredBinding);
                HarnessEnvironmentHelper.ApplyDelegationEnvironment(
                    startInfo,
                    persistedDelegation,
                    persistedEntry.RepositoryId,
                    persistedEntry.ToolProfile,
                    bindingSessionId,
                    persistedEntry.ServerUrl);
            }
            else if (persistedEntry?.TaskId is long persistedTaskId)
            {
                CliNativeSessionStore.SessionMcpBinding restoredBinding = new(
                    persistedTaskId,
                    persistedEntry.RepositoryId,
                    persistedEntry.ToolProfile,
                    persistedEntry.ServerUrl);
                _sessionStore.SetTrackedMcpBinding(bindingSessionId, restoredBinding);
                HarnessEnvironmentHelper.ApplyAgentBoardEnvironment(
                    startInfo,
                    persistedTaskId,
                    persistedEntry.RepositoryId,
                    persistedEntry.ToolProfile,
                    bindingSessionId,
                    persistedEntry.ServerUrl);
            }
            else
            {
                // 防止服务端重启后未命中内存与持久化绑定表时继承宿主进程残留的 AGENTBOARD_* 环境变量导致跨仓串台。
                startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_TASK_ID);
                startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_REPO_ID);
                startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_ROLE);
                startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE);
                startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_SESSION_ID);
                HarnessEnvironmentHelper.RemoveDelegationEnvironmentVariables(startInfo);
                HarnessEnvironmentHelper.PrependAgentBoardBinToPath(startInfo);
            }

            foreach (string template in templates)
            {
                startInfo.ArgumentList.Add(ExpandTemplate(template, prompt, resolvedModel, workingDir, effectiveResumeSessionId));
            }

            if (_processTracker.IsTrackedSessionRunning(trimmedId))
            {
                return false;
            }

            Process process = new() { StartInfo = startInfo, EnableRaisingEvents = false };
            if (!process.Start())
            {
                process.Dispose();
                return false;
            }

            DateTimeOffset? processStartTimeUtc;
            (startedPid, processStartTimeUtc) = CliProcessTracker.TryCaptureProcessIdentity(process);
            long launchGeneration = _processTracker.NextLaunchGeneration();
            handle = new RefCountedProcessHandle(process, launchGeneration, startedPid, processStartTimeUtc);

            if (!_processTracker.TryRegisterResumedProcess(trimmedId, handle))
            {
                _logger.LogWarning(
                    "CLI 适配器 {Adapter} 会话 {SessionId} 在拉起续跑子进程时检测到并发活跃句柄，已中止重复子进程。",
                    _profile.Name,
                    trimmedId);
                handle.TryKill();
                handle.ReleaseRef();
                handle = null;
                return false;
            }

            _sessionStore.RecordSessionProcessIdentity(entryKey, effectiveResumeSessionId, workingDir, startedPid, processStartTimeUtc);

            // 先启动 TrackStdoutDrain 持有排空引用，再绑定 Exited 事件，防止瞬时退出提前归零 refCount。
            TrackStdoutDrain(trimmedId, handle, entryKey);
            CliProcessTracker.AttachExitHandler(handle, () => HandleTrackedProcessExited(trimmedId, handle, entryKey));

            if (useStdin)
            {
                await WriteUtf8PromptToStdinAsync(handle, prompt, cancellationToken).ConfigureAwait(false);
            }

            return true;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            if (handle is not null)
            {
                handle.TryKill();
                _processTracker.TryRemoveExact(trimmedId, handle);
                _sessionStore.ClearPersistedProcessInfo(entryKey, startedPid);
            }
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "CLI 适配器 {Adapter} 续跑会话 {SessionId} 失败。", _profile.Name, trimmedId);
            if (handle is not null)
            {
                handle.TryKill();
                _processTracker.TryRemoveExact(trimmedId, handle);
                _sessionStore.ClearPersistedProcessInfo(entryKey, startedPid);
            }
            return false;
        }
        finally
        {
            _processTracker.EndResume(trimmedId);
        }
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
        bool trackedInMemory = _processTracker.TryInspectTrackedStatus(key, out Enum_SessionRunState trackedState);
        bool knownSession = trackedInMemory;
        if (trackedInMemory)
        {
            state = trackedState;
        }

        string? matchedEntryKey = null;
        if (!trackedInMemory &&
            _sessionStore.TryFindSessionEntry(key, null, out string entryKey, out CliNativeSessionStore.PersistedNativeSessionEntry? persisted))
        {
            knownSession = true;
            matchedEntryKey = entryKey;
            if (persisted?.Pid is int persistedPid && persistedPid > 0 &&
                persisted.ProcessStartTimeUtc is DateTimeOffset expectedStartUtc)
            {
                if (CliProcessTracker.IsPersistedProcessAlive(persistedPid, expectedStartUtc))
                {
                    state = Enum_SessionRunState.Running;
                }
                else
                {
                    _sessionStore.ClearPersistedProcessInfo(entryKey, persistedPid);
                    state = Enum_SessionRunState.Exited;
                }
            }
            else
            {
                state = Enum_SessionRunState.Exited;
            }
        }

        if (!knownSession &&
            (_stdoutDrain.HasLastOutput(key) || _sessionStore.HasTrackedWorkingDirectory(key)))
        {
            knownSession = true;
            state = Enum_SessionRunState.Exited;
        }

        string? summary = null;
        if (state == Enum_SessionRunState.Exited)
        {
            await _stdoutDrain.WaitForDrainBoundedAsync(
                key,
                TimeSpan.FromMilliseconds(500),
                cancellationToken,
                "等待 CLI 会话 {SessionId} stdout 排空超时或中断，降级读取已有输出缓存。").ConfigureAwait(false);

            if (!_stdoutDrain.TryGetLastOutput(key, out summary) &&
                !string.IsNullOrWhiteSpace(matchedEntryKey) &&
                !string.Equals(matchedEntryKey, key, StringComparison.Ordinal))
            {
                _stdoutDrain.TryGetLastOutput(matchedEntryKey, out summary);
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

        if (_processTracker.TryRemoveByKey(key, out RefCountedProcessHandle? handle) && handle is not null)
        {
            int? pid = handle.Pid;
            bool foundEntry = _sessionStore.TryFindSessionEntry(key, null, out string resolvedEntryKey, out CliNativeSessionStore.PersistedNativeSessionEntry? entry);
            string persistedEntryKey = foundEntry ? resolvedEntryKey : key;
            bool isDelegationSession = IsDelegationSessionKey(key, entry);

            try
            {
                handle.TryKill();

                if (isDelegationSession)
                {
                    _logger.LogInformation(
                        "CLI 适配器 {Adapter} 已取消并清理委派会话 {SessionId}（pid={Pid}）。",
                        _profile.Name,
                        key,
                        pid);
                    _sessionStore.RemoveSessionState(persistedEntryKey);
                    _sessionStore.RemoveTrackedInMemoryState(key);
                }
                else
                {
                    _sessionStore.ClearPersistedProcessInfo(persistedEntryKey, pid);
                }

                return Task.FromResult(true);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "取消 CLI 会话 {SessionId} 时终止进程失败。", key);
                if (isDelegationSession)
                {
                    _sessionStore.RemoveSessionState(persistedEntryKey);
                    _sessionStore.RemoveTrackedInMemoryState(key);
                }
                else
                {
                    _sessionStore.ClearPersistedProcessInfo(persistedEntryKey, pid);
                }
                return Task.FromResult(false);
            }
            finally
            {
                handle.ReleaseRef();
            }
        }

        if (_sessionStore.TryFindSessionEntry(key, null, out string entryKey, out CliNativeSessionStore.PersistedNativeSessionEntry? persisted))
        {
            bool isDelegationSession = IsDelegationSessionKey(key, persisted);
            bool killed = false;
            if (persisted?.Pid is int persistedPid && persistedPid > 0 &&
                persisted.ProcessStartTimeUtc is DateTimeOffset expectedStartUtc)
            {
                killed = CliProcessTracker.TryKillPersistedProcess(persistedPid, expectedStartUtc);
                _sessionStore.ClearPersistedProcessInfo(entryKey, persistedPid);
            }

            if (isDelegationSession)
            {
                _logger.LogInformation(
                    "CLI 适配器 {Adapter} 清理已停止或持久化委派会话 {SessionId}（killed={Killed}）。",
                    _profile.Name,
                    key,
                    killed);
                bool removed = _sessionStore.RemoveSessionState(entryKey);
                _sessionStore.RemoveTrackedInMemoryState(key);
                return Task.FromResult(killed || removed);
            }

            if (persisted?.Pid is > 0 && persisted.ProcessStartTimeUtc.HasValue)
            {
                return Task.FromResult(killed);
            }
        }
        else if (IsDelegationSessionKey(key, null) && _sessionStore.HasTrackedSessionState(key))
        {
            _sessionStore.RemoveTrackedInMemoryState(key);
            return Task.FromResult(true);
        }

        return Task.FromResult(false);
    }

    public async Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
    {
        if (!archived || string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        string key = sessionId.Trim();
        bool foundEntry = _sessionStore.TryFindSessionEntry(key, null, out string entryKey, out CliNativeSessionStore.PersistedNativeSessionEntry? entry);
        string effectiveEntryKey = foundEntry && !string.IsNullOrWhiteSpace(entryKey) ? entryKey : key;
        bool isDelegation = IsDelegationSessionKey(key, entry);

        // 先推进代次并清理 stdout/usage 缓存，防止正在退出的旧子进程把缓存重新写回。
        long invalidationGeneration = _processTracker.NextLaunchGeneration();
        bool removedCache = _stdoutDrain.RemoveSessionCache(key, invalidationGeneration);
        if (!string.Equals(effectiveEntryKey, key, StringComparison.Ordinal))
        {
            removedCache |= _stdoutDrain.RemoveSessionCache(effectiveEntryKey, invalidationGeneration);
        }

        bool cancelledRunning = false;
        if (_processTracker.IsTrackedSessionRunning(key)
            || (entry?.Pid is > 0 && entry.ProcessStartTimeUtc.HasValue))
        {
            cancelledRunning = await CancelSessionAsync(key, cancellationToken).ConfigureAwait(false);
        }

        bool removedStore = _sessionStore.RemoveSessionState(effectiveEntryKey);
        bool hadTrackedMemory = _sessionStore.HasTrackedSessionState(key);
        _sessionStore.RemoveTrackedInMemoryState(key);
        if (!string.Equals(effectiveEntryKey, key, StringComparison.Ordinal))
        {
            _sessionStore.RemoveTrackedInMemoryState(effectiveEntryKey);
        }

        bool cleaned = cancelledRunning || removedStore || hadTrackedMemory || removedCache;
        if (cleaned)
        {
            _logger.LogInformation(
                "CLI 适配器 {Adapter} 已归档并清理{Kind}会话状态 {SessionId}。",
                _profile.Name,
                isDelegation ? "委派" : "工单",
                key);
        }

        return cleaned;
    }

    public Task<IReadOnlyList<string>> ListTaskSessionIdsAsync(long taskId, CancellationToken cancellationToken)
    {
        return Task.FromResult(_sessionStore.ListTaskSessionIds(taskId));
    }

    public Task<IReadOnlyList<string>> ListDelegationSessionIdsAsync(string delegationRunId, CancellationToken cancellationToken)
    {
        return Task.FromResult(_sessionStore.ListDelegationSessionIds(delegationRunId));
    }

    private static bool IsDelegationSessionKey(string sessionId, CliNativeSessionStore.PersistedNativeSessionEntry? entry)
    {
        return (entry?.IsDelegation ?? false)
            || sessionId.StartsWith("wfd-", StringComparison.OrdinalIgnoreCase);
    }

    public async Task<AdapterSessionUsage?> GetSessionUsageAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return null;
        }

        string key = sessionId.Trim();
        bool processStillRunning = _processTracker.IsTrackedSessionRunning(key);
        await _stdoutDrain.WaitForDrainForUsageAsync(key, processStillRunning, cancellationToken).ConfigureAwait(false);
        return _stdoutDrain.TryGetUsage(key, out AdapterSessionUsage? usage) ? usage : null;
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
        await _stdoutDrain.WaitForDrainToCompletionAsync(key, cancellationToken).ConfigureAwait(false);
        await _processTracker.WaitForProcessExitAsync(key, cancellationToken).ConfigureAwait(false);
        return _stdoutDrain.TryGetUsage(key, out AdapterSessionUsage? usage) ? usage : null;
    }

    internal void TryRecordSessionUsage(string sessionId, AdapterSessionUsage usage) =>
        _stdoutDrain.TryRecordSessionUsage(sessionId, usage);

    internal static AdapterSessionUsage? TryParseCliUsageOutput(string adapterName, string sessionId, string? outputText) =>
        CliStdoutDrainAndParser.TryParseCliUsageOutput(adapterName, sessionId, outputText);

    public bool TryGetNativeSessionId(string sessionId, out string? nativeSessionId) =>
        _sessionStore.TryGetNativeSessionId(sessionId, out nativeSessionId);

    public static bool TryExtractNativeSessionIdFromLine(string? line, out string nativeSessionId) =>
        CliStdoutDrainAndParser.TryExtractNativeSessionIdFromLine(line, out nativeSessionId);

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

    internal static void ApplyAgentBoardEnvironment(
        ProcessStartInfo startInfo,
        long taskId,
        string? repositoryId,
        string? toolProfile,
        string? sessionId = null,
        string? serverUrl = null,
        IReadOnlyDictionary<string, string?>? sourceEnv = null) =>
        HarnessEnvironmentHelper.ApplyAgentBoardEnvironment(
            startInfo,
            taskId,
            repositoryId,
            toolProfile,
            sessionId,
            serverUrl,
            sourceEnv);

    internal static string ResolveAgentBoardServerUrl(
        string? explicitServerUrl = null,
        IReadOnlyDictionary<string, string?>? sourceEnv = null) =>
        HarnessEnvironmentHelper.ResolveAgentBoardServerUrl(explicitServerUrl, sourceEnv);

    internal static void PrependAgentBoardBinToPath(
        ProcessStartInfo startInfo,
        string? userHomeOverride = null,
        IReadOnlyDictionary<string, string?>? sourceEnv = null) =>
        HarnessEnvironmentHelper.PrependAgentBoardBinToPath(startInfo, userHomeOverride, sourceEnv);

    private void HandleTrackedProcessExited(string sessionId, RefCountedProcessHandle handle, string? entryKey = null)
    {
        bool removed = _processTracker.TryRemoveExact(sessionId, handle);
        _sessionStore.ClearPersistedProcessInfo(entryKey ?? sessionId, handle.Pid);
        if (removed && sessionId.StartsWith("wfd-", StringComparison.OrdinalIgnoreCase))
        {
            _logger.LogInformation(
                "CLI 适配器 {Adapter} 只读委派会话 {SessionId} 子进程已退出（pid={Pid}）。",
                _profile.Name,
                sessionId,
                handle.Pid);
        }
    }

    private void TrackStdoutDrain(string sessionId, RefCountedProcessHandle handle, string? entryKey = null)
    {
        _stdoutDrain.TrackStdoutDrain(
            sessionId,
            handle,
            entryKey ?? sessionId,
            _sessionStore.RecordNativeSessionId,
            HandleTrackedProcessExited,
            (sid, usage) => SessionProcessExited?.Invoke(sid, usage));
    }

    private async Task<string?> TryResolveNativeSessionIdAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (TryGetNativeSessionId(sessionId, out string? mapped) && !string.IsNullOrWhiteSpace(mapped))
        {
            return mapped;
        }

        await _stdoutDrain.WaitForDrainBoundedAsync(
            sessionId,
            TimeSpan.FromMilliseconds(500),
            cancellationToken,
            "等待 CLI 会话 {SessionId} 捕获原生会话 ID 超时或中断，继续读取已有映射。").ConfigureAwait(false);

        if (TryGetNativeSessionId(sessionId, out mapped) && !string.IsNullOrWhiteSpace(mapped))
        {
            return mapped;
        }

        // 若调用方直接传入已记录的真实原生 thread_id，也允许原地续跑。
        return _sessionStore.TryFindDirectNativeSessionId(sessionId);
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

    private static async Task WriteUtf8PromptToStdinAsync(
        RefCountedProcessHandle handle,
        string prompt,
        CancellationToken cancellationToken)
    {
        if (!handle.TryAddRef())
        {
            return;
        }

        try
        {
            byte[] payload = Utf8NoBom.GetBytes(prompt);
            await handle.Process.StandardInput.BaseStream.WriteAsync(payload, cancellationToken).ConfigureAwait(false);
            await handle.Process.StandardInput.BaseStream.FlushAsync(cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            try
            {
                handle.Process.StandardInput.Close();
            }
            catch
            {
                // 忽略子进程提前退出导致的标准输入关闭异常。
            }
            finally
            {
                handle.ReleaseRef();
            }
        }
    }
}
