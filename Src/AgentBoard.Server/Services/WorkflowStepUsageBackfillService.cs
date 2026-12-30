using System.Collections.Concurrent;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

public sealed record WorkflowSessionUsageWatermark(
    long InputTokens,
    long OutputTokens,
    long CachedTokens,
    decimal EstimatedCostUsd);

public readonly record struct WorkflowStepUsageDeltaResult(
    long InputTokensDelta,
    long OutputTokensDelta,
    long CachedTokensDelta,
    decimal EstimatedCostUsdDelta,
    string? UsageSource,
    (string Key, WorkflowSessionUsageWatermark Watermark)? NextWatermark);

/// <summary>
/// 工作流步骤 Token 用量增量计算与异步 Backfill 协作者：
/// - 维护会话级累计水位线（<c>_sessionUsageWatermarks</c>）并在服务重启后从持久化完成步骤重建基线；
/// - 限时采集步骤会话用量（<see cref="StepUsageQueryTimeout"/>=10s）与进程退出异步回填（<see cref="AsyncTokenBackfillTimeout"/>=120s）；
/// - 全部跨表回填严格走 <see cref="TaskBoardService.ExecuteWorkflowTaskTransaction"/>（锁序 <c>_mutationLock -&gt; _syncRoot</c>）。
/// </summary>
public sealed class WorkflowStepUsageBackfillService
{
    public static readonly TimeSpan StepUsageQueryTimeout = TimeSpan.FromSeconds(10);
    public static readonly TimeSpan AsyncTokenBackfillTimeout = TimeSpan.FromSeconds(120);

    private readonly TaskBoardService _boardService;
    private readonly IWorkflowRunRepository _workflowRepository;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly ILogger _logger;
    private readonly CancellationToken _shutdownToken;
    private readonly ConcurrentDictionary<string, WorkflowSessionUsageWatermark> _sessionUsageWatermarks = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, byte> _pendingTokenBackfills = new(StringComparer.Ordinal);

    public WorkflowStepUsageBackfillService(
        TaskBoardService boardService,
        IWorkflowRunRepository workflowRepository,
        HarnessAdapterRegistry adapterRegistry,
        ILogger logger,
        CancellationToken shutdownToken = default)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _workflowRepository = workflowRepository ?? throw new ArgumentNullException(nameof(workflowRepository));
        _adapterRegistry = adapterRegistry ?? throw new ArgumentNullException(nameof(adapterRegistry));
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        _shutdownToken = shutdownToken;
    }

    public int ActiveWatermarkCount => _sessionUsageWatermarks.Count;
    public int PendingBackfillCount => _pendingTokenBackfills.Count;

    public async Task<AdapterSessionUsage?> TryQueryStepSessionUsageAsync(
        string? adapterName,
        string? sessionId,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(adapterName) || string.IsNullOrWhiteSpace(sessionId) || cancellationToken.IsCancellationRequested)
        {
            return null;
        }

        if (!_adapterRegistry.TryResolve(adapterName.Trim(), out IHarnessAdapter? adapter) || adapter is null)
        {
            return null;
        }

        using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeoutCts.CancelAfter(StepUsageQueryTimeout);
        try
        {
            return await adapter.GetSessionUsageAsync(sessionId.Trim(), timeoutCts.Token).ConfigureAwait(false);
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "采集工作流步骤会话 {SessionId}（{Adapter}）Token 用量失败（已安全忽略）", sessionId, adapterName);
            return null;
        }
    }

    public WorkflowStepUsageDeltaResult ComputeStepUsageDeltaInTransaction(
        string runId,
        WorkflowStepExecutionRecord targetExecution,
        string? sessionId,
        string? adapterName,
        AdapterSessionUsage? cumulativeUsage)
    {
        string effectiveSessionId = !string.IsNullOrWhiteSpace(targetExecution.SessionId)
            ? targetExecution.SessionId.Trim()
            : (!string.IsNullOrWhiteSpace(sessionId) ? sessionId.Trim() : string.Empty);

        bool hasSessionContext = targetExecution.StepKind is WorkflowStepKind.Agent or WorkflowStepKind.Decision
            && !string.IsNullOrWhiteSpace(effectiveSessionId);

        if (cumulativeUsage is null)
        {
            return hasSessionContext
                ? new WorkflowStepUsageDeltaResult(0L, 0L, 0L, 0m, BoardCoreConsts.USAGE_SOURCE_PROVIDER_UNREPORTED, null)
                : default;
        }

        long cumInput = Math.Max(0L, cumulativeUsage.InputTokens);
        long cumOutput = Math.Max(0L, cumulativeUsage.OutputTokens);
        long cumCached = Math.Min(Math.Max(0L, cumulativeUsage.CachedTokens), cumInput);
        decimal cumCost = Math.Max(0m, cumulativeUsage.EstimatedCostUsd);

        if (cumInput == 0L && cumOutput == 0L && cumCached == 0L && cumCost == 0m)
        {
            return hasSessionContext
                ? new WorkflowStepUsageDeltaResult(0L, 0L, 0L, 0m, BoardCoreConsts.USAGE_SOURCE_PROVIDER_UNREPORTED, null)
                : default;
        }

        string watermarkKey = $"{runId}|{effectiveSessionId}";
        WorkflowSessionUsageWatermark baseline;
        if (!string.IsNullOrEmpty(effectiveSessionId)
            && _sessionUsageWatermarks.TryGetValue(watermarkKey, out WorkflowSessionUsageWatermark? cached))
        {
            baseline = cached;
        }
        else if (!string.IsNullOrEmpty(effectiveSessionId))
        {
            // 服务重启后从已落盘的同 SessionId 完成步骤重建累计基线，杜绝重复计数。
            long priorIn = 0L;
            long priorOut = 0L;
            long priorCached = 0L;
            decimal priorCost = 0m;
            foreach (WorkflowStepExecutionRecord prev in _workflowRepository.GetStepExecutions(runId))
            {
                if (string.Equals(prev.ExecutionId, targetExecution.ExecutionId, StringComparison.Ordinal))
                {
                    continue;
                }

                if (prev.Status == WorkflowStepExecutionStatus.Completed
                    && !string.IsNullOrWhiteSpace(prev.SessionId)
                    && string.Equals(prev.SessionId.Trim(), effectiveSessionId, StringComparison.Ordinal))
                {
                    priorIn += Math.Max(0L, prev.InputTokens);
                    priorOut += Math.Max(0L, prev.OutputTokens);
                    priorCached += Math.Max(0L, prev.CachedTokens);
                    priorCost += Math.Max(0m, prev.EstimatedCostUsd);
                }
            }

            baseline = new WorkflowSessionUsageWatermark(priorIn, priorOut, priorCached, priorCost);
        }
        else
        {
            baseline = new WorkflowSessionUsageWatermark(0L, 0L, 0L, 0m);
        }

        long deltaIn = Math.Max(0L, cumInput - baseline.InputTokens);
        long deltaOut = Math.Max(0L, cumOutput - baseline.OutputTokens);
        long deltaCached = Math.Min(Math.Max(0L, cumCached - baseline.CachedTokens), deltaIn);
        decimal deltaCost = Math.Max(0m, cumCost - baseline.EstimatedCostUsd);

        string? usageSource = !string.IsNullOrWhiteSpace(cumulativeUsage.Source)
            ? cumulativeUsage.Source.Trim()
            : (!string.IsNullOrWhiteSpace(cumulativeUsage.AdapterName)
                ? cumulativeUsage.AdapterName.Trim()
                : (string.IsNullOrWhiteSpace(adapterName) ? null : adapterName.Trim()));

        (string Key, WorkflowSessionUsageWatermark Watermark)? nextWatermark = null;
        if (!string.IsNullOrEmpty(effectiveSessionId))
        {
            WorkflowSessionUsageWatermark updatedWatermark = new(
                InputTokens: Math.Max(baseline.InputTokens, cumInput),
                OutputTokens: Math.Max(baseline.OutputTokens, cumOutput),
                CachedTokens: Math.Max(baseline.CachedTokens, cumCached),
                EstimatedCostUsd: Math.Max(baseline.EstimatedCostUsd, cumCost));
            nextWatermark = (watermarkKey, updatedWatermark);
        }

        return new WorkflowStepUsageDeltaResult(deltaIn, deltaOut, deltaCached, deltaCost, usageSource, nextWatermark);
    }

    public void RecordWatermark(string key, WorkflowSessionUsageWatermark watermark)
    {
        if (string.IsNullOrWhiteSpace(key))
        {
            return;
        }

        _sessionUsageWatermarks[key] = watermark;
    }

    /// <summary>
    /// CLI 进程在 advance 时尚未退出导致返回 0 token：挂载进程退出后异步 Token Backfill，
    /// 单事务原子同步更新 WorkflowStepExecutions + WorkflowRuns.Total* + _sessionUsageWatermarks。
    /// </summary>
    public void ScheduleAsyncTokenBackfillIfNeeded(
        long taskId,
        string runId,
        string executionId,
        string? adapterName,
        string? sessionId)
    {
        if (string.IsNullOrWhiteSpace(adapterName)
            || string.IsNullOrWhiteSpace(sessionId)
            || _shutdownToken.IsCancellationRequested)
        {
            return;
        }

        if (!_adapterRegistry.TryResolve(adapterName.Trim(), out IHarnessAdapter? adapter) || adapter is null)
        {
            return;
        }

        if (!_pendingTokenBackfills.TryAdd(executionId, 0))
        {
            return;
        }

        string trimmedAdapter = adapterName.Trim();
        string trimmedSession = sessionId.Trim();

        _ = Task.Run(async () =>
        {
            try
            {
                using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(_shutdownToken);
                timeoutCts.CancelAfter(AsyncTokenBackfillTimeout);

                AdapterSessionUsage? finalUsage = await adapter
                    .WaitForSessionExitAndUsageAsync(trimmedSession, timeoutCts.Token)
                    .ConfigureAwait(false);
                if (finalUsage is null
                    || (finalUsage.InputTokens <= 0
                        && finalUsage.OutputTokens <= 0
                        && finalUsage.CachedTokens <= 0
                        && finalUsage.EstimatedCostUsd <= 0m))
                {
                    _boardService.ExecuteWorkflowTaskTransaction(_ =>
                    {
                        WorkflowStepExecutionRecord? exec = _workflowRepository.GetStepExecution(executionId);
                        if (exec is null)
                        {
                            return;
                        }

                        if (exec.InputTokens == 0
                            && exec.OutputTokens == 0
                            && exec.CachedTokens == 0
                            && exec.EstimatedCostUsd == 0m
                            && string.IsNullOrWhiteSpace(exec.UsageSource))
                        {
                            exec.UsageSource = BoardCoreConsts.USAGE_SOURCE_PROVIDER_UNREPORTED;
                            _workflowRepository.UpdateStepExecution(exec);
                        }
                    }, $"workflow_usage_unreported:{taskId}");
                    return;
                }

                _boardService.ExecuteWorkflowTaskTransaction(_ =>
                {
                    WorkflowRunRecord? run = _workflowRepository.GetRun(runId);
                    WorkflowStepExecutionRecord? exec = _workflowRepository.GetStepExecution(executionId);
                    if (run is null || exec is null)
                    {
                        return;
                    }

                    // 防止重复回填：若本步已记录非零用量则跳过。
                    if (exec.InputTokens > 0 || exec.OutputTokens > 0 || exec.EstimatedCostUsd > 0m)
                    {
                        return;
                    }

                    WorkflowStepUsageDeltaResult delta = ComputeStepUsageDeltaInTransaction(
                        runId,
                        exec,
                        trimmedSession,
                        trimmedAdapter,
                        finalUsage);
                    if (delta.InputTokensDelta == 0
                        && delta.OutputTokensDelta == 0
                        && delta.CachedTokensDelta == 0
                        && delta.EstimatedCostUsdDelta == 0m)
                    {
                        return;
                    }

                    exec.InputTokens += delta.InputTokensDelta;
                    exec.OutputTokens += delta.OutputTokensDelta;
                    exec.CachedTokens += delta.CachedTokensDelta;
                    exec.EstimatedCostUsd += delta.EstimatedCostUsdDelta;
                    if (!string.IsNullOrWhiteSpace(delta.UsageSource))
                    {
                        exec.UsageSource = delta.UsageSource;
                    }

                    run.TotalInputTokens += delta.InputTokensDelta;
                    run.TotalOutputTokens += delta.OutputTokensDelta;
                    run.TotalCachedTokens += delta.CachedTokensDelta;
                    run.TotalEstimatedCostUsd += delta.EstimatedCostUsdDelta;
                    run.UpdatedAtUtc = DateTimeOffset.UtcNow;

                    _workflowRepository.UpdateStepExecution(exec);
                    _workflowRepository.UpdateRun(run);

                    if (delta.NextWatermark.HasValue && !run.IsTerminal)
                    {
                        _sessionUsageWatermarks[delta.NextWatermark.Value.Key] = delta.NextWatermark.Value.Watermark;
                    }
                }, $"workflow_usage_backfilled:{taskId}");
            }
            catch (OperationCanceledException)
            {
                // 停机或超时取消，静默退出。
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "工作流步骤 {ExecId}（Session={SessionId}）异步 Token Backfill 失败（已忽略）", executionId, trimmedSession);
            }
            finally
            {
                _pendingTokenBackfills.TryRemove(executionId, out _);
            }
        });
    }

    public void ClearRunUsageWatermarks(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return;
        }

        string prefix = $"{runId}|";
        foreach (string key in _sessionUsageWatermarks.Keys)
        {
            if (key.StartsWith(prefix, StringComparison.Ordinal))
            {
                _sessionUsageWatermarks.TryRemove(key, out _);
            }
        }
    }
}
