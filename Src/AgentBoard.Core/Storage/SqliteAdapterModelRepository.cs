using AgentBoard.Core.Models;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Core.Storage;

public sealed class SqliteAdapterModelRepository : IAdapterModelRepository
{
    private readonly string _connectionString;
    private readonly ISqliteTransactionScope? _transactionScope;
    private readonly Lock _syncRoot = new();

    public SqliteAdapterModelRepository(string databasePath, ISqliteTransactionScope? transactionScope = null)
    {
        _connectionString = SqliteConnectionHelper.BuildConnectionString(databasePath);
        _transactionScope = transactionScope;
    }

    public IReadOnlyList<AdapterModelOption> GetCustomModels(string? adapterName = null)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            List<AdapterModelOption> models = [];
            string sql = string.IsNullOrWhiteSpace(adapterName)
                ? """
                    SELECT AdapterName, ModelId, DisplayName, Description, SortOrder
                    FROM AdapterModels
                    ORDER BY AdapterName ASC, SortOrder ASC, ModelId ASC;
                    """
                : """
                    SELECT AdapterName, ModelId, DisplayName, Description, SortOrder
                    FROM AdapterModels
                    WHERE AdapterName = $adapterName
                    ORDER BY SortOrder ASC, ModelId ASC;
                    """;
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, sql);
            if (!string.IsNullOrWhiteSpace(adapterName))
            {
                command.Parameters.AddWithValue("$adapterName", adapterName.Trim());
            }

            using SqliteDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                models.Add(new AdapterModelOption
                {
                    AdapterName = reader.GetString(0),
                    ModelId = reader.GetString(1),
                    DisplayName = reader.GetString(2),
                    Description = reader.GetString(3),
                    Source = "custom",
                    IsCustom = true,
                    SortOrder = reader.GetInt32(4)
                });
            }
            return (IReadOnlyList<AdapterModelOption>)models;
        });
    }

    public void UpsertCustomModel(AdapterModelOption model)
    {
        SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                INSERT INTO AdapterModels (AdapterName, ModelId, DisplayName, Description, SortOrder)
                VALUES ($adapterName, $modelId, $displayName, $description, $sortOrder)
                ON CONFLICT(AdapterName, ModelId) DO UPDATE SET
                    DisplayName = excluded.DisplayName,
                    Description = excluded.Description,
                    SortOrder = excluded.SortOrder;
                """);
            command.Parameters.AddWithValue("$adapterName", model.AdapterName.Trim());
            command.Parameters.AddWithValue("$modelId", model.ModelId.Trim());
            command.Parameters.AddWithValue("$displayName", string.IsNullOrWhiteSpace(model.DisplayName) ? model.ModelId.Trim() : model.DisplayName.Trim());
            command.Parameters.AddWithValue("$description", model.Description.Trim());
            command.Parameters.AddWithValue("$sortOrder", model.SortOrder);
            command.ExecuteNonQuery();
        });
    }

    public bool DeleteCustomModel(string adapterName, string modelId)
    {
        return SqliteConnectionHelper.ExecuteWithScope(_transactionScope, _connectionString, _syncRoot, (connection, tx) =>
        {
            using SqliteCommand command = SqliteConnectionHelper.CreateCommand(connection, tx, """
                DELETE FROM AdapterModels
                WHERE AdapterName = $adapterName AND ModelId = $modelId;
                """);
            command.Parameters.AddWithValue("$adapterName", adapterName.Trim());
            command.Parameters.AddWithValue("$modelId", modelId.Trim());
            return command.ExecuteNonQuery() > 0;
        });
    }
}
