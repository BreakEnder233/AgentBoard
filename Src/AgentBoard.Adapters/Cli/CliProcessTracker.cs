using System.Collections.Concurrent;
using System.Diagnostics;
using AgentBoard.Adapters.Models;

namespace AgentBoard.Adapters.Cli;

/// <summary>
/// 引用计数 <see cref="Process"/> 生命周期句柄：仅当追踪表与 stdout/stderr 排空任务全部释放引用后才真正 <see cref="Process.Dispose"/>，
/// 彻底消除 <c>CancelSessionAsync</c> / <c>Dispose()</c> 与流排空之间的 <see cref="ObjectDisposedException"/> 竞态，
/// 以及子进程提前关闭管道但尚未退出时的句柄泄漏。
/// </summary>
internal sealed class RefCountedProcessHandle
{
    private int _refCount = 1;
    private int _disposed;

    public RefCountedProcessHandle(
        Process process,
        long launchGeneration,
        int? pid,
        DateTimeOffset? startTimeUtc)
    {
        Process = process;
        LaunchGeneration = launchGeneration;
        Pid = pid;
        StartTimeUtc = startTimeUtc;
    }

    public Process Process { get; }
    public long LaunchGeneration { get; }
    public int? Pid { get; }
    public DateTimeOffset? StartTimeUtc { get; }
    public bool IsDisposed => Volatile.Read(ref _disposed) != 0;
    public int CurrentRefCount => Volatile.Read(ref _refCount);

    public bool TryAddRef()
    {
        while (true)
        {
            int current = Volatile.Read(ref _refCount);
            if (current <= 0)
            {
                return false;
            }

            if (Interlocked.CompareExchange(ref _refCount, current + 1, current) == current)
            {
                return true;
            }
        }
    }

    public void ReleaseRef()
    {
        int remaining = Interlocked.Decrement(ref _refCount);
        if (remaining == 0 && Interlocked.Exchange(ref _disposed, 1) == 0)
        {
            try
            {
                Process.Dispose();
            }
            catch
            {
                // 忽略进程句柄回收阶段异常。
            }
        }
    }

    public bool TryKill()
    {
        if (!TryAddRef())
        {
            return false;
        }

        try
        {
            if (!Process.HasExited)
            {
                Process.Kill(entireProcessTree: true);
                return true;
            }

            return false;
        }
        catch
        {
            return false;
        }
        finally
        {
            ReleaseRef();
        }
    }

    public bool IsExitedSafe()
    {
        if (!TryAddRef())
        {
            return true;
        }

        try
        {
            return Process.HasExited;
        }
        catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
        {
            return true;
        }
        finally
        {
            ReleaseRef();
        }
    }

    public async Task<bool> WaitForExitBoundedAsync(TimeSpan timeout, CancellationToken cancellationToken)
    {
        if (!TryAddRef())
        {
            return true;
        }

        try
        {
            if (Process.HasExited)
            {
                return true;
            }

            using CancellationTokenSource waitCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            waitCts.CancelAfter(timeout);
            await Process.WaitForExitAsync(waitCts.Token).ConfigureAwait(false);
            return true;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (OperationCanceledException)
        {
            return IsExitedSafe();
        }
        catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
        {
            return true;
        }
        finally
        {
            ReleaseRef();
        }
    }

    public async Task WaitForExitAsync(CancellationToken cancellationToken)
    {
        if (!TryAddRef())
        {
            return;
        }

        try
        {
            if (!Process.HasExited)
            {
                await Process.WaitForExitAsync(cancellationToken).ConfigureAwait(false);
            }
        }
        catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
        {
            // 进程句柄已回收，视作已退出。
        }
        finally
        {
            ReleaseRef();
        }
    }
}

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

    private readonly ConcurrentDictionary<string, RefCountedProcessHandle> _runningProcesses = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, byte> _resumingSessions = new(StringComparer.Ordinal);
    private long _launchGenerationSeq;

    public long NextLaunchGeneration() => Interlocked.Increment(ref _launchGenerationSeq);

    /// <summary>
    /// 无锁查询指定会话当前是否持有运行中进程登记，用于单向注入 <see cref="CliNativeSessionStore"/>。
    /// </summary>
    public bool IsRunningKey(string sessionId) => _runningProcesses.ContainsKey(sessionId);

    public void RegisterLaunchedProcess(string sessionId, RefCountedProcessHandle handle)
    {
        if (_runningProcesses.TryRemove(sessionId, out RefCountedProcessHandle? previous))
        {
            previous.ReleaseRef();
        }

        _runningProcesses[sessionId] = handle;
    }

    public bool TryRegisterResumedProcess(string sessionId, RefCountedProcessHandle handle)
    {
        return _runningProcesses.TryAdd(sessionId, handle);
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
    /// 值匹配 CAS 移除并释放追踪表持有的引用，防止旧进程延迟退出回调误删已被续跑新进程接管的活跃句柄。
    /// </summary>
    public bool TryRemoveExact(string sessionId, RefCountedProcessHandle handle)
    {
        if (_runningProcesses.TryRemove(new KeyValuePair<string, RefCountedProcessHandle>(sessionId, handle)))
        {
            handle.ReleaseRef();
            return true;
        }

        return false;
    }

    /// <summary>
    /// 按键摘除并把追踪表引用所有权移交给调用方（调用方必须在 finally 中调用 <see cref="RefCountedProcessHandle.ReleaseRef"/>）。
    /// </summary>
    public bool TryRemoveByKey(string sessionId, out RefCountedProcessHandle? handle)
    {
        return _runningProcesses.TryRemove(sessionId, out handle);
    }

    /// <summary>
    /// 在进程已启动并注册进 <c>_runningProcesses</c> 后绑定 <see cref="Process.Exited"/> 事件，
    /// 随后开启 <see cref="Process.EnableRaisingEvents"/> 并复查 <see cref="Process.HasExited"/> 以消除瞬时退出漏回调窗口。
    /// </summary>
    public static void AttachExitHandler(RefCountedProcessHandle handle, Action onExited)
    {
        if (!handle.TryAddRef())
        {
            onExited();
            return;
        }

        try
        {
            handle.Process.Exited += (_, _) => onExited();
            handle.Process.EnableRaisingEvents = true;
            if (handle.Process.HasExited)
            {
                onExited();
            }
        }
        catch (Exception ex) when (ex is ObjectDisposedException or InvalidOperationException)
        {
            onExited();
        }
        finally
        {
            handle.ReleaseRef();
        }
    }

    public bool IsTrackedSessionRunning(string key)
    {
        if (_runningProcesses.TryGetValue(key, out RefCountedProcessHandle? existing))
        {
            if (!existing.IsExitedSafe())
            {
                return true;
            }

            TryRemoveExact(key, existing);
        }

        return false;
    }

    public bool TryInspectTrackedStatus(string key, out Enum_SessionRunState state)
    {
        if (!_runningProcesses.TryGetValue(key, out RefCountedProcessHandle? handle))
        {
            state = Enum_SessionRunState.NotFound;
            return false;
        }

        if (handle.IsExitedSafe())
        {
            state = Enum_SessionRunState.Exited;
            TryRemoveExact(key, handle);
        }
        else
        {
            state = Enum_SessionRunState.Running;
        }

        return true;
    }

    public async Task<bool> IsTrackedSessionStillRunningAfterGraceAsync(string key, CancellationToken cancellationToken)
    {
        if (!_runningProcesses.TryGetValue(key, out RefCountedProcessHandle? existing))
        {
            return false;
        }

        if (existing.IsExitedSafe())
        {
            TryRemoveExact(key, existing);
            return false;
        }

        bool exited = await existing.WaitForExitBoundedAsync(ResumeRunningProcessGraceWindow, cancellationToken).ConfigureAwait(false);
        if (exited)
        {
            TryRemoveExact(key, existing);
            return false;
        }

        return !existing.IsExitedSafe();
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
        if (_runningProcesses.TryGetValue(key, out RefCountedProcessHandle? handle))
        {
            await handle.WaitForExitAsync(cancellationToken).ConfigureAwait(false);
        }
    }

    public void DisposeAllProcesses(Action<string, int?> onProcessKilled)
    {
        foreach (KeyValuePair<string, RefCountedProcessHandle> pair in _runningProcesses.ToArray())
        {
            if (_runningProcesses.TryRemove(pair.Key, out RefCountedProcessHandle? handle))
            {
                try
                {
                    handle.TryKill();
                    onProcessKilled(pair.Key, handle.Pid);
                }
                finally
                {
                    handle.ReleaseRef();
                }
            }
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
}
