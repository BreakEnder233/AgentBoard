using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

/// <summary>
/// 管理每个工单专属的持久化存储空间（task-storage/task-{id}）。
/// 支持相对路径文档、图片与引用文件的读写、局部编辑、自动发现与归档后只读保留。
/// </summary>
public sealed class TaskStorageService
{
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);

    private readonly ITaskRepository _taskRepository;
    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier;
    private readonly TaskAttachmentService? _attachmentService;

    public TaskStorageService(
        ITaskRepository taskRepository,
        BoardProjectConfig config,
        BoardChangeNotifier notifier,
        TaskAttachmentService? attachmentService = null)
    {
        _taskRepository = taskRepository;
        _config = config;
        _notifier = notifier;
        _attachmentService = attachmentService;
    }

    public string GetTaskStorageDir(long taskId, bool createIfMissing = true)
    {
        if (createIfMissing)
        {
            return _config.ResolveTaskStoragePath(taskId).Replace('\\', '/');
        }

        if (taskId <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(taskId), "工单编号必须大于 0。");
        }

        string fullDir = Path.GetFullPath(Path.Combine(
            _config.ResolveTaskStorageRootPath(),
            $"{AttachmentConsts.TASK_STORAGE_FOLDER_PREFIX}{taskId}"));
        return fullDir.Replace('\\', '/');
    }

    public string NormalizeRelativePath(string relativePath)
    {
        return TaskAttachmentService.NormalizeRelativePath(relativePath);
    }

    /// <summary>
    /// 将相对路径或指向工单存储空间内部的绝对路径统一规范为工单相对路径。
    /// 若路径指向工单存储空间之外，返回 null。
    /// </summary>
    public string? TryNormalizeTaskStoragePath(long taskId, string? rawPath)
    {
        if (string.IsNullOrWhiteSpace(rawPath))
        {
            return null;
        }

        string trimmed = rawPath.Trim().Trim('"');
        string taskDir = Path.GetFullPath(GetTaskStorageDir(taskId, createIfMissing: false));
        string taskDirPrefix = taskDir.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            + Path.DirectorySeparatorChar;

        if (Path.IsPathRooted(trimmed))
        {
            string full = Path.GetFullPath(trimmed);
            if (!full.StartsWith(taskDirPrefix, StringComparison.OrdinalIgnoreCase))
            {
                return null;
            }

            string rel = Path.GetRelativePath(taskDir, full);
            return NormalizeRelativePath(rel);
        }

        try
        {
            string normalized = NormalizeRelativePath(trimmed);
            _ = TaskAttachmentService.ResolvePathWithinTaskDir(taskDir, normalized);
            return normalized;
        }
        catch
        {
            return null;
        }
    }

    public static string BuildTaskFileUrl(long taskId, string normalizedRelativePath)
    {
        string encodedPath = string.Join(
            '/',
            normalizedRelativePath.Split('/').Select(Uri.EscapeDataString));
        return $"/api/tasks/{taskId}/files/{encodedPath}";
    }

    public IReadOnlyList<TaskStorageFileInfo> ListTaskFiles(long taskId, TaskItem? taskOverride = null)
    {
        TaskItem task = taskOverride ?? _taskRepository.GetTask(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        string taskDir = Path.GetFullPath(GetTaskStorageDir(taskId, createIfMissing: false));
        Dictionary<string, TaskAttachment> attachmentByRelPath = new(StringComparer.OrdinalIgnoreCase);
        if (_attachmentService is not null)
        {
            foreach (TaskAttachment att in _attachmentService.GetTaskAttachments(taskId))
            {
                if (!string.IsNullOrWhiteSpace(att.RelativePath))
                {
                    attachmentByRelPath[att.RelativePath] = att;
                }
            }
        }

        string? walkthroughRel = TryNormalizeTaskStoragePath(taskId, task.WalkthroughDocPath);
        string? planRel = TryNormalizeTaskStoragePath(taskId, task.PlanDocPath);

        List<TaskStorageFileInfo> files = [];
        if (Directory.Exists(taskDir))
        {
            CollectFilesRecursive(taskId, taskDir, taskDir, attachmentByRelPath, walkthroughRel, planRel, files);
        }

        return files
            .OrderBy(item => GetRoleSortWeight(item.Role))
            .ThenBy(item => item.RelativePath, StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    public (TaskStorageFileInfo Info, byte[] Bytes) ReadFileBytes(long taskId, string relativePath)
    {
        TaskItem task = _taskRepository.GetTask(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        string normalized = NormalizeRelativePath(relativePath);
        string taskDir = Path.GetFullPath(GetTaskStorageDir(taskId, createIfMissing: false));
        string fullPath = TaskAttachmentService.ResolvePathWithinTaskDir(taskDir, normalized);
        if (!File.Exists(fullPath))
        {
            throw new FileNotFoundException($"工单 #{taskId} 存储空间中找不到文件：{normalized}", normalized);
        }

        byte[] bytes = File.ReadAllBytes(fullPath);
        TaskStorageFileInfo info = BuildFileInfo(taskId, task, normalized, new FileInfo(fullPath), attachmentByRelPath: null);
        return (info, bytes);
    }

    public (TaskStorageFileInfo Info, string Content, int TotalLines, int StartLine, int EndLine) ReadTextDocument(
        long taskId,
        string relativePath,
        int? startLine = null,
        int? endLine = null)
    {
        (TaskStorageFileInfo info, byte[] bytes) = ReadFileBytes(taskId, relativePath);
        if (bytes.LongLength > AttachmentConsts.MAX_TEXT_DOCUMENT_SIZE_BYTES)
        {
            long maxMb = AttachmentConsts.MAX_TEXT_DOCUMENT_SIZE_BYTES / (1024 * 1024);
            throw new InvalidOperationException($"文件 {info.RelativePath} 超过文本在线读取上限（{maxMb} MB），请直接打开本地路径：{info.StoragePath}");
        }

        string fullText = Encoding.UTF8.GetString(bytes);
        if (fullText.Length > 0 && fullText[0] == '\uFEFF')
        {
            fullText = fullText[1..];
        }

        string[] lines = fullText.Replace("\r\n", "\n", StringComparison.Ordinal).Split('\n');
        int totalLines = lines.Length;
        if (!startLine.HasValue && !endLine.HasValue)
        {
            return (info, fullText, totalLines, 1, totalLines);
        }

        int s = Math.Clamp(startLine ?? 1, 1, Math.Max(1, totalLines));
        int e = Math.Clamp(endLine ?? totalLines, s, Math.Max(1, totalLines));
        string sliced = string.Join('\n', lines.Skip(s - 1).Take(e - s + 1));
        return (info, sliced, totalLines, s, e);
    }

    public TaskStorageFileInfo WriteTextDocument(
        long taskId,
        string relativePath,
        string content,
        string? caption = null,
        long? expectedRevision = null,
        bool bumpTaskRevision = true)
    {
        TaskItem task = _taskRepository.GetTask(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        if (expectedRevision.HasValue)
        {
            _taskRepository.EnsureTaskRevision(taskId, expectedRevision.Value, $"write_text:{relativePath}");
        }
        if (content is null)
        {
            throw new ArgumentNullException(nameof(content), "文档内容不能为 null。");
        }

        byte[] bytes = Utf8NoBom.GetBytes(content);
        if (bytes.LongLength > AttachmentConsts.MAX_TEXT_DOCUMENT_SIZE_BYTES)
        {
            long maxMb = AttachmentConsts.MAX_TEXT_DOCUMENT_SIZE_BYTES / (1024 * 1024);
            throw new ArgumentException($"文本文件不能超过 {maxMb} MB。", nameof(content));
        }

        string normalized = NormalizeRelativePath(relativePath);
        string taskDir = _config.ResolveTaskStoragePath(taskId);
        string fullPath = TaskAttachmentService.ResolvePathWithinTaskDir(taskDir, normalized);

        // 可编辑文本文档（plan.md / walkthrough.md 等）始终写为独立可写文件，禁止与 data/blobs 硬链接，
        // 避免 Agent 直接用文件工具就地编辑时误写穿或触发只读权限拒绝。
        // 统一委托 TaskAttachmentService 完成文件落盘、CAS 锁、附件登记、异常回滚与旧 Blob 回收。
        TaskAttachment? savedAttachment = null;
        if (_attachmentService is not null)
        {
            savedAttachment = _attachmentService.WriteAndUpsertTaskFile(
                taskId,
                normalized,
                fullPath,
                bytes,
                allowHardLink: false,
                mimeType: null,
                caption: caption);
        }
        else
        {
            string? parentDir = Path.GetDirectoryName(fullPath);
            if (!string.IsNullOrWhiteSpace(parentDir))
            {
                Directory.CreateDirectory(parentDir);
            }
            ContentAddressedBlobStore.ClearReadOnlyAndDelete(fullPath);
            File.WriteAllBytes(fullPath, bytes);
        }

        if (bumpTaskRevision)
        {
            _taskRepository.BumpTaskRevision(taskId, expectedRevision, $"write_text:{normalized}");
        }

        _notifier.NotifyChanged($"task_storage:{taskId}", _config.RepositoryId);
        return BuildWrittenFileInfo(taskId, task, normalized, fullPath, bytes.LongLength, savedAttachment);
    }

    internal string StageTempTextFile(long taskId, byte[] bytes)
    {
        if (bytes.LongLength > AttachmentConsts.MAX_TEXT_DOCUMENT_SIZE_BYTES)
        {
            long maxMb = AttachmentConsts.MAX_TEXT_DOCUMENT_SIZE_BYTES / (1024 * 1024);
            throw new ArgumentException($"文本文件不能超过 {maxMb} MB。", nameof(bytes));
        }

        string taskDir = _config.ResolveTaskStoragePath(taskId);
        string tempName = $".staged-{Guid.NewGuid():N}.tmp";
        string tempFullPath = TaskAttachmentService.ResolvePathWithinTaskDir(taskDir, tempName);
        File.WriteAllBytes(tempFullPath, bytes);
        return tempFullPath;
    }

    internal TaskStorageFileInfo CommitStagedTextDocument(
        long taskId,
        string tempFullPath,
        string relativePath,
        byte[] bytes,
        string? caption = null)
    {
        TaskItem task = _taskRepository.GetTask(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        string normalized = NormalizeRelativePath(relativePath);
        string taskDir = _config.ResolveTaskStoragePath(taskId);
        string fullPath = TaskAttachmentService.ResolvePathWithinTaskDir(taskDir, normalized);

        TaskAttachment? savedAttachment = null;
        if (_attachmentService is not null)
        {
            savedAttachment = _attachmentService.CommitPromotedTaskFile(
                taskId,
                normalized,
                tempFullPath,
                fullPath,
                bytes,
                mimeType: null,
                caption: caption);
        }
        else
        {
            string? parentDir = Path.GetDirectoryName(fullPath);
            if (!string.IsNullOrWhiteSpace(parentDir))
            {
                Directory.CreateDirectory(parentDir);
            }
            if (File.Exists(fullPath))
            {
                FileAttributes attrs = File.GetAttributes(fullPath);
                if ((attrs & FileAttributes.ReadOnly) != 0)
                {
                    File.SetAttributes(fullPath, attrs & ~FileAttributes.ReadOnly);
                }
            }
            File.Move(tempFullPath, fullPath, overwrite: true);
        }

        _notifier.NotifyChanged($"task_storage:{taskId}", _config.RepositoryId);
        return BuildWrittenFileInfo(taskId, task, normalized, fullPath, bytes.LongLength, savedAttachment);
    }

    public (TaskStorageFileInfo Info, int ReplacedCount) EditTextDocument(
        long taskId,
        string relativePath,
        string? oldText,
        string? newText,
        bool replaceAll = false,
        string? appendText = null,
        string? caption = null,
        long? expectedRevision = null,
        bool bumpTaskRevision = true)
    {
        if (expectedRevision.HasValue)
        {
            _taskRepository.EnsureTaskRevision(taskId, expectedRevision.Value, $"edit_text:{relativePath}");
        }

        (TaskStorageFileInfo existingInfo, string currentText, _, _, _) = ReadTextDocument(taskId, relativePath);
        string updated = currentText;
        int replacedCount = 0;

        bool hasReplace = !string.IsNullOrEmpty(oldText);
        bool hasAppend = !string.IsNullOrEmpty(appendText);
        if (!hasReplace && !hasAppend)
        {
            throw new ArgumentException("edit_text 至少需要提供 oldText 或 appendText 之一。");
        }

        if (hasReplace)
        {
            string target = oldText!;
            string replacement = newText ?? string.Empty;
            int occurrences = CountOccurrences(updated, target);
            if (occurrences == 0)
            {
                throw new InvalidOperationException($"在文件 {existingInfo.RelativePath} 中找不到要替换的文本片段，请先调用 read_text 确认最新内容。");
            }

            if (occurrences > 1 && !replaceAll)
            {
                throw new InvalidOperationException($"目标文本在 {existingInfo.RelativePath} 中出现了 {occurrences} 次；请提供更长的上下文，或设置 replaceAll=true。");
            }

            if (replaceAll)
            {
                updated = updated.Replace(target, replacement, StringComparison.Ordinal);
                replacedCount = occurrences;
            }
            else
            {
                int idx = updated.IndexOf(target, StringComparison.Ordinal);
                updated = string.Concat(updated.AsSpan(0, idx), replacement, updated.AsSpan(idx + target.Length));
                replacedCount = 1;
            }
        }

        if (hasAppend)
        {
            if (updated.Length > 0 && !updated.EndsWith('\n'))
            {
                updated += "\n";
            }
            updated += appendText;
        }

        TaskStorageFileInfo saved = WriteTextDocument(
            taskId,
            existingInfo.RelativePath,
            updated,
            caption,
            expectedRevision: expectedRevision,
            bumpTaskRevision: bumpTaskRevision);
        return (saved, replacedCount);
    }

    public TaskStorageFileInfo WriteBinaryFile(
        long taskId,
        string relativePath,
        byte[] data,
        string? mimeType = null,
        string? caption = null,
        string? sourcePath = null,
        bool overwrite = true,
        long? expectedRevision = null,
        bool bumpTaskRevision = true)
    {
        TaskItem task = _taskRepository.GetTask(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        if (expectedRevision.HasValue)
        {
            _taskRepository.EnsureTaskRevision(taskId, expectedRevision.Value, $"write_binary:{relativePath}");
        }
        if (data is null || data.Length == 0)
        {
            throw new ArgumentException("文件内容不能为空。", nameof(data));
        }

        if (data.LongLength > AttachmentConsts.MAX_ATTACHMENT_SIZE_BYTES)
        {
            long maxMb = AttachmentConsts.MAX_ATTACHMENT_SIZE_BYTES / (1024 * 1024);
            throw new ArgumentException($"单个文件不能超过 {maxMb} MB。", nameof(data));
        }

        string normalized = NormalizeRelativePath(relativePath);
        string taskDir = _config.ResolveTaskStoragePath(taskId);
        string fullPath = TaskAttachmentService.ResolvePathWithinTaskDir(taskDir, normalized);
        if (!overwrite && File.Exists(fullPath))
        {
            throw new InvalidOperationException($"工单 #{taskId} 存储空间已存在文件：{normalized}");
        }

        TaskAttachment? savedAttachment = null;
        if (_attachmentService is not null)
        {
            savedAttachment = _attachmentService.WriteAndUpsertTaskFile(
                taskId,
                normalized,
                fullPath,
                data,
                allowHardLink: true,
                mimeType: mimeType,
                caption: caption,
                sourcePath: sourcePath);
        }
        else
        {
            string? parentDir = Path.GetDirectoryName(fullPath);
            if (!string.IsNullOrWhiteSpace(parentDir))
            {
                Directory.CreateDirectory(parentDir);
            }
            ContentAddressedBlobStore.ClearReadOnlyAndDelete(fullPath);
            File.WriteAllBytes(fullPath, data);
        }

        if (bumpTaskRevision)
        {
            _taskRepository.BumpTaskRevision(taskId, expectedRevision, $"write_binary:{normalized}");
        }

        _notifier.NotifyChanged($"task_storage:{taskId}", _config.RepositoryId);
        return BuildWrittenFileInfo(taskId, task, normalized, fullPath, data.LongLength, savedAttachment);
    }

    public bool DeleteFile(
        long taskId,
        string relativePath,
        long? expectedRevision = null,
        bool bumpTaskRevision = true)
    {
        if (_taskRepository.GetTask(taskId) is null)
        {
            throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        }

        if (expectedRevision.HasValue)
        {
            _taskRepository.EnsureTaskRevision(taskId, expectedRevision.Value, $"delete_file:{relativePath}");
        }

        string normalized = NormalizeRelativePath(relativePath);
        string taskDir = Path.GetFullPath(GetTaskStorageDir(taskId, createIfMissing: false));
        string fullPath = TaskAttachmentService.ResolvePathWithinTaskDir(taskDir, normalized);
        bool existed = File.Exists(fullPath);
        if (existed)
        {
            ContentAddressedBlobStore.ClearReadOnlyAndDelete(fullPath);
            TryCleanupEmptyParentDirs(Path.GetDirectoryName(fullPath), taskDir);
        }

        bool deletedRecord = _attachmentService?.DeleteTaskAttachmentRecordByRelativePath(taskId, normalized, notify: false) ?? false;
        if (existed || deletedRecord)
        {
            if (bumpTaskRevision)
            {
                _taskRepository.BumpTaskRevision(taskId, expectedRevision, $"delete_file:{normalized}");
            }

            _notifier.NotifyChanged($"task_storage_deleted:{taskId}", _config.RepositoryId);
            return true;
        }

        return false;
    }

    /// <summary>
    /// 校验指定的工单文档在工单专属存储空间内真实存在且内容非空，返回规范化相对路径。
    /// </summary>
    public string ValidateExistingNonEmptyFile(long taskId, string? rawPath, string documentDisplayName)
    {
        string storageDir = GetTaskStorageDir(taskId, createIfMissing: true);
        if (string.IsNullOrWhiteSpace(rawPath))
        {
            throw new InvalidOperationException(
                $"工单 #{taskId} 缺少 {documentDisplayName}。请先将文档写入工单专属存储空间（目录：{storageDir}，推荐路径：{BoardCoreConsts.DEFAULT_WALKTHROUGH_FILE_NAME}），再提交关闭。");
        }

        string? normalized = TryNormalizeTaskStoragePath(taskId, rawPath);
        if (string.IsNullOrWhiteSpace(normalized))
        {
            throw new InvalidOperationException(
                $"工单 #{taskId} 的 {documentDisplayName} 路径“{rawPath}”必须位于工单专属存储空间内（目录：{storageDir}），不允许指向外部路径或越界路径。");
        }

        string fullPath = TaskAttachmentService.ResolvePathWithinTaskDir(storageDir, normalized);
        if (!File.Exists(fullPath))
        {
            throw new InvalidOperationException(
                $"工单 #{taskId} 指定的 {documentDisplayName} 文件不存在：{normalized}（目录：{storageDir}）。请先写入文档内容后再关闭工单。");
        }

        FileInfo fi = new(fullPath);
        if (fi.Length == 0)
        {
            throw new InvalidOperationException(
                $"工单 #{taskId} 的 {documentDisplayName} 文件为空：{normalized}。请填写完整的总结内容后再关闭工单。");
        }

        if (fi.Length <= AttachmentConsts.MAX_TEXT_DOCUMENT_SIZE_BYTES)
        {
            string text = File.ReadAllText(fullPath, Encoding.UTF8);
            if (string.IsNullOrWhiteSpace(text))
            {
                throw new InvalidOperationException(
                    $"工单 #{taskId} 的 {documentDisplayName} 文件仅包含空白字符：{normalized}。请填写实质内容后再关闭工单。");
            }
        }

        return normalized;
    }

    private void CollectFilesRecursive(
        long taskId,
        string rootDir,
        string currentDir,
        Dictionary<string, TaskAttachment> attachmentByRelPath,
        string? walkthroughRel,
        string? planRel,
        List<TaskStorageFileInfo> target)
    {
        bool isRootDir = string.Equals(
            Path.GetFullPath(currentDir).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar),
            Path.GetFullPath(rootDir).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar),
            StringComparison.OrdinalIgnoreCase);

        foreach (string filePath in Directory.EnumerateFiles(currentDir))
        {
            FileInfo fi = new(filePath);
            if (!string.IsNullOrEmpty(fi.LinkTarget))
            {
                continue;
            }
            if (fi.Name.Equals(".DS_Store", StringComparison.OrdinalIgnoreCase) ||
                fi.Name.Equals("Thumbs.db", StringComparison.OrdinalIgnoreCase) ||
                (fi.Name.StartsWith(".staged-", StringComparison.OrdinalIgnoreCase) &&
                 fi.Name.EndsWith(".tmp", StringComparison.OrdinalIgnoreCase)))
            {
                continue;
            }

            if (isRootDir && IsInternalDispatchRootFile(fi.Name))
            {
                continue;
            }

            string relPath = Path.GetRelativePath(rootDir, filePath).Replace('\\', '/');
            target.Add(BuildFileInfoWithRoles(taskId, relPath, fi, attachmentByRelPath, walkthroughRel, planRel));
        }

        foreach (string subDir in Directory.EnumerateDirectories(currentDir))
        {
            DirectoryInfo di = new(subDir);
            if (!string.IsNullOrEmpty(di.LinkTarget))
            {
                continue;
            }
            if (di.Name.Equals(BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME, StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }
            CollectFilesRecursive(taskId, rootDir, subDir, attachmentByRelPath, walkthroughRel, planRel, target);
        }
    }

    private static bool IsInternalDispatchRootFile(string fileName)
    {
        return fileName.Equals(BoardCoreConsts.DEFAULT_DISPATCH_CONTEXT_FILE_NAME, StringComparison.OrdinalIgnoreCase) ||
               (fileName.StartsWith("dispatch-prompt-", StringComparison.OrdinalIgnoreCase) &&
                fileName.EndsWith(".md", StringComparison.OrdinalIgnoreCase));
    }

    private TaskStorageFileInfo BuildWrittenFileInfo(
        long taskId,
        TaskItem task,
        string normalizedRelativePath,
        string fullPath,
        long sizeBytes,
        TaskAttachment? savedAttachment)
    {
        string fileName = Path.GetFileName(normalizedRelativePath);
        string mime = TaskAttachmentService.ResolveMimeType(fileName, savedAttachment?.MimeType);
        bool isImage = mime.StartsWith(AttachmentConsts.IMAGE_MIME_PREFIX, StringComparison.OrdinalIgnoreCase);
        bool isMarkdown =
            string.Equals(mime, "text/markdown", StringComparison.OrdinalIgnoreCase) ||
            fileName.EndsWith(".md", StringComparison.OrdinalIgnoreCase) ||
            fileName.EndsWith(".markdown", StringComparison.OrdinalIgnoreCase);
        bool isText =
            isMarkdown ||
            mime.StartsWith("text/", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(mime, "application/json", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(mime, "application/xml", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(mime, "application/yaml", StringComparison.OrdinalIgnoreCase);

        string? walkthroughRel = TryNormalizeTaskStoragePath(taskId, task.WalkthroughDocPath);
        string? planRel = TryNormalizeTaskStoragePath(taskId, task.PlanDocPath);
        string role = DetermineRole(normalizedRelativePath, walkthroughRel, planRel, isMarkdown, isImage, isText);
        return new TaskStorageFileInfo
        {
            TaskId = taskId,
            RelativePath = normalizedRelativePath,
            FileName = fileName,
            MimeType = mime,
            SizeBytes = sizeBytes,
            IsImage = isImage,
            IsMarkdown = isMarkdown,
            IsText = isText,
            StoragePath = fullPath.Replace('\\', '/'),
            FileUrl = BuildTaskFileUrl(taskId, normalizedRelativePath),
            UpdatedAtUtc = savedAttachment?.UpdatedAtUtc ?? DateTimeOffset.UtcNow,
            AttachmentId = savedAttachment?.Id,
            Caption = savedAttachment?.Caption,
            Role = role
        };
    }

    private TaskStorageFileInfo BuildFileInfo(
        long taskId,
        TaskItem task,
        string normalizedRelativePath,
        FileInfo fi,
        Dictionary<string, TaskAttachment>? attachmentByRelPath)
    {
        Dictionary<string, TaskAttachment> lookup = attachmentByRelPath ?? new Dictionary<string, TaskAttachment>(StringComparer.OrdinalIgnoreCase);
        if (attachmentByRelPath is null && _attachmentService is not null)
        {
            TaskAttachment? matched = _attachmentService.GetTaskAttachmentByRelativePath(taskId, normalizedRelativePath);
            if (matched is not null)
            {
                lookup[normalizedRelativePath] = matched;
            }
        }

        string? walkthroughRel = TryNormalizeTaskStoragePath(taskId, task.WalkthroughDocPath);
        string? planRel = TryNormalizeTaskStoragePath(taskId, task.PlanDocPath);
        return BuildFileInfoWithRoles(taskId, normalizedRelativePath, fi, lookup, walkthroughRel, planRel);
    }

    private static TaskStorageFileInfo BuildFileInfoWithRoles(
        long taskId,
        string normalizedRelativePath,
        FileInfo fi,
        Dictionary<string, TaskAttachment> attachmentByRelPath,
        string? walkthroughRel,
        string? planRel)
    {
        attachmentByRelPath.TryGetValue(normalizedRelativePath, out TaskAttachment? att);
        string fileName = fi.Name;
        string mime = TaskAttachmentService.ResolveMimeType(fileName, att?.MimeType);
        bool isImage = mime.StartsWith(AttachmentConsts.IMAGE_MIME_PREFIX, StringComparison.OrdinalIgnoreCase);
        bool isMarkdown =
            string.Equals(mime, "text/markdown", StringComparison.OrdinalIgnoreCase) ||
            fileName.EndsWith(".md", StringComparison.OrdinalIgnoreCase) ||
            fileName.EndsWith(".markdown", StringComparison.OrdinalIgnoreCase);
        bool isText =
            isMarkdown ||
            mime.StartsWith("text/", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(mime, "application/json", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(mime, "application/xml", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(mime, "application/yaml", StringComparison.OrdinalIgnoreCase);

        string role = DetermineRole(normalizedRelativePath, walkthroughRel, planRel, isMarkdown, isImage, isText);
        return new TaskStorageFileInfo
        {
            TaskId = taskId,
            RelativePath = normalizedRelativePath,
            FileName = fileName,
            MimeType = mime,
            SizeBytes = fi.Length,
            IsImage = isImage,
            IsMarkdown = isMarkdown,
            IsText = isText,
            StoragePath = fi.FullName.Replace('\\', '/'),
            FileUrl = BuildTaskFileUrl(taskId, normalizedRelativePath),
            UpdatedAtUtc = fi.LastWriteTimeUtc,
            AttachmentId = att?.Id,
            Caption = att?.Caption,
            Role = role
        };
    }

    private static string DetermineRole(
        string normalizedRelativePath,
        string? walkthroughRel,
        string? planRel,
        bool isMarkdown,
        bool isImage,
        bool isText)
    {
        if (!string.IsNullOrWhiteSpace(walkthroughRel) &&
            string.Equals(normalizedRelativePath, walkthroughRel, StringComparison.OrdinalIgnoreCase))
        {
            return "walkthrough";
        }

        if (!string.IsNullOrWhiteSpace(planRel) &&
            string.Equals(normalizedRelativePath, planRel, StringComparison.OrdinalIgnoreCase))
        {
            return "plan";
        }

        if (isMarkdown)
        {
            return "markdown";
        }

        if (isImage)
        {
            return "image";
        }

        if (isText)
        {
            return "text";
        }

        return "file";
    }

    private static int GetRoleSortWeight(string role) => role switch
    {
        "walkthrough" => 0,
        "plan" => 1,
        "markdown" => 2,
        "text" => 3,
        "image" => 4,
        _ => 5
    };

    private static int CountOccurrences(string source, string value)
    {
        int count = 0;
        int index = 0;
        while ((index = source.IndexOf(value, index, StringComparison.Ordinal)) >= 0)
        {
            count++;
            index += value.Length;
        }
        return count;
    }

    private static void TryCleanupEmptyParentDirs(string? dirPath, string stopRoot)
    {
        try
        {
            string normalizedStop = Path.GetFullPath(stopRoot).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
            string? current = dirPath;
            while (!string.IsNullOrWhiteSpace(current))
            {
                string normalizedCurrent = Path.GetFullPath(current).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
                if (string.Equals(normalizedCurrent, normalizedStop, StringComparison.OrdinalIgnoreCase) ||
                    !normalizedCurrent.StartsWith(normalizedStop + Path.DirectorySeparatorChar, StringComparison.OrdinalIgnoreCase))
                {
                    break;
                }

                if (Directory.Exists(normalizedCurrent) && !Directory.EnumerateFileSystemEntries(normalizedCurrent).Any())
                {
                    Directory.Delete(normalizedCurrent);
                    current = Path.GetDirectoryName(normalizedCurrent);
                }
                else
                {
                    break;
                }
            }
        }
        catch
        {
            // 清理空目录失败不影响主流程。
        }
    }
}
