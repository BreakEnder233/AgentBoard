using System.Text.Json;
using System.Text.Json.Serialization;

namespace AgentBoard.Core.Constants;

/// <summary>
/// 共享紧凑 JSON 序列化选项，确保进度摘要字节预算与 MCP/HTTP 线缆输出完全一致。
/// </summary>
public static class BoardJsonOptions
{
    public static readonly JsonSerializerOptions McpCompact = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        WriteIndented = false,
        Converters = { new JsonStringEnumConverter() }
    };
}
