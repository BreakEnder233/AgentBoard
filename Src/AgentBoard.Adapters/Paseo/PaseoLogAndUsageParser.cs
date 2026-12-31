using System.Text.Json;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;

namespace AgentBoard.Adapters.Paseo;

/// <summary>
/// Paseo <c>inspect --json</c> 与 <c>logs --json</c> 输出的用量解析与最后一条助手回复文本提取器。
/// </summary>
internal static class PaseoLogAndUsageParser
{
    public static AdapterSessionUsage? TryParseUsageFromInspectJson(string sessionId, string rawJson)
    {
        AdapterSessionUsage? parsed = AdapterUsageParser.TryParseFromJsonString(
            sessionId,
            AdapterConsts.ADAPTER_PASEO,
            rawJson,
            "paseo:inspect");
        if (parsed is null || string.IsNullOrWhiteSpace(rawJson))
        {
            return parsed;
        }

        return NormalizePaseoInspectLastUsage(parsed, rawJson);
    }

    private static AdapterSessionUsage NormalizePaseoInspectLastUsage(AdapterSessionUsage parsed, string rawJson)
    {
        try
        {
            using JsonDocument doc = JsonDocument.Parse(rawJson);
            JsonElement root = doc.RootElement;
            if (root.ValueKind != JsonValueKind.Object)
            {
                return parsed;
            }

            JsonElement agentRoot = PaseoJsonHelper.TryGetPropertyIgnoreCase(root, "agent", out JsonElement nestedAgent) &&
                                    nestedAgent.ValueKind == JsonValueKind.Object
                ? nestedAgent
                : root;

            if (!PaseoJsonHelper.TryGetPropertyIgnoreCase(agentRoot, "lastUsage", out JsonElement lastUsageEl) ||
                lastUsageEl.ValueKind != JsonValueKind.Object)
            {
                return parsed;
            }

            // 若显式声明 inputTokensIncludesCached=true，尊重调用方语义不重复累加。
            if ((PaseoJsonHelper.TryGetBoolIgnoreCase(lastUsageEl, "inputTokensIncludesCached", out bool includesCached) && includesCached) ||
                (PaseoJsonHelper.TryGetBoolIgnoreCase(lastUsageEl, "input_tokens_includes_cached", out bool includesCachedSnake) && includesCachedSnake))
            {
                return parsed;
            }

            // 若包含 Anthropic 互斥缓存字段，AdapterUsageParser 已完成 uncached + cacheRead + cacheCreation 归一。
            if (PaseoJsonHelper.TryGetPropertyIgnoreCase(lastUsageEl, "cache_read_input_tokens", out _) ||
                PaseoJsonHelper.TryGetPropertyIgnoreCase(lastUsageEl, "cache_creation_input_tokens", out _) ||
                PaseoJsonHelper.TryGetPropertyIgnoreCase(lastUsageEl, "cacheCreationInputTokens", out _))
            {
                return parsed;
            }

            long rawInput = TryReadNonNegativeInt64(lastUsageEl, "inputTokens", "input_tokens");
            long rawPaseoCached = TryReadNonNegativeInt64(lastUsageEl, "cachedTokens", "cached_tokens");
            long rawCachedInput = TryReadNonNegativeInt64(lastUsageEl, "cachedInputTokens", "cached_input_tokens");

            // Paseo 原生 LastUsage 口径：InputTokens 为未命中缓存输入、CachedTokens 为缓存命中输入，
            // 需归一为总输入 InputTokens = rawUncachedInput + cachedTokens，避免丢弃未缓存输入或伪造 100% 命中率。
            if (rawInput > 0 && rawPaseoCached > 0)
            {
                return new AdapterSessionUsage
                {
                    SessionId = parsed.SessionId,
                    AdapterName = parsed.AdapterName,
                    Model = parsed.Model,
                    InputTokens = rawInput + rawPaseoCached,
                    OutputTokens = parsed.OutputTokens,
                    CachedTokens = rawPaseoCached,
                    EstimatedCostUsd = parsed.EstimatedCostUsd,
                    DurationMs = parsed.DurationMs,
                    Source = parsed.Source
                };
            }

            // 兼容 cachedInputTokens > rawInput 的非包含场景（避免把 rawInput 直接丢弃）。
            if (rawInput > 0 && rawCachedInput > rawInput)
            {
                return new AdapterSessionUsage
                {
                    SessionId = parsed.SessionId,
                    AdapterName = parsed.AdapterName,
                    Model = parsed.Model,
                    InputTokens = rawInput + rawCachedInput,
                    OutputTokens = parsed.OutputTokens,
                    CachedTokens = rawCachedInput,
                    EstimatedCostUsd = parsed.EstimatedCostUsd,
                    DurationMs = parsed.DurationMs,
                    Source = parsed.Source
                };
            }

            return parsed;
        }
        catch
        {
            return parsed;
        }
    }

    private static long TryReadNonNegativeInt64(JsonElement obj, params string[] names)
    {
        foreach (string name in names)
        {
            if (PaseoJsonHelper.TryGetPropertyIgnoreCase(obj, name, out JsonElement el) &&
                el.ValueKind == JsonValueKind.Number &&
                el.TryGetInt64(out long val) &&
                val > 0)
            {
                return val;
            }
        }

        return 0;
    }

    public static AdapterSessionUsage? TryParseUsageFromLogsJson(string sessionId, string? rawLogs)
    {
        if (string.IsNullOrWhiteSpace(rawLogs))
        {
            return null;
        }

        string trimmed = rawLogs.Trim();
        AdapterSessionUsage? parsedFromDoc = null;
        try
        {
            using JsonDocument doc = JsonDocument.Parse(trimmed);
            parsedFromDoc = ExtractUsageFromLogsElement(sessionId, doc.RootElement);
        }
        catch
        {
            // 兼容 JSONL 多行日志流。
        }

        if (HasMeaningfulUsage(parsedFromDoc))
        {
            return WithPaseoLogsSource(parsedFromDoc!);
        }

        if (trimmed.IndexOf('\n') >= 0)
        {
            AdapterUsageParser.CliUsageStreamAccumulator accumulator = new(AdapterConsts.ADAPTER_PASEO, sessionId);
            AdapterSessionUsage? fallbackCombined = null;
            string[] lines = trimmed.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries);
            foreach (string rawLine in lines)
            {
                string line = rawLine.Trim();
                if (line.Length < 2 || line[0] != '{' || line[^1] != '}')
                {
                    continue;
                }

                if (accumulator.TryProcessLine(line, out _, out _))
                {
                    continue;
                }

                try
                {
                    using JsonDocument lineDoc = JsonDocument.Parse(line);
                    AdapterSessionUsage? nested = ExtractUsageFromLogsElement(sessionId, lineDoc.RootElement);
                    if (HasMeaningfulUsage(nested))
                    {
                        fallbackCombined = AdapterUsageParser.CombineSessionUsage(sessionId, fallbackCombined, nested!);
                    }
                }
                catch
                {
                    // 忽略非 JSON 行。
                }
            }

            AdapterSessionUsage? streamed = accumulator.GetCurrentProcessUsage();
            if (HasMeaningfulUsage(streamed))
            {
                return WithPaseoLogsSource(streamed!);
            }

            if (HasMeaningfulUsage(fallbackCombined))
            {
                return WithPaseoLogsSource(fallbackCombined!);
            }
        }

        return null;
    }

    public static bool HasMeaningfulUsage(AdapterSessionUsage? usage)
    {
        return usage is not null &&
            (usage.InputTokens > 0 || usage.OutputTokens > 0 || usage.CachedTokens > 0 || usage.EstimatedCostUsd > 0m);
    }

    public static string? ExtractLastAssistantTextFromLogs(string rawLogs)
    {
        if (string.IsNullOrWhiteSpace(rawLogs))
        {
            return null;
        }

        string trimmed = rawLogs.Trim();
        try
        {
            using JsonDocument doc = JsonDocument.Parse(trimmed);
            string? fromDoc = ExtractLastAssistantTextFromElement(doc.RootElement);
            if (!string.IsNullOrWhiteSpace(fromDoc))
            {
                return fromDoc;
            }
        }
        catch
        {
            // 兼容 JSONL 多行事件流。
        }

        if (trimmed.IndexOf('\n') >= 0)
        {
            string[] lines = trimmed.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries);
            for (int i = lines.Length - 1; i >= 0; i--)
            {
                string line = lines[i].Trim();
                if (line.Length < 2 || line[0] != '{' || line[^1] != '}')
                {
                    continue;
                }

                try
                {
                    using JsonDocument lineDoc = JsonDocument.Parse(line);
                    string? found = ExtractLastAssistantTextFromElement(lineDoc.RootElement);
                    if (!string.IsNullOrWhiteSpace(found))
                    {
                        return found;
                    }
                }
                catch
                {
                    // 忽略非 JSON 行。
                }
            }
        }

        return null;
    }

    private static AdapterSessionUsage? ExtractUsageFromLogsElement(string sessionId, JsonElement element)
    {
        if (element.ValueKind == JsonValueKind.Array)
        {
            return ExtractUsageFromLogsArray(sessionId, element);
        }

        if (element.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        foreach (string listKey in new[] { "entries", "logs", "messages", "items", "events", "timeline" })
        {
            if (PaseoJsonHelper.TryGetPropertyIgnoreCase(element, listKey, out JsonElement listEl) && listEl.ValueKind == JsonValueKind.Array)
            {
                AdapterSessionUsage? fromList = ExtractUsageFromLogsArray(sessionId, listEl);
                if (HasMeaningfulUsage(fromList))
                {
                    return fromList;
                }
            }
        }

        AdapterSessionUsage? direct = AdapterUsageParser.TryParseFromJsonElement(
            sessionId,
            AdapterConsts.ADAPTER_PASEO,
            element,
            "paseo:logs");
        if (HasMeaningfulUsage(direct))
        {
            return direct;
        }

        foreach (string nestedKey in new[] { "payload", "data", "entry", "item", "message" })
        {
            if (PaseoJsonHelper.TryGetPropertyIgnoreCase(element, nestedKey, out JsonElement nestedEl) &&
                nestedEl.ValueKind is JsonValueKind.Object or JsonValueKind.Array)
            {
                AdapterSessionUsage? nestedUsage = ExtractUsageFromLogsElement(sessionId, nestedEl);
                if (HasMeaningfulUsage(nestedUsage))
                {
                    return nestedUsage;
                }
            }
        }

        return null;
    }

    private static AdapterSessionUsage? ExtractUsageFromLogsArray(string sessionId, JsonElement arrayEl)
    {
        AdapterSessionUsage? finalResultUsage = null;
        AdapterSessionUsage? accumulated = null;
        Dictionary<string, AdapterSessionUsage> byMessageId = new(StringComparer.Ordinal);
        string? lastModel = null;

        foreach (JsonElement item in arrayEl.EnumerateArray())
        {
            if (item.ValueKind != JsonValueKind.Object)
            {
                continue;
            }

            AdapterSessionUsage? itemUsage = AdapterUsageParser.TryParseFromJsonElement(
                sessionId,
                AdapterConsts.ADAPTER_PASEO,
                item,
                "paseo:logs");
            if (!HasMeaningfulUsage(itemUsage))
            {
                foreach (string nestedKey in new[] { "payload", "data", "entry", "item", "message" })
                {
                    if (PaseoJsonHelper.TryGetPropertyIgnoreCase(item, nestedKey, out JsonElement nestedEl) && nestedEl.ValueKind == JsonValueKind.Object)
                    {
                        itemUsage = AdapterUsageParser.TryParseFromJsonElement(
                            sessionId,
                            AdapterConsts.ADAPTER_PASEO,
                            nestedEl,
                            "paseo:logs");
                        if (HasMeaningfulUsage(itemUsage))
                        {
                            break;
                        }
                    }
                }
            }

            if (!HasMeaningfulUsage(itemUsage))
            {
                continue;
            }

            if (!string.IsNullOrWhiteSpace(itemUsage!.Model))
            {
                lastModel = itemUsage.Model;
            }

            string? entryType = TryGetString(item, "type") ?? TryGetString(item, "kind") ?? TryGetString(item, "event");
            if (string.Equals(entryType, "result", StringComparison.OrdinalIgnoreCase) ||
                string.Equals(entryType, "summary", StringComparison.OrdinalIgnoreCase))
            {
                finalResultUsage = itemUsage;
                continue;
            }

            string? msgId = null;
            if (PaseoJsonHelper.TryGetPropertyIgnoreCase(item, "message", out JsonElement msgEl) && msgEl.ValueKind == JsonValueKind.Object)
            {
                msgId = TryGetString(msgEl, "id");
            }
            msgId ??= TryGetString(item, "messageId");

            if (!string.IsNullOrWhiteSpace(msgId))
            {
                if (byMessageId.TryGetValue(msgId, out AdapterSessionUsage? existing))
                {
                    long mergedInput = Math.Max(existing.InputTokens, itemUsage.InputTokens);
                    long mergedCached = Math.Max(existing.CachedTokens, itemUsage.CachedTokens);
                    if (mergedCached > mergedInput)
                    {
                        mergedInput = mergedCached;
                    }

                    byMessageId[msgId] = new AdapterSessionUsage
                    {
                        SessionId = sessionId,
                        AdapterName = AdapterConsts.ADAPTER_PASEO,
                        Model = !string.IsNullOrWhiteSpace(itemUsage.Model) ? itemUsage.Model : existing.Model,
                        InputTokens = mergedInput,
                        OutputTokens = Math.Max(existing.OutputTokens, itemUsage.OutputTokens),
                        CachedTokens = mergedCached,
                        EstimatedCostUsd = Math.Max(existing.EstimatedCostUsd, itemUsage.EstimatedCostUsd),
                        DurationMs = Math.Max(existing.DurationMs, itemUsage.DurationMs),
                        Source = "paseo:logs"
                    };
                }
                else
                {
                    byMessageId[msgId] = itemUsage;
                }
            }
            else
            {
                accumulated = AdapterUsageParser.CombineSessionUsage(sessionId, accumulated, itemUsage);
            }
        }

        if (HasMeaningfulUsage(finalResultUsage))
        {
            return new AdapterSessionUsage
            {
                SessionId = sessionId,
                AdapterName = AdapterConsts.ADAPTER_PASEO,
                Model = !string.IsNullOrWhiteSpace(finalResultUsage!.Model) ? finalResultUsage.Model : (lastModel ?? string.Empty),
                InputTokens = finalResultUsage.InputTokens,
                OutputTokens = finalResultUsage.OutputTokens,
                CachedTokens = finalResultUsage.CachedTokens,
                EstimatedCostUsd = finalResultUsage.EstimatedCostUsd,
                DurationMs = finalResultUsage.DurationMs,
                Source = "paseo:logs"
            };
        }

        AdapterSessionUsage? total = accumulated;
        foreach (AdapterSessionUsage msgUsage in byMessageId.Values)
        {
            total = AdapterUsageParser.CombineSessionUsage(sessionId, total, msgUsage);
        }

        return HasMeaningfulUsage(total) ? WithPaseoLogsSource(total!) : null;
    }

    private static AdapterSessionUsage WithPaseoLogsSource(AdapterSessionUsage usage)
    {
        return new AdapterSessionUsage
        {
            SessionId = usage.SessionId,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            Model = usage.Model,
            InputTokens = usage.InputTokens,
            OutputTokens = usage.OutputTokens,
            CachedTokens = usage.CachedTokens,
            EstimatedCostUsd = usage.EstimatedCostUsd,
            DurationMs = usage.DurationMs,
            Source = "paseo:logs"
        };
    }

    private static string? ExtractLastAssistantTextFromElement(JsonElement element)
    {
        if (element.ValueKind == JsonValueKind.Array)
        {
            for (int i = element.GetArrayLength() - 1; i >= 0; i--)
            {
                string? found = ExtractLastAssistantTextFromElement(element[i]);
                if (!string.IsNullOrWhiteSpace(found))
                {
                    return found;
                }
            }

            return null;
        }

        if (element.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        foreach (string listKey in new[] { "entries", "logs", "messages", "items", "events", "timeline" })
        {
            if (PaseoJsonHelper.TryGetPropertyIgnoreCase(element, listKey, out JsonElement listEl) && listEl.ValueKind == JsonValueKind.Array)
            {
                string? found = ExtractLastAssistantTextFromElement(listEl);
                if (!string.IsNullOrWhiteSpace(found))
                {
                    return found;
                }
            }
        }

        if (IsAssistantLogEntry(element))
        {
            string? direct = ExtractMessageTextPayload(element);
            if (!string.IsNullOrWhiteSpace(direct))
            {
                return direct;
            }
        }

        foreach (string nestedKey in new[] { "message", "item", "payload", "data", "entry" })
        {
            if (PaseoJsonHelper.TryGetPropertyIgnoreCase(element, nestedKey, out JsonElement nestedEl) && nestedEl.ValueKind is JsonValueKind.Object or JsonValueKind.Array)
            {
                string? nestedText = ExtractLastAssistantTextFromElement(nestedEl);
                if (!string.IsNullOrWhiteSpace(nestedText))
                {
                    return nestedText;
                }
            }
        }

        return null;
    }

    private static bool IsAssistantLogEntry(JsonElement obj)
    {
        string? role = TryGetString(obj, "role") ?? TryGetString(obj, "sender") ?? TryGetString(obj, "author");
        if (!string.IsNullOrWhiteSpace(role) &&
            role.Trim().Equals("assistant", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        string? type = TryGetString(obj, "type") ?? TryGetString(obj, "kind") ?? TryGetString(obj, "event");
        if (!string.IsNullOrWhiteSpace(type))
        {
            string normalized = type.Trim().ToLowerInvariant();
            if (normalized is "assistant" or "assistant_message" or "agent_message" or "assistant.message" or "message.assistant")
            {
                return true;
            }
        }

        return false;
    }

    private static string? ExtractMessageTextPayload(JsonElement obj)
    {
        string? directText = TryGetString(obj, "text");
        if (!string.IsNullOrWhiteSpace(directText))
        {
            return directText.Trim();
        }

        if (PaseoJsonHelper.TryGetPropertyIgnoreCase(obj, "content", out JsonElement contentEl))
        {
            string? fromContent = ExtractTextFromContentElement(contentEl);
            if (!string.IsNullOrWhiteSpace(fromContent))
            {
                return fromContent;
            }
        }

        if (PaseoJsonHelper.TryGetPropertyIgnoreCase(obj, "parts", out JsonElement partsEl))
        {
            string? fromParts = ExtractTextFromContentElement(partsEl);
            if (!string.IsNullOrWhiteSpace(fromParts))
            {
                return fromParts;
            }
        }

        string? directMessage = TryGetString(obj, "message");
        if (!string.IsNullOrWhiteSpace(directMessage))
        {
            return directMessage.Trim();
        }

        return null;
    }

    private static string? ExtractTextFromContentElement(JsonElement el)
    {
        if (el.ValueKind == JsonValueKind.String)
        {
            string? s = el.GetString();
            return string.IsNullOrWhiteSpace(s) ? null : s.Trim();
        }

        if (el.ValueKind == JsonValueKind.Array)
        {
            List<string> chunks = [];
            foreach (JsonElement item in el.EnumerateArray())
            {
                if (item.ValueKind == JsonValueKind.String)
                {
                    string? s = item.GetString();
                    if (!string.IsNullOrWhiteSpace(s))
                    {
                        chunks.Add(s.Trim());
                    }
                }
                else if (item.ValueKind == JsonValueKind.Object)
                {
                    string? chunk = TryGetString(item, "text") ?? TryGetString(item, "content");
                    if (!string.IsNullOrWhiteSpace(chunk))
                    {
                        chunks.Add(chunk.Trim());
                    }
                }
            }

            return chunks.Count > 0 ? string.Join("\n", chunks) : null;
        }

        if (el.ValueKind == JsonValueKind.Object)
        {
            return (TryGetString(el, "text") ?? TryGetString(el, "content"))?.Trim();
        }

        return null;
    }

    private static string? TryGetString(JsonElement element, string propertyName) =>
        PaseoJsonHelper.TryGetStringIgnoreCase(element, propertyName);
}
