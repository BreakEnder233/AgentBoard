using AgentBoard.Core.Models;

namespace AgentBoard.Core.Vcs;

public sealed class VcsPreCommitGuardContext
{
    public required long TaskId { get; init; }
    public required Dictionary<string, VcsFileEntry> CandidateFiles { get; init; }
    public IReadOnlySet<string> UpstreamChangedPaths { get; init; } = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
    public List<string> AutoMergedFiles { get; } = [];
    public bool IsGitRebase { get; init; }
}

public interface IVcsWorkspaceProvider
{
    VcsCapabilities Capabilities { get; }
    Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken);
    Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken);
    Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken);
    Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken);
    Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken);
    Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken);
    Task<VcsApplyResult> ApplyToBaselineAsync(
        TaskItem task,
        VcsCandidateSnapshot? expectedSubmittedCandidate,
        Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
        CancellationToken cancellationToken);
    Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken);
    Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken);
    Task HydrateExpandedScopesAsync(TaskItem task, IReadOnlyList<string> addedPaths, CancellationToken cancellationToken)
        => Task.CompletedTask;
    void InvalidateIsolationModeCache() { }
}
