using AgentBoard.Core.Models;

namespace AgentBoard.Core.Storage;

public interface IAdapterModelRepository
{
    IReadOnlyList<AdapterModelOption> GetCustomModels(string? adapterName = null);
    void UpsertCustomModel(AdapterModelOption model);
    bool DeleteCustomModel(string adapterName, string modelId);
}
