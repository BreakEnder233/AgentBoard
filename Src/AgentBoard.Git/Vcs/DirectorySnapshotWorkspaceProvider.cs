using System.Collections.Concurrent;
using System.Text;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// 无 VCS 目录快照与字节原子写回提供者：支持小仓库全量隔离快照，以及超大仓库自动切换为
/// 「原地受影响文件备份」模式（串行执行、范围/参考文件预先备份、stat+SHA256 增量检测、取消自动回滚与字节校验）。
/// </summary>
public sealed class DirectorySnapshotWorkspaceProvider : IVcsWorkspaceProvider
{
    private static readonly TimeSpan ProbeCacheTtl = TimeSpan.FromSeconds(30);

    private readonly BoardProjectConfig _config;
    private readonly VcsCapabilities _capabilities;
    private readonly Lock _probeLock = new();
    private readonly Lock _inPlaceLock = new();
    private WorkspaceSizeProbeResult? _cachedProbe;
    private DateTimeOffset _cachedProbeAtUtc;
    private long? _activeInPlaceTaskId;
    private readonly ConcurrentDictionary<long, ConcurrentDictionary<string, byte>> _watchedDirtyPaths = new();
    private readonly ConcurrentDictionary<long, FileSystemWatcher> _watchers = new();

    public DirectorySnapshotWorkspaceProvider(
        BoardProjectConfig config,
        VcsCapabilities? capabilitiesOverride = null)
    {
        _config = config;
        _capabilities = capabilitiesOverride ?? VcsCapabilities.DirectoryDefault;
    }

    public VcsCapabilities Capabilities
    {
        get
        {
            WorkspaceSizeProbeResult probe = GetEffectiveProbe(forceRefresh: false, CancellationToken.None);
            return _capabilities.WithIsolationMode(probe.EffectiveMode, probe.Reason);
        }
    }

    public void InvalidateIsolationModeCache()
    {
        lock (_probeLock)
        {
            _cachedProbe = null;
        }
    }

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
            lock (_inPlaceLock)
            {
                bool holdsLock = _activeInPlaceTaskId == task.Id ||
                    (TryReadActiveInPlaceHolder(out long diskHolderId) && diskHolderId == task.Id);
                if (!holdsLock)
                {
                    return Task.FromResult(false);
                }

                _activeInPlaceTaskId = task.Id;
                return Task.FromResult(RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot));
            }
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
            UpdateCachedProbe(fallbackProbe);
            return Task.FromResult<string?>(BuildInPlaceBaselineId(fallbackProbe));
        }
    }

    public Task<VcsPrepareCandidateResult> PrepareCandidateAsync(
        TaskItem task,
        string? commitSummary,
        IReadOnlyList<string>? allowedScopes,
        IReadOnlyList<string>? excludedScopes,
        CancellationToken cancellationToken)
        => Task.FromResult(VcsPrepareCandidateResult.NoOp);

    public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
    {
        if (!string.IsNullOrWhiteSpace(task.BaseBranchOverride))
        {
            throw new InvalidOperationException(
                $"[WORKFLOW_VCS_BRANCH_UNSUPPORTED] 当前仓库 VCS 模式（{Capabilities.VcsKind}）不支持自定义基线分支 baseBranchOverride='{task.BaseBranchOverride.Trim()}'。");
        }

        WorkspaceSizeProbeResult probe = GetEffectiveProbe(forceRefresh: true, cancellationToken);
        if (probe.EffectiveMode == Enum_WorkspaceIsolationMode.InPlaceBackup)
        {
            return Task.FromResult(IsolateInPlaceBackup(task, probe, cancellationToken));
        }

        string isolatedPath = GetIsolatedWorkspacePath(task.Id);
        CleanDirectoryIfExists(isolatedPath);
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
                CleanDirectoryIfExists(isolatedPath);
                WorkspaceSizeProbeResult escalatedProbe = new(
                    Enum_WorkspaceIsolationMode.InPlaceBackup,
                    ExceededLimit: true,
                    SampledFiles: _config.SnapshotMaxFiles + 1,
                    SampledBytes: _config.SnapshotMaxTotalBytes + 1,
                    ex.Message);
                UpdateCachedProbe(escalatedProbe);
                return Task.FromResult(IsolateInPlaceBackup(task, escalatedProbe, cancellationToken));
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

        BaselineManifest manifest = BuildAndSaveManifest(task.Id, entries, isScopedCopy, scopedRoots, baselineIdOverride: null);
        return Task.FromResult(new VcsWorkspaceLease
        {
            WorkspacePath = isolatedPath,
            BaselineId = manifest.BaselineId,
            MetadataPath = GetManifestPath(task.Id)
        });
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

        return BuildAndSaveManifest(taskId, entries, isScopedCopy: false, scopedRoots: [], baselineIdOverride);
    }

    public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
    {
        StopFileSystemWatcher(task.Id);
        BaselineManifest? manifest = LoadManifestOrNull(task.Id);

        if (manifest is { IsInPlaceBackup: true })
        {
            if (!manifest.IsDelivered && !manifest.IsRolledBack && task.Status != Enum_TaskStatus.Done)
            {
                RollbackInPlaceBackup(task.Id, manifest);
                manifest.IsRolledBack = true;
                SaveManifest(task.Id, manifest);
            }

            if (!string.IsNullOrWhiteSpace(manifest.BackupRootPath) &&
                !RepositorySizeProber.IsSameOrAncestorPath(manifest.BackupRootPath, _config.RepositoryRoot))
            {
                CleanDirectoryIfExists(manifest.BackupRootPath);
            }

            _watchedDirtyPaths.TryRemove(task.Id, out _);
            ReleaseInPlaceLock(task.Id);
            return Task.CompletedTask;
        }

        if (!string.IsNullOrWhiteSpace(task.WorktreePath) &&
            !RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot))
        {
            CleanDirectoryIfExists(task.WorktreePath);
        }

        ReleaseInPlaceLockIfOwned(task.Id);
        return Task.CompletedTask;
    }

    public Task HydrateExpandedScopesAsync(TaskItem task, IReadOnlyList<string> addedPaths, CancellationToken cancellationToken)
    {
        if (addedPaths.Count == 0 || string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            return Task.CompletedTask;
        }

        List<string> normalizedAddedPaths = addedPaths
            .Where(p => !string.IsNullOrWhiteSpace(p))
            .Select(p => ScopePathMatcher.NormalizeAndValidateScopePattern(p, _config.RepositoryRoot, task.WorktreePath))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();
        if (normalizedAddedPaths.Count == 0)
        {
            return Task.CompletedTask;
        }

        BaselineManifest? manifest = LoadManifestOrNull(task.Id);
        if (manifest is null)
        {
            return Task.CompletedTask;
        }

        if (manifest.IsInPlaceBackup)
        {
            HydrateInPlaceExpandedScopes(task.Id, manifest, normalizedAddedPaths, cancellationToken);
            return Task.CompletedTask;
        }

        if (!manifest.IsScopedCopy)
        {
            return Task.CompletedTask;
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

        return Task.CompletedTask;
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
                IsClean = true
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

        return Task.FromResult(new VcsCandidateSnapshot
        {
            BaselineId = manifest.BaselineId,
            Fingerprint = fingerprint,
            CommitOrRevision = manifest.BaselineId,
            Files = diffFiles,
            ChangedPaths = changedPaths,
            IsClean = true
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
                    string backupFull = ResolveSafeTargetPath(backupRoot, backupRel);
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
                    repoFull = ResolveSafeTargetPath(_config.RepositoryRoot, normalized);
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
                bool watchedDirty = _watchedDirtyPaths.TryGetValue(task.Id, out ConcurrentDictionary<string, byte>? dirtySet) &&
                    dirtySet.ContainsKey(normalized);
                bool existsOnDisk = false;
                try
                {
                    string repoFull = ResolveSafeTargetPath(_config.RepositoryRoot, normalized);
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

        if (!manifest.Entries.ContainsKey(normalized))
        {
            return null;
        }

        try
        {
            string repoFile = ResolveSafeTargetPath(_config.RepositoryRoot, normalized);
            if (File.Exists(repoFile))
            {
                return await File.ReadAllBytesAsync(repoFile, cancellationToken).ConfigureAwait(false);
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
            return FailResult(Enum_MergeFailureKind.WorkspaceInvalid, "工单尚未绑定有效隔离工作目录。");
        }

        VcsCandidateSnapshot candidate = await CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
        if (candidate.Files.Count == 0)
        {
            return FailResult(Enum_MergeFailureKind.WorkspaceInvalid, "隔离工作目录相对基线没有任何有效文件改动。");
        }

        if (expectedSubmittedCandidate is not null &&
            !string.Equals(candidate.Fingerprint, expectedSubmittedCandidate.Fingerprint, StringComparison.OrdinalIgnoreCase))
        {
            return FailResult(
                Enum_MergeFailureKind.DeliveryVerificationFailed,
                "提交交付后隔离工作区发生了未校验的新改动，请重新交卷验证。");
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
                return FailResult(Enum_MergeFailureKind.DeliveryVerificationFailed, guardError);
            }
        }

        BaselineManifest manifest = LoadManifestOrNull(task.Id)
            ?? throw new InvalidOperationException($"找不到工单 #{task.Id} 的基线清单。");

        if (manifest.IsInPlaceBackup)
        {
            return ApplyInPlaceToBaseline(task, candidate, manifest);
        }

        // Phase 1: 基线漂移全量预检（零写入）。
        List<string> conflicts = [];
        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        foreach (VcsFileEntry entry in candidate.Files.Values.OrderBy(e => e.RelativePath, StringComparer.OrdinalIgnoreCase))
        {
            string targetPath = ResolveSafeTargetPath(repoRoot, entry.RelativePath);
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
                string targetPath = ResolveSafeTargetPath(repoRoot, entry.RelativePath);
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
                        ClearReadOnlyAttribute(targetPath);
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
                    ClearReadOnlyAttribute(targetPath);
                }
                File.Move(tempPath, targetPath, overwrite: true);
            }

            // Phase 3: 写后对主目录文件逐字节复算 SHA-256。
            Dictionary<string, VcsFileEntry> verifiedEntries = new(StringComparer.OrdinalIgnoreCase);
            foreach (VcsFileEntry entry in candidate.Files.Values)
            {
                string targetPath = ResolveSafeTargetPath(repoRoot, entry.RelativePath);
                if (entry.ChangeKind == VcsFileChangeKind.Deleted)
                {
                    if (File.Exists(targetPath))
                    {
                        throw new InvalidOperationException($"写回校验失败：待删除文件 {entry.RelativePath} 在目标目录中仍存在。");
                    }
                    verifiedEntries[entry.RelativePath] = entry;
                }
                else
                {
                    if (!File.Exists(targetPath))
                    {
                        throw new InvalidOperationException($"写回校验失败：目标文件 {entry.RelativePath} 未成功写入。");
                    }

                    string actualSha = TaskGovernanceService.ComputeFileSha256(targetPath);
                    if (!string.Equals(actualSha, entry.Sha256, StringComparison.OrdinalIgnoreCase))
                    {
                        throw new InvalidOperationException($"写回逐字节校验失败：{entry.RelativePath} 期望 {entry.Sha256}，实测 {actualSha}。");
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

            CleanDirectoryIfExists(rollbackDir);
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
            CleanDirectoryIfExists(rollbackDir);
            return FailResult(
                Enum_MergeFailureKind.DeliveryVerificationFailed,
                $"原子写回目标目录失败并已自动回滚：{ex.Message}");
        }
    }

    public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken)
    {
        return Task.FromResult(true);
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
            string json = File.ReadAllText(path);
            BaselineManifest? parsed = JsonSerializer.Deserialize<BaselineManifest>(json, BoardJsonOptions.McpCompact);
            if (parsed is not null)
            {
                parsed.Entries = new Dictionary<string, BaselineEntry>(parsed.Entries, StringComparer.OrdinalIgnoreCase);
                parsed.StatIndex = new Dictionary<string, StatIndexEntry>(parsed.StatIndex, StringComparer.OrdinalIgnoreCase);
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
        string path = GetManifestPath(taskId);
        string tmp = $"{path}.{Guid.NewGuid():N}.tmp";
        File.WriteAllText(tmp, JsonSerializer.Serialize(manifest, BoardJsonOptions.McpCompact));
        File.Move(tmp, path, overwrite: true);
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
            if (_activeInPlaceTaskId.HasValue && _cachedProbe?.EffectiveMode == Enum_WorkspaceIsolationMode.InPlaceBackup)
            {
                return _cachedProbe;
            }

            if (TryReadActiveInPlaceHolder(out long diskHolderId) && LoadManifestOrNull(diskHolderId) is { IsInPlaceBackup: true, IsDelivered: false, IsRolledBack: false })
            {
                _activeInPlaceTaskId = diskHolderId;
                _cachedProbe ??= new WorkspaceSizeProbeResult(
                    Enum_WorkspaceIsolationMode.InPlaceBackup,
                    ExceededLimit: true,
                    SampledFiles: 0,
                    SampledBytes: 0,
                    $"工单 #{diskHolderId} 正在进行原地受影响文件备份隔离。");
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

    private string GetActiveInPlaceMarkerPath()
    {
        string dir = Path.Combine(_config.ResolveDataDirectoryPath(), "vcs-snapshots");
        Directory.CreateDirectory(dir);
        return Path.Combine(dir, "active-inplace.json");
    }

    private bool TryReadActiveInPlaceHolder(out long taskId)
    {
        taskId = 0;
        string markerPath = GetActiveInPlaceMarkerPath();
        if (!File.Exists(markerPath))
        {
            return false;
        }

        try
        {
            ActiveInPlaceMarker? marker = JsonSerializer.Deserialize<ActiveInPlaceMarker>(
                File.ReadAllText(markerPath),
                BoardJsonOptions.McpCompact);
            if (marker is not null && marker.TaskId > 0)
            {
                taskId = marker.TaskId;
                return true;
            }
        }
        catch
        {
            // 忽略损坏的占位文件。
        }

        return false;
    }

    private void EnsureAndAcquireInPlaceLock(long taskId)
    {
        lock (_inPlaceLock)
        {
            if (_activeInPlaceTaskId.HasValue && _activeInPlaceTaskId.Value != taskId)
            {
                BaselineManifest? holderManifest = LoadManifestOrNull(_activeInPlaceTaskId.Value);
                if (holderManifest is { IsInPlaceBackup: true, IsDelivered: false, IsRolledBack: false })
                {
                    throw new InvalidOperationException(
                        $"当前目录处于原地受影响文件备份模式（串行执行），工单 #{_activeInPlaceTaskId.Value} 正在占用主工作区。");
                }
            }

            if (TryReadActiveInPlaceHolder(out long diskHolderId) && diskHolderId != taskId)
            {
                BaselineManifest? holderManifest = LoadManifestOrNull(diskHolderId);
                if (holderManifest is { IsInPlaceBackup: true, IsDelivered: false, IsRolledBack: false })
                {
                    throw new InvalidOperationException(
                        $"当前目录处于原地受影响文件备份模式（串行执行），工单 #{diskHolderId} 正在占用主工作区。");
                }
            }

            _activeInPlaceTaskId = taskId;
            string markerPath = GetActiveInPlaceMarkerPath();
            string tmp = $"{markerPath}.{Guid.NewGuid():N}.tmp";
            File.WriteAllText(tmp, JsonSerializer.Serialize(new ActiveInPlaceMarker(taskId, DateTimeOffset.UtcNow), BoardJsonOptions.McpCompact));
            File.Move(tmp, markerPath, overwrite: true);
        }
    }

    private void ReleaseInPlaceLock(long taskId)
    {
        lock (_inPlaceLock)
        {
            if (_activeInPlaceTaskId == taskId)
            {
                _activeInPlaceTaskId = null;
            }

            if (TryReadActiveInPlaceHolder(out long diskHolderId) && diskHolderId == taskId)
            {
                try
                {
                    File.Delete(GetActiveInPlaceMarkerPath());
                }
                catch { }
            }
        }
    }

    private void ReleaseInPlaceLockIfOwned(long taskId)
    {
        lock (_inPlaceLock)
        {
            if (_activeInPlaceTaskId == taskId || (TryReadActiveInPlaceHolder(out long diskHolderId) && diskHolderId == taskId))
            {
                _activeInPlaceTaskId = null;
                try
                {
                    string markerPath = GetActiveInPlaceMarkerPath();
                    if (File.Exists(markerPath)) File.Delete(markerPath);
                }
                catch { }
            }
        }
    }

    private VcsWorkspaceLease IsolateInPlaceBackup(
        TaskItem task,
        WorkspaceSizeProbeResult probe,
        CancellationToken cancellationToken)
    {
        EnsureAndAcquireInPlaceLock(task.Id);
        try
        {
            DateTimeOffset isolationStartedAtUtc = DateTimeOffset.UtcNow;
            string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
            string backupRoot = GetInPlaceBackupPath(task.Id);
            CleanDirectoryIfExists(backupRoot);
            Directory.CreateDirectory(backupRoot);

            ScopePathMatcher.ScopeRuleSet ignoreRules = BuildEffectiveIgnoreRules();
            List<string> preBackupPatterns = BuildPreBackupPatterns(task);
            Dictionary<string, BaselineEntry> backedUpEntries = new(StringComparer.OrdinalIgnoreCase);

            if (preBackupPatterns.Count > 0)
            {
                ScopePathMatcher.ScopeRuleSet scopeRules = ScopePathMatcher.Compile(preBackupPatterns);
                (List<ProbedFileInfo> scopeFiles, _) = RepositorySizeProber.ScanFiles(
                    repoRoot,
                    ignoreRules,
                    scopeRules,
                    _config.SnapshotMaxFiles,
                    _config.SnapshotMaxTotalBytes,
                    throwOnLimit: false,
                    cancellationToken);

                CopyFilesToBackupMap(scopeFiles, backupRoot, backedUpEntries, cancellationToken);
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
                ScopedRoots = preBackupPatterns,
                Entries = backedUpEntries,
                StatIndex = statIndex,
                StatIndexTruncated = statTruncated
            };
            SaveManifest(task.Id, manifest);

            StartFileSystemWatcher(task.Id, repoRoot, ignoreRules);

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
            StopFileSystemWatcher(task.Id);
            ReleaseInPlaceLockIfOwned(task.Id);
            throw;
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
        (List<ProbedFileInfo> extraFiles, _) = RepositorySizeProber.ScanFiles(
            repoRoot,
            ignoreRules,
            addedRules,
            _config.SnapshotMaxFiles,
            _config.SnapshotMaxTotalBytes,
            throwOnLimit: false,
            cancellationToken);

        _watchedDirtyPaths.TryGetValue(taskId, out ConcurrentDictionary<string, byte>? watchedDirty);
        long isolationBaselineTicksUtc = manifest.CreatedAtUtc.UtcDateTime.Ticks;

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
                bool touchedAfterIsolate = (watchedDirty is not null && watchedDirty.ContainsKey(f.RelativePath)) ||
                    (isolationBaselineTicksUtc > 0 && f.LastWriteTicksUtc > isolationBaselineTicksUtc);
                if (!touchedAfterIsolate)
                {
                    toBackup.Add(f);
                }
                // 截断模式下若文件在隔离后已被 FileSystemWatcher 捕获修改或写入时间晚于隔离起点，严禁将其拷贝进基线备份。
            }
            // 非截断模式且不在 StatIndex 中：属于隔离后新建的文件，无原始基线，不写入 manifest.Entries。
        }

        bool modified = false;
        if (toBackup.Count > 0)
        {
            Dictionary<string, BaselineEntry> newEntries = new(StringComparer.OrdinalIgnoreCase);
            CopyFilesToBackupMap(toBackup, manifest.BackupRootPath, newEntries, cancellationToken);
            foreach ((string rel, BaselineEntry entry) in newEntries)
            {
                manifest.Entries[rel] = entry;
                manifest.StatIndex.Remove(rel);
                modified = true;
            }
        }

        foreach (string p in addedPaths)
        {
            if (!manifest.ScopedRoots.Contains(p, StringComparer.OrdinalIgnoreCase))
            {
                manifest.ScopedRoots.Add(p);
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
                    needHash.Add((baseEntry.RelativePath, new ProbedFileInfo(baseEntry.RelativePath, fullPath, fi.Length, fi.LastWriteTimeUtc.Ticks), baseEntry, false));
                }
            }

            foreach ((string statRel, StatIndexEntry statEntry) in manifest.StatIndex)
            {
                cancellationToken.ThrowIfCancellationRequested();
                string fullPath = ResolveSafeTargetPath(repoRoot, statRel);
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

            if (_watchedDirtyPaths.TryGetValue(taskId, out ConcurrentDictionary<string, byte>? watched))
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

                    string fullPath = ResolveSafeTargetPath(repoRoot, watchedRel);
                    if (File.Exists(fullPath))
                    {
                        FileInfo fi = new(fullPath);
                        needHash.Add((watchedRel, new ProbedFileInfo(watchedRel, fullPath, fi.Length, fi.LastWriteTimeUtc.Ticks), null, true));
                    }
                }
            }

            EvaluateNeedHashEntries(needHash, diffFiles, changedPaths, cancellationToken);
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

    private VcsApplyResult ApplyInPlaceToBaseline(
        TaskItem task,
        VcsCandidateSnapshot candidate,
        BaselineManifest manifest)
    {
        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        Dictionary<string, VcsFileEntry> verifiedEntries = new(StringComparer.OrdinalIgnoreCase);

        foreach (VcsFileEntry entry in candidate.Files.Values)
        {
            string targetPath = ResolveSafeTargetPath(repoRoot, entry.RelativePath);
            if (entry.ChangeKind == VcsFileChangeKind.Deleted)
            {
                if (File.Exists(targetPath))
                {
                    return FailResult(
                        Enum_MergeFailureKind.DeliveryVerificationFailed,
                        $"原地交付校验失败：待删除文件 {entry.RelativePath} 在主目录中仍存在。");
                }
                verifiedEntries[entry.RelativePath] = entry;
            }
            else
            {
                if (!File.Exists(targetPath))
                {
                    return FailResult(
                        Enum_MergeFailureKind.DeliveryVerificationFailed,
                        $"原地交付校验失败：目标文件 {entry.RelativePath} 不存在。");
                }

                string actualSha = TaskGovernanceService.ComputeFileSha256(targetPath);
                if (!string.Equals(actualSha, entry.Sha256, StringComparison.OrdinalIgnoreCase))
                {
                    return FailResult(
                        Enum_MergeFailureKind.DeliveryVerificationFailed,
                        $"原地交付逐字节校验失败：{entry.RelativePath} 期望 {entry.Sha256}，实测 {actualSha}。");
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

        StopFileSystemWatcher(task.Id);
        manifest.IsDelivered = true;
        SaveManifest(task.Id, manifest);
        if (!string.IsNullOrWhiteSpace(manifest.BackupRootPath) &&
            !RepositorySizeProber.IsSameOrAncestorPath(manifest.BackupRootPath, _config.RepositoryRoot))
        {
            CleanDirectoryIfExists(manifest.BackupRootPath);
        }
        _watchedDirtyPaths.TryRemove(task.Id, out _);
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
                string targetPath = ResolveSafeTargetPath(repoRoot, entry.RelativePath);
                if (entry.ChangeKind == VcsFileChangeKind.Added)
                {
                    if (File.Exists(targetPath))
                    {
                        ClearReadOnlyAttribute(targetPath);
                        File.Delete(targetPath);
                    }
                    PruneEmptyParentDirectories(Path.GetDirectoryName(targetPath), repoRoot);
                }
                else if (manifest.Entries.TryGetValue(entry.RelativePath, out BaselineEntry? baseEntry) &&
                         !string.IsNullOrWhiteSpace(baseEntry.BackupRelativePath) &&
                         !string.IsNullOrWhiteSpace(manifest.BackupRootPath))
                {
                    string backupPath = Path.Combine(
                        manifest.BackupRootPath,
                        baseEntry.BackupRelativePath.Replace('/', Path.DirectorySeparatorChar));
                    if (File.Exists(backupPath))
                    {
                        string? parent = Path.GetDirectoryName(targetPath);
                        if (!string.IsNullOrEmpty(parent))
                        {
                            Directory.CreateDirectory(parent);
                        }
                        if (File.Exists(targetPath))
                        {
                            ClearReadOnlyAttribute(targetPath);
                        }
                        File.Copy(backupPath, targetPath, overwrite: true);
                        File.SetLastWriteTimeUtc(targetPath, new DateTime(baseEntry.LastWriteTicksUtc, DateTimeKind.Utc));
                    }
                }
            }
            catch
            {
                // 尽力恢复其余受影响文件，不阻断清理流程。
            }
        }
    }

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
        Dictionary<string, BaselineEntry> targetMap,
        CancellationToken cancellationToken)
    {
        if (files.Count == 0)
        {
            return;
        }

        BaselineEntry[] entries = new BaselineEntry[files.Count];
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

                entries[i] = new BaselineEntry
                {
                    RelativePath = src.RelativePath,
                    SizeBytes = src.SizeBytes,
                    LastWriteTicksUtc = src.LastWriteTicksUtc,
                    Sha256 = TaskGovernanceService.ComputeFileSha256(dstPath),
                    BackupRelativePath = src.RelativePath
                };
            });

        foreach (BaselineEntry entry in entries)
        {
            targetMap[entry.RelativePath] = entry;
        }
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

    private void StartFileSystemWatcher(long taskId, string repoRoot, ScopePathMatcher.ScopeRuleSet ignoreRules)
    {
        StopFileSystemWatcher(taskId);
        ConcurrentDictionary<string, byte> dirtySet = _watchedDirtyPaths.GetOrAdd(
            taskId,
            _ => new ConcurrentDictionary<string, byte>(StringComparer.OrdinalIgnoreCase));
        dirtySet.Clear();

        try
        {
            FileSystemWatcher watcher = new(repoRoot)
            {
                IncludeSubdirectories = true,
                NotifyFilter = NotifyFilters.FileName | NotifyFilters.LastWrite | NotifyFilters.Size
            };

            void RecordPath(string fullPath)
            {
                try
                {
                    if (Directory.Exists(fullPath))
                    {
                        return;
                    }

                    string rel = ScopePathMatcher.NormalizePath(Path.GetRelativePath(repoRoot, fullPath), allowTrailingSlash: false);
                    if (!string.IsNullOrWhiteSpace(rel) &&
                        !string.Equals(rel, ".", StringComparison.Ordinal) &&
                        !string.Equals(rel, "..", StringComparison.Ordinal) &&
                        !rel.StartsWith("../", StringComparison.Ordinal) &&
                        !ignoreRules.IsMatch(rel))
                    {
                        dirtySet[rel] = 0;
                    }
                }
                catch { }
            }

            watcher.Created += (_, e) => RecordPath(e.FullPath);
            watcher.Changed += (_, e) => RecordPath(e.FullPath);
            watcher.Deleted += (_, e) => RecordPath(e.FullPath);
            watcher.Renamed += (_, e) =>
            {
                RecordPath(e.OldFullPath);
                RecordPath(e.FullPath);
            };
            watcher.EnableRaisingEvents = true;
            _watchers[taskId] = watcher;
        }
        catch
        {
            // 某些虚拟文件系统/句柄上限不支持 FileSystemWatcher 时安全降级。
        }
    }

    private void StopFileSystemWatcher(long taskId)
    {
        if (_watchers.TryRemove(taskId, out FileSystemWatcher? watcher))
        {
            try
            {
                watcher.EnableRaisingEvents = false;
                watcher.Dispose();
            }
            catch { }
        }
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
                    if (File.Exists(targetPath)) ClearReadOnlyAttribute(targetPath);
                    File.Copy(backupPath, targetPath, overwrite: true);
                }
                else if (!existed && File.Exists(targetPath))
                {
                    ClearReadOnlyAttribute(targetPath);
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

    private static void ClearReadOnlyAttribute(string filePath)
    {
        try
        {
            FileAttributes attrs = File.GetAttributes(filePath);
            if ((attrs & FileAttributes.ReadOnly) != 0)
            {
                File.SetAttributes(filePath, attrs & ~FileAttributes.ReadOnly);
            }
        }
        catch { }
    }

    private static void CleanDirectoryIfExists(string path)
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
                string targetPath = ResolveSafeTargetPath(repoRoot, relPath);
                string candidatePath = ResolveSafeTargetPath(worktreePath, relPath);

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

    private static VcsApplyResult FailResult(Enum_MergeFailureKind kind, string reason) => new()
    {
        Succeeded = false,
        FailureKind = kind,
        FailureReason = reason,
        OutputLog = reason
    };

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
        public Dictionary<string, BaselineEntry> Entries { get; set; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, StatIndexEntry> StatIndex { get; set; } = new(StringComparer.OrdinalIgnoreCase);
        public bool StatIndexTruncated { get; set; }
    }

    public sealed class BaselineEntry
    {
        public string RelativePath { get; set; } = string.Empty;
        public long SizeBytes { get; set; }
        public long LastWriteTicksUtc { get; set; }
        public string Sha256 { get; set; } = string.Empty;
        public string? BackupRelativePath { get; set; }
    }

    public sealed class StatIndexEntry
    {
        public long SizeBytes { get; set; }
        public long LastWriteTicksUtc { get; set; }
    }

    private sealed record ActiveInPlaceMarker(long TaskId, DateTimeOffset CreatedAtUtc);
}
