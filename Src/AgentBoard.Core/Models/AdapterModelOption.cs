namespace AgentBoard.Core.Models;

public sealed class AdapterModelOption
{
    public string AdapterName { get; set; } = string.Empty;
    public string ModelId { get; set; } = string.Empty;
    public string DisplayName { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Source { get; set; } = "builtin";
    public bool IsCustom { get; set; }
    public int SortOrder { get; set; }
}
