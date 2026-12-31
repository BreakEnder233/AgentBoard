using System.Collections.Concurrent;
using System.Reflection;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// 会话耗时与 Token 用量台账采集辅助：
/// 限时调用 <see cref="IHarnessAdapter.GetSessionUsageAsync"/>（默认 10 秒，覆盖 RemoteBridge 5 秒超时与 Paseo logs 兜底采集），
/// 失败或不支持时安全降级为 <c>duration_only</c> 并输出结构化 Debug 日志；
/// 对支持 <see cref="IHarnessAdapter.WaitForSessionExitAndUsageAsync"/> 的适配器在同步拿不到用量时启动异步短延迟补采并回写台账，绝不抛异常影响主业务流程。
/// </summary>
public static class SessionUsageLedgerCollector
{
    public const int DEFAULT_USAGE_QUERY_TIMEOUT_SECONDS = 10;
    public static TimeSpan UsageQueryTimeout { get; set; } = TimeSpan.FromSeconds(DEFAULT_USAGE_QUERY_TIMEOUT_SECONDS);
    public static TimeSpan AsyncBackfillInitialDelay { get; set; } = TimeSpan.FromMilliseconds(500);
    public static TimeSpan AsyncBackfillTimeout { get; set; } = TimeSpan.FromSeconds(35);

    private static readonly ConcurrentDictionary<Type, bool> AsyncBackfillSupportCache = new();
    private static readonly ConcurrentDictionary<string, byte> PendingBackfills = new(StringComparer.OrdinalIgnoreCase);

    public static async Task TryCollectAndRecordAsync(
        TaskLedgerService? ledgerService,
        HarnessAdapterRegistry adapterRegistry,
        ILogger logger,
        long taskId,
        string? adapterName,
        string? sessionId,
        string? fallbackModel,
        string phase,
        long durationMs,
        CancellationToken cancellationToken,
        TimeSpan? asyncBackfillInitialDelayOverride = null,
        TimeSpan? asyncBackfillTimeoutOverride = null,
        string? repoId = null,
        CancellationToken backfillShutdownToken = default)
    {
        if (ledgerService is null || taskId <= 0 || cancellationToken.IsCancellationRequested)
        {
            return;
        }

        string effectiveAdapter = string.IsNullOrWhiteSpace(adapterName) ? "unknown" : adapterName.Trim();
        string trimmedSessionId = string.IsNullOrWhiteSpace(sessionId) ? string.Empty : sessionId.Trim();
        string resolvedModel = string.IsNullOrWhiteSpace(fallbackModel) ? string.Empty : fallbackModel.Trim();

        IHarnessAdapter? resolvedAdapter = null;
        AdapterSessionUsage? usage = null;
        string? fallbackReason = null;
        if (!string.IsNullOrEmpty(trimmedSessionId) && !string.Equals(effectiveAdapter, "unknown", StringComparison.OrdinalIgnoreCase))
        {
            try
            {
                resolvedAdapter = adapterRegistry.Resolve(effectiveAdapter);
                (usage, fallbackReason) = await TryQueryAdapterUsageAsync(resolvedAdapter, trimmedSessionId, logger, taskId, cancellationToken).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                fallbackReason = $"adapter_resolve_failed:{ex.GetType().Name}";
                logger.LogDebug(ex, "采集工单 #{TaskId} 会话 {SessionId} 用量失败（将仅记录耗时）", taskId, trimmedSessionId);
            }
        }
        else
        {
            fallbackReason = string.IsNullOrEmpty(trimmedSessionId) ? "missing_session_id" : "unknown_adapter";
        }

        RecordCollectedEntry(
            ledgerService,
            logger,
            taskId,
            effectiveAdapter,
            trimmedSessionId,
            resolvedModel,
            phase,
            durationMs,
            usage,
            fallbackReason);

        if (!HasMeaningfulUsage(usage) && resolvedAdapter is not null && !string.IsNullOrEmpty(trimmedSessionId))
        {
            TryScheduleAsyncUsageBackfill(
                ledgerService,
                resolvedAdapter,
                logger,
                taskId,
                trimmedSessionId,
                resolvedModel,
                phase,
                durationMs,
                asyncBackfillInitialDelayOverride,
                asyncBackfillTimeoutOverride,
                repoId,
                backfillShutdownToken);
        }
    }

    public static async Task TryCollectAndRecordAsync(
        TaskLedgerService? ledgerService,
        IHarnessAdapter adapter,
        ILogger logger,
        long taskId,
        string? sessionId,
        string? fallbackModel,
        string phase,
        long durationMs,
        CancellationToken cancellationToken,
        TimeSpan? asyncBackfillInitialDelayOverride = null,
        TimeSpan? asyncBackfillTimeoutOverride = null,
        string? repoId = null,
        CancellationToken backfillShutdownToken = default)
    {
        if (ledgerService is null || taskId <= 0 || cancellationToken.IsCancellationRequested)
        {
            return;
        }

        string trimmedSessionId = string.IsNullOrWhiteSpace(sessionId) ? string.Empty : sessionId.Trim();
        string resolvedModel = string.IsNullOrWhiteSpace(fallbackModel) ? string.Empty : fallbackModel.Trim();
        AdapterSessionUsage? usage = null;
        string? fallbackReason = null;
        if (!string.IsNullOrEmpty(trimmedSessionId))
        {
            try
            {
                (usage, fallbackReason) = await TryQueryAdapterUsageAsync(adapter, trimmedSessionId, logger, taskId, cancellationToken).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                fallbackReason = $"usage_query_exception:{ex.GetType().Name}";
                logger.LogDebug(ex, "采集工单 #{TaskId} 会话 {SessionId} 用量失败（将仅记录耗时）", taskId, trimmedSessionId);
            }
        }
        else
        {
            fallbackReason = "missing_session_id";
        }

        RecordCollectedEntry(
            ledgerService,
            logger,
            taskId,
            adapter.Name,
            trimmedSessionId,
            resolvedModel,
            phase,
            durationMs,
            usage,
            fallbackReason);

        if (!HasMeaningfulUsage(usage) && !string.IsNullOrEmpty(trimmedSessionId))
        {
            TryScheduleAsyncUsageBackfill(
                ledgerService,
                adapter,
                logger,
                taskId,
                trimmedSessionId,
                resolvedModel,
                phase,
                durationMs,
                asyncBackfillInitialDelayOverride,
                asyncBackfillTimeoutOverride,
                repoId,
                backfillShutdownToken);
        }
    }

    public static bool SupportsAsyncExitUsageBackfill(IHarnessAdapter adapter)
    {
        return AsyncBackfillSupportCache.GetOrAdd(adapter.GetType(), static type =>
        {
            InterfaceMapping map = type.GetInterfaceMap(typeof(IHarnessAdapter));
            for (int i = 0; i < map.InterfaceMethods.Length; i++)
            {
                if (string.Equals(
                    map.InterfaceMethods[i].Name,
                    nameof(IHarnessAdapter.WaitForSessionExitAndUsageAsync),
                    StringComparison.Ordinal))
                {
                    return map.TargetMethods[i].DeclaringType != typeof(IHarnessAdapter);
                }
            }

            return false;
        });
    }

    private static bool HasMeaningfulUsage(AdapterSessionUsage? usage)
    {
        return usage is not null &&
            (usage.InputTokens > 0 || usage.OutputTokens > 0 || usage.CachedTokens > 0 || usage.EstimatedCostUsd > 0m);
    }

    private static void TryScheduleAsyncUsageBackfill(
        TaskLedgerService ledgerService,
        IHarnessAdapter adapter,
        ILogger logger,
        long taskId,
        string sessionId,
        string fallbackModel,
        string phase,
        long durationMs,
        TimeSpan? asyncBackfillInitialDelayOverride,
        TimeSpan? asyncBackfillTimeoutOverride,
        string? repoId,
        CancellationToken backfillShutdownToken)
    {
        if (backfillShutdownToken.IsCancellationRequested || !SupportsAsyncExitUsageBackfill(adapter))
        {
            return;
        }

        string normalizedRepoId = string.IsNullOrWhiteSpace(repoId) ? "_" : repoId.Trim();
        string normalizedPhase = string.IsNullOrWhiteSpace(phase) ? "execution" : phase.Trim();
        string key = $"{normalizedRepoId}:{taskId}:{sessionId}:{normalizedPhase}";
        if (!PendingBackfills.TryAdd(key, 0))
        {
            return;
        }

        _ = Task.Run(async () =>
        {
            try
            {
                TimeSpan initialDelay = asyncBackfillInitialDelayOverride ?? AsyncBackfillInitialDelay;
                if (initialDelay > TimeSpan.Zero)
                {
                    await Task.Delay(initialDelay, backfillShutdownToken).ConfigureAwait(false);
                }

                if (backfillShutdownToken.IsCancellationRequested)
                {
                    return;
                }

                TimeSpan effectiveTimeout = asyncBackfillTimeoutOverride ?? AsyncBackfillTimeout;
                TimeSpan timeout = effectiveTimeout > TimeSpan.Zero
                    ? effectiveTimeout
                    : TimeSpan.FromSeconds(35);
                using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(backfillShutdownToken);
                timeoutCts.CancelAfter(timeout);
                AdapterSessionUsage? backfilled = await adapter
                    .WaitForSessionExitAndUsageAsync(sessionId, timeoutCts.Token)
                    .ConfigureAwait(false);
                if (!backfillShutdownToken.IsCancellationRequested && HasMeaningfulUsage(backfilled))
                {
                    RecordCollectedEntry(
                        ledgerService,
                        logger,
                        taskId,
                        adapter.Name,
                        sessionId,
                        fallbackModel,
                        normalizedPhase,
                        durationMs,
                        backfilled,
                        fallbackReason: null);
                }
            }
            catch (OperationCanceledException) when (backfillShutdownToken.IsCancellationRequested)
            {
                logger.LogDebug(
                    "工单 #{TaskId} 会话 {SessionId}（Repo={RepoId}, Adapter={Adapter}, Phase={Phase}）后台补采台账用量因停机取消而退出",
                    taskId,
                    sessionId,
                    normalizedRepoId,
                    adapter.Name,
                    normalizedPhase);
            }
            catch (Exception ex)
            {
                logger.LogDebug(
                    ex,
                    "工单 #{TaskId} 会话 {SessionId}（Repo={RepoId}, Adapter={Adapter}, Phase={Phase}）后台补采台账用量失败（忽略不影响主流程）",
                    taskId,
                    sessionId,
                    normalizedRepoId,
                    adapter.Name,
                    normalizedPhase);
            }
            finally
            {
                PendingBackfills.TryRemove(key, out _);
            }
        });
    }

    private static async Task<(AdapterSessionUsage? Usage, string? FallbackReason)> TryQueryAdapterUsageAsync(
        IHarnessAdapter adapter,
        string sessionId,
        ILogger logger,
        long taskId,
        CancellationToken cancellationToken)
    {
        TimeSpan timeout = UsageQueryTimeout > TimeSpan.Zero
            ? UsageQueryTimeout
            : TimeSpan.FromSeconds(DEFAULT_USAGE_QUERY_TIMEOUT_SECONDS);
        using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeoutCts.CancelAfter(timeout);
        try
        {
            AdapterSessionUsage? usage = await adapter.GetSessionUsageAsync(sessionId, timeoutCts.Token).ConfigureAwait(false);
            return usage is null
                ? (null, "adapter_returned_null")
                : (usage, null);
        }
        catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
        {
            logger.LogDebug(
                "采集工单 #{TaskId} 会话 {SessionId}（Adapter={Adapter}）用量超时（>{TimeoutSeconds:0.#}s），回退 duration_only",
                taskId,
                sessionId,
                adapter.Name,
                timeout.TotalSeconds);
            return (null, $"timeout_{timeout.TotalSeconds:0.#}s");
        }
        catch (Exception ex)
        {
            logger.LogDebug(
                ex,
                "采集工单 #{TaskId} 会话 {SessionId}（Adapter={Adapter}）用量异常，回退 duration_only",
                taskId,
                sessionId,
                adapter.Name);
            return (null, $"exception:{ex.GetType().Name}");
        }
    }

    private static void RecordCollectedEntry(
        TaskLedgerService ledgerService,
        ILogger logger,
        long taskId,
        string adapterName,
        string sessionId,
        string fallbackModel,
        string phase,
        long durationMs,
        AdapterSessionUsage? usage,
        string? fallbackReason)
    {
        try
        {
            long effectiveDuration = Math.Max(0, usage?.DurationMs > 0 ? usage.DurationMs : durationMs);
            string effectiveModel = !string.IsNullOrWhiteSpace(usage?.Model) ? usage.Model : fallbackModel;
            bool hasUsage = usage is not null &&
                (usage.InputTokens > 0 || usage.OutputTokens > 0 || usage.CachedTokens > 0 || usage.EstimatedCostUsd > 0m);
            string effectiveAdapterName = !string.IsNullOrWhiteSpace(usage?.AdapterName) ? usage.AdapterName : adapterName;

            if (!hasUsage)
            {
                string reason = !string.IsNullOrWhiteSpace(fallbackReason)
                    ? fallbackReason
                    : (usage is not null ? "zero_tokens_and_cost" : "usage_unavailable");
                logger.LogDebug(
                    "工单 #{TaskId} 会话 {SessionId}（Adapter={Adapter}, Model={Model}, Phase={Phase}, DurationMs={DurationMs}）回退记录 duration_only（FallbackReason={FallbackReason}）",
                    taskId,
                    string.IsNullOrEmpty(sessionId) ? "<none>" : sessionId,
                    effectiveAdapterName,
                    string.IsNullOrEmpty(effectiveModel) ? "<none>" : effectiveModel,
                    phase,
                    effectiveDuration,
                    reason);
            }

            ledgerService.RecordEntry(new TaskLedgerEntry
            {
                TaskId = taskId,
                SessionId = sessionId,
                AdapterName = effectiveAdapterName,
                Model = effectiveModel,
                Phase = phase,
                InputTokens = usage?.InputTokens ?? 0,
                OutputTokens = usage?.OutputTokens ?? 0,
                CachedTokens = usage?.CachedTokens ?? 0,
                EstimatedCostUsd = usage?.EstimatedCostUsd ?? 0m,
                DurationMs = effectiveDuration,
                UsageSource = hasUsage
                    ? (string.IsNullOrWhiteSpace(usage?.Source) ? adapterName : usage!.Source)
                    : "duration_only",
                RecordedAtUtc = DateTimeOffset.UtcNow
            });
        }
        catch (Exception ex)
        {
            logger.LogDebug(ex, "写入工单 #{TaskId} TaskLedger 台账失败（不影响主流程）", taskId);
        }
    }
}
