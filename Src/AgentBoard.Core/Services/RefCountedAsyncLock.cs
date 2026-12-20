namespace AgentBoard.Core.Services;

/// <summary>
/// 引用计数异步互斥门控封装：仅在已标记退役且引用计数归零时释放底层 <see cref="SemaphoreSlim"/>，
/// 彻底避免并发停机或缓存淘汰时直接 <c>Dispose</c> 导致在途异步调用方触发 <see cref="ObjectDisposedException"/>。
/// </summary>
public sealed class RefCountedAsyncLock
{
    private readonly SemaphoreSlim _semaphore = new(1, 1);
    private readonly Lock _sync = new();
    private int _refCount;
    private bool _retired;
    private bool _disposed;

    public int RefCount
    {
        get
        {
            lock (_sync)
            {
                return _refCount;
            }
        }
    }

    public bool IsRetired
    {
        get
        {
            lock (_sync)
            {
                return _retired;
            }
        }
    }

    public bool IsDisposed
    {
        get
        {
            lock (_sync)
            {
                return _disposed;
            }
        }
    }

    public bool TryAddRef()
    {
        lock (_sync)
        {
            if (_retired || _disposed)
            {
                return false;
            }

            _refCount++;
            return true;
        }
    }

    public Task WaitAsync(CancellationToken cancellationToken)
        => _semaphore.WaitAsync(cancellationToken);

    public void ReleaseSemaphore()
        => _semaphore.Release();

    public void MarkRetired()
    {
        lock (_sync)
        {
            _retired = true;
        }
    }

    public void ReleaseRef()
    {
        bool shouldDispose = false;
        lock (_sync)
        {
            if (_refCount > 0)
            {
                _refCount--;
            }

            if (_retired && _refCount == 0 && !_disposed)
            {
                _disposed = true;
                shouldDispose = true;
            }
        }

        if (shouldDispose)
        {
            _semaphore.Dispose();
        }
    }

    public void RetireAndDisposeIfUnreferenced()
    {
        bool shouldDispose = false;
        lock (_sync)
        {
            _retired = true;
            if (_refCount == 0 && !_disposed)
            {
                _disposed = true;
                shouldDispose = true;
            }
        }

        if (shouldDispose)
        {
            _semaphore.Dispose();
        }
    }
}
