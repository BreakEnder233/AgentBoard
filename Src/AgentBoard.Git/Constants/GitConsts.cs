namespace AgentBoard.Git.Constants;

public static class GitConsts
{
    public const string GIT_EXECUTABLE = "git";
    public const string SVN_EXECUTABLE = "svn";
    public const string DOTNET_EXECUTABLE = "dotnet";
    public const string MERGE_WORKTREE_FOLDER = "_merge";
    public const string SMART_TEST_TOKEN = "@smart-test";
    public const string SMART_TEST_FULL_TOKEN = "@smart-test:full";
    public const string SMART_DOTNET_TEST_TOKEN = "@smart-dotnet-test";
    public const string SMART_DOTNET_TEST_FULL_TOKEN = "@smart-dotnet-test:full";
    public const string VERIFY_PRESET_DOCS_ONLY = "docs-only";
    public const string REUSABLE_MERGE_LOG_TAG = "[验证复用]";
    public const string DOCS_PATH_PREFIX = "Docs/";
    public const string TEMP_PATH_PREFIX = "Temp/";
    public const string MARKDOWN_EXTENSION = ".md";
    public const int DEFAULT_GIT_TIMEOUT_SECONDS = 120;
    public const int DEFAULT_VERIFY_TIMEOUT_SECONDS = 900;
    public const int MAX_LOG_SNIPPET_LENGTH = 8000;
    public static readonly string[] NON_FAST_FORWARD_PUSH_MARKERS =
    [
        "non-fast-forward",
        "fetch first",
        "[rejected]",
        "cannot lock ref",
        "Updates were rejected"
    ];
}
