using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

/// <summary>
/// 共享单数据库连接与事务作用域，防止多仓储并发写入 SQLite 时发生同线程自锁（SQLITE_BUSY）。
/// </summary>
public interface ISqliteTransactionScope
{
    T ExecuteWithConnection<T>(Func<SqliteConnection, SqliteTransaction?, T> callback);
}
