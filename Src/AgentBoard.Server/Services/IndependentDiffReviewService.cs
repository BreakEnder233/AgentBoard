using System.Diagnostics;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Server.Services;

public sealed record IndependentDiffReviewResult(
    bool Passed,
    Enum_ReviewVerdict Verdict,
    string? FailureCode,
    string Summary,
    IReadOnlyList<string> Findings,
    string? SessionId,
    string? CandidateFingerprint);

/// <summary>
/// 交付前只读独立 Diff 审查服务：
/// 在串行校验与合入阶段拉起只读（ReadOnlyMode=true）审查会话对当前改动 Diff 做独立把关，
/// 会话结束后强制校验工作区指纹未遭篡改，并把结构化结论落盘写入治理账本。
/// </summary>
public sealed class IndependentDiffReviewService
{
    private readonly TaskBoardService _boardService;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly IVcsWorkspaceProvider _vcsProvider;
    private readonly IProcessRunner _processRunner;
    private readonly TaskGovernanceService? _governanceService;
    private readonly TaskLedgerService? _ledgerService;
    private readonly Func<ReviewTimeoutNotification, CancellationToken, Task>? _onReviewTimeoutNotification;
    private readonly ILogger<IndependentDiffReviewService> _logger;

    public Func<TimeSpan, CancellationToken, Task> DispatchRetryDelayAsync { get; set; } =
        static (delay, ct) => Task.Delay(delay, ct);

    public IndependentDiffReviewService(
        TaskBoardService boardService,
        HarnessAdapterRegistry adapterRegistry,
        IVcsWorkspaceProvider vcsProvider,
        IProcessRunner processRunner,
        TaskGovernanceService? governanceService = null,
        ILogger<IndependentDiffReviewService>? logger = null,
        TaskLedgerService? ledgerService = null,
        Func<ReviewTimeoutNotification, CancellationToken, Task>? onReviewTimeoutNotification = null)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _adapterRegistry = adapterRegistry ?? throw new ArgumentNullException(nameof(adapterRegistry));
        _vcsProvider = vcsProvider ?? throw new ArgumentNullException(nameof(vcsProvider));
        _processRunner = processRunner ?? throw new ArgumentNullException(nameof(processRunner));
        _governanceService = governanceService;
        _logger = logger ?? NullLogger<IndependentDiffReviewService>.Instance;
        _ledgerService = ledgerService;
        _onReviewTimeoutNotification = onReviewTimeoutNotification;
    }

    public async Task<IndependentDiffReviewResult> ReviewCandidateAsync(
        TaskItem task,
        VcsCandidateSnapshot? candidate = null,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(task);
        BoardConfigHotReloader.TryRefreshMainConfigInPlace(_boardService.Config);
        IndependentDiffReviewConfig cfg = _boardService.Config.IndependentDiffReview;
        VisualAuditConfig visualCfg = _boardService.Config.VisualAudit ?? new VisualAuditConfig();

        VcsCandidateSnapshot? preWorktree = !string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath)
            ? await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false)
            : null;
        VcsCandidateSnapshot preCandidate = candidate
            ?? preWorktree
            ?? await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
        string? preFingerprint = string.IsNullOrWhiteSpace(preCandidate.Fingerprint) ? null : preCandidate.Fingerprint;
        long? preExistingReviewId = _governanceService?.GetGovernanceDetail(task.Id).LatestReview?.Id;

        HashSet<string> candidatePaths = new(StringComparer.OrdinalIgnoreCase);
        foreach (string p in preCandidate.Files.Keys)
        {
            candidatePaths.Add(p);
        }
        foreach (string p in preCandidate.ChangedPaths)
        {
            candidatePaths.Add(p);
        }

        VisualAuditInspectionContext visualCtx = VisualAuditEvidenceHelper.Inspect(
            candidatePaths,
            _boardService.Storage,
            task.Id,
            effectiveSubtasks: null,
            _boardService.Config.RepositoryRoot,
            !string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath) ? task.WorktreePath : null,
            visualCfg);

        if (visualCtx.HasVisualAssets &&
            visualCfg.RequireVisualEvidenceInTaskStorage &&
            !visualCtx.HasVisualEvidence)
        {
            string assetsPreview = string.Join("、", visualCtx.MatchedVisualAssets.Take(6));
            if (visualCtx.MatchedVisualAssets.Count > 6)
            {
                assetsPreview += $" 等共 {visualCtx.MatchedVisualAssets.Count} 个";
            }

            string missingMsg = $"工单 #{task.Id} 改动涉及视觉/渲染资产（{assetsPreview}），但工单存储区未上传任何渲染图/对比图证据（PNG/JPG/WEBP）；请先运行仓库视觉出图工具并通过 `agentboard file upload {task.Id} --file <图片路径>` 上传实机渲染截图后重新交卷。";
            return new IndependentDiffReviewResult(
                false,
                Enum_ReviewVerdict.NeedsChanges,
                "INDEPENDENT_REVIEW_VISUAL_EVIDENCE_MISSING",
                missingMsg,
                [$"[P1] {missingMsg}"],
                null,
                preFingerprint);
        }

        (string targetAdapterName, string resolvedModel) = ResolveReviewerAdapterAndModel(task, cfg);
        IHarnessAdapter adapter = _adapterRegistry.Resolve(targetAdapterName);
        if (!adapter.IsAvailable)
        {
            string msg = $"独立 Diff 审查适配器 '{targetAdapterName}' 当前不可用。";
            return cfg.RequirePassedVerdict
                ? new IndependentDiffReviewResult(false, Enum_ReviewVerdict.NeedsChanges, "INDEPENDENT_REVIEW_ADAPTER_UNAVAILABLE", msg, [msg], null, preFingerprint)
                : new IndependentDiffReviewResult(true, Enum_ReviewVerdict.Passed, null, $"{msg}（已按非强制模式跳过）", [], null, preFingerprint);
        }

        string storageDir = _boardService.Storage.GetTaskStorageDir(task.Id, createIfMissing: true);
        string reviewsDir = Path.Combine(storageDir, "reviews");
        Directory.CreateDirectory(reviewsDir);
        string verdictFilePath = Path.Combine(reviewsDir, $"diff-review-{Guid.NewGuid().ToString("N")[..8]}.json");

        string diffSummary = await BuildBoundedDiffAsync(task, preCandidate, Math.Max(2048, cfg.MaxDiffBytes), cancellationToken)
            .ConfigureAwait(false);
        int effectiveDiffBytes = ReviewTimeoutPolicy.MeasureEffectiveDiffBytes(diffSummary);
        ReviewTimeoutResolution effectiveTimeout = ReviewTimeoutPolicy.ResolveEffectiveDiffReviewTimeout(
            task,
            cfg,
            candidatePaths.Count,
            effectiveDiffBytes,
            visualCtx);
        string prompt = BuildDiffReviewPrompt(task, preCandidate, diffSummary, verdictFilePath, visualCtx);

        string effectiveModelOverride = string.IsNullOrWhiteSpace(resolvedModel)
            ? UserConfigConsts.ADAPTER_AUTO
            : resolvedModel.Trim();

        AdapterLaunchResult? launched = null;
        AdapterSessionStatus? lastStatus = null;
        bool timedOut = false;
        int reminderSequence = 0;
        int lastNotifiedThresholdSec = 0;
        DateTimeOffset? lastNotifiedAtUtc = null;
        Stopwatch reviewStopwatch = Stopwatch.StartNew();

        try
        {
            launched = await TransientHarnessFailureClassifier.LaunchWithRetryAsync(
                adapter,
                new AdapterLaunchRequest
                {
                    Task = task,
                    SessionTitle = $"[#{task.Id}][DiffReview]",
                    Prompt = prompt,
                    ExecutionMode = Enum_ExecutionMode.PlanOnly,
                    RepositoryRoot = _boardService.Config.RepositoryRoot,
                    WorktreePath = !string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath)
                        ? task.WorktreePath
                        : _boardService.Config.RepositoryRoot,
                    ModelOverride = effectiveModelOverride,
                    ReadOnlyModeKind = Enum_ReadOnlyModeKind.StrictNoNetwork,
                    PromptTempDirectory = storageDir,
                    RepositoryId = _boardService.Config.RepositoryId,
                    ToolProfile = AdapterConsts.TOOL_PROFILE_WORKER,
                    Tags = [AdapterConsts.TAG_AGENT_BOARD, $"task-{task.Id}", "diff-review"]
                },
                launchTimeoutSeconds: _boardService.Config.DispatchLaunchTimeoutSeconds,
                maxRetries: _boardService.Config.ResolveTransientDispatchMaxRetries(),
                baseDelayMs: _boardService.Config.DispatchLaunchRetryBaseDelayMs,
                timeoutMessagePrefix: $"调用 {adapter.Name} 拉起独立 Diff 审查会话超时",
                onRetrying: (retryAttempt, maxRetries, delay, ex) =>
                {
                    _logger.LogWarning(
                        ex,
                        "工单 #{TaskId} 独立 Diff 审查通过 {Adapter} 拉起会话遇瞬时异常，将在 {DelayMs}ms 后进行第 {RetryAttempt}/{MaxRetries} 次重试",
                        task.Id,
                        adapter.Name,
                        (int)delay.TotalMilliseconds,
                        retryAttempt,
                        maxRetries);
                    _boardService.AppendTaskNotice(
                        task.Id,
                        $"独立 Diff 审查通过 {adapter.Name} 拉起会话遇瞬时异常（第 {retryAttempt}/{maxRetries} 次重试，{delay.TotalSeconds:0.#}s 后重试）：{ex.Message}");
                },
                delayAsync: DispatchRetryDelayAsync,
                cancellationToken: cancellationToken).ConfigureAwait(false);

            int pollMs = Math.Clamp(cfg.PollIntervalMs, 20, 5000);
            DateTimeOffset pollStartedUtc = DateTimeOffset.UtcNow;

            while (true)
            {
                cancellationToken.ThrowIfCancellationRequested();

                bool hasRecorded = HasNewRecordedReview(task.Id, preFingerprint, preExistingReviewId);
                bool hasParsedVerdictFile = !hasRecorded &&
                    File.Exists(verdictFilePath) &&
                    ReviewVerdictJsonParser.TryLoadFromFileOrSummary(verdictFilePath, null, out _);

                lastStatus = await adapter.GetSessionStatusAsync(launched.SessionId, cancellationToken).ConfigureAwait(false);
                if (IsTerminalRunState(lastStatus.RunState) || hasRecorded || hasParsedVerdictFile)
                {
                    if ((hasRecorded || hasParsedVerdictFile) && !IsTerminalRunState(lastStatus.RunState))
                    {
                        // 给刚写完结论的 CLI/会话短暂收敛窗口，避免半途硬杀；若仍未退出则主动终止防止与合入并发。
                        await Task.Delay(Math.Min(50, pollMs), cancellationToken).ConfigureAwait(false);
                        lastStatus = await adapter.GetSessionStatusAsync(launched.SessionId, cancellationToken).ConfigureAwait(false);
                    }
                    break;
                }

                DateTimeOffset nowUtc = DateTimeOffset.UtcNow;
                double elapsedSec = (nowUtc - pollStartedUtc).TotalSeconds;
                if (elapsedSec >= effectiveTimeout.TimeoutSeconds)
                {
                    // 越界前先热刷新仓库配置与工单最新 ReviewTimeoutSeconds，支持运行中动态延长超时而不误触发提醒/截断。
                    BoardConfigHotReloader.TryRefreshMainConfigInPlace(_boardService.Config);
                    cfg = _boardService.Config.IndependentDiffReview;
                    TaskItem latestTask = _boardService.GetTaskDetail(task.Id)?.Task ?? task;
                    effectiveTimeout = ReviewTimeoutPolicy.ResolveEffectiveDiffReviewTimeout(
                        latestTask,
                        cfg,
                        candidatePaths.Count,
                        effectiveDiffBytes,
                        visualCtx);

                    if (elapsedSec >= effectiveTimeout.TimeoutSeconds)
                    {
                        int elapsedWholeSec = Math.Max(1, (int)Math.Floor(elapsedSec));
                        if (cfg.CancelOnTimeout)
                        {
                            timedOut = true;
                            reminderSequence++;
                            await EmitReviewTimeoutNoticeAsync(
                                latestTask,
                                launched.SessionId,
                                adapter.Name,
                                resolvedModel,
                                elapsedWholeSec,
                                effectiveTimeout,
                                candidatePaths.Count,
                                effectiveDiffBytes,
                                visualCtx,
                                cancelledByTimeout: true,
                                reminderSequence,
                                cancellationToken).ConfigureAwait(false);
                            break;
                        }

                        int reminderIntervalSec = Math.Max(0, cfg.TimeoutReminderIntervalSeconds);
                        bool shouldNotify = reminderSequence == 0
                            || effectiveTimeout.TimeoutSeconds > lastNotifiedThresholdSec
                            || (reminderIntervalSec > 0 && lastNotifiedAtUtc.HasValue && (nowUtc - lastNotifiedAtUtc.Value).TotalSeconds >= reminderIntervalSec);
                        if (shouldNotify)
                        {
                            reminderSequence++;
                            lastNotifiedThresholdSec = effectiveTimeout.TimeoutSeconds;
                            lastNotifiedAtUtc = nowUtc;
                            await EmitReviewTimeoutNoticeAsync(
                                latestTask,
                                launched.SessionId,
                                adapter.Name,
                                resolvedModel,
                                elapsedWholeSec,
                                effectiveTimeout,
                                candidatePaths.Count,
                                effectiveDiffBytes,
                                visualCtx,
                                cancelledByTimeout: false,
                                reminderSequence,
                                cancellationToken).ConfigureAwait(false);
                        }
                    }
                }

                await Task.Delay(pollMs, cancellationToken).ConfigureAwait(false);
            }

            bool hasFinishedOutcome = HasNewRecordedReview(task.Id, preFingerprint, preExistingReviewId) ||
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
                    // 忽略中止未收敛审查会话时的异常。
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
            reviewStopwatch.Stop();
            if (launched is not null && !string.IsNullOrWhiteSpace(launched.SessionId) && !cancellationToken.IsCancellationRequested)
            {
                await SessionUsageLedgerCollector.TryCollectAndRecordAsync(
                    _ledgerService,
                    adapter,
                    _logger,
                    task.Id,
                    launched.SessionId,
                    resolvedModel,
                    "independent_diff_review",
                    reviewStopwatch.ElapsedMilliseconds,
                    CancellationToken.None).ConfigureAwait(false);

                try
                {
                    await adapter.ArchiveSessionAsync(launched.SessionId, archived: true, CancellationToken.None).ConfigureAwait(false);
                }
                catch
                {
                    // 忽略审查临时会话归档失败。
                }
            }
        }

        // 只读审查结束后严格校验工作区树指纹与未提交脏状态均未发生篡改，防止审查会话越权改写代码或残留未跟踪文件。
        if (!string.IsNullOrWhiteSpace(task.WorktreePath) &&
            Directory.Exists(task.WorktreePath))
        {
            VcsCandidateSnapshot postCandidate = await _vcsProvider.CaptureCandidateAsync(task, CancellationToken.None).ConfigureAwait(false);
            VcsCandidateSnapshot baselineWorktree = preWorktree ?? preCandidate;
            bool fingerprintChanged = !string.IsNullOrWhiteSpace(preFingerprint) &&
                !string.Equals(preFingerprint, postCandidate.Fingerprint, StringComparison.OrdinalIgnoreCase);
            bool becameDirty = baselineWorktree.IsClean && !postCandidate.IsClean;
            List<string> newDirtyFiles = postCandidate.DirtyFiles
                .Where(d => !baselineWorktree.DirtyFiles.Contains(d, StringComparer.OrdinalIgnoreCase))
                .ToList();

            if (fingerprintChanged || becameDirty || newDirtyFiles.Count > 0)
            {
                string fpDesc = !string.IsNullOrWhiteSpace(preFingerprint)
                    ? $"{preFingerprint[..Math.Min(12, preFingerprint.Length)]} -> {postCandidate.Fingerprint[..Math.Min(12, postCandidate.Fingerprint.LengthSafe())]}"
                    : "dirty-state-changed";
                string dirtyDesc = newDirtyFiles.Count > 0
                    ? $"，新增工作区脏改动：{string.Join("、", newDirtyFiles.Take(6))}"
                    : (becameDirty ? "，干净工作区变为脏状态" : string.Empty);
                string mutatedMsg = $"只读独立审查期间检测到工作区发生未授权篡改（{fpDesc}{dirtyDesc}），已拦截合入。";
                return new IndependentDiffReviewResult(
                    false,
                    Enum_ReviewVerdict.NeedsChanges,
                    "READ_ONLY_REVIEW_MUTATED_WORKTREE",
                    mutatedMsg,
                    [mutatedMsg],
                    launched?.SessionId,
                    postCandidate.Fingerprint);
            }
        }

        // 1. 若审查者已通过 MCP 直接写入匹配指纹的新评审记录，直接采信（忽略重试前的历史旧记录）。
        TaskReviewRecord? recorded = GetNewRecordedReview(task.Id, preFingerprint, preExistingReviewId);
        if (recorded is not null)
        {
            bool ok = recorded.Verdict == Enum_ReviewVerdict.Passed;
            return new IndependentDiffReviewResult(
                ok,
                recorded.Verdict,
                ok ? null : "INDEPENDENT_REVIEW_NEEDS_CHANGES",
                ok ? "独立 Diff 审查通过。" : $"独立 Diff 审查未通过（{recorded.Verdict}）。",
                recorded.Findings,
                launched?.SessionId,
                preFingerprint);
        }

        // 2. 尝试解析审查输出文件或会话摘要 JSON（支持 Codex JSONL / 含花括号正文 + fenced 代码块），并补录治理账本。
        if (ReviewVerdictJsonParser.TryLoadFromFileOrSummary(verdictFilePath, lastStatus?.Summary, out ParsedReviewVerdict parsed))
        {
            if (_governanceService is not null && !string.IsNullOrWhiteSpace(preFingerprint))
            {
                StringBuilder reportMd = new();
                reportMd.AppendLine($"# 独立 Diff 审查结论（{parsed.Verdict}）");
                reportMd.AppendLine($"- 候选指纹：`{preFingerprint}`");
                if (!string.IsNullOrWhiteSpace(parsed.Summary))
                {
                    reportMd.AppendLine($"- 摘要：{parsed.Summary}");
                }
                if (parsed.Findings.Count > 0)
                {
                    reportMd.AppendLine("- 发现问题：");
                    foreach (string f in parsed.Findings)
                    {
                        reportMd.AppendLine($"  - {f}");
                    }
                }

                _governanceService.RecordReview(
                    task.Id,
                    parsed.Verdict,
                    task.BaselineCommitHash,
                    preFingerprint,
                    preCandidate.Files,
                    reportPath: $"reviews/{Path.GetFileNameWithoutExtension(verdictFilePath)}.md",
                    reportContent: reportMd.ToString(),
                    findings: parsed.Findings,
                    reviewer: "independent-diff-reviewer",
                    reviewerRole: "independent_diff_reviewer");
            }

            bool passed = parsed.Verdict == Enum_ReviewVerdict.Passed;
            return new IndependentDiffReviewResult(
                passed,
                parsed.Verdict,
                passed ? null : "INDEPENDENT_REVIEW_NEEDS_CHANGES",
                string.IsNullOrWhiteSpace(parsed.Summary) ? (passed ? "独立 Diff 审查通过。" : "独立 Diff 审查发现阻塞问题。") : parsed.Summary,
                parsed.Findings,
                launched?.SessionId,
                preFingerprint);
        }

        string timeoutOrMissingReason = timedOut
            ? $"独立 Diff 审查会话在 {effectiveTimeout.TimeoutSeconds} 秒内未输出结论（{effectiveTimeout.Reason}）。"
            : "独立 Diff 审查会话结束但未生成有效 Passed/NeedsChanges 结论。";
        if (cfg.RequirePassedVerdict)
        {
            return new IndependentDiffReviewResult(
                false,
                Enum_ReviewVerdict.NeedsChanges,
                timedOut ? "INDEPENDENT_REVIEW_TIMEOUT" : "INDEPENDENT_REVIEW_NO_VERDICT",
                timeoutOrMissingReason,
                [timeoutOrMissingReason],
                launched?.SessionId,
                preFingerprint);
        }

        return new IndependentDiffReviewResult(
            true,
            Enum_ReviewVerdict.Passed,
            null,
            $"{timeoutOrMissingReason}（已按非强制模式放行）",
            [],
            launched?.SessionId,
            preFingerprint);
    }

    private async Task EmitReviewTimeoutNoticeAsync(
        TaskItem task,
        string? reviewSessionId,
        string adapterName,
        string resolvedModel,
        int elapsedSeconds,
        ReviewTimeoutResolution effectiveTimeout,
        int changedFileCount,
        int diffBytes,
        VisualAuditInspectionContext visualCtx,
        bool cancelledByTimeout,
        int reminderSequence,
        CancellationToken cancellationToken)
    {
        _logger.LogWarning(
            "工单 #{TaskId} 独立 Diff 审查已运行 {ElapsedSeconds}s，超过软超时阈值 {TimeoutSeconds}s（Source={Source}, Reason={Reason}, SessionId={SessionId}, Model={Model}, CancelOnTimeout={CancelOnTimeout}, ReminderSeq={Seq}）",
            task.Id,
            elapsedSeconds,
            effectiveTimeout.TimeoutSeconds,
            effectiveTimeout.Source,
            effectiveTimeout.Reason,
            reviewSessionId ?? "<none>",
            resolvedModel,
            cancelledByTimeout,
            reminderSequence);

        if (!cancelledByTimeout)
        {
            int suggestedSec = ReviewTimeoutPolicy.SuggestNextTimeoutSeconds(effectiveTimeout.TimeoutSeconds, elapsedSeconds);
            _boardService.AppendTaskNotice(
                task.Id,
                $"独立 Diff 审查已运行 {elapsedSeconds}s，超过软超时阈值 {effectiveTimeout.TimeoutSeconds}s（{effectiveTimeout.Reason}）；已按不截断策略继续等待审查自然完成，并通知开单会话注意后续调节（可针对大单设置 `--review-timeout-seconds {suggestedSec}`）。");
        }

        if (_onReviewTimeoutNotification is null)
        {
            return;
        }

        ReviewTimeoutNotification notification = new(
            TaskId: task.Id,
            ParentTaskId: task.ParentTaskId,
            TaskTitle: task.Title,
            Phase: "independent_diff_review",
            RoundNumber: null,
            MaxRounds: null,
            ReviewSessionId: reviewSessionId,
            AdapterName: adapterName,
            Model: resolvedModel,
            ElapsedSeconds: elapsedSeconds,
            TimeoutSeconds: effectiveTimeout.TimeoutSeconds,
            TimeoutSource: effectiveTimeout.Source,
            TimeoutReason: effectiveTimeout.Reason,
            ChangedFileCount: changedFileCount,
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
                "工单 #{TaskId} 独立 Diff 审查超时提醒回调执行失败（已忽略，不影响继续等待审查完成）",
                task.Id);
        }
    }

    private (string AdapterName, string Model) ResolveReviewerAdapterAndModel(
        TaskItem task,
        IndependentDiffReviewConfig reviewCfg)
    {
        BoardProjectConfig boardCfg = _boardService.Config;
        string requestedAdapter = !string.IsNullOrWhiteSpace(reviewCfg.AdapterName)
            ? reviewCfg.AdapterName.Trim()
            : TaskBoardService.ResolveCurrentSessionAdapter(task);

        string targetModel = !string.IsNullOrWhiteSpace(reviewCfg.Model)
            ? reviewCfg.Model.Trim()
            : (!string.IsNullOrWhiteSpace(task.Model)
                ? task.Model.Trim()
                : boardCfg.DefaultModel);

        if (UserModelTiersConfig.TryNormalizeTierKey(targetModel, out _))
        {
            string safeDefaultModel = UserModelTiersConfig.TryNormalizeTierKey(boardCfg.DefaultModel, out _)
                ? string.Empty
                : boardCfg.DefaultModel;
            (string resolvedAdapter, string resolvedModel) = boardCfg.UserModelTiers.ResolveAdapterAndModel(
                requestedAdapter: requestedAdapter,
                requestedModel: targetModel,
                inheritedTagModel: null,
                defaultAdapter: boardCfg.DefaultAdapter,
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

    private static bool IsTerminalRunState(Enum_SessionRunState? runState) =>
        runState is Enum_SessionRunState.Idle or Enum_SessionRunState.Exited or Enum_SessionRunState.NotFound;

    private bool HasNewRecordedReview(long taskId, string? expectedFingerprint, long? preExistingReviewId) =>
        GetNewRecordedReview(taskId, expectedFingerprint, preExistingReviewId) is not null;

    private TaskReviewRecord? GetNewRecordedReview(long taskId, string? expectedFingerprint, long? preExistingReviewId)
    {
        if (_governanceService is null)
        {
            return null;
        }

        TaskReviewRecord? latest = _governanceService.GetGovernanceDetail(taskId).LatestReview;
        if (latest is null || latest.Verdict == Enum_ReviewVerdict.None || latest.Id == preExistingReviewId)
        {
            return null;
        }

        if (string.IsNullOrWhiteSpace(expectedFingerprint) ||
            string.Equals(latest.CandidateFingerprint, expectedFingerprint, StringComparison.OrdinalIgnoreCase))
        {
            return latest;
        }

        return null;
    }

    private Task<string> BuildBoundedDiffAsync(
        TaskItem task,
        VcsCandidateSnapshot candidate,
        int maxBytes,
        CancellationToken cancellationToken)
        => BoundedVcsDiffBuilder.BuildCandidateDiffSectionAsync(
            _vcsProvider,
            _processRunner,
            _boardService.Config,
            task,
            candidate,
            maxBytes,
            cancellationToken);

    internal static string BuildDiffReviewPrompt(
        TaskItem task,
        VcsCandidateSnapshot candidate,
        string diffSummary,
        string verdictFilePath,
        VisualAuditInspectionContext? visualContext = null)
    {
        StringBuilder sb = new();
        sb.AppendLine($"你是独立代码 Diff 审查员，请只读审查工单 **#{task.Id}：{task.Title}** 的候选交付变更。");
        sb.AppendLine("- **只读硬约束**：严禁修改、新建或删除工作区内的任何代码或配置文件；严禁执行提交、变基或推送命令。");
        if (!string.IsNullOrWhiteSpace(task.WorktreePath))
        {
            sb.AppendLine($"- 候选工作区目录（只读参考，严禁修改）：`{task.WorktreePath}`");
        }
        if (!string.IsNullOrWhiteSpace(candidate.Fingerprint))
        {
            sb.AppendLine($"- 候选指纹：`{candidate.Fingerprint}`");
        }
        if (task.AllowedScopes.Count > 0)
        {
            sb.AppendLine($"- 批准范围：`{string.Join(", ", task.AllowedScopes.Take(20))}`");
        }
        sb.AppendLine($"- 需求目标：{(string.IsNullOrWhiteSpace(task.Description) ? task.Title : task.Description.Trim())}");
        sb.AppendLine();
        sb.AppendLine("## 改动概览与 Diff");
        sb.AppendLine(diffSummary);
        if (visualContext is not null)
        {
            VisualAuditEvidenceHelper.AppendVisualReviewGuidanceSection(
                sb,
                visualContext,
                isParentAudit: false,
                capAutoConvergeDisabledForVisual: false);
        }
        sb.AppendLine();
        sb.AppendLine("## 输出结论要求");
        sb.AppendLine($"请重点检查正确性、回归风险、未覆盖边界与测试缺口（如涉及视觉资产，必须结合实图证据核验），将严格 JSON 写入 `{verdictFilePath}`（或直接在最终回复输出下方 JSON 代码块；若具备联网权限也可执行 `agentboard gov record-review {task.Id} --verdict Passed|NeedsChanges`）：");
        sb.AppendLine("```json");
        sb.AppendLine("""{"verdict": "Passed" | "NeedsChanges", "summary": "简述结论", "findings": ["阻塞问题1"]}""");
        sb.AppendLine("```");
        return sb.ToString();
    }
}

file static class StringSliceExtensions
{
    public static int LengthSafe(this string? s) => s?.Length ?? 0;
}
