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
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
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
    private readonly Func<ReviewTimeoutNotification, CancellationToken, Task>? _onReviewTimeoutNotification;
    private readonly ILogger<ParentIndependentAuditService> _logger;

    public Func<TimeSpan, CancellationToken, Task> DispatchRetryDelayAsync { get; set; } =
        static (delay, ct) => Task.Delay(delay, ct);

    public ParentIndependentAuditService(
        TaskBoardService boardService,
        HarnessAdapterRegistry adapterRegistry,
        IVcsWorkspaceProvider vcsProvider,
        IProcessRunner processRunner,
        TaskGovernanceService governanceService,
        ILogger<ParentIndependentAuditService>? logger = null,
        TaskLedgerService? ledgerService = null,
        Func<ReviewTimeoutNotification, CancellationToken, Task>? onReviewTimeoutNotification = null)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _adapterRegistry = adapterRegistry ?? throw new ArgumentNullException(nameof(adapterRegistry));
        _vcsProvider = vcsProvider ?? throw new ArgumentNullException(nameof(vcsProvider));
        _processRunner = processRunner ?? throw new ArgumentNullException(nameof(processRunner));
        _governanceService = governanceService ?? throw new ArgumentNullException(nameof(governanceService));
        _logger = logger ?? NullLogger<ParentIndependentAuditService>.Instance;
        _ledgerService = ledgerService;
        _onReviewTimeoutNotification = onReviewTimeoutNotification;
    }

    public async Task<ParentIndependentAuditResult> RunAuditRoundAsync(
        long parentTaskId,
        CancellationToken cancellationToken = default)
    {
        BoardConfigHotReloader.TryRefreshMainConfigInPlace(_boardService.Config);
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
                $"可降级为手工派遣全新独立子代理审查后执行 `agentboard audit record {parentTaskId} --auditor-id <唯一ID> --verdict Passed|NeedsChanges`。");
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
                $"适配器 '{targetAdapterName}' 当前不可用；可降级为手工派遣全新独立子代理审查后执行 `agentboard audit record {parentTaskId} --auditor-id <唯一ID> --verdict Passed|NeedsChanges`。");
        }

        // 2) 采集审前工作区指纹/状态（Git 隔离工作区先按配置自动暂存提交范围内改动，确保 ..HEAD Diff 与指纹一致）
        bool hasParentWorktree = !string.IsNullOrWhiteSpace(parent.WorktreePath) && Directory.Exists(parent.WorktreePath);
        if (hasParentWorktree &&
            _vcsProvider.Capabilities.SupportsLocalCommit &&
            _boardService.Config.AutoStageInScopeChangesOnVerifyOrSubmit &&
            _vcsProvider.Capabilities.SupportsAutoStageCommit)
        {
            IReadOnlyList<string> approvedExcludedExemptions = _governanceService.GetApprovedExcludedScopeExemptions(parent.Id);
            string autoCommitSummary = $"chore(task-#{parent.Id}): auto-commit before parent audit round {nextRound}";
            VcsPrepareCandidateResult prepResult = approvedExcludedExemptions.Count > 0
                ? await _vcsProvider.PrepareCandidateAsync(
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
                $"请先在父工单隔离工作区提交改动（或启用 AutoStageInScopeChangesOnVerifyOrSubmit）后再重新执行 `agentboard audit run {parentTaskId}`。");
        }

        string? preParentCandidateFp = string.IsNullOrWhiteSpace(preWorktree?.Fingerprint) ? null : preWorktree.Fingerprint;
        string preMainWorkspaceHash = hasParentWorktree
            ? string.Empty
            : await CaptureMainWorkspaceTamperGuardAsync(effectiveSubtasks, cancellationToken).ConfigureAwait(false);

        // 3) 聚合全部非取消子单改动文件与有界 VCS 中立 Unified Diff（R2+ 仅增量 Diff）
        string storageDir = _boardService.Storage.GetTaskStorageDir(parent.Id, createIfMissing: true);
        string auditsDir = Path.Combine(storageDir, "audits");
        Directory.CreateDirectory(auditsDir);
        string promptTempDir = Path.Combine(storageDir, BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME);
        Directory.CreateDirectory(promptTempDir);

        int maxPatchBytes = Math.Max(Math.Max(4096, reviewCfg.MaxDiffBytes), BoardCoreConsts.DEFAULT_STEP_DIFF_PATCH_MAX_BYTES);
        (List<string> aggregatedFiles, string boundedDiff, Dictionary<string, string?> currentNonGitTextSnapshot) =
            await BuildAggregatedAuditDiffAsync(
                parent,
                effectiveSubtasks,
                preWorktree,
                previousRound,
                auditsDir,
                maxPatchBytes,
                cancellationToken).ConfigureAwait(false);

        VisualAuditConfig visualCfg = _boardService.Config.VisualAudit ?? new VisualAuditConfig();
        VisualAuditInspectionContext visualCtx = VisualAuditEvidenceHelper.Inspect(
            aggregatedFiles,
            _boardService.Storage,
            parent.Id,
            effectiveSubtasks,
            _boardService.Config.RepositoryRoot,
            hasParentWorktree ? parent.WorktreePath : null,
            visualCfg);
        bool visualDisablesCapAutoConverge = visualCtx.HasVisualAssets && visualCfg.DisableCapAutoConvergeForVisualChanges;
        bool effectiveAutoConvergeAtCap = _boardService.Config.ParentAuditAutoConvergeAtCap && !visualDisablesCapAutoConverge;

        if (visualCtx.HasVisualAssets &&
            visualCfg.RequireVisualEvidenceInTaskStorage &&
            !visualCtx.HasVisualEvidence)
        {
            string assetsPreview = string.Join("、", visualCtx.MatchedVisualAssets.Take(6));
            if (visualCtx.MatchedVisualAssets.Count > 6)
            {
                assetsPreview += $" 等共 {visualCtx.MatchedVisualAssets.Count} 个";
            }

            string missingMsg = $"父工单 #{parentTaskId} 聚合改动涉及视觉/渲染资产（{assetsPreview}），但父单及子单受管存储区内未检出任何渲染图/对比图板证据（PNG/JPG/WEBP）；已按 visualAudit.requireVisualEvidenceInTaskStorage=true 拦截审计放行。";
            return BuildFailureResult(
                nextRound,
                maxRounds,
                "PARENT_AUDIT_VISUAL_EVIDENCE_MISSING",
                auditorId,
                sessionId: null,
                missingMsg,
                $"请先运行仓库视觉出图/取证工具生成渲染对比图板，通过 `agentboard file upload {parentTaskId} --file <图片路径>` 上传至工单存储区后再重新执行 `agentboard audit run {parentTaskId}`。");
        }

        // 超过 10 KB 内联上限时自动落盘为 audits/round-{n}.patch（覆盖 Git / SVN / Directory 全部 VCS），Prompt 仅内联统计与路径指针
        string? savedPatchFilePath = null;
        string? diffStatSummary = null;
        int boundedDiffBytes = string.IsNullOrEmpty(boundedDiff)
            ? 0
            : Encoding.UTF8.GetByteCount(boundedDiff);
        if (boundedDiffBytes > BoardCoreConsts.DEFAULT_STEP_DIFF_INLINE_MAX_BYTES)
        {
            string patchPath = Path.Combine(auditsDir, $"round-{nextRound}.patch");
            try
            {
                await File.WriteAllTextAsync(patchPath, boundedDiff, new UTF8Encoding(false), cancellationToken)
                    .ConfigureAwait(false);
                savedPatchFilePath = patchPath;
            }
            catch (Exception ex) when (ex is not OperationCanceledException)
            {
                _logger.LogWarning(ex, "父单 #{ParentTaskId} 第 {Round} 轮审计补丁落盘 {PatchPath} 失败，将仅内联 diff --stat 摘要", parent.Id, nextRound, patchPath);
            }

            diffStatSummary = BuildUnifiedDiffStatSummary(boundedDiff);
        }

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
            _vcsProvider.Capabilities,
            savedPatchFilePath,
            diffStatSummary,
            autoConvergeAtCap: effectiveAutoConvergeAtCap,
            visualContext: visualCtx,
            capAutoConvergeDisabledForVisual: visualDisablesCapAutoConverge);

        // 5) 拉起 ReadOnlyMode=true 独立只读审计会话（接入统一瞬时重试）
        AdapterLaunchResult? launched = null;
        AdapterSessionStatus? lastStatus = null;
        bool timedOut = false;
        int effectiveAuditDiffBytes = ReviewTimeoutPolicy.MeasureEffectiveDiffBytes(boundedDiff);
        ReviewTimeoutResolution effectiveAuditTimeout = ReviewTimeoutPolicy.ResolveEffectiveParentAuditTimeout(
            parent,
            reviewCfg,
            effectiveSubtasks.Count,
            aggregatedFiles.Count,
            effectiveAuditDiffBytes,
            visualCtx);
        int auditTimeoutSec = effectiveAuditTimeout.TimeoutSeconds;
        int reminderSequence = 0;
        int lastNotifiedThresholdSec = 0;
        DateTimeOffset? lastNotifiedAtUtc = null;
        Stopwatch auditStopwatch = Stopwatch.StartNew();

        try
        {
            launched = await TransientHarnessFailureClassifier.LaunchWithRetryAsync(
                adapter,
                new AdapterLaunchRequest
                {
                    Task = parent,
                    SessionTitle = $"[#{parent.Id}][ParentAudit-R{nextRound}]",
                    Prompt = prompt,
                    ExecutionMode = Enum_ExecutionMode.PlanOnly,
                    RepositoryRoot = _boardService.Config.RepositoryRoot,
                    WorktreePath = hasParentWorktree ? parent.WorktreePath! : _boardService.Config.RepositoryRoot,
                    ModelOverride = string.IsNullOrWhiteSpace(resolvedModel) ? null : resolvedModel,
                    ReadOnlyModeKind = Enum_ReadOnlyModeKind.StrictNoNetwork,
                    PromptTempDirectory = promptTempDir,
                    RepositoryId = _boardService.Config.RepositoryId,
                    ToolProfile = AdapterConsts.TOOL_PROFILE_WORKER,
                    Tags = [AdapterConsts.TAG_AGENT_BOARD, $"task-{parent.Id}", $"parent-audit-r{nextRound}"]
                },
                launchTimeoutSeconds: _boardService.Config.DispatchLaunchTimeoutSeconds,
                maxRetries: _boardService.Config.ResolveTransientDispatchMaxRetries(),
                baseDelayMs: _boardService.Config.DispatchLaunchRetryBaseDelayMs,
                timeoutMessagePrefix: $"调用 {adapter.Name} 拉起父单第 {nextRound} 轮独立审计会话超时",
                onRetrying: (retryAttempt, maxRetries, delay, ex) =>
                {
                    _logger.LogWarning(
                        ex,
                        "父单 #{ParentTaskId} 第 {Round} 轮独立审计通过 {Adapter} 拉起会话遇瞬时异常，将在 {DelayMs}ms 后进行第 {RetryAttempt}/{MaxRetries} 次重试",
                        parent.Id,
                        nextRound,
                        adapter.Name,
                        (int)delay.TotalMilliseconds,
                        retryAttempt,
                        maxRetries);
                    _boardService.AppendTaskNotice(
                        parent.Id,
                        $"第 {nextRound} 轮独立审计通过 {adapter.Name} 拉起会话遇瞬时异常（第 {retryAttempt}/{maxRetries} 次重试，{delay.TotalSeconds:0.#}s 后重试）：{ex.Message}");
                },
                delayAsync: DispatchRetryDelayAsync,
                cancellationToken: cancellationToken).ConfigureAwait(false);

            int pollMs = Math.Clamp(reviewCfg.PollIntervalMs, 20, 5000);
            DateTimeOffset pollStartedUtc = DateTimeOffset.UtcNow;

            while (true)
            {
                cancellationToken.ThrowIfCancellationRequested();

                bool hasVerdictFile = File.Exists(verdictFilePath) &&
                    ReviewVerdictJsonParser.TryLoadFromFileOrSummary(verdictFilePath, null, out _);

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

                DateTimeOffset nowUtc = DateTimeOffset.UtcNow;
                double elapsedSec = (nowUtc - pollStartedUtc).TotalSeconds;
                if (elapsedSec >= effectiveAuditTimeout.TimeoutSeconds)
                {
                    BoardConfigHotReloader.TryRefreshMainConfigInPlace(_boardService.Config);
                    reviewCfg = _boardService.Config.IndependentDiffReview;
                    TaskItem latestParent = _boardService.GetTaskDetail(parent.Id)?.Task ?? parent;
                    effectiveAuditTimeout = ReviewTimeoutPolicy.ResolveEffectiveParentAuditTimeout(
                        latestParent,
                        reviewCfg,
                        effectiveSubtasks.Count,
                        aggregatedFiles.Count,
                        effectiveAuditDiffBytes,
                        visualCtx);
                    auditTimeoutSec = effectiveAuditTimeout.TimeoutSeconds;

                    if (elapsedSec >= effectiveAuditTimeout.TimeoutSeconds)
                    {
                        int elapsedWholeSec = Math.Max(1, (int)Math.Floor(elapsedSec));
                        if (reviewCfg.CancelOnTimeout)
                        {
                            timedOut = true;
                            reminderSequence++;
                            await EmitAuditTimeoutNoticeAsync(
                                latestParent,
                                nextRound,
                                maxRounds,
                                launched.SessionId,
                                adapter.Name,
                                string.IsNullOrWhiteSpace(resolvedModel) ? latestParent.Model : resolvedModel,
                                elapsedWholeSec,
                                effectiveAuditTimeout,
                                aggregatedFiles.Count,
                                effectiveAuditDiffBytes,
                                visualCtx,
                                cancelledByTimeout: true,
                                reminderSequence,
                                cancellationToken).ConfigureAwait(false);
                            break;
                        }

                        int reminderIntervalSec = Math.Max(0, reviewCfg.TimeoutReminderIntervalSeconds);
                        bool shouldNotify = reminderSequence == 0
                            || effectiveAuditTimeout.TimeoutSeconds > lastNotifiedThresholdSec
                            || (reminderIntervalSec > 0 && lastNotifiedAtUtc.HasValue && (nowUtc - lastNotifiedAtUtc.Value).TotalSeconds >= reminderIntervalSec);
                        if (shouldNotify)
                        {
                            reminderSequence++;
                            lastNotifiedThresholdSec = effectiveAuditTimeout.TimeoutSeconds;
                            lastNotifiedAtUtc = nowUtc;
                            await EmitAuditTimeoutNoticeAsync(
                                latestParent,
                                nextRound,
                                maxRounds,
                                launched.SessionId,
                                adapter.Name,
                                string.IsNullOrWhiteSpace(resolvedModel) ? latestParent.Model : resolvedModel,
                                elapsedWholeSec,
                                effectiveAuditTimeout,
                                aggregatedFiles.Count,
                                effectiveAuditDiffBytes,
                                visualCtx,
                                cancelledByTimeout: false,
                                reminderSequence,
                                cancellationToken).ConfigureAwait(false);
                        }
                    }
                }

                await Task.Delay(pollMs, cancellationToken).ConfigureAwait(false);
            }

            bool hasFinishedOutcome =
                (File.Exists(verdictFilePath) && ReviewVerdictJsonParser.TryLoadFromFileOrSummary(verdictFilePath, null, out _)) ||
                ReviewVerdictJsonParser.TryLoadFromFileOrSummary(verdictFilePath, lastStatus?.Summary, out _);

            if (!IsTerminalRunState(lastStatus?.RunState))
            {
                if (timedOut && hasFinishedOutcome)
                {
                    timedOut = false;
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
        if (!ReviewVerdictJsonParser.TryLoadFromFileOrSummary(verdictFilePath, lastStatus?.Summary, out ParsedReviewVerdict parsed))
        {
            bool verdictFileExists = File.Exists(verdictFilePath);
            int summaryChars = lastStatus?.Summary?.Length ?? 0;
            _logger.LogWarning(
                "父单 #{ParentTaskId} 第 {Round} 轮独立审计未产出可解析裁决（Adapter={Adapter}, Model={Model}, SessionId={SessionId}, TimedOut={TimedOut}, TimeoutSeconds={TimeoutSeconds}, RunState={RunState}, VerdictFileExists={VerdictFileExists}, SummaryChars={SummaryChars}）",
                parent.Id,
                nextRound,
                adapter.Name,
                resolvedModel,
                launched?.SessionId ?? "<none>",
                timedOut,
                auditTimeoutSec,
                lastStatus?.RunState.ToString() ?? "Unknown",
                verdictFileExists,
                summaryChars);
            string failReason = timedOut
                ? $"托管父单独立审计会话在 {auditTimeoutSec} 秒内未输出 JSON 裁决（Adapter={adapter.Name}，Model={resolvedModel}，RunState={lastStatus?.RunState.ToString() ?? "Unknown"}）。"
                : $"托管父单独立审计会话结束但未生成有效 Passed/NeedsChanges/Blocked JSON 裁决（Adapter={adapter.Name}，VerdictFileExists={verdictFileExists}，SummaryChars={summaryChars}）。";
            return BuildFailureResult(
                nextRound,
                maxRounds,
                timedOut ? "PARENT_AUDIT_TIMEOUT" : "PARENT_AUDIT_NO_VERDICT",
                auditorId,
                launched?.SessionId,
                failReason,
                $"可重试 `agentboard audit run {parentTaskId}`（可在 `.agentboard.json` 调大 `independentDiffReview.auditTimeoutSeconds`），或在 StrictNoNetwork 环境下确认直接输出严格 JSON 代码块，也可降级为手工派遣子代理后执行 `agentboard audit record {parentTaskId}`。");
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
            auditedCommitHash: auditedCommitHash,
            autoConvergeAtCapOverride: effectiveAutoConvergeAtCap);

        bool autoConvergedAtCap = nextRound >= maxRounds &&
            effectiveAutoConvergeAtCap &&
            parsed.Verdict == Enum_ReviewVerdict.NeedsChanges &&
            recordedRound.Verdict == Enum_ReviewVerdict.Passed;
        bool escalatedToHuman = recordedRound.Verdict == Enum_ReviewVerdict.Blocked;

        string nextStepHint = BuildNextStepHint(
            parent.Id,
            recordedRound,
            maxRounds,
            autoConvergedAtCap,
            escalatedToHuman,
            _vcsProvider.Capabilities,
            effectiveAutoConvergeAtCap);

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

    public static string BuildParentAuditPrompt(
        TaskItem parent,
        IReadOnlyList<TaskItem> effectiveSubtasks,
        IReadOnlyList<string> aggregatedFiles,
        string boundedDiff,
        int roundNumber,
        int maxRounds,
        TaskParentAuditRound? previousRound,
        string verdictFilePath,
        VcsCapabilities vcs,
        string? savedPatchFilePath = null,
        string? diffStatSummary = null,
        bool autoConvergeAtCap = true,
        VisualAuditInspectionContext? visualContext = null,
        bool capAutoConvergeDisabledForVisual = false)
    {
        bool isCapRound = roundNumber >= maxRounds;
        StringBuilder sb = new();
        sb.AppendLine($"你是独立代码审计专家，请对父工单 **#{parent.Id}：{parent.Title}** 执行第 **{roundNumber} / {maxRounds}** 轮只读独立审计。");
        sb.AppendLine("- **只读硬约束**：严禁修改、新建或删除工作区内的任何源码、测试或配置文件；严禁执行提交、变基、合并或推送命令。");
        sb.AppendLine("- **禁止冗余全量测试**：各子工单均已通过托管全量测试与独立代码审查后合入，本轮请聚焦**跨子单集成缺口、架构红线、契约一致性与遗漏回归风险**做只读源码/Diff 审计，**严禁重复裸跑全量 `dotnet test` / 完整测试套件**（仅在发现确凿疑似编译或契约破坏且需要最小单点验证时才可运行定向命令）。");
        if (!string.IsNullOrWhiteSpace(parent.WorktreePath))
        {
            sb.AppendLine($"- 父单工作区目录（只读参考，严禁修改）：`{parent.WorktreePath}`");
        }
        sb.AppendLine($"- **当前 VCS 模式**：`{vcs.VcsKind}`（{(vcs.SupportsLocalCommit ? "Git" : "非 Git 模式，严禁假设存在 git 仓库或执行 git diff")}）");
        sb.AppendLine();

        sb.AppendLine("## 严重度分级客观红线（必须严格遵守）");
        sb.AppendLine("- **`[P0]`（严重阻塞，任意轮次均阻塞）**：程序崩溃、数据损坏/丢失、安全/权限/沙箱绕过、死锁/资源泄漏、核心功能回归。");
        sb.AppendLine(autoConvergeAtCap
            ? "- **`[P1]`（重要阻塞，仅 R1/R2 阻塞）**：明确的功能缺陷、接口契约/跨子单集成断裂、越界逻辑错误、既有测试回归、或影响验收的视觉/渲染硬伤。"
            : "- **`[P1]`（重要阻塞，全部轮次均阻塞，含上限轮）**：明确的功能缺陷、接口契约/跨子单集成断裂、越界逻辑错误、既有测试回归、缺失必需渲染证据或明显视觉/造型硬伤。");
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
        else if (autoConvergeAtCap)
        {
            sb.AppendLine($"- **R{roundNumber} 终审上限轮（硬收敛收口）**：**仅允许真 `[P0]`（崩溃/数据损坏/安全绕过/死锁/功能回归）阻塞**。任何非 `[P0]` 的边界硬化、单测健壮性微调或风格债请统一标为 `[Nit]`（记入 follow-up）并返回 `Passed` 放行；仅当确认存在未解真 `[P0]` 时返回 `Blocked` 升级人工拍板。");
        }
        else
        {
            sb.AppendLine($"- **R{roundNumber} 终审上限轮（严格熔断模式，已禁用自动收敛）**：**严禁为收敛而放水或将未解 `[P1]` 缺陷/视觉硬伤降级为 `[Nit]` 放行**！若确认全部 `[P0]`/`[P1]` 阻塞项已彻底闭环且无新回归，方可返回 `Passed`；若仍存在任意未解 `[P0]` 或 `[P1]` 阻塞项，必须如实返回 `NeedsChanges` 或 `Blocked`，服务端将自动熔断暂停并升级人工拍板。");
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
            int diffBytes = Encoding.UTF8.GetByteCount(boundedDiff);
            bool offloadPatch = diffBytes > BoardCoreConsts.DEFAULT_STEP_DIFF_INLINE_MAX_BYTES
                || !string.IsNullOrWhiteSpace(savedPatchFilePath);

            sb.AppendLine();
            if (offloadPatch)
            {
                sb.AppendLine(roundNumber > 1
                    ? "## 本轮增量 Diff 统计与补丁路径（已按 >10 KB 阈值落盘）"
                    : "## 聚合 Diff 统计与补丁路径（已按 >10 KB 阈值落盘）");
                string effectiveStat = !string.IsNullOrWhiteSpace(diffStatSummary)
                    ? diffStatSummary.TrimEnd()
                    : BuildUnifiedDiffStatSummary(boundedDiff);
                if (!string.IsNullOrWhiteSpace(effectiveStat))
                {
                    sb.AppendLine(effectiveStat);
                }

                if (!string.IsNullOrWhiteSpace(savedPatchFilePath))
                {
                    sb.AppendLine($"- 完整补丁文件（共 {diffBytes} 字节，已跳过内联以节省上下文，请按需分段读取）：`{savedPatchFilePath}`");
                }
                else
                {
                    sb.AppendLine($"- 完整 Diff 正文共 {diffBytes} 字节，超过 {BoardCoreConsts.DEFAULT_STEP_DIFF_INLINE_MAX_BYTES} 字节内联上限已跳过内联，请结合上方变更统计与文件清单按需只读查看。");
                }
            }
            else
            {
                sb.AppendLine(roundNumber > 1 ? "## 本轮增量 Unified Diff（有界截断）" : "## 聚合 Unified Diff（有界截断）");
                sb.AppendLine("```diff");
                sb.AppendLine(boundedDiff.TrimEnd());
                sb.AppendLine("```");
            }
        }

        if (visualContext is not null)
        {
            VisualAuditEvidenceHelper.AppendVisualReviewGuidanceSection(
                sb,
                visualContext,
                isParentAudit: true,
                capAutoConvergeDisabledForVisual: capAutoConvergeDisabledForVisual);
        }

        string verdictRelativePath = $"audits/{Path.GetFileName(verdictFilePath)}";
        sb.AppendLine();
        sb.AppendLine("## 输出严格 JSON 裁决（StrictNoNetwork 只读兜底优先）");
        sb.AppendLine($"请通过以下任一只读安全通道输出严格 JSON 裁决（严禁修改代码仓库文件，不要调用审批/合入/治理写入命令；如父单 `[收尾]` 后续需要改代码跑全量测试，应提示父单走 `agentboard test run --wait` 托管队列而非终端裸跑）：");
        sb.AppendLine($"1. **首选兜底（StrictNoNetwork 零写入/零联网环境直接生效）**：直接在最终回复正文输出下方严格 ```json 代码块，无需依赖写盘权限或联网 CLI，会话结束后服务端将自动从你的最终回复中解析裁决；");
        sb.AppendLine($"2. 若当前环境具备工单存储区写权限，可直接写入工单存储路径 `{verdictFilePath}`（或执行 `agentboard file write {parent.Id} --relative-path \"{verdictRelativePath}\" --content \"<下方JSON>\"`）。");
        sb.AppendLine("```json");
        sb.AppendLine("""{"verdict": "Passed" | "NeedsChanges" | "Blocked", "summary": "一句话总结本轮审查结论", "findings": ["[P1] 文件路径:行号 具体缺陷说明", "[Nit] 可选改进建议"]}""");
        sb.AppendLine("```");
        return sb.ToString();
    }

    /// <summary>
    /// 从标准 Unified Diff 文本构建 VCS 中立的紧凑 <c>diff --stat</c> 行级变更摘要（统一兼容 Git / SVN / Directory）。
    /// </summary>
    public static string BuildUnifiedDiffStatSummary(string unifiedDiff, int maxFiles = 60)
    {
        if (string.IsNullOrWhiteSpace(unifiedDiff))
        {
            return string.Empty;
        }

        List<(string Path, int Added, int Removed)> stats = [];
        Dictionary<string, int> indexByPath = new(StringComparer.OrdinalIgnoreCase);
        string? currentPath = null;
        string? pendingOldPath = null;
        int totalAdded = 0;
        int totalRemoved = 0;

        static string? NormalizeDiffHeaderPath(string raw)
        {
            string trimmed = raw.Trim();
            int tabIdx = trimmed.IndexOf('\t');
            if (tabIdx >= 0)
            {
                trimmed = trimmed[..tabIdx].Trim();
            }

            trimmed = trimmed.Trim('"');
            if (string.IsNullOrEmpty(trimmed) || string.Equals(trimmed, "/dev/null", StringComparison.Ordinal))
            {
                return null;
            }

            if (trimmed.StartsWith("a/", StringComparison.Ordinal) || trimmed.StartsWith("b/", StringComparison.Ordinal))
            {
                trimmed = trimmed[2..];
            }

            return trimmed.Replace('\\', '/');
        }

        void EnsureCurrentPath(string? path)
        {
            if (string.IsNullOrWhiteSpace(path))
            {
                return;
            }

            currentPath = path;
            if (!indexByPath.ContainsKey(path))
            {
                indexByPath[path] = stats.Count;
                stats.Add((path, 0, 0));
            }
        }

        using StringReader reader = new(unifiedDiff);
        string? line;
        while ((line = reader.ReadLine()) is not null)
        {
            if (line.StartsWith("diff --git ", StringComparison.Ordinal))
            {
                pendingOldPath = null;
                int bIdx = line.LastIndexOf(" b/", StringComparison.Ordinal);
                if (bIdx > 0)
                {
                    EnsureCurrentPath(NormalizeDiffHeaderPath(line[(bIdx + 1)..]));
                }
                continue;
            }

            if (line.StartsWith("--- ", StringComparison.Ordinal))
            {
                pendingOldPath = NormalizeDiffHeaderPath(line[4..]);
                continue;
            }

            if (line.StartsWith("+++ ", StringComparison.Ordinal))
            {
                string? newPath = NormalizeDiffHeaderPath(line[4..]) ?? pendingOldPath;
                EnsureCurrentPath(newPath);
                pendingOldPath = null;
                continue;
            }

            if (currentPath is null || line.Length == 0)
            {
                continue;
            }

            if (line[0] == '+' && !line.StartsWith("+++", StringComparison.Ordinal))
            {
                int idx = indexByPath[currentPath];
                (string p, int a, int r) = stats[idx];
                stats[idx] = (p, a + 1, r);
                totalAdded++;
            }
            else if (line[0] == '-' && !line.StartsWith("---", StringComparison.Ordinal))
            {
                int idx = indexByPath[currentPath];
                (string p, int a, int r) = stats[idx];
                stats[idx] = (p, a, r + 1);
                totalRemoved++;
            }
        }

        if (stats.Count == 0)
        {
            return string.Empty;
        }

        int cap = Math.Max(1, maxFiles);
        StringBuilder sb = new();
        sb.AppendLine($"- `diff --stat` 汇总：共 **{stats.Count}** 个文件，行级变更 `+{totalAdded} / -{totalRemoved}`");
        foreach ((string path, int added, int removed) in stats.Take(cap))
        {
            sb.AppendLine($"  - `{path}` (+{added}/-{removed})");
        }
        if (stats.Count > cap)
        {
            sb.AppendLine($"  - … 其余 {stats.Count - cap} 个文件详见落盘补丁");
        }

        return sb.ToString().TrimEnd();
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

        IReadOnlyList<string>? pathFilters = previousRound is null && aggregatedFiles.Count > 0 && aggregatedFiles.Count <= 80
            ? aggregatedFiles
            : null;

        BoundedGitDiffResult diffRes = await BoundedVcsDiffBuilder.BuildGitDiffAsync(
            _processRunner,
            workingDir,
            $"{baseCommit}..HEAD",
            pathFilters,
            timeout,
            maxDiffBytes,
            appendInlineNotice: true,
            cancellationToken).ConfigureAwait(false);
        return diffRes.DiffText;
    }

    private Task<string> BuildNonGitAggregatedDiffAsync(
        TaskItem parent,
        IReadOnlyList<TaskItem> effectiveSubtasks,
        TaskParentAuditRound? previousRound,
        IReadOnlyList<string> aggregatedFiles,
        string auditsDir,
        int maxDiffBytes,
        Dictionary<string, string?> currentSnapshotOut,
        CancellationToken cancellationToken)
    {
        Dictionary<string, string?>? prevSnapshot = previousRound is not null
            ? TryLoadNonGitRoundSnapshot(auditsDir, previousRound.RoundNumber)
            : null;

        string activeRoot = !string.IsNullOrWhiteSpace(parent.WorktreePath) && Directory.Exists(parent.WorktreePath)
            ? parent.WorktreePath
            : _boardService.Config.RepositoryRoot;

        return BoundedVcsDiffBuilder.BuildNonGitAggregatedIncrementalDiffAsync(
            _vcsProvider,
            parent,
            effectiveSubtasks,
            aggregatedFiles,
            activeRoot,
            prevSnapshot,
            currentSnapshotOut,
            maxDiffBytes,
            cancellationToken,
            maxSingleFileBytes: 1024 * 1024,
            maxFiles: 120);
    }

    private Task<string> CaptureMainWorkspaceTamperGuardAsync(
        IReadOnlyList<TaskItem> effectiveSubtasks,
        CancellationToken cancellationToken)
        => _vcsProvider.CaptureMainWorkspaceTamperGuardAsync(effectiveSubtasks, cancellationToken);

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
        ParsedReviewVerdict parsed)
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
        VcsCapabilities vcs,
        bool autoConvergeAtCapEnabled = true)
    {
        if (round.Verdict == Enum_ReviewVerdict.Passed)
        {
            return autoConvergedAtCap
                ? $"第 {round.RoundNumber}/{maxRounds} 轮独立审计已达上限且无真 [P0]，非 [P0] 建议已降级为 [Nit] 记入审计报告（{round.ReportPath}）并自动放行 Passed。现在可收尾关闭父单（`agentboard complete` 或 `agentboard submit`）。"
                : $"第 {round.RoundNumber}/{maxRounds} 轮独立审计已达成共识 Passed（报告：{round.ReportPath}）。现在可进行父单收尾（按需编写 Walkthrough 后执行 `agentboard complete` 或 `agentboard submit` 关闭父单）。";
        }

        if (escalatedToHuman || round.Verdict == Enum_ReviewVerdict.Blocked)
        {
            return round.RoundNumber >= maxRounds
                ? (autoConvergeAtCapEnabled
                    ? $"第 {round.RoundNumber}/{maxRounds} 轮独立审计已达上限且存在未解真 [P0] 阻塞项（{round.BlockingFindingsCount} 项），已自动暂停（Failed）并升级人工拍板，物理禁止进入第 {round.RoundNumber + 1} 轮无限循环。"
                    : $"第 {round.RoundNumber}/{maxRounds} 轮独立审计已达上限（已禁用终轮自动收敛）且存在未解阻塞项（{round.BlockingFindingsCount} 项），已自动熔断暂停（Failed）并升级人工拍板。")
                : $"第 {round.RoundNumber}/{maxRounds} 轮独立审计被标为 Blocked（{round.BlockingFindingsCount} 项），已自动暂停（Failed）并升级人工拍板。";
        }

        string diffHint = vcs.SupportsLocalCommit && !string.IsNullOrWhiteSpace(round.AuditedCommitHash)
            ? $"git diff {round.AuditedCommitHash[..Math.Min(12, round.AuditedCommitHash.Length)]}..HEAD"
            : $"相对上轮基线（{(string.IsNullOrWhiteSpace(round.AuditedCommitHash) ? "上轮快照" : round.AuditedCommitHash[..Math.Min(12, round.AuditedCommitHash.Length)])}）的增量改动（非 Git 模式无需 git 命令）";
        return $"第 {round.RoundNumber}/{maxRounds} 轮独立审计未通过（{round.Verdict}，阻塞项={round.BlockingFindingsCount}，报告：{round.ReportPath}）。请由父单修复阻塞项（在 `[收尾]` 修改代码跑全量测试须走 `agentboard test run --wait` 托管队列而非终端裸跑），修复后再执行 `agentboard audit run {parentTaskId}` 自动针对增量改动（{diffHint}）复审。";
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

    private async Task EmitAuditTimeoutNoticeAsync(
        TaskItem parent,
        int roundNumber,
        int maxRounds,
        string? auditSessionId,
        string adapterName,
        string resolvedModel,
        int elapsedSeconds,
        ReviewTimeoutResolution effectiveTimeout,
        int aggregatedFileCount,
        int diffBytes,
        VisualAuditInspectionContext visualCtx,
        bool cancelledByTimeout,
        int reminderSequence,
        CancellationToken cancellationToken)
    {
        _logger.LogWarning(
            "父单 #{ParentTaskId} 第 {Round}/{MaxRounds} 轮独立审计已运行 {ElapsedSeconds}s，超过软超时阈值 {TimeoutSeconds}s（Source={Source}, Reason={Reason}, SessionId={SessionId}, Model={Model}, CancelOnTimeout={CancelOnTimeout}, ReminderSeq={Seq}）",
            parent.Id,
            roundNumber,
            maxRounds,
            elapsedSeconds,
            effectiveTimeout.TimeoutSeconds,
            effectiveTimeout.Source,
            effectiveTimeout.Reason,
            auditSessionId ?? "<none>",
            resolvedModel,
            cancelledByTimeout,
            reminderSequence);

        if (!cancelledByTimeout)
        {
            int suggestedSec = ReviewTimeoutPolicy.SuggestNextTimeoutSeconds(effectiveTimeout.TimeoutSeconds, elapsedSeconds);
            _boardService.AppendTaskNotice(
                parent.Id,
                $"第 {roundNumber}/{maxRounds} 轮父单独立审计已运行 {elapsedSeconds}s，超过软超时阈值 {effectiveTimeout.TimeoutSeconds}s（{effectiveTimeout.Reason}）；已按不截断策略继续等待审计自然完成，并通知开单会话注意后续调节（可设置 `--review-timeout-seconds {suggestedSec}`）。");
        }

        if (_onReviewTimeoutNotification is null)
        {
            return;
        }

        ReviewTimeoutNotification notification = new(
            TaskId: parent.Id,
            ParentTaskId: parent.ParentTaskId,
            TaskTitle: parent.Title,
            Phase: "parent_independent_audit",
            RoundNumber: roundNumber,
            MaxRounds: maxRounds,
            ReviewSessionId: auditSessionId,
            AdapterName: adapterName,
            Model: resolvedModel,
            ElapsedSeconds: elapsedSeconds,
            TimeoutSeconds: effectiveTimeout.TimeoutSeconds,
            TimeoutSource: effectiveTimeout.Source,
            TimeoutReason: effectiveTimeout.Reason,
            ChangedFileCount: aggregatedFileCount,
            DiffBytes: diffBytes,
            HasVisualAssets: visualCtx.HasVisualAssets,
            VisualEvidenceCount: visualCtx.EvidenceFiles.Count,
            CancelledByTimeout: cancelledByTimeout,
            ReminderSequence: reminderSequence);

        try
        {
            using CancellationTokenSource notifyCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            notifyCts.CancelAfter(TimeSpan.FromSeconds(15));
            await _onReviewTimeoutNotification(notification, notifyCts.Token).ConfigureAwait(false);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(
                ex,
                "父单 #{ParentTaskId} 独立审计超时提醒回调执行失败（已忽略，不影响继续等待审计完成）",
                parent.Id);
        }
    }

    public static int ResolveAuditTimeoutSeconds(IndependentDiffReviewConfig reviewCfg)
    {
        ArgumentNullException.ThrowIfNull(reviewCfg);
        if (reviewCfg.AuditTimeoutSeconds > 0)
        {
            return reviewCfg.AuditTimeoutSeconds;
        }

        return Math.Max(300, reviewCfg.TimeoutSeconds);
    }

    private static bool IsTerminalRunState(Enum_SessionRunState? runState) =>
        runState is Enum_SessionRunState.Idle or Enum_SessionRunState.Exited or Enum_SessionRunState.NotFound;
}
