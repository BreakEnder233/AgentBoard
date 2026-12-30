using System.Security.Cryptography;
using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

public sealed class TaskAttachmentService
{
    private static readonly Dictionary<string, string> ExtensionMimeMap = new(StringComparer.OrdinalIgnoreCase)
    {
        [".png"] = "image/png",
        [".jpg"] = "image/jpeg",
        [".jpeg"] = "image/jpeg",
        [".gif"] = "image/gif",
        [".webp"] = "image/webp",
        [".bmp"] = "image/bmp",
        [".ico"] = "image/x-icon",
        [".svg"] = "image/svg+xml",
        [".avif"] = "image/avif",
        [".pdf"] = "application/pdf",
        [".txt"] = "text/plain",
        [".md"] = "text/markdown",
        [".json"] = "application/json",
        [".xml"] = "application/xml",
        [".yaml"] = "application/yaml",
        [".yml"] = "application/yaml",
        [".csv"] = "text/csv",
        [".html"] = "text/html",
        [".htm"] = "text/html",
        [".css"] = "text/css",
        [".js"] = "text/javascript",
        [".ts"] = "text/typescript",
        [".cs"] = "text/plain",
        [".gd"] = "text/plain",
        [".gdshader"] = "text/plain",
        [".zip"] = "application/zip",
        [".gz"] = "application/gzip",
        [".7z"] = "application/x-7z-compressed",
        [".tar"] = "application/x-tar",
        [".mp3"] = "audio/mpeg",
        [".wav"] = "audio/wav",
        [".ogg"] = "audio/ogg",
        [".mp4"] = "video/mp4",
        [".webm"] = "video/webm"
    };

    private static readonly Dictionary<string, string> MimeExtensionMap = new(StringComparer.OrdinalIgnoreCase)
    {
        ["image/png"] = ".png",
        ["image/jpeg"] = ".jpg",
        ["image/gif"] = ".gif",
        ["image/webp"] = ".webp",
        ["image/bmp"] = ".bmp",
        ["image/svg+xml"] = ".svg",
        ["image/avif"] = ".avif",
        ["application/pdf"] = ".pdf",
        ["text/plain"] = ".txt",
        ["text/markdown"] = ".md",
        ["application/json"] = ".json",
        ["application/zip"] = ".zip"
    };

    private static readonly Lock[] TargetPathLocks = Enumerable.Range(0, 64).Select(_ => new Lock()).ToArray();

    private static void WriteAtomicReplaceFile(string targetFullStoragePath, byte[] data)
    {
        string? dir = Path.GetDirectoryName(targetFullStoragePath);
        if (!string.IsNullOrWhiteSpace(dir))
        {
            Directory.CreateDirectory(dir);
        }

        string tempPath = Path.Combine(dir ?? Path.GetTempPath(), $".staged-{Guid.NewGuid():N}.tmp");
        try
        {
            File.WriteAllBytes(tempPath, data);
            const int maxMoveAttempts = 6;
            for (int attempt = 1; ; attempt++)
            {
                try
                {
                    if (File.Exists(targetFullStoragePath))
                    {
                        FileAttributes attrs = File.GetAttributes(targetFullStoragePath);
                        if ((attrs & FileAttributes.ReadOnly) != 0)
                        {
                            File.SetAttributes(targetFullStoragePath, attrs & ~FileAttributes.ReadOnly);
                        }
                    }

                    File.Move(tempPath, targetFullStoragePath, overwrite: true);
                    break;
                }
                catch (Exception ex) when (attempt < maxMoveAttempts && (ex is UnauthorizedAccessException or IOException))
                {
                    Thread.Sleep(15 * attempt);
                }
            }
        }
        finally
        {
            if (File.Exists(tempPath))
            {
                try
                {
                    File.Delete(tempPath);
                }
                catch
                {
                    // 忽略临时文件清理异常。
                }
            }
        }
    }

    private static Lock GetTargetPathLock(string fullPath)
    {
        int hash = StringComparer.OrdinalIgnoreCase.GetHashCode(Path.GetFullPath(fullPath));
        return TargetPathLocks[hash & (TargetPathLocks.Length - 1)];
    }

    private readonly ITaskAttachmentRepository _attachmentRepository;
    private readonly ITaskRepository _taskRepository;
    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier;
    private readonly ContentAddressedBlobStore _casBlobStore;
    private readonly string _attachmentsRoot;
    private readonly string _taskStorageRoot;

    public TaskAttachmentService(
        ITaskAttachmentRepository attachmentRepository,
        ITaskRepository taskRepository,
        BoardProjectConfig config,
        BoardChangeNotifier notifier)
    {
        _attachmentRepository = attachmentRepository;
        _taskRepository = taskRepository;
        _config = config;
        _notifier = notifier;
        _casBlobStore = new ContentAddressedBlobStore(config);
        _attachmentsRoot = config.ResolveAttachmentsRootPath();
        _taskStorageRoot = config.ResolveTaskStorageRootPath();
    }

    public string AttachmentsRootPath => _attachmentsRoot;
    public string TaskStorageRootPath => _taskStorageRoot;
    public string BlobsRootPath => _casBlobStore.BlobsRootPath;

    public TaskAttachment UploadFromBytes(
        string fileName,
        string? mimeType,
        byte[] data,
        long? taskId = null,
        long? messageId = null,
        string? caption = null,
        string? sourcePath = null,
        string? relativePath = null,
        bool overwrite = false)
    {
        if (data is null || data.Length == 0)
        {
            throw new ArgumentException("附件内容不能为空。", nameof(data));
        }

        if (data.LongLength > AttachmentConsts.MAX_ATTACHMENT_SIZE_BYTES)
        {
            long maxMb = AttachmentConsts.MAX_ATTACHMENT_SIZE_BYTES / (1024 * 1024);
            throw new ArgumentException($"单个附件大小不能超过 {maxMb} MB。", nameof(data));
        }

        Enum_AttachmentOwnerKind ownerKind = ResolveOwnerKind(taskId, messageId);
        DateTimeOffset now = DateTimeOffset.UtcNow;
        string? normalizedRelativePath = null;
        string displayFileName;
        string resolvedMime;
        bool isImage;
        string fullStoragePath;
        TaskAttachment? existingSamePath = null;

        if (ownerKind == Enum_AttachmentOwnerKind.Task && taskId.HasValue)
        {
            string taskDir = _config.ResolveTaskStoragePath(taskId.Value);
            if (!string.IsNullOrWhiteSpace(relativePath))
            {
                normalizedRelativePath = NormalizeRelativePath(relativePath);
                displayFileName = Path.GetFileName(normalizedRelativePath);
                resolvedMime = ResolveMimeType(displayFileName, mimeType);
                isImage = resolvedMime.StartsWith(AttachmentConsts.IMAGE_MIME_PREFIX, StringComparison.OrdinalIgnoreCase);
                fullStoragePath = ResolvePathWithinTaskDir(taskDir, normalizedRelativePath);
                existingSamePath = _attachmentRepository.GetTaskAttachmentByRelativePath(taskId.Value, normalizedRelativePath);
                if (!overwrite && (existingSamePath is not null || File.Exists(fullStoragePath)))
                {
                    throw new InvalidOperationException($"工单 #{taskId.Value} 存储空间已存在文件：{normalizedRelativePath}（如需覆盖请设置 overwrite=true）。");
                }
            }
            else
            {
                displayFileName = NormalizeDisplayFileName(fileName, mimeType);
                resolvedMime = ResolveMimeType(displayFileName, mimeType);
                isImage = resolvedMime.StartsWith(AttachmentConsts.IMAGE_MIME_PREFIX, StringComparison.OrdinalIgnoreCase);
                normalizedRelativePath = AllocateUniqueTaskRelativePath(taskDir, AttachmentConsts.TASK_DEFAULT_ATTACHMENTS_SUBDIR, displayFileName, resolvedMime);
                fullStoragePath = ResolvePathWithinTaskDir(taskDir, normalizedRelativePath);
            }

            if (existingSamePath is null)
            {
                ValidateTargetLimits(taskId, messageId, ownerKind, incomingCount: 1);
            }
        }
        else if (ownerKind == Enum_AttachmentOwnerKind.Message && taskId.HasValue && messageId.HasValue)
        {
            ValidateTargetLimits(taskId, messageId, ownerKind, incomingCount: 1);
            displayFileName = NormalizeDisplayFileName(fileName, mimeType);
            resolvedMime = ResolveMimeType(displayFileName, mimeType);
            isImage = resolvedMime.StartsWith(AttachmentConsts.IMAGE_MIME_PREFIX, StringComparison.OrdinalIgnoreCase);
            string taskDir = _config.ResolveTaskStoragePath(taskId.Value);
            string msgSubDir = $"messages/msg-{messageId.Value}";
            normalizedRelativePath = AllocateUniqueTaskRelativePath(taskDir, msgSubDir, displayFileName, resolvedMime);
            fullStoragePath = ResolvePathWithinTaskDir(taskDir, normalizedRelativePath);
        }
        else
        {
            ValidateTargetLimits(taskId, messageId, ownerKind, incomingCount: 1);
            displayFileName = NormalizeDisplayFileName(fileName, mimeType);
            resolvedMime = ResolveMimeType(displayFileName, mimeType);
            isImage = resolvedMime.StartsWith(AttachmentConsts.IMAGE_MIME_PREFIX, StringComparison.OrdinalIgnoreCase);
            string stagingDir = Path.Combine(_attachmentsRoot, AttachmentConsts.STAGING_ATTACHMENTS_SUBDIR);
            Directory.CreateDirectory(stagingDir);
            string tempId = GenerateAttachmentId();
            string storageFileName = BuildSafeStorageFileName(tempId, displayFileName, resolvedMime);
            fullStoragePath = Path.GetFullPath(Path.Combine(stagingDir, storageFileName));
            EnsurePathWithinManagedRoots(fullStoragePath);
            return PersistNewAttachment(
                tempId, taskId, messageId, ownerKind, displayFileName, resolvedMime, isImage,
                fullStoragePath, normalizedRelativePath, sourcePath, caption, data, now);
        }

        string? targetDir = Path.GetDirectoryName(fullStoragePath);
        if (!string.IsNullOrWhiteSpace(targetDir))
        {
            Directory.CreateDirectory(targetDir);
        }
        EnsurePathWithinManagedRoots(fullStoragePath);
        string sha256 = Convert.ToHexString(SHA256.HashData(data)).ToLowerInvariant();
        string? previousSha256 = existingSamePath?.Sha256;
        string? normalizedCaption = NormalizeCaption(caption);

        if (existingSamePath is not null)
        {
            _casBlobStore.ExecuteLockedForSha(sha256, () =>
            {
                _casBlobStore.WriteFileWithCas(fullStoragePath, data, sha256, allowHardLink: true);
                existingSamePath.FileName = displayFileName;
                existingSamePath.MimeType = resolvedMime;
                existingSamePath.SizeBytes = data.LongLength;
                existingSamePath.IsImage = isImage;
                existingSamePath.StoragePath = fullStoragePath.Replace('\\', '/');
                existingSamePath.RelativePath = normalizedRelativePath;
                if (!string.IsNullOrWhiteSpace(sourcePath))
                {
                    existingSamePath.SourcePath = sourcePath.Trim().Replace('\\', '/');
                }
                existingSamePath.Sha256 = sha256;
                if (caption is not null)
                {
                    existingSamePath.Caption = normalizedCaption;
                }
                existingSamePath.UpdatedAtUtc = now;
                _attachmentRepository.UpdateAttachmentStorageAndContent(existingSamePath);
            });
            if (!string.IsNullOrWhiteSpace(previousSha256) &&
                !string.Equals(previousSha256, sha256, StringComparison.OrdinalIgnoreCase))
            {
                TryGarbageCollectBlobIfUnreferenced(previousSha256);
            }
            if (taskId.HasValue)
            {
                _notifier.NotifyChanged($"task_attachment:{taskId.Value}");
            }
            return existingSamePath;
        }

        string attachmentId = GenerateAttachmentId();
        return PersistNewAttachmentWithLock(
            attachmentId, taskId, messageId, ownerKind, displayFileName, resolvedMime, isImage,
            fullStoragePath, normalizedRelativePath, sourcePath, sha256, normalizedCaption, data, now);
    }

    private TaskAttachment PersistNewAttachment(
        string attachmentId,
        long? taskId,
        long? messageId,
        Enum_AttachmentOwnerKind ownerKind,
        string displayFileName,
        string resolvedMime,
        bool isImage,
        string fullStoragePath,
        string? normalizedRelativePath,
        string? sourcePath,
        string? caption,
        byte[] data,
        DateTimeOffset now)
    {
        string sha256 = Convert.ToHexString(SHA256.HashData(data)).ToLowerInvariant();
        string? normalizedCaption = NormalizeCaption(caption);
        return PersistNewAttachmentWithLock(
            attachmentId, taskId, messageId, ownerKind, displayFileName, resolvedMime, isImage,
            fullStoragePath, normalizedRelativePath, sourcePath, sha256, normalizedCaption, data, now);
    }

    private TaskAttachment PersistNewAttachmentWithLock(
        string attachmentId,
        long? taskId,
        long? messageId,
        Enum_AttachmentOwnerKind ownerKind,
        string displayFileName,
        string resolvedMime,
        bool isImage,
        string fullStoragePath,
        string? normalizedRelativePath,
        string? sourcePath,
        string sha256,
        string? normalizedCaption,
        byte[] data,
        DateTimeOffset now)
    {
        TaskAttachment attachment = new()
        {
            Id = attachmentId,
            TaskId = taskId,
            MessageId = messageId,
            OwnerKind = ownerKind,
            FileName = displayFileName,
            MimeType = resolvedMime,
            SizeBytes = data.LongLength,
            IsImage = isImage,
            StoragePath = fullStoragePath.Replace('\\', '/'),
            RelativePath = normalizedRelativePath,
            SourcePath = string.IsNullOrWhiteSpace(sourcePath) ? null : sourcePath.Trim().Replace('\\', '/'),
            Sha256 = sha256,
            Caption = normalizedCaption,
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };

        _casBlobStore.ExecuteLockedForSha(sha256, () =>
        {
            _casBlobStore.WriteFileWithCas(fullStoragePath, data, sha256, allowHardLink: true);
            try
            {
                _attachmentRepository.InsertAttachment(attachment);
            }
            catch
            {
                TryDeleteDiskFile(fullStoragePath);
                _casBlobStore.TryGarbageCollectBlob(sha256, sha => _attachmentRepository.CountBySha256(sha) > 0);
                throw;
            }
        });

        if (taskId.HasValue)
        {
            _notifier.NotifyChanged($"task_attachment:{taskId.Value}");
        }

        return attachment;
    }

    public TaskAttachment UploadFromBase64(
        string fileName,
        string? mimeType,
        string contentBase64,
        long? taskId = null,
        long? messageId = null,
        string? caption = null,
        string? relativePath = null,
        bool overwrite = false)
    {
        if (string.IsNullOrWhiteSpace(contentBase64))
        {
            throw new ArgumentException("附件 Base64 内容不能为空。", nameof(contentBase64));
        }

        string normalized = contentBase64.Trim();
        string? detectedMime = mimeType;
        int commaIndex = normalized.IndexOf(',');
        if (normalized.StartsWith("data:", StringComparison.OrdinalIgnoreCase) && commaIndex > 0)
        {
            string header = normalized[5..commaIndex];
            int semiIndex = header.IndexOf(';');
            string headerMime = semiIndex >= 0 ? header[..semiIndex] : header;
            if (string.IsNullOrWhiteSpace(detectedMime) && !string.IsNullOrWhiteSpace(headerMime))
            {
                detectedMime = headerMime;
            }
            normalized = normalized[(commaIndex + 1)..];
        }

        byte[] bytes;
        try
        {
            bytes = Convert.FromBase64String(normalized);
        }
        catch (FormatException ex)
        {
            throw new ArgumentException("附件 Base64 数据格式无效。", nameof(contentBase64), ex);
        }

        return UploadFromBytes(fileName, detectedMime, bytes, taskId, messageId, caption, sourcePath: null, relativePath: relativePath, overwrite: overwrite);
    }

    public TaskAttachment ImportFromLocalPath(
        string localPath,
        long? taskId = null,
        long? messageId = null,
        string? caption = null,
        string? relativePath = null,
        bool overwrite = false)
    {
        if (string.IsNullOrWhiteSpace(localPath))
        {
            throw new ArgumentException("本地文件路径不能为空。", nameof(localPath));
        }

        string trimmed = localPath.Trim().Trim('"');
        string fullSourcePath = Path.IsPathRooted(trimmed)
            ? Path.GetFullPath(trimmed)
            : Path.GetFullPath(Path.Combine(_config.RepositoryRoot, trimmed));

        if (!File.Exists(fullSourcePath))
        {
            throw new FileNotFoundException($"找不到要附带的本地文件：{fullSourcePath}", fullSourcePath);
        }

        FileInfo fileInfo = new(fullSourcePath);
        if (fileInfo.Length <= 0)
        {
            throw new ArgumentException($"附件文件为空：{fileInfo.Name}");
        }

        if (fileInfo.Length > AttachmentConsts.MAX_ATTACHMENT_SIZE_BYTES)
        {
            long maxMb = AttachmentConsts.MAX_ATTACHMENT_SIZE_BYTES / (1024 * 1024);
            throw new ArgumentException($"文件 {infoOrName(fileInfo)} 超过单个附件 {maxMb} MB 上限。");
        }

        byte[] data = File.ReadAllBytes(fullSourcePath);
        return UploadFromBytes(
            fileInfo.Name,
            mimeType: null,
            data,
            taskId: taskId,
            messageId: messageId,
            caption: caption,
            sourcePath: fullSourcePath,
            relativePath: relativePath,
            overwrite: overwrite);

        static string infoOrName(FileInfo fi) => fi.Name;
    }

    public IReadOnlyList<TaskAttachment> AttachToTask(
        long taskId,
        IReadOnlyList<string>? attachmentIds,
        IReadOnlyList<string>? localPaths)
    {
        List<TaskAttachment> attached = [];
        List<string> distinctIds = NormalizeIds(attachmentIds);
        List<string> distinctPaths = NormalizePaths(localPaths);
        if (distinctIds.Count == 0 && distinctPaths.Count == 0)
        {
            return attached;
        }

        EnsureTaskExists(taskId);
        int existingCount = _attachmentRepository.GetTaskAttachments(taskId).Count;
        int pendingNewCount = distinctPaths.Count + distinctIds.Count(id =>
        {
            TaskAttachment? att = _attachmentRepository.GetAttachment(id);
            return att is null || att.OwnerKind != Enum_AttachmentOwnerKind.Task || att.TaskId != taskId;
        });
        if (existingCount + pendingNewCount > AttachmentConsts.MAX_ATTACHMENTS_PER_TASK)
        {
            throw new ArgumentException($"单个工单最多支持 {AttachmentConsts.MAX_ATTACHMENTS_PER_TASK} 个附件。");
        }

        foreach (string id in distinctIds)
        {
            TaskAttachment existing = _attachmentRepository.GetAttachment(id)
                ?? throw new KeyNotFoundException($"找不到附件：{id}");
            if (existing.OwnerKind == Enum_AttachmentOwnerKind.Task && existing.TaskId == taskId)
            {
                attached.Add(existing);
                continue;
            }
            if (existing.OwnerKind != Enum_AttachmentOwnerKind.Unassigned)
            {
                throw new InvalidOperationException($"附件 {id} 已绑定到其他工单或消息，无法重复绑定。");
            }

            MoveStagedAttachmentToTaskStorage(existing, taskId, messageId: null, Enum_AttachmentOwnerKind.Task);
            attached.Add(existing);
        }

        foreach (string path in distinctPaths)
        {
            attached.Add(ImportFromLocalPath(path, taskId: taskId));
        }

        _notifier.NotifyChanged($"task_attachment:{taskId}");
        return attached;
    }

    public IReadOnlyList<TaskAttachment> SyncTaskAttachments(long taskId, IReadOnlyList<string> targetAttachmentIds)
    {
        EnsureTaskExists(taskId);
        List<string> distinctTargetIds = NormalizeIds(targetAttachmentIds);
        if (distinctTargetIds.Count > AttachmentConsts.MAX_ATTACHMENTS_PER_TASK)
        {
            throw new ArgumentException($"单个工单最多支持 {AttachmentConsts.MAX_ATTACHMENTS_PER_TASK} 个附件。");
        }

        IReadOnlyList<TaskAttachment> current = _attachmentRepository.GetTaskAttachments(taskId);
        HashSet<string> targetSet = new(distinctTargetIds, StringComparer.Ordinal);

        // 先校验全部目标附件合法，再做删除和绑定。
        foreach (string id in distinctTargetIds)
        {
            TaskAttachment existing = _attachmentRepository.GetAttachment(id)
                ?? throw new KeyNotFoundException($"找不到附件：{id}");
            bool ownedByCurrentTask = existing.OwnerKind == Enum_AttachmentOwnerKind.Task && existing.TaskId == taskId;
            if (!ownedByCurrentTask && existing.OwnerKind != Enum_AttachmentOwnerKind.Unassigned)
            {
                throw new InvalidOperationException($"附件 {id} 已归属其他工单或消息，无法绑定到工单 #{taskId}。");
            }
        }

        foreach (TaskAttachment item in current)
        {
            if (!targetSet.Contains(item.Id))
            {
                DeleteAttachmentInternal(item, notify: false);
            }
        }

        foreach (string id in distinctTargetIds)
        {
            TaskAttachment? existing = _attachmentRepository.GetAttachment(id);
            if (existing is not null && existing.OwnerKind == Enum_AttachmentOwnerKind.Unassigned)
            {
                MoveStagedAttachmentToTaskStorage(existing, taskId, messageId: null, Enum_AttachmentOwnerKind.Task);
            }
        }

        _notifier.NotifyChanged($"task_attachment:{taskId}");
        return _attachmentRepository.GetTaskAttachments(taskId);
    }

    public IReadOnlyList<TaskAttachment> AttachToMessage(
        long taskId,
        long messageId,
        IReadOnlyList<string>? attachmentIds,
        IReadOnlyList<string>? localPaths)
    {
        List<TaskAttachment> attached = [];
        List<string> distinctIds = NormalizeIds(attachmentIds);
        List<string> distinctPaths = NormalizePaths(localPaths);
        if (distinctIds.Count == 0 && distinctPaths.Count == 0)
        {
            return attached;
        }

        if (distinctIds.Count + distinctPaths.Count > AttachmentConsts.MAX_ATTACHMENTS_PER_MESSAGE)
        {
            throw new ArgumentException($"单条消息最多支持 {AttachmentConsts.MAX_ATTACHMENTS_PER_MESSAGE} 个附件。");
        }

        foreach (string id in distinctIds)
        {
            TaskAttachment existing = _attachmentRepository.GetAttachment(id)
                ?? throw new KeyNotFoundException($"找不到附件：{id}");
            if (existing.OwnerKind != Enum_AttachmentOwnerKind.Unassigned)
            {
                throw new InvalidOperationException($"附件 {id} 已被使用，无法绑定到消息。");
            }

            MoveStagedAttachmentToTaskStorage(existing, taskId, messageId, Enum_AttachmentOwnerKind.Message);
            attached.Add(existing);
        }

        foreach (string path in distinctPaths)
        {
            attached.Add(ImportFromLocalPath(path, taskId: taskId, messageId: messageId));
        }

        return attached;
    }

    public void ValidateBeforeTaskAttach(
        long? taskId,
        IReadOnlyList<string>? attachmentIds,
        IReadOnlyList<string>? localPaths)
    {
        List<string> distinctIds = NormalizeIds(attachmentIds);
        List<string> distinctPaths = NormalizePaths(localPaths);
        if (distinctIds.Count == 0 && distinctPaths.Count == 0)
        {
            return;
        }

        int existingCount = taskId.HasValue ? _attachmentRepository.GetTaskAttachments(taskId.Value).Count : 0;
        int incomingCount = distinctPaths.Count;

        foreach (string id in distinctIds)
        {
            TaskAttachment existing = _attachmentRepository.GetAttachment(id)
                ?? throw new KeyNotFoundException($"找不到附件：{id}");
            bool ownedByCurrentTask = taskId.HasValue
                && existing.OwnerKind == Enum_AttachmentOwnerKind.Task
                && existing.TaskId == taskId.Value;
            if (!ownedByCurrentTask && existing.OwnerKind != Enum_AttachmentOwnerKind.Unassigned)
            {
                throw new InvalidOperationException($"附件 {id} 已绑定到其他工单或消息，无法重复绑定。");
            }
            if (!ownedByCurrentTask)
            {
                incomingCount++;
            }
        }

        if (existingCount + incomingCount > AttachmentConsts.MAX_ATTACHMENTS_PER_TASK)
        {
            throw new ArgumentException($"单个工单最多支持 {AttachmentConsts.MAX_ATTACHMENTS_PER_TASK} 个附件。");
        }

        foreach (string rawPath in distinctPaths)
        {
            string trimmed = rawPath.Trim().Trim('"');
            string fullPath = Path.IsPathRooted(trimmed)
                ? Path.GetFullPath(trimmed)
                : Path.GetFullPath(Path.Combine(_config.RepositoryRoot, trimmed));
            if (!File.Exists(fullPath))
            {
                throw new FileNotFoundException($"找不到要附带的本地文件：{fullPath}", fullPath);
            }
            FileInfo info = new(fullPath);
            if (info.Length <= 0)
            {
                throw new ArgumentException($"附件文件为空：{info.Name}");
            }
            if (info.Length > AttachmentConsts.MAX_ATTACHMENT_SIZE_BYTES)
            {
                long maxMb = AttachmentConsts.MAX_ATTACHMENT_SIZE_BYTES / (1024 * 1024);
                throw new ArgumentException($"文件 {info.Name} 超过单个附件 {maxMb} MB 上限。");
            }
        }
    }

    public void ValidateBeforeMessageSend(IReadOnlyList<string>? attachmentIds, IReadOnlyList<string>? localPaths)
    {
        List<string> distinctIds = NormalizeIds(attachmentIds);
        List<string> distinctPaths = NormalizePaths(localPaths);
        if (distinctIds.Count + distinctPaths.Count > AttachmentConsts.MAX_ATTACHMENTS_PER_MESSAGE)
        {
            throw new ArgumentException($"单条消息最多支持 {AttachmentConsts.MAX_ATTACHMENTS_PER_MESSAGE} 个附件。");
        }

        foreach (string id in distinctIds)
        {
            TaskAttachment existing = _attachmentRepository.GetAttachment(id)
                ?? throw new KeyNotFoundException($"找不到附件：{id}");
            if (existing.OwnerKind != Enum_AttachmentOwnerKind.Unassigned)
            {
                throw new InvalidOperationException($"附件 {id} 已被使用，请重新上传。");
            }
        }

        foreach (string rawPath in distinctPaths)
        {
            string trimmed = rawPath.Trim().Trim('"');
            string fullPath = Path.IsPathRooted(trimmed)
                ? Path.GetFullPath(trimmed)
                : Path.GetFullPath(Path.Combine(_config.RepositoryRoot, trimmed));
            if (!File.Exists(fullPath))
            {
                throw new FileNotFoundException($"找不到要附带的本地文件：{fullPath}", fullPath);
            }
            FileInfo info = new(fullPath);
            if (info.Length <= 0)
            {
                throw new ArgumentException($"附件文件为空：{info.Name}");
            }
            if (info.Length > AttachmentConsts.MAX_ATTACHMENT_SIZE_BYTES)
            {
                long maxMb = AttachmentConsts.MAX_ATTACHMENT_SIZE_BYTES / (1024 * 1024);
                throw new ArgumentException($"文件 {info.Name} 超过单个附件 {maxMb} MB 上限。");
            }
        }
    }

    public TaskAttachment? GetAttachment(string attachmentId)
    {
        return string.IsNullOrWhiteSpace(attachmentId)
            ? null
            : _attachmentRepository.GetAttachment(attachmentId.Trim());
    }

    public IReadOnlyList<TaskAttachment> GetTaskAttachments(long taskId)
    {
        return _attachmentRepository.GetTaskAttachments(taskId);
    }

    public IReadOnlyDictionary<long, List<TaskAttachment>> GetMessageAttachmentsGroupedByMessageId(long taskId)
    {
        IReadOnlyList<TaskAttachment> list = _attachmentRepository.GetMessageAttachmentsByTask(taskId);
        Dictionary<long, List<TaskAttachment>> grouped = [];
        foreach (TaskAttachment item in list)
        {
            if (!item.MessageId.HasValue)
            {
                continue;
            }
            if (!grouped.TryGetValue(item.MessageId.Value, out List<TaskAttachment>? bucket))
            {
                bucket = [];
                grouped[item.MessageId.Value] = bucket;
            }
            bucket.Add(item);
        }
        return grouped;
    }

    public IReadOnlyDictionary<long, int> GetAttachmentCountsByTask()
    {
        return _attachmentRepository.GetAttachmentCountsByTask();
    }

    public (TaskAttachment Metadata, byte[] Bytes) ReadAttachmentBytes(string attachmentId)
    {
        TaskAttachment attachment = GetAttachment(attachmentId)
            ?? throw new KeyNotFoundException($"找不到附件：{attachmentId}");

        string fullPath = Path.GetFullPath(attachment.StoragePath);
        EnsurePathWithinManagedRoots(fullPath);
        if (!File.Exists(fullPath))
        {
            throw new FileNotFoundException($"附件磁盘文件已缺失：{attachment.FileName}", fullPath);
        }

        byte[] bytes = File.ReadAllBytes(fullPath);
        return (attachment, bytes);
    }

    internal void WriteManagedFileBytes(string fullPath, byte[] data, string sha256, bool allowHardLink = true)
    {
        EnsurePathWithinManagedRoots(fullPath);
        _casBlobStore.WriteFileWithCas(fullPath, data, sha256, allowHardLink);
    }

    internal T ExecuteLockedForSha<T>(string? sha256, Func<T> action)
    {
        return _casBlobStore.ExecuteLockedForSha(sha256, action);
    }

    internal void ExecuteLockedForSha(string? sha256, Action action)
    {
        _casBlobStore.ExecuteLockedForSha(sha256, action);
    }

    internal void TryGarbageCollectBlobIfUnreferenced(string? sha256)
    {
        _casBlobStore.TryGarbageCollectBlob(sha256, sha => _attachmentRepository.CountBySha256(sha) > 0);
    }

    internal TaskAttachment WriteAndUpsertTaskFile(
        long taskId,
        string normalizedRelativePath,
        string fullStoragePath,
        byte[] data,
        bool allowHardLink,
        string? mimeType = null,
        string? caption = null,
        string? sourcePath = null,
        bool notify = true)
    {
        EnsureTaskExists(taskId);
        EnsurePathWithinManagedRoots(fullStoragePath);
        string? parentDir = Path.GetDirectoryName(fullStoragePath);
        if (!string.IsNullOrWhiteSpace(parentDir))
        {
            Directory.CreateDirectory(parentDir);
        }

        string sha256 = Convert.ToHexString(SHA256.HashData(data)).ToLowerInvariant();
        string? previousSha256 = null;
        TaskAttachment saved = null!;

        lock (GetTargetPathLock(fullStoragePath))
        {
            previousSha256 = _attachmentRepository.GetTaskAttachmentByRelativePath(taskId, normalizedRelativePath)?.Sha256;
            bool existedBefore = File.Exists(fullStoragePath);
            _casBlobStore.ExecuteLockedForSha(sha256, () =>
            {
                if (!allowHardLink)
                {
                    WriteAtomicReplaceFile(fullStoragePath, data);
                }
                else
                {
                    _casBlobStore.WriteFileWithCas(fullStoragePath, data, sha256, allowHardLink: true);
                }

                try
                {
                    saved = UpsertTaskFileRecordInternal(
                        taskId,
                        normalizedRelativePath,
                        fullStoragePath,
                        data,
                        sha256,
                        mimeType,
                        caption,
                        sourcePath,
                        notify);
                }
                catch
                {
                    if (!existedBefore)
                    {
                        ContentAddressedBlobStore.ClearReadOnlyAndDelete(fullStoragePath);
                    }
                    if (allowHardLink)
                    {
                        TryGarbageCollectBlobIfUnreferenced(sha256);
                    }
                    throw;
                }
            });
        }

        if (!string.IsNullOrWhiteSpace(previousSha256) &&
            !string.Equals(previousSha256, sha256, StringComparison.OrdinalIgnoreCase))
        {
            TryGarbageCollectBlobIfUnreferenced(previousSha256);
        }

        return saved;
    }

    internal TaskAttachment CommitPromotedTaskFile(
        long taskId,
        string normalizedRelativePath,
        string tempSourceFullPath,
        string targetFullStoragePath,
        byte[] data,
        string? mimeType = null,
        string? caption = null,
        string? sourcePath = null,
        bool notify = true)
    {
        EnsureTaskExists(taskId);
        EnsurePathWithinManagedRoots(tempSourceFullPath);
        EnsurePathWithinManagedRoots(targetFullStoragePath);
        string? parentDir = Path.GetDirectoryName(targetFullStoragePath);
        if (!string.IsNullOrWhiteSpace(parentDir))
        {
            Directory.CreateDirectory(parentDir);
        }

        string sha256 = Convert.ToHexString(SHA256.HashData(data)).ToLowerInvariant();
        string? previousSha256;
        TaskAttachment saved;
        lock (GetTargetPathLock(targetFullStoragePath))
        {
            previousSha256 = _attachmentRepository.GetTaskAttachmentByRelativePath(taskId, normalizedRelativePath)?.Sha256;
            bool existedBefore = File.Exists(targetFullStoragePath);
            if (existedBefore)
            {
                FileAttributes attrs = File.GetAttributes(targetFullStoragePath);
                if ((attrs & FileAttributes.ReadOnly) != 0)
                {
                    File.SetAttributes(targetFullStoragePath, attrs & ~FileAttributes.ReadOnly);
                }
            }

            File.Move(tempSourceFullPath, targetFullStoragePath, overwrite: true);
            try
            {
                saved = UpsertTaskFileRecordInternal(
                    taskId,
                    normalizedRelativePath,
                    targetFullStoragePath,
                    data,
                    sha256,
                    mimeType,
                    caption,
                    sourcePath,
                    notify);
            }
            catch
            {
                if (!existedBefore)
                {
                    ContentAddressedBlobStore.ClearReadOnlyAndDelete(targetFullStoragePath);
                }
                throw;
            }
        }

        if (!string.IsNullOrWhiteSpace(previousSha256) &&
            !string.Equals(previousSha256, sha256, StringComparison.OrdinalIgnoreCase))
        {
            TryGarbageCollectBlobIfUnreferenced(previousSha256);
        }

        return saved;
    }

    public TaskAttachment UpsertTaskFileRecord(
        long taskId,
        string normalizedRelativePath,
        string fullStoragePath,
        byte[] data,
        string? mimeType = null,
        string? caption = null,
        string? sourcePath = null)
    {
        EnsureTaskExists(taskId);
        EnsurePathWithinManagedRoots(fullStoragePath);
        string sha256 = Convert.ToHexString(SHA256.HashData(data)).ToLowerInvariant();
        return UpsertTaskFileRecordInternal(
            taskId,
            normalizedRelativePath,
            fullStoragePath,
            data,
            sha256,
            mimeType,
            caption,
            sourcePath,
            notify: true);
    }

    private TaskAttachment UpsertTaskFileRecordInternal(
        long taskId,
        string normalizedRelativePath,
        string fullStoragePath,
        byte[] data,
        string sha256,
        string? mimeType,
        string? caption,
        string? sourcePath,
        bool notify)
    {
        string displayFileName = Path.GetFileName(normalizedRelativePath);
        string resolvedMime = ResolveMimeType(displayFileName, mimeType);
        bool isImage = resolvedMime.StartsWith(AttachmentConsts.IMAGE_MIME_PREFIX, StringComparison.OrdinalIgnoreCase);
        string? normalizedCaption = NormalizeCaption(caption);
        DateTimeOffset now = DateTimeOffset.UtcNow;

        TaskAttachment? existing = _attachmentRepository.GetTaskAttachmentByRelativePath(taskId, normalizedRelativePath);
        if (existing is not null)
        {
            existing.FileName = displayFileName;
            existing.MimeType = resolvedMime;
            existing.SizeBytes = data.LongLength;
            existing.IsImage = isImage;
            existing.StoragePath = fullStoragePath.Replace('\\', '/');
            existing.RelativePath = normalizedRelativePath;
            if (!string.IsNullOrWhiteSpace(sourcePath))
            {
                existing.SourcePath = sourcePath.Trim().Replace('\\', '/');
            }
            existing.Sha256 = sha256;
            if (caption is not null)
            {
                existing.Caption = normalizedCaption;
            }
            existing.UpdatedAtUtc = now;
            _attachmentRepository.UpdateAttachmentStorageAndContent(existing);
            if (notify)
            {
                _notifier.NotifyChanged($"task_attachment:{taskId}");
            }
            return existing;
        }

        TaskAttachment created = new()
        {
            Id = GenerateAttachmentId(),
            TaskId = taskId,
            MessageId = null,
            OwnerKind = Enum_AttachmentOwnerKind.Task,
            FileName = displayFileName,
            MimeType = resolvedMime,
            SizeBytes = data.LongLength,
            IsImage = isImage,
            StoragePath = fullStoragePath.Replace('\\', '/'),
            RelativePath = normalizedRelativePath,
            SourcePath = string.IsNullOrWhiteSpace(sourcePath) ? null : sourcePath.Trim().Replace('\\', '/'),
            Sha256 = sha256,
            Caption = normalizedCaption,
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };
        _attachmentRepository.InsertAttachment(created);
        if (notify)
        {
            _notifier.NotifyChanged($"task_attachment:{taskId}");
        }
        return created;
    }

    public bool DeleteTaskAttachmentRecordByRelativePath(long taskId, string normalizedRelativePath, bool notify = true)
    {
        TaskAttachment? existing = _attachmentRepository.GetTaskAttachmentByRelativePath(taskId, normalizedRelativePath);
        if (existing is null)
        {
            return false;
        }

        bool removed = _attachmentRepository.DeleteAttachment(existing.Id);
        if (removed)
        {
            TryGarbageCollectBlobIfUnreferenced(existing.Sha256);
            if (notify)
            {
                _notifier.NotifyChanged($"task_attachment_deleted:{taskId}");
            }
        }
        return removed;
    }

    public TaskAttachment? GetTaskAttachmentByRelativePath(long taskId, string normalizedRelativePath)
    {
        return _attachmentRepository.GetTaskAttachmentByRelativePath(taskId, normalizedRelativePath);
    }

    public bool DeleteAttachment(string attachmentId)
    {
        TaskAttachment? existing = GetAttachment(attachmentId);
        if (existing is null)
        {
            return false;
        }

        return DeleteAttachmentInternal(existing, notify: true);
    }

    private bool DeleteAttachmentInternal(TaskAttachment existing, bool notify)
    {
        bool removed = _attachmentRepository.DeleteAttachment(existing.Id);
        if (!removed)
        {
            return false;
        }

        TryDeleteDiskFile(existing.StoragePath);
        TryGarbageCollectBlobIfUnreferenced(existing.Sha256);

        if (notify && existing.TaskId.HasValue)
        {
            _notifier.NotifyChanged($"task_attachment_deleted:{existing.TaskId.Value}");
        }

        return true;
    }

    private Enum_AttachmentOwnerKind ResolveOwnerKind(long? taskId, long? messageId)
    {
        if (messageId.HasValue)
        {
            if (!taskId.HasValue)
            {
                throw new ArgumentException("绑定消息附件时必须同时指定工单编号。");
            }
            EnsureTaskExists(taskId.Value);
            return Enum_AttachmentOwnerKind.Message;
        }

        if (taskId.HasValue)
        {
            EnsureTaskExists(taskId.Value);
            return Enum_AttachmentOwnerKind.Task;
        }

        return Enum_AttachmentOwnerKind.Unassigned;
    }

    private void ValidateTargetLimits(long? taskId, long? messageId, Enum_AttachmentOwnerKind ownerKind, int incomingCount)
    {
        if (ownerKind == Enum_AttachmentOwnerKind.Task && taskId.HasValue)
        {
            int count = _attachmentRepository.GetTaskAttachments(taskId.Value).Count;
            if (count + incomingCount > AttachmentConsts.MAX_ATTACHMENTS_PER_TASK)
            {
                throw new ArgumentException($"单个工单最多支持 {AttachmentConsts.MAX_ATTACHMENTS_PER_TASK} 个附件。");
            }
        }
        else if (ownerKind == Enum_AttachmentOwnerKind.Message && messageId.HasValue)
        {
            int count = _attachmentRepository.GetMessageAttachments(messageId.Value).Count;
            if (count + incomingCount > AttachmentConsts.MAX_ATTACHMENTS_PER_MESSAGE)
            {
                throw new ArgumentException($"单条消息最多支持 {AttachmentConsts.MAX_ATTACHMENTS_PER_MESSAGE} 个附件。");
            }
        }
    }

    private void EnsureTaskExists(long taskId)
    {
        if (_taskRepository.GetTask(taskId) is null)
        {
            throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        }
    }

    private void MoveStagedAttachmentToTaskStorage(
        TaskAttachment existing,
        long taskId,
        long? messageId,
        Enum_AttachmentOwnerKind ownerKind)
    {
        string taskDir = _config.ResolveTaskStoragePath(taskId);
        string subDir = ownerKind == Enum_AttachmentOwnerKind.Message && messageId.HasValue
            ? $"messages/msg-{messageId.Value}"
            : AttachmentConsts.TASK_DEFAULT_ATTACHMENTS_SUBDIR;
        string targetRelative = AllocateUniqueTaskRelativePath(taskDir, subDir, existing.FileName, existing.MimeType);
        string targetFullPath = ResolvePathWithinTaskDir(taskDir, targetRelative);
        string? targetDir = Path.GetDirectoryName(targetFullPath);
        if (!string.IsNullOrWhiteSpace(targetDir))
        {
            Directory.CreateDirectory(targetDir);
        }

        string currentFullPath = Path.GetFullPath(existing.StoragePath);
        if (File.Exists(currentFullPath) && !string.Equals(currentFullPath, targetFullPath, StringComparison.OrdinalIgnoreCase))
        {
            EnsurePathWithinManagedRoots(currentFullPath);
            File.Move(currentFullPath, targetFullPath, overwrite: true);
        }

        existing.TaskId = taskId;
        existing.MessageId = messageId;
        existing.OwnerKind = ownerKind;
        existing.StoragePath = targetFullPath.Replace('\\', '/');
        existing.RelativePath = targetRelative;
        existing.UpdatedAtUtc = DateTimeOffset.UtcNow;
        _attachmentRepository.UpdateAttachmentStorageAndContent(existing);
    }

    private void EnsurePathWithinManagedRoots(string fullPath)
    {
        string normalizedPath = Path.GetFullPath(fullPath);
        string normalizedAttachmentsRoot = Path.GetFullPath(_attachmentsRoot)
            .TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            + Path.DirectorySeparatorChar;
        string normalizedTaskStorageRoot = Path.GetFullPath(_taskStorageRoot)
            .TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            + Path.DirectorySeparatorChar;

        if (!normalizedPath.StartsWith(normalizedAttachmentsRoot, StringComparison.OrdinalIgnoreCase) &&
            !normalizedPath.StartsWith(normalizedTaskStorageRoot, StringComparison.OrdinalIgnoreCase))
        {
            throw new UnauthorizedAccessException("拒绝访问受管附件与工单存储目录之外的路径。");
        }
    }

    private void TryDeleteDiskFile(string storagePath)
    {
        try
        {
            string fullPath = Path.GetFullPath(storagePath);
            EnsurePathWithinManagedRoots(fullPath);
            if (File.Exists(fullPath))
            {
                ContentAddressedBlobStore.ClearReadOnlyAndDelete(fullPath);
            }
        }
        catch
        {
            // 磁盘清理失败不影响主流程。
        }
    }

    public static string NormalizeRelativePath(string rawRelativePath)
    {
        if (string.IsNullOrWhiteSpace(rawRelativePath))
        {
            throw new ArgumentException("相对路径不能为空。", nameof(rawRelativePath));
        }

        string candidate = rawRelativePath.Trim().Trim('"').Replace('\\', '/');
        while (candidate.StartsWith("./", StringComparison.Ordinal))
        {
            candidate = candidate[2..];
        }
        candidate = candidate.TrimStart('/');

        if (string.IsNullOrWhiteSpace(candidate))
        {
            throw new ArgumentException("相对路径不能为空。", nameof(rawRelativePath));
        }

        if (candidate.Length > AttachmentConsts.MAX_RELATIVE_PATH_LENGTH)
        {
            throw new ArgumentException($"相对路径长度不能超过 {AttachmentConsts.MAX_RELATIVE_PATH_LENGTH} 个字符。", nameof(rawRelativePath));
        }

        if (candidate.Contains(':') || candidate.StartsWith('~'))
        {
            throw new ArgumentException($"相对路径不允许包含盘符或绝对路径前缀：{rawRelativePath}", nameof(rawRelativePath));
        }

        string[] rawSegments = candidate.Split('/', StringSplitOptions.RemoveEmptyEntries);
        if (rawSegments.Length == 0)
        {
            throw new ArgumentException("相对路径不能为空。", nameof(rawRelativePath));
        }

        char[] invalidChars = Path.GetInvalidFileNameChars();
        List<string> cleanSegments = new(rawSegments.Length);
        foreach (string seg in rawSegments)
        {
            string trimmed = seg.Trim();
            if (trimmed is "." or ".." || string.IsNullOrEmpty(trimmed))
            {
                throw new ArgumentException($"相对路径包含非法目录跳转：{rawRelativePath}", nameof(rawRelativePath));
            }
            if (trimmed.Any(ch => char.IsControl(ch) || invalidChars.Contains(ch) || ch is '*' or '?' or '"' or '<' or '>' or '|'))
            {
                throw new ArgumentException($"相对路径包含非法字符：{rawRelativePath}", nameof(rawRelativePath));
            }
            cleanSegments.Add(trimmed);
        }

        return string.Join('/', cleanSegments);
    }

    public static string ResolvePathWithinTaskDir(string taskDir, string normalizedRelativePath)
    {
        string fullRoot = Path.GetFullPath(taskDir);
        string rootPrefix = fullRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            + Path.DirectorySeparatorChar;
        string combined = Path.GetFullPath(Path.Combine(fullRoot, normalizedRelativePath.Replace('/', Path.DirectorySeparatorChar)));
        if (!combined.StartsWith(rootPrefix, StringComparison.OrdinalIgnoreCase))
        {
            throw new UnauthorizedAccessException($"路径越界，拒绝访问工单存储目录之外的位置：{normalizedRelativePath}");
        }

        // 防御符号链接越界逃逸
        string current = fullRoot;
        string[] segments = normalizedRelativePath.Split('/');
        for (int i = 0; i < segments.Length; i++)
        {
            current = Path.Combine(current, segments[i]);
            if (Directory.Exists(current))
            {
                DirectoryInfo di = new(current);
                if (!string.IsNullOrEmpty(di.LinkTarget))
                {
                    throw new UnauthorizedAccessException("工单存储空间不允许访问符号链接目录。");
                }
            }
            else if (File.Exists(current))
            {
                FileInfo fi = new(current);
                if (!string.IsNullOrEmpty(fi.LinkTarget))
                {
                    throw new UnauthorizedAccessException("工单存储空间不允许访问符号链接文件。");
                }
            }
        }

        return combined;
    }

    private static string AllocateUniqueTaskRelativePath(string taskDir, string subDir, string displayFileName, string mimeType)
    {
        string ext = Path.GetExtension(displayFileName);
        if (string.IsNullOrWhiteSpace(ext) && MimeExtensionMap.TryGetValue(mimeType, out string? mappedExt))
        {
            ext = mappedExt;
        }

        string safeExt = SanitizeSegment(ext, allowDot: true);
        if (safeExt.Length > 16)
        {
            safeExt = safeExt[..16];
        }

        string stem = Path.GetFileNameWithoutExtension(displayFileName);
        string safeStem = SanitizeSegment(stem, allowDot: false);
        if (string.IsNullOrWhiteSpace(safeStem))
        {
            safeStem = "file";
        }
        if (safeStem.Length > AttachmentConsts.MAX_STORAGE_NAME_BASE_LENGTH)
        {
            safeStem = safeStem[..AttachmentConsts.MAX_STORAGE_NAME_BASE_LENGTH];
        }

        string prefix = string.IsNullOrWhiteSpace(subDir) ? string.Empty : $"{subDir.Trim('/')}/";
        string candidate = NormalizeRelativePath($"{prefix}{safeStem}{safeExt}");
        string candidateFull = ResolvePathWithinTaskDir(taskDir, candidate);
        if (!File.Exists(candidateFull))
        {
            return candidate;
        }

        for (int i = 2; i < 1000; i++)
        {
            string indexed = NormalizeRelativePath($"{prefix}{safeStem}_{i}{safeExt}");
            if (!File.Exists(ResolvePathWithinTaskDir(taskDir, indexed)))
            {
                return indexed;
            }
        }

        string fallbackId = Guid.NewGuid().ToString("N")[..8];
        return NormalizeRelativePath($"{prefix}{safeStem}_{fallbackId}{safeExt}");
    }

    private static string GenerateAttachmentId()
    {
        return $"{AttachmentConsts.ATTACHMENT_ID_PREFIX}{Guid.NewGuid():N}"[..(AttachmentConsts.ATTACHMENT_ID_PREFIX.Length + 12)];
    }

    private static string NormalizeDisplayFileName(string? rawFileName, string? mimeType)
    {
        string baseName = string.IsNullOrWhiteSpace(rawFileName)
            ? "attachment"
            : Path.GetFileName(rawFileName.Trim());
        if (string.IsNullOrWhiteSpace(baseName))
        {
            baseName = "attachment";
        }

        if (string.IsNullOrEmpty(Path.GetExtension(baseName)) &&
            !string.IsNullOrWhiteSpace(mimeType) &&
            MimeExtensionMap.TryGetValue(mimeType.Trim(), out string? inferredExt))
        {
            baseName += inferredExt;
        }

        if (baseName.Length > AttachmentConsts.MAX_FILE_NAME_LENGTH)
        {
            string ext = Path.GetExtension(baseName);
            int maxStemLen = Math.Max(8, AttachmentConsts.MAX_FILE_NAME_LENGTH - ext.Length);
            string stem = Path.GetFileNameWithoutExtension(baseName);
            baseName = stem[..Math.Min(stem.Length, maxStemLen)] + ext;
        }

        return baseName;
    }

    public static string ResolveMimeType(string fileName, string? rawMimeType)
    {
        string? trimmed = string.IsNullOrWhiteSpace(rawMimeType) ? null : rawMimeType.Trim().Split(';')[0].Trim();
        if (!string.IsNullOrWhiteSpace(trimmed) &&
            !string.Equals(trimmed, AttachmentConsts.DEFAULT_MIME_TYPE, StringComparison.OrdinalIgnoreCase))
        {
            return trimmed;
        }

        string ext = Path.GetExtension(fileName);
        if (!string.IsNullOrWhiteSpace(ext) && ExtensionMimeMap.TryGetValue(ext, out string? mapped))
        {
            return mapped;
        }

        return trimmed ?? AttachmentConsts.DEFAULT_MIME_TYPE;
    }

    private static string BuildSafeStorageFileName(string attachmentId, string displayFileName, string mimeType)
    {
        string ext = Path.GetExtension(displayFileName);
        if (string.IsNullOrWhiteSpace(ext) && MimeExtensionMap.TryGetValue(mimeType, out string? mappedExt))
        {
            ext = mappedExt;
        }

        string safeExt = SanitizeSegment(ext, allowDot: true);
        if (safeExt.Length > 16)
        {
            safeExt = safeExt[..16];
        }

        string stem = Path.GetFileNameWithoutExtension(displayFileName);
        string safeStem = SanitizeSegment(stem, allowDot: false);
        if (string.IsNullOrWhiteSpace(safeStem))
        {
            safeStem = "file";
        }

        if (safeStem.Length > AttachmentConsts.MAX_STORAGE_NAME_BASE_LENGTH)
        {
            safeStem = safeStem[..AttachmentConsts.MAX_STORAGE_NAME_BASE_LENGTH];
        }

        return $"{attachmentId}_{safeStem}{safeExt}";
    }

    private static string SanitizeSegment(string input, bool allowDot)
    {
        if (string.IsNullOrEmpty(input))
        {
            return string.Empty;
        }

        StringBuilder sb = new(input.Length);
        char[] invalidChars = Path.GetInvalidFileNameChars();
        foreach (char ch in input)
        {
            if (char.IsControl(ch) || invalidChars.Contains(ch) || ch is '/' or '\\' or ':' or '*' or '?' or '"' or '<' or '>' or '|')
            {
                sb.Append('_');
                continue;
            }
            if (!allowDot && ch == '.')
            {
                sb.Append('_');
                continue;
            }
            if (char.IsWhiteSpace(ch))
            {
                sb.Append('_');
                continue;
            }
            sb.Append(ch);
        }

        return sb.ToString().Trim('_');
    }

    private static string? NormalizeCaption(string? caption)
    {
        if (string.IsNullOrWhiteSpace(caption))
        {
            return null;
        }

        string trimmed = caption.Trim();
        return trimmed.Length > AttachmentConsts.MAX_CAPTION_LENGTH
            ? trimmed[..AttachmentConsts.MAX_CAPTION_LENGTH]
            : trimmed;
    }

    private static List<string> NormalizeIds(IReadOnlyList<string>? ids)
    {
        if (ids is null || ids.Count == 0)
        {
            return [];
        }

        return ids
            .Where(s => !string.IsNullOrWhiteSpace(s))
            .Select(s => s.Trim())
            .Distinct(StringComparer.Ordinal)
            .ToList();
    }

    private static List<string> NormalizePaths(IReadOnlyList<string>? paths)
    {
        if (paths is null || paths.Count == 0)
        {
            return [];
        }

        return paths
            .Where(s => !string.IsNullOrWhiteSpace(s))
            .Select(s => s.Trim())
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();
    }
}
