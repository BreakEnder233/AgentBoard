using System.Collections.Concurrent;
using System.Text;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// 全 VCS 中立的仓外 Delta + SHA-256 CAS 检查点存储引擎：
/// 统一存放于 <c>.agentboard-data/vcs-snapshots/&lt;vcs&gt;-task-&lt;id&gt;/checkpoints/</c>（含 <c>blobs/</c>、<c>manifests/</c>、<c>index.json</c>），
/// 零工作树污染、零 <c>.git/refs/</c> 泄漏；默认上限 30 个检查点自动淘汰并 GC 无引用 blob，单次 delta 限制 ≤500 文件 / ≤100 MB。
/// </summary>
internal sealed class VcsCheckpointStore
{
    public const int DEFAULT_MAX_CHECKPOINTS = 30;
    public const int DEFAULT_MAX_REVIEW_CHECKPOINTS = 8;
    public const string REVIEW_CHECKPOINT_LABEL_PREFIX = "wf:review:";
    public const int DEFAULT_MAX_DELTA_FILES = 500;
    public const long DEFAULT_MAX_DELTA_BYTES = 100L * 1024 * 1024;

    private static readonly ConcurrentDictionary<string, SemaphoreSlim> PathLocks =
        new(OperatingSystem.IsWindows() ? StringComparer.OrdinalIgnoreCase : StringComparer.Ordinal);

    private readonly BoardProjectConfig _config;
    private readonly Enum_VcsKind _vcsKind;
    private readonly int _maxCheckpoints;
    private readonly int _maxReviewCheckpoints;
    private readonly int _maxDeltaFiles;
    private readonly long _maxDeltaBytes;

    public VcsCheckpointStore(
        BoardProjectConfig config,
        Enum_VcsKind vcsKind,
        int maxCheckpoints = DEFAULT_MAX_CHECKPOINTS,
        int maxDeltaFiles = DEFAULT_MAX_DELTA_FILES,
        long maxDeltaBytes = DEFAULT_MAX_DELTA_BYTES,
        int maxReviewCheckpoints = DEFAULT_MAX_REVIEW_CHECKPOINTS)
    {
        _config = config;
        _vcsKind = vcsKind;
        _maxCheckpoints = Math.Max(1, maxCheckpoints);
        _maxReviewCheckpoints = Math.Max(1, Math.Min(maxReviewCheckpoints, _maxCheckpoints));
        _maxDeltaFiles = Math.Max(1, maxDeltaFiles);
        _maxDeltaBytes = Math.Max(1, maxDeltaBytes);
    }

    internal static bool IsReviewCheckpoint(VcsCheckpointInfo info)
    {
        return !string.IsNullOrWhiteSpace(info.Label)
            && info.Label.StartsWith(REVIEW_CHECKPOINT_LABEL_PREFIX, StringComparison.Ordinal);
    }

    public static string GetTaskSnapshotRootPath(BoardProjectConfig config, Enum_VcsKind vcsKind, long taskId)
    {
        string vcsPrefix = vcsKind.ToString().ToLowerInvariant();
        return Path.Combine(config.ResolveDataDirectoryPath(), "vcs-snapshots", $"{vcsPrefix}-task-{taskId}");
    }

    public static string GetCheckpointsRootPath(BoardProjectConfig config, Enum_VcsKind vcsKind, long taskId)
    {
        return Path.Combine(GetTaskSnapshotRootPath(config, vcsKind, taskId), "checkpoints");
    }

    public string GetCheckpointsRootPath(long taskId) => GetCheckpointsRootPath(_config, _vcsKind, taskId);

    public static void CleanupTaskCheckpoints(BoardProjectConfig config, Enum_VcsKind vcsKind, long taskId)
    {
        string taskRoot = GetTaskSnapshotRootPath(config, vcsKind, taskId);
        string checkpointsRoot = Path.Combine(taskRoot, "checkpoints");
        if (RepositorySizeProber.IsSameOrAncestorPath(checkpointsRoot, config.RepositoryRoot))
        {
            return;
        }

        SemaphoreSlim gate = GetLockForPath(checkpointsRoot);
        gate.Wait();
        try
        {
            VcsFileSystemHelper.CleanDirectorySafe(checkpointsRoot);
            try
            {
                if (Directory.Exists(taskRoot) &&
                    !RepositorySizeProber.IsSameOrAncestorPath(taskRoot, config.RepositoryRoot) &&
                    !Directory.EnumerateFileSystemEntries(taskRoot).Any())
                {
                    Directory.Delete(taskRoot);
                }
            }
            catch
            {
                // 忽略非空或并发占用。
            }
        }
        finally
        {
            gate.Release();
        }
    }

    public async Task<VcsCheckpointInfo> SaveAsync(
        long taskId,
        string? label,
        Enum_WorkspaceIsolationMode isolationMode,
        string baselineId,
        string? gitHeadCommit,
        IReadOnlyDictionary<string, CheckpointCaptureFile> deltaFiles,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();

        if (deltaFiles.Count > _maxDeltaFiles)
        {
            throw new InvalidOperationException(
                $"[CHECKPOINT_DELTA_LIMIT_EXCEEDED] 检查点增量文件数（{deltaFiles.Count}）超过上限 {_maxDeltaFiles}。");
        }

        long estimatedTotalBytes = 0;
        foreach (CheckpointCaptureFile item in deltaFiles.Values)
        {
            if (item.ChangeKind != VcsFileChangeKind.Deleted)
            {
                estimatedTotalBytes += Math.Max(0, item.SizeBytes);
                if (estimatedTotalBytes > _maxDeltaBytes)
                {
                    throw new InvalidOperationException(
                        $"[CHECKPOINT_DELTA_LIMIT_EXCEEDED] 检查点增量总大小（>{_maxDeltaBytes} 字节）超过上限 {_maxDeltaBytes} 字节。");
                }
            }
        }

        List<CheckpointCaptureFile> ordered = deltaFiles.Values
            .OrderBy(f => f.RelativePath, StringComparer.OrdinalIgnoreCase)
            .ToList();

        // 在持锁写盘前先完成读取与精确字节上限校验，避免超限写入残留孤立 blob。
        List<(CheckpointCaptureFile File, byte[]? Bytes, string? Sha256)> staged = new(ordered.Count);
        long actualTotalBytes = 0;
        foreach (CheckpointCaptureFile item in ordered)
        {
            cancellationToken.ThrowIfCancellationRequested();
            if (item.ChangeKind == VcsFileChangeKind.Deleted)
            {
                staged.Add((item, null, null));
                continue;
            }

            if (string.IsNullOrWhiteSpace(item.FullPathOnDisk) || !File.Exists(item.FullPathOnDisk))
            {
                staged.Add((item with { ChangeKind = VcsFileChangeKind.Deleted, SizeBytes = 0 }, null, null));
                continue;
            }

            byte[] bytes = await File.ReadAllBytesAsync(item.FullPathOnDisk, cancellationToken).ConfigureAwait(false);
            actualTotalBytes += bytes.LongLength;
            if (actualTotalBytes > _maxDeltaBytes)
            {
                throw new InvalidOperationException(
                    $"[CHECKPOINT_DELTA_LIMIT_EXCEEDED] 检查点增量总大小（{actualTotalBytes} 字节）超过上限 {_maxDeltaBytes} 字节。");
            }

            string sha256 = TaskGovernanceService.ComputeBytesSha256(bytes);
            staged.Add((item with { SizeBytes = bytes.LongLength }, bytes, sha256));
        }

        string root = GetCheckpointsRootPath(taskId);
        string blobsDir = Path.Combine(root, "blobs");
        string manifestsDir = Path.Combine(root, "manifests");
        string indexPath = Path.Combine(root, "index.json");

        SemaphoreSlim gate = GetLockForPath(root);
        await gate.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            Directory.CreateDirectory(blobsDir);
            Directory.CreateDirectory(manifestsDir);

            Dictionary<string, VcsCheckpointDeltaEntry> manifestDelta = new(StringComparer.OrdinalIgnoreCase);
            Dictionary<string, string> trackedFiles = new(StringComparer.OrdinalIgnoreCase);
            StringBuilder fpBuilder = new();
            if (!string.IsNullOrWhiteSpace(gitHeadCommit))
            {
                fpBuilder.Append("HEAD|").Append(gitHeadCommit.Trim()).Append('\n');
            }

            foreach ((CheckpointCaptureFile file, byte[]? bytes, string? sha256) in staged)
            {
                if (file.ChangeKind != VcsFileChangeKind.Deleted && bytes is not null && !string.IsNullOrEmpty(sha256))
                {
                    await WriteBlobIfMissingAsync(blobsDir, sha256, bytes, cancellationToken).ConfigureAwait(false);
                }

                string trackedValue = file.ChangeKind == VcsFileChangeKind.Deleted ? "DELETED" : (sha256 ?? "DELETED");
                trackedFiles[file.RelativePath] = trackedValue;

                manifestDelta[file.RelativePath] = new VcsCheckpointDeltaEntry
                {
                    RelativePath = file.RelativePath,
                    ChangeKind = file.ChangeKind,
                    BlobSha256 = sha256,
                    SizeBytes = file.ChangeKind == VcsFileChangeKind.Deleted ? 0 : file.SizeBytes,
                    LastWriteTicksUtc = file.LastWriteTicksUtc,
                    BaselineSha256 = file.BaselineSha256
                };

                fpBuilder.Append(file.RelativePath)
                    .Append('|')
                    .Append(file.ChangeKind)
                    .Append('|')
                    .Append(trackedValue)
                    .Append('\n');
            }

            string fingerprint = TaskGovernanceService.ComputeBytesSha256(Encoding.UTF8.GetBytes(fpBuilder.ToString()));
            VcsCheckpointIndex index = LoadIndexUnsafe(indexPath);
            int seq = Math.Max(1, index.NextSequence);
            index.NextSequence = seq + 1;

            string checkpointId = $"cp-{seq:D4}-{fingerprint[..8]}";
            DateTimeOffset now = DateTimeOffset.UtcNow;
            string? trimmedLabel = string.IsNullOrWhiteSpace(label) ? null : label.Trim();

            VcsCheckpointManifest manifest = new()
            {
                CheckpointId = checkpointId,
                Label = trimmedLabel,
                CreatedAtUtc = now,
                VcsKind = _vcsKind,
                IsolationMode = isolationMode,
                BaselineId = baselineId,
                GitHeadCommit = string.IsNullOrWhiteSpace(gitHeadCommit) ? null : gitHeadCommit.Trim(),
                Fingerprint = fingerprint,
                TotalDeltaBytes = actualTotalBytes,
                DeltaFromBaseline = manifestDelta
            };

            string manifestPath = Path.Combine(manifestsDir, $"{checkpointId}.json");
            InPlaceLeaseLockStore.WriteTextAtomic(
                manifestPath,
                JsonSerializer.Serialize(manifest, BoardJsonOptions.McpCompact));

            VcsCheckpointInfo info = new()
            {
                CheckpointId = checkpointId,
                Label = trimmedLabel,
                CreatedAtUtc = now,
                VcsKind = _vcsKind,
                IsolationMode = isolationMode,
                BaselineId = baselineId,
                GitHeadCommit = manifest.GitHeadCommit,
                Fingerprint = fingerprint,
                ChangedFileCount = manifestDelta.Count,
                TotalDeltaBytes = actualTotalBytes,
                ChangedPaths = manifestDelta.Keys.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).ToList()
            };

            index.Checkpoints.Add(info);
            index.LastTrackedCheckpointId = checkpointId;
            index.LastTrackedWorkspaceFingerprint = fingerprint;
            index.LastTrackedGitHeadCommit = manifest.GitHeadCommit;
            index.LastTrackedFiles = trackedFiles;

            bool evictedAny = false;

            // 1. 评审临时检查点（wf:review:*）独立 8 槽桶限流，防止高频评审检查点挤占工作流主回滚锚点
            int reviewCount = index.Checkpoints.Count(IsReviewCheckpoint);
            while (reviewCount > _maxReviewCheckpoints)
            {
                int oldestReviewIdx = index.Checkpoints.FindIndex(IsReviewCheckpoint);
                if (oldestReviewIdx < 0)
                {
                    break;
                }

                VcsCheckpointInfo evicted = index.Checkpoints[oldestReviewIdx];
                index.Checkpoints.RemoveAt(oldestReviewIdx);
                reviewCount--;
                evictedAny = true;

                string evictedManifest = Path.Combine(manifestsDir, $"{evicted.CheckpointId}.json");
                DeleteFileSafe(evictedManifest);
            }

            // 2. 总量超限时优先淘汰历史 wf:review:*（排除当次刚保存的末尾检查点），保护主回滚点不被挤出
            while (index.Checkpoints.Count > _maxCheckpoints)
            {
                int evictIdx = -1;
                int searchLimit = Math.Max(0, index.Checkpoints.Count - 1);
                for (int i = 0; i < searchLimit; i++)
                {
                    if (IsReviewCheckpoint(index.Checkpoints[i]))
                    {
                        evictIdx = i;
                        break;
                    }
                }

                if (evictIdx < 0)
                {
                    evictIdx = 0;
                }

                VcsCheckpointInfo evicted = index.Checkpoints[evictIdx];
                index.Checkpoints.RemoveAt(evictIdx);
                evictedAny = true;

                string evictedManifest = Path.Combine(manifestsDir, $"{evicted.CheckpointId}.json");
                DeleteFileSafe(evictedManifest);
            }

            InPlaceLeaseLockStore.WriteTextAtomic(
                indexPath,
                JsonSerializer.Serialize(index, BoardJsonOptions.McpCompact));

            if (evictedAny)
            {
                GarbageCollectUnreferencedBlobsUnsafe(manifestsDir, blobsDir, index.Checkpoints);
            }

            return info;
        }
        finally
        {
            gate.Release();
        }
    }

    public static async Task<WorkspaceStateSnapshot> ComputeWorkspaceStateAsync(
        string? gitHeadCommit,
        IReadOnlyDictionary<string, CheckpointCaptureFile> deltaFiles,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        string? normalizedHead = string.IsNullOrWhiteSpace(gitHeadCommit) ? null : gitHeadCommit.Trim();

        List<CheckpointCaptureFile> ordered = deltaFiles.Values
            .OrderBy(f => f.RelativePath, StringComparer.OrdinalIgnoreCase)
            .ToList();

        Dictionary<string, string> files = new(StringComparer.OrdinalIgnoreCase);
        StringBuilder fpBuilder = new();
        if (!string.IsNullOrWhiteSpace(normalizedHead))
        {
            fpBuilder.Append("HEAD|").Append(normalizedHead).Append('\n');
        }

        foreach (CheckpointCaptureFile item in ordered)
        {
            cancellationToken.ThrowIfCancellationRequested();
            VcsFileChangeKind effectiveKind = item.ChangeKind;
            string? sha256 = null;

            if (effectiveKind != VcsFileChangeKind.Deleted)
            {
                if (!string.IsNullOrWhiteSpace(item.PrecomputedSha256))
                {
                    sha256 = item.PrecomputedSha256;
                }
                else if (string.IsNullOrWhiteSpace(item.FullPathOnDisk) || !File.Exists(item.FullPathOnDisk))
                {
                    effectiveKind = VcsFileChangeKind.Deleted;
                    sha256 = null;
                }
                else
                {
                    byte[] bytes = await File.ReadAllBytesAsync(item.FullPathOnDisk, cancellationToken).ConfigureAwait(false);
                    sha256 = TaskGovernanceService.ComputeBytesSha256(bytes);
                }
            }

            string trackedValue = effectiveKind == VcsFileChangeKind.Deleted ? "DELETED" : (sha256 ?? "DELETED");
            files[item.RelativePath] = trackedValue;
            fpBuilder.Append(item.RelativePath)
                .Append('|')
                .Append(effectiveKind)
                .Append('|')
                .Append(trackedValue)
                .Append('\n');
        }

        string fingerprint = TaskGovernanceService.ComputeBytesSha256(Encoding.UTF8.GetBytes(fpBuilder.ToString()));
        return new WorkspaceStateSnapshot(fingerprint, normalizedHead, files);
    }

    public static Dictionary<string, string> BuildTrackedFilesFromManifest(VcsCheckpointManifest manifest)
    {
        Dictionary<string, string> map = new(StringComparer.OrdinalIgnoreCase);
        foreach ((string rel, VcsCheckpointDeltaEntry entry) in manifest.DeltaFromBaseline)
        {
            map[rel] = entry.ChangeKind == VcsFileChangeKind.Deleted
                ? "DELETED"
                : (entry.BlobSha256 ?? "DELETED");
        }

        return map;
    }

    public async Task RecordTrackedStateAfterRollbackAsync(
        long taskId,
        string checkpointId,
        string workspaceFingerprint,
        string? gitHeadCommit,
        IReadOnlyDictionary<string, string> trackedFiles,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        string root = GetCheckpointsRootPath(taskId);
        string indexPath = Path.Combine(root, "index.json");

        SemaphoreSlim gate = GetLockForPath(root);
        await gate.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            Directory.CreateDirectory(root);
            VcsCheckpointIndex index = LoadIndexUnsafe(indexPath);
            index.LastTrackedCheckpointId = checkpointId;
            index.LastTrackedWorkspaceFingerprint = workspaceFingerprint;
            index.LastTrackedGitHeadCommit = string.IsNullOrWhiteSpace(gitHeadCommit) ? null : gitHeadCommit.Trim();
            index.LastTrackedFiles = new Dictionary<string, string>(trackedFiles, StringComparer.OrdinalIgnoreCase);

            InPlaceLeaseLockStore.WriteTextAtomic(
                indexPath,
                JsonSerializer.Serialize(index, BoardJsonOptions.McpCompact));
        }
        finally
        {
            gate.Release();
        }
    }

    public async Task<RollbackDivergenceEvaluation> EvaluateRollbackDivergenceAsync(
        long taskId,
        VcsCheckpointManifest targetCheckpoint,
        WorkspaceStateSnapshot currentState,
        VcsCheckpointRollbackOptions? options,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();

        string root = GetCheckpointsRootPath(taskId);
        string indexPath = Path.Combine(root, "index.json");
        string manifestsDir = Path.Combine(root, "manifests");

        string? trackedFingerprint = null;
        Dictionary<string, string>? trackedFiles = null;
        string? explicitMatchFingerprint = null;
        Dictionary<string, string>? explicitMatchFiles = null;

        string? explicitExpected = string.IsNullOrWhiteSpace(options?.ExpectedWorkspaceFingerprint)
            ? null
            : options!.ExpectedWorkspaceFingerprint!.Trim();

        SemaphoreSlim gate = GetLockForPath(root);
        await gate.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            VcsCheckpointIndex index = LoadIndexUnsafe(indexPath);
            if (!string.IsNullOrWhiteSpace(index.LastTrackedWorkspaceFingerprint))
            {
                trackedFingerprint = index.LastTrackedWorkspaceFingerprint.Trim();
                trackedFiles = new Dictionary<string, string>(index.LastTrackedFiles, StringComparer.OrdinalIgnoreCase);
            }
            else if (index.Checkpoints.Count > 0)
            {
                VcsCheckpointInfo latestInfo = index.Checkpoints[^1];
                VcsCheckpointManifest? latestManifest = LoadManifestFileUnsafe(
                    Path.Combine(manifestsDir, $"{latestInfo.CheckpointId}.json"));
                if (latestManifest is not null)
                {
                    trackedFingerprint = latestManifest.Fingerprint;
                    trackedFiles = BuildTrackedFilesFromManifest(latestManifest);
                }
            }

            if (!string.IsNullOrWhiteSpace(explicitExpected))
            {
                explicitMatchFingerprint = explicitExpected;
                if (!string.IsNullOrWhiteSpace(trackedFingerprint) &&
                    string.Equals(explicitExpected, trackedFingerprint, StringComparison.OrdinalIgnoreCase))
                {
                    explicitMatchFiles = trackedFiles;
                }
                else if (string.Equals(explicitExpected, targetCheckpoint.Fingerprint, StringComparison.OrdinalIgnoreCase))
                {
                    explicitMatchFiles = BuildTrackedFilesFromManifest(targetCheckpoint);
                }
                else
                {
                    VcsCheckpointInfo? matchingCp = index.Checkpoints.LastOrDefault(
                        c => string.Equals(c.Fingerprint, explicitExpected, StringComparison.OrdinalIgnoreCase));
                    if (matchingCp is not null)
                    {
                        VcsCheckpointManifest? matchedManifest = LoadManifestFileUnsafe(
                            Path.Combine(manifestsDir, $"{matchingCp.CheckpointId}.json"));
                        if (matchedManifest is not null)
                        {
                            explicitMatchFiles = BuildTrackedFilesFromManifest(matchedManifest);
                        }
                    }
                }
            }
        }
        finally
        {
            gate.Release();
        }

        if (string.IsNullOrWhiteSpace(trackedFingerprint))
        {
            trackedFingerprint = targetCheckpoint.Fingerprint;
            trackedFiles = BuildTrackedFilesFromManifest(targetCheckpoint);
        }

        string expectedFingerprint = explicitMatchFingerprint ?? trackedFingerprint;
        Dictionary<string, string> referenceFiles = explicitMatchFiles
            ?? trackedFiles
            ?? BuildTrackedFilesFromManifest(targetCheckpoint);

        bool matched = string.Equals(
            currentState.Fingerprint,
            expectedFingerprint,
            StringComparison.OrdinalIgnoreCase);

        if (matched)
        {
            return new RollbackDivergenceEvaluation(
                Blocked: false,
                ExpectedFingerprint: expectedFingerprint,
                CurrentFingerprint: currentState.Fingerprint,
                DivergedFiles: [],
                ErrorMessage: null);
        }

        List<string> divergedFiles = ComputeDivergedFiles(referenceFiles, currentState.Files);
        if (divergedFiles.Count == 0 &&
            explicitMatchFingerprint is not null &&
            explicitMatchFiles is null &&
            currentState.Files.Count > 0)
        {
            divergedFiles = currentState.Files.Keys
                .OrderBy(p => p, StringComparer.OrdinalIgnoreCase)
                .ToList();
        }

        if (options?.Force == true)
        {
            return new RollbackDivergenceEvaluation(
                Blocked: false,
                ExpectedFingerprint: expectedFingerprint,
                CurrentFingerprint: currentState.Fingerprint,
                DivergedFiles: divergedFiles,
                ErrorMessage: null);
        }

        string filesSummary = divergedFiles.Count > 0
            ? $"分叉文件（{divergedFiles.Count} 个）：{string.Join("、", divergedFiles.Take(12))}{(divergedFiles.Count > 12 ? " 等" : string.Empty)}"
            : "当前工作区指纹与预期不一致（可能存在外部 HEAD 变更或未纳入检查点的修改）";
        string errorMessage =
            $"[WORKSPACE_DIVERGED] 拒绝自动回滚检查点 '{targetCheckpoint.CheckpointId}'：检测到工作区存在人工分叉修改（预期指纹 {ShortHash(expectedFingerprint)}，实测 {ShortHash(currentState.Fingerprint)}），{filesSummary}。为避免误伤人工代码，已中止且零写入；请先保存检查点，或确认后使用 --force / force=true 强制回滚。";

        return new RollbackDivergenceEvaluation(
            Blocked: true,
            ExpectedFingerprint: expectedFingerprint,
            CurrentFingerprint: currentState.Fingerprint,
            DivergedFiles: divergedFiles,
            ErrorMessage: errorMessage);
    }

    private static List<string> ComputeDivergedFiles(
        IReadOnlyDictionary<string, string> expectedFiles,
        IReadOnlyDictionary<string, string> currentFiles)
    {
        HashSet<string> allPaths = new(StringComparer.OrdinalIgnoreCase);
        foreach (string path in expectedFiles.Keys)
        {
            allPaths.Add(path);
        }
        foreach (string path in currentFiles.Keys)
        {
            allPaths.Add(path);
        }

        List<string> diverged = [];
        foreach (string path in allPaths.OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
        {
            bool hasExpected = expectedFiles.TryGetValue(path, out string? expHash);
            bool hasCurrent = currentFiles.TryGetValue(path, out string? curHash);
            if (!hasExpected || !hasCurrent || !string.Equals(expHash, curHash, StringComparison.OrdinalIgnoreCase))
            {
                diverged.Add(path);
            }
        }

        return diverged;
    }

    private static string ShortHash(string? hash)
    {
        if (string.IsNullOrWhiteSpace(hash))
        {
            return "<none>";
        }

        string trimmed = hash.Trim();
        return trimmed.Length <= 12 ? trimmed : trimmed[..12];
    }

    public async Task<IReadOnlyList<VcsCheckpointInfo>> ListAsync(long taskId, CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        string root = GetCheckpointsRootPath(taskId);
        string indexPath = Path.Combine(root, "index.json");
        if (!File.Exists(indexPath))
        {
            return [];
        }

        SemaphoreSlim gate = GetLockForPath(root);
        await gate.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            VcsCheckpointIndex index = LoadIndexUnsafe(indexPath);
            return index.Checkpoints.ToList();
        }
        finally
        {
            gate.Release();
        }
    }

    public async Task<VcsCheckpointManifest?> LoadManifestAsync(long taskId, string checkpointId, CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        if (!IsSafeCheckpointId(checkpointId))
        {
            return null;
        }

        string root = GetCheckpointsRootPath(taskId);
        string manifestPath = Path.Combine(root, "manifests", $"{checkpointId.Trim()}.json");
        if (!File.Exists(manifestPath))
        {
            return null;
        }

        SemaphoreSlim gate = GetLockForPath(root);
        await gate.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            return LoadManifestFileUnsafe(manifestPath);
        }
        finally
        {
            gate.Release();
        }
    }

    public bool HasBlob(long taskId, string? sha256)
    {
        if (!IsValidSha256Hex(sha256))
        {
            return false;
        }

        string blobPath = Path.Combine(GetCheckpointsRootPath(taskId), "blobs", sha256!.ToLowerInvariant());
        return File.Exists(blobPath);
    }

    public async Task<byte[]?> ReadBlobBytesAsync(long taskId, string? sha256, CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        if (!IsValidSha256Hex(sha256))
        {
            return null;
        }

        string blobPath = Path.Combine(GetCheckpointsRootPath(taskId), "blobs", sha256!.ToLowerInvariant());
        if (!File.Exists(blobPath))
        {
            return null;
        }

        return await File.ReadAllBytesAsync(blobPath, cancellationToken).ConfigureAwait(false);
    }

    public async Task<VcsCheckpointDiffResult> BuildDiffAsync(
        long taskId,
        string? fromCheckpointId,
        int maxBytes,
        string baselineId,
        string? currentGitHeadCommit,
        IReadOnlyDictionary<string, CheckpointCaptureFile> currentDelta,
        Func<string, CancellationToken, Task<byte[]?>> exportBaselineBytesAsync,
        Func<string, CancellationToken, Task<byte[]?>> exportCurrentBytesAsync,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();

        bool isRound = !string.IsNullOrWhiteSpace(fromCheckpointId);
        string? trimmedFromId = isRound ? fromCheckpointId!.Trim() : null;
        VcsCheckpointManifest? cp = null;
        if (isRound)
        {
            cp = await LoadManifestAsync(taskId, trimmedFromId!, cancellationToken).ConfigureAwait(false);
            if (cp is null)
            {
                throw new KeyNotFoundException($"[CHECKPOINT_NOT_FOUND] 未找到工单 #{taskId} 的检查点 '{trimmedFromId}'。");
            }
        }

        async Task<byte[]?> SafeExportBaselineAsync(string relPath)
        {
            try
            {
                return await exportBaselineBytesAsync(relPath, cancellationToken).ConfigureAwait(false);
            }
            catch
            {
                return null;
            }
        }

        async Task<byte[]?> ReadCurrentAsync(CheckpointCaptureFile? curEntry, string relPath)
        {
            if (curEntry is { ChangeKind: VcsFileChangeKind.Deleted })
            {
                return null;
            }

            if (!string.IsNullOrWhiteSpace(curEntry?.FullPathOnDisk) && File.Exists(curEntry.FullPathOnDisk))
            {
                return await File.ReadAllBytesAsync(curEntry.FullPathOnDisk, cancellationToken).ConfigureAwait(false);
            }

            return await exportCurrentBytesAsync(relPath, cancellationToken).ConfigureAwait(false);
        }

        List<(string RelativePath, byte[]? OldBytes, byte[]? NewBytes, VcsFileChangeKind ChangeKind)> diffInputs = [];

        if (!isRound)
        {
            foreach (string rel in currentDelta.Keys.OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
            {
                cancellationToken.ThrowIfCancellationRequested();
                CheckpointCaptureFile cur = currentDelta[rel];
                byte[]? oldBytes = cur.ChangeKind == VcsFileChangeKind.Added
                    ? null
                    : await SafeExportBaselineAsync(rel).ConfigureAwait(false);
                byte[]? newBytes = await ReadCurrentAsync(cur, rel).ConfigureAwait(false);
                diffInputs.Add((rel, oldBytes, newBytes, cur.ChangeKind));
            }
        }
        else
        {
            HashSet<string> allPaths = new(StringComparer.OrdinalIgnoreCase);
            foreach (string p in cp!.DeltaFromBaseline.Keys)
            {
                allPaths.Add(p);
            }
            foreach (string p in currentDelta.Keys)
            {
                allPaths.Add(p);
            }

            foreach (string rel in allPaths.OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
            {
                cancellationToken.ThrowIfCancellationRequested();
                bool hasCp = cp.DeltaFromBaseline.TryGetValue(rel, out VcsCheckpointDeltaEntry? cpEntry);
                bool hasCur = currentDelta.TryGetValue(rel, out CheckpointCaptureFile? curEntry);

                if (hasCp && hasCur)
                {
                    if (cpEntry!.ChangeKind == VcsFileChangeKind.Deleted &&
                        curEntry!.ChangeKind == VcsFileChangeKind.Deleted)
                    {
                        continue;
                    }

                    if (cpEntry.ChangeKind != VcsFileChangeKind.Deleted &&
                        curEntry!.ChangeKind != VcsFileChangeKind.Deleted)
                    {
                        byte[]? newBytes = await ReadCurrentAsync(curEntry, rel).ConfigureAwait(false);
                        string? curSha = curEntry.PrecomputedSha256 ??
                            (newBytes is not null ? TaskGovernanceService.ComputeBytesSha256(newBytes) : null);
                        if (!string.IsNullOrEmpty(cpEntry.BlobSha256) &&
                            string.Equals(cpEntry.BlobSha256, curSha, StringComparison.OrdinalIgnoreCase))
                        {
                            continue;
                        }

                        byte[]? oldBytes = await ReadBlobBytesAsync(taskId, cpEntry.BlobSha256, cancellationToken).ConfigureAwait(false);
                        diffInputs.Add((rel, oldBytes, newBytes, VcsFileChangeKind.Modified));
                    }
                    else if (cpEntry.ChangeKind == VcsFileChangeKind.Deleted)
                    {
                        byte[]? newBytes = await ReadCurrentAsync(curEntry, rel).ConfigureAwait(false);
                        diffInputs.Add((rel, null, newBytes, VcsFileChangeKind.Added));
                    }
                    else
                    {
                        byte[]? oldBytes = await ReadBlobBytesAsync(taskId, cpEntry.BlobSha256, cancellationToken).ConfigureAwait(false);
                        diffInputs.Add((rel, oldBytes, null, VcsFileChangeKind.Deleted));
                    }
                }
                else if (!hasCp && hasCur)
                {
                    byte[]? oldBytes = curEntry!.ChangeKind == VcsFileChangeKind.Added
                        ? null
                        : await SafeExportBaselineAsync(rel).ConfigureAwait(false);
                    byte[]? newBytes = await ReadCurrentAsync(curEntry, rel).ConfigureAwait(false);
                    diffInputs.Add((rel, oldBytes, newBytes, curEntry.ChangeKind));
                }
                else if (hasCp && !hasCur)
                {
                    if (cpEntry!.ChangeKind == VcsFileChangeKind.Added)
                    {
                        byte[]? oldBytes = await ReadBlobBytesAsync(taskId, cpEntry.BlobSha256, cancellationToken).ConfigureAwait(false);
                        diffInputs.Add((rel, oldBytes, null, VcsFileChangeKind.Deleted));
                    }
                    else if (cpEntry.ChangeKind == VcsFileChangeKind.Deleted)
                    {
                        byte[]? newBytes = await exportCurrentBytesAsync(rel, cancellationToken).ConfigureAwait(false)
                            ?? await SafeExportBaselineAsync(rel).ConfigureAwait(false);
                        diffInputs.Add((rel, null, newBytes, VcsFileChangeKind.Added));
                    }
                    else
                    {
                        byte[]? oldBytes = await ReadBlobBytesAsync(taskId, cpEntry.BlobSha256, cancellationToken).ConfigureAwait(false);
                        byte[]? newBytes = await exportCurrentBytesAsync(rel, cancellationToken).ConfigureAwait(false)
                            ?? await SafeExportBaselineAsync(rel).ConfigureAwait(false);
                        diffInputs.Add((rel, oldBytes, newBytes, VcsFileChangeKind.Modified));
                    }
                }
            }
        }

        var (unifiedDiff, truncated, fileChanges, totalAdded, totalRemoved) =
            VcsTextDiffBuilder.BuildBoundedCheckpointDiff(diffInputs, maxBytes);

        return new VcsCheckpointDiffResult
        {
            Mode = isRound ? "round" : "cumulative",
            FromCheckpointId = trimmedFromId,
            BaselineId = baselineId,
            FromGitHeadCommit = cp?.GitHeadCommit,
            CurrentGitHeadCommit = currentGitHeadCommit,
            Files = fileChanges,
            TotalAddedLines = totalAdded,
            TotalRemovedLines = totalRemoved,
            UnifiedDiff = unifiedDiff,
            Truncated = truncated,
            MaxBytes = maxBytes
        };
    }

    private static async Task WriteBlobIfMissingAsync(
        string blobsDir,
        string sha256,
        byte[] bytes,
        CancellationToken cancellationToken)
    {
        string normalizedSha = sha256.ToLowerInvariant();
        string blobPath = Path.Combine(blobsDir, normalizedSha);
        if (File.Exists(blobPath))
        {
            return;
        }

        string tmpPath = $"{blobPath}.{Guid.NewGuid():N}.tmp";
        try
        {
            await File.WriteAllBytesAsync(tmpPath, bytes, cancellationToken).ConfigureAwait(false);
            if (!File.Exists(blobPath))
            {
                File.Move(tmpPath, blobPath, overwrite: true);
            }
            else
            {
                DeleteFileSafe(tmpPath);
            }
        }
        catch
        {
            DeleteFileSafe(tmpPath);
            throw;
        }
    }

    private static void GarbageCollectUnreferencedBlobsUnsafe(
        string manifestsDir,
        string blobsDir,
        IReadOnlyList<VcsCheckpointInfo> remainingCheckpoints)
    {
        if (!Directory.Exists(blobsDir))
        {
            return;
        }

        HashSet<string> referenced = new(StringComparer.OrdinalIgnoreCase);
        foreach (VcsCheckpointInfo cp in remainingCheckpoints)
        {
            string path = Path.Combine(manifestsDir, $"{cp.CheckpointId}.json");
            VcsCheckpointManifest? manifest = LoadManifestFileUnsafe(path);
            if (manifest is null)
            {
                continue;
            }

            foreach (VcsCheckpointDeltaEntry entry in manifest.DeltaFromBaseline.Values)
            {
                if (!string.IsNullOrWhiteSpace(entry.BlobSha256))
                {
                    referenced.Add(entry.BlobSha256);
                }
            }
        }

        try
        {
            foreach (string blobFile in Directory.EnumerateFiles(blobsDir))
            {
                string fileName = Path.GetFileName(blobFile);
                if (!referenced.Contains(fileName))
                {
                    DeleteFileSafe(blobFile);
                }
            }
        }
        catch
        {
            // 忽略单文件清理异常，不影响主流程。
        }
    }

    private static VcsCheckpointIndex LoadIndexUnsafe(string indexPath)
    {
        if (!File.Exists(indexPath))
        {
            return new VcsCheckpointIndex();
        }

        try
        {
            VcsCheckpointIndex? parsed = JsonSerializer.Deserialize<VcsCheckpointIndex>(
                File.ReadAllText(indexPath),
                BoardJsonOptions.McpCompact);
            if (parsed is not null)
            {
                parsed.LastTrackedFiles = parsed.LastTrackedFiles is null
                    ? new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
                    : new Dictionary<string, string>(parsed.LastTrackedFiles, StringComparer.OrdinalIgnoreCase);
                return parsed;
            }
            return new VcsCheckpointIndex();
        }
        catch
        {
            return new VcsCheckpointIndex();
        }
    }

    private static VcsCheckpointManifest? LoadManifestFileUnsafe(string manifestPath)
    {
        if (!File.Exists(manifestPath))
        {
            return null;
        }

        try
        {
            VcsCheckpointManifest? parsed = JsonSerializer.Deserialize<VcsCheckpointManifest>(
                File.ReadAllText(manifestPath),
                BoardJsonOptions.McpCompact);
            if (parsed is not null)
            {
                parsed.DeltaFromBaseline = new Dictionary<string, VcsCheckpointDeltaEntry>(
                    parsed.DeltaFromBaseline,
                    StringComparer.OrdinalIgnoreCase);
            }
            return parsed;
        }
        catch
        {
            return null;
        }
    }

    private static bool IsSafeCheckpointId(string? checkpointId)
    {
        if (string.IsNullOrWhiteSpace(checkpointId))
        {
            return false;
        }

        string trimmed = checkpointId.Trim();
        foreach (char c in trimmed)
        {
            if (!(char.IsAsciiLetterOrDigit(c) || c is '-' or '_'))
            {
                return false;
            }
        }

        return true;
    }

    private static bool IsValidSha256Hex(string? sha256)
    {
        if (string.IsNullOrWhiteSpace(sha256) || sha256.Length != 64)
        {
            return false;
        }

        foreach (char c in sha256)
        {
            if (!Uri.IsHexDigit(c))
            {
                return false;
            }
        }

        return true;
    }

    private static SemaphoreSlim GetLockForPath(string path)
    {
        string normalized = Path.GetFullPath(path).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        return PathLocks.GetOrAdd(normalized, _ => new SemaphoreSlim(1, 1));
    }

    private static void DeleteFileSafe(string filePath)
    {
        try
        {
            if (File.Exists(filePath))
            {
                VcsFileSystemHelper.ClearReadOnlyAttribute(filePath);
                File.Delete(filePath);
            }
        }
        catch { }
    }

    internal sealed record CheckpointCaptureFile(
        string RelativePath,
        VcsFileChangeKind ChangeKind,
        string? FullPathOnDisk,
        long SizeBytes,
        long LastWriteTicksUtc,
        string? BaselineSha256,
        string? PrecomputedSha256 = null);

    internal sealed record WorkspaceStateSnapshot(
        string Fingerprint,
        string? GitHeadCommit,
        Dictionary<string, string> Files);

    internal sealed record RollbackDivergenceEvaluation(
        bool Blocked,
        string? ExpectedFingerprint,
        string CurrentFingerprint,
        IReadOnlyList<string> DivergedFiles,
        string? ErrorMessage);

    internal sealed class VcsCheckpointIndex
    {
        public int NextSequence { get; set; } = 1;
        public string? LastTrackedCheckpointId { get; set; }
        public string? LastTrackedWorkspaceFingerprint { get; set; }
        public string? LastTrackedGitHeadCommit { get; set; }
        public Dictionary<string, string> LastTrackedFiles { get; set; } = new(StringComparer.OrdinalIgnoreCase);
        public List<VcsCheckpointInfo> Checkpoints { get; set; } = [];
    }

    internal sealed class VcsCheckpointManifest
    {
        public string CheckpointId { get; set; } = string.Empty;
        public string? Label { get; set; }
        public DateTimeOffset CreatedAtUtc { get; set; }
        public Enum_VcsKind VcsKind { get; set; }
        public Enum_WorkspaceIsolationMode IsolationMode { get; set; }
        public string BaselineId { get; set; } = string.Empty;
        public string? GitHeadCommit { get; set; }
        public string Fingerprint { get; set; } = string.Empty;
        public long TotalDeltaBytes { get; set; }
        public Dictionary<string, VcsCheckpointDeltaEntry> DeltaFromBaseline { get; set; } = new(StringComparer.OrdinalIgnoreCase);
    }

    internal sealed class VcsCheckpointDeltaEntry
    {
        public string RelativePath { get; set; } = string.Empty;
        public VcsFileChangeKind ChangeKind { get; set; }
        public string? BlobSha256 { get; set; }
        public long SizeBytes { get; set; }
        public long LastWriteTicksUtc { get; set; }
        public string? BaselineSha256 { get; set; }
    }
}
