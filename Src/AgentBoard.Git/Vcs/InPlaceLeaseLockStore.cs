using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;

namespace AgentBoard.Git.Vcs;

internal enum InPlaceManifestState
{
    Missing = 0,
    Active = 1,
    Released = 2
}

/// <summary>
/// 轻量组合式原地工作区串行占锁存储：
/// 统一 Git / SVN / Directory 三套原地备份模式的内存占位、磁盘原子标记文件读写、
/// 占锁冲突检测与幂等释放状态机，消除重复实现。
/// </summary>
internal sealed class InPlaceLeaseLockStore
{
    public const string DIRECTORY_MARKER_FILE = "active-inplace.json";
    public const string SVN_MARKER_FILE = "active-svn-inplace.json";
    public const string GIT_MARKER_FILE = "active-git-inplace.json";

    public static readonly string[] AllKnownMarkerFileNames =
    [
        DIRECTORY_MARKER_FILE,
        SVN_MARKER_FILE,
        GIT_MARKER_FILE
    ];

    private readonly BoardProjectConfig _config;
    private readonly string _markerFileName;
    private readonly Lock _lock = new();
    private long? _activeTaskId;

    public InPlaceLeaseLockStore(BoardProjectConfig config, string markerFileName)
    {
        _config = config;
        _markerFileName = markerFileName;
    }

    public string GetMarkerPath()
    {
        string dir = Path.Combine(_config.ResolveDataDirectoryPath(), "vcs-snapshots");
        Directory.CreateDirectory(dir);
        return Path.Combine(dir, _markerFileName);
    }

    public bool HasInMemoryActiveTask => _activeTaskId.HasValue;

    public bool TryGetActiveHolder(Func<long, InPlaceManifestState> manifestStateResolver, out long holderTaskId)
    {
        lock (_lock)
        {
            if (_activeTaskId.HasValue)
            {
                if (manifestStateResolver(_activeTaskId.Value) == InPlaceManifestState.Active)
                {
                    holderTaskId = _activeTaskId.Value;
                    return true;
                }
            }

            if (TryReadActiveMarkerUnsafe(out long diskId) &&
                manifestStateResolver(diskId) == InPlaceManifestState.Active)
            {
                _activeTaskId = diskId;
                holderTaskId = diskId;
                return true;
            }
        }

        holderTaskId = 0;
        return false;
    }

    public bool HasActiveLease(long taskId, Func<long, InPlaceManifestState> manifestStateResolver)
    {
        lock (_lock)
        {
            if (manifestStateResolver(taskId) != InPlaceManifestState.Active)
            {
                return false;
            }

            if (_activeTaskId == taskId)
            {
                return true;
            }

            if (TryReadActiveMarkerUnsafe(out long diskId) && diskId == taskId)
            {
                _activeTaskId = diskId;
                return true;
            }

            return false;
        }
    }

    public void Acquire(
        long taskId,
        Func<long, InPlaceManifestState> manifestStateResolver,
        Func<long, string> formatConflictMessage)
    {
        lock (_lock)
        {
            if (_activeTaskId.HasValue && _activeTaskId.Value != taskId)
            {
                InPlaceManifestState memState = manifestStateResolver(_activeTaskId.Value);
                if (memState != InPlaceManifestState.Released)
                {
                    throw new InvalidOperationException(formatConflictMessage(_activeTaskId.Value));
                }

                _activeTaskId = null;
            }

            if (TryReadActiveMarkerUnsafe(out long diskHolderId) && diskHolderId != taskId)
            {
                if (manifestStateResolver(diskHolderId) == InPlaceManifestState.Active)
                {
                    throw new InvalidOperationException(formatConflictMessage(diskHolderId));
                }
            }

            _activeTaskId = taskId;
            string markerPath = GetMarkerPath();
            WriteTextAtomic(
                markerPath,
                JsonSerializer.Serialize(new ActiveInPlaceMarker(taskId, DateTimeOffset.UtcNow), BoardJsonOptions.McpCompact));
        }
    }

    public void Release(long taskId)
    {
        lock (_lock)
        {
            if (_activeTaskId == taskId)
            {
                _activeTaskId = null;
            }

            if (TryReadActiveMarkerUnsafe(out long diskHolderId) && diskHolderId == taskId)
            {
                TryDeleteMarkerUnsafe();
            }
        }
    }

    public void ReleaseIfOwned(long taskId)
    {
        lock (_lock)
        {
            if (_activeTaskId == taskId || (TryReadActiveMarkerUnsafe(out long diskHolderId) && diskHolderId == taskId))
            {
                _activeTaskId = null;
                TryDeleteMarkerUnsafe();
            }
        }
    }

    public static void WriteTextAtomic(string targetPath, string content)
    {
        string? dir = Path.GetDirectoryName(targetPath);
        if (!string.IsNullOrEmpty(dir))
        {
            Directory.CreateDirectory(dir);
        }

        string tmp = $"{targetPath}.{Guid.NewGuid():N}.tmp";
        File.WriteAllText(tmp, content);
        File.Move(tmp, targetPath, overwrite: true);
    }

    public static bool TryReadActiveMarkerTaskId(string markerPath, out long taskId)
    {
        taskId = 0;
        if (!File.Exists(markerPath))
        {
            return false;
        }

        try
        {
            ActiveInPlaceMarker? marker = JsonSerializer.Deserialize<ActiveInPlaceMarker>(
                File.ReadAllText(markerPath),
                BoardJsonOptions.McpCompact);
            if (marker is not null && marker.TaskId > 0)
            {
                taskId = marker.TaskId;
                return true;
            }
        }
        catch
        {
            // 忽略损坏的占位标记文件。
        }

        return false;
    }

    private bool TryReadActiveMarkerUnsafe(out long taskId)
    {
        return TryReadActiveMarkerTaskId(GetMarkerPath(), out taskId);
    }

    private void TryDeleteMarkerUnsafe()
    {
        try
        {
            string markerPath = GetMarkerPath();
            if (File.Exists(markerPath))
            {
                File.Delete(markerPath);
            }
        }
        catch { }
    }

    private sealed record ActiveInPlaceMarker(long TaskId, DateTimeOffset CreatedAtUtc);
}
