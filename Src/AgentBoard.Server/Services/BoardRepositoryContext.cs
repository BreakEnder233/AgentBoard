using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Server.Services;

/// <summary>
/// 单个 Git 仓库的完整隔离运行时上下文：持有独立 SQLite 数据、Worktree 管理、调度队列与后台巡检循环。
/// </summary>
public sealed class BoardRepositoryContext : IAsyncDisposable
{
    private readonly List<BackgroundService> _workers;
    private readonly Lock _workerLifecycleLock = new();
    private bool _workersStarted;
    private bool _disposed;

    public BoardRepositoryContext(
        RegisteredRepositoryEntry registration,
        BoardProjectConfig config,
        BoardChangeNotifier notifier,
        HarnessAdapterRegistry adapterRegistry,
        IProcessRunner processRunner,
        PerformancePlanService? performancePlanService,
        ILoggerFactory loggerFactory)
    {
        Registration = registration;
        Config = config;
        RepoId = registration.Id;

        string databasePath = config.ResolveDatabasePath();
        LogStore = new BoardLogStore(
            config.ResolveLogsRootPath(),
            config.ResolveTestLogsRootPath(),
            config.LogRetentionDays,
            config.LogMaxFileSizeMb);
        LogLevel minLogLevel = BoardLogStore.ParseMinLevel(config.LogMinLevel, LogLevel.Information);
        ILoggerFactory scopedLoggerFactory = new RepoScopedLoggerFactory(loggerFactory, LogStore, minLogLevel);

        RuntimeController = new BoardRuntimeController(config, notifier);

        SqliteTaskRepository taskRepo = new(databasePath);
        taskRepo.Initialize();
        TaskRepository = taskRepo;
        TagRepository = new SqliteTagRepository(databasePath);
        TimelineRepository = new SqliteTaskTimelineRepository(databasePath);
        MessageRepository = new SqliteTaskMessageRepository(databasePath);
        AttachmentRepository = new SqliteTaskAttachmentRepository(databasePath);
        AdapterModelRepository = new SqliteAdapterModelRepository(databasePath);
        ScheduledTaskRepository = new SqliteScheduledTaskRepository(databasePath);
        SqliteTestQueueStateRepository testQueueStateRepo = new(databasePath);
        testQueueStateRepo.Initialize();
        TestQueueStateRepository = testQueueStateRepo;

        TagService = new TagService(TagRepository, notifier);
        TagService.EnsureDefaultTagsSeeded();
        AttachmentService = new TaskAttachmentService(AttachmentRepository, TaskRepository, config, notifier);
        StorageService = new TaskStorageService(TaskRepository, config, notifier, AttachmentService);
        MessageService = new TaskMessageService(TaskRepository, MessageRepository, notifier);
        TimelineService = new TimelineAnalyticsService(TaskRepository, TimelineRepository, TagService, RuntimeController);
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
            StorageService);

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
        TestQueueService = new TestExecutionQueueService(
            BoardService,
            processRunner,
            notifier,
            scopedLoggerFactory.CreateLogger<TestExecutionQueueService>(),
            TimelineRepository,
            TestQueueStateRepository,
            TestDurationStats);

        GitWorkspaceManager = new GitWorkspaceManager(
            config,
            processRunner,
            TestQueueService,
            RuntimeController,
            MergeProgressTracker,
            BoardService);

        ModelCatalog = new ModelCatalogService(adapterRegistry, config, AdapterModelRepository, notifier);
        PromptProfileResolver = new AdapterPromptProfileResolver(adapterRegistry, BoardService);
        AdapterHandler = new BoardMcpAdapterHandler(adapterRegistry, ModelCatalog, notifier);

        WakeHub = new SessionWakeHub(notifier);
        CollaborationWaitHub = new CollaborationWaitHub(BoardService, MessageService, notifier);
        MergeWaitHub = new MergeWaitHub(BoardService, notifier);

        SnapshotPayloadBuilder = new BoardSnapshotPayloadBuilder(
            BoardService,
            adapterRegistry,
            WakeHub,
            ModelCatalog,
            CollaborationWaitHub,
            MergeWaitHub,
            TestQueueService,
            MergeProgressTracker,
            performancePlanService);

        Coordinator = new TaskExecutionCoordinator(
            BoardService,
            GitWorkspaceManager,
            adapterRegistry,
            WakeHub,
            scopedLoggerFactory.CreateLogger<TaskExecutionCoordinator>(),
            TagService,
            CollaborationWaitHub,
            MergeWaitHub,
            MessageService,
            MergeProgressTracker,
            PromptProfileResolver);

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
            scopedLoggerFactory.CreateLogger<BoardMcpToolDispatcher>());

        _workers =
        [
            new TaskSchedulerBackgroundService(
                BoardService,
                Coordinator,
                notifier,
                scopedLoggerFactory.CreateLogger<TaskSchedulerBackgroundService>()),
            new ScheduledTaskBackgroundService(
                ScheduledTaskService,
                scopedLoggerFactory.CreateLogger<ScheduledTaskBackgroundService>()),
            new MergeQueueBackgroundService(
                BoardService,
                Coordinator,
                notifier,
                scopedLoggerFactory.CreateLogger<MergeQueueBackgroundService>(),
                TestQueueService,
                GitWorkspaceManager),
            new ExternalSessionMonitorBackgroundService(
                BoardService,
                Coordinator,
                GitWorkspaceManager,
                CollaborationWaitHub,
                MergeWaitHub,
                TestQueueService,
                scopedLoggerFactory.CreateLogger<ExternalSessionMonitorBackgroundService>(),
                WakeHub)
        ];

        scopedLoggerFactory.CreateLogger<BoardRepositoryContext>().LogInformation(
            "已初始化仓库上下文 {RepoName}（{RepoId}）| 目录：{RepoPath} | 数据目录：{DataDir}",
            config.RepositoryName,
            RepoId,
            config.RepositoryRoot,
            config.ResolveDataDirectoryPath());
    }

    public string RepoId { get; }
    public RegisteredRepositoryEntry Registration { get; private set; }
    public BoardProjectConfig Config { get; }
    public BoardLogStore LogStore { get; }
    public BoardRuntimeController RuntimeController { get; }
    public ITaskRepository TaskRepository { get; }
    public ITagRepository TagRepository { get; }
    public ITaskTimelineRepository TimelineRepository { get; }
    public ITaskMessageRepository MessageRepository { get; }
    public ITaskAttachmentRepository AttachmentRepository { get; }
    public IAdapterModelRepository AdapterModelRepository { get; }
    public IScheduledTaskRepository ScheduledTaskRepository { get; }
    public ITestQueueStateRepository TestQueueStateRepository { get; }
    public TagService TagService { get; }
    public TaskAttachmentService AttachmentService { get; }
    public TaskStorageService StorageService { get; }
    public TaskMessageService MessageService { get; }
    public TimelineAnalyticsService TimelineService { get; }
    public TaskBoardService BoardService { get; }
    public IScheduledPrecheckRunner PrecheckRunner { get; }
    public ScheduledTaskService ScheduledTaskService { get; }
    public MergeProgressTracker MergeProgressTracker { get; }
    public TestDurationStatsService TestDurationStats { get; }
    public TestExecutionQueueService TestQueueService { get; }
    public IGitWorkspaceManager GitWorkspaceManager { get; }
    public ModelCatalogService ModelCatalog { get; }
    public AdapterPromptProfileResolver PromptProfileResolver { get; }
    public BoardMcpAdapterHandler AdapterHandler { get; }
    public SessionWakeHub WakeHub { get; }
    public CollaborationWaitHub CollaborationWaitHub { get; }
    public MergeWaitHub MergeWaitHub { get; }
    public BoardSnapshotPayloadBuilder SnapshotPayloadBuilder { get; }
    public TaskExecutionCoordinator Coordinator { get; }
    public BoardMcpToolDispatcher McpDispatcher { get; }

    public void UpdateRegistrationMetadata(RegisteredRepositoryEntry updated)
    {
        Registration = updated;
        if (!string.IsNullOrWhiteSpace(updated.Name))
        {
            Config.RepositoryName = updated.Name;
        }
    }

    public async Task StartWorkersAsync(CancellationToken cancellationToken)
    {
        lock (_workerLifecycleLock)
        {
            if (_workersStarted || _disposed)
            {
                return;
            }

            _workersStarted = true;
        }

        foreach (BackgroundService worker in _workers)
        {
            await worker.StartAsync(cancellationToken).ConfigureAwait(false);
        }
    }

    public async Task StopWorkersAsync(CancellationToken cancellationToken)
    {
        bool shouldStop;
        lock (_workerLifecycleLock)
        {
            shouldStop = _workersStarted;
            _workersStarted = false;
        }

        if (!shouldStop)
        {
            return;
        }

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
        if (_disposed)
        {
            return;
        }

        _disposed = true;
        using CancellationTokenSource stopCts = new(TimeSpan.FromSeconds(10));
        await StopWorkersAsync(stopCts.Token).ConfigureAwait(false);

        foreach (BackgroundService worker in _workers)
        {
            worker.Dispose();
        }

        try
        {
            SqliteConnection.ClearAllPools();
        }
        catch
        {
            // 清理连接池失败时不阻断卸载。
        }
    }
}
