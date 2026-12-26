using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// 三套 VCS（Git / SVN / Directory）原地模式释放与状态流转公共骨架：
/// 统一处理「未交付回滚 vs 已交付/终态幂等收尾」、Watcher 停用与脏路径清理、
/// 备份目录安全清理、检查点清理与租约锁释放，避免三端状态机漂移。
/// </summary>
internal static class InPlaceReleaseWorkflow
{
    public static async Task ExecuteAsync(
        BoardProjectConfig config,
        Enum_VcsKind vcsKind,
        long taskId,
        bool treatAsDelivered,
        bool isDelivered,
        bool isRolledBack,
        InPlaceLeaseLockStore leaseLockStore,
        Func<CancellationToken, Task> rollbackAsync,
        Action markRolledBack,
        Action markDelivered,
        Action saveManifest,
        CancellationToken cancellationToken,
        InPlaceFileWatcherRegistry? watcherRegistry = null,
        Func<CancellationToken, Task<bool>>? finalizeDeliveredOrTerminalAsync = null,
        Action? cleanupBackups = null)
    {
        watcherRegistry?.Stop(taskId, clearDirtyPaths: false);

        if (!treatAsDelivered && !isDelivered && !isRolledBack)
        {
            await rollbackAsync(cancellationToken).ConfigureAwait(false);
            markRolledBack();
            saveManifest();
        }
        else
        {
            bool manifestDirty = false;
            if (treatAsDelivered && !isDelivered && !isRolledBack)
            {
                markDelivered();
                manifestDirty = true;
            }

            if (finalizeDeliveredOrTerminalAsync is not null)
            {
                bool extraDirty = await finalizeDeliveredOrTerminalAsync(cancellationToken).ConfigureAwait(false);
                manifestDirty |= extraDirty;
            }

            if (manifestDirty)
            {
                saveManifest();
            }
        }

        watcherRegistry?.ClearDirtyPaths(taskId);
        cleanupBackups?.Invoke();
        VcsCheckpointStore.CleanupTaskCheckpoints(config, vcsKind, taskId);
        leaseLockStore.Release(taskId);
    }
}
