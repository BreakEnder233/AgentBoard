namespace AgentBoard.Git.Models;

/// <summary>
/// Git 改动面分类结果，决定构建裁剪与测试分片策略。
/// </summary>
public sealed class ChangedScopeClassification
{
    public bool FallbackToFull { get; set; }
    public bool HasCoreTestImpact { get; set; }
    public bool HasEngineSourceOrContentChange { get; set; }
    public bool HasBroadTestSupportChange { get; set; }
    public bool NeedsAgentBoardTests { get; set; }
    public bool NeedsTestGuardTests { get; set; }
    public bool IsPureDocsOnly { get; set; }
    public bool IsGodotAndDocsOnly { get; set; }
    public bool IsAgentBoardAndDocsOnly { get; set; }
    public bool IsTestGuardAndDocsOnly { get; set; }
    public bool IsToolsOnly { get; set; }
    public bool IsNonGodotEngineAndDocsOnly { get; set; }
    public HashSet<string> SelectedDirs { get; } = new(StringComparer.OrdinalIgnoreCase);
    public HashSet<string> TestOnlyClassNames { get; } = new(StringComparer.OrdinalIgnoreCase);
}
