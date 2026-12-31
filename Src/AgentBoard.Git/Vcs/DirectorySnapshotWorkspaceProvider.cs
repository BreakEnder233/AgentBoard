using System.Collections.Concurrent;
using System.Text;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// 无 VCS 目录快照与字节原子写回提供者：支持小仓库全量隔离快照，以及超大仓库自动切换为
/// 「原地受影响文件备份」模式（串行执行、范围/参考文件预先备份、stat+SHA256 增量检测、取消自动回滚与字节校验）。
/// </summary>
public sealed class DirectorySnapshotWorkspaceProvider : IVcsWorkspaceProvider, IDisposable
{
    private readonly BoardProjectConfig _config;
    private readonly VcsCapabilities _capabilities;
    private readonly VcsCheckpointRollbackCoordinator _checkpointCoordinator;
    private readonly VcsSnapshotOrphanService _snapshotOrphanService;
    private readonly ILogger<DirectorySnapshotWorkspaceProvider> _logger;
    private readonly InPlaceWorkspaceEngine.IsolationModeProbeCache _probeCache = new();
    private readonly InPlaceLeaseLockStore _leaseLockStore;
    private readonly InPlaceFileWatcherRegistry _watcherRegistry = new();
    private readonly RefCountedAsyncLock _repoWriteLock = new();
    private readonly ConcurrentDictionary<long, RefCountedAsyncLock> _manifestLocks = new();
    private readonly ConcurrentDictionary<long, string> _overflowWarnings = new();

    public DirectorySnapshotWorkspaceProvider(
        BoardProjectConfig config,
        VcsCapabilities? capabilitiesOverride = null,
        ILogger<DirectorySnapshotWorkspaceProvider>? logger = null)
    {
        _config = config;
        _capabilities = capabilitiesOverride ?? VcsCapabilities.DirectoryDefault;
        _logger = logger ?? NullLogger<DirectorySnapshotWorkspaceProvider>.Instance;
        _checkpointCoordinator = new VcsCheckpointRollbackCoordinator(new VcsCheckpointStore(config, _capabilities.VcsKind));
        _snapshotOrphanService = new VcsSnapshotOrphanService(config, _capabilities.VcsKind);
        _leaseLockStore = new InPlaceLeaseLockStore(config, InPlaceLeaseLockStore.DIRECTORY_MARKER_FILE);
    }

    internal void SimulateWatcherOverflowForTest(long taskId) => _watcherRegistry.MarkOverflowed(taskId);

    internal void SimulateWatcherDropEventsAndOverflowForTest(long taskId)
    {
        _watcherRegistry.Stop(taskId, clearDirtyPaths: true);
        _watcherRegistry.MarkOverflowed(taskId);
    }

    internal int? GetActiveWatcherBufferSizeForTest(long taskId) => _watcherRegistry.GetActiveWatcherBufferSizeForDiagnostics(taskId);

    internal string? GetOverflowWarningForTest(long taskId)
        => _overflowWarnings.TryGetValue(taskId, out string? warning) ? warning : null;

    public void Dispose()
    {
        _watcherRegistry.Dispose();
        _repoWriteLock.RetireAndDisposeIfUnreferenced();
        VcsFileSystemHelper.RetireAllKeyed(_manifestLocks);
        _overflowWarnings.Clear();
    }

    public VcsCapabilities Capabilities
    {
        get
        {
            WorkspaceSizeProbeResult probe = GetEffectiveProbe(forceRefresh: false, CancellationToken.None);
            return _capabilities.WithIsolationMode(probe.EffectiveMode, probe.Reason);
        }
    }

    public void InvalidateIsolationModeCache() => _probeCache.Invalidate();

    public string GetManifestPath(long taskId)
    {
        string dir = Path.Combine(_config.ResolveDataDirectoryPath(), "vcs-snapshots", $"task-{taskId}");
        Directory.CreateDirectory(dir);
        return Path.Combine(dir, "baseline.json");
    }

    public string GetInPlaceBackupPath(long taskId)
    {
        string dir = Path.Combine(_config.ResolveDataDirectoryPath(), "vcs-snapshots", $"task-{taskId}", "backup");
        Directory.CreateDirectory(dir);
        return dir;
    }

    public string GetIsolatedWorkspacePath(long taskId)
    {
        return Path.Combine(_config.ResolveWorktreeRootPath(), $"snapshot-task-{taskId}");
    }

    public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        if (task is null || string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            return Task.FromResult(false);
        }

        BaselineManifest? manifest = LoadManifestOrNull(task.Id);
        if (manifest is null || manifest.IsDelivered || manifest.IsRolledBack)
        {
            return Task.FromResult(false);
        }

        if (manifest.IsInPlaceBackup)
        {
            if (!_leaseLockStore.HasActiveLease(task.Id, ResolveInPlaceManifestState))
            {
                return Task.FromResult(false);
            }

            return Task.FromResult(RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot));
        }

        return Task.FromResult(!RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot));
    }

    public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken)
    {
        WorkspaceSizeProbeResult probe = GetEffectiveProbe(forceRefresh: refreshRemote, cancellationToken);
        if (probe.EffectiveMode == Enum_WorkspaceIsolationMode.InPlaceBackup)
        {
            return Task.FromResult<string?>(BuildInPlaceBaselineId(probe));
        }

        try
        {
            List<ScannedFile> scanned = ScanDirectory(
                _config.RepositoryRoot,
                BuildEffectiveIgnoreRules(),
                scopeRules: null,
                maxFiles: _config.SnapshotMaxFiles,
                maxTotalBytes: _config.SnapshotMaxTotalBytes,
                cancellationToken);

            StringBuilder manifestText = new();
            foreach (ScannedFile f in scanned.OrderBy(x => x.RelativePath, StringComparer.OrdinalIgnoreCase))
            {
                manifestText.Append(f.RelativePath).Append('|').Append(f.SizeBytes).Append('|').Append(f.LastWriteTicksUtc).Append('\n');
            }

            string digest = TaskGovernanceService.ComputeBytesSha256(Encoding.UTF8.GetBytes(manifestText.ToString()));
            return Task.FromResult<string?>($"dir-{digest[..12]}");
        }
        catch (RepositorySizeProber.SnapshotLimitExceededException ex)
        {
            WorkspaceSizeProbeResult fallbackProbe = new(
                Enum_WorkspaceIsolationMode.InPlaceBackup,
                ExceededLimit: true,
                SampledFiles: _config.SnapshotMaxFiles + 1,
                SampledBytes: _config.SnapshotMaxTotalBytes + 1,
                ex.Message);
            _probeCache.Update(fallbackProbe);
            return Task.FromResult<string?>(BuildInPlaceBaselineId(fallbackProbe));
        }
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
            !Directory.Exists(task.WorktreePath) ||
            LoadManifestOrNull(task.Id) is null)
        {
            return VcsPrepareCandidateResult.NoOp;
        }

        return await InPlaceWorkspaceEngine.RunPrepareCandidateScopeCheckAsync(
            _config,
            task,
            ct => ListChangedPathsAsync(task, ct),
            allowedScopes,
            excludedScopes,
            approvedExcludedExemptions,
            cancellationToken).ConfigureAwait(false);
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

        string isolatedPath = GetIsolatedWorkspacePath(task.Id);
        VcsFileSystemHelper.CleanDirectorySafe(isolatedPath);
        Directory.CreateDirectory(isolatedPath);

        ScopePathMatcher.ScopeRuleSet ignoreRules = BuildEffectiveIgnoreRules();
        bool isScopedCopy = false;
        List<string> scopedRoots = [];

        List<ScannedFile> files;
        try
        {
            files = ScanDirectory(
                _config.RepositoryRoot,
                ignoreRules,
                scopeRules: null,
                _config.SnapshotMaxFiles,
                _config.SnapshotMaxTotalBytes,
                cancellationToken);
        }
        catch (RepositorySizeProber.SnapshotLimitExceededException ex)
        {
            if (_config.WorkspaceIsolationMode == Enum_WorkspaceIsolationMode.Auto)
            {
                VcsFileSystemHelper.CleanDirectorySafe(isolatedPath);
                WorkspaceSizeProbeResult escalatedProbe = new(
                    Enum_WorkspaceIsolationMode.InPlaceBackup,
                    ExceededLimit: true,
                    SampledFiles: _config.SnapshotMaxFiles + 1,
                    SampledBytes: _config.SnapshotMaxTotalBytes + 1,
                    ex.Message);
                _probeCache.Update(escalatedProbe);
                return await IsolateInPlaceBackupAsync(task, escalatedProbe, cancellationToken).ConfigureAwait(false);
            }

            if (task.AllowedScopes.Count > 0)
            {
                ScopePathMatcher.ScopeRuleSet allowedRules = ScopePathMatcher.Compile(task.AllowedScopes);
                files = ScanDirectory(
                    _config.RepositoryRoot,
                    ignoreRules,
                    allowedRules,
                    _config.SnapshotMaxFiles,
                    _config.SnapshotMaxTotalBytes,
                    cancellationToken);
                isScopedCopy = true;
                scopedRoots = [.. task.AllowedScopes];
            }
            else
            {
                throw;
            }
        }

        BaselineEntry[] entries = new BaselineEntry[files.Count];
        Parallel.For(
            0,
            files.Count,
            new ParallelOptions { MaxDegreeOfParallelism = Math.Min(Environment.ProcessorCount, 8), CancellationToken = cancellationToken },
            i =>
            {
                ScannedFile src = files[i];
                string dstPath = Path.Combine(isolatedPath, src.RelativePath.Replace('/', Path.DirectorySeparatorChar));
                string? parent = Path.GetDirectoryName(dstPath);
                if (!string.IsNullOrEmpty(parent))
                {
                    Directory.CreateDirectory(parent);
                }

                File.Copy(src.FullPath, dstPath, overwrite: true);
                FileInfo dstInfo = new(dstPath);
                if ((dstInfo.Attributes & FileAttributes.ReadOnly) != 0)
                {
                    dstInfo.Attributes &= ~FileAttributes.ReadOnly;
                }
                File.SetLastWriteTimeUtc(dstPath, new DateTime(src.LastWriteTicksUtc, DateTimeKind.Utc));

                string sha = TaskGovernanceService.ComputeFileSha256(dstPath);
                entries[i] = new BaselineEntry
                {
                    RelativePath = src.RelativePath,
                    SizeBytes = dstInfo.Length,
                    LastWriteTicksUtc = File.GetLastWriteTimeUtc(dstPath).Ticks,
                    Sha256 = sha
                };
            });

        BaselineManifest manifest;
        using (await VcsFileSystemHelper.AcquireKeyedAsync(_manifestLocks, task.Id, cancellationToken).ConfigureAwait(false))
        {
            manifest = BuildAndSaveManifest(task.Id, entries, isScopedCopy, scopedRoots, baselineIdOverride: null);
        }

        return new VcsWorkspaceLease
        {
            WorkspacePath = isolatedPath,
            BaselineId = manifest.BaselineId,
            MetadataPath = GetManifestPath(task.Id)
        };
    }

    public BaselineManifest BuildAndSaveManifestFromExistingWorkspace(
        long taskId,
        string workspacePath,
        string? baselineIdOverride,
        CancellationToken cancellationToken)
    {
        ScopePathMatcher.ScopeRuleSet ignoreRules = BuildEffectiveIgnoreRules();
        List<ScannedFile> files = ScanDirectory(
            workspacePath,
            ignoreRules,
            scopeRules: null,
            _config.SnapshotMaxFiles,
            _config.SnapshotMaxTotalBytes,
            cancellationToken);

        BaselineEntry[] entries = new BaselineEntry[files.Count];
        Parallel.For(
            0,
            files.Count,
            new ParallelOptions { MaxDegreeOfParallelism = Math.Min(Environment.ProcessorCount, 8), CancellationToken = cancellationToken },
            i =>
            {
                ScannedFile f = files[i];
                FileInfo fi = new(f.FullPath);
                if ((fi.Attributes & FileAttributes.ReadOnly) != 0)
                {
                    fi.Attributes &= ~FileAttributes.ReadOnly;
                }
                entries[i] = new BaselineEntry
                {
                    RelativePath = f.RelativePath,
                    SizeBytes = f.SizeBytes,
                    LastWriteTicksUtc = f.LastWriteTicksUtc,
                    Sha256 = TaskGovernanceService.ComputeFileSha256(f.FullPath)
                };
            });

        using (VcsFileSystemHelper.AcquireKeyedSync(_manifestLocks, taskId))
        {
            return BuildAndSaveManifest(taskId, entries, isScopedCopy: false, scopedRoots: [], baselineIdOverride);
        }
    }

    public async Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
    {
        BaselineManifest? probeManifest = LoadManifestOrNull(task.Id);
        if (probeManifest is { IsInPlaceBackup: true })
        {
            using (await VcsFileSystemHelper.AcquireAsync(_repoWriteLock, cancellationToken).ConfigureAwait(false))
            using (VcsFileSystemHelper.RefCountedLockHandle manifestGate = await VcsFileSystemHelper.AcquireKeyedAsync(_manifestLocks, task.Id, cancellationToken).ConfigureAwait(false))
            {
                BaselineManifest? manifest = LoadManifestOrNull(task.Id);
                if (manifest is { IsInPlaceBackup: true })
                {
                    await InPlaceReleaseWorkflow.ExecuteAsync(
                        _config,
                        _capabilities.VcsKind,
                        task.Id,
                        treatAsDelivered: task.Status == Enum_TaskStatus.Done,
                        isDelivered: manifest.IsDelivered,
                        isRolledBack: manifest.IsRolledBack,
                        _leaseLockStore,
                        rollbackAsync: _ =>
                        {
                            RollbackInPlaceBackup(task.Id, manifest);
                            return Task.CompletedTask;
                        },
                        markRolledBack: () => manifest.IsRolledBack = true,
                        markDelivered: () => manifest.IsDelivered = true,
                        saveManifest: () => SaveManifest(task.Id, manifest),
                        cancellationToken,
                        watcherRegistry: _watcherRegistry,
                        cleanupBackups: () => VcsFileSystemHelper.CleanDirectorySafeIfNotRepoRoot(manifest.BackupRootPath, _config.RepositoryRoot)).ConfigureAwait(false);
                    _overflowWarnings.TryRemove(task.Id, out _);
                    VcsFileSystemHelper.RetireKeyed(_manifestLocks, task.Id, manifestGate.Gate);
                    return;
                }

                VcsFileSystemHelper.RetireKeyed(_manifestLocks, task.Id, manifestGate.Gate);
            }
        }

        using (VcsFileSystemHelper.RefCountedLockHandle manifestGate = await VcsFileSystemHelper.AcquireKeyedAsync(_manifestLocks, task.Id, cancellationToken).ConfigureAwait(false))
        {
            _watcherRegistry.Stop(task.Id, clearDirtyPaths: true);
            if (!string.IsNullOrWhiteSpace(task.WorktreePath) &&
                !RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot))
            {
                VcsFileSystemHelper.CleanDirectorySafe(task.WorktreePath);
            }

            VcsCheckpointStore.CleanupTaskCheckpoints(_config, _capabilities.VcsKind, task.Id);
            ReleaseInPlaceLockIfOwned(task.Id);
            _overflowWarnings.TryRemove(task.Id, out _);
            VcsFileSystemHelper.RetireKeyed(_manifestLocks, task.Id, manifestGate.Gate);
        }
    }

    public async Task HydrateExpandedScopesAsync(TaskItem task, IReadOnlyList<string> addedPaths, CancellationToken cancellationToken)
    {
        if (addedPaths.Count == 0 || string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            return;
        }

        List<string> normalizedAddedPaths = InPlaceWorkspaceEngine.NormalizeExpandedScopePaths(
            addedPaths, _config.RepositoryRoot, task.WorktreePath);
        if (normalizedAddedPaths.Count == 0)
        {
            return;
        }

        BaselineManifest? probeManifest = LoadManifestOrNull(task.Id);
        if (probeManifest is null)
        {
            return;
        }

        if (probeManifest.IsInPlaceBackup)
        {
            using (await VcsFileSystemHelper.AcquireAsync(_repoWriteLock, cancellationToken).ConfigureAwait(false))
            using (await VcsFileSystemHelper.AcquireKeyedAsync(_manifestLocks, task.Id, cancellationToken).ConfigureAwait(false))
            {
                BaselineManifest? manifest = LoadManifestOrNull(task.Id);
                if (manifest is { IsInPlaceBackup: true })
                {
                    HydrateInPlaceExpandedScopes(task.Id, manifest, normalizedAddedPaths, cancellationToken);
                }
            }
            return;
        }

        using (await VcsFileSystemHelper.AcquireKeyedAsync(_manifestLocks, task.Id, cancellationToken).ConfigureAwait(false))
        {
            BaselineManifest? manifest = LoadManifestOrNull(task.Id);
            if (manifest is null || !manifest.IsScopedCopy)
            {
                return;
            }

            ScopePathMatcher.ScopeRuleSet ignoreRules = BuildEffectiveIgnoreRules();
            ScopePathMatcher.ScopeRuleSet addedRules = ScopePathMatcher.Compile(normalizedAddedPaths);
            List<ScannedFile> extraFiles = ScanDirectory(
                _config.RepositoryRoot,
                ignoreRules,
                addedRules,
                _config.SnapshotMaxFiles,
                _config.SnapshotMaxTotalBytes,
                cancellationToken);

            bool modifiedManifest = false;
            foreach (ScannedFile src in extraFiles)
            {
                if (manifest.Entries.ContainsKey(src.RelativePath))
                {
                    continue;
                }

                string dstPath = Path.Combine(task.WorktreePath, src.RelativePath.Replace('/', Path.DirectorySeparatorChar));
                string? parent = Path.GetDirectoryName(dstPath);
                if (!string.IsNullOrEmpty(parent))
                {
                    Directory.CreateDirectory(parent);
                }

                File.Copy(src.FullPath, dstPath, overwrite: true);
                FileInfo dstInfo = new(dstPath);
                if ((dstInfo.Attributes & FileAttributes.ReadOnly) != 0)
                {
                    dstInfo.Attributes &= ~FileAttributes.ReadOnly;
                }
                File.SetLastWriteTimeUtc(dstPath, new DateTime(src.LastWriteTicksUtc, DateTimeKind.Utc));

                manifest.Entries[src.RelativePath] = new BaselineEntry
                {
                    RelativePath = src.RelativePath,
                    SizeBytes = dstInfo.Length,
                    LastWriteTicksUtc = File.GetLastWriteTimeUtc(dstPath).Ticks,
                    Sha256 = TaskGovernanceService.ComputeFileSha256(dstPath)
                };
                modifiedManifest = true;
            }

            foreach (string p in normalizedAddedPaths)
            {
                if (!manifest.ScopedRoots.Contains(p, StringComparer.OrdinalIgnoreCase))
                {
                    manifest.ScopedRoots.Add(p);
                    modifiedManifest = true;
                }
            }

            if (modifiedManifest)
            {
                SaveManifest(task.Id, manifest);
            }
        }
    }

    public async Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            return null;
        }

        VcsCandidateSnapshot candidate = await CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
        return candidate.ChangedPaths;
    }

    public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            return Task.FromResult(new VcsCandidateSnapshot
            {
                BaselineId = task.BaselineCommitHash ?? string.Empty,
                Fingerprint = "empty",
                IsClean = true,
                IsFingerprintReliable = false
            });
        }

        BaselineManifest manifest = LoadManifestOrNull(task.Id)
            ?? throw new InvalidOperationException($"工单 #{task.Id} 缺少快照基线清单，无法计算变更集。");

        if (manifest.IsInPlaceBackup)
        {
            return Task.FromResult(CaptureInPlaceCandidate(task.Id, manifest, cancellationToken));
        }

        ScopePathMatcher.ScopeRuleSet ignoreRules = BuildEffectiveIgnoreRules(skipInRepoDynamicExclusions: true);
        List<ScannedFile> currentFiles = ScanDirectory(
            task.WorktreePath,
            ignoreRules,
            scopeRules: null,
            _config.SnapshotMaxFiles,
            _config.SnapshotMaxTotalBytes,
            cancellationToken);

        Dictionary<string, ScannedFile> currentByRel = currentFiles.ToDictionary(f => f.RelativePath, StringComparer.OrdinalIgnoreCase);
        Dictionary<string, VcsFileEntry> diffFiles = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> changedPaths = new(StringComparer.OrdinalIgnoreCase);
        List<(string RelPath, ScannedFile Current, BaselineEntry? Baseline)> needHash = [];

        foreach (ScannedFile cur in currentFiles)
        {
            if (manifest.Entries.TryGetValue(cur.RelativePath, out BaselineEntry? baseEntry))
            {
                if (cur.SizeBytes == baseEntry.SizeBytes && cur.LastWriteTicksUtc == baseEntry.LastWriteTicksUtc)
                {
                    continue;
                }
                needHash.Add((cur.RelativePath, cur, baseEntry));
            }
            else
            {
                needHash.Add((cur.RelativePath, cur, null));
            }
        }

        if (needHash.Count > 0)
        {
            VcsFileEntry?[] evaluated = new VcsFileEntry?[needHash.Count];
            Parallel.For(
                0,
                needHash.Count,
                new ParallelOptions { MaxDegreeOfParallelism = Math.Min(Environment.ProcessorCount, 8), CancellationToken = cancellationToken },
                i =>
                {
                    var (relPath, cur, baseEntry) = needHash[i];
                    string sha = TaskGovernanceService.ComputeFileSha256(cur.FullPath);
                    if (baseEntry is not null && string.Equals(sha, baseEntry.Sha256, StringComparison.OrdinalIgnoreCase))
                    {
                        evaluated[i] = null;
                        return;
                    }

                    evaluated[i] = new VcsFileEntry
                    {
                        RelativePath = relPath,
                        ChangeKind = baseEntry is null ? VcsFileChangeKind.Added : VcsFileChangeKind.Modified,
                        Sha256 = sha,
                        BaselineSha256 = baseEntry?.Sha256,
                        SizeBytes = cur.SizeBytes
                    };
                });

            foreach (VcsFileEntry? entry in evaluated)
            {
                if (entry is not null)
                {
                    diffFiles[entry.RelativePath] = entry;
                    changedPaths.Add(entry.RelativePath);
                }
            }
        }

        foreach (BaselineEntry baseEntry in manifest.Entries.Values)
        {
            if (!currentByRel.ContainsKey(baseEntry.RelativePath))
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
            }
        }

        string fingerprint = VcsFileSystemHelper.ComputeSnapshotFingerprint(diffFiles.Values);

        return Task.FromResult(new VcsCandidateSnapshot
        {
            BaselineId = manifest.BaselineId,
            Fingerprint = fingerprint,
            CommitOrRevision = manifest.BaselineId,
            Files = diffFiles,
            ChangedPaths = changedPaths,
            IsClean = true,
            IsFingerprintReliable = !manifest.StatIndexTruncated
        });
    }

    public async Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
    {
        string normalized = ScopePathMatcher.NormalizePath(relativePath);
        if (string.IsNullOrEmpty(normalized) || ScopePathMatcher.HasParentTraversalSegment(normalized))
        {
            return null;
        }

        if (!string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath))
        {
            string local = Path.Combine(task.WorktreePath, normalized.Replace('/', Path.DirectorySeparatorChar));
            if (File.Exists(local))
            {
                return await File.ReadAllBytesAsync(local, cancellationToken).ConfigureAwait(false);
            }

            // 隔离工作区中若该文件原本属于基线（或非 Scoped 局部副本）但当前已不存在，说明已被删除，不得回退读主仓。
            BaselineManifest? manifest = LoadManifestOrNull(task.Id);
            if (manifest is null || !manifest.IsScopedCopy || manifest.Entries.ContainsKey(normalized))
            {
                return null;
            }
        }

        string repoFile = Path.Combine(_config.RepositoryRoot, normalized.Replace('/', Path.DirectorySeparatorChar));
        if (File.Exists(repoFile))
        {
            return await File.ReadAllBytesAsync(repoFile, cancellationToken).ConfigureAwait(false);
        }

        return null;
    }

    public async Task<byte[]?> ExportBaselineBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        string normalized = ScopePathMatcher.NormalizePath(relativePath);
        if (string.IsNullOrEmpty(normalized) || ScopePathMatcher.HasParentTraversalSegment(normalized))
        {
            return null;
        }

        BaselineManifest? manifest = LoadManifestOrNull(task.Id);
        if (manifest is null)
        {
            return null;
        }

        if (manifest.IsInPlaceBackup)
        {
            if (manifest.Entries.TryGetValue(normalized, out BaselineEntry? baseEntry))
            {
                string backupRoot = !string.IsNullOrWhiteSpace(manifest.BackupRootPath)
                    ? manifest.BackupRootPath
                    : GetInPlaceBackupPath(task.Id);
                string backupRel = !string.IsNullOrWhiteSpace(baseEntry.BackupRelativePath)
                    ? baseEntry.BackupRelativePath
                    : normalized;
                try
                {
                    string backupFull = VcsFileSystemHelper.ResolveSafeTargetPath(backupRoot, backupRel);
                    if (File.Exists(backupFull))
                    {
                        return await File.ReadAllBytesAsync(backupFull, cancellationToken).ConfigureAwait(false);
                    }
                }
                catch
                {
                    return null;
                }
            }

            if (manifest.StatIndex.TryGetValue(normalized, out StatIndexEntry? stat))
            {
                string repoFull;
                try
                {
                    repoFull = VcsFileSystemHelper.ResolveSafeTargetPath(_config.RepositoryRoot, normalized);
                }
                catch
                {
                    return null;
                }

                if (File.Exists(repoFull))
                {
                    FileInfo fi = new(repoFull);
                    if (fi.Length == stat.SizeBytes && fi.LastWriteTimeUtc.Ticks == stat.LastWriteTicksUtc)
                    {
                        return await File.ReadAllBytesAsync(repoFull, cancellationToken).ConfigureAwait(false);
                    }
                }

                // 文件在隔离起点存在于 StatIndex 但未建干净基线备份前已被修改或删除，绝不伪造基线。
                throw new InvalidOperationException(
                    $"原地备份模式下文件 {normalized} 在建立基线备份前已被提前修改或删除，无法读取可信基线内容。");
            }

            if (manifest.StatIndexTruncated)
            {
                bool watchedDirty = _watcherRegistry.TryGetDirtyPaths(task.Id, out ConcurrentDictionary<string, byte>? dirtySet) &&
                    dirtySet is not null &&
                    dirtySet.ContainsKey(normalized);
                bool existsOnDisk = false;
                try
                {
                    string repoFull = VcsFileSystemHelper.ResolveSafeTargetPath(_config.RepositoryRoot, normalized);
                    existsOnDisk = File.Exists(repoFull);
                }
                catch
                {
                    // 忽略非法路径
                }

                if (watchedDirty || existsOnDisk)
                {
                    // 截断模式下该路径既不在 Entries 干净备份中，也不在完整 StatIndex 中，无法证明其为未修改基线或新建文件，严禁返回 null 伪装新建绕过防作弊。
                    throw new InvalidOperationException(
                        $"原地备份截断模式下文件 {normalized} 缺少可信基线备份记录，无法读取可信基线内容。");
                }
            }

            return null;
        }

        if (!manifest.Entries.TryGetValue(normalized, out BaselineEntry? isolatedEntry))
        {
            return null;
        }

        try
        {
            string repoFile = VcsFileSystemHelper.ResolveSafeTargetPath(_config.RepositoryRoot, normalized);
            if (File.Exists(repoFile))
            {
                byte[] repoBytes = await File.ReadAllBytesAsync(repoFile, cancellationToken).ConfigureAwait(false);
                if (!string.IsNullOrWhiteSpace(isolatedEntry.Sha256))
                {
                    string actualSha = Convert.ToHexStringLower(System.Security.Cryptography.SHA256.HashData(repoBytes));
                    if (!string.Equals(actualSha, isolatedEntry.Sha256, StringComparison.OrdinalIgnoreCase))
                    {
                        return null;
                    }
                }
                return repoBytes;
            }
        }
        catch
        {
            return null;
        }

        return null;
    }

    public async Task<VcsApplyResult> ApplyToBaselineAsync(
        TaskItem task,
        VcsCandidateSnapshot? expectedSubmittedCandidate,
        Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            return InPlaceWorkspaceEngine.FailResult(Enum_MergeFailureKind.WorkspaceInvalid, "工单尚未绑定有效隔离工作目录。");
        }

        using (await VcsFileSystemHelper.AcquireAsync(_repoWriteLock, cancellationToken).ConfigureAwait(false))
        {
            VcsCandidateSnapshot candidate = await CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
            VcsApplyResult? validationError = await InPlaceWorkspaceEngine.ValidateCandidateForApplyAsync(
                task,
                candidate,
                expectedSubmittedCandidate,
                preCommitGuard,
                "隔离工作目录相对基线没有任何有效文件改动。",
                "提交交付后隔离工作区发生了未校验的新改动，请重新交卷验证。",
                cancellationToken).ConfigureAwait(false);
            if (validationError is not null)
            {
                return validationError;
            }

            BaselineManifest manifest = LoadManifestOrNull(task.Id)
                ?? throw new InvalidOperationException($"找不到工单 #{task.Id} 的基线清单。");

            if (manifest.IsInPlaceBackup)
            {
                using (await VcsFileSystemHelper.AcquireKeyedAsync(_manifestLocks, task.Id, cancellationToken).ConfigureAwait(false))
                {
                    BaselineManifest freshManifest = LoadManifestOrNull(task.Id) ?? manifest;
                    return ApplyInPlaceToBaseline(task, candidate, freshManifest);
                }
            }

            // Phase 1: 基线漂移全量预检（零写入）。
            List<string> conflicts = [];
            string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
            foreach (VcsFileEntry entry in candidate.Files.Values.OrderBy(e => e.RelativePath, StringComparer.OrdinalIgnoreCase))
            {
                string targetPath = VcsFileSystemHelper.ResolveSafeTargetPath(repoRoot, entry.RelativePath);
                if (entry.ChangeKind == VcsFileChangeKind.Added)
                {
                    if (File.Exists(targetPath))
                    {
                        string existingSha = TaskGovernanceService.ComputeFileSha256(targetPath);
                        if (!string.Equals(existingSha, entry.Sha256, StringComparison.OrdinalIgnoreCase))
                        {
                            conflicts.Add($"{entry.RelativePath}（目标目录已存在不同内容的新文件）");
                        }
                    }
                }
                else if (entry.ChangeKind == VcsFileChangeKind.Modified)
                {
                    if (!File.Exists(targetPath))
                    {
                        conflicts.Add($"{entry.RelativePath}（目标目录文件已被删除，发生漂移）");
                    }
                    else
                    {
                        string? expectedBaseSha = manifest.Entries.TryGetValue(entry.RelativePath, out BaselineEntry? b) ? b.Sha256 : entry.BaselineSha256;
                        string actualTargetSha = TaskGovernanceService.ComputeFileSha256(targetPath);
                        if (!string.Equals(actualTargetSha, expectedBaseSha, StringComparison.OrdinalIgnoreCase))
                        {
                            conflicts.Add($"{entry.RelativePath}（目标目录文件已被外部修改，发生漂移）");
                        }
                    }
                }
                else if (entry.ChangeKind == VcsFileChangeKind.Deleted)
                {
                    if (File.Exists(targetPath))
                    {
                        string? expectedBaseSha = manifest.Entries.TryGetValue(entry.RelativePath, out BaselineEntry? b) ? b.Sha256 : entry.BaselineSha256;
                        string actualTargetSha = TaskGovernanceService.ComputeFileSha256(targetPath);
                        if (!string.Equals(actualTargetSha, expectedBaseSha, StringComparison.OrdinalIgnoreCase))
                        {
                            conflicts.Add($"{entry.RelativePath}（目标目录文件已被外部修改，禁止覆盖删除）");
                        }
                    }
                }
            }

            if (conflicts.Count > 0)
            {
                string conflictDiagLog = BuildNonGitConflictDiagnosticsLog(
                    repoRoot,
                    task.WorktreePath,
                    candidate,
                    conflicts,
                    MergeFailureDiagnosticsExtractor.DEFAULT_MAX_CONFLICT_BLOCK_BYTES);
                return new VcsApplyResult
                {
                    Succeeded = false,
                    FailureKind = Enum_MergeFailureKind.DeliveryVerificationFailed,
                    Conflicts = conflicts,
                    FailureReason = $"目标目录发生基线漂移冲突（{conflicts.Count} 处），已中止写回以防止覆盖外部变更：{string.Join("；", conflicts.Take(5))}",
                    OutputLog = conflictDiagLog
                };
            }

            // Phase 2: 备份 + 同卷临时文件原子替换（异常全量回滚）+ Phase 3: 写后逐字节校验。
            string rollbackDir = Path.Combine(_config.ResolveDataDirectoryPath(), "vcs-snapshots", $"task-{task.Id}", $"rollback-{Guid.NewGuid():N}");
            Directory.CreateDirectory(rollbackDir);
            List<(string TargetPath, string? BackupPath, bool Existed)> touchedTargets = [];
            List<string> createdDirs = [];
            List<string> stagedTempFiles = [];

            try
            {
                foreach (VcsFileEntry entry in candidate.Files.Values.OrderBy(e => e.RelativePath, StringComparer.OrdinalIgnoreCase))
                {
                    string targetPath = VcsFileSystemHelper.ResolveSafeTargetPath(repoRoot, entry.RelativePath);
                    bool existed = File.Exists(targetPath);
                    string? backupPath = null;
                    if (existed)
                    {
                        backupPath = Path.Combine(rollbackDir, entry.RelativePath.Replace('/', Path.DirectorySeparatorChar));
                        string? backupParent = Path.GetDirectoryName(backupPath);
                        if (!string.IsNullOrEmpty(backupParent))
                        {
                            Directory.CreateDirectory(backupParent);
                        }
                        File.Copy(targetPath, backupPath, overwrite: true);
                    }

                    touchedTargets.Add((targetPath, backupPath, existed));

                    if (entry.ChangeKind == VcsFileChangeKind.Deleted)
                    {
                        if (existed)
                        {
                            VcsFileSystemHelper.ClearReadOnlyAttribute(targetPath);
                            File.Delete(targetPath);
                        }
                        continue;
                    }

                    string srcPath = Path.Combine(task.WorktreePath, entry.RelativePath.Replace('/', Path.DirectorySeparatorChar));
                    string? targetDir = Path.GetDirectoryName(targetPath);
                    if (!string.IsNullOrEmpty(targetDir))
                    {
                        TrackCreateDirectory(targetDir, repoRoot, createdDirs);
                    }

                    string tempPath = Path.Combine(targetDir ?? repoRoot, $".agentboard.tmp.{Guid.NewGuid():N}");
                    stagedTempFiles.Add(tempPath);
                    File.Copy(srcPath, tempPath, overwrite: true);
                    if (existed)
                    {
                        VcsFileSystemHelper.ClearReadOnlyAttribute(targetPath);
                    }
                    VcsFileSystemHelper.MoveFileWithRetry(tempPath, targetPath, overwrite: true);
                }

                // Phase 3: 写后对主目录文件逐字节复算 SHA-256。
                Dictionary<string, VcsFileEntry> verifiedEntries = InPlaceWorkspaceEngine.VerifyWrittenEntriesByteByByteOrThrow(repoRoot, candidate);

                VcsFileSystemHelper.CleanDirectorySafe(rollbackDir);
                string deliveredRef = $"snap-{candidate.Fingerprint[..Math.Min(12, candidate.Fingerprint.Length)]}";
                return new VcsApplyResult
                {
                    Succeeded = true,
                    DeliveredRef = deliveredRef,
                    TreeOrManifestHash = candidate.Fingerprint,
                    DeliveredFiles = verifiedEntries,
                    OutputLog = $"已原子写回并完成逐字节校验（{verifiedEntries.Count} 个文件，清单：{deliveredRef}）。"
                };
            }
            catch (Exception ex)
            {
                RollbackPhase2(touchedTargets, createdDirs, stagedTempFiles);
                VcsFileSystemHelper.CleanDirectorySafe(rollbackDir);
                return InPlaceWorkspaceEngine.FailResult(
                    Enum_MergeFailureKind.DeliveryVerificationFailed,
                    $"原子写回目标目录失败并已自动回滚：{ex.Message}");
            }
        }
    }

    public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken)
    {
        return Task.FromResult(true);
    }

    public Task<IReadOnlyList<VcsOrphanWorkspaceInfo>> ListOrphanWorkspacesAsync(
        IReadOnlyDictionary<long, TaskItem> taskById,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        return Task.FromResult(_snapshotOrphanService.ListOrphans(taskById));
    }

    public Task<int> CleanupOrphanWorkspacesAsync(
        IReadOnlyList<VcsOrphanWorkspaceInfo> targets,
        bool deleteBranches,
        IReadOnlyDictionary<long, TaskItem>? taskById,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        return Task.FromResult(_snapshotOrphanService.CleanupOrphans(targets, taskById));
    }

    public Task<FastForwardMainResult> ForceFastForwardLocalMainAsync(
        bool cleanUntracked,
        CancellationToken cancellationToken)
        => Task.FromResult(new FastForwardMainResult
        {
            Succeeded = true,
            BaseBranch = _config.BaseBranch,
            Message = "当前仓库为非 Git 模式，无需快进本地主分支。"
        });

    public Task<string> CaptureMainWorkspaceTamperGuardAsync(
        IReadOnlyList<TaskItem> effectiveSubtasks,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        return Task.FromResult(VcsFileSystemHelper.ComputeMainWorkspaceFilesTamperGuard(_config.RepositoryRoot, effectiveSubtasks));
    }

    public async Task<VcsCheckpointInfo> SaveCheckpointAsync(
        TaskItem task,
        string? label,
        CancellationToken cancellationToken)
    {
        (BaselineManifest manifest, string workDir) = RequireActiveDirectoryWorkspace(task);
        VcsCandidateSnapshot current = await CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> delta = VcsFileSystemHelper.BuildCheckpointDeltaMap(current, workDir);

        return await _checkpointCoordinator.SaveAsync(
            task.Id,
            label,
            manifest.IsInPlaceBackup ? Enum_WorkspaceIsolationMode.InPlaceBackup : Enum_WorkspaceIsolationMode.Isolated,
            manifest.BaselineId,
            gitHeadCommit: null,
            delta,
            cancellationToken).ConfigureAwait(false);
    }

    public Task<IReadOnlyList<VcsCheckpointInfo>> ListCheckpointsAsync(
        TaskItem task,
        CancellationToken cancellationToken)
        => _checkpointCoordinator.ListAsync(task.Id, cancellationToken);

    public async Task<VcsCheckpointDiffResult> DiffCheckpointAsync(
        TaskItem task,
        string? fromCheckpointId,
        int maxBytes,
        CancellationToken cancellationToken)
    {
        (BaselineManifest manifest, string workDir) = RequireActiveDirectoryWorkspace(task);
        VcsCandidateSnapshot current = await CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> delta = VcsFileSystemHelper.BuildCheckpointDeltaMap(current, workDir);

        return await _checkpointCoordinator.DiffAsync(
            task.Id,
            fromCheckpointId,
            maxBytes,
            manifest.BaselineId,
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
        (_, string workDir) = RequireActiveDirectoryWorkspace(task);
        VcsCandidateSnapshot current = await CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> delta = VcsFileSystemHelper.BuildCheckpointDeltaMap(current, workDir);
        return await VcsCheckpointRollbackCoordinator
            .ComputeFingerprintAsync(gitHeadCommit: null, delta, cancellationToken)
            .ConfigureAwait(false);
    }

    public Task<VcsCheckpointRollbackResult> RollbackToCheckpointAsync(
        TaskItem task,
        string checkpointId,
        CancellationToken cancellationToken)
        => RollbackToCheckpointAsync(task, checkpointId, options: null, cancellationToken);

    private sealed class DirectoryRollbackContext
    {
        public required BaselineManifest Manifest { get; init; }
        public required string WorkDir { get; init; }
        public required string RepoRoot { get; init; }
        public VcsCandidateSnapshot? Current { get; set; }
        public Dictionary<string, (string SourcePath, long LastWriteTicksUtc)> BaselineRestorePlan { get; } = new(StringComparer.OrdinalIgnoreCase);
        public List<string> DeleteAfterCpPaths { get; } = [];
    }

    public async Task<VcsCheckpointRollbackResult> RollbackToCheckpointAsync(
        TaskItem task,
        string checkpointId,
        VcsCheckpointRollbackOptions? options,
        CancellationToken cancellationToken)
    {
        BaselineManifest? probeManifest = task is not null ? LoadManifestOrNull(task.Id) : null;
        bool needRepoWriteLock = probeManifest?.IsInPlaceBackup == true;
        VcsFileSystemHelper.RefCountedLockHandle? repoLock = needRepoWriteLock
            ? await VcsFileSystemHelper.AcquireAsync(_repoWriteLock, cancellationToken).ConfigureAwait(false)
            : null;
        try
        {
            var strategy = new VcsCheckpointRollbackCoordinator.RollbackStrategy<DirectoryRollbackContext>
            {
                PreserveLastWriteTicksOnDeltaWrite = true,
                TrackDeletedDeltaPathsAsDirtyRemoved = true,
                PrepareBeforeIdCheckAsync = _ =>
                {
                    (BaselineManifest manifest, string workDir) = RequireActiveDirectoryWorkspace(task!, forRollback: true);
                    return Task.FromResult(new DirectoryRollbackContext
                    {
                        Manifest = manifest,
                        WorkDir = workDir,
                        RepoRoot = Path.GetFullPath(_config.RepositoryRoot)
                    });
                },
                CollectStateAsync = async (preCtx, _, ct) =>
                {
                    DirectoryRollbackContext ctx = preCtx!;
                    VcsCandidateSnapshot current = await CaptureCandidateAsync(task!, ct).ConfigureAwait(false);
                    ctx.Current = current;
                    VcsCheckpointRollbackCoordinator.RollbackExecutionState state = new()
                    {
                        WorkDir = ctx.WorkDir,
                        CurrentGitHeadCommit = null,
                        CurrentDelta = VcsFileSystemHelper.BuildCheckpointDeltaMap(current, ctx.WorkDir)
                    };
                    return (ctx, state);
                },
                PreflightBaselineAsync = (ctx, cp, _, _) =>
                {
                    List<string> missingBaselineFiles = [];
                    foreach (string rel in ctx.Current!.Files.Keys.OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
                    {
                        if (cp.DeltaFromBaseline.ContainsKey(rel))
                        {
                            continue;
                        }

                        VcsFileEntry curEntry = ctx.Current.Files[rel];
                        bool isNewlyAdded = curEntry.ChangeKind == VcsFileChangeKind.Added &&
                                            !ctx.Manifest.Entries.ContainsKey(rel) &&
                                            !ctx.Manifest.StatIndex.ContainsKey(rel) &&
                                            IsPathProvablyBackedUpForDeletion(ctx.Manifest, rel);
                        if (isNewlyAdded)
                        {
                            ctx.DeleteAfterCpPaths.Add(rel);
                            continue;
                        }

                        if (!ctx.Manifest.Entries.TryGetValue(rel, out BaselineEntry? baseEntry))
                        {
                            missingBaselineFiles.Add(rel);
                            continue;
                        }

                        if (ctx.Manifest.IsInPlaceBackup)
                        {
                            string backupRoot = !string.IsNullOrWhiteSpace(ctx.Manifest.BackupRootPath)
                                ? ctx.Manifest.BackupRootPath
                                : GetInPlaceBackupPath(task!.Id);
                            string backupRel = !string.IsNullOrWhiteSpace(baseEntry.BackupRelativePath) ? baseEntry.BackupRelativePath : rel;
                            string backupFull = VcsFileSystemHelper.ResolveSafeTargetPath(backupRoot, backupRel);
                            if (!File.Exists(backupFull))
                            {
                                missingBaselineFiles.Add(rel);
                                continue;
                            }

                            ctx.BaselineRestorePlan[rel] = (backupFull, baseEntry.LastWriteTicksUtc);
                        }
                        else
                        {
                            string repoFull = VcsFileSystemHelper.ResolveSafeTargetPath(ctx.RepoRoot, rel);
                            if (!File.Exists(repoFull) ||
                                (!string.IsNullOrWhiteSpace(baseEntry.Sha256) &&
                                 !string.Equals(TaskGovernanceService.ComputeFileSha256(repoFull), baseEntry.Sha256, StringComparison.OrdinalIgnoreCase)))
                            {
                                missingBaselineFiles.Add(rel);
                                continue;
                            }

                            ctx.BaselineRestorePlan[rel] = (repoFull, baseEntry.LastWriteTicksUtc);
                        }
                    }

                    if (missingBaselineFiles.Count > 0)
                    {
                        return Task.FromResult<VcsCheckpointRollbackResult?>(new VcsCheckpointRollbackResult
                        {
                            Succeeded = false,
                            CheckpointId = cp.CheckpointId,
                            ErrorCode = "CHECKPOINT_BASELINE_UNAVAILABLE",
                            ErrorMessage = $"[CHECKPOINT_BASELINE_UNAVAILABLE] 回滚前 Dry-Run 预检失败：以下 {missingBaselineFiles.Count} 个非新增文件缺少可信基线备份，已中止且零写入：{string.Join("、", missingBaselineFiles.Take(8))}",
                            MissingBaselineFiles = missingBaselineFiles
                        });
                    }

                    return Task.FromResult<VcsCheckpointRollbackResult?>(null);
                },
                BeginMutationScope = ctx =>
                {
                    if (ctx.Manifest.IsInPlaceBackup)
                    {
                        _watcherRegistry.Stop(task!.Id, clearDirtyPaths: false);
                    }
                },
                RestoreNonCheckpointFilesAsync = (ctx, _, state, _) =>
                {
                    foreach (string rel in ctx.DeleteAfterCpPaths)
                    {
                        string targetPath = VcsFileSystemHelper.ResolveSafeTargetPath(ctx.WorkDir, rel);
                        if (VcsFileSystemHelper.DeleteFileAndPruneEmptyParents(targetPath, ctx.WorkDir))
                        {
                            state.DeletedFiles.Add(rel);
                        }
                        state.PathsToRemoveDirty.Add(rel);
                    }

                    foreach (string rel in ctx.BaselineRestorePlan.Keys.OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
                    {
                        (string sourcePath, long origTicksUtc) = ctx.BaselineRestorePlan[rel];
                        string targetPath = VcsFileSystemHelper.ResolveSafeTargetPath(ctx.WorkDir, rel);
                        VcsFileSystemHelper.CopyFilePreservingTimestamp(sourcePath, targetPath, origTicksUtc);
                        state.RestoredFiles.Add(rel);
                        state.PathsToRemoveDirty.Add(rel);
                    }

                    return Task.FromResult<VcsCheckpointRollbackResult?>(null);
                },
                EndMutationScope = (ctx, state) =>
                {
                    if (ctx.Manifest.IsInPlaceBackup)
                    {
                        _watcherRegistry.RemoveDirtyPaths(task!.Id, state.PathsToRemoveDirty);
                        _watcherRegistry.Start(task.Id, ctx.RepoRoot, BuildEffectiveIgnoreRules(), clearExistingDirty: false);
                    }
                }
            };

            return await _checkpointCoordinator.ExecuteRollbackAsync(task!, checkpointId, options, strategy, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            repoLock?.Dispose();
        }
    }

    private (BaselineManifest Manifest, string WorkDir) RequireActiveDirectoryWorkspace(TaskItem task, bool forRollback = false)
    {
        if (task is null || string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            throw new InvalidOperationException($"[CHECKPOINT_WORKSPACE_INVALID] 工单 #{task?.Id} 尚未绑定有效目录工作区。");
        }

        if (forRollback && TaskStateMachine.IsTerminal(task.Status))
        {
            throw new InvalidOperationException($"[CHECKPOINT_WORKSPACE_INVALID] 工单 #{task.Id} 已进入终态（{task.Status}），禁止执行检查点回滚。");
        }

        BaselineManifest manifest = LoadManifestOrNull(task.Id)
            ?? throw new InvalidOperationException($"[CHECKPOINT_WORKSPACE_INVALID] 工单 #{task.Id} 缺少快照基线清单。");

        if (manifest.IsDelivered || manifest.IsRolledBack)
        {
            string stateDesc = manifest.IsDelivered ? "已交付" : "已回滚";
            throw new InvalidOperationException($"[CHECKPOINT_WORKSPACE_INVALID] 工单 #{task.Id} 的目录工作区{stateDesc}，已不再处于活跃隔离状态。");
        }

        if (manifest.IsInPlaceBackup)
        {
            if (!_leaseLockStore.HasActiveLease(task.Id, ResolveInPlaceManifestState))
            {
                throw new InvalidOperationException($"[CHECKPOINT_WORKSPACE_INVALID] 工单 #{task.Id} 未持有活跃的目录原地工作区租约。");
            }

            string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
            string normWorktree = VcsFileSystemHelper.NormalizeComparableDirectoryPath(task.WorktreePath);
            string normRepoRoot = VcsFileSystemHelper.NormalizeComparableDirectoryPath(repoRoot);
            if (!string.Equals(normWorktree, normRepoRoot, VcsFileSystemHelper.PathComparison))
            {
                throw new InvalidOperationException(
                    $"[CHECKPOINT_WORKSPACE_INVALID] 工单 #{task.Id} 的工作区路径 '{task.WorktreePath}' 与目录原地仓库根目录 '{repoRoot}' 不一致。");
            }

            return (manifest, repoRoot);
        }

        return (manifest, Path.GetFullPath(task.WorktreePath));
    }

    private BaselineManifest BuildAndSaveManifest(
        long taskId,
        BaselineEntry[] entries,
        bool isScopedCopy,
        List<string> scopedRoots,
        string? baselineIdOverride)
    {
        StringBuilder sb = new();
        Dictionary<string, BaselineEntry> map = new(entries.Length, StringComparer.OrdinalIgnoreCase);
        foreach (BaselineEntry entry in entries.OrderBy(e => e.RelativePath, StringComparer.OrdinalIgnoreCase))
        {
            map[entry.RelativePath] = entry;
            sb.Append(entry.RelativePath).Append('|').Append(entry.Sha256).Append('\n');
        }

        string digest = TaskGovernanceService.ComputeBytesSha256(Encoding.UTF8.GetBytes(sb.ToString()));
        BaselineManifest manifest = new()
        {
            BaselineId = string.IsNullOrWhiteSpace(baselineIdOverride) ? $"snap-{digest[..12]}" : baselineIdOverride,
            CreatedAtUtc = DateTimeOffset.UtcNow,
            IsScopedCopy = isScopedCopy,
            ScopedRoots = scopedRoots,
            Entries = map
        };
        SaveManifest(taskId, manifest);
        return manifest;
    }

    private BaselineManifest? LoadManifestOrNull(long taskId)
    {
        string path = GetManifestPath(taskId);
        if (!File.Exists(path))
        {
            return null;
        }

        try
        {
            string json = VcsFileSystemHelper.ReadAllTextSharedWithRetry(path);
            BaselineManifest? parsed = JsonSerializer.Deserialize<BaselineManifest>(json, BoardJsonOptions.McpCompact);
            if (parsed is not null)
            {
                parsed.Entries = new Dictionary<string, BaselineEntry>(parsed.Entries, StringComparer.OrdinalIgnoreCase);
                parsed.StatIndex = new Dictionary<string, StatIndexEntry>(parsed.StatIndex, StringComparer.OrdinalIgnoreCase);
                parsed.ScopedRoots ??= [];
                parsed.BackedUpScopedRoots ??= [];
                parsed.UnbackedScopedRoots ??= [];
            }
            return parsed;
        }
        catch
        {
            return null;
        }
    }

    private void SaveManifest(long taskId, BaselineManifest manifest)
    {
        VcsFileSystemHelper.WriteTextAtomicWithRetry(
            GetManifestPath(taskId),
            JsonSerializer.Serialize(manifest, BoardJsonOptions.McpCompact));
    }

    private ScopePathMatcher.ScopeRuleSet BuildEffectiveIgnoreRules(bool skipInRepoDynamicExclusions = false)
    {
        return RepositorySizeProber.BuildEffectiveIgnoreRules(_config, skipInRepoDynamicExclusions);
    }

    private static List<ScannedFile> ScanDirectory(
        string rootDir,
        ScopePathMatcher.ScopeRuleSet ignoreRules,
        ScopePathMatcher.ScopeRuleSet? scopeRules,
        int maxFiles,
        long maxTotalBytes,
        CancellationToken cancellationToken)
    {
        (List<ProbedFileInfo> probed, _) = RepositorySizeProber.ScanFiles(
            rootDir,
            ignoreRules,
            scopeRules,
            maxFiles,
            maxTotalBytes,
            throwOnLimit: true,
            cancellationToken);
        return probed.Select(f => new ScannedFile(f.RelativePath, f.FullPath, f.SizeBytes, f.LastWriteTicksUtc)).ToList();
    }

    private WorkspaceSizeProbeResult GetEffectiveProbe(bool forceRefresh, CancellationToken cancellationToken)
    {
        return _probeCache.GetOrProbeSync(
            _config,
            forceRefresh,
            () => _leaseLockStore.TryGetActiveHolder(ResolveInPlaceManifestState, out long holderId) ? holderId : null,
            static holderId => $"工单 #{holderId} 正在进行原地受影响文件备份隔离。",
            () => RepositorySizeProber.ProbeDirectory(
                _config,
                _config.SnapshotMaxFiles,
                _config.SnapshotMaxTotalBytes,
                cancellationToken));
    }

    private string BuildInPlaceBaselineId(WorkspaceSizeProbeResult probe)
    {
        string repoRoot = string.IsNullOrWhiteSpace(_config.RepositoryRoot)
            ? string.Empty
            : Path.GetFullPath(_config.RepositoryRoot);
        long rootTicks = Directory.Exists(repoRoot) ? Directory.GetLastWriteTimeUtc(repoRoot).Ticks : 0;
        string raw = $"{repoRoot}|{probe.SampledFiles}|{probe.SampledBytes}|{rootTicks}";
        string digest = TaskGovernanceService.ComputeBytesSha256(Encoding.UTF8.GetBytes(raw));
        return $"dir-inplace-{digest[..12]}";
    }

    private InPlaceManifestState ResolveInPlaceManifestState(long taskId)
    {
        BaselineManifest? manifest = LoadManifestOrNull(taskId);
        if (manifest is null)
        {
            return InPlaceManifestState.Missing;
        }

        return manifest is { IsInPlaceBackup: true, IsDelivered: false, IsRolledBack: false }
            ? InPlaceManifestState.Active
            : InPlaceManifestState.Released;
    }

    private void EnsureAndAcquireInPlaceLock(long taskId)
    {
        _leaseLockStore.Acquire(
            taskId,
            ResolveInPlaceManifestState,
            holderId => $"当前目录处于原地受影响文件备份模式（串行执行），工单 #{holderId} 正在占用主工作区。");
    }

    private void ReleaseInPlaceLock(long taskId) => _leaseLockStore.Release(taskId);

    private void ReleaseInPlaceLockIfOwned(long taskId) => _leaseLockStore.ReleaseIfOwned(taskId);

    private async Task<VcsWorkspaceLease> IsolateInPlaceBackupAsync(
        TaskItem task,
        WorkspaceSizeProbeResult probe,
        CancellationToken cancellationToken)
    {
        using (await VcsFileSystemHelper.AcquireAsync(_repoWriteLock, cancellationToken).ConfigureAwait(false))
        using (await VcsFileSystemHelper.AcquireKeyedAsync(_manifestLocks, task.Id, cancellationToken).ConfigureAwait(false))
        {
            EnsureAndAcquireInPlaceLock(task.Id);
            try
            {
                _overflowWarnings.TryRemove(task.Id, out _);
                DateTimeOffset isolationStartedAtUtc = DateTimeOffset.UtcNow;
                string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
                string backupRoot = GetInPlaceBackupPath(task.Id);
                VcsFileSystemHelper.CleanDirectorySafe(backupRoot);
                Directory.CreateDirectory(backupRoot);

                ScopePathMatcher.ScopeRuleSet ignoreRules = BuildEffectiveIgnoreRules();
                // 在扫描基线前先启动 FileSystemWatcher（64KB 缓冲 + Error 溢出标志），防止扫描与启动间隙漏捕获写入。
                _watcherRegistry.Start(task.Id, repoRoot, ignoreRules, clearExistingDirty: true);

                List<string> preBackupPatterns = InPlaceWorkspaceEngine.BuildPreBackupPatterns(task);
                Dictionary<string, BaselineEntry> backedUpEntries = new(StringComparer.OrdinalIgnoreCase);
                bool scopeBackupTruncated = false;

                if (preBackupPatterns.Count > 0)
                {
                    ScopePathMatcher.ScopeRuleSet scopeRules = ScopePathMatcher.Compile(preBackupPatterns);
                    (List<ProbedFileInfo> scopeFiles, scopeBackupTruncated) = RepositorySizeProber.ScanFiles(
                        repoRoot,
                        ignoreRules,
                        scopeRules,
                        _config.SnapshotMaxFiles,
                        _config.SnapshotMaxTotalBytes,
                        throwOnLimit: false,
                        cancellationToken);

                    InPlaceWorkspaceEngine.CopyFilesToBackupMap(scopeFiles, backupRoot, backedUpEntries, cancellationToken);
                }

                (List<ProbedFileInfo> allFiles, bool statTruncated) = RepositorySizeProber.ScanFiles(
                    repoRoot,
                    ignoreRules,
                    scopeRules: null,
                    _config.InPlaceStatIndexMaxFiles,
                    long.MaxValue,
                    throwOnLimit: false,
                    cancellationToken);

                Dictionary<string, StatIndexEntry> statIndex = new(StringComparer.OrdinalIgnoreCase);
                foreach (ProbedFileInfo file in allFiles)
                {
                    if (!backedUpEntries.ContainsKey(file.RelativePath))
                    {
                        statIndex[file.RelativePath] = new StatIndexEntry
                        {
                            SizeBytes = file.SizeBytes,
                            LastWriteTicksUtc = file.LastWriteTicksUtc
                        };
                    }
                }

                string baselineId = BuildInPlaceBaselineId(probe);
                BaselineManifest manifest = new()
                {
                    BaselineId = baselineId,
                    CreatedAtUtc = isolationStartedAtUtc,
                    IsInPlaceBackup = true,
                    BackupRootPath = backupRoot,
                    ScopedRoots = [.. preBackupPatterns],
                    BackedUpScopedRoots = scopeBackupTruncated ? [] : [.. preBackupPatterns],
                    UnbackedScopedRoots = scopeBackupTruncated ? [.. preBackupPatterns] : [],
                    ScopeBackupTruncated = scopeBackupTruncated,
                    Entries = backedUpEntries,
                    StatIndex = statIndex,
                    StatIndexTruncated = statTruncated
                };
                SaveManifest(task.Id, manifest);

                return new VcsWorkspaceLease
                {
                    WorkspacePath = repoRoot,
                    BaselineId = baselineId,
                    MetadataPath = GetManifestPath(task.Id),
                    IsInPlace = true,
                    BackupPath = backupRoot,
                    IsolationReason = probe.Reason
                };
            }
            catch
            {
                _watcherRegistry.Stop(task.Id, clearDirtyPaths: true);
                ReleaseInPlaceLockIfOwned(task.Id);
                throw;
            }
        }
    }

    private void HydrateInPlaceExpandedScopes(
        long taskId,
        BaselineManifest manifest,
        IReadOnlyList<string> addedPaths,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(manifest.BackupRootPath))
        {
            manifest.BackupRootPath = GetInPlaceBackupPath(taskId);
        }
        Directory.CreateDirectory(manifest.BackupRootPath);

        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        ScopePathMatcher.ScopeRuleSet ignoreRules = BuildEffectiveIgnoreRules();
        ScopePathMatcher.ScopeRuleSet addedRules = ScopePathMatcher.Compile(addedPaths);
        (List<ProbedFileInfo> extraFiles, bool expandScanTruncated) = RepositorySizeProber.ScanFiles(
            repoRoot,
            ignoreRules,
            addedRules,
            _config.SnapshotMaxFiles,
            _config.SnapshotMaxTotalBytes,
            throwOnLimit: false,
            cancellationToken);

        _watcherRegistry.TryGetDirtyPaths(taskId, out ConcurrentDictionary<string, byte>? watchedDirty);
        bool watcherOverflowed = _watcherRegistry.HasOverflowed(taskId);
        long isolationBaselineTicksUtc = manifest.CreatedAtUtc.UtcDateTime.Ticks;
        bool skippedAnyDueToFailClosed = false;

        List<ProbedFileInfo> toBackup = [];
        foreach (ProbedFileInfo f in extraFiles)
        {
            if (manifest.Entries.ContainsKey(f.RelativePath))
            {
                continue;
            }

            if (manifest.StatIndex.TryGetValue(f.RelativePath, out StatIndexEntry? origStat))
            {
                if (f.SizeBytes == origStat.SizeBytes && f.LastWriteTicksUtc == origStat.LastWriteTicksUtc)
                {
                    toBackup.Add(f);
                }
                // 文件与隔离起点 StatIndex 已发生漂移（先改后扩）：绝不将已篡改文件拷贝进基线备份，保留 StatIndex 供变更检测与防作弊门禁识别。
            }
            else if (manifest.StatIndexTruncated)
            {
                bool touchedAfterIsolate = watcherOverflowed ||
                    (watchedDirty is not null && watchedDirty.ContainsKey(f.RelativePath)) ||
                    (isolationBaselineTicksUtc > 0 && f.LastWriteTicksUtc > isolationBaselineTicksUtc);
                if (!touchedAfterIsolate)
                {
                    toBackup.Add(f);
                }
                else
                {
                    skippedAnyDueToFailClosed = true;
                }
                // 截断模式下若发生 Watcher 溢出、事件捕获修改或写入时间晚于隔离起点，采取 fail-closed 严禁拷贝进基线备份。
            }
            // 非截断模式且不在 StatIndex 中：属于隔离后新建的文件，无原始基线，不写入 manifest.Entries。
        }

        bool modified = false;
        if (expandScanTruncated && !manifest.ScopeBackupTruncated)
        {
            manifest.ScopeBackupTruncated = true;
            modified = true;
        }

        if (toBackup.Count > 0)
        {
            Dictionary<string, BaselineEntry> newEntries = new(StringComparer.OrdinalIgnoreCase);
            InPlaceWorkspaceEngine.CopyFilesToBackupMap(toBackup, manifest.BackupRootPath, newEntries, cancellationToken);
            foreach ((string rel, BaselineEntry entry) in newEntries)
            {
                manifest.Entries[rel] = entry;
                manifest.StatIndex.Remove(rel);
                modified = true;
            }
        }

        bool expandedScopesUnbacked = expandScanTruncated ||
            (manifest.StatIndexTruncated && (watcherOverflowed || skippedAnyDueToFailClosed));
        foreach (string p in addedPaths)
        {
            if (!manifest.ScopedRoots.Contains(p, StringComparer.OrdinalIgnoreCase))
            {
                manifest.ScopedRoots.Add(p);
                modified = true;
            }

            if (expandedScopesUnbacked)
            {
                if (!manifest.UnbackedScopedRoots.Contains(p, StringComparer.OrdinalIgnoreCase))
                {
                    manifest.UnbackedScopedRoots.Add(p);
                    modified = true;
                }
            }
            else if (!manifest.UnbackedScopedRoots.Contains(p, StringComparer.OrdinalIgnoreCase) &&
                     !manifest.BackedUpScopedRoots.Contains(p, StringComparer.OrdinalIgnoreCase))
            {
                manifest.BackedUpScopedRoots.Add(p);
                modified = true;
            }
        }

        if (modified)
        {
            SaveManifest(taskId, manifest);
        }
    }

    private VcsCandidateSnapshot CaptureInPlaceCandidate(
        long taskId,
        BaselineManifest manifest,
        CancellationToken cancellationToken)
    {
        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        ScopePathMatcher.ScopeRuleSet ignoreRules = BuildEffectiveIgnoreRules();

        Dictionary<string, VcsFileEntry> diffFiles = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> changedPaths = new(StringComparer.OrdinalIgnoreCase);

        if (!manifest.StatIndexTruncated)
        {
            (List<ProbedFileInfo> currentFiles, _) = RepositorySizeProber.ScanFiles(
                repoRoot,
                ignoreRules,
                scopeRules: null,
                int.MaxValue,
                long.MaxValue,
                throwOnLimit: false,
                cancellationToken);

            Dictionary<string, ProbedFileInfo> currentByRel = currentFiles.ToDictionary(
                f => f.RelativePath,
                StringComparer.OrdinalIgnoreCase);
            List<(string RelPath, ProbedFileInfo Current, BaselineEntry? BackupEntry, bool IsNew)> needHash = [];

            foreach (ProbedFileInfo cur in currentFiles)
            {
                if (manifest.Entries.TryGetValue(cur.RelativePath, out BaselineEntry? baseEntry))
                {
                    if (cur.SizeBytes == baseEntry.SizeBytes && cur.LastWriteTicksUtc == baseEntry.LastWriteTicksUtc)
                    {
                        continue;
                    }
                    needHash.Add((cur.RelativePath, cur, baseEntry, false));
                }
                else if (manifest.StatIndex.TryGetValue(cur.RelativePath, out StatIndexEntry? statEntry))
                {
                    if (cur.SizeBytes == statEntry.SizeBytes && cur.LastWriteTicksUtc == statEntry.LastWriteTicksUtc)
                    {
                        continue;
                    }
                    needHash.Add((cur.RelativePath, cur, null, false));
                }
                else
                {
                    needHash.Add((cur.RelativePath, cur, null, true));
                }
            }

            EvaluateNeedHashEntries(needHash, diffFiles, changedPaths, cancellationToken);

            foreach (BaselineEntry baseEntry in manifest.Entries.Values)
            {
                if (!currentByRel.ContainsKey(baseEntry.RelativePath))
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
                        Sha256 = null,
                        BaselineSha256 = null,
                        SizeBytes = 0
                    };
                    changedPaths.Add(statRel);
                }
            }
        }
        else
        {
            List<(string RelPath, ProbedFileInfo Current, BaselineEntry? BackupEntry, bool IsNew)> needHash = [];

            foreach (BaselineEntry baseEntry in manifest.Entries.Values)
            {
                cancellationToken.ThrowIfCancellationRequested();
                string fullPath = VcsFileSystemHelper.ResolveSafeTargetPath(repoRoot, baseEntry.RelativePath);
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
                    needHash.Add((baseEntry.RelativePath, new ProbedFileInfo(baseEntry.RelativePath, fullPath, fi.Length, fi.LastWriteTimeUtc.Ticks), baseEntry, false));
                }
            }

            foreach ((string statRel, StatIndexEntry statEntry) in manifest.StatIndex)
            {
                cancellationToken.ThrowIfCancellationRequested();
                string fullPath = VcsFileSystemHelper.ResolveSafeTargetPath(repoRoot, statRel);
                if (!File.Exists(fullPath))
                {
                    diffFiles[statRel] = new VcsFileEntry
                    {
                        RelativePath = statRel,
                        ChangeKind = VcsFileChangeKind.Deleted,
                        Sha256 = null,
                        BaselineSha256 = null,
                        SizeBytes = 0
                    };
                    changedPaths.Add(statRel);
                    continue;
                }

                FileInfo fi = new(fullPath);
                if (fi.Length != statEntry.SizeBytes || fi.LastWriteTimeUtc.Ticks != statEntry.LastWriteTicksUtc)
                {
                    needHash.Add((statRel, new ProbedFileInfo(statRel, fullPath, fi.Length, fi.LastWriteTimeUtc.Ticks), null, false));
                }
            }

            HashSet<string> queuedNewPaths = new(StringComparer.OrdinalIgnoreCase);
            if (_watcherRegistry.TryGetDirtyPaths(taskId, out ConcurrentDictionary<string, byte>? watched) && watched is not null)
            {
                foreach (string watchedRel in watched.Keys)
                {
                    cancellationToken.ThrowIfCancellationRequested();
                    if (manifest.Entries.ContainsKey(watchedRel) ||
                        manifest.StatIndex.ContainsKey(watchedRel) ||
                        ignoreRules.IsMatch(watchedRel))
                    {
                        continue;
                    }

                    string fullPath = VcsFileSystemHelper.ResolveSafeTargetPath(repoRoot, watchedRel);
                    if (File.Exists(fullPath) && queuedNewPaths.Add(watchedRel))
                    {
                        FileInfo fi = new(fullPath);
                        needHash.Add((watchedRel, new ProbedFileInfo(watchedRel, fullPath, fi.Length, fi.LastWriteTimeUtc.Ticks), null, true));
                    }
                }
            }

            if (_watcherRegistry.HasOverflowed(taskId))
            {
                if (manifest.ScopedRoots.Count > 0)
                {
                    // 溢出补扫严格限定在 manifest.ScopedRoots 减去 ignoreRules，且受 SnapshotMaxFiles/SnapshotMaxTotalBytes 硬上限约束。
                    ScopePathMatcher.ScopeRuleSet scopedRules = ScopePathMatcher.Compile(manifest.ScopedRoots);
                    (List<ProbedFileInfo> scopedRescanFiles, bool rescanTruncated) = RepositorySizeProber.ScanFiles(
                        repoRoot,
                        ignoreRules,
                        scopedRules,
                        _config.SnapshotMaxFiles,
                        _config.SnapshotMaxTotalBytes,
                        throwOnLimit: false,
                        cancellationToken);

                    long isolationBaselineTicksUtc = manifest.CreatedAtUtc.UtcDateTime.Ticks;
                    foreach (ProbedFileInfo rescanFile in scopedRescanFiles)
                    {
                        cancellationToken.ThrowIfCancellationRequested();
                        if (manifest.Entries.ContainsKey(rescanFile.RelativePath) ||
                            manifest.StatIndex.ContainsKey(rescanFile.RelativePath) ||
                            queuedNewPaths.Contains(rescanFile.RelativePath))
                        {
                            continue;
                        }

                        if (IsPathProvablyBackedUpForDeletion(manifest, rescanFile.RelativePath))
                        {
                            queuedNewPaths.Add(rescanFile.RelativePath);
                            needHash.Add((rescanFile.RelativePath, rescanFile, null, true));
                        }
                        else if (isolationBaselineTicksUtc <= 0 || rescanFile.LastWriteTicksUtc > isolationBaselineTicksUtc)
                        {
                            // 未完整备份范围或预备份已截断：疑似隔离后变动的未知基线文件严禁误标为 Added（防回滚误删既有主仓文件），统一按 Modified 上报。
                            queuedNewPaths.Add(rescanFile.RelativePath);
                            needHash.Add((rescanFile.RelativePath, rescanFile, null, false));
                        }
                    }

                    string warningMessage = rescanTruncated
                        ? $"[WATCHER_OVERFLOW_DEGRADED] 工单 #{taskId} 原地目录监听缓冲区溢出，限定于 manifest.ScopedRoots({manifest.ScopedRoots.Count}) 的受控补扫命中 SnapshotMaxFiles({_config.SnapshotMaxFiles})/SnapshotMaxTotalBytes({_config.SnapshotMaxTotalBytes}) 上限，已优雅降级并拒绝无界扫描大仓根目录。"
                        : $"[WATCHER_OVERFLOW_RESCANNED] 工单 #{taskId} 原地目录监听缓冲区溢出，已限定于 manifest.ScopedRoots({manifest.ScopedRoots.Count}) 内完成受控补扫（扫描 {scopedRescanFiles.Count} 文件）。";
                    _overflowWarnings[taskId] = warningMessage;
                    _logger.LogWarning("{Warning}", warningMessage);
                }
                else
                {
                    string warningMessage =
                        $"[WATCHER_OVERFLOW_DEGRADED] 工单 #{taskId} 原地目录监听缓冲区溢出且未声明 manifest.ScopedRoots，严禁无界扫描大仓根目录，已优雅降级仅校验既有基线与已捕获事件。";
                    _overflowWarnings[taskId] = warningMessage;
                    _logger.LogWarning("{Warning}", warningMessage);
                }
            }

            EvaluateNeedHashEntries(needHash, diffFiles, changedPaths, cancellationToken);
        }

        string fingerprint = VcsFileSystemHelper.ComputeSnapshotFingerprint(diffFiles.Values);

        return new VcsCandidateSnapshot
        {
            BaselineId = manifest.BaselineId,
            Fingerprint = fingerprint,
            CommitOrRevision = manifest.BaselineId,
            Files = diffFiles,
            ChangedPaths = changedPaths,
            IsClean = true,
            IsFingerprintReliable = !manifest.StatIndexTruncated
        };
    }

    private VcsApplyResult ApplyInPlaceToBaseline(
        TaskItem task,
        VcsCandidateSnapshot candidate,
        BaselineManifest manifest)
    {
        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        VcsApplyResult? verifyError = InPlaceWorkspaceEngine.VerifyInPlaceEntriesByteByByte(
            repoRoot, candidate, "主目录", out Dictionary<string, VcsFileEntry> verifiedEntries);
        if (verifyError is not null)
        {
            return verifyError;
        }

        _watcherRegistry.Stop(task.Id, clearDirtyPaths: true);
        _overflowWarnings.TryRemove(task.Id, out _);
        manifest.IsDelivered = true;
        SaveManifest(task.Id, manifest);
        VcsFileSystemHelper.CleanDirectorySafeIfNotRepoRoot(manifest.BackupRootPath, _config.RepositoryRoot);
        ReleaseInPlaceLock(task.Id);

        string deliveredRef = $"inplace-{candidate.Fingerprint[..Math.Min(12, candidate.Fingerprint.Length)]}";
        return new VcsApplyResult
        {
            Succeeded = true,
            DeliveredRef = deliveredRef,
            TreeOrManifestHash = candidate.Fingerprint,
            DeliveredFiles = verifiedEntries,
            OutputLog = $"原地受影响文件备份模式已完成校验并保留主目录交付（{verifiedEntries.Count} 个文件，清单：{deliveredRef}）。"
        };
    }

    private void RollbackInPlaceBackup(long taskId, BaselineManifest manifest)
    {
        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        VcsCandidateSnapshot current = CaptureInPlaceCandidate(taskId, manifest, CancellationToken.None);

        foreach (VcsFileEntry entry in current.Files.Values)
        {
            try
            {
                string targetPath = VcsFileSystemHelper.ResolveSafeTargetPath(repoRoot, entry.RelativePath);
                if (entry.ChangeKind == VcsFileChangeKind.Added)
                {
                    if (IsPathProvablyBackedUpForDeletion(manifest, entry.RelativePath))
                    {
                        VcsFileSystemHelper.DeleteFileAndPruneEmptyParents(targetPath, repoRoot);
                    }
                    else
                    {
                        _logger.LogWarning(
                            "原地目录回滚跳过删除无法证明为新建的文件：task=#{TaskId} path={RelativePath}（StatIndexTruncated={StatTruncated}, ScopeBackupTruncated={ScopeTruncated}）。",
                            taskId,
                            entry.RelativePath,
                            manifest.StatIndexTruncated,
                            manifest.ScopeBackupTruncated);
                    }
                }
                else if (manifest.Entries.TryGetValue(entry.RelativePath, out BaselineEntry? baseEntry))
                {
                    InPlaceWorkspaceEngine.RestoreScopeBackupIfNeeded(targetPath, manifest.BackupRootPath, baseEntry, checkShaFirst: false);
                }
            }
            catch
            {
                // 尽力恢复其余受影响文件，不阻断清理流程。
            }
        }
    }

    private static bool IsPathProvablyBackedUpForDeletion(BaselineManifest manifest, string relativePath)
    {
        if (!manifest.IsInPlaceBackup || !manifest.StatIndexTruncated)
        {
            return true;
        }

        if (manifest.ScopeBackupTruncated)
        {
            return false;
        }

        if (manifest.UnbackedScopedRoots.Count > 0)
        {
            ScopePathMatcher.ScopeRuleSet unbackedRules = ScopePathMatcher.Compile(manifest.UnbackedScopedRoots);
            if (unbackedRules.IsMatch(relativePath))
            {
                return false;
            }
        }

        if (manifest.BackedUpScopedRoots.Count == 0)
        {
            return false;
        }

        ScopePathMatcher.ScopeRuleSet backedUpRules = ScopePathMatcher.Compile(manifest.BackedUpScopedRoots);
        return backedUpRules.IsMatch(relativePath);
    }

    private static void EvaluateNeedHashEntries(
        List<(string RelPath, ProbedFileInfo Current, BaselineEntry? BackupEntry, bool IsNew)> needHash,
        Dictionary<string, VcsFileEntry> diffFiles,
        HashSet<string> changedPaths,
        CancellationToken cancellationToken)
    {
        if (needHash.Count == 0)
        {
            return;
        }

        VcsFileEntry?[] evaluated = new VcsFileEntry?[needHash.Count];
        Parallel.For(
            0,
            needHash.Count,
            new ParallelOptions { MaxDegreeOfParallelism = Math.Min(Environment.ProcessorCount, 8), CancellationToken = cancellationToken },
            i =>
            {
                var (relPath, cur, backupEntry, isNew) = needHash[i];
                string sha = TaskGovernanceService.ComputeFileSha256(cur.FullPath);
                if (backupEntry is not null && string.Equals(sha, backupEntry.Sha256, StringComparison.OrdinalIgnoreCase))
                {
                    evaluated[i] = null;
                    return;
                }

                evaluated[i] = new VcsFileEntry
                {
                    RelativePath = relPath,
                    ChangeKind = isNew ? VcsFileChangeKind.Added : VcsFileChangeKind.Modified,
                    Sha256 = sha,
                    BaselineSha256 = backupEntry?.Sha256,
                    SizeBytes = cur.SizeBytes
                };
            });

        foreach (VcsFileEntry? entry in evaluated)
        {
            if (entry is not null)
            {
                diffFiles[entry.RelativePath] = entry;
                changedPaths.Add(entry.RelativePath);
            }
        }
    }

    private static void TrackCreateDirectory(string dirPath, string stopRoot, List<string> createdDirs)
    {
        if (Directory.Exists(dirPath))
        {
            return;
        }

        string fullStop = Path.GetFullPath(stopRoot).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        Stack<string> toCreate = new();
        string? cur = Path.GetFullPath(dirPath);
        while (!string.IsNullOrWhiteSpace(cur) &&
               !string.Equals(cur.TrimEnd(Path.DirectorySeparatorChar), fullStop, StringComparison.OrdinalIgnoreCase) &&
               !Directory.Exists(cur))
        {
            toCreate.Push(cur);
            cur = Path.GetDirectoryName(cur);
        }

        while (toCreate.Count > 0)
        {
            string d = toCreate.Pop();
            Directory.CreateDirectory(d);
            createdDirs.Add(d);
        }
    }

    private static void RollbackPhase2(
        List<(string TargetPath, string? BackupPath, bool Existed)> touchedTargets,
        List<string> createdDirs,
        List<string> stagedTempFiles)
    {
        foreach (string tmp in stagedTempFiles)
        {
            try
            {
                if (File.Exists(tmp)) File.Delete(tmp);
            }
            catch { }
        }

        for (int i = touchedTargets.Count - 1; i >= 0; i--)
        {
            var (targetPath, backupPath, existed) = touchedTargets[i];
            try
            {
                if (existed && !string.IsNullOrEmpty(backupPath) && File.Exists(backupPath))
                {
                    string? parent = Path.GetDirectoryName(targetPath);
                    if (!string.IsNullOrEmpty(parent)) Directory.CreateDirectory(parent);
                    if (File.Exists(targetPath)) VcsFileSystemHelper.ClearReadOnlyAttribute(targetPath);
                    File.Copy(backupPath, targetPath, overwrite: true);
                }
                else if (!existed && File.Exists(targetPath))
                {
                    VcsFileSystemHelper.ClearReadOnlyAttribute(targetPath);
                    File.Delete(targetPath);
                }
            }
            catch { }
        }

        for (int i = createdDirs.Count - 1; i >= 0; i--)
        {
            try
            {
                if (Directory.Exists(createdDirs[i]) && !Directory.EnumerateFileSystemEntries(createdDirs[i]).Any())
                {
                    Directory.Delete(createdDirs[i]);
                }
            }
            catch { }
        }
    }

    private static string BuildNonGitConflictDiagnosticsLog(
        string repoRoot,
        string worktreePath,
        VcsCandidateSnapshot candidate,
        IReadOnlyList<string> conflicts,
        int maxConflictBlockBytes)
    {
        StringBuilder sb = new();
        foreach (string c in conflicts)
        {
            sb.AppendLine(c);
        }

        List<(string RelativePath, string? BaselineText, string? CandidateText, VcsFileChangeKind ChangeKind)> diffInputs = [];
        const int maxSingleFileBytes = 512 * 1024;
        foreach (string conflictEntry in conflicts.Take(8))
        {
            int idx = conflictEntry.IndexOf('（');
            string relPath = (idx > 0 ? conflictEntry[..idx] : conflictEntry).Trim();
            if (string.IsNullOrWhiteSpace(relPath))
            {
                continue;
            }

            if (!candidate.Files.TryGetValue(relPath, out VcsFileEntry? entry))
            {
                continue;
            }

            try
            {
                string targetPath = VcsFileSystemHelper.ResolveSafeTargetPath(repoRoot, relPath);
                string candidatePath = VcsFileSystemHelper.ResolveSafeTargetPath(worktreePath, relPath);

                byte[]? targetBytes = File.Exists(targetPath) && new FileInfo(targetPath).Length <= maxSingleFileBytes
                    ? File.ReadAllBytes(targetPath)
                    : null;
                byte[]? candBytes = entry.ChangeKind != VcsFileChangeKind.Deleted &&
                                    File.Exists(candidatePath) &&
                                    new FileInfo(candidatePath).Length <= maxSingleFileBytes
                    ? File.ReadAllBytes(candidatePath)
                    : null;

                if (!VcsTextDiffBuilder.TryDecodeUtf8Text(targetBytes, out string? targetText) ||
                    !VcsTextDiffBuilder.TryDecodeUtf8Text(candBytes, out string? candText))
                {
                    continue;
                }

                VcsFileChangeKind diffKind = targetText is null && candText is not null
                    ? VcsFileChangeKind.Added
                    : targetText is not null && candText is null
                        ? VcsFileChangeKind.Deleted
                        : VcsFileChangeKind.Modified;
                diffInputs.Add((relPath, targetText, candText, diffKind));
            }
            catch
            {
                // 忽略单个冲突文件读取异常，保留文本冲突列表。
            }
        }

        if (diffInputs.Count > 0)
        {
            string unifiedDiff = VcsTextDiffBuilder.BuildBoundedUnifiedDiff(diffInputs, maxConflictBlockBytes);
            if (!string.IsNullOrWhiteSpace(unifiedDiff))
            {
                sb.AppendLine("[ConflictDiagnostics] 目标目录当前内容(a) vs 候选交付内容(b)：");
                sb.AppendLine(unifiedDiff);
            }
        }

        return sb.ToString().TrimEnd();
    }

    private sealed record ScannedFile(string RelativePath, string FullPath, long SizeBytes, long LastWriteTicksUtc);

    public sealed class BaselineManifest
    {
        public string BaselineId { get; set; } = string.Empty;
        public DateTimeOffset CreatedAtUtc { get; set; }
        public bool IsScopedCopy { get; set; }
        public bool IsInPlaceBackup { get; set; }
        public bool IsDelivered { get; set; }
        public bool IsRolledBack { get; set; }
        public string? BackupRootPath { get; set; }
        public List<string> ScopedRoots { get; set; } = [];
        public List<string> BackedUpScopedRoots { get; set; } = [];
        public List<string> UnbackedScopedRoots { get; set; } = [];
        public bool ScopeBackupTruncated { get; set; }
        public Dictionary<string, BaselineEntry> Entries { get; set; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, StatIndexEntry> StatIndex { get; set; } = new(StringComparer.OrdinalIgnoreCase);
        public bool StatIndexTruncated { get; set; }
    }
}
