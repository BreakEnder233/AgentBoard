using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// SVN 工作副本的 VCS 中立层提供者：
/// 复用 <see cref="DirectorySnapshotWorkspaceProvider"/> 的快照基线、漂移预检与原子写回校验内核，
/// 并叠加 `svn info` 基线版本号采集、`svn export` 隔离（不可用时自动退回跳过 `.svn/` 的拷贝）、
/// `svn add`/`svn delete` 工作副本登记及可选 `SvnAutoCommit`。
/// </summary>
public sealed partial class SvnWorkspaceProvider : IVcsWorkspaceProvider
{
    private readonly BoardProjectConfig _config;
    private readonly IProcessRunner _processRunner;
    private readonly DirectorySnapshotWorkspaceProvider _snapshotEngine;

    public SvnWorkspaceProvider(BoardProjectConfig config, IProcessRunner processRunner)
    {
        _config = config;
        _processRunner = processRunner;
        _snapshotEngine = new DirectorySnapshotWorkspaceProvider(config, VcsCapabilities.SvnDefault);
    }

    public VcsCapabilities Capabilities => VcsCapabilities.SvnDefault;

    public async Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken)
    {
        string? svnRev = await TryGetSvnRevisionAsync(cancellationToken).ConfigureAwait(false);
        string? dirId = await _snapshotEngine.GetBaselineIdAsync(refreshRemote, cancellationToken).ConfigureAwait(false);
        return string.IsNullOrWhiteSpace(svnRev)
            ? (dirId ?? "svn-local")
            : $"r{svnRev}:{dirId ?? "snap"}";
    }

    public async Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
    {
        string? svnRev = await TryGetSvnRevisionAsync(cancellationToken).ConfigureAwait(false);
        bool trySvnExport = task.AllowedScopes.Count == 0;

        if (trySvnExport)
        {
            string isolatedPath = _snapshotEngine.GetIsolatedWorkspacePath(task.Id);
            if (Directory.Exists(isolatedPath))
            {
                try { Directory.Delete(isolatedPath, recursive: true); } catch { }
            }

            CommandExecutionResult exportRes = await _processRunner.RunAsync(
                GitConsts.SVN_EXECUTABLE,
                ["export", "--force", _config.RepositoryRoot, isolatedPath],
                _config.RepositoryRoot,
                TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
                cancellationToken).ConfigureAwait(false);

            if (exportRes.Succeeded && Directory.Exists(isolatedPath))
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
        }

        VcsWorkspaceLease fallbackLease = await _snapshotEngine.IsolateAsync(task, cancellationToken).ConfigureAwait(false);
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

    public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
        => _snapshotEngine.ReleaseIsolationAsync(task, deleteBranch, cancellationToken);

    public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
        => _snapshotEngine.ListChangedPathsAsync(task, cancellationToken);

    public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
        => _snapshotEngine.CaptureCandidateAsync(task, cancellationToken);

    public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
        => _snapshotEngine.ExportBytesAsync(task, relativePath, cancellationToken);

    public Task HydrateExpandedScopesAsync(TaskItem task, IReadOnlyList<string> addedPaths, CancellationToken cancellationToken)
        => _snapshotEngine.HydrateExpandedScopesAsync(task, addedPaths, cancellationToken);

    public async Task<VcsApplyResult> ApplyToBaselineAsync(
        TaskItem task,
        VcsCandidateSnapshot? expectedSubmittedCandidate,
        Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
        CancellationToken cancellationToken)
    {
        VcsApplyResult applyResult = await _snapshotEngine.ApplyToBaselineAsync(
            task,
            expectedSubmittedCandidate,
            preCommitGuard,
            cancellationToken).ConfigureAwait(false);

        if (!applyResult.Succeeded)
        {
            return applyResult;
        }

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
            List<string> commitArgs = ["commit", "-m", $"AgentBoard task #{task.Id}: {task.Title}", .. targets];
            CommandExecutionResult? commitRes = await RunSvnSafeAsync(commitArgs, cancellationToken).ConfigureAwait(false);
            if (commitRes is null || !commitRes.Succeeded)
            {
                return new VcsApplyResult
                {
                    Succeeded = false,
                    FailureKind = Core.Enums.Enum_MergeFailureKind.InternalError,
                    FailureReason = $"文件已写回本地 SVN 工作副本，但 svn commit 失败：{commitRes?.CombinedOutput ?? "找不到 svn 命令"}",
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

    public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken)
        => _snapshotEngine.VerifyCleanAsync(task, cancellationToken);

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

    private async Task<CommandExecutionResult?> RunSvnSafeAsync(IReadOnlyList<string> args, CancellationToken cancellationToken)
    {
        try
        {
            return await _processRunner.RunAsync(
                GitConsts.SVN_EXECUTABLE,
                args,
                _config.RepositoryRoot,
                TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
                cancellationToken).ConfigureAwait(false);
        }
        catch
        {
            return null;
        }
    }

    [GeneratedRegex(@"^(?:Revision|版本):\s*(?<rev>\d+)", RegexOptions.Multiline | RegexOptions.IgnoreCase)]
    private static partial Regex RevisionRegex();
}
