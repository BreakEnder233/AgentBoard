namespace AgentBoard.Core.Constants;

public static class BoardCoreConsts
{
    public const string DEFAULT_CONFIG_FILE_NAME = ".agentboard.json";
    public const string DEFAULT_DATA_RELATIVE_DIR = "local/agent-board";
    public const string DEFAULT_DATABASE_FILE_NAME = "agent-board.db";
    public const string DEFAULT_WORKTREE_ROOT_RELATIVE = "../.agentboard-worktrees";
    public const string DEFAULT_BASE_BRANCH = "main";
    public const string DEFAULT_REMOTE_NAME = "origin";
    public const string DEFAULT_ADAPTER_NAME = "antigravity";
    public const string DEFAULT_MODEL_NAME = "pro";
    public const string DEFAULT_HOST = "127.0.0.1";
    public const int DEFAULT_PORT = 18490;
    public const int DEFAULT_MAX_CONCURRENCY = 2;
    public const int DEFAULT_MAX_MERGE_RETRIES = 2;
    public const int DEFAULT_PRIORITY = 50;
    public const int MIN_PRIORITY = 0;
    public const int MAX_PRIORITY = 1000;
    public const int DEFAULT_EVENT_LIMIT = 200;
    public const int MAX_TITLE_LENGTH = 200;
    public const string TASK_BRANCH_PREFIX = "task/t-";
    public const string WORKTREE_FOLDER_PREFIX = "t-";
    public const string VERIFY_PRESET_DEFAULT = "default";
    public const string VERIFY_PRESET_SKIP = "skip";
}
