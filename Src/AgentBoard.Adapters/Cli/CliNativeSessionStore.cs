using System.Collections.Concurrent;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Enums;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Adapters.Cli;

/// <summary>
/// 托管 CLI 会话的原生会话 ID 持久化映射表、重启后 PID 身份恢复与有界 LRU 状态缓存（工作目录 / MCP 绑定）。
/// 通过只读 <see cref="Func{T, TResult}"/> 单向感知活跃运行会话，与 <see cref="CliProcessTracker"/> 之间无反向锁依赖。
/// </summary>
internal sealed class CliNativeSessionStore
{
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);
    private static readonly JsonSerializerOptions SessionMapJsonOptions = new()
    {
        WriteIndented = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull
    };

    private readonly string _adapterName;
    private readonly string? _storePath;
    private readonly bool _captureNativeSessionIdFromOutput;
    private readonly string _fallbackWorkingDir;
    private readonly Func<string, bool> _isRunning;
    private readonly ILogger _logger;

    private readonly ConcurrentDictionary<string, (string WorkingDir, long AccessSeq)> _sessionWorkingDirs = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, (SessionMcpBinding Binding, long AccessSeq)> _sessionMcpBindings = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, PersistedNativeSessionEntry> _nativeSessionEntries = new(StringComparer.Ordinal);
    private readonly Lock _sessionStoreLock = new();
    private readonly Lock _sessionStateTrimLock = new();
    private long _sessionStateAccessSeq;

    internal readonly record struct SessionMcpBinding(
        long? TaskId,
        string? RepositoryId,
        string? ToolProfile,
        string? ServerUrl,
        DelegationLaunchContext? Delegation = null);

    internal sealed class PersistedNativeSessionEntry
    {
        public string NativeSessionId { get; set; } = string.Empty;
        public string? WorkingDirectory { get; set; }
        public string? ResolvedModel { get; set; }
        public bool ReadOnlyMode { get; set; }
        public Enum_ReadOnlyModeKind? ReadOnlyModeKind { get; set; }
        public long? TaskId { get; set; }
        public string? DelegationRunId { get; set; }
        public string? RootRunId { get; set; }
        public string? ParentRunId { get; set; }
        public int? DelegationDepth { get; set; }
        public string? RepositoryId { get; set; }
        public string? ToolProfile { get; set; }
        public string? ServerUrl { get; set; }
        public int? Pid { get; set; }
        public DateTimeOffset? ProcessStartTimeUtc { get; set; }
        public DateTimeOffset UpdatedAtUtc { get; set; }

        [JsonIgnore]
        public bool IsDelegation => !string.IsNullOrWhiteSpace(DelegationRunId);

        [JsonIgnore]
        public Enum_ReadOnlyModeKind EffectiveReadOnlyModeKind =>
            ReadOnlyModeKind ?? (ReadOnlyMode ? Enum_ReadOnlyModeKind.StrictNoNetwork : Enum_ReadOnlyModeKind.None);

        public DelegationLaunchContext? ToDelegationContext()
        {
            if (string.IsNullOrWhiteSpace(DelegationRunId))
            {
                return null;
            }

            string runId = DelegationRunId.Trim();
            return new DelegationLaunchContext
            {
                RunId = runId,
                RootRunId = !string.IsNullOrWhiteSpace(RootRunId) ? RootRunId.Trim() : runId,
                ParentRunId = string.IsNullOrWhiteSpace(ParentRunId) ? null : ParentRunId.Trim(),
                DelegationDepth = DelegationDepth ?? 1,
                RepoId = RepositoryId,
                WorkingDirectory = WorkingDirectory
            };
        }
    }

    private sealed class PersistedNativeSessionStore
    {
        public Dictionary<string, PersistedNativeSessionEntry> Sessions { get; set; } = new(StringComparer.Ordinal);
    }

    public CliNativeSessionStore(
        string adapterName,
        string? storePath,
        bool captureNativeSessionIdFromOutput,
        string fallbackWorkingDir,
        Func<string, bool> isRunning,
        ILogger logger)
    {
        _adapterName = adapterName;
        _storePath = storePath;
        _captureNativeSessionIdFromOutput = captureNativeSessionIdFromOutput;
        _fallbackWorkingDir = fallbackWorkingDir;
        _isRunning = isRunning;
        _logger = logger;

        if (!string.IsNullOrWhiteSpace(_storePath))
        {
            Load();
        }
    }

    public int TrackedWorkingDirCount => _sessionWorkingDirs.Count;
    public int TrackedMcpBindingCount => _sessionMcpBindings.Count;
    public bool HasTrackedWorkingDirectory(string sessionId) => _sessionWorkingDirs.ContainsKey(sessionId);
    public bool HasTrackedSessionState(string sessionId) =>
        _sessionWorkingDirs.ContainsKey(sessionId) || _sessionMcpBindings.ContainsKey(sessionId);

    public void RemoveTrackedInMemoryState(string sessionId)
    {
        _sessionWorkingDirs.TryRemove(sessionId, out _);
        _sessionMcpBindings.TryRemove(sessionId, out _);
    }

    public bool RemoveSessionState(string sessionId)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        string trimmed = sessionId.Trim();
        bool removedMemory = _sessionWorkingDirs.TryRemove(trimmed, out _)
            | _sessionMcpBindings.TryRemove(trimmed, out _);

        bool removedPersisted = false;
        lock (_sessionStoreLock)
        {
            if (_nativeSessionEntries.TryRemove(trimmed, out _))
            {
                removedPersisted = true;
                PersistCore();
            }
        }

        return removedMemory || removedPersisted;
    }

    public IReadOnlyList<string> ListTaskSessionIds(long taskId)
    {
        if (taskId <= 0)
        {
            return [];
        }

        HashSet<string> ids = new(StringComparer.Ordinal);
        foreach ((string key, PersistedNativeSessionEntry entry) in _nativeSessionEntries)
        {
            if (!entry.IsDelegation && entry.TaskId == taskId)
            {
                ids.Add(key);
            }
        }

        foreach ((string key, (SessionMcpBinding binding, _)) in _sessionMcpBindings)
        {
            if (binding.Delegation is null && binding.TaskId == taskId)
            {
                ids.Add(key);
            }
        }

        return ids.ToList();
    }

    public IReadOnlyList<string> ListDelegationSessionIds(string delegationRunId)
    {
        if (string.IsNullOrWhiteSpace(delegationRunId))
        {
            return [];
        }

        string targetRunId = delegationRunId.Trim();
        HashSet<string> ids = new(StringComparer.Ordinal);
        foreach ((string key, PersistedNativeSessionEntry entry) in _nativeSessionEntries)
        {
            if (string.Equals(entry.DelegationRunId, targetRunId, StringComparison.Ordinal))
            {
                ids.Add(key);
            }
        }

        foreach ((string key, (SessionMcpBinding binding, _)) in _sessionMcpBindings)
        {
            if (binding.Delegation is not null &&
                string.Equals(binding.Delegation.RunId, targetRunId, StringComparison.Ordinal))
            {
                ids.Add(key);
            }
        }

        return ids.ToList();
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
                    PersistCore();
                }
            }
            else if (!_captureNativeSessionIdFromOutput &&
                     !string.IsNullOrWhiteSpace(_storePath))
            {
                _nativeSessionEntries[trimmedId] = new PersistedNativeSessionEntry
                {
                    NativeSessionId = trimmedId,
                    WorkingDirectory = trimmedDir,
                    UpdatedAtUtc = DateTimeOffset.UtcNow
                };
                PersistCore();
            }
        }
    }

    public void SetTrackedWorkingDirectory(string sessionId, string workingDir)
    {
        long seq = Interlocked.Increment(ref _sessionStateAccessSeq);
        _sessionWorkingDirs[sessionId] = (workingDir, seq);
        if (_sessionWorkingDirs.Count > CliHarnessAdapter.MAX_PERSISTED_NATIVE_SESSION_ENTRIES)
        {
            TrimSessionWorkingDirs(excludeKey: sessionId);
        }
    }

    public void SetTrackedMcpBinding(string sessionId, SessionMcpBinding binding)
    {
        long seq = Interlocked.Increment(ref _sessionStateAccessSeq);
        _sessionMcpBindings[sessionId] = (binding, seq);
        if (_sessionMcpBindings.Count > CliHarnessAdapter.MAX_PERSISTED_NATIVE_SESSION_ENTRIES)
        {
            TrimSessionMcpBindings(excludeKey: sessionId);
        }
    }

    public bool TryGetTrackedWorkingDirectory(string sessionId, out string? workingDir)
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

    public bool TryGetTrackedMcpBinding(string sessionId, out SessionMcpBinding binding)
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

    public bool TryGetNativeSessionId(string sessionId, out string? nativeSessionId)
    {
        nativeSessionId = null;
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        string trimmed = sessionId.Trim();
        // 获取 _sessionStoreLock 以确保返回 true 时对应的 PersistCore 磁盘写入已完成（消除重启读取竞态）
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

    public string? TryFindDirectNativeSessionId(string sessionId)
    {
        foreach (PersistedNativeSessionEntry entry in _nativeSessionEntries.Values)
        {
            if (string.Equals(entry.NativeSessionId, sessionId, StringComparison.Ordinal))
            {
                return entry.NativeSessionId;
            }
        }

        return null;
    }

    public string ResolveResumeWorkingDirectory(string sessionId, PersistedNativeSessionEntry? persistedEntry = null)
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

    public bool TryFindSessionEntry(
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

    public void RecordSessionLaunchMetadata(
        string sessionId,
        string? nativeSessionId,
        string workingDir,
        string? resolvedModel,
        Enum_ReadOnlyModeKind readOnlyModeKind,
        long? taskId,
        string? repositoryId,
        string? toolProfile,
        string? serverUrl,
        int? pid,
        DateTimeOffset? processStartTimeUtc,
        DelegationLaunchContext? delegation = null)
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
            if (delegation is not null)
            {
                string runId = delegation.RunId.Trim();
                entry.TaskId = null;
                entry.DelegationRunId = runId;
                entry.RootRunId = !string.IsNullOrWhiteSpace(delegation.RootRunId) ? delegation.RootRunId.Trim() : runId;
                entry.ParentRunId = NormalizeOptionalString(delegation.ParentRunId);
                entry.DelegationDepth = delegation.DelegationDepth;
            }
            else
            {
                entry.TaskId = taskId;
                entry.DelegationRunId = null;
                entry.RootRunId = null;
                entry.ParentRunId = null;
                entry.DelegationDepth = null;
            }

            entry.RepositoryId = NormalizeOptionalString(repositoryId);
            entry.ToolProfile = NormalizeOptionalString(toolProfile);
            entry.ServerUrl = NormalizeOptionalString(serverUrl);
            entry.Pid = pid;
            entry.ProcessStartTimeUtc = processStartTimeUtc;
            entry.UpdatedAtUtc = DateTimeOffset.UtcNow;

            _nativeSessionEntries[trimmedKey] = entry;
            PersistCore();
        }
    }

    public void RecordSessionProcessIdentity(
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
            PersistCore();
        }
    }

    public void ClearPersistedProcessInfo(string entryKey, int? expectedPid)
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
            PersistCore();
        }
    }

    public void RecordNativeSessionId(string sessionId, string nativeSessionId)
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
            PersistCore();
        }
    }

    private void TrimSessionWorkingDirs(string excludeKey)
    {
        lock (_sessionStateTrimLock)
        {
            int excess = _sessionWorkingDirs.Count - CliHarnessAdapter.MAX_PERSISTED_NATIVE_SESSION_ENTRIES;
            if (excess <= 0)
            {
                return;
            }

            List<string> candidates = _sessionWorkingDirs
                .Where(pair => !string.Equals(pair.Key, excludeKey, StringComparison.Ordinal) &&
                               !_isRunning(pair.Key))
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

    private void TrimSessionMcpBindings(string excludeKey)
    {
        lock (_sessionStateTrimLock)
        {
            int excess = _sessionMcpBindings.Count - CliHarnessAdapter.MAX_PERSISTED_NATIVE_SESSION_ENTRIES;
            if (excess <= 0)
            {
                return;
            }

            List<string> candidates = _sessionMcpBindings
                .Where(pair => !string.Equals(pair.Key, excludeKey, StringComparison.Ordinal) &&
                               !_isRunning(pair.Key))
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

    private void Load()
    {
        string? storePath = _storePath;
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
                    string? normalizedDelegationRunId = NormalizeOptionalString(entry.DelegationRunId);
                    string? normalizedRootRunId = NormalizeOptionalString(entry.RootRunId);
                    string? normalizedParentRunId = NormalizeOptionalString(entry.ParentRunId);
                    int? normalizedPid = entry.Pid is > 0 ? entry.Pid : null;
                    Enum_ReadOnlyModeKind effectiveReadOnlyKind = entry.EffectiveReadOnlyModeKind;

                    if (string.IsNullOrEmpty(normalizedNative) &&
                        normalizedWorkingDir is null &&
                        normalizedModel is null &&
                        effectiveReadOnlyKind == Enum_ReadOnlyModeKind.None &&
                        !entry.TaskId.HasValue &&
                        normalizedDelegationRunId is null &&
                        normalizedPid is null)
                    {
                        continue;
                    }

                    string normalizedKey = key.Trim();
                    PersistedNativeSessionEntry loadedEntry = new()
                    {
                        NativeSessionId = normalizedNative,
                        WorkingDirectory = normalizedWorkingDir,
                        ResolvedModel = normalizedModel,
                        ReadOnlyMode = effectiveReadOnlyKind != Enum_ReadOnlyModeKind.None,
                        ReadOnlyModeKind = effectiveReadOnlyKind,
                        TaskId = normalizedDelegationRunId is not null ? null : entry.TaskId,
                        DelegationRunId = normalizedDelegationRunId,
                        RootRunId = normalizedDelegationRunId is not null ? (normalizedRootRunId ?? normalizedDelegationRunId) : null,
                        ParentRunId = normalizedDelegationRunId is not null ? normalizedParentRunId : null,
                        DelegationDepth = normalizedDelegationRunId is not null ? (entry.DelegationDepth ?? 1) : null,
                        RepositoryId = normalizedRepoId,
                        ToolProfile = normalizedToolProfile,
                        ServerUrl = normalizedServerUrl,
                        Pid = normalizedPid,
                        ProcessStartTimeUtc = normalizedPid.HasValue ? entry.ProcessStartTimeUtc : null,
                        UpdatedAtUtc = entry.UpdatedAtUtc == default ? DateTimeOffset.UtcNow : entry.UpdatedAtUtc
                    };
                    _nativeSessionEntries[normalizedKey] = loadedEntry;
                    if (!string.IsNullOrWhiteSpace(normalizedWorkingDir))
                    {
                        SetTrackedWorkingDirectory(normalizedKey, normalizedWorkingDir);
                    }
                    if (loadedEntry.ToDelegationContext() is DelegationLaunchContext restoredDelegation)
                    {
                        SetTrackedMcpBinding(
                            normalizedKey,
                            new SessionMcpBinding(null, normalizedRepoId, normalizedToolProfile, normalizedServerUrl, restoredDelegation));
                    }
                    else if (entry.TaskId is long persistedTaskId)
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
            _logger.LogWarning(ex, "读取 CLI 适配器 {Adapter} 会话映射文件失败：{Path}，已忽略损坏数据。", _adapterName, storePath);
        }
    }

    private void PersistCore()
    {
        List<KeyValuePair<string, PersistedNativeSessionEntry>> ordered = _nativeSessionEntries
            .OrderByDescending(pair => _isRunning(pair.Key) ? 1 : 0)
            .ThenByDescending(pair => pair.Value.UpdatedAtUtc)
            .Take(CliHarnessAdapter.MAX_PERSISTED_NATIVE_SESSION_ENTRIES)
            .ToList();

        if (_nativeSessionEntries.Count > CliHarnessAdapter.MAX_PERSISTED_NATIVE_SESSION_ENTRIES)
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

        string? storePath = _storePath;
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
            _logger.LogWarning(ex, "持久化 CLI 适配器 {Adapter} 会话映射文件失败：{Path}", _adapterName, storePath);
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
        DelegationRunId = source.DelegationRunId,
        RootRunId = source.RootRunId,
        ParentRunId = source.ParentRunId,
        DelegationDepth = source.DelegationDepth,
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
}
