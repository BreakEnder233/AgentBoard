using System.Globalization;
using System.Runtime.ExceptionServices;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Protocol;

namespace AgentBoard.Server.Services;

public sealed class ParentChildRetryRequest
{
    public long TaskId { get; init; }
    public long? FromTaskId { get; init; }
    public string? Reason { get; init; }
    public string? Instruction { get; init; }
    public Enum_WorkflowRetryMode RetryMode { get; init; } = Enum_WorkflowRetryMode.ResumeFailedStep;
    public long? ExpectedRevision { get; init; }
    public bool AllowUiBypassParentCheck { get; init; }
    public string ActorChannelSource { get; init; } = ProtocolConsts.CHANNEL_APPROVAL_SOURCE_MCP;
    public string RevisionOperationName { get; init; } = "retry_child";
    public bool IncludeReasonInEventDetail { get; init; }
}

public sealed class ParentChildRetryResult
{
    public required TaskItem Task { get; init; }
    public long? ParentTaskId { get; init; }
    public long RevisionBefore { get; init; }
    public long RevisionAfter => Task.Revision;
    public Enum_WorkflowRetryMode RetryMode { get; init; }
    public int ParentArbitrationRetryCount { get; init; }
    public int MaxParentArbitrationRetries { get; init; }
    public long? InstructionMessageId { get; init; }
    public string Reason { get; init; } = string.Empty;
}

public sealed record ParentChildRetryOutcome(
    bool Succeeded,
    ParentChildRetryResult? Result,
    int ErrorHttpStatusCode = StatusCodes.Status200OK,
    string? ErrorCode = null,
    string? ErrorMessage = null,
    object? ErrorDetails = null,
    Exception? SourceException = null)
{
    public static ParentChildRetryOutcome Success(ParentChildRetryResult result) =>
        new(true, result);

    public static ParentChildRetryOutcome Failure(
        int httpStatusCode,
        string errorCode,
        string errorMessage,
        object? errorDetails = null,
        Exception? sourceException = null) =>
        new(false, null, httpStatusCode, errorCode, errorMessage, errorDetails, sourceException);

    public ParentChildRetryResult EnsureSucceededOrThrow()
    {
        if (Succeeded && Result is not null)
        {
            return Result;
        }

        if (SourceException is not null)
        {
            ExceptionDispatchInfo.Capture(SourceException).Throw();
        }

        string message = ErrorMessage ?? "父单受控重试失败。";
        throw ErrorHttpStatusCode switch
        {
            StatusCodes.Status400BadRequest => new ArgumentException(message),
            StatusCodes.Status403Forbidden => new UnauthorizedAccessException(message),
            StatusCodes.Status404NotFound => new KeyNotFoundException(message),
            _ => new InvalidOperationException(message)
        };
    }
}

/// <summary>
/// 父单受控重试失败子工单的统一应用服务（合并 <c>POST /api/cli/tasks/{id}/retry</c> 与 MCP <c>retry_child</c> 双轨逻辑）：
/// 完整支持 <c>retryMode</c>、可选 <c>instruction</c> 指令消息、乐观并发 revision 校验、仅 Failed 状态守卫与父单仲裁熔断上限，
/// 底层统一委托给既有 <see cref="TaskExecutionCoordinator.RetryTaskAsync"/>。
/// </summary>
public static class ParentChildRetryService
{
    public static Task<ParentChildRetryOutcome> ExecuteAsync(
        BoardRepositoryContext ctx,
        ParentChildRetryRequest request,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(ctx);
        return ExecuteAsync(
            ctx.BoardService,
            ctx.Coordinator,
            ctx.MessageService,
            request,
            cancellationToken);
    }

    public static async Task<ParentChildRetryOutcome> ExecuteAsync(
        TaskBoardService boardService,
        TaskExecutionCoordinator coordinator,
        TaskMessageService? messageService,
        ParentChildRetryRequest request,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(boardService);
        ArgumentNullException.ThrowIfNull(coordinator);
        ArgumentNullException.ThrowIfNull(request);

        if (request.TaskId <= 0)
        {
            return ParentChildRetryOutcome.Failure(
                StatusCodes.Status400BadRequest,
                CliErrorCodes.INVALID_ARGUMENTS,
                $"目标工单 ID 必须为正整数，实际收到：{request.TaskId}");
        }

        if (string.IsNullOrWhiteSpace(request.Reason))
        {
            return ParentChildRetryOutcome.Failure(
                StatusCodes.Status400BadRequest,
                CliErrorCodes.INVALID_ARGUMENTS,
                "重试失败子工单必须提供非空原因（reason）。");
        }

        if (request.FromTaskId.HasValue && request.FromTaskId.Value == request.TaskId)
        {
            return ParentChildRetryOutcome.Failure(
                StatusCodes.Status403Forbidden,
                CliErrorCodes.CLI_ROLE_FORBIDDEN,
                $"不允许工单 #{request.TaskId} 自批重试（fromTaskId 不得等于目标 taskId）。");
        }

        TaskDetailSnapshot? detail = boardService.GetTaskDetail(request.TaskId);
        if (detail is null)
        {
            return ParentChildRetryOutcome.Failure(
                StatusCodes.Status404NotFound,
                CliErrorCodes.NOT_FOUND,
                $"找不到工单 #{request.TaskId}。");
        }

        if (!request.AllowUiBypassParentCheck)
        {
            bool hasParentAuth = detail.Task.ParentTaskId.HasValue
                && request.FromTaskId.HasValue
                && request.FromTaskId.Value > 0
                && request.FromTaskId.Value == detail.Task.ParentTaskId.Value;
            if (!hasParentAuth)
            {
                return ParentChildRetryOutcome.Failure(
                    StatusCodes.Status403Forbidden,
                    CliErrorCodes.CLI_ROLE_FORBIDDEN,
                    $"仅目标子单 #{request.TaskId} 的直属父单（#{(detail.Task.ParentTaskId?.ToString(CultureInfo.InvariantCulture) ?? "无")}）有权通过受控重试重新激活失败子单，当前 fromTaskId=#{request.FromTaskId} 不匹配。");
            }
        }

        // 严格限定仅 Failed 状态允许父单受控重试；严禁复活 Cancelled 或干扰其他状态工单。
        if (detail.Task.Status != Enum_TaskStatus.Failed)
        {
            return ParentChildRetryOutcome.Failure(
                StatusCodes.Status409Conflict,
                CliErrorCodes.GOVERNANCE_GATE,
                $"工单 #{request.TaskId} 当前状态为 {detail.Task.Status}，受控父单重试仅允许 Failed 状态子单（严禁复活 Cancelled 或干扰其他状态工单）。",
                errorDetails: new
                {
                    code = "RETRY_ONLY_FAILED_ALLOWED",
                    taskId = request.TaskId,
                    currentStatus = detail.Task.Status.ToString()
                });
        }

        long revisionBefore = detail.Task.Revision;
        string operationName = string.IsNullOrWhiteSpace(request.RevisionOperationName)
            ? "retry_child"
            : request.RevisionOperationName.Trim();
        try
        {
            boardService.EnsureExpectedRevision(request.TaskId, request.ExpectedRevision, operationName);
        }
        catch (StaleRevisionException staleEx)
        {
            BoardClassifiedException classified = BoardExceptionClassifier.Classify(staleEx, BoardExceptionSurface.McpOrCli);
            return ParentChildRetryOutcome.Failure(
                classified.HttpStatusCode,
                classified.Code,
                classified.Message,
                errorDetails: classified.Payload,
                sourceException: staleEx);
        }

        BoardConfigHotReloader.TryRefreshMainConfigInPlace(boardService.Config);
        int maxParentRetries = Math.Clamp(
            boardService.Config.MaxParentArbitrationRetries,
            0,
            BoardCoreConsts.MAX_PARENT_ARBITRATION_RETRIES);
        int usedParentRetries = boardService.CountConsecutiveParentArbitrationRetries(request.TaskId);
        if (maxParentRetries <= 0 || usedParentRetries >= maxParentRetries)
        {
            return ParentChildRetryOutcome.Failure(
                StatusCodes.Status409Conflict,
                CliErrorCodes.GOVERNANCE_GATE,
                $"子工单 #{request.TaskId} 已达父单受控重试上限（{usedParentRetries}/{maxParentRetries} 次），已熔断停止自动重试；请升级人工排查根因后在看板 UI 手动重试。",
                errorDetails: new
                {
                    code = "PARENT_RETRY_LIMIT_EXCEEDED",
                    taskId = request.TaskId,
                    parentTaskId = request.FromTaskId,
                    usedRetries = usedParentRetries,
                    maxRetries = maxParentRetries,
                    escalateToHuman = true
                });
        }

        TaskMessage? sentMessage = null;
        if (!string.IsNullOrWhiteSpace(request.Instruction) && messageService is not null)
        {
            sentMessage = messageService.SendMessage(request.TaskId, new SendTaskMessageRequest
            {
                FromTaskId = request.FromTaskId,
                SenderRole = Enum_MessageSenderRole.Agent,
                Kind = Enum_MessageKind.Instruction,
                Content = request.Instruction.Trim()
            });
        }

        string trimmedReason = request.Reason.Trim();
        string channelSource = string.IsNullOrWhiteSpace(request.ActorChannelSource)
            ? ProtocolConsts.CHANNEL_APPROVAL_SOURCE_MCP
            : request.ActorChannelSource.Trim();
        string eventDetail = request.IncludeReasonInEventDetail
            ? $"{BoardCoreConsts.PARENT_ARBITRATION_RETRY_MARKER}|from_task={request.FromTaskId ?? 0}|channel={channelSource}|reason={trimmedReason}"
            : $"{BoardCoreConsts.PARENT_ARBITRATION_RETRY_MARKER}|from_task={request.FromTaskId ?? 0}|channel={channelSource}";
        string eventMsg = $"父单 #{request.FromTaskId} 受控重试失败子单（第 {usedParentRetries + 1}/{maxParentRetries} 次）：{trimmedReason}";

        try
        {
            TaskItem updated = await coordinator.RetryTaskAsync(
                request.TaskId,
                request.RetryMode,
                cancellationToken,
                eventMessageOverride: eventMsg,
                eventDetail: eventDetail,
                requireFailedOnly: true,
                expectedRevision: request.ExpectedRevision,
                revisionOperationName: operationName,
                switchToNewSessionIfNonWorkflow: true).ConfigureAwait(false);

            return ParentChildRetryOutcome.Success(new ParentChildRetryResult
            {
                Task = updated,
                ParentTaskId = request.FromTaskId,
                RevisionBefore = revisionBefore,
                RetryMode = request.RetryMode,
                ParentArbitrationRetryCount = usedParentRetries + 1,
                MaxParentArbitrationRetries = maxParentRetries,
                InstructionMessageId = sentMessage?.Id,
                Reason = trimmedReason
            });
        }
        catch (Exception ex)
        {
            BoardClassifiedException classified = BoardExceptionClassifier.Classify(ex, BoardExceptionSurface.McpOrCli);
            return ParentChildRetryOutcome.Failure(
                classified.HttpStatusCode,
                classified.Code,
                classified.Message,
                errorDetails: classified.Payload,
                sourceException: ex);
        }
    }
}
