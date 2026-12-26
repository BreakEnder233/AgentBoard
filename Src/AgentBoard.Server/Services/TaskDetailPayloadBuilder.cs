using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// 统一工单详情投影构建器（供 HTTP <c>GET /api/tasks/{id}</c> 与 MCP <c>board_get_task</c> 共享），
/// 消除双轨会话提示解析、实时运行态探测、等待状态汇总与紧凑详情投影的重复代码。
/// </summary>
public static class TaskDetailPayloadBuilder
{
    public const string COMPACT_DETAIL_HINT =
        "默认返回紧凑详情（仅含未读消息与最近 5 条事件，省略 StageSpans）；传 --full 可查看完整历史，或执行 `agentboard task progress` 获取更精简进度。";

    public static Task<object> BuildAsync(
        BoardRepositoryContext ctx,
        TaskDetailSnapshot detail,
        HarnessAdapterRegistry adapterRegistry,
        bool includeFull,
        bool includeCompactEnvelope,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(ctx);
        return BuildAsync(
            detail,
            ctx.BoardService,
            ctx.Coordinator,
            adapterRegistry,
            ctx.WakeHub,
            ctx.CollaborationWaitHub,
            ctx.MergeWaitHub,
            ctx.TestQueueService,
            includeFull,
            includeCompactEnvelope,
            cancellationToken);
    }

    public static async Task<object> BuildAsync(
        TaskDetailSnapshot detail,
        TaskBoardService boardService,
        TaskExecutionCoordinator coordinator,
        HarnessAdapterRegistry adapterRegistry,
        SessionWakeHub wakeHub,
        CollaborationWaitHub? collabWaitHub,
        MergeWaitHub? mergeWaitHub,
        TestExecutionQueueService? testQueueService,
        bool includeFull,
        bool includeCompactEnvelope,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(detail);
        ArgumentNullException.ThrowIfNull(boardService);
        ArgumentNullException.ThrowIfNull(coordinator);
        ArgumentNullException.ThrowIfNull(adapterRegistry);
        ArgumentNullException.ThrowIfNull(wakeHub);

        long taskId = detail.Task.Id;
        string openHint = ResolveSessionOpenHint(detail.Task, adapterRegistry);
        AdapterSessionStatus? liveStatus = await coordinator
            .TryGetLiveSessionStatusFastAsync(detail.Task, cancellationToken)
            .ConfigureAwait(false);

        string? liveSessionState = liveStatus?.RunState.ToString();
        bool waiterConnected = wakeHub.HasActiveWaiter(taskId);
        bool collabWaiterConnected = collabWaitHub?.HasActiveWaiter(taskId) ?? false;
        bool mergeWaiterConnected = mergeWaitHub?.HasActiveWaiter(taskId) ?? false;
        bool pendingMergeRetry = mergeWaitHub?.HasPendingRetry(taskId) ?? false;
        bool isStaleSession = boardService.Runtime.IsStaleSession(taskId);
        var sessionActivity = boardService.Runtime.GetSessionActivity(taskId);
        TestRunRecord? latestTestRun = testQueueService?.GetLatestRunForTask(taskId);

        if (!includeCompactEnvelope)
        {
            return new
            {
                detail,
                sessionOpenHint = openHint,
                liveSessionState,
                waiterConnected,
                collabWaiterConnected,
                mergeWaiterConnected,
                pendingMergeRetry,
                isStaleSession,
                sessionActivity,
                latestTestRun
            };
        }

        if (includeFull)
        {
            return new
            {
                detail,
                compact = false,
                sessionOpenHint = openHint,
                liveSessionState,
                waiterConnected,
                collabWaiterConnected,
                mergeWaiterConnected,
                pendingMergeRetry,
                isStaleSession,
                sessionActivity,
                latestTestRun
            };
        }

        return new
        {
            detail = BuildCompactDetail(detail),
            compact = true,
            hint = COMPACT_DETAIL_HINT,
            sessionOpenHint = openHint,
            liveSessionState,
            waiterConnected,
            collabWaiterConnected,
            mergeWaiterConnected,
            pendingMergeRetry,
            isStaleSession,
            sessionActivity,
            latestTestRun
        };
    }

    public static string ResolveSessionOpenHint(TaskItem task, HarnessAdapterRegistry adapterRegistry)
    {
        if (string.IsNullOrWhiteSpace(task.SessionId))
        {
            return string.Empty;
        }

        try
        {
            string currentAdapter = TaskBoardService.ResolveCurrentSessionAdapter(task);
            return adapterRegistry.Resolve(currentAdapter).BuildSessionOpenHint(task.SessionId);
        }
        catch
        {
            return task.SessionId;
        }
    }

    public static object BuildCompactDetail(TaskDetailSnapshot detail)
    {
        return new
        {
            detail.Task,
            parentTask = detail.ParentTask is null
                ? null
                : new { detail.ParentTask.Id, detail.ParentTask.Title, status = detail.ParentTask.Status.ToString() },
            detail.SubtaskProgress,
            subtasks = detail.Subtasks.Select(s => new
            {
                s.Id,
                s.Title,
                status = s.Status.ToString(),
                s.MergedCommitHash,
                s.DeliveredBranchHash
            }).ToList(),
            detail.Tags,
            detail.Prerequisites,
            dependents = detail.Dependents.Select(d => new
            {
                d.Id,
                d.Title,
                status = d.Status.ToString()
            }).ToList(),
            detail.UnreadMessageCount,
            messages = detail.Messages.Where(m => m.ReadAtUtc is null).ToList(),
            totalEventCount = detail.Events.Count,
            events = detail.Events.TakeLast(5).Reverse().ToList(),
            detail.Attachments,
            detail.StorageDirPath,
            workspaceFiles = detail.WorkspaceFiles.Select(f => new
            {
                f.RelativePath,
                f.Role,
                f.SizeBytes,
                f.MimeType
            }).ToList(),
            detail.Governance
        };
    }
}
