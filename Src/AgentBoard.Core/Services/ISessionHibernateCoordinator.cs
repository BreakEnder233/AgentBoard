using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

/// <summary>
/// 全局/单仓一键休眠与断点恢复编排器抽象。
/// </summary>
public interface ISessionHibernateCoordinator
{
    Task<HibernateOperationReport> SuspendAsync(
        string scope = "all",
        string? repoId = null,
        string? reason = null,
        string? triggeredBy = null,
        int drainMergeTimeoutSeconds = 15,
        CancellationToken cancellationToken = default);

    Task<ResumeOperationReport> ResumeAsync(
        string scope = "all",
        string? repoId = null,
        string? reason = null,
        string? triggeredBy = null,
        CancellationToken cancellationToken = default);

    HibernateStatusSnapshot GetStatusSnapshot(
        string scope = "all",
        string? repoId = null);
}
