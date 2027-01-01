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
    /// <summary>
    /// 校验目标会话是否支持在指定新工作目录（例如原单重开后新分配的隔离 Worktree）中安全热续跑。
    /// 服务端托管型适配器（Paseo / RemoteBridge）默认跟随 SupportsSessionResume；
    /// 绑定本地 cwd 的 CLI 适配器（Claude Code / Codex）须复写并校验工作目录一致性。
    /// </summary>
    bool CanResumeSessionInWorkingDirectory(string sessionId, string? targetWorkingDirectory) =>
        Capabilities.SupportsSessionResume;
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
