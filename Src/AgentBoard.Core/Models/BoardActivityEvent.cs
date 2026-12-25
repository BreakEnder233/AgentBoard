using System.Text.RegularExpressions;

namespace AgentBoard.Core.Models;

public static class BoardActivityActorKinds
{
    public const string HUMAN = "human";
    public const string AGENT = "agent";
    public const string CLI = "cli";
    public const string WORKFLOW = "workflow";
    public const string SYSTEM = "system";

    public static string Normalize(string? raw)
    {
        return (raw ?? string.Empty).Trim().ToLowerInvariant() switch
        {
            HUMAN or "user" => HUMAN,
            AGENT => AGENT,
            CLI => CLI,
            WORKFLOW => WORKFLOW,
            _ => SYSTEM
        };
    }
}

public static class BoardActivityTargetTypes
{
    public const string TASK = "task";
    public const string PLAN = "plan";
    public const string SCOPE = "scope";
    public const string REVIEW = "review";
    public const string TEST = "test";
    public const string WORKFLOW_STEP = "workflow_step";
    public const string FILE = "file";
    public const string CHECKPOINT = "checkpoint";

    public static string Normalize(string? raw)
    {
        return (raw ?? string.Empty).Trim().ToLowerInvariant() switch
        {
            TASK => TASK,
            PLAN => PLAN,
            SCOPE => SCOPE,
            REVIEW => REVIEW,
            TEST => TEST,
            WORKFLOW_STEP or "workflowstep" or "workflow" => WORKFLOW_STEP,
            FILE => FILE,
            CHECKPOINT => CHECKPOINT,
            _ => TASK
        };
    }
}

/// <summary>
/// 结构化看板活动事件（SSE board_activity 负载，遵循 agentboard.collab/1 轻量隐私安全契约）。
/// 严禁携带大文档正文、API 密钥或完整本机绝对路径。
/// </summary>
public sealed class BoardActivityEvent
{
    public long Seq { get; set; }
    public string RepoId { get; set; } = string.Empty;
    public long? TaskId { get; set; }
    public long? Revision { get; set; }
    public string ActorKind { get; set; } = BoardActivityActorKinds.SYSTEM;
    public string EventKind { get; set; } = string.Empty;
    public string TargetType { get; set; } = BoardActivityTargetTypes.TASK;
    public string? TargetId { get; set; }
    public string Summary { get; set; } = string.Empty;
    public DateTimeOffset AtUtc { get; set; } = DateTimeOffset.UtcNow;
}

public sealed record BoardActivityReplayResult(
    IReadOnlyList<BoardActivityEvent> Events,
    bool ResyncRequired,
    long LatestSeq,
    long OldestBufferedSeq);

public sealed record BoardSseMessage(
    BoardActivityEvent? Activity,
    string LegacyReason,
    DateTimeOffset AtUtc);

/// <summary>
/// SSE 活动事件隐私与体积清洗器：剥离/脱敏绝对路径、凭据密钥与超长文本。
/// </summary>
public static partial class BoardActivitySanitizer
{
    public const int MAX_SUMMARY_LENGTH = 200;
    public const int MAX_TARGET_ID_LENGTH = 120;
    public const int MAX_EVENT_KIND_LENGTH = 80;
    public const int MAX_REPO_ID_LENGTH = 120;

    public static BoardActivityEvent Sanitize(BoardActivityEvent input)
    {
        ArgumentNullException.ThrowIfNull(input);

        return new BoardActivityEvent
        {
            Seq = input.Seq,
            RepoId = TruncateSingleLine(input.RepoId, MAX_REPO_ID_LENGTH),
            TaskId = input.TaskId is > 0 ? input.TaskId : null,
            Revision = input.Revision is > 0 ? input.Revision : null,
            ActorKind = BoardActivityActorKinds.Normalize(input.ActorKind),
            EventKind = TruncateSingleLine(
                string.IsNullOrWhiteSpace(input.EventKind) ? "board_changed" : input.EventKind,
                MAX_EVENT_KIND_LENGTH),
            TargetType = BoardActivityTargetTypes.Normalize(input.TargetType),
            TargetId = SanitizeTargetId(input.TargetId),
            Summary = SanitizeText(input.Summary, MAX_SUMMARY_LENGTH),
            AtUtc = input.AtUtc == default ? DateTimeOffset.UtcNow : input.AtUtc
        };
    }

    public static string? SanitizeTargetId(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        string trimmed = CollapseWhitespace(raw);
        if (LooksLikeAbsolutePath(trimmed))
        {
            string fileName = ExtractSafeBaseName(trimmed);
            trimmed = string.IsNullOrWhiteSpace(fileName) ? "[path]" : fileName;
        }

        string cleaned = RedactSensitiveContent(trimmed);
        return TruncateSingleLine(cleaned, MAX_TARGET_ID_LENGTH);
    }

    public static string SanitizeText(string? raw, int maxLength = MAX_SUMMARY_LENGTH)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return string.Empty;
        }

        string collapsed = CollapseWhitespace(raw);
        string redacted = RedactSensitiveContent(collapsed);
        return TruncateSingleLine(redacted, maxLength);
    }

    private static string RedactSensitiveContent(string text)
    {
        string result = KeyValueSecretRegex().Replace(text, "$1=[redacted]");
        result = BearerTokenRegex().Replace(result, "Bearer [redacted]");
        result = KnownApiKeyRegex().Replace(result, "[redacted]");
        result = WindowsDrivePathRegex().Replace(result, "[path]");
        result = WindowsUncPathRegex().Replace(result, "[path]");
        result = PosixAbsolutePathRegex().Replace(result, "$1[path]");
        return result;
    }

    private static bool LooksLikeAbsolutePath(string value)
    {
        return WindowsDrivePathExactRegex().IsMatch(value)
            || value.StartsWith("\\\\", StringComparison.Ordinal)
            || PosixAbsolutePathExactRegex().IsMatch(value);
    }

    private static string ExtractSafeBaseName(string absolutePath)
    {
        string normalized = absolutePath.TrimEnd('\\', '/');
        int idx = normalized.LastIndexOfAny(['\\', '/']);
        if (idx < 0 || idx >= normalized.Length - 1)
        {
            return string.Empty;
        }

        string baseName = normalized[(idx + 1)..];
        return baseName.Contains(':') ? string.Empty : baseName;
    }

    private static string CollapseWhitespace(string raw)
    {
        return WhitespaceRegex().Replace(raw, " ").Trim();
    }

    private static string TruncateSingleLine(string? value, int maxLength)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return string.Empty;
        }

        string normalized = CollapseWhitespace(value);
        if (normalized.Length <= maxLength)
        {
            return normalized;
        }

        return maxLength <= 1
            ? normalized[..maxLength]
            : $"{normalized[..(maxLength - 1)]}…";
    }

    [GeneratedRegex(@"\s+")]
    private static partial Regex WhitespaceRegex();

    [GeneratedRegex(@"(?i)\b(api[_-]?key|access[_-]?token|auth[_-]?token|csrf[_-]?token|refresh[_-]?token|secret|password|passwd|private[_-]?key)\s*[:=]\s*""?[^\s""',;}{]+""?")]
    private static partial Regex KeyValueSecretRegex();

    [GeneratedRegex(@"(?i)\bBearer\s+[A-Za-z0-9._~+/=-]{8,}")]
    private static partial Regex BearerTokenRegex();

    [GeneratedRegex(@"\b(?:sk-[A-Za-z0-9_-]{12,}|ghp_[A-Za-z0-9]{12,}|gho_[A-Za-z0-9]{12,}|github_pat_[A-Za-z0-9_]{12,}|AIza[A-Za-z0-9_-]{16,}|AKIA[A-Z0-9]{12,}|xox[baprs]-[A-Za-z0-9-]{10,})\b")]
    private static partial Regex KnownApiKeyRegex();

    [GeneratedRegex(@"(?<![A-Za-z0-9])[A-Za-z]:(?:\\|/)[^\s""'`<>|;,)\]]*")]
    private static partial Regex WindowsDrivePathRegex();

    [GeneratedRegex(@"^[A-Za-z]:(?:\\|/)")]
    private static partial Regex WindowsDrivePathExactRegex();

    [GeneratedRegex(@"\\\\[A-Za-z0-9_.-]+\\[^\s""'`<>|;,)\]]+")]
    private static partial Regex WindowsUncPathRegex();

    [GeneratedRegex(@"(^|[\s""'`(\[:,=])/(?:Users|home|var|etc|tmp|opt|mnt|Volumes|root|private|usr|srv|Library|Applications)/[^\s""'`<>|;,)\]]*")]
    private static partial Regex PosixAbsolutePathRegex();

    [GeneratedRegex(@"^/(?:Users|home|var|etc|tmp|opt|mnt|Volumes|root|private|usr|srv|Library|Applications)/")]
    private static partial Regex PosixAbsolutePathExactRegex();
}
