using AgentBoard.Core.Enums;

namespace AgentBoard.Server.Services;

public enum Enum_UpdateOperationState
{
    Idle = 0,
    Checking = 1,
    Downloading = 2,
    Verifying = 3,
    Extracting = 4,
    Pulling = 5,
    Draining = 6,
    Switching = 7,
    Failed = 8
}

public sealed class UpdateStatusPayload
{
    public string BootId { get; set; } = string.Empty;
    public Enum_UpdateInstallMode InstallMode { get; set; }
    public string CurrentVersion { get; set; } = string.Empty;
    public string CurrentCommit { get; set; } = string.Empty;
    public DateTimeOffset? BuiltAtUtc { get; set; }
    public string InstallDirectory { get; set; } = string.Empty;
    public string DefaultFeedUrl { get; set; } = string.Empty;
    public string ConfiguredFeedUrl { get; set; } = string.Empty;
    public string EffectiveFeedUrl { get; set; } = string.Empty;
    public string? GitBranch { get; set; }
    public string? GitUpstream { get; set; }
    public UpdateCheckResult? LastCheck { get; set; }
    public Enum_UpdateOperationState State { get; set; }
    public string StageMessage { get; set; } = string.Empty;
    public double? ProgressPercent { get; set; }
    public long DownloadedBytes { get; set; }
    public long? TotalBytes { get; set; }
    public double? BytesPerSecond { get; set; }
    public string? TargetVersion { get; set; }
    public string? ErrorMessage { get; set; }
    public int ActiveMergeCount { get; set; }
    public int ActiveTestCount { get; set; }
    public LastUpdateResult? LastResult { get; set; }
}

public sealed class UpdateCheckResult
{
    public DateTimeOffset CheckedAtUtc { get; set; }
    public bool HasUpdate { get; set; }
    public bool CanApply { get; set; }
    public string? BlockedReason { get; set; }
    public string CurrentVersion { get; set; } = string.Empty;
    public string LatestVersion { get; set; } = string.Empty;
    public string? LatestCommit { get; set; }
    public DateTimeOffset? PublishedAtUtc { get; set; }
    public string ReleaseNotes { get; set; } = string.Empty;
    public long? AssetSizeBytes { get; set; }
    public int BehindCount { get; set; }
    public int AheadCount { get; set; }
    public int DirtyFileCount { get; set; }
    public string? GitBranch { get; set; }
    public string? GitUpstream { get; set; }
}

public sealed class LastUpdateResult
{
    public DateTimeOffset FinishedAtUtc { get; set; }
    public bool Succeeded { get; set; }
    public bool RolledBack { get; set; }
    public string FromVersion { get; set; } = string.Empty;
    public string ToVersion { get; set; } = string.Empty;
    public Enum_UpdateInstallMode InstallMode { get; set; }
    public string Message { get; set; } = string.Empty;
}

public sealed class UpdateManifest
{
    public string Version { get; set; } = string.Empty;
    public string Tag { get; set; } = string.Empty;
    public string Commit { get; set; } = string.Empty;
    public string Rid { get; set; } = string.Empty;
    public DateTimeOffset? BuiltAtUtc { get; set; }
    public string ReleaseNotes { get; set; } = string.Empty;
    public string AssetName { get; set; } = string.Empty;
    public string DownloadUrl { get; set; } = string.Empty;
    public long? SizeBytes { get; set; }
    public string Sha256 { get; set; } = string.Empty;
}

public sealed class ReleaseMetaInfo
{
    public string Version { get; set; } = string.Empty;
    public string? Tag { get; set; }
    public string? Commit { get; set; }
    public string? Rid { get; set; }
    public DateTimeOffset? BuiltAtUtc { get; set; }
}

public sealed record ResolvedUpdateUrls(string ManifestUrl, string? DownloadUrl);

public sealed class SavedRepoRuntimeSnapshot
{
    public bool DispatchPaused { get; set; }
    public bool QueuesPaused { get; set; }
    public int MaxConcurrency { get; set; }
    public int MaxConcurrentTestRuns { get; set; }
    public int TestMaxCpuCores { get; set; }
}

public sealed class PendingUpdatePlan
{
    public Enum_UpdateInstallMode Mode { get; set; }
    public int OldPid { get; set; }
    public string OldBootId { get; set; } = string.Empty;
    public string ServerBaseUrl { get; set; } = string.Empty;
    public string ListenHost { get; set; } = string.Empty;
    public int ListenPort { get; set; }
    public string UserHomeDirectory { get; set; } = string.Empty;
    public string FromVersion { get; set; } = string.Empty;
    public string ToVersion { get; set; } = string.Empty;
    public string? PreviousReleaseDirectory { get; set; }
    public string? TargetReleaseDirectory { get; set; }
    public string? GitRepoRoot { get; set; }
    public string? StagingDirectory { get; set; }
    public bool ForceDuringMerge { get; set; }
    public string ShutdownToken { get; set; } = string.Empty;
    public Dictionary<string, SavedRepoRuntimeSnapshot> SavedRuntime { get; set; } = [];
    public List<string> LoadedRepoIds { get; set; } = [];
}
