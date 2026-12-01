using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Storage;

public interface ITaskMessageRepository
{
    long InsertMessage(TaskMessage message);
    IReadOnlyList<TaskMessage> GetMessages(long taskId, bool unreadOnly = false, int limit = 200);
    IReadOnlyDictionary<long, int> GetUnreadCountsByTask();
    int MarkMessagesRead(long taskId, IReadOnlyList<long>? messageIds, DateTimeOffset atUtc);
    int MarkMessagesAcked(long taskId, IReadOnlyList<long>? messageIds, DateTimeOffset atUtc);
    IReadOnlyList<TaskMessage> GetUnreadByKind(long taskId, Enum_MessageKind kind);
}
