using System.Collections.Concurrent;
using System.Diagnostics;
using AgentBoard.Adapters.Models;

namespace AgentBoard.Adapters.Cli;

/// <summary>
/// 托管 CLI 子进程生命周期追踪器。
/// <para>
/// 严格维持无锁 <see cref="ConcurrentDictionary{TKey, TValue}"/> 设计（不引入额外锁，
/// 仅向 <see cref="CliNativeSessionStore"/> 单向注入只读 <see cref="IsRunningKey"/> 谓词以杜绝 AB-BA 死锁），
/// 并完整保留 <c>EnableRaisingEvents = false -> Start() -> 注册 -> 绑 Exited -> EnableRaisingEvents = true -> 复查 HasExited</c>
/// 时序、值匹配 CAS 移除与跨重启 <c>(Pid, ProcessStartTimeUtc)</c> 复用校验。
/// </para>
/// </summary>
internal sealed class CliProcessTracker
{
    private static readonly TimeSpan ResumeRunningProcessGraceWindow = TimeSpan.FromMilliseconds(400);
    private static readonly TimeSpan PersistedPidStartTolerance = TimeSpan.FromSeconds(2);

    private readonly ConcurrentDictionary<string, Process> _runningProcesses = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, byte> _resumingSessions = new(StringComparer.Ordinal);

    /// <summary>
    /// 无锁查询指定会话当前是否持有运行中进程登记，用于单向注入 <see cref="CliNativeSessionStore"/>。
    /// </summary>
    public bool IsRunningKey(string sessionId) => _runningProcesses.ContainsKey(sessionId);

    public void RegisterLaunchedProcess(string sessionId, Process process)
    {
        _runningProcesses[sessionId] = process;
    }

    public bool TryRegisterResumedProcess(string sessionId, Process process)
    {
        return _runningProcesses.TryAdd(sessionId, process);
    }

    public bool TryBeginResume(string sessionId)
    {
        return _resumingSessions.TryAdd(sessionId, 0);
    }

    public void EndResume(string sessionId)
    {
        _resumingSessions.TryRemove(sessionId, out _);
    }

    /// <summary>
    /// 值匹配 CAS 移除，防止旧进程延迟退出回调误删已被续跑新进程接管的活跃句柄。
    /// </summary>
    public bool TryRemoveExact(string sessionId, Process process)
    {
        return _runningProcesses.TryRemove(new KeyValuePair<string, Process>(sessionId, process));
    }

    public bool TryRemoveByKey(string sessionId, out Process? process)
    {
        return _runningProcesses.TryRemove(sessionId, out process);
    }

    public bool TryGetRunningProcess(string sessionId, out Process? process)
    {
        return _runningProcesses.TryGetValue(sessionId, out process);
    }

    /// <summary>
    /// 在进程已启动并注册进 <c>_runningProcesses</c> 后绑定 <see cref="Process.Exited"/> 事件，
    /// 随后开启 <see cref="Process.EnableRaisingEvents"/> 并复查 <see cref="Process.HasExited"/> 以消除瞬时退出漏回调窗口。
    /// 注意：回调内严禁调用 <see cref="Process.Dispose"/>，释放统一延后至 stdout/stderr EOF 与 <c>SessionProcessExited</c> 完成后执行。
    /// </summary>
    public static void AttachExitHandler(Process process, Action onExited)
    {
        process.Exited += (_, _) => onExited();
        try
        {
            process.EnableRaisingEvents = true;
            if (process.HasExited)
            {
                onExited();
            }
        }
        catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
        {
            onExited();
        }
    }

    public bool IsTrackedSessionRunning(string key)
    {
        if (_runningProcesses.TryGetValue(key, out Process? existing))
        {
            if (!IsProcessExitedSafe(existing))
            {
                return true;
            }

            _runningProcesses.TryRemove(new KeyValuePair<string, Process>(key, existing));
        }

        return false;
    }

    public bool TryInspectTrackedStatus(string key, out Enum_SessionRunState state)
    {
        if (!_runningProcesses.TryGetValue(key, out Process? process))
        {
            state = Enum_SessionRunState.NotFound;
            return false;
        }

        try
        {
            if (process.HasExited)
            {
                state = Enum_SessionRunState.Exited;
                _runningProcesses.TryRemove(new KeyValuePair<string, Process>(key, process));
            }
            else
            {
                state = Enum_SessionRunState.Running;
            }
        }
        catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
        {
            state = Enum_SessionRunState.Exited;
            _runningProcesses.TryRemove(new KeyValuePair<string, Process>(key, process));
        }

        return true;
    }

    public async Task<bool> IsTrackedSessionStillRunningAfterGraceAsync(string key, CancellationToken cancellationToken)
    {
        if (!_runningProcesses.TryGetValue(key, out Process? existing))
        {
            return false;
        }

        if (IsProcessExitedSafe(existing))
        {
            _runningProcesses.TryRemove(new KeyValuePair<string, Process>(key, existing));
            return false;
        }

        using CancellationTokenSource graceCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        graceCts.CancelAfter(ResumeRunningProcessGraceWindow);
        try
        {
            await existing.WaitForExitAsync(graceCts.Token).ConfigureAwait(false);
            _runningProcesses.TryRemove(new KeyValuePair<string, Process>(key, existing));
            return false;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (OperationCanceledException)
        {
            return !IsProcessExitedSafe(existing);
        }
        catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
        {
            _runningProcesses.TryRemove(new KeyValuePair<string, Process>(key, existing));
            return false;
        }
    }

    public static async Task<bool> IsPersistedProcessStillAliveAfterGraceAsync(
        int pid,
        DateTimeOffset expectedStartTimeUtc,
        CancellationToken cancellationToken)
    {
        if (!IsPersistedProcessAlive(pid, expectedStartTimeUtc))
        {
            return false;
        }

        try
        {
            using Process candidate = Process.GetProcessById(pid);
            if (candidate.HasExited)
            {
                return false;
            }

            DateTimeOffset actualStartUtc = new(candidate.StartTime.ToUniversalTime(), TimeSpan.Zero);
            if ((actualStartUtc - expectedStartTimeUtc).Duration() > PersistedPidStartTolerance)
            {
                return false;
            }

            using CancellationTokenSource graceCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            graceCts.CancelAfter(ResumeRunningProcessGraceWindow);
            await candidate.WaitForExitAsync(graceCts.Token).ConfigureAwait(false);
            return false;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (OperationCanceledException)
        {
            return IsPersistedProcessAlive(pid, expectedStartTimeUtc);
        }
        catch
        {
            return false;
        }
    }

    public async Task WaitForProcessExitAsync(string key, CancellationToken cancellationToken)
    {
        if (_runningProcesses.TryGetValue(key, out Process? process))
        {
            try
            {
                if (!process.HasExited)
                {
                    await process.WaitForExitAsync(cancellationToken).ConfigureAwait(false);
                }
            }
            catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
            {
                // 进程句柄已被回收，视作已退出。
            }
        }
    }

    public void DisposeAllProcesses(Action<string, int?> onProcessKilled)
    {
        foreach (KeyValuePair<string, Process> pair in _runningProcesses.ToArray())
        {
            if (_runningProcesses.TryRemove(pair.Key, out Process? process))
            {
                int? pid = TryReadPidSafe(process);
                TryKillProcess(process);
                onProcessKilled(pair.Key, pid);
                try
                {
                    process.Dispose();
                }
                catch
                {
                    // 忽略已释放进程句柄异常。
                }
            }
        }
    }

    public static int? TryReadPidSafe(Process process)
    {
        try
        {
            return process.Id;
        }
        catch
        {
            return null;
        }
    }

    public static (int? Pid, DateTimeOffset? StartTimeUtc) TryCaptureProcessIdentity(Process process)
    {
        try
        {
            int pid = process.Id;
            DateTimeOffset startTimeUtc = new(process.StartTime.ToUniversalTime(), TimeSpan.Zero);
            return (pid, startTimeUtc);
        }
        catch
        {
            return (null, null);
        }
    }

    public static bool IsPersistedProcessAlive(int pid, DateTimeOffset expectedStartTimeUtc)
    {
        if (pid <= 0)
        {
            return false;
        }

        try
        {
            using Process candidate = Process.GetProcessById(pid);
            if (candidate.HasExited)
            {
                return false;
            }

            DateTimeOffset actualStartUtc = new(candidate.StartTime.ToUniversalTime(), TimeSpan.Zero);
            return (actualStartUtc - expectedStartTimeUtc).Duration() <= PersistedPidStartTolerance;
        }
        catch
        {
            return false;
        }
    }

    public static bool TryKillPersistedProcess(int pid, DateTimeOffset expectedStartTimeUtc)
    {
        if (pid <= 0)
        {
            return false;
        }

        try
        {
            using Process candidate = Process.GetProcessById(pid);
            if (candidate.HasExited)
            {
                return false;
            }

            DateTimeOffset actualStartUtc = new(candidate.StartTime.ToUniversalTime(), TimeSpan.Zero);
            if ((actualStartUtc - expectedStartTimeUtc).Duration() > PersistedPidStartTolerance)
            {
                return false;
            }

            candidate.Kill(entireProcessTree: true);
            return true;
        }
        catch
        {
            return false;
        }
    }

    public static bool IsProcessExitedSafe(Process process)
    {
        try
        {
            return process.HasExited;
        }
        catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
        {
            return true;
        }
    }

    public static void TryKillProcess(Process process)
    {
        try
        {
            if (!process.HasExited)
            {
                process.Kill(entireProcessTree: true);
            }
        }
        catch
        {
            // 忽略进程已退出时的竞态异常。
        }
    }
}
