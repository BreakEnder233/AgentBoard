using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

public static class AttachmentApiEndpoints
{
    public static void MapAttachmentApi(this WebApplication app)
    {
        app.MapGet("/api/tasks/{taskId:long}/attachments", (
            long taskId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                var (ctx, routing) = RepoRequestResolver.ResolveWithFiveTierRouting(httpContext, repoManager);
                if (routing.HasError)
                {
                    return Results.Conflict(routing.ErrorPayload ?? new { code = routing.ErrorCode, error = routing.ErrorMessage });
                }

                ctx ??= repoManager.ResolveRequiredContext(routing.RepoSelector);
                return Results.Ok(ctx.AttachmentService.GetTaskAttachments(taskId));
            }));

        app.MapPost("/api/attachments", async (
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                var (ctx, routing) = RepoRequestResolver.ResolveWithFiveTierRouting(
                    httpContext,
                    repoManager,
                    requireRegisteredWorkspaceCwd: true);
                if (routing.HasError)
                {
                    return Results.Conflict(routing.ErrorPayload ?? new { code = routing.ErrorCode, error = routing.ErrorMessage });
                }

                ctx ??= repoManager.ResolveRequiredContext(routing.RepoSelector);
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
                    string? relativePath = form["relativePath"].FirstOrDefault();
                    bool overwrite = string.Equals(form["overwrite"].FirstOrDefault(), "true", StringComparison.OrdinalIgnoreCase);

                    await using MemoryStream ms = new();
                    await file.CopyToAsync(ms, cancellationToken).ConfigureAwait(false);
                    TaskAttachment created = ctx.AttachmentService.UploadFromBytes(
                        file.FileName,
                        file.ContentType,
                        ms.ToArray(),
                        taskId,
                        messageId,
                        caption,
                        sourcePath: null,
                        relativePath: relativePath,
                        overwrite: overwrite);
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

                TaskAttachment uploaded = ctx.AttachmentService.UploadFromBase64(
                    payload.FileName,
                    payload.MimeType,
                    payload.ContentBase64,
                    payload.TaskId,
                    payload.MessageId,
                    payload.Caption,
                    payload.RelativePath,
                    payload.Overwrite);
                return Results.Created(uploaded.DownloadUrl, uploaded);
            }).ConfigureAwait(false));

        app.MapPost("/api/attachments/from-path", (
            ImportAttachmentPathApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                var (ctx, routing) = RepoRequestResolver.ResolveWithFiveTierRouting(
                    httpContext,
                    repoManager,
                    requireRegisteredWorkspaceCwd: true);
                if (routing.HasError)
                {
                    return Results.Conflict(routing.ErrorPayload ?? new { code = routing.ErrorCode, error = routing.ErrorMessage });
                }

                ctx ??= repoManager.ResolveRequiredContext(routing.RepoSelector);
                TaskAttachment created = ctx.AttachmentService.ImportFromLocalPath(
                    request.LocalPath,
                    request.TaskId,
                    request.MessageId,
                    request.Caption,
                    request.RelativePath,
                    request.Overwrite);
                return Results.Created(created.DownloadUrl, created);
            }));

        app.MapGet("/api/attachments/{attachmentId}", (
            string attachmentId,
            bool? download,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                var (ctx, routing) = RepoRequestResolver.ResolveWithFiveTierRouting(httpContext, repoManager);
                if (routing.HasError)
                {
                    return Results.Conflict(routing.ErrorPayload ?? new { code = routing.ErrorCode, error = routing.ErrorMessage });
                }

                ctx ??= repoManager.ResolveRequiredContext(routing.RepoSelector);
                (TaskAttachment meta, byte[] bytes) = ctx.AttachmentService.ReadAttachmentBytes(attachmentId);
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
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                var (ctx, routing) = RepoRequestResolver.ResolveWithFiveTierRouting(
                    httpContext,
                    repoManager,
                    requireRegisteredWorkspaceCwd: true);
                if (routing.HasError)
                {
                    return Results.Conflict(routing.ErrorPayload ?? new { code = routing.ErrorCode, error = routing.ErrorMessage });
                }

                ctx ??= repoManager.ResolveRequiredContext(routing.RepoSelector);
                bool deleted = ctx.AttachmentService.DeleteAttachment(attachmentId);
                if (!deleted)
                {
                    return Results.NotFound(new { error = $"找不到附件：{attachmentId}" });
                }
                return Results.Ok(new { id = attachmentId, deleted = true });
            }));

        app.MapGet("/api/tasks/{taskId:long}/files", (
            long taskId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(new
                {
                    taskId,
                    storageDirPath = ctx.StorageService.GetTaskStorageDir(taskId, createIfMissing: false),
                    files = ctx.StorageService.ListTaskFiles(taskId)
                });
            }));

        app.MapPost("/api/tasks/{taskId:long}/files/open-folder", (
            long taskId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskDetailSnapshot detail = ctx.BoardService.GetTaskDetail(taskId)
                    ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                _ = detail;
                string storageDir = ctx.StorageService.GetTaskStorageDir(taskId, createIfMissing: true);
                string openedPath = LocalFolderOpener.OpenDirectory(storageDir);
                return Results.Ok(new
                {
                    taskId,
                    storageDirPath = storageDir,
                    opened = true,
                    message = $"已在文件管理器中打开工单 #{taskId} 文件空间：{openedPath}"
                });
            }));

        app.MapGet("/api/tasks/{taskId:long}/files/{**relativePath}", (
            long taskId,
            string relativePath,
            bool? download,
            bool? asText,
            int? startLine,
            int? endLine,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                string decodedPath = DecodeCatchAllRelativePath(relativePath);
                if (asText == true)
                {
                    (TaskStorageFileInfo info, string content, int totalLines, int returnedStart, int returnedEnd) =
                        ctx.StorageService.ReadTextDocument(taskId, decodedPath, startLine, endLine);
                    return Results.Ok(new
                    {
                        file = info,
                        content,
                        totalLines,
                        startLine = returnedStart,
                        endLine = returnedEnd
                    });
                }

                (TaskStorageFileInfo meta, byte[] bytes) = ctx.StorageService.ReadFileBytes(taskId, decodedPath);
                httpContext.Response.Headers["X-Content-Type-Options"] = "nosniff";
                httpContext.Response.Headers["Cache-Control"] = "private, max-age=300";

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

        app.MapPut("/api/tasks/{taskId:long}/files/{**relativePath}", async (
            long taskId,
            string relativePath,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                string decodedPath = DecodeCatchAllRelativePath(relativePath);
                if (httpContext.Request.HasFormContentType)
                {
                    IFormCollection form = await httpContext.Request.ReadFormAsync(cancellationToken).ConfigureAwait(false);
                    IFormFile? file = form.Files.GetFile("file") ?? form.Files.FirstOrDefault();
                    if (file is null || file.Length <= 0)
                    {
                        return Results.BadRequest(new { error = "未收到有效的上传文件。" });
                    }
                    string? caption = form["caption"].FirstOrDefault();
                    await using MemoryStream ms = new();
                    await file.CopyToAsync(ms, cancellationToken).ConfigureAwait(false);
                    TaskStorageFileInfo savedBin = ctx.StorageService.WriteBinaryFile(
                        taskId, decodedPath, ms.ToArray(), file.ContentType, caption, sourcePath: null, overwrite: true);
                    return Results.Ok(new { file = savedBin });
                }

                WriteTaskFileApiRequest? payload = await JsonSerializer.DeserializeAsync<WriteTaskFileApiRequest>(
                    httpContext.Request.Body,
                    new JsonSerializerOptions { PropertyNameCaseInsensitive = true },
                    cancellationToken).ConfigureAwait(false);
                if (payload is null)
                {
                    return Results.BadRequest(new { error = "文件写入请求体不能为空。" });
                }

                TaskStorageFileInfo saved = ctx.StorageService.WriteTextDocument(
                    taskId,
                    decodedPath,
                    payload.Content,
                    payload.Caption);

                if (payload.MarkAsPlan || payload.MarkAsWalkthrough)
                {
                    ctx.BoardService.SetTaskDocumentRole(taskId, saved.RelativePath, payload.MarkAsPlan, payload.MarkAsWalkthrough);
                }

                return Results.Ok(new { file = saved });
            }).ConfigureAwait(false));

        app.MapDelete("/api/tasks/{taskId:long}/files/{**relativePath}", (
            long taskId,
            string relativePath,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                string decodedPath = DecodeCatchAllRelativePath(relativePath);
                bool deleted = ctx.StorageService.DeleteFile(taskId, decodedPath);
                if (!deleted)
                {
                    return Results.NotFound(new { error = $"工单 #{taskId} 存储空间中找不到文件：{decodedPath}" });
                }
                return Results.Ok(new { taskId, relativePath = decodedPath, deleted = true });
            }));
    }

    private static string DecodeCatchAllRelativePath(string rawCatchAll)
    {
        if (string.IsNullOrWhiteSpace(rawCatchAll))
        {
            return string.Empty;
        }
        return string.Join('/', rawCatchAll.Split('/').Select(Uri.UnescapeDataString));
    }

    private static long? TryParseNullableLong(Microsoft.Extensions.Primitives.StringValues values)
    {
        string? raw = values.FirstOrDefault();
        return !string.IsNullOrWhiteSpace(raw) && long.TryParse(raw.Trim(), out long parsed) ? parsed : null;
    }
}
