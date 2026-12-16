using System.Globalization;
using System.Text.Json;
using System.Text.RegularExpressions;

namespace AgentBoard.Adapters.Models;

/// <summary>
/// 统一会话 Token / 费用用量解析辅助（供 Antigravity、Paseo、RemoteBridge 与 Claude/Codex CLI 复用）。
/// </summary>
internal static partial class AdapterUsageParser
{
    private static readonly Regex TokensUsedNumberPattern = new(
        @"tokens\s+used\s*[:=\r\n]+\s*([0-9][0-9,]*)",
        RegexOptions.IgnoreCase | RegexOptions.Compiled);

    private static readonly Regex InputTokensTextPattern = new(
        @"input[_ ]tokens\s*[:=]\s*([0-9][0-9,]*)",
        RegexOptions.IgnoreCase | RegexOptions.Compiled);

    private static readonly Regex OutputTokensTextPattern = new(
        @"output[_ ]tokens\s*[:=]\s*([0-9][0-9,]*)",
        RegexOptions.IgnoreCase | RegexOptions.Compiled);

    private static readonly Regex CachedTokensTextPattern = new(
        @"(?:cached(?:_input)?|cache_read_input)[_ ]tokens\s*[:=]\s*([0-9][0-9,]*)",
        RegexOptions.IgnoreCase | RegexOptions.Compiled);

    public static AdapterSessionUsage? TryParseFromJsonString(
        string sessionId,
        string adapterName,
        string? rawJson,
        string source)
    {
        if (string.IsNullOrWhiteSpace(rawJson))
        {
            return null;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(rawJson);
            return TryParseFromJsonElement(sessionId, adapterName, doc.RootElement, source);
        }
        catch
        {
            return null;
        }
    }

    public static AdapterSessionUsage? TryParseFromJsonElement(
        string sessionId,
        string adapterName,
        JsonElement root,
        string source)
    {
        if (root.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        if (TryGetPropertyIgnoreCase(root, "supported", out JsonElement supportedEl) &&
            supportedEl.ValueKind == JsonValueKind.False)
        {
            return null;
        }

        List<JsonElement> candidateObjects = CollectCandidateUsageObjects(root);
        long inputTokens = 0;
        long outputTokens = 0;
        long cachedTokens = 0;
        decimal costUsd = 0m;
        long durationMs = 0;
        string model = string.Empty;

        foreach (JsonElement obj in candidateObjects)
        {
            if (inputTokens <= 0)
            {
                inputTokens = FirstPositiveInt64(
                    obj,
                    "inputTokens", "input_tokens",
                    "promptTokens", "prompt_tokens",
                    "promptTokenCount", "inputTokenCount");
            }

            if (outputTokens <= 0)
            {
                outputTokens = FirstPositiveInt64(
                    obj,
                    "outputTokens", "output_tokens",
                    "completionTokens", "completion_tokens",
                    "candidatesTokenCount", "outputTokenCount");
            }

            if (cachedTokens <= 0)
            {
                cachedTokens = FirstPositiveInt64(
                    obj,
                    "cachedTokens", "cached_tokens",
                    "cachedInputTokens", "cached_input_tokens",
                    "cacheReadInputTokens", "cache_read_input_tokens",
                    "cachedContentTokenCount");
            }

            if (costUsd <= 0m)
            {
                costUsd = FirstPositiveDecimal(
                    obj,
                    "estimatedCostUsd", "estimated_cost_usd",
                    "totalCostUsd", "total_cost_usd",
                    "costUsd", "cost_usd", "cost");
            }

            if (durationMs <= 0)
            {
                durationMs = FirstPositiveInt64(obj, "durationMs", "duration_ms", "elapsedMs", "elapsed_ms");
            }

            if (string.IsNullOrWhiteSpace(model))
            {
                model = FirstNonEmptyString(obj, "model", "modelId", "model_id") ?? string.Empty;
            }
        }

        if (inputTokens <= 0 && outputTokens <= 0 && cachedTokens <= 0 && costUsd <= 0m)
        {
            return null;
        }

        return new AdapterSessionUsage
        {
            SessionId = sessionId,
            AdapterName = adapterName,
            Model = model,
            InputTokens = Math.Max(0, inputTokens),
            OutputTokens = Math.Max(0, outputTokens),
            CachedTokens = Math.Max(0, cachedTokens),
            EstimatedCostUsd = Math.Max(0m, costUsd),
            DurationMs = Math.Max(0, durationMs),
            Source = source
        };
    }

    public static AdapterSessionUsage? TryParseFromCliOutput(
        string adapterName,
        string sessionId,
        string? outputText)
    {
        if (string.IsNullOrWhiteSpace(outputText))
        {
            return null;
        }

        string trimmed = outputText.Trim();
        string[] lines = trimmed.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries);
        for (int i = lines.Length - 1; i >= 0; i--)
        {
            string line = lines[i].Trim();
            if (!line.StartsWith('{') || !line.EndsWith('}'))
            {
                continue;
            }

            AdapterSessionUsage? parsedLine = TryParseFromJsonString(sessionId, adapterName, line, $"{adapterName}:cli_json");
            if (parsedLine is not null)
            {
                return parsedLine;
            }
        }

        AdapterSessionUsage? wholeDoc = TryParseFromJsonString(sessionId, adapterName, trimmed, $"{adapterName}:cli_json");
        if (wholeDoc is not null)
        {
            return wholeDoc;
        }

        long input = TryMatchGroupedInt64(InputTokensTextPattern, trimmed);
        long output = TryMatchGroupedInt64(OutputTokensTextPattern, trimmed);
        long cached = TryMatchGroupedInt64(CachedTokensTextPattern, trimmed);
        if (input > 0 || output > 0 || cached > 0)
        {
            return new AdapterSessionUsage
            {
                SessionId = sessionId,
                AdapterName = adapterName,
                InputTokens = input,
                OutputTokens = output,
                CachedTokens = cached,
                Source = $"{adapterName}:cli_text"
            };
        }

        long totalUsed = TryMatchGroupedInt64(TokensUsedNumberPattern, trimmed);
        if (totalUsed > 0)
        {
            return new AdapterSessionUsage
            {
                SessionId = sessionId,
                AdapterName = adapterName,
                InputTokens = totalUsed,
                OutputTokens = 0,
                CachedTokens = 0,
                Source = $"{adapterName}:cli_summary"
            };
        }

        return null;
    }

    private static List<JsonElement> CollectCandidateUsageObjects(JsonElement root)
    {
        List<JsonElement> objects = [root];
        foreach (string containerKey in (string[])["usage", "tokenUsage", "metrics", "stats", "agent", "conversation", "state", "result", "data"])
        {
            if (TryGetPropertyIgnoreCase(root, containerKey, out JsonElement nested) && nested.ValueKind == JsonValueKind.Object)
            {
                objects.Add(nested);
                foreach (string subKey in (string[])["usage", "tokenUsage", "metrics", "stats"])
                {
                    if (TryGetPropertyIgnoreCase(nested, subKey, out JsonElement deep) && deep.ValueKind == JsonValueKind.Object)
                    {
                        objects.Add(deep);
                    }
                }
            }
        }

        return objects;
    }

    private static long FirstPositiveInt64(JsonElement obj, params string[] keys)
    {
        foreach (string key in keys)
        {
            if (!TryGetPropertyIgnoreCase(obj, key, out JsonElement el))
            {
                continue;
            }

            if (el.ValueKind == JsonValueKind.Number && el.TryGetInt64(out long val) && val > 0)
            {
                return val;
            }

            if (el.ValueKind == JsonValueKind.Number && el.TryGetDouble(out double d) && d > 0)
            {
                return (long)Math.Round(d);
            }
        }

        return 0;
    }

    private static decimal FirstPositiveDecimal(JsonElement obj, params string[] keys)
    {
        foreach (string key in keys)
        {
            if (!TryGetPropertyIgnoreCase(obj, key, out JsonElement el))
            {
                continue;
            }

            if (el.ValueKind == JsonValueKind.Number && el.TryGetDecimal(out decimal val) && val > 0m)
            {
                return val;
            }
        }

        return 0m;
    }

    private static string? FirstNonEmptyString(JsonElement obj, params string[] keys)
    {
        foreach (string key in keys)
        {
            if (TryGetPropertyIgnoreCase(obj, key, out JsonElement el) && el.ValueKind == JsonValueKind.String)
            {
                string? raw = el.GetString();
                if (!string.IsNullOrWhiteSpace(raw))
                {
                    return raw.Trim();
                }
            }
        }

        return null;
    }

    private static bool TryGetPropertyIgnoreCase(JsonElement obj, string name, out JsonElement value)
    {
        if (obj.TryGetProperty(name, out value))
        {
            return true;
        }

        foreach (JsonProperty prop in obj.EnumerateObject())
        {
            if (string.Equals(prop.Name, name, StringComparison.OrdinalIgnoreCase))
            {
                value = prop.Value;
                return true;
            }
        }

        value = default;
        return false;
    }

    private static long TryMatchGroupedInt64(Regex regex, string input)
    {
        Match m = regex.Match(input);
        if (!m.Success)
        {
            return 0;
        }

        string cleaned = m.Groups[1].Value.Replace(",", string.Empty, StringComparison.Ordinal);
        return long.TryParse(cleaned, NumberStyles.Integer, CultureInfo.InvariantCulture, out long val) && val > 0
            ? val
            : 0;
    }
}
