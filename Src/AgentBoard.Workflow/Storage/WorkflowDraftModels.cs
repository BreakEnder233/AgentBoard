namespace AgentBoard.Workflow.Storage;

public enum WorkflowDraftAssetKind
{
    Brick = 0,
    CheckPresetProposal = 1
}

public enum WorkflowDraftApprovalStatus
{
    Pending = 0,
    TrialApproved = 1,
    Promoted = 2,
    Rejected = 3
}

/// <summary>
/// 仓外工作流草稿资产（Brick 草稿或 CheckPreset 提案）的强指纹引用。
/// </summary>
public sealed record WorkflowDraftRef(string DraftId, string Sha256);

/// <summary>
/// 仓外 SQLite 表 <c>WorkflowDraftAssets</c> 持久化实体。
/// 严禁在未审批前落盘至任务 Worktree 或主仓受信任配置目录。
/// </summary>
public sealed class WorkflowDraftAssetRecord
{
    public string DraftId { get; set; } = string.Empty;
    public string? RepoId { get; set; }
    public WorkflowDraftAssetKind AssetKind { get; set; } = WorkflowDraftAssetKind.Brick;
    public string BareId { get; set; } = string.Empty;
    public long? SourceTaskId { get; set; }
    public string? SourceRunId { get; set; }
    public string ContentText { get; set; } = string.Empty;
    public string ContentSha256 { get; set; } = string.Empty;
    public WorkflowDraftApprovalStatus ApprovalStatus { get; set; } = WorkflowDraftApprovalStatus.Pending;
    public string? ApprovedBy { get; set; }
    public DateTimeOffset? ApprovedAtUtc { get; set; }
    public string? PromotedTargetRef { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; } = DateTimeOffset.UtcNow;
}

/// <summary>
/// 仓外工作流草稿资产持久化仓储契约。
/// </summary>
public interface IWorkflowDraftRepository
{
    void Initialize();

    void InsertDraft(WorkflowDraftAssetRecord draft);
    void UpdateDraft(WorkflowDraftAssetRecord draft);
    WorkflowDraftAssetRecord? GetDraft(string draftId);
    IReadOnlyList<WorkflowDraftAssetRecord> ListDrafts(
        string? repoId = null,
        WorkflowDraftAssetKind? assetKind = null,
        WorkflowDraftApprovalStatus? approvalStatus = null,
        long? sourceTaskId = null,
        string? sourceRunId = null,
        int limit = 100,
        int offset = 0);
    bool DeleteDraft(string draftId);

    T ExecuteInTransaction<T>(Func<T> action);
}
