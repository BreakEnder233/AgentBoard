using System.Text;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Vcs;

namespace AgentBoard.Git.Services;

/// <summary>
/// 超大 Git 仓库的原地局部备份工作区管理器：
/// 在 <see cref="BoardProjectConfig.RepositoryRoot"/> 原地切换任务分支执行，不创建额外 `pool-*` 或 `_merge` Worktree；
/// 启动前预备份既有脏追踪文件与记录既有未跟踪文件（防误删/误报），交付时原地变基验证并快进本地主分支，
/// 取消或初始化失败时完整回滚并还原既有脏改动。
/// </summary>
internal sealed class GitInPlaceWorkspaceManager
{
    private readonly BoardProjectConfig _config;
    private readonly IProcessRunner _processRunner;
    private readonly Lock _lock = new();
    private long? _activeTaskId;

    public GitInPlaceWorkspaceManager(BoardProjectConfig config, IProcessRunner processRunner)
    {
        _config = config;
        _processRunner = processRunner;
    }

    public string GetTaskDir(long taskId)
    {
        string dir = Path.Combine(_config.ResolveDataDirectoryPath(), "vcs-snapshots", $"git-task-{taskId}");
        Directory.CreateDirectory(dir);
        return dir;
    }

    public string GetBackupRootPath(long taskId)
    {
        string dir = Path.Combine(GetTaskDir(taskId), "pre-dirty");
        Directory.CreateDirectory(dir);
        return dir;
    }

    public string GetManifestPath(long taskId)
    {
        return Path.Combine(GetTaskDir(taskId), "git-inplace.json");
    }

    public bool HasManifest(long taskId)
    {
        string path = Path.Combine(_config.ResolveDataDirectoryPath(), "vcs-snapshots", $"git-task-{taskId}", "git-inplace.json");
        return File.Exists(path);
    }

    public bool HasActiveLease(long taskId)
    {
        lock (_lock)
        {
            GitInPlaceManifest? manifest = TryLoadManifest(taskId);
            if (manifest is not { IsDelivered: false, IsRolledBack: false })
            {
                return false;
            }

            if (_activeTaskId == taskId)
            {
                return true;
            }

            if (TryReadActiveMarker(out long diskId) && diskId == taskId)
            {
                _activeTaskId = diskId;
                return true;
            }

            return false;
        }
    }

    public bool HasActiveInPlaceHolder(out long holderTaskId)
    {
        lock (_lock)
        {
            if (_activeTaskId.HasValue)
            {
                GitInPlaceManifest? memManifest = TryLoadManifest(_activeTaskId.Value);
                if (memManifest is { IsDelivered: false, IsRolledBack: false })
                {
                    holderTaskId = _activeTaskId.Value;
                    return true;
                }
            }

            if (TryReadActiveMarker(out long diskId))
            {
                GitInPlaceManifest? diskManifest = TryLoadManifest(diskId);
                if (diskManifest is { IsDelivered: false, IsRolledBack: false })
                {
                    _activeTaskId = diskId;
                    holderTaskId = diskId;
                    return true;
                }
            }
        }

        holderTaskId = 0;
        return false;
    }

    public GitInPlaceManifest? TryLoadManifest(long taskId)
    {
        string path = Path.Combine(_config.ResolveDataDirectoryPath(), "vcs-snapshots", $"git-task-{taskId}", "git-inplace.json");
        if (!File.Exists(path))
        {
            return null;
        }

        try
        {
            GitInPlaceManifest? parsed = JsonSerializer.Deserialize<GitInPlaceManifest>(
                File.ReadAllText(path),
                BoardJsonOptions.McpCompact);
            if (parsed is not null)
            {
                parsed.PreExistingUntracked = new Dictionary<string, GitStatSnapshot>(parsed.PreExistingUntracked, StringComparer.OrdinalIgnoreCase);
                parsed.DeliveredPaths = new HashSet<string>(parsed.DeliveredPaths, StringComparer.OrdinalIgnoreCase);
            }
            return parsed;
        }
        catch
        {
            return null;
        }
    }

    public void MarkDelivered(long taskId, IEnumerable<string> deliveredPaths)
    {
        GitInPlaceManifest? manifest = TryLoadManifest(taskId);
        if (manifest is null)
        {
            return;
        }

        manifest.IsDelivered = true;
        manifest.DeliveredPaths = deliveredPaths
            .Select(p => ScopePathMatcher.NormalizePath(p, allowTrailingSlash: false))
            .Where(p => !string.IsNullOrEmpty(p))
            .ToHashSet(StringComparer.OrdinalIgnoreCase);
        SaveManifest(taskId, manifest);
    }

    public async Task<WorktreeLease> CreateAsync(
        long taskId,
        string branchName,
        string baseRef,
        string baseCommitHash,
        string? baseBranchOverride,
        CancellationToken cancellationToken)
    {
        EnsureAndAcquireLock(taskId);
        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        string backupDir = GetBackupRootPath(taskId);
        CleanDirectorySafe(backupDir);
        Directory.CreateDirectory(backupDir);

        string? originalBranch = await TryGetCurrentBranchAsync(repoRoot, cancellationToken).ConfigureAwait(false);
        string? originalHeadHash = await TryGetHeadHashAsync(repoRoot, cancellationToken).ConfigureAwait(false);

        Dictionary<string, GitStatSnapshot> preUntracked = new(StringComparer.OrdinalIgnoreCase);
        List<GitPreDirtyEntry> preTrackedDirty = [];

        CommandExecutionResult statusRes = await RunGitAsync(
            ["-c", "core.quotepath=false", "status", "--porcelain", "-z", "-uall"],
            repoRoot,
            cancellationToken).ConfigureAwait(false);
        if (statusRes.Succeeded && !string.IsNullOrEmpty(statusRes.StandardOutput))
        {
            List<ParsedPorcelainEntry> parsed = ParsePorcelainZ(statusRes.StandardOutput);
            HashSet<string> backedUpTracked = new(StringComparer.OrdinalIgnoreCase);

            foreach (ParsedPorcelainEntry item in parsed)
            {
                cancellationToken.ThrowIfCancellationRequested();
                if (item.IsUntracked)
                {
                    AddPreExistingUntracked(repoRoot, item.Path, preUntracked);
                    continue;
                }

                BackupTrackedDirtyPath(repoRoot, backupDir, item.Path, preTrackedDirty, backedUpTracked);
                if (!string.IsNullOrWhiteSpace(item.OldPath))
                {
                    BackupTrackedDirtyPath(repoRoot, backupDir, item.OldPath, preTrackedDirty, backedUpTracked);
                }
            }
        }

        GitInPlaceManifest manifest = new()
        {
            TaskId = taskId,
            BranchName = branchName,
            OriginalBranch = originalBranch,
            OriginalHeadHash = originalHeadHash,
            BaseCommitHash = baseCommitHash,
            BackupRootPath = backupDir,
            CreatedAtUtc = DateTimeOffset.UtcNow,
            PreExistingUntracked = preUntracked,
            PreExistingTrackedDirty = preTrackedDirty
        };
        SaveManifest(taskId, manifest);

        TimeSpan gitTimeout = ProcessTimeoutHelper.Resolve(_config.GitCommandTimeoutSeconds);
        try
        {
            if (preTrackedDirty.Count > 0 && !string.IsNullOrWhiteSpace(originalHeadHash))
            {
                await WorktreeGitCommandHelper
                    .RequireGitAsync(_processRunner, ["reset", "--hard", "HEAD"], repoRoot, cancellationToken, gitTimeout)
                    .ConfigureAwait(false);
            }

            await WorktreeGitCommandHelper
                .RequireGitAsync(_processRunner, ["checkout", "-B", branchName, baseRef], repoRoot, cancellationToken, gitTimeout)
                .ConfigureAwait(false);

            GitWorkspaceHookGuard.InPlaceHookBackupState hookState = await GitWorkspaceHookGuard
                .InstallForInPlaceAsync(
                    _processRunner,
                    _config,
                    repoRoot,
                    taskId,
                    baseBranchOverride,
                    preUntracked.Keys,
                    cancellationToken)
                .ConfigureAwait(false);
            if (hookState.Installed)
            {
                manifest.HookGuardInstalled = true;
                manifest.HadOriginalWorktreeHooksPath = hookState.HadOriginalWorktreeHooksPath;
                manifest.OriginalWorktreeHooksPath = hookState.OriginalWorktreeHooksPath;
                manifest.HookGuardDirectory = hookState.HookDirectory;
                SaveManifest(taskId, manifest);
            }
        }
        catch
        {
            if (manifest.HookGuardInstalled || !string.IsNullOrWhiteSpace(manifest.HookGuardDirectory))
            {
                await GitWorkspaceHookGuard.RestoreInPlaceAsync(
                    _processRunner,
                    _config,
                    repoRoot,
                    manifest.HadOriginalWorktreeHooksPath,
                    manifest.OriginalWorktreeHooksPath,
                    manifest.HookGuardDirectory,
                    CancellationToken.None).ConfigureAwait(false);
            }
            RestoreTrackedDirtyFiles(repoRoot, backupDir, preTrackedDirty, skipPaths: null, preserveDir: null);
            CleanDirectorySafe(backupDir);
            DeleteManifestSafe(taskId);
            ReleaseLock(taskId);
            throw;
        }

        return new WorktreeLease
        {
            BranchName = branchName,
            WorktreePath = repoRoot,
            BaseCommitHash = baseCommitHash
        };
    }

    public string FilterPorcelainLines(long taskId, string porcelainOutput)
    {
        if (string.IsNullOrWhiteSpace(porcelainOutput))
        {
            return string.Empty;
        }

        GitInPlaceManifest? manifest = TryLoadManifest(taskId);
        if (manifest is null || manifest.PreExistingUntracked.Count == 0)
        {
            return porcelainOutput;
        }

        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        List<string> kept = [];

        foreach (string rawLine in porcelainOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            if (rawLine.Length <= 3)
            {
                kept.Add(rawLine);
                continue;
            }

            if (!rawLine.StartsWith("?? ", StringComparison.Ordinal))
            {
                kept.Add(rawLine);
                continue;
            }

            string payload = rawLine[3..].Trim().Trim('"');
            bool isDirHint = payload.EndsWith('/') || payload.EndsWith('\\');
            string norm = ScopePathMatcher.NormalizePath(payload, allowTrailingSlash: false);
            if (string.IsNullOrEmpty(norm))
            {
                continue;
            }

            string fullPath = Path.Combine(repoRoot, norm.Replace('/', Path.DirectorySeparatorChar));
            if (isDirHint || Directory.Exists(fullPath))
            {
                if (!Directory.Exists(fullPath))
                {
                    continue;
                }

                bool anyTaskChange = false;
                foreach (string file in Directory.EnumerateFiles(fullPath, "*", SearchOption.AllDirectories))
                {
                    string fileRel = ScopePathMatcher.NormalizePath(Path.GetRelativePath(repoRoot, file), allowTrailingSlash: false);
                    if (!IsUnchangedPreExistingUntracked(manifest, fileRel, file))
                    {
                        kept.Add($"?? {fileRel}");
                        anyTaskChange = true;
                    }
                }

                if (!anyTaskChange)
                {
                    // 目录内全部为未变更的既有未跟踪文件，安全忽略。
                }
                continue;
            }

            if (!IsUnchangedPreExistingUntracked(manifest, norm, fullPath))
            {
                kept.Add(rawLine);
            }
        }

        return string.Join(Environment.NewLine, kept);
    }

    public async Task ReleaseAsync(
        long taskId,
        string? branchName,
        bool deleteBranch,
        bool treatAsDelivered,
        CancellationToken cancellationToken)
    {
        string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
        GitInPlaceManifest? manifest = TryLoadManifest(taskId);
        if (manifest is null)
        {
            ReleaseLockIfOwned(taskId);
            return;
        }

        string effectiveBranch = !string.IsNullOrWhiteSpace(branchName) ? branchName.Trim() : manifest.BranchName;
        await WorktreeGitCommandHelper.AbortPendingGitOperationsAsync(
            _processRunner,
            repoRoot,
            cancellationToken,
            ProcessTimeoutHelper.Resolve(_config.GitCommandTimeoutSeconds)).ConfigureAwait(false);

        if (!treatAsDelivered && !manifest.IsDelivered && !manifest.IsRolledBack)
        {
            await RunGitAsync(["reset", "--hard"], repoRoot, cancellationToken).ConfigureAwait(false);
            await RemoveTaskCreatedUntrackedFilesAsync(repoRoot, manifest, cancellationToken).ConfigureAwait(false);
            await SwitchAwayFromTaskBranchAsync(repoRoot, effectiveBranch, manifest.OriginalBranch, manifest.OriginalHeadHash, cancellationToken).ConfigureAwait(false);

            if (deleteBranch && !string.IsNullOrWhiteSpace(effectiveBranch))
            {
                string currentAfter = await TryGetCurrentBranchAsync(repoRoot, cancellationToken).ConfigureAwait(false) ?? string.Empty;
                if (!string.Equals(currentAfter, effectiveBranch, StringComparison.Ordinal))
                {
                    await RunGitAsync(["branch", "-D", effectiveBranch], repoRoot, cancellationToken).ConfigureAwait(false);
                }
            }

            if (!string.IsNullOrWhiteSpace(manifest.BackupRootPath))
            {
                RestoreTrackedDirtyFiles(repoRoot, manifest.BackupRootPath, manifest.PreExistingTrackedDirty, skipPaths: null, preserveDir: null);
                CleanDirectorySafe(manifest.BackupRootPath);
            }

            if (manifest.HookGuardInstalled || !string.IsNullOrWhiteSpace(manifest.HookGuardDirectory))
            {
                await GitWorkspaceHookGuard.RestoreInPlaceAsync(
                    _processRunner,
                    _config,
                    repoRoot,
                    manifest.HadOriginalWorktreeHooksPath,
                    manifest.OriginalWorktreeHooksPath,
                    manifest.HookGuardDirectory,
                    cancellationToken).ConfigureAwait(false);
                manifest.HookGuardInstalled = false;
            }

            manifest.IsRolledBack = true;
            SaveManifest(taskId, manifest);
            ReleaseLock(taskId);
            return;
        }

        // 已交付收尾：切离任务分支（若当前仍在任务分支，如 AutoMerge=false），按需删分支，还原非冲突的既有脏文件。
        string? currentBranch = await TryGetCurrentBranchAsync(repoRoot, cancellationToken).ConfigureAwait(false);
        if (!string.IsNullOrWhiteSpace(effectiveBranch) &&
            string.Equals(currentBranch, effectiveBranch, StringComparison.Ordinal))
        {
            string fallbackBranch = !string.IsNullOrWhiteSpace(manifest.OriginalBranch) &&
                                    !string.Equals(manifest.OriginalBranch, effectiveBranch, StringComparison.Ordinal)
                ? manifest.OriginalBranch
                : _config.BaseBranch;
            await SwitchAwayFromTaskBranchAsync(repoRoot, effectiveBranch, fallbackBranch, manifest.OriginalHeadHash, cancellationToken).ConfigureAwait(false);
        }

        if (deleteBranch && !string.IsNullOrWhiteSpace(effectiveBranch))
        {
            string currentAfter = await TryGetCurrentBranchAsync(repoRoot, cancellationToken).ConfigureAwait(false) ?? string.Empty;
            if (!string.Equals(currentAfter, effectiveBranch, StringComparison.Ordinal))
            {
                await RunGitAsync(["branch", "-D", effectiveBranch], repoRoot, cancellationToken).ConfigureAwait(false);
            }
        }

        if (!string.IsNullOrWhiteSpace(manifest.BackupRootPath))
        {
            string preserveDir = Path.Combine(GetTaskDir(taskId), "pre-dirty-preserved");
            RestoreTrackedDirtyFiles(
                repoRoot,
                manifest.BackupRootPath,
                manifest.PreExistingTrackedDirty,
                manifest.DeliveredPaths,
                preserveDir);
            CleanDirectorySafe(manifest.BackupRootPath);
        }

        if (manifest.HookGuardInstalled || !string.IsNullOrWhiteSpace(manifest.HookGuardDirectory))
        {
            await GitWorkspaceHookGuard.RestoreInPlaceAsync(
                _processRunner,
                _config,
                repoRoot,
                manifest.HadOriginalWorktreeHooksPath,
                manifest.OriginalWorktreeHooksPath,
                manifest.HookGuardDirectory,
                cancellationToken).ConfigureAwait(false);
            manifest.HookGuardInstalled = false;
            SaveManifest(taskId, manifest);
        }

        ReleaseLock(taskId);
    }

    private async Task SwitchAwayFromTaskBranchAsync(
        string repoRoot,
        string taskBranch,
        string? preferredBranch,
        string? fallbackHash,
        CancellationToken cancellationToken)
    {
        string? candidateBranch = !string.IsNullOrWhiteSpace(preferredBranch) &&
                                  !string.Equals(preferredBranch, taskBranch, StringComparison.Ordinal) &&
                                  !string.Equals(preferredBranch, WorktreePoolConsts.DETACHED_HEAD_MARKER, StringComparison.Ordinal)
            ? preferredBranch
            : _config.BaseBranch;

        if (!string.IsNullOrWhiteSpace(candidateBranch) &&
            !string.Equals(candidateBranch, taskBranch, StringComparison.Ordinal))
        {
            CommandExecutionResult verifyRef = await RunGitAsync(
                ["rev-parse", "--verify", "--quiet", $"refs/heads/{candidateBranch}"],
                repoRoot,
                cancellationToken).ConfigureAwait(false);
            if (verifyRef.Succeeded)
            {
                CommandExecutionResult co = await RunGitAsync(["checkout", "--force", candidateBranch], repoRoot, cancellationToken).ConfigureAwait(false);
                if (co.Succeeded)
                {
                    return;
                }
            }
        }

        if (!string.IsNullOrWhiteSpace(fallbackHash))
        {
            await RunGitAsync(["checkout", "--detach", "--force", fallbackHash], repoRoot, cancellationToken).ConfigureAwait(false);
        }
    }

    private async Task RemoveTaskCreatedUntrackedFilesAsync(
        string repoRoot,
        GitInPlaceManifest manifest,
        CancellationToken cancellationToken)
    {
        CommandExecutionResult statusRes = await RunGitAsync(
            ["-c", "core.quotepath=false", "status", "--porcelain", "-z", "-uall"],
            repoRoot,
            cancellationToken).ConfigureAwait(false);
        if (!statusRes.Succeeded || string.IsNullOrEmpty(statusRes.StandardOutput))
        {
            return;
        }

        foreach (ParsedPorcelainEntry item in ParsePorcelainZ(statusRes.StandardOutput))
        {
            if (!item.IsUntracked)
            {
                continue;
            }

            string norm = ScopePathMatcher.NormalizePath(item.Path, allowTrailingSlash: false);
            if (string.IsNullOrEmpty(norm) || manifest.PreExistingUntracked.ContainsKey(norm))
            {
                continue;
            }

            string fullPath = Path.Combine(repoRoot, norm.Replace('/', Path.DirectorySeparatorChar));
            try
            {
                if (File.Exists(fullPath))
                {
                    ClearReadOnlyAttribute(fullPath);
                    File.Delete(fullPath);
                    PruneEmptyParentDirectories(Path.GetDirectoryName(fullPath), repoRoot);
                }
                else if (Directory.Exists(fullPath))
                {
                    foreach (string subFile in Directory.EnumerateFiles(fullPath, "*", SearchOption.AllDirectories))
                    {
                        string subRel = ScopePathMatcher.NormalizePath(Path.GetRelativePath(repoRoot, subFile), allowTrailingSlash: false);
                        if (!manifest.PreExistingUntracked.ContainsKey(subRel))
                        {
                            ClearReadOnlyAttribute(subFile);
                            File.Delete(subFile);
                        }
                    }
                    PruneEmptyParentDirectories(fullPath, repoRoot);
                }
            }
            catch { }
        }
    }

    private static bool IsUnchangedPreExistingUntracked(GitInPlaceManifest manifest, string relPath, string fullPath)
    {
        if (!manifest.PreExistingUntracked.TryGetValue(relPath, out GitStatSnapshot? snap))
        {
            return false;
        }

        if (!File.Exists(fullPath))
        {
            return false;
        }

        FileInfo fi = new(fullPath);
        return fi.Length == snap.SizeBytes && fi.LastWriteTimeUtc.Ticks == snap.LastWriteTicksUtc;
    }

    private static void AddPreExistingUntracked(
        string repoRoot,
        string rawRelPath,
        Dictionary<string, GitStatSnapshot> map)
    {
        string norm = ScopePathMatcher.NormalizePath(rawRelPath, allowTrailingSlash: false);
        if (string.IsNullOrEmpty(norm))
        {
            return;
        }

        string fullPath = Path.Combine(repoRoot, norm.Replace('/', Path.DirectorySeparatorChar));
        if (File.Exists(fullPath))
        {
            FileInfo fi = new(fullPath);
            map[norm] = new GitStatSnapshot
            {
                SizeBytes = fi.Length,
                LastWriteTicksUtc = fi.LastWriteTimeUtc.Ticks
            };
        }
        else if (Directory.Exists(fullPath))
        {
            foreach (string subFile in Directory.EnumerateFiles(fullPath, "*", SearchOption.AllDirectories))
            {
                FileInfo fi = new(subFile);
                string subRel = ScopePathMatcher.NormalizePath(Path.GetRelativePath(repoRoot, subFile), allowTrailingSlash: false);
                map[subRel] = new GitStatSnapshot
                {
                    SizeBytes = fi.Length,
                    LastWriteTicksUtc = fi.LastWriteTimeUtc.Ticks
                };
            }
        }
    }

    private static void BackupTrackedDirtyPath(
        string repoRoot,
        string backupDir,
        string rawRelPath,
        List<GitPreDirtyEntry> list,
        HashSet<string> seen)
    {
        string norm = ScopePathMatcher.NormalizePath(rawRelPath, allowTrailingSlash: false);
        if (string.IsNullOrEmpty(norm) || !seen.Add(norm))
        {
            return;
        }

        string fullPath = Path.Combine(repoRoot, norm.Replace('/', Path.DirectorySeparatorChar));
        if (File.Exists(fullPath))
        {
            FileInfo fi = new(fullPath);
            string dstPath = Path.Combine(backupDir, norm.Replace('/', Path.DirectorySeparatorChar));
            string? parent = Path.GetDirectoryName(dstPath);
            if (!string.IsNullOrEmpty(parent))
            {
                Directory.CreateDirectory(parent);
            }
            File.Copy(fullPath, dstPath, overwrite: true);
            ClearReadOnlyAttribute(dstPath);
            File.SetLastWriteTimeUtc(dstPath, fi.LastWriteTimeUtc);

            list.Add(new GitPreDirtyEntry
            {
                RelativePath = norm,
                ExistedOnDisk = true,
                LastWriteTicksUtc = fi.LastWriteTimeUtc.Ticks,
                BackupRelativePath = norm
            });
        }
        else
        {
            list.Add(new GitPreDirtyEntry
            {
                RelativePath = norm,
                ExistedOnDisk = false
            });
        }
    }

    private static void RestoreTrackedDirtyFiles(
        string repoRoot,
        string backupDir,
        IReadOnlyList<GitPreDirtyEntry> entries,
        HashSet<string>? skipPaths,
        string? preserveDir)
    {
        foreach (GitPreDirtyEntry entry in entries)
        {
            try
            {
                string? backupFile = !string.IsNullOrWhiteSpace(entry.BackupRelativePath)
                    ? Path.Combine(backupDir, entry.BackupRelativePath.Replace('/', Path.DirectorySeparatorChar))
                    : null;

                if (skipPaths is not null && skipPaths.Contains(entry.RelativePath))
                {
                    if (!string.IsNullOrEmpty(preserveDir) && !string.IsNullOrEmpty(backupFile) && File.Exists(backupFile))
                    {
                        string preservedTarget = Path.Combine(preserveDir, entry.RelativePath.Replace('/', Path.DirectorySeparatorChar));
                        string? pParent = Path.GetDirectoryName(preservedTarget);
                        if (!string.IsNullOrEmpty(pParent)) Directory.CreateDirectory(pParent);
                        File.Copy(backupFile, preservedTarget, overwrite: true);
                    }
                    continue;
                }

                string targetPath = Path.Combine(repoRoot, entry.RelativePath.Replace('/', Path.DirectorySeparatorChar));
                if (entry.ExistedOnDisk && !string.IsNullOrEmpty(backupFile) && File.Exists(backupFile))
                {
                    string? parent = Path.GetDirectoryName(targetPath);
                    if (!string.IsNullOrEmpty(parent)) Directory.CreateDirectory(parent);
                    ClearReadOnlyAttribute(targetPath);
                    File.Copy(backupFile, targetPath, overwrite: true);
                    File.SetLastWriteTimeUtc(targetPath, new DateTime(entry.LastWriteTicksUtc, DateTimeKind.Utc));
                }
                else if (!entry.ExistedOnDisk && File.Exists(targetPath))
                {
                    ClearReadOnlyAttribute(targetPath);
                    File.Delete(targetPath);
                }
            }
            catch { }
        }
    }

    private static List<ParsedPorcelainEntry> ParsePorcelainZ(string output)
    {
        List<ParsedPorcelainEntry> entries = [];
        string[] tokens = output.Split('\0');
        for (int i = 0; i < tokens.Length; i++)
        {
            string token = tokens[i];
            if (token.Length <= 3)
            {
                continue;
            }

            string xy = token[..2];
            string path = token[3..];
            bool isUntracked = string.Equals(xy, "??", StringComparison.Ordinal);
            string? oldPath = null;
            if ((xy[0] is 'R' or 'C' || xy[1] is 'R' or 'C') && i + 1 < tokens.Length)
            {
                oldPath = tokens[++i];
            }

            entries.Add(new ParsedPorcelainEntry(xy, isUntracked, path, oldPath));
        }

        return entries;
    }

    private string GetActiveMarkerPath()
    {
        string dir = Path.Combine(_config.ResolveDataDirectoryPath(), "vcs-snapshots");
        Directory.CreateDirectory(dir);
        return Path.Combine(dir, "active-git-inplace.json");
    }

    private bool TryReadActiveMarker(out long taskId)
    {
        taskId = 0;
        string markerPath = GetActiveMarkerPath();
        if (!File.Exists(markerPath))
        {
            return false;
        }

        try
        {
            ActiveGitMarker? marker = JsonSerializer.Deserialize<ActiveGitMarker>(
                File.ReadAllText(markerPath),
                BoardJsonOptions.McpCompact);
            if (marker is not null && marker.TaskId > 0)
            {
                taskId = marker.TaskId;
                return true;
            }
        }
        catch { }

        return false;
    }

    private void EnsureAndAcquireLock(long taskId)
    {
        lock (_lock)
        {
            if (_activeTaskId.HasValue && _activeTaskId.Value != taskId)
            {
                throw new InvalidOperationException(
                    $"当前 Git 仓库处于原地局部备份模式（串行执行），工单 #{_activeTaskId.Value} 正在占用主工作区。");
            }

            if (TryReadActiveMarker(out long diskHolderId) && diskHolderId != taskId)
            {
                GitInPlaceManifest? holder = TryLoadManifest(diskHolderId);
                if (holder is { IsDelivered: false, IsRolledBack: false })
                {
                    throw new InvalidOperationException(
                        $"当前 Git 仓库处于原地局部备份模式（串行执行），工单 #{diskHolderId} 正在占用主工作区。");
                }
            }

            _activeTaskId = taskId;
            string markerPath = GetActiveMarkerPath();
            string tmp = $"{markerPath}.{Guid.NewGuid():N}.tmp";
            File.WriteAllText(tmp, JsonSerializer.Serialize(new ActiveGitMarker(taskId, DateTimeOffset.UtcNow), BoardJsonOptions.McpCompact));
            File.Move(tmp, markerPath, overwrite: true);
        }
    }

    private void ReleaseLock(long taskId)
    {
        lock (_lock)
        {
            if (_activeTaskId == taskId)
            {
                _activeTaskId = null;
            }

            if (TryReadActiveMarker(out long diskHolderId) && diskHolderId == taskId)
            {
                try
                {
                    File.Delete(GetActiveMarkerPath());
                }
                catch { }
            }
        }
    }

    private void ReleaseLockIfOwned(long taskId)
    {
        lock (_lock)
        {
            if (_activeTaskId == taskId || (TryReadActiveMarker(out long diskHolderId) && diskHolderId == taskId))
            {
                _activeTaskId = null;
                try
                {
                    string markerPath = GetActiveMarkerPath();
                    if (File.Exists(markerPath)) File.Delete(markerPath);
                }
                catch { }
            }
        }
    }

    private void SaveManifest(long taskId, GitInPlaceManifest manifest)
    {
        string path = GetManifestPath(taskId);
        string tmp = $"{path}.{Guid.NewGuid():N}.tmp";
        File.WriteAllText(tmp, JsonSerializer.Serialize(manifest, BoardJsonOptions.McpCompact));
        File.Move(tmp, path, overwrite: true);
    }

    private void DeleteManifestSafe(long taskId)
    {
        try
        {
            string path = GetManifestPath(taskId);
            if (File.Exists(path)) File.Delete(path);
        }
        catch { }
    }

    private async Task<string?> TryGetCurrentBranchAsync(string repoRoot, CancellationToken cancellationToken)
    {
        CommandExecutionResult res = await RunGitAsync(
            ["rev-parse", "--abbrev-ref", WorktreePoolConsts.DETACHED_HEAD_MARKER],
            repoRoot,
            cancellationToken).ConfigureAwait(false);
        if (!res.Succeeded || string.IsNullOrWhiteSpace(res.StandardOutput))
        {
            return null;
        }

        string branch = res.StandardOutput.Trim();
        return string.Equals(branch, WorktreePoolConsts.DETACHED_HEAD_MARKER, StringComparison.Ordinal)
            ? null
            : branch;
    }

    private async Task<string?> TryGetHeadHashAsync(string repoRoot, CancellationToken cancellationToken)
    {
        CommandExecutionResult res = await RunGitAsync(
            ["rev-parse", "--verify", "--quiet", WorktreePoolConsts.DETACHED_HEAD_MARKER],
            repoRoot,
            cancellationToken).ConfigureAwait(false);
        return res.Succeeded && !string.IsNullOrWhiteSpace(res.StandardOutput)
            ? res.StandardOutput.Trim()
            : null;
    }

    private Task<CommandExecutionResult> RunGitAsync(
        IReadOnlyList<string> args,
        string workingDir,
        CancellationToken cancellationToken)
    {
        return _processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            args,
            workingDir,
            ProcessTimeoutHelper.Resolve(_config.GitCommandTimeoutSeconds),
            GitWorkspaceHookGuard.InternalGitExecutionOptions,
            cancellationToken);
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

    private sealed record ParsedPorcelainEntry(string StatusCode, bool IsUntracked, string Path, string? OldPath);
    private sealed record ActiveGitMarker(long TaskId, DateTimeOffset CreatedAtUtc);

    public sealed class GitInPlaceManifest
    {
        public long TaskId { get; set; }
        public string BranchName { get; set; } = string.Empty;
        public string? OriginalBranch { get; set; }
        public string? OriginalHeadHash { get; set; }
        public string BaseCommitHash { get; set; } = string.Empty;
        public string BackupRootPath { get; set; } = string.Empty;
        public DateTimeOffset CreatedAtUtc { get; set; }
        public bool IsDelivered { get; set; }
        public bool IsRolledBack { get; set; }
        public bool HookGuardInstalled { get; set; }
        public bool HadOriginalWorktreeHooksPath { get; set; }
        public string? OriginalWorktreeHooksPath { get; set; }
        public string? HookGuardDirectory { get; set; }
        public Dictionary<string, GitStatSnapshot> PreExistingUntracked { get; set; } = new(StringComparer.OrdinalIgnoreCase);
        public List<GitPreDirtyEntry> PreExistingTrackedDirty { get; set; } = [];
        public HashSet<string> DeliveredPaths { get; set; } = new(StringComparer.OrdinalIgnoreCase);
    }

    public sealed class GitStatSnapshot
    {
        public long SizeBytes { get; set; }
        public long LastWriteTicksUtc { get; set; }
    }

    public sealed class GitPreDirtyEntry
    {
        public string RelativePath { get; set; } = string.Empty;
        public bool ExistedOnDisk { get; set; }
        public long LastWriteTicksUtc { get; set; }
        public string? BackupRelativePath { get; set; }
    }
}
