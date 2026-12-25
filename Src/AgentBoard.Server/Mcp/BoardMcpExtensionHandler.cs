using System.Text.Json;
using AgentBoard.Core.Extensions;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Mcp;

public sealed record ExtensionMcpExecutionOutcome(
    object Payload,
    string? ResolvedRepoId,
    long? BoundTaskId,
    bool? StateChanged,
    bool? Replayed,
    bool? Verified);

/// <summary>
/// 紧凑单聚合扩展工具（board_manage_extensions）分发处理器：
/// 映射 Arachne 4 动作紧凑心智模型：
/// - find：发现已启用扩展（可选 includeShadowed）
/// - info：查看清单描述（mode=describe）或压缩参数 Schema（mode=schema）
/// - execute：两阶段预检计划（mode=plan）或幂等执行（mode=run）
/// - job：独立回读核验（mode=verify）、查单作业（mode=get）或列作业（mode=list）
/// </summary>
public sealed class BoardMcpExtensionHandler
{
    public const string TOOL_NAME = "board_manage_extensions";

    private readonly BoardRepositoryManager _repoManager;

    public BoardMcpExtensionHandler(BoardRepositoryManager repoManager)
    {
        _repoManager = repoManager;
    }

    public static bool RequiresRegisteredRepo(JsonElement args)
    {
        string action = (McpJsonArgReader.GetString(args, "action") ?? "find").Trim().ToLowerInvariant();
        if (action is "execute" or "plan" or "run" or "job" or "jobs" or "verify")
        {
            return true;
        }

        string? extRef = McpJsonArgReader.GetString(args, "extensionRef");
        if (!string.IsNullOrWhiteSpace(extRef) && extRef.Trim().StartsWith("repo:", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        return false;
    }

    public async Task<ExtensionMcpExecutionOutcome> HandleAsync(
        JsonElement args,
        string? repoSelector,
        ToolInvocationContext context,
        CancellationToken cancellationToken)
    {
        string action = (McpJsonArgReader.GetString(args, "action") ?? "find").Trim().ToLowerInvariant();
        string mode = (McpJsonArgReader.GetString(args, "mode") ?? string.Empty).Trim().ToLowerInvariant();
        string? extensionRef = McpJsonArgReader.GetString(args, "extensionRef");
        string? command = McpJsonArgReader.GetString(args, "command");
        string? planId = McpJsonArgReader.GetString(args, "planId");
        string? jobId = McpJsonArgReader.GetString(args, "jobId");
        string? key = FirstNonEmpty(
            McpJsonArgReader.GetString(args, "key"),
            McpJsonArgReader.GetString(args, "idempotencyKey"),
            context.IdempotencyKey);
        long? taskId = McpJsonArgReader.GetLong(args, "taskId") ?? context.ExplicitTaskId;
        long? ifRevision = McpJsonArgReader.GetLong(args, "ifRevision") ?? context.IfRevision;
        bool includeShadowed = McpJsonArgReader.GetBool(args, "includeShadowed") ?? false;
        int limit = McpJsonArgReader.GetInt(args, "limit") ?? 30;

        JsonElement? input = null;
        if (args.ValueKind == JsonValueKind.Object &&
            args.TryGetProperty("input", out JsonElement inputEl) &&
            inputEl.ValueKind is not JsonValueKind.Null and not JsonValueKind.Undefined)
        {
            input = inputEl;
        }

        switch (action)
        {
            case "find":
            case "list":
            {
                BoardRepositoryContext? ctx = ResolveOptionalRepo(repoSelector);
                object payload = ctx is not null
                    ? ctx.ExtensionEngine.ListExtensions(includeShadowed)
                    : BuildGlobalOnlyList(includeShadowed);
                return new ExtensionMcpExecutionOutcome(payload, ctx?.RepoId, null, StateChanged: false, Replayed: false, Verified: null);
            }

            case "info":
            case "describe":
            case "schema":
            {
                string effectiveMode = action is "schema" ? "schema" : (string.IsNullOrEmpty(mode) ? "describe" : mode);
                BoardRepositoryContext? ctx = ResolveOptionalRepo(repoSelector);
                if (effectiveMode == "schema")
                {
                    object schemaPayload = ctx is not null
                        ? ctx.ExtensionEngine.GetExtensionSchema(extensionRef ?? string.Empty, command)
                        : BuildGlobalOnlySchema(extensionRef ?? string.Empty, command);
                    return new ExtensionMcpExecutionOutcome(schemaPayload, ctx?.RepoId, null, StateChanged: false, Replayed: false, Verified: null);
                }

                if (effectiveMode == "describe")
                {
                    object descPayload = ctx is not null
                        ? ctx.ExtensionEngine.DescribeExtension(extensionRef ?? string.Empty)
                        : BuildGlobalOnlyDescribe(extensionRef ?? string.Empty);
                    return new ExtensionMcpExecutionOutcome(descPayload, ctx?.RepoId, null, StateChanged: false, Replayed: false, Verified: null);
                }

                throw ExtensionException.InvalidInput($"action=info 不支持 mode='{effectiveMode}'（仅支持 describe | schema）。");
            }

            case "execute":
            case "plan":
            case "run":
            {
                BoardRepositoryContext ctx = _repoManager.ResolveRequiredContext(repoSelector);
                string effectiveMode = action is "plan" or "run"
                    ? action
                    : (!string.IsNullOrEmpty(mode) ? mode : (!string.IsNullOrWhiteSpace(planId) ? "run" : "plan"));

                if (effectiveMode == "plan")
                {
                    ExtensionPlanRecord plan = ctx.ExtensionEngine.Plan(new ExtensionPlanRequest
                    {
                        ExtensionRef = extensionRef ?? string.Empty,
                        Command = command ?? string.Empty,
                        Input = input,
                        TaskId = taskId,
                        IfRevision = ifRevision
                    });
                    return new ExtensionMcpExecutionOutcome(plan, ctx.RepoId, plan.TaskId, StateChanged: false, Replayed: false, Verified: null);
                }

                if (effectiveMode == "run")
                {
                    ExtensionJobRecord job = await ctx.ExtensionEngine.RunAsync(new ExtensionRunRequest
                    {
                        PlanId = planId ?? string.Empty,
                        Key = key ?? string.Empty
                    }, cancellationToken).ConfigureAwait(false);
                    return new ExtensionMcpExecutionOutcome(
                        job,
                        ctx.RepoId,
                        job.TaskId,
                        StateChanged: job.StateChanged,
                        Replayed: job.Replayed,
                        Verified: job.Verified);
                }

                throw ExtensionException.InvalidInput($"action=execute 不支持 mode='{effectiveMode}'（仅支持 plan | run）。");
            }

            case "job":
            case "jobs":
            case "verify":
            {
                BoardRepositoryContext ctx = _repoManager.ResolveRequiredContext(repoSelector);
                string effectiveMode = action == "verify"
                    ? "verify"
                    : (!string.IsNullOrEmpty(mode)
                        ? mode
                        : (!string.IsNullOrWhiteSpace(jobId) || !string.IsNullOrWhiteSpace(key) ? "get" : "list"));

                if (effectiveMode == "verify")
                {
                    ExtensionVerifyResult verify = ctx.ExtensionEngine.Verify(jobId, key);
                    return new ExtensionMcpExecutionOutcome(verify, ctx.RepoId, null, StateChanged: false, Replayed: false, Verified: verify.Verified);
                }

                if (effectiveMode == "get")
                {
                    ExtensionJobRecord job = ctx.ExtensionEngine.GetJob(jobId, key);
                    return new ExtensionMcpExecutionOutcome(job, ctx.RepoId, job.TaskId, StateChanged: false, Replayed: false, Verified: job.Verified);
                }

                if (effectiveMode == "list")
                {
                    IReadOnlyList<ExtensionJobRecord> jobs = ctx.ExtensionEngine.ListJobs(extensionRef, taskId, limit);
                    return new ExtensionMcpExecutionOutcome(
                        new
                        {
                            protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
                            repoId = ctx.RepoId,
                            count = jobs.Count,
                            jobs
                        },
                        ctx.RepoId,
                        taskId,
                        StateChanged: false,
                        Replayed: false,
                        Verified: null);
                }

                throw ExtensionException.InvalidInput($"action=job 不支持 mode='{effectiveMode}'（仅支持 list | get | verify）。");
            }

            default:
                throw ExtensionException.InvalidInput(
                    $"board_manage_extensions 不支持 action='{action}'（仅支持 find | info | execute | job）。");
        }
    }

    private BoardRepositoryContext? ResolveOptionalRepo(string? repoSelector)
    {
        if (!string.IsNullOrWhiteSpace(repoSelector))
        {
            BoardRepositoryContext? explicitCtx = _repoManager.TryGetContext(repoSelector);
            if (explicitCtx is null)
            {
                throw new NoActiveRepositoryException($"找不到指定仓库 '{repoSelector}'（或该仓库目录不可用）。");
            }

            return explicitCtx;
        }

        return _repoManager.TryGetContext(null);
    }

    private object BuildGlobalOnlyList(bool includeShadowed)
    {
        ExtensionDiscoverySnapshot snapshot = new ExtensionDiscoveryService(null, _repoManager.UserConfigStore.UserHomeDirectory).Discover();
        IReadOnlyList<DiscoveredExtension> items = includeShadowed ? snapshot.All : snapshot.Active;
        return new
        {
            protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            repoId = (string?)null,
            count = items.Count,
            extensions = items.Select(ext => new
            {
                @ref = ext.Ref,
                id = ext.Id,
                layer = ext.Layer.ToString().ToLowerInvariant(),
                version = ext.Manifest.Version,
                name = ext.Manifest.Name,
                description = ext.Manifest.Description,
                kind = ext.Manifest.Kind,
                permissions = ext.Manifest.Permissions,
                manifestSha256 = ext.ManifestSha256,
                shadowed = ext.Shadowed,
                shadowedByRef = ext.ShadowedByRef,
                commands = ext.Manifest.Commands
            }).ToList(),
            issues = snapshot.Issues
        };
    }

    private object BuildGlobalOnlyDescribe(string extensionRef)
    {
        DiscoveredExtension ext = new ExtensionDiscoveryService(null, _repoManager.UserConfigStore.UserHomeDirectory)
            .ResolveRequired(extensionRef);
        return new
        {
            protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            repoId = (string?)null,
            @ref = ext.Ref,
            id = ext.Id,
            layer = ext.Layer.ToString().ToLowerInvariant(),
            version = ext.Manifest.Version,
            name = ext.Manifest.Name,
            description = ext.Manifest.Description,
            kind = ext.Manifest.Kind,
            permissions = ext.Manifest.Permissions,
            manifestSha256 = ext.ManifestSha256,
            shadowed = ext.Shadowed,
            shadowedByRef = ext.ShadowedByRef,
            commands = ext.Manifest.Commands
        };
    }

    private object BuildGlobalOnlySchema(string extensionRef, string? command)
    {
        DiscoveredExtension ext = new ExtensionDiscoveryService(null, _repoManager.UserConfigStore.UserHomeDirectory)
            .ResolveRequired(extensionRef);
        IEnumerable<ExtensionCommandSpec> cmds = ext.Manifest.Commands;
        if (!string.IsNullOrWhiteSpace(command))
        {
            ExtensionCommandSpec? single = ext.Manifest.Commands.FirstOrDefault(c =>
                string.Equals(c.Name, command.Trim(), StringComparison.Ordinal));
            if (single is null)
            {
                throw ExtensionException.NotFound($"扩展 '{ext.Ref}' 中不存在命令 '{command.Trim()}'。");
            }

            cmds = [single];
        }

        return new
        {
            protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            repoId = (string?)null,
            @ref = ext.Ref,
            id = ext.Id,
            version = ext.Manifest.Version,
            kind = ext.Manifest.Kind,
            permissions = ext.Manifest.Permissions,
            manifestSha256 = ext.ManifestSha256,
            commands = cmds.Select(c => new
            {
                name = c.Name,
                requiresTask = c.RequiresTask,
                checkPreset = c.CheckPreset,
                inputSchema = BoundedExtensionSchemaValidator.BuildCompactSchema(c.InputSchema)
            }).ToList()
        };
    }

    private static string? FirstNonEmpty(params string?[] candidates)
    {
        foreach (string? c in candidates)
        {
            if (!string.IsNullOrWhiteSpace(c))
            {
                return c.Trim();
            }
        }

        return null;
    }
}
