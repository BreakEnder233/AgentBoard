using AgentBoard.Adapters.Models;

namespace AgentBoard.Adapters.Abstractions;

/// <summary>
/// 支持主动探测连通性状态的运行环境适配器扩展接口。
/// </summary>
public interface IProbeableHarnessAdapter
{
    Task<HarnessProbeResult> ProbeAsync(bool clearOnFailure, CancellationToken cancellationToken);
}
