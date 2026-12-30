using System.Text;
using AgentBoard.Core.Constants;

namespace AgentBoard.Core.Services;

/// <summary>
/// 长工单需求说明的外置落盘助手（写入工单存储空间的 <c>.internal/task-spec.md</c>）：
/// - 短描述（UTF-8 &lt;= <see cref="BoardCoreConsts.WORKFLOW_DESCRIPTION_INLINE_MAX_BYTES"/>）零磁盘 I/O，直接返回 <c>null</c>；
/// - 已有内容一致时跳过重写（使用 <c>FileShare.ReadWrite | FileShare.Delete</c> 并发安全比对）；
/// - 写入采用同目录 <c>.tmp.&lt;guid&gt;</c> + <c>File.Move(..., overwrite: true)</c> 原子替换；
/// - 任意 I/O 异常均 fail-soft 返回 <c>null</c>，由调用方降级为 <c>agentboard task get</c> 指针，绝不中断步骤派发。
/// </summary>
public static class TaskSpecFileStore
{
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);

    public static string? EnsureWrittenIfLong(string? storageDirPath, string? description)
    {
        if (string.IsNullOrWhiteSpace(storageDirPath) || string.IsNullOrEmpty(description))
        {
            return null;
        }

        byte[] expectedBytes = Utf8NoBom.GetBytes(description);
        if (expectedBytes.Length <= BoardCoreConsts.WORKFLOW_DESCRIPTION_INLINE_MAX_BYTES)
        {
            return null;
        }

        string? tempPath = null;
        try
        {
            string trimmedStorageDir = storageDirPath.Trim();
            string internalDir = Path.Combine(trimmedStorageDir, BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME);
            string targetPath = Path.Combine(internalDir, BoardCoreConsts.TASK_SPEC_INTERNAL_FILE_NAME);
            string normalizedTargetPath = targetPath.Replace('\\', '/');

            if (TryReadExistingBytesShared(targetPath, out byte[]? existingBytes)
                && existingBytes is not null
                && existingBytes.AsSpan().SequenceEqual(expectedBytes))
            {
                return normalizedTargetPath;
            }

            Directory.CreateDirectory(internalDir);
            tempPath = Path.Combine(
                internalDir,
                $"{BoardCoreConsts.TASK_SPEC_INTERNAL_FILE_NAME}.tmp.{Guid.NewGuid():N}");

            using (FileStream fs = new(tempPath, FileMode.CreateNew, FileAccess.Write, FileShare.None))
            {
                fs.Write(expectedBytes, 0, expectedBytes.Length);
                fs.Flush();
            }

            try
            {
                File.Move(tempPath, targetPath, overwrite: true);
                tempPath = null;
                return normalizedTargetPath;
            }
            catch
            {
                // 并发进程/线程可能刚完成相同内容替换，复检一次内容一致仍视为成功
                if (TryReadExistingBytesShared(targetPath, out byte[]? racedBytes)
                    && racedBytes is not null
                    && racedBytes.AsSpan().SequenceEqual(expectedBytes))
                {
                    return normalizedTargetPath;
                }

                return null;
            }
        }
        catch
        {
            return null;
        }
        finally
        {
            TryDeleteQuietly(tempPath);
        }
    }

    private static bool TryReadExistingBytesShared(string path, out byte[]? bytes)
    {
        bytes = null;
        if (!File.Exists(path))
        {
            return false;
        }

        try
        {
            using FileStream fs = new(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete);
            using MemoryStream ms = new();
            fs.CopyTo(ms);
            bytes = ms.ToArray();
            return true;
        }
        catch
        {
            return false;
        }
    }

    private static void TryDeleteQuietly(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
        {
            return;
        }

        try
        {
            if (File.Exists(path))
            {
                File.Delete(path);
            }
        }
        catch
        {
            // 忽略临时文件清理异常。
        }
    }
}
