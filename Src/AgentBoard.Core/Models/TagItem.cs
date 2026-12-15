using AgentBoard.Core.Constants;

namespace AgentBoard.Core.Models;

public sealed class TagItem
{
    public long Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public long? ParentId { get; set; }
    public string Color { get; set; } = BoardCoreConsts.DEFAULT_TAG_COLOR;
    public string Description { get; set; } = string.Empty;
    public string? DefaultModel { get; set; }
    public string? DefaultVerifyPreset { get; set; }
    public bool? DefaultRequireWalkthrough { get; set; }
    public string? DefaultWorkflowId { get; set; }
    public Dictionary<string, string>? DefaultWorkflowInputs { get; set; }
    public string? PromptHint { get; set; }
    public int SortOrder { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
    public DateTimeOffset UpdatedAtUtc { get; set; }
}
