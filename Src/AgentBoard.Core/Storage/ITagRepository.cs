using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Storage;

public interface ITagRepository
{
    IReadOnlyList<TagItem> GetAllTags();
    TagItem? GetTag(long tagId);
    long InsertTag(TagItem tag);
    void UpdateTag(TagItem tag);
    void DeleteTag(long tagId, Enum_TagDeletePolicy policy);
    bool IsDefaultTagsSeeded();
    void MarkDefaultTagsSeeded();
}
