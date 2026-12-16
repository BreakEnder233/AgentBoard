using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// 会话耗时与 Token 用量台账采集辅助：
/// 3 秒限时调用 <see cref="IHarnessAdapter.GetSessionUsageAsync"/>，失败或不支持时安全降级为 <c>duration_only</c>，绝不抛异常影响主业务流程。
/// </summary>
internal static class SessionUsageLedgerCollector
{
    private static readonly TimeSpan UsageQueryTimeout = TimeSpan.FromSeconds(3);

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
        CancellationToken cancellationToken)
    {
        if (ledgerService is null || taskId <= 0 || cancellationToken.IsCancellationRequested)
        {
            return;
        }

        string effectiveAdapter = string.IsNullOrWhiteSpace(adapterName) ? "unknown" : adapterName.Trim();
        string trimmedSessionId = string.IsNullOrWhiteSpace(sessionId) ? string.Empty : sessionId.Trim();
        string resolvedModel = string.IsNullOrWhiteSpace(fallbackModel) ? string.Empty : fallbackModel.Trim();

        AdapterSessionUsage? usage = null;
        if (!string.IsNullOrEmpty(trimmedSessionId) && !string.Equals(effectiveAdapter, "unknown", StringComparison.OrdinalIgnoreCase))
        {
            try
            {
                IHarnessAdapter adapter = adapterRegistry.Resolve(effectiveAdapter);
                usage = await TryQueryAdapterUsageAsync(adapter, trimmedSessionId, cancellationToken).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                logger.LogDebug(ex, "采集工单 #{TaskId} 会话 {SessionId} 用量失败（将仅记录耗时）", taskId, trimmedSessionId);
            }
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
            usage);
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
        CancellationToken cancellationToken)
    {
        if (ledgerService is null || taskId <= 0 || cancellationToken.IsCancellationRequested)
        {
            return;
        }

        string trimmedSessionId = string.IsNullOrWhiteSpace(sessionId) ? string.Empty : sessionId.Trim();
        string resolvedModel = string.IsNullOrWhiteSpace(fallbackModel) ? string.Empty : fallbackModel.Trim();
        AdapterSessionUsage? usage = null;
        if (!string.IsNullOrEmpty(trimmedSessionId))
        {
            try
            {
                usage = await TryQueryAdapterUsageAsync(adapter, trimmedSessionId, cancellationToken).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                logger.LogDebug(ex, "采集工单 #{TaskId} 会话 {SessionId} 用量失败（将仅记录耗时）", taskId, trimmedSessionId);
            }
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
            usage);
    }

    private static async Task<AdapterSessionUsage?> TryQueryAdapterUsageAsync(
        IHarnessAdapter adapter,
        string sessionId,
        CancellationToken cancellationToken)
    {
        using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeoutCts.CancelAfter(UsageQueryTimeout);
        try
        {
            return await adapter.GetSessionUsageAsync(sessionId, timeoutCts.Token).ConfigureAwait(false);
        }
        catch
        {
            return null;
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
        AdapterSessionUsage? usage)
    {
        try
        {
            long effectiveDuration = Math.Max(0, usage?.DurationMs > 0 ? usage.DurationMs : durationMs);
            string effectiveModel = !string.IsNullOrWhiteSpace(usage?.Model) ? usage.Model : fallbackModel;
            bool hasUsage = usage is not null &&
                (usage.InputTokens > 0 || usage.OutputTokens > 0 || usage.CachedTokens > 0 || usage.EstimatedCostUsd > 0m);

            ledgerService.RecordEntry(new TaskLedgerEntry
            {
                TaskId = taskId,
                SessionId = sessionId,
                AdapterName = !string.IsNullOrWhiteSpace(usage?.AdapterName) ? usage.AdapterName : adapterName,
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
