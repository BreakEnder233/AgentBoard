using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

/// <summary>
/// 维护当前串行合入任务的细粒度阶段状态，并在阶段变化时向看板推送通知。
/// </summary>
public sealed class MergeProgressTracker : IMergeProgressObserver
{
    private readonly BoardChangeNotifier _notifier;
    private readonly Lock _syncRoot = new();
    private ActiveMergeState? _active;

    public MergeProgressTracker(BoardChangeNotifier notifier)
    {
        _notifier = notifier;
    }

    public void BeginMerge(long taskId, string taskTitle)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        lock (_syncRoot)
        {
            _active = new ActiveMergeState
            {
                TaskId = taskId,
                TaskTitle = taskTitle,
                Stage = Enum_MergeStage.CheckingWorkspace,
                StartedAtUtc = now,
                StageStartedAtUtc = now
            };
        }

        _notifier.NotifyChanged($"merge_stage:{taskId}:{Enum_MergeStage.CheckingWorkspace}");
    }

    public void ReportStage(
        long taskId,
        Enum_MergeStage stage,
        string? detailNote = null,
        string? reusedVerifiedRunId = null,
        string? verifyRunId = null)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        lock (_syncRoot)
        {
            if (_active is null || _active.TaskId != taskId)
            {
                _active = new ActiveMergeState
                {
                    TaskId = taskId,
                    TaskTitle = $"#{taskId}",
                    Stage = stage,
                    StartedAtUtc = now,
                    StageStartedAtUtc = now,
                    DetailNote = detailNote,
                    ReusedVerifiedRunId = reusedVerifiedRunId,
                    VerifyRunId = verifyRunId
                };
            }
            else
            {
                if (_active.Stage != stage)
                {
                    _active.Stage = stage;
                    _active.StageStartedAtUtc = now;
                }
                if (detailNote is not null)
                {
                    _active.DetailNote = detailNote;
                }
                if (!string.IsNullOrWhiteSpace(reusedVerifiedRunId))
                {
                    _active.ReusedVerifiedRunId = reusedVerifiedRunId;
                }
                if (!string.IsNullOrWhiteSpace(verifyRunId))
                {
                    _active.VerifyRunId = verifyRunId;
                }
            }
        }

        _notifier.NotifyChanged($"merge_stage:{taskId}:{stage}");
    }

    public void EndMerge(long taskId)
    {
        bool cleared = false;
        lock (_syncRoot)
        {
            if (_active is not null && _active.TaskId == taskId)
            {
                _active = null;
                cleared = true;
            }
        }

        if (cleared)
        {
            _notifier.NotifyChanged($"merge_stage_ended:{taskId}");
        }
    }

    public ActiveMergeStatus? GetActiveStatus(long? verifyRemainingMs = null)
    {
        lock (_syncRoot)
        {
            if (_active is null)
            {
                return null;
            }

            long? estimatedRemainingMs = EstimateRemainingMs(_active.Stage, verifyRemainingMs);
            return new ActiveMergeStatus
            {
                TaskId = _active.TaskId,
                TaskTitle = _active.TaskTitle,
                Stage = _active.Stage,
                StageLabel = FormatStageLabel(_active.Stage),
                StageIndex = (int)_active.Stage,
                TotalStages = BoardCoreConsts.MERGE_TOTAL_STAGES,
                StartedAtUtc = _active.StartedAtUtc,
                StageStartedAtUtc = _active.StageStartedAtUtc,
                DetailNote = _active.DetailNote,
                ReusedVerifiedRunId = _active.ReusedVerifiedRunId,
                VerifyRunId = _active.VerifyRunId,
                EstimatedRemainingMs = estimatedRemainingMs
            };
        }
    }

    public static string FormatStageLabel(Enum_MergeStage stage) => stage switch
    {
        Enum_MergeStage.CheckingWorkspace => "检查工作区",
        Enum_MergeStage.FetchingBase => "拉取最新主干",
        Enum_MergeStage.Rebasing => "变基到主干",
        Enum_MergeStage.CheckingReuse => "校验测试复用",
        Enum_MergeStage.WaitingVerifySlot => "等待测试槽位",
        Enum_MergeStage.Verifying => "执行合并验证",
        Enum_MergeStage.PushingAndFastForwarding => "推送并更新主干",
        Enum_MergeStage.CleaningWorktree => "清理工作树",
        _ => stage.ToString()
    };

    private static long? EstimateRemainingMs(Enum_MergeStage stage, long? verifyRemainingMs)
    {
        long tailMs = stage switch
        {
            Enum_MergeStage.CheckingWorkspace => 12_000,
            Enum_MergeStage.FetchingBase => 10_000,
            Enum_MergeStage.Rebasing => 8_000,
            Enum_MergeStage.CheckingReuse => 6_000,
            Enum_MergeStage.WaitingVerifySlot => 5_000,
            Enum_MergeStage.Verifying => 5_000,
            Enum_MergeStage.PushingAndFastForwarding => 4_000,
            Enum_MergeStage.CleaningWorktree => 2_000,
            _ => 0
        };

        if (verifyRemainingMs.HasValue && verifyRemainingMs.Value > 0 &&
            stage is Enum_MergeStage.WaitingVerifySlot or Enum_MergeStage.Verifying)
        {
            return verifyRemainingMs.Value + tailMs;
        }

        if (stage is Enum_MergeStage.WaitingVerifySlot or Enum_MergeStage.Verifying)
        {
            return null;
        }

        return tailMs;
    }

    private sealed class ActiveMergeState
    {
        public long TaskId { get; init; }
        public string TaskTitle { get; init; } = string.Empty;
        public Enum_MergeStage Stage { get; set; }
        public DateTimeOffset StartedAtUtc { get; init; }
        public DateTimeOffset StageStartedAtUtc { get; set; }
        public string? DetailNote { get; set; }
        public string? ReusedVerifiedRunId { get; set; }
        public string? VerifyRunId { get; set; }
    }
}
