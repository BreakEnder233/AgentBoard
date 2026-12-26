using AgentBoard.Core.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

public sealed class WorkflowStepWaitSignal
{
    public string Outcome { get; set; } = string.Empty;
    public string RunId { get; set; } = string.Empty;
    public string ExecutionId { get; set; } = string.Empty;
    public long? TaskId { get; set; }
    public WorkflowRunStatus RunStatus { get; set; }
    public WorkflowStepExecutionStatus? ExecutionStatus { get; set; }
    public string? StepId { get; set; }
    public WorkflowStepKind? StepKind { get; set; }
    public string? NextStepId { get; set; }
    public string? NextExecutionId { get; set; }
    public WorkflowStepKind? NextStepKind { get; set; }
    public string? Verdict { get; set; }
    public string? Summary { get; set; }
    public string? Error { get; set; }
    public bool IsTerminal { get; set; }
    public DateTimeOffset SignaledAtUtc { get; set; } = DateTimeOffset.UtcNow;
}

/// <summary>
/// 工作流步骤执行等待中心：支撑幂等端点 GET /api/workflows/runs/{runId}/executions/{executionId}/wait
/// 与 agentboard wait wf-step CLI。
/// </summary>
public sealed class WorkflowWaitHub
{
    private readonly BoardChangeNotifier? _notifier;
    private readonly Lock _syncRoot = new();
    private readonly List<WaiterRegistration> _waiters = [];

    public WorkflowWaitHub(BoardChangeNotifier? notifier = null)
    {
        _notifier = notifier;
    }

    public bool HasActiveWaiterForTask(long taskId)
    {
        lock (_syncRoot)
        {
            return _waiters.Any(w => w.TaskId == taskId);
        }
    }

    public bool HasActiveWaiter(string runId, string? executionId = null)
    {
        lock (_syncRoot)
        {
            return _waiters.Any(w =>
                string.Equals(w.RunId, runId, StringComparison.Ordinal)
                && (string.IsNullOrWhiteSpace(executionId)
                    || string.Equals(w.ExecutionId, executionId, StringComparison.Ordinal)));
        }
    }

    public void NotifyExecutionChanged(string runId, string? executionId = null, long? taskId = null)
    {
        List<TaskCompletionSource<bool>> toWake = [];
        lock (_syncRoot)
        {
            foreach (WaiterRegistration waiter in _waiters)
            {
                bool runMatches = string.Equals(waiter.RunId, runId, StringComparison.Ordinal);
                bool execMatches = string.IsNullOrWhiteSpace(executionId)
                    || string.Equals(waiter.ExecutionId, executionId, StringComparison.Ordinal);
                bool taskMatches = taskId.HasValue && waiter.TaskId == taskId.Value;

                if ((runMatches && execMatches) || taskMatches)
                {
                    toWake.Add(waiter.Signal);
                }
            }
        }

        foreach (TaskCompletionSource<bool> tcs in toWake)
        {
            tcs.TrySetResult(true);
        }
    }

    public void NotifyTaskChanged(long taskId)
    {
        List<TaskCompletionSource<bool>> toWake = [];
        lock (_syncRoot)
        {
            foreach (WaiterRegistration waiter in _waiters)
            {
                if (waiter.TaskId == taskId)
                {
                    toWake.Add(waiter.Signal);
                }
            }
        }

        foreach (TaskCompletionSource<bool> tcs in toWake)
        {
            tcs.TrySetResult(true);
        }
    }

    public async Task<WorkflowStepWaitSignal> WaitAsync(
        string runId,
        string executionId,
        long? taskId,
        Func<WorkflowStepWaitSignal?> probeCompletedState,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(probeCompletedState);

        // 幂等快路径：若目标步骤已推进、失败或终结，立即返回当前状态，绝不死等。
        WorkflowStepWaitSignal? immediate = probeCompletedState();
        if (immediate is not null)
        {
            return immediate;
        }

        while (true)
        {
            cancellationToken.ThrowIfCancellationRequested();

            TaskCompletionSource<bool> tcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
            WaiterRegistration reg = new(runId, executionId, taskId, tcs);

            lock (_syncRoot)
            {
                _waiters.Add(reg);
            }

            if (taskId.HasValue)
            {
                _notifier?.NotifyChanged($"workflow_waiter_connected:{taskId.Value}");
            }

            try
            {
                // 注册后双检，彻底消除并发通知丢失窗口。
                WorkflowStepWaitSignal? afterRegister = probeCompletedState();
                if (afterRegister is not null)
                {
                    return afterRegister;
                }

                using CancellationTokenRegistration cancelReg = cancellationToken.Register(() =>
                {
                    tcs.TrySetCanceled(cancellationToken);
                });

                await tcs.Task.ConfigureAwait(false);
            }
            finally
            {
                lock (_syncRoot)
                {
                    _waiters.Remove(reg);
                }

                if (taskId.HasValue)
                {
                    _notifier?.NotifyChanged($"workflow_waiter_disconnected:{taskId.Value}");
                }
            }

            WorkflowStepWaitSignal? resolved = probeCompletedState();
            if (resolved is not null)
            {
                return resolved;
            }
        }
    }

    private sealed record WaiterRegistration(
        string RunId,
        string ExecutionId,
        long? TaskId,
        TaskCompletionSource<bool> Signal);
}
