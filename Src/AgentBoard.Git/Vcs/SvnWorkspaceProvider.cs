using System.Collections.Concurrent;
using System.Diagnostics;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// SVN 工作副本的 VCS 中立层提供者：
/// 小/中仓库沿用 <see cref="DirectorySnapshotWorkspaceProvider"/> + `svn export` 全量隔离；
/// 超大仓库自动切换为「原地受影响文件备份」模式（跳过 `svn export`，串行执行与测试，预备份既改脏文件与批准范围文件，取消时自动还原/`svn revert`）。
/// </summary>
public sealed partial class SvnWorkspaceProvider : IVcsWorkspaceProvider, IDisposable
{
    private static readonly TimeSpan ProbeCacheTtl = TimeSpan.FromSeconds(30);

    private readonly BoardProjectConfig _config;
    private readonly IProcessRunner _processRunner;
    private readonly DirectorySnapshotWorkspaceProvider _snapshotEngine;
    private readonly VcsCheckpointStore _checkpointStore;
    private readonly ILogger<SvnWorkspaceProvider> _logger;
    private readonly Lock _probeLock = new();
    private readonly InPlaceLeaseLockStore _leaseLockStore;
    private readonly InPlaceFileWatcherRegistry _watcherRegistry = new();
    private WorkspaceSizeProbeResult? _cachedProbe;
    private DateTimeOffset _cachedProbeAtUtc;

    internal Func<TimeSpan, CancellationToken, Task> TransientNetworkRetryDelayAsync { get; set; } =
        static (delay, ct) => Task.Delay(delay, ct);

    public SvnWorkspaceProvider(
        BoardProjectConfig config,
        IProcessRunner processRunner,
        ILogger<SvnWorkspaceProvider>? logger = null)
    {
        _config = config;
        _processRunner = processRunner;
        _logger = logger ?? NullLogger<SvnWorkspaceProvider>.Instance;
        _snapshotEngine = new DirectorySnapshotWorkspaceProvider(config, VcsCapabilities.SvnDefault);
        _checkpointStore = new VcsCheckpointStore(config, Enum_VcsKind.Svn);
        _leaseLockStore = new InPlaceLeaseLockStore(config, "active-svn-inplace.json");
    }

    public void Dispose()
    {
        _watcherRegistry.Dispose();
        _snapshotEngine.Dispose();
    }

    public VcsCapabilities Capabilities
    {
        get
        {
            WorkspaceSizeProbeResult probe = GetEffectiveProbe(forceRefresh: false, CancellationToken.None);
            return VcsCapabilities.SvnDefault.WithIsolationMode(probe.EffectiveMode, probe.Reason);
        }
    }

    public void InvalidateIsolationModeCache()
    {
        lock (_probeLock)
        {
            _cachedProbe = null;
        }
        _snapshotEngine.InvalidateIsolationModeCache();
    }

    public async Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken)
    {
        string? svnRev = await TryGetSvnRevisionAsync(cancellationToken).ConfigureAwait(false);
        WorkspaceSizeProbeResult probe = GetEffectiveProbe(forceRefresh: refreshRemote, cancellationToken);
        if (probe.EffectiveMode == Enum_WorkspaceIsolationMode.InPlaceBackup)
        {
            // 无工单上下文无法按 AllowedScopes 收敛路径；InPlaceBackup 模式跳过全仓 svn status，仅用 svn info 修订号生成基线标识。
            return string.IsNullOrWhiteSpace(svnRev)
                ? "svn-inplace"
                : $"r{svnRev}:inplace";
        }

        string? dirId = await _snapshotEngine.GetBaselineIdAsync(refreshRemote, cancellationToken).ConfigureAwait(false);
        return string.IsNullOrWhiteSpace(svnRev)
            ? (dirId ?? "svn-local")
            : $"r{svnRev}:{dirId ?? "snap"}";
    }

    public async Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
    {
        if (!string.IsNullOrWhiteSpace(task.BaseBranchOverride))
        {
            throw new InvalidOperationException(
                $"[WORKFLOW_VCS_BRANCH_UNSUPPORTED] 当前仓库 VCS 模式（{Capabilities.VcsKind}）不支持自定义基线分支 baseBranchOverride='{task.BaseBranchOverride.Trim()}'。");
        }

        WorkspaceSizeProbeResult probe = GetEffectiveProbe(forceRefresh: true, cancellationToken);
        if (probe.EffectiveMode == Enum_WorkspaceIsolationMode.InPlaceBackup)
        {
            return await IsolateInPlaceBackupAsync(task, probe, cancellationToken).ConfigureAwait(false);
        }

        string? svnRev = await TryGetSvnRevisionAsync(cancellationToken).ConfigureAwait(false);
        bool trySvnExport = task.AllowedScopes.Count == 0;

        if (trySvnExport)
        {
            string isolatedPath = _snapshotEngine.GetIsolatedWorkspacePath(task.Id);
            if (Directory.Exists(isolatedPath) &&
                !RepositorySizeProber.IsSameOrAncestorPath(isolatedPath, _config.RepositoryRoot))
            {
                try { Directory.Delete(isolatedPath, recursive: true); } catch { }
            }

            CommandExecutionResult exportRes = await _processRunner.RunAsync(
                GitConsts.SVN_EXECUTABLE,
                ["export", "--force", _config.RepositoryRoot, isolatedPath],
                _config.RepositoryRoot,
                ResolveSvnCommandTimeout(),
                cancellationToken).ConfigureAwait(false);

            if (exportRes.Succeeded && Directory.Exists(isolatedPath))
            {
                try
                {
                    string baselineId = string.IsNullOrWhiteSpace(svnRev) ? "svn-export" : $"r{svnRev}";
                    var manifest = _snapshotEngine.BuildAndSaveManifestFromExistingWorkspace(
                        task.Id,
                        isolatedPath,
                        baselineIdOverride: baselineId,
                        cancellationToken);
                    return new VcsWorkspaceLease
                    {
                        WorkspacePath = isolatedPath,
                        BaselineId = manifest.BaselineId,
                        MetadataPath = _snapshotEngine.GetManifestPath(task.Id)
                    };
                }
                catch (RepositorySizeProber.SnapshotLimitExceededException ex) when (_config.WorkspaceIsolationMode == Enum_WorkspaceIsolationMode.Auto)
                {
                    if (!RepositorySizeProber.IsSameOrAncestorPath(isolatedPath, _config.RepositoryRoot))
                    {
                        try { Directory.Delete(isolatedPath, recursive: true); } catch { }
                    }
                    WorkspaceSizeProbeResult escalated = new(
                        Enum_WorkspaceIsolationMode.InPlaceBackup,
                        ExceededLimit: true,
                        SampledFiles: _config.SnapshotMaxFiles + 1,
                        SampledBytes: _config.SnapshotMaxTotalBytes + 1,
                        ex.Message);
                    UpdateCachedProbe(escalated);
                    return await IsolateInPlaceBackupAsync(task, escalated, cancellationToken).ConfigureAwait(false);
                }
            }
        }

        VcsWorkspaceLease fallbackLease = await _snapshotEngine.IsolateAsync(task, cancellationToken).ConfigureAwait(false);
        if (fallbackLease.IsInPlace)
        {
            // 若底层目录快照因体量临界切换为原地模式，统一由 SVN 原地清单接管。
            await _snapshotEngine.ReleaseIsolationAsync(
                new TaskItem { Id = task.Id, WorktreePath = fallbackLease.WorkspacePath, Status = Enum_TaskStatus.Done },
                deleteBranch: false,
                cancellationToken).ConfigureAwait(false);
            WorkspaceSizeProbeResult escalated = new(
                Enum_WorkspaceIsolationMode.InPlaceBackup,
                ExceededLimit: true,
                SampledFiles: _config.SnapshotMaxFiles + 1,
                SampledBytes: _config.SnapshotMaxTotalBytes + 1,
                fallbackLease.IsolationReason ?? "目录体量超出隔离上限，切换为 SVN 原地受影响文件备份模式。");
            UpdateCachedProbe(escalated);
            return await IsolateInPlaceBackupAsync(task, escalated, cancellationToken).ConfigureAwait(false);
        }

        if (!string.IsNullOrWhiteSpace(svnRev))
        {
            return new VcsWorkspaceLease
            {
                WorkspacePath = fallbackLease.WorkspacePath,
                BaselineId = $"r{svnRev}:{fallbackLease.BaselineId}",
                MetadataPath = fallbackLease.MetadataPath
            };
        }

        return fallbackLease;
    }

    public async Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
    {
        SvnInPlaceManifest? inPlaceManifest = TryLoadInPlaceManifest(task.Id);
        if (inPlaceManifest is not null)
        {
            _watcherRegistry.Stop(task.Id, clearDirtyPaths: false);
            if (!inPlaceManifest.IsDelivered && !inPlaceManifest.IsRolledBack)
            {
                if (task.Status != Enum_TaskStatus.Done)
                {
                    await RollbackInPlaceAsync(task, inPlaceManifest, cancellationToken).ConfigureAwait(false);
                    inPlaceManifest.IsRolledBack = true;
                }
                else
                {
                    inPlaceManifest.IsDelivered = true;
                }

                SaveInPlaceManifest(task.Id, inPlaceManifest);
            }

            _watcherRegistry.ClearDirtyPaths(task.Id);
            CleanBackupFoldersSafe(inPlaceManifest);
            VcsCheckpointStore.CleanupTaskCheckpoints(_config, Enum_VcsKind.Svn, task.Id);
            ReleaseInPlaceLock(task.Id);
            return;
        }

        await _snapshotEngine.ReleaseIsolationAsync(task, deleteBranch, cancellationToken).ConfigureAwait(false);
    }

    public async Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
    {
        SvnInPlaceManifest? inPlaceManifest = TryLoadInPlaceManifest(task.Id);
        if (inPlaceManifest is not null)
        {
            VcsCandidateSnapshot snap = await CaptureInPlaceCandidateAsync(inPlaceManifest, cancellationToken).ConfigureAwait(false);
            return snap.ChangedPaths;
        }

        return await _snapshotEngine.ListChangedPathsAsync(task, cancellationToken).ConfigureAwait(false);
    }

    public Task<VcsPrepareCandidateResult> PrepareCandidateAsync(
        TaskItem task,
        string? commitSummary,
        IReadOnlyList<string>? allowedScopes,
        IReadOnlyList<string>? excludedScopes,
        CancellationToken cancellationToken)
        => PrepareCandidateAsync(task, commitSummary, allowedScopes, excludedScopes, approvedExcludedExemptions: null, cancellationToken);

    public async Task<VcsPrepareCandidateResult> PrepareCandidateAsync(
        TaskItem task,
        string? commitSummary,
        IReadOnlyList<string>? allowedScopes,
        IReadOnlyList<string>? excludedScopes,
        IReadOnlyList<string>? approvedExcludedExemptions,
        CancellationToken cancellationToken)
    {
        if (!_config.AutoStageInScopeChangesOnVerifyOrSubmit ||
            task is null ||
            string.IsNullOrWhiteSpace(task.WorktreePath) ||
            !Directory.Exists(task.WorktreePath))
        {
            return VcsPrepareCandidateResult.NoOp;
        }

        SvnInPlaceManifest? inPlaceManifest = TryLoadInPlaceManifest(task.Id);
        if (inPlaceManifest is null)
        {
            return await _snapshotEngine.PrepareCandidateAsync(
                task,
                commitSummary,
                allowedScopes,
                excludedScopes,
                approvedExcludedExemptions,
                cancellationToken).ConfigureAwait(false);
        }

        IReadOnlySet<string>? changedPaths = await ListChangedPathsAsync(task, cancellationToken).ConfigureAwait(false);
        if (changedPaths is null || changedPaths.Count == 0)
        {
            return VcsPrepareCandidateResult.NoOp;
        }

        VcsPrepareCandidateScopeValidator.ThrowIfBlocked(
            task,
            changedPaths,
            allowedScopes,
            excludedScopes,
            approvedExcludedExemptions,
            _config,
            "候选预处理");
        return VcsPrepareCandidateResult.NoOp;
    }

    public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
    {
        SvnInPlaceManifest? inPlaceManifest = TryLoadInPlaceManifest(task.Id);
        if (inPlaceManifest is not null)
        {
            return CaptureInPlaceCandidateAsync(inPlaceManifest, cancellationToken);
        }

        return _snapshotEngine.CaptureCandidateAsync(task, cancellationToken);
    }

    public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
        => _snapshotEngine.ExportBytesAsync(task, relativePath, cancellationToken);

    public async Task<byte[]?> ExportBaselineBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        string normalized = ScopePathMatcher.NormalizePath(relativePath);
        if (string.IsNullOrEmpty(normalized) || ScopePathMatcher.HasParentTraversalSegment(normalized))
        {
            return null;
        }

        SvnInPlaceManifest? inPlaceManifest = TryLoadInPlaceManifest(task.Id);
        if (inPlaceManifest is null)
        {
            return await _snapshotEngine.ExportBaselineBytesAsync(task, normalized, cancellationToken).ConfigureAwait(false);
        }

        if (inPlaceManifest.PreExistingDirty.TryGetValue(normalized, out SvnPreDirtyEntry? pre))
        {
            if (!pre.ExistedOnDisk)
            {
                return null;
            }

            if (!string.IsNullOrWhiteSpace(inPlaceManifest.PreExistingBackupRootPath) &&
                !string.IsNullOrWhiteSpace(pre.BackupRelativePath))
            {
                try
                {
                    string preBackup = ResolveSafeTargetPath(inPlaceManifest.PreExistingBackupRootPath, pre.BackupRelativePath);
                    if (File.Exists(preBackup))
                    {
                        return await File.ReadAllBytesAsync(preBackup, cancellationToken).ConfigureAwait(false);
                    }
                }
                catch
                {
                    return null;
                }
            }
        }

        if (inPlaceManifest.ScopeBackups.TryGetValue(normalized, out DirectorySnapshotWorkspaceProvider.BaselineEntry? scopeBase))
        {
            string backupRoot = !string.IsNullOrWhiteSpace(inPlaceManifest.ScopeBackupRootPath)
                ? inPlaceManifest.ScopeBackupRootPath
                : Path.Combine(GetInPlaceTaskDir(task.Id), "scope-backup");
            string backupRel = !string.IsNullOrWhiteSpace(scopeBase.BackupRelativePath)
                ? scopeBase.BackupRelativePath
                : normalized;
            try
            {
                string scopeBackup = ResolveSafeTargetPath(backupRoot, backupRel);
                if (File.Exists(scopeBackup))
                {
                    return await File.ReadAllBytesAsync(scopeBackup, cancellationToken).ConfigureAwait(false);
                }
            }
            catch
            {
                return null;
            }
        }

        if (inPlaceManifest.FullStatIndexBuilt && !inPlaceManifest.StatIndex.ContainsKey(normalized))
        {
            return null;
        }

        string svnTarget = normalized.Contains('@') ? $"{normalized}@" : normalized;
        RawCommandExecutionResult? catRes = await RunSvnRawBytesSafeAsync(["cat", "-r", "BASE", svnTarget], cancellationToken).ConfigureAwait(false);
        if (catRes is { Succeeded: true })
        {
            return catRes.StandardOutputBytes;
        }

        return null;
    }

    public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        if (task is null || string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            return Task.FromResult(false);
        }

        SvnInPlaceManifest? inPlaceManifest = TryLoadInPlaceManifest(task.Id);
        if (inPlaceManifest is not null)
        {
            if (!_leaseLockStore.HasActiveLease(task.Id, ResolveInPlaceManifestState))
            {
                return Task.FromResult(false);
            }

            return Task.FromResult(RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot));
        }

        if (RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot))
        {
            return Task.FromResult(false);
        }

        return _snapshotEngine.HasActiveWorkspaceAsync(task, cancellationToken);
    }

    public async Task HydrateExpandedScopesAsync(TaskItem task, IReadOnlyList<string> addedPaths, CancellationToken cancellationToken)
    {
        if (addedPaths.Count == 0)
        {
            return;
        }

        List<string> normalizedAddedPaths = addedPaths
            .Where(p => !string.IsNullOrWhiteSpace(p))
            .Select(p => ScopePathMatcher.NormalizeAndValidateScopePattern(p, _config.RepositoryRoot, task.WorktreePath))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();
        if (normalizedAddedPaths.Count == 0)
        {
            return;
        }

        SvnInPlaceManifest? inPlaceManifest = TryLoadInPlaceManifest(task.Id);
        if (inPlaceManifest is not null)
        {
            await HydrateInPlaceExpandedScopesAsync(task.Id, inPlaceManifest, normalizedAddedPaths, cancellationToken).ConfigureAwait(false);
            return;
        }

        await _snapshotEngine.HydrateExpandedScopesAsync(task, normalizedAddedPaths, cancellationToken).ConfigureAwait(false);
    }

    public async Task<VcsApplyResult> ApplyToBaselineAsync(
        TaskItem task,
        VcsCandidateSnapshot? expectedSubmittedCandidate,
        Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
        CancellationToken cancellationToken)
    {
        SvnInPlaceManifest? inPlaceManifest = TryLoadInPlaceManifest(task.Id);
        if (inPlaceManifest is not null)
        {
            return await ApplyInPlaceToBaselineAsync(
                task,
                inPlaceManifest,
                expectedSubmittedCandidate,
                preCommitGuard,
                cancellationToken).ConfigureAwait(false);
        }

        VcsApplyResult applyResult = await _snapshotEngine.ApplyToBaselineAsync(
            task,
            expectedSubmittedCandidate,
            preCommitGuard,
            cancellationToken).ConfigureAwait(false);

        if (!applyResult.Succeeded)
        {
            return applyResult;
        }

        return await ApplySvnMetadataAndOptionalCommitAsync(task, applyResult, cancellationToken).ConfigureAwait(false);
    }

    public async Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken)
    {
        SvnInPlaceManifest? inPlaceManifest = TryLoadInPlaceManifest(task.Id);
        bool isInPlace = inPlaceManifest is not null ||
            Capabilities.EffectiveIsolationMode == Enum_WorkspaceIsolationMode.InPlaceBackup ||
            (!string.IsNullOrWhiteSpace(task.WorktreePath) &&
             RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot));
        if (!isInPlace)
        {
            return await _snapshotEngine.VerifyCleanAsync(task, cancellationToken).ConfigureAwait(false);
        }

        CommandExecutionResult? statusRes = await RunSvnSafeAsync(["status"], cancellationToken).ConfigureAwait(false);
        if (statusRes is null || !statusRes.Succeeded)
        {
            return false;
        }

        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        ScopePathMatcher.ScopeRuleSet ignoreRules = RepositorySizeProber.BuildEffectiveIgnoreRules(_config);
        if (!TryParseSvnStatusOutput(repoRoot, ignoreRules, statusRes.StandardOutput, out List<SvnStatusEntry> entries))
        {
            return false;
        }

        if (entries.Count == 0)
        {
            return true;
        }

        if (inPlaceManifest is null ||
            inPlaceManifest.IsDelivered ||
            inPlaceManifest.IsRolledBack ||
            inPlaceManifest.PreExistingDirty.Count == 0)
        {
            return false;
        }

        foreach (SvnStatusEntry entry in entries)
        {
            cancellationToken.ThrowIfCancellationRequested();
            if (!IsUnchangedPreExistingDirtyEntry(repoRoot, inPlaceManifest, entry))
            {
                return false;
            }
        }

        return true;
    }

    public async Task<VcsCheckpointInfo> SaveCheckpointAsync(
        TaskItem task,
        string? label,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(task);
        SvnInPlaceManifest? inPlaceManifest = TryLoadInPlaceManifest(task.Id);
        if (inPlaceManifest is null)
        {
            return await _snapshotEngine.SaveCheckpointAsync(task, label, cancellationToken).ConfigureAwait(false);
        }

        string repoRoot = RequireActiveSvnInPlaceWorkspace(task, inPlaceManifest);
        VcsCandidateSnapshot current = await CaptureInPlaceCandidateAsync(inPlaceManifest, cancellationToken).ConfigureAwait(false);
        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> delta = BuildSvnCheckpointDeltaMap(current, repoRoot);

        return await _checkpointStore.SaveAsync(
            task.Id,
            label,
            Enum_WorkspaceIsolationMode.InPlaceBackup,
            inPlaceManifest.BaselineId,
            gitHeadCommit: null,
            delta,
            cancellationToken).ConfigureAwait(false);
    }

    public Task<IReadOnlyList<VcsCheckpointInfo>> ListCheckpointsAsync(
        TaskItem task,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(task);
        SvnInPlaceManifest? inPlaceManifest = TryLoadInPlaceManifest(task.Id);
        if (inPlaceManifest is null)
        {
            return _snapshotEngine.ListCheckpointsAsync(task, cancellationToken);
        }

        return _checkpointStore.ListAsync(task.Id, cancellationToken);
    }

    public async Task<VcsCheckpointDiffResult> DiffCheckpointAsync(
        TaskItem task,
        string? fromCheckpointId,
        int maxBytes,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(task);
        SvnInPlaceManifest? inPlaceManifest = TryLoadInPlaceManifest(task.Id);
        if (inPlaceManifest is null)
        {
            return await _snapshotEngine.DiffCheckpointAsync(task, fromCheckpointId, maxBytes, cancellationToken).ConfigureAwait(false);
        }

        string repoRoot = RequireActiveSvnInPlaceWorkspace(task, inPlaceManifest);
        VcsCandidateSnapshot current = await CaptureInPlaceCandidateAsync(inPlaceManifest, cancellationToken).ConfigureAwait(false);
        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> delta = BuildSvnCheckpointDeltaMap(current, repoRoot);

        return await _checkpointStore.BuildDiffAsync(
            task.Id,
            fromCheckpointId,
            maxBytes,
            inPlaceManifest.BaselineId,
            currentGitHeadCommit: null,
            delta,
            (rel, ct) => ExportBaselineBytesAsync(task, rel, ct),
            (rel, ct) => ExportBytesAsync(task, rel, ct),
            cancellationToken).ConfigureAwait(false);
    }

    public async Task<string> ComputeWorkspaceFingerprintAsync(
        TaskItem task,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(task);
        SvnInPlaceManifest? inPlaceManifest = TryLoadInPlaceManifest(task.Id);
        if (inPlaceManifest is null)
        {
            return await _snapshotEngine.ComputeWorkspaceFingerprintAsync(task, cancellationToken).ConfigureAwait(false);
        }

        string repoRoot = RequireActiveSvnInPlaceWorkspace(task, inPlaceManifest);
        VcsCandidateSnapshot current = await CaptureInPlaceCandidateAsync(inPlaceManifest, cancellationToken).ConfigureAwait(false);
        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> delta = BuildSvnCheckpointDeltaMap(current, repoRoot);
        VcsCheckpointStore.WorkspaceStateSnapshot state = await VcsCheckpointStore
            .ComputeWorkspaceStateAsync(gitHeadCommit: null, delta, cancellationToken)
            .ConfigureAwait(false);
        return state.Fingerprint;
    }

    public Task<VcsCheckpointRollbackResult> RollbackToCheckpointAsync(
        TaskItem task,
        string checkpointId,
        CancellationToken cancellationToken)
        => RollbackToCheckpointAsync(task, checkpointId, options: null, cancellationToken);

    public async Task<VcsCheckpointRollbackResult> RollbackToCheckpointAsync(
        TaskItem task,
        string checkpointId,
        VcsCheckpointRollbackOptions? options,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(task);
        SvnInPlaceManifest? inPlaceManifest = TryLoadInPlaceManifest(task.Id);
        if (inPlaceManifest is null)
        {
            return await _snapshotEngine.RollbackToCheckpointAsync(task, checkpointId, options, cancellationToken).ConfigureAwait(false);
        }

        string repoRoot = RequireActiveSvnInPlaceWorkspace(task, inPlaceManifest);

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

        // Dry-Run 校验 CAS blob 与 PreExistingDirty 备份可用性（零写入）。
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

        VcsCandidateSnapshot current = await CaptureInPlaceCandidateAsync(inPlaceManifest, cancellationToken).ConfigureAwait(false);

        // 回滚前人工分叉核验（零写入）：在执行任何 svn revert 或写盘前检测并保护手工编辑。
        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> currentDelta = BuildSvnCheckpointDeltaMap(current, repoRoot);
        VcsCheckpointStore.WorkspaceStateSnapshot currentState = await VcsCheckpointStore
            .ComputeWorkspaceStateAsync(gitHeadCommit: null, currentDelta, cancellationToken)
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

        List<string> missingBaselineFiles = [];
        foreach (string rel in current.Files.Keys.OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
        {
            if (cp.DeltaFromBaseline.ContainsKey(rel))
            {
                continue;
            }

            if (inPlaceManifest.PreExistingDirty.TryGetValue(rel, out SvnPreDirtyEntry? preDirty) &&
                preDirty.ExistedOnDisk)
            {
                if (string.IsNullOrWhiteSpace(inPlaceManifest.PreExistingBackupRootPath) ||
                    string.IsNullOrWhiteSpace(preDirty.BackupRelativePath))
                {
                    missingBaselineFiles.Add(rel);
                    continue;
                }

                string preBackupFull = ResolveSafeTargetPath(inPlaceManifest.PreExistingBackupRootPath, preDirty.BackupRelativePath);
                if (!File.Exists(preBackupFull))
                {
                    missingBaselineFiles.Add(rel);
                }
            }
        }

        if (missingBaselineFiles.Count > 0)
        {
            return new VcsCheckpointRollbackResult
            {
                Succeeded = false,
                CheckpointId = trimmedId,
                ErrorCode = "CHECKPOINT_BASELINE_UNAVAILABLE",
                ErrorMessage = $"[CHECKPOINT_BASELINE_UNAVAILABLE] SVN 原地备份模式回滚前预检失败：以下预存脏文件缺少备份副本（已中止且零写入）：{string.Join("、", missingBaselineFiles.Take(8))}",
                MissingBaselineFiles = missingBaselineFiles
            };
        }

        ScopePathMatcher.ScopeRuleSet ignoreRules = RepositorySizeProber.BuildEffectiveIgnoreRules(_config);
        List<string> restoredFiles = [];
        List<string> deletedFiles = [];
        List<string> unchangedFiles = [];
        List<string> pathsToRemoveDirty = [];
        List<string> svnRevertCleanTargets = [];

        _watcherRegistry.Stop(task.Id, clearDirtyPaths: false);
        try
        {
            foreach (string rel in current.Files.Keys.OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
            {
                if (cp.DeltaFromBaseline.ContainsKey(rel))
                {
                    continue;
                }

                VcsFileEntry curEntry = current.Files[rel];
                string targetPath = ResolveSafeTargetPath(repoRoot, rel);

                // 1) PreExistingDirty：严禁执行 svn revert，必须从 PreExistingBackupRootPath 拷贝还原并恢复原始 ticks。
                if (inPlaceManifest.PreExistingDirty.TryGetValue(rel, out SvnPreDirtyEntry? preDirty))
                {
                    if (preDirty.ExistedOnDisk &&
                        !string.IsNullOrWhiteSpace(inPlaceManifest.PreExistingBackupRootPath) &&
                        !string.IsNullOrWhiteSpace(preDirty.BackupRelativePath))
                    {
                        string preBackup = ResolveSafeTargetPath(inPlaceManifest.PreExistingBackupRootPath, preDirty.BackupRelativePath);
                        string? parentDir = Path.GetDirectoryName(targetPath);
                        if (!string.IsNullOrEmpty(parentDir))
                        {
                            Directory.CreateDirectory(parentDir);
                        }
                        if (File.Exists(targetPath))
                        {
                            ClearReadOnlyAttribute(targetPath);
                        }
                        File.Copy(preBackup, targetPath, overwrite: true);
                        ClearReadOnlyAttribute(targetPath);
                        if (preDirty.LastWriteTicksUtc > 0)
                        {
                            File.SetLastWriteTimeUtc(targetPath, new DateTime(preDirty.LastWriteTicksUtc, DateTimeKind.Utc));
                        }
                        restoredFiles.Add(rel);
                    }
                    else if (!preDirty.ExistedOnDisk && File.Exists(targetPath))
                    {
                        ClearReadOnlyAttribute(targetPath);
                        File.Delete(targetPath);
                        PruneEmptyParentDirectories(Path.GetDirectoryName(targetPath), repoRoot);
                        deletedFiles.Add(rel);
                    }

                    pathsToRemoveDirty.Add(rel);
                    continue;
                }

                // 2) 检查点后新建文件：删除前先 svn revert --depth=empty <rel> 清理潜在 svn add 调度态。
                bool isNewlyAdded = curEntry.ChangeKind == VcsFileChangeKind.Added &&
                                    !inPlaceManifest.ScopeBackups.ContainsKey(rel) &&
                                    !inPlaceManifest.StatIndex.ContainsKey(rel);
                if (isNewlyAdded)
                {
                    await RunSvnSafeAsync(["revert", "--depth=empty", rel], cancellationToken).ConfigureAwait(false);
                    if (File.Exists(targetPath))
                    {
                        ClearReadOnlyAttribute(targetPath);
                        File.Delete(targetPath);
                        PruneEmptyParentDirectories(Path.GetDirectoryName(targetPath), repoRoot);
                        deletedFiles.Add(rel);
                    }
                    pathsToRemoveDirty.Add(rel);
                    continue;
                }

                // 3) 干净基线追踪文件：统一批处理 svn revert --depth=empty。
                svnRevertCleanTargets.Add(rel);
            }

            if (svnRevertCleanTargets.Count > 0)
            {
                const int chunkSize = 100;
                for (int i = 0; i < svnRevertCleanTargets.Count; i += chunkSize)
                {
                    List<string> chunk = svnRevertCleanTargets.Skip(i).Take(chunkSize).ToList();
                    List<string> revertArgs = ["revert", "--depth=empty", .. chunk];
                    await RunSvnSafeAsync(revertArgs, cancellationToken).ConfigureAwait(false);

                    foreach (string rel in chunk)
                    {
                        string targetPath = ResolveSafeTargetPath(repoRoot, rel);
                        if (inPlaceManifest.ScopeBackups.TryGetValue(rel, out var scopeEntry) &&
                            !string.IsNullOrWhiteSpace(scopeEntry.BackupRelativePath) &&
                            !string.IsNullOrWhiteSpace(inPlaceManifest.ScopeBackupRootPath))
                        {
                            string backupPath = ResolveSafeTargetPath(inPlaceManifest.ScopeBackupRootPath, scopeEntry.BackupRelativePath);
                            if (File.Exists(backupPath))
                            {
                                bool needCopy = !File.Exists(targetPath) ||
                                    !string.Equals(TaskGovernanceService.ComputeFileSha256(targetPath), scopeEntry.Sha256, StringComparison.OrdinalIgnoreCase);
                                if (needCopy)
                                {
                                    string? parentDir = Path.GetDirectoryName(targetPath);
                                    if (!string.IsNullOrEmpty(parentDir))
                                    {
                                        Directory.CreateDirectory(parentDir);
                                    }
                                    if (File.Exists(targetPath))
                                    {
                                        ClearReadOnlyAttribute(targetPath);
                                    }
                                    File.Copy(backupPath, targetPath, overwrite: true);
                                    ClearReadOnlyAttribute(targetPath);
                                }
                            }

                            if (File.Exists(targetPath) && scopeEntry.LastWriteTicksUtc > 0)
                            {
                                File.SetLastWriteTimeUtc(targetPath, new DateTime(scopeEntry.LastWriteTicksUtc, DateTimeKind.Utc));
                            }
                        }
                        else if (inPlaceManifest.StatIndex.TryGetValue(rel, out var statEntry) &&
                                 File.Exists(targetPath) &&
                                 statEntry.LastWriteTicksUtc > 0)
                        {
                            File.SetLastWriteTimeUtc(targetPath, new DateTime(statEntry.LastWriteTicksUtc, DateTimeKind.Utc));
                        }

                        restoredFiles.Add(rel);
                        pathsToRemoveDirty.Add(rel);
                    }
                }
            }

            // 4) 写回 cp.DeltaFromBaseline 中的检查点文件状态。
            foreach (string rel in cp.DeltaFromBaseline.Keys.OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
            {
                VcsCheckpointStore.VcsCheckpointDeltaEntry entry = cp.DeltaFromBaseline[rel];
                string targetPath = ResolveSafeTargetPath(repoRoot, rel);

                if (entry.ChangeKind == VcsFileChangeKind.Deleted)
                {
                    if (File.Exists(targetPath))
                    {
                        ClearReadOnlyAttribute(targetPath);
                        File.Delete(targetPath);
                        PruneEmptyParentDirectories(Path.GetDirectoryName(targetPath), repoRoot);
                        deletedFiles.Add(rel);
                    }
                    else
                    {
                        unchangedFiles.Add(rel);
                    }
                    pathsToRemoveDirty.Add(rel);
                    continue;
                }

                if (File.Exists(targetPath) &&
                    !string.IsNullOrEmpty(entry.BlobSha256) &&
                    string.Equals(TaskGovernanceService.ComputeFileSha256(targetPath), entry.BlobSha256, StringComparison.OrdinalIgnoreCase))
                {
                    unchangedFiles.Add(rel);
                    continue;
                }

                byte[]? blobBytes = await _checkpointStore.ReadBlobBytesAsync(task.Id, entry.BlobSha256, cancellationToken).ConfigureAwait(false);
                if (blobBytes is null)
                {
                    return new VcsCheckpointRollbackResult
                    {
                        Succeeded = false,
                        CheckpointId = trimmedId,
                        ErrorCode = "CHECKPOINT_BLOB_MISSING",
                        ErrorMessage = $"[CHECKPOINT_BLOB_MISSING] 无法读取检查点文件 '{rel}' 的 CAS 内容对象。"
                    };
                }

                string? parentDir = Path.GetDirectoryName(targetPath);
                if (!string.IsNullOrEmpty(parentDir))
                {
                    Directory.CreateDirectory(parentDir);
                }
                if (File.Exists(targetPath))
                {
                    ClearReadOnlyAttribute(targetPath);
                }
                await File.WriteAllBytesAsync(targetPath, blobBytes, cancellationToken).ConfigureAwait(false);
                if (entry.LastWriteTicksUtc > 0)
                {
                    File.SetLastWriteTimeUtc(targetPath, new DateTime(entry.LastWriteTicksUtc, DateTimeKind.Utc));
                }
                restoredFiles.Add(rel);
            }
        }
        finally
        {
            _watcherRegistry.RemoveDirtyPaths(task.Id, pathsToRemoveDirty);
            _watcherRegistry.Start(task.Id, repoRoot, ignoreRules, clearExistingDirty: false);
        }

        await _checkpointStore.RecordTrackedStateAfterRollbackAsync(
            task.Id,
            cp.CheckpointId,
            cp.Fingerprint,
            gitHeadCommit: null,
            VcsCheckpointStore.BuildTrackedFilesFromManifest(cp),
            cancellationToken).ConfigureAwait(false);

        return new VcsCheckpointRollbackResult
        {
            Succeeded = true,
            CheckpointId = trimmedId,
            ExpectedWorkspaceFingerprint = divergence.ExpectedFingerprint,
            CurrentWorkspaceFingerprint = cp.Fingerprint,
            DivergedFiles = divergence.DivergedFiles,
            DivergenceBlocked = false,
            RestoredFiles = restoredFiles,
            DeletedFiles = deletedFiles,
            UnchangedFiles = unchangedFiles
        };
    }

    private string RequireActiveSvnInPlaceWorkspace(TaskItem task, SvnInPlaceManifest inPlaceManifest)
    {
        if (task is null || string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            throw new InvalidOperationException($"[CHECKPOINT_WORKSPACE_INVALID] 工单 #{task?.Id} 尚未绑定有效 SVN 原地工作区。");
        }

        if (inPlaceManifest.IsDelivered || inPlaceManifest.IsRolledBack)
        {
            string stateDesc = inPlaceManifest.IsDelivered ? "已交付" : "已回滚";
            throw new InvalidOperationException($"[CHECKPOINT_WORKSPACE_INVALID] 工单 #{task.Id} 的 SVN 原地工作区{stateDesc}，已不再处于活跃隔离状态。");
        }

        if (!_leaseLockStore.HasActiveLease(task.Id, ResolveInPlaceManifestState))
        {
            throw new InvalidOperationException($"[CHECKPOINT_WORKSPACE_INVALID] 工单 #{task.Id} 未持有活跃的 SVN 原地工作区租约。");
        }

        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        string normWorktree = NormalizeComparableDirectoryPath(task.WorktreePath);
        string normRepoRoot = NormalizeComparableDirectoryPath(repoRoot);
        StringComparison pathCmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
        if (!string.Equals(normWorktree, normRepoRoot, pathCmp))
        {
            throw new InvalidOperationException(
                $"[CHECKPOINT_WORKSPACE_INVALID] 工单 #{task.Id} 的工作区路径 '{task.WorktreePath}' 与 SVN 原地仓库根目录 '{repoRoot}' 不一致。");
        }

        return repoRoot;
    }

    private static bool IsUnchangedPreExistingDirtyEntry(
        string repoRoot,
        SvnInPlaceManifest manifest,
        SvnStatusEntry entry)
    {
        if (!manifest.PreExistingDirty.TryGetValue(entry.RelativePath, out SvnPreDirtyEntry? pre))
        {
            return false;
        }

        string fullPath;
        try
        {
            fullPath = ResolveSafeTargetPath(repoRoot, entry.RelativePath);
        }
        catch
        {
            return false;
        }

        bool existsOnDisk = File.Exists(fullPath);
        if (!existsOnDisk && !pre.ExistedOnDisk)
        {
            return true;
        }

        if (!existsOnDisk || !pre.ExistedOnDisk)
        {
            return false;
        }

        FileInfo fi = new(fullPath);
        if (fi.Length != pre.SizeBytes || string.IsNullOrWhiteSpace(pre.Sha256))
        {
            return false;
        }

        string currentSha = TaskGovernanceService.ComputeFileSha256(fullPath);
        return string.Equals(currentSha, pre.Sha256, StringComparison.OrdinalIgnoreCase);
    }

    private static string NormalizeComparableDirectoryPath(string path)
    {
        string full = Path.GetFullPath(path);
        string root = Path.GetPathRoot(full) ?? string.Empty;
        return full.Length > root.Length
            ? full.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            : full;
    }

    private static Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> BuildSvnCheckpointDeltaMap(
        VcsCandidateSnapshot current,
        string repoRoot)
    {
        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> delta = new(StringComparer.OrdinalIgnoreCase);
        foreach ((string rel, VcsFileEntry entry) in current.Files)
        {
            if (entry.ChangeKind == VcsFileChangeKind.Deleted)
            {
                delta[rel] = new VcsCheckpointStore.CheckpointCaptureFile(
                    rel,
                    VcsFileChangeKind.Deleted,
                    null,
                    0,
                    0,
                    entry.BaselineSha256);
                continue;
            }

            string fullPath = ResolveSafeTargetPath(repoRoot, rel);
            if (!File.Exists(fullPath))
            {
                delta[rel] = new VcsCheckpointStore.CheckpointCaptureFile(
                    rel,
                    VcsFileChangeKind.Deleted,
                    null,
                    0,
                    0,
                    entry.BaselineSha256);
                continue;
            }

            FileInfo fi = new(fullPath);
            delta[rel] = new VcsCheckpointStore.CheckpointCaptureFile(
                rel,
                entry.ChangeKind,
                fullPath,
                fi.Length,
                fi.LastWriteTimeUtc.Ticks,
                entry.BaselineSha256,
                entry.Sha256);
        }

        return delta;
    }

    private async Task<VcsWorkspaceLease> IsolateInPlaceBackupAsync(
        TaskItem task,
        WorkspaceSizeProbeResult probe,
        CancellationToken cancellationToken)
    {
        EnsureAndAcquireInPlaceLock(task.Id);
        try
        {
            DateTimeOffset isolationStartedAtUtc = DateTimeOffset.UtcNow;
            long totalStart = Stopwatch.GetTimestamp();
            string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
            string taskSnapshotDir = GetInPlaceTaskDir(task.Id);
            string preExistingBackupDir = Path.Combine(taskSnapshotDir, "pre-existing");
            string scopeBackupDir = Path.Combine(taskSnapshotDir, "scope-backup");
            CleanDirectorySafe(preExistingBackupDir);
            CleanDirectorySafe(scopeBackupDir);
            Directory.CreateDirectory(preExistingBackupDir);
            Directory.CreateDirectory(scopeBackupDir);

            // 阶段 1：svn info 获取基线修订号
            long svnInfoStart = Stopwatch.GetTimestamp();
            string? svnRev = await TryGetSvnRevisionAsync(cancellationToken).ConfigureAwait(false);
            double svnInfoMs = Stopwatch.GetElapsedTime(svnInfoStart).TotalMilliseconds;

            ScopePathMatcher.ScopeRuleSet ignoreRules = RepositorySizeProber.BuildEffectiveIgnoreRules(_config);
            List<string> preBackupPatterns = BuildPreBackupPatterns(task);

            // 阶段 2：按 AllowedScopes / ContextRefs 定点执行 svn status 并备份既有脏文件
            long svnStatusStart = Stopwatch.GetTimestamp();
            Dictionary<string, SvnPreDirtyEntry> preExistingDirty = new(StringComparer.OrdinalIgnoreCase);
            List<string> statusArgs = BuildSvnStatusArgs(repoRoot, preBackupPatterns, out List<string>? scopedTargets);
            CommandExecutionResult? statusRes = await RunSvnSafeAsync(statusArgs, cancellationToken).ConfigureAwait(false);
            if (statusRes is { Succeeded: true } && TryParseSvnStatusOutput(repoRoot, ignoreRules, statusRes.StandardOutput, out List<SvnStatusEntry> statusEntries))
            {
                BackupPreExistingDirtyEntries(
                    repoRoot,
                    preExistingBackupDir,
                    statusEntries,
                    preExistingDirty,
                    shouldInclude: null,
                    cancellationToken);
            }
            double svnStatusMs = Stopwatch.GetElapsedTime(svnStatusStart).TotalMilliseconds;

            // 阶段 3：扫描并预备份批准范围（scopeBackup）内的干净基线文件
            long scopeBackupStart = Stopwatch.GetTimestamp();
            Dictionary<string, DirectorySnapshotWorkspaceProvider.BaselineEntry> scopeBackups = new(StringComparer.OrdinalIgnoreCase);
            bool scopeTruncated = false;
            if (preBackupPatterns.Count > 0)
            {
                ScopePathMatcher.ScopeRuleSet scopeRules = ScopePathMatcher.Compile(preBackupPatterns);
                (List<ProbedFileInfo> scopeFiles, scopeTruncated) = RepositorySizeProber.ScanFiles(
                    repoRoot,
                    ignoreRules,
                    scopeRules,
                    _config.SnapshotMaxFiles,
                    _config.SnapshotMaxTotalBytes,
                    throwOnLimit: false,
                    cancellationToken);

                List<ProbedFileInfo> nonDirtyScopeFiles = scopeFiles
                    .Where(f => !preExistingDirty.ContainsKey(f.RelativePath))
                    .ToList();
                CopyFilesToBackupMap(nonDirtyScopeFiles, scopeBackupDir, scopeBackups, cancellationToken);
            }
            double scopeBackupMs = Stopwatch.GetElapsedTime(scopeBackupStart).TotalMilliseconds;

            // 阶段 4：StatIndex（已声明范围时直接跳过全仓扫描；未声明范围时默认在 InPlaceBackup 大仓模式下亦跳过，仅显式开启开关时构建）
            long statIndexStart = Stopwatch.GetTimestamp();
            Dictionary<string, DirectorySnapshotWorkspaceProvider.StatIndexEntry> statIndex = new(StringComparer.OrdinalIgnoreCase);
            bool statTruncated = scopeTruncated;
            bool fullStatIndexBuilt = false;
            bool statSkipped = true;
            if (preBackupPatterns.Count == 0 &&
                _config.SvnInPlaceEnableFullStatIndex &&
                _config.InPlaceStatIndexMaxFiles > 0)
            {
                statSkipped = false;
                (List<ProbedFileInfo> allFiles, bool fullTruncated) = RepositorySizeProber.ScanFiles(
                    repoRoot,
                    ignoreRules,
                    scopeRules: null,
                    _config.InPlaceStatIndexMaxFiles,
                    long.MaxValue,
                    throwOnLimit: false,
                    cancellationToken);

                statTruncated = fullTruncated;
                fullStatIndexBuilt = !fullTruncated;
                foreach (ProbedFileInfo file in allFiles)
                {
                    if (!preExistingDirty.ContainsKey(file.RelativePath) && !scopeBackups.ContainsKey(file.RelativePath))
                    {
                        statIndex[file.RelativePath] = new DirectorySnapshotWorkspaceProvider.StatIndexEntry
                        {
                            SizeBytes = file.SizeBytes,
                            LastWriteTicksUtc = file.LastWriteTicksUtc
                        };
                    }
                }
            }
            double statIndexMs = Stopwatch.GetElapsedTime(statIndexStart).TotalMilliseconds;

            string statusDigest = preExistingDirty.Count == 0
                ? "clean"
                : TaskGovernanceService.ComputeBytesSha256(
                    Encoding.UTF8.GetBytes(string.Join('\n', preExistingDirty.Keys.OrderBy(k => k, StringComparer.OrdinalIgnoreCase))))[..8];
            string baselineId = string.IsNullOrWhiteSpace(svnRev)
                ? $"svn-inplace:{statusDigest}"
                : $"r{svnRev}:inplace:{statusDigest}";

            SvnInPlaceManifest manifest = new()
            {
                BaselineId = baselineId,
                SvnRevision = svnRev,
                CreatedAtUtc = isolationStartedAtUtc,
                PreExistingBackupRootPath = preExistingBackupDir,
                ScopeBackupRootPath = scopeBackupDir,
                ScopedRoots = preBackupPatterns,
                PreExistingDirty = preExistingDirty,
                ScopeBackups = scopeBackups,
                StatIndex = statIndex,
                StatIndexTruncated = statTruncated,
                FullStatIndexBuilt = fullStatIndexBuilt
            };
            SaveInPlaceManifest(task.Id, manifest);
            _watcherRegistry.Start(task.Id, repoRoot, ignoreRules);

            double totalMs = Stopwatch.GetElapsedTime(totalStart).TotalMilliseconds;
            _logger.LogInformation(
                "SVN 原地隔离完成：task=#{TaskId} total={TotalMs:F0}ms [svnInfo={SvnInfoMs:F0}ms, svnStatus={SvnStatusMs:F0}ms(targets={StatusTargets}, dirty={DirtyCount}), scopeBackup={ScopeBackupMs:F0}ms(files={ScopeFileCount}, truncated={ScopeTruncated}), statIndex={StatIndexMs:F0}ms(skipped={StatSkipped}, files={StatFileCount}, truncated={StatTruncated})]",
                task.Id,
                totalMs,
                svnInfoMs,
                svnStatusMs,
                scopedTargets is { Count: > 0 } ? $"{scopedTargets.Count}" : "full-repo",
                preExistingDirty.Count,
                scopeBackupMs,
                scopeBackups.Count,
                scopeTruncated,
                statIndexMs,
                statSkipped,
                statIndex.Count,
                statTruncated);

            return new VcsWorkspaceLease
            {
                WorkspacePath = repoRoot,
                BaselineId = baselineId,
                MetadataPath = GetInPlaceManifestPath(task.Id),
                IsInPlace = true,
                BackupPath = taskSnapshotDir,
                IsolationReason = probe.Reason
            };
        }
        catch
        {
            _watcherRegistry.Stop(task.Id, clearDirtyPaths: true);
            ReleaseInPlaceLock(task.Id);
            throw;
        }
    }

    private async Task HydrateInPlaceExpandedScopesAsync(
        long taskId,
        SvnInPlaceManifest manifest,
        IReadOnlyList<string> addedPaths,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(manifest.PreExistingBackupRootPath))
        {
            manifest.PreExistingBackupRootPath = Path.Combine(GetInPlaceTaskDir(taskId), "pre-existing");
        }
        Directory.CreateDirectory(manifest.PreExistingBackupRootPath);

        if (string.IsNullOrWhiteSpace(manifest.ScopeBackupRootPath))
        {
            manifest.ScopeBackupRootPath = Path.Combine(GetInPlaceTaskDir(taskId), "scope-backup");
        }
        Directory.CreateDirectory(manifest.ScopeBackupRootPath);

        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        ScopePathMatcher.ScopeRuleSet ignoreRules = RepositorySizeProber.BuildEffectiveIgnoreRules(_config);
        ScopePathMatcher.ScopeRuleSet existingScopeRules = ScopePathMatcher.Compile(manifest.ScopedRoots);
        bool modified = false;

        _watcherRegistry.TryGetDirtyPaths(taskId, out ConcurrentDictionary<string, byte>? watchedDirty);

        bool IsUnchangedSinceIsolationStart(string relPath)
        {
            // 隔离后由 FileSystemWatcher 实时捕获发生写入/重命名/删除的文件，必为本工单所改（不受 Windows 15.6ms NTFS 粗时钟影响）。
            if (watchedDirty is not null && watchedDirty.ContainsKey(relPath))
            {
                return false;
            }

            string full;
            try
            {
                full = ResolveSafeTargetPath(repoRoot, relPath);
            }
            catch
            {
                return false;
            }

            if (!File.Exists(full))
            {
                return false;
            }

            FileInfo fi = new(full);
            if (manifest.StatIndex.TryGetValue(relPath, out DirectorySnapshotWorkspaceProvider.StatIndexEntry? origStat))
            {
                return fi.Length == origStat.SizeBytes && fi.LastWriteTimeUtc.Ticks == origStat.LastWriteTicksUtc;
            }

            if (manifest.FullStatIndexBuilt)
            {
                // FullStatIndexBuilt 为真却不在 StatIndex 中说明是隔离后新建文件，绝非任务前已脏文件。
                return false;
            }

            // 未构建全仓 StatIndex（例如按 AllowedScopes 精准隔离的大仓模式）时，以隔离开始前采集的 CreatedAtUtc 作为第二层兜底。
            return fi.LastWriteTimeUtc <= manifest.CreatedAtUtc.UtcDateTime;
        }

        // 1. 先对新扩路径执行定点 svn status --ignore-externals：
        //    仅将“自隔离起点 StatIndex 未发生任何漂移”的原有脏文件补录进 PreExistingDirty 并备份；
        //    若文件自隔离起点后已被本工单提前改脏/新建/删除（先改后扩），严禁写入 PreExistingDirty 或 ScopeBackups，
        //    让 CaptureInPlaceCandidateAsync 真实上报改动且 ExportBaselineBytesAsync 回退 svn cat -r BASE 读取真实基线。
        HashSet<string> currentlyDirtyPaths = new(StringComparer.OrdinalIgnoreCase);
        List<string> statusArgs = BuildSvnStatusArgs(repoRoot, addedPaths, out _);
        CommandExecutionResult? statusRes = await RunSvnSafeAsync(statusArgs, cancellationToken).ConfigureAwait(false);
        int addedPreDirtyCount = 0;
        if (statusRes is { Succeeded: true } &&
            TryParseSvnStatusOutput(repoRoot, ignoreRules, statusRes.StandardOutput, out List<SvnStatusEntry> statusEntries))
        {
            foreach (SvnStatusEntry entry in statusEntries)
            {
                currentlyDirtyPaths.Add(entry.RelativePath);
            }

            addedPreDirtyCount = BackupPreExistingDirtyEntries(
                repoRoot,
                manifest.PreExistingBackupRootPath,
                statusEntries,
                manifest.PreExistingDirty,
                shouldInclude: rel =>
                    !manifest.PreExistingDirty.ContainsKey(rel) &&
                    !manifest.ScopeBackups.ContainsKey(rel) &&
                    (existingScopeRules.IsEmpty || !existingScopeRules.IsMatch(rel)) &&
                    IsUnchangedSinceIsolationStart(rel),
                cancellationToken);
            if (addedPreDirtyCount > 0)
            {
                foreach (string preRel in manifest.PreExistingDirty.Keys)
                {
                    manifest.StatIndex.Remove(preRel);
                }
                modified = true;
            }
        }

        // 2. 扫描新扩范围内的干净文件并补入 ScopeBackups（跳过已脏、StatIndex 已漂移及隔离后新建文件）。
        ScopePathMatcher.ScopeRuleSet addedRules = ScopePathMatcher.Compile(addedPaths);
        (List<ProbedFileInfo> extraFiles, _) = RepositorySizeProber.ScanFiles(
            repoRoot,
            ignoreRules,
            addedRules,
            _config.SnapshotMaxFiles,
            _config.SnapshotMaxTotalBytes,
            throwOnLimit: false,
            cancellationToken);

        List<ProbedFileInfo> toBackup = [];
        int skippedDirtyCount = 0;
        foreach (ProbedFileInfo f in extraFiles)
        {
            if (manifest.ScopeBackups.ContainsKey(f.RelativePath) ||
                manifest.PreExistingDirty.ContainsKey(f.RelativePath))
            {
                continue;
            }

            if (currentlyDirtyPaths.Contains(f.RelativePath))
            {
                skippedDirtyCount++;
                continue;
            }

            if (!IsUnchangedSinceIsolationStart(f.RelativePath))
            {
                skippedDirtyCount++;
                continue;
            }

            toBackup.Add(f);
        }

        if (toBackup.Count > 0)
        {
            CopyFilesToBackupMap(toBackup, manifest.ScopeBackupRootPath, manifest.ScopeBackups, cancellationToken);
            foreach (ProbedFileInfo f in toBackup)
            {
                manifest.StatIndex.Remove(f.RelativePath);
            }
            modified = true;
        }

        // 3. 将新增范围并入 manifest.ScopedRoots 并持久化，确保后续 CaptureInPlaceCandidateAsync 覆盖新扩范围。
        foreach (string rawPath in addedPaths)
        {
            string trimmed = rawPath.Trim();
            if (!string.IsNullOrWhiteSpace(trimmed) &&
                !manifest.ScopedRoots.Contains(trimmed, StringComparer.OrdinalIgnoreCase))
            {
                manifest.ScopedRoots.Add(trimmed);
                modified = true;
            }
        }

        if (modified)
        {
            SaveInPlaceManifest(taskId, manifest);
            _logger.LogInformation(
                "SVN 原地扩范围水合完成：task=#{TaskId} addedScopes={AddedScopeCount} newPreDirty={NewPreDirtyCount} skippedDirty={SkippedDirtyCount} newScopeBackups={NewScopeBackupCount} totalScopedRoots={TotalScopedRoots}",
                taskId,
                addedPaths.Count,
                addedPreDirtyCount,
                skippedDirtyCount,
                toBackup.Count,
                manifest.ScopedRoots.Count);
        }
    }

    private async Task<VcsCandidateSnapshot> CaptureInPlaceCandidateAsync(
        SvnInPlaceManifest manifest,
        CancellationToken cancellationToken)
    {
        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        ScopePathMatcher.ScopeRuleSet ignoreRules = RepositorySizeProber.BuildEffectiveIgnoreRules(_config);
        Dictionary<string, VcsFileEntry> diffFiles = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> changedPaths = new(StringComparer.OrdinalIgnoreCase);

        List<string> statusArgs;
        if (manifest.ScopedRoots.Count > 0)
        {
            List<string> statusPatterns = [.. manifest.ScopedRoots];
            foreach (string preDirtyPath in manifest.PreExistingDirty.Keys)
            {
                statusPatterns.Add(preDirtyPath);
            }
            statusArgs = BuildSvnStatusArgs(repoRoot, statusPatterns, out _);
        }
        else
        {
            statusArgs = ["status", "--ignore-externals"];
        }

        CommandExecutionResult? statusRes = await RunSvnSafeAsync(statusArgs, cancellationToken).ConfigureAwait(false);
        List<SvnStatusEntry> statusEntries = [];
        bool svnStatusReliable = statusRes is { Succeeded: true } &&
            TryParseSvnStatusOutput(repoRoot, ignoreRules, statusRes.StandardOutput, out statusEntries);

        if (svnStatusReliable)
        {
            foreach (SvnStatusEntry st in statusEntries)
            {
                cancellationToken.ThrowIfCancellationRequested();
                string fullPath = ResolveSafeTargetPath(repoRoot, st.RelativePath);
                bool existsOnDisk = File.Exists(fullPath);

                if (manifest.PreExistingDirty.TryGetValue(st.RelativePath, out SvnPreDirtyEntry? pre))
                {
                    if (!existsOnDisk && !pre.ExistedOnDisk)
                    {
                        continue;
                    }

                    if (!existsOnDisk && pre.ExistedOnDisk)
                    {
                        diffFiles[st.RelativePath] = new VcsFileEntry
                        {
                            RelativePath = st.RelativePath,
                            ChangeKind = VcsFileChangeKind.Deleted,
                            Sha256 = null,
                            BaselineSha256 = pre.Sha256,
                            SizeBytes = 0
                        };
                        changedPaths.Add(st.RelativePath);
                        continue;
                    }

                    FileInfo preFi = new(fullPath);
                    if (pre.ExistedOnDisk && preFi.Length == pre.SizeBytes && preFi.LastWriteTimeUtc.Ticks == pre.LastWriteTicksUtc)
                    {
                        continue;
                    }

                    string preCurSha = TaskGovernanceService.ComputeFileSha256(fullPath);
                    if (pre.ExistedOnDisk && string.Equals(preCurSha, pre.Sha256, StringComparison.OrdinalIgnoreCase))
                    {
                        continue;
                    }

                    diffFiles[st.RelativePath] = new VcsFileEntry
                    {
                        RelativePath = st.RelativePath,
                        ChangeKind = pre.ExistedOnDisk ? VcsFileChangeKind.Modified : VcsFileChangeKind.Added,
                        Sha256 = preCurSha,
                        BaselineSha256 = pre.Sha256,
                        SizeBytes = preFi.Length
                    };
                    changedPaths.Add(st.RelativePath);
                    continue;
                }

                if (!existsOnDisk || st.StatusChar is 'D' or '!')
                {
                    manifest.ScopeBackups.TryGetValue(st.RelativePath, out var scopeBase);
                    diffFiles[st.RelativePath] = new VcsFileEntry
                    {
                        RelativePath = st.RelativePath,
                        ChangeKind = VcsFileChangeKind.Deleted,
                        Sha256 = null,
                        BaselineSha256 = scopeBase?.Sha256,
                        SizeBytes = 0
                    };
                    changedPaths.Add(st.RelativePath);
                    continue;
                }

                FileInfo fi = new(fullPath);
                string curSha = TaskGovernanceService.ComputeFileSha256(fullPath);
                bool existedBefore = manifest.ScopeBackups.ContainsKey(st.RelativePath) ||
                                     manifest.StatIndex.ContainsKey(st.RelativePath);
                if (manifest.ScopeBackups.TryGetValue(st.RelativePath, out var baseEntry) &&
                    string.Equals(curSha, baseEntry.Sha256, StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                VcsFileChangeKind kind = !existedBefore && st.StatusChar is '?' or 'A'
                    ? VcsFileChangeKind.Added
                    : VcsFileChangeKind.Modified;
                diffFiles[st.RelativePath] = new VcsFileEntry
                {
                    RelativePath = st.RelativePath,
                    ChangeKind = kind,
                    Sha256 = curSha,
                    BaselineSha256 = baseEntry?.Sha256,
                    SizeBytes = fi.Length
                };
                changedPaths.Add(st.RelativePath);
            }
        }
        else
        {
            // 若 svn status 不可用（例如桩环境），退回 stat+SHA256 增量检测。
            CaptureStatFallbackDiff(repoRoot, ignoreRules, manifest, diffFiles, changedPaths, cancellationToken);
        }

        // 无论 svn status 是否覆盖，均补充检查预备份范围内文件与已登记的 pre-existing 缺口。
        foreach (var baseEntry in manifest.ScopeBackups.Values)
        {
            if (diffFiles.ContainsKey(baseEntry.RelativePath))
            {
                continue;
            }

            string fullPath = ResolveSafeTargetPath(repoRoot, baseEntry.RelativePath);
            if (!File.Exists(fullPath))
            {
                diffFiles[baseEntry.RelativePath] = new VcsFileEntry
                {
                    RelativePath = baseEntry.RelativePath,
                    ChangeKind = VcsFileChangeKind.Deleted,
                    Sha256 = null,
                    BaselineSha256 = baseEntry.Sha256,
                    SizeBytes = 0
                };
                changedPaths.Add(baseEntry.RelativePath);
                continue;
            }

            FileInfo fi = new(fullPath);
            if (fi.Length != baseEntry.SizeBytes || fi.LastWriteTimeUtc.Ticks != baseEntry.LastWriteTicksUtc)
            {
                string sha = TaskGovernanceService.ComputeFileSha256(fullPath);
                if (!string.Equals(sha, baseEntry.Sha256, StringComparison.OrdinalIgnoreCase))
                {
                    diffFiles[baseEntry.RelativePath] = new VcsFileEntry
                    {
                        RelativePath = baseEntry.RelativePath,
                        ChangeKind = VcsFileChangeKind.Modified,
                        Sha256 = sha,
                        BaselineSha256 = baseEntry.Sha256,
                        SizeBytes = fi.Length
                    };
                    changedPaths.Add(baseEntry.RelativePath);
                }
            }
        }

        StringBuilder fpBuilder = new();
        foreach (VcsFileEntry entry in diffFiles.Values.OrderBy(e => e.RelativePath, StringComparer.OrdinalIgnoreCase))
        {
            fpBuilder.Append(entry.RelativePath)
                .Append('|')
                .Append(entry.ChangeKind)
                .Append('|')
                .Append(entry.Sha256 ?? "DELETED")
                .Append('\n');
        }
        string fingerprint = TaskGovernanceService.ComputeBytesSha256(Encoding.UTF8.GetBytes(fpBuilder.ToString()));

        return new VcsCandidateSnapshot
        {
            BaselineId = manifest.BaselineId,
            Fingerprint = fingerprint,
            CommitOrRevision = manifest.BaselineId,
            Files = diffFiles,
            ChangedPaths = changedPaths,
            IsClean = true
        };
    }

    private async Task<VcsApplyResult> ApplyInPlaceToBaselineAsync(
        TaskItem task,
        SvnInPlaceManifest manifest,
        VcsCandidateSnapshot? expectedSubmittedCandidate,
        Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
        CancellationToken cancellationToken)
    {
        VcsCandidateSnapshot candidate = await CaptureInPlaceCandidateAsync(manifest, cancellationToken).ConfigureAwait(false);
        if (candidate.Files.Count == 0)
        {
            return new VcsApplyResult
            {
                Succeeded = false,
                FailureKind = Core.Enums.Enum_MergeFailureKind.WorkspaceInvalid,
                FailureReason = "当前 SVN 工作副本相对基线没有任何有效文件改动。",
                OutputLog = "当前 SVN 工作副本相对基线没有任何有效文件改动。"
            };
        }

        if (expectedSubmittedCandidate is not null &&
            !string.Equals(candidate.Fingerprint, expectedSubmittedCandidate.Fingerprint, StringComparison.OrdinalIgnoreCase))
        {
            return new VcsApplyResult
            {
                Succeeded = false,
                FailureKind = Core.Enums.Enum_MergeFailureKind.DeliveryVerificationFailed,
                FailureReason = "提交交付后工作副本发生了未校验的新改动，请重新交卷验证。",
                OutputLog = "提交交付后工作副本发生了未校验的新改动，请重新交卷验证。"
            };
        }

        if (preCommitGuard is not null)
        {
            VcsPreCommitGuardContext guardCtx = new()
            {
                TaskId = task.Id,
                CandidateFiles = candidate.Files,
                IsGitRebase = false
            };
            string? guardError = await preCommitGuard(guardCtx).ConfigureAwait(false);
            if (!string.IsNullOrWhiteSpace(guardError))
            {
                return new VcsApplyResult
                {
                    Succeeded = false,
                    FailureKind = Core.Enums.Enum_MergeFailureKind.DeliveryVerificationFailed,
                    FailureReason = guardError,
                    OutputLog = guardError
                };
            }
        }

        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        Dictionary<string, VcsFileEntry> verifiedEntries = new(StringComparer.OrdinalIgnoreCase);
        foreach (VcsFileEntry entry in candidate.Files.Values)
        {
            string targetPath = ResolveSafeTargetPath(repoRoot, entry.RelativePath);
            if (entry.ChangeKind == VcsFileChangeKind.Deleted)
            {
                if (File.Exists(targetPath))
                {
                    return new VcsApplyResult
                    {
                        Succeeded = false,
                        FailureKind = Core.Enums.Enum_MergeFailureKind.DeliveryVerificationFailed,
                        FailureReason = $"原地交付校验失败：待删除文件 {entry.RelativePath} 在工作副本中仍存在。"
                    };
                }
                verifiedEntries[entry.RelativePath] = entry;
            }
            else
            {
                if (!File.Exists(targetPath))
                {
                    return new VcsApplyResult
                    {
                        Succeeded = false,
                        FailureKind = Core.Enums.Enum_MergeFailureKind.DeliveryVerificationFailed,
                        FailureReason = $"原地交付校验失败：目标文件 {entry.RelativePath} 不存在。"
                    };
                }

                string actualSha = TaskGovernanceService.ComputeFileSha256(targetPath);
                if (!string.Equals(actualSha, entry.Sha256, StringComparison.OrdinalIgnoreCase))
                {
                    return new VcsApplyResult
                    {
                        Succeeded = false,
                        FailureKind = Core.Enums.Enum_MergeFailureKind.DeliveryVerificationFailed,
                        FailureReason = $"原地交付逐字节校验失败：{entry.RelativePath} 期望 {entry.Sha256}，实测 {actualSha}。"
                    };
                }

                FileInfo fi = new(targetPath);
                verifiedEntries[entry.RelativePath] = new VcsFileEntry
                {
                    RelativePath = entry.RelativePath,
                    ChangeKind = entry.ChangeKind,
                    Sha256 = actualSha,
                    BaselineSha256 = entry.BaselineSha256,
                    SizeBytes = fi.Length
                };
            }
        }

        string deliveredRef = $"svn-inplace-{candidate.Fingerprint[..Math.Min(12, candidate.Fingerprint.Length)]}";
        VcsApplyResult preSvnResult = new()
        {
            Succeeded = true,
            DeliveredRef = deliveredRef,
            TreeOrManifestHash = candidate.Fingerprint,
            DeliveredFiles = verifiedEntries,
            OutputLog = $"SVN 原地受影响文件备份模式已完成校验（{verifiedEntries.Count} 个文件，清单：{deliveredRef}）。"
        };

        VcsApplyResult finalResult = await ApplySvnMetadataAndOptionalCommitAsync(task, preSvnResult, cancellationToken).ConfigureAwait(false);
        if (finalResult.Succeeded)
        {
            _watcherRegistry.Stop(task.Id, clearDirtyPaths: true);
            manifest.IsDelivered = true;
            SaveInPlaceManifest(task.Id, manifest);
            CleanBackupFoldersSafe(manifest);
            ReleaseInPlaceLock(task.Id);
        }

        return finalResult;
    }

    private async Task<VcsApplyResult> ApplySvnMetadataAndOptionalCommitAsync(
        TaskItem task,
        VcsApplyResult applyResult,
        CancellationToken cancellationToken)
    {
        StringBuilder logBuilder = new(applyResult.OutputLog);
        List<string> addedPaths = applyResult.DeliveredFiles.Values
            .Where(f => f.ChangeKind == VcsFileChangeKind.Added)
            .Select(f => f.RelativePath)
            .ToList();
        List<string> deletedPaths = applyResult.DeliveredFiles.Values
            .Where(f => f.ChangeKind == VcsFileChangeKind.Deleted)
            .Select(f => f.RelativePath)
            .ToList();

        if (addedPaths.Count > 0)
        {
            List<string> addArgs = ["add", "--parents", "--force", .. addedPaths];
            CommandExecutionResult? addRes = await RunSvnSafeAsync(addArgs, cancellationToken).ConfigureAwait(false);
            if (addRes is not null)
            {
                logBuilder.AppendLine($"[svn add] exit={addRes.ExitCode}");
            }
        }

        if (deletedPaths.Count > 0)
        {
            List<string> delArgs = ["delete", "--force", .. deletedPaths];
            CommandExecutionResult? delRes = await RunSvnSafeAsync(delArgs, cancellationToken).ConfigureAwait(false);
            if (delRes is not null)
            {
                logBuilder.AppendLine($"[svn delete] exit={delRes.ExitCode}");
            }
        }

        string deliveredRef = applyResult.DeliveredRef ?? string.Empty;
        if (_config.SvnAutoCommit)
        {
            List<string> targets = applyResult.DeliveredFiles.Keys.ToList();
            string commitMessage = $"AgentBoard task #{task.Id}: {task.Title}";
            List<string> commitArgs = ["commit", "-m", commitMessage, .. targets];
            int maxTransientRetries = Math.Clamp(_config.MaxTransientPushRetries, 0, 10);

            CommandExecutionResult? commitRes = null;
            bool sawTransientNetworkError = false;
            bool confirmedCommittedAfterDrop = false;
            bool transientExhausted = false;

            for (int transientAttempt = 0; ; transientAttempt++)
            {
                commitRes = await RunSvnSafeAsync(commitArgs, cancellationToken).ConfigureAwait(false);
                string attemptLabel = transientAttempt == 0
                    ? "svn commit"
                    : $"svn commit retry={transientAttempt}/{maxTransientRetries}";
                if (commitRes is not null)
                {
                    logBuilder.AppendLine($"[{attemptLabel}] exit={commitRes.ExitCode}");
                    if (!string.IsNullOrWhiteSpace(commitRes.CombinedOutput))
                    {
                        logBuilder.AppendLine(commitRes.CombinedOutput);
                    }
                }

                if (commitRes is not null && commitRes.Succeeded)
                {
                    break;
                }

                if (commitRes is not null && TransientGitNetworkClassifier.IsTransientNetworkFailure(commitRes))
                {
                    sawTransientNetworkError = true;
                    if (transientAttempt < maxTransientRetries)
                    {
                        int nextRetry = transientAttempt + 1;
                        TimeSpan delay = TransientGitNetworkClassifier.ComputeBackoffDelay(nextRetry);
                        logBuilder.AppendLine(
                            $"[TransientSvnCommitRetry] svn commit 遇瞬时网络故障，保留本地工作副本与 metadata，退避 {(int)delay.TotalMilliseconds}ms 后执行第 {nextRetry}/{maxTransientRetries} 次重试。");
                        await TransientNetworkRetryDelayAsync(delay, cancellationToken).ConfigureAwait(false);
                        continue;
                    }

                    transientExhausted = true;
                    break;
                }

                if (commitRes is not null && sawTransientNetworkError &&
                    await TryConfirmSvnAlreadyCommittedAfterDropAsync(task.Id, targets, commitRes.CombinedOutput, logBuilder, cancellationToken).ConfigureAwait(false))
                {
                    confirmedCommittedAfterDrop = true;
                }

                break;
            }

            if (!confirmedCommittedAfterDrop && (commitRes is null || !commitRes.Succeeded))
            {
                // 耗尽前最后再检查一次服务端是否其实已入库（覆盖最后一次重连回包断连）。
                if (sawTransientNetworkError &&
                    await TryConfirmSvnAlreadyCommittedAfterDropAsync(task.Id, targets, commitRes?.CombinedOutput, logBuilder, cancellationToken).ConfigureAwait(false))
                {
                    confirmedCommittedAfterDrop = true;
                }
            }

            if (!confirmedCommittedAfterDrop && (commitRes is null || !commitRes.Succeeded))
            {
                return new VcsApplyResult
                {
                    Succeeded = false,
                    FailureKind = transientExhausted
                        ? Core.Enums.Enum_MergeFailureKind.TransientNetworkFailed
                        : Core.Enums.Enum_MergeFailureKind.InternalError,
                    FailureReason = transientExhausted
                        ? $"文件已写回本地 SVN 工作副本，但 svn commit 遇瞬时网络故障（已重试 {maxTransientRetries} 次仍失败，本地副本未回滚，待网络恢复后重试即可）：{commitRes?.CombinedOutput ?? "网络超时"}"
                        : $"文件已写回本地 SVN 工作副本，但 svn commit 失败：{commitRes?.CombinedOutput ?? "找不到 svn 命令"}",
                    OutputLog = logBuilder.ToString()
                };
            }

            string? newRev = await TryGetSvnRevisionAsync(cancellationToken).ConfigureAwait(false);
            if (!string.IsNullOrWhiteSpace(newRev))
            {
                deliveredRef = $"r{newRev}";
            }
            logBuilder.AppendLine($"[svn commit] {deliveredRef}");
        }

        return new VcsApplyResult
        {
            Succeeded = true,
            DeliveredRef = deliveredRef,
            TreeOrManifestHash = applyResult.TreeOrManifestHash,
            BaseHeadHash = applyResult.BaseHeadHash,
            DeliveredFiles = applyResult.DeliveredFiles,
            AutoMergedFiles = applyResult.AutoMergedFiles,
            OutputLog = logBuilder.ToString()
        };
    }

    private async Task<bool> TryConfirmSvnAlreadyCommittedAfterDropAsync(
        long taskId,
        IReadOnlyList<string> targets,
        string? retryErrorOutput,
        StringBuilder logBuilder,
        CancellationToken cancellationToken)
    {
        // 情形 1：目标文件在本地工作副本中已无任何未提交改动（说明前次提交已落库并完成本地元信息更新）。
        if (targets.Count > 0)
        {
            List<string> statusArgs = ["status", .. targets];
            CommandExecutionResult? statusRes = await RunSvnSafeAsync(statusArgs, cancellationToken).ConfigureAwait(false);
            if (statusRes is not null && statusRes.Succeeded && string.IsNullOrWhiteSpace(statusRes.StandardOutput))
            {
                logBuilder.AppendLine($"[TransientSvnCommitRetry] 复核 svn status 目标路径已无未提交改动，确认工单 #{taskId} 前次提交已成功入库。");
                return true;
            }
        }

        // 情形 2：前次 svn commit 服务端已落库但回包断连，导致再次提交报 out of date / nothing to commit / already exists。
        bool looksLikePostCommitMismatch = !string.IsNullOrWhiteSpace(retryErrorOutput) &&
            (retryErrorOutput.Contains("out of date", StringComparison.OrdinalIgnoreCase)
             || retryErrorOutput.Contains("E155011", StringComparison.OrdinalIgnoreCase)
             || retryErrorOutput.Contains("E160028", StringComparison.OrdinalIgnoreCase)
             || retryErrorOutput.Contains("E170004", StringComparison.OrdinalIgnoreCase)
             || retryErrorOutput.Contains("already exists", StringComparison.OrdinalIgnoreCase)
             || retryErrorOutput.Contains("nothing to commit", StringComparison.OrdinalIgnoreCase));

        if (!looksLikePostCommitMismatch)
        {
            return false;
        }

        string taskMarker = $"AgentBoard task #{taskId}:";
        CommandExecutionResult? logRes = await RunSvnSafeAsync(
            ["log", "-r", "HEAD:1", "-l", "5", "--non-interactive"],
            cancellationToken).ConfigureAwait(false);
        if (logRes is not null && logRes.Succeeded &&
            logRes.StandardOutput.Contains(taskMarker, StringComparison.Ordinal))
        {
            logBuilder.AppendLine($"[TransientSvnCommitRetry] 复核远端 svn log 已包含 `{taskMarker}`，确认前次提交在回包断连前已成功入库。");
            return true;
        }

        return false;
    }

    private async Task RollbackInPlaceAsync(
        TaskItem task,
        SvnInPlaceManifest manifest,
        CancellationToken cancellationToken)
    {
        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        VcsCandidateSnapshot current = await CaptureInPlaceCandidateAsync(manifest, cancellationToken).ConfigureAwait(false);

        List<string> svnRevertCleanTargets = [];
        foreach (VcsFileEntry entry in current.Files.Values)
        {
            string rel = entry.RelativePath;
            string targetPath = ResolveSafeTargetPath(repoRoot, rel);

            if (manifest.PreExistingDirty.TryGetValue(rel, out SvnPreDirtyEntry? preDirty))
            {
                try
                {
                    if (preDirty.ExistedOnDisk && !string.IsNullOrWhiteSpace(preDirty.BackupRelativePath) &&
                        !string.IsNullOrWhiteSpace(manifest.PreExistingBackupRootPath))
                    {
                        string backupPath = Path.Combine(
                            manifest.PreExistingBackupRootPath,
                            preDirty.BackupRelativePath.Replace('/', Path.DirectorySeparatorChar));
                        if (File.Exists(backupPath))
                        {
                            string? parent = Path.GetDirectoryName(targetPath);
                            if (!string.IsNullOrEmpty(parent)) Directory.CreateDirectory(parent);
                            ClearReadOnlyAttribute(targetPath);
                            File.Copy(backupPath, targetPath, overwrite: true);
                            File.SetLastWriteTimeUtc(targetPath, new DateTime(preDirty.LastWriteTicksUtc, DateTimeKind.Utc));
                        }
                    }
                    else if (!preDirty.ExistedOnDisk && File.Exists(targetPath))
                    {
                        ClearReadOnlyAttribute(targetPath);
                        File.Delete(targetPath);
                    }
                }
                catch { }
                continue;
            }

            if (entry.ChangeKind == VcsFileChangeKind.Added)
            {
                try
                {
                    await RunSvnSafeAsync(["revert", "--depth=empty", rel], cancellationToken).ConfigureAwait(false);
                    if (File.Exists(targetPath))
                    {
                        ClearReadOnlyAttribute(targetPath);
                        File.Delete(targetPath);
                    }
                    PruneEmptyParentDirectories(Path.GetDirectoryName(targetPath), repoRoot);
                }
                catch { }
                continue;
            }

            svnRevertCleanTargets.Add(rel);
        }

        if (svnRevertCleanTargets.Count > 0)
        {
            List<string> revertArgs = ["revert", "--depth=empty", .. svnRevertCleanTargets];
            await RunSvnSafeAsync(revertArgs, cancellationToken).ConfigureAwait(false);

            foreach (string rel in svnRevertCleanTargets)
            {
                if (manifest.ScopeBackups.TryGetValue(rel, out var scopeEntry) &&
                    !string.IsNullOrWhiteSpace(scopeEntry.BackupRelativePath) &&
                    !string.IsNullOrWhiteSpace(manifest.ScopeBackupRootPath))
                {
                    try
                    {
                        string targetPath = ResolveSafeTargetPath(repoRoot, rel);
                        string backupPath = Path.Combine(
                            manifest.ScopeBackupRootPath,
                            scopeEntry.BackupRelativePath.Replace('/', Path.DirectorySeparatorChar));
                        if (File.Exists(backupPath))
                        {
                            bool needCopy = !File.Exists(targetPath) ||
                                !string.Equals(TaskGovernanceService.ComputeFileSha256(targetPath), scopeEntry.Sha256, StringComparison.OrdinalIgnoreCase);
                            if (needCopy)
                            {
                                string? parent = Path.GetDirectoryName(targetPath);
                                if (!string.IsNullOrEmpty(parent)) Directory.CreateDirectory(parent);
                                ClearReadOnlyAttribute(targetPath);
                                File.Copy(backupPath, targetPath, overwrite: true);
                                File.SetLastWriteTimeUtc(targetPath, new DateTime(scopeEntry.LastWriteTicksUtc, DateTimeKind.Utc));
                            }
                        }
                    }
                    catch { }
                }
            }
        }
    }

    private void CaptureStatFallbackDiff(
        string repoRoot,
        ScopePathMatcher.ScopeRuleSet ignoreRules,
        SvnInPlaceManifest manifest,
        Dictionary<string, VcsFileEntry> diffFiles,
        HashSet<string> changedPaths,
        CancellationToken cancellationToken)
    {
        if (manifest.StatIndexTruncated)
        {
            return;
        }

        bool hasFullStatIndex = manifest.FullStatIndexBuilt || manifest.StatIndex.Count > 0;
        ScopePathMatcher.ScopeRuleSet? fallbackScopeRules = null;
        int fallbackMaxFiles = int.MaxValue;
        if (!hasFullStatIndex)
        {
            if (manifest.ScopedRoots.Count == 0)
            {
                // 未构建全仓 StatIndex 且无 ScopedRoots 时不做无界全仓扫描，避免把无关文件误标为新增。
                return;
            }

            fallbackScopeRules = ScopePathMatcher.Compile(manifest.ScopedRoots);
            fallbackMaxFiles = _config.SnapshotMaxFiles;
        }

        (List<ProbedFileInfo> currentFiles, _) = RepositorySizeProber.ScanFiles(
            repoRoot,
            ignoreRules,
            scopeRules: fallbackScopeRules,
            fallbackMaxFiles,
            long.MaxValue,
            throwOnLimit: false,
            cancellationToken);

        Dictionary<string, ProbedFileInfo> currentByRel = currentFiles.ToDictionary(
            f => f.RelativePath,
            StringComparer.OrdinalIgnoreCase);

        foreach (ProbedFileInfo cur in currentFiles)
        {
            if (manifest.PreExistingDirty.TryGetValue(cur.RelativePath, out SvnPreDirtyEntry? pre))
            {
                if (pre.ExistedOnDisk && cur.SizeBytes == pre.SizeBytes && cur.LastWriteTicksUtc == pre.LastWriteTicksUtc)
                {
                    continue;
                }
                string sha = TaskGovernanceService.ComputeFileSha256(cur.FullPath);
                if (pre.ExistedOnDisk && string.Equals(sha, pre.Sha256, StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }
                diffFiles[cur.RelativePath] = new VcsFileEntry
                {
                    RelativePath = cur.RelativePath,
                    ChangeKind = pre.ExistedOnDisk ? VcsFileChangeKind.Modified : VcsFileChangeKind.Added,
                    Sha256 = sha,
                    BaselineSha256 = pre.Sha256,
                    SizeBytes = cur.SizeBytes
                };
                changedPaths.Add(cur.RelativePath);
            }
            else if (manifest.ScopeBackups.TryGetValue(cur.RelativePath, out var scopeEntry))
            {
                if (cur.SizeBytes == scopeEntry.SizeBytes && cur.LastWriteTicksUtc == scopeEntry.LastWriteTicksUtc)
                {
                    continue;
                }
                string sha = TaskGovernanceService.ComputeFileSha256(cur.FullPath);
                if (string.Equals(sha, scopeEntry.Sha256, StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }
                diffFiles[cur.RelativePath] = new VcsFileEntry
                {
                    RelativePath = cur.RelativePath,
                    ChangeKind = VcsFileChangeKind.Modified,
                    Sha256 = sha,
                    BaselineSha256 = scopeEntry.Sha256,
                    SizeBytes = cur.SizeBytes
                };
                changedPaths.Add(cur.RelativePath);
            }
            else if (manifest.StatIndex.TryGetValue(cur.RelativePath, out var statEntry))
            {
                if (cur.SizeBytes == statEntry.SizeBytes && cur.LastWriteTicksUtc == statEntry.LastWriteTicksUtc)
                {
                    continue;
                }
                string sha = TaskGovernanceService.ComputeFileSha256(cur.FullPath);
                diffFiles[cur.RelativePath] = new VcsFileEntry
                {
                    RelativePath = cur.RelativePath,
                    ChangeKind = VcsFileChangeKind.Modified,
                    Sha256 = sha,
                    SizeBytes = cur.SizeBytes
                };
                changedPaths.Add(cur.RelativePath);
            }
            else
            {
                string sha = TaskGovernanceService.ComputeFileSha256(cur.FullPath);
                diffFiles[cur.RelativePath] = new VcsFileEntry
                {
                    RelativePath = cur.RelativePath,
                    ChangeKind = VcsFileChangeKind.Added,
                    Sha256 = sha,
                    SizeBytes = cur.SizeBytes
                };
                changedPaths.Add(cur.RelativePath);
            }
        }

        foreach (string statRel in manifest.StatIndex.Keys)
        {
            if (!currentByRel.ContainsKey(statRel) && !diffFiles.ContainsKey(statRel))
            {
                diffFiles[statRel] = new VcsFileEntry
                {
                    RelativePath = statRel,
                    ChangeKind = VcsFileChangeKind.Deleted,
                    SizeBytes = 0
                };
                changedPaths.Add(statRel);
            }
        }
    }

    private WorkspaceSizeProbeResult GetEffectiveProbe(bool forceRefresh, CancellationToken cancellationToken)
    {
        if (_config.WorkspaceIsolationMode != Enum_WorkspaceIsolationMode.Auto)
        {
            return RepositorySizeProber.ProbeDirectory(
                _config,
                _config.SnapshotMaxFiles,
                _config.SnapshotMaxTotalBytes,
                cancellationToken);
        }

        lock (_probeLock)
        {
            if (_leaseLockStore.HasInMemoryActiveTask && _cachedProbe?.EffectiveMode == Enum_WorkspaceIsolationMode.InPlaceBackup)
            {
                return _cachedProbe;
            }

            if (_leaseLockStore.TryGetActiveHolder(ResolveInPlaceManifestState, out long diskHolderId))
            {
                _cachedProbe ??= new WorkspaceSizeProbeResult(
                    Enum_WorkspaceIsolationMode.InPlaceBackup,
                    ExceededLimit: true,
                    SampledFiles: 0,
                    SampledBytes: 0,
                    $"工单 #{diskHolderId} 正在进行 SVN 原地受影响文件备份隔离。");
                return _cachedProbe;
            }

            if (!forceRefresh &&
                _cachedProbe is not null &&
                DateTimeOffset.UtcNow - _cachedProbeAtUtc < ProbeCacheTtl)
            {
                return _cachedProbe;
            }
        }

        WorkspaceSizeProbeResult fresh = RepositorySizeProber.ProbeDirectory(
            _config,
            _config.SnapshotMaxFiles,
            _config.SnapshotMaxTotalBytes,
            cancellationToken);
        UpdateCachedProbe(fresh);
        return fresh;
    }

    private void UpdateCachedProbe(WorkspaceSizeProbeResult probe)
    {
        lock (_probeLock)
        {
            _cachedProbe = probe;
            _cachedProbeAtUtc = DateTimeOffset.UtcNow;
        }
    }

    private string GetInPlaceTaskDir(long taskId)
    {
        string dir = Path.Combine(_config.ResolveDataDirectoryPath(), "vcs-snapshots", $"svn-task-{taskId}");
        Directory.CreateDirectory(dir);
        return dir;
    }

    private string GetInPlaceManifestPath(long taskId)
    {
        return Path.Combine(GetInPlaceTaskDir(taskId), "svn-inplace.json");
    }

    private InPlaceManifestState ResolveInPlaceManifestState(long taskId)
    {
        SvnInPlaceManifest? manifest = TryLoadInPlaceManifest(taskId);
        if (manifest is null)
        {
            return InPlaceManifestState.Missing;
        }

        return manifest is { IsDelivered: false, IsRolledBack: false }
            ? InPlaceManifestState.Active
            : InPlaceManifestState.Released;
    }

    private void EnsureAndAcquireInPlaceLock(long taskId)
    {
        _leaseLockStore.Acquire(
            taskId,
            ResolveInPlaceManifestState,
            holderId => $"当前 SVN 仓库处于原地受影响文件备份模式（串行执行），工单 #{holderId} 正在占用主工作区。");
    }

    private void ReleaseInPlaceLock(long taskId) => _leaseLockStore.Release(taskId);

    private SvnInPlaceManifest? TryLoadInPlaceManifest(long taskId)
    {
        string path = Path.Combine(_config.ResolveDataDirectoryPath(), "vcs-snapshots", $"svn-task-{taskId}", "svn-inplace.json");
        if (!File.Exists(path))
        {
            return null;
        }

        try
        {
            SvnInPlaceManifest? parsed = JsonSerializer.Deserialize<SvnInPlaceManifest>(
                File.ReadAllText(path),
                BoardJsonOptions.McpCompact);
            if (parsed is not null)
            {
                parsed.PreExistingDirty = new Dictionary<string, SvnPreDirtyEntry>(parsed.PreExistingDirty, StringComparer.OrdinalIgnoreCase);
                parsed.ScopeBackups = new Dictionary<string, DirectorySnapshotWorkspaceProvider.BaselineEntry>(parsed.ScopeBackups, StringComparer.OrdinalIgnoreCase);
                parsed.StatIndex = new Dictionary<string, DirectorySnapshotWorkspaceProvider.StatIndexEntry>(parsed.StatIndex, StringComparer.OrdinalIgnoreCase);
            }
            return parsed;
        }
        catch
        {
            return null;
        }
    }

    private void SaveInPlaceManifest(long taskId, SvnInPlaceManifest manifest)
    {
        InPlaceLeaseLockStore.WriteTextAtomic(
            GetInPlaceManifestPath(taskId),
            JsonSerializer.Serialize(manifest, BoardJsonOptions.McpCompact));
    }

    private static bool TryParseSvnStatusOutput(
        string repoRoot,
        ScopePathMatcher.ScopeRuleSet ignoreRules,
        string output,
        out List<SvnStatusEntry> entries)
    {
        entries = [];
        if (string.IsNullOrWhiteSpace(output))
        {
            return true;
        }

        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        bool sawAnyStatusLine = false;
        foreach (string rawLine in output.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            if (rawLine.StartsWith("Summary of conflicts", StringComparison.OrdinalIgnoreCase) ||
                rawLine.StartsWith("---", StringComparison.Ordinal) ||
                rawLine.StartsWith(">", StringComparison.Ordinal) ||
                rawLine.StartsWith("Performing status on external item", StringComparison.OrdinalIgnoreCase) ||
                rawLine.StartsWith("Status against revision:", StringComparison.OrdinalIgnoreCase) ||
                rawLine.StartsWith("  Text conflicts:", StringComparison.OrdinalIgnoreCase) ||
                rawLine.StartsWith("  Tree conflicts:", StringComparison.OrdinalIgnoreCase) ||
                rawLine.StartsWith("  Property conflicts:", StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            if (rawLine.Length < 9 || rawLine[7] != ' ')
            {
                if (!sawAnyStatusLine)
                {
                    entries.Clear();
                    return false;
                }
                continue;
            }

            char col0 = rawLine[0];
            if (!IsKnownSvnStatusCol0(col0))
            {
                if (!sawAnyStatusLine)
                {
                    entries.Clear();
                    return false;
                }
                continue;
            }

            sawAnyStatusLine = true;
            if (col0 == 'X')
            {
                // svn:externals 定义目录本身不作为本仓文件改动项。
                continue;
            }

            string relRaw = rawLine[8..].Trim();
            if (!TryNormalizeRepoRelativePath(repoRoot, relRaw, out string norm, out string fullPath) ||
                ignoreRules.IsMatch(norm))
            {
                continue;
            }

            if (Directory.Exists(fullPath))
            {
                if (col0 == '?')
                {
                    ScopePathMatcher.ScopeRuleSet subRules = ScopePathMatcher.Compile([norm.EndsWith('/') ? norm : $"{norm}/"]);
                    (List<ProbedFileInfo> subFiles, _) = RepositorySizeProber.ScanFiles(
                        repoRoot,
                        ignoreRules,
                        subRules,
                        int.MaxValue,
                        long.MaxValue,
                        throwOnLimit: false,
                        CancellationToken.None);
                    foreach (ProbedFileInfo f in subFiles)
                    {
                        if (seen.Add(f.RelativePath))
                        {
                            entries.Add(new SvnStatusEntry('?', f.RelativePath));
                        }
                    }
                }
                // 目录本身（例如目录属性修改 ` M      src` 或新增目录 `A       src/newdir`）不是文件，其下文件由各自状态行追踪。
                continue;
            }

            if (seen.Add(norm))
            {
                entries.Add(new SvnStatusEntry(col0, norm));
            }
        }

        return true;
    }

    private static bool TryNormalizeRepoRelativePath(
        string repoRoot,
        string rawPath,
        out string normalizedRelative,
        out string fullPath)
    {
        normalizedRelative = string.Empty;
        fullPath = string.Empty;

        string trimmed = rawPath.Trim().Trim('"');
        if (string.IsNullOrWhiteSpace(trimmed))
        {
            return false;
        }

        string fullRoot = Path.GetFullPath(repoRoot)
            .TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        string rootPrefix = fullRoot + Path.DirectorySeparatorChar;
        StringComparison cmp = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;

        string candidateFull;
        try
        {
            string osPath = trimmed.Replace('\\', Path.DirectorySeparatorChar).Replace('/', Path.DirectorySeparatorChar);
            candidateFull = Path.IsPathRooted(osPath)
                ? Path.GetFullPath(osPath)
                : Path.GetFullPath(Path.Combine(fullRoot, osPath));
        }
        catch
        {
            return false;
        }

        // 仓库根目录本身（例如 ` M      .` 的属性修改）或越出仓库根的路径不作为文件项追踪。
        if (!candidateFull.StartsWith(rootPrefix, cmp))
        {
            return false;
        }

        string rel = ScopePathMatcher.NormalizePath(Path.GetRelativePath(fullRoot, candidateFull), allowTrailingSlash: false);
        if (string.IsNullOrWhiteSpace(rel) ||
            string.Equals(rel, ".", StringComparison.Ordinal) ||
            string.Equals(rel, "..", StringComparison.Ordinal) ||
            rel.StartsWith("../", StringComparison.Ordinal))
        {
            return false;
        }

        normalizedRelative = rel;
        fullPath = candidateFull;
        return true;
    }

    private static bool IsKnownSvnStatusCol0(char ch) =>
        ch is ' ' or 'A' or 'C' or 'D' or 'I' or 'M' or 'R' or 'X' or '?' or '!' or '~';

    private static List<string> BuildPreBackupPatterns(TaskItem task)
    {
        List<string> patterns = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);

        foreach (string scope in task.AllowedScopes)
        {
            if (!string.IsNullOrWhiteSpace(scope) && seen.Add(scope.Trim()))
            {
                patterns.Add(scope.Trim());
            }
        }

        foreach (string refPath in RepositorySizeProber.ExtractContextRefPaths(task.ContextRefs))
        {
            if (seen.Add(refPath))
            {
                patterns.Add(refPath);
            }
        }

        return patterns;
    }

    private static void CopyFilesToBackupMap(
        IReadOnlyList<ProbedFileInfo> files,
        string backupRoot,
        Dictionary<string, DirectorySnapshotWorkspaceProvider.BaselineEntry> targetMap,
        CancellationToken cancellationToken)
    {
        if (files.Count == 0)
        {
            return;
        }

        DirectorySnapshotWorkspaceProvider.BaselineEntry[] entries = new DirectorySnapshotWorkspaceProvider.BaselineEntry[files.Count];
        Parallel.For(
            0,
            files.Count,
            new ParallelOptions { MaxDegreeOfParallelism = Math.Min(Environment.ProcessorCount, 8), CancellationToken = cancellationToken },
            i =>
            {
                ProbedFileInfo src = files[i];
                string dstPath = Path.Combine(backupRoot, src.RelativePath.Replace('/', Path.DirectorySeparatorChar));
                string? parent = Path.GetDirectoryName(dstPath);
                if (!string.IsNullOrEmpty(parent))
                {
                    Directory.CreateDirectory(parent);
                }

                File.Copy(src.FullPath, dstPath, overwrite: true);
                ClearReadOnlyAttribute(dstPath);
                File.SetLastWriteTimeUtc(dstPath, new DateTime(src.LastWriteTicksUtc, DateTimeKind.Utc));

                entries[i] = new DirectorySnapshotWorkspaceProvider.BaselineEntry
                {
                    RelativePath = src.RelativePath,
                    SizeBytes = src.SizeBytes,
                    LastWriteTicksUtc = src.LastWriteTicksUtc,
                    Sha256 = TaskGovernanceService.ComputeFileSha256(dstPath),
                    BackupRelativePath = src.RelativePath
                };
            });

        foreach (var entry in entries)
        {
            targetMap[entry.RelativePath] = entry;
        }
    }

    private void CleanBackupFoldersSafe(SvnInPlaceManifest manifest)
    {
        if (!string.IsNullOrWhiteSpace(manifest.PreExistingBackupRootPath) &&
            !RepositorySizeProber.IsSameOrAncestorPath(manifest.PreExistingBackupRootPath, _config.RepositoryRoot))
        {
            CleanDirectorySafe(manifest.PreExistingBackupRootPath);
        }

        if (!string.IsNullOrWhiteSpace(manifest.ScopeBackupRootPath) &&
            !RepositorySizeProber.IsSameOrAncestorPath(manifest.ScopeBackupRootPath, _config.RepositoryRoot))
        {
            CleanDirectorySafe(manifest.ScopeBackupRootPath);
        }
    }

    private static string ResolveSafeTargetPath(string repoRoot, string relativePath)
    {
        string normalized = ScopePathMatcher.NormalizeAndValidateScopePattern(relativePath).TrimEnd('/');
        string full = Path.GetFullPath(Path.Combine(repoRoot, normalized.Replace('/', Path.DirectorySeparatorChar)));
        string prefix = repoRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar) + Path.DirectorySeparatorChar;
        StringComparison cmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
        if (!full.StartsWith(prefix, cmp))
        {
            throw new InvalidOperationException($"越界路径被拦截：{relativePath}");
        }
        return full;
    }

    private static void ClearReadOnlyAttribute(string filePath)
    {
        try
        {
            if (File.Exists(filePath))
            {
                FileAttributes attrs = File.GetAttributes(filePath);
                if ((attrs & FileAttributes.ReadOnly) != 0)
                {
                    File.SetAttributes(filePath, attrs & ~FileAttributes.ReadOnly);
                }
            }
        }
        catch { }
    }

    private static void CleanDirectorySafe(string path)
    {
        if (!Directory.Exists(path))
        {
            return;
        }

        try
        {
            foreach (string file in Directory.EnumerateFiles(path, "*", SearchOption.AllDirectories))
            {
                ClearReadOnlyAttribute(file);
            }
            Directory.Delete(path, recursive: true);
        }
        catch { }
    }

    private static void PruneEmptyParentDirectories(string? startDir, string stopRoot)
    {
        string fullStop = Path.GetFullPath(stopRoot).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        StringComparison cmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
        string? cur = startDir;
        while (!string.IsNullOrWhiteSpace(cur))
        {
            string fullCur = Path.GetFullPath(cur).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
            if (string.Equals(fullCur, fullStop, cmp) || RepositorySizeProber.IsSameOrAncestorPath(fullCur, fullStop))
            {
                break;
            }

            try
            {
                if (Directory.Exists(fullCur) && !Directory.EnumerateFileSystemEntries(fullCur).Any())
                {
                    Directory.Delete(fullCur);
                    cur = Path.GetDirectoryName(fullCur);
                }
                else
                {
                    break;
                }
            }
            catch
            {
                break;
            }
        }
    }

    private async Task<string?> TryGetSvnRevisionAsync(CancellationToken cancellationToken)
    {
        CommandExecutionResult? res = await RunSvnSafeAsync(["info", "--show-item", "revision"], cancellationToken).ConfigureAwait(false);
        if (res is not null && res.Succeeded && long.TryParse(res.StandardOutput.Trim(), out long revNum))
        {
            return revNum.ToString();
        }

        CommandExecutionResult? fullInfo = await RunSvnSafeAsync(["info"], cancellationToken).ConfigureAwait(false);
        if (fullInfo is not null && fullInfo.Succeeded && !string.IsNullOrWhiteSpace(fullInfo.StandardOutput))
        {
            Match match = RevisionRegex().Match(fullInfo.StandardOutput);
            if (match.Success)
            {
                return match.Groups["rev"].Value;
            }
        }

        return null;
    }

    internal static List<string>? BuildScopedSvnStatusTargets(string repoRoot, IReadOnlyList<string>? patterns)
    {
        if (patterns is null || patterns.Count == 0)
        {
            return null;
        }

        List<string> resolved = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        bool sawAnyNonEmptyPattern = false;

        foreach (string rawPattern in patterns)
        {
            if (string.IsNullOrWhiteSpace(rawPattern))
            {
                continue;
            }

            sawAnyNonEmptyPattern = true;
            string normalized = ScopePathMatcher.NormalizePath(rawPattern, allowTrailingSlash: false);
            if (string.IsNullOrWhiteSpace(normalized) || string.Equals(normalized, ".", StringComparison.Ordinal))
            {
                // 指向仓库根本身，回退全仓扫描。
                return null;
            }

            string[] segments = normalized.Split('/', StringSplitOptions.RemoveEmptyEntries);
            List<string> concreteSegments = [];
            bool hitWildcard = false;
            bool invalidTraversal = false;
            foreach (string seg in segments)
            {
                if (seg is "." or "..")
                {
                    invalidTraversal = true;
                    break;
                }

                if (seg.IndexOfAny(['*', '?']) >= 0)
                {
                    hitWildcard = true;
                    break;
                }

                concreteSegments.Add(seg);
            }

            if (invalidTraversal)
            {
                continue;
            }

            if (concreteSegments.Count == 0)
            {
                // 全局通配符（如 `*.cs` / `**/*.cs` / `*`），无法收敛到子目录，回退全仓扫描。
                if (hitWildcard)
                {
                    return null;
                }
                continue;
            }

            string? current = string.Join('/', concreteSegments);
            while (!string.IsNullOrEmpty(current))
            {
                string candidateFull;
                try
                {
                    candidateFull = ResolveSafeTargetPath(repoRoot, current);
                }
                catch
                {
                    current = null;
                    break;
                }

                if (File.Exists(candidateFull) || Directory.Exists(candidateFull))
                {
                    break;
                }

                int lastSlash = current.LastIndexOf('/');
                current = lastSlash > 0 ? current[..lastSlash] : null;
            }

            if (string.IsNullOrEmpty(current))
            {
                // 待新建路径向上回溯到仓库根本身，回退全仓扫描。
                return null;
            }

            if (seen.Add(current))
            {
                resolved.Add(current);
            }
        }

        if (!sawAnyNonEmptyPattern || resolved.Count == 0)
        {
            return null;
        }

        // 按路径长度升序排序并做父子路径折叠（如同时有 `a/b` 和 `a/b/c.cs` 时仅保留 `a/b`，不误折叠 `a/b` 与 `a/bc`）。
        resolved.Sort((a, b) =>
        {
            int lenCmp = a.Length.CompareTo(b.Length);
            return lenCmp != 0 ? lenCmp : StringComparer.OrdinalIgnoreCase.Compare(a, b);
        });

        List<string> folded = [];
        foreach (string candidate in resolved)
        {
            bool coveredByParent = false;
            foreach (string kept in folded)
            {
                if (string.Equals(candidate, kept, StringComparison.OrdinalIgnoreCase) ||
                    (candidate.Length > kept.Length &&
                     candidate[kept.Length] == '/' &&
                     candidate.StartsWith(kept, StringComparison.OrdinalIgnoreCase)))
                {
                    coveredByParent = true;
                    break;
                }
            }

            if (!coveredByParent)
            {
                folded.Add(candidate);
            }
        }

        return folded;
    }

    private static List<string> BuildSvnStatusArgs(
        string repoRoot,
        IReadOnlyList<string>? patterns,
        out List<string>? scopedTargets)
    {
        scopedTargets = BuildScopedSvnStatusTargets(repoRoot, patterns);
        if (scopedTargets is { Count: > 0 })
        {
            return ["status", "--ignore-externals", .. scopedTargets];
        }

        return ["status", "--ignore-externals"];
    }

    private static int BackupPreExistingDirtyEntries(
        string repoRoot,
        string preExistingBackupDir,
        IReadOnlyList<SvnStatusEntry> statusEntries,
        Dictionary<string, SvnPreDirtyEntry> targetMap,
        Func<string, bool>? shouldInclude,
        CancellationToken cancellationToken)
    {
        int addedCount = 0;
        foreach (SvnStatusEntry st in statusEntries)
        {
            cancellationToken.ThrowIfCancellationRequested();
            if (shouldInclude is not null && !shouldInclude(st.RelativePath))
            {
                continue;
            }

            string fullPath = ResolveSafeTargetPath(repoRoot, st.RelativePath);
            if (File.Exists(fullPath))
            {
                FileInfo fi = new(fullPath);
                string backupPath = Path.Combine(preExistingBackupDir, st.RelativePath.Replace('/', Path.DirectorySeparatorChar));
                string? parent = Path.GetDirectoryName(backupPath);
                if (!string.IsNullOrEmpty(parent))
                {
                    Directory.CreateDirectory(parent);
                }
                File.Copy(fullPath, backupPath, overwrite: true);
                ClearReadOnlyAttribute(backupPath);
                File.SetLastWriteTimeUtc(backupPath, fi.LastWriteTimeUtc);

                targetMap[st.RelativePath] = new SvnPreDirtyEntry
                {
                    RelativePath = st.RelativePath,
                    StatusChar = st.StatusChar,
                    ExistedOnDisk = true,
                    SizeBytes = fi.Length,
                    LastWriteTicksUtc = fi.LastWriteTimeUtc.Ticks,
                    Sha256 = TaskGovernanceService.ComputeFileSha256(backupPath),
                    BackupRelativePath = st.RelativePath
                };
            }
            else
            {
                targetMap[st.RelativePath] = new SvnPreDirtyEntry
                {
                    RelativePath = st.RelativePath,
                    StatusChar = st.StatusChar,
                    ExistedOnDisk = false
                };
            }

            addedCount++;
        }

        return addedCount;
    }

    private TimeSpan ResolveSvnCommandTimeout()
    {
        return ProcessTimeoutHelper.Resolve(_config.SvnCommandTimeoutSeconds);
    }

    private static string FormatSvnArgsForLog(IReadOnlyList<string> args)
    {
        const int maxShown = 10;
        if (args.Count <= maxShown)
        {
            return string.Join(' ', args);
        }

        return $"{string.Join(' ', args.Take(maxShown))} ... (+{args.Count - maxShown} more)";
    }

    private static string TruncateForLog(string? text, int maxLength = 400)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return string.Empty;
        }

        string singleLine = text.Trim().Replace('\r', ' ').Replace('\n', ' ');
        return singleLine.Length <= maxLength ? singleLine : singleLine[..maxLength] + "...";
    }

    private async Task<CommandExecutionResult?> RunSvnSafeAsync(IReadOnlyList<string> args, CancellationToken cancellationToken)
    {
        TimeSpan timeout = ResolveSvnCommandTimeout();
        long startTimestamp = Stopwatch.GetTimestamp();
        try
        {
            CommandExecutionResult result = await _processRunner.RunAsync(
                GitConsts.SVN_EXECUTABLE,
                args,
                _config.RepositoryRoot,
                timeout,
                cancellationToken).ConfigureAwait(false);

            double elapsedMs = Stopwatch.GetElapsedTime(startTimestamp).TotalMilliseconds;
            if (result.TimedOut)
            {
                _logger.LogWarning(
                    "SVN 命令执行超时（>{TimeoutSeconds:F0}s，耗时 {ElapsedMs:F0}ms）：svn {Args}；stderr={StdErr}",
                    timeout.TotalSeconds,
                    elapsedMs,
                    FormatSvnArgsForLog(args),
                    TruncateForLog(result.StandardError));
            }
            else if (!result.Succeeded)
            {
                _logger.LogWarning(
                    "SVN 命令执行失败（exit={ExitCode}，耗时 {ElapsedMs:F0}ms）：svn {Args}；stderr={StdErr}",
                    result.ExitCode,
                    elapsedMs,
                    FormatSvnArgsForLog(args),
                    TruncateForLog(result.StandardError));
            }

            return result;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            double elapsedMs = Stopwatch.GetElapsedTime(startTimestamp).TotalMilliseconds;
            _logger.LogWarning(
                "SVN 命令被取消（耗时 {ElapsedMs:F0}ms）：svn {Args}",
                elapsedMs,
                FormatSvnArgsForLog(args));
            throw;
        }
        catch (Exception ex)
        {
            double elapsedMs = Stopwatch.GetElapsedTime(startTimestamp).TotalMilliseconds;
            _logger.LogWarning(
                ex,
                "SVN 命令执行异常（耗时 {ElapsedMs:F0}ms）：svn {Args}",
                elapsedMs,
                FormatSvnArgsForLog(args));
            return null;
        }
    }

    private async Task<RawCommandExecutionResult?> RunSvnRawBytesSafeAsync(IReadOnlyList<string> args, CancellationToken cancellationToken)
    {
        TimeSpan timeout = ResolveSvnCommandTimeout();
        long startTimestamp = Stopwatch.GetTimestamp();
        try
        {
            RawCommandExecutionResult result = await _processRunner.RunRawBytesAsync(
                GitConsts.SVN_EXECUTABLE,
                args,
                _config.RepositoryRoot,
                timeout,
                cancellationToken).ConfigureAwait(false);

            double elapsedMs = Stopwatch.GetElapsedTime(startTimestamp).TotalMilliseconds;
            if (result.TimedOut)
            {
                _logger.LogWarning(
                    "SVN 原始字节命令执行超时（>{TimeoutSeconds:F0}s，耗时 {ElapsedMs:F0}ms）：svn {Args}；stderr={StdErr}",
                    timeout.TotalSeconds,
                    elapsedMs,
                    FormatSvnArgsForLog(args),
                    TruncateForLog(result.StandardError));
            }
            else if (!result.Succeeded)
            {
                _logger.LogWarning(
                    "SVN 原始字节命令执行失败（exit={ExitCode}，耗时 {ElapsedMs:F0}ms）：svn {Args}；stderr={StdErr}",
                    result.ExitCode,
                    elapsedMs,
                    FormatSvnArgsForLog(args),
                    TruncateForLog(result.StandardError));
            }

            return result;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            double elapsedMs = Stopwatch.GetElapsedTime(startTimestamp).TotalMilliseconds;
            _logger.LogWarning(
                "SVN 原始字节命令被取消（耗时 {ElapsedMs:F0}ms）：svn {Args}",
                elapsedMs,
                FormatSvnArgsForLog(args));
            throw;
        }
        catch (Exception ex)
        {
            double elapsedMs = Stopwatch.GetElapsedTime(startTimestamp).TotalMilliseconds;
            _logger.LogWarning(
                ex,
                "SVN 原始字节命令执行异常（耗时 {ElapsedMs:F0}ms）：svn {Args}",
                elapsedMs,
                FormatSvnArgsForLog(args));
            return null;
        }
    }

    [GeneratedRegex(@"^(?:Revision|版本):\s*(?<rev>\d+)", RegexOptions.Multiline | RegexOptions.IgnoreCase)]
    private static partial Regex RevisionRegex();

    private sealed record SvnStatusEntry(char StatusChar, string RelativePath);

    public sealed class SvnInPlaceManifest
    {
        public string BaselineId { get; set; } = string.Empty;
        public string? SvnRevision { get; set; }
        public DateTimeOffset CreatedAtUtc { get; set; }
        public bool IsDelivered { get; set; }
        public bool IsRolledBack { get; set; }
        public string? PreExistingBackupRootPath { get; set; }
        public string? ScopeBackupRootPath { get; set; }
        public List<string> ScopedRoots { get; set; } = [];
        public Dictionary<string, SvnPreDirtyEntry> PreExistingDirty { get; set; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, DirectorySnapshotWorkspaceProvider.BaselineEntry> ScopeBackups { get; set; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, DirectorySnapshotWorkspaceProvider.StatIndexEntry> StatIndex { get; set; } = new(StringComparer.OrdinalIgnoreCase);
        public bool StatIndexTruncated { get; set; }
        public bool FullStatIndexBuilt { get; set; }
    }

    public sealed class SvnPreDirtyEntry
    {
        public string RelativePath { get; set; } = string.Empty;
        public char StatusChar { get; set; }
        public bool ExistedOnDisk { get; set; }
        public long SizeBytes { get; set; }
        public long LastWriteTicksUtc { get; set; }
        public string? Sha256 { get; set; }
        public string? BackupRelativePath { get; set; }
    }
}
