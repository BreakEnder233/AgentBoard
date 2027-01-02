using AgentBoard.Core.Models;
using AgentBoard.Protocol;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

/// <summary>
/// 调用方协调者身份凭据（由 HTTP / MCP / CLI 通道透传至流程控制与治理审批守卫）。
/// </summary>
public sealed record OrchestratorCallerIdentity(
    string? CallerSessionId = null,
    string? CallerRole = null,
    string? CallerCwd = null,
    string? OrchestratorToken = null,
    bool IsTrustedUiChannel = false,
    string? CallerAdapterName = null);

/// <summary>
/// 经 <see cref="OrchestratorAccessGuard"/> 强校验通过后的协调者审计身份。
/// </summary>
public sealed record OrchestratorIdentity(
    string Kind,
    string SessionId,
    long? ParentTaskId = null,
    string? AdapterName = null)
{
    public const string KindUi = "ui";
    public const string KindParentSession = "parent_session";
    public const string KindCreatorSession = "creator_session";

    public bool IsUi => string.Equals(Kind, KindUi, StringComparison.Ordinal);

    /// <summary>
    /// 写入治理记录与审批历史的结构化来源标识（严禁非 UI 通道冒用 <c>user:ui</c>）。
    /// </summary>
    public string ApprovalSource => IsUi
        ? ProtocolConsts.CHANNEL_APPROVAL_SOURCE_USER_UI
        : $"orchestrator:{Kind}:{SessionId}";

    /// <summary>
    /// 写入热插桩 / 重试 / 审批审计日志的执行者标识。
    /// </summary>
    public string Actor => IsUi
        ? "user"
        : $"orchestrator:{SessionId}";
}

/// <summary>
/// 三权分立硬鉴权守卫：
/// 1. 本机受信任 UI 通道（<see cref="OrchestratorCallerIdentity.IsTrustedUiChannel"/>）拥有人类专属审批与控制权；
/// 2. 施工子会话（<c>worker</c> 角色、目标单施工会话或位于隔离工作区目录内）100% 禁止一切流程控制（HTTP 403 <c>WORKER_FLOW_CONTROL_FORBIDDEN</c>）；
/// 3. 协调者必须同时持有匹配的父单绑定/工单发起 <c>callerSessionId</c> 与不可伪造 256-bit 能力令牌（<see cref="OrchestratorTokenHelper.VerifyToken"/>）；
/// 4. 遇到 <c>RequiredHuman</c> 审批步骤时，非 UI 通道一律强制拒绝（HTTP 403 <c>APPROVAL_REQUIRES_HUMAN</c>）。
/// </summary>
public static class OrchestratorAccessGuard
{
    private static readonly StringComparison PathComparison = OperatingSystem.IsWindows()
        ? StringComparison.OrdinalIgnoreCase
        : StringComparison.Ordinal;

    public static OrchestratorIdentity AuthorizeOrchestratorAction(
        TaskItem targetTask,
        TaskItem? parentTask,
        OrchestratorCallerIdentity caller,
        IReadOnlyList<TaskItem>? allTasksInRepo = null,
        string? repositoryRoot = null,
        IReadOnlyList<WorkflowStepExecutionRecord>? stepExecutions = null,
        string? runTokenHash = null,
        bool requireHumanApproval = false,
        string? actionName = null)
    {
        ArgumentNullException.ThrowIfNull(targetTask);
        ArgumentNullException.ThrowIfNull(caller);

        string actionLabel = string.IsNullOrWhiteSpace(actionName) ? "流程控制操作" : actionName.Trim();

        // 1) 受信任 UI 通道（Web UI / MCP App UI）：放行人类专属审批与流程控制
        if (caller.IsTrustedUiChannel)
        {
            string uiActorSession = string.IsNullOrWhiteSpace(caller.CallerSessionId)
                ? "ui"
                : caller.CallerSessionId.Trim();
            return new OrchestratorIdentity(
                OrchestratorIdentity.KindUi,
                uiActorSession,
                parentTask?.Id,
                caller.CallerAdapterName);
        }

        // 2) 拒绝 worker 角色
        if (string.Equals(caller.CallerRole?.Trim(), ProtocolConsts.ROLE_WORKER, StringComparison.OrdinalIgnoreCase))
        {
            throw new GovernanceGateException(
                CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN,
                targetTask.Id,
                $"施工子会话（role=worker）禁止对工单 #{targetTask.Id} 执行 {actionLabel}。");
        }

        // 3) 拒绝匿名或缺少 callerSessionId
        string callerSessionId = caller.CallerSessionId?.Trim() ?? string.Empty;
        if (string.IsNullOrWhiteSpace(callerSessionId))
        {
            throw new GovernanceGateException(
                CliErrorCodes.ORCHESTRATOR_SESSION_REQUIRED,
                targetTask.Id,
                $"对工单 #{targetTask.Id} 执行 {actionLabel} 必须提供有效的协调者会话标识（X-AgentBoard-Session）。");
        }

        // 4) 拒绝 callerCwd 位于目标任务隔离工作区（或仓库内其他子单隔离工作区）内
        if (!string.IsNullOrWhiteSpace(caller.CallerCwd))
        {
            if (IsInsideIsolatedWorktree(caller.CallerCwd, targetTask.WorktreePath, repositoryRoot))
            {
                throw new GovernanceGateException(
                    CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN,
                    targetTask.Id,
                    $"调用目录位于工单 #{targetTask.Id} 的隔离工作区内，疑似施工子会话越权，禁止执行 {actionLabel}。");
            }

            if (allTasksInRepo is { Count: > 0 })
            {
                foreach (TaskItem repoTask in allTasksInRepo)
                {
                    if (repoTask.Id == targetTask.Id || repoTask.Id == parentTask?.Id)
                    {
                        continue;
                    }

                    if (IsInsideIsolatedWorktree(caller.CallerCwd, repoTask.WorktreePath, repositoryRoot))
                    {
                        throw new GovernanceGateException(
                            CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN,
                            targetTask.Id,
                            $"调用目录位于子单 #{repoTask.Id} 的隔离工作区内，禁止施工子会话执行 {actionLabel}。");
                    }
                }
            }
        }

        // 5) 拒绝 callerSessionId 属于目标任务自身任意施工会话
        HashSet<string> targetWorkerSessions = CollectTargetWorkerSessionIds(targetTask, stepExecutions);
        if (targetWorkerSessions.Contains(callerSessionId))
        {
            throw new GovernanceGateException(
                CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN,
                targetTask.Id,
                $"会话 '{callerSessionId}' 属于工单 #{targetTask.Id} 的施工会话，禁止自我执行 {actionLabel}。");
        }

        // 6) 校验 callerSessionId 匹配父单绑定会话或目标工单 CreatorSessionId
        string? matchedKind = ResolveAuthorizedOrchestratorKind(targetTask, parentTask, callerSessionId);
        if (matchedKind is null)
        {
            throw new GovernanceGateException(
                CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN,
                targetTask.Id,
                $"会话 '{callerSessionId}' 不是工单 #{targetTask.Id} 的父单绑定协调者或发起会话，禁止执行 {actionLabel}。");
        }

        // 7) 校验不可伪造协调者能力令牌（恒定时间 SHA-256 哈希比对）
        if (!VerifyOrchestratorCapabilityToken(caller.OrchestratorToken, targetTask, parentTask, runTokenHash, callerSessionId))
        {
            throw new GovernanceGateException(
                CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID,
                targetTask.Id,
                $"工单 #{targetTask.Id} 的协调者能力令牌缺失或校验失败（X-AgentBoard-Orchestrator-Token），拒绝执行 {actionLabel}。");
        }

        // 8) 人类专属审批红线（RequiredHuman）
        if (requireHumanApproval)
        {
            throw new GovernanceGateException(
                CliErrorCodes.APPROVAL_REQUIRES_HUMAN,
                targetTask.Id,
                $"工单 #{targetTask.Id} 当前审批门禁要求人类审批（RequiredHuman），禁止协调者会话代批。");
        }

        return new OrchestratorIdentity(
            matchedKind,
            callerSessionId,
            parentTask?.Id,
            caller.CallerAdapterName);
    }

    public static bool IsOrchestratorSessionRecordPurpose(string? purpose)
    {
        if (string.IsNullOrWhiteSpace(purpose))
        {
            return false;
        }

        string trimmed = purpose.Trim();
        return string.Equals(trimmed, "SourceDesign", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "OrchestratorBindWait", StringComparison.OrdinalIgnoreCase);
    }

    internal static HashSet<string> CollectTargetWorkerSessionIds(
        TaskItem targetTask,
        IReadOnlyList<WorkflowStepExecutionRecord>? stepExecutions)
    {
        HashSet<string> orchestratorMarkedSessions = new(StringComparer.OrdinalIgnoreCase);
        if (targetTask.SessionRecords is { Count: > 0 })
        {
            foreach (TaskSessionRecord rec in targetTask.SessionRecords)
            {
                if (!string.IsNullOrWhiteSpace(rec.SessionId) && IsOrchestratorSessionRecordPurpose(rec.Purpose))
                {
                    orchestratorMarkedSessions.Add(rec.SessionId.Trim());
                }
            }
        }

        HashSet<string> workerSessions = new(StringComparer.OrdinalIgnoreCase);
        if (!string.IsNullOrWhiteSpace(targetTask.SessionId))
        {
            string sid = targetTask.SessionId.Trim();
            if (!orchestratorMarkedSessions.Contains(sid))
            {
                workerSessions.Add(sid);
            }
        }

        if (targetTask.SessionIds is { Count: > 0 })
        {
            foreach (string rawSid in targetTask.SessionIds)
            {
                if (string.IsNullOrWhiteSpace(rawSid))
                {
                    continue;
                }

                string sid = rawSid.Trim();
                if (!orchestratorMarkedSessions.Contains(sid))
                {
                    workerSessions.Add(sid);
                }
            }
        }

        if (targetTask.SessionRecords is { Count: > 0 })
        {
            foreach (TaskSessionRecord rec in targetTask.SessionRecords)
            {
                if (string.IsNullOrWhiteSpace(rec.SessionId))
                {
                    continue;
                }

                if (!IsOrchestratorSessionRecordPurpose(rec.Purpose))
                {
                    workerSessions.Add(rec.SessionId.Trim());
                }
            }
        }

        if (stepExecutions is { Count: > 0 })
        {
            foreach (WorkflowStepExecutionRecord exec in stepExecutions)
            {
                if (!string.IsNullOrWhiteSpace(exec.SessionId))
                {
                    workerSessions.Add(exec.SessionId.Trim());
                }
            }
        }

        return workerSessions;
    }

    private static string? ResolveAuthorizedOrchestratorKind(
        TaskItem targetTask,
        TaskItem? parentTask,
        string callerSessionId)
    {
        if (parentTask is not null)
        {
            if (!string.IsNullOrWhiteSpace(parentTask.SessionId)
                && string.Equals(parentTask.SessionId.Trim(), callerSessionId, StringComparison.OrdinalIgnoreCase))
            {
                return OrchestratorIdentity.KindParentSession;
            }

            if (parentTask.SessionRecords is { Count: > 0 })
            {
                foreach (TaskSessionRecord rec in parentTask.SessionRecords)
                {
                    if (!string.IsNullOrWhiteSpace(rec.SessionId)
                        && (IsOrchestratorSessionRecordPurpose(rec.Purpose)
                            || string.Equals(rec.Purpose?.Trim(), "Arbitration", StringComparison.OrdinalIgnoreCase))
                        && string.Equals(rec.SessionId.Trim(), callerSessionId, StringComparison.OrdinalIgnoreCase))
                    {
                        return OrchestratorIdentity.KindParentSession;
                    }
                }
            }

            if (!string.IsNullOrWhiteSpace(parentTask.CreatorSessionId)
                && string.Equals(parentTask.CreatorSessionId.Trim(), callerSessionId, StringComparison.OrdinalIgnoreCase))
            {
                return OrchestratorIdentity.KindParentSession;
            }
        }

        if (!string.IsNullOrWhiteSpace(targetTask.CreatorSessionId)
            && string.Equals(targetTask.CreatorSessionId.Trim(), callerSessionId, StringComparison.OrdinalIgnoreCase))
        {
            return OrchestratorIdentity.KindCreatorSession;
        }

        if (targetTask.SessionRecords is { Count: > 0 }
            && !string.Equals(targetTask.SessionId?.Trim(), callerSessionId, StringComparison.OrdinalIgnoreCase))
        {
            foreach (TaskSessionRecord rec in targetTask.SessionRecords)
            {
                if (!string.IsNullOrWhiteSpace(rec.SessionId)
                    && string.Equals(rec.Purpose?.Trim(), "SourceDesign", StringComparison.OrdinalIgnoreCase)
                    && string.Equals(rec.SessionId.Trim(), callerSessionId, StringComparison.OrdinalIgnoreCase))
                {
                    return OrchestratorIdentity.KindCreatorSession;
                }
            }
        }

        return null;
    }

    private static bool VerifyOrchestratorCapabilityToken(
        string? plaintextToken,
        TaskItem targetTask,
        TaskItem? parentTask,
        string? runTokenHash,
        string? callerSessionId = null)
    {
        if (string.IsNullOrWhiteSpace(plaintextToken))
        {
            return false;
        }

        bool matched = false;
        if (!string.IsNullOrWhiteSpace(targetTask.OrchestratorTokenHash)
            && OrchestratorTokenHelper.VerifyToken(plaintextToken, targetTask.OrchestratorTokenHash))
        {
            matched = true;
        }

        if (!matched
            && !string.IsNullOrWhiteSpace(parentTask?.OrchestratorTokenHash)
            && OrchestratorTokenHelper.VerifyToken(plaintextToken, parentTask.OrchestratorTokenHash))
        {
            matched = true;
        }

        if (!matched
            && !string.IsNullOrWhiteSpace(runTokenHash)
            && OrchestratorTokenHelper.VerifyToken(plaintextToken, runTokenHash))
        {
            matched = true;
        }

        if (!matched
            && parentTask?.SessionRecords is { Count: > 0 }
            && !string.IsNullOrWhiteSpace(callerSessionId))
        {
            foreach (TaskSessionRecord rec in parentTask.SessionRecords)
            {
                if (!string.IsNullOrWhiteSpace(rec.SessionId)
                    && string.Equals(rec.SessionId.Trim(), callerSessionId.Trim(), StringComparison.OrdinalIgnoreCase)
                    && string.Equals(rec.Purpose?.Trim(), "Arbitration", StringComparison.OrdinalIgnoreCase)
                    && !string.IsNullOrWhiteSpace(rec.OrchestratorTokenHash)
                    && OrchestratorTokenHelper.VerifyToken(plaintextToken, rec.OrchestratorTokenHash))
                {
                    matched = true;
                    break;
                }
            }
        }

        return matched;
    }

    internal static bool IsInsideIsolatedWorktree(string callerCwd, string? worktreePath, string? repositoryRoot)
    {
        if (string.IsNullOrWhiteSpace(callerCwd) || string.IsNullOrWhiteSpace(worktreePath))
        {
            return false;
        }

        string? normalizedWorktree = TryNormalizeDirectoryPath(worktreePath);
        if (normalizedWorktree is null)
        {
            return false;
        }

        // InPlaceBackup 模式下 WorktreePath 等于主仓 RepositoryRoot；协调者位于主仓根目录不视为进入隔离 Worktree。
        if (!string.IsNullOrWhiteSpace(repositoryRoot))
        {
            string? normalizedRepoRoot = TryNormalizeDirectoryPath(repositoryRoot);
            if (normalizedRepoRoot is not null && string.Equals(normalizedWorktree, normalizedRepoRoot, PathComparison))
            {
                return false;
            }
        }

        return IsPathWithinDirectory(callerCwd, normalizedWorktree);
    }

    public static bool IsPathWithinDirectory(string candidatePath, string directoryPath)
    {
        string? normalizedCandidate = TryNormalizeDirectoryPath(candidatePath);
        string? normalizedDir = TryNormalizeDirectoryPath(directoryPath);
        if (normalizedCandidate is null || normalizedDir is null)
        {
            return false;
        }

        if (string.Equals(normalizedCandidate, normalizedDir, PathComparison))
        {
            return true;
        }

        string prefix = normalizedDir.EndsWith(Path.DirectorySeparatorChar)
            ? normalizedDir
            : normalizedDir + Path.DirectorySeparatorChar;
        return normalizedCandidate.StartsWith(prefix, PathComparison);
    }

    private static string? TryNormalizeDirectoryPath(string rawPath)
    {
        try
        {
            string full = Path.GetFullPath(rawPath.Trim());
            string? root = Path.GetPathRoot(full);
            if (!string.IsNullOrEmpty(root) && string.Equals(full, root, PathComparison))
            {
                return full;
            }

            return full.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        }
        catch
        {
            return null;
        }
    }
}
