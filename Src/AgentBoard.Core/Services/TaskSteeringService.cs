using System.Text;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

/// <summary>
/// 运行中补充指令（Mid-flight Steering）核心领域服务：
/// - 持久化入队（支持乐观并发 ExpectedRevision 校验并原子递增工单 Revision）；
/// - 拒绝已终结/已归档工单的运行中插话（抛出 409 STEERING_REJECTED）；
/// - 在工作流步骤边界或续跑前原子消费未读指令并记录审计事件与 SSE BoardActivityEvent；
/// - 负责即时投递成功/安全降级回队列的状态流转与统一 Markdown 渲染。
/// </summary>
public sealed class TaskSteeringService
{
    public const int MAX_STEERING_CONTENT_LENGTH = 8192;
    public const string STEERING_PROMPT_HEADING = "## Human Steering Updates (Mid-Flight)";

    private readonly ITaskRepository _taskRepository;
    private readonly ISteeringNoteRepository _steeringRepository;
    private readonly BoardChangeNotifier _notifier;
    private readonly string _repoId;

    public TaskSteeringService(
        ITaskRepository taskRepository,
        ISteeringNoteRepository steeringRepository,
        BoardChangeNotifier notifier,
        string? repoId = null)
    {
        _taskRepository = taskRepository ?? throw new ArgumentNullException(nameof(taskRepository));
        _steeringRepository = steeringRepository ?? throw new ArgumentNullException(nameof(steeringRepository));
        _notifier = notifier ?? throw new ArgumentNullException(nameof(notifier));
        _repoId = string.IsNullOrWhiteSpace(repoId) ? string.Empty : repoId.Trim();
    }

    public SteeringEnqueueResult EnqueueNote(long taskId, EnqueueSteeringNoteRequest request)
    {
        ArgumentNullException.ThrowIfNull(request);
        string content = (request.Content ?? string.Empty).Trim();
        if (string.IsNullOrWhiteSpace(content))
        {
            throw new ArgumentException("补充指令内容不能为空。", nameof(request));
        }

        if (content.Length > MAX_STEERING_CONTENT_LENGTH)
        {
            throw new ArgumentException($"补充指令长度不能超过 {MAX_STEERING_CONTENT_LENGTH} 字符。", nameof(request));
        }

        string author = string.IsNullOrWhiteSpace(request.Author) ? "human" : request.Author.Trim();
        if (author.Length > 80)
        {
            author = author[..80];
        }

        long revisionBefore = 0;
        long revisionAfter = 0;
        TaskSteeringNote? created = null;

        _taskRepository.ExecuteInTransaction(() =>
        {
            TaskItem task = _taskRepository.GetTask(taskId)
                ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

            if (task.IsArchived || TaskStateMachine.IsTerminal(task.Status))
            {
                throw new SteeringRejectedException(
                    taskId,
                    $"工单 #{taskId} 当前处于终态或已归档（{task.Status}），不允许注入运行中补充指令。",
                    task.Status.ToString());
            }

            revisionBefore = _taskRepository.GetTaskRevision(taskId);
            revisionAfter = _taskRepository.BumpTaskRevision(
                taskId,
                request.ExpectedRevision,
                reason: "steering_note_enqueued");

            string? effectiveRunId = !string.IsNullOrWhiteSpace(request.WorkflowRunId)
                ? request.WorkflowRunId.Trim()
                : task.WorkflowRunId;
            string initialChannel = !string.IsNullOrWhiteSpace(request.DeliveryChannel)
                ? request.DeliveryChannel.Trim()
                : SteeringDeliveryChannels.QUEUED;

            TaskSteeringNote note = new()
            {
                TaskId = taskId,
                WorkflowRunId = effectiveRunId,
                Author = author,
                Content = content,
                DeliveryMode = request.DeliveryMode,
                BaseRevision = revisionAfter,
                DeliveryChannel = initialChannel,
                CreatedAtUtc = DateTimeOffset.UtcNow
            };
            _steeringRepository.InsertNote(note);
            created = note;

            string preview = content.Length > 120 ? $"{content[..120]}..." : content;
            _taskRepository.AppendEvent(
                taskId,
                Enum_EventKind.SystemNotice,
                $"已登记来自 {author} 的运行中补充指令（#{note.Id}，模式：{note.DeliveryMode}）",
                preview);
        });

        TaskSteeringNote persisted = created!;
        _notifier.PublishActivity(new BoardActivityEvent
        {
            RepoId = _repoId,
            TaskId = taskId,
            Revision = revisionAfter,
            ActorKind = ResolveActorKind(persisted.Author),
            EventKind = "steering_enqueued",
            TargetType = BoardActivityTargetTypes.TASK,
            TargetId = $"steering:{persisted.Id}",
            Summary = $"工单 #{taskId} 收到运行中补充指令 #{persisted.Id}（{persisted.DeliveryMode}）"
        }, legacyReason: $"task_steering:{taskId}");

        return new SteeringEnqueueResult(
            Note: persisted,
            RevisionBefore: revisionBefore,
            RevisionAfter: revisionAfter);
    }

    public IReadOnlyList<TaskSteeringNote> GetNotes(
        long taskId,
        bool pendingOnly = false,
        string? workflowRunId = null,
        int limit = 200)
    {
        TaskItem? task = _taskRepository.GetTask(taskId);
        if (task is null)
        {
            throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        }

        return _steeringRepository.GetNotes(taskId, pendingOnly, workflowRunId, limit);
    }

    public int GetPendingCount(long taskId, string? workflowRunId = null)
    {
        return _steeringRepository.GetPendingCount(taskId, workflowRunId);
    }

    public IReadOnlyList<TaskSteeringNote> ConsumePendingForStep(
        long taskId,
        string? workflowRunId,
        string stepExecutionId)
    {
        if (string.IsNullOrWhiteSpace(stepExecutionId))
        {
            throw new ArgumentException("步骤执行标识不能为空。", nameof(stepExecutionId));
        }

        string trimmedExecId = stepExecutionId.Trim();
        IReadOnlyList<TaskSteeringNote> consumed = [];
        long currentRevision = 0;

        _taskRepository.ExecuteInTransaction(() =>
        {
            consumed = _steeringRepository.ConsumePendingAtomically(
                taskId,
                workflowRunId,
                trimmedExecId,
                DateTimeOffset.UtcNow,
                SteeringDeliveryChannels.STEP_BOUNDARY);

            if (consumed.Count == 0)
            {
                return;
            }

            currentRevision = _taskRepository.GetTaskRevision(taskId);
            string ids = string.Join(", ", consumed.Select(n => $"#{n.Id}"));
            _taskRepository.AppendEvent(
                taskId,
                Enum_EventKind.SystemNotice,
                $"步骤边界（{trimmedExecId}）已消费 {consumed.Count} 条运行中补充指令。",
                $"NoteIds=[{ids}]");
        });

        if (consumed.Count > 0)
        {
            _notifier.PublishActivity(new BoardActivityEvent
            {
                RepoId = _repoId,
                TaskId = taskId,
                Revision = currentRevision > 0 ? currentRevision : null,
                ActorKind = BoardActivityActorKinds.WORKFLOW,
                EventKind = "steering_consumed",
                TargetType = BoardActivityTargetTypes.WORKFLOW_STEP,
                TargetId = trimmedExecId,
                Summary = $"步骤 {trimmedExecId} 已消费 {consumed.Count} 条补充指令"
            }, legacyReason: $"task_steering_consumed:{taskId}");
        }

        return consumed;
    }

    public TaskSteeringNote MarkLiveDelivered(long taskId, long noteId, string adapterName, string sessionId)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        string executionTag = $"live:{adapterName.Trim()}:{sessionId.Trim()}";
        long currentRevision = 0;
        TaskSteeringNote? updated = null;

        _taskRepository.ExecuteInTransaction(() =>
        {
            _steeringRepository.UpdateDeliveryState(
                noteId,
                SteeringDeliveryChannels.LIVE_DELIVERED,
                consumedAtUtc: now,
                consumedByStepExecutionId: executionTag);
            updated = _steeringRepository.GetNoteById(noteId);
            currentRevision = _taskRepository.GetTaskRevision(taskId);
            _taskRepository.AppendEvent(
                taskId,
                Enum_EventKind.SystemNotice,
                $"补充指令 #{noteId} 已通过 {adapterName} 即时追发至活跃会话。",
                $"SessionId={sessionId}");
        });

        _notifier.PublishActivity(new BoardActivityEvent
        {
            RepoId = _repoId,
            TaskId = taskId,
            Revision = currentRevision > 0 ? currentRevision : null,
            ActorKind = BoardActivityActorKinds.SYSTEM,
            EventKind = "steering_live_delivered",
            TargetType = BoardActivityTargetTypes.TASK,
            TargetId = $"steering:{noteId}",
            Summary = $"补充指令 #{noteId} 已通过 {adapterName} 即时投递"
        }, legacyReason: $"task_steering_live:{taskId}");

        return updated ?? throw new KeyNotFoundException($"找不到补充指令 #{noteId}。");
    }

    public TaskSteeringNote MarkDegradedToStepBoundary(long taskId, long noteId, string reason)
    {
        string safeReason = string.IsNullOrWhiteSpace(reason)
            ? "当前运行环境不支持即时追发，已安全降级至下一步骤边界队列。"
            : reason.Trim();
        long currentRevision = 0;
        TaskSteeringNote? updated = null;

        _taskRepository.ExecuteInTransaction(() =>
        {
            _steeringRepository.UpdateDeliveryState(
                noteId,
                SteeringDeliveryChannels.DEGRADED_TO_STEP_BOUNDARY,
                consumedAtUtc: null,
                consumedByStepExecutionId: null);
            updated = _steeringRepository.GetNoteById(noteId);
            currentRevision = _taskRepository.GetTaskRevision(taskId);
            _taskRepository.AppendEvent(
                taskId,
                Enum_EventKind.SystemNotice,
                $"补充指令 #{noteId} 即时追发已安全降级至下一步骤边界队列。",
                safeReason);
        });

        _notifier.PublishActivity(new BoardActivityEvent
        {
            RepoId = _repoId,
            TaskId = taskId,
            Revision = currentRevision > 0 ? currentRevision : null,
            ActorKind = BoardActivityActorKinds.SYSTEM,
            EventKind = "steering_degraded",
            TargetType = BoardActivityTargetTypes.TASK,
            TargetId = $"steering:{noteId}",
            Summary = $"补充指令 #{noteId} 已安全降级至下一步骤边界队列"
        }, legacyReason: $"task_steering_degraded:{taskId}");

        return updated ?? throw new KeyNotFoundException($"找不到补充指令 #{noteId}。");
    }

    /// <summary>
    /// 统一渲染动态尾部高优先级人类补充指令区块（严禁写入静态 contextPrefix 以保护 Prefix Cache）。
    /// </summary>
    public static string FormatSteeringUpdatesMarkdown(IReadOnlyList<TaskSteeringNote>? notes)
    {
        if (notes is null || notes.Count == 0)
        {
            return string.Empty;
        }

        StringBuilder sb = new();
        sb.AppendLine(STEERING_PROMPT_HEADING);
        sb.AppendLine("> 以下为运行期间追加的高优先级纠偏指令（按时间顺序），请在本步骤中优先落实，同时仍须严格遵守系统规则、批准范围与退出门禁：");
        foreach (TaskSteeringNote note in notes)
        {
            string author = string.IsNullOrWhiteSpace(note.Author) ? "human" : note.Author.Trim();
            string ts = note.CreatedAtUtc.ToUniversalTime().ToString("yyyy-MM-dd HH:mm:ss 'UTC'");
            string body = (note.Content ?? string.Empty).Trim();
            sb.Append("- **[Steering #")
                .Append(note.Id)
                .Append(" | ")
                .Append(author)
                .Append(" | ")
                .Append(ts)
                .Append(" | r")
                .Append(note.BaseRevision)
                .AppendLine("]**");
            foreach (string line in body.Split('\n'))
            {
                sb.Append("  ").AppendLine(line.TrimEnd('\r'));
            }
        }

        return sb.ToString().TrimEnd();
    }

    public static string FormatLiveSteeringPrompt(TaskSteeringNote note)
    {
        ArgumentNullException.ThrowIfNull(note);
        return $"{FormatSteeringUpdatesMarkdown([note])}\n\n请在不中断当前任务的前提下吸收上述补充指令并继续推进。";
    }

    private static string ResolveActorKind(string author)
    {
        string normalized = (author ?? string.Empty).Trim().ToLowerInvariant();
        if (normalized is "" or "human" or "user" or "ui")
        {
            return BoardActivityActorKinds.HUMAN;
        }

        if (normalized.StartsWith("cli", StringComparison.Ordinal))
        {
            return BoardActivityActorKinds.CLI;
        }

        if (normalized.StartsWith("agent", StringComparison.Ordinal) || normalized.StartsWith("task#", StringComparison.Ordinal))
        {
            return BoardActivityActorKinds.AGENT;
        }

        return BoardActivityActorKinds.HUMAN;
    }
}
