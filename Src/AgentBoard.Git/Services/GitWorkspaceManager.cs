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

public sealed class GitWorkspaceManager : IGitWorkspaceManager
{
    private const int MAX_AUTO_REBASE_ON_PUSH_REJECTED = 2;
    private const int MAX_REMOTE_FETCH_ATTEMPTS = 3;
    private static readonly TimeSpan[] RemoteFetchRetryDelays =
    [
        TimeSpan.FromMilliseconds(500),
        TimeSpan.FromSeconds(1)
    ];

    private readonly BoardProjectConfig _config;
    private readonly IProcessRunner _processRunner;
    private readonly GitCommitInspector _commitInspector;
    private readonly ITestSlotCoordinator? _testSlotCoordinator;
    private readonly BoardRuntimeController? _runtimeController;
    private readonly IMergeProgressObserver? _mergeProgressObserver;
    private readonly TestProfilerService? _testProfiler;
    private readonly WorktreeArtifactSanitizer _sanitizer;
    private readonly WorktreePoolManager _poolManager;
    private readonly GitInPlaceWorkspaceManager _inPlaceManager;
    private readonly SemaphoreSlim _gitMutationLock = new(1, 1);

    public GitWorkspaceManager(
        BoardProjectConfig config,
        IProcessRunner processRunner,
        ITestSlotCoordinator? testSlotCoordinator = null,
        BoardRuntimeController? runtimeController = null,
        IMergeProgressObserver? mergeProgressObserver = null,
        TaskBoardService? boardService = null,
        Func<IReadOnlyCollection<string>>? occupiedWorktreePathsProvider = null,
        TestProfilerService? testProfiler = null)
    {
        _config = config;
        _processRunner = processRunner;
        _testSlotCoordinator = testSlotCoordinator;
        _runtimeController = runtimeController;
        _mergeProgressObserver = mergeProgressObserver;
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

    public async Task<WorktreeLease> CreateInPlaceTaskWorktreeAsync(long taskId, CancellationToken cancellationToken)
    {
        string branchName = $"{BoardCoreConsts.TASK_BRANCH_PREFIX}{taskId}";
        WorktreeLease lease;

        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            BaseRefResolution baseResolution = await ResolveBaseRefAsync(cancellationToken).ConfigureAwait(false);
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

    public async Task<WorktreeLease> CreateTaskWorktreeAsync(long taskId, CancellationToken cancellationToken)
    {
        string branchName = $"{BoardCoreConsts.TASK_BRANCH_PREFIX}{taskId}";
        string worktreePath;
        string baseCommitHash;

        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            BaseRefResolution baseResolution = await ResolveBaseRefAsync(cancellationToken).ConfigureAwait(false);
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
                await _inPlaceManager.ReleaseAsync(
                    taskId,
                    branchName,
                    deleteBranch,
                    treatAsDelivered,
                    cancellationToken).ConfigureAwait(false);
                return;
            }

            await _poolManager.ReleaseTaskWorktreeAsync(
                taskId,
                branchName,
                worktreePath,
                deleteBranch,
                cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            _gitMutationLock.Release();
        }
    }

    public Task<MergeExecutionResult> RebaseVerifyAndMergeAsync(TaskItem task, CancellationToken cancellationToken)
    {
        return RebaseVerifyAndMergeAsync(task, expectedSubmittedTreeHash: null, prePushGuard: null, cancellationToken);
    }

    public async Task<MergeExecutionResult> RebaseVerifyAndMergeAsync(
        TaskItem task,
        string? expectedSubmittedTreeHash,
        Func<VcsPreCommitGuardContext, Task<string?>>? prePushGuard,
        CancellationToken cancellationToken)
    {
        if (_inPlaceManager.HasManifest(task.Id) ||
            RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot))
        {
            return await RebaseVerifyAndMergeInPlaceAsync(
                task,
                expectedSubmittedTreeHash,
                prePushGuard,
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
                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.FetchingBase, $"同步基线分支 {_config.BaseBranch}");
                BaseRefResolution baseResolution = await ResolveBaseRefAsync(cancellationToken).ConfigureAwait(false);
                if (!baseResolution.Succeeded)
                {
                    if (!string.IsNullOrWhiteSpace(baseResolution.FetchOutput))
                    {
                        logBuilder.AppendLine($"[FetchBase] {baseResolution.FetchOutput}");
                    }
                    return Fail(
                        Enum_MergeFailureKind.InternalError,
                        baseResolution.FailureReason ?? $"拉取远端 {_config.RemoteName}/{_config.BaseBranch} 失败。",
                        logBuilder.ToString());
                }
                baseRef = baseResolution.BaseRef;
                hasRemote = baseResolution.HasRemote;
                logBuilder.AppendLine($"[合并基线] {baseRef}（远端：{(hasRemote ? _config.RemoteName : "无")}）");

                taskHeadHash = await RequireGitOutputAsync(["rev-parse", task.BranchName!], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
                taskTreeHash = await RequireGitOutputAsync(["rev-parse", $"{task.BranchName}^{{tree}}"], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
                baseHeadHash = await RequireGitOutputAsync(["rev-parse", baseRef], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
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
                    _config.RepositoryRoot,
                    cancellationToken).ConfigureAwait(false);
                if (mergeBaseRes.Succeeded && !string.IsNullOrWhiteSpace(mergeBaseRes.StandardOutput))
                {
                    forkPointHash = mergeBaseRes.StandardOutput.Trim();
                }

                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.Rebasing, $"变基到 {baseRef}");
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
            bool pushedToRemote = false;
            for (int autoRebaseAttempt = 0; ; autoRebaseAttempt++)
            {
                CommandExecutionResult rebaseResult = await RunGitAsync(
                    ["rebase", baseHeadHash],
                    mergeWorktreePath,
                    cancellationToken).ConfigureAwait(false);
                logBuilder.AppendLine($"[Rebase] exit={rebaseResult.ExitCode}");
                if (!string.IsNullOrWhiteSpace(rebaseResult.CombinedOutput))
                {
                    logBuilder.AppendLine(rebaseResult.CombinedOutput);
                }

                if (!rebaseResult.Succeeded)
                {
                    await RunGitAsync(["rebase", "--abort"], mergeWorktreePath, cancellationToken).ConfigureAwait(false);
                    return Fail(Enum_MergeFailureKind.RebaseConflict, $"将分支 {task.BranchName} 变基到 {baseRef} 时发生冲突。", logBuilder.ToString(), baseHeadHash);
                }

                MergeExecutionResult? verifyFailure = await VerifyOrReuseMergedResultAsync(
                    task,
                    mergeWorktreePath,
                    baseRef,
                    taskTreeHash,
                    baseHeadHash,
                    logBuilder,
                    cancellationToken).ConfigureAwait(false);
                if (verifyFailure is not null)
                {
                    return verifyFailure;
                }

                mergedCommitHash = await RequireGitOutputAsync(["rev-parse", WorktreePoolConsts.DETACHED_HEAD_MARKER], mergeWorktreePath, cancellationToken).ConfigureAwait(false);
                mergedTreeHash = await RequireGitOutputAsync(["rev-parse", "HEAD^{tree}"], mergeWorktreePath, cancellationToken).ConfigureAwait(false);
                deliveredFiles = await CollectDiffFileEntriesAsync(mergeWorktreePath, baseHeadHash, "HEAD", cancellationToken).ConfigureAwait(false);

                if (prePushGuard is not null)
                {
                    IReadOnlySet<string> upstreamChanged = await CollectChangedPathSetAsync(
                        _config.RepositoryRoot,
                        forkPointHash,
                        baseHeadHash,
                        cancellationToken).ConfigureAwait(false);
                    VcsPreCommitGuardContext guardCtx = new()
                    {
                        TaskId = task.Id,
                        CandidateFiles = deliveredFiles,
                        UpstreamChangedPaths = upstreamChanged,
                        IsGitRebase = true
                    };
                    string? guardError = await prePushGuard(guardCtx).ConfigureAwait(false);
                    if (!string.IsNullOrWhiteSpace(guardError))
                    {
                        logBuilder.AppendLine($"[PrePushGuard] 拦截：{guardError}");
                        return Fail(Enum_MergeFailureKind.DeliveryVerificationFailed, guardError, logBuilder.ToString(), baseHeadHash);
                    }
                    autoMergedFiles = [.. guardCtx.AutoMergedFiles];
                }

                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.PushingAndFastForwarding, hasRemote && _config.AutoPush ? $"推送到 {_config.RemoteName}/{_config.BaseBranch}" : $"快进本地 {_config.BaseBranch}");

                if (!(hasRemote && _config.AutoPush))
                {
                    break;
                }

                CommandExecutionResult pushResult = await RunGitAsync(
                    ["push", _config.RemoteName, $"HEAD:refs/heads/{_config.BaseBranch}"],
                    mergeWorktreePath,
                    cancellationToken).ConfigureAwait(false);

                logBuilder.AppendLine($"[Push] exit={pushResult.ExitCode}");
                if (!string.IsNullOrWhiteSpace(pushResult.CombinedOutput))
                {
                    logBuilder.AppendLine(pushResult.CombinedOutput);
                }

                if (pushResult.Succeeded)
                {
                    pushedToRemote = true;
                    break;
                }

                bool isNonFastForward = IsNonFastForwardPushFailure(pushResult.CombinedOutput);
                if (!isNonFastForward)
                {
                    return Fail(Enum_MergeFailureKind.InternalError, $"推送到远端 {_config.RemoteName}/{_config.BaseBranch} 失败。", logBuilder.ToString(), baseHeadHash);
                }

                if (autoRebaseAttempt >= MAX_AUTO_REBASE_ON_PUSH_REJECTED)
                {
                    return Fail(Enum_MergeFailureKind.PushRejected, $"推送到远端 {_config.RemoteName}/{_config.BaseBranch} 失败。", logBuilder.ToString(), baseHeadHash);
                }

                string? refreshedBaseHead = await TryRefreshRemoteBaseAndPrepareWorktreeAsync(
                    task,
                    taskHeadHash,
                    baseHeadHash,
                    autoRebaseAttempt + 1,
                    logBuilder,
                    cancellationToken).ConfigureAwait(false);
                if (string.IsNullOrWhiteSpace(refreshedBaseHead))
                {
                    return Fail(Enum_MergeFailureKind.PushRejected, $"推送到远端 {_config.RemoteName}/{_config.BaseBranch} 失败。", logBuilder.ToString(), baseHeadHash);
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
                    string remoteTrackingRef = $"refs/remotes/{_config.RemoteName}/{_config.BaseBranch}";
                    CommandExecutionResult casResult = await RunGitAsync(
                        ["update-ref", remoteTrackingRef, mergedCommitHash, baseHeadHash],
                        _config.RepositoryRoot,
                        cancellationToken).ConfigureAwait(false);
                    if (!casResult.Succeeded)
                    {
                        await RunGitAsync(["fetch", _config.RemoteName, _config.BaseBranch], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
                    }
                }

                (localBaseBranchUpdated, localSyncMessage) = await TryFastForwardLocalBaseBranchAsync(
                    mergedCommitHash,
                    logBuilder,
                    cancellationToken).ConfigureAwait(false);
                if (!pushedToRemote && !localBaseBranchUpdated)
                {
                    return Fail(
                        Enum_MergeFailureKind.InternalError,
                        $"当前为本地合入模式，未能将本地 {_config.BaseBranch} 快进更新：{localSyncMessage}",
                        logBuilder.ToString(),
                        baseHeadHash);
                }
            }
            finally
            {
                _gitMutationLock.Release();
            }

            mergeSucceeded = true;
            return new MergeExecutionResult
            {
                Succeeded = true,
                MergedCommitHash = mergedCommitHash,
                MergedTreeHash = mergedTreeHash,
                BaseHeadHash = baseHeadHash,
                OutputLog = TrimSnippet(logBuilder.ToString()),
                PushedToRemote = pushedToRemote,
                LocalBaseBranchUpdated = localBaseBranchUpdated,
                LocalBaseBranchSyncMessage = localSyncMessage,
                DeliveredFiles = deliveredFiles,
                AutoMergedFiles = autoMergedFiles
            };
        }
        finally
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
        string taskHeadHash,
        string previousBaseHeadHash,
        int attemptNumber,
        StringBuilder logBuilder,
        CancellationToken cancellationToken)
    {
        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            _mergeProgressObserver?.ReportStage(
                task.Id,
                Enum_MergeStage.FetchingBase,
                $"远端主干已推进，自动拉取并重变基（第 {attemptNumber}/{MAX_AUTO_REBASE_ON_PUSH_REJECTED} 次）");

            BaseRefResolution refreshedResolution = await ResolveBaseRefAsync(cancellationToken).ConfigureAwait(false);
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
            logBuilder.AppendLine($"[AutoRebaseOnPushRejected] 远端基线已推进至 {shortHead}，队列内自动重变基（第 {attemptNumber}/{MAX_AUTO_REBASE_ON_PUSH_REJECTED} 次）。");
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

    private async Task<MergeExecutionResult?> VerifyOrReuseMergedResultAsync(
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
            return null;
        }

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
            }
            else
            {
                string shortTree = taskTreeHash[..Math.Min(12, taskTreeHash.Length)];
                logBuilder.AppendLine($"{GitConsts.REUSABLE_MERGE_LOG_TAG} 任务分支代码树 {shortTree} 已通过托管测试 #{reuseDecision.ReusedRunId}（预设：{task.VerifyPreset}），且变基到 {baseRef} 无代码文件冲突，跳过重复验证。");
                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.CheckingReuse, $"命中已验证结果 {reuseDecision.ReusedRunId}，跳过重跑", reusedVerifiedRunId: reuseDecision.ReusedRunId);
            }

            return null;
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

        return _testSlotCoordinator is not null
            ? await _testSlotCoordinator.RunWithMergeVerifySlotAsync(
                task.Id,
                task.Title,
                task.VerifyPreset,
                (ct, reportProgress) => RunVerifyCommandsAsync(ct, reportProgress),
                cancellationToken).ConfigureAwait(false)
            : await RunVerifyCommandsAsync(cancellationToken, null).ConfigureAwait(false);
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
        string baseHash = await RequireGitOutputAsync(["rev-parse", _config.BaseBranch], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
        if (string.Equals(branchHead, baseHash, StringComparison.OrdinalIgnoreCase))
        {
            throw new InvalidOperationException("任务分支相对主分支没有任何新提交，不能标记交付完成。");
        }

        return branchHead;
    }

    public Task<IReadOnlyList<OrphanWorktreeInfo>> ListOrphanWorktreesAsync(
        IReadOnlyDictionary<long, TaskItem> taskById,
        CancellationToken cancellationToken)
    {
        return _poolManager.ListOrphanWorktreesAsync(taskById, cancellationToken);
    }

    public async Task<int> CleanupOrphanWorktreesAsync(
        IReadOnlyList<OrphanWorktreeInfo> targets,
        bool deleteBranches,
        CancellationToken cancellationToken)
    {
        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            return await _poolManager.CleanupOrphanWorktreesAsync(targets, deleteBranches, cancellationToken).ConfigureAwait(false);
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
        CancellationToken cancellationToken)
    {
        StringBuilder logBuilder = new();
        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);

        MergeExecutionResult? workspaceInvalid = await ValidateTaskWorkspaceCleanAsync(task, logBuilder, cancellationToken).ConfigureAwait(false);
        if (workspaceInvalid is not null)
        {
            return workspaceInvalid;
        }

        string baseRef;
        bool hasRemote;
        string taskHeadHash;
        string taskTreeHash;
        string baseHeadHash;
        string? forkPointHash = task.BaselineCommitHash;

        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.FetchingBase, $"同步基线分支 {_config.BaseBranch}");
            BaseRefResolution baseResolution = await ResolveBaseRefAsync(cancellationToken).ConfigureAwait(false);
            if (!baseResolution.Succeeded)
            {
                if (!string.IsNullOrWhiteSpace(baseResolution.FetchOutput))
                {
                    logBuilder.AppendLine($"[FetchBase] {baseResolution.FetchOutput}");
                }
                return Fail(
                    Enum_MergeFailureKind.InternalError,
                    baseResolution.FailureReason ?? $"拉取远端 {_config.RemoteName}/{_config.BaseBranch} 失败。",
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

        string mergedCommitHash = taskHeadHash;
        string mergedTreeHash = taskTreeHash;
        Dictionary<string, VcsFileEntry> deliveredFiles = new(StringComparer.OrdinalIgnoreCase);
        List<string> autoMergedFiles = [];
        bool pushedToRemote = false;

        for (int autoRebaseAttempt = 0; ; autoRebaseAttempt++)
        {
            CommandExecutionResult rebaseResult = await RunGitAsync(
                ["rebase", baseHeadHash],
                repoRoot,
                cancellationToken).ConfigureAwait(false);
            logBuilder.AppendLine($"[InPlace Rebase] exit={rebaseResult.ExitCode}");
            if (!string.IsNullOrWhiteSpace(rebaseResult.CombinedOutput))
            {
                logBuilder.AppendLine(rebaseResult.CombinedOutput);
            }

            if (!rebaseResult.Succeeded)
            {
                await RunGitAsync(["rebase", "--abort"], repoRoot, CancellationToken.None).ConfigureAwait(false);
                return Fail(Enum_MergeFailureKind.RebaseConflict, $"将分支 {task.BranchName} 原地变基到 {baseRef} 时发生冲突。", logBuilder.ToString(), baseHeadHash);
            }

            MergeExecutionResult? verifyFailure = await VerifyOrReuseMergedResultAsync(
                task,
                repoRoot,
                baseRef,
                taskTreeHash,
                baseHeadHash,
                logBuilder,
                cancellationToken).ConfigureAwait(false);
            if (verifyFailure is not null)
            {
                await RunGitAsync(["reset", "--hard", taskHeadHash], repoRoot, CancellationToken.None).ConfigureAwait(false);
                return verifyFailure;
            }

            mergedCommitHash = await RequireGitOutputAsync(["rev-parse", WorktreePoolConsts.DETACHED_HEAD_MARKER], repoRoot, cancellationToken).ConfigureAwait(false);
            mergedTreeHash = await RequireGitOutputAsync(["rev-parse", "HEAD^{tree}"], repoRoot, cancellationToken).ConfigureAwait(false);
            deliveredFiles = await CollectDiffFileEntriesAsync(repoRoot, baseHeadHash, "HEAD", cancellationToken).ConfigureAwait(false);

            if (prePushGuard is not null)
            {
                IReadOnlySet<string> upstreamChanged = await CollectChangedPathSetAsync(
                    repoRoot,
                    forkPointHash,
                    baseHeadHash,
                    cancellationToken).ConfigureAwait(false);
                VcsPreCommitGuardContext guardCtx = new()
                {
                    TaskId = task.Id,
                    CandidateFiles = deliveredFiles,
                    UpstreamChangedPaths = upstreamChanged,
                    IsGitRebase = true
                };
                string? guardError = await prePushGuard(guardCtx).ConfigureAwait(false);
                if (!string.IsNullOrWhiteSpace(guardError))
                {
                    logBuilder.AppendLine($"[PrePushGuard] 拦截：{guardError}");
                    await RunGitAsync(["reset", "--hard", taskHeadHash], repoRoot, CancellationToken.None).ConfigureAwait(false);
                    return Fail(Enum_MergeFailureKind.DeliveryVerificationFailed, guardError, logBuilder.ToString(), baseHeadHash);
                }
                autoMergedFiles = [.. guardCtx.AutoMergedFiles];
            }

            _mergeProgressObserver?.ReportStage(
                task.Id,
                Enum_MergeStage.PushingAndFastForwarding,
                hasRemote && _config.AutoPush ? $"推送到 {_config.RemoteName}/{_config.BaseBranch}" : $"快进本地 {_config.BaseBranch}");

            if (!(hasRemote && _config.AutoPush))
            {
                break;
            }

            CommandExecutionResult pushResult = await RunGitAsync(
                ["push", _config.RemoteName, $"HEAD:refs/heads/{_config.BaseBranch}"],
                repoRoot,
                cancellationToken).ConfigureAwait(false);
            logBuilder.AppendLine($"[Push] exit={pushResult.ExitCode}");
            if (!string.IsNullOrWhiteSpace(pushResult.CombinedOutput))
            {
                logBuilder.AppendLine(pushResult.CombinedOutput);
            }

            if (pushResult.Succeeded)
            {
                pushedToRemote = true;
                break;
            }

            bool isNonFastForward = IsNonFastForwardPushFailure(pushResult.CombinedOutput);
            if (!isNonFastForward)
            {
                await RunGitAsync(["reset", "--hard", taskHeadHash], repoRoot, CancellationToken.None).ConfigureAwait(false);
                return Fail(Enum_MergeFailureKind.InternalError, $"推送到远端 {_config.RemoteName}/{_config.BaseBranch} 失败。", logBuilder.ToString(), baseHeadHash);
            }

            if (autoRebaseAttempt >= MAX_AUTO_REBASE_ON_PUSH_REJECTED)
            {
                await RunGitAsync(["reset", "--hard", taskHeadHash], repoRoot, CancellationToken.None).ConfigureAwait(false);
                return Fail(Enum_MergeFailureKind.PushRejected, $"推送到远端 {_config.RemoteName}/{_config.BaseBranch} 失败。", logBuilder.ToString(), baseHeadHash);
            }

            await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
            string? refreshedBaseHead = null;
            try
            {
                _mergeProgressObserver?.ReportStage(
                    task.Id,
                    Enum_MergeStage.FetchingBase,
                    $"远端主干已推进，自动拉取并原地重变基（第 {autoRebaseAttempt + 1}/{MAX_AUTO_REBASE_ON_PUSH_REJECTED} 次）");
                BaseRefResolution refreshedResolution = await ResolveBaseRefAsync(cancellationToken).ConfigureAwait(false);
                if (!refreshedResolution.Succeeded)
                {
                    logBuilder.AppendLine($"[AutoRebaseOnPushRejected] {refreshedResolution.FailureReason}");
                }
                else
                {
                    string latestBaseHeadHash = await RequireGitOutputAsync(["rev-parse", refreshedResolution.BaseRef], repoRoot, cancellationToken).ConfigureAwait(false);
                    if (!string.Equals(latestBaseHeadHash, baseHeadHash, StringComparison.OrdinalIgnoreCase))
                    {
                        await RunGitAsync(["reset", "--hard", taskHeadHash], repoRoot, cancellationToken).ConfigureAwait(false);
                        refreshedBaseHead = latestBaseHeadHash;
                        logBuilder.AppendLine($"[AutoRebaseOnPushRejected] 远端基线推进至 {ShortHash(latestBaseHeadHash)}，原地重变基。");
                    }
                }
            }
            finally
            {
                _gitMutationLock.Release();
            }

            if (string.IsNullOrWhiteSpace(refreshedBaseHead))
            {
                await RunGitAsync(["reset", "--hard", taskHeadHash], repoRoot, CancellationToken.None).ConfigureAwait(false);
                return Fail(Enum_MergeFailureKind.PushRejected, $"推送到远端 {_config.RemoteName}/{_config.BaseBranch} 失败。", logBuilder.ToString(), baseHeadHash);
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
                string remoteTrackingRef = $"refs/remotes/{_config.RemoteName}/{_config.BaseBranch}";
                CommandExecutionResult casResult = await RunGitAsync(
                    ["update-ref", remoteTrackingRef, mergedCommitHash, baseHeadHash],
                    repoRoot,
                    cancellationToken).ConfigureAwait(false);
                if (!casResult.Succeeded)
                {
                    await RunGitAsync(["fetch", _config.RemoteName, _config.BaseBranch], repoRoot, cancellationToken).ConfigureAwait(false);
                }
            }

            (localBaseBranchUpdated, localSyncMessage) = await TryFastForwardLocalBaseBranchInPlaceAsync(
                mergedCommitHash,
                logBuilder,
                cancellationToken).ConfigureAwait(false);
            if (!pushedToRemote && !localBaseBranchUpdated)
            {
                await RunGitAsync(["reset", "--hard", taskHeadHash], repoRoot, CancellationToken.None).ConfigureAwait(false);
                return Fail(
                    Enum_MergeFailureKind.InternalError,
                    $"当前为本地合入模式，未能将本地 {_config.BaseBranch} 快进更新：{localSyncMessage}",
                    logBuilder.ToString(),
                    baseHeadHash);
            }

            _inPlaceManager.MarkDelivered(task.Id, deliveredFiles.Keys);
        }
        finally
        {
            _gitMutationLock.Release();
        }

        return new MergeExecutionResult
        {
            Succeeded = true,
            MergedCommitHash = mergedCommitHash,
            MergedTreeHash = mergedTreeHash,
            BaseHeadHash = baseHeadHash,
            OutputLog = TrimSnippet(logBuilder.ToString()),
            PushedToRemote = pushedToRemote,
            LocalBaseBranchUpdated = localBaseBranchUpdated,
            LocalBaseBranchSyncMessage = localSyncMessage,
            DeliveredFiles = deliveredFiles,
            AutoMergedFiles = autoMergedFiles
        };
    }

    private async Task<(bool Updated, string Message)> TryFastForwardLocalBaseBranchInPlaceAsync(
        string mergedCommitHash,
        StringBuilder logBuilder,
        CancellationToken cancellationToken)
    {
        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        string shortHash = mergedCommitHash[..Math.Min(12, mergedCommitHash.Length)];
        string localRef = $"refs/heads/{_config.BaseBranch}";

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
                string divergedMsg = $"本地 {_config.BaseBranch} 存在未同步的分叉提交，无法执行快进合并。";
                logBuilder.AppendLine($"[原地本地分支] {divergedMsg}");
                return (false, divergedMsg);
            }
        }

        CommandExecutionResult checkoutRes = await RunGitAsync(
            ["checkout", "-B", _config.BaseBranch, mergedCommitHash],
            repoRoot,
            cancellationToken).ConfigureAwait(false);
        if (checkoutRes.Succeeded)
        {
            string msg = $"已原地快进本地 {_config.BaseBranch} -> {shortHash}";
            logBuilder.AppendLine($"[原地本地分支] {msg}");
            return (true, msg);
        }

        string failMsg = $"原地切换并快进 {_config.BaseBranch} 失败：{TrimSnippet(checkoutRes.CombinedOutput)}";
        logBuilder.AppendLine($"[原地本地分支] {failMsg}");
        return (false, failMsg);
    }

    private static string ShortHash(string hash) => hash.Length <= 8 ? hash : hash[..8];

    private async Task<BaseRefResolution> ResolveBaseRefAsync(CancellationToken cancellationToken)
    {
        if (_config.AutoPush && !string.IsNullOrWhiteSpace(_config.RemoteName))
        {
            CommandExecutionResult remoteCheck = await RunGitAsync(
                ["remote", "get-url", _config.RemoteName],
                _config.RepositoryRoot,
                cancellationToken).ConfigureAwait(false);

            if (remoteCheck.Succeeded)
            {
                CommandExecutionResult? lastFetchResult = null;
                for (int attempt = 1; attempt <= MAX_REMOTE_FETCH_ATTEMPTS; attempt++)
                {
                    lastFetchResult = await RunGitAsync(
                        ["fetch", _config.RemoteName, _config.BaseBranch],
                        _config.RepositoryRoot,
                        cancellationToken).ConfigureAwait(false);

                    if (lastFetchResult.Succeeded)
                    {
                        return new BaseRefResolution(
                            Succeeded: true,
                            BaseRef: $"{_config.RemoteName}/{_config.BaseBranch}",
                            HasRemote: true);
                    }

                    if (attempt < MAX_REMOTE_FETCH_ATTEMPTS)
                    {
                        TimeSpan delay = RemoteFetchRetryDelays[Math.Min(attempt - 1, RemoteFetchRetryDelays.Length - 1)];
                        await Task.Delay(delay, cancellationToken).ConfigureAwait(false);
                    }
                }

                string fetchOutput = TrimSnippet(lastFetchResult?.CombinedOutput ?? string.Empty);
                string detailSuffix = string.IsNullOrWhiteSpace(fetchOutput) ? string.Empty : $"：{fetchOutput}";
                return new BaseRefResolution(
                    Succeeded: false,
                    BaseRef: $"{_config.RemoteName}/{_config.BaseBranch}",
                    HasRemote: true,
                    FailureReason: $"拉取远端 {_config.RemoteName}/{_config.BaseBranch} 失败（已重试 {MAX_REMOTE_FETCH_ATTEMPTS} 次，拒绝静默降级到本地 {_config.BaseBranch} 以避免主干分叉）{detailSuffix}",
                    FetchOutput: fetchOutput);
            }
        }

        return new BaseRefResolution(Succeeded: true, BaseRef: _config.BaseBranch, HasRemote: false);
    }

    private readonly record struct BaseRefResolution(
        bool Succeeded,
        string BaseRef,
        bool HasRemote,
        string? FailureReason = null,
        string? FetchOutput = null);

    private async Task<(bool Updated, string Message)> TryFastForwardLocalBaseBranchAsync(
        string mergedCommitHash,
        StringBuilder logBuilder,
        CancellationToken cancellationToken)
    {
        string shortHash = mergedCommitHash[..Math.Min(12, mergedCommitHash.Length)];
        string localRef = $"refs/heads/{_config.BaseBranch}";

        CommandExecutionResult localHeadResult = await RunGitAsync(
            ["rev-parse", localRef],
            _config.RepositoryRoot,
            cancellationToken).ConfigureAwait(false);
        if (localHeadResult.Succeeded &&
            string.Equals(localHeadResult.StandardOutput.Trim(), mergedCommitHash, StringComparison.OrdinalIgnoreCase))
        {
            string alreadyMsg = $"本地 {_config.BaseBranch} 已处于最新提交 {shortHash}";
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
                string divergedMsg = $"本地 {_config.BaseBranch} 存在未同步的分叉提交，无法执行快进合并，已保留主工作区不动。";
                logBuilder.AppendLine($"[本地分支] {divergedMsg}");
                return (false, divergedMsg);
            }
        }

        string currentMainRepoBranch = await GetCurrentBranchNameAsync(_config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
        if (!string.Equals(currentMainRepoBranch, _config.BaseBranch, StringComparison.Ordinal))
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
            string dirtyMsg = $"主工作区正停留在 {_config.BaseBranch} 且存在已跟踪文件的未提交改动，已保留主工作区不动。";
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
            string ffMsg = $"已自动快进合并本地 {_config.BaseBranch} -> {shortHash}";
            logBuilder.AppendLine($"[本地分支] {ffMsg}");
            return (true, ffMsg);
        }

        string ffFailMsg = $"自动快进本地 {_config.BaseBranch} 失败（已保留主工作区不动）：{TrimSnippet(ffResult.CombinedOutput)}";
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

    private static string TrimSnippet(string text)
    {
        if (string.IsNullOrEmpty(text) || text.Length <= GitConsts.MAX_LOG_SNIPPET_LENGTH)
        {
            return text;
        }

        return text[^GitConsts.MAX_LOG_SNIPPET_LENGTH..];
    }
}
