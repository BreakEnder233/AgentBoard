using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Core.Models;

namespace AgentBoard.Server.Endpoints.Requests;

public sealed class CreateTaskBatchApiRequest
{
    public static readonly HashSet<string> AllowedTopLevelKeys = new(StringComparer.OrdinalIgnoreCase)
    {
        "tasks",
        "parentTaskId",
        "repo",
        "repoId",
        "idempotencyKey",
        "key",
        "brief",
        "ifRevision",
        "expectedRevision",
        "creatorSessionId",
        "creatorAdapterName"
    };

    public List<BatchTaskSpec> Tasks { get; set; } = [];
    public long? ParentTaskId { get; set; }
    public string? CreatorSessionId { get; set; }
    public string? CreatorAdapterName { get; set; }

    [JsonExtensionData]
    public Dictionary<string, JsonElement>? UnknownFields { get; set; }

    /// <summary>
    /// 返回不在大小写不敏感顶层白名单内的未声明字段名列表（供调用层返回 400 INVALID_ARGUMENTS）。
    /// </summary>
    public IReadOnlyList<string> GetDisallowedUnknownFieldNames()
    {
        if (UnknownFields is null || UnknownFields.Count == 0)
        {
            return [];
        }

        List<string> disallowed = [];
        foreach (string key in UnknownFields.Keys)
        {
            if (!AllowedTopLevelKeys.Contains(key))
            {
                disallowed.Add(key);
            }
        }

        disallowed.Sort(StringComparer.OrdinalIgnoreCase);
        return disallowed;
    }

    /// <summary>
    /// 校验顶层未知字段；命中白名单外字段时抛出带明确误写字段诊断信息的 <see cref="ArgumentException"/>。
    /// </summary>
    public void ValidateTopLevelFields()
    {
        IReadOnlyList<string> disallowed = GetDisallowedUnknownFieldNames();
        if (disallowed.Count > 0)
        {
            throw new ArgumentException(
                $"create-batch 顶层包含未识别字段：{string.Join(", ", disallowed)}。允许的顶层字段仅限：{string.Join(", ", AllowedTopLevelKeys.OrderBy(k => k, StringComparer.OrdinalIgnoreCase))}。",
                nameof(UnknownFields));
        }
    }
}
