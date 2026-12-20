using System.Collections.Concurrent;
using System.Diagnostics;
using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Cli;

public sealed class CliHarnessAdapter : IHarnessAdapter, IModelRefreshableHarnessAdapter
{
    public const string CODEX_SESSION_MAP_FILE_NAME = "codex-session-map.json";
    public const string CLAUDE_SESSION_MAP_FILE_NAME = "claude-session-map.json";
    private const int MAX_CLI_STDOUT_CAPTURE_BYTES = 32 * 1024;
    private const int MAX_CLI_USAGE_CACHE_ENTRIES = 500;
    private const int MAX_PERSISTED_NATIVE_SESSION_ENTRIES = 500;
    private const int MAX_CAPTURED_LINE_CHARS = 16 * 1024;
    private const int MAX_CLI_LAST_OUTPUT_CHARS = 16384;
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);
    private static readonly JsonSerializerOptions SessionMapJsonOptions = new()
    {
        WriteIndented = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };
    private static readonly Regex NativeSessionIdTextRegex = new(
        @"(?:^|[\s|\[\(\{,])(?:session\s*id|thread[_\s]*id)\s*[:=]\s*[""']?([A-Za-z0-9._-]{6,128})[""']?",
        RegexOptions.IgnoreCase | RegexOptions.Compiled);

    private readonly CliHarnessProfile _profile;
    private readonly ConcurrentDictionary<string, Process> _runningProcesses = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, string> _sessionWorkingDirs = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, (long TaskId, string? RepositoryId, string? ToolProfile)> _sessionMcpBindings = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, AdapterSessionUsage> _sessionUsage = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, string> _sessionLastOutput = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, Task> _stdoutDrainTasks = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, PersistedNativeSessionEntry> _nativeSessionEntries = new(StringComparer.Ordinal);
    private readonly Lock _sessionStoreLock = new();
    private readonly string _fallbackWorkingDir;
    private readonly Lock _modelsLock = new();
    private IReadOnlyList<AdapterModelOption> _cachedDiscoveredModels = [];
    private bool _hasAttemptedDiscovery;

    public CliHarnessAdapter(CliHarnessProfile profile, string fallbackWorkingDir = "")
    {
        _profile = profile;
        _fallbackWorkingDir = fallbackWorkingDir;
        if (!string.IsNullOrWhiteSpace(_profile.SessionIdStorePath))
        {
            LoadNativeSessionStore();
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
        _sessionWorkingDirs[trimmedId] = trimmedDir;

        if (_nativeSessionEntries.TryGetValue(trimmedId, out PersistedNativeSessionEntry? existing) &&
            !string.Equals(existing.WorkingDirectory, trimmedDir, StringComparison.Ordinal))
        {
            _nativeSessionEntries[trimmedId] = new PersistedNativeSessionEntry
            {
                NativeSessionId = existing.NativeSessionId,
                WorkingDirectory = trimmedDir,
                UpdatedAtUtc = DateTimeOffset.UtcNow
            };
            PersistNativeSessionStore();
        }
        else if (!_profile.CaptureNativeSessionIdFromOutput &&
                 !string.IsNullOrWhiteSpace(_profile.SessionIdStorePath))
        {
            RecordNativeSessionId(trimmedId, trimmedId);
        }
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
        SupportsDynamicModelSync = _profile.DynamicModelDiscoverer is not null,
        SupportsInterruptWithoutArchive = _profile.PromptProfile?.SupportsInterruptWithoutArchive ?? true,
        SupportsSessionResume = _profile.SupportsSessionResume,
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
                    _hasAttemptedDiscovery = true;
                }
            }
            catch
            {
                lock (_modelsLock)
                {
                    _hasAttemptedDiscovery = true;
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
        IReadOnlyList<string> effectiveDirectTemplates = BuildEffectiveLaunchTemplates(_profile.ArgumentTemplates, resolvedModel, request.ReadOnlyMode);
        IReadOnlyList<string> effectiveStdinTemplates = BuildEffectiveLaunchTemplates(_profile.StdinArgumentTemplates, resolvedModel, request.ReadOnlyMode);

        bool useStdin = ShouldUseStdin(
            request.Prompt,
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
        ApplyAgentBoardMcpEnvironment(startInfo, request.Task.Id, request.RepositoryId, request.ToolProfile);

        foreach (string template in templates)
        {
            startInfo.ArgumentList.Add(ExpandTemplate(template, request.Prompt, resolvedModel, workingDir, sessionId));
        }

        Process process = new() { StartInfo = startInfo, EnableRaisingEvents = true };
        process.Exited += (_, _) => _runningProcesses.TryRemove(new KeyValuePair<string, Process>(sessionId, process));
        process.Start();
        _runningProcesses[sessionId] = process;
        _sessionWorkingDirs[sessionId] = workingDir;
        _sessionMcpBindings[sessionId] = (request.Task.Id, request.RepositoryId, request.ToolProfile);
        if (!_profile.CaptureNativeSessionIdFromOutput && !string.IsNullOrWhiteSpace(_profile.SessionIdStorePath))
        {
            RecordNativeSessionId(sessionId, sessionId);
        }
        TrackStdoutDrain(sessionId, process);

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

        string workingDir = ResolveResumeWorkingDirectory(trimmedId);

        bool useStdin = ShouldUseStdin(
            prompt,
            _profile.ResumeArgumentTemplates,
            _profile.StdinResumeArgumentTemplates,
            resolvedExe,
            string.Empty,
            workingDir,
            effectiveResumeSessionId);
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
                RedirectStandardInput = useStdin,
                RedirectStandardOutput = true,
                RedirectStandardError = true
            };
            if (_sessionMcpBindings.TryGetValue(trimmedId, out (long TaskId, string? RepositoryId, string? ToolProfile) binding))
            {
                ApplyAgentBoardMcpEnvironment(startInfo, binding.TaskId, binding.RepositoryId, binding.ToolProfile);
            }
            else
            {
                // 防止服务端重启后未命中内存绑定表时继承宿主进程残留的 AGENTBOARD_* 环境变量导致跨仓串台。
                startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_TASK_ID);
                startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_REPO_ID);
                startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE);
            }

            foreach (string template in templates)
            {
                startInfo.ArgumentList.Add(ExpandTemplate(template, prompt, string.Empty, workingDir, effectiveResumeSessionId));
            }

            process = new Process { StartInfo = startInfo, EnableRaisingEvents = true };
            process.Exited += (_, _) => _runningProcesses.TryRemove(new KeyValuePair<string, Process>(trimmedId, process));
            if (!process.Start())
            {
                return false;
            }

            _runningProcesses[trimmedId] = process;
            TrackStdoutDrain(trimmedId, process);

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

    public async Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
    {
        Enum_SessionRunState state = Enum_SessionRunState.Exited;
        if (_runningProcesses.TryGetValue(sessionId, out Process? process))
        {
            try
            {
                state = process.HasExited ? Enum_SessionRunState.Exited : Enum_SessionRunState.Running;
            }
            catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
            {
                state = Enum_SessionRunState.Exited;
            }
        }

        string? summary = null;
        if (state == Enum_SessionRunState.Exited && !string.IsNullOrWhiteSpace(sessionId))
        {
            string key = sessionId.Trim();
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
                catch
                {
                    // stdout 尚未完全排空时降级读取当前缓存。
                }
            }

            _sessionLastOutput.TryGetValue(key, out summary);
        }

        return new AdapterSessionStatus
        {
            RunState = state,
            Summary = summary,
            OpenHint = BuildSessionOpenHint(sessionId)
        };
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

    public async Task<AdapterSessionUsage?> GetSessionUsageAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return null;
        }

        string key = sessionId.Trim();
        if (_stdoutDrainTasks.TryGetValue(key, out Task? drainTask) && !drainTask.IsCompleted)
        {
            try
            {
                await drainTask.WaitAsync(TimeSpan.FromMilliseconds(500), cancellationToken).ConfigureAwait(false);
            }
            catch
            {
                // 进程尚未完全关闭 stdout 时降级读取已有用量或返回 null。
            }
        }

        return _sessionUsage.TryGetValue(key, out AdapterSessionUsage? usage) ? usage : null;
    }

    internal void TryRecordSessionUsage(string sessionId, AdapterSessionUsage usage)
    {
        if (string.IsNullOrWhiteSpace(sessionId) || usage is null)
        {
            return;
        }

        if (_sessionUsage.Count >= MAX_CLI_USAGE_CACHE_ENTRIES && !_sessionUsage.ContainsKey(sessionId))
        {
            foreach (string staleKey in _sessionUsage.Keys.Take(MAX_CLI_USAGE_CACHE_ENTRIES / 2))
            {
                _sessionUsage.TryRemove(staleKey, out _);
                _sessionLastOutput.TryRemove(staleKey, out _);
                _stdoutDrainTasks.TryRemove(staleKey, out _);
            }
        }

        _sessionUsage.AddOrUpdate(
            sessionId,
            usage,
            (_, existing) => new AdapterSessionUsage
            {
                SessionId = sessionId,
                AdapterName = !string.IsNullOrWhiteSpace(usage.AdapterName) ? usage.AdapterName : existing.AdapterName,
                Model = !string.IsNullOrWhiteSpace(usage.Model) ? usage.Model : existing.Model,
                InputTokens = existing.InputTokens + usage.InputTokens,
                OutputTokens = existing.OutputTokens + usage.OutputTokens,
                CachedTokens = existing.CachedTokens + usage.CachedTokens,
                EstimatedCostUsd = existing.EstimatedCostUsd + usage.EstimatedCostUsd,
                DurationMs = existing.DurationMs + usage.DurationMs,
                Source = usage.Source
            });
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
        if (_nativeSessionEntries.TryGetValue(trimmed, out PersistedNativeSessionEntry? entry) &&
            !string.IsNullOrWhiteSpace(entry.NativeSessionId))
        {
            nativeSessionId = entry.NativeSessionId;
            return true;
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

    private string ResolveResumeWorkingDirectory(string sessionId)
    {
        if (_sessionWorkingDirs.TryGetValue(sessionId, out string? knownDir) && Directory.Exists(knownDir))
        {
            return knownDir;
        }

        if (_nativeSessionEntries.TryGetValue(sessionId, out PersistedNativeSessionEntry? entry) &&
            !string.IsNullOrWhiteSpace(entry.WorkingDirectory) &&
            Directory.Exists(entry.WorkingDirectory))
        {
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
            catch
            {
                // 流尚未闭合或等待超时，继续读取已捕获映射。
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

    private void RecordNativeSessionId(string sessionId, string nativeSessionId)
    {
        if (string.IsNullOrWhiteSpace(sessionId) || string.IsNullOrWhiteSpace(nativeSessionId))
        {
            return;
        }

        string trimmedKey = sessionId.Trim();
        string trimmedNative = nativeSessionId.Trim();
        _sessionWorkingDirs.TryGetValue(trimmedKey, out string? workingDir);

        if (_nativeSessionEntries.TryGetValue(trimmedKey, out PersistedNativeSessionEntry? existing) &&
            string.Equals(existing.NativeSessionId, trimmedNative, StringComparison.Ordinal) &&
            (string.IsNullOrWhiteSpace(workingDir) ||
             string.Equals(existing.WorkingDirectory, workingDir, StringComparison.Ordinal)))
        {
            return;
        }

        _nativeSessionEntries[trimmedKey] = new PersistedNativeSessionEntry
        {
            NativeSessionId = trimmedNative,
            WorkingDirectory = !string.IsNullOrWhiteSpace(workingDir) ? workingDir : existing?.WorkingDirectory,
            UpdatedAtUtc = DateTimeOffset.UtcNow
        };

        PersistNativeSessionStore();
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
            string json = File.ReadAllText(storePath);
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
                    if (string.IsNullOrWhiteSpace(key) || string.IsNullOrWhiteSpace(entry?.NativeSessionId))
                    {
                        continue;
                    }

                    string normalizedKey = key.Trim();
                    _nativeSessionEntries[normalizedKey] = new PersistedNativeSessionEntry
                    {
                        NativeSessionId = entry.NativeSessionId.Trim(),
                        WorkingDirectory = string.IsNullOrWhiteSpace(entry.WorkingDirectory) ? null : entry.WorkingDirectory.Trim(),
                        UpdatedAtUtc = entry.UpdatedAtUtc == default ? DateTimeOffset.UtcNow : entry.UpdatedAtUtc
                    };
                    if (!string.IsNullOrWhiteSpace(entry.WorkingDirectory))
                    {
                        _sessionWorkingDirs.TryAdd(normalizedKey, entry.WorkingDirectory.Trim());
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
        catch
        {
            // 忽略损坏或不可读的持久化映射文件，防止影响服务启动。
        }
    }

    private void PersistNativeSessionStore()
    {
        string? storePath = _profile.SessionIdStorePath;
        if (string.IsNullOrWhiteSpace(storePath))
        {
            return;
        }

        lock (_sessionStoreLock)
        {
            try
            {
                string? dir = Path.GetDirectoryName(storePath);
                if (!string.IsNullOrWhiteSpace(dir))
                {
                    Directory.CreateDirectory(dir);
                }

                List<KeyValuePair<string, PersistedNativeSessionEntry>> ordered = _nativeSessionEntries
                    .OrderByDescending(pair => pair.Value.UpdatedAtUtc)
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
                        catch
                        {
                            // 忽略临时文件清理失败。
                        }
                    }
                }
            }
            catch
            {
                // 忽略磁盘写入异常，避免中断运行中输出管道读取。
            }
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

    private void TrackStdoutDrain(string sessionId, Process process)
    {
        Task drainTask = DrainStdoutForUsageAsync(process, _profile.Name, sessionId);
        _stdoutDrainTasks[sessionId] = drainTask;
    }

    private async Task DrainStdoutForUsageAsync(Process process, string adapterName, string sessionId)
    {
        try
        {
            Action<string>? onLine = _profile.CaptureNativeSessionIdFromOutput
                ? line => TryCaptureNativeSessionIdFromOutputLine(sessionId, line)
                : null;
            Task<string?> stdoutTask = ReadTailTextAsync(process.StandardOutput.BaseStream, onLine);
            Task<string?> stderrTask = ReadTailTextAsync(process.StandardError.BaseStream, onLine);
            string?[] texts = await Task.WhenAll(stdoutTask, stderrTask).ConfigureAwait(false);

            string? primaryText = !string.IsNullOrWhiteSpace(texts[0]) ? texts[0] : texts[1];
            if (!string.IsNullOrWhiteSpace(primaryText))
            {
                TryRecordSessionLastOutput(sessionId, primaryText);
            }

            AdapterSessionUsage? parsed = TryParseCliUsageOutput(adapterName, sessionId, texts[0])
                ?? TryParseCliUsageOutput(adapterName, sessionId, texts[1]);
            if (parsed is not null)
            {
                TryRecordSessionUsage(sessionId, parsed);
            }
        }
        catch
        {
            // 忽略子进程强杀或流关闭异常，绝不向外抛错。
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
                    _runningProcesses.TryRemove(new KeyValuePair<string, Process>(sessionId, process));
                    process.Dispose();
                }
            }
            catch
            {
                // 进程可能仍被子句柄占用或已被异步释放，留待后续自然回收。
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
        public DateTimeOffset UpdatedAtUtc { get; set; }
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

        lock (_modelsLock)
        {
            if (_hasAttemptedDiscovery)
            {
                return _cachedDiscoveredModels;
            }
        }

        try
        {
            IReadOnlyList<AdapterModelOption> discovered = _profile.DynamicModelDiscoverer(CancellationToken.None)
                .GetAwaiter()
                .GetResult();
            lock (_modelsLock)
            {
                _cachedDiscoveredModels = discovered.ToList();
                _hasAttemptedDiscovery = true;
                return _cachedDiscoveredModels;
            }
        }
        catch
        {
            lock (_modelsLock)
            {
                _hasAttemptedDiscovery = true;
                return _cachedDiscoveredModels;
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

    private IReadOnlyList<string> BuildEffectiveLaunchTemplates(
        IReadOnlyList<string> baseTemplates,
        string? resolvedModel,
        bool readOnlyMode)
    {
        if (baseTemplates.Count == 0)
        {
            return baseTemplates;
        }

        List<string> result = [.. BuildTemplatesWithModelFlag(baseTemplates, resolvedModel)];
        if (readOnlyMode && _profile.ReadOnlyExtraArguments.Count > 0)
        {
            int insertIndex = Math.Clamp(_profile.ReadOnlyFlagInsertIndex, 0, result.Count);
            result.InsertRange(insertIndex, _profile.ReadOnlyExtraArguments);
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

    private static void ApplyAgentBoardMcpEnvironment(
        ProcessStartInfo startInfo,
        long taskId,
        string? repositoryId,
        string? toolProfile)
    {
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
            startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE] = toolProfile.Trim();
        }
        else
        {
            startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE);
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
