using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Server.Services;

/// <summary>
/// 统一构建 HTTP 与 MCP 看板快照响应体（含测试队列与合并队列实时进度），避免双端字段漂移。
/// </summary>
public sealed class BoardSnapshotPayloadBuilder
{
    private const long MERGE_REUSE_BASE_OVERHEAD_MS = 12_000;
    private const long MERGE_VERIFY_BASE_OVERHEAD_MS = 18_000;

    private readonly TaskBoardService _boardService;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly SessionWakeHub _wakeHub;
    private readonly ModelCatalogService? _modelCatalog;
    private readonly CollaborationWaitHub? _collabWaitHub;
    private readonly MergeWaitHub? _mergeWaitHub;
    private readonly TestExecutionQueueService? _testQueueService;
    private readonly MergeProgressTracker? _mergeProgressTracker;
    private readonly PerformancePlanService? _performancePlanService;
    private readonly IVcsWorkspaceProvider? _vcsProvider;
    private readonly WorkflowRuntimeStateProbe? _workflowStateProbe;

    public BoardSnapshotPayloadBuilder(
        TaskBoardService boardService,
        HarnessAdapterRegistry adapterRegistry,
        SessionWakeHub wakeHub,
        ModelCatalogService? modelCatalog = null,
        CollaborationWaitHub? collabWaitHub = null,
        MergeWaitHub? mergeWaitHub = null,
        TestExecutionQueueService? testQueueService = null,
        MergeProgressTracker? mergeProgressTracker = null,
        PerformancePlanService? performancePlanService = null,
        IVcsWorkspaceProvider? vcsProvider = null,
        WorkflowRuntimeStateProbe? workflowStateProbe = null)
    {
        _boardService = boardService;
        _adapterRegistry = adapterRegistry;
        _wakeHub = wakeHub;
        _modelCatalog = modelCatalog;
        _collabWaitHub = collabWaitHub;
        _mergeWaitHub = mergeWaitHub;
        _testQueueService = testQueueService;
        _mergeProgressTracker = mergeProgressTracker;
        _performancePlanService = performancePlanService;
        _vcsProvider = vcsProvider;
        _workflowStateProbe = workflowStateProbe;
    }

    public object Build(
        TaskFilterQuery? filter,
        IReadOnlyList<BoardRepositorySummary>? repositories = null,
        string? activeRepositoryId = null,
        object? userConfig = null)
    {
        BoardConfigHotReloader.TryRefreshMainConfigInPlace(_boardService.Config);
        BoardSnapshot snapshot = _boardService.GetBoardSnapshot(filter);
        TestQueueSnapshot? testQueue = _testQueueService?.GetSnapshot();
        MergeQueueSnapshot mergeQueue = BuildMergeQueueSnapshot(testQueue);
        PerformancePlanSnapshot? performancePlan = _performancePlanService?.GetSnapshot();
        List<object> adapters = BuildAdaptersPayload(_adapterRegistry);
        string? resolvedRepoId = activeRepositoryId ?? (string.IsNullOrWhiteSpace(_boardService.Config.RepositoryId) ? null : _boardService.Config.RepositoryId);
        long latestActivitySeq = _boardService.Notifier.CurrentSeq;
        IReadOnlyList<BoardActivityEvent> recentActivities = _boardService.Notifier.GetRecentActivities(resolvedRepoId, 20);
        long boardRevision = snapshot.Tasks.Aggregate(0L, static (acc, item) => acc + item.Revision);
        VerifyScalePolicyConfig verifyScale = _boardService.Config.VerifyScalePolicy ?? new VerifyScalePolicyConfig();
        CodeComplexityPolicyConfig codeComplexity = _boardService.Config.CodeComplexityPolicy ?? new CodeComplexityPolicyConfig();

        return new
        {
            hasActiveRepository = true,
            activeRepositoryId = resolvedRepoId,
            repositories = repositories ?? [],
            userConfig,
            snapshot,
            latestActivitySeq,
            boardRevision,
            recentActivities,
            adapters,
            modelsByAdapter = _modelCatalog?.GetAllModelsByAdapter() ?? new Dictionary<string, IReadOnlyList<AdapterModelOption>>(),
            connectedWaiterTaskIds = _wakeHub.GetConnectedTaskIds().ToList(),
            connectedCollabWaiterTaskIds = _collabWaitHub?.GetConnectedCallerTaskIds().ToList() ?? [],
            connectedMergeWaiterTaskIds = _mergeWaitHub?.GetConnectedTaskIds().ToList() ?? [],
            pendingMergeRetryTaskIds = _mergeWaitHub?.GetPendingRetryTaskIds().ToList() ?? [],
            workflowRunStatusByTaskId = _workflowStateProbe?.BuildRunStatusMap(snapshot.Tasks) ?? new Dictionary<long, string>(),
            testQueue,
            mergeQueue,
            performancePlan,
            config = new
            {
                _boardService.Config.DefaultAdapter,
                _boardService.Config.DefaultModel,
                _boardService.Config.AutoMergeByDefault,
                _boardService.Config.AutoPush,
                _boardService.Config.RequireWalkthroughByDefault,
                _boardService.Config.RequireParentAuditRound,
                _boardService.Config.DefaultWaitTimeoutSeconds,
                _boardService.Config.MaxWaitTimeoutSeconds,
                vcsKind = _boardService.Config.VcsKind,
                workspaceIsolationMode = _boardService.Config.WorkspaceIsolationMode,
                vcsCapabilities = _vcsProvider?.Capabilities ?? ResolveFallbackCapabilities(_boardService.Config.VcsKind),
                scopeEnforcement = _boardService.Config.ScopeEnforcement,
                reviewPolicy = _boardService.Config.ReviewPolicy,
                workflowDraftApprovalPolicy = _boardService.Config.WorkflowDraftApprovalPolicy,
                allowAgentSelfExpandScope = _boardService.Config.AllowAgentSelfExpandScope,
                defaultAllowedScopes = _boardService.Config.DefaultAllowedScopes,
                verifyPresets = _boardService.Config.VerifyPresets.Keys.ToList(),
                antigravitySyncScriptPath = ResolveAntigravitySyncScriptPath(snapshot.RepositoryRoot),
                governanceGuards = new
                {
                    verifyScale = new
                    {
                        enabled = verifyScale.Enabled,
                        enforcementMode = verifyScale.EffectiveEnforcementMode.ToString(),
                        maxAddedTestMethods = verifyScale.MaxAddedTestMethods,
                        maxAddedTestLines = verifyScale.MaxAddedTestLines,
                        maxTotalAddedTestFiles = verifyScale.MaxTotalAddedTestFiles,
                        allowAgentSelfWaiver = verifyScale.AllowAgentSelfWaiver
                    },
                    codeComplexity = new
                    {
                        enabled = codeComplexity.Enabled,
                        enforcementMode = codeComplexity.EnforcementMode.ToString(),
                        checkMode = codeComplexity.CheckMode.ToString(),
                        maxCyclomaticComplexity = codeComplexity.MaxCyclomaticComplexity,
                        maxNestingDepth = codeComplexity.MaxNestingDepth,
                        maxConstructorParameters = codeComplexity.MaxConstructorParameters,
                        excludePositionalRecords = codeComplexity.ExcludePositionalRecords,
                        requireExemptionReason = codeComplexity.RequireExemptionReason
                    }
                }
            }
        };
    }

    public static object BuildZeroRepoPayload(
        HarnessAdapterRegistry adapterRegistry,
        IReadOnlyList<BoardRepositorySummary> repositories,
        object userConfig,
        string effectiveDefaultAdapter,
        string effectiveDefaultModel,
        PerformancePlanService? performancePlanService = null)
    {
        List<object> adapters = BuildAdaptersPayload(adapterRegistry);
        Dictionary<string, IReadOnlyList<AdapterModelOption>> modelsByAdapter = BuildGlobalModelsByAdapter(adapterRegistry);
        PerformancePlanSnapshot? performancePlan = performancePlanService?.GetSnapshot();

        return new
        {
            hasActiveRepository = false,
            activeRepositoryId = (string?)null,
            repositories,
            userConfig,
            snapshot = (BoardSnapshot?)null,
            latestActivitySeq = 0L,
            boardRevision = 0L,
            recentActivities = Array.Empty<BoardActivityEvent>(),
            adapters,
            modelsByAdapter,
            connectedWaiterTaskIds = Array.Empty<long>(),
            connectedCollabWaiterTaskIds = Array.Empty<long>(),
            connectedMergeWaiterTaskIds = Array.Empty<long>(),
            pendingMergeRetryTaskIds = Array.Empty<long>(),
            workflowRunStatusByTaskId = new Dictionary<long, string>(),
            testQueue = (TestQueueSnapshot?)null,
            mergeQueue = (MergeQueueSnapshot?)null,
            performancePlan,
            config = new
            {
                defaultAdapter = effectiveDefaultAdapter,
                defaultModel = effectiveDefaultModel,
                autoMergeByDefault = true,
                autoPush = true,
                requireWalkthroughByDefault = false,
                requireParentAuditRound = true,
                defaultWaitTimeoutSeconds = Core.Constants.BoardCoreConsts.DEFAULT_WAIT_TIMEOUT_SECONDS,
                maxWaitTimeoutSeconds = Core.Constants.BoardCoreConsts.MAX_WAIT_TIMEOUT_SECONDS,
                verifyPresets = Array.Empty<string>(),
                antigravitySyncScriptPath = ResolveAntigravitySyncScriptPath(null)
            }
        };
    }

    public static List<object> BuildAdaptersPayload(HarnessAdapterRegistry adapterRegistry)
    {
        return adapterRegistry.GetAll().Select(adapter =>
        {
            Adapters.Models.HarnessCapabilities caps = adapter.Capabilities;
            return (object)new
            {
                name = adapter.Name,
                displayName = string.IsNullOrWhiteSpace(caps.DisplayName) ? adapter.Name : caps.DisplayName,
                transportKind = caps.TransportKind.ToString(),
                isAvailable = adapter.IsAvailable,
                statusSummary = adapter.StatusSummary,
                capabilities = new
                {
                    supportsLiveProbe = caps.SupportsLiveProbe,
                    supportsConnectionConfig = caps.SupportsConnectionConfig,
                    supportsDynamicModelSync = caps.SupportsDynamicModelSync,
                    supportsInterruptWithoutArchive = caps.SupportsInterruptWithoutArchive,
                    supportsSessionResume = caps.SupportsSessionResume,
                    supportsLiveSteering = caps.SupportsLiveSteering,
                    steeringDegradationReason = caps.SteeringDegradationReason
                }
            };
        }).ToList();
    }

    public static Dictionary<string, IReadOnlyList<AdapterModelOption>> BuildGlobalModelsByAdapter(HarnessAdapterRegistry adapterRegistry)
    {
        Dictionary<string, IReadOnlyList<AdapterModelOption>> result = new(StringComparer.OrdinalIgnoreCase);
        foreach (IHarnessAdapter adapter in adapterRegistry.GetAll())
        {
            result[adapter.Name] = adapter.GetBuiltInModels();
        }
        return result;
    }

    public static string ResolveAntigravitySyncScriptPath(string? repositoryRoot, string? appBaseDirectory = null)
    {
        if (!string.IsNullOrWhiteSpace(repositoryRoot))
        {
            string repoCandidate = Path.GetFullPath(Path.Combine(repositoryRoot, "Tools", "AgentBoard", "SyncAntigravity.ps1"));
            if (File.Exists(repoCandidate))
            {
                return repoCandidate;
            }
        }

        string baseDir = string.IsNullOrWhiteSpace(appBaseDirectory) ? AppContext.BaseDirectory : appBaseDirectory;
        if (!string.IsNullOrWhiteSpace(baseDir))
        {
            DirectoryInfo? current = new(Path.GetFullPath(baseDir));
            for (int depth = 0; depth < 8 && current is not null; depth++)
            {
                string directCandidate = Path.Combine(current.FullName, "SyncAntigravity.ps1");
                if (File.Exists(directCandidate))
                {
                    return Path.GetFullPath(directCandidate);
                }

                string nestedCandidate = Path.Combine(current.FullName, "Tools", "AgentBoard", "SyncAntigravity.ps1");
                if (File.Exists(nestedCandidate))
                {
                    return Path.GetFullPath(nestedCandidate);
                }

                current = current.Parent;
            }
        }

        if (!string.IsNullOrWhiteSpace(repositoryRoot))
        {
            return Path.GetFullPath(Path.Combine(repositoryRoot, "Tools", "AgentBoard", "SyncAntigravity.ps1"));
        }

        return Path.GetFullPath(Path.Combine(Directory.GetCurrentDirectory(), "Tools", "AgentBoard", "SyncAntigravity.ps1"));
    }

    private static VcsCapabilities ResolveFallbackCapabilities(Enum_VcsKind vcsKind)
    {
        return vcsKind switch
        {
            Enum_VcsKind.Directory => VcsCapabilities.DirectoryDefault,
            Enum_VcsKind.Svn => VcsCapabilities.SvnDefault,
            _ => VcsCapabilities.GitDefault
        };
    }

    public MergeQueueSnapshot BuildMergeQueueSnapshot(TestQueueSnapshot? testQueue = null)
    {
        long? lockTaskId = _boardService.Runtime.MergeLockTaskId;
        long? activeMergeTaskId = _boardService.Runtime.ActiveMergeTaskId;

        long? activeVerifyRemainingMs = null;
        if (activeMergeTaskId.HasValue && testQueue is not null)
        {
            TestRunRecord? activeMergeVerify = testQueue.Running.FirstOrDefault(r => r.TaskId == activeMergeTaskId.Value && r.Kind == Core.Enums.Enum_TestRunKind.MergeVerify)
                ?? testQueue.Queued.FirstOrDefault(r => r.TaskId == activeMergeTaskId.Value && r.Kind == Core.Enums.Enum_TestRunKind.MergeVerify);
            activeVerifyRemainingMs = activeMergeVerify?.EstimatedRemainingMs;
        }

        ActiveMergeStatus? activeStatus = _mergeProgressTracker?.GetActiveStatus(activeVerifyRemainingMs);
        IReadOnlyList<TaskItem> orderedMergeTasks = _boardService.GetOrderedMergeQueue();

        List<MergeQueueEntrySnapshot> queuedEntries = [];
        long accumulatedWaitMs = activeStatus?.EstimatedRemainingMs ?? 0;
        bool canAccumulateWait = activeStatus is null || activeStatus.EstimatedRemainingMs.HasValue;

        int pos = 1;
        foreach (TaskItem item in orderedMergeTasks)
        {
            if (activeMergeTaskId.HasValue && item.Id == activeMergeTaskId.Value)
            {
                continue;
            }

            bool blockedByLock = lockTaskId.HasValue && lockTaskId.Value != item.Id;
            bool likelyReusable = _testQueueService?.HasAnyVerifiedTreeForTask(item.Id, item.VerifyPreset) == true;
            long? estimatedWaitMs = !blockedByLock && canAccumulateWait ? accumulatedWaitMs : null;

            queuedEntries.Add(new MergeQueueEntrySnapshot
            {
                TaskId = item.Id,
                TaskTitle = item.Title,
                QueuePosition = pos++,
                Priority = item.Priority,
                EnqueuedAtUtc = item.UpdatedAtUtc,
                RetryCount = item.RetryCount,
                UpstreamConflictRetryCount = item.UpstreamConflictRetryCount,
                BlockedByMergeLock = blockedByLock,
                LikelyReusableVerification = likelyReusable,
                EstimatedWaitMs = estimatedWaitMs
            });

            if (canAccumulateWait && !blockedByLock)
            {
                if (likelyReusable)
                {
                    accumulatedWaitMs += MERGE_REUSE_BASE_OVERHEAD_MS;
                }
                else
                {
                    long? presetEst = _testQueueService?.EstimatePresetDurationMs(item.VerifyPreset);
                    if (presetEst.HasValue)
                    {
                        accumulatedWaitMs += MERGE_VERIFY_BASE_OVERHEAD_MS + presetEst.Value;
                    }
                    else
                    {
                        canAccumulateWait = false;
                    }
                }
            }
        }

        return new MergeQueueSnapshot
        {
            QueuesPaused = _boardService.Runtime.QueuesPaused,
            MergeLockTaskId = lockTaskId,
            Active = activeStatus,
            Queued = queuedEntries
        };
    }
}
