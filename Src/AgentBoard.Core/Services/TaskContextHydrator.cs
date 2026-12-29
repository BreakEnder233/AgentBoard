using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

/// <summary>
/// 服务端上下文水合器：在工单派发时根据设计师填写的 contextRefs，
/// 从最新 Worktree（或主仓库）本地实时提取带行号的精准代码切片，
/// 控制体积预算并自动合并重叠行段、过滤二进制与敏感文件。
/// </summary>
public static partial class TaskContextHydrator
{
    private const int MIN_REMAINING_BUDGET_BYTES = 512;
    private const int MAX_SYMBOL_BLOCK_LINES = 120;
    private const int FALLBACK_SYMBOL_WINDOW_AFTER = 60;
    private const int SINGLE_LINE_WINDOW_BEFORE = 5;
    private const int SINGLE_LINE_WINDOW_AFTER = 25;
    private const int RANGE_MERGE_GAP_LINES = 3;

    public const string DIRECTORY_REF_REASON = "目录参考（目录本身不全文内联，请按需读取其中目标文件）";

    public static bool IsDirectoryDeferredRef(DeferredContextRef? item) =>
        item is not null &&
        string.Equals(item.Reason, DIRECTORY_REF_REASON, StringComparison.Ordinal);

    [GeneratedRegex(@":(\d+)(?:-(\d+))?$", RegexOptions.Compiled)]
    private static partial Regex TrailingLineRangeRegex();

    public static HydratedContextPack Hydrate(
        string workspaceRoot,
        IReadOnlyList<string>? contextRefs,
        BoardProjectConfig? config = null,
        string? repositoryRootFallback = null) =>
        Hydrate(workspaceRoot, contextRefs, config, repositoryRootFallback, storageDirPath: null, maxDiskPackBytes: null);

    public static HydratedContextPack Hydrate(
        string workspaceRoot,
        IReadOnlyList<string>? contextRefs,
        BoardProjectConfig? config,
        string? repositoryRootFallback,
        string? storageDirPath,
        int? maxDiskPackBytes = null)
    {
        if (string.IsNullOrWhiteSpace(workspaceRoot) || contextRefs is null || contextRefs.Count == 0)
        {
            return HydratedContextPack.Empty;
        }

        string fullWorkspaceRoot = Path.GetFullPath(workspaceRoot);
        if (!Directory.Exists(fullWorkspaceRoot))
        {
            return HydratedContextPack.Empty;
        }

        string? fullRepoFallback = string.IsNullOrWhiteSpace(repositoryRootFallback)
            ? null
            : Path.GetFullPath(repositoryRootFallback);

        int maxTotalBytes = Math.Max(1024, config?.ContextHydrationMaxTotalBytes ?? BoardCoreConsts.DEFAULT_CONTEXT_HYDRATION_MAX_TOTAL_BYTES);
        int maxSnippetBytes = Math.Max(512, config?.ContextHydrationMaxSnippetBytes ?? BoardCoreConsts.DEFAULT_CONTEXT_HYDRATION_MAX_SNIPPET_BYTES);
        int maxRefs = Math.Max(1, config?.ContextHydrationMaxRefs ?? BoardCoreConsts.DEFAULT_CONTEXT_HYDRATION_MAX_REFS);
        int effectiveDiskPackMaxBytes = Math.Max(
            BoardCoreConsts.DEFAULT_CONTEXT_HYDRATION_MAX_SNIPPET_BYTES,
            maxDiskPackBytes ?? BoardCoreConsts.DEFAULT_CONTEXT_HYDRATION_DISK_PACK_MAX_BYTES);

        List<DeferredContextRef> deferred = [];
        List<ResolvedSegment> resolvedSegments = [];
        Dictionary<string, string[]> fileLinesCache = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> seenDirectoryRefs = new(StringComparer.OrdinalIgnoreCase);

        foreach (string rawEntry in contextRefs)
        {
            if (string.IsNullOrWhiteSpace(rawEntry))
            {
                continue;
            }

            string trimmed = rawEntry.Trim();
            ParsedContextRef parsed = ParseContextRef(trimmed);
            if (string.IsNullOrWhiteSpace(parsed.RawPath))
            {
                deferred.Add(new DeferredContextRef
                {
                    OriginalRef = trimmed,
                    Note = parsed.Note,
                    Reason = "引用格式无法解析"
                });
                continue;
            }

            if (!TryResolveWorkspaceFile(fullWorkspaceRoot, fullRepoFallback, parsed.RawPath, out string relativePath, out string fullPath, out string? pathError))
            {
                deferred.Add(new DeferredContextRef
                {
                    OriginalRef = trimmed,
                    RelativePath = parsed.RawPath,
                    Note = parsed.Note,
                    Reason = pathError ?? "路径无效或超出工作区边界"
                });
                continue;
            }

            if (IsSensitivePath(relativePath))
            {
                deferred.Add(new DeferredContextRef
                {
                    OriginalRef = trimmed,
                    RelativePath = relativePath,
                    Note = parsed.Note,
                    Reason = "敏感凭据文件已跳过自动内联"
                });
                continue;
            }

            if (Directory.Exists(fullPath))
            {
                string dirRel = relativePath.TrimEnd('/');
                if (seenDirectoryRefs.Add(dirRel))
                {
                    deferred.Add(new DeferredContextRef
                    {
                        OriginalRef = trimmed,
                        RelativePath = dirRel,
                        Note = parsed.Note,
                        Reason = DIRECTORY_REF_REASON
                    });
                }
                continue;
            }

            if (!File.Exists(fullPath))
            {
                deferred.Add(new DeferredContextRef
                {
                    OriginalRef = trimmed,
                    RelativePath = relativePath,
                    Note = parsed.Note,
                    Reason = "当前工作区未找到该文件（可能是待新建文件或已被重命名）"
                });
                continue;
            }

            if (!fileLinesCache.TryGetValue(relativePath, out string[]? lines))
            {
                if (!TryReadTextLines(fullPath, out lines, out string? readError))
                {
                    deferred.Add(new DeferredContextRef
                    {
                        OriginalRef = trimmed,
                        RelativePath = relativePath,
                        Note = parsed.Note,
                        Reason = readError ?? "无法读取文本内容"
                    });
                    continue;
                }

                fileLinesCache[relativePath] = lines;
            }

            if (lines.Length == 0)
            {
                deferred.Add(new DeferredContextRef
                {
                    OriginalRef = trimmed,
                    RelativePath = relativePath,
                    Note = parsed.Note,
                    Reason = "文件为空"
                });
                continue;
            }

            int startLine;
            int endLine;
            string? resolvedSymbol = parsed.Symbol;
            bool isBareFile = false;

            if (!string.IsNullOrWhiteSpace(parsed.Symbol))
            {
                if (!TryLocateSymbolRange(lines, parsed.Symbol, out startLine, out endLine))
                {
                    deferred.Add(new DeferredContextRef
                    {
                        OriginalRef = trimmed,
                        RelativePath = relativePath,
                        Note = parsed.Note,
                        Reason = $"文件内未定位到符号 `{parsed.Symbol}`（请定向检索该文件）"
                    });
                    continue;
                }
            }
            else if (parsed.StartLine.HasValue)
            {
                if (parsed.EndLine.HasValue)
                {
                    int rawStart = Math.Min(parsed.StartLine.Value, parsed.EndLine.Value);
                    int rawEnd = Math.Max(parsed.StartLine.Value, parsed.EndLine.Value);
                    startLine = Math.Clamp(rawStart, 1, lines.Length);
                    endLine = Math.Clamp(rawEnd, startLine, lines.Length);
                }
                else
                {
                    int anchor = Math.Clamp(parsed.StartLine.Value, 1, lines.Length);
                    startLine = Math.Max(1, anchor - SINGLE_LINE_WINDOW_BEFORE);
                    endLine = Math.Min(lines.Length, anchor + SINGLE_LINE_WINDOW_AFTER);
                }
            }
            else
            {
                isBareFile = true;
                startLine = 1;
                endLine = lines.Length;
            }

            resolvedSegments.Add(new ResolvedSegment
            {
                RelativePath = relativePath,
                OriginalRef = trimmed,
                StartLine = startLine,
                EndLine = endLine,
                TotalFileLines = lines.Length,
                SymbolName = resolvedSymbol,
                Note = parsed.Note,
                IsBareFile = isBareFile
            });
        }

        List<ResolvedSegment> mergedSegments = MergeOverlappingSegments(resolvedSegments);

        // Two-Pass 公平配额水合：
        // 1) 超出 maxRefs 或按 MIN_REMAINING_BUDGET_BYTES 无法分配保底额度的引用延后到 DiskPack/按需读取；
        // 2) Pass 1 均摊总预算，裸文件路径内联上限收口到前 50 行，Pass 2 将小引用富余预算再分配给需要更多字节的片段；
        // 3) 发生截断或延后时写出 Tier-2 磁盘包 dispatch-context.md（最高 48 KB）。
        int eligibleCount = Math.Min(mergedSegments.Count, maxRefs);
        int fitCount = eligibleCount == 0
            ? 0
            : Math.Min(eligibleCount, Math.Max(1, maxTotalBytes / MIN_REMAINING_BUDGET_BYTES));

        bool budgetTruncated = false;
        for (int i = fitCount; i < mergedSegments.Count; i++)
        {
            ResolvedSegment seg = mergedSegments[i];
            budgetTruncated = true;
            deferred.Add(new DeferredContextRef
            {
                OriginalRef = seg.OriginalRef,
                RelativePath = seg.RelativePath,
                Note = seg.Note,
                Reason = i >= maxRefs
                    ? $"超出上下文内联引用上限（最多 {maxRefs} 条，range L{seg.StartLine}-L{seg.EndLine}）"
                    : $"超出上下文内联预算（范围 L{seg.StartLine}-L{seg.EndLine}，请按需分段读取）"
            });
        }

        List<(ResolvedSegment Seg, int InlineEndLine, bool BareCapped, string Formatted, int ActualEndLine, int BytesUsed, bool ByteTruncated)> allocated = [];
        int usedBytes = 0;

        if (fitCount > 0)
        {
            int pass1Budget = Math.Min(maxSnippetBytes, Math.Max(MIN_REMAINING_BUDGET_BYTES, maxTotalBytes / fitCount));
            for (int i = 0; i < fitCount; i++)
            {
                ResolvedSegment seg = mergedSegments[i];
                string[] lines = fileLinesCache[seg.RelativePath];
                int inlineEnd = seg.IsBareFile
                    ? Math.Min(seg.EndLine, seg.StartLine + BoardCoreConsts.DEFAULT_CONTEXT_HYDRATION_BARE_FILE_MAX_LINES - 1)
                    : seg.EndLine;
                bool bareCapped = seg.IsBareFile && inlineEnd < seg.EndLine;
                int effectiveBudget = Math.Min(pass1Budget, Math.Max(0, maxTotalBytes - usedBytes));
                (string formatted, int actualEndLine, int bytesUsed, bool byteTruncated) = FormatNumberedLines(
                    lines,
                    seg.StartLine,
                    inlineEnd,
                    effectiveBudget);

                usedBytes += bytesUsed;
                allocated.Add((seg, inlineEnd, bareCapped, formatted, actualEndLine, bytesUsed, byteTruncated));
            }

            int remainingSlack = Math.Max(0, maxTotalBytes - usedBytes);
            if (remainingSlack >= 128)
            {
                List<int> hungryIndices = allocated
                    .Select((item, idx) => (item, idx))
                    .Where(x => x.item.ByteTruncated && x.item.BytesUsed < maxSnippetBytes && x.item.ActualEndLine < x.item.InlineEndLine)
                    .Select(x => x.idx)
                    .ToList();

                for (int h = 0; h < hungryIndices.Count && remainingSlack > 0; h++)
                {
                    int idx = hungryIndices[h];
                    var item = allocated[idx];
                    int leftHungry = hungryIndices.Count - h;
                    int extraShare = (remainingSlack / leftHungry) + (h == 0 ? remainingSlack % leftHungry : 0);
                    int targetBudget = Math.Min(maxSnippetBytes, item.BytesUsed + extraShare);
                    if (targetBudget <= item.BytesUsed)
                    {
                        continue;
                    }

                    string[] lines = fileLinesCache[item.Seg.RelativePath];
                    (string formatted, int actualEndLine, int bytesUsed, bool byteTruncated) = FormatNumberedLines(
                        lines,
                        item.Seg.StartLine,
                        item.InlineEndLine,
                        targetBudget);
                    int delta = bytesUsed - item.BytesUsed;
                    if (delta > 0 && delta <= remainingSlack)
                    {
                        usedBytes += delta;
                        remainingSlack -= delta;
                        allocated[idx] = (item.Seg, item.InlineEndLine, item.BareCapped, formatted, actualEndLine, bytesUsed, byteTruncated);
                    }
                }
            }
        }

        List<HydratedContextSnippet> snippets = [];
        foreach (var item in allocated)
        {
            bool snippetTruncated = item.ByteTruncated || item.BareCapped;
            if (snippetTruncated)
            {
                budgetTruncated = true;
            }

            snippets.Add(new HydratedContextSnippet
            {
                RelativePath = item.Seg.RelativePath,
                OriginalRef = item.Seg.OriginalRef,
                StartLine = item.Seg.StartLine,
                EndLine = item.ActualEndLine,
                TotalFileLines = item.Seg.TotalFileLines,
                SymbolName = item.Seg.SymbolName,
                Note = item.Seg.Note,
                Language = InferFenceLanguage(item.Seg.RelativePath),
                Content = item.Formatted,
                ContentBytes = item.BytesUsed,
                Truncated = snippetTruncated
            });
        }

        string? diskPackPath = null;
        int diskPackBytes = 0;
        if (budgetTruncated && !string.IsNullOrWhiteSpace(storageDirPath) && mergedSegments.Count > 0)
        {
            (diskPackPath, diskPackBytes) = TryWriteDiskContextPack(
                storageDirPath,
                mergedSegments,
                fileLinesCache,
                effectiveDiskPackMaxBytes);
        }

        return new HydratedContextPack
        {
            Snippets = snippets,
            DeferredRefs = deferred,
            TotalBytes = usedBytes,
            BudgetTruncated = budgetTruncated,
            DiskPackPath = diskPackPath,
            DiskPackBytes = diskPackBytes
        };
    }

    public static (string Content, bool Truncated, int TotalLines, long TotalBytes) ReadBoundedDocument(
        string absoluteFilePath,
        int maxBytes)
    {
        if (string.IsNullOrWhiteSpace(absoluteFilePath) || !File.Exists(absoluteFilePath))
        {
            return (string.Empty, false, 0, 0);
        }

        int effectiveMax = Math.Max(512, maxBytes);
        byte[] rawBytes = File.ReadAllBytes(absoluteFilePath);
        long totalBytes = rawBytes.LongLength;
        string fullText = Encoding.UTF8.GetString(rawBytes);
        string[] lines = fullText.Replace("\r\n", "\n").Split('\n');
        int totalLines = lines.Length;

        if (totalBytes <= effectiveMax)
        {
            return (fullText.TrimEnd(), false, totalLines, totalBytes);
        }

        StringBuilder sb = new();
        int currentBytes = 0;
        for (int i = 0; i < lines.Length; i++)
        {
            string line = lines[i];
            int lineBytes = Encoding.UTF8.GetByteCount(line) + 1;
            if (currentBytes + lineBytes > effectiveMax && sb.Length > 0)
            {
                break;
            }

            if (sb.Length > 0)
            {
                sb.Append('\n');
            }

            if (lineBytes > effectiveMax && sb.Length == 0)
            {
                sb.Append(TruncateUtf8(line, effectiveMax));
                break;
            }

            sb.Append(line);
            currentBytes += lineBytes;
        }

        return (sb.ToString().TrimEnd(), true, totalLines, totalBytes);
    }

    private sealed class ParsedContextRef
    {
        public string RawPath { get; init; } = string.Empty;
        public int? StartLine { get; init; }
        public int? EndLine { get; init; }
        public string? Symbol { get; init; }
        public string? Note { get; init; }
    }

    private sealed class ResolvedSegment
    {
        public required string RelativePath { get; init; }
        public required string OriginalRef { get; set; }
        public int StartLine { get; set; }
        public int EndLine { get; set; }
        public int TotalFileLines { get; init; }
        public string? SymbolName { get; set; }
        public string? Note { get; set; }
        public bool IsBareFile { get; set; }
    }

    private static (string? Path, int Bytes) TryWriteDiskContextPack(
        string storageDirPath,
        IReadOnlyList<ResolvedSegment> segments,
        Dictionary<string, string[]> fileLinesCache,
        int maxDiskPackBytes)
    {
        try
        {
            Directory.CreateDirectory(storageDirPath);
            string fullPath = System.IO.Path.Combine(storageDirPath, BoardCoreConsts.DEFAULT_DISPATCH_CONTEXT_FILE_NAME);
            StringBuilder sb = new();
            sb.AppendLine("# 派发完整代码上下文磁盘包（Tier-2）");
            sb.AppendLine();
            sb.AppendLine($"> 共 {segments.Count} 段引用（磁盘包总预算 {maxDiskPackBytes / 1024} KB）；可按需分段读取。");

            int usedBytes = Encoding.UTF8.GetByteCount(sb.ToString());

            for (int i = 0; i < segments.Count; i++)
            {
                ResolvedSegment seg = segments[i];
                int remaining = maxDiskPackBytes - usedBytes;
                if (remaining < 256)
                {
                    TryAppendOverflowNotice(sb, ref usedBytes, maxDiskPackBytes, seg);
                    break;
                }

                string[] lines = fileLinesCache[seg.RelativePath];
                string symbolPart = string.IsNullOrWhiteSpace(seg.SymbolName) ? string.Empty : $"，符号：`{seg.SymbolName}`";
                string notePart = string.IsNullOrWhiteSpace(seg.Note) ? string.Empty : $" — {seg.Note}";
                string header = $"\n## `{seg.RelativePath}`（L{seg.StartLine}-L{seg.EndLine} / 共 {seg.TotalFileLines} 行{symbolPart}）{notePart}\n```{InferFenceLanguage(seg.RelativePath)}\n";
                string footer = "\n```\n";
                const int TruncationNoticeReserveBytes = 96;
                int wrapperBytes = Encoding.UTF8.GetByteCount(header) + Encoding.UTF8.GetByteCount(footer);
                int remainingSegments = segments.Count - i;
                int dynamicSegmentCap = Math.Max(4096, remaining / Math.Max(1, remainingSegments));
                int codeBudget = Math.Min(dynamicSegmentCap, remaining - wrapperBytes - TruncationNoticeReserveBytes);
                if (codeBudget < 128)
                {
                    TryAppendOverflowNotice(sb, ref usedBytes, maxDiskPackBytes, seg);
                    break;
                }

                (string formatted, int actualEndLine, _, bool truncated) = FormatNumberedLines(lines, seg.StartLine, seg.EndLine, codeBudget);
                string block = truncated
                    ? $"{header}{formatted}{footer}> 注：该文件更大，仅导出 L{seg.StartLine}-L{actualEndLine}。\n"
                    : $"{header}{formatted}{footer}";
                int blockBytes = Encoding.UTF8.GetByteCount(block);
                if (usedBytes + blockBytes > maxDiskPackBytes)
                {
                    // 若极长行/多位数行号导致提示微超余量，按剩余精确预算重裁一次（无条件预留最大截断提示字节，避免二次触发截断后再次超限）。
                    int maxTruncNoticeBytes = Encoding.UTF8.GetByteCount($"> 注：该文件更大，仅导出 L{seg.StartLine}-L{seg.EndLine}。\n") + 8;
                    int strictBudget = remaining - wrapperBytes - maxTruncNoticeBytes;
                    if (strictBudget < 64)
                    {
                        TryAppendOverflowNotice(sb, ref usedBytes, maxDiskPackBytes, seg);
                        break;
                    }
                    (formatted, actualEndLine, _, truncated) = FormatNumberedLines(lines, seg.StartLine, seg.EndLine, strictBudget);
                    block = truncated
                        ? $"{header}{formatted}{footer}> 注：该文件更大，仅导出 L{seg.StartLine}-L{actualEndLine}。\n"
                        : $"{header}{formatted}{footer}";
                    blockBytes = Encoding.UTF8.GetByteCount(block);
                    if (usedBytes + blockBytes > maxDiskPackBytes)
                    {
                        TryAppendOverflowNotice(sb, ref usedBytes, maxDiskPackBytes, seg);
                        break;
                    }
                }

                sb.Append(block);
                usedBytes += blockBytes;
            }

            string content = sb.ToString();
            byte[] utf8 = Encoding.UTF8.GetBytes(content);
            File.WriteAllBytes(fullPath, utf8);
            return (fullPath, utf8.Length);
        }
        catch
        {
            return (null, 0);
        }
    }

    private static void TryAppendOverflowNotice(StringBuilder builder, ref int usedBytes, int budgetBytes, ResolvedSegment nextSeg)
    {
        string nl = Environment.NewLine;
        string detailed = $"{nl}- 后续片段 `{nextSeg.RelativePath}`（L{nextSeg.StartLine}-L{nextSeg.EndLine}）已达磁盘包上限，请直接读取原文件。{nl}";
        int detailedBytes = Encoding.UTF8.GetByteCount(detailed);
        if (usedBytes + detailedBytes <= budgetBytes)
        {
            builder.Append(detailed);
            usedBytes += detailedBytes;
            return;
        }

        string compact = $"{nl}- 后续片段已达磁盘包上限。{nl}";
        int compactBytes = Encoding.UTF8.GetByteCount(compact);
        if (usedBytes + compactBytes <= budgetBytes)
        {
            builder.Append(compact);
            usedBytes += compactBytes;
        }
    }

    private static ParsedContextRef ParseContextRef(string raw)
    {
        string locator = raw;
        string? note = null;

        int pipeIdx = raw.IndexOf('|');
        if (pipeIdx >= 0)
        {
            locator = raw[..pipeIdx].Trim();
            string rawNote = raw[(pipeIdx + 1)..].Trim();
            if (!string.IsNullOrWhiteSpace(rawNote))
            {
                note = rawNote;
            }
        }

        locator = locator.Trim().Trim('`', '"', '\'');
        if (string.IsNullOrWhiteSpace(locator))
        {
            return new ParsedContextRef { Note = note };
        }

        string? symbol = null;
        int hashIdx = locator.IndexOf('#');
        if (hashIdx > 0)
        {
            symbol = locator[(hashIdx + 1)..].Trim();
            locator = locator[..hashIdx].Trim();
            if (string.IsNullOrWhiteSpace(symbol))
            {
                symbol = null;
            }
        }

        int? startLine = null;
        int? endLine = null;
        if (symbol is null)
        {
            Match match = TrailingLineRangeRegex().Match(locator);
            if (match.Success)
            {
                string pathPart = locator[..match.Index].Trim();
                if (!string.IsNullOrWhiteSpace(pathPart) &&
                    int.TryParse(match.Groups[1].Value, out int parsedStart))
                {
                    startLine = parsedStart;
                    if (match.Groups[2].Success && int.TryParse(match.Groups[2].Value, out int parsedEnd))
                    {
                        endLine = parsedEnd;
                    }
                    locator = pathPart;
                }
            }
        }

        return new ParsedContextRef
        {
            RawPath = locator.Trim(),
            StartLine = startLine,
            EndLine = endLine,
            Symbol = symbol,
            Note = note
        };
    }

    private static bool TryResolveWorkspaceFile(
        string fullWorkspaceRoot,
        string? fullRepoFallback,
        string rawPath,
        out string relativePath,
        out string fullPath,
        out string? error)
    {
        relativePath = string.Empty;
        fullPath = string.Empty;
        error = null;

        string cleaned = rawPath.Trim().Trim('"');
        if (string.IsNullOrWhiteSpace(cleaned))
        {
            error = "文件路径为空";
            return false;
        }

        string rootPrefix = fullWorkspaceRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            + Path.DirectorySeparatorChar;

        if (Path.IsPathRooted(cleaned))
        {
            string candidateFull = Path.GetFullPath(cleaned);
            if (candidateFull.StartsWith(rootPrefix, StringComparison.OrdinalIgnoreCase))
            {
                relativePath = Path.GetRelativePath(fullWorkspaceRoot, candidateFull).Replace('\\', '/');
                fullPath = candidateFull;
                return true;
            }

            if (!string.IsNullOrWhiteSpace(fullRepoFallback))
            {
                string repoPrefix = fullRepoFallback.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
                    + Path.DirectorySeparatorChar;
                if (candidateFull.StartsWith(repoPrefix, StringComparison.OrdinalIgnoreCase))
                {
                    string mappedRel = Path.GetRelativePath(fullRepoFallback, candidateFull).Replace('\\', '/');
                    string remappedFull = Path.GetFullPath(Path.Combine(fullWorkspaceRoot, mappedRel));
                    if (remappedFull.StartsWith(rootPrefix, StringComparison.OrdinalIgnoreCase))
                    {
                        relativePath = mappedRel;
                        fullPath = remappedFull;
                        return true;
                    }
                }
            }

            error = "绝对路径不在当前工作区范围内，已拒绝读取";
            return false;
        }

        string normalizedRel = cleaned.Replace('\\', '/').TrimStart('/');
        while (normalizedRel.StartsWith("./", StringComparison.Ordinal))
        {
            normalizedRel = normalizedRel[2..];
        }

        if (string.IsNullOrWhiteSpace(normalizedRel))
        {
            error = "相对路径为空";
            return false;
        }

        string resolved = Path.GetFullPath(Path.Combine(fullWorkspaceRoot, normalizedRel));
        if (!resolved.StartsWith(rootPrefix, StringComparison.OrdinalIgnoreCase))
        {
            error = "相对路径越界，已拒绝读取";
            return false;
        }

        relativePath = Path.GetRelativePath(fullWorkspaceRoot, resolved).Replace('\\', '/');
        fullPath = resolved;
        return true;
    }

    private static bool IsSensitivePath(string normalizedRelativePath)
    {
        string fileName = Path.GetFileName(normalizedRelativePath);
        if (string.IsNullOrEmpty(fileName))
        {
            return false;
        }

        if (fileName.Equals(".env", StringComparison.OrdinalIgnoreCase) ||
            fileName.StartsWith(".env.", StringComparison.OrdinalIgnoreCase) ||
            fileName.Equals("secret_key", StringComparison.OrdinalIgnoreCase) ||
            fileName.Equals("id_rsa", StringComparison.OrdinalIgnoreCase) ||
            fileName.Equals("id_ed25519", StringComparison.OrdinalIgnoreCase) ||
            fileName.Contains("credentials", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        string ext = Path.GetExtension(fileName);
        return ext.Equals(".pfx", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".pem", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".key", StringComparison.OrdinalIgnoreCase) ||
               ext.Equals(".p12", StringComparison.OrdinalIgnoreCase);
    }

    private static bool TryReadTextLines(string fullPath, out string[] lines, out string? error)
    {
        lines = [];
        error = null;

        try
        {
            using FileStream fs = new(fullPath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
            byte[] probe = new byte[Math.Min(512, (int)Math.Min(fs.Length, 512))];
            int read = fs.Read(probe, 0, probe.Length);
            for (int i = 0; i < read; i++)
            {
                if (probe[i] == 0)
                {
                    error = "二进制文件不内联";
                    return false;
                }
            }

            fs.Position = 0;
            using StreamReader reader = new(fs, Encoding.UTF8, detectEncodingFromByteOrderMarks: true);
            string text = reader.ReadToEnd();
            lines = text.Replace("\r\n", "\n").Split('\n');
            return true;
        }
        catch (Exception ex)
        {
            error = $"读取文件失败：{ex.Message}";
            return false;
        }
    }

    private static bool TryLocateSymbolRange(string[] lines, string symbol, out int startLine, out int endLine)
    {
        startLine = 1;
        endLine = 1;

        string escaped = Regex.Escape(symbol.Trim());
        Regex declRegex = new(
            $@"(?:\b(?:class|struct|record|interface|enum|delegate|namespace|def|func|function|const|let|var|type|export|public|private|protected|internal|static|async|virtual|override|sealed|abstract|fn|trait|impl)\b[^\n]*\b{escaped}\b|\b{escaped}\s*(?:<[^>\n]*>)?\s*\()",
            RegexOptions.Compiled);
        Regex wordRegex = new($@"\b{escaped}\b", RegexOptions.Compiled);

        int hitIndex = -1;
        for (int i = 0; i < lines.Length; i++)
        {
            string trimmed = lines[i].TrimStart();
            if (trimmed.StartsWith("//", StringComparison.Ordinal) ||
                trimmed.StartsWith("*", StringComparison.Ordinal) ||
                trimmed.StartsWith("/*", StringComparison.Ordinal))
            {
                continue;
            }

            if (declRegex.IsMatch(lines[i]))
            {
                hitIndex = i;
                break;
            }
        }

        if (hitIndex < 0)
        {
            for (int i = 0; i < lines.Length; i++)
            {
                if (wordRegex.IsMatch(lines[i]))
                {
                    hitIndex = i;
                    break;
                }
            }
        }

        if (hitIndex < 0)
        {
            return false;
        }

        int startIdx = hitIndex;
        int docLines = 0;
        while (startIdx > 0 && docLines < 4)
        {
            string prev = lines[startIdx - 1].TrimStart();
            if (prev.StartsWith("///", StringComparison.Ordinal) ||
                prev.StartsWith("[", StringComparison.Ordinal) ||
                prev.StartsWith("@", StringComparison.Ordinal) ||
                prev.StartsWith("/*", StringComparison.Ordinal) ||
                prev.StartsWith("*", StringComparison.Ordinal))
            {
                startIdx--;
                docLines++;
            }
            else
            {
                break;
            }
        }

        int maxEndIdx = Math.Min(lines.Length - 1, hitIndex + MAX_SYMBOL_BLOCK_LINES - 1);
        int braceStartLine = -1;
        for (int i = hitIndex; i <= Math.Min(lines.Length - 1, hitIndex + 5); i++)
        {
            if (lines[i].Contains('{'))
            {
                braceStartLine = i;
                break;
            }

            if (lines[i].TrimEnd().EndsWith(';') && !lines[i].Contains("=>"))
            {
                // 单行声明/属性/接口方法
                startLine = startIdx + 1;
                endLine = Math.Min(lines.Length, i + 1 + 10);
                return true;
            }
        }

        int endIdx;
        if (braceStartLine >= 0)
        {
            int depth = 0;
            bool entered = false;
            endIdx = maxEndIdx;
            for (int i = braceStartLine; i <= maxEndIdx; i++)
            {
                CountBracesOnLine(lines[i], ref depth, ref entered);
                if (entered && depth <= 0)
                {
                    endIdx = i;
                    break;
                }
            }
        }
        else
        {
            endIdx = Math.Min(lines.Length - 1, hitIndex + FALLBACK_SYMBOL_WINDOW_AFTER);
        }

        startLine = startIdx + 1;
        endLine = Math.Max(startLine, endIdx + 1);
        return true;
    }

    private static void CountBracesOnLine(string line, ref int depth, ref bool entered)
    {
        bool inDoubleQuote = false;
        bool inSingleQuote = false;
        bool escaped = false;

        for (int i = 0; i < line.Length; i++)
        {
            char c = line[i];
            if (escaped)
            {
                escaped = false;
                continue;
            }

            if (c == '\\' && (inDoubleQuote || inSingleQuote))
            {
                escaped = true;
                continue;
            }

            if (!inSingleQuote && c == '"')
            {
                inDoubleQuote = !inDoubleQuote;
                continue;
            }

            if (!inDoubleQuote && c == '\'')
            {
                inSingleQuote = !inSingleQuote;
                continue;
            }

            if (inDoubleQuote || inSingleQuote)
            {
                continue;
            }

            if (c == '/' && i + 1 < line.Length && line[i + 1] == '/')
            {
                break;
            }

            if (c == '{')
            {
                depth++;
                entered = true;
            }
            else if (c == '}')
            {
                depth--;
                if (entered && depth <= 0)
                {
                    return;
                }
            }
        }
    }

    private static List<ResolvedSegment> MergeOverlappingSegments(List<ResolvedSegment> segments)
    {
        if (segments.Count <= 1)
        {
            return segments;
        }

        List<string> fileOrder = [];
        Dictionary<string, List<ResolvedSegment>> byFile = new(StringComparer.OrdinalIgnoreCase);

        foreach (ResolvedSegment seg in segments)
        {
            if (!byFile.TryGetValue(seg.RelativePath, out List<ResolvedSegment>? list))
            {
                list = [];
                byFile[seg.RelativePath] = list;
                fileOrder.Add(seg.RelativePath);
            }

            list.Add(seg);
        }

        List<ResolvedSegment> result = [];
        foreach (string file in fileOrder)
        {
            List<ResolvedSegment> sorted = byFile[file]
                .OrderBy(s => s.StartLine)
                .ThenBy(s => s.EndLine)
                .ToList();

            ResolvedSegment current = sorted[0];
            for (int i = 1; i < sorted.Count; i++)
            {
                ResolvedSegment next = sorted[i];
                if (next.StartLine <= current.EndLine + RANGE_MERGE_GAP_LINES)
                {
                    current.EndLine = Math.Max(current.EndLine, next.EndLine);
                    current.IsBareFile = current.IsBareFile && next.IsBareFile;
                    if (!string.IsNullOrWhiteSpace(next.Note))
                    {
                        current.Note = string.IsNullOrWhiteSpace(current.Note)
                            ? next.Note
                            : current.Note.Contains(next.Note, StringComparison.Ordinal)
                                ? current.Note
                                : $"{current.Note}；{next.Note}";
                    }
                    if (!string.IsNullOrWhiteSpace(next.SymbolName))
                    {
                        current.SymbolName = string.IsNullOrWhiteSpace(current.SymbolName)
                            ? next.SymbolName
                            : current.SymbolName.Contains(next.SymbolName, StringComparison.Ordinal)
                                ? current.SymbolName
                                : $"{current.SymbolName}, {next.SymbolName}";
                    }
                }
                else
                {
                    result.Add(current);
                    current = next;
                }
            }

            result.Add(current);
        }

        return result;
    }

    private static (string Formatted, int ActualEndLine, int BytesUsed, bool Truncated) FormatNumberedLines(
        string[] lines,
        int startLine,
        int endLine,
        int maxBytes)
    {
        StringBuilder sb = new();
        int usedBytes = 0;
        int actualEnd = startLine - 1;
        bool truncated = false;

        for (int lineNo = startLine; lineNo <= endLine && lineNo <= lines.Length; lineNo++)
        {
            string formattedLine = $"{lineNo}: {lines[lineNo - 1]}";
            int lineBytes = Encoding.UTF8.GetByteCount(formattedLine) + (sb.Length > 0 ? 1 : 0);
            if (usedBytes + lineBytes > maxBytes)
            {
                if (sb.Length == 0)
                {
                    string clipped = TruncateUtf8(formattedLine, maxBytes);
                    sb.Append(clipped);
                    usedBytes = Encoding.UTF8.GetByteCount(clipped);
                    actualEnd = lineNo;
                }

                truncated = true;
                break;
            }

            if (sb.Length > 0)
            {
                sb.Append('\n');
            }
            sb.Append(formattedLine);
            usedBytes += lineBytes;
            actualEnd = lineNo;
        }

        if (actualEnd < startLine)
        {
            actualEnd = startLine;
        }

        return (sb.ToString(), actualEnd, usedBytes, truncated);
    }

    private static string TruncateUtf8(string text, int maxBytes)
    {
        if (Encoding.UTF8.GetByteCount(text) <= maxBytes)
        {
            return text;
        }

        StringBuilder sb = new();
        int bytes = 0;
        foreach (Rune rune in text.EnumerateRunes())
        {
            int runeBytes = rune.Utf8SequenceLength;
            if (bytes + runeBytes > maxBytes)
            {
                break;
            }

            sb.Append(rune);
            bytes += runeBytes;
        }

        return sb.ToString();
    }

    private static string InferFenceLanguage(string relativePath)
    {
        string ext = Path.GetExtension(relativePath).ToLowerInvariant();
        return ext switch
        {
            ".cs" => "csharp",
            ".ts" or ".tsx" => "ts",
            ".js" or ".jsx" or ".mjs" or ".cjs" => "js",
            ".json" => "json",
            ".md" => "markdown",
            ".ps1" => "powershell",
            ".py" => "python",
            ".css" => "css",
            ".html" or ".htm" => "html",
            ".xml" or ".csproj" or ".props" or ".targets" or ".sln" => "xml",
            ".yml" or ".yaml" => "yaml",
            ".sql" => "sql",
            ".sh" or ".bash" => "bash",
            ".go" => "go",
            ".rs" => "rust",
            ".cpp" or ".cc" or ".cxx" or ".h" or ".hpp" => "cpp",
            _ => string.Empty
        };
    }
}
