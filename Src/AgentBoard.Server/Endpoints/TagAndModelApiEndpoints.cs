using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

public static class TagAndModelApiEndpoints
{
    public static void MapTagAndModelApi(this WebApplication app)
    {
        app.MapGet("/api/tags", (HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.TagService.GetAllTags());
            }));

        app.MapPost("/api/tags", (CreateTagRequest request, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TagItem created = ctx.TagService.CreateTag(request);
                return Results.Created($"/api/tags/{created.Id}", created);
            }));

        app.MapPut("/api/tags/{tagId:long}", (long tagId, UpdateTagRequest request, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.TagService.UpdateTag(tagId, request));
            }));

        app.MapDelete("/api/tags/{tagId:long}", (long tagId, string? policy, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                Enum_TagDeletePolicy parsed = !string.IsNullOrWhiteSpace(policy) && Enum.TryParse(policy, ignoreCase: true, out Enum_TagDeletePolicy p)
                    ? p
                    : Enum_TagDeletePolicy.PromoteChildren;
                ctx.TagService.DeleteTag(tagId, parsed);
                return Results.Ok(new { deleted = true, tagId });
            }));

        app.MapPost("/api/tags/seed-defaults", (HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                IReadOnlyList<TagItem> created = ctx.TagService.SeedDefaultTags();
                return Results.Ok(new { createdCount = created.Count, created, tags = ctx.TagService.GetAllTags() });
            }));

        app.MapGet("/api/models", (
            string? adapterName,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            HarnessAdapterRegistry adapterRegistry) =>
        {
            BoardRepositoryContext? ctx = RepoRequestResolver.ResolveOptional(httpContext, repoManager);
            if (ctx is not null)
            {
                if (!string.IsNullOrWhiteSpace(adapterName))
                {
                    return Results.Ok(ctx.ModelCatalog.GetModelsForAdapter(adapterName));
                }
                return Results.Ok(ctx.ModelCatalog.GetAllModelsByAdapter());
            }

            Dictionary<string, IReadOnlyList<AdapterModelOption>> globalModels =
                BoardSnapshotPayloadBuilder.BuildGlobalModelsByAdapter(adapterRegistry);
            if (!string.IsNullOrWhiteSpace(adapterName))
            {
                return Results.Ok(globalModels.TryGetValue(adapterName.Trim(), out var one)
                    ? one
                    : Array.Empty<AdapterModelOption>());
            }

            return Results.Ok(globalModels);
        });

        app.MapPost("/api/models", (SaveModelApiRequest request, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                AdapterModelOption saved = ctx.ModelCatalog.SaveCustomModel(
                    request.AdapterName,
                    request.ModelId,
                    request.DisplayName,
                    request.Description);
                return Results.Ok(saved);
            }));

        app.MapDelete("/api/models/{adapterName}/{**modelId}", (
            string adapterName,
            string modelId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                string decodedModelId = string.Join('/', modelId.Split('/').Select(Uri.UnescapeDataString));
                bool removed = ctx.ModelCatalog.DeleteCustomModel(adapterName, decodedModelId);
                return Results.Ok(new { removed, adapterName, modelId = decodedModelId });
            }));
    }
}
