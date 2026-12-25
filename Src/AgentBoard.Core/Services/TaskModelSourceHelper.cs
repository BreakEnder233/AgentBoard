using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

/// <summary>
/// 纯静态工单 ModelSource 推导与默认/档位模型同步辅助类（零跨层依赖）。
/// 统一收口建单、单条更新、批量更新与默认配置变更同步中的 ModelSource 解析语义。
/// </summary>
public static class TaskModelSourceHelper
{
    private static readonly string[] AllTierKeys =
    [
        UserConfigConsts.MODEL_TIER_PRO,
        UserConfigConsts.MODEL_TIER_FLASH,
        UserConfigConsts.MODEL_TIER_LITE
    ];

    public static string FormatTierModelSource(string tierKey)
    {
        return $"{BoardCoreConsts.MODEL_SOURCE_TIER_PREFIX}{tierKey}";
    }

    public static bool TryParseTierModelSource(string? modelSource, out string tierKey)
    {
        if (!string.IsNullOrWhiteSpace(modelSource) &&
            modelSource.StartsWith(BoardCoreConsts.MODEL_SOURCE_TIER_PREFIX, StringComparison.OrdinalIgnoreCase))
        {
            tierKey = modelSource[BoardCoreConsts.MODEL_SOURCE_TIER_PREFIX.Length..].Trim();
            return !string.IsNullOrWhiteSpace(tierKey);
        }

        tierKey = string.Empty;
        return false;
    }

    /// <summary>
    /// 根据请求的 adapter/model 与可选标签继承模型，统一推导工单落盘的 <see cref="TaskItem.ModelSource"/>。
    /// </summary>
    public static string ResolveModelSource(
        string? requestedAdapter,
        string? requestedModel,
        string? inheritedTagModel = null)
    {
        bool autoAdapter = UserModelTiersConfig.IsAutoOrTierAdapter(requestedAdapter);
        if (autoAdapter && string.IsNullOrWhiteSpace(requestedModel))
        {
            if (!string.IsNullOrWhiteSpace(inheritedTagModel))
            {
                return UserModelTiersConfig.TryNormalizeTierKey(inheritedTagModel, out string tagTier)
                    ? FormatTierModelSource(tagTier)
                    : BoardCoreConsts.MODEL_SOURCE_EXPLICIT;
            }

            return BoardCoreConsts.MODEL_SOURCE_DEFAULT;
        }

        if (autoAdapter && UserModelTiersConfig.TryNormalizeTierKey(requestedModel, out string reqTier))
        {
            return FormatTierModelSource(reqTier);
        }

        return BoardCoreConsts.MODEL_SOURCE_EXPLICIT;
    }

    /// <summary>
    /// 将单条/批量更新请求中的模型切换参数解析并应用到目标工单。
    /// 若请求既未开启 <paramref name="useDefaultModel"/> 也未指定 adapter/model，则返回 <c>false</c> 且不修改工单。
    /// </summary>
    public static bool TryApplyModelUpdate(
        TaskItem task,
        BoardProjectConfig config,
        bool useDefaultModel,
        string? requestedAdapter,
        string? requestedModel)
    {
        ArgumentNullException.ThrowIfNull(task);
        ArgumentNullException.ThrowIfNull(config);

        if (useDefaultModel)
        {
            (string resolvedAdapter, string resolvedModel) = config.UserModelTiers.ResolveAdapterAndModel(
                requestedAdapter: null,
                requestedModel: null,
                inheritedTagModel: null,
                config.DefaultAdapter,
                config.DefaultModel);
            task.AdapterName = resolvedAdapter;
            task.Model = resolvedModel;
            task.ModelSource = BoardCoreConsts.MODEL_SOURCE_DEFAULT;
            return true;
        }

        bool hasRequestAdapter = !string.IsNullOrWhiteSpace(requestedAdapter);
        bool hasRequestModel = !string.IsNullOrWhiteSpace(requestedModel);
        if (!hasRequestAdapter && !hasRequestModel)
        {
            return false;
        }

        string? targetAdapter = hasRequestAdapter
            ? requestedAdapter!.Trim()
            : (UserModelTiersConfig.TryNormalizeTierKey(requestedModel, out _) ? null : task.AdapterName);
        string targetModel = hasRequestModel
            ? requestedModel!.Trim()
            : task.Model;

        (string resolvedAdapter2, string resolvedModel2) = config.UserModelTiers.ResolveAdapterAndModel(
            targetAdapter,
            targetModel,
            inheritedTagModel: null,
            config.DefaultAdapter,
            config.DefaultModel);
        task.AdapterName = resolvedAdapter2;
        task.Model = resolvedModel2;
        task.ModelSource = ResolveModelSource(requestedAdapter, requestedModel);
        return true;
    }

    /// <summary>
    /// 计算两个默认配置快照之间发生解析结果变化的模型档位集合。
    /// </summary>
    public static HashSet<string> ComputeChangedTiers(
        EffectiveModelDefaultsSnapshot oldDefaults,
        EffectiveModelDefaultsSnapshot newDefaults)
    {
        HashSet<string> changedTiers = new(StringComparer.OrdinalIgnoreCase);
        foreach (string tierKey in AllTierKeys)
        {
            oldDefaults.TierResolutions.TryGetValue(tierKey, out (string AdapterName, string Model) oldTier);
            newDefaults.TierResolutions.TryGetValue(tierKey, out (string AdapterName, string Model) newTier);
            if (!string.Equals(oldTier.AdapterName, newTier.AdapterName, StringComparison.OrdinalIgnoreCase) ||
                !string.Equals(oldTier.Model, newTier.Model, StringComparison.OrdinalIgnoreCase))
            {
                changedTiers.Add(tierKey);
            }
        }

        return changedTiers;
    }

    /// <summary>
    /// 当默认模型或档位映射变更时，按工单的 <see cref="TaskItem.ModelSource"/>（及旧版未记录 ModelSource 的兼容推导）
    /// 计算未开始工单应同步的目标运行环境、模型与更新后的 ModelSource。
    /// </summary>
    public static bool TryResolveDefaultSyncTarget(
        TaskItem task,
        EffectiveModelDefaultsSnapshot oldDefaults,
        EffectiveModelDefaultsSnapshot newDefaults,
        bool defaultChanged,
        IReadOnlySet<string> changedTiers,
        out string targetAdapter,
        out string targetModel,
        out string? nextSource,
        out string reason)
    {
        targetAdapter = string.Empty;
        targetModel = string.Empty;
        nextSource = task.ModelSource;
        reason = string.Empty;

        if (string.Equals(task.ModelSource, BoardCoreConsts.MODEL_SOURCE_DEFAULT, StringComparison.OrdinalIgnoreCase))
        {
            targetAdapter = newDefaults.DefaultAdapter;
            targetModel = newDefaults.DefaultModel;
            reason = "默认模型配置变更";
        }
        else if (TryParseTierModelSource(task.ModelSource, out string tierKey))
        {
            if (newDefaults.TierResolutions.TryGetValue(tierKey, out (string AdapterName, string Model) newTier) &&
                !string.IsNullOrWhiteSpace(newTier.AdapterName) &&
                !string.IsNullOrWhiteSpace(newTier.Model))
            {
                targetAdapter = newTier.AdapterName;
                targetModel = newTier.Model;
                reason = $"模型档位 ({tierKey}) 配置变更";
            }
        }
        else if (string.Equals(task.ModelSource, BoardCoreConsts.MODEL_SOURCE_EXPLICIT, StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }
        else
        {
            // 兼容旧版未记录 ModelSource 的未开始工单：按原默认解析值或档位解析值匹配。
            if (defaultChanged &&
                string.Equals(task.AdapterName, oldDefaults.DefaultAdapter, StringComparison.OrdinalIgnoreCase) &&
                string.Equals(task.Model, oldDefaults.DefaultModel, StringComparison.OrdinalIgnoreCase))
            {
                targetAdapter = newDefaults.DefaultAdapter;
                targetModel = newDefaults.DefaultModel;
                nextSource = BoardCoreConsts.MODEL_SOURCE_DEFAULT;
                reason = "默认模型配置变更";
            }
            else
            {
                foreach (string changedTierKey in changedTiers)
                {
                    if (!oldDefaults.TierResolutions.TryGetValue(changedTierKey, out (string AdapterName, string Model) oldTier) ||
                        !newDefaults.TierResolutions.TryGetValue(changedTierKey, out (string AdapterName, string Model) newTier))
                    {
                        continue;
                    }

                    bool matchesResolvedTier =
                        string.Equals(task.AdapterName, oldTier.AdapterName, StringComparison.OrdinalIgnoreCase) &&
                        string.Equals(task.Model, oldTier.Model, StringComparison.OrdinalIgnoreCase);
                    bool matchesRawTierAlias =
                        UserModelTiersConfig.TryNormalizeTierKey(task.Model, out string rawTier) &&
                        string.Equals(rawTier, changedTierKey, StringComparison.OrdinalIgnoreCase) &&
                        string.Equals(task.AdapterName, oldTier.AdapterName, StringComparison.OrdinalIgnoreCase);

                    if (matchesResolvedTier || matchesRawTierAlias)
                    {
                        targetAdapter = newTier.AdapterName;
                        targetModel = newTier.Model;
                        nextSource = FormatTierModelSource(changedTierKey);
                        reason = $"模型档位 ({changedTierKey}) 配置变更";
                        break;
                    }
                }
            }
        }

        if (string.IsNullOrWhiteSpace(targetAdapter) || string.IsNullOrWhiteSpace(targetModel))
        {
            return false;
        }

        if (string.Equals(task.AdapterName, targetAdapter, StringComparison.OrdinalIgnoreCase) &&
            string.Equals(task.Model, targetModel, StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        return true;
    }
}
