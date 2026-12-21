using System.Text;
using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

/// <summary>
/// 固定字节预算的进度摘要生成器：使用与 MCP/HTTP 完全一致的序列化器裁剪输出，确保严格 ≤ budgetBytes。
/// </summary>
public sealed class ProgressSummaryService
{
    public const int DEFAULT_BUDGET_BYTES = 2048;
    public const int MIN_BUDGET_BYTES = 512;
    public const int MAX_BUDGET_BYTES = 16384;

    private readonly ITaskRepository _taskRepository;
    private readonly ITaskGovernanceRepository _govRepository;
    private readonly TaskGovernanceService _governanceService;

    public ProgressSummaryService(
        ITaskRepository taskRepository,
        ITaskGovernanceRepository govRepository,
        TaskGovernanceService governanceService)
    {
        _taskRepository = taskRepository;
        _govRepository = govRepository;
        _governanceService = governanceService;
    }

    public TaskProgressSummary BuildProgress(
        long taskId,
        int budgetBytes = DEFAULT_BUDGET_BYTES,
        IReadOnlySet<string>? liveChangedPaths = null,
        string? liveCandidateFingerprint = null,
        string? latestVerifyStatus = null)
    {
        int clampedBudget = Math.Clamp(budgetBytes <= 0 ? DEFAULT_BUDGET_BYTES : budgetBytes, MIN_BUDGET_BYTES, MAX_BUDGET_BYTES);
        IReadOnlyList<TaskItem> allTasks = _taskRepository.GetAllTasks();
        TaskItem task = allTasks.FirstOrDefault(t => t.Id == taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        IReadOnlyList<TaskEvent> events = _taskRepository.GetTaskEvents(taskId, 40);
        IReadOnlyList<TaskRoundRecord> rounds = _govRepository.GetRounds(taskId);
        TaskRoundRecord? latestRound = rounds.FirstOrDefault();
        TaskReviewRecord? latestReview = _govRepository.GetLatestReview(taskId);
        TaskDeliveredChangeSet? latestDelivery = _govRepository.GetLatestDeliveredChangeSet(taskId);

        IEnumerable<string> pathsToCheck = liveChangedPaths is not null
            ? liveChangedPaths
            : task.ChangedFiles;
        ScopeEvaluationResult scopeEval = _governanceService.EvaluateChangedPaths(task, pathsToCheck);
        int outCount = scopeEval.OutOfScopeFiles.Count > 0
            ? scopeEval.OutOfScopeFiles.Count
            : (latestRound?.OutOfScopeCount ?? 0);
        int excCount = scopeEval.ExcludedViolations.Count;

        string scopeStatus = excCount > 0 || outCount > 0
            ? "violation"
            : (task.AllowedScopes.Count > 0 || task.ExcludedScopes.Count > 0 ? "ok" : "unscoped");

        bool reviewStale = latestReview is not null &&
            !string.IsNullOrWhiteSpace(liveCandidateFingerprint) &&
            !string.Equals(latestReview.CandidateFingerprint, liveCandidateFingerprint, StringComparison.OrdinalIgnoreCase);

        string reviewStatus = latestReview is null
            ? "none"
            : (reviewStale ? "stale" : latestReview.Verdict.ToString().ToLowerInvariant());

        string deliveryStatus = latestDelivery?.ByteVerified == true
            ? $"verified:{latestDelivery.DeliveredRef[..Math.Min(12, latestDelivery.DeliveredRef.Length)]}"
            : (!string.IsNullOrWhiteSpace(task.MergedCommitHash)
                ? $"merged:{task.MergedCommitHash[..Math.Min(12, task.MergedCommitHash.Length)]}"
                : (!string.IsNullOrWhiteSpace(task.DeliveredBranchHash)
                    ? $"branch:{task.DeliveredBranchHash[..Math.Min(12, task.DeliveredBranchHash.Length)]}"
                    : "pending"));

        List<TaskItem> allSubtasks = allTasks.Where(t => t.ParentTaskId == taskId).OrderBy(t => t.Id).ToList();
        List<TaskItem> subtasks = allSubtasks.Where(t => !t.IsArchived).ToList();
        ProgressSubtaskRollup? rollup = subtasks.Count > 0 ? BuildSubtaskRollup(subtasks) : null;
        TaskGovernanceSummary govSummary = _governanceService.BuildCompactSummary(task, liveCandidateFingerprint, allSubtasks);

        List<string> recentEventTexts = events
            .TakeLast(5)
            .Reverse()
            .Select(e => $"[{e.Kind}] {TruncateChars(e.Message, 80)}")
            .ToList();
        int omittedEvents = Math.Max(0, events.Count - recentEventTexts.Count);

        TaskProgressSummary summary = new()
        {
            TaskId = task.Id,
            Title = TruncateChars(task.Title, 80),
            Status = task.Status.ToString(),
            PlanVersion = task.CurrentPlanVersion,
            ScopeRevision = task.CurrentScopeRevision,
            ScopeStatus = scopeStatus,
            OutOfScopeCount = outCount,
            ExcludedCount = excCount,
            ReviewStatus = reviewStatus,
            VerifyStatus = string.IsNullOrWhiteSpace(latestVerifyStatus) ? (latestRound?.TestStatus ?? "none") : latestVerifyStatus,
            DeliveryStatus = deliveryStatus,
            Unresolved = latestRound?.Unresolved.Take(6).Select(u => TruncateChars(u, 80)).ToList() ?? [],
            NextAction = DetermineNextAction(task, scopeStatus, reviewStatus, govSummary),
            SubtaskRollup = rollup,
            SampleOutOfScope = scopeEval.ExcludedViolations.Concat(scopeEval.OutOfScopeFiles).Take(6).ToList(),
            RecentEvents = recentEventTexts,
            Truncated = omittedEvents > 0,
            OmittedEventsCount = omittedEvents,
            Pointers = BuildPointers(task.Id, subtasks.Count > 0, omittedEvents > 0)
        };

        return EnforceBudget(summary, events.Count, clampedBudget);
    }

    private ProgressSubtaskRollup BuildSubtaskRollup(IReadOnlyList<TaskItem> subtasks)
    {
        ProgressSubtaskRollup rollup = new() { Total = subtasks.Count };
        List<ProgressAttentionSubtask> attention = [];
        IReadOnlyDictionary<long, int> pendingMap = _govRepository.GetPendingExpandCountsByTask();

        foreach (TaskItem sub in subtasks)
        {
            switch (sub.Status)
            {
                case Enum_TaskStatus.Done:
                    rollup.Done++;
                    break;
                case Enum_TaskStatus.Running:
                    rollup.Running++;
                    break;
                case Enum_TaskStatus.Queued:
                    rollup.Queued++;
                    break;
                case Enum_TaskStatus.Blocked:
                    rollup.Blocked++;
                    break;
                case Enum_TaskStatus.Failed:
                    rollup.Failed++;
                    break;
                case Enum_TaskStatus.PlanReady:
                    rollup.PlanReady++;
                    break;
                default:
                    rollup.Other++;
                    break;
            }

            pendingMap.TryGetValue(sub.Id, out int pendingExpand);
            if (sub.Status is Enum_TaskStatus.Failed or Enum_TaskStatus.PlanReady || pendingExpand > 0)
            {
                string issue = sub.Status == Enum_TaskStatus.Failed
                    ? TruncateChars(sub.LastError ?? "失败", 60)
                    : pendingExpand > 0
                        ? $"待批扩范围×{pendingExpand}"
                        : "待审批方案";
                attention.Add(new ProgressAttentionSubtask
                {
                    TaskId = sub.Id,
                    Title = TruncateChars(sub.Title, 40),
                    Status = sub.Status.ToString(),
                    Issue = issue
                });
            }
        }

        rollup.AttentionItems = attention.Take(5).ToList();
        return rollup;
    }

    private static TaskProgressSummary EnforceBudget(TaskProgressSummary summary, int totalEventCount, int budgetBytes)
    {
        if (MeasureBytes(summary) <= budgetBytes)
        {
            return summary;
        }

        // 1. 优先裁剪历史事件列表并更新计数与指针。
        while (summary.RecentEvents.Count > 0 && MeasureBytes(summary) > budgetBytes)
        {
            summary.RecentEvents.RemoveAt(summary.RecentEvents.Count - 1);
            summary.OmittedEventsCount = Math.Max(0, totalEventCount - summary.RecentEvents.Count);
            summary.Truncated = true;
            if (!summary.Pointers.Contains("agentboard analytics timeline"))
            {
                summary.Pointers.Add("agentboard analytics timeline");
            }
        }

        // 2. 裁剪越界样例路径。
        while (summary.SampleOutOfScope.Count > 0 && MeasureBytes(summary) > budgetBytes)
        {
            summary.SampleOutOfScope.RemoveAt(summary.SampleOutOfScope.Count - 1);
            summary.Truncated = true;
        }

        // 3. 折叠子单异常展开项（保留统计计数）。
        if (summary.SubtaskRollup is not null)
        {
            while (summary.SubtaskRollup.AttentionItems.Count > 0 && MeasureBytes(summary) > budgetBytes)
            {
                summary.SubtaskRollup.AttentionItems.RemoveAt(summary.SubtaskRollup.AttentionItems.Count - 1);
                summary.Truncated = true;
            }
        }

        // 4. 裁剪未决项。
        while (summary.Unresolved.Count > 0 && MeasureBytes(summary) > budgetBytes)
        {
            summary.Unresolved.RemoveAt(summary.Unresolved.Count - 1);
            summary.Truncated = true;
        }

        // 5. 缩短文本字段与次要指针。
        if (MeasureBytes(summary) > budgetBytes)
        {
            summary.NextAction = TruncateChars(summary.NextAction, 32);
            summary.Title = TruncateChars(summary.Title, 32);
            summary.Truncated = true;
        }

        if (MeasureBytes(summary) > budgetBytes)
        {
            summary.SubtaskRollup = null;
            summary.NextAction = string.Empty;
            summary.Title = TruncateChars(summary.Title, 16);
            summary.Pointers = summary.Pointers.Take(1).ToList();
        }

        // 6. 极小预算下的保底最小结构（确保严格 ≤ budgetBytes）。
        if (MeasureBytes(summary) > budgetBytes)
        {
            return new TaskProgressSummary
            {
                TaskId = summary.TaskId,
                Title = string.Empty,
                Status = summary.Status,
                PlanVersion = summary.PlanVersion,
                ScopeRevision = summary.ScopeRevision,
                ScopeStatus = summary.ScopeStatus,
                OutOfScopeCount = summary.OutOfScopeCount,
                ExcludedCount = summary.ExcludedCount,
                ReviewStatus = summary.ReviewStatus,
                VerifyStatus = summary.VerifyStatus,
                DeliveryStatus = summary.DeliveryStatus,
                Truncated = true,
                OmittedEventsCount = totalEventCount,
                Pointers = []
            };
        }

        return summary;
    }

    private static int MeasureBytes(TaskProgressSummary summary)
    {
        string json = JsonSerializer.Serialize(summary, BoardJsonOptions.McpCompact);
        return Encoding.UTF8.GetByteCount(json);
    }

    private static string DetermineNextAction(
        TaskItem task,
        string scopeStatus,
        string reviewStatus,
        TaskGovernanceSummary? govSummary = null)
    {
        if (task.Status == Enum_TaskStatus.PlanReady) return "审批方案并开工";
        if (task.Status == Enum_TaskStatus.Failed) return "排查失败原因或重试";
        if (scopeStatus == "violation") return "处理范围越界或申请扩范围";
        if (reviewStatus is "stale" or "needschanges" or "blocked") return "针对当前版本重审";
        if (govSummary is { RequireParentAuditRound: true } &&
            task.Status is Enum_TaskStatus.Running or Enum_TaskStatus.Planning &&
            (govSummary.LatestParentAuditVerdict != Enum_ReviewVerdict.Passed || govSummary.ParentAuditStale))
        {
            return "完成父单独立子代理审计轮次并达成共识后再收尾";
        }
        if (task.Status == Enum_TaskStatus.Done) return "已完成";
        if (task.Status == Enum_TaskStatus.MergeQueued) return "等待合并队列完成";
        return "继续执行或等待推进";
    }

    private static List<string> BuildPointers(long taskId, bool hasSubtasks, bool hasOmittedEvents)
    {
        List<string> pointers = [$"agentboard task get {taskId}"];
        if (hasOmittedEvents)
        {
            pointers.Add("agentboard analytics timeline");
        }
        if (hasSubtasks)
        {
            pointers.Add($"agentboard task list --parent {taskId}");
        }
        return pointers;
    }

    private static string TruncateChars(string text, int maxChars)
    {
        if (string.IsNullOrEmpty(text) || text.Length <= maxChars)
        {
            return text;
        }
        return maxChars <= 1 ? text[..maxChars] : $"{text[..(maxChars - 1)]}…";
    }
}
