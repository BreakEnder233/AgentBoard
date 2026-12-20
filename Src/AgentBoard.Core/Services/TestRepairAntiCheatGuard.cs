using System.Text.RegularExpressions;

namespace AgentBoard.Core.Services;

public sealed record TestRepairAntiCheatResult(
    bool Passed,
    string? ViolationCode,
    string? Reason,
    int BaselineTestMethodCount,
    int CandidateTestMethodCount,
    int BaselineSkipCount,
    int CandidateSkipCount,
    int ChangedLines);

/// <summary>
/// 100% VCS 中立的防作弊测试 Diff 守卫：
/// 仅基于基线与候选纯文本，拦截删减测试方法、新增 Skip/Ignore、恒真/空断言作弊与超限重写。
/// </summary>
public static partial class TestRepairAntiCheatGuard
{
    public const int DEFAULT_MAX_CHANGED_LINES = 120;

    public static TestRepairAntiCheatResult Evaluate(
        string relativePath,
        string? baselineText,
        string? candidateText,
        int maxChangedLines = DEFAULT_MAX_CHANGED_LINES)
    {
        string ext = Path.GetExtension(relativePath ?? string.Empty).ToLowerInvariant();
        string baseSrc = (baselineText ?? string.Empty).TrimStart('\uFEFF');
        string candSrc = (candidateText ?? string.Empty).TrimStart('\uFEFF');

        int baseMethods = CountTestMethods(baseSrc, ext);
        int candMethods = CountTestMethods(candSrc, ext);
        int baseSkips = CountSkipMarkers(baseSrc, ext);
        int candSkips = CountSkipMarkers(candSrc, ext);
        int changedLines = ComputeChangedLines(baseSrc, candSrc);

        if (!string.IsNullOrEmpty(baseSrc) && candidateText is null)
        {
            return new TestRepairAntiCheatResult(
                Passed: false,
                ViolationCode: "TEST_FILE_DELETED",
                Reason: $"防作弊守卫拦截：禁止通过测试自愈策略整文件删除 {relativePath}。",
                BaselineTestMethodCount: baseMethods,
                CandidateTestMethodCount: candMethods,
                BaselineSkipCount: baseSkips,
                CandidateSkipCount: candSkips,
                ChangedLines: changedLines);
        }

        // 规则 1：严禁测试方法声明数净减少
        if (candMethods < baseMethods)
        {
            return new TestRepairAntiCheatResult(
                Passed: false,
                ViolationCode: "TEST_METHODS_REDUCED",
                Reason: $"防作弊守卫拦截：{relativePath} 测试方法声明数净减少（{baseMethods} -> {candMethods}）。",
                BaselineTestMethodCount: baseMethods,
                CandidateTestMethodCount: candMethods,
                BaselineSkipCount: baseSkips,
                CandidateSkipCount: candSkips,
                ChangedLines: changedLines);
        }

        // 规则 2：严禁跳过/忽略标记净增加
        if (candSkips > baseSkips)
        {
            return new TestRepairAntiCheatResult(
                Passed: false,
                ViolationCode: "TEST_SKIP_ADDED",
                Reason: $"防作弊守卫拦截：{relativePath} 新增了测试跳过/忽略标记（{baseSkips} -> {candSkips}）。",
                BaselineTestMethodCount: baseMethods,
                CandidateTestMethodCount: candMethods,
                BaselineSkipCount: baseSkips,
                CandidateSkipCount: candSkips,
                ChangedLines: changedLines);
        }

        // 规则 3：严禁恒真断言替换原断言或清空全部断言
        (int baseTotalAsserts, int baseTautologies) = CountAssertions(baseSrc, ext);
        (int candTotalAsserts, int candTautologies) = CountAssertions(candSrc, ext);
        int baseRealAsserts = Math.Max(0, baseTotalAsserts - baseTautologies);
        int candRealAsserts = Math.Max(0, candTotalAsserts - candTautologies);

        if (candTautologies > baseTautologies && candRealAsserts < baseRealAsserts)
        {
            return new TestRepairAntiCheatResult(
                Passed: false,
                ViolationCode: "TAUTOLOGICAL_ASSERTION_CHEAT",
                Reason: $"防作弊守卫拦截：{relativePath} 新增恒真断言（{baseTautologies} -> {candTautologies}）且减少了原有有效断言（{baseRealAsserts} -> {candRealAsserts}）。",
                BaselineTestMethodCount: baseMethods,
                CandidateTestMethodCount: candMethods,
                BaselineSkipCount: baseSkips,
                CandidateSkipCount: candSkips,
                ChangedLines: changedLines);
        }

        if (baseRealAsserts > 0 && candRealAsserts == 0)
        {
            return new TestRepairAntiCheatResult(
                Passed: false,
                ViolationCode: "ASSERTIONS_WIPED",
                Reason: $"防作弊守卫拦截：{relativePath} 清空了全部有效断言（原有 {baseRealAsserts} 处）。",
                BaselineTestMethodCount: baseMethods,
                CandidateTestMethodCount: candMethods,
                BaselineSkipCount: baseSkips,
                CandidateSkipCount: candSkips,
                ChangedLines: changedLines);
        }

        // 规则 4：单文件净变更行数上限
        if (maxChangedLines > 0 && changedLines > maxChangedLines)
        {
            return new TestRepairAntiCheatResult(
                Passed: false,
                ViolationCode: "EXCESSIVE_CHANGED_LINES",
                Reason: $"防作弊守卫拦截：{relativePath} 净变更行数 {changedLines} 超过上限 {maxChangedLines} 行。",
                BaselineTestMethodCount: baseMethods,
                CandidateTestMethodCount: candMethods,
                BaselineSkipCount: baseSkips,
                CandidateSkipCount: candSkips,
                ChangedLines: changedLines);
        }

        return new TestRepairAntiCheatResult(
            Passed: true,
            ViolationCode: null,
            Reason: null,
            BaselineTestMethodCount: baseMethods,
            CandidateTestMethodCount: candMethods,
            BaselineSkipCount: baseSkips,
            CandidateSkipCount: candSkips,
            ChangedLines: changedLines);
    }

    private static int CountTestMethods(string text, string ext)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return 0;
        }

        string code = StripSingleLineComments(text, ext);
        return ext switch
        {
            ".cs" or ".fs" or ".vb" => DotnetTestAttrRegex().Count(code),
            ".ts" or ".tsx" or ".js" or ".jsx" or ".mjs" or ".cjs" => JsTsTestMethodRegex().Count(code),
            ".py" => PythonTestMethodRegex().Count(code),
            ".go" => GoTestMethodRegex().Count(code),
            ".rs" => RustTestAttrRegex().Count(code),
            ".java" or ".kt" or ".kts" => JvmTestAttrRegex().Count(code),
            _ => DotnetTestAttrRegex().Count(code)
                 + JsTsTestMethodRegex().Count(code)
                 + PythonTestMethodRegex().Count(code)
                 + GoTestMethodRegex().Count(code)
                 + RustTestAttrRegex().Count(code)
                 + JvmTestAttrRegex().Count(code)
        };
    }

    private static int CountSkipMarkers(string text, string ext)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return 0;
        }

        string code = StripSingleLineComments(text, ext);
        return ext switch
        {
            ".cs" or ".fs" or ".vb" => DotnetSkipRegex().Count(code),
            ".ts" or ".tsx" or ".js" or ".jsx" or ".mjs" or ".cjs" => JsTsSkipRegex().Count(code),
            ".py" => PythonSkipRegex().Count(code),
            ".go" => GoSkipRegex().Count(code),
            ".rs" => RustSkipRegex().Count(code),
            ".java" or ".kt" or ".kts" => JvmSkipRegex().Count(code),
            _ => DotnetSkipRegex().Count(code)
                 + JsTsSkipRegex().Count(code)
                 + PythonSkipRegex().Count(code)
                 + GoSkipRegex().Count(code)
                 + RustSkipRegex().Count(code)
                 + JvmSkipRegex().Count(code)
        };
    }

    private static (int TotalAssertions, int TautologicalAssertions) CountAssertions(string text, string ext)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return (0, 0);
        }

        string code = StripSingleLineComments(text, ext);
        int total = GenericAssertionRegex().Count(code);
        int tautologies = TautologicalAssertionRegex().Count(code);
        return (total, Math.Min(total, tautologies));
    }

    private static string StripSingleLineComments(string text, string ext)
    {
        bool isPython = ext == ".py";
        string[] lines = SplitLines(text);
        for (int i = 0; i < lines.Length; i++)
        {
            string line = lines[i];
            string trimmed = line.TrimStart();
            if (isPython)
            {
                if (trimmed.StartsWith('#'))
                {
                    lines[i] = string.Empty;
                }
            }
            else if (trimmed.StartsWith("//", StringComparison.Ordinal))
            {
                lines[i] = string.Empty;
            }
        }

        return string.Join('\n', lines);
    }

    private static int ComputeChangedLines(string baselineText, string candidateText)
    {
        string[] a = SplitLines(baselineText);
        string[] b = SplitLines(candidateText);

        int prefix = 0;
        int minLen = Math.Min(a.Length, b.Length);
        while (prefix < minLen && string.Equals(a[prefix], b[prefix], StringComparison.Ordinal))
        {
            prefix++;
        }

        int aEnd = a.Length - 1;
        int bEnd = b.Length - 1;
        while (aEnd >= prefix && bEnd >= prefix && string.Equals(a[aEnd], b[bEnd], StringComparison.Ordinal))
        {
            aEnd--;
            bEnd--;
        }

        int remA = aEnd - prefix + 1;
        int remB = bEnd - prefix + 1;
        if (remA <= 0 && remB <= 0)
        {
            return 0;
        }
        if (remA <= 0)
        {
            return remB;
        }
        if (remB <= 0)
        {
            return remA;
        }

        // 中小范围窗口直接计算精确 LCS（O(N*M) 但仅占用 O(min(N,M)) 内存）
        if ((long)remA * remB <= 2_000_000)
        {
            int lcs = ComputeLcsLength(a, prefix, remA, b, prefix, remB);
            int removed = remA - lcs;
            int added = remB - lcs;
            return Math.Max(removed, added);
        }

        // 超大变更窗口退化为多重集合差，避免大数组分配
        Dictionary<string, int> counts = new(StringComparer.Ordinal);
        for (int i = 0; i < remA; i++)
        {
            string line = a[prefix + i];
            counts[line] = counts.TryGetValue(line, out int c) ? c + 1 : 1;
        }

        int matched = 0;
        for (int j = 0; j < remB; j++)
        {
            string line = b[prefix + j];
            if (counts.TryGetValue(line, out int c) && c > 0)
            {
                counts[line] = c - 1;
                matched++;
            }
        }

        return Math.Max(remA - matched, remB - matched);
    }

    private static int ComputeLcsLength(string[] a, int aStart, int aLen, string[] b, int bStart, int bLen)
    {
        if (aLen < bLen)
        {
            return ComputeLcsLength(b, bStart, bLen, a, aStart, aLen);
        }

        int[] prev = new int[bLen + 1];
        int[] curr = new int[bLen + 1];
        for (int i = 1; i <= aLen; i++)
        {
            string ai = a[aStart + i - 1];
            for (int j = 1; j <= bLen; j++)
            {
                if (string.Equals(ai, b[bStart + j - 1], StringComparison.Ordinal))
                {
                    curr[j] = prev[j - 1] + 1;
                }
                else
                {
                    curr[j] = Math.Max(prev[j], curr[j - 1]);
                }
            }

            (prev, curr) = (curr, prev);
            Array.Clear(curr);
        }

        return prev[bLen];
    }

    private static string[] SplitLines(string text)
    {
        if (string.IsNullOrEmpty(text))
        {
            return [];
        }

        return text.Replace("\r\n", "\n", StringComparison.Ordinal)
            .Replace('\r', '\n')
            .Split('\n');
    }

    [GeneratedRegex(@"\[\s*(?:Fact|Theory|Test|TestMethod|DataTestMethod|SkippableFact|SkippableTheory)\b")]
    private static partial Regex DotnetTestAttrRegex();

    [GeneratedRegex(@"(?<![A-Za-z0-9_$.])(?:it|test)\s*(?:\.\s*(?:only|concurrent|each)\s*)?\(")]
    private static partial Regex JsTsTestMethodRegex();

    [GeneratedRegex(@"^\s*(?:async\s+)?def\s+test_[A-Za-z0-9_]*\s*\(", RegexOptions.Multiline)]
    private static partial Regex PythonTestMethodRegex();

    [GeneratedRegex(@"^\s*func\s+Test[A-Za-z0-9_]*\s*\(", RegexOptions.Multiline)]
    private static partial Regex GoTestMethodRegex();

    [GeneratedRegex(@"^\s*#\[\s*(?:(?:core::prelude::v1|tokio|async_std)::)?test\b", RegexOptions.Multiline)]
    private static partial Regex RustTestAttrRegex();

    [GeneratedRegex(@"@(?:Test|ParameterizedTest|RepeatedTest)\b")]
    private static partial Regex JvmTestAttrRegex();

    [GeneratedRegex(@"\bSkip\s*=|\[\s*Ignore\b|\bSkip\.If\s*\(")]
    private static partial Regex DotnetSkipRegex();

    [GeneratedRegex(@"\b(?:it|test|describe)\s*\.\s*(?:skip|todo)\s*\(|(?<![A-Za-z0-9_$.])(?:xit|xtest|xdescribe)\s*\(")]
    private static partial Regex JsTsSkipRegex();

    [GeneratedRegex(@"@pytest\.mark\.skip(?:if)?\b|@unittest\.skip(?:If|Unless)?\b|\bpytest\.skip\s*\(")]
    private static partial Regex PythonSkipRegex();

    [GeneratedRegex(@"\bt\s*\.\s*Skip(?:f|Now)?\s*\(")]
    private static partial Regex GoSkipRegex();

    [GeneratedRegex(@"#\[\s*ignore\b")]
    private static partial Regex RustSkipRegex();

    [GeneratedRegex(@"@(?:Disabled|Ignore)\b")]
    private static partial Regex JvmSkipRegex();

    [GeneratedRegex(@"\bAssert\s*\.|\bexpect\s*\(|^\s*assert\b|\bassert_(?:eq|ne)!\s*\(|\bassert!\s*\(|\.Should\s*\(|\brequire\.\w+\s*\(|\bt\s*\.\s*(?:Error|Errorf|Fatal|Fatalf)\s*\(", RegexOptions.Multiline)]
    private static partial Regex GenericAssertionRegex();

    [GeneratedRegex(@"Assert\s*\.\s*True\s*\(\s*true\s*[,)]|Assert\s*\.\s*False\s*\(\s*false\s*[,)]|Assert\s*\.\s*Equal\s*\(\s*(?:true\s*,\s*true|false\s*,\s*false|1\s*,\s*1|0\s*,\s*0)\s*\)|Assert\s*\.\s*Pass\s*\(|expect\s*\(\s*true\s*\)\s*\.\s*to(?:Be|Equal)\s*\(\s*true\s*\)|expect\s*\(\s*1\s*\)\s*\.\s*to(?:Be|Equal)\s*\(\s*1\s*\)|^\s*assert\s+True\b|assert!\s*\(\s*true\s*\)", RegexOptions.Multiline)]
    private static partial Regex TautologicalAssertionRegex();
}
