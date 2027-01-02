using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Git.Services.Presets;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Extensions;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Workflow.Storage;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Server.Services;

/// <summary>
/// 单个 Git 仓库的完整隔离运行时上下文：持有独立 SQLite 数据、Worktree 管理、调度队列与后台巡检循环。
/// </summary>
public sealed class BoardRepositoryContext : IAsyncDisposable
{
    private readonly List<BackgroundService> _workers;
    private readonly SemaphoreSlim _lifecycleGate = new(1, 1);
    private readonly string _databasePath;
    private bool _workersStarted;
    private bool _disposed;

    public BoardRepositoryContext(
        RegisteredRepositoryEntry registration,
        BoardProjectConfig config,
        BoardChangeNotifier notifier,
        HarnessAdapterRegistry adapterRegistry,
        IProcessRunner processRunner,
        PerformancePlanService? performancePlanService,
        ILoggerFactory loggerFactory,
        string? globalWorkflowsRoot = null,
        WorkflowResourceLockManager? resourceLockManager = null,
        string? userHomeDirectory = null,
        DelegatedWorkflowService? delegatedWorkflowService = null)
    {
        Registration = registration;
        Config = config;
        RepoId = registration.Id;
        ResourceLockManager = resourceLockManager ?? new WorkflowResourceLockManager(notifier);
        InPlaceReadLeaseRegistry = new InPlaceReadLeaseRegistry(notifier);

        string databasePath = config.ResolveDatabasePath();
        _databasePath = databasePath;
        LogStore = new BoardLogStore(
            config.ResolveLogsRootPath(),
            config.ResolveTestLogsRootPath(),
            config.LogRetentionDays,
            config.LogMaxFileSizeMb,
            testLogRetentionDays: config.TestLogRetentionDays,
            testLogMaxTotalMb: config.TestLogMaxTotalMb);
        LogLevel minLogLevel = BoardLogStore.ParseMinLevel(config.LogMinLevel, LogLevel.Information);
        ILoggerFactory scopedLoggerFactory = new RepoScopedLoggerFactory(loggerFactory, LogStore, minLogLevel);

        string runtimeStatePath = Path.Combine(
            config.ResolveDataDirectoryPath(),
            BoardRuntimeController.RUNTIME_STATE_FILE_NAME);
        RuntimeController = new BoardRuntimeController(config, notifier, runtimeStatePath);
        if (performancePlanService is not null)
        {
            performancePlanService.ApplyActivePresetRuntimeTo(RuntimeController);
            RuntimeController.SetManualRuntimeSettingsReconciler(r => performancePlanService.ReconcileActivePresetWithRuntime(r));
        }

        SqliteTaskRepository taskRepo = new(
            databasePath,
            scopedLoggerFactory.CreateLogger<SqliteTaskRepository>());
        taskRepo.Initialize();
        TaskRepository = taskRepo;
        CliIdempotencyStore idempotencyStore = new(databasePath);
        idempotencyStore.Initialize();
        IdempotencyStore = idempotencyStore;
        SqliteWorkflowRunRepository workflowRunRepo = new(taskRepo);
        workflowRunRepo.Initialize();
        WorkflowRunRepository = workflowRunRepo;
        SqliteWorkflowDraftRepository workflowDraftRepo = new(taskRepo);
        workflowDraftRepo.Initialize();
        WorkflowDraftRepository = workflowDraftRepo;
        TagRepository = new SqliteTagRepository(databasePath, taskRepo);
        TimelineRepository = new SqliteTaskTimelineRepository(databasePath, taskRepo);
        MessageRepository = new SqliteTaskMessageRepository(databasePath, taskRepo);
        SteeringNoteRepository = new SqliteSteeringNoteRepository(databasePath, taskRepo);
        AttachmentRepository = new SqliteTaskAttachmentRepository(databasePath, taskRepo);
        AdapterModelRepository = new SqliteAdapterModelRepository(databasePath, taskRepo);
        ScheduledTaskRepository = new SqliteScheduledTaskRepository(databasePath, taskRepo);
        SqliteTestQueueStateRepository testQueueStateRepo = new(databasePath, taskRepo);
        testQueueStateRepo.Initialize();
        TestQueueStateRepository = testQueueStateRepo;

        TagService = new TagService(TagRepository, notifier);
        TagService.EnsureDefaultTagsSeeded();
        AttachmentService = new TaskAttachmentService(AttachmentRepository, TaskRepository, config, notifier);
        StorageService = new TaskStorageService(TaskRepository, config, notifier, AttachmentService);
        MessageService = new TaskMessageService(TaskRepository, MessageRepository, notifier);
        SteeringService = new TaskSteeringService(TaskRepository, SteeringNoteRepository, notifier, RepoId);
        TimelineService = new TimelineAnalyticsService(TaskRepository, TimelineRepository, TagService, RuntimeController);

        GovernanceRepository = new SqliteTaskGovernanceRepository(
            taskRepo,
            scopedLoggerFactory.CreateLogger<SqliteTaskGovernanceRepository>());
        GovernanceService = new TaskGovernanceService(
            TaskRepository,
            GovernanceRepository,
            config,
            StorageService,
            notifier,
            MessageService,
            logger: scopedLoggerFactory.CreateLogger<TaskGovernanceService>());
        ProgressSummaryService = new ProgressSummaryService(TaskRepository, GovernanceRepository, GovernanceService);
        ReportExportService = new TaskReportExportService(TaskRepository, GovernanceService, StorageService);
        KnowledgeService = new RepoKnowledgeService(
            taskRepo,
            TaskRepository,
            GovernanceRepository,
            StorageService,
            notifier,
            scopedLoggerFactory.CreateLogger<RepoKnowledgeService>());
        TaskLedgerRepository = new SqliteTaskLedgerRepository(taskRepo);
        TaskLedgerService = new TaskLedgerService(TaskLedgerRepository, TaskRepository, notifier);

        BoardService = new TaskBoardService(
            TaskRepository,
            config,
            notifier,
            TagService,
            TimelineRepository,
            MessageService,
            RuntimeController,
            ScheduledTaskRepository,
            AttachmentService,
            StorageService,
            GovernanceService,
            inPlaceReadLeaseRegistry: InPlaceReadLeaseRegistry);
        BoardService.AttachKnowledgeService(KnowledgeService);
        GovernanceService.AttachKnowledgeService(KnowledgeService);

        PrecheckRunner = new ProcessScheduledPrecheckRunner(processRunner);
        ScheduledTaskService = new ScheduledTaskService(
            ScheduledTaskRepository,
            TaskRepository,
            BoardService,
            config,
            notifier,
            TagService,
            timeZone: null,
            precheckRunner: PrecheckRunner);

        MergeProgressTracker = new MergeProgressTracker(notifier);
        TestDurationStats = new TestDurationStatsService(TestQueueStateRepository);
        TestProfiler = new TestProfilerService(TestQueueStateRepository);
        SmartTestAdvisor = new SmartTestAdvisorService(
            BoardService,
            processRunner,
            notifier,
            TestDurationStats,
            TestProfiler);
        TestQueueService = new TestExecutionQueueService(
            BoardService,
            processRunner,
            notifier,
            scopedLoggerFactory.CreateLogger<TestExecutionQueueService>(),
            TimelineRepository,
            TestQueueStateRepository,
            TestDurationStats,
            testProfiler: TestProfiler,
            smartTestAdvisor: SmartTestAdvisor);
        GovernanceService.AttachTestFailureEvidenceProvider(
            TestQueueService,
            SmartTestPresetResolver.DiscoverTestProjectRoots,
            SmartTestPresetResolver.DiscoverNonTestProjectRoots);

        Enum_VcsKind effectiveVcsKind = config.VcsKind == Enum_VcsKind.Auto
            ? VcsDetectionHelper.DetectVcsKind(config.RepositoryRoot)
            : config.VcsKind;
        config.VcsKind = effectiveVcsKind;
        EffectiveVcsKind = effectiveVcsKind;

        if (effectiveVcsKind == Enum_VcsKind.Git)
        {
            GitWorkspaceManager gitWorkspaceManager = new(
                config,
                processRunner,
                TestQueueService,
                RuntimeController,
                MergeProgressTracker,
                BoardService,
                testProfiler: TestProfiler);
            VcsProvider = new GitVcsWorkspaceProvider(gitWorkspaceManager, config, processRunner);
        }
        else if (effectiveVcsKind == Enum_VcsKind.Svn)
        {
            VcsProvider = new SvnWorkspaceProvider(
                config,
                processRunner,
                scopedLoggerFactory.CreateLogger<SvnWorkspaceProvider>());
        }
        else
        {
            VcsProvider = new DirectorySnapshotWorkspaceProvider(config);
        }

        TestQueueService.SetVcsProvider(VcsProvider);
        VcsCapabilities initialVcsCaps = VcsProvider.Capabilities;
        RuntimeController.SetWorkspaceIsolationState(
            initialVcsCaps.EffectiveIsolationMode,
            initialVcsCaps.UsesInPlaceWorkspace,
            initialVcsCaps.IsolationModeReason);

        ModelCatalog = new ModelCatalogService(adapterRegistry, config, AdapterModelRepository, notifier);
        PromptProfileResolver = new AdapterPromptProfileResolver(adapterRegistry, BoardService);
        AdapterHandler = new BoardMcpAdapterHandler(adapterRegistry, ModelCatalog, notifier);

        WakeHub = new SessionWakeHub(notifier);
        CollaborationWaitHub = new CollaborationWaitHub(BoardService, MessageService, notifier);
        MergeWaitHub = new MergeWaitHub(BoardService, notifier);
        WorkflowWaitHub = new WorkflowWaitHub(notifier);
        DeliveryGateService = new TaskDeliveryGateService(
            BoardService,
            VcsProvider,
            GovernanceService,
            TestQueueService,
            StorageService,
            KnowledgeService);
        string resolvedGlobalWorkflowsRoot = !string.IsNullOrWhiteSpace(globalWorkflowsRoot)
            ? globalWorkflowsRoot
            : Path.Combine(UserBoardConfigStore.ResolveUserHomeDirectory(), "workflows");
        string resolvedUserHome = !string.IsNullOrWhiteSpace(userHomeDirectory)
            ? userHomeDirectory
            : (Path.GetDirectoryName(resolvedGlobalWorkflowsRoot) ?? UserBoardConfigStore.ResolveUserHomeDirectory());
        ExtensionEngine = new ExtensionExecutionEngine(
            config,
            BoardService,
            GovernanceService,
            KnowledgeService,
            processRunner,
            notifier,
            resolvedUserHome);
        WorkflowDraftService = new WorkflowDraftService(
            WorkflowDraftRepository,
            new WorkflowLibraryStore(resolvedGlobalWorkflowsRoot, config.RepositoryRoot),
            config,
            StorageService,
            notifier,
            RepoId);
        WorkflowCoordinator = new WorkflowCoordinator(
            BoardService,
            WorkflowRunRepository,
            VcsProvider,
            adapterRegistry,
            PromptProfileResolver,
            DeliveryGateService,
            WorkflowWaitHub,
            processRunner,
            resolvedGlobalWorkflowsRoot,
            scopedLoggerFactory.CreateLogger<WorkflowCoordinator>(),
            TestQueueService,
            GovernanceService,
            StorageService,
            TagService,
            MergeWaitHub,
            TaskLedgerService,
            KnowledgeService,
            ResourceLockManager,
            SteeringService,
            WorkflowDraftService,
            MessageService);
        WorkflowStartupRecoveryService = new WorkflowStartupRecoveryService(
            BoardService,
            WorkflowRunRepository,
            WorkflowCoordinator,
            scopedLoggerFactory.CreateLogger<WorkflowStartupRecoveryService>(),
            TestQueueService,
            delegatedWorkflowService);
        ParentEscalationCoordinator = new ParentEscalationCoordinator(
            BoardService,
            adapterRegistry,
            CollaborationWaitHub,
            WakeHub,
            scopedLoggerFactory.CreateLogger<ParentEscalationCoordinator>(),
            MessageService,
            GovernanceService,
            StorageService,
            VcsProvider,
            TaskLedgerService,
            WorkflowRunRepository,
            SteeringService,
            userHomeDirectory);
        GovernanceService.ParentEscalationRaised += ParentEscalationCoordinator.OnParentEscalationRaised;
        WorkflowCoordinator.OrchestratorEscalationRaised += ParentEscalationCoordinator.OnParentEscalationRaised;
        MessageService.MessageSent += ParentEscalationCoordinator.OnTaskMessageSent;

        SnapshotPayloadBuilder = new BoardSnapshotPayloadBuilder(
            BoardService,
            adapterRegistry,
            WakeHub,
            ModelCatalog,
            CollaborationWaitHub,
            MergeWaitHub,
            TestQueueService,
            MergeProgressTracker,
            performancePlanService,
            VcsProvider,
            WorkflowCoordinator.StateProbe);

        IndependentDiffReviewService = new IndependentDiffReviewService(
            BoardService,
            adapterRegistry,
            VcsProvider,
            processRunner,
            GovernanceService,
            scopedLoggerFactory.CreateLogger<IndependentDiffReviewService>(),
            TaskLedgerService,
            ParentEscalationCoordinator.TryNotifyCreatorReviewTimeoutAsync);

        ParentIndependentAuditService = new ParentIndependentAuditService(
            BoardService,
            adapterRegistry,
            VcsProvider,
            processRunner,
            GovernanceService,
            scopedLoggerFactory.CreateLogger<ParentIndependentAuditService>(),
            TaskLedgerService,
            ParentEscalationCoordinator.TryNotifyCreatorReviewTimeoutAsync);

        Coordinator = new TaskExecutionCoordinator(
            BoardService,
            adapterRegistry,
            WakeHub,
            scopedLoggerFactory.CreateLogger<TaskExecutionCoordinator>(),
            VcsProvider,
            TagService,
            CollaborationWaitHub,
            MergeWaitHub,
            MessageService,
            MergeProgressTracker,
            PromptProfileResolver,
            GovernanceService,
            processRunner,
            DeliveryGateService,
            IndependentDiffReviewService,
            TaskLedgerService,
            TestQueueService,
            SteeringService);
        Coordinator.AttachWorkflowCoordinator(WorkflowCoordinator);
        WorkflowCoordinator.AttachTaskCoordinator(Coordinator);

        McpDispatcher = new BoardMcpToolDispatcher(
            BoardService,
            Coordinator,
            adapterRegistry,
            WakeHub,
            TagService,
            TimelineService,
            MessageService,
            ModelCatalog,
            CollaborationWaitHub,
            ScheduledTaskService,
            MergeWaitHub,
            TestQueueService,
            MergeProgressTracker,
            performancePlanService,
            AttachmentService,
            PromptProfileResolver,
            AdapterHandler,
            LogStore,
            scopedLoggerFactory.CreateLogger<BoardMcpToolDispatcher>(),
            VcsProvider,
            GovernanceService,
            ProgressSummaryService,
            ReportExportService,
            ParentEscalationCoordinator,
            KnowledgeService,
            ParentIndependentAuditService,
            SteeringService);

        _workers =
        [
            new TaskSchedulerBackgroundService(
                BoardService,
                Coordinator,
                notifier,
                scopedLoggerFactory.CreateLogger<TaskSchedulerBackgroundService>()),
            new ScheduledTaskBackgroundService(
                ScheduledTaskService,
                scopedLoggerFactory.CreateLogger<ScheduledTaskBackgroundService>(),
                RuntimeController),
            new MergeQueueBackgroundService(
                BoardService,
                Coordinator,
                notifier,
                scopedLoggerFactory.CreateLogger<MergeQueueBackgroundService>(),
                TestQueueService,
                vcsProvider: VcsProvider),
            new ExternalSessionMonitorBackgroundService(
                BoardService,
                Coordinator,
                CollaborationWaitHub,
                MergeWaitHub,
                TestQueueService,
                scopedLoggerFactory.CreateLogger<ExternalSessionMonitorBackgroundService>(),
                VcsProvider,
                WakeHub,
                GovernanceService,
                ParentEscalationCoordinator,
                WorkflowRunRepository,
                adapterRegistry)
        ];

        scopedLoggerFactory.CreateLogger<BoardRepositoryContext>().LogInformation(
            "已初始化仓库上下文 {RepoName}（{RepoId} | VCS={VcsKind}）| 目录：{RepoPath} | 数据目录：{DataDir}",
            config.RepositoryName,
            RepoId,
            EffectiveVcsKind,
            config.RepositoryRoot,
            config.ResolveDataDirectoryPath());
    }

    public string RepoId { get; }
    public Enum_VcsKind EffectiveVcsKind { get; }
    public RegisteredRepositoryEntry Registration { get; private set; }
    public BoardProjectConfig Config { get; }
    public BoardLogStore LogStore { get; }
    public BoardRuntimeController RuntimeController { get; }
    public ITaskRepository TaskRepository { get; }
    public CliIdempotencyStore IdempotencyStore { get; }
    public IWorkflowRunRepository WorkflowRunRepository { get; }
    public IWorkflowDraftRepository WorkflowDraftRepository { get; }
    public WorkflowDraftService WorkflowDraftService { get; }
    public ITagRepository TagRepository { get; }
    public ITaskTimelineRepository TimelineRepository { get; }
    public ITaskMessageRepository MessageRepository { get; }
    public ISteeringNoteRepository SteeringNoteRepository { get; }
    public ITaskAttachmentRepository AttachmentRepository { get; }
    public IAdapterModelRepository AdapterModelRepository { get; }
    public IScheduledTaskRepository ScheduledTaskRepository { get; }
    public ITestQueueStateRepository TestQueueStateRepository { get; }
    public TagService TagService { get; }
    public TaskAttachmentService AttachmentService { get; }
    public TaskStorageService StorageService { get; }
    public TaskMessageService MessageService { get; }
    public TaskSteeringService SteeringService { get; }
    public TimelineAnalyticsService TimelineService { get; }
    public TaskBoardService BoardService { get; }
    public IScheduledPrecheckRunner PrecheckRunner { get; }
    public ScheduledTaskService ScheduledTaskService { get; }
    public MergeProgressTracker MergeProgressTracker { get; }
    public TestDurationStatsService TestDurationStats { get; }
    public TestProfilerService TestProfiler { get; }
    public SmartTestAdvisorService SmartTestAdvisor { get; }
    public TestExecutionQueueService TestQueueService { get; }
    public IVcsWorkspaceProvider VcsProvider { get; }
    public ITaskGovernanceRepository GovernanceRepository { get; }
    public TaskGovernanceService GovernanceService { get; }
    public ProgressSummaryService ProgressSummaryService { get; }
    public TaskReportExportService ReportExportService { get; }
    public RepoKnowledgeService KnowledgeService { get; }
    public SqliteTaskLedgerRepository TaskLedgerRepository { get; }
    public TaskLedgerService TaskLedgerService { get; }
    public ModelCatalogService ModelCatalog { get; }
    public AdapterPromptProfileResolver PromptProfileResolver { get; }
    public BoardMcpAdapterHandler AdapterHandler { get; }
    public SessionWakeHub WakeHub { get; }
    public CollaborationWaitHub CollaborationWaitHub { get; }
    public MergeWaitHub MergeWaitHub { get; }
    public WorkflowWaitHub WorkflowWaitHub { get; }
    public WorkflowResourceLockManager ResourceLockManager { get; }
    public InPlaceReadLeaseRegistry InPlaceReadLeaseRegistry { get; }
    public TaskDeliveryGateService DeliveryGateService { get; }
    public WorkflowCoordinator WorkflowCoordinator { get; }
    public WorkflowStartupRecoveryService WorkflowStartupRecoveryService { get; }
    public ParentEscalationCoordinator ParentEscalationCoordinator { get; }
    public BoardSnapshotPayloadBuilder SnapshotPayloadBuilder { get; }
    public IndependentDiffReviewService IndependentDiffReviewService { get; }
    public ParentIndependentAuditService ParentIndependentAuditService { get; }
    public TaskExecutionCoordinator Coordinator { get; }
    public ExtensionExecutionEngine ExtensionEngine { get; }
    public BoardMcpToolDispatcher McpDispatcher { get; }

    public void UpdateRegistrationMetadata(RegisteredRepositoryEntry updated)
    {
        Registration = updated;
        if (!string.IsNullOrWhiteSpace(updated.Name))
        {
            Config.RepositoryName = updated.Name;
        }
    }

    /// <summary>
    /// 按绑定会话 ID 或当前工作目录反查本仓库唯一命中的非终态工单 ID：
    /// 1) 优先按 sessionId 精确匹配非终态工单（主会话优先，其次关联会话；多工单歧义时不误绑）；
    /// 2) 其次按 cwd 精确/子路径最长前缀匹配单个非终态工单的独立隔离 WorktreePath
    ///    （非 InPlaceBackup 或存在多个活跃非终态工单时，主目录 RepositoryRoot 严禁绑定，防止串单）。
    /// </summary>
    public long? TryResolveTaskIdBySessionOrWorkspace(string? sessionId, string? cwd)
    {
        IReadOnlyList<Core.Models.TaskItem> activeTasks;
        try
        {
            activeTasks = BoardService.ListTasks(new Core.Models.TaskFilterQuery
            {
                IncludeArchived = false,
                FilterTerminalOnly = false
            });
        }
        catch
        {
            return null;
        }

        List<Core.Models.TaskItem> nonTerminalTasks = activeTasks
            .Where(t => !TaskStateMachine.IsTerminal(t.Status))
            .ToList();
        if (nonTerminalTasks.Count == 0)
        {
            return null;
        }

        if (!string.IsNullOrWhiteSpace(sessionId))
        {
            string trimmedSession = sessionId.Trim();
            List<long> primaryMatches = [];
            List<long> associatedMatches = [];

            foreach (Core.Models.TaskItem task in nonTerminalTasks)
            {
                if (string.Equals(task.SessionId, trimmedSession, StringComparison.OrdinalIgnoreCase))
                {
                    primaryMatches.Add(task.Id);
                    continue;
                }

                // 若会话仅作为 SourceDesign（原设计会话）登记用于归档联动，且工单已拉起独立的执行主会话，
                // 说明该设计会话并非当前施工会话，不应继续隐式绑定为目标工单自身（防阻断原设计会话代用户审批父单）。
                bool isSupersededSourceDesign =
                    !string.IsNullOrWhiteSpace(task.SessionId) &&
                    !string.Equals(task.SessionId, trimmedSession, StringComparison.OrdinalIgnoreCase) &&
                    task.SessionRecords.Any(r =>
                        string.Equals(r.SessionId, trimmedSession, StringComparison.OrdinalIgnoreCase) &&
                        string.Equals(r.Purpose, "SourceDesign", StringComparison.OrdinalIgnoreCase)) &&
                    !task.SessionRecords.Any(r =>
                        string.Equals(r.SessionId, trimmedSession, StringComparison.OrdinalIgnoreCase) &&
                        !string.Equals(r.Purpose, "SourceDesign", StringComparison.OrdinalIgnoreCase));
                if (isSupersededSourceDesign)
                {
                    continue;
                }

                bool isAssociated =
                    task.SessionIds.Any(id => string.Equals(id, trimmedSession, StringComparison.OrdinalIgnoreCase)) ||
                    task.SessionRecords.Any(r => string.Equals(r.SessionId, trimmedSession, StringComparison.OrdinalIgnoreCase));
                if (isAssociated)
                {
                    associatedMatches.Add(task.Id);
                }
            }

            if (primaryMatches.Count == 1)
            {
                return primaryMatches[0];
            }

            if (primaryMatches.Count > 1)
            {
                return null;
            }

            if (associatedMatches.Count == 1)
            {
                return associatedMatches[0];
            }

            if (associatedMatches.Count > 1)
            {
                return null;
            }
        }

        if (string.IsNullOrWhiteSpace(cwd))
        {
            return null;
        }

        string normalizedCwd;
        try
        {
            normalizedCwd = UserBoardConfigStore.NormalizeRepositoryPath(cwd.Trim());
        }
        catch
        {
            return null;
        }

        string? normalizedRepoRoot = null;
        if (!string.IsNullOrWhiteSpace(Config.RepositoryRoot))
        {
            try
            {
                normalizedRepoRoot = UserBoardConfigStore.NormalizeRepositoryPath(Config.RepositoryRoot);
            }
            catch
            {
                normalizedRepoRoot = null;
            }
        }

        bool allowRepoRootInPlaceBinding = VcsProvider.Capabilities.UsesInPlaceWorkspace && nonTerminalTasks.Count == 1;
        StringComparison comparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;

        int bestMatchLength = -1;
        List<long> bestMatchTaskIds = [];

        foreach (Core.Models.TaskItem task in nonTerminalTasks)
        {
            if (string.IsNullOrWhiteSpace(task.WorktreePath))
            {
                continue;
            }

            string normalizedWorktree;
            try
            {
                normalizedWorktree = UserBoardConfigStore.NormalizeRepositoryPath(task.WorktreePath.Trim());
            }
            catch
            {
                continue;
            }

            bool isMainRepoRoot = !string.IsNullOrWhiteSpace(normalizedRepoRoot) &&
                UserBoardConfigStore.PathsEqual(normalizedWorktree, normalizedRepoRoot);
            if (isMainRepoRoot && !allowRepoRootInPlaceBinding)
            {
                continue;
            }

            int matchLength = GetPathPrefixMatchLength(normalizedCwd, normalizedWorktree, comparison);
            if (matchLength < 0)
            {
                continue;
            }

            if (matchLength > bestMatchLength)
            {
                bestMatchLength = matchLength;
                bestMatchTaskIds.Clear();
                bestMatchTaskIds.Add(task.Id);
            }
            else if (matchLength == bestMatchLength)
            {
                bestMatchTaskIds.Add(task.Id);
            }
        }

        return bestMatchTaskIds.Count == 1 ? bestMatchTaskIds[0] : null;
    }

    private static int GetPathPrefixMatchLength(string normalizedCandidate, string normalizedRoot, StringComparison comparison)
    {
        if (UserBoardConfigStore.PathsEqual(normalizedRoot, normalizedCandidate))
        {
            return normalizedRoot.Length;
        }

        string rootPrefix = normalizedRoot.EndsWith(Path.DirectorySeparatorChar) || normalizedRoot.EndsWith(Path.AltDirectorySeparatorChar)
            ? normalizedRoot
            : normalizedRoot + Path.DirectorySeparatorChar;

        return normalizedCandidate.StartsWith(rootPrefix, comparison)
            ? normalizedRoot.Length
            : -1;
    }

    public async Task StartWorkersAsync(CancellationToken cancellationToken)
    {
        await _lifecycleGate.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            if (_workersStarted || _disposed)
            {
                return;
            }

            // 强制顺序：先执行 task_bound 工作流启动期确定性恢复并预热探针，再启动全部后台 Worker。
            await WorkflowStartupRecoveryService
                .RecoverBeforeWorkersStartAsync(cancellationToken)
                .ConfigureAwait(false);

            List<BackgroundService> started = [];
            try
            {
                foreach (BackgroundService worker in _workers)
                {
                    await worker.StartAsync(cancellationToken).ConfigureAwait(false);
                    started.Add(worker);
                }
            }
            catch
            {
                foreach (BackgroundService worker in started)
                {
                    try
                    {
                        using CancellationTokenSource rollbackCts = new(TimeSpan.FromSeconds(5));
                        await worker.StopAsync(rollbackCts.Token).ConfigureAwait(false);
                    }
                    catch
                    {
                        // 回滚部分已启动 Worker 时忽略单项异常。
                    }
                }
                throw;
            }

            _workersStarted = true;
        }
        finally
        {
            _lifecycleGate.Release();
        }
    }

    public async Task StopWorkersAsync(CancellationToken cancellationToken)
    {
        await _lifecycleGate.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            await StopWorkersLockedAsync(cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            _lifecycleGate.Release();
        }
    }

    private async Task StopWorkersLockedAsync(CancellationToken cancellationToken)
    {
        if (!_workersStarted)
        {
            return;
        }

        _workersStarted = false;
        foreach (BackgroundService worker in _workers)
        {
            try
            {
                await worker.StopAsync(cancellationToken).ConfigureAwait(false);
            }
            catch
            {
                // 停机或卸载单仓时忽略单个后台循环停止异常，确保其他循环完整退出。
            }
        }
    }

    public async ValueTask DisposeAsync()
    {
        await _lifecycleGate.WaitAsync().ConfigureAwait(false);
        try
        {
            if (_disposed)
            {
                return;
            }

            _disposed = true;
            RuntimeController.SetManualRuntimeSettingsReconciler(null);
            GovernanceService.ParentEscalationRaised -= ParentEscalationCoordinator.OnParentEscalationRaised;
            WorkflowCoordinator.OrchestratorEscalationRaised -= ParentEscalationCoordinator.OnParentEscalationRaised;
            MessageService.MessageSent -= ParentEscalationCoordinator.OnTaskMessageSent;
            // 严格停机顺序：
            // 1) 停止全部后台 Worker
            // 2) 释放仓级自有的 Coordinator、WorkflowCoordinator 与 ParentEscalationCoordinator
            //    （严禁在此释放服务器全局 DI 单例 DelegatedWorkflowService）
            // 3) 排空 TestQueueService 运行中测试与后台持久化 Channel
            // 4) 释放 VcsProvider
            // 5) 仅清理当前仓库 SQLite 连接池（严禁 ClearAllPools 误伤其他活跃仓库）
            using CancellationTokenSource stopCts = new(TimeSpan.FromSeconds(10));
            await StopWorkersLockedAsync(stopCts.Token).ConfigureAwait(false);

            foreach (BackgroundService worker in _workers)
            {
                worker.Dispose();
            }

            Coordinator.Dispose();
            WorkflowCoordinator.Dispose();
            ParentEscalationCoordinator.Dispose();
            InPlaceReadLeaseRegistry.ReleaseAll();
            ResourceLockManager.ReleaseAllForRepo(RepoId);

            try
            {
                await TestQueueService.DisposeAsync().ConfigureAwait(false);
            }
            catch
            {
                // 排空测试队列持久化 Channel 失败时不阻断后续卸载步骤。
            }

            if (VcsProvider is IDisposable disposableVcs)
            {
                disposableVcs.Dispose();
            }

            ClearRepositoryConnectionPool(_databasePath);
        }
        finally
        {
            _lifecycleGate.Release();
        }
    }

    private static void ClearRepositoryConnectionPool(string databasePath)
    {
        if (string.IsNullOrWhiteSpace(databasePath))
        {
            return;
        }

        static void ClearSinglePool(string dataSource)
        {
            try
            {
                string connStr = new SqliteConnectionStringBuilder
                {
                    DataSource = dataSource,
                    Mode = SqliteOpenMode.ReadWriteCreate,
                    Cache = SqliteCacheMode.Shared
                }.ToString();
                using SqliteConnection poolHandle = new(connStr);
                SqliteConnection.ClearPool(poolHandle);
            }
            catch
            {
                // 清理单仓连接池失败时不阻断卸载。
            }
        }

        ClearSinglePool(databasePath);

        string fullPath = Path.GetFullPath(databasePath);
        if (!string.Equals(fullPath, databasePath, StringComparison.Ordinal))
        {
            ClearSinglePool(fullPath);
        }
    }
}
