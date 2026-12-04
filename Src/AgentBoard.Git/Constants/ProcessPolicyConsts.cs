namespace AgentBoard.Git.Constants;

/// <summary>
/// 测试与构建进程资源限制与亲和性策略常量。
/// </summary>
public static class ProcessPolicyConsts
{
    public const int MAX_AFFINITY_MASK_BITS = 63;
    public const int RELATION_PROCESSOR_CORE = 0;
    public const int ERROR_INSUFFICIENT_BUFFER = 122;
    public const int XUNIT_DEFAULT_MAX_PARALLEL_THREADS = 8;
    public const int MIN_PARALLEL_PAIR_BUDGET_CORES = 6;
    public const int PHYSICS_PAIR_DEDICATED_CORES = 2;
    public const int PHYSICS_PAIR_START_OFFSET = 0;
    public const int LOGIC_PAIR_START_OFFSET = 2;
    public const string PARALLEL_BATCH_BUILD_AND_GUARD = "build-and-guard";
    public const string PARALLEL_BATCH_PHYSICS_AND_LOGIC = "physics-and-logic";
    public const string VBCSCOMPILER_TTL_SECONDS = "120";
    public const string SHARED_COMPILATION_ID_PREFIX = "agentboard-m";
    public const string DOTNET_BUILD_SUBCOMMAND = "build";
    public const string DOTNET_TEST_SUBCOMMAND = "test";
    public static readonly string[] TEST_HOST_EXE_NAMES = ["testhost.exe", "testhost.x86.exe"];
    public static readonly string[] SHELL_EXECUTABLE_NAMES = ["pwsh", "powershell", "cmd", "bash", "sh"];
}
