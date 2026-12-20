using System.Diagnostics;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Server.Services;

public sealed record ParentIndependentAuditResult(
    bool Succeeded,
    int RoundNumber,
    int MaxRounds,
    Enum_ReviewVerdict Verdict,
    Enum_ReviewVerdict OriginalVerdict,
    bool ConsensusReached,
    bool AutoConvergedAtCap,
    bool EscalatedToHuman,
    string? FailureCode,
    string AuditorId,
    string? SessionId,
    int BlockingFindingsCount,
    IReadOnlyList<string> Findings,
    string Summary,
    string? ReportPath,
    string? AuditedCommitHash,
    string? AggregateFingerprint,
    string NextStepHint,
    TaskParentAuditRound? AuditRound = null);

/// <summary>
/// 托管父单独立只读审计服务：
/// 1) 聚合父单下全部非取消子单的改动文件、交付摘要与有界 VCS 中立 Unified Diff（R2+ 基于上轮审计基线/快照生成增量 Diff）；
/// 2) 服务端生成唯一 auditorId 与标准化分轮次审查 Prompt（写死 P0/P1/P2/Nit 红线并禁止将纯测试增强/长尾语法/风格洁癖标为 P1）；
/// 3) 拉起 ReadOnlyMode=true 独立只读审计会话（覆盖全 5 大 Harness），结束后严格校验工作区指纹未被篡改；
/// 4) 落盘审计报告至父单存储空间 audits/round-&lt;n&gt;.md，并经 TaskGovernanceService.RecordParentAuditRound 执行分轮次硬收敛入账。
/// </summary>
public sealed class ParentIndependentAuditService
{
    private readonly TaskBoardService _boardService;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly IVcsWorkspaceProvider _vcsProvider;
    private readonly IProcessRunner _processRunner;
    private readonly TaskGovernanceService _governanceService;
    private readonly TaskLedgerService? _ledgerService;
    private readonly ILogger<ParentIndependentAuditService> _logger;

    public ParentIndependentAuditService(
        TaskBoardService boardService,
        HarnessAdapterRegistry adapterRegistry,
        IVcsWorkspaceProvider vcsProvider,
        IProcessRunner processRunner,
        TaskGovernanceService governanceService,
        ILogger<ParentIndependentAuditService>? logger = null,
        TaskLedgerService? ledgerService = null)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _adapterRegistry = adapterRegistry ?? throw new ArgumentNullException(nameof(adapterRegistry));
        _vcsProvider = vcsProvider ?? throw new ArgumentNullException(nameof(vcsProvider));
        _processRunner = processRunner ?? throw new ArgumentNullException(nameof(processRunner));
        _governanceService = governanceService ?? throw new ArgumentNullException(nameof(governanceService));
        _logger = logger ?? NullLogger<ParentIndependentAuditService>.Instance;
        _ledgerService = ledgerService;
    }

    public async Task<ParentIndependentAuditResult> RunAuditRoundAsync(
        long parentTaskId,
        CancellationToken cancellationToken = default)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(parentTaskId)
            ?? throw new KeyNotFoundException($"找不到父工单 #{parentTaskId}。");
        TaskItem parent = detail.Task;

        List<TaskItem> effectiveSubtasks = detail.Subtasks
            .Where(s => s.Status != Enum_TaskStatus.Cancelled)
            .OrderBy(s => s.Id)
            .ToList();
        if (effectiveSubtasks.Count == 0)
        {
            throw new InvalidOperationException($"工单 #{parentTaskId} 下不存在有效子单，无需执行父单独立审计。");
        }

        TaskGovernanceDetail govDetail = _governanceService.GetGovernanceDetail(parentTaskId);
        IReadOnlyList<TaskParentAuditRound> existingRounds = govDetail.ParentAuditRounds;
        int nextRound = (existingRounds.Count > 0 ? existingRounds.Max(r => r.RoundNumber) : 0) + 1;
        int maxRounds = Math.Max(1, _boardService.Config.MaxParentAuditRounds);

        if (nextRound > maxRounds)
        {
            throw new GovernanceGateException(
                "PARENT_AUDIT_ROUND_CAP_EXCEEDED",
                parentTaskId,
                $"父工单 #{parentTaskId} 已达到独立审计轮次上限（MaxParentAuditRounds={maxRounds}），物理禁止进入第 {nextRound} 轮无限循环；请由人工介入裁决或处理未解 [P0] 阻塞项。",
                suggestedActions: ["由人工裁决当前未解 [P0] 阻塞项或评估放行"]);
        }

        TaskParentAuditRound? previousRound = existingRounds
            .OrderByDescending(r => r.RoundNumber)
            .FirstOrDefault();

        string auditorId = $"managed-parent-audit-r{nextRound}-{Guid.NewGuid().ToString("N")[..8]}";
        IndependentDiffReviewConfig reviewCfg = _boardService.Config.IndependentDiffReview;

        // 1) 解析审查适配器与模型（覆盖全 5 大 Harness）
        (string targetAdapterName, string resolvedModel) = ResolveAuditorAdapterAndModel(parent, nextRound, reviewCfg);
        IHarnessAdapter adapter;
        try
        {
            adapter = _adapterRegistry.Resolve(targetAdapterName);
        }
        catch (Exception ex)
        {
            string unavailableMsg = $"托管父单独立审计适配器 '{targetAdapterName}' 解析失败：{ex.Message}";
            return BuildFailureResult(
                nextRound,
                maxRounds,
                "PARENT_AUDIT_ADAPTER_UNAVAILABLE",
                auditorId,
                sessionId: null,
                unavailableMsg,
                $"可降级为手工派遣全新独立子代理审查后调用 board_manage_governance(action=\"record_parent_audit\", taskId={parentTaskId}, auditorId=\"<唯一ID>\", verdict=...)。");
        }

        if (!adapter.IsAvailable)
        {
            string unavailableMsg = $"托管父单独立审计适配器 '{targetAdapterName}' 当前不可用。";
            return BuildFailureResult(
                nextRound,
                maxRounds,
                "PARENT_AUDIT_ADAPTER_UNAVAILABLE",
                auditorId,
                sessionId: null,
                unavailableMsg,
                $"适配器 '{targetAdapterName}' 当前不可用；可降级为手工派遣全新独立子代理审查后调用 board_manage_governance(action=\"record_parent_audit\", taskId={parentTaskId}, auditorId=\"<唯一ID>\", verdict=...)。");
        }

        // 2) 采集审前工作区指纹/状态（Git 隔离工作区先按配置自动暂存提交范围内改动，确保 ..HEAD Diff 与指纹一致）
        bool hasParentWorktree = !string.IsNullOrWhiteSpace(parent.WorktreePath) && Directory.Exists(parent.WorktreePath);
        if (hasParentWorktree &&
            _vcsProvider.Capabilities.SupportsLocalCommit &&
            _boardService.Config.AutoStageInScopeChangesOnVerifyOrSubmit &&
            _vcsProvider.Capabilities.SupportsAutoStageCommit)
        {
            IReadOnlyList<string> approvedExcludedExemptions = _governanceService.GetEvidenceBackedTestRepairApprovedPaths(parent.Id);
            string autoCommitSummary = $"chore(task-#{parent.Id}): auto-commit before parent audit round {nextRound}";
            VcsPrepareCandidateResult prepResult = _vcsProvider is GitVcsWorkspaceProvider gitVcs && approvedExcludedExemptions.Count > 0
                ? await gitVcs.PrepareCandidateAsync(
                    parent,
                    autoCommitSummary,
                    parent.AllowedScopes,
                    parent.ExcludedScopes,
                    approvedExcludedExemptions,
                    cancellationToken).ConfigureAwait(false)
                : await _vcsProvider.PrepareCandidateAsync(
                    parent,
                    autoCommitSummary,
                    parent.AllowedScopes,
                    parent.ExcludedScopes,
                    cancellationToken).ConfigureAwait(false);
            if (prepResult.AutoCommitted && !string.IsNullOrWhiteSpace(prepResult.Notice))
            {
                _boardService.AppendTaskNotice(parent.Id, prepResult.Notice);
            }
        }

        VcsCandidateSnapshot? preWorktree = hasParentWorktree
            ? await _vcsProvider.CaptureCandidateAsync(parent, cancellationToken).ConfigureAwait(false)
            : null;
        if (hasParentWorktree &&
            _vcsProvider.Capabilities.SupportsLocalCommit &&
            preWorktree is not null &&
            !preWorktree.IsClean)
        {
            string dirtyPreview = preWorktree.DirtyFiles.Count > 0
                ? string.Join("、", preWorktree.DirtyFiles.Take(8))
                : "未提交改动";
            return BuildFailureResult(
                nextRound,
                maxRounds,
                "PARENT_AUDIT_DIRTY_WORKTREE",
                auditorId,
                sessionId: null,
                $"父工单 #{parentTaskId} 的隔离工作区存在未提交改动（{dirtyPreview}），无法基于 HEAD 生成准确的增量审计 Diff。",
                $"请先在父工单隔离工作区提交改动（或启用 AutoStageInScopeChangesOnVerifyOrSubmit）后再重新调用 board_manage_governance(action=\"run_parent_audit\", taskId={parentTaskId})。");
        }

        string? preParentCandidateFp = string.IsNullOrWhiteSpace(preWorktree?.Fingerprint) ? null : preWorktree.Fingerprint;
        string preMainWorkspaceHash = hasParentWorktree
            ? string.Empty
            : await CaptureMainWorkspaceTamperGuardAsync(effectiveSubtasks, cancellationToken).ConfigureAwait(false);

        // 3) 聚合全部非取消子单改动文件与有界 VCS 中立 Unified Diff（R2+ 仅增量 Diff）
        string storageDir = _boardService.Storage.GetTaskStorageDir(parent.Id, createIfMissing: true);
        string auditsDir = Path.Combine(storageDir, "audits");
        Directory.CreateDirectory(auditsDir);

        int maxDiffBytes = Math.Max(4096, reviewCfg.MaxDiffBytes);
        (List<string> aggregatedFiles, string boundedDiff, Dictionary<string, string?> currentNonGitTextSnapshot) =
            await BuildAggregatedAuditDiffAsync(
                parent,
                effectiveSubtasks,
                preWorktree,
                previousRound,
                auditsDir,
                maxDiffBytes,
                cancellationToken).ConfigureAwait(false);

        // 4) 组装标准化分轮次只读审计 Prompt 与 JSON 裁决文件目标
        string verdictFilePath = Path.Combine(auditsDir, $"round-{nextRound}-verdict-{Guid.NewGuid().ToString("N")[..6]}.json");
        string prompt = BuildParentAuditPrompt(
            parent,
            effectiveSubtasks,
            aggregatedFiles,
            boundedDiff,
            nextRound,
            maxRounds,
            previousRound,
            verdictFilePath,
            _vcsProvider.Capabilities);

        // 5) 拉起 ReadOnlyMode=true 独立只读审计会话
        AdapterLaunchResult? launched = null;
        AdapterSessionStatus? lastStatus = null;
        bool timedOut = false;
        Stopwatch auditStopwatch = Stopwatch.StartNew();

        try
        {
            launched = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
            {
                Task = parent,
                SessionTitle = $"[#{parent.Id}][ParentAudit-R{nextRound}]",
                Prompt = prompt,
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                RepositoryRoot = _boardService.Config.RepositoryRoot,
                WorktreePath = hasParentWorktree ? parent.WorktreePath! : _boardService.Config.RepositoryRoot,
                ModelOverride = string.IsNullOrWhiteSpace(resolvedModel) ? null : resolvedModel,
                ReadOnlyMode = true,
                PromptTempDirectory = storageDir,
                RepositoryId = _boardService.Config.RepositoryId,
                ToolProfile = AdapterConsts.TOOL_PROFILE_WORKER,
                Tags = [AdapterConsts.TAG_AGENT_BOARD, $"task-{parent.Id}", $"parent-audit-r{nextRound}"]
            }, cancellationToken).ConfigureAwait(false);

            int timeoutSec = Math.Max(1, reviewCfg.TimeoutSeconds);
            int pollMs = Math.Clamp(reviewCfg.PollIntervalMs, 20, 5000);
            DateTimeOffset deadline = DateTimeOffset.UtcNow.AddSeconds(timeoutSec);

            while (DateTimeOffset.UtcNow < deadline)
            {
                cancellationToken.ThrowIfCancellationRequested();

                bool hasVerdictFile = File.Exists(verdictFilePath) &&
                    TryLoadVerdictFromFileOrSummary(verdictFilePath, null, out _);

                lastStatus = await adapter.GetSessionStatusAsync(launched.SessionId, cancellationToken).ConfigureAwait(false);
                if (IsTerminalRunState(lastStatus.RunState) || hasVerdictFile)
                {
                    if (hasVerdictFile && !IsTerminalRunState(lastStatus.RunState))
                    {
                        await Task.Delay(Math.Min(50, pollMs), cancellationToken).ConfigureAwait(false);
                        lastStatus = await adapter.GetSessionStatusAsync(launched.SessionId, cancellationToken).ConfigureAwait(false);
                    }
                    break;
                }

                await Task.Delay(pollMs, cancellationToken).ConfigureAwait(false);
            }

            bool hasFinishedOutcome =
                (File.Exists(verdictFilePath) && TryLoadVerdictFromFileOrSummary(verdictFilePath, null, out _)) ||
                TryLoadVerdictFromFileOrSummary(verdictFilePath, lastStatus?.Summary, out _);

            if (!IsTerminalRunState(lastStatus?.RunState))
            {
                if (DateTimeOffset.UtcNow >= deadline && !hasFinishedOutcome)
                {
                    timedOut = true;
                }

                try
                {
                    await adapter.CancelSessionAsync(launched.SessionId, CancellationToken.None).ConfigureAwait(false);
                }
                catch
                {
                    // 忽略中止临时审查会话时的异常。
                }
            }
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            if (launched is not null && !string.IsNullOrWhiteSpace(launched.SessionId))
            {
                try
                {
                    await adapter.CancelSessionAsync(launched.SessionId, CancellationToken.None).ConfigureAwait(false);
                }
                catch
                {
                    // 忽略取消清理异常。
                }
            }
            throw;
        }
        finally
        {
            auditStopwatch.Stop();
            if (launched is not null && !string.IsNullOrWhiteSpace(launched.SessionId) && !cancellationToken.IsCancellationRequested)
            {
                await SessionUsageLedgerCollector.TryCollectAndRecordAsync(
                    _ledgerService,
                    adapter,
                    _logger,
                    parent.Id,
                    launched.SessionId,
                    string.IsNullOrWhiteSpace(resolvedModel) ? parent.Model : resolvedModel,
                    "parent_independent_audit",
                    auditStopwatch.ElapsedMilliseconds,
                    CancellationToken.None).ConfigureAwait(false);

                try
                {
                    await adapter.ArchiveSessionAsync(launched.SessionId, archived: true, CancellationToken.None).ConfigureAwait(false);
                }
                catch
                {
                    // 忽略临时审计会话归档失败。
                }
            }
        }

        // 6) 强制校验只读审计期间工作区未发生篡改
        string? tamperMessage = await VerifyWorkspaceUntamperedAsync(
            parent,
            effectiveSubtasks,
            hasParentWorktree,
            preWorktree,
            preParentCandidateFp,
            preMainWorkspaceHash).ConfigureAwait(false);
        if (!string.IsNullOrWhiteSpace(tamperMessage))
        {
            return BuildFailureResult(
                nextRound,
                maxRounds,
                "READ_ONLY_AUDIT_MUTATED_WORKSPACE",
                auditorId,
                launched?.SessionId,
                tamperMessage,
                "只读审计会话疑似改动了工作区，已拒绝入账；请检查并清理工作区未授权改动后重跑审计。");
        }

        // 7) 解析结构化 JSON 裁决
        if (!TryLoadVerdictFromFileOrSummary(verdictFilePath, lastStatus?.Summary, out ParsedAuditVerdict parsed))
        {
            string failReason = timedOut
                ? $"托管父单独立审计会话在 {Math.Max(1, reviewCfg.TimeoutSeconds)} 秒内未输出 JSON 裁决。"
                : "托管父单独立审计会话结束但未生成有效 Passed/NeedsChanges/Blocked JSON 裁决。";
            return BuildFailureResult(
                nextRound,
                maxRounds,
                timedOut ? "PARENT_AUDIT_TIMEOUT" : "PARENT_AUDIT_NO_VERDICT",
                auditorId,
                launched?.SessionId,
                failReason,
                $"可重试 board_manage_governance(action=\"run_parent_audit\", taskId={parentTaskId})，或降级为手工派遣子代理后调用 record_parent_audit。");
        }

        // 8) 确定本轮审计基线/提交标识并保存非 Git 增量快照（供下一轮 R2+ 增量 Diff 对比）
        string? auditedCommitHash = await ResolveAuditedBaselineIdentifierAsync(
            parent,
            effectiveSubtasks,
            preWorktree,
            nextRound,
            cancellationToken).ConfigureAwait(false);

        if (!_vcsProvider.Capabilities.SupportsLocalCommit && currentNonGitTextSnapshot.Count > 0)
        {
            TryPersistNonGitRoundSnapshot(auditsDir, nextRound, currentNonGitTextSnapshot);
        }

        // 9) 组装审计报告并经 TaskGovernanceService.RecordParentAuditRound 执行分轮次硬收敛入账
        string reportRelativePath = $"audits/round-{nextRound}.md";
        string reportMarkdown = BuildAuditReportMarkdown(
            parent,
            nextRound,
            maxRounds,
            auditorId,
            launched?.SessionId,
            auditedCommitHash,
            aggregatedFiles,
            parsed);

        TaskParentAuditRound recordedRound = _governanceService.RecordParentAuditRound(
            parent,
            detail.Subtasks,
            parsed.Verdict,
            auditorId,
            auditorRole: "independent_subagent",
            parentCandidateFingerprint: preParentCandidateFp,
            summary: parsed.Summary,
            findings: parsed.Findings,
            reportPath: reportRelativePath,
            reportContent: reportMarkdown,
            auditedCommitHash: auditedCommitHash);

        bool autoConvergedAtCap = nextRound >= maxRounds &&
            parsed.Verdict == Enum_ReviewVerdict.NeedsChanges &&
            recordedRound.Verdict == Enum_ReviewVerdict.Passed;
        bool escalatedToHuman = recordedRound.Verdict == Enum_ReviewVerdict.Blocked;

        string nextStepHint = BuildNextStepHint(
            parent.Id,
            recordedRound,
            maxRounds,
            autoConvergedAtCap,
            escalatedToHuman,
            _vcsProvider.Capabilities);

        return new ParentIndependentAuditResult(
            Succeeded: true,
            RoundNumber: recordedRound.RoundNumber,
            MaxRounds: maxRounds,
            Verdict: recordedRound.Verdict,
            OriginalVerdict: parsed.Verdict,
            ConsensusReached: recordedRound.Verdict == Enum_ReviewVerdict.Passed,
            AutoConvergedAtCap: autoConvergedAtCap,
            EscalatedToHuman: escalatedToHuman,
            FailureCode: null,
            AuditorId: recordedRound.AuditorId,
            SessionId: launched?.SessionId,
            BlockingFindingsCount: recordedRound.BlockingFindingsCount,
            Findings: recordedRound.Findings,
            Summary: recordedRound.Summary ?? parsed.Summary,
            ReportPath: recordedRound.ReportPath,
            AuditedCommitHash: recordedRound.AuditedCommitHash,
            AggregateFingerprint: recordedRound.AggregateFingerprint,
            NextStepHint: nextStepHint,
            AuditRound: recordedRound);
    }

    internal static string BuildParentAuditPrompt(
        TaskItem parent,
        IReadOnlyList<TaskItem> effectiveSubtasks,
        IReadOnlyList<string> aggregatedFiles,
        string boundedDiff,
        int roundNumber,
        int maxRounds,
        TaskParentAuditRound? previousRound,
        string verdictFilePath,
        VcsCapabilities vcs)
    {
        bool isCapRound = roundNumber >= maxRounds;
        StringBuilder sb = new();
        sb.AppendLine($"你是独立代码审计专家，请对父工单 **#{parent.Id}：{parent.Title}** 执行第 **{roundNumber} / {maxRounds}** 轮只读独立审计。");
        sb.AppendLine("- **只读硬约束**：严禁修改、新建或删除工作区内的任何源码、测试或配置文件；严禁执行提交、变基、合并或推送命令。");
        sb.AppendLine($"- **当前 VCS 模式**：`{vcs.VcsKind}`（{(vcs.SupportsLocalCommit ? "Git" : "非 Git 模式，严禁假设存在 git 仓库或执行 git diff")}）");
        sb.AppendLine();

        sb.AppendLine("## 严重度分级客观红线（必须严格遵守）");
        sb.AppendLine("- **`[P0]`（严重阻塞，任意轮次均阻塞）**：程序崩溃、数据损坏/丢失、安全/权限/沙箱绕过、死锁/资源泄漏、核心功能回归。");
        sb.AppendLine("- **`[P1]`（重要阻塞，仅 R1/R2 阻塞）**：明确的功能缺陷、接口契约/跨子单集成断裂、越界逻辑错误、既有测试回归。");
        sb.AppendLine("- **`[P2]`（非阻塞建议）**：可维护性改进、非关键防御性边界加固、轻微技术债清理建议。");
        sb.AppendLine("- **`[Nit]`（非阻塞微调）**：命名/注释/格式/单测健壮性锦上添花。");
        sb.AppendLine("- **明确禁令**：**严禁将“纯测试增强 / 极罕见语言语法长尾 / 代码风格洁癖”标为 `[P1]` 阻塞项**；此类建议只能标为 `[P2]` 或 `[Nit]`，且不得导致返回 `NeedsChanges`。");
        sb.AppendLine();

        sb.AppendLine($"## 本轮审查范围与收敛要求（Round {roundNumber} / {maxRounds}）");
        if (roundNumber == 1)
        {
            sb.AppendLine("- **R1 全量审计**：全面核查跨子单集成正确性、既有测试回归、技术债（重复逻辑/死代码/临时补丁/弱化断言）与不干净的程序边界。仅当存在 `[P0]` 或 `[P1]` 阻塞项时返回 `NeedsChanges`；若仅有 `[P2]`/`[Nit]` 请直接返回 `Passed` 并将建议写入 `findings`。");
        }
        else if (!isCapRound)
        {
            sb.AppendLine($"- **R{roundNumber} 增量复审**：**仅核查上一轮遗留阻塞项是否闭环 + 修复补丁引入的新 `[P0]`/`[P1]` 回归**，严禁发散提出与本轮修复无关的无关新需求或风格吹毛求疵。");
        }
        else
        {
            sb.AppendLine($"- **R{roundNumber} 终审上限轮（硬收敛收口）**：**仅允许真 `[P0]`（崩溃/数据损坏/安全绕过/死锁/功能回归）阻塞**。任何非 `[P0]` 的边界硬化、单测健壮性微调或风格债请统一标为 `[Nit]`（记入 follow-up）并返回 `Passed` 放行；仅当确认存在未解真 `[P0]` 时返回 `Blocked` 升级人工拍板。");
        }

        if (previousRound is not null)
        {
            sb.AppendLine();
            sb.AppendLine($"## 上一轮审计遗留上下文（第 {previousRound.RoundNumber} 轮：{previousRound.Verdict}，阻塞项：{previousRound.BlockingFindingsCount}）");
            if (!string.IsNullOrWhiteSpace(previousRound.Summary))
            {
                sb.AppendLine($"- 上轮摘要：{previousRound.Summary}");
            }
            if (previousRound.Findings.Count > 0)
            {
                foreach (string finding in previousRound.Findings.Take(12))
                {
                    sb.AppendLine($"- {finding}");
                }
            }
        }

        sb.AppendLine();
        sb.AppendLine($"## 父单目标与子单交付汇总（共 {effectiveSubtasks.Count} 个有效子单）");
        if (!string.IsNullOrWhiteSpace(parent.Description))
        {
            string desc = parent.Description.Trim();
            sb.AppendLine($"- 父单目标：{(desc.Length > 600 ? desc[..600] + "…" : desc)}");
        }
        foreach (TaskItem sub in effectiveSubtasks)
        {
            string commitInfo = !string.IsNullOrWhiteSpace(sub.MergedCommitHash)
                ? sub.MergedCommitHash[..Math.Min(12, sub.MergedCommitHash.Length)]
                : (!string.IsNullOrWhiteSpace(sub.DeliveredBranchHash)
                    ? sub.DeliveredBranchHash[..Math.Min(12, sub.DeliveredBranchHash.Length)]
                    : "无哈希");
            string subSummary = string.IsNullOrWhiteSpace(sub.CompletionSummary) ? "已完成" : sub.CompletionSummary.Trim();
            if (subSummary.Length > 260)
            {
                subSummary = subSummary[..260] + "…";
            }
            sb.AppendLine($"- 子单 #{sub.Id}《{sub.Title}》[{sub.Status}][{commitInfo}]：{subSummary}");
        }

        sb.AppendLine();
        sb.AppendLine($"## 聚合改动文件清单（共 {aggregatedFiles.Count} 个）");
        foreach (string path in aggregatedFiles.Take(60))
        {
            sb.AppendLine($"- `{path}`");
        }
        if (aggregatedFiles.Count > 60)
        {
            sb.AppendLine($"- … 等共 {aggregatedFiles.Count} 个文件");
        }

        if (!string.IsNullOrWhiteSpace(boundedDiff))
        {
            sb.AppendLine();
            sb.AppendLine(roundNumber > 1 ? "## 本轮增量 Unified Diff（有界截断）" : "## 聚合 Unified Diff（有界截断）");
            sb.AppendLine("```diff");
            sb.AppendLine(boundedDiff.TrimEnd());
            sb.AppendLine("```");
        }

        string verdictRelativePath = $"audits/{Path.GetFileName(verdictFilePath)}";
        sb.AppendLine();
        sb.AppendLine("## 输出严格 JSON 裁决");
        sb.AppendLine($"请通过以下任一只读安全通道输出严格 JSON 裁决（严禁修改代码仓库文件，不要调用审批/合入/治理写入工具；如父单 `[收尾]` 后续需要改代码跑全量测试，应提示父单走 `board_run_tests` 托管队列而非终端裸跑）：");
        sb.AppendLine($"1. 直接写入工单存储路径 `{verdictFilePath}`；");
        sb.AppendLine($"2. 若当前处于只读文件沙箱（如 Paseo `--mode plan` / Claude Code `--permission-mode plan` / Codex `-s read-only`），调用 `board_manage_attachments(action=\"write_text\", taskId={parent.Id}, relativePath=\"{verdictRelativePath}\", content=\"<下方JSON>\")` 写入工单独立存储区（不触碰代码仓）；");
        sb.AppendLine("3. 或直接在最终回复正文输出下方严格 JSON 代码块（CLI 会话退出后将自动从输出中解析）。");
        sb.AppendLine("```json");
        sb.AppendLine("""{"verdict": "Passed" | "NeedsChanges" | "Blocked", "summary": "一句话总结本轮审查结论", "findings": ["[P1] 文件路径:行号 具体缺陷说明", "[Nit] 可选改进建议"]}""");
        sb.AppendLine("```");
        return sb.ToString();
    }

    private (string AdapterName, string Model) ResolveAuditorAdapterAndModel(
        TaskItem parent,
        int roundNumber,
        IndependentDiffReviewConfig reviewCfg)
    {
        BoardProjectConfig cfg = _boardService.Config;
        string requestedAdapter = !string.IsNullOrWhiteSpace(reviewCfg.AdapterName)
            ? reviewCfg.AdapterName.Trim()
            : TaskBoardService.ResolveCurrentSessionAdapter(parent);

        string targetModel;
        if (roundNumber >= 2 && cfg.UserModelTiers.Pro is { IsConfigured: true })
        {
            targetModel = UserConfigConsts.MODEL_TIER_PRO;
        }
        else if (!string.IsNullOrWhiteSpace(reviewCfg.Model))
        {
            targetModel = reviewCfg.Model.Trim();
        }
        else
        {
            targetModel = string.IsNullOrWhiteSpace(parent.Model) ? cfg.DefaultModel : parent.Model.Trim();
        }

        if (UserModelTiersConfig.TryNormalizeTierKey(targetModel, out _))
        {
            string safeDefaultModel = UserModelTiersConfig.TryNormalizeTierKey(cfg.DefaultModel, out _)
                ? string.Empty
                : cfg.DefaultModel;
            (string resolvedAdapter, string resolvedModel) = cfg.UserModelTiers.ResolveAdapterAndModel(
                requestedAdapter: requestedAdapter,
                requestedModel: targetModel,
                inheritedTagModel: null,
                defaultAdapter: cfg.DefaultAdapter,
                defaultModel: safeDefaultModel,
                unconfiguredTierFallback: (adapterName, tierKey, fallback) =>
                {
                    try
                    {
                        IHarnessAdapter resolved = _adapterRegistry.Resolve(adapterName);
                        return resolved.ResolveUnconfiguredTierFallback(tierKey, fallback);
                    }
                    catch
                    {
                        return fallback;
                    }
                });
            return (string.IsNullOrWhiteSpace(resolvedAdapter) ? requestedAdapter : resolvedAdapter, resolvedModel);
        }

        return (requestedAdapter, targetModel);
    }

    private async Task<(List<string> AggregatedFiles, string BoundedDiff, Dictionary<string, string?> NonGitSnapshot)>
        BuildAggregatedAuditDiffAsync(
            TaskItem parent,
            IReadOnlyList<TaskItem> effectiveSubtasks,
            VcsCandidateSnapshot? parentWorktreeCandidate,
            TaskParentAuditRound? previousRound,
            string auditsDir,
            int maxDiffBytes,
            CancellationToken cancellationToken)
    {
        HashSet<string> fileSet = new(StringComparer.OrdinalIgnoreCase);
        foreach (TaskItem sub in effectiveSubtasks)
        {
            foreach (string f in sub.ChangedFiles)
            {
                string norm = ScopePathMatcher.NormalizePath(f, allowTrailingSlash: false);
                if (!string.IsNullOrEmpty(norm))
                {
                    fileSet.Add(norm);
                }
            }

            TaskGovernanceDetail subGov = _governanceService.GetGovernanceDetail(sub.Id);
            if (subGov.LatestDelivery is not null)
            {
                foreach (string f in subGov.LatestDelivery.Files.Keys)
                {
                    string norm = ScopePathMatcher.NormalizePath(f, allowTrailingSlash: false);
                    if (!string.IsNullOrEmpty(norm))
                    {
                        fileSet.Add(norm);
                    }
                }
            }
        }

        if (parentWorktreeCandidate is not null)
        {
            foreach (string f in parentWorktreeCandidate.ChangedPaths)
            {
                string norm = ScopePathMatcher.NormalizePath(f, allowTrailingSlash: false);
                if (!string.IsNullOrEmpty(norm))
                {
                    fileSet.Add(norm);
                }
            }
        }

        List<string> aggregatedFiles = fileSet.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).ToList();
        Dictionary<string, string?> nonGitSnapshot = new(StringComparer.OrdinalIgnoreCase);

        if (_vcsProvider.Capabilities.SupportsLocalCommit)
        {
            string gitDiff = await BuildGitAggregatedDiffAsync(
                parent,
                effectiveSubtasks,
                previousRound,
                aggregatedFiles,
                maxDiffBytes,
                cancellationToken).ConfigureAwait(false);
            return (aggregatedFiles, gitDiff, nonGitSnapshot);
        }

        string nonGitDiff = await BuildNonGitAggregatedDiffAsync(
            parent,
            effectiveSubtasks,
            previousRound,
            aggregatedFiles,
            auditsDir,
            maxDiffBytes,
            nonGitSnapshot,
            cancellationToken).ConfigureAwait(false);
        return (aggregatedFiles, nonGitDiff, nonGitSnapshot);
    }

    private async Task<string> BuildGitAggregatedDiffAsync(
        TaskItem parent,
        IReadOnlyList<TaskItem> effectiveSubtasks,
        TaskParentAuditRound? previousRound,
        IReadOnlyList<string> aggregatedFiles,
        int maxDiffBytes,
        CancellationToken cancellationToken)
    {
        string workingDir = !string.IsNullOrWhiteSpace(parent.WorktreePath) && Directory.Exists(parent.WorktreePath)
            ? parent.WorktreePath
            : _boardService.Config.RepositoryRoot;
        TimeSpan timeout = ProcessTimeoutHelper.Resolve(_boardService.Config.GitCommandTimeoutSeconds);

        string? baseCommit = null;
        if (previousRound is not null && !string.IsNullOrWhiteSpace(previousRound.AuditedCommitHash))
        {
            baseCommit = previousRound.AuditedCommitHash.Trim();
        }
        else
        {
            baseCommit = effectiveSubtasks
                .Where(s => !string.IsNullOrWhiteSpace(s.BaselineCommitHash))
                .OrderBy(s => s.CreatedAtUtc)
                .Select(s => s.BaselineCommitHash!.Trim())
                .FirstOrDefault()
                ?? parent.BaselineCommitHash;
        }

        if (string.IsNullOrWhiteSpace(baseCommit))
        {
            return string.Empty;
        }

        List<string> args = ["-c", "core.quotepath=false", "diff", "--no-color", $"{baseCommit}..HEAD"];
        if (previousRound is null && aggregatedFiles.Count > 0 && aggregatedFiles.Count <= 80)
        {
            args.Add("--");
            args.AddRange(aggregatedFiles);
        }

        CommandExecutionResult diffRes = await _processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            args,
            workingDir,
            timeout,
            cancellationToken).ConfigureAwait(false);

        if (!diffRes.Succeeded || string.IsNullOrWhiteSpace(diffRes.StandardOutput))
        {
            return string.Empty;
        }

        string raw = diffRes.StandardOutput.TrimEnd();
        int totalBytes = Encoding.UTF8.GetByteCount(raw);
        if (totalBytes <= maxDiffBytes)
        {
            return raw;
        }

        return VcsTextDiffBuilder.TakeUtf8Prefix(raw, Math.Max(256, maxDiffBytes - 48)).TrimEnd('\r', '\n')
            + $"\n... (diff truncated from {totalBytes} bytes)";
    }

    private async Task<string> BuildNonGitAggregatedDiffAsync(
        TaskItem parent,
        IReadOnlyList<TaskItem> effectiveSubtasks,
        TaskParentAuditRound? previousRound,
        IReadOnlyList<string> aggregatedFiles,
        string auditsDir,
        int maxDiffBytes,
        Dictionary<string, string?> currentSnapshotOut,
        CancellationToken cancellationToken)
    {
        const int maxSingleFileBytes = 1024 * 1024;
        const int maxFiles = 120;

        Dictionary<string, string?>? prevSnapshot = previousRound is not null
            ? TryLoadNonGitRoundSnapshot(auditsDir, previousRound.RoundNumber)
            : null;

        string activeRoot = !string.IsNullOrWhiteSpace(parent.WorktreePath) && Directory.Exists(parent.WorktreePath)
            ? Path.GetFullPath(parent.WorktreePath)
            : Path.GetFullPath(_boardService.Config.RepositoryRoot);
        string activeRootPrefix = activeRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar) + Path.DirectorySeparatorChar;

        List<(string RelativePath, string? BaselineText, string? CandidateText, VcsFileChangeKind ChangeKind)> diffInputs = [];
        int inspected = 0;

        foreach (string relPath in aggregatedFiles)
        {
            cancellationToken.ThrowIfCancellationRequested();
            if (inspected >= maxFiles)
            {
                break;
            }
            inspected++;

            string fullPath = Path.GetFullPath(Path.Combine(activeRoot, relPath.Replace('/', Path.DirectorySeparatorChar)));
            if (!fullPath.StartsWith(activeRootPrefix, OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal))
            {
                continue;
            }

            byte[]? currentBytes = null;
            if (File.Exists(fullPath) && new FileInfo(fullPath).Length <= maxSingleFileBytes)
            {
                currentBytes = await File.ReadAllBytesAsync(fullPath, cancellationToken).ConfigureAwait(false);
            }

            if (!VcsTextDiffBuilder.TryDecodeUtf8Text(currentBytes, out string? currentText))
            {
                continue;
            }

            currentSnapshotOut[relPath] = currentText;

            string? baselineText = null;
            bool baselineKnown = false;
            if (prevSnapshot is not null)
            {
                if (prevSnapshot.TryGetValue(relPath, out string? prevText))
                {
                    baselineText = prevText;
                    baselineKnown = true;
                }
            }
            else
            {
                // R1 尝试从父单或对应子单导出基线字节；若基线工作区已释放则安全降级展示新增视图。
                TaskItem? ownerSubtask = effectiveSubtasks.FirstOrDefault(s =>
                    s.ChangedFiles.Contains(relPath, StringComparer.OrdinalIgnoreCase));
                foreach (TaskItem probeTask in ownerSubtask is not null ? new[] { parent, ownerSubtask } : new[] { parent })
                {
                    try
                    {
                        byte[]? baseBytes = await _vcsProvider
                            .ExportBaselineBytesAsync(probeTask, relPath, cancellationToken)
                            .ConfigureAwait(false);
                        if (baseBytes is not null && baseBytes.Length <= maxSingleFileBytes &&
                            VcsTextDiffBuilder.TryDecodeUtf8Text(baseBytes, out string? decodedBase))
                        {
                            baselineText = decodedBase;
                            baselineKnown = true;
                            break;
                        }
                    }
                    catch
                    {
                        // 忽略已释放子单的基线导出异常
                    }
                }
            }

            if (prevSnapshot is not null && baselineKnown && string.Equals(baselineText, currentText, StringComparison.Ordinal))
            {
                // R2+ 增量模式：与上一轮快照字节完全一致的文件跳过
                continue;
            }

            VcsFileChangeKind kind;
            if (baselineText is null && currentText is not null)
            {
                kind = VcsFileChangeKind.Added;
            }
            else if (baselineText is not null && currentText is null)
            {
                kind = VcsFileChangeKind.Deleted;
            }
            else
            {
                kind = VcsFileChangeKind.Modified;
            }

            diffInputs.Add((relPath, baselineText, currentText, kind));
        }

        if (diffInputs.Count == 0)
        {
            return string.Empty;
        }

        return VcsTextDiffBuilder.BuildBoundedUnifiedDiff(diffInputs, maxDiffBytes);
    }

    private async Task<string> CaptureMainWorkspaceTamperGuardAsync(
        IReadOnlyList<TaskItem> effectiveSubtasks,
        CancellationToken cancellationToken)
    {
        if (_vcsProvider.Capabilities.SupportsLocalCommit)
        {
            TimeSpan timeout = ProcessTimeoutHelper.Resolve(_boardService.Config.GitCommandTimeoutSeconds);
            CommandExecutionResult headRes = await _processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["rev-parse", "HEAD"],
                _boardService.Config.RepositoryRoot,
                timeout,
                cancellationToken).ConfigureAwait(false);
            CommandExecutionResult statusRes = await _processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["status", "--porcelain"],
                _boardService.Config.RepositoryRoot,
                timeout,
                cancellationToken).ConfigureAwait(false);
            string combined = $"{headRes.StandardOutput.Trim()}\n{statusRes.StandardOutput}";
            return Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(combined)));
        }

        string repoRoot = Path.GetFullPath(_boardService.Config.RepositoryRoot);
        string repoPrefix = repoRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar) + Path.DirectorySeparatorChar;
        StringBuilder sb = new();
        foreach (string relPath in effectiveSubtasks
            .SelectMany(s => s.ChangedFiles)
            .Select(f => ScopePathMatcher.NormalizePath(f, allowTrailingSlash: false))
            .Where(f => !string.IsNullOrEmpty(f))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .OrderBy(f => f, StringComparer.OrdinalIgnoreCase)
            .Take(200))
        {
            string fullPath = Path.GetFullPath(Path.Combine(repoRoot, relPath.Replace('/', Path.DirectorySeparatorChar)));
            if (!fullPath.StartsWith(repoPrefix, OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal))
            {
                continue;
            }

            if (File.Exists(fullPath))
            {
                string sha = TaskGovernanceService.ComputeFileSha256(fullPath);
                sb.Append(relPath).Append(':').Append(sha).Append('\n');
            }
            else
            {
                sb.Append(relPath).Append(":<missing>\n");
            }
        }

        return Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(sb.ToString())));
    }

    private async Task<string?> VerifyWorkspaceUntamperedAsync(
        TaskItem parent,
        IReadOnlyList<TaskItem> effectiveSubtasks,
        bool hasParentWorktree,
        VcsCandidateSnapshot? preWorktree,
        string? preParentCandidateFp,
        string preMainWorkspaceHash)
    {
        if (hasParentWorktree && !string.IsNullOrWhiteSpace(parent.WorktreePath) && Directory.Exists(parent.WorktreePath))
        {
            VcsCandidateSnapshot postWorktree = await _vcsProvider.CaptureCandidateAsync(parent, CancellationToken.None).ConfigureAwait(false);
            bool fpChanged = !string.IsNullOrWhiteSpace(preParentCandidateFp) &&
                !string.Equals(preParentCandidateFp, postWorktree.Fingerprint, StringComparison.OrdinalIgnoreCase);
            bool becameDirty = preWorktree is not null && preWorktree.IsClean && !postWorktree.IsClean;
            List<string> newDirty = preWorktree is null
                ? []
                : postWorktree.DirtyFiles
                    .Where(d => !preWorktree.DirtyFiles.Contains(d, StringComparer.OrdinalIgnoreCase))
                    .ToList();
            if (fpChanged || becameDirty || newDirty.Count > 0)
            {
                string dirtyDetail = newDirty.Count > 0 ? $"（新增脏文件：{string.Join("、", newDirty.Take(6))}）" : string.Empty;
                return $"只读父单审计期间检测到父单工作区发生未授权篡改{dirtyDetail}，已拒绝入账。";
            }

            return null;
        }

        if (!string.IsNullOrWhiteSpace(preMainWorkspaceHash))
        {
            string postMainHash = await CaptureMainWorkspaceTamperGuardAsync(effectiveSubtasks, CancellationToken.None).ConfigureAwait(false);
            if (!string.Equals(preMainWorkspaceHash, postMainHash, StringComparison.Ordinal))
            {
                return "只读父单审计期间检测到主仓库工作区文件或状态发生未授权篡改，已拒绝入账。";
            }
        }

        return null;
    }

    private async Task<string?> ResolveAuditedBaselineIdentifierAsync(
        TaskItem parent,
        IReadOnlyList<TaskItem> effectiveSubtasks,
        VcsCandidateSnapshot? preWorktree,
        int roundNumber,
        CancellationToken cancellationToken)
    {
        if (!string.IsNullOrWhiteSpace(preWorktree?.CommitOrRevision))
        {
            return preWorktree.CommitOrRevision;
        }

        string? baselineId = await _vcsProvider.GetBaselineIdAsync(refreshRemote: false, cancellationToken).ConfigureAwait(false);
        if (!string.IsNullOrWhiteSpace(baselineId))
        {
            return baselineId;
        }

        string? latestSubtaskCommit = effectiveSubtasks
            .Where(s => s.Status == Enum_TaskStatus.Done && !string.IsNullOrWhiteSpace(s.MergedCommitHash))
            .OrderBy(s => s.CompletedAtUtc ?? s.UpdatedAtUtc)
            .Select(s => s.MergedCommitHash)
            .LastOrDefault();
        return !string.IsNullOrWhiteSpace(latestSubtaskCommit)
            ? latestSubtaskCommit
            : $"audit-r{roundNumber}-{DateTimeOffset.UtcNow:yyyyMMddHHmmss}";
    }

    private static void TryPersistNonGitRoundSnapshot(
        string auditsDir,
        int roundNumber,
        Dictionary<string, string?> snapshot)
    {
        try
        {
            string path = Path.Combine(auditsDir, $"round-{roundNumber}-snapshot.json");
            string json = JsonSerializer.Serialize(snapshot);
            File.WriteAllText(path, json, Encoding.UTF8);
        }
        catch
        {
            // 忽略快照落盘异常，不影响审计入账。
        }
    }

    private static Dictionary<string, string?>? TryLoadNonGitRoundSnapshot(string auditsDir, int roundNumber)
    {
        try
        {
            string path = Path.Combine(auditsDir, $"round-{roundNumber}-snapshot.json");
            if (!File.Exists(path))
            {
                return null;
            }

            string json = File.ReadAllText(path, Encoding.UTF8);
            return JsonSerializer.Deserialize<Dictionary<string, string?>>(json);
        }
        catch
        {
            return null;
        }
    }

    private static string BuildAuditReportMarkdown(
        TaskItem parent,
        int roundNumber,
        int maxRounds,
        string auditorId,
        string? sessionId,
        string? auditedCommitHash,
        IReadOnlyList<string> aggregatedFiles,
        ParsedAuditVerdict parsed)
    {
        StringBuilder sb = new();
        sb.AppendLine($"# 父单 #{parent.Id}《{parent.Title}》第 {roundNumber}/{maxRounds} 轮独立审计报告");
        sb.AppendLine();
        sb.AppendLine($"- 审计标识：`{auditorId}`");
        if (!string.IsNullOrWhiteSpace(sessionId))
        {
            sb.AppendLine($"- 只读审计会话：`{sessionId}`");
        }
        if (!string.IsNullOrWhiteSpace(auditedCommitHash))
        {
            sb.AppendLine($"- 审计基线：`{auditedCommitHash}`");
        }
        sb.AppendLine($"- 审查原始结论：`{parsed.Verdict}`");
        sb.AppendLine($"- 涉及文件数：{aggregatedFiles.Count}");
        if (!string.IsNullOrWhiteSpace(parsed.Summary))
        {
            sb.AppendLine($"- 摘要：{parsed.Summary}");
        }
        sb.AppendLine();

        if (parsed.Findings.Count > 0)
        {
            sb.AppendLine("## 发现项清单");
            foreach (string finding in parsed.Findings)
            {
                sb.AppendLine($"- {finding}");
            }
            sb.AppendLine();
        }

        if (aggregatedFiles.Count > 0)
        {
            sb.AppendLine("## 审查文件清单");
            foreach (string file in aggregatedFiles.Take(60))
            {
                sb.AppendLine($"- `{file}`");
            }
            if (aggregatedFiles.Count > 60)
            {
                sb.AppendLine($"- … 等共 {aggregatedFiles.Count} 个文件");
            }
        }

        return sb.ToString();
    }

    internal static string BuildNextStepHint(
        long parentTaskId,
        TaskParentAuditRound round,
        int maxRounds,
        bool autoConvergedAtCap,
        bool escalatedToHuman,
        VcsCapabilities vcs)
    {
        if (round.Verdict == Enum_ReviewVerdict.Passed)
        {
            return autoConvergedAtCap
                ? $"第 {round.RoundNumber}/{maxRounds} 轮独立审计已达上限且无真 [P0]，非 [P0] 建议已降级为 [Nit] 记入审计报告（{round.ReportPath}）并自动放行 Passed。现在可收尾关闭父单（board_complete_task 或 board_submit_for_merge）。"
                : $"第 {round.RoundNumber}/{maxRounds} 轮独立审计已达成共识 Passed（报告：{round.ReportPath}）。现在可进行父单收尾（按需编写 Walkthrough 后调用 board_complete_task 或 board_submit_for_merge 关闭父单）。";
        }

        if (escalatedToHuman || round.Verdict == Enum_ReviewVerdict.Blocked)
        {
            return round.RoundNumber >= maxRounds
                ? $"第 {round.RoundNumber}/{maxRounds} 轮独立审计已达上限且存在未解真 [P0] 阻塞项（{round.BlockingFindingsCount} 项），已自动暂停（Failed）并升级人工拍板，物理禁止进入第 {round.RoundNumber + 1} 轮无限循环。"
                : $"第 {round.RoundNumber}/{maxRounds} 轮独立审计被标为 Blocked（{round.BlockingFindingsCount} 项），已自动暂停（Failed）并升级人工拍板。";
        }

        string diffHint = vcs.SupportsLocalCommit && !string.IsNullOrWhiteSpace(round.AuditedCommitHash)
            ? $"git diff {round.AuditedCommitHash[..Math.Min(12, round.AuditedCommitHash.Length)]}..HEAD"
            : $"相对上轮基线（{(string.IsNullOrWhiteSpace(round.AuditedCommitHash) ? "上轮快照" : round.AuditedCommitHash[..Math.Min(12, round.AuditedCommitHash.Length)])}）的增量改动（非 Git 模式无需 git 命令）";
        return $"第 {round.RoundNumber}/{maxRounds} 轮独立审计未通过（{round.Verdict}，阻塞项={round.BlockingFindingsCount}，报告：{round.ReportPath}）。请由父单修复阻塞项（在 `[收尾]` 修改代码跑全量测试须走 `board_run_tests` 托管队列而非终端裸跑），修复后再调 `board_manage_governance(action=\"run_parent_audit\", taskId={parentTaskId})` 自动针对增量改动（{diffHint}）复审。";
    }

    private static ParentIndependentAuditResult BuildFailureResult(
        int roundNumber,
        int maxRounds,
        string failureCode,
        string auditorId,
        string? sessionId,
        string summary,
        string nextStepHint)
    {
        return new ParentIndependentAuditResult(
            Succeeded: false,
            RoundNumber: roundNumber,
            MaxRounds: maxRounds,
            Verdict: Enum_ReviewVerdict.None,
            OriginalVerdict: Enum_ReviewVerdict.None,
            ConsensusReached: false,
            AutoConvergedAtCap: false,
            EscalatedToHuman: false,
            FailureCode: failureCode,
            AuditorId: auditorId,
            SessionId: sessionId,
            BlockingFindingsCount: 0,
            Findings: [summary],
            Summary: summary,
            ReportPath: null,
            AuditedCommitHash: null,
            AggregateFingerprint: null,
            NextStepHint: nextStepHint,
            AuditRound: null);
    }

    private static bool IsTerminalRunState(Enum_SessionRunState? runState) =>
        runState is Enum_SessionRunState.Idle or Enum_SessionRunState.Exited or Enum_SessionRunState.NotFound;

    private sealed record ParsedAuditVerdict(Enum_ReviewVerdict Verdict, string Summary, IReadOnlyList<string> Findings);

    private static bool TryLoadVerdictFromFileOrSummary(
        string verdictFilePath,
        string? statusSummary,
        out ParsedAuditVerdict result)
    {
        if (File.Exists(verdictFilePath))
        {
            try
            {
                string raw = File.ReadAllText(verdictFilePath, Encoding.UTF8);
                if (TryParseJsonVerdict(raw, out result))
                {
                    return true;
                }
            }
            catch
            {
                // 回退检查摘要文本。
            }
        }

        if (!string.IsNullOrWhiteSpace(statusSummary) && TryParseJsonVerdict(statusSummary, out result))
        {
            return true;
        }

        result = new ParsedAuditVerdict(Enum_ReviewVerdict.None, string.Empty, []);
        return false;
    }

    private const int MAX_VERDICT_PARSE_DEPTH = 6;

    private static bool TryParseJsonVerdict(string rawText, out ParsedAuditVerdict result)
        => TryParseJsonVerdictCore(rawText, depth: 0, out result);

    private static bool TryParseJsonVerdictCore(string rawText, int depth, out ParsedAuditVerdict result)
    {
        result = new ParsedAuditVerdict(Enum_ReviewVerdict.None, string.Empty, []);
        if (depth > MAX_VERDICT_PARSE_DEPTH || string.IsNullOrWhiteSpace(rawText))
        {
            return false;
        }

        string trimmed = rawText.Trim();

        // 1) 优先尝试整段作为单个 JSON 对象（支持直接裁决对象或单行 CLI 事件信封）
        if (trimmed.StartsWith('{') && trimmed.EndsWith('}') &&
            TryParseVerdictJsonDocument(trimmed, depth, out result))
        {
            return true;
        }

        // 2) 反向扫描 Markdown 代码块（```json ... ``` 或 ``` ... ```），避免正文前后花括号干扰
        if (TryExtractFromFencedBlocksReverse(trimmed, depth, out result))
        {
            return true;
        }

        // 3) 反向扫描 JSONL 事件流（兼容 Codex `exec --json` / Claude `stream-json` 等多行 JSON 信封）
        if (trimmed.IndexOf('\n') >= 0)
        {
            string[] lines = trimmed.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries);
            for (int i = lines.Length - 1; i >= 0; i--)
            {
                string line = lines[i].Trim();
                if (line.Length >= 2 && line[0] == '{' && line[^1] == '}' &&
                    TryParseVerdictJsonDocument(line, depth, out result))
                {
                    return true;
                }
            }
        }

        // 4) 兜底截取首尾花括号区间
        int firstBrace = trimmed.IndexOf('{');
        int lastBrace = trimmed.LastIndexOf('}');
        if (firstBrace >= 0 && lastBrace > firstBrace)
        {
            string jsonSlice = trimmed[firstBrace..(lastBrace + 1)];
            if (TryParseVerdictJsonDocument(jsonSlice, depth, out result))
            {
                return true;
            }
        }

        return false;
    }

    private static bool TryExtractFromFencedBlocksReverse(string text, int depth, out ParsedAuditVerdict result)
    {
        result = new ParsedAuditVerdict(Enum_ReviewVerdict.None, string.Empty, []);
        List<(int Start, int End)> fences = [];
        int searchPos = 0;
        while (searchPos < text.Length)
        {
            int openIdx = text.IndexOf("```", searchPos, StringComparison.Ordinal);
            if (openIdx < 0)
            {
                break;
            }

            int contentStart = text.IndexOf('\n', openIdx + 3);
            if (contentStart < 0)
            {
                break;
            }
            contentStart++;

            int closeIdx = text.IndexOf("```", contentStart, StringComparison.Ordinal);
            if (closeIdx < 0)
            {
                break;
            }

            fences.Add((contentStart, closeIdx));
            searchPos = closeIdx + 3;
        }

        for (int i = fences.Count - 1; i >= 0; i--)
        {
            string block = text[fences[i].Start..fences[i].End].Trim();
            if (!string.IsNullOrWhiteSpace(block) && TryParseJsonVerdictCore(block, depth + 1, out result))
            {
                return true;
            }
        }

        return false;
    }

    private static bool TryParseVerdictJsonDocument(string jsonText, int depth, out ParsedAuditVerdict result)
    {
        result = new ParsedAuditVerdict(Enum_ReviewVerdict.None, string.Empty, []);
        try
        {
            using JsonDocument doc = JsonDocument.Parse(jsonText);
            return TryExtractVerdictFromElement(doc.RootElement, depth, out result);
        }
        catch
        {
            return false;
        }
    }

    private static bool TryExtractVerdictFromElement(JsonElement element, int depth, out ParsedAuditVerdict result)
    {
        result = new ParsedAuditVerdict(Enum_ReviewVerdict.None, string.Empty, []);
        if (depth > MAX_VERDICT_PARSE_DEPTH)
        {
            return false;
        }

        if (element.ValueKind == JsonValueKind.String)
        {
            string? inner = element.GetString();
            return !string.IsNullOrWhiteSpace(inner) && TryParseJsonVerdictCore(inner, depth + 1, out result);
        }

        if (element.ValueKind == JsonValueKind.Array)
        {
            int count = element.GetArrayLength();
            for (int i = count - 1; i >= 0; i--)
            {
                if (TryExtractVerdictFromElement(element[i], depth + 1, out result))
                {
                    return true;
                }
            }
            return false;
        }

        if (element.ValueKind != JsonValueKind.Object)
        {
            return false;
        }

        if (element.TryGetProperty("verdict", out JsonElement verdictEl) && verdictEl.ValueKind == JsonValueKind.String)
        {
            string rawVerdict = verdictEl.GetString()?.Trim() ?? string.Empty;
            Enum_ReviewVerdict verdict = rawVerdict.ToLowerInvariant() switch
            {
                "passed" or "pass" or "approved" => Enum_ReviewVerdict.Passed,
                "needschanges" or "needs_changes" or "changes_requested" or "fail" or "failed" => Enum_ReviewVerdict.NeedsChanges,
                "blocked" => Enum_ReviewVerdict.Blocked,
                _ => Enum_ReviewVerdict.None
            };
            if (verdict != Enum_ReviewVerdict.None)
            {
                string summary = element.TryGetProperty("summary", out JsonElement sumEl) && sumEl.ValueKind == JsonValueKind.String
                    ? sumEl.GetString()?.Trim() ?? string.Empty
                    : string.Empty;
                List<string> findings = [];
                if (element.TryGetProperty("findings", out JsonElement findingsEl) && findingsEl.ValueKind == JsonValueKind.Array)
                {
                    foreach (JsonElement item in findingsEl.EnumerateArray())
                    {
                        if (item.ValueKind == JsonValueKind.String && !string.IsNullOrWhiteSpace(item.GetString()))
                        {
                            findings.Add(item.GetString()!.Trim());
                        }
                    }
                }

                result = new ParsedAuditVerdict(verdict, summary, findings);
                return true;
            }
        }

        // 解包常见 CLI JSONL 事件信封字段（如 Codex item.text、Claude result/message/content 等）
        foreach (string envelopeProp in new[] { "item", "result", "message", "content", "text", "output", "response" })
        {
            if (element.TryGetProperty(envelopeProp, out JsonElement nested) &&
                TryExtractVerdictFromElement(nested, depth + 1, out result))
            {
                return true;
            }
        }

        return false;
    }
}
