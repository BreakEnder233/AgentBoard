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

    public TaskMessageService(
        ITaskRepository taskRepository,
        ITaskMessageRepository messageRepository,
        BoardChangeNotifier notifier)
    {
        _taskRepository = taskRepository;
        _messageRepository = messageRepository;
        _notifier = notifier;
    }

    public TaskMessage SendMessage(long targetTaskId, SendTaskMessageRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Content))
        {
            throw new ArgumentException("消息内容不能为空。", nameof(request));
        }

        TaskItem target = _taskRepository.GetTask(targetTaskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{targetTaskId}。");

        TaskMessage message = new()
        {
            TaskId = target.Id,
            FromTaskId = request.FromTaskId,
            FromSessionId = string.IsNullOrWhiteSpace(request.FromSessionId) ? null : request.FromSessionId.Trim(),
            SenderRole = request.SenderRole,
            Kind = request.Kind,
            Content = request.Content.Trim(),
            CreatedAtUtc = DateTimeOffset.UtcNow
        };

        _messageRepository.InsertMessage(message);

        string senderLabel = request.SenderRole == Enum_MessageSenderRole.User
            ? "用户"
            : request.FromTaskId.HasValue ? $"工单 #{request.FromTaskId.Value}" : "Agent";
        string preview = message.Content.Length > 120 ? message.Content[..120] + "..." : message.Content;
        _taskRepository.AppendEvent(
            target.Id,
            Enum_EventKind.MessageSent,
            $"收到来自 {senderLabel} 的消息（{message.Kind}）",
            preview);

        _notifier.NotifyChanged($"task_message:{target.Id}");
        return message;
    }

    public IReadOnlyList<TaskMessage> GetMessages(long taskId, bool unreadOnly = false, int limit = BoardCoreConsts.DEFAULT_MESSAGE_LIMIT)
    {
        return _messageRepository.GetMessages(taskId, unreadOnly, limit);
    }

    public IReadOnlyDictionary<long, int> GetUnreadCountsByTask()
    {
        return _messageRepository.GetUnreadCountsByTask();
    }

    public IReadOnlyList<TaskMessage> ConsumeUnreadMessages(long taskId, bool markAcked = false)
    {
        IReadOnlyList<TaskMessage> unread = _messageRepository.GetMessages(taskId, unreadOnly: true);
        if (unread.Count == 0)
        {
            return unread;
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

    public IReadOnlyList<TaskMessage> GetUnackedInstructions(long taskId)
    {
        return _messageRepository.GetUnreadByKind(taskId, Enum_MessageKind.Instruction);
    }
}
