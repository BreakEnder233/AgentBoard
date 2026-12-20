using AgentBoard.Core.Services;

namespace AgentBoard.Adapters.Prompts;

/// <summary>
/// 从合并或测试失败日志中提取失败测试用例名称与结构化测试定位线索，辅助修复会话快速定位旧测试。
/// </summary>
public static class MergeFailureSummaryHelper
{
    public static IReadOnlyList<string> ExtractFailedTestNames(string? outputLog)
    {
        return MergeFailureDiagnosticsExtractor.ExtractFailedTestNames(outputLog);
    }

    public static IReadOnlyList<TestFailureDiagnostic> ExtractTestFailures(string? outputLog)
    {
        return MergeFailureDiagnosticsExtractor.ExtractTestFailures(outputLog);
    }
}
