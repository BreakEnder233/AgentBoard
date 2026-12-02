namespace AgentBoard.Server.Services;

public enum Enum_MergeRetryDeliveryStatus
{
    NotDelivered = 0,
    DeliveredImmediately = 1,
    QueuedForOriginalSession = 2
}
