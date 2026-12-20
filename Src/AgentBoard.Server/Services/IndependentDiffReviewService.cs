using System.Diagnostics;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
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
    private readonly ILogger<IndependentDiffReviewService> _logger;

    public IndependentDiffReviewService(
        TaskBoardService boardService,
        HarnessAdapterRegistry adapterRegistry,
        IVcsWorkspaceProvider vcsProvider,
        IProcessRunner processRunner,
        TaskGovernanceService? governanceService = null,
        ILogger<IndependentDiffReviewService>? logger = null,
        TaskLedgerService? ledgerService = null)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _adapterRegistry = adapterRegistry ?? throw new ArgumentNullException(nameof(adapterRegistry));
        _vcsProvider = vcsProvider ?? throw new ArgumentNullException(nameof(vcsProvider));
        _processRunner = processRunner ?? throw new ArgumentNullException(nameof(processRunner));
        _governanceService = governanceService;
        _logger = logger ?? NullLogger<IndependentDiffReviewService>.Instance;
        _ledgerService = ledgerService;
    }

    public async Task<IndependentDiffReviewResult> ReviewCandidateAsync(
        TaskItem task,
        VcsCandidateSnapshot? candidate = null,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(task);
        IndependentDiffReviewConfig cfg = _boardService.Config.IndependentDiffReview;

        VcsCandidateSnapshot? preWorktree = !string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath)
            ? await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false)
            : null;
        VcsCandidateSnapshot preCandidate = candidate
            ?? preWorktree
            ?? await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
        string? preFingerprint = string.IsNullOrWhiteSpace(preCandidate.Fingerprint) ? null : preCandidate.Fingerprint;
        long? preExistingReviewId = _governanceService?.GetGovernanceDetail(task.Id).LatestReview?.Id;

        string targetAdapterName = !string.IsNullOrWhiteSpace(cfg.AdapterName)
            ? cfg.AdapterName.Trim()
            : TaskBoardService.ResolveCurrentSessionAdapter(task);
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
        string prompt = BuildDiffReviewPrompt(task, preCandidate, diffSummary, verdictFilePath);

        string resolvedModel = !string.IsNullOrWhiteSpace(cfg.Model)
            ? cfg.Model.Trim()
            : (string.IsNullOrWhiteSpace(task.Model) ? "flash" : task.Model.Trim());

        AdapterLaunchResult? launched = null;
        AdapterSessionStatus? lastStatus = null;
        bool timedOut = false;
        Stopwatch reviewStopwatch = Stopwatch.StartNew();

        try
        {
            launched = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
            {
                Task = task,
                SessionTitle = $"[#{task.Id}][DiffReview]",
                Prompt = prompt,
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                RepositoryRoot = _boardService.Config.RepositoryRoot,
                WorktreePath = !string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath)
                    ? task.WorktreePath
                    : _boardService.Config.RepositoryRoot,
                ModelOverride = resolvedModel,
                ReadOnlyMode = true,
                PromptTempDirectory = storageDir,
                RepositoryId = _boardService.Config.RepositoryId,
                ToolProfile = AdapterConsts.TOOL_PROFILE_WORKER,
                Tags = [AdapterConsts.TAG_AGENT_BOARD, $"task-{task.Id}", "diff-review"]
            }, cancellationToken).ConfigureAwait(false);

            int timeoutSec = Math.Max(1, cfg.TimeoutSeconds);
            int pollMs = Math.Clamp(cfg.PollIntervalMs, 20, 5000);
            DateTimeOffset deadline = DateTimeOffset.UtcNow.AddSeconds(timeoutSec);

            while (DateTimeOffset.UtcNow < deadline)
            {
                cancellationToken.ThrowIfCancellationRequested();

                bool hasRecorded = HasNewRecordedReview(task.Id, preFingerprint, preExistingReviewId);
                bool hasParsedVerdictFile = !hasRecorded &&
                    File.Exists(verdictFilePath) &&
                    TryLoadVerdictFromFileOrSummary(verdictFilePath, null, out _);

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

                await Task.Delay(pollMs, cancellationToken).ConfigureAwait(false);
            }

            bool hasFinishedOutcome = HasNewRecordedReview(task.Id, preFingerprint, preExistingReviewId) ||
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

        // 2. 尝试解析审查输出文件或会话摘要 JSON，并补录治理账本。
        if (TryLoadVerdictFromFileOrSummary(verdictFilePath, lastStatus?.Summary, out ParsedDiffVerdict parsed))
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
                    reviewerRole: "agent");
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
            ? $"独立 Diff 审查会话在 {Math.Max(1, cfg.TimeoutSeconds)} 秒内未输出结论。"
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

    private async Task<string> BuildBoundedDiffAsync(
        TaskItem task,
        VcsCandidateSnapshot candidate,
        int maxBytes,
        CancellationToken cancellationToken)
    {
        StringBuilder sb = new();
        sb.AppendLine($"改动文件数：{candidate.ChangedPaths.Count}");
        foreach (string p in candidate.ChangedPaths.Take(40))
        {
            sb.AppendLine($"- {p}");
        }

        if (_vcsProvider.Capabilities.SupportsLocalCommit &&
            !string.IsNullOrWhiteSpace(task.WorktreePath) &&
            Directory.Exists(task.WorktreePath))
        {
            TimeSpan timeout = ProcessTimeoutHelper.Resolve(_boardService.Config.GitCommandTimeoutSeconds);
            string baseRef = await GitTaskChangedPathsCollector.ResolveLocalBaseRefAsync(
                    _processRunner,
                    _boardService.Config,
                    task.BaseBranchOverride,
                    cancellationToken).ConfigureAwait(false)
                ?? task.BaselineCommitHash
                ?? _boardService.Config.BaseBranch;

            CommandExecutionResult diffRes = await _processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["-c", "core.quotepath=false", "diff", "--no-color", $"{baseRef}...HEAD"],
                task.WorktreePath,
                timeout,
                cancellationToken).ConfigureAwait(false);
            if (diffRes.Succeeded && !string.IsNullOrWhiteSpace(diffRes.StandardOutput))
            {
                sb.AppendLine();
                sb.AppendLine("```diff");
                int totalBytes = Encoding.UTF8.GetByteCount(diffRes.StandardOutput);
                if (totalBytes > maxBytes)
                {
                    sb.AppendLine(VcsTextDiffBuilder.TakeUtf8Prefix(diffRes.StandardOutput, maxBytes).TrimEnd('\r', '\n'));
                    sb.AppendLine("```");
                    sb.AppendLine($"> Diff 共 {totalBytes} 字节，已按 {maxBytes} 字节截断。");
                }
                else
                {
                    sb.AppendLine(diffRes.StandardOutput.TrimEnd());
                    sb.AppendLine("```");
                }
            }
        }
        else if (!_vcsProvider.Capabilities.SupportsLocalCommit)
        {
            (string unifiedDiff, List<string> baselineUnavailableFiles) = await BuildNonGitBoundedDiffAsync(
                    task,
                    candidate,
                    maxBytes,
                    cancellationToken)
                .ConfigureAwait(false);
            if (!string.IsNullOrWhiteSpace(unifiedDiff))
            {
                sb.AppendLine();
                sb.AppendLine("```diff");
                sb.AppendLine(unifiedDiff.TrimEnd());
                sb.AppendLine("```");
            }

            if (baselineUnavailableFiles.Count > 0)
            {
                sb.AppendLine($"> 注意：以下 {baselineUnavailableFiles.Count} 个文件基线缺失/不可信，未生成全量合成新增 Diff：{string.Join(", ", baselineUnavailableFiles.Take(20))}");
            }
        }

        return sb.ToString();
    }

    private async Task<(string UnifiedDiff, List<string> BaselineUnavailableFiles)> BuildNonGitBoundedDiffAsync(
        TaskItem task,
        VcsCandidateSnapshot candidate,
        int maxBytes,
        CancellationToken cancellationToken)
    {
        const int maxSingleFileBytes = 2 * 1024 * 1024;
        const long maxTotalReadBytes = 32 * 1024 * 1024;
        const int maxFilesToInspect = 200;

        IEnumerable<VcsFileEntry> entries = candidate.Files.Count > 0
            ? candidate.Files.Values.OrderBy(static f => f.RelativePath, StringComparer.OrdinalIgnoreCase)
            : candidate.ChangedPaths
                .OrderBy(static p => p, StringComparer.OrdinalIgnoreCase)
                .Select(static p => new VcsFileEntry
                {
                    RelativePath = p,
                    ChangeKind = VcsFileChangeKind.Modified
                });

        List<(string RelativePath, string? BaselineText, string? CandidateText, VcsFileChangeKind ChangeKind)> diffInputs = [];
        List<string> baselineUnavailableFiles = [];
        long totalReadBytes = 0;
        int inspected = 0;

        foreach (VcsFileEntry entry in entries)
        {
            cancellationToken.ThrowIfCancellationRequested();
            if (string.IsNullOrWhiteSpace(entry.RelativePath))
            {
                continue;
            }

            if (inspected >= maxFilesToInspect || totalReadBytes >= maxTotalReadBytes)
            {
                break;
            }

            inspected++;

            byte[]? baselineBytes = null;
            bool baselineUnavailable = false;
            if (entry.ChangeKind != VcsFileChangeKind.Added)
            {
                try
                {
                    baselineBytes = await _vcsProvider
                        .ExportBaselineBytesAsync(task, entry.RelativePath, cancellationToken)
                        .ConfigureAwait(false);
                }
                catch (InvalidOperationException)
                {
                    baselineBytes = null;
                    baselineUnavailable = true;
                    baselineUnavailableFiles.Add(entry.RelativePath);
                }

                if (!baselineUnavailable && baselineBytes is null && candidate.Files.Count > 0)
                {
                    baselineUnavailable = true;
                    baselineUnavailableFiles.Add(entry.RelativePath);
                }
            }
            byte[]? candidateBytes = entry.ChangeKind == VcsFileChangeKind.Deleted
                ? null
                : await _vcsProvider.ExportBytesAsync(task, entry.RelativePath, cancellationToken).ConfigureAwait(false);

            if (baselineBytes is not null)
            {
                totalReadBytes += baselineBytes.Length;
                if (baselineBytes.Length > maxSingleFileBytes)
                {
                    continue;
                }
            }

            if (candidateBytes is not null)
            {
                totalReadBytes += candidateBytes.Length;
                if (candidateBytes.Length > maxSingleFileBytes)
                {
                    continue;
                }
            }

            if (!VcsTextDiffBuilder.TryDecodeUtf8Text(baselineBytes, out string? baselineText) ||
                !VcsTextDiffBuilder.TryDecodeUtf8Text(candidateBytes, out string? candidateText))
            {
                continue;
            }

            VcsFileChangeKind effectiveKind = entry.ChangeKind;
            if (candidate.Files.Count == 0 && !baselineUnavailable)
            {
                if (baselineText is null && candidateText is not null)
                {
                    effectiveKind = VcsFileChangeKind.Added;
                }
                else if (baselineText is not null && candidateText is null)
                {
                    effectiveKind = VcsFileChangeKind.Deleted;
                }
            }

            diffInputs.Add((entry.RelativePath, baselineText, candidateText, effectiveKind));
        }

        return (VcsTextDiffBuilder.BuildBoundedUnifiedDiff(diffInputs, maxBytes), baselineUnavailableFiles);
    }

    private static string BuildDiffReviewPrompt(
        TaskItem task,
        VcsCandidateSnapshot candidate,
        string diffSummary,
        string verdictFilePath)
    {
        StringBuilder sb = new();
        sb.AppendLine($"你是独立代码 Diff 审查员，请只读审查工单 **#{task.Id}：{task.Title}** 的候选交付变更。");
        sb.AppendLine("- **只读硬约束**：严禁修改、新建或删除工作区内的任何代码或配置文件；严禁执行提交、变基或推送命令。");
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
        sb.AppendLine();
        sb.AppendLine("## 输出结论要求");
        sb.AppendLine($"请重点检查正确性、回归风险、未覆盖边界与测试缺口，并将 JSON 结论写入 `{verdictFilePath}`（或直接调用 `board_manage_governance(action=\"record_review\", taskId={task.Id}, verdict=...)`）：");
        sb.AppendLine("```json");
        sb.AppendLine("""{"verdict": "Passed" | "NeedsChanges", "summary": "简述结论", "findings": ["阻塞问题1"]}""");
        sb.AppendLine("```");
        return sb.ToString();
    }

    private sealed record ParsedDiffVerdict(Enum_ReviewVerdict Verdict, string Summary, IReadOnlyList<string> Findings);

    private static bool TryLoadVerdictFromFileOrSummary(
        string verdictFilePath,
        string? statusSummary,
        out ParsedDiffVerdict result)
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

        result = new ParsedDiffVerdict(Enum_ReviewVerdict.None, string.Empty, []);
        return false;
    }

    private static bool TryParseJsonVerdict(string rawText, out ParsedDiffVerdict result)
    {
        result = new ParsedDiffVerdict(Enum_ReviewVerdict.None, string.Empty, []);
        if (string.IsNullOrWhiteSpace(rawText))
        {
            return false;
        }

        string trimmed = rawText.Trim();
        int firstBrace = trimmed.IndexOf('{');
        int lastBrace = trimmed.LastIndexOf('}');
        if (firstBrace < 0 || lastBrace <= firstBrace)
        {
            return false;
        }

        string jsonSlice = trimmed[firstBrace..(lastBrace + 1)];
        try
        {
            using JsonDocument doc = JsonDocument.Parse(jsonSlice);
            JsonElement root = doc.RootElement;
            if (!root.TryGetProperty("verdict", out JsonElement verdictEl) || verdictEl.ValueKind != JsonValueKind.String)
            {
                return false;
            }

            string rawVerdict = verdictEl.GetString()?.Trim() ?? string.Empty;
            Enum_ReviewVerdict verdict = rawVerdict.ToLowerInvariant() switch
            {
                "passed" or "pass" or "approved" => Enum_ReviewVerdict.Passed,
                "needschanges" or "needs_changes" or "changes_requested" or "fail" or "failed" => Enum_ReviewVerdict.NeedsChanges,
                "blocked" => Enum_ReviewVerdict.Blocked,
                _ => Enum_ReviewVerdict.None
            };
            if (verdict == Enum_ReviewVerdict.None)
            {
                return false;
            }

            string summary = root.TryGetProperty("summary", out JsonElement sumEl) && sumEl.ValueKind == JsonValueKind.String
                ? sumEl.GetString()?.Trim() ?? string.Empty
                : string.Empty;
            List<string> findings = [];
            if (root.TryGetProperty("findings", out JsonElement findingsEl) && findingsEl.ValueKind == JsonValueKind.Array)
            {
                foreach (JsonElement item in findingsEl.EnumerateArray())
                {
                    if (item.ValueKind == JsonValueKind.String && !string.IsNullOrWhiteSpace(item.GetString()))
                    {
                        findings.Add(item.GetString()!.Trim());
                    }
                }
            }

            result = new ParsedDiffVerdict(verdict, summary, findings);
            return true;
        }
        catch
        {
            return false;
        }
    }
}

file static class StringSliceExtensions
{
    public static int LengthSafe(this string? s) => s?.Length ?? 0;
}
