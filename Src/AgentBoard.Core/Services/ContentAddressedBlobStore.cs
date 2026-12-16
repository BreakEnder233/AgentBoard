using System.Runtime.InteropServices;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;

namespace AgentBoard.Core.Services;

/// <summary>
/// 内容寻址 Blob 存储（CAS）：超过阈值（16 KB）的附件/工件经 SHA-256 落入 data/blobs/&lt;sha[0..2]&gt;/&lt;sha&gt;，
/// 目标工单目录通过文件系统硬链接共享物理存储块；覆盖写入前先解除旧链接，防止原地写穿共享 Blob。
/// </summary>
internal sealed class ContentAddressedBlobStore
{
    private const int SHA_LOCK_BUCKETS = 64;
    private readonly string _blobsRoot;
    private readonly object[] _shaLocks = Enumerable.Range(0, SHA_LOCK_BUCKETS).Select(_ => new object()).ToArray();

    public ContentAddressedBlobStore(BoardProjectConfig config)
    {
        ArgumentNullException.ThrowIfNull(config);
        _blobsRoot = Path.GetFullPath(Path.Combine(config.ResolveDataDirectoryPath(), AttachmentConsts.CAS_BLOBS_SUBDIR));
    }

    public string BlobsRootPath => _blobsRoot;

    public string? TryResolveBlobPath(string? sha256)
    {
        if (!IsValidSha256Hex(sha256))
        {
            return null;
        }

        string lower = sha256!.Trim().ToLowerInvariant();
        return Path.Combine(_blobsRoot, lower[..2], lower);
    }

    public void ExecuteLockedForSha(string? sha256, Action action)
    {
        ArgumentNullException.ThrowIfNull(action);
        ExecuteLockedForSha(sha256, () =>
        {
            action();
            return 0;
        });
    }

    public T ExecuteLockedForSha<T>(string? sha256, Func<T> action)
    {
        ArgumentNullException.ThrowIfNull(action);
        if (!IsValidSha256Hex(sha256))
        {
            return action();
        }

        string normalizedSha = sha256!.Trim().ToLowerInvariant();
        lock (GetShaLock(normalizedSha))
        {
            return action();
        }
    }

    public static void ClearReadOnlyAndDelete(string fullPath)
    {
        if (string.IsNullOrWhiteSpace(fullPath) || !File.Exists(fullPath))
        {
            return;
        }

        try
        {
            FileAttributes attrs = File.GetAttributes(fullPath);
            if ((attrs & FileAttributes.ReadOnly) != 0)
            {
                File.SetAttributes(fullPath, attrs & ~FileAttributes.ReadOnly);
            }
        }
        catch
        {
            // 尽力清除只读位，交由后续 File.Delete 执行实际删除。
        }

        File.Delete(fullPath);
    }

    public void WriteFileWithCas(string targetFullPath, byte[] data, string sha256, bool allowHardLink = true)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(targetFullPath);
        ArgumentNullException.ThrowIfNull(data);

        string fullTarget = Path.GetFullPath(targetFullPath);
        string? targetDir = Path.GetDirectoryName(fullTarget);
        if (!string.IsNullOrWhiteSpace(targetDir))
        {
            Directory.CreateDirectory(targetDir);
        }

        // 关键不变量（unlink-before-overwrite）：写入或建立硬链接前必须先删除旧路径目录项，
        // 避免通过句柄原地覆写共享 CAS Blob 从而污染其他工单的历史附件。
        ClearReadOnlyAndDelete(fullTarget);

        if (!allowHardLink || data.LongLength <= AttachmentConsts.CAS_DEDUP_THRESHOLD_BYTES || !IsValidSha256Hex(sha256))
        {
            File.WriteAllBytes(fullTarget, data);
            return;
        }

        string? blobPath = TryResolveBlobPath(sha256);
        if (string.IsNullOrWhiteSpace(blobPath))
        {
            File.WriteAllBytes(fullTarget, data);
            return;
        }

        ExecuteLockedForSha(sha256, () =>
        {
            EnsureBlobExists(blobPath, data);

            if (!TryCreateHardLink(fullTarget, blobPath))
            {
                File.Copy(blobPath, fullTarget, overwrite: false);
                TryClearReadOnlyAttribute(fullTarget);
            }
        });
    }

    public bool TryGarbageCollectBlob(string? sha256, Func<string, bool> isStillReferenced)
    {
        ArgumentNullException.ThrowIfNull(isStillReferenced);
        string? blobPath = TryResolveBlobPath(sha256);
        if (string.IsNullOrWhiteSpace(blobPath))
        {
            return false;
        }

        string normalizedSha = sha256!.Trim().ToLowerInvariant();
        return ExecuteLockedForSha(normalizedSha, () =>
        {
            try
            {
                if (isStillReferenced(normalizedSha))
                {
                    if (File.Exists(blobPath))
                    {
                        EnsureFileReadOnly(blobPath);
                    }
                    return false;
                }

                if (File.Exists(blobPath))
                {
                    ClearReadOnlyAndDelete(blobPath);
                    TryDeleteEmptyShardDir(Path.GetDirectoryName(blobPath));
                    return true;
                }
            }
            catch
            {
                // 尽力清理，文件被占用时留待后续周期回收，不阻断主流程。
            }

            return false;
        });
    }

    private static void EnsureBlobExists(string blobPath, byte[] data)
    {
        if (File.Exists(blobPath))
        {
            EnsureFileReadOnly(blobPath);
            return;
        }

        string? shardDir = Path.GetDirectoryName(blobPath);
        if (!string.IsNullOrWhiteSpace(shardDir))
        {
            Directory.CreateDirectory(shardDir);
        }

        string tempPath = $"{blobPath}.{Guid.NewGuid():N}.tmp";
        try
        {
            File.WriteAllBytes(tempPath, data);
            EnsureFileReadOnly(tempPath);
            try
            {
                File.Move(tempPath, blobPath, overwrite: false);
                EnsureFileReadOnly(blobPath);
            }
            catch (IOException) when (File.Exists(blobPath))
            {
                // 并发线程/进程已落盘相同内容，安全保留现有 Blob 并确保持有只读属性。
                EnsureFileReadOnly(blobPath);
            }
        }
        finally
        {
            try
            {
                ClearReadOnlyAndDelete(tempPath);
            }
            catch
            {
                // 忽略临时文件删除失败。
            }
        }
    }

    private object GetShaLock(string normalizedSha)
    {
        if (normalizedSha.Length >= 2 &&
            int.TryParse(normalizedSha.AsSpan(0, 2), System.Globalization.NumberStyles.HexNumber, null, out int bucket))
        {
            return _shaLocks[bucket % SHA_LOCK_BUCKETS];
        }

        return _shaLocks[0];
    }

    private static void EnsureFileReadOnly(string fullPath)
    {
        try
        {
            FileAttributes attrs = File.GetAttributes(fullPath);
            if ((attrs & FileAttributes.ReadOnly) == 0)
            {
                File.SetAttributes(fullPath, attrs | FileAttributes.ReadOnly);
            }
        }
        catch
        {
            // 尽力保护共享 Blob 只读属性，不支持的文件系统不阻断写入。
        }
    }

    private static void TryClearReadOnlyAttribute(string fullPath)
    {
        try
        {
            FileAttributes attrs = File.GetAttributes(fullPath);
            if ((attrs & FileAttributes.ReadOnly) != 0)
            {
                File.SetAttributes(fullPath, attrs & ~FileAttributes.ReadOnly);
            }
        }
        catch
        {
            // 忽略副本只读位清理异常。
        }
    }

    private static bool TryCreateHardLink(string linkPath, string existingFilePath)
    {
        try
        {
            if (OperatingSystem.IsWindows())
            {
                return CreateHardLinkW(linkPath, existingFilePath, IntPtr.Zero);
            }

            if (OperatingSystem.IsLinux() || OperatingSystem.IsMacOS() || OperatingSystem.IsFreeBSD())
            {
                return PosixLink(existingFilePath, linkPath) == 0;
            }

            return false;
        }
        catch
        {
            return false;
        }
    }

    private static void TryDeleteEmptyShardDir(string? shardDir)
    {
        if (string.IsNullOrWhiteSpace(shardDir) || !Directory.Exists(shardDir))
        {
            return;
        }

        try
        {
            if (!Directory.EnumerateFileSystemEntries(shardDir).Any())
            {
                Directory.Delete(shardDir, recursive: false);
            }
        }
        catch
        {
            // 忽略并发写入或非空异常。
        }
    }

    private static bool IsValidSha256Hex(string? sha256)
    {
        if (string.IsNullOrWhiteSpace(sha256))
        {
            return false;
        }

        string trimmed = sha256.Trim();
        if (trimmed.Length != 64)
        {
            return false;
        }

        foreach (char c in trimmed)
        {
            if (!Uri.IsHexDigit(c))
            {
                return false;
            }
        }

        return true;
    }

    [DllImport("kernel32.dll", ExactSpelling = true, CharSet = CharSet.Unicode, SetLastError = true)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool CreateHardLinkW(string lpFileName, string lpExistingFileName, IntPtr lpSecurityAttributes);

    [DllImport("libc", EntryPoint = "link", ExactSpelling = true, SetLastError = true)]
    private static extern int PosixLink([MarshalAs(UnmanagedType.LPUTF8Str)] string oldpath, [MarshalAs(UnmanagedType.LPUTF8Str)] string newpath);
}
