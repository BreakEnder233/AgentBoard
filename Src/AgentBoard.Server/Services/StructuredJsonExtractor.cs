using System.Text.Json;

namespace AgentBoard.Server.Services;

/// <summary>
/// 通用无状态结构化 JSON 提取器，供 <see cref="ReviewVerdictJsonParser"/> 与
/// <see cref="ParentEscalationCoordinator"/> 快速仲裁裁决解析共用：
/// 1) 优先尝试整段 JSON 对象；
/// 2) 反向扫描 Markdown fenced 代码块（避开正文前缀花括号与内联三反引号干扰）；
/// 3) 反向扫描 JSONL 事件流（兼容 Codex <c>exec --json</c>、Claude <c>stream-json</c> 等 CLI 信封）；
/// 4) 反向扫描平衡花括号 JSON 对象（兼容单行输出中同时包含多段 JSON 的场景）；
/// 5) 兜底截取首尾花括号区间，并在嵌套信封属性上递归解包（带最大递归深度上限保护）。
/// </summary>
public static class StructuredJsonExtractor
{
    public const int MaxParseDepth = 6;

    private static readonly string[] DefaultEnvelopeProperties =
        ["item", "result", "message", "content", "text", "output", "response"];

    public delegate bool ObjectExtractor<TResult>(JsonElement element, out TResult result);

    public static bool TryExtract<TResult>(
        string? rawText,
        ObjectExtractor<TResult> tryExtractObject,
        out TResult result,
        int maxDepth = MaxParseDepth,
        IReadOnlyList<string>? envelopeProperties = null)
    {
        ArgumentNullException.ThrowIfNull(tryExtractObject);
        IReadOnlyList<string> envelopes = envelopeProperties ?? DefaultEnvelopeProperties;
        return TryExtractCore(rawText, depth: 0, maxDepth, envelopes, tryExtractObject, out result);
    }

    public static bool TryGetPropertyIgnoreCase(JsonElement element, string propertyName, out JsonElement value)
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

    private static bool TryExtractCore<TResult>(
        string? rawText,
        int depth,
        int maxDepth,
        IReadOnlyList<string> envelopeProperties,
        ObjectExtractor<TResult> tryExtractObject,
        out TResult result)
    {
        result = default!;
        if (depth > maxDepth || string.IsNullOrWhiteSpace(rawText))
        {
            return false;
        }

        string trimmed = rawText.Trim();

        // 1) 优先尝试整段作为单个 JSON 对象（支持直接对象或单行 CLI 事件信封）
        if (trimmed.StartsWith('{') && trimmed.EndsWith('}') &&
            TryParseJsonDocument(trimmed, depth, maxDepth, envelopeProperties, tryExtractObject, out result))
        {
            return true;
        }

        // 2) 反向扫描 Markdown 代码块（```json ... ``` 或 ``` ... ```），避免正文前后花括号与内联三反引号干扰
        if (TryExtractFromFencedBlocksReverse(trimmed, depth, maxDepth, envelopeProperties, tryExtractObject, out result))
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
                    TryParseJsonDocument(line, depth, maxDepth, envelopeProperties, tryExtractObject, out result))
                {
                    return true;
                }
            }
        }

        // 4) 反向扫描平衡花括号 JSON 对象（兼容单行输出中同时包含多段 JSON 的场景）
        if (TryExtractFromBalancedBracesReverse(trimmed, depth, maxDepth, envelopeProperties, tryExtractObject, out result))
        {
            return true;
        }

        // 5) 兜底截取首尾花括号区间
        int firstBrace = trimmed.IndexOf('{');
        int lastBrace = trimmed.LastIndexOf('}');
        if (firstBrace >= 0 && lastBrace > firstBrace)
        {
            string jsonSlice = trimmed[firstBrace..(lastBrace + 1)];
            if (TryParseJsonDocument(jsonSlice, depth, maxDepth, envelopeProperties, tryExtractObject, out result))
            {
                return true;
            }
        }

        return false;
    }

    private static bool TryExtractFromFencedBlocksReverse<TResult>(
        string text,
        int depth,
        int maxDepth,
        IReadOnlyList<string> envelopeProperties,
        ObjectExtractor<TResult> tryExtractObject,
        out TResult result)
    {
        result = default!;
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
            if (!string.IsNullOrWhiteSpace(block) &&
                TryExtractCore(block, depth + 1, maxDepth, envelopeProperties, tryExtractObject, out result))
            {
                return true;
            }
        }

        return false;
    }

    private static bool TryExtractFromBalancedBracesReverse<TResult>(
        string text,
        int depth,
        int maxDepth,
        IReadOnlyList<string> envelopeProperties,
        ObjectExtractor<TResult> tryExtractObject,
        out TResult result)
    {
        result = default!;
        for (int end = text.Length - 1; end >= 0; end--)
        {
            if (text[end] != '}')
            {
                continue;
            }

            int braceDepth = 0;
            bool inString = false;
            for (int start = end; start >= 0; start--)
            {
                char ch = text[start];
                if (ch == '"')
                {
                    int bs = 0;
                    for (int k = start - 1; k >= 0 && text[k] == '\\'; k--)
                    {
                        bs++;
                    }

                    if ((bs & 1) == 0)
                    {
                        inString = !inString;
                    }
                }

                if (inString)
                {
                    continue;
                }

                if (ch == '}')
                {
                    braceDepth++;
                }
                else if (ch == '{')
                {
                    braceDepth--;
                    if (braceDepth == 0)
                    {
                        if (TryParseJsonDocument(text[start..(end + 1)], depth, maxDepth, envelopeProperties, tryExtractObject, out result))
                        {
                            return true;
                        }

                        end = start;
                        break;
                    }
                }
            }
        }

        return false;
    }

    private static bool TryParseJsonDocument<TResult>(
        string jsonText,
        int depth,
        int maxDepth,
        IReadOnlyList<string> envelopeProperties,
        ObjectExtractor<TResult> tryExtractObject,
        out TResult result)
    {
        result = default!;
        try
        {
            using JsonDocument doc = JsonDocument.Parse(jsonText);
            return TryExtractFromElement(doc.RootElement, depth, maxDepth, envelopeProperties, tryExtractObject, out result);
        }
        catch
        {
            return false;
        }
    }

    private static bool TryExtractFromElement<TResult>(
        JsonElement element,
        int depth,
        int maxDepth,
        IReadOnlyList<string> envelopeProperties,
        ObjectExtractor<TResult> tryExtractObject,
        out TResult result)
    {
        result = default!;
        if (depth > maxDepth)
        {
            return false;
        }

        if (element.ValueKind == JsonValueKind.String)
        {
            string? inner = element.GetString();
            return !string.IsNullOrWhiteSpace(inner) &&
                TryExtractCore(inner, depth + 1, maxDepth, envelopeProperties, tryExtractObject, out result);
        }

        if (element.ValueKind == JsonValueKind.Array)
        {
            int count = element.GetArrayLength();
            for (int i = count - 1; i >= 0; i--)
            {
                if (TryExtractFromElement(element[i], depth + 1, maxDepth, envelopeProperties, tryExtractObject, out result))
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

        if (tryExtractObject(element, out result))
        {
            return true;
        }

        foreach (string envelopeProp in envelopeProperties)
        {
            if (TryGetPropertyIgnoreCase(element, envelopeProp, out JsonElement nested) &&
                TryExtractFromElement(nested, depth + 1, maxDepth, envelopeProperties, tryExtractObject, out result))
            {
                return true;
            }
        }

        return false;
    }
}
