using System.Text;

namespace AgentBoard.Protocol;

public sealed class CliParameterPropertySchema
{
    public string Type { get; set; } = "string";
    public string? Flag { get; set; }
    public string[]? Enum { get; set; }
    public string? Default { get; set; }
    public string? Description { get; set; }
}

public sealed class CliClosedParameterSchema
{
    public string Type { get; set; } = "object";
    public bool AdditionalProperties { get; set; } = false;
    public string[] Required { get; set; } = [];
    public Dictionary<string, CliParameterPropertySchema> Properties { get; set; } = new(StringComparer.Ordinal);
}

public sealed class CliCommandSchemaDescriptor
{
    public string Topic { get; set; } = string.Empty;
    public string Command { get; set; } = string.Empty;
    public string? Tool { get; set; }
    public string[] Roles { get; set; } = [];
    public bool Mutating { get; set; }
    public bool Idempotent { get; set; }
    public string RevisionCheck { get; set; } = "none";
    public bool SupportsBrief { get; set; }
    public string Summary { get; set; } = string.Empty;
    public CliClosedParameterSchema Parameters { get; set; } = new();
    public string? Example { get; set; }
}

public sealed class CliErrorCodeDescriptor
{
    public int HttpStatus { get; set; }
    public int ExitCode { get; set; }
    public bool Retryable { get; set; }
    public string Description { get; set; } = string.Empty;
}

public sealed class CliCapabilitiesSchemaResponse
{
    public string Protocol { get; set; } = ProtocolConsts.COLLAB_PROTOCOL_VERSION;
    public int SchemaVersion { get; set; } = 1;
    public string RoleFilter { get; set; } = "all";
    public string? Topic { get; set; }
    public string IdempotencyKeyPattern { get; set; } = ProtocolConsts.IDEMPOTENCY_KEY_PATTERN;
    public Dictionary<string, string> Headers { get; set; } = new(StringComparer.Ordinal);
    public Dictionary<string, string> ExitCodes { get; set; } = new(StringComparer.Ordinal);
    public Dictionary<string, CliErrorCodeDescriptor> ErrorCodes { get; set; } = new(StringComparer.Ordinal);
    public CliClosedParameterSchema GlobalOptions { get; set; } = new();
    public string[] AvailableTopics { get; set; } = [];
    public int CommandCount { get; set; }
    public List<CliCommandSchemaDescriptor> Commands { get; set; } = [];
}

/// <summary>
/// 离线机器自省能力目录（零服务端依赖、NativeAOT 零反射）：
/// 供 `agentboard schema [topic] [--role worker|orchestrator|ops] [--example]` 与 `GET /api/cli/schema` 共用，
/// 输出封闭参数子集 Schema（additionalProperties: false）、角色权限、读写/幂等/修订号要求、退出码表与最小可运行样例。
/// </summary>
public static class CliCapabilitiesCatalog
{
    private static readonly string[] RolesWorkerAll = [ProtocolConsts.ROLE_WORKER, ProtocolConsts.ROLE_ORCHESTRATOR, ProtocolConsts.ROLE_OPS];
    private static readonly string[] RolesOrchOps = [ProtocolConsts.ROLE_ORCHESTRATOR, ProtocolConsts.ROLE_OPS];
    private static readonly string[] RolesOpsOnly = [ProtocolConsts.ROLE_OPS];

    private static readonly CliCommandSchemaDescriptor[] AllCommands = BuildAllCommands();
    private static readonly string[] AllTopics = BuildAllTopics(AllCommands);

    public static IReadOnlyList<string> GetAvailableTopics() => AllTopics;

    public static CliCapabilitiesSchemaResponse BuildSchema(
        string? topic = null,
        string? role = null,
        bool includeExamples = false)
    {
        string normalizedRole = NormalizeRoleFilter(role);
        string? normalizedTopic = NormalizeTopicFilter(topic);

        List<CliCommandSchemaDescriptor> matched = [];
        foreach (CliCommandSchemaDescriptor item in AllCommands)
        {
            if (normalizedTopic is not null &&
                !string.Equals(item.Topic, normalizedTopic, StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            if (normalizedRole != "all" && !ContainsRole(item.Roles, normalizedRole))
            {
                continue;
            }

            matched.Add(CloneDescriptor(item, includeExamples || normalizedTopic is not null));
        }

        string[] topicsForRole = BuildRoleTopics(normalizedRole);

        return new CliCapabilitiesSchemaResponse
        {
            Protocol = ProtocolConsts.COLLAB_PROTOCOL_VERSION,
            SchemaVersion = 1,
            RoleFilter = normalizedRole,
            Topic = normalizedTopic,
            IdempotencyKeyPattern = ProtocolConsts.IDEMPOTENCY_KEY_PATTERN,
            Headers = BuildHeadersMap(),
            ExitCodes = BuildExitCodesMap(),
            ErrorCodes = BuildErrorCodesMap(),
            GlobalOptions = BuildGlobalOptionsSchema(),
            AvailableTopics = topicsForRole,
            CommandCount = matched.Count,
            Commands = matched
        };
    }

    public static string FormatTextSummary(CliCapabilitiesSchemaResponse schema)
    {
        StringBuilder sb = new();
        sb.AppendLine($"AgentBoard CLI Schema ({schema.Protocol}, v{schema.SchemaVersion}) | role={schema.RoleFilter}{(schema.Topic is null ? string.Empty : $" | topic={schema.Topic}")}");
        sb.AppendLine($"Topics: {string.Join(", ", schema.AvailableTopics)}");
        sb.AppendLine($"Commands ({schema.CommandCount}):");
        foreach (CliCommandSchemaDescriptor cmd in schema.Commands)
        {
            string flags = cmd.Mutating ? "write" : "read";
            if (cmd.Idempotent)
            {
                flags += ",idempotent";
            }
            if (cmd.RevisionCheck != "none")
            {
                flags += $",rev:{cmd.RevisionCheck}";
            }
            if (cmd.SupportsBrief)
            {
                flags += ",brief";
            }

            sb.AppendLine($"  {cmd.Command} [{flags}] -> {cmd.Tool ?? "local"} | {cmd.Summary}");
            if (!string.IsNullOrWhiteSpace(cmd.Example))
            {
                sb.AppendLine($"    example: {cmd.Example}");
            }
        }

        return sb.ToString().TrimEnd();
    }

    private static string NormalizeRoleFilter(string? rawRole)
    {
        if (string.IsNullOrWhiteSpace(rawRole))
        {
            return "all";
        }

        string trimmed = rawRole.Trim().ToLowerInvariant();
        return trimmed switch
        {
            ProtocolConsts.ROLE_WORKER => ProtocolConsts.ROLE_WORKER,
            ProtocolConsts.ROLE_ORCHESTRATOR => ProtocolConsts.ROLE_ORCHESTRATOR,
            ProtocolConsts.ROLE_OPS => ProtocolConsts.ROLE_OPS,
            "all" or "full" or "default" => "all",
            _ => throw new ArgumentException($"不支持的 --role 值 '{rawRole}'（仅支持 worker / orchestrator / ops）。")
        };
    }

    private static string? NormalizeTopicFilter(string? rawTopic)
    {
        if (string.IsNullOrWhiteSpace(rawTopic))
        {
            return null;
        }

        string normalized = rawTopic.Trim().ToLowerInvariant();
        normalized = normalized switch
        {
            "scope" or "audit" => "gov",
            "workflow" => "wf",
            "message" or "messages" => "msg",
            "files" or "attachment" or "attachments" => "file",
            "knowledge" => "kb",
            "extension" or "extensions" => "ext",
            "bricks" => "brick",
            "tasks" => "task",
            _ => normalized
        };

        foreach (string candidate in AllTopics)
        {
            if (string.Equals(candidate, normalized, StringComparison.OrdinalIgnoreCase))
            {
                return candidate;
            }
        }

        throw new ArgumentException($"未知的 schema topic '{rawTopic}'。可用主题：{string.Join(", ", AllTopics)}");
    }

    private static bool ContainsRole(string[] roles, string role)
    {
        foreach (string r in roles)
        {
            if (string.Equals(r, role, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return false;
    }

    private static string[] BuildRoleTopics(string normalizedRole)
    {
        List<string> result = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        foreach (CliCommandSchemaDescriptor cmd in AllCommands)
        {
            if (normalizedRole != "all" && !ContainsRole(cmd.Roles, normalizedRole))
            {
                continue;
            }

            if (seen.Add(cmd.Topic))
            {
                result.Add(cmd.Topic);
            }
        }

        return [.. result];
    }

    private static CliCommandSchemaDescriptor CloneDescriptor(CliCommandSchemaDescriptor src, bool includeExample)
    {
        Dictionary<string, CliParameterPropertySchema> clonedProps = new(StringComparer.Ordinal);
        foreach (KeyValuePair<string, CliParameterPropertySchema> kv in src.Parameters.Properties)
        {
            clonedProps[kv.Key] = new CliParameterPropertySchema
            {
                Type = kv.Value.Type,
                Flag = kv.Value.Flag,
                Enum = kv.Value.Enum is null ? null : [.. kv.Value.Enum],
                Default = kv.Value.Default,
                Description = kv.Value.Description
            };
        }

        return new CliCommandSchemaDescriptor
        {
            Topic = src.Topic,
            Command = src.Command,
            Tool = src.Tool,
            Roles = [.. src.Roles],
            Mutating = src.Mutating,
            Idempotent = src.Idempotent,
            RevisionCheck = src.RevisionCheck,
            SupportsBrief = src.SupportsBrief,
            Summary = src.Summary,
            Parameters = new CliClosedParameterSchema
            {
                Type = "object",
                AdditionalProperties = false,
                Required = [.. src.Parameters.Required],
                Properties = clonedProps
            },
            Example = includeExample ? src.Example : null
        };
    }

    private static string[] BuildAllTopics(CliCommandSchemaDescriptor[] commands)
    {
        List<string> topics = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        foreach (CliCommandSchemaDescriptor c in commands)
        {
            if (seen.Add(c.Topic))
            {
                topics.Add(c.Topic);
            }
        }

        return [.. topics];
    }

    private static Dictionary<string, string> BuildHeadersMap() => new(StringComparer.Ordinal)
    {
        [ProtocolConsts.HEADER_PROTOCOL] = ProtocolConsts.COLLAB_PROTOCOL_VERSION,
        [ProtocolConsts.HEADER_IF_REVISION] = "Expected task Revision (positive integer) for optimistic concurrency",
        [ProtocolConsts.HEADER_IDEMPOTENCY_KEY] = $"Idempotency key matching {ProtocolConsts.IDEMPOTENCY_KEY_PATTERN}",
        [ProtocolConsts.HEADER_BRIEF] = "true|false to enable compact response projection",
        [ProtocolConsts.HEADER_REPO] = "Target repository ID or path",
        [ProtocolConsts.HEADER_TASK] = "Target task ID",
        [ProtocolConsts.HEADER_ROLE] = "worker|orchestrator|ops (narrow-only)",
        [ProtocolConsts.HEADER_BOOT_ID] = "Server process boot identifier"
    };

    private static Dictionary<string, string> BuildExitCodesMap() => new(StringComparer.Ordinal)
    {
        ["0"] = "Success",
        ["1"] = "ServerOrUnknownError",
        ["2"] = "InvalidArguments",
        ["3"] = "NotFound",
        ["4"] = "ConflictOrGovernanceGate",
        ["5"] = "Forbidden",
        ["6"] = "ServerUnreachable",
        ["130"] = "Interrupted"
    };

    private static Dictionary<string, CliErrorCodeDescriptor> BuildErrorCodesMap() => new(StringComparer.Ordinal)
    {
        [CliErrorCodes.STALE_REVISION] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = false,
            Description = "Optimistic concurrency conflict; re-read task state and never silently overwrite."
        },
        [CliErrorCodes.STALE_GRAPH_VERSION] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = false,
            Description = "Workflow graph_version or current_execution_id CAS conflict; re-read workflow status and retry."
        },
        [CliErrorCodes.POLICY_REQUIRES_SPLICE] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = false,
            Description = "Scope or tag change activated stricter workflow policy; run wf splice to insert missing verified bricks first."
        },
        [CliErrorCodes.DRAFT_BRICK_UNAPPROVED] = new()
        {
            HttpStatus = 403,
            ExitCode = CliExitCodes.Forbidden,
            Retryable = false,
            Description = "Referenced draft brick has not passed independent trial approval or SHA-256 verification."
        },
        [CliErrorCodes.IDEMPOTENCY_KEY_CONFLICT] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = false,
            Description = "Same idempotency key reused with a different canonical request digest."
        },
        [CliErrorCodes.WORKSPACE_DIVERGED] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = false,
            Description = "Workspace fingerprint diverged from expected checkpoint."
        },
        [CliErrorCodes.STEERING_REJECTED] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = false,
            Description = "Mid-flight steering note rejected by current workflow/task state."
        },
        [CliErrorCodes.EXTENSION_FORBIDDEN] = new()
        {
            HttpStatus = 403,
            ExitCode = CliExitCodes.Forbidden,
            Retryable = false,
            Description = "Extension execution forbidden by policy or role."
        },
        [CliErrorCodes.EXTENSION_INVALID_INPUT] = new()
        {
            HttpStatus = 400,
            ExitCode = CliExitCodes.InvalidArguments,
            Retryable = false,
            Description = "Extension input failed closed schema validation."
        },
        [CliErrorCodes.EXTENSION_PLAN_EXPIRED] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = false,
            Description = "Signed extension execution plan expired."
        },
        [CliErrorCodes.GOVERNANCE_GATE] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = false,
            Description = "Blocked by scope, review, plan, or delivery governance gate."
        },
        [CliErrorCodes.CLI_ROLE_FORBIDDEN] = new()
        {
            HttpStatus = 403,
            ExitCode = CliExitCodes.Forbidden,
            Retryable = false,
            Description = "Tool or action disallowed for current role."
        },
        [CliErrorCodes.CLI_TOOL_FORBIDDEN] = new()
        {
            HttpStatus = 403,
            ExitCode = CliExitCodes.Forbidden,
            Retryable = false,
            Description = "App-only or unknown tool forbidden via CLI."
        },
        [CliErrorCodes.INVALID_ARGUMENTS] = new()
        {
            HttpStatus = 400,
            ExitCode = CliExitCodes.InvalidArguments,
            Retryable = false,
            Description = "Malformed or missing CLI arguments or headers."
        },
        [CliErrorCodes.NOT_FOUND] = new()
        {
            HttpStatus = 404,
            ExitCode = CliExitCodes.NotFound,
            Retryable = false,
            Description = "Requested task, file, or resource not found."
        },
        [CliErrorCodes.NO_ACTIVE_REPOSITORY] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = false,
            Description = "No active repository selected or requested repository unavailable."
        },
        [CliErrorCodes.INPLACE_WORKSPACE_BUSY] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = true,
            Description = "InPlaceBackup repository is currently busy with an active write task; wait or pass --allow-dirty-inplace explicitly."
        },
        [CliErrorCodes.DELEGATION_DEPTH_EXCEEDED] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = false,
            Description = "Delegation nesting exceeded MaxDelegationDepth=2 (Depth 0 -> 1 -> 2)."
        },
        [CliErrorCodes.DELEGATION_CONCURRENCY_LIMIT_REACHED] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = true,
            Description = "Global concurrent delegation limit reached."
        },
        [CliErrorCodes.DELEGATION_DEPTH1_SLOT_LIMIT_REACHED] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = true,
            Description = "Depth 1 delegation concurrency tier reached (Depth 2 slots remain reserved to prevent nested wait deadlocks)."
        },
        [CliErrorCodes.DELEGATION_BUDGET_EXCEEDED] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = false,
            Description = "Delegation token or cost slice exceeds remaining root delegation budget."
        },
        [CliErrorCodes.DELEGATED_ADAPTER_UNAVAILABLE] = new()
        {
            HttpStatus = 409,
            ExitCode = CliExitCodes.ConflictOrGovernanceGate,
            Retryable = true,
            Description = "No managed harness adapter is available to host this delegated run and caller-driven fallback is disabled."
        },
        [CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN] = new()
        {
            HttpStatus = 403,
            ExitCode = CliExitCodes.Forbidden,
            Retryable = false,
            Description = "Worker session or isolated worktree caller is forbidden from orchestrator flow-control actions."
        },
        [CliErrorCodes.APPROVAL_REQUIRES_HUMAN] = new()
        {
            HttpStatus = 403,
            ExitCode = CliExitCodes.Forbidden,
            Retryable = false,
            Description = "Approval step requires human UI approval (RequiredHuman) and cannot be resolved by an orchestrator session."
        },
        [CliErrorCodes.ORCHESTRATOR_SESSION_REQUIRED] = new()
        {
            HttpStatus = 403,
            ExitCode = CliExitCodes.Forbidden,
            Retryable = false,
            Description = "Orchestrator flow-control action requires an authenticated orchestrator session ID."
        },
        [CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID] = new()
        {
            HttpStatus = 403,
            ExitCode = CliExitCodes.Forbidden,
            Retryable = false,
            Description = "Missing or invalid orchestrator capability token (X-AgentBoard-Orchestrator-Token)."
        },
        [CliErrorCodes.UI_OR_ORCHESTRATOR_AUTH_REQUIRED] = new()
        {
            HttpStatus = 403,
            ExitCode = CliExitCodes.Forbidden,
            Retryable = false,
            Description = "High-risk HTTP endpoint requires trusted local UI credentials or an authenticated orchestrator capability token."
        }
    };

    private static CliClosedParameterSchema BuildGlobalOptionsSchema() => Schema(
        required: [],
        props: new Dictionary<string, CliParameterPropertySchema>(StringComparer.Ordinal)
        {
            ["repo"] = Prop("string", "--repo", description: "Target repository ID or local path"),
            ["task"] = Prop("integer", "--task", description: "Target task ID"),
            ["ifRevision"] = Prop("integer", "--if-revision", description: "Optimistic concurrency revision guard (returns 409 STALE_REVISION on mismatch)"),
            ["idempotencyKey"] = Prop("string", "--key|--idempotency-key", description: $"Idempotency key ({ProtocolConsts.IDEMPOTENCY_KEY_PATTERN})"),
            ["brief"] = Prop("boolean", "--brief", defaultVal: "false", description: "Compact projected output for large responses"),
            ["role"] = Prop("string", "--role", enumVals: ["worker", "orchestrator", "ops"], description: "Narrow-only tool permission role"),
            ["input"] = Prop("string", "--input", description: "Base JSON object file path or '-' for stdin"),
            ["pretty"] = Prop("boolean", "--pretty", defaultVal: "false", description: "Pretty-print JSON output"),
            ["text"] = Prop("boolean", "--text", defaultVal: "false", description: "Plain text output")
        });

    private static CliCommandSchemaDescriptor[] BuildAllCommands() =>
    [
        // schema (offline)
        Cmd("schema", "schema [topic]", null, RolesWorkerAll, false, true, "none", false,
            "Offline machine-introspectable CLI schema and capabilities catalog",
            Schema([], new()
            {
                ["topic"] = Prop("string", "positional[1]", description: "Optional command topic filter"),
                ["role"] = Prop("string", "--role", enumVals: ["worker", "orchestrator", "ops"]),
                ["example"] = Prop("boolean", "--example", defaultVal: "false", description: "Include runnable minimal examples")
            }),
            "agentboard schema task --role worker --example"),

        // task
        Cmd("task", "task get [taskId]", "board_get_task", RolesWorkerAll, false, true, "none", true,
            "Get task detail, governance summary, files, and unread messages",
            Schema([], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["includeFull"] = Prop("boolean", "--full|--include-full", defaultVal: "false")
            }),
            "agentboard task get 61 --brief"),

        Cmd("task", "task progress [taskId]", "board_get_progress", RolesWorkerAll, false, true, "none", false,
            "Get fixed-budget progress summary for a task",
            Schema([], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["budgetBytes"] = Prop("integer", "--budget-bytes")
            }),
            "agentboard task progress 61"),

        Cmd("task", "task list", "board_list_tasks", RolesOrchOps, false, true, "none", true,
            "List tasks with optional status/tag/parent filters",
            Schema([], new()
            {
                ["status"] = Prop("string", "--status"),
                ["activeOnly"] = Prop("boolean", "--active|--active-only"),
                ["parentTaskId"] = Prop("integer", "--parent"),
                ["limit"] = Prop("integer", "--limit"),
                ["offset"] = Prop("integer", "--offset")
            }),
            "agentboard task list --active --brief"),

        Cmd("task", "task create", "board_create_task", RolesOrchOps, true, true, "none", false,
            "Create a single task (supports static workflowId or Dynamic Recipe via --recipe-file / recipe)",
            Schema(["title"], new()
            {
                ["title"] = Prop("string", "--title|-t"),
                ["description"] = Prop("string", "--description|-d"),
                ["parentTaskId"] = Prop("integer", "--parent"),
                ["priority"] = Prop("integer", "--priority"),
                ["executionMode"] = Prop("string", "--mode|--execution-mode", enumVals: ["AutoImplement", "PlanOnly", "Workflow", "Manual"]),
                ["workflowId"] = Prop("string", "--workflow-id"),
                ["workflowRecipe"] = Prop("object", "--recipe|--recipe-file|--workflow-recipe", description: "Dynamic Recipe JSON (mode: chain|extend)"),
                ["allowedScopes"] = Prop("array", "--allowed-scopes"),
                ["excludedScopes"] = Prop("array", "--excluded-scopes"),
                ["reviewTimeoutSeconds"] = Prop("integer", "--review-timeout-seconds|--review-timeout", description: "Per-task soft review/audit timeout threshold in seconds"),
                ["publishImmediately"] = Prop("boolean", "--publish", defaultVal: "false")
            }),
            "agentboard task create -t \"Fix bug\" --recipe-file recipe.json --publish --key create-fix-1"),

        Cmd("task", "task create-batch", "board_create_task_batch", RolesOrchOps, true, true, "none", false,
            "Create multiple tasks atomically with DAG dependencies (each task supports optional recipe/workflowRecipe)",
            Schema(["tasks"], new()
            {
                ["tasks"] = Prop("array", "--tasks", description: "Array of task specs; each item may include recipe or workflowRecipe object"),
                ["parentTaskId"] = Prop("integer", "--parent-task-id|--parent", description: "Optional default parentTaskId inherited by batch items without explicit parentTaskId/parentTempKey")
            }),
            "agentboard task create-batch --input batch.json --key batch-61"),

        Cmd("task", "task update [taskId]", "board_update_task", RolesOrchOps, true, true, "optional", false,
            "Update task metadata, scopes, dependencies, or model",
            Schema([], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["title"] = Prop("string", "--title|-t"),
                ["description"] = Prop("string", "--description|-d"),
                ["priority"] = Prop("integer", "--priority"),
                ["allowedScopes"] = Prop("array", "--allowed-scopes"),
                ["excludedScopes"] = Prop("array", "--excluded-scopes"),
                ["reviewTimeoutSeconds"] = Prop("integer", "--review-timeout-seconds|--review-timeout", description: "Per-task soft review/audit timeout threshold in seconds (0 clears override)"),
                ["clearReviewTimeoutSeconds"] = Prop("boolean", "--clear-review-timeout-seconds|--clear-review-timeout", defaultVal: "false"),
                ["expectedRevision"] = Prop("integer", "--if-revision|--expected-revision")
            }),
            "agentboard task update 61 -t \"Updated title\" --if-revision 3 --key upd-61-r3"),

        Cmd("task", "task publish <taskId>", "board_publish_task", RolesOrchOps, true, true, "optional", false,
            "Publish a Draft task to Queued/Blocked",
            Schema(["taskId"], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]")
            }),
            "agentboard task publish 61 --key pub-61"),

        Cmd("task", "task cancel <taskId>", "board_cancel_task", RolesOrchOps, true, true, "optional", false,
            "Cancel a task and optionally cascade to dependents",
            Schema(["taskId"], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["reason"] = Prop("string", "--reason|-r"),
                ["cleanupWorktree"] = Prop("boolean", "--cleanup-worktree", defaultVal: "false")
            }),
            "agentboard task cancel 61 -r \"Superseded\""),

        Cmd("task", "task archive <taskId>", "board_archive_task", RolesOrchOps, true, true, "optional", false,
            "Archive or unarchive a terminal task",
            Schema(["taskId"], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["archived"] = Prop("boolean", "--unarchive", defaultVal: "true")
            }),
            "agentboard task archive 61"),

        Cmd("task", "task commits <taskId>", "board_inspect_task_commits", RolesOrchOps, false, true, "none", false,
            "Inspect commits/changes for a task workspace",
            Schema(["taskId"], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]")
            }),
            "agentboard task commits 61"),

        Cmd("task", "task retry <childTaskId>", null, RolesOrchOps, true, false, "optional", false,
            "Controlled parent-authorized retry of a Failed child task (capped by parent retry limit, never revives Cancelled)",
            Schema(["taskId", "fromTaskId", "reason"], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["fromTaskId"] = Prop("integer", "--from-task-id"),
                ["reason"] = Prop("string", "--reason|-r"),
                ["retryMode"] = Prop("string", "--retry-mode|--workflow-retry-mode", enumVals: ["ResumeFailedStep", "RestartWorkflow"], defaultVal: "ResumeFailedStep"),
                ["ifRevision"] = Prop("integer", "--if-revision")
            }),
            "agentboard task retry 70 --from-task-id 68 --reason \"Transient launch failure\""),

        // plan
        Cmd("plan", "plan submit [taskId]", "board_submit_plan", RolesOrchOps, true, true, "optional", false,
            "Submit an implementation plan and move task to PlanReady",
            Schema(["summary"], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["summary"] = Prop("string", "-m|--summary"),
                ["planDocPath"] = Prop("string", "--plan-doc-path"),
                ["planContent"] = Prop("string", "--plan-content"),
                ["proposedScopes"] = Prop("array", "--scopes|--proposed-scopes"),
                ["expectedRevision"] = Prop("integer", "--if-revision|--expected-revision")
            }),
            "agentboard plan submit 61 -m \"Architecture plan\" --if-revision 2 --key plan-61-v1"),

        Cmd("plan", "plan start [taskId]", "board_start_implementation", RolesOrchOps, true, true, "recommended", false,
            "Start implementation after plan approval",
            Schema([], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["approvedScopes"] = Prop("array", "--scopes|--approved-scopes"),
                ["approvalText"] = Prop("string", "--approval-text"),
                ["expectedPlanSha256"] = Prop("string", "--plan-sha256"),
                ["expectedRevision"] = Prop("integer", "--if-revision|--expected-revision")
            }),
            "agentboard plan start 61 --if-revision 3"),

        // test
        Cmd("test", "test [run] [taskId]", "board_run_tests", RolesWorkerAll, true, true, "none", true,
            "Submit managed tests to the test queue (use --wait for single-step blocking)",
            Schema([], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["verifyPreset"] = Prop("string", "--preset|-p|--verify-preset"),
                ["filter"] = Prop("string", "--filter"),
                ["testTarget"] = Prop("string", "--target|--test-target"),
                ["fastSlot"] = Prop("boolean", "--fast-slot", defaultVal: "false"),
                ["skipConflictPrecheck"] = Prop("boolean", "--skip-conflict-precheck", defaultVal: "false"),
                ["forceRun"] = Prop("boolean", "--force|--force-run", defaultVal: "false"),
                ["wait"] = Prop("boolean", "--wait", defaultVal: "false")
            }),
            "agentboard test --wait --brief"),

        Cmd("test", "test queue|profiler|smart-preview|smart-generate [runId]", "board_get_test_queue", RolesOpsOnly, false, true, "none", false,
            "Inspect test queue status, profiler radar, or smart-test preview/draft",
            Schema([], new()
            {
                ["action"] = Prop("string", "positional[1]", enumVals: ["queue", "profiler", "preview_smart_test", "generate_smart_test"], defaultVal: "queue"),
                ["runId"] = Prop("string", "--run-id|positional[2]"),
                ["top"] = Prop("integer", "--top"),
                ["recentRuns"] = Prop("integer", "--recent-runs"),
                ["changedPaths"] = Prop("array", "--changed-paths|--paths"),
                ["preset"] = Prop("string", "--preset"),
                ["forceFull"] = Prop("boolean", "--force-full", defaultVal: "false"),
                ["writeFile"] = Prop("boolean", "--write-file", defaultVal: "false"),
                ["outputPath"] = Prop("string", "--output-path|--out")
            }),
            "agentboard test queue"),

        // submit / complete / block
        Cmd("submit", "submit [taskId]", "board_submit_for_merge", RolesWorkerAll, true, true, "optional", true,
            "Submit task deliverable into merge/delivery queue",
            Schema([], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[1]"),
                ["summary"] = Prop("string", "-m|--summary"),
                ["autoMerge"] = Prop("boolean", "--auto-merge", description: "Explicitly override autoMerge (true=merge to main, false=branch/isolated delivery)"),
                ["acknowledgeMessages"] = Prop("boolean", "--ack", defaultVal: "false"),
                ["skipTestCheck"] = Prop("boolean", "--skip-test-check", defaultVal: "false"),
                ["walkthroughDocPath"] = Prop("string", "--walkthrough-path"),
                ["selfReviewSummary"] = Prop("string", "--self-review"),
                ["reviewFindings"] = Prop("array", "--findings"),
                ["unresolved"] = Prop("array", "--unresolved"),
                ["wait"] = Prop("boolean", "--wait", defaultVal: "false")
            }),
            "agentboard submit 61 -m \"Implemented collab/1\" --brief --key submit-61"),

        Cmd("complete", "complete [taskId]", "board_complete_task", RolesWorkerAll, true, true, "optional", false,
            "Complete a task directly when eligible",
            Schema([], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[1]"),
                ["summary"] = Prop("string", "-m|--summary")
            }),
            "agentboard complete 61 -m \"Done\""),

        Cmd("block", "block [taskId]", "board_report_blocked", RolesWorkerAll, true, true, "optional", false,
            "Report a task as blocked and notify parent/human",
            Schema(["reason"], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[1]"),
                ["reason"] = Prop("string", "--reason|-r")
            }),
            "agentboard block 61 --reason \"Need API decision\""),

        // gov / scope / audit
        Cmd("gov", "gov get|check-scope|request-expand|record-review [taskId]", "board_manage_governance", RolesWorkerAll, true, true, "optional", true,
            "Worker governance operations (get, check_scope, request_expand, record_review)",
            Schema(["action"], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["action"] = Prop("string", "positional[1]", enumVals: ["get", "check_scope", "request_expand", "record_review"]),
                ["paths"] = Prop("array", "--paths"),
                ["reason"] = Prop("string", "--reason|-r"),
                ["verdict"] = Prop("string", "--verdict", enumVals: ["Passed", "NeedsChanges", "Blocked"]),
                ["summary"] = Prop("string", "--summary|-m"),
                ["findings"] = Prop("array", "--findings"),
                ["reviewer"] = Prop("string", "--reviewer"),
                ["expectedRevision"] = Prop("integer", "--if-revision|--expected-revision")
            }),
            "agentboard gov get 61 --brief"),

        Cmd("gov", "gov approve-expand|reject-expand|run-parent-audit|record-parent-audit|export-report|grant-scale-waiver|retry-child [taskId]", "board_manage_governance", RolesOrchOps, true, true, "recommended", true,
            "Orchestrator/Ops governance decisions with revision anti-staleness protection",
            Schema(["action"], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["action"] = Prop("string", "positional[1]", enumVals: ["approve_expand", "reject_expand", "run_parent_audit", "record_parent_audit", "export_report", "grant_scale_waiver", "retry_child", "reopen_task"]),
                ["fromTaskId"] = Prop("integer", "--from-task-id"),
                ["pendingRevisionId"] = Prop("integer", "--pending-revision-id"),
                ["paths"] = Prop("array", "--paths"),
                ["approvalText"] = Prop("string", "--approval-text"),
                ["allowExcludedOverride"] = Prop("boolean", "--allow-excluded-override", defaultVal: "false"),
                ["verdict"] = Prop("string", "--verdict", enumVals: ["Passed", "NeedsChanges", "Blocked"]),
                ["auditorId"] = Prop("string", "--auditor-id|--auditor"),
                ["findings"] = Prop("array", "--findings"),
                ["summary"] = Prop("string", "--summary|-m"),
                ["reason"] = Prop("string", "--reason|-r"),
                ["retryMode"] = Prop("string", "--retry-mode|--workflow-retry-mode", enumVals: ["ResumeFailedStep", "RestartWorkflow"], defaultVal: "ResumeFailedStep"),
                ["maxAddedTestMethods"] = Prop("integer", "--max-added-test-methods"),
                ["maxAddedTestLines"] = Prop("integer", "--max-added-test-lines"),
                ["maxTotalAddedTestFiles"] = Prop("integer", "--max-total-added-test-files"),
                ["allowUnbounded"] = Prop("boolean", "--allow-unbounded", defaultVal: "false"),
                ["outputPath"] = Prop("string", "--output-path|--out"),
                ["writeWalkthroughSkeleton"] = Prop("boolean", "--write-walkthrough-skeleton", defaultVal: "false"),
                ["expectedRevision"] = Prop("integer", "--if-revision|--expected-revision")
            }),
            "agentboard gov approve-expand 61 --pending-revision-id 2 --approval-text \"Approved\" --if-revision 4"),

        // checkpoint
        Cmd("checkpoint", "checkpoint save|list|diff|rollback [taskId]", "board_manage_checkpoints", RolesWorkerAll, true, true, "optional", false,
            "Manage out-of-repo VCS checkpoints across all 6 VCS/isolation modes with honest rollback divergence protection",
            Schema(["action"], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["action"] = Prop("string", "positional[1]", enumVals: ["save", "list", "diff", "rollback"]),
                ["checkpointId"] = Prop("string", "--id|--from|positional[3]"),
                ["fromCheckpointId"] = Prop("string", "--from|--from-checkpoint-id"),
                ["label"] = Prop("string", "--label"),
                ["maxBytes"] = Prop("integer", "--max-bytes"),
                ["force"] = Prop("boolean", "--force", defaultVal: "false"),
                ["expectedWorkspaceFingerprint"] = Prop("string", "--expected-fingerprint|--expected-workspace-fingerprint"),
                ["expectedRevision"] = Prop("integer", "--if-revision|--expected-revision")
            }),
            "agentboard checkpoint rollback 61 cp_1 --if-revision 4"),

        // msg
        Cmd("msg", "msg send <targetTaskId>", "board_send_message", RolesWorkerAll, true, true, "optional", false,
            "Send a message/instruction/steering note to another task mailbox",
            Schema(["targetTaskId", "content"], new()
            {
                ["targetTaskId"] = Prop("integer", "positional[2]|--target-task-id|--to"),
                ["content"] = Prop("string", "-m|--content"),
                ["kind"] = Prop("string", "--kind", enumVals: ["Notice", "Question", "Reply", "Instruction", "Steering"]),
                ["live"] = Prop("boolean", "--live", defaultVal: "false"),
                ["deliveryMode"] = Prop("string", "--delivery-mode", enumVals: ["NextStepBoundary", "LiveIfSupported"]),
                ["expectedRevision"] = Prop("integer", "--if-revision|--expected-revision")
            }),
            "agentboard msg send 60 -m \"Status update\" --key msg-61-1"),

        Cmd("msg", "msg steer [taskId] -m <text|@file> [--live]", "board_send_message", RolesWorkerAll, true, true, "optional", false,
            "Queue a mid-flight steering note for next step boundary or live session delivery",
            Schema(["content"], new()
            {
                ["taskId"] = Prop("integer", "--task-id|--target-task-id|positional[2]"),
                ["content"] = Prop("string", "-m|--content"),
                ["live"] = Prop("boolean", "--live", defaultVal: "false"),
                ["deliveryMode"] = Prop("string", "--delivery-mode", enumVals: ["NextStepBoundary", "LiveIfSupported"]),
                ["author"] = Prop("string", "--author", defaultVal: "human"),
                ["workflowRunId"] = Prop("string", "--workflow-run-id|--run-id"),
                ["expectedRevision"] = Prop("integer", "--if-revision|--expected-revision")
            }),
            "agentboard msg steer 61 -m \"Keep StablePrefix unchanged\" --live --if-revision 4"),

        Cmd("msg", "msg steering [taskId] [--pending]", "board_list_messages", RolesWorkerAll, false, true, "none", true,
            "List mid-flight steering notes queued or consumed for a task",
            Schema([], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["pendingOnly"] = Prop("boolean", "--pending|--pending-only", defaultVal: "false"),
                ["workflowRunId"] = Prop("string", "--workflow-run-id|--run-id")
            }),
            "agentboard msg steering 61 --pending --brief"),

        Cmd("msg", "msg list [taskId]", "board_list_messages", RolesWorkerAll, false, true, "none", true,
            "Read mailbox messages for a task",
            Schema([], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["unreadOnly"] = Prop("boolean", "--unread", defaultVal: "false"),
                ["markRead"] = Prop("boolean", "--mark-read|--no-mark-read", defaultVal: "true"),
                ["ackAll"] = Prop("boolean", "--ack-all", defaultVal: "false")
            }),
            "agentboard msg list 61 --brief"),

        // file
        Cmd("file", "file list|write|edit|read|delete|import|upload|download [taskId]", "board_manage_attachments", RolesWorkerAll, true, true, "optional", true,
            "Manage managed documents and attachments in task storage",
            Schema(["action"], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["action"] = Prop("string", "positional[1]", enumVals: ["list", "write_text", "edit_text", "read_text", "delete", "import_path", "upload_base64", "open_folder"]),
                ["relativePath"] = Prop("string", "--path"),
                ["content"] = Prop("string", "--content"),
                ["expectedRevision"] = Prop("integer", "--if-revision|--expected-revision")
            }),
            "agentboard file list 61 --brief"),

        // collab
        Cmd("collab", "collab wait [taskId]", "board_wait_tasks", RolesWorkerAll, true, true, "none", false,
            "Enter waiting state and release execution slot",
            Schema([], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["targetTaskIds"] = Prop("array", "--targets"),
                ["reason"] = Prop("string", "--reason|-r"),
                ["block"] = Prop("boolean", "--block", defaultVal: "false")
            }),
            "agentboard collab wait 61 --reason \"Waiting for parent\""),

        Cmd("collab", "collab wake <taskId>", "board_force_wake", RolesOpsOnly, true, true, "none", false,
            "Force wake a waiting task",
            Schema(["taskId"], new()
            {
                ["taskId"] = Prop("integer", "positional[2]"),
                ["reason"] = Prop("string", "--reason|-r")
            }),
            "agentboard collab wake 61"),

        // wf
        Cmd("wf", "wf start|status|prompt|advance|cancel", "board_workflow_run", RolesWorkerAll, true, true, "none", true,
            "Run and advance workflow state machine (supports --fault-kind tool_script on advance)",
            Schema(["action"], new()
            {
                ["action"] = Prop("string", "positional[1]", enumVals: ["start", "status", "current_prompt", "advance", "cancel"]),
                ["runId"] = Prop("string", "--run-id|positional[2]"),
                ["stepToken"] = Prop("string", "--step-token|--token"),
                ["faultKind"] = Prop("string", "--fault-kind", description: "Optional fault classification on advance (e.g. tool_script) to escalate to orchestrator")
            }),
            "agentboard wf status wfrun_123 --brief"),

        Cmd("wf", "wf list|get|validate|validate-recipe|save|delete|schema|trace|analytics", "board_manage_workflows", RolesOrchOps, true, true, "none", false,
            "Manage workflow library definitions, validate recipes/batches, and inspect analytics",
            Schema(["action"], new()
            {
                ["action"] = Prop("string", "positional[1]", enumVals: ["list", "get", "validate", "validate_recipe", "parse", "serialize", "save", "delete", "preview", "trace", "skills", "describe_schema", "simulate", "analytics"]),
                ["workflowId"] = Prop("string", "--workflow-id|positional[2]")
            }),
            "agentboard wf validate-recipe --batch-file batch.json"),

        Cmd("wf", "wf bricks", "board_manage_workflows", RolesOrchOps, false, true, "none", false,
            "List composable Brick subflows across builtin/global/repo layers with aggregated pass-rate and rework analytics",
            Schema([], new()
            {
                ["layer"] = Prop("string", "--layer", enumVals: ["builtin", "global", "repo"]),
                ["tag"] = Prop("string", "--tag"),
                ["phase"] = Prop("string", "--phase"),
                ["capability"] = Prop("string", "--capability"),
                ["carrier"] = Prop("string", "--carrier"),
                ["includeShadowed"] = Prop("boolean", "--include-shadowed", defaultVal: "false"),
                ["includeDisabled"] = Prop("boolean", "--include-disabled", defaultVal: "false")
            }),
            "agentboard wf bricks --tag perf"),

        Cmd("wf", "wf delegate", null, RolesWorkerAll, true, false, "none", false,
            "Start a headless read-only delegated workflow run (wfd_*) with stratified concurrency, budget slicing, and optional --wait",
            Schema(["workflow"], new()
            {
                ["workflow"] = Prop("string", "--workflow|--workflow-id|positional[2]", description: "Canonical workflow or Brick ref (e.g. builtin:bricks/explore-and-adversarial-design)"),
                ["repo"] = Prop("string", "--repo", description: "Optional target repository selector"),
                ["parentRunId"] = Prop("string", "--parent-run|--parent-run-id", description: "Optional parent wfd_* run ID for Depth 2 nested delegation"),
                ["with"] = Prop("object", "--with", description: "Repeatable key=value input bindings or JSON object"),
                ["budgetTokens"] = Prop("integer", "--budget-tokens", description: "Token budget cap or child slice (<= remaining root budget)"),
                ["budgetCost"] = Prop("number", "--budget-cost", description: "Estimated USD cost cap or child slice"),
                ["dispatchMode"] = Prop("string", "--dispatch-mode", enumVals: ["managed", "caller_driven"], defaultVal: "managed", description: "Managed harness dispatch or explicit caller_driven degraded fallback"),
                ["allowDirtyInPlace"] = Prop("boolean", "--allow-dirty-inplace", defaultVal: "false", description: "Explicitly allow reading a busy InPlaceBackup repository with dirtyWorkspaceWarning=true"),
                ["adapterName"] = Prop("string", "--adapter|--adapter-name", description: "Optional preferred harness adapter"),
                ["model"] = Prop("string", "--model", description: "Optional model override"),
                ["wait"] = Prop("boolean", "--wait", defaultVal: "false", description: "Block until the delegated run reaches a terminal state"),
                ["timeoutSeconds"] = Prop("integer", "--timeout|--timeout-seconds", description: "Optional wait/run timeout in seconds")
            }),
            "agentboard wf delegate --workflow builtin:bricks/explore-and-adversarial-design --with conceptPath=concept.md --budget-tokens 80000 --wait"),

        Cmd("wf", "wf delegations", null, RolesWorkerAll, false, true, "none", false,
            "List delegated workflow runs (wfd_*) with optional --active, --status, or --root-run filters",
            Schema([], new()
            {
                ["activeOnly"] = Prop("boolean", "--active|--active-only", defaultVal: "false"),
                ["status"] = Prop("string", "--status"),
                ["rootRunId"] = Prop("string", "--root-run|--root-run-id"),
                ["limit"] = Prop("integer", "--limit"),
                ["offset"] = Prop("integer", "--offset")
            }),
            "agentboard wf delegations --active"),

        Cmd("wf", "wf delegate-cancel <wfdId>", null, RolesWorkerAll, true, true, "none", false,
            "Cancel a delegated workflow run (wfd_*) and atomically cascade-cancel all active descendants",
            Schema(["runId"], new()
            {
                ["runId"] = Prop("string", "positional[2]|--run-id"),
                ["reason"] = Prop("string", "--reason|-r")
            }),
            "agentboard wf delegate-cancel wfd_123456 --reason \"Superseded\""),

        Cmd("wf", "wf splice <runId>", "board_workflow_run", RolesOrchOps, true, true, "optional", false,
            "Monotonically splice a Brick or approved Draft into an active task_bound workflow run with graph_version CAS and crash-safe idempotency",
            Schema(["runId", "ifGraphVersion", "op", "anchorStepId", "reason", "idempotencyKey"], new()
            {
                ["runId"] = Prop("string", "positional[2]|--run-id"),
                ["ifGraphVersion"] = Prop("integer", "--if-graph-version", description: "Required optimistic graph_version lock (409 STALE_GRAPH_VERSION on mismatch)"),
                ["ifRevision"] = Prop("integer", "--if-revision", description: "Optional task revision double-check"),
                ["op"] = Prop("string", "--op", enumVals: ["insert_after", "insert_before"]),
                ["anchorStepId"] = Prop("string", "--anchor-step", description: "Target future top-level step ID or top-level SubflowDomain ID"),
                ["anchorExit"] = Prop("string", "--exit", description: "Required when insert_after targets a top-level SubflowDomain outer boundary"),
                ["anchorBranch"] = Prop("string", "--branch", description: "Required when insert_after targets a Decision step (must have Role=Pass)"),
                ["brickRef"] = Prop("string", "--brick", description: "Canonical Brick subflow ref (builtin:/global:/repo:; mutually exclusive with draftRef)"),
                ["draftRef"] = Prop("object", "--draft-id + --draft-sha256", description: "Approved out-of-repo Draft ref { draftId, sha256 } (mutually exclusive with brickRef)"),
                ["with"] = Prop("object", "--with", description: "Repeatable key=value bindings or JSON object"),
                ["exits"] = Prop("object", "--exits", description: "Repeatable exit=target overrides or JSON object"),
                ["reason"] = Prop("string", "--reason|-r"),
                ["idempotencyKey"] = Prop("string", "--key|--idempotency-key")
            }),
            "agentboard wf splice wft_123 --if-graph-version 1 --op insert_before --anchor-step deliver --brick builtin:test-verify-loop --reason \"Add extra verify gate\" --key splice-1"),

        Cmd("wf", "wf retry-step <runId>", "board_workflow_run", RolesOrchOps, true, false, "optional", false,
            "Retry the current or a verified ancestor step on a Failed/Escalated/WaitingApproval task_bound run (requires orchestrator capability token)",
            Schema(["runId"], new()
            {
                ["runId"] = Prop("string", "positional[2]|--run-id"),
                ["stepId"] = Prop("string", "--step|--step-id", description: "Optional ancestor step ID (defaults to current step)"),
                ["reason"] = Prop("string", "--reason|-r|-m|--message"),
                ["ifRevision"] = Prop("integer", "--if-revision")
            }),
            "agentboard wf retry-step wft_123 --step implement --reason \"Script fixed, re-run implement\""),

        Cmd("wf", "wf resolve-approval <runId>", "board_workflow_run", RolesOrchOps, true, false, "optional", false,
            "Resolve an OrchestratorOrHuman workflow approval gate as an authenticated orchestrator (RequiredHuman gates still return 403 APPROVAL_REQUIRES_HUMAN)",
            Schema(["runId", "approved"], new()
            {
                ["runId"] = Prop("string", "positional[2]|--run-id"),
                ["approved"] = Prop("boolean", "--approved"),
                ["note"] = Prop("string", "--note|--reason|-m|--message"),
                ["approvedScopes"] = Prop("array", "--approved-scopes|--scopes"),
                ["ifRevision"] = Prop("integer", "--if-revision")
            }),
            "agentboard wf resolve-approval wft_123 --approved true --note \"Verified by orchestrator\""),

        Cmd("wf", "wf steer <wfdId>", "board_workflow_run", RolesOrchOps, true, false, "none", false,
            "Append an out-of-repo amendment to an active delegated workflow run (wfd_*) and optionally deliver live steering",
            Schema(["runId", "summary"], new()
            {
                ["runId"] = Prop("string", "positional[2]|--run-id"),
                ["summary"] = Prop("string", "-m|--message|--summary|--content"),
                ["live"] = Prop("boolean", "--live", defaultVal: "false")
            }),
            "agentboard wf steer wfd_123 -m \"Also check Windows path handling\" --live"),

        // brick (aliases over board_manage_workflows Brick & Draft catalog)
        Cmd("brick", "brick list", "board_manage_workflows", RolesOrchOps, false, true, "none", false,
            "List composable Brick subflows with aggregated analytics (alias of wf bricks)",
            Schema([], new()
            {
                ["layer"] = Prop("string", "--layer", enumVals: ["builtin", "global", "repo"]),
                ["tag"] = Prop("string", "--tag"),
                ["phase"] = Prop("string", "--phase"),
                ["capability"] = Prop("string", "--capability"),
                ["includeShadowed"] = Prop("boolean", "--include-shadowed", defaultVal: "false")
            }),
            "agentboard brick list --phase verify"),

        Cmd("brick", "brick get <brickRef>", "board_manage_workflows", RolesOrchOps, false, true, "none", false,
            "Inspect Brick metadata, inputs, exits, YAML, graph preview, and analytics",
            Schema(["brickRef"], new()
            {
                ["brickRef"] = Prop("string", "positional[2]|--brick|--workflow-id")
            }),
            "agentboard brick get builtin:bricks/bug-repro-gate"),

        Cmd("brick", "brick draft <bareId>", "board_manage_workflows", RolesOrchOps, true, false, "none", false,
            "Submit an out-of-repo Brick or CheckPresetProposal draft awaiting lightweight independent approval",
            Schema(["bareId", "contentText"], new()
            {
                ["bareId"] = Prop("string", "positional[2]|--bare-id|--id"),
                ["assetKind"] = Prop("string", "--kind|--asset-kind", enumVals: ["brick", "check_preset_proposal"], defaultVal: "brick"),
                ["contentText"] = Prop("string", "--yaml|--yaml-file|--content|--content-file"),
                ["sourceTaskId"] = Prop("integer", "--task|--task-id"),
                ["sourceRunId"] = Prop("string", "--run-id")
            }),
            "agentboard brick draft perf-gate --yaml-file perf-gate.yaml"),

        Cmd("brick", "brick drafts", "board_manage_workflows", RolesOrchOps, false, true, "none", false,
            "List out-of-repo workflow draft assets and their approval status",
            Schema([], new()
            {
                ["assetKind"] = Prop("string", "--kind|--asset-kind", enumVals: ["brick", "check_preset_proposal"]),
                ["approvalStatus"] = Prop("string", "--status", enumVals: ["pending", "trial_approved", "promoted", "rejected"]),
                ["sourceTaskId"] = Prop("integer", "--task|--task-id"),
                ["sourceRunId"] = Prop("string", "--run-id"),
                ["limit"] = Prop("integer", "--limit"),
                ["offset"] = Prop("integer", "--offset")
            }),
            "agentboard brick drafts --status pending"),

        Cmd("brick", "brick draft-get <draftId>", "board_manage_workflows", RolesOrchOps, false, true, "none", false,
            "Inspect a single out-of-repo workflow draft asset by draftId",
            Schema(["draftId"], new()
            {
                ["draftId"] = Prop("string", "positional[2]|--draft-id|--id")
            }),
            "agentboard brick draft-get wfd_abc123"),

        Cmd("wf", "wf lesson-lifecycle", "board_manage_workflows", RolesOrchOps, false, true, "none", false,
            "Evaluate repository lesson lifecycle promotion and retirement candidates",
            Schema([], new()
            {
                ["persist"] = Prop("boolean", "--persist", defaultVal: "false"),
                ["minDistinctTasks"] = Prop("integer", "--min-distinct-tasks"),
                ["minInjections"] = Prop("integer", "--min-injections"),
                ["staleUnusedDays"] = Prop("integer", "--stale-unused-days")
            }),
            "agentboard wf lesson-lifecycle"),

        Cmd("wf", "wf promote-lesson <lessonId>", "board_manage_workflows", RolesOrchOps, true, true, "none", false,
            "Mark a repository lesson as promoted to a skill or check preset",
            Schema(["lessonId"], new()
            {
                ["lessonId"] = Prop("integer", "--lesson-id|positional[2]"),
                ["promotedTargetRef"] = Prop("string", "--promoted-target-ref|--promoted-ref|--target-ref|--target|positional[3]")
            }),
            "agentboard wf promote-lesson 12 --target-ref repo:.agentboard/skills/demo/SKILL.md"),

        Cmd("wf", "wf retire-lesson <lessonId>", "board_manage_workflows", RolesOrchOps, true, true, "none", false,
            "Retire an outdated or ineffective repository lesson",
            Schema(["lessonId"], new()
            {
                ["lessonId"] = Prop("integer", "--lesson-id|positional[2]")
            }),
            "agentboard wf retire-lesson 12"),

        // ext (agentboard.extensions/1)
        Cmd("ext", "ext list", "board_manage_extensions", RolesOrchOps, false, true, "none", false,
            "List discovered declarative extensions (repo > global > builtin)",
            Schema([], new()
            {
                ["includeShadowed"] = Prop("boolean", "--include-shadowed")
            }),
            "agentboard ext list"),

        Cmd("ext", "ext describe <extensionRef>", "board_manage_extensions", RolesOrchOps, false, true, "none", false,
            "Describe an extension manifest, permissions, and commands",
            Schema(["extensionRef"], new()
            {
                ["extensionRef"] = Prop("string", "positional[2]|--ext")
            }),
            "agentboard ext describe builtin:repo-health-audit"),

        Cmd("ext", "ext schema <extensionRef> [--command <cmd>]", "board_manage_extensions", RolesOrchOps, false, true, "none", false,
            "Show compact closed parameter schema for an extension",
            Schema(["extensionRef"], new()
            {
                ["extensionRef"] = Prop("string", "positional[2]|--ext"),
                ["command"] = Prop("string", "--command|positional[3]")
            }),
            "agentboard ext schema builtin:repo-health-audit"),

        Cmd("ext", "ext plan <extensionRef> <command> [--args <json|@file>] [--task <id>] [--if-revision <N>]", "board_manage_extensions", RolesOrchOps, false, true, "optional", false,
            "Validate closed input schema and issue a 15-minute signed extension plan",
            Schema(["extensionRef", "command"], new()
            {
                ["extensionRef"] = Prop("string", "positional[2]|--ext"),
                ["command"] = Prop("string", "positional[3]|--command"),
                ["input"] = Prop("object", "--args|--input"),
                ["taskId"] = Prop("integer", "--task|--task-id"),
                ["ifRevision"] = Prop("integer", "--if-revision")
            }),
            "agentboard ext plan builtin:repo-health-audit audit --args '{\"focus\":\"all\"}'"),

        Cmd("ext", "ext run <planId> --key <idempotencyKey>", "board_manage_extensions", RolesOrchOps, true, true, "none", false,
            "Execute a signed extension plan idempotently and publish verifiable artifacts",
            Schema(["planId", "key"], new()
            {
                ["planId"] = Prop("string", "positional[2]|--plan-id"),
                ["key"] = Prop("string", "--key|--idempotency-key")
            }),
            "agentboard ext run <planId> --key audit-run-1"),

        Cmd("ext", "ext verify [<jobId>] [--key <idempotencyKey>]", "board_manage_extensions", RolesOrchOps, false, true, "none", false,
            "Independently re-read extension artifacts and verify byte size and SHA-256",
            Schema([], new()
            {
                ["jobId"] = Prop("string", "positional[2]|--job|--job-id"),
                ["key"] = Prop("string", "--key|--idempotency-key")
            }),
            "agentboard ext verify --key audit-run-1"),

        Cmd("ext", "ext jobs [<jobId>] [--ext <ref>] [--task <id>] [--limit <N>]", "board_manage_extensions", RolesOrchOps, false, true, "none", false,
            "List or inspect extension execution jobs",
            Schema([], new()
            {
                ["jobId"] = Prop("string", "positional[2]|--job|--job-id"),
                ["extensionRef"] = Prop("string", "--ext|--extension"),
                ["taskId"] = Prop("integer", "--task|--task-id"),
                ["limit"] = Prop("integer", "--limit")
            }),
            "agentboard ext jobs --limit 20"),

        // kb
        Cmd("kb", "kb search|record|list|reindex", "board_search_knowledge", RolesOrchOps, true, true, "none", false,
            "Search or record repository lessons and knowledge",
            Schema(["action"], new()
            {
                ["action"] = Prop("string", "positional[1]", enumVals: ["search", "record", "list", "reindex"]),
                ["query"] = Prop("string", "--query|positional[2]"),
                ["title"] = Prop("string", "--title|-t"),
                ["content"] = Prop("string", "--content|-m")
            }),
            "agentboard kb search \"revision\""),

        // session
        Cmd("session", "session attach <sessionId>", "board_attach_session", RolesOrchOps, true, true, "none", false,
            "Attach an existing external harness session as a tracked task",
            Schema(["sessionId"], new()
            {
                ["sessionId"] = Prop("string", "--session-id|positional[2]"),
                ["title"] = Prop("string", "--title|-t"),
                ["description"] = Prop("string", "--description|-d"),
                ["priority"] = Prop("integer", "--priority"),
                ["adapterName"] = Prop("string", "--adapter|--adapter-name", description: "Adapter name for the attached session"),
                ["autoCompleteOnIdlePush"] = Prop("boolean", "--auto-complete-on-idle-push", defaultVal: "false")
            }),
            "agentboard session attach sess_123 --adapter antigravity"),

        Cmd("session", "session bind-wait <taskId> [sessionId]", "board_bind_wait_session", RolesOrchOps, true, true, "none", false,
            "Register a source design session or bind an existing session to wait for prerequisites",
            Schema(["taskId"], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]"),
                ["sessionId"] = Prop("string", "--session-id|positional[3]", description: "Target session ID (optional; falls back to detected host session or caller context)"),
                ["sessionTitle"] = Prop("string", "--session-title|--title"),
                ["adapterName"] = Prop("string", "--adapter|--adapter-name", description: "Adapter name for bind-wait source session"),
                ["wakeExistingSession"] = Prop("boolean", "--wake-existing|--wake-existing-session", defaultVal: "false")
            }),
            "agentboard session bind-wait 61 --adapter antigravity"),

        Cmd("session", "session switch-new <taskId>", "board_switch_to_new_session", RolesOrchOps, true, true, "none", false,
            "Switch a bound waiting task back to launching a fresh scheduler session",
            Schema(["taskId"], new()
            {
                ["taskId"] = Prop("integer", "--task-id|positional[2]")
            }),
            "agentboard session switch-new 61"),

        // ops commands
        Cmd("repo", "repo list|add|create|update|switch|remove", "board_manage_repositories", RolesOpsOnly, true, true, "none", false,
            "Manage registered local repositories",
            Schema(["action"], new()
            {
                ["action"] = Prop("string", "positional[1]", enumVals: ["list", "add", "create", "update", "switch", "remove"])
            }),
            "agentboard repo list"),

        Cmd("config", "config get|set", "board_manage_repositories", RolesOpsOnly, true, true, "none", false,
            "Read or update user global configuration",
            Schema(["action"], new()
            {
                ["action"] = Prop("string", "positional[1]", enumVals: ["get", "set"])
            }),
            "agentboard config get"),

        Cmd("fs", "fs browse|mkdir", "board_manage_repositories", RolesOpsOnly, true, true, "none", false,
            "Browse local directories or create folders via repository service",
            Schema(["action"], new()
            {
                ["action"] = Prop("string", "positional[1]", enumVals: ["browse_fs", "create_dir"]),
                ["path"] = Prop("string", "--path|positional[2]"),
                ["mode"] = Prop("string", "--mode"),
                ["includeHidden"] = Prop("boolean", "--include-hidden", defaultVal: "false"),
                ["parentPath"] = Prop("string", "--parent-path|positional[2]"),
                ["folderName"] = Prop("string", "--folder-name|--name|positional[3]")
            }),
            "agentboard fs browse"),

        Cmd("adapter", "adapter list|probe|connect|refresh-models", "board_manage_adapter", RolesOpsOnly, true, true, "none", false,
            "Inspect or connect harness adapters",
            Schema(["action"], new()
            {
                ["action"] = Prop("string", "positional[1]", enumVals: ["list", "probe", "connect", "refresh_models"])
            }),
            "agentboard adapter list"),

        Cmd("model", "model list|save|delete", "board_list_models", RolesOpsOnly, true, true, "none", false,
            "Manage adapter model catalog",
            Schema(["action"], new()
            {
                ["action"] = Prop("string", "positional[1]", enumVals: ["list", "save", "delete"])
            }),
            "agentboard model list"),

        Cmd("tag", "tag list|create|update|delete|seed-defaults", "board_manage_tags", RolesOpsOnly, true, true, "none", false,
            "Manage hierarchical task tags",
            Schema(["action"], new()
            {
                ["action"] = Prop("string", "positional[1]", enumVals: ["list", "create", "update", "delete", "seed_defaults"])
            }),
            "agentboard tag list"),

        Cmd("schedule", "schedule list|create|update|delete|toggle|trigger-now|clear-warning", "board_manage_schedules", RolesOpsOnly, true, true, "none", false,
            "Manage recurring scheduled tasks",
            Schema(["action"], new()
            {
                ["action"] = Prop("string", "positional[1]", enumVals: ["list", "create", "update", "delete", "toggle", "trigger_now", "clear_warning"])
            }),
            "agentboard schedule list"),

        Cmd("log", "log recent|files|read", "board_get_logs", RolesOpsOnly, false, true, "none", false,
            "Query server and test logs",
            Schema(["action"], new()
            {
                ["action"] = Prop("string", "positional[1]", enumVals: ["recent", "files", "read"])
            }),
            "agentboard log recent"),

        Cmd("analytics", "analytics timeline", "board_get_timeline", RolesOpsOnly, false, true, "none", false,
            "Query task timeline and concurrency analytics",
            Schema([], new()
            {
                ["fromUtc"] = Prop("string", "--from-utc"),
                ["toUtc"] = Prop("string", "--to-utc"),
                ["tagIds"] = Prop("array", "--tag-ids|--tags"),
                ["includeChildTags"] = Prop("boolean", "--include-child-tags"),
                ["includeArchived"] = Prop("boolean", "--include-archived")
            }),
            "agentboard analytics timeline"),

        Cmd("wait", "wait test|collab|merge|task|wf-step|wf-run", null, RolesWorkerAll, false, true, "none", false,
            "Block until async test, collaboration, merge, task, workflow step, or delegated workflow run completes",
            Schema(["kind"], new()
            {
                ["kind"] = Prop("string", "positional[1]", enumVals: ["test", "collab", "merge", "task", "wf-step", "wf-run"]),
                ["timeoutSeconds"] = Prop("integer", "--timeout|--timeout-seconds", description: "Optional wait timeout in seconds (supported by wf-run)")
            }),
            "agentboard wait wf-run wfd_123456 --timeout 300"),

        Cmd("open", "open", "open_agent_board", RolesWorkerAll, false, true, "none", false,
            "Open AgentBoard web UI or return board snapshot URL",
            Schema([], new()
            {
                ["noBrowser"] = Prop("boolean", "--no-browser", defaultVal: "false")
            }),
            "agentboard open --no-browser"),

        Cmd("sync-env", "sync-env", null, RolesWorkerAll, false, true, "none", false,
            "Synchronize Antigravity language-server environment credentials to AgentBoard server",
            Schema([], new()
            {
                ["quiet"] = Prop("boolean", "--quiet", defaultVal: "false"),
                ["force"] = Prop("boolean", "--force", defaultVal: "false"),
                ["hookMode"] = Prop("boolean", "--hook-mode", defaultVal: "false"),
                ["autoStart"] = Prop("boolean", "--auto-start", defaultVal: "false")
            }),
            "agentboard sync-env --quiet"),

        Cmd("raw", "raw <toolName>", null, RolesWorkerAll, true, false, "optional", true,
            "Invoke an allowed model-visible board tool directly with raw JSON arguments",
            Schema(["toolName"], new()
            {
                ["toolName"] = Prop("string", "positional[1]"),
                ["args"] = Prop("object", "--args|positional[2]")
            }),
            "agentboard raw board_get_task --args '{\"taskId\":61}'"),

        Cmd("status", "status", null, RolesOpsOnly, false, true, "none", false,
            "Query server health, version, and bootId",
            Schema([], []),
            "agentboard status")
    ];

    private static CliCommandSchemaDescriptor Cmd(
        string topic,
        string command,
        string? tool,
        string[] roles,
        bool mutating,
        bool idempotent,
        string revisionCheck,
        bool supportsBrief,
        string summary,
        CliClosedParameterSchema parameters,
        string example) => new()
        {
            Topic = topic,
            Command = command,
            Tool = tool,
            Roles = roles,
            Mutating = mutating,
            Idempotent = idempotent,
            RevisionCheck = revisionCheck,
            SupportsBrief = supportsBrief,
            Summary = summary,
            Parameters = parameters,
            Example = example
        };

    private static CliClosedParameterSchema Schema(
        string[] required,
        Dictionary<string, CliParameterPropertySchema> props) => new()
        {
            Type = "object",
            AdditionalProperties = false,
            Required = required,
            Properties = props
        };

    private static CliParameterPropertySchema Prop(
        string type,
        string? flag = null,
        string[]? enumVals = null,
        string? defaultVal = null,
        string? description = null) => new()
        {
            Type = type,
            Flag = flag,
            Enum = enumVals,
            Default = defaultVal,
            Description = description
        };
}
