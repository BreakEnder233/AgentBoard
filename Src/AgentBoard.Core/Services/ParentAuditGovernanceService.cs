using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

/// <summary>
/// 父工单多轮独立审计治理协作者：
/// 负责父单聚合指纹计算、严重度/复合审计意见解析、分轮次硬收敛门禁、轮次记录与收尾闭环校验。
/// </summary>
public sealed partial class ParentAuditGovernanceService
{
    [GeneratedRegex(@"^(?:(?:[-*•]\s+|\d+\.\s+)?)\[(?:P2|P3|Nit|Info|Minor)(?:[-:\s#\d][^\]]*)?\]", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex NonBlockingFindingPrefixRegex();

    [GeneratedRegex(@"^(?:(?:[-*•]\s+|\d+\.\s+)?)\[P0(?:[-:\s#\d][^\]]*)?\]", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex TrueP0FindingPrefixRegex();

    [GeneratedRegex(@"[;；\r\n]+\s*(?=(?:[-*•]\s+|\d+\.\s+)?\[(?:P0|P1|P2|P3|Nit|Info|Minor|Blocker|Critical|High|Medium|Low)(?:[-:\s#\d][^\]]*)?\])", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex CompositeFindingBoundaryRegex();

    private readonly ITaskRepository _taskRepository;
    private readonly ITaskGovernanceRepository _govRepository;
    private readonly BoardProjectConfig _config;
    private readonly TaskStorageService _storageService;
    private readonly BoardChangeNotifier _notifier;
    private readonly Func<RepoKnowledgeService?> _getKnowledgeService;

    public ParentAuditGovernanceService(
        ITaskRepository taskRepository,
        ITaskGovernanceRepository govRepository,
        BoardProjectConfig config,
        TaskStorageService storageService,
        BoardChangeNotifier notifier,
        Func<RepoKnowledgeService?>? getKnowledgeService = null)
    {
        _taskRepository = taskRepository ?? throw new ArgumentNullException(nameof(taskRepository));
        _govRepository = govRepository ?? throw new ArgumentNullException(nameof(govRepository));
        _config = config ?? throw new ArgumentNullException(nameof(config));
        _storageService = storageService ?? throw new ArgumentNullException(nameof(storageService));
        _notifier = notifier ?? throw new ArgumentNullException(nameof(notifier));
        _getKnowledgeService = getKnowledgeService ?? (static () => null);
    }

    public static bool HasEffectiveSubtasks(IEnumerable<TaskItem>? subtasks)
    {
        return subtasks?.Any(s => s.Status != Enum_TaskStatus.Cancelled) == true;
    }

    public static string ComputeParentAuditFingerprint(
        long parentTaskId,
        IEnumerable<TaskItem> subtasks,
        string? parentCandidateFingerprint = null)
    {
        StringBuilder sb = new();
        sb.Append($"parent:{parentTaskId}\n");
        foreach (TaskItem sub in subtasks
            .Where(s => s.Status != Enum_TaskStatus.Cancelled)
            .OrderBy(s => s.Id))
        {
            sb.Append($"sub:{sub.Id}|{(int)sub.Status}|{sub.MergedCommitHash ?? string.Empty}|{sub.DeliveredBranchHash ?? string.Empty}\n");
        }

        string candidatePart = string.IsNullOrWhiteSpace(parentCandidateFingerprint)
            ? "none"
            : parentCandidateFingerprint.Trim();
        sb.Append($"candidate:{candidatePart}");
        string sha = TaskGovernanceService.ComputeBytesSha256(Encoding.UTF8.GetBytes(sb.ToString()));
        return $"parent-audit:{sha[..32]}";
    }

    public TaskParentAuditRound RecordParentAuditRound(
        TaskItem task,
        IReadOnlyList<TaskItem> subtasks,
        Enum_ReviewVerdict verdict,
        string auditorId,
        string auditorRole = "independent_subagent",
        string? parentCandidateFingerprint = null,
        string? summary = null,
        IReadOnlyList<string>? findings = null,
        string? reportPath = null,
        string? reportContent = null,
        string? auditedCommitHash = null,
        bool? autoConvergeAtCapOverride = null)
    {
        ArgumentNullException.ThrowIfNull(task);
        if (verdict == Enum_ReviewVerdict.None)
        {
            throw new ArgumentException("父单审计结论不能为 None（请使用 Passed / NeedsChanges / Blocked）。", nameof(verdict));
        }

        if (string.IsNullOrWhiteSpace(auditorId))
        {
            throw new ArgumentException("记录父单独立审计轮次必须提供唯一的独立审查子代理标识（auditorId）。", nameof(auditorId));
        }

        string trimmedAuditorId = auditorId.Trim();
        string normalizedRole = string.IsNullOrWhiteSpace(auditorRole) ? "independent_subagent" : auditorRole.Trim();
        List<string> normalizedFindings = findings?
            .Where(f => !string.IsNullOrWhiteSpace(f))
            .Select(f => f.Trim())
            .ToList() ?? [];
        string? normalizedSummary = string.IsNullOrWhiteSpace(summary) ? null : summary.Trim();

        if (verdict == Enum_ReviewVerdict.NeedsChanges &&
            normalizedFindings.Count == 0 &&
            normalizedSummary is null)
        {
            throw new ArgumentException("审计结论为 NeedsChanges 时必须填写发现的问题清单（findings）或整改说明（summary）。", nameof(findings));
        }

        if (_taskRepository.GetTask(task.Id) is null)
        {
            throw new KeyNotFoundException($"找不到工单 #{task.Id}。");
        }

        bool isUserRole = string.Equals(normalizedRole, "user", StringComparison.OrdinalIgnoreCase);
        string? trimmedReportPath = string.IsNullOrWhiteSpace(reportPath) ? null : reportPath.Trim();
        string? normalizedCandidateFp = string.IsNullOrWhiteSpace(parentCandidateFingerprint)
            ? null
            : parentCandidateFingerprint.Trim();
        string? normalizedCommitHash = string.IsNullOrWhiteSpace(auditedCommitHash) ? null : auditedCommitHash.Trim();
        string aggregateFingerprint = ComputeParentAuditFingerprint(task.Id, subtasks, normalizedCandidateFp);

        // 磁盘预写入与已有报告哈希均在 _syncRoot 之外完成，严禁持锁做文件 I/O。
        string? existingReportPath = null;
        string? existingReportSha256 = null;
        byte[]? preWrittenBytes = null;
        string? preWrittenSha256 = null;
        string? stagedTempPath = null;

        if (!string.IsNullOrWhiteSpace(reportContent))
        {
            preWrittenBytes = Encoding.UTF8.GetBytes(reportContent);
            preWrittenSha256 = TaskGovernanceService.ComputeBytesSha256(preWrittenBytes);
            stagedTempPath = _storageService.StageTempTextFile(task.Id, preWrittenBytes);
        }
        else if (!string.IsNullOrWhiteSpace(trimmedReportPath))
        {
            existingReportPath = trimmedReportPath;
            string? storageRel = _storageService.TryNormalizeTaskStoragePath(task.Id, trimmedReportPath);
            if (!string.IsNullOrWhiteSpace(storageRel))
            {
                string full = TaskAttachmentService.ResolvePathWithinTaskDir(
                    _storageService.GetTaskStorageDir(task.Id, createIfMissing: false),
                    storageRel);
                if (File.Exists(full))
                {
                    existingReportSha256 = TaskGovernanceService.ComputeFileSha256(full);
                    existingReportPath = storageRel;
                }
            }
        }

        TaskParentAuditRound round = null!;
        string persistedTaskTitle = task.Title;
        string? finalReportRelPath = null;
        byte[]? finalReportBytes = null;
        int committedRoundNumber = 0;

        try
        {
            _taskRepository.ExecuteInTransaction(() =>
            {
                TaskItem persistedTask = _taskRepository.GetTask(task.Id)
                    ?? throw new KeyNotFoundException($"找不到工单 #{task.Id}。");
                persistedTaskTitle = persistedTask.Title;

                IReadOnlyList<TaskParentAuditRound> existingRounds = _govRepository.GetParentAuditRounds(task.Id);
                int nextRound = (existingRounds.Count > 0 ? existingRounds.Max(r => r.RoundNumber) : 0) + 1;
                int maxRounds = Math.Max(1, _config.MaxParentAuditRounds);

                if (!isUserRole && nextRound > maxRounds)
                {
                    throw new GovernanceGateException(
                        "PARENT_AUDIT_ROUND_CAP_EXCEEDED",
                        task.Id,
                        $"父工单 #{task.Id} 已达到独立审计轮次上限（MaxParentAuditRounds={maxRounds}），物理禁止进入第 {nextRound} 轮无限循环；请由人工介入裁决或解决已阻塞的 [P0] 项。",
                        suggestedActions: ["由人工评估当前审计报告与未解 [P0] 项并拍板放行或返工"]);
                }

                if (!isUserRole &&
                    existingRounds.Any(r => string.Equals(r.AuditorId, trimmedAuditorId, StringComparison.OrdinalIgnoreCase)))
                {
                    throw new GovernanceGateException(
                        "PARENT_AUDIT_AUDITOR_REUSED",
                        task.Id,
                        $"第 {nextRound} 轮审计不能复用历史轮次的审查子代理标识 '{trimmedAuditorId}'，必须派遣全新的独立子代理重新审查。",
                        suggestedActions: ["派遣全新独立子代理重新审查，并传入本轮唯一的 auditorId"]);
                }

                // 分轮次硬收敛门禁：
                // - R1/R2（nextRound < maxRounds）：P0/P1 阻塞，P2/Nit 不阻塞（若仅有非阻塞项则直接放行 Passed）；
                // - 终审上限轮（nextRound == maxRounds）：
                //   * 当 effectiveAutoConvergeAtCap=true（默认兼容模式）：仅允许真 [P0]（或显式 Blocked）阻塞并转 Blocked 升级人工，其余非 [P0] 项降级为 [Nit] 放行 Passed；
                //   * 当 effectiveAutoConvergeAtCap=false（严格熔断模式 / 视觉资产护栏）：严禁降标放水，任意未解阻塞项（[P0]/[P1] 等）或显式 Blocked 一律转 Blocked 暂停并升级人工拍板。
                Enum_ReviewVerdict effectiveVerdict = verdict;
                List<string> effectiveFindings = [.. normalizedFindings];
                string? effectiveSummary = normalizedSummary;
                int blockingCount;
                bool autoConvergedAtCap = false;
                bool escalatedToHuman = false;
                bool isCapRound = nextRound >= maxRounds;
                bool effectiveAutoConvergeAtCap = autoConvergeAtCapOverride ?? _config.ParentAuditAutoConvergeAtCap;

                if (isCapRound && !isUserRole)
                {
                    if (!effectiveAutoConvergeAtCap)
                    {
                        int strictBlocking = CountBlockingFindings(verdict, effectiveFindings);
                        if (verdict == Enum_ReviewVerdict.Blocked ||
                            (verdict == Enum_ReviewVerdict.NeedsChanges && strictBlocking > 0))
                        {
                            effectiveVerdict = Enum_ReviewVerdict.Blocked;
                            blockingCount = Math.Max(1, strictBlocking);
                            escalatedToHuman = true;
                            string escalationNote = $"已达审计上限（第 {nextRound}/{maxRounds} 轮）且当前已禁用终轮自动收敛，仍有 {blockingCount} 项未解阻塞问题，已自动熔断暂停（Failed）并升级人工拍板。";
                            effectiveSummary = string.IsNullOrWhiteSpace(effectiveSummary)
                                ? escalationNote
                                : $"{effectiveSummary}（{escalationNote}）";
                        }
                        else if (verdict == Enum_ReviewVerdict.NeedsChanges)
                        {
                            effectiveVerdict = Enum_ReviewVerdict.Passed;
                            blockingCount = 0;
                            string nonBlockingNote = $"第 {nextRound}/{maxRounds} 轮仅包含非阻塞项（[P2]/[P3]/[Nit]/[Info]/[Minor]），已放行 Passed 并保留建议记录。";
                            effectiveSummary = string.IsNullOrWhiteSpace(effectiveSummary)
                                ? nonBlockingNote
                                : $"{effectiveSummary}（{nonBlockingNote}）";
                        }
                        else
                        {
                            blockingCount = 0;
                        }
                    }
                    else
                    {
                        int p0Count = CountTrueP0Findings(effectiveFindings);
                        if (p0Count == 0 && effectiveFindings.Count == 0 && !string.IsNullOrWhiteSpace(effectiveSummary))
                        {
                            p0Count = CountTrueP0Findings([effectiveSummary]);
                        }
                        if (verdict == Enum_ReviewVerdict.Blocked ||
                            (verdict == Enum_ReviewVerdict.NeedsChanges && p0Count > 0))
                        {
                            effectiveVerdict = Enum_ReviewVerdict.Blocked;
                            blockingCount = Math.Max(1, p0Count);
                            escalatedToHuman = true;
                            string escalationNote = $"已达审计上限（第 {nextRound}/{maxRounds} 轮）且仍有 {blockingCount} 项未解真 [P0] 阻塞问题，已自动暂停（Failed）并升级人工拍板。";
                            effectiveSummary = string.IsNullOrWhiteSpace(effectiveSummary)
                                ? escalationNote
                                : $"{effectiveSummary}（{escalationNote}）";
                        }
                        else if (verdict == Enum_ReviewVerdict.NeedsChanges)
                        {
                            List<string> downgradedFindings = new(effectiveFindings.Count);
                            foreach (string rawFinding in effectiveFindings)
                            {
                                IReadOnlyList<string> segments = SplitCompositeFindingSegments(rawFinding);
                                if (segments.Count == 0)
                                {
                                    continue;
                                }

                                foreach (string seg in segments)
                                {
                                    downgradedFindings.Add(IsNonBlockingFinding(seg)
                                        ? seg
                                        : $"[Nit][终审降级] {seg}");
                                }
                            }

                            effectiveFindings = downgradedFindings;
                            effectiveVerdict = Enum_ReviewVerdict.Passed;
                            blockingCount = 0;
                            autoConvergedAtCap = true;
                            string convergeNote = $"已达审计上限（第 {nextRound}/{maxRounds} 轮）且无真 [P0] 阻塞项，非 [P0] 建议已降级为 [Nit] 记入报告并自动收敛放行 Passed。";
                            effectiveSummary = string.IsNullOrWhiteSpace(effectiveSummary)
                                ? convergeNote
                                : $"{effectiveSummary}（{convergeNote}）";
                        }
                        else
                        {
                            blockingCount = 0;
                        }
                    }
                }
                else
                {
                    blockingCount = CountBlockingFindings(effectiveVerdict, effectiveFindings);
                    if (!isUserRole &&
                        effectiveVerdict == Enum_ReviewVerdict.NeedsChanges &&
                        effectiveFindings.Count > 0 &&
                        blockingCount == 0)
                    {
                        effectiveVerdict = Enum_ReviewVerdict.Passed;
                        string nonBlockingNote = $"第 {nextRound}/{maxRounds} 轮仅包含非阻塞项（[P2]/[P3]/[Nit]/[Info]/[Minor]），已自动收敛放行 Passed 并保留建议记录。";
                        effectiveSummary = string.IsNullOrWhiteSpace(effectiveSummary)
                            ? nonBlockingNote
                            : $"{effectiveSummary}（{nonBlockingNote}）";
                    }
                    else if (effectiveVerdict == Enum_ReviewVerdict.Blocked)
                    {
                        escalatedToHuman = true;
                    }
                }

                string? effectiveReportContent = reportContent;
                if (autoConvergedAtCap || escalatedToHuman)
                {
                    StringBuilder reportPatch = new();
                    if (!string.IsNullOrWhiteSpace(effectiveReportContent))
                    {
                        reportPatch.AppendLine(effectiveReportContent.TrimEnd());
                        reportPatch.AppendLine();
                    }
                    else
                    {
                        reportPatch.AppendLine($"# 父单第 {nextRound}/{maxRounds} 轮独立审计报告");
                        reportPatch.AppendLine();
                    }

                    string sectionHeading = isCapRound
                        ? (autoConvergedAtCap
                            ? "## 终审上限轮收敛裁决"
                            : (effectiveAutoConvergeAtCap
                                ? "## 终审上限轮收敛裁决"
                                : "## 终审上限轮熔断升级人工裁决（已禁用自动收敛）"))
                        : "## 审计阻塞升级人工裁决";
                    reportPatch.AppendLine(sectionHeading);
                    reportPatch.AppendLine($"- 最终结论：`{effectiveVerdict}`（原始结论：`{verdict}`，轮次：{nextRound}/{maxRounds}）");
                    if (!string.IsNullOrWhiteSpace(effectiveSummary))
                    {
                        reportPatch.AppendLine($"- 说明：{effectiveSummary}");
                    }
                    if (effectiveFindings.Count > 0)
                    {
                        reportPatch.AppendLine(autoConvergedAtCap
                            ? "- 降级留档 Follow-Up（非阻塞）："
                            : (effectiveAutoConvergeAtCap ? "- 未解 [P0] / 阻塞项：" : "- 未解阻塞项（已禁用自动收敛）："));
                        foreach (string item in effectiveFindings)
                        {
                            reportPatch.AppendLine($"  - {item}");
                        }
                    }
                    effectiveReportContent = reportPatch.ToString();
                }

                string? normalizedReportPath;
                string? reportSha256;
                if (!string.IsNullOrWhiteSpace(effectiveReportContent))
                {
                    string defaultFileName = $"audit-round-{nextRound}.md";
                    normalizedReportPath = !string.IsNullOrWhiteSpace(trimmedReportPath)
                        ? (_storageService.TryNormalizeTaskStoragePath(task.Id, trimmedReportPath) ?? defaultFileName)
                        : defaultFileName;
                    if (preWrittenBytes is not null &&
                        preWrittenSha256 is not null &&
                        string.Equals(effectiveReportContent, reportContent, StringComparison.Ordinal))
                    {
                        finalReportBytes = preWrittenBytes;
                        reportSha256 = preWrittenSha256;
                    }
                    else
                    {
                        finalReportBytes = Encoding.UTF8.GetBytes(effectiveReportContent);
                        reportSha256 = TaskGovernanceService.ComputeBytesSha256(finalReportBytes);
                    }
                    finalReportRelPath = normalizedReportPath;
                }
                else
                {
                    normalizedReportPath = existingReportPath;
                    reportSha256 = existingReportSha256;
                    finalReportBytes = null;
                    finalReportRelPath = null;
                }

                DateTimeOffset now = DateTimeOffset.UtcNow;
                round = new TaskParentAuditRound
                {
                    TaskId = task.Id,
                    RoundNumber = nextRound,
                    AuditorId = trimmedAuditorId,
                    AuditorRole = normalizedRole,
                    AggregateFingerprint = aggregateFingerprint,
                    ParentCandidateFingerprint = normalizedCandidateFp,
                    AuditedCommitHash = normalizedCommitHash,
                    BlockingFindingsCount = blockingCount,
                    Verdict = effectiveVerdict,
                    Summary = effectiveSummary,
                    Findings = effectiveFindings,
                    ReportPath = normalizedReportPath,
                    ReportSha256 = reportSha256,
                    AuditedAtUtc = now
                };

                _govRepository.InsertParentAuditRound(round);

                IReadOnlyList<TaskRoundRecord> ledgerRounds = _govRepository.GetRounds(task.Id);
                int nextLedgerRound = (ledgerRounds.Count > 0 ? ledgerRounds.Max(r => r.RoundNumber) : 0) + 1;
                _govRepository.InsertOrUpdateRound(new TaskRoundRecord
                {
                    TaskId = task.Id,
                    RoundNumber = nextLedgerRound,
                    TriggerEvent = "ParentAuditRound",
                    PlanVersion = persistedTask.CurrentPlanVersion,
                    ScopeRevision = persistedTask.CurrentScopeRevision,
                    CandidateFingerprint = aggregateFingerprint,
                    ReviewVerdict = effectiveVerdict,
                    Unresolved = effectiveFindings,
                    OpenedAtUtc = now,
                    ClosedAtUtc = now
                });

                persistedTask.UpdatedAtUtc = now;
                if (escalatedToHuman &&
                    !TaskStateMachine.IsTerminal(persistedTask.Status) &&
                    persistedTask.Status != Enum_TaskStatus.Failed)
                {
                    string blockReason = isCapRound
                        ? (effectiveAutoConvergeAtCap
                            ? $"父单独立审计达上限（第 {nextRound}/{maxRounds} 轮）且存在未解 [P0] 阻塞项，已自动暂停（Failed）并升级人工拍板。"
                            : $"父单独立审计达上限（第 {nextRound}/{maxRounds} 轮，已禁用终轮自动收敛）且存在未解阻塞项，已自动暂停（Failed）并升级人工拍板。")
                        : $"父单独立审计（第 {nextRound}/{maxRounds} 轮）被标为 Blocked，已自动暂停（Failed）并升级人工拍板。";
                    persistedTask.Status = Enum_TaskStatus.Failed;
                    persistedTask.LastError = blockReason;
                    persistedTask.WaitingSinceUtc = null;
                    persistedTask.WaitTimeoutAtUtc = null;
                    persistedTask.WaitingForTaskIds = [];
                    persistedTask.WaitKind = Enum_WaitKind.None;
                    persistedTask.WaitResumeStatus = null;
                    persistedTask.WaitReason = null;

                    task.Status = Enum_TaskStatus.Failed;
                    task.LastError = blockReason;
                    task.WaitingSinceUtc = null;
                    task.WaitTimeoutAtUtc = null;
                    task.WaitingForTaskIds = [];
                    task.WaitKind = Enum_WaitKind.None;
                    task.WaitResumeStatus = null;
                    task.WaitReason = null;

                    _taskRepository.RecordStageTransition(
                        task.Id,
                        Enum_TaskStatus.Failed,
                        now,
                        isCapRound ? "父单审计上限未解P0升级人工" : "父单审计阻塞升级人工");
                    _taskRepository.AppendEvent(
                        task.Id,
                        Enum_EventKind.BlockedReported,
                        blockReason,
                        effectiveSummary ?? normalizedReportPath);
                }

                task.UpdatedAtUtc = now;
                _taskRepository.UpdateTask(persistedTask);
                _taskRepository.AppendEvent(
                    task.Id,
                    Enum_EventKind.ParentAuditRecorded,
                    $"第 {nextRound}/{maxRounds} 轮父单独立审计：{effectiveVerdict}（审查子代理：{trimmedAuditorId}，问题数：{effectiveFindings.Count}，阻塞项：{blockingCount}）",
                    effectiveSummary ?? normalizedReportPath);
                committedRoundNumber = nextRound;
            });

            // 事务提交分配轮次后，在 _syncRoot 外将临时报告原子移动/落盘到最终路径（audit-round-{n}.md）。
            if (finalReportBytes is not null && !string.IsNullOrWhiteSpace(finalReportRelPath))
            {
                string tempToCommit;
                if (stagedTempPath is not null && ReferenceEquals(finalReportBytes, preWrittenBytes))
                {
                    tempToCommit = stagedTempPath;
                }
                else
                {
                    if (stagedTempPath is not null)
                    {
                        File.WriteAllBytes(stagedTempPath, finalReportBytes);
                        tempToCommit = stagedTempPath;
                    }
                    else
                    {
                        tempToCommit = _storageService.StageTempTextFile(task.Id, finalReportBytes);
                        stagedTempPath = tempToCommit;
                    }
                }

                _storageService.CommitStagedTextDocument(
                    task.Id,
                    tempToCommit,
                    finalReportRelPath,
                    finalReportBytes,
                    $"父单第 {committedRoundNumber} 轮独立审计报告");
                stagedTempPath = null;
            }
        }
        finally
        {
            if (!string.IsNullOrWhiteSpace(stagedTempPath) && File.Exists(stagedTempPath))
            {
                try
                {
                    File.Delete(stagedTempPath);
                }
                catch
                {
                    // 忽略临时文件清理异常。
                }
            }
        }

        _getKnowledgeService()?.TryIndexParentAuditQuietly(round, persistedTaskTitle);
        _notifier.NotifyChanged($"task_parent_audit_recorded:{task.Id}", _config.RepositoryId);
        return round;
    }

    /// <summary>
    /// 判断单条审计意见是否属于非阻塞级别（兼容 [P2]/[P2-1]/[P2:]/[P3-1]/[Nit-1]/[Info-1]/[Minor-1] 等带编号前缀）。
    /// </summary>
    public static bool IsNonBlockingFinding(string? finding)
    {
        if (string.IsNullOrWhiteSpace(finding))
        {
            return true;
        }

        return NonBlockingFindingPrefixRegex().IsMatch(finding.TrimStart());
    }

    /// <summary>
    /// 判断单条审计意见是否明确标注为真 [P0]（崩溃/数据损坏/安全绕过/死锁/功能回归）。
    /// </summary>
    public static bool IsTrueP0Finding(string? finding)
    {
        if (string.IsNullOrWhiteSpace(finding))
        {
            return false;
        }

        return TrueP0FindingPrefixRegex().IsMatch(finding.TrimStart());
    }

    /// <summary>
    /// 仅在分号（; / ；）或换行（\r / \n）后紧跟明确严重度标签（如 [P0]/[P1]/[P2]/[Nit] 等）的边界拆分复合审计意见，
    /// 既防止单条拼接的 "[Nit]...; [P0]..." 吞掉阻塞项，又避免将单条意见正文中的普通分号/代码分号误拆成无前缀阻塞残片。
    /// </summary>
    public static IReadOnlyList<string> SplitCompositeFindingSegments(string? finding)
    {
        if (string.IsNullOrWhiteSpace(finding))
        {
            return [];
        }

        string trimmed = finding.Trim();
        string[] rawParts = CompositeFindingBoundaryRegex().Split(trimmed);
        List<string> segments = new(rawParts.Length);
        foreach (string part in rawParts)
        {
            string cleaned = part.Trim();
            if (cleaned.Length > 0)
            {
                segments.Add(cleaned);
            }
        }

        return segments;
    }

    /// <summary>
    /// 统计明确标注为真 [P0] 的审计意见条数（先拆分分号/换行拼接的复合条目再逐条分类）。
    /// </summary>
    public static int CountTrueP0Findings(IReadOnlyList<string>? findings)
    {
        if (findings is null || findings.Count == 0)
        {
            return 0;
        }

        int count = 0;
        foreach (string item in findings)
        {
            foreach (string segment in SplitCompositeFindingSegments(item))
            {
                if (IsTrueP0Finding(segment))
                {
                    count++;
                }
            }
        }

        return count;
    }

    /// <summary>
    /// 统计父单独立审计轮次中的阻塞级问题数（先按 ; / ； / \n 拆分复合条目，再排除 [P2]/[P3]/[Nit]/[Info]/[Minor] 及带编号变体开头的非阻塞建议）。
    /// </summary>
    public static int CountBlockingFindings(Enum_ReviewVerdict verdict, IReadOnlyList<string>? findings)
    {
        if (verdict == Enum_ReviewVerdict.Passed)
        {
            return 0;
        }

        if (findings is null || findings.Count == 0)
        {
            return verdict == Enum_ReviewVerdict.NeedsChanges || verdict == Enum_ReviewVerdict.Blocked ? 1 : 0;
        }

        int blocking = 0;
        foreach (string item in findings)
        {
            foreach (string segment in SplitCompositeFindingSegments(item))
            {
                if (!IsNonBlockingFinding(segment))
                {
                    blocking++;
                }
            }
        }

        return blocking;
    }

    public void ValidateParentAuditForClosure(
        TaskItem task,
        IReadOnlyList<TaskItem> subtasks,
        string? parentCandidateFingerprint = null)
    {
        if (!_config.RequireParentAuditRound || !HasEffectiveSubtasks(subtasks))
        {
            return;
        }

        string currentFingerprint = ComputeParentAuditFingerprint(task.Id, subtasks, parentCandidateFingerprint);
        TaskParentAuditRound? latest = _govRepository.GetLatestParentAuditRound(task.Id);
        if (latest is null)
        {
            throw new GovernanceGateException(
                "PARENT_AUDIT_REQUIRED",
                task.Id,
                $"仓库已开启父单独立审计轮次（RequireParentAuditRound=true），父工单 #{task.Id} 收尾前必须派遣独立子代理审查完整改动（清理技术债与不干净的程序边界）并达成共识。",
                candidateFingerprint: currentFingerprint,
                suggestedActions: [$"执行 agentboard audit run {task.Id} 或派遣独立子代理后执行 agentboard audit record {task.Id} --verdict Passed"]);
        }

        if (latest.Verdict == Enum_ReviewVerdict.Blocked)
        {
            throw new GovernanceGateException(
                "PARENT_AUDIT_BLOCKED",
                task.Id,
                $"父工单 #{task.Id} 第 {latest.RoundNumber} 轮独立审计结论为 Blocked（存在未解真 [P0] 阻塞项），已升级人工拍板，禁止自动收尾。",
                candidateFingerprint: currentFingerprint,
                suggestedActions: ["由人工裁决处理未解 [P0] 阻塞项或介入放行"]);
        }

        if (latest.Verdict != Enum_ReviewVerdict.Passed)
        {
            throw new GovernanceGateException(
                "PARENT_AUDIT_NOT_PASSED",
                task.Id,
                $"父工单 #{task.Id} 第 {latest.RoundNumber} 轮独立审计结论为 {latest.Verdict}（非 Passed），尚未达成共识，禁止收尾。请由父单修正阻塞问题并派遣新的独立子代理重新审查。",
                candidateFingerprint: currentFingerprint,
                suggestedActions: [$"修正阻塞项后执行 agentboard audit run {task.Id} 或派新子代理执行 agentboard audit record {task.Id} --verdict Passed"]);
        }

        if (!string.Equals(latest.AggregateFingerprint, currentFingerprint, StringComparison.OrdinalIgnoreCase))
        {
            string auditedShort = latest.AggregateFingerprint[..Math.Min(18, latest.AggregateFingerprint.Length)];
            string currentShort = currentFingerprint[..Math.Min(18, currentFingerprint.Length)];
            throw new GovernanceGateException(
                "PARENT_AUDIT_STALE",
                task.Id,
                $"父工单 #{task.Id} 在第 {latest.RoundNumber} 轮独立审计通过后出现了新的子单交付或父单改动，旧共识已失效（已审计指纹 {auditedShort}，当前指纹 {currentShort}），必须派遣新的独立子代理重新审查直到达成共识。",
                candidateFingerprint: currentFingerprint,
                suggestedActions: [$"执行 agentboard audit run {task.Id} 或派新子代理复审最新改动"]);
        }
    }

    public static bool IsParentAuditStale(
        TaskItem task,
        IReadOnlyList<TaskItem> subtasks,
        TaskParentAuditRound? latestAudit,
        string? currentCandidateFingerprint = null)
    {
        if (latestAudit is null)
        {
            return false;
        }

        if (currentCandidateFingerprint is null && !string.IsNullOrWhiteSpace(task.WorktreePath))
        {
            if (string.IsNullOrWhiteSpace(latestAudit.ParentCandidateFingerprint))
            {
                return true;
            }

            string subtaskCheckFp = ComputeParentAuditFingerprint(task.Id, subtasks, latestAudit.ParentCandidateFingerprint);
            return !string.Equals(latestAudit.AggregateFingerprint, subtaskCheckFp, StringComparison.OrdinalIgnoreCase);
        }

        string expectedFp = ComputeParentAuditFingerprint(task.Id, subtasks, currentCandidateFingerprint);
        return !string.Equals(latestAudit.AggregateFingerprint, expectedFp, StringComparison.OrdinalIgnoreCase);
    }
}
