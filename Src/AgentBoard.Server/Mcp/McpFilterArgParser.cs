using System.Text.Json;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Server.Mcp;

/// <summary>
/// 共享 MCP 任务过滤参数解析器，统一 MultiRepoMcpDispatcher 与 BoardMcpToolDispatcher 的过滤条件解析语义。
/// </summary>
internal static class McpFilterArgParser
{
    public static TaskFilterQuery? ParseOrNull(JsonElement args)
    {
        if (args.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        TaskFilterQuery filter = new()
        {
            ActiveOnly = McpJsonArgReader.GetBool(args, "activeOnly") ?? false,
            FromUtc = McpJsonArgReader.GetDateTimeOffset(args, "fromUtc"),
            ToUtc = McpJsonArgReader.GetDateTimeOffset(args, "toUtc"),
            FilterTerminalOnly = McpJsonArgReader.GetBool(args, "filterTerminalOnly") ?? true,
            SearchText = McpJsonArgReader.GetString(args, "search"),
            IncludeChildTags = McpJsonArgReader.GetBool(args, "includeChildTags") ?? true,
            ParentTaskId = McpJsonArgReader.GetLong(args, "parentTaskId"),
            IncludeArchived = McpJsonArgReader.GetBool(args, "includeArchived") ?? false,
            ArchivedOnly = McpJsonArgReader.GetBool(args, "archivedOnly") ?? false,
            Limit = McpJsonArgReader.GetInt(args, "limit"),
            Offset = McpJsonArgReader.GetInt(args, "offset")
        };

        string? rawStatus = McpJsonArgReader.GetString(args, "status");
        if (!string.IsNullOrWhiteSpace(rawStatus) &&
            Enum.TryParse(rawStatus, ignoreCase: true, out Enum_TaskStatus parsedStatus))
        {
            filter.Status = parsedStatus;
        }

        List<long> tagIds = McpJsonArgReader.GetLongList(args, "tagIds");
        if (tagIds.Count > 0)
        {
            filter.TagIds = tagIds;
        }

        return filter;
    }

    public static TaskFilterQuery ParseOrDefault(JsonElement args) =>
        ParseOrNull(args) ?? new TaskFilterQuery();
}
