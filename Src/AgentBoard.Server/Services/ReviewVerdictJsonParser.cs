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
/// 统一无状态结构化审查/审计裁决 JSON 解析器：
/// 1) 优先尝试整段 JSON 对象；
/// 2) 反向扫描 Markdown fenced 代码块（避开正文前缀花括号与内联三反引号干扰）；
/// 3) 反向扫描 JSONL 事件流（兼容 Codex <c>exec --json</c>、Claude <c>stream-json</c> 等 CLI 信封）；
/// 4) 兜底截取首尾花括号区间，并在嵌套信封属性上递归解包（深度上限 <see cref="MaxParseDepth"/>）。
/// </summary>
public static class ReviewVerdictJsonParser
{
    public const int MaxParseDepth = 6;

    private static readonly string[] EnvelopeProperties =
        ["item", "result", "message", "content", "text", "output", "response"];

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
        => TryParseCore(rawText, depth: 0, out result);

    private static bool TryParseCore(string? rawText, int depth, out ParsedReviewVerdict result)
    {
        result = new ParsedReviewVerdict(Enum_ReviewVerdict.None, string.Empty, []);
        if (depth > MaxParseDepth || string.IsNullOrWhiteSpace(rawText))
        {
            return false;
        }

        string trimmed = rawText.Trim();

        // 1) 优先尝试整段作为单个 JSON 对象（支持直接裁决对象或单行 CLI 事件信封）
        if (trimmed.StartsWith('{') && trimmed.EndsWith('}') &&
            TryParseVerdictJsonDocument(trimmed, depth, out result))
        {
            return true;
        }

        // 2) 反向扫描 Markdown 代码块（```json ... ``` 或 ``` ... ```），避免正文前后花括号干扰
        if (TryExtractFromFencedBlocksReverse(trimmed, depth, out result))
        {
            return true;
        }

        // 3) 反向扫描 JSONL 事件流（兼容 Codex exec --json / Claude stream-json 等多行 JSON 信封）
        if (trimmed.IndexOf('\n') >= 0)
        {
            string[] lines = trimmed.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries);
            for (int i = lines.Length - 1; i >= 0; i--)
            {
                string line = lines[i].Trim();
                if (line.Length >= 2 && line[0] == '{' && line[^1] == '}' &&
                    TryParseVerdictJsonDocument(line, depth, out result))
                {
                    return true;
                }
            }
        }

        // 4) 兜底截取首尾花括号区间
        int firstBrace = trimmed.IndexOf('{');
        int lastBrace = trimmed.LastIndexOf('}');
        if (firstBrace >= 0 && lastBrace > firstBrace)
        {
            string jsonSlice = trimmed[firstBrace..(lastBrace + 1)];
            if (TryParseVerdictJsonDocument(jsonSlice, depth, out result))
            {
                return true;
            }
        }

        return false;
    }

    private static bool TryExtractFromFencedBlocksReverse(string text, int depth, out ParsedReviewVerdict result)
    {
        result = new ParsedReviewVerdict(Enum_ReviewVerdict.None, string.Empty, []);
        List<(int Start, int End)> fences = [];
        int searchPos = 0;
        while (searchPos < text.Length)
        {
            int openIdx = text.IndexOf("```", searchPos, StringComparison.Ordinal);
            if (openIdx < 0)
            {
                break;
            }

            int afterOpen = openIdx + 3;
            int newlineIdx = text.IndexOf('\n', afterOpen);
            int inlineCloseIdx = text.IndexOf("```", afterOpen, StringComparison.Ordinal);

            // 若同一行内已闭合（例如内联 ```{...}```），先按单行块处理，防止跨行配对错位吞掉后续真实代码块。
            if (inlineCloseIdx >= 0 && (newlineIdx < 0 || inlineCloseIdx < newlineIdx))
            {
                fences.Add((afterOpen, inlineCloseIdx));
                searchPos = inlineCloseIdx + 3;
                continue;
            }

            if (newlineIdx < 0)
            {
                break;
            }

            int contentStart = newlineIdx + 1;
            int closeIdx = text.IndexOf("```", contentStart, StringComparison.Ordinal);
            if (closeIdx < 0)
            {
                break;
            }

            fences.Add((contentStart, closeIdx));
            searchPos = closeIdx + 3;
        }

        for (int i = fences.Count - 1; i >= 0; i--)
        {
            string block = text[fences[i].Start..fences[i].End].Trim();
            if (!string.IsNullOrWhiteSpace(block) && TryParseCore(block, depth + 1, out result))
            {
                return true;
            }
        }

        return false;
    }

    private static bool TryParseVerdictJsonDocument(string jsonText, int depth, out ParsedReviewVerdict result)
    {
        result = new ParsedReviewVerdict(Enum_ReviewVerdict.None, string.Empty, []);
        try
        {
            using JsonDocument doc = JsonDocument.Parse(jsonText);
            return TryExtractVerdictFromElement(doc.RootElement, depth, out result);
        }
        catch
        {
            return false;
        }
    }

    private static bool TryExtractVerdictFromElement(JsonElement element, int depth, out ParsedReviewVerdict result)
    {
        result = new ParsedReviewVerdict(Enum_ReviewVerdict.None, string.Empty, []);
        if (depth > MaxParseDepth)
        {
            return false;
        }

        if (element.ValueKind == JsonValueKind.String)
        {
            string? inner = element.GetString();
            return !string.IsNullOrWhiteSpace(inner) && TryParseCore(inner, depth + 1, out result);
        }

        if (element.ValueKind == JsonValueKind.Array)
        {
            int count = element.GetArrayLength();
            for (int i = count - 1; i >= 0; i--)
            {
                if (TryExtractVerdictFromElement(element[i], depth + 1, out result))
                {
                    return true;
                }
            }

            return false;
        }

        if (element.ValueKind != JsonValueKind.Object)
        {
            return false;
        }

        if (TryGetPropertyIgnoreCase(element, "verdict", out JsonElement verdictEl) && verdictEl.ValueKind == JsonValueKind.String)
        {
            string rawVerdict = verdictEl.GetString()?.Trim() ?? string.Empty;
            Enum_ReviewVerdict verdict = rawVerdict.ToLowerInvariant() switch
            {
                "passed" or "pass" or "approved" => Enum_ReviewVerdict.Passed,
                "needschanges" or "needs_changes" or "changes_requested" or "fail" or "failed" => Enum_ReviewVerdict.NeedsChanges,
                "blocked" => Enum_ReviewVerdict.Blocked,
                _ => Enum_ReviewVerdict.None
            };
            if (verdict != Enum_ReviewVerdict.None)
            {
                string summary = TryGetPropertyIgnoreCase(element, "summary", out JsonElement sumEl) && sumEl.ValueKind == JsonValueKind.String
                    ? sumEl.GetString()?.Trim() ?? string.Empty
                    : string.Empty;
                List<string> findings = [];
                if (TryGetPropertyIgnoreCase(element, "findings", out JsonElement findingsEl) && findingsEl.ValueKind == JsonValueKind.Array)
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

        foreach (string envelopeProp in EnvelopeProperties)
        {
            if (TryGetPropertyIgnoreCase(element, envelopeProp, out JsonElement nested) &&
                TryExtractVerdictFromElement(nested, depth + 1, out result))
            {
                return true;
            }
        }

        return false;
    }

    private static bool TryGetPropertyIgnoreCase(JsonElement element, string propertyName, out JsonElement value)
    {
        if (element.TryGetProperty(propertyName, out value))
        {
            return true;
        }

        foreach (JsonProperty prop in element.EnumerateObject())
        {
            if (string.Equals(prop.Name, propertyName, StringComparison.OrdinalIgnoreCase))
            {
                value = prop.Value;
                return true;
            }
        }

        value = default;
        return false;
    }
}
