using System.Text.Json;
using AgentBoard.Core.Extensions;
using AgentBoard.Core.Models;
using AgentBoard.Protocol;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

/// <summary>
/// 声明式受控扩展（agentboard.extensions/1）HTTP API 端点：
/// GET  /api/extensions
/// GET  /api/extensions/{extensionRef}
/// GET  /api/extensions/{extensionRef}/schema
/// POST /api/extensions/plan
/// POST /api/extensions/run
/// POST /api/extensions/verify
/// GET  /api/extensions/jobs
/// GET  /api/extensions/jobs/{jobId}
/// </summary>
public static class ExtensionApiEndpoints
{
    public static void MapExtensionApi(this WebApplication app)
    {
        app.MapGet("/api/extensions", (
            bool? includeShadowed,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteExtensionSafe(httpContext, () =>
            {
                BoardRepositoryContext? ctx = RepoRequestResolver.ResolveOptional(httpContext, repoManager);
                if (ctx is not null)
                {
                    return Results.Ok(ctx.ExtensionEngine.ListExtensions(includeShadowed ?? false));
                }

                // 无仓库模式下仍允许只读发现全局 + 内置扩展
                ExtensionDiscoveryService discovery = new(mainRepositoryRoot: null, repoManager.UserConfigStore.UserHomeDirectory);
                ExtensionDiscoverySnapshot snapshot = discovery.Discover();
                IReadOnlyList<DiscoveredExtension> items = (includeShadowed ?? false) ? snapshot.All : snapshot.Active;
                return Results.Ok(new
                {
                    protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
                    repoId = (string?)null,
                    count = items.Count,
                    extensions = items.Select(ext => new
                    {
                        @ref = ext.Ref,
                        id = ext.Id,
                        layer = ext.Layer.ToString().ToLowerInvariant(),
                        version = ext.Manifest.Version,
                        name = ext.Manifest.Name,
                        description = ext.Manifest.Description,
                        kind = ext.Manifest.Kind,
                        permissions = ext.Manifest.Permissions,
                        manifestSha256 = ext.ManifestSha256,
                        shadowed = ext.Shadowed,
                        shadowedByRef = ext.ShadowedByRef,
                        commands = ext.Manifest.Commands.Select(c => new
                        {
                            name = c.Name,
                            title = string.IsNullOrWhiteSpace(c.Title) ? c.Name : c.Title,
                            description = c.Description,
                            requiresTask = c.RequiresTask,
                            checkPreset = c.CheckPreset,
                            reportFormat = c.ReportFormat,
                            inputSchema = c.InputSchema
                        }).ToList()
                    }).ToList(),
                    issues = snapshot.Issues
                });
            }));

        app.MapGet("/api/extensions/jobs", (
            string? extensionRef,
            long? taskId,
            int? limit,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteExtensionSafe(httpContext, () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                IReadOnlyList<ExtensionJobRecord> jobs = ctx.ExtensionEngine.ListJobs(extensionRef, taskId, limit ?? 30);
                return Results.Ok(new
                {
                    protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
                    repoId = ctx.RepoId,
                    count = jobs.Count,
                    jobs
                });
            }));

        app.MapGet("/api/extensions/jobs/{jobId}", (
            string jobId,
            string? key,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteExtensionSafe(httpContext, () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                string resolvedJobId = Uri.UnescapeDataString(jobId);
                ExtensionJobRecord job = ctx.ExtensionEngine.GetJob(resolvedJobId, key);
                return Results.Ok(job);
            }));

        app.MapGet("/api/extensions/{extensionRef}", (
            string extensionRef,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteExtensionSafe(httpContext, () =>
            {
                string decodedRef = Uri.UnescapeDataString(extensionRef);
                BoardRepositoryContext? ctx = RepoRequestResolver.ResolveOptional(httpContext, repoManager);
                if (ctx is not null)
                {
                    return Results.Ok(ctx.ExtensionEngine.DescribeExtension(decodedRef));
                }

                DiscoveredExtension ext = new ExtensionDiscoveryService(null, repoManager.UserConfigStore.UserHomeDirectory)
                    .ResolveRequired(decodedRef);
                return Results.Ok(new
                {
                    protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
                    repoId = (string?)null,
                    @ref = ext.Ref,
                    id = ext.Id,
                    layer = ext.Layer.ToString().ToLowerInvariant(),
                    version = ext.Manifest.Version,
                    name = ext.Manifest.Name,
                    description = ext.Manifest.Description,
                    kind = ext.Manifest.Kind,
                    permissions = ext.Manifest.Permissions,
                    manifestSha256 = ext.ManifestSha256,
                    shadowed = ext.Shadowed,
                    shadowedByRef = ext.ShadowedByRef,
                    commands = ext.Manifest.Commands
                });
            }));

        app.MapGet("/api/extensions/{extensionRef}/schema", (
            string extensionRef,
            string? command,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteExtensionSafe(httpContext, () =>
            {
                string decodedRef = Uri.UnescapeDataString(extensionRef);
                BoardRepositoryContext? ctx = RepoRequestResolver.ResolveOptional(httpContext, repoManager);
                if (ctx is not null)
                {
                    return Results.Ok(ctx.ExtensionEngine.GetExtensionSchema(decodedRef, command));
                }

                DiscoveredExtension ext = new ExtensionDiscoveryService(null, repoManager.UserConfigStore.UserHomeDirectory)
                    .ResolveRequired(decodedRef);
                IEnumerable<ExtensionCommandSpec> cmds = ext.Manifest.Commands;
                if (!string.IsNullOrWhiteSpace(command))
                {
                    ExtensionCommandSpec? single = ext.Manifest.Commands.FirstOrDefault(c =>
                        string.Equals(c.Name, command.Trim(), StringComparison.Ordinal));
                    if (single is null)
                    {
                        throw ExtensionException.NotFound($"扩展 '{ext.Ref}' 中不存在命令 '{command.Trim()}'。");
                    }

                    cmds = [single];
                }

                return Results.Ok(new
                {
                    protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
                    repoId = (string?)null,
                    @ref = ext.Ref,
                    id = ext.Id,
                    version = ext.Manifest.Version,
                    kind = ext.Manifest.Kind,
                    permissions = ext.Manifest.Permissions,
                    manifestSha256 = ext.ManifestSha256,
                    commands = cmds.Select(c => new
                    {
                        name = c.Name,
                        requiresTask = c.RequiresTask,
                        checkPreset = c.CheckPreset,
                        inputSchema = BoundedExtensionSchemaValidator.BuildCompactSchema(c.InputSchema)
                    }).ToList()
                });
            }));

        app.MapPost("/api/extensions/plan", (
            PlanExtensionApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteExtensionSafe(httpContext, () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                long? ifRevision = BoardApiEndpoints.ResolveExpectedRevision(httpContext, request.IfRevision);
                ExtensionPlanRecord plan = ctx.ExtensionEngine.Plan(new ExtensionPlanRequest
                {
                    ExtensionRef = request.ExtensionRef ?? string.Empty,
                    Command = request.Command ?? string.Empty,
                    Input = request.Input,
                    TaskId = request.TaskId,
                    IfRevision = ifRevision
                });
                return Results.Ok(plan);
            }));

        app.MapPost("/api/extensions/run", async (
            RunExtensionApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteExtensionSafeAsync(httpContext, async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                string key = !string.IsNullOrWhiteSpace(request.Key)
                    ? request.Key!.Trim()
                    : (!string.IsNullOrWhiteSpace(request.IdempotencyKey)
                        ? request.IdempotencyKey!.Trim()
                        : (httpContext.Request.Headers[ProtocolConsts.HEADER_IDEMPOTENCY_KEY].FirstOrDefault()?.Trim() ?? string.Empty));
                ExtensionJobRecord job = await ctx.ExtensionEngine.RunAsync(new ExtensionRunRequest
                {
                    PlanId = request.PlanId ?? string.Empty,
                    Key = key
                }, cancellationToken).ConfigureAwait(false);
                return Results.Ok(job);
            }).ConfigureAwait(false));

        app.MapPost("/api/extensions/verify", (
            VerifyExtensionApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteExtensionSafe(httpContext, () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                string? key = !string.IsNullOrWhiteSpace(request.Key)
                    ? request.Key!.Trim()
                    : request.IdempotencyKey?.Trim();
                ExtensionVerifyResult result = ctx.ExtensionEngine.Verify(request.JobId, key);
                return Results.Ok(result);
            }));
    }

    private static IResult ExecuteExtensionSafe(HttpContext httpContext, Func<IResult> action)
    {
        httpContext.Response.Headers[ProtocolConsts.HEADER_PROTOCOL] = ExtensionProtocolConsts.PROTOCOL_VERSION;
        try
        {
            return action();
        }
        catch (ExtensionException ex)
        {
            return Results.Json(ex.ToPayload(), statusCode: ex.HttpStatusCode);
        }
        catch (StaleRevisionException ex)
        {
            return Results.Json(ex.ToPayload(), statusCode: StatusCodes.Status409Conflict);
        }
        catch (NoActiveRepositoryException ex)
        {
            return Results.Conflict(new { error = ex.Message, code = "NO_ACTIVE_REPOSITORY" });
        }
        catch (KeyNotFoundException ex)
        {
            return Results.NotFound(new { error = ex.Message, code = CliErrorCodes.NOT_FOUND });
        }
        catch (Exception ex) when (ex is ArgumentException or InvalidOperationException)
        {
            return Results.BadRequest(new { error = ex.Message, code = CliErrorCodes.EXTENSION_INVALID_INPUT });
        }
    }

    private static async Task<IResult> ExecuteExtensionSafeAsync(HttpContext httpContext, Func<Task<IResult>> action)
    {
        httpContext.Response.Headers[ProtocolConsts.HEADER_PROTOCOL] = ExtensionProtocolConsts.PROTOCOL_VERSION;
        try
        {
            return await action().ConfigureAwait(false);
        }
        catch (ExtensionException ex)
        {
            return Results.Json(ex.ToPayload(), statusCode: ex.HttpStatusCode);
        }
        catch (StaleRevisionException ex)
        {
            return Results.Json(ex.ToPayload(), statusCode: StatusCodes.Status409Conflict);
        }
        catch (NoActiveRepositoryException ex)
        {
            return Results.Conflict(new { error = ex.Message, code = "NO_ACTIVE_REPOSITORY" });
        }
        catch (KeyNotFoundException ex)
        {
            return Results.NotFound(new { error = ex.Message, code = CliErrorCodes.NOT_FOUND });
        }
        catch (Exception ex) when (ex is ArgumentException or InvalidOperationException)
        {
            return Results.BadRequest(new { error = ex.Message, code = CliErrorCodes.EXTENSION_INVALID_INPUT });
        }
    }
}

public sealed class PlanExtensionApiRequest
{
    public string? ExtensionRef { get; set; }
    public string? Command { get; set; }
    public JsonElement? Input { get; set; }
    public long? TaskId { get; set; }
    public long? IfRevision { get; set; }
}

public sealed class RunExtensionApiRequest
{
    public string? PlanId { get; set; }
    public string? Key { get; set; }
    public string? IdempotencyKey { get; set; }
}

public sealed class VerifyExtensionApiRequest
{
    public string? JobId { get; set; }
    public string? Key { get; set; }
    public string? IdempotencyKey { get; set; }
}
