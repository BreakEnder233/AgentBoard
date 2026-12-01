using AgentBoard.Adapters.Models;

namespace AgentBoard.Adapters.Abstractions;

public interface IHarnessAdapter
{
    string Name { get; }
    bool IsAvailable { get; }
    string StatusSummary { get; }

    Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken);
    Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken);
    Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken);
    string BuildSessionOpenHint(string sessionId);
}
