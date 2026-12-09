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
/// 父单设计师升级仲裁协调器：当子工单申请扩大修改范围、主动上报阻塞或交付/合并/执行失败需介入时，
/// 优先唤醒父单已登记的设计师会话进行评估裁决，避免直接升级到人工介入。
/// </summary>
public sealed class ParentEscalationCoordinator
{
    private static readonly TimeSpan DedupeWindow = TimeSpan.FromSeconds(30);

    private readonly TaskBoardService _boardService;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly CollaborationWaitHub _collaborationWaitHub;
    private readonly SessionWakeHub _wakeHub;
    private readonly ILogger _logger;
    private readonly ConcurrentDictionary<string, DateTimeOffset> _recentDispatches = new(StringComparer.Ordinal);

    public ParentEscalationCoordinator(
        TaskBoardService boardService,
        HarnessAdapterRegistry adapterRegistry,
        CollaborationWaitHub collaborationWaitHub,
        SessionWakeHub wakeHub,
        ILogger logger)
    {
        _boardService = boardService;
        _adapterRegistry = adapterRegistry;
        _collaborationWaitHub = collaborationWaitHub;
        _wakeHub = wakeHub;
        _logger = logger;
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

    public async Task<bool> TryWakeParentDesignerAsync(ParentEscalationEvent escalation, CancellationToken cancellationToken)
    {
        TaskItem? parent = _boardService.GetTaskDetail(escalation.ParentTaskId)?.Task;
        if (parent is null || TaskStateMachine.IsTerminal(parent.Status))
        {
            return false;
        }

        if (_collaborationWaitHub.HasActiveWaiter(parent.Id) || _wakeHub.HasActiveWaiter(parent.Id))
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
            bool sent = await adapter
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
                    adapter.Name,
                    parent.Id,
                    existingDesignerSessionId,
                    escalation.ChildTaskId);
                return true;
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
        sb.AppendLine($"1. 请先调用 `board_get_task(taskId={escalation.ChildTaskId}{repoArg})`、`board_manage_governance(action=\"get\", taskId={escalation.ChildTaskId}{repoArg})` 与 `board_inspect_task_commits(taskId={escalation.ChildTaskId}{repoArg})` 核对子工单上下文、失败原因、提交差异与改动范围。");
        if (escalation.PendingScopeRevisionId.HasValue)
        {
            sb.AppendLine("2. **独立审慎评价，不要盲目批准范围扩张**：若子工单是因为测试体量/预算超标、单文件过大或局部规范检查失败而想修改基线/配置/预算文件，应优先要求子工单合并重复用例、精简冗余断言或拆分至更细的分片，而不是放开配置修改权限。");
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
        else
        {
            sb.AppendLine($"   - **给出修复指导并恢复子工单**：调用 `board_send_message(targetTaskId={escalation.ChildTaskId}, fromTaskId={parent.Id}, kind=\"Instruction\", content=\"具体修复方案或处理指导\"{repoArg})`，若子工单处于 Failed 状态请调用 `board_retry_task(taskId={escalation.ChildTaskId}{repoArg})` 恢复施工或重新交卷。");
        }
        sb.AppendLine("   - **确需人工拍板**：仅当你作为设计师也无法决断（如涉及重大需求变更、恶意篡改或外部授权）时，在回复中明确列出权衡与建议交由人工介入。");
        sb.AppendLine("4. 本次仲裁仅做评估与工单调度，**禁止直接修改主仓库代码**；完成裁决工具调用后简明总结并结束本轮即可。");
        return sb.ToString();
    }

    private static string FormatKindLabel(string? kind) =>
        kind switch
        {
            "ScopeExpandPending" => "扩大修改范围申请",
            "ChildBlocked" => "阻塞上报",
            "ChildFailed" => "执行失败",
            "DeliveryVerificationFailed" => "交付校验失败",
            "MergeFailed" => "合并失败",
            _ => "治理升级事件"
        };
}
