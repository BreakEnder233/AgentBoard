using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Configuration;

/// <summary>
/// 管理用户目录（默认 ~/.agentboard）下的逐用户配置、多仓库注册表与共享全局文件路径。
/// </summary>
public sealed class UserBoardConfigStore
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        ReadCommentHandling = JsonCommentHandling.Skip,
        AllowTrailingCommas = true,
        WriteIndented = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly Lock _syncRoot = new();

    public UserBoardConfigStore(string? explicitUserHomeDir = null)
    {
        UserHomeDirectory = ResolveUserHomeDirectory(explicitUserHomeDir);
        Directory.CreateDirectory(UserHomeDirectory);
        ConfigFilePath = Path.Combine(UserHomeDirectory, UserConfigConsts.USER_CONFIG_FILE_NAME);
    }

    public string UserHomeDirectory { get; }
    public string ConfigFilePath { get; }
    public string AppDirectory => Path.Combine(UserHomeDirectory, UserConfigConsts.APP_SUBDIR);
    public string UpdatesDirectory => Path.Combine(UserHomeDirectory, UserConfigConsts.UPDATES_SUBDIR);

    public static string ResolveUserHomeDirectory(string? explicitUserHomeDir = null)
    {
        if (!string.IsNullOrWhiteSpace(explicitUserHomeDir))
        {
            return Path.GetFullPath(explicitUserHomeDir.Trim());
        }

        string? envHome = Environment.GetEnvironmentVariable(UserConfigConsts.USER_HOME_ENV_VAR);
        if (!string.IsNullOrWhiteSpace(envHome))
        {
            return Path.GetFullPath(envHome.Trim());
        }

        string userProfile = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        if (string.IsNullOrWhiteSpace(userProfile))
        {
            userProfile = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
        }

        return Path.GetFullPath(Path.Combine(userProfile, UserConfigConsts.DEFAULT_USER_DIR_NAME));
    }

    public static string NormalizeRepositoryPath(string repositoryPath)
    {
        if (string.IsNullOrWhiteSpace(repositoryPath))
        {
            throw new ArgumentException("仓库路径不能为空。", nameof(repositoryPath));
        }

        string fullPath = Path.GetFullPath(repositoryPath.Trim());
        string root = Path.GetPathRoot(fullPath) ?? string.Empty;
        if (!string.Equals(fullPath, root, StringComparison.OrdinalIgnoreCase))
        {
            fullPath = fullPath.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        }

        return fullPath;
    }

    public static bool PathsEqual(string? left, string? right)
    {
        if (string.IsNullOrWhiteSpace(left) || string.IsNullOrWhiteSpace(right))
        {
            return false;
        }

        string normalizedLeft = NormalizeRepositoryPath(left);
        string normalizedRight = NormalizeRepositoryPath(right);
        StringComparison comparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;
        return string.Equals(normalizedLeft, normalizedRight, comparison);
    }

    public static string GenerateRepositoryId(string repositoryPath)
    {
        string normalized = NormalizeRepositoryPath(repositoryPath);
        string hashInput = OperatingSystem.IsWindows()
            ? normalized.ToLowerInvariant().Replace('\\', '/')
            : normalized;
        byte[] hashBytes = SHA256.HashData(Encoding.UTF8.GetBytes(hashInput));
        string hashHex = Convert.ToHexString(hashBytes).ToLowerInvariant()[..UserConfigConsts.REPO_ID_HASH_LENGTH];

        string rawName = new DirectoryInfo(normalized).Name;
        StringBuilder slugBuilder = new();
        bool previousDash = false;
        foreach (char ch in rawName.ToLowerInvariant())
        {
            if (char.IsAsciiLetterOrDigit(ch))
            {
                slugBuilder.Append(ch);
                previousDash = false;
            }
            else if (!previousDash && slugBuilder.Length > 0)
            {
                slugBuilder.Append('-');
                previousDash = true;
            }

            if (slugBuilder.Length >= UserConfigConsts.MAX_REPO_SLUG_LENGTH)
            {
                break;
            }
        }

        string slug = slugBuilder.ToString().Trim('-');
        if (string.IsNullOrWhiteSpace(slug))
        {
            slug = "repo";
        }

        return $"{slug}-{hashHex}";
    }

    public string ResolveGlobalFilePath(string fileName)
    {
        Directory.CreateDirectory(UserHomeDirectory);
        return Path.GetFullPath(Path.Combine(UserHomeDirectory, fileName));
    }

    public string ResolveGlobalLogsRootPath()
    {
        string dir = Path.GetFullPath(Path.Combine(UserHomeDirectory, UserConfigConsts.GLOBAL_LOGS_SUBDIR));
        Directory.CreateDirectory(dir);
        return dir;
    }

    public string ResolveGlobalTestLogsRootPath()
    {
        string dir = Path.GetFullPath(Path.Combine(UserHomeDirectory, UserConfigConsts.GLOBAL_TEST_LOGS_SUBDIR));
        Directory.CreateDirectory(dir);
        return dir;
    }

    public string ResolveIsolatedRepositoryDataDirectory(string repoId)
    {
        if (string.IsNullOrWhiteSpace(repoId))
        {
            throw new ArgumentException("仓库 ID 不能为空。", nameof(repoId));
        }

        string dir = Path.GetFullPath(Path.Combine(UserHomeDirectory, UserConfigConsts.REPOS_DATA_SUBDIR, repoId.Trim()));
        Directory.CreateDirectory(dir);
        return dir;
    }

    /// <summary>
    /// 解析单个仓库的有效数据目录：
    /// 1) 用户条目显式覆写；
    /// 2) 仓库 .agentboard.json 显式配置了 dataDirectory；
    /// 3) 兼容旧版：仓库下已存在 local/agent-board/agent-board.db；
    /// 4) 默认隔离目录：~/.agentboard/repos/&lt;repoId&gt;/（不污染目标 Git 仓库）。
    /// </summary>
    public string ResolveEffectiveRepositoryDataDirectory(
        RegisteredRepositoryEntry entry,
        BoardProjectConfig loadedProjectConfig)
    {
        if (!string.IsNullOrWhiteSpace(entry.DataDirectoryOverride))
        {
            string overrideDir = Path.IsPathRooted(entry.DataDirectoryOverride)
                ? entry.DataDirectoryOverride
                : Path.Combine(loadedProjectConfig.RepositoryRoot, entry.DataDirectoryOverride);
            string fullOverride = Path.GetFullPath(overrideDir);
            Directory.CreateDirectory(fullOverride);
            return fullOverride;
        }

        if (loadedProjectConfig.HasExplicitDataDirectory)
        {
            return loadedProjectConfig.ResolveDataDirectoryPath();
        }

        string legacyDir = Path.GetFullPath(Path.Combine(
            loadedProjectConfig.RepositoryRoot,
            BoardCoreConsts.DEFAULT_DATA_RELATIVE_DIR));
        string legacyDb = Path.Combine(legacyDir, BoardCoreConsts.DEFAULT_DATABASE_FILE_NAME);
        if (File.Exists(legacyDb))
        {
            return legacyDir;
        }

        return ResolveIsolatedRepositoryDataDirectory(entry.Id);
    }

    /// <summary>
    /// 首次升级到用户目录存储时，若目标全局文件尚不存在但旧仓库数据目录中存在历史文件，则自动迁移一份副本，保留旧文件不删除。
    /// </summary>
    public string ResolveGlobalFileWithLegacySeed(string fileName, IEnumerable<string> legacyCandidateDirs)
    {
        string targetPath = ResolveGlobalFilePath(fileName);
        if (File.Exists(targetPath))
        {
            return targetPath;
        }

        foreach (string dir in legacyCandidateDirs)
        {
            if (string.IsNullOrWhiteSpace(dir))
            {
                continue;
            }

            string candidate = Path.Combine(dir, fileName);
            if (!File.Exists(candidate))
            {
                continue;
            }

            try
            {
                File.Copy(candidate, targetPath, overwrite: false);
                break;
            }
            catch
            {
                // 复制失败时退化为空文件初始化，避免阻断启动。
            }
        }

        return targetPath;
    }

    public UserBoardConfig Load()
    {
        lock (_syncRoot)
        {
            return LoadCore();
        }
    }

    public UserBoardConfig Save(UserBoardConfig config)
    {
        lock (_syncRoot)
        {
            NormalizeConfig(config);
            SaveCore(config);
            return CloneConfig(config);
        }
    }

    public RegisteredRepositoryEntry UpsertRepository(
        string repositoryPath,
        string? displayName = null,
        string? baseBranch = null,
        string? dataDirectoryOverride = null,
        string? worktreeRootOverride = null,
        bool setActive = true,
        bool? requireWalkthrough = null,
        Enum_VcsKind? vcsKind = null,
        Enum_ScopeEnforcementMode? scopeEnforcement = null,
        Enum_ReviewPolicy? reviewPolicy = null,
        bool? allowAgentSelfExpandScope = null,
        List<string>? defaultAllowedScopes = null,
        Enum_WorkspaceIsolationMode? workspaceIsolationMode = null,
        string? defaultAdapter = null,
        string? defaultModel = null,
        bool? requireParentAuditRound = null,
        Enum_WorkflowDraftApprovalPolicy? workflowDraftApprovalPolicy = null)
    {
        string normalizedPath = NormalizeRepositoryPath(repositoryPath);
        lock (_syncRoot)
        {
            UserBoardConfig config = LoadCore();
            RegisteredRepositoryEntry? existing = config.Repositories
                .FirstOrDefault(r => PathsEqual(r.Path, normalizedPath));

            DateTimeOffset now = DateTimeOffset.UtcNow;
            if (existing is null)
            {
                string id = GenerateRepositoryId(normalizedPath);
                int suffix = 2;
                while (config.Repositories.Any(r => string.Equals(r.Id, id, StringComparison.OrdinalIgnoreCase)))
                {
                    id = $"{GenerateRepositoryId(normalizedPath)}-{suffix++}";
                }

                existing = new RegisteredRepositoryEntry
                {
                    Id = id,
                    Name = string.IsNullOrWhiteSpace(displayName)
                        ? new DirectoryInfo(normalizedPath).Name
                        : displayName.Trim(),
                    Path = normalizedPath,
                    BaseBranch = string.IsNullOrWhiteSpace(baseBranch) ? null : baseBranch.Trim(),
                    DataDirectoryOverride = string.IsNullOrWhiteSpace(dataDirectoryOverride) ? null : dataDirectoryOverride.Trim(),
                    WorktreeRootOverride = string.IsNullOrWhiteSpace(worktreeRootOverride) ? null : worktreeRootOverride.Trim(),
                    RequireWalkthrough = requireWalkthrough,
                    RequireParentAuditRound = requireParentAuditRound,
                    VcsKind = vcsKind,
                    ScopeEnforcement = scopeEnforcement,
                    ReviewPolicy = reviewPolicy,
                    WorkflowDraftApprovalPolicy = workflowDraftApprovalPolicy,
                    AllowAgentSelfExpandScope = allowAgentSelfExpandScope,
                    DefaultAllowedScopes = defaultAllowedScopes is null ? null : NormalizeScopeList(defaultAllowedScopes),
                    WorkspaceIsolationMode = workspaceIsolationMode,
                    DefaultAdapter = NormalizeOptionalRepoModelOverride(defaultAdapter),
                    DefaultModel = NormalizeOptionalRepoModelOverride(defaultModel),
                    AddedAtUtc = now,
                    LastOpenedAtUtc = setActive ? now : null
                };
                config.Repositories.Add(existing);
            }
            else
            {
                existing.Path = normalizedPath;
                if (!string.IsNullOrWhiteSpace(displayName))
                {
                    existing.Name = displayName.Trim();
                }

                if (!string.IsNullOrWhiteSpace(baseBranch))
                {
                    existing.BaseBranch = baseBranch.Trim();
                }

                if (dataDirectoryOverride is not null)
                {
                    existing.DataDirectoryOverride = string.IsNullOrWhiteSpace(dataDirectoryOverride)
                        ? null
                        : dataDirectoryOverride.Trim();
                }

                if (worktreeRootOverride is not null)
                {
                    existing.WorktreeRootOverride = string.IsNullOrWhiteSpace(worktreeRootOverride)
                        ? null
                        : worktreeRootOverride.Trim();
                }

                if (requireWalkthrough.HasValue)
                {
                    existing.RequireWalkthrough = requireWalkthrough.Value;
                }

                if (requireParentAuditRound.HasValue)
                {
                    existing.RequireParentAuditRound = requireParentAuditRound.Value;
                }

                if (vcsKind.HasValue)
                {
                    existing.VcsKind = vcsKind.Value;
                }

                if (scopeEnforcement.HasValue)
                {
                    existing.ScopeEnforcement = scopeEnforcement.Value;
                }

                if (reviewPolicy.HasValue)
                {
                    existing.ReviewPolicy = reviewPolicy.Value;
                }

                if (workflowDraftApprovalPolicy.HasValue)
                {
                    existing.WorkflowDraftApprovalPolicy = workflowDraftApprovalPolicy.Value;
                }

                if (allowAgentSelfExpandScope.HasValue)
                {
                    existing.AllowAgentSelfExpandScope = allowAgentSelfExpandScope.Value;
                }

                if (defaultAllowedScopes is not null)
                {
                    existing.DefaultAllowedScopes = NormalizeScopeList(defaultAllowedScopes);
                }

                if (workspaceIsolationMode.HasValue)
                {
                    existing.WorkspaceIsolationMode = workspaceIsolationMode.Value;
                }

                if (defaultAdapter is not null)
                {
                    existing.DefaultAdapter = NormalizeOptionalRepoModelOverride(defaultAdapter);
                }

                if (defaultModel is not null)
                {
                    existing.DefaultModel = NormalizeOptionalRepoModelOverride(defaultModel);
                }

                if (setActive)
                {
                    existing.LastOpenedAtUtc = now;
                }
            }

            if (setActive || string.IsNullOrWhiteSpace(config.ActiveRepositoryId))
            {
                config.ActiveRepositoryId = existing.Id;
                existing.LastOpenedAtUtc = now;
            }

            NormalizeConfig(config);
            SaveCore(config);
            return CloneEntry(existing);
        }
    }

    public RegisteredRepositoryEntry UpdateRepositorySettings(
        string repoId,
        bool? requireWalkthrough = null,
        string? displayName = null,
        string? baseBranch = null,
        Enum_VcsKind? vcsKind = null,
        Enum_ScopeEnforcementMode? scopeEnforcement = null,
        Enum_ReviewPolicy? reviewPolicy = null,
        bool? allowAgentSelfExpandScope = null,
        List<string>? defaultAllowedScopes = null,
        Enum_WorkspaceIsolationMode? workspaceIsolationMode = null,
        string? defaultAdapter = null,
        string? defaultModel = null,
        bool? requireParentAuditRound = null,
        Enum_WorkflowDraftApprovalPolicy? workflowDraftApprovalPolicy = null)
    {
        lock (_syncRoot)
        {
            UserBoardConfig config = LoadCore();
            RegisteredRepositoryEntry? target = config.Repositories
                .FirstOrDefault(r => string.Equals(r.Id, repoId.Trim(), StringComparison.OrdinalIgnoreCase));
            if (target is null)
            {
                throw new KeyNotFoundException($"未找到已登记的仓库：{repoId}");
            }

            if (requireWalkthrough.HasValue)
            {
                target.RequireWalkthrough = requireWalkthrough.Value;
            }

            if (requireParentAuditRound.HasValue)
            {
                target.RequireParentAuditRound = requireParentAuditRound.Value;
            }

            if (!string.IsNullOrWhiteSpace(displayName))
            {
                target.Name = displayName.Trim();
            }

            if (!string.IsNullOrWhiteSpace(baseBranch))
            {
                target.BaseBranch = baseBranch.Trim();
            }

            if (vcsKind.HasValue)
            {
                target.VcsKind = vcsKind.Value;
            }

            if (scopeEnforcement.HasValue)
            {
                target.ScopeEnforcement = scopeEnforcement.Value;
            }

            if (reviewPolicy.HasValue)
            {
                target.ReviewPolicy = reviewPolicy.Value;
            }

            if (workflowDraftApprovalPolicy.HasValue)
            {
                target.WorkflowDraftApprovalPolicy = workflowDraftApprovalPolicy.Value;
            }

            if (allowAgentSelfExpandScope.HasValue)
            {
                target.AllowAgentSelfExpandScope = allowAgentSelfExpandScope.Value;
            }

            if (defaultAllowedScopes is not null)
            {
                target.DefaultAllowedScopes = NormalizeScopeList(defaultAllowedScopes);
            }

            if (workspaceIsolationMode.HasValue)
            {
                target.WorkspaceIsolationMode = workspaceIsolationMode.Value;
            }

            if (defaultAdapter is not null)
            {
                target.DefaultAdapter = NormalizeOptionalRepoModelOverride(defaultAdapter);
            }

            if (defaultModel is not null)
            {
                target.DefaultModel = NormalizeOptionalRepoModelOverride(defaultModel);
            }

            NormalizeConfig(config);
            SaveCore(config);
            return CloneEntry(target);
        }
    }

    public UserBoardConfig SetActiveRepository(string? repoId)
    {
        lock (_syncRoot)
        {
            UserBoardConfig config = LoadCore();
            if (string.IsNullOrWhiteSpace(repoId))
            {
                config.ActiveRepositoryId = null;
            }
            else
            {
                RegisteredRepositoryEntry? target = config.Repositories
                    .FirstOrDefault(r => string.Equals(r.Id, repoId.Trim(), StringComparison.OrdinalIgnoreCase));
                if (target is null)
                {
                    throw new KeyNotFoundException($"未找到已登记的仓库：{repoId}");
                }

                config.ActiveRepositoryId = target.Id;
                target.LastOpenedAtUtc = DateTimeOffset.UtcNow;
            }

            NormalizeConfig(config);
            SaveCore(config);
            return CloneConfig(config);
        }
    }

    public bool RemoveRepository(string repoId, out UserBoardConfig updatedConfig)
    {
        lock (_syncRoot)
        {
            UserBoardConfig config = LoadCore();
            int removed = config.Repositories.RemoveAll(r =>
                string.Equals(r.Id, repoId.Trim(), StringComparison.OrdinalIgnoreCase));
            if (removed == 0)
            {
                updatedConfig = CloneConfig(config);
                return false;
            }

            if (string.Equals(config.ActiveRepositoryId, repoId.Trim(), StringComparison.OrdinalIgnoreCase))
            {
                config.ActiveRepositoryId = config.Repositories.FirstOrDefault()?.Id;
            }

            NormalizeConfig(config);
            SaveCore(config);
            updatedConfig = CloneConfig(config);
            return true;
        }
    }

    public UserBoardConfig UpdatePreferences(
        string? defaultAdapter = null,
        string? defaultModel = null,
        string? defaultWorktreeRoot = null,
        string? serverHost = null,
        int? serverPort = null,
        UserModelTiersPatch? modelTiers = null,
        string? updateFeedUrl = null,
        bool? notifyOnHumanActionReady = null)
    {
        lock (_syncRoot)
        {
            UserBoardConfig config = LoadCore();
            if (defaultAdapter is not null)
            {
                config.DefaultAdapter = string.IsNullOrWhiteSpace(defaultAdapter)
                    ? UserConfigConsts.ADAPTER_AUTO
                    : defaultAdapter.Trim();
            }

            if (defaultModel is not null)
            {
                config.DefaultModel = defaultModel.Trim();
            }

            if (modelTiers is not null)
            {
                config.ModelTiers ??= new UserModelTiersConfig();
                if (modelTiers.Pro is not null)
                {
                    config.ModelTiers.Pro = modelTiers.Pro.Clone();
                }

                if (modelTiers.Flash is not null)
                {
                    config.ModelTiers.Flash = modelTiers.Flash.Clone();
                }

                if (modelTiers.Lite is not null)
                {
                    config.ModelTiers.Lite = modelTiers.Lite.Clone();
                }
            }

            if (defaultWorktreeRoot is not null)
            {
                config.DefaultWorktreeRoot = defaultWorktreeRoot.Trim();
            }

            if (!string.IsNullOrWhiteSpace(serverHost))
            {
                config.ServerHost = serverHost.Trim();
            }

            if (serverPort.HasValue && serverPort.Value is >= 1024 and <= 65535)
            {
                config.ServerPort = serverPort.Value;
            }

            if (updateFeedUrl is not null)
            {
                string trimmedFeedUrl = updateFeedUrl.Trim();
                if (!string.IsNullOrEmpty(trimmedFeedUrl))
                {
                    if (!Uri.TryCreate(trimmedFeedUrl, UriKind.Absolute, out Uri? parsedUri) ||
                        (!string.Equals(parsedUri.Scheme, Uri.UriSchemeHttp, StringComparison.OrdinalIgnoreCase) &&
                         !string.Equals(parsedUri.Scheme, Uri.UriSchemeHttps, StringComparison.OrdinalIgnoreCase)))
                    {
                        throw new ArgumentException("更新源地址必须是合法的 http:// 或 https:// URL。", nameof(updateFeedUrl));
                    }
                }

                config.UpdateFeedUrl = trimmedFeedUrl;
            }

            if (notifyOnHumanActionReady.HasValue)
            {
                config.NotifyOnHumanActionReady = notifyOnHumanActionReady.Value;
            }

            NormalizeConfig(config);
            SaveCore(config);
            return CloneConfig(config);
        }
    }

    private UserBoardConfig LoadCore()
    {
        if (!File.Exists(ConfigFilePath))
        {
            UserBoardConfig created = new();
            NormalizeConfig(created);
            return created;
        }

        try
        {
            string json = File.ReadAllText(ConfigFilePath, Encoding.UTF8);
            UserBoardConfig config = JsonSerializer.Deserialize<UserBoardConfig>(json, JsonOptions) ?? new UserBoardConfig();
            NormalizeConfig(config);
            return config;
        }
        catch
        {
            try
            {
                string backupPath = $"{ConfigFilePath}.corrupt.{DateTimeOffset.UtcNow:yyyyMMddHHmmss}.bak";
                File.Copy(ConfigFilePath, backupPath, overwrite: true);
            }
            catch
            {
                // 备份损坏配置文件失败时不阻断启动。
            }

            UserBoardConfig fallback = new();
            NormalizeConfig(fallback);
            return fallback;
        }
    }

    private void SaveCore(UserBoardConfig config)
    {
        Directory.CreateDirectory(UserHomeDirectory);
        string tempPath = $"{ConfigFilePath}.{Guid.NewGuid():N}.tmp";
        string json = JsonSerializer.Serialize(config, JsonOptions);
        File.WriteAllText(tempPath, json, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
        File.Move(tempPath, ConfigFilePath, overwrite: true);
    }

    private static void NormalizeConfig(UserBoardConfig config)
    {
        config.Version = UserConfigConsts.CURRENT_CONFIG_VERSION;
        config.Repositories ??= [];
        config.DefaultAdapter = string.IsNullOrWhiteSpace(config.DefaultAdapter)
            ? UserConfigConsts.ADAPTER_AUTO
            : config.DefaultAdapter.Trim();
        config.DefaultModel = config.DefaultModel?.Trim() ?? string.Empty;
        config.ModelTiers ??= new UserModelTiersConfig();
        config.ModelTiers.Normalize();
        config.DefaultWorktreeRoot = config.DefaultWorktreeRoot?.Trim() ?? string.Empty;
        config.UpdateFeedUrl = (config.UpdateFeedUrl ?? string.Empty).Trim();
        config.ServerHost = string.IsNullOrWhiteSpace(config.ServerHost)
            ? BoardCoreConsts.DEFAULT_HOST
            : config.ServerHost.Trim();
        if (config.ServerPort < 1024 || config.ServerPort > 65535)
        {
            config.ServerPort = BoardCoreConsts.DEFAULT_PORT;
        }

        List<RegisteredRepositoryEntry> deduplicated = [];
        foreach (RegisteredRepositoryEntry entry in config.Repositories)
        {
            if (string.IsNullOrWhiteSpace(entry.Path))
            {
                continue;
            }

            string normalizedPath;
            try
            {
                normalizedPath = NormalizeRepositoryPath(entry.Path);
            }
            catch
            {
                continue;
            }

            if (deduplicated.Any(existing => PathsEqual(existing.Path, normalizedPath)))
            {
                continue;
            }

            entry.Path = normalizedPath;
            if (string.IsNullOrWhiteSpace(entry.Id))
            {
                entry.Id = GenerateRepositoryId(normalizedPath);
            }

            if (string.IsNullOrWhiteSpace(entry.Name))
            {
                entry.Name = new DirectoryInfo(normalizedPath).Name;
            }

            if (entry.DefaultAllowedScopes is not null)
            {
                entry.DefaultAllowedScopes = NormalizeScopeList(entry.DefaultAllowedScopes);
            }

            deduplicated.Add(entry);
        }

        config.Repositories = deduplicated;

        if (!string.IsNullOrWhiteSpace(config.ActiveRepositoryId) &&
            !config.Repositories.Any(r => string.Equals(r.Id, config.ActiveRepositoryId, StringComparison.OrdinalIgnoreCase)))
        {
            config.ActiveRepositoryId = config.Repositories.FirstOrDefault()?.Id;
        }
    }

    private static UserBoardConfig CloneConfig(UserBoardConfig source)
    {
        return new UserBoardConfig
        {
            Version = source.Version,
            ActiveRepositoryId = source.ActiveRepositoryId,
            DefaultAdapter = source.DefaultAdapter,
            DefaultModel = source.DefaultModel,
            ModelTiers = (source.ModelTiers ?? new UserModelTiersConfig()).Clone(),
            DefaultWorktreeRoot = source.DefaultWorktreeRoot,
            ServerHost = source.ServerHost,
            ServerPort = source.ServerPort,
            UpdateFeedUrl = source.UpdateFeedUrl,
            NotifyOnHumanActionReady = source.NotifyOnHumanActionReady,
            Repositories = source.Repositories.Select(CloneEntry).ToList()
        };
    }

    private static RegisteredRepositoryEntry CloneEntry(RegisteredRepositoryEntry source)
    {
        return new RegisteredRepositoryEntry
        {
            Id = source.Id,
            Name = source.Name,
            Path = source.Path,
            BaseBranch = source.BaseBranch,
            DataDirectoryOverride = source.DataDirectoryOverride,
            WorktreeRootOverride = source.WorktreeRootOverride,
            RequireWalkthrough = source.RequireWalkthrough,
            RequireParentAuditRound = source.RequireParentAuditRound,
            VcsKind = source.VcsKind,
            ScopeEnforcement = source.ScopeEnforcement,
            ReviewPolicy = source.ReviewPolicy,
            WorkflowDraftApprovalPolicy = source.WorkflowDraftApprovalPolicy,
            AllowAgentSelfExpandScope = source.AllowAgentSelfExpandScope,
            DefaultAllowedScopes = source.DefaultAllowedScopes?.ToList(),
            WorkspaceIsolationMode = source.WorkspaceIsolationMode,
            DefaultAdapter = source.DefaultAdapter,
            DefaultModel = source.DefaultModel,
            AddedAtUtc = source.AddedAtUtc,
            LastOpenedAtUtc = source.LastOpenedAtUtc
        };
    }

    private static string? NormalizeOptionalRepoModelOverride(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        string trimmed = raw.Trim();
        if (string.Equals(trimmed, "inherit", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(trimmed, UserConfigConsts.ADAPTER_AUTO, StringComparison.OrdinalIgnoreCase))
        {
            return null;
        }

        return trimmed;
    }

    private static List<string> NormalizeScopeList(IEnumerable<string> raw)
    {
        return raw
            .Where(s => !string.IsNullOrWhiteSpace(s))
            .Select(s => s.Trim())
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();
    }
}
