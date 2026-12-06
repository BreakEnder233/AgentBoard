namespace AgentBoard.Core.Services;

/// <summary>
/// 操作系统级桌面消息通知发送器。
/// </summary>
public interface ISystemNotificationSender
{
    bool IsSupported { get; }
    Task<(bool Succeeded, string? ErrorMessage)> SendAsync(string title, string message, CancellationToken cancellationToken);
}
