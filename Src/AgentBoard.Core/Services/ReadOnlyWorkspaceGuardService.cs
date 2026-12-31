using System.Collections.Concurrent;
using System.Diagnostics;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Core.Services;

public static class ReadOnlyBaselineOwnerKey
{
    public const string TaskPrefix = "task:";
    public const string DelegationPrefix = "wfd:";

    public static string ForTask(long taskId) => $"{TaskPrefix}{taskId}";

    public static string ForDelegation(string runId)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(runId);
        string trimmed = runId.Trim();
        return trimmed.StartsWith(DelegationPrefix, StringComparison.Ordinal)
            ? trimmed
            : $"{DelegationPrefix}{trimmed}";
    }

    public static string Normalize(string? ownerKey, long fallbackTaskId = 0)
    {
        if (!string.IsNullOrWhiteSpace(ownerKey))
        {
            return ownerKey.Trim();
        }

        return ForTask(fallbackTaskId);
    }

    public static bool TryParseTaskId(string? ownerKey, out long taskId)
    {
        taskId = 0;
        if (string.IsNullOrWhiteSpace(ownerKey))
        {
            return false;
        }

        string trimmed = ownerKey.Trim();
        if (!trimmed.StartsWith(TaskPrefix, StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        return long.TryParse(trimmed[TaskPrefix.Length..], out taskId);
    }
}

public sealed class ReadOnlyWorkspaceBaseline
{
    public string ScopeKey { get; set; } = string.Empty;
    public string OwnerKey { get; set; } = string.Empty;
    public long TaskId { get; set; }
    public string TargetDirectory { get; set; } = string.Empty;
    public Enum_VcsKind VcsKind { get; set; }
    public Enum_WorkspaceIsolationMode IsolationMode { get; set; }
    public string GitHeadSignature { get; set; } = string.Empty;
    public string TreeFingerprint { get; set; } = string.Empty;
    public Dictionary<string, string> FileHashes { get; set; } = new(StringComparer.OrdinalIgnoreCase);
    public DateTimeOffset CapturedAtUtc { get; set; }
}

public sealed record ReadOnlyWorkspaceVerificationResult(
    bool Passed,
    bool HadBaseline,
    string? BaselineFingerprint,
    string? CurrentFingerprint,
    bool GitHeadChanged,
    IReadOnlyList<string> AddedPaths,
    IReadOnlyList<string> ModifiedPaths,
    IReadOnlyList<string> DeletedPaths,
    string? ViolationMessage);

/// <summary>
/// 只读工作区零篡改防线服务：
/// 负责只读基线采集/持久化/清理/共享主干刷新与防篡改校验，覆盖 Git 快路径（含 R/C 双 NUL 与 worktree commondir/packed-refs）及全 6-VCS 目录扫描回退。
/// </summary>
public sealed class ReadOnlyWorkspaceGuardService
{
    private static readonly JsonSerializerOptions ReadOnlyBaselineJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    private static readonly string[] ProtectedConfigIncludePatterns =
    [
        ".agentboard.json",
        ".agentboard/workflows/**",
        ".agentboard/skills/**",
        ".agentboard/extensions/**"
    ];

    /// <summary>
    /// 高优先级受保护配置白名单：即使 DataDirectory 与 &lt;repoRoot&gt;/.agentboard 重合或默认忽略 .agentboard/**，
    /// 仍强制纳入只读快照与零篡改核验，防止只读代理毒化受信任工作流/技能/扩展/项目配置。
    /// </summary>
    public static readonly ScopePathMatcher.ScopeRuleSet ProtectedConfigIncludeRules =
        ScopePathMatcher.Compile(ProtectedConfigIncludePatterns);

    private static readonly string[] ProtectedConfigSubdirectories =
    [
        ".agentboard/workflows",
        ".agentboard/skills",
        ".agentboard/extensions"
    ];

    private static readonly string[] DefaultReadOnlyScanIgnorePatterns =
    [
        "**/.git/**",
        "**/.svn/**",
        "**/.hg/**",
        ".agentboard/**",
        ".agentboard-worktrees/**",
        "**/bin/**",
        "**/obj/**",
        "**/node_modules/**",
        "**/.vs/**",
        "Temp/**",
        "Library/**",
        "**/TestResults/**",
        "**/__pycache__/**",
        "**/.pytest_cache/**",
        "**/.mypy_cache/**",
        "**/.cache/**",
        "**/.idea/**",
        "**/.venv/**",
        "**/.next/**",
        "**/.nuxt/**",
        "**/.gradle/**"
    ];

    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);
    private readonly BoardProjectConfig _config;
    private readonly Lock _stateLock = new();
    private readonly ConcurrentDictionary<string, ReadOnlyWorkspaceBaseline> _readOnlyBaselines = new(StringComparer.Ordinal);
    private readonly Dictionary<string, long> _activeScopeGenerations = new(StringComparer.Ordinal);
    private readonly HashSet<string> _clearedDuringRefresh = new(StringComparer.Ordinal);
    private readonly HashSet<string> _persistedScopes = new(StringComparer.Ordinal);
    private int _activeRefreshCount;
    private long _nextGeneration;

    public ReadOnlyWorkspaceGuardService(BoardProjectConfig config)
    {
        _config = config ?? throw new ArgumentNullException(nameof(config));
    }

    public ReadOnlyWorkspaceBaseline RecordReadOnlyWorkspaceBaseline(
        long taskId,
        string scopeKey,
        string targetDirectory,
        Enum_VcsKind? vcsKindOverride = null,
        Enum_WorkspaceIsolationMode? isolationModeOverride = null)
    {
        return RecordReadOnlyWorkspaceBaselineInternal(
            ReadOnlyBaselineOwnerKey.ForTask(taskId),
            taskId,
            scopeKey,
            targetDirectory,
            vcsKindOverride,
            isolationModeOverride);
    }

    public ReadOnlyWorkspaceBaseline RecordReadOnlyWorkspaceBaseline(
        string ownerKey,
        string scopeKey,
        string targetDirectory,
        Enum_VcsKind? vcsKindOverride = null,
        Enum_WorkspaceIsolationMode? isolationModeOverride = null)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(ownerKey);
        string normalizedOwnerKey = ownerKey.Trim();
        long parsedTaskId = ReadOnlyBaselineOwnerKey.TryParseTaskId(normalizedOwnerKey, out long id) ? id : 0;
        return RecordReadOnlyWorkspaceBaselineInternal(
            normalizedOwnerKey,
            parsedTaskId,
            scopeKey,
            targetDirectory,
            vcsKindOverride,
            isolationModeOverride);
    }

    private ReadOnlyWorkspaceBaseline RecordReadOnlyWorkspaceBaselineInternal(
        string ownerKey,
        long taskId,
        string scopeKey,
        string targetDirectory,
        Enum_VcsKind? vcsKindOverride,
        Enum_WorkspaceIsolationMode? isolationModeOverride)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(scopeKey);
        string resolvedDir = !string.IsNullOrWhiteSpace(targetDirectory)
            ? Path.GetFullPath(targetDirectory.Trim())
            : Path.GetFullPath(_config.RepositoryRoot);
        Enum_VcsKind vcsKind = vcsKindOverride ?? _config.VcsKind;
        Enum_WorkspaceIsolationMode isolationMode = isolationModeOverride ?? _config.WorkspaceIsolationMode;

        (string gitHeadSig, Dictionary<string, string> fileHashes, string fingerprint) =
            CaptureReadOnlyDirectorySnapshot(resolvedDir);

        ReadOnlyWorkspaceBaseline baseline = new()
        {
            ScopeKey = scopeKey.Trim(),
            OwnerKey = ownerKey,
            TaskId = taskId,
            TargetDirectory = resolvedDir,
            VcsKind = vcsKind,
            IsolationMode = isolationMode,
            GitHeadSignature = gitHeadSig,
            TreeFingerprint = fingerprint,
            FileHashes = fileHashes,
            CapturedAtUtc = DateTimeOffset.UtcNow
        };

        lock (_stateLock)
        {
            _clearedDuringRefresh.Remove(baseline.ScopeKey);
            _activeScopeGenerations[baseline.ScopeKey] = ++_nextGeneration;
            _readOnlyBaselines[baseline.ScopeKey] = baseline;
            if (TryPersistReadOnlyBaseline(baseline))
            {
                _persistedScopes.Add(baseline.ScopeKey);
            }
            else
            {
                _persistedScopes.Remove(baseline.ScopeKey);
            }
        }
        return baseline;
    }

    public ReadOnlyWorkspaceVerificationResult VerifyReadOnlyWorkspaceUntampered(
        long taskId,
        string scopeKey,
        bool throwOnViolation = true)
    {
        return VerifyReadOnlyWorkspaceUntamperedInternal(
            ReadOnlyBaselineOwnerKey.ForTask(taskId),
            taskId,
            scopeKey,
            throwOnViolation);
    }

    public ReadOnlyWorkspaceVerificationResult VerifyReadOnlyWorkspaceUntampered(
        string ownerKey,
        string scopeKey,
        bool throwOnViolation = true)
    {
        string normalizedOwnerKey = string.IsNullOrWhiteSpace(ownerKey) ? string.Empty : ownerKey.Trim();
        long parsedTaskId = ReadOnlyBaselineOwnerKey.TryParseTaskId(normalizedOwnerKey, out long id) ? id : 0;
        return VerifyReadOnlyWorkspaceUntamperedInternal(
            normalizedOwnerKey,
            parsedTaskId,
            scopeKey,
            throwOnViolation);
    }

    private ReadOnlyWorkspaceVerificationResult VerifyReadOnlyWorkspaceUntamperedInternal(
        string ownerKey,
        long taskId,
        string scopeKey,
        bool throwOnViolation)
    {
        if (string.IsNullOrWhiteSpace(scopeKey))
        {
            return new ReadOnlyWorkspaceVerificationResult(true, false, null, null, false, [], [], [], null);
        }

        string normalizedKey = scopeKey.Trim();
        ReadOnlyWorkspaceBaseline? baseline = TryLoadReadOnlyBaseline(normalizedKey);
        if (baseline is null || string.IsNullOrWhiteSpace(baseline.TargetDirectory) || !Directory.Exists(baseline.TargetDirectory))
        {
            return new ReadOnlyWorkspaceVerificationResult(true, false, null, null, false, [], [], [], null);
        }

        (string currentGitHead, Dictionary<string, string> currentHashes, string currentFingerprint) =
            CaptureReadOnlyDirectorySnapshot(baseline.TargetDirectory);

        if (string.Equals(baseline.TreeFingerprint, currentFingerprint, StringComparison.OrdinalIgnoreCase))
        {
            return new ReadOnlyWorkspaceVerificationResult(
                Passed: true,
                HadBaseline: true,
                BaselineFingerprint: baseline.TreeFingerprint,
                CurrentFingerprint: currentFingerprint,
                GitHeadChanged: false,
                AddedPaths: [],
                ModifiedPaths: [],
                DeletedPaths: [],
                ViolationMessage: null);
        }

        List<string> added = [];
        List<string> modified = [];
        List<string> deleted = [];
        foreach ((string path, string curHash) in currentHashes)
        {
            if (!baseline.FileHashes.TryGetValue(path, out string? baseHash))
            {
                if (curHash.EndsWith(":<deleted>", StringComparison.Ordinal))
                {
                    deleted.Add(path);
                }
                else if (IsGitFastTrackedModifyHash(curHash))
                {
                    modified.Add(path);
                }
                else
                {
                    added.Add(path);
                }
            }
            else if (!string.Equals(baseHash, curHash, StringComparison.OrdinalIgnoreCase))
            {
                if (curHash.EndsWith(":<deleted>", StringComparison.Ordinal))
                {
                    deleted.Add(path);
                }
                else
                {
                    modified.Add(path);
                }
            }
        }

        foreach (string basePath in baseline.FileHashes.Keys)
        {
            if (!currentHashes.ContainsKey(basePath))
            {
                deleted.Add(basePath);
            }
        }

        added.Sort(StringComparer.OrdinalIgnoreCase);
        modified.Sort(StringComparer.OrdinalIgnoreCase);
        deleted.Sort(StringComparer.OrdinalIgnoreCase);

        bool gitHeadChanged = !string.Equals(baseline.GitHeadSignature, currentGitHead, StringComparison.Ordinal);
        List<string> details = [];
        if (added.Count > 0)
        {
            details.Add($"新增({added.Count}): {string.Join("、", added.Take(8))}");
        }
        if (modified.Count > 0)
        {
            details.Add($"修改({modified.Count}): {string.Join("、", modified.Take(8))}");
        }
        if (deleted.Count > 0)
        {
            details.Add($"删除({deleted.Count}): {string.Join("、", deleted.Take(8))}");
        }
        if (gitHeadChanged)
        {
            details.Add("Git HEAD 引用发生变更");
        }

        string baseShort = baseline.TreeFingerprint[..Math.Min(12, baseline.TreeFingerprint.Length)];
        string curShort = currentFingerprint[..Math.Min(12, currentFingerprint.Length)];
        string detailSummary = details.Count > 0 ? string.Join("；", details) : "目录指纹不一致";
        string effectiveOwner = !string.IsNullOrWhiteSpace(ownerKey)
            ? ownerKey
            : ResolveEffectiveOwnerKey(baseline);
        string ownerDisplay = taskId > 0
            ? $"工单 #{taskId}"
            : (!string.IsNullOrWhiteSpace(effectiveOwner) ? $"只读上下文 {effectiveOwner}" : $"工单 #{taskId}");
        string message =
            $"只读工作区零篡改门禁拦截（READ_ONLY_WORKSPACE_MUTATED）：{ownerDisplay} 在只读规划/步骤期间检测到源码树发生未授权改动" +
            $"（VCS={baseline.VcsKind}/{baseline.IsolationMode}，基线指纹={baseShort} -> 当前指纹={curShort}；{detailSummary}）。" +
            "严禁在只读阶段修改代码仓库文件，请还原工作区改动（仅在工单存储空间保留方案/报告文档）后重试。";

        if (throwOnViolation)
        {
            List<string> violatedPaths = added.Concat(modified).Concat(deleted).Take(32).ToList();
            throw new GovernanceGateException(
                "READ_ONLY_WORKSPACE_MUTATED",
                taskId,
                message,
                outOfScopeFiles: violatedPaths,
                candidateFingerprint: currentFingerprint,
                suggestedActions: ["还原工作区中所有未授权源码改动（保留工单存储空间中的方案/报告文档）后重试提交"]);
        }

        return new ReadOnlyWorkspaceVerificationResult(
            Passed: false,
            HadBaseline: true,
            BaselineFingerprint: baseline.TreeFingerprint,
            CurrentFingerprint: currentFingerprint,
            GitHeadChanged: gitHeadChanged,
            AddedPaths: added,
            ModifiedPaths: modified,
            DeletedPaths: deleted,
            ViolationMessage: message);
    }

    public void EnsureReadOnlyWorkspaceUntampered(long taskId, string scopeKey)
    {
        _ = VerifyReadOnlyWorkspaceUntampered(taskId, scopeKey, throwOnViolation: true);
    }

    public void EnsureReadOnlyWorkspaceUntampered(string ownerKey, string scopeKey)
    {
        _ = VerifyReadOnlyWorkspaceUntampered(ownerKey, scopeKey, throwOnViolation: true);
    }

    public void ClearReadOnlyWorkspaceBaseline(string scopeKey)
    {
        if (string.IsNullOrWhiteSpace(scopeKey))
        {
            return;
        }

        string normalizedKey = scopeKey.Trim();
        lock (_stateLock)
        {
            _readOnlyBaselines.TryRemove(normalizedKey, out _);
            _activeScopeGenerations.Remove(normalizedKey);
            _persistedScopes.Remove(normalizedKey);
            if (_activeRefreshCount > 0)
            {
                _clearedDuringRefresh.Add(normalizedKey);
            }
            DeleteBaselineFileQuietly(ResolveReadOnlyBaselineFilePath(normalizedKey));
        }
    }

    /// <summary>
    /// 清理指定工单名下的全部只读基线缓存与磁盘文件（工单取消/终结时调用，防止 readonly-baselines 残留）。
    /// </summary>
    public void ClearTaskReadOnlyBaselines(long taskId)
    {
        ClearReadOnlyWorkspaceBaseline($"plan:{taskId}");
        ClearOwnerReadOnlyBaselines(ReadOnlyBaselineOwnerKey.ForTask(taskId));
    }

    /// <summary>
    /// 按作用域归属键（如 <c>task:&lt;id&gt;</c> / <c>wfd:&lt;runId&gt;</c>）精确清理只读基线缓存与磁盘文件，
    /// 避免无工单委派共用 <c>TaskId == 0</c> 时互相清空基线。
    /// </summary>
    public void ClearOwnerReadOnlyBaselines(string ownerKey)
    {
        if (string.IsNullOrWhiteSpace(ownerKey))
        {
            return;
        }

        string normalizedOwnerKey = ownerKey.Trim();
        lock (_stateLock)
        {
            foreach (KeyValuePair<string, ReadOnlyWorkspaceBaseline> kv in _readOnlyBaselines.ToArray())
            {
                if (string.Equals(ResolveEffectiveOwnerKey(kv.Value), normalizedOwnerKey, StringComparison.Ordinal))
                {
                    _readOnlyBaselines.TryRemove(kv.Key, out _);
                    _activeScopeGenerations.Remove(kv.Key);
                    _persistedScopes.Remove(kv.Key);
                    if (_activeRefreshCount > 0)
                    {
                        _clearedDuringRefresh.Add(kv.Key);
                    }
                    DeleteBaselineFileQuietly(ResolveReadOnlyBaselineFilePath(kv.Key));
                }
            }

            string? effectiveDataDir = ResolveEffectiveDataDirectory();
            if (string.IsNullOrWhiteSpace(effectiveDataDir))
            {
                return;
            }

            string dir = Path.Combine(effectiveDataDir, "readonly-baselines");
            if (!Directory.Exists(dir))
            {
                return;
            }

            try
            {
                foreach (string file in Directory.EnumerateFiles(dir, "*.json"))
                {
                    try
                    {
                        string json = ReadAllTextSharedWithRetry(file);
                        ReadOnlyWorkspaceBaseline? loaded = JsonSerializer.Deserialize<ReadOnlyWorkspaceBaseline>(json, ReadOnlyBaselineJsonOptions);
                        if (loaded is not null &&
                            string.Equals(ResolveEffectiveOwnerKey(loaded), normalizedOwnerKey, StringComparison.Ordinal))
                        {
                            if (!string.IsNullOrWhiteSpace(loaded.ScopeKey))
                            {
                                _readOnlyBaselines.TryRemove(loaded.ScopeKey, out _);
                                _activeScopeGenerations.Remove(loaded.ScopeKey);
                                _persistedScopes.Remove(loaded.ScopeKey);
                                if (_activeRefreshCount > 0)
                                {
                                    _clearedDuringRefresh.Add(loaded.ScopeKey);
                                }
                            }
                            DeleteBaselineFileQuietly(file);
                        }
                    }
                    catch
                    {
                        // 忽略单个损坏或锁定文件
                    }
                }
            }
            catch
            {
                // 忽略目录枚举异常
            }
        }
    }

    private static string ResolveEffectiveOwnerKey(ReadOnlyWorkspaceBaseline baseline)
    {
        if (!string.IsNullOrWhiteSpace(baseline.OwnerKey))
        {
            return baseline.OwnerKey.Trim();
        }

        return baseline.TaskId > 0
            ? ReadOnlyBaselineOwnerKey.ForTask(baseline.TaskId)
            : string.Empty;
    }

    /// <summary>
    /// 当其他合法工单合入主干并推进主仓库工作树后，刷新共享主仓上的活跃只读基线，
    /// 避免并发 PlanOnly / Workflow(read_only) 会话被误拦 READ_ONLY_WORKSPACE_MUTATED。
    /// </summary>
    public int RefreshSharedMainReadOnlyBaselines(string mainDirectory)
    {
        if (string.IsNullOrWhiteSpace(mainDirectory) || !Directory.Exists(mainDirectory))
        {
            return 0;
        }

        string fullMain = Path.GetFullPath(mainDirectory.Trim()).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        StringComparison cmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;

        // 1) 在状态锁下采集活跃目标及其代次快照（合并内存与重启后磁盘基线），严禁在快照采集期间持锁。
        Dictionary<string, (ReadOnlyWorkspaceBaseline Baseline, long ExpectedGeneration, bool TrackDiskExistence)> targets = new(StringComparer.Ordinal);
        bool enteredRefreshWindow = false;
        lock (_stateLock)
        {
            foreach (KeyValuePair<string, ReadOnlyWorkspaceBaseline> kv in _readOnlyBaselines.ToArray())
            {
                string baseDir = Path.GetFullPath(kv.Value.TargetDirectory).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
                if (string.Equals(baseDir, fullMain, cmp))
                {
                    string? filePath = ResolveReadOnlyBaselineFilePath(kv.Key);
                    bool wasPersisted = _persistedScopes.Contains(kv.Key);
                    if (wasPersisted && !string.IsNullOrWhiteSpace(filePath) && !File.Exists(filePath))
                    {
                        // 磁盘基线文件已被外部实例清理，同步淘汰内存项禁止复活。
                        _readOnlyBaselines.TryRemove(kv.Key, out _);
                        _activeScopeGenerations.Remove(kv.Key);
                        _persistedScopes.Remove(kv.Key);
                        continue;
                    }

                    if (!_activeScopeGenerations.TryGetValue(kv.Key, out long gen))
                    {
                        gen = ++_nextGeneration;
                        _activeScopeGenerations[kv.Key] = gen;
                    }

                    bool trackDisk = wasPersisted || (!string.IsNullOrWhiteSpace(filePath) && File.Exists(filePath));
                    targets[kv.Key] = (kv.Value, gen, trackDisk);
                }
            }

            string? effectiveDataDirForRefresh = ResolveEffectiveDataDirectory();
            if (!string.IsNullOrWhiteSpace(effectiveDataDirForRefresh))
            {
                string dir = Path.Combine(effectiveDataDirForRefresh, "readonly-baselines");
                if (Directory.Exists(dir))
                {
                    try
                    {
                        foreach (string file in Directory.EnumerateFiles(dir, "*.json"))
                        {
                            try
                            {
                                string json = ReadAllTextSharedWithRetry(file);
                                ReadOnlyWorkspaceBaseline? loaded = JsonSerializer.Deserialize<ReadOnlyWorkspaceBaseline>(json, ReadOnlyBaselineJsonOptions);
                                if (loaded is null ||
                                    string.IsNullOrWhiteSpace(loaded.ScopeKey) ||
                                    string.IsNullOrWhiteSpace(loaded.TargetDirectory))
                                {
                                    continue;
                                }

                                string scopeKey = loaded.ScopeKey.Trim();
                                if (targets.ContainsKey(scopeKey) || _clearedDuringRefresh.Contains(scopeKey))
                                {
                                    continue;
                                }

                                string baseDir = Path.GetFullPath(loaded.TargetDirectory).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
                                if (string.Equals(baseDir, fullMain, cmp))
                                {
                                    loaded.FileHashes = new Dictionary<string, string>(loaded.FileHashes ?? [], StringComparer.OrdinalIgnoreCase);
                                    long gen = ++_nextGeneration;
                                    _readOnlyBaselines[scopeKey] = loaded;
                                    _activeScopeGenerations[scopeKey] = gen;
                                    _persistedScopes.Add(scopeKey);
                                    targets[scopeKey] = (loaded, gen, TrackDiskExistence: true);
                                }
                            }
                            catch
                            {
                                // 忽略损坏基线文件
                            }
                        }
                    }
                    catch
                    {
                        // 忽略枚举异常
                    }
                }
            }

            if (targets.Count > 0)
            {
                _activeRefreshCount++;
                enteredRefreshWindow = true;
            }
        }

        if (!enteredRefreshWindow)
        {
            return 0;
        }

        try
        {
            // 2) 锁外采集共享主仓新快照。
            (string gitHeadSig, Dictionary<string, string> fileHashes, string fingerprint) =
                CaptureReadOnlyDirectorySnapshot(fullMain);
            DateTimeOffset now = DateTimeOffset.UtcNow;

            // 3) 锁内逐项校验存在性与代次，严禁复活在快照期间被 Clear* 清理的基线或覆盖新记录的更高代次基线。
            int refreshedCount = 0;
            lock (_stateLock)
            {
                foreach ((string scopeKey, (ReadOnlyWorkspaceBaseline existing, long expectedGen, bool trackDiskExistence)) in targets)
                {
                    if (_clearedDuringRefresh.Contains(scopeKey) ||
                        !_readOnlyBaselines.ContainsKey(scopeKey) ||
                        !_activeScopeGenerations.TryGetValue(scopeKey, out long currentGen) ||
                        currentGen != expectedGen)
                    {
                        continue;
                    }

                    string? filePath = ResolveReadOnlyBaselineFilePath(scopeKey);
                    if (trackDiskExistence && !string.IsNullOrWhiteSpace(filePath) && !File.Exists(filePath))
                    {
                        // 外部实例或并发清理已删除磁盘基线，同步淘汰内存项防复活。
                        _readOnlyBaselines.TryRemove(scopeKey, out _);
                        _activeScopeGenerations.Remove(scopeKey);
                        _persistedScopes.Remove(scopeKey);
                        continue;
                    }

                    ReadOnlyWorkspaceBaseline refreshed = new()
                    {
                        ScopeKey = scopeKey,
                        OwnerKey = existing.OwnerKey,
                        TaskId = existing.TaskId,
                        TargetDirectory = existing.TargetDirectory,
                        VcsKind = existing.VcsKind,
                        IsolationMode = existing.IsolationMode,
                        GitHeadSignature = gitHeadSig,
                        TreeFingerprint = fingerprint,
                        FileHashes = new Dictionary<string, string>(fileHashes, StringComparer.OrdinalIgnoreCase),
                        CapturedAtUtc = now
                    };
                    _activeScopeGenerations[scopeKey] = ++_nextGeneration;
                    _readOnlyBaselines[scopeKey] = refreshed;
                    if (TryPersistReadOnlyBaseline(refreshed))
                    {
                        _persistedScopes.Add(scopeKey);
                    }
                    refreshedCount++;
                }
            }

            return refreshedCount;
        }
        finally
        {
            lock (_stateLock)
            {
                if (_activeRefreshCount > 0)
                {
                    _activeRefreshCount--;
                }

                if (_activeRefreshCount == 0)
                {
                    _clearedDuringRefresh.Clear();
                }
            }
        }
    }

    private (string GitHeadSignature, Dictionary<string, string> FileHashes, string Fingerprint) CaptureReadOnlyDirectorySnapshot(string targetDir)
    {
        if (!Directory.Exists(targetDir))
        {
            return (string.Empty, new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase), "missing-dir");
        }

        string fullRoot = Path.GetFullPath(targetDir);
        string gitHeadSig = ReadGitHeadSignature(fullRoot);
        List<string> ignorePatterns = [.. DefaultReadOnlyScanIgnorePatterns];
        if (_config.VcsIgnorePatterns is { Count: > 0 })
        {
            ignorePatterns.AddRange(_config.VcsIgnorePatterns);
        }

        AddRelativeSubdirIgnore(ignorePatterns, fullRoot, ResolveEffectiveDataDirectory());
        AddRelativeSubdirIgnore(ignorePatterns, fullRoot, _config.WorktreeRoot);
        ScopePathMatcher.ScopeRuleSet ignoreRules = ScopePathMatcher.Compile(ignorePatterns);

        // Git 只读快路径：仅跑 git rev-parse HEAD + git status --porcelain -z -uall 并只对脏/未跟踪文件算 SHA-256；异常自动回退目录全扫。
        if (TryCaptureGitReadOnlySnapshot(fullRoot, gitHeadSig, ignoreRules, out (string GitHeadSignature, Dictionary<string, string> FileHashes, string Fingerprint) fastSnapshot))
        {
            return fastSnapshot;
        }

        List<(string RelPath, string FullPath)> files = [];
        int maxFiles = Math.Max(5_000, _config.SnapshotMaxFiles);
        Stack<string> pendingDirs = new();
        pendingDirs.Push(fullRoot);

        while (pendingDirs.Count > 0 && files.Count < maxFiles)
        {
            string currentDir = pendingDirs.Pop();
            IEnumerable<string> subDirs;
            try
            {
                subDirs = Directory.EnumerateDirectories(currentDir);
            }
            catch
            {
                continue;
            }

            foreach (string subDir in subDirs)
            {
                string relDir = ScopePathMatcher.NormalizePath(Path.GetRelativePath(fullRoot, subDir), allowTrailingSlash: true);
                if (string.IsNullOrEmpty(relDir))
                {
                    continue;
                }

                string dirProbe = relDir.EndsWith('/') ? relDir : relDir + "/";
                if (!MayContainProtectedConfig(dirProbe)
                    && (ignoreRules.IsMatch(dirProbe) || ignoreRules.IsMatch(dirProbe + "_")))
                {
                    continue;
                }

                pendingDirs.Push(subDir);
            }

            IEnumerable<string> dirFiles;
            try
            {
                dirFiles = Directory.EnumerateFiles(currentDir);
            }
            catch
            {
                continue;
            }

            foreach (string file in dirFiles)
            {
                if (files.Count >= maxFiles)
                {
                    break;
                }

                string relFile = ScopePathMatcher.NormalizePath(Path.GetRelativePath(fullRoot, file), allowTrailingSlash: false);
                if (!ShouldScanReadOnlyPath(relFile, ignoreRules))
                {
                    continue;
                }

                files.Add((relFile, file));
            }
        }

        files.Sort((a, b) => StringComparer.OrdinalIgnoreCase.Compare(a.RelPath, b.RelPath));
        string[] hashes = new string[files.Count];
        if (files.Count > 0)
        {
            Parallel.For(
                0,
                files.Count,
                new ParallelOptions { MaxDegreeOfParallelism = Math.Min(Environment.ProcessorCount, 8) },
                i =>
                {
                    try
                    {
                        hashes[i] = TaskGovernanceService.ComputeFileSha256(files[i].FullPath);
                    }
                    catch
                    {
                        hashes[i] = "<unreadable>";
                    }
                });
        }

        Dictionary<string, string> map = new(files.Count, StringComparer.OrdinalIgnoreCase);
        StringBuilder sb = new();
        sb.Append("HEAD:").Append(gitHeadSig).Append('\n');
        for (int i = 0; i < files.Count; i++)
        {
            map[files[i].RelPath] = hashes[i];
            sb.Append(files[i].RelPath).Append(':').Append(hashes[i]).Append('\n');
        }

        string fingerprint = TaskGovernanceService.ComputeBytesSha256(Encoding.UTF8.GetBytes(sb.ToString()));
        return (gitHeadSig, map, fingerprint);
    }

    private static bool ShouldScanReadOnlyPath(string normalizedPath, ScopePathMatcher.ScopeRuleSet ignoreRules)
    {
        if (string.IsNullOrEmpty(normalizedPath))
        {
            return false;
        }

        return ProtectedConfigIncludeRules.IsMatch(normalizedPath) || !ignoreRules.IsMatch(normalizedPath);
    }

    private static bool MayContainProtectedConfig(string normalizedDirWithTrailingSlash)
    {
        if (string.IsNullOrEmpty(normalizedDirWithTrailingSlash))
        {
            return false;
        }

        string dirProbe = normalizedDirWithTrailingSlash.EndsWith('/')
            ? normalizedDirWithTrailingSlash
            : normalizedDirWithTrailingSlash + "/";
        if (ProtectedConfigIncludeRules.IsMatch(dirProbe) || ProtectedConfigIncludeRules.IsMatch(dirProbe + "_"))
        {
            return true;
        }

        foreach (string pattern in ProtectedConfigIncludePatterns)
        {
            if (pattern.StartsWith(dirProbe, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return false;
    }

    private static void AppendProtectedConfigHashes(string fullRoot, Dictionary<string, string> map)
    {
        string configFilePath = Path.Combine(fullRoot, ".agentboard.json");
        if (File.Exists(configFilePath) && !map.ContainsKey(".agentboard.json"))
        {
            try
            {
                map[".agentboard.json"] = $"CFG:{TaskGovernanceService.ComputeFileSha256(configFilePath)}";
            }
            catch
            {
                map[".agentboard.json"] = "CFG:<unreadable>";
            }
        }

        foreach (string relSubdir in ProtectedConfigSubdirectories)
        {
            string fullSubdir = Path.Combine(fullRoot, relSubdir.Replace('/', Path.DirectorySeparatorChar));
            if (!Directory.Exists(fullSubdir))
            {
                continue;
            }

            IEnumerable<string> protectedFiles;
            try
            {
                protectedFiles = Directory.EnumerateFiles(fullSubdir, "*", SearchOption.AllDirectories);
            }
            catch
            {
                continue;
            }

            foreach (string fullFile in protectedFiles)
            {
                string relPath = ScopePathMatcher.NormalizePath(Path.GetRelativePath(fullRoot, fullFile), allowTrailingSlash: false);
                if (string.IsNullOrEmpty(relPath)
                    || !ProtectedConfigIncludeRules.IsMatch(relPath)
                    || map.ContainsKey(relPath))
                {
                    continue;
                }

                try
                {
                    map[relPath] = $"CFG:{TaskGovernanceService.ComputeFileSha256(fullFile)}";
                }
                catch
                {
                    map[relPath] = "CFG:<unreadable>";
                }
            }
        }
    }

    private static bool IsGitFastTrackedModifyHash(string hashValue)
    {
        if (hashValue.Length < 4 || hashValue[2] != ':')
        {
            return false;
        }

        char x = hashValue[0];
        char y = hashValue[1];
        return x is 'M' or 'T' or 'R' or 'C' or 'U'
            || y is 'M' or 'T' or 'U';
    }

    private static bool TryCaptureGitReadOnlySnapshot(
        string fullRoot,
        string fileGitHeadSig,
        ScopePathMatcher.ScopeRuleSet ignoreRules,
        out (string GitHeadSignature, Dictionary<string, string> FileHashes, string Fingerprint) snapshot)
    {
        snapshot = default;

        string dotGitPath = Path.Combine(fullRoot, ".git");
        if (!Directory.Exists(dotGitPath) && !File.Exists(dotGitPath))
        {
            return false;
        }

        try
        {
            if (!TryRunGitUtf8(fullRoot, ["rev-parse", "HEAD"], timeoutMs: 8_000, out string headOut))
            {
                return false;
            }

            string headCommit = headOut.Trim();
            if (string.IsNullOrWhiteSpace(headCommit))
            {
                return false;
            }

            if (!TryRunGitUtf8(fullRoot, ["-c", "core.quotepath=false", "status", "--porcelain", "-z", "-uall"], timeoutMs: 15_000, out string statusOut))
            {
                return false;
            }

            string effectiveHeadSig = string.IsNullOrWhiteSpace(fileGitHeadSig)
                ? headCommit
                : (fileGitHeadSig.Contains(headCommit, StringComparison.OrdinalIgnoreCase)
                    ? fileGitHeadSig
                    : $"{fileGitHeadSig}|{headCommit}");

            List<(string StatusXY, string RelPath)> dirtyEntries = [];
            int pos = 0;
            while (pos < statusOut.Length)
            {
                int nul = statusOut.IndexOf('\0', pos);
                if (nul < 0)
                {
                    break;
                }

                string record = statusOut[pos..nul];
                pos = nul + 1;

                if (record.Length < 4)
                {
                    continue;
                }

                string statusXY = record[..2];
                char x = statusXY[0];
                char y = statusXY[1];
                string rawPath = record[3..];

                // R (rename) / C (copy) entries emit TWO NUL-terminated paths: `XY NEW_PATH\0OLD_PATH\0`.
                // Consume the second path immediately so it is never misparsed as a status record!
                string? oldRenamePath = null;
                if (x is 'R' or 'C' || y is 'R' or 'C')
                {
                    int oldNul = statusOut.IndexOf('\0', pos);
                    if (oldNul >= 0)
                    {
                        oldRenamePath = statusOut[pos..oldNul];
                        pos = oldNul + 1;
                    }
                    else
                    {
                        pos = statusOut.Length;
                    }
                }

                string normPath = ScopePathMatcher.NormalizePath(rawPath, allowTrailingSlash: false);
                if (ShouldScanReadOnlyPath(normPath, ignoreRules))
                {
                    dirtyEntries.Add((statusXY, normPath));
                }

                if (!string.IsNullOrEmpty(oldRenamePath) && (x == 'R' || y == 'R'))
                {
                    string normOld = ScopePathMatcher.NormalizePath(oldRenamePath, allowTrailingSlash: false);
                    if (ShouldScanReadOnlyPath(normOld, ignoreRules))
                    {
                        dirtyEntries.Add(("R-", normOld));
                    }
                }
            }

            dirtyEntries.Sort((a, b) => StringComparer.OrdinalIgnoreCase.Compare(a.RelPath, b.RelPath));

            Dictionary<string, string> map = new(dirtyEntries.Count, StringComparer.OrdinalIgnoreCase);
            foreach ((string statusXY, string relPath) in dirtyEntries)
            {
                if (statusXY == "R-")
                {
                    map[relPath] = "R-:<deleted>";
                    continue;
                }

                string fullPath = Path.Combine(fullRoot, relPath.Replace('/', Path.DirectorySeparatorChar));
                if (File.Exists(fullPath))
                {
                    try
                    {
                        map[relPath] = $"{statusXY}:{TaskGovernanceService.ComputeFileSha256(fullPath)}";
                    }
                    catch
                    {
                        map[relPath] = $"{statusXY}:<unreadable>";
                    }
                }
                else if (Directory.Exists(fullPath))
                {
                    map[relPath] = $"{statusXY}:<dir>";
                }
                else
                {
                    map[relPath] = $"{statusXY}:<deleted>";
                }
            }

            // 即使 .gitignore 忽略了 .agentboard/ 或 .agentboard.json，仍强制采集受保护配置资产指纹。
            AppendProtectedConfigHashes(fullRoot, map);

            StringBuilder sb = new();
            sb.Append("MODE:git-fast\n");
            sb.Append("HEAD:").Append(effectiveHeadSig).Append('\n');
            foreach (string key in map.Keys.OrderBy(k => k, StringComparer.OrdinalIgnoreCase))
            {
                sb.Append(key).Append(':').Append(map[key]).Append('\n');
            }

            string fingerprint = TaskGovernanceService.ComputeBytesSha256(Encoding.UTF8.GetBytes(sb.ToString()));
            snapshot = (effectiveHeadSig, map, fingerprint);
            return true;
        }
        catch
        {
            return false;
        }
    }

    private static bool TryRunGitUtf8(string workingDir, IReadOnlyList<string> args, int timeoutMs, out string stdout)
    {
        stdout = string.Empty;
        ProcessStartInfo psi = new()
        {
            FileName = "git",
            WorkingDirectory = workingDir,
            UseShellExecute = false,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            StandardOutputEncoding = Encoding.UTF8,
            StandardErrorEncoding = Encoding.UTF8,
            CreateNoWindow = true
        };
        foreach (string arg in args)
        {
            psi.ArgumentList.Add(arg);
        }

        using Process? process = Process.Start(psi);
        if (process is null)
        {
            return false;
        }

        Task<string> outTask = process.StandardOutput.ReadToEndAsync();
        Task<string> errTask = process.StandardError.ReadToEndAsync();
        if (!process.WaitForExit(timeoutMs))
        {
            try
            {
                process.Kill(entireProcessTree: true);
            }
            catch
            {
                // 忽略超时进程清理异常
            }

            try
            {
                Task.WhenAll(outTask, errTask).Wait(500);
            }
            catch
            {
                // 有界观察异常，防退出 using 泄漏 UnobservedTaskException
            }

            ObserveFaultedTask(outTask);
            ObserveFaultedTask(errTask);
            return false;
        }

        stdout = outTask.GetAwaiter().GetResult();
        _ = errTask.GetAwaiter().GetResult();
        return process.ExitCode == 0;
    }

    private static void ObserveFaultedTask(Task task)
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

    private static string ReadGitHeadSignature(string rootDir)
    {
        try
        {
            string dotGitPath = Path.Combine(rootDir, ".git");
            string? gitDir = null;
            if (Directory.Exists(dotGitPath))
            {
                gitDir = dotGitPath;
            }
            else if (File.Exists(dotGitPath))
            {
                string pointer = File.ReadAllText(dotGitPath, Encoding.UTF8).Trim();
                if (pointer.StartsWith("gitdir:", StringComparison.OrdinalIgnoreCase))
                {
                    string rawTarget = pointer["gitdir:".Length..].Trim();
                    gitDir = Path.IsPathRooted(rawTarget)
                        ? rawTarget
                        : Path.GetFullPath(Path.Combine(rootDir, rawTarget));
                }
            }

            if (string.IsNullOrWhiteSpace(gitDir) || !Directory.Exists(gitDir))
            {
                return string.Empty;
            }

            string headFile = Path.Combine(gitDir, "HEAD");
            if (!File.Exists(headFile))
            {
                return string.Empty;
            }

            string headContent = File.ReadAllText(headFile, Encoding.UTF8).Trim();
            if (!headContent.StartsWith("ref:", StringComparison.OrdinalIgnoreCase))
            {
                return headContent;
            }

            string refRel = headContent["ref:".Length..].Trim();
            string? refVal = TryResolveGitRefValue(gitDir, refRel);
            return $"{headContent}={refVal ?? "<unborn>"}";
        }
        catch
        {
            return string.Empty;
        }
    }

    private static string? TryResolveGitRefValue(string gitDir, string refRel)
    {
        string normalizedRel = refRel.Replace('/', Path.DirectorySeparatorChar);
        string directRefPath = Path.Combine(gitDir, normalizedRel);
        if (File.Exists(directRefPath))
        {
            return File.ReadAllText(directRefPath, Encoding.UTF8).Trim();
        }

        // Git Worktree 场景：通过 commondir 定位公共 .git 目录（含 refs/ 与 packed-refs）
        string commonDir = gitDir;
        string commonDirFile = Path.Combine(gitDir, "commondir");
        if (File.Exists(commonDirFile))
        {
            string rawCommon = File.ReadAllText(commonDirFile, Encoding.UTF8).Trim();
            if (!string.IsNullOrWhiteSpace(rawCommon))
            {
                string candidate = Path.IsPathRooted(rawCommon)
                    ? rawCommon
                    : Path.GetFullPath(Path.Combine(gitDir, rawCommon));
                if (Directory.Exists(candidate))
                {
                    commonDir = candidate;
                }
            }
        }

        if (!string.Equals(commonDir, gitDir, StringComparison.OrdinalIgnoreCase))
        {
            string commonRefPath = Path.Combine(commonDir, normalizedRel);
            if (File.Exists(commonRefPath))
            {
                return File.ReadAllText(commonRefPath, Encoding.UTF8).Trim();
            }
        }

        // packed-refs 场景（git gc / git pack-refs 后引用存放在 packed-refs 中）
        string packedRefsPath = Path.Combine(commonDir, "packed-refs");
        if (File.Exists(packedRefsPath))
        {
            string expectedRef = refRel.Replace('\\', '/');
            foreach (string rawLine in File.ReadLines(packedRefsPath, Encoding.UTF8))
            {
                string line = rawLine.Trim();
                if (line.Length == 0 || line[0] == '#' || line[0] == '^')
                {
                    continue;
                }

                int spIdx = line.IndexOf(' ');
                if (spIdx <= 0 || spIdx + 1 >= line.Length)
                {
                    continue;
                }

                string sha = line[..spIdx].Trim();
                string name = line[(spIdx + 1)..].Trim();
                if (string.Equals(name, expectedRef, StringComparison.Ordinal))
                {
                    return sha;
                }
            }
        }

        return null;
    }

    private static void AddRelativeSubdirIgnore(List<string> patterns, string rootDir, string? candidateDir)
    {
        if (string.IsNullOrWhiteSpace(candidateDir))
        {
            return;
        }

        try
        {
            string fullCandidate = Path.GetFullPath(candidateDir.Trim());
            string normalizedRoot = rootDir.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar) + Path.DirectorySeparatorChar;
            StringComparison cmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
            if (!fullCandidate.StartsWith(normalizedRoot, cmp))
            {
                return;
            }

            string rel = ScopePathMatcher.NormalizePath(Path.GetRelativePath(rootDir, fullCandidate), allowTrailingSlash: false);
            if (!string.IsNullOrWhiteSpace(rel) && !rel.StartsWith("..", StringComparison.Ordinal))
            {
                patterns.Add($"{rel}/**");
            }
        }
        catch
        {
            // 忽略无效路径
        }
    }

    private ReadOnlyWorkspaceBaseline? TryLoadReadOnlyBaseline(string scopeKey)
    {
        if (_readOnlyBaselines.TryGetValue(scopeKey, out ReadOnlyWorkspaceBaseline? cached))
        {
            return cached;
        }

        string? filePath = ResolveReadOnlyBaselineFilePath(scopeKey);
        if (string.IsNullOrWhiteSpace(filePath) || !File.Exists(filePath))
        {
            return null;
        }

        lock (_stateLock)
        {
            if (_readOnlyBaselines.TryGetValue(scopeKey, out cached))
            {
                return cached;
            }

            if (!File.Exists(filePath))
            {
                return null;
            }

            try
            {
                string json = ReadAllTextSharedWithRetry(filePath);
                ReadOnlyWorkspaceBaseline? loaded = JsonSerializer.Deserialize<ReadOnlyWorkspaceBaseline>(json, ReadOnlyBaselineJsonOptions);
                if (loaded is not null)
                {
                    loaded.FileHashes = new Dictionary<string, string>(loaded.FileHashes ?? [], StringComparer.OrdinalIgnoreCase);
                    _clearedDuringRefresh.Remove(scopeKey);
                    _persistedScopes.Add(scopeKey);
                    _activeScopeGenerations[scopeKey] = ++_nextGeneration;
                    _readOnlyBaselines[scopeKey] = loaded;
                }
                return loaded;
            }
            catch
            {
                return null;
            }
        }
    }

    private bool TryPersistReadOnlyBaseline(ReadOnlyWorkspaceBaseline baseline)
    {
        string? filePath = ResolveReadOnlyBaselineFilePath(baseline.ScopeKey);
        if (string.IsNullOrWhiteSpace(filePath))
        {
            return false;
        }

        try
        {
            string json = JsonSerializer.Serialize(baseline, ReadOnlyBaselineJsonOptions);
            WriteTextAtomicWithRetry(filePath, json);
            return true;
        }
        catch
        {
            // 内存缓存已生效，磁盘落盘失败不阻塞派发。
            return false;
        }
    }

    private static void WriteTextAtomicWithRetry(string targetPath, string content, int maxAttempts = 6)
    {
        string? dir = Path.GetDirectoryName(targetPath);
        if (!string.IsNullOrWhiteSpace(dir))
        {
            Directory.CreateDirectory(dir);
        }

        string tmpPath = $"{targetPath}.{Guid.NewGuid():N}.tmp";
        try
        {
            File.WriteAllText(tmpPath, content, Utf8NoBom);
            int attempts = Math.Max(1, maxAttempts);
            for (int attempt = 0; ; attempt++)
            {
                try
                {
                    File.Move(tmpPath, targetPath, overwrite: true);
                    return;
                }
                catch (Exception ex) when ((ex is IOException or UnauthorizedAccessException) && attempt + 1 < attempts)
                {
                    Thread.Sleep(Math.Min(150, 15 * (1 << Math.Min(attempt, 4))));
                }
            }
        }
        finally
        {
            DeleteBaselineFileQuietly(tmpPath);
        }
    }

    private static string ReadAllTextSharedWithRetry(string filePath, int maxAttempts = 6)
    {
        int attempts = Math.Max(1, maxAttempts);
        for (int attempt = 0; ; attempt++)
        {
            try
            {
                using FileStream stream = new(
                    filePath,
                    FileMode.Open,
                    FileAccess.Read,
                    FileShare.ReadWrite | FileShare.Delete);
                using StreamReader reader = new(stream, Encoding.UTF8, detectEncodingFromByteOrderMarks: true);
                return reader.ReadToEnd();
            }
            catch (Exception ex) when (ex is FileNotFoundException or DirectoryNotFoundException)
            {
                throw;
            }
            catch (Exception ex) when ((ex is IOException or UnauthorizedAccessException) && attempt + 1 < attempts)
            {
                Thread.Sleep(Math.Min(150, 15 * (1 << Math.Min(attempt, 4))));
            }
        }
    }

    private static void DeleteBaselineFileQuietly(string? filePath)
    {
        if (string.IsNullOrWhiteSpace(filePath))
        {
            return;
        }

        try
        {
            if (File.Exists(filePath))
            {
                File.Delete(filePath);
            }
        }
        catch
        {
            // 忽略清理异常
        }
    }

    private string? ResolveEffectiveDataDirectory()
    {
        if (string.IsNullOrWhiteSpace(_config.DataDirectory))
        {
            return null;
        }

        if (!string.IsNullOrWhiteSpace(_config.RepositoryRoot))
        {
            return _config.ResolveDataDirectoryPath();
        }

        return _config.DataDirectory;
    }

    private string? ResolveReadOnlyBaselineFilePath(string scopeKey)
    {
        string? effectiveDataDir = ResolveEffectiveDataDirectory();
        if (string.IsNullOrWhiteSpace(effectiveDataDir))
        {
            return null;
        }

        string safeName = Regex.Replace(scopeKey, @"[^A-Za-z0-9._-]+", "_");
        if (safeName.Length > 96)
        {
            safeName = $"{safeName[..64]}_{TaskGovernanceService.ComputeBytesSha256(Encoding.UTF8.GetBytes(scopeKey))[..12]}";
        }

        return Path.Combine(effectiveDataDir, "readonly-baselines", $"{safeName}.json");
    }
}
