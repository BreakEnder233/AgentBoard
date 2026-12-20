using System.Text.Json.Serialization;
using AgentBoard.Core.Constants;

namespace AgentBoard.Core.Configuration;

/// <summary>
/// 单个模型档位（pro / flash / lite）对应的用户级实际运行环境与模型配置。
/// </summary>
public sealed class UserModelTierConfig
{
    public string AdapterName { get; set; } = string.Empty;
    public string Model { get; set; } = string.Empty;

    [JsonIgnore]
    public bool IsConfigured => !string.IsNullOrWhiteSpace(AdapterName) || !string.IsNullOrWhiteSpace(Model);

    public void Normalize()
    {
        string adapter = AdapterName?.Trim() ?? string.Empty;
        if (string.Equals(adapter, UserConfigConsts.ADAPTER_AUTO, StringComparison.OrdinalIgnoreCase) ||
            string.Equals(adapter, UserConfigConsts.ADAPTER_TIER, StringComparison.OrdinalIgnoreCase))
        {
            adapter = string.Empty;
        }

        AdapterName = adapter;
        Model = Model?.Trim() ?? string.Empty;
    }

    public UserModelTierConfig Clone() => new()
    {
        AdapterName = AdapterName,
        Model = Model
    };
}

/// <summary>
/// 逐用户模型档位映射配置（pro / flash / lite），用于跨仓库将通用档位路由至用户的实际 Harness + 模型。
/// </summary>
public sealed class UserModelTiersConfig
{
    public UserModelTierConfig Pro { get; set; } = new();
    public UserModelTierConfig Flash { get; set; } = new();
    public UserModelTierConfig Lite { get; set; } = new();

    public static bool TryNormalizeTierKey(string? rawModel, out string tierKey)
    {
        if (string.IsNullOrWhiteSpace(rawModel))
        {
            tierKey = string.Empty;
            return false;
        }

        string normalized = rawModel.Trim().ToLowerInvariant();
        switch (normalized)
        {
            case UserConfigConsts.MODEL_TIER_PRO:
                tierKey = UserConfigConsts.MODEL_TIER_PRO;
                return true;
            case UserConfigConsts.MODEL_TIER_FLASH:
                tierKey = UserConfigConsts.MODEL_TIER_FLASH;
                return true;
            case UserConfigConsts.MODEL_TIER_LITE:
            case "flash_lite":
            case "flash-lite":
                tierKey = UserConfigConsts.MODEL_TIER_LITE;
                return true;
            default:
                tierKey = string.Empty;
                return false;
        }
    }

    public static bool IsAutoOrTierAdapter(string? adapterName)
    {
        if (string.IsNullOrWhiteSpace(adapterName))
        {
            return true;
        }

        string trimmed = adapterName.Trim();
        return string.Equals(trimmed, UserConfigConsts.ADAPTER_AUTO, StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, UserConfigConsts.ADAPTER_TIER, StringComparison.OrdinalIgnoreCase);
    }

    public UserModelTierConfig? GetTier(string? tierKey)
    {
        if (!TryNormalizeTierKey(tierKey, out string normalized))
        {
            return null;
        }

        return normalized switch
        {
            UserConfigConsts.MODEL_TIER_PRO => Pro,
            UserConfigConsts.MODEL_TIER_FLASH => Flash,
            UserConfigConsts.MODEL_TIER_LITE => Lite,
            _ => null
        };
    }

    public void Normalize()
    {
        Pro ??= new UserModelTierConfig();
        Flash ??= new UserModelTierConfig();
        Lite ??= new UserModelTierConfig();
        Pro.Normalize();
        Flash.Normalize();
        Lite.Normalize();
    }

    public UserModelTiersConfig Clone() => new()
    {
        Pro = (Pro ?? new UserModelTierConfig()).Clone(),
        Flash = (Flash ?? new UserModelTierConfig()).Clone(),
        Lite = (Lite ?? new UserModelTierConfig()).Clone()
    };

    /// <summary>
    /// 结合请求指定的 adapter/model、标签继承模型、项目/用户默认配置以及用户级 pro/flash/lite 档位映射，
    /// 解析最终落盘的 (AdapterName, Model)。
    /// </summary>
    public (string AdapterName, string Model) ResolveAdapterAndModel(
        string? requestedAdapter,
        string? requestedModel,
        string? inheritedTagModel,
        string defaultAdapter,
        string defaultModel)
        => ResolveAdapterAndModel(
            requestedAdapter,
            requestedModel,
            inheritedTagModel,
            defaultAdapter,
            defaultModel,
            unconfiguredTierFallback: null);

    /// <summary>
    /// 结合请求指定的 adapter/model、标签继承模型、项目/用户默认配置以及用户级 pro/flash/lite 档位映射，
    /// 解析最终落盘的 (AdapterName, Model)；当目标档位未配置时，可通过 <paramref name="unconfiguredTierFallback"/>
    /// 委托目标 Harness 执行安全降级，避免将不支持的档位字面量（如 "lite"）直接透传给运行环境。
    /// </summary>
    public (string AdapterName, string Model) ResolveAdapterAndModel(
        string? requestedAdapter,
        string? requestedModel,
        string? inheritedTagModel,
        string defaultAdapter,
        string defaultModel,
        Func<string, string, string, string>? unconfiguredTierFallback)
    {
        bool hasExplicitAdapter = !IsAutoOrTierAdapter(requestedAdapter);
        string fallbackAdapter = !IsAutoOrTierAdapter(defaultAdapter)
            ? defaultAdapter.Trim()
            : BoardCoreConsts.DEFAULT_ADAPTER_NAME;
        string rawModel = !string.IsNullOrWhiteSpace(requestedModel)
            ? requestedModel.Trim()
            : (!string.IsNullOrWhiteSpace(inheritedTagModel)
                ? inheritedTagModel.Trim()
                : (string.IsNullOrWhiteSpace(defaultModel) ? BoardCoreConsts.DEFAULT_MODEL_NAME : defaultModel.Trim()));

        if (TryNormalizeTierKey(rawModel, out string tierKey))
        {
            UserModelTierConfig? tier = GetTier(tierKey);
            if (!hasExplicitAdapter)
            {
                if (tier is not null && tier.IsConfigured)
                {
                    string resolvedAdapter = !IsAutoOrTierAdapter(tier.AdapterName)
                        ? tier.AdapterName.Trim()
                        : fallbackAdapter;
                    if (!string.IsNullOrWhiteSpace(tier.Model))
                    {
                        return (resolvedAdapter, tier.Model.Trim());
                    }

                    string fallbackForTier = ResolveSafeFallbackModel(resolvedAdapter, fallbackAdapter, defaultModel);
                    string resolvedModel = unconfiguredTierFallback is not null
                        ? unconfiguredTierFallback(resolvedAdapter, tierKey, fallbackForTier)
                        : rawModel;
                    return (resolvedAdapter, resolvedModel);
                }

                string defaultFallback = ResolveSafeFallbackModel(fallbackAdapter, fallbackAdapter, defaultModel);
                string unconfiguredModel = unconfiguredTierFallback is not null
                    ? unconfiguredTierFallback(fallbackAdapter, tierKey, defaultFallback)
                    : rawModel;
                return (fallbackAdapter, unconfiguredModel);
            }

            string explicitAdapter = requestedAdapter!.Trim();
            if (tier is not null &&
                !string.IsNullOrWhiteSpace(tier.Model) &&
                (IsAutoOrTierAdapter(tier.AdapterName) ||
                 string.Equals(tier.AdapterName.Trim(), explicitAdapter, StringComparison.OrdinalIgnoreCase)))
            {
                return (explicitAdapter, tier.Model.Trim());
            }

            string explicitFallback = ResolveSafeFallbackModel(explicitAdapter, fallbackAdapter, defaultModel);
            string resolvedExplicitModel = unconfiguredTierFallback is not null
                ? unconfiguredTierFallback(explicitAdapter, tierKey, explicitFallback)
                : rawModel;
            return (explicitAdapter, resolvedExplicitModel);
        }

        return (hasExplicitAdapter ? requestedAdapter!.Trim() : fallbackAdapter, rawModel);
    }

    private static string ResolveSafeFallbackModel(string targetAdapter, string defaultAdapter, string? defaultModel)
    {
        if (string.Equals(targetAdapter, defaultAdapter, StringComparison.OrdinalIgnoreCase)
            && !string.IsNullOrWhiteSpace(defaultModel)
            && !TryNormalizeTierKey(defaultModel, out _))
        {
            return defaultModel.Trim();
        }

        return UserConfigConsts.ADAPTER_AUTO;
    }
}

/// <summary>
/// 用于局部更新用户级模型档位映射的补丁对象（仅非空属性参与覆盖）。
/// </summary>
public sealed class UserModelTiersPatch
{
    public UserModelTierConfig? Pro { get; set; }
    public UserModelTierConfig? Flash { get; set; }
    public UserModelTierConfig? Lite { get; set; }
}
