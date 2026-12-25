namespace AgentBoard.Core.Models;

/// <summary>
/// 乐观并发修订号冲突异常（映射 HTTP 409 / 错误码 STALE_REVISION / CLI 退出码 4）。
/// 协议强制 retryable=false：严禁智能体收到冲突后静默拉取新版修订号重试覆盖人工或并发修改。
/// </summary>
public sealed class StaleRevisionException : Exception
{
    public const string ERROR_CODE = "STALE_REVISION";

    public long TaskId { get; }
    public long ExpectedRevision { get; }
    public long CurrentRevision { get; }
    public string? LastReason { get; }
    public bool Retryable => false;

    public StaleRevisionException(
        long taskId,
        long expectedRevision,
        long currentRevision,
        string? lastReason = null,
        string? message = null)
        : base(string.IsNullOrWhiteSpace(message)
            ? BuildDefaultMessage(taskId, expectedRevision, currentRevision, lastReason)
            : message)
    {
        TaskId = taskId;
        ExpectedRevision = expectedRevision;
        CurrentRevision = currentRevision;
        LastReason = string.IsNullOrWhiteSpace(lastReason) ? null : lastReason.Trim();
    }

    public object ToPayload() => new
    {
        code = ERROR_CODE,
        error = Message,
        taskId = TaskId,
        expectedRevision = ExpectedRevision,
        currentRevision = CurrentRevision,
        lastReason = LastReason,
        retryable = false
    };

    private static string BuildDefaultMessage(
        long taskId,
        long expectedRevision,
        long currentRevision,
        string? lastReason)
    {
        string reasonSuffix = string.IsNullOrWhiteSpace(lastReason)
            ? string.Empty
            : $"（最近变更：{lastReason.Trim()}）";
        return $"工单 #{taskId} 修订号已过期：期望 r{expectedRevision}，当前 r{currentRevision}{reasonSuffix}。请重新读取最新状态核对意图，严禁静默重试覆盖他人修改。";
    }
}
