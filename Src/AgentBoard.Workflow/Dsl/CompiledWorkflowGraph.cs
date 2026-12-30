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
    public WorkflowBrickMetadata? Brick { get; set; }
    public Dictionary<string, WorkflowInputSpec> Inputs { get; set; } = new(StringComparer.Ordinal);
    public List<string> Exits { get; set; } = [];
    public CompiledWorkflowContextPrefix? ContextPrefix { get; set; }
    public CompiledWorkflowBudgets? Budgets { get; set; }
    public List<CompiledWorkflowStep> Steps { get; set; } = [];
    public Dictionary<string, CompiledSubflowDomain> SubflowDomains { get; set; } = new(StringComparer.Ordinal);
    public Dictionary<string, CompiledWorkflowSkill> Skills { get; set; } = new(StringComparer.Ordinal);

    public bool HasCommandVerify => Steps.Any(s => s.Kind == WorkflowStepKind.Verify && s.VerifyMode == WorkflowVerifyMode.Command);
    public bool HasCheckPresetVerify => Steps.Any(s => s.Kind == WorkflowStepKind.Verify && s.VerifyMode == WorkflowVerifyMode.CheckPreset);
    public bool HasPublish => Steps.Any(s => s.Kind == WorkflowStepKind.Publish);
    public bool HasParallel => Steps.Any(s => s.Kind == WorkflowStepKind.Parallel);

    public CompiledWorkflowStep? FindStep(string stepId)
    {
        return Steps.FirstOrDefault(s => string.Equals(s.Id, stepId, StringComparison.Ordinal));
    }

    public CompiledWorkflowParallelBranch? FindBranch(string compiledBranchId)
    {
        if (string.IsNullOrWhiteSpace(compiledBranchId))
        {
            return null;
        }

        foreach (CompiledWorkflowStep step in Steps)
        {
            if (step.ParallelBranches.Count == 0)
            {
                continue;
            }

            foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
            {
                if (string.Equals(branch.CompiledBranchId, compiledBranchId, StringComparison.Ordinal))
                {
                    return branch;
                }
            }
        }

        return null;
    }

    public CompiledWorkflowStep? FindParentStepOfBranch(string compiledBranchId)
    {
        if (string.IsNullOrWhiteSpace(compiledBranchId))
        {
            return null;
        }

        foreach (CompiledWorkflowStep step in Steps)
        {
            if (step.ParallelBranches.Any(b => string.Equals(b.CompiledBranchId, compiledBranchId, StringComparison.Ordinal)))
            {
                return step;
            }
        }

        return null;
    }

    public CompiledWorkflowStep GetStepRequired(string stepId)
    {
        return FindStep(stepId) ?? throw new InvalidOperationException($"工作流 '{WorkflowId}' 中不存在步骤 '{stepId}'。");
    }

    public WorkflowGraphPreview BuildPreview()
    {
        Dictionary<string, int> inDegrees = new(StringComparer.Ordinal);
        foreach (CompiledWorkflowStep step in Steps)
        {
            inDegrees[step.Id] = 0;
        }

        foreach (CompiledWorkflowStep step in Steps)
        {
            foreach (CompiledWorkflowEdge edge in step.OutgoingEdges)
            {
                if (inDegrees.ContainsKey(edge.ToStepId))
                {
                    inDegrees[edge.ToStepId]++;
                }
            }
        }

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
            step.OnMaxIterations,
            LocalStepId: step.LocalStepId,
            Title: step.Title,
            SubflowStack: [.. step.SubflowStack],
            IsEntry: string.Equals(step.Id, EntryStepId, StringComparison.Ordinal),
            IsTerminal: step.Kind == WorkflowStepKind.Deliver,
            EvidenceKind: step.EvidenceKind,
            GovernanceBridge: step.GovernanceBridge,
            InDegree: inDegrees.GetValueOrDefault(step.Id),
            OutDegree: step.OutgoingEdges.Count,
            PublishMode: step.PublishMode,
            When: step.When,
            JoinMode: step.Kind == WorkflowStepKind.Parallel ? step.JoinMode : null,
            ParallelBranchIds: step.ParallelBranches.Count > 0 ? step.ParallelBranches.Select(b => b.CompiledBranchId).ToList() : null,
            Checkpoint: step.Checkpoint != WorkflowCheckpointMode.None ? step.Checkpoint : null,
            IncludeDiff: step.IncludeDiff != WorkflowDiffMode.None ? step.IncludeDiff : null,
            ResourceLock: step.ResourceLock)).ToList();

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
                    edge.CrossesSubflowExit,
                    SourceSubflowExit: edge.SourceSubflowExit,
                    IsTerminalTarget: WorkflowTargets.IsBuiltinTerminal(edge.ToStepId)
                        || (FindStep(edge.ToStepId)?.Kind == WorkflowStepKind.Deliver),
                    MaxIterations: edge.IsBoundedLoopEdge ? step.MaxIterations : null,
                    StartsNewRound: edge.StartsNewRound));
            }
        }

        Dictionary<string, CompiledWorkflowStep> stepMap = Steps.ToDictionary(s => s.Id, StringComparer.Ordinal);
        List<WorkflowGraphLoopBoundary> loops = Steps
            .Where(s => s.MaxIterations.HasValue)
            .Select(s =>
            {
                List<string> boundedTargets = s.OutgoingEdges
                    .Where(e => e.IsBoundedLoopEdge)
                    .Select(e => e.ToStepId)
                    .Distinct(StringComparer.Ordinal)
                    .ToList();
                IReadOnlyList<string> cycleStepIds = ComputeLoopCycleSteps(s, boundedTargets, stepMap);
                string loopKey = string.IsNullOrEmpty(s.SubflowDomainId)
                    ? $"__root__::{s.Id}"
                    : $"{s.SubflowDomainId}::{s.Id}";
                return new WorkflowGraphLoopBoundary(
                    s.Id,
                    s.SubflowDomainId,
                    s.MaxIterations!.Value,
                    s.OnMaxIterations,
                    LoopKey: loopKey,
                    BoundedEdgeTargets: boundedTargets,
                    CycleStepIds: cycleStepIds);
            })
            .ToList();

        List<WorkflowGraphSubflowDomainPreview> subflowDomains = SubflowDomains.Values
            .OrderBy(d => d.DomainId, StringComparer.Ordinal)
            .Select(d => new WorkflowGraphSubflowDomainPreview(
                d.DomainId,
                d.ParentDomainId,
                d.SubflowRef,
                d.EntryStepId,
                [.. d.StepIds],
                new Dictionary<string, string>(d.ExitMappings, StringComparer.Ordinal)))
            .ToList();

        List<string> terminalTargets = Steps
            .Where(s => s.Kind == WorkflowStepKind.Deliver)
            .Select(s => s.Id)
            .Concat(edges.Where(e => WorkflowTargets.IsBuiltinTerminal(e.ToStepId)).Select(e => e.ToStepId))
            .Distinct(StringComparer.Ordinal)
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
            ToMermaidFlowchart(),
            SubflowDomains: subflowDomains,
            TerminalTargets: terminalTargets,
            NodeCount: nodes.Count,
            EdgeCount: edges.Count,
            SubflowDomainCount: subflowDomains.Count,
            LoopBoundaryCount: loops.Count,
            Budgets: Budgets,
            ContextPrefix: ContextPrefix);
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

        if (!string.IsNullOrWhiteSpace(EntryStepId) && nodeAliases.TryGetValue(EntryStepId, out string? entryAlias))
        {
            sb.AppendLine("    start_entry((\"开始\"))");
        }

        bool hasEscalate = Steps.Any(s => s.OutgoingEdges.Any(e => string.Equals(e.ToStepId, WorkflowTargets.Escalate, StringComparison.Ordinal)));
        bool hasFail = Steps.Any(s => s.OutgoingEdges.Any(e => string.Equals(e.ToStepId, WorkflowTargets.Fail, StringComparison.Ordinal)));
        if (hasEscalate)
        {
            nodeAliases[WorkflowTargets.Escalate] = "term_escalate";
            sb.AppendLine("    term_escalate([\"$escalate (人工介入)\"])");
        }
        if (hasFail)
        {
            nodeAliases[WorkflowTargets.Fail] = "term_fail";
            sb.AppendLine("    term_fail([\"$fail (终止失败)\"])");
        }

        // Group nodes by subflow domain hierarchy
        HashSet<string> emittedStepIds = new(StringComparer.Ordinal);
        int subgraphIndex = 0;

        void AppendStepNode(CompiledWorkflowStep step, string indent)
        {
            if (!emittedStepIds.Add(step.Id))
            {
                return;
            }

            string alias = nodeAliases[step.Id];
            string label = EscapeMermaidLabel(BuildMermaidNodeLabel(step));
            string shape = step.Kind switch
            {
                WorkflowStepKind.Decision => $"{alias}{{\"{label}\"}}",
                WorkflowStepKind.Approval => $"{alias}([\"{label}\"])",
                WorkflowStepKind.Deliver => $"{alias}[[\"{label}\"]]",
                WorkflowStepKind.Publish => $"{alias}[/\"{label}\"/]",
                WorkflowStepKind.Verify => $"{alias}{{{{\"{label}\"}}}}",
                WorkflowStepKind.Parallel => $"{alias}[[\"{label}\"]]",
                _ => $"{alias}[\"{label}\"]"
            };
            sb.Append(indent).AppendLine(shape);
        }

        void AppendDomainSubgraph(CompiledSubflowDomain domain, string indent)
        {
            string sgAlias = $"sg_{subgraphIndex++}";
            string sgTitle = EscapeMermaidLabel($"subflow: {domain.DomainId} ({domain.SubflowRef})");
            sb.Append(indent).Append("subgraph ").Append(sgAlias).Append("[\"").Append(sgTitle).AppendLine("\"]");
            string innerIndent = indent + "    ";

            foreach (CompiledWorkflowStep step in Steps.Where(s => string.Equals(s.SubflowDomainId, domain.DomainId, StringComparison.Ordinal)))
            {
                AppendStepNode(step, innerIndent);
            }

            foreach (CompiledSubflowDomain childDomain in SubflowDomains.Values
                .Where(d => string.Equals(d.ParentDomainId, domain.DomainId, StringComparison.Ordinal))
                .OrderBy(d => d.DomainId, StringComparer.Ordinal))
            {
                AppendDomainSubgraph(childDomain, innerIndent);
            }

            sb.Append(indent).AppendLine("end");
        }

        foreach (CompiledWorkflowStep rootStep in Steps.Where(s => string.IsNullOrEmpty(s.SubflowDomainId)))
        {
            AppendStepNode(rootStep, "    ");
        }

        foreach (CompiledSubflowDomain topDomain in SubflowDomains.Values
            .Where(d => string.IsNullOrEmpty(d.ParentDomainId))
            .OrderBy(d => d.DomainId, StringComparer.Ordinal))
        {
            AppendDomainSubgraph(topDomain, "    ");
        }

        // Fallback for any step whose domain wasn't registered in SubflowDomains
        foreach (CompiledWorkflowStep step in Steps)
        {
            AppendStepNode(step, "    ");
        }

        if (!string.IsNullOrWhiteSpace(EntryStepId) && nodeAliases.TryGetValue(EntryStepId, out string? resolvedEntryAlias))
        {
            sb.Append("    start_entry --> ").AppendLine(resolvedEntryAlias);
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
                    WorkflowEdgeKind.OnMaxIterations => $"max({step.MaxIterations}) exceeded",
                    WorkflowEdgeKind.Skip => "skip (when==false)",
                    _ => edge.Kind.ToString()
                };
                if (edge.IsBoundedLoopEdge && step.MaxIterations.HasValue)
                {
                    edgeLabel += $" [loop<={step.MaxIterations.Value}]";
                }
                if (edge.StartsNewRound)
                {
                    edgeLabel += " [new round]";
                }
                if (edge.CrossesSubflowExit && !string.IsNullOrWhiteSpace(edge.SourceSubflowExit))
                {
                    edgeLabel += $" [exit:{edge.SourceSubflowExit}]";
                }

                string arrow = edge.IsLoopEdge || edge.Kind is WorkflowEdgeKind.OnMaxIterations or WorkflowEdgeKind.Skip
                    ? "-.->"
                    : edge.CrossesSubflowExit
                        ? "==>"
                        : "-->";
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

        List<string> deliverAliases = Steps
            .Where(s => s.Kind == WorkflowStepKind.Deliver)
            .Select(s => nodeAliases[s.Id])
            .ToList();
        List<string> approvalAliases = Steps
            .Where(s => s.Kind == WorkflowStepKind.Approval)
            .Select(s => nodeAliases[s.Id])
            .ToList();
        List<string> termAliases = [];
        if (hasEscalate) termAliases.Add("term_escalate");
        if (hasFail) termAliases.Add("term_fail");

        if (deliverAliases.Count > 0 || approvalAliases.Count > 0 || termAliases.Count > 0)
        {
            sb.AppendLine("    classDef wfDeliver fill:#dcfce7,stroke:#16a34a,color:#14532d");
            sb.AppendLine("    classDef wfApproval fill:#fef3c7,stroke:#d97706,color:#78350f");
            sb.AppendLine("    classDef wfTerminal fill:#fee2e2,stroke:#dc2626,color:#7f1d1d");
            if (deliverAliases.Count > 0)
            {
                sb.Append("    class ").Append(string.Join(",", deliverAliases)).AppendLine(" wfDeliver");
            }
            if (approvalAliases.Count > 0)
            {
                sb.Append("    class ").Append(string.Join(",", approvalAliases)).AppendLine(" wfApproval");
            }
            if (termAliases.Count > 0)
            {
                sb.Append("    class ").Append(string.Join(",", termAliases)).AppendLine(" wfTerminal");
            }
        }

        return sb.ToString();
    }

    private static string BuildMermaidNodeLabel(CompiledWorkflowStep step)
    {
        string displayTitle = !string.IsNullOrWhiteSpace(step.Title) && !string.Equals(step.Title, step.LocalStepId, StringComparison.Ordinal)
            ? $"{step.LocalStepId}: {step.Title}"
            : step.LocalStepId;

        string kindTag = step.Kind switch
        {
            WorkflowStepKind.Agent => $"agent/{step.Workspace}/{step.Session}",
            WorkflowStepKind.Verify => $"verify/{step.VerifyMode}",
            WorkflowStepKind.Deliver => $"deliver/{step.DeliverMode}",
            WorkflowStepKind.Publish => $"publish/{step.PublishMode}",
            WorkflowStepKind.Parallel => $"parallel/{step.JoinMode}({string.Join(",", step.ParallelBranches.Select(b => b.BranchId))})",
            _ => step.Kind.ToString().ToLowerInvariant()
        };

        string maxIterTag = step.MaxIterations.HasValue ? $", max={step.MaxIterations.Value}" : string.Empty;
        return $"{displayTitle} [{kindTag}{maxIterTag}]";
    }

    private static IReadOnlyList<string> ComputeLoopCycleSteps(
        CompiledWorkflowStep boundaryStep,
        IReadOnlyList<string> boundedTargets,
        Dictionary<string, CompiledWorkflowStep> stepMap)
    {
        if (boundedTargets.Count == 0)
        {
            return [];
        }

        HashSet<string> inDomainSteps = stepMap.Values
            .Where(s => string.Equals(s.SubflowDomainId, boundaryStep.SubflowDomainId, StringComparison.Ordinal))
            .Select(s => s.Id)
            .ToHashSet(StringComparer.Ordinal);

        HashSet<string> reachableFromTargets = new(StringComparer.Ordinal);
        Queue<string> queue = new();
        foreach (string target in boundedTargets)
        {
            if (inDomainSteps.Contains(target) && reachableFromTargets.Add(target))
            {
                queue.Enqueue(target);
            }
        }

        while (queue.Count > 0)
        {
            string currentId = queue.Dequeue();
            if (string.Equals(currentId, boundaryStep.Id, StringComparison.Ordinal))
            {
                continue;
            }

            if (!stepMap.TryGetValue(currentId, out CompiledWorkflowStep? current))
            {
                continue;
            }

            foreach (CompiledWorkflowEdge edge in current.OutgoingEdges)
            {
                if (inDomainSteps.Contains(edge.ToStepId) && reachableFromTargets.Add(edge.ToStepId))
                {
                    queue.Enqueue(edge.ToStepId);
                }
            }
        }

        if (!reachableFromTargets.Contains(boundaryStep.Id))
        {
            return boundedTargets;
        }

        // Reverse reachability from boundaryStep within reachableFromTargets
        Dictionary<string, List<string>> reverseAdj = new(StringComparer.Ordinal);
        foreach (string id in reachableFromTargets)
        {
            reverseAdj[id] = [];
        }

        foreach (string id in reachableFromTargets)
        {
            if (!stepMap.TryGetValue(id, out CompiledWorkflowStep? s))
            {
                continue;
            }

            foreach (CompiledWorkflowEdge edge in s.OutgoingEdges)
            {
                if (reachableFromTargets.Contains(edge.ToStepId))
                {
                    reverseAdj[edge.ToStepId].Add(id);
                }
            }
        }

        HashSet<string> cycleSet = new(StringComparer.Ordinal) { boundaryStep.Id };
        Queue<string> revQueue = new();
        revQueue.Enqueue(boundaryStep.Id);
        while (revQueue.Count > 0)
        {
            string cur = revQueue.Dequeue();
            foreach (string prev in reverseAdj[cur])
            {
                if (cycleSet.Add(prev))
                {
                    revQueue.Enqueue(prev);
                }
            }
        }

        return cycleSet.OrderBy(id => id, StringComparer.Ordinal).ToList();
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
    public WorkflowBrickMetadata? Brick { get; set; }
}

public sealed class CompiledWorkflowStep
{
    public string Id { get; set; } = string.Empty;
    public string LocalStepId { get; set; } = string.Empty;
    public string? Title { get; set; }
    public string? Description { get; set; }
    public WorkflowStepKind Kind { get; set; }
    public string? When { get; set; }
    public string SourceWorkflowId { get; set; } = string.Empty;

    public string? SubflowInstanceId { get; set; }
    public string? SubflowDomainId { get; set; }
    public List<string> SubflowStack { get; set; } = [];

    // Loop bounds
    public int? MaxIterations { get; set; }
    public string? MaxIterationsTemplate { get; set; }
    public string? OnMaxIterations { get; set; }
    public bool IsSyntheticRetryGate { get; set; }
    public bool AutoConvergeAtMaxIterations { get; set; }
    public string? AutoConvergeAtMaxIterationsTemplate { get; set; }

    // Checkpoints, diff injection & host resource lock
    public WorkflowCheckpointMode Checkpoint { get; set; } = WorkflowCheckpointMode.None;
    public string? CheckpointLabel { get; set; }
    public WorkflowDiffMode IncludeDiff { get; set; } = WorkflowDiffMode.None;
    public string? IncludeDiffTemplate { get; set; }
    public int DiffMaxBytes { get; set; } = WorkflowLimits.DefaultDiffMaxBytes;
    public string? ResourceLock { get; set; }

    // Parallel fan-out properties
    public WorkflowParallelJoinMode JoinMode { get; set; } = WorkflowParallelJoinMode.All;
    public bool SkipPassedBranches { get; set; }
    public string? SkipPassedBranchesTemplate { get; set; }
    public List<CompiledWorkflowParallelBranch> ParallelBranches { get; set; } = [];

    // Agent properties
    public WorkflowWorkspaceMode Workspace { get; set; } = WorkflowWorkspaceMode.Inherit;
    public WorkflowSessionMode Session { get; set; } = WorkflowSessionMode.Reuse;
    public string? SessionKey { get; set; }
    public int? MaxSlotReuseTurns { get; set; }
    public WorkflowSessionLocalFallback SessionLocalFallback { get; set; } = WorkflowSessionLocalFallback.SameSession;
    public string? Adapter { get; set; }
    public string? Model { get; set; }
    public string? Prompt { get; set; }
    public List<string> SkillRefs { get; set; } = [];
    public List<string> DefaultSkillRefs { get; set; } = [];
    public List<string> DynamicSkillRefTemplates { get; set; } = [];
    public List<string> DefaultDynamicSkillRefTemplates { get; set; } = [];
    public CompiledWorkflowKnowledgeConfig? Knowledge { get; set; }
    public WorkflowEvidenceKind EvidenceKind { get; set; } = WorkflowEvidenceKind.None;
    public WorkflowGovernanceBridge GovernanceBridge { get; set; } = WorkflowGovernanceBridge.None;
    public string? GovernanceBridgeEnabled { get; set; }
    public bool PreserveProposedScopes { get; set; }
    public List<WorkflowArtifactSpec> Outputs { get; set; } = [];
    public CompiledWorkflowExitConditions? ExitConditions { get; set; }
    public string? Next { get; set; }
    public bool StartsNewRound { get; set; }

    // Approval properties
    public WorkflowApprovalMode ApprovalMode { get; set; } = WorkflowApprovalMode.RequiredHuman;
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
    public string? CheckPreset { get; set; }
    public WorkflowCheckSpec? Check { get; set; }
    public WorkflowCheckMatchMode CheckMatch { get; set; } = WorkflowCheckMatchMode.All;
    public List<CompiledWorkflowCheckItem> Checks { get; set; } = [];
    public string? OnPass { get; set; }
    public string? OnFail { get; set; }

    // Decision properties
    public List<WorkflowDecisionBranch> Branches { get; set; } = [];

    // Deliver / Publish properties
    public WorkflowDeliverMode? DeliverMode { get; set; }
    public WorkflowPublishMode? PublishMode { get; set; }
    public string? TargetBranch { get; set; }
    public bool PushBranch { get; set; }
    public string? RemoteBranch { get; set; }
    public string? SummaryTemplate { get; set; }
    public string? WalkthroughPath { get; set; }
    public string? OnMergeFail { get; set; }

    public List<CompiledWorkflowEdge> OutgoingEdges { get; set; } = [];
}

public sealed class CompiledWorkflowSkill
{
    public string CanonicalRef { get; set; } = string.Empty;
    public string BareId { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public List<string> Tags { get; set; } = [];
    public string DiscoverySource { get; set; } = string.Empty;
    public string ContentSha256 { get; set; } = string.Empty;
    public int ByteLength { get; set; }
    /// <summary>
    /// 领域知识 Markdown 正文（严格字面量冻结，绝不执行 {{...}} 模板展开）。
    /// </summary>
    public string Content { get; set; } = string.Empty;
}

public sealed class CompiledWorkflowContextPrefix
{
    public List<string> Files { get; set; } = [];
    public int MaxBytes { get; set; } = WorkflowLimits.DefaultContextPrefixMaxBytes;
    public bool IncludeMissingHint { get; set; } = true;
}

public sealed class CompiledWorkflowBudgets
{
    public string? MaxTotalTokensTemplate { get; set; }
    public string? MaxEstimatedCostUsdTemplate { get; set; }
    public long? MaxTotalTokens { get; set; }
    public decimal? MaxEstimatedCostUsd { get; set; }
    public string? OnBudgetExceeded { get; set; }
}

public sealed class CompiledWorkflowParallelBranch
{
    public string BranchId { get; set; } = string.Empty;
    public string CompiledBranchId { get; set; } = string.Empty;
    public string ParentStepId { get; set; } = string.Empty;
    public string? Title { get; set; }
    public string? Description { get; set; }
    public string? When { get; set; }
    public string SourceWorkflowId { get; set; } = string.Empty;
    public string? SubflowInstanceId { get; set; }
    public string? SubflowDomainId { get; set; }
    public List<string> SubflowStack { get; set; } = [];
    public WorkflowWorkspaceMode Workspace { get; set; } = WorkflowWorkspaceMode.ReadOnly;
    public WorkflowSessionMode Session { get; set; } = WorkflowSessionMode.Fresh;
    public string? SessionKey { get; set; }
    public int? MaxSlotReuseTurns { get; set; }
    public WorkflowSessionLocalFallback SessionLocalFallback { get; set; } = WorkflowSessionLocalFallback.Subagent;
    public string? Adapter { get; set; }
    public string? Model { get; set; }
    public string? Prompt { get; set; }
    public List<string> SkillRefs { get; set; } = [];
    public List<string> DefaultSkillRefs { get; set; } = [];
    public List<string> DynamicSkillRefTemplates { get; set; } = [];
    public List<string> DefaultDynamicSkillRefTemplates { get; set; } = [];
    public CompiledWorkflowKnowledgeConfig? Knowledge { get; set; }
    public WorkflowEvidenceKind EvidenceKind { get; set; } = WorkflowEvidenceKind.None;
    public WorkflowGovernanceBridge GovernanceBridge { get; set; } = WorkflowGovernanceBridge.None;
    public string? GovernanceBridgeEnabled { get; set; }
    public List<WorkflowArtifactSpec> Outputs { get; set; } = [];
    public CompiledWorkflowExitConditions? ExitConditions { get; set; }
    public WorkflowDiffMode IncludeDiff { get; set; } = WorkflowDiffMode.None;
    public string? IncludeDiffTemplate { get; set; }
    public int DiffMaxBytes { get; set; } = WorkflowLimits.DefaultDiffMaxBytes;

    public CompiledWorkflowStep ToSyntheticAgentStep(string? parentNextStepId = null)
    {
        return new CompiledWorkflowStep
        {
            Id = CompiledBranchId,
            LocalStepId = BranchId,
            Title = Title ?? BranchId,
            Description = Description,
            Kind = WorkflowStepKind.Agent,
            When = When,
            SourceWorkflowId = SourceWorkflowId,
            SubflowInstanceId = SubflowInstanceId,
            SubflowDomainId = SubflowDomainId,
            SubflowStack = [.. SubflowStack],
            Workspace = Workspace,
            Session = Session,
            SessionKey = SessionKey,
            MaxSlotReuseTurns = MaxSlotReuseTurns,
            SessionLocalFallback = SessionLocalFallback,
            Adapter = Adapter,
            Model = Model,
            Prompt = Prompt,
            SkillRefs = [.. SkillRefs],
            DefaultSkillRefs = [.. DefaultSkillRefs],
            DynamicSkillRefTemplates = [.. DynamicSkillRefTemplates],
            DefaultDynamicSkillRefTemplates = [.. DefaultDynamicSkillRefTemplates],
            Knowledge = Knowledge,
            EvidenceKind = EvidenceKind,
            GovernanceBridge = GovernanceBridge,
            GovernanceBridgeEnabled = GovernanceBridgeEnabled,
            Outputs = [.. Outputs],
            ExitConditions = ExitConditions,
            IncludeDiff = IncludeDiff,
            IncludeDiffTemplate = IncludeDiffTemplate,
            DiffMaxBytes = DiffMaxBytes,
            Next = parentNextStepId
        };
    }
}

public sealed class CompiledWorkflowKnowledgeConfig
{
    public bool Enabled { get; set; }
    public string SourceKind { get; set; } = "lesson";
    public string? Category { get; set; }
    public string Scope { get; set; } = "repo";
    public string Mode { get; set; } = "search";
    public int MaxItems { get; set; } = WorkflowLimits.DefaultKnowledgeMaxItems;
    public int MaxBytes { get; set; } = WorkflowLimits.DefaultKnowledgeMaxBytes;
    public string? Query { get; set; }
}

public sealed class CompiledWorkflowCheckItem
{
    public WorkflowCheckKind Kind { get; set; }
    public string? Description { get; set; }
    public string? When { get; set; }
    public string? ArtifactPath { get; set; }
    public string? PathScope { get; set; }
    public bool NonEmpty { get; set; } = true;
    public long? MinBytes { get; set; }
    public long? MaxBytes { get; set; }
    public string? ContainsRegex { get; set; }
    public string? NotContainsRegex { get; set; }
    public List<string> RequiredJsonKeys { get; set; } = [];
    public List<string> RequiredJsonArrayKeys { get; set; } = [];
    public string? VerdictField { get; set; }
    public List<string> PassValues { get; set; } = [];
    public List<string> FailValues { get; set; } = [];
    public int? MaxBlockingFindings { get; set; }
    public string? AgainstStepId { get; set; }
    public List<string> StepIds { get; set; } = [];
    public bool RequireDistinctReviewers { get; set; } = true;
    public bool RequireCandidateMatch { get; set; } = true;
    public string? RequireCandidateMatchMode { get; set; }
    public string? VerifyPreset { get; set; }
    public string? Expression { get; set; }
}

public sealed class CompiledWorkflowExitConditions
{
    public WorkflowCheckMatchMode Match { get; set; } = WorkflowCheckMatchMode.All;
    public int MaxRejections { get; set; } = WorkflowLimits.DefaultMaxExitConditionRejections;
    public List<CompiledWorkflowCheckItem> Checks { get; set; } = [];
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
    public bool StartsNewRound { get; set; }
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
    string Mermaid,
    IReadOnlyList<WorkflowGraphSubflowDomainPreview>? SubflowDomains = null,
    IReadOnlyList<string>? TerminalTargets = null,
    int NodeCount = 0,
    int EdgeCount = 0,
    int SubflowDomainCount = 0,
    int LoopBoundaryCount = 0,
    CompiledWorkflowBudgets? Budgets = null,
    CompiledWorkflowContextPrefix? ContextPrefix = null);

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
    string? OnMaxIterations,
    string? LocalStepId = null,
    string? Title = null,
    IReadOnlyList<string>? SubflowStack = null,
    bool IsEntry = false,
    bool IsTerminal = false,
    WorkflowEvidenceKind EvidenceKind = WorkflowEvidenceKind.None,
    WorkflowGovernanceBridge GovernanceBridge = WorkflowGovernanceBridge.None,
    int InDegree = 0,
    int OutDegree = 0,
    WorkflowPublishMode? PublishMode = null,
    string? When = null,
    WorkflowParallelJoinMode? JoinMode = null,
    IReadOnlyList<string>? ParallelBranchIds = null,
    WorkflowCheckpointMode? Checkpoint = null,
    WorkflowDiffMode? IncludeDiff = null,
    string? ResourceLock = null);

public sealed record WorkflowGraphPreviewEdge(
    string FromStepId,
    string ToStepId,
    WorkflowEdgeKind Kind,
    string? BranchName,
    WorkflowDecisionRole? DecisionRole,
    bool IsLoopEdge,
    bool IsBoundedLoopEdge,
    bool CrossesSubflowExit,
    string? SourceSubflowExit = null,
    bool IsTerminalTarget = false,
    int? MaxIterations = null,
    bool StartsNewRound = false);

public sealed record WorkflowGraphLoopBoundary(
    string StepId,
    string? SubflowDomainId,
    int MaxIterations,
    string? OnMaxIterations,
    string? LoopKey = null,
    IReadOnlyList<string>? BoundedEdgeTargets = null,
    IReadOnlyList<string>? CycleStepIds = null);

public sealed record WorkflowGraphSubflowDomainPreview(
    string DomainId,
    string? ParentDomainId,
    string SubflowRef,
    string EntryStepId,
    IReadOnlyList<string> StepIds,
    IReadOnlyDictionary<string, string> ExitMappings);

public sealed record WorkflowCompileResult(
    bool Succeeded,
    CompiledWorkflowGraph? Graph,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics)
{
    public IReadOnlyList<WorkflowDiagnostic> Errors => Diagnostics.Where(d => !d.IsWarning).ToList();
    public IReadOnlyList<WorkflowDiagnostic> Warnings => Diagnostics.Where(d => d.IsWarning).ToList();
}
