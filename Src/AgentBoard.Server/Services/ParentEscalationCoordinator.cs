using System.Collections.Concurrent;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// 父单设计师升级仲裁与离线会话唤醒协调器：
/// 1) 当子工单申请扩大修改范围、主动上报阻塞、向父单发送请示消息（Question/Instruction）或交付/合并/执行失败需介入时，
///    优先唤醒父单已登记的设计师会话进行评估裁决，避免直接升级到人工介入或造成等待死锁；
/// 2) 当离线 Waiting 工单收到可唤醒消息、挂起工单收到用户指令或执行 ForceWake 且无在线 waiter 时，
///    自动向绑定会话追发唤醒提示。
/// </summary>
public sealed class ParentEscalationCoordinator
{
    private static readonly TimeSpan DedupeWindow = TimeSpan.FromSeconds(30);

    private readonly TaskBoardService _boardService;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly CollaborationWaitHub _collaborationWaitHub;
    private readonly ILogger _logger;
    private readonly TaskMessageService? _messageService;
    private readonly ConcurrentDictionary<string, DateTimeOffset> _recentDispatches = new(StringComparer.Ordinal);

    public ParentEscalationCoordinator(
        TaskBoardService boardService,
        HarnessAdapterRegistry adapterRegistry,
        CollaborationWaitHub collaborationWaitHub,
        SessionWakeHub wakeHub,
        ILogger logger,
        TaskMessageService? messageService = null)
    {
        _ = wakeHub;
        _boardService = boardService;
        _adapterRegistry = adapterRegistry;
        _collaborationWaitHub = collaborationWaitHub;
        _logger = logger;
        _messageService = messageService;
    }

    public void OnParentEscalationRaised(ParentEscalationEvent escalation)
    {
        if (!ShouldAutoWakeDesigner(escalation.EscalationKind))
        {
            return;
        }

        string dedupeKey = $"{escalation.ParentTaskId}:{escalation.ChildTaskId}:{escalation.EscalationKind}:{escalation.PendingScopeRevisionId?.ToString() ?? "-"}";
        DateTimeOffset now = DateTimeOffset.UtcNow;
        if (_recentDispatches.TryGetValue(dedupeKey, out DateTimeOffset previous) && (now - previous) < DedupeWindow)
        {
            return;
        }

        _recentDispatches[dedupeKey] = now;
        PruneExpiredRecentDispatches(now);
        _ = Task.Run(async () =>
        {
            try
            {
                await TryWakeParentDesignerAsync(escalation, CancellationToken.None).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(
                    ex,
                    "自动唤醒父单 #{ParentTaskId} 设计师会话评估子工单 #{ChildTaskId} 失败",
                    escalation.ParentTaskId,
                    escalation.ChildTaskId);
            }
        });
    }

    public void OnTaskMessageSent(TaskMessage message, TaskItem targetTask)
    {
        if (TaskStateMachine.IsTerminal(targetTask.Status))
        {
            return;
        }

        // 若目标工单当前已有在线协作等待连接（--wait-collab），CollaborationWaitHub 会实时唤醒，无需额外追发。
        if (_collaborationWaitHub.HasActiveWaiter(targetTask.Id))
        {
            return;
        }

        // 场景 1：子工单向父单发送非系统请示/指令消息（Question/Instruction）-> 自动升级唤醒父单设计师会话。
        if (message.FromTaskId.HasValue &&
            message.SenderRole != Enum_MessageSenderRole.System &&
            message.Kind is Enum_MessageKind.Question or Enum_MessageKind.Instruction)
        {
            TaskItem? senderTask = _boardService.GetTaskDetail(message.FromTaskId.Value)?.Task;
            if (senderTask is not null && senderTask.ParentTaskId == targetTask.Id)
            {
                string preview = TruncateForSummary(message.Content, 300);
                OnParentEscalationRaised(new ParentEscalationEvent
                {
                    ParentTaskId = targetTask.Id,
                    ChildTaskId = senderTask.Id,
                    ChildTaskTitle = senderTask.Title,
                    EscalationKind = "ChildQuestion",
                    Summary = $"子工单 #{senderTask.Id}《{senderTask.Title}》向父单发送请示消息（#{message.Id}）：{preview}",
                    Reason = message.Content
                });
                return;
            }
        }

        if (!CollaborationWaitHub.IsActionableWakeMessage(message))
        {
            return;
        }

        // 场景 2：目标工单处于 Waiting 但无在线 waiter（如服务端重启/长连接断开）收到可唤醒消息 -> 恢复并追发原会话；
        // 注意：WaitKind=WorkflowApproval 严禁经由消息自动恢复或绕过审批门禁。
        // 场景 3：用户（SenderRole=User）向暂停/挂起中的非终态工单（Blocked/PlanReady/Failed）发送消息 -> 追发原会话提醒处理。
        bool isOfflineWaitingWake = targetTask.Status == Enum_TaskStatus.Waiting
            && targetTask.WaitKind != Enum_WaitKind.WorkflowApproval;
        bool isUserPokeToPausedTask =
            message.SenderRole == Enum_MessageSenderRole.User &&
            targetTask.Status is Enum_TaskStatus.Blocked or Enum_TaskStatus.PlanReady or Enum_TaskStatus.Failed;

        if (!isOfflineWaitingWake && !isUserPokeToPausedTask)
        {
            return;
        }

        string dedupeKey = $"msg-wake:{targetTask.Id}:{(isOfflineWaitingWake ? "waiting" : "user")}";
        DateTimeOffset now = DateTimeOffset.UtcNow;
        if (_recentDispatches.TryGetValue(dedupeKey, out DateTimeOffset previous) && (now - previous) < DedupeWindow)
        {
            return;
        }

        _recentDispatches[dedupeKey] = now;
        PruneExpiredRecentDispatches(now);
        _ = Task.Run(async () =>
        {
            try
            {
                await TryHandleOfflineMessageWakeAsync(message, targetTask, isOfflineWaitingWake, CancellationToken.None).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(
                    ex,
                    "处理工单 #{TaskId} 的离线消息唤醒失败（消息 #{MessageId}）",
                    targetTask.Id,
                    message.Id);
            }
        });
    }

    private void PruneExpiredRecentDispatches(DateTimeOffset now)
    {
        if (_recentDispatches.Count < 128)
        {
            return;
        }

        foreach ((string key, DateTimeOffset ts) in _recentDispatches)
        {
            if (now - ts >= DedupeWindow)
            {
                _recentDispatches.TryRemove(key, out _);
            }
        }

        if (_recentDispatches.Count >= 512)
        {
            _recentDispatches.Clear();
        }
    }

    public async Task<bool> TryHandleOfflineMessageWakeAsync(
        TaskMessage message,
        TaskItem targetTask,
        bool resumeFromWaiting,
        CancellationToken cancellationToken)
    {
        if (_collaborationWaitHub.HasActiveWaiter(targetTask.Id))
        {
            return false;
        }

        TaskItem? latest = _boardService.GetTaskDetail(targetTask.Id)?.Task;
        if (latest is null || TaskStateMachine.IsTerminal(latest.Status))
        {
            return false;
        }

        if (latest.Status == Enum_TaskStatus.Waiting && latest.WaitKind == Enum_WaitKind.WorkflowApproval)
        {
            return false;
        }

        if (resumeFromWaiting && latest.Status == Enum_TaskStatus.Waiting)
        {
            _boardService.ResumeFromWaiting(
                latest.Id,
                $"收到待处理工单消息（#{message.Id}），原等待连接已离线，已自动恢复并向原会话追发提醒。");
        }

        string senderLabel = message.SenderRole == Enum_MessageSenderRole.User
            ? "人工/看板用户"
            : message.FromTaskId.HasValue ? $"工单 #{message.FromTaskId.Value}" : "协作方";
        string wakeReason = $"收到来自 {senderLabel} 的新消息（#{message.Id} / {message.Kind}）：{TruncateForSummary(message.Content, 400)}";
        return await TryWakeOfflineSessionAsync(latest.Id, wakeReason, cancellationToken).ConfigureAwait(false);
    }

    public async Task<bool> TryWakeOfflineSessionAsync(long taskId, string reason, CancellationToken cancellationToken)
    {
        TaskItem? task = _boardService.GetTaskDetail(taskId)?.Task;
        if (task is null || TaskStateMachine.IsTerminal(task.Status))
        {
            return false;
        }

        if (task.Status == Enum_TaskStatus.Waiting && task.WaitKind == Enum_WaitKind.WorkflowApproval)
        {
            return false;
        }

        string? sessionId = ResolveDesignerSessionId(task);
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        string resolvedAdapterName = TaskBoardService.ResolveCurrentSessionAdapter(task, sessionId);
        IHarnessAdapter adapter;
        try
        {
            adapter = _adapterRegistry.Resolve(resolvedAdapterName);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "工单 #{TaskId} 适配器 {Adapter} 解析失败，无法追发唤醒消息", task.Id, resolvedAdapterName);
            return false;
        }

        if (!adapter.IsAvailable)
        {
            return false;
        }

        string prompt = BuildOfflineSessionWakePrompt(task, reason);
        bool sent = await adapter.SendPromptToSessionAsync(sessionId, prompt, cancellationToken).ConfigureAwait(false);
        if (sent)
        {
            _boardService.AppendTaskNotice(
                task.Id,
                $"无在线等待监听连接，已通过 {adapter.Name} 直接向原会话（{sessionId}）追发唤醒通知。");
            _logger.LogInformation(
                "已通过 {Adapter} 向工单 #{TaskId} 离线会话 {SessionId} 追发唤醒通知",
                adapter.Name,
                task.Id,
                sessionId);
        }

        return sent;
    }

    public async Task<bool> TryWakeParentDesignerAsync(ParentEscalationEvent escalation, CancellationToken cancellationToken)
    {
        TaskItem? parent = _boardService.GetTaskDetail(escalation.ParentTaskId)?.Task;
        if (parent is null || TaskStateMachine.IsTerminal(parent.Status))
        {
            return false;
        }

        // 仅当父单存在活跃的 CollaborationWaitHub（--wait-collab）监听时才由其实时接收信箱唤醒；
        // 注意：SessionWakeHub（--wait-task）只监听前置工单全部完成派发，不会因信箱消息唤醒，严禁据此跳过追发！
        if (_collaborationWaitHub.HasActiveWaiter(parent.Id))
        {
            _boardService.AppendTaskNotice(
                parent.Id,
                $"子工单 #{escalation.ChildTaskId} 升级事件已投递至在线等待中的父单会话。");
            return true;
        }

        IHarnessAdapter adapter;
        try
        {
            adapter = _adapterRegistry.Resolve(parent.AdapterName);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "父单 #{ParentTaskId} 适配器 {Adapter} 解析失败，无法自动唤醒设计师", parent.Id, parent.AdapterName);
            return false;
        }

        if (!adapter.IsAvailable)
        {
            _boardService.AppendTaskNotice(
                parent.Id,
                $"收到子工单 #{escalation.ChildTaskId} 升级请求，但适配器 {adapter.Name} 当前不可用，请人工或手动唤醒设计师处理。");
            return false;
        }

        string prompt = BuildDesignerArbitrationPrompt(parent, escalation);
        string? existingDesignerSessionId = ResolveDesignerSessionId(parent);
        if (!string.IsNullOrWhiteSpace(existingDesignerSessionId))
        {
            string sessionAdapterName = TaskBoardService.ResolveCurrentSessionAdapter(parent, existingDesignerSessionId);
            IHarnessAdapter? sessionAdapter = adapter;
            if (!string.Equals(sessionAdapterName, adapter.Name, StringComparison.OrdinalIgnoreCase))
            {
                try
                {
                    sessionAdapter = _adapterRegistry.Resolve(sessionAdapterName);
                }
                catch
                {
                    sessionAdapter = null;
                }
            }

            if (sessionAdapter is not null && sessionAdapter.IsAvailable)
            {
                bool sent = await sessionAdapter
                    .SendPromptToSessionAsync(existingDesignerSessionId, prompt, cancellationToken)
                    .ConfigureAwait(false);
                if (sent)
                {
                    _boardService.AppendTaskNotice(
                        parent.Id,
                        $"已自动唤醒原设计师会话（{existingDesignerSessionId}）评估子工单 #{escalation.ChildTaskId} 的{FormatKindLabel(escalation.EscalationKind)}。");
                    _boardService.AppendTaskNotice(
                        escalation.ChildTaskId,
                        $"已自动通知父单 #{parent.Id} 的原设计师会话进行评估裁决，请等待裁决结果。");
                    _logger.LogInformation(
                        "已通过 {Adapter} 向父单 #{ParentTaskId} 原设计师会话 {SessionId} 投递仲裁请求（子单 #{ChildTaskId}）",
                        sessionAdapter.Name,
                        parent.Id,
                        existingDesignerSessionId,
                        escalation.ChildTaskId);
                    return true;
                }
            }
        }

        string arbitrationTitle = $"[#{parent.Id}][仲裁 #{escalation.ChildTaskId}] {parent.Title}";
        AdapterLaunchRequest launchRequest = new()
        {
            Task = parent,
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = _boardService.Config.RepositoryRoot,
            WorktreePath = _boardService.Config.RepositoryRoot,
            SessionTitle = arbitrationTitle,
            Prompt = prompt,
            Tags = [AdapterConsts.TAG_AGENT_BOARD, $"task-{parent.Id}", "parent-arbitration"]
        };

        AdapterLaunchResult launched = await adapter.LaunchSessionAsync(launchRequest, cancellationToken).ConfigureAwait(false);
        _boardService.RegisterAssociatedSession(
            parent.Id,
            launched.SessionId,
            $"原设计师会话不可直接追发，已自动拉起父单仲裁会话（{launched.SessionId}）评估子工单 #{escalation.ChildTaskId}。");
        _boardService.AppendTaskNotice(
            escalation.ChildTaskId,
            $"已自动拉起父单 #{parent.Id} 仲裁会话进行评估裁决，请等待裁决结果。");
        _logger.LogInformation(
            "已通过 {Adapter} 为父单 #{ParentTaskId} 拉起仲裁会话 {SessionId}（子单 #{ChildTaskId}）",
            adapter.Name,
            parent.Id,
            launched.SessionId,
            escalation.ChildTaskId);
        return true;
    }

    public static bool ShouldAutoWakeDesigner(string? escalationKind) =>
        string.Equals(escalationKind, "ScopeExpandPending", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ChildBlocked", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ChildQuestion", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ChildFailed", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "DeliveryVerificationFailed", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "MergeFailed", StringComparison.OrdinalIgnoreCase);

    internal static string? ResolveDesignerSessionId(TaskItem parent)
    {
        if (!string.IsNullOrWhiteSpace(parent.SessionId))
        {
            return parent.SessionId.Trim();
        }

        for (int i = parent.SessionIds.Count - 1; i >= 0; i--)
        {
            if (!string.IsNullOrWhiteSpace(parent.SessionIds[i]))
            {
                return parent.SessionIds[i].Trim();
            }
        }

        return null;
    }

    internal string BuildDesignerArbitrationPrompt(TaskItem parent, ParentEscalationEvent escalation)
    {
        string repoId = _boardService.Config.RepositoryId;
        string repoArg = string.IsNullOrWhiteSpace(repoId) ? string.Empty : $", repoId=\"{repoId}\"";
        StringBuilder sb = new();
        sb.AppendLine($"[AgentBoard 父单设计师仲裁通知] 父工单 #{parent.Id}《{parent.Title}》");
        sb.AppendLine();
        sb.AppendLine($"子工单 #{escalation.ChildTaskId}《{escalation.ChildTaskTitle}》触发了**{FormatKindLabel(escalation.EscalationKind)}**，请你作为统筹设计师先行评估并给出裁决（避免直接打扰人工）：");
        sb.AppendLine();
        sb.AppendLine($"- 事件摘要：{escalation.Summary}");
        if (escalation.PendingScopeRevisionId.HasValue)
        {
            sb.AppendLine($"- 待审批申请 ID：`{escalation.PendingScopeRevisionId.Value}`");
        }
        if (escalation.RequestedPaths.Count > 0)
        {
            sb.AppendLine($"- 申请扩大范围路径：{string.Join("、", escalation.RequestedPaths.Select(p => $"`{p}`"))}");
        }
        if (!string.IsNullOrWhiteSpace(escalation.Reason))
        {
            sb.AppendLine($"- 子工单说明：{escalation.Reason}");
        }

        sb.AppendLine();
        sb.AppendLine("## 你的评估与裁决步骤");
        sb.AppendLine($"1. 请先调用 `board_get_progress(taskId={escalation.ChildTaskId}{repoArg})`、`board_list_messages(taskId={parent.Id}, unreadOnly=true{repoArg})`、`board_manage_governance(action=\"get\", taskId={escalation.ChildTaskId}{repoArg})` 与 `board_inspect_task_commits(taskId={escalation.ChildTaskId}{repoArg})` 核对子工单请示与提交差异（如需完整事件流再调用紧凑默认 `board_get_task(taskId={escalation.ChildTaskId}{repoArg})`）。");
        if (escalation.PendingScopeRevisionId.HasValue)
        {
            sb.AppendLine("2. **独立审慎评价，不要盲目批准范围扩张**：若子工单是因为测试体量/预算超标、单文件过大或局部规范检查失败而想修改基线/配置/预算文件，应优先要求子工单合并重复用例、精简冗余断言或拆分至更细的分片，而不是放开配置修改权限。");
        }
        else if (string.Equals(escalation.EscalationKind, "ChildQuestion", StringComparison.OrdinalIgnoreCase))
        {
            sb.AppendLine("2. **独立评估子工单请示并尽快回复（避免子工单等待超时）**：若涉及 `ExcludedScopes` 黑名单文件（执行阶段不允许直接移除黑名单），请结合整体依赖决定：指导子工单采用兼容过渡方案（把跨模块清理留待后续拥有该目录权限的子单或新拆子单处理），或给出明确接口边界裁决。");
        }
        else if (string.Equals(escalation.EscalationKind, "DeliveryVerificationFailed", StringComparison.OrdinalIgnoreCase))
        {
            sb.AppendLine("2. **重点核查交付校验失败原因**：确认是否存在交卷后未评审改动、范围越界/黑名单违规，或分支提交与期望快照不一致；切勿盲目重试，须先判定风险并明确修复动作。");
        }
        else
        {
            sb.AppendLine("2. **重点核查失败根因**：结合事件日志与测试输出判定属于可修复的代码/冲突/环境问题，还是需要调整任务拆分或需求边界。");
        }
        sb.AppendLine("3. 根据评估结果执行以下裁决之一：");
        if (escalation.PendingScopeRevisionId.HasValue)
        {
            sb.AppendLine($"   - **同意扩范围**：调用 `board_manage_governance(action=\"approve_expand\", taskId={escalation.ChildTaskId}, pendingRevisionId={escalation.PendingScopeRevisionId.Value}, fromTaskId={parent.Id}, approvalText=\"你的审批依据\"{repoArg})`（服务端会自动通过信箱实时唤醒子工单继续施工；若子工单已处于 Failed 状态，请再调用 `board_retry_task(taskId={escalation.ChildTaskId}{repoArg})` 恢复施工）。");
            sb.AppendLine($"   - **驳回并给出替代方案（推荐用于不合理扩范围）**：调用 `board_manage_governance(action=\"reject_expand\", taskId={escalation.ChildTaskId}, pendingRevisionId={escalation.PendingScopeRevisionId.Value}, fromTaskId={parent.Id}, reason=\"驳回理由及具体替代修改方案\"{repoArg})`（服务端会自动通过信箱把替代方案发给子工单并唤醒它继续修改；若子工单已处于 Failed 状态，随后调用 `board_retry_task(taskId={escalation.ChildTaskId}{repoArg})`）。");
        }
        else if (string.Equals(escalation.EscalationKind, "ChildQuestion", StringComparison.OrdinalIgnoreCase))
        {
            sb.AppendLine($"   - **直接回复裁决方案（实时唤醒等待中的子工单）**：调用 `board_send_message(targetTaskId={escalation.ChildTaskId}, fromTaskId={parent.Id}, kind=\"Reply\", content=\"你的裁决结论与具体执行方案\"{repoArg})`（若子工单有待审批扩范围申请也可同步用 `approve_expand`/`reject_expand` 处理；若需新拆后续跟进子单可调用 `board_create_task`）。");
        }
        else
        {
            sb.AppendLine($"   - **给出修复指导并恢复子工单**：调用 `board_send_message(targetTaskId={escalation.ChildTaskId}, fromTaskId={parent.Id}, kind=\"Instruction\", content=\"具体修复方案或处理指导\"{repoArg})`，若子工单处于 Failed 状态请调用 `board_retry_task(taskId={escalation.ChildTaskId}{repoArg})` 恢复施工或重新交卷。");
        }
        sb.AppendLine("   - **确需人工拍板**：仅当你作为设计师也无法决断（如涉及重大需求变更、恶意篡改或外部授权）时，在回复中明确列出权衡与建议交由人工介入。");
        sb.AppendLine("4. 本次仲裁仅做评估与工单调度，**禁止直接修改主仓库代码**；完成裁决工具调用后简明总结并结束本轮即可。");
        return sb.ToString();
    }

    private string BuildOfflineSessionWakePrompt(TaskItem task, string reason)
    {
        string repoId = _boardService.Config.RepositoryId;
        string repoArg = string.IsNullOrWhiteSpace(repoId) ? string.Empty : $", repoId=\"{repoId}\"";
        StringBuilder sb = new();
        sb.AppendLine($"[AgentBoard 会话唤醒通知] 工单 #{task.Id}《{task.Title}》");
        sb.AppendLine();
        sb.AppendLine($"- 触发原因：{reason}");
        if (_messageService is not null)
        {
            IReadOnlyList<TaskMessage> unread = _messageService.GetMessages(task.Id, unreadOnly: true);
            if (unread.Count > 0)
            {
                sb.AppendLine($"- 当前未读信箱消息（共 {unread.Count} 条）：");
                foreach (TaskMessage msg in unread.Take(5))
                {
                    string sender = msg.SenderRole == Enum_MessageSenderRole.User
                        ? "用户"
                        : msg.FromTaskId.HasValue ? $"工单 #{msg.FromTaskId.Value}" : msg.SenderRole.ToString();
                    sb.AppendLine($"  - [#{msg.Id}][{sender}/{msg.Kind}] {TruncateForSummary(msg.Content, 300)}");
                }
            }
        }

        sb.AppendLine();
        sb.AppendLine($"请立即调用 `board_list_messages(taskId={task.Id}, unreadOnly=true{repoArg})` 读取完整未读消息并继续推进工单 #{task.Id}。");
        return sb.ToString();
    }

    private static string TruncateForSummary(string? text, int maxChars)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return string.Empty;
        }

        string singleLine = text.Trim().Replace("\r\n", " ").Replace('\n', ' ');
        return singleLine.Length <= maxChars ? singleLine : $"{singleLine[..maxChars]}…";
    }

    private static string FormatKindLabel(string? kind) =>
        kind switch
        {
            "ScopeExpandPending" => "扩大修改范围申请",
            "ChildBlocked" => "阻塞上报",
            "ChildQuestion" => "协作请示消息",
            "ChildFailed" => "执行失败",
            "DeliveryVerificationFailed" => "交付校验失败",
            "MergeFailed" => "合并失败",
            _ => "治理升级事件"
        };
}
