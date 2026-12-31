using System.Collections.Concurrent;
using AgentBoard.Core.Services;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// 轻量组合式原地工作区 <see cref="FileSystemWatcher"/> 管理器：
/// 统一管理 SVN / Directory 原地模式下的脏路径追踪与句柄释放，确保 <see cref="Dispose"/> 彻底关闭全部 Windows 目录句柄。
/// </summary>
internal sealed class InPlaceFileWatcherRegistry : IDisposable
{
    public const int WATCHER_INTERNAL_BUFFER_SIZE_BYTES = 64 * 1024;

    private readonly ConcurrentDictionary<long, ConcurrentDictionary<string, byte>> _watchedDirtyPaths = new();
    private readonly ConcurrentDictionary<long, FileSystemWatcher> _watchers = new();
    private readonly ConcurrentDictionary<long, int> _overflowFlags = new();
    private readonly Lock _syncRoot = new();
    private int _disposed;

    public void Start(long taskId, string repoRoot, ScopePathMatcher.ScopeRuleSet ignoreRules, bool clearExistingDirty = true)
    {
        Stop(taskId, clearDirtyPaths: false);
        if (Volatile.Read(ref _disposed) != 0)
        {
            return;
        }

        ConcurrentDictionary<string, byte> dirtySet = _watchedDirtyPaths.GetOrAdd(
            taskId,
            _ => new ConcurrentDictionary<string, byte>(StringComparer.OrdinalIgnoreCase));
        if (clearExistingDirty)
        {
            dirtySet.Clear();
            _overflowFlags[taskId] = 0;
        }

        FileSystemWatcher? watcher = null;
        try
        {
            watcher = new FileSystemWatcher(repoRoot)
            {
                IncludeSubdirectories = true,
                NotifyFilter = NotifyFilters.FileName | NotifyFilters.LastWrite | NotifyFilters.Size
            };
            try
            {
                watcher.InternalBufferSize = WATCHER_INTERNAL_BUFFER_SIZE_BYTES;
            }
            catch
            {
                // 某些文件系统不支持扩大缓冲时保留默认缓冲，继续依赖 Error 事件与有界降级兜底。
            }

            void RecordPath(string fullPath)
            {
                try
                {
                    if (Directory.Exists(fullPath))
                    {
                        return;
                    }

                    string rel = ScopePathMatcher.NormalizePath(Path.GetRelativePath(repoRoot, fullPath), allowTrailingSlash: false);
                    if (!string.IsNullOrWhiteSpace(rel) &&
                        !string.Equals(rel, ".", StringComparison.Ordinal) &&
                        !string.Equals(rel, "..", StringComparison.Ordinal) &&
                        !rel.StartsWith("../", StringComparison.Ordinal) &&
                        !ignoreRules.IsMatch(rel))
                    {
                        dirtySet[rel] = 0;
                    }
                }
                catch { }
            }

            watcher.Created += (_, e) => RecordPath(e.FullPath);
            watcher.Changed += (_, e) => RecordPath(e.FullPath);
            watcher.Deleted += (_, e) => RecordPath(e.FullPath);
            watcher.Renamed += (_, e) =>
            {
                RecordPath(e.OldFullPath);
                RecordPath(e.FullPath);
            };
            watcher.Error += (_, _) => MarkOverflowed(taskId);
            watcher.EnableRaisingEvents = true;

            FileSystemWatcher? replaced = null;
            bool disposeNew = false;
            lock (_syncRoot)
            {
                if (Volatile.Read(ref _disposed) != 0)
                {
                    disposeNew = true;
                }
                else
                {
                    _watchers.TryGetValue(taskId, out replaced);
                    _watchers[taskId] = watcher;
                }
            }

            if (disposeNew)
            {
                DisposeWatcherSafe(watcher);
                return;
            }

            if (replaced is not null && !ReferenceEquals(replaced, watcher))
            {
                DisposeWatcherSafe(replaced);
            }
        }
        catch
        {
            if (watcher is not null)
            {
                DisposeWatcherSafe(watcher);
            }
            // 某些虚拟文件系统/句柄上限不支持 FileSystemWatcher 时标记溢出以启用有界补扫/fail-closed 兜底。
            MarkOverflowed(taskId);
        }
    }

    public bool HasOverflowed(long taskId)
    {
        return _overflowFlags.TryGetValue(taskId, out int flag) && flag != 0;
    }

    public void MarkOverflowed(long taskId)
    {
        _overflowFlags[taskId] = 1;
    }

    public int? GetActiveWatcherBufferSizeForDiagnostics(long taskId)
    {
        lock (_syncRoot)
        {
            return _watchers.TryGetValue(taskId, out FileSystemWatcher? watcher)
                ? watcher.InternalBufferSize
                : null;
        }
    }

    public void Stop(long taskId, bool clearDirtyPaths = false)
    {
        FileSystemWatcher? watcher = null;
        lock (_syncRoot)
        {
            _watchers.TryRemove(taskId, out watcher);
        }

        if (watcher is not null)
        {
            DisposeWatcherSafe(watcher);
        }

        if (clearDirtyPaths)
        {
            _watchedDirtyPaths.TryRemove(taskId, out _);
            _overflowFlags.TryRemove(taskId, out _);
        }
    }

    public void ClearDirtyPaths(long taskId)
    {
        _watchedDirtyPaths.TryRemove(taskId, out _);
        _overflowFlags.TryRemove(taskId, out _);
    }

    public void RemoveDirtyPaths(long taskId, IEnumerable<string> paths)
    {
        if (paths is null || !_watchedDirtyPaths.TryGetValue(taskId, out ConcurrentDictionary<string, byte>? dirtySet))
        {
            return;
        }

        foreach (string rawPath in paths)
        {
            string norm = ScopePathMatcher.NormalizePath(rawPath, allowTrailingSlash: false);
            if (!string.IsNullOrEmpty(norm))
            {
                dirtySet.TryRemove(norm, out _);
            }
        }
    }

    public bool TryGetDirtyPaths(long taskId, out ConcurrentDictionary<string, byte>? dirtyPaths)
    {
        return _watchedDirtyPaths.TryGetValue(taskId, out dirtyPaths);
    }

    public void Dispose()
    {
        List<FileSystemWatcher> toDispose = [];
        lock (_syncRoot)
        {
            Interlocked.Exchange(ref _disposed, 1);
            foreach (long taskId in _watchers.Keys.ToList())
            {
                if (_watchers.TryRemove(taskId, out FileSystemWatcher? watcher))
                {
                    toDispose.Add(watcher);
                }
            }
        }

        foreach (FileSystemWatcher watcher in toDispose)
        {
            DisposeWatcherSafe(watcher);
        }

        _watchedDirtyPaths.Clear();
        _overflowFlags.Clear();
    }

    private static void DisposeWatcherSafe(FileSystemWatcher watcher)
    {
        try
        {
            watcher.EnableRaisingEvents = false;
            watcher.Dispose();
        }
        catch { }
    }
}
