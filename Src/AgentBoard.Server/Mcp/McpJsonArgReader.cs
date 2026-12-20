using System.Text.Json;

namespace AgentBoard.Server.Mcp;

internal static class McpJsonArgReader
{
    public static string? GetString(JsonElement element, string propertyName)
    {
        if (element.ValueKind != JsonValueKind.Object || !element.TryGetProperty(propertyName, out JsonElement prop))
        {
            return null;
        }
        return prop.ValueKind == JsonValueKind.String ? prop.GetString() : null;
    }

    public static string RequireString(JsonElement element, string propertyName)
    {
        string? value = GetString(element, propertyName);
        if (string.IsNullOrWhiteSpace(value))
        {
            throw new ArgumentException($"缺少必填字符串参数：{propertyName}");
        }
        return value;
    }

    public static long RequireLong(JsonElement element, string propertyName)
    {
        return RequireLong(element, propertyName, fallbackValue: null);
    }

    public static long RequireLong(JsonElement element, string propertyName, long? fallbackValue)
    {
        long? value = GetLong(element, propertyName);
        if (value.HasValue)
        {
            return value.Value;
        }

        if (fallbackValue.HasValue && fallbackValue.Value > 0)
        {
            return fallbackValue.Value;
        }

        throw new ArgumentException($"缺少必填整数参数：{propertyName}（当前会话未自动绑定工单，请显式传入 {propertyName}）。");
    }

    public static long? GetLong(JsonElement element, string propertyName)
    {
        if (element.ValueKind == JsonValueKind.Object &&
            element.TryGetProperty(propertyName, out JsonElement prop) &&
            prop.ValueKind == JsonValueKind.Number &&
            prop.TryGetInt64(out long value))
        {
            return value;
        }
        return null;
    }

    public static int? GetInt(JsonElement element, string propertyName)
    {
        if (element.ValueKind == JsonValueKind.Object &&
            element.TryGetProperty(propertyName, out JsonElement prop) &&
            prop.ValueKind == JsonValueKind.Number &&
            prop.TryGetInt32(out int value))
        {
            return value;
        }
        return null;
    }

    public static bool? GetBool(JsonElement element, string propertyName)
    {
        if (element.ValueKind == JsonValueKind.Object &&
            element.TryGetProperty(propertyName, out JsonElement prop) &&
            prop.ValueKind is JsonValueKind.True or JsonValueKind.False)
        {
            return prop.GetBoolean();
        }
        return null;
    }

    public static DateTimeOffset? GetDateTimeOffset(JsonElement element, string propertyName)
    {
        string? raw = GetString(element, propertyName);
        return !string.IsNullOrWhiteSpace(raw) && DateTimeOffset.TryParse(raw, out DateTimeOffset parsed)
            ? parsed
            : null;
    }

    public static bool HasProperty(JsonElement element, string propertyName)
    {
        return element.ValueKind == JsonValueKind.Object && element.TryGetProperty(propertyName, out _);
    }

    public static List<long> GetLongList(JsonElement element, string propertyName)
    {
        List<long> list = [];
        if (element.ValueKind == JsonValueKind.Object &&
            element.TryGetProperty(propertyName, out JsonElement prop) &&
            prop.ValueKind == JsonValueKind.Array)
        {
            foreach (JsonElement item in prop.EnumerateArray())
            {
                if (item.ValueKind == JsonValueKind.Number && item.TryGetInt64(out long id))
                {
                    list.Add(id);
                }
            }
        }
        return list;
    }

    public static List<string> GetStringList(JsonElement element, string propertyName)
    {
        List<string> list = [];
        if (element.ValueKind == JsonValueKind.Object &&
            element.TryGetProperty(propertyName, out JsonElement prop) &&
            prop.ValueKind == JsonValueKind.Array)
        {
            foreach (JsonElement item in prop.EnumerateArray())
            {
                if (item.ValueKind == JsonValueKind.String)
                {
                    string? text = item.GetString();
                    if (!string.IsNullOrWhiteSpace(text))
                    {
                        list.Add(text);
                    }
                }
            }
        }
        return list;
    }

    public static Dictionary<string, string>? GetStringDictionary(JsonElement element, string propertyName)
    {
        if (element.ValueKind != JsonValueKind.Object
            || !element.TryGetProperty(propertyName, out JsonElement prop)
            || prop.ValueKind == JsonValueKind.Null)
        {
            return null;
        }

        if (prop.ValueKind != JsonValueKind.Object)
        {
            throw new ArgumentException($"参数 {propertyName} 必须是键值对象（object）。");
        }

        Dictionary<string, string> dict = new(StringComparer.Ordinal);
        foreach (JsonProperty entry in prop.EnumerateObject())
        {
            string key = entry.Name.Trim();
            if (string.IsNullOrEmpty(key))
            {
                continue;
            }

            dict[key] = entry.Value.ValueKind switch
            {
                JsonValueKind.String => entry.Value.GetString() ?? string.Empty,
                JsonValueKind.Null => string.Empty,
                JsonValueKind.True => "true",
                JsonValueKind.False => "false",
                JsonValueKind.Number => entry.Value.GetRawText(),
                _ => entry.Value.GetRawText()
            };
        }

        return dict;
    }

    public static TEnum ParseEnum<TEnum>(string? raw, TEnum fallback) where TEnum : struct, Enum
    {
        if (!string.IsNullOrWhiteSpace(raw) && TryParseNormalizedEnum(raw, out TEnum parsed))
        {
            return parsed;
        }
        return fallback;
    }

    public static TEnum? ParseOptionalEnum<TEnum>(string? raw, string fieldName) where TEnum : struct, Enum
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        if (TryParseNormalizedEnum(raw, out TEnum parsed))
        {
            return parsed;
        }

        throw new ArgumentException($"无效的 {fieldName} 值：{raw}");
    }

    private static bool TryParseNormalizedEnum<TEnum>(string raw, out TEnum parsed) where TEnum : struct, Enum
    {
        string trimmed = raw.Trim();
        if (Enum.TryParse(trimmed, ignoreCase: true, out parsed))
        {
            return true;
        }

        string compact = trimmed.Replace("_", string.Empty, StringComparison.Ordinal)
            .Replace("-", string.Empty, StringComparison.Ordinal);
        return Enum.TryParse(compact, ignoreCase: true, out parsed);
    }
}
