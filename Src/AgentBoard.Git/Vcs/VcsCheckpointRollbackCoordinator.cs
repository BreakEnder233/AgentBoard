using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// 全 6-VCS 检查点保存/差异/指纹与回滚公共协作器（模板方法 + VCS 策略钩子）：
/// 统一参数校验、Manifest 加载、Dry-Run CAS blob 预检、人工分叉（WORKSPACE_DIVERGED）保护、
/// CAS 写回骨架与回滚后受控状态持久化；各 VCS 通过强类型策略钩子 100% 保留独有安全不变量：
/// - Git：PreExistingUntracked 保护 + git cat-file -e 可达性预检 + git reset --mixed / 批处理 checkout；
/// - SVN：PreExistingDirty 严禁 svn revert + svn revert --depth=empty + _watcherRegistry 暂停/恢复；
/// - Directory：manifest.Entries / StatIndex 基线核验与恢复 + _watcherRegistry 暂停/恢复。
/// </summary>
internal sealed class VcsCheckpointRollbackCoordinator
{
    internal sealed class RollbackExecutionState
    {
        public required string WorkDir { get; init; }
        public required string? CurrentGitHeadCommit { get; init; }
        public required Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> CurrentDelta { get; init; }
        public List<string> RestoredFiles { get; } = [];
        public List<string> DeletedFiles { get; } = [];
        public List<string> UnchangedFiles { get; } = [];
        public List<string> PathsToRemoveDirty { get; } = [];
        public string? RestoredGitHeadCommit { get; set; }
    }

    internal sealed record PostRollbackTrackedState(
        string Fingerprint,
        string? GitHeadCommit,
        IReadOnlyDictionary<string, string> TrackedFiles);

    internal sealed class RollbackStrategy<TContext>
    {
        public Func<CancellationToken, Task<TContext>>? PrepareBeforeIdCheckAsync { get; init; }
        public required Func<TContext?, VcsCheckpointStore.VcsCheckpointManifest, CancellationToken, Task<(TContext Context, RollbackExecutionState State)>> CollectStateAsync { get; init; }
        public required Func<TContext, VcsCheckpointStore.VcsCheckpointManifest, RollbackExecutionState, CancellationToken, Task<VcsCheckpointRollbackResult?>> PreflightBaselineAsync { get; init; }
        public Action<TContext>? BeginMutationScope { get; init; }
        public Action<TContext, RollbackExecutionState>? EndMutationScope { get; init; }
        public required Func<TContext, VcsCheckpointStore.VcsCheckpointManifest, RollbackExecutionState, CancellationToken, Task<VcsCheckpointRollbackResult?>> RestoreNonCheckpointFilesAsync { get; init; }
        public Func<TContext, string, bool>? ShouldSkipDeltaPath { get; init; }
        public bool PreserveLastWriteTicksOnDeltaWrite { get; init; } = true;
        public bool TrackDeletedDeltaPathsAsDirtyRemoved { get; init; }
        public Func<TContext, VcsCheckpointStore.VcsCheckpointManifest, RollbackExecutionState, CancellationToken, Task<PostRollbackTrackedState>>? ResolvePostRollbackTrackedStateAsync { get; init; }
    }

    private readonly VcsCheckpointStore _checkpointStore;

    public VcsCheckpointRollbackCoordinator(VcsCheckpointStore checkpointStore)
    {
        _checkpointStore = checkpointStore;
    }

    public Task<VcsCheckpointInfo> SaveAsync(
        long taskId,
        string? label,
        Enum_WorkspaceIsolationMode isolationMode,
        string baselineId,
        string? gitHeadCommit,
        IReadOnlyDictionary<string, VcsCheckpointStore.CheckpointCaptureFile> deltaFiles,
        CancellationToken cancellationToken)
        => _checkpointStore.SaveAsync(taskId, label, isolationMode, baselineId, gitHeadCommit, deltaFiles, cancellationToken);

    public Task<IReadOnlyList<VcsCheckpointInfo>> ListAsync(long taskId, CancellationToken cancellationToken)
        => _checkpointStore.ListAsync(taskId, cancellationToken);

    public Task<VcsCheckpointDiffResult> DiffAsync(
        long taskId,
        string? fromCheckpointId,
        int maxBytes,
        string baselineId,
        string? currentGitHeadCommit,
        IReadOnlyDictionary<string, VcsCheckpointStore.CheckpointCaptureFile> deltaFiles,
        Func<string, CancellationToken, Task<byte[]?>> readBaselineBytesAsync,
        Func<string, CancellationToken, Task<byte[]?>> readCurrentBytesAsync,
        CancellationToken cancellationToken)
        => _checkpointStore.BuildDiffAsync(
            taskId,
            fromCheckpointId,
            maxBytes,
            baselineId,
            currentGitHeadCommit,
            deltaFiles,
            readBaselineBytesAsync,
            readCurrentBytesAsync,
            cancellationToken);

    public static async Task<string> ComputeFingerprintAsync(
        string? gitHeadCommit,
        IReadOnlyDictionary<string, VcsCheckpointStore.CheckpointCaptureFile> deltaFiles,
        CancellationToken cancellationToken)
    {
        VcsCheckpointStore.WorkspaceStateSnapshot state = await VcsCheckpointStore
            .ComputeWorkspaceStateAsync(gitHeadCommit, deltaFiles, cancellationToken)
            .ConfigureAwait(false);
        return state.Fingerprint;
    }

    public async Task<VcsCheckpointRollbackResult> ExecuteRollbackAsync<TContext>(
        TaskItem task,
        string checkpointId,
        VcsCheckpointRollbackOptions? options,
        RollbackStrategy<TContext> strategy,
        CancellationToken cancellationToken)
    {
        TContext? preContext = default;
        if (strategy.PrepareBeforeIdCheckAsync is not null)
        {
            preContext = await strategy.PrepareBeforeIdCheckAsync(cancellationToken).ConfigureAwait(false);
        }

        if (string.IsNullOrWhiteSpace(checkpointId))
        {
            return new VcsCheckpointRollbackResult
            {
                Succeeded = false,
                CheckpointId = checkpointId ?? string.Empty,
                ErrorCode = "CHECKPOINT_NOT_FOUND",
                ErrorMessage = "检查点 ID 不能为空。"
            };
        }

        string trimmedId = checkpointId.Trim();
        VcsCheckpointStore.VcsCheckpointManifest? cp = await _checkpointStore
            .LoadManifestAsync(task.Id, trimmedId, cancellationToken)
            .ConfigureAwait(false);
        if (cp is null)
        {
            return new VcsCheckpointRollbackResult
            {
                Succeeded = false,
                CheckpointId = trimmedId,
                ErrorCode = "CHECKPOINT_NOT_FOUND",
                ErrorMessage = $"[CHECKPOINT_NOT_FOUND] 未找到工单 #{task.Id} 的检查点 '{trimmedId}'。"
            };
        }

        // Dry-Run Step 1: 校验 CAS blob 完整性（零写入）。
        List<string> missingBlobs = [];
        foreach (VcsCheckpointStore.VcsCheckpointDeltaEntry entry in cp.DeltaFromBaseline.Values)
        {
            if (entry.ChangeKind != VcsFileChangeKind.Deleted && !_checkpointStore.HasBlob(task.Id, entry.BlobSha256))
            {
                missingBlobs.Add(entry.RelativePath);
            }
        }

        if (missingBlobs.Count > 0)
        {
            return new VcsCheckpointRollbackResult
            {
                Succeeded = false,
                CheckpointId = trimmedId,
                ErrorCode = "CHECKPOINT_BLOB_MISSING",
                ErrorMessage = $"[CHECKPOINT_BLOB_MISSING] 检查点 '{trimmedId}' 缺少以下文件的 CAS 内容对象：{string.Join("、", missingBlobs.Take(8))}",
                MissingBaselineFiles = missingBlobs
            };
        }

        (TContext ctx, RollbackExecutionState state) = await strategy
            .CollectStateAsync(preContext, cp, cancellationToken)
            .ConfigureAwait(false);

        // Dry-Run Step 2: 回滚前人工分叉核验（零写入，WORKSPACE_DIVERGED）。
        VcsCheckpointStore.WorkspaceStateSnapshot currentState = await VcsCheckpointStore
            .ComputeWorkspaceStateAsync(state.CurrentGitHeadCommit, state.CurrentDelta, cancellationToken)
            .ConfigureAwait(false);
        VcsCheckpointStore.RollbackDivergenceEvaluation divergence = await _checkpointStore
            .EvaluateRollbackDivergenceAsync(task.Id, cp, currentState, options, cancellationToken)
            .ConfigureAwait(false);
        if (divergence.Blocked)
        {
            return new VcsCheckpointRollbackResult
            {
                Succeeded = false,
                CheckpointId = trimmedId,
                ErrorCode = "WORKSPACE_DIVERGED",
                ErrorMessage = divergence.ErrorMessage,
                ExpectedWorkspaceFingerprint = divergence.ExpectedFingerprint,
                CurrentWorkspaceFingerprint = divergence.CurrentFingerprint,
                DivergedFiles = divergence.DivergedFiles,
                DivergenceBlocked = true
            };
        }

        // Dry-Run Step 3: VCS 专属基线可用性预检（零写入）。
        VcsCheckpointRollbackResult? preflightFailure = await strategy
            .PreflightBaselineAsync(ctx, cp, state, cancellationToken)
            .ConfigureAwait(false);
        if (preflightFailure is not null)
        {
            return preflightFailure;
        }

        // Execution Phase: VCS 专属非检查点文件基线还原 + 公共 CAS Delta 写回。
        strategy.BeginMutationScope?.Invoke(ctx);
        try
        {
            VcsCheckpointRollbackResult? baselineFailure = await strategy
                .RestoreNonCheckpointFilesAsync(ctx, cp, state, cancellationToken)
                .ConfigureAwait(false);
            if (baselineFailure is not null)
            {
                return baselineFailure;
            }

            foreach (string rel in cp.DeltaFromBaseline.Keys.OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
            {
                if (strategy.ShouldSkipDeltaPath?.Invoke(ctx, rel) == true)
                {
                    continue;
                }

                VcsCheckpointStore.VcsCheckpointDeltaEntry entry = cp.DeltaFromBaseline[rel];
                string targetPath = VcsFileSystemHelper.ResolveSafeTargetPath(state.WorkDir, rel);
                if (entry.ChangeKind == VcsFileChangeKind.Deleted)
                {
                    if (VcsFileSystemHelper.DeleteFileAndPruneEmptyParents(targetPath, state.WorkDir))
                    {
                        state.DeletedFiles.Add(rel);
                    }
                    else
                    {
                        state.UnchangedFiles.Add(rel);
                    }

                    if (strategy.TrackDeletedDeltaPathsAsDirtyRemoved)
                    {
                        state.PathsToRemoveDirty.Add(rel);
                    }
                    continue;
                }

                if (File.Exists(targetPath) &&
                    !string.IsNullOrEmpty(entry.BlobSha256) &&
                    string.Equals(TaskGovernanceService.ComputeFileSha256(targetPath), entry.BlobSha256, StringComparison.OrdinalIgnoreCase))
                {
                    state.UnchangedFiles.Add(rel);
                    continue;
                }

                byte[]? blobBytes = await _checkpointStore.ReadBlobBytesAsync(task.Id, entry.BlobSha256, cancellationToken).ConfigureAwait(false);
                if (blobBytes is null)
                {
                    return new VcsCheckpointRollbackResult
                    {
                        Succeeded = false,
                        CheckpointId = trimmedId,
                        RestoredGitHeadCommit = state.RestoredGitHeadCommit,
                        ErrorCode = "CHECKPOINT_BLOB_MISSING",
                        ErrorMessage = $"[CHECKPOINT_BLOB_MISSING] 无法读取检查点文件 '{rel}' 的 CAS 内容对象。"
                    };
                }

                await VcsFileSystemHelper.WriteBytesWithParentDirAsync(
                    targetPath,
                    blobBytes,
                    entry.LastWriteTicksUtc,
                    strategy.PreserveLastWriteTicksOnDeltaWrite,
                    cancellationToken).ConfigureAwait(false);
                state.RestoredFiles.Add(rel);
            }
        }
        finally
        {
            strategy.EndMutationScope?.Invoke(ctx, state);
        }

        PostRollbackTrackedState postState = strategy.ResolvePostRollbackTrackedStateAsync is not null
            ? await strategy.ResolvePostRollbackTrackedStateAsync(ctx, cp, state, cancellationToken).ConfigureAwait(false)
            : new PostRollbackTrackedState(
                cp.Fingerprint,
                cp.GitHeadCommit,
                VcsCheckpointStore.BuildTrackedFilesFromManifest(cp));

        await _checkpointStore.RecordTrackedStateAfterRollbackAsync(
            task.Id,
            cp.CheckpointId,
            postState.Fingerprint,
            postState.GitHeadCommit,
            postState.TrackedFiles,
            cancellationToken).ConfigureAwait(false);

        return new VcsCheckpointRollbackResult
        {
            Succeeded = true,
            CheckpointId = trimmedId,
            RestoredGitHeadCommit = state.RestoredGitHeadCommit,
            ExpectedWorkspaceFingerprint = divergence.ExpectedFingerprint,
            CurrentWorkspaceFingerprint = postState.Fingerprint,
            DivergedFiles = divergence.DivergedFiles,
            DivergenceBlocked = false,
            RestoredFiles = state.RestoredFiles,
            DeletedFiles = state.DeletedFiles,
            UnchangedFiles = state.UnchangedFiles
        };
    }
}
