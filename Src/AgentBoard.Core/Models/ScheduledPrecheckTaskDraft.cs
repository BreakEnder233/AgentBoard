using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

/// <summary>
/// 前置检查协议中单条待派发工单草案；未提供的字段自动回退到所属定时任务默认配置。
/// </summary>
public sealed class ScheduledPrecheckTaskDraft
{
    public string? IssueKey { get; init; }
    public string? Title { get; init; }
    public string? Description { get; init; }
    public string? Model { get; init; }
    public Enum_ExecutionMode? ExecutionMode { get; init; }
    public string? WorkflowId { get; init; }
    public Dictionary<string, string>? WorkflowInputs { get; init; }
    public int? Priority { get; init; }
    public string? VerifyPreset { get; init; }
    public bool? AutoMerge { get; init; }
    public string? AdapterName { get; init; }
    public bool? PublishImmediately { get; init; }
    public List<long>? TagIds { get; init; }
}
