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

    private static readonly Regex AnthropicCacheReadTextPattern = new(
        @"cache_read_input[_ ]tokens\s*[:=]\s*([0-9][0-9,]*)",
        RegexOptions.IgnoreCase | RegexOptions.Compiled);

    private static readonly Regex CacheCreationTokensTextPattern = new(
        @"cache_creation_input[_ ]tokens\s*[:=]\s*([0-9][0-9,]*)",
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
        long rawInputTokens = 0;
        long outputTokens = 0;
        long cachedTokens = 0;
        long cacheCreationTokens = 0;
        decimal costUsd = 0m;
        long durationMs = 0;
        string model = string.Empty;
        bool? explicitInputIncludesCached = null;
        bool hasAnthropicExclusiveField = false;
        bool hasCamelCacheReadField = false;

        foreach (JsonElement obj in candidateObjects)
        {
            if (explicitInputIncludesCached is null)
            {
                explicitInputIncludesCached = TryReadBooleanProperty(
                    obj,
                    "inputTokensIncludesCached",
                    "input_tokens_includes_cached");
            }

            if (rawInputTokens <= 0)
            {
                rawInputTokens = FirstPositiveInt64(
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

            if (cacheCreationTokens <= 0)
            {
                cacheCreationTokens = FirstPositiveInt64(
                    obj,
                    "cacheCreationInputTokens", "cache_creation_input_tokens");
            }

            if (!hasAnthropicExclusiveField &&
                (HasNumericProperty(obj, "cache_read_input_tokens") ||
                 HasNumericProperty(obj, "cache_creation_input_tokens") ||
                 HasNumericProperty(obj, "cacheCreationInputTokens")))
            {
                hasAnthropicExclusiveField = true;
            }

            if (!hasCamelCacheReadField && HasNumericProperty(obj, "cacheReadInputTokens"))
            {
                hasCamelCacheReadField = true;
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

        if (rawInputTokens <= 0 && outputTokens <= 0 && cachedTokens <= 0 && cacheCreationTokens <= 0 && costUsd <= 0m)
        {
            return null;
        }

        long normalizedCached = Math.Max(0, cachedTokens);
        long normalizedCacheCreation = Math.Max(0, cacheCreationTokens);
        long normalizedInput = Math.Max(0, rawInputTokens);

        // 统一不变量：InputTokens 恒等于总提示输入（0 <= CachedTokens <= InputTokens）。
        // 命中 Anthropic 互斥字段（cache_read_input_tokens / cache_creation_input_tokens / cacheCreationInputTokens）
        // 且未显式标 inputTokensIncludesCached: true 时，将 uncached + cacheRead + cacheCreation 合并为总提示输入。
        if (explicitInputIncludesCached == false ||
            (explicitInputIncludesCached != true && hasAnthropicExclusiveField))
        {
            normalizedInput += normalizedCached + normalizedCacheCreation;
        }
        else if (normalizedCached > normalizedInput)
        {
            normalizedInput = hasCamelCacheReadField && explicitInputIncludesCached != true
                ? normalizedInput + normalizedCached
                : normalizedCached;
        }

        return new AdapterSessionUsage
        {
            SessionId = sessionId,
            AdapterName = adapterName,
            Model = model,
            InputTokens = Math.Max(0, normalizedInput),
            OutputTokens = Math.Max(0, outputTokens),
            CachedTokens = normalizedCached,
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
        CliUsageStreamAccumulator accumulator = new(adapterName, sessionId);
        foreach (string rawLine in lines)
        {
            accumulator.TryProcessLine(rawLine, out _, out _);
        }

        if (accumulator.HasStructuredUsage && accumulator.GetCurrentProcessUsage() is { } streamed)
        {
            return streamed;
        }

        AdapterSessionUsage? wholeDoc = TryParseFromJsonString(sessionId, adapterName, trimmed, $"{adapterName}:cli_json");
        if (wholeDoc is not null)
        {
            return wholeDoc;
        }

        long input = TryMatchGroupedInt64(InputTokensTextPattern, trimmed);
        long output = TryMatchGroupedInt64(OutputTokensTextPattern, trimmed);
        long cached = TryMatchGroupedInt64(CachedTokensTextPattern, trimmed);
        long cacheCreation = TryMatchGroupedInt64(CacheCreationTokensTextPattern, trimmed);
        if (input > 0 || output > 0 || cached > 0 || cacheCreation > 0)
        {
            bool hasAnthropicTextCache = AnthropicCacheReadTextPattern.IsMatch(trimmed) ||
                                         CacheCreationTokensTextPattern.IsMatch(trimmed);
            long normalizedInput = hasAnthropicTextCache
                ? input + cached + cacheCreation
                : Math.Max(input, cached);
            return new AdapterSessionUsage
            {
                SessionId = sessionId,
                AdapterName = adapterName,
                InputTokens = Math.Max(0, normalizedInput),
                OutputTokens = Math.Max(0, output),
                CachedTokens = Math.Max(0, cached),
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

    public static AdapterSessionUsage CombineSessionUsage(
        string sessionId,
        AdapterSessionUsage? baseline,
        AdapterSessionUsage delta)
    {
        if (baseline is null)
        {
            return delta;
        }

        long input = Math.Max(0, baseline.InputTokens) + Math.Max(0, delta.InputTokens);
        long cached = Math.Max(0, baseline.CachedTokens) + Math.Max(0, delta.CachedTokens);
        if (cached > input)
        {
            input = cached;
        }

        return new AdapterSessionUsage
        {
            SessionId = sessionId,
            AdapterName = !string.IsNullOrWhiteSpace(delta.AdapterName) ? delta.AdapterName : baseline.AdapterName,
            Model = !string.IsNullOrWhiteSpace(delta.Model) ? delta.Model : baseline.Model,
            InputTokens = input,
            OutputTokens = Math.Max(0, baseline.OutputTokens) + Math.Max(0, delta.OutputTokens),
            CachedTokens = cached,
            EstimatedCostUsd = Math.Max(0m, baseline.EstimatedCostUsd) + Math.Max(0m, delta.EstimatedCostUsd),
            DurationMs = Math.Max(0, baseline.DurationMs) + Math.Max(0, delta.DurationMs),
            Source = !string.IsNullOrWhiteSpace(delta.Source) ? delta.Source : baseline.Source
        };
    }

    internal sealed class CliUsageStreamAccumulator
    {
        private readonly Lock _sync = new();
        private readonly string _adapterName;
        private readonly string _sessionId;
        private readonly Dictionary<string, AdapterSessionUsage> _assistantByMessageId = new(StringComparer.Ordinal);
        private readonly List<AdapterSessionUsage> _sequentialUsages = [];
        private AdapterSessionUsage? _finalResultUsage;
        private string? _lastModel;
        private string? _unpackedResultText;
        private bool _hasStructuredUsage;

        public CliUsageStreamAccumulator(string adapterName, string sessionId)
        {
            _adapterName = adapterName;
            _sessionId = sessionId;
        }

        public bool HasStructuredUsage
        {
            get
            {
                lock (_sync)
                {
                    return _hasStructuredUsage;
                }
            }
        }

        public string? UnpackedResultText
        {
            get
            {
                lock (_sync)
                {
                    return _unpackedResultText;
                }
            }
        }

        public bool TryProcessLine(
            string? line,
            out AdapterSessionUsage? currentProcessUsage,
            out string? unpackedResultText)
        {
            currentProcessUsage = null;
            unpackedResultText = null;
            if (string.IsNullOrWhiteSpace(line))
            {
                return false;
            }

            string trimmed = line.Trim();
            if (!trimmed.StartsWith('{') || !trimmed.EndsWith('}'))
            {
                return false;
            }

            try
            {
                using JsonDocument doc = JsonDocument.Parse(trimmed);
                if (doc.RootElement.ValueKind != JsonValueKind.Object)
                {
                    return false;
                }

                JsonElement root = doc.RootElement;
                string? eventType = FirstNonEmptyString(root, "type");
                bool isResultEvent = string.Equals(eventType, "result", StringComparison.OrdinalIgnoreCase);
                bool isAssistantEvent = string.Equals(eventType, "assistant", StringComparison.OrdinalIgnoreCase);

                string? extractedResultText = null;
                if (isResultEvent &&
                    TryGetPropertyIgnoreCase(root, "result", out JsonElement resultEl) &&
                    resultEl.ValueKind == JsonValueKind.String)
                {
                    string? rawRes = resultEl.GetString();
                    if (!string.IsNullOrWhiteSpace(rawRes))
                    {
                        extractedResultText = rawRes.Trim();
                    }
                }

                AdapterSessionUsage? parsed = TryParseFromJsonElement(
                    _sessionId,
                    _adapterName,
                    root,
                    isResultEvent ? $"{_adapterName}:cli_json" : $"{_adapterName}:cli_stream_json");

                string? assistantMessageId = null;
                if (isAssistantEvent &&
                    TryGetPropertyIgnoreCase(root, "message", out JsonElement msgEl) &&
                    msgEl.ValueKind == JsonValueKind.Object)
                {
                    assistantMessageId = FirstNonEmptyString(msgEl, "id");
                }

                lock (_sync)
                {
                    bool changed = false;

                    if (!string.IsNullOrWhiteSpace(extractedResultText))
                    {
                        _unpackedResultText = extractedResultText;
                        unpackedResultText = extractedResultText;
                        changed = true;
                    }

                    if (parsed is not null)
                    {
                        if (!string.IsNullOrWhiteSpace(parsed.Model))
                        {
                            _lastModel = parsed.Model;
                        }

                        if (isResultEvent)
                        {
                            bool resultHasTokens = parsed.InputTokens > 0 || parsed.OutputTokens > 0 || parsed.CachedTokens > 0;
                            if (resultHasTokens)
                            {
                                _finalResultUsage = new AdapterSessionUsage
                                {
                                    SessionId = _sessionId,
                                    AdapterName = _adapterName,
                                    Model = !string.IsNullOrWhiteSpace(parsed.Model) ? parsed.Model : (_lastModel ?? string.Empty),
                                    InputTokens = parsed.InputTokens,
                                    OutputTokens = parsed.OutputTokens,
                                    CachedTokens = parsed.CachedTokens,
                                    EstimatedCostUsd = parsed.EstimatedCostUsd,
                                    DurationMs = parsed.DurationMs,
                                    Source = $"{_adapterName}:cli_json"
                                };
                            }
                            else
                            {
                                AdapterSessionUsage? prior = BuildAccumulatedProcessUsageCore();
                                _finalResultUsage = new AdapterSessionUsage
                                {
                                    SessionId = _sessionId,
                                    AdapterName = _adapterName,
                                    Model = !string.IsNullOrWhiteSpace(parsed.Model) ? parsed.Model : (prior?.Model ?? _lastModel ?? string.Empty),
                                    InputTokens = prior?.InputTokens ?? 0,
                                    OutputTokens = prior?.OutputTokens ?? 0,
                                    CachedTokens = prior?.CachedTokens ?? 0,
                                    EstimatedCostUsd = parsed.EstimatedCostUsd > 0m ? parsed.EstimatedCostUsd : (prior?.EstimatedCostUsd ?? 0m),
                                    DurationMs = parsed.DurationMs > 0 ? parsed.DurationMs : (prior?.DurationMs ?? 0),
                                    Source = $"{_adapterName}:cli_json"
                                };
                            }

                            _hasStructuredUsage = true;
                            currentProcessUsage = _finalResultUsage;
                            changed = true;
                        }
                        else if (_finalResultUsage is null)
                        {
                            if (isAssistantEvent && !string.IsNullOrWhiteSpace(assistantMessageId))
                            {
                                if (_assistantByMessageId.TryGetValue(assistantMessageId, out AdapterSessionUsage? existing))
                                {
                                    long mergedInput = Math.Max(existing.InputTokens, parsed.InputTokens);
                                    long mergedCached = Math.Max(existing.CachedTokens, parsed.CachedTokens);
                                    if (mergedCached > mergedInput)
                                    {
                                        mergedInput = mergedCached;
                                    }

                                    _assistantByMessageId[assistantMessageId] = new AdapterSessionUsage
                                    {
                                        SessionId = _sessionId,
                                        AdapterName = _adapterName,
                                        Model = !string.IsNullOrWhiteSpace(parsed.Model) ? parsed.Model : existing.Model,
                                        InputTokens = mergedInput,
                                        OutputTokens = Math.Max(existing.OutputTokens, parsed.OutputTokens),
                                        CachedTokens = mergedCached,
                                        EstimatedCostUsd = Math.Max(existing.EstimatedCostUsd, parsed.EstimatedCostUsd),
                                        DurationMs = Math.Max(existing.DurationMs, parsed.DurationMs),
                                        Source = parsed.Source
                                    };
                                }
                                else
                                {
                                    _assistantByMessageId[assistantMessageId] = parsed;
                                }
                            }
                            else
                            {
                                _sequentialUsages.Add(parsed);
                            }

                            _hasStructuredUsage = true;
                            currentProcessUsage = BuildAccumulatedProcessUsageCore();
                            changed = true;
                        }
                    }

                    return changed;
                }
            }
            catch
            {
                return false;
            }
        }

        public AdapterSessionUsage? GetCurrentProcessUsage()
        {
            lock (_sync)
            {
                return _finalResultUsage ?? BuildAccumulatedProcessUsageCore();
            }
        }

        private AdapterSessionUsage? BuildAccumulatedProcessUsageCore()
        {
            if (_assistantByMessageId.Count == 0 && _sequentialUsages.Count == 0)
            {
                return null;
            }

            long input = 0;
            long output = 0;
            long cached = 0;
            decimal cost = 0m;
            long duration = 0;
            string model = _lastModel ?? string.Empty;

            foreach (AdapterSessionUsage item in _assistantByMessageId.Values)
            {
                input += item.InputTokens;
                output += item.OutputTokens;
                cached += item.CachedTokens;
                cost += item.EstimatedCostUsd;
                duration += item.DurationMs;
                if (!string.IsNullOrWhiteSpace(item.Model))
                {
                    model = item.Model;
                }
            }

            foreach (AdapterSessionUsage item in _sequentialUsages)
            {
                input += item.InputTokens;
                output += item.OutputTokens;
                cached += item.CachedTokens;
                cost += item.EstimatedCostUsd;
                duration += item.DurationMs;
                if (!string.IsNullOrWhiteSpace(item.Model))
                {
                    model = item.Model;
                }
            }

            if (cached > input)
            {
                input = cached;
            }

            return new AdapterSessionUsage
            {
                SessionId = _sessionId,
                AdapterName = _adapterName,
                Model = model,
                InputTokens = Math.Max(0, input),
                OutputTokens = Math.Max(0, output),
                CachedTokens = Math.Max(0, cached),
                EstimatedCostUsd = Math.Max(0m, cost),
                DurationMs = Math.Max(0, duration),
                Source = $"{_adapterName}:cli_stream_json"
            };
        }
    }

    private static List<JsonElement> CollectCandidateUsageObjects(JsonElement root)
    {
        List<JsonElement> objects = [root];
        foreach (string containerKey in (string[])["usage", "lastUsage", "last_usage", "tokenUsage", "metrics", "stats", "message", "agent", "conversation", "state", "result", "data"])
        {
            if (TryGetPropertyIgnoreCase(root, containerKey, out JsonElement nested) && nested.ValueKind == JsonValueKind.Object)
            {
                objects.Add(nested);
                foreach (string subKey in (string[])["usage", "lastUsage", "last_usage", "tokenUsage", "metrics", "stats"])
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

    private static bool? TryReadBooleanProperty(JsonElement obj, params string[] keys)
    {
        foreach (string key in keys)
        {
            if (!TryGetPropertyIgnoreCase(obj, key, out JsonElement el))
            {
                continue;
            }

            if (el.ValueKind == JsonValueKind.True)
            {
                return true;
            }

            if (el.ValueKind == JsonValueKind.False)
            {
                return false;
            }
        }

        return null;
    }

    private static bool HasNumericProperty(JsonElement obj, string key)
    {
        return TryGetPropertyIgnoreCase(obj, key, out JsonElement el) && el.ValueKind == JsonValueKind.Number;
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
