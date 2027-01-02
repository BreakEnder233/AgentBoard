using System.Runtime.CompilerServices;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Configuration;

public sealed class HotReloadedVerifyConfigResult
{
    public required BoardProjectConfig EffectiveConfig { get; init; }
    public string? ConfigSourcePath { get; init; }
    public string? ExternalSmartTestPath { get; init; }
    public bool HotReloaded { get; init; }
    public IReadOnlyList<TestDiagnosticItem> Diagnostics { get; init; } = [];
}

/// <summary>
/// 仓库验证配置热重载器：按工作区（优先当前分支 Worktree，回退主仓）文件时间戳与大小缓存并实时加载最新
/// `.agentboard.json` 与外置 `smartTestConfigPath`，避免修改验证策略后必须重启服务。
/// </summary>
public static class BoardConfigHotReloader
{
    private const int MAX_CACHE_ENTRIES = 64;
    private static readonly Lock CacheLock = new();
    private static readonly Dictionary<string, CachedVerifyConfigEntry> Cache = new(StringComparer.OrdinalIgnoreCase);
    private static readonly ConditionalWeakTable<BoardProjectConfig, LiveConfigRefreshState> LiveConfigStates = new();

    private static LiveConfigRefreshState GetLiveConfigState(BoardProjectConfig config) =>
        LiveConfigStates.GetOrCreateValue(config);

    private static Lock GetLiveConfigLock(BoardProjectConfig config) => GetLiveConfigState(config).SyncLock;

    private sealed class LiveConfigRefreshState
    {
        public Lock SyncLock { get; } = new();
        public CachedVerifyConfigEntry? LastAppliedEntry { get; set; }
    }

    public static HotReloadedVerifyConfigResult ResolveEffectiveVerifyConfig(
        BoardProjectConfig baseConfig,
        string? workingDirectory)
    {
        ArgumentNullException.ThrowIfNull(baseConfig);

        string? configBaseDir = ResolveExistingConfigDirectory(workingDirectory, baseConfig.RepositoryRoot);
        if (string.IsNullOrWhiteSpace(configBaseDir))
        {
            // 纯内存配置（如单测构造）不触发磁盘覆盖，但仍校验内存中的外置 SmartTestConfigPath。
            if (baseConfig.SmartTest is null && !string.IsNullOrWhiteSpace(baseConfig.SmartTestConfigPath))
            {
                string? probeRoot = !string.IsNullOrWhiteSpace(workingDirectory) && Directory.Exists(workingDirectory)
                    ? workingDirectory
                    : (!string.IsNullOrWhiteSpace(baseConfig.RepositoryRoot) && Directory.Exists(baseConfig.RepositoryRoot)
                        ? baseConfig.RepositoryRoot
                        : null);
                if (!string.IsNullOrWhiteSpace(probeRoot))
                {
                    var (extCfg, extPath, extErr) = BoardConfigLoader.TryLoadExternalSmartTestConfigWithDiagnostic(
                        probeRoot,
                        baseConfig.SmartTestConfigPath);
                    if (extCfg is not null)
                    {
                        BoardProjectConfig cloned = baseConfig.CloneShallow();
                        cloned.SmartTest = extCfg;
                        return new HotReloadedVerifyConfigResult
                        {
                            EffectiveConfig = cloned,
                            ExternalSmartTestPath = extPath,
                            HotReloaded = true
                        };
                    }

                    if (!string.IsNullOrWhiteSpace(extErr))
                    {
                        return new HotReloadedVerifyConfigResult
                        {
                            EffectiveConfig = baseConfig,
                            ExternalSmartTestPath = extPath,
                            Diagnostics =
                            [
                                new TestDiagnosticItem
                                {
                                    Code = "SMART_TEST_EXTERNAL_CONFIG_ERROR",
                                    Severity = "Warning",
                                    Title = "外置 SmartTest 配置加载失败",
                                    Message = extErr,
                                    Suggestion = "检查 smartTestConfigPath 路径与 JSON 格式是否正确。"
                                }
                            ]
                        };
                    }
                }
            }

            return new HotReloadedVerifyConfigResult { EffectiveConfig = baseConfig };
        }

        string configFilePath = BoardConfigLoader.ResolveConfigFilePath(configBaseDir, explicitConfigPath: null);
        if (!File.Exists(configFilePath))
        {
            return new HotReloadedVerifyConfigResult { EffectiveConfig = baseConfig };
        }

        CachedVerifyConfigEntry entry;
        try
        {
            entry = LoadOrGetCached(configBaseDir, configFilePath);
        }
        catch (Exception ex)
        {
            return new HotReloadedVerifyConfigResult
            {
                EffectiveConfig = baseConfig,
                ConfigSourcePath = configFilePath,
                Diagnostics =
                [
                    new TestDiagnosticItem
                    {
                        Code = "BOARD_CONFIG_RELOAD_ERROR",
                        Severity = "Warning",
                        Title = "仓库验证配置解析失败",
                        Message = $"重新读取 {Path.GetFileName(configFilePath)} 失败：{ex.Message}",
                        Suggestion = "检查配置文件 JSON 语法（注释/尾随逗号外是否存在语法错误）。"
                    }
                ]
            };
        }

        string beforeFingerprint;
        BoardProjectConfig effective;
        lock (GetLiveConfigLock(baseConfig))
        {
            beforeFingerprint = ComputeVerifyFingerprintLocked(baseConfig);
            effective = ApplyVerifyFields(baseConfig, entry.DiskConfig);
        }

        string? effectiveExternalPath = entry.ExternalSmartTestPath;
        string? effectiveExternalError = entry.ExternalLoadError;

        // 若 .agentboard.json 仅存在于主仓（未跟踪），而当前 Worktree 存在对应相对路径的 SmartTestConfigPath，优先读取 Worktree 内版本。
        if (!string.IsNullOrWhiteSpace(workingDirectory) &&
            Directory.Exists(workingDirectory) &&
            !string.Equals(Path.GetFullPath(configBaseDir).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar),
                           Path.GetFullPath(workingDirectory).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar),
                           OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal) &&
            !string.IsNullOrWhiteSpace(effective.SmartTestConfigPath))
        {
            var (wtSmart, wtExtPath, wtErr) = BoardConfigLoader.TryLoadExternalSmartTestConfigWithDiagnostic(
                workingDirectory,
                effective.SmartTestConfigPath);
            if (wtSmart is not null)
            {
                effective.SmartTest = wtSmart;
                effectiveExternalPath = wtExtPath;
                effectiveExternalError = null;
            }
            else if (wtExtPath is not null && File.Exists(wtExtPath) && !string.IsNullOrWhiteSpace(wtErr))
            {
                effectiveExternalPath = wtExtPath;
                effectiveExternalError = wtErr;
            }
        }

        bool changed = !string.Equals(
            beforeFingerprint,
            ComputeVerifyFingerprintLocked(effective),
            StringComparison.Ordinal);

        List<TestDiagnosticItem> diagnostics = [];
        if (entry.DiskConfig.ConfigDiagnostics.Count > 0)
        {
            diagnostics.AddRange(entry.DiskConfig.ConfigDiagnostics);
        }
        if (!string.IsNullOrWhiteSpace(effectiveExternalError))
        {
            diagnostics.Add(new TestDiagnosticItem
            {
                Code = "SMART_TEST_EXTERNAL_CONFIG_ERROR",
                Severity = "Warning",
                Title = "外置 SmartTest 配置加载失败",
                Message = effectiveExternalError,
                Suggestion = "确认 smartTestConfigPath 为仓库内有效相对路径且 JSON 格式合法。"
            });
        }
        else if (changed)
        {
            diagnostics.Add(new TestDiagnosticItem
            {
                Code = "CONFIG_HOT_RELOADED",
                Severity = "Info",
                Title = "已热重载最新验证配置",
                Message = $"已从 {effectiveExternalPath ?? entry.ConfigFilePath} 加载最新验证与 SmartTest 规则。",
                Suggestion = null
            });
        }

        return new HotReloadedVerifyConfigResult
        {
            EffectiveConfig = effective,
            ConfigSourcePath = entry.ConfigFilePath,
            ExternalSmartTestPath = effectiveExternalPath,
            HotReloaded = changed,
            Diagnostics = diagnostics
        };
    }

    public static bool TryRefreshMainConfigInPlace(BoardProjectConfig liveConfig)
    {
        ArgumentNullException.ThrowIfNull(liveConfig);
        if (string.IsNullOrWhiteSpace(liveConfig.RepositoryRoot) || !Directory.Exists(liveConfig.RepositoryRoot))
        {
            return false;
        }

        string? configBaseDir = ResolveExistingConfigDirectory(liveConfig.RepositoryRoot, fallbackRoot: null);
        if (string.IsNullOrWhiteSpace(configBaseDir))
        {
            return false;
        }

        string configFilePath = BoardConfigLoader.ResolveConfigFilePath(configBaseDir, explicitConfigPath: null);
        if (!File.Exists(configFilePath))
        {
            return false;
        }

        try
        {
            CachedVerifyConfigEntry entry = LoadOrGetCached(configBaseDir, configFilePath);
            LiveConfigRefreshState state = GetLiveConfigState(liveConfig);
            lock (state.SyncLock)
            {
                if (ReferenceEquals(state.LastAppliedEntry, entry))
                {
                    return false;
                }

                string beforeFingerprint = ComputeVerifyFingerprintLocked(liveConfig);
                CopyVerifyFieldsInPlace(liveConfig, entry.DiskConfig);
                string afterFingerprint = ComputeVerifyFingerprintLocked(liveConfig);
                state.LastAppliedEntry = entry;
                return !string.Equals(beforeFingerprint, afterFingerprint, StringComparison.Ordinal);
            }
        }
        catch
        {
            return false;
        }
    }

    public static string ComputeVerifyFingerprint(BoardProjectConfig config)
    {
        ArgumentNullException.ThrowIfNull(config);
        lock (GetLiveConfigLock(config))
        {
            return ComputeVerifyFingerprintLocked(config);
        }
    }

    private static string ComputeVerifyFingerprintLocked(BoardProjectConfig config)
    {
        var snapshot = new
        {
            config.DefaultTestTarget,
            config.EnableTestProfiling,
            config.EnableAsyncSubmitVerification,
            config.AllowInlineSelfReviewOnSubmit,
            config.MaxParentAuditRounds,
            config.ParentAuditAutoConvergeAtCap,
            config.MaxParentArbitrationRetries,
            config.MaxTransientDispatchRetries,
            config.DispatchLaunchMaxRetries,
            config.MaxTransientPushRetries,
            config.MaxArbitrationTurnsPerSession,
            config.ArbitrationBurstCooldownSeconds,
            config.ChildIdleNudgeAfterSeconds,
            config.ChildIdleEscalateAfterSeconds,
            config.OrchestratorEventDebounceSeconds,
            config.IndependentDiffReview,
            config.VisualAudit,
            config.VerifyFailFastInBatch,
            config.VerifyScalePolicy,
            config.CodeComplexityPolicy,
            config.AllowGuardedTestAutoExpand,
            config.EnableEvidenceBackedTestRepair,
            config.EvidenceBackedTestRepairMaxFiles,
            config.EvidenceBackedTestRepairMaxChangedLinesPerFile,
            config.GuardedTestAutoExpandPatterns,
            config.EnableFastScopeArbiter,
            config.FastScopeArbiterTimeoutSeconds,
            config.AutoDetectSmartTestWhenUnconfigured,
            config.VerifyStepTimeoutSeconds,
            config.SetupCommandTimeoutSeconds,
            config.SmartTestConfigPath,
            config.VerifyCommands,
            VerifyPresets = config.VerifyPresets.OrderBy(k => k.Key, StringComparer.OrdinalIgnoreCase).ToList(),
            VerifyPresetCovers = config.VerifyPresetCovers.OrderBy(k => k.Key, StringComparer.OrdinalIgnoreCase).ToList(),
            config.StepLabelRules,
            config.NonCodeDocPatterns,
            config.SmartTest,
            config.AllowAgentSelfExpandScope,
            config.ScopeEnforcement,
            config.ReviewPolicy,
            config.WorkflowDraftApprovalPolicy,
            config.RequireParentAuditRound,
            config.ScopeExemptPatterns,
            config.RequireWalkthroughByDefault
        };
        string json = JsonSerializer.Serialize(snapshot, BoardConfigLoader.SerializerOptions);
        byte[] hash = SHA256.HashData(Encoding.UTF8.GetBytes(json));
        return Convert.ToHexString(hash);
    }

    private static string? ResolveExistingConfigDirectory(string? workingDirectory, string? fallbackRoot)
    {
        if (!string.IsNullOrWhiteSpace(workingDirectory) && Directory.Exists(workingDirectory))
        {
            string fullWork = Path.GetFullPath(workingDirectory);
            if (HasConfigFile(fullWork))
            {
                return fullWork;
            }
        }

        if (!string.IsNullOrWhiteSpace(fallbackRoot) && Directory.Exists(fallbackRoot))
        {
            string fullRoot = Path.GetFullPath(fallbackRoot);
            if (HasConfigFile(fullRoot))
            {
                return fullRoot;
            }
        }

        return null;
    }

    private static bool HasConfigFile(string rootDir)
    {
        return File.Exists(Path.Combine(rootDir, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME))
            || File.Exists(Path.Combine(rootDir, BoardCoreConsts.ALT_CONFIG_FILE_NAME));
    }

    private static CachedVerifyConfigEntry LoadOrGetCached(string repoRoot, string configFilePath)
    {
        FileInfo cfgInfo = new(configFilePath);
        DateTime cfgWriteUtc = cfgInfo.LastWriteTimeUtc;
        long cfgLength = cfgInfo.Length;

        lock (CacheLock)
        {
            if (Cache.TryGetValue(configFilePath, out CachedVerifyConfigEntry? existing) &&
                existing.ConfigWriteUtc == cfgWriteUtc &&
                existing.ConfigLength == cfgLength &&
                IsExternalFileUnchanged(existing))
            {
                return existing;
            }
        }

        var (diskConfig, _, externalPath, externalError) = BoardConfigLoader.LoadWithDiagnostics(repoRoot, configFilePath);
        (bool extExists, DateTime extWriteUtc, long extLength) = ProbeFileMeta(externalPath);
        CachedVerifyConfigEntry updated = new(
            configFilePath,
            cfgWriteUtc,
            cfgLength,
            diskConfig,
            externalPath,
            extExists,
            extWriteUtc,
            extLength,
            externalError);

        lock (CacheLock)
        {
            if (Cache.Count >= MAX_CACHE_ENTRIES && !Cache.ContainsKey(configFilePath))
            {
                Cache.Clear();
            }

            Cache[configFilePath] = updated;
        }

        return updated;
    }

    private static bool IsExternalFileUnchanged(CachedVerifyConfigEntry existing)
    {
        if (string.IsNullOrWhiteSpace(existing.ExternalSmartTestPath))
        {
            return true;
        }

        (bool extExists, DateTime extWriteUtc, long extLength) = ProbeFileMeta(existing.ExternalSmartTestPath);
        return extExists == existing.ExternalExists &&
               extWriteUtc == existing.ExternalWriteUtc &&
               extLength == existing.ExternalLength;
    }

    private static (bool Exists, DateTime WriteUtc, long Length) ProbeFileMeta(string? path)
    {
        if (string.IsNullOrWhiteSpace(path) || !File.Exists(path))
        {
            return (false, DateTime.MinValue, -1);
        }

        FileInfo info = new(path);
        return (true, info.LastWriteTimeUtc, info.Length);
    }

    private static BoardProjectConfig ApplyVerifyFields(BoardProjectConfig baseConfig, BoardProjectConfig diskConfig)
    {
        BoardProjectConfig cloned = baseConfig.CloneShallow();
        CopyVerifyFieldsInPlace(cloned, diskConfig);
        return cloned;
    }

    private static void CopyVerifyFieldsInPlace(BoardProjectConfig target, BoardProjectConfig source)
    {
        target.SmartTest = CloneSmartTestConfig(source.SmartTest);
        target.SmartTestConfigPath = source.SmartTestConfigPath;
        target.DefaultTestTarget = source.DefaultTestTarget ?? string.Empty;
        target.VerifyCommands = [.. (source.VerifyCommands ?? [])];
        target.VerifyPresets = (source.VerifyPresets ?? new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)).ToDictionary(
            kvp => kvp.Key,
            kvp => new List<string>(kvp.Value ?? []),
            StringComparer.OrdinalIgnoreCase);
        target.VerifyPresetCovers = (source.VerifyPresetCovers ?? new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)).ToDictionary(
            kvp => kvp.Key,
            kvp => new List<string>(kvp.Value ?? []),
            StringComparer.OrdinalIgnoreCase);
        target.StepLabelRules = (source.StepLabelRules ?? [])
            .Select(rule => new StepLabelRule
            {
                Contains = rule.Contains,
                Label = rule.Label
            })
            .ToList();
        target.NonCodeDocPatterns = [.. (source.NonCodeDocPatterns ?? [])];
        target.VerifyStepTimeoutSeconds = source.VerifyStepTimeoutSeconds;
        target.SetupCommandTimeoutSeconds = source.SetupCommandTimeoutSeconds;
        target.EnableTestProfiling = source.EnableTestProfiling;
        target.EnableAsyncSubmitVerification = source.EnableAsyncSubmitVerification;
        target.AllowInlineSelfReviewOnSubmit = source.AllowInlineSelfReviewOnSubmit;
        target.MaxParentAuditRounds = source.MaxParentAuditRounds;
        target.ParentAuditAutoConvergeAtCap = source.ParentAuditAutoConvergeAtCap;
        target.MaxParentArbitrationRetries = Math.Clamp(
            source.MaxParentArbitrationRetries,
            0,
            BoardCoreConsts.MAX_PARENT_ARBITRATION_RETRIES);
        target.MaxTransientDispatchRetries = source.MaxTransientDispatchRetries >= 0
            ? source.MaxTransientDispatchRetries
            : 2;
        target.DispatchLaunchMaxRetries = source.DispatchLaunchMaxRetries >= 0
            ? source.DispatchLaunchMaxRetries
            : target.DispatchLaunchMaxRetries;
        target.MaxTransientPushRetries = source.MaxTransientPushRetries >= 0
            ? source.MaxTransientPushRetries
            : 3;
        target.MaxArbitrationTurnsPerSession = source.MaxArbitrationTurnsPerSession >= 0
            ? source.MaxArbitrationTurnsPerSession
            : 6;
        target.ArbitrationBurstCooldownSeconds = source.ArbitrationBurstCooldownSeconds >= 0
            ? source.ArbitrationBurstCooldownSeconds
            : 15;
        target.ChildIdleNudgeAfterSeconds = source.ChildIdleNudgeAfterSeconds >= 0
            ? source.ChildIdleNudgeAfterSeconds
            : 90;
        target.ChildIdleEscalateAfterSeconds = source.ChildIdleEscalateAfterSeconds >= 0
            ? source.ChildIdleEscalateAfterSeconds
            : 180;
        target.OrchestratorEventDebounceSeconds = source.OrchestratorEventDebounceSeconds >= 0
            ? source.OrchestratorEventDebounceSeconds
            : 10;
        target.IndependentDiffReview = CloneIndependentDiffReviewConfig(source.IndependentDiffReview);
        target.VisualAudit = CloneVisualAuditConfig(source.VisualAudit);
        target.VerifyFailFastInBatch = source.VerifyFailFastInBatch;
        target.VerifyScalePolicy = CloneVerifyScalePolicyConfig(source.VerifyScalePolicy);
        target.CodeComplexityPolicy = CloneCodeComplexityPolicyConfig(source.CodeComplexityPolicy);
        target.ConfigDiagnostics = [.. (source.ConfigDiagnostics ?? [])];
        target.AllowGuardedTestAutoExpand = source.AllowGuardedTestAutoExpand;
        target.EnableEvidenceBackedTestRepair = source.EnableEvidenceBackedTestRepair;
        target.EvidenceBackedTestRepairMaxFiles = source.EvidenceBackedTestRepairMaxFiles > 0
            ? source.EvidenceBackedTestRepairMaxFiles
            : 5;
        target.EvidenceBackedTestRepairMaxChangedLinesPerFile = source.EvidenceBackedTestRepairMaxChangedLinesPerFile > 0
            ? source.EvidenceBackedTestRepairMaxChangedLinesPerFile
            : 120;
        target.GuardedTestAutoExpandPatterns = [.. (source.GuardedTestAutoExpandPatterns ?? [])];
        target.EnableFastScopeArbiter = source.EnableFastScopeArbiter;
        target.FastScopeArbiterTimeoutSeconds = source.FastScopeArbiterTimeoutSeconds;
        target.AutoDetectSmartTestWhenUnconfigured = source.AutoDetectSmartTestWhenUnconfigured;
        target.AllowAgentSelfExpandScope = target.RepoOverrideAllowAgentSelfExpandScope ?? source.AllowAgentSelfExpandScope;
        target.ScopeEnforcement = target.RepoOverrideScopeEnforcement ?? source.ScopeEnforcement;
        target.ReviewPolicy = target.RepoOverrideReviewPolicy ?? source.ReviewPolicy;
        target.WorkflowDraftApprovalPolicy = target.RepoOverrideWorkflowDraftApprovalPolicy ?? source.WorkflowDraftApprovalPolicy;
        target.RequireParentAuditRound = target.RepoOverrideRequireParentAuditRound ?? source.RequireParentAuditRound;
        target.ScopeExemptPatterns = [.. (source.ScopeExemptPatterns ?? [])];
        target.RequireWalkthroughByDefault = target.RepoOverrideRequireWalkthrough ?? source.RequireWalkthroughByDefault;
    }

    private static SmartTestConfig? CloneSmartTestConfig(SmartTestConfig? source)
    {
        if (source is null)
        {
            return null;
        }

        string json = JsonSerializer.Serialize(source, BoardConfigLoader.SerializerOptions);
        return JsonSerializer.Deserialize<SmartTestConfig>(json, BoardConfigLoader.SerializerOptions);
    }

    private static IndependentDiffReviewConfig CloneIndependentDiffReviewConfig(IndependentDiffReviewConfig? source)
    {
        if (source is null)
        {
            return new IndependentDiffReviewConfig();
        }

        return new IndependentDiffReviewConfig
        {
            Enabled = source.Enabled,
            AdapterName = source.AdapterName,
            Model = source.Model,
            TimeoutSeconds = source.TimeoutSeconds,
            AuditTimeoutSeconds = source.AuditTimeoutSeconds,
            PollIntervalMs = source.PollIntervalMs,
            MaxDiffBytes = source.MaxDiffBytes,
            RequirePassedVerdict = source.RequirePassedVerdict,
            CancelOnTimeout = source.CancelOnTimeout,
            AutoExtendTimeoutByTask = source.AutoExtendTimeoutByTask,
            TimeoutReminderIntervalSeconds = source.TimeoutReminderIntervalSeconds
        };
    }

    private static VisualAuditConfig CloneVisualAuditConfig(VisualAuditConfig? source)
    {
        if (source is null)
        {
            return new VisualAuditConfig();
        }

        return new VisualAuditConfig
        {
            AssetPathPatterns = [.. (source.AssetPathPatterns ?? [])],
            EvidencePathPatterns = [.. (source.EvidencePathPatterns ?? [])],
            RequireVisualEvidenceInTaskStorage = source.RequireVisualEvidenceInTaskStorage,
            RubricDocPath = source.RubricDocPath,
            DisableCapAutoConvergeForVisualChanges = source.DisableCapAutoConvergeForVisualChanges
        };
    }

    private static VerifyScalePolicyConfig CloneVerifyScalePolicyConfig(VerifyScalePolicyConfig? source)
    {
        if (source is null)
        {
            return new VerifyScalePolicyConfig
            {
                TestPathPatterns = [],
                DisallowedPatterns = []
            };
        }

        return new VerifyScalePolicyConfig
        {
            Enabled = source.Enabled,
            MaxAddedTestMethods = source.MaxAddedTestMethods,
            MaxAddedTestLines = source.MaxAddedTestLines,
            MaxTotalAddedTestFiles = source.MaxTotalAddedTestFiles,
            TestPathPatterns = [.. (source.TestPathPatterns ?? [])],
            DisallowedPatterns = [.. (source.DisallowedPatterns ?? [])],
            BlockOnViolation = source.BlockOnViolation,
            EnforcementMode = source.EnforcementMode,
            AllowAgentSelfWaiver = source.AllowAgentSelfWaiver
        };
    }

    private static CodeComplexityPolicyConfig CloneCodeComplexityPolicyConfig(CodeComplexityPolicyConfig? source)
    {
        if (source is null)
        {
            return new CodeComplexityPolicyConfig
            {
                IncludePatterns = [],
                ExemptPaths = []
            };
        }

        return new CodeComplexityPolicyConfig
        {
            Enabled = source.Enabled,
            EnforcementMode = source.EnforcementMode,
            CheckMode = source.CheckMode,
            MaxCyclomaticComplexity = source.MaxCyclomaticComplexity,
            MaxNestingDepth = source.MaxNestingDepth,
            MaxConstructorParameters = source.MaxConstructorParameters,
            ExcludePositionalRecords = source.ExcludePositionalRecords,
            RequireExemptionReason = source.RequireExemptionReason,
            IncludePatterns = [.. (source.IncludePatterns ?? [])],
            ExemptPaths = [.. (source.ExemptPaths ?? [])]
        };
    }

    private sealed record CachedVerifyConfigEntry(
        string ConfigFilePath,
        DateTime ConfigWriteUtc,
        long ConfigLength,
        BoardProjectConfig DiskConfig,
        string? ExternalSmartTestPath,
        bool ExternalExists,
        DateTime ExternalWriteUtc,
        long ExternalLength,
        string? ExternalLoadError);
}
