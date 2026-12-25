using System.Text.Json;
using System.Text.Json.Nodes;

namespace AgentBoard.Core.Extensions;

/// <summary>
/// 封闭 JSON Schema 子集校验器（参照 Arachne protocol.mjs）：
/// - 最大嵌套深度 <= 5
/// - 参数总数 <= 48
/// - 每个 object 节点必须显式声明 additionalProperties: false
/// - 禁止远程/本地 $ref、任意正则 pattern、组合分支关键字
/// - 严格执行类型、范围、长度、枚举、必填项与默认值归一化校验
/// </summary>
public static class BoundedExtensionSchemaValidator
{
    /// <summary>
    /// 校验扩展命令声明的 inputSchema 是否严格满足封闭 JSON Schema 子集规范。
    /// </summary>
    public static void ValidateSchemaDefinition(JsonElement schema, string contextPath = "inputSchema")
    {
        if (schema.ValueKind != JsonValueKind.Object)
        {
            throw ExtensionException.InvalidInput(
                $"{contextPath} 必须为 JSON 对象。",
                new { path = contextPath });
        }

        string rootType = RequireSchemaType(schema, contextPath);
        if (!string.Equals(rootType, "object", StringComparison.Ordinal))
        {
            throw ExtensionException.InvalidInput(
                $"{contextPath} 根节点 type 必须为 \"object\"，实际为 \"{rootType}\"。",
                new { path = contextPath, type = rootType });
        }

        int parameterCount = 0;
        ValidateSchemaNode(schema, contextPath, depth: 1, ref parameterCount);
    }

    /// <summary>
    /// 使用已校验的封闭 Schema 对用户输入执行严格校验与默认值归一化，返回规范化对象 JSON。
    /// </summary>
    public static JsonElement ValidateAndNormalizeInput(JsonElement schema, JsonElement? rawInput)
    {
        ValidateSchemaDefinition(schema);

        JsonElement effectiveInput;
        using JsonDocument emptyDoc = JsonDocument.Parse("{}");
        if (!rawInput.HasValue || rawInput.Value.ValueKind is JsonValueKind.Null or JsonValueKind.Undefined)
        {
            effectiveInput = emptyDoc.RootElement;
        }
        else if (rawInput.Value.ValueKind != JsonValueKind.Object)
        {
            throw ExtensionException.InvalidInput(
                "扩展输入 input 必须为 JSON 对象。",
                new { actualKind = rawInput.Value.ValueKind.ToString() });
        }
        else
        {
            effectiveInput = rawInput.Value;
        }

        JsonNode? normalized = ValidateAndNormalizeValue(schema, effectiveInput, "input", depth: 1);
        string json = normalized?.ToJsonString() ?? "{}";
        using JsonDocument doc = JsonDocument.Parse(json);
        return doc.RootElement.Clone();
    }

    /// <summary>
    /// 压缩参数 Schema：仅保留键/类型/默认值/上下界/枚举/必填项/additionalProperties，剔除冗长自然语言以节省上下文预算。
    /// </summary>
    public static JsonElement BuildCompactSchema(JsonElement schema)
    {
        ValidateSchemaDefinition(schema);
        JsonObject compact = CompactNode(schema);
        using JsonDocument doc = JsonDocument.Parse(compact.ToJsonString());
        return doc.RootElement.Clone();
    }

    private static void ValidateSchemaNode(
        JsonElement node,
        string path,
        int depth,
        ref int parameterCount)
    {
        if (depth > ExtensionProtocolConsts.MAX_SCHEMA_DEPTH)
        {
            throw ExtensionException.InvalidInput(
                $"{path} 嵌套深度超过上限 {ExtensionProtocolConsts.MAX_SCHEMA_DEPTH}。",
                new { path, maxDepth = ExtensionProtocolConsts.MAX_SCHEMA_DEPTH, depth });
        }

        if (node.ValueKind != JsonValueKind.Object)
        {
            throw ExtensionException.InvalidInput(
                $"{path} 必须为 Schema 对象。",
                new { path });
        }

        foreach (JsonProperty prop in node.EnumerateObject())
        {
            if (ExtensionProtocolConsts.ForbiddenSchemaKeywords.Contains(prop.Name))
            {
                throw ExtensionException.InvalidInput(
                    $"{path} 禁止使用非封闭 JSON Schema 关键字 '{prop.Name}'。",
                    new { path, keyword = prop.Name });
            }

            if (!ExtensionProtocolConsts.AllowedSchemaKeywords.Contains(prop.Name))
            {
                throw ExtensionException.InvalidInput(
                    $"{path} 包含不支持的 Schema 关键字 '{prop.Name}'。",
                    new { path, keyword = prop.Name });
            }
        }

        string type = RequireSchemaType(node, path);

        // 校验 enum（如声明）
        if (node.TryGetProperty("enum", out JsonElement enumEl))
        {
            if (enumEl.ValueKind != JsonValueKind.Array)
            {
                throw ExtensionException.InvalidInput($"{path}.enum 必须为数组。", new { path });
            }

            int enumLen = enumEl.GetArrayLength();
            if (enumLen == 0 || enumLen > ExtensionProtocolConsts.MAX_ENUM_ITEMS)
            {
                throw ExtensionException.InvalidInput(
                    $"{path}.enum 项数必须在 1..{ExtensionProtocolConsts.MAX_ENUM_ITEMS} 之间。",
                    new { path, count = enumLen });
            }

            if (type is "object" or "array")
            {
                throw ExtensionException.InvalidInput(
                    $"{path}.enum 不支持用于 {type} 类型。",
                    new { path, type });
            }

            int idx = 0;
            foreach (JsonElement item in enumEl.EnumerateArray())
            {
                ValidatePrimitiveTypeMatch(item, type, $"{path}.enum[{idx}]");
                idx++;
            }
        }

        switch (type)
        {
            case "object":
                ValidateObjectSchemaNode(node, path, depth, ref parameterCount);
                break;

            case "array":
                ValidateArraySchemaNode(node, path, depth, ref parameterCount);
                break;

            case "string":
                ValidateStringBounds(node, path);
                break;

            case "integer":
            case "number":
                ValidateNumericBounds(node, path);
                break;

            case "boolean":
                break;
        }

        // 校验 default 与自身声明一致
        if (node.TryGetProperty("default", out JsonElement defaultEl))
        {
            ValidateAndNormalizeValue(node, defaultEl, $"{path}.default", depth);
        }
    }

    private static void ValidateObjectSchemaNode(
        JsonElement node,
        string path,
        int depth,
        ref int parameterCount)
    {
        if (!node.TryGetProperty("additionalProperties", out JsonElement addPropsEl) ||
            addPropsEl.ValueKind != JsonValueKind.False)
        {
            throw ExtensionException.InvalidInput(
                $"{path} 必须显式声明 \"additionalProperties\": false 以满足封闭 Schema 约束。",
                new { path });
        }

        HashSet<string> propertyNames = new(StringComparer.Ordinal);
        if (node.TryGetProperty("properties", out JsonElement propsEl))
        {
            if (propsEl.ValueKind != JsonValueKind.Object)
            {
                throw ExtensionException.InvalidInput($"{path}.properties 必须为对象。", new { path });
            }

            foreach (JsonProperty prop in propsEl.EnumerateObject())
            {
                if (string.IsNullOrWhiteSpace(prop.Name))
                {
                    throw ExtensionException.InvalidInput($"{path}.properties 包含空属性名。", new { path });
                }

                parameterCount++;
                if (parameterCount > ExtensionProtocolConsts.MAX_PARAMETER_COUNT)
                {
                    throw ExtensionException.InvalidInput(
                        $"扩展命令参数总数超过上限 {ExtensionProtocolConsts.MAX_PARAMETER_COUNT}（于 {path}.properties.{prop.Name}）。",
                        new { path = $"{path}.properties.{prop.Name}", maxParameters = ExtensionProtocolConsts.MAX_PARAMETER_COUNT });
                }

                propertyNames.Add(prop.Name);
                ValidateSchemaNode(prop.Value, $"{path}.properties.{prop.Name}", depth + 1, ref parameterCount);
            }
        }

        if (node.TryGetProperty("required", out JsonElement reqEl))
        {
            if (reqEl.ValueKind != JsonValueKind.Array)
            {
                throw ExtensionException.InvalidInput($"{path}.required 必须为字符串数组。", new { path });
            }

            foreach (JsonElement item in reqEl.EnumerateArray())
            {
                if (item.ValueKind != JsonValueKind.String || string.IsNullOrWhiteSpace(item.GetString()))
                {
                    throw ExtensionException.InvalidInput($"{path}.required 的每一项必须为非空字符串。", new { path });
                }

                string reqName = item.GetString()!;
                if (!propertyNames.Contains(reqName))
                {
                    throw ExtensionException.InvalidInput(
                        $"{path}.required 引用了未在 properties 中声明的属性 '{reqName}'。",
                        new { path, missingProperty = reqName });
                }
            }
        }
    }

    private static void ValidateArraySchemaNode(
        JsonElement node,
        string path,
        int depth,
        ref int parameterCount)
    {
        if (!node.TryGetProperty("items", out JsonElement itemsEl) || itemsEl.ValueKind != JsonValueKind.Object)
        {
            throw ExtensionException.InvalidInput(
                $"{path} 为 array 类型时必须声明 items 对象 Schema。",
                new { path });
        }

        int? minItems = ReadOptionalNonNegativeInt(node, "minItems", path);
        int? maxItems = ReadOptionalNonNegativeInt(node, "maxItems", path);
        if (minItems.HasValue && maxItems.HasValue && minItems.Value > maxItems.Value)
        {
            throw ExtensionException.InvalidInput(
                $"{path}.minItems ({minItems.Value}) 不能大于 maxItems ({maxItems.Value})。",
                new { path, minItems, maxItems });
        }

        ValidateSchemaNode(itemsEl, $"{path}.items", depth + 1, ref parameterCount);
    }

    private static void ValidateStringBounds(JsonElement node, string path)
    {
        int? minLen = ReadOptionalNonNegativeInt(node, "minLength", path);
        int? maxLen = ReadOptionalNonNegativeInt(node, "maxLength", path);
        if (minLen.HasValue && maxLen.HasValue && minLen.Value > maxLen.Value)
        {
            throw ExtensionException.InvalidInput(
                $"{path}.minLength ({minLen.Value}) 不能大于 maxLength ({maxLen.Value})。",
                new { path, minLength = minLen, maxLength = maxLen });
        }
    }

    private static void ValidateNumericBounds(JsonElement node, string path)
    {
        double? min = ReadOptionalNumber(node, "minimum", path);
        double? max = ReadOptionalNumber(node, "maximum", path);
        if (min.HasValue && max.HasValue && min.Value > max.Value)
        {
            throw ExtensionException.InvalidInput(
                $"{path}.minimum ({min.Value}) 不能大于 maximum ({max.Value})。",
                new { path, minimum = min, maximum = max });
        }
    }

    private static JsonNode? ValidateAndNormalizeValue(
        JsonElement schema,
        JsonElement value,
        string path,
        int depth)
    {
        if (depth > ExtensionProtocolConsts.MAX_SCHEMA_DEPTH)
        {
            throw ExtensionException.InvalidInput(
                $"{path} 嵌套深度超过上限 {ExtensionProtocolConsts.MAX_SCHEMA_DEPTH}。",
                new { path });
        }

        string type = RequireSchemaType(schema, path);
        switch (type)
        {
            case "object":
                return ValidateAndNormalizeObjectValue(schema, value, path, depth);

            case "array":
                return ValidateAndNormalizeArrayValue(schema, value, path, depth);

            case "string":
                return ValidateStringValue(schema, value, path);

            case "integer":
                return ValidateIntegerValue(schema, value, path);

            case "number":
                return ValidateNumberValue(schema, value, path);

            case "boolean":
                return ValidateBooleanValue(schema, value, path);

            default:
                throw ExtensionException.InvalidInput($"{path} 使用了不支持的类型 '{type}'。", new { path, type });
        }
    }

    private static JsonObject ValidateAndNormalizeObjectValue(
        JsonElement schema,
        JsonElement value,
        string path,
        int depth)
    {
        if (value.ValueKind != JsonValueKind.Object)
        {
            throw ExtensionException.InvalidInput($"{path} 必须为 JSON 对象。", new { path });
        }

        Dictionary<string, JsonElement> declaredProps = new(StringComparer.Ordinal);
        if (schema.TryGetProperty("properties", out JsonElement propsEl) && propsEl.ValueKind == JsonValueKind.Object)
        {
            foreach (JsonProperty p in propsEl.EnumerateObject())
            {
                declaredProps[p.Name] = p.Value;
            }
        }

        // 封闭对象校验：拒绝任何未声明的额外字段
        foreach (JsonProperty incoming in value.EnumerateObject())
        {
            if (!declaredProps.ContainsKey(incoming.Name))
            {
                throw ExtensionException.InvalidInput(
                    $"{path} 包含未声明的未知字段 '{incoming.Name}'（additionalProperties: false）。",
                    new { path, unknownProperty = incoming.Name });
            }
        }

        HashSet<string> required = new(StringComparer.Ordinal);
        if (schema.TryGetProperty("required", out JsonElement reqEl) && reqEl.ValueKind == JsonValueKind.Array)
        {
            foreach (JsonElement r in reqEl.EnumerateArray())
            {
                if (r.ValueKind == JsonValueKind.String && !string.IsNullOrWhiteSpace(r.GetString()))
                {
                    required.Add(r.GetString()!);
                }
            }
        }

        JsonObject normalized = new();
        foreach (string propName in declaredProps.Keys.OrderBy(k => k, StringComparer.Ordinal))
        {
            JsonElement propSchema = declaredProps[propName];
            if (value.TryGetProperty(propName, out JsonElement propVal) &&
                propVal.ValueKind is not JsonValueKind.Undefined and not JsonValueKind.Null)
            {
                normalized[propName] = ValidateAndNormalizeValue(propSchema, propVal, $"{path}.{propName}", depth + 1);
            }
            else if (propSchema.TryGetProperty("default", out JsonElement defaultEl))
            {
                normalized[propName] = ValidateAndNormalizeValue(propSchema, defaultEl, $"{path}.{propName}", depth + 1);
            }
            else if (required.Contains(propName))
            {
                throw ExtensionException.InvalidInput(
                    $"{path} 缺少必填字段 '{propName}'。",
                    new { path, missingProperty = propName });
            }
        }

        return normalized;
    }

    private static JsonArray ValidateAndNormalizeArrayValue(
        JsonElement schema,
        JsonElement value,
        string path,
        int depth)
    {
        if (value.ValueKind != JsonValueKind.Array)
        {
            throw ExtensionException.InvalidInput($"{path} 必须为数组。", new { path });
        }

        int len = value.GetArrayLength();
        int? minItems = ReadOptionalNonNegativeInt(schema, "minItems", path);
        int? maxItems = ReadOptionalNonNegativeInt(schema, "maxItems", path);
        if (minItems.HasValue && len < minItems.Value)
        {
            throw ExtensionException.InvalidInput(
                $"{path} 数组长度 {len} 小于最小长度 {minItems.Value}。",
                new { path, minItems, actual = len });
        }

        if (maxItems.HasValue && len > maxItems.Value)
        {
            throw ExtensionException.InvalidInput(
                $"{path} 数组长度 {len} 超过最大长度 {maxItems.Value}。",
                new { path, maxItems, actual = len });
        }

        JsonElement itemSchema = schema.GetProperty("items");
        JsonArray result = [];
        int index = 0;
        foreach (JsonElement item in value.EnumerateArray())
        {
            result.Add(ValidateAndNormalizeValue(itemSchema, item, $"{path}[{index}]", depth + 1));
            index++;
        }

        return result;
    }

    private static JsonValue ValidateStringValue(JsonElement schema, JsonElement value, string path)
    {
        if (value.ValueKind != JsonValueKind.String)
        {
            throw ExtensionException.InvalidInput($"{path} 必须为字符串。", new { path });
        }

        string str = value.GetString() ?? string.Empty;
        int? minLen = ReadOptionalNonNegativeInt(schema, "minLength", path);
        int? maxLen = ReadOptionalNonNegativeInt(schema, "maxLength", path);
        if (minLen.HasValue && str.Length < minLen.Value)
        {
            throw ExtensionException.InvalidInput(
                $"{path} 长度 {str.Length} 小于最小长度 {minLen.Value}。",
                new { path, minLength = minLen, actual = str.Length });
        }

        if (maxLen.HasValue && str.Length > maxLen.Value)
        {
            throw ExtensionException.InvalidInput(
                $"{path} 长度 {str.Length} 超过最大长度 {maxLen.Value}。",
                new { path, maxLength = maxLen, actual = str.Length });
        }

        EnsureEnumMatch(schema, value, "string", path);
        return JsonValue.Create(str)!;
    }

    private static JsonValue ValidateIntegerValue(JsonElement schema, JsonElement value, string path)
    {
        if (value.ValueKind != JsonValueKind.Number || !value.TryGetInt64(out long intVal))
        {
            throw ExtensionException.InvalidInput($"{path} 必须为整数。", new { path });
        }

        double? min = ReadOptionalNumber(schema, "minimum", path);
        double? max = ReadOptionalNumber(schema, "maximum", path);
        if (min.HasValue && intVal < min.Value)
        {
            throw ExtensionException.InvalidInput(
                $"{path} 值 {intVal} 小于最小值 {min.Value}。",
                new { path, minimum = min, actual = intVal });
        }

        if (max.HasValue && intVal > max.Value)
        {
            throw ExtensionException.InvalidInput(
                $"{path} 值 {intVal} 大于最大值 {max.Value}。",
                new { path, maximum = max, actual = intVal });
        }

        EnsureEnumMatch(schema, value, "integer", path);
        return JsonValue.Create(intVal)!;
    }

    private static JsonValue ValidateNumberValue(JsonElement schema, JsonElement value, string path)
    {
        if (value.ValueKind != JsonValueKind.Number || !value.TryGetDouble(out double numVal) ||
            double.IsNaN(numVal) || double.IsInfinity(numVal))
        {
            throw ExtensionException.InvalidInput($"{path} 必须为有限数字。", new { path });
        }

        double? min = ReadOptionalNumber(schema, "minimum", path);
        double? max = ReadOptionalNumber(schema, "maximum", path);
        if (min.HasValue && numVal < min.Value)
        {
            throw ExtensionException.InvalidInput(
                $"{path} 值 {numVal} 小于最小值 {min.Value}。",
                new { path, minimum = min, actual = numVal });
        }

        if (max.HasValue && numVal > max.Value)
        {
            throw ExtensionException.InvalidInput(
                $"{path} 值 {numVal} 大于最大值 {max.Value}。",
                new { path, maximum = max, actual = numVal });
        }

        EnsureEnumMatch(schema, value, "number", path);
        return JsonValue.Create(numVal)!;
    }

    private static JsonValue ValidateBooleanValue(JsonElement schema, JsonElement value, string path)
    {
        if (value.ValueKind is not JsonValueKind.True and not JsonValueKind.False)
        {
            throw ExtensionException.InvalidInput($"{path} 必须为布尔值。", new { path });
        }

        EnsureEnumMatch(schema, value, "boolean", path);
        return JsonValue.Create(value.GetBoolean())!;
    }

    private static void EnsureEnumMatch(JsonElement schema, JsonElement value, string type, string path)
    {
        if (!schema.TryGetProperty("enum", out JsonElement enumEl) || enumEl.ValueKind != JsonValueKind.Array)
        {
            return;
        }

        foreach (JsonElement candidate in enumEl.EnumerateArray())
        {
            bool equal = type switch
            {
                "string" => candidate.ValueKind == JsonValueKind.String &&
                            string.Equals(candidate.GetString(), value.GetString(), StringComparison.Ordinal),
                "integer" => candidate.ValueKind == JsonValueKind.Number &&
                             candidate.TryGetInt64(out long cInt) &&
                             value.TryGetInt64(out long vInt) &&
                             cInt == vInt,
                "number" => candidate.ValueKind == JsonValueKind.Number &&
                            candidate.TryGetDouble(out double cNum) &&
                            value.TryGetDouble(out double vNum) &&
                            Math.Abs(cNum - vNum) < 1e-12,
                "boolean" => candidate.ValueKind == value.ValueKind,
                _ => false
            };

            if (equal)
            {
                return;
            }
        }

        throw ExtensionException.InvalidInput(
            $"{path} 取值不在允许的枚举集合内。",
            new { path, allowed = enumEl.Clone() });
    }

    private static void ValidatePrimitiveTypeMatch(JsonElement value, string type, string path)
    {
        bool ok = type switch
        {
            "string" => value.ValueKind == JsonValueKind.String,
            "integer" => value.ValueKind == JsonValueKind.Number && value.TryGetInt64(out _),
            "number" => value.ValueKind == JsonValueKind.Number && value.TryGetDouble(out double d) && !double.IsNaN(d) && !double.IsInfinity(d),
            "boolean" => value.ValueKind is JsonValueKind.True or JsonValueKind.False,
            _ => false
        };

        if (!ok)
        {
            throw ExtensionException.InvalidInput($"{path} 与声明类型 '{type}' 不匹配。", new { path, type });
        }
    }

    private static string RequireSchemaType(JsonElement node, string path)
    {
        if (!node.TryGetProperty("type", out JsonElement typeEl) || typeEl.ValueKind != JsonValueKind.String)
        {
            throw ExtensionException.InvalidInput($"{path} 必须声明字符串类型字段 type。", new { path });
        }

        string type = typeEl.GetString() ?? string.Empty;
        if (!ExtensionProtocolConsts.AllowedSchemaTypes.Contains(type))
        {
            throw ExtensionException.InvalidInput(
                $"{path}.type '{type}' 不在封闭类型白名单内（object|string|integer|number|boolean|array）。",
                new { path, type });
        }

        return type;
    }

    private static int? ReadOptionalNonNegativeInt(JsonElement node, string key, string path)
    {
        if (!node.TryGetProperty(key, out JsonElement el))
        {
            return null;
        }

        if (el.ValueKind != JsonValueKind.Number || !el.TryGetInt32(out int val) || val < 0)
        {
            throw ExtensionException.InvalidInput($"{path}.{key} 必须为非负整数。", new { path, key });
        }

        return val;
    }

    private static double? ReadOptionalNumber(JsonElement node, string key, string path)
    {
        if (!node.TryGetProperty(key, out JsonElement el))
        {
            return null;
        }

        if (el.ValueKind != JsonValueKind.Number || !el.TryGetDouble(out double val) || double.IsNaN(val) || double.IsInfinity(val))
        {
            throw ExtensionException.InvalidInput($"{path}.{key} 必须为有限数字。", new { path, key });
        }

        return val;
    }

    private static JsonObject CompactNode(JsonElement node)
    {
        JsonObject compact = new();
        string[] keepScalarKeys = ["type", "default", "enum", "minimum", "maximum", "minLength", "maxLength", "minItems", "maxItems", "required", "additionalProperties"];
        foreach (string key in keepScalarKeys)
        {
            if (node.TryGetProperty(key, out JsonElement val))
            {
                compact[key] = JsonNode.Parse(val.GetRawText());
            }
        }

        if (node.TryGetProperty("properties", out JsonElement propsEl) && propsEl.ValueKind == JsonValueKind.Object)
        {
            JsonObject compactProps = new();
            foreach (JsonProperty p in propsEl.EnumerateObject().OrderBy(p => p.Name, StringComparer.Ordinal))
            {
                compactProps[p.Name] = CompactNode(p.Value);
            }

            compact["properties"] = compactProps;
        }

        if (node.TryGetProperty("items", out JsonElement itemsEl) && itemsEl.ValueKind == JsonValueKind.Object)
        {
            compact["items"] = CompactNode(itemsEl);
        }

        return compact;
    }
}
