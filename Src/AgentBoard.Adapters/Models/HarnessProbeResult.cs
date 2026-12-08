namespace AgentBoard.Adapters.Models;

/// <summary>
/// 统一的适配器探活与连接测试响应模型。
/// </summary>
public sealed class HarnessProbeResult
{
    public string AdapterName { get; init; } = string.Empty;
    public bool Connected { get; init; }
    public string StatusSummary { get; init; } = string.Empty;
    public string Message { get; init; } = string.Empty;
    public int SyncedModelCount { get; init; }
    public IReadOnlyDictionary<string, string>? Details { get; init; }
}
