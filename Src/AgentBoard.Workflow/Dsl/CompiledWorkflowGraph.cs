using System.Text;

namespace AgentBoard.Workflow.Dsl;

/// <summary>
/// 编译展平后的工作流图快照，启动 WorkflowRun 时冻结持久化至 CompiledGraphJson。
/// </summary>
public sealed class CompiledWorkflowGraph
{
    public int SchemaVersion { get; set; } = 1;
    public string WorkflowId { get; set; } = string.Empty;
    public WorkflowSourceLayer SourceLayer { get; set; } = WorkflowSourceLayer.Builtin;
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public WorkflowKind Kind { get; set; } = WorkflowKind.Workflow;
    public string SourceSha256 { get; set; } = string.Empty;
    public string EntryStepId { get; set; } = string.Empty;
    public int MaxTotalSteps { get; set; } = WorkflowLimits.DefaultMaxTotalSteps;
    public Dictionary<string, WorkflowInputSpec> Inputs { get; set; } = new(StringComparer.Ordinal);
    public List<string> Exits { get; set; } = [];
    public List<CompiledWorkflowStep> Steps { get; set; } = [];
    public Dictionary<string, CompiledSubflowDomain> SubflowDomains { get; set; } = new(StringComparer.Ordinal);

    public bool HasCommandVerify => Steps.Any(s => s.Kind == WorkflowStepKind.Verify && s.VerifyMode == WorkflowVerifyMode.Command);

    public CompiledWorkflowStep? FindStep(string stepId)
    {
        return Steps.FirstOrDefault(s => string.Equals(s.Id, stepId, StringComparison.Ordinal));
    }

    public CompiledWorkflowStep GetStepRequired(string stepId)
    {
        return FindStep(stepId) ?? throw new InvalidOperationException($"工作流 '{WorkflowId}' 中不存在步骤 '{stepId}'。");
    }

    public WorkflowGraphPreview BuildPreview()
    {
        List<WorkflowGraphPreviewNode> nodes = Steps.Select(step => new WorkflowGraphPreviewNode(
            step.Id,
            step.Title ?? step.LocalStepId,
            step.Kind,
            step.SubflowInstanceId,
            step.SubflowDomainId,
            step.Workspace,
            step.Session,
            step.VerifyMode,
            step.DeliverMode,
            step.MaxIterations,
            step.OnMaxIterations)).ToList();

        List<WorkflowGraphPreviewEdge> edges = [];
        foreach (CompiledWorkflowStep step in Steps)
        {
            foreach (CompiledWorkflowEdge edge in step.OutgoingEdges)
            {
                edges.Add(new WorkflowGraphPreviewEdge(
                    edge.FromStepId,
                    edge.ToStepId,
                    edge.Kind,
                    edge.BranchName,
                    edge.DecisionRole,
                    edge.IsLoopEdge,
                    edge.IsBoundedLoopEdge,
                    edge.CrossesSubflowExit));
            }
        }

        List<WorkflowGraphLoopBoundary> loops = Steps
            .Where(s => s.MaxIterations.HasValue)
            .Select(s => new WorkflowGraphLoopBoundary(
                s.Id,
                s.SubflowDomainId,
                s.MaxIterations!.Value,
                s.OnMaxIterations))
            .ToList();

        return new WorkflowGraphPreview(
            WorkflowId,
            Name,
            Kind,
            EntryStepId,
            MaxTotalSteps,
            HasCommandVerify,
            nodes,
            edges,
            loops,
            ToMermaidFlowchart());
    }

    public string ToMermaidFlowchart()
    {
        StringBuilder sb = new();
        sb.AppendLine("flowchart TD");

        Dictionary<string, string> nodeAliases = new(StringComparer.Ordinal);
        int index = 0;
        foreach (CompiledWorkflowStep step in Steps)
        {
            nodeAliases[step.Id] = $"n{index++}";
        }

        bool hasEscalate = Steps.Any(s => s.OutgoingEdges.Any(e => string.Equals(e.ToStepId, WorkflowTargets.Escalate, StringComparison.Ordinal)));
        bool hasFail = Steps.Any(s => s.OutgoingEdges.Any(e => string.Equals(e.ToStepId, WorkflowTargets.Fail, StringComparison.Ordinal)));
        if (hasEscalate)
        {
            nodeAliases[WorkflowTargets.Escalate] = "term_escalate";
            sb.AppendLine("    term_escalate[\"$escalate (人工介入)\"]");
        }
        if (hasFail)
        {
            nodeAliases[WorkflowTargets.Fail] = "term_fail";
            sb.AppendLine("    term_fail[\"$fail (终止失败)\"]");
        }

        foreach (CompiledWorkflowStep step in Steps)
        {
            string alias = nodeAliases[step.Id];
            string label = EscapeMermaidLabel($"{step.Id} [{step.Kind}]");
            string shape = step.Kind switch
            {
                WorkflowStepKind.Decision => $"{alias}{{\"{label}\"}}",
                WorkflowStepKind.Approval => $"{alias}([\"{label}\"])",
                WorkflowStepKind.Deliver => $"{alias}[[\"{label}\"]]",
                _ => $"{alias}[\"{label}\"]"
            };
            sb.Append("    ").AppendLine(shape);
        }

        foreach (CompiledWorkflowStep step in Steps)
        {
            string fromAlias = nodeAliases[step.Id];
            foreach (CompiledWorkflowEdge edge in step.OutgoingEdges)
            {
                if (!nodeAliases.TryGetValue(edge.ToStepId, out string? toAlias))
                {
                    toAlias = $"ext_{Math.Abs(StringComparer.Ordinal.GetHashCode(edge.ToStepId))}";
                    nodeAliases[edge.ToStepId] = toAlias;
                    sb.Append("    ").Append(toAlias).Append("[\"").Append(EscapeMermaidLabel(edge.ToStepId)).AppendLine("\"]");
                }

                string edgeLabel = edge.Kind switch
                {
                    WorkflowEdgeKind.DecisionBranch => edge.BranchName ?? edge.DecisionRole?.ToString() ?? "branch",
                    WorkflowEdgeKind.OnMaxIterations => $"max({step.MaxIterations})",
                    _ => edge.Kind.ToString()
                };
                if (edge.IsBoundedLoopEdge)
                {
                    edgeLabel += $" [loop<={step.MaxIterations}]";
                }

                string arrow = edge.IsLoopEdge ? "-.->" : "-->";
                sb.Append("    ")
                    .Append(fromAlias)
                    .Append(' ')
                    .Append(arrow)
                    .Append('|')
                    .Append(EscapeMermaidLabel(edgeLabel))
                    .Append("| ")
                    .AppendLine(toAlias);
            }
        }

        return sb.ToString();
    }

    private static string EscapeMermaidLabel(string value)
    {
        return value.Replace("\"", "'", StringComparison.Ordinal).Replace("\r", " ", StringComparison.Ordinal).Replace("\n", " ", StringComparison.Ordinal);
    }
}

public sealed class CompiledSubflowDomain
{
    public string DomainId { get; set; } = string.Empty;
    public string? ParentDomainId { get; set; }
    public string SubflowRef { get; set; } = string.Empty;
    public string EntryStepId { get; set; } = string.Empty;
    public List<string> StepIds { get; set; } = [];
    public Dictionary<string, string> InputBindings { get; set; } = new(StringComparer.Ordinal);
    public Dictionary<string, string> ExitMappings { get; set; } = new(StringComparer.Ordinal);
}

public sealed class CompiledWorkflowStep
{
    public string Id { get; set; } = string.Empty;
    public string LocalStepId { get; set; } = string.Empty;
    public string? Title { get; set; }
    public string? Description { get; set; }
    public WorkflowStepKind Kind { get; set; }
    public string SourceWorkflowId { get; set; } = string.Empty;

    public string? SubflowInstanceId { get; set; }
    public string? SubflowDomainId { get; set; }
    public List<string> SubflowStack { get; set; } = [];

    // Loop bounds
    public int? MaxIterations { get; set; }
    public string? OnMaxIterations { get; set; }

    // Agent properties
    public WorkflowWorkspaceMode Workspace { get; set; } = WorkflowWorkspaceMode.Inherit;
    public WorkflowSessionMode Session { get; set; } = WorkflowSessionMode.Reuse;
    public WorkflowSessionLocalFallback SessionLocalFallback { get; set; } = WorkflowSessionLocalFallback.SameSession;
    public string? Adapter { get; set; }
    public string? Model { get; set; }
    public string? Prompt { get; set; }
    public WorkflowEvidenceKind EvidenceKind { get; set; } = WorkflowEvidenceKind.None;
    public WorkflowGovernanceBridge GovernanceBridge { get; set; } = WorkflowGovernanceBridge.None;
    public bool PreserveProposedScopes { get; set; }
    public List<WorkflowArtifactSpec> Outputs { get; set; } = [];
    public string? Next { get; set; }

    // Approval properties
    public List<string> ArtifactPaths { get; set; } = [];
    public string? OnApprove { get; set; }
    public string? OnReject { get; set; }
    public bool RequireNoteOnReject { get; set; }

    // Verify properties
    public WorkflowVerifyMode? VerifyMode { get; set; }
    public string? VerifyPreset { get; set; }
    public string? TestTarget { get; set; }
    public string? Filter { get; set; }
    public string? Command { get; set; }
    public string? Executable { get; set; }
    public List<string> Args { get; set; } = [];
    public string? WorkingDirectory { get; set; }
    public int? TimeoutSeconds { get; set; }
    public bool RequireCleanCandidate { get; set; }
    public WorkflowCheckSpec? Check { get; set; }
    public string? OnPass { get; set; }
    public string? OnFail { get; set; }

    // Decision properties
    public List<WorkflowDecisionBranch> Branches { get; set; } = [];

    // Deliver properties
    public WorkflowDeliverMode? DeliverMode { get; set; }
    public string? SummaryTemplate { get; set; }
    public string? WalkthroughPath { get; set; }
    public string? OnMergeFail { get; set; }

    public List<CompiledWorkflowEdge> OutgoingEdges { get; set; } = [];
}

public sealed class CompiledWorkflowEdge
{
    public string FromStepId { get; set; } = string.Empty;
    public string ToStepId { get; set; } = string.Empty;
    public WorkflowEdgeKind Kind { get; set; }
    public string? BranchName { get; set; }
    public WorkflowDecisionRole? DecisionRole { get; set; }
    public bool IsLoopEdge { get; set; }
    public bool IsBoundedLoopEdge { get; set; }
    public bool CrossesSubflowExit { get; set; }
    public string? SourceSubflowExit { get; set; }
}

public sealed record WorkflowGraphPreview(
    string WorkflowId,
    string Name,
    WorkflowKind Kind,
    string EntryStepId,
    int MaxTotalSteps,
    bool HasCommandVerify,
    IReadOnlyList<WorkflowGraphPreviewNode> Nodes,
    IReadOnlyList<WorkflowGraphPreviewEdge> Edges,
    IReadOnlyList<WorkflowGraphLoopBoundary> LoopBoundaries,
    string Mermaid);

public sealed record WorkflowGraphPreviewNode(
    string Id,
    string Label,
    WorkflowStepKind Kind,
    string? SubflowInstanceId,
    string? SubflowDomainId,
    WorkflowWorkspaceMode Workspace,
    WorkflowSessionMode Session,
    WorkflowVerifyMode? VerifyMode,
    WorkflowDeliverMode? DeliverMode,
    int? MaxIterations,
    string? OnMaxIterations);

public sealed record WorkflowGraphPreviewEdge(
    string FromStepId,
    string ToStepId,
    WorkflowEdgeKind Kind,
    string? BranchName,
    WorkflowDecisionRole? DecisionRole,
    bool IsLoopEdge,
    bool IsBoundedLoopEdge,
    bool CrossesSubflowExit);

public sealed record WorkflowGraphLoopBoundary(
    string StepId,
    string? SubflowDomainId,
    int MaxIterations,
    string? OnMaxIterations);

public sealed record WorkflowCompileResult(
    bool Succeeded,
    CompiledWorkflowGraph? Graph,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics)
{
    public IReadOnlyList<WorkflowDiagnostic> Errors => Diagnostics.Where(d => !d.IsWarning).ToList();
    public IReadOnlyList<WorkflowDiagnostic> Warnings => Diagnostics.Where(d => d.IsWarning).ToList();
}
