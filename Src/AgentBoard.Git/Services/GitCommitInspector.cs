using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

internal sealed class GitCommitInspector
{
    private readonly BoardProjectConfig _config;
    private readonly IProcessRunner _processRunner;

    public GitCommitInspector(BoardProjectConfig config, IProcessRunner processRunner)
    {
        _config = config;
        _processRunner = processRunner;
    }

    public async Task<TaskCommitInspection> InspectAsync(
        TaskItem task,
        int maxCommits,
        bool includeDiffStat,
        CancellationToken cancellationToken)
    {
        int clampedMax = Math.Clamp(maxCommits, 1, 100);
        bool worktreeExists = !string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath);
        List<string> dirtyFiles = [];

        if (worktreeExists && !string.IsNullOrWhiteSpace(task.WorktreePath))
        {
            CommandExecutionResult statusResult = await RunGitAsync(["status", "--porcelain"], task.WorktreePath, cancellationToken).ConfigureAwait(false);
            if (statusResult.Succeeded && !string.IsNullOrWhiteSpace(statusResult.StandardOutput))
            {
                dirtyFiles = statusResult.StandardOutput
                    .Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries)
                    .Select(line => line.TrimEnd())
                    .ToList();
            }
        }

        string baseRef = await ResolveLocalBaseRefAsync(task.BaseBranchOverride, cancellationToken).ConfigureAwait(false);
        bool branchExists = false;
        if (!string.IsNullOrWhiteSpace(task.BranchName))
        {
            CommandExecutionResult verifyBranch = await RunGitAsync(
                ["rev-parse", "--verify", "--quiet", $"refs/heads/{task.BranchName}"],
                _config.RepositoryRoot,
                cancellationToken).ConfigureAwait(false);
            branchExists = verifyBranch.Succeeded && !string.IsNullOrWhiteSpace(verifyBranch.StandardOutput);
        }

        int ahead = 0;
        int behind = 0;
        List<TaskCommitInfo> commits = [];
        string? diffStat = null;
        string? note = null;

        if (branchExists && !string.IsNullOrWhiteSpace(task.BranchName))
        {
            CommandExecutionResult revList = await RunGitAsync(
                ["rev-list", "--left-right", "--count", $"{baseRef}...{task.BranchName}"],
                _config.RepositoryRoot,
                cancellationToken).ConfigureAwait(false);
            if (revList.Succeeded)
            {
                string[] parts = revList.StandardOutput.Trim().Split([' ', '\t'], StringSplitOptions.RemoveEmptyEntries);
                if (parts.Length >= 2)
                {
                    _ = int.TryParse(parts[0], out behind);
                    _ = int.TryParse(parts[1], out ahead);
                }
            }

            commits = await ReadCommitsAsync($"{baseRef}..{task.BranchName}", clampedMax, cancellationToken).ConfigureAwait(false);
            if (includeDiffStat && ahead > 0)
            {
                CommandExecutionResult statRes = await RunGitAsync(
                    ["diff", "--stat", $"{baseRef}...{task.BranchName}"],
                    _config.RepositoryRoot,
                    cancellationToken).ConfigureAwait(false);
                if (statRes.Succeeded)
                {
                    diffStat = statRes.StandardOutput.Trim();
                }
            }
        }
        else if (!string.IsNullOrWhiteSpace(task.MergedCommitHash) || !string.IsNullOrWhiteSpace(task.DeliveredBranchHash))
        {
            string targetHash = !string.IsNullOrWhiteSpace(task.MergedCommitHash)
                ? task.MergedCommitHash!
                : task.DeliveredBranchHash!;
            commits = await ReadCommitsAsync(targetHash, 1, cancellationToken).ConfigureAwait(false);
            if (includeDiffStat)
            {
                CommandExecutionResult showStat = await RunGitAsync(
                    ["show", "--stat", "--format=", targetHash],
                    _config.RepositoryRoot,
                    cancellationToken).ConfigureAwait(false);
                if (showStat.Succeeded)
                {
                    diffStat = showStat.StandardOutput.Trim();
                }
            }
            note = "任务分支已清理，以上为已记录提交的变更摘要。";
        }
        else
        {
            note = "该工单尚未创建任务分支或尚无提交记录。";
        }

        return new TaskCommitInspection
        {
            TaskId = task.Id,
            BranchName = task.BranchName,
            WorktreePath = task.WorktreePath,
            WorktreeExists = worktreeExists,
            BranchExists = branchExists,
            BaseRef = baseRef,
            AheadCount = ahead,
            BehindCount = behind,
            MergedCommitHash = task.MergedCommitHash,
            DeliveredBranchHash = task.DeliveredBranchHash,
            DirtyFiles = dirtyFiles,
            Commits = commits,
            DiffStat = diffStat,
            Note = note
        };
    }

    private async Task<string> ResolveLocalBaseRefAsync(string? baseBranchOverride, CancellationToken cancellationToken)
    {
        string effectiveBaseBranch = string.IsNullOrWhiteSpace(baseBranchOverride)
            ? _config.BaseBranch
            : baseBranchOverride.Trim();
        if (!string.IsNullOrWhiteSpace(_config.RemoteName))
        {
            string remoteRef = $"{_config.RemoteName}/{effectiveBaseBranch}";
            CommandExecutionResult check = await RunGitAsync(["rev-parse", "--verify", "--quiet", remoteRef], _config.RepositoryRoot, cancellationToken).ConfigureAwait(false);
            if (check.Succeeded && !string.IsNullOrWhiteSpace(check.StandardOutput))
            {
                return remoteRef;
            }
        }
        return effectiveBaseBranch;
    }

    private async Task<List<TaskCommitInfo>> ReadCommitsAsync(string rangeOrRef, int limit, CancellationToken cancellationToken)
    {
        List<TaskCommitInfo> commits = [];
        CommandExecutionResult logResult = await RunGitAsync(
            ["log", $"-n{limit}", "--format=%H%x1f%h%x1f%s%x1f%an%x1f%cI", rangeOrRef],
            _config.RepositoryRoot,
            cancellationToken).ConfigureAwait(false);
        if (!logResult.Succeeded || string.IsNullOrWhiteSpace(logResult.StandardOutput))
        {
            return commits;
        }

        foreach (string line in logResult.StandardOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            string[] cols = line.Split('\x1f');
            if (cols.Length < 5)
            {
                continue;
            }

            _ = DateTimeOffset.TryParse(cols[4], out DateTimeOffset committedAt);
            commits.Add(new TaskCommitInfo
            {
                Hash = cols[0],
                ShortHash = cols[1],
                Subject = cols[2],
                Author = cols[3],
                CommittedAtUtc = committedAt
            });
        }
        return commits;
    }

    private Task<CommandExecutionResult> RunGitAsync(IReadOnlyList<string> arguments, string workingDir, CancellationToken cancellationToken)
    {
        return _processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            arguments,
            workingDir,
            ProcessTimeoutHelper.Resolve(_config.GitCommandTimeoutSeconds),
            cancellationToken);
    }
}
