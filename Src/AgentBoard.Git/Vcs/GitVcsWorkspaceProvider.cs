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

    public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
    {
        if (_gitManager is GitWorkspaceManager concreteManager &&
            (concreteManager.IsInPlaceTaskWorkspace(task.Id) ||
             RepositorySizeProber.IsSameOrAncestorPath(task.WorktreePath, _config.RepositoryRoot)))
        {
            return concreteManager.RemoveTaskWorktreeAsync(
                task.Id,
                task.BranchName,
                task.WorktreePath,
                deleteBranch,
                treatAsDelivered: task.Status == Enum_TaskStatus.Done,
                cancellationToken);
        }

        return _gitManager.RemoveTaskWorktreeAsync(task.Id, task.BranchName, task.WorktreePath, deleteBranch, cancellationToken);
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

        CommandExecutionResult showRes = await RunGitAsync(
            ["-c", "core.quotepath=false", "show", $"{baseRef}:{normalized}"],
            workDir,
            cancellationToken).ConfigureAwait(false);
        if (!showRes.Succeeded)
        {
            return null;
        }

        return Encoding.UTF8.GetBytes(showRes.StandardOutput);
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
            cancellationToken);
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
