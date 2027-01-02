using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

/// <summary>
/// 独立 Diff 审查 / 父单独立审计软超时阈值解析结果。
/// </summary>
public sealed record ReviewTimeoutResolution(
    int TimeoutSeconds,
    int BaseTimeoutSeconds,
    double Multiplier,
    string Source,
    string Reason);

/// <summary>
/// 独立 Diff 审查 / 父单独立审计超过软超时阈值时的结构化提醒载荷，
/// 用于在不截断审查会话的前提下通知开单会话注意超时情况并按需自助调节。
/// </summary>
public sealed record ReviewTimeoutNotification(
    long TaskId,
    long? ParentTaskId,
    string TaskTitle,
    string Phase,
    int? RoundNumber,
    int? MaxRounds,
    string? ReviewSessionId,
    string AdapterName,
    string Model,
    int ElapsedSeconds,
    int TimeoutSeconds,
    string TimeoutSource,
    string TimeoutReason,
    int ChangedFileCount,
    int DiffBytes,
    bool HasVisualAssets,
    int VisualEvidenceCount,
    bool CancelledByTimeout,
    int ReminderSequence = 1);

/// <summary>
/// VCS 中立的工单级独立审查与父单审计超时策略计算器：
/// 1) 优先采用工单显式设置的 <see cref="TaskItem.ReviewTimeoutSeconds"/>（支持审查进行中实时动态延长）；
/// 2) 未显式指定且启用 <see cref="IndependentDiffReviewConfig.AutoExtendTimeoutByTask"/> 时，
///    按改动文件数、Diff 体积、视觉资产/实图数量与父单子单数自动等比放宽超时阈值（封顶 3x，普通小单保持 1x 零额外等待）。
/// </summary>
public static class ReviewTimeoutPolicy
{
    public const int MAX_TASK_REVIEW_TIMEOUT_SECONDS = 86400;
    private const double MAX_AUTO_EXTEND_MULTIPLIER = 3.0;

    public static int? NormalizeOptionalReviewTimeoutSeconds(int? raw, string paramName = "reviewTimeoutSeconds")
    {
        if (!raw.HasValue || raw.Value == 0)
        {
            return null;
        }

        if (raw.Value < 0 || raw.Value > MAX_TASK_REVIEW_TIMEOUT_SECONDS)
        {
            throw new ArgumentOutOfRangeException(
                paramName,
                raw.Value,
                $"审查超时秒数须为 0（清除回退默认）或 1..{MAX_TASK_REVIEW_TIMEOUT_SECONDS} 之间的正整数，实际收到：{raw.Value}。");
        }

        return raw.Value;
    }

    public static ReviewTimeoutResolution ResolveEffectiveDiffReviewTimeout(
        TaskItem task,
        IndependentDiffReviewConfig cfg,
        int changedFileCount,
        int diffBytes,
        VisualAuditInspectionContext? visualContext = null)
    {
        ArgumentNullException.ThrowIfNull(task);
        ArgumentNullException.ThrowIfNull(cfg);

        int baseSec = Math.Max(1, cfg.TimeoutSeconds);
        if (task.ReviewTimeoutSeconds is > 0)
        {
            int explicitSec = Math.Min(task.ReviewTimeoutSeconds.Value, MAX_TASK_REVIEW_TIMEOUT_SECONDS);
            return new ReviewTimeoutResolution(
                TimeoutSeconds: explicitSec,
                BaseTimeoutSeconds: baseSec,
                Multiplier: (double)explicitSec / baseSec,
                Source: "task_override",
                Reason: $"工单 #{task.Id} 显式配置 reviewTimeoutSeconds={explicitSec}s");
        }

        if (!cfg.AutoExtendTimeoutByTask)
        {
            return new ReviewTimeoutResolution(
                TimeoutSeconds: baseSec,
                BaseTimeoutSeconds: baseSec,
                Multiplier: 1.0,
                Source: "repo_default",
                Reason: $"仓库默认 independentDiffReview.timeoutSeconds={baseSec}s");
        }

        return ComputeAutoExtendedResolution(
            baseSec,
            defaultConfigField: "independentDiffReview.timeoutSeconds",
            changedFileCount,
            diffBytes,
            subtaskCount: 0,
            visualContext);
    }

    public static ReviewTimeoutResolution ResolveEffectiveParentAuditTimeout(
        TaskItem parent,
        IndependentDiffReviewConfig cfg,
        int subtaskCount,
        int aggregatedFileCount,
        int diffBytes,
        VisualAuditInspectionContext? visualContext = null)
    {
        ArgumentNullException.ThrowIfNull(parent);
        ArgumentNullException.ThrowIfNull(cfg);

        int baseSec = cfg.AuditTimeoutSeconds > 0
            ? cfg.AuditTimeoutSeconds
            : Math.Max(300, cfg.TimeoutSeconds);
        if (parent.ReviewTimeoutSeconds is > 0)
        {
            int explicitSec = Math.Min(parent.ReviewTimeoutSeconds.Value, MAX_TASK_REVIEW_TIMEOUT_SECONDS);
            return new ReviewTimeoutResolution(
                TimeoutSeconds: explicitSec,
                BaseTimeoutSeconds: baseSec,
                Multiplier: (double)explicitSec / baseSec,
                Source: "task_override",
                Reason: $"父单 #{parent.Id} 显式配置 reviewTimeoutSeconds={explicitSec}s");
        }

        if (!cfg.AutoExtendTimeoutByTask)
        {
            return new ReviewTimeoutResolution(
                TimeoutSeconds: baseSec,
                BaseTimeoutSeconds: baseSec,
                Multiplier: 1.0,
                Source: "repo_default",
                Reason: $"仓库默认 independentDiffReview.auditTimeoutSeconds={baseSec}s");
        }

        return ComputeAutoExtendedResolution(
            baseSec,
            defaultConfigField: "independentDiffReview.auditTimeoutSeconds",
            aggregatedFileCount,
            diffBytes,
            subtaskCount,
            visualContext);
    }

    public static int SuggestNextTimeoutSeconds(int currentTimeoutSeconds, int elapsedSeconds)
    {
        int baseline = Math.Max(Math.Max(currentTimeoutSeconds, elapsedSeconds), 60);
        int proposed = (int)Math.Ceiling(baseline * 1.5);
        int roundedToMinute = ((proposed + 59) / 60) * 60;
        return Math.Clamp(Math.Max(roundedToMinute, baseline + 60), 60, MAX_TASK_REVIEW_TIMEOUT_SECONDS);
    }

    /// <summary>
    /// 估算 Diff 有效字节数：若 BoundedVcsDiffBuilder 因上限截断在末尾附带了原始字节统计
    /// （如 <c>&gt; Diff 共 378905 字节，已按 65536 字节截断。</c>），优先采用更大的原始字节数。
    /// </summary>
    public static int MeasureEffectiveDiffBytes(string? diffText)
    {
        if (string.IsNullOrEmpty(diffText))
        {
            return 0;
        }

        int utf8Bytes = System.Text.Encoding.UTF8.GetByteCount(diffText);
        const string marker = "> Diff 共 ";
        int markerIdx = diffText.LastIndexOf(marker, StringComparison.Ordinal);
        if (markerIdx >= 0)
        {
            int numStart = markerIdx + marker.Length;
            int numEnd = numStart;
            while (numEnd < diffText.Length && char.IsDigit(diffText[numEnd]))
            {
                numEnd++;
            }

            if (numEnd > numStart &&
                int.TryParse(diffText.AsSpan(numStart, numEnd - numStart), out int reportedBytes) &&
                reportedBytes > utf8Bytes)
            {
                return reportedBytes;
            }
        }

        return utf8Bytes;
    }

    private static ReviewTimeoutResolution ComputeAutoExtendedResolution(
        int baseSec,
        string defaultConfigField,
        int fileCount,
        int diffBytes,
        int subtaskCount,
        VisualAuditInspectionContext? visualContext)
    {
        double multiplier = 1.0;
        List<string> factors = [];

        if (fileCount >= 20 || diffBytes >= 192 * 1024)
        {
            multiplier += 1.0;
            factors.Add($"超大改动({fileCount}文件/{FormatKb(diffBytes)}) +100%");
        }
        else if (fileCount >= 12 || diffBytes >= 64 * 1024)
        {
            multiplier += 0.5;
            factors.Add($"大改动({fileCount}文件/{FormatKb(diffBytes)}) +50%");
        }
        else if (fileCount >= 6 || diffBytes >= 32 * 1024)
        {
            multiplier += 0.25;
            factors.Add($"中大改动({fileCount}文件/{FormatKb(diffBytes)}) +25%");
        }

        bool hasVisual = visualContext?.HasVisualAssets == true;
        int evidenceCount = visualContext?.EvidenceFiles.Count ?? 0;
        if (hasVisual)
        {
            double visualBoost = evidenceCount >= 4 ? 0.75 : 0.5;
            multiplier += visualBoost;
            factors.Add(evidenceCount > 0
                ? $"视觉资产实图核验({evidenceCount}张图) +{(int)(visualBoost * 100)}%"
                : $"视觉资产核验 +{(int)(visualBoost * 100)}%");
        }

        if (subtaskCount >= 6)
        {
            multiplier += 0.5;
            factors.Add($"多子单聚合({subtaskCount}子单) +50%");
        }
        else if (subtaskCount >= 3)
        {
            multiplier += 0.25;
            factors.Add($"多子单聚合({subtaskCount}子单) +25%");
        }

        if (factors.Count == 0)
        {
            return new ReviewTimeoutResolution(
                TimeoutSeconds: baseSec,
                BaseTimeoutSeconds: baseSec,
                Multiplier: 1.0,
                Source: "repo_default",
                Reason: $"仓库默认 {defaultConfigField}={baseSec}s");
        }

        double clampedMultiplier = Math.Min(multiplier, MAX_AUTO_EXTEND_MULTIPLIER);
        int effectiveSec = Math.Min(
            MAX_TASK_REVIEW_TIMEOUT_SECONDS,
            Math.Max(baseSec, (int)Math.Ceiling(baseSec * clampedMultiplier)));
        return new ReviewTimeoutResolution(
            TimeoutSeconds: effectiveSec,
            BaseTimeoutSeconds: baseSec,
            Multiplier: clampedMultiplier,
            Source: "auto_extended",
            Reason: $"基线 {baseSec}s × {clampedMultiplier:0.##}（{string.Join("，", factors)}）");
    }

    private static string FormatKb(int bytes)
    {
        if (bytes <= 0)
        {
            return "0KB";
        }

        double kb = bytes / 1024.0;
        return kb >= 10 ? $"{kb:0}KB" : $"{kb:0.#}KB";
    }
}
