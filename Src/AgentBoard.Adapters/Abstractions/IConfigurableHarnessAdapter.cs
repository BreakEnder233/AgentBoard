using AgentBoard.Adapters.Models;

namespace AgentBoard.Adapters.Abstractions;

/// <summary>
/// 支持运行时手动配置连接参数并校验连通性的适配器扩展接口。
/// </summary>
public interface IConfigurableHarnessAdapter
{
    Task<HarnessProbeResult> ConnectAsync(HarnessConnectionRequest request, CancellationToken cancellationToken);
}
