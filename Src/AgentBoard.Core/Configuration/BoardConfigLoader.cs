using System.Text.Json;
using AgentBoard.Core.Constants;

namespace AgentBoard.Core.Configuration;

public static class BoardConfigLoader
{
    private static readonly JsonSerializerOptions SerializerOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        ReadCommentHandling = JsonCommentHandling.Skip,
        AllowTrailingCommas = true
    };

    public static BoardProjectConfig Load(string repositoryRoot, string? explicitConfigPath = null)
    {
        string fullRepoRoot = Path.GetFullPath(repositoryRoot);
        string configPath = string.IsNullOrWhiteSpace(explicitConfigPath)
            ? Path.Combine(fullRepoRoot, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME)
            : Path.GetFullPath(explicitConfigPath);

        BoardProjectConfig config;
        if (File.Exists(configPath))
        {
            string json = File.ReadAllText(configPath);
            config = JsonSerializer.Deserialize<BoardProjectConfig>(json, SerializerOptions) ?? new BoardProjectConfig();
        }
        else
        {
            config = new BoardProjectConfig();
        }

        config.RepositoryRoot = fullRepoRoot;
        if (string.IsNullOrWhiteSpace(config.RepositoryName))
        {
            config.RepositoryName = new DirectoryInfo(fullRepoRoot).Name;
        }

        if (config.MaxConcurrency < 1)
        {
            config.MaxConcurrency = 1;
        }

        config.MaxConcurrentTestRuns = Math.Clamp(
            config.MaxConcurrentTestRuns,
            BoardCoreConsts.MIN_CONCURRENT_TEST_RUNS,
            BoardCoreConsts.MAX_CONCURRENT_TEST_RUNS);

        if (config.MaxMergeRetries < 0)
        {
            config.MaxMergeRetries = 0;
        }

        if (config.MaxUpstreamConflictRetries < 0)
        {
            config.MaxUpstreamConflictRetries = 0;
        }

        if (config.WorktreePoolMaxSize < 0)
        {
            config.WorktreePoolMaxSize = BoardCoreConsts.DEFAULT_WORKTREE_POOL_MAX_SIZE;
        }

        if (string.IsNullOrWhiteSpace(config.BaseBranch))
        {
            config.BaseBranch = BoardCoreConsts.DEFAULT_BASE_BRANCH;
        }

        if (string.IsNullOrWhiteSpace(config.DefaultAdapter))
        {
            config.DefaultAdapter = BoardCoreConsts.DEFAULT_ADAPTER_NAME;
        }

        if (string.IsNullOrWhiteSpace(config.DefaultModel))
        {
            config.DefaultModel = BoardCoreConsts.DEFAULT_MODEL_NAME;
        }

        return config;
    }
}
