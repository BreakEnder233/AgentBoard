using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Endpoints.Requests;

namespace AgentBoard.Server.Endpoints;

public static class AttachmentApiEndpoints
{
    public static void MapAttachmentApi(this WebApplication app)
    {
        app.MapGet("/api/tasks/{taskId:long}/attachments", (
            long taskId,
            TaskAttachmentService attachmentService) =>
            Results.Ok(attachmentService.GetTaskAttachments(taskId)));

        app.MapPost("/api/attachments", async (
            HttpContext httpContext,
            TaskAttachmentService attachmentService,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                if (httpContext.Request.HasFormContentType)
                {
                    IFormCollection form = await httpContext.Request.ReadFormAsync(cancellationToken).ConfigureAwait(false);
                    IFormFile? file = form.Files.GetFile("file") ?? form.Files.FirstOrDefault();
                    if (file is null || file.Length <= 0)
                    {
                        return Results.BadRequest(new { error = "未收到有效的上传文件。" });
                    }

                    if (file.Length > AttachmentConsts.MAX_ATTACHMENT_SIZE_BYTES)
                    {
                        long maxMb = AttachmentConsts.MAX_ATTACHMENT_SIZE_BYTES / (1024 * 1024);
                        return Results.BadRequest(new { error = $"单个附件大小不能超过 {maxMb} MB。" });
                    }

                    long? taskId = TryParseNullableLong(form["taskId"]);
                    long? messageId = TryParseNullableLong(form["messageId"]);
                    string? caption = form["caption"].FirstOrDefault();

                    await using MemoryStream ms = new();
                    await file.CopyToAsync(ms, cancellationToken).ConfigureAwait(false);
                    TaskAttachment created = attachmentService.UploadFromBytes(
                        file.FileName,
                        file.ContentType,
                        ms.ToArray(),
                        taskId,
                        messageId,
                        caption);
                    return Results.Created(created.DownloadUrl, created);
                }

                UploadAttachmentBase64ApiRequest? payload = await JsonSerializer.DeserializeAsync<UploadAttachmentBase64ApiRequest>(
                    httpContext.Request.Body,
                    new JsonSerializerOptions { PropertyNameCaseInsensitive = true },
                    cancellationToken).ConfigureAwait(false);
                if (payload is null)
                {
                    return Results.BadRequest(new { error = "附件上传请求体不能为空。" });
                }

                TaskAttachment uploaded = attachmentService.UploadFromBase64(
                    payload.FileName,
                    payload.MimeType,
                    payload.ContentBase64,
                    payload.TaskId,
                    payload.MessageId,
                    payload.Caption);
                return Results.Created(uploaded.DownloadUrl, uploaded);
            }).ConfigureAwait(false));

        app.MapPost("/api/attachments/from-path", (
            ImportAttachmentPathApiRequest request,
            TaskAttachmentService attachmentService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                TaskAttachment created = attachmentService.ImportFromLocalPath(
                    request.LocalPath,
                    request.TaskId,
                    request.MessageId,
                    request.Caption);
                return Results.Created(created.DownloadUrl, created);
            }));

        app.MapGet("/api/attachments/{attachmentId}", (
            string attachmentId,
            bool? download,
            HttpContext httpContext,
            TaskAttachmentService attachmentService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                (TaskAttachment meta, byte[] bytes) = attachmentService.ReadAttachmentBytes(attachmentId);
                httpContext.Response.Headers["X-Content-Type-Options"] = "nosniff";
                httpContext.Response.Headers["Cache-Control"] = "private, max-age=3600";

                bool forceDownload = download == true
                    || string.Equals(meta.MimeType, "text/html", StringComparison.OrdinalIgnoreCase);

                if (string.Equals(meta.MimeType, "image/svg+xml", StringComparison.OrdinalIgnoreCase))
                {
                    httpContext.Response.Headers["Content-Security-Policy"] = "sandbox";
                }

                if (forceDownload)
                {
                    return Results.File(bytes, meta.MimeType, fileDownloadName: meta.FileName);
                }

                string encodedName = Uri.EscapeDataString(meta.FileName);
                httpContext.Response.Headers["Content-Disposition"] = $"inline; filename*=UTF-8''{encodedName}";
                return Results.File(bytes, meta.MimeType);
            }));

        app.MapDelete("/api/attachments/{attachmentId}", (
            string attachmentId,
            TaskAttachmentService attachmentService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                bool deleted = attachmentService.DeleteAttachment(attachmentId);
                if (!deleted)
                {
                    return Results.NotFound(new { error = $"找不到附件：{attachmentId}" });
                }
                return Results.Ok(new { id = attachmentId, deleted = true });
            }));
    }

    private static long? TryParseNullableLong(Microsoft.Extensions.Primitives.StringValues values)
    {
        string? raw = values.FirstOrDefault();
        return !string.IsNullOrWhiteSpace(raw) && long.TryParse(raw.Trim(), out long parsed) ? parsed : null;
    }
}
