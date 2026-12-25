using System.Security.Cryptography;
using System.Text;
using System.Text.Encodings.Web;
using System.Text.Json;

namespace AgentBoard.Core.Services;

/// <summary>
/// 规范化 JSON 摘要计算器：递归按对象键名（Ordinal）排序序列化后计算 UTF-8 SHA-256（小写 64 位十六进制），
/// 用于幂等执行键（--key）的同键异参冲突检测。
/// </summary>
public static class CanonicalJsonHasher
{
    private static readonly JsonWriterOptions WriterOptions = new()
    {
        Indented = false,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping
    };

    public static string ComputeCanonicalSha256(JsonElement? element)
    {
        string canonical = SerializeCanonical(element);
        return ComputeUtf8Sha256(canonical);
    }

    public static string ComputeCanonicalSha256(string? rawJson)
    {
        if (string.IsNullOrWhiteSpace(rawJson))
        {
            return ComputeUtf8Sha256("null");
        }

        using JsonDocument doc = JsonDocument.Parse(rawJson);
        return ComputeCanonicalSha256(doc.RootElement);
    }

    public static string SerializeCanonical(JsonElement? element)
    {
        using MemoryStream ms = new();
        using (Utf8JsonWriter writer = new(ms, WriterOptions))
        {
            if (!element.HasValue || element.Value.ValueKind == JsonValueKind.Undefined)
            {
                writer.WriteNullValue();
            }
            else
            {
                WriteCanonicalElement(writer, element.Value);
            }
        }

        return Encoding.UTF8.GetString(ms.ToArray());
    }

    private static void WriteCanonicalElement(Utf8JsonWriter writer, JsonElement element)
    {
        switch (element.ValueKind)
        {
            case JsonValueKind.Object:
            {
                List<JsonProperty> props = [];
                foreach (JsonProperty prop in element.EnumerateObject())
                {
                    props.Add(prop);
                }

                props.Sort((a, b) => string.CompareOrdinal(a.Name, b.Name));
                writer.WriteStartObject();
                foreach (JsonProperty prop in props)
                {
                    writer.WritePropertyName(prop.Name);
                    WriteCanonicalElement(writer, prop.Value);
                }
                writer.WriteEndObject();
                break;
            }

            case JsonValueKind.Array:
            {
                writer.WriteStartArray();
                foreach (JsonElement item in element.EnumerateArray())
                {
                    WriteCanonicalElement(writer, item);
                }
                writer.WriteEndArray();
                break;
            }

            case JsonValueKind.String:
                writer.WriteStringValue(element.GetString());
                break;

            case JsonValueKind.Number:
                if (element.TryGetInt64(out long lval))
                {
                    writer.WriteNumberValue(lval);
                }
                else if (element.TryGetDecimal(out decimal dval))
                {
                    writer.WriteNumberValue(dval);
                }
                else if (element.TryGetDouble(out double fval))
                {
                    writer.WriteNumberValue(fval);
                }
                else
                {
                    writer.WriteRawValue(element.GetRawText());
                }
                break;

            case JsonValueKind.True:
                writer.WriteBooleanValue(true);
                break;

            case JsonValueKind.False:
                writer.WriteBooleanValue(false);
                break;

            case JsonValueKind.Null:
            case JsonValueKind.Undefined:
            default:
                writer.WriteNullValue();
                break;
        }
    }

    private static string ComputeUtf8Sha256(string text)
    {
        byte[] bytes = Encoding.UTF8.GetBytes(text);
        Span<byte> hash = stackalloc byte[32];
        SHA256.HashData(bytes, hash);
        return Convert.ToHexString(hash).ToLowerInvariant();
    }
}
