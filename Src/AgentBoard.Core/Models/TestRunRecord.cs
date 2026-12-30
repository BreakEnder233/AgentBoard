using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Services;

namespace AgentBoard.Core.Models;

public sealed class TestRunFailedCaseSummary
{
    public required string SuiteKey { get; init; }
    public required string CaseName { get; init; }
    public string? ErrorFirstLine { get; init; }

    public string CaseKey => TestProfilerService.BuildFlakyCaseKey(SuiteKey, CaseName);

    public string DisplayName =>
        string.IsNullOrWhiteSpace(SuiteKey) || string.Equals(SuiteKey, "default", StringComparison.OrdinalIgnoreCase)
            ? CaseName
            : $"{SuiteKey}.{CaseName}";
}

public sealed partial class TestRunRecord
{
    public const int DEFAULT_FAILURE_DIAGNOSTIC_MAX_BYTES = 1536;
    public const int MAX_FAILED_CASES_TOP = 10;
    public const int MAX_FAILED_CASE_LINE_CHARS = 140;
    public const int MAX_COMPILE_ERROR_LINES = 5;
    public const int MAX_TAIL_DIAGNOSTIC_BYTES = 600;

    public required string RunId { get; init; }
    public required long TaskId { get; init; }
    public required string TaskTitle { get; init; }
    public required Enum_TestRunKind Kind { get; init; }
    public required string VerifyPreset { get; init; }
    public string? Filter { get; init; }
    public required string WorkingDirectory { get; init; }
    public required int Priority { get; init; }
    public required Enum_TestRunStatus Status { get; init; }
    public int QueuePosition { get; init; }
    public int TotalStepCount { get; init; }
    public int CompletedStepCount { get; init; }
    public int CurrentStepIndex { get; init; }
    public string? CurrentStepCommand { get; init; }
    public DateTimeOffset? CurrentStepStartedAtUtc { get; init; }
    public long? EstimatedTotalMs { get; init; }
    public long? EstimatedRemainingMs { get; init; }
    public string? CommitHash { get; init; }
    public string? TreeHash { get; init; }
    public bool ReusableForMerge { get; init; }
    public required DateTimeOffset EnqueuedAtUtc { get; init; }
    public DateTimeOffset? StartedAtUtc { get; init; }
    public DateTimeOffset? CompletedAtUtc { get; init; }
    public string? Summary { get; init; }
    public string? ErrorMessage { get; init; }
    public string? LogFilePath { get; init; }
    public IReadOnlyList<TestRunStepResult> Steps { get; init; } = [];
    public IReadOnlyList<TestRunStepPlanItem> PlannedSteps { get; init; } = [];
    public IReadOnlyList<TestDiagnosticItem> Diagnostics { get; init; } = [];
    public TestRunProfileSummary? Profile { get; init; }
    public IReadOnlyList<TestRunFailedCaseSummary> FailedCases { get; init; } = [];
    public bool HasCompileError { get; init; }
    public bool AllFailuresKnownFlakyPriorToRun { get; init; }
    public IReadOnlyList<string> PriorFlakyMatchedCases { get; init; } = [];

    public TestRunRecord WithFailureAnalysis(
        IReadOnlyList<TestRunFailedCaseSummary> failedCases,
        bool hasCompileError,
        bool allFailuresKnownFlakyPriorToRun,
        IReadOnlyList<string> priorFlakyMatchedCases)
    {
        return new TestRunRecord
        {
            RunId = RunId,
            TaskId = TaskId,
            TaskTitle = TaskTitle,
            Kind = Kind,
            VerifyPreset = VerifyPreset,
            Filter = Filter,
            WorkingDirectory = WorkingDirectory,
            Priority = Priority,
            Status = Status,
            QueuePosition = QueuePosition,
            TotalStepCount = TotalStepCount,
            CompletedStepCount = CompletedStepCount,
            CurrentStepIndex = CurrentStepIndex,
            CurrentStepCommand = CurrentStepCommand,
            CurrentStepStartedAtUtc = CurrentStepStartedAtUtc,
            EstimatedTotalMs = EstimatedTotalMs,
            EstimatedRemainingMs = EstimatedRemainingMs,
            CommitHash = CommitHash,
            TreeHash = TreeHash,
            ReusableForMerge = ReusableForMerge,
            EnqueuedAtUtc = EnqueuedAtUtc,
            StartedAtUtc = StartedAtUtc,
            CompletedAtUtc = CompletedAtUtc,
            Summary = Summary,
            ErrorMessage = ErrorMessage,
            LogFilePath = LogFilePath,
            Steps = Steps,
            PlannedSteps = PlannedSteps,
            Diagnostics = Diagnostics,
            Profile = Profile,
            FailedCases = failedCases,
            HasCompileError = hasCompileError,
            AllFailuresKnownFlakyPriorToRun = allFailuresKnownFlakyPriorToRun,
            PriorFlakyMatchedCases = priorFlakyMatchedCases
        };
    }

    /// <summary>
    /// 面向 <c>fix_tests</c> 步骤的三档安全降级诊断提纯（总字节封顶 &lt;= 1.5 KB，且三档均强制附带完整日志路径）：
    /// 档位 1：有结构化 <see cref="FailedCases"/> -&gt; 失败步标签 + 退出码 + Top 10 用例名与首行报错（单条 &lt;= 140 字）；
    /// 档位 2：无 <see cref="FailedCases"/> 但 <see cref="HasCompileError"/> -&gt; 前 5 条编译报错行；
    /// 档位 3：兜底（进程崩溃/超时等）-&gt; 尾部非空诊断行（&lt;= 600 B）。
    /// </summary>
    public string BuildFailureDiagnosticSummary(int maxBytes = DEFAULT_FAILURE_DIAGNOSTIC_MAX_BYTES)
    {
        int effectiveMaxBytes = Math.Max(128, maxBytes);
        string logPathText = string.IsNullOrWhiteSpace(LogFilePath) ? "(未落盘)" : LogFilePath.Trim();
        string footerLine = $"完整日志：{logPathText}";

        List<TestRunStepResult> failedSteps = Steps.Where(static s => !s.Succeeded).ToList();
        string stepHeader = BuildFailedStepHeader(failedSteps);

        List<string> bodyLines = [];
        if (FailedCases.Count > 0)
        {
            if (!string.IsNullOrEmpty(stepHeader))
            {
                bodyLines.Add($"失败步骤：{stepHeader}");
            }

            bodyLines.Add($"失败用例（Top {Math.Min(FailedCases.Count, MAX_FAILED_CASES_TOP)}）：");
            foreach (TestRunFailedCaseSummary fc in FailedCases.Take(MAX_FAILED_CASES_TOP))
            {
                string firstLine = ExtractFirstErrorLine(fc.ErrorFirstLine, MAX_FAILED_CASE_LINE_CHARS) ?? string.Empty;
                string entry = string.IsNullOrEmpty(firstLine)
                    ? $"- {fc.DisplayName}"
                    : $"- {fc.DisplayName}: {firstLine}";
                bodyLines.Add(TruncateChars(entry, MAX_FAILED_CASE_LINE_CHARS));
            }
        }
        else if (HasCompileError)
        {
            if (!string.IsNullOrEmpty(stepHeader))
            {
                bodyLines.Add($"失败步骤：{stepHeader}（编译错误）");
            }
            else
            {
                bodyLines.Add("失败原因：编译错误");
            }

            IReadOnlyList<string> compileLines = ExtractCompileErrorLines(Steps, ErrorMessage, fullLogText: null, MAX_COMPILE_ERROR_LINES);
            if (compileLines.Count > 0)
            {
                foreach (string line in compileLines)
                {
                    bodyLines.Add($"- {TruncateChars(line, 180)}");
                }
            }
            else if (!string.IsNullOrWhiteSpace(ErrorMessage ?? Summary))
            {
                bodyLines.Add($"- {TruncateChars(CollapseSingleLine(ErrorMessage ?? Summary!), 180)}");
            }
        }
        else
        {
            if (!string.IsNullOrEmpty(stepHeader))
            {
                bodyLines.Add($"失败步骤：{stepHeader}");
            }
            else if (!string.IsNullOrWhiteSpace(ErrorMessage ?? Summary))
            {
                bodyLines.Add($"失败原因：{TruncateChars(CollapseSingleLine(ErrorMessage ?? Summary!), 180)}");
            }

            string tailSource = failedSteps
                .Select(static s => s.OutputSnippet)
                .LastOrDefault(static t => !string.IsNullOrWhiteSpace(t))
                ?? ErrorMessage
                ?? Summary
                ?? string.Empty;

            string tailDiag = ExtractTailDiagnosticLines(tailSource, MAX_TAIL_DIAGNOSTIC_BYTES);
            if (!string.IsNullOrWhiteSpace(tailDiag))
            {
                bodyLines.Add("尾部诊断：");
                bodyLines.Add(tailDiag);
            }
        }

        string bodyText = string.Join('\n', bodyLines).TrimEnd();
        return CombineWithFooterWithinByteLimit(bodyText, footerLine, effectiveMaxBytes);
    }

    public static bool DetectHasCompileError(
        IReadOnlyList<TestRunStepResult>? steps,
        string? errorMessage = null,
        string? fullLogText = null)
    {
        return ExtractCompileErrorLines(steps, errorMessage, fullLogText, maxLines: 1).Count > 0;
    }

    public static IReadOnlyList<string> ExtractCompileErrorLines(
        IReadOnlyList<TestRunStepResult>? steps,
        string? errorMessage = null,
        string? fullLogText = null,
        int maxLines = MAX_COMPILE_ERROR_LINES)
    {
        int cap = Math.Max(1, maxLines);
        List<string> results = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);

        void ScanText(string? text, bool allowGenericErrorPrefix)
        {
            if (string.IsNullOrWhiteSpace(text) || results.Count >= cap)
            {
                return;
            }

            foreach (string rawLine in text.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
            {
                string trimmed = rawLine.Trim();
                if (string.IsNullOrEmpty(trimmed))
                {
                    continue;
                }

                bool matched = ExplicitCompilerErrorCodeRegex().IsMatch(trimmed)
                    || RustCompilerErrorRegex().IsMatch(trimmed)
                    || FileLocationCompileErrorRegex().IsMatch(trimmed)
                    || (allowGenericErrorPrefix && GenericCompileErrorPrefixRegex().IsMatch(trimmed));

                if (matched && seen.Add(trimmed))
                {
                    results.Add(trimmed);
                    if (results.Count >= cap)
                    {
                        return;
                    }
                }
            }
        }

        bool anyStepHasStructuredTestReport = false;
        if (steps is not null)
        {
            foreach (TestRunStepResult step in steps)
            {
                bool stepHasParsedCases = step.CollectedReport is { Cases.Count: > 0 };
                if (stepHasParsedCases)
                {
                    anyStepHasStructuredTestReport = true;
                }

                if (step.Succeeded || stepHasParsedCases)
                {
                    // 已成功步骤或已成功运行并产出结构化用例报告的步骤不视为编译失败，
                    // 防止断言文本中出现 "error:" / "error CS..." 字样触发误判。
                    continue;
                }

                ScanText(step.OutputSnippet, allowGenericErrorPrefix: true);
                if (results.Count >= cap)
                {
                    return results;
                }
            }
        }

        if (!anyStepHasStructuredTestReport)
        {
            ScanText(errorMessage, allowGenericErrorPrefix: false);
            if (results.Count < cap)
            {
                ScanText(fullLogText, allowGenericErrorPrefix: false);
            }
        }

        return results;
    }

    public static string? ExtractFirstErrorLine(string? rawError, int maxChars = MAX_FAILED_CASE_LINE_CHARS)
    {
        if (string.IsNullOrWhiteSpace(rawError))
        {
            return null;
        }

        foreach (string line in rawError.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            string trimmed = line.Trim();
            if (!string.IsNullOrEmpty(trimmed))
            {
                return TruncateChars(trimmed, maxChars);
            }
        }

        return null;
    }

    private static string BuildFailedStepHeader(List<TestRunStepResult> failedSteps)
    {
        if (failedSteps.Count == 0)
        {
            return string.Empty;
        }

        return string.Join(
            "；",
            failedSteps.Take(3).Select(static s =>
            {
                string label = TestStepLabelHelper.BuildShortLabel(s.Command);
                return $"{label} (exit={s.ExitCode})";
            }));
    }

    private static string ExtractTailDiagnosticLines(string rawText, int maxBytes)
    {
        if (string.IsNullOrWhiteSpace(rawText) || maxBytes <= 0)
        {
            return string.Empty;
        }

        List<string> nonEmptyLines = rawText
            .Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries)
            .Select(static l => l.Trim())
            .Where(static l => !string.IsNullOrEmpty(l))
            .ToList();
        if (nonEmptyLines.Count == 0)
        {
            return string.Empty;
        }

        Stack<string> selected = new();
        int usedBytes = 0;
        for (int i = nonEmptyLines.Count - 1; i >= 0; i--)
        {
            string line = nonEmptyLines[i];
            int lineBytes = Encoding.UTF8.GetByteCount(line);
            int separatorBytes = selected.Count > 0 ? 1 : 0;

            if (usedBytes + separatorBytes + lineBytes <= maxBytes)
            {
                selected.Push(line);
                usedBytes += separatorBytes + lineBytes;
            }
            else
            {
                if (selected.Count == 0)
                {
                    selected.Push(TruncateUtf8Tail(line, maxBytes));
                }
                break;
            }
        }

        return string.Join('\n', selected);
    }

    private static string CombineWithFooterWithinByteLimit(string bodyText, string footerLine, int maxBytes)
    {
        string combined = string.IsNullOrEmpty(bodyText)
            ? footerLine
            : $"{bodyText}\n{footerLine}";
        if (Encoding.UTF8.GetByteCount(combined) <= maxBytes)
        {
            return combined;
        }

        int footerBytes = Encoding.UTF8.GetByteCount(footerLine);
        if (footerBytes >= maxBytes)
        {
            return TruncateUtf8Prefix(footerLine, maxBytes);
        }

        const string ellipsisBreak = "\n…\n";
        int overhead = Encoding.UTF8.GetByteCount(ellipsisBreak) + footerBytes;
        int allowedBodyBytes = maxBytes - overhead;
        if (allowedBodyBytes <= 0)
        {
            return footerLine;
        }

        string trimmedBody = TruncateUtf8Prefix(bodyText, allowedBodyBytes).TrimEnd();
        return string.IsNullOrEmpty(trimmedBody)
            ? footerLine
            : $"{trimmedBody}{ellipsisBreak}{footerLine}";
    }

    private static string CollapseSingleLine(string text)
    {
        return string.Join(' ', text.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries).Select(static l => l.Trim()));
    }

    private static string TruncateChars(string text, int maxChars)
    {
        if (maxChars <= 0 || string.IsNullOrEmpty(text) || text.Length <= maxChars)
        {
            return text;
        }

        return maxChars == 1 ? "…" : text[..(maxChars - 1)] + "…";
    }

    private static string TruncateUtf8Prefix(string text, int maxBytes)
    {
        if (maxBytes <= 0 || string.IsNullOrEmpty(text))
        {
            return string.Empty;
        }

        if (Encoding.UTF8.GetByteCount(text) <= maxBytes)
        {
            return text;
        }

        StringBuilder sb = new();
        Span<char> runeChars = stackalloc char[2];
        int bytes = 0;
        foreach (Rune rune in text.EnumerateRunes())
        {
            int runeBytes = rune.Utf8SequenceLength;
            if (bytes + runeBytes > maxBytes)
            {
                break;
            }

            int written = rune.EncodeToUtf16(runeChars);
            sb.Append(runeChars[..written]);
            bytes += runeBytes;
        }

        return sb.ToString();
    }

    private static string TruncateUtf8Tail(string text, int maxBytes)
    {
        if (maxBytes <= 0 || string.IsNullOrEmpty(text))
        {
            return string.Empty;
        }

        if (Encoding.UTF8.GetByteCount(text) <= maxBytes)
        {
            return text;
        }

        List<Rune> runes = [];
        foreach (Rune rune in text.EnumerateRunes())
        {
            runes.Add(rune);
        }

        int bytes = 0;
        int startIndex = runes.Count;
        for (int i = runes.Count - 1; i >= 0; i--)
        {
            int runeBytes = runes[i].Utf8SequenceLength;
            if (bytes + runeBytes > maxBytes)
            {
                break;
            }

            bytes += runeBytes;
            startIndex = i;
        }

        StringBuilder sb = new();
        Span<char> runeChars = stackalloc char[2];
        for (int i = startIndex; i < runes.Count; i++)
        {
            int written = runes[i].EncodeToUtf16(runeChars);
            sb.Append(runeChars[..written]);
        }

        return sb.ToString();
    }

    [GeneratedRegex(@"\b(?:fatal\s+)?error\s+(?:CS|FS|VB|MSB|NU|NETSDK|TS|C|LNK)\d+\s*:", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex ExplicitCompilerErrorCodeRegex();

    [GeneratedRegex(@"^\s*error\[E\d+\]\s*:", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex RustCompilerErrorRegex();

    [GeneratedRegex(@"^[^\r\n]+?(?:\(\d+(?:,\d+){0,3}\)|:\d+(?::\d+)?)\s*:\s*(?:fatal\s+)?error(?:\s+[A-Za-z]+\d+)?\s*:", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex FileLocationCompileErrorRegex();

    [GeneratedRegex(@"^\s*(?:fatal\s+)?error\s*:", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex GenericCompileErrorPrefixRegex();
}
