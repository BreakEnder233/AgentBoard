using System.Collections.Concurrent;
using System.Diagnostics;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Core.Services;

public sealed class ReadOnlyWorkspaceBaseline
{
    public string ScopeKey { get; set; } = string.Empty;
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
/// 研发过程治理账本与三大门禁核心服务：
/// 负责方案指纹版本、批准修改范围累计与扩范围审批、评审与候选树绑定、交付字节校验与轮次记录。
/// </summary>
public sealed partial class TaskGovernanceService
{
    public const string EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE = "policy:evidence_backed_test_repair";
    public const string USER_UI_APPROVAL_SOURCE = "user:ui";
    public const string AGENT_MCP_APPROVAL_SOURCE = "agent:mcp";
    public const string AGENT_CLI_APPROVAL_SOURCE = "agent:cli";

    private static readonly AsyncLocal<string?> AmbientAgentApprovalSource = new();
    private static readonly JsonSerializerOptions ReadOnlyBaselineJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };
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
    private readonly ConcurrentDictionary<string, ReadOnlyWorkspaceBaseline> _readOnlyBaselines = new(StringComparer.Ordinal);

    /// <summary>
    /// 判断审批渠道是否属于人工 UI 渠道（严格白名单：仅 user:ui；agent:cli / agent:mcp / agent:parent_task:* 等一律归类为非人工通道）。
    /// </summary>
    public static bool IsHumanApprovalSource(string? approvalSource)
    {
        return string.Equals(approvalSource?.Trim(), USER_UI_APPROVAL_SOURCE, StringComparison.OrdinalIgnoreCase);
    }

    /// <summary>
    /// 在当前异步执行流内覆盖默认非人工 Agent 审批来源（例如 CLI 通道注入 agent:cli，同时保留 agent:parent_task:* 与 user:ui 不变）。
    /// </summary>
    public static IDisposable BeginAgentApprovalSourceScope(string? approvalSource)
    {
        string? previous = AmbientAgentApprovalSource.Value;
        AmbientAgentApprovalSource.Value = string.IsNullOrWhiteSpace(approvalSource) ? null : approvalSource.Trim();
        return new AmbientApprovalSourceScope(previous);
    }

    private static string ResolveEffectiveApprovalSource(string? approvalSource)
    {
        string trimmed = string.IsNullOrWhiteSpace(approvalSource) ? string.Empty : approvalSource.Trim();
        string? ambient = AmbientAgentApprovalSource.Value;
        if (!string.IsNullOrWhiteSpace(ambient) &&
            string.Equals(trimmed, AGENT_MCP_APPROVAL_SOURCE, StringComparison.OrdinalIgnoreCase))
        {
            return ambient;
        }

        return trimmed;
    }

    private sealed class AmbientApprovalSourceScope(string? previous) : IDisposable
    {
        private bool _disposed;

        public void Dispose()
        {
            if (_disposed)
            {
                return;
            }

            _disposed = true;
            AmbientAgentApprovalSource.Value = previous;
        }
    }

    [GeneratedRegex(@"^(?:(?:[-*•]\s+|\d+\.\s+)?)\[(?:P2|P3|Nit|Info|Minor)(?:[-:\s#\d][^\]]*)?\]", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex NonBlockingFindingPrefixRegex();

    [GeneratedRegex(@"^(?:(?:[-*•]\s+|\d+\.\s+)?)\[P0(?:[-:\s#\d][^\]]*)?\]", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex TrueP0FindingPrefixRegex();

    [GeneratedRegex(@"[;；\r\n]+\s*(?=(?:[-*•]\s+|\d+\.\s+)?\[(?:P0|P1|P2|P3|Nit|Info|Minor|Blocker|Critical|High|Medium|Low)(?:[-:\s#\d][^\]]*)?\])", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex CompositeFindingBoundaryRegex();

    private readonly ITaskRepository _taskRepository;
    private readonly ITaskGovernanceRepository _govRepository;
    private readonly BoardProjectConfig _config;
    private readonly TaskStorageService _storageService;
    private readonly TaskMessageService? _messageService;
    private readonly BoardChangeNotifier _notifier;
    private volatile RepoKnowledgeService? _knowledgeService;
    private volatile ITestFailureEvidenceProvider? _testFailureEvidenceProvider;
    private volatile Func<string, SmartTestConfig?, IReadOnlyList<string>>? _testProjectRootsResolver;
    private volatile Func<string, SmartTestConfig?, IReadOnlyList<string>>? _nonTestProjectRootsResolver;

    /// <summary>当子工单向父单上报需要裁决的升级事件（如扩范围申请、阻塞上报）时触发。</summary>
    public event Action<ParentEscalationEvent>? ParentEscalationRaised;

    public TaskGovernanceService(
        ITaskRepository taskRepository,
        ITaskGovernanceRepository govRepository,
        BoardProjectConfig config,
        TaskStorageService storageService,
        BoardChangeNotifier notifier,
        TaskMessageService? messageService = null,
        ITestFailureEvidenceProvider? testFailureEvidenceProvider = null,
        Func<string, SmartTestConfig?, IReadOnlyList<string>>? testProjectRootsResolver = null)
    {
        _taskRepository = taskRepository;
        _govRepository = govRepository;
        _config = config;
        _storageService = storageService;
        _notifier = notifier;
        _messageService = messageService;
        _testFailureEvidenceProvider = testFailureEvidenceProvider;
        _testProjectRootsResolver = testProjectRootsResolver;
    }

    public void AttachKnowledgeService(RepoKnowledgeService? service)
    {
        _knowledgeService = service;
    }

    public void AttachTestFailureEvidenceProvider(
        ITestFailureEvidenceProvider? provider,
        Func<string, SmartTestConfig?, IReadOnlyList<string>>? testProjectRootsResolver = null,
        Func<string, SmartTestConfig?, IReadOnlyList<string>>? nonTestProjectRootsResolver = null)
    {
        _testFailureEvidenceProvider = provider;
        if (testProjectRootsResolver is not null)
        {
            _testProjectRootsResolver = testProjectRootsResolver;
        }
        if (nonTestProjectRootsResolver is not null)
        {
            _nonTestProjectRootsResolver = nonTestProjectRootsResolver;
        }
    }

    /// <summary>
    /// 统一解析扩范围批准后需传给 VCS 水合（补拷/预备份）的路径集合（供 MCP 与 HTTP 入口共用）：
    /// 常规扩范围使用新增到 AllowedScopes 的路径；
    /// 证据驱动测试自愈与受控黑名单豁免（<see cref="TaskScopeRevision.IsExcludedOverride"/>）对混合申请
    /// （部分新增 AllowedScopes + 部分已在 AllowedScopes 内仅解除 ExcludedScopes）返回两者的去重并集，
    /// 确保非 Git Scoped Snapshot / InPlaceBackup 完整水合全部受影响文件。
    /// </summary>
    public static IReadOnlyList<string> ResolvePathsToHydrateAfterExpand(
        TaskScopeRevision revision,
        bool autoApproved,
        IReadOnlyList<string> newlyAdded)
    {
        if (!autoApproved)
        {
            return [];
        }

        if (!revision.IsExcludedOverride &&
            !string.Equals(revision.ApprovalSource, EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE, StringComparison.OrdinalIgnoreCase))
        {
            return newlyAdded;
        }

        List<string> merged = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        foreach (string p in newlyAdded)
        {
            if (!string.IsNullOrWhiteSpace(p) && seen.Add(p))
            {
                merged.Add(p);
            }
        }
        foreach (string p in revision.AddedPaths)
        {
            if (!string.IsNullOrWhiteSpace(p) && seen.Add(p))
            {
                merged.Add(p);
            }
        }

        return merged;
    }

    public static string ComputeBytesSha256(ReadOnlySpan<byte> bytes)
    {
        Span<byte> hash = stackalloc byte[32];
        SHA256.HashData(bytes, hash);
        return Convert.ToHexString(hash).ToLowerInvariant();
    }

    public static string ComputeFileSha256(string filePath)
    {
        using FileStream stream = new(filePath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
        byte[] hash = SHA256.HashData(stream);
        return Convert.ToHexString(hash).ToLowerInvariant();
    }

    public static List<string> ValidateAndNormalizeScopePatterns(
        IEnumerable<string>? patterns,
        string? repositoryRoot = null,
        string? worktreePath = null)
    {
        if (patterns is null)
        {
            return [];
        }

        List<string> result = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        foreach (string raw in patterns)
        {
            if (string.IsNullOrWhiteSpace(raw))
            {
                continue;
            }

            string normalized = ScopePathMatcher.NormalizeAndValidateScopePattern(raw, repositoryRoot, worktreePath);
            if (seen.Add(normalized))
            {
                result.Add(normalized);
            }
        }

        return result;
    }

    public (bool Exists, string? Sha256, string? ResolvedPath) ResolvePlanHash(long taskId, string? planDocPath, string? planSummary)
    {
        if (!string.IsNullOrWhiteSpace(planDocPath))
        {
            string? storageRel = _storageService.TryNormalizeTaskStoragePath(taskId, planDocPath);
            string? fullPath = null;
            if (!string.IsNullOrWhiteSpace(storageRel))
            {
                string storageDir = Path.GetFullPath(_storageService.GetTaskStorageDir(taskId, createIfMissing: false));
                fullPath = TaskAttachmentService.ResolvePathWithinTaskDir(storageDir, storageRel);
            }
            else if (!string.IsNullOrWhiteSpace(_config.RepositoryRoot))
            {
                string trimmed = planDocPath.Trim().Trim('"');
                if (!Path.IsPathRooted(trimmed))
                {
                    string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
                    string repoPrefix = repoRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
                        + Path.DirectorySeparatorChar;
                    string candidate = Path.GetFullPath(Path.Combine(repoRoot, trimmed));
                    StringComparison cmp = OperatingSystem.IsWindows()
                        ? StringComparison.OrdinalIgnoreCase
                        : StringComparison.Ordinal;
                    if (candidate.StartsWith(repoPrefix, cmp))
                    {
                        fullPath = candidate;
                    }
                }
            }

            if (string.IsNullOrWhiteSpace(fullPath) || !File.Exists(fullPath))
            {
                byte[] fallbackBytes = Encoding.UTF8.GetBytes($"{planDocPath.Trim()}\n{planSummary ?? string.Empty}");
                return (false, $"summary:{ComputeBytesSha256(fallbackBytes)}", storageRel ?? planDocPath.Trim());
            }

            return (true, ComputeFileSha256(fullPath), storageRel ?? planDocPath);
        }

        byte[] summaryBytes = Encoding.UTF8.GetBytes($"\n{planSummary ?? string.Empty}");
        return (false, $"summary:{ComputeBytesSha256(summaryBytes)}", null);
    }

    public void RecordCreatorInitialScopeUnderTransaction(
        TaskItem task,
        IReadOnlyList<string> allowedScopes,
        string? reason = null,
        bool updateTaskRow = true)
    {
        List<string> normalized = ValidateAndNormalizeScopePatterns(allowedScopes, _config.RepositoryRoot, task.WorktreePath);
        if (normalized.Count == 0)
        {
            return;
        }

        List<string> cumulative = MergeCumulativePaths(task.AllowedScopes, normalized, out List<string> added);
        if (updateTaskRow && added.Count == 0 && task.CurrentScopeRevision > 0)
        {
            return;
        }

        int nextRevision = updateTaskRow
            ? Math.Max(task.CurrentScopeRevision, GetMaxRevisionNumber(task.Id)) + 1
            : Math.Max(1, task.CurrentScopeRevision);
        task.AllowedScopes = cumulative;
        task.CurrentScopeRevision = nextRevision;
        if (updateTaskRow)
        {
            _taskRepository.UpdateTask(task);
        }

        _govRepository.InsertScopeRevision(new TaskScopeRevision
        {
            TaskId = task.Id,
            Revision = nextRevision,
            PlanVersionId = null,
            AddedPaths = added.Count > 0 ? added : [.. cumulative],
            CumulativePaths = cumulative,
            ApprovedBy = "creator",
            ApprovalSource = "task_creator",
            ApprovalText = reason ?? "建单时指定的允许改动范围",
            Reason = reason ?? "建单范围约束",
            Status = Enum_ScopeRevisionStatus.Approved,
            CreatedAtUtc = DateTimeOffset.UtcNow
        });
    }

    public TaskPlanVersion RecordPlanVersionUnderTransaction(
        TaskItem task,
        string summary,
        string? planDocPath,
        IReadOnlyList<string>? proposedScopes,
        string? submittedBySessionId)
    {
        (bool _, string? sha256, string? resolvedPath) = ResolvePlanHash(task.Id, planDocPath, summary);
        if (string.IsNullOrWhiteSpace(sha256))
        {
            throw new InvalidOperationException($"工单 #{task.Id} 提交方案时无法计算方案指纹：{planDocPath}");
        }

        List<string> normalizedProposed = ValidateAndNormalizeScopePatterns(proposedScopes, _config.RepositoryRoot, task.WorktreePath);
        IReadOnlyList<TaskPlanVersion> existingVersions = _govRepository.GetPlanVersions(task.Id);
        int maxVersion = existingVersions.Count > 0 ? existingVersions.Max(v => v.Version) : 0;
        int nextVersion = Math.Max(task.CurrentPlanVersion, maxVersion) + 1;
        DateTimeOffset now = DateTimeOffset.UtcNow;

        TaskPlanVersion version = new()
        {
            TaskId = task.Id,
            Version = nextVersion,
            PlanDocPath = resolvedPath,
            Sha256 = sha256,
            Summary = summary.Trim(),
            ProposedScopes = normalizedProposed,
            SubmittedBySessionId = string.IsNullOrWhiteSpace(submittedBySessionId) ? task.SessionId : submittedBySessionId.Trim(),
            CreatedAtUtc = now
        };

        _govRepository.InsertPlanVersion(version);
        task.CurrentPlanVersion = nextVersion;
        task.CurrentPlanSha256 = sha256;
        _taskRepository.UpdateTask(task);

        IReadOnlyList<TaskRoundRecord> rounds = _govRepository.GetRounds(task.Id);
        int nextRound = (rounds.Count > 0 ? rounds.Max(r => r.RoundNumber) : 0) + 1;
        _govRepository.InsertOrUpdateRound(new TaskRoundRecord
        {
            TaskId = task.Id,
            RoundNumber = nextRound,
            TriggerEvent = "PlanSubmitted",
            PlanVersion = nextVersion,
            ScopeRevision = task.CurrentScopeRevision,
            ReviewVerdict = task.LatestReviewVerdict,
            OpenedAtUtc = now,
            ClosedAtUtc = now
        });

        return version;
    }

    public (List<string> EffectiveScopes, long? PlanVersionId) ValidatePlanAndResolveStartScope(
        TaskItem task,
        IReadOnlyList<string>? approvedScopes = null,
        string? expectedPlanSha256 = null)
    {
        TaskPlanVersion? latestPlan = _govRepository.GetLatestPlanVersion(task.Id);

        if (task.CurrentPlanVersion > 0 && !string.IsNullOrWhiteSpace(task.CurrentPlanSha256))
        {
            bool expectedPhysicalFile = !task.CurrentPlanSha256.StartsWith("summary:", StringComparison.Ordinal);
            (bool exists, string? actualSha256, _) = ResolvePlanHash(task.Id, task.PlanDocPath, task.PlanSummary);
            bool stale = expectedPhysicalFile
                ? (!exists || !string.Equals(actualSha256, task.CurrentPlanSha256, StringComparison.OrdinalIgnoreCase))
                : ((exists && !string.IsNullOrWhiteSpace(task.PlanDocPath)) ||
                   !string.Equals(actualSha256, task.CurrentPlanSha256, StringComparison.OrdinalIgnoreCase));
            if (stale)
            {
                string oldShort = task.CurrentPlanSha256[..Math.Min(12, task.CurrentPlanSha256.Length)];
                string curShort = string.IsNullOrWhiteSpace(actualSha256)
                    ? "文件缺失"
                    : actualSha256[..Math.Min(12, actualSha256.Length)];
                throw new GovernanceGateException(
                    "PLAN_MODIFIED",
                    task.Id,
                    $"方案已变更，请重新提交方案后再开工（已提交指纹 {oldShort}，当前 {curShort}）。",
                    suggestedActions: [$"agentboard plan submit {task.Id} -m \"更新后的方案摘要\""]);
            }

            if (!string.IsNullOrWhiteSpace(expectedPlanSha256) &&
                !string.Equals(expectedPlanSha256.Trim(), actualSha256, StringComparison.OrdinalIgnoreCase))
            {
                throw new GovernanceGateException(
                    "PLAN_MODIFIED",
                    task.Id,
                    "方案已变更（期望指纹与当前方案不一致），请重新审阅并提交方案。",
                    suggestedActions: [$"agentboard plan submit {task.Id} -m \"更新后的方案摘要\""]);
            }
        }

        List<string> explicitNormalized = ValidateAndNormalizeScopePatterns(approvedScopes, _config.RepositoryRoot, task.WorktreePath);
        List<string> resolvedScopes = explicitNormalized.Count > 0
            ? explicitNormalized
            : (latestPlan?.ProposedScopes is { Count: > 0 }
                ? [.. latestPlan.ProposedScopes]
                : [.. task.AllowedScopes]);

        if (_config.ScopeEnforcement == Enum_ScopeEnforcementMode.RequireScope && resolvedScopes.Count == 0)
        {
            throw new GovernanceGateException(
                "SCOPE_REQUIRED",
                task.Id,
                $"仓库开启了强制范围校验（RequireScope），工单 #{task.Id} 开工前必须至少批准一条允许改动路径。",
                suggestedActions: [$"agentboard plan submit {task.Id} -m \"...\" --scopes \"...\"", "请在看板 UI 审批方案与允许范围"]);
        }

        return (resolvedScopes, latestPlan?.Id);
    }

    public void CommitStartScopeUnderTransaction(
        TaskItem task,
        long? planVersionId,
        IReadOnlyList<string> resolvedScopes,
        string? approvalText,
        string approvedBy,
        string approvalSource)
    {
        string effectiveApprovalSource = ResolveEffectiveApprovalSource(approvalSource);
        DateTimeOffset now = DateTimeOffset.UtcNow;
        if (resolvedScopes.Count > 0 || !string.IsNullOrWhiteSpace(approvalText))
        {
            List<string> cumulative = MergeCumulativePaths(task.AllowedScopes, resolvedScopes, out List<string> added);
            if (added.Count > 0 || task.CurrentScopeRevision == 0)
            {
                int nextRevision = Math.Max(task.CurrentScopeRevision, GetMaxRevisionNumber(task.Id)) + 1;
                task.AllowedScopes = cumulative;
                task.CurrentScopeRevision = nextRevision;
                _govRepository.InsertScopeRevision(new TaskScopeRevision
                {
                    TaskId = task.Id,
                    Revision = nextRevision,
                    PlanVersionId = planVersionId,
                    AddedPaths = added.Count > 0 ? added : [.. cumulative],
                    CumulativePaths = cumulative,
                    ApprovedBy = approvedBy,
                    ApprovalSource = effectiveApprovalSource,
                    ApprovalText = string.IsNullOrWhiteSpace(approvalText) ? "方案批准开工" : approvalText.Trim(),
                    Reason = "方案获批开工固化范围",
                    Status = Enum_ScopeRevisionStatus.Approved,
                    CreatedAtUtc = now
                });
            }
        }

        IReadOnlyList<TaskRoundRecord> rounds = _govRepository.GetRounds(task.Id);
        int nextRound = (rounds.Count > 0 ? rounds.Max(r => r.RoundNumber) : 0) + 1;
        _govRepository.InsertOrUpdateRound(new TaskRoundRecord
        {
            TaskId = task.Id,
            RoundNumber = nextRound,
            TriggerEvent = "ImplementationStarted",
            PlanVersion = task.CurrentPlanVersion,
            ScopeRevision = task.CurrentScopeRevision,
            ReviewVerdict = task.LatestReviewVerdict,
            OpenedAtUtc = now
        });
    }

    public IReadOnlyList<string> GetEvidenceBackedTestRepairApprovedPaths(long taskId)
    {
        IReadOnlyList<TaskScopeRevision> revisions = _govRepository.GetScopeRevisions(taskId);
        if (revisions.Count == 0)
        {
            return [];
        }

        List<string> result = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        foreach (TaskScopeRevision rev in revisions)
        {
            if (rev.Status != Enum_ScopeRevisionStatus.Approved ||
                !string.Equals(rev.ApprovalSource, EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE, StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            foreach (string rawPath in rev.AddedPaths)
            {
                string norm = ScopePathMatcher.NormalizePath(rawPath, allowTrailingSlash: false);
                if (!string.IsNullOrEmpty(norm) && seen.Add(norm))
                {
                    result.Add(norm);
                }
            }
        }

        return result;
    }

    /// <summary>
    /// 返回全部已批准的 ExcludedScopes 精确路径豁免去重并集（含证据驱动测试自愈与父单/人工受控 IsExcludedOverride）。
    /// 供范围求值与自动暂存门禁使用；防作弊守卫与 MaxFiles 统计必须继续只读 <see cref="GetEvidenceBackedTestRepairApprovedPaths"/>。
    /// </summary>
    public IReadOnlyList<string> GetApprovedExcludedScopeExemptions(long taskId)
    {
        IReadOnlyList<TaskScopeRevision> revisions = _govRepository.GetScopeRevisions(taskId);
        if (revisions.Count == 0)
        {
            return [];
        }

        List<string> result = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        foreach (TaskScopeRevision rev in revisions)
        {
            if (rev.Status != Enum_ScopeRevisionStatus.Approved)
            {
                continue;
            }

            bool isEvidenceRepair = string.Equals(
                rev.ApprovalSource,
                EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE,
                StringComparison.OrdinalIgnoreCase);
            if (!isEvidenceRepair && !rev.IsExcludedOverride)
            {
                continue;
            }

            foreach (string rawPath in rev.AddedPaths)
            {
                if (string.IsNullOrWhiteSpace(rawPath) || rawPath.Trim().EndsWith('/') || rawPath.Trim().EndsWith('\\'))
                {
                    continue;
                }

                string norm = ScopePathMatcher.NormalizePath(rawPath, allowTrailingSlash: false);
                if (!string.IsNullOrEmpty(norm) &&
                    norm.IndexOfAny(['*', '?']) < 0 &&
                    seen.Add(norm))
                {
                    result.Add(norm);
                }
            }
        }

        return result;
    }

    public ScopeEvaluationResult EvaluateChangedPaths(TaskItem task, IEnumerable<string> changedPaths)
    {
        IReadOnlyList<string> approvedExcludedExemptions = GetApprovedExcludedScopeExemptions(task.Id);
        return ScopePathMatcher.Evaluate(
            changedPaths,
            task.AllowedScopes,
            task.ExcludedScopes,
            _config.ScopeExemptPatterns,
            _config.ScopeEnforcement,
            approvedExcludedExemptions);
    }

    public ScopeEvaluationResult CheckPathsPreview(long taskId, IReadOnlyList<string> paths)
    {
        TaskItem task = _taskRepository.GetTask(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        List<string> normalized = paths
            .Select(p => ScopePathMatcher.NormalizePath(p, allowTrailingSlash: false))
            .Where(p => !string.IsNullOrWhiteSpace(p))
            .ToList();
        return EvaluateChangedPaths(task, normalized);
    }

    public ScopeEvaluationResult EnsureScopeAllowedForDelivery(
        TaskItem task,
        IEnumerable<string> changedPaths,
        string? candidateFingerprint = null,
        bool notifyParentOnBlock = true)
    {
        ScopeEvaluationResult eval = EvaluateChangedPaths(task, changedPaths);
        if (!eval.IsViolation)
        {
            return eval;
        }

        StringBuilder msg = new();
        if (eval.MissingRequiredScope)
        {
            msg.Append($"工单 #{task.Id} 未设置批准范围（仓库已启用 RequireScope）。");
        }
        if (eval.ExcludedViolations.Count > 0)
        {
            msg.Append($"触犯已排除黑名单文件（{eval.ExcludedViolations.Count} 个）：{string.Join("、", eval.ExcludedViolations.Take(8))}。");
        }
        if (eval.OutOfScopeFiles.Count > 0)
        {
            msg.Append($"存在超出批准范围的改动文件（{eval.OutOfScopeFiles.Count} 个）：{string.Join("、", eval.OutOfScopeFiles.Take(8))}。");
        }

        string messageText = msg.ToString();
        _taskRepository.AppendEvent(
            task.Id,
            Enum_EventKind.ScopeViolation,
            messageText,
            $"Enforcement={_config.ScopeEnforcement}; Fingerprint={candidateFingerprint ?? "-"}");

        if (!eval.ShouldBlock)
        {
            return eval;
        }

        UpdateLatestRoundOutOfScopeCount(task, eval.OutOfScopeFiles.Count + eval.ExcludedViolations.Count, candidateFingerprint);

        if (notifyParentOnBlock)
        {
            NotifyParentEscalation(task, $"子工单 #{task.Id}《{task.Title}》交卷时被范围门禁拦截：{messageText}");
        }

        List<string> actions = eval.ExcludedViolations.Count > 0
            ? ["回退黑名单文件改动（ExcludedScopes 不可申请扩大）"]
            : ["回退越界文件改动", $"agentboard scope expand {task.Id} --paths \"...\" --reason \"...\""];

        throw new GovernanceGateException(
            eval.ExcludedViolations.Count > 0 ? "EXCLUDED_SCOPE_VIOLATION" : (eval.MissingRequiredScope ? "SCOPE_REQUIRED" : "SCOPE_VIOLATION"),
            task.Id,
            messageText,
            outOfScopeFiles: eval.OutOfScopeFiles,
            excludedViolations: eval.ExcludedViolations,
            candidateFingerprint: candidateFingerprint,
            suggestedActions: actions);
    }

    public (TaskScopeRevision Revision, bool AutoApproved, IReadOnlyList<string> NewlyAddedPaths) RequestExpandScope(
        long taskId,
        IReadOnlyList<string> paths,
        string reason,
        int? planVersion = null,
        string? requestedBy = null,
        long? expectedRevision = null)
    {
        if (paths is null || paths.Count == 0)
        {
            throw new ArgumentException("申请扩大范围时 paths 不能为空。", nameof(paths));
        }

        if (string.IsNullOrWhiteSpace(reason))
        {
            throw new ArgumentException("申请扩大范围必须填写理由（reason）。", nameof(reason));
        }

        TaskItem task = _taskRepository.GetTask(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        if (expectedRevision.HasValue)
        {
            _taskRepository.EnsureTaskRevision(taskId, expectedRevision.Value, "request_expand_scope");
        }

        BoardConfigHotReloader.TryRefreshMainConfigInPlace(_config);

        List<string> normalizedNew = ValidateAndNormalizeScopePatterns(paths, _config.RepositoryRoot, task.WorktreePath);
        if (normalizedNew.Count == 0)
        {
            throw new ArgumentException("未提供有效的相对路径模式。", nameof(paths));
        }

        if (planVersion.HasValue && task.CurrentPlanVersion > 0 && planVersion.Value != task.CurrentPlanVersion)
        {
            throw new GovernanceGateException(
                "PLAN_VERSION_MISMATCH",
                task.Id,
                $"传入的方案版本 v{planVersion.Value} 与当前最新方案 v{task.CurrentPlanVersion} 不一致。");
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;

        string? evidenceRepairRejectReason = null;
        if (_config.EnableEvidenceBackedTestRepair &&
            TryEvaluateEvidenceBackedTestRepair(
                task,
                normalizedNew,
                out string? evidenceApprovalText,
                out evidenceRepairRejectReason))
        {
            return ApplyAutoApprovedExpand(
                task.Id,
                normalizedNew,
                reason,
                EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE,
                EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE,
                now,
                approvalText: evidenceApprovalText,
                expectedPlanVersion: planVersion,
                bypassExcludedCheck: true,
                evidenceRepairRejectReason: null,
                expectedRevision: expectedRevision);
        }

        EnsureNoExcludedIntersection(task, normalizedNew, evidenceRepairRejectReason);

        if (_config.AllowAgentSelfExpandScope)
        {
            string approver = string.IsNullOrWhiteSpace(requestedBy) ? "agent:self" : requestedBy.Trim();
            return ApplyAutoApprovedExpand(
                task.Id,
                normalizedNew,
                reason,
                approver,
                "agent:self_expand",
                now,
                expectedPlanVersion: planVersion,
                bypassExcludedCheck: false,
                evidenceRepairRejectReason: evidenceRepairRejectReason,
                expectedRevision: expectedRevision);
        }

        if (_config.AllowGuardedTestAutoExpand && IsEligibleForGuardedTestAutoExpand(task, normalizedNew))
        {
            return ApplyAutoApprovedExpand(
                task.Id,
                normalizedNew,
                reason,
                "policy:guarded_test_auto",
                "policy:guarded_test_auto",
                now,
                expectedPlanVersion: planVersion,
                bypassExcludedCheck: false,
                evidenceRepairRejectReason: evidenceRepairRejectReason,
                expectedRevision: expectedRevision);
        }

        TaskScopeRevision pending = null!;
        TaskItem latestTaskForNotify = null!;
        _taskRepository.ExecuteInTransaction(() =>
        {
            TaskItem freshTask = _taskRepository.GetTask(taskId)
                ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
            if (expectedRevision.HasValue)
            {
                _taskRepository.EnsureTaskRevision(taskId, expectedRevision.Value, "request_expand_scope");
            }
            if (planVersion.HasValue && freshTask.CurrentPlanVersion > 0 && planVersion.Value != freshTask.CurrentPlanVersion)
            {
                throw new GovernanceGateException(
                    "PLAN_VERSION_MISMATCH",
                    freshTask.Id,
                    $"传入的方案版本 v{planVersion.Value} 与当前最新方案 v{freshTask.CurrentPlanVersion} 不一致。");
            }

            EnsureNoExcludedIntersection(freshTask, normalizedNew, evidenceRepairRejectReason);

            pending = new TaskScopeRevision
            {
                TaskId = freshTask.Id,
                Revision = 0,
                PlanVersionId = _govRepository.GetLatestPlanVersion(freshTask.Id)?.Id,
                AddedPaths = normalizedNew,
                CumulativePaths = [.. freshTask.AllowedScopes],
                ApprovedBy = string.IsNullOrWhiteSpace(requestedBy) ? "agent" : requestedBy.Trim(),
                ApprovalSource = "pending_request",
                Reason = reason.Trim(),
                Status = Enum_ScopeRevisionStatus.Pending,
                CreatedAtUtc = now
            };
            _govRepository.InsertScopeRevision(pending);
            _taskRepository.BumpTaskRevision(freshTask.Id, expectedRevision, "request_expand_scope");
            _taskRepository.AppendEvent(
                freshTask.Id,
                Enum_EventKind.SystemNotice,
                $"已提交扩大修改范围申请 #{pending.Id}（共 {normalizedNew.Count} 项，等待父单或人工批准）：{reason.Trim()}",
                string.Join(", ", normalizedNew));
            latestTaskForNotify = freshTask;
        });

        NotifyParentEscalation(
            latestTaskForNotify,
            $"子工单 #{latestTaskForNotify.Id}《{latestTaskForNotify.Title}》申请扩大修改范围（申请 #{pending.Id}）：{string.Join("、", normalizedNew.Take(6))}；原因：{reason.Trim()}",
            escalationKind: "ScopeExpandPending",
            pendingScopeRevisionId: pending.Id,
            requestedPaths: normalizedNew,
            reason: reason.Trim());
        _notifier.NotifyChanged($"task_scope_pending:{taskId}", _config.RepositoryId);
        return (pending, false, []);
    }

    public (TaskScopeRevision Revision, IReadOnlyList<string> NewlyAddedPaths) ApproveExpandScope(
        long taskId,
        long? pendingRevisionId = null,
        IReadOnlyList<string>? paths = null,
        string? reason = null,
        string? approvalText = null,
        string approvedBy = "user",
        string approvalSource = "user:ui",
        long? callerFromTaskId = null,
        long? expectedRevision = null,
        bool allowExcludedOverride = false)
    {
        BoardConfigHotReloader.TryRefreshMainConfigInPlace(_config);

        string effectiveApprovalSource = ResolveEffectiveApprovalSource(approvalSource);
        bool isUserChannel = IsHumanApprovalSource(effectiveApprovalSource);
        if (allowExcludedOverride)
        {
            if (string.IsNullOrWhiteSpace(approvalText))
            {
                throw new InvalidOperationException("开启 allowExcludedOverride 豁免黑名单时，必须提供非空的 approvalText（审批依据/用户或父单裁决原文）。");
            }
        }
        else if (!isUserChannel && !_config.AllowAgentSelfExpandScope)
        {
            if (callerFromTaskId.HasValue && callerFromTaskId.Value == taskId)
            {
                throw new InvalidOperationException("仓库未允许施工会话自批扩范围（AllowAgentSelfExpandScope=false），不能自批自身工单。");
            }

            if (string.IsNullOrWhiteSpace(approvalText))
            {
                throw new InvalidOperationException("通过 CLI/MCP 批准扩范围必须提供非空的 approvalText（审批依据/用户或父单裁决原文）。");
            }
        }

        string? targetWorktreePath = _taskRepository.GetTask(taskId)?.WorktreePath;
        if (allowExcludedOverride && paths is { Count: > 0 })
        {
            ValidateExactExcludedOverridePaths(paths, _config.RepositoryRoot, targetWorktreePath);
        }

        List<string>? explicitPaths = paths is { Count: > 0 }
            ? ValidateAndNormalizeScopePatterns(paths, _config.RepositoryRoot, targetWorktreePath)
            : null;
        if (paths is { Count: > 0 } && (explicitPaths is null || explicitPaths.Count == 0))
        {
            throw new ArgumentException("批准的路径列表不能为空。");
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;
        TaskScopeRevision resultRevision = null!;
        TaskScopeRevision? rejectedRemainder = null;
        List<string> addedPaths = [];
        IReadOnlyList<string> pathsToReturn = [];
        int nextRev = 0;

        _taskRepository.ExecuteInTransaction(() =>
        {
            TaskItem task = _taskRepository.GetTask(taskId)
                ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

            if (expectedRevision.HasValue)
            {
                _taskRepository.EnsureTaskRevision(taskId, expectedRevision.Value, "approve_expand_scope");
            }

            if (allowExcludedOverride)
            {
                bool isAuthorizedParent = task.ParentTaskId.HasValue
                    && callerFromTaskId.HasValue
                    && callerFromTaskId.Value > 0
                    && callerFromTaskId.Value == task.ParentTaskId.Value;
                if (!isUserChannel && !isAuthorizedParent)
                {
                    throw new InvalidOperationException(
                        task.ParentTaskId.HasValue
                            ? $"禁止越权豁免黑名单（ExcludedScopes）：仅人工 UI（user:ui）或所属父单（#{task.ParentTaskId.Value}）可开启 allowExcludedOverride，施工会话与非所属父单即使开启 AllowAgentSelfExpandScope 亦不可自拆黑名单。"
                            : "禁止越权豁免黑名单（ExcludedScopes）：本工单无父单，仅人工 UI（user:ui）可开启 allowExcludedOverride，施工会话即使开启 AllowAgentSelfExpandScope 亦不可自拆黑名单。");
                }
            }

            IReadOnlyList<TaskScopeRevision> allRevisions = _govRepository.GetScopeRevisions(taskId);
            TaskScopeRevision? targetPending = null;
            if (pendingRevisionId.HasValue && pendingRevisionId.Value > 0)
            {
                targetPending = allRevisions.FirstOrDefault(r => r.Id == pendingRevisionId.Value)
                    ?? throw new KeyNotFoundException($"找不到范围申请记录 #{pendingRevisionId.Value}。");
                if (targetPending.Status != Enum_ScopeRevisionStatus.Pending)
                {
                    throw new InvalidOperationException($"范围记录 #{pendingRevisionId.Value} 当前状态为 {targetPending.Status}，不可重复审批。");
                }
            }
            else if (explicitPaths is null || explicitPaths.Count == 0)
            {
                targetPending = allRevisions.LastOrDefault(r => r.Status == Enum_ScopeRevisionStatus.Pending);
            }

            List<string> pathsToAdd = explicitPaths is { Count: > 0 }
                ? explicitPaths
                : targetPending?.AddedPaths ?? throw new ArgumentException("请指定 pendingRevisionId 或 paths。");
            if (pathsToAdd.Count == 0)
            {
                throw new ArgumentException("批准的路径列表不能为空。");
            }

            if (allowExcludedOverride)
            {
                ValidateExactExcludedOverridePaths(pathsToAdd, _config.RepositoryRoot, task.WorktreePath);
            }
            else
            {
                EnsureNoExcludedIntersection(task, pathsToAdd);
            }

            List<string> cumulative = MergeCumulativePaths(task.AllowedScopes, pathsToAdd, out addedPaths);
            nextRev = Math.Max(task.CurrentScopeRevision, GetMaxRevisionNumber(task.Id)) + 1;

            task.AllowedScopes = cumulative;
            task.CurrentScopeRevision = nextRev;
            task.UpdatedAtUtc = now;
            _taskRepository.UpdateTask(task);

            string effectiveApprovedBy = string.IsNullOrWhiteSpace(approvedBy) ? "user" : approvedBy.Trim();
            if (targetPending is not null)
            {
                List<string> remainingRejectedPaths = [];
                if (explicitPaths is { Count: > 0 })
                {
                    HashSet<string> approvedNormalizedSet = new(
                        pathsToAdd.Select(p => ScopePathMatcher.NormalizePath(p, allowTrailingSlash: true)),
                        StringComparer.OrdinalIgnoreCase);
                    foreach (string pendingPath in targetPending.AddedPaths)
                    {
                        string normPending = ScopePathMatcher.NormalizePath(pendingPath, allowTrailingSlash: true);
                        if (!string.IsNullOrWhiteSpace(normPending) && !approvedNormalizedSet.Contains(normPending))
                        {
                            remainingRejectedPaths.Add(normPending);
                        }
                    }

                    targetPending.AddedPaths = [.. pathsToAdd];
                }

                targetPending.Revision = nextRev;
                targetPending.CumulativePaths = cumulative;
                targetPending.ApprovedBy = effectiveApprovedBy;
                targetPending.ApprovalSource = effectiveApprovalSource;
                targetPending.ApprovalText = string.IsNullOrWhiteSpace(approvalText) ? targetPending.Reason : approvalText.Trim();
                if (!string.IsNullOrWhiteSpace(reason))
                {
                    targetPending.Reason = reason.Trim();
                }
                targetPending.Status = Enum_ScopeRevisionStatus.Approved;
                targetPending.IsExcludedOverride = allowExcludedOverride;
                _govRepository.UpdateScopeRevision(targetPending);
                resultRevision = targetPending;

                if (remainingRejectedPaths.Count > 0)
                {
                    rejectedRemainder = new TaskScopeRevision
                    {
                        TaskId = taskId,
                        Revision = 0,
                        PlanVersionId = targetPending.PlanVersionId ?? _govRepository.GetLatestPlanVersion(taskId)?.Id,
                        AddedPaths = remainingRejectedPaths,
                        CumulativePaths = cumulative,
                        ApprovedBy = effectiveApprovedBy,
                        ApprovalSource = effectiveApprovalSource,
                        ApprovalText = string.IsNullOrWhiteSpace(reason)
                            ? $"部分批准申请 #{targetPending.Id}，其余路径未予批准：{targetPending.ApprovalText}"
                            : reason.Trim(),
                        Reason = targetPending.Reason,
                        Status = Enum_ScopeRevisionStatus.Rejected,
                        IsExcludedOverride = false,
                        CreatedAtUtc = now
                    };
                    _govRepository.InsertScopeRevision(rejectedRemainder);
                }
            }
            else
            {
                resultRevision = new TaskScopeRevision
                {
                    TaskId = taskId,
                    Revision = nextRev,
                    PlanVersionId = _govRepository.GetLatestPlanVersion(taskId)?.Id,
                    AddedPaths = allowExcludedOverride || addedPaths.Count == 0 ? [.. pathsToAdd] : addedPaths,
                    CumulativePaths = cumulative,
                    ApprovedBy = effectiveApprovedBy,
                    ApprovalSource = effectiveApprovalSource,
                    ApprovalText = string.IsNullOrWhiteSpace(approvalText) ? (reason ?? "批准追加改动范围") : approvalText.Trim(),
                    Reason = reason ?? "显式追加改动范围",
                    Status = Enum_ScopeRevisionStatus.Approved,
                    IsExcludedOverride = allowExcludedOverride,
                    CreatedAtUtc = now
                };
                _govRepository.InsertScopeRevision(resultRevision);
            }

            pathsToReturn = ResolvePathsToHydrateAfterExpand(resultRevision, autoApproved: true, addedPaths);

            string overrideTag = allowExcludedOverride ? "（含黑名单精确豁免）" : string.Empty;
            string eventMsg = rejectedRemainder is not null
                ? $"已部分批准扩大修改范围至 Rev.{nextRev}{overrideTag}（批准 {resultRevision.AddedPaths.Count} 项，驳回 {rejectedRemainder.AddedPaths.Count} 项，审批方：{resultRevision.ApprovedBy} / {resultRevision.ApprovalSource}）"
                : $"已批准扩大修改范围至 Rev.{nextRev}{overrideTag}（审批方：{resultRevision.ApprovedBy} / {resultRevision.ApprovalSource}）";
            string eventDetail = rejectedRemainder is not null
                ? $"Approved=[{string.Join(", ", resultRevision.AddedPaths)}]; Rejected=[{string.Join(", ", rejectedRemainder.AddedPaths)}]"
                : string.Join(", ", resultRevision.AddedPaths);
            _taskRepository.AppendEvent(
                taskId,
                Enum_EventKind.ScopeUpdated,
                eventMsg,
                eventDetail);
        });

        _notifier.NotifyChanged($"task_scope_updated:{taskId}", _config.RepositoryId);
        string decisionContent = rejectedRemainder is not null
            ? $"扩范围申请已部分批准（Scope Rev.{nextRev}，审批方：{resultRevision.ApprovedBy}）：已批准允许范围 {string.Join("、", resultRevision.AddedPaths)}；未批准（已驳回，请勿修改）{string.Join("、", rejectedRemainder.AddedPaths)}。审批意见：{resultRevision.ApprovalText}"
            : $"扩范围申请已批准（Scope Rev.{nextRev}，审批方：{resultRevision.ApprovedBy}）：新增允许范围 {string.Join("、", resultRevision.AddedPaths)}。审批意见：{resultRevision.ApprovalText}";
        NotifyChildScopeDecision(
            taskId,
            callerFromTaskId,
            isUserChannel,
            Enum_MessageKind.Reply,
            decisionContent);
        return (resultRevision, pathsToReturn);
    }

    /// <summary>
    /// 在工单进入终态（Done / Cancelled）的同一数据库事务内，将遗留的 Pending 范围申请统一关闭为 Superseded，
    /// 避免终态工单仍残留待审批角标或触发误仲裁。
    /// </summary>
    public int ClosePendingScopeRevisionsOnTerminalUnderTransaction(long taskId, string reason)
    {
        IReadOnlyList<TaskScopeRevision> revisions = _govRepository.GetScopeRevisions(taskId);
        List<TaskScopeRevision> pending = revisions
            .Where(r => r.Status == Enum_ScopeRevisionStatus.Pending)
            .ToList();
        if (pending.Count == 0)
        {
            return 0;
        }

        string effectiveReason = string.IsNullOrWhiteSpace(reason)
            ? "工单已进入终态，待审批范围申请自动置为 Superseded。"
            : reason.Trim();
        List<long> closedIds = new(pending.Count);
        foreach (TaskScopeRevision rev in pending)
        {
            rev.Status = Enum_ScopeRevisionStatus.Superseded;
            rev.ApprovedBy = "system";
            rev.ApprovalSource = "system:task_terminal";
            rev.ApprovalText = effectiveReason;
            _govRepository.UpdateScopeRevision(rev);
            closedIds.Add(rev.Id);
        }

        _taskRepository.AppendEvent(
            taskId,
            Enum_EventKind.SystemNotice,
            $"工单进入终态，已自动关闭 {closedIds.Count} 条遗留待审批扩范围申请（Superseded）：{effectiveReason}",
            $"RevisionIds=[{string.Join(",", closedIds)}]");
        return closedIds.Count;
    }

    private static void ValidateExactExcludedOverridePaths(
        IReadOnlyList<string> paths,
        string? repositoryRoot,
        string? worktreePath)
    {
        foreach (string rawPath in paths)
        {
            if (string.IsNullOrWhiteSpace(rawPath))
            {
                throw new ArgumentException("开启 allowExcludedOverride 豁免黑名单时路径不能为空。");
            }

            string trimmed = rawPath.Trim().Trim('"').Replace('\\', '/');
            if (trimmed.IndexOfAny(['*', '?']) >= 0 || trimmed.EndsWith('/'))
            {
                throw new ArgumentException($"开启 allowExcludedOverride 豁免黑名单时仅允许精确单文件路径，禁止通配符（* / ?）或目录路径（尾 /）：{rawPath}");
            }

            string normalized = ScopePathMatcher.NormalizeAndValidateScopePattern(rawPath, repositoryRoot, worktreePath);
            if (normalized.IndexOfAny(['*', '?']) >= 0 || normalized.EndsWith('/'))
            {
                throw new ArgumentException($"开启 allowExcludedOverride 豁免黑名单时仅允许精确单文件路径，禁止通配符或目录路径：{rawPath}");
            }

            if (IsExistingDirectoryInWorkspace(repositoryRoot, normalized) ||
                IsExistingDirectoryInWorkspace(worktreePath, normalized))
            {
                throw new ArgumentException($"开启 allowExcludedOverride 豁免黑名单时目标路径不能为目录，仅允许精确单文件：{rawPath}");
            }
        }
    }

    public TaskScopeRevision RejectExpandScope(
        long taskId,
        long? pendingRevisionId,
        string reason,
        string rejectedBy = "user",
        string rejectionSource = "user:ui",
        long? callerFromTaskId = null,
        long? expectedRevision = null)
    {
        if (string.IsNullOrWhiteSpace(reason))
        {
            throw new ArgumentException("驳回扩大范围申请必须填写理由或替代方案指导（reason）。", nameof(reason));
        }

        BoardConfigHotReloader.TryRefreshMainConfigInPlace(_config);

        string effectiveRejectionSource = ResolveEffectiveApprovalSource(rejectionSource);
        bool isUserChannel = IsHumanApprovalSource(effectiveRejectionSource);
        if (!isUserChannel && !_config.AllowAgentSelfExpandScope && callerFromTaskId.HasValue && callerFromTaskId.Value == taskId)
        {
            throw new InvalidOperationException("仓库未允许施工会话自审自身范围申请（AllowAgentSelfExpandScope=false）。");
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;
        string trimmedReason = reason.Trim();
        TaskScopeRevision targetPending = null!;
        _taskRepository.ExecuteInTransaction(() =>
        {
            TaskItem task = _taskRepository.GetTask(taskId)
                ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

            if (expectedRevision.HasValue)
            {
                _taskRepository.EnsureTaskRevision(taskId, expectedRevision.Value, "reject_expand_scope");
            }

            IReadOnlyList<TaskScopeRevision> allRevisions = _govRepository.GetScopeRevisions(taskId);
            TaskScopeRevision? found = pendingRevisionId.HasValue && pendingRevisionId.Value > 0
                ? allRevisions.FirstOrDefault(r => r.Id == pendingRevisionId.Value)
                    ?? throw new KeyNotFoundException($"找不到范围申请记录 #{pendingRevisionId.Value}。")
                : allRevisions.LastOrDefault(r => r.Status == Enum_ScopeRevisionStatus.Pending);

            if (found is null)
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前没有待处理的扩范围申请。");
            }

            if (found.Status != Enum_ScopeRevisionStatus.Pending)
            {
                throw new InvalidOperationException($"范围记录 #{found.Id} 当前状态为 {found.Status}，不可驳回。");
            }

            found.ApprovedBy = string.IsNullOrWhiteSpace(rejectedBy) ? "user" : rejectedBy.Trim();
            found.ApprovalSource = effectiveRejectionSource;
            found.ApprovalText = trimmedReason;
            found.Status = Enum_ScopeRevisionStatus.Rejected;
            _govRepository.UpdateScopeRevision(found);
            targetPending = found;

            task.UpdatedAtUtc = now;
            _taskRepository.UpdateTask(task);
            _taskRepository.AppendEvent(
                taskId,
                Enum_EventKind.SystemNotice,
                $"已驳回扩大修改范围申请 #{targetPending.Id}（裁决方：{targetPending.ApprovedBy} / {targetPending.ApprovalSource}）：{trimmedReason}",
                string.Join(", ", targetPending.AddedPaths));
        });

        _notifier.NotifyChanged($"task_scope_rejected:{taskId}", _config.RepositoryId);
        NotifyChildScopeDecision(
            taskId,
            callerFromTaskId,
            isUserChannel,
            Enum_MessageKind.Instruction,
            $"扩范围申请 #{targetPending.Id}（{string.Join("、", targetPending.AddedPaths)}）已被驳回（裁决方：{targetPending.ApprovedBy}）。请勿修改上述范围外文件，按以下指导继续处理：{trimmedReason}");
        return targetPending;
    }

    public TaskReviewRecord RecordReview(
        long taskId,
        Enum_ReviewVerdict verdict,
        string? baseRef,
        string candidateFingerprint,
        IReadOnlyDictionary<string, VcsFileEntry>? candidateFiles,
        string? reportPath,
        string? reportContent,
        IReadOnlyList<string>? findings,
        string reviewer,
        string reviewerRole)
    {
        if (verdict == Enum_ReviewVerdict.None)
        {
            throw new ArgumentException("评审结论不能为 None（请使用 Passed / NeedsChanges / Blocked）。", nameof(verdict));
        }

        string normalizedFingerprint = string.IsNullOrWhiteSpace(candidateFingerprint)
            ? throw new ArgumentException("candidateFingerprint 不能为空。", nameof(candidateFingerprint))
            : candidateFingerprint.Trim();
        candidateFingerprint = normalizedFingerprint;

        if (_taskRepository.GetTask(taskId) is null)
        {
            throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        }

        // 磁盘报告写入必须在 SQLite 事务锁（_syncRoot）之外完成。
        (string? normalizedReportPath, string? reportSha256) = ResolveAndPersistReportDocument(
            taskId,
            reportPath,
            reportContent,
            defaultFileName: "review-report.md",
            caption: "代码/产物评审报告");

        DateTimeOffset now = DateTimeOffset.UtcNow;
        Dictionary<string, VcsFileEntry> copiedCandidateFiles = candidateFiles is null
            ? new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase)
            : new Dictionary<string, VcsFileEntry>(candidateFiles, StringComparer.OrdinalIgnoreCase);
        List<string> normalizedFindings = findings?.Where(f => !string.IsNullOrWhiteSpace(f)).Select(f => f.Trim()).ToList() ?? [];
        string normalizedReviewer = string.IsNullOrWhiteSpace(reviewer) ? "agent" : reviewer.Trim();
        string normalizedReviewerRole = string.IsNullOrWhiteSpace(reviewerRole) ? "agent" : reviewerRole.Trim();

        TaskReviewRecord record = null!;
        _taskRepository.ExecuteInTransaction(() =>
        {
            TaskItem freshTask = _taskRepository.GetTask(taskId)
                ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

            record = new TaskReviewRecord
            {
                TaskId = taskId,
                ScopeRevision = freshTask.CurrentScopeRevision,
                BaseRef = string.IsNullOrWhiteSpace(baseRef) ? freshTask.BaselineCommitHash : baseRef.Trim(),
                CandidateFingerprint = candidateFingerprint,
                CandidateFiles = copiedCandidateFiles,
                PlanSha256 = freshTask.CurrentPlanSha256,
                Verdict = verdict,
                ReportPath = normalizedReportPath,
                ReportSha256 = reportSha256,
                Reviewer = normalizedReviewer,
                ReviewerRole = normalizedReviewerRole,
                Findings = normalizedFindings,
                ReviewedAtUtc = now
            };

            _govRepository.InsertReview(record);
            freshTask.LatestReviewVerdict = verdict;
            freshTask.LatestReviewCandidateHash = candidateFingerprint;
            freshTask.UpdatedAtUtc = now;
            _taskRepository.UpdateTask(freshTask);
            _taskRepository.AppendEvent(
                taskId,
                Enum_EventKind.ReviewRecorded,
                $"已记录评审结论：{verdict}（角色：{record.ReviewerRole}，候选指纹：{candidateFingerprint[..Math.Min(12, candidateFingerprint.Length)]}）",
                normalizedReportPath);
        });

        _notifier.NotifyChanged($"task_review_recorded:{taskId}", _config.RepositoryId);
        return record;
    }

    public TaskReviewRecord? TryRecordInlineSelfReviewForSubmit(
        TaskItem task,
        string? baseRef,
        string candidateFingerprint,
        IReadOnlyDictionary<string, VcsFileEntry>? candidateFiles,
        string? selfReviewSummary,
        string? completionSummary,
        IReadOnlyList<string>? reviewFindings)
    {
        ArgumentNullException.ThrowIfNull(task);
        if (_config.ReviewPolicy != Enum_ReviewPolicy.Agent || string.IsNullOrWhiteSpace(candidateFingerprint))
        {
            return null;
        }

        string normalizedFingerprint = candidateFingerprint.Trim();
        TaskParentAuditRound? latestAudit = _govRepository.GetLatestParentAuditRound(task.Id);
        if (latestAudit is { Verdict: Enum_ReviewVerdict.Passed } &&
            string.Equals(latestAudit.ParentCandidateFingerprint, normalizedFingerprint, StringComparison.OrdinalIgnoreCase))
        {
            return null;
        }

        IReadOnlyList<TaskReviewRecord> reviews = _govRepository.GetReviews(task.Id);
        // 安全底线：当前候选指纹若已有任何审阅记录（包括 Passed 或 NeedsChanges/Blocked），
        // 绝不自动覆盖——Passed 保持原记录，NeedsChanges/Blocked 留给 ValidateReviewForSubmit 严格拦截。
        if (reviews.Any(r => string.Equals(r.CandidateFingerprint, normalizedFingerprint, StringComparison.OrdinalIgnoreCase)))
        {
            return null;
        }

        // 若内联自检声明了显式阻塞级发现（[P0]/[P1]/[Blocker]/[Critical]），禁止自动登记 Passed 放行。
        if (HasExplicitBlockingInlineFinding(reviewFindings))
        {
            throw new GovernanceGateException(
                "REVIEW_NOT_PASSED",
                task.Id,
                "内联自检 reviewFindings 包含阻塞级问题（[P0]/[P1]/[Blocker]/[Critical]），禁止自动登记 Passed 交卷；请先修复阻塞项后再提交。",
                candidateFingerprint: normalizedFingerprint,
                suggestedActions:
                [
                    "修复所有阻塞级自检问题并重新提交验证",
                    $"agentboard gov record-review {task.Id} --verdict NeedsChanges -m \"记录待修复阻塞项\""
                ]);
        }

        string? effectiveSummary = !string.IsNullOrWhiteSpace(selfReviewSummary)
            ? selfReviewSummary.Trim()
            : (!string.IsNullOrWhiteSpace(completionSummary) ? completionSummary.Trim() : null);

        return RecordReview(
            taskId: task.Id,
            verdict: Enum_ReviewVerdict.Passed,
            baseRef: baseRef,
            candidateFingerprint: normalizedFingerprint,
            candidateFiles: candidateFiles,
            reportPath: null,
            reportContent: effectiveSummary,
            findings: reviewFindings,
            reviewer: "agent-submit-inline",
            reviewerRole: "agent");
    }

    private static bool HasExplicitBlockingInlineFinding(IReadOnlyList<string>? findings)
    {
        if (findings is null || findings.Count == 0)
        {
            return false;
        }

        foreach (string item in findings)
        {
            if (string.IsNullOrWhiteSpace(item))
            {
                continue;
            }

            string t = item.TrimStart();
            if (t.StartsWith("[P0]", StringComparison.OrdinalIgnoreCase) ||
                t.StartsWith("[P1]", StringComparison.OrdinalIgnoreCase) ||
                t.StartsWith("[Blocker]", StringComparison.OrdinalIgnoreCase) ||
                t.StartsWith("[Critical]", StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return false;
    }

    public void ValidateReviewForSubmit(TaskItem task, string currentCandidateFingerprint)
    {
        if (_config.ReviewPolicy == Enum_ReviewPolicy.None)
        {
            return;
        }

        if (_config.ReviewPolicy == Enum_ReviewPolicy.Agent)
        {
            TaskParentAuditRound? latestAudit = _govRepository.GetLatestParentAuditRound(task.Id);
            if (latestAudit is { Verdict: Enum_ReviewVerdict.Passed } &&
                string.Equals(latestAudit.ParentCandidateFingerprint, currentCandidateFingerprint, StringComparison.OrdinalIgnoreCase))
            {
                return;
            }

            IReadOnlyList<TaskParentAuditRound> allAudits = _govRepository.GetParentAuditRounds(task.Id);
            TaskParentAuditRound? matchingAudit = allAudits
                .Where(a => string.Equals(a.ParentCandidateFingerprint, currentCandidateFingerprint, StringComparison.OrdinalIgnoreCase))
                .OrderByDescending(a => a.RoundNumber)
                .ThenByDescending(a => a.Id)
                .FirstOrDefault();
            if (matchingAudit is { Verdict: Enum_ReviewVerdict.Passed })
            {
                return;
            }
        }

        // 优先按 currentCandidateFingerprint 查找该候选版本的最新评审记录（支持回滚到历史已审通过轮次时避免 REVIEW_STALE 死锁）
        IReadOnlyList<TaskReviewRecord> allReviews = _govRepository.GetReviews(task.Id);
        TaskReviewRecord? matchedReview = allReviews
            .Where(r => string.Equals(r.CandidateFingerprint, currentCandidateFingerprint, StringComparison.OrdinalIgnoreCase))
            .OrderByDescending(r => r.Id)
            .FirstOrDefault();

        if (matchedReview is not null)
        {
            if (matchedReview.Verdict != Enum_ReviewVerdict.Passed)
            {
                throw new GovernanceGateException(
                    "REVIEW_NOT_PASSED",
                    task.Id,
                    $"工单 #{task.Id} 当前候选版本的最近评审结论为 {matchedReview.Verdict}（非 Passed），不能交卷。",
                    candidateFingerprint: currentCandidateFingerprint,
                    suggestedActions: [$"修复评审意见后重新执行 agentboard gov record-review {task.Id} --verdict Passed"]);
            }

            if (_config.ReviewPolicy == Enum_ReviewPolicy.RequiredHuman &&
                !string.Equals(matchedReview.ReviewerRole, "user", StringComparison.OrdinalIgnoreCase))
            {
                throw new GovernanceGateException(
                    "HUMAN_REVIEW_REQUIRED",
                    task.Id,
                    $"仓库要求必须由人工签发评审通过结论（RequiredHuman），当前候选版本最新评审角色为 {matchedReview.ReviewerRole}。",
                    candidateFingerprint: currentCandidateFingerprint,
                    suggestedActions: ["请在看板界面由人工确认评审通过"]);
            }

            return;
        }

        TaskReviewRecord? latest = allReviews.OrderByDescending(r => r.Id).FirstOrDefault()
            ?? _govRepository.GetLatestReview(task.Id);
        if (latest is null)
        {
            throw new GovernanceGateException(
                "REVIEW_REQUIRED",
                task.Id,
                $"仓库评审策略为 {_config.ReviewPolicy}，工单 #{task.Id} 交卷前必须先完成评审并记录通过结论。",
                candidateFingerprint: currentCandidateFingerprint,
                suggestedActions: [$"agentboard gov record-review {task.Id} --verdict Passed"]);
        }

        if (latest.Verdict != Enum_ReviewVerdict.Passed)
        {
            throw new GovernanceGateException(
                "REVIEW_NOT_PASSED",
                task.Id,
                $"工单 #{task.Id} 最近评审结论为 {latest.Verdict}（非 Passed），不能交卷。",
                candidateFingerprint: currentCandidateFingerprint,
                suggestedActions: [$"修复评审意见后重新执行 agentboard gov record-review {task.Id} --verdict Passed"]);
        }

        if (!string.Equals(latest.CandidateFingerprint, currentCandidateFingerprint, StringComparison.OrdinalIgnoreCase))
        {
            string reviewedShort = latest.CandidateFingerprint[..Math.Min(12, latest.CandidateFingerprint.Length)];
            string currentShort = currentCandidateFingerprint[..Math.Min(12, currentCandidateFingerprint.Length)];
            throw new GovernanceGateException(
                "REVIEW_STALE",
                task.Id,
                $"工单 #{task.Id} 在评审通过后出现了新改动，旧评审已失效（已评审指纹 {reviewedShort}，当前指纹 {currentShort}），请针对最新候选版本重新评审。",
                candidateFingerprint: currentCandidateFingerprint,
                suggestedActions: [$"agentboard gov record-review {task.Id} --verdict Passed"]);
        }

        if (_config.ReviewPolicy == Enum_ReviewPolicy.RequiredHuman &&
            !string.Equals(latest.ReviewerRole, "user", StringComparison.OrdinalIgnoreCase))
        {
            throw new GovernanceGateException(
                "HUMAN_REVIEW_REQUIRED",
                task.Id,
                $"仓库要求必须由人工签发评审通过结论（RequiredHuman），当前最新评审角色为 {latest.ReviewerRole}。",
                candidateFingerprint: currentCandidateFingerprint,
                suggestedActions: ["请在看板界面由人工确认评审通过"]);
        }
    }

    public static bool HasEffectiveSubtasks(IEnumerable<TaskItem>? subtasks)
    {
        return subtasks?.Any(s => s.Status != Enum_TaskStatus.Cancelled) == true;
    }

    public static string ComputeParentAuditFingerprint(
        long parentTaskId,
        IEnumerable<TaskItem> subtasks,
        string? parentCandidateFingerprint = null)
    {
        StringBuilder sb = new();
        sb.Append($"parent:{parentTaskId}\n");
        foreach (TaskItem sub in subtasks
            .Where(s => s.Status != Enum_TaskStatus.Cancelled)
            .OrderBy(s => s.Id))
        {
            sb.Append($"sub:{sub.Id}|{(int)sub.Status}|{sub.MergedCommitHash ?? string.Empty}|{sub.DeliveredBranchHash ?? string.Empty}\n");
        }

        string candidatePart = string.IsNullOrWhiteSpace(parentCandidateFingerprint)
            ? "none"
            : parentCandidateFingerprint.Trim();
        sb.Append($"candidate:{candidatePart}");
        string sha = ComputeBytesSha256(Encoding.UTF8.GetBytes(sb.ToString()));
        return $"parent-audit:{sha[..32]}";
    }

    public TaskParentAuditRound RecordParentAuditRound(
        TaskItem task,
        IReadOnlyList<TaskItem> subtasks,
        Enum_ReviewVerdict verdict,
        string auditorId,
        string auditorRole = "independent_subagent",
        string? parentCandidateFingerprint = null,
        string? summary = null,
        IReadOnlyList<string>? findings = null,
        string? reportPath = null,
        string? reportContent = null,
        string? auditedCommitHash = null)
    {
        ArgumentNullException.ThrowIfNull(task);
        if (verdict == Enum_ReviewVerdict.None)
        {
            throw new ArgumentException("父单审计结论不能为 None（请使用 Passed / NeedsChanges / Blocked）。", nameof(verdict));
        }

        if (string.IsNullOrWhiteSpace(auditorId))
        {
            throw new ArgumentException("记录父单独立审计轮次必须提供唯一的独立审查子代理标识（auditorId）。", nameof(auditorId));
        }

        string trimmedAuditorId = auditorId.Trim();
        string normalizedRole = string.IsNullOrWhiteSpace(auditorRole) ? "independent_subagent" : auditorRole.Trim();
        List<string> normalizedFindings = findings?
            .Where(f => !string.IsNullOrWhiteSpace(f))
            .Select(f => f.Trim())
            .ToList() ?? [];
        string? normalizedSummary = string.IsNullOrWhiteSpace(summary) ? null : summary.Trim();

        if (verdict == Enum_ReviewVerdict.NeedsChanges &&
            normalizedFindings.Count == 0 &&
            normalizedSummary is null)
        {
            throw new ArgumentException("审计结论为 NeedsChanges 时必须填写发现的问题清单（findings）或整改说明（summary）。", nameof(findings));
        }

        if (_taskRepository.GetTask(task.Id) is null)
        {
            throw new KeyNotFoundException($"找不到工单 #{task.Id}。");
        }

        bool isUserRole = string.Equals(normalizedRole, "user", StringComparison.OrdinalIgnoreCase);
        string? trimmedReportPath = string.IsNullOrWhiteSpace(reportPath) ? null : reportPath.Trim();
        string? normalizedCandidateFp = string.IsNullOrWhiteSpace(parentCandidateFingerprint)
            ? null
            : parentCandidateFingerprint.Trim();
        string? normalizedCommitHash = string.IsNullOrWhiteSpace(auditedCommitHash) ? null : auditedCommitHash.Trim();
        string aggregateFingerprint = ComputeParentAuditFingerprint(task.Id, subtasks, normalizedCandidateFp);

        // 磁盘预写入与已有报告哈希均在 _syncRoot 之外完成，严禁持锁做文件 I/O。
        string? existingReportPath = null;
        string? existingReportSha256 = null;
        byte[]? preWrittenBytes = null;
        string? preWrittenSha256 = null;
        string? stagedTempPath = null;

        if (!string.IsNullOrWhiteSpace(reportContent))
        {
            preWrittenBytes = Encoding.UTF8.GetBytes(reportContent);
            preWrittenSha256 = ComputeBytesSha256(preWrittenBytes);
            stagedTempPath = _storageService.StageTempTextFile(task.Id, preWrittenBytes);
        }
        else if (!string.IsNullOrWhiteSpace(trimmedReportPath))
        {
            existingReportPath = trimmedReportPath;
            string? storageRel = _storageService.TryNormalizeTaskStoragePath(task.Id, trimmedReportPath);
            if (!string.IsNullOrWhiteSpace(storageRel))
            {
                string full = TaskAttachmentService.ResolvePathWithinTaskDir(
                    _storageService.GetTaskStorageDir(task.Id, createIfMissing: false),
                    storageRel);
                if (File.Exists(full))
                {
                    existingReportSha256 = ComputeFileSha256(full);
                    existingReportPath = storageRel;
                }
            }
        }

        TaskParentAuditRound round = null!;
        string persistedTaskTitle = task.Title;
        string? finalReportRelPath = null;
        byte[]? finalReportBytes = null;
        int committedRoundNumber = 0;

        try
        {
            _taskRepository.ExecuteInTransaction(() =>
            {
                TaskItem persistedTask = _taskRepository.GetTask(task.Id)
                    ?? throw new KeyNotFoundException($"找不到工单 #{task.Id}。");
                persistedTaskTitle = persistedTask.Title;

                IReadOnlyList<TaskParentAuditRound> existingRounds = _govRepository.GetParentAuditRounds(task.Id);
                int nextRound = (existingRounds.Count > 0 ? existingRounds.Max(r => r.RoundNumber) : 0) + 1;
                int maxRounds = Math.Max(1, _config.MaxParentAuditRounds);

                if (!isUserRole && nextRound > maxRounds)
                {
                    throw new GovernanceGateException(
                        "PARENT_AUDIT_ROUND_CAP_EXCEEDED",
                        task.Id,
                        $"父工单 #{task.Id} 已达到独立审计轮次上限（MaxParentAuditRounds={maxRounds}），物理禁止进入第 {nextRound} 轮无限循环；请由人工介入裁决或解决已阻塞的 [P0] 项。",
                        suggestedActions: ["由人工评估当前审计报告与未解 [P0] 项并拍板放行或返工"]);
                }

                if (!isUserRole &&
                    existingRounds.Any(r => string.Equals(r.AuditorId, trimmedAuditorId, StringComparison.OrdinalIgnoreCase)))
                {
                    throw new GovernanceGateException(
                        "PARENT_AUDIT_AUDITOR_REUSED",
                        task.Id,
                        $"第 {nextRound} 轮审计不能复用历史轮次的审查子代理标识 '{trimmedAuditorId}'，必须派遣全新的独立子代理重新审查。",
                        suggestedActions: ["派遣全新独立子代理重新审查，并传入本轮唯一的 auditorId"]);
                }

                // 分轮次硬收敛门禁：
                // - R1/R2（nextRound < maxRounds）：P0/P1 阻塞，P2/Nit 不阻塞（若仅有非阻塞项则直接放行 Passed）；
                // - 终审上限轮（nextRound == maxRounds）：仅允许真 [P0]（或显式 Blocked）阻塞并直接转 Blocked 升级人工；
                //   其余非 [P0] 项统一降级为 [Nit] 记入报告作 follow-up 并放行 Passed。
                Enum_ReviewVerdict effectiveVerdict = verdict;
                List<string> effectiveFindings = [.. normalizedFindings];
                string? effectiveSummary = normalizedSummary;
                int blockingCount;
                bool autoConvergedAtCap = false;
                bool escalatedToHuman = false;
                bool isCapRound = nextRound >= maxRounds;

                if (isCapRound && !isUserRole)
                {
                    int p0Count = CountTrueP0Findings(effectiveFindings);
                    if (p0Count == 0 && effectiveFindings.Count == 0 && !string.IsNullOrWhiteSpace(effectiveSummary))
                    {
                        p0Count = CountTrueP0Findings([effectiveSummary]);
                    }
                    if (verdict == Enum_ReviewVerdict.Blocked ||
                        (verdict == Enum_ReviewVerdict.NeedsChanges && p0Count > 0))
                    {
                        effectiveVerdict = Enum_ReviewVerdict.Blocked;
                        blockingCount = Math.Max(1, p0Count);
                        escalatedToHuman = true;
                        string escalationNote = $"已达审计上限（第 {nextRound}/{maxRounds} 轮）且仍有 {blockingCount} 项未解真 [P0] 阻塞问题，已自动暂停（Failed）并升级人工拍板。";
                        effectiveSummary = string.IsNullOrWhiteSpace(effectiveSummary)
                            ? escalationNote
                            : $"{effectiveSummary}（{escalationNote}）";
                    }
                    else if (verdict == Enum_ReviewVerdict.NeedsChanges)
                    {
                        List<string> downgradedFindings = new(effectiveFindings.Count);
                        foreach (string rawFinding in effectiveFindings)
                        {
                            IReadOnlyList<string> segments = SplitCompositeFindingSegments(rawFinding);
                            if (segments.Count == 0)
                            {
                                continue;
                            }

                            foreach (string seg in segments)
                            {
                                downgradedFindings.Add(IsNonBlockingFinding(seg)
                                    ? seg
                                    : $"[Nit][终审降级] {seg}");
                            }
                        }

                        effectiveFindings = downgradedFindings;
                        effectiveVerdict = Enum_ReviewVerdict.Passed;
                        blockingCount = 0;
                        autoConvergedAtCap = true;
                        string convergeNote = $"已达审计上限（第 {nextRound}/{maxRounds} 轮）且无真 [P0] 阻塞项，非 [P0] 建议已降级为 [Nit] 记入报告并自动收敛放行 Passed。";
                        effectiveSummary = string.IsNullOrWhiteSpace(effectiveSummary)
                            ? convergeNote
                            : $"{effectiveSummary}（{convergeNote}）";
                    }
                    else
                    {
                        blockingCount = 0;
                    }
                }
                else
                {
                    blockingCount = CountBlockingFindings(effectiveVerdict, effectiveFindings);
                    if (!isUserRole &&
                        effectiveVerdict == Enum_ReviewVerdict.NeedsChanges &&
                        effectiveFindings.Count > 0 &&
                        blockingCount == 0)
                    {
                        effectiveVerdict = Enum_ReviewVerdict.Passed;
                        string nonBlockingNote = $"第 {nextRound}/{maxRounds} 轮仅包含非阻塞项（[P2]/[P3]/[Nit]/[Info]/[Minor]），已自动收敛放行 Passed 并保留建议记录。";
                        effectiveSummary = string.IsNullOrWhiteSpace(effectiveSummary)
                            ? nonBlockingNote
                            : $"{effectiveSummary}（{nonBlockingNote}）";
                    }
                    else if (effectiveVerdict == Enum_ReviewVerdict.Blocked)
                    {
                        escalatedToHuman = true;
                    }
                }

                string? effectiveReportContent = reportContent;
                if (autoConvergedAtCap || escalatedToHuman)
                {
                    StringBuilder reportPatch = new();
                    if (!string.IsNullOrWhiteSpace(effectiveReportContent))
                    {
                        reportPatch.AppendLine(effectiveReportContent.TrimEnd());
                        reportPatch.AppendLine();
                    }
                    else
                    {
                        reportPatch.AppendLine($"# 父单第 {nextRound}/{maxRounds} 轮独立审计报告");
                        reportPatch.AppendLine();
                    }

                    reportPatch.AppendLine(isCapRound ? "## 终审上限轮收敛裁决" : "## 审计阻塞升级人工裁决");
                    reportPatch.AppendLine($"- 最终结论：`{effectiveVerdict}`（原始结论：`{verdict}`，轮次：{nextRound}/{maxRounds}）");
                    if (!string.IsNullOrWhiteSpace(effectiveSummary))
                    {
                        reportPatch.AppendLine($"- 说明：{effectiveSummary}");
                    }
                    if (effectiveFindings.Count > 0)
                    {
                        reportPatch.AppendLine(autoConvergedAtCap ? "- 降级留档 Follow-Up（非阻塞）：" : "- 未解 [P0] / 阻塞项：");
                        foreach (string item in effectiveFindings)
                        {
                            reportPatch.AppendLine($"  - {item}");
                        }
                    }
                    effectiveReportContent = reportPatch.ToString();
                }

                string? normalizedReportPath;
                string? reportSha256;
                if (!string.IsNullOrWhiteSpace(effectiveReportContent))
                {
                    string defaultFileName = $"audit-round-{nextRound}.md";
                    normalizedReportPath = !string.IsNullOrWhiteSpace(trimmedReportPath)
                        ? (_storageService.TryNormalizeTaskStoragePath(task.Id, trimmedReportPath) ?? defaultFileName)
                        : defaultFileName;
                    if (preWrittenBytes is not null &&
                        preWrittenSha256 is not null &&
                        string.Equals(effectiveReportContent, reportContent, StringComparison.Ordinal))
                    {
                        finalReportBytes = preWrittenBytes;
                        reportSha256 = preWrittenSha256;
                    }
                    else
                    {
                        finalReportBytes = Encoding.UTF8.GetBytes(effectiveReportContent);
                        reportSha256 = ComputeBytesSha256(finalReportBytes);
                    }
                    finalReportRelPath = normalizedReportPath;
                }
                else
                {
                    normalizedReportPath = existingReportPath;
                    reportSha256 = existingReportSha256;
                    finalReportBytes = null;
                    finalReportRelPath = null;
                }

                DateTimeOffset now = DateTimeOffset.UtcNow;
                round = new TaskParentAuditRound
                {
                    TaskId = task.Id,
                    RoundNumber = nextRound,
                    AuditorId = trimmedAuditorId,
                    AuditorRole = normalizedRole,
                    AggregateFingerprint = aggregateFingerprint,
                    ParentCandidateFingerprint = normalizedCandidateFp,
                    AuditedCommitHash = normalizedCommitHash,
                    BlockingFindingsCount = blockingCount,
                    Verdict = effectiveVerdict,
                    Summary = effectiveSummary,
                    Findings = effectiveFindings,
                    ReportPath = normalizedReportPath,
                    ReportSha256 = reportSha256,
                    AuditedAtUtc = now
                };

                _govRepository.InsertParentAuditRound(round);

                IReadOnlyList<TaskRoundRecord> ledgerRounds = _govRepository.GetRounds(task.Id);
                int nextLedgerRound = (ledgerRounds.Count > 0 ? ledgerRounds.Max(r => r.RoundNumber) : 0) + 1;
                _govRepository.InsertOrUpdateRound(new TaskRoundRecord
                {
                    TaskId = task.Id,
                    RoundNumber = nextLedgerRound,
                    TriggerEvent = "ParentAuditRound",
                    PlanVersion = persistedTask.CurrentPlanVersion,
                    ScopeRevision = persistedTask.CurrentScopeRevision,
                    CandidateFingerprint = aggregateFingerprint,
                    ReviewVerdict = effectiveVerdict,
                    Unresolved = effectiveFindings,
                    OpenedAtUtc = now,
                    ClosedAtUtc = now
                });

                persistedTask.UpdatedAtUtc = now;
                if (escalatedToHuman &&
                    !TaskStateMachine.IsTerminal(persistedTask.Status) &&
                    persistedTask.Status != Enum_TaskStatus.Failed)
                {
                    string blockReason = isCapRound
                        ? $"父单独立审计达上限（第 {nextRound}/{maxRounds} 轮）且存在未解 [P0] 阻塞项，已自动暂停（Failed）并升级人工拍板。"
                        : $"父单独立审计（第 {nextRound}/{maxRounds} 轮）被标为 Blocked，已自动暂停（Failed）并升级人工拍板。";
                    persistedTask.Status = Enum_TaskStatus.Failed;
                    persistedTask.LastError = blockReason;
                    persistedTask.WaitingSinceUtc = null;
                    persistedTask.WaitTimeoutAtUtc = null;
                    persistedTask.WaitingForTaskIds = [];
                    persistedTask.WaitKind = Enum_WaitKind.None;
                    persistedTask.WaitResumeStatus = null;
                    persistedTask.WaitReason = null;

                    task.Status = Enum_TaskStatus.Failed;
                    task.LastError = blockReason;
                    task.WaitingSinceUtc = null;
                    task.WaitTimeoutAtUtc = null;
                    task.WaitingForTaskIds = [];
                    task.WaitKind = Enum_WaitKind.None;
                    task.WaitResumeStatus = null;
                    task.WaitReason = null;

                    _taskRepository.RecordStageTransition(
                        task.Id,
                        Enum_TaskStatus.Failed,
                        now,
                        isCapRound ? "父单审计上限未解P0升级人工" : "父单审计阻塞升级人工");
                    _taskRepository.AppendEvent(
                        task.Id,
                        Enum_EventKind.BlockedReported,
                        blockReason,
                        effectiveSummary ?? normalizedReportPath);
                }

                task.UpdatedAtUtc = now;
                _taskRepository.UpdateTask(persistedTask);
                _taskRepository.AppendEvent(
                    task.Id,
                    Enum_EventKind.ParentAuditRecorded,
                    $"第 {nextRound}/{maxRounds} 轮父单独立审计：{effectiveVerdict}（审查子代理：{trimmedAuditorId}，问题数：{effectiveFindings.Count}，阻塞项：{blockingCount}）",
                    effectiveSummary ?? normalizedReportPath);
                committedRoundNumber = nextRound;
            });

            // 事务提交分配轮次后，在 _syncRoot 外将临时报告原子移动/落盘到最终路径（audit-round-{n}.md）。
            if (finalReportBytes is not null && !string.IsNullOrWhiteSpace(finalReportRelPath))
            {
                string tempToCommit;
                if (stagedTempPath is not null && ReferenceEquals(finalReportBytes, preWrittenBytes))
                {
                    tempToCommit = stagedTempPath;
                }
                else
                {
                    if (stagedTempPath is not null)
                    {
                        File.WriteAllBytes(stagedTempPath, finalReportBytes);
                        tempToCommit = stagedTempPath;
                    }
                    else
                    {
                        tempToCommit = _storageService.StageTempTextFile(task.Id, finalReportBytes);
                        stagedTempPath = tempToCommit;
                    }
                }

                _storageService.CommitStagedTextDocument(
                    task.Id,
                    tempToCommit,
                    finalReportRelPath,
                    finalReportBytes,
                    $"父单第 {committedRoundNumber} 轮独立审计报告");
                stagedTempPath = null;
            }
        }
        finally
        {
            if (!string.IsNullOrWhiteSpace(stagedTempPath) && File.Exists(stagedTempPath))
            {
                try
                {
                    File.Delete(stagedTempPath);
                }
                catch
                {
                    // 忽略临时文件清理异常。
                }
            }
        }

        _knowledgeService?.TryIndexParentAuditQuietly(round, persistedTaskTitle);
        _notifier.NotifyChanged($"task_parent_audit_recorded:{task.Id}", _config.RepositoryId);
        return round;
    }

    /// <summary>
    /// 判断单条审计意见是否属于非阻塞级别（兼容 [P2]/[P2-1]/[P2:]/[P3-1]/[Nit-1]/[Info-1]/[Minor-1] 等带编号前缀）。
    /// </summary>
    public static bool IsNonBlockingFinding(string? finding)
    {
        if (string.IsNullOrWhiteSpace(finding))
        {
            return true;
        }

        return NonBlockingFindingPrefixRegex().IsMatch(finding.TrimStart());
    }

    /// <summary>
    /// 判断单条审计意见是否明确标注为真 [P0]（崩溃/数据损坏/安全绕过/死锁/功能回归）。
    /// </summary>
    public static bool IsTrueP0Finding(string? finding)
    {
        if (string.IsNullOrWhiteSpace(finding))
        {
            return false;
        }

        return TrueP0FindingPrefixRegex().IsMatch(finding.TrimStart());
    }

    /// <summary>
    /// 仅在分号（; / ；）或换行（\r / \n）后紧跟明确严重度标签（如 [P0]/[P1]/[P2]/[Nit] 等）的边界拆分复合审计意见，
    /// 既防止单条拼接的 "[Nit]...; [P0]..." 吞掉阻塞项，又避免将单条意见正文中的普通分号/代码分号误拆成无前缀阻塞残片。
    /// </summary>
    public static IReadOnlyList<string> SplitCompositeFindingSegments(string? finding)
    {
        if (string.IsNullOrWhiteSpace(finding))
        {
            return [];
        }

        string trimmed = finding.Trim();
        string[] rawParts = CompositeFindingBoundaryRegex().Split(trimmed);
        List<string> segments = new(rawParts.Length);
        foreach (string part in rawParts)
        {
            string cleaned = part.Trim();
            if (cleaned.Length > 0)
            {
                segments.Add(cleaned);
            }
        }

        return segments;
    }

    /// <summary>
    /// 统计明确标注为真 [P0] 的审计意见条数（先拆分分号/换行拼接的复合条目再逐条分类）。
    /// </summary>
    public static int CountTrueP0Findings(IReadOnlyList<string>? findings)
    {
        if (findings is null || findings.Count == 0)
        {
            return 0;
        }

        int count = 0;
        foreach (string item in findings)
        {
            foreach (string segment in SplitCompositeFindingSegments(item))
            {
                if (IsTrueP0Finding(segment))
                {
                    count++;
                }
            }
        }

        return count;
    }

    /// <summary>
    /// 统计父单独立审计轮次中的阻塞级问题数（先按 ; / ； / \n 拆分复合条目，再排除 [P2]/[P3]/[Nit]/[Info]/[Minor] 及带编号变体开头的非阻塞建议）。
    /// </summary>
    public static int CountBlockingFindings(Enum_ReviewVerdict verdict, IReadOnlyList<string>? findings)
    {
        if (verdict == Enum_ReviewVerdict.Passed)
        {
            return 0;
        }

        if (findings is null || findings.Count == 0)
        {
            return verdict == Enum_ReviewVerdict.NeedsChanges || verdict == Enum_ReviewVerdict.Blocked ? 1 : 0;
        }

        int blocking = 0;
        foreach (string item in findings)
        {
            foreach (string segment in SplitCompositeFindingSegments(item))
            {
                if (!IsNonBlockingFinding(segment))
                {
                    blocking++;
                }
            }
        }

        return blocking;
    }

    public void ValidateParentAuditForClosure(
        TaskItem task,
        IReadOnlyList<TaskItem> subtasks,
        string? parentCandidateFingerprint = null)
    {
        if (!_config.RequireParentAuditRound || !HasEffectiveSubtasks(subtasks))
        {
            return;
        }

        string currentFingerprint = ComputeParentAuditFingerprint(task.Id, subtasks, parentCandidateFingerprint);
        TaskParentAuditRound? latest = _govRepository.GetLatestParentAuditRound(task.Id);
        if (latest is null)
        {
            throw new GovernanceGateException(
                "PARENT_AUDIT_REQUIRED",
                task.Id,
                $"仓库已开启父单独立审计轮次（RequireParentAuditRound=true），父工单 #{task.Id} 收尾前必须派遣独立子代理审查完整改动（清理技术债与不干净的程序边界）并达成共识。",
                candidateFingerprint: currentFingerprint,
                suggestedActions: [$"执行 agentboard audit run {task.Id} 或派遣独立子代理后执行 agentboard audit record {task.Id} --verdict Passed"]);
        }

        if (latest.Verdict == Enum_ReviewVerdict.Blocked)
        {
            throw new GovernanceGateException(
                "PARENT_AUDIT_BLOCKED",
                task.Id,
                $"父工单 #{task.Id} 第 {latest.RoundNumber} 轮独立审计结论为 Blocked（存在未解真 [P0] 阻塞项），已升级人工拍板，禁止自动收尾。",
                candidateFingerprint: currentFingerprint,
                suggestedActions: ["由人工裁决处理未解 [P0] 阻塞项或介入放行"]);
        }

        if (latest.Verdict != Enum_ReviewVerdict.Passed)
        {
            throw new GovernanceGateException(
                "PARENT_AUDIT_NOT_PASSED",
                task.Id,
                $"父工单 #{task.Id} 第 {latest.RoundNumber} 轮独立审计结论为 {latest.Verdict}（非 Passed），尚未达成共识，禁止收尾。请由父单修正阻塞问题并派遣新的独立子代理重新审查。",
                candidateFingerprint: currentFingerprint,
                suggestedActions: [$"修正阻塞项后执行 agentboard audit run {task.Id} 或派新子代理执行 agentboard audit record {task.Id} --verdict Passed"]);
        }

        if (!string.Equals(latest.AggregateFingerprint, currentFingerprint, StringComparison.OrdinalIgnoreCase))
        {
            string auditedShort = latest.AggregateFingerprint[..Math.Min(18, latest.AggregateFingerprint.Length)];
            string currentShort = currentFingerprint[..Math.Min(18, currentFingerprint.Length)];
            throw new GovernanceGateException(
                "PARENT_AUDIT_STALE",
                task.Id,
                $"父工单 #{task.Id} 在第 {latest.RoundNumber} 轮独立审计通过后出现了新的子单交付或父单改动，旧共识已失效（已审计指纹 {auditedShort}，当前指纹 {currentShort}），必须派遣新的独立子代理重新审查直到达成共识。",
                candidateFingerprint: currentFingerprint,
                suggestedActions: [$"执行 agentboard audit run {task.Id} 或派新子代理复审最新改动"]);
        }
    }

    public TaskRoundRecord RecordSubmittedCandidate(
        TaskItem task,
        VcsCandidateSnapshot candidate,
        IReadOnlyList<string>? unresolved = null)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        IReadOnlyList<TaskRoundRecord> rounds = _govRepository.GetRounds(task.Id);
        int nextRound = (rounds.Count > 0 ? rounds.Max(r => r.RoundNumber) : 0) + 1;
        TaskRoundRecord round = new()
        {
            TaskId = task.Id,
            RoundNumber = nextRound,
            TriggerEvent = "SubmittedForDelivery",
            PlanVersion = task.CurrentPlanVersion,
            ScopeRevision = task.CurrentScopeRevision,
            CandidateFingerprint = candidate.Fingerprint,
            SubmittedBaselineId = candidate.BaselineId,
            SubmittedCandidateFiles = new Dictionary<string, VcsFileEntry>(candidate.Files, StringComparer.OrdinalIgnoreCase),
            OutOfScopeCount = 0,
            ReviewVerdict = task.LatestReviewVerdict,
            Unresolved = unresolved?.Where(u => !string.IsNullOrWhiteSpace(u)).Select(u => u.Trim()).ToList() ?? [],
            OpenedAtUtc = now
        };
        _govRepository.InsertOrUpdateRound(round);
        return round;
    }

    public TaskDeliveredChangeSet RecordDeliveredChangeSet(
        TaskItem task,
        Enum_VcsKind vcsKind,
        VcsApplyResult applyResult,
        VcsCandidateSnapshot? submittedCandidate)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        string note = applyResult.AutoMergedFiles.Count > 0
            ? $"主干并行推进触发 Git 自动三方合并 {applyResult.AutoMergedFiles.Count} 个文件：{string.Join("、", applyResult.AutoMergedFiles.Take(6))}"
            : "交付文件哈希校验与交卷候选版本完全一致。";

        TaskDeliveredChangeSet record = new()
        {
            TaskId = task.Id,
            VcsKind = vcsKind,
            BaselineId = task.BaselineCommitHash ?? submittedCandidate?.BaselineId,
            DeliveredRef = applyResult.DeliveredRef ?? string.Empty,
            TreeOrManifestHash = applyResult.TreeOrManifestHash ?? string.Empty,
            Files = new Dictionary<string, VcsFileEntry>(applyResult.DeliveredFiles, StringComparer.OrdinalIgnoreCase),
            SubmittedFiles = submittedCandidate is not null
                ? new Dictionary<string, VcsFileEntry>(submittedCandidate.Files, StringComparer.OrdinalIgnoreCase)
                : new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase),
            AutoMergedFiles = [.. applyResult.AutoMergedFiles],
            ByteVerified = true,
            VerificationNote = note,
            DeliveredAtUtc = now
        };

        _taskRepository.ExecuteInTransaction(() =>
        {
            _govRepository.InsertDeliveredChangeSet(record);
            _taskRepository.BumpTaskRevision(task.Id, reason: "delivery_verified");
            _taskRepository.AppendEvent(
                task.Id,
                Enum_EventKind.DeliveryVerified,
                $"已完成交付字节校验（共 {record.Files.Count} 个文件，引用：{record.DeliveredRef[..Math.Min(12, record.DeliveredRef.Length)]}）。",
                note);

            TaskRoundRecord? latestRound = _govRepository.GetLatestRound(task.Id);
            if (latestRound is not null && latestRound.ClosedAtUtc is null)
            {
                latestRound.DeliveredRef = record.DeliveredRef;
                latestRound.ClosedAtUtc = now;
                _govRepository.InsertOrUpdateRound(latestRound);
            }
        });

        return record;
    }

    public void RecordDeliveryMismatch(TaskItem task, string reason, string? detail = null)
    {
        _taskRepository.AppendEvent(task.Id, Enum_EventKind.DeliveryMismatch, reason, detail);
        NotifyParentEscalation(
            task,
            $"子工单 #{task.Id}《{task.Title}》交付校验失败需要审核：{reason}",
            escalationKind: "DeliveryVerificationFailed",
            reason: reason);
    }

    public TaskRoundRecord? GetLatestSubmittedRound(long taskId)
    {
        return _govRepository.GetRounds(taskId)
            .FirstOrDefault(r => !string.IsNullOrWhiteSpace(r.CandidateFingerprint) &&
                                 string.Equals(r.TriggerEvent, "SubmittedForDelivery", StringComparison.Ordinal));
    }

    public void NotifyParentEscalation(
        TaskItem childTask,
        string message,
        string escalationKind = "Notice",
        long? pendingScopeRevisionId = null,
        IReadOnlyList<string>? requestedPaths = null,
        string? reason = null)
    {
        if (!childTask.ParentTaskId.HasValue || _messageService is null || string.IsNullOrWhiteSpace(message))
        {
            return;
        }

        long parentId = childTask.ParentTaskId.Value;
        string trimmed = message.Trim();
        bool sentNewMessage = false;
        try
        {
            IReadOnlyList<TaskMessage> unread = _messageService.GetMessages(parentId, unreadOnly: true);
            if (!unread.Any(m => m.FromTaskId == childTask.Id && string.Equals(m.Content, trimmed, StringComparison.Ordinal)))
            {
                _messageService.SendMessage(parentId, new SendTaskMessageRequest
                {
                    FromTaskId = childTask.Id,
                    SenderRole = Enum_MessageSenderRole.System,
                    Kind = Enum_MessageKind.Notice,
                    Content = trimmed
                });
                sentNewMessage = true;
            }
        }
        catch
        {
            // 父单不存在或写入失败时不阻断主流程。
            return;
        }

        if (sentNewMessage && ParentEscalationRaised is not null)
        {
            try
            {
                ParentEscalationRaised.Invoke(new ParentEscalationEvent
                {
                    ParentTaskId = parentId,
                    ChildTaskId = childTask.Id,
                    ChildTaskTitle = childTask.Title,
                    EscalationKind = escalationKind,
                    Summary = trimmed,
                    PendingScopeRevisionId = pendingScopeRevisionId,
                    RequestedPaths = requestedPaths is null ? [] : [.. requestedPaths],
                    Reason = reason
                });
            }
            catch
            {
                // 自动唤醒父单失败不阻断核心治理落库。
            }
        }
    }

    private void NotifyChildScopeDecision(
        long childTaskId,
        long? fromTaskId,
        bool isUserChannel,
        Enum_MessageKind kind,
        string content)
    {
        if (_messageService is null || string.IsNullOrWhiteSpace(content))
        {
            return;
        }

        try
        {
            _messageService.SendMessage(childTaskId, new SendTaskMessageRequest
            {
                FromTaskId = fromTaskId,
                SenderRole = isUserChannel ? Enum_MessageSenderRole.User : Enum_MessageSenderRole.Agent,
                Kind = kind,
                Content = content
            });
        }
        catch
        {
            // 子单消息投递失败不影响范围审批状态。
        }
    }

    public TaskGovernanceDetail GetGovernanceDetail(long taskId)
    {
        TaskItem task = _taskRepository.GetTask(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        IReadOnlyList<TaskPlanVersion> planVersions = _govRepository.GetPlanVersions(taskId);
        IReadOnlyList<TaskScopeRevision> scopeRevisions = _govRepository.GetScopeRevisions(taskId);
        IReadOnlyList<TaskReviewRecord> reviews = _govRepository.GetReviews(taskId);
        TaskDeliveredChangeSet? latestDelivery = _govRepository.GetLatestDeliveredChangeSet(taskId);
        IReadOnlyList<TaskRoundRecord> rounds = _govRepository.GetRounds(taskId);
        IReadOnlyList<TaskParentAuditRound> parentAuditRounds = _govRepository.GetParentAuditRounds(taskId);
        TaskParentAuditRound? latestParentAudit = parentAuditRounds.FirstOrDefault();
        List<TaskItem> subtasks = _taskRepository.GetAllTasks().Where(t => t.ParentTaskId == taskId).ToList();
        bool hasEffectiveSubtasks = HasEffectiveSubtasks(subtasks);
        bool requireParentAudit = _config.RequireParentAuditRound && hasEffectiveSubtasks;
        bool parentAuditStale = IsParentAuditStale(task, subtasks, latestParentAudit);
        bool parentAuditSatisfied = !requireParentAudit ||
            (latestParentAudit is { Verdict: Enum_ReviewVerdict.Passed } && !parentAuditStale);

        return new TaskGovernanceDetail
        {
            TaskId = taskId,
            TaskRevision = task.Revision,
            ScopeEnforcement = _config.ScopeEnforcement,
            ReviewPolicy = _config.ReviewPolicy,
            AllowAgentSelfExpandScope = _config.AllowAgentSelfExpandScope,
            LatestPlanVersion = planVersions.FirstOrDefault(),
            PlanVersions = planVersions,
            CumulativeAllowedScopes = [.. task.AllowedScopes],
            ExcludedScopes = [.. task.ExcludedScopes],
            ScopeRevisions = scopeRevisions,
            LatestReview = reviews.FirstOrDefault(),
            Reviews = reviews,
            LatestDelivery = latestDelivery,
            Rounds = rounds,
            RequireParentAuditRound = requireParentAudit,
            LatestParentAudit = latestParentAudit,
            ParentAuditRounds = parentAuditRounds,
            ParentAuditSatisfied = parentAuditSatisfied,
            ParentAuditStale = parentAuditStale
        };
    }

    public TaskGovernanceSummary BuildCompactSummary(
        TaskItem task,
        string? currentCandidateFingerprint = null,
        IReadOnlyList<TaskItem>? subtasks = null)
    {
        TaskReviewRecord? latestReview = _govRepository.GetLatestReview(task.Id);
        bool stale = latestReview is not null &&
            !string.IsNullOrWhiteSpace(currentCandidateFingerprint) &&
            !string.Equals(latestReview.CandidateFingerprint, currentCandidateFingerprint, StringComparison.OrdinalIgnoreCase);

        IReadOnlyDictionary<long, int> pendingMap = _govRepository.GetPendingExpandCountsByTask();
        pendingMap.TryGetValue(task.Id, out int pendingCount);
        TaskDeliveredChangeSet? delivery = _govRepository.GetLatestDeliveredChangeSet(task.Id);

        IReadOnlyList<TaskItem> resolvedSubtasks = subtasks
            ?? _taskRepository.GetAllTasks().Where(t => t.ParentTaskId == task.Id).ToList();
        bool hasEffectiveSubtasks = HasEffectiveSubtasks(resolvedSubtasks);
        IReadOnlyList<TaskParentAuditRound> parentAuditRounds = _govRepository.GetParentAuditRounds(task.Id);
        TaskParentAuditRound? latestParentAudit = parentAuditRounds.FirstOrDefault();
        bool parentAuditStale = IsParentAuditStale(task, resolvedSubtasks, latestParentAudit, currentCandidateFingerprint);

        return new TaskGovernanceSummary
        {
            TaskRevision = task.Revision,
            PlanVersion = task.CurrentPlanVersion,
            PlanSha256 = task.CurrentPlanSha256,
            ScopeRevision = task.CurrentScopeRevision,
            AllowedScopeCount = task.AllowedScopes.Count,
            ExcludedScopeCount = task.ExcludedScopes.Count,
            PendingExpandCount = pendingCount,
            LatestReviewVerdict = task.LatestReviewVerdict,
            LatestReviewStale = stale,
            DeliveredByteVerified = delivery?.ByteVerified ?? false,
            RequireParentAuditRound = _config.RequireParentAuditRound && hasEffectiveSubtasks,
            ParentAuditRoundCount = parentAuditRounds.Count,
            LatestParentAuditVerdict = latestParentAudit?.Verdict ?? Enum_ReviewVerdict.None,
            LatestParentAuditorId = latestParentAudit?.AuditorId,
            LatestParentAuditReportPath = latestParentAudit?.ReportPath,
            LatestParentAuditCommitHash = latestParentAudit?.AuditedCommitHash,
            LatestParentAuditBlockingCount = latestParentAudit?.BlockingFindingsCount ?? 0,
            LatestParentAuditFindings = latestParentAudit?.Findings is { Count: > 0 } ? [.. latestParentAudit.Findings] : [],
            ParentAuditStale = parentAuditStale
        };
    }

    private (string? ReportPath, string? ReportSha256) ResolveAndPersistReportDocument(
        long taskId,
        string? reportPath,
        string? reportContent,
        string defaultFileName,
        string caption)
    {
        string? normalizedReportPath = string.IsNullOrWhiteSpace(reportPath) ? null : reportPath.Trim();
        string? reportSha256 = null;
        if (!string.IsNullOrWhiteSpace(reportContent))
        {
            string targetRel = !string.IsNullOrWhiteSpace(normalizedReportPath)
                ? (_storageService.TryNormalizeTaskStoragePath(taskId, normalizedReportPath) ?? defaultFileName)
                : defaultFileName;
            _storageService.WriteTextDocument(taskId, targetRel, reportContent, caption);
            normalizedReportPath = targetRel;
            byte[] bytes = Encoding.UTF8.GetBytes(reportContent);
            reportSha256 = ComputeBytesSha256(bytes);
        }
        else if (!string.IsNullOrWhiteSpace(normalizedReportPath))
        {
            string? storageRel = _storageService.TryNormalizeTaskStoragePath(taskId, normalizedReportPath);
            if (!string.IsNullOrWhiteSpace(storageRel))
            {
                string full = TaskAttachmentService.ResolvePathWithinTaskDir(
                    _storageService.GetTaskStorageDir(taskId, createIfMissing: false),
                    storageRel);
                if (File.Exists(full))
                {
                    reportSha256 = ComputeFileSha256(full);
                    normalizedReportPath = storageRel;
                }
            }
        }

        return (normalizedReportPath, reportSha256);
    }

    private static bool IsParentAuditStale(
        TaskItem task,
        IReadOnlyList<TaskItem> subtasks,
        TaskParentAuditRound? latestAudit,
        string? currentCandidateFingerprint = null)
    {
        if (latestAudit is null)
        {
            return false;
        }

        if (currentCandidateFingerprint is null && !string.IsNullOrWhiteSpace(task.WorktreePath))
        {
            if (string.IsNullOrWhiteSpace(latestAudit.ParentCandidateFingerprint))
            {
                return true;
            }

            string subtaskCheckFp = ComputeParentAuditFingerprint(task.Id, subtasks, latestAudit.ParentCandidateFingerprint);
            return !string.Equals(latestAudit.AggregateFingerprint, subtaskCheckFp, StringComparison.OrdinalIgnoreCase);
        }

        string expectedFp = ComputeParentAuditFingerprint(task.Id, subtasks, currentCandidateFingerprint);
        return !string.Equals(latestAudit.AggregateFingerprint, expectedFp, StringComparison.OrdinalIgnoreCase);
    }

    private void UpdateLatestRoundOutOfScopeCount(TaskItem task, int count, string? candidateFingerprint)
    {
        TaskRoundRecord? latest = _govRepository.GetLatestRound(task.Id);
        if (latest is not null && latest.ClosedAtUtc is null)
        {
            latest.OutOfScopeCount = count;
            if (!string.IsNullOrWhiteSpace(candidateFingerprint))
            {
                latest.CandidateFingerprint = candidateFingerprint;
            }
            _govRepository.InsertOrUpdateRound(latest);
        }
    }

    private int GetMaxRevisionNumber(long taskId)
    {
        IReadOnlyList<TaskScopeRevision> revisions = _govRepository.GetScopeRevisions(taskId);
        return revisions.Count > 0 ? revisions.Max(r => r.Revision) : 0;
    }

    private static void EnsureNoExcludedIntersection(
        TaskItem task,
        IReadOnlyList<string> candidatePatterns,
        string? evidenceRepairDiagnostic = null)
    {
        if (task.ExcludedScopes.Count == 0)
        {
            return;
        }

        ScopeRuleSetProxy excludedCheck = new(task.ExcludedScopes);
        List<string> hits = [];
        foreach (string pattern in candidatePatterns)
        {
            string probe = pattern.TrimEnd('/');
            if (excludedCheck.Matches(probe) ||
                task.ExcludedScopes.Any(ex => string.Equals(
                    ScopePathMatcher.NormalizePath(ex, allowTrailingSlash: true),
                    ScopePathMatcher.NormalizePath(pattern, allowTrailingSlash: true),
                    StringComparison.OrdinalIgnoreCase)))
            {
                hits.Add(pattern);
            }
        }

        if (hits.Count > 0)
        {
            List<string> suggestedActions = task.ParentTaskId.HasValue
                ?
                [
                    "优先保留黑名单不动，采用兼容方案或留待后续子单处理",
                    $"如确因跨模块编译或契约破坏需统筹裁决，请执行 `agentboard msg send {task.ParentTaskId.Value} --from-task-id {task.Id} --kind Question -m \"说明命中黑名单的文件与原因\"` 请示父单（服务端会自动唤醒父单设计师），随后执行 `agentboard collab wait {task.Id} --reason \"等待父单裁决\"`"
                ]
                :
                [
                    "禁止修改黑名单（ExcludedScopes）内文件，请回退越界改动或改用兼容实现",
                    "如确需调整黑名单范围，请说明原因交由人工在工单进入执行前或重新拆单调整"
                ];

            string diagnosticSuffix = string.IsNullOrWhiteSpace(evidenceRepairDiagnostic)
                ? string.Empty
                : $"（证据驱动测试自愈未放行：{evidenceRepairDiagnostic}）";
            throw new GovernanceGateException(
                "EXCLUDED_SCOPE_FORBIDDEN",
                task.Id,
                $"申请的路径与已排除黑名单（ExcludedScopes）冲突，不允许扩范围：{string.Join("、", hits)}{diagnosticSuffix}",
                excludedViolations: hits,
                suggestedActions: suggestedActions);
        }
    }

    public TaskScaleWaiver GrantScaleWaiver(
        long taskId,
        string reason,
        string grantedBy,
        string? candidateFingerprint = null,
        int? maxAddedTestMethods = null,
        int? maxAddedTestLines = null,
        int? maxTotalAddedTestFiles = null,
        bool allowUnbounded = false,
        string approvalSource = "user:ui",
        long? callerFromTaskId = null)
    {
        if (string.IsNullOrWhiteSpace(reason))
        {
            throw new ArgumentException("授予测试规模豁免必须提供明确理由（reason）。", nameof(reason));
        }

        BoardConfigHotReloader.TryRefreshMainConfigInPlace(_config);

        if (maxAddedTestMethods is <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(maxAddedTestMethods), "豁免上限 maxAddedTestMethods 必须为正整数。");
        }

        if (maxAddedTestLines is <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(maxAddedTestLines), "豁免上限 maxAddedTestLines 必须为正整数。");
        }

        if (maxTotalAddedTestFiles is <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(maxTotalAddedTestFiles), "豁免上限 maxTotalAddedTestFiles 必须为正整数。");
        }

        if (!allowUnbounded && !maxAddedTestMethods.HasValue && !maxAddedTestLines.HasValue && !maxTotalAddedTestFiles.HasValue)
        {
            throw new ArgumentException("授予定量测试规模豁免须显式指定至少一项正整数上限（maxAddedTestMethods / maxAddedTestLines / maxTotalAddedTestFiles），或经看板 UI 明确传入 allowUnbounded=true。");
        }

        TaskItem task = _taskRepository.GetTask(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        string effectiveApprovalSource = ResolveEffectiveApprovalSource(approvalSource);
        bool isUserChannel = IsHumanApprovalSource(effectiveApprovalSource);
        if (!isUserChannel)
        {
            if (callerFromTaskId.HasValue && callerFromTaskId.Value == taskId)
            {
                throw new InvalidOperationException("不允许施工工单自批测试体量豁免（fromTaskId 不得等于目标 taskId）。");
            }

            bool hasParentAuth = task.ParentTaskId.HasValue
                && callerFromTaskId.HasValue
                && callerFromTaskId.Value > 0
                && callerFromTaskId.Value == task.ParentTaskId.Value;
            bool allowSelf = _config.VerifyScalePolicy?.AllowAgentSelfWaiver == true;
            if (!hasParentAuth && !allowSelf)
            {
                throw new InvalidOperationException(task.ParentTaskId.HasValue
                    ? "未开启 AllowAgentSelfWaiver 时，通过 MCP/CLI 授予测试体量豁免必须由父单提供 fromTaskId（父工单编号），或经看板 UI 人工授权（user:ui）。"
                    : "独立工单在未开启 AllowAgentSelfWaiver 时不支持 MCP/CLI 自批或代批豁免，请经看板 UI 人工授权（user:ui）。");
            }

            if (allowUnbounded)
            {
                throw new InvalidOperationException("仅看板 UI 人工渠道（user:ui）可授予无上限（allowUnbounded=true）豁免；Agent/MCP/CLI 渠道须指定具体数值上限。");
            }
        }

        string effectiveGrantedBy = isUserChannel
            ? "user"
            : (string.IsNullOrWhiteSpace(grantedBy)
                ? (string.IsNullOrWhiteSpace(effectiveApprovalSource) ? AGENT_MCP_APPROVAL_SOURCE : effectiveApprovalSource)
                : ResolveEffectiveApprovalSource(grantedBy));

        TaskScaleWaiver waiver = new()
        {
            TaskId = task.Id,
            CandidateFingerprint = string.IsNullOrWhiteSpace(candidateFingerprint) ? null : candidateFingerprint.Trim(),
            MaxAddedTestMethods = maxAddedTestMethods,
            MaxAddedTestLines = maxAddedTestLines,
            MaxTotalAddedTestFiles = maxTotalAddedTestFiles,
            AllowUnbounded = isUserChannel && allowUnbounded,
            Reason = reason.Trim(),
            GrantedBy = effectiveGrantedBy,
            GrantedAtUtc = DateTimeOffset.UtcNow
        };
        _taskRepository.ExecuteInTransaction(() =>
        {
            _govRepository.InsertScaleWaiver(waiver);
            _taskRepository.BumpTaskRevision(task.Id, reason: "grant_scale_waiver");
            _taskRepository.AppendEvent(
                task.Id,
                Enum_EventKind.SystemNotice,
                $"已登记测试规模阈值豁免 #{waiver.Id}（方法上限={(maxAddedTestMethods?.ToString() ?? (waiver.AllowUnbounded ? "不限" : "沿用默认"))}，行数上限={(maxAddedTestLines?.ToString() ?? (waiver.AllowUnbounded ? "不限" : "沿用默认"))}，文件上限={(maxTotalAddedTestFiles?.ToString() ?? (waiver.AllowUnbounded ? "不限" : "沿用默认"))}）：{waiver.Reason}",
                $"WaiverId={waiver.Id}; GrantedBy={waiver.GrantedBy}; Source={effectiveApprovalSource}");
        });
        _notifier.NotifyChanged($"task_governance:{taskId}", _config.RepositoryId);
        return waiver;
    }

    public TaskScaleWaiver? GetActiveScaleWaiver(long taskId, string? candidateFingerprint)
    {
        IReadOnlyList<TaskScaleWaiver> waivers = _govRepository.GetScaleWaivers(taskId);
        foreach (TaskScaleWaiver waiver in waivers)
        {
            if (string.IsNullOrWhiteSpace(waiver.CandidateFingerprint) ||
                (!string.IsNullOrWhiteSpace(candidateFingerprint) &&
                 string.Equals(waiver.CandidateFingerprint, candidateFingerprint, StringComparison.OrdinalIgnoreCase)))
            {
                return waiver;
            }
        }
        return null;
    }

    private (TaskScopeRevision Revision, bool AutoApproved, IReadOnlyList<string> NewlyAddedPaths) ApplyAutoApprovedExpand(
        long taskId,
        List<string> normalizedNew,
        string reason,
        string approvedBy,
        string approvalSource,
        DateTimeOffset now,
        string? approvalText = null,
        int? expectedPlanVersion = null,
        bool bypassExcludedCheck = false,
        string? evidenceRepairRejectReason = null,
        long? expectedRevision = null)
    {
        TaskScopeRevision approved = null!;
        List<string> addedPaths = [];
        string effectiveApprovalText = string.IsNullOrWhiteSpace(approvalText) ? reason.Trim() : approvalText.Trim();
        _taskRepository.ExecuteInTransaction(() =>
        {
            TaskItem freshTask = _taskRepository.GetTask(taskId)
                ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
            if (expectedRevision.HasValue)
            {
                _taskRepository.EnsureTaskRevision(taskId, expectedRevision.Value, "request_expand_scope");
            }
            if (expectedPlanVersion.HasValue &&
                freshTask.CurrentPlanVersion > 0 &&
                expectedPlanVersion.Value != freshTask.CurrentPlanVersion)
            {
                throw new GovernanceGateException(
                    "PLAN_VERSION_MISMATCH",
                    freshTask.Id,
                    $"传入的方案版本 v{expectedPlanVersion.Value} 与当前最新方案 v{freshTask.CurrentPlanVersion} 不一致。");
            }

            if (!bypassExcludedCheck)
            {
                EnsureNoExcludedIntersection(freshTask, normalizedNew, evidenceRepairRejectReason);
            }

            List<string> cumulative = MergeCumulativePaths(freshTask.AllowedScopes, normalizedNew, out addedPaths);
            int nextRev = Math.Max(freshTask.CurrentScopeRevision, GetMaxRevisionNumber(freshTask.Id)) + 1;
            freshTask.AllowedScopes = cumulative;
            freshTask.CurrentScopeRevision = nextRev;
            freshTask.UpdatedAtUtc = now;
            _taskRepository.UpdateTask(freshTask);

            bool isEvidenceRepair = string.Equals(
                approvalSource,
                EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE,
                StringComparison.OrdinalIgnoreCase);
            approved = new TaskScopeRevision
            {
                TaskId = freshTask.Id,
                Revision = nextRev,
                PlanVersionId = _govRepository.GetLatestPlanVersion(freshTask.Id)?.Id,
                AddedPaths = isEvidenceRepair || addedPaths.Count == 0 ? normalizedNew : addedPaths,
                CumulativePaths = cumulative,
                ApprovedBy = approvedBy,
                ApprovalSource = approvalSource,
                ApprovalText = effectiveApprovalText,
                Reason = reason.Trim(),
                Status = Enum_ScopeRevisionStatus.Approved,
                CreatedAtUtc = now
            };
            _govRepository.InsertScopeRevision(approved);
            _taskRepository.AppendEvent(
                freshTask.Id,
                Enum_EventKind.ScopeUpdated,
                $"已自动批准扩范围（{approvalSource}）至 Rev.{nextRev}（新增 {approved.AddedPaths.Count} 项）：{effectiveApprovalText}",
                string.Join(", ", approved.AddedPaths));
        });

        _notifier.NotifyChanged($"task_scope_updated:{taskId}", _config.RepositoryId);
        return (approved, true, addedPaths);
    }

    private bool TryEvaluateEvidenceBackedTestRepair(
        TaskItem task,
        IReadOnlyList<string> normalizedNew,
        out string? approvalText,
        out string? rejectReason)
    {
        approvalText = null;
        rejectReason = null;

        if (normalizedNew.Count == 0)
        {
            rejectReason = "未提供有效申请路径。";
            return false;
        }

        // 不变量 3 前置：必须存在该工单最近一次失败托管测试证据
        TestFailureEvidence? evidence = _testFailureEvidenceProvider?.GetLatestFailureEvidence(task.Id);
        if (evidence is null)
        {
            rejectReason = "尚无该工单最近一次失败托管测试的因果证据。";
            return false;
        }

        IReadOnlyList<string> testProjectRoots = ResolveTestProjectRoots(task);
        IReadOnlyList<string> nonTestProjectRoots = ResolveNonTestProjectRoots(task);
        IReadOnlyList<string>? extraTestPatterns = _config.GuardedTestAutoExpandPatterns is { Count: > 0 }
            ? _config.GuardedTestAutoExpandPatterns
            : null;

        // 不变量 5：累计经本策略放行的文件数不超过上限
        int maxFiles = _config.EvidenceBackedTestRepairMaxFiles > 0 ? _config.EvidenceBackedTestRepairMaxFiles : 5;
        HashSet<string> cumulativeEvidenceFiles = new(
            GetEvidenceBackedTestRepairApprovedPaths(task.Id),
            StringComparer.OrdinalIgnoreCase);

        List<string> normalizedCandidates = new(normalizedNew.Count);
        foreach (string rawPath in normalizedNew)
        {
            // 不变量 1：必须是纯测试源码单文件（严禁通配符、目录、构建/配置/门禁脚本与生产源码）
            if (!TestAssetClassifier.IsPureTestSourceFile(
                    rawPath,
                    testProjectRoots,
                    extraTestPatterns,
                    _config.RepositoryRoot,
                    task.WorktreePath,
                    nonTestProjectRoots))
            {
                rejectReason = $"路径 {rawPath} 不属于允许的纯测试源码单文件。";
                return false;
            }

            string exactPath = ScopePathMatcher.NormalizePath(rawPath, allowTrailingSlash: false);
            normalizedCandidates.Add(exactPath);
            cumulativeEvidenceFiles.Add(exactPath);

            // 不变量 2：未命中显式测试黑名单（Hard-Excluded）
            if (TestAssetClassifier.IsExplicitTestExclusion(task.ExcludedScopes, exactPath, testProjectRoots))
            {
                rejectReason = $"路径 {exactPath} 命中了显式测试黑名单（Hard-Excluded），不可自动豁免。";
                return false;
            }
        }

        if (cumulativeEvidenceFiles.Count > maxFiles)
        {
            rejectReason = $"累计测试自愈放行文件数（{cumulativeEvidenceFiles.Count}）将超过上限 {maxFiles}。";
            return false;
        }

        // 不变量 3：每个申请文件均须具备 Tier 1 或 Tier 2 失败因果证据
        List<string> evidenceDetails = new(normalizedCandidates.Count);
        foreach (string candidatePath in normalizedCandidates)
        {
            TestFailureEvidenceMatch match = TestFailureEvidenceExtractor.EvaluateCandidateEvidence(
                evidence,
                candidatePath,
                testProjectRoots,
                task.WorktreePath,
                _config.RepositoryRoot);
            if (!match.HasEvidence || match.Tier is not (1 or 2))
            {
                rejectReason = match.Reason ?? $"路径 {candidatePath} 与最近失败测试（RunId={evidence.RunId}）无 Tier 1/Tier 2 因果证据。";
                return false;
            }

            string tierSummary = match.Tier == 1
                ? $"{candidatePath}[Tier1]"
                : $"{candidatePath}[Tier2<-{match.MatchedDirectFile}]";
            evidenceDetails.Add(tierSummary);
        }

        // 不变量 4：扫描全部其他非终结活跃工单的 AllowedScopes 与 ChangedFiles，确保零并发写冲突
        if (HasConcurrentActiveTaskWriteConflict(task, normalizedCandidates, out long conflictTaskId, out string? conflictPath))
        {
            rejectReason = $"路径 {conflictPath} 与活跃工单 #{conflictTaskId} 的批准范围或已改动文件存在并发写冲突。";
            return false;
        }

        approvalText = $"FailedTestRunId={evidence.RunId}; Evidence={string.Join(", ", evidenceDetails)}";
        return true;
    }

    private bool HasConcurrentActiveTaskWriteConflict(
        TaskItem currentTask,
        IReadOnlyList<string> candidatePaths,
        out long conflictTaskId,
        out string? conflictPath)
    {
        conflictTaskId = 0;
        conflictPath = null;

        IReadOnlyList<TaskItem> allTasks = _taskRepository.GetAllTasks();
        foreach (TaskItem other in allTasks)
        {
            if (other.Id == currentTask.Id ||
                other.IsArchived ||
                other.Status == Enum_TaskStatus.Draft ||
                TaskStateMachine.IsTerminal(other.Status))
            {
                continue;
            }

            // 父单处于 Blocked/Waiting 等待子单完成时不会与子单并发写入
            if (currentTask.ParentTaskId.HasValue &&
                other.Id == currentTask.ParentTaskId.Value &&
                other.Status is Enum_TaskStatus.Blocked or Enum_TaskStatus.Waiting)
            {
                continue;
            }

            ScopePathMatcher.ScopeRuleSet? otherAllowed = other.AllowedScopes.Count > 0
                ? ScopePathMatcher.Compile(other.AllowedScopes)
                : null;
            ScopePathMatcher.ScopeRuleSet? otherExcluded = other.ExcludedScopes.Count > 0
                ? ScopePathMatcher.Compile(other.ExcludedScopes)
                : null;
            HashSet<string>? otherChanged = other.ChangedFiles.Count > 0
                ? new HashSet<string>(
                    other.ChangedFiles
                        .Select(p => ScopePathMatcher.NormalizePath(p, allowTrailingSlash: false))
                        .Where(p => !string.IsNullOrEmpty(p)),
                    StringComparer.OrdinalIgnoreCase)
                : null;
            HashSet<string>? otherExemptions = null;

            foreach (string candidate in candidatePaths)
            {
                if (otherChanged is not null && otherChanged.Contains(candidate))
                {
                    conflictTaskId = other.Id;
                    conflictPath = candidate;
                    return true;
                }

                if (otherAllowed is not null && !otherAllowed.IsEmpty && otherAllowed.IsMatch(candidate))
                {
                    bool excludedByOther = otherExcluded is not null && !otherExcluded.IsEmpty && otherExcluded.IsMatch(candidate);
                    if (excludedByOther)
                    {
                        otherExemptions ??= new HashSet<string>(
                            GetApprovedExcludedScopeExemptions(other.Id),
                            StringComparer.OrdinalIgnoreCase);
                        excludedByOther = !otherExemptions.Contains(candidate);
                    }

                    if (!excludedByOther)
                    {
                        conflictTaskId = other.Id;
                        conflictPath = candidate;
                        return true;
                    }
                }
            }
        }

        return false;
    }

    private IReadOnlyList<string> ResolveTestProjectRoots(TaskItem task)
    {
        List<string> roots = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);

        void AddRoot(string? rawRoot)
        {
            if (string.IsNullOrWhiteSpace(rawRoot))
            {
                return;
            }

            string norm = ScopePathMatcher.NormalizePath(rawRoot);
            if (!string.IsNullOrEmpty(norm) && norm != "." && seen.Add(norm))
            {
                roots.Add(norm);
            }
        }

        Func<string, SmartTestConfig?, IReadOnlyList<string>>? resolver = _testProjectRootsResolver;
        if (resolver is not null)
        {
            if (!string.IsNullOrWhiteSpace(_config.RepositoryRoot) && Directory.Exists(_config.RepositoryRoot))
            {
                foreach (string r in resolver(_config.RepositoryRoot, _config.SmartTest))
                {
                    AddRoot(r);
                }
            }

            if (!string.IsNullOrWhiteSpace(task.WorktreePath) &&
                Directory.Exists(task.WorktreePath) &&
                !AreSameDirectoryPath(task.WorktreePath, _config.RepositoryRoot))
            {
                foreach (string r in resolver(task.WorktreePath, _config.SmartTest))
                {
                    AddRoot(r);
                }
            }
        }
        else if (_config.SmartTest?.SuiteSharding?.TestDiscovery is { } discovery)
        {
            AddRoot(discovery.TestRootPath);
            AddRoot(discovery.CoreTestsPrefix);
            if (!string.IsNullOrWhiteSpace(discovery.RequiredProjectPath))
            {
                string projNorm = ScopePathMatcher.NormalizePath(discovery.RequiredProjectPath);
                int slash = projNorm.LastIndexOf('/');
                if (slash > 0)
                {
                    AddRoot(projNorm[..slash]);
                }
            }
        }

        return roots;
    }

    private IReadOnlyList<string> ResolveNonTestProjectRoots(TaskItem task)
    {
        Func<string, SmartTestConfig?, IReadOnlyList<string>>? resolver = _nonTestProjectRootsResolver;
        if (resolver is null)
        {
            return [];
        }

        List<string> roots = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);

        void AddRoot(string? rawRoot)
        {
            if (string.IsNullOrWhiteSpace(rawRoot))
            {
                return;
            }

            string norm = ScopePathMatcher.NormalizePath(rawRoot);
            if (!string.IsNullOrEmpty(norm) && norm != "." && seen.Add(norm))
            {
                roots.Add(norm);
            }
        }

        if (!string.IsNullOrWhiteSpace(_config.RepositoryRoot) && Directory.Exists(_config.RepositoryRoot))
        {
            foreach (string r in resolver(_config.RepositoryRoot, _config.SmartTest))
            {
                AddRoot(r);
            }
        }

        if (!string.IsNullOrWhiteSpace(task.WorktreePath) &&
            Directory.Exists(task.WorktreePath) &&
            !AreSameDirectoryPath(task.WorktreePath, _config.RepositoryRoot))
        {
            foreach (string r in resolver(task.WorktreePath, _config.SmartTest))
            {
                AddRoot(r);
            }
        }

        return roots;
    }

    private static bool AreSameDirectoryPath(string? a, string? b)
    {
        if (string.IsNullOrWhiteSpace(a) || string.IsNullOrWhiteSpace(b))
        {
            return false;
        }

        try
        {
            string fullA = Path.GetFullPath(a).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
            string fullB = Path.GetFullPath(b).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
            return string.Equals(
                fullA,
                fullB,
                OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal);
        }
        catch
        {
            return false;
        }
    }

    private static readonly HashSet<string> AllowedAutoExpandTestExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".cs", ".fs", ".vb",
        ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs",
        ".py", ".go", ".rs", ".java", ".kt", ".kts",
        ".cpp", ".cc", ".cxx", ".c", ".h", ".hpp"
    };

    private bool IsEligibleForGuardedTestAutoExpand(TaskItem task, IReadOnlyList<string> normalizedNew)
    {
        if (normalizedNew.Count is < 1 or > 5)
        {
            return false;
        }

        IReadOnlyList<string> patterns = _config.GuardedTestAutoExpandPatterns is { Count: > 0 }
            ? _config.GuardedTestAutoExpandPatterns
            : ["Tests/**", "**/*Tests.cs", "**/*Test.cs", "**/*.test.*", "**/*.spec.*"];
        ScopePathMatcher.ScopeRuleSet testRules = ScopePathMatcher.Compile(patterns);
        if (testRules.IsEmpty)
        {
            return false;
        }

        foreach (string rawPath in normalizedNew)
        {
            string norm = ScopePathMatcher.NormalizePath(rawPath, allowTrailingSlash: true);
            if (string.IsNullOrWhiteSpace(norm) ||
                norm.EndsWith('/') ||
                norm.Contains('*') ||
                norm.Contains('?') ||
                norm.Contains('[') ||
                norm.Contains("..", StringComparison.Ordinal) ||
                !Path.HasExtension(norm))
            {
                return false;
            }

            if (IsDisallowedAutoExpandConfigOrBuildFile(norm) ||
                !IsAllowedAutoExpandTestSourceFile(norm) ||
                IsExistingDirectoryInWorkspace(_config.RepositoryRoot, norm) ||
                IsExistingDirectoryInWorkspace(task.WorktreePath, norm) ||
                !testRules.IsMatch(norm))
            {
                return false;
            }
        }

        return true;
    }

    private static bool IsAllowedAutoExpandTestSourceFile(string normalizedPath)
    {
        string ext = Path.GetExtension(Path.GetFileName(normalizedPath));
        return !string.IsNullOrEmpty(ext) && AllowedAutoExpandTestExtensions.Contains(ext);
    }

    private static bool IsExistingDirectoryInWorkspace(string? rootPath, string normalizedRelativePath)
    {
        if (string.IsNullOrWhiteSpace(rootPath) || !Directory.Exists(rootPath))
        {
            return false;
        }

        try
        {
            string fullRoot = Path.GetFullPath(rootPath);
            string rootPrefix = fullRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
                + Path.DirectorySeparatorChar;
            string fullTarget = Path.GetFullPath(Path.Combine(fullRoot, normalizedRelativePath.Replace('/', Path.DirectorySeparatorChar)));
            StringComparison cmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
            return fullTarget.StartsWith(rootPrefix, cmp) && Directory.Exists(fullTarget);
        }
        catch
        {
            return true;
        }
    }

    private static bool IsDisallowedAutoExpandConfigOrBuildFile(string normalizedPath)
    {
        string fileName = Path.GetFileName(normalizedPath);
        if (string.Equals(fileName, "Dockerfile", StringComparison.OrdinalIgnoreCase) ||
            fileName.StartsWith("Directory.Build.", StringComparison.OrdinalIgnoreCase) ||
            fileName.StartsWith("Directory.Packages.", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        string ext = Path.GetExtension(fileName);
        return ext.Equals(".csproj", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".fsproj", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".vbproj", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".vcxproj", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".sln", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".slnx", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".runsettings", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".toml", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".ini", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".props", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".targets", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".json", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".yml", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".yaml", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".ps1", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".sh", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".cmd", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".bat", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".config", StringComparison.OrdinalIgnoreCase);
    }

    private static List<string> MergeCumulativePaths(
        IReadOnlyList<string> existing,
        IReadOnlyList<string> additions,
        out List<string> newlyAdded)
    {
        List<string> cumulative = new(existing.Count + additions.Count);
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        newlyAdded = [];

        foreach (string item in existing)
        {
            string norm = ScopePathMatcher.NormalizePath(item, allowTrailingSlash: true);
            if (!string.IsNullOrWhiteSpace(norm) && seen.Add(norm))
            {
                cumulative.Add(norm);
            }
        }

        foreach (string item in additions)
        {
            string norm = ScopePathMatcher.NormalizePath(item, allowTrailingSlash: true);
            if (!string.IsNullOrWhiteSpace(norm) && seen.Add(norm))
            {
                cumulative.Add(norm);
                newlyAdded.Add(norm);
            }
        }

        return cumulative;
    }

    public ReadOnlyWorkspaceBaseline RecordReadOnlyWorkspaceBaseline(
        long taskId,
        string scopeKey,
        string targetDirectory,
        Enum_VcsKind? vcsKindOverride = null,
        Enum_WorkspaceIsolationMode? isolationModeOverride = null)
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
            TaskId = taskId,
            TargetDirectory = resolvedDir,
            VcsKind = vcsKind,
            IsolationMode = isolationMode,
            GitHeadSignature = gitHeadSig,
            TreeFingerprint = fingerprint,
            FileHashes = fileHashes,
            CapturedAtUtc = DateTimeOffset.UtcNow
        };

        _readOnlyBaselines[baseline.ScopeKey] = baseline;
        TryPersistReadOnlyBaseline(baseline);
        return baseline;
    }

    public ReadOnlyWorkspaceVerificationResult VerifyReadOnlyWorkspaceUntampered(
        long taskId,
        string scopeKey,
        bool throwOnViolation = true)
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
        string message =
            $"只读工作区零篡改门禁拦截（READ_ONLY_WORKSPACE_MUTATED）：工单 #{taskId} 在只读规划/步骤期间检测到源码树发生未授权改动" +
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

    public void ClearReadOnlyWorkspaceBaseline(string scopeKey)
    {
        if (string.IsNullOrWhiteSpace(scopeKey))
        {
            return;
        }

        string normalizedKey = scopeKey.Trim();
        _readOnlyBaselines.TryRemove(normalizedKey, out _);
        string? filePath = ResolveReadOnlyBaselineFilePath(normalizedKey);
        if (!string.IsNullOrWhiteSpace(filePath) && File.Exists(filePath))
        {
            try
            {
                File.Delete(filePath);
            }
            catch
            {
                // 忽略清理异常
            }
        }
    }

    /// <summary>
    /// 清理指定工单名下的全部只读基线缓存与磁盘文件（工单取消/终结时调用，防止 readonly-baselines 残留）。
    /// </summary>
    public void ClearTaskReadOnlyBaselines(long taskId)
    {
        ClearReadOnlyWorkspaceBaseline($"plan:{taskId}");
        foreach (KeyValuePair<string, ReadOnlyWorkspaceBaseline> kv in _readOnlyBaselines)
        {
            if (kv.Value.TaskId == taskId)
            {
                ClearReadOnlyWorkspaceBaseline(kv.Key);
            }
        }

        if (string.IsNullOrWhiteSpace(_config.DataDirectory))
        {
            return;
        }

        string dir = Path.Combine(_config.DataDirectory, "readonly-baselines");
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
                    string json = File.ReadAllText(file, Encoding.UTF8);
                    ReadOnlyWorkspaceBaseline? loaded = JsonSerializer.Deserialize<ReadOnlyWorkspaceBaseline>(json, ReadOnlyBaselineJsonOptions);
                    if (loaded is not null && loaded.TaskId == taskId)
                    {
                        _readOnlyBaselines.TryRemove(loaded.ScopeKey, out _);
                        File.Delete(file);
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

        // 合并内存与磁盘上的活跃只读基线（覆盖服务端重启场景）
        Dictionary<string, ReadOnlyWorkspaceBaseline> targets = new(StringComparer.Ordinal);
        foreach (KeyValuePair<string, ReadOnlyWorkspaceBaseline> kv in _readOnlyBaselines)
        {
            string baseDir = Path.GetFullPath(kv.Value.TargetDirectory).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
            if (string.Equals(baseDir, fullMain, cmp))
            {
                targets[kv.Key] = kv.Value;
            }
        }

        if (!string.IsNullOrWhiteSpace(_config.DataDirectory))
        {
            string dir = Path.Combine(_config.DataDirectory, "readonly-baselines");
            if (Directory.Exists(dir))
            {
                try
                {
                    foreach (string file in Directory.EnumerateFiles(dir, "*.json"))
                    {
                        try
                        {
                            string json = File.ReadAllText(file, Encoding.UTF8);
                            ReadOnlyWorkspaceBaseline? loaded = JsonSerializer.Deserialize<ReadOnlyWorkspaceBaseline>(json, ReadOnlyBaselineJsonOptions);
                            if (loaded is null || string.IsNullOrWhiteSpace(loaded.TargetDirectory))
                            {
                                continue;
                            }

                            string baseDir = Path.GetFullPath(loaded.TargetDirectory).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
                            if (string.Equals(baseDir, fullMain, cmp))
                            {
                                targets.TryAdd(loaded.ScopeKey, loaded);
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

        if (targets.Count == 0)
        {
            return 0;
        }

        (string gitHeadSig, Dictionary<string, string> fileHashes, string fingerprint) =
            CaptureReadOnlyDirectorySnapshot(fullMain);
        DateTimeOffset now = DateTimeOffset.UtcNow;

        foreach ((string scopeKey, ReadOnlyWorkspaceBaseline existing) in targets)
        {
            ReadOnlyWorkspaceBaseline refreshed = new()
            {
                ScopeKey = scopeKey,
                TaskId = existing.TaskId,
                TargetDirectory = existing.TargetDirectory,
                VcsKind = existing.VcsKind,
                IsolationMode = existing.IsolationMode,
                GitHeadSignature = gitHeadSig,
                TreeFingerprint = fingerprint,
                FileHashes = new Dictionary<string, string>(fileHashes, StringComparer.OrdinalIgnoreCase),
                CapturedAtUtc = now
            };
            _readOnlyBaselines[scopeKey] = refreshed;
            TryPersistReadOnlyBaseline(refreshed);
        }

        return targets.Count;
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

        AddRelativeSubdirIgnore(ignorePatterns, fullRoot, _config.DataDirectory);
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
                if (ignoreRules.IsMatch(dirProbe) || ignoreRules.IsMatch(dirProbe + "_"))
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
                if (string.IsNullOrEmpty(relFile) || ignoreRules.IsMatch(relFile))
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
                        hashes[i] = ComputeFileSha256(files[i].FullPath);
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

        string fingerprint = ComputeBytesSha256(Encoding.UTF8.GetBytes(sb.ToString()));
        return (gitHeadSig, map, fingerprint);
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
                if (!string.IsNullOrEmpty(normPath) && !ignoreRules.IsMatch(normPath))
                {
                    dirtyEntries.Add((statusXY, normPath));
                }

                if (!string.IsNullOrEmpty(oldRenamePath) && (x == 'R' || y == 'R'))
                {
                    string normOld = ScopePathMatcher.NormalizePath(oldRenamePath, allowTrailingSlash: false);
                    if (!string.IsNullOrEmpty(normOld) && !ignoreRules.IsMatch(normOld))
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
                        map[relPath] = $"{statusXY}:{ComputeFileSha256(fullPath)}";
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

            StringBuilder sb = new();
            sb.Append("MODE:git-fast\n");
            sb.Append("HEAD:").Append(effectiveHeadSig).Append('\n');
            foreach (string key in map.Keys.OrderBy(k => k, StringComparer.OrdinalIgnoreCase))
            {
                sb.Append(key).Append(':').Append(map[key]).Append('\n');
            }

            string fingerprint = ComputeBytesSha256(Encoding.UTF8.GetBytes(sb.ToString()));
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
            return false;
        }

        stdout = outTask.GetAwaiter().GetResult();
        _ = errTask.GetAwaiter().GetResult();
        return process.ExitCode == 0;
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

        try
        {
            string json = File.ReadAllText(filePath, Encoding.UTF8);
            ReadOnlyWorkspaceBaseline? loaded = JsonSerializer.Deserialize<ReadOnlyWorkspaceBaseline>(json, ReadOnlyBaselineJsonOptions);
            if (loaded is not null)
            {
                loaded.FileHashes = new Dictionary<string, string>(loaded.FileHashes ?? [], StringComparer.OrdinalIgnoreCase);
                _readOnlyBaselines[scopeKey] = loaded;
            }
            return loaded;
        }
        catch
        {
            return null;
        }
    }

    private void TryPersistReadOnlyBaseline(ReadOnlyWorkspaceBaseline baseline)
    {
        string? filePath = ResolveReadOnlyBaselineFilePath(baseline.ScopeKey);
        if (string.IsNullOrWhiteSpace(filePath))
        {
            return;
        }

        try
        {
            string? dir = Path.GetDirectoryName(filePath);
            if (!string.IsNullOrWhiteSpace(dir))
            {
                Directory.CreateDirectory(dir);
            }

            string json = JsonSerializer.Serialize(baseline, ReadOnlyBaselineJsonOptions);
            File.WriteAllText(filePath, json, Encoding.UTF8);
        }
        catch
        {
            // 内存缓存已生效，磁盘落盘失败不阻塞派发。
        }
    }

    private string? ResolveReadOnlyBaselineFilePath(string scopeKey)
    {
        if (string.IsNullOrWhiteSpace(_config.DataDirectory))
        {
            return null;
        }

        string safeName = Regex.Replace(scopeKey, @"[^A-Za-z0-9._-]+", "_");
        if (safeName.Length > 96)
        {
            safeName = $"{safeName[..64]}_{ComputeBytesSha256(Encoding.UTF8.GetBytes(scopeKey))[..12]}";
        }

        return Path.Combine(_config.DataDirectory, "readonly-baselines", $"{safeName}.json");
    }

    private sealed class ScopeRuleSetProxy(IReadOnlyList<string> patterns)
    {
        private readonly ScopePathMatcher.ScopeRuleSet _rules = ScopePathMatcher.Compile(patterns);
        public bool Matches(string normalizedPath) => _rules.IsMatch(normalizedPath);
    }
}
