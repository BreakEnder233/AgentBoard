using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// Git 仓库的 VCS 中立层适配器：复用既有 <see cref="IGitWorkspaceManager"/>（Worktree 池与合并锁不变），
/// 补充候选版本哈希采集（工作区实读防 CRLF 偏差）与变基后推送前字节/范围双门禁。
/// </summary>
public sealed class GitVcsWorkspaceProvider : IVcsWorkspaceProvider
{
    private static readonly TimeSpan ProbeCacheTtl = TimeSpan.FromSeconds(30);

    private readonly IGitWorkspaceManager _gitManager;
    private readonly BoardProjectConfig _config;
    private readonly IProcessRunner _processRunner;
    private readonly VcsCheckpointStore _checkpointStore;
    private readonly Lock _probeLock = new();
    private WorkspaceSizeProbeResult? _cachedProbe;
    private DateTimeOffset _cachedProbeAtUtc;

    public GitVcsWorkspaceProvider(
        IGitWorkspaceManager gitManager,
        BoardProjectConfig config,
        IProcessRunner processRunner)
    {
        _gitManager = gitManager;
        _config = config;
        _processRunner = processRunner;
        _checkpointStore = new VcsCheckpointStore(config, Enum_VcsKind.Git);
    }

    public VcsCapabilities Capabilities
    {
        get
        {
            WorkspaceSizeProbeResult probe = GetEffectiveProbeSync();
            return VcsCapabilities.GitDefault.WithIsolationMode(probe.EffectiveMode, probe.Reason);
        }
    }

    public IGitWorkspaceManager GitManager => _gitManager;

    public void InvalidateIsolationModeCache()
    {
        lock (_probeLock)
        {
            _cachedProbe = null;
        }
    }

    public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken)
    {
        return _gitManager.GetBaseBranchHeadHashAsync(refreshRemote, cancellationToken);
    }

    public async Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
    {
        WorkspaceSizeProbeResult probe = await ProbeAsync(forceRefresh: true, cancellationToken).ConfigureAwait(false);
        if (probe.EffectiveMode == Enum_WorkspaceIsolationMode.InPlaceBackup &&
            _gitManager is GitWorkspaceManager concreteManager)
        {
            WorktreeLease inPlaceLease = await concreteManager.CreateInPlaceTaskWorktreeAsync(
                task.Id,
                task.BaseBranchOverride,
                cancellationToken).ConfigureAwait(false);
            return new VcsWorkspaceLease
            {
                WorkspacePath = inPlaceLease.WorktreePath,
                BaselineId = inPlaceLease.BaseCommitHash,
                BranchName = inPlaceLease.BranchName,
                IsInPlace = true,
                BackupPath = concreteManager.GetInPlaceBackupPath(task.Id),
                IsolationReason = probe.Reason
            };
        }

        WorktreeLease lease = _gitManager is GitWorkspaceManager worktreeManager
            ? await worktreeManager.CreateTaskWorktreeAsync(task.Id, task.BaseBranchOverride, cancellationToken).ConfigureAwait(false)
            : await _gitManager.CreateTaskWorktreeAsync(task.Id, cancellationToken).ConfigureAwait(false);
        return new VcsWorkspaceLease
        {
            WorkspacePath = lease.WorktreePath,
            BaselineId = lease.BaseCommitHash,
            BranchName = lease.BranchName
        };
    }

    public async Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
    {
        try
        {
            if (_gitManager is GitWorkspaceManager concreteManager &&
                (concreteManager.IsInPlaceTaskWorkspace(task.Id) ||
                 RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot)))
            {
                await concreteManager.RemoveTaskWorktreeAsync(
                    task.Id,
                    task.BranchName,
                    task.WorktreePath,
                    deleteBranch,
                    treatAsDelivered: task.Status == Enum_TaskStatus.Done,
                    cancellationToken).ConfigureAwait(false);
                return;
            }

            await _gitManager.RemoveTaskWorktreeAsync(task.Id, task.BranchName, task.WorktreePath, deleteBranch, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            VcsCheckpointStore.CleanupTaskCheckpoints(_config, Enum_VcsKind.Git, task.Id);
        }
    }

    public async Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(task.BranchName) || string.IsNullOrWhiteSpace(_config.RepositoryRoot))
        {
            return null;
        }

        string? baseRef = await GitTaskChangedPathsCollector
            .ResolveLocalBaseRefAsync(_processRunner, _config, task.BaseBranchOverride, cancellationToken)
            .ConfigureAwait(false);
        if (string.IsNullOrWhiteSpace(baseRef))
        {
            return null;
        }

        HashSet<string> paths = new(StringComparer.OrdinalIgnoreCase);
        CommandExecutionResult diffRes = await RunGitAsync(
            ["-c", "core.quotepath=false", "diff", "--name-status", "--no-renames", $"{baseRef}...{task.BranchName.Trim()}"],
            _config.RepositoryRoot,
            cancellationToken).ConfigureAwait(false);
        if (!diffRes.Succeeded)
        {
            return await _gitManager.GetTaskChangedPathsAsync(task, cancellationToken).ConfigureAwait(false);
        }

        foreach (string rawLine in diffRes.StandardOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            int tab = rawLine.IndexOf('\t');
            string pathPart = tab >= 0 ? rawLine[(tab + 1)..] : rawLine;
            string norm = ScopePathMatcher.NormalizePath(pathPart.Trim('"'));
            if (!string.IsNullOrEmpty(norm))
            {
                paths.Add(norm);
            }
        }

        if (!string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath))
        {
            CommandExecutionResult statusRes = await RunGitAsync(
                ["-c", "core.quotepath=false", "status", "--porcelain", "-uall"],
                task.WorktreePath,
                cancellationToken).ConfigureAwait(false);
            string effectiveStatus = statusRes.Succeeded
                ? FilterInPlaceStatusIfNeeded(task.Id, statusRes.StandardOutput)
                : string.Empty;
            if (statusRes.Succeeded && !string.IsNullOrWhiteSpace(effectiveStatus))
            {
                AddPorcelainPaths(paths, effectiveStatus);
            }
        }

        return paths;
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

        string gitMarker = Path.Combine(task.WorktreePath, ".git");
        if (!File.Exists(gitMarker) && !Directory.Exists(gitMarker))
        {
            return VcsPrepareCandidateResult.NoOp;
        }

        CommandExecutionResult statusRes = await RunGitAsync(
            ["-c", "core.quotepath=false", "status", "--porcelain", "-uall"],
            task.WorktreePath,
            cancellationToken).ConfigureAwait(false);
        if (!statusRes.Succeeded)
        {
            return VcsPrepareCandidateResult.NoOp;
        }

        string effectiveStatus = FilterInPlaceStatusIfNeeded(task.Id, statusRes.StandardOutput);
        if (string.IsNullOrWhiteSpace(effectiveStatus))
        {
            return VcsPrepareCandidateResult.NoOp;
        }

        HashSet<string> allDirtyPaths = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> pathsToAdd = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> pathsToStageDeleted = new(StringComparer.OrdinalIgnoreCase);
        List<string> unmergedPaths = [];

        foreach (string rawLine in effectiveStatus.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            if (rawLine.Length <= 3)
            {
                continue;
            }

            char x = rawLine[0];
            char y = rawLine[1];
            string payload = rawLine[3..].Trim();
            if (string.IsNullOrEmpty(payload))
            {
                continue;
            }

            if (x == 'U' || y == 'U' || (x == 'A' && y == 'A') || (x == 'D' && y == 'D'))
            {
                string conflictPath = ScopePathMatcher.NormalizePath(UnquotePorcelainPath(payload), allowTrailingSlash: false);
                if (!string.IsNullOrEmpty(conflictPath))
                {
                    unmergedPaths.Add(conflictPath);
                }
                continue;
            }

            int renameIdx = (x is 'R' or 'C') ? payload.IndexOf(" -> ", StringComparison.Ordinal) : -1;
            if (renameIdx >= 0)
            {
                string oldPath = ScopePathMatcher.NormalizePath(UnquotePorcelainPath(payload[..renameIdx]), allowTrailingSlash: false);
                string newPath = ScopePathMatcher.NormalizePath(UnquotePorcelainPath(payload[(renameIdx + 4)..]), allowTrailingSlash: false);
                if (!string.IsNullOrEmpty(oldPath))
                {
                    allDirtyPaths.Add(oldPath);
                }
                if (!string.IsNullOrEmpty(newPath))
                {
                    allDirtyPaths.Add(newPath);
                    ClassifyWorktreeStageAction(task.WorktreePath, x, y, newPath, pathsToAdd, pathsToStageDeleted);
                }
                continue;
            }

            string norm = ScopePathMatcher.NormalizePath(UnquotePorcelainPath(payload), allowTrailingSlash: false);
            if (string.IsNullOrEmpty(norm))
            {
                continue;
            }

            allDirtyPaths.Add(norm);
            ClassifyWorktreeStageAction(task.WorktreePath, x, y, norm, pathsToAdd, pathsToStageDeleted);
        }

        if (unmergedPaths.Count > 0)
        {
            throw new InvalidOperationException(
                $"工单 #{task.Id} 工作区存在未解决的合并冲突文件（{string.Join("、", unmergedPaths.Take(8))}），无法自动暂存提交，请先解决冲突。");
        }

        if (allDirtyPaths.Count == 0)
        {
            return VcsPrepareCandidateResult.NoOp;
        }

        if (_gitManager is GitWorkspaceManager inPlaceConcrete && inPlaceConcrete.IsInPlaceTaskWorkspace(task.Id))
        {
            IReadOnlyCollection<string> protectedUntracked = inPlaceConcrete.GetInPlaceProtectedUntrackedFiles(task.Id);
            if (protectedUntracked.Count > 0)
            {
                HashSet<string> protectedSet = new(protectedUntracked, StringComparer.OrdinalIgnoreCase);
                List<string> violatedProtected = allDirtyPaths
                    .Where(p => protectedSet.Contains(p))
                    .OrderBy(p => p, StringComparer.OrdinalIgnoreCase)
                    .ToList();
                if (violatedProtected.Count > 0)
                {
                    throw new GovernanceGateException(
                        "PROTECTED_UNTRACKED_FORBIDDEN",
                        task.Id,
                        $"工单 #{task.Id}（InPlaceBackup 模式）自动暂存提交被保护名单拦截：检测到受保护的预存未跟踪文件已被暂存或改动（{string.Join("、", violatedProtected.Take(8))}），禁止提交。",
                        excludedViolations: violatedProtected,
                        suggestedActions: ["执行 git reset HEAD -- <受保护文件> 取消暂存并恢复受保护未跟踪文件"]);
                }
            }
        }

        VcsPrepareCandidateScopeValidator.ThrowIfBlocked(
            task,
            allDirtyPaths,
            allowedScopes,
            excludedScopes,
            approvedExcludedExemptions,
            _config,
            "自动暂存提交（未执行提交）");

        // 严格按精确路径分批暂存（严禁 git add -A / git add .）。
        const int chunkSize = 100;
        List<string> orderedAdd = pathsToAdd.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).ToList();
        for (int i = 0; i < orderedAdd.Count; i += chunkSize)
        {
            List<string> args = ["add", "--"];
            args.AddRange(orderedAdd.Skip(i).Take(chunkSize));
            CommandExecutionResult addRes = await RunGitAsync(args, task.WorktreePath, cancellationToken).ConfigureAwait(false);
            if (!addRes.Succeeded)
            {
                throw new InvalidOperationException($"工单 #{task.Id} 自动暂存范围内文件失败：{addRes.CombinedOutput}");
            }
        }

        List<string> orderedDeleted = pathsToStageDeleted.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).ToList();
        for (int i = 0; i < orderedDeleted.Count; i += chunkSize)
        {
            List<string> args = ["add", "-u", "--"];
            args.AddRange(orderedDeleted.Skip(i).Take(chunkSize));
            CommandExecutionResult delRes = await RunGitAsync(args, task.WorktreePath, cancellationToken).ConfigureAwait(false);
            if (!delRes.Succeeded)
            {
                throw new InvalidOperationException($"工单 #{task.Id} 自动暂存已删除文件失败：{delRes.CombinedOutput}");
            }
        }

        CommandExecutionResult stagedDiffRes = await RunGitAsync(
            ["-c", "core.quotepath=false", "diff", "--cached", "--name-only"],
            task.WorktreePath,
            cancellationToken).ConfigureAwait(false);
        List<string> stagedPaths = stagedDiffRes.Succeeded
            ? stagedDiffRes.StandardOutput
                .Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries)
                .Select(p => ScopePathMatcher.NormalizePath(UnquotePorcelainPath(p), allowTrailingSlash: false))
                .Where(p => !string.IsNullOrEmpty(p))
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .OrderBy(p => p, StringComparer.OrdinalIgnoreCase)
                .ToList()
            : [];
        if (stagedPaths.Count == 0)
        {
            return VcsPrepareCandidateResult.NoOp;
        }

        string commitMessage = FormatAutoCommitMessage(task.Id, commitSummary);
        List<string> commitArgs = await BuildCommitArgsWithIdentityFallbackAsync(task.WorktreePath, commitMessage, cancellationToken).ConfigureAwait(false);
        CommandExecutionResult commitRes = await RunGitAsync(commitArgs, task.WorktreePath, cancellationToken).ConfigureAwait(false);
        if (!commitRes.Succeeded)
        {
            throw new InvalidOperationException($"工单 #{task.Id} 自动提交范围内改动失败：{commitRes.CombinedOutput}");
        }

        CommandExecutionResult headRes = await RunGitAsync(["rev-parse", "HEAD"], task.WorktreePath, cancellationToken).ConfigureAwait(false);
        string? commitHash = headRes.Succeeded && !string.IsNullOrWhiteSpace(headRes.StandardOutput)
            ? headRes.StandardOutput.Trim()
            : null;
        string shortHash = commitHash is { Length: >= 7 } ? commitHash[..7] : (commitHash ?? "HEAD");
        string notice = $"已自动暂存并提交 {stagedPaths.Count} 个范围内改动文件（{shortHash}）。";
        return new VcsPrepareCandidateResult(true, commitHash, stagedPaths, notice);
    }

    public async Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
    {
        List<string> dirtyFiles = [];
        bool isClean = true;
        string workDir = !string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath)
            ? task.WorktreePath
            : _config.RepositoryRoot;

        if (!string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath))
        {
            CommandExecutionResult statusRes = await RunGitAsync(
                ["-c", "core.quotepath=false", "status", "--porcelain", "-uall"],
                task.WorktreePath,
                cancellationToken).ConfigureAwait(false);
            string effectiveStatus = statusRes.Succeeded
                ? FilterInPlaceStatusIfNeeded(task.Id, statusRes.StandardOutput)
                : string.Empty;
            if (statusRes.Succeeded && !string.IsNullOrWhiteSpace(effectiveStatus))
            {
                dirtyFiles = effectiveStatus
                    .Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries)
                    .Select(line => line.TrimEnd())
                    .ToList();
                isClean = dirtyFiles.Count == 0;
            }
        }

        string branchOrHead = string.IsNullOrWhiteSpace(task.BranchName) ? "HEAD" : task.BranchName.Trim();
        CommandExecutionResult commitRes = await RunGitAsync(["rev-parse", branchOrHead], workDir, cancellationToken).ConfigureAwait(false);
        CommandExecutionResult treeRes = await RunGitAsync(["rev-parse", $"{branchOrHead}^{{tree}}"], workDir, cancellationToken).ConfigureAwait(false);
        string commitHash = commitRes.Succeeded ? commitRes.StandardOutput.Trim() : string.Empty;
        string treeHash = treeRes.Succeeded ? treeRes.StandardOutput.Trim() : commitHash;

        string? localBaseRef = await GitTaskChangedPathsCollector
            .ResolveLocalBaseRefAsync(_processRunner, _config, task.BaseBranchOverride, cancellationToken)
            .ConfigureAwait(false);
        string? baseRef = !string.IsNullOrWhiteSpace(localBaseRef)
            ? localBaseRef
            : task.BaselineCommitHash;

        Dictionary<string, VcsFileEntry> files = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> changedPaths = new(StringComparer.OrdinalIgnoreCase);

        if (!string.IsNullOrWhiteSpace(baseRef) && !string.IsNullOrWhiteSpace(task.BranchName))
        {
            (bool diffSucceeded, Dictionary<string, VcsFileEntry> committedEntries) =
                await GitCommittedDiffCollector.CollectDiffFileEntriesAsync(
                    _processRunner,
                    _config.RepositoryRoot,
                    $"{baseRef}...{task.BranchName.Trim()}",
                    fallbackWorkingDirectory: workDir,
                    cancellationToken,
                    ProcessTimeoutHelper.Resolve(_config.GitCommandTimeoutSeconds)).ConfigureAwait(false);

            if (diffSucceeded)
            {
                foreach ((string relPath, VcsFileEntry entry) in committedEntries)
                {
                    changedPaths.Add(relPath);
                    files[relPath] = entry;
                }
            }
            else
            {
                List<(string RelPath, VcsFileChangeKind Kind, string FullPath)> toHash = [];
                IReadOnlySet<string>? fallbackPaths = await _gitManager.GetTaskChangedPathsAsync(task, cancellationToken).ConfigureAwait(false);
                if (fallbackPaths is not null)
                {
                    foreach (string path in fallbackPaths)
                    {
                        string norm = ScopePathMatcher.NormalizePath(path);
                        if (!string.IsNullOrEmpty(norm))
                        {
                            changedPaths.Add(norm);
                            string fullPath = Path.Combine(workDir, norm.Replace('/', Path.DirectorySeparatorChar));
                            toHash.Add((norm, File.Exists(fullPath) ? VcsFileChangeKind.Modified : VcsFileChangeKind.Deleted, fullPath));
                        }
                    }
                }

                if (toHash.Count > 0)
                {
                    VcsFileEntry[] computed = new VcsFileEntry[toHash.Count];
                    Parallel.For(
                        0,
                        toHash.Count,
                        new ParallelOptions { MaxDegreeOfParallelism = Math.Min(Environment.ProcessorCount, 8), CancellationToken = cancellationToken },
                        i =>
                        {
                            var (relPath, kind, fullPath) = toHash[i];
                            if (File.Exists(fullPath))
                            {
                                FileInfo fi = new(fullPath);
                                computed[i] = new VcsFileEntry
                                {
                                    RelativePath = relPath,
                                    ChangeKind = kind,
                                    Sha256 = TaskGovernanceService.ComputeFileSha256(fullPath),
                                    SizeBytes = fi.Length
                                };
                            }
                            else
                            {
                                computed[i] = new VcsFileEntry
                                {
                                    RelativePath = relPath,
                                    ChangeKind = VcsFileChangeKind.Deleted,
                                    Sha256 = null,
                                    SizeBytes = 0
                                };
                            }
                        });
                    foreach (VcsFileEntry entry in computed)
                    {
                        files[entry.RelativePath] = entry;
                    }
                }
            }
        }

        foreach (string dirty in dirtyFiles)
        {
            if (dirty.Length > 3)
            {
                AddPorcelainPaths(changedPaths, dirty);
            }
        }

        return new VcsCandidateSnapshot
        {
            BaselineId = baseRef ?? string.Empty,
            Fingerprint = treeHash,
            CommitOrRevision = commitHash,
            Files = files,
            ChangedPaths = changedPaths,
            IsClean = isClean,
            DirtyFiles = dirtyFiles
        };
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
            string localPath = Path.Combine(task.WorktreePath, normalized.Replace('/', Path.DirectorySeparatorChar));
            if (File.Exists(localPath))
            {
                return await File.ReadAllBytesAsync(localPath, cancellationToken).ConfigureAwait(false);
            }

            // 任务已绑定有效工作区时，若工作区内文件不存在（例如已被删除），不得回退读取主仓残留副本。
            return null;
        }

        string repoFile = Path.Combine(_config.RepositoryRoot, normalized.Replace('/', Path.DirectorySeparatorChar));
        if (File.Exists(repoFile))
        {
            return await File.ReadAllBytesAsync(repoFile, cancellationToken).ConfigureAwait(false);
        }

        return null;
    }

    public Task<byte[]?> ExportBaselineBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
        => ExportBaselineBytesAsync(task, relativePath, baselineRefOverride: null, cancellationToken);

    public async Task<byte[]?> ExportBaselineBytesAsync(
        TaskItem task,
        string relativePath,
        string? baselineRefOverride,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        string normalized = ScopePathMatcher.NormalizePath(relativePath);
        if (string.IsNullOrEmpty(normalized) || ScopePathMatcher.HasParentTraversalSegment(normalized))
        {
            return null;
        }

        string workDir = !string.IsNullOrWhiteSpace(_config.RepositoryRoot) && Directory.Exists(_config.RepositoryRoot)
            ? _config.RepositoryRoot
            : (!string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath)
                ? task.WorktreePath
                : string.Empty);
        if (string.IsNullOrEmpty(workDir))
        {
            return null;
        }

        string? baseRef = !string.IsNullOrWhiteSpace(baselineRefOverride)
            ? baselineRefOverride.Trim()
            : null;
        if (string.IsNullOrWhiteSpace(baseRef))
        {
            string? localBaseRef = await GitTaskChangedPathsCollector
                .ResolveLocalBaseRefAsync(_processRunner, _config, task.BaseBranchOverride, cancellationToken)
                .ConfigureAwait(false);
            if (!string.IsNullOrWhiteSpace(localBaseRef))
            {
                // 优先解析任务分支/工作区 HEAD 与本地基线分支的真实分叉点（merge-base），
                // 确保上游 main 推进后与 CaptureCandidateAsync 的三点 diff 保持完全一致。
                if (!string.IsNullOrWhiteSpace(task.BranchName))
                {
                    CommandExecutionResult mbRes = await RunGitAsync(
                        ["merge-base", localBaseRef, task.BranchName.Trim()],
                        workDir,
                        cancellationToken).ConfigureAwait(false);
                    if (mbRes.Succeeded && !string.IsNullOrWhiteSpace(mbRes.StandardOutput))
                    {
                        baseRef = mbRes.StandardOutput.Trim();
                    }
                }

                if (string.IsNullOrWhiteSpace(baseRef) &&
                    !string.IsNullOrWhiteSpace(task.WorktreePath) &&
                    Directory.Exists(task.WorktreePath))
                {
                    CommandExecutionResult mbHeadRes = await RunGitAsync(
                        ["merge-base", localBaseRef, "HEAD"],
                        task.WorktreePath,
                        cancellationToken).ConfigureAwait(false);
                    if (mbHeadRes.Succeeded && !string.IsNullOrWhiteSpace(mbHeadRes.StandardOutput))
                    {
                        baseRef = mbHeadRes.StandardOutput.Trim();
                    }
                }
            }

            baseRef ??= !string.IsNullOrWhiteSpace(task.BaselineCommitHash)
                ? task.BaselineCommitHash.Trim()
                : localBaseRef;
        }

        if (string.IsNullOrWhiteSpace(baseRef))
        {
            return null;
        }

        RawCommandExecutionResult showRes = await RunGitRawBytesAsync(
            ["-c", "core.quotepath=false", "show", $"{baseRef}:{normalized}"],
            workDir,
            cancellationToken).ConfigureAwait(false);
        if (!showRes.Succeeded)
        {
            return null;
        }

        return showRes.StandardOutputBytes;
    }

    public Task<VcsApplyResult> ApplyToBaselineAsync(
        TaskItem task,
        VcsCandidateSnapshot? expectedSubmittedCandidate,
        Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
        CancellationToken cancellationToken)
    {
        return ApplyToBaselineAsync(
            task,
            expectedSubmittedCandidate,
            preCommitGuard,
            targetBranchOverride: null,
            cancellationToken);
    }

    public async Task<VcsApplyResult> ApplyToBaselineAsync(
        TaskItem task,
        VcsCandidateSnapshot? expectedSubmittedCandidate,
        Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
        string? targetBranchOverride,
        CancellationToken cancellationToken)
    {
        MergeExecutionResult mergeResult = _gitManager is GitWorkspaceManager concreteManager
            ? await concreteManager.RebaseVerifyAndMergeAsync(
                task,
                expectedSubmittedCandidate?.Fingerprint,
                preCommitGuard,
                targetBranchOverride,
                cancellationToken).ConfigureAwait(false)
            : await _gitManager.RebaseVerifyAndMergeAsync(task, cancellationToken).ConfigureAwait(false);

        return new VcsApplyResult
        {
            Succeeded = mergeResult.Succeeded,
            DeliveredRef = mergeResult.MergedCommitHash,
            TreeOrManifestHash = mergeResult.MergedTreeHash ?? mergeResult.MergedCommitHash,
            BaseHeadHash = mergeResult.BaseHeadHash,
            DeliveredFiles = mergeResult.DeliveredFiles,
            AutoMergedFiles = mergeResult.AutoMergedFiles,
            FailureKind = mergeResult.FailureKind,
            FailureReason = mergeResult.FailureReason,
            OutputLog = mergeResult.OutputLog,
            PushedToRemote = mergeResult.PushedToRemote,
            LocalBaseBranchUpdated = mergeResult.LocalBaseBranchUpdated,
            LocalBaseBranchSyncMessage = mergeResult.LocalBaseBranchSyncMessage
        };
    }

    public async Task<VcsBranchPublishResult> PushBranchAsync(
        TaskItem task,
        string? remoteBranchName,
        bool allowForceWithLease,
        CancellationToken cancellationToken)
    {
        if (_gitManager is not GitWorkspaceManager concreteManager)
        {
            return new VcsBranchPublishResult
            {
                Succeeded = false,
                RemoteBranch = remoteBranchName ?? task.BranchName,
                FailureKind = Enum_MergeFailureKind.WorkspaceInvalid,
                FailureCode = "WORKFLOW_VCS_BRANCH_UNSUPPORTED",
                FailureReason = "[WORKFLOW_VCS_BRANCH_UNSUPPORTED] 当前 Git 管理器不支持远端分支推送。"
            };
        }

        return await concreteManager
            .PushBranchAsync(task, remoteBranchName, allowForceWithLease, cancellationToken)
            .ConfigureAwait(false);
    }

    public async Task<VcsBranchPublishResult> MergeBranchForwardOnlyAsync(
        TaskItem task,
        string targetBranch,
        VcsCandidateSnapshot? expectedSubmittedCandidate,
        Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
        CancellationToken cancellationToken)
    {
        if (!Capabilities.SupportsMultiBranchMerge || _gitManager is not GitWorkspaceManager concreteManager)
        {
            return new VcsBranchPublishResult
            {
                Succeeded = false,
                TargetBranch = targetBranch,
                FailureKind = Enum_MergeFailureKind.WorkspaceInvalid,
                FailureCode = "WORKFLOW_VCS_BRANCH_UNSUPPORTED",
                FailureReason = $"[WORKFLOW_VCS_BRANCH_UNSUPPORTED] 当前 Git 隔离模式（{Capabilities.EffectiveIsolationMode}）不支持多分支前向合入（targetBranch={targetBranch}），请切换为 Git Worktree 隔离模式或改用 push_branch。"
            };
        }

        return await concreteManager
            .MergeBranchForwardOnlyAsync(task, targetBranch, expectedSubmittedCandidate, preCommitGuard, cancellationToken)
            .ConfigureAwait(false);
    }

    public async Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            return true;
        }

        CommandExecutionResult statusRes = await RunGitAsync(["status", "--porcelain"], task.WorktreePath, cancellationToken).ConfigureAwait(false);
        if (!statusRes.Succeeded)
        {
            return false;
        }

        string effectiveStatus = FilterInPlaceStatusIfNeeded(task.Id, statusRes.StandardOutput);
        return string.IsNullOrWhiteSpace(effectiveStatus);
    }

    public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        if (task is null || string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            return Task.FromResult(false);
        }

        if (_gitManager is GitWorkspaceManager concreteManager)
        {
            if (RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot) ||
                concreteManager.IsInPlaceTaskWorkspace(task.Id))
            {
                return Task.FromResult(concreteManager.HasActiveInPlaceLease(task.Id));
            }
        }
        else if (RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot))
        {
            return Task.FromResult(false);
        }

        string gitMarker = Path.Combine(task.WorktreePath, ".git");
        return Task.FromResult(File.Exists(gitMarker) || Directory.Exists(gitMarker));
    }

    public async Task<VcsCheckpointInfo> SaveCheckpointAsync(
        TaskItem task,
        string? label,
        CancellationToken cancellationToken)
    {
        string workDir = RequireActiveGitWorkDir(task);
        var (baselineCommit, headCommit, isolationMode, deltaFiles, _) =
            await CollectGitCheckpointDeltaAsync(task, workDir, cancellationToken).ConfigureAwait(false);

        return await _checkpointStore.SaveAsync(
            task.Id,
            label,
            isolationMode,
            baselineCommit,
            headCommit,
            deltaFiles,
            cancellationToken).ConfigureAwait(false);
    }

    public Task<IReadOnlyList<VcsCheckpointInfo>> ListCheckpointsAsync(
        TaskItem task,
        CancellationToken cancellationToken)
    {
        return _checkpointStore.ListAsync(task.Id, cancellationToken);
    }

    public async Task<VcsCheckpointDiffResult> DiffCheckpointAsync(
        TaskItem task,
        string? fromCheckpointId,
        int maxBytes,
        CancellationToken cancellationToken)
    {
        string workDir = RequireActiveGitWorkDir(task);
        var (baselineCommit, headCommit, _, deltaFiles, _) =
            await CollectGitCheckpointDeltaAsync(task, workDir, cancellationToken).ConfigureAwait(false);

        return await _checkpointStore.BuildDiffAsync(
            task.Id,
            fromCheckpointId,
            maxBytes,
            baselineCommit,
            headCommit,
            deltaFiles,
            (rel, ct) => ExportBaselineBytesAsync(task, rel, baselineCommit, ct),
            (rel, ct) => ExportBytesAsync(task, rel, ct),
            cancellationToken).ConfigureAwait(false);
    }

    public async Task<string> ComputeWorkspaceFingerprintAsync(
        TaskItem task,
        CancellationToken cancellationToken)
    {
        string workDir = RequireActiveGitWorkDir(task);
        var (_, headCommit, _, deltaFiles, _) =
            await CollectGitCheckpointDeltaAsync(task, workDir, cancellationToken).ConfigureAwait(false);
        VcsCheckpointStore.WorkspaceStateSnapshot state = await VcsCheckpointStore
            .ComputeWorkspaceStateAsync(headCommit, deltaFiles, cancellationToken)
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

        // Dry-Run 检查 CAS blob 完整性（零写入）。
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

        string workDir = RequireActiveGitWorkDir(task);
        var (baselineCommit, headCommit, _, currentDelta, inPlaceManifest) =
            await CollectGitCheckpointDeltaAsync(task, workDir, cancellationToken).ConfigureAwait(false);

        // 回滚前人工分叉核验（零写入）：若检测到未受控修改且 Force==false，立即中止并保留全部手工改动。
        VcsCheckpointStore.WorkspaceStateSnapshot currentState = await VcsCheckpointStore
            .ComputeWorkspaceStateAsync(headCommit, currentDelta, cancellationToken)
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

        HashSet<string> protectedUntracked = inPlaceManifest is not null
            ? new HashSet<string>(inPlaceManifest.PreExistingUntracked.Keys, StringComparer.OrdinalIgnoreCase)
            : new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        // Dry-Run 提交可达性预检（零写入）：在执行 git reset --mixed 或任何工作区写盘前，
        // 核验 baselineCommit、检查点记录的基线提交与 cp.GitHeadCommit 均真实可达，避免 cat-file -e 失败静默跳过 reset 留下半回滚状态。
        if (string.IsNullOrWhiteSpace(baselineCommit))
        {
            return new VcsCheckpointRollbackResult
            {
                Succeeded = false,
                CheckpointId = trimmedId,
                ErrorCode = "CHECKPOINT_BASELINE_UNAVAILABLE",
                ErrorMessage = $"[CHECKPOINT_BASELINE_UNAVAILABLE] Git 检查点回滚前 Dry-Run 预检失败：无法解析工单 #{task.Id} 的基线提交（已中止且零写入）。"
            };
        }

        CommandExecutionResult baseCatRes = await RunGitAsync(
            ["cat-file", "-e", $"{baselineCommit}^{{commit}}"],
            workDir,
            cancellationToken).ConfigureAwait(false);
        if (!baseCatRes.Succeeded)
        {
            return new VcsCheckpointRollbackResult
            {
                Succeeded = false,
                CheckpointId = trimmedId,
                ErrorCode = "CHECKPOINT_BASELINE_UNAVAILABLE",
                ErrorMessage = $"[CHECKPOINT_BASELINE_UNAVAILABLE] Git 检查点回滚前 Dry-Run 预检失败：基线提交 '{baselineCommit}' 在当前仓库不可达（已中止且零写入）。"
            };
        }

        if (!string.IsNullOrWhiteSpace(cp.BaselineId) &&
            !string.Equals(cp.BaselineId, baselineCommit, StringComparison.OrdinalIgnoreCase))
        {
            CommandExecutionResult cpBaseCatRes = await RunGitAsync(
                ["cat-file", "-e", $"{cp.BaselineId}^{{commit}}"],
                workDir,
                cancellationToken).ConfigureAwait(false);
            if (!cpBaseCatRes.Succeeded)
            {
                return new VcsCheckpointRollbackResult
                {
                    Succeeded = false,
                    CheckpointId = trimmedId,
                    ErrorCode = "CHECKPOINT_BASELINE_UNAVAILABLE",
                    ErrorMessage = $"[CHECKPOINT_BASELINE_UNAVAILABLE] Git 检查点回滚前 Dry-Run 预检失败：检查点基线提交 '{cp.BaselineId}' 在当前仓库不可达（已中止且零写入）。"
                };
            }
        }

        if (!string.IsNullOrWhiteSpace(cp.GitHeadCommit))
        {
            CommandExecutionResult headCatRes = await RunGitAsync(
                ["cat-file", "-e", $"{cp.GitHeadCommit}^{{commit}}"],
                workDir,
                cancellationToken).ConfigureAwait(false);
            if (!headCatRes.Succeeded)
            {
                return new VcsCheckpointRollbackResult
                {
                    Succeeded = false,
                    CheckpointId = trimmedId,
                    ErrorCode = "CHECKPOINT_BASELINE_UNAVAILABLE",
                    ErrorMessage = $"[CHECKPOINT_BASELINE_UNAVAILABLE] Git 检查点回滚前 Dry-Run 预检失败：检查点目标提交 '{cp.GitHeadCommit}' 在当前仓库不可达（已中止且零写入）。"
                };
            }
        }

        bool resetHeadSucceeded = false;
        string? restoredGitHead = null;
        if (!string.IsNullOrWhiteSpace(cp.GitHeadCommit))
        {
            CommandExecutionResult resetRes = await RunGitAsync(
                ["reset", "--mixed", cp.GitHeadCommit],
                workDir,
                cancellationToken).ConfigureAwait(false);
            if (!resetRes.Succeeded)
            {
                return new VcsCheckpointRollbackResult
                {
                    Succeeded = false,
                    CheckpointId = trimmedId,
                    ErrorCode = "CHECKPOINT_ROLLBACK_FAILED",
                    ErrorMessage = $"[CHECKPOINT_ROLLBACK_FAILED] 执行 git reset --mixed {cp.GitHeadCommit} 失败：{resetRes.CombinedOutput}"
                };
            }

            resetHeadSucceeded = true;
            restoredGitHead = cp.GitHeadCommit;
        }

        HashSet<string> baselinePaths = await ListCommitPathsAsync(workDir, baselineCommit, cancellationToken).ConfigureAwait(false);
        HashSet<string> pathsDifferingBetweenBaseAndCpHead = new(StringComparer.OrdinalIgnoreCase);
        if (resetHeadSucceeded &&
            !string.IsNullOrWhiteSpace(cp.GitHeadCommit) &&
            !string.Equals(baselineCommit, cp.GitHeadCommit, StringComparison.OrdinalIgnoreCase))
        {
            CommandExecutionResult headDiffRes = await RunGitAsync(
                ["-c", "core.quotepath=false", "diff", "--name-only", "-z", baselineCommit, cp.GitHeadCommit],
                workDir,
                cancellationToken).ConfigureAwait(false);
            if (headDiffRes.Succeeded && !string.IsNullOrEmpty(headDiffRes.StandardOutput))
            {
                foreach (string rawPath in headDiffRes.StandardOutput.Split('\0', StringSplitOptions.RemoveEmptyEntries))
                {
                    string norm = ScopePathMatcher.NormalizePath(rawPath, allowTrailingSlash: false);
                    if (!string.IsNullOrEmpty(norm))
                    {
                        pathsDifferingBetweenBaseAndCpHead.Add(norm);
                    }
                }
            }
        }

        List<string> checkoutFromIndexPaths = [];
        List<string> checkoutFromBaseCommitPaths = [];
        List<string> deleteAfterCpPaths = [];

        foreach (string rel in currentDelta.Keys.OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
        {
            if (cp.DeltaFromBaseline.ContainsKey(rel))
            {
                continue;
            }

            if (baselinePaths.Contains(rel))
            {
                if (resetHeadSucceeded && !pathsDifferingBetweenBaseAndCpHead.Contains(rel))
                {
                    checkoutFromIndexPaths.Add(rel);
                }
                else
                {
                    checkoutFromBaseCommitPaths.Add(rel);
                }
            }
            else if (!protectedUntracked.Contains(rel))
            {
                deleteAfterCpPaths.Add(rel);
            }
        }

        List<string> restoredFiles = [];
        List<string> deletedFiles = [];
        List<string> unchangedFiles = [];

        const int chunkSize = 100;
        for (int i = 0; i < checkoutFromIndexPaths.Count; i += chunkSize)
        {
            List<string> chunk = checkoutFromIndexPaths.Skip(i).Take(chunkSize).ToList();
            List<string> args = ["-c", "core.quotepath=false", "checkout", "--"];
            args.AddRange(chunk);
            CommandExecutionResult coRes = await RunGitAsync(args, workDir, cancellationToken).ConfigureAwait(false);
            if (!coRes.Succeeded)
            {
                return new VcsCheckpointRollbackResult
                {
                    Succeeded = false,
                    CheckpointId = trimmedId,
                    RestoredGitHeadCommit = restoredGitHead,
                    ErrorCode = "CHECKPOINT_ROLLBACK_FAILED",
                    ErrorMessage = $"[CHECKPOINT_ROLLBACK_FAILED] 执行 git checkout -- 还原基线文件失败：{coRes.CombinedOutput}"
                };
            }
            restoredFiles.AddRange(chunk);
        }

        for (int i = 0; i < checkoutFromBaseCommitPaths.Count; i += chunkSize)
        {
            List<string> chunk = checkoutFromBaseCommitPaths.Skip(i).Take(chunkSize).ToList();
            List<string> coArgs = ["-c", "core.quotepath=false", "checkout", baselineCommit, "--"];
            coArgs.AddRange(chunk);
            CommandExecutionResult coRes = await RunGitAsync(coArgs, workDir, cancellationToken).ConfigureAwait(false);
            if (!coRes.Succeeded)
            {
                return new VcsCheckpointRollbackResult
                {
                    Succeeded = false,
                    CheckpointId = trimmedId,
                    RestoredGitHeadCommit = restoredGitHead,
                    ErrorCode = "CHECKPOINT_ROLLBACK_FAILED",
                    ErrorMessage = $"[CHECKPOINT_ROLLBACK_FAILED] 从基线 {baselineCommit} 还原文件失败：{coRes.CombinedOutput}"
                };
            }

            List<string> resetPathArgs = ["reset", "HEAD", "--"];
            resetPathArgs.AddRange(chunk);
            await RunGitAsync(resetPathArgs, workDir, cancellationToken).ConfigureAwait(false);
            restoredFiles.AddRange(chunk);
        }

        foreach (string rel in deleteAfterCpPaths)
        {
            string targetPath = ResolveSafeTargetPath(workDir, rel);
            if (File.Exists(targetPath))
            {
                ClearReadOnlyAttribute(targetPath);
                File.Delete(targetPath);
                PruneEmptyParentDirectories(Path.GetDirectoryName(targetPath), workDir);
                deletedFiles.Add(rel);
            }
        }

        foreach (string rel in cp.DeltaFromBaseline.Keys.OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
        {
            if (protectedUntracked.Contains(rel))
            {
                continue;
            }

            VcsCheckpointStore.VcsCheckpointDeltaEntry entry = cp.DeltaFromBaseline[rel];
            string targetPath = ResolveSafeTargetPath(workDir, rel);
            if (entry.ChangeKind == VcsFileChangeKind.Deleted)
            {
                if (File.Exists(targetPath))
                {
                    ClearReadOnlyAttribute(targetPath);
                    File.Delete(targetPath);
                    PruneEmptyParentDirectories(Path.GetDirectoryName(targetPath), workDir);
                    deletedFiles.Add(rel);
                }
                else
                {
                    unchangedFiles.Add(rel);
                }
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
                    RestoredGitHeadCommit = restoredGitHead,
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
            restoredFiles.Add(rel);
        }

        string postFingerprint = cp.Fingerprint;
        string? postGitHead = cp.GitHeadCommit;
        IReadOnlyDictionary<string, string> postTrackedFiles = VcsCheckpointStore.BuildTrackedFilesFromManifest(cp);
        bool hasModifiedProtectedUntracked = protectedUntracked.Count > 0 && currentDelta.Keys.Any(protectedUntracked.Contains);
        if ((!string.IsNullOrWhiteSpace(cp.GitHeadCommit) && !resetHeadSucceeded) || hasModifiedProtectedUntracked)
        {
            var (_, afterHead, _, afterDelta, _) =
                await CollectGitCheckpointDeltaAsync(task, workDir, cancellationToken).ConfigureAwait(false);
            VcsCheckpointStore.WorkspaceStateSnapshot afterState = await VcsCheckpointStore
                .ComputeWorkspaceStateAsync(afterHead, afterDelta, cancellationToken)
                .ConfigureAwait(false);
            postFingerprint = afterState.Fingerprint;
            postGitHead = afterState.GitHeadCommit;
            postTrackedFiles = afterState.Files;
        }

        await _checkpointStore.RecordTrackedStateAfterRollbackAsync(
            task.Id,
            cp.CheckpointId,
            postFingerprint,
            postGitHead,
            postTrackedFiles,
            cancellationToken).ConfigureAwait(false);

        return new VcsCheckpointRollbackResult
        {
            Succeeded = true,
            CheckpointId = trimmedId,
            RestoredGitHeadCommit = restoredGitHead,
            ExpectedWorkspaceFingerprint = divergence.ExpectedFingerprint,
            CurrentWorkspaceFingerprint = postFingerprint,
            DivergedFiles = divergence.DivergedFiles,
            DivergenceBlocked = false,
            RestoredFiles = restoredFiles,
            DeletedFiles = deletedFiles,
            UnchangedFiles = unchangedFiles
        };
    }

    private string RequireActiveGitWorkDir(TaskItem task)
    {
        if (task is null || string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            throw new InvalidOperationException($"[CHECKPOINT_WORKSPACE_INVALID] 工单 #{task?.Id} 尚未绑定有效 Git 工作区。");
        }

        string gitMarker = Path.Combine(task.WorktreePath, ".git");
        if (!File.Exists(gitMarker) && !Directory.Exists(gitMarker))
        {
            throw new InvalidOperationException($"[CHECKPOINT_WORKSPACE_INVALID] 工单 #{task.Id} 工作区 '{task.WorktreePath}' 不是有效的 Git 工作树。");
        }

        return Path.GetFullPath(task.WorktreePath);
    }

    private async Task<(
        string BaselineCommit,
        string HeadCommit,
        Enum_WorkspaceIsolationMode IsolationMode,
        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> DeltaFiles,
        GitInPlaceWorkspaceManager.GitInPlaceManifest? InPlaceManifest)> CollectGitCheckpointDeltaAsync(
        TaskItem task,
        string workDir,
        CancellationToken cancellationToken)
    {
        bool isInPlace = _gitManager is GitWorkspaceManager cm && cm.IsInPlaceTaskWorkspace(task.Id);
        GitInPlaceWorkspaceManager.GitInPlaceManifest? inPlaceManifest = isInPlace && _gitManager is GitWorkspaceManager concrete
            ? concrete.TryLoadInPlaceManifest(task.Id)
            : null;
        Enum_WorkspaceIsolationMode isolationMode = isInPlace
            ? Enum_WorkspaceIsolationMode.InPlaceBackup
            : Enum_WorkspaceIsolationMode.Isolated;

        CommandExecutionResult headRes = await RunGitAsync(["rev-parse", "HEAD"], workDir, cancellationToken).ConfigureAwait(false);
        string headCommit = headRes.Succeeded ? headRes.StandardOutput.Trim() : string.Empty;

        string baselineCommit = await ResolveCheckpointBaselineCommitAsync(task, workDir, headCommit, cancellationToken).ConfigureAwait(false);
        string? dataDirRelPrefix = ResolveDataDirRelativePrefix(workDir);

        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> delta = new(StringComparer.OrdinalIgnoreCase);

        if (!string.IsNullOrWhiteSpace(baselineCommit))
        {
            CommandExecutionResult diffRes = await RunGitAsync(
                ["-c", "core.quotepath=false", "diff", "--name-status", "-z", "--no-renames", baselineCommit],
                workDir,
                cancellationToken).ConfigureAwait(false);
            if (diffRes.Succeeded && !string.IsNullOrEmpty(diffRes.StandardOutput))
            {
                string[] tokens = diffRes.StandardOutput.Split('\0');
                for (int i = 0; i + 1 < tokens.Length; i += 2)
                {
                    string status = tokens[i];
                    string rawPath = tokens[i + 1];
                    if (string.IsNullOrWhiteSpace(status) || string.IsNullOrWhiteSpace(rawPath))
                    {
                        continue;
                    }

                    string norm = ScopePathMatcher.NormalizePath(rawPath, allowTrailingSlash: false);
                    if (string.IsNullOrEmpty(norm) || IsIgnoredInternalGitPath(norm, dataDirRelPrefix))
                    {
                        continue;
                    }

                    string fullPath = ResolveSafeTargetPath(workDir, norm);
                    bool existsOnDisk = File.Exists(fullPath);
                    char code = status[0];

                    if (code == 'D')
                    {
                        if (!existsOnDisk)
                        {
                            delta[norm] = new VcsCheckpointStore.CheckpointCaptureFile(
                                norm,
                                VcsFileChangeKind.Deleted,
                                null,
                                0,
                                0,
                                null);
                        }
                        else
                        {
                            FileInfo fi = new(fullPath);
                            delta[norm] = new VcsCheckpointStore.CheckpointCaptureFile(
                                norm,
                                VcsFileChangeKind.Modified,
                                fullPath,
                                fi.Length,
                                fi.LastWriteTimeUtc.Ticks,
                                null);
                        }
                    }
                    else if (code == 'A')
                    {
                        if (!existsOnDisk)
                        {
                            continue;
                        }

                        FileInfo fi = new(fullPath);
                        delta[norm] = new VcsCheckpointStore.CheckpointCaptureFile(
                            norm,
                            VcsFileChangeKind.Added,
                            fullPath,
                            fi.Length,
                            fi.LastWriteTimeUtc.Ticks,
                            null);
                    }
                    else
                    {
                        if (!existsOnDisk)
                        {
                            delta[norm] = new VcsCheckpointStore.CheckpointCaptureFile(
                                norm,
                                VcsFileChangeKind.Deleted,
                                null,
                                0,
                                0,
                                null);
                        }
                        else
                        {
                            FileInfo fi = new(fullPath);
                            delta[norm] = new VcsCheckpointStore.CheckpointCaptureFile(
                                norm,
                                VcsFileChangeKind.Modified,
                                fullPath,
                                fi.Length,
                                fi.LastWriteTimeUtc.Ticks,
                                null);
                        }
                    }
                }
            }
        }

        CommandExecutionResult untrackedRes = await RunGitAsync(
            ["-c", "core.quotepath=false", "ls-files", "--others", "--exclude-standard", "-z"],
            workDir,
            cancellationToken).ConfigureAwait(false);
        if (untrackedRes.Succeeded && !string.IsNullOrEmpty(untrackedRes.StandardOutput))
        {
            foreach (string rawPath in untrackedRes.StandardOutput.Split('\0', StringSplitOptions.RemoveEmptyEntries))
            {
                string norm = ScopePathMatcher.NormalizePath(rawPath, allowTrailingSlash: false);
                if (string.IsNullOrEmpty(norm) || delta.ContainsKey(norm) || IsIgnoredInternalGitPath(norm, dataDirRelPrefix))
                {
                    continue;
                }

                string fullPath = ResolveSafeTargetPath(workDir, norm);
                if (!File.Exists(fullPath))
                {
                    continue;
                }

                if (inPlaceManifest is not null &&
                    GitInPlaceWorkspaceManager.IsUnchangedPreExistingUntracked(inPlaceManifest, norm, fullPath))
                {
                    continue;
                }

                FileInfo fi = new(fullPath);
                delta[norm] = new VcsCheckpointStore.CheckpointCaptureFile(
                    norm,
                    VcsFileChangeKind.Added,
                    fullPath,
                    fi.Length,
                    fi.LastWriteTimeUtc.Ticks,
                    null);
            }
        }

        return (baselineCommit, headCommit, isolationMode, delta, inPlaceManifest);
    }

    private async Task<string> ResolveCheckpointBaselineCommitAsync(
        TaskItem task,
        string workDir,
        string headCommit,
        CancellationToken cancellationToken)
    {
        string? localBaseRef = await GitTaskChangedPathsCollector
            .ResolveLocalBaseRefAsync(_processRunner, _config, task.BaseBranchOverride, cancellationToken)
            .ConfigureAwait(false);
        if (!string.IsNullOrWhiteSpace(localBaseRef))
        {
            CommandExecutionResult mbRes = await RunGitAsync(
                ["merge-base", localBaseRef, "HEAD"],
                workDir,
                cancellationToken).ConfigureAwait(false);
            if (mbRes.Succeeded && !string.IsNullOrWhiteSpace(mbRes.StandardOutput))
            {
                return mbRes.StandardOutput.Trim();
            }
        }

        if (!string.IsNullOrWhiteSpace(task.BaselineCommitHash))
        {
            string candidate = task.BaselineCommitHash.Trim();
            CommandExecutionResult verify = await RunGitAsync(
                ["cat-file", "-e", $"{candidate}^{{commit}}"],
                workDir,
                cancellationToken).ConfigureAwait(false);
            if (verify.Succeeded)
            {
                return candidate;
            }
        }

        if (!string.IsNullOrWhiteSpace(localBaseRef))
        {
            CommandExecutionResult baseRes = await RunGitAsync(["rev-parse", localBaseRef], workDir, cancellationToken).ConfigureAwait(false);
            if (baseRes.Succeeded && !string.IsNullOrWhiteSpace(baseRes.StandardOutput))
            {
                return baseRes.StandardOutput.Trim();
            }
        }

        return headCommit;
    }

    private async Task<HashSet<string>> ListCommitPathsAsync(
        string workDir,
        string commitRef,
        CancellationToken cancellationToken)
    {
        HashSet<string> paths = new(StringComparer.OrdinalIgnoreCase);
        if (string.IsNullOrWhiteSpace(commitRef))
        {
            return paths;
        }

        CommandExecutionResult treeRes = await RunGitAsync(
            ["-c", "core.quotepath=false", "ls-tree", "-r", "-z", "--name-only", commitRef],
            workDir,
            cancellationToken).ConfigureAwait(false);
        if (treeRes.Succeeded && !string.IsNullOrEmpty(treeRes.StandardOutput))
        {
            foreach (string rawPath in treeRes.StandardOutput.Split('\0', StringSplitOptions.RemoveEmptyEntries))
            {
                string norm = ScopePathMatcher.NormalizePath(rawPath, allowTrailingSlash: false);
                if (!string.IsNullOrEmpty(norm))
                {
                    paths.Add(norm);
                }
            }
        }

        return paths;
    }

    private string? ResolveDataDirRelativePrefix(string workDir)
    {
        string dataDir = Path.GetFullPath(_config.ResolveDataDirectoryPath());
        string fullWork = Path.GetFullPath(workDir).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        string prefix = fullWork + Path.DirectorySeparatorChar;
        StringComparison cmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
        if (!dataDir.StartsWith(prefix, cmp))
        {
            return null;
        }

        string rel = ScopePathMatcher.NormalizePath(Path.GetRelativePath(fullWork, dataDir), allowTrailingSlash: false);
        return string.IsNullOrEmpty(rel) ? null : rel;
    }

    private static bool IsIgnoredInternalGitPath(string normalizedPath, string? dataDirRelPrefix)
    {
        if (string.Equals(normalizedPath, ".git", StringComparison.OrdinalIgnoreCase) ||
            normalizedPath.StartsWith(".git/", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        if (!string.IsNullOrEmpty(dataDirRelPrefix) &&
            (string.Equals(normalizedPath, dataDirRelPrefix, StringComparison.OrdinalIgnoreCase) ||
             normalizedPath.StartsWith(dataDirRelPrefix + "/", StringComparison.OrdinalIgnoreCase)))
        {
            return true;
        }

        return false;
    }

    private static string ResolveSafeTargetPath(string rootDir, string relativePath)
    {
        string normalized = ScopePathMatcher.NormalizeAndValidateScopePattern(relativePath).TrimEnd('/');
        string full = Path.GetFullPath(Path.Combine(rootDir, normalized.Replace('/', Path.DirectorySeparatorChar)));
        string prefix = Path.GetFullPath(rootDir).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar) + Path.DirectorySeparatorChar;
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

    public string FilterInPlacePorcelainStatus(long taskId, string porcelainOutput)
        => FilterInPlaceStatusIfNeeded(taskId, porcelainOutput);

    private string FilterInPlaceStatusIfNeeded(long taskId, string porcelainOutput)
    {
        if (string.IsNullOrWhiteSpace(porcelainOutput))
        {
            return string.Empty;
        }

        if (_gitManager is GitWorkspaceManager concreteManager && concreteManager.IsInPlaceTaskWorkspace(taskId))
        {
            return concreteManager.FilterInPlacePorcelainStatus(taskId, porcelainOutput);
        }

        return porcelainOutput;
    }

    private WorkspaceSizeProbeResult GetEffectiveProbeSync()
    {
        if (TryGetPinnedOrCachedProbe(forceRefresh: false, out WorkspaceSizeProbeResult? cached))
        {
            return cached!;
        }

        WorkspaceSizeProbeResult fresh = SynchronizationContext.Current is not null
            ? Task.Run(() => RepositorySizeProber.ProbeGitRepositoryAsync(_config, _processRunner, CancellationToken.None)).GetAwaiter().GetResult()
            : RepositorySizeProber.ProbeGitRepositoryAsync(_config, _processRunner, CancellationToken.None).GetAwaiter().GetResult();
        UpdateCachedProbe(fresh);
        return fresh;
    }

    private async Task<WorkspaceSizeProbeResult> ProbeAsync(bool forceRefresh, CancellationToken cancellationToken)
    {
        if (TryGetPinnedOrCachedProbe(forceRefresh, out WorkspaceSizeProbeResult? cached))
        {
            return cached!;
        }

        WorkspaceSizeProbeResult fresh = await RepositorySizeProber
            .ProbeGitRepositoryAsync(_config, _processRunner, cancellationToken)
            .ConfigureAwait(false);
        UpdateCachedProbe(fresh);
        return fresh;
    }

    private bool TryGetPinnedOrCachedProbe(bool forceRefresh, out WorkspaceSizeProbeResult? result)
    {
        if (_config.WorkspaceIsolationMode == Enum_WorkspaceIsolationMode.Isolated)
        {
            result = new WorkspaceSizeProbeResult(
                Enum_WorkspaceIsolationMode.Isolated,
                ExceededLimit: false,
                SampledFiles: 0,
                SampledBytes: 0,
                "配置强制使用完整 Git Worktree 隔离模式（WorkspaceIsolationMode=Isolated）。");
            return true;
        }

        if (_config.WorkspaceIsolationMode == Enum_WorkspaceIsolationMode.InPlaceBackup)
        {
            result = new WorkspaceSizeProbeResult(
                Enum_WorkspaceIsolationMode.InPlaceBackup,
                ExceededLimit: false,
                SampledFiles: 0,
                SampledBytes: 0,
                "配置强制使用 Git 原地局部备份模式（WorkspaceIsolationMode=InPlaceBackup）。");
            return true;
        }

        lock (_probeLock)
        {
            if (_gitManager is GitWorkspaceManager concrete && concrete.HasActiveInPlaceHolder(out long holderTaskId))
            {
                result = _cachedProbe?.EffectiveMode == Enum_WorkspaceIsolationMode.InPlaceBackup
                    ? _cachedProbe
                    : new WorkspaceSizeProbeResult(
                        Enum_WorkspaceIsolationMode.InPlaceBackup,
                        ExceededLimit: true,
                        SampledFiles: 0,
                        SampledBytes: 0,
                        $"工单 #{holderTaskId} 正在使用 Git 原地局部备份模式。");
                return true;
            }

            if (!forceRefresh &&
                _cachedProbe is not null &&
                DateTimeOffset.UtcNow - _cachedProbeAtUtc < ProbeCacheTtl)
            {
                result = _cachedProbe;
                return true;
            }
        }

        result = null;
        return false;
    }

    private void UpdateCachedProbe(WorkspaceSizeProbeResult probe)
    {
        lock (_probeLock)
        {
            _cachedProbe = probe;
            _cachedProbeAtUtc = DateTimeOffset.UtcNow;
        }
    }

    private Task<CommandExecutionResult> RunGitAsync(IReadOnlyList<string> args, string workingDir, CancellationToken cancellationToken)
    {
        return _processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            args,
            workingDir,
            ProcessTimeoutHelper.Resolve(_config.GitCommandTimeoutSeconds),
            GitWorkspaceHookGuard.InternalGitExecutionOptions,
            cancellationToken);
    }

    private Task<RawCommandExecutionResult> RunGitRawBytesAsync(IReadOnlyList<string> args, string workingDir, CancellationToken cancellationToken)
    {
        return _processRunner.RunRawBytesAsync(
            GitConsts.GIT_EXECUTABLE,
            args,
            workingDir,
            ProcessTimeoutHelper.Resolve(_config.GitCommandTimeoutSeconds),
            GitWorkspaceHookGuard.InternalGitExecutionOptions,
            cancellationToken);
    }

    private async Task<List<string>> BuildCommitArgsWithIdentityFallbackAsync(
        string worktreePath,
        string commitMessage,
        CancellationToken cancellationToken)
    {
        List<string> args = [];
        CommandExecutionResult nameRes = await RunGitAsync(["config", "--get", "user.name"], worktreePath, cancellationToken).ConfigureAwait(false);
        CommandExecutionResult emailRes = await RunGitAsync(["config", "--get", "user.email"], worktreePath, cancellationToken).ConfigureAwait(false);
        if (!nameRes.Succeeded || string.IsNullOrWhiteSpace(nameRes.StandardOutput))
        {
            args.Add("-c");
            args.Add("user.name=AgentBoard");
        }
        if (!emailRes.Succeeded || string.IsNullOrWhiteSpace(emailRes.StandardOutput))
        {
            args.Add("-c");
            args.Add("user.email=agentboard@local");
        }

        args.Add("commit");
        args.Add("-m");
        args.Add(commitMessage);
        return args;
    }

    private static void ClassifyWorktreeStageAction(
        string worktreePath,
        char indexStatus,
        char worktreeStatus,
        string normalizedPath,
        HashSet<string> pathsToAdd,
        HashSet<string> pathsToStageDeleted)
    {
        if (indexStatus == '?' && worktreeStatus == '?')
        {
            pathsToAdd.Add(normalizedPath);
            return;
        }

        if (worktreeStatus == ' ')
        {
            // 改动已在暂存区中，无需重复 git add。
            return;
        }

        if (worktreeStatus == 'D')
        {
            pathsToStageDeleted.Add(normalizedPath);
            return;
        }

        string fullPath = Path.Combine(worktreePath, normalizedPath.Replace('/', Path.DirectorySeparatorChar));
        if (File.Exists(fullPath) || Directory.Exists(fullPath))
        {
            pathsToAdd.Add(normalizedPath);
        }
        else
        {
            pathsToStageDeleted.Add(normalizedPath);
        }
    }

    private static string FormatAutoCommitMessage(long taskId, string? commitSummary)
    {
        if (string.IsNullOrWhiteSpace(commitSummary))
        {
            return $"chore(task-#{taskId}): auto-commit in-scope workspace changes";
        }

        string firstLine = commitSummary
            .Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries)
            .Select(l => l.Trim())
            .FirstOrDefault(l => !string.IsNullOrWhiteSpace(l)) ?? string.Empty;
        if (string.IsNullOrWhiteSpace(firstLine))
        {
            return $"chore(task-#{taskId}): auto-commit in-scope workspace changes";
        }

        if (firstLine.Length > 140)
        {
            firstLine = firstLine[..140].TrimEnd() + "...";
        }

        string prefix = $"[#{taskId}]";
        return firstLine.StartsWith(prefix, StringComparison.OrdinalIgnoreCase)
            ? firstLine
            : $"{prefix} {firstLine}";
    }

    private static string UnquotePorcelainPath(string raw)
    {
        string trimmed = raw.Trim();
        if (trimmed.Length >= 2 && trimmed[0] == '"' && trimmed[^1] == '"')
        {
            trimmed = trimmed[1..^1].Replace("\\\"", "\"").Replace("\\\\", "\\");
        }
        return trimmed;
    }

    private static void AddPorcelainPaths(HashSet<string> paths, string output)
    {
        foreach (string rawLine in output.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            if (rawLine.Length <= 3)
            {
                continue;
            }

            string payload = rawLine[3..].Trim();
            int renameIdx = payload.IndexOf(" -> ", StringComparison.Ordinal);
            if (renameIdx >= 0)
            {
                string oldPath = ScopePathMatcher.NormalizePath(payload[..renameIdx].Trim('"'));
                string newPath = ScopePathMatcher.NormalizePath(payload[(renameIdx + 4)..].Trim('"'));
                if (!string.IsNullOrEmpty(oldPath)) paths.Add(oldPath);
                if (!string.IsNullOrEmpty(newPath)) paths.Add(newPath);
            }
            else
            {
                string norm = ScopePathMatcher.NormalizePath(payload.Trim('"'));
                if (!string.IsNullOrEmpty(norm)) paths.Add(norm);
            }
        }
    }
}
