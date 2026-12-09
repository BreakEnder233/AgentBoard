namespace AgentBoard.Core.Configuration;

/// <summary>
/// 仓库级测试步骤展示标签自定义规则。
/// </summary>
public sealed class StepLabelRule
{
    public string Contains { get; set; } = string.Empty;
    public string Label { get; set; } = string.Empty;
}
