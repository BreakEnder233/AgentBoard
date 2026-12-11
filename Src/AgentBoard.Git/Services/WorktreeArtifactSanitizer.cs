using AgentBoard.Core.Configuration;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 复用工作树产物卫生清理服务：无条件清理复制内容与运行残留，
/// 并依据提交差异和脏状态精确判断是否需要全清 obj/bin（含 .godot/mono/temp），杜绝幽灵文件污染。
/// </summary>
public sealed class WorktreeArtifactSanitizer
{
    private readonly IProcessRunner _processRunner;
    private readonly BoardProjectConfig? _config;

    public WorktreeArtifactSanitizer(IProcessRunner processRunner, BoardProjectConfig? config = null)
    {
        _processRunner = processRunner;
        _config = config;
    }

    public async Task<WorktreeSanitizeResult> SanitizeBeforeSwitchAsync(
        string worktreePath,
        string? lastCommitHash,
        bool isDirty,
        IReadOnlyList<string> targetCommitHashes,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(worktreePath) || !Directory.Exists(worktreePath))
        {
            return new WorktreeSanitizeResult();
        }

        CleanRuntimeArtifacts(worktreePath);

        (bool shouldClearBuildOutputs, string? reason) = await EvaluateBuildOutputClearAsync(
            worktreePath,
            lastCommitHash,
            isDirty,
            targetCommitHashes,
            cancellationToken).ConfigureAwait(false);

        if (shouldClearBuildOutputs)
        {
            ClearBuildOutputDirectories(worktreePath);
        }

        return new WorktreeSanitizeResult
        {
            RuntimeArtifactsCleared = true,
            BuildOutputsCleared = shouldClearBuildOutputs,
            BuildOutputClearReason = reason
        };
    }

    public void CleanRuntimeArtifacts(string worktreePath)
    {
        if (string.IsNullOrWhiteSpace(worktreePath) || !Directory.Exists(worktreePath))
        {
            return;
        }

        foreach (string dirName in WorktreePoolConsts.ROOT_RUNTIME_DIRS)
        {
            DeleteDirectoryRobust(Path.Combine(worktreePath, dirName));
        }

        string engineRoot = Path.Combine(worktreePath, WorktreePoolConsts.ENGINE_DIR_NAME);
        if (Directory.Exists(engineRoot))
        {
            CleanEngineRuntimeArtifacts(engineRoot);
        }

        string godotRoot = Path.Combine(worktreePath, WorktreePoolConsts.GODOT_DIR_NAME);
        if (Directory.Exists(godotRoot))
        {
            CleanGodotRuntimeContent(godotRoot);
        }

        ProcessExecutionPolicyHelper.RemovePerWorktreeTestHostExecutables(worktreePath);
        DeleteLockedCheckTestHosts(Path.Combine(worktreePath, WorktreePoolConsts.ENGINE_DIR_NAME, WorktreePoolConsts.ENGINE_TESTS_DIR_NAME));
    }

    public void ClearBuildOutputDirectories(string worktreePath)
    {
        if (string.IsNullOrWhiteSpace(worktreePath) || !Directory.Exists(worktreePath))
        {
            return;
        }

        string engineRoot = Path.Combine(worktreePath, WorktreePoolConsts.ENGINE_DIR_NAME);
        if (Directory.Exists(engineRoot))
        {
            DeleteMatchingSubtrees(
                engineRoot,
                name => string.Equals(name, WorktreePoolConsts.BIN_DIR_NAME, StringComparison.OrdinalIgnoreCase) ||
                        string.Equals(name, WorktreePoolConsts.OBJ_DIR_NAME, StringComparison.OrdinalIgnoreCase));
        }

        string godotRoot = Path.Combine(worktreePath, WorktreePoolConsts.GODOT_DIR_NAME);
        if (Directory.Exists(godotRoot))
        {
            foreach (string monoTempDir in EnumerateGodotMonoTempDirs(godotRoot))
            {
                DeleteDirectoryRobust(Path.Combine(monoTempDir, WorktreePoolConsts.BIN_DIR_NAME));
                DeleteDirectoryRobust(Path.Combine(monoTempDir, WorktreePoolConsts.OBJ_DIR_NAME));
            }
        }
    }

    public static bool IsBuildInvalidatingDiffLine(string diffLine)
    {
        if (string.IsNullOrWhiteSpace(diffLine))
        {
            return false;
        }

        string[] columns = diffLine.Split('\t', StringSplitOptions.RemoveEmptyEntries);
        if (columns.Length < 2)
        {
            return false;
        }

        string status = columns[0].Trim();
        string firstPath = NormalizeGitPath(columns[1]);
        string? secondPath = columns.Length >= 3 ? NormalizeGitPath(columns[2]) : null;

        if (IsProjectConfigPath(firstPath) || (secondPath is not null && IsProjectConfigPath(secondPath)))
        {
            return true;
        }

        if (status.StartsWith(WorktreePoolConsts.GIT_DIFF_DELETE_STATUS, StringComparison.OrdinalIgnoreCase) &&
            IsGodotCSharpPath(firstPath))
        {
            return true;
        }

        if (status.StartsWith(WorktreePoolConsts.GIT_DIFF_RENAME_STATUS_PREFIX, StringComparison.OrdinalIgnoreCase) &&
            (IsGodotCSharpPath(firstPath) || (secondPath is not null && IsGodotCSharpPath(secondPath))))
        {
            return true;
        }

        return false;
    }

    private async Task<(bool ShouldClear, string? Reason)> EvaluateBuildOutputClearAsync(
        string worktreePath,
        string? lastCommitHash,
        bool isDirty,
        IReadOnlyList<string> targetCommitHashes,
        CancellationToken cancellationToken)
    {
        if (isDirty)
        {
            return (true, "槽位上次退出处于 Dirty 状态");
        }

        if (string.IsNullOrWhiteSpace(lastCommitHash))
        {
            return (true, "缺少上次记录的 LastCommitHash");
        }

        if (targetCommitHashes.Count == 0)
        {
            return (true, "未提供目标提交哈希");
        }

        string normalizedLast = lastCommitHash.Trim();
        HashSet<string> checkedTargets = new(StringComparer.OrdinalIgnoreCase);

        foreach (string rawTarget in targetCommitHashes)
        {
            if (string.IsNullOrWhiteSpace(rawTarget))
            {
                return (true, "存在空的目标提交哈希");
            }

            string target = rawTarget.Trim();
            if (string.Equals(normalizedLast, target, StringComparison.OrdinalIgnoreCase) || !checkedTargets.Add(target))
            {
                continue;
            }

            CommandExecutionResult diffResult = await _processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["-c", "core.quotepath=false", "diff", "--name-status", "--find-renames", normalizedLast, target],
                worktreePath,
                ProcessTimeoutHelper.Resolve(_config?.GitCommandTimeoutSeconds ?? 0),
                cancellationToken).ConfigureAwait(false);

            if (!diffResult.Succeeded)
            {
                return (true, $"比对提交差异失败（{normalizedLast}..{target}）");
            }

            foreach (string rawLine in diffResult.StandardOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
            {
                if (IsBuildInvalidatingDiffLine(rawLine))
                {
                    return (true, $"检测到构建拓扑变更：{rawLine.Trim()}");
                }
            }
        }

        return (false, null);
    }

    private static void CleanEngineRuntimeArtifacts(string engineRoot)
    {
        Stack<string> pending = new();
        pending.Push(engineRoot);

        while (pending.Count > 0)
        {
            string current = pending.Pop();
            foreach (string subDir in SafeGetDirectories(current))
            {
                string dirName = Path.GetFileName(subDir);
                if (string.Equals(dirName, WorktreePoolConsts.GIT_FILE_NAME, StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(dirName, WorktreePoolConsts.OBJ_DIR_NAME, StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                if (string.Equals(dirName, WorktreePoolConsts.BIN_DIR_NAME, StringComparison.OrdinalIgnoreCase))
                {
                    DeleteMatchingSubtrees(
                        subDir,
                        name => string.Equals(name, WorktreePoolConsts.CONTENT_DIR_NAME, StringComparison.OrdinalIgnoreCase) ||
                                string.Equals(name, WorktreePoolConsts.TEST_CONTENT_DIR_NAME, StringComparison.OrdinalIgnoreCase));
                    continue;
                }

                pending.Push(subDir);
            }
        }

        string engineTestsRoot = Path.Combine(engineRoot, WorktreePoolConsts.ENGINE_TESTS_DIR_NAME);
        if (Directory.Exists(engineTestsRoot))
        {
            DeleteMatchingSubtrees(
                engineTestsRoot,
                name => string.Equals(name, WorktreePoolConsts.TEST_RESULTS_DIR_NAME, StringComparison.OrdinalIgnoreCase));
        }
    }

    private static void CleanGodotRuntimeContent(string godotRoot)
    {
        foreach (string monoTempDir in EnumerateGodotMonoTempDirs(godotRoot))
        {
            string tempBin = Path.Combine(monoTempDir, WorktreePoolConsts.BIN_DIR_NAME);
            if (!Directory.Exists(tempBin))
            {
                continue;
            }

            DeleteMatchingSubtrees(
                tempBin,
                name => string.Equals(name, WorktreePoolConsts.CONTENT_DIR_NAME, StringComparison.OrdinalIgnoreCase));
        }
    }

    private static IEnumerable<string> EnumerateGodotMonoTempDirs(string godotRoot)
    {
        Stack<string> pending = new();
        pending.Push(godotRoot);

        while (pending.Count > 0)
        {
            string current = pending.Pop();
            foreach (string subDir in SafeGetDirectories(current))
            {
                string name = Path.GetFileName(subDir);
                if (string.Equals(name, WorktreePoolConsts.GODOT_SUBDIR_NAME, StringComparison.OrdinalIgnoreCase))
                {
                    string monoTemp = Path.Combine(subDir, WorktreePoolConsts.GODOT_MONO_SUBDIR_NAME, WorktreePoolConsts.GODOT_TEMP_SUBDIR_NAME);
                    if (Directory.Exists(monoTemp))
                    {
                        yield return monoTemp;
                    }
                    continue;
                }

                if (string.Equals(name, WorktreePoolConsts.GIT_FILE_NAME, StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                pending.Push(subDir);
            }
        }
    }

    private static void DeleteLockedCheckTestHosts(string engineTestsRoot)
    {
        if (!Directory.Exists(engineTestsRoot))
        {
            return;
        }

        foreach (string exeFile in Directory.EnumerateFiles(
                     engineTestsRoot,
                     WorktreePoolConsts.TEST_HOST_EXE_SEARCH_PATTERN,
                     SearchOption.AllDirectories))
        {
            DeleteFileRobust(exeFile);
        }
    }

    private static void DeleteMatchingSubtrees(string rootDir, Func<string, bool> predicate)
    {
        Stack<string> pending = new();
        pending.Push(rootDir);

        while (pending.Count > 0)
        {
            string current = pending.Pop();
            foreach (string subDir in SafeGetDirectories(current))
            {
                string name = Path.GetFileName(subDir);
                if (string.Equals(name, WorktreePoolConsts.GIT_FILE_NAME, StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                if (predicate(name))
                {
                    DeleteDirectoryRobust(subDir);
                }
                else
                {
                    pending.Push(subDir);
                }
            }
        }
    }

    private static string[] SafeGetDirectories(string path)
    {
        return Directory.Exists(path) ? Directory.GetDirectories(path) : [];
    }

    private static void DeleteDirectoryRobust(string dirPath)
    {
        if (!Directory.Exists(dirPath))
        {
            return;
        }

        try
        {
            Directory.Delete(dirPath, recursive: true);
        }
        catch (UnauthorizedAccessException)
        {
            ClearReadOnlyAttributes(dirPath);
            Directory.Delete(dirPath, recursive: true);
        }
    }

    private static void DeleteFileRobust(string filePath)
    {
        if (!File.Exists(filePath))
        {
            return;
        }

        try
        {
            File.Delete(filePath);
        }
        catch (UnauthorizedAccessException)
        {
            File.SetAttributes(filePath, FileAttributes.Normal);
            File.Delete(filePath);
        }
    }

    private static void ClearReadOnlyAttributes(string dirPath)
    {
        foreach (string file in Directory.EnumerateFiles(dirPath, "*", SearchOption.AllDirectories))
        {
            try
            {
                FileAttributes attrs = File.GetAttributes(file);
                if ((attrs & FileAttributes.ReadOnly) != 0)
                {
                    File.SetAttributes(file, attrs & ~FileAttributes.ReadOnly);
                }
            }
            catch
            {
                // 若文件本身被占用，后续 Directory.Delete 会抛出真实 IOException 供上层隔离。
            }
        }
    }

    private static string NormalizeGitPath(string path)
    {
        return path.Trim().Replace('\\', '/');
    }

    private static bool IsProjectConfigPath(string normalizedPath)
    {
        if (string.IsNullOrWhiteSpace(normalizedPath))
        {
            return false;
        }

        string fileName = Path.GetFileName(normalizedPath);
        return fileName.EndsWith(WorktreePoolConsts.CSPROJ_EXTENSION, StringComparison.OrdinalIgnoreCase) ||
               fileName.EndsWith(WorktreePoolConsts.SLN_EXTENSION, StringComparison.OrdinalIgnoreCase) ||
               fileName.EndsWith(WorktreePoolConsts.SLNX_EXTENSION, StringComparison.OrdinalIgnoreCase) ||
               fileName.StartsWith(WorktreePoolConsts.DIRECTORY_BUILD_PREFIX, StringComparison.OrdinalIgnoreCase) ||
               string.Equals(fileName, WorktreePoolConsts.GLOBAL_JSON_FILE_NAME, StringComparison.OrdinalIgnoreCase);
    }

    private static bool IsGodotCSharpPath(string normalizedPath)
    {
        return normalizedPath.StartsWith(WorktreePoolConsts.GODOT_PATH_PREFIX, StringComparison.OrdinalIgnoreCase) &&
               normalizedPath.EndsWith(WorktreePoolConsts.CS_EXTENSION, StringComparison.OrdinalIgnoreCase);
    }
}
