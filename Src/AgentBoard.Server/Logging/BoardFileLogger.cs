using Microsoft.Extensions.Logging;

namespace AgentBoard.Server.Logging;

internal sealed class BoardFileLogger : ILogger
{
    private readonly BoardLogStore _store;
    private readonly string _categoryName;
    private readonly LogLevel _minLevel;
    private readonly bool _isFrameworkNoiseCategory;

    public BoardFileLogger(BoardLogStore store, string categoryName, LogLevel minLevel)
    {
        _store = store;
        _categoryName = categoryName;
        _minLevel = minLevel;
        _isFrameworkNoiseCategory =
            categoryName.StartsWith("Microsoft.AspNetCore.", StringComparison.OrdinalIgnoreCase) ||
            categoryName.StartsWith("Microsoft.Extensions.Http.", StringComparison.OrdinalIgnoreCase) ||
            categoryName.StartsWith("System.Net.Http.HttpClient.", StringComparison.OrdinalIgnoreCase);
    }

    public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;

    public bool IsEnabled(LogLevel logLevel)
    {
        if (logLevel == LogLevel.None)
        {
            return false;
        }

        if (_isFrameworkNoiseCategory && logLevel < LogLevel.Warning)
        {
            return false;
        }

        return logLevel >= _minLevel;
    }

    public void Log<TState>(
        LogLevel logLevel,
        EventId eventId,
        TState state,
        Exception? exception,
        Func<TState, Exception?, string> formatter)
    {
        if (!IsEnabled(logLevel))
        {
            return;
        }

        string message = formatter(state, exception);
        if (string.IsNullOrEmpty(message) && exception is null)
        {
            return;
        }

        _store.Append(logLevel, _categoryName, eventId.Id, message, exception);
    }
}
