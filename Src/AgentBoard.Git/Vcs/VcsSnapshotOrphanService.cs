using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// 非 Git（Directory / SVN）及 Git InPlaceBackup 孤儿快照巡检与清理服务。
/// 强制落实 5 条保护红线（列表与清理双阶段复核）：
/// 1) 严禁碰 InPlaceLeaseLockStore 租约锁文件（active-*.json）及当前活跃租约持有者目录；
/// 2) 严禁碰非终态/活跃/休眠工单（!TaskStateMachine.IsTerminal 或 WaitResumeStatus 有值）；
/// 3) 严禁碰 AutoMerge=false 未合入交付快照（Done 且无 MergedCommitHash 且 !AutoMerge 或有 DeliveredBranchHash）；
/// 4) 严禁误删活跃工单 checkpoints/ 及其所属任务快照目录；
/// 5) 必过 IsSameOrAncestorPath 与严格子目录路径边界校验。
/// </summary>
internal sealed class VcsSnapshotOrphanService
{
    private const string SNAPSHOT_WORKTREE_PREFIX = "snapshot-task-";
    private const string DIR_TASK_PREFIX = "task-";
    private const string DIRECTORY_CP_PREFIX = "directory-task-";
    private const string SVN_TASK_PREFIX = "svn-task-";
    private const string GIT_TASK_PREFIX = "git-task-";

    private readonly BoardProjectConfig _config;
    private readonly Enum_VcsKind _vcsKind;

    public VcsSnapshotOrphanService(BoardProjectConfig config, Enum_VcsKind vcsKind)
    {
        _config = config;
        _vcsKind = vcsKind;
    }

    public IReadOnlyList<VcsOrphanWorkspaceInfo> ListOrphans(IReadOnlyDictionary<long, TaskItem> taskById)
    {
        List<VcsOrphanWorkspaceInfo> orphans = [];
        HashSet<long> activeLeaseHolders = ReadActiveLeaseHolderTaskIds();

        // 1) 巡检 worktreeRoot/snapshot-task-*（Directory / SVN 隔离工作目录）
        if (_vcsKind is Enum_VcsKind.Directory or Enum_VcsKind.Svn)
        {
            string worktreeRoot = _config.ResolveWorktreeRootPath();
            if (Directory.Exists(worktreeRoot))
            {
                string normalizedWorktreeRoot = VcsFileSystemHelper.NormalizeComparableDirectoryPath(worktreeRoot);
                foreach (string dir in Directory.GetDirectories(normalizedWorktreeRoot))
                {
                    string folderName = Path.GetFileName(dir);
                    if (!TryParseTaskIdWithPrefix(folderName, SNAPSHOT_WORKTREE_PREFIX, out long taskId))
                    {
                        continue;
                    }

                    string fullPath = VcsFileSystemHelper.NormalizeComparableDirectoryPath(dir);
                    if (!PassesPathBoundaryCheck(fullPath, normalizedWorktreeRoot))
                    {
                        continue;
                    }

                    if (TryBuildOrphanInfo(fullPath, taskId, isSnapshotWorktree: true, taskById, activeLeaseHolders, out VcsOrphanWorkspaceInfo? info))
                    {
                        orphans.Add(info!);
                    }
                }
            }
        }

        // 2) 巡检 dataDir/vcs-snapshots/ 下已知任务子目录（严禁枚举或触碰 active-*.json 租约锁文件）
        string snapshotsRoot = GetSnapshotsRootPath();
        if (Directory.Exists(snapshotsRoot))
        {
            string normalizedSnapshotsRoot = VcsFileSystemHelper.NormalizeComparableDirectoryPath(snapshotsRoot);
            foreach (string dir in Directory.GetDirectories(normalizedSnapshotsRoot))
            {
                string folderName = Path.GetFileName(dir);
                if (!TryParseSnapshotFolderTaskId(folderName, out long taskId))
                {
                    continue;
                }

                string fullPath = VcsFileSystemHelper.NormalizeComparableDirectoryPath(dir);
                if (!PassesPathBoundaryCheck(fullPath, normalizedSnapshotsRoot))
                {
                    continue;
                }

                if (TryBuildOrphanInfo(fullPath, taskId, isSnapshotWorktree: false, taskById, activeLeaseHolders, out VcsOrphanWorkspaceInfo? info))
                {
                    orphans.Add(info!);
                }
            }
        }

        return orphans
            .OrderBy(o => o.ParsedTaskId ?? long.MaxValue)
            .ThenBy(o => o.WorkspacePath, StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    public int CleanupOrphans(
        IReadOnlyList<VcsOrphanWorkspaceInfo> targets,
        IReadOnlyDictionary<long, TaskItem>? taskById)
    {
        if (targets.Count == 0)
        {
            return 0;
        }

        string snapshotsRoot = VcsFileSystemHelper.NormalizeComparableDirectoryPath(GetSnapshotsRootPath());
        string worktreeRoot = VcsFileSystemHelper.NormalizeComparableDirectoryPath(_config.ResolveWorktreeRootPath());
        HashSet<long> activeLeaseHolders = ReadActiveLeaseHolderTaskIds();
        int cleaned = 0;

        foreach (VcsOrphanWorkspaceInfo target in targets)
        {
            if (string.IsNullOrWhiteSpace(target.WorkspacePath))
            {
                continue;
            }

            string normalizedTarget = VcsFileSystemHelper.NormalizeComparableDirectoryPath(target.WorkspacePath);

            // 红线 5：严禁触碰主仓根及其祖先目录，且必须是已认可根目录的严格直接子目录。
            if (RepositorySizeProber.IsSameOrAncestorPath(normalizedTarget, _config.RepositoryRoot))
            {
                continue;
            }

            // 红线 1：严禁触碰任何文件（尤其是 InPlaceLeaseLockStore 的 active-*.json 租约锁文件）。
            if (File.Exists(normalizedTarget) || !Directory.Exists(normalizedTarget))
            {
                continue;
            }

            string folderName = Path.GetFileName(normalizedTarget);
            if (IsLeaseLockFileName(folderName))
            {
                continue;
            }

            long parsedTaskId = 0;
            bool inWorktreeRoot = IsDirectChildDirectory(normalizedTarget, worktreeRoot) &&
                                  _vcsKind is Enum_VcsKind.Directory or Enum_VcsKind.Svn &&
                                  TryParseTaskIdWithPrefix(folderName, SNAPSHOT_WORKTREE_PREFIX, out parsedTaskId);
            bool inSnapshotsRoot = !inWorktreeRoot &&
                                   IsDirectChildDirectory(normalizedTarget, snapshotsRoot) &&
                                   TryParseSnapshotFolderTaskId(folderName, out parsedTaskId);

            if (!inWorktreeRoot && !inSnapshotsRoot)
            {
                // 拒绝删除任何非直接子目录（包括直接指向 checkpoints/ 或未知目录的路径）。
                continue;
            }

            // 清理阶段二次复核红线 1-4，防止调用方伪造/过期 target 误删。
            if (!IsEligibleForCleanup(normalizedTarget, parsedTaskId, taskById, activeLeaseHolders, out _))
            {
                continue;
            }

            VcsFileSystemHelper.CleanDirectorySafe(normalizedTarget);
            if (!Directory.Exists(normalizedTarget))
            {
                cleaned++;
            }
        }

        return cleaned;
    }

    private bool TryBuildOrphanInfo(
        string fullPath,
        long taskId,
        bool isSnapshotWorktree,
        IReadOnlyDictionary<long, TaskItem> taskById,
        HashSet<long> activeLeaseHolders,
        out VcsOrphanWorkspaceInfo? info)
    {
        if (!IsEligibleForCleanup(fullPath, taskId, taskById, activeLeaseHolders, out string reason))
        {
            info = null;
            return false;
        }

        string kindLabel = isSnapshotWorktree ? "隔离快照工作目录" : "快照/检查点元数据目录";
        info = new VcsOrphanWorkspaceInfo
        {
            WorkspacePath = fullPath,
            ParsedTaskId = taskId,
            IsSnapshotOrphan = true,
            Reason = $"{kindLabel}（{reason}）"
        };
        return true;
    }

    private bool IsEligibleForCleanup(
        string fullPath,
        long taskId,
        IReadOnlyDictionary<long, TaskItem>? taskById,
        HashSet<long> activeLeaseHolders,
        out string reason)
    {
        reason = string.Empty;

        // 红线 5：路径边界二次确认。
        if (RepositorySizeProber.IsSameOrAncestorPath(fullPath, _config.RepositoryRoot))
        {
            return false;
        }

        // 红线 1：活跃租约锁持有者严禁清理。
        if (activeLeaseHolders.Contains(taskId))
        {
            return false;
        }

        if (taskById is not null && taskById.TryGetValue(taskId, out TaskItem? task))
        {
            // 红线 2 & 4：非终态/活跃/休眠工单严禁清理（同步保护其工作目录及 checkpoints/）。
            if (!TaskStateMachine.IsTerminal(task.Status) || task.WaitResumeStatus.HasValue)
            {
                return false;
            }

            // 红线 3：AutoMerge=false 未合入交付快照严禁清理。
            if (IsUnmergedDeliveryProtected(task))
            {
                return false;
            }

            reason = task.Status == Enum_TaskStatus.Cancelled
                ? $"工单 #{task.Id} 已撤销但残留目录"
                : $"工单 #{task.Id} 已完成合入但残留目录";
            return true;
        }

        if (taskById is null)
        {
            // 未提供工单表时采取 Fail-Closed 保护策略：若存在活跃原地清单或 checkpoints/ 则绝不盲删。
            if (HasActiveInPlaceManifestOnDisk(fullPath) ||
                Directory.Exists(Path.Combine(fullPath, "checkpoints")))
            {
                return false;
            }

            reason = $"残留工单 #{taskId} 目录";
            return true;
        }

        // 工单不在看板数据库中时，若磁盘清单仍处于未交付/未回滚活跃态且未释放锁则前面已拦截；其余可作为孤儿清理。
        reason = $"对应工单 #{taskId} 已不存在于当前看板数据库";
        return true;
    }

    internal static bool IsUnmergedDeliveryProtected(TaskItem? task)
    {
        return WorktreeOrphanService.IsUnmergedBranchDelivery(task);
    }

    private bool PassesPathBoundaryCheck(string fullPath, string parentRoot)
    {
        if (RepositorySizeProber.IsSameOrAncestorPath(fullPath, _config.RepositoryRoot))
        {
            return false;
        }

        return IsDirectChildDirectory(fullPath, parentRoot);
    }

    private static bool IsDirectChildDirectory(string candidatePath, string parentRoot)
    {
        if (!VcsFileSystemHelper.IsStrictSubPath(candidatePath, parentRoot))
        {
            return false;
        }

        string? actualParent = Path.GetDirectoryName(candidatePath);
        if (string.IsNullOrWhiteSpace(actualParent))
        {
            return false;
        }

        return string.Equals(
            VcsFileSystemHelper.NormalizeComparableDirectoryPath(actualParent),
            VcsFileSystemHelper.NormalizeComparableDirectoryPath(parentRoot),
            VcsFileSystemHelper.PathComparison);
    }

    private bool TryParseSnapshotFolderTaskId(string folderName, out long taskId)
    {
        taskId = 0;
        return _vcsKind switch
        {
            Enum_VcsKind.Directory =>
                TryParseTaskIdWithPrefix(folderName, DIR_TASK_PREFIX, out taskId) ||
                TryParseTaskIdWithPrefix(folderName, DIRECTORY_CP_PREFIX, out taskId),
            Enum_VcsKind.Svn =>
                TryParseTaskIdWithPrefix(folderName, DIR_TASK_PREFIX, out taskId) ||
                TryParseTaskIdWithPrefix(folderName, SVN_TASK_PREFIX, out taskId),
            Enum_VcsKind.Git =>
                TryParseTaskIdWithPrefix(folderName, GIT_TASK_PREFIX, out taskId),
            _ => false
        };
    }

    private static bool TryParseTaskIdWithPrefix(string folderName, string prefix, out long taskId)
    {
        taskId = 0;
        if (!folderName.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        string suffix = folderName[prefix.Length..];
        return long.TryParse(suffix, out taskId) && taskId > 0;
    }

    private static bool IsLeaseLockFileName(string name)
    {
        return name.StartsWith("active-", StringComparison.OrdinalIgnoreCase) &&
               name.EndsWith(".json", StringComparison.OrdinalIgnoreCase);
    }

    private string GetSnapshotsRootPath()
    {
        return Path.Combine(_config.ResolveDataDirectoryPath(), "vcs-snapshots");
    }

    private HashSet<long> ReadActiveLeaseHolderTaskIds()
    {
        HashSet<long> holders = [];
        string snapshotsRoot = GetSnapshotsRootPath();
        if (!Directory.Exists(snapshotsRoot))
        {
            return holders;
        }

        foreach (string markerFile in InPlaceLeaseLockStore.AllKnownMarkerFileNames)
        {
            string markerPath = Path.Combine(snapshotsRoot, markerFile);
            if (InPlaceLeaseLockStore.TryReadActiveMarkerTaskId(markerPath, out long holderTaskId))
            {
                holders.Add(holderTaskId);
            }
        }

        return holders;
    }

    private static bool HasActiveInPlaceManifestOnDisk(string taskDir)
    {
        return IsManifestActive(Path.Combine(taskDir, "baseline.json"), requireIsInPlaceFlag: true) ||
               IsManifestActive(Path.Combine(taskDir, "svn-inplace.json"), requireIsInPlaceFlag: false) ||
               IsManifestActive(Path.Combine(taskDir, "git-inplace.json"), requireIsInPlaceFlag: false);
    }

    private static bool IsManifestActive(string manifestPath, bool requireIsInPlaceFlag)
    {
        if (!File.Exists(manifestPath))
        {
            return false;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(VcsFileSystemHelper.ReadAllTextSharedWithRetry(manifestPath));
            JsonElement root = doc.RootElement;
            if (requireIsInPlaceFlag)
            {
                bool isInPlace = TryGetBool(root, "isInPlaceBackup") || TryGetBool(root, "IsInPlaceBackup");
                if (!isInPlace)
                {
                    return false;
                }
            }

            bool isDelivered = TryGetBool(root, "isDelivered") || TryGetBool(root, "IsDelivered");
            bool isRolledBack = TryGetBool(root, "isRolledBack") || TryGetBool(root, "IsRolledBack");
            return !isDelivered && !isRolledBack;
        }
        catch
        {
            // 清单损坏时采取保守策略：不误判为活跃，交由 taskById / lease 裁决。
            return false;
        }
    }

    private static bool TryGetBool(JsonElement root, string propName)
    {
        return root.TryGetProperty(propName, out JsonElement prop) &&
               prop.ValueKind == JsonValueKind.True;
    }
}
