using System.Collections.Concurrent;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Logging;

namespace AgentBoard.Server.Services;

/// <summary>
/// 多 Git 仓库托管管理器：负责逐用户配置加载、多仓数据隔离、无仓库启动、运行时切仓/建仓/移除与全仓后台 worker 生命周期管理。
/// </summary>
public sealed class BoardRepositoryManager : IHostedService, IAsyncDisposable
{
    private static readonly string[] PreferredAdapterOrder =
    [
        AdapterConsts.ADAPTER_PASEO,
        AdapterConsts.ADAPTER_CLAUDE_CODE,
        AdapterConsts.ADAPTER_CODEX,
        AdapterConsts.ADAPTER_ANTIGRAVITY
    ];

    private readonly UserBoardConfigStore _userConfigStore;
    private readonly BoardChangeNotifier _notifier;
    private readonly WorkflowResourceLockManager _resourceLockManager;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly IProcessRunner _processRunner;
    private readonly BoardLogStore _globalLogStore;
    private readonly ILoggerFactory _loggerFactory;
    private readonly ILogger<BoardRepositoryManager> _logger;
    private readonly ISystemNotificationSender? _notificationSender;
    private readonly Lock _syncRoot = new();
    private readonly ConcurrentDictionary<string, Lock> _repoLoadLocks = new(StringComparer.OrdinalIgnoreCase);
    private readonly ConcurrentDictionary<string, RefCountedAsyncLock> _repoMutationGates = new(StringComparer.OrdinalIgnoreCase);
    private readonly ConcurrentDictionary<Guid, Task> _pendingDuplicateDisposals = new();
    private readonly HashSet<string> _reloadingRepoIds = new(StringComparer.OrdinalIgnoreCase);
    private readonly Dictionary<string, BoardRepositoryContext> _contexts = new(StringComparer.OrdinalIgnoreCase);
    private readonly Dictionary<string, string> _loadErrors = new(StringComparer.OrdinalIgnoreCase);
    private readonly CliIdempotencyStore _globalIdempotencyStore;
    private PerformancePlanService? _performancePlanService;
    private volatile SessionLocalWorkflowService? _sessionLocalWorkflowService;
    private volatile DelegatedWorkflowService? _delegatedWorkflowService;
    private volatile ISessionHibernateCoordinator? _hibernateCoordinator;
    private bool _hostStarted;
    private bool _disposed;
    private string? _startupExplicitConfigPath;
    private string? _startupExplicitRepoId;

    public BoardRepositoryManager(
        UserBoardConfigStore userConfigStore,
        BoardChangeNotifier notifier,
        HarnessAdapterRegistry adapterRegistry,
        IProcessRunner processRunner,
        BoardLogStore globalLogStore,
        ILoggerFactory loggerFactory,
        ISystemNotificationSender? notificationSender = null)
    {
        _userConfigStore = userConfigStore;
        _notifier = notifier;
        _resourceLockManager = new WorkflowResourceLockManager(notifier);
        _adapterRegistry = adapterRegistry;
        _processRunner = processRunner;
        _globalLogStore = globalLogStore;
        _loggerFactory = loggerFactory;
        _logger = loggerFactory.CreateLogger<BoardRepositoryManager>();
        _notificationSender = notificationSender;
        _globalIdempotencyStore = new CliIdempotencyStore(
            Path.Combine(_userConfigStore.UserHomeDirectory, "cli-idempotency.db"));
        _globalIdempotencyStore.Initialize();
    }

    public UserBoardConfigStore UserConfigStore => _userConfigStore;
    public CliIdempotencyStore GlobalIdempotencyStore => _globalIdempotencyStore;

    public CliIdempotencyStore ResolveIdempotencyStore(string? repoId)
    {
        if (!string.IsNullOrWhiteSpace(repoId))
        {
            BoardRepositoryContext? ctx = TryGetContext(repoId);
            if (ctx is not null)
            {
                return ctx.IdempotencyStore;
            }
        }

        return _globalIdempotencyStore;
    }
    public BoardChangeNotifier Notifier => _notifier;
    public WorkflowResourceLockManager ResourceLockManager => _resourceLockManager;
    public HarnessAdapterRegistry AdapterRegistry => _adapterRegistry;
    public BoardLogStore GlobalLogStore => _globalLogStore;
    public PerformancePlanService? PerformancePlanService => _performancePlanService;
    public SessionLocalWorkflowService SessionLocalWorkflowService => _sessionLocalWorkflowService ?? EnsureSessionLocalWorkflowService();
    public ISessionHibernateCoordinator? HibernateCoordinator => _hibernateCoordinator;

    public BoardRepositoryContext? FindContextOwningWorkflowRun(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return null;
        }

        List<BoardRepositoryContext> snapshot;
        lock (_syncRoot)
        {
            snapshot = _contexts.Values.ToList();
        }

        foreach (BoardRepositoryContext ctx in snapshot)
        {
            try
            {
                if (ctx.WorkflowRunRepository.GetRun(runId) is not null)
                {
                    return ctx;
                }
            }
            catch
            {
                // 忽略单个仓库只读探查失败，继续查找其余已加载仓库。
            }
        }

        return null;
    }

    public void AttachPerformancePlanService(PerformancePlanService performancePlanService)
    {
        List<BoardRepositoryContext> existingContexts;
        lock (_syncRoot)
        {
            _performancePlanService = performancePlanService;
            existingContexts = _contexts.Values.ToList();
        }

        bool appliedAny = false;
        foreach (BoardRepositoryContext ctx in existingContexts)
        {
            if (performancePlanService.ApplyActivePresetRuntimeTo(ctx.RuntimeController))
            {
                appliedAny = true;
            }

            ctx.RuntimeController.SetManualRuntimeSettingsReconciler(r => performancePlanService.ReconcileActivePresetWithRuntime(r));
        }

        if (appliedAny)
        {
            NotifyAllTestQueuesConcurrencyChanged();
        }
    }

    public DelegatedWorkflowService? DelegatedWorkflowService => _delegatedWorkflowService;

    public void AttachSessionLocalWorkflowService(SessionLocalWorkflowService sessionLocalWorkflowService)
    {
        lock (_syncRoot)
        {
            _sessionLocalWorkflowService = sessionLocalWorkflowService;
        }
    }

    public void AttachDelegatedWorkflowService(DelegatedWorkflowService delegatedWorkflowService)
    {
        ArgumentNullException.ThrowIfNull(delegatedWorkflowService);
        List<BoardRepositoryContext> loaded;
        lock (_syncRoot)
        {
            _delegatedWorkflowService = delegatedWorkflowService;
            loaded = _contexts.Values.ToList();
        }

        foreach (BoardRepositoryContext ctx in loaded)
        {
            ctx.WorkflowStartupRecoveryService.AttachDelegatedWorkflowService(delegatedWorkflowService);
        }
    }

    public void AttachHibernateCoordinator(ISessionHibernateCoordinator hibernateCoordinator)
    {
        lock (_syncRoot)
        {
            _hibernateCoordinator = hibernateCoordinator;
        }
    }

    private SessionLocalWorkflowService EnsureSessionLocalWorkflowService()
    {
        lock (_syncRoot)
        {
            return _sessionLocalWorkflowService ??= new SessionLocalWorkflowService(
                _userConfigStore.UserHomeDirectory,
                _notifier,
                _loggerFactory.CreateLogger<SessionLocalWorkflowService>(),
                adapterRegistry: _adapterRegistry);
        }
    }

    /// <summary>
    /// 启动期初始化：若传入显式 --repo 则登记并激活；否则加载用户配置中的所有仓库（若为空则干净进入无仓库模式）。
    /// </summary>
    public void InitializeFromStartup(string? explicitRepoPath, string? explicitConfigPath = null)
    {
        _startupExplicitConfigPath = explicitConfigPath;
        if (!string.IsNullOrWhiteSpace(explicitRepoPath))
        {
            string fullRepo = UserBoardConfigStore.NormalizeRepositoryPath(explicitRepoPath);
            if (!Directory.Exists(fullRepo))
            {
                throw new DirectoryNotFoundException($"指定的仓库目录不存在：{fullRepo}");
            }

            RegisteredRepositoryEntry entry = _userConfigStore.UpsertRepository(fullRepo, setActive: true);
            _startupExplicitRepoId = entry.Id;
        }

        UserBoardConfig userConfig = _userConfigStore.Load();
        foreach (RegisteredRepositoryEntry entry in userConfig.Repositories)
        {
            string? configOverride = string.Equals(entry.Id, _startupExplicitRepoId, StringComparison.OrdinalIgnoreCase)
                ? _startupExplicitConfigPath
                : null;
            TryLoadRepositoryLockedSafe(entry, userConfig, configOverride);
        }
    }

    public async Task StartAsync(CancellationToken cancellationToken)
    {
        List<BoardRepositoryContext> toStart;
        lock (_syncRoot)
        {
            _hostStarted = true;
            toStart = _contexts.Values.ToList();
        }

        foreach (BoardRepositoryContext context in toStart)
        {
            await context.StartWorkersAsync(cancellationToken).ConfigureAwait(false);
        }
    }

    public async Task StopAsync(CancellationToken cancellationToken)
    {
        List<BoardRepositoryContext> toStop;
        lock (_syncRoot)
        {
            _hostStarted = false;
            toStop = _contexts.Values.ToList();
        }

        foreach (BoardRepositoryContext context in toStop)
        {
            await context.StopWorkersAsync(cancellationToken).ConfigureAwait(false);
        }
    }

    public async ValueTask DisposeAsync()
    {
        List<BoardRepositoryContext> toDispose;
        lock (_syncRoot)
        {
            if (_disposed)
            {
                return;
            }

            _disposed = true;
            _hostStarted = false;
            toDispose = _contexts.Values.ToList();
            _contexts.Clear();
            _loadErrors.Clear();
            _reloadingRepoIds.Clear();
        }

        foreach (BoardRepositoryContext context in toDispose)
        {
            try
            {
                await context.DisposeAsync().ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "停机释放仓库上下文 {RepoId} 失败。", context.RepoId);
            }
        }

        Task[] pendingDisposals = _pendingDuplicateDisposals.Values.ToArray();
        if (pendingDisposals.Length > 0)
        {
            try
            {
                await Task.WhenAll(pendingDisposals).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "等待并发淘汰的重复仓库上下文异步释放完成时出现异常。");
            }
        }

        foreach (string key in _repoMutationGates.Keys.ToList())
        {
            if (_repoMutationGates.TryRemove(key, out RefCountedAsyncLock? gate))
            {
                gate.RetireAndDisposeIfUnreferenced();
            }
        }
    }

    public void RefreshUserDefaultsOnLoadedContexts()
    {
        UserBoardConfig userConfig = _userConfigStore.Load();
        lock (_syncRoot)
        {
            foreach (BoardRepositoryContext ctx in _contexts.Values)
            {
                ApplyUserDefaultsToProjectConfig(ctx.Config, userConfig);
            }
        }
    }

    public IReadOnlyList<BoardRepositoryContext> GetAllLoadedContexts()
    {
        lock (_syncRoot)
        {
            return _contexts.Values.ToList();
        }
    }

    public IEnumerable<BoardRuntimeController> GetAllRuntimeControllers()
    {
        return GetAllLoadedContexts().Select(c => c.RuntimeController);
    }

    public void NotifyAllTestQueuesConcurrencyChanged()
    {
        foreach (BoardRepositoryContext context in GetAllLoadedContexts())
        {
            context.TestQueueService.NotifyConcurrencyLimitChanged();
        }
    }

    public string? GetActiveRepositoryId()
    {
        return _userConfigStore.Load().ActiveRepositoryId;
    }

    public BoardRepositoryContext? GetActiveContext()
    {
        string? activeId = GetActiveRepositoryId();
        lock (_syncRoot)
        {
            if (!string.IsNullOrWhiteSpace(activeId) && _contexts.TryGetValue(activeId, out BoardRepositoryContext? active))
            {
                return active;
            }

            return null;
        }
    }

    /// <summary>
    /// 按 repoId、仓库绝对路径或子路径（含 Worktree 路径）解析仓库上下文；未指定时回落至当前活跃仓库。
    /// </summary>
    public BoardRepositoryContext? TryGetContext(string? repoSelector = null)
    {
        if (string.IsNullOrWhiteSpace(repoSelector))
        {
            return GetActiveContext();
        }

        string trimmed = repoSelector.Trim();
        lock (_syncRoot)
        {
            if (_contexts.TryGetValue(trimmed, out BoardRepositoryContext? byId))
            {
                return byId;
            }

            string? matchedRepoId = TryResolveRepoIdByWorkspacePathLocked(trimmed);
            if (!string.IsNullOrWhiteSpace(matchedRepoId) &&
                _contexts.TryGetValue(matchedRepoId, out BoardRepositoryContext? byPath))
            {
                return byPath;
            }

            return null;
        }
    }

    /// <summary>
    /// 按绑定会话 ID 在已登记仓库中精确反查所属仓库 ID（优先命中当前活跃会话，再回退历史关联会话）。
    /// </summary>
    public string? TryResolveRepoIdBySessionId(string? sessionId)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return null;
        }

        string trimmed = sessionId.Trim();
        List<BoardRepositoryContext> snapshot;
        lock (_syncRoot)
        {
            snapshot = _contexts.Values.ToList();
        }

        string? archivedPrimaryMatch = null;
        string? associatedActiveMatch = null;
        string? associatedArchivedMatch = null;

        foreach (BoardRepositoryContext ctx in snapshot)
        {
            try
            {
                IReadOnlyList<TaskItem> tasks = ctx.BoardService.ListTasks(new TaskFilterQuery
                {
                    IncludeArchived = true,
                    FilterTerminalOnly = false
                });
                foreach (TaskItem task in tasks)
                {
                    bool isPrimaryMatch = string.Equals(task.SessionId, trimmed, StringComparison.OrdinalIgnoreCase);
                    if (isPrimaryMatch)
                    {
                        if (!task.IsArchived)
                        {
                            return ctx.Config.RepositoryId;
                        }

                        archivedPrimaryMatch ??= ctx.Config.RepositoryId;
                        continue;
                    }

                    bool isAssociatedMatch =
                        task.SessionIds.Any(id => string.Equals(id, trimmed, StringComparison.OrdinalIgnoreCase)) ||
                        task.SessionRecords.Any(r => string.Equals(r.SessionId, trimmed, StringComparison.OrdinalIgnoreCase));
                    if (isAssociatedMatch)
                    {
                        if (!task.IsArchived)
                        {
                            associatedActiveMatch ??= ctx.Config.RepositoryId;
                        }
                        else
                        {
                            associatedArchivedMatch ??= ctx.Config.RepositoryId;
                        }
                    }
                }
            }
            catch
            {
                // 忽略单仓只读探查异常，继续排查其余已加载仓库。
            }
        }

        return archivedPrimaryMatch ?? associatedActiveMatch ?? associatedArchivedMatch;
    }

    /// <summary>
    /// 按工作区路径（仓库根目录、子目录、Git Worktree 或 SVN/Directory 隔离目录）进行严格分隔符边界的最长前缀匹配，反查所属仓库 ID。
    /// </summary>
    public string? TryResolveRepoIdByWorkspacePath(string? workspacePath)
    {
        if (string.IsNullOrWhiteSpace(workspacePath))
        {
            return null;
        }

        lock (_syncRoot)
        {
            return TryResolveRepoIdByWorkspacePathLocked(workspacePath.Trim());
        }
    }

    private string? TryResolveRepoIdByWorkspacePathLocked(string rawPath)
    {
        string? normalizedPath = TryNormalizePath(rawPath);
        if (string.IsNullOrWhiteSpace(normalizedPath))
        {
            return null;
        }

        StringComparison comparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;
        StringComparer pathComparer = OperatingSystem.IsWindows()
            ? StringComparer.OrdinalIgnoreCase
            : StringComparer.Ordinal;

        // 仅当某仓库 DataDirectory 未与其他仓库共享同一路径时纳入前缀匹配（默认 ~/.agentboard/repos/<repoId> 相互独立）。
        Dictionary<string, int> dataDirRefCount = new(pathComparer);
        foreach (BoardRepositoryContext ctx in _contexts.Values)
        {
            string? normalizedDataDir = TryNormalizePath(ctx.Config.ResolveDataDirectoryPath());
            if (!string.IsNullOrWhiteSpace(normalizedDataDir))
            {
                dataDirRefCount[normalizedDataDir] = dataDirRefCount.TryGetValue(normalizedDataDir, out int c) ? c + 1 : 1;
            }
        }

        string? bestRepoId = null;
        int bestMatchLength = -1;

        foreach (BoardRepositoryContext ctx in _contexts.Values)
        {
            int repoMatch = GetPathPrefixMatchLength(normalizedPath, ctx.Config.RepositoryRoot, comparison);
            if (repoMatch > bestMatchLength)
            {
                bestMatchLength = repoMatch;
                bestRepoId = ctx.Config.RepositoryId;
            }

            string wtRoot = ctx.Config.ResolveWorktreeRootPath();
            int wtMatch = GetPathPrefixMatchLength(normalizedPath, wtRoot, comparison);
            if (wtMatch > bestMatchLength)
            {
                bestMatchLength = wtMatch;
                bestRepoId = ctx.Config.RepositoryId;
            }

            string? normalizedDataDir = TryNormalizePath(ctx.Config.ResolveDataDirectoryPath());
            if (!string.IsNullOrWhiteSpace(normalizedDataDir) &&
                dataDirRefCount.TryGetValue(normalizedDataDir, out int refCount) &&
                refCount == 1)
            {
                int dataDirMatch = GetPathPrefixMatchLength(normalizedPath, normalizedDataDir, comparison);
                if (dataDirMatch > bestMatchLength)
                {
                    bestMatchLength = dataDirMatch;
                    bestRepoId = ctx.Config.RepositoryId;
                }
            }
        }

        return bestRepoId;
    }

    private static int GetPathPrefixMatchLength(string normalizedCandidate, string? rawRoot, StringComparison comparison)
    {
        if (string.IsNullOrWhiteSpace(rawRoot))
        {
            return -1;
        }

        string normalizedRoot;
        try
        {
            normalizedRoot = UserBoardConfigStore.NormalizeRepositoryPath(rawRoot);
        }
        catch
        {
            return -1;
        }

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

    /// <summary>
    /// 按仓库选择器（可选）、绑定会话 ID 与当前工作目录反查唯一命中的非终态工单 ID。
    /// </summary>
    public long? TryResolveTaskIdBySessionOrWorkspace(string? sessionId, string? cwd, string? repoSelector = null)
    {
        string? effectiveRepoSelector = !string.IsNullOrWhiteSpace(repoSelector)
            ? repoSelector
            : (!string.IsNullOrWhiteSpace(sessionId) ? TryResolveRepoIdBySessionId(sessionId) : null)
              ?? (!string.IsNullOrWhiteSpace(cwd) ? TryResolveRepoIdByWorkspacePath(cwd) : null);

        BoardRepositoryContext? context = TryGetContext(effectiveRepoSelector);
        return context?.TryResolveTaskIdBySessionOrWorkspace(sessionId, cwd);
    }

    public BoardRepositoryContext ResolveRequiredContext(string? repoSelector = null)
    {
        BoardRepositoryContext? context = TryGetContext(repoSelector);
        if (context is not null)
        {
            return context;
        }

        if (!string.IsNullOrWhiteSpace(repoSelector))
        {
            throw new NoActiveRepositoryException($"找不到指定仓库 '{repoSelector}'（或该仓库目录不可用）。");
        }

        throw new NoActiveRepositoryException("当前未选择任何 Git 仓库，请先在看板中添加已有仓库或新建一个仓库。");
    }

    public IReadOnlyList<BoardRepositorySummary> ListRepositories()
    {
        UserBoardConfig userConfig = _userConfigStore.Load();
        List<BoardRepositorySummary> result = [];

        lock (_syncRoot)
        {
            foreach (RegisteredRepositoryEntry entry in userConfig.Repositories)
            {
                bool exists = Directory.Exists(entry.Path);
                bool isGit = exists && IsGitRepositoryDirectory(entry.Path);
                bool isLoaded = _contexts.TryGetValue(entry.Id, out BoardRepositoryContext? ctx);
                _loadErrors.TryGetValue(entry.Id, out string? loadError);

                int activeCount = 0;
                int runningCount = 0;
                int mergeQueuedCount = 0;
                long? activeMergeTaskId = null;
                int activeTestCount = 0;
                string baseBranch = entry.BaseBranch ?? BoardCoreConsts.DEFAULT_BASE_BRANCH;
                string dataDir = string.Empty;
                string worktreeRoot = string.Empty;

                if (ctx is not null)
                {
                    baseBranch = ctx.Config.BaseBranch;
                    dataDir = ctx.Config.ResolveDataDirectoryPath();
                    worktreeRoot = ctx.Config.ResolveWorktreeRootPath();
                    IReadOnlyList<TaskItem> activeTasks = ctx.BoardService.ListTasks(new TaskFilterQuery { IncludeArchived = false });
                    activeCount = activeTasks.Count;
                    runningCount = activeTasks.Count(t => t.Status is Enum_TaskStatus.Running or Enum_TaskStatus.Waiting or Enum_TaskStatus.Planning or Enum_TaskStatus.PlanReady);
                    mergeQueuedCount = activeTasks.Count(t => t.Status == Enum_TaskStatus.MergeQueued);
                    activeMergeTaskId = ctx.RuntimeController.ActiveMergeTaskId;
                    activeTestCount = ctx.TestQueueService.ActiveCount;
                }
                else
                {
                    dataDir = _userConfigStore.ResolveIsolatedRepositoryDataDirectory(entry.Id);
                }

                Enum_VcsKind summaryVcs = ctx?.EffectiveVcsKind
                    ?? entry.VcsKind
                    ?? (exists ? DetectVcsKind(entry.Path) : Enum_VcsKind.Directory);
                Core.Vcs.VcsCapabilities? summaryCaps = ctx?.VcsProvider.Capabilities;
                result.Add(new BoardRepositorySummary
                {
                    Id = entry.Id,
                    Name = ctx?.Config.RepositoryName ?? entry.Name,
                    Path = entry.Path,
                    BaseBranch = baseBranch,
                    DataDirectory = dataDir,
                    WorktreeRoot = worktreeRoot,
                    Exists = exists,
                    IsGitRepository = isGit,
                    VcsKind = summaryVcs,
                    WorkspaceIsolationMode = ctx?.Config.WorkspaceIsolationMode ?? entry.WorkspaceIsolationMode ?? Enum_WorkspaceIsolationMode.Auto,
                    EffectiveIsolationMode = summaryCaps?.EffectiveIsolationMode ?? Enum_WorkspaceIsolationMode.Isolated,
                    IsolationModeReason = summaryCaps?.IsolationModeReason,
                    ScopeEnforcement = ctx?.Config.ScopeEnforcement ?? entry.ScopeEnforcement ?? Enum_ScopeEnforcementMode.EnforceWhenDeclared,
                    ReviewPolicy = ctx?.Config.ReviewPolicy ?? entry.ReviewPolicy ?? Enum_ReviewPolicy.Agent,
                    WorkflowDraftApprovalPolicy = ctx?.Config.WorkflowDraftApprovalPolicy ?? entry.WorkflowDraftApprovalPolicy ?? Enum_WorkflowDraftApprovalPolicy.AutoPromote,
                    AllowAgentSelfExpandScope = ctx?.Config.AllowAgentSelfExpandScope ?? entry.AllowAgentSelfExpandScope ?? false,
                    DefaultAllowedScopes = ctx?.Config.DefaultAllowedScopes ?? entry.DefaultAllowedScopes ?? [],
                    IsLoaded = isLoaded,
                    IsActive = string.Equals(userConfig.ActiveRepositoryId, entry.Id, StringComparison.OrdinalIgnoreCase),
                    RequireWalkthroughByDefault = ctx?.Config.RequireWalkthroughByDefault ?? (entry.RequireWalkthrough ?? false),
                    RequireParentAuditRound = ctx?.Config.RequireParentAuditRound ?? (entry.RequireParentAuditRound ?? true),
                    ConfiguredDefaultAdapter = entry.DefaultAdapter,
                    ConfiguredDefaultModel = entry.DefaultModel,
                    EffectiveDefaultAdapter = ctx is not null
                        ? ResolveEffectiveDefaultAdapter(ctx.Config, userConfig)
                        : ResolveEffectiveDefaultAdapter(null, userConfig),
                    EffectiveDefaultModel = ctx is not null
                        ? ResolveEffectiveDefaultModel(ctx.Config, userConfig)
                        : ResolveEffectiveDefaultModel(null, userConfig),
                    LoadError = loadError,
                    ActiveTaskCount = activeCount,
                    RunningTaskCount = runningCount,
                    MergeQueuedCount = mergeQueuedCount,
                    ActiveMergeTaskId = activeMergeTaskId,
                    ActiveTestCount = activeTestCount,
                    QueuesPaused = ctx?.RuntimeController.QueuesPaused ?? false,
                    AddedAtUtc = entry.AddedAtUtc,
                    LastOpenedAtUtc = entry.LastOpenedAtUtc
                });
            }
        }

        return result;
    }

    public async Task<BoardRepositorySummary> AddOrCreateRepositoryAsync(
        string path,
        string? name = null,
        string? baseBranch = null,
        bool createDirectory = false,
        bool initializeGit = false,
        bool createInitialCommit = true,
        bool activate = true,
        bool? requireWalkthrough = null,
        CancellationToken cancellationToken = default,
        Enum_VcsKind? vcsKind = null,
        Enum_ScopeEnforcementMode? scopeEnforcement = null,
        Enum_ReviewPolicy? reviewPolicy = null,
        bool? allowAgentSelfExpandScope = null,
        List<string>? defaultAllowedScopes = null,
        Enum_WorkspaceIsolationMode? workspaceIsolationMode = null,
        string? defaultAdapter = null,
        string? defaultModel = null,
        bool? requireParentAuditRound = null,
        Enum_WorkflowDraftApprovalPolicy? workflowDraftApprovalPolicy = null)
    {
        if (string.IsNullOrWhiteSpace(path))
        {
            throw new ArgumentException("请提供本地仓库目录路径。");
        }

        string fullPath = UserBoardConfigStore.NormalizeRepositoryPath(path);
        List<string>? normalizedAllowedScopes = defaultAllowedScopes is null
            ? null
            : TaskGovernanceService.ValidateAndNormalizeScopePatterns(defaultAllowedScopes, fullPath);

        bool dirExists = Directory.Exists(fullPath);

        if (!dirExists)
        {
            if (!createDirectory)
            {
                throw new DirectoryNotFoundException($"目录不存在：{fullPath}。如需自动新建目录并初始化仓库，请使用「新建仓库」模式。");
            }

            Directory.CreateDirectory(fullPath);
            if (vcsKind is null or Enum_VcsKind.Git)
            {
                initializeGit = true;
            }
        }

        string desiredBranch = string.IsNullOrWhiteSpace(baseBranch)
            ? BoardCoreConsts.DEFAULT_BASE_BRANCH
            : baseBranch.Trim();

        bool isGitRepo = IsGitRepositoryDirectory(fullPath);
        if (!isGitRepo)
        {
            if (initializeGit)
            {
                await InitializeGitRepositoryAsync(fullPath, desiredBranch, createInitialCommit, cancellationToken).ConfigureAwait(false);
                isGitRepo = true;
            }
            else if (vcsKind == Enum_VcsKind.Git)
            {
                throw new InvalidOperationException($"目录 {fullPath} 尚不是 Git 仓库（缺少 .git）。请勾选「自动初始化 Git 仓库」或改用 Directory/Auto 模式。");
            }
        }

        Enum_VcsKind resolvedInitialVcs = vcsKind is null or Enum_VcsKind.Auto
            ? DetectVcsKind(fullPath)
            : vcsKind.Value;

        string? detectedBranch = string.IsNullOrWhiteSpace(baseBranch) && resolvedInitialVcs == Enum_VcsKind.Git
            ? await TryDetectDefaultBranchAsync(fullPath, cancellationToken).ConfigureAwait(false)
            : desiredBranch;

        RegisteredRepositoryEntry entry = _userConfigStore.UpsertRepository(
            fullPath,
            displayName: name,
            baseBranch: detectedBranch ?? desiredBranch,
            setActive: activate,
            requireWalkthrough: requireWalkthrough,
            vcsKind: vcsKind,
            scopeEnforcement: scopeEnforcement,
            reviewPolicy: reviewPolicy,
            allowAgentSelfExpandScope: allowAgentSelfExpandScope,
            defaultAllowedScopes: normalizedAllowedScopes,
            workspaceIsolationMode: workspaceIsolationMode,
            defaultAdapter: defaultAdapter,
            defaultModel: defaultModel,
            requireParentAuditRound: requireParentAuditRound,
            workflowDraftApprovalPolicy: workflowDraftApprovalPolicy);

        UserBoardConfig userConfig = _userConfigStore.Load();
        BoardRepositoryContext? loadedContext = TryLoadRepositoryLockedSafe(entry, userConfig, explicitConfigPath: null);
        if (loadedContext is null)
        {
            string err = _loadErrors.TryGetValue(entry.Id, out string? message) ? message : "加载仓库失败。";
            throw new InvalidOperationException(err);
        }

        bool shouldStartWorkers;
        lock (_syncRoot)
        {
            shouldStartWorkers = _hostStarted;
        }

        if (shouldStartWorkers)
        {
            await loadedContext.StartWorkersAsync(cancellationToken).ConfigureAwait(false);
        }

        _notifier.NotifyChanged($"repositories_changed:{entry.Id}");
        _logger.LogInformation("已登记并加载仓库 {RepoName}（{RepoId}）=> {RepoPath}", loadedContext.Config.RepositoryName, entry.Id, fullPath);

        return ListRepositories().First(r => string.Equals(r.Id, entry.Id, StringComparison.OrdinalIgnoreCase));
    }

    public BoardRepositorySummary UpdateRepositorySettings(
        string repoId,
        bool? requireWalkthrough = null,
        string? name = null,
        string? baseBranch = null,
        bool? requireParentAuditRound = null)
    {
        if (string.IsNullOrWhiteSpace(repoId))
        {
            throw new ArgumentException("请提供目标仓库 ID。");
        }

        RegisteredRepositoryEntry updated = _userConfigStore.UpdateRepositorySettings(
            repoId.Trim(),
            requireWalkthrough: requireWalkthrough,
            displayName: name,
            baseBranch: baseBranch,
            requireParentAuditRound: requireParentAuditRound);

        lock (_syncRoot)
        {
            if (_contexts.TryGetValue(updated.Id, out BoardRepositoryContext? ctx))
            {
                ctx.UpdateRegistrationMetadata(updated);
                ctx.Config.RepoOverrideRequireWalkthrough = updated.RequireWalkthrough;
                if (updated.RequireWalkthrough.HasValue)
                {
                    ctx.Config.RequireWalkthroughByDefault = updated.RequireWalkthrough.Value;
                }
                ctx.Config.RepoOverrideRequireParentAuditRound = updated.RequireParentAuditRound;
                if (updated.RequireParentAuditRound.HasValue)
                {
                    ctx.Config.RequireParentAuditRound = updated.RequireParentAuditRound.Value;
                }
                if (!string.IsNullOrWhiteSpace(baseBranch))
                {
                    ctx.Config.BaseBranch = baseBranch.Trim();
                }
            }
        }

        _notifier.NotifyChanged($"repository_settings_updated:{updated.Id}");
        _logger.LogInformation(
            "已更新仓库配置 {RepoName}（{RepoId}）：RequireWalkthrough={RequireWalkthrough}, RequireParentAuditRound={RequireParentAuditRound}",
            updated.Name,
            updated.Id,
            updated.RequireWalkthrough,
            updated.RequireParentAuditRound);
        return ListRepositories().First(r => string.Equals(r.Id, updated.Id, StringComparison.OrdinalIgnoreCase));
    }

    public async Task<BoardRepositorySummary> UpdateRepositorySettingsAsync(
        string repoId,
        bool? requireWalkthrough = null,
        string? name = null,
        string? baseBranch = null,
        Enum_VcsKind? vcsKind = null,
        Enum_ScopeEnforcementMode? scopeEnforcement = null,
        Enum_ReviewPolicy? reviewPolicy = null,
        bool? allowAgentSelfExpandScope = null,
        List<string>? defaultAllowedScopes = null,
        CancellationToken cancellationToken = default,
        Enum_WorkspaceIsolationMode? workspaceIsolationMode = null,
        string? defaultAdapter = null,
        string? defaultModel = null,
        bool? requireParentAuditRound = null,
        Enum_WorkflowDraftApprovalPolicy? workflowDraftApprovalPolicy = null)
    {
        (BoardRepositorySummary summary, _) = await UpdateRepositorySettingsWithSyncAsync(
            repoId,
            requireWalkthrough,
            name,
            baseBranch,
            vcsKind,
            scopeEnforcement,
            reviewPolicy,
            allowAgentSelfExpandScope,
            defaultAllowedScopes,
            cancellationToken,
            workspaceIsolationMode,
            defaultAdapter,
            defaultModel,
            requireParentAuditRound,
            workflowDraftApprovalPolicy).ConfigureAwait(false);
        return summary;
    }

    public async Task<(BoardRepositorySummary Repository, int SyncedTaskCount)> UpdateRepositorySettingsWithSyncAsync(
        string repoId,
        bool? requireWalkthrough = null,
        string? name = null,
        string? baseBranch = null,
        Enum_VcsKind? vcsKind = null,
        Enum_ScopeEnforcementMode? scopeEnforcement = null,
        Enum_ReviewPolicy? reviewPolicy = null,
        bool? allowAgentSelfExpandScope = null,
        List<string>? defaultAllowedScopes = null,
        CancellationToken cancellationToken = default,
        Enum_WorkspaceIsolationMode? workspaceIsolationMode = null,
        string? defaultAdapter = null,
        string? defaultModel = null,
        bool? requireParentAuditRound = null,
        Enum_WorkflowDraftApprovalPolicy? workflowDraftApprovalPolicy = null)
    {
        if (string.IsNullOrWhiteSpace(repoId))
        {
            throw new ArgumentException("请提供目标仓库 ID。");
        }

        string trimmedId = repoId.Trim();
        RefCountedAsyncLock repoMutationGate = AcquireRepoMutationGate(trimmedId);
        bool enteredGate = false;
        try
        {
            await repoMutationGate.WaitAsync(cancellationToken).ConfigureAwait(false);
            enteredGate = true;

            BoardRepositoryContext? oldCtx;
            lock (_syncRoot)
            {
                _contexts.TryGetValue(trimmedId, out oldCtx);
            }

            List<string>? normalizedAllowedScopes = defaultAllowedScopes is null
                ? null
                : TaskGovernanceService.ValidateAndNormalizeScopePatterns(defaultAllowedScopes, oldCtx?.Config.RepositoryRoot);

            if (vcsKind.HasValue && oldCtx is not null)
            {
                Enum_VcsKind targetResolved = vcsKind.Value == Enum_VcsKind.Auto
                    ? DetectVcsKind(oldCtx.Config.RepositoryRoot)
                    : vcsKind.Value;
                if (targetResolved != oldCtx.EffectiveVcsKind)
                {
                    int busyCount = oldCtx.BoardService
                        .ListTasks(new TaskFilterQuery { IncludeArchived = false })
                        .Count(t => t.Status is Enum_TaskStatus.Running or Enum_TaskStatus.MergeQueued);
                    if (busyCount > 0)
                    {
                        throw new InvalidOperationException(
                            $"仓库 {oldCtx.Config.RepositoryName} 当前仍有 {busyCount} 个运行或合并中工单，暂不可在线切换 VCS 类型（需待清空后切换）。");
                    }
                }
            }

            if (workspaceIsolationMode.HasValue && oldCtx is not null && workspaceIsolationMode.Value != oldCtx.Config.WorkspaceIsolationMode)
            {
                int busyCount = oldCtx.BoardService
                    .ListTasks(new TaskFilterQuery { IncludeArchived = false })
                    .Count(t => t.Status is Enum_TaskStatus.Running or Enum_TaskStatus.MergeQueued);
                if (busyCount > 0)
                {
                    throw new InvalidOperationException(
                        $"仓库 {oldCtx.Config.RepositoryName} 当前仍有 {busyCount} 个运行或合并中工单，暂不可在线切换工作区隔离策略（需待清空后切换）。");
                }
            }

            UserBoardConfig userConfigBefore = _userConfigStore.Load();
            EffectiveModelDefaultsSnapshot? oldDefaultsSnapshot = null;
            if (oldCtx is not null)
            {
                ApplyUserDefaultsToProjectConfig(oldCtx.Config, userConfigBefore);
                oldDefaultsSnapshot = CaptureEffectiveDefaultsSnapshot(oldCtx.Config);
            }

            RegisteredRepositoryEntry updated = _userConfigStore.UpdateRepositorySettings(
                trimmedId,
                requireWalkthrough: requireWalkthrough,
                displayName: name,
                baseBranch: baseBranch,
                vcsKind: vcsKind,
                scopeEnforcement: scopeEnforcement,
                reviewPolicy: reviewPolicy,
                allowAgentSelfExpandScope: allowAgentSelfExpandScope,
                defaultAllowedScopes: normalizedAllowedScopes,
                workspaceIsolationMode: workspaceIsolationMode,
                defaultAdapter: defaultAdapter,
                defaultModel: defaultModel,
                requireParentAuditRound: requireParentAuditRound,
                workflowDraftApprovalPolicy: workflowDraftApprovalPolicy);

            UserBoardConfig userConfigAfter = _userConfigStore.Load();
            bool needReloadContext = false;
            BoardRepositoryContext? targetSyncCtx = null;
            EffectiveModelDefaultsSnapshot? newDefaultsSnapshot = null;
            oldCtx = null;
            Lock repoLoadLock = _repoLoadLocks.GetOrAdd(updated.Id, static _ => new Lock());
            lock (repoLoadLock)
            {
                lock (_syncRoot)
                {
                    if (_contexts.TryGetValue(updated.Id, out BoardRepositoryContext? ctx))
                    {
                        ctx.UpdateRegistrationMetadata(updated);
                        ctx.Config.RepoOverrideRequireWalkthrough = updated.RequireWalkthrough;
                        if (updated.RequireWalkthrough.HasValue)
                        {
                            ctx.Config.RequireWalkthroughByDefault = updated.RequireWalkthrough.Value;
                        }
                        ctx.Config.RepoOverrideRequireParentAuditRound = updated.RequireParentAuditRound;
                        if (updated.RequireParentAuditRound.HasValue)
                        {
                            ctx.Config.RequireParentAuditRound = updated.RequireParentAuditRound.Value;
                        }
                        if (!string.IsNullOrWhiteSpace(baseBranch))
                        {
                            ctx.Config.BaseBranch = baseBranch.Trim();
                        }
                        ctx.Config.RepoOverrideScopeEnforcement = updated.ScopeEnforcement;
                        if (updated.ScopeEnforcement.HasValue)
                        {
                            ctx.Config.ScopeEnforcement = updated.ScopeEnforcement.Value;
                        }
                        ctx.Config.RepoOverrideReviewPolicy = updated.ReviewPolicy;
                        if (updated.ReviewPolicy.HasValue)
                        {
                            ctx.Config.ReviewPolicy = updated.ReviewPolicy.Value;
                        }
                        ctx.Config.RepoOverrideWorkflowDraftApprovalPolicy = updated.WorkflowDraftApprovalPolicy;
                        if (updated.WorkflowDraftApprovalPolicy.HasValue)
                        {
                            ctx.Config.WorkflowDraftApprovalPolicy = updated.WorkflowDraftApprovalPolicy.Value;
                        }
                        ctx.Config.RepoOverrideAllowAgentSelfExpandScope = updated.AllowAgentSelfExpandScope;
                        if (updated.AllowAgentSelfExpandScope.HasValue)
                        {
                            ctx.Config.AllowAgentSelfExpandScope = updated.AllowAgentSelfExpandScope.Value;
                        }
                        if (updated.DefaultAllowedScopes is not null)
                        {
                            ctx.Config.DefaultAllowedScopes = updated.DefaultAllowedScopes.ToList();
                        }

                        if (defaultAdapter is not null)
                        {
                            ctx.Config.RepoOverrideDefaultAdapter = updated.DefaultAdapter;
                        }
                        if (defaultModel is not null)
                        {
                            ctx.Config.RepoOverrideDefaultModel = updated.DefaultModel;
                        }
                        ApplyUserDefaultsToProjectConfig(ctx.Config, userConfigAfter);
                        newDefaultsSnapshot = CaptureEffectiveDefaultsSnapshot(ctx.Config);
                        targetSyncCtx = ctx;

                        if (updated.WorkspaceIsolationMode.HasValue)
                        {
                            ctx.Config.WorkspaceIsolationMode = updated.WorkspaceIsolationMode.Value;
                            ctx.Config.HasExplicitWorkspaceIsolationMode = true;
                            ctx.VcsProvider.InvalidateIsolationModeCache();
                            Core.Vcs.VcsCapabilities refreshedCaps = ctx.VcsProvider.Capabilities;
                            ctx.RuntimeController.SetWorkspaceIsolationState(
                                refreshedCaps.EffectiveIsolationMode,
                                refreshedCaps.UsesInPlaceWorkspace,
                                refreshedCaps.IsolationModeReason);
                        }

                        if (vcsKind.HasValue)
                        {
                            Enum_VcsKind targetResolved = vcsKind.Value == Enum_VcsKind.Auto
                                ? DetectVcsKind(ctx.Config.RepositoryRoot)
                                : vcsKind.Value;
                            needReloadContext = targetResolved != ctx.EffectiveVcsKind;
                            if (needReloadContext)
                            {
                                _reloadingRepoIds.Add(updated.Id);
                                _contexts.Remove(updated.Id, out oldCtx);
                                targetSyncCtx = null;
                            }
                        }
                    }
                }
            }

            if (needReloadContext && oldCtx is not null)
            {
                try
                {
                    await oldCtx.DisposeAsync().ConfigureAwait(false);
                }
                finally
                {
                    lock (_syncRoot)
                    {
                        _reloadingRepoIds.Remove(updated.Id);
                    }
                }

                UserBoardConfig userConfig = _userConfigStore.Load();
                BoardRepositoryContext? reloaded = TryLoadRepositoryLockedSafe(updated, userConfig, explicitConfigPath: null);
                bool shouldStartWorkers;
                lock (_syncRoot)
                {
                    shouldStartWorkers = _hostStarted && !_disposed;
                }
                if (reloaded is not null && shouldStartWorkers)
                {
                    await reloaded.StartWorkersAsync(cancellationToken).ConfigureAwait(false);
                }
                if (reloaded is not null)
                {
                    targetSyncCtx = reloaded;
                    newDefaultsSnapshot = CaptureEffectiveDefaultsSnapshot(reloaded.Config);
                }
            }

            int syncedTaskCount = 0;
            if (targetSyncCtx is not null && oldDefaultsSnapshot is not null && newDefaultsSnapshot is not null)
            {
                syncedTaskCount = targetSyncCtx.BoardService.SyncUnstartedTaskModelsForDefaultChange(
                    oldDefaultsSnapshot,
                    newDefaultsSnapshot);
            }

            _notifier.NotifyChanged($"repository_settings_updated:{updated.Id}");
            BoardRepositorySummary summaryResult = ListRepositories().First(r => string.Equals(r.Id, updated.Id, StringComparison.OrdinalIgnoreCase));
            return (summaryResult, syncedTaskCount);
        }
        finally
        {
            if (enteredGate)
            {
                repoMutationGate.ReleaseSemaphore();
            }

            repoMutationGate.ReleaseRef();
        }
    }

    public BoardRepositorySummary SwitchActiveRepository(string repoId)
    {
        if (string.IsNullOrWhiteSpace(repoId))
        {
            throw new ArgumentException("请提供要切换的仓库 ID。");
        }

        UserBoardConfig updated = _userConfigStore.SetActiveRepository(repoId.Trim());
        RegisteredRepositoryEntry target = updated.Repositories.First(r =>
            string.Equals(r.Id, updated.ActiveRepositoryId, StringComparison.OrdinalIgnoreCase));

        bool needsLoad;
        bool shouldStartWorkers;
        lock (_syncRoot)
        {
            needsLoad = !_contexts.ContainsKey(target.Id) && !_disposed;
            shouldStartWorkers = _hostStarted && !_disposed;
        }

        if (needsLoad && Directory.Exists(target.Path))
        {
            BoardRepositoryContext? loaded = TryLoadRepositoryLockedSafe(target, updated, explicitConfigPath: null);
            if (loaded is not null && shouldStartWorkers)
            {
                _ = StartWorkersSafeBackgroundAsync(loaded, target.Id);
            }
        }

        _notifier.NotifyChanged($"active_repo_changed:{target.Id}");
        _logger.LogInformation("已切换当前活跃仓库：{RepoName}（{RepoId}）", target.Name, target.Id);
        return ListRepositories().First(r => string.Equals(r.Id, target.Id, StringComparison.OrdinalIgnoreCase));
    }

    public async Task<bool> RemoveRepositoryAsync(string repoId, bool force = false, CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrWhiteSpace(repoId))
        {
            throw new ArgumentException("请提供要移除的仓库 ID。");
        }

        string trimmedId = repoId.Trim();
        RefCountedAsyncLock repoMutationGate = AcquireRepoMutationGate(trimmedId);
        bool enteredGate = false;
        try
        {
            await repoMutationGate.WaitAsync(cancellationToken).ConfigureAwait(false);
            enteredGate = true;

            BoardRepositoryContext? existing;
            lock (_syncRoot)
            {
                _contexts.TryGetValue(trimmedId, out existing);
            }

            if (existing is not null && !force)
            {
                IReadOnlyList<TaskItem> activeTasks = existing.BoardService.ListTasks(new TaskFilterQuery { IncludeArchived = false });
                int busyCount = activeTasks.Count(t => t.Status is Enum_TaskStatus.Running or Enum_TaskStatus.MergeQueued);
                if (busyCount > 0)
                {
                    throw new InvalidOperationException(
                        $"仓库 {existing.Config.RepositoryName} 仍有 {busyCount} 个正在执行或合并中的工单。请先等待完成，或传 force=true 强制移除。");
                }
            }

            if (!_userConfigStore.RemoveRepository(trimmedId, out _))
            {
                return false;
            }

            Lock repoLoadLock = _repoLoadLocks.GetOrAdd(trimmedId, static _ => new Lock());
            lock (repoLoadLock)
            {
                lock (_syncRoot)
                {
                    _contexts.Remove(trimmedId, out existing);
                    _loadErrors.Remove(trimmedId);
                }
            }

            if (existing is not null)
            {
                await existing.DisposeAsync().ConfigureAwait(false);
            }

            _notifier.NotifyChanged($"repository_removed:{trimmedId}");
            _logger.LogInformation("已从看板移除仓库 {RepoId}（磁盘代码目录未删除）", trimmedId);
            return true;
        }
        finally
        {
            if (enteredGate)
            {
                repoMutationGate.ReleaseSemaphore();
            }

            repoMutationGate.ReleaseRef();
        }
    }

    private RefCountedAsyncLock AcquireRepoMutationGate(string repoId)
    {
        while (true)
        {
            RefCountedAsyncLock gate = _repoMutationGates.GetOrAdd(repoId, static _ => new RefCountedAsyncLock());
            if (gate.TryAddRef())
            {
                return gate;
            }

            _repoMutationGates.TryRemove(new KeyValuePair<string, RefCountedAsyncLock>(repoId, gate));
        }
    }

    private async Task StartWorkersSafeBackgroundAsync(BoardRepositoryContext context, string repoId)
    {
        try
        {
            await context.StartWorkersAsync(CancellationToken.None).ConfigureAwait(false);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "切仓后后台启动仓库 {RepoId} 工作线程失败。", repoId);
        }
    }

    public UserBoardConfig UpdateUserPreferences(
        string? defaultAdapter = null,
        string? defaultModel = null,
        string? defaultWorktreeRoot = null,
        string? serverHost = null,
        int? serverPort = null,
        UserModelTiersPatch? modelTiers = null,
        string? updateFeedUrl = null,
        bool? notifyOnHumanActionReady = null)
    {
        (UserBoardConfig updated, _) = UpdateUserPreferencesWithSync(
            defaultAdapter,
            defaultModel,
            defaultWorktreeRoot,
            serverHost,
            serverPort,
            modelTiers,
            updateFeedUrl,
            notifyOnHumanActionReady);
        return updated;
    }

    public (UserBoardConfig Config, int SyncedTaskCount) UpdateUserPreferencesWithSync(
        string? defaultAdapter = null,
        string? defaultModel = null,
        string? defaultWorktreeRoot = null,
        string? serverHost = null,
        int? serverPort = null,
        UserModelTiersPatch? modelTiers = null,
        string? updateFeedUrl = null,
        bool? notifyOnHumanActionReady = null)
    {
        UserBoardConfig previousUserConfig = _userConfigStore.Load();
        IReadOnlyList<BoardRepositoryContext> loadedContexts = GetAllLoadedContexts();
        Dictionary<string, EffectiveModelDefaultsSnapshot> oldSnapshots = new(StringComparer.OrdinalIgnoreCase);
        foreach (BoardRepositoryContext ctx in loadedContexts)
        {
            ApplyUserDefaultsToProjectConfig(ctx.Config, previousUserConfig);
            oldSnapshots[ctx.RepoId] = CaptureEffectiveDefaultsSnapshot(ctx.Config);
        }

        UserBoardConfig updated = _userConfigStore.UpdatePreferences(
            defaultAdapter,
            defaultModel,
            defaultWorktreeRoot,
            serverHost,
            serverPort,
            modelTiers,
            updateFeedUrl,
            notifyOnHumanActionReady);

        int totalSynced = 0;
        foreach (BoardRepositoryContext ctx in loadedContexts)
        {
            ApplyUserDefaultsToProjectConfig(ctx.Config, updated);
            EffectiveModelDefaultsSnapshot newSnap = CaptureEffectiveDefaultsSnapshot(ctx.Config);
            if (oldSnapshots.TryGetValue(ctx.RepoId, out EffectiveModelDefaultsSnapshot? oldSnap))
            {
                totalSynced += ctx.BoardService.SyncUnstartedTaskModelsForDefaultChange(oldSnap, newSnap);
            }
        }

        _notifier.NotifyChanged("user_config_updated");
        return (updated, totalSynced);
    }

    public object BuildUserConfigPayload(int? syncedTaskCount = null)
    {
        UserBoardConfig userConfig = _userConfigStore.Load();
        string effectiveDefaultAdapter = ResolveEffectiveDefaultAdapter(null, userConfig);
        string effectiveDefaultModel = ResolveEffectiveDefaultModel(null, userConfig);
        object effectiveModelTiers = BuildEffectiveModelTiersPayload(userConfig, effectiveDefaultAdapter);
        return new
        {
            userHomeDirectory = _userConfigStore.UserHomeDirectory,
            configFilePath = _userConfigStore.ConfigFilePath,
            activeRepositoryId = userConfig.ActiveRepositoryId,
            defaultAdapter = userConfig.DefaultAdapter,
            effectiveDefaultAdapter,
            defaultModel = userConfig.DefaultModel,
            effectiveDefaultModel,
            modelTiers = userConfig.ModelTiers,
            effectiveModelTiers,
            defaultWorktreeRoot = userConfig.DefaultWorktreeRoot,
            serverHost = userConfig.ServerHost,
            serverPort = userConfig.ServerPort,
            updateFeedUrl = userConfig.UpdateFeedUrl,
            effectiveUpdateFeedUrl = string.IsNullOrWhiteSpace(userConfig.UpdateFeedUrl)
                ? UserConfigConsts.DEFAULT_UPDATE_FEED_URL
                : userConfig.UpdateFeedUrl,
            notifyOnHumanActionReady = userConfig.NotifyOnHumanActionReady,
            syncedTaskCount
        };
    }

    public object BuildEffectiveModelTiersPayload(UserBoardConfig? userConfig = null, string? effectiveDefaultAdapter = null)
    {
        UserBoardConfig cfg = userConfig ?? _userConfigStore.Load();
        string fallbackAdapter = !string.IsNullOrWhiteSpace(effectiveDefaultAdapter)
            ? effectiveDefaultAdapter
            : ResolveEffectiveDefaultAdapter(null, cfg);

        return new
        {
            pro = BuildSingleEffectiveTierPayload(UserConfigConsts.MODEL_TIER_PRO, cfg.ModelTiers.Pro, fallbackAdapter),
            flash = BuildSingleEffectiveTierPayload(UserConfigConsts.MODEL_TIER_FLASH, cfg.ModelTiers.Flash, fallbackAdapter),
            lite = BuildSingleEffectiveTierPayload(UserConfigConsts.MODEL_TIER_LITE, cfg.ModelTiers.Lite, fallbackAdapter)
        };
    }

    private object BuildSingleEffectiveTierPayload(string tierKey, UserModelTierConfig tier, string fallbackAdapter)
    {
        string resolvedAdapter = !UserModelTiersConfig.IsAutoOrTierAdapter(tier.AdapterName)
            ? tier.AdapterName.Trim()
            : fallbackAdapter;
        string adapterDisplayName = resolvedAdapter;
        string resolvedModel = !string.IsNullOrWhiteSpace(tier.Model) ? tier.Model.Trim() : tierKey;
        string modelDisplayName = resolvedModel;

        if (_adapterRegistry.TryResolve(resolvedAdapter, out IHarnessAdapter? adapter) && adapter is not null)
        {
            adapterDisplayName = string.IsNullOrWhiteSpace(adapter.Capabilities.DisplayName)
                ? adapter.Name
                : adapter.Capabilities.DisplayName;

            IReadOnlyList<AdapterModelOption> models = GetActiveContext()?.ModelCatalog.GetModelsForAdapter(adapter.Name)
                ?? adapter.GetBuiltInModels();
            AdapterModelOption? matched = models.FirstOrDefault(m =>
                string.Equals(m.ModelId, resolvedModel, StringComparison.OrdinalIgnoreCase));
            if (matched is not null && !string.IsNullOrWhiteSpace(matched.DisplayName))
            {
                modelDisplayName = matched.DisplayName;
            }
        }

        return new
        {
            tier = tierKey,
            isConfigured = tier.IsConfigured,
            configuredAdapterName = tier.AdapterName,
            configuredModel = tier.Model,
            adapterName = resolvedAdapter,
            adapterDisplayName,
            model = resolvedModel,
            modelDisplayName
        };
    }

    public object BuildBoardPayload(TaskFilterQuery? filter, string? repoSelector = null)
    {
        IReadOnlyList<BoardRepositorySummary> repositories = ListRepositories();
        UserBoardConfig userConfig = _userConfigStore.Load();
        object userConfigPayload = BuildUserConfigPayload();

        BoardRepositoryContext? target = TryGetContext(repoSelector);
        if (target is null)
        {
            return BoardSnapshotPayloadBuilder.BuildZeroRepoPayload(
                _adapterRegistry,
                repositories,
                userConfigPayload,
                ResolveEffectiveDefaultAdapter(null, userConfig),
                ResolveEffectiveDefaultModel(null, userConfig),
                _performancePlanService);
        }

        // 确保未显式配置 defaultAdapter 的仓库动态感知最新可用适配器（不锁死 Antigravity）。
        ApplyUserDefaultsToProjectConfig(target.Config, userConfig);
        return target.SnapshotPayloadBuilder.Build(
            filter,
            repositories,
            target.RepoId,
            userConfigPayload);
    }

    public string ResolveEffectiveDefaultAdapter(BoardProjectConfig? projectConfig, UserBoardConfig? userConfig = null)
    {
        UserBoardConfig effectiveUser = userConfig ?? _userConfigStore.Load();

        // 1. 仓库级显式覆写（UI / API / MCP 在 user-config.json 中为单仓设置的默认执行环境）
        if (projectConfig is not null &&
            !string.IsNullOrWhiteSpace(projectConfig.RepoOverrideDefaultAdapter) &&
            !UserModelTiersConfig.IsAutoOrTierAdapter(projectConfig.RepoOverrideDefaultAdapter))
        {
            return projectConfig.RepoOverrideDefaultAdapter.Trim();
        }

        // 2. 项目 .agentboard.json 显式配置的 defaultAdapter
        string? projectFileAdapter = projectConfig?.HasExplicitDefaultAdapter == true
            ? (!string.IsNullOrWhiteSpace(projectConfig.ProjectFileDefaultAdapter) ? projectConfig.ProjectFileDefaultAdapter : projectConfig.DefaultAdapter)
            : null;
        if (!string.IsNullOrWhiteSpace(projectFileAdapter) &&
            !UserModelTiersConfig.IsAutoOrTierAdapter(projectFileAdapter))
        {
            return projectFileAdapter.Trim();
        }

        // 3. 若仓库级显式配置了默认模型档位（pro/flash/lite）且未锁死仓库级执行环境，则优先按该档位绑定的 Harness 解析
        string? repoExplicitRawModel = ResolveRepoExplicitRawDefaultModel(projectConfig);
        if (!string.IsNullOrWhiteSpace(repoExplicitRawModel) &&
            UserModelTiersConfig.TryNormalizeTierKey(repoExplicitRawModel, out string repoTierKey))
        {
            UserModelTierConfig? repoTier = effectiveUser.ModelTiers?.GetTier(repoTierKey);
            if (repoTier is not null &&
                !UserModelTiersConfig.IsAutoOrTierAdapter(repoTier.AdapterName) &&
                _adapterRegistry.TryResolve(repoTier.AdapterName, out IHarnessAdapter? repoTierAdapter) &&
                repoTierAdapter is not null)
            {
                return repoTierAdapter.Name;
            }
        }

        // 4. 逐用户全局默认执行环境
        if (!string.IsNullOrWhiteSpace(effectiveUser.DefaultAdapter) &&
            !string.Equals(effectiveUser.DefaultAdapter, UserConfigConsts.ADAPTER_AUTO, StringComparison.OrdinalIgnoreCase) &&
            _adapterRegistry.TryResolve(effectiveUser.DefaultAdapter, out IHarnessAdapter? explicitAdapter) &&
            explicitAdapter is not null)
        {
            return explicitAdapter.Name;
        }

        // 5. 逐用户全局默认模型为档位时，使用该档位绑定的执行环境
        if (UserModelTiersConfig.TryNormalizeTierKey(effectiveUser.DefaultModel, out string defaultTierKey))
        {
            UserModelTierConfig? tier = effectiveUser.ModelTiers?.GetTier(defaultTierKey);
            if (tier is not null &&
                !UserModelTiersConfig.IsAutoOrTierAdapter(tier.AdapterName) &&
                _adapterRegistry.TryResolve(tier.AdapterName, out IHarnessAdapter? tierAdapter) &&
                tierAdapter is not null)
            {
                return tierAdapter.Name;
            }
        }

        // auto 模式：优先选择当前已连接/可用的动态远程桥接（如 DeepSeek Harness）或按优先序挑选本机已安装的 Harness，不绑死 Antigravity。
        IReadOnlyList<IHarnessAdapter> allAdapters = _adapterRegistry.GetAll();
        IHarnessAdapter? availableDynamic = allAdapters.FirstOrDefault(a =>
            !_adapterRegistry.IsBuiltIn(a.Name) && a.IsAvailable);
        if (availableDynamic is not null)
        {
            return availableDynamic.Name;
        }

        foreach (string preferredName in PreferredAdapterOrder)
        {
            if (_adapterRegistry.TryResolve(preferredName, out IHarnessAdapter? candidate) &&
                candidate is not null &&
                candidate.IsAvailable)
            {
                return candidate.Name;
            }
        }

        IHarnessAdapter? anyAvailable = allAdapters.FirstOrDefault(a => a.IsAvailable);
        if (anyAvailable is not null)
        {
            return anyAvailable.Name;
        }

        // 所有内置环境暂未连接时，同样按通用优先序挑选（优先 Paseo / Claude Code / Codex，避免字母序默认落回 antigravity）。
        foreach (string preferredName in PreferredAdapterOrder)
        {
            if (_adapterRegistry.TryResolve(preferredName, out IHarnessAdapter? registered) && registered is not null)
            {
                return registered.Name;
            }
        }

        return allAdapters.FirstOrDefault()?.Name ?? AdapterConsts.ADAPTER_PASEO;
    }

    public string ResolveEffectiveDefaultModel(BoardProjectConfig? projectConfig, UserBoardConfig? userConfig = null)
    {
        UserBoardConfig effectiveUser = userConfig ?? _userConfigStore.Load();
        string? rawModel = ResolveRepoExplicitRawDefaultModel(projectConfig);
        if (string.IsNullOrWhiteSpace(rawModel) && !string.IsNullOrWhiteSpace(effectiveUser.DefaultModel))
        {
            rawModel = effectiveUser.DefaultModel.Trim();
        }

        if (!string.IsNullOrWhiteSpace(rawModel))
        {
            if (UserModelTiersConfig.TryNormalizeTierKey(rawModel, out string tierKey))
            {
                UserModelTierConfig? tier = effectiveUser.ModelTiers?.GetTier(tierKey);
                string effectiveAdapterForTier = ResolveEffectiveDefaultAdapter(projectConfig, effectiveUser);
                if (tier is not null &&
                    !string.IsNullOrWhiteSpace(tier.Model) &&
                    (UserModelTiersConfig.IsAutoOrTierAdapter(tier.AdapterName) ||
                     string.Equals(tier.AdapterName, effectiveAdapterForTier, StringComparison.OrdinalIgnoreCase)))
                {
                    return tier.Model;
                }
            }

            return rawModel;
        }

        string effectiveAdapter = ResolveEffectiveDefaultAdapter(projectConfig, effectiveUser);
        if (_adapterRegistry.TryResolve(effectiveAdapter, out IHarnessAdapter? adapter) && adapter is not null)
        {
            string? firstModel = adapter.GetBuiltInModels().FirstOrDefault()?.ModelId;
            if (!string.IsNullOrWhiteSpace(firstModel))
            {
                return firstModel;
            }
        }

        return BoardCoreConsts.DEFAULT_MODEL_NAME;
    }

    private static string? ResolveRepoExplicitRawDefaultModel(BoardProjectConfig? projectConfig)
    {
        if (projectConfig is null)
        {
            return null;
        }

        if (!string.IsNullOrWhiteSpace(projectConfig.RepoOverrideDefaultModel))
        {
            return projectConfig.RepoOverrideDefaultModel.Trim();
        }

        if (projectConfig.HasExplicitDefaultModel)
        {
            string? fileModel = !string.IsNullOrWhiteSpace(projectConfig.ProjectFileDefaultModel)
                ? projectConfig.ProjectFileDefaultModel
                : projectConfig.DefaultModel;
            if (!string.IsNullOrWhiteSpace(fileModel))
            {
                return fileModel.Trim();
            }
        }

        return null;
    }

    private static EffectiveModelDefaultsSnapshot CaptureEffectiveDefaultsSnapshot(BoardProjectConfig projectConfig)
    {
        UserModelTiersConfig tiers = projectConfig.UserModelTiers ?? new UserModelTiersConfig();
        (string defAdapter, string defModel) = tiers.ResolveAdapterAndModel(
            requestedAdapter: null,
            requestedModel: null,
            inheritedTagModel: null,
            projectConfig.DefaultAdapter,
            projectConfig.DefaultModel);

        Dictionary<string, (string AdapterName, string Model)> tierMap = new(StringComparer.OrdinalIgnoreCase);
        foreach (string tierKey in new[] { UserConfigConsts.MODEL_TIER_PRO, UserConfigConsts.MODEL_TIER_FLASH, UserConfigConsts.MODEL_TIER_LITE })
        {
            tierMap[tierKey] = tiers.ResolveAdapterAndModel(
                requestedAdapter: null,
                requestedModel: tierKey,
                inheritedTagModel: null,
                projectConfig.DefaultAdapter,
                projectConfig.DefaultModel);
        }

        return new EffectiveModelDefaultsSnapshot
        {
            DefaultAdapter = defAdapter,
            DefaultModel = defModel,
            TierResolutions = tierMap
        };
    }

    private BoardRepositoryContext? TryLoadRepositoryLockedSafe(
        RegisteredRepositoryEntry entry,
        UserBoardConfig userConfig,
        string? explicitConfigPath)
    {
        // 按 repoId 串行门控（不持有 _syncRoot 跨越重构造，不同仓库之间可并行加载，同仓库并发加载不发生双构造与 SQLite 初始化争用）。
        // 淘汰的重复上下文必须在 repoLoadLock 之外异步释放，严禁持锁同步阻塞等待 DisposeAsync。
        Lock repoLoadLock = _repoLoadLocks.GetOrAdd(entry.Id, static _ => new Lock());
        BoardRepositoryContext? duplicateToDispose = null;
        BoardRepositoryContext? winner;
        lock (repoLoadLock)
        {
            winner = TryLoadRepositoryUnderRepoGate(entry, userConfig, explicitConfigPath, out duplicateToDispose);
        }

        if (duplicateToDispose is not null)
        {
            ScheduleDuplicateContextDisposal(entry.Id, duplicateToDispose);
        }

        return winner;
    }

    private void ScheduleDuplicateContextDisposal(string repoId, BoardRepositoryContext duplicateToDispose)
    {
        _logger.LogDebug("检测到仓库 {RepoId} 并发重复加载，正在锁外异步释放多余的上下文实例。", repoId);
        Guid disposalId = Guid.NewGuid();
        Task disposalTask = Task.Run(async () =>
        {
            try
            {
                await duplicateToDispose.DisposeAsync().ConfigureAwait(false);
            }
            catch (Exception disposeEx)
            {
                _logger.LogWarning(disposeEx, "锁外异步释放并发重复加载的仓库上下文 {RepoId} 失败。", repoId);
            }
            finally
            {
                _pendingDuplicateDisposals.TryRemove(disposalId, out _);
            }
        });
        _pendingDuplicateDisposals[disposalId] = disposalTask;
        if (disposalTask.IsCompleted)
        {
            _pendingDuplicateDisposals.TryRemove(disposalId, out _);
        }
    }

    private BoardRepositoryContext? TryLoadRepositoryUnderRepoGate(
        RegisteredRepositoryEntry entry,
        UserBoardConfig userConfig,
        string? explicitConfigPath,
        out BoardRepositoryContext? duplicateToDispose)
    {
        duplicateToDispose = null;
        lock (_syncRoot)
        {
            if (_disposed || _reloadingRepoIds.Contains(entry.Id))
            {
                return null;
            }

            if (_contexts.TryGetValue(entry.Id, out BoardRepositoryContext? existing))
            {
                existing.UpdateRegistrationMetadata(entry);
                ApplyUserDefaultsToProjectConfig(existing.Config, userConfig);
                return existing;
            }
        }

        UserBoardConfig latestBeforeLoad = _userConfigStore.Load();
        if (!latestBeforeLoad.Repositories.Any(r => string.Equals(r.Id, entry.Id, StringComparison.OrdinalIgnoreCase)))
        {
            return null;
        }

        if (!Directory.Exists(entry.Path))
        {
            lock (_syncRoot)
            {
                _loadErrors[entry.Id] = $"仓库目录不存在：{entry.Path}";
            }
            _logger.LogWarning("跳过加载不存在的仓库 {RepoId}：{RepoPath}", entry.Id, entry.Path);
            return null;
        }

        try
        {
            BoardProjectConfig projectConfig = BoardConfigLoader.Load(entry.Path, explicitConfigPath);
            projectConfig.RepositoryId = entry.Id;
            if (!string.IsNullOrWhiteSpace(entry.Name) && string.IsNullOrWhiteSpace(projectConfig.RepositoryName))
            {
                projectConfig.RepositoryName = entry.Name;
            }
            else if (!string.IsNullOrWhiteSpace(entry.Name))
            {
                projectConfig.RepositoryName = entry.Name;
            }

            if (!projectConfig.HasExplicitBaseBranch && !string.IsNullOrWhiteSpace(entry.BaseBranch))
            {
                projectConfig.BaseBranch = entry.BaseBranch;
            }

            projectConfig.RepoOverrideRequireWalkthrough = entry.RequireWalkthrough;
            if (entry.RequireWalkthrough.HasValue)
            {
                projectConfig.RequireWalkthroughByDefault = entry.RequireWalkthrough.Value;
            }

            projectConfig.RepoOverrideRequireParentAuditRound = entry.RequireParentAuditRound;
            if (entry.RequireParentAuditRound.HasValue)
            {
                projectConfig.RequireParentAuditRound = entry.RequireParentAuditRound.Value;
            }

            if (entry.VcsKind.HasValue)
            {
                projectConfig.VcsKind = entry.VcsKind.Value;
            }

            if (entry.WorkspaceIsolationMode.HasValue)
            {
                projectConfig.WorkspaceIsolationMode = entry.WorkspaceIsolationMode.Value;
                projectConfig.HasExplicitWorkspaceIsolationMode = true;
            }

            projectConfig.RepoOverrideScopeEnforcement = entry.ScopeEnforcement;
            if (entry.ScopeEnforcement.HasValue)
            {
                projectConfig.ScopeEnforcement = entry.ScopeEnforcement.Value;
            }

            projectConfig.RepoOverrideReviewPolicy = entry.ReviewPolicy;
            if (entry.ReviewPolicy.HasValue)
            {
                projectConfig.ReviewPolicy = entry.ReviewPolicy.Value;
            }

            projectConfig.RepoOverrideWorkflowDraftApprovalPolicy = entry.WorkflowDraftApprovalPolicy;
            if (entry.WorkflowDraftApprovalPolicy.HasValue)
            {
                projectConfig.WorkflowDraftApprovalPolicy = entry.WorkflowDraftApprovalPolicy.Value;
            }

            projectConfig.RepoOverrideAllowAgentSelfExpandScope = entry.AllowAgentSelfExpandScope;
            if (entry.AllowAgentSelfExpandScope.HasValue)
            {
                projectConfig.AllowAgentSelfExpandScope = entry.AllowAgentSelfExpandScope.Value;
            }

            if (entry.DefaultAllowedScopes is not null)
            {
                projectConfig.DefaultAllowedScopes = TaskGovernanceService.ValidateAndNormalizeScopePatterns(entry.DefaultAllowedScopes, projectConfig.RepositoryRoot);
            }

            if (!string.IsNullOrWhiteSpace(entry.WorktreeRootOverride))
            {
                projectConfig.WorktreeRoot = entry.WorktreeRootOverride;
                projectConfig.HasExplicitWorktreeRoot = true;
            }

            projectConfig.RepoOverrideDefaultAdapter = entry.DefaultAdapter;
            projectConfig.RepoOverrideDefaultModel = entry.DefaultModel;

            // 防止多个仓库配置相同绝对路径 WorktreeRoot 时互相覆盖 pool-* 与 _merge 槽位。
            if (Path.IsPathRooted(projectConfig.WorktreeRoot) && !string.IsNullOrWhiteSpace(projectConfig.RepositoryId))
            {
                string trimmedRoot = projectConfig.WorktreeRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
                string leafName = Path.GetFileName(trimmedRoot);
                if (!string.Equals(leafName, projectConfig.RepositoryId, StringComparison.OrdinalIgnoreCase))
                {
                    projectConfig.WorktreeRoot = Path.GetFullPath(Path.Combine(trimmedRoot, projectConfig.RepositoryId));
                }
            }

            // 隔离数据目录解析：项目显式配置 / 兼容旧 local/agent-board / 默认 ~/.agentboard/repos/<repoId>/
            string effectiveDataDir = _userConfigStore.ResolveEffectiveRepositoryDataDirectory(entry, projectConfig);
            projectConfig.DataDirectory = effectiveDataDir;

            ApplyUserDefaultsToProjectConfig(projectConfig, userConfig);

            BoardRepositoryContext context = new(
                entry,
                projectConfig,
                _notifier,
                _adapterRegistry,
                _processRunner,
                _performancePlanService,
                _loggerFactory,
                Path.Combine(_userConfigStore.UserHomeDirectory, "workflows"),
                _resourceLockManager,
                _userConfigStore.UserHomeDirectory,
                _delegatedWorkflowService);
            context.BoardService.HumanActionReady += task => HandleHumanActionTaskReady(context.Registration.Name, task);

            BoardRepositoryContext? winner = null;
            bool stillRegistered = _userConfigStore.Load().Repositories.Any(r =>
                string.Equals(r.Id, entry.Id, StringComparison.OrdinalIgnoreCase));
            lock (_syncRoot)
            {
                if (_disposed || _reloadingRepoIds.Contains(entry.Id) || !stillRegistered)
                {
                    duplicateToDispose = context;
                }
                else if (_contexts.TryGetValue(entry.Id, out BoardRepositoryContext? existing))
                {
                    existing.UpdateRegistrationMetadata(entry);
                    ApplyUserDefaultsToProjectConfig(existing.Config, userConfig);
                    winner = existing;
                    duplicateToDispose = context;
                }
                else
                {
                    _contexts[entry.Id] = context;
                    _loadErrors.Remove(entry.Id);
                    winner = context;
                }
            }

            return winner;
        }
        catch (Exception ex)
        {
            lock (_syncRoot)
            {
                _loadErrors[entry.Id] = $"加载仓库失败：{ex.Message}";
            }
            _logger.LogError(ex, "加载仓库 {RepoId}（{RepoPath}）失败。", entry.Id, entry.Path);
            return null;
        }
    }

    private void ApplyUserDefaultsToProjectConfig(BoardProjectConfig projectConfig, UserBoardConfig userConfig)
    {
        projectConfig.UserModelTiers = (userConfig.ModelTiers ?? new UserModelTiersConfig()).Clone();
        projectConfig.DefaultAdapter = ResolveEffectiveDefaultAdapter(projectConfig, userConfig);
        projectConfig.DefaultModel = ResolveEffectiveDefaultModel(projectConfig, userConfig);

        if (!projectConfig.HasExplicitWorktreeRoot && !string.IsNullOrWhiteSpace(userConfig.DefaultWorktreeRoot))
        {
            string baseRoot = Path.IsPathRooted(userConfig.DefaultWorktreeRoot)
                ? userConfig.DefaultWorktreeRoot
                : Path.Combine(projectConfig.RepositoryRoot, userConfig.DefaultWorktreeRoot);
            projectConfig.WorktreeRoot = Path.GetFullPath(Path.Combine(baseRoot, projectConfig.RepositoryId));
        }
    }

    private async Task InitializeGitRepositoryAsync(
        string fullPath,
        string baseBranch,
        bool createInitialCommit,
        CancellationToken cancellationToken)
    {
        TimeSpan gitTimeout = Timeout.InfiniteTimeSpan;
        CommandExecutionResult initResult = await _processRunner
            .RunAsync("git", ["init", "-b", baseBranch], fullPath, gitTimeout, cancellationToken)
            .ConfigureAwait(false);
        if (initResult.ExitCode != 0)
        {
            // 兼容较老版本的 git（不支持 -b）
            CommandExecutionResult fallbackInit = await _processRunner
                .RunAsync("git", ["init"], fullPath, gitTimeout, cancellationToken)
                .ConfigureAwait(false);
            if (fallbackInit.ExitCode != 0)
            {
                throw new InvalidOperationException($"git init 失败：{fallbackInit.StandardError} {fallbackInit.StandardOutput}".Trim());
            }

            await _processRunner
                .RunAsync("git", ["symbolic-ref", "HEAD", $"refs/heads/{baseBranch}"], fullPath, gitTimeout, cancellationToken)
                .ConfigureAwait(false);
        }

        if (!createInitialCommit)
        {
            return;
        }

        // 若目录内尚无任何非 .git 文件，生成一个精简 README.md 以便立即创建初始提交（git worktree 要求至少存在 1 个提交）。
        bool hasAnyNonGitEntry = Directory.EnumerateFileSystemEntries(fullPath)
            .Any(entry => !string.Equals(Path.GetFileName(entry), ".git", StringComparison.OrdinalIgnoreCase));
        if (!hasAnyNonGitEntry)
        {
            string repoName = new DirectoryInfo(fullPath).Name;
            string readmePath = Path.Combine(fullPath, "README.md");
            await File.WriteAllTextAsync(
                readmePath,
                $"# {repoName}\n",
                new UTF8Encoding(encoderShouldEmitUTF8Identifier: false),
                cancellationToken).ConfigureAwait(false);
        }

        await _processRunner.RunAsync("git", ["add", "-A"], fullPath, gitTimeout, cancellationToken).ConfigureAwait(false);

        // 若未配置 git user.name / user.email，仅在本次 commit 命令中注入临时参数，不改写用户全局 git 配置。
        CommandExecutionResult commitResult = await _processRunner
            .RunAsync(
                "git",
                ["-c", "user.name=AgentBoard", "-c", "user.email=agentboard@local", "commit", "--allow-empty", "-m", "chore: initial commit"],
                fullPath,
                gitTimeout,
                cancellationToken)
            .ConfigureAwait(false);
        if (commitResult.ExitCode != 0)
        {
            _logger.LogWarning("自动创建初始提交未成功（不影响已初始化的仓库）：{Error}", commitResult.StandardError);
        }
    }

    private async Task<string?> TryDetectDefaultBranchAsync(string fullPath, CancellationToken cancellationToken)
    {
        try
        {
            CommandExecutionResult result = await _processRunner
                .RunAsync("git", ["symbolic-ref", "--short", "HEAD"], fullPath, TimeSpan.FromSeconds(15), cancellationToken)
                .ConfigureAwait(false);
            if (result.ExitCode == 0 && !string.IsNullOrWhiteSpace(result.StandardOutput))
            {
                return result.StandardOutput.Trim();
            }
        }
        catch
        {
            // 探测失败回退默认主分支名。
        }

        return null;
    }

    public static bool IsGitRepositoryDirectory(string path) =>
        VcsDetectionHelper.IsGitDirectory(path);

    public static Enum_VcsKind DetectVcsKind(string path) =>
        VcsDetectionHelper.DetectVcsKind(path);

    private static string? TryNormalizePath(string raw)
    {
        try
        {
            string trimmed = raw.Trim();
            if (string.IsNullOrWhiteSpace(trimmed) ||
                !Path.IsPathFullyQualified(trimmed) ||
                trimmed.Contains("://", StringComparison.Ordinal))
            {
                return null;
            }

            return UserBoardConfigStore.NormalizeRepositoryPath(trimmed);
        }
        catch
        {
            return null;
        }
    }

    private void HandleHumanActionTaskReady(string repoName, TaskItem task)
    {
        ISystemNotificationSender? sender = _notificationSender;
        if (sender is null || !sender.IsSupported)
        {
            return;
        }

        UserBoardConfig cfg;
        try
        {
            cfg = _userConfigStore.Load();
        }
        catch
        {
            return;
        }

        if (!cfg.NotifyOnHumanActionReady)
        {
            return;
        }

        string safeRepo = string.IsNullOrWhiteSpace(repoName) ? "AgentBoard" : repoName.Trim();
        string title = "AgentBoard · 待人工处理";
        string body = $"[{safeRepo}] 工单 #{task.Id}《{task.Title}》已就绪，请人工处理并确认完成。";

        _ = Task.Run(async () =>
        {
            try
            {
                (bool ok, string? err) = await sender
                    .SendAsync(title, body, CancellationToken.None)
                    .ConfigureAwait(false);
                if (!ok && !string.IsNullOrWhiteSpace(err))
                {
                    _logger.LogDebug("发送人工参与工单 #{TaskId} 桌面通知失败：{Error}", task.Id, err);
                }
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "发送人工参与工单 #{TaskId} 桌面通知出现异常", task.Id);
            }
        });
    }
}
