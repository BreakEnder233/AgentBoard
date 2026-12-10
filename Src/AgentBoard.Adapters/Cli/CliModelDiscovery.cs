using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Cli;

/// <summary>
/// 为 Claude Code 与 Codex 等本地 CLI Harness 提供内置预设模型与本地配置文件模型发现，
/// 让用户在看板下拉框直接选择而无需手工输入模型 ID。
/// </summary>
public static partial class CliModelDiscovery
{
    private static readonly string[] ClaudeEnvModelKeys =
    [
        "ANTHROPIC_MODEL",
        "ANTHROPIC_DEFAULT_OPUS_MODEL",
        "ANTHROPIC_DEFAULT_SONNET_MODEL",
        "ANTHROPIC_DEFAULT_HAIKU_MODEL",
        "ANTHROPIC_SMALL_FAST_MODEL"
    ];

    public static IReadOnlyList<AdapterModelOption> BuildClaudeCodeBuiltInModels() =>
    [
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE,
            ModelId = "opus",
            DisplayName = "Claude Opus（高阶别名）",
            Description = "Claude Code 官方最新 Opus 模型别名",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 50
        },
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE,
            ModelId = "sonnet",
            DisplayName = "Claude Sonnet（均衡别名）",
            Description = "Claude Code 官方最新 Sonnet 模型别名",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 51
        },
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE,
            ModelId = "haiku",
            DisplayName = "Claude Haiku（轻量别名）",
            Description = "Claude Code 官方最新 Haiku 模型别名",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 52
        },
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE,
            ModelId = "claude-opus-4-6",
            DisplayName = "Claude Opus 4.6",
            Description = "Claude Code 复杂推理与架构设计模型",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 53
        },
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE,
            ModelId = "claude-sonnet-4-6",
            DisplayName = "Claude Sonnet 4.6",
            Description = "Claude Code 均衡主力开发模型",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 54
        },
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE,
            ModelId = "claude-haiku-4-5",
            DisplayName = "Claude Haiku 4.5",
            Description = "Claude Code 轻量极速模型",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 55
        }
    ];

    public static IReadOnlyDictionary<string, string> BuildClaudeCodeAliasMap() =>
        new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
        {
            ["pro"] = "opus",
            ["flash"] = "sonnet",
            ["lite"] = "haiku",
            ["flash_lite"] = "haiku",
            ["flash-lite"] = "haiku"
        };

    public static IReadOnlyList<AdapterModelOption> BuildCodexBuiltInModels() =>
    [
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_CODEX,
            ModelId = "gpt-5.4",
            DisplayName = "GPT-5.4",
            Description = "Codex 主力高阶推理与编程模型",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 50
        },
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_CODEX,
            ModelId = "gpt-5.3-codex",
            DisplayName = "GPT-5.3 Codex",
            Description = "Codex 专用代码工程模型",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 51
        },
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_CODEX,
            ModelId = "gpt-5.2-codex",
            DisplayName = "GPT-5.2 Codex",
            Description = "Codex 代码工程模型",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 52
        },
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_CODEX,
            ModelId = "gpt-5.1-codex-mini",
            DisplayName = "GPT-5.1 Codex Mini",
            Description = "Codex 轻量高速模型",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 53
        },
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_CODEX,
            ModelId = "o3",
            DisplayName = "o3",
            Description = "OpenAI 深度推理模型",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 54
        },
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_CODEX,
            ModelId = "o4-mini",
            DisplayName = "o4-mini",
            Description = "OpenAI 轻量推理模型",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 55
        }
    ];

    public static Task<IReadOnlyList<AdapterModelOption>> DiscoverClaudeCodeModelsAsync(
        string? claudeHomeDir = null,
        CancellationToken cancellationToken = default)
    {
        cancellationToken.ThrowIfCancellationRequested();
        string homeDir = !string.IsNullOrWhiteSpace(claudeHomeDir)
            ? claudeHomeDir
            : ResolveClaudeConfigDirectory();

        List<AdapterModelOption> discovered = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        int order = 0;

        string[] candidateFiles =
        [
            Path.Combine(homeDir, "settings.local.json"),
            Path.Combine(homeDir, "settings.json")
        ];

        foreach (string filePath in candidateFiles)
        {
            if (!File.Exists(filePath))
            {
                continue;
            }

            try
            {
                string json = File.ReadAllText(filePath, Encoding.UTF8);
                ParseClaudeSettingsJson(json, Path.GetFileName(filePath), discovered, seen, ref order);
            }
            catch
            {
                // 忽略格式异常的本地配置。
            }
        }

        return Task.FromResult<IReadOnlyList<AdapterModelOption>>(discovered);
    }

    public static Task<IReadOnlyList<AdapterModelOption>> DiscoverCodexModelsAsync(
        string? codexHomeDir = null,
        CancellationToken cancellationToken = default)
    {
        cancellationToken.ThrowIfCancellationRequested();
        string homeDir = !string.IsNullOrWhiteSpace(codexHomeDir)
            ? codexHomeDir
            : ResolveCodexConfigDirectory();

        List<AdapterModelOption> discovered = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        int order = 0;

        string configTomlPath = Path.Combine(homeDir, "config.toml");
        if (File.Exists(configTomlPath))
        {
            try
            {
                string toml = File.ReadAllText(configTomlPath, Encoding.UTF8);
                ParseCodexConfigToml(toml, discovered, seen, ref order);
            }
            catch
            {
                // 忽略读取异常。
            }
        }

        string modelsCachePath = Path.Combine(homeDir, "models_cache.json");
        if (File.Exists(modelsCachePath))
        {
            try
            {
                string json = File.ReadAllText(modelsCachePath, Encoding.UTF8);
                ParseCodexModelsCacheJson(json, discovered, seen, ref order);
            }
            catch
            {
                // 忽略缓存解析异常。
            }
        }

        return Task.FromResult<IReadOnlyList<AdapterModelOption>>(discovered);
    }

    internal static void ParseClaudeSettingsJson(
        string json,
        string sourceFileName,
        List<AdapterModelOption> target,
        HashSet<string> seen,
        ref int order)
    {
        using JsonDocument doc = JsonDocument.Parse(json, new JsonDocumentOptions
        {
            CommentHandling = JsonCommentHandling.Skip,
            AllowTrailingCommas = true
        });
        JsonElement root = doc.RootElement;
        if (root.ValueKind != JsonValueKind.Object)
        {
            return;
        }

        if (root.TryGetProperty("model", out JsonElement modelEl) && modelEl.ValueKind == JsonValueKind.String)
        {
            AddDiscoveredModel(
                target,
                seen,
                AdapterConsts.ADAPTER_CLAUDE_CODE,
                modelEl.GetString(),
                displayName: null,
                description: $"来自 {sourceFileName} 默认 model 配置",
                source: "claude-settings",
                ref order);
        }

        if (root.TryGetProperty("availableModels", out JsonElement availableEl) && availableEl.ValueKind == JsonValueKind.Array)
        {
            foreach (JsonElement item in availableEl.EnumerateArray())
            {
                if (item.ValueKind == JsonValueKind.String)
                {
                    AddDiscoveredModel(
                        target,
                        seen,
                        AdapterConsts.ADAPTER_CLAUDE_CODE,
                        item.GetString(),
                        displayName: null,
                        description: $"来自 {sourceFileName} availableModels",
                        source: "claude-settings",
                        ref order);
                }
                else if (item.ValueKind == JsonValueKind.Object)
                {
                    string? id = TryGetString(item, "id") ?? TryGetString(item, "model") ?? TryGetString(item, "modelId");
                    string? name = TryGetString(item, "displayName") ?? TryGetString(item, "name");
                    string? desc = TryGetString(item, "description");
                    AddDiscoveredModel(
                        target,
                        seen,
                        AdapterConsts.ADAPTER_CLAUDE_CODE,
                        id,
                        name,
                        string.IsNullOrWhiteSpace(desc) ? $"来自 {sourceFileName} availableModels" : desc,
                        source: "claude-settings",
                        ref order);
                }
            }
        }

        if (root.TryGetProperty("env", out JsonElement envEl) && envEl.ValueKind == JsonValueKind.Object)
        {
            string? baseUrl = TryGetString(envEl, "ANTHROPIC_BASE_URL");
            string providerHint = string.IsNullOrWhiteSpace(baseUrl) ? string.Empty : $"（{baseUrl}）";
            foreach (string key in ClaudeEnvModelKeys)
            {
                if (envEl.TryGetProperty(key, out JsonElement valEl) && valEl.ValueKind == JsonValueKind.String)
                {
                    AddDiscoveredModel(
                        target,
                        seen,
                        AdapterConsts.ADAPTER_CLAUDE_CODE,
                        valEl.GetString(),
                        displayName: null,
                        description: $"来自 {sourceFileName} env.{key}{providerHint}",
                        source: "claude-settings",
                        ref order);
                }
            }
        }
    }

    internal static void ParseCodexConfigToml(
        string toml,
        List<AdapterModelOption> target,
        HashSet<string> seen,
        ref int order)
    {
        string currentSection = string.Empty;
        string? topProvider = null;
        string? topModel = null;
        List<(string Profile, string Model)> profileModels = [];

        foreach (string rawLine in toml.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            string line = StripTomlComment(rawLine).Trim();
            if (string.IsNullOrWhiteSpace(line))
            {
                continue;
            }

            if (line.StartsWith('[') && line.EndsWith(']'))
            {
                currentSection = line[1..^1].Trim();
                continue;
            }

            Match match = TomlKeyValueRegex().Match(line);
            if (!match.Success)
            {
                continue;
            }

            string key = match.Groups["key"].Value.Trim();
            string value = match.Groups["val"].Value.Trim();
            if (string.IsNullOrWhiteSpace(value))
            {
                continue;
            }

            if (string.IsNullOrEmpty(currentSection))
            {
                if (string.Equals(key, "model", StringComparison.OrdinalIgnoreCase))
                {
                    topModel = value;
                }
                else if (string.Equals(key, "model_provider", StringComparison.OrdinalIgnoreCase))
                {
                    topProvider = value;
                }
            }
            else if (currentSection.StartsWith("profiles.", StringComparison.OrdinalIgnoreCase) &&
                     string.Equals(key, "model", StringComparison.OrdinalIgnoreCase))
            {
                string profileName = currentSection["profiles.".Length..].Trim().Trim('"');
                profileModels.Add((profileName, value));
            }
        }

        if (!string.IsNullOrWhiteSpace(topModel))
        {
            string desc = string.IsNullOrWhiteSpace(topProvider)
                ? "来自 ~/.codex/config.toml 当前默认模型"
                : $"来自 ~/.codex/config.toml 当前默认模型（provider: {topProvider}）";
            AddDiscoveredModel(
                target,
                seen,
                AdapterConsts.ADAPTER_CODEX,
                topModel,
                displayName: string.IsNullOrWhiteSpace(topProvider) ? topModel : $"{topModel} ({topProvider})",
                description: desc,
                source: "codex-config",
                ref order);
        }

        foreach ((string profile, string model) in profileModels)
        {
            AddDiscoveredModel(
                target,
                seen,
                AdapterConsts.ADAPTER_CODEX,
                model,
                displayName: string.IsNullOrWhiteSpace(profile) ? model : $"{model} [profile:{profile}]",
                description: $"来自 ~/.codex/config.toml [profiles.{profile}]",
                source: "codex-config",
                ref order);
        }
    }

    internal static void ParseCodexModelsCacheJson(
        string json,
        List<AdapterModelOption> target,
        HashSet<string> seen,
        ref int order)
    {
        using JsonDocument doc = JsonDocument.Parse(json);
        JsonElement arr = doc.RootElement;
        if (arr.ValueKind == JsonValueKind.Object && arr.TryGetProperty("models", out JsonElement nested))
        {
            arr = nested;
        }

        if (arr.ValueKind != JsonValueKind.Array)
        {
            return;
        }

        foreach (JsonElement item in arr.EnumerateArray())
        {
            if (item.ValueKind != JsonValueKind.Object)
            {
                continue;
            }

            if (item.TryGetProperty("visibility", out JsonElement visEl) &&
                visEl.ValueKind == JsonValueKind.String &&
                string.Equals(visEl.GetString(), "hide", StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            string? id = TryGetString(item, "slug") ?? TryGetString(item, "id") ?? TryGetString(item, "model");
            string? displayName = TryGetString(item, "display_name") ?? TryGetString(item, "displayName") ?? TryGetString(item, "name");
            string? description = TryGetString(item, "description");
            AddDiscoveredModel(
                target,
                seen,
                AdapterConsts.ADAPTER_CODEX,
                id,
                displayName,
                string.IsNullOrWhiteSpace(description) ? "来自 Codex 本地模型缓存" : description,
                source: "codex-cache",
                ref order);
        }
    }

    private static void AddDiscoveredModel(
        List<AdapterModelOption> target,
        HashSet<string> seen,
        string adapterName,
        string? rawModelId,
        string? displayName,
        string description,
        string source,
        ref int order)
    {
        if (string.IsNullOrWhiteSpace(rawModelId))
        {
            return;
        }

        string id = rawModelId.Trim();
        if (!seen.Add(id))
        {
            return;
        }

        target.Add(new AdapterModelOption
        {
            AdapterName = adapterName,
            ModelId = id,
            DisplayName = string.IsNullOrWhiteSpace(displayName) ? id : displayName.Trim(),
            Description = description.Trim(),
            Source = source,
            IsCustom = false,
            SortOrder = order++
        });
    }

    private static string ResolveClaudeConfigDirectory()
    {
        string? envDir = Environment.GetEnvironmentVariable("CLAUDE_CONFIG_DIR");
        if (!string.IsNullOrWhiteSpace(envDir))
        {
            return Path.GetFullPath(envDir.Trim());
        }

        string home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        return Path.Combine(home, ".claude");
    }

    private static string ResolveCodexConfigDirectory()
    {
        string? envDir = Environment.GetEnvironmentVariable("CODEX_HOME");
        if (!string.IsNullOrWhiteSpace(envDir))
        {
            return Path.GetFullPath(envDir.Trim());
        }

        string home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        return Path.Combine(home, ".codex");
    }

    private static string StripTomlComment(string line)
    {
        bool inDoubleQuotes = false;
        bool inSingleQuotes = false;
        for (int i = 0; i < line.Length; i++)
        {
            char c = line[i];
            if (c == '"' && !inSingleQuotes && (i == 0 || line[i - 1] != '\\'))
            {
                inDoubleQuotes = !inDoubleQuotes;
            }
            else if (c == '\'' && !inDoubleQuotes)
            {
                inSingleQuotes = !inSingleQuotes;
            }
            else if (c == '#' && !inDoubleQuotes && !inSingleQuotes)
            {
                return line[..i];
            }
        }

        return line;
    }

    private static string? TryGetString(JsonElement element, string propertyName)
    {
        return element.TryGetProperty(propertyName, out JsonElement value) && value.ValueKind == JsonValueKind.String
            ? value.GetString()
            : null;
    }

    [GeneratedRegex(@"^(?<key>[A-Za-z0-9_\-]+)\s*=\s*(?:""(?<val>[^""]*)""|'(?<val>[^']*)')", RegexOptions.Compiled)]
    private static partial Regex TomlKeyValueRegex();
}
