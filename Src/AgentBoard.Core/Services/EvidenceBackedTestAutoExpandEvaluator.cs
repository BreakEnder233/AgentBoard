using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

/// <summary>
/// 证据驱动测试自愈与受护栏测试自扩范围求值协作者：
/// 负责评估失败测试因果证据、活跃工单并发写冲突检测、受护栏测试单文件校验、黑名单豁免并集提取与自动批准扩范围落库。
/// </summary>
public sealed class EvidenceBackedTestAutoExpandEvaluator
{
    private static readonly HashSet<string> AllowedAutoExpandTestExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".cs", ".fs", ".vb",
        ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs",
        ".py", ".go", ".rs", ".java", ".kt", ".kts",
        ".cpp", ".cc", ".cxx", ".c", ".h", ".hpp"
    };

    private readonly ITaskRepository _taskRepository;
    private readonly ITaskGovernanceRepository _govRepository;
    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier;
    private readonly Func<ITestFailureEvidenceProvider?> _getTestFailureEvidenceProvider;
    private readonly Func<Func<string, SmartTestConfig?, IReadOnlyList<string>>?> _getTestProjectRootsResolver;
    private readonly Func<Func<string, SmartTestConfig?, IReadOnlyList<string>>?> _getNonTestProjectRootsResolver;

    public EvidenceBackedTestAutoExpandEvaluator(
        ITaskRepository taskRepository,
        ITaskGovernanceRepository govRepository,
        BoardProjectConfig config,
        BoardChangeNotifier notifier,
        Func<ITestFailureEvidenceProvider?>? getTestFailureEvidenceProvider = null,
        Func<Func<string, SmartTestConfig?, IReadOnlyList<string>>?>? getTestProjectRootsResolver = null,
        Func<Func<string, SmartTestConfig?, IReadOnlyList<string>>?>? getNonTestProjectRootsResolver = null)
    {
        _taskRepository = taskRepository ?? throw new ArgumentNullException(nameof(taskRepository));
        _govRepository = govRepository ?? throw new ArgumentNullException(nameof(govRepository));
        _config = config ?? throw new ArgumentNullException(nameof(config));
        _notifier = notifier ?? throw new ArgumentNullException(nameof(notifier));
        _getTestFailureEvidenceProvider = getTestFailureEvidenceProvider ?? (static () => null);
        _getTestProjectRootsResolver = getTestProjectRootsResolver ?? (static () => null);
        _getNonTestProjectRootsResolver = getNonTestProjectRootsResolver ?? (static () => null);
    }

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
            !string.Equals(revision.ApprovalSource, TaskGovernanceService.EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE, StringComparison.OrdinalIgnoreCase))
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
                !string.Equals(rev.ApprovalSource, TaskGovernanceService.EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE, StringComparison.OrdinalIgnoreCase))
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
                TaskGovernanceService.EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE,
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

    public (TaskScopeRevision Revision, bool AutoApproved, IReadOnlyList<string> NewlyAddedPaths) ApplyAutoApprovedExpand(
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
            TaskGovernanceService.EnsureTaskScopeConfigNotCorrupted(freshTask, "申请扩大修改范围");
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
                TaskGovernanceService.EnsureNoExcludedIntersection(freshTask, normalizedNew, evidenceRepairRejectReason);
            }

            List<string> cumulative = TaskGovernanceService.MergeCumulativePaths(freshTask.AllowedScopes, normalizedNew, out addedPaths);
            IReadOnlyList<TaskScopeRevision> existingRevs = _govRepository.GetScopeRevisions(freshTask.Id);
            int maxRev = existingRevs.Count > 0 ? existingRevs.Max(r => r.Revision) : 0;
            int nextRev = Math.Max(freshTask.CurrentScopeRevision, maxRev) + 1;
            freshTask.AllowedScopes = cumulative;
            freshTask.CurrentScopeRevision = nextRev;
            freshTask.UpdatedAtUtc = now;
            _taskRepository.UpdateTask(freshTask);

            bool isEvidenceRepair = string.Equals(
                approvalSource,
                TaskGovernanceService.EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE,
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

    public bool TryEvaluateEvidenceBackedTestRepair(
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
        TestFailureEvidence? evidence = _getTestFailureEvidenceProvider()?.GetLatestFailureEvidence(task.Id);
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

    public bool HasConcurrentActiveTaskWriteConflict(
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

    public bool IsEligibleForGuardedTestAutoExpand(TaskItem task, IReadOnlyList<string> normalizedNew)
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

        Func<string, SmartTestConfig?, IReadOnlyList<string>>? resolver = _getTestProjectRootsResolver();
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
        Func<string, SmartTestConfig?, IReadOnlyList<string>>? resolver = _getNonTestProjectRootsResolver();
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

    private static bool IsAllowedAutoExpandTestSourceFile(string normalizedPath)
    {
        string ext = Path.GetExtension(Path.GetFileName(normalizedPath));
        return !string.IsNullOrEmpty(ext) && AllowedAutoExpandTestExtensions.Contains(ext);
    }

    internal static bool IsExistingDirectoryInWorkspace(string? rootPath, string normalizedRelativePath)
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
}
