using System.Globalization;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 复用工作树专用 Git 命令行与路径解析共享辅助。
/// </summary>
internal static class WorktreeGitCommandHelper
{
    public static string NormalizePath(string path)
    {
        return Path.GetFullPath(path).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
    }

    public static bool TryParsePoolSlotIndex(string folderName, out int index)
    {
        index = -1;
        if (!folderName.StartsWith(WorktreePoolConsts.POOL_FOLDER_PREFIX, StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        string suffix = folderName[WorktreePoolConsts.POOL_FOLDER_PREFIX.Length..];
        return int.TryParse(suffix, NumberStyles.None, CultureInfo.InvariantCulture, out index) && index >= 0;
    }

    public static bool IsPoolSlotPath(string worktreeRoot, string candidatePath)
    {
        string? parent = Path.GetDirectoryName(NormalizePath(candidatePath));
        if (string.IsNullOrWhiteSpace(parent) ||
            !string.Equals(NormalizePath(parent), NormalizePath(worktreeRoot), StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        return TryParsePoolSlotIndex(Path.GetFileName(candidatePath), out _);
    }

    public static async Task<bool> IsValidGitWorktreeAsync(
        IProcessRunner processRunner,
        string worktreePath,
        CancellationToken cancellationToken,
        TimeSpan? timeout = null)
    {
        string gitFile = Path.Combine(worktreePath, WorktreePoolConsts.GIT_FILE_NAME);
        if (!File.Exists(gitFile))
        {
            return false;
        }

        CommandExecutionResult res = await RunGitAsync(
            processRunner,
            ["rev-parse", "--is-inside-work-tree"],
            worktreePath,
            cancellationToken,
            timeout).ConfigureAwait(false);
        return res.Succeeded && string.Equals(res.StandardOutput.Trim(), "true", StringComparison.OrdinalIgnoreCase);
    }

    public static async Task<Dictionary<string, string?>> LoadRegisteredWorktreeBranchesAsync(
        IProcessRunner processRunner,
        string repositoryRoot,
        CancellationToken cancellationToken,
        TimeSpan? timeout = null)
    {
        Dictionary<string, string?> branchByPath = new(StringComparer.OrdinalIgnoreCase);
        CommandExecutionResult listRes = await RunGitAsync(
            processRunner,
            ["worktree", "list", "--porcelain"],
            repositoryRoot,
            cancellationToken,
            timeout).ConfigureAwait(false);
        if (!listRes.Succeeded)
        {
            return branchByPath;
        }

        string? currentPath = null;
        foreach (string rawLine in listRes.StandardOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            if (rawLine.StartsWith("worktree ", StringComparison.Ordinal))
            {
                currentPath = NormalizePath(rawLine["worktree ".Length..].Trim());
                branchByPath.TryAdd(currentPath, null);
            }
            else if (currentPath is not null && rawLine.StartsWith("branch ", StringComparison.Ordinal))
            {
                string branchRef = rawLine["branch ".Length..].Trim();
                const string prefix = "refs/heads/";
                branchByPath[currentPath] = branchRef.StartsWith(prefix, StringComparison.Ordinal)
                    ? branchRef[prefix.Length..]
                    : branchRef;
            }
        }

        return branchByPath;
    }

    public static async Task AbortPendingGitOperationsAsync(
        IProcessRunner processRunner,
        string worktreePath,
        CancellationToken cancellationToken,
        TimeSpan? timeout = null)
    {
        await RunGitAsync(processRunner, ["rebase", "--abort"], worktreePath, cancellationToken, timeout).ConfigureAwait(false);
        await RunGitAsync(processRunner, ["merge", "--abort"], worktreePath, cancellationToken, timeout).ConfigureAwait(false);
    }

    public static async Task<string?> TryGetHeadHashAsync(
        IProcessRunner processRunner,
        string worktreePath,
        CancellationToken cancellationToken,
        TimeSpan? timeout = null)
    {
        CommandExecutionResult res = await RunGitAsync(
            processRunner,
            ["rev-parse", WorktreePoolConsts.DETACHED_HEAD_MARKER],
            worktreePath,
            cancellationToken,
            timeout).ConfigureAwait(false);
        return res.Succeeded && !string.IsNullOrWhiteSpace(res.StandardOutput)
            ? res.StandardOutput.Trim()
            : null;
    }

    public static async Task<string> GetCurrentBranchNameAsync(
        IProcessRunner processRunner,
        string repoDir,
        CancellationToken cancellationToken,
        TimeSpan? timeout = null)
    {
        CommandExecutionResult result = await RunGitAsync(
            processRunner,
            ["rev-parse", "--abbrev-ref", WorktreePoolConsts.DETACHED_HEAD_MARKER],
            repoDir,
            cancellationToken,
            timeout).ConfigureAwait(false);
        return result.Succeeded ? result.StandardOutput.Trim() : string.Empty;
    }

    public static async Task RemoveWorktreePathUnsafeAsync(
        IProcessRunner processRunner,
        string repositoryRoot,
        string targetPath,
        CancellationToken cancellationToken,
        TimeSpan? timeout = null)
    {
        CommandExecutionResult removeResult = await RunGitAsync(
            processRunner,
            ["worktree", "remove", "--force", targetPath],
            repositoryRoot,
            cancellationToken,
            timeout).ConfigureAwait(false);

        if (!removeResult.Succeeded && Directory.Exists(targetPath))
        {
            TryDeleteDirectory(targetPath);
        }
    }

    public static async Task RequireGitAsync(
        IProcessRunner processRunner,
        IReadOnlyList<string> arguments,
        string workingDir,
        CancellationToken cancellationToken,
        TimeSpan? timeout = null)
    {
        CommandExecutionResult result = await RunGitAsync(processRunner, arguments, workingDir, cancellationToken, timeout).ConfigureAwait(false);
        if (!result.Succeeded)
        {
            throw new InvalidOperationException($"Git 命令执行失败（git {string.Join(' ', arguments)}）：{result.CombinedOutput}");
        }
    }

    public static Task<CommandExecutionResult> RunGitAsync(
        IProcessRunner processRunner,
        IReadOnlyList<string> arguments,
        string workingDir,
        CancellationToken cancellationToken,
        TimeSpan? timeout = null)
    {
        return processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            arguments,
            workingDir,
            timeout ?? Timeout.InfiniteTimeSpan,
            GitWorkspaceHookGuard.InternalGitExecutionOptions,
            cancellationToken);
    }

    private static void TryDeleteDirectory(string path)
    {
        try
        {
            Directory.Delete(path, recursive: true);
        }
        catch
        {
            // Windows 文件句柄未释放时忽略，由后续 git worktree prune 清理引用。
        }
    }
}
