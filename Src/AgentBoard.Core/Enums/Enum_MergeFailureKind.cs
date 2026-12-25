namespace AgentBoard.Core.Enums;

public enum Enum_MergeFailureKind
{
    None = 0,
    RebaseConflict = 1,
    VerifyFailed = 2,
    PushRejected = 3,
    WorkspaceInvalid = 4,
    InternalError = 5,
    DeliveryVerificationFailed = 6,
    TransientNetworkFailed = 7
}
