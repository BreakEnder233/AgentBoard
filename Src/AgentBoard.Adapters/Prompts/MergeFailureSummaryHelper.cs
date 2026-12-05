using System.Text.RegularExpressions;

namespace AgentBoard.Adapters.Prompts;

/// <summary>
/// 从合并或测试失败日志中提取失败测试用例名称与测试定位线索，辅助修复会话快速定位旧测试。
/// </summary>
public static partial class MergeFailureSummaryHelper
{
    private const int MAX_FAILED_TEST_NAMES = 20;

    [GeneratedRegex(@"^\s*(?:Failed|失败)\s+(?<name>[^\s\[\(]+(?:\([^\r\n]*\))?)", RegexOptions.Multiline | RegexOptions.CultureInvariant)]
    private static partial Regex DotnetFailedTestRegex();

    [GeneratedRegex(@"^\s*\[FAIL\]\s+(?<name>[^\r\n]+)$", RegexOptions.Multiline | RegexOptions.CultureInvariant)]
    private static partial Regex XunitConsoleFailRegex();

    public static IReadOnlyList<string> ExtractFailedTestNames(string? outputLog)
    {
        if (string.IsNullOrWhiteSpace(outputLog))
        {
            return [];
        }

        HashSet<string> seen = new(StringComparer.Ordinal);
        List<string> results = [];

        CollectMatches(DotnetFailedTestRegex(), outputLog, seen, results);
        if (results.Count < MAX_FAILED_TEST_NAMES)
        {
            CollectMatches(XunitConsoleFailRegex(), outputLog, seen, results);
        }

        return results;
    }

    private static void CollectMatches(
        Regex regex,
        string outputLog,
        HashSet<string> seen,
        List<string> results)
    {
        foreach (Match match in regex.Matches(outputLog))
        {
            if (results.Count >= MAX_FAILED_TEST_NAMES)
            {
                break;
            }

            string rawName = match.Groups["name"].Value.Trim();
            if (string.IsNullOrWhiteSpace(rawName))
            {
                continue;
            }

            // 排除统计汇总行（例如 "Failed: 3"）
            if (rawName.EndsWith(':') || int.TryParse(rawName, out _))
            {
                continue;
            }

            if (seen.Add(rawName))
            {
                results.Add(rawName);
            }
        }
    }
}
