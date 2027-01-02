using System.Text.Json.Serialization;

namespace AgentBoard.Core.Models;

/// <summary>
/// 工单关联会话的元数据记录，用于多步骤跨运行环境/模型场景下精准解析每个会话所属适配器与模型。
/// </summary>
public sealed record TaskSessionRecord(
    string SessionId,
    string AdapterName,
    string Model,
    string? StepId = null,
    DateTimeOffset CreatedAtUtc = default,
    string? Purpose = null,
    bool IsReadOnly = false,
    [property: JsonIgnore] string? OrchestratorTokenHash = null);
