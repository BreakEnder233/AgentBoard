namespace AgentBoard.Core.Enums;

public enum Enum_SessionActivityKind
{
    None = 0,
    Active = 1,
    WaitingTest = 2,
    WaitingMerge = 3,
    WaitingCollab = 4,
    WaitingDispatch = 5,
    SubagentActive = 6,
    SuspectedStale = 7,
    SessionNotFound = 8
}
