using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

internal static class SqliteConnectionHelper
{
    public static string BuildConnectionString(string databasePath)
    {
        SqliteConnectionStringBuilder builder = new()
        {
            DataSource = databasePath,
            Mode = SqliteOpenMode.ReadWriteCreate,
            Cache = SqliteCacheMode.Shared
        };
        return builder.ToString();
    }

    public static SqliteConnection Open(string connectionString)
    {
        SqliteConnection connection = new(connectionString);
        connection.Open();
        using SqliteCommand pragma = connection.CreateCommand();
        pragma.CommandText = "PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;";
        pragma.ExecuteNonQuery();
        return connection;
    }

    public static T ExecuteWithScope<T>(
        ISqliteTransactionScope? transactionScope,
        string connectionString,
        Lock fallbackLock,
        Func<SqliteConnection, SqliteTransaction?, T> callback)
    {
        if (transactionScope is not null)
        {
            return transactionScope.ExecuteWithConnection(callback);
        }

        lock (fallbackLock)
        {
            using SqliteConnection connection = Open(connectionString);
            return callback(connection, null);
        }
    }

    public static void ExecuteWithScope(
        ISqliteTransactionScope? transactionScope,
        string connectionString,
        Lock fallbackLock,
        Action<SqliteConnection, SqliteTransaction?> callback)
    {
        ExecuteWithScope(transactionScope, connectionString, fallbackLock, (conn, tx) =>
        {
            callback(conn, tx);
            return 0;
        });
    }

    public static void ExecuteInLocalOrAmbientTransaction(
        SqliteConnection connection,
        SqliteTransaction? ambientTransaction,
        Action<SqliteConnection, SqliteTransaction> callback)
    {
        if (ambientTransaction is not null)
        {
            callback(connection, ambientTransaction);
            return;
        }

        using SqliteTransaction localTransaction = connection.BeginTransaction();
        try
        {
            callback(connection, localTransaction);
            localTransaction.Commit();
        }
        catch
        {
            localTransaction.Rollback();
            throw;
        }
    }

    public static SqliteCommand CreateCommand(
        SqliteConnection connection,
        SqliteTransaction? transaction,
        string commandText)
    {
        SqliteCommand command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = commandText;
        return command;
    }

    public static void EnsureColumnExists(
        SqliteConnection connection,
        string tableName,
        string columnName,
        string columnDefinition,
        SqliteTransaction? transaction = null)
    {
        using SqliteCommand checkCommand = CreateCommand(connection, transaction, $"PRAGMA table_info({tableName});");
        using SqliteDataReader reader = checkCommand.ExecuteReader();
        while (reader.Read())
        {
            if (string.Equals(reader.GetString(1), columnName, StringComparison.OrdinalIgnoreCase))
            {
                return;
            }
        }

        using SqliteCommand alterCommand = CreateCommand(
            connection,
            transaction,
            $"ALTER TABLE {tableName} ADD COLUMN {columnName} {columnDefinition};");
        alterCommand.ExecuteNonQuery();
    }
}
