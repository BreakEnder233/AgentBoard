using AgentBoard.Adapters.Models;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Abstractions;

public interface IHarnessAdapter
{
    string Name { get; }
    bool IsAvailable { get; }
    string StatusSummary { get; }
    HarnessCapabilities Capabilities => HarnessCapabilities.CreateDefault(Name);

    IReadOnlyList<AdapterModelOption> GetBuiltInModels() => [];
    string ResolveUnconfiguredTierFallback(string tierKey, string fallbackModel) => fallbackModel;
    Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken);
    Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken) =>
        Task.FromResult(false);
    Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken = default) =>
        SendPromptToSessionAsync(sessionId, prompt, cancellationToken);
    Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken);
    Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken);
    Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken) => Task.FromResult(false);
    Task<IReadOnlyList<string>> ListTaskSessionIdsAsync(long taskId, CancellationToken cancellationToken) =>
        Task.FromResult<IReadOnlyList<string>>([]);
    Task<IReadOnlyList<string>> ListDelegationSessionIdsAsync(string delegationRunId, CancellationToken cancellationToken) =>
        Task.FromResult<IReadOnlyList<string>>([]);
    Task<AdapterSubagentActivity?> GetSubagentActivityAsync(string parentSessionId, CancellationToken cancellationToken) =>
        Task.FromResult<AdapterSubagentActivity?>(null);
    Task<AdapterSessionUsage?> GetSessionUsageAsync(string sessionId, CancellationToken cancellationToken) =>
        Task.FromResult<AdapterSessionUsage?>(null);
    Task<AdapterSessionUsage?> WaitForSessionExitAndUsageAsync(string sessionId, CancellationToken cancellationToken) =>
        GetSessionUsageAsync(sessionId, cancellationToken);
    Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? currentTitle, string mergedCommitHash, CancellationToken cancellationToken) => Task.FromResult(false);
    string BuildSessionOpenHint(string sessionId);
}
