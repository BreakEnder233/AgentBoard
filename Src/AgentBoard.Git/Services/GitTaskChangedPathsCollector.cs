using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 只读采集工单分支相对基线分支（及本地 Worktree 未提交改动）的归一化文件路径集合，
/// 供合并队列不相交路径绕行策略判定。
/// </summary>
public static class GitTaskChangedPathsCollector
{
    public static async Task<IReadOnlySet<string>?> CollectAsync(
        IProcessRunner processRunner,
        BoardProjectConfig config,
        TaskItem task,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(processRunner);
        ArgumentNullException.ThrowIfNull(config);
        ArgumentNullException.ThrowIfNull(task);

        if (string.IsNullOrWhiteSpace(task.BranchName) || string.IsNullOrWhiteSpace(config.RepositoryRoot))
        {
            return null;
        }

        string? baseRef = await ResolveLocalBaseRefAsync(processRunner, config, task.BaseBranchOverride, cancellationToken).ConfigureAwait(false);
        if (string.IsNullOrWhiteSpace(baseRef))
        {
            return null;
        }

        TimeSpan gitTimeout = ProcessTimeoutHelper.Resolve(config.GitCommandTimeoutSeconds);
        CommandExecutionResult diffResult = await processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["-c", "core.quotepath=false", "diff", "--name-only", $"{baseRef}...{task.BranchName.Trim()}"],
            config.RepositoryRoot,
            gitTimeout,
            cancellationToken).ConfigureAwait(false);
        if (!diffResult.Succeeded)
        {
            return null;
        }

        HashSet<string> paths = new(StringComparer.OrdinalIgnoreCase);
        AddLines(paths, diffResult.StandardOutput);

        if (!string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath))
        {
            CommandExecutionResult statusResult = await processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["-c", "core.quotepath=false", "status", "--porcelain"],
                task.WorktreePath,
                gitTimeout,
                cancellationToken).ConfigureAwait(false);
            if (statusResult.Succeeded && !string.IsNullOrWhiteSpace(statusResult.StandardOutput))
            {
                AddPorcelainPaths(paths, statusResult.StandardOutput);
            }
        }

        return paths;
    }

    public static Task<string?> ResolveLocalBaseRefAsync(
        IProcessRunner processRunner,
        BoardProjectConfig config,
        CancellationToken cancellationToken)
    {
        return ResolveLocalBaseRefAsync(processRunner, config, branchOverride: null, cancellationToken);
    }

    public static async Task<string?> ResolveLocalBaseRefAsync(
        IProcessRunner processRunner,
        BoardProjectConfig config,
        string? branchOverride,
        CancellationToken cancellationToken)
    {
        string targetBranch = string.IsNullOrWhiteSpace(branchOverride) ? config.BaseBranch : branchOverride.Trim();
        TimeSpan gitTimeout = ProcessTimeoutHelper.Resolve(config.GitCommandTimeoutSeconds);
        if (!string.IsNullOrWhiteSpace(config.RemoteName))
        {
            string remoteRef = $"refs/remotes/{config.RemoteName}/{targetBranch}";
            CommandExecutionResult remoteCheck = await processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["show-ref", "--verify", "--quiet", remoteRef],
                config.RepositoryRoot,
                gitTimeout,
                cancellationToken).ConfigureAwait(false);
            if (remoteCheck.Succeeded)
            {
                return $"{config.RemoteName}/{targetBranch}";
            }
        }

        string localRef = $"refs/heads/{targetBranch}";
        CommandExecutionResult localCheck = await processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["show-ref", "--verify", "--quiet", localRef],
            config.RepositoryRoot,
            gitTimeout,
            cancellationToken).ConfigureAwait(false);
        return localCheck.Succeeded ? targetBranch : null;
    }

    private static void AddLines(HashSet<string> paths, string output)
    {
        if (string.IsNullOrWhiteSpace(output))
        {
            return;
        }

        foreach (string raw in output.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries))
        {
            string normalized = MergeQueueBypassPolicy.NormalizePath(raw.Trim('"'));
            if (!string.IsNullOrEmpty(normalized))
            {
                paths.Add(normalized);
            }
        }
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
                string oldPath = MergeQueueBypassPolicy.NormalizePath(payload[..renameIdx].Trim('"'));
                string newPath = MergeQueueBypassPolicy.NormalizePath(payload[(renameIdx + 4)..].Trim('"'));
                if (!string.IsNullOrEmpty(oldPath)) paths.Add(oldPath);
                if (!string.IsNullOrEmpty(newPath)) paths.Add(newPath);
            }
            else
            {
                string normalized = MergeQueueBypassPolicy.NormalizePath(payload.Trim('"'));
                if (!string.IsNullOrEmpty(normalized)) paths.Add(normalized);
            }
        }
    }
}
