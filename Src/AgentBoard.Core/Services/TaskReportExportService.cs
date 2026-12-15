using System.Text;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Core.Services;

/// <summary>
/// 过程账本单文件导出与 Walkthrough 骨架生成器。
/// </summary>
public sealed class TaskReportExportService
{
    private readonly ITaskRepository _taskRepository;
    private readonly TaskGovernanceService _governanceService;
    private readonly TaskStorageService _storageService;

    public TaskReportExportService(
        ITaskRepository taskRepository,
        TaskGovernanceService governanceService,
        TaskStorageService storageService)
    {
        _taskRepository = taskRepository;
        _governanceService = governanceService;
        _storageService = storageService;
    }

    public (TaskStorageFileInfo ReportFile, TaskStorageFileInfo? WalkthroughSkeletonFile) ExportReport(
        long taskId,
        string? outputPath = null,
        bool writeWalkthroughSkeleton = false,
        string? testSummary = null)
    {
        TaskItem task = _taskRepository.GetTask(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskGovernanceDetail gov = _governanceService.GetGovernanceDetail(taskId);
        string reportRel = string.IsNullOrWhiteSpace(outputPath) ? "delivery-report.md" : outputPath.Trim();

        StringBuilder sb = new();
        sb.AppendLine($"# 工单 #{task.Id} 过程与交付报告：{task.Title}");
        sb.AppendLine();
        sb.AppendLine($"- 状态：`{task.Status}` | 执行模式：`{task.ExecutionMode}`");
        sb.AppendLine($"- 方案版本：`v{task.CurrentPlanVersion}`（SHA-256：`{task.CurrentPlanSha256 ?? "无"}`）");
        sb.AppendLine($"- 批准范围修订：`Rev.{task.CurrentScopeRevision}`（策略：`{gov.ScopeEnforcement}`）");
        sb.AppendLine($"- 评审策略：`{gov.ReviewPolicy}` | 最新结论：`{task.LatestReviewVerdict}`");
        if (!string.IsNullOrWhiteSpace(testSummary))
        {
            sb.AppendLine($"- 验证结果：{testSummary}");
        }
        sb.AppendLine();

        sb.AppendLine("## 批准范围与修订记录");
        if (gov.CumulativeAllowedScopes.Count == 0 && gov.ExcludedScopes.Count == 0)
        {
            sb.AppendLine("- 未声明限定范围（全仓兼容模式）。");
        }
        else
        {
            if (gov.CumulativeAllowedScopes.Count > 0)
            {
                sb.AppendLine("- 允许范围：" + string.Join("、", gov.CumulativeAllowedScopes.Select(p => $"`{p}`")));
            }
            if (gov.ExcludedScopes.Count > 0)
            {
                sb.AppendLine("- 排除黑名单：" + string.Join("、", gov.ExcludedScopes.Select(p => $"`{p}`")));
            }
            foreach (TaskScopeRevision rev in gov.ScopeRevisions)
            {
                sb.AppendLine($"  - Rev.{rev.Revision} [{rev.Status}] by `{rev.ApprovedBy}` ({rev.ApprovalSource}): {string.Join(", ", rev.AddedPaths)} — {rev.Reason ?? rev.ApprovalText}");
            }
        }
        sb.AppendLine();

        sb.AppendLine("## 评审记录");
        if (gov.Reviews.Count == 0)
        {
            sb.AppendLine("- 暂无评审记录。");
        }
        else
        {
            foreach (TaskReviewRecord review in gov.Reviews.Take(5))
            {
                sb.AppendLine($"- `{review.Verdict}` | 评审人：`{review.Reviewer}` ({review.ReviewerRole}) | 候选指纹：`{review.CandidateFingerprint[..Math.Min(12, review.CandidateFingerprint.Length)]}` | 时间：{review.ReviewedAtUtc:O}");
            }
        }
        sb.AppendLine();

        if (gov.ParentAuditRounds.Count > 0)
        {
            sb.AppendLine("## 父单独立审计轮次记录");
            foreach (TaskParentAuditRound audit in gov.ParentAuditRounds.OrderBy(r => r.RoundNumber))
            {
                string reportPart = string.IsNullOrWhiteSpace(audit.ReportPath) ? string.Empty : $" | 报告：`{audit.ReportPath}`";
                string summaryPart = string.IsNullOrWhiteSpace(audit.Summary) ? string.Empty : $" — {audit.Summary}";
                sb.AppendLine($"- 第 {audit.RoundNumber} 轮 `{audit.Verdict}` | 审查子代理：`{audit.AuditorId}` ({audit.AuditorRole}) | 发现 {audit.Findings.Count} 项{reportPart} | 时间：{audit.AuditedAtUtc:O}{summaryPart}");
            }
            sb.AppendLine();
        }

        sb.AppendLine("## 交付变更集与字节校验");
        if (gov.LatestDelivery is null)
        {
            sb.AppendLine("- 尚未记录最终交付变更集。");
        }
        else
        {
            sb.AppendLine($"- 交付引用：`{gov.LatestDelivery.DeliveredRef}` | 树/清单指纹：`{gov.LatestDelivery.TreeOrManifestHash}` | 逐字节校验：`{(gov.LatestDelivery.ByteVerified ? "通过" : "未通过")}`");
            if (!string.IsNullOrWhiteSpace(gov.LatestDelivery.VerificationNote))
            {
                sb.AppendLine($"- 校验说明：{gov.LatestDelivery.VerificationNote}");
            }
            sb.AppendLine();
            sb.AppendLine("| 文件 | 变更类型 | SHA-256 |");
            sb.AppendLine("| --- | --- | --- |");
            foreach (VcsFileEntry entry in gov.LatestDelivery.Files.Values.OrderBy(e => e.RelativePath, StringComparer.OrdinalIgnoreCase).Take(200))
            {
                sb.AppendLine($"| `{entry.RelativePath}` | {entry.ChangeKind} | `{entry.Sha256 ?? "-"}` |");
            }
        }

        if (gov.Rounds.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 轮次记录与未决项");
            foreach (TaskRoundRecord round in gov.Rounds.OrderBy(r => r.RoundNumber))
            {
                string unresolvedText = round.Unresolved.Count > 0 ? $" | 未决：{string.Join("；", round.Unresolved)}" : string.Empty;
                sb.AppendLine($"- 第 {round.RoundNumber} 轮 [{round.TriggerEvent}]：Plan v{round.PlanVersion} / Scope Rev.{round.ScopeRevision} / 越界 {round.OutOfScopeCount} / 评审 {round.ReviewVerdict}{unresolvedText}");
            }
        }

        TaskStorageFileInfo reportFile = _storageService.WriteTextDocument(taskId, reportRel, sb.ToString(), "过程与交付报告");
        TaskStorageFileInfo? skeletonFile = null;

        if (writeWalkthroughSkeleton)
        {
            string wtPath = string.IsNullOrWhiteSpace(task.WalkthroughDocPath)
                ? BoardCoreConsts.DEFAULT_WALKTHROUGH_FILE_NAME
                : task.WalkthroughDocPath;
            bool wtExists = false;
            try
            {
                (_, string existing, _, _, _) = _storageService.ReadTextDocument(taskId, wtPath);
                wtExists = !string.IsNullOrWhiteSpace(existing);
            }
            catch
            {
                wtExists = false;
            }

            if (!wtExists)
            {
                StringBuilder wt = new();
                wt.AppendLine($"# {task.Title} 改动总结（Walkthrough）");
                wt.AppendLine();
                wt.AppendLine("## 核心结论");
                wt.AppendLine("（请补充 2~4 句话说明解决的问题、核心方案与最终效果）");
                wt.AppendLine();
                wt.AppendLine("## 涉及文件与交付指纹");
                if (gov.LatestDelivery is not null && gov.LatestDelivery.Files.Count > 0)
                {
                    wt.AppendLine("| 文件 | 变更类型 | SHA-256 |");
                    wt.AppendLine("| --- | --- | --- |");
                    foreach (VcsFileEntry entry in gov.LatestDelivery.Files.Values.OrderBy(e => e.RelativePath, StringComparer.OrdinalIgnoreCase).Take(60))
                    {
                        wt.AppendLine($"| `{entry.RelativePath}` | {entry.ChangeKind} | `{entry.Sha256 ?? "-"}` |");
                    }
                }
                else
                {
                    wt.AppendLine($"- 变更文件：{string.Join("、", task.ChangedFiles.Select(f => $"`{f}`"))}");
                }
                wt.AppendLine();
                wt.AppendLine("## 验证方式与实测结果");
                wt.AppendLine($"- {(string.IsNullOrWhiteSpace(testSummary) ? "（请补充构建与测试实测结果）" : testSummary)}");
                skeletonFile = _storageService.WriteTextDocument(taskId, wtPath, wt.ToString(), "Walkthrough 自动骨架");
            }
        }

        return (reportFile, skeletonFile);
    }
}
