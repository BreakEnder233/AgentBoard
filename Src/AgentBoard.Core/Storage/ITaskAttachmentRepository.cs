using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Storage;

public interface ITaskAttachmentRepository
{
    void InsertAttachment(TaskAttachment attachment);
    TaskAttachment? GetAttachment(string attachmentId);
    TaskAttachment? GetTaskAttachmentByRelativePath(long taskId, string relativePath);
    IReadOnlyList<TaskAttachment> GetTaskAttachments(long taskId);
    IReadOnlyList<TaskAttachment> GetMessageAttachmentsByTask(long taskId);
    IReadOnlyList<TaskAttachment> GetMessageAttachments(long messageId);
    IReadOnlyDictionary<long, int> GetAttachmentCountsByTask();
    bool UpdateOwner(string attachmentId, long? taskId, long? messageId, Enum_AttachmentOwnerKind ownerKind);
    bool UpdateAttachmentStorageAndContent(TaskAttachment attachment);
    bool DeleteAttachment(string attachmentId);
    int CountBySha256(string sha256);
}
