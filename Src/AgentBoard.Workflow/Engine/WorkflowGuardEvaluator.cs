using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Workflow.Engine;

public sealed class WorkflowCheckEvaluationContext
{
    public required WorkflowTemplateContext TemplateContext { get; init; }
    public string? StorageDirPath { get; init; }
    public string? ExplicitVerdict { get; init; }
    public bool CandidateIsClean { get; init; } = true;
    public string? CurrentCandidateFingerprint { get; init; }
    public string? VerifiedCandidateFingerprint { get; init; }
    public string? ReviewedCandidateFingerprint { get; init; }
}

public sealed record WorkflowCheckResult(
    bool Passed,
    string Verdict,
    string Summary,
    string? ResolvedArtifactPath = null,
    string? FailureCode = null);

public sealed record WorkflowCandidateIntegrityResult(
    bool Valid,
    string? FailureCode,
    string Summary);

/// <summary>
/// 工作流安全门禁与确定性守卫评估器：
/// - 载体兼容性校验（session_local 拦截 test_queue/merge_queue/branch_only/isolated）；
/// - verify(mode: command) 零插值与前后双采 Candidate 完整性强验；
/// - verify(mode: check) 确定性产物/裁决/表达式与候选指纹一致性检查。
/// </summary>
public static partial class WorkflowGuardEvaluator
{
    private static readonly string[] DefaultPassValues = ["pass", "passed", "consensus", "approved", "ok", "true"];
    private static readonly string[] DefaultFailValues = ["fail", "failed", "needs_changes", "rejected", "error", "false"];

    [GeneratedRegex(@"^\s*(?:<!--\s*)?(?:[-*+]\s+|>\s+|#{1,6}\s+)?(?:\*{1,2}|_{1,2}|`)?(?<key>[A-Za-z0-9_-]+)(?:\*{1,2}|_{1,2}|`)?\s*[:=]\s*(?:\*{1,2}|_{1,2})?\s*(?:\*{1,2}|_{1,2}|`|""|')?(?<val>[A-Za-z0-9_-]+)(?:\*{1,2}|_{1,2}|`|""|')?(?:\s*-->)?\s*$", RegexOptions.Compiled | RegexOptions.CultureInvariant)]
    private static partial Regex VerdictLineRegex();

    public static bool IsGovernanceBridgeEnabled(CompiledWorkflowStep step, WorkflowTemplateContext context)
    {
        ArgumentNullException.ThrowIfNull(step);
        ArgumentNullException.ThrowIfNull(context);

        if (step.GovernanceBridge == WorkflowGovernanceBridge.None)
        {
            return false;
        }

        if (step.GovernanceBridgeEnabled is null)
        {
            return true;
        }

        string rendered = WorkflowTemplateRenderer.Render(step.GovernanceBridgeEnabled, context).Trim();
        return !string.IsNullOrEmpty(rendered)
            && !string.Equals(rendered, "false", StringComparison.OrdinalIgnoreCase)
            && !string.Equals(rendered, "0", StringComparison.Ordinal);
    }

    public static IReadOnlyList<WorkflowDiagnostic> ValidateCarrierCompatibility(
        CompiledWorkflowGraph graph,
        WorkflowCarrierKind carrier)
    {
        ArgumentNullException.ThrowIfNull(graph);
        List<WorkflowDiagnostic> diagnostics = [];

        if (carrier != WorkflowCarrierKind.SessionLocal)
        {
            return diagnostics;
        }

        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (step.Kind == WorkflowStepKind.Verify && step.VerifyMode == WorkflowVerifyMode.TestQueue)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_TEST_QUEUE_UNSUPPORTED",
                    $"session_local 模式不支持托管测试队列步骤 '{step.Id}'（verify.mode=test_queue），请通过 task_bound 工单运行。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Deliver
                && step.DeliverMode is WorkflowDeliverMode.MergeQueue or WorkflowDeliverMode.BranchOnly)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_DELIVER_MODE_UNSUPPORTED",
                    $"session_local 模式不支持代码交付模式 '{step.DeliverMode}'（步骤 '{step.Id}'），请改用 deliver.mode=complete 或通过 task_bound 工单运行。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Agent && step.Workspace == WorkflowWorkspaceMode.Isolated)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_ISOLATED_WORKSPACE_UNSUPPORTED",
                    $"session_local 模式不支持隔离工作区步骤 '{step.Id}'（workspace=isolated），请通过 task_bound 工单运行。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Agent
                && step.Session == WorkflowSessionMode.Fresh
                && step.SessionLocalFallback == WorkflowSessionLocalFallback.Error)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_FRESH_SESSION_UNSUPPORTED",
                    $"步骤 '{step.Id}' 声明 session=fresh 且 sessionLocalFallback=error，不允许在 session_local 模式降级运行。",
                    step.Id));
            }
        }

        return diagnostics;
    }

    public static IReadOnlyList<WorkflowDiagnostic> ValidateCommandStepSafety(CompiledWorkflowStep step)
    {
        ArgumentNullException.ThrowIfNull(step);
        List<WorkflowDiagnostic> diagnostics = [];

        if (step.Kind != WorkflowStepKind.Verify || step.VerifyMode != WorkflowVerifyMode.Command)
        {
            diagnostics.Add(new WorkflowDiagnostic("NOT_COMMAND_VERIFY", $"步骤 '{step.Id}' 不是 verify(mode: command) 步骤。", step.Id));
            return diagnostics;
        }

        bool hasCommand = !string.IsNullOrWhiteSpace(step.Command);
        bool hasExecutable = !string.IsNullOrWhiteSpace(step.Executable);
        if (!hasCommand && !hasExecutable)
        {
            diagnostics.Add(new WorkflowDiagnostic("VERIFY_COMMAND_EMPTY", $"步骤 '{step.Id}' 缺少静态 command 或 executable。", step.Id));
        }

        if (hasCommand && hasExecutable)
        {
            diagnostics.Add(new WorkflowDiagnostic("VERIFY_COMMAND_AMBIGUOUS", $"步骤 '{step.Id}' 不能同时设置 command 与 executable。", step.Id));
        }

        if (WorkflowTemplateRenderer.ContainsTemplateToken(step.Command)
            || WorkflowTemplateRenderer.ContainsTemplateToken(step.Executable)
            || WorkflowTemplateRenderer.ContainsTemplateToken(step.WorkingDirectory)
            || step.Args.Any(WorkflowTemplateRenderer.ContainsTemplateToken))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "VERIFY_COMMAND_INTERPOLATION_FORBIDDEN",
                $"步骤 '{step.Id}' 包含禁止的模板插值标记。",
                step.Id));
        }

        return diagnostics;
    }

    /// <summary>
    /// 校验 verify(mode: command) 执行前后的 Candidate 双采一致性：
    /// 强制 HasActiveWorkspaceAsync &amp;&amp; before.IsClean &amp;&amp; after.IsClean &amp;&amp; before.Fingerprint == after.Fingerprint。
    /// </summary>
    public static WorkflowCandidateIntegrityResult VerifyCommandCandidateIntegrity(
        bool hasActiveWorkspace,
        bool beforeIsClean,
        string? beforeFingerprint,
        bool afterIsClean,
        string? afterFingerprint)
    {
        if (!hasActiveWorkspace)
        {
            return new WorkflowCandidateIntegrityResult(false, "NO_ACTIVE_WORKSPACE", "当前工单没有活跃隔离工作区，拒绝执行 verify(mode: command)。");
        }

        if (!beforeIsClean)
        {
            return new WorkflowCandidateIntegrityResult(false, "WORKSPACE_DIRTY_BEFORE_COMMAND", "执行 verify(mode: command) 前工作区存在未提交改动。");
        }

        if (string.IsNullOrWhiteSpace(beforeFingerprint))
        {
            return new WorkflowCandidateIntegrityResult(false, "MISSING_BEFORE_FINGERPRINT", "执行 verify(mode: command) 前未能采集到有效 Candidate 指纹。");
        }

        if (!afterIsClean)
        {
            return new WorkflowCandidateIntegrityResult(false, "WORKSPACE_DIRTY_AFTER_COMMAND", "verify(mode: command) 执行后工作区产生了未提交脏改动。");
        }

        if (!string.Equals(beforeFingerprint, afterFingerprint, StringComparison.Ordinal))
        {
            return new WorkflowCandidateIntegrityResult(
                false,
                "CANDIDATE_FINGERPRINT_CHANGED",
                $"verify(mode: command) 执行前后 Candidate 指纹发生变化（before={beforeFingerprint}, after={afterFingerprint}）。");
        }

        return new WorkflowCandidateIntegrityResult(true, null, $"Candidate 完整性校验通过（fingerprint={afterFingerprint}）。");
    }

    public static WorkflowCheckResult EvaluateCheckStep(
        CompiledWorkflowStep step,
        WorkflowCheckEvaluationContext context)
    {
        ArgumentNullException.ThrowIfNull(step);
        ArgumentNullException.ThrowIfNull(context);

        if (step.Kind != WorkflowStepKind.Verify || step.VerifyMode != WorkflowVerifyMode.Check || step.Check is null)
        {
            return new WorkflowCheckResult(false, "fail", $"步骤 '{step.Id}' 未配置有效的 verify(mode: check) 规则。", FailureCode: "INVALID_CHECK_STEP");
        }

        WorkflowCheckSpec spec = step.Check;

        if (spec.RequireCleanCandidate && !context.CandidateIsClean)
        {
            return new WorkflowCheckResult(
                false,
                "fail",
                "工作区存在未提交变更（RequireCleanCandidate=true），检查未通过。",
                FailureCode: "CANDIDATE_DIRTY");
        }

        if (spec.RequireCandidateMatch)
        {
            if (string.IsNullOrWhiteSpace(context.CurrentCandidateFingerprint)
                || string.IsNullOrWhiteSpace(context.VerifiedCandidateFingerprint)
                || string.IsNullOrWhiteSpace(context.ReviewedCandidateFingerprint))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    "缺少已验证或已审查的候选指纹，无法证明 verifiedFingerprint == reviewedFingerprint == currentFingerprint。",
                    FailureCode: "CANDIDATE_FINGERPRINT_MISSING");
            }

            if (!string.Equals(context.VerifiedCandidateFingerprint, context.ReviewedCandidateFingerprint, StringComparison.Ordinal)
                || !string.Equals(context.ReviewedCandidateFingerprint, context.CurrentCandidateFingerprint, StringComparison.Ordinal))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    $"候选指纹不一致：verified={context.VerifiedCandidateFingerprint}, reviewed={context.ReviewedCandidateFingerprint}, current={context.CurrentCandidateFingerprint}。",
                    FailureCode: "CANDIDATE_FINGERPRINT_MISMATCH");
            }
        }

        string? resolvedArtifactPath = null;
        string? artifactContent = null;
        if (!string.IsNullOrWhiteSpace(spec.ArtifactPath))
        {
            string renderedRelPath = WorkflowTemplateRenderer.Render(spec.ArtifactPath, context.TemplateContext).Trim();
            if (string.IsNullOrWhiteSpace(renderedRelPath))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    $"检查规则的 artifactPath '{spec.ArtifactPath}' 渲染结果为空。",
                    FailureCode: "ARTIFACT_PATH_EMPTY");
            }

            if (string.IsNullOrWhiteSpace(context.StorageDirPath))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    $"未配置运行存储目录，无法读取产物 '{renderedRelPath}'。",
                    FailureCode: "STORAGE_DIR_MISSING");
            }

            if (!WorkflowLibraryStore.TryResolveSandboxedPath(context.StorageDirPath, renderedRelPath, out resolvedArtifactPath, out string? pathError)
                || resolvedArtifactPath is null)
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    pathError ?? $"产物路径 '{renderedRelPath}' 越出运行存储目录。",
                    FailureCode: "ARTIFACT_SANDBOX_VIOLATION");
            }

            if (!WorkflowLibraryStore.EnsureNoSymlinkEscape(context.StorageDirPath, resolvedArtifactPath, out string? symlinkError))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    symlinkError ?? $"产物路径 '{renderedRelPath}' 包含越出运行存储目录的符号链接或目录联接。",
                    FailureCode: "ARTIFACT_SANDBOX_VIOLATION");
            }

            if (!File.Exists(resolvedArtifactPath))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    $"必需产物文件不存在：'{renderedRelPath}'。",
                    resolvedArtifactPath,
                    FailureCode: "ARTIFACT_NOT_FOUND");
            }

            FileInfo artifactInfo = new(resolvedArtifactPath);
            if (artifactInfo.Length > WorkflowLimits.MaxCheckArtifactBytes)
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    $"产物文件 '{renderedRelPath}' 体积（{artifactInfo.Length} 字节）超过 {WorkflowLimits.MaxCheckArtifactBytes} 字节上限。",
                    resolvedArtifactPath,
                    FailureCode: "ARTIFACT_TOO_LARGE");
            }

            artifactContent = File.ReadAllText(resolvedArtifactPath, Encoding.UTF8);
            if (string.IsNullOrWhiteSpace(artifactContent))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    $"产物文件 '{renderedRelPath}' 内容为空。",
                    resolvedArtifactPath,
                    FailureCode: "ARTIFACT_EMPTY");
            }
        }

        string? verdictSummary = null;
        string resolvedVerdict = "pass";
        if (!string.IsNullOrWhiteSpace(spec.VerdictField))
        {
            string? extracted = ExtractVerdict(artifactContent, spec.VerdictField)
                ?? context.ExplicitVerdict;
            if (string.IsNullOrWhiteSpace(extracted))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    $"未能从产物或步骤输出中提取裁决字段 '{spec.VerdictField}'。",
                    resolvedArtifactPath,
                    FailureCode: "VERDICT_NOT_FOUND");
            }

            string normalized = extracted.Trim().ToLowerInvariant();
            IReadOnlyList<string> passValues = spec.PassValues.Count > 0 ? spec.PassValues : DefaultPassValues;
            IReadOnlyList<string> failValues = spec.FailValues.Count > 0 ? spec.FailValues : DefaultFailValues;

            if (passValues.Any(v => string.Equals(v, normalized, StringComparison.OrdinalIgnoreCase)))
            {
                resolvedVerdict = normalized;
                verdictSummary = $"裁决检查通过：{spec.VerdictField}={extracted}";
            }
            else if (failValues.Any(v => string.Equals(v, normalized, StringComparison.OrdinalIgnoreCase)))
            {
                return new WorkflowCheckResult(
                    false,
                    normalized,
                    $"裁决检查未通过：{spec.VerdictField}={extracted}。",
                    resolvedArtifactPath,
                    FailureCode: "VERDICT_FAILED");
            }
            else
            {
                return new WorkflowCheckResult(
                    false,
                    normalized,
                    $"裁决字段 '{spec.VerdictField}' 的值 '{extracted}' 不在允许的通过值列表中。",
                    resolvedArtifactPath,
                    FailureCode: "VERDICT_UNRECOGNIZED");
            }
        }

        if (!string.IsNullOrWhiteSpace(spec.Expression))
        {
            string renderedExpr = WorkflowTemplateRenderer.Render(spec.Expression, context.TemplateContext).Trim();
            bool exprPassed = EvaluateSafeBooleanExpression(renderedExpr);
            if (!exprPassed)
            {
                string failMsg = verdictSummary is not null
                    ? $"{verdictSummary}，但表达式检查未通过：{renderedExpr}"
                    : $"表达式检查未通过：{renderedExpr}";
                return new WorkflowCheckResult(false, "fail", failMsg, resolvedArtifactPath, FailureCode: "EXPRESSION_FALSE");
            }

            string passMsg = verdictSummary is not null
                ? $"{verdictSummary}；表达式检查通过：{renderedExpr}"
                : $"表达式检查通过：{renderedExpr}";
            return new WorkflowCheckResult(true, resolvedVerdict, passMsg, resolvedArtifactPath);
        }

        if (verdictSummary is not null)
        {
            return new WorkflowCheckResult(true, resolvedVerdict, $"{verdictSummary}。", resolvedArtifactPath);
        }

        return new WorkflowCheckResult(true, "pass", "产物存在性检查通过。", resolvedArtifactPath);
    }

    public static string? ExtractVerdict(string? content, string fieldName)
    {
        if (string.IsNullOrWhiteSpace(content))
        {
            return null;
        }

        string trimmed = content.Trim();
        // 1. Try JSON object
        if (trimmed.StartsWith('{') && trimmed.EndsWith('}'))
        {
            try
            {
                using JsonDocument doc = JsonDocument.Parse(trimmed);
                if (doc.RootElement.ValueKind == JsonValueKind.Object)
                {
                    foreach (JsonProperty prop in doc.RootElement.EnumerateObject())
                    {
                        if (string.Equals(prop.Name, fieldName, StringComparison.OrdinalIgnoreCase))
                        {
                            return prop.Value.ValueKind == JsonValueKind.String
                                ? prop.Value.GetString()
                                : prop.Value.ToString();
                        }
                    }
                }
            }
            catch (JsonException)
            {
                // Fall through to line-based markdown/YAML parsing
            }
        }

        // 2. Prioritize YAML frontmatter if present at top of document
        List<string> lines = [];
        using (StringReader reader = new(content))
        {
            string? rawLine;
            while ((rawLine = reader.ReadLine()) is not null)
            {
                lines.Add(rawLine);
            }
        }

        int firstNonEmpty = 0;
        while (firstNonEmpty < lines.Count && string.IsNullOrWhiteSpace(lines[firstNonEmpty]))
        {
            firstNonEmpty++;
        }

        int bodyStart = 0;
        if (firstNonEmpty < lines.Count && string.Equals(lines[firstNonEmpty].Trim(), "---", StringComparison.Ordinal))
        {
            for (int i = firstNonEmpty + 1; i < lines.Count; i++)
            {
                string fmTrim = lines[i].Trim();
                if (string.Equals(fmTrim, "---", StringComparison.Ordinal) || string.Equals(fmTrim, "...", StringComparison.Ordinal))
                {
                    bodyStart = i + 1;
                    break;
                }

                Match fmMatch = VerdictLineRegex().Match(lines[i]);
                if (fmMatch.Success && string.Equals(fmMatch.Groups["key"].Value, fieldName, StringComparison.OrdinalIgnoreCase))
                {
                    return fmMatch.Groups["val"].Value;
                }
            }
        }

        // 3. Scan body lines and return the LAST explicit verdict line (preferring lines outside fenced code blocks)
        string? lastOutsideFence = null;
        string? lastAny = null;
        bool inCodeFence = false;
        for (int i = bodyStart; i < lines.Count; i++)
        {
            string line = lines[i];
            string trimmedLine = line.TrimStart();
            if (trimmedLine.StartsWith("```", StringComparison.Ordinal) || trimmedLine.StartsWith("~~~", StringComparison.Ordinal))
            {
                inCodeFence = !inCodeFence;
                continue;
            }

            Match match = VerdictLineRegex().Match(line);
            if (match.Success && string.Equals(match.Groups["key"].Value, fieldName, StringComparison.OrdinalIgnoreCase))
            {
                string val = match.Groups["val"].Value;
                lastAny = val;
                if (!inCodeFence)
                {
                    lastOutsideFence = val;
                }
            }
        }

        return lastOutsideFence ?? lastAny;
    }

    public static bool EvaluateSafeBooleanExpression(string expression)
    {
        return EvaluateSafeBooleanExpressionCore(expression, depth: 0);
    }

    private static bool EvaluateSafeBooleanExpressionCore(string expression, int depth)
    {
        const int maxExpressionDepth = 64;
        if (depth > maxExpressionDepth || string.IsNullOrWhiteSpace(expression))
        {
            return false;
        }

        string trimmed = expression.Trim();
        if (!HasBalancedParentheses(trimmed))
        {
            return false;
        }

        while (HasEnclosingParentheses(trimmed))
        {
            trimmed = trimmed[1..^1].Trim();
            if (string.IsNullOrEmpty(trimmed))
            {
                return false;
            }
        }

        // Handle logical OR
        string[] orParts = SplitTopLevel(trimmed, "||");
        if (orParts.Length > 1)
        {
            return orParts.Any(p => EvaluateSafeBooleanExpressionCore(p, depth + 1));
        }

        // Handle logical AND
        string[] andParts = SplitTopLevel(trimmed, "&&");
        if (andParts.Length > 1)
        {
            return andParts.All(p => EvaluateSafeBooleanExpressionCore(p, depth + 1));
        }

        if (trimmed.StartsWith('!') && !trimmed.StartsWith("!=", StringComparison.Ordinal))
        {
            return !EvaluateSafeBooleanExpressionCore(trimmed[1..], depth + 1);
        }

        int neqIdx = IndexOfTopLevel(trimmed, "!=");
        if (neqIdx >= 0)
        {
            string left = Unquote(trimmed[..neqIdx].Trim());
            string right = Unquote(trimmed[(neqIdx + 2)..].Trim());
            return !string.Equals(left, right, StringComparison.OrdinalIgnoreCase);
        }

        int eqIdx = IndexOfTopLevel(trimmed, "==");
        if (eqIdx >= 0)
        {
            string left = Unquote(trimmed[..eqIdx].Trim());
            string right = Unquote(trimmed[(eqIdx + 2)..].Trim());
            return string.Equals(left, right, StringComparison.OrdinalIgnoreCase);
        }

        int lteIdx = IndexOfTopLevel(trimmed, "<=");
        if (lteIdx >= 0)
        {
            return TryCompareNumbers(trimmed[..lteIdx], trimmed[(lteIdx + 2)..], out int cmp) && cmp <= 0;
        }

        int gteIdx = IndexOfTopLevel(trimmed, ">=");
        if (gteIdx >= 0)
        {
            return TryCompareNumbers(trimmed[..gteIdx], trimmed[(gteIdx + 2)..], out int cmp) && cmp >= 0;
        }

        int ltIdx = IndexOfTopLevel(trimmed, "<");
        if (ltIdx >= 0)
        {
            return TryCompareNumbers(trimmed[..ltIdx], trimmed[(ltIdx + 1)..], out int cmp) && cmp < 0;
        }

        int gtIdx = IndexOfTopLevel(trimmed, ">");
        if (gtIdx >= 0)
        {
            return TryCompareNumbers(trimmed[..gtIdx], trimmed[(gtIdx + 1)..], out int cmp) && cmp > 0;
        }

        int containsIdx = IndexOfTopLevelKeyword(trimmed, "contains");
        if (containsIdx >= 0)
        {
            string left = Unquote(trimmed[..containsIdx].Trim());
            string right = Unquote(trimmed[(containsIdx + "contains".Length)..].Trim());
            return left.Contains(right, StringComparison.OrdinalIgnoreCase);
        }

        string single = Unquote(trimmed);
        if (string.Equals(single, "true", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        if (string.Equals(single, "false", StringComparison.OrdinalIgnoreCase)
            || string.Equals(single, "0", StringComparison.Ordinal))
        {
            return false;
        }

        return !string.IsNullOrWhiteSpace(single);
    }

    private static bool TryCompareNumbers(string leftRaw, string rightRaw, out int comparison)
    {
        string left = Unquote(leftRaw.Trim());
        string right = Unquote(rightRaw.Trim());
        if (decimal.TryParse(left, NumberStyles.Float, CultureInfo.InvariantCulture, out decimal lVal)
            && decimal.TryParse(right, NumberStyles.Float, CultureInfo.InvariantCulture, out decimal rVal))
        {
            comparison = lVal.CompareTo(rVal);
            return true;
        }

        comparison = 0;
        return false;
    }

    private static bool HasBalancedParentheses(string text)
    {
        int parenDepth = 0;
        char quote = '\0';
        for (int i = 0; i < text.Length; i++)
        {
            char ch = text[i];
            if (quote != '\0')
            {
                if (ch == quote)
                {
                    quote = '\0';
                }
                continue;
            }

            if (ch is '\'' or '"')
            {
                quote = ch;
                continue;
            }

            if (ch == '(')
            {
                parenDepth++;
            }
            else if (ch == ')')
            {
                parenDepth--;
                if (parenDepth < 0)
                {
                    return false;
                }
            }
        }

        return parenDepth == 0 && quote == '\0';
    }

    private static bool HasEnclosingParentheses(string text)
    {
        if (text.Length < 2 || text[0] != '(' || text[^1] != ')')
        {
            return false;
        }

        int parenDepth = 0;
        char quote = '\0';
        for (int i = 0; i < text.Length; i++)
        {
            char ch = text[i];
            if (quote != '\0')
            {
                if (ch == quote)
                {
                    quote = '\0';
                }
                continue;
            }

            if (ch is '\'' or '"')
            {
                quote = ch;
                continue;
            }

            if (ch == '(')
            {
                parenDepth++;
            }
            else if (ch == ')')
            {
                parenDepth--;
                if (parenDepth == 0 && i < text.Length - 1)
                {
                    return false;
                }
            }
        }

        return parenDepth == 0;
    }

    private static string[] SplitTopLevel(string text, string op)
    {
        List<string> parts = [];
        int start = 0;
        int parenDepth = 0;
        char quote = '\0';
        for (int i = 0; i <= text.Length - op.Length; i++)
        {
            char ch = text[i];
            if (quote != '\0')
            {
                if (ch == quote)
                {
                    quote = '\0';
                }
                continue;
            }

            if (ch is '\'' or '"')
            {
                quote = ch;
                continue;
            }

            if (ch == '(')
            {
                parenDepth++;
                continue;
            }

            if (ch == ')')
            {
                if (parenDepth > 0)
                {
                    parenDepth--;
                }
                continue;
            }

            if (parenDepth == 0 && text.AsSpan(i, op.Length).SequenceEqual(op.AsSpan()))
            {
                parts.Add(text[start..i]);
                i += op.Length - 1;
                start = i + 1;
            }
        }

        parts.Add(text[start..]);
        return parts.ToArray();
    }

    private static int IndexOfTopLevel(string text, string op)
    {
        int parenDepth = 0;
        char quote = '\0';
        for (int i = 0; i <= text.Length - op.Length; i++)
        {
            char ch = text[i];
            if (quote != '\0')
            {
                if (ch == quote)
                {
                    quote = '\0';
                }
                continue;
            }

            if (ch is '\'' or '"')
            {
                quote = ch;
                continue;
            }

            if (ch == '(')
            {
                parenDepth++;
                continue;
            }

            if (ch == ')')
            {
                if (parenDepth > 0)
                {
                    parenDepth--;
                }
                continue;
            }

            if (parenDepth == 0 && text.AsSpan(i, op.Length).SequenceEqual(op.AsSpan()))
            {
                return i;
            }
        }

        return -1;
    }

    private static int IndexOfTopLevelKeyword(string text, string keyword)
    {
        int parenDepth = 0;
        char quote = '\0';
        for (int i = 0; i <= text.Length - keyword.Length; i++)
        {
            char ch = text[i];
            if (quote != '\0')
            {
                if (ch == quote)
                {
                    quote = '\0';
                }
                continue;
            }

            if (ch is '\'' or '"')
            {
                quote = ch;
                continue;
            }

            if (ch == '(')
            {
                parenDepth++;
                continue;
            }

            if (ch == ')')
            {
                if (parenDepth > 0)
                {
                    parenDepth--;
                }
                continue;
            }

            if (parenDepth == 0
                && text.AsSpan(i, keyword.Length).Equals(keyword.AsSpan(), StringComparison.OrdinalIgnoreCase))
            {
                bool leftBoundary = i > 0 && char.IsWhiteSpace(text[i - 1]);
                int after = i + keyword.Length;
                bool rightBoundary = after < text.Length && char.IsWhiteSpace(text[after]);
                if (leftBoundary && rightBoundary)
                {
                    return i;
                }
            }
        }

        return -1;
    }

    private static string Unquote(string token)
    {
        if (token.Length >= 2
            && ((token[0] == '\'' && token[^1] == '\'') || (token[0] == '"' && token[^1] == '"')))
        {
            return token[1..^1];
        }

        return token;
    }
}
