using AgentBoard.Adapters.Services;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Endpoints.Requests;

namespace AgentBoard.Server.Endpoints;

public static class TagAndModelApiEndpoints
{
    public static void MapTagAndModelApi(this WebApplication app)
    {
        app.MapGet("/api/tags", (TagService tagService) =>
            Results.Ok(tagService.GetAllTags()));

        app.MapPost("/api/tags", (CreateTagRequest request, TagService tagService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                TagItem created = tagService.CreateTag(request);
                return Results.Created($"/api/tags/{created.Id}", created);
            }));

        app.MapPut("/api/tags/{tagId:long}", (long tagId, UpdateTagRequest request, TagService tagService) =>
            BoardApiEndpoints.ExecuteSafe(() => Results.Ok(tagService.UpdateTag(tagId, request))));

        app.MapDelete("/api/tags/{tagId:long}", (long tagId, string? policy, TagService tagService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                Enum_TagDeletePolicy parsed = !string.IsNullOrWhiteSpace(policy) && Enum.TryParse(policy, ignoreCase: true, out Enum_TagDeletePolicy p)
                    ? p
                    : Enum_TagDeletePolicy.PromoteChildren;
                tagService.DeleteTag(tagId, parsed);
                return Results.Ok(new { deleted = true, tagId });
            }));

        app.MapGet("/api/models", (string? adapterName, ModelCatalogService modelCatalog) =>
        {
            if (!string.IsNullOrWhiteSpace(adapterName))
            {
                return Results.Ok(modelCatalog.GetModelsForAdapter(adapterName));
            }
            return Results.Ok(modelCatalog.GetAllModelsByAdapter());
        });

        app.MapPost("/api/models", (SaveModelApiRequest request, ModelCatalogService modelCatalog) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                AdapterModelOption saved = modelCatalog.SaveCustomModel(
                    request.AdapterName,
                    request.ModelId,
                    request.DisplayName,
                    request.Description);
                return Results.Ok(saved);
            }));

        app.MapDelete("/api/models/{adapterName}/{modelId}", (string adapterName, string modelId, ModelCatalogService modelCatalog) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                bool removed = modelCatalog.DeleteCustomModel(adapterName, modelId);
                return Results.Ok(new { removed, adapterName, modelId });
            }));
    }
}
