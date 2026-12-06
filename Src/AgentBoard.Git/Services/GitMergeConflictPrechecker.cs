using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 使用 git merge-tree --write-tree 在内存中执行毫秒级无损三方合并冲突预检，
/// 不修改任何工作区或暂存区文件，用于提前拦截注定冲突的完整预设测试。
/// </summary>
public static partial class GitMergeConflictPrechecker
{
    private const int GIT_MERGE_TREE_CONFLICT_EXIT_CODE = 1;
    private const int MAX_REPORTED_CONFLICT_FILES = 20;

    [GeneratedRegex("^[0-9a-fA-F]{40,64}$", RegexOptions.Compiled)]
    private static partial Regex HexObjectHashRegex();

    [GeneratedRegex(@"CONFLICT\s*\([^)]+\):.*?\bin\s+(.+)$", RegexOptions.Compiled | RegexOptions.IgnoreCase)]
    private static partial Regex ConflictInPathRegex();

    public static async Task<MergeConflictPrecheckResult> CheckAsync(
        IProcessRunner processRunner,
        BoardProjectConfig config,
        string workingDirectory,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(processRunner);
        ArgumentNullException.ThrowIfNull(config);

        if (string.IsNullOrWhiteSpace(workingDirectory) || !Directory.Exists(workingDirectory))
        {
            return MergeConflictPrecheckResult.NoConflict();
        }

        string? baseRef = await GitTaskChangedPathsCollector
            .ResolveLocalBaseRefAsync(processRunner, config, cancellationToken)
            .ConfigureAwait(false);
        if (string.IsNullOrWhiteSpace(baseRef))
        {
            return MergeConflictPrecheckResult.NoConflict();
        }

        CommandExecutionResult headCheck = await processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["rev-parse", "--verify", "--quiet", "HEAD"],
            workingDirectory,
            TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
            cancellationToken).ConfigureAwait(false);
        if (!headCheck.Succeeded)
        {
            return MergeConflictPrecheckResult.NoConflict(baseRef);
        }

        CommandExecutionResult mergeTreeResult = await processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["-c", "core.quotepath=false", "merge-tree", "--write-tree", "--name-only", baseRef, "HEAD"],
            workingDirectory,
            TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
            cancellationToken).ConfigureAwait(false);

        if (mergeTreeResult.Succeeded)
        {
            return MergeConflictPrecheckResult.NoConflict(baseRef);
        }

        if (mergeTreeResult.ExitCode != GIT_MERGE_TREE_CONFLICT_EXIT_CODE)
        {
            return MergeConflictPrecheckResult.NoConflict(baseRef);
        }

        (bool isConfirmedConflict, List<string> conflictingFiles) = ParseConflictOutput(mergeTreeResult.StandardOutput);
        if (!isConfirmedConflict)
        {
            return MergeConflictPrecheckResult.NoConflict(baseRef);
        }

        string filePreview = conflictingFiles.Count > 0
            ? string.Join("、", conflictingFiles.Take(MAX_REPORTED_CONFLICT_FILES))
            : "（未解析出具体文件路径，请执行 git rebase 查看详情）";
        string summary = $"检测到当前分支与基线 {baseRef} 存在合并冲突（{conflictingFiles.Count} 个文件：{filePreview}），已拦截本次完整测试以避免无效占用测试槽位。";

        return new MergeConflictPrecheckResult
        {
            HasConflicts = true,
            BaseRef = baseRef,
            ConflictingFiles = conflictingFiles,
            Summary = summary
        };
    }

    public static (bool IsConfirmedConflict, List<string> ConflictingFiles) ParseConflictOutput(string? stdout)
    {
        if (string.IsNullOrWhiteSpace(stdout))
        {
            return (false, []);
        }

        string[] lines = stdout.Replace("\r\n", "\n", StringComparison.Ordinal).Split('\n');
        bool hasLeadingTreeHash = lines.Length > 0 && HexObjectHashRegex().IsMatch(lines[0].Trim());
        bool hasConflictMarker = stdout.Contains("CONFLICT (", StringComparison.OrdinalIgnoreCase);

        if (!hasLeadingTreeHash && !hasConflictMarker)
        {
            return (false, []);
        }

        HashSet<string> unique = new(StringComparer.OrdinalIgnoreCase);
        List<string> ordered = [];

        if (hasLeadingTreeHash)
        {
            for (int i = 1; i < lines.Length; i++)
            {
                string trimmed = lines[i].Trim();
                if (string.IsNullOrEmpty(trimmed))
                {
                    break;
                }

                string normalized = MergeQueueBypassPolicy.NormalizePath(trimmed.Trim('"'));
                if (!string.IsNullOrEmpty(normalized) && unique.Add(normalized))
                {
                    ordered.Add(normalized);
                }
            }
        }

        foreach (string line in lines)
        {
            Match match = ConflictInPathRegex().Match(line.Trim());
            if (!match.Success)
            {
                continue;
            }

            string normalized = MergeQueueBypassPolicy.NormalizePath(match.Groups[1].Value.Trim().Trim('"'));
            if (!string.IsNullOrEmpty(normalized) && unique.Add(normalized))
            {
                ordered.Add(normalized);
            }
        }

        return (true, ordered);
    }
}
