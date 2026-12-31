using System.Collections.Concurrent;
using System.Security.Cryptography;
using System.Text;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// 全 6-VCS 公共文件系统安全工具：统一路径越界拦截、只读属性清理、空父目录裁剪、安全目录清理、
/// 原子写/共享读/移动重试、保时间戳拷贝、快照指纹计算与主仓防篡改快照摘要。
/// </summary>
internal static class VcsFileSystemHelper
{
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);
    private const int DEFAULT_IO_RETRY_ATTEMPTS = 16;

    public static StringComparison PathComparison =>
        OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;

    /// <summary>
    /// 原子写文本：先落盘唯一 <c>.tmp</c> 临时文件再带 Windows 共享重试执行 <see cref="MoveFileWithRetry"/>，
    /// 无论成功或失败均在 <c>finally</c> 清理残留临时文件。
    /// </summary>
    public static void WriteTextAtomicWithRetry(
        string targetPath,
        string content,
        Encoding? encoding = null,
        int maxAttempts = DEFAULT_IO_RETRY_ATTEMPTS)
    {
        string? dir = Path.GetDirectoryName(targetPath);
        if (!string.IsNullOrEmpty(dir))
        {
            Directory.CreateDirectory(dir);
        }

        string tmpPath = $"{targetPath}.{Guid.NewGuid():N}.tmp";
        try
        {
            File.WriteAllText(tmpPath, content, encoding ?? Utf8NoBom);
            MoveFileWithRetry(tmpPath, targetPath, overwrite: true, maxAttempts);
        }
        finally
        {
            TryDeleteFileQuietly(tmpPath);
        }
    }

    /// <summary>
    /// 共享读文本：以 <see cref="FileShare.ReadWrite"/> | <see cref="FileShare.Delete"/> 打开并带短暂退避重试，
    /// 防止 Windows 并发原子替换或杀软扫描瞬间触发共享锁异常。
    /// </summary>
    public static string ReadAllTextSharedWithRetry(
        string filePath,
        Encoding? encoding = null,
        int maxAttempts = DEFAULT_IO_RETRY_ATTEMPTS)
    {
        int attempts = Math.Max(1, maxAttempts);
        for (int attempt = 0; ; attempt++)
        {
            try
            {
                using FileStream stream = new(
                    filePath,
                    FileMode.Open,
                    FileAccess.Read,
                    FileShare.ReadWrite | FileShare.Delete);
                using StreamReader reader = new(stream, encoding ?? Encoding.UTF8, detectEncodingFromByteOrderMarks: true);
                return reader.ReadToEnd();
            }
            catch (Exception ex) when (ex is FileNotFoundException or DirectoryNotFoundException)
            {
                throw;
            }
            catch (Exception ex) when ((ex is IOException or UnauthorizedAccessException) && attempt + 1 < attempts)
            {
                Thread.Sleep(ComputeRetryDelayMs(attempt));
            }
        }
    }

    /// <summary>
    /// 带短暂退避重试的文件替换移动，容忍 Windows 瞬时句柄占用或只读目标文件。
    /// </summary>
    public static void MoveFileWithRetry(
        string sourcePath,
        string destinationPath,
        bool overwrite = true,
        int maxAttempts = DEFAULT_IO_RETRY_ATTEMPTS)
    {
        int attempts = Math.Max(1, maxAttempts);
        for (int attempt = 0; ; attempt++)
        {
            try
            {
                if (overwrite && File.Exists(destinationPath))
                {
                    ClearReadOnlyAttribute(destinationPath);
                }

                File.Move(sourcePath, destinationPath, overwrite);
                return;
            }
            catch (Exception ex) when (ex is FileNotFoundException or DirectoryNotFoundException)
            {
                throw;
            }
            catch (Exception ex) when ((ex is IOException or UnauthorizedAccessException) && attempt + 1 < attempts)
            {
                Thread.Sleep(ComputeRetryDelayMs(attempt));
            }
        }
    }

    private static int ComputeRetryDelayMs(int attempt)
    {
        int baseDelay = Math.Min(200, 15 * (1 << Math.Min(attempt, 4)));
        int jitter = Random.Shared.Next(0, Math.Max(8, baseDelay / 3));
        return baseDelay + jitter;
    }

    private static void TryDeleteFileQuietly(string filePath)
    {
        try
        {
            if (File.Exists(filePath))
            {
                ClearReadOnlyAttribute(filePath);
                File.Delete(filePath);
            }
        }
        catch { }
    }

    /// <summary>
    /// <see cref="RefCountedAsyncLock"/> 持锁 RAII 句柄：释放时严格先释放信号量再归还引用计数，杜绝竞态销毁。
    /// </summary>
    internal sealed class RefCountedLockHandle : IDisposable
    {
        private RefCountedAsyncLock? _lock;

        public RefCountedLockHandle(RefCountedAsyncLock gate)
        {
            _lock = gate;
        }

        public RefCountedAsyncLock Gate => _lock ?? throw new ObjectDisposedException(nameof(RefCountedLockHandle));

        public void Dispose()
        {
            RefCountedAsyncLock? gate = Interlocked.Exchange(ref _lock, null);
            if (gate is not null)
            {
                gate.ReleaseSemaphore();
                gate.ReleaseRef();
            }
        }
    }

    public static async Task<RefCountedLockHandle> AcquireAsync(
        RefCountedAsyncLock gate,
        CancellationToken cancellationToken)
    {
        if (!gate.TryAddRef())
        {
            throw new ObjectDisposedException(nameof(RefCountedAsyncLock));
        }

        try
        {
            await gate.WaitAsync(cancellationToken).ConfigureAwait(false);
            return new RefCountedLockHandle(gate);
        }
        catch
        {
            gate.ReleaseRef();
            throw;
        }
    }

    public static async Task<RefCountedLockHandle> AcquireKeyedAsync<TKey>(
        ConcurrentDictionary<TKey, RefCountedAsyncLock> table,
        TKey key,
        CancellationToken cancellationToken) where TKey : notnull
    {
        while (true)
        {
            RefCountedAsyncLock gate = table.GetOrAdd(key, static _ => new RefCountedAsyncLock());
            if (!gate.TryAddRef())
            {
                table.TryRemove(new KeyValuePair<TKey, RefCountedAsyncLock>(key, gate));
                continue;
            }

            try
            {
                await gate.WaitAsync(cancellationToken).ConfigureAwait(false);
                return new RefCountedLockHandle(gate);
            }
            catch
            {
                gate.ReleaseRef();
                throw;
            }
        }
    }

    public static RefCountedLockHandle AcquireKeyedSync<TKey>(
        ConcurrentDictionary<TKey, RefCountedAsyncLock> table,
        TKey key) where TKey : notnull
    {
        while (true)
        {
            RefCountedAsyncLock gate = table.GetOrAdd(key, static _ => new RefCountedAsyncLock());
            if (!gate.TryAddRef())
            {
                table.TryRemove(new KeyValuePair<TKey, RefCountedAsyncLock>(key, gate));
                continue;
            }

            try
            {
                gate.WaitAsync(CancellationToken.None).GetAwaiter().GetResult();
                return new RefCountedLockHandle(gate);
            }
            catch
            {
                gate.ReleaseRef();
                throw;
            }
        }
    }

    public static void RetireKeyed<TKey>(
        ConcurrentDictionary<TKey, RefCountedAsyncLock> table,
        TKey key,
        RefCountedAsyncLock? expectedGate = null) where TKey : notnull
    {
        if (expectedGate is not null)
        {
            if (table.TryRemove(new KeyValuePair<TKey, RefCountedAsyncLock>(key, expectedGate)))
            {
                expectedGate.RetireAndDisposeIfUnreferenced();
            }
            return;
        }

        if (table.TryRemove(key, out RefCountedAsyncLock? removed))
        {
            removed.RetireAndDisposeIfUnreferenced();
        }
    }

    public static void RetireAllKeyed<TKey>(ConcurrentDictionary<TKey, RefCountedAsyncLock> table) where TKey : notnull
    {
        foreach (TKey key in table.Keys.ToList())
        {
            if (table.TryRemove(key, out RefCountedAsyncLock? removed))
            {
                removed.RetireAndDisposeIfUnreferenced();
            }
        }
    }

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
