using AgentBoard.Adapters.Models;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Abstractions;

public interface IHarnessAdapter
{
    string Name { get; }
    bool IsAvailable { get; }
    string StatusSummary { get; }

    IReadOnlyList<AdapterModelOption> GetBuiltInModels() => [];
    Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken);
    Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken);
    Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken);
    string BuildSessionOpenHint(string sessionId);
}
