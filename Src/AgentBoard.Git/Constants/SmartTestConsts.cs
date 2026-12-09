namespace AgentBoard.Git.Constants;

/// <summary>
/// 智能测试裁剪、目录发现与分片规划使用的通用常量（不含任何特定项目硬编码）。
/// </summary>
public static class SmartTestConsts
{
    public const string DOTNET_BUILD_PREFIX = "dotnet build";
    public const string DOTNET_TEST_SUBCOMMAND = "test";
    public const string DOTNET_BUILD_SUBCOMMAND = "build";

    public const string CSPROJ_EXTENSION = ".csproj";
    public const string SLN_EXTENSION = ".sln";
    public const string SLNX_EXTENSION = ".slnx";
    public const string XUNIT_RUNNER_FILE = "xunit.runner.json";
    public const string DIRECTORY_BUILD_PREFIX = "Directory.Build.";

    public static readonly string[] DEFAULT_IGNORED_TEST_FOLDERS = ["bin", "obj", "TestResults", "node_modules", "__pycache__"];
    public static readonly string[] DEFAULT_ZERO_IMPACT_FILES = [".agentboard.json", ".gitignore", ".editorconfig"];
}
