namespace AgentBoard.Adapters.Models;

/// <summary>
/// 适配器启动前自检失败或跨仓不匹配等结构化可降级异常（非瞬时故障）。
/// 调用方可据此按策略路由其他可用适配器或显式诚实降级（如 caller_driven_degraded）。
/// </summary>
public sealed class AdapterLaunchDegradedException : InvalidOperationException
{
    public AdapterLaunchDegradedException(
        string errorCode,
        string adapterName,
        string message,
        IReadOnlyDictionary<string, string>? details = null)
        : base(message)
    {
        ErrorCode = errorCode;
        AdapterName = adapterName;
        Details = details ?? new Dictionary<string, string>(StringComparer.Ordinal);
    }

    public string ErrorCode { get; }
    public string AdapterName { get; }
    public IReadOnlyDictionary<string, string> Details { get; }
}
