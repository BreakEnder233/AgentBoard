using System.Collections.Concurrent;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// 实时会话状态探测与 TTL/单飞（in-flight deduplication）缓存协作者：
/// 避免高频看板详情轮询反复穿透底层 Harness 适配器，同时支持快速超时降级返回陈旧缓存。
/// </summary>
public sealed class LiveSessionStatusProbeCache
{
    private sealed record CachedLiveSessionStatus(AdapterSessionStatus? Status, DateTimeOffset FetchedAtUtc);

    private static readonly TimeSpan DefaultLiveStatusCacheTtl = TimeSpan.FromSeconds(10);
    private static readonly TimeSpan DefaultFastLiveStatusTimeout = TimeSpan.FromMilliseconds(350);
    private static readonly TimeSpan DefaultProbeTimeout = TimeSpan.FromSeconds(4);
    private const int DefaultMaxLiveStatusCacheEntries = 256;

    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly TimeSpan _cacheTtl;
    private readonly TimeSpan _defaultFastTimeout;
    private readonly TimeSpan _probeTimeout;
    private readonly int _maxCacheEntries;
    private readonly Func<DateTimeOffset> _utcNow;
    private readonly ConcurrentDictionary<string, CachedLiveSessionStatus> _liveStatusCache = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, Task<AdapterSessionStatus?>> _inFlightLiveStatusChecks = new(StringComparer.Ordinal);

    public LiveSessionStatusProbeCache(
        HarnessAdapterRegistry adapterRegistry,
        TimeSpan? cacheTtl = null,
        TimeSpan? defaultFastTimeout = null,
        TimeSpan? probeTimeout = null,
        int maxCacheEntries = DefaultMaxLiveStatusCacheEntries,
        Func<DateTimeOffset>? utcNow = null)
    {
        _adapterRegistry = adapterRegistry ?? throw new ArgumentNullException(nameof(adapterRegistry));
        _cacheTtl = cacheTtl ?? DefaultLiveStatusCacheTtl;
        _defaultFastTimeout = defaultFastTimeout ?? DefaultFastLiveStatusTimeout;
        _probeTimeout = probeTimeout ?? DefaultProbeTimeout;
        _maxCacheEntries = Math.Max(1, maxCacheEntries);
        _utcNow = utcNow ?? (static () => DateTimeOffset.UtcNow);
    }

    public async Task<AdapterSessionStatus?> TryGetLiveSessionStatusAsync(TaskItem task, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(task.SessionId))
        {
            return null;
        }

        string resolvedAdapterName = TaskBoardService.ResolveCurrentSessionAdapter(task);
        return await TryGetLiveSessionStatusForSessionAsync(resolvedAdapterName, task.SessionId, cancellationToken)
            .ConfigureAwait(false);
    }

    public async Task<AdapterSessionStatus?> TryGetLiveSessionStatusForSessionAsync(
        string adapterName,
        string sessionId,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(adapterName) || string.IsNullOrWhiteSpace(sessionId))
        {
            return null;
        }

        string cacheKey = BuildLiveStatusCacheKey(adapterName, sessionId);
        try
        {
            IHarnessAdapter adapter = _adapterRegistry.Resolve(adapterName);
            if (!adapter.IsAvailable)
            {
                return null;
            }

            AdapterSessionStatus? status = await adapter.GetSessionStatusAsync(sessionId, cancellationToken).ConfigureAwait(false);
            CacheLiveSessionStatus(cacheKey, status, _utcNow());
            return status;
        }
        catch
        {
            return null;
        }
    }

    public async Task<AdapterSessionStatus?> TryGetLiveSessionStatusFastAsync(
        TaskItem task,
        CancellationToken cancellationToken,
        TimeSpan? timeout = null)
    {
        if (!ShouldProbeLiveSessionForDetail(task))
        {
            return null;
        }

        string resolvedAdapterName = TaskBoardService.ResolveCurrentSessionAdapter(task);
        string cacheKey = BuildLiveStatusCacheKey(resolvedAdapterName, task.SessionId!);
        DateTimeOffset now = _utcNow();
        if (_liveStatusCache.TryGetValue(cacheKey, out CachedLiveSessionStatus? cached)
            && now - cached.FetchedAtUtc <= _cacheTtl)
        {
            return cached.Status;
        }

        Task<AdapterSessionStatus?> probeTask = _inFlightLiveStatusChecks.GetOrAdd(
            cacheKey,
            _ => ProbeAndCacheLiveStatusAsync(task, cacheKey));

        TimeSpan effectiveTimeout = timeout ?? _defaultFastTimeout;
        if (effectiveTimeout <= TimeSpan.Zero)
        {
            if (probeTask.IsCompleted)
            {
                return await probeTask.ConfigureAwait(false);
            }

            return cached?.Status;
        }

        Task completed = await Task.WhenAny(
            probeTask,
            Task.Delay(effectiveTimeout, cancellationToken)).ConfigureAwait(false);

        if (completed == probeTask)
        {
            return await probeTask.ConfigureAwait(false);
        }

        return cached?.Status;
    }

    public async Task<AdapterSubagentActivity?> TryGetSubagentActivityAsync(TaskItem task, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(task.SessionId))
        {
            return null;
        }

        try
        {
            IHarnessAdapter adapter = _adapterRegistry.Resolve(TaskBoardService.ResolveCurrentSessionAdapter(task));
            if (!adapter.IsAvailable)
            {
                return null;
            }

            return await adapter.GetSubagentActivityAsync(task.SessionId, cancellationToken).ConfigureAwait(false);
        }
        catch
        {
            return null;
        }
    }

    public static bool ShouldProbeLiveSessionForDetail(TaskItem task)
    {
        if (task.IsArchived || string.IsNullOrWhiteSpace(task.SessionId))
        {
            return false;
        }

        return task.Status is Enum_TaskStatus.Planning
            or Enum_TaskStatus.PlanReady
            or Enum_TaskStatus.Running
            or Enum_TaskStatus.Waiting
            or Enum_TaskStatus.MergeQueued
            or Enum_TaskStatus.Failed;
    }

    public static string BuildLiveStatusCacheKey(string? adapterName, string sessionId)
    {
        return $"{adapterName ?? string.Empty}|{sessionId}";
    }

    private async Task<AdapterSessionStatus?> ProbeAndCacheLiveStatusAsync(TaskItem task, string cacheKey)
    {
        using CancellationTokenSource cts = new(_probeTimeout);
        try
        {
            IHarnessAdapter adapter = _adapterRegistry.Resolve(TaskBoardService.ResolveCurrentSessionAdapter(task));
            if (!adapter.IsAvailable || string.IsNullOrWhiteSpace(task.SessionId))
            {
                return null;
            }

            AdapterSessionStatus? status = await adapter.GetSessionStatusAsync(task.SessionId, cts.Token).ConfigureAwait(false);
            CacheLiveSessionStatus(cacheKey, status, _utcNow());
            return status;
        }
        catch
        {
            return null;
        }
        finally
        {
            _inFlightLiveStatusChecks.TryRemove(cacheKey, out _);
        }
    }

    private void CacheLiveSessionStatus(string cacheKey, AdapterSessionStatus? status, DateTimeOffset nowUtc)
    {
        if (_liveStatusCache.Count >= _maxCacheEntries)
        {
            foreach ((string key, CachedLiveSessionStatus entry) in _liveStatusCache)
            {
                if (nowUtc - entry.FetchedAtUtc > _cacheTtl)
                {
                    _liveStatusCache.TryRemove(key, out _);
                }
            }

            if (_liveStatusCache.Count >= _maxCacheEntries)
            {
                _liveStatusCache.Clear();
            }
        }

        _liveStatusCache[cacheKey] = new CachedLiveSessionStatus(status, nowUtc);
    }
}
