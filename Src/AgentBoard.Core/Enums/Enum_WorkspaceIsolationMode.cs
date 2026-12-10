namespace AgentBoard.Core.Enums;

/// <summary>
/// 工作区隔离策略：Auto 根据仓库体积自动决定、Isolated 强制完整隔离目录/Worktree、InPlaceBackup 原地受影响文件备份（串行执行）。
/// </summary>
public enum Enum_WorkspaceIsolationMode
{
    Auto = 0,
    Isolated = 1,
    InPlaceBackup = 2
}
