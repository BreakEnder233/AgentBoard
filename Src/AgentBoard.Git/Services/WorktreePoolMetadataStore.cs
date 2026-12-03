using System.Text.Json;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 槽位元数据持久化仓库：统一在 Worktree 根目录外的 .pool-meta 下安全读写槽位 JSON 状态，
/// 并负责定位与清理对应槽位的 git index.lock 残留。
/// </summary>
internal sealed class WorktreePoolMetadataStore
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        WriteIndented = true,
        PropertyNameCaseInsensitive = true
    };

    private readonly Lock _metaFileLock = new();

    public string EnsureMetadataRoot(string worktreeRoot)
    {
        string metaRoot = GetMetadataRoot(worktreeRoot);
        Directory.CreateDirectory(metaRoot);
        return metaRoot;
    }

    public WorktreePoolSlotMetadata Read(string worktreeRoot, string slotName)
    {
        string metaPath = GetMetadataFilePath(worktreeRoot, slotName);
        lock (_metaFileLock)
        {
            if (!File.Exists(metaPath))
            {
                return CreateFallbackDirtyMetadata(slotName);
            }

            try
            {
                string json = File.ReadAllText(metaPath);
                WorktreePoolSlotMetadata? parsed = JsonSerializer.Deserialize<WorktreePoolSlotMetadata>(json, JsonOptions);
                if (parsed is not null)
                {
                    if (string.IsNullOrWhiteSpace(parsed.SlotName))
                    {
                        parsed.SlotName = slotName;
                    }
                    return parsed;
                }
            }
            catch
            {
                // 元数据损坏时视为 Dirty 以触发全清重建。
            }

            return CreateFallbackDirtyMetadata(slotName);
        }
    }

    public void Write(string worktreeRoot, WorktreePoolSlotMetadata metadata)
    {
        lock (_metaFileLock)
        {
            string metaDir = GetMetadataRoot(worktreeRoot);
            Directory.CreateDirectory(metaDir);
            string metaPath = GetMetadataFilePath(worktreeRoot, metadata.SlotName);
            string tempPath = $"{metaPath}{WorktreePoolConsts.META_TEMP_FILE_EXTENSION}";
            string json = JsonSerializer.Serialize(metadata, JsonOptions);
            File.WriteAllText(tempPath, json);
            File.Move(tempPath, metaPath, overwrite: true);
        }
    }

    public void Delete(string worktreeRoot, string slotName)
    {
        string metaPath = GetMetadataFilePath(worktreeRoot, slotName);
        lock (_metaFileLock)
        {
            if (File.Exists(metaPath))
            {
                try
                {
                    File.Delete(metaPath);
                }
                catch
                {
                    // 忽略元数据删减短暂延迟。
                }
            }
        }
    }

    public void MarkQuarantined(string worktreeRoot, string slotName, long? taskId, string reason)
    {
        WorktreePoolSlotMetadata meta = Read(worktreeRoot, slotName);
        meta.SlotName = slotName;
        meta.Dirty = true;
        meta.Quarantined = true;
        meta.QuarantinedTaskId = taskId;
        meta.QuarantineReason = reason;
        meta.LastUpdatedUtc = DateTimeOffset.UtcNow;
        Write(worktreeRoot, meta);
    }

    public static void RemoveSlotIndexLock(string repositoryRoot, string slotPath, string slotName)
    {
        string gitFile = Path.Combine(slotPath, WorktreePoolConsts.GIT_FILE_NAME);
        if (File.Exists(gitFile))
        {
            try
            {
                string content = File.ReadAllText(gitFile);
                foreach (string line in content.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
                {
                    if (!line.StartsWith(WorktreePoolConsts.GIT_DIR_PREFIX, StringComparison.OrdinalIgnoreCase))
                    {
                        continue;
                    }

                    string rawGitDir = line[WorktreePoolConsts.GIT_DIR_PREFIX.Length..].Trim();
                    string resolvedGitDir = Path.IsPathRooted(rawGitDir)
                        ? rawGitDir
                        : Path.GetFullPath(Path.Combine(slotPath, rawGitDir));
                    string lockFile = Path.Combine(resolvedGitDir, WorktreePoolConsts.INDEX_LOCK_FILE_NAME);
                    if (File.Exists(lockFile))
                    {
                        File.Delete(lockFile);
                    }
                }
            }
            catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
            {
                throw;
            }
            catch
            {
                // 忽略解析异常，继续尝试标准 worktrees 目录。
            }
        }

        string fallbackLock = Path.Combine(
            repositoryRoot,
            WorktreePoolConsts.GIT_FILE_NAME,
            WorktreePoolConsts.GIT_WORKTREES_FOLDER,
            slotName,
            WorktreePoolConsts.INDEX_LOCK_FILE_NAME);
        if (File.Exists(fallbackLock))
        {
            File.Delete(fallbackLock);
        }
    }

    private static WorktreePoolSlotMetadata CreateFallbackDirtyMetadata(string slotName)
    {
        return new WorktreePoolSlotMetadata
        {
            SlotName = slotName,
            Dirty = true,
            LastUpdatedUtc = DateTimeOffset.UtcNow
        };
    }

    private static string GetMetadataRoot(string worktreeRoot)
    {
        string normalized = Path.GetFullPath(worktreeRoot).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        return Path.Combine(normalized, WorktreePoolConsts.POOL_META_FOLDER);
    }

    private static string GetMetadataFilePath(string worktreeRoot, string slotName)
    {
        return Path.Combine(GetMetadataRoot(worktreeRoot), $"{slotName}{WorktreePoolConsts.META_FILE_EXTENSION}");
    }
}
