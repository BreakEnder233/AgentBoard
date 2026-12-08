using Microsoft.Extensions.Logging;

namespace AgentBoard.Server.Logging;

public sealed class BoardFileLoggerProvider : ILoggerProvider
{
    private readonly BoardLogStore _store;
    private readonly LogLevel _minLevel;

    public BoardFileLoggerProvider(BoardLogStore store, LogLevel minLevel)
    {
        _store = store;
        _minLevel = minLevel;
    }

    public ILogger CreateLogger(string categoryName)
    {
        return new BoardFileLogger(_store, categoryName, _minLevel);
    }

    public void Dispose()
    {
        // BoardLogStore 生命周期由 DI 容器统一管理。
    }
}
