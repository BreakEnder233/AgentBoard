namespace AgentBoard.Core.Enums;

/// <summary>
/// 两级只读会话沙箱语义：
/// - <see cref="None"/>：正常可写开发模式；
/// - <see cref="StrictNoNetwork"/>：严格只读且禁止联网（用于独立 Diff 审查、父单独立审计、FastScopeArbiter 等纯读+输出 JSON 场景）；
/// - <see cref="InteractiveCli"/>：交互式只读规划/工作流只读步骤（严禁改源码，但允许调用 agentboard CLI 联网回传结果，配合服务端 6-VCS 工作区树指纹零篡改强校验）。
/// </summary>
public enum Enum_ReadOnlyModeKind
{
    None = 0,
    StrictNoNetwork = 1,
    InteractiveCli = 2
}
