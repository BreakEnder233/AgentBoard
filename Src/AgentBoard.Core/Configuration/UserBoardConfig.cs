using AgentBoard.Core.Constants;

namespace AgentBoard.Core.Configuration;

/// <summary>
/// 逐用户持久化配置（存放在用户目录 ~/.agentboard/user-config.json，不进入任何项目 Git 仓库）。
/// </summary>
public sealed class UserBoardConfig
{
    public int Version { get; set; } = UserConfigConsts.CURRENT_CONFIG_VERSION;
    public string? ActiveRepositoryId { get; set; }
    public string DefaultAdapter { get; set; } = UserConfigConsts.ADAPTER_AUTO;
    public string DefaultModel { get; set; } = string.Empty;
    public UserModelTiersConfig ModelTiers { get; set; } = new();
    public string DefaultWorktreeRoot { get; set; } = string.Empty;
    public string ServerHost { get; set; } = BoardCoreConsts.DEFAULT_HOST;
    public int ServerPort { get; set; } = BoardCoreConsts.DEFAULT_PORT;
    public string UpdateFeedUrl { get; set; } = string.Empty;
    public bool NotifyOnHumanActionReady { get; set; } = true;
    public List<RegisteredRepositoryEntry> Repositories { get; set; } = [];
}
