using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Mcp;

internal sealed class BoardMcpAttachmentHandler
{
    private readonly TaskAttachmentService? _attachmentService;
    private readonly TaskBoardService? _boardService;

    public BoardMcpAttachmentHandler(
        TaskAttachmentService? attachmentService,
        TaskBoardService? boardService = null)
    {
        _attachmentService = attachmentService;
        _boardService = boardService;
    }

    public object HandleManageAttachments(JsonElement args, long? defaultTaskId = null)
    {
        string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
        return action switch
        {
            "list" => HandleList(args, defaultTaskId),
            "import_path" => HandleImportPath(args, defaultTaskId),
            "upload_base64" => HandleUploadBase64(args, defaultTaskId),
            "write_text" => HandleWriteText(args, defaultTaskId),
            "edit_text" => HandleEditText(args, defaultTaskId),
            "read_text" => HandleReadText(args, defaultTaskId),
            "read_content" => HandleReadContent(args, defaultTaskId),
            "delete" => HandleDelete(args, defaultTaskId),
            "open_folder" => HandleOpenFolder(args, defaultTaskId),
            _ => throw new ArgumentException($"不支持的附件与文档操作：{action}")
        };
    }

    private object HandleList(JsonElement args, long? defaultTaskId)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId", defaultTaskId);
        bool includeMessages = McpJsonArgReader.GetBool(args, "includeMessages") ?? true;

        IReadOnlyList<TaskAttachment> taskAttachments = _attachmentService?.GetTaskAttachments(taskId) ?? [];
        IReadOnlyDictionary<long, List<TaskAttachment>> messageAttachments = includeMessages && _attachmentService is not null
            ? _attachmentService.GetMessageAttachmentsGroupedByMessageId(taskId)
            : new Dictionary<long, List<TaskAttachment>>();

        string? storageDirPath = _boardService?.Storage.GetTaskStorageDir(taskId, createIfMissing: false);
        IReadOnlyList<TaskStorageFileInfo> workspaceFiles = _boardService?.Storage.ListTaskFiles(taskId) ?? [];

        return new
        {
            taskId,
            storageDirPath,
            workspaceFiles,
            attachments = taskAttachments,
            messageAttachments
        };
    }

    private object HandleImportPath(JsonElement args, long? defaultTaskId)
    {
        TaskAttachmentService service = RequireAttachmentService();
        string localPath = McpJsonArgReader.RequireString(args, "localPath");
        long? messageId = McpJsonArgReader.GetLong(args, "messageId");
        long? taskId = McpJsonArgReader.GetLong(args, "taskId") ?? (messageId.HasValue ? null : NormalizeDefaultTaskId(defaultTaskId));
        string? caption = McpJsonArgReader.GetString(args, "caption");
        string? relativePath = McpJsonArgReader.GetString(args, "relativePath");
        bool overwrite = McpJsonArgReader.GetBool(args, "overwrite") ?? false;

        TaskAttachment created = service.ImportFromLocalPath(localPath, taskId, messageId, caption, relativePath, overwrite);
        return new
        {
            attachment = created,
            relativePath = created.RelativePath,
            message = $"已导入附件 {created.FileName}（{created.Id}），工单相对路径：{created.RelativePath ?? "-"}，本地路径：{created.StoragePath}"
        };
    }

    private object HandleUploadBase64(JsonElement args, long? defaultTaskId)
    {
        TaskAttachmentService service = RequireAttachmentService();
        string fileName = McpJsonArgReader.RequireString(args, "fileName");
        string contentBase64 = McpJsonArgReader.RequireString(args, "contentBase64");
        string? mimeType = McpJsonArgReader.GetString(args, "mimeType");
        long? messageId = McpJsonArgReader.GetLong(args, "messageId");
        long? taskId = McpJsonArgReader.GetLong(args, "taskId") ?? (messageId.HasValue ? null : NormalizeDefaultTaskId(defaultTaskId));
        string? caption = McpJsonArgReader.GetString(args, "caption");
        string? relativePath = McpJsonArgReader.GetString(args, "relativePath");
        bool overwrite = McpJsonArgReader.GetBool(args, "overwrite") ?? false;

        TaskAttachment created = service.UploadFromBase64(fileName, mimeType, contentBase64, taskId, messageId, caption, relativePath, overwrite);
        return new
        {
            attachment = created,
            relativePath = created.RelativePath
        };
    }

    private object HandleWriteText(JsonElement args, long? defaultTaskId)
    {
        TaskBoardService board = RequireBoardService();
        long taskId = McpJsonArgReader.RequireLong(args, "taskId", defaultTaskId);
        string relativePath = McpJsonArgReader.RequireString(args, "relativePath");
        string content = McpJsonArgReader.GetString(args, "content") ?? string.Empty;
        string? caption = McpJsonArgReader.GetString(args, "caption");
        bool markAsPlan = McpJsonArgReader.GetBool(args, "markAsPlan") ?? false;
        bool markAsWalkthrough = McpJsonArgReader.GetBool(args, "markAsWalkthrough") ?? false;

        TaskStorageFileInfo saved = board.Storage.WriteTextDocument(taskId, relativePath, content, caption);
        if (markAsPlan || markAsWalkthrough)
        {
            board.SetTaskDocumentRole(taskId, saved.RelativePath, markAsPlan, markAsWalkthrough);
            saved = board.Storage.ListTaskFiles(taskId).FirstOrDefault(f =>
                string.Equals(f.RelativePath, saved.RelativePath, StringComparison.OrdinalIgnoreCase)) ?? saved;
        }

        return new
        {
            taskId,
            file = saved,
            markedAsPlan = markAsPlan,
            markedAsWalkthrough = markAsWalkthrough,
            message = $"已写入工单 #{taskId} 文档：{saved.RelativePath}（{saved.SizeBytes} 字节）"
        };
    }

    private object HandleEditText(JsonElement args, long? defaultTaskId)
    {
        TaskBoardService board = RequireBoardService();
        long taskId = McpJsonArgReader.RequireLong(args, "taskId", defaultTaskId);
        string relativePath = McpJsonArgReader.RequireString(args, "relativePath");
        string? oldText = McpJsonArgReader.GetString(args, "oldText");
        string? newText = McpJsonArgReader.GetString(args, "newText");
        bool replaceAll = McpJsonArgReader.GetBool(args, "replaceAll") ?? false;
        string? appendText = McpJsonArgReader.GetString(args, "appendText");
        string? caption = McpJsonArgReader.GetString(args, "caption");

        (TaskStorageFileInfo saved, int replacedCount) = board.Storage.EditTextDocument(
            taskId,
            relativePath,
            oldText,
            newText,
            replaceAll,
            appendText,
            caption);

        return new
        {
            taskId,
            file = saved,
            replacedCount,
            message = $"已更新工单 #{taskId} 文档：{saved.RelativePath}（替换 {replacedCount} 处）"
        };
    }

    private object HandleReadText(JsonElement args, long? defaultTaskId)
    {
        string? relativePath = McpJsonArgReader.GetString(args, "relativePath");
        string? attachmentId = McpJsonArgReader.GetString(args, "attachmentId");
        long? taskId = McpJsonArgReader.GetLong(args, "taskId")
            ?? (!string.IsNullOrWhiteSpace(relativePath) ? NormalizeDefaultTaskId(defaultTaskId) : null);
        int? startLine = McpJsonArgReader.GetInt(args, "startLine");
        int? endLine = McpJsonArgReader.GetInt(args, "endLine");

        if (taskId.HasValue && !string.IsNullOrWhiteSpace(relativePath))
        {
            TaskBoardService board = RequireBoardService();
            (TaskStorageFileInfo info, string content, int totalLines, int returnedStart, int returnedEnd) =
                board.Storage.ReadTextDocument(taskId.Value, relativePath, startLine, endLine);
            return new
            {
                taskId = taskId.Value,
                file = info,
                content,
                totalLines,
                startLine = returnedStart,
                endLine = returnedEnd
            };
        }

        if (!string.IsNullOrWhiteSpace(attachmentId))
        {
            TaskAttachmentService service = RequireAttachmentService();
            (TaskAttachment meta, byte[] bytes) = service.ReadAttachmentBytes(attachmentId);
            if (bytes.LongLength > AttachmentConsts.MAX_TEXT_DOCUMENT_SIZE_BYTES)
            {
                long maxMb = AttachmentConsts.MAX_TEXT_DOCUMENT_SIZE_BYTES / (1024 * 1024);
                throw new InvalidOperationException($"附件 {meta.FileName} 超过文本读取上限（{maxMb} MB），请直接读取本地路径：{meta.StoragePath}");
            }

            string text = System.Text.Encoding.UTF8.GetString(bytes);
            if (text.Length > 0 && text[0] == '\uFEFF')
            {
                text = text[1..];
            }

            string[] lines = text.Replace("\r\n", "\n", StringComparison.Ordinal).Split('\n');
            int totalLines = lines.Length;
            int s = Math.Clamp(startLine ?? 1, 1, Math.Max(1, totalLines));
            int e = Math.Clamp(endLine ?? totalLines, s, Math.Max(1, totalLines));
            string sliced = startLine.HasValue || endLine.HasValue
                ? string.Join('\n', lines.Skip(s - 1).Take(e - s + 1))
                : text;

            return new
            {
                attachment = meta,
                content = sliced,
                totalLines,
                startLine = s,
                endLine = e
            };
        }

        throw new ArgumentException("read_text 必须提供 taskId + relativePath 或 attachmentId。");
    }

    private object HandleReadContent(JsonElement args, long? defaultTaskId)
    {
        string? relativePath = McpJsonArgReader.GetString(args, "relativePath");
        string? attachmentId = McpJsonArgReader.GetString(args, "attachmentId");
        long? taskId = McpJsonArgReader.GetLong(args, "taskId")
            ?? (!string.IsNullOrWhiteSpace(relativePath) ? NormalizeDefaultTaskId(defaultTaskId) : null);

        if (taskId.HasValue && !string.IsNullOrWhiteSpace(relativePath))
        {
            TaskBoardService board = RequireBoardService();
            (TaskStorageFileInfo meta, byte[] bytes) = board.Storage.ReadFileBytes(taskId.Value, relativePath);
            if (bytes.LongLength > AttachmentConsts.MAX_INLINE_MCP_CONTENT_BYTES)
            {
                long maxMb = AttachmentConsts.MAX_INLINE_MCP_CONTENT_BYTES / (1024 * 1024);
                throw new InvalidOperationException($"文件 {meta.RelativePath} 超过 MCP 内联传输上限（{maxMb} MB），请直接打开本地路径：{meta.StoragePath}");
            }

            return new
            {
                file = meta,
                dataBase64 = Convert.ToBase64String(bytes)
            };
        }

        TaskAttachmentService service = RequireAttachmentService();
        string resolvedId = !string.IsNullOrWhiteSpace(attachmentId)
            ? attachmentId
            : throw new ArgumentException("read_content 必须提供 attachmentId 或 taskId + relativePath。");

        (TaskAttachment attMeta, byte[] attBytes) = service.ReadAttachmentBytes(resolvedId);
        if (attBytes.LongLength > AttachmentConsts.MAX_INLINE_MCP_CONTENT_BYTES)
        {
            long maxMb = AttachmentConsts.MAX_INLINE_MCP_CONTENT_BYTES / (1024 * 1024);
            throw new InvalidOperationException($"附件 {attMeta.FileName} 超过 MCP 内联传输上限（{maxMb} MB），请直接打开本地路径：{attMeta.StoragePath}");
        }

        return new
        {
            attachment = attMeta,
            dataBase64 = Convert.ToBase64String(attBytes)
        };
    }

    private object HandleDelete(JsonElement args, long? defaultTaskId)
    {
        string? relativePath = McpJsonArgReader.GetString(args, "relativePath");
        string? attachmentId = McpJsonArgReader.GetString(args, "attachmentId");
        long? taskId = McpJsonArgReader.GetLong(args, "taskId")
            ?? (!string.IsNullOrWhiteSpace(relativePath) ? NormalizeDefaultTaskId(defaultTaskId) : null);

        if (taskId.HasValue && !string.IsNullOrWhiteSpace(relativePath))
        {
            TaskBoardService board = RequireBoardService();
            bool deletedFile = board.Storage.DeleteFile(taskId.Value, relativePath);
            if (!deletedFile)
            {
                throw new KeyNotFoundException($"工单 #{taskId.Value} 存储空间中找不到文件：{relativePath}");
            }
            return new { taskId = taskId.Value, relativePath, deleted = true };
        }

        TaskAttachmentService service = RequireAttachmentService();
        string resolvedId = !string.IsNullOrWhiteSpace(attachmentId)
            ? attachmentId
            : throw new ArgumentException("delete 必须提供 attachmentId 或 taskId + relativePath。");

        bool deleted = service.DeleteAttachment(resolvedId);
        if (!deleted)
        {
            throw new KeyNotFoundException($"找不到附件：{resolvedId}");
        }
        return new { attachmentId = resolvedId, deleted = true };
    }

    private object HandleOpenFolder(JsonElement args, long? defaultTaskId)
    {
        TaskBoardService board = RequireBoardService();
        long taskId = McpJsonArgReader.RequireLong(args, "taskId", defaultTaskId);
        _ = board.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        string storageDir = board.Storage.GetTaskStorageDir(taskId, createIfMissing: true);
        string openedPath = LocalFolderOpener.OpenDirectory(storageDir);
        return new
        {
            taskId,
            storageDirPath = storageDir,
            opened = true,
            message = $"已在文件管理器中打开工单 #{taskId} 文件空间：{openedPath}"
        };
    }

    private static long? NormalizeDefaultTaskId(long? defaultTaskId)
    {
        return defaultTaskId.HasValue && defaultTaskId.Value > 0 ? defaultTaskId.Value : null;
    }

    private TaskAttachmentService RequireAttachmentService()
    {
        return _attachmentService ?? throw new InvalidOperationException("附件服务未启用。");
    }

    private TaskBoardService RequireBoardService()
    {
        return _boardService ?? throw new InvalidOperationException("工单存储服务未启用。");
    }
}
