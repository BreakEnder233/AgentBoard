using System.Text;

namespace AgentBoard.Workflow.Dsl;

/// <summary>
/// 单遍词法扫描模板渲染器：仅对模板原文做单遍扫描，绝不对替换出的变量值进行二次解析，彻底杜绝模板注入与递归展开。
/// </summary>
public static class WorkflowTemplateRenderer
{
    public static readonly IReadOnlySet<string> KnownBuiltinVariables = new HashSet<string>(StringComparer.Ordinal)
    {
        "subflow.instanceId",
        "step.id",
        "step.localId",
        "step.globalAttempt",
        "step.domainAttempt",
        "step.loopIteration",
        "run.id",
        "run.storageDir",
        "run.workflowId",
        "run.round",
        "run.totalTokens",
        "run.estimatedCostUsd",
        "run.cacheHitRate",
        "run.roundStartCheckpointId",
        "run.lastCheckpointId",
        "harness.auditSubagentGuidance",
        "harness.subagentGuidance",
        "task.id",
        "task.title",
        "task.description",
        "task.branch",
        "task.worktreePath"
    };

    /// <summary>
    /// 检测文本中是否包含任何模板插值标记（用于严格拦截 verify(command) 中的一切模板插值）。
    /// </summary>
    public static bool ContainsTemplateToken(string? text)
    {
        if (string.IsNullOrEmpty(text))
        {
            return false;
        }

        return text.Contains("{{", StringComparison.Ordinal) || text.Contains("}}", StringComparison.Ordinal);
    }

    /// <summary>
    /// 检测文本中是否存在未配对的多余闭合分隔符 "}}"（防止 "foo}}" 绕过静态校验）。
    /// </summary>
    public static bool HasUnmatchedCloseDelimiter(string? text)
    {
        if (string.IsNullOrEmpty(text) || !text.Contains("}}", StringComparison.Ordinal))
        {
            return false;
        }

        int index = 0;
        while (index < text.Length)
        {
            int open = text.IndexOf("{{", index, StringComparison.Ordinal);
            int close = text.IndexOf("}}", index, StringComparison.Ordinal);
            if (close < 0)
            {
                return false;
            }

            if (open < 0 || close < open)
            {
                return true;
            }

            int matchedClose = text.IndexOf("}}", open + 2, StringComparison.Ordinal);
            if (matchedClose < 0)
            {
                return false;
            }

            index = matchedClose + 2;
        }

        return false;
    }

    /// <summary>
    /// 单遍扫描提取全部占位符表达式（去除首尾空白）。
    /// </summary>
    public static IReadOnlyList<WorkflowTemplateToken> ExtractTokens(string? template)
    {
        if (string.IsNullOrEmpty(template))
        {
            return [];
        }

        List<WorkflowTemplateToken> tokens = [];
        int index = 0;
        while (index < template.Length)
        {
            int open = template.IndexOf("{{", index, StringComparison.Ordinal);
            if (open < 0)
            {
                break;
            }

            int close = template.IndexOf("}}", open + 2, StringComparison.Ordinal);
            if (close < 0)
            {
                tokens.Add(new WorkflowTemplateToken(template[(open + 2)..], open, template.Length - open, IsClosed: false));
                break;
            }

            string expr = template.Substring(open + 2, close - (open + 2)).Trim();
            tokens.Add(new WorkflowTemplateToken(expr, open, (close + 2) - open, IsClosed: true));
            index = close + 2;
        }

        return tokens;
    }

    /// <summary>
    /// 单遍词法重写占位符（供编译器展平子流程时重写 {{steps.&lt;local&gt;.*}}）。
    /// </summary>
    public static string RewritePlaceholders(string template, Func<string, string> expressionRewriter)
    {
        if (string.IsNullOrEmpty(template))
        {
            return template;
        }

        StringBuilder sb = new(template.Length);
        int index = 0;
        while (index < template.Length)
        {
            int open = template.IndexOf("{{", index, StringComparison.Ordinal);
            if (open < 0)
            {
                sb.Append(template, index, template.Length - index);
                break;
            }

            sb.Append(template, index, open - index);
            int close = template.IndexOf("}}", open + 2, StringComparison.Ordinal);
            if (close < 0)
            {
                sb.Append(template, open, template.Length - open);
                break;
            }

            string rawExpr = template.Substring(open + 2, close - (open + 2)).Trim();
            string rewritten = expressionRewriter(rawExpr);
            sb.Append("{{").Append(rewritten).Append("}}");
            index = close + 2;
        }

        return sb.ToString();
    }

    /// <summary>
    /// 单遍词法扫描渲染模板：替换结果直接写入输出缓冲区，永不二次扫描。
    /// </summary>
    public static string Render(string? template, WorkflowTemplateContext context)
    {
        if (string.IsNullOrEmpty(template))
        {
            return string.Empty;
        }

        StringBuilder sb = new(template.Length + 64);
        int index = 0;
        while (index < template.Length)
        {
            int open = template.IndexOf("{{", index, StringComparison.Ordinal);
            if (open < 0)
            {
                sb.Append(template, index, template.Length - index);
                break;
            }

            sb.Append(template, index, open - index);
            int close = template.IndexOf("}}", open + 2, StringComparison.Ordinal);
            if (close < 0)
            {
                sb.Append(template, open, template.Length - open);
                break;
            }

            string expr = template.Substring(open + 2, close - (open + 2)).Trim();
            if (context.TryResolve(expr, out string? value))
            {
                sb.Append(value);
            }
            else if (context.KeepUnresolvedTokens)
            {
                sb.Append(template, open, (close + 2) - open);
            }

            index = close + 2;
        }

        return sb.ToString();
    }
}

public sealed record WorkflowTemplateToken(
    string Expression,
    int StartIndex,
    int Length,
    bool IsClosed);

public sealed class WorkflowStepOutput
{
    public string StepId { get; set; } = string.Empty;
    public int GlobalAttempt { get; set; }
    public int LoopIteration { get; set; }
    public string? Summary { get; set; }
    public string? Output { get; set; }
    public string? Verdict { get; set; }
    public string? Branch { get; set; }
    public string? ArtifactPath { get; set; }
    public string? CandidateFingerprint { get; set; }
    public string? Error { get; set; }
    public Dictionary<string, string> Artifacts { get; set; } = new(StringComparer.Ordinal);
    public Dictionary<string, string> Fields { get; set; } = new(StringComparer.Ordinal);
}

public sealed class WorkflowTemplateContext
{
    public string RunId { get; init; } = string.Empty;
    public string WorkflowId { get; init; } = string.Empty;
    public string StorageDir { get; init; } = string.Empty;
    public int RunRound { get; init; } = 1;
    public long RunTotalTokens { get; init; }
    public decimal RunEstimatedCostUsd { get; init; }
    public double RunCacheHitRate { get; init; }
    public string RunRoundStartCheckpointId { get; init; } = string.Empty;
    public string RunLastCheckpointId { get; init; } = string.Empty;
    public string StepId { get; init; } = string.Empty;
    public string StepLocalId { get; init; } = string.Empty;
    public string SubflowInstanceId { get; init; } = string.Empty;
    public int StepGlobalAttempt { get; init; }
    public int StepDomainAttempt { get; init; }
    public int StepLoopIteration { get; init; }
    public string AuditSubagentGuidance { get; init; } = string.Empty;
    public string SubagentGuidance { get; init; } = string.Empty;
    public long? TaskId { get; init; }
    public string? TaskTitle { get; init; }
    public string? TaskDescription { get; init; }
    public string? TaskBranch { get; init; }
    public string? TaskWorktreePath { get; init; }
    public IReadOnlyDictionary<string, string> Inputs { get; init; } = new Dictionary<string, string>(StringComparer.Ordinal);
    public IReadOnlyDictionary<string, WorkflowStepOutput> Steps { get; init; } = new Dictionary<string, WorkflowStepOutput>(StringComparer.Ordinal);
    public bool KeepUnresolvedTokens { get; init; }

    public bool TryResolve(string expression, out string? value)
    {
        switch (expression)
        {
            case "subflow.instanceId":
                value = SubflowInstanceId;
                return true;
            case "step.id":
                value = StepId;
                return true;
            case "step.localId":
                value = StepLocalId;
                return true;
            case "step.globalAttempt":
                value = StepGlobalAttempt.ToString(System.Globalization.CultureInfo.InvariantCulture);
                return true;
            case "step.domainAttempt":
                value = (StepDomainAttempt > 0 ? StepDomainAttempt : StepGlobalAttempt)
                    .ToString(System.Globalization.CultureInfo.InvariantCulture);
                return true;
            case "step.loopIteration":
                value = StepLoopIteration.ToString(System.Globalization.CultureInfo.InvariantCulture);
                return true;
            case "run.id":
                value = RunId;
                return true;
            case "run.storageDir":
                value = StorageDir;
                return true;
            case "run.workflowId":
                value = WorkflowId;
                return true;
            case "run.round":
                value = Math.Max(1, RunRound).ToString(System.Globalization.CultureInfo.InvariantCulture);
                return true;
            case "run.totalTokens":
                value = Math.Max(0L, RunTotalTokens).ToString(System.Globalization.CultureInfo.InvariantCulture);
                return true;
            case "run.estimatedCostUsd":
                value = Math.Max(0m, RunEstimatedCostUsd).ToString("0.######", System.Globalization.CultureInfo.InvariantCulture);
                return true;
            case "run.cacheHitRate":
                value = (double.IsFinite(RunCacheHitRate) ? Math.Clamp(RunCacheHitRate, 0d, 1d) : 0d)
                    .ToString("0.####", System.Globalization.CultureInfo.InvariantCulture);
                return true;
            case "run.roundStartCheckpointId":
                value = RunRoundStartCheckpointId ?? string.Empty;
                return true;
            case "run.lastCheckpointId":
                value = RunLastCheckpointId ?? string.Empty;
                return true;
            case "harness.auditSubagentGuidance":
                value = AuditSubagentGuidance;
                return true;
            case "harness.subagentGuidance":
                value = SubagentGuidance;
                return true;
            case "task.id":
                value = TaskId?.ToString(System.Globalization.CultureInfo.InvariantCulture) ?? string.Empty;
                return true;
            case "task.title":
                value = TaskTitle ?? string.Empty;
                return true;
            case "task.description":
                value = TaskDescription ?? string.Empty;
                return true;
            case "task.branch":
                value = TaskBranch ?? string.Empty;
                return true;
            case "task.worktreePath":
                value = TaskWorktreePath ?? string.Empty;
                return true;
        }

        if (expression.StartsWith("inputs.", StringComparison.Ordinal))
        {
            string inputKey = expression["inputs.".Length..];
            if (Inputs.TryGetValue(inputKey, out string? inputVal))
            {
                value = inputVal;
                return true;
            }

            value = null;
            return false;
        }

        if (expression.StartsWith("steps.", StringComparison.Ordinal))
        {
            return TryResolveStepExpression(expression["steps.".Length..], out value);
        }

        value = null;
        return false;
    }

    private bool TryResolveStepExpression(string remainder, out string? value)
    {
        // Format: <stepId>.<field> or <stepId>.artifacts.<artifactName> or <stepId>.fields.<fieldName>
        // Note: stepId may contain '/' (flattened subflow step IDs), never '.'
        int dotIndex = remainder.IndexOf('.');
        if (dotIndex <= 0 || dotIndex >= remainder.Length - 1)
        {
            value = null;
            return false;
        }

        string stepId = remainder[..dotIndex];
        string fieldPath = remainder[(dotIndex + 1)..];
        if (!Steps.TryGetValue(stepId, out WorkflowStepOutput? output))
        {
            value = null;
            return false;
        }

        if (fieldPath.StartsWith("artifacts.", StringComparison.Ordinal))
        {
            string artifactKey = fieldPath["artifacts.".Length..];
            return output.Artifacts.TryGetValue(artifactKey, out value);
        }

        if (fieldPath.StartsWith("fields.", StringComparison.Ordinal))
        {
            string fieldKey = fieldPath["fields.".Length..];
            return output.Fields.TryGetValue(fieldKey, out value);
        }

        switch (fieldPath)
        {
            case "summary":
                value = output.Summary ?? string.Empty;
                return true;
            case "output":
                value = output.Output ?? string.Empty;
                return true;
            case "verdict":
                value = output.Verdict ?? string.Empty;
                return true;
            case "branch":
                value = output.Branch ?? string.Empty;
                return true;
            case "artifactPath":
                value = output.ArtifactPath ?? string.Empty;
                return true;
            case "candidateFingerprint":
                value = output.CandidateFingerprint ?? string.Empty;
                return true;
            case "error":
                value = output.Error ?? string.Empty;
                return true;
            case "globalAttempt":
                value = output.GlobalAttempt.ToString(System.Globalization.CultureInfo.InvariantCulture);
                return true;
            case "loopIteration":
                value = output.LoopIteration.ToString(System.Globalization.CultureInfo.InvariantCulture);
                return true;
            default:
                if (output.Fields.TryGetValue(fieldPath, out string? custom))
                {
                    value = custom;
                    return true;
                }
                value = null;
                return false;
        }
    }
}
