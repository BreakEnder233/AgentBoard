namespace AgentBoard.Core.Enums;

/// <summary>
/// 仓外工作流草稿（Brick / CheckPresetProposal）提交时的默认审批策略（支持仓库级配置）。
/// </summary>
public enum Enum_WorkflowDraftApprovalPolicy
{
    /// <summary>
    /// 默认自动批准并晋升落盘（Brick 自动晋升至 repo:bricks/&lt;id&gt;，CheckPresetProposal 自动写入主仓 .agentboard.json checkPresets）；
    /// 静态安全门禁（禁止 verify(mode: command)、禁止模板插值注入等）依然强制生效。
    /// </summary>
    AutoPromote = 0,

    /// <summary>
    /// 提交时自动放行试用（TrialApproved，可供 draftRef 试用），但需人工确认后再晋升落盘至仓库配置/积木库。
    /// </summary>
    AutoApproveTrial = 1,

    /// <summary>
    /// 严格人工审批（Pending，必须经独立人工 UI 或审批动作放行试用/晋升）。
    /// </summary>
    RequireManualApproval = 2
}
