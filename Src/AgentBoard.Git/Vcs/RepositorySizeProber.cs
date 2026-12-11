using System.Diagnostics;
using System.IO.Enumeration;
using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;

namespace AgentBoard.Git.Vcs;

public sealed record WorkspaceSizeProbeResult(
    Enum_WorkspaceIsolationMode EffectiveMode,
    bool ExceededLimit,
    int SampledFiles,
    long SampledBytes,
    string Reason);

internal sealed record ProbedFileInfo(
    string RelativePath,
    string FullPath,
    long SizeBytes,
    long LastWriteTicksUtc);

/// <summary>
/// 跨 VCS（Directory / SVN / Git）仓库体量快速探测、忽略规则构建、Path 安全边界校验与轻量 stat 扫描工具。
/// </summary>
internal static partial class RepositorySizeProber
{
    internal static readonly string[] BuiltInIgnorePatterns =
    [
        ".git/",
        ".svn/",
        "bin/",
        "obj/",
        "node_modules/",
        "Temp/",
        "Library/",
        ".agentboard/",
        "TestResults/",
        "**/bin/",
        "**/obj/",
        "**/node_modules/",
        "**/__pycache__/"
    ];

    [GeneratedRegex(@":(\d+)(?:-(\d+))?$", RegexOptions.Compiled)]
    private static partial Regex TrailingLineRangeRegex();

    public static ScopePathMatcher.ScopeRuleSet BuildEffectiveIgnoreRules(
        BoardProjectConfig config,
        bool skipInRepoDynamicExclusions = false)
    {
        List<string> patterns = [.. BuiltInIgnorePatterns, .. config.VcsIgnorePatterns];
        if (!skipInRepoDynamicExclusions && !string.IsNullOrWhiteSpace(config.RepositoryRoot))
        {
            string repoRoot = Path.GetFullPath(config.RepositoryRoot);
            TryAddInRepoSubdirExclusion(repoRoot, config.ResolveDataDirectoryPath(), patterns);
            TryAddInRepoSubdirExclusion(repoRoot, config.ResolveWorktreeRootPath(), patterns);
        }

        return ScopePathMatcher.Compile(patterns);
    }

    public static bool IsSameOrAncestorPath(string? candidatePath, string? repositoryRoot)
    {
        if (string.IsNullOrWhiteSpace(candidatePath) || string.IsNullOrWhiteSpace(repositoryRoot))
        {
            return false;
        }

        try
        {
            string normCandidate = NormalizeDirectoryPath(candidatePath);
            string normRepo = NormalizeDirectoryPath(repositoryRoot);
            StringComparison cmp = OperatingSystem.IsWindows()
                ? StringComparison.OrdinalIgnoreCase
                : StringComparison.Ordinal;

            if (string.Equals(normCandidate, normRepo, cmp))
            {
                return true;
            }

            string candidatePrefix = normCandidate.EndsWith(Path.DirectorySeparatorChar)
                ? normCandidate
                : normCandidate + Path.DirectorySeparatorChar;
            return normRepo.StartsWith(candidatePrefix, cmp);
        }
        catch
        {
            return false;
        }
    }

    public static List<string> ExtractContextRefPaths(IEnumerable<string>? contextRefs)
    {
        List<string> result = [];
        if (contextRefs is null)
        {
            return result;
        }

        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        foreach (string rawEntry in contextRefs)
        {
            if (string.IsNullOrWhiteSpace(rawEntry))
            {
                continue;
            }

            string locator = rawEntry.Trim();
            int pipeIdx = locator.IndexOf('|');
            if (pipeIdx >= 0)
            {
                locator = locator[..pipeIdx].Trim();
            }

            locator = locator.Trim().Trim('`', '"', '\'');
            if (string.IsNullOrWhiteSpace(locator))
            {
                continue;
            }

            int hashIdx = locator.IndexOf('#');
            if (hashIdx > 0)
            {
                locator = locator[..hashIdx].Trim();
            }
            else
            {
                Match lineMatch = TrailingLineRangeRegex().Match(locator);
                if (lineMatch.Success)
                {
                    locator = locator[..lineMatch.Index].Trim();
                }
            }

            if (string.IsNullOrWhiteSpace(locator) || Path.IsPathRooted(locator))
            {
                continue;
            }

            string normalized = ScopePathMatcher.NormalizePath(locator, allowTrailingSlash: false);
            if (!string.IsNullOrWhiteSpace(normalized) &&
                !normalized.StartsWith("..", StringComparison.Ordinal) &&
                seen.Add(normalized))
            {
                result.Add(normalized);
            }
        }

        return result;
    }

    public static WorkspaceSizeProbeResult ProbeDirectory(
        BoardProjectConfig config,
        int maxFiles,
        long maxTotalBytes,
        CancellationToken cancellationToken = default)
    {
        if (config.WorkspaceIsolationMode == Enum_WorkspaceIsolationMode.Isolated)
        {
            return new WorkspaceSizeProbeResult(
                Enum_WorkspaceIsolationMode.Isolated,
                ExceededLimit: false,
                SampledFiles: 0,
                SampledBytes: 0,
                "配置强制使用完整隔离工作区（WorkspaceIsolationMode=Isolated）。");
        }

        if (config.WorkspaceIsolationMode == Enum_WorkspaceIsolationMode.InPlaceBackup)
        {
            return new WorkspaceSizeProbeResult(
                Enum_WorkspaceIsolationMode.InPlaceBackup,
                ExceededLimit: false,
                SampledFiles: 0,
                SampledBytes: 0,
                "配置强制使用原地受影响文件备份模式（WorkspaceIsolationMode=InPlaceBackup）。");
        }

        if (string.IsNullOrWhiteSpace(config.RepositoryRoot) || !Directory.Exists(config.RepositoryRoot))
        {
            return new WorkspaceSizeProbeResult(
                Enum_WorkspaceIsolationMode.Isolated,
                ExceededLimit: false,
                SampledFiles: 0,
                SampledBytes: 0,
                "仓库目录尚未就绪，默认使用隔离模式。");
        }

        ScopePathMatcher.ScopeRuleSet ignoreRules = BuildEffectiveIgnoreRules(config);
        string normalizedRoot = Path.GetFullPath(config.RepositoryRoot);
        int fileCount = 0;
        long totalBytes = 0;

        EnumerationOptions options = new()
        {
            RecurseSubdirectories = true,
            IgnoreInaccessible = true,
            AttributesToSkip = FileAttributes.ReparsePoint
        };

        FileSystemEnumerable<(string RelPath, long SizeBytes)> enumerable = new(
            normalizedRoot,
            (ref FileSystemEntry entry) =>
            {
                string fullPath = entry.ToFullPath();
                string rel = Path.GetRelativePath(normalizedRoot, fullPath).Replace('\\', '/');
                return (rel, entry.Length);
            },
            options)
        {
            ShouldIncludePredicate = (ref FileSystemEntry entry) =>
            {
                if (entry.IsDirectory || (entry.Attributes & FileAttributes.ReparsePoint) != 0)
                {
                    return false;
                }

                string rel = Path.GetRelativePath(normalizedRoot, entry.ToFullPath()).Replace('\\', '/');
                return !ignoreRules.IsMatch(rel);
            },
            ShouldRecursePredicate = (ref FileSystemEntry entry) =>
            {
                if (!entry.IsDirectory || (entry.Attributes & FileAttributes.ReparsePoint) != 0)
                {
                    return false;
                }

                string relDir = Path.GetRelativePath(normalizedRoot, entry.ToFullPath()).Replace('\\', '/') + "/";
                return !ignoreRules.IsMatch(relDir);
            }
        };

        foreach ((string _, long sizeBytes) in enumerable)
        {
            cancellationToken.ThrowIfCancellationRequested();
            fileCount++;
            totalBytes += sizeBytes;

            if (fileCount > maxFiles || totalBytes > maxTotalBytes)
            {
                string limitReason = fileCount > maxFiles
                    ? $"有效文件数超过阈值（>{maxFiles} 个文件）"
                    : $"有效总体积超过阈值（>{FormatMb(maxTotalBytes)}）";
                return new WorkspaceSizeProbeResult(
                    Enum_WorkspaceIsolationMode.InPlaceBackup,
                    ExceededLimit: true,
                    SampledFiles: fileCount,
                    SampledBytes: totalBytes,
                    $"目录体量过大（{limitReason}，已扫描 {fileCount} 文件 / {FormatMb(totalBytes)}），自动切换为原地受影响文件备份模式（串行执行）。");
            }
        }

        return new WorkspaceSizeProbeResult(
            Enum_WorkspaceIsolationMode.Isolated,
            ExceededLimit: false,
            SampledFiles: fileCount,
            SampledBytes: totalBytes,
            $"目录体量在隔离上限内（{fileCount} 文件 / {FormatMb(totalBytes)}）。");
    }

    public static async Task<WorkspaceSizeProbeResult> ProbeGitRepositoryAsync(
        BoardProjectConfig config,
        IProcessRunner processRunner,
        CancellationToken cancellationToken = default)
    {
        if (config.WorkspaceIsolationMode == Enum_WorkspaceIsolationMode.Isolated)
        {
            return new WorkspaceSizeProbeResult(
                Enum_WorkspaceIsolationMode.Isolated,
                ExceededLimit: false,
                SampledFiles: 0,
                SampledBytes: 0,
                "配置强制使用完整 Git Worktree 隔离模式（WorkspaceIsolationMode=Isolated）。");
        }

        if (config.WorkspaceIsolationMode == Enum_WorkspaceIsolationMode.InPlaceBackup)
        {
            return new WorkspaceSizeProbeResult(
                Enum_WorkspaceIsolationMode.InPlaceBackup,
                ExceededLimit: false,
                SampledFiles: 0,
                SampledBytes: 0,
                "配置强制使用 Git 原地局部备份模式（WorkspaceIsolationMode=InPlaceBackup）。");
        }

        if (string.IsNullOrWhiteSpace(config.RepositoryRoot) || !Directory.Exists(config.RepositoryRoot))
        {
            return new WorkspaceSizeProbeResult(
                Enum_WorkspaceIsolationMode.Isolated,
                ExceededLimit: false,
                SampledFiles: 0,
                SampledBytes: 0,
                "Git 仓库目录尚未就绪，默认使用 Worktree 隔离模式。");
        }

        int maxFiles = config.GitWorktreeMaxFiles;
        long maxTotalBytes = config.GitWorktreeMaxTotalBytes;
        string repoRoot = Path.GetFullPath(config.RepositoryRoot);
        TimeSpan gitTimeout = ProcessTimeoutHelper.Resolve(config.GitCommandTimeoutSeconds);

        if (processRunner is ProcessRunner)
        {
            WorkspaceSizeProbeResult? streamed = await TryProbeGitLsFilesStreamingAsync(
                repoRoot,
                maxFiles,
                maxTotalBytes,
                gitTimeout,
                cancellationToken).ConfigureAwait(false);
            if (streamed is not null)
            {
                return streamed;
            }
        }
        else
        {
            try
            {
                CommandExecutionResult lsRes = await processRunner.RunAsync(
                    GitConsts.GIT_EXECUTABLE,
                    ["ls-files", "-z"],
                    repoRoot,
                    gitTimeout,
                    cancellationToken).ConfigureAwait(false);
                if (lsRes.Succeeded)
                {
                    return EvaluateGitTrackedPaths(
                        repoRoot,
                        lsRes.StandardOutput.Split('\0', StringSplitOptions.RemoveEmptyEntries),
                        maxFiles,
                        maxTotalBytes,
                        cancellationToken);
                }
            }
            catch (OperationCanceledException)
            {
                throw;
            }
            catch
            {
                // 回退至目录扫描探测。
            }
        }

        return ProbeDirectory(config, maxFiles, maxTotalBytes, cancellationToken);
    }

    public static (List<ProbedFileInfo> Files, bool Truncated) ScanFiles(
        string rootDir,
        ScopePathMatcher.ScopeRuleSet ignoreRules,
        ScopePathMatcher.ScopeRuleSet? scopeRules,
        int maxFiles,
        long maxTotalBytes,
        bool throwOnLimit,
        CancellationToken cancellationToken)
    {
        List<ProbedFileInfo> results = [];
        long totalBytes = 0;
        if (string.IsNullOrWhiteSpace(rootDir) || !Directory.Exists(rootDir))
        {
            return (results, false);
        }

        string normalizedRoot = Path.GetFullPath(rootDir);
        EnumerationOptions options = new()
        {
            RecurseSubdirectories = true,
            IgnoreInaccessible = true,
            AttributesToSkip = FileAttributes.ReparsePoint
        };

        FileSystemEnumerable<ProbedFileInfo> enumerable = new(
            normalizedRoot,
            (ref FileSystemEntry entry) =>
            {
                string fullPath = entry.ToFullPath();
                string rel = Path.GetRelativePath(normalizedRoot, fullPath).Replace('\\', '/');
                return new ProbedFileInfo(rel, fullPath, entry.Length, entry.LastWriteTimeUtc.UtcDateTime.Ticks);
            },
            options)
        {
            ShouldIncludePredicate = (ref FileSystemEntry entry) =>
            {
                if (entry.IsDirectory || (entry.Attributes & FileAttributes.ReparsePoint) != 0)
                {
                    return false;
                }

                string rel = Path.GetRelativePath(normalizedRoot, entry.ToFullPath()).Replace('\\', '/');
                if (ignoreRules.IsMatch(rel))
                {
                    return false;
                }

                return scopeRules is null || scopeRules.IsMatch(rel);
            },
            ShouldRecursePredicate = (ref FileSystemEntry entry) =>
            {
                if (!entry.IsDirectory || (entry.Attributes & FileAttributes.ReparsePoint) != 0)
                {
                    return false;
                }

                string relDir = Path.GetRelativePath(normalizedRoot, entry.ToFullPath()).Replace('\\', '/') + "/";
                if (ignoreRules.IsMatch(relDir))
                {
                    return false;
                }

                return scopeRules is null || scopeRules.CouldMatchUnderDirectory(relDir);
            }
        };

        foreach (ProbedFileInfo file in enumerable)
        {
            cancellationToken.ThrowIfCancellationRequested();
            totalBytes += file.SizeBytes;
            if (results.Count + 1 > maxFiles || totalBytes > maxTotalBytes)
            {
                if (throwOnLimit)
                {
                    throw new SnapshotLimitExceededException(
                        $"目录快照超过保护上限（当前已扫描 >{results.Count} 文件或 >{totalBytes / (1024 * 1024)} MB，上限 {maxFiles} 文件 / {maxTotalBytes / (1024 * 1024)} MB），请配置 allowedScopes、vcsIgnorePatterns 或调整 SnapshotMaxFiles/SnapshotMaxTotalBytes。");
                }

                return (results, true);
            }

            results.Add(file);
        }

        return (results, false);
    }

    private static async Task<WorkspaceSizeProbeResult?> TryProbeGitLsFilesStreamingAsync(
        string repoRoot,
        int maxFiles,
        long maxTotalBytes,
        TimeSpan gitTimeout,
        CancellationToken cancellationToken)
    {
        ProcessStartInfo startInfo = new()
        {
            FileName = GitConsts.GIT_EXECUTABLE,
            WorkingDirectory = repoRoot,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true
        };
        startInfo.ArgumentList.Add("ls-files");
        startInfo.ArgumentList.Add("-z");

        using Process process = new() { StartInfo = startInfo };
        try
        {
            process.Start();
        }
        catch
        {
            return null;
        }

        using CancellationTokenSource? timeoutCts = ProcessTimeoutHelper.IsFinite(gitTimeout)
            ? CancellationTokenSource.CreateLinkedTokenSource(cancellationToken)
            : null;
        if (timeoutCts is not null)
        {
            timeoutCts.CancelAfter(gitTimeout);
        }
        CancellationToken ct = timeoutCts?.Token ?? cancellationToken;
        using CancellationTokenRegistration killReg = ct.Register(() => TryKillProcess(process));

        Task<string> stderrTask = SafeReadStderrAsync(process.StandardError, ct);

        int fileCount = 0;
        long totalBytes = 0;
        bool exceeded = false;
        string? exceededReason = null;

        try
        {
            Stream stdout = process.StandardOutput.BaseStream;
            byte[] buffer = new byte[65536];
            using MemoryStream pathBuffer = new(512);

            while (true)
            {
                int read = await stdout.ReadAsync(buffer.AsMemory(), ct).ConfigureAwait(false);
                if (read <= 0)
                {
                    break;
                }

                for (int i = 0; i < read; i++)
                {
                    byte b = buffer[i];
                    if (b == 0)
                    {
                        if (pathBuffer.Length > 0)
                        {
                            string relPath = Encoding.UTF8.GetString(pathBuffer.GetBuffer(), 0, (int)pathBuffer.Length);
                            pathBuffer.SetLength(0);

                            fileCount++;
                            totalBytes += GetTrackedFileDiskLength(repoRoot, relPath);
                            if (fileCount > maxFiles || totalBytes > maxTotalBytes)
                            {
                                exceeded = true;
                                exceededReason = fileCount > maxFiles
                                    ? $"Git 已跟踪文件数超过阈值（>{maxFiles} 个文件）"
                                    : $"Git 已跟踪文件总体积超过阈值（>{FormatMb(maxTotalBytes)}）";
                                TryKillProcess(process);
                                break;
                            }
                        }
                    }
                    else
                    {
                        pathBuffer.WriteByte(b);
                    }
                }

                if (exceeded)
                {
                    break;
                }
            }

            if (!exceeded && pathBuffer.Length > 0)
            {
                string relPath = Encoding.UTF8.GetString(pathBuffer.GetBuffer(), 0, (int)pathBuffer.Length);
                fileCount++;
                totalBytes += GetTrackedFileDiskLength(repoRoot, relPath);
                if (fileCount > maxFiles || totalBytes > maxTotalBytes)
                {
                    exceeded = true;
                    exceededReason = fileCount > maxFiles
                        ? $"Git 已跟踪文件数超过阈值（>{maxFiles} 个文件）"
                        : $"Git 已跟踪文件总体积超过阈值（>{FormatMb(maxTotalBytes)}）";
                }
            }

            if (exceeded)
            {
                return new WorkspaceSizeProbeResult(
                    Enum_WorkspaceIsolationMode.InPlaceBackup,
                    ExceededLimit: true,
                    SampledFiles: fileCount,
                    SampledBytes: totalBytes,
                    $"Git 仓库体量过大（{exceededReason}，已扫描 {fileCount} 文件 / {FormatMb(totalBytes)}），自动切换为原地局部备份模式（串行执行）。");
            }

            await process.WaitForExitAsync(ct).ConfigureAwait(false);
            _ = await stderrTask.ConfigureAwait(false);
            if (process.ExitCode != 0)
            {
                return null;
            }

            return new WorkspaceSizeProbeResult(
                Enum_WorkspaceIsolationMode.Isolated,
                ExceededLimit: false,
                SampledFiles: fileCount,
                SampledBytes: totalBytes,
                $"Git 仓库体量在 Worktree 阈值内（{fileCount} 个已跟踪文件 / {FormatMb(totalBytes)}）。");
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            TryKillProcess(process);
            throw;
        }
        catch
        {
            TryKillProcess(process);
            return null;
        }
    }

    private static WorkspaceSizeProbeResult EvaluateGitTrackedPaths(
        string repoRoot,
        IEnumerable<string> trackedRelPaths,
        int maxFiles,
        long maxTotalBytes,
        CancellationToken cancellationToken)
    {
        int fileCount = 0;
        long totalBytes = 0;
        foreach (string relPath in trackedRelPaths)
        {
            cancellationToken.ThrowIfCancellationRequested();
            if (string.IsNullOrWhiteSpace(relPath))
            {
                continue;
            }

            fileCount++;
            totalBytes += GetTrackedFileDiskLength(repoRoot, relPath);
            if (fileCount > maxFiles || totalBytes > maxTotalBytes)
            {
                string reason = fileCount > maxFiles
                    ? $"Git 已跟踪文件数超过阈值（>{maxFiles} 个文件）"
                    : $"Git 已跟踪文件总体积超过阈值（>{FormatMb(maxTotalBytes)}）";
                return new WorkspaceSizeProbeResult(
                    Enum_WorkspaceIsolationMode.InPlaceBackup,
                    ExceededLimit: true,
                    SampledFiles: fileCount,
                    SampledBytes: totalBytes,
                    $"Git 仓库体量过大（{reason}，已扫描 {fileCount} 文件 / {FormatMb(totalBytes)}），自动切换为原地局部备份模式（串行执行）。");
            }
        }

        return new WorkspaceSizeProbeResult(
            Enum_WorkspaceIsolationMode.Isolated,
            ExceededLimit: false,
            SampledFiles: fileCount,
            SampledBytes: totalBytes,
            $"Git 仓库体量在 Worktree 阈值内（{fileCount} 个已跟踪文件 / {FormatMb(totalBytes)}）。");
    }

    private static long GetTrackedFileDiskLength(string repoRoot, string relPath)
    {
        try
        {
            string fullPath = Path.Combine(repoRoot, relPath.Replace('/', Path.DirectorySeparatorChar));
            FileInfo fi = new(fullPath);
            if (!fi.Exists || !string.IsNullOrEmpty(fi.LinkTarget) || (fi.Attributes & FileAttributes.ReparsePoint) != 0)
            {
                return 0;
            }

            return fi.Length;
        }
        catch
        {
            return 0;
        }
    }

    private static void TryAddInRepoSubdirExclusion(string repoRoot, string candidateDir, List<string> patterns)
    {
        string fullCandidate = Path.GetFullPath(candidateDir);
        string prefix = repoRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar) + Path.DirectorySeparatorChar;
        StringComparison cmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
        if (fullCandidate.StartsWith(prefix, cmp))
        {
            string rel = ScopePathMatcher.NormalizePath(Path.GetRelativePath(repoRoot, fullCandidate), allowTrailingSlash: true);
            if (!string.IsNullOrEmpty(rel))
            {
                patterns.Add(rel.EndsWith('/') ? rel : $"{rel}/");
            }
        }
    }

    private static string NormalizeDirectoryPath(string path)
    {
        string full = Path.GetFullPath(path);
        string root = Path.GetPathRoot(full) ?? string.Empty;
        return string.Equals(full, root, StringComparison.OrdinalIgnoreCase)
            ? full
            : full.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
    }

    private static string FormatMb(long bytes) => $"{bytes / (1024.0 * 1024.0):F1} MB";

    private static async Task<string> SafeReadStderrAsync(StreamReader stderr, CancellationToken ct)
    {
        try
        {
            return await stderr.ReadToEndAsync(ct).ConfigureAwait(false);
        }
        catch
        {
            return string.Empty;
        }
    }

    private static void TryKillProcess(Process process)
    {
        try
        {
            if (!process.HasExited)
            {
                process.Kill(entireProcessTree: true);
            }
        }
        catch
        {
            // 忽略进程清理异常。
        }
    }

    internal sealed class SnapshotLimitExceededException(string message) : InvalidOperationException(message);
}
