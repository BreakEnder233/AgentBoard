namespace AgentBoard.Core.Constants;

public static class UserConfigConsts
{
    public const string USER_HOME_ENV_VAR = "AGENTBOARD_HOME";
    public const string DEFAULT_USER_DIR_NAME = ".agentboard";
    public const string USER_CONFIG_FILE_NAME = "user-config.json";
    public const string REPOS_DATA_SUBDIR = "repos";
    public const string GLOBAL_LOGS_SUBDIR = "logs";
    public const string GLOBAL_TEST_LOGS_SUBDIR = "test-logs";
    public const string OLD_RUNTIME_SUBDIR = "old-runtime";
    public const string APP_SUBDIR = "app";
    public const string UPDATES_SUBDIR = "updates";
    public const string DEFAULT_UPDATE_REPO_SLUG = "BreakEnder233/AgentBoard";
    public const string DEFAULT_UPDATE_FEED_URL = "https://github.com/BreakEnder233/AgentBoard/releases/latest/download/manifest.json";
    public const string ADAPTER_AUTO = "auto";
    public const string ADAPTER_TIER = "tier";
    public const string MODEL_TIER_PRO = "pro";
    public const string MODEL_TIER_FLASH = "flash";
    public const string MODEL_TIER_LITE = "lite";
    public const int REPO_ID_HASH_LENGTH = 8;
    public const int MAX_REPO_SLUG_LENGTH = 28;
    public const int CURRENT_CONFIG_VERSION = 1;
}
