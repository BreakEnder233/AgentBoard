using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Endpoints.Requests;

namespace AgentBoard.Server.Endpoints;

/// <summary>
/// 性能计划与预设管理的 HTTP API 端点。
/// </summary>
public static class PerformancePlanApiEndpoints
{
    public static void MapPerformancePlanApi(this WebApplication app)
    {
        app.MapGet("/api/performance-plans", async (
            PerformancePlanService planService,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                await planService.RefreshCurrentCpuPerformanceAsync(cancellationToken).ConfigureAwait(false);
                return Results.Ok(planService.GetSnapshot());
            }).ConfigureAwait(false));

        app.MapPut("/api/performance-plans/enabled", (
            TogglePerformancePlanApiRequest request,
            PerformancePlanService planService) =>
            BoardApiEndpoints.ExecuteSafe(() => Results.Ok(planService.SetPlanEnabled(request.Enabled))));

        app.MapPost("/api/performance-plans/presets", (
            PerformancePreset request,
            PerformancePlanService planService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                PerformancePreset saved = planService.SavePreset(request);
                return Results.Ok(new { preset = saved, snapshot = planService.GetSnapshot() });
            }));

        app.MapDelete("/api/performance-plans/presets/{presetId}", (
            string presetId,
            PerformancePlanService planService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                planService.DeletePreset(presetId);
                return Results.Ok(planService.GetSnapshot());
            }));

        app.MapPost("/api/performance-plans/presets/{presetId}/apply", async (
            string presetId,
            ApplyPerformancePresetApiRequest? request,
            PerformancePlanService planService,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                PerformancePlanEventRecord record = await planService.ApplyPresetManuallyAsync(
                    presetId,
                    request?.Notify ?? false,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(new { record, snapshot = planService.GetSnapshot() });
            }).ConfigureAwait(false));

        app.MapPost("/api/performance-plans/rules", (
            PerformanceScheduleRule request,
            PerformancePlanService planService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                PerformanceScheduleRule saved = planService.SaveRule(request);
                return Results.Ok(new { rule = saved, snapshot = planService.GetSnapshot() });
            }));

        app.MapDelete("/api/performance-plans/rules/{ruleId}", (
            string ruleId,
            PerformancePlanService planService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                planService.DeleteRule(ruleId);
                return Results.Ok(planService.GetSnapshot());
            }));

        app.MapPost("/api/performance-plans/rules/{ruleId}/toggle", (
            string ruleId,
            TogglePerformancePlanApiRequest request,
            PerformancePlanService planService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                PerformanceScheduleRule updated = planService.ToggleRule(ruleId, request.Enabled);
                return Results.Ok(new { rule = updated, snapshot = planService.GetSnapshot() });
            }));

        app.MapPost("/api/performance-plans/apply-template", (
            ApplyPerformanceTemplateApiRequest? request,
            PerformancePlanService planService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
                Results.Ok(planService.ApplyRecommendedTemplate(request?.ReplaceExisting ?? false))));
    }
}
