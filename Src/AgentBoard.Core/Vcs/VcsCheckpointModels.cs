using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Vcs;

/// <summary>
/// 仓外 Delta+CAS 检查点摘要元数据（全 VCS 6 种隔离模式统一契约）。
/// </summary>
public sealed class VcsCheckpointInfo
{
    public string CheckpointId { get; init; } = string.Empty;
    public string? Label { get; init; }
    public DateTimeOffset CreatedAtUtc { get; init; }
    public Enum_VcsKind VcsKind { get; init; }
    public Enum_WorkspaceIsolationMode IsolationMode { get; init; }
    public string BaselineId { get; init; } = string.Empty;
    public string? GitHeadCommit { get; init; }
    public string Fingerprint { get; init; } = string.Empty;
    public int ChangedFileCount { get; init; }
    public long TotalDeltaBytes { get; init; }
    public IReadOnlyList<string> ChangedPaths { get; init; } = [];
}

/// <summary>
/// 检查点 Diff 的单文件行级改动统计与 Hunk 行区间摘要。
/// </summary>
public sealed class VcsCheckpointFileLineChange
{
    public string RelativePath { get; init; } = string.Empty;
    public VcsFileChangeKind ChangeKind { get; init; } = VcsFileChangeKind.Modified;
    public bool IsBinary { get; init; }
    public int AddedLines { get; init; }
    public int RemovedLines { get; init; }
    public IReadOnlyList<string> ChangedLineRanges { get; init; } = [];
}

/// <summary>
/// 检查点 Diff 结果：支持基线到当前工作区（<c>cumulative</c>）与指定检查点到当前工作区（<c>round</c>）两种模式。
/// </summary>
public sealed class VcsCheckpointDiffResult
{
    public string Mode { get; init; } = "cumulative";
    public string? FromCheckpointId { get; init; }
    public string BaselineId { get; init; } = string.Empty;
    public string? FromGitHeadCommit { get; init; }
    public string? CurrentGitHeadCommit { get; init; }
    public IReadOnlyList<VcsCheckpointFileLineChange> Files { get; init; } = [];
    public int TotalAddedLines { get; init; }
    public int TotalRemovedLines { get; init; }
    public string UnifiedDiff { get; init; } = string.Empty;
    public bool Truncated { get; init; }
    public int MaxBytes { get; init; }
}

/// <summary>
/// 检查点回滚选项：支持显式强制覆盖人工分叉修改（<see cref="Force"/>）与调用方预期工作区指纹（<see cref="ExpectedWorkspaceFingerprint"/>）。
/// </summary>
public sealed class VcsCheckpointRollbackOptions
{
    public bool Force { get; init; }
    public string? ExpectedWorkspaceFingerprint { get; init; }
}

/// <summary>
/// 检查点回滚结果：包含结构化错误码（如 <c>WORKSPACE_DIVERGED</c>、<c>CHECKPOINT_BASELINE_UNAVAILABLE</c>）、分叉诊断与受影响路径明细。
/// </summary>
public sealed class VcsCheckpointRollbackResult
{
    public bool Succeeded { get; init; }
    public string CheckpointId { get; init; } = string.Empty;
    public string? ErrorCode { get; init; }
    public string? ErrorMessage { get; init; }
    public string? RestoredGitHeadCommit { get; init; }
    public string? ExpectedWorkspaceFingerprint { get; init; }
    public string? CurrentWorkspaceFingerprint { get; init; }
    public IReadOnlyList<string> DivergedFiles { get; init; } = [];
    public bool DivergenceBlocked { get; init; }
    public IReadOnlyList<string> RestoredFiles { get; init; } = [];
    public IReadOnlyList<string> DeletedFiles { get; init; } = [];
    public IReadOnlyList<string> UnchangedFiles { get; init; } = [];
    public IReadOnlyList<string> MissingBaselineFiles { get; init; } = [];
}
