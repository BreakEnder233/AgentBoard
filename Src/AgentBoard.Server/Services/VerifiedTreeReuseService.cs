using System.Diagnostics.CodeAnalysis;
using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Services.Presets;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Server.Services;

/// <summary>
/// 已验证代码树复用、纯文档短路、合并冲突预检与工作区租约/快照采集协作者：
/// 复用调用方传入的同步锁以保证与托管测试队列零新增锁层级与严格锁序一致。
/// </summary>
public sealed class VerifiedTreeReuseService
{
    private const string DEFAULT_FALLBACK_TEST_TARGET = ".";
    private const string DOTNET_EXECUTABLE = "dotnet";

    private readonly TaskBoardService _boardService;
    private readonly IProcessRunner _processRunner;
    private readonly ILogger _logger;
    private readonly Lock _syncRoot;
    private readonly Func<IVcsWorkspaceProvider?> _getVcsProvider;
    private readonly Dictionary<(long TaskId, string PresetKey), VerifiedTreeRecord> _verifiedTrees = [];

    public VerifiedTreeReuseService(
        TaskBoardService boardService,
        IProcessRunner processRunner,
        ILogger logger,
        Lock syncRoot,
        Func<IVcsWorkspaceProvider?> getVcsProvider)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _processRunner = processRunner ?? throw new ArgumentNullException(nameof(processRunner));
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        _syncRoot = syncRoot ?? throw new ArgumentNullException(nameof(syncRoot));
        _getVcsProvider = getVcsProvider ?? throw new ArgumentNullException(nameof(getVcsProvider));
    }

    public static string NormalizePresetKey(string? verifyPreset)
    {
        return string.IsNullOrWhiteSpace(verifyPreset)
            ? BoardCoreConsts.VERIFY_PRESET_DEFAULT
            : verifyPreset.Trim().ToLowerInvariant();
    }

    /// <summary>
    /// 计算生效验证预设命令列表的规范化 SHA-256 哈希；若预设为 skip 或无有效命令则返回 null。
    /// </summary>
    public static string? ComputePresetCommandHash(BoardProjectConfig? config, string? verifyPreset)
    {
        if (config is null)
        {
            return null;
        }

        string normalizedPreset = NormalizePresetKey(verifyPreset);
        if (string.Equals(normalizedPreset, BoardCoreConsts.VERIFY_PRESET_SKIP, StringComparison.OrdinalIgnoreCase))
        {
            return null;
        }

        List<string> commands = config
            .ResolveVerifyCommands(normalizedPreset)
            .Select(static c => c?.Trim() ?? string.Empty)
            .Where(static c => !string.IsNullOrWhiteSpace(c))
            .ToList();
        if (commands.Count == 0)
        {
            return null;
        }

        string canonical = string.Join('\n', commands);
        return TaskGovernanceService.ComputeBytesSha256(Encoding.UTF8.GetBytes(canonical));
    }

    public void RestoreVerifiedTreesUnderLock(IReadOnlyList<PersistedVerifiedTree> trees)
    {
        foreach (PersistedVerifiedTree tree in trees)
        {
            _verifiedTrees[(tree.TaskId, NormalizePresetKey(tree.PresetKey))] =
                new VerifiedTreeRecord(
                    tree.TreeHash,
                    tree.CommitHash,
                    tree.RunId,
                    tree.VerifiedAtUtc,
                    EnqueueSequence: 0,
                    PresetCommandHash: tree.PresetCommandHash);
        }
    }

    public bool TryRecordVerifiedTreeUnderLock(
        long taskId,
        string? verifyPreset,
        string treeHash,
        string? commitHash,
        string runId,
        long enqueueSequence,
        out string presetKey,
        out DateTimeOffset verifiedAtUtc)
        => TryRecordVerifiedTreeUnderLock(
            taskId,
            verifyPreset,
            treeHash,
            commitHash,
            presetCommandHash: null,
            runId,
            enqueueSequence,
            out presetKey,
            out verifiedAtUtc);

    public bool TryRecordVerifiedTreeUnderLock(
        long taskId,
        string? verifyPreset,
        string treeHash,
        string? commitHash,
        string? presetCommandHash,
        string runId,
        long enqueueSequence,
        out string presetKey,
        out DateTimeOffset verifiedAtUtc)
    {
        presetKey = NormalizePresetKey(verifyPreset);
        if (_verifiedTrees.TryGetValue((taskId, presetKey), out VerifiedTreeRecord? existingTree) &&
            enqueueSequence < existingTree.EnqueueSequence)
        {
            verifiedAtUtc = default;
            return false;
        }

        verifiedAtUtc = DateTimeOffset.UtcNow;
        _verifiedTrees[(taskId, presetKey)] = new VerifiedTreeRecord(
            treeHash,
            commitHash,
            runId,
            verifiedAtUtc,
            enqueueSequence,
            string.IsNullOrWhiteSpace(presetCommandHash) ? null : presetCommandHash.Trim());
        return true;
    }

    /// <summary>
    /// 全 6-VCS Fail-Closed 同树指纹测试复用判定：严禁仅凭 CommitOrRevision 放行，必须同时满足全部 6 条硬门槛：
    /// 1) 无 filter / testTarget；
    /// 2) preSnap 非空且 IsClean == true &amp;&amp; DirtyFiles.Count == 0 &amp;&amp; IsFingerprintReliable == true；
    /// 3) preSnap.Fingerprint 非空；
    /// 4) matched.TreeHash == preSnap.Fingerprint（Ordinal 严格相等）；
    /// 5) 生效 PresetCommandHash 非空且一致，且预设相等或满足 DoesVerifyPresetCover；
    /// 6) 命中记录属于同任务且为已通过托管测试（具备有效 RunId）。
    /// </summary>
    public bool TryFindReusableVerifiedCandidate(
        long taskId,
        string? verifyPreset,
        string? filter,
        string? testTarget,
        VcsCandidateSnapshot? candidateSnapshot,
        BoardProjectConfig? effectiveConfig,
        [NotNullWhen(true)] out PersistedVerifiedTree? matched)
        => TryFindReusableVerifiedCandidate(
            taskId,
            verifyPreset,
            filter,
            testTarget,
            candidateSnapshot,
            effectiveConfig,
            out matched,
            out _);

    public bool TryFindReusableVerifiedCandidate(
        long taskId,
        string? verifyPreset,
        string? filter,
        string? testTarget,
        VcsCandidateSnapshot? candidateSnapshot,
        BoardProjectConfig? effectiveConfig,
        [NotNullWhen(true)] out PersistedVerifiedTree? matched,
        out string? rejectReason)
    {
        matched = null;
        rejectReason = null;

        // 门槛 1：不得带 filter 或 testTarget
        if (!string.IsNullOrWhiteSpace(filter) || !string.IsNullOrWhiteSpace(testTarget))
        {
            rejectReason = "FILTER_OR_TARGET_SPECIFIED";
            return false;
        }

        // 门槛 2：候选快照必须干净、无脏文件且指纹可靠
        if (candidateSnapshot is null)
        {
            rejectReason = "CANDIDATE_SNAPSHOT_MISSING";
            return false;
        }

        if (!candidateSnapshot.IsFingerprintReliable)
        {
            rejectReason = "FINGERPRINT_UNRELIABLE";
            return false;
        }

        if (!candidateSnapshot.IsClean || candidateSnapshot.DirtyFiles.Count > 0)
        {
            rejectReason = "WORKSPACE_DIRTY";
            return false;
        }

        // 门槛 3：非空 Fingerprint
        string fingerprint = candidateSnapshot.Fingerprint?.Trim() ?? string.Empty;
        if (string.IsNullOrWhiteSpace(fingerprint))
        {
            rejectReason = "FINGERPRINT_EMPTY";
            return false;
        }

        BoardProjectConfig dominanceConfig = ResolveEffectiveDominanceConfig(effectiveConfig);
        string requiredPresetKey = NormalizePresetKey(verifyPreset);
        if (string.Equals(requiredPresetKey, BoardCoreConsts.VERIFY_PRESET_SKIP, StringComparison.OrdinalIgnoreCase))
        {
            rejectReason = "PRESET_SKIP";
            return false;
        }

        string? requiredCommandHash = ComputePresetCommandHash(dominanceConfig, requiredPresetKey);
        if (string.IsNullOrWhiteSpace(requiredCommandHash))
        {
            rejectReason = "PRESET_COMMAND_HASH_UNAVAILABLE";
            return false;
        }

        bool sawMatchingTreeWithHashMismatch = false;
        lock (_syncRoot)
        {
            KeyValuePair<(long TaskId, string PresetKey), VerifiedTreeRecord>? best = null;
            bool bestIsExact = false;

            foreach (KeyValuePair<(long TaskId, string PresetKey), VerifiedTreeRecord> pair in _verifiedTrees)
            {
                // 门槛 6：同任务且为有效通过记录
                if (pair.Key.TaskId != taskId || string.IsNullOrWhiteSpace(pair.Value.RunId))
                {
                    continue;
                }

                // 门槛 4：严禁仅凭 CommitOrRevision 放行，必须 TreeHash == Fingerprint 严格相等
                if (string.IsNullOrWhiteSpace(pair.Value.TreeHash) ||
                    !string.Equals(pair.Value.TreeHash, fingerprint, StringComparison.Ordinal))
                {
                    continue;
                }

                // 门槛 5：预设相等或覆盖，且非空 PresetCommandHash 与当前生效预设命令哈希完全一致
                bool isExact = string.Equals(pair.Key.PresetKey, requiredPresetKey, StringComparison.OrdinalIgnoreCase);
                bool covers = isExact || dominanceConfig.DoesVerifyPresetCover(pair.Key.PresetKey, requiredPresetKey);
                if (!covers)
                {
                    continue;
                }

                string? expectedMatchedHash = isExact
                    ? requiredCommandHash
                    : ComputePresetCommandHash(dominanceConfig, pair.Key.PresetKey);
                if (string.IsNullOrWhiteSpace(pair.Value.PresetCommandHash) ||
                    string.IsNullOrWhiteSpace(expectedMatchedHash) ||
                    !string.Equals(pair.Value.PresetCommandHash, expectedMatchedHash, StringComparison.Ordinal))
                {
                    sawMatchingTreeWithHashMismatch = true;
                    continue;
                }

                if (best is null ||
                    (isExact && !bestIsExact) ||
                    (isExact == bestIsExact && pair.Value.VerifiedAtUtc > best.Value.Value.VerifiedAtUtc))
                {
                    best = pair;
                    bestIsExact = isExact;
                }
            }

            if (best is { } hit)
            {
                matched = new PersistedVerifiedTree
                {
                    TaskId = hit.Key.TaskId,
                    PresetKey = hit.Key.PresetKey,
                    TreeHash = hit.Value.TreeHash,
                    CommitHash = hit.Value.CommitHash,
                    PresetCommandHash = hit.Value.PresetCommandHash,
                    RunId = hit.Value.RunId,
                    VerifiedAtUtc = hit.Value.VerifiedAtUtc
                };
                return true;
            }
        }

        rejectReason = sawMatchingTreeWithHashMismatch
            ? "PRESET_COMMAND_HASH_MISMATCH"
            : "NO_MATCHING_VERIFIED_TREE";
        return false;
    }

    public bool TryFindReusableVerifiedTree(
        long taskId,
        string verifyPreset,
        string treeHash,
        out string? verifiedRunId) =>
        TryFindReusableVerifiedTree(taskId, verifyPreset, treeHash, effectiveConfig: null, out verifiedRunId);

    public bool TryFindReusableVerifiedTree(
        long taskId,
        string verifyPreset,
        string treeHash,
        BoardProjectConfig? effectiveConfig,
        out string? verifiedRunId)
    {
        verifiedRunId = null;
        if (string.IsNullOrWhiteSpace(treeHash))
        {
            return false;
        }

        BoardProjectConfig dominanceConfig = ResolveEffectiveDominanceConfig(effectiveConfig);
        string presetKey = NormalizePresetKey(verifyPreset);
        string normalizedTree = treeHash.Trim();
        lock (_syncRoot)
        {
            if (_verifiedTrees.TryGetValue((taskId, presetKey), out VerifiedTreeRecord? exact) &&
                string.Equals(exact.TreeHash, normalizedTree, StringComparison.OrdinalIgnoreCase))
            {
                verifiedRunId = exact.RunId;
                return true;
            }

            VerifiedTreeRecord? covering = _verifiedTrees
                .Where(pair => pair.Key.TaskId == taskId &&
                               string.Equals(pair.Value.TreeHash, normalizedTree, StringComparison.OrdinalIgnoreCase) &&
                               dominanceConfig.DoesVerifyPresetCover(pair.Key.PresetKey, presetKey))
                .Select(pair => pair.Value)
                .OrderByDescending(v => v.VerifiedAtUtc)
                .FirstOrDefault();
            if (covering is not null)
            {
                verifiedRunId = covering.RunId;
                return true;
            }
        }

        return false;
    }

    public bool TryGetVerifiedTreeRecord(
        long taskId,
        string? verifyPreset,
        [NotNullWhen(true)] out PersistedVerifiedTree? record) =>
        TryGetVerifiedTreeRecord(taskId, verifyPreset, effectiveConfig: null, out record);

    public bool TryGetVerifiedTreeRecord(
        long taskId,
        string? verifyPreset,
        BoardProjectConfig? effectiveConfig,
        [NotNullWhen(true)] out PersistedVerifiedTree? record)
    {
        BoardProjectConfig dominanceConfig = ResolveEffectiveDominanceConfig(effectiveConfig);
        string presetKey = NormalizePresetKey(verifyPreset);
        lock (_syncRoot)
        {
            KeyValuePair<(long TaskId, string PresetKey), VerifiedTreeRecord>? best = _verifiedTrees
                .Where(pair => pair.Key.TaskId == taskId &&
                               (string.Equals(pair.Key.PresetKey, presetKey, StringComparison.OrdinalIgnoreCase) ||
                                dominanceConfig.DoesVerifyPresetCover(pair.Key.PresetKey, presetKey)))
                .OrderByDescending(pair => pair.Value.VerifiedAtUtc)
                .ThenByDescending(pair => string.Equals(pair.Key.PresetKey, presetKey, StringComparison.OrdinalIgnoreCase) ? 1 : 0)
                .Cast<KeyValuePair<(long TaskId, string PresetKey), VerifiedTreeRecord>?>()
                .FirstOrDefault();
            if (best is { } matched)
            {
                record = new PersistedVerifiedTree
                {
                    TaskId = taskId,
                    PresetKey = matched.Key.PresetKey,
                    TreeHash = matched.Value.TreeHash,
                    CommitHash = matched.Value.CommitHash,
                    PresetCommandHash = matched.Value.PresetCommandHash,
                    RunId = matched.Value.RunId,
                    VerifiedAtUtc = matched.Value.VerifiedAtUtc
                };
                return true;
            }
        }

        record = null;
        return false;
    }

    public bool HasAnyVerifiedTreeForTask(long taskId, string verifyPreset)
    {
        return TryGetVerifiedTreeRecord(taskId, verifyPreset, out _);
    }

    public async Task<MergeConflictPrecheckResult> CheckMergeConflictsBeforeTestAsync(
        long taskId,
        string? verifyPreset,
        string? filter,
        CancellationToken cancellationToken)
    {
        if (!string.IsNullOrWhiteSpace(filter))
        {
            return MergeConflictPrecheckResult.NoConflict();
        }

        IVcsWorkspaceProvider? vcsProvider = _getVcsProvider();
        if (vcsProvider is not null && !vcsProvider.Capabilities.SupportsMerge)
        {
            return MergeConflictPrecheckResult.NoConflict();
        }

        TaskDetailSnapshot? detail = _boardService.GetTaskDetail(taskId);
        if (detail is null || string.IsNullOrWhiteSpace(detail.Task.WorktreePath) || !Directory.Exists(detail.Task.WorktreePath))
        {
            return MergeConflictPrecheckResult.NoConflict();
        }

        string resolvedPreset = string.IsNullOrWhiteSpace(verifyPreset) ? detail.Task.VerifyPreset : verifyPreset.Trim();
        if (string.Equals(resolvedPreset, BoardCoreConsts.VERIFY_PRESET_SKIP, StringComparison.OrdinalIgnoreCase) ||
            VerifiedTreeReuseMatcher.IsDocsOnlyPreset(resolvedPreset))
        {
            return MergeConflictPrecheckResult.NoConflict();
        }

        return await GitMergeConflictPrechecker
            .CheckAsync(_processRunner, _boardService.Config, detail.Task.WorktreePath, cancellationToken)
            .ConfigureAwait(false);
    }

    public async Task<DocsOnlyShortcutResult> TryCheckDocsOnlyShortcutAsync(
        long taskId,
        string? filter,
        string? testTarget,
        CancellationToken cancellationToken)
    {
        if (!string.IsNullOrWhiteSpace(filter) || !string.IsNullOrWhiteSpace(testTarget))
        {
            return new DocsOnlyShortcutResult(IsDocsOnly: false, ChangedPaths: []);
        }

        TaskItem? task = _boardService.GetTask(taskId);
        if (task is null ||
            task.IsArchived ||
            task.Status is Enum_TaskStatus.Done or Enum_TaskStatus.Cancelled ||
            _boardService.WorkflowStateProbe?.IsWaitingVerify(task.Id) == true ||
            string.IsNullOrWhiteSpace(task.WorktreePath) ||
            !Directory.Exists(task.WorktreePath))
        {
            return new DocsOnlyShortcutResult(IsDocsOnly: false, ChangedPaths: []);
        }

        BoardProjectConfig effectiveConfig = BoardConfigHotReloader
            .ResolveEffectiveVerifyConfig(_boardService.Config, task.WorktreePath)
            .EffectiveConfig;

        await PrepareCandidateIfEnabledAsync(task, effectiveConfig, cancellationToken).ConfigureAwait(false);

        (bool isDocsOnly, IReadOnlyList<string> changedPaths) = await EvaluateDocsOnlyChangedPathsAsync(
            task,
            effectiveConfig,
            cancellationToken).ConfigureAwait(false);
        bool needsManualCommit = false;
        IVcsWorkspaceProvider? vcsProvider = _getVcsProvider();
        if (isDocsOnly &&
            (vcsProvider is null || vcsProvider.Capabilities.SupportsLocalCommit) &&
            !effectiveConfig.AutoStageInScopeChangesOnVerifyOrSubmit)
        {
            (bool clean, _, _) = await CaptureWorktreeTreeStateAsync(task.WorktreePath, task, cancellationToken).ConfigureAwait(false);
            needsManualCommit = !clean;
        }

        return new DocsOnlyShortcutResult(isDocsOnly, changedPaths, needsManualCommit);
    }

    public async Task<SubmitTestVerificationCheckResult> CheckTaskVerifiedForSubmitAsync(
        TaskItem task,
        CancellationToken cancellationToken)
    {
        if (!_boardService.Config.RequireTestBeforeSubmit ||
            string.Equals(task.VerifyPreset, BoardCoreConsts.VERIFY_PRESET_SKIP, StringComparison.OrdinalIgnoreCase))
        {
            return new SubmitTestVerificationCheckResult(IsAllowed: true);
        }

        if (string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            return new SubmitTestVerificationCheckResult(IsAllowed: true);
        }

        IVcsWorkspaceProvider? vcsProvider = _getVcsProvider();
        bool supportsLocalCommit = vcsProvider is null || vcsProvider.Capabilities.SupportsLocalCommit;
        (bool clean, _, string? treeHash, bool isFingerprintReliable) = await CaptureWorktreeTreeStateDetailedAsync(
            task.WorktreePath,
            task,
            cancellationToken).ConfigureAwait(false);
        if (supportsLocalCommit && (!clean || string.IsNullOrWhiteSpace(treeHash)))
        {
            // Git 模式下工作区脏/未提交时，留给后续 git 交付校验给出标准的工作区未提交报错；
            // 注意：严禁将非 Git 或仅 IsFingerprintReliable=false 的情况放行（Fail-Closed）。
            return new SubmitTestVerificationCheckResult(IsAllowed: true);
        }

        if (clean && isFingerprintReliable && !string.IsNullOrWhiteSpace(treeHash))
        {
            List<VerifiedTreeRecord> taskRecords;
            lock (_syncRoot)
            {
                taskRecords = _verifiedTrees
                    .Where(pair => pair.Key.TaskId == task.Id)
                    .Select(pair => pair.Value)
                    .ToList();
            }

            foreach (VerifiedTreeRecord record in taskRecords)
            {
                if (string.Equals(record.TreeHash, treeHash, StringComparison.OrdinalIgnoreCase))
                {
                    return new SubmitTestVerificationCheckResult(IsAllowed: true, HeadTreeHash: treeHash);
                }

                if (supportsLocalCommit &&
                    await VerifiedTreeReuseMatcher.AreDiffTreeChangesOnlyNonCodeDocsAsync(
                        _processRunner,
                        task.WorktreePath,
                        record.TreeHash,
                        treeHash,
                        cancellationToken,
                        _boardService.Config.NonCodeDocPatterns,
                        ProcessTimeoutHelper.Resolve(_boardService.Config.GitCommandTimeoutSeconds)).ConfigureAwait(false))
                {
                    return new SubmitTestVerificationCheckResult(IsAllowed: true, HeadTreeHash: treeHash);
                }
            }
        }

        BoardProjectConfig effectiveConfig = BoardConfigHotReloader
            .ResolveEffectiveVerifyConfig(_boardService.Config, task.WorktreePath)
            .EffectiveConfig;
        (bool isDocsOnly, _) = await EvaluateDocsOnlyChangedPathsAsync(task, effectiveConfig, cancellationToken)
            .ConfigureAwait(false);
        if (isDocsOnly)
        {
            return new SubmitTestVerificationCheckResult(IsAllowed: true, HeadTreeHash: treeHash);
        }

        string recommendedPreset = _boardService.Config.VerifyPresets.ContainsKey("affected")
            ? "affected"
            : BoardCoreConsts.VERIFY_PRESET_DEFAULT;
        string treeSummary = string.IsNullOrWhiteSpace(treeHash)
            ? "unknown"
            : treeHash[..Math.Min(12, treeHash.Length)];
        return new SubmitTestVerificationCheckResult(
            IsAllowed: false,
            HeadTreeHash: treeHash,
            RecommendedPreset: recommendedPreset,
            BlockReason: $"提交前校验未通过：当前提交（tree {treeSummary}）尚未通过任何托管测试预设。请先执行 `agentboard test run {task.Id} --preset \"{recommendedPreset}\" --wait`（或默认预设）验证并修复受影响的旧测试后再提交。");
    }

    public async Task PrepareCandidateIfEnabledAsync(
        TaskItem task,
        BoardProjectConfig effectiveConfig,
        CancellationToken cancellationToken)
    {
        IVcsWorkspaceProvider? vcsProvider = _getVcsProvider();
        if (vcsProvider is null ||
            !effectiveConfig.AutoStageInScopeChangesOnVerifyOrSubmit ||
            !vcsProvider.Capabilities.SupportsAutoStageCommit)
        {
            return;
        }

        IReadOnlyList<string> approvedExcludedExemptions = _boardService.Governance?.GetApprovedExcludedScopeExemptions(task.Id) ?? [];
        VcsPrepareCandidateResult prepResult = await vcsProvider.PrepareCandidateAsync(
            task,
            commitSummary: null,
            task.AllowedScopes,
            task.ExcludedScopes,
            approvedExcludedExemptions,
            cancellationToken).ConfigureAwait(false);
        if (prepResult.AutoCommitted && !string.IsNullOrWhiteSpace(prepResult.Notice))
        {
            _boardService.AppendTaskNotice(task.Id, prepResult.Notice);
        }
    }

    public async Task<(bool IsDocsOnly, IReadOnlyList<string> ChangedPaths)> EvaluateDocsOnlyChangedPathsAsync(
        TaskItem task,
        BoardProjectConfig effectiveConfig,
        CancellationToken cancellationToken)
    {
        IReadOnlyList<string> changedPaths = await SmartTestStepExpander
            .CollectChangedPathsAsync(task.WorktreePath!, effectiveConfig, _processRunner, cancellationToken, _getVcsProvider(), task)
            .ConfigureAwait(false);
        bool isDocsOnly = changedPaths.Count > 0 &&
            NonCodePathClassifier.AreAllNonCodeDocPaths(changedPaths, effectiveConfig.NonCodeDocPatterns);
        return (isDocsOnly, changedPaths);
    }

    public async Task<(bool IsClean, string? CommitHash, string? TreeHash)> CaptureWorktreeTreeStateAsync(
        string worktreePath,
        TaskItem? task = null,
        CancellationToken cancellationToken = default)
    {
        (bool clean, string? commitHash, string? treeHash, bool isFingerprintReliable) =
            await CaptureWorktreeTreeStateDetailedAsync(worktreePath, task, cancellationToken).ConfigureAwait(false);
        return (clean && isFingerprintReliable, commitHash, treeHash);
    }

    private async Task<(bool IsClean, string? CommitHash, string? TreeHash, bool IsFingerprintReliable)> CaptureWorktreeTreeStateDetailedAsync(
        string worktreePath,
        TaskItem? task = null,
        CancellationToken cancellationToken = default)
    {
        IVcsWorkspaceProvider? vcsProvider = _getVcsProvider();
        if (vcsProvider is not null && (!vcsProvider.Capabilities.SupportsLocalCommit || vcsProvider.Capabilities.UsesInPlaceWorkspace))
        {
            try
            {
                TaskItem targetTask = task ?? new TaskItem { WorktreePath = worktreePath };
                VcsCandidateSnapshot snap = await vcsProvider.CaptureCandidateAsync(targetTask, cancellationToken).ConfigureAwait(false);
                bool clean = snap.IsClean && snap.DirtyFiles.Count == 0;
                return (clean, snap.CommitOrRevision, snap.Fingerprint, snap.IsFingerprintReliable);
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                throw;
            }
            catch
            {
                return (false, null, null, false);
            }
        }

        try
        {
            TimeSpan gitTimeout = ProcessTimeoutHelper.Resolve(_boardService.Config.GitCommandTimeoutSeconds);
            CommandExecutionResult statusRes = await _processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["status", "--porcelain"],
                worktreePath,
                gitTimeout,
                cancellationToken).ConfigureAwait(false);

            bool clean = statusRes.Succeeded && string.IsNullOrWhiteSpace(statusRes.StandardOutput);

            CommandExecutionResult headRes = await _processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["rev-parse", "HEAD"],
                worktreePath,
                gitTimeout,
                cancellationToken).ConfigureAwait(false);

            CommandExecutionResult treeRes = await _processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["rev-parse", "HEAD^{tree}"],
                worktreePath,
                gitTimeout,
                cancellationToken).ConfigureAwait(false);

            string? commitHash = headRes.Succeeded ? headRes.StandardOutput.Trim() : null;
            string? treeHash = treeRes.Succeeded ? treeRes.StandardOutput.Trim() : null;
            bool reliable = clean && !string.IsNullOrWhiteSpace(treeHash);
            return (clean, commitHash, treeHash, reliable);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch
        {
            return (false, null, null, false);
        }
    }

    internal async Task<(bool ReusableForMerge, string? VerifiedTreeHash, string? VerifiedCommitHash)> EvaluatePostRunTreeReusabilityAsync(
        TestQueueEntry entry,
        TaskItem? entryTask,
        StringBuilder fullLog,
        CancellationToken cancellationToken)
    {
        bool reusableForMerge = false;
        string? verifiedTreeHash = null;
        string? verifiedCommitHash = null;

        (bool postClean, string? postCommitHash, string? postTreeHash) = await CaptureWorktreeTreeStateAsync(
            entry.WorkingDirectory,
            entryTask,
            cancellationToken).ConfigureAwait(false);
        if (postClean && !string.IsNullOrWhiteSpace(postTreeHash))
        {
            IVcsWorkspaceProvider? vcsProvider = _getVcsProvider();
            if (string.Equals(entry.TreeHash, postTreeHash, StringComparison.OrdinalIgnoreCase))
            {
                reusableForMerge = true;
                verifiedTreeHash = postTreeHash;
                verifiedCommitHash = !string.IsNullOrWhiteSpace(postCommitHash) ? postCommitHash : entry.CommitHash;
            }
            else if ((vcsProvider is null || vcsProvider.Capabilities.SupportsLocalCommit) &&
                     await VerifiedTreeReuseMatcher.AreDiffTreeChangesOnlyNonCodeDocsAsync(
                         _processRunner,
                         entry.WorkingDirectory,
                         entry.TreeHash!,
                         postTreeHash,
                         cancellationToken,
                         _boardService.Config.NonCodeDocPatterns,
                         ProcessTimeoutHelper.Resolve(_boardService.Config.GitCommandTimeoutSeconds)).ConfigureAwait(false))
            {
                reusableForMerge = true;
                verifiedTreeHash = postTreeHash;
                verifiedCommitHash = !string.IsNullOrWhiteSpace(postCommitHash) ? postCommitHash : entry.CommitHash;
                fullLog.AppendLine("[GitAfter] 测试期间仅非代码文档变更，仍保持已验证代码树缓存有效。");
            }
        }

        fullLog.AppendLine($"[GitAfter] clean={postClean} tree={postTreeHash ?? "-"} commit={verifiedCommitHash ?? "-"} reusableForMerge={reusableForMerge}");
        return (reusableForMerge, verifiedTreeHash, verifiedCommitHash);
    }

    internal bool TryValidateTaskLeaseSync(TestQueueEntry entry, out TaskItem? task, out string? mismatchReason)
    {
        task = _boardService.GetTask(entry.TaskId);
        if (task is null)
        {
            mismatchReason = $"工单 #{entry.TaskId} 已不存在，取消残留托管测试。";
            return false;
        }

        if (task.IsArchived || task.Status is Enum_TaskStatus.Done or Enum_TaskStatus.Cancelled)
        {
            mismatchReason = $"工单 #{entry.TaskId} 已处于终态（{task.Status}），取消残留托管测试。";
            return false;
        }

        if (task.Status == Enum_TaskStatus.Waiting && task.WaitKind == Enum_WaitKind.UserPaused)
        {
            mismatchReason = $"工单 #{entry.TaskId} 当前处于休眠挂起状态，取消或延后托管测试以避免越权占用工作区。";
            return false;
        }

        if (string.IsNullOrWhiteSpace(task.WorktreePath) ||
            !Directory.Exists(entry.WorkingDirectory) ||
            !string.Equals(
                TestQueuePersistenceWorker.NormalizeDirectoryPath(task.WorktreePath),
                TestQueuePersistenceWorker.NormalizeDirectoryPath(entry.WorkingDirectory),
                StringComparison.OrdinalIgnoreCase))
        {
            mismatchReason = $"工单 #{entry.TaskId} 绑定工作区已变更或已释放，取消残留托管测试。";
            return false;
        }

        IVcsWorkspaceProvider? vcsProvider = _getVcsProvider();
        bool isGitMode = vcsProvider is null || vcsProvider.Capabilities.SupportsLocalCommit;
        if (isGitMode &&
            !string.IsNullOrWhiteSpace(entry.ExpectedBranchName) &&
            !string.Equals(task.BranchName?.Trim(), entry.ExpectedBranchName, StringComparison.OrdinalIgnoreCase))
        {
            mismatchReason = $"工单 #{entry.TaskId} 绑定分支已变更（预期 {entry.ExpectedBranchName}，实际 {task.BranchName ?? "-"}），取消残留托管测试。";
            return false;
        }

        mismatchReason = null;
        return true;
    }

    internal async Task<(bool Valid, TaskItem? Task, string? Reason)> ValidateTaskLeaseAsync(
        TestQueueEntry entry,
        CancellationToken cancellationToken)
    {
        if (!TryValidateTaskLeaseSync(entry, out TaskItem? task, out string? syncReason))
        {
            return (false, task, syncReason);
        }

        IVcsWorkspaceProvider? vcsProvider = _getVcsProvider();
        if (vcsProvider is not null)
        {
            bool hasActive;
            try
            {
                hasActive = await vcsProvider.HasActiveWorkspaceAsync(task!, cancellationToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
                return (false, task, entry.CancelReason ?? $"工单 #{entry.TaskId} 托管测试已被取消。");
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "校验工单 #{TaskId} 活动工作区租约失败", entry.TaskId);
                hasActive = false;
            }

            if (!hasActive)
            {
                return (false, task, $"工单 #{entry.TaskId} 已不再持有有效工作区租约（VCS 校验未通过），取消残留托管测试。");
            }
        }

        return (true, task, null);
    }

    public static IReadOnlyList<string> MergeDiscoveredTestRoots(
        string? repoRoot,
        string? workingDirectory,
        SmartTestConfig? smartTestConfig)
    {
        List<string> merged = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);

        void CollectFrom(string? dir)
        {
            if (string.IsNullOrWhiteSpace(dir) || !Directory.Exists(dir))
            {
                return;
            }

            foreach (string root in SmartTestPresetResolver.DiscoverTestProjectRoots(dir, smartTestConfig))
            {
                if (!string.IsNullOrWhiteSpace(root) && seen.Add(root))
                {
                    merged.Add(root);
                }
            }
        }

        CollectFrom(repoRoot);
        if (!string.IsNullOrWhiteSpace(workingDirectory) &&
            !string.Equals(
                TestQueuePersistenceWorker.NormalizeDirectoryPath(workingDirectory),
                TestQueuePersistenceWorker.NormalizeDirectoryPath(repoRoot ?? string.Empty),
                StringComparison.OrdinalIgnoreCase))
        {
            CollectFrom(workingDirectory);
        }

        return merged;
    }

    internal static bool ContainsHeavyBuildOrTestStep(IReadOnlyList<TestRunStepSpec> steps)
    {
        foreach (TestRunStepSpec step in steps)
        {
            if (string.Equals(step.Executable, DOTNET_EXECUTABLE, StringComparison.OrdinalIgnoreCase) &&
                step.Arguments is { Count: > 0 } &&
                (string.Equals(step.Arguments[0], "build", StringComparison.OrdinalIgnoreCase) ||
                 string.Equals(step.Arguments[0], "test", StringComparison.OrdinalIgnoreCase)))
            {
                return true;
            }

            string commandText = !string.IsNullOrWhiteSpace(step.ShellCommand)
                ? step.ShellCommand
                : step.DisplayCommand;
            if (commandText.Contains("dotnet build", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("dotnet test", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("pytest", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("vitest", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("jest", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("cargo test", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("cargo build", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("go test", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("npm test", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("pnpm test", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("yarn test", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("mvn test", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("gradle test", StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return false;
    }

    internal (Enum_TestRunKind Kind, List<TestRunStepSpec> Steps) BuildSteps(
        string resolvedPreset,
        string? normalizedFilter,
        string? normalizedTarget,
        string? workingDirectory,
        BoardProjectConfig? overrideConfig = null)
    {
        BoardProjectConfig cfg = overrideConfig ?? _boardService.Config;
        if (normalizedFilter is not null)
        {
            string? customTemplate = cfg.SmartTest?.FilterCommandTemplate;
            if (!string.IsNullOrWhiteSpace(customTemplate))
            {
                string renderedTarget = !string.IsNullOrWhiteSpace(normalizedTarget)
                    ? normalizedTarget
                    : (!string.IsNullOrWhiteSpace(cfg.DefaultTestTarget)
                        ? cfg.DefaultTestTarget.Trim()
                        : string.Empty);
                string cmd = customTemplate.Trim()
                    .Replace("{filter}", normalizedFilter, StringComparison.OrdinalIgnoreCase)
                    .Replace("{target}", renderedTarget, StringComparison.OrdinalIgnoreCase)
                    .Trim();
                return (Enum_TestRunKind.Filtered,
                [
                    new TestRunStepSpec
                    {
                        DisplayCommand = cmd,
                        ShellCommand = cmd
                    }
                ]);
            }

            string target = ResolveDefaultFilterTestTarget(normalizedTarget, workingDirectory, cfg);
            return (Enum_TestRunKind.Filtered,
            [
                new TestRunStepSpec
                {
                    DisplayCommand = $"dotnet build {target}",
                    Executable = DOTNET_EXECUTABLE,
                    Arguments = ["build", target]
                },
                new TestRunStepSpec
                {
                    DisplayCommand = $"dotnet test {target} --no-build --filter \"{normalizedFilter}\"",
                    Executable = DOTNET_EXECUTABLE,
                    Arguments = ["test", target, "--no-build", "--filter", normalizedFilter]
                }
            ]);
        }

        List<TestRunStepSpec> steps = cfg
            .ResolveVerifyCommands(resolvedPreset)
            .Where(cmd => !string.IsNullOrWhiteSpace(cmd))
            .Select(cmd => new TestRunStepSpec
            {
                DisplayCommand = cmd.Trim(),
                ShellCommand = cmd.Trim()
            })
            .ToList();

        if (steps.Count == 0)
        {
            throw new InvalidOperationException($"验证预设 '{resolvedPreset}' 未配置任何可执行命令。");
        }

        return (Enum_TestRunKind.Preset, steps);
    }

    private string ResolveDefaultFilterTestTarget(string? normalizedTarget, string? workingDirectory, BoardProjectConfig? overrideConfig = null)
    {
        BoardProjectConfig cfg = overrideConfig ?? _boardService.Config;
        if (!string.IsNullOrWhiteSpace(normalizedTarget))
        {
            return normalizedTarget;
        }

        if (!string.IsNullOrWhiteSpace(cfg.DefaultTestTarget))
        {
            return cfg.DefaultTestTarget.Trim();
        }

        string? searchRoot = !string.IsNullOrWhiteSpace(workingDirectory) && Directory.Exists(workingDirectory)
            ? workingDirectory
            : (!string.IsNullOrWhiteSpace(_boardService.Config.RepositoryRoot) && Directory.Exists(_boardService.Config.RepositoryRoot)
                ? _boardService.Config.RepositoryRoot
                : null);

        if (!string.IsNullOrWhiteSpace(searchRoot))
        {
            string? detected = TryDetectDotnetTarget(searchRoot);
            if (!string.IsNullOrWhiteSpace(detected))
            {
                return detected;
            }
        }

        return DEFAULT_FALLBACK_TEST_TARGET;
    }

    private static string? TryDetectDotnetTarget(string rootDir)
    {
        try
        {
            string? rootSln = Directory.EnumerateFiles(rootDir, "*.sln", SearchOption.TopDirectoryOnly)
                .Concat(Directory.EnumerateFiles(rootDir, "*.slnx", SearchOption.TopDirectoryOnly))
                .OrderBy(p => p, StringComparer.OrdinalIgnoreCase)
                .FirstOrDefault();
            if (!string.IsNullOrWhiteSpace(rootSln))
            {
                return Path.GetRelativePath(rootDir, rootSln).Replace('\\', '/');
            }

            foreach (string subDir in Directory.EnumerateDirectories(rootDir).OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
            {
                string dirName = Path.GetFileName(subDir);
                if (dirName.StartsWith('.') ||
                    string.Equals(dirName, "node_modules", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(dirName, "bin", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(dirName, "obj", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(dirName, "local", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(dirName, "Temp", StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                string? childSln = Directory.EnumerateFiles(subDir, "*.sln", SearchOption.TopDirectoryOnly)
                    .Concat(Directory.EnumerateFiles(subDir, "*.slnx", SearchOption.TopDirectoryOnly))
                    .OrderBy(p => p, StringComparer.OrdinalIgnoreCase)
                    .FirstOrDefault();
                if (!string.IsNullOrWhiteSpace(childSln))
                {
                    return Path.GetRelativePath(rootDir, childSln).Replace('\\', '/');
                }
            }
        }
        catch
        {
            // 自动探测失败时退化为当前目录 "."。
        }

        return null;
    }

    private BoardProjectConfig ResolveEffectiveDominanceConfig(BoardProjectConfig? overrideConfig)
    {
        if (overrideConfig is not null)
        {
            return overrideConfig;
        }

        return BoardConfigHotReloader.ResolveEffectiveVerifyConfig(_boardService.Config, _boardService.Config.RepositoryRoot).EffectiveConfig;
    }

    private sealed record VerifiedTreeRecord(
        string TreeHash,
        string? CommitHash,
        string RunId,
        DateTimeOffset VerifiedAtUtc,
        long EnqueueSequence = 0,
        string? PresetCommandHash = null);
}

public sealed record DocsOnlyShortcutResult(
    bool IsDocsOnly,
    IReadOnlyList<string> ChangedPaths,
    bool NeedsManualCommit = false);
