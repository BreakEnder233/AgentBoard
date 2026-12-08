using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Abstractions;

/// <summary>
/// 支持主动向远端或守护进程刷新可用模型列表的适配器扩展接口。
/// </summary>
public interface IModelRefreshableHarnessAdapter
{
    Task<IReadOnlyList<AdapterModelOption>> RefreshModelsAsync(CancellationToken cancellationToken);
}
