using System.Text.Json.Serialization;

namespace AgentBoard.Core.Models;

/// <summary>
/// 运行中补充指令的投递策略：
/// - NextStepBoundary：安全排队，在下一工作流步骤边界或续跑时注入动态尾部（绝不破坏 Prefix Cache）。
/// - LiveIfSupported：若当前 Harness 声明支持且会话活跃则优先原地追发；不支持或投递失败时自动安全降级为 NextStepBoundary。
/// </summary>
[JsonConverter(typeof(JsonStringEnumConverter))]
public enum Enum_SteeringDeliveryMode
{
    NextStepBoundary = 0,
    LiveIfSupported = 1
}

public static class SteeringDeliveryChannels
{
    public const string QUEUED = "queued";
    public const string STEP_BOUNDARY = "step_boundary";
    public const string LIVE_DELIVERED = "live_delivered";
    public const string DEGRADED_TO_STEP_BOUNDARY = "degraded_to_step_boundary";
}

/// <summary>
/// 运行中补充指令（Mid-flight Steering Note）实体模型。
/// </summary>
public sealed class TaskSteeringNote
{
    public long Id { get; set; }
    public long TaskId { get; set; }
    public string? WorkflowRunId { get; set; }
    public string Author { get; set; } = "human";
    public string Content { get; set; } = string.Empty;
    public Enum_SteeringDeliveryMode DeliveryMode { get; set; } = Enum_SteeringDeliveryMode.NextStepBoundary;
    public long BaseRevision { get; set; } = 1;
    public string DeliveryChannel { get; set; } = SteeringDeliveryChannels.QUEUED;
    public DateTimeOffset CreatedAtUtc { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset? ConsumedAtUtc { get; set; }
    public string? ConsumedByStepExecutionId { get; set; }
}

public sealed class EnqueueSteeringNoteRequest
{
    public string Content { get; set; } = string.Empty;
    public string? Author { get; set; }
    public Enum_SteeringDeliveryMode DeliveryMode { get; set; } = Enum_SteeringDeliveryMode.NextStepBoundary;
    public string? WorkflowRunId { get; set; }
    public long? ExpectedRevision { get; set; }
    public string? DeliveryChannel { get; set; }
}

public sealed record SteeringEnqueueResult(
    TaskSteeringNote Note,
    long RevisionBefore,
    long RevisionAfter,
    bool LiveDelivered = false,
    bool DegradedToQueue = false,
    string? DegradationReason = null,
    string? AdapterName = null,
    bool SupportsLiveSteering = false);

/// <summary>
/// 运行中补充指令被拒绝异常（如工单已终结/已归档，无法接受 mid-flight steering），对应 HTTP 409 STEERING_REJECTED / CLI 退出码 4。
/// </summary>
public sealed class SteeringRejectedException : InvalidOperationException
{
    public const string ERROR_CODE = "STEERING_REJECTED";

    public SteeringRejectedException(long taskId, string reason, string? currentStatus = null)
        : base(reason)
    {
        TaskId = taskId;
        Reason = reason;
        CurrentStatus = currentStatus;
    }

    public string Code => ERROR_CODE;
    public long TaskId { get; }
    public string Reason { get; }
    public string? CurrentStatus { get; }

    public object ToPayload()
    {
        return new
        {
            error = Message,
            code = Code,
            taskId = TaskId,
            currentStatus = CurrentStatus,
            retryable = false
        };
    }
}
