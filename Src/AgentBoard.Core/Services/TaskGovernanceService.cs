using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Protocol;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Core.Services;

public sealed record ScopeExpansionPolicyValidationContext(
    TaskItem Task,
    IReadOnlyList<string> ProposedCumulativeAllowedScopes,
    IReadOnlyList<string> NewlyRequestedPaths);

public delegate void ScopeExpansionPolicyValidator(ScopeExpansionPolicyValidationContext context);

/// <summary>
/// 研发过程治理账本与三大门禁核心服务：
/// 负责方案指纹版本、批准修改范围累计与扩范围审批、评审与候选树绑定、交付字节校验与轮次记录。
/// </summary>
public sealed partial class TaskGovernanceService
{
    public const string EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE = "policy:evidence_backed_test_repair";
    public const string USER_UI_APPROVAL_SOURCE = ProtocolConsts.CHANNEL_APPROVAL_SOURCE_USER_UI;
    public const string AGENT_MCP_APPROVAL_SOURCE = ProtocolConsts.CHANNEL_APPROVAL_SOURCE_MCP;
    public const string AGENT_CLI_APPROVAL_SOURCE = ProtocolConsts.CHANNEL_APPROVAL_SOURCE_CLI;

    private static readonly AsyncLocal<string?> AmbientAgentApprovalSource = new();
    private static readonly AsyncLocal<int> OfflineMessageWakeSuppressDepth = new();

    /// <summary>
    /// 指示当前异步调用链内是否正在由调用方统一接管工单唤醒（例如 <c>approve-expand</c> 水合后由单点唤醒协调器统一处理），
    /// 此时 <c>ParentEscalationCoordinator.OnTaskMessageSent</c> 应跳过自动离线唤醒以避免双路唤醒竞态。
    /// </summary>
    public static bool IsOfflineMessageWakeSuppressed => OfflineMessageWakeSuppressDepth.Value > 0;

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

    private readonly ITaskRepository _taskRepository;
    private readonly ITaskGovernanceRepository _govRepository;
    private readonly BoardProjectConfig _config;
    private readonly TaskStorageService _storageService;
    private readonly TaskMessageService? _messageService;
    private readonly BoardChangeNotifier _notifier;
    private readonly ILogger? _logger;
    private readonly ReadOnlyWorkspaceGuardService _readOnlyGuard;
    private readonly ParentAuditGovernanceService _parentAuditService;
    private readonly EvidenceBackedTestAutoExpandEvaluator _testAutoExpandEvaluator;
    private volatile RepoKnowledgeService? _knowledgeService;
    private volatile ITestFailureEvidenceProvider? _testFailureEvidenceProvider;
    private volatile Func<string, SmartTestConfig?, IReadOnlyList<string>>? _testProjectRootsResolver;
    private volatile Func<string, SmartTestConfig?, IReadOnlyList<string>>? _nonTestProjectRootsResolver;
    private volatile ScopeExpansionPolicyValidator? _scopePolicyValidator;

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
        Func<string, SmartTestConfig?, IReadOnlyList<string>>? testProjectRootsResolver = null,
        ILogger? logger = null)
    {
        _taskRepository = taskRepository;
        _govRepository = govRepository;
        _config = config;
        _storageService = storageService;
        _notifier = notifier;
        _messageService = messageService;
        _testFailureEvidenceProvider = testFailureEvidenceProvider;
        _testProjectRootsResolver = testProjectRootsResolver;
        _logger = logger;
        _readOnlyGuard = new ReadOnlyWorkspaceGuardService(config);
        _parentAuditService = new ParentAuditGovernanceService(
            taskRepository,
            govRepository,
            config,
            storageService,
            notifier,
            () => _knowledgeService);
        _testAutoExpandEvaluator = new EvidenceBackedTestAutoExpandEvaluator(
            taskRepository,
            govRepository,
            config,
            notifier,
            () => _testFailureEvidenceProvider,
            () => _testProjectRootsResolver,
            () => _nonTestProjectRootsResolver);
    }

    /// <summary>
    /// 当工单数据库中的 AllowedScopesJson / ExcludedScopesJson 损坏导致读取降级为空集合时，
    /// 在治理层所有范围预检、开工、扩范围/审批及交付校验入口无条件 Fail-Closed 阻断，严禁放行。
    /// </summary>
    public static void EnsureTaskScopeConfigNotCorrupted(TaskItem task, string operationName)
    {
        ArgumentNullException.ThrowIfNull(task);
        if (!task.ScopeConfigCorrupted)
        {
            return;
        }

        string detail = string.IsNullOrWhiteSpace(task.ScopeCorruptionError)
            ? "AllowedScopesJson 或 ExcludedScopesJson 损坏"
            : task.ScopeCorruptionError;
        throw new GovernanceGateException(
            "SCOPE_CONFIG_CORRUPTED",
            task.Id,
            $"工单 #{task.Id} 的范围配置损坏（{detail}），已触发 Fail-Closed 安全拦截，禁止执行「{operationName}」。请修复工单范围配置后再继续。",
            suggestedActions:
            [
                "检查数据库或工单配置中的 AllowedScopesJson / ExcludedScopesJson 字段并修复为合法 JSON 数组"
            ]);
    }

    public void AttachKnowledgeService(RepoKnowledgeService? service)
    {
        _knowledgeService = service;
    }

    public void AttachScopePolicyValidator(ScopeExpansionPolicyValidator? validator)
    {
        _scopePolicyValidator = validator;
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
        => EvidenceBackedTestAutoExpandEvaluator.ResolvePathsToHydrateAfterExpand(revision, autoApproved, newlyAdded);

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
        EnsureTaskScopeConfigNotCorrupted(task, "方案开工范围校验");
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
        => _testAutoExpandEvaluator.GetEvidenceBackedTestRepairApprovedPaths(taskId);

    /// <summary>
    /// 返回全部已批准的 ExcludedScopes 精确路径豁免去重并集（含证据驱动测试自愈与父单/人工受控 IsExcludedOverride）。
    /// 供范围求值与自动暂存门禁使用；防作弊守卫与 MaxFiles 统计必须继续只读 <see cref="GetEvidenceBackedTestRepairApprovedPaths"/>。
    /// </summary>
    public IReadOnlyList<string> GetApprovedExcludedScopeExemptions(long taskId)
        => _testAutoExpandEvaluator.GetApprovedExcludedScopeExemptions(taskId);

    public ScopeEvaluationResult EvaluateChangedPaths(TaskItem task, IEnumerable<string> changedPaths)
    {
        EnsureTaskScopeConfigNotCorrupted(task, "范围合规求值");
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
        EnsureTaskScopeConfigNotCorrupted(task, "范围预检");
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
        EnsureTaskScopeConfigNotCorrupted(task, "交付范围校验");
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
        EnsureTaskScopeConfigNotCorrupted(task, "申请扩大修改范围");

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

        // Stage 2 Fail-Closed Policy 检查：若扩范围触发新增 Policy 且当前冻结图/配置未满足，阻断扩权并返回 409 POLICY_REQUIRES_SPLICE。
        if (_config.WorkflowPolicies is { Count: > 0 } && _scopePolicyValidator is not null)
        {
            List<string> projectedCumulative = MergeCumulativePaths(task.AllowedScopes, normalizedNew, out _);
            _scopePolicyValidator(new ScopeExpansionPolicyValidationContext(
                Task: task,
                ProposedCumulativeAllowedScopes: projectedCumulative,
                NewlyRequestedPaths: normalizedNew));
        }

        string? evidenceRepairRejectReason = null;
        if (_config.EnableEvidenceBackedTestRepair &&
            _testAutoExpandEvaluator.TryEvaluateEvidenceBackedTestRepair(
                task,
                normalizedNew,
                out string? evidenceApprovalText,
                out evidenceRepairRejectReason))
        {
            return _testAutoExpandEvaluator.ApplyAutoApprovedExpand(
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
            return _testAutoExpandEvaluator.ApplyAutoApprovedExpand(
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

        if (_config.AllowGuardedTestAutoExpand && _testAutoExpandEvaluator.IsEligibleForGuardedTestAutoExpand(task, normalizedNew))
        {
            return _testAutoExpandEvaluator.ApplyAutoApprovedExpand(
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
            EnsureTaskScopeConfigNotCorrupted(freshTask, "申请扩大修改范围");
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
            reason: reason.Trim(),
            eventGroup: "scope_expand",
            correlationId: $"scope-rev:{pending.Id}",
            runId: latestTaskForNotify.WorkflowRunId);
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
        (TaskScopeRevision revision, IReadOnlyList<string> newlyAddedPaths, _) = ApproveExpandScopeWithNotification(
            taskId,
            pendingRevisionId,
            paths,
            reason,
            approvalText,
            approvedBy,
            approvalSource,
            callerFromTaskId,
            expectedRevision,
            allowExcludedOverride,
            suppressOfflineWake: false);
        return (revision, newlyAddedPaths);
    }

    public (TaskScopeRevision Revision, IReadOnlyList<string> NewlyAddedPaths, long? NotificationMessageId) ApproveExpandScopeWithNotification(
        long taskId,
        long? pendingRevisionId = null,
        IReadOnlyList<string>? paths = null,
        string? reason = null,
        string? approvalText = null,
        string approvedBy = "user",
        string approvalSource = "user:ui",
        long? callerFromTaskId = null,
        long? expectedRevision = null,
        bool allowExcludedOverride = false,
        bool suppressOfflineWake = false)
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

        TaskItem? targetTask = _taskRepository.GetTask(taskId);
        if (targetTask is not null)
        {
            EnsureTaskScopeConfigNotCorrupted(targetTask, "批准扩大修改范围");
        }

        string? targetWorktreePath = targetTask?.WorktreePath;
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
            EnsureTaskScopeConfigNotCorrupted(task, "批准扩大修改范围");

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
            if (_config.WorkflowPolicies is { Count: > 0 } && _scopePolicyValidator is not null)
            {
                _scopePolicyValidator(new ScopeExpansionPolicyValidationContext(
                    Task: task,
                    ProposedCumulativeAllowedScopes: cumulative,
                    NewlyRequestedPaths: pathsToAdd));
            }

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
        long? notificationMessageId = NotifyChildScopeDecision(
            taskId,
            callerFromTaskId,
            isUserChannel,
            Enum_MessageKind.Reply,
            decisionContent,
            suppressOfflineWake: suppressOfflineWake);
        return (resultRevision, pathsToReturn, notificationMessageId);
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

            if (EvidenceBackedTestAutoExpandEvaluator.IsExistingDirectoryInWorkspace(repositoryRoot, normalized) ||
                EvidenceBackedTestAutoExpandEvaluator.IsExistingDirectoryInWorkspace(worktreePath, normalized))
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
            EnsureTaskScopeConfigNotCorrupted(task, "驳回扩大修改范围");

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
        string reviewerRole,
        string? reportCaption = null)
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

        string effectiveCaption = string.IsNullOrWhiteSpace(reportCaption) ? "代码/产物评审报告" : reportCaption.Trim();
        // 磁盘报告写入必须在 SQLite 事务锁（_syncRoot）之外完成。
        (string? normalizedReportPath, string? reportSha256) = ResolveAndPersistReportDocument(
            taskId,
            reportPath,
            reportContent,
            defaultFileName: "review-report.md",
            caption: effectiveCaption);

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
        if (_config.ReviewPolicy != Enum_ReviewPolicy.Agent ||
            !_config.AllowInlineSelfReviewOnSubmit ||
            string.IsNullOrWhiteSpace(candidateFingerprint))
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

        bool hasExplicitSelfReview = !string.IsNullOrWhiteSpace(selfReviewSummary);
        string? effectiveSummary = hasExplicitSelfReview
            ? selfReviewSummary!.Trim()
            : (!string.IsNullOrWhiteSpace(completionSummary) ? completionSummary.Trim() : null);

        StringBuilder reportMd = new();
        reportMd.AppendLine("# 交卷内联自检声明（非独立审查）");
        reportMd.AppendLine();
        reportMd.AppendLine("> ⚠️ 本记录由开发会话交卷时自动登记（`reviewer=agent-submit-inline`），**不代表独立审查结论**；如需严格独立把关，请在仓库配置启用 `independentDiffReview.enabled=true`、`allowInlineSelfReviewOnSubmit=false` 或绑定独立审查工作流。");
        reportMd.AppendLine();
        reportMd.AppendLine($"- 候选指纹：`{normalizedFingerprint}`");
        reportMd.AppendLine($"- 摘要来源：{(hasExplicitSelfReview ? "显式自检说明（selfReviewSummary）" : "回退复用交卷摘要（completionSummary，未提供独立审查报告）")}");
        if (!string.IsNullOrWhiteSpace(effectiveSummary))
        {
            reportMd.AppendLine();
            reportMd.AppendLine("## 自检摘要");
            reportMd.AppendLine(effectiveSummary);
        }

        if (reviewFindings is { Count: > 0 })
        {
            List<string> cleanFindings = reviewFindings
                .Where(f => !string.IsNullOrWhiteSpace(f))
                .Select(f => f.Trim())
                .ToList();
            if (cleanFindings.Count > 0)
            {
                reportMd.AppendLine();
                reportMd.AppendLine("## 自检备注");
                foreach (string finding in cleanFindings)
                {
                    reportMd.AppendLine($"- {finding}");
                }
            }
        }

        return RecordReview(
            taskId: task.Id,
            verdict: Enum_ReviewVerdict.Passed,
            baseRef: baseRef,
            candidateFingerprint: normalizedFingerprint,
            candidateFiles: candidateFiles,
            reportPath: "self-review-summary.md",
            reportContent: reportMd.ToString(),
            findings: reviewFindings,
            reviewer: "agent-submit-inline",
            reviewerRole: "agent",
            reportCaption: "交卷内联自检声明（非独立审查）");
    }

    public static bool IsIndependentReviewRecord(TaskReviewRecord? review)
    {
        if (review is null || review.Verdict != Enum_ReviewVerdict.Passed)
        {
            return false;
        }

        string role = review.ReviewerRole?.Trim() ?? string.Empty;
        return string.Equals(role, "user", StringComparison.OrdinalIgnoreCase)
            || string.Equals(role, "independent_subagent", StringComparison.OrdinalIgnoreCase)
            || string.Equals(role, "independent_diff_reviewer", StringComparison.OrdinalIgnoreCase)
            || string.Equals(role, "workflow_reviewer", StringComparison.OrdinalIgnoreCase);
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
        => ParentAuditGovernanceService.HasEffectiveSubtasks(subtasks);

    public static string ComputeParentAuditFingerprint(
        long parentTaskId,
        IEnumerable<TaskItem> subtasks,
        string? parentCandidateFingerprint = null)
        => ParentAuditGovernanceService.ComputeParentAuditFingerprint(parentTaskId, subtasks, parentCandidateFingerprint);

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
        string? auditedCommitHash = null,
        bool? autoConvergeAtCapOverride = null)
        => _parentAuditService.RecordParentAuditRound(
            task,
            subtasks,
            verdict,
            auditorId,
            auditorRole,
            parentCandidateFingerprint,
            summary,
            findings,
            reportPath,
            reportContent,
            auditedCommitHash,
            autoConvergeAtCapOverride);

    /// <summary>
    /// 判断单条审计意见是否属于非阻塞级别（兼容 [P2]/[P2-1]/[P2:]/[P3-1]/[Nit-1]/[Info-1]/[Minor-1] 等带编号前缀）。
    /// </summary>
    public static bool IsNonBlockingFinding(string? finding)
        => ParentAuditGovernanceService.IsNonBlockingFinding(finding);

    /// <summary>
    /// 判断单条审计意见是否明确标注为真 [P0]（崩溃/数据损坏/安全绕过/死锁/功能回归）。
    /// </summary>
    public static bool IsTrueP0Finding(string? finding)
        => ParentAuditGovernanceService.IsTrueP0Finding(finding);

    /// <summary>
    /// 仅在分号（; / ；）或换行（\r / \n）后紧跟明确严重度标签（如 [P0]/[P1]/[P2]/[Nit] 等）的边界拆分复合审计意见。
    /// </summary>
    public static IReadOnlyList<string> SplitCompositeFindingSegments(string? finding)
        => ParentAuditGovernanceService.SplitCompositeFindingSegments(finding);

    /// <summary>
    /// 统计明确标注为真 [P0] 的审计意见条数（先拆分分号/换行拼接的复合条目再逐条分类）。
    /// </summary>
    public static int CountTrueP0Findings(IReadOnlyList<string>? findings)
        => ParentAuditGovernanceService.CountTrueP0Findings(findings);

    /// <summary>
    /// 统计父单独立审计轮次中的阻塞级问题数（先按 ; / ； / \n 拆分复合条目，再排除 [P2]/[P3]/[Nit]/[Info]/[Minor] 及带编号变体开头的非阻塞建议）。
    /// </summary>
    public static int CountBlockingFindings(Enum_ReviewVerdict verdict, IReadOnlyList<string>? findings)
        => ParentAuditGovernanceService.CountBlockingFindings(verdict, findings);

    public void ValidateParentAuditForClosure(
        TaskItem task,
        IReadOnlyList<TaskItem> subtasks,
        string? parentCandidateFingerprint = null)
        => _parentAuditService.ValidateParentAuditForClosure(task, subtasks, parentCandidateFingerprint);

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

    /// <summary>
    /// 只读判断指定工单是否存在待审批（Pending）的扩大修改范围申请，供服务端空闲看门狗四重前置守卫调用。
    /// </summary>
    public bool HasPendingScopeExpansion(long taskId)
    {
        if (taskId <= 0)
        {
            return false;
        }

        return _govRepository
            .GetScopeRevisions(taskId)
            .Any(r => r.Status == Enum_ScopeRevisionStatus.Pending);
    }

    public void NotifyParentEscalation(
        TaskItem childTask,
        string message,
        string escalationKind = "Notice",
        long? pendingScopeRevisionId = null,
        IReadOnlyList<string>? requestedPaths = null,
        string? reason = null,
        string? eventGroup = null,
        string? correlationId = null,
        string? stepId = null,
        string? runId = null)
    {
        if (string.IsNullOrWhiteSpace(message))
        {
            return;
        }

        string trimmed = message.Trim();
        IReadOnlyList<string> pathList = requestedPaths is null ? [] : [.. requestedPaths];
        string effectiveEventGroup = ResolveEscalationEventGroup(escalationKind, eventGroup);
        string? effectiveRunId = string.IsNullOrWhiteSpace(runId) ? childTask.WorkflowRunId : runId.Trim();
        string? effectiveCorrelationId = ResolveEscalationCorrelationId(
            effectiveEventGroup,
            correlationId,
            pendingScopeRevisionId,
            effectiveRunId,
            stepId);

        if (!childTask.ParentTaskId.HasValue)
        {
            if (string.IsNullOrWhiteSpace(childTask.CreatorSessionId) || ParentEscalationRaised is null)
            {
                return;
            }

            try
            {
                ParentEscalationRaised.Invoke(new ParentEscalationEvent
                {
                    ParentTaskId = 0,
                    ChildTaskId = childTask.Id,
                    ChildTaskTitle = childTask.Title,
                    EscalationKind = escalationKind,
                    Summary = trimmed,
                    PendingScopeRevisionId = pendingScopeRevisionId,
                    RequestedPaths = pathList,
                    AddedPaths = pathList,
                    Reason = reason,
                    StepId = string.IsNullOrWhiteSpace(stepId) ? null : stepId.Trim(),
                    RunId = effectiveRunId,
                    EventGroup = effectiveEventGroup,
                    CorrelationId = effectiveCorrelationId
                });
            }
            catch (Exception ex)
            {
                // 自动唤醒发起会话失败不阻断核心治理落库。
                _logger?.LogWarning(
                    ex,
                    "触发孤儿工单 #{ChildTaskId} 发起会话升级唤醒事件失败（Kind={EscalationKind}），已忽略以不阻断核心治理落库。",
                    childTask.Id,
                    escalationKind);
            }

            return;
        }

        if (_messageService is null)
        {
            return;
        }

        long parentId = childTask.ParentTaskId.Value;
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
        catch (Exception ex)
        {
            // 父单不存在或写入失败时不阻断主流程。
            _logger?.LogWarning(
                ex,
                "向父单 #{ParentTaskId} 发送子工单 #{ChildTaskId} 的升级通知失败（Kind={EscalationKind}），已忽略以不阻断主流程。",
                parentId,
                childTask.Id,
                escalationKind);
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
                    RequestedPaths = pathList,
                    AddedPaths = pathList,
                    Reason = reason,
                    StepId = string.IsNullOrWhiteSpace(stepId) ? null : stepId.Trim(),
                    RunId = effectiveRunId,
                    EventGroup = effectiveEventGroup,
                    CorrelationId = effectiveCorrelationId
                });
            }
            catch (Exception ex)
            {
                // 自动唤醒父单失败不阻断核心治理落库。
                _logger?.LogWarning(
                    ex,
                    "触发父单 #{ParentTaskId} 升级唤醒事件失败（ChildTaskId=#{ChildTaskId}, Kind={EscalationKind}），已忽略以不阻断核心治理落库。",
                    parentId,
                    childTask.Id,
                    escalationKind);
            }
        }
    }

    private static string ResolveEscalationEventGroup(string? escalationKind, string? explicitEventGroup)
    {
        if (!string.IsNullOrWhiteSpace(explicitEventGroup))
        {
            return explicitEventGroup.Trim().ToLowerInvariant();
        }

        return (escalationKind ?? string.Empty).Trim().ToLowerInvariant() switch
        {
            "scopeexpandpending" or "child_scope_expand_requested" => "scope_expand",
            "childwaitingapproval" or "child_waiting_approval" => "waiting_approval",
            "childfailed" or "child_failed" or "childescalated" or "child_escalated"
                or "mergefailed" or "dispatchfailed" or "deliveryverificationfailed" => "terminal_failure",
            "childtoolfaulthandoff" or "child_tool_fault_handoff" => "tool_fault",
            "childsessionidlestall" or "child_session_idle_stall" => "idle_stall",
            "allchildrenterminal" or "all_children_terminal" => "all_children_terminal",
            "childblocked" => "child_blocked",
            "childquestion" => "child_question",
            _ => string.IsNullOrWhiteSpace(escalationKind) ? "notice" : escalationKind.Trim().ToLowerInvariant()
        };
    }

    private static string? ResolveEscalationCorrelationId(
        string eventGroup,
        string? explicitCorrelationId,
        long? pendingScopeRevisionId,
        string? runId,
        string? stepId)
    {
        if (!string.IsNullOrWhiteSpace(explicitCorrelationId))
        {
            return explicitCorrelationId.Trim();
        }

        if (pendingScopeRevisionId.HasValue)
        {
            return $"scope-rev:{pendingScopeRevisionId.Value}";
        }

        if (string.Equals(eventGroup, "terminal_failure", StringComparison.OrdinalIgnoreCase))
        {
            return !string.IsNullOrWhiteSpace(runId) ? runId.Trim() : null;
        }

        if (!string.IsNullOrWhiteSpace(runId))
        {
            return !string.IsNullOrWhiteSpace(stepId)
                ? $"{runId.Trim()}:{stepId.Trim()}"
                : runId.Trim();
        }

        return string.IsNullOrWhiteSpace(stepId) ? null : stepId.Trim();
    }

    private long? NotifyChildScopeDecision(
        long childTaskId,
        long? fromTaskId,
        bool isUserChannel,
        Enum_MessageKind kind,
        string content,
        bool suppressOfflineWake = false)
    {
        if (_messageService is null || string.IsNullOrWhiteSpace(content))
        {
            return null;
        }

        if (suppressOfflineWake)
        {
            OfflineMessageWakeSuppressDepth.Value++;
        }

        try
        {
            TaskMessage sent = _messageService.SendMessage(childTaskId, new SendTaskMessageRequest
            {
                FromTaskId = fromTaskId,
                SenderRole = isUserChannel ? Enum_MessageSenderRole.User : Enum_MessageSenderRole.Agent,
                Kind = kind,
                Content = content
            });
            return sent.Id;
        }
        catch (Exception ex)
        {
            // 子单消息投递失败不影响范围审批状态。
            _logger?.LogWarning(
                ex,
                "向子工单 #{ChildTaskId} 投递范围审批通知失败（FromTaskId={FromTaskId}, Kind={MessageKind}），已忽略以不影响范围审批状态。",
                childTaskId,
                fromTaskId,
                kind);
            return null;
        }
        finally
        {
            if (suppressOfflineWake)
            {
                OfflineMessageWakeSuppressDepth.Value = Math.Max(0, OfflineMessageWakeSuppressDepth.Value - 1);
            }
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
            LatestReviewReviewer = latestReview?.Reviewer,
            LatestReviewReviewerRole = latestReview?.ReviewerRole,
            LatestReviewIsIndependent = IsIndependentReviewRecord(latestReview),
            LatestReviewReportPath = latestReview?.ReportPath,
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
        => ParentAuditGovernanceService.IsParentAuditStale(task, subtasks, latestAudit, currentCandidateFingerprint);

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

    internal static void EnsureNoExcludedIntersection(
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

    internal static List<string> MergeCumulativePaths(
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
        => _readOnlyGuard.RecordReadOnlyWorkspaceBaseline(taskId, scopeKey, targetDirectory, vcsKindOverride, isolationModeOverride);

    public ReadOnlyWorkspaceVerificationResult VerifyReadOnlyWorkspaceUntampered(
        long taskId,
        string scopeKey,
        bool throwOnViolation = true)
        => _readOnlyGuard.VerifyReadOnlyWorkspaceUntampered(taskId, scopeKey, throwOnViolation);

    public void EnsureReadOnlyWorkspaceUntampered(long taskId, string scopeKey)
        => _readOnlyGuard.EnsureReadOnlyWorkspaceUntampered(taskId, scopeKey);

    public void ClearReadOnlyWorkspaceBaseline(string scopeKey)
        => _readOnlyGuard.ClearReadOnlyWorkspaceBaseline(scopeKey);

    /// <summary>
    /// 清理指定工单名下的全部只读基线缓存与磁盘文件（工单取消/终结时调用，防止 readonly-baselines 残留）。
    /// </summary>
    public void ClearTaskReadOnlyBaselines(long taskId)
        => _readOnlyGuard.ClearTaskReadOnlyBaselines(taskId);

    /// <summary>
    /// 当其他合法工单合入主干并推进主仓库工作树后，刷新共享主仓上的活跃只读基线，
    /// 避免并发 PlanOnly / Workflow(read_only) 会话被误拦 READ_ONLY_WORKSPACE_MUTATED。
    /// </summary>
    public int RefreshSharedMainReadOnlyBaselines(string mainDirectory)
        => _readOnlyGuard.RefreshSharedMainReadOnlyBaselines(mainDirectory);

    private sealed class ScopeRuleSetProxy(IReadOnlyList<string> patterns)
    {
        private readonly ScopePathMatcher.ScopeRuleSet _rules = ScopePathMatcher.Compile(patterns);
        public bool Matches(string normalizedPath) => _rules.IsMatch(normalizedPath);
    }
}
