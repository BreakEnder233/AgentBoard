using System.Diagnostics;
using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

public sealed class GitWorkspaceManager : IGitWorkspaceManager
{
    private readonly BoardProjectConfig _config;
    private readonly IProcessRunner _processRunner;
    private readonly GitCommitInspector _commitInspector;
    private readonly ITestSlotCoordinator? _testSlotCoordinator;
    private readonly BoardRuntimeController? _runtimeController;
    private readonly IMergeProgressObserver? _mergeProgressObserver;
    private readonly SemaphoreSlim _gitMutationLock = new(1, 1);

    public GitWorkspaceManager(
        BoardProjectConfig config,
        IProcessRunner processRunner,
        ITestSlotCoordinator? testSlotCoordinator = null,
        BoardRuntimeController? runtimeController = null,
        IMergeProgressObserver? mergeProgressObserver = null)
    {
        _config = config;
        _processRunner = processRunner;
        _testSlotCoordinator = testSlotCoordinator;
        _runtimeController = runtimeController;
        _mergeProgressObserver = mergeProgressObserver;
        _commitInspector = new GitCommitInspector(config, processRunner);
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
        string worktreePath = Path.Combine(_config.ResolveWorktreeRootPath(), $"{BoardCoreConsts.WORKTREE_FOLDER_PREFIX}{taskId}");
        string baseCommitHash;

        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            string worktreeRoot = _config.ResolveWorktreeRootPath();
            Directory.CreateDirectory(worktreeRoot);

            (string baseRef, bool _) = await ResolveBaseRefAsync(cancellationToken).ConfigureAwait(false);
            baseCommitHash = await RequireGitOutputAsync(["rev-parse", baseRef], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);

            if (Directory.Exists(worktreePath))
            {
                await RemoveWorktreePathUnsafeAsync(worktreePath, cancellationToken).ConfigureAwait(false);
            }

            await RunGitAsync(["worktree", "prune"], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);

            CommandExecutionResult addResult = await RunGitAsync(
                ["worktree", "add", "-B", branchName, worktreePath, baseRef],
                _config.RepositoryRoot,
                cancellationToken).ConfigureAwait(false);

            if (!addResult.Succeeded)
            {
                throw new InvalidOperationException($"创建 Worktree 失败（分支 {branchName}）：{addResult.CombinedOutput}");
            }
        }
        finally
        {
            _gitMutationLock.Release();
        }

        foreach (string setupCommand in _config.SetupCommands)
        {
            if (string.IsNullOrWhiteSpace(setupCommand))
            {
                continue;
            }

            CommandExecutionResult setupResult = await _processRunner.RunShellCommandAsync(
                setupCommand,
                worktreePath,
                TimeSpan.FromSeconds(GitConsts.DEFAULT_VERIFY_TIMEOUT_SECONDS),
                cancellationToken).ConfigureAwait(false);

            if (!setupResult.Succeeded)
            {
                throw new InvalidOperationException($"Worktree 初始化命令失败（{setupCommand}）：{TrimSnippet(setupResult.CombinedOutput)}");
            }
        }

        return new WorktreeLease
        {
            BranchName = branchName,
            WorktreePath = worktreePath,
            BaseCommitHash = baseCommitHash
        };
    }

    public async Task RemoveTaskWorktreeAsync(
        long taskId,
        string? branchName,
        string? worktreePath,
        bool deleteBranch,
        CancellationToken cancellationToken)
    {
        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            string targetPath = string.IsNullOrWhiteSpace(worktreePath)
                ? Path.Combine(_config.ResolveWorktreeRootPath(), $"{BoardCoreConsts.WORKTREE_FOLDER_PREFIX}{taskId}")
                : worktreePath;

            if (Directory.Exists(targetPath))
            {
                await RemoveWorktreePathUnsafeAsync(targetPath, cancellationToken).ConfigureAwait(false);
            }

            await RunGitAsync(["worktree", "prune"], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);

            if (deleteBranch && !string.IsNullOrWhiteSpace(branchName))
            {
                await RunGitAsync(["branch", "-D", branchName], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
            }
        }
        finally
        {
            _gitMutationLock.Release();
        }
    }

    public async Task<MergeExecutionResult> RebaseVerifyAndMergeAsync(TaskItem task, CancellationToken cancellationToken)
    {
        StringBuilder logBuilder = new();
        string mergeWorktreePath = Path.Combine(_config.ResolveWorktreeRootPath(), GitConsts.MERGE_WORKTREE_FOLDER);

        MergeExecutionResult? workspaceInvalid = await ValidateTaskWorkspaceCleanAsync(task, logBuilder, cancellationToken).ConfigureAwait(false);
        if (workspaceInvalid is not null)
        {
            return workspaceInvalid;
        }

        bool mergeWorktreePrepared = false;
        try
        {
            string baseRef;
            bool hasRemote;
            string taskHeadHash;
            string taskTreeHash;
            string baseHeadHash;

            await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
            try
            {
                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.FetchingBase, $"同步基线分支 {_config.BaseBranch}");
                (baseRef, hasRemote) = await ResolveBaseRefAsync(cancellationToken).ConfigureAwait(false);
                logBuilder.AppendLine($"[合并基线] {baseRef}（远端：{(hasRemote ? _config.RemoteName : "无")}）");

                taskHeadHash = await RequireGitOutputAsync(["rev-parse", task.BranchName!], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
                taskTreeHash = await RequireGitOutputAsync(["rev-parse", $"{task.BranchName}^{{tree}}"], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
                baseHeadHash = await RequireGitOutputAsync(["rev-parse", baseRef], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
                if (string.Equals(taskHeadHash, baseHeadHash, StringComparison.OrdinalIgnoreCase))
                {
                    return Fail(Enum_MergeFailureKind.WorkspaceInvalid, "任务分支相对主分支没有任何新提交。", logBuilder.ToString(), baseHeadHash);
                }

                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.Rebasing, $"变基到 {baseRef}");
                Directory.CreateDirectory(_config.ResolveWorktreeRootPath());
                if (Directory.Exists(mergeWorktreePath))
                {
                    await RemoveWorktreePathUnsafeAsync(mergeWorktreePath, cancellationToken).ConfigureAwait(false);
                }

                await RunGitAsync(["worktree", "prune"], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);

                CommandExecutionResult checkoutResult = await RunGitAsync(
                    ["worktree", "add", "--detach", mergeWorktreePath, task.BranchName!],
                    _config.RepositoryRoot,
                    cancellationToken).ConfigureAwait(false);
                if (!checkoutResult.Succeeded)
                {
                    return Fail(Enum_MergeFailureKind.InternalError, $"创建独立合并 Worktree 失败：{checkoutResult.CombinedOutput}", logBuilder.ToString(), baseHeadHash);
                }

                mergeWorktreePrepared = true;
            }
            finally
            {
                _gitMutationLock.Release();
            }

            // 在独立 _merge 工作树内基于不可变 baseHeadHash 执行变基、验证与远端推送，全程不占用全局 Git 锁。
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

            _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.PushingAndFastForwarding, hasRemote && _config.AutoPush ? $"推送到 {_config.RemoteName}/{_config.BaseBranch}" : $"快进本地 {_config.BaseBranch}");
            string mergedCommitHash = await RequireGitOutputAsync(["rev-parse", "HEAD"], mergeWorktreePath, cancellationToken).ConfigureAwait(false);
            bool pushedToRemote = false;

            if (hasRemote && _config.AutoPush)
            {
                CommandExecutionResult pushResult = await RunGitAsync(
                    ["push", _config.RemoteName, $"HEAD:refs/heads/{_config.BaseBranch}"],
                    mergeWorktreePath,
                    cancellationToken).ConfigureAwait(false);

                logBuilder.AppendLine($"[Push] exit={pushResult.ExitCode}");
                if (!string.IsNullOrWhiteSpace(pushResult.CombinedOutput))
                {
                    logBuilder.AppendLine(pushResult.CombinedOutput);
                }

                if (!pushResult.Succeeded)
                {
                    Enum_MergeFailureKind pushFailureKind = IsNonFastForwardPushFailure(pushResult.CombinedOutput)
                        ? Enum_MergeFailureKind.PushRejected
                        : Enum_MergeFailureKind.InternalError;
                    return Fail(pushFailureKind, $"推送到远端 {_config.RemoteName}/{_config.BaseBranch} 失败。", logBuilder.ToString(), baseHeadHash);
                }

                pushedToRemote = true;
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

            return new MergeExecutionResult
            {
                Succeeded = true,
                MergedCommitHash = mergedCommitHash,
                BaseHeadHash = baseHeadHash,
                OutputLog = TrimSnippet(logBuilder.ToString()),
                PushedToRemote = pushedToRemote,
                LocalBaseBranchUpdated = localBaseBranchUpdated,
                LocalBaseBranchSyncMessage = localSyncMessage
            };
        }
        finally
        {
            if (mergeWorktreePrepared || Directory.Exists(mergeWorktreePath))
            {
                await _gitMutationLock.WaitAsync(CancellationToken.None).ConfigureAwait(false);
                try
                {
                    if (Directory.Exists(mergeWorktreePath))
                    {
                        await RemoveWorktreePathUnsafeAsync(mergeWorktreePath, CancellationToken.None).ConfigureAwait(false);
                    }

                    await RunGitAsync(["worktree", "prune"], _config.RepositoryRoot, CancellationToken.None).ConfigureAwait(false);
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

            if (!string.IsNullOrWhiteSpace(statusResult.StandardOutput))
            {
                return Fail(
                    Enum_MergeFailureKind.WorkspaceInvalid,
                    "任务 Worktree 中存在未提交的改动，请先完成 git commit 后再提交合并。",
                    statusResult.StandardOutput);
            }
        }

        return null;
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
            cancellationToken).ConfigureAwait(false);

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
            List<ExpandedVerifyStep> expandedSteps = await SmartTestStepExpander.ExpandAsync(
                verifyCommands,
                mergeWorktreePath,
                _config,
                _processRunner,
                ct).ConfigureAwait(false);

            string? activeVerifyRunId = _testSlotCoordinator?.GetActiveMergeVerifyRunId(task.Id);
            _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.Verifying, $"执行合并验证（共 {expandedSteps.Count} 步）", verifyRunId: activeVerifyRunId);

            for (int i = 0; i < expandedSteps.Count; i++)
            {
                ExpandedVerifyStep step = expandedSteps[i];
                reportProgress?.Invoke(i, expandedSteps.Count, step.DisplayCommand);
                ProcessExecutionPolicyHelper.RemovePerWorktreeTestHostExecutables(mergeWorktreePath);
                ProcessExecutionOptions executionOptions = ProcessExecutionPolicyHelper.BuildTestExecutionOptions(
                    _config,
                    _runtimeController?.EffectiveTestMaxCpuCores);
                logBuilder.AppendLine($"[验证] {step.DisplayCommand}");
                Stopwatch sw = Stopwatch.StartNew();
                CommandExecutionResult verifyResult = step.ShellCommand is not null
                    ? await _processRunner.RunShellCommandAsync(
                        step.ShellCommand,
                        mergeWorktreePath,
                        TimeSpan.FromSeconds(GitConsts.DEFAULT_VERIFY_TIMEOUT_SECONDS),
                        executionOptions,
                        ct).ConfigureAwait(false)
                    : await _processRunner.RunAsync(
                        step.Executable!,
                        step.Arguments!,
                        mergeWorktreePath,
                        TimeSpan.FromSeconds(GitConsts.DEFAULT_VERIFY_TIMEOUT_SECONDS),
                        executionOptions,
                        ct).ConfigureAwait(false);
                sw.Stop();

                _testSlotCoordinator?.RecordExternalVerifyStepResult(task.Id, new TestRunStepResult
                {
                    Command = step.DisplayCommand,
                    ExitCode = verifyResult.ExitCode,
                    Succeeded = verifyResult.Succeeded,
                    DurationMs = sw.ElapsedMilliseconds,
                    OutputSnippet = TrimSnippet(verifyResult.CombinedOutput)
                });

                if (!string.IsNullOrWhiteSpace(verifyResult.CombinedOutput))
                {
                    logBuilder.AppendLine(TrimSnippet(verifyResult.CombinedOutput));
                }

                if (!verifyResult.Succeeded)
                {
                    return Fail(Enum_MergeFailureKind.VerifyFailed, $"合并前验证失败：{step.DisplayCommand}", logBuilder.ToString(), baseHeadHash);
                }

                reportProgress?.Invoke(i + 1, expandedSteps.Count, step.DisplayCommand);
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
            if (!string.IsNullOrWhiteSpace(statusResult.StandardOutput))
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

    public async Task<IReadOnlyList<OrphanWorktreeInfo>> ListOrphanWorktreesAsync(
        IReadOnlyDictionary<long, TaskItem> taskById,
        CancellationToken cancellationToken)
    {
        List<OrphanWorktreeInfo> orphans = [];
        string worktreeRoot = _config.ResolveWorktreeRootPath();
        if (!Directory.Exists(worktreeRoot))
        {
            return orphans;
        }

        string normalizedRoot = Path.GetFullPath(worktreeRoot).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        Dictionary<string, string?> branchByPath = new(StringComparer.OrdinalIgnoreCase);

        CommandExecutionResult listRes = await RunGitAsync(["worktree", "list", "--porcelain"], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
        if (listRes.Succeeded)
        {
            string? currentPath = null;
            foreach (string rawLine in listRes.StandardOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
            {
                if (rawLine.StartsWith("worktree ", StringComparison.Ordinal))
                {
                    currentPath = Path.GetFullPath(rawLine["worktree ".Length..].Trim());
                    branchByPath.TryAdd(currentPath, null);
                }
                else if (currentPath is not null && rawLine.StartsWith("branch ", StringComparison.Ordinal))
                {
                    string branchRef = rawLine["branch ".Length..].Trim();
                    const string prefix = "refs/heads/";
                    branchByPath[currentPath] = branchRef.StartsWith(prefix, StringComparison.Ordinal)
                        ? branchRef[prefix.Length..]
                        : branchRef;
                }
            }
        }

        foreach (string dir in Directory.GetDirectories(normalizedRoot))
        {
            string folderName = Path.GetFileName(dir);
            if (string.Equals(folderName, GitConsts.MERGE_WORKTREE_FOLDER, StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            if (!folderName.StartsWith(BoardCoreConsts.WORKTREE_FOLDER_PREFIX, StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            string fullPath = Path.GetFullPath(dir);
            branchByPath.TryGetValue(fullPath, out string? branchName);
            string idPart = folderName[BoardCoreConsts.WORKTREE_FOLDER_PREFIX.Length..];
            long? parsedTaskId = long.TryParse(idPart, out long tid) ? tid : null;

            if (!parsedTaskId.HasValue)
            {
                orphans.Add(new OrphanWorktreeInfo
                {
                    WorktreePath = fullPath,
                    BranchName = branchName,
                    Reason = "目录名不对应有效工单编号"
                });
                continue;
            }

            if (!taskById.TryGetValue(parsedTaskId.Value, out TaskItem? task))
            {
                orphans.Add(new OrphanWorktreeInfo
                {
                    WorktreePath = fullPath,
                    BranchName = branchName ?? $"{BoardCoreConsts.TASK_BRANCH_PREFIX}{parsedTaskId.Value}",
                    ParsedTaskId = parsedTaskId.Value,
                    Reason = $"对应工单 #{parsedTaskId.Value} 已不存在于当前看板数据库"
                });
                continue;
            }

            bool isTerminal = task.Status is AgentBoard.Core.Enums.Enum_TaskStatus.Done or AgentBoard.Core.Enums.Enum_TaskStatus.Cancelled;
            if (isTerminal)
            {
                string reason = task.Status == AgentBoard.Core.Enums.Enum_TaskStatus.Cancelled
                    ? $"工单 #{task.Id} 已撤销但残留工作树"
                    : !task.AutoMerge && !string.IsNullOrWhiteSpace(task.DeliveredBranchHash)
                        ? $"工单 #{task.Id} 为分支交付模式（验收完后可清理）"
                        : $"工单 #{task.Id} 已完成合入但残留工作树";

                orphans.Add(new OrphanWorktreeInfo
                {
                    WorktreePath = fullPath,
                    BranchName = branchName ?? task.BranchName,
                    ParsedTaskId = task.Id,
                    Reason = reason
                });
            }
        }

        return orphans.OrderBy(o => o.ParsedTaskId ?? long.MaxValue).ToList();
    }

    public async Task<int> CleanupOrphanWorktreesAsync(
        IReadOnlyList<OrphanWorktreeInfo> targets,
        bool deleteBranches,
        CancellationToken cancellationToken)
    {
        await _gitMutationLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            int cleaned = 0;
            foreach (OrphanWorktreeInfo target in targets)
            {
                if (Directory.Exists(target.WorktreePath))
                {
                    await RemoveWorktreePathUnsafeAsync(target.WorktreePath, cancellationToken).ConfigureAwait(false);
                    cleaned++;
                }

                if (deleteBranches && !string.IsNullOrWhiteSpace(target.BranchName))
                {
                    await RunGitAsync(["branch", "-D", target.BranchName], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
                }
            }

            await RunGitAsync(["worktree", "prune"], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
            return cleaned;
        }
        finally
        {
            _gitMutationLock.Release();
        }
    }

    private async Task<(string BaseRef, bool HasRemote)> ResolveBaseRefAsync(CancellationToken cancellationToken)
    {
        if (_config.AutoPush && !string.IsNullOrWhiteSpace(_config.RemoteName))
        {
            CommandExecutionResult remoteCheck = await RunGitAsync(
                ["remote", "get-url", _config.RemoteName],
                _config.RepositoryRoot,
                cancellationToken).ConfigureAwait(false);

            if (remoteCheck.Succeeded)
            {
                CommandExecutionResult fetchResult = await RunGitAsync(
                    ["fetch", _config.RemoteName, _config.BaseBranch],
                    _config.RepositoryRoot,
                    cancellationToken).ConfigureAwait(false);

                if (fetchResult.Succeeded)
                {
                    return ($"{_config.RemoteName}/{_config.BaseBranch}", true);
                }
            }
        }

        return (_config.BaseBranch, false);
    }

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

    private async Task RemoveWorktreePathUnsafeAsync(string targetPath, CancellationToken cancellationToken)
    {
        CommandExecutionResult removeResult = await RunGitAsync(
            ["worktree", "remove", "--force", targetPath],
            _config.RepositoryRoot,
            cancellationToken).ConfigureAwait(false);

        if (!removeResult.Succeeded && Directory.Exists(targetPath))
        {
            TryDeleteDirectory(targetPath);
        }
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
            TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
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

    private static void TryDeleteDirectory(string path)
    {
        try
        {
            Directory.Delete(path, recursive: true);
        }
        catch
        {
            // Windows 文件句柄未释放时忽略，由后续 git worktree prune 清理引用。
        }
    }
}
