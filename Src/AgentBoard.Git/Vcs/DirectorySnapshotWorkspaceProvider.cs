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
/// 无 VCS 目录快照与字节原子写回提供者：支持美术/配置目录隔离拷贝、stat+SHA256 增量变更集、
/// 基线漂移检测、同卷原子替换、失败全量回滚与写回后逐字节复算校验。
/// </summary>
public sealed class DirectorySnapshotWorkspaceProvider : IVcsWorkspaceProvider
{
    private static readonly string[] BuiltInIgnorePatterns =
    [
        ".git/",
        ".svn/",
        "bin/",
        "obj/",
        "node_modules/",
        "Temp/",
        "Library/",
        ".agentboard/",
        "TestResults/",
        "**/bin/",
        "**/obj/",
        "**/node_modules/",
        "**/__pycache__/"
    ];

    private readonly BoardProjectConfig _config;
    private readonly VcsCapabilities _capabilities;

    public DirectorySnapshotWorkspaceProvider(
        BoardProjectConfig config,
        VcsCapabilities? capabilitiesOverride = null)
    {
        _config = config;
        _capabilities = capabilitiesOverride ?? VcsCapabilities.DirectoryDefault;
    }

    public VcsCapabilities Capabilities => _capabilities;

    public string GetManifestPath(long taskId)
    {
        string dir = Path.Combine(_config.ResolveDataDirectoryPath(), "vcs-snapshots", $"task-{taskId}");
        Directory.CreateDirectory(dir);
        return Path.Combine(dir, "baseline.json");
    }

    public string GetIsolatedWorkspacePath(long taskId)
    {
        return Path.Combine(_config.ResolveWorktreeRootPath(), $"snapshot-task-{taskId}");
    }

    public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken)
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

    public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
    {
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
        catch (SnapshotLimitExceededException) when (task.AllowedScopes.Count > 0)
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
        if (!string.IsNullOrWhiteSpace(task.WorktreePath))
        {
            CleanDirectoryIfExists(task.WorktreePath);
        }
        return Task.CompletedTask;
    }

    public Task HydrateExpandedScopesAsync(TaskItem task, IReadOnlyList<string> addedPaths, CancellationToken cancellationToken)
    {
        if (addedPaths.Count == 0 || string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            return Task.CompletedTask;
        }

        BaselineManifest? manifest = LoadManifestOrNull(task.Id);
        if (manifest is null || !manifest.IsScopedCopy)
        {
            return Task.CompletedTask;
        }

        ScopePathMatcher.ScopeRuleSet ignoreRules = BuildEffectiveIgnoreRules();
        ScopePathMatcher.ScopeRuleSet addedRules = ScopePathMatcher.Compile(addedPaths);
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

        foreach (string p in addedPaths)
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
        if (string.IsNullOrEmpty(normalized))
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
        }

        string repoFile = Path.Combine(_config.RepositoryRoot, normalized.Replace('/', Path.DirectorySeparatorChar));
        if (File.Exists(repoFile))
        {
            return await File.ReadAllBytesAsync(repoFile, cancellationToken).ConfigureAwait(false);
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
            return new VcsApplyResult
            {
                Succeeded = false,
                FailureKind = Enum_MergeFailureKind.DeliveryVerificationFailed,
                Conflicts = conflicts,
                FailureReason = $"目标目录发生基线漂移冲突（{conflicts.Count} 处），已中止写回以防止覆盖外部变更：{string.Join("；", conflicts.Take(5))}",
                OutputLog = string.Join(Environment.NewLine, conflicts)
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
        List<string> patterns = [.. BuiltInIgnorePatterns, .. _config.VcsIgnorePatterns];
        if (!skipInRepoDynamicExclusions && !string.IsNullOrWhiteSpace(_config.RepositoryRoot))
        {
            string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
            TryAddInRepoSubdirExclusion(repoRoot, _config.ResolveDataDirectoryPath(), patterns);
            TryAddInRepoSubdirExclusion(repoRoot, _config.ResolveWorktreeRootPath(), patterns);
        }
        return ScopePathMatcher.Compile(patterns);
    }

    private static void TryAddInRepoSubdirExclusion(string repoRoot, string candidateDir, List<string> patterns)
    {
        string fullCandidate = Path.GetFullPath(candidateDir);
        string prefix = repoRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar) + Path.DirectorySeparatorChar;
        StringComparison cmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
        if (fullCandidate.StartsWith(prefix, cmp))
        {
            string rel = ScopePathMatcher.NormalizePath(Path.GetRelativePath(repoRoot, fullCandidate), allowTrailingSlash: true);
            if (!string.IsNullOrEmpty(rel))
            {
                patterns.Add(rel.EndsWith('/') ? rel : $"{rel}/");
            }
        }
    }

    private static List<ScannedFile> ScanDirectory(
        string rootDir,
        ScopePathMatcher.ScopeRuleSet ignoreRules,
        ScopePathMatcher.ScopeRuleSet? scopeRules,
        int maxFiles,
        long maxTotalBytes,
        CancellationToken cancellationToken)
    {
        List<ScannedFile> results = [];
        long totalBytes = 0;
        if (!Directory.Exists(rootDir))
        {
            return results;
        }

        string normalizedRoot = Path.GetFullPath(rootDir);
        Stack<string> pending = new();
        pending.Push(normalizedRoot);

        while (pending.Count > 0)
        {
            cancellationToken.ThrowIfCancellationRequested();
            string current = pending.Pop();

            foreach (string file in Directory.EnumerateFiles(current))
            {
                FileInfo fi = new(file);
                if (!string.IsNullOrEmpty(fi.LinkTarget) || (fi.Attributes & FileAttributes.ReparsePoint) != 0)
                {
                    continue;
                }

                string rel = Path.GetRelativePath(normalizedRoot, file).Replace('\\', '/');
                if (ignoreRules.IsMatch(rel))
                {
                    continue;
                }

                if (scopeRules is not null && !scopeRules.IsMatch(rel))
                {
                    continue;
                }

                totalBytes += fi.Length;
                if (results.Count + 1 > maxFiles || totalBytes > maxTotalBytes)
                {
                    throw new SnapshotLimitExceededException(
                        $"目录快照超过保护上限（当前已扫描 >{results.Count} 文件或 >{totalBytes / (1024 * 1024)} MB，上限 {maxFiles} 文件 / {maxTotalBytes / (1024 * 1024)} MB），请配置 allowedScopes、vcsIgnorePatterns 或调整 SnapshotMaxFiles/SnapshotMaxTotalBytes。");
                }

                results.Add(new ScannedFile(rel, file, fi.Length, fi.LastWriteTimeUtc.Ticks));
            }

            foreach (string subDir in Directory.EnumerateDirectories(current))
            {
                DirectoryInfo di = new(subDir);
                if (!string.IsNullOrEmpty(di.LinkTarget) || (di.Attributes & FileAttributes.ReparsePoint) != 0)
                {
                    continue;
                }

                string relDir = Path.GetRelativePath(normalizedRoot, subDir).Replace('\\', '/') + "/";
                if (ignoreRules.IsMatch(relDir))
                {
                    continue;
                }

                pending.Push(subDir);
            }
        }

        return results;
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
        public List<string> ScopedRoots { get; set; } = [];
        public Dictionary<string, BaselineEntry> Entries { get; set; } = new(StringComparer.OrdinalIgnoreCase);
    }

    public sealed class BaselineEntry
    {
        public string RelativePath { get; set; } = string.Empty;
        public long SizeBytes { get; set; }
        public long LastWriteTicksUtc { get; set; }
        public string Sha256 { get; set; } = string.Empty;
    }

    private sealed class SnapshotLimitExceededException(string message) : InvalidOperationException(message);
}
