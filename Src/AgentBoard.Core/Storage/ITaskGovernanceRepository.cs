using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Storage;

public interface ITaskGovernanceRepository
{
    long InsertPlanVersion(TaskPlanVersion version);
    IReadOnlyList<TaskPlanVersion> GetPlanVersions(long taskId);
    TaskPlanVersion? GetLatestPlanVersion(long taskId);

    long InsertScopeRevision(TaskScopeRevision revision);
    void UpdateScopeRevision(TaskScopeRevision revision);
    IReadOnlyList<TaskScopeRevision> GetScopeRevisions(long taskId);
    IReadOnlyDictionary<long, int> GetPendingExpandCountsByTask();

    long InsertReview(TaskReviewRecord review);
    IReadOnlyList<TaskReviewRecord> GetReviews(long taskId);
    TaskReviewRecord? GetLatestReview(long taskId);

    long InsertDeliveredChangeSet(TaskDeliveredChangeSet changeSet);
    IReadOnlyList<TaskDeliveredChangeSet> GetDeliveredChangeSets(long taskId);
    TaskDeliveredChangeSet? GetLatestDeliveredChangeSet(long taskId);

    long InsertOrUpdateRound(TaskRoundRecord round);
    IReadOnlyList<TaskRoundRecord> GetRounds(long taskId);
    TaskRoundRecord? GetLatestRound(long taskId);

    long InsertParentAuditRound(TaskParentAuditRound round);
    IReadOnlyList<TaskParentAuditRound> GetParentAuditRounds(long taskId);
    TaskParentAuditRound? GetLatestParentAuditRound(long taskId);

    long InsertScaleWaiver(TaskScaleWaiver waiver);
    IReadOnlyList<TaskScaleWaiver> GetScaleWaivers(long taskId);
    TaskScaleWaiver? GetLatestScaleWaiver(long taskId);
}
