using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// 统一候选预处理阶段的范围与获批黑名单豁免门禁评估（Git / SVN / Directory 一致生效）。
/// </summary>
internal static class VcsPrepareCandidateScopeValidator
{
    public static void ThrowIfBlocked(
        TaskItem task,
        IEnumerable<string> changedPaths,
        IReadOnlyList<string>? allowedScopes,
        IReadOnlyList<string>? excludedScopes,
        IReadOnlyList<string>? approvedExcludedExemptions,
        BoardProjectConfig config,
        string actionDescription)
    {
        IReadOnlyList<string> effectiveAllowed = allowedScopes ?? task.AllowedScopes;
        IReadOnlyList<string> effectiveExcluded = excludedScopes ?? task.ExcludedScopes;
        ScopeEvaluationResult eval = ScopePathMatcher.Evaluate(
            changedPaths,
            effectiveAllowed,
            effectiveExcluded,
            config.ScopeExemptPatterns,
            config.ScopeEnforcement,
            approvedExcludedExemptions);
        if (!eval.ShouldBlock)
        {
            return;
        }

        StringBuilder msg = new();
        msg.Append($"工单 #{task.Id} {actionDescription}被范围门禁拦截：");
        if (eval.MissingRequiredScope)
        {
            msg.Append("未设置批准范围（仓库已启用 RequireScope）。");
        }
        if (eval.ExcludedViolations.Count > 0)
        {
            msg.Append($"触犯已排除黑名单文件（{eval.ExcludedViolations.Count} 个）：{string.Join("、", eval.ExcludedViolations.Take(8))}。");
        }
        if (eval.OutOfScopeFiles.Count > 0)
        {
            msg.Append($"存在超出批准范围的脏文件（{eval.OutOfScopeFiles.Count} 个）：{string.Join("、", eval.OutOfScopeFiles.Take(8))}。");
        }

        string code = eval.ExcludedViolations.Count > 0
            ? "EXCLUDED_SCOPE_FORBIDDEN"
            : (eval.MissingRequiredScope ? "SCOPE_REQUIRED" : "SCOPE_VIOLATION");
        List<string> actions = eval.ExcludedViolations.Count > 0
            ? ["回退黑名单文件改动（ExcludedScopes 不可申请扩大）"]
            : ["回退越界文件改动", $"board_manage_governance(action=\"request_expand\", taskId={task.Id}, paths=[...], reason=\"...\")"];

        throw new GovernanceGateException(
            code,
            task.Id,
            msg.ToString(),
            outOfScopeFiles: eval.OutOfScopeFiles,
            excludedViolations: eval.ExcludedViolations,
            suggestedActions: actions);
    }
}
