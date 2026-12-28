using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

/// <summary>
/// 多 Git 仓库注册、新建、切换、移除以及逐用户配置的 HTTP 接口。
/// </summary>
public static class RepositoryApiEndpoints
{
    public static void MapRepositoryApi(this WebApplication app)
    {
        app.MapGet("/api/repos", (BoardRepositoryManager manager) =>
            Results.Ok(new
            {
                activeRepositoryId = manager.GetActiveRepositoryId(),
                repositories = manager.ListRepositories(),
                userConfig = manager.BuildUserConfigPayload()
            }));

        app.MapPost("/api/repos", async (
            AddRepositoryApiRequest request,
            BoardRepositoryManager manager,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                BoardRepositorySummary summary = await manager.AddOrCreateRepositoryAsync(
                    path: request.Path,
                    name: request.Name,
                    baseBranch: request.BaseBranch,
                    createDirectory: request.CreateDirectory,
                    initializeGit: request.InitializeGit,
                    createInitialCommit: request.CreateInitialCommit,
                    activate: request.Activate,
                    requireWalkthrough: request.RequireWalkthrough,
                    cancellationToken: cancellationToken,
                    vcsKind: request.VcsKind,
                    scopeEnforcement: request.ScopeEnforcement,
                    reviewPolicy: request.ReviewPolicy,
                    allowAgentSelfExpandScope: request.AllowAgentSelfExpandScope,
                    defaultAllowedScopes: request.DefaultAllowedScopes,
                    workspaceIsolationMode: request.WorkspaceIsolationMode,
                    defaultAdapter: request.DefaultAdapter,
                    defaultModel: request.DefaultModel,
                    requireParentAuditRound: request.RequireParentAuditRound,
                    workflowDraftApprovalPolicy: request.WorkflowDraftApprovalPolicy).ConfigureAwait(false);
                return Results.Created($"/api/repos/{summary.Id}", new
                {
                    repository = summary,
                    activeRepositoryId = manager.GetActiveRepositoryId(),
                    repositories = manager.ListRepositories()
                });
            }).ConfigureAwait(false));

        app.MapPut("/api/repos/{repoId}", async (
            string repoId,
            UpdateRepositorySettingsApiRequest request,
            BoardRepositoryManager manager,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                (BoardRepositorySummary updated, int syncedTaskCount) = await manager.UpdateRepositorySettingsWithSyncAsync(
                    repoId,
                    requireWalkthrough: request.RequireWalkthrough,
                    name: request.Name,
                    baseBranch: request.BaseBranch,
                    vcsKind: request.VcsKind,
                    scopeEnforcement: request.ScopeEnforcement,
                    reviewPolicy: request.ReviewPolicy,
                    allowAgentSelfExpandScope: request.AllowAgentSelfExpandScope,
                    defaultAllowedScopes: request.DefaultAllowedScopes,
                    cancellationToken: cancellationToken,
                    workspaceIsolationMode: request.WorkspaceIsolationMode,
                    defaultAdapter: request.DefaultAdapter,
                    defaultModel: request.DefaultModel,
                    requireParentAuditRound: request.RequireParentAuditRound,
                    workflowDraftApprovalPolicy: request.WorkflowDraftApprovalPolicy).ConfigureAwait(false);
                return Results.Ok(new
                {
                    repository = updated,
                    syncedTaskCount,
                    activeRepositoryId = manager.GetActiveRepositoryId(),
                    repositories = manager.ListRepositories()
                });
            }).ConfigureAwait(false));

        app.MapPost("/api/repos/{repoId}/activate", (
            string repoId,
            BoardRepositoryManager manager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositorySummary active = manager.SwitchActiveRepository(repoId);
                return Results.Ok(new
                {
                    repository = active,
                    activeRepositoryId = manager.GetActiveRepositoryId(),
                    repositories = manager.ListRepositories()
                });
            }));

        app.MapPut("/api/repos/active", (
            SwitchActiveRepositoryApiRequest request,
            BoardRepositoryManager manager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositorySummary active = manager.SwitchActiveRepository(request.RepoId);
                return Results.Ok(new
                {
                    repository = active,
                    activeRepositoryId = manager.GetActiveRepositoryId(),
                    repositories = manager.ListRepositories()
                });
            }));

        app.MapDelete("/api/repos/{repoId}", async (
            string repoId,
            bool? force,
            BoardRepositoryManager manager,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                bool removed = await manager
                    .RemoveRepositoryAsync(repoId, force ?? false, cancellationToken)
                    .ConfigureAwait(false);
                if (!removed)
                {
                    return Results.NotFound(new { error = $"找不到已登记的仓库：{repoId}" });
                }

                return Results.Ok(new
                {
                    removed = true,
                    repoId,
                    activeRepositoryId = manager.GetActiveRepositoryId(),
                    repositories = manager.ListRepositories()
                });
            }).ConfigureAwait(false));

        app.MapGet("/api/user-config", (BoardRepositoryManager manager) =>
            Results.Ok(manager.BuildUserConfigPayload()));

        app.MapPut("/api/user-config", (
            UpdateUserConfigApiRequest request,
            BoardRepositoryManager manager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                (_, int syncedTaskCount) = manager.UpdateUserPreferencesWithSync(
                    request.DefaultAdapter,
                    request.DefaultModel,
                    request.DefaultWorktreeRoot,
                    request.ServerHost,
                    request.ServerPort,
                    request.ModelTiers,
                    request.UpdateFeedUrl,
                    request.NotifyOnHumanActionReady);
                return Results.Ok(manager.BuildUserConfigPayload(syncedTaskCount));
            }));

        app.MapGet("/api/fs/browse", (
            HttpContext httpContext,
            BoardRepositoryManager manager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? path = httpContext.Request.Query["path"].FirstOrDefault();
                string? mode = httpContext.Request.Query["mode"].FirstOrDefault();
                bool includeHidden = string.Equals(httpContext.Request.Query["includeHidden"].FirstOrDefault(), "true", StringComparison.OrdinalIgnoreCase);
                IEnumerable<string> quickRoots = manager.ListRepositories().Select(r => r.Path);
                return Results.Ok(FileSystemBrowseService.Browse(path, mode, includeHidden, quickRoots));
            }));

        app.MapPost("/api/fs/mkdir", (
            CreateDirectoryApiRequest request) =>
            BoardApiEndpoints.ExecuteSafe(() =>
                Results.Ok(FileSystemBrowseService.CreateDirectory(request.ParentPath, request.FolderName))));
    }
}
