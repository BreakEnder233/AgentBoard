using System.Text;
using YamlDotNet.Core;
using YamlDotNet.Core.Events;
using YamlDotNet.Serialization;
using YamlDotNet.Serialization.NamingConventions;

namespace AgentBoard.Workflow.Dsl;

/// <summary>
/// 受限 YAML 解析器：强限 256KB 体积、禁用 anchors/aliases/merge keys（防 YAML 炸弹）、限制嵌套深度与事件数，并拒绝未知字段。
/// </summary>
public static class WorkflowYamlParser
{
    internal static readonly IYamlTypeConverter[] EnumConverters =
    [
        new SnakeCaseEnumYamlConverter<WorkflowKind>(),
        new SnakeCaseEnumYamlConverter<WorkflowStepKind>(),
        new SnakeCaseEnumYamlConverter<WorkflowWorkspaceMode>(),
        new SnakeCaseEnumYamlConverter<WorkflowSessionMode>(),
        new SnakeCaseEnumYamlConverter<WorkflowSessionLocalFallback>(),
        new SnakeCaseEnumYamlConverter<WorkflowVerifyMode>(),
        new SnakeCaseEnumYamlConverter<WorkflowDeliverMode>(),
        new SnakeCaseEnumYamlConverter<WorkflowPublishMode>(),
        new SnakeCaseEnumYamlConverter<WorkflowDecisionRole>(),
        new SnakeCaseEnumYamlConverter<WorkflowEvidenceKind>(),
        new SnakeCaseEnumYamlConverter<WorkflowGovernanceBridge>(),
        new SnakeCaseEnumYamlConverter<WorkflowParallelJoinMode>(),
        new SnakeCaseEnumYamlConverter<WorkflowCheckpointMode>(),
        new SnakeCaseEnumYamlConverter<WorkflowDiffMode>()
    ];

    private static readonly IDeserializer Deserializer = BuildDeserializer();

    private static IDeserializer BuildDeserializer()
    {
        DeserializerBuilder builder = new DeserializerBuilder()
            .WithNamingConvention(CamelCaseNamingConvention.Instance)
            .WithDuplicateKeyChecking();
        foreach (IYamlTypeConverter converter in EnumConverters)
        {
            builder.WithTypeConverter(converter);
        }

        return builder.Build();
    }

    public static WorkflowParseResult Parse(string yamlContent)
    {
        if (yamlContent is null)
        {
            return WorkflowParseResult.Fail("YAML_EMPTY", "工作流 YAML 内容不能为空。");
        }

        int byteCount = Encoding.UTF8.GetByteCount(yamlContent);
        if (byteCount == 0)
        {
            return WorkflowParseResult.Fail("YAML_EMPTY", "工作流 YAML 内容不能为空。");
        }

        if (byteCount > WorkflowLimits.MaxYamlBytes)
        {
            return WorkflowParseResult.Fail(
                "YAML_TOO_LARGE",
                $"工作流 YAML 大小（{byteCount} 字节）超过上限 {WorkflowLimits.MaxYamlBytes} 字节（256KB）。");
        }

        WorkflowParseResult? safetyError = ValidateYamlEventStream(yamlContent);
        if (safetyError is not null)
        {
            return safetyError;
        }

        try
        {
            WorkflowDefinition? definition = Deserializer.Deserialize<WorkflowDefinition>(yamlContent);
            if (definition is null)
            {
                return WorkflowParseResult.Fail("YAML_EMPTY", "工作流 YAML 未解析出有效定义对象。");
            }

            definition.Inputs ??= new Dictionary<string, WorkflowInputSpec>(StringComparer.Ordinal);
            definition.Exits ??= [];
            definition.Steps ??= [];
            if (definition.Brick is not null)
            {
                definition.Brick.Tags ??= [];
                definition.Brick.Capabilities ??= [];
                definition.Brick.CompatibleCarriers ??= [];
                definition.Brick.LockedInputs ??= [];
                definition.Brick.DefaultExitMap ??= new Dictionary<string, string>(StringComparer.Ordinal);
            }
            if (definition.ContextPrefix is not null)
            {
                definition.ContextPrefix.Files ??= [];
            }
            if (definition.Defaults is not null)
            {
                definition.Defaults.Skills ??= [];
            }
            foreach (WorkflowStepDefinition step in definition.Steps)
            {
                step.Skills ??= [];
                step.Outputs ??= [];
                step.ArtifactPaths ??= [];
                step.Args ??= [];
                step.Branches ??= [];
                step.ParallelBranches ??= [];
                step.Checks ??= [];
                step.With ??= new Dictionary<string, string>(StringComparer.Ordinal);
                step.Exits ??= new Dictionary<string, string>(StringComparer.Ordinal);
                foreach (WorkflowCheckItemSpec checkItem in step.Checks)
                {
                    if (checkItem is not null)
                    {
                        checkItem.PassValues ??= [];
                        checkItem.FailValues ??= [];
                        checkItem.StepIds ??= [];
                    }
                }
                if (step.Check is not null)
                {
                    step.Check.PassValues ??= [];
                    step.Check.FailValues ??= [];
                    step.Check.Checks ??= [];
                    foreach (WorkflowCheckItemSpec checkItem in step.Check.Checks)
                    {
                        if (checkItem is not null)
                        {
                            checkItem.PassValues ??= [];
                            checkItem.FailValues ??= [];
                            checkItem.StepIds ??= [];
                        }
                    }
                }
                if (step.ExitConditions is not null)
                {
                    step.ExitConditions.Checks ??= [];
                    foreach (WorkflowCheckItemSpec checkItem in step.ExitConditions.Checks)
                    {
                        if (checkItem is not null)
                        {
                            checkItem.PassValues ??= [];
                            checkItem.FailValues ??= [];
                            checkItem.StepIds ??= [];
                        }
                    }
                }
                foreach (WorkflowParallelBranchDefinition branch in step.ParallelBranches)
                {
                    if (branch is null)
                    {
                        continue;
                    }

                    branch.Skills ??= [];
                    branch.Outputs ??= [];
                    if (branch.ExitConditions is not null)
                    {
                        branch.ExitConditions.Checks ??= [];
                        foreach (WorkflowCheckItemSpec checkItem in branch.ExitConditions.Checks)
                        {
                            if (checkItem is not null)
                            {
                                checkItem.PassValues ??= [];
                                checkItem.FailValues ??= [];
                                checkItem.StepIds ??= [];
                            }
                        }
                    }
                }
            }

            return WorkflowParseResult.Success(definition);
        }
        catch (YamlException ex)
        {
            string message = ex.InnerException is not null
                ? $"YAML 解析失败（行 {ex.Start.Line}，列 {ex.Start.Column}）：{ex.Message} ({ex.InnerException.Message})"
                : $"YAML 解析失败（行 {ex.Start.Line}，列 {ex.Start.Column}）：{ex.Message}";
            return WorkflowParseResult.Fail("YAML_PARSE_ERROR", message);
        }
        catch (Exception ex)
        {
            return WorkflowParseResult.Fail("YAML_PARSE_ERROR", $"YAML 解析失败：{ex.Message}");
        }
    }

    private static WorkflowParseResult? ValidateYamlEventStream(string yamlContent)
    {
        try
        {
            using StringReader reader = new(yamlContent);
            Parser parser = new(reader);
            int eventCount = 0;
            int depth = 0;
            Stack<(bool IsMapping, bool ExpectKey)> containers = new();

            while (parser.MoveNext())
            {
                eventCount++;
                if (eventCount > WorkflowLimits.MaxYamlEvents)
                {
                    return WorkflowParseResult.Fail(
                        "YAML_EVENT_LIMIT",
                        $"YAML 解析事件数超过安全上限 {WorkflowLimits.MaxYamlEvents}。");
                }

                ParsingEvent? current = parser.Current;
                if (current is null)
                {
                    continue;
                }

                if (current is AnchorAlias alias)
                {
                    return WorkflowParseResult.Fail(
                        "YAML_ALIAS_FORBIDDEN",
                        $"禁止使用 YAML alias（*{alias.Value}，行 {alias.Start.Line}）以防止 YAML 炸弹。");
                }

                if (current is NodeEvent nodeEvent && !nodeEvent.Anchor.IsEmpty)
                {
                    return WorkflowParseResult.Fail(
                        "YAML_ANCHOR_FORBIDDEN",
                        $"禁止使用 YAML anchor（&{nodeEvent.Anchor}，行 {nodeEvent.Start.Line}）以防止 YAML 炸弹。");
                }

                bool isMappingKey = containers.Count > 0 && containers.Peek().IsMapping && containers.Peek().ExpectKey;
                if (current is Scalar scalar && isMappingKey && string.Equals(scalar.Value, "<<", StringComparison.Ordinal))
                {
                    return WorkflowParseResult.Fail(
                        "YAML_MERGE_KEY_FORBIDDEN",
                        $"禁止使用 YAML merge key（<<，行 {scalar.Start.Line}）。");
                }

                switch (current)
                {
                    case MappingStart:
                        depth++;
                        if (depth > WorkflowLimits.MaxYamlNestingDepth)
                        {
                            return WorkflowParseResult.Fail(
                                "YAML_DEPTH_LIMIT",
                                $"YAML 嵌套深度超过安全上限 {WorkflowLimits.MaxYamlNestingDepth}。");
                        }
                        if (containers.Count > 0 && containers.Peek().IsMapping)
                        {
                            // Entering a mapping as a value (or complex key) flips the parent mapping state
                            (bool isMap, bool expKey) = containers.Pop();
                            containers.Push((isMap, !expKey));
                        }
                        containers.Push((true, true));
                        break;

                    case MappingEnd:
                        depth = Math.Max(0, depth - 1);
                        if (containers.Count > 0)
                        {
                            containers.Pop();
                        }
                        break;

                    case SequenceStart:
                        depth++;
                        if (depth > WorkflowLimits.MaxYamlNestingDepth)
                        {
                            return WorkflowParseResult.Fail(
                                "YAML_DEPTH_LIMIT",
                                $"YAML 嵌套深度超过安全上限 {WorkflowLimits.MaxYamlNestingDepth}。");
                        }
                        if (containers.Count > 0 && containers.Peek().IsMapping)
                        {
                            (bool isMap, bool expKey) = containers.Pop();
                            containers.Push((isMap, !expKey));
                        }
                        containers.Push((false, false));
                        break;

                    case SequenceEnd:
                        depth = Math.Max(0, depth - 1);
                        if (containers.Count > 0)
                        {
                            containers.Pop();
                        }
                        break;

                    case Scalar:
                        if (containers.Count > 0 && containers.Peek().IsMapping)
                        {
                            (bool isMap, bool expKey) = containers.Pop();
                            containers.Push((isMap, !expKey));
                        }
                        break;
                }
            }

            return null;
        }
        catch (YamlException ex)
        {
            return WorkflowParseResult.Fail(
                "YAML_SYNTAX_ERROR",
                $"YAML 语法错误（行 {ex.Start.Line}，列 {ex.Start.Column}）：{ex.Message}");
        }
    }

}

internal sealed class SnakeCaseEnumYamlConverter<TEnum> : IYamlTypeConverter where TEnum : struct, Enum
{
    private static readonly Dictionary<string, TEnum> Lookup = BuildLookup();

    private static Dictionary<string, TEnum> BuildLookup()
    {
        Dictionary<string, TEnum> map = new(StringComparer.OrdinalIgnoreCase);
        foreach (TEnum value in Enum.GetValues<TEnum>())
        {
            string name = value.ToString();
            map[name] = value;
            map[ToSnakeCase(name)] = value;
            map[ToKebabCase(name)] = value;
        }

        return map;
    }

    public static bool TryParse(string? raw, out TEnum parsed)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            parsed = default;
            return false;
        }

        return Lookup.TryGetValue(raw.Trim(), out parsed);
    }

    public bool Accepts(Type type)
    {
        return type == typeof(TEnum) || type == typeof(TEnum?);
    }

    public object? ReadYaml(IParser parser, Type type, ObjectDeserializer rootDeserializer)
    {
        Scalar scalar = parser.Consume<Scalar>();
        if (string.IsNullOrWhiteSpace(scalar.Value))
        {
            if (type == typeof(TEnum?))
            {
                return null;
            }

            throw new YamlException(scalar.Start, scalar.End, $"枚举类型 {typeof(TEnum).Name} 的值不能为空。");
        }

        if (Lookup.TryGetValue(scalar.Value.Trim(), out TEnum parsed))
        {
            return parsed;
        }

        string allowed = string.Join(", ", Enum.GetValues<TEnum>().Select(v => ToSnakeCase(v.ToString())));
        throw new YamlException(
            scalar.Start,
            scalar.End,
            $"无效的 {typeof(TEnum).Name} 值 '{scalar.Value}'，允许值：{allowed}。");
    }

    public void WriteYaml(IEmitter emitter, object? value, Type type, ObjectSerializer serializer)
    {
        if (value is null)
        {
            emitter.Emit(new Scalar(string.Empty));
            return;
        }

        emitter.Emit(new Scalar(ToSnakeCase(value.ToString() ?? string.Empty)));
    }

    internal static string ToSnakeCase(string pascal)
    {
        StringBuilder sb = new(pascal.Length + 4);
        for (int i = 0; i < pascal.Length; i++)
        {
            char ch = pascal[i];
            if (char.IsUpper(ch) && i > 0)
            {
                sb.Append('_');
            }

            sb.Append(char.ToLowerInvariant(ch));
        }

        return sb.ToString();
    }

    internal static string ToKebabCase(string pascal)
    {
        return ToSnakeCase(pascal).Replace('_', '-');
    }
}

public sealed record WorkflowParseResult(
    bool Succeeded,
    WorkflowDefinition? Definition,
    WorkflowDiagnostic? Error)
{
    public static WorkflowParseResult Success(WorkflowDefinition definition) => new(true, definition, null);
    public static WorkflowParseResult Fail(string code, string message) => new(false, null, new WorkflowDiagnostic(code, message));
}
