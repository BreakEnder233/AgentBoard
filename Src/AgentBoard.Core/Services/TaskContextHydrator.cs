using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

/// <summary>
/// 服务端上下文水合器：在工单派发时根据设计师填写的 contextRefs，
/// 为代码文件生成零 Roslyn 轻量符号+行号索引地图（100–250 B），
/// 为小非代码文档直接内联、大结构化文档生成大纲、大纯文本文档按需溢写 Tier-2 磁盘包，
/// 自动合并重叠/相邻行段、过滤二进制与敏感文件。
/// </summary>
public static partial class TaskContextHydrator
{
    private const int MIN_REMAINING_BUDGET_BYTES = 512;
    private const int MAX_SYMBOL_BLOCK_LINES = 120;
    private const int FALLBACK_SYMBOL_WINDOW_AFTER = 60;
    private const int SINGLE_LINE_WINDOW_BEFORE = 5;
    private const int SINGLE_LINE_WINDOW_AFTER = 25;
    private const int RANGE_MERGE_GAP_LINES = 3;
    private const int CODE_INDEX_MAX_BYTES = 250;
    private const int MAX_INDEX_SYMBOLS = 12;
    private const int NON_CODE_INLINE_MAX_BYTES = 1536;
    private const int DOC_OUTLINE_MAX_BYTES = 300;
    private const int MAX_OUTLINE_ENTRIES = 12;

    public const string DIRECTORY_REF_REASON = "目录参考（目录本身不全文内联，请按需读取其中目标文件）";

    public static bool IsDirectoryDeferredRef(DeferredContextRef? item) =>
        item is not null &&
        string.Equals(item.Reason, DIRECTORY_REF_REASON, StringComparison.Ordinal);

    [GeneratedRegex(@":(\d+(?:-\d+)?(?:\s*,\s*\d+(?:-\d+)?)*)$", RegexOptions.Compiled)]
    private static partial Regex TrailingLineRangesRegex();

    [GeneratedRegex(@"^(#{1,3})\s+(.+?)\s*#*$", RegexOptions.Compiled)]
    private static partial Regex MarkdownHeadingRegex();

    [GeneratedRegex(@"^\s*""([^""]+)""\s*:", RegexOptions.Compiled)]
    private static partial Regex JsonTopKeyRegex();

    [GeneratedRegex(@"^([A-Za-z_][A-Za-z0-9_.-]*)\s*:", RegexOptions.Compiled)]
    private static partial Regex YamlTopKeyRegex();

    [GeneratedRegex(@"^(?:\[([^\]]+)\]|([A-Za-z_][A-Za-z0-9_.-]*)\s*=)", RegexOptions.Compiled)]
    private static partial Regex TomlOutlineRegex();

    [GeneratedRegex(@"^\s*<([A-Za-z_][A-Za-z0-9_.:-]*)(?:\s|>|/>)", RegexOptions.Compiled)]
    private static partial Regex XmlElementRegex();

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
        Dictionary<string, IReadOnlyList<CodeSymbolEntry>> symbolCache = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> seenDirectoryRefs = new(StringComparer.OrdinalIgnoreCase);

        foreach (string rawEntry in contextRefs)
        {
            if (string.IsNullOrWhiteSpace(rawEntry))
            {
                continue;
            }

            string trimmed = rawEntry.Trim();
            ParsedContextRef parsed = ParseContextRef(trimmed);
            string cleanOriginalRef = string.IsNullOrWhiteSpace(parsed.CleanLocator)
                ? trimmed.Replace('\\', '/')
                : parsed.CleanLocator;

            if (string.IsNullOrWhiteSpace(parsed.RawPath))
            {
                deferred.Add(new DeferredContextRef
                {
                    OriginalRef = cleanOriginalRef,
                    Note = parsed.Note,
                    Reason = "引用格式无法解析"
                });
                continue;
            }

            if (!TryResolveWorkspaceFile(fullWorkspaceRoot, fullRepoFallback, parsed.RawPath, out string relativePath, out string fullPath, out string? pathError))
            {
                deferred.Add(new DeferredContextRef
                {
                    OriginalRef = cleanOriginalRef,
                    RelativePath = parsed.RawPath.Replace('\\', '/'),
                    Note = parsed.Note,
                    Reason = pathError ?? "路径无效或超出工作区边界"
                });
                continue;
            }

            if (IsSensitivePath(relativePath))
            {
                deferred.Add(new DeferredContextRef
                {
                    OriginalRef = cleanOriginalRef,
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
                        OriginalRef = cleanOriginalRef,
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
                    OriginalRef = cleanOriginalRef,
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
                        OriginalRef = cleanOriginalRef,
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
                    OriginalRef = cleanOriginalRef,
                    RelativePath = relativePath,
                    Note = parsed.Note,
                    Reason = "文件为空"
                });
                continue;
            }

            if (!string.IsNullOrWhiteSpace(parsed.Symbol))
            {
                if (!TryLocateSymbolRange(lines, parsed.Symbol, out int symStart, out int symEnd))
                {
                    deferred.Add(new DeferredContextRef
                    {
                        OriginalRef = cleanOriginalRef,
                        RelativePath = relativePath,
                        Note = parsed.Note,
                        Reason = $"文件内未定位到符号 `{parsed.Symbol}`（请定向检索该文件）"
                    });
                    continue;
                }

                resolvedSegments.Add(new ResolvedSegment
                {
                    RelativePath = relativePath,
                    OriginalRef = cleanOriginalRef,
                    StartLine = symStart,
                    EndLine = symEnd,
                    TotalFileLines = lines.Length,
                    SymbolName = parsed.Symbol,
                    Note = parsed.Note,
                    IsBareFile = false
                });
            }
            else if (parsed.LineRanges.Count > 0)
            {
                foreach ((int rawStart, int? rawEnd) in parsed.LineRanges)
                {
                    int startLine;
                    int endLine;
                    if (rawEnd.HasValue)
                    {
                        int minLine = Math.Min(rawStart, rawEnd.Value);
                        int maxLine = Math.Max(rawStart, rawEnd.Value);
                        startLine = Math.Clamp(minLine, 1, lines.Length);
                        endLine = Math.Clamp(maxLine, startLine, lines.Length);
                    }
                    else
                    {
                        int anchor = Math.Clamp(rawStart, 1, lines.Length);
                        startLine = Math.Max(1, anchor - SINGLE_LINE_WINDOW_BEFORE);
                        endLine = Math.Min(lines.Length, anchor + SINGLE_LINE_WINDOW_AFTER);
                    }

                    resolvedSegments.Add(new ResolvedSegment
                    {
                        RelativePath = relativePath,
                        OriginalRef = cleanOriginalRef,
                        StartLine = startLine,
                        EndLine = endLine,
                        TotalFileLines = lines.Length,
                        SymbolName = null,
                        Note = parsed.Note,
                        IsBareFile = false
                    });
                }
            }
            else
            {
                resolvedSegments.Add(new ResolvedSegment
                {
                    RelativePath = relativePath,
                    OriginalRef = cleanOriginalRef,
                    StartLine = 1,
                    EndLine = lines.Length,
                    TotalFileLines = lines.Length,
                    SymbolName = null,
                    Note = parsed.Note,
                    IsBareFile = true
                });
            }
        }

        List<ResolvedSegment> mergedSegments = MergeOverlappingSegments(resolvedSegments);

        bool budgetTruncated = false;
        int eligibleCount = Math.Min(mergedSegments.Count, maxRefs);
        for (int i = eligibleCount; i < mergedSegments.Count; i++)
        {
            ResolvedSegment overflowSeg = mergedSegments[i];
            if (!CodeSymbolIndexScanner.TryGetFamily(overflowSeg.RelativePath, out _))
            {
                budgetTruncated = true;
            }

            deferred.Add(new DeferredContextRef
            {
                OriginalRef = overflowSeg.OriginalRef,
                RelativePath = overflowSeg.RelativePath,
                Note = overflowSeg.Note,
                Reason = $"超出上下文内联引用上限（最多 {maxRefs} 条，range L{overflowSeg.StartLine}-L{overflowSeg.EndLine}）"
            });
        }

        // 分类处理：
        // 1) 代码文件（3 语法家族）：零 Roslyn 轻量符号+行号地图（<= 250 B，IsIndexOnly = true，不内联源码、不写无用 dispatch-context.md）；
        // 2) 非代码文档：<= 1536 B 直接内联；> 1536 B 且具结构大纲输出大纲（<= 300 B，IsIndexOnly = true）；
        //    无结构大纲的大纯文本文档走 Two-Pass 公平配额内联（裸文件前 50 行）并按需溢写 dispatch-context.md。
        Dictionary<int, HydratedContextSnippet> orderedSnippets = new();
        List<(int OrderIndex, ResolvedSegment Seg)> inlineDocEntries = [];
        int usedBytes = 0;

        for (int i = 0; i < eligibleCount; i++)
        {
            ResolvedSegment seg = mergedSegments[i];
            string[] lines = fileLinesCache[seg.RelativePath];

            if (CodeSymbolIndexScanner.TryGetFamily(seg.RelativePath, out CodeSyntaxFamily family))
            {
                if (!symbolCache.TryGetValue(seg.RelativePath, out IReadOnlyList<CodeSymbolEntry>? fileSymbols))
                {
                    fileSymbols = CodeSymbolIndexScanner.Scan(lines, family, Path.GetExtension(seg.RelativePath));
                    symbolCache[seg.RelativePath] = fileSymbols;
                }

                string indexContent = FormatCodeSymbolIndex(seg, fileSymbols);
                int indexBytes = Encoding.UTF8.GetByteCount(indexContent);
                if (usedBytes + indexBytes > maxTotalBytes)
                {
                    deferred.Add(new DeferredContextRef
                    {
                        OriginalRef = seg.OriginalRef,
                        RelativePath = seg.RelativePath,
                        Note = seg.Note,
                        Reason = $"超出上下文内联预算（范围 L{seg.StartLine}-L{seg.EndLine}，请按需分段读取）"
                    });
                    continue;
                }

                usedBytes += indexBytes;
                orderedSnippets[i] = new HydratedContextSnippet
                {
                    RelativePath = seg.RelativePath,
                    OriginalRef = seg.OriginalRef,
                    StartLine = seg.StartLine,
                    EndLine = seg.EndLine,
                    TotalFileLines = seg.TotalFileLines,
                    SymbolName = seg.SymbolName,
                    Note = seg.Note,
                    Language = InferFenceLanguage(seg.RelativePath),
                    Content = indexContent,
                    ContentBytes = indexBytes,
                    Truncated = false,
                    IsIndexOnly = true
                };
                continue;
            }

            int rawSegmentBytes = MeasureLinesUtf8Bytes(lines, seg.StartLine, seg.EndLine);
            if (rawSegmentBytes > NON_CODE_INLINE_MAX_BYTES &&
                TryFormatDocumentOutline(seg.RelativePath, lines, seg.StartLine, seg.EndLine, seg.TotalFileLines, out string docOutline))
            {
                int outlineBytes = Encoding.UTF8.GetByteCount(docOutline);
                if (usedBytes + outlineBytes > maxTotalBytes)
                {
                    budgetTruncated = true;
                    deferred.Add(new DeferredContextRef
                    {
                        OriginalRef = seg.OriginalRef,
                        RelativePath = seg.RelativePath,
                        Note = seg.Note,
                        Reason = $"超出上下文内联预算（范围 L{seg.StartLine}-L{seg.EndLine}，请按需分段读取）"
                    });
                    continue;
                }

                usedBytes += outlineBytes;
                orderedSnippets[i] = new HydratedContextSnippet
                {
                    RelativePath = seg.RelativePath,
                    OriginalRef = seg.OriginalRef,
                    StartLine = seg.StartLine,
                    EndLine = seg.EndLine,
                    TotalFileLines = seg.TotalFileLines,
                    SymbolName = seg.SymbolName,
                    Note = seg.Note,
                    Language = InferFenceLanguage(seg.RelativePath),
                    Content = docOutline,
                    ContentBytes = outlineBytes,
                    Truncated = false,
                    IsIndexOnly = true
                };
                continue;
            }

            inlineDocEntries.Add((i, seg));
        }

        // Two-Pass 公平配额水合（仅针对需要正文内联的非代码文档）
        int remainingDocBudget = Math.Max(0, maxTotalBytes - usedBytes);
        int fitDocCount = inlineDocEntries.Count == 0
            ? 0
            : remainingDocBudget < MIN_REMAINING_BUDGET_BYTES && orderedSnippets.Count > 0
                ? 0
                : Math.Min(inlineDocEntries.Count, Math.Max(1, remainingDocBudget / MIN_REMAINING_BUDGET_BYTES));

        for (int i = fitDocCount; i < inlineDocEntries.Count; i++)
        {
            ResolvedSegment seg = inlineDocEntries[i].Seg;
            budgetTruncated = true;
            deferred.Add(new DeferredContextRef
            {
                OriginalRef = seg.OriginalRef,
                RelativePath = seg.RelativePath,
                Note = seg.Note,
                Reason = $"超出上下文内联预算（范围 L{seg.StartLine}-L{seg.EndLine}，请按需分段读取）"
            });
        }

        List<(int OrderIndex, ResolvedSegment Seg, int InlineEndLine, bool BareCapped, string Formatted, int ActualEndLine, int BytesUsed, bool ByteTruncated)> allocated = [];
        int docUsedBytes = 0;

        if (fitDocCount > 0)
        {
            int pass1Budget = Math.Min(maxSnippetBytes, Math.Max(MIN_REMAINING_BUDGET_BYTES, remainingDocBudget / fitDocCount));
            for (int i = 0; i < fitDocCount; i++)
            {
                (int orderIdx, ResolvedSegment seg) = inlineDocEntries[i];
                string[] lines = fileLinesCache[seg.RelativePath];
                int inlineEnd = seg.IsBareFile
                    ? Math.Min(seg.EndLine, seg.StartLine + BoardCoreConsts.DEFAULT_CONTEXT_HYDRATION_BARE_FILE_MAX_LINES - 1)
                    : seg.EndLine;
                bool bareCapped = seg.IsBareFile && inlineEnd < seg.EndLine;
                int effectiveBudget = Math.Min(pass1Budget, Math.Max(0, remainingDocBudget - docUsedBytes));
                (string formatted, int actualEndLine, int bytesUsed, bool byteTruncated) = FormatNumberedLines(
                    lines,
                    seg.StartLine,
                    inlineEnd,
                    effectiveBudget);

                docUsedBytes += bytesUsed;
                allocated.Add((orderIdx, seg, inlineEnd, bareCapped, formatted, actualEndLine, bytesUsed, byteTruncated));
            }

            int remainingSlack = Math.Max(0, remainingDocBudget - docUsedBytes);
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
                        docUsedBytes += delta;
                        remainingSlack -= delta;
                        allocated[idx] = (item.OrderIndex, item.Seg, item.InlineEndLine, item.BareCapped, formatted, actualEndLine, bytesUsed, byteTruncated);
                    }
                }
            }
        }

        usedBytes += docUsedBytes;
        foreach (var item in allocated)
        {
            bool snippetTruncated = item.ByteTruncated || item.BareCapped;
            if (snippetTruncated)
            {
                budgetTruncated = true;
            }

            orderedSnippets[item.OrderIndex] = new HydratedContextSnippet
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
                Truncated = snippetTruncated,
                IsIndexOnly = false
            };
        }

        List<HydratedContextSnippet> snippets = orderedSnippets
            .OrderBy(kv => kv.Key)
            .Select(kv => kv.Value)
            .ToList();

        List<ResolvedSegment> nonCodeSpillSegments = mergedSegments
            .Where(s => !CodeSymbolIndexScanner.TryGetFamily(s.RelativePath, out _))
            .ToList();

        string? diskPackPath = null;
        int diskPackBytes = 0;
        if (budgetTruncated && !string.IsNullOrWhiteSpace(storageDirPath) && nonCodeSpillSegments.Count > 0)
        {
            (diskPackPath, diskPackBytes) = TryWriteDiskContextPack(
                storageDirPath,
                nonCodeSpillSegments,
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
        public string CleanLocator { get; init; } = string.Empty;
        public string RawPath { get; init; } = string.Empty;
        public IReadOnlyList<(int Start, int? End)> LineRanges { get; init; } = [];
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

    private static string FormatCodeSymbolIndex(ResolvedSegment seg, IReadOnlyList<CodeSymbolEntry> allSymbols)
    {
        string header = $"({seg.TotalFileLines}L) [L{seg.StartLine}-L{seg.EndLine}]";

        List<CodeSymbolEntry> matched = [];
        if (!string.IsNullOrWhiteSpace(seg.SymbolName))
        {
            foreach (CodeSymbolEntry entry in allSymbols)
            {
                if (string.Equals(entry.Name, seg.SymbolName, StringComparison.OrdinalIgnoreCase))
                {
                    matched.Add(entry);
                }
            }

            if (matched.Count == 0)
            {
                matched.Add(new CodeSymbolEntry(seg.SymbolName.Trim(), seg.StartLine, seg.EndLine, false));
            }
            else
            {
                foreach (CodeSymbolEntry entry in allSymbols)
                {
                    if (entry.StartLine <= seg.EndLine && entry.EndLine >= seg.StartLine &&
                        !matched.Contains(entry))
                    {
                        matched.Add(entry);
                    }
                }
            }
        }
        else if (!seg.IsBareFile)
        {
            foreach (CodeSymbolEntry entry in allSymbols)
            {
                if (entry.StartLine <= seg.EndLine && entry.EndLine >= seg.StartLine)
                {
                    matched.Add(entry);
                }
            }
        }
        else
        {
            matched.AddRange(allSymbols);
        }

        if (matched.Count == 0)
        {
            return header;
        }

        return FormatBoundedIndexEntries(
            header,
            matched.Select(s => $"{s.Name} L{s.StartLine}-L{s.EndLine}").ToList(),
            MAX_INDEX_SYMBOLS,
            CODE_INDEX_MAX_BYTES);
    }

    private static bool TryFormatDocumentOutline(
        string relativePath,
        string[] lines,
        int startLine,
        int endLine,
        int totalFileLines,
        out string outline)
    {
        outline = string.Empty;
        string ext = Path.GetExtension(relativePath).ToLowerInvariant();
        if (ext is not (".md" or ".json" or ".yaml" or ".yml" or ".toml" or ".xml"))
        {
            return false;
        }

        List<string> entries = [];
        bool inCodeFence = false;
        int jsonDepth = 0;
        bool inBlockComment = false;

        int clampedStart = Math.Clamp(startLine, 1, lines.Length);
        int clampedEnd = Math.Clamp(endLine, clampedStart, lines.Length);

        for (int i = clampedStart - 1; i < clampedEnd; i++)
        {
            string line = lines[i];
            int lineNo = i + 1;
            string trimmed = line.Trim();
            if (trimmed.Length == 0)
            {
                continue;
            }

            switch (ext)
            {
                case ".md":
                    if (trimmed.StartsWith("```", StringComparison.Ordinal))
                    {
                        inCodeFence = !inCodeFence;
                        break;
                    }
                    if (!inCodeFence)
                    {
                        Match mdMatch = MarkdownHeadingRegex().Match(trimmed);
                        if (mdMatch.Success)
                        {
                            string heading = mdMatch.Groups[2].Value.Trim();
                            if (heading.Length > 32) heading = heading[..32] + "…";
                            entries.Add($"{mdMatch.Groups[1].Value} {heading} L{lineNo}");
                        }
                    }
                    break;

                case ".json":
                    if (jsonDepth == 1)
                    {
                        Match jsonMatch = JsonTopKeyRegex().Match(line);
                        if (jsonMatch.Success)
                        {
                            entries.Add($"{jsonMatch.Groups[1].Value} L{lineNo}");
                        }
                    }
                    CodeSymbolIndexScanner.CountBracesSimple(line, ref inBlockComment, out int opens, out int closes);
                    jsonDepth = Math.Max(0, jsonDepth + opens - closes);
                    break;

                case ".yaml" or ".yml":
                    if (!trimmed.StartsWith('#') && !char.IsWhiteSpace(line[0]))
                    {
                        Match yamlMatch = YamlTopKeyRegex().Match(line);
                        if (yamlMatch.Success)
                        {
                            entries.Add($"{yamlMatch.Groups[1].Value} L{lineNo}");
                        }
                    }
                    break;

                case ".toml":
                    if (!trimmed.StartsWith('#') && !char.IsWhiteSpace(line[0]))
                    {
                        Match tomlMatch = TomlOutlineRegex().Match(line);
                        if (tomlMatch.Success)
                        {
                            string label = tomlMatch.Groups[1].Success
                                ? $"[{tomlMatch.Groups[1].Value.Trim()}]"
                                : tomlMatch.Groups[2].Value.Trim();
                            entries.Add($"{label} L{lineNo}");
                        }
                    }
                    break;

                case ".xml":
                    if (!trimmed.StartsWith("<?", StringComparison.Ordinal) &&
                        !trimmed.StartsWith("<!--", StringComparison.Ordinal) &&
                        !trimmed.StartsWith("</", StringComparison.Ordinal))
                    {
                        int leadingSpaces = 0;
                        while (leadingSpaces < line.Length && (line[leadingSpaces] == ' ' || line[leadingSpaces] == '\t'))
                        {
                            leadingSpaces++;
                        }
                        if (leadingSpaces <= 4)
                        {
                            Match xmlMatch = XmlElementRegex().Match(line);
                            if (xmlMatch.Success)
                            {
                                entries.Add($"<{xmlMatch.Groups[1].Value}> L{lineNo}");
                            }
                        }
                    }
                    break;
            }
        }

        if (entries.Count == 0)
        {
            return false;
        }

        string header = $"({totalFileLines}L) [L{clampedStart}-L{clampedEnd}]";
        outline = FormatBoundedIndexEntries(header, entries, MAX_OUTLINE_ENTRIES, DOC_OUTLINE_MAX_BYTES);
        return true;
    }

    private static string FormatBoundedIndexEntries(
        string header,
        IReadOnlyList<string> entries,
        int maxEntries,
        int maxBytes)
    {
        if (entries.Count == 0)
        {
            return header;
        }

        StringBuilder sb = new();
        sb.Append(header).Append(": ");
        int usedBytes = Encoding.UTF8.GetByteCount(sb.ToString());
        int included = 0;
        int limit = Math.Min(entries.Count, maxEntries);

        for (int i = 0; i < limit; i++)
        {
            string token = entries[i];
            string sep = included == 0 ? string.Empty : ", ";
            int remainingAfterThis = entries.Count - (i + 1);
            int overflowReserve = remainingAfterThis > 0
                ? Encoding.UTF8.GetByteCount($", ... +{remainingAfterThis}")
                : 0;
            int candidateBytes = Encoding.UTF8.GetByteCount(sep) + Encoding.UTF8.GetByteCount(token);

            if (usedBytes + candidateBytes + overflowReserve > maxBytes)
            {
                if (included == 0)
                {
                    int avail = Math.Max(16, maxBytes - usedBytes - overflowReserve);
                    string clipped = TruncateUtf8(token, avail);
                    sb.Append(clipped);
                    usedBytes += Encoding.UTF8.GetByteCount(clipped);
                    included = 1;
                }
                break;
            }

            sb.Append(sep).Append(token);
            usedBytes += candidateBytes;
            included++;
        }

        int omitted = entries.Count - included;
        if (omitted > 0)
        {
            string suffix = $", ... +{omitted}";
            if (usedBytes + Encoding.UTF8.GetByteCount(suffix) <= maxBytes)
            {
                sb.Append(suffix);
            }
        }

        return sb.ToString();
    }

    private static int MeasureLinesUtf8Bytes(string[] lines, int startLine, int endLine)
    {
        int clampedStart = Math.Clamp(startLine, 1, lines.Length);
        int clampedEnd = Math.Clamp(endLine, clampedStart, lines.Length);
        int total = 0;
        for (int i = clampedStart - 1; i < clampedEnd; i++)
        {
            total += Encoding.UTF8.GetByteCount(lines[i]) + 1;
        }
        return total;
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
        string cleanLocator = locator.Replace('\\', '/');
        if (string.IsNullOrWhiteSpace(locator))
        {
            return new ParsedContextRef { CleanLocator = cleanLocator, Note = note };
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

        List<(int Start, int? End)> lineRanges = [];
        if (symbol is null)
        {
            Match match = TrailingLineRangesRegex().Match(locator);
            // Windows 盘符守卫：如 D:123 中冒号位于索引 1 且首字符为字母，跳过行号剥离
            if (match.Success && !(match.Index == 1 && char.IsLetter(locator[0])))
            {
                string pathPart = locator[..match.Index].Trim();
                if (!string.IsNullOrWhiteSpace(pathPart))
                {
                    string rangesSpec = match.Groups[1].Value;
                    bool allValid = true;
                    foreach (string rawRange in rangesSpec.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries))
                    {
                        int dashIdx = rawRange.IndexOf('-');
                        if (dashIdx < 0)
                        {
                            if (int.TryParse(rawRange, out int single))
                            {
                                lineRanges.Add((single, null));
                            }
                            else
                            {
                                allValid = false;
                                break;
                            }
                        }
                        else if (int.TryParse(rawRange[..dashIdx], out int s) &&
                                 int.TryParse(rawRange[(dashIdx + 1)..], out int e))
                        {
                            lineRanges.Add((s, e));
                        }
                        else
                        {
                            allValid = false;
                            break;
                        }
                    }

                    if (allValid && lineRanges.Count > 0)
                    {
                        locator = pathPart;
                    }
                    else
                    {
                        lineRanges.Clear();
                    }
                }
            }
        }

        return new ParsedContextRef
        {
            CleanLocator = cleanLocator,
            RawPath = locator.Trim(),
            LineRanges = lineRanges,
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
            List<string> readLines = [];
            while (reader.ReadLine() is { } line)
            {
                readLines.Add(line);
            }
            lines = readLines.ToArray();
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
            ".gd" => "gdscript",
            ".lua" => "lua",
            ".rb" => "ruby",
            ".css" => "css",
            ".html" or ".htm" => "html",
            ".xml" or ".csproj" or ".props" or ".targets" or ".sln" => "xml",
            ".yml" or ".yaml" => "yaml",
            ".toml" => "toml",
            ".sql" => "sql",
            ".sh" or ".bash" => "bash",
            ".go" => "go",
            ".rs" => "rust",
            ".java" => "java",
            ".kt" => "kotlin",
            ".swift" => "swift",
            ".php" => "php",
            ".cpp" or ".cc" or ".cxx" or ".c" or ".h" or ".hpp" => "cpp",
            _ => string.Empty
        };
    }

    private enum CodeSyntaxFamily
    {
        Brace = 0,
        Indent = 1,
        ScriptKeyword = 2
    }

    private sealed record CodeSymbolEntry(string Name, int StartLine, int EndLine, bool IsType);

    /// <summary>
    /// 零 Roslyn 三语法家族轻量符号行号扫描器（<= 250 行，单趟 [GeneratedRegex] 扫描）。
    /// </summary>
    private static partial class CodeSymbolIndexScanner
    {
        private static readonly HashSet<string> ControlKeywords = new(StringComparer.Ordinal)
        {
            "if", "else", "for", "foreach", "while", "switch", "catch", "lock", "using",
            "return", "throw", "new", "case", "yield", "await", "sizeof", "typeof", "nameof",
            "default", "where", "when", "assert", "super", "this", "base", "try", "do", "fixed",
            // C# / 类 C 修饰符与关键字黑名单，避免元组返回类型或复杂签名回溯误采修饰符为方法名
            "static", "public", "private", "protected", "internal", "async", "virtual",
            "override", "sealed", "abstract", "extern", "unsafe", "readonly", "partial",
            "ref", "out", "in", "params", "const", "volatile", "export", "inline",
            "constexpr", "final", "synchronized", "open", "suspend", "operator", "implicit", "explicit"
        };

        [GeneratedRegex(@"\b(?:(?:class|struct|record(?:\s+(?:class|struct))?|interface|enum|trait)\s+(?<name>[A-Za-z_][A-Za-z0-9_]*)|impl(?:<[^>\n]+>)?\s+(?:[A-Za-z_][A-Za-z0-9_:<>]*\s+for\s+)?(?<name>[A-Za-z_][A-Za-z0-9_]*)|type\s+(?<name>[A-Za-z_][A-Za-z0-9_]*)\s+(?:struct|interface)\b)", RegexOptions.Compiled)]
        private static partial Regex BraceTypeRegex();
        [GeneratedRegex(@"\b(?:func\s*\([^)]*\)\s*(?<name>[A-Za-z_][A-Za-z0-9_]*)\s*\(|(?:function|fn|func|fun)\s+(?<name>[A-Za-z_][A-Za-z0-9_]*)\s*(?:<[^>\n]*>)?\s*\(|(?:export\s+)?(?:const|let|var)\s+(?<name>[A-Za-z_][A-Za-z0-9_]*)\s*=\s*(?:async\s*)?(?:\([^)]*\)|[A-Za-z_][A-Za-z0-9_]*)\s*=>)", RegexOptions.Compiled)]
        private static partial Regex BraceKeywordFuncRegex();
        [GeneratedRegex(@"^(?:(?:public|private|protected|internal|static|async|virtual|override|sealed|abstract|readonly|extern|unsafe|partial|export|inline|constexpr|final|synchronized|open|suspend|new|ref)\s+)+(?:(?:\((?:[^()\n]|\([^()\n]*\))+\)\??|[A-Za-z_~][A-Za-z0-9_\.\[\]\?\*&:]*(?:<(?:[^<>\n]|<[^<>\n]*>)*>[A-Za-z0-9_\.\[\]\?\*&:]*)?)\s+)*(?<name>[A-Za-z_~][A-Za-z0-9_]*)\s*(?:<[^>\n]*>)?\s*\(", RegexOptions.Compiled)]
        private static partial Regex BraceMemberMethodRegex();
        [GeneratedRegex(@"^(?:(?:async|get|set)\s+|\((?:[^()\n]|\([^()\n]*\))+\)\??\s+|(?:[A-Za-z_][A-Za-z0-9_<>*&:\[\]\?]*\s+))?(?<name>[A-Za-z_~][A-Za-z0-9_]*)\s*(?:<[^>\n]*>)?\s*\([^;]*\)\s*(?::\s*[^={\n]+)?(?:const\s*)?\{?\s*$", RegexOptions.Compiled)]
        private static partial Regex BraceImplicitMethodRegex();
        [GeneratedRegex(@"^(?<indent>[ \t]*)(?:async\s+)?(?<kind>class|def|func)\s+(?<name>[A-Za-z_][A-Za-z0-9_]*)", RegexOptions.Compiled)]
        private static partial Regex IndentDeclRegex();
        [GeneratedRegex(@"^\s*(?:class|function|filter)\s+(?:(?:global|script|private|local):)?(?<name>[A-Za-z_][A-Za-z0-9_-]*)", RegexOptions.Compiled | RegexOptions.IgnoreCase)]
        private static partial Regex Ps1DeclRegex();
        [GeneratedRegex(@"^\s*(?:function\s+(?<name>[A-Za-z_][A-Za-z0-9_-]*)|(?<name>[A-Za-z_][A-Za-z0-9_-]*)\s*\(\s*\)\s*\{?)", RegexOptions.Compiled)]
        private static partial Regex ShellDeclRegex();
        [GeneratedRegex(@"^\s*(?:local\s+)?function\s+(?<name>[A-Za-z_][A-Za-z0-9_.:]*)", RegexOptions.Compiled)]
        private static partial Regex LuaDeclRegex();
        [GeneratedRegex(@"^\s*(?<kind>class|module|def)\s+(?<name>[A-Za-z_][A-Za-z0-9_.:!?=]*)", RegexOptions.Compiled)]
        private static partial Regex RubyDeclRegex();
        [GeneratedRegex(@"\b(?:function|if|for|while|repeat)\b", RegexOptions.Compiled)]
        private static partial Regex LuaBlockOpenRegex();
        [GeneratedRegex(@"\b(?:end|until)\b", RegexOptions.Compiled)]
        private static partial Regex LuaBlockCloseRegex();
        [GeneratedRegex(@"\b(?:class|module|def|if|unless|case|while|until|for|begin|do)\b", RegexOptions.Compiled)]
        private static partial Regex RubyBlockOpenRegex();
        [GeneratedRegex(@"\bend\b", RegexOptions.Compiled)]
        private static partial Regex RubyBlockCloseRegex();

        public static bool TryGetFamily(string relativePath, out CodeSyntaxFamily family)
        {
            switch (Path.GetExtension(relativePath).ToLowerInvariant())
            {
                case ".cs" or ".ts" or ".tsx" or ".js" or ".jsx" or ".mjs" or ".cjs" or ".java" or ".kt" or
                     ".go" or ".rs" or ".cpp" or ".cc" or ".cxx" or ".c" or ".h" or ".hpp" or ".swift" or ".php":
                    family = CodeSyntaxFamily.Brace; return true;
                case ".py" or ".gd":
                    family = CodeSyntaxFamily.Indent; return true;
                case ".ps1" or ".sh" or ".bash" or ".lua" or ".rb":
                    family = CodeSyntaxFamily.ScriptKeyword; return true;
                default:
                    family = default; return false;
            }
        }

        public static IReadOnlyList<CodeSymbolEntry> Scan(string[] lines, CodeSyntaxFamily family, string extension) =>
            family switch
            {
                CodeSyntaxFamily.Brace => ScanBraceFamily(lines),
                CodeSyntaxFamily.Indent => ScanIndentFamily(lines),
                CodeSyntaxFamily.ScriptKeyword => ScanScriptKeywordFamily(lines, extension.ToLowerInvariant()),
                _ => []
            };

        private static List<CodeSymbolEntry> ScanBraceFamily(string[] lines)
        {
            List<CodeSymbolEntry> results = [];
            List<(string Name, int StartLine, int OpenDepth, bool IsType)> active = [];
            (string Name, int StartLine, int WaitLines, bool IsType)? pending = null;
            int depth = 0;
            bool inBlockComment = false;
            for (int i = 0; i < lines.Length; i++)
            {
                int lineNo = i + 1;
                string code = StripCommentsAndCountBraces(lines[i], hashComment: false, ref inBlockComment, out int opens, out int closes, out bool hasOpen, out bool hasSemi);
                string trimmed = code.Trim();
                if (pending is { } p)
                {
                    if (hasOpen)
                    {
                        if (depth + opens - closes <= depth) results.Add(new(p.Name, p.StartLine, lineNo, p.IsType));
                        else active.Add((p.Name, p.StartLine, depth, p.IsType));
                        pending = null;
                    }
                    else if (hasSemi || p.WaitLines <= 0)
                    {
                        results.Add(new(p.Name, p.StartLine, hasSemi ? lineNo : p.StartLine, p.IsType));
                        pending = null;
                    }
                    else pending = (p.Name, p.StartLine, p.WaitLines - 1, p.IsType);
                }
                if (trimmed.Length > 0 && depth <= 2 && pending is null && TryMatchBraceDecl(trimmed, depth, hasSemi, out string name, out bool isType) && !ControlKeywords.Contains(name))
                {
                    int nextDepth = Math.Max(0, depth + opens - closes);
                    if (hasOpen && nextDepth <= depth) results.Add(new(name, lineNo, lineNo, isType));
                    else if (hasOpen) active.Add((name, lineNo, depth, isType));
                    else if (hasSemi) results.Add(new(name, lineNo, lineNo, isType));
                    else pending = (name, lineNo, 3, isType);
                }
                depth = Math.Max(0, depth + opens - closes);
                for (int k = active.Count - 1; k >= 0; k--)
                {
                    if (active[k].OpenDepth >= depth) { results.Add(new(active[k].Name, active[k].StartLine, lineNo, active[k].IsType)); active.RemoveAt(k); }
                }
            }
            if (pending is { } lp) results.Add(new(lp.Name, lp.StartLine, lp.StartLine, lp.IsType));
            foreach (var open in active) results.Add(new(open.Name, open.StartLine, lines.Length, open.IsType));
            return SortSymbols(results);
        }

        private static bool TryMatchBraceDecl(string trimmed, int depth, bool hasSemi, out string name, out bool isType)
        {
            name = string.Empty; isType = false;
            Match m = BraceTypeRegex().Match(trimmed);
            if (m.Success) { name = m.Groups["name"].Value; isType = true; return !ControlKeywords.Contains(name); }
            m = BraceKeywordFuncRegex().Match(trimmed);
            if (m.Success) { name = m.Groups["name"].Value; return !ControlKeywords.Contains(name); }
            m = BraceMemberMethodRegex().Match(trimmed);
            if (m.Success)
            {
                string c = m.Groups["name"].Value;
                int parenIdx = trimmed.IndexOf('('), eqIdx = trimmed.IndexOf('=');
                if (!ControlKeywords.Contains(c) && (eqIdx < 0 || eqIdx > parenIdx || trimmed.Contains("=>", StringComparison.Ordinal))) { name = c; return true; }
            }
            if (!hasSemi && depth <= 1 && !trimmed.Contains('='))
            {
                m = BraceImplicitMethodRegex().Match(trimmed);
                if (m.Success && !ControlKeywords.Contains(m.Groups["name"].Value)) { name = m.Groups["name"].Value; return true; }
            }
            return false;
        }

        private static List<CodeSymbolEntry> ScanIndentFamily(string[] lines)
        {
            List<CodeSymbolEntry> results = [];
            List<(string Name, int StartLine, int Indent, bool IsType)> stack = [];
            int lastCodeLine = 0;
            for (int i = 0; i < lines.Length; i++)
            {
                int lineNo = i + 1;
                string line = lines[i], trimmed = line.Trim();
                if (trimmed.Length == 0 || trimmed.StartsWith('#')) continue;
                int indent = 0;
                foreach (char ch in line) { if (ch == ' ') indent++; else if (ch == '\t') indent += 4; else break; }
                while (stack.Count > 0 && indent <= stack[^1].Indent)
                {
                    var top = stack[^1]; stack.RemoveAt(stack.Count - 1);
                    results.Add(new(top.Name, top.StartLine, Math.Max(top.StartLine, lastCodeLine), top.IsType));
                }
                Match m = IndentDeclRegex().Match(line);
                if (m.Success) stack.Add((m.Groups["name"].Value, lineNo, indent, string.Equals(m.Groups["kind"].Value, "class", StringComparison.Ordinal)));
                lastCodeLine = lineNo;
            }
            while (stack.Count > 0)
            {
                var top = stack[^1]; stack.RemoveAt(stack.Count - 1);
                results.Add(new(top.Name, top.StartLine, Math.Max(top.StartLine, lastCodeLine), top.IsType));
            }
            return SortSymbols(results);
        }

        private static List<CodeSymbolEntry> ScanScriptKeywordFamily(string[] lines, string ext)
        {
            List<CodeSymbolEntry> results = [];
            List<(string Name, int StartLine, int OpenDepth, bool IsType)> active = [];
            int depth = 0;
            bool dummyBlock = false;
            bool braceScript = ext is ".ps1" or ".sh" or ".bash";
            bool isPs1 = ext == ".ps1", isLua = ext == ".lua";
            for (int i = 0; i < lines.Length; i++)
            {
                int lineNo = i + 1;
                string code = isLua
                    ? (lines[i].IndexOf("--", StringComparison.Ordinal) is int ci and >= 0 ? lines[i][..ci] : lines[i])
                    : StripCommentsAndCountBraces(lines[i], hashComment: true, ref dummyBlock, out _, out _, out _, out _);
                if (string.IsNullOrWhiteSpace(code)) continue;
                int opens = 0, closes = 0; bool hasOpen = false;
                if (braceScript) StripCommentsAndCountBraces(lines[i], hashComment: true, ref dummyBlock, out opens, out closes, out hasOpen, out _);
                Match decl = braceScript ? (isPs1 ? Ps1DeclRegex().Match(code) : ShellDeclRegex().Match(code)) : (isLua ? LuaDeclRegex().Match(code) : RubyDeclRegex().Match(code));
                if (decl.Success)
                {
                    bool isType = !braceScript && !isLua && decl.Groups["kind"].Value is "class" or "module";
                    if (braceScript && hasOpen && depth + opens - closes <= depth) results.Add(new(decl.Groups["name"].Value, lineNo, lineNo, false));
                    else active.Add((decl.Groups["name"].Value, lineNo, depth, isType));
                }
                if (!braceScript)
                {
                    opens = isLua ? LuaBlockOpenRegex().Matches(code).Count : RubyBlockOpenRegex().Matches(code).Count;
                    closes = isLua ? LuaBlockCloseRegex().Matches(code).Count : RubyBlockCloseRegex().Matches(code).Count;
                }
                depth = Math.Max(0, depth + opens - closes);
                for (int k = active.Count - 1; k >= 0; k--)
                {
                    if (active[k].OpenDepth >= depth && (!braceScript || opens > 0 || closes > 0))
                    {
                        results.Add(new(active[k].Name, active[k].StartLine, lineNo, active[k].IsType));
                        active.RemoveAt(k);
                    }
                }
            }
            foreach (var open in active) results.Add(new(open.Name, open.StartLine, lines.Length, open.IsType));
            return SortSymbols(results);
        }

        public static void CountBracesSimple(string line, ref bool inBlockComment, out int opens, out int closes) =>
            StripCommentsAndCountBraces(line, hashComment: false, ref inBlockComment, out opens, out closes, out _, out _);

        private static string StripCommentsAndCountBraces(string line, bool hashComment, ref bool inBlockComment, out int opens, out int closes, out bool hasOpenBrace, out bool hasSemicolon)
        {
            opens = 0; closes = 0; hasOpenBrace = false; hasSemicolon = false;
            StringBuilder sb = new(line.Length);
            bool inDouble = false, inSingle = false, escaped = false;
            for (int i = 0; i < line.Length; i++)
            {
                char c = line[i];
                if (!hashComment && inBlockComment) { if (c == '*' && i + 1 < line.Length && line[i + 1] == '/') { inBlockComment = false; i++; } continue; }
                if (escaped) { escaped = false; continue; }
                if (c == '\\' && (inDouble || inSingle)) { escaped = true; continue; }
                if (!inSingle && c == '"') { inDouble = !inDouble; continue; }
                if (!inDouble && c == '\'') { inSingle = !inSingle; continue; }
                if (inDouble || inSingle) continue;
                if (hashComment && c == '#') break;
                if (!hashComment && c == '/' && i + 1 < line.Length && line[i + 1] == '/') break;
                if (!hashComment && c == '/' && i + 1 < line.Length && line[i + 1] == '*') { inBlockComment = true; i++; continue; }
                if (c == '{') { opens++; hasOpenBrace = true; } else if (c == '}') closes++; else if (c == ';') hasSemicolon = true;
                sb.Append(c);
            }
            return sb.ToString();
        }

        private static List<CodeSymbolEntry> SortSymbols(List<CodeSymbolEntry> results)
        {
            results.Sort((a, b) => a.StartLine != b.StartLine ? a.StartLine.CompareTo(b.StartLine) : b.EndLine.CompareTo(a.EndLine));
            return results;
        }
    }
}
