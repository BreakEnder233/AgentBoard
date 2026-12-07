using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Mcp;

internal sealed class BoardMcpAttachmentHandler
{
    private readonly TaskAttachmentService? _attachmentService;

    public BoardMcpAttachmentHandler(TaskAttachmentService? attachmentService)
    {
        _attachmentService = attachmentService;
    }

    public object HandleManageAttachments(JsonElement args)
    {
        TaskAttachmentService service = _attachmentService
            ?? throw new InvalidOperationException("附件服务未启用。");

        string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
        return action switch
        {
            "list" => HandleList(service, args),
            "import_path" => HandleImportPath(service, args),
            "upload_base64" => HandleUploadBase64(service, args),
            "read_content" => HandleReadContent(service, args),
            "delete" => HandleDelete(service, args),
            _ => throw new ArgumentException($"不支持的附件操作：{action}")
        };
    }

    private static object HandleList(TaskAttachmentService service, JsonElement args)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        bool includeMessages = McpJsonArgReader.GetBool(args, "includeMessages") ?? true;
        IReadOnlyList<TaskAttachment> taskAttachments = service.GetTaskAttachments(taskId);
        IReadOnlyDictionary<long, List<TaskAttachment>> messageAttachments = includeMessages
            ? service.GetMessageAttachmentsGroupedByMessageId(taskId)
            : new Dictionary<long, List<TaskAttachment>>();

        return new
        {
            taskId,
            attachments = taskAttachments,
            messageAttachments
        };
    }

    private static object HandleImportPath(TaskAttachmentService service, JsonElement args)
    {
        string localPath = McpJsonArgReader.RequireString(args, "localPath");
        long? taskId = McpJsonArgReader.GetLong(args, "taskId");
        long? messageId = McpJsonArgReader.GetLong(args, "messageId");
        string? caption = McpJsonArgReader.GetString(args, "caption");

        TaskAttachment created = service.ImportFromLocalPath(localPath, taskId, messageId, caption);
        return new
        {
            attachment = created,
            message = $"已导入附件 {created.FileName}（{created.Id}），本地路径：{created.StoragePath}"
        };
    }

    private static object HandleUploadBase64(TaskAttachmentService service, JsonElement args)
    {
        string fileName = McpJsonArgReader.RequireString(args, "fileName");
        string contentBase64 = McpJsonArgReader.RequireString(args, "contentBase64");
        string? mimeType = McpJsonArgReader.GetString(args, "mimeType");
        long? taskId = McpJsonArgReader.GetLong(args, "taskId");
        long? messageId = McpJsonArgReader.GetLong(args, "messageId");
        string? caption = McpJsonArgReader.GetString(args, "caption");

        TaskAttachment created = service.UploadFromBase64(fileName, mimeType, contentBase64, taskId, messageId, caption);
        return new
        {
            attachment = created
        };
    }

    private static object HandleReadContent(TaskAttachmentService service, JsonElement args)
    {
        string attachmentId = McpJsonArgReader.RequireString(args, "attachmentId");
        (TaskAttachment meta, byte[] bytes) = service.ReadAttachmentBytes(attachmentId);
        if (bytes.LongLength > AttachmentConsts.MAX_INLINE_MCP_CONTENT_BYTES)
        {
            long maxMb = AttachmentConsts.MAX_INLINE_MCP_CONTENT_BYTES / (1024 * 1024);
            throw new InvalidOperationException($"附件 {meta.FileName} 超过 MCP 内联传输上限（{maxMb} MB），请直接打开本地路径：{meta.StoragePath}");
        }

        return new
        {
            attachment = meta,
            dataBase64 = Convert.ToBase64String(bytes)
        };
    }

    private static object HandleDelete(TaskAttachmentService service, JsonElement args)
    {
        string attachmentId = McpJsonArgReader.RequireString(args, "attachmentId");
        bool deleted = service.DeleteAttachment(attachmentId);
        if (!deleted)
        {
            throw new KeyNotFoundException($"找不到附件：{attachmentId}");
        }
        return new { attachmentId, deleted = true };
    }
}
