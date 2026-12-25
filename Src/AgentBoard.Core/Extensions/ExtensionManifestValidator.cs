using System.Text.Json;
using System.Text.RegularExpressions;
using AgentBoard.Core.Services;

namespace AgentBoard.Core.Extensions;

/// <summary>
/// 扩展清单解析与安全白名单校验器：
/// - 校验 protocol == "agentboard.extensions/1"、点分段小写 id、kind、权限白名单、命令数 1..16
/// - 严格拒绝任意 Shell/脚本/二进制执行字段或未白名单权限（抛出 EXTENSION_FORBIDDEN）
/// - 对全部命令 inputSchema 执行封闭 JSON Schema 校验
/// </summary>
public static partial class ExtensionManifestValidator
{
    private static readonly JsonSerializerOptions ManifestJsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        ReadCommentHandling = JsonCommentHandling.Disallow,
        AllowTrailingCommas = false
    };

    private static readonly HashSet<string> AllowedManifestTopLevelKeys = new(StringComparer.OrdinalIgnoreCase)
    {
        "protocol",
        "id",
        "version",
        "name",
        "description",
        "kind",
        "permissions",
        "commands"
    };

    private static readonly HashSet<string> AllowedCommandKeys = new(StringComparer.OrdinalIgnoreCase)
    {
        "name",
        "title",
        "description",
        "handler",
        "checkPreset",
        "reportFormat",
        "requiresTask",
        "inputSchema"
    };

    [GeneratedRegex(@"^[a-z][a-z0-9-]{0,31}(\.[a-z][a-z0-9-]{0,31}){0,5}$", RegexOptions.CultureInvariant)]
    private static partial Regex ExtensionIdRegex();

    [GeneratedRegex(@"^[a-z][a-z0-9_-]{0,47}$", RegexOptions.CultureInvariant)]
    private static partial Regex CommandNameRegex();

    [GeneratedRegex(@"^[0-9]+\.[0-9]+\.[0-9]+(?:-[A-Za-z0-9.-]+)?$", RegexOptions.CultureInvariant)]
    private static partial Regex SemVerRegex();

    public static (ExtensionManifest Manifest, string CanonicalSha256) ParseAndValidate(string rawJson, string? sourceLabel = null)
    {
        if (string.IsNullOrWhiteSpace(rawJson))
        {
            throw ExtensionException.InvalidInput($"扩展清单为空{(sourceLabel is null ? string.Empty : $"（{sourceLabel}）")}。");
        }

        JsonDocument doc;
        try
        {
            doc = JsonDocument.Parse(rawJson, new JsonDocumentOptions
            {
                CommentHandling = JsonCommentHandling.Disallow,
                AllowTrailingCommas = false
            });
        }
        catch (JsonException ex)
        {
            throw ExtensionException.InvalidInput(
                $"扩展清单 JSON 解析失败：{ex.Message}",
                new { source = sourceLabel });
        }

        using (doc)
        {
            JsonElement root = doc.RootElement;
            if (root.ValueKind != JsonValueKind.Object)
            {
                throw ExtensionException.InvalidInput("扩展清单根节点必须为 JSON 对象。", new { source = sourceLabel });
            }

            // 1. 递归扫描禁止的 Shell/进程/安装脚本关键字（发现即 403 EXTENSION_FORBIDDEN）
            ScanForForbiddenKeys(root, "manifest", sourceLabel);

            // 2. 顶层未知字段检查（拒绝静默忽略未知扩展字段）
            foreach (JsonProperty prop in root.EnumerateObject())
            {
                if (!AllowedManifestTopLevelKeys.Contains(prop.Name))
                {
                    throw ExtensionException.InvalidInput(
                        $"扩展清单包含未声明的顶层字段 '{prop.Name}'。",
                        new { source = sourceLabel, field = prop.Name });
                }
            }

            // 3. 命令级未知字段检查
            if (root.TryGetProperty("commands", out JsonElement cmdsEl) && cmdsEl.ValueKind == JsonValueKind.Array)
            {
                int idx = 0;
                foreach (JsonElement cmdEl in cmdsEl.EnumerateArray())
                {
                    if (cmdEl.ValueKind != JsonValueKind.Object)
                    {
                        throw ExtensionException.InvalidInput($"commands[{idx}] 必须为对象。", new { source = sourceLabel });
                    }

                    foreach (JsonProperty p in cmdEl.EnumerateObject())
                    {
                        if (!AllowedCommandKeys.Contains(p.Name))
                        {
                            throw ExtensionException.InvalidInput(
                                $"commands[{idx}] 包含未声明的字段 '{p.Name}'。",
                                new { source = sourceLabel, commandIndex = idx, field = p.Name });
                        }
                    }

                    idx++;
                }
            }

            ExtensionManifest? manifest = JsonSerializer.Deserialize<ExtensionManifest>(rawJson, ManifestJsonOptions);
            if (manifest is null)
            {
                throw ExtensionException.InvalidInput("扩展清单反序列化为空。", new { source = sourceLabel });
            }

            ValidateManifest(manifest, sourceLabel);
            string sha256 = CanonicalJsonHasher.ComputeCanonicalSha256(root);
            return (manifest, sha256);
        }
    }

    public static void ValidateManifest(ExtensionManifest manifest, string? sourceLabel = null)
    {
        ArgumentNullException.ThrowIfNull(manifest);

        if (!string.Equals(manifest.Protocol?.Trim(), ExtensionProtocolConsts.PROTOCOL_VERSION, StringComparison.Ordinal))
        {
            throw ExtensionException.InvalidInput(
                $"扩展清单 protocol 必须为 \"{ExtensionProtocolConsts.PROTOCOL_VERSION}\"，实际为 \"{manifest.Protocol}\"。",
                new { source = sourceLabel, protocol = manifest.Protocol });
        }

        if (string.IsNullOrWhiteSpace(manifest.Id) || manifest.Id.Length > 64 || !ExtensionIdRegex().IsMatch(manifest.Id))
        {
            throw ExtensionException.InvalidInput(
                $"扩展清单 id '{manifest.Id}' 格式无效（须为点分段小写字母/数字/连字符，例如 acme.arch-audit）。",
                new { source = sourceLabel, id = manifest.Id });
        }

        if (string.IsNullOrWhiteSpace(manifest.Version) || !SemVerRegex().IsMatch(manifest.Version.Trim()))
        {
            throw ExtensionException.InvalidInput(
                $"扩展清单 version '{manifest.Version}' 必须为语义化版本（例如 1.0.0）。",
                new { source = sourceLabel, version = manifest.Version });
        }

        if (string.IsNullOrWhiteSpace(manifest.Name) || manifest.Name.Trim().Length > 80)
        {
            throw ExtensionException.InvalidInput(
                "扩展清单 name 不能为空且长度不得超过 80 字符。",
                new { source = sourceLabel });
        }

        if (string.IsNullOrWhiteSpace(manifest.Kind) || !ExtensionProtocolConsts.AllowedKinds.Contains(manifest.Kind))
        {
            throw ExtensionException.Forbidden(
                $"扩展清单 kind '{manifest.Kind}' 不在受控白名单内（read_only_analyzer | check_preset_bridge | report_exporter）。",
                new { source = sourceLabel, kind = manifest.Kind });
        }

        if (manifest.Permissions is null || manifest.Permissions.Count == 0)
        {
            throw ExtensionException.Forbidden(
                "扩展清单必须显式声明至少一项最小权限白名单项。",
                new { source = sourceLabel, id = manifest.Id });
        }

        HashSet<string> permSet = new(StringComparer.Ordinal);
        foreach (string rawPerm in manifest.Permissions)
        {
            string perm = rawPerm?.Trim() ?? string.Empty;
            if (!ExtensionProtocolConsts.AllowedPermissions.Contains(perm))
            {
                throw ExtensionException.Forbidden(
                    $"扩展清单声明了未授权权限 '{perm}'（仅允许：{string.Join(", ", ExtensionProtocolConsts.AllowedPermissions)}）。",
                    new { source = sourceLabel, id = manifest.Id, permission = perm });
            }

            permSet.Add(perm);
        }

        if (manifest.Commands is null ||
            manifest.Commands.Count < ExtensionProtocolConsts.MIN_COMMANDS_PER_EXTENSION ||
            manifest.Commands.Count > ExtensionProtocolConsts.MAX_COMMANDS_PER_EXTENSION)
        {
            throw ExtensionException.InvalidInput(
                $"扩展清单 commands 数量必须在 {ExtensionProtocolConsts.MIN_COMMANDS_PER_EXTENSION}..{ExtensionProtocolConsts.MAX_COMMANDS_PER_EXTENSION} 之间。",
                new { source = sourceLabel, count = manifest.Commands?.Count ?? 0 });
        }

        HashSet<string> commandNames = new(StringComparer.Ordinal);
        for (int i = 0; i < manifest.Commands.Count; i++)
        {
            ExtensionCommandSpec cmd = manifest.Commands[i];
            if (string.IsNullOrWhiteSpace(cmd.Name) || !CommandNameRegex().IsMatch(cmd.Name))
            {
                throw ExtensionException.InvalidInput(
                    $"commands[{i}].name '{cmd.Name}' 格式无效（须匹配 ^[a-z][a-z0-9_-]{{0,47}}$）。",
                    new { source = sourceLabel, commandIndex = i, name = cmd.Name });
            }

            if (!commandNames.Add(cmd.Name))
            {
                throw ExtensionException.InvalidInput(
                    $"扩展清单存在重复命令名 '{cmd.Name}'。",
                    new { source = sourceLabel, command = cmd.Name });
            }

            ValidateCommandHandlerAndPermissions(manifest, cmd, permSet, sourceLabel);
            BoundedExtensionSchemaValidator.ValidateSchemaDefinition(cmd.InputSchema, $"commands.{cmd.Name}.inputSchema");
        }
    }

    private static void ValidateCommandHandlerAndPermissions(
        ExtensionManifest manifest,
        ExtensionCommandSpec cmd,
        HashSet<string> permSet,
        string? sourceLabel)
    {
        string handler = cmd.Handler?.Trim() ?? string.Empty;
        if (string.IsNullOrWhiteSpace(handler))
        {
            handler = manifest.Kind switch
            {
                ExtensionProtocolConsts.KIND_CHECK_PRESET_BRIDGE => ExtensionProtocolConsts.HANDLER_CHECK_PRESET,
                ExtensionProtocolConsts.KIND_REPORT_EXPORTER => ExtensionProtocolConsts.HANDLER_REPORT_EXPORT,
                _ => ExtensionProtocolConsts.HANDLER_REPO_HEALTH_AUDIT
            };
            cmd.Handler = handler;
        }

        if (!ExtensionProtocolConsts.AllowedHandlers.Contains(handler))
        {
            throw ExtensionException.Forbidden(
                $"命令 '{cmd.Name}' 引用了不受信任的执行处理器 '{handler}'；本机执行仅允许引用主仓 CheckPresets 或内置纯 C# 分析器。",
                new { source = sourceLabel, command = cmd.Name, handler });
        }

        if (manifest.Kind == ExtensionProtocolConsts.KIND_CHECK_PRESET_BRIDGE)
        {
            if (handler != ExtensionProtocolConsts.HANDLER_CHECK_PRESET)
            {
                throw ExtensionException.Forbidden(
                    $"check_preset_bridge 类型扩展命令 '{cmd.Name}' 的 handler 必须为 'check_preset'。",
                    new { source = sourceLabel, command = cmd.Name, handler });
            }

            if (!permSet.Contains(ExtensionProtocolConsts.PERM_CHECK_PRESET_INVOKE))
            {
                throw ExtensionException.Forbidden(
                    $"check_preset_bridge 类型扩展必须显式声明权限 '{ExtensionProtocolConsts.PERM_CHECK_PRESET_INVOKE}'。",
                    new { source = sourceLabel, id = manifest.Id });
            }

            if (string.IsNullOrWhiteSpace(cmd.CheckPreset))
            {
                throw ExtensionException.InvalidInput(
                    $"check_preset_bridge 命令 '{cmd.Name}' 必须声明 checkPreset（引用主仓已受信任的 CheckPresets 名称）。",
                    new { source = sourceLabel, command = cmd.Name });
            }
        }
        else if (handler == ExtensionProtocolConsts.HANDLER_CHECK_PRESET || !string.IsNullOrWhiteSpace(cmd.CheckPreset))
        {
            throw ExtensionException.Forbidden(
                $"非 check_preset_bridge 类型扩展禁止引用 check_preset 或声明 checkPreset（命令 '{cmd.Name}'）。",
                new { source = sourceLabel, command = cmd.Name, kind = manifest.Kind });
        }

        if (manifest.Kind == ExtensionProtocolConsts.KIND_REPORT_EXPORTER &&
            !permSet.Contains(ExtensionProtocolConsts.PERM_STORAGE_EXPORT))
        {
            throw ExtensionException.Forbidden(
                $"report_exporter 类型扩展必须显式声明权限 '{ExtensionProtocolConsts.PERM_STORAGE_EXPORT}'。",
                new { source = sourceLabel, id = manifest.Id });
        }

        if (!string.IsNullOrWhiteSpace(cmd.ReportFormat) &&
            !string.Equals(cmd.ReportFormat, "json", StringComparison.OrdinalIgnoreCase) &&
            !string.Equals(cmd.ReportFormat, "markdown", StringComparison.OrdinalIgnoreCase))
        {
            throw ExtensionException.InvalidInput(
                $"命令 '{cmd.Name}' 的 reportFormat 仅支持 json 或 markdown。",
                new { source = sourceLabel, command = cmd.Name, reportFormat = cmd.ReportFormat });
        }
    }

    private static void ScanForForbiddenKeys(JsonElement element, string path, string? sourceLabel)
    {
        if (element.ValueKind == JsonValueKind.Object)
        {
            foreach (JsonProperty prop in element.EnumerateObject())
            {
                if (ExtensionProtocolConsts.ForbiddenManifestKeys.Contains(prop.Name))
                {
                    throw ExtensionException.Forbidden(
                        $"扩展清单禁止声明任意 Shell/脚本执行字段 '{prop.Name}'（位置：{path}.{prop.Name}）；仅允许引用主仓受信任 CheckPresets 或内置纯 C# 分析器。",
                        new { source = sourceLabel, path = $"{path}.{prop.Name}", forbiddenKey = prop.Name });
                }

                // 不深入 inputSchema 的 properties 字段名（允许表单参数名如 "cmd" 或 "script"？为了安全也只扫描清单结构层，不阻断 schema 内部参数描述，但 schema 自己仍受封闭校验）
                if (!string.Equals(prop.Name, "inputSchema", StringComparison.OrdinalIgnoreCase))
                {
                    ScanForForbiddenKeys(prop.Value, $"{path}.{prop.Name}", sourceLabel);
                }
            }
        }
        else if (element.ValueKind == JsonValueKind.Array)
        {
            int idx = 0;
            foreach (JsonElement item in element.EnumerateArray())
            {
                ScanForForbiddenKeys(item, $"{path}[{idx}]", sourceLabel);
                idx++;
            }
        }
    }
}
