namespace AgentBoard.Git.Constants;

/// <summary>
/// 常驻合并槽与工单 Worktree 复用池及产物卫生清理常量。
/// </summary>
public static class WorktreePoolConsts
{
    public const string POOL_FOLDER_PREFIX = "pool-";
    public const string POOL_META_FOLDER = ".pool-meta";
    public const string META_FILE_EXTENSION = ".json";
    public const string META_TEMP_FILE_EXTENSION = ".tmp";
    public const string MERGE_SLOT_NAME = "_merge";
    public const string BROKEN_MERGE_FOLDER_PREFIX = "_merge.broken.";
    public const int MIN_AUTO_POOL_SIZE = 4;
    public const int AUTO_POOL_EXTRA_SLOTS = 2;

    public const string GIT_FILE_NAME = ".git";
    public const string GIT_DIR_PREFIX = "gitdir:";
    public const string GIT_WORKTREES_FOLDER = "worktrees";
    public const string INDEX_LOCK_FILE_NAME = "index.lock";
    public const string DETACHED_HEAD_MARKER = "HEAD";

    public const string ENGINE_DIR_NAME = "Engine";
    public const string ENGINE_TESTS_DIR_NAME = "tests";
    public const string GODOT_DIR_NAME = "Godot";
    public const string GODOT_SUBDIR_NAME = ".godot";
    public const string GODOT_MONO_SUBDIR_NAME = "mono";
    public const string GODOT_TEMP_SUBDIR_NAME = "temp";
    public const string BIN_DIR_NAME = "bin";
    public const string OBJ_DIR_NAME = "obj";
    public const string CONTENT_DIR_NAME = "content";
    public const string TEST_CONTENT_DIR_NAME = "TestContent";
    public const string TEST_RESULTS_DIR_NAME = "TestResults";
    public const string TEMP_DIR_NAME = "Temp";
    public const string LOCAL_DIR_NAME = "local";
    public const string SAVES_DIR_NAME = "saves";
    public const string TEST_HOST_EXE_SEARCH_PATTERN = "testhost*.exe";

    public const string CSPROJ_EXTENSION = ".csproj";
    public const string SLN_EXTENSION = ".sln";
    public const string SLNX_EXTENSION = ".slnx";
    public const string DIRECTORY_BUILD_PREFIX = "Directory.Build.";
    public const string GLOBAL_JSON_FILE_NAME = "global.json";
    public const string GODOT_PATH_PREFIX = "Godot/";
    public const string CS_EXTENSION = ".cs";
    public const string GIT_DIFF_DELETE_STATUS = "D";
    public const string GIT_DIFF_RENAME_STATUS_PREFIX = "R";

    public static readonly string[] ROOT_RUNTIME_DIRS =
    [
        TEST_RESULTS_DIR_NAME,
        TEMP_DIR_NAME,
        LOCAL_DIR_NAME,
        SAVES_DIR_NAME
    ];
}
