using System.Security.Cryptography;
using System.Text;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// 全 6-VCS 公共文件系统安全工具：统一路径越界拦截、只读属性清理、空父目录裁剪、安全目录清理、
/// 保时间戳拷贝、快照指纹计算与主仓防篡改快照摘要。
/// </summary>
internal static class VcsFileSystemHelper
{
    public static StringComparison PathComparison =>
        OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;

    public static string ResolveSafeTargetPath(string rootDir, string relativePath)
    {
        string normalized = ScopePathMatcher.NormalizeAndValidateScopePattern(relativePath).TrimEnd('/');
        string fullRoot = Path.GetFullPath(rootDir);
        string full = Path.GetFullPath(Path.Combine(fullRoot, normalized.Replace('/', Path.DirectorySeparatorChar)));
        string prefix = fullRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar) + Path.DirectorySeparatorChar;
        if (!full.StartsWith(prefix, PathComparison))
        {
            throw new InvalidOperationException($"越界路径被拦截：{relativePath}");
        }

        return full;
    }

    public static string NormalizeComparableDirectoryPath(string path)
    {
        string full = Path.GetFullPath(path);
        string root = Path.GetPathRoot(full) ?? string.Empty;
        return full.Length > root.Length
            ? full.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            : full;
    }

    public static bool IsStrictSubPath(string candidatePath, string parentRoot)
    {
        string fullCandidate = NormalizeComparableDirectoryPath(candidatePath);
        string fullParent = NormalizeComparableDirectoryPath(parentRoot);
        string prefix = fullParent.EndsWith(Path.DirectorySeparatorChar)
            ? fullParent
            : fullParent + Path.DirectorySeparatorChar;
        return fullCandidate.StartsWith(prefix, PathComparison) &&
               !string.Equals(fullCandidate, fullParent, PathComparison);
    }

    public static void ClearReadOnlyAttribute(string filePath)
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

    public static void CleanDirectorySafe(string path)
    {
        if (string.IsNullOrWhiteSpace(path) || !Directory.Exists(path))
        {
            return;
        }

        try
        {
            foreach (string file in Directory.EnumerateFiles(path, "*", SearchOption.AllDirectories))
            {
                ClearReadOnlyAttribute(file);
            }
            Directory.Delete(path, recursive: true);
        }
        catch { }
    }

    public static void CleanDirectorySafeIfNotRepoRoot(string? path, string repoRoot)
    {
        if (!string.IsNullOrWhiteSpace(path) &&
            !RepositorySizeProber.IsSameOrAncestorPath(path, repoRoot))
        {
            CleanDirectorySafe(path);
        }
    }

    public static void PruneEmptyParentDirectories(string? startDir, string stopRoot)
    {
        string fullStop = Path.GetFullPath(stopRoot).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        string? cur = startDir;
        while (!string.IsNullOrWhiteSpace(cur))
        {
            string fullCur = Path.GetFullPath(cur).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
            if (string.Equals(fullCur, fullStop, PathComparison) || RepositorySizeProber.IsSameOrAncestorPath(fullCur, fullStop))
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

    public static void CopyFilePreservingTimestamp(string sourcePath, string targetPath, long lastWriteTicksUtc)
    {
        string? parentDir = Path.GetDirectoryName(targetPath);
        if (!string.IsNullOrEmpty(parentDir))
        {
            Directory.CreateDirectory(parentDir);
        }

        if (File.Exists(targetPath))
        {
            ClearReadOnlyAttribute(targetPath);
        }

        File.Copy(sourcePath, targetPath, overwrite: true);
        ClearReadOnlyAttribute(targetPath);
        if (lastWriteTicksUtc > 0)
        {
            File.SetLastWriteTimeUtc(targetPath, new DateTime(lastWriteTicksUtc, DateTimeKind.Utc));
        }
    }

    public static bool DeleteFileAndPruneEmptyParents(string targetPath, string stopRoot)
    {
        if (!File.Exists(targetPath))
        {
            return false;
        }

        ClearReadOnlyAttribute(targetPath);
        File.Delete(targetPath);
        PruneEmptyParentDirectories(Path.GetDirectoryName(targetPath), stopRoot);
        return true;
    }

    public static async Task WriteBytesWithParentDirAsync(
        string targetPath,
        byte[] bytes,
        long lastWriteTicksUtc,
        bool preserveTimestamp,
        CancellationToken cancellationToken)
    {
        string? parentDir = Path.GetDirectoryName(targetPath);
        if (!string.IsNullOrEmpty(parentDir))
        {
            Directory.CreateDirectory(parentDir);
        }

        if (File.Exists(targetPath))
        {
            ClearReadOnlyAttribute(targetPath);
        }

        await File.WriteAllBytesAsync(targetPath, bytes, cancellationToken).ConfigureAwait(false);
        if (preserveTimestamp && lastWriteTicksUtc > 0)
        {
            File.SetLastWriteTimeUtc(targetPath, new DateTime(lastWriteTicksUtc, DateTimeKind.Utc));
        }
    }

    public static string ComputeSnapshotFingerprint(IEnumerable<VcsFileEntry> entries)
    {
        StringBuilder fpBuilder = new();
        foreach (VcsFileEntry entry in entries.OrderBy(e => e.RelativePath, StringComparer.OrdinalIgnoreCase))
        {
            fpBuilder.Append(entry.RelativePath)
                .Append('|')
                .Append(entry.ChangeKind)
                .Append('|')
                .Append(entry.Sha256 ?? "DELETED")
                .Append('\n');
        }

        return TaskGovernanceService.ComputeBytesSha256(Encoding.UTF8.GetBytes(fpBuilder.ToString()));
    }

    public static Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> BuildCheckpointDeltaMap(
        VcsCandidateSnapshot current,
        string workDir)
    {
        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> delta = new(StringComparer.OrdinalIgnoreCase);
        foreach ((string rel, VcsFileEntry entry) in current.Files)
        {
            if (entry.ChangeKind == VcsFileChangeKind.Deleted)
            {
                delta[rel] = new VcsCheckpointStore.CheckpointCaptureFile(
                    rel,
                    VcsFileChangeKind.Deleted,
                    null,
                    0,
                    0,
                    entry.BaselineSha256);
                continue;
            }

            string fullPath = ResolveSafeTargetPath(workDir, rel);
            if (!File.Exists(fullPath))
            {
                delta[rel] = new VcsCheckpointStore.CheckpointCaptureFile(
                    rel,
                    VcsFileChangeKind.Deleted,
                    null,
                    0,
                    0,
                    entry.BaselineSha256);
                continue;
            }

            FileInfo fi = new(fullPath);
            delta[rel] = new VcsCheckpointStore.CheckpointCaptureFile(
                rel,
                entry.ChangeKind,
                fullPath,
                fi.Length,
                fi.LastWriteTimeUtc.Ticks,
                entry.BaselineSha256,
                entry.Sha256);
        }

        return delta;
    }

    public static string ComputeMainWorkspaceFilesTamperGuard(
        string repositoryRoot,
        IReadOnlyList<TaskItem> effectiveSubtasks)
    {
        string repoRoot = Path.GetFullPath(repositoryRoot);
        string repoPrefix = repoRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar) + Path.DirectorySeparatorChar;
        StringBuilder sb = new();
        foreach (string relPath in effectiveSubtasks
            .SelectMany(s => s.ChangedFiles)
            .Select(f => ScopePathMatcher.NormalizePath(f, allowTrailingSlash: false))
            .Where(f => !string.IsNullOrEmpty(f))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .OrderBy(f => f, StringComparer.OrdinalIgnoreCase)
            .Take(200))
        {
            string fullPath = Path.GetFullPath(Path.Combine(repoRoot, relPath.Replace('/', Path.DirectorySeparatorChar)));
            if (!fullPath.StartsWith(repoPrefix, PathComparison))
            {
                continue;
            }

            if (File.Exists(fullPath))
            {
                string sha = TaskGovernanceService.ComputeFileSha256(fullPath);
                sb.Append(relPath).Append(':').Append(sha).Append('\n');
            }
            else
            {
                sb.Append(relPath).Append(":<missing>\n");
            }
        }

        return Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(sb.ToString())));
    }
}
