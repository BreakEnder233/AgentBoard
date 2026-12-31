using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

public sealed class TaskMessageService
{
    private readonly ITaskRepository _taskRepository;
    private readonly ITaskMessageRepository _messageRepository;
    private readonly BoardChangeNotifier _notifier;
    private readonly TaskAttachmentService? _attachmentService;
    private readonly Lock _consumeLock = new();

    /// <summary>工单信箱写入新消息后触发，供调度/唤醒协调器处理父单请示或离线等待会话唤醒。</summary>
    public event Action<TaskMessage, TaskItem>? MessageSent;

    public TaskMessageService(
        ITaskRepository taskRepository,
        ITaskMessageRepository messageRepository,
        BoardChangeNotifier notifier,
        TaskAttachmentService? attachmentService = null)
    {
        _taskRepository = taskRepository;
        _messageRepository = messageRepository;
        _notifier = notifier;
        _attachmentService = attachmentService;
    }

    public TaskMessage SendMessage(long targetTaskId, SendTaskMessageRequest request)
    {
        bool hasContent = !string.IsNullOrWhiteSpace(request.Content);
        bool hasAttachments = (request.AttachmentIds is { Count: > 0 }) || (request.AttachmentPaths is { Count: > 0 });
        if (!hasContent && !hasAttachments)
        {
            throw new ArgumentException("消息内容和附件不能同时为空。", nameof(request));
        }

        if (hasAttachments && _attachmentService is null)
        {
            throw new InvalidOperationException("附件服务未启用，无法发送带附件的消息。");
        }

        TaskItem target = _taskRepository.GetTask(targetTaskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{targetTaskId}。");

        if (hasAttachments)
        {
            _attachmentService!.ValidateBeforeMessageSend(request.AttachmentIds, request.AttachmentPaths);
        }

        TaskMessage message = new()
        {
            TaskId = target.Id,
            FromTaskId = request.FromTaskId,
            FromSessionId = string.IsNullOrWhiteSpace(request.FromSessionId) ? null : request.FromSessionId.Trim(),
            SenderRole = request.SenderRole,
            Kind = request.Kind,
            Content = hasContent ? request.Content.Trim() : string.Empty,
            CreatedAtUtc = DateTimeOffset.UtcNow
        };

        _messageRepository.InsertMessage(message);

        if (hasAttachments)
        {
            IReadOnlyList<TaskAttachment> attached = _attachmentService!.AttachToMessage(
                target.Id,
                message.Id,
                request.AttachmentIds,
                request.AttachmentPaths);
            message.Attachments = [.. attached];
        }

        string senderLabel = request.SenderRole == Enum_MessageSenderRole.User
            ? "用户"
            : request.FromTaskId.HasValue ? $"工单 #{request.FromTaskId.Value}" : "Agent";
        string preview = BuildEventPreview(message);
        _taskRepository.AppendEvent(
            target.Id,
            Enum_EventKind.MessageSent,
            $"收到来自 {senderLabel} 的消息（{message.Kind}）",
            preview);

        _notifier.NotifyChanged($"task_message:{target.Id}");
        if (MessageSent is not null)
        {
            try
            {
                MessageSent.Invoke(message, target);
            }
            catch
            {
                // 唤醒回调异常不阻断消息持久化。
            }
        }

        return message;
    }

    public IReadOnlyList<TaskMessage> GetMessages(long taskId, bool unreadOnly = false, int limit = BoardCoreConsts.DEFAULT_MESSAGE_LIMIT)
    {
        IReadOnlyList<TaskMessage> messages = _messageRepository.GetMessages(taskId, unreadOnly, limit);
        PopulateMessageAttachments(taskId, messages);
        return messages;
    }

    public IReadOnlyDictionary<long, int> GetUnreadCountsByTask()
    {
        return _messageRepository.GetUnreadCountsByTask();
    }

    public IReadOnlyList<TaskMessage> ConsumeUnreadMessages(long taskId, bool markAcked = false)
    {
        IReadOnlyList<TaskMessage> unread = [];
        lock (_consumeLock)
        {
            if (_messageRepository is SqliteTaskMessageRepository sqliteMessageRepo)
            {
                DateTimeOffset now = DateTimeOffset.UtcNow;
                if (_taskRepository is ISqliteTransactionScope scope && sqliteMessageRepo.SharesTransactionScope(scope))
                {
                    _taskRepository.ExecuteInTransaction(() =>
                    {
                        unread = sqliteMessageRepo.ConsumeUnreadMessagesAtomic(taskId, markAcked, now);
                    });
                }
                else
                {
                    // 独立构造（未共享 ISqliteTransactionScope）时在 SqliteTaskMessageRepository 内使用单连接本地事务，
                    // 避免 Cache=Shared 双连接自死锁并保持原子读取+标已读语义。
                    unread = sqliteMessageRepo.ConsumeUnreadMessagesAtomic(taskId, markAcked, now);
                }
            }
            else
            {
                _taskRepository.ExecuteInTransaction(() =>
                {
                    unread = _messageRepository.GetMessages(taskId, unreadOnly: true);
                    if (unread.Count == 0)
                    {
                        return;
                    }

                    DateTimeOffset now = DateTimeOffset.UtcNow;
                    List<long> ids = unread.Select(m => m.Id).ToList();
                    if (markAcked)
                    {
                        _messageRepository.MarkMessagesAcked(taskId, ids, now);
                    }
                    else
                    {
                        _messageRepository.MarkMessagesRead(taskId, ids, now);
                    }
                });
            }
        }

        if (unread.Count == 0)
        {
            return unread;
        }

        PopulateMessageAttachments(taskId, unread);
        _notifier.NotifyChanged($"task_messages_read:{taskId}");
        return unread;
    }

    public int AcknowledgeMessages(long taskId, IReadOnlyList<long>? messageIds = null)
    {
        int updated = _messageRepository.MarkMessagesAcked(taskId, messageIds, DateTimeOffset.UtcNow);
        if (updated > 0)
        {
            _notifier.NotifyChanged($"task_messages_acked:{taskId}");
        }
        return updated;
    }

    public int MarkAllMessagesRead(long taskId)
    {
        int updated = _messageRepository.MarkMessagesRead(taskId, messageIds: null, DateTimeOffset.UtcNow);
        if (updated > 0)
        {
            _notifier.NotifyChanged($"task_messages_read:{taskId}");
        }
        return updated;
    }

    public int MarkMessagesRead(long taskId, IEnumerable<long> messageIds)
    {
        if (messageIds is null)
        {
            return 0;
        }

        List<long> ids = messageIds.Where(id => id > 0).Distinct().ToList();
        if (ids.Count == 0)
        {
            return 0;
        }

        int updated = _messageRepository.MarkMessagesRead(taskId, ids, DateTimeOffset.UtcNow);
        if (updated > 0)
        {
            _notifier.NotifyChanged($"task_messages_read:{taskId}");
        }

        return updated;
    }

    public IReadOnlyList<TaskMessage> GetUnackedInstructions(long taskId)
    {
        IReadOnlyList<TaskMessage> instructions = _messageRepository.GetUnreadByKind(taskId, Enum_MessageKind.Instruction);
        PopulateMessageAttachments(taskId, instructions);
        return instructions;
    }

    private void PopulateMessageAttachments(long taskId, IReadOnlyList<TaskMessage> messages)
    {
        if (_attachmentService is null || messages.Count == 0)
        {
            return;
        }

        IReadOnlyDictionary<long, List<TaskAttachment>> grouped = _attachmentService.GetMessageAttachmentsGroupedByMessageId(taskId);
        if (grouped.Count == 0)
        {
            return;
        }

        foreach (TaskMessage msg in messages)
        {
            if (grouped.TryGetValue(msg.Id, out List<TaskAttachment>? list))
            {
                msg.Attachments = [.. list];
            }
        }
    }

    private static string BuildEventPreview(TaskMessage message)
    {
        string textPart = message.Content.Length > 120 ? message.Content[..120] + "..." : message.Content;
        if (message.Attachments.Count == 0)
        {
            return textPart;
        }

        string names = string.Join("、", message.Attachments.Take(3).Select(a => a.FileName));
        if (message.Attachments.Count > 3)
        {
            names += $" 等 {message.Attachments.Count} 个文件";
        }
        string attSummary = $"[附件×{message.Attachments.Count}: {names}]";
        return string.IsNullOrWhiteSpace(textPart) ? attSummary : $"{textPart} {attSummary}";
    }
}
