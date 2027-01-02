using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Configuration;

public static class BoardConfigLoader
{
    internal static readonly JsonSerializerOptions SerializerOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        ReadCommentHandling = JsonCommentHandling.Skip,
        AllowTrailingCommas = true,
        Converters = { new JsonStringEnumConverter() }
    };

    public static BoardProjectConfig Load(string repositoryRoot, string? explicitConfigPath = null)
    {
        return LoadWithDiagnostics(repositoryRoot, explicitConfigPath).Config;
    }

    internal static (BoardProjectConfig Config, string? ConfigFilePath, string? ExternalSmartTestPath, string? ExternalLoadError) LoadWithDiagnostics(
        string repositoryRoot,
        string? explicitConfigPath = null)
    {
        string fullRepoRoot = Path.GetFullPath(repositoryRoot);
        string configPath = ResolveConfigFilePath(fullRepoRoot, explicitConfigPath);
        string? loadedConfigFile = File.Exists(configPath) ? configPath : null;

        BoardProjectConfig config;
        if (File.Exists(configPath))
        {
            string json = File.ReadAllText(configPath);
            config = JsonSerializer.Deserialize<BoardProjectConfig>(json, SerializerOptions) ?? new BoardProjectConfig();
            PopulateExplicitFlags(json, config);
        }
        else
        {
            config = new BoardProjectConfig();
        }

        config.RepositoryRoot = fullRepoRoot;
        if (string.IsNullOrWhiteSpace(config.RepositoryName))
        {
            config.RepositoryName = new DirectoryInfo(fullRepoRoot).Name;
        }

        if (config.MaxConcurrency < 1)
        {
            config.MaxConcurrency = 1;
        }

        config.MaxConcurrentTestRuns = Math.Clamp(
            config.MaxConcurrentTestRuns,
            BoardCoreConsts.MIN_CONCURRENT_TEST_RUNS,
            BoardCoreConsts.MAX_CONCURRENT_TEST_RUNS);

        if (config.MaxMergeRetries < 0)
        {
            config.MaxMergeRetries = 0;
        }

        if (config.MaxUpstreamConflictRetries < 0)
        {
            config.MaxUpstreamConflictRetries = 0;
        }

        if (config.WorktreePoolMaxSize < 0)
        {
            config.WorktreePoolMaxSize = BoardCoreConsts.DEFAULT_WORKTREE_POOL_MAX_SIZE;
        }

        if (config.SnapshotMaxFiles < 1)
        {
            config.SnapshotMaxFiles = 50_000;
        }

        if (config.SnapshotMaxTotalBytes < 1024)
        {
            config.SnapshotMaxTotalBytes = 512L * 1024 * 1024;
        }

        if (config.GitWorktreeMaxFiles < 1)
        {
            config.GitWorktreeMaxFiles = 100_000;
        }

        if (config.GitWorktreeMaxTotalBytes < 1024)
        {
            config.GitWorktreeMaxTotalBytes = 2L * 1024 * 1024 * 1024;
        }

        if (config.InPlaceStatIndexMaxFiles < 0)
        {
            config.InPlaceStatIndexMaxFiles = 500_000;
        }

        if (config.VerifyStepTimeoutSeconds < 0)
        {
            config.VerifyStepTimeoutSeconds = 0;
        }

        if (config.SetupCommandTimeoutSeconds < 0)
        {
            config.SetupCommandTimeoutSeconds = 0;
        }

        if (config.GitCommandTimeoutSeconds < 0)
        {
            config.GitCommandTimeoutSeconds = 0;
        }

        if (config.SvnCommandTimeoutSeconds < 0)
        {
            config.SvnCommandTimeoutSeconds = 0;
        }

        if (config.DispatchWorktreeTimeoutSeconds < 0)
        {
            config.DispatchWorktreeTimeoutSeconds = 0;
        }

        if (config.DispatchLaunchTimeoutSeconds < 0)
        {
            config.DispatchLaunchTimeoutSeconds = 0;
        }

        config.DispatchLaunchMaxRetries = Math.Clamp(
            config.DispatchLaunchMaxRetries,
            0,
            BoardCoreConsts.MAX_DISPATCH_LAUNCH_MAX_RETRIES);
        config.DispatchLaunchRetryBaseDelayMs = Math.Clamp(
            config.DispatchLaunchRetryBaseDelayMs,
            0,
            BoardCoreConsts.MAX_DISPATCH_LAUNCH_RETRY_BASE_DELAY_MS);
        config.MaxParentArbitrationRetries = Math.Clamp(
            config.MaxParentArbitrationRetries,
            0,
            BoardCoreConsts.MAX_PARENT_ARBITRATION_RETRIES);

        if (config.OrphanDispatchGraceSeconds < 0)
        {
            config.OrphanDispatchGraceSeconds = 0;
        }

        if (config.ChildIdleNudgeAfterSeconds < 0)
        {
            config.ChildIdleNudgeAfterSeconds = 90;
        }
        else if (config.ChildIdleNudgeAfterSeconds > 0 && config.ChildIdleNudgeAfterSeconds < 30)
        {
            config.ChildIdleNudgeAfterSeconds = 30;
        }

        if (config.ChildIdleEscalateAfterSeconds < 0)
        {
            config.ChildIdleEscalateAfterSeconds = 180;
        }
        else if (config.ChildIdleEscalateAfterSeconds > 0)
        {
            int minEscalate = config.ChildIdleNudgeAfterSeconds > 0
                ? config.ChildIdleNudgeAfterSeconds + 30
                : 30;
            if (config.ChildIdleEscalateAfterSeconds < minEscalate)
            {
                config.ChildIdleEscalateAfterSeconds = minEscalate;
            }
        }

        if (config.OrchestratorEventDebounceSeconds < 0)
        {
            config.OrchestratorEventDebounceSeconds = 10;
        }

        string? externalSmartTestPath = null;
        string? externalLoadError = null;
        if (config.SmartTest is null && !string.IsNullOrWhiteSpace(config.SmartTestConfigPath))
        {
            (config.SmartTest, externalSmartTestPath, externalLoadError) = TryLoadExternalSmartTestConfigWithDiagnostic(
                fullRepoRoot,
                config.SmartTestConfigPath);
        }

        if (string.IsNullOrWhiteSpace(config.BaseBranch))
        {
            config.BaseBranch = BoardCoreConsts.DEFAULT_BASE_BRANCH;
        }

        if (string.IsNullOrWhiteSpace(config.DefaultAdapter))
        {
            config.DefaultAdapter = BoardCoreConsts.DEFAULT_ADAPTER_NAME;
        }

        if (string.IsNullOrWhiteSpace(config.DefaultModel))
        {
            config.DefaultModel = BoardCoreConsts.DEFAULT_MODEL_NAME;
        }

        config.DefaultAllowedScopes = config.DefaultAllowedScopes is { Count: > 0 }
            ? AgentBoard.Core.Services.TaskGovernanceService.ValidateAndNormalizeScopePatterns(config.DefaultAllowedScopes, fullRepoRoot)
            : [];
        config.VerifyCommands ??= [];
        config.VerifyPresets ??= new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase);
        config.VerifyPresetCovers ??= new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase);
        config.StepLabelRules ??= [];
        config.NonCodeDocPatterns ??= [];
        config.IndependentDiffReview ??= new IndependentDiffReviewConfig();
        if (config.IndependentDiffReview.TimeoutReminderIntervalSeconds < 0)
        {
            config.IndependentDiffReview.TimeoutReminderIntervalSeconds = 0;
        }
        config.VisualAudit ??= new VisualAuditConfig();
        config.VisualAudit.AssetPathPatterns ??= [];
        config.VisualAudit.EvidencePathPatterns ??= [];
        config.VerifyScalePolicy ??= new VerifyScalePolicyConfig();
        config.VerifyScalePolicy.TestPathPatterns ??= [];
        config.VerifyScalePolicy.DisallowedPatterns ??= [];
        config.CodeComplexityPolicy ??= new CodeComplexityPolicyConfig();
        config.CodeComplexityPolicy.IncludePatterns ??= [];
        config.CodeComplexityPolicy.ExemptPaths ??= [];
        if (config.CodeComplexityPolicy.MaxCyclomaticComplexity < 0)
        {
            config.CodeComplexityPolicy.MaxCyclomaticComplexity = CodeComplexityPolicyConfig.DEFAULT_MAX_CYCLOMATIC_COMPLEXITY;
        }
        if (config.CodeComplexityPolicy.MaxNestingDepth < 0)
        {
            config.CodeComplexityPolicy.MaxNestingDepth = CodeComplexityPolicyConfig.DEFAULT_MAX_NESTING_DEPTH;
        }
        if (config.CodeComplexityPolicy.MaxConstructorParameters < 0)
        {
            config.CodeComplexityPolicy.MaxConstructorParameters = CodeComplexityPolicyConfig.DEFAULT_MAX_CONSTRUCTOR_PARAMETERS;
        }
        config.ConfigDiagnostics = [];
        DetectVerifyScalePolicyConflict(config);
        config.GuardedTestAutoExpandPatterns ??= [];
        config.ScopeExemptPatterns ??= [];
        if (config.EvidenceBackedTestRepairMaxFiles < 1)
        {
            config.EvidenceBackedTestRepairMaxFiles = 5;
        }
        if (config.EvidenceBackedTestRepairMaxChangedLinesPerFile < 1)
        {
            config.EvidenceBackedTestRepairMaxChangedLinesPerFile = 120;
        }
        if (config.TestLogRetentionDays <= 0)
        {
            config.TestLogRetentionDays = BoardCoreConsts.DEFAULT_TEST_LOG_RETENTION_DAYS;
        }
        if (config.TestLogMaxTotalMb <= 0)
        {
            config.TestLogMaxTotalMb = BoardCoreConsts.DEFAULT_TEST_LOG_MAX_TOTAL_MB;
        }

        return (config, loadedConfigFile, externalSmartTestPath, externalLoadError);
    }

    internal static string ResolveConfigFilePath(string fullRepoRoot, string? explicitConfigPath)
    {
        if (!string.IsNullOrWhiteSpace(explicitConfigPath))
        {
            return Path.GetFullPath(explicitConfigPath);
        }

        string primaryPath = Path.Combine(fullRepoRoot, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME);
        if (File.Exists(primaryPath))
        {
            return primaryPath;
        }

        string alternatePath = Path.Combine(fullRepoRoot, BoardCoreConsts.ALT_CONFIG_FILE_NAME);
        return File.Exists(alternatePath) ? alternatePath : primaryPath;
    }

    internal static (SmartTestConfig? Config, string? ResolvedPath, string? ErrorMessage) TryLoadExternalSmartTestConfigWithDiagnostic(
        string repoRoot,
        string rawRelativePath)
    {
        string trimmed = rawRelativePath.Trim();
        if (Path.IsPathRooted(trimmed))
        {
            return (null, trimmed, $"smartTestConfigPath 必须为仓库内相对路径，当前为绝对路径：{trimmed}");
        }

        string fullRoot = Path.GetFullPath(repoRoot);
        string rootPrefix = fullRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            + Path.DirectorySeparatorChar;
        string candidate = Path.GetFullPath(Path.Combine(fullRoot, trimmed));
        if (!candidate.StartsWith(rootPrefix, OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal))
        {
            return (null, candidate, $"smartTestConfigPath 超出仓库根目录边界：{trimmed}");
        }

        if (!File.Exists(candidate))
        {
            return (null, candidate, $"smartTestConfigPath 指定的文件不存在：{trimmed}");
        }

        try
        {
            string json = File.ReadAllText(candidate);
            SmartTestConfig? parsed = JsonSerializer.Deserialize<SmartTestConfig>(json, SerializerOptions);
            return parsed is null
                ? (null, candidate, $"smartTestConfigPath 反序列化为空对象：{trimmed}")
                : (parsed, candidate, null);
        }
        catch (Exception ex)
        {
            return (null, candidate, $"smartTestConfigPath 解析失败（{trimmed}）：{ex.Message}");
        }
    }

    private static void PopulateExplicitFlags(string rawJson, BoardProjectConfig config)
    {
        try
        {
            using JsonDocument doc = JsonDocument.Parse(rawJson, new JsonDocumentOptions
            {
                CommentHandling = JsonCommentHandling.Skip,
                AllowTrailingCommas = true
            });
            if (doc.RootElement.ValueKind != JsonValueKind.Object)
            {
                return;
            }

            foreach (JsonProperty prop in doc.RootElement.EnumerateObject())
            {
                if (prop.Value.ValueKind == JsonValueKind.Null)
                {
                    continue;
                }

                if (prop.Value.ValueKind == JsonValueKind.String && string.IsNullOrWhiteSpace(prop.Value.GetString()))
                {
                    continue;
                }

                if (string.Equals(prop.Name, "dataDirectory", StringComparison.OrdinalIgnoreCase))
                {
                    config.HasExplicitDataDirectory = true;
                }
                else if (string.Equals(prop.Name, "worktreeRoot", StringComparison.OrdinalIgnoreCase))
                {
                    config.HasExplicitWorktreeRoot = true;
                }
                else if (string.Equals(prop.Name, "defaultAdapter", StringComparison.OrdinalIgnoreCase))
                {
                    config.HasExplicitDefaultAdapter = true;
                    config.ProjectFileDefaultAdapter = prop.Value.ValueKind == JsonValueKind.String
                        ? prop.Value.GetString()?.Trim()
                        : null;
                }
                else if (string.Equals(prop.Name, "defaultModel", StringComparison.OrdinalIgnoreCase))
                {
                    config.HasExplicitDefaultModel = true;
                    config.ProjectFileDefaultModel = prop.Value.ValueKind == JsonValueKind.String
                        ? prop.Value.GetString()?.Trim()
                        : null;
                }
                else if (string.Equals(prop.Name, "baseBranch", StringComparison.OrdinalIgnoreCase))
                {
                    config.HasExplicitBaseBranch = true;
                }
                else if (string.Equals(prop.Name, "vcsKind", StringComparison.OrdinalIgnoreCase))
                {
                    config.HasExplicitVcsKind = true;
                }
                else if (string.Equals(prop.Name, "scopeEnforcement", StringComparison.OrdinalIgnoreCase))
                {
                    config.HasExplicitScopeEnforcement = true;
                }
                else if (string.Equals(prop.Name, "reviewPolicy", StringComparison.OrdinalIgnoreCase))
                {
                    config.HasExplicitReviewPolicy = true;
                }
                else if (string.Equals(prop.Name, "workflowDraftApprovalPolicy", StringComparison.OrdinalIgnoreCase))
                {
                    config.HasExplicitWorkflowDraftApprovalPolicy = true;
                }
                else if (string.Equals(prop.Name, "allowAgentSelfExpandScope", StringComparison.OrdinalIgnoreCase))
                {
                    config.HasExplicitAllowAgentSelfExpandScope = true;
                }
                else if (string.Equals(prop.Name, "defaultAllowedScopes", StringComparison.OrdinalIgnoreCase))
                {
                    config.HasExplicitDefaultAllowedScopes = true;
                }
                else if (string.Equals(prop.Name, "workspaceIsolationMode", StringComparison.OrdinalIgnoreCase))
                {
                    config.HasExplicitWorkspaceIsolationMode = true;
                }
                else if (string.Equals(prop.Name, "requireParentAuditRound", StringComparison.OrdinalIgnoreCase))
                {
                    config.HasExplicitRequireParentAuditRound = true;
                }
                else if (string.Equals(prop.Name, "verifyScalePolicy", StringComparison.OrdinalIgnoreCase) &&
                         prop.Value.ValueKind == JsonValueKind.Object)
                {
                    foreach (JsonProperty scaleProp in prop.Value.EnumerateObject())
                    {
                        if (scaleProp.Value.ValueKind == JsonValueKind.Null)
                        {
                            continue;
                        }

                        if (string.Equals(scaleProp.Name, "enforcementMode", StringComparison.OrdinalIgnoreCase))
                        {
                            if (scaleProp.Value.ValueKind != JsonValueKind.String || !string.IsNullOrWhiteSpace(scaleProp.Value.GetString()))
                            {
                                config.HasExplicitVerifyScaleEnforcementMode = true;
                            }
                        }
                        else if (string.Equals(scaleProp.Name, "blockOnViolation", StringComparison.OrdinalIgnoreCase))
                        {
                            config.HasExplicitVerifyScaleBlockOnViolation = true;
                        }
                    }
                }
            }
        }
        catch
        {
            // 忽略解析显式字段时的异常，按默认值回退。
        }
    }

    private static void DetectVerifyScalePolicyConflict(BoardProjectConfig config)
    {
        VerifyScalePolicyConfig policy = config.VerifyScalePolicy;
        if (policy.EnforcementMode is not { } mode)
        {
            return;
        }

        bool strictWithBlockFalse = mode == Enum_GuardEnforcementMode.Strict && !policy.BlockOnViolation;
        bool explicitAdvisoryWithBlockTrue =
            config.HasExplicitVerifyScaleBlockOnViolation &&
            mode == Enum_GuardEnforcementMode.Advisory &&
            policy.BlockOnViolation;

        if (!strictWithBlockFalse && !explicitAdvisoryWithBlockTrue)
        {
            return;
        }

        config.ConfigDiagnostics.Add(new TestDiagnosticItem
        {
            Code = "VERIFY_SCALE_POLICY_CONFLICT",
            Severity = "Warning",
            Title = "verifyScalePolicy 配置存在冲突（已以 enforcementMode 为准）",
            Message = $"verifyScalePolicy 同时配置了 enforcementMode={mode} 与 blockOnViolation={policy.BlockOnViolation}，两者语义矛盾；已优先以 enforcementMode={mode} 生效。",
            Suggestion = "建议移除旧字段 blockOnViolation，仅保留 enforcementMode（Strict 或 Advisory）。"
        });
    }
}
