using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Vcs;

namespace AgentBoard.Git.Services;

/// <summary>
/// Git 工作区原生钩子护栏管理器：
/// 通过 `extensions.worktreeConfig=true` + `git config --worktree core.hooksPath`
/// 为工单 Worktree 与 InPlaceBackup 挂载跨平台轻量 POSIX `sh` 钩子：
/// - `pre-push`：非 <see cref="INTERNAL_GIT_OP_ENV_VAR"/>=1 时拦截直推保护分支；
/// - `pre-merge-commit`：非 <see cref="INTERNAL_GIT_OP_ENV_VAR"/>=1 时拦截任务分支手工 merge；
/// - `pre-commit`（仅 InPlaceBackup）：阻断暂存区包含既有受保护未跟踪文件。
/// </summary>
public static class GitWorkspaceHookGuard
{
    public const string INTERNAL_GIT_OP_ENV_VAR = "AGENTBOARD_INTERNAL_GIT_OP";

    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);

    private static readonly string[] DefaultProtectedBranches = ["main", "master", "dev", "develop"];

    public static ProcessExecutionOptions InternalGitExecutionOptions { get; } = new()
    {
        EnvironmentVariables = new Dictionary<string, string>(StringComparer.Ordinal)
        {
            [INTERNAL_GIT_OP_ENV_VAR] = "1"
        }
    };

    public sealed record InPlaceHookBackupState(
        bool Installed,
        bool HadOriginalWorktreeHooksPath,
        string? OriginalWorktreeHooksPath,
        string? HookDirectory);

    public static string GetWorktreeHookDirectory(BoardProjectConfig config, long taskId)
    {
        return Path.Combine(config.ResolveDataDirectoryPath(), "git-hooks", $"task-{taskId}");
    }

    public static string GetInPlaceHookDirectory(BoardProjectConfig config, long taskId)
    {
        return Path.Combine(config.ResolveDataDirectoryPath(), "vcs-snapshots", $"git-task-{taskId}", "git-hooks");
    }

    public static async Task<string?> InstallForWorktreeAsync(
        IProcessRunner processRunner,
        BoardProjectConfig config,
        string worktreePath,
        long taskId,
        string? baseBranchOverride,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(worktreePath) || !Directory.Exists(worktreePath))
        {
            return null;
        }

        if (!config.EnableWorkspaceGitHookGuards)
        {
            await RemoveFromWorktreeAsync(processRunner, config, worktreePath, taskId, cancellationToken).ConfigureAwait(false);
            return null;
        }

        if (!HasGitMarker(worktreePath))
        {
            return null;
        }

        TimeSpan timeout = ProcessTimeoutHelper.Resolve(config.GitCommandTimeoutSeconds);
        bool enabled = await EnsureWorktreeConfigEnabledAsync(processRunner, config.RepositoryRoot, timeout, cancellationToken).ConfigureAwait(false);
        if (!enabled)
        {
            return null;
        }

        string hookDir = GetWorktreeHookDirectory(config, taskId);
        Directory.CreateDirectory(hookDir);

        WriteProtectedBranchesFile(hookDir, config, baseBranchOverride);
        WriteHookScript(Path.Combine(hookDir, "pre-push"), BuildPrePushHookScript());
        WriteHookScript(Path.Combine(hookDir, "pre-merge-commit"), BuildPreMergeCommitHookScript());

        // Worktree 模式不需要 InPlaceBackup 的 pre-commit 保护文件拦截，清理复用残留。
        DeleteFileSafe(Path.Combine(hookDir, "pre-commit"));
        DeleteFileSafe(Path.Combine(hookDir, "protected-untracked.txt"));

        string gitHooksPathValue = ToGitPath(hookDir);
        CommandExecutionResult setRes = await RunInternalGitAsync(
            processRunner,
            ["config", "--worktree", "core.hooksPath", gitHooksPathValue],
            worktreePath,
            timeout,
            cancellationToken).ConfigureAwait(false);
        if (!setRes.Succeeded)
        {
            CleanDirectorySafe(hookDir, config.RepositoryRoot);
            return null;
        }

        return hookDir;
    }

    public static async Task RemoveFromWorktreeAsync(
        IProcessRunner processRunner,
        BoardProjectConfig config,
        string? worktreePath,
        long taskId,
        CancellationToken cancellationToken)
    {
        TimeSpan timeout = ProcessTimeoutHelper.Resolve(config.GitCommandTimeoutSeconds);
        if (!string.IsNullOrWhiteSpace(worktreePath) &&
            Directory.Exists(worktreePath) &&
            HasGitMarker(worktreePath))
        {
            try
            {
                await RunInternalGitAsync(
                    processRunner,
                    ["config", "--worktree", "--unset", "core.hooksPath"],
                    worktreePath,
                    timeout,
                    cancellationToken).ConfigureAwait(false);
            }
            catch
            {
                // 释放阶段卸载钩子失败不阻塞槽位归还。
            }
        }

        string hookDir = GetWorktreeHookDirectory(config, taskId);
        CleanDirectorySafe(hookDir, config.RepositoryRoot);
    }

    public static async Task<InPlaceHookBackupState> InstallForInPlaceAsync(
        IProcessRunner processRunner,
        BoardProjectConfig config,
        string repoRoot,
        long taskId,
        string? baseBranchOverride,
        IEnumerable<string>? protectedUntrackedFiles,
        CancellationToken cancellationToken)
    {
        if (!config.EnableWorkspaceGitHookGuards ||
            string.IsNullOrWhiteSpace(repoRoot) ||
            !Directory.Exists(repoRoot) ||
            !HasGitMarker(repoRoot))
        {
            return new InPlaceHookBackupState(false, false, null, null);
        }

        TimeSpan timeout = ProcessTimeoutHelper.Resolve(config.GitCommandTimeoutSeconds);
        bool enabled = await EnsureWorktreeConfigEnabledAsync(processRunner, repoRoot, timeout, cancellationToken).ConfigureAwait(false);
        if (!enabled)
        {
            return new InPlaceHookBackupState(false, false, null, null);
        }

        CommandExecutionResult prevRes = await RunInternalGitAsync(
            processRunner,
            ["config", "--worktree", "--get", "core.hooksPath"],
            repoRoot,
            timeout,
            cancellationToken).ConfigureAwait(false);
        bool hadOriginal = prevRes.Succeeded && !string.IsNullOrWhiteSpace(prevRes.StandardOutput);
        string? originalValue = hadOriginal ? prevRes.StandardOutput.Trim() : null;

        string hookDir = GetInPlaceHookDirectory(config, taskId);
        Directory.CreateDirectory(hookDir);

        WriteProtectedBranchesFile(hookDir, config, baseBranchOverride);
        WriteHookScript(Path.Combine(hookDir, "pre-push"), BuildPrePushHookScript());
        WriteHookScript(Path.Combine(hookDir, "pre-merge-commit"), BuildPreMergeCommitHookScript());
        WriteProtectedUntrackedFile(hookDir, protectedUntrackedFiles);
        WriteHookScript(Path.Combine(hookDir, "pre-commit"), BuildInPlacePreCommitHookScript());

        string gitHooksPathValue = ToGitPath(hookDir);
        CommandExecutionResult setRes = await RunInternalGitAsync(
            processRunner,
            ["config", "--worktree", "core.hooksPath", gitHooksPathValue],
            repoRoot,
            timeout,
            cancellationToken).ConfigureAwait(false);
        if (!setRes.Succeeded)
        {
            CleanDirectorySafe(hookDir, repoRoot);
            return new InPlaceHookBackupState(false, hadOriginal, originalValue, null);
        }

        return new InPlaceHookBackupState(true, hadOriginal, originalValue, hookDir);
    }

    public static async Task RestoreInPlaceAsync(
        IProcessRunner processRunner,
        BoardProjectConfig config,
        string repoRoot,
        bool hadOriginalWorktreeHooksPath,
        string? originalWorktreeHooksPath,
        string? hookDirectory,
        CancellationToken cancellationToken)
    {
        TimeSpan timeout = ProcessTimeoutHelper.Resolve(config.GitCommandTimeoutSeconds);
        if (!string.IsNullOrWhiteSpace(repoRoot) && Directory.Exists(repoRoot) && HasGitMarker(repoRoot))
        {
            try
            {
                if (hadOriginalWorktreeHooksPath && !string.IsNullOrWhiteSpace(originalWorktreeHooksPath))
                {
                    await RunInternalGitAsync(
                        processRunner,
                        ["config", "--worktree", "core.hooksPath", originalWorktreeHooksPath],
                        repoRoot,
                        timeout,
                        cancellationToken).ConfigureAwait(false);
                }
                else
                {
                    await RunInternalGitAsync(
                        processRunner,
                        ["config", "--worktree", "--unset", "core.hooksPath"],
                        repoRoot,
                        timeout,
                        cancellationToken).ConfigureAwait(false);
                }
            }
            catch
            {
                // 回滚/释放阶段尽力还原 core.hooksPath。
            }
        }

        if (!string.IsNullOrWhiteSpace(hookDirectory))
        {
            CleanDirectorySafe(hookDirectory, repoRoot);
        }
    }

    private static async Task<bool> EnsureWorktreeConfigEnabledAsync(
        IProcessRunner processRunner,
        string repoRoot,
        TimeSpan timeout,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(repoRoot) || !Directory.Exists(repoRoot))
        {
            return false;
        }

        CommandExecutionResult versionRes = await RunInternalGitAsync(
            processRunner,
            ["config", "--local", "--get", "core.repositoryformatversion"],
            repoRoot,
            timeout,
            cancellationToken).ConfigureAwait(false);
        string currentVersion = versionRes.Succeeded ? versionRes.StandardOutput.Trim() : string.Empty;
        if (string.IsNullOrEmpty(currentVersion) || string.Equals(currentVersion, "0", StringComparison.Ordinal))
        {
            CommandExecutionResult upgradeRes = await RunInternalGitAsync(
                processRunner,
                ["config", "--local", "core.repositoryformatversion", "1"],
                repoRoot,
                timeout,
                cancellationToken).ConfigureAwait(false);
            if (!upgradeRes.Succeeded)
            {
                return false;
            }
        }

        CommandExecutionResult enableRes = await RunInternalGitAsync(
            processRunner,
            ["config", "--local", "extensions.worktreeConfig", "true"],
            repoRoot,
            timeout,
            cancellationToken).ConfigureAwait(false);
        return enableRes.Succeeded;
    }

    private static void WriteProtectedBranchesFile(
        string hookDir,
        BoardProjectConfig config,
        string? baseBranchOverride)
    {
        HashSet<string> branches = new(StringComparer.Ordinal);
        foreach (string branch in DefaultProtectedBranches)
        {
            branches.Add(branch);
        }

        string? normalizedBase = NormalizeBranchName(config.BaseBranch, config.RemoteName);
        if (!string.IsNullOrWhiteSpace(normalizedBase))
        {
            branches.Add(normalizedBase);
        }

        string? normalizedOverride = NormalizeBranchName(baseBranchOverride, config.RemoteName);
        if (!string.IsNullOrWhiteSpace(normalizedOverride))
        {
            branches.Add(normalizedOverride);
        }

        List<string> ordered = branches.OrderBy(b => b, StringComparer.Ordinal).ToList();
        string content = ordered.Count > 0 ? string.Join("\n", ordered) + "\n" : string.Empty;
        File.WriteAllText(Path.Combine(hookDir, "protected-branches.txt"), content, Utf8NoBom);
    }

    private static void WriteProtectedUntrackedFile(
        string hookDir,
        IEnumerable<string>? protectedUntrackedFiles)
    {
        List<string> ordered = [];
        if (protectedUntrackedFiles is not null)
        {
            HashSet<string> seen = new(OperatingSystem.IsWindows() ? StringComparer.OrdinalIgnoreCase : StringComparer.Ordinal);
            foreach (string raw in protectedUntrackedFiles)
            {
                string norm = ScopePathMatcher.NormalizePath(raw, allowTrailingSlash: false);
                if (!string.IsNullOrWhiteSpace(norm) && seen.Add(norm))
                {
                    ordered.Add(norm);
                }
            }
            ordered.Sort(StringComparer.Ordinal);
        }

        string content = ordered.Count > 0 ? string.Join("\n", ordered) + "\n" : string.Empty;
        File.WriteAllText(Path.Combine(hookDir, "protected-untracked.txt"), content, Utf8NoBom);
    }

    private static string BuildPrePushHookScript()
    {
        return string.Join("\n",
        [
            "#!/bin/sh",
            $"if [ \"${{{INTERNAL_GIT_OP_ENV_VAR}:-0}}\" = \"1\" ]; then",
            "  exit 0",
            "fi",
            "",
            "HOOK_DIR=\"$(CDPATH= cd -- \"$(dirname -- \"$0\")\" && pwd)\"",
            "PROTECTED_FILE=\"$HOOK_DIR/protected-branches.txt\"",
            "",
            "is_protected() {",
            "  target=\"$1\"",
            "  [ -f \"$PROTECTED_FILE\" ] || return 1",
            "  while IFS= read -r branch || [ -n \"$branch\" ]; do",
            "    [ -n \"$branch\" ] || continue",
            "    if [ \"$target\" = \"$branch\" ]; then",
            "      return 0",
            "    fi",
            "  done < \"$PROTECTED_FILE\"",
            "  return 1",
            "}",
            "",
            "while IFS=' ' read -r local_ref local_oid remote_ref remote_oid || [ -n \"$local_ref\" ]; do",
            "  [ -n \"$remote_ref\" ] || continue",
            "  case \"$remote_ref\" in",
            "    refs/heads/*)",
            "      target_branch=\"${remote_ref#refs/heads/}\"",
            "      ;;",
            "    *)",
            "      target_branch=\"$remote_ref\"",
            "      ;;",
            "  esac",
            "  if is_protected \"$target_branch\"; then",
            "    echo \"[AgentBoard Git Guard] 禁止直接推送保护分支 '$target_branch'（remote: $1）。请改用 board_submit_for_merge 交由合并队列验证并合入。\" >&2",
            "    exit 1",
            "  fi",
            "done",
            "",
            "exit 0",
            ""
        ]);
    }

    private static string BuildPreMergeCommitHookScript()
    {
        return string.Join("\n",
        [
            "#!/bin/sh",
            $"if [ \"${{{INTERNAL_GIT_OP_ENV_VAR}:-0}}\" = \"1\" ]; then",
            "  exit 0",
            "fi",
            "",
            "CURRENT_BRANCH=\"$(git rev-parse --abbrev-ref HEAD 2>/dev/null || true)\"",
            "case \"$CURRENT_BRANCH\" in",
            "  task/*)",
            "    echo \"[AgentBoard Git Guard] 禁止在任务分支 '$CURRENT_BRANCH' 上手工执行 git merge（合并主干或外部提交）。请交由 AgentBoard 合并队列自动变基交付（如需取消请运行 git merge --abort）。\" >&2",
            "    exit 1",
            "    ;;",
            "esac",
            "",
            "exit 0",
            ""
        ]);
    }

    private static string BuildInPlacePreCommitHookScript()
    {
        string grepFlags = OperatingSystem.IsWindows() ? "-Fxi" : "-Fx";
        return string.Join("\n",
        [
            "#!/bin/sh",
            "HOOK_DIR=\"$(CDPATH= cd -- \"$(dirname -- \"$0\")\" && pwd)\"",
            "PROTECTED_FILE=\"$HOOK_DIR/protected-untracked.txt\"",
            "[ -s \"$PROTECTED_FILE\" ] || exit 0",
            "",
            $"MATCHED=\"$(git -c core.quotepath=false diff --cached --name-only 2>/dev/null | tr -d '\\r' | grep {grepFlags} -f \"$PROTECTED_FILE\" 2>/dev/null | head -n 1 || true)\"",
            "if [ -n \"$MATCHED\" ]; then",
            "  echo \"[AgentBoard Git Guard] 拦截提交：暂存区包含 InPlaceBackup 受保护既有未跟踪文件 '$MATCHED'。严禁运行 git add -A / git add .，请运行 git reset HEAD -- \\\"$MATCHED\\\" 后仅精准暂存工单改动文件。\" >&2",
            "  exit 1",
            "fi",
            "",
            "exit 0",
            ""
        ]);
    }

    private static void WriteHookScript(string path, string content)
    {
        File.WriteAllText(path, content, Utf8NoBom);
        if (!OperatingSystem.IsWindows())
        {
            try
            {
                File.SetUnixFileMode(
                    path,
                    UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute |
                    UnixFileMode.GroupRead | UnixFileMode.GroupExecute |
                    UnixFileMode.OtherRead | UnixFileMode.OtherExecute);
            }
            catch
            {
                // 忽略不支持 chmod 的文件系统异常。
            }
        }
    }

    private static string? NormalizeBranchName(string? rawBranch, string? remoteName)
    {
        if (string.IsNullOrWhiteSpace(rawBranch))
        {
            return null;
        }

        string trimmed = rawBranch.Trim();
        const string headsPrefix = "refs/heads/";
        if (trimmed.StartsWith(headsPrefix, StringComparison.Ordinal))
        {
            trimmed = trimmed[headsPrefix.Length..];
        }
        else if (trimmed.StartsWith("refs/remotes/", StringComparison.Ordinal))
        {
            string rest = trimmed["refs/remotes/".Length..];
            int slash = rest.IndexOf('/');
            if (slash > 0 && slash < rest.Length - 1)
            {
                trimmed = rest[(slash + 1)..];
            }
        }
        else if (!string.IsNullOrWhiteSpace(remoteName))
        {
            string remotePrefix = remoteName.Trim() + "/";
            if (trimmed.StartsWith(remotePrefix, StringComparison.Ordinal))
            {
                trimmed = trimmed[remotePrefix.Length..];
            }
        }

        return string.IsNullOrWhiteSpace(trimmed) ? null : trimmed;
    }

    private static bool HasGitMarker(string path)
    {
        string marker = Path.Combine(path, ".git");
        return File.Exists(marker) || Directory.Exists(marker);
    }

    private static string ToGitPath(string path)
    {
        return Path.GetFullPath(path).Replace('\\', '/');
    }

    private static Task<CommandExecutionResult> RunInternalGitAsync(
        IProcessRunner processRunner,
        IReadOnlyList<string> arguments,
        string workingDirectory,
        TimeSpan timeout,
        CancellationToken cancellationToken)
    {
        return processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            arguments,
            workingDirectory,
            timeout,
            InternalGitExecutionOptions,
            cancellationToken);
    }

    private static void DeleteFileSafe(string path)
    {
        try
        {
            if (File.Exists(path))
            {
                File.Delete(path);
            }
        }
        catch { }
    }

    private static void CleanDirectorySafe(string dirPath, string? repoRoot)
    {
        if (string.IsNullOrWhiteSpace(dirPath) || !Directory.Exists(dirPath))
        {
            return;
        }

        if (!string.IsNullOrWhiteSpace(repoRoot) &&
            RepositorySizeProber.IsSameOrAncestorPath(dirPath, repoRoot))
        {
            return;
        }

        try
        {
            Directory.Delete(dirPath, recursive: true);
        }
        catch { }
    }
}
