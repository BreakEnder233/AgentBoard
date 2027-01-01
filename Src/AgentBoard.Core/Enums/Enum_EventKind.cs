namespace AgentBoard.Core.Enums;

public enum Enum_EventKind
{
    Created = 0,
    Published = 1,
    StatusChanged = 2,
    SessionStarted = 3,
    PlanSubmitted = 4,
    ImplementationStarted = 5,
    MergeSubmitted = 6,
    MergeSucceeded = 7,
    MergeRetried = 8,
    MergeFailed = 9,
    BlockedReported = 10,
    Cancelled = 11,
    Retried = 12,
    SystemNotice = 13,
    WaitingStarted = 14,
    WaitingResumed = 15,
    MessageSent = 16,
    BranchDelivered = 17,
    ScheduleOverlapWarning = 18,
    Archived = 19,
    Unarchived = 20,
    ScopeUpdated = 21,
    ScopeViolation = 22,
    ReviewRecorded = 23,
    DeliveryVerified = 24,
    DeliveryMismatch = 25,
    ParentAuditRecorded = 26,
    Reopened = 27
}
