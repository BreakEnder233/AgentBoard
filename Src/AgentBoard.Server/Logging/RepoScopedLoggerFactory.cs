using Microsoft.Extensions.Logging;

namespace AgentBoard.Server.Logging;

/// <summary>
/// 仓库作用域日志工厂：将单仓子服务的日志同时写入该仓库隔离的 BoardLogStore 与宿主全局 ILoggerFactory，
/// 避免活跃仓库运行日志为空或跨仓日志串扰。
/// </summary>
public sealed class RepoScopedLoggerFactory : ILoggerFactory
{
    private readonly ILoggerFactory _innerFactory;
    private readonly BoardLogStore _repoLogStore;
    private readonly LogLevel _minLevel;

    public RepoScopedLoggerFactory(
        ILoggerFactory innerFactory,
        BoardLogStore repoLogStore,
        LogLevel minLevel)
    {
        _innerFactory = innerFactory;
        _repoLogStore = repoLogStore;
        _minLevel = minLevel;
    }

    public ILogger CreateLogger(string categoryName)
    {
        ILogger inner = _innerFactory.CreateLogger(categoryName);
        return new RepoScopedLogger(categoryName, inner, _repoLogStore, _minLevel);
    }

    public void AddProvider(ILoggerProvider provider)
    {
        _innerFactory.AddProvider(provider);
    }

    public void Dispose()
    {
        // 不释放共享的宿主 _innerFactory，仅由宿主停机时释放。
    }

    private sealed class RepoScopedLogger : ILogger
    {
        private readonly string _categoryName;
        private readonly ILogger _inner;
        private readonly BoardLogStore _repoLogStore;
        private readonly LogLevel _minLevel;

        public RepoScopedLogger(
            string categoryName,
            ILogger inner,
            BoardLogStore repoLogStore,
            LogLevel minLevel)
        {
            _categoryName = categoryName;
            _inner = inner;
            _repoLogStore = repoLogStore;
            _minLevel = minLevel;
        }

        public IDisposable? BeginScope<TState>(TState state) where TState : notnull => _inner.BeginScope(state);

        public bool IsEnabled(LogLevel logLevel) => logLevel >= _minLevel || _inner.IsEnabled(logLevel);

        public void Log<TState>(
            LogLevel logLevel,
            EventId eventId,
            TState state,
            Exception? exception,
            Func<TState, Exception?, string> formatter)
        {
            _inner.Log(logLevel, eventId, state, exception, formatter);
            if (logLevel < _minLevel || logLevel == LogLevel.None)
            {
                return;
            }

            string message = formatter(state, exception);
            if (string.IsNullOrWhiteSpace(message) && exception is null)
            {
                return;
            }

            _repoLogStore.Append(logLevel, _categoryName, eventId.Id, message, exception);
        }
    }
}
