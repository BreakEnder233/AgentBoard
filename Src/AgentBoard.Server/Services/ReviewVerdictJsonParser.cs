using System.Text;
using System.Text.Json;
using AgentBoard.Core.Enums;

namespace AgentBoard.Server.Services;

/// <summary>
/// 独立审查 / 父单审计共用结构化裁决结果。
/// </summary>
public sealed record ParsedReviewVerdict(
    Enum_ReviewVerdict Verdict,
    string Summary,
    IReadOnlyList<string> Findings);

/// <summary>
/// 统一无状态结构化审查/审计裁决 JSON 解析器，底层复用 <see cref="StructuredJsonExtractor"/>。
/// </summary>
public static class ReviewVerdictJsonParser
{
    public const int MaxParseDepth = StructuredJsonExtractor.MaxParseDepth;

    public static bool TryLoadFromFileOrSummary(
        string? verdictFilePath,
        string? statusSummary,
        out ParsedReviewVerdict result)
    {
        if (!string.IsNullOrWhiteSpace(verdictFilePath) && File.Exists(verdictFilePath))
        {
            try
            {
                string raw = File.ReadAllText(verdictFilePath, Encoding.UTF8);
                if (TryParse(raw, out result))
                {
                    return true;
                }
            }
            catch
            {
                // 回退检查摘要文本。
            }
        }

        if (!string.IsNullOrWhiteSpace(statusSummary) && TryParse(statusSummary, out result))
        {
            return true;
        }

        result = new ParsedReviewVerdict(Enum_ReviewVerdict.None, string.Empty, []);
        return false;
    }

    public static bool TryParse(string? rawText, out ParsedReviewVerdict result)
    {
        if (StructuredJsonExtractor.TryExtract(rawText, TryExtractVerdictObject, out ParsedReviewVerdict? parsed, MaxParseDepth) &&
            parsed is not null)
        {
            result = parsed;
            return true;
        }

        result = new ParsedReviewVerdict(Enum_ReviewVerdict.None, string.Empty, []);
        return false;
    }

    private static bool TryExtractVerdictObject(JsonElement element, out ParsedReviewVerdict? result)
    {
        result = null;
        if (!StructuredJsonExtractor.TryGetPropertyIgnoreCase(element, "verdict", out JsonElement verdictEl) ||
            verdictEl.ValueKind != JsonValueKind.String)
        {
            return false;
        }

        string rawVerdict = verdictEl.GetString()?.Trim() ?? string.Empty;
        Enum_ReviewVerdict verdict = rawVerdict.ToLowerInvariant() switch
        {
            "passed" or "pass" or "approved" => Enum_ReviewVerdict.Passed,
            "needschanges" or "needs_changes" or "changes_requested" or "fail" or "failed" => Enum_ReviewVerdict.NeedsChanges,
            "blocked" => Enum_ReviewVerdict.Blocked,
            _ => Enum_ReviewVerdict.None
        };
        if (verdict == Enum_ReviewVerdict.None)
        {
            return false;
        }

        string summary = StructuredJsonExtractor.TryGetPropertyIgnoreCase(element, "summary", out JsonElement sumEl) && sumEl.ValueKind == JsonValueKind.String
            ? sumEl.GetString()?.Trim() ?? string.Empty
            : string.Empty;
        List<string> findings = [];
        if (StructuredJsonExtractor.TryGetPropertyIgnoreCase(element, "findings", out JsonElement findingsEl) && findingsEl.ValueKind == JsonValueKind.Array)
        {
            foreach (JsonElement item in findingsEl.EnumerateArray())
            {
                if (item.ValueKind == JsonValueKind.String && !string.IsNullOrWhiteSpace(item.GetString()))
                {
                    findings.Add(item.GetString()!.Trim());
                }
            }
        }

        result = new ParsedReviewVerdict(verdict, summary, findings);
        return true;
    }
}
