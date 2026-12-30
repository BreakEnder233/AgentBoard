namespace AgentBoard.Core.Models;

public sealed class HydratedContextSnippet
{
    public required string RelativePath { get; init; }
    public required string OriginalRef { get; init; }
    public int StartLine { get; init; }
    public int EndLine { get; init; }
    public int TotalFileLines { get; init; }
    public string? SymbolName { get; init; }
    public string? Note { get; init; }
    public string Language { get; init; } = string.Empty;
    public string Content { get; init; } = string.Empty;
    public int ContentBytes { get; init; }
    public bool Truncated { get; init; }
    public bool IsIndexOnly { get; init; }
}

public sealed class DeferredContextRef
{
    public required string OriginalRef { get; init; }
    public string? RelativePath { get; init; }
    public string? Note { get; init; }
    public required string Reason { get; init; }
}

public sealed class HydratedContextPack
{
    public static HydratedContextPack Empty { get; } = new();

    public IReadOnlyList<HydratedContextSnippet> Snippets { get; init; } = [];
    public IReadOnlyList<DeferredContextRef> DeferredRefs { get; init; } = [];
    public int TotalBytes { get; init; }
    public bool BudgetTruncated { get; init; }
    public string? DiskPackPath { get; init; }
    public int DiskPackBytes { get; init; }

    public bool HasContent => Snippets.Count > 0 || DeferredRefs.Count > 0 || !string.IsNullOrWhiteSpace(DiskPackPath);
}
