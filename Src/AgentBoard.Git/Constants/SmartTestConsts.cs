namespace AgentBoard.Git.Constants;

/// <summary>
/// 智能测试裁剪、目录亲和与分片规划使用的常量。
/// </summary>
public static class SmartTestConsts
{
    public const string CORE_TESTS_PROJECT_REL = "Engine/tests/GalaxyBox.Core.Tests/GalaxyBox.Core.Tests.csproj";
    public const string CORE_TESTS_ROOT_REL = "Engine/tests/GalaxyBox.Core.Tests";
    public const string TEST_AFFINITY_REL = "Tools/Testing/TestAffinity.json";
    public const string AGENT_BOARD_SLN_REL = "Tools/AgentBoard/AgentBoard.sln";
    public const string TEST_GUARD_SLN_REL = "Tools/TestGuard/TestGuard.sln";
    public const string ENGINE_SLN_REL = "Engine/GalaxyBox.sln";
    public const string GODOT_CSPROJ_REL = "Godot/galaxy-box/GalaxyBox.csproj";

    public const string CORE_TESTS_NAMESPACE_PREFIX = "GalaxyBox.Core.Tests.";
    public const string ARCHITECTURE_TESTS_FILTER = "FullyQualifiedName~GalaxyBox.Core.Tests.ArchitectureTests";
    public const string ISOLATION_PHYSICS_FILTER = "Isolation=Physics";
    public const string ISOLATION_SERVER_FILTER = "Isolation=Server";
    public const string ISOLATION_NOT_PHYSICS_FILTER = "Isolation!=Physics";
    public const string ISOLATION_NOT_SERVER_FILTER = "Isolation!=Server";

    public const string ENGINE_BUILD_DISPLAY_COMMAND = "dotnet build Engine/GalaxyBox.sln";
    public const string GODOT_BUILD_DISPLAY_COMMAND = "dotnet build Godot/galaxy-box/GalaxyBox.csproj";
    public const string TEST_GUARD_SCRIPT_MARKER = "RunTestGuard.ps1";
    public const string TEST_GUARD_EXE_MARKER = "TestGuard";
    public const string DOTNET_BUILD_PREFIX = "dotnet build";
    public const string DOTNET_TEST_SUBCOMMAND = "test";
    public const string DOTNET_BUILD_SUBCOMMAND = "build";

    public const string SERVER_DIR_NAME = "Server";
    public const string HARNESS_DIR_NAME = "Harness";
    public const string PHYSICS_DIR_NAME = "Physics";
    public const string ENVIRONMENT_PHYSICS_DIR_NAME = "EnvironmentPhysics";
    public const string TEST_FILE_SUFFIX = "Tests.cs";

    public const string GODOT_PATH_PREFIX = "Godot/";
    public const string TOOLS_PATH_PREFIX = "Tools/";
    public const string TOOLS_AGENTBOARD_PREFIX = "Tools/AgentBoard/";
    public const string TOOLS_TESTGUARD_PREFIX = "Tools/TestGuard/";
    public const string ENGINE_TESTS_PREFIX = "Engine/tests/";
    public const string ENGINE_CORE_TESTS_PREFIX = "Engine/tests/GalaxyBox.Core.Tests/";
    public const string ENGINE_MODDING_TESTMOD_PREFIX = "Engine/tests/GalaxyBox.Modding.TestMod/";
    public const string ENGINE_SRC_PREFIX = "Engine/src/";
    public const string CONTENT_VANILLA_PREFIX = "content/vanilla/";
    public const string ENGINE_VANILLA_PREFIX = "Engine/src/GalaxyBox.Vanilla/";
    public const string ENGINE_SERVER_PREFIX = "Engine/src/GalaxyBox.Server/";
    public const string ENGINE_CONTENT_CLI_PREFIX = "Engine/src/GalaxyBox.ContentCli/";
    public const string ENGINE_TEST_CONTENT_PREFIX = "Engine/src/GalaxyBox.Vanilla.TestContent/";

    public const string PROJECT_CORE = "GalaxyBox.Core";
    public const string PROJECT_PHYSICS = "GalaxyBox.Physics";
    public const string PROJECT_NET = "GalaxyBox.Net";
    public const string PROJECT_LOCALIZATION = "GalaxyBox.Localization";
    public const string PROJECT_CLIENT_TEXT = "GalaxyBox.ClientText";
    public const string PROJECT_EDITOR_CORE = "GalaxyBox.Editor.Core";
    public const string PROJECT_VANILLA_TEST_CONTENT = "GalaxyBox.Vanilla.TestContent";
    public const string PROJECT_CONTENT_CLI = "GalaxyBox.ContentCli";
    public const string PROJECT_SERVER = "GalaxyBox.Server";
    public const string PROJECT_SERVER_HOSTING = "GalaxyBox.Server.Hosting";

    public const string JSON_ALIASES = "aliases";
    public const string JSON_SERVER_HOSTING_SUBDIR_ALIASES = "serverHostingSubdirAliases";

    public const string CSPROJ_EXTENSION = ".csproj";
    public const string SLN_EXTENSION = ".sln";
    public const string XUNIT_RUNNER_FILE = "xunit.runner.json";
    public const string DIRECTORY_BUILD_PREFIX = "Directory.Build.";

    public static readonly string[] IGNORED_TEST_FOLDERS = ["bin", "obj", "TestResults", "Harness"];
    public static readonly string[] NON_SERVER_SHARD1_DIRS = ["Net", "Client", "Localization"];
    public static readonly string[] NON_SERVER_SHARD2_DIRS = ["Content", "TestContent", "Modding", "Profiles", "Generation"];
    public static readonly string[] ZERO_CORE_IMPACT_ROOT_PREFIXES = ["Docs/", "Godot/", "Tools/", "Temp/", ".agents/", ".github/"];
    public static readonly string[] ZERO_CORE_IMPACT_ROOT_FILES = [".agentboard.json", ".gitignore", ".editorconfig"];

    public static readonly string[] PHYSICS_BEARING_DIRS =
    [
        "Physics",
        "EnvironmentPhysics",
        "Generation",
        "Net",
        "Rpg",
        "Server",
        "Subgrids",
        "Trees"
    ];

    public static readonly string[] SERVER_ISOLATION_BEARING_DIRS =
    [
        "Audio",
        "Content",
        "Editor",
        "Items",
        "Modding",
        "Net",
        "Objects",
        "PostProcess",
        "Profiles",
        "Research",
        "Rpg",
        "Saves",
        "Spatial",
        "StarMap",
        "TestContent",
        "Trees"
    ];
}
