namespace AgentBoard.Core.Enums;

/// <summary>
/// 串行合并队列执行过程中的细粒度阶段。
/// </summary>
public enum Enum_MergeStage
{
    CheckingWorkspace = 1,
    FetchingBase = 2,
    Rebasing = 3,
    CheckingReuse = 4,
    WaitingVerifySlot = 5,
    Verifying = 6,
    PushingAndFastForwarding = 7,
    CleaningWorktree = 8
}
