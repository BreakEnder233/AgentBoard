using AgentBoard.Core.Services;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

public sealed class DelegatedRunWaitSignal
{
    public string Outcome { get; set; } = string.Empty;
    public string RunId { get; set; } = string.Empty;
    public string? RootRunId { get; set; }
    public string? ParentRunId { get; set; }
    public int DelegationDepth { get; set; }
    public WorkflowRunStatus RunStatus { get; set; }
    public bool IsTerminal { get; set; }
    public string? CurrentStepId { get; set; }
    public string? CurrentExecutionId { get; set; }
    public string? EffectiveDispatchMode { get; set; }
    public string? IsolationGuarantee { get; set; }
    public bool DirtyWorkspaceWarning { get; set; }
    public string? StorageDirPath { get; set; }
    public string? OutcomeSummary { get; set; }
    public string? LastError { get; set; }
    public DateTimeOffset SignaledAtUtc { get; set; } = DateTimeOffset.UtcNow;

    public static DelegatedRunWaitSignal FromRun(WorkflowRunRecord run, bool dirtyWorkspaceWarning = false)
    {
        ArgumentNullException.ThrowIfNull(run);
        string outcome = run.Status switch
        {
            WorkflowRunStatus.Completed => "COMPLETED",
            WorkflowRunStatus.Failed => "FAILED",
            WorkflowRunStatus.Escalated => "ESCALATED",
            WorkflowRunStatus.Cancelled => "CANCELLED",
            WorkflowRunStatus.WaitingApproval => "WAITING_APPROVAL",
            _ => "RUNNING"
        };

        return new DelegatedRunWaitSignal
        {
            Outcome = outcome,
            RunId = run.RunId,
            RootRunId = run.RootRunId,
            ParentRunId = run.ParentRunId,
            DelegationDepth = run.DelegationDepth,
            RunStatus = run.Status,
            IsTerminal = run.IsTerminal,
            CurrentStepId = run.CurrentStepId,
            CurrentExecutionId = run.CurrentExecutionId,
            EffectiveDispatchMode = run.EffectiveDispatchMode,
            IsolationGuarantee = run.IsolationGuarantee,
            DirtyWorkspaceWarning = dirtyWorkspaceWarning,
            StorageDirPath = run.StorageDirPath,
            OutcomeSummary = run.OutcomeSummary,
            LastError = run.LastError,
            SignaledAtUtc = DateTimeOffset.UtcNow
        };
    }
}

/// <summary>
/// 全局 Delegated（<c>wfd_*</c>）工作流等待中心：
/// 支撑无轮询等待委派运行终结或状态变更，具备幂等快路径与注册后双检防通知丢失机制。
/// </summary>
public sealed class DelegatedWorkflowWaitHub
{
    private readonly BoardChangeNotifier? _notifier;
    private readonly Lock _syncRoot = new();
    private readonly List<WaiterRegistration> _waiters = [];

    public DelegatedWorkflowWaitHub(BoardChangeNotifier? notifier = null)
    {
        _notifier = notifier;
    }

    public int ActiveWaiterCount
    {
        get
        {
            lock (_syncRoot)
            {
                return _waiters.Count;
            }
        }
    }

    public bool HasActiveWaiter(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return false;
        }

        string normalized = runId.Trim();
        lock (_syncRoot)
        {
            return _waiters.Any(w => string.Equals(w.RunId, normalized, StringComparison.Ordinal));
        }
    }

    public void NotifyRunChanged(string runId, string? rootRunId = null)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return;
        }

        string normalizedRunId = runId.Trim();
        string? normalizedRoot = string.IsNullOrWhiteSpace(rootRunId) ? null : rootRunId.Trim();
        List<TaskCompletionSource<bool>> toWake = [];

        lock (_syncRoot)
        {
            foreach (WaiterRegistration waiter in _waiters)
            {
                if (string.Equals(waiter.RunId, normalizedRunId, StringComparison.Ordinal)
                    || (waiter.WatchTree && normalizedRoot is not null && string.Equals(waiter.RunId, normalizedRoot, StringComparison.Ordinal)))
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

    public void NotifyRunsChanged(IEnumerable<string> runIds, string? rootRunId = null)
    {
        if (runIds is null)
        {
            return;
        }

        HashSet<string> idSet = new(StringComparer.Ordinal);
        foreach (string id in runIds)
        {
            if (!string.IsNullOrWhiteSpace(id))
            {
                idSet.Add(id.Trim());
            }
        }

        if (idSet.Count == 0 && string.IsNullOrWhiteSpace(rootRunId))
        {
            return;
        }

        string? normalizedRoot = string.IsNullOrWhiteSpace(rootRunId) ? null : rootRunId.Trim();
        List<TaskCompletionSource<bool>> toWake = [];

        lock (_syncRoot)
        {
            foreach (WaiterRegistration waiter in _waiters)
            {
                if (idSet.Contains(waiter.RunId)
                    || (waiter.WatchTree && normalizedRoot is not null && string.Equals(waiter.RunId, normalizedRoot, StringComparison.Ordinal)))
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

    public Task<DelegatedRunWaitSignal> WaitForTerminalAsync(
        string runId,
        Func<DelegatedRunWaitSignal?> probeTerminalState,
        CancellationToken cancellationToken)
    {
        return WaitForConditionAsync(runId, watchTree: false, probeTerminalState, cancellationToken);
    }

    public async Task<DelegatedRunWaitSignal> WaitForConditionAsync(
        string runId,
        bool watchTree,
        Func<DelegatedRunWaitSignal?> probeCondition,
        CancellationToken cancellationToken)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(runId);
        ArgumentNullException.ThrowIfNull(probeCondition);

        string normalizedRunId = runId.Trim();

        DelegatedRunWaitSignal? immediate = probeCondition();
        if (immediate is not null)
        {
            return immediate;
        }

        cancellationToken.ThrowIfCancellationRequested();

        TaskCompletionSource<bool> currentTcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        WaiterRegistration reg = new(normalizedRunId, watchTree, currentTcs);

        lock (_syncRoot)
        {
            _waiters.Add(reg);
        }

        try
        {
            _notifier?.NotifyChanged($"delegated_waiter_connected:{normalizedRunId}");

            while (true)
            {
                cancellationToken.ThrowIfCancellationRequested();

                // 注册后 / 原位替换 TCS 后双检，消除并发通知丢失窗口。
                DelegatedRunWaitSignal? afterRegister = probeCondition();
                if (afterRegister is not null)
                {
                    return afterRegister;
                }

                TaskCompletionSource<bool> tcsToAwait = currentTcs;
                using (CancellationTokenRegistration cancelReg = cancellationToken.Register(() =>
                {
                    tcsToAwait.TrySetCanceled(cancellationToken);
                }))
                {
                    await tcsToAwait.Task.ConfigureAwait(false);
                }

                DelegatedRunWaitSignal? resolved = probeCondition();
                if (resolved is not null)
                {
                    return resolved;
                }

                // 伪唤醒时在 _syncRoot 内原位替换 TCS，避免摘除重插造成 HasActiveWaiter / ActiveWaiterCount 瞬时抖动。
                TaskCompletionSource<bool> nextTcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
                lock (_syncRoot)
                {
                    reg.Signal = nextTcs;
                }

                currentTcs = nextTcs;
            }
        }
        finally
        {
            lock (_syncRoot)
            {
                _waiters.Remove(reg);
            }

            _notifier?.NotifyChanged($"delegated_waiter_disconnected:{normalizedRunId}");
        }
    }

    private sealed class WaiterRegistration(
        string runId,
        bool watchTree,
        TaskCompletionSource<bool> signal)
    {
        public string RunId { get; } = runId;
        public bool WatchTree { get; } = watchTree;
        public TaskCompletionSource<bool> Signal { get; set; } = signal;
    }
}
