using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Services;

/// <summary>
/// 串行合并队列阶段观察者，供 Git 合并执行器与协调器实时上报当前阶段。
/// </summary>
public interface IMergeProgressObserver
{
    void BeginMerge(long taskId, string taskTitle);
    void ReportStage(long taskId, Enum_MergeStage stage, string? detailNote = null, string? reusedVerifiedRunId = null, string? verifyRunId = null);
    void EndMerge(long taskId);
}
