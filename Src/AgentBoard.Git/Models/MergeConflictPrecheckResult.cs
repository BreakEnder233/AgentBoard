namespace AgentBoard.Git.Models;

/// <summary>
/// 测试前无损内存三方合并（git merge-tree）冲突预检结果。
/// </summary>
public sealed class MergeConflictPrecheckResult
{
    public bool HasConflicts { get; init; }
    public string? BaseRef { get; init; }
    public IReadOnlyList<string> ConflictingFiles { get; init; } = [];
    public string? Summary { get; init; }

    public static MergeConflictPrecheckResult NoConflict(string? baseRef = null)
    {
        return new MergeConflictPrecheckResult
        {
            HasConflicts = false,
            BaseRef = baseRef
        };
    }
}
