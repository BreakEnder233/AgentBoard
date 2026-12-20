using System.Globalization;
using System.Text.Json;
using System.Xml.Linq;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

/// <summary>
/// 多格式测试报告解析器：支持 VSTest `.trx`、JUnit XML 与 `go test -json` 标准输出，
/// 统一归一化为 Suite（类/包/套件）与 Case 级耗时和结果明细。
/// </summary>
public static class TestReportParser
{
    public static ParsedTestReport ParseDirectory(string directoryPath)
    {
        if (string.IsNullOrWhiteSpace(directoryPath) || !Directory.Exists(directoryPath))
        {
            return new ParsedTestReport { Format = "empty" };
        }

        List<ParsedTestCaseResult> allCases = [];
        HashSet<string> formats = new(StringComparer.OrdinalIgnoreCase);

        foreach (string trxFile in Directory.EnumerateFiles(directoryPath, "*.trx", SearchOption.AllDirectories))
        {
            ParsedTestReport parsed = ParseTrx(trxFile);
            if (parsed.Cases.Count > 0)
            {
                formats.Add(parsed.Format);
                allCases.AddRange(parsed.Cases);
            }
        }

        foreach (string xmlFile in Directory.EnumerateFiles(directoryPath, "*.xml", SearchOption.AllDirectories))
        {
            ParsedTestReport parsed = ParseJUnit(xmlFile);
            if (parsed.Cases.Count > 0)
            {
                formats.Add(parsed.Format);
                allCases.AddRange(parsed.Cases);
            }
        }

        return new ParsedTestReport
        {
            Format = formats.Count > 0 ? string.Join('+', formats) : "empty",
            Cases = allCases
        };
    }

    public static ParsedTestReport ParseTrx(string filePath)
    {
        if (string.IsNullOrWhiteSpace(filePath) || !File.Exists(filePath))
        {
            return new ParsedTestReport { Format = "trx" };
        }

        return ParseTrxContent(File.ReadAllText(filePath));
    }

    public static ParsedTestReport ParseTrxContent(string xmlContent)
    {
        if (string.IsNullOrWhiteSpace(xmlContent))
        {
            return new ParsedTestReport { Format = "trx" };
        }

        try
        {
            XDocument doc = XDocument.Parse(xmlContent);
            XElement? root = doc.Root;
            if (root is null)
            {
                return new ParsedTestReport { Format = "trx" };
            }

            Dictionary<string, (string SuiteKey, string CaseName)> testDefs = new(StringComparer.OrdinalIgnoreCase);
            foreach (XElement unitTest in root.Descendants().Where(e => e.Name.LocalName == "UnitTest"))
            {
                string? id = unitTest.Attribute("id")?.Value;
                if (string.IsNullOrWhiteSpace(id))
                {
                    continue;
                }

                string rawUnitName = unitTest.Attribute("name")?.Value ?? string.Empty;
                XElement? testMethod = unitTest.Descendants().FirstOrDefault(e => e.Name.LocalName == "TestMethod");
                string? rawClass = testMethod?.Attribute("className")?.Value;
                string? methodName = testMethod?.Attribute("name")?.Value;

                string suiteKey = NormalizeTrxClassName(rawClass, rawUnitName);
                string caseName = !string.IsNullOrWhiteSpace(rawUnitName) ? rawUnitName.Trim() : (methodName?.Trim() ?? id);
                testDefs[id] = (suiteKey, caseName);
            }

            List<ParsedTestCaseResult> cases = [];
            foreach (XElement res in root.Descendants().Where(e => e.Name.LocalName == "UnitTestResult"))
            {
                string testId = res.Attribute("testId")?.Value ?? string.Empty;
                string rawTestName = res.Attribute("testName")?.Value ?? string.Empty;
                string rawOutcome = res.Attribute("outcome")?.Value ?? "Passed";
                string? rawDuration = res.Attribute("duration")?.Value;

                string suiteKey = "default";
                string caseName = rawTestName;
                if (!string.IsNullOrWhiteSpace(testId) && testDefs.TryGetValue(testId, out var def))
                {
                    suiteKey = def.SuiteKey;
                    if (string.IsNullOrWhiteSpace(caseName))
                    {
                        caseName = def.CaseName;
                    }
                }
                else
                {
                    suiteKey = NormalizeTrxClassName(null, rawTestName);
                }

                if (string.IsNullOrWhiteSpace(caseName))
                {
                    caseName = testId;
                }

                string outcome = NormalizeOutcome(rawOutcome);
                long durationMs = ParseDurationToMs(rawDuration);
                string? errorSummary = null;
                string? stackTrace = null;
                if (string.Equals(outcome, "Failed", StringComparison.Ordinal))
                {
                    XElement? errMsg = res.Descendants().FirstOrDefault(e => e.Name.LocalName == "Message");
                    errorSummary = TrimSummary(errMsg?.Value);
                    XElement? stackEl = res.Descendants().FirstOrDefault(e => e.Name.LocalName == "StackTrace");
                    stackTrace = TrimStackTrace(stackEl?.Value);
                }

                cases.Add(new ParsedTestCaseResult
                {
                    SuiteKey = suiteKey,
                    CaseName = caseName,
                    DurationMs = durationMs,
                    Outcome = outcome,
                    ErrorSummary = errorSummary,
                    StackTrace = stackTrace
                });
            }

            return new ParsedTestReport { Format = "trx", Cases = cases };
        }
        catch
        {
            return new ParsedTestReport { Format = "trx" };
        }
    }

    public static ParsedTestReport ParseJUnit(string filePath)
    {
        if (string.IsNullOrWhiteSpace(filePath) || !File.Exists(filePath))
        {
            return new ParsedTestReport { Format = "junit" };
        }

        return ParseJUnitContent(File.ReadAllText(filePath));
    }

    public static ParsedTestReport ParseJUnitContent(string xmlContent)
    {
        if (string.IsNullOrWhiteSpace(xmlContent))
        {
            return new ParsedTestReport { Format = "junit" };
        }

        try
        {
            XDocument doc = XDocument.Parse(xmlContent);
            XElement? root = doc.Root;
            if (root is null ||
                (!string.Equals(root.Name.LocalName, "testsuites", StringComparison.OrdinalIgnoreCase) &&
                 !string.Equals(root.Name.LocalName, "testsuite", StringComparison.OrdinalIgnoreCase)))
            {
                return new ParsedTestReport { Format = "junit" };
            }

            List<ParsedTestCaseResult> cases = [];
            foreach (XElement tc in root.Descendants().Where(e => e.Name.LocalName == "testcase"))
            {
                string caseName = tc.Attribute("name")?.Value?.Trim() ?? string.Empty;
                if (string.IsNullOrWhiteSpace(caseName))
                {
                    continue;
                }

                string? rawClassName = tc.Attribute("classname")?.Value?.Trim();
                string? parentSuiteName = tc.Ancestors().FirstOrDefault(e => e.Name.LocalName == "testsuite")?.Attribute("name")?.Value?.Trim();
                string suiteKey = !string.IsNullOrWhiteSpace(rawClassName)
                    ? rawClassName
                    : (!string.IsNullOrWhiteSpace(parentSuiteName) ? parentSuiteName : "default");

                long durationMs = 0;
                string? rawTime = tc.Attribute("time")?.Value;
                if (double.TryParse(rawTime, NumberStyles.Float, CultureInfo.InvariantCulture, out double seconds) && seconds > 0)
                {
                    durationMs = (long)Math.Round(seconds * 1000.0);
                }

                XElement? failure = tc.Elements().FirstOrDefault(e =>
                    string.Equals(e.Name.LocalName, "failure", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(e.Name.LocalName, "error", StringComparison.OrdinalIgnoreCase));
                XElement? skipped = tc.Elements().FirstOrDefault(e =>
                    string.Equals(e.Name.LocalName, "skipped", StringComparison.OrdinalIgnoreCase));

                string outcome = failure is not null ? "Failed" : (skipped is not null ? "Skipped" : "Passed");
                string? errSummary = failure is not null
                    ? TrimSummary(failure.Attribute("message")?.Value ?? failure.Value)
                    : null;
                string? stackTrace = failure is not null
                    ? TrimStackTrace(failure.Value)
                    : null;

                cases.Add(new ParsedTestCaseResult
                {
                    SuiteKey = suiteKey,
                    CaseName = caseName,
                    DurationMs = durationMs,
                    Outcome = outcome,
                    ErrorSummary = errSummary,
                    StackTrace = stackTrace
                });
            }

            return new ParsedTestReport { Format = "junit", Cases = cases };
        }
        catch
        {
            return new ParsedTestReport { Format = "junit" };
        }
    }

    public static ParsedTestReport ParseGoTestJson(string? ndjsonOutput)
    {
        if (string.IsNullOrWhiteSpace(ndjsonOutput))
        {
            return new ParsedTestReport { Format = "go-json" };
        }

        List<ParsedTestCaseResult> cases = [];
        Dictionary<string, List<string>> outputBuffers = new(StringComparer.Ordinal);

        foreach (string rawLine in ndjsonOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            string line = rawLine.Trim();
            if (!line.StartsWith('{'))
            {
                continue;
            }

            try
            {
                using JsonDocument doc = JsonDocument.Parse(line);
                JsonElement root = doc.RootElement;
                string? action = root.TryGetProperty("Action", out JsonElement aEl) ? aEl.GetString() : null;
                string? testName = root.TryGetProperty("Test", out JsonElement tEl) ? tEl.GetString() : null;
                if (string.IsNullOrWhiteSpace(action) || string.IsNullOrWhiteSpace(testName))
                {
                    continue;
                }

                string package = root.TryGetProperty("Package", out JsonElement pEl) && !string.IsNullOrWhiteSpace(pEl.GetString())
                    ? pEl.GetString()!.Trim()
                    : "go-default";
                string key = $"{package}::{testName}";

                if (string.Equals(action, "output", StringComparison.OrdinalIgnoreCase))
                {
                    string? outLine = root.TryGetProperty("Output", out JsonElement oEl) ? oEl.GetString()?.Trim() : null;
                    if (!string.IsNullOrWhiteSpace(outLine) && !outLine.StartsWith("===", StringComparison.Ordinal))
                    {
                        if (!outputBuffers.TryGetValue(key, out List<string>? buf))
                        {
                            buf = [];
                            outputBuffers[key] = buf;
                        }
                        if (buf.Count < 16)
                        {
                            buf.Add(outLine);
                        }
                    }
                    continue;
                }

                string? normalizedOutcome = action.ToLowerInvariant() switch
                {
                    "pass" => "Passed",
                    "fail" => "Failed",
                    "skip" => "Skipped",
                    _ => null
                };
                if (normalizedOutcome is null)
                {
                    continue;
                }

                long durationMs = 0;
                if (root.TryGetProperty("Elapsed", out JsonElement eEl) && eEl.TryGetDouble(out double elapsedSec) && elapsedSec > 0)
                {
                    durationMs = (long)Math.Round(elapsedSec * 1000.0);
                }

                string? errorSummary = null;
                string? stackTrace = null;
                if (string.Equals(normalizedOutcome, "Failed", StringComparison.Ordinal) &&
                    outputBuffers.TryGetValue(key, out List<string>? failLines))
                {
                    errorSummary = TrimSummary(string.Join(" | ", failLines));
                    stackTrace = TrimStackTrace(string.Join('\n', failLines));
                }
                outputBuffers.Remove(key);

                cases.Add(new ParsedTestCaseResult
                {
                    SuiteKey = package,
                    CaseName = testName,
                    DurationMs = durationMs,
                    Outcome = normalizedOutcome,
                    ErrorSummary = errorSummary,
                    StackTrace = stackTrace
                });
            }
            catch
            {
                // 忽略非 JSON 行输出（如编译日志）。
            }
        }

        return new ParsedTestReport { Format = "go-json", Cases = cases };
    }

    private static string NormalizeTrxClassName(string? rawClassName, string fallbackTestName)
    {
        if (!string.IsNullOrWhiteSpace(rawClassName))
        {
            string cleaned = rawClassName.Trim();
            int commaIdx = cleaned.IndexOf(',');
            if (commaIdx > 0)
            {
                cleaned = cleaned[..commaIdx].Trim();
            }

            int plusIdx = cleaned.IndexOf('+');
            if (plusIdx > 0)
            {
                cleaned = cleaned[..plusIdx].Trim();
            }

            if (!string.IsNullOrWhiteSpace(cleaned))
            {
                return cleaned;
            }
        }

        if (!string.IsNullOrWhiteSpace(fallbackTestName))
        {
            string cleaned = fallbackTestName.Trim();
            int parenIdx = cleaned.IndexOf('(');
            if (parenIdx > 0)
            {
                cleaned = cleaned[..parenIdx];
            }

            int lastDot = cleaned.LastIndexOf('.');
            if (lastDot > 0)
            {
                return cleaned[..lastDot];
            }
        }

        return "default";
    }

    private static string NormalizeOutcome(string rawOutcome)
    {
        if (string.Equals(rawOutcome, "Passed", StringComparison.OrdinalIgnoreCase))
        {
            return "Passed";
        }
        if (string.Equals(rawOutcome, "NotExecuted", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(rawOutcome, "Skipped", StringComparison.OrdinalIgnoreCase))
        {
            return "Skipped";
        }

        return "Failed";
    }

    private static long ParseDurationToMs(string? rawDuration)
    {
        if (string.IsNullOrWhiteSpace(rawDuration))
        {
            return 0;
        }

        if (TimeSpan.TryParse(rawDuration.Trim(), CultureInfo.InvariantCulture, out TimeSpan ts))
        {
            return Math.Max(0, (long)Math.Round(ts.TotalMilliseconds));
        }

        return 0;
    }

    private static string? TrimSummary(string? text)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return null;
        }

        string singleLine = string.Join(' ', text.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries)).Trim();
        return singleLine.Length <= 240 ? singleLine : $"{singleLine[..237]}...";
    }

    private static string? TrimStackTrace(string? text)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return null;
        }

        string trimmed = text.Trim();
        const int maxLen = 8192;
        return trimmed.Length <= maxLen ? trimmed : trimmed[..maxLen];
    }
}
