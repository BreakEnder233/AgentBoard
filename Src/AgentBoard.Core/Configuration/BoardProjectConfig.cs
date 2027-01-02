using System.Text.Json.Serialization;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Configuration;

public sealed class BoardProjectConfig
{
    public string RepositoryName { get; set; } = string.Empty;
    public string RepositoryRoot { get; set; } = string.Empty;
    [JsonIgnore]
    public string RepositoryId { get; set; } = string.Empty;
    [JsonIgnore]
    public bool HasExplicitBaseBranch { get; set; }
    [JsonIgnore]
    public bool HasExplicitDataDirectory { get; set; }
    [JsonIgnore]
    public bool HasExplicitWorktreeRoot { get; set; }
    [JsonIgnore]
    public bool HasExplicitDefaultAdapter { get; set; }
    [JsonIgnore]
    public bool HasExplicitDefaultModel { get; set; }
    [JsonIgnore]
    public string? ProjectFileDefaultAdapter { get; set; }
    [JsonIgnore]
    public string? ProjectFileDefaultModel { get; set; }
    [JsonIgnore]
    public string? RepoOverrideDefaultAdapter { get; set; }
    [JsonIgnore]
    public string? RepoOverrideDefaultModel { get; set; }
    [JsonIgnore]
    public Enum_ScopeEnforcementMode? RepoOverrideScopeEnforcement { get; set; }
    [JsonIgnore]
    public Enum_ReviewPolicy? RepoOverrideReviewPolicy { get; set; }
    [JsonIgnore]
    public Enum_WorkflowDraftApprovalPolicy? RepoOverrideWorkflowDraftApprovalPolicy { get; set; }
    [JsonIgnore]
    public bool? RepoOverrideAllowAgentSelfExpandScope { get; set; }
    [JsonIgnore]
    public bool? RepoOverrideRequireParentAuditRound { get; set; }
    [JsonIgnore]
    public bool? RepoOverrideRequireWalkthrough { get; set; }
    [JsonIgnore]
    public bool HasExplicitVcsKind { get; set; }
    [JsonIgnore]
    public bool HasExplicitScopeEnforcement { get; set; }
    [JsonIgnore]
    public bool HasExplicitReviewPolicy { get; set; }
    [JsonIgnore]
    public bool HasExplicitWorkflowDraftApprovalPolicy { get; set; }
    [JsonIgnore]
    public bool HasExplicitAllowAgentSelfExpandScope { get; set; }
    [JsonIgnore]
    public bool HasExplicitDefaultAllowedScopes { get; set; }
    [JsonIgnore]
    public bool HasExplicitWorkspaceIsolationMode { get; set; }
    [JsonIgnore]
    public bool HasExplicitRequireParentAuditRound { get; set; }
    [JsonIgnore]
    public bool HasExplicitVerifyScaleEnforcementMode { get; set; }
    [JsonIgnore]
    public bool HasExplicitVerifyScaleBlockOnViolation { get; set; }
    [JsonIgnore]
    public List<TestDiagnosticItem> ConfigDiagnostics { get; set; } = [];
    public string BaseBranch { get; set; } = BoardCoreConsts.DEFAULT_BASE_BRANCH;
    public string RemoteName { get; set; } = BoardCoreConsts.DEFAULT_REMOTE_NAME;
    public Enum_VcsKind VcsKind { get; set; } = Enum_VcsKind.Auto;
    public Enum_ScopeEnforcementMode ScopeEnforcement { get; set; } = Enum_ScopeEnforcementMode.EnforceWhenDeclared;
    public bool AllowAgentSelfExpandScope { get; set; } = false;
    public bool AllowGuardedTestAutoExpand { get; set; } = false;
    public bool EnableEvidenceBackedTestRepair { get; set; } = true;
    public int EvidenceBackedTestRepairMaxFiles { get; set; } = 5;
    public int EvidenceBackedTestRepairMaxChangedLinesPerFile { get; set; } = 120;
    public List<string> GuardedTestAutoExpandPatterns { get; set; } =
    [
        "Tests/**",
        "**/*Tests.cs",
        "**/*Test.cs",
        "**/*.test.*",
        "**/*.spec.*"
    ];
    public bool EnableFastScopeArbiter { get; set; } = false;
    public int FastScopeArbiterTimeoutSeconds { get; set; } = 90;
    public Enum_ReviewPolicy ReviewPolicy { get; set; } = Enum_ReviewPolicy.Agent;
    public Enum_WorkflowDraftApprovalPolicy WorkflowDraftApprovalPolicy { get; set; } = Enum_WorkflowDraftApprovalPolicy.AutoPromote;
    public List<string> DefaultAllowedScopes { get; set; } = [];
    public bool BlockPushOnAutoMergedByteDrift { get; set; } = false;
    public List<string> ScopeExemptPatterns { get; set; } = [];
    public List<string> VcsIgnorePatterns { get; set; } = [];
    public int SnapshotMaxFiles { get; set; } = 50_000;
    public long SnapshotMaxTotalBytes { get; set; } = 512L * 1024 * 1024;
    public Enum_WorkspaceIsolationMode WorkspaceIsolationMode { get; set; } = Enum_WorkspaceIsolationMode.Auto;
    public int GitWorktreeMaxFiles { get; set; } = 100_000;
    public long GitWorktreeMaxTotalBytes { get; set; } = 2L * 1024 * 1024 * 1024;
    public int InPlaceStatIndexMaxFiles { get; set; } = 500_000;
    public bool SvnInPlaceEnableFullStatIndex { get; set; } = false;
    public int VerifyStepTimeoutSeconds { get; set; } = 0;
    public int SetupCommandTimeoutSeconds { get; set; } = 0;
    public int GitCommandTimeoutSeconds { get; set; } = 0;
    public int SvnCommandTimeoutSeconds { get; set; } = 0;
    public bool SvnAutoCommit { get; set; } = false;
    public bool AutoStageInScopeChangesOnVerifyOrSubmit { get; set; } = true;
    public bool EnableWorkspaceGitHookGuards { get; set; } = true;
    /// <summary>
    /// 是否在 PlanOnly 叶子工单派发时附加 <c>InteractiveCli</c> 只读提示词前缀与元数据标签。
    /// 默认为 <c>false</c>：全部 5 大内置 Harness 会话统一以 full-access / 可自动执行模式启动，
    /// 服务端在提交方案（<c>plan submit</c>）前无条件执行 6-VCS 工作区零篡改强校验；
    /// 设为 <c>true</c> 时附加显式只读提示词约束与只读元数据标签（不切换为阻塞权限弹窗的 Harness 只读/规划沙箱）。
    /// </summary>
    public bool EnforceReadOnlyInPlanOnly { get; set; } = false;
    public bool EnableTestProfiling { get; set; } = true;
    public bool AutoDetectSmartTestWhenUnconfigured { get; set; } = true;
    public bool VerifyFailFastInBatch { get; set; } = true;
    public VerifyScalePolicyConfig VerifyScalePolicy { get; set; } = new();
    public CodeComplexityPolicyConfig CodeComplexityPolicy { get; set; } = new();
    public SmartTestConfig? SmartTest { get; set; }
    public string? SmartTestConfigPath { get; set; }
    public List<StepLabelRule> StepLabelRules { get; set; } = [];
    public List<string> NonCodeDocPatterns { get; set; } = [];
    public List<string> SharedHighCouplingPaths { get; set; } = [];
    public bool AutoPush { get; set; } = true;
    public bool AutoMergeByDefault { get; set; } = true;
    public int MaxConcurrency { get; set; } = BoardCoreConsts.DEFAULT_MAX_CONCURRENCY;
    public int MaxConcurrentTestRuns { get; set; } = BoardCoreConsts.DEFAULT_MAX_CONCURRENT_TEST_RUNS;
    public int TestMaxCpuCores { get; set; } = BoardCoreConsts.DEFAULT_TEST_MAX_CPU_CORES;
    public bool TestUseBelowNormalPriority { get; set; } = false;
    public int MaxMergeRetries { get; set; } = BoardCoreConsts.DEFAULT_MAX_MERGE_RETRIES;
    public int MaxUpstreamConflictRetries { get; set; } = BoardCoreConsts.DEFAULT_MAX_UPSTREAM_CONFLICT_RETRIES;
    public int MaxAutoRebaseOnPushRejected { get; set; } = 4;
    public int MaxTransientDispatchRetries { get; set; } = 2;
    public int MaxTransientPushRetries { get; set; } = 3;

    public int ResolveTransientDispatchMaxRetries()
    {
        int configured = MaxTransientDispatchRetries != BoardCoreConsts.DEFAULT_DISPATCH_LAUNCH_MAX_RETRIES
            ? MaxTransientDispatchRetries
            : DispatchLaunchMaxRetries;
        return Math.Clamp(configured, 0, BoardCoreConsts.MAX_DISPATCH_LAUNCH_MAX_RETRIES);
    }
    public int MaxArbitrationTurnsPerSession { get; set; } = 6;
    public int ArbitrationBurstCooldownSeconds { get; set; } = 15;
    public int ChildIdleNudgeAfterSeconds { get; set; } = 90;
    public int ChildIdleEscalateAfterSeconds { get; set; } = 180;
    public int OrchestratorEventDebounceSeconds { get; set; } = 10;
    public int MaxSubtaskDepth { get; set; } = BoardCoreConsts.MAX_SUBTASK_DEPTH;
    public int MaxSubtasksPerParent { get; set; } = BoardCoreConsts.MAX_SUBTASKS_PER_PARENT;
    public int DefaultWaitTimeoutSeconds { get; set; } = BoardCoreConsts.DEFAULT_WAIT_TIMEOUT_SECONDS;
    public int MaxWaitTimeoutSeconds { get; set; } = BoardCoreConsts.MAX_WAIT_TIMEOUT_SECONDS;
    public int StaleSessionIdleSeconds { get; set; } = BoardCoreConsts.DEFAULT_STALE_SESSION_IDLE_SECONDS;
    public int DispatchWorktreeTimeoutSeconds { get; set; } = BoardCoreConsts.DEFAULT_DISPATCH_WORKTREE_TIMEOUT_SECONDS;
    public int DispatchLaunchTimeoutSeconds { get; set; } = BoardCoreConsts.DEFAULT_DISPATCH_LAUNCH_TIMEOUT_SECONDS;
    public int DispatchLaunchMaxRetries { get; set; } = BoardCoreConsts.DEFAULT_DISPATCH_LAUNCH_MAX_RETRIES;
    public int DispatchLaunchRetryBaseDelayMs { get; set; } = BoardCoreConsts.DEFAULT_DISPATCH_LAUNCH_RETRY_BASE_DELAY_MS;
    public int MaxParentArbitrationRetries { get; set; } = BoardCoreConsts.DEFAULT_MAX_PARENT_ARBITRATION_RETRIES;
    public int OrphanDispatchGraceSeconds { get; set; } = BoardCoreConsts.DEFAULT_ORPHAN_DISPATCH_GRACE_SECONDS;
    public int MergeRetryOriginalSessionGraceSeconds { get; set; } = BoardCoreConsts.DEFAULT_MERGE_RETRY_ORIGINAL_SESSION_GRACE_SECONDS;
    public int MergeRetryOriginalSessionIdleConfirmSeconds { get; set; } = BoardCoreConsts.DEFAULT_MERGE_RETRY_ORIGINAL_SESSION_IDLE_CONFIRM_SECONDS;
    public int MergeRetryOriginalSessionMaxWaitSeconds { get; set; } = BoardCoreConsts.DEFAULT_MERGE_RETRY_ORIGINAL_SESSION_MAX_WAIT_SECONDS;
    public bool AutoLaunchFixSessionOnMergeFallback { get; set; } = true;
    public bool PreferFreshFixSessionOnMergeFailure { get; set; } = true;
    public bool RequireWaitMergeAfterSubmit { get; set; } = false;
    public bool RequireTestBeforeSubmit { get; set; } = false;
    public bool EnableAsyncSubmitVerification { get; set; } = false;
    public bool RequireWalkthroughByDefault { get; set; } = false;
    public bool AllowInlineSelfReviewOnSubmit { get; set; } = true;
    public bool RequireParentAuditRound { get; set; } = true;
    public int MaxParentAuditRounds { get; set; } = 3;
    public bool ParentAuditAutoConvergeAtCap { get; set; } = true;
    public IndependentDiffReviewConfig IndependentDiffReview { get; set; } = new();
    public VisualAuditConfig VisualAudit { get; set; } = new();
    public int ContextHydrationMaxTotalBytes { get; set; } = BoardCoreConsts.DEFAULT_CONTEXT_HYDRATION_MAX_TOTAL_BYTES;
    public int ContextHydrationMaxSnippetBytes { get; set; } = BoardCoreConsts.DEFAULT_CONTEXT_HYDRATION_MAX_SNIPPET_BYTES;
    public int ContextHydrationMaxRefs { get; set; } = BoardCoreConsts.DEFAULT_CONTEXT_HYDRATION_MAX_REFS;
    public int ParentSharedContextMaxInlineBytes { get; set; } = BoardCoreConsts.DEFAULT_PARENT_SHARED_CONTEXT_MAX_INLINE_BYTES;
    public string LogMinLevel { get; set; } = BoardCoreConsts.DEFAULT_LOG_MIN_LEVEL;
    public int LogRetentionDays { get; set; } = BoardCoreConsts.DEFAULT_LOG_RETENTION_DAYS;
    public int LogMaxFileSizeMb { get; set; } = BoardCoreConsts.DEFAULT_LOG_MAX_FILE_SIZE_MB;
    public int TestLogRetentionDays { get; set; } = BoardCoreConsts.DEFAULT_TEST_LOG_RETENTION_DAYS;
    public int TestLogMaxTotalMb { get; set; } = BoardCoreConsts.DEFAULT_TEST_LOG_MAX_TOTAL_MB;
    public string WorktreeRoot { get; set; } = BoardCoreConsts.DEFAULT_WORKTREE_ROOT_RELATIVE;
    public int WorktreePoolMaxSize { get; set; } = BoardCoreConsts.DEFAULT_WORKTREE_POOL_MAX_SIZE;
    public string DataDirectory { get; set; } = BoardCoreConsts.DEFAULT_DATA_RELATIVE_DIR;
    public string DefaultAdapter { get; set; } = BoardCoreConsts.DEFAULT_ADAPTER_NAME;
    public string DefaultModel { get; set; } = BoardCoreConsts.DEFAULT_MODEL_NAME;
    public string? DefaultWorkflowId { get; set; }
    private Dictionary<string, string>? _defaultWorkflowInputs;
    public Dictionary<string, string>? DefaultWorkflowInputs
    {
        get => _defaultWorkflowInputs;
        set => _defaultWorkflowInputs = value is { Count: > 0 }
            ? new Dictionary<string, string>(value, StringComparer.Ordinal)
            : null;
    }
    [JsonIgnore]
    public UserModelTiersConfig UserModelTiers { get; set; } = new();
    public string DefaultTestTarget { get; set; } = string.Empty;
    public List<string> SetupCommands { get; set; } = [];
    public List<string> VerifyCommands { get; set; } = [];
    public Dictionary<string, List<string>> VerifyPresets { get; set; } = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, List<string>> VerifyPresetCovers { get; set; } = new(StringComparer.OrdinalIgnoreCase);
    private Dictionary<string, WorkflowCheckPresetConfig> _checkPresets = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, WorkflowCheckPresetConfig> CheckPresets
    {
        get => _checkPresets;
        set => _checkPresets = value is null
            ? new Dictionary<string, WorkflowCheckPresetConfig>(StringComparer.OrdinalIgnoreCase)
            : new Dictionary<string, WorkflowCheckPresetConfig>(value, StringComparer.OrdinalIgnoreCase);
    }
    public List<WorkflowPolicyRule> WorkflowPolicies { get; set; } = [];
    public Dictionary<string, List<ConfiguredModelOption>> AdapterModels { get; set; } = new(StringComparer.OrdinalIgnoreCase);

    public string ResolveWorktreeRootPath()
    {
        if (Path.IsPathRooted(WorktreeRoot))
        {
            return Path.GetFullPath(WorktreeRoot);
        }

        string safeName = string.IsNullOrWhiteSpace(RepositoryName)
            ? new DirectoryInfo(RepositoryRoot).Name
            : RepositoryName;
        string combined = Path.Combine(RepositoryRoot, WorktreeRoot, safeName);
        return Path.GetFullPath(combined);
    }

    public string ResolveDataDirectoryPath()
    {
        string baseDataDir = Path.IsPathRooted(DataDirectory)
            ? DataDirectory
            : Path.Combine(RepositoryRoot, DataDirectory);
        string fullDir = Path.GetFullPath(baseDataDir);
        Directory.CreateDirectory(fullDir);
        return fullDir;
    }

    public string ResolveDatabasePath()
    {
        return Path.Combine(ResolveDataDirectoryPath(), BoardCoreConsts.DEFAULT_DATABASE_FILE_NAME);
    }

    public string ResolveAttachmentsRootPath()
    {
        string fullDir = Path.GetFullPath(Path.Combine(ResolveDataDirectoryPath(), AttachmentConsts.DEFAULT_ATTACHMENTS_SUBDIR));
        Directory.CreateDirectory(fullDir);
        return fullDir;
    }

    public string ResolveTaskStorageRootPath()
    {
        string fullDir = Path.GetFullPath(Path.Combine(ResolveDataDirectoryPath(), AttachmentConsts.DEFAULT_TASK_STORAGE_SUBDIR));
        Directory.CreateDirectory(fullDir);
        return fullDir;
    }

    public string ResolveTaskStoragePath(long taskId)
    {
        if (taskId <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(taskId), "工单编号必须大于 0。");
        }

        string fullDir = Path.GetFullPath(Path.Combine(
            ResolveTaskStorageRootPath(),
            $"{AttachmentConsts.TASK_STORAGE_FOLDER_PREFIX}{taskId}"));
        Directory.CreateDirectory(fullDir);
        return fullDir;
    }

    public string ResolveLogsRootPath()
    {
        string fullDir = Path.GetFullPath(Path.Combine(ResolveDataDirectoryPath(), BoardCoreConsts.DEFAULT_LOGS_SUBDIR));
        Directory.CreateDirectory(fullDir);
        return fullDir;
    }

    public string ResolveTestLogsRootPath()
    {
        string fullDir = Path.GetFullPath(Path.Combine(ResolveDataDirectoryPath(), BoardCoreConsts.DEFAULT_TEST_LOG_SUBDIR));
        Directory.CreateDirectory(fullDir);
        return fullDir;
    }

    public string ResolveTestReportsRootPath()
    {
        string fullDir = Path.GetFullPath(Path.Combine(ResolveDataDirectoryPath(), BoardCoreConsts.DEFAULT_TEST_REPORTS_SUBDIR));
        Directory.CreateDirectory(fullDir);
        return fullDir;
    }

    public BoardProjectConfig CloneShallow() => (BoardProjectConfig)MemberwiseClone();

    public bool TryGetCheckPreset(string? presetName, out WorkflowCheckPresetConfig? preset)
    {
        if (string.IsNullOrWhiteSpace(presetName))
        {
            preset = null;
            return false;
        }

        return _checkPresets.TryGetValue(presetName.Trim(), out preset) && preset is not null;
    }

    public IReadOnlyList<string> ResolveVerifyCommands(string? verifyPreset)
    {
        if (string.Equals(verifyPreset, BoardCoreConsts.VERIFY_PRESET_SKIP, StringComparison.OrdinalIgnoreCase))
        {
            return [];
        }

        if (!string.IsNullOrWhiteSpace(verifyPreset) &&
            !string.Equals(verifyPreset, BoardCoreConsts.VERIFY_PRESET_DEFAULT, StringComparison.OrdinalIgnoreCase) &&
            VerifyPresets.TryGetValue(verifyPreset, out List<string>? presetCommands))
        {
            return presetCommands;
        }

        return VerifyCommands;
    }

    /// <summary>
    /// 判断已通过验证的预设（<paramref name="verifiedPreset"/>）是否完全覆盖目标预设（<paramref name="requiredPreset"/>）。
    /// 支持同名相等、显式 <see cref="VerifyPresetCovers"/> 映射，以及命令集与全量智能测试令牌包含关系推导。
    /// </summary>
    public bool DoesVerifyPresetCover(string? verifiedPreset, string? requiredPreset)
    {
        string verifiedNorm = NormalizePresetName(verifiedPreset);
        string requiredNorm = NormalizePresetName(requiredPreset);

        if (string.Equals(verifiedNorm, requiredNorm, StringComparison.OrdinalIgnoreCase) ||
            string.Equals(requiredNorm, BoardCoreConsts.VERIFY_PRESET_SKIP, StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        if (string.Equals(verifiedNorm, BoardCoreConsts.VERIFY_PRESET_SKIP, StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        if (VerifyPresetCovers.TryGetValue(verifiedNorm, out List<string>? explicitCovers) &&
            explicitCovers.Any(p => string.Equals(NormalizePresetName(p), requiredNorm, StringComparison.OrdinalIgnoreCase)))
        {
            return true;
        }

        // 未在 VerifyPresets 中显式定义的非 default 预设名不得静默回退到 VerifyCommands 来充当/匹配其他预设。
        bool verifiedIsKnown = string.Equals(verifiedNorm, BoardCoreConsts.VERIFY_PRESET_DEFAULT, StringComparison.OrdinalIgnoreCase)
            || VerifyPresets.ContainsKey(verifiedNorm);
        bool requiredIsKnown = string.Equals(requiredNorm, BoardCoreConsts.VERIFY_PRESET_DEFAULT, StringComparison.OrdinalIgnoreCase)
            || VerifyPresets.ContainsKey(requiredNorm);
        if (!verifiedIsKnown || !requiredIsKnown)
        {
            return false;
        }

        List<string> requiredCommands = ResolveVerifyCommands(requiredNorm)
            .Select(c => c.Trim())
            .Where(c => !string.IsNullOrWhiteSpace(c))
            .ToList();
        if (requiredCommands.Count == 0)
        {
            return false;
        }

        List<string> verifiedCommands = ResolveVerifyCommands(verifiedNorm)
            .Select(c => c.Trim())
            .Where(c => !string.IsNullOrWhiteSpace(c))
            .ToList();
        if (verifiedCommands.Count == 0)
        {
            return false;
        }

        bool verifiedHasFullSmartToken = verifiedCommands.Any(IsFullSmartToken);
        bool verifiedHasAnySmartToken = verifiedHasFullSmartToken || verifiedCommands.Any(IsSmartToken);

        foreach (string req in requiredCommands)
        {
            if (verifiedCommands.Any(v => string.Equals(v, req, StringComparison.OrdinalIgnoreCase)))
            {
                continue;
            }

            if (IsSmartToken(req))
            {
                bool reqIsFull = IsFullSmartToken(req);
                if (reqIsFull ? verifiedHasFullSmartToken : verifiedHasAnySmartToken)
                {
                    continue;
                }
            }

            return false;
        }

        return true;
    }

    private static string NormalizePresetName(string? preset) =>
        string.IsNullOrWhiteSpace(preset) ? BoardCoreConsts.VERIFY_PRESET_DEFAULT : preset.Trim();

    private static bool IsSmartToken(string command) =>
        string.Equals(command, "@smart-test", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(command, "@smart-test:full", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(command, "@smart-dotnet-test", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(command, "@smart-dotnet-test:full", StringComparison.OrdinalIgnoreCase);

    private static bool IsFullSmartToken(string command) =>
        string.Equals(command, "@smart-test:full", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(command, "@smart-dotnet-test:full", StringComparison.OrdinalIgnoreCase);
}

public sealed class IndependentDiffReviewConfig
{
    public bool Enabled { get; set; } = false;
    public string? AdapterName { get; set; }
    public string? Model { get; set; } = "flash";
    public int TimeoutSeconds { get; set; } = 180;
    public int AuditTimeoutSeconds { get; set; } = 300;
    public int PollIntervalMs { get; set; } = 1000;
    public int MaxDiffBytes { get; set; } = 64 * 1024;
    public bool RequirePassedVerdict { get; set; } = true;

    /// <summary>
    /// 超过软超时阈值后是否强制截断/中止审查与审计会话。
    /// 默认 <c>false</c>：不截断审查会话，仅向开单会话发送超时提醒并继续等待审查自然完成；
    /// 显式设为 <c>true</c> 时保留到达超时即强杀并返回 TIMEOUT 错误的旧行为。
    /// </summary>
    public bool CancelOnTimeout { get; set; } = false;

    /// <summary>
    /// 未显式设置工单级 <c>ReviewTimeoutSeconds</c> 时，是否根据工单改动文件数、Diff 体积、子单数与视觉资产特征自动延长软超时阈值。
    /// 默认 <c>true</c>。
    /// </summary>
    public bool AutoExtendTimeoutByTask { get; set; } = true;

    /// <summary>
    /// 不截断模式下，首次提醒后是否按固定秒数周期续发提醒（0 表示每跨越当前阈值仅通知一次，不重复刷屏）。
    /// </summary>
    public int TimeoutReminderIntervalSeconds { get; set; } = 0;
}

/// <summary>
/// 视觉/渲染资产独立审查与父单审计护栏配置：
/// 命中视觉资产路径改动时，在独立 Diff 审查与父单独立审计中自动注入工单存储区渲染图证据与评审宪章，
/// 并支持按策略强制拦截缺失视觉证据的交付及禁用终轮自动收敛放水。
/// </summary>
public sealed class VisualAuditConfig
{
    public List<string> AssetPathPatterns { get; set; } =
    [
        "**/*.glb",
        "**/*.gltf",
        "**/*.fbx",
        "**/*.obj",
        "**/*.png",
        "**/*.jpg",
        "**/*.jpeg",
        "**/*.webp",
        "**/*.gdshader",
        "**/*.shader",
        "**/*.hlsl",
        "**/*.glsl",
        "**/*.wgsl",
        "**/*.tscn",
        "**/*.tres"
    ];

    public List<string> EvidencePathPatterns { get; set; } =
    [
        "**/*.png",
        "**/*.jpg",
        "**/*.jpeg",
        "**/*.webp"
    ];

    /// <summary>
    /// 命中视觉资产改动但工单（及子单）存储区未上传任何渲染图/对比图证据时，是否在服务端直接拦截并提示补传。
    /// </summary>
    public bool RequireVisualEvidenceInTaskStorage { get; set; } = false;

    /// <summary>
    /// 可选视觉验收宪章/规范文档的仓库内相对路径（例如 docs/art-direction/visual-qa-rubric.md）。
    /// </summary>
    public string? RubricDocPath { get; set; }

    /// <summary>
    /// 命中视觉资产改动时，是否自动禁用父单审计终轮自动收敛（即使全局 ParentAuditAutoConvergeAtCap=true，视觉单终轮也严格熔断升级人工）。
    /// </summary>
    public bool DisableCapAutoConvergeForVisualChanges { get; set; } = true;
}

public sealed class VerifyScalePolicyConfig
{
    public bool Enabled { get; set; } = false;
    public int MaxAddedTestMethods { get; set; } = 40;
    public int MaxAddedTestLines { get; set; } = 800;
    public int MaxTotalAddedTestFiles { get; set; } = 10;
    public List<string> TestPathPatterns { get; set; } =
    [
        "Tests/**",
        "**/*Tests.cs",
        "**/*Test.cs",
        "**/*.test.*",
        "**/*.spec.*"
    ];
    public List<string> DisallowedPatterns { get; set; } = [];
    public bool BlockOnViolation { get; set; } = true;
    public Enum_GuardEnforcementMode? EnforcementMode { get; set; }
    public bool AllowAgentSelfWaiver { get; set; } = false;

    [JsonIgnore]
    public Enum_GuardEnforcementMode EffectiveEnforcementMode =>
        EnforcementMode ?? (BlockOnViolation ? Enum_GuardEnforcementMode.Strict : Enum_GuardEnforcementMode.Advisory);
}

public enum Enum_CodeComplexityCheckMode
{
    IncrementalOnly = 0,
    TouchedFileAll = 1
}

/// <summary>
/// 生产代码复杂度护栏配置：阈值等于 0 表示显式关闭对应维度，负数在加载时回退默认值。
/// </summary>
public sealed class CodeComplexityPolicyConfig
{
    public const int DEFAULT_MAX_CYCLOMATIC_COMPLEXITY = 15;
    public const int DEFAULT_MAX_NESTING_DEPTH = 4;
    public const int DEFAULT_MAX_CONSTRUCTOR_PARAMETERS = 8;

    public bool Enabled { get; set; } = false;
    public Enum_GuardEnforcementMode EnforcementMode { get; set; } = Enum_GuardEnforcementMode.Advisory;
    public Enum_CodeComplexityCheckMode CheckMode { get; set; } = Enum_CodeComplexityCheckMode.IncrementalOnly;
    public int MaxCyclomaticComplexity { get; set; } = DEFAULT_MAX_CYCLOMATIC_COMPLEXITY;
    public int MaxNestingDepth { get; set; } = DEFAULT_MAX_NESTING_DEPTH;
    public int MaxConstructorParameters { get; set; } = DEFAULT_MAX_CONSTRUCTOR_PARAMETERS;
    public bool ExcludePositionalRecords { get; set; } = true;
    public bool RequireExemptionReason { get; set; } = true;
    public List<string> IncludePatterns { get; set; } =
    [
        "**/*.cs"
    ];
    public List<string> ExemptPaths { get; set; } =
    [
        "Tests/**",
        "**/*Tests.cs",
        "**/*Test.cs",
        "**/obj/**",
        "**/bin/**",
        "**/*.g.cs",
        "**/*.generated.cs",
        "**/*.Designer.cs"
    ];
}

/// <summary>
/// 主仓库管理员白名单校验预设（供 verify(mode: check_preset) 安全引用，严禁从任务 Worktree 的 .agentboard.json 读取）。
/// </summary>
public sealed class WorkflowCheckPresetConfig
{
    public string? Executable { get; set; }
    public List<string> Args { get; set; } = [];
    public string? Command { get; set; }
    public string? WorkingDirectory { get; set; }
    public int? TimeoutSeconds { get; set; }
    public string? Description { get; set; }
    /// <summary>
    /// 管理员显式授予的策略能力白名单（默认空；check_preset 永不自动授予 code_verify 或 independent_review）。
    /// </summary>
    public List<string> GrantsCapabilities { get; set; } = [];
}

/// <summary>
/// 工作流治理策略匹配条件：支持路径 Glob、工单标签与交付期纯文档豁免（建单/扩范围期永不豁免）。
/// </summary>
public sealed class WorkflowPolicyMatch
{
    public List<string> PathGlobs { get; set; } = [];
    public List<string> Tags { get; set; } = [];
    public bool ExcludeDocsOnlyAtDelivery { get; set; } = false;
}

/// <summary>
/// L4 三阶段 Fail-Closed 工作流治理不变量规则（仅从主仓 .agentboard.json 加载）。
/// </summary>
public sealed class WorkflowPolicyRule
{
    public string Id { get; set; } = string.Empty;
    public string? Description { get; set; }
    public bool Enabled { get; set; } = true;
    public WorkflowPolicyMatch Match { get; set; } = new();
    public List<string> RequireCapabilities { get; set; } = [];
    public bool ForbidVerifyFilter { get; set; } = false;
    public bool ForbidSkipPreset { get; set; } = false;
    public string? MinReviewModelTier { get; set; }
    public bool ForbidAutoImplementDowngrade { get; set; } = false;
    public bool EnforceNewTestAntiCheat { get; set; } = false;
}
