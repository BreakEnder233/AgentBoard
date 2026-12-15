using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

/// <summary>
/// 解析本地前置检查命令标准输出中的标准化 JSON 协议对象（支持跳过前置或尾随的非 JSON 日志行）。
/// </summary>
public static class ScheduledPrecheckReportParser
{
    public static bool TryParse(
        string? standardOutput,
        out ScheduledPrecheckReport? report,
        out string? errorMessage)
    {
        report = null;
        errorMessage = null;

        if (string.IsNullOrWhiteSpace(standardOutput))
        {
            errorMessage = "标准输出为空，未输出协议 JSON。";
            return false;
        }

        string normalized = standardOutput.TrimStart('\uFEFF');
        if (TryParseDocument(normalized.Trim(), out report, out string? directError, out bool directMatchedProtocol))
        {
            return true;
        }

        if (directMatchedProtocol)
        {
            errorMessage = directError;
            return false;
        }

        foreach (int startIndex in EnumerateBraceStartIndices(normalized))
        {
            string? slice = ExtractBalancedJsonObject(normalized, startIndex);
            if (slice is null)
            {
                continue;
            }

            if (TryParseDocument(slice, out report, out string? candidateError, out bool matchedProtocol))
            {
                return true;
            }

            if (matchedProtocol)
            {
                errorMessage = candidateError;
                return false;
            }
        }

        errorMessage = "标准输出中未找到包含布尔字段 hasIssues 的合法协议 JSON 对象。";
        return false;
    }

    private static bool TryParseDocument(
        string jsonText,
        out ScheduledPrecheckReport? report,
        out string? errorMessage,
        out bool matchedProtocolObject)
    {
        report = null;
        errorMessage = null;
        matchedProtocolObject = false;

        JsonDocument doc;
        try
        {
            doc = JsonDocument.Parse(jsonText);
        }
        catch (JsonException)
        {
            return false;
        }

        using (doc)
        {
            JsonElement root = doc.RootElement;
            if (root.ValueKind != JsonValueKind.Object)
            {
                return false;
            }

            if (!TryGetPropertyIgnoreCase(root, "hasIssues", out JsonElement hasIssuesEl) ||
                hasIssuesEl.ValueKind is not (JsonValueKind.True or JsonValueKind.False))
            {
                return false;
            }

            matchedProtocolObject = true;
            bool hasIssues = hasIssuesEl.GetBoolean();

            if (!TryReadOptionalString(root, "summary", out string? summary, out errorMessage))
            {
                return false;
            }

            List<ScheduledPrecheckTaskDraft> drafts = [];
            if (TryGetPropertyIgnoreCase(root, "tasks", out JsonElement tasksEl) &&
                tasksEl.ValueKind != JsonValueKind.Null)
            {
                if (tasksEl.ValueKind != JsonValueKind.Array)
                {
                    errorMessage = "协议字段 tasks 必须是 JSON 数组。";
                    return false;
                }

                int index = 0;
                foreach (JsonElement item in tasksEl.EnumerateArray())
                {
                    if (!TryParseTaskDraft(item, index, out ScheduledPrecheckTaskDraft? draft, out errorMessage))
                    {
                        return false;
                    }
                    drafts.Add(draft!);
                    index++;
                }
            }

            report = new ScheduledPrecheckReport
            {
                HasIssues = hasIssues,
                Summary = summary,
                Tasks = drafts
            };
            return true;
        }
    }

    private static bool TryParseTaskDraft(
        JsonElement item,
        int index,
        out ScheduledPrecheckTaskDraft? draft,
        out string? errorMessage)
    {
        draft = null;
        errorMessage = null;

        if (item.ValueKind != JsonValueKind.Object)
        {
            errorMessage = $"协议字段 tasks[{index}] 必须是 JSON 对象。";
            return false;
        }

        if (!TryReadOptionalString(item, "issueKey", out string? issueKey, out errorMessage) ||
            !TryReadOptionalString(item, "title", out string? title, out errorMessage) ||
            !TryReadOptionalString(item, "description", out string? description, out errorMessage) ||
            !TryReadOptionalString(item, "model", out string? model, out errorMessage) ||
            !TryReadOptionalString(item, "verifyPreset", out string? verifyPreset, out errorMessage) ||
            !TryReadOptionalString(item, "adapterName", out string? adapterName, out errorMessage) ||
            !TryReadOptionalString(item, "workflowId", out string? workflowId, out errorMessage))
        {
            return false;
        }

        if (!TryReadOptionalExecutionMode(item, index, out Enum_ExecutionMode? executionMode, out errorMessage) ||
            !TryReadOptionalInt(item, "priority", index, out int? priority, out errorMessage) ||
            !TryReadOptionalBool(item, "autoMerge", index, out bool? autoMerge, out errorMessage) ||
            !TryReadOptionalBool(item, "publishImmediately", index, out bool? publishImmediately, out errorMessage) ||
            !TryReadOptionalTagIds(item, index, out List<long>? tagIds, out errorMessage) ||
            !TryReadOptionalStringDictionary(item, "workflowInputs", index, out Dictionary<string, string>? workflowInputs, out errorMessage))
        {
            return false;
        }

        if (issueKey is not null && issueKey.Length > BoardCoreConsts.MAX_SCHEDULED_ISSUE_KEY_LENGTH)
        {
            issueKey = issueKey[..BoardCoreConsts.MAX_SCHEDULED_ISSUE_KEY_LENGTH];
        }

        draft = new ScheduledPrecheckTaskDraft
        {
            IssueKey = issueKey,
            Title = title,
            Description = description,
            Model = model,
            ExecutionMode = executionMode,
            WorkflowId = workflowId,
            WorkflowInputs = workflowInputs,
            Priority = priority,
            VerifyPreset = verifyPreset,
            AutoMerge = autoMerge,
            AdapterName = adapterName,
            PublishImmediately = publishImmediately,
            TagIds = tagIds
        };
        return true;
    }

    private static bool TryReadOptionalStringDictionary(
        JsonElement obj,
        string propertyName,
        int index,
        out Dictionary<string, string>? value,
        out string? errorMessage)
    {
        value = null;
        errorMessage = null;
        if (!obj.TryGetProperty(propertyName, out JsonElement prop) || prop.ValueKind == JsonValueKind.Null)
        {
            return true;
        }

        if (prop.ValueKind != JsonValueKind.Object)
        {
            errorMessage = $"协议字段 tasks[{index}].{propertyName} 必须是 JSON 对象。";
            return false;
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

        value = dict.Count > 0 ? dict : null;
        return true;
    }

    private static bool TryReadOptionalString(
        JsonElement obj,
        string propertyName,
        out string? value,
        out string? errorMessage)
    {
        value = null;
        errorMessage = null;

        if (!TryGetPropertyIgnoreCase(obj, propertyName, out JsonElement prop) || prop.ValueKind == JsonValueKind.Null)
        {
            return true;
        }

        if (prop.ValueKind != JsonValueKind.String)
        {
            errorMessage = $"协议字段 {propertyName} 必须是字符串。";
            return false;
        }

        string? raw = prop.GetString()?.Trim();
        value = string.IsNullOrWhiteSpace(raw) ? null : raw;
        return true;
    }

    private static bool TryReadOptionalInt(
        JsonElement obj,
        string propertyName,
        int index,
        out int? value,
        out string? errorMessage)
    {
        value = null;
        errorMessage = null;

        if (!TryGetPropertyIgnoreCase(obj, propertyName, out JsonElement prop) || prop.ValueKind == JsonValueKind.Null)
        {
            return true;
        }

        if (prop.ValueKind != JsonValueKind.Number || !prop.TryGetInt32(out int parsed))
        {
            errorMessage = $"协议字段 tasks[{index}].{propertyName} 必须是整数。";
            return false;
        }

        value = parsed;
        return true;
    }

    private static bool TryReadOptionalBool(
        JsonElement obj,
        string propertyName,
        int index,
        out bool? value,
        out string? errorMessage)
    {
        value = null;
        errorMessage = null;

        if (!TryGetPropertyIgnoreCase(obj, propertyName, out JsonElement prop) || prop.ValueKind == JsonValueKind.Null)
        {
            return true;
        }

        if (prop.ValueKind is not (JsonValueKind.True or JsonValueKind.False))
        {
            errorMessage = $"协议字段 tasks[{index}].{propertyName} 必须是布尔值。";
            return false;
        }

        value = prop.GetBoolean();
        return true;
    }

    private static bool TryReadOptionalExecutionMode(
        JsonElement obj,
        int index,
        out Enum_ExecutionMode? value,
        out string? errorMessage)
    {
        value = null;
        errorMessage = null;

        if (!TryGetPropertyIgnoreCase(obj, "executionMode", out JsonElement prop) || prop.ValueKind == JsonValueKind.Null)
        {
            return true;
        }

        if (prop.ValueKind == JsonValueKind.String)
        {
            string? raw = prop.GetString()?.Trim();
            if (string.IsNullOrWhiteSpace(raw))
            {
                return true;
            }

            if (Enum.TryParse(raw, ignoreCase: true, out Enum_ExecutionMode parsed) && Enum.IsDefined(parsed))
            {
                value = parsed;
                return true;
            }

            errorMessage = $"协议字段 tasks[{index}].executionMode 值无效：{raw}";
            return false;
        }

        if (prop.ValueKind == JsonValueKind.Number && prop.TryGetInt32(out int numVal))
        {
            Enum_ExecutionMode enumVal = (Enum_ExecutionMode)numVal;
            if (Enum.IsDefined(enumVal))
            {
                value = enumVal;
                return true;
            }
        }

        errorMessage = $"协议字段 tasks[{index}].executionMode 类型或值无效。";
        return false;
    }

    private static bool TryReadOptionalTagIds(
        JsonElement obj,
        int index,
        out List<long>? tagIds,
        out string? errorMessage)
    {
        tagIds = null;
        errorMessage = null;

        if (!TryGetPropertyIgnoreCase(obj, "tagIds", out JsonElement prop) || prop.ValueKind == JsonValueKind.Null)
        {
            return true;
        }

        if (prop.ValueKind != JsonValueKind.Array)
        {
            errorMessage = $"协议字段 tasks[{index}].tagIds 必须是整数数组。";
            return false;
        }

        List<long> list = [];
        foreach (JsonElement elem in prop.EnumerateArray())
        {
            if (elem.ValueKind != JsonValueKind.Number || !elem.TryGetInt64(out long id))
            {
                errorMessage = $"协议字段 tasks[{index}].tagIds 包含非整数元素。";
                return false;
            }
            list.Add(id);
        }

        tagIds = list;
        return true;
    }

    private static bool TryGetPropertyIgnoreCase(JsonElement obj, string propertyName, out JsonElement value)
    {
        if (obj.TryGetProperty(propertyName, out value))
        {
            return true;
        }

        foreach (JsonProperty prop in obj.EnumerateObject())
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

    private static IEnumerable<int> EnumerateBraceStartIndices(string text)
    {
        List<int> lineStartIndices = [];
        List<int> inlineIndices = [];

        bool atLineStart = true;
        for (int i = 0; i < text.Length; i++)
        {
            char ch = text[i];
            if (ch == '\n' || ch == '\r')
            {
                atLineStart = true;
                continue;
            }

            if (atLineStart && (ch == ' ' || ch == '\t'))
            {
                continue;
            }

            if (ch == '{')
            {
                if (atLineStart)
                {
                    lineStartIndices.Add(i);
                }
                else
                {
                    inlineIndices.Add(i);
                }
            }

            atLineStart = false;
        }

        foreach (int idx in lineStartIndices)
        {
            yield return idx;
        }

        foreach (int idx in inlineIndices)
        {
            yield return idx;
        }
    }

    private static string? ExtractBalancedJsonObject(string text, int startIndex)
    {
        int depth = 0;
        bool inString = false;
        bool escaped = false;

        for (int i = startIndex; i < text.Length; i++)
        {
            char ch = text[i];
            if (inString)
            {
                if (escaped)
                {
                    escaped = false;
                }
                else if (ch == '\\')
                {
                    escaped = true;
                }
                else if (ch == '"')
                {
                    inString = false;
                }
                continue;
            }

            if (ch == '"')
            {
                inString = true;
            }
            else if (ch == '{')
            {
                depth++;
            }
            else if (ch == '}')
            {
                depth--;
                if (depth == 0)
                {
                    return text[startIndex..(i + 1)];
                }
            }
        }

        return null;
    }
}
