namespace AgentBoard.Core.Constants;

/// <summary>
/// 合并队列不相交路径绕行策略的共享高耦合文件常量。
/// </summary>
public static class MergeBypassConsts
{
    public static readonly string[] SHARED_HIGH_COUPLING_EXTENSIONS =
    [
        ".sln",
        ".slnx",
        ".csproj",
        ".props",
        ".targets"
    ];

    public static readonly string[] SHARED_HIGH_COUPLING_EXACT_PATHS =
    [
        "global.json",
        ".agentboard.json",
        "tools/testaffinity.json",
        "tools/codehealthbaseline.json",
        "tools/testingbudget.json"
    ];
}
