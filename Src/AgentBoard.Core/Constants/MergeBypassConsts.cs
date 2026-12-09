namespace AgentBoard.Core.Constants;

/// <summary>
/// 合并队列不相交路径绕行策略的通用共享高耦合文件常量（支持多语言工程清单）。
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
        "package.json",
        "package-lock.json",
        "pnpm-lock.yaml",
        "cargo.toml",
        "cargo.lock",
        "pyproject.toml",
        "go.mod",
        "go.sum"
    ];
}
