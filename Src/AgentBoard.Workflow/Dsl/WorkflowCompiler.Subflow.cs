namespace AgentBoard.Workflow.Dsl;

public sealed partial class WorkflowCompiler
{
    private PendingSubflowInvocation? PrepareSubflowInvocation(
        WorkflowSourceDocument callerDoc,
        WorkflowDefinition callerDef,
        WorkflowStepDefinition subflowStep,
        string childInstanceId,
        string? callerInstancePrefix,
        HashSet<string> callerLocalStepIds,
        int childDepth,
        HashSet<string> activeSubflowStack,
        SortedDictionary<string, string> hashParts,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (childDepth > WorkflowLimits.MaxSubflowDepth)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_DEPTH_EXCEEDED",
                $"子流程调用 '{childInstanceId}' 超过最大嵌套深度限制（{WorkflowLimits.MaxSubflowDepth} 层）。",
                childInstanceId));
            return null;
        }

        if (string.IsNullOrWhiteSpace(subflowStep.Uses))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_USES_REQUIRED",
                $"subflow 步骤 '{childInstanceId}' 必须声明 uses 引用目标。",
                childInstanceId));
            return null;
        }

        if (_sourceResolver is null)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_RESOLVER_MISSING",
                $"无法解析子流程 '{subflowStep.Uses}'：未配置工作流源解析器。",
                childInstanceId));
            return null;
        }

        WorkflowSourceDocument? subflowDoc = _sourceResolver.ResolveWorkflow(subflowStep.Uses);
        if (subflowDoc is null)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_NOT_FOUND",
                $"subflow 步骤 '{childInstanceId}' 引用的子流程 '{subflowStep.Uses}' 不存在。",
                childInstanceId));
            return null;
        }

        if (activeSubflowStack.Contains(subflowDoc.CanonicalRef))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_RECURSION_DETECTED",
                $"检测到子流程递归循环调用：'{subflowDoc.CanonicalRef}' 已在当前调用栈中。",
                childInstanceId));
            return null;
        }

        WorkflowParseResult parsedSubflow = WorkflowYamlParser.Parse(subflowDoc.YamlContent);
        if (!parsedSubflow.Succeeded || parsedSubflow.Definition is null)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_PARSE_FAILED",
                $"子流程 '{subflowDoc.CanonicalRef}' 解析失败：{parsedSubflow.Error?.Message}",
                childInstanceId));
            return null;
        }

        WorkflowDefinition subDef = parsedSubflow.Definition;
        if (subDef.SchemaVersion != 1)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "UNSUPPORTED_SCHEMA_VERSION",
                $"子流程 '{subflowDoc.CanonicalRef}' 使用了不支持的 schemaVersion '{subDef.SchemaVersion}'，当前仅支持 schemaVersion: 1。",
                childInstanceId));
            return null;
        }

        if (subDef.Kind != WorkflowKind.Subflow)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_WRONG_KIND",
                $"subflow 步骤 '{childInstanceId}' 引用的 '{subflowDoc.CanonicalRef}' 必须声明 kind: subflow。",
                childInstanceId));
            return null;
        }

        hashParts[$"workflow:{subflowDoc.CanonicalRef}"] = subflowDoc.SourceSha256;

        // Validate `with` inputs (unknown inputs & missing required inputs)
        Dictionary<string, string> rewrittenWith = new(StringComparer.Ordinal);
        foreach ((string key, string rawExpr) in subflowStep.With)
        {
            if (!subDef.Inputs.ContainsKey(key))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SUBFLOW_UNKNOWN_INPUT",
                    $"subflow 步骤 '{childInstanceId}' 传入了子流程 '{subflowDoc.CanonicalRef}' 未声明的参数 '{key}'。",
                    childInstanceId));
                continue;
            }

            string rewritten = ValidateAndRewriteTemplate(
                rawExpr,
                callerDef,
                callerInstancePrefix,
                callerLocalStepIds,
                childInstanceId,
                diagnostics);
            rewrittenWith[key] = rewritten;
        }

        foreach ((string inputName, WorkflowInputSpec spec) in subDef.Inputs)
        {
            if (!rewrittenWith.ContainsKey(inputName))
            {
                if (spec.Required && spec.Default is null)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "SUBFLOW_MISSING_REQUIRED_INPUT",
                        $"subflow 步骤 '{childInstanceId}' 缺少必填参数 '{inputName}'。",
                        childInstanceId));
                }
                else if (spec.Default is not null)
                {
                    rewrittenWith[inputName] = spec.Default;
                }
            }
        }

        // Validate `exits` mappings
        HashSet<string> declaredExits = new(subDef.Exits, StringComparer.Ordinal);
        foreach (string requiredExit in declaredExits)
        {
            if (!subflowStep.Exits.TryGetValue(requiredExit, out string? mapped) || string.IsNullOrWhiteSpace(mapped))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SUBFLOW_UNMAPPED_EXIT",
                    $"subflow 步骤 '{childInstanceId}' 必须映射子流程 '{subflowDoc.CanonicalRef}' 声明的出口 '{requiredExit}'。",
                    childInstanceId));
            }
        }

        foreach (string providedExit in subflowStep.Exits.Keys)
        {
            if (!declaredExits.Contains(providedExit))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SUBFLOW_UNKNOWN_EXIT",
                    $"subflow 步骤 '{childInstanceId}' 映射了子流程 '{subflowDoc.CanonicalRef}' 未声明的出口 '{providedExit}'。",
                    childInstanceId));
            }
        }

        // Reject unsupported fields on subflow step
        if (!string.IsNullOrWhiteSpace(subflowStep.Next))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_NEXT_NOT_ALLOWED",
                $"subflow 步骤 '{childInstanceId}' 应通过 exits 映射出口，不可使用 next。",
                childInstanceId));
        }

        if (!string.IsNullOrWhiteSpace(subflowStep.When))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "WHEN_STEP_KIND_FORBIDDEN",
                $"subflow 步骤 '{childInstanceId}' 不允许声明 when 条件跳过（仅 agent 与 approval 步骤支持 when）。",
                childInstanceId));
        }

        if (subflowStep.Skills.Count > 0)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SKILLS_STEP_KIND_FORBIDDEN",
                $"subflow 步骤 '{childInstanceId}' 不允许声明 skills（请在具体 agent/decision 步骤或子流程 defaults 中声明）。",
                childInstanceId));
        }

        if (subflowStep.Knowledge is not null)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "KNOWLEDGE_STEP_KIND_FORBIDDEN",
                $"subflow 步骤 '{childInstanceId}' 不允许声明 knowledge（请在具体 agent/decision 步骤或子流程 defaults 中声明）。",
                childInstanceId));
        }

        return new PendingSubflowInvocation(childInstanceId, subflowDoc, subDef, rewrittenWith);
    }

    private string? ResolveEntryStepIdForSubflow(
        PendingSubflowInvocation pending,
        int depth,
        HashSet<string> activeSubflowStack,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (depth > WorkflowLimits.MaxSubflowDepth)
        {
            return null;
        }

        WorkflowStepDefinition? entryStep = pending.Definition.Steps.FirstOrDefault(
            s => string.Equals(s.Id, pending.Definition.Entry, StringComparison.Ordinal));
        if (entryStep is null)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_ENTRY_STEP",
                $"子流程 '{pending.SourceDocument.CanonicalRef}' 的入口步骤 '{pending.Definition.Entry}' 不存在。",
                pending.InstanceId));
            return null;
        }

        if (entryStep.Kind != WorkflowStepKind.Subflow)
        {
            return PrefixStepId(pending.InstanceId, entryStep.Id);
        }

        // Nested subflow as entry: follow down the chain
        if (string.IsNullOrWhiteSpace(entryStep.Uses) || _sourceResolver is null)
        {
            return null;
        }

        WorkflowSourceDocument? nestedDoc = _sourceResolver.ResolveWorkflow(entryStep.Uses);
        if (nestedDoc is null || activeSubflowStack.Contains(nestedDoc.CanonicalRef))
        {
            return null;
        }

        WorkflowParseResult parsed = WorkflowYamlParser.Parse(nestedDoc.YamlContent);
        if (!parsed.Succeeded || parsed.Definition is null)
        {
            return null;
        }

        string nestedInstanceId = PrefixStepId(pending.InstanceId, entryStep.Id);
        PendingSubflowInvocation nestedPending = new(nestedInstanceId, nestedDoc, parsed.Definition, new Dictionary<string, string>(StringComparer.Ordinal));
        activeSubflowStack.Add(pending.SourceDocument.CanonicalRef);
        string? resolved = ResolveEntryStepIdForSubflow(nestedPending, depth + 1, activeSubflowStack, diagnostics);
        activeSubflowStack.Remove(pending.SourceDocument.CanonicalRef);
        return resolved;
    }

    private sealed record PendingSubflowInvocation(
        string InstanceId,
        WorkflowSourceDocument SourceDocument,
        WorkflowDefinition Definition,
        Dictionary<string, string> RewrittenWithBindings);
}
