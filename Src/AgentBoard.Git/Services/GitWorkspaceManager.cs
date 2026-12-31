using System.Diagnostics;
using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services.Presets;
using AgentBoard.Git.Vcs;

namespace AgentBoard.Git.Services;

public sealed class GitWorkspaceManager
{
    private const int DEFAULT_MAX_AUTO_REBASE_ON_PUSH_REJECTED = 4;
    private const int DEFAULT_MAX_TRANSIENT_PUSH_RETRIES = 3;
    private const int MAX_REMOTE_FETCH_ATTEMPTS = 3;
    private static readonly int[] PushRejectedBackoffBaseMs = [200, 500, 1200, 2500];
    private static readonly TimeSpan[] RemoteFetchRetryDelays =
    [
        TimeSpan.FromMilliseconds(500),
        TimeSpan.FromSeconds(1)
    ];

    internal Func<TimeSpan, CancellationToken, Task> PushRejectedDelayAsync { get; set; } =
        static (delay, ct) => Task.Delay(delay, ct);

    internal Func<TimeSpan, CancellationToken, Task> TransientNetworkRetryDelayAsync { get; set; } =
        static (delay, ct) => Task.Delay(delay, ct);

    private int ResolveMaxAutoRebaseOnPushRejected()
    {
        int configured = _config.MaxAutoRebaseOnPushRejected;
        return configured < 0 ? DEFAULT_MAX_AUTO_REBASE_ON_PUSH_REJECTED : Math.Clamp(configured, 0, 10);
    }

    private int ResolveMaxTransientPushRetries()
    {
        int configured = _config.MaxTransientPushRetries;
        return configured < 0 ? DEFAULT_MAX_TRANSIENT_PUSH_RETRIES : Math.Clamp(configured, 0, 10);
    }

    internal static TimeSpan ComputePushRejectedBackoffDelay(int attemptNumber, double? jitterFraction = null)
    {
        int index = Math.Clamp(attemptNumber - 1, 0, PushRejectedBackoffBaseMs.Length - 1);
        int baseMs = PushRejectedBackoffBaseMs[index];
        // 在 [0.85, 1.15] 范围内注入 ±15% 抖动，避免并发合入重试惊群。
        double factor = jitterFraction.HasValue
            ? Math.Clamp(jitterFraction.Value, 0.0, 1.0)
            : Random.Shared.NextDouble();
        double multiplier = 0.85 + (0.30 * factor);
        int delayMs = Math.Max(50, (int)Math.Round(baseMs * multiplier));
        return TimeSpan.FromMilliseconds(delayMs);
    }

    private readonly BoardProjectConfig _config;
    private readonly IProcessRunner _processRunner;
    private readonly GitCommitInspector _commitInspector;
    private readonly ITestSlotCoordinator? _testSlotCoordinator;
    private readonly BoardRuntimeController? _runtimeController;
    private readonly IMergeProgressObserver? _mergeProgressObserver;
    private readonly TaskBoardService? _boardService;
    private readonly InPlaceReadLeaseRegistry? _inPlaceReadLeaseRegistry;
    private readonly TestProfilerService? _testProfiler;
    private readonly WorktreeArtifactSanitizer _sanitizer;
    private readonly WorktreePoolManager _poolManager;
    private readonly GitInPlaceWorkspaceManager _inPlaceManager;
    private readonly SemaphoreSlim _mergeWorktreeLock = new(1, 1);
    private readonly SemaphoreSlim _gitMutationLock = new(1, 1);

    public GitWorkspaceManager(
        BoardProjectConfig config,
        IProcessRunner processRunner,
        ITestSlotCoordinator? testSlotCoordinator = null,
        BoardRuntimeController? runtimeController = null,
        IMergeProgressObserver? mergeProgressObserver = null,
        TaskBoardService? boardService = null,
        Func<IReadOnlyCollection<string>>? occupiedWorktreePathsProvider = null,
        TestProfilerService? testProfiler = null,
        InPlaceReadLeaseRegistry? inPlaceReadLeaseRegistry = null)
    {
        _config = config;
        _processRunner = processRunner;
        _testSlotCoordinator = testSlotCoordinator;
        _runtimeController = runtimeController;
        _mergeProgressObserver = mergeProgressObserver;
        _boardService = boardService;
        _inPlaceReadLeaseRegistry = inPlaceReadLeaseRegistry;
        _testProfiler = testProfiler;
        _commitInspector = new GitCommitInspector(config, processRunner);
        _sanitizer = new WorktreeArtifactSanitizer(processRunner, config);
        _inPlaceManager = new GitInPlaceWorkspaceManager(config, processRunner);
        _poolManager = new WorktreePoolManager(
            config,
            processRunner,
            _sanitizer,
            testSlotCoordinator,
            runtimeController,
            boardService,
            occupiedWorktreePathsProvider);
    }

    public WorktreePoolSlotMetadata GetSlotMetadata(string slotName)
    {
        return _poolManager.ReadMetadata(slotName);
    }

    public int GetWorktreePoolMaxSize()
    {
        return _poolManager.GetMaxPoolSize();
    }

    internal bool IsInPlaceTaskWorkspace(long taskId) => _inPlaceManager.HasManifest(taskId);

    internal bool HasActiveInPlaceLease(long taskId) => _inPlaceManager.HasActiveLease(taskId);

    internal bool HasActiveInPlaceHolder(out long holderTaskId) => _inPlaceManager.HasActiveInPlaceHolder(out holderTaskId);

    internal string GetInPlaceBackupPath(long taskId) => _inPlaceManager.GetBackupRootPath(taskId);

    internal string FilterInPlacePorcelainStatus(long taskId, string porcelainOutput) =>
        _inPlaceManager.FilterPorcelainLines(taskId, porcelainOutput);

    internal IReadOnlyCollection<string> GetInPlaceProtectedUntrackedFiles(long taskId) =>
        _inPlaceManager.TryLoadManifest(taskId)?.PreExistingUntracked.Keys.ToList() ?? [];

    internal GitInPlaceWorkspaceManager.GitInPlaceManifest? TryLoadInPlaceManifest(long taskId) =>
        _inPlaceManager.TryLoadManifest(taskId);

    public Task<WorktreeLease> CreateInPlaceTaskWorktreeAsync(long taskId, CancellationToken cancellationToken)
    {
        return CreateInPlaceTaskWorktreeAsync(taskId, baseBranchOverride: null, cancellationToken);
    }

    public async Task<WorktreeLease> CreateInPlaceTaskWorktreeAsync(
        long taskId,
        string? baseBranchOverride,
        CancellationToken cancellationToken)
    {
        string branchName = $"{BoardCoreConsts.TASK_BRANCH_PREFIX}{taskId}";
        WorktreeLease lease;

        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            BaseRefResolution baseResolution = await ResolveBaseRefAsync(baseBranchOverride, cancellationToken).ConfigureAwait(false);
            if (!baseResolution.Succeeded)
            {
                throw new InvalidOperationException(baseResolution.FailureReason);
            }
            string baseRef = baseResolution.BaseRef;
            string baseCommitHash = await RequireGitOutputAsync(["rev-parse", baseRef], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
            lease = await _inPlaceManager.CreateAsync(
                taskId,
                branchName,
                baseRef,
                baseCommitHash,
                baseBranchOverride,
                cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            _gitMutationLock.Release();
        }

        try
        {
            foreach (string setupCommand in _config.SetupCommands)
            {
                if (string.IsNullOrWhiteSpace(setupCommand))
                {
                    continue;
                }

                CommandExecutionResult setupResult = await _processRunner.RunShellCommandAsync(
                    setupCommand,
                    lease.WorktreePath,
                    ProcessTimeoutHelper.Resolve(_config.SetupCommandTimeoutSeconds),
                    cancellationToken).ConfigureAwait(false);

                if (!setupResult.Succeeded)
                {
                    throw new InvalidOperationException($"Worktree 初始化命令失败（{setupCommand}）：{TrimSnippet(setupResult.CombinedOutput)}");
                }
            }
        }
        catch
        {
            await _gitMutationLock.WaitAsync(CancellationToken.None).ConfigureAwait(false);
            try
            {
                await _inPlaceManager.ReleaseAsync(
                    taskId,
                    branchName,
                    deleteBranch: true,
                    treatAsDelivered: false,
                    CancellationToken.None).ConfigureAwait(false);
            }
            finally
            {
                _gitMutationLock.Release();
            }

            throw;
        }

        return lease;
    }

    public async Task<string?> GetBaseBranchHeadHashAsync(bool fetchRemote, CancellationToken cancellationToken)
    {
        bool acquiredLock = false;
        if (fetchRemote)
        {
            await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
            acquiredLock = true;
        }
        try
        {
            string baseRef = _config.BaseBranch;
            if (!string.IsNullOrWhiteSpace(_config.RemoteName))
            {
                CommandExecutionResult remoteCheck = await RunGitAsync(
                    ["remote", "get-url", _config.RemoteName],
                    _config.RepositoryRoot,
                    cancellationToken).ConfigureAwait(false);

                if (remoteCheck.Succeeded)
                {
                    if (fetchRemote)
                    {
                        await RunGitAsync(
                            ["fetch", _config.RemoteName, _config.BaseBranch],
                            _config.RepositoryRoot,
                            cancellationToken).ConfigureAwait(false);
                    }

                    CommandExecutionResult remoteHash = await RunGitAsync(
                        ["rev-parse", $"{_config.RemoteName}/{_config.BaseBranch}"],
                        _config.RepositoryRoot,
                        cancellationToken).ConfigureAwait(false);
                    if (remoteHash.Succeeded && !string.IsNullOrWhiteSpace(remoteHash.StandardOutput))
                    {
                        return remoteHash.StandardOutput.Trim();
                    }
                }
            }

            CommandExecutionResult localHash = await RunGitAsync(
                ["rev-parse", baseRef],
                _config.RepositoryRoot,
                cancellationToken).ConfigureAwait(false);
            return localHash.Succeeded ? localHash.StandardOutput.Trim() : null;
        }
        finally
        {
            if (acquiredLock)
            {
                _gitMutationLock.Release();
            }
        }
    }

    public Task<WorktreeLease> CreateTaskWorktreeAsync(long taskId, CancellationToken cancellationToken)
    {
        return CreateTaskWorktreeAsync(taskId, baseBranchOverride: null, cancellationToken);
    }

    public async Task<WorktreeLease> CreateTaskWorktreeAsync(
        long taskId,
        string? baseBranchOverride,
        CancellationToken cancellationToken)
    {
        string branchName = $"{BoardCoreConsts.TASK_BRANCH_PREFIX}{taskId}";
        string worktreePath;
        string baseCommitHash;

        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            BaseRefResolution baseResolution = await ResolveBaseRefAsync(baseBranchOverride, cancellationToken).ConfigureAwait(false);
            if (!baseResolution.Succeeded)
            {
                throw new InvalidOperationException(baseResolution.FailureReason);
            }
            string baseRef = baseResolution.BaseRef;
            baseCommitHash = await RequireGitOutputAsync(["rev-parse", baseRef], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
            worktreePath = await _poolManager.AcquireTaskWorktreeAsync(
                taskId,
                branchName,
                baseRef,
                baseCommitHash,
                cancellationToken).ConfigureAwait(false);
            await GitWorkspaceHookGuard.InstallForWorktreeAsync(
                _processRunner,
                _config,
                worktreePath,
                taskId,
                baseBranchOverride,
                cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            _gitMutationLock.Release();
        }

        try
        {
            foreach (string setupCommand in _config.SetupCommands)
            {
                if (string.IsNullOrWhiteSpace(setupCommand))
                {
                    continue;
                }

                CommandExecutionResult setupResult = await _processRunner.RunShellCommandAsync(
                    setupCommand,
                    worktreePath,
                    ProcessTimeoutHelper.Resolve(_config.SetupCommandTimeoutSeconds),
                    cancellationToken).ConfigureAwait(false);

                if (!setupResult.Succeeded)
                {
                    throw new InvalidOperationException($"Worktree 初始化命令失败（{setupCommand}）：{TrimSnippet(setupResult.CombinedOutput)}");
                }
            }
        }
        catch
        {
            await _gitMutationLock.WaitAsync(CancellationToken.None).ConfigureAwait(false);
            try
            {
                await _poolManager.ReleaseTaskWorktreeAsync(
                    taskId,
                    branchName,
                    worktreePath,
                    deleteBranch: true,
                    CancellationToken.None).ConfigureAwait(false);
            }
            finally
            {
                _gitMutationLock.Release();
            }

            throw;
        }
        finally
        {
            _poolManager.MarkLeaseSetupCompleted(worktreePath);
        }

        return new WorktreeLease
        {
            BranchName = branchName,
            WorktreePath = worktreePath,
            BaseCommitHash = baseCommitHash
        };
    }

    public Task RemoveTaskWorktreeAsync(
        long taskId,
        string? branchName,
        string? worktreePath,
        bool deleteBranch,
        CancellationToken cancellationToken)
    {
        return RemoveTaskWorktreeAsync(taskId, branchName, worktreePath, deleteBranch, treatAsDelivered: false, cancellationToken);
    }

    public async Task RemoveTaskWorktreeAsync(
        long taskId,
        string? branchName,
        string? worktreePath,
        bool deleteBranch,
        bool treatAsDelivered,
        CancellationToken cancellationToken)
    {
        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            if (_inPlaceManager.HasManifest(taskId) ||
                RepositorySizeProber.IsSameOrAncestorPath(worktreePath, _config.RepositoryRoot))
            {
                bool effectiveTreatAsDelivered = treatAsDelivered ||
                    _boardService?.GetTaskDetail(taskId)?.Task.Status == Enum_TaskStatus.Done;
                await _inPlaceManager.ReleaseAsync(
                    taskId,
                    branchName,
                    deleteBranch,
                    effectiveTreatAsDelivered,
                    cancellationToken).ConfigureAwait(false);
                return;
            }

            await _poolManager.ReleaseTaskWorktreeAsync(
                taskId,
                branchName,
                worktreePath,
                deleteBranch,
                cancellationToken).ConfigureAwait(false);
            VcsCheckpointStore.CleanupTaskCheckpoints(_config, Enum_VcsKind.Git, taskId);
        }
        finally
        {
            _gitMutationLock.Release();
        }
    }

    public Task<MergeExecutionResult> RebaseVerifyAndMergeAsync(TaskItem task, CancellationToken cancellationToken)
    {
        return RebaseVerifyAndMergeAsync(task, expectedSubmittedTreeHash: null, prePushGuard: null, targetBranchOverride: null, cancellationToken);
    }

    public Task<MergeExecutionResult> RebaseVerifyAndMergeAsync(
        TaskItem task,
        string? expectedSubmittedTreeHash,
        Func<VcsPreCommitGuardContext, Task<string?>>? prePushGuard,
        CancellationToken cancellationToken)
    {
        return RebaseVerifyAndMergeAsync(task, expectedSubmittedTreeHash, prePushGuard, targetBranchOverride: null, cancellationToken);
    }

    public async Task<MergeExecutionResult> RebaseVerifyAndMergeAsync(
        TaskItem task,
        string? expectedSubmittedTreeHash,
        Func<VcsPreCommitGuardContext, Task<string?>>? prePushGuard,
        string? targetBranchOverride,
        CancellationToken cancellationToken)
    {
        string taskForkBranch;
        string targetBranch;
        try
        {
            taskForkBranch = ResolveEffectiveBaseBranch(task.BaseBranchOverride);
            targetBranch = ResolveEffectiveBaseBranch(string.IsNullOrWhiteSpace(targetBranchOverride) ? task.BaseBranchOverride : targetBranchOverride);
        }
        catch (ArgumentException ex)
        {
            return Fail(Enum_MergeFailureKind.WorkspaceInvalid, ex.Message, string.Empty);
        }

        bool isCrossBranch = !string.Equals(targetBranch, taskForkBranch, StringComparison.Ordinal);

        if (_inPlaceManager.HasManifest(task.Id) ||
            RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot))
        {
            return await RebaseVerifyAndMergeInPlaceAsync(
                task,
                expectedSubmittedTreeHash,
                prePushGuard,
                targetBranch,
                isCrossBranch,
                cancellationToken).ConfigureAwait(false);
        }

        StringBuilder logBuilder = new();

        MergeExecutionResult? workspaceInvalid = await ValidateTaskWorkspaceCleanAsync(task, logBuilder, cancellationToken).ConfigureAwait(false);
        if (workspaceInvalid is not null)
        {
            return workspaceInvalid;
        }

        string? mergeWorktreePath = null;
        bool mergeSucceeded = false;
        string? mergedCommitHash = null;
        string? mergedTreeHash = null;
        Dictionary<string, VcsFileEntry> deliveredFiles = new(StringComparer.OrdinalIgnoreCase);
        List<string> autoMergedFiles = [];
        await _mergeWorktreeLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            string baseRef;
            bool hasRemote;
            string taskHeadHash;
            string taskTreeHash;
            string baseHeadHash;
            string? forkPointHash = task.BaselineCommitHash;

            await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
            try
            {
                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.FetchingBase, $"同步目标基线分支 {targetBranch}");
                BaseRefResolution baseResolution = await ResolveBaseRefAsync(targetBranch, cancellationToken).ConfigureAwait(false);
                if (!baseResolution.Succeeded)
                {
                    if (!string.IsNullOrWhiteSpace(baseResolution.FetchOutput))
                    {
                        logBuilder.AppendLine($"[FetchBase] {baseResolution.FetchOutput}");
                    }
                    return Fail(
                        baseResolution.IsTransientNetworkFailure
                            ? Enum_MergeFailureKind.TransientNetworkFailed
                            : Enum_MergeFailureKind.InternalError,
                        baseResolution.FailureReason ?? $"拉取远端 {_config.RemoteName}/{targetBranch} 失败。",
                        logBuilder.ToString());
                }
                baseRef = baseResolution.BaseRef;
                hasRemote = baseResolution.HasRemote;
                logBuilder.AppendLine($"[合并基线] {baseRef}（源基线：{taskForkBranch}，跨分支：{isCrossBranch}，远端：{(hasRemote ? _config.RemoteName : "无")}）");

                taskHeadHash = await RequireGitOutputAsync(["rev-parse", task.BranchName!], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
                taskTreeHash = await RequireGitOutputAsync(["rev-parse", $"{task.BranchName}^{{tree}}"], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
                baseHeadHash = await RequireGitOutputAsync(["rev-parse", baseRef], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
                if (!isCrossBranch && string.Equals(taskHeadHash, baseHeadHash, StringComparison.OrdinalIgnoreCase))
                {
                    return Fail(Enum_MergeFailureKind.WorkspaceInvalid, $"任务分支相对目标分支 {targetBranch} 没有任何新提交。", logBuilder.ToString(), baseHeadHash);
                }

                if (!string.IsNullOrWhiteSpace(expectedSubmittedTreeHash) &&
                    !string.Equals(taskTreeHash, expectedSubmittedTreeHash.Trim(), StringComparison.OrdinalIgnoreCase))
                {
                    return Fail(
                        Enum_MergeFailureKind.DeliveryVerificationFailed,
                        $"工单 #{task.Id} 在交卷后分支出现未校验的新提交（交卷树 {ShortHash(expectedSubmittedTreeHash)}，当前 {ShortHash(taskTreeHash)}），请重新交卷验证。",
                        logBuilder.ToString(),
                        baseHeadHash);
                }

                forkPointHash = await ResolveForkPointHashAsync(
                    task,
                    taskHeadHash,
                    taskForkBranch,
                    baseHeadHash,
                    isCrossBranch,
                    cancellationToken).ConfigureAwait(false);

                if (isCrossBranch)
                {
                    if (string.IsNullOrWhiteSpace(forkPointHash))
                    {
                        return Fail(
                            Enum_MergeFailureKind.WorkspaceInvalid,
                            $"跨分支合入（{taskForkBranch} -> {targetBranch}）无法确定任务分支分叉点（forkPoint），请重新基于基线分支整理提交。",
                            logBuilder.ToString(),
                            baseHeadHash);
                    }

                    CommandExecutionResult revCountRes = await RunGitAsync(
                        ["rev-list", "--count", $"{forkPointHash}..{taskHeadHash}"],
                        _config.RepositoryRoot,
                        cancellationToken).ConfigureAwait(false);
                    if (!revCountRes.Succeeded || !int.TryParse(revCountRes.StandardOutput.Trim(), out int commitCount) || commitCount <= 0)
                    {
                        return Fail(
                            Enum_MergeFailureKind.WorkspaceInvalid,
                            $"任务分支相对源基线 {taskForkBranch}（{ShortHash(forkPointHash)}）没有任何新提交，无法跨分支合入 {targetBranch}。",
                            logBuilder.ToString(),
                            baseHeadHash);
                    }
                }

                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.Rebasing, isCrossBranch ? $"跨分支变基到 {baseRef}" : $"变基到 {baseRef}");
                try
                {
                    mergeWorktreePath = await _poolManager.PrepareMergeWorktreeAsync(
                        task.BranchName!,
                        taskHeadHash,
                        baseHeadHash,
                        cancellationToken).ConfigureAwait(false);
                }
                catch (Exception ex)
                {
                    return Fail(Enum_MergeFailureKind.InternalError, ex.Message, logBuilder.ToString(), baseHeadHash);
                }
            }
            finally
            {
                _gitMutationLock.Release();
            }

            // 在独立常驻 _merge 工作树内基于不可变 baseHeadHash 执行变基、验证与远端推送，全程不占用全局 Git 锁。
            RebasePushPipelineOutcome pipelineOutcome = await ExecuteRebaseVerifyPushPipelineAsync(
                new RebasePushPipelineOptions
                {
                    Task = task,
                    WorkingDirectory = mergeWorktreePath,
                    UpstreamDiffDirectory = _config.RepositoryRoot,
                    TargetBranch = targetBranch,
                    BaseRef = baseRef,
                    HasRemote = hasRemote,
                    IsCrossBranch = isCrossBranch,
                    TaskHeadHash = taskHeadHash,
                    TaskTreeHash = taskTreeHash,
                    InitialBaseHeadHash = baseHeadHash,
                    ForkPointHash = forkPointHash,
                    RunVerifyStep = true,
                    CollectDeliveredFilesAlways = true,
                    ReportProgressStages = true,
                    ResetWorkingDirectoryOnFailure = false,
                    UseInPlaceMode = false,
                    MarkInPlaceDeliveredOnSuccess = false,
                    RebaseLogLabel = "Rebase",
                    PushLogLabel = "Push",
                    GuardLogLabel = "PrePushGuard",
                    RebaseConflictVerb = "变基到",
                    RetryRebaseActionLabel = "自动拉取并重变基",
                    PushFailureVerb = "推送到远端",
                    PushRejectedExhaustedSuffix = "失败。",
                    LocalFastForwardFailureVerb = "本地",
                    PreCommitGuard = prePushGuard,
                    LogBuilder = logBuilder
                },
                cancellationToken).ConfigureAwait(false);

            mergedCommitHash = pipelineOutcome.MergedCommitHash;
            mergedTreeHash = pipelineOutcome.MergedTreeHash;
            deliveredFiles = pipelineOutcome.DeliveredFiles;
            autoMergedFiles = pipelineOutcome.AutoMergedFiles;

            if (!pipelineOutcome.Succeeded)
            {
                return pipelineOutcome.DirectVerifyFailure
                    ?? Fail(
                        pipelineOutcome.FailureKind,
                        pipelineOutcome.FailureReason ?? "合并流程失败。",
                        logBuilder.ToString(),
                        pipelineOutcome.BaseHeadHash);
            }

            mergeSucceeded = true;
            return new MergeExecutionResult
            {
                Succeeded = true,
                MergedCommitHash = mergedCommitHash,
                MergedTreeHash = mergedTreeHash,
                BaseHeadHash = pipelineOutcome.BaseHeadHash,
                OutputLog = TrimSnippet(logBuilder.ToString()),
                PushedToRemote = pipelineOutcome.PushedToRemote,
                LocalBaseBranchUpdated = pipelineOutcome.LocalBaseBranchUpdated,
                LocalBaseBranchSyncMessage = pipelineOutcome.LocalBaseBranchSyncMessage,
                DeliveredFiles = deliveredFiles,
                AutoMergedFiles = autoMergedFiles
            };
        }
        finally
        {
            try
            {
                if (!string.IsNullOrWhiteSpace(mergeWorktreePath))
                {
                    await _gitMutationLock.WaitAsync(CancellationToken.None).ConfigureAwait(false);
                    try
                    {
                        await _poolManager.FinalizeMergeWorktreeAsync(
                            mergeSucceeded,
                            mergedCommitHash,
                            CancellationToken.None).ConfigureAwait(false);
                    }
                    finally
                    {
                        _gitMutationLock.Release();
                    }
                }
            }
            finally
            {
                _mergeWorktreeLock.Release();
            }
        }
    }

    /// <summary>
    /// 推送当前任务分支至远端（不关闭工单、不释放工作区）。
    /// 仅当目标远端分支为任务专属分支时允许 --force-with-lease，严禁对共享目标分支（main/dev/基线分支等）强推。
    /// </summary>
    public async Task<VcsBranchPublishResult> PushBranchAsync(
        TaskItem task,
        string? remoteBranchName,
        bool allowForceWithLease,
        CancellationToken cancellationToken)
    {
        StringBuilder logBuilder = new();
        MergeExecutionResult? workspaceInvalid = await ValidateTaskWorkspaceCleanAsync(task, logBuilder, cancellationToken).ConfigureAwait(false);
        if (workspaceInvalid is not null)
        {
            return new VcsBranchPublishResult
            {
                Succeeded = false,
                RemoteBranch = remoteBranchName ?? task.BranchName,
                FailureKind = workspaceInvalid.FailureKind,
                FailureCode = "WORKSPACE_INVALID",
                FailureReason = workspaceInvalid.FailureReason,
                OutputLog = workspaceInvalid.OutputLog
            };
        }

        string effectiveRemoteBranch = string.IsNullOrWhiteSpace(remoteBranchName)
            ? task.BranchName!.Trim()
            : remoteBranchName.Trim();
        if (!VcsBranchRefValidator.IsValidBranchName(effectiveRemoteBranch, out string? refError))
        {
            return new VcsBranchPublishResult
            {
                Succeeded = false,
                RemoteBranch = effectiveRemoteBranch,
                FailureKind = Enum_MergeFailureKind.WorkspaceInvalid,
                FailureCode = "INVALID_REMOTE_BRANCH",
                FailureReason = $"远端分支名非法：{refError}",
                OutputLog = logBuilder.ToString()
            };
        }

        if (string.IsNullOrWhiteSpace(_config.RemoteName))
        {
            return new VcsBranchPublishResult
            {
                Succeeded = false,
                RemoteBranch = effectiveRemoteBranch,
                FailureKind = Enum_MergeFailureKind.InternalError,
                FailureCode = "NO_REMOTE_CONFIGURED",
                FailureReason = "当前仓库未配置 RemoteName，无法推送分支到远端。",
                OutputLog = logBuilder.ToString()
            };
        }

        CommandExecutionResult remoteCheck = await RunGitAsync(
            ["remote", "get-url", _config.RemoteName],
            _config.RepositoryRoot,
            cancellationToken).ConfigureAwait(false);
        if (!remoteCheck.Succeeded)
        {
            return new VcsBranchPublishResult
            {
                Succeeded = false,
                RemoteBranch = effectiveRemoteBranch,
                FailureKind = Enum_MergeFailureKind.InternalError,
                FailureCode = "NO_REMOTE_CONFIGURED",
                FailureReason = $"未找到名为 '{_config.RemoteName}' 的 Git 远端仓库，无法推送分支 '{effectiveRemoteBranch}'。",
                OutputLog = TrimSnippet(remoteCheck.CombinedOutput)
            };
        }

        string taskHeadHash = await RequireGitOutputAsync(["rev-parse", task.BranchName!], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
        string taskTreeHash = await RequireGitOutputAsync(["rev-parse", $"{task.BranchName}^{{tree}}"], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);

        bool isProtectedSharedBranch =
            string.Equals(effectiveRemoteBranch, _config.BaseBranch, StringComparison.OrdinalIgnoreCase)
            || (!string.IsNullOrWhiteSpace(task.BaseBranchOverride)
                && string.Equals(effectiveRemoteBranch, task.BaseBranchOverride.Trim(), StringComparison.OrdinalIgnoreCase))
            || string.Equals(effectiveRemoteBranch, "main", StringComparison.OrdinalIgnoreCase)
            || string.Equals(effectiveRemoteBranch, "master", StringComparison.OrdinalIgnoreCase)
            || string.Equals(effectiveRemoteBranch, "dev", StringComparison.OrdinalIgnoreCase)
            || string.Equals(effectiveRemoteBranch, "develop", StringComparison.OrdinalIgnoreCase);

        string ownTaskBranch = task.BranchName!.Trim();
        bool isTaskOwnedBranch = !isProtectedSharedBranch
            && (string.Equals(effectiveRemoteBranch, ownTaskBranch, StringComparison.Ordinal)
                || effectiveRemoteBranch.StartsWith(ownTaskBranch + "/", StringComparison.Ordinal));

        bool useForceWithLease = allowForceWithLease && isTaskOwnedBranch;

        List<string> pushArgs = ["push"];
        if (useForceWithLease)
        {
            CommandExecutionResult lsRemote = await RunGitAsync(
                ["ls-remote", "--heads", _config.RemoteName, $"refs/heads/{effectiveRemoteBranch}"],
                _config.RepositoryRoot,
                cancellationToken).ConfigureAwait(false);
            string? existingRemoteTip = null;
            if (lsRemote.Succeeded && !string.IsNullOrWhiteSpace(lsRemote.StandardOutput))
            {
                string firstLine = lsRemote.StandardOutput
                    .Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries)
                    .FirstOrDefault() ?? string.Empty;
                int tab = firstLine.IndexOf('\t');
                if (tab > 0)
                {
                    existingRemoteTip = firstLine[..tab].Trim();
                }
            }

            if (!string.IsNullOrWhiteSpace(existingRemoteTip))
            {
                pushArgs.Add($"--force-with-lease=refs/heads/{effectiveRemoteBranch}:{existingRemoteTip}");
            }
        }

        pushArgs.Add(_config.RemoteName);
        pushArgs.Add($"{taskHeadHash}:refs/heads/{effectiveRemoteBranch}");

        int maxTransientPushRetries = ResolveMaxTransientPushRetries();
        CommandExecutionResult pushResult = null!;
        bool transientExhausted = false;
        for (int transientAttempt = 0; ; transientAttempt++)
        {
            pushResult = await RunGitAsync(pushArgs, _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
            string attemptSuffix = transientAttempt == 0 ? string.Empty : $" retry={transientAttempt}/{maxTransientPushRetries}";
            logBuilder.AppendLine($"[PushBranch {(useForceWithLease ? "--force-with-lease" : "ff-only")}{attemptSuffix}] exit={pushResult.ExitCode}");
            if (!string.IsNullOrWhiteSpace(pushResult.CombinedOutput))
            {
                logBuilder.AppendLine(pushResult.CombinedOutput);
            }

            if (pushResult.Succeeded)
            {
                break;
            }

            if (IsNonFastForwardPushFailure(pushResult.CombinedOutput))
            {
                break;
            }

            if (TransientGitNetworkClassifier.IsTransientNetworkFailure(pushResult))
            {
                if (transientAttempt < maxTransientPushRetries)
                {
                    int nextRetry = transientAttempt + 1;
                    TimeSpan delay = TransientGitNetworkClassifier.ComputeBackoffDelay(nextRetry);
                    logBuilder.AppendLine(
                        $"[TransientPushRetry] 远端分支推送遇瞬时网络故障，退避 {(int)delay.TotalMilliseconds}ms 后执行第 {nextRetry}/{maxTransientPushRetries} 次重试。");
                    await TransientNetworkRetryDelayAsync(delay, cancellationToken).ConfigureAwait(false);
                    continue;
                }

                transientExhausted = true;
            }

            break;
        }

        if (!pushResult.Succeeded)
        {
            if (transientExhausted)
            {
                return new VcsBranchPublishResult
                {
                    Succeeded = false,
                    RemoteBranch = effectiveRemoteBranch,
                    CommitHash = taskHeadHash,
                    TreeHash = taskTreeHash,
                    FailureKind = Enum_MergeFailureKind.TransientNetworkFailed,
                    FailureCode = "TRANSIENT_NETWORK_FAILED",
                    FailureReason = $"推送分支到远端 {_config.RemoteName}/{effectiveRemoteBranch} 遇瞬时网络故障（已重试 {maxTransientPushRetries} 次仍失败）：{TrimSnippet(pushResult.CombinedOutput)}",
                    OutputLog = TrimSnippet(logBuilder.ToString())
                };
            }

            bool isNonFf = IsNonFastForwardPushFailure(pushResult.CombinedOutput);
            return new VcsBranchPublishResult
            {
                Succeeded = false,
                RemoteBranch = effectiveRemoteBranch,
                CommitHash = taskHeadHash,
                TreeHash = taskTreeHash,
                FailureKind = isNonFf ? Enum_MergeFailureKind.PushRejected : Enum_MergeFailureKind.InternalError,
                FailureCode = isNonFf ? "PUSH_REJECTED" : "PUSH_FAILED",
                FailureReason = $"推送分支到远端 {_config.RemoteName}/{effectiveRemoteBranch} 失败：{TrimSnippet(pushResult.CombinedOutput)}",
                OutputLog = TrimSnippet(logBuilder.ToString())
            };
        }

        return new VcsBranchPublishResult
        {
            Succeeded = true,
            RemoteBranch = effectiveRemoteBranch,
            CommitHash = taskHeadHash,
            TreeHash = taskTreeHash,
            PushedToRemote = true,
            OutputLog = TrimSnippet(logBuilder.ToString())
        };
    }

    /// <summary>
    /// 在独立合并工作区将当前任务分支前向合入指定 targetBranch（如 dev）并推送/快进，
    /// 全程保留任务分支与任务 Worktree 完整，供后续 approval 与最终主干 deliver 继续使用。
    /// 仅 Git Worktree 隔离模式支持，InPlaceBackup 模式明确返回 WORKFLOW_VCS_BRANCH_UNSUPPORTED。
    /// </summary>
    public async Task<VcsBranchPublishResult> MergeBranchForwardOnlyAsync(
        TaskItem task,
        string targetBranch,
        VcsCandidateSnapshot? expectedSubmittedCandidate,
        Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
        CancellationToken cancellationToken)
    {
        if (_inPlaceManager.HasManifest(task.Id) ||
            RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot))
        {
            return new VcsBranchPublishResult
            {
                Succeeded = false,
                TargetBranch = targetBranch,
                FailureKind = Enum_MergeFailureKind.WorkspaceInvalid,
                FailureCode = "WORKFLOW_VCS_BRANCH_UNSUPPORTED",
                FailureReason = $"[WORKFLOW_VCS_BRANCH_UNSUPPORTED] Git 原地备份模式（InPlaceBackup）不支持 publish(mode: merge_branch) 前向合入分支 '{targetBranch}'，请使用 push_branch 或切换为 Git Worktree 隔离模式。"
            };
        }

        string validatedTargetBranch;
        string taskForkBranch;
        try
        {
            validatedTargetBranch = VcsBranchRefValidator.NormalizeOptionalBranchName(targetBranch, nameof(targetBranch))
                ?? throw new ArgumentException("merge_branch 必须指定有效的 targetBranch。", nameof(targetBranch));
            taskForkBranch = ResolveEffectiveBaseBranch(task.BaseBranchOverride);
        }
        catch (ArgumentException ex)
        {
            return new VcsBranchPublishResult
            {
                Succeeded = false,
                TargetBranch = targetBranch,
                FailureKind = Enum_MergeFailureKind.WorkspaceInvalid,
                FailureCode = "INVALID_TARGET_BRANCH",
                FailureReason = ex.Message
            };
        }

        bool isCrossBranch = !string.Equals(validatedTargetBranch, taskForkBranch, StringComparison.Ordinal);
        StringBuilder logBuilder = new();

        MergeExecutionResult? workspaceInvalid = await ValidateTaskWorkspaceCleanAsync(task, logBuilder, cancellationToken).ConfigureAwait(false);
        if (workspaceInvalid is not null)
        {
            return new VcsBranchPublishResult
            {
                Succeeded = false,
                TargetBranch = validatedTargetBranch,
                FailureKind = workspaceInvalid.FailureKind,
                FailureCode = "WORKSPACE_INVALID",
                FailureReason = workspaceInvalid.FailureReason,
                OutputLog = workspaceInvalid.OutputLog
            };
        }

        string? mergeWorktreePath = null;
        bool mergeSucceeded = false;
        string? mergedCommitHash = null;
        string? mergedTreeHash = null;

        await _mergeWorktreeLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            string baseRef;
            bool hasRemote;
            string taskHeadHash;
            string taskTreeHash;
            string baseHeadHash;
            string? forkPointHash;

            await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
            try
            {
                BaseRefResolution baseResolution = await ResolveBaseRefAsync(validatedTargetBranch, cancellationToken).ConfigureAwait(false);
                if (!baseResolution.Succeeded)
                {
                    if (!string.IsNullOrWhiteSpace(baseResolution.FetchOutput))
                    {
                        logBuilder.AppendLine($"[FetchTargetBranch] {baseResolution.FetchOutput}");
                    }
                    return new VcsBranchPublishResult
                    {
                        Succeeded = false,
                        TargetBranch = validatedTargetBranch,
                        FailureKind = baseResolution.IsTransientNetworkFailure
                            ? Enum_MergeFailureKind.TransientNetworkFailed
                            : Enum_MergeFailureKind.InternalError,
                        FailureCode = baseResolution.IsTransientNetworkFailure
                            ? "TRANSIENT_NETWORK_FAILED"
                            : "FETCH_TARGET_BRANCH_FAILED",
                        FailureReason = baseResolution.FailureReason ?? $"拉取目标分支 {validatedTargetBranch} 失败。",
                        OutputLog = TrimSnippet(logBuilder.ToString())
                    };
                }

                baseRef = baseResolution.BaseRef;
                hasRemote = baseResolution.HasRemote;
                logBuilder.AppendLine($"[MergeBranchForwardOnly] target={baseRef}, forkBranch={taskForkBranch}, crossBranch={isCrossBranch}");

                taskHeadHash = await RequireGitOutputAsync(["rev-parse", task.BranchName!], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
                taskTreeHash = await RequireGitOutputAsync(["rev-parse", $"{task.BranchName}^{{tree}}"], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
                baseHeadHash = await RequireGitOutputAsync(["rev-parse", baseRef], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);

                if (expectedSubmittedCandidate is not null
                    && !string.IsNullOrWhiteSpace(expectedSubmittedCandidate.Fingerprint)
                    && !string.Equals(taskTreeHash, expectedSubmittedCandidate.Fingerprint.Trim(), StringComparison.OrdinalIgnoreCase))
                {
                    return new VcsBranchPublishResult
                    {
                        Succeeded = false,
                        TargetBranch = validatedTargetBranch,
                        BaseHeadHash = baseHeadHash,
                        FailureKind = Enum_MergeFailureKind.DeliveryVerificationFailed,
                        FailureCode = "CANDIDATE_FINGERPRINT_MISMATCH",
                        FailureReason = $"工单 #{task.Id} 分支候选指纹不匹配（期望 {ShortHash(expectedSubmittedCandidate.Fingerprint)}，当前 {ShortHash(taskTreeHash)}）。",
                        OutputLog = TrimSnippet(logBuilder.ToString())
                    };
                }

                forkPointHash = await ResolveForkPointHashAsync(
                    task,
                    taskHeadHash,
                    taskForkBranch,
                    baseHeadHash,
                    isCrossBranch,
                    cancellationToken).ConfigureAwait(false);

                if (isCrossBranch && string.IsNullOrWhiteSpace(forkPointHash))
                {
                    return new VcsBranchPublishResult
                    {
                        Succeeded = false,
                        TargetBranch = validatedTargetBranch,
                        BaseHeadHash = baseHeadHash,
                        FailureKind = Enum_MergeFailureKind.WorkspaceInvalid,
                        FailureCode = "FORK_POINT_UNRESOLVED",
                        FailureReason = $"跨分支前向合入（{taskForkBranch} -> {validatedTargetBranch}）无法确定任务分支分叉点。",
                        OutputLog = TrimSnippet(logBuilder.ToString())
                    };
                }

                mergeWorktreePath = await _poolManager.PrepareMergeWorktreeAsync(
                    task.BranchName!,
                    taskHeadHash,
                    baseHeadHash,
                    cancellationToken).ConfigureAwait(false);
            }
            finally
            {
                _gitMutationLock.Release();
            }

            RebasePushPipelineOutcome pipelineOutcome = await ExecuteRebaseVerifyPushPipelineAsync(
                new RebasePushPipelineOptions
                {
                    Task = task,
                    WorkingDirectory = mergeWorktreePath,
                    UpstreamDiffDirectory = _config.RepositoryRoot,
                    TargetBranch = validatedTargetBranch,
                    BaseRef = baseRef,
                    HasRemote = hasRemote,
                    IsCrossBranch = isCrossBranch,
                    TaskHeadHash = taskHeadHash,
                    TaskTreeHash = taskTreeHash,
                    InitialBaseHeadHash = baseHeadHash,
                    ForkPointHash = forkPointHash,
                    RunVerifyStep = false,
                    CollectDeliveredFilesAlways = false,
                    ReportProgressStages = false,
                    ResetWorkingDirectoryOnFailure = false,
                    UseInPlaceMode = false,
                    MarkInPlaceDeliveredOnSuccess = false,
                    RebaseLogLabel = "MergeBranch Rebase",
                    PushLogLabel = "MergeBranch Push",
                    GuardLogLabel = "PreCommitGuard",
                    RebaseConflictVerb = "前向合入",
                    RetryRebaseActionLabel = "自动拉取并重变基",
                    PushFailureVerb = "推送前向合入提交到远端",
                    PushRejectedExhaustedSuffix = "被拒绝（非快进）。",
                    LocalFastForwardFailureVerb = "本地分支",
                    PreCommitGuard = preCommitGuard,
                    LogBuilder = logBuilder
                },
                cancellationToken).ConfigureAwait(false);

            mergedCommitHash = pipelineOutcome.MergedCommitHash;
            mergedTreeHash = pipelineOutcome.MergedTreeHash;

            if (!pipelineOutcome.Succeeded)
            {
                return new VcsBranchPublishResult
                {
                    Succeeded = false,
                    TargetBranch = validatedTargetBranch,
                    BaseHeadHash = pipelineOutcome.BaseHeadHash,
                    FailureKind = pipelineOutcome.FailureKind,
                    FailureCode = pipelineOutcome.FailureCode,
                    FailureReason = pipelineOutcome.FailureReason,
                    OutputLog = TrimSnippet(logBuilder.ToString())
                };
            }

            mergeSucceeded = true;
            return new VcsBranchPublishResult
            {
                Succeeded = true,
                TargetBranch = validatedTargetBranch,
                RemoteBranch = pipelineOutcome.PushedToRemote ? validatedTargetBranch : null,
                CommitHash = mergedCommitHash,
                TreeHash = mergedTreeHash,
                BaseHeadHash = pipelineOutcome.BaseHeadHash,
                PushedToRemote = pipelineOutcome.PushedToRemote,
                LocalTargetBranchUpdated = pipelineOutcome.LocalBaseBranchUpdated,
                LocalTargetBranchSyncMessage = pipelineOutcome.LocalBaseBranchSyncMessage,
                OutputLog = TrimSnippet(logBuilder.ToString())
            };
        }
        finally
        {
            try
            {
                if (!string.IsNullOrWhiteSpace(mergeWorktreePath))
                {
                    await _gitMutationLock.WaitAsync(CancellationToken.None).ConfigureAwait(false);
                    try
                    {
                        await _poolManager.FinalizeMergeWorktreeAsync(
                            mergeSucceeded,
                            mergedCommitHash,
                            CancellationToken.None).ConfigureAwait(false);
                    }
                    finally
                    {
                        _gitMutationLock.Release();
                    }
                }
            }
            finally
            {
                _mergeWorktreeLock.Release();
            }
        }
    }

    private async Task<MergeExecutionResult?> ValidateTaskWorkspaceCleanAsync(
        TaskItem task,
        StringBuilder logBuilder,
        CancellationToken cancellationToken)
    {
        _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.CheckingWorkspace, "检查分支与工作区干净状态");
        if (string.IsNullOrWhiteSpace(task.BranchName) || string.IsNullOrWhiteSpace(task.WorktreePath))
        {
            return Fail(Enum_MergeFailureKind.WorkspaceInvalid, "工单尚未绑定有效分支或 Worktree，无法执行合并。", string.Empty);
        }

        if (Directory.Exists(task.WorktreePath))
        {
            CommandExecutionResult statusResult = await RunGitAsync(
                ["status", "--porcelain"],
                task.WorktreePath,
                cancellationToken).ConfigureAwait(false);

            if (!statusResult.Succeeded)
            {
                return Fail(Enum_MergeFailureKind.InternalError, $"检查工作区状态失败：{statusResult.CombinedOutput}", logBuilder.ToString());
            }

            string effectiveStatus = _inPlaceManager.HasManifest(task.Id)
                ? _inPlaceManager.FilterPorcelainLines(task.Id, statusResult.StandardOutput)
                : statusResult.StandardOutput;

            if (!string.IsNullOrWhiteSpace(effectiveStatus))
            {
                return Fail(
                    Enum_MergeFailureKind.WorkspaceInvalid,
                    "任务 Worktree 中存在未提交的改动，请先完成 git commit 后再提交合并。",
                    effectiveStatus);
            }
        }

        return null;
    }

    private async Task<string?> TryRefreshRemoteBaseAndPrepareWorktreeAsync(
        TaskItem task,
        string targetBranch,
        string taskHeadHash,
        string previousBaseHeadHash,
        int attemptNumber,
        int maxAttempts,
        StringBuilder logBuilder,
        CancellationToken cancellationToken)
    {
        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            _mergeProgressObserver?.ReportStage(
                task.Id,
                Enum_MergeStage.FetchingBase,
                $"远端目标分支 {targetBranch} 已推进，自动拉取并重变基（第 {attemptNumber}/{maxAttempts} 次）");

            BaseRefResolution refreshedResolution = await ResolveBaseRefAsync(targetBranch, cancellationToken).ConfigureAwait(false);
            if (!refreshedResolution.Succeeded)
            {
                logBuilder.AppendLine($"[AutoRebaseOnPushRejected] {refreshedResolution.FailureReason}");
                return null;
            }
            string refreshedBaseRef = refreshedResolution.BaseRef;
            string latestBaseHeadHash = await RequireGitOutputAsync(["rev-parse", refreshedBaseRef], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
            if (string.Equals(latestBaseHeadHash, previousBaseHeadHash, StringComparison.OrdinalIgnoreCase))
            {
                return null;
            }

            string shortHead = latestBaseHeadHash[..Math.Min(12, latestBaseHeadHash.Length)];
            logBuilder.AppendLine($"[AutoRebaseOnPushRejected] 远端基线已推进至 {shortHead}，队列内自动重变基（第 {attemptNumber}/{maxAttempts} 次）。");
            _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.Rebasing, $"自动重变基到 {refreshedBaseRef}@{shortHead}");

            await _poolManager.PrepareMergeWorktreeAsync(
                task.BranchName!,
                taskHeadHash,
                latestBaseHeadHash,
                cancellationToken).ConfigureAwait(false);

            return latestBaseHeadHash;
        }
        finally
        {
            _gitMutationLock.Release();
        }
    }

    private async Task CaptureGitRebaseConflictDiagnosticsAsync(
        string worktreePath,
        StringBuilder logBuilder,
        CancellationToken cancellationToken)
    {
        try
        {
            CommandExecutionResult unmerged = await RunGitAsync(
                ["-c", "core.quotepath=false", "diff", "--name-only", "--diff-filter=U"],
                worktreePath,
                cancellationToken).ConfigureAwait(false);
            if (!unmerged.Succeeded || string.IsNullOrWhiteSpace(unmerged.StandardOutput))
            {
                return;
            }

            List<string> conflictFiles = unmerged.StandardOutput
                .Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .Take(12)
                .ToList();
            if (conflictFiles.Count == 0)
            {
                return;
            }

            logBuilder.AppendLine("[ConflictDiagnostics]");
            int remainingBytes = MergeFailureDiagnosticsExtractor.DEFAULT_MAX_CONFLICT_BLOCK_BYTES;
            foreach (string relPath in conflictFiles)
            {
                logBuilder.AppendLine($"[ConflictFile] {relPath} | Git rebase conflict");
                if (remainingBytes <= 64)
                {
                    continue;
                }

                string fullPath = Path.GetFullPath(Path.Combine(worktreePath, relPath.Replace('/', Path.DirectorySeparatorChar)));
                if (!File.Exists(fullPath))
                {
                    continue;
                }

                FileInfo info = new(fullPath);
                if (info.Length > 512 * 1024)
                {
                    continue;
                }

                string content = await File.ReadAllTextAsync(fullPath, Encoding.UTF8, cancellationToken).ConfigureAwait(false);
                if (VcsTextDiffBuilder.ContainsNullChar(content))
                {
                    continue;
                }

                StringBuilder fileHunks = new();
                string[] lines = content.Split(["\r\n", "\n"], StringSplitOptions.None);
                bool inMarker = false;
                for (int i = 0; i < lines.Length; i++)
                {
                    string line = lines[i];
                    if (line.StartsWith("<<<<<<<", StringComparison.Ordinal))
                    {
                        inMarker = true;
                        fileHunks.AppendLine(line);
                        continue;
                    }

                    if (inMarker)
                    {
                        fileHunks.AppendLine(line);
                        if (line.StartsWith(">>>>>>>", StringComparison.Ordinal))
                        {
                            inMarker = false;
                        }
                    }
                }

                string hunkText = fileHunks.ToString().TrimEnd('\r', '\n');
                if (string.IsNullOrWhiteSpace(hunkText))
                {
                    continue;
                }

                int bytes = Encoding.UTF8.GetByteCount(hunkText);
                if (bytes > remainingBytes)
                {
                    hunkText = VcsTextDiffBuilder.TakeUtf8Prefix(hunkText, Math.Max(32, remainingBytes - 32)).TrimEnd('\r', '\n')
                        + "\n... (conflict block truncated)";
                    remainingBytes = 0;
                }
                else
                {
                    remainingBytes -= bytes;
                }

                logBuilder.AppendLine(hunkText);
            }
        }
        catch
        {
            // 忽略冲突块采集异常，确保不影响后续 rebase --abort。
        }
    }

    private async Task<(MergeExecutionResult? Failure, bool VerifiedCode)> VerifyOrReuseMergedResultAsync(
        TaskItem task,
        string mergeWorktreePath,
        string baseRef,
        string taskTreeHash,
        string baseHeadHash,
        StringBuilder logBuilder,
        CancellationToken cancellationToken)
    {
        List<string> verifyCommands = _config
            .ResolveVerifyCommands(task.VerifyPreset)
            .Where(cmd => !string.IsNullOrWhiteSpace(cmd))
            .ToList();
        if (verifyCommands.Count == 0)
        {
            return (null, false);
        }

        bool isSkipOrDocsOnlyPreset = !string.IsNullOrWhiteSpace(task.VerifyPreset)
            && (string.Equals(task.VerifyPreset.Trim(), BoardCoreConsts.VERIFY_PRESET_SKIP, StringComparison.OrdinalIgnoreCase)
                || string.Equals(task.VerifyPreset.Trim(), "docs-only", StringComparison.OrdinalIgnoreCase));

        _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.CheckingReuse, "校验已通过的托管测试结果");
        string mergedTreeHash = await RequireGitOutputAsync(["rev-parse", "HEAD^{tree}"], mergeWorktreePath, cancellationToken).ConfigureAwait(false);
        string mergedHeadHash = await RequireGitOutputAsync(["rev-parse", "HEAD"], mergeWorktreePath, cancellationToken).ConfigureAwait(false);

        BoardProjectConfig effectiveReuseConfig = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(_config, mergeWorktreePath).EffectiveConfig;
        SmartTestConfig? smartReuseCfg = effectiveReuseConfig.SmartTest;
        if (smartReuseCfg is null && effectiveReuseConfig.AutoDetectSmartTestWhenUnconfigured)
        {
            ISmartTestPresetProvider? autoProvider = SmartTestPresetResolver.DetectProvider(mergeWorktreePath);
            if (autoProvider is not null)
            {
                smartReuseCfg = new SmartTestConfig { Preset = autoProvider.PresetId };
            }
        }
        if (smartReuseCfg is not null)
        {
            (smartReuseCfg, _, _) = SmartTestPresetResolver.ResolveEffectiveSmartTest(mergeWorktreePath, smartReuseCfg);
        }

        IReadOnlyCollection<string>? knownSuitesForReuse = smartReuseCfg?.SuiteSharding is not null
            ? SmartTestScopeClassifier.DiscoverTestDirectories(mergeWorktreePath, smartReuseCfg.SuiteSharding.TestDiscovery)
            : null;
        TestAffinityConfig? affinityForReuse = smartReuseCfg?.SuiteSharding is not null
            ? SmartTestScopeClassifier.LoadAffinityConfig(mergeWorktreePath, smartReuseCfg.SuiteSharding.AffinityFilePath)
            : null;

        VerifiedTreeReuseDecision reuseDecision = await VerifiedTreeReuseMatcher.TryMatchAsync(
            _processRunner,
            mergeWorktreePath,
            task.Id,
            task.VerifyPreset,
            taskTreeHash,
            mergedTreeHash,
            mergedHeadHash,
            baseHeadHash,
            _testSlotCoordinator,
            cancellationToken,
            effectiveReuseConfig.NonCodeDocPatterns,
            ProcessTimeoutHelper.Resolve(effectiveReuseConfig.GitCommandTimeoutSeconds),
            smartReuseCfg,
            knownSuitesForReuse,
            affinityForReuse,
            effectiveReuseConfig).ConfigureAwait(false);

        if (reuseDecision.Matched)
        {
            if (reuseDecision.IsDocOnlyReuse)
            {
                logBuilder.AppendLine($"{GitConsts.REUSABLE_MERGE_LOG_TAG} 仅非代码文档变更（净代码未变且与上游无代码交叉），复用历史测试结果 #{reuseDecision.ReusedRunId}（预设：{task.VerifyPreset}），跳过重复验证。");
                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.CheckingReuse, $"仅非代码文档变更，复用历史测试结果 {reuseDecision.ReusedRunId}", reusedVerifiedRunId: reuseDecision.ReusedRunId);
                return (null, false);
            }
            else
            {
                string shortTree = taskTreeHash[..Math.Min(12, taskTreeHash.Length)];
                logBuilder.AppendLine($"{GitConsts.REUSABLE_MERGE_LOG_TAG} 任务分支代码树 {shortTree} 已通过托管测试 #{reuseDecision.ReusedRunId}（预设：{task.VerifyPreset}），且变基到 {baseRef} 无代码文件冲突，跳过重复验证。");
                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.CheckingReuse, $"命中已验证结果 {reuseDecision.ReusedRunId}，跳过重跑", reusedVerifiedRunId: reuseDecision.ReusedRunId);
                return (null, !isSkipOrDocsOnlyPreset);
            }
        }

        _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.WaitingVerifySlot, $"申请验证槽位（共 {verifyCommands.Count} 步）");

        async Task<MergeExecutionResult?> RunVerifyCommandsAsync(
            CancellationToken ct,
            Action<int, int, string>? reportProgress)
        {
            SmartTestExpansionResult expandResult = await SmartTestStepExpander.ExpandDetailedAsync(
                verifyCommands,
                mergeWorktreePath,
                _config,
                _processRunner,
                ct,
                _runtimeController?.EffectiveTestMaxCpuCores,
                historicalSuiteDurationsMs: _testProfiler?.GetHistoricalSuiteMedians()).ConfigureAwait(false);
            List<ExpandedVerifyStep> expandedSteps = expandResult.Steps;
            BoardProjectConfig effectiveConfig = expandResult.EffectiveConfig;

            foreach (TestDiagnosticItem diag in expandResult.Diagnostics)
            {
                logBuilder.AppendLine($"[Diagnostic:{diag.Code}] {diag.Title} - {diag.Message}");
            }

            string? activeVerifyRunId = _testSlotCoordinator?.GetActiveMergeVerifyRunId(task.Id);
            string reportRoot = Path.Combine(
                effectiveConfig.ResolveTestReportsRootPath(),
                string.IsNullOrWhiteSpace(activeVerifyRunId) ? $"merge-{task.Id}-{DateTimeOffset.UtcNow:yyyyMMddHHmmssfff}" : activeVerifyRunId);
            bool profilingEnabled = effectiveConfig.EnableTestProfiling && (effectiveConfig.SmartTest?.Profiling?.Enabled ?? true);
            List<TestRunStepResult> collectedSteps = [];
            Stopwatch mergeVerifySw = Stopwatch.StartNew();

            _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.Verifying, $"执行合并验证（共 {expandedSteps.Count} 步）", verifyRunId: activeVerifyRunId);

            VerifyBatchRunOutcome outcome = await VerifyStepBatchRunner.RunAsync(new VerifyBatchRunRequest
            {
                Steps = expandedSteps,
                StartStepIndex = 0,
                WorkingDirectory = mergeWorktreePath,
                Config = effectiveConfig,
                EffectiveTestMaxCpuCores = _runtimeController?.EffectiveTestMaxCpuCores,
                ResolveDynamicResourceBudget = _testSlotCoordinator is not null
                    ? () => _testSlotCoordinator.ResolveDynamicResourceBudget(task.Id, isMergeVerify: true)
                    : null,
                ProcessRunner = _processRunner,
                CancellationToken = ct,
                FailFastInBatch = effectiveConfig.VerifyFailFastInBatch,
                OutputSnippetMaxLength = GitConsts.MAX_LOG_SNIPPET_LENGTH,
                ReportTempRootDirectory = reportRoot,
                EnableTestReportCollection = profilingEnabled,
                ExtraReportGlobs = effectiveConfig.SmartTest?.Profiling?.ExtraReportGlobs,
                OnBatchStarting = (activeNumbers, display) =>
                {
                    int completedSoFar = activeNumbers.Count > 0 ? activeNumbers[0] - 1 : 0;
                    reportProgress?.Invoke(completedSoFar, expandedSteps.Count, display);
                },
                AppendLogLine = line => logBuilder.AppendLine(line),
                OnStepCommitted = (stepResult, _) =>
                {
                    collectedSteps.Add(stepResult);
                    _testSlotCoordinator?.RecordExternalVerifyStepResult(task.Id, stepResult);
                },
                OnBatchCompleted = (completed, total, display) =>
                {
                    reportProgress?.Invoke(completed, total, display);
                }
            }).ConfigureAwait(false);

            mergeVerifySw.Stop();
            bool isFullSuiteRun = expandResult.IsFullSuiteRun ||
                (!expandResult.ContainsSmartToken &&
                 TestCoverageDropGuard.IsImplicitFullSuitePreset(task.VerifyPreset, verifyCommands));
            long? preRunFullBaseline = isFullSuiteRun ? _testProfiler?.GetFullSuiteBaselineCases() : null;
            CoverageDropEvaluation dropEval = await TestCoverageDropGuard.EvaluateAsync(
                _processRunner,
                effectiveConfig,
                expandedSteps,
                collectedSteps,
                isFullSuiteRun,
                profilingEnabled,
                outcome.Succeeded,
                preRunFullBaseline,
                mergeWorktreePath,
                task,
                vcsProvider: null,
                cancellationToken).ConfigureAwait(false);

            List<TestDiagnosticItem> effectiveDiagnostics = [.. expandResult.Diagnostics];
            if (dropEval.Tripped && dropEval.Diagnostic is not null)
            {
                effectiveDiagnostics.Add(dropEval.Diagnostic);
                logBuilder.AppendLine($"[Diagnostic:{dropEval.Diagnostic.Code}] {dropEval.Diagnostic.Title} - {dropEval.Diagnostic.Message}");
            }

            if (_testProfiler is not null && profilingEnabled && collectedSteps.Count > 0)
            {
                int defaultCores = _runtimeController?.EffectiveTestMaxCpuCores is > 0
                    ? _runtimeController.EffectiveTestMaxCpuCores
                    : Math.Max(1, CpuTopologyHelper.GetSystemTopology().Count);
                TestRunProfileSummary profile = _testProfiler.RecordRunResults(new TestRunProfileInput
                {
                    RunId = string.IsNullOrWhiteSpace(activeVerifyRunId) ? $"merge-{task.Id}-{DateTimeOffset.UtcNow:yyyyMMddHHmmssfff}" : activeVerifyRunId,
                    TaskId = task.Id,
                    VerifyPreset = task.VerifyPreset,
                    IsFullSuiteRun = isFullSuiteRun && !dropEval.Tripped,
                    ExcludedFromBaseline = dropEval.Tripped,
                    TotalWallDurationMs = mergeVerifySw.ElapsedMilliseconds,
                    DefaultAllocatedCores = defaultCores,
                    Steps = collectedSteps,
                    StepLabelRules = effectiveConfig.StepLabelRules,
                    ProfilingConfig = effectiveConfig.SmartTest?.Profiling,
                    InitialDiagnostics = effectiveDiagnostics
                });
                _testSlotCoordinator?.RecordExternalVerifyProfileAndDiagnostics(task.Id, profile.Diagnostics, profile);
            }
            else if (effectiveDiagnostics.Count > 0)
            {
                _testSlotCoordinator?.RecordExternalVerifyProfileAndDiagnostics(task.Id, effectiveDiagnostics, profile: null);
            }

            if (dropEval.Tripped)
            {
                return Fail(Enum_MergeFailureKind.VerifyFailed, $"合并前验证失败：{dropEval.FailureMessage}", logBuilder.ToString(), baseHeadHash);
            }

            if (!outcome.Succeeded)
            {
                return Fail(Enum_MergeFailureKind.VerifyFailed, $"合并前验证失败：{outcome.FailureMessage}", logBuilder.ToString(), baseHeadHash);
            }

            return null;
        }

        MergeExecutionResult? runFailure = _testSlotCoordinator is not null
            ? await _testSlotCoordinator.RunWithMergeVerifySlotAsync(
                task.Id,
                task.Title,
                task.VerifyPreset,
                (ct, reportProgress) => RunVerifyCommandsAsync(ct, reportProgress),
                cancellationToken).ConfigureAwait(false)
            : await RunVerifyCommandsAsync(cancellationToken, null).ConfigureAwait(false);
        return (runFailure, runFailure is null && !isSkipOrDocsOnlyPreset);
    }

    public Task<TaskCommitInspection> InspectTaskCommitsAsync(
        TaskItem task,
        int maxCommits,
        bool includeDiffStat,
        CancellationToken cancellationToken)
    {
        return _commitInspector.InspectAsync(task, maxCommits, includeDiffStat, cancellationToken);
    }

    public Task<IReadOnlySet<string>?> GetTaskChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
    {
        return GitTaskChangedPathsCollector.CollectAsync(_processRunner, _config, task, cancellationToken);
    }

    public async Task<string> VerifyBranchReadyForDeliveryAsync(TaskItem task, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(task.BranchName) || string.IsNullOrWhiteSpace(task.WorktreePath))
        {
            throw new InvalidOperationException("工单尚未绑定有效分支或 Worktree，无法执行分支交付。");
        }

        if (Directory.Exists(task.WorktreePath))
        {
            CommandExecutionResult statusResult = await RunGitAsync(["status", "--porcelain"], task.WorktreePath, cancellationToken).ConfigureAwait(false);
            if (!statusResult.Succeeded)
            {
                throw new InvalidOperationException($"检查工作区状态失败：{statusResult.CombinedOutput}");
            }
            string effectiveStatus = _inPlaceManager.HasManifest(task.Id)
                ? _inPlaceManager.FilterPorcelainLines(task.Id, statusResult.StandardOutput)
                : statusResult.StandardOutput;
            if (!string.IsNullOrWhiteSpace(effectiveStatus))
            {
                throw new InvalidOperationException("任务 Worktree 存在未提交的改动，请先完成 git commit 再交付分支。");
            }
        }

        string branchHead = await RequireGitOutputAsync(["rev-parse", task.BranchName], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
        string baseHash;
        if (!string.IsNullOrWhiteSpace(task.BaselineCommitHash))
        {
            baseHash = task.BaselineCommitHash.Trim();
        }
        else
        {
            string effectiveBaseBranch = ResolveEffectiveBaseBranch(task.BaseBranchOverride);
            baseHash = await RequireGitOutputAsync(["rev-parse", effectiveBaseBranch], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
        }
        if (string.Equals(branchHead, baseHash, StringComparison.OrdinalIgnoreCase))
        {
            throw new InvalidOperationException("任务分支相对基线分支没有任何新提交，不能标记交付完成。");
        }

        return branchHead;
    }

    public async Task<IReadOnlyList<OrphanWorktreeInfo>> ListOrphanWorktreesAsync(
        IReadOnlyDictionary<long, TaskItem> taskById,
        CancellationToken cancellationToken)
    {
        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            return await _poolManager.ListOrphanWorktreesAsync(taskById, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            _gitMutationLock.Release();
        }
    }

    public Task<int> CleanupOrphanWorktreesAsync(
        IReadOnlyList<OrphanWorktreeInfo> targets,
        bool deleteBranches,
        CancellationToken cancellationToken)
        => CleanupOrphanWorktreesAsync(targets, deleteBranches, taskById: null, cancellationToken);

    public async Task<int> CleanupOrphanWorktreesAsync(
        IReadOnlyList<OrphanWorktreeInfo> targets,
        bool deleteBranches,
        IReadOnlyDictionary<long, TaskItem>? taskById,
        CancellationToken cancellationToken)
    {
        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            return await _poolManager.CleanupOrphanWorktreesAsync(targets, deleteBranches, taskById, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            _gitMutationLock.Release();
        }
    }

    public async Task<IReadOnlyList<string>> ListOrphanTaskBranchesAsync(
        IReadOnlyDictionary<long, TaskItem> taskById,
        CancellationToken cancellationToken)
    {
        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            return await _poolManager.ListOrphanTaskBranchesAsync(taskById, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            _gitMutationLock.Release();
        }
    }

    public async Task<int> CleanupOrphanTaskBranchesAsync(
        IReadOnlyDictionary<long, TaskItem> taskById,
        CancellationToken cancellationToken)
    {
        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            return await _poolManager.CleanupOrphanTaskBranchesAsync(taskById, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            _gitMutationLock.Release();
        }
    }

    public async Task<bool> DeleteTaskBranchIfNotCheckedOutAsync(
        string branchName,
        CancellationToken cancellationToken)
    {
        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            return await _poolManager.DeleteTaskBranchIfNotCheckedOutAsync(branchName, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            _gitMutationLock.Release();
        }
    }

    /// <summary>
    /// 抛弃主仓库所有本地改动，强制将本地主干分支快进/重置到远端最新提交。
    /// </summary>
    public async Task<FastForwardMainResult> ForceFastForwardLocalMainAsync(
        bool cleanUntracked,
        CancellationToken cancellationToken)
    {
        string baseBranch = _config.BaseBranch;
        string remoteName = _config.RemoteName;
        if (string.IsNullOrWhiteSpace(remoteName))
        {
            return new FastForwardMainResult
            {
                Succeeded = false,
                BaseBranch = baseBranch,
                RemoteName = remoteName,
                Message = "当前项目未配置远端仓库名称（RemoteName），无法快进到远端。"
            };
        }

        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            if (_inPlaceManager.HasActiveInPlaceHolder(out long inPlaceHolderTaskId))
            {
                return new FastForwardMainResult
                {
                    Succeeded = false,
                    BaseBranch = baseBranch,
                    RemoteName = remoteName,
                    Message = $"当前 Git 仓库正被工单 #{inPlaceHolderTaskId} 以原地局部备份模式（InPlaceBackup）占用，禁止强制重置/快进本地 {baseBranch}。"
                };
            }

            InPlaceReadLeaseRegistry? readLeaseRegistry = _inPlaceReadLeaseRegistry ?? _boardService?.InPlaceReadLeaseRegistry;
            if (readLeaseRegistry?.HasActiveReaders == true)
            {
                return new FastForwardMainResult
                {
                    Succeeded = false,
                    BaseBranch = baseBranch,
                    RemoteName = remoteName,
                    Message = $"当前仓库存在活跃只读委派租约（{readLeaseRegistry.ActiveReaderCount} 个），禁止强制重置/快进本地 {baseBranch}。"
                };
            }

            if ((_config.WorkspaceIsolationMode == Enum_WorkspaceIsolationMode.InPlaceBackup ||
                 _runtimeController?.UsesInPlaceWorkspace == true) &&
                _boardService is not null &&
                _boardService.HasActiveInPlaceContention(excludeTaskId: null, out long boardHolderTaskId, out bool blockedByReadLease))
            {
                string contentionMsg = blockedByReadLease
                    ? $"当前仓库存在活跃只读委派租约，禁止强制重置/快进本地 {baseBranch}。"
                    : $"当前原地工作区正被工单 #{boardHolderTaskId} 占用，禁止强制重置/快进本地 {baseBranch}。";
                return new FastForwardMainResult
                {
                    Succeeded = false,
                    BaseBranch = baseBranch,
                    RemoteName = remoteName,
                    Message = contentionMsg
                };
            }

            CommandExecutionResult remoteCheck = await RunGitAsync(
                ["remote", "get-url", remoteName],
                _config.RepositoryRoot,
                cancellationToken).ConfigureAwait(false);
            if (!remoteCheck.Succeeded)
            {
                return new FastForwardMainResult
                {
                    Succeeded = false,
                    BaseBranch = baseBranch,
                    RemoteName = remoteName,
                    Message = $"找不到远端 {remoteName}：{TrimSnippet(remoteCheck.CombinedOutput)}"
                };
            }

            CommandExecutionResult fetchResult = await RunGitAsync(
                ["fetch", remoteName, baseBranch],
                _config.RepositoryRoot,
                cancellationToken).ConfigureAwait(false);
            if (!fetchResult.Succeeded)
            {
                return new FastForwardMainResult
                {
                    Succeeded = false,
                    BaseBranch = baseBranch,
                    RemoteName = remoteName,
                    Message = $"拉取远端 {remoteName}/{baseBranch} 失败：{TrimSnippet(fetchResult.CombinedOutput)}"
                };
            }

            CommandExecutionResult prevHeadResult = await RunGitAsync(
                ["rev-parse", "HEAD"],
                _config.RepositoryRoot,
                cancellationToken).ConfigureAwait(false);
            string? previousHash = prevHeadResult.Succeeded ? prevHeadResult.StandardOutput.Trim() : null;

            string remoteRef = $"refs/remotes/{remoteName}/{baseBranch}";
            CommandExecutionResult remoteHeadResult = await RunGitAsync(
                ["rev-parse", remoteRef],
                _config.RepositoryRoot,
                cancellationToken).ConfigureAwait(false);
            if (!remoteHeadResult.Succeeded || string.IsNullOrWhiteSpace(remoteHeadResult.StandardOutput))
            {
                return new FastForwardMainResult
                {
                    Succeeded = false,
                    BaseBranch = baseBranch,
                    RemoteName = remoteName,
                    PreviousCommitHash = previousHash,
                    Message = $"无法解析远端分支 {remoteName}/{baseBranch} 的最新提交：{TrimSnippet(remoteHeadResult.CombinedOutput)}"
                };
            }

            string targetHash = remoteHeadResult.StandardOutput.Trim();
            string currentBranch = await GetCurrentBranchNameAsync(_config.RepositoryRoot, cancellationToken).ConfigureAwait(false);

            CommandExecutionResult resetResult;
            if (string.Equals(currentBranch, baseBranch, StringComparison.Ordinal))
            {
                resetResult = await RunGitAsync(
                    ["reset", "--hard", targetHash],
                    _config.RepositoryRoot,
                    cancellationToken).ConfigureAwait(false);
            }
            else
            {
                // 先清掉当前工作区暂存/已跟踪改动，避免切换分支时被拒绝。
                await RunGitAsync(["reset", "--hard"], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
                resetResult = await RunGitAsync(
                    ["checkout", "-B", baseBranch, targetHash],
                    _config.RepositoryRoot,
                    cancellationToken).ConfigureAwait(false);
            }

            if (!resetResult.Succeeded)
            {
                return new FastForwardMainResult
                {
                    Succeeded = false,
                    BaseBranch = baseBranch,
                    RemoteName = remoteName,
                    PreviousCommitHash = previousHash,
                    Message = $"强制重置本地 {baseBranch} 失败：{TrimSnippet(resetResult.CombinedOutput)}"
                };
            }

            bool cleaned = false;
            if (cleanUntracked)
            {
                CommandExecutionResult cleanResult = await RunGitAsync(
                    ["clean", "-fd"],
                    _config.RepositoryRoot,
                    cancellationToken).ConfigureAwait(false);
                if (!cleanResult.Succeeded)
                {
                    return new FastForwardMainResult
                    {
                        Succeeded = false,
                        BaseBranch = baseBranch,
                        RemoteName = remoteName,
                        PreviousCommitHash = previousHash,
                        NewCommitHash = targetHash,
                        Message = $"已重置本地 {baseBranch} 到 {ShortHash(targetHash)}，但清理未跟踪文件失败：{TrimSnippet(cleanResult.CombinedOutput)}"
                    };
                }

                cleaned = true;
            }

            string shortPrev = string.IsNullOrWhiteSpace(previousHash) ? "未知" : ShortHash(previousHash);
            string shortNew = ShortHash(targetHash);
            string commitText = string.Equals(previousHash, targetHash, StringComparison.OrdinalIgnoreCase)
                ? $"已重置并保持在 {shortNew}"
                : $"{shortPrev} → {shortNew}";
            string cleanSuffix = cleaned ? "，并清理了未跟踪文件" : string.Empty;

            return new FastForwardMainResult
            {
                Succeeded = true,
                BaseBranch = baseBranch,
                RemoteName = remoteName,
                PreviousCommitHash = previousHash,
                NewCommitHash = targetHash,
                CleanedUntracked = cleaned,
                Message = $"已抛弃本地改动并将 {baseBranch} 快进至 {remoteName}/{baseBranch}（{commitText}）{cleanSuffix}。"
            };
        }
        finally
        {
            _gitMutationLock.Release();
        }
    }

    private async Task<Dictionary<string, VcsFileEntry>> CollectDiffFileEntriesAsync(
        string workingDirectory,
        string fromRef,
        string toRef,
        CancellationToken cancellationToken)
    {
        (_, Dictionary<string, VcsFileEntry> entries) = await GitCommittedDiffCollector.CollectDiffFileEntriesAsync(
            _processRunner,
            workingDirectory,
            $"{fromRef}..{toRef}",
            fallbackWorkingDirectory: workingDirectory,
            cancellationToken,
            ProcessTimeoutHelper.Resolve(_config.GitCommandTimeoutSeconds)).ConfigureAwait(false);
        return entries;
    }

    private async Task<IReadOnlySet<string>> CollectChangedPathSetAsync(
        string workingDirectory,
        string? fromRef,
        string? toRef,
        CancellationToken cancellationToken)
    {
        HashSet<string> paths = new(StringComparer.OrdinalIgnoreCase);
        if (string.IsNullOrWhiteSpace(fromRef) || string.IsNullOrWhiteSpace(toRef) ||
            string.Equals(fromRef, toRef, StringComparison.OrdinalIgnoreCase))
        {
            return paths;
        }

        CommandExecutionResult diffRes = await RunGitAsync(
            ["-c", "core.quotepath=false", "diff", "--name-only", $"{fromRef}..{toRef}"],
            workingDirectory,
            cancellationToken).ConfigureAwait(false);
        if (!diffRes.Succeeded || string.IsNullOrWhiteSpace(diffRes.StandardOutput))
        {
            return paths;
        }

        foreach (string line in diffRes.StandardOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            string norm = ScopePathMatcher.NormalizePath(line);
            if (!string.IsNullOrWhiteSpace(norm))
            {
                paths.Add(norm);
            }
        }

        return paths;
    }

    private async Task<MergeExecutionResult> RebaseVerifyAndMergeInPlaceAsync(
        TaskItem task,
        string? expectedSubmittedTreeHash,
        Func<VcsPreCommitGuardContext, Task<string?>>? prePushGuard,
        string targetBranch,
        bool isCrossBranch,
        CancellationToken cancellationToken)
    {
        if (isCrossBranch)
        {
            return Fail(
                Enum_MergeFailureKind.WorkspaceInvalid,
                $"[WORKFLOW_VCS_BRANCH_UNSUPPORTED] Git 原地备份模式（InPlaceBackup）不支持跨分支合入到 '{targetBranch}'，请切换为 Git Worktree 隔离模式。",
                string.Empty);
        }

        StringBuilder logBuilder = new();
        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);

        MergeExecutionResult? workspaceInvalid = await ValidateTaskWorkspaceCleanAsync(task, logBuilder, cancellationToken).ConfigureAwait(false);
        if (workspaceInvalid is not null)
        {
            return workspaceInvalid;
        }

        await _mergeWorktreeLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            string baseRef;
            bool hasRemote;
            string taskHeadHash;
            string taskTreeHash;
            string baseHeadHash;
            string? forkPointHash = task.BaselineCommitHash;

            await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
            try
            {
                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.FetchingBase, $"同步基线分支 {targetBranch}");
                BaseRefResolution baseResolution = await ResolveBaseRefAsync(targetBranch, cancellationToken).ConfigureAwait(false);
                if (!baseResolution.Succeeded)
                {
                    if (!string.IsNullOrWhiteSpace(baseResolution.FetchOutput))
                    {
                        logBuilder.AppendLine($"[FetchBase] {baseResolution.FetchOutput}");
                    }
                    return Fail(
                        baseResolution.IsTransientNetworkFailure
                            ? Enum_MergeFailureKind.TransientNetworkFailed
                            : Enum_MergeFailureKind.InternalError,
                        baseResolution.FailureReason ?? $"拉取远端 {_config.RemoteName}/{targetBranch} 失败。",
                        logBuilder.ToString());
                }
                baseRef = baseResolution.BaseRef;
                hasRemote = baseResolution.HasRemote;
                logBuilder.AppendLine($"[原地合并基线] {baseRef}（远端：{(hasRemote ? _config.RemoteName : "无")}）");

                taskHeadHash = await RequireGitOutputAsync(["rev-parse", task.BranchName!], repoRoot, cancellationToken).ConfigureAwait(false);
                taskTreeHash = await RequireGitOutputAsync(["rev-parse", $"{task.BranchName}^{{tree}}"], repoRoot, cancellationToken).ConfigureAwait(false);
                baseHeadHash = await RequireGitOutputAsync(["rev-parse", baseRef], repoRoot, cancellationToken).ConfigureAwait(false);
                if (string.Equals(taskHeadHash, baseHeadHash, StringComparison.OrdinalIgnoreCase))
                {
                    return Fail(Enum_MergeFailureKind.WorkspaceInvalid, "任务分支相对主分支没有任何新提交。", logBuilder.ToString(), baseHeadHash);
                }

                if (!string.IsNullOrWhiteSpace(expectedSubmittedTreeHash) &&
                    !string.Equals(taskTreeHash, expectedSubmittedTreeHash.Trim(), StringComparison.OrdinalIgnoreCase))
                {
                    return Fail(
                        Enum_MergeFailureKind.DeliveryVerificationFailed,
                        $"工单 #{task.Id} 在交卷后分支出现未校验的新提交（交卷树 {ShortHash(expectedSubmittedTreeHash)}，当前 {ShortHash(taskTreeHash)}），请重新交卷验证。",
                        logBuilder.ToString(),
                        baseHeadHash);
                }

                CommandExecutionResult mergeBaseRes = await RunGitAsync(
                    ["merge-base", taskHeadHash, baseHeadHash],
                    repoRoot,
                    cancellationToken).ConfigureAwait(false);
                if (mergeBaseRes.Succeeded && !string.IsNullOrWhiteSpace(mergeBaseRes.StandardOutput))
                {
                    forkPointHash = mergeBaseRes.StandardOutput.Trim();
                }

                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.Rebasing, $"原地变基到 {baseRef}");
                string currentBranch = await GetCurrentBranchNameAsync(repoRoot, cancellationToken).ConfigureAwait(false);
                if (!string.Equals(currentBranch, task.BranchName, StringComparison.Ordinal))
                {
                    await WorktreeGitCommandHelper.RequireGitAsync(
                        _processRunner,
                        ["checkout", "--force", task.BranchName!],
                        repoRoot,
                        cancellationToken,
                        ProcessTimeoutHelper.Resolve(_config.GitCommandTimeoutSeconds)).ConfigureAwait(false);
                }
            }
            finally
            {
                _gitMutationLock.Release();
            }

            RebasePushPipelineOutcome pipelineOutcome = await ExecuteRebaseVerifyPushPipelineAsync(
                new RebasePushPipelineOptions
                {
                    Task = task,
                    WorkingDirectory = repoRoot,
                    UpstreamDiffDirectory = repoRoot,
                    TargetBranch = targetBranch,
                    BaseRef = baseRef,
                    HasRemote = hasRemote,
                    IsCrossBranch = false,
                    TaskHeadHash = taskHeadHash,
                    TaskTreeHash = taskTreeHash,
                    InitialBaseHeadHash = baseHeadHash,
                    ForkPointHash = forkPointHash,
                    RunVerifyStep = true,
                    CollectDeliveredFilesAlways = true,
                    ReportProgressStages = true,
                    ResetWorkingDirectoryOnFailure = true,
                    UseInPlaceMode = true,
                    MarkInPlaceDeliveredOnSuccess = true,
                    RebaseLogLabel = "InPlace Rebase",
                    PushLogLabel = "Push",
                    GuardLogLabel = "PrePushGuard",
                    RebaseConflictVerb = "原地变基到",
                    RetryRebaseActionLabel = "自动拉取并原地重变基",
                    PushFailureVerb = "推送到远端",
                    PushRejectedExhaustedSuffix = "失败。",
                    LocalFastForwardFailureVerb = "本地",
                    PreCommitGuard = prePushGuard,
                    LogBuilder = logBuilder
                },
                cancellationToken).ConfigureAwait(false);

            if (!pipelineOutcome.Succeeded)
            {
                return pipelineOutcome.DirectVerifyFailure
                    ?? Fail(
                        pipelineOutcome.FailureKind,
                        pipelineOutcome.FailureReason ?? "原地合并流程失败。",
                        logBuilder.ToString(),
                        pipelineOutcome.BaseHeadHash);
            }

            return new MergeExecutionResult
            {
                Succeeded = true,
                MergedCommitHash = pipelineOutcome.MergedCommitHash,
                MergedTreeHash = pipelineOutcome.MergedTreeHash,
                BaseHeadHash = pipelineOutcome.BaseHeadHash,
                OutputLog = TrimSnippet(logBuilder.ToString()),
                PushedToRemote = pipelineOutcome.PushedToRemote,
                LocalBaseBranchUpdated = pipelineOutcome.LocalBaseBranchUpdated,
                LocalBaseBranchSyncMessage = pipelineOutcome.LocalBaseBranchSyncMessage,
                DeliveredFiles = pipelineOutcome.DeliveredFiles,
                AutoMergedFiles = pipelineOutcome.AutoMergedFiles
            };
        }
        finally
        {
            _mergeWorktreeLock.Release();
        }
    }

    private async Task<(bool Updated, string Message)> TryFastForwardLocalBaseBranchInPlaceAsync(
        string targetBranch,
        string mergedCommitHash,
        StringBuilder logBuilder,
        CancellationToken cancellationToken)
    {
        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        string shortHash = mergedCommitHash[..Math.Min(12, mergedCommitHash.Length)];
        string localRef = $"refs/heads/{targetBranch}";

        CommandExecutionResult localHeadResult = await RunGitAsync(
            ["rev-parse", "--verify", "--quiet", localRef],
            repoRoot,
            cancellationToken).ConfigureAwait(false);
        if (localHeadResult.Succeeded)
        {
            CommandExecutionResult ancestorCheck = await RunGitAsync(
                ["merge-base", "--is-ancestor", localRef, mergedCommitHash],
                repoRoot,
                cancellationToken).ConfigureAwait(false);
            if (!ancestorCheck.Succeeded)
            {
                string divergedMsg = $"本地 {targetBranch} 存在未同步的分叉提交，无法执行快进合并。";
                logBuilder.AppendLine($"[原地本地分支] {divergedMsg}");
                return (false, divergedMsg);
            }
        }

        CommandExecutionResult checkoutRes = await RunGitAsync(
            ["checkout", "-B", targetBranch, mergedCommitHash],
            repoRoot,
            cancellationToken).ConfigureAwait(false);
        if (checkoutRes.Succeeded)
        {
            string msg = $"已原地快进本地 {targetBranch} -> {shortHash}";
            logBuilder.AppendLine($"[原地本地分支] {msg}");
            return (true, msg);
        }

        string failMsg = $"原地切换并快进 {targetBranch} 失败：{TrimSnippet(checkoutRes.CombinedOutput)}";
        logBuilder.AppendLine($"[原地本地分支] {failMsg}");
        return (false, failMsg);
    }

    private string ResolveEffectiveBaseBranch(string? branchOverride)
    {
        string raw = string.IsNullOrWhiteSpace(branchOverride) ? _config.BaseBranch : branchOverride.Trim();
        if (!VcsBranchRefValidator.IsValidBranchName(raw, out string? error))
        {
            throw new ArgumentException($"目标分支名非法：{error}", nameof(branchOverride));
        }

        return raw;
    }

    private async Task<string?> ResolveForkPointHashAsync(
        TaskItem task,
        string taskHeadHash,
        string taskForkBranch,
        string targetBaseHeadHash,
        bool isCrossBranch,
        CancellationToken cancellationToken)
    {
        if (isCrossBranch)
        {
            if (!string.IsNullOrWhiteSpace(task.BaselineCommitHash))
            {
                string candidate = task.BaselineCommitHash.Trim();
                CommandExecutionResult ancestorCheck = await RunGitAsync(
                    ["merge-base", "--is-ancestor", candidate, taskHeadHash],
                    _config.RepositoryRoot,
                    cancellationToken).ConfigureAwait(false);
                if (ancestorCheck.Succeeded)
                {
                    return candidate;
                }
            }

            string? forkRef = await GitTaskChangedPathsCollector
                .ResolveLocalBaseRefAsync(_processRunner, _config, taskForkBranch, cancellationToken)
                .ConfigureAwait(false);
            if (!string.IsNullOrWhiteSpace(forkRef))
            {
                CommandExecutionResult forkMergeBase = await RunGitAsync(
                    ["merge-base", taskHeadHash, forkRef],
                    _config.RepositoryRoot,
                    cancellationToken).ConfigureAwait(false);
                if (forkMergeBase.Succeeded && !string.IsNullOrWhiteSpace(forkMergeBase.StandardOutput))
                {
                    return forkMergeBase.StandardOutput.Trim();
                }
            }
        }

        CommandExecutionResult mergeBaseRes = await RunGitAsync(
            ["merge-base", taskHeadHash, targetBaseHeadHash],
            _config.RepositoryRoot,
            cancellationToken).ConfigureAwait(false);
        if (mergeBaseRes.Succeeded && !string.IsNullOrWhiteSpace(mergeBaseRes.StandardOutput))
        {
            return mergeBaseRes.StandardOutput.Trim();
        }

        return task.BaselineCommitHash;
    }

    private static string ShortHash(string hash) => hash.Length <= 8 ? hash : hash[..8];

    private Task<BaseRefResolution> ResolveBaseRefAsync(CancellationToken cancellationToken)
    {
        return ResolveBaseRefAsync(targetBranchOverride: null, cancellationToken);
    }

    private async Task<BaseRefResolution> ResolveBaseRefAsync(string? targetBranchOverride, CancellationToken cancellationToken)
    {
        string targetBranch = ResolveEffectiveBaseBranch(targetBranchOverride);
        if (_config.AutoPush && !string.IsNullOrWhiteSpace(_config.RemoteName))
        {
            CommandExecutionResult remoteCheck = await RunGitAsync(
                ["remote", "get-url", _config.RemoteName],
                _config.RepositoryRoot,
                cancellationToken).ConfigureAwait(false);

            if (remoteCheck.Succeeded)
            {
                int maxFetchRetries = Math.Min(ResolveMaxTransientPushRetries(), MAX_REMOTE_FETCH_ATTEMPTS - 1);
                CommandExecutionResult? lastFetchResult = null;
                bool isTransientFetchFailure = false;
                int attemptsExecuted = 0;
                for (int attempt = 0; ; attempt++)
                {
                    attemptsExecuted = attempt + 1;
                    lastFetchResult = await RunGitAsync(
                        ["fetch", _config.RemoteName, targetBranch],
                        _config.RepositoryRoot,
                        cancellationToken).ConfigureAwait(false);

                    if (lastFetchResult.Succeeded)
                    {
                        return new BaseRefResolution(
                            Succeeded: true,
                            BaseRef: $"{_config.RemoteName}/{targetBranch}",
                            HasRemote: true);
                    }

                    isTransientFetchFailure = TransientGitNetworkClassifier.IsTransientNetworkFailure(lastFetchResult);
                    if (!isTransientFetchFailure || attempt >= maxFetchRetries)
                    {
                        break;
                    }

                    TimeSpan delay = RemoteFetchRetryDelays[Math.Min(attempt, RemoteFetchRetryDelays.Length - 1)];
                    await TransientNetworkRetryDelayAsync(delay, cancellationToken).ConfigureAwait(false);
                }

                string fetchOutput = TrimSnippet(lastFetchResult?.CombinedOutput ?? string.Empty);
                string detailSuffix = string.IsNullOrWhiteSpace(fetchOutput) ? string.Empty : $"：{fetchOutput}";
                string attemptText = attemptsExecuted > 1 ? $"（共尝试 {attemptsExecuted} 次，拒绝静默降级到本地 {targetBranch} 以避免分叉）" : $"（拒绝静默降级到本地 {targetBranch} 以避免分叉）";
                return new BaseRefResolution(
                    Succeeded: false,
                    BaseRef: $"{_config.RemoteName}/{targetBranch}",
                    HasRemote: true,
                    FailureReason: $"拉取远端 {_config.RemoteName}/{targetBranch} 失败{attemptText}{detailSuffix}",
                    FetchOutput: fetchOutput,
                    IsTransientNetworkFailure: isTransientFetchFailure);
            }
        }

        return new BaseRefResolution(Succeeded: true, BaseRef: targetBranch, HasRemote: false);
    }

    private readonly record struct BaseRefResolution(
        bool Succeeded,
        string BaseRef,
        bool HasRemote,
        string? FailureReason = null,
        string? FetchOutput = null,
        bool IsTransientNetworkFailure = false);

    private async Task<(bool Updated, string Message)> TryFastForwardLocalBaseBranchAsync(
        string targetBranch,
        string mergedCommitHash,
        StringBuilder logBuilder,
        CancellationToken cancellationToken)
    {
        string shortHash = mergedCommitHash[..Math.Min(12, mergedCommitHash.Length)];
        string localRef = $"refs/heads/{targetBranch}";

        CommandExecutionResult localHeadResult = await RunGitAsync(
            ["rev-parse", localRef],
            _config.RepositoryRoot,
            cancellationToken).ConfigureAwait(false);
        if (localHeadResult.Succeeded &&
            string.Equals(localHeadResult.StandardOutput.Trim(), mergedCommitHash, StringComparison.OrdinalIgnoreCase))
        {
            string alreadyMsg = $"本地 {targetBranch} 已处于最新提交 {shortHash}";
            logBuilder.AppendLine($"[本地分支] {alreadyMsg}");
            return (true, alreadyMsg);
        }

        if (localHeadResult.Succeeded)
        {
            CommandExecutionResult ancestorCheck = await RunGitAsync(
                ["merge-base", "--is-ancestor", localRef, mergedCommitHash],
                _config.RepositoryRoot,
                cancellationToken).ConfigureAwait(false);
            if (!ancestorCheck.Succeeded)
            {
                string divergedMsg = $"本地 {targetBranch} 存在未同步的分叉提交，无法执行快进合并，已保留主工作区不动。";
                logBuilder.AppendLine($"[本地分支] {divergedMsg}");
                return (false, divergedMsg);
            }
        }

        string currentMainRepoBranch = await GetCurrentBranchNameAsync(_config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
        if (!string.Equals(currentMainRepoBranch, targetBranch, StringComparison.Ordinal))
        {
            CommandExecutionResult updateResult = await RunGitAsync(
                ["update-ref", localRef, mergedCommitHash],
                _config.RepositoryRoot,
                cancellationToken).ConfigureAwait(false);
            if (updateResult.Succeeded)
            {
                string updatedMsg = $"已自动快进更新本地 {localRef} -> {shortHash}";
                logBuilder.AppendLine($"[本地分支] {updatedMsg}");
                return (true, updatedMsg);
            }

            string updateFailMsg = $"快进更新 {localRef} 失败：{TrimSnippet(updateResult.CombinedOutput)}";
            logBuilder.AppendLine($"[本地分支] {updateFailMsg}");
            return (false, updateFailMsg);
        }

        (bool hasTrackedChanges, string? trackedCheckError) = await HasTrackedUncommittedChangesAsync(
            _config.RepositoryRoot,
            cancellationToken).ConfigureAwait(false);
        if (!string.IsNullOrWhiteSpace(trackedCheckError))
        {
            string checkFailMsg = $"检查主工作区状态失败，已保留主工作区不动：{trackedCheckError}";
            logBuilder.AppendLine($"[本地分支] {checkFailMsg}");
            return (false, checkFailMsg);
        }

        if (hasTrackedChanges)
        {
            string dirtyMsg = $"主工作区正停留在 {targetBranch} 且存在已跟踪文件的未提交改动，已保留主工作区不动。";
            logBuilder.AppendLine($"[本地分支] {dirtyMsg}");
            return (false, dirtyMsg);
        }

        // 仅忽略无关的未跟踪文件；若未跟踪文件与新提交重名冲突，git merge --ff-only 会安全拒绝而不会覆盖。
        CommandExecutionResult ffResult = await RunGitAsync(
            ["merge", "--ff-only", mergedCommitHash],
            _config.RepositoryRoot,
            cancellationToken).ConfigureAwait(false);
        if (ffResult.Succeeded)
        {
            string ffMsg = $"已自动快进合并本地 {targetBranch} -> {shortHash}";
            logBuilder.AppendLine($"[本地分支] {ffMsg}");
            return (true, ffMsg);
        }

        string ffFailMsg = $"自动快进本地 {targetBranch} 失败（已保留主工作区不动）：{TrimSnippet(ffResult.CombinedOutput)}";
        logBuilder.AppendLine($"[本地分支] {ffFailMsg}");
        return (false, ffFailMsg);
    }

    private async Task<(bool HasChanges, string? ErrorMessage)> HasTrackedUncommittedChangesAsync(
        string repoDir,
        CancellationToken cancellationToken)
    {
        CommandExecutionResult statusResult = await RunGitAsync(
            ["status", "--porcelain", "--untracked-files=no"],
            repoDir,
            cancellationToken).ConfigureAwait(false);
        if (!statusResult.Succeeded)
        {
            return (true, TrimSnippet(statusResult.CombinedOutput));
        }

        return (!string.IsNullOrWhiteSpace(statusResult.StandardOutput), null);
    }

    private async Task<string> GetCurrentBranchNameAsync(string repoDir, CancellationToken cancellationToken)
    {
        CommandExecutionResult result = await RunGitAsync(
            ["rev-parse", "--abbrev-ref", "HEAD"],
            repoDir,
            cancellationToken).ConfigureAwait(false);
        return result.Succeeded ? result.StandardOutput.Trim() : string.Empty;
    }

    private async Task<string> RequireGitOutputAsync(IReadOnlyList<string> arguments, string workingDir, CancellationToken cancellationToken)
    {
        CommandExecutionResult result = await RunGitAsync(arguments, workingDir, cancellationToken).ConfigureAwait(false);
        if (!result.Succeeded)
        {
            throw new InvalidOperationException($"Git 命令执行失败（git {string.Join(' ', arguments)}）：{result.CombinedOutput}");
        }

        return result.StandardOutput.Trim();
    }

    private Task<CommandExecutionResult> RunGitAsync(IReadOnlyList<string> arguments, string workingDir, CancellationToken cancellationToken)
    {
        return _processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            arguments,
            workingDir,
            ProcessTimeoutHelper.Resolve(_config.GitCommandTimeoutSeconds),
            GitWorkspaceHookGuard.InternalGitExecutionOptions,
            cancellationToken);
    }

    private static bool IsNonFastForwardPushFailure(string output)
    {
        if (string.IsNullOrWhiteSpace(output))
        {
            return false;
        }

        foreach (string marker in GitConsts.NON_FAST_FORWARD_PUSH_MARKERS)
        {
            if (output.Contains(marker, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return false;
    }

    private static MergeExecutionResult Fail(
        Enum_MergeFailureKind failureKind,
        string reason,
        string outputLog,
        string? baseHeadHash = null)
    {
        return new MergeExecutionResult
        {
            Succeeded = false,
            FailureKind = failureKind,
            BaseHeadHash = baseHeadHash,
            FailureReason = reason,
            OutputLog = TrimSnippet(outputLog)
        };
    }

    private async Task<RebasePushPipelineOutcome> ExecuteRebaseVerifyPushPipelineAsync(
        RebasePushPipelineOptions options,
        CancellationToken cancellationToken)
    {
        string baseHeadHash = options.InitialBaseHeadHash;
        string mergedCommitHash = options.TaskHeadHash;
        string mergedTreeHash = options.TaskTreeHash;
        Dictionary<string, VcsFileEntry> deliveredFiles = new(StringComparer.OrdinalIgnoreCase);
        List<string> autoMergedFiles = [];
        bool pushedToRemote = false;

        async Task ResetWorkingDirectoryIfNeededAsync()
        {
            if (options.ResetWorkingDirectoryOnFailure)
            {
                await RunGitAsync(["reset", "--hard", options.TaskHeadHash], options.WorkingDirectory, CancellationToken.None).ConfigureAwait(false);
            }
        }

        for (int autoRebaseAttempt = 0; ; autoRebaseAttempt++)
        {
            IReadOnlyList<string> rebaseArgs = options.IsCrossBranch && !string.IsNullOrWhiteSpace(options.ForkPointHash)
                ? ["rebase", "--onto", baseHeadHash, options.ForkPointHash]
                : ["rebase", baseHeadHash];
            CommandExecutionResult rebaseResult = await RunGitAsync(
                rebaseArgs,
                options.WorkingDirectory,
                cancellationToken).ConfigureAwait(false);
            options.LogBuilder.AppendLine($"[{options.RebaseLogLabel}{(options.IsCrossBranch ? " --onto" : string.Empty)}] exit={rebaseResult.ExitCode}");
            if (!string.IsNullOrWhiteSpace(rebaseResult.CombinedOutput))
            {
                options.LogBuilder.AppendLine(rebaseResult.CombinedOutput);
            }

            if (!rebaseResult.Succeeded)
            {
                await CaptureGitRebaseConflictDiagnosticsAsync(options.WorkingDirectory, options.LogBuilder, cancellationToken).ConfigureAwait(false);
                CancellationToken abortCt = options.UseInPlaceMode ? CancellationToken.None : cancellationToken;
                await RunGitAsync(["rebase", "--abort"], options.WorkingDirectory, abortCt).ConfigureAwait(false);
                return RebasePushPipelineOutcome.Failed(
                    Enum_MergeFailureKind.RebaseConflict,
                    "REBASE_CONFLICT",
                    $"将分支 {options.Task.BranchName} {options.RebaseConflictVerb} {options.BaseRef} 时发生冲突。",
                    baseHeadHash);
            }

            bool mergeVerificationPassed = false;
            if (options.RunVerifyStep)
            {
                (MergeExecutionResult? verifyFailure, bool verifiedCode) = await VerifyOrReuseMergedResultAsync(
                    options.Task,
                    options.WorkingDirectory,
                    options.BaseRef,
                    options.TaskTreeHash,
                    baseHeadHash,
                    options.LogBuilder,
                    cancellationToken).ConfigureAwait(false);
                if (verifyFailure is not null)
                {
                    await ResetWorkingDirectoryIfNeededAsync().ConfigureAwait(false);
                    return RebasePushPipelineOutcome.FromDirectVerifyFailure(verifyFailure, baseHeadHash);
                }

                mergeVerificationPassed = verifiedCode;
            }

            mergedCommitHash = await RequireGitOutputAsync(
                ["rev-parse", WorktreePoolConsts.DETACHED_HEAD_MARKER],
                options.WorkingDirectory,
                cancellationToken).ConfigureAwait(false);
            mergedTreeHash = await RequireGitOutputAsync(
                ["rev-parse", "HEAD^{tree}"],
                options.WorkingDirectory,
                cancellationToken).ConfigureAwait(false);

            if (options.CollectDeliveredFilesAlways || options.PreCommitGuard is not null)
            {
                deliveredFiles = await CollectDiffFileEntriesAsync(
                    options.WorkingDirectory,
                    baseHeadHash,
                    "HEAD",
                    cancellationToken).ConfigureAwait(false);
            }

            if (options.PreCommitGuard is not null)
            {
                IReadOnlySet<string> upstreamChanged = await CollectChangedPathSetAsync(
                    options.UpstreamDiffDirectory,
                    options.ForkPointHash,
                    baseHeadHash,
                    cancellationToken).ConfigureAwait(false);
                VcsPreCommitGuardContext guardCtx = new()
                {
                    TaskId = options.Task.Id,
                    CandidateFiles = deliveredFiles,
                    UpstreamChangedPaths = upstreamChanged,
                    IsGitRebase = true,
                    CandidateWorkspacePath = options.WorkingDirectory,
                    BaselineRefOverride = baseHeadHash,
                    MergeVerificationPassed = mergeVerificationPassed
                };
                string? guardError = await options.PreCommitGuard(guardCtx).ConfigureAwait(false);
                if (!string.IsNullOrWhiteSpace(guardError))
                {
                    options.LogBuilder.AppendLine($"[{options.GuardLogLabel}] 拦截：{guardError}");
                    await ResetWorkingDirectoryIfNeededAsync().ConfigureAwait(false);
                    return RebasePushPipelineOutcome.Failed(
                        Enum_MergeFailureKind.DeliveryVerificationFailed,
                        "PRE_COMMIT_GUARD_REJECTED",
                        guardError,
                        baseHeadHash,
                        mergedCommitHash,
                        mergedTreeHash);
                }

                autoMergedFiles = [.. guardCtx.AutoMergedFiles];
            }

            if (options.ReportProgressStages)
            {
                _mergeProgressObserver?.ReportStage(
                    options.Task.Id,
                    Enum_MergeStage.PushingAndFastForwarding,
                    options.HasRemote && _config.AutoPush
                        ? $"推送到 {_config.RemoteName}/{options.TargetBranch}"
                        : $"快进本地 {options.TargetBranch}");
            }

            if (!(options.HasRemote && _config.AutoPush))
            {
                break;
            }

            // 严格前向推送（严禁 --force / --force-with-lease 强推共享目标分支）；
            // 遇瞬时网络故障时在 ResetWorkingDirectoryIfNeededAsync 之前原地退避重试（独立于 autoRebaseAttempt，保留已变基验证树）。
            int maxTransientPushRetries = ResolveMaxTransientPushRetries();
            CommandExecutionResult pushResult = null!;
            bool transientNetworkExhausted = false;
            for (int transientAttempt = 0; ; transientAttempt++)
            {
                pushResult = await RunGitAsync(
                    ["push", _config.RemoteName, $"HEAD:refs/heads/{options.TargetBranch}"],
                    options.WorkingDirectory,
                    cancellationToken).ConfigureAwait(false);
                string attemptLabel = transientAttempt == 0
                    ? options.PushLogLabel
                    : $"{options.PushLogLabel} retry={transientAttempt}/{maxTransientPushRetries}";
                options.LogBuilder.AppendLine($"[{attemptLabel}] exit={pushResult.ExitCode}");
                if (!string.IsNullOrWhiteSpace(pushResult.CombinedOutput))
                {
                    options.LogBuilder.AppendLine(pushResult.CombinedOutput);
                }

                if (pushResult.Succeeded)
                {
                    pushedToRemote = true;
                    break;
                }

                if (IsNonFastForwardPushFailure(pushResult.CombinedOutput))
                {
                    break;
                }

                if (TransientGitNetworkClassifier.IsTransientNetworkFailure(pushResult))
                {
                    if (transientAttempt < maxTransientPushRetries)
                    {
                        int nextTransientRetry = transientAttempt + 1;
                        TimeSpan transientDelay = TransientGitNetworkClassifier.ComputeBackoffDelay(nextTransientRetry);
                        options.LogBuilder.AppendLine(
                            $"[TransientPushRetry] 远端推送遇瞬时网络故障，保留已变基验证树，退避 {(int)transientDelay.TotalMilliseconds}ms 后执行第 {nextTransientRetry}/{maxTransientPushRetries} 次重试。");
                        await TransientNetworkRetryDelayAsync(transientDelay, cancellationToken).ConfigureAwait(false);
                        continue;
                    }

                    transientNetworkExhausted = true;
                }

                break;
            }

            if (pushedToRemote)
            {
                break;
            }

            if (transientNetworkExhausted)
            {
                await ResetWorkingDirectoryIfNeededAsync().ConfigureAwait(false);
                return RebasePushPipelineOutcome.Failed(
                    Enum_MergeFailureKind.TransientNetworkFailed,
                    "TRANSIENT_NETWORK_FAILED",
                    $"{options.PushFailureVerb} {_config.RemoteName}/{options.TargetBranch} 遇瞬时网络故障（已重试 {maxTransientPushRetries} 次仍失败，代码变更本身无问题，待网络恢复后重试合入即可）：{TrimSnippet(pushResult.CombinedOutput)}",
                    baseHeadHash,
                    mergedCommitHash,
                    mergedTreeHash);
            }

            bool isNonFastForward = IsNonFastForwardPushFailure(pushResult.CombinedOutput);
            if (!isNonFastForward)
            {
                await ResetWorkingDirectoryIfNeededAsync().ConfigureAwait(false);
                return RebasePushPipelineOutcome.Failed(
                    Enum_MergeFailureKind.InternalError,
                    "PUSH_FAILED",
                    $"{options.PushFailureVerb} {_config.RemoteName}/{options.TargetBranch} 失败。",
                    baseHeadHash,
                    mergedCommitHash,
                    mergedTreeHash);
            }

            int maxPushRetries = ResolveMaxAutoRebaseOnPushRejected();
            if (autoRebaseAttempt >= maxPushRetries)
            {
                await ResetWorkingDirectoryIfNeededAsync().ConfigureAwait(false);
                return RebasePushPipelineOutcome.Failed(
                    Enum_MergeFailureKind.PushRejected,
                    "PUSH_REJECTED",
                    $"{options.PushFailureVerb} {_config.RemoteName}/{options.TargetBranch} {options.PushRejectedExhaustedSuffix}",
                    baseHeadHash,
                    mergedCommitHash,
                    mergedTreeHash);
            }

            int nextAttempt = autoRebaseAttempt + 1;
            TimeSpan backoffDelay = ComputePushRejectedBackoffDelay(nextAttempt);
            options.LogBuilder.AppendLine(
                $"[AutoRebaseOnPushRejected] 远端拒绝推送，退避 {(int)backoffDelay.TotalMilliseconds}ms 后执行第 {nextAttempt}/{maxPushRetries} 次{options.RetryRebaseActionLabel}。");
            await PushRejectedDelayAsync(backoffDelay, cancellationToken).ConfigureAwait(false);

            string? refreshedBaseHead = options.UseInPlaceMode
                ? await TryRefreshRemoteBaseInPlaceAsync(
                    options.Task,
                    options.WorkingDirectory,
                    options.TargetBranch,
                    options.TaskHeadHash,
                    baseHeadHash,
                    nextAttempt,
                    maxPushRetries,
                    options.LogBuilder,
                    cancellationToken).ConfigureAwait(false)
                : await TryRefreshRemoteBaseAndPrepareWorktreeAsync(
                    options.Task,
                    options.TargetBranch,
                    options.TaskHeadHash,
                    baseHeadHash,
                    nextAttempt,
                    maxPushRetries,
                    options.LogBuilder,
                    cancellationToken).ConfigureAwait(false);

            if (string.IsNullOrWhiteSpace(refreshedBaseHead))
            {
                await ResetWorkingDirectoryIfNeededAsync().ConfigureAwait(false);
                return RebasePushPipelineOutcome.Failed(
                    Enum_MergeFailureKind.PushRejected,
                    "PUSH_REJECTED",
                    $"{options.PushFailureVerb} {_config.RemoteName}/{options.TargetBranch} 失败。",
                    baseHeadHash,
                    mergedCommitHash,
                    mergedTreeHash);
            }

            baseHeadHash = refreshedBaseHead;
        }

        bool localBaseBranchUpdated;
        string localSyncMessage;
        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            if (pushedToRemote)
            {
                string remoteTrackingRef = $"refs/remotes/{_config.RemoteName}/{options.TargetBranch}";
                CommandExecutionResult casResult = await RunGitAsync(
                    ["update-ref", remoteTrackingRef, mergedCommitHash, baseHeadHash],
                    options.UpstreamDiffDirectory,
                    cancellationToken).ConfigureAwait(false);
                if (!casResult.Succeeded)
                {
                    await RunGitAsync(
                        ["fetch", _config.RemoteName, options.TargetBranch],
                        options.UpstreamDiffDirectory,
                        cancellationToken).ConfigureAwait(false);
                }
            }

            (localBaseBranchUpdated, localSyncMessage) = options.UseInPlaceMode
                ? await TryFastForwardLocalBaseBranchInPlaceAsync(
                    options.TargetBranch,
                    mergedCommitHash,
                    options.LogBuilder,
                    cancellationToken).ConfigureAwait(false)
                : await TryFastForwardLocalBaseBranchAsync(
                    options.TargetBranch,
                    mergedCommitHash,
                    options.LogBuilder,
                    cancellationToken).ConfigureAwait(false);

            if (!pushedToRemote && !localBaseBranchUpdated)
            {
                await ResetWorkingDirectoryIfNeededAsync().ConfigureAwait(false);
                return RebasePushPipelineOutcome.Failed(
                    Enum_MergeFailureKind.InternalError,
                    "LOCAL_FAST_FORWARD_FAILED",
                    $"当前为本地合入模式，未能将{options.LocalFastForwardFailureVerb} {options.TargetBranch} 快进更新：{localSyncMessage}",
                    baseHeadHash,
                    mergedCommitHash,
                    mergedTreeHash);
            }

            if (options.MarkInPlaceDeliveredOnSuccess)
            {
                _inPlaceManager.MarkDelivered(options.Task.Id, deliveredFiles.Keys);
            }
        }
        finally
        {
            _gitMutationLock.Release();
        }

        return new RebasePushPipelineOutcome
        {
            Succeeded = true,
            MergedCommitHash = mergedCommitHash,
            MergedTreeHash = mergedTreeHash,
            BaseHeadHash = baseHeadHash,
            PushedToRemote = pushedToRemote,
            LocalBaseBranchUpdated = localBaseBranchUpdated,
            LocalBaseBranchSyncMessage = localSyncMessage,
            DeliveredFiles = deliveredFiles,
            AutoMergedFiles = autoMergedFiles
        };
    }

    private async Task<string?> TryRefreshRemoteBaseInPlaceAsync(
        TaskItem task,
        string repoRoot,
        string targetBranch,
        string taskHeadHash,
        string previousBaseHeadHash,
        int nextAttempt,
        int maxPushRetries,
        StringBuilder logBuilder,
        CancellationToken cancellationToken)
    {
        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            _mergeProgressObserver?.ReportStage(
                task.Id,
                Enum_MergeStage.FetchingBase,
                $"远端目标分支 {targetBranch} 已推进，自动拉取并原地重变基（第 {nextAttempt}/{maxPushRetries} 次）");
            BaseRefResolution refreshedResolution = await ResolveBaseRefAsync(targetBranch, cancellationToken).ConfigureAwait(false);
            if (!refreshedResolution.Succeeded)
            {
                logBuilder.AppendLine($"[AutoRebaseOnPushRejected] {refreshedResolution.FailureReason}");
                return null;
            }

            string latestBaseHeadHash = await RequireGitOutputAsync(["rev-parse", refreshedResolution.BaseRef], repoRoot, cancellationToken).ConfigureAwait(false);
            if (string.Equals(latestBaseHeadHash, previousBaseHeadHash, StringComparison.OrdinalIgnoreCase))
            {
                return null;
            }

            await RunGitAsync(["reset", "--hard", taskHeadHash], repoRoot, cancellationToken).ConfigureAwait(false);
            logBuilder.AppendLine($"[AutoRebaseOnPushRejected] 远端基线推进至 {ShortHash(latestBaseHeadHash)}，原地重变基。");
            return latestBaseHeadHash;
        }
        finally
        {
            _gitMutationLock.Release();
        }
    }

    private sealed class RebasePushPipelineOptions
    {
        public required TaskItem Task { get; init; }
        public required string WorkingDirectory { get; init; }
        public required string UpstreamDiffDirectory { get; init; }
        public required string TargetBranch { get; init; }
        public required string BaseRef { get; init; }
        public required bool HasRemote { get; init; }
        public required bool IsCrossBranch { get; init; }
        public required string TaskHeadHash { get; init; }
        public required string TaskTreeHash { get; init; }
        public required string InitialBaseHeadHash { get; init; }
        public string? ForkPointHash { get; init; }
        public required bool RunVerifyStep { get; init; }
        public required bool CollectDeliveredFilesAlways { get; init; }
        public required bool ReportProgressStages { get; init; }
        public required bool ResetWorkingDirectoryOnFailure { get; init; }
        public required bool UseInPlaceMode { get; init; }
        public required bool MarkInPlaceDeliveredOnSuccess { get; init; }
        public required string RebaseLogLabel { get; init; }
        public required string PushLogLabel { get; init; }
        public required string GuardLogLabel { get; init; }
        public required string RebaseConflictVerb { get; init; }
        public required string RetryRebaseActionLabel { get; init; }
        public required string PushFailureVerb { get; init; }
        public required string PushRejectedExhaustedSuffix { get; init; }
        public required string LocalFastForwardFailureVerb { get; init; }
        public Func<VcsPreCommitGuardContext, Task<string?>>? PreCommitGuard { get; init; }
        public required StringBuilder LogBuilder { get; init; }
    }

    private sealed class RebasePushPipelineOutcome
    {
        public bool Succeeded { get; init; }
        public Enum_MergeFailureKind FailureKind { get; init; }
        public string FailureCode { get; init; } = string.Empty;
        public string? FailureReason { get; init; }
        public MergeExecutionResult? DirectVerifyFailure { get; init; }
        public string? MergedCommitHash { get; init; }
        public string? MergedTreeHash { get; init; }
        public string BaseHeadHash { get; init; } = string.Empty;
        public bool PushedToRemote { get; init; }
        public bool LocalBaseBranchUpdated { get; init; }
        public string LocalBaseBranchSyncMessage { get; init; } = string.Empty;
        public Dictionary<string, VcsFileEntry> DeliveredFiles { get; init; } = new(StringComparer.OrdinalIgnoreCase);
        public List<string> AutoMergedFiles { get; init; } = [];

        public static RebasePushPipelineOutcome Failed(
            Enum_MergeFailureKind kind,
            string failureCode,
            string reason,
            string baseHeadHash,
            string? mergedCommitHash = null,
            string? mergedTreeHash = null) => new()
        {
            Succeeded = false,
            FailureKind = kind,
            FailureCode = failureCode,
            FailureReason = reason,
            BaseHeadHash = baseHeadHash,
            MergedCommitHash = mergedCommitHash,
            MergedTreeHash = mergedTreeHash
        };

        public static RebasePushPipelineOutcome FromDirectVerifyFailure(
            MergeExecutionResult verifyFailure,
            string baseHeadHash) => new()
        {
            Succeeded = false,
            FailureKind = verifyFailure.FailureKind,
            FailureCode = "VERIFY_FAILED",
            FailureReason = verifyFailure.FailureReason,
            DirectVerifyFailure = verifyFailure,
            BaseHeadHash = baseHeadHash
        };
    }

    private static string TrimSnippet(string text)
    {
        if (string.IsNullOrEmpty(text) || text.Length <= GitConsts.MAX_LOG_SNIPPET_LENGTH)
        {
            return text;
        }

        return text[^GitConsts.MAX_LOG_SNIPPET_LENGTH..];
    }
}
