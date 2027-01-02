using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using AgentBoard.Protocol;

namespace AgentBoard.Cli;

/// <summary>
/// 通用命令行参数解析器：
/// - 剥离全局参数（支持出现在子命令前或后）；
/// - 收集位置参数与命名选项（支持 --key val、--key=val、-m val、重复选项、--no-flag）；
/// - 支持所有长正文参数的 --<field>-file <path>、--<field>-stdin、@<path>/@- 与全局 --input <file|->。
/// </summary>
internal sealed class ParsedCommandArgs
{
    private readonly Dictionary<string, List<string>> _options = new(StringComparer.OrdinalIgnoreCase);
    private string? _cachedStdin;
    private bool _stdinRead;

    public List<string> Positionals { get; } = [];
    public CliRuntimeOptions Global { get; } = new();
    public JsonObject? BaseInputObject { get; private set; }

    public static ParsedCommandArgs Parse(string[] rawArgs)
    {
        ParsedCommandArgs parsed = new();
        bool afterDoubleDash = false;

        for (int i = 0; i < rawArgs.Length; i++)
        {
            string token = rawArgs[i];
            if (afterDoubleDash)
            {
                parsed.Positionals.Add(token);
                continue;
            }

            if (token == "--")
            {
                afterDoubleDash = true;
                continue;
            }

            if (token is "-h" or "--help")
            {
                parsed.Global.HelpRequested = true;
                continue;
            }

            if (token is "-V" or "--version")
            {
                parsed.Global.VersionRequested = true;
                continue;
            }

            if (token.StartsWith("--", StringComparison.Ordinal))
            {
                string key;
                string? inlineValue = null;
                int eqIdx = token.IndexOf('=', StringComparison.Ordinal);
                if (eqIdx > 2)
                {
                    key = token[2..eqIdx];
                    inlineValue = token[(eqIdx + 1)..];
                }
                else
                {
                    key = token[2..];
                }

                if (TryConsumeGlobalOption(parsed.Global, key, inlineValue, rawArgs, ref i))
                {
                    continue;
                }

                // 布尔/标志选项（-stdin 结尾或无后继显式布尔值）
                if (inlineValue is not null)
                {
                    parsed.AddOption(key, inlineValue);
                }
                else if (IsKnownFlagOnlyOption(key))
                {
                    if (!key.EndsWith("-stdin", StringComparison.OrdinalIgnoreCase) &&
                        i + 1 < rawArgs.Length &&
                        IsExplicitBoolLiteral(rawArgs[i + 1]))
                    {
                        parsed.AddOption(key, rawArgs[++i]);
                    }
                    else
                    {
                        parsed.AddOption(key, "true");
                    }
                }
                else if (i + 1 >= rawArgs.Length ||
                         LooksLikeNextOption(rawArgs[i + 1]))
                {
                    parsed.AddOption(key, "true");
                }
                else
                {
                    parsed.AddOption(key, rawArgs[++i]);
                }

                continue;
            }

            if (token.Length == 2 && token[0] == '-' && char.IsLetter(token[1]))
            {
                string mapped = MapShortFlag(token[1]);
                if (i + 1 < rawArgs.Length && !LooksLikeNextOption(rawArgs[i + 1]))
                {
                    parsed.AddOption(mapped, rawArgs[++i]);
                }
                else
                {
                    parsed.AddOption(mapped, "true");
                }

                continue;
            }

            parsed.Positionals.Add(token);
        }

        if (!string.IsNullOrWhiteSpace(parsed.Global.InputPath))
        {
            parsed.LoadBaseInputObject(parsed.Global.InputPath!);
        }

        return parsed;
    }

    private static bool TryConsumeGlobalOption(
        CliRuntimeOptions global,
        string key,
        string? inlineValue,
        string[] rawArgs,
        ref int index)
    {
        switch (key.ToLowerInvariant())
        {
            case "repo":
            case "repo-id":
                global.Repo = RequireOptionValue(key, inlineValue, rawArgs, ref index);
                return true;

            case "task":
            case "task-id":
                string rawTask = RequireOptionValue(key, inlineValue, rawArgs, ref index);
                string normalizedTask = rawTask.Trim();
                if (normalizedTask.StartsWith('#') && normalizedTask.Length > 1)
                {
                    normalizedTask = normalizedTask[1..];
                }

                if (!long.TryParse(normalizedTask, NumberStyles.Integer, CultureInfo.InvariantCulture, out long tid) || tid <= 0)
                {
                    throw new CliUsageException($"--{key} 需要正整数工单 ID，实际收到：{rawTask}");
                }

                global.TaskId = tid;
                return true;

            case "server":
            case "server-url":
                global.ServerUrl = RequireOptionValue(key, inlineValue, rawArgs, ref index);
                return true;

            case "user-home":
                global.UserHome = RequireOptionValue(key, inlineValue, rawArgs, ref index);
                return true;

            case "role":
                global.Role = RequireOptionValue(key, inlineValue, rawArgs, ref index);
                return true;

            case "profile":
            case "tool-profile":
                global.ToolProfile = RequireOptionValue(key, inlineValue, rawArgs, ref index);
                return true;

            case "input":
                global.InputPath = RequireOptionValue(key, inlineValue, rawArgs, ref index);
                return true;

            case "if-revision":
                string rawRev = RequireOptionValue(key, inlineValue, rawArgs, ref index);
                if (!long.TryParse(rawRev.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out long rev) || rev <= 0)
                {
                    throw new CliUsageException($"--if-revision 需要正整数修订号，实际收到：{rawRev}");
                }
                global.IfRevision = rev;
                return true;

            case "key":
            case "idempotency-key":
                string rawKey = RequireOptionValue(key, inlineValue, rawArgs, ref index).Trim();
                if (!ProtocolConsts.IsValidIdempotencyKey(rawKey))
                {
                    throw new CliUsageException($"--{key} 格式无效（须满足 {ProtocolConsts.IDEMPOTENCY_KEY_PATTERN}）：{rawKey}");
                }
                global.IdempotencyKey = rawKey;
                return true;

            case "brief":
                global.Brief = ParseInlineBoolOrTrue(inlineValue);
                return true;

            case "pretty":
                global.Pretty = ParseInlineBoolOrTrue(inlineValue);
                return true;

            case "text":
                global.TextOutput = ParseInlineBoolOrTrue(inlineValue);
                return true;

            case "no-auto-start":
                global.NoAutoStart = ParseInlineBoolOrTrue(inlineValue);
                return true;

            case "no-sync-env":
                global.NoSyncEnv = ParseInlineBoolOrTrue(inlineValue);
                return true;

            default:
                return false;
        }
    }

    private static string RequireOptionValue(string key, string? inlineValue, string[] rawArgs, ref int index)
    {
        if (inlineValue is not null)
        {
            return inlineValue;
        }

        if (index + 1 >= rawArgs.Length)
        {
            throw new CliUsageException($"参数 --{key} 缺少取值。");
        }

        return rawArgs[++index];
    }

    private static bool ParseInlineBoolOrTrue(string? inlineValue)
    {
        if (string.IsNullOrWhiteSpace(inlineValue))
        {
            return true;
        }

        return !string.Equals(inlineValue.Trim(), "false", StringComparison.OrdinalIgnoreCase) &&
               !string.Equals(inlineValue.Trim(), "0", StringComparison.Ordinal);
    }

    private static bool IsExplicitBoolLiteral(string token)
    {
        return string.Equals(token, "true", StringComparison.OrdinalIgnoreCase) ||
               string.Equals(token, "false", StringComparison.OrdinalIgnoreCase);
    }

    private static bool IsKnownFlagOnlyOption(string key)
    {
        if (key.EndsWith("-stdin", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        return key.ToLowerInvariant() switch
        {
            "wait" or "no-wait" or "block" or "ack" or "acknowledge-messages" or "skip-test-check"
                or "fast-slot" or "skip-conflict-precheck" or "force" or "force-run" or "force-full"
                or "full" or "include-full" or "active" or "active-only" or "terminal-only"
                or "include-child-tags" or "include-archived" or "archived-only" or "publish"
                or "publish-immediately" or "publish-drafts" or "auto-merge" or "no-auto-merge"
                or "require-walkthrough" or "require-parent-audit-round" or "unread" or "unread-only"
                or "live" or "pending" or "pending-only"
                or "mark-read" or "no-mark-read" or "ack-all" or "overwrite" or "replace-all"
                or "mark-as-plan" or "mark-plan" or "mark-as-walkthrough" or "mark-walkthrough"
                or "include-messages" or "raw" or "example" or "brief"
                or "read-content" or "quiet" or "auto-start" or "hook-mode" or "no-browser"
                or "include-subtasks" or "sync-in-background" or "wait-for-session-sync"
                or "unarchive" or "diff-stat" or "no-diff-stat" or "cleanup-worktree"
                or "no-cleanup-worktree" or "wake-existing" or "wake-existing-session"
                or "auto-complete-on-idle-push" or "allow-unbounded" or "write-walkthrough-skeleton"
                or "write-file" or "include-hidden" or "include-shadowed" or "include-disabled" or "include-rounds" or "create-directory"
                or "initialize-git" or "create-initial-commit" or "activate" or "allow-agent-self-expand-scope"
                or "allow-excluded-override" or "allow-dirty-inplace"
                or "clear-parent-task-id" or "clear-workflow-id" or "clear-workflow-inputs" or "clear-workflow-recipe"
                or "clear-walkthrough-doc-path" or "clear-base-branch-override" or "clear-review-timeout-seconds" or "clear-review-timeout" or "use-default-model"
                or "clear-parent-id" or "clear-default-model" or "clear-default-verify-preset"
                or "clear-default-require-walkthrough" or "clear-default-workflow-id"
                or "clear-default-workflow-inputs" or "clear-prompt-hint" or "clear-precheck-command"
                => true,
            _ => false
        };
    }

    private static bool LooksLikeNextOption(string token)
    {
        if (token == "-")
        {
            // 单独的 "-" 表示 stdin，不是 flag
            return false;
        }

        if (token.StartsWith("--", StringComparison.Ordinal))
        {
            return true;
        }

        // 支持负数（如 -1），仅把单字母短选项（如 -m/-t/-o/-d/-r）识别为下一个选项
        return token.Length == 2 && token[0] == '-' && char.IsLetter(token[1]);
    }

    private static string MapShortFlag(char c) => c switch
    {
        'm' => "summary",
        't' => "title",
        'd' => "description",
        'r' => "reason",
        'o' => "out",
        'f' => "file",
        'p' => "preset",
        'q' => "quiet",
        _ => c.ToString()
    };

    private void AddOption(string key, string value)
    {
        if (!_options.TryGetValue(key, out List<string>? list))
        {
            list = [];
            _options[key] = list;
        }

        list.Add(value);
    }

    private void LoadBaseInputObject(string inputPath)
    {
        string raw = inputPath.Trim() == "-"
            ? ReadStdinOnce()
            : ReadUtf8FileStrict(inputPath.Trim(), "--input");

        if (string.IsNullOrWhiteSpace(raw))
        {
            throw new CliUsageException("--input 提供的 JSON 内容不能为空。");
        }

        try
        {
            JsonNode? node = JsonNode.Parse(raw);
            if (node is not JsonObject obj)
            {
                throw new CliUsageException("--input 必须是 JSON 对象（{ ... }）。");
            }

            BaseInputObject = obj;
        }
        catch (JsonException ex)
        {
            throw new CliUsageException($"--input JSON 解析失败：{ex.Message}");
        }
    }

    public JsonObject CreateArgsBuilder()
    {
        if (BaseInputObject is null)
        {
            return new JsonObject();
        }

        return BaseInputObject.DeepClone().AsObject();
    }

    public bool HasOption(params string[] names)
    {
        foreach (string name in names)
        {
            if (_options.ContainsKey(name))
            {
                return true;
            }
        }

        return false;
    }

    public string? GetRawString(params string[] names)
    {
        foreach (string name in names)
        {
            if (_options.TryGetValue(name, out List<string>? list) && list.Count > 0)
            {
                return list[^1];
            }
        }

        return null;
    }

    /// <summary>
    /// 读取长正文或普通字符串参数：
    /// 依次检查 --<name>-file、--<name>-stdin、--<name>（支持 @<path> / @- / @@字面量转义）。
    /// </summary>
    public string? GetText(params string[] names)
    {
        foreach (string name in names)
        {
            if (_options.TryGetValue($"{name}-file", out List<string>? fileList) && fileList.Count > 0)
            {
                return ReadUtf8FileStrict(fileList[^1], $"--{name}-file");
            }

            if (_options.TryGetValue($"{name}-stdin", out List<string>? stdinList) && stdinList.Count > 0)
            {
                return ReadStdinOnce();
            }

            if (_options.TryGetValue(name, out List<string>? vals) && vals.Count > 0)
            {
                return ResolveAtFileOrLiteral(vals[^1], $"--{name}");
            }
        }

        return null;
    }

    public bool? GetBool(params string[] names)
    {
        foreach (string name in names)
        {
            if (_options.TryGetValue($"no-{name}", out List<string>? negList) && negList.Count > 0)
            {
                return !ParseStrictBool(negList[^1], $"--no-{name}");
            }

            if (_options.TryGetValue(name, out List<string>? list) && list.Count > 0)
            {
                return ParseStrictBool(list[^1], $"--{name}");
            }
        }

        return null;
    }

    public long? GetLong(params string[] names)
    {
        string? raw = GetRawString(names);
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        if (!long.TryParse(raw.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out long val))
        {
            throw new CliUsageException($"参数 --{names[0]} 需要整数，实际收到：{raw}");
        }

        return val;
    }

    public int? GetInt(params string[] names)
    {
        string? raw = GetRawString(names);
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        if (!int.TryParse(raw.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out int val))
        {
            throw new CliUsageException($"参数 --{names[0]} 需要整数，实际收到：{raw}");
        }

        return val;
    }

    public decimal? GetDecimal(params string[] names)
    {
        string? raw = GetRawString(names);
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        if (!decimal.TryParse(raw.Trim(), NumberStyles.Number, CultureInfo.InvariantCulture, out decimal val))
        {
            throw new CliUsageException($"参数 --{names[0]} 需要十进制数字，实际收到：{raw}");
        }

        return val;
    }

    public List<string>? GetStringList(params string[] names) => GetStringList(splitCommas: true, names);

    public List<string>? GetStringList(bool splitCommas, params string[] names)
    {
        List<string> results = [];
        bool found = false;

        foreach (string name in names)
        {
            if (_options.TryGetValue($"{name}-file", out List<string>? fileVals))
            {
                found = true;
                foreach (string f in fileVals)
                {
                    AddStringItemsFromText(results, ReadUtf8FileStrict(f, $"--{name}-file"), splitCommas);
                }
            }

            if (_options.TryGetValue($"{name}-stdin", out _))
            {
                found = true;
                AddStringItemsFromText(results, ReadStdinOnce(), splitCommas);
            }

            if (_options.TryGetValue(name, out List<string>? list))
            {
                found = true;
                foreach (string item in list)
                {
                    string resolved = ResolveAtFileOrLiteral(item, $"--{name}");
                    AddStringItemsFromText(results, resolved, splitCommas);
                }
            }
        }

        return found ? results : null;
    }

    public List<long>? GetLongList(params string[] names)
    {
        List<string>? rawList = GetStringList(names);
        if (rawList is null)
        {
            return null;
        }

        List<long> nums = [];
        foreach (string item in rawList)
        {
            if (!long.TryParse(item.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out long val))
            {
                throw new CliUsageException($"参数 --{names[0]} 包含非法整数：{item}");
            }

            nums.Add(val);
        }

        return nums;
    }

    public JsonObject? GetKeyValueObject(params string[] names)
    {
        List<string>? entries = GetStringList(splitCommas: false, names);
        if (entries is null || entries.Count == 0)
        {
            return null;
        }

        JsonObject map = new();
        foreach (string rawEntry in entries)
        {
            string entry = rawEntry.Trim();
            if (string.IsNullOrEmpty(entry))
            {
                continue;
            }

            if (entry.StartsWith('{'))
            {
                try
                {
                    JsonNode? parsed = JsonNode.Parse(entry);
                    if (parsed is JsonObject obj)
                    {
                        foreach (KeyValuePair<string, JsonNode?> kv in obj)
                        {
                            map[kv.Key] = kv.Value?.DeepClone();
                        }
                        continue;
                    }
                }
                catch (JsonException ex)
                {
                    throw new CliUsageException($"参数 --{names[0]} JSON 对象解析失败：{ex.Message}");
                }
            }

            int eq = entry.IndexOf('=', StringComparison.Ordinal);
            if (eq <= 0)
            {
                throw new CliUsageException($"参数 --{names[0]} 项 '{entry}' 格式无效，期望 key=value 或 JSON 对象。");
            }

            string key = entry[..eq].Trim();
            string val = entry[(eq + 1)..];
            map[key] = val;
        }

        return map.Count > 0 ? map : null;
    }

    public JsonNode? GetJsonNode(params string[] names)
    {
        string? raw = GetText(names);
        if (raw is null)
        {
            return null;
        }

        try
        {
            return JsonNode.Parse(raw);
        }
        catch (JsonException ex)
        {
            throw new CliUsageException($"参数 --{names[0]} JSON 解析失败：{ex.Message}");
        }
    }

    public long? TryParsePositionalLong(int index)
    {
        if (index < 0 || index >= Positionals.Count)
        {
            return null;
        }

        string token = Positionals[index].Trim();
        if (token.StartsWith('#') && token.Length > 1)
        {
            token = token[1..];
        }

        return long.TryParse(token, NumberStyles.Integer, CultureInfo.InvariantCulture, out long val) && val > 0
            ? val
            : null;
    }

    public long RequireTaskId(int positionalIndex, ResolvedCliContext context, string optionName = "task-id")
    {
        long? id = GetLong(optionName, "task")
            ?? TryParsePositionalLong(positionalIndex)
            ?? context.TaskId;
        if (id is null or <= 0)
        {
            throw new CliUsageException("缺少工单 ID（可传位置参数、--task <id> 或环境变量 AGENTBOARD_TASK_ID）。");
        }

        return id.Value;
    }

    public long? OptionalTaskId(int positionalIndex, ResolvedCliContext context, string optionName = "task-id")
    {
        return GetLong(optionName, "task")
            ?? TryParsePositionalLong(positionalIndex)
            ?? context.TaskId;
    }

    public string ResolveAtFileOrLiteral(string raw, string flagLabel)
    {
        if (raw == "@-")
        {
            return ReadStdinOnce();
        }

        if (raw.StartsWith("@@", StringComparison.Ordinal))
        {
            return raw[1..];
        }

        if (raw.StartsWith('@') && raw.Length > 1)
        {
            string candidatePath = raw[1..];
            if (File.Exists(candidatePath))
            {
                return ReadUtf8FileStrict(candidatePath, flagLabel);
            }

            // 若明显是文件路径形式（含路径分隔符或常见文本扩展名）但文件不存在，立即报错退出码 2 避免静默误传字面量
            if (LooksLikeFilePath(candidatePath))
            {
                throw new CliUsageException($"参数 {flagLabel} 引用的文件不存在：{candidatePath}");
            }
        }

        return raw;
    }

    private static bool LooksLikeFilePath(string path)
    {
        if (path.Contains('/', StringComparison.Ordinal) ||
            path.Contains('\\', StringComparison.Ordinal) ||
            path.StartsWith('.'))
        {
            return true;
        }

        string ext = Path.GetExtension(path);
        return ext.Length is >= 2 and <= 6 &&
               ext.ToLowerInvariant() is ".md" or ".txt" or ".json" or ".yaml" or ".yml" or ".log" or ".xml" or ".cs" or ".ts" or ".js";
    }

    private static void AddStringItemsFromText(List<string> target, string raw, bool splitCommas)
    {
        string trimmed = raw.Trim();
        if (trimmed.StartsWith('[') && trimmed.EndsWith(']'))
        {
            try
            {
                JsonNode? node = JsonNode.Parse(trimmed);
                if (node is JsonArray arr)
                {
                    foreach (JsonNode? el in arr)
                    {
                        if (el is not null)
                        {
                            target.Add(el.ToString());
                        }
                    }

                    return;
                }
            }
            catch
            {
                // 非法 JSON 数组时按普通文本回退处理
            }
        }

        if (raw.Contains('\n', StringComparison.Ordinal))
        {
            foreach (string line in raw.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
            {
                string s = line.Trim();
                if (!string.IsNullOrEmpty(s))
                {
                    target.Add(s);
                }
            }

            return;
        }

        if (splitCommas && raw.Contains(',', StringComparison.Ordinal))
        {
            foreach (string part in raw.Split(',', StringSplitOptions.RemoveEmptyEntries))
            {
                string s = part.Trim();
                if (!string.IsNullOrEmpty(s))
                {
                    target.Add(s);
                }
            }

            return;
        }

        if (!string.IsNullOrWhiteSpace(raw))
        {
            target.Add(raw.Trim());
        }
    }

    private static bool ParseStrictBool(string raw, string flagLabel)
    {
        return raw.Trim().ToLowerInvariant() switch
        {
            "true" or "1" or "yes" => true,
            "false" or "0" or "no" => false,
            _ => throw new CliUsageException($"参数 {flagLabel} 需要布尔值（true/false），实际收到：{raw}")
        };
    }

    private static string ReadUtf8FileStrict(string path, string flagLabel)
    {
        string full = Path.GetFullPath(path);
        if (!File.Exists(full))
        {
            throw new CliUsageException($"参数 {flagLabel} 指定的文件不存在：{full}");
        }

        return File.ReadAllText(full, Encoding.UTF8);
    }

    private string ReadStdinOnce()
    {
        if (!_stdinRead)
        {
            _cachedStdin = Console.In.ReadToEnd();
            _stdinRead = true;
        }

        return _cachedStdin ?? string.Empty;
    }

    public static void SetIfNotNull(JsonObject target, string prop, string? value)
    {
        if (value is not null)
        {
            target[prop] = value;
        }
    }

    public static void SetIfNotNull(JsonObject target, string prop, long? value)
    {
        if (value.HasValue)
        {
            target[prop] = value.Value;
        }
    }

    public static void SetIfNotNull(JsonObject target, string prop, int? value)
    {
        if (value.HasValue)
        {
            target[prop] = value.Value;
        }
    }

    public static void SetIfNotNull(JsonObject target, string prop, bool? value)
    {
        if (value.HasValue)
        {
            target[prop] = value.Value;
        }
    }

    public static void SetIfNotNull(JsonObject target, string prop, List<string>? values)
    {
        if (values is null)
        {
            return;
        }

        JsonArray arr = [];
        foreach (string item in values)
        {
            arr.Add((JsonNode?)JsonValue.Create(item));
        }

        target[prop] = arr;
    }

    public static void SetIfNotNull(JsonObject target, string prop, List<long>? values)
    {
        if (values is null)
        {
            return;
        }

        JsonArray arr = [];
        foreach (long item in values)
        {
            arr.Add((JsonNode?)JsonValue.Create(item));
        }

        target[prop] = arr;
    }

    public static void SetIfNotNull(JsonObject target, string prop, JsonNode? node)
    {
        if (node is not null)
        {
            target[prop] = node.DeepClone();
        }
    }
}
