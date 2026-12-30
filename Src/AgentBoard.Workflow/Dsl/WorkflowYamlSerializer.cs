using System.Collections;
using System.Text;
using YamlDotNet.Core;
using YamlDotNet.Core.Events;
using YamlDotNet.Core.Tokens;
using YamlDotNet.Serialization;
using YamlDotNet.Serialization.EventEmitters;
using YamlDotNet.Serialization.NamingConventions;
using YamlDotNet.Serialization.ObjectGraphVisitors;
using YamlDotNet.Serialization.TypeInspectors;

namespace AgentBoard.Workflow.Dsl;

/// <summary>
/// 规范化工作流 YAML 序列化器：保持稳定语义字段顺序、按 kind 输出共享 mode、
/// 省略默认值与空集合、将多行文本输出为 YAML 字面块标量（|），并提供准确的 YAML 注释检测。
/// </summary>
public static class WorkflowYamlSerializer
{
    private static readonly ISerializer Serializer = BuildSerializer();

    private static ISerializer BuildSerializer()
    {
        SerializerBuilder builder = new SerializerBuilder()
            .WithNamingConvention(CamelCaseNamingConvention.Instance)
            .WithIndentedSequences()
            .WithNewLine("\n")
            .DisableAliases()
            .WithTypeInspector(inner => new CanonicalWorkflowTypeInspector(inner), s => s.OnTop())
            .WithEmissionPhaseObjectGraphVisitor(args => new CanonicalWorkflowObjectGraphVisitor(args.InnerVisitor))
            .WithEventEmitter(next => new LiteralMultilineStringEventEmitter(next));

        foreach (IYamlTypeConverter converter in WorkflowYamlParser.EnumConverters)
        {
            builder.WithTypeConverter(converter);
        }

        return builder.Build();
    }

    public static string Serialize(WorkflowDefinition definition)
    {
        ArgumentNullException.ThrowIfNull(definition);

        WorkflowDefinition normalized = NormalizeForSerialization(definition);
        using StringWriter writer = new() { NewLine = "\n" };
        Serializer.Serialize(writer, normalized);
        string yaml = writer.ToString();
        if (yaml.Contains('\r'))
        {
            yaml = yaml.Replace("\r\n", "\n", StringComparison.Ordinal).Replace('\r', '\n');
        }

        return yaml;
    }

    /// <summary>
    /// 检测 YAML 文本中是否包含真正的 YAML 注释（自动忽略 | / > 块标量内部的 # Markdown 标题以及引号内的 #）。
    /// </summary>
    public static bool HasYamlComments(string? yamlContent)
    {
        if (string.IsNullOrWhiteSpace(yamlContent))
        {
            return false;
        }

        try
        {
            using StringReader reader = new(yamlContent);
            Scanner scanner = new(reader, skipComments: false);
            while (scanner.MoveNext())
            {
                if (scanner.Current is YamlDotNet.Core.Tokens.Comment)
                {
                    return true;
                }
            }

            return false;
        }
        catch (YamlException)
        {
            return HasYamlCommentsFallback(yamlContent);
        }
    }

    private static bool HasYamlCommentsFallback(string yamlContent)
    {
        string normalized = yamlContent.Replace("\r\n", "\n", StringComparison.Ordinal).Replace('\r', '\n');
        string[] lines = normalized.Split('\n');

        bool inBlockScalar = false;
        int blockParentIndent = -1;
        int? blockContentIndent = null;

        foreach (string line in lines)
        {
            int indent = CountLeadingSpaces(line);
            bool isBlank = indent == line.Length;

            if (inBlockScalar)
            {
                if (isBlank)
                {
                    continue;
                }

                if (blockContentIndent.HasValue)
                {
                    if (indent >= blockContentIndent.Value)
                    {
                        continue;
                    }

                    inBlockScalar = false;
                    blockParentIndent = -1;
                    blockContentIndent = null;
                }
                else
                {
                    if (indent > blockParentIndent)
                    {
                        blockContentIndent = indent;
                        continue;
                    }

                    inBlockScalar = false;
                    blockParentIndent = -1;
                    blockContentIndent = null;
                }
            }

            if (isBlank)
            {
                continue;
            }

            bool inSingleQuote = false;
            bool inDoubleQuote = false;
            bool escaped = false;
            int commentIndex = -1;

            for (int i = 0; i < line.Length; i++)
            {
                char ch = line[i];
                if (inDoubleQuote)
                {
                    if (escaped)
                    {
                        escaped = false;
                    }
                    else if (ch == '\\')
                    {
                        escaped = true;
                    }
                    else if (ch == '"')
                    {
                        inDoubleQuote = false;
                    }
                    continue;
                }

                if (inSingleQuote)
                {
                    if (ch == '\'')
                    {
                        if (i + 1 < line.Length && line[i + 1] == '\'')
                        {
                            i++;
                        }
                        else
                        {
                            inSingleQuote = false;
                        }
                    }
                    continue;
                }

                if (ch == '\'')
                {
                    inSingleQuote = true;
                    continue;
                }

                if (ch == '"')
                {
                    inDoubleQuote = true;
                    continue;
                }

                if (ch == '#' && (i == 0 || char.IsWhiteSpace(line[i - 1])))
                {
                    commentIndex = i;
                    break;
                }
            }

            if (commentIndex >= 0)
            {
                return true;
            }

            // Detect block scalar header (e.g. `prompt: |`, `description: >-`, `- |`)
            string trimmedEnd = line.TrimEnd();
            if (IsBlockScalarHeader(trimmedEnd))
            {
                inBlockScalar = true;
                blockParentIndent = indent;
                blockContentIndent = null;
            }
        }

        return false;
    }

    private static int CountLeadingSpaces(string line)
    {
        int count = 0;
        while (count < line.Length && line[count] == ' ')
        {
            count++;
        }

        return count;
    }

    private static bool IsBlockScalarHeader(string trimmedEnd)
    {
        if (string.IsNullOrEmpty(trimmedEnd))
        {
            return false;
        }

        int i = trimmedEnd.Length - 1;
        while (i >= 0 && (trimmedEnd[i] is '+' or '-' || char.IsAsciiDigit(trimmedEnd[i])))
        {
            i--;
        }

        if (i < 0 || trimmedEnd[i] is not ('|' or '>'))
        {
            return false;
        }

        return i == 0 || char.IsWhiteSpace(trimmedEnd[i - 1]) || trimmedEnd[i - 1] == ':';
    }

    private static WorkflowDefinition NormalizeForSerialization(WorkflowDefinition source)
    {
        Dictionary<string, WorkflowInputSpec> inputs = new(StringComparer.Ordinal);
        if (source.Inputs is not null)
        {
            foreach ((string key, WorkflowInputSpec? spec) in source.Inputs)
            {
                if (string.IsNullOrWhiteSpace(key) || spec is null)
                {
                    continue;
                }

                inputs[key.Trim()] = new WorkflowInputSpec
                {
                    Type = string.IsNullOrWhiteSpace(spec.Type) ? "string" : spec.Type.Trim(),
                    Required = spec.Required,
                    Default = spec.Default is null ? null : NormalizeLineEndings(spec.Default),
                    Description = NullIfWhiteSpace(NormalizeLineEndingsNullable(spec.Description))
                };
            }
        }

        List<string> exits = source.Exits?
            .Where(e => !string.IsNullOrWhiteSpace(e))
            .Select(e => e.Trim())
            .ToList() ?? [];

        WorkflowDefaultsSpec? normalizedDefaults = NormalizeDefaults(source.Defaults);
        WorkflowContextPrefixSpec? normalizedContextPrefix = NormalizeContextPrefix(source.ContextPrefix);
        WorkflowBudgetsSpec? normalizedBudgets = NormalizeBudgets(source.Budgets);
        WorkflowBrickMetadata? normalizedBrick = NormalizeBrick(source.Brick);

        List<WorkflowStepDefinition> steps = source.Steps?
            .Where(s => s is not null)
            .Select(NormalizeStep)
            .ToList() ?? [];

        return new WorkflowDefinition
        {
            SchemaVersion = source.SchemaVersion <= 0 ? 1 : source.SchemaVersion,
            Id = source.Id?.Trim() ?? string.Empty,
            Name = source.Name?.Trim() ?? string.Empty,
            Description = NormalizeLineEndings(source.Description ?? string.Empty),
            Kind = source.Kind,
            Entry = source.Entry?.Trim() ?? string.Empty,
            MaxTotalSteps = source.MaxTotalSteps,
            Brick = normalizedBrick,
            Inputs = inputs,
            Exits = exits,
            ContextPrefix = normalizedContextPrefix,
            Budgets = normalizedBudgets,
            Defaults = normalizedDefaults,
            Steps = steps
        };
    }

    private static WorkflowBrickMetadata? NormalizeBrick(WorkflowBrickMetadata? brick)
    {
        if (brick is null)
        {
            return null;
        }

        return new WorkflowBrickMetadata
        {
            Enabled = brick.Enabled,
            Phase = NullIfWhiteSpace(brick.Phase?.Trim()),
            Tags = brick.Tags?.Where(t => !string.IsNullOrWhiteSpace(t)).Select(t => t.Trim()).Distinct(StringComparer.OrdinalIgnoreCase).ToList() ?? [],
            Capabilities = brick.Capabilities?.Where(c => !string.IsNullOrWhiteSpace(c)).Select(c => c.Trim()).Distinct(StringComparer.OrdinalIgnoreCase).ToList() ?? [],
            CompatibleCarriers = brick.CompatibleCarriers?.Where(c => !string.IsNullOrWhiteSpace(c)).Select(c => c.Trim()).Distinct(StringComparer.OrdinalIgnoreCase).ToList() ?? [],
            WorkspaceRequirement = NullIfWhiteSpace(brick.WorkspaceRequirement?.Trim()),
            LockedInputs = brick.LockedInputs?.Where(i => !string.IsNullOrWhiteSpace(i)).Select(i => i.Trim()).Distinct(StringComparer.Ordinal).ToList() ?? [],
            DefaultExitMap = NormalizeStringDictionary(brick.DefaultExitMap)
        };
    }

    private static WorkflowContextPrefixSpec? NormalizeContextPrefix(WorkflowContextPrefixSpec? spec)
    {
        if (spec is null)
        {
            return null;
        }

        List<string> files = spec.Files?
            .Where(f => !string.IsNullOrWhiteSpace(f))
            .Select(f => f.Trim())
            .ToList() ?? [];

        WorkflowContextPrefixSpec normalized = new()
        {
            Files = files,
            MaxBytes = spec.MaxBytes,
            IncludeMissingHint = spec.IncludeMissingHint
        };

        bool hasAny = normalized.Files.Count > 0
            || normalized.MaxBytes.HasValue
            || normalized.IncludeMissingHint.HasValue;
        return hasAny ? normalized : null;
    }

    private static WorkflowBudgetsSpec? NormalizeBudgets(WorkflowBudgetsSpec? spec)
    {
        if (spec is null)
        {
            return null;
        }

        WorkflowBudgetsSpec normalized = new()
        {
            MaxTotalTokens = NullIfWhiteSpace(spec.MaxTotalTokens),
            MaxEstimatedCostUsd = NullIfWhiteSpace(spec.MaxEstimatedCostUsd),
            OnBudgetExceeded = NullIfWhiteSpace(spec.OnBudgetExceeded)
        };

        bool hasAny = normalized.MaxTotalTokens is not null
            || normalized.MaxEstimatedCostUsd is not null
            || normalized.OnBudgetExceeded is not null;
        return hasAny ? normalized : null;
    }

    private static WorkflowDefaultsSpec? NormalizeDefaults(WorkflowDefaultsSpec? defaults)
    {
        if (defaults is null)
        {
            return null;
        }

        List<string> skills = defaults.Skills?
            .Where(s => !string.IsNullOrWhiteSpace(s))
            .Select(s => s.Trim())
            .ToList() ?? [];
        WorkflowKnowledgeSpec? knowledge = NormalizeKnowledge(defaults.Knowledge);

        WorkflowDefaultsSpec normalized = new()
        {
            Adapter = NullIfWhiteSpace(defaults.Adapter),
            Model = NullIfWhiteSpace(defaults.Model),
            Workspace = defaults.Workspace,
            Session = defaults.Session,
            SessionLocalFallback = defaults.SessionLocalFallback,
            MaxSlotReuseTurns = defaults.MaxSlotReuseTurns,
            VerifyPreset = NullIfWhiteSpace(defaults.VerifyPreset),
            Skills = skills,
            Knowledge = knowledge
        };

        bool hasAny = normalized.Adapter is not null
            || normalized.Model is not null
            || normalized.Workspace.HasValue
            || normalized.Session.HasValue
            || normalized.SessionLocalFallback.HasValue
            || normalized.MaxSlotReuseTurns.HasValue
            || normalized.VerifyPreset is not null
            || normalized.Skills.Count > 0
            || normalized.Knowledge is not null;

        return hasAny ? normalized : null;
    }

    private static WorkflowKnowledgeSpec? NormalizeKnowledge(WorkflowKnowledgeSpec? knowledge)
    {
        if (knowledge is null)
        {
            return null;
        }

        WorkflowKnowledgeSpec normalized = new()
        {
            Enabled = knowledge.Enabled,
            SourceKind = NullIfWhiteSpace(knowledge.SourceKind),
            Category = NullIfWhiteSpace(knowledge.Category),
            Scope = NullIfWhiteSpace(knowledge.Scope),
            Mode = NullIfWhiteSpace(knowledge.Mode),
            MaxItems = knowledge.MaxItems,
            MaxBytes = knowledge.MaxBytes,
            Query = NullIfWhiteSpace(NormalizeLineEndingsNullable(knowledge.Query))
        };

        bool hasAny = normalized.Enabled.HasValue
            || normalized.SourceKind is not null
            || normalized.Category is not null
            || normalized.Scope is not null
            || normalized.Mode is not null
            || normalized.MaxItems.HasValue
            || normalized.MaxBytes.HasValue
            || normalized.Query is not null;

        return hasAny ? normalized : null;
    }

    private static WorkflowStepDefinition NormalizeStep(WorkflowStepDefinition step)
    {
        string? normalizedMode = step.Kind switch
        {
            WorkflowStepKind.Verify => ResolveStepMode(step.Mode, step.VerifyMode),
            WorkflowStepKind.Deliver => ResolveStepMode(step.Mode, step.DeliverMode),
            WorkflowStepKind.Publish => ResolveStepMode(step.Mode, step.PublishMode),
            _ => NullIfWhiteSpace(step.Mode)
        };

        List<WorkflowArtifactSpec> outputs = step.Outputs?
            .Where(o => o is not null)
            .Select(o => new WorkflowArtifactSpec
            {
                Path = o.Path?.Trim() ?? string.Empty,
                Required = o.Required,
                Role = NullIfWhiteSpace(o.Role),
                Description = NullIfWhiteSpace(NormalizeLineEndingsNullable(o.Description))
            })
            .ToList() ?? [];

        List<WorkflowCheckItemSpec> checks = NormalizeCheckItems(step.Checks);

        string? normalizedMaxIterTemplate = NullIfWhiteSpace(step.MaxIterationsTemplate);
        string? normalizedSkipPassedTemplate = NullIfWhiteSpace(step.SkipPassedBranchesTemplate);
        string? normalizedAutoConvergeTemplate = NullIfWhiteSpace(step.AutoConvergeAtMaxIterationsTemplate);

        return new WorkflowStepDefinition
        {
            Id = step.Id?.Trim() ?? string.Empty,
            Title = NullIfWhiteSpace(step.Title),
            Kind = step.Kind,
            Description = NullIfWhiteSpace(NormalizeLineEndingsNullable(step.Description)),
            When = NullIfWhiteSpace(step.When),
            MaxIterations = normalizedMaxIterTemplate is not null ? null : step.MaxIterations,
            MaxIterationsTemplate = normalizedMaxIterTemplate,
            OnMaxIterations = NullIfWhiteSpace(step.OnMaxIterations),
            IsSyntheticRetryGate = step.IsSyntheticRetryGate,
            AutoConvergeAtMaxIterations = normalizedAutoConvergeTemplate is not null ? false : step.AutoConvergeAtMaxIterations,
            AutoConvergeAtMaxIterationsTemplate = normalizedAutoConvergeTemplate,
            Checkpoint = step.Checkpoint == WorkflowCheckpointMode.None ? null : step.Checkpoint,
            CheckpointLabel = NullIfWhiteSpace(step.CheckpointLabel),
            IncludeDiff = NormalizeIncludeDiff(step.IncludeDiff),
            DiffMaxBytes = step.DiffMaxBytes,
            ResourceLock = NullIfWhiteSpace(step.ResourceLock),
            JoinMode = step.Kind == WorkflowStepKind.Parallel && step.JoinMode.HasValue && step.JoinMode.Value != WorkflowParallelJoinMode.All
                ? step.JoinMode
                : null,
            SkipPassedBranches = normalizedSkipPassedTemplate is not null ? false : step.SkipPassedBranches,
            SkipPassedBranchesTemplate = normalizedSkipPassedTemplate,
            ParallelBranches = step.ParallelBranches?
                .Where(b => b is not null)
                .Select(NormalizeParallelBranch)
                .ToList() ?? [],
            Workspace = step.Workspace,
            Session = step.Session,
            SessionKey = NullIfWhiteSpace(step.SessionKey),
            MaxSlotReuseTurns = step.MaxSlotReuseTurns,
            SessionLocalFallback = step.SessionLocalFallback,
            Adapter = NullIfWhiteSpace(step.Adapter),
            Model = NullIfWhiteSpace(step.Model),
            Prompt = NullIfWhiteSpace(NormalizeLineEndingsNullable(step.Prompt)),
            PromptFile = NullIfWhiteSpace(step.PromptFile),
            Skills = step.Skills?.Where(s => !string.IsNullOrWhiteSpace(s)).Select(s => s.Trim()).ToList() ?? [],
            Knowledge = NormalizeKnowledge(step.Knowledge),
            EvidenceKind = step.EvidenceKind == WorkflowEvidenceKind.None ? null : step.EvidenceKind,
            GovernanceBridge = step.GovernanceBridge == WorkflowGovernanceBridge.None ? null : step.GovernanceBridge,
            GovernanceBridgeEnabled = NullIfWhiteSpace(step.GovernanceBridgeEnabled),
            PreserveProposedScopes = step.PreserveProposedScopes,
            Outputs = outputs,
            ExitConditions = NormalizeExitConditions(step.ExitConditions),
            Next = NullIfWhiteSpace(step.Next),
            StartsNewRound = step.StartsNewRound,
            ApprovalMode = NormalizeApprovalMode(step.Kind, step.ApprovalMode),
            ArtifactPaths = step.ArtifactPaths?.Where(p => !string.IsNullOrWhiteSpace(p)).Select(p => p.Trim()).ToList() ?? [],
            OnApprove = NullIfWhiteSpace(step.OnApprove),
            OnReject = NullIfWhiteSpace(step.OnReject),
            RequireNoteOnReject = step.RequireNoteOnReject,
            Mode = normalizedMode,
            VerifyMode = null,
            VerifyPreset = NullIfWhiteSpace(step.VerifyPreset),
            TestTarget = NullIfWhiteSpace(step.TestTarget),
            Filter = NullIfWhiteSpace(step.Filter),
            Command = NullIfWhiteSpace(NormalizeLineEndingsNullable(step.Command)),
            Executable = NullIfWhiteSpace(step.Executable),
            Args = step.Args?.Where(a => a is not null).ToList() ?? [],
            WorkingDirectory = NullIfWhiteSpace(step.WorkingDirectory),
            TimeoutSeconds = step.TimeoutSeconds,
            RequireCleanCandidate = step.RequireCleanCandidate,
            CheckPreset = NullIfWhiteSpace(step.CheckPreset),
            Check = NormalizeCheckSpec(step.Check),
            Match = NullIfWhiteSpace(step.Match),
            Checks = checks,
            OnPass = NullIfWhiteSpace(step.OnPass),
            OnFail = NullIfWhiteSpace(step.OnFail),
            Branches = step.Branches?
                .Where(b => b is not null)
                .Select(b => new WorkflowDecisionBranch
                {
                    Name = b.Name?.Trim() ?? string.Empty,
                    Target = b.Target?.Trim() ?? string.Empty,
                    Role = b.Role,
                    CountsTowardLoop = b.CountsTowardLoop,
                    StartsNewRound = b.StartsNewRound,
                    Description = NullIfWhiteSpace(NormalizeLineEndingsNullable(b.Description))
                })
                .ToList() ?? [],
            DeliverMode = null,
            PublishMode = null,
            TargetBranch = NullIfWhiteSpace(step.TargetBranch),
            PushBranch = step.PushBranch,
            RemoteBranch = NullIfWhiteSpace(step.RemoteBranch),
            SummaryTemplate = NullIfWhiteSpace(NormalizeLineEndingsNullable(step.SummaryTemplate)),
            WalkthroughPath = NullIfWhiteSpace(step.WalkthroughPath),
            OnMergeFail = NullIfWhiteSpace(step.OnMergeFail),
            Uses = NullIfWhiteSpace(step.Uses),
            With = NormalizeStringDictionary(step.With),
            Exits = NormalizeStringDictionary(step.Exits)
        };
    }

    private static WorkflowParallelBranchDefinition NormalizeParallelBranch(WorkflowParallelBranchDefinition branch)
    {
        List<WorkflowArtifactSpec> outputs = branch.Outputs?
            .Where(o => o is not null)
            .Select(o => new WorkflowArtifactSpec
            {
                Path = o.Path?.Trim() ?? string.Empty,
                Required = o.Required,
                Role = NullIfWhiteSpace(o.Role),
                Description = NullIfWhiteSpace(NormalizeLineEndingsNullable(o.Description))
            })
            .ToList() ?? [];

        return new WorkflowParallelBranchDefinition
        {
            Id = branch.Id?.Trim() ?? string.Empty,
            Title = NullIfWhiteSpace(branch.Title),
            Description = NullIfWhiteSpace(NormalizeLineEndingsNullable(branch.Description)),
            When = NullIfWhiteSpace(branch.When),
            Workspace = branch.Workspace,
            Session = branch.Session,
            SessionKey = NullIfWhiteSpace(branch.SessionKey),
            MaxSlotReuseTurns = branch.MaxSlotReuseTurns,
            SessionLocalFallback = branch.SessionLocalFallback,
            Adapter = NullIfWhiteSpace(branch.Adapter),
            Model = NullIfWhiteSpace(branch.Model),
            Prompt = NullIfWhiteSpace(NormalizeLineEndingsNullable(branch.Prompt)),
            PromptFile = NullIfWhiteSpace(branch.PromptFile),
            Skills = branch.Skills?.Where(s => !string.IsNullOrWhiteSpace(s)).Select(s => s.Trim()).ToList() ?? [],
            Knowledge = NormalizeKnowledge(branch.Knowledge),
            EvidenceKind = branch.EvidenceKind == WorkflowEvidenceKind.None ? null : branch.EvidenceKind,
            GovernanceBridge = branch.GovernanceBridge == WorkflowGovernanceBridge.None ? null : branch.GovernanceBridge,
            GovernanceBridgeEnabled = NullIfWhiteSpace(branch.GovernanceBridgeEnabled),
            Outputs = outputs,
            ExitConditions = NormalizeExitConditions(branch.ExitConditions),
            IncludeDiff = NormalizeIncludeDiff(branch.IncludeDiff),
            DiffMaxBytes = branch.DiffMaxBytes
        };
    }

    private static string? NormalizeApprovalMode(WorkflowStepKind kind, string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        string trimmed = raw.Trim();
        if (WorkflowCompiler.TryParseApprovalMode(trimmed, out WorkflowApprovalMode parsed))
        {
            if (kind == WorkflowStepKind.Approval && parsed == WorkflowApprovalMode.RequiredHuman)
            {
                return null;
            }

            return SnakeCaseEnumYamlConverter<WorkflowApprovalMode>.ToSnakeCase(parsed.ToString());
        }

        return trimmed;
    }

    private static string? NormalizeIncludeDiff(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        string trimmed = raw.Trim();
        if (string.Equals(trimmed, "none", StringComparison.OrdinalIgnoreCase))
        {
            return null;
        }

        if (trimmed.Equals("round", StringComparison.OrdinalIgnoreCase))
        {
            return "round";
        }

        if (trimmed.Equals("cumulative", StringComparison.OrdinalIgnoreCase))
        {
            return "cumulative";
        }

        if (trimmed.Equals("since_last_review", StringComparison.OrdinalIgnoreCase)
            || trimmed.Equals("sincelastreview", StringComparison.OrdinalIgnoreCase)
            || trimmed.Equals("since-last-review", StringComparison.OrdinalIgnoreCase))
        {
            return "since_last_review";
        }

        return trimmed;
    }
    private static WorkflowExitConditionsSpec? NormalizeExitConditions(WorkflowExitConditionsSpec? spec)
    {
        if (spec is null)
        {
            return null;
        }

        string? match = NullIfWhiteSpace(spec.Match);
        List<WorkflowCheckItemSpec> checks = NormalizeCheckItems(spec.Checks);
        if (match is null && !spec.MaxRejections.HasValue && checks.Count == 0)
        {
            return null;
        }

        return new WorkflowExitConditionsSpec
        {
            Match = match,
            MaxRejections = spec.MaxRejections,
            Checks = checks
        };
    }

    private static WorkflowCheckSpec? NormalizeCheckSpec(WorkflowCheckSpec? check)
    {
        if (check is null)
        {
            return null;
        }

        WorkflowCheckSpec normalized = new()
        {
            ArtifactPath = NullIfWhiteSpace(check.ArtifactPath),
            VerdictField = NullIfWhiteSpace(check.VerdictField),
            PassValues = check.PassValues?.Where(v => !string.IsNullOrWhiteSpace(v)).Select(v => v.Trim()).ToList() ?? [],
            FailValues = check.FailValues?.Where(v => !string.IsNullOrWhiteSpace(v)).Select(v => v.Trim()).ToList() ?? [],
            Expression = NullIfWhiteSpace(NormalizeLineEndingsNullable(check.Expression)),
            RequireCleanCandidate = check.RequireCleanCandidate,
            RequireCandidateMatch = check.RequireCandidateMatch,
            Match = NullIfWhiteSpace(check.Match),
            Checks = NormalizeCheckItems(check.Checks)
        };

        bool hasAny = normalized.ArtifactPath is not null
            || normalized.VerdictField is not null
            || normalized.PassValues.Count > 0
            || normalized.FailValues.Count > 0
            || normalized.Expression is not null
            || normalized.RequireCleanCandidate
            || normalized.RequireCandidateMatch
            || normalized.Match is not null
            || normalized.Checks.Count > 0;

        return hasAny ? normalized : null;
    }

    private static List<WorkflowCheckItemSpec> NormalizeCheckItems(IReadOnlyList<WorkflowCheckItemSpec>? items)
    {
        if (items is null || items.Count == 0)
        {
            return [];
        }

        return items
            .Where(i => i is not null)
            .Select(i => new WorkflowCheckItemSpec
            {
                Kind = i.Kind?.Trim() ?? string.Empty,
                Description = NullIfWhiteSpace(NormalizeLineEndingsNullable(i.Description)),
                When = NullIfWhiteSpace(i.When),
                ArtifactPath = NullIfWhiteSpace(i.ArtifactPath),
                PathScope = NullIfWhiteSpace(i.PathScope),
                NonEmpty = i.NonEmpty,
                MinBytes = i.MinBytes,
                MaxBytes = i.MaxBytes,
                ContainsRegex = NullIfWhiteSpace(i.ContainsRegex),
                NotContainsRegex = NullIfWhiteSpace(i.NotContainsRegex),
                RequiredJsonKeys = i.RequiredJsonKeys?.Where(k => !string.IsNullOrWhiteSpace(k)).Select(k => k.Trim()).ToList() ?? [],
                RequiredJsonArrayKeys = i.RequiredJsonArrayKeys?.Where(k => !string.IsNullOrWhiteSpace(k)).Select(k => k.Trim()).ToList() ?? [],
                VerdictField = NullIfWhiteSpace(i.VerdictField),
                PassValues = i.PassValues?.Where(v => !string.IsNullOrWhiteSpace(v)).Select(v => v.Trim()).ToList() ?? [],
                FailValues = i.FailValues?.Where(v => !string.IsNullOrWhiteSpace(v)).Select(v => v.Trim()).ToList() ?? [],
                MaxBlockingFindings = i.MaxBlockingFindings,
                AgainstStepId = NullIfWhiteSpace(i.AgainstStepId),
                StepIds = i.StepIds?.Where(s => !string.IsNullOrWhiteSpace(s)).Select(s => s.Trim()).ToList() ?? [],
                RequireDistinctReviewers = i.RequireDistinctReviewers,
                RequireCandidateMatch = i.RequireCandidateMatch,
                RequireCandidateMatchMode = NullIfWhiteSpace(i.RequireCandidateMatchMode),
                VerifyPreset = NullIfWhiteSpace(i.VerifyPreset),
                Expression = NullIfWhiteSpace(NormalizeLineEndingsNullable(i.Expression))
            })
            .ToList();
    }

    private static Dictionary<string, string> NormalizeStringDictionary(IReadOnlyDictionary<string, string>? source)
    {
        Dictionary<string, string> dict = new(StringComparer.Ordinal);
        if (source is null)
        {
            return dict;
        }

        foreach ((string key, string value) in source)
        {
            if (string.IsNullOrWhiteSpace(key))
            {
                continue;
            }

            dict[key.Trim()] = NormalizeLineEndings(value ?? string.Empty);
        }

        return dict;
    }

    private static string? ResolveStepMode<TEnum>(string? rawMode, TEnum? typedMode) where TEnum : struct, Enum
    {
        if (!string.IsNullOrWhiteSpace(rawMode))
        {
            string trimmed = rawMode.Trim();
            return SnakeCaseEnumYamlConverter<TEnum>.TryParse(trimmed, out TEnum parsed)
                ? SnakeCaseEnumYamlConverter<TEnum>.ToSnakeCase(parsed.ToString())
                : trimmed;
        }

        if (typedMode.HasValue)
        {
            return SnakeCaseEnumYamlConverter<TEnum>.ToSnakeCase(typedMode.Value.ToString());
        }

        return null;
    }

    private static string NormalizeLineEndings(string value)
    {
        return value.Contains('\r')
            ? value.Replace("\r\n", "\n", StringComparison.Ordinal).Replace('\r', '\n')
            : value;
    }

    private static string? NormalizeLineEndingsNullable(string? value)
    {
        return value is null ? null : NormalizeLineEndings(value);
    }

    private static string? NullIfWhiteSpace(string? value)
    {
        return string.IsNullOrWhiteSpace(value) ? null : value;
    }

    private sealed class CanonicalWorkflowTypeInspector : TypeInspectorSkeleton
    {
        private static readonly Dictionary<Type, string[]> PropertyOrders = new()
        {
            [typeof(WorkflowDefinition)] =
            [
                "schemaVersion", "id", "name", "description", "kind", "entry",
                "maxTotalSteps", "brick", "inputs", "exits", "contextPrefix", "budgets", "defaults", "steps"
            ],
            [typeof(WorkflowBrickMetadata)] =
            [
                "enabled", "phase", "tags", "capabilities", "compatibleCarriers",
                "workspaceRequirement", "lockedInputs", "defaultExitMap"
            ],
            [typeof(WorkflowContextPrefixSpec)] =
            [
                "files", "maxBytes", "includeMissingHint"
            ],
            [typeof(WorkflowBudgetsSpec)] =
            [
                "maxTotalTokens", "maxEstimatedCostUsd", "onBudgetExceeded"
            ],
            [typeof(WorkflowInputSpec)] =
            [
                "type", "required", "default", "description"
            ],
            [typeof(WorkflowDefaultsSpec)] =
            [
                "adapter", "model", "workspace", "session", "sessionLocalFallback", "maxSlotReuseTurns",
                "verifyPreset", "skills", "knowledge"
            ],
            [typeof(WorkflowKnowledgeSpec)] =
            [
                "enabled", "sourceKind", "category", "scope", "mode", "maxItems", "maxBytes", "query"
            ],
            [typeof(WorkflowArtifactSpec)] =
            [
                "path", "required", "role", "description"
            ],
            [typeof(WorkflowExitConditionsSpec)] =
            [
                "match", "maxRejections", "checks"
            ],
            [typeof(WorkflowCheckSpec)] =
            [
                "artifactPath", "verdictField", "passValues", "failValues", "expression",
                "requireCleanCandidate", "requireCandidateMatch", "match", "checks"
            ],
            [typeof(WorkflowCheckItemSpec)] =
            [
                "kind", "description", "when", "artifactPath", "pathScope", "nonEmpty", "minBytes", "maxBytes",
                "containsRegex", "notContainsRegex", "requiredJsonKeys", "requiredJsonArrayKeys", "verdictField", "passValues", "failValues",
                "maxBlockingFindings", "againstStepId", "stepIds", "requireDistinctReviewers",
                "requireCandidateMatch", "requireCandidateMatchMode", "verifyPreset", "expression"
            ],
            [typeof(WorkflowDecisionBranch)] =
            [
                "name", "target", "role", "countsTowardLoop", "startsNewRound", "description"
            ],
            [typeof(WorkflowParallelBranchDefinition)] =
            [
                "id", "title", "description", "when",
                "workspace", "session", "sessionKey", "maxSlotReuseTurns", "sessionLocalFallback", "adapter", "model",
                "skills", "knowledge", "evidenceKind", "governanceBridge", "governanceBridgeEnabled",
                "includeDiff", "diffMaxBytes",
                "promptFile", "prompt", "outputs", "exitConditions"
            ],
            [typeof(WorkflowStepDefinition)] =
            [
                "id", "title", "kind", "description", "when", "mode",
                "checkpoint", "checkpointLabel", "includeDiff", "diffMaxBytes", "resourceLock",
                "joinMode", "skipPassedBranches", "skipPassedBranchesTemplate", "parallelBranches",
                "workspace", "session", "sessionKey", "maxSlotReuseTurns", "sessionLocalFallback", "adapter", "model",
                "skills", "knowledge", "evidenceKind", "governanceBridge", "governanceBridgeEnabled", "preserveProposedScopes",
                "verifyPreset", "testTarget", "filter", "command", "executable", "args", "workingDirectory",
                "timeoutSeconds", "requireCleanCandidate", "checkPreset", "check", "match", "checks",
                "targetBranch", "pushBranch", "remoteBranch", "walkthroughPath", "summaryTemplate",
                "uses", "with", "exits",
                "approvalMode", "artifactPaths", "requireNoteOnReject",
                "promptFile", "prompt", "outputs", "exitConditions",
                "branches",
                "maxIterations", "maxIterationsTemplate", "onMaxIterations", "autoConvergeAtMaxIterations", "autoConvergeAtMaxIterationsTemplate", "next", "startsNewRound", "onApprove", "onReject", "onPass", "onFail", "onMergeFail"
            ]
        };

        private static readonly Dictionary<Type, HashSet<string>> ExcludedProperties = new()
        {
            [typeof(WorkflowStepDefinition)] = new(StringComparer.OrdinalIgnoreCase)
            {
                "verifyMode",
                "deliverMode",
                "publishMode"
            },
            [typeof(WorkflowDecisionBranch)] = new(StringComparer.OrdinalIgnoreCase)
            {
                "effectiveCountsTowardLoop"
            }
        };

        private readonly ITypeInspector _inner;

        public CanonicalWorkflowTypeInspector(ITypeInspector inner)
        {
            _inner = inner;
        }

        public override IEnumerable<IPropertyDescriptor> GetProperties(Type type, object? container)
        {
            IEnumerable<IPropertyDescriptor> props = _inner.GetProperties(type, container);

            if (ExcludedProperties.TryGetValue(type, out HashSet<string>? excluded))
            {
                props = props.Where(p => !excluded.Contains(p.Name));
            }

            if (PropertyOrders.TryGetValue(type, out string[]? order))
            {
                Dictionary<string, int> rank = new(StringComparer.OrdinalIgnoreCase);
                for (int i = 0; i < order.Length; i++)
                {
                    rank[order[i]] = i;
                }

                props = props
                    .Select((p, idx) => (Prop: p, Rank: rank.TryGetValue(p.Name, out int r) ? r : int.MaxValue, Index: idx))
                    .OrderBy(x => x.Rank)
                    .ThenBy(x => x.Index)
                    .Select(x => x.Prop);
            }

            return props.Select(p =>
            {
                string? outputName = type == typeof(WorkflowStepDefinition)
                    ? ResolveCanonicalOutputName(p.Name)
                    : null;
                return (IPropertyDescriptor)new OwnerAwarePropertyDescriptor(p, type, outputName);
            });
        }

        private static string? ResolveCanonicalOutputName(string propertyName)
        {
            if (string.Equals(propertyName, "maxIterationsTemplate", StringComparison.OrdinalIgnoreCase))
            {
                return "maxIterations";
            }

            if (string.Equals(propertyName, "skipPassedBranchesTemplate", StringComparison.OrdinalIgnoreCase))
            {
                return "skipPassedBranches";
            }

            if (string.Equals(propertyName, "autoConvergeAtMaxIterationsTemplate", StringComparison.OrdinalIgnoreCase))
            {
                return "autoConvergeAtMaxIterations";
            }

            return null;
        }

        public override string GetEnumName(Type enumType, string name) => _inner.GetEnumName(enumType, name);
        public override string GetEnumValue(object enumValue) => _inner.GetEnumValue(enumValue);
        public override bool HasParseMethod(Type type) => _inner.HasParseMethod(type);
        public override object? Parse(string value, Type type) => _inner.Parse(value, type);
    }

    private sealed class OwnerAwarePropertyDescriptor : IPropertyDescriptor
    {
        private readonly IPropertyDescriptor _inner;
        private readonly string? _overrideName;

        public OwnerAwarePropertyDescriptor(IPropertyDescriptor inner, Type ownerType, string? overrideName = null)
        {
            _inner = inner;
            OwnerType = ownerType;
            _overrideName = overrideName;
        }

        public Type OwnerType { get; }
        public string Name => _overrideName ?? _inner.Name;
        public string OriginalName => _inner.Name;
        public bool CanWrite => _inner.CanWrite;
        public Type Type => _inner.Type;
        public Type? TypeOverride { get => _inner.TypeOverride; set => _inner.TypeOverride = value; }
        public int Order { get => _inner.Order; set => _inner.Order = value; }
        public ScalarStyle ScalarStyle { get => _inner.ScalarStyle; set => _inner.ScalarStyle = value; }
        public bool AllowNulls => _inner.AllowNulls;
        public bool Required => _inner.Required;
        public Type? ConverterType => _inner.ConverterType;
        public T? GetCustomAttribute<T>() where T : Attribute => _inner.GetCustomAttribute<T>();
        public IObjectDescriptor Read(object target) => _inner.Read(target);
        public void Write(object target, object? value) => _inner.Write(target, value);
    }

    private sealed class CanonicalWorkflowObjectGraphVisitor : ChainedObjectGraphVisitor
    {
        public CanonicalWorkflowObjectGraphVisitor(IObjectGraphVisitor<IEmitter> nextVisitor)
            : base(nextVisitor)
        {
        }

        public override bool EnterMapping(IPropertyDescriptor key, IObjectDescriptor value, IEmitter context, ObjectSerializer serializer)
        {
            if (value.Value is null)
            {
                return false;
            }

            Type? ownerType = (key as OwnerAwarePropertyDescriptor)?.OwnerType;

            if (value.Value is string str)
            {
                bool allowEmpty = ownerType == typeof(WorkflowInputSpec)
                    && string.Equals(key.Name, "default", StringComparison.OrdinalIgnoreCase);
                if (str.Length == 0 && !allowEmpty)
                {
                    return false;
                }
            }

            if (value.Value is ICollection { Count: 0 })
            {
                return false;
            }

            if (value.Value is bool boolVal)
            {
                if (ownerType == typeof(WorkflowArtifactSpec)
                    && string.Equals(key.Name, "required", StringComparison.OrdinalIgnoreCase))
                {
                    // WorkflowArtifactSpec.Required 默认为 true，仅在 false 时显式输出
                    if (boolVal)
                    {
                        return false;
                    }
                }
                else if (ownerType == typeof(WorkflowInputSpec)
                    && string.Equals(key.Name, "required", StringComparison.OrdinalIgnoreCase)
                    && !boolVal)
                {
                    return false;
                }
                else if (ownerType == typeof(WorkflowStepDefinition)
                    && !boolVal
                    && (string.Equals(key.Name, "preserveProposedScopes", StringComparison.OrdinalIgnoreCase)
                        || string.Equals(key.Name, "requireNoteOnReject", StringComparison.OrdinalIgnoreCase)
                        || string.Equals(key.Name, "startsNewRound", StringComparison.OrdinalIgnoreCase)
                        || string.Equals(key.Name, "isSyntheticRetryGate", StringComparison.OrdinalIgnoreCase)
                        || string.Equals(key.Name, "skipPassedBranches", StringComparison.OrdinalIgnoreCase)
                        || string.Equals(key.Name, "autoConvergeAtMaxIterations", StringComparison.OrdinalIgnoreCase)))
                {
                    return false;
                }
                else if (ownerType == typeof(WorkflowCheckSpec)
                    && !boolVal
                    && (string.Equals(key.Name, "requireCleanCandidate", StringComparison.OrdinalIgnoreCase)
                        || string.Equals(key.Name, "requireCandidateMatch", StringComparison.OrdinalIgnoreCase)))
                {
                    return false;
                }
                else if (ownerType == typeof(WorkflowDecisionBranch)
                    && !boolVal
                    && string.Equals(key.Name, "startsNewRound", StringComparison.OrdinalIgnoreCase))
                {
                    return false;
                }
            }

            return base.EnterMapping(key, value, context, serializer);
        }
    }

    private sealed class LiteralMultilineStringEventEmitter : ChainedEventEmitter
    {
        public LiteralMultilineStringEventEmitter(IEventEmitter nextEmitter)
            : base(nextEmitter)
        {
        }

        public override void Emit(ScalarEventInfo eventInfo, IEmitter emitter)
        {
            if (eventInfo.Source.Type == typeof(string)
                && eventInfo.Source.Value is string text
                && text.Contains('\n')
                && CanEmitAsLiteralBlock(text))
            {
                eventInfo.Style = ScalarStyle.Literal;
            }

            base.Emit(eventInfo, emitter);
        }

        private static bool CanEmitAsLiteralBlock(string text)
        {
            foreach (char ch in text)
            {
                if (ch < ' ' && ch is not ('\n' or '\t'))
                {
                    return false;
                }
            }

            return true;
        }
    }
}
