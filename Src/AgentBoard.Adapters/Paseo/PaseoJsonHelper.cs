using System.Text.Json;

namespace AgentBoard.Adapters.Paseo;

/// <summary>
/// Paseo CLI JSON 大小写无关读取辅助（兼容 <c>paseo ls --json</c> camelCase 与 <c>paseo inspect --json</c> PascalCase 输出）。
/// </summary>
internal static class PaseoJsonHelper
{
    public static bool TryGetPropertyIgnoreCase(JsonElement element, string propertyName, out JsonElement value)
    {
        if (element.ValueKind != JsonValueKind.Object)
        {
            value = default;
            return false;
        }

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

    public static string? TryGetStringIgnoreCase(JsonElement element, string propertyName)
    {
        return TryGetPropertyIgnoreCase(element, propertyName, out JsonElement value) &&
               value.ValueKind == JsonValueKind.String
            ? value.GetString()
            : null;
    }

    public static bool TryGetBoolIgnoreCase(JsonElement element, string propertyName, out bool value)
    {
        if (TryGetPropertyIgnoreCase(element, propertyName, out JsonElement prop))
        {
            if (prop.ValueKind == JsonValueKind.True)
            {
                value = true;
                return true;
            }

            if (prop.ValueKind == JsonValueKind.False)
            {
                value = false;
                return true;
            }
        }

        value = false;
        return false;
    }
}
