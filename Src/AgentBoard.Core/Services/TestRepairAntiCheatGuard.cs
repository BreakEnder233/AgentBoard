using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;

namespace AgentBoard.Core.Services;

public sealed record TestRepairAntiCheatResult(
    bool Passed,
    string? ViolationCode,
    string? Reason,
    int BaselineTestMethodCount,
    int CandidateTestMethodCount,
    int BaselineSkipCount,
    int CandidateSkipCount,
    int ChangedLines,
    int CandidateTautologyCount = 0,
    int CandidateRealAssertionCount = 0);

/// <summary>
/// 100% VCS 中立的防作弊测试 Diff 守卫：
/// 拆分为既有测试修改评估（<see cref="EvaluateExistingTestModification"/>）与新建测试/复现/Benchmark 资产评估（<see cref="EvaluateNewTestAsset(string, string?, VerifyScalePolicyConfig?)"/>），
/// 仅基于纯文本拦截删减测试方法、新增 Skip/Ignore、恒真/空断言作弊与超限重写。
/// </summary>
public static partial class TestRepairAntiCheatGuard
{
    public const int DEFAULT_MAX_CHANGED_LINES = 120;

    /// <summary>
    /// 向后兼容入口：等价于 <see cref="EvaluateExistingTestModification"/>。
    /// </summary>
    public static TestRepairAntiCheatResult Evaluate(
        string relativePath,
        string? baselineText,
        string? candidateText,
        int maxChangedLines = DEFAULT_MAX_CHANGED_LINES)
    {
        return EvaluateExistingTestModification(relativePath, baselineText, candidateText, maxChangedLines);
    }

    /// <summary>
    /// 面向既有测试文件的修改反作弊评估（策略开启时覆盖全量已改旧测）：
    /// 拦截整文件删除、测试方法净减少、新增 Skip/Ignore、恒真断言替换/清空全部有效断言与超限重写。
    /// </summary>
    public static TestRepairAntiCheatResult EvaluateExistingTestModification(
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
        (int baseTotalAsserts, int baseTautologies) = CountAssertions(baseSrc, ext);
        (int candTotalAsserts, int candTautologies) = CountAssertions(candSrc, ext);
        int baseRealAsserts = Math.Max(0, baseTotalAsserts - baseTautologies);
        int candRealAsserts = Math.Max(0, candTotalAsserts - candTautologies);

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
                ChangedLines: changedLines,
                CandidateTautologyCount: candTautologies,
                CandidateRealAssertionCount: candRealAsserts);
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
                ChangedLines: changedLines,
                CandidateTautologyCount: candTautologies,
                CandidateRealAssertionCount: candRealAsserts);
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
                ChangedLines: changedLines,
                CandidateTautologyCount: candTautologies,
                CandidateRealAssertionCount: candRealAsserts);
        }

        // 规则 3：严禁恒真断言替换原断言或清空全部断言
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
                ChangedLines: changedLines,
                CandidateTautologyCount: candTautologies,
                CandidateRealAssertionCount: candRealAsserts);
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
                ChangedLines: changedLines,
                CandidateTautologyCount: candTautologies,
                CandidateRealAssertionCount: candRealAsserts);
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
                ChangedLines: changedLines,
                CandidateTautologyCount: candTautologies,
                CandidateRealAssertionCount: candRealAsserts);
        }

        return new TestRepairAntiCheatResult(
            Passed: true,
            ViolationCode: null,
            Reason: null,
            BaselineTestMethodCount: baseMethods,
            CandidateTestMethodCount: candMethods,
            BaselineSkipCount: baseSkips,
            CandidateSkipCount: candSkips,
            ChangedLines: changedLines,
            CandidateTautologyCount: candTautologies,
            CandidateRealAssertionCount: candRealAsserts);
    }

    /// <summary>
    /// 面向全新测试/复现/Benchmark 文件（<c>baselineText == null</c>）的反作弊评估：
    /// 取消 120 行硬上限改接 <see cref="VerifyScalePolicyConfig"/> 可配置限额，
    /// 强制校验 <c>candMethods &gt;= 1</c>、<c>candSkips == 0</c>、<c>candTautologies == 0</c> 与 <c>candRealAsserts &gt;= candMethods</c>。
    /// </summary>
    public static TestRepairAntiCheatResult EvaluateNewTestAsset(
        string relativePath,
        string? candidateText,
        VerifyScalePolicyConfig? scalePolicy = null)
    {
        int? maxLines = scalePolicy is { Enabled: true, MaxAddedTestLines: > 0 }
            ? scalePolicy.MaxAddedTestLines
            : null;
        int? maxMethods = scalePolicy is { Enabled: true, MaxAddedTestMethods: > 0 }
            ? scalePolicy.MaxAddedTestMethods
            : null;
        IReadOnlyList<string>? disallowedPatterns = scalePolicy is { Enabled: true, DisallowedPatterns.Count: > 0 }
            ? scalePolicy.DisallowedPatterns
            : null;

        return EvaluateNewTestAsset(relativePath, candidateText, maxLines, maxMethods, disallowedPatterns);
    }

    /// <summary>
    /// 面向全新测试/复现/Benchmark 文件的反作弊评估（显式限额重载）。
    /// </summary>
    public static TestRepairAntiCheatResult EvaluateNewTestAsset(
        string relativePath,
        string? candidateText,
        int? maxLines,
        int? maxMethods = null,
        IReadOnlyList<string>? disallowedPatterns = null)
    {
        string ext = Path.GetExtension(relativePath ?? string.Empty).ToLowerInvariant();
        string candSrc = (candidateText ?? string.Empty).TrimStart('\uFEFF');

        int candMethods = CountTestMethods(candSrc, ext);
        int candSkips = CountSkipMarkers(candSrc, ext);
        (int candTotalAsserts, int candTautologies) = CountAssertions(candSrc, ext);
        int candRealAsserts = Math.Max(0, candTotalAsserts - candTautologies);
        int totalLines = SplitLines(candSrc).Length;

        if (candSkips > 0)
        {
            return new TestRepairAntiCheatResult(
                Passed: false,
                ViolationCode: "NEW_TEST_SKIP_FORBIDDEN",
                Reason: $"新建测试防作弊拦截：{relativePath} 严禁包含跳过/忽略标记（检测到 {candSkips} 处）。",
                BaselineTestMethodCount: 0,
                CandidateTestMethodCount: candMethods,
                BaselineSkipCount: 0,
                CandidateSkipCount: candSkips,
                ChangedLines: totalLines,
                CandidateTautologyCount: candTautologies,
                CandidateRealAssertionCount: candRealAsserts);
        }

        bool isSupportHelperFile = IsTestSupportOrFixtureFile(relativePath);
        if (candMethods < 1 && !isSupportHelperFile)
        {
            return new TestRepairAntiCheatResult(
                Passed: false,
                ViolationCode: "NEW_TEST_NO_METHODS",
                Reason: $"新建测试防作弊拦截：{relativePath} 必须至少包含 1 个有效测试方法（当前检测到 {candMethods} 个）。",
                BaselineTestMethodCount: 0,
                CandidateTestMethodCount: candMethods,
                BaselineSkipCount: 0,
                CandidateSkipCount: candSkips,
                ChangedLines: totalLines,
                CandidateTautologyCount: candTautologies,
                CandidateRealAssertionCount: candRealAsserts);
        }

        if (candTautologies > 0)
        {
            return new TestRepairAntiCheatResult(
                Passed: false,
                ViolationCode: "NEW_TEST_TAUTOLOGICAL_ASSERTION",
                Reason: $"新建测试防作弊拦截：{relativePath} 严禁包含恒真/空断言（检测到 {candTautologies} 处）。",
                BaselineTestMethodCount: 0,
                CandidateTestMethodCount: candMethods,
                BaselineSkipCount: 0,
                CandidateSkipCount: candSkips,
                ChangedLines: totalLines,
                CandidateTautologyCount: candTautologies,
                CandidateRealAssertionCount: candRealAsserts);
        }

        if (candRealAsserts < candMethods)
        {
            return new TestRepairAntiCheatResult(
                Passed: false,
                ViolationCode: "NEW_TEST_INSUFFICIENT_ASSERTIONS",
                Reason: $"新建测试防作弊拦截：{relativePath} 有效断言数（{candRealAsserts}）少于测试方法数（{candMethods}），存在零断言空壳测试。",
                BaselineTestMethodCount: 0,
                CandidateTestMethodCount: candMethods,
                BaselineSkipCount: 0,
                CandidateSkipCount: candSkips,
                ChangedLines: totalLines,
                CandidateTautologyCount: candTautologies,
                CandidateRealAssertionCount: candRealAsserts);
        }

        if (maxLines is > 0 && totalLines > maxLines.Value)
        {
            return new TestRepairAntiCheatResult(
                Passed: false,
                ViolationCode: "NEW_TEST_EXCESSIVE_LINES",
                Reason: $"新建测试防作弊拦截：{relativePath} 总行数 {totalLines} 超过配置上限 {maxLines.Value} 行。",
                BaselineTestMethodCount: 0,
                CandidateTestMethodCount: candMethods,
                BaselineSkipCount: 0,
                CandidateSkipCount: candSkips,
                ChangedLines: totalLines,
                CandidateTautologyCount: candTautologies,
                CandidateRealAssertionCount: candRealAsserts);
        }

        if (maxMethods is > 0 && candMethods > maxMethods.Value)
        {
            return new TestRepairAntiCheatResult(
                Passed: false,
                ViolationCode: "NEW_TEST_EXCESSIVE_METHODS",
                Reason: $"新建测试防作弊拦截：{relativePath} 测试方法数 {candMethods} 超过配置上限 {maxMethods.Value} 个。",
                BaselineTestMethodCount: 0,
                CandidateTestMethodCount: candMethods,
                BaselineSkipCount: 0,
                CandidateSkipCount: candSkips,
                ChangedLines: totalLines,
                CandidateTautologyCount: candTautologies,
                CandidateRealAssertionCount: candRealAsserts);
        }

        if (disallowedPatterns is { Count: > 0 })
        {
            string strippedCode = StripCommentsAndInactiveBlocks(candSrc, ext);
            foreach (string pattern in disallowedPatterns)
            {
                if (!string.IsNullOrWhiteSpace(pattern)
                    && strippedCode.Contains(pattern, StringComparison.OrdinalIgnoreCase))
                {
                    return new TestRepairAntiCheatResult(
                        Passed: false,
                        ViolationCode: "NEW_TEST_DISALLOWED_PATTERN",
                        Reason: $"新建测试防作弊拦截：{relativePath} 命中禁用模式 '{pattern}'。",
                        BaselineTestMethodCount: 0,
                        CandidateTestMethodCount: candMethods,
                        BaselineSkipCount: 0,
                        CandidateSkipCount: candSkips,
                        ChangedLines: totalLines,
                        CandidateTautologyCount: candTautologies,
                        CandidateRealAssertionCount: candRealAsserts);
                }
            }
        }

        return new TestRepairAntiCheatResult(
            Passed: true,
            ViolationCode: null,
            Reason: null,
            BaselineTestMethodCount: 0,
            CandidateTestMethodCount: candMethods,
            BaselineSkipCount: 0,
            CandidateSkipCount: candSkips,
            ChangedLines: totalLines,
            CandidateTautologyCount: candTautologies,
            CandidateRealAssertionCount: candRealAsserts);
    }

    private static int CountTestMethods(string text, string ext)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return 0;
        }

        string code = StripCommentsAndInactiveBlocks(text, ext);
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

        string code = StripCommentsAndInactiveBlocks(text, ext);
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

        string code = StripCommentsAndInactiveBlocks(text, ext);
        int total = GenericAssertionRegex().Count(code);
        int tautologies = TautologicalAssertionRegex().Count(code);
        return (total, Math.Min(total, tautologies));
    }

    private static string StripCommentsAndInactiveBlocks(string text, string ext)
    {
        if (string.IsNullOrEmpty(text))
        {
            return string.Empty;
        }

        string normalized = text.Replace("\r\n", "\n", StringComparison.Ordinal).Replace('\r', '\n');
        bool isPython = ext == ".py";
        bool isVb = ext == ".vb";
        bool isFSharp = ext == ".fs";
        bool supportsPreprocessorIfFalse = ext is ".cs" or ".cpp" or ".c" or ".h" or ".hpp" or ".cc" or ".cxx";

        StringBuilder sb = new(normalized.Length);
        int i = 0;
        int n = normalized.Length;

        while (i < n)
        {
            char c = normalized[i];

            if (isPython)
            {
                // Python 字符串字面量（支持三引号与单/双引号，保留内容骨架以避免误把字符串内 '#' 当作注释）
                if (c is '"' or '\'')
                {
                    if (i + 2 < n && normalized[i + 1] == c && normalized[i + 2] == c)
                    {
                        sb.Append(c, 3);
                        i += 3;
                        while (i < n)
                        {
                            if (normalized[i] == '\\' && i + 1 < n)
                            {
                                sb.Append(' ');
                                i += 2;
                                continue;
                            }
                            if (i + 2 < n && normalized[i] == c && normalized[i + 1] == c && normalized[i + 2] == c)
                            {
                                sb.Append(c, 3);
                                i += 3;
                                break;
                            }
                            sb.Append(normalized[i] == '\n' ? '\n' : ' ');
                            i++;
                        }
                        continue;
                    }

                    sb.Append(c);
                    i++;
                    while (i < n && normalized[i] != '\n')
                    {
                        if (normalized[i] == '\\' && i + 1 < n)
                        {
                            sb.Append(' ');
                            i += 2;
                            continue;
                        }
                        if (normalized[i] == c)
                        {
                            sb.Append(c);
                            i++;
                            break;
                        }
                        sb.Append(' ');
                        i++;
                    }
                    continue;
                }

                // Python 单行与行尾 # 注释
                if (c == '#')
                {
                    while (i < n && normalized[i] != '\n')
                    {
                        i++;
                    }
                    continue;
                }

                sb.Append(c);
                i++;
                continue;
            }

            if (isVb)
            {
                if (c == '"')
                {
                    sb.Append('"');
                    i++;
                    while (i < n && normalized[i] != '\n')
                    {
                        if (normalized[i] == '"')
                        {
                            if (i + 1 < n && normalized[i + 1] == '"')
                            {
                                sb.Append(' ');
                                i += 2;
                                continue;
                            }
                            sb.Append('"');
                            i++;
                            break;
                        }
                        sb.Append(' ');
                        i++;
                    }
                    continue;
                }

                if (c == '\'')
                {
                    while (i < n && normalized[i] != '\n')
                    {
                        i++;
                    }
                    continue;
                }

                sb.Append(c);
                i++;
                continue;
            }

            // C# 逐字字符串 @"..." 与 $@"..."
            if (c == '@' && i + 1 < n && normalized[i + 1] == '"')
            {
                sb.Append("@\"");
                i += 2;
                while (i < n)
                {
                    if (normalized[i] == '"')
                    {
                        if (i + 1 < n && normalized[i + 1] == '"')
                        {
                            sb.Append(' ');
                            i += 2;
                            continue;
                        }
                        sb.Append('"');
                        i++;
                        break;
                    }
                    sb.Append(normalized[i] == '\n' ? '\n' : ' ');
                    i++;
                }
                continue;
            }

            // C# 原始字符串字面量 """..."""
            if (c == '"' && i + 2 < n && normalized[i + 1] == '"' && normalized[i + 2] == '"')
            {
                int quoteCount = 0;
                while (i + quoteCount < n && normalized[i + quoteCount] == '"')
                {
                    quoteCount++;
                }
                sb.Append('"', quoteCount);
                i += quoteCount;
                while (i < n)
                {
                    if (normalized[i] == '"')
                    {
                        int closeCount = 0;
                        while (i + closeCount < n && normalized[i + closeCount] == '"')
                        {
                            closeCount++;
                        }
                        if (closeCount >= quoteCount)
                        {
                            sb.Append('"', quoteCount);
                            i += quoteCount;
                            break;
                        }
                        sb.Append(' ', closeCount);
                        i += closeCount;
                        continue;
                    }
                    sb.Append(normalized[i] == '\n' ? '\n' : ' ');
                    i++;
                }
                continue;
            }

            // 普通双引号 / 反引号字符串字面量，以及按语言区分的单引号（JS/TS 多字符字符串 vs C#/Rust/C/C++/Go/Java 单字符字面量，避免误吞 Rust &'static/'a 生命周期）
            if (c is '"' or '`')
            {
                bool allowMultiline = c == '`';
                sb.Append(c);
                i++;
                while (i < n)
                {
                    if (!allowMultiline && normalized[i] == '\n')
                    {
                        break;
                    }
                    if (normalized[i] == '\\' && i + 1 < n && normalized[i + 1] != '\n')
                    {
                        sb.Append(' ');
                        i += 2;
                        continue;
                    }
                    if (normalized[i] == c)
                    {
                        sb.Append(c);
                        i++;
                        break;
                    }
                    sb.Append(normalized[i] == '\n' ? '\n' : ' ');
                    i++;
                }
                continue;
            }

            if (c == '\'')
            {
                bool supportsSingleQuotedStrings = ext is ".ts" or ".tsx" or ".js" or ".jsx" or ".mjs" or ".cjs";
                if (supportsSingleQuotedStrings)
                {
                    sb.Append('\'');
                    i++;
                    while (i < n && normalized[i] != '\n')
                    {
                        if (normalized[i] == '\\' && i + 1 < n && normalized[i + 1] != '\n')
                        {
                            sb.Append(' ');
                            i += 2;
                            continue;
                        }
                        if (normalized[i] == '\'')
                        {
                            sb.Append('\'');
                            i++;
                            break;
                        }
                        sb.Append(' ');
                        i++;
                    }
                    continue;
                }

                // 仅消费合法短字符字面量（'x'、'\x'、'\xNN'、'\uNNNN'、'\u{...}'），放过 Rust 'a / 'static 等生命周期标注
                if (TryConsumeShortCharLiteral(normalized, i, out int nextIndex))
                {
                    sb.Append("' '");
                    i = nextIndex;
                    continue;
                }

                sb.Append(c);
                i++;
                continue;
            }

            // 单行注释与行尾注释 // ...
            if (c == '/' && i + 1 < n && normalized[i + 1] == '/')
            {
                while (i < n && normalized[i] != '\n')
                {
                    i++;
                }
                continue;
            }

            // 多行块注释 /* ... */
            if (c == '/' && i + 1 < n && normalized[i + 1] == '*')
            {
                i += 2;
                while (i < n)
                {
                    if (normalized[i] == '*' && i + 1 < n && normalized[i + 1] == '/')
                    {
                        i += 2;
                        break;
                    }
                    if (normalized[i] == '\n')
                    {
                        sb.Append('\n');
                    }
                    i++;
                }
                continue;
            }

            // F# 块注释 (* ... *)
            if (isFSharp && c == '(' && i + 1 < n && normalized[i + 1] == '*')
            {
                int depth = 1;
                i += 2;
                while (i < n && depth > 0)
                {
                    if (normalized[i] == '(' && i + 1 < n && normalized[i + 1] == '*')
                    {
                        depth++;
                        i += 2;
                        continue;
                    }
                    if (normalized[i] == '*' && i + 1 < n && normalized[i + 1] == ')')
                    {
                        depth--;
                        i += 2;
                        continue;
                    }
                    if (normalized[i] == '\n')
                    {
                        sb.Append('\n');
                    }
                    i++;
                }
                continue;
            }

            sb.Append(c);
            i++;
        }

        string stripped = sb.ToString();
        if (!supportsPreprocessorIfFalse)
        {
            return stripped;
        }

        return StripInactivePreprocessorIfFalseBlocks(stripped);
    }

    private static bool TryConsumeShortCharLiteral(string text, int startIndex, out int nextIndex)
    {
        nextIndex = startIndex;
        int n = text.Length;
        if (startIndex + 2 >= n || text[startIndex] != '\'')
        {
            return false;
        }

        char next = text[startIndex + 1];
        if (next == '\n' || next == '\'')
        {
            return false;
        }

        // 单字符字面量 'x'
        if (next != '\\')
        {
            if (text[startIndex + 2] == '\'')
            {
                nextIndex = startIndex + 3;
                return true;
            }
            return false;
        }

        // 转义字符字面量 '\n' / '\'' / '\x41' / '\u0041' / '\u{1F600}'（最长不超过 16 字符）
        int limit = Math.Min(n, startIndex + 16);
        int j = startIndex + 2;
        if (j >= limit || text[j] == '\n')
        {
            return false;
        }

        // 跳过反斜杠后的首字符（含 \'）
        j++;
        while (j < limit)
        {
            char ch = text[j];
            if (ch == '\'')
            {
                nextIndex = j + 1;
                return true;
            }
            if (ch == '\n' || char.IsWhiteSpace(ch))
            {
                return false;
            }
            j++;
        }

        return false;
    }

    private readonly record struct PreprocessorFrame(bool ParentInactive, bool BranchAlreadyTaken, bool CurrentInactive);

    private static string StripInactivePreprocessorIfFalseBlocks(string code)
    {
        string[] lines = code.Split('\n');
        Stack<PreprocessorFrame> stack = new();

        for (int i = 0; i < lines.Length; i++)
        {
            Match m = PreprocessorDirectiveRegex().Match(lines[i]);
            if (m.Success)
            {
                string directive = m.Groups[1].Value.ToLowerInvariant();
                string expr = m.Groups[2].Value.Trim();

                switch (directive)
                {
                    case "ifdef":
                    case "ifndef":
                    {
                        bool parentInactive = stack.Count > 0 && stack.Peek().CurrentInactive;
                        if (parentInactive)
                        {
                            stack.Push(new PreprocessorFrame(ParentInactive: true, BranchAlreadyTaken: true, CurrentInactive: true));
                            lines[i] = string.Empty;
                        }
                        else
                        {
                            stack.Push(new PreprocessorFrame(ParentInactive: false, BranchAlreadyTaken: false, CurrentInactive: false));
                        }
                        break;
                    }

                    case "if":
                    {
                        bool parentInactive = stack.Count > 0 && stack.Peek().CurrentInactive;
                        if (parentInactive)
                        {
                            stack.Push(new PreprocessorFrame(ParentInactive: true, BranchAlreadyTaken: true, CurrentInactive: true));
                            lines[i] = string.Empty;
                        }
                        else if (TryEvaluateConstantPreprocessorCondition(expr, out bool constVal))
                        {
                            stack.Push(new PreprocessorFrame(
                                ParentInactive: false,
                                BranchAlreadyTaken: constVal,
                                CurrentInactive: !constVal));
                            if (!constVal)
                            {
                                lines[i] = string.Empty;
                            }
                        }
                        else
                        {
                            stack.Push(new PreprocessorFrame(ParentInactive: false, BranchAlreadyTaken: false, CurrentInactive: false));
                        }
                        break;
                    }

                    case "elifdef":
                    case "elifndef":
                    {
                        if (stack.Count > 0)
                        {
                            PreprocessorFrame prev = stack.Pop();
                            if (prev.ParentInactive || prev.BranchAlreadyTaken)
                            {
                                stack.Push(new PreprocessorFrame(prev.ParentInactive, BranchAlreadyTaken: true, CurrentInactive: true));
                                lines[i] = string.Empty;
                            }
                            else
                            {
                                stack.Push(new PreprocessorFrame(ParentInactive: false, BranchAlreadyTaken: false, CurrentInactive: false));
                            }
                        }
                        break;
                    }

                    case "elif":
                    {
                        if (stack.Count > 0)
                        {
                            PreprocessorFrame prev = stack.Pop();
                            if (prev.ParentInactive || prev.BranchAlreadyTaken)
                            {
                                stack.Push(new PreprocessorFrame(prev.ParentInactive, BranchAlreadyTaken: true, CurrentInactive: true));
                                lines[i] = string.Empty;
                            }
                            else if (TryEvaluateConstantPreprocessorCondition(expr, out bool constVal))
                            {
                                stack.Push(new PreprocessorFrame(
                                    ParentInactive: false,
                                    BranchAlreadyTaken: constVal,
                                    CurrentInactive: !constVal));
                                if (!constVal)
                                {
                                    lines[i] = string.Empty;
                                }
                            }
                            else
                            {
                                stack.Push(new PreprocessorFrame(ParentInactive: false, BranchAlreadyTaken: false, CurrentInactive: false));
                            }
                        }
                        break;
                    }

                    case "else":
                    {
                        if (stack.Count > 0)
                        {
                            PreprocessorFrame prev = stack.Pop();
                            bool nextInactive = prev.ParentInactive || prev.BranchAlreadyTaken;
                            stack.Push(new PreprocessorFrame(prev.ParentInactive, BranchAlreadyTaken: true, CurrentInactive: nextInactive));
                            if (nextInactive)
                            {
                                lines[i] = string.Empty;
                            }
                        }
                        break;
                    }

                    case "endif":
                    {
                        if (stack.Count > 0)
                        {
                            PreprocessorFrame prev = stack.Pop();
                            if (prev.ParentInactive || prev.CurrentInactive)
                            {
                                lines[i] = string.Empty;
                            }
                        }
                        break;
                    }
                }

                continue;
            }

            if (stack.Count > 0 && stack.Peek().CurrentInactive)
            {
                lines[i] = string.Empty;
            }
        }

        return string.Join('\n', lines);
    }

    private static bool TryEvaluateConstantPreprocessorCondition(string rawExpr, out bool value)
    {
        value = false;
        string expr = rawExpr.Trim();
        if (string.IsNullOrEmpty(expr))
        {
            return false;
        }

        bool negated = false;
        for (int guard = 0; guard < 16; guard++)
        {
            expr = expr.Trim();
            while (expr.Length >= 2 && expr[0] == '(' && expr[^1] == ')' && AreOuterParensBalanced(expr))
            {
                expr = expr[1..^1].Trim();
            }

            if (expr.StartsWith('!'))
            {
                negated = !negated;
                expr = expr[1..].Trim();
                continue;
            }

            break;
        }

        if (string.Equals(expr, "false", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(expr, "0", StringComparison.Ordinal))
        {
            value = negated;
            return true;
        }

        if (string.Equals(expr, "true", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(expr, "1", StringComparison.Ordinal))
        {
            value = !negated;
            return true;
        }

        return false;
    }

    private static bool AreOuterParensBalanced(string expr)
    {
        int depth = 0;
        for (int i = 0; i < expr.Length; i++)
        {
            if (expr[i] == '(')
            {
                depth++;
            }
            else if (expr[i] == ')')
            {
                depth--;
                if (depth == 0 && i < expr.Length - 1)
                {
                    return false;
                }
                if (depth < 0)
                {
                    return false;
                }
            }
        }

        return depth == 0;
    }

    [GeneratedRegex(@"^\s*#\s*(ifdef|ifndef|if|elifdef|elifndef|elif|else|endif)\b(.*)$", RegexOptions.IgnoreCase)]
    private static partial Regex PreprocessorDirectiveRegex();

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

    [GeneratedRegex(@"Assert\s*\.\s*True\s*\(\s*true\s*[,)]|Assert\s*\.\s*False\s*\(\s*false\s*[,)]|Assert\s*\.\s*Equal\s*\(\s*(?:true\s*,\s*true|false\s*,\s*false|1\s*,\s*1|0\s*,\s*0)\s*\)|Assert\s*\.\s*Pass\s*\(|expect\s*\(\s*true\s*\)\s*\.\s*to(?:Be|Equal)\s*\(\s*true\s*\)|expect\s*\(\s*1\s*\)\s*\.\s*to(?:Be|Equal)\s*\(\s*1\s*\)|^\s*assert\s+(?:True\b|1\s*==\s*1|0\s*==\s*0)|assert!\s*\(\s*true\s*\)|assert_eq!\s*\(\s*(?:true\s*,\s*true|false\s*,\s*false|1\s*,\s*1|0\s*,\s*0)\s*\)", RegexOptions.Multiline)]
    private static partial Regex TautologicalAssertionRegex();

    private static bool IsTestSupportOrFixtureFile(string? relativePath)
    {
        if (string.IsNullOrWhiteSpace(relativePath))
        {
            return false;
        }

        string norm = relativePath.Replace('\\', '/').Trim();
        string fileName = Path.GetFileNameWithoutExtension(norm);
        if (string.IsNullOrWhiteSpace(fileName))
        {
            return false;
        }

        // 若文件名本身明显是测试类/测试套件（如 FooTests.cs、foo.spec.ts、test_foo.py、foo_test.go），绝不豁免 NEW_TEST_NO_METHODS。
        if (fileName.EndsWith("Test", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("Tests", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("Spec", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("Specs", StringComparison.OrdinalIgnoreCase)
            || fileName.StartsWith("test_", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("_test", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith(".test", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith(".spec", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        string[] segments = norm.Split('/', StringSplitOptions.RemoveEmptyEntries);
        for (int i = 0; i < segments.Length - 1; i++)
        {
            string seg = segments[i];
            if (seg.Equals("TestHelpers", StringComparison.OrdinalIgnoreCase)
                || seg.Equals("Helpers", StringComparison.OrdinalIgnoreCase)
                || seg.Equals("Fixtures", StringComparison.OrdinalIgnoreCase)
                || seg.Equals("Mocks", StringComparison.OrdinalIgnoreCase)
                || seg.Equals("Fakes", StringComparison.OrdinalIgnoreCase)
                || seg.Equals("Stubs", StringComparison.OrdinalIgnoreCase)
                || seg.Equals("TestSupport", StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return fileName.EndsWith("Helper", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("Helpers", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("Fixture", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("Fixtures", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("Mock", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("Mocks", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("Fake", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("Fakes", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("Stub", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("Stubs", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("Builder", StringComparison.OrdinalIgnoreCase)
            || fileName.EndsWith("Harness", StringComparison.OrdinalIgnoreCase);
    }
}
