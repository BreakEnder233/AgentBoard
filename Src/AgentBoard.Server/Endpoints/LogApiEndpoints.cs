using AgentBoard.Core.Constants;
using AgentBoard.Server.Logging;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace AgentBoard.Server.Endpoints;

public static class LogApiEndpoints
{
    public static void MapLogApi(this IEndpointRouteBuilder endpoints)
    {
        RouteGroupBuilder api = endpoints.MapGroup("/api");

        api.MapGet("/logs", (
            string? level,
            string? category,
            string? search,
            long? taskId,
            int? limit,
            long? afterId,
            BoardLogStore logStore) =>
        {
            IReadOnlyList<BoardLogEntry> entries = logStore.QueryEntries(
                minLevel: level,
                category: category,
                search: search,
                taskId: taskId,
                limit: limit ?? BoardCoreConsts.DEFAULT_LOG_QUERY_LIMIT,
                afterId: afterId);

            return Results.Ok(new
            {
                logsDirectory = logStore.LogsRootPath.Replace('\\', '/'),
                testLogsDirectory = logStore.TestLogsRootPath.Replace('\\', '/'),
                count = entries.Count,
                entries
            });
        });

        api.MapGet("/logs/files", (string? kind, BoardLogStore logStore) =>
        {
            IReadOnlyList<BoardLogFileInfo> files = logStore.ListLogFiles(kind);
            return Results.Ok(new
            {
                logsDirectory = logStore.LogsRootPath.Replace('\\', '/'),
                testLogsDirectory = logStore.TestLogsRootPath.Replace('\\', '/'),
                files
            });
        });

        api.MapGet("/logs/files/content", (
            string? kind,
            string file,
            int? tailLines,
            BoardLogStore logStore) =>
        {
            try
            {
                (BoardLogFileInfo fileInfo, string content, int totalLines, bool truncated) = logStore.ReadLogFileTail(
                    kind ?? "server",
                    file,
                    tailLines ?? BoardCoreConsts.DEFAULT_LOG_TAIL_LINES);

                return Results.Ok(new
                {
                    file = fileInfo,
                    content,
                    totalLines,
                    truncated
                });
            }
            catch (FileNotFoundException ex)
            {
                return Results.NotFound(new { error = ex.Message });
            }
            catch (UnauthorizedAccessException ex)
            {
                return Results.BadRequest(new { error = ex.Message });
            }
            catch (ArgumentException ex)
            {
                return Results.BadRequest(new { error = ex.Message });
            }
        });

        api.MapGet("/tests/{runId}/log", (string runId, int? tailLines, BoardLogStore logStore) =>
        {
            if (string.IsNullOrWhiteSpace(runId))
            {
                return Results.BadRequest(new { error = "缺少测试运行编号。" });
            }

            string normalized = runId.Trim();
            string fileName = normalized.StartsWith("run-", StringComparison.OrdinalIgnoreCase)
                ? (normalized.EndsWith(".log", StringComparison.OrdinalIgnoreCase) ? normalized : $"{normalized}.log")
                : $"run-{normalized}.log";

            try
            {
                (BoardLogFileInfo fileInfo, string content, int totalLines, bool truncated) = logStore.ReadLogFileTail(
                    "test",
                    fileName,
                    tailLines ?? BoardCoreConsts.DEFAULT_LOG_TAIL_LINES);

                return Results.Ok(new
                {
                    runId = normalized,
                    file = fileInfo,
                    content,
                    totalLines,
                    truncated
                });
            }
            catch (FileNotFoundException ex)
            {
                return Results.NotFound(new { error = ex.Message });
            }
            catch (Exception ex) when (ex is ArgumentException or UnauthorizedAccessException)
            {
                return Results.BadRequest(new { error = ex.Message });
            }
        });
    }
}
