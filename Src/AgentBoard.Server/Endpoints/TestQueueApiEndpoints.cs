using AgentBoard.Core.Models;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

public static class TestQueueApiEndpoints
{
    public static void MapTestQueueApi(this WebApplication app)
    {
        app.MapGet("/api/tests/queue", (TestExecutionQueueService testQueue) =>
            Results.Ok(testQueue.GetSnapshot()));

        app.MapPost("/api/tests/run", async (RunTestApiRequest request, TestExecutionQueueService testQueue, HttpContext httpContext) =>
        {
            try
            {
                TestRunRecord record = await testQueue
                    .EnqueueTaskTestRunAsync(
                        request.TaskId,
                        request.VerifyPreset,
                        request.Filter,
                        request.TestTarget,
                        httpContext.RequestAborted)
                    .ConfigureAwait(false);
                return Results.Ok(record);
            }
            catch (KeyNotFoundException ex)
            {
                return Results.NotFound(new { error = ex.Message });
            }
            catch (Exception ex) when (ex is ArgumentException or InvalidOperationException)
            {
                return Results.BadRequest(new { error = ex.Message });
            }
        });

        app.MapGet("/api/tests/{runId}", (string runId, TestExecutionQueueService testQueue) =>
        {
            TestRunRecord? record = testQueue.GetRun(runId);
            return record is null
                ? Results.NotFound(new { error = $"找不到测试运行记录：{runId}" })
                : Results.Ok(record);
        });

        app.MapGet("/api/tests/{runId}/wait", async (
            string runId,
            TestExecutionQueueService testQueue,
            HttpContext httpContext) =>
        {
            try
            {
                TestRunRecord? record = await testQueue.WaitForCompletionAsync(runId, httpContext.RequestAborted).ConfigureAwait(false);
                return record is null
                    ? Results.NotFound(new { error = $"找不到测试运行记录：{runId}" })
                    : Results.Ok(record);
            }
            catch (OperationCanceledException)
            {
                return Results.StatusCode(StatusCodes.Status499ClientClosedRequest);
            }
        });

        app.MapPost("/api/tests/{runId}/cancel", (string runId, TestExecutionQueueService testQueue) =>
        {
            bool cancelled = testQueue.CancelQueuedRun(runId);
            return cancelled
                ? Results.Ok(new { cancelled = true, runId })
                : Results.BadRequest(new { error = $"测试 {runId} 不在排队中（不允许取消已开始运行的测试任务）。" });
        });
    }
}
