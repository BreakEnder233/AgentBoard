namespace AgentBoard.Core.Constants;

public sealed record DefaultTagDefinition(
    string Name,
    string Color,
    string Description,
    int SortOrder,
    IReadOnlyList<DefaultTagDefinition>? Children = null);

public static class DefaultTagCatalog
{
    public static IReadOnlyList<DefaultTagDefinition> Items { get; } =
    [
        new("协调", "#6a4ca8", "一般用于父单", 10),
        new("探索", "#1b7a78", "一般用于可行性探索", 20),
        new("文档", "#5d6670", string.Empty, 30),
        new("程序", "#2b6cb0", string.Empty, 40,
        [
            new("编码", "#3b82c4", string.Empty, 10),
            new("BUG", "#b83232", string.Empty, 20)
        ]),
        new("艺术", "#a63a6e", string.Empty, 50,
        [
            new("美术", "#c2487f", string.Empty, 10),
            new("音乐", "#8b4699", string.Empty, 20),
            new("音效", "#b5537a", string.Empty, 30),
            new("导演", "#8f305a", string.Empty, 40)
        ]),
        new("策划", "#c86428", string.Empty, 60,
        [
            new("关卡", "#d47a34", string.Empty, 10),
            new("数值", "#b47b2b", "用于数值设计、验证", 20),
            new("系统", "#9e5a2b", "一般用于独立系统设计", 30)
        ]),
        new("QA", "#2e8555", string.Empty, 70,
        [
            new("验证", "#3a9966", string.Empty, 10),
            new("回归", "#246e48", string.Empty, 20)
        ])
    ];
}
