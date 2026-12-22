using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Core.Services;

/// <summary>
/// VCS 中立的纯文本增量 Diff 构建器（供 Git / SVN / Directory 全部隔离与原地备份形态共用）：
/// 1) <see cref="ComputeAddedLines"/> 基于 Myers 最短编辑路径（超复杂度阈值自动降级为行频次差值）精确提取相对基线的新增行；
/// 2) <see cref="BuildBoundedUnifiedDiff"/> 输出标准 Unified Diff（<c>--- a/...</c>、<c>+++ b/...</c>、<c>@@ ... @@</c>），
///    自动跳过二进制/含 NUL 字节文件，并严格按 UTF-8 字节上限安全截断。
/// </summary>
public static partial class VcsTextDiffBuilder
{
    private const int MAX_MYERS_EDIT_DISTANCE = 2048;
    private const int BINARY_SNIFF_BYTES = 8192;
    private const string TRUNCATION_NOTICE = "\n... (diff truncated)";

    private enum DiffOpKind : byte
    {
        Equal = 0,
        Delete = 1,
        Insert = 2
    }

    private readonly record struct DiffOp(DiffOpKind Kind, string Line, int OldLineNo, int NewLineNo);

    /// <summary>
    /// 判断字节数组是否疑似二进制内容（在前 8KB 窗口内包含 NUL 字节）。
    /// </summary>
    public static bool IsLikelyBinary(byte[]? bytes)
    {
        if (bytes is null || bytes.Length == 0)
        {
            return false;
        }

        int inspectLen = Math.Min(bytes.Length, BINARY_SNIFF_BYTES);
        for (int i = 0; i < inspectLen; i++)
        {
            if (bytes[i] == 0)
            {
                return true;
            }
        }

        return false;
    }

    /// <summary>
    /// 判断文本内容是否包含 NUL 字符（二进制误解码痕迹）。
    /// </summary>
    public static bool ContainsNullChar(string? text)
    {
        return !string.IsNullOrEmpty(text) && text.IndexOf('\0') >= 0;
    }

    /// <summary>
    /// 尝试将原始字节解码为 UTF-8 文本；若包含 NUL 字节则判定为二进制并返回 <c>false</c>。
    /// <c>bytes == null</c> 视为文件不存在（返回 <c>true</c> 且 <c>text = null</c>）。
    /// </summary>
    public static bool TryDecodeUtf8Text(byte[]? bytes, out string? text)
    {
        if (bytes is null)
        {
            text = null;
            return true;
        }

        if (IsLikelyBinary(bytes))
        {
            text = null;
            return false;
        }

        text = bytes.Length == 0 ? string.Empty : Encoding.UTF8.GetString(bytes);
        if (ContainsNullChar(text))
        {
            text = null;
            return false;
        }

        return true;
    }

    /// <summary>
    /// 精确提取 <paramref name="candidateText"/> 相对 <paramref name="baselineText"/> 真正新增的行。
    /// <paramref name="baselineText"/> 为 <c>null</c> 时视为新建文件（返回全部候选行）；
    /// 当编辑距离超过保护上限时自动降级为行频次差值，严禁将未改动的既有行全部计为新增。
    /// </summary>
    public static IReadOnlyList<string> ComputeAddedLines(string? baselineText, string? candidateText)
    {
        if (candidateText is null)
        {
            return [];
        }

        string[] candLines = SplitLines(candidateText);
        if (candLines.Length == 0)
        {
            return [];
        }

        if (baselineText is null)
        {
            return candLines;
        }

        string[] baseLines = SplitLines(baselineText);
        if (baseLines.Length == 0)
        {
            return candLines;
        }

        (int prefix, int baseEnd, int candEnd) = TrimCommonAffixes(baseLines, candLines);
        int remBase = baseEnd - prefix + 1;
        int remCand = candEnd - prefix + 1;

        if (remCand <= 0)
        {
            return [];
        }

        if (remBase <= 0)
        {
            List<string> pureAdded = new(remCand);
            for (int j = prefix; j <= candEnd; j++)
            {
                pureAdded.Add(candLines[j]);
            }

            return pureAdded;
        }

        if (TryComputeMyersEditScript(baseLines, prefix, remBase, candLines, prefix, remCand, out List<DiffOp> ops))
        {
            List<string> added = [];
            foreach (DiffOp op in ops)
            {
                if (op.Kind == DiffOpKind.Insert)
                {
                    added.Add(op.Line);
                }
            }

            return added;
        }

        // 超过 Myers 编辑距离上限时安全降级为多重集合行频次差值，避免把既有未改动行计为新增。
        Dictionary<string, int> baseCounts = new(StringComparer.Ordinal);
        for (int i = prefix; i <= baseEnd; i++)
        {
            string line = baseLines[i];
            baseCounts[line] = baseCounts.TryGetValue(line, out int count) ? count + 1 : 1;
        }

        List<string> fallbackAdded = [];
        for (int j = prefix; j <= candEnd; j++)
        {
            string line = candLines[j];
            if (baseCounts.TryGetValue(line, out int count) && count > 0)
            {
                baseCounts[line] = count - 1;
            }
            else
            {
                fallbackAdded.Add(line);
            }
        }

        return fallbackAdded;
    }

    /// <summary>
    /// 基于文件基线/候选文本生成带文件名头与上下文化 Hunk 的标准 Unified Diff，
    /// 自动跳过二进制或含 NUL 字节的文件，并严格按 UTF-8 <paramref name="maxBytes"/> 截断。
    /// </summary>
    public static string BuildBoundedUnifiedDiff(
        IReadOnlyList<(string RelativePath, string? BaselineText, string? CandidateText, VcsFileChangeKind ChangeKind)> files,
        int maxBytes,
        int contextLines = 3)
    {
        if (files is null || files.Count == 0 || maxBytes <= 0)
        {
            return string.Empty;
        }

        int effectiveContext = Math.Max(0, contextLines);
        int softStopChars = Math.Max(maxBytes + 4096, maxBytes * 2);
        StringBuilder sb = new();
        int accumulatedBytes = 0;
        bool stoppedEarly = false;

        foreach ((string rawPath, string? baselineText, string? candidateText, VcsFileChangeKind changeKind) in files)
        {
            if (string.IsNullOrWhiteSpace(rawPath))
            {
                continue;
            }

            if (ContainsNullChar(baselineText) || ContainsNullChar(candidateText))
            {
                continue;
            }

            string normalizedPath = ScopePathMatcher.NormalizePath(rawPath, allowTrailingSlash: false);
            if (string.IsNullOrEmpty(normalizedPath))
            {
                normalizedPath = rawPath.Replace('\\', '/');
            }

            string fileDiff = BuildSingleFileUnifiedDiff(normalizedPath, baselineText, candidateText, changeKind, effectiveContext, softStopChars);
            if (string.IsNullOrEmpty(fileDiff))
            {
                continue;
            }

            if (sb.Length > 0)
            {
                sb.Append('\n');
                accumulatedBytes += 1;
            }

            sb.Append(fileDiff);
            accumulatedBytes += Encoding.UTF8.GetByteCount(fileDiff);

            if (accumulatedBytes > maxBytes)
            {
                stoppedEarly = true;
                break;
            }
        }

        if (sb.Length == 0)
        {
            return string.Empty;
        }

        string raw = sb.ToString();
        if (!stoppedEarly && Encoding.UTF8.GetByteCount(raw) <= maxBytes)
        {
            return raw;
        }

        return TruncateUtf8WithNotice(raw, maxBytes);
    }

    /// <summary>
    /// 从标准 Unified Diff 文本中解析全部 <c>@@ -a,b +c,d @@</c> hunk 头并输出每段变动行区间
    /// （如 <c>"12-18"</c>、<c>"42"</c>；纯删除 hunk 输出 <c>"-a-b"</c> 或 <c>"-a"</c>）。
    /// </summary>
    public static IReadOnlyList<string> ParseHunkChangedLineRanges(string? unifiedDiff)
    {
        if (string.IsNullOrEmpty(unifiedDiff))
        {
            return [];
        }

        List<string> ranges = [];
        using StringReader reader = new(unifiedDiff);
        string? line;
        while ((line = reader.ReadLine()) is not null)
        {
            if (!line.StartsWith("@@ -", StringComparison.Ordinal))
            {
                continue;
            }

            Match match = HunkHeaderRegex().Match(line);
            if (!match.Success)
            {
                continue;
            }

            int oldStart = int.Parse(match.Groups["oldStart"].Value);
            int oldCount = match.Groups["oldCount"].Success ? int.Parse(match.Groups["oldCount"].Value) : 1;
            int newStart = int.Parse(match.Groups["newStart"].Value);
            int newCount = match.Groups["newCount"].Success ? int.Parse(match.Groups["newCount"].Value) : 1;

            if (newCount > 0)
            {
                ranges.Add(newCount == 1 ? $"{newStart}" : $"{newStart}-{newStart + newCount - 1}");
            }
            else if (oldCount > 0)
            {
                ranges.Add(oldCount == 1 ? $"-{oldStart}" : $"-{oldStart}-{oldStart + oldCount - 1}");
            }
        }

        return ranges;
    }

    /// <summary>
    /// 面向检查点 Diff 的统一构建器：对全部变更文件计算精确的 <see cref="VcsCheckpointFileLineChange"/>
    /// （含 <c>AddedLines</c>、<c>RemovedLines</c> 及解析自 <c>@@ -a,b +c,d @@</c> 的 <c>ChangedLineRanges</c>），
    /// 并同步输出受 <paramref name="maxBytes"/> 约束的 Unified Diff 文本与截断标记。
    /// </summary>
    public static (
        string UnifiedDiff,
        bool Truncated,
        IReadOnlyList<VcsCheckpointFileLineChange> Files,
        int TotalAddedLines,
        int TotalRemovedLines) BuildBoundedCheckpointDiff(
        IReadOnlyList<(string RelativePath, byte[]? OldBytes, byte[]? NewBytes, VcsFileChangeKind ChangeKind)> files,
        int maxBytes,
        int contextLines = 3)
    {
        if (files is null || files.Count == 0)
        {
            return (string.Empty, false, [], 0, 0);
        }

        int effectiveContext = Math.Max(0, contextLines);
        int softStopChars = maxBytes > 0 ? Math.Max(maxBytes + 4096, maxBytes * 2) : 65536;
        StringBuilder sb = new();
        int accumulatedBytes = 0;
        bool stoppedEarly = false;
        bool anyNonEmptyDiff = false;
        List<VcsCheckpointFileLineChange> fileChanges = new(files.Count);
        int totalAdded = 0;
        int totalRemoved = 0;

        foreach ((string rawPath, byte[]? oldBytes, byte[]? newBytes, VcsFileChangeKind changeKind) in files)
        {
            if (string.IsNullOrWhiteSpace(rawPath))
            {
                continue;
            }

            string normalizedPath = ScopePathMatcher.NormalizePath(rawPath, allowTrailingSlash: false);
            if (string.IsNullOrEmpty(normalizedPath))
            {
                normalizedPath = rawPath.Replace('\\', '/');
            }

            if (!TryDecodeUtf8Text(oldBytes, out string? oldText) ||
                !TryDecodeUtf8Text(newBytes, out string? newText))
            {
                fileChanges.Add(new VcsCheckpointFileLineChange
                {
                    RelativePath = normalizedPath,
                    ChangeKind = changeKind,
                    IsBinary = true,
                    AddedLines = 0,
                    RemovedLines = 0,
                    ChangedLineRanges = []
                });
                continue;
            }

            string singleDiff = BuildSingleFileUnifiedDiffCore(
                normalizedPath,
                oldText,
                newText,
                changeKind,
                effectiveContext,
                softStopChars,
                out int addedLines,
                out int removedLines,
                out IReadOnlyList<string> hunkRanges);

            if (string.IsNullOrEmpty(singleDiff) && addedLines == 0 && removedLines == 0 &&
                changeKind == VcsFileChangeKind.Modified)
            {
                continue;
            }

            fileChanges.Add(new VcsCheckpointFileLineChange
            {
                RelativePath = normalizedPath,
                ChangeKind = changeKind,
                IsBinary = false,
                AddedLines = addedLines,
                RemovedLines = removedLines,
                ChangedLineRanges = hunkRanges
            });
            totalAdded += addedLines;
            totalRemoved += removedLines;

            if (string.IsNullOrEmpty(singleDiff))
            {
                continue;
            }

            anyNonEmptyDiff = true;
            if (maxBytes <= 0 || stoppedEarly)
            {
                stoppedEarly = true;
                continue;
            }

            if (sb.Length > 0)
            {
                sb.Append('\n');
                accumulatedBytes += 1;
            }

            sb.Append(singleDiff);
            accumulatedBytes += Encoding.UTF8.GetByteCount(singleDiff);
            if (accumulatedBytes > maxBytes)
            {
                stoppedEarly = true;
            }
        }

        if (maxBytes <= 0)
        {
            return (string.Empty, anyNonEmptyDiff, fileChanges, totalAdded, totalRemoved);
        }

        if (sb.Length == 0)
        {
            return (string.Empty, false, fileChanges, totalAdded, totalRemoved);
        }

        string raw = sb.ToString();
        if (!stoppedEarly && Encoding.UTF8.GetByteCount(raw) <= maxBytes)
        {
            return (raw, false, fileChanges, totalAdded, totalRemoved);
        }

        return (TruncateUtf8WithNotice(raw, maxBytes), true, fileChanges, totalAdded, totalRemoved);
    }

    private static string BuildSingleFileUnifiedDiff(
        string normalizedPath,
        string? baselineText,
        string? candidateText,
        VcsFileChangeKind changeKind,
        int contextLines,
        int maxOutputChars)
    {
        return BuildSingleFileUnifiedDiffCore(
            normalizedPath,
            baselineText,
            candidateText,
            changeKind,
            contextLines,
            maxOutputChars,
            out _,
            out _,
            out _);
    }

    private static string BuildSingleFileUnifiedDiffCore(
        string normalizedPath,
        string? baselineText,
        string? candidateText,
        VcsFileChangeKind changeKind,
        int contextLines,
        int maxOutputChars,
        out int addedLines,
        out int removedLines,
        out IReadOnlyList<string> hunkRanges)
    {
        addedLines = 0;
        removedLines = 0;
        hunkRanges = [];

        bool isAdded = changeKind == VcsFileChangeKind.Added;
        bool isDeleted = changeKind == VcsFileChangeKind.Deleted;

        // 当文件显式为 Modified/Renamed 但基线缺失（如截断 InPlaceBackup 基线不可信），严禁伪造 --- /dev/null 全量新增 Diff。
        if (!isAdded && !isDeleted)
        {
            if (baselineText is null && candidateText is not null)
            {
                return $"--- a/{normalizedPath}\n+++ b/{normalizedPath}\n@@ -0,0 +0,0 @@\n(baseline unavailable; skipped synthetic full-add diff)";
            }

            if (baselineText is not null && candidateText is null)
            {
                return $"--- a/{normalizedPath}\n+++ b/{normalizedPath}\n@@ -0,0 +0,0 @@\n(candidate content unavailable)";
            }
        }

        string[] baseLines = isAdded ? [] : SplitLines(baselineText);
        string[] candLines = isDeleted ? [] : SplitLines(candidateText);

        StringBuilder sb = new();

        if (isAdded)
        {
            addedLines = candLines.Length;
            sb.Append("--- /dev/null\n");
            sb.Append("+++ b/").Append(normalizedPath).Append('\n');
            if (candLines.Length > 0)
            {
                sb.Append("@@ -0,0 +1,").Append(candLines.Length).Append(" @@\n");
                for (int i = 0; i < candLines.Length; i++)
                {
                    sb.Append('+').Append(candLines[i]).Append('\n');
                    if (sb.Length > maxOutputChars)
                    {
                        break;
                    }
                }
            }

            string addedDiff = sb.ToString().TrimEnd('\n');
            hunkRanges = ParseHunkChangedLineRanges(addedDiff);
            return addedDiff;
        }

        if (isDeleted)
        {
            removedLines = baseLines.Length;
            sb.Append("--- a/").Append(normalizedPath).Append('\n');
            sb.Append("+++ /dev/null\n");
            if (baseLines.Length > 0)
            {
                sb.Append("@@ -1,").Append(baseLines.Length).Append(" +0,0 @@\n");
                for (int i = 0; i < baseLines.Length; i++)
                {
                    sb.Append('-').Append(baseLines[i]).Append('\n');
                    if (sb.Length > maxOutputChars)
                    {
                        break;
                    }
                }
            }

            string deletedDiff = sb.ToString().TrimEnd('\n');
            hunkRanges = ParseHunkChangedLineRanges(deletedDiff);
            return deletedDiff;
        }

        (int prefix, int baseEnd, int candEnd) = TrimCommonAffixes(baseLines, candLines);
        int remBase = baseEnd - prefix + 1;
        int remCand = candEnd - prefix + 1;
        if (remBase <= 0 && remCand <= 0)
        {
            return string.Empty;
        }

        sb.Append("--- a/").Append(normalizedPath).Append('\n');
        sb.Append("+++ b/").Append(normalizedPath).Append('\n');

        List<DiffOp> allOps = BuildFullFileOps(baseLines, candLines, prefix, baseEnd, candEnd);
        foreach (DiffOp op in allOps)
        {
            if (op.Kind == DiffOpKind.Insert)
            {
                addedLines++;
            }
            else if (op.Kind == DiffOpKind.Delete)
            {
                removedLines++;
            }
        }

        List<string> parsedRanges = [];
        AppendUnifiedHunks(sb, allOps, contextLines, maxOutputChars, parsedRanges);
        hunkRanges = parsedRanges;

        return sb.ToString().TrimEnd('\n');
    }

    private static List<DiffOp> BuildFullFileOps(
        string[] baseLines,
        string[] candLines,
        int prefix,
        int baseEnd,
        int candEnd)
    {
        int remBase = baseEnd - prefix + 1;
        int remCand = candEnd - prefix + 1;
        int suffixLen = baseLines.Length - (baseEnd + 1);

        List<DiffOp> allOps = new(prefix + remBase + remCand + suffixLen);
        for (int i = 0; i < prefix; i++)
        {
            allOps.Add(new DiffOp(DiffOpKind.Equal, baseLines[i], i + 1, i + 1));
        }

        if (remBase > 0 && remCand > 0 &&
            TryComputeMyersEditScript(baseLines, prefix, remBase, candLines, prefix, remCand, out List<DiffOp> middleOps))
        {
            allOps.AddRange(middleOps);
        }
        else
        {
            for (int i = prefix; i <= baseEnd; i++)
            {
                allOps.Add(new DiffOp(DiffOpKind.Delete, baseLines[i], i + 1, prefix));
            }

            for (int j = prefix; j <= candEnd; j++)
            {
                allOps.Add(new DiffOp(DiffOpKind.Insert, candLines[j], baseEnd + 1, j + 1));
            }
        }

        for (int k = 0; k < suffixLen; k++)
        {
            int oldIdx = baseEnd + 1 + k;
            int newIdx = candEnd + 1 + k;
            allOps.Add(new DiffOp(DiffOpKind.Equal, baseLines[oldIdx], oldIdx + 1, newIdx + 1));
        }

        return allOps;
    }

    private static void AppendUnifiedHunks(
        StringBuilder sb,
        List<DiffOp> ops,
        int contextLines,
        int maxOutputChars,
        List<string>? collectedHunkRanges = null)
    {
        List<(int Start, int End)> hunkRanges = [];
        int idx = 0;
        while (idx < ops.Count)
        {
            if (ops[idx].Kind == DiffOpKind.Equal)
            {
                idx++;
                continue;
            }

            int changeStart = idx;
            while (idx < ops.Count && ops[idx].Kind != DiffOpKind.Equal)
            {
                idx++;
            }

            int changeEnd = idx - 1;
            int start = Math.Max(0, changeStart - contextLines);
            int end = Math.Min(ops.Count - 1, changeEnd + contextLines);

            if (hunkRanges.Count > 0 && start <= hunkRanges[^1].End + 1)
            {
                (int prevStart, _) = hunkRanges[^1];
                hunkRanges[^1] = (prevStart, end);
            }
            else
            {
                hunkRanges.Add((start, end));
            }
        }

        bool reachedCharCap = false;
        foreach ((int start, int end) in hunkRanges)
        {
            int oldCount = 0;
            int newCount = 0;
            int oldStart = 0;
            int newStart = 0;

            for (int i = start; i <= end; i++)
            {
                DiffOp op = ops[i];
                if (op.Kind is DiffOpKind.Equal or DiffOpKind.Delete)
                {
                    if (oldCount == 0)
                    {
                        oldStart = op.OldLineNo;
                    }

                    oldCount++;
                }

                if (op.Kind is DiffOpKind.Equal or DiffOpKind.Insert)
                {
                    if (newCount == 0)
                    {
                        newStart = op.NewLineNo;
                    }

                    newCount++;
                }
            }

            if (oldCount == 0)
            {
                oldStart = FindLastLineBefore(ops, start, isOld: true);
            }

            if (newCount == 0)
            {
                newStart = FindLastLineBefore(ops, start, isOld: false);
            }

            string hunkHeader = $"@@ -{oldStart},{oldCount} +{newStart},{newCount} @@";
            if (collectedHunkRanges is not null)
            {
                foreach (string range in ParseHunkChangedLineRanges(hunkHeader))
                {
                    collectedHunkRanges.Add(range);
                }
            }

            if (reachedCharCap)
            {
                continue;
            }

            sb.Append(hunkHeader).Append('\n');

            for (int i = start; i <= end; i++)
            {
                DiffOp op = ops[i];
                char prefixChar = op.Kind switch
                {
                    DiffOpKind.Delete => '-',
                    DiffOpKind.Insert => '+',
                    _ => ' '
                };
                sb.Append(prefixChar).Append(op.Line).Append('\n');
                if (sb.Length > maxOutputChars)
                {
                    reachedCharCap = true;
                    break;
                }
            }
        }
    }

    private static int FindLastLineBefore(List<DiffOp> ops, int startIndex, bool isOld)
    {
        for (int i = startIndex - 1; i >= 0; i--)
        {
            DiffOp op = ops[i];
            if (isOld && op.Kind is DiffOpKind.Equal or DiffOpKind.Delete)
            {
                return op.OldLineNo;
            }

            if (!isOld && op.Kind is DiffOpKind.Equal or DiffOpKind.Insert)
            {
                return op.NewLineNo;
            }
        }

        return 0;
    }

    private static bool TryComputeMyersEditScript(
        string[] a,
        int aStart,
        int n,
        string[] b,
        int bStart,
        int m,
        out List<DiffOp> ops)
    {
        int maxD = Math.Min(n + m, MAX_MYERS_EDIT_DISTANCE);
        int offset = maxD;
        int[] v = new int[2 * maxD + 1];
        List<int[]> trace = new(Math.Min(maxD + 1, 256));
        int finalD = -1;

        for (int d = 0; d <= maxD; d++)
        {
            if (d > 0)
            {
                int prevRadius = d - 1;
                int[] snapshot = new int[2 * prevRadius + 1];
                Array.Copy(v, offset - prevRadius, snapshot, 0, snapshot.Length);
                trace.Add(snapshot);
            }
            else
            {
                trace.Add([]);
            }

            for (int k = -d; k <= d; k += 2)
            {
                int x;
                if (k == -d || (k != d && v[k - 1 + offset] < v[k + 1 + offset]))
                {
                    x = v[k + 1 + offset];
                }
                else
                {
                    x = v[k - 1 + offset] + 1;
                }

                int y = x - k;
                while (x < n && y < m && string.Equals(a[aStart + x], b[bStart + y], StringComparison.Ordinal))
                {
                    x++;
                    y++;
                }

                v[k + offset] = x;

                if (x == n && y == m)
                {
                    finalD = d;
                    break;
                }
            }

            if (finalD >= 0)
            {
                break;
            }
        }

        if (finalD < 0)
        {
            ops = [];
            return false;
        }

        List<DiffOp> reversed = new(n + m);
        int curX = n;
        int curY = m;

        for (int d = finalD; d >= 1; d--)
        {
            int prevRadius = d - 1;
            int[] prevV = trace[d];
            int k = curX - curY;

            int prevK;
            if (k == -d || (k != d && prevV[k - 1 + prevRadius] < prevV[k + 1 + prevRadius]))
            {
                prevK = k + 1;
            }
            else
            {
                prevK = k - 1;
            }

            int prevX = prevV[prevK + prevRadius];
            int prevY = prevX - prevK;

            while (curX > prevX && curY > prevY)
            {
                reversed.Add(new DiffOp(
                    DiffOpKind.Equal,
                    a[aStart + curX - 1],
                    aStart + curX,
                    bStart + curY));
                curX--;
                curY--;
            }

            if (curX == prevX)
            {
                reversed.Add(new DiffOp(
                    DiffOpKind.Insert,
                    b[bStart + curY - 1],
                    aStart + curX,
                    bStart + curY));
            }
            else
            {
                reversed.Add(new DiffOp(
                    DiffOpKind.Delete,
                    a[aStart + curX - 1],
                    aStart + curX,
                    bStart + curY));
            }

            curX = prevX;
            curY = prevY;
        }

        while (curX > 0 && curY > 0)
        {
            reversed.Add(new DiffOp(
                DiffOpKind.Equal,
                a[aStart + curX - 1],
                aStart + curX,
                bStart + curY));
            curX--;
            curY--;
        }

        reversed.Reverse();
        ops = reversed;
        return true;
    }

    private static (int Prefix, int BaseEnd, int CandEnd) TrimCommonAffixes(string[] baseLines, string[] candLines)
    {
        int prefix = 0;
        int minLen = Math.Min(baseLines.Length, candLines.Length);
        while (prefix < minLen && string.Equals(baseLines[prefix], candLines[prefix], StringComparison.Ordinal))
        {
            prefix++;
        }

        int baseEnd = baseLines.Length - 1;
        int candEnd = candLines.Length - 1;
        while (baseEnd >= prefix && candEnd >= prefix && string.Equals(baseLines[baseEnd], candLines[candEnd], StringComparison.Ordinal))
        {
            baseEnd--;
            candEnd--;
        }

        return (prefix, baseEnd, candEnd);
    }

    private static string[] SplitLines(string? text)
    {
        if (string.IsNullOrEmpty(text))
        {
            return [];
        }

        string normalized = text[0] == '\uFEFF' ? text[1..] : text;
        if (normalized.Length == 0)
        {
            return [];
        }

        List<string> lines = [];
        using StringReader reader = new(normalized);
        string? line;
        while ((line = reader.ReadLine()) is not null)
        {
            lines.Add(line);
        }

        return [.. lines];
    }

    private static string TruncateUtf8WithNotice(string text, int maxBytes)
    {
        int noticeBytes = Encoding.UTF8.GetByteCount(TRUNCATION_NOTICE);
        if (maxBytes <= noticeBytes)
        {
            return TakeUtf8Prefix(text, maxBytes);
        }

        int bodyBudget = maxBytes - noticeBytes;
        string body = TakeUtf8Prefix(text, bodyBudget).TrimEnd('\r', '\n');
        return body + TRUNCATION_NOTICE;
    }

    public static string TakeUtf8Prefix(string text, int maxBytes)
    {
        if (maxBytes <= 0 || string.IsNullOrEmpty(text))
        {
            return string.Empty;
        }

        int usedBytes = 0;
        int charIndex = 0;
        while (charIndex < text.Length)
        {
            int charStep = char.IsHighSurrogate(text[charIndex]) &&
                           charIndex + 1 < text.Length &&
                           char.IsLowSurrogate(text[charIndex + 1])
                ? 2
                : 1;

            int needed = Encoding.UTF8.GetByteCount(text.AsSpan(charIndex, charStep));
            if (usedBytes + needed > maxBytes)
            {
                break;
            }

            usedBytes += needed;
            charIndex += charStep;
        }

        return text[..charIndex];
    }

    [GeneratedRegex(@"^@@ -(?<oldStart>\d+)(?:,(?<oldCount>\d+))? \+(?<newStart>\d+)(?:,(?<newCount>\d+))? @@", RegexOptions.CultureInvariant)]
    private static partial Regex HunkHeaderRegex();
}
