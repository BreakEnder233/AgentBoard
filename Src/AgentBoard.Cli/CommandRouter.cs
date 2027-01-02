using System.Diagnostics;
using System.Globalization;
using System.Runtime.InteropServices;
using System.Text.Json;
using System.Text.Json.Nodes;
using AgentBoard.Protocol;

namespace AgentBoard.Cli;

internal static class CommandRouter
{
    public static async Task<int> ExecuteAsync(ParsedCommandArgs args, CancellationToken cancellationToken)
    {
        if (args.Global.VersionRequested && args.Positionals.Count == 0)
        {
            return PrintVersion(args.Global);
        }

        if (args.Positionals.Count == 0)
        {
            string? helpRole = args.Global.Role ?? Environment.GetEnvironmentVariable(ProtocolConsts.ENV_ROLE);
            CliHelpText.PrintHelp(helpRole);
            return args.Global.HelpRequested ? CliExitCodes.Success : CliExitCodes.InvalidArguments;
        }

        string cmd = args.Positionals[0].Trim().ToLowerInvariant();
        if (cmd is "help" or "-h" or "--help")
        {
            string? topic = args.Positionals.Count > 1 ? args.Positionals[1] : null;
            string? helpRole = args.Global.Role ?? Environment.GetEnvironmentVariable(ProtocolConsts.ENV_ROLE);
            CliHelpText.PrintHelp(helpRole, topic);
            return CliExitCodes.Success;
        }

        if (args.Global.HelpRequested)
        {
            string? helpRole = args.Global.Role ?? Environment.GetEnvironmentVariable(ProtocolConsts.ENV_ROLE);
            CliHelpText.PrintHelp(helpRole, cmd);
            return CliExitCodes.Success;
        }

        if (cmd == "version")
        {
            return PrintVersion(args.Global);
        }

        if (cmd == "schema")
        {
            return HandleSchemaOffline(args);
        }

        ResolvedCliContext context = ResolvedCliContext.Resolve(args.Global);
        using BoardApiClient client = new(context);

        return cmd switch
        {
            "status" => await HandleStatusAsync(client, context, cancellationToken).ConfigureAwait(false),
            "sync-env" => await HandleSyncEnvAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "open" => await HandleOpenAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "raw" => await HandleRawAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "wait" => await HandleWaitAsync(context, args, cancellationToken).ConfigureAwait(false),

            // Worker 核心与短别名
            "test" => await HandleTestAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "submit" => await HandleSubmitAsync(client, context, args, taskPositionalIndex: 1, cancellationToken).ConfigureAwait(false),
            "complete" => await HandleCompleteAsync(client, context, args, taskPositionalIndex: 1, cancellationToken).ConfigureAwait(false),
            "block" => await HandleBlockAsync(client, context, args, taskPositionalIndex: 1, cancellationToken).ConfigureAwait(false),
            "plan" => await HandlePlanAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "gov" => await HandleGovernanceAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "scope" => await HandleScopeAliasAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "audit" => await HandleAuditAliasAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "msg" => await HandleMessageAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "file" => await HandleFileAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "checkpoint" => await HandleCheckpointAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "collab" => await HandleCollabAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "wf" => await HandleWorkflowAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "brick" or "bricks" => await HandleBrickAsync(client, context, args, cancellationToken).ConfigureAwait(false),

            // Orchestrator & Ops 领域命令
            "task" => await HandleTaskAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "session" => await HandleSessionAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "kb" => await HandleKnowledgeAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "ext" => await HandleExtensionAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "repo" => await HandleRepoAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "config" => await HandleConfigAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "fs" => await HandleFsAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "adapter" => await HandleAdapterAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "model" => await HandleModelAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "tag" => await HandleTagAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "schedule" => await HandleScheduleAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "log" => await HandleLogAsync(client, context, args, cancellationToken).ConfigureAwait(false),
            "analytics" => await HandleAnalyticsAsync(client, context, args, cancellationToken).ConfigureAwait(false),

            _ => throw new CliUsageException($"未知子命令：'{args.Positionals[0]}'。请运行 `agentboard help` 查看可用命令。")
        };
    }

    private static int HandleSchemaOffline(ParsedCommandArgs args)
    {
        string? topic = args.Positionals.Count > 1 ? args.Positionals[1] : args.GetRawString("topic");
        string? role = ResolvedCliContext.ResolveNarrowestRoleConstraint(
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_ROLE),
            args.Global.Role);
        bool includeExample = args.GetBool("example") ?? false;

        CliCapabilitiesSchemaResponse schema;
        try
        {
            schema = CliCapabilitiesCatalog.BuildSchema(topic, role, includeExample);
        }
        catch (ArgumentException ex)
        {
            throw new CliUsageException(ex.Message);
        }

        if (args.Global.TextOutput)
        {
            Console.WriteLine(CliCapabilitiesCatalog.FormatTextSummary(schema));
            return CliExitCodes.Success;
        }

        Console.WriteLine(CliJson.Serialize(
            schema,
            CliProtocolJsonContext.Default.CliCapabilitiesSchemaResponse,
            args.Global.Pretty));
        return CliExitCodes.Success;
    }

    private static int PrintVersion(CliRuntimeOptions global)
    {
        string version = CliVersionInfo.GetVersion();
        if (global.TextOutput)
        {
            Console.WriteLine($"agentboard {version} ({RuntimeInformation.FrameworkDescription})");
            return CliExitCodes.Success;
        }

        VersionInfoDto dto = new()
        {
            Name = "agentboard",
            Version = version,
            Runtime = RuntimeInformation.FrameworkDescription
        };
        Console.WriteLine(CliJson.Serialize(dto, CliJsonContext.Default.VersionInfoDto, global.Pretty));
        return CliExitCodes.Success;
    }

    private static async Task<int> HandleStatusAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        CancellationToken ct)
    {
        (int exitCode, string rawBody, int statusCode) = await client.GetSystemStatusAsync(ct).ConfigureAwait(false);
        if (exitCode != CliExitCodes.Success)
        {
            PrintRawError(context, "status", statusCode, rawBody);
            return exitCode;
        }

        if (context.TextOutput)
        {
            try
            {
                SystemStatusLiteDto? status = JsonSerializer.Deserialize(rawBody, CliProtocolJsonContext.Default.SystemStatusLiteDto);
                if (status is not null)
                {
                    Console.WriteLine($"AgentBoard Server {status.Version} ({status.ServerUrl}) | PID={status.Pid} | BootId={status.BootId} | Repos={status.LoadedRepositoryCount} | Running={status.RunningTaskCount}");
                    return CliExitCodes.Success;
                }
            }
            catch { }

            Console.WriteLine(rawBody);
            return CliExitCodes.Success;
        }

        PrintRawJsonElement(rawBody, context.Pretty);
        return CliExitCodes.Success;
    }

    private static async Task<int> HandleSyncEnvAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        bool quiet = args.GetBool("quiet") ?? false;
        bool force = args.GetBool("force") ?? false;
        bool hookMode = args.GetBool("hook-mode") ?? false;
        bool autoStart = args.GetBool("auto-start") ?? false;

        (int exitCode, SyncEnvResultDto result) = await AntigravityEnvSync
            .RunExplicitSyncAsync(client.HttpClient, context, force, autoStart, hookMode, ct)
            .ConfigureAwait(false);

        if (hookMode)
        {
            Console.WriteLine("{}");
            return CliExitCodes.Success;
        }

        if (quiet && exitCode == CliExitCodes.Success)
        {
            return CliExitCodes.Success;
        }

        if (context.TextOutput)
        {
            TextWriter target = exitCode == CliExitCodes.Success ? Console.Out : Console.Error;
            target.WriteLine($"[sync-env] status={result.Status}{(string.IsNullOrWhiteSpace(result.Reason) ? string.Empty : $" | {result.Reason}")}");
            return exitCode;
        }

        string json = CliJson.Serialize(result, CliJsonContext.Default.SyncEnvResultDto, context.Pretty);
        (exitCode == CliExitCodes.Success ? Console.Out : Console.Error).WriteLine(json);
        return exitCode;
    }

    private static async Task<int> HandleOpenAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        bool noBrowser = args.GetBool("no-browser") ?? false;
        CliInvokeCallResult res = await client.InvokeToolAsync("open_agent_board", args.CreateArgsBuilder(), ct).ConfigureAwait(false);
        if (res.ExitCode == CliExitCodes.Success && !noBrowser)
        {
            string url = context.ServerBaseUrl;
            if (res.Response?.Data is JsonElement data &&
                data.ValueKind == JsonValueKind.Object &&
                data.TryGetProperty("boardUrl", out JsonElement urlEl) &&
                urlEl.ValueKind == JsonValueKind.String &&
                !string.IsNullOrWhiteSpace(urlEl.GetString()))
            {
                url = urlEl.GetString()!;
            }

            TryOpenBrowser(url);
        }

        return PrintInvokeResult(res, context);
    }

    private static async Task<int> HandleRawAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2 || string.IsNullOrWhiteSpace(args.Positionals[1]))
        {
            throw new CliUsageException("用法：agentboard raw <toolName> [--input <file|->] [--args <json|@file>]");
        }

        string toolName = args.Positionals[1].Trim();
        JsonObject payload = args.CreateArgsBuilder();
        JsonNode? explicitArgs = args.GetJsonNode("args");
        if (explicitArgs is JsonObject explicitObj)
        {
            foreach (KeyValuePair<string, JsonNode?> kv in explicitObj)
            {
                payload[kv.Key] = kv.Value?.DeepClone();
            }
        }
        else if (args.Positionals.Count >= 3)
        {
            string rawInline = args.ResolveAtFileOrLiteral(args.Positionals[2], "args");
            JsonNode? parsedNode;
            try
            {
                parsedNode = JsonNode.Parse(rawInline);
            }
            catch (JsonException ex)
            {
                throw new CliUsageException($"raw 工具参数 JSON 解析失败：{ex.Message}");
            }

            if (parsedNode is not JsonObject inlineObj)
            {
                throw new CliUsageException("raw 工具参数必须是 JSON 对象。");
            }

            foreach (KeyValuePair<string, JsonNode?> kv in inlineObj)
            {
                payload[kv.Key] = kv.Value?.DeepClone();
            }
        }

        CliInvokeCallResult res = await client.InvokeToolAsync(toolName, payload, ct).ConfigureAwait(false);
        return PrintInvokeResult(res, context);
    }

    private static async Task<int> HandleWaitAsync(
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2)
        {
            throw new CliUsageException("用法：agentboard wait <test|collab|merge|task|wf-step|wf-run> ...");
        }

        string kind = args.Positionals[1].Trim().ToLowerInvariant();
        switch (kind)
        {
            case "test":
            {
                string? runId = args.GetRawString("run-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null);
                if (string.IsNullOrWhiteSpace(runId))
                {
                    throw new CliUsageException("用法：agentboard wait test <runId>");
                }

                return await WaitClient.RunTestWaitAsync(context, runId, ct).ConfigureAwait(false);
            }

            case "collab":
            {
                long taskId = args.RequireTaskId(2, context);
                return await WaitClient.RunCollaborationWaitAsync(context, taskId, ct).ConfigureAwait(false);
            }

            case "merge":
            {
                long taskId = args.RequireTaskId(2, context);
                return await WaitClient.RunMergeWaitAsync(context, taskId, ct).ConfigureAwait(false);
            }

            case "task":
            {
                long taskId = args.RequireTaskId(2, context);
                int? timeoutSeconds = args.GetInt("timeout", "timeout-seconds");
                return await WaitClient.RunTaskDispatchWaitAsync(context, taskId, ct, timeoutSeconds: timeoutSeconds).ConfigureAwait(false);
            }

            case "wf-step":
            {
                string? runId = args.GetRawString("run-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null);
                string? execId = args.GetRawString("execution-id", "exec-id") ?? (args.Positionals.Count > 3 ? args.Positionals[3] : null);
                if (!string.IsNullOrWhiteSpace(runId) && string.IsNullOrWhiteSpace(execId))
                {
                    int sep = runId.IndexOf(':', StringComparison.Ordinal);
                    if (sep > 0 && sep < runId.Length - 1)
                    {
                        execId = runId[(sep + 1)..].Trim();
                        runId = runId[..sep].Trim();
                    }
                }

                if (string.IsNullOrWhiteSpace(runId) || string.IsNullOrWhiteSpace(execId))
                {
                    throw new CliUsageException("用法：agentboard wait wf-step <runId> <executionId>");
                }

                return await WaitClient.RunWorkflowStepWaitAsync(context, runId, execId, ct).ConfigureAwait(false);
            }

            case "wf-run":
            {
                string? runId = args.GetRawString("run-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null);
                if (string.IsNullOrWhiteSpace(runId))
                {
                    throw new CliUsageException("用法：agentboard wait wf-run <wfdId> [--timeout S]");
                }

                int? timeoutSeconds = args.GetInt("timeout", "timeout-seconds");
                return await WaitClient.RunWorkflowRunWaitAsync(context, runId, timeoutSeconds, ct).ConfigureAwait(false);
            }

            default:
                throw new CliUsageException($"不支持的 wait 子类型：'{kind}'（支持 test | collab | merge | task | wf-step | wf-run）。");
        }
    }

    private static async Task<int> HandleTestAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        string? sub = args.Positionals.Count > 1 ? args.Positionals[1].Trim().ToLowerInvariant() : null;
        if (sub is "queue" or "profiler" or "smart-preview" or "smart-generate")
        {
            JsonObject q = args.CreateArgsBuilder();
            q["action"] = sub switch
            {
                "queue" => "queue",
                "profiler" => "profiler",
                "smart-preview" => "preview_smart_test",
                "smart-generate" => "generate_smart_test",
                _ => "queue"
            };
            ParsedCommandArgs.SetIfNotNull(q, "runId", args.GetRawString("run-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
            ParsedCommandArgs.SetIfNotNull(q, "top", args.GetInt("top"));
            ParsedCommandArgs.SetIfNotNull(q, "changedPaths", args.GetStringList("changed-paths", "paths"));
            ParsedCommandArgs.SetIfNotNull(q, "preset", args.GetRawString("preset"));
            ParsedCommandArgs.SetIfNotNull(q, "forceFull", args.GetBool("force-full"));
            ParsedCommandArgs.SetIfNotNull(q, "writeFile", args.GetBool("write-file"));
            ParsedCommandArgs.SetIfNotNull(q, "outputPath", args.GetRawString("output-path", "out"));
            CliInvokeCallResult qRes = await client.InvokeToolAsync("board_get_test_queue", q, ct).ConfigureAwait(false);
            return PrintInvokeResult(qRes, context);
        }

        // 支持 `agentboard test run [taskId] ...` 以及短别名 `agentboard test [taskId] --wait`
        int taskPosIdx = string.Equals(sub, "run", StringComparison.Ordinal) ? 2 : 1;
        JsonObject payload = args.CreateArgsBuilder();
        long? taskId = args.OptionalTaskId(taskPosIdx, context);
        ParsedCommandArgs.SetIfNotNull(payload, "taskId", taskId);
        ParsedCommandArgs.SetIfNotNull(payload, "verifyPreset", args.GetRawString("preset", "verify-preset"));
        ParsedCommandArgs.SetIfNotNull(payload, "filter", args.GetRawString("filter"));
        ParsedCommandArgs.SetIfNotNull(payload, "testTarget", args.GetRawString("target", "test-target"));
        ParsedCommandArgs.SetIfNotNull(payload, "fastSlot", args.GetBool("fast-slot"));
        ParsedCommandArgs.SetIfNotNull(payload, "skipConflictPrecheck", args.GetBool("skip-conflict-precheck"));
        ParsedCommandArgs.SetIfNotNull(payload, "forceRun", args.GetBool("force", "force-run"));

        bool wait = args.GetBool("wait") ?? false;
        CliInvokeCallResult res = await client.InvokeToolAsync("board_run_tests", payload, ct, taskIdOverride: taskId).ConfigureAwait(false);
        if (res.ExitCode != CliExitCodes.Success || res.Response?.Ok != true)
        {
            return PrintInvokeResult(res, context);
        }

        if (res.Response.Data is JsonElement data && data.ValueKind == JsonValueKind.Object)
        {
            // 命中合并冲突预检阻断：无论是否带 --wait 均同步输出并返回冲突退出码 4
            if (data.TryGetProperty("blockedByMergeConflict", out JsonElement conflictEl) && conflictEl.ValueKind == JsonValueKind.True)
            {
                PrintInvokeResult(res, context);
                return CliExitCodes.ConflictOrGovernanceGate;
            }

            if (!wait)
            {
                return PrintInvokeResult(res, context);
            }

            // 命中 docs-only 短路：直接同步输出并秒返 0
            if (data.TryGetProperty("skipped", out JsonElement skippedEl) && skippedEl.ValueKind == JsonValueKind.True)
            {
                return PrintInvokeResult(res, context);
            }

            string? runId = data.TryGetProperty("runId", out JsonElement ridEl) && ridEl.ValueKind == JsonValueKind.String
                ? ridEl.GetString()
                : null;
            if (!string.IsNullOrWhiteSpace(runId))
            {
                int pos = data.TryGetProperty("queuePosition", out JsonElement posEl) && posEl.TryGetInt32(out int p) ? p : 0;
                string preset = data.TryGetProperty("verifyPreset", out JsonElement prEl) && prEl.ValueKind == JsonValueKind.String
                    ? (prEl.GetString() ?? "default")
                    : "default";

                // 立即输出并刷新 1 行排队回执，确保外层日志实时可见且支持断线后 re-attach
                Console.Out.WriteLine($"[AgentBoard] queued runId={runId} pos={pos} preset={preset} (re-attach: agentboard wait test {runId})");
                Console.Out.Flush();

                return await WaitClient
                    .RunTestWaitAsync(context, runId, ct, res.Response.Meta?.RepoId)
                    .ConfigureAwait(false);
            }
        }

        return PrintInvokeResult(res, context);
    }

    private static async Task<int> HandleSubmitAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        int taskPositionalIndex,
        CancellationToken ct)
    {
        JsonObject payload = args.CreateArgsBuilder();
        long? taskId = args.OptionalTaskId(taskPositionalIndex, context);
        ParsedCommandArgs.SetIfNotNull(payload, "taskId", taskId);
        ParsedCommandArgs.SetIfNotNull(payload, "summary", args.GetText("summary", "message"));
        ParsedCommandArgs.SetIfNotNull(payload, "autoMerge", args.GetBool("auto-merge"));
        ParsedCommandArgs.SetIfNotNull(payload, "acknowledgeMessages", args.GetBool("ack", "acknowledge-messages"));
        ParsedCommandArgs.SetIfNotNull(payload, "skipTestCheck", args.GetBool("skip-test-check"));
        ParsedCommandArgs.SetIfNotNull(payload, "walkthroughDocPath", args.GetRawString("walkthrough-path", "walkthrough-doc-path"));
        ParsedCommandArgs.SetIfNotNull(payload, "walkthroughContent", args.GetText("walkthrough", "walkthrough-content"));
        ParsedCommandArgs.SetIfNotNull(payload, "selfReviewSummary", args.GetText("self-review", "self-review-summary"));
        ParsedCommandArgs.SetIfNotNull(payload, "reviewFindings", args.GetStringList(splitCommas: false, "findings", "review-findings"));
        ParsedCommandArgs.SetIfNotNull(payload, "unresolved", args.GetStringList(splitCommas: false, "unresolved"));

        bool wait = args.GetBool("wait") ?? false;
        CliInvokeCallResult res = await client.InvokeToolAsync("board_submit_for_merge", payload, ct, taskIdOverride: taskId).ConfigureAwait(false);
        if (res.ExitCode != CliExitCodes.Success || res.Response?.Ok != true)
        {
            return PrintInvokeResult(res, context);
        }

        if (res.Response.Data is JsonElement data && data.ValueKind == JsonValueKind.Object)
        {
            if (data.TryGetProperty("blockedByUnreadMessages", out JsonElement blkEl) && blkEl.ValueKind == JsonValueKind.True)
            {
                PrintInvokeResult(res, context);
                return CliExitCodes.ConflictOrGovernanceGate;
            }

            if (!wait)
            {
                return PrintInvokeResult(res, context);
            }

            string? status = data.TryGetProperty("status", out JsonElement stEl) && stEl.ValueKind == JsonValueKind.String
                ? stEl.GetString()
                : null;
            long resolvedId = data.TryGetProperty("id", out JsonElement idEl) && idEl.TryGetInt64(out long tid)
                ? tid
                : (taskId ?? res.Response.Meta?.BoundTaskId ?? 0);

            if (resolvedId > 0 && string.Equals(status, "MergeQueued", StringComparison.OrdinalIgnoreCase))
            {
                Console.Out.WriteLine($"[AgentBoard] queued merge taskId={resolvedId} (re-attach: agentboard wait merge {resolvedId})");
                Console.Out.Flush();
                return await WaitClient
                    .RunMergeWaitAsync(context, resolvedId, ct, res.Response.Meta?.RepoId)
                    .ConfigureAwait(false);
            }
        }

        return PrintInvokeResult(res, context);
    }

    private static async Task<int> HandleCompleteAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        int taskPositionalIndex,
        CancellationToken ct)
    {
        JsonObject payload = args.CreateArgsBuilder();
        long? taskId = args.OptionalTaskId(taskPositionalIndex, context);
        ParsedCommandArgs.SetIfNotNull(payload, "taskId", taskId);
        ParsedCommandArgs.SetIfNotNull(payload, "summary", args.GetText("summary", "message"));
        ParsedCommandArgs.SetIfNotNull(payload, "commitHash", args.GetRawString("commit-hash", "commit"));
        ParsedCommandArgs.SetIfNotNull(payload, "walkthroughDocPath", args.GetRawString("walkthrough-path", "walkthrough-doc-path"));
        ParsedCommandArgs.SetIfNotNull(payload, "walkthroughContent", args.GetText("walkthrough", "walkthrough-content"));
        CliInvokeCallResult res = await client.InvokeToolAsync("board_complete_task", payload, ct, taskIdOverride: taskId).ConfigureAwait(false);
        return PrintInvokeResult(res, context);
    }

    private static async Task<int> HandleBlockAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        int taskPositionalIndex,
        CancellationToken ct)
    {
        JsonObject payload = args.CreateArgsBuilder();
        long? taskId = args.OptionalTaskId(taskPositionalIndex, context);
        ParsedCommandArgs.SetIfNotNull(payload, "taskId", taskId);
        ParsedCommandArgs.SetIfNotNull(payload, "reason", args.GetText("reason", "summary", "message"));
        CliInvokeCallResult res = await client.InvokeToolAsync("board_report_blocked", payload, ct, taskIdOverride: taskId).ConfigureAwait(false);
        return PrintInvokeResult(res, context);
    }

    private static async Task<int> HandlePlanAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2)
        {
            throw new CliUsageException("用法：agentboard plan <submit|start> [taskId] ...");
        }

        string sub = args.Positionals[1].Trim().ToLowerInvariant();
        long? taskId = args.OptionalTaskId(2, context);
        JsonObject payload = args.CreateArgsBuilder();
        ParsedCommandArgs.SetIfNotNull(payload, "taskId", taskId);

        switch (sub)
        {
            case "submit":
                ParsedCommandArgs.SetIfNotNull(payload, "summary", args.GetText("summary", "message"));
                ParsedCommandArgs.SetIfNotNull(payload, "planDocPath", args.GetRawString("doc", "plan-doc-path"));
                ParsedCommandArgs.SetIfNotNull(payload, "planContent", args.GetText("plan", "plan-content"));
                ParsedCommandArgs.SetIfNotNull(payload, "proposedScopes", args.GetStringList("scopes", "proposed-scopes"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_submit_plan", payload, ct, taskIdOverride: taskId).ConfigureAwait(false), context);

            case "start":
                ParsedCommandArgs.SetIfNotNull(payload, "approvedScopes", args.GetStringList("scopes", "approved-scopes"));
                ParsedCommandArgs.SetIfNotNull(payload, "approvalText", args.GetText("approval-text"));
                ParsedCommandArgs.SetIfNotNull(payload, "expectedPlanSha256", args.GetRawString("plan-sha256", "expected-plan-sha256"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_start_implementation", payload, ct, taskIdOverride: taskId).ConfigureAwait(false), context);

            default:
                throw new CliUsageException($"不支持的 plan 子命令：'{sub}'（支持 submit | start）。");
        }
    }

    private static async Task<int> HandleScopeAliasAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2 || !string.Equals(args.Positionals[1], "expand", StringComparison.OrdinalIgnoreCase))
        {
            throw new CliUsageException("用法：agentboard scope expand [taskId] --paths <p1,p2> [--reason <r|@file>]");
        }

        return await InvokeGovernanceActionAsync(client, context, args, "request_expand", taskPosIdx: 2, ct).ConfigureAwait(false);
    }

    private static async Task<int> HandleAuditAliasAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2)
        {
            throw new CliUsageException("用法：agentboard audit <run|record> [taskId] ...");
        }

        string sub = args.Positionals[1].Trim().ToLowerInvariant();
        string action = sub switch
        {
            "run" => "run_parent_audit",
            "record" => "record_parent_audit",
            _ => throw new CliUsageException($"不支持的 audit 子命令：'{sub}'（支持 run | record）。")
        };

        return await InvokeGovernanceActionAsync(client, context, args, action, taskPosIdx: 2, ct).ConfigureAwait(false);
    }

    private static async Task<int> HandleGovernanceAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2)
        {
            throw new CliUsageException("用法：agentboard gov <get|check-scope|request-expand|record-review|approve-expand|reject-expand|run-parent-audit|record-parent-audit|export-report|grant-scale-waiver|retry-child> [taskId] ...");
        }

        string sub = args.Positionals[1].Trim().ToLowerInvariant();
        string action = sub switch
        {
            "get" => "get",
            "check-scope" or "check_scope" => "check_scope",
            "request-expand" or "request_expand" => "request_expand",
            "approve-expand" or "approve_expand" => "approve_expand",
            "reject-expand" or "reject_expand" => "reject_expand",
            "record-review" or "record_review" => "record_review",
            "run-parent-audit" or "run_parent_audit" => "run_parent_audit",
            "record-parent-audit" or "record_parent_audit" => "record_parent_audit",
            "export-report" or "export_report" => "export_report",
            "grant-scale-waiver" or "grant_scale_waiver" => "grant_scale_waiver",
            "retry-child" or "retry_child" => "retry_child",
            "reopen-task" or "reopen_task" or "reopen" => "reopen_task",
            _ => throw new CliUsageException($"不支持的 gov 动作：'{sub}'。")
        };

        return await InvokeGovernanceActionAsync(client, context, args, action, taskPosIdx: 2, ct).ConfigureAwait(false);
    }

    private static async Task<int> InvokeGovernanceActionAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        string action,
        int taskPosIdx,
        CancellationToken ct)
    {
        JsonObject payload = args.CreateArgsBuilder();
        payload["action"] = action;
        long? taskId = args.OptionalTaskId(taskPosIdx, context);
        ParsedCommandArgs.SetIfNotNull(payload, "taskId", taskId);
        ParsedCommandArgs.SetIfNotNull(payload, "paths", args.GetStringList("paths", "scopes"));
        ParsedCommandArgs.SetIfNotNull(payload, "reason", args.GetText("reason"));
        ParsedCommandArgs.SetIfNotNull(payload, "maxAddedTestMethods", args.GetInt("max-added-test-methods"));
        ParsedCommandArgs.SetIfNotNull(payload, "maxAddedTestLines", args.GetInt("max-added-test-lines"));
        ParsedCommandArgs.SetIfNotNull(payload, "maxTotalAddedTestFiles", args.GetInt("max-total-added-test-files"));
        ParsedCommandArgs.SetIfNotNull(payload, "allowUnbounded", args.GetBool("allow-unbounded"));
        ParsedCommandArgs.SetIfNotNull(payload, "pendingRevisionId", args.GetLong("pending-revision-id", "revision-id"));
        ParsedCommandArgs.SetIfNotNull(payload, "approvalText", args.GetText("approval-text"));
        ParsedCommandArgs.SetIfNotNull(payload, "allowExcludedOverride", args.GetBool("allow-excluded-override"));
        ParsedCommandArgs.SetIfNotNull(payload, "fromTaskId", args.GetLong("from-task-id", "from-task"));
        ParsedCommandArgs.SetIfNotNull(payload, "retryMode", args.GetRawString("retry-mode", "workflow-retry-mode"));
        bool? freshSession = args.GetBool("fresh-session");
        bool? resumePrev = args.GetBool("resume-previous-session", "resume-session");
        if (freshSession == true)
        {
            payload["resumePreviousSession"] = false;
        }
        else if (resumePrev.HasValue)
        {
            payload["resumePreviousSession"] = resumePrev.Value;
        }
        ParsedCommandArgs.SetIfNotNull(payload, "planVersion", args.GetInt("plan-version"));
        ParsedCommandArgs.SetIfNotNull(payload, "verdict", args.GetRawString("verdict"));
        ParsedCommandArgs.SetIfNotNull(payload, "auditorId", args.GetRawString("auditor-id", "auditor"));
        ParsedCommandArgs.SetIfNotNull(payload, "summary", args.GetText("summary", "message"));
        ParsedCommandArgs.SetIfNotNull(payload, "baseRef", args.GetRawString("base-ref"));
        ParsedCommandArgs.SetIfNotNull(payload, "candidateFingerprint", args.GetRawString("candidate-fingerprint", "fingerprint"));
        ParsedCommandArgs.SetIfNotNull(payload, "auditedCommitHash", args.GetRawString("audited-commit-hash", "commit-hash"));
        ParsedCommandArgs.SetIfNotNull(payload, "reportPath", args.GetRawString("report-path"));
        ParsedCommandArgs.SetIfNotNull(payload, "reportContent", args.GetText("report-content", "report"));
        ParsedCommandArgs.SetIfNotNull(payload, "findings", args.GetStringList(splitCommas: false, "findings"));
        ParsedCommandArgs.SetIfNotNull(payload, "reviewer", args.GetRawString("reviewer"));
        ParsedCommandArgs.SetIfNotNull(payload, "outputPath", args.GetRawString("output-path", "out"));
        ParsedCommandArgs.SetIfNotNull(payload, "writeWalkthroughSkeleton", args.GetBool("write-walkthrough-skeleton"));

        // 跨工单仲裁类治理动作（approve_expand / reject_expand / grant_scale_waiver / retry_child）中，
        // 位置参数 taskId 是“被审批/被重试的目标工单”，绝不可作为 taskIdOverride 覆写 X-AgentBoard-Task / 信封 TaskId，
        // 否则会导致无绑定编排会话被误判为目标工单自批，或覆盖父单会话自身的绑定工单 ID。
        long? envelopeTaskIdOverride = action is "approve_expand" or "reject_expand" or "grant_scale_waiver" or "retry_child" or "reopen_task"
            ? null
            : taskId;
        string? orchestratorTokenOverride = args.GetRawString("orchestrator-token");
        CliInvokeCallResult res = await client.InvokeToolAsync(
            "board_manage_governance",
            payload,
            ct,
            taskIdOverride: envelopeTaskIdOverride,
            orchestratorTokenOverride: orchestratorTokenOverride).ConfigureAwait(false);
        return PrintInvokeResult(res, context);
    }

    private static async Task<int> HandleMessageAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2)
        {
            throw new CliUsageException("用法：agentboard msg <send|list|steer|steering> ...");
        }

        string sub = args.Positionals[1].Trim().ToLowerInvariant();
        JsonObject payload = args.CreateArgsBuilder();

        switch (sub)
        {
            case "send":
            {
                long? targetTaskId = args.GetLong("target-task-id", "to") ?? args.TryParsePositionalLong(2);
                if (targetTaskId is null or <= 0 && !payload.ContainsKey("targetTaskId"))
                {
                    throw new CliUsageException("用法：agentboard msg send <targetTaskId> -m <content|@file> [--kind Instruction|Question|Reply|Notice|Steering]");
                }

                ParsedCommandArgs.SetIfNotNull(payload, "targetTaskId", targetTaskId);
                ParsedCommandArgs.SetIfNotNull(payload, "content", args.GetText("content", "summary", "message"));
                ParsedCommandArgs.SetIfNotNull(payload, "attachmentIds", args.GetStringList("attachment-ids"));
                ParsedCommandArgs.SetIfNotNull(payload, "attachmentPaths", args.GetStringList("attachment-paths", "attachments"));
                ParsedCommandArgs.SetIfNotNull(payload, "fromTaskId", args.GetLong("from-task-id", "from-task"));
                ParsedCommandArgs.SetIfNotNull(payload, "fromSessionId", args.GetRawString("from-session-id"));
                ParsedCommandArgs.SetIfNotNull(payload, "senderRole", args.GetRawString("sender-role"));
                ParsedCommandArgs.SetIfNotNull(payload, "kind", args.GetRawString("kind"));
                ParsedCommandArgs.SetIfNotNull(payload, "live", args.GetBool("live"));
                ParsedCommandArgs.SetIfNotNull(payload, "deliveryMode", args.GetRawString("delivery-mode"));
                ParsedCommandArgs.SetIfNotNull(payload, "author", args.GetRawString("author"));
                ParsedCommandArgs.SetIfNotNull(payload, "workflowRunId", args.GetRawString("workflow-run-id", "run-id"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_send_message", payload, ct, taskIdOverride: targetTaskId).ConfigureAwait(false), context);
            }

            case "steer":
            {
                long? targetTaskId = args.GetLong("target-task-id", "to") ?? args.OptionalTaskId(2, context);
                string? content = args.GetText("content", "summary", "message");
                if (string.IsNullOrWhiteSpace(content) && !payload.ContainsKey("content"))
                {
                    throw new CliUsageException("用法：agentboard msg steer [taskId] -m <text|@file> [--live] [--author <name>] [--if-revision N]");
                }

                bool? live = args.GetBool("live");
                string? deliveryMode = args.GetRawString("delivery-mode")
                    ?? (live == true ? "LiveIfSupported" : "NextStepBoundary");
                ParsedCommandArgs.SetIfNotNull(payload, "targetTaskId", targetTaskId);
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", targetTaskId);
                ParsedCommandArgs.SetIfNotNull(payload, "kind", "Steering");
                ParsedCommandArgs.SetIfNotNull(payload, "content", content);
                ParsedCommandArgs.SetIfNotNull(payload, "live", live);
                ParsedCommandArgs.SetIfNotNull(payload, "deliveryMode", deliveryMode);
                ParsedCommandArgs.SetIfNotNull(payload, "author", args.GetRawString("author") ?? "human");
                ParsedCommandArgs.SetIfNotNull(payload, "senderRole", args.GetRawString("sender-role") ?? "User");
                ParsedCommandArgs.SetIfNotNull(payload, "workflowRunId", args.GetRawString("workflow-run-id", "run-id"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_send_message", payload, ct, taskIdOverride: targetTaskId).ConfigureAwait(false), context);
            }

            case "steering":
            {
                long? taskId = args.OptionalTaskId(2, context);
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", taskId);
                ParsedCommandArgs.SetIfNotNull(payload, "steeringOnly", true);
                ParsedCommandArgs.SetIfNotNull(payload, "pendingOnly", args.GetBool("pending", "pending-only"));
                ParsedCommandArgs.SetIfNotNull(payload, "workflowRunId", args.GetRawString("workflow-run-id", "run-id"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_list_messages", payload, ct, taskIdOverride: taskId).ConfigureAwait(false), context);
            }

            case "list":
            {
                long? taskId = args.OptionalTaskId(2, context);
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", taskId);
                ParsedCommandArgs.SetIfNotNull(payload, "unreadOnly", args.GetBool("unread", "unread-only"));
                ParsedCommandArgs.SetIfNotNull(payload, "markRead", args.GetBool("mark-read"));
                ParsedCommandArgs.SetIfNotNull(payload, "ackAll", args.GetBool("ack-all"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_list_messages", payload, ct, taskIdOverride: taskId).ConfigureAwait(false), context);
            }

            default:
                throw new CliUsageException($"不支持的 msg 子命令：'{sub}'（支持 send | list | steer | steering）。");
        }
    }

    private static async Task<int> HandleFileAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2)
        {
            throw new CliUsageException("用法：agentboard file <list|import|upload|write|edit|read|download|delete|open-folder> ...");
        }

        string sub = args.Positionals[1].Trim().ToLowerInvariant();
        if (sub == "upload")
        {
            string? explicitFile = args.GetRawString("file", "local-path");
            string? localPath = explicitFile ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null);
            if (string.IsNullOrWhiteSpace(localPath))
            {
                throw new CliUsageException("用法：agentboard file upload <localPath> [taskId] [--relative-path P] [--caption C] [--overwrite]");
            }

            int taskPosIdx = explicitFile is not null ? 2 : 3;
            long? taskId = args.OptionalTaskId(taskPosIdx, context);
            (int exitCode, string rawBody, int statusCode) = await client.UploadAttachmentMultipartAsync(
                localPath,
                taskId,
                args.GetLong("message-id"),
                args.GetText("caption"),
                args.GetRawString("relative-path", "path"),
                args.GetBool("overwrite") ?? false,
                args.GetRawString("mime-type"),
                ct).ConfigureAwait(false);

            if (exitCode != CliExitCodes.Success)
            {
                PrintRawError(context, "file upload", statusCode, rawBody);
                return exitCode;
            }

            if (context.TextOutput)
            {
                Console.WriteLine(rawBody);
            }
            else
            {
                PrintRawJsonElement(rawBody, context.Pretty);
            }

            return CliExitCodes.Success;
        }

        if (sub == "download")
        {
            string? attachmentId = args.GetRawString("attachment-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null);
            if (string.IsNullOrWhiteSpace(attachmentId))
            {
                throw new CliUsageException("用法：agentboard file download <attachmentId> [--out <localPath>]");
            }

            string? outPath = args.GetRawString("out", "output-path");
            (int exitCode, int statusCode, string? savedPath, long bytesWritten, string? errBody) = await client
                .DownloadAttachmentAsync(attachmentId, outPath, ct)
                .ConfigureAwait(false);

            if (exitCode != CliExitCodes.Success)
            {
                PrintRawError(context, "file download", statusCode, errBody ?? "下载附件失败");
                return exitCode;
            }

            if (savedPath is not null)
            {
                if (context.TextOutput)
                {
                    Console.WriteLine($"已下载附件 {attachmentId} 到 {savedPath}（{bytesWritten} 字节）");
                }
                else
                {
                    JsonObject obj = new()
                    {
                        ["ok"] = true,
                        ["attachmentId"] = attachmentId,
                        ["savedPath"] = savedPath,
                        ["bytes"] = bytesWritten
                    };
                    Console.WriteLine(CliJson.SerializeNode(obj, context.Pretty));
                }
            }

            return CliExitCodes.Success;
        }

        JsonObject payload = args.CreateArgsBuilder();
        long? targetTaskId = null;

        switch (sub)
        {
            case "list":
                payload["action"] = "list";
                targetTaskId = args.OptionalTaskId(2, context);
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", targetTaskId);
                ParsedCommandArgs.SetIfNotNull(payload, "messageId", args.GetLong("message-id"));
                ParsedCommandArgs.SetIfNotNull(payload, "includeMessages", args.GetBool("include-messages"));
                break;

            case "import":
                payload["action"] = "import_path";
                string? explicitImportPath = args.GetRawString("local-path", "file");
                string? importPath = explicitImportPath ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null);
                targetTaskId = args.OptionalTaskId(explicitImportPath is not null ? 2 : 3, context);
                ParsedCommandArgs.SetIfNotNull(payload, "localPath", importPath);
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", targetTaskId);
                ParsedCommandArgs.SetIfNotNull(payload, "messageId", args.GetLong("message-id"));
                ParsedCommandArgs.SetIfNotNull(payload, "relativePath", args.GetRawString("relative-path", "path"));
                ParsedCommandArgs.SetIfNotNull(payload, "caption", args.GetText("caption"));
                ParsedCommandArgs.SetIfNotNull(payload, "overwrite", args.GetBool("overwrite"));
                break;

            case "write":
                payload["action"] = "write_text";
                targetTaskId = args.OptionalTaskId(2, context);
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", targetTaskId);
                ParsedCommandArgs.SetIfNotNull(payload, "relativePath", args.GetRawString("relative-path", "path"));
                ParsedCommandArgs.SetIfNotNull(payload, "content", args.GetText("content"));
                ParsedCommandArgs.SetIfNotNull(payload, "caption", args.GetText("caption"));
                ParsedCommandArgs.SetIfNotNull(payload, "markAsPlan", args.GetBool("mark-as-plan", "mark-plan"));
                ParsedCommandArgs.SetIfNotNull(payload, "markAsWalkthrough", args.GetBool("mark-as-walkthrough", "mark-walkthrough"));
                break;

            case "edit":
                payload["action"] = "edit_text";
                targetTaskId = args.OptionalTaskId(2, context);
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", targetTaskId);
                ParsedCommandArgs.SetIfNotNull(payload, "relativePath", args.GetRawString("relative-path", "path"));
                ParsedCommandArgs.SetIfNotNull(payload, "oldText", args.GetText("old-text"));
                ParsedCommandArgs.SetIfNotNull(payload, "newText", args.GetText("new-text"));
                ParsedCommandArgs.SetIfNotNull(payload, "replaceAll", args.GetBool("replace-all"));
                ParsedCommandArgs.SetIfNotNull(payload, "appendText", args.GetText("append-text"));
                ParsedCommandArgs.SetIfNotNull(payload, "caption", args.GetText("caption"));
                break;

            case "read":
                bool readRaw = (args.GetBool("raw", "read-content") ?? false);
                payload["action"] = readRaw ? "read_content" : "read_text";
                targetTaskId = args.OptionalTaskId(2, context);
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", targetTaskId);
                ParsedCommandArgs.SetIfNotNull(payload, "relativePath", args.GetRawString("relative-path", "path"));
                ParsedCommandArgs.SetIfNotNull(payload, "attachmentId", args.GetRawString("attachment-id"));
                ParsedCommandArgs.SetIfNotNull(payload, "startLine", args.GetInt("start-line"));
                ParsedCommandArgs.SetIfNotNull(payload, "endLine", args.GetInt("end-line"));
                break;

            case "delete":
                payload["action"] = "delete";
                string? delRelPath = args.GetRawString("relative-path", "path");
                string? explicitDelId = args.GetRawString("attachment-id");
                string? delId;
                if (!string.IsNullOrWhiteSpace(delRelPath) && string.IsNullOrWhiteSpace(explicitDelId))
                {
                    delId = null;
                    targetTaskId = args.OptionalTaskId(2, context);
                }
                else
                {
                    delId = explicitDelId ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null);
                    targetTaskId = args.OptionalTaskId(explicitDelId is not null ? 2 : 3, context);
                }
                ParsedCommandArgs.SetIfNotNull(payload, "attachmentId", delId);
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", targetTaskId);
                ParsedCommandArgs.SetIfNotNull(payload, "relativePath", delRelPath);
                break;

            case "open-folder":
                payload["action"] = "open_folder";
                targetTaskId = args.OptionalTaskId(2, context);
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", targetTaskId);
                break;

            default:
                throw new CliUsageException($"不支持的 file 子命令：'{sub}'。");
        }

        CliInvokeCallResult res = await client.InvokeToolAsync("board_manage_attachments", payload, ct, taskIdOverride: targetTaskId).ConfigureAwait(false);
        return PrintInvokeResult(res, context);
    }

    private static async Task<int> HandleCollabAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2)
        {
            throw new CliUsageException("用法：agentboard collab <wait|wake> ...");
        }

        string sub = args.Positionals[1].Trim().ToLowerInvariant();
        JsonObject payload = args.CreateArgsBuilder();

        switch (sub)
        {
            case "wait":
            {
                long? callerTaskId = args.OptionalTaskId(2, context, "caller-task-id");
                ParsedCommandArgs.SetIfNotNull(payload, "callerTaskId", callerTaskId);
                ParsedCommandArgs.SetIfNotNull(payload, "targetTaskIds", args.GetLongList("targets", "target-task-ids"));
                ParsedCommandArgs.SetIfNotNull(payload, "mode", args.GetRawString("mode"));
                ParsedCommandArgs.SetIfNotNull(payload, "timeoutSeconds", args.GetInt("timeout", "timeout-seconds"));
                ParsedCommandArgs.SetIfNotNull(payload, "reason", args.GetText("reason"));

                bool block = args.GetBool("block") ?? false;
                CliInvokeCallResult res = await client.InvokeToolAsync("board_wait_tasks", payload, ct, taskIdOverride: callerTaskId).ConfigureAwait(false);
                if (!block || res.ExitCode != CliExitCodes.Success || res.Response?.Ok != true)
                {
                    return PrintInvokeResult(res, context);
                }

                long waitId = callerTaskId ?? res.Response.Meta?.BoundTaskId ?? 0;
                if (res.Response.Data is JsonElement data &&
                    data.ValueKind == JsonValueKind.Object &&
                    data.TryGetProperty("id", out JsonElement idEl) &&
                    idEl.TryGetInt64(out long parsedId) &&
                    parsedId > 0)
                {
                    waitId = parsedId;
                }

                if (waitId <= 0)
                {
                    return PrintInvokeResult(res, context);
                }

                Console.Out.WriteLine($"[AgentBoard] waiting collab taskId={waitId} (re-attach: agentboard wait collab {waitId})");
                Console.Out.Flush();
                return await WaitClient
                    .RunCollaborationWaitAsync(context, waitId, ct, res.Response.Meta?.RepoId)
                    .ConfigureAwait(false);
            }

            case "wake":
            {
                long taskId = args.RequireTaskId(2, context);
                payload["taskId"] = taskId;
                ParsedCommandArgs.SetIfNotNull(payload, "reason", args.GetText("reason"));
                CliInvokeCallResult res = await client.InvokeToolAsync("board_force_wake", payload, ct, taskIdOverride: taskId).ConfigureAwait(false);
                return PrintInvokeResult(res, context);
            }

            default:
                throw new CliUsageException($"不支持的 collab 子命令：'{sub}'（支持 wait | wake）。");
        }
    }

    private static async Task<int> HandleWorkflowAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2)
        {
            throw new CliUsageException("用法：agentboard wf <delegate|delegations|delegate-cancel|start|status|prompt|advance|cancel|splice|retry-step|resolve-approval|steer|bricks|list|get|validate|parse|serialize|save|delete|preview|trace|skills|schema|simulate|analytics|lesson-lifecycle|promote-lesson|retire-lesson> ...");
        }

        string sub = args.Positionals[1].Trim().ToLowerInvariant();
        JsonObject payload = args.CreateArgsBuilder();

        // 只读委派（wfd_*）：delegate / delegations / delegate-cancel
        if (sub == "delegate")
        {
            string? workflowRef = args.GetRawString("workflow", "workflow-id")
                ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null);
            if (string.IsNullOrWhiteSpace(workflowRef))
            {
                throw new CliUsageException("用法：agentboard wf delegate [--repo <r>] --workflow <ref> [--parent-run <wfdId>] [--with k=v] [--budget-tokens N] [--budget-cost D] [--dispatch-mode managed|caller_driven] [--allow-dirty-inplace] [--wait] [--timeout S]");
            }

            string? dispatchMode = args.GetRawString("dispatch-mode");
            if (!string.IsNullOrWhiteSpace(dispatchMode))
            {
                string normMode = dispatchMode.Trim().ToLowerInvariant();
                if (normMode is not ("managed" or "caller_driven"))
                {
                    throw new CliUsageException($"--dispatch-mode 仅支持 managed 或 caller_driven，实际收到：{dispatchMode}");
                }
                dispatchMode = normMode;
            }

            JsonObject? withObj = args.GetKeyValueObject("with", "inputs");
            Dictionary<string, string>? withDict = null;
            if (withObj is not null && withObj.Count > 0)
            {
                withDict = new Dictionary<string, string>(StringComparer.Ordinal);
                foreach (KeyValuePair<string, JsonNode?> kv in withObj)
                {
                    withDict[kv.Key] = kv.Value?.ToString() ?? string.Empty;
                }
            }

            int? timeoutSeconds = args.GetInt("timeout", "timeout-seconds");
            if (timeoutSeconds is <= 0)
            {
                throw new CliUsageException($"--timeout 需要正整数秒数，实际收到：{timeoutSeconds}");
            }

            CliWorkflowDelegateRequest delegateReq = new()
            {
                Workflow = workflowRef.Trim(),
                RepoId = context.RepoId,
                ParentRunId = args.GetRawString("parent-run", "parent-run-id"),
                With = withDict,
                BudgetTokens = args.GetLong("budget-tokens", "max-tokens"),
                BudgetCost = args.GetDecimal("budget-cost", "max-cost-usd"),
                DispatchMode = dispatchMode,
                AllowDirtyInPlace = args.GetBool("allow-dirty-inplace") ?? false,
                AdapterName = args.GetRawString("adapter", "adapter-name"),
                Model = args.GetRawString("model"),
                SessionId = args.GetRawString("session-id"),
                CreatorSessionId = context.SessionId,
                CreatorAdapterName = context.AdapterName,
                TimeoutSeconds = timeoutSeconds
            };

            bool wait = args.GetBool("wait") ?? false;
            CliInvokeCallResult delegateRes = await client
                .StartWorkflowDelegationAsync(delegateReq, ct, context.RepoId)
                .ConfigureAwait(false);
            if (!wait || delegateRes.ExitCode != CliExitCodes.Success || delegateRes.Response?.Ok != true)
            {
                return PrintInvokeResult(delegateRes, context);
            }

            if (delegateRes.Response.Data is JsonElement dData && dData.ValueKind == JsonValueKind.Object)
            {
                bool alreadyTerminal = dData.TryGetProperty("run", out JsonElement runEl)
                    && runEl.ValueKind == JsonValueKind.Object
                    && runEl.TryGetProperty("isTerminal", out JsonElement termEl)
                    && termEl.ValueKind == JsonValueKind.True;
                if (alreadyTerminal)
                {
                    return PrintInvokeResult(delegateRes, context);
                }

                string? runId = dData.TryGetProperty("runId", out JsonElement ridEl) && ridEl.ValueKind == JsonValueKind.String
                    ? ridEl.GetString()
                    : null;
                if (!string.IsNullOrWhiteSpace(runId))
                {
                    int depth = dData.TryGetProperty("delegationDepth", out JsonElement depthEl) && depthEl.TryGetInt32(out int d) ? d : 1;
                    string mode = dData.TryGetProperty("effectiveDispatchMode", out JsonElement modeEl) && modeEl.ValueKind == JsonValueKind.String
                        ? (modeEl.GetString() ?? "managed")
                        : "managed";
                    Console.Out.WriteLine($"[AgentBoard] delegated runId={runId} depth={depth} mode={mode} (re-attach: agentboard wait wf-run {runId})");
                    Console.Out.Flush();
                    return await WaitClient
                        .RunWorkflowRunWaitAsync(context, runId, timeoutSeconds, ct, delegateRes.Response.Meta?.RepoId)
                        .ConfigureAwait(false);
                }
            }

            return PrintInvokeResult(delegateRes, context);
        }

        if (sub == "delegations")
        {
            CliInvokeCallResult listRes = await client.ListWorkflowDelegationsAsync(
                activeOnly: args.GetBool("active", "active-only") ?? false,
                status: args.GetRawString("status"),
                rootRunId: args.GetRawString("root-run", "root-run-id"),
                limit: args.GetInt("limit"),
                offset: args.GetInt("offset"),
                cancellationToken: ct).ConfigureAwait(false);
            return PrintInvokeResult(listRes, context);
        }

        if (sub is "delegate-cancel" or "delegate_cancel")
        {
            string? runId = args.GetRawString("run-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null);
            if (string.IsNullOrWhiteSpace(runId))
            {
                throw new CliUsageException("用法：agentboard wf delegate-cancel <wfdId> [--reason <r|@file>]");
            }

            CliInvokeCallResult cancelRes = await client
                .CancelWorkflowDelegationAsync(runId, args.GetText("reason"), ct)
                .ConfigureAwait(false);
            return PrintInvokeResult(cancelRes, context);
        }

        // 运行期热插桩 -> board_workflow_run(action: "splice")
        if (sub == "splice")
        {
            payload["action"] = "splice";
            string? spliceRunId = args.GetRawString("run-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null);
            ParsedCommandArgs.SetIfNotNull(payload, "runId", spliceRunId);
            ParsedCommandArgs.SetIfNotNull(payload, "ifGraphVersion", args.GetInt("if-graph-version", "graph-version"));
            ParsedCommandArgs.SetIfNotNull(payload, "op", args.GetRawString("op", "operation"));
            ParsedCommandArgs.SetIfNotNull(payload, "anchorStepId", args.GetRawString("anchor-step", "anchor-step-id", "anchor"));
            ParsedCommandArgs.SetIfNotNull(payload, "anchorExit", args.GetRawString("exit", "anchor-exit"));
            ParsedCommandArgs.SetIfNotNull(payload, "anchorBranch", args.GetRawString("branch", "anchor-branch"));
            ParsedCommandArgs.SetIfNotNull(payload, "brickRef", args.GetRawString("brick", "brick-ref"));

            string? draftId = args.GetRawString("draft-id");
            string? draftSha = args.GetRawString("draft-sha256");
            if (!string.IsNullOrWhiteSpace(draftId) || !string.IsNullOrWhiteSpace(draftSha))
            {
                payload["draftRef"] = new JsonObject
                {
                    ["draftId"] = draftId ?? string.Empty,
                    ["sha256"] = draftSha ?? string.Empty
                };
            }

            ParsedCommandArgs.SetIfNotNull(payload, "with", args.GetKeyValueObject("with"));
            ParsedCommandArgs.SetIfNotNull(payload, "exits", args.GetKeyValueObject("exits", "exit-map"));
            ParsedCommandArgs.SetIfNotNull(payload, "reason", args.GetText("reason"));
            if (!string.IsNullOrWhiteSpace(context.IdempotencyKey))
            {
                payload["idempotencyKey"] = context.IdempotencyKey;
            }
            if (context.IfRevision.HasValue)
            {
                payload["ifRevision"] = context.IfRevision.Value;
            }

            return PrintInvokeResult(
                await client.InvokeToolAsync(
                    "board_workflow_run",
                    payload,
                    ct,
                    orchestratorTokenOverride: args.GetRawString("orchestrator-token"),
                    runIdHint: spliceRunId).ConfigureAwait(false),
                context);
        }

        // 协调者重试祖先/当前步骤 -> board_workflow_run(action: "retry_step")
        if (sub is "retry-step" or "retry_step")
        {
            string? retryRunId = args.GetRawString("run-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null);
            if (string.IsNullOrWhiteSpace(retryRunId))
            {
                throw new CliUsageException("用法：agentboard wf retry-step <wftId> [--step <stepId>] [--reason <r|@file>] [--if-revision N]");
            }

            payload["action"] = "retry_step";
            payload["runId"] = retryRunId.Trim();
            ParsedCommandArgs.SetIfNotNull(payload, "stepId", args.GetRawString("step", "step-id"));
            ParsedCommandArgs.SetIfNotNull(payload, "reason", args.GetText("reason", "message", "summary"));
            if (context.IfRevision.HasValue)
            {
                payload["ifRevision"] = context.IfRevision.Value;
            }

            return PrintInvokeResult(
                await client.InvokeToolAsync(
                    "board_workflow_run",
                    payload,
                    ct,
                    orchestratorTokenOverride: args.GetRawString("orchestrator-token"),
                    runIdHint: retryRunId).ConfigureAwait(false),
                context);
        }

        // 协调者审批放行/驳回 -> board_workflow_run(action: "resolve_approval")
        if (sub is "resolve-approval" or "resolve_approval")
        {
            string? approvalRunId = args.GetRawString("run-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null);
            bool? approved = args.GetBool("approved");
            if (string.IsNullOrWhiteSpace(approvalRunId) || !approved.HasValue)
            {
                throw new CliUsageException("用法：agentboard wf resolve-approval <wftId> --approved true|false --note <n|@file> [--approved-scopes s1,s2] [--if-revision N]");
            }

            payload["action"] = "resolve_approval";
            payload["runId"] = approvalRunId.Trim();
            payload["approved"] = approved.Value;
            ParsedCommandArgs.SetIfNotNull(payload, "note", args.GetText("note", "reason", "message", "summary"));
            ParsedCommandArgs.SetIfNotNull(payload, "approvedScopes", args.GetStringList("approved-scopes", "scopes"));
            if (context.IfRevision.HasValue)
            {
                payload["ifRevision"] = context.IfRevision.Value;
            }

            return PrintInvokeResult(
                await client.InvokeToolAsync(
                    "board_workflow_run",
                    payload,
                    ct,
                    orchestratorTokenOverride: args.GetRawString("orchestrator-token"),
                    runIdHint: approvalRunId).ConfigureAwait(false),
                context);
        }

        // 只读委派运行热插话 -> board_workflow_run(action: "steer")
        if (sub == "steer")
        {
            string? steerRunId = args.GetRawString("run-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null);
            string? steerMsg = args.GetText("message", "summary", "content");
            if (string.IsNullOrWhiteSpace(steerRunId) || string.IsNullOrWhiteSpace(steerMsg))
            {
                throw new CliUsageException("用法：agentboard wf steer <wfdId> -m <msg|@file> [--live]");
            }

            payload["action"] = "steer";
            payload["runId"] = steerRunId.Trim();
            payload["summary"] = steerMsg;
            ParsedCommandArgs.SetIfNotNull(payload, "live", args.GetBool("live"));

            return PrintInvokeResult(
                await client.InvokeToolAsync(
                    "board_workflow_run",
                    payload,
                    ct,
                    orchestratorTokenOverride: args.GetRawString("orchestrator-token"),
                    runIdHint: steerRunId).ConfigureAwait(false),
                context);
        }

        // Brick 目录投影 -> board_manage_workflows(action: "list_bricks")
        if (sub == "bricks")
        {
            payload["action"] = "list_bricks";
            ParsedCommandArgs.SetIfNotNull(payload, "layer", args.GetRawString("layer"));
            ParsedCommandArgs.SetIfNotNull(payload, "tag", args.GetRawString("tag"));
            ParsedCommandArgs.SetIfNotNull(payload, "phase", args.GetRawString("phase"));
            ParsedCommandArgs.SetIfNotNull(payload, "capability", args.GetRawString("capability"));
            ParsedCommandArgs.SetIfNotNull(payload, "carrier", args.GetRawString("carrier"));
            ParsedCommandArgs.SetIfNotNull(payload, "includeShadowed", args.GetBool("include-shadowed"));
            ParsedCommandArgs.SetIfNotNull(payload, "includeDisabled", args.GetBool("include-disabled"));
            return PrintInvokeResult(await client.InvokeToolAsync("board_manage_workflows", payload, ct).ConfigureAwait(false), context);
        }

        // Dynamic Recipe / Batch 预检校验 -> board_manage_workflows(action: "validate_recipe")
        if (sub is "validate-recipe" or "validate_recipe")
        {
            payload["action"] = "validate_recipe";
            string? recipeFile = args.GetRawString("recipe-file");
            string? batchFile = args.GetRawString("batch-file");
            if (!string.IsNullOrWhiteSpace(batchFile))
            {
                string batchText = ReadTextFileForCli(batchFile, "--batch-file");
                JsonNode? parsedBatch = JsonNode.Parse(batchText);
                if (parsedBatch is null)
                {
                    throw new CliUsageException($"--batch-file '{batchFile}' 解析为空 JSON。");
                }

                payload["batch"] = parsedBatch;
            }
            else if (!string.IsNullOrWhiteSpace(recipeFile))
            {
                string recipeText = ReadTextFileForCli(recipeFile, "--recipe-file");
                payload["recipeJson"] = recipeText;
            }
            else if (args.GetJsonNode("recipe") is JsonNode recipeNode)
            {
                payload["recipe"] = recipeNode;
            }
            else if (args.GetJsonNode("batch") is JsonNode batchNode)
            {
                payload["batch"] = batchNode;
            }
            else if (args.Positionals.Count > 2)
            {
                string posPath = args.Positionals[2].Trim();
                string content = ReadTextFileForCli(posPath, "recipe/batch 文件");
                JsonNode? parsed = JsonNode.Parse(content);
                if (parsed is JsonObject obj && (obj.ContainsKey("tasks") || obj.ContainsKey("Tasks")))
                {
                    payload["batch"] = obj;
                }
                else
                {
                    payload["recipeJson"] = content;
                }
            }
            else
            {
                throw new CliUsageException("用法：agentboard wf validate-recipe (--recipe-file <recipe.json> | --batch-file <batch.json>) [--allowed-scopes a,b] [--tag-ids 1,2] [--verify-preset default] [--allow-unapproved-drafts] [--inline-draft id=brick.yaml]");
            }

            ParsedCommandArgs.SetIfNotNull(payload, "allowedScopes", args.GetStringList("allowed-scopes"));
            ParsedCommandArgs.SetIfNotNull(payload, "tagIds", args.GetLongList("tag-ids"));
            ParsedCommandArgs.SetIfNotNull(payload, "verifyPreset", args.GetRawString("verify-preset"));
            ParsedCommandArgs.SetIfNotNull(payload, "allowUnapprovedDrafts", args.GetBool("allow-unapproved-drafts"));

            List<string>? inlineDraftSpecs = args.GetStringList(splitCommas: false, "inline-draft", "inline-drafts");
            if (inlineDraftSpecs is { Count: > 0 })
            {
                JsonObject inlineMap = new();
                foreach (string spec in inlineDraftSpecs)
                {
                    int eq = spec.IndexOf('=');
                    if (eq <= 0 || eq >= spec.Length - 1)
                    {
                        throw new CliUsageException($"--inline-draft 参数格式无效：'{spec}'，应为 <draftId>=<yamlFilePath>。");
                    }

                    string draftId = spec[..eq].Trim();
                    string yamlPath = spec[(eq + 1)..].Trim();
                    inlineMap[draftId] = ReadTextFileForCli(yamlPath, $"--inline-draft({draftId})");
                }

                payload["inlineDrafts"] = inlineMap;
            }

            return PrintInvokeResult(await client.InvokeToolAsync("board_manage_workflows", payload, ct).ConfigureAwait(false), context);
        }

        // 运行态 5 动作 -> board_workflow_run
        if (sub is "start" or "status" or "prompt" or "current-prompt" or "advance" or "cancel")
        {
            payload["action"] = sub switch
            {
                "prompt" or "current-prompt" => "current_prompt",
                _ => sub
            };

            if (sub == "start")
            {
                ParsedCommandArgs.SetIfNotNull(payload, "workflowId", args.GetRawString("workflow-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
            }
            else
            {
                ParsedCommandArgs.SetIfNotNull(payload, "runId", args.GetRawString("run-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
            }

            ParsedCommandArgs.SetIfNotNull(payload, "carrier", args.GetRawString("carrier"));
            ParsedCommandArgs.SetIfNotNull(payload, "inputs", args.GetJsonNode("inputs"));
            ParsedCommandArgs.SetIfNotNull(payload, "stepToken", args.GetRawString("step-token", "token"));
            ParsedCommandArgs.SetIfNotNull(payload, "stepId", args.GetRawString("step-id"));
            ParsedCommandArgs.SetIfNotNull(payload, "branchName", args.GetRawString("branch", "branch-name"));
            ParsedCommandArgs.SetIfNotNull(payload, "verdict", args.GetRawString("verdict"));
            ParsedCommandArgs.SetIfNotNull(payload, "summary", args.GetText("summary", "message"));
            ParsedCommandArgs.SetIfNotNull(payload, "output", args.GetText("output"));
            ParsedCommandArgs.SetIfNotNull(payload, "artifactPath", args.GetRawString("artifact-path", "artifact"));
            ParsedCommandArgs.SetIfNotNull(payload, "artifacts", args.GetJsonNode("artifacts"));
            ParsedCommandArgs.SetIfNotNull(payload, "fields", args.GetJsonNode("fields"));
            ParsedCommandArgs.SetIfNotNull(payload, "succeeded", args.GetBool("succeeded"));
            ParsedCommandArgs.SetIfNotNull(payload, "error", args.GetText("error"));
            ParsedCommandArgs.SetIfNotNull(payload, "reason", args.GetText("reason"));
            ParsedCommandArgs.SetIfNotNull(payload, "sessionId", args.GetRawString("session-id"));
            ParsedCommandArgs.SetIfNotNull(payload, "adapterName", args.GetRawString("adapter", "adapter-name"));
            ParsedCommandArgs.SetIfNotNull(payload, "model", args.GetRawString("model"));
            ParsedCommandArgs.SetIfNotNull(payload, "activeOnly", args.GetBool("active-only", "active"));
            ParsedCommandArgs.SetIfNotNull(payload, "limit", args.GetInt("limit"));
            ParsedCommandArgs.SetIfNotNull(payload, "faultKind", args.GetRawString("fault-kind"));

            return PrintInvokeResult(await client.InvokeToolAsync("board_workflow_run", payload, ct).ConfigureAwait(false), context);
        }

        // 模板与治理态 16 动作 -> board_manage_workflows
        string manageAction = sub switch
        {
            "list" => "list",
            "get" => "get",
            "validate" => "validate",
            "parse" => "parse",
            "serialize" => "serialize",
            "save" => "save",
            "delete" => "delete",
            "preview" or "preview-graph" => "preview_graph",
            "trace" or "export-trace" => "export_trace",
            "skills" or "list-skills" => "list_skills",
            "schema" or "describe-schema" => "describe_schema",
            "simulate" => "simulate",
            "analytics" => "analytics",
            "lesson-lifecycle" or "lesson_lifecycle" => "lesson_lifecycle",
            "promote-lesson" or "mark-promoted" or "mark_promoted" => "mark_promoted",
            "retire-lesson" or "retire" => "retire",
            _ => throw new CliUsageException($"不支持的 wf 子命令：'{sub}'。")
        };

        payload["action"] = manageAction;
        string? wfRunId = null;
        if (manageAction == "export_trace")
        {
            wfRunId = args.GetRawString("run-id", "run") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null);
            ParsedCommandArgs.SetIfNotNull(payload, "runId", wfRunId);
        }
        else if (manageAction == "analytics")
        {
            wfRunId = args.GetRawString("run", "run-id");
            string? wfId = args.GetRawString("workflow-id");
            if (string.IsNullOrWhiteSpace(wfRunId) && string.IsNullOrWhiteSpace(wfId) && args.Positionals.Count > 2)
            {
                string pos2 = args.Positionals[2].Trim();
                if (pos2.StartsWith("wft_", StringComparison.Ordinal)
                    || pos2.StartsWith("wfl_", StringComparison.Ordinal)
                    || pos2.StartsWith("wfd_", StringComparison.Ordinal))
                {
                    wfRunId = pos2;
                }
                else
                {
                    wfId = pos2;
                }
            }

            ParsedCommandArgs.SetIfNotNull(payload, "runId", wfRunId);
            ParsedCommandArgs.SetIfNotNull(payload, "workflowId", wfId);
        }
        else if (manageAction == "lesson_lifecycle")
        {
            ParsedCommandArgs.SetIfNotNull(payload, "persist", args.GetBool("persist"));
            ParsedCommandArgs.SetIfNotNull(payload, "minDistinctTasks", args.GetInt("min-distinct-tasks"));
            ParsedCommandArgs.SetIfNotNull(payload, "minInjections", args.GetInt("min-injections"));
            ParsedCommandArgs.SetIfNotNull(payload, "staleUnusedDays", args.GetInt("stale-unused-days"));
        }
        else if (manageAction is "mark_promoted" or "retire")
        {
            long? lessonId = args.GetLong("lesson-id", "id") ?? args.TryParsePositionalLong(2);
            if (!lessonId.HasValue || lessonId.Value <= 0)
            {
                throw new CliUsageException($"wf {sub} 缺少必填的教训 ID（可传位置参数或 --lesson-id <id>）。");
            }

            payload["lessonId"] = lessonId.Value;
            if (manageAction == "mark_promoted")
            {
                string? targetRef = args.GetRawString("promoted-target-ref", "promoted-ref", "target-ref", "target")
                    ?? (args.Positionals.Count > 3 ? args.Positionals[3] : null);
                ParsedCommandArgs.SetIfNotNull(payload, "promotedTargetRef", targetRef);
            }
        }
        else if (manageAction is "get" or "delete" or "simulate" or "validate" or "preview_graph" or "save")
        {
            ParsedCommandArgs.SetIfNotNull(payload, "workflowId", args.GetRawString("workflow-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
        }

        string? wfScope = args.GetRawString("scope");
        long? explicitWfTaskId = args.GetLong("task-id") ?? args.Global.TaskId;
        // 仅在 task_worktree 写操作或未提供 runId 的 export_trace 时回退环境变量 AGENTBOARD_TASK_ID，
        // 避免工单会话内执行 wf trace wfl_xxx / wf trace wft_subtask / wf list --layer global 被错误注入当前 taskId。
        long? wfTaskId = explicitWfTaskId ??
            (((manageAction is "save" or "delete") && string.Equals(wfScope, "task_worktree", StringComparison.OrdinalIgnoreCase)) ||
             (manageAction == "export_trace" && string.IsNullOrWhiteSpace(wfRunId))
                ? context.TaskId
                : null);

        ParsedCommandArgs.SetIfNotNull(payload, "yamlContent", args.GetText("yaml", "yaml-content"));
        ParsedCommandArgs.SetIfNotNull(payload, "definition", args.GetJsonNode("definition"));
        ParsedCommandArgs.SetIfNotNull(payload, "expectedSourceSha256", args.GetRawString("expected-sha256", "expected-source-sha256"));
        ParsedCommandArgs.SetIfNotNull(payload, "layer", args.GetRawString("layer"));
        ParsedCommandArgs.SetIfNotNull(payload, "kind", args.GetRawString("kind"));
        ParsedCommandArgs.SetIfNotNull(payload, "scope", wfScope);
        ParsedCommandArgs.SetIfNotNull(payload, "taskId", wfTaskId);
        ParsedCommandArgs.SetIfNotNull(payload, "tag", args.GetRawString("tag"));
        ParsedCommandArgs.SetIfNotNull(payload, "budgetBytes", args.GetInt("budget-bytes"));
        ParsedCommandArgs.SetIfNotNull(payload, "includeShadowed", args.GetBool("include-shadowed"));
        ParsedCommandArgs.SetIfNotNull(payload, "carrier", args.GetRawString("carrier"));
        ParsedCommandArgs.SetIfNotNull(payload, "inputs", args.GetJsonNode("inputs"));
        ParsedCommandArgs.SetIfNotNull(payload, "scriptedOutcomes", args.GetJsonNode("scripted-outcomes"));
        ParsedCommandArgs.SetIfNotNull(payload, "limit", args.GetInt("limit"));
        ParsedCommandArgs.SetIfNotNull(payload, "includeRounds", args.GetBool("include-rounds"));
        ParsedCommandArgs.SetIfNotNull(payload, "includeLessonLifecycle", args.GetBool("include-lesson-lifecycle"));

        return PrintInvokeResult(await client.InvokeToolAsync("board_manage_workflows", payload, ct).ConfigureAwait(false), context);
    }

    private static async Task<int> HandleBrickAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2)
        {
            throw new CliUsageException("用法：agentboard brick <list|get|draft|drafts|draft-get> ...");
        }

        string sub = args.Positionals[1].Trim().ToLowerInvariant();
        JsonObject payload = args.CreateArgsBuilder();

        switch (sub)
        {
            case "list":
                payload["action"] = "list_bricks";
                ParsedCommandArgs.SetIfNotNull(payload, "layer", args.GetRawString("layer"));
                ParsedCommandArgs.SetIfNotNull(payload, "tag", args.GetRawString("tag"));
                ParsedCommandArgs.SetIfNotNull(payload, "phase", args.GetRawString("phase"));
                ParsedCommandArgs.SetIfNotNull(payload, "capability", args.GetRawString("capability"));
                ParsedCommandArgs.SetIfNotNull(payload, "carrier", args.GetRawString("carrier"));
                ParsedCommandArgs.SetIfNotNull(payload, "includeShadowed", args.GetBool("include-shadowed"));
                ParsedCommandArgs.SetIfNotNull(payload, "includeDisabled", args.GetBool("include-disabled"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_manage_workflows", payload, ct).ConfigureAwait(false), context);

            case "get":
                payload["action"] = "get_brick";
                ParsedCommandArgs.SetIfNotNull(payload, "brickRef", args.GetRawString("brick", "brick-ref", "workflow-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
                return PrintInvokeResult(await client.InvokeToolAsync("board_manage_workflows", payload, ct).ConfigureAwait(false), context);

            case "draft":
                payload["action"] = "submit_draft";
                ParsedCommandArgs.SetIfNotNull(payload, "bareId", args.GetRawString("bare-id", "id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
                ParsedCommandArgs.SetIfNotNull(payload, "assetKind", args.GetRawString("kind", "asset-kind"));
                ParsedCommandArgs.SetIfNotNull(payload, "contentText", args.GetText("yaml", "content", "content-text"));
                ParsedCommandArgs.SetIfNotNull(payload, "sourceTaskId", args.GetLong("task-id") ?? args.Global.TaskId);
                ParsedCommandArgs.SetIfNotNull(payload, "sourceRunId", args.GetRawString("run-id", "source-run-id"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_manage_workflows", payload, ct).ConfigureAwait(false), context);

            case "drafts":
                payload["action"] = "list_drafts";
                ParsedCommandArgs.SetIfNotNull(payload, "assetKind", args.GetRawString("kind", "asset-kind"));
                ParsedCommandArgs.SetIfNotNull(payload, "approvalStatus", args.GetRawString("status", "approval-status"));
                ParsedCommandArgs.SetIfNotNull(payload, "sourceTaskId", args.GetLong("task-id") ?? args.Global.TaskId);
                ParsedCommandArgs.SetIfNotNull(payload, "sourceRunId", args.GetRawString("run-id", "source-run-id"));
                ParsedCommandArgs.SetIfNotNull(payload, "limit", args.GetInt("limit"));
                ParsedCommandArgs.SetIfNotNull(payload, "offset", args.GetInt("offset"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_manage_workflows", payload, ct).ConfigureAwait(false), context);

            case "draft-get":
                payload["action"] = "get_draft";
                ParsedCommandArgs.SetIfNotNull(payload, "draftId", args.GetRawString("draft-id", "id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
                return PrintInvokeResult(await client.InvokeToolAsync("board_manage_workflows", payload, ct).ConfigureAwait(false), context);

            default:
                throw new CliUsageException($"不支持的 brick 子命令：'{sub}'（支持 list | get | draft | drafts | draft-get）。");
        }
    }

    private static async Task<int> HandleCheckpointAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2)
        {
            throw new CliUsageException("用法：agentboard checkpoint <save|list|diff|rollback> [taskId] [--id <cpId>] [--from <cpId>] [--label <text>] [--force] [--expected-fingerprint <hash>] [--task-id <id>] [--max-bytes <N>]");
        }

        string sub = args.Positionals[1].Trim().ToLowerInvariant();
        if (sub is not ("save" or "list" or "diff" or "rollback"))
        {
            throw new CliUsageException($"不支持的 checkpoint 子命令：'{sub}'（支持 save / list / diff / rollback）。");
        }

        JsonObject payload = args.CreateArgsBuilder();
        payload["action"] = sub;

        long? positionalTaskId = null;
        string? label = args.GetText("label");
        string? checkpointId = args.GetRawString("id", "checkpoint-id");
        string? fromCheckpointId = args.GetRawString("from", "from-checkpoint-id", "from-id");
        int? maxBytes = args.GetInt("max-bytes");

        switch (sub)
        {
            case "save":
            {
                positionalTaskId = args.TryParsePositionalLong(2);
                if (!positionalTaskId.HasValue && string.IsNullOrWhiteSpace(label) && args.Positionals.Count > 2)
                {
                    label = args.ResolveAtFileOrLiteral(args.Positionals[2], "label");
                }

                ParsedCommandArgs.SetIfNotNull(payload, "label", label);
                break;
            }

            case "list":
            {
                positionalTaskId = args.TryParsePositionalLong(2);
                break;
            }

            case "diff":
            {
                if (args.Positionals.Count > 2)
                {
                    long? pos2Task = args.TryParsePositionalLong(2);
                    if (pos2Task.HasValue && !args.Global.TaskId.HasValue)
                    {
                        positionalTaskId = pos2Task;
                        if (string.IsNullOrWhiteSpace(fromCheckpointId) && args.Positionals.Count > 3)
                        {
                            fromCheckpointId = args.Positionals[3];
                        }
                    }
                    else if (string.IsNullOrWhiteSpace(fromCheckpointId))
                    {
                        fromCheckpointId = args.Positionals[2];
                    }
                }

                ParsedCommandArgs.SetIfNotNull(payload, "fromCheckpointId", fromCheckpointId ?? checkpointId);
                ParsedCommandArgs.SetIfNotNull(payload, "maxBytes", maxBytes);
                break;
            }

            case "rollback":
            {
                if (args.Positionals.Count > 3)
                {
                    positionalTaskId = args.TryParsePositionalLong(2);
                    if (string.IsNullOrWhiteSpace(checkpointId))
                    {
                        checkpointId = args.Positionals[3];
                    }
                }
                else if (args.Positionals.Count > 2)
                {
                    long? pos2Task = args.TryParsePositionalLong(2);
                    if (!string.IsNullOrWhiteSpace(checkpointId) && pos2Task.HasValue)
                    {
                        positionalTaskId = pos2Task;
                    }
                    else if (string.IsNullOrWhiteSpace(checkpointId))
                    {
                        checkpointId = args.Positionals[2];
                    }
                }

                if (string.IsNullOrWhiteSpace(checkpointId))
                {
                    throw new CliUsageException("checkpoint rollback 缺少检查点 ID（可传位置参数或 --id <checkpointId>）。");
                }

                bool? force = args.GetBool("force");
                string? expectedFingerprint = args.GetRawString("expected-fingerprint", "expected-workspace-fingerprint");
                ParsedCommandArgs.SetIfNotNull(payload, "checkpointId", checkpointId);
                ParsedCommandArgs.SetIfNotNull(payload, "force", force);
                ParsedCommandArgs.SetIfNotNull(payload, "expectedWorkspaceFingerprint", expectedFingerprint);
                break;
            }
        }

        long? resolvedTaskId = args.GetLong("task-id", "task")
            ?? args.Global.TaskId
            ?? positionalTaskId
            ?? context.TaskId;
        ParsedCommandArgs.SetIfNotNull(payload, "taskId", resolvedTaskId);

        return PrintInvokeResult(
            await client.InvokeToolAsync("board_manage_checkpoints", payload, ct, taskIdOverride: resolvedTaskId).ConfigureAwait(false),
            context);
    }

    private static async Task<int> HandleTaskAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2)
        {
            throw new CliUsageException("用法：agentboard task <list|get|progress|create|create-batch|update|publish|cancel|archive|commits|retry|submit|complete|block> ...");
        }

        string sub = args.Positionals[1].Trim().ToLowerInvariant();
        switch (sub)
        {
            case "submit":
                return await HandleSubmitAsync(client, context, args, taskPositionalIndex: 2, ct).ConfigureAwait(false);
            case "complete":
                return await HandleCompleteAsync(client, context, args, taskPositionalIndex: 2, ct).ConfigureAwait(false);
            case "block":
                return await HandleBlockAsync(client, context, args, taskPositionalIndex: 2, ct).ConfigureAwait(false);
        }

        JsonObject payload = args.CreateArgsBuilder();
        switch (sub)
        {
            case "list":
                ParsedCommandArgs.SetIfNotNull(payload, "status", args.GetRawString("status"));
                ParsedCommandArgs.SetIfNotNull(payload, "activeOnly", args.GetBool("active", "active-only"));
                ParsedCommandArgs.SetIfNotNull(payload, "fromUtc", args.GetRawString("from-utc"));
                ParsedCommandArgs.SetIfNotNull(payload, "toUtc", args.GetRawString("to-utc"));
                ParsedCommandArgs.SetIfNotNull(payload, "filterTerminalOnly", args.GetBool("terminal-only", "filter-terminal-only"));
                ParsedCommandArgs.SetIfNotNull(payload, "search", args.GetRawString("search"));
                ParsedCommandArgs.SetIfNotNull(payload, "tagIds", args.GetLongList("tag-ids", "tags"));
                ParsedCommandArgs.SetIfNotNull(payload, "includeChildTags", args.GetBool("include-child-tags"));
                ParsedCommandArgs.SetIfNotNull(payload, "parentTaskId", args.GetLong("parent-task-id", "parent"));
                ParsedCommandArgs.SetIfNotNull(payload, "includeArchived", args.GetBool("include-archived"));
                ParsedCommandArgs.SetIfNotNull(payload, "archivedOnly", args.GetBool("archived-only"));
                ParsedCommandArgs.SetIfNotNull(payload, "limit", args.GetInt("limit"));
                ParsedCommandArgs.SetIfNotNull(payload, "offset", args.GetInt("offset"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_list_tasks", payload, ct).ConfigureAwait(false), context);

            case "get":
            {
                long? taskId = args.OptionalTaskId(2, context);
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", taskId);
                ParsedCommandArgs.SetIfNotNull(payload, "includeFull", args.GetBool("full", "include-full"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_get_task", payload, ct, taskIdOverride: taskId).ConfigureAwait(false), context);
            }

            case "progress":
            {
                long? taskId = args.OptionalTaskId(2, context);
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", taskId);
                ParsedCommandArgs.SetIfNotNull(payload, "budgetBytes", args.GetInt("budget-bytes"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_get_progress", payload, ct, taskIdOverride: taskId).ConfigureAwait(false), context);
            }

            case "create":
                ParsedCommandArgs.SetIfNotNull(payload, "title", args.GetText("title"));
                ParsedCommandArgs.SetIfNotNull(payload, "description", args.GetText("description"));
                ParsedCommandArgs.SetIfNotNull(payload, "parentTaskId", args.GetLong("parent-task-id", "parent"));
                ParsedCommandArgs.SetIfNotNull(payload, "priority", args.GetInt("priority"));
                ParsedCommandArgs.SetIfNotNull(payload, "executionMode", args.GetRawString("execution-mode", "mode"));
                ParsedCommandArgs.SetIfNotNull(payload, "workflowId", args.GetRawString("workflow-id"));
                ParsedCommandArgs.SetIfNotNull(payload, "workflowInputs", args.GetJsonNode("workflow-inputs"));
                ParsedCommandArgs.SetIfNotNull(payload, "workflowRecipe", args.GetJsonNode("recipe", "workflow-recipe"));
                ParsedCommandArgs.SetIfNotNull(payload, "autoMerge", args.GetBool("auto-merge"));
                ParsedCommandArgs.SetIfNotNull(payload, "requireWalkthrough", args.GetBool("require-walkthrough"));
                ParsedCommandArgs.SetIfNotNull(payload, "dependencyIds", args.GetLongList("dependency-ids", "deps"));
                ParsedCommandArgs.SetIfNotNull(payload, "tagIds", args.GetLongList("tag-ids", "tags"));
                ParsedCommandArgs.SetIfNotNull(payload, "attachmentIds", args.GetStringList("attachment-ids"));
                ParsedCommandArgs.SetIfNotNull(payload, "attachmentPaths", args.GetStringList("attachment-paths"));
                ParsedCommandArgs.SetIfNotNull(payload, "contextRefs", args.GetStringList("context-refs"));
                ParsedCommandArgs.SetIfNotNull(payload, "excludedScopes", args.GetStringList("excluded-scopes"));
                ParsedCommandArgs.SetIfNotNull(payload, "allowedScopes", args.GetStringList("allowed-scopes"));
                ParsedCommandArgs.SetIfNotNull(payload, "sharedContextContent", args.GetText("shared-context", "shared-context-content"));
                ParsedCommandArgs.SetIfNotNull(payload, "publishImmediately", args.GetBool("publish", "publish-immediately"));
                ParsedCommandArgs.SetIfNotNull(payload, "adapterName", args.GetRawString("adapter", "adapter-name"));
                ParsedCommandArgs.SetIfNotNull(payload, "model", args.GetRawString("model"));
                ParsedCommandArgs.SetIfNotNull(payload, "verifyPreset", args.GetRawString("verify-preset", "preset"));
                ParsedCommandArgs.SetIfNotNull(payload, "reviewTimeoutSeconds", args.GetInt("review-timeout-seconds", "review-timeout"));
                ParsedCommandArgs.SetIfNotNull(payload, "baseBranchOverride", args.GetRawString("base-branch", "base-branch-override"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_create_task", payload, ct).ConfigureAwait(false), context);

            case "create-batch":
                ParsedCommandArgs.SetIfNotNull(payload, "tasks", args.GetJsonNode("tasks"));
                ParsedCommandArgs.SetIfNotNull(payload, "parentTaskId", args.GetLong("parent-task-id", "parent"));
                ResolveBatchTaskRecipeFiles(payload);
                return PrintInvokeResult(await client.InvokeToolAsync("board_create_task_batch", payload, ct).ConfigureAwait(false), context);

            case "update":
            {
                long? taskId = args.OptionalTaskId(2, context);
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", taskId);
                ParsedCommandArgs.SetIfNotNull(payload, "taskIds", args.GetLongList("task-ids"));
                ParsedCommandArgs.SetIfNotNull(payload, "title", args.GetText("title"));
                ParsedCommandArgs.SetIfNotNull(payload, "description", args.GetText("description"));
                ParsedCommandArgs.SetIfNotNull(payload, "parentTaskId", args.GetLong("parent-task-id", "parent"));
                ParsedCommandArgs.SetIfNotNull(payload, "clearParentTaskId", args.GetBool("clear-parent-task-id"));
                ParsedCommandArgs.SetIfNotNull(payload, "priority", args.GetInt("priority"));
                ParsedCommandArgs.SetIfNotNull(payload, "executionMode", args.GetRawString("execution-mode", "mode"));
                ParsedCommandArgs.SetIfNotNull(payload, "workflowId", args.GetRawString("workflow-id"));
                ParsedCommandArgs.SetIfNotNull(payload, "clearWorkflowId", args.GetBool("clear-workflow-id"));
                ParsedCommandArgs.SetIfNotNull(payload, "workflowInputs", args.GetJsonNode("workflow-inputs"));
                ParsedCommandArgs.SetIfNotNull(payload, "clearWorkflowInputs", args.GetBool("clear-workflow-inputs"));
                ParsedCommandArgs.SetIfNotNull(payload, "workflowRecipe", args.GetJsonNode("recipe", "workflow-recipe"));
                ParsedCommandArgs.SetIfNotNull(payload, "clearWorkflowRecipe", args.GetBool("clear-workflow-recipe"));
                ParsedCommandArgs.SetIfNotNull(payload, "autoMerge", args.GetBool("auto-merge"));
                ParsedCommandArgs.SetIfNotNull(payload, "requireWalkthrough", args.GetBool("require-walkthrough"));
                ParsedCommandArgs.SetIfNotNull(payload, "walkthroughDocPath", args.GetRawString("walkthrough-doc-path", "walkthrough-path"));
                ParsedCommandArgs.SetIfNotNull(payload, "clearWalkthroughDocPath", args.GetBool("clear-walkthrough-doc-path"));
                ParsedCommandArgs.SetIfNotNull(payload, "planDocPath", args.GetRawString("plan-doc-path"));
                ParsedCommandArgs.SetIfNotNull(payload, "adapterName", args.GetRawString("adapter", "adapter-name"));
                ParsedCommandArgs.SetIfNotNull(payload, "model", args.GetRawString("model"));
                ParsedCommandArgs.SetIfNotNull(payload, "useDefaultModel", args.GetBool("use-default-model"));
                ParsedCommandArgs.SetIfNotNull(payload, "verifyPreset", args.GetRawString("verify-preset", "preset"));
                ParsedCommandArgs.SetIfNotNull(payload, "reviewTimeoutSeconds", args.GetInt("review-timeout-seconds", "review-timeout"));
                ParsedCommandArgs.SetIfNotNull(payload, "clearReviewTimeoutSeconds", args.GetBool("clear-review-timeout-seconds", "clear-review-timeout"));
                ParsedCommandArgs.SetIfNotNull(payload, "baseBranchOverride", args.GetRawString("base-branch", "base-branch-override"));
                ParsedCommandArgs.SetIfNotNull(payload, "clearBaseBranchOverride", args.GetBool("clear-base-branch-override"));
                ParsedCommandArgs.SetIfNotNull(payload, "dependencyIds", args.GetLongList("dependency-ids"));
                ParsedCommandArgs.SetIfNotNull(payload, "addDependencyIds", args.GetLongList("add-dependency-ids"));
                ParsedCommandArgs.SetIfNotNull(payload, "removeDependencyIds", args.GetLongList("remove-dependency-ids"));
                ParsedCommandArgs.SetIfNotNull(payload, "tagIds", args.GetLongList("tag-ids"));
                ParsedCommandArgs.SetIfNotNull(payload, "addTagIds", args.GetLongList("add-tag-ids"));
                ParsedCommandArgs.SetIfNotNull(payload, "removeTagIds", args.GetLongList("remove-tag-ids"));
                ParsedCommandArgs.SetIfNotNull(payload, "attachmentIds", args.GetStringList("attachment-ids"));
                ParsedCommandArgs.SetIfNotNull(payload, "addAttachmentPaths", args.GetStringList("add-attachment-paths"));
                ParsedCommandArgs.SetIfNotNull(payload, "removeAttachmentIds", args.GetStringList("remove-attachment-ids"));
                ParsedCommandArgs.SetIfNotNull(payload, "contextRefs", args.GetStringList("context-refs"));
                ParsedCommandArgs.SetIfNotNull(payload, "excludedScopes", args.GetStringList("excluded-scopes"));
                ParsedCommandArgs.SetIfNotNull(payload, "allowedScopes", args.GetStringList("allowed-scopes"));
                ParsedCommandArgs.SetIfNotNull(payload, "sharedContextContent", args.GetText("shared-context", "shared-context-content"));
                ParsedCommandArgs.SetIfNotNull(payload, "publishDrafts", args.GetBool("publish-drafts"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_update_task", payload, ct, taskIdOverride: taskId).ConfigureAwait(false), context);
            }

            case "publish":
            {
                long taskId = args.RequireTaskId(2, context);
                payload["taskId"] = taskId;
                return PrintInvokeResult(await client.InvokeToolAsync("board_publish_task", payload, ct, taskIdOverride: taskId).ConfigureAwait(false), context);
            }

            case "cancel":
            {
                long taskId = args.RequireTaskId(2, context);
                payload["taskId"] = taskId;
                ParsedCommandArgs.SetIfNotNull(payload, "cascadePolicy", args.GetRawString("cascade", "cascade-policy"));
                ParsedCommandArgs.SetIfNotNull(payload, "cleanupWorktree", args.GetBool("cleanup-worktree"));
                ParsedCommandArgs.SetIfNotNull(payload, "reason", args.GetText("reason"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_cancel_task", payload, ct, taskIdOverride: taskId).ConfigureAwait(false), context);
            }

            case "archive":
            {
                long? taskId = args.OptionalTaskId(2, context);
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", taskId);
                ParsedCommandArgs.SetIfNotNull(payload, "taskIds", args.GetLongList("task-ids"));
                bool? archived = args.GetBool("archived");
                if (args.GetBool("unarchive") == true)
                {
                    archived = false;
                }

                ParsedCommandArgs.SetIfNotNull(payload, "archived", archived);
                ParsedCommandArgs.SetIfNotNull(payload, "includeSubtasks", args.GetBool("include-subtasks"));
                ParsedCommandArgs.SetIfNotNull(payload, "syncInBackground", args.GetBool("sync-in-background"));
                ParsedCommandArgs.SetIfNotNull(payload, "waitForSessionSync", args.GetBool("wait-for-session-sync"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_archive_task", payload, ct, taskIdOverride: taskId).ConfigureAwait(false), context);
            }

            case "commits":
            {
                long taskId = args.RequireTaskId(2, context);
                payload["taskId"] = taskId;
                ParsedCommandArgs.SetIfNotNull(payload, "maxCommits", args.GetInt("max-commits"));
                ParsedCommandArgs.SetIfNotNull(payload, "includeDiffStat", args.GetBool("diff-stat", "include-diff-stat"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_inspect_task_commits", payload, ct, taskIdOverride: taskId).ConfigureAwait(false), context);
            }

            case "retry":
            {
                long taskId = args.RequireTaskId(2, context);
                long? fromTaskId = args.GetLong("from-task-id", "from-task")
                    ?? (payload["fromTaskId"] is JsonValue fv && fv.TryGetValue(out long fId) ? fId : null);
                string? reason = args.GetText("reason", "message")
                    ?? (payload["reason"] is JsonValue rv && rv.TryGetValue(out string? rStr) ? rStr : null);
                string? retryMode = args.GetRawString("retry-mode", "workflow-retry-mode")
                    ?? (payload["retryMode"] is JsonValue mv && mv.TryGetValue(out string? mStr) ? mStr : null)
                    ?? (payload["workflowRetryMode"] is JsonValue wmv && wmv.TryGetValue(out string? wmStr) ? wmStr : null);
                CliInvokeCallResult res = await client.RetryChildTaskAsync(
                    taskId,
                    fromTaskId ?? 0,
                    reason ?? string.Empty,
                    retryMode,
                    ct).ConfigureAwait(false);
                return PrintInvokeResult(res, context);
            }

            case "reopen":
            {
                return await InvokeGovernanceActionAsync(client, context, args, "reopen_task", taskPosIdx: 2, ct).ConfigureAwait(false);
            }

            default:
                throw new CliUsageException($"不支持的 task 子命令：'{sub}'。");
        }
    }

    private static async Task<int> HandleSessionAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2)
        {
            throw new CliUsageException("用法：agentboard session <attach|bind-wait|switch-new> ...");
        }

        string sub = args.Positionals[1].Trim().ToLowerInvariant();
        JsonObject payload = args.CreateArgsBuilder();

        switch (sub)
        {
            case "attach":
                ParsedCommandArgs.SetIfNotNull(payload, "sessionId", args.GetRawString("session-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
                ParsedCommandArgs.SetIfNotNull(payload, "title", args.GetText("title"));
                ParsedCommandArgs.SetIfNotNull(payload, "description", args.GetText("description"));
                ParsedCommandArgs.SetIfNotNull(payload, "priority", args.GetInt("priority"));
                ParsedCommandArgs.SetIfNotNull(payload, "adapterName", args.GetRawString("adapter", "adapter-name"));
                ParsedCommandArgs.SetIfNotNull(payload, "autoCompleteOnIdlePush", args.GetBool("auto-complete-on-idle-push"));
                return PrintInvokeResult(await client.InvokeToolAsync("board_attach_session", payload, ct).ConfigureAwait(false), context);

            case "bind-wait":
            {
                JsonObject bindPayload = BuildBindWaitSessionPayload(args, context, out long taskId);
                return PrintInvokeResult(await client.InvokeToolAsync("board_bind_wait_session", bindPayload, ct, taskIdOverride: taskId).ConfigureAwait(false), context);
            }

            case "switch-new":
            {
                long taskId = args.RequireTaskId(2, context);
                payload["taskId"] = taskId;
                return PrintInvokeResult(await client.InvokeToolAsync("board_switch_to_new_session", payload, ct, taskIdOverride: taskId).ConfigureAwait(false), context);
            }

            default:
                throw new CliUsageException($"不支持的 session 子命令：'{sub}'（支持 attach | bind-wait | switch-new）。");
        }
    }

    internal static JsonObject BuildBindWaitSessionPayload(
        ParsedCommandArgs args,
        ResolvedCliContext context,
        out long taskId)
    {
        JsonObject payload = args.CreateArgsBuilder();
        taskId = args.RequireTaskId(2, context);
        payload["taskId"] = taskId;

        string? explicitSessionId = args.GetRawString("session-id")
            ?? (args.Positionals.Count > 3 ? args.Positionals[3] : null);
        if (!string.IsNullOrWhiteSpace(explicitSessionId))
        {
            payload["sessionId"] = explicitSessionId.Trim();
        }
        else if (!HasNonEmptyStringProperty(payload, "sessionId"))
        {
            ParsedCommandArgs.SetIfNotNull(payload, "sessionId", context.SessionId);
        }

        ParsedCommandArgs.SetIfNotNull(payload, "sessionTitle", args.GetText("session-title", "title"));

        string? explicitAdapterName = args.GetRawString("adapter", "adapter-name");
        if (!string.IsNullOrWhiteSpace(explicitAdapterName))
        {
            payload["adapterName"] = explicitAdapterName.Trim();
        }
        else if (!HasNonEmptyStringProperty(payload, "adapterName"))
        {
            ParsedCommandArgs.SetIfNotNull(payload, "adapterName", context.AdapterName);
        }

        ParsedCommandArgs.SetIfNotNull(payload, "wakeExistingSession", args.GetBool("wake-existing", "wake-existing-session"));
        return payload;
    }

    private static bool HasNonEmptyStringProperty(JsonObject payload, string propertyName)
    {
        return payload.TryGetPropertyValue(propertyName, out JsonNode? node)
            && node is JsonValue val
            && val.TryGetValue<string>(out string? text)
            && !string.IsNullOrWhiteSpace(text);
    }

    private static async Task<int> HandleKnowledgeAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2)
        {
            throw new CliUsageException("用法：agentboard kb <search|record|list|reindex> ...");
        }

        string sub = args.Positionals[1].Trim().ToLowerInvariant();
        JsonObject payload = args.CreateArgsBuilder();
        payload["action"] = sub switch
        {
            "search" => "search",
            "record" or "record-lesson" => "record_lesson",
            "list" or "list-lessons" => "list_lessons",
            "reindex" => "reindex",
            _ => throw new CliUsageException($"不支持的 kb 子命令：'{sub}'（支持 search | record | list | reindex）。")
        };

        if (sub == "search")
        {
            ParsedCommandArgs.SetIfNotNull(payload, "query", args.GetText("query") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
        }

        ParsedCommandArgs.SetIfNotNull(payload, "sourceKind", args.GetRawString("source-kind"));
        ParsedCommandArgs.SetIfNotNull(payload, "limit", args.GetInt("limit"));
        ParsedCommandArgs.SetIfNotNull(payload, "title", args.GetText("title"));
        ParsedCommandArgs.SetIfNotNull(payload, "content", args.GetText("content"));
        ParsedCommandArgs.SetIfNotNull(payload, "category", args.GetRawString("category"));
        ParsedCommandArgs.SetIfNotNull(payload, "taskId", args.GetLong("task-id") ?? context.TaskId);
        ParsedCommandArgs.SetIfNotNull(payload, "tags", args.GetStringList("tags"));

        return PrintInvokeResult(await client.InvokeToolAsync("board_search_knowledge", payload, ct).ConfigureAwait(false), context);
    }

    private static async Task<int> HandleRepoAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        string sub = args.Positionals.Count > 1 ? args.Positionals[1].Trim().ToLowerInvariant() : "list";
        if (sub is not ("list" or "add" or "create" or "update" or "switch" or "remove"))
        {
            throw new CliUsageException($"不支持的 repo 子命令：'{sub}'（支持 list | add | create | update | switch | remove）。");
        }

        JsonObject payload = args.CreateArgsBuilder();
        payload["action"] = sub;

        if (sub is "switch" or "remove" or "update")
        {
            ParsedCommandArgs.SetIfNotNull(
                payload,
                "repoId",
                args.GetRawString("target-repo-id") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null) ?? args.Global.Repo);
        }
        else if (sub is "add" or "create")
        {
            ParsedCommandArgs.SetIfNotNull(payload, "path", args.GetRawString("path") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
        }

        ParsedCommandArgs.SetIfNotNull(payload, "name", args.GetText("name"));
        ParsedCommandArgs.SetIfNotNull(payload, "baseBranch", args.GetRawString("base-branch"));
        ParsedCommandArgs.SetIfNotNull(payload, "defaultAdapter", args.GetRawString("default-adapter"));
        ParsedCommandArgs.SetIfNotNull(payload, "defaultModel", args.GetRawString("default-model"));
        ParsedCommandArgs.SetIfNotNull(payload, "createDirectory", args.GetBool("create-directory"));
        ParsedCommandArgs.SetIfNotNull(payload, "initializeGit", args.GetBool("initialize-git"));
        ParsedCommandArgs.SetIfNotNull(payload, "createInitialCommit", args.GetBool("create-initial-commit"));
        ParsedCommandArgs.SetIfNotNull(payload, "activate", args.GetBool("activate"));
        ParsedCommandArgs.SetIfNotNull(payload, "requireWalkthrough", args.GetBool("require-walkthrough"));
        ParsedCommandArgs.SetIfNotNull(payload, "requireParentAuditRound", args.GetBool("require-parent-audit-round"));
        ParsedCommandArgs.SetIfNotNull(payload, "vcsKind", args.GetRawString("vcs-kind"));
        ParsedCommandArgs.SetIfNotNull(payload, "workspaceIsolationMode", args.GetRawString("workspace-isolation-mode", "isolation"));
        ParsedCommandArgs.SetIfNotNull(payload, "scopeEnforcement", args.GetRawString("scope-enforcement"));
        ParsedCommandArgs.SetIfNotNull(payload, "reviewPolicy", args.GetRawString("review-policy"));
        ParsedCommandArgs.SetIfNotNull(payload, "workflowDraftApprovalPolicy", args.GetRawString("workflow-draft-approval-policy", "draft-approval-policy"));
        ParsedCommandArgs.SetIfNotNull(payload, "allowAgentSelfExpandScope", args.GetBool("allow-agent-self-expand-scope"));
        ParsedCommandArgs.SetIfNotNull(payload, "defaultAllowedScopes", args.GetStringList("default-allowed-scopes"));
        ParsedCommandArgs.SetIfNotNull(payload, "force", args.GetBool("force"));

        return PrintInvokeResult(await client.InvokeToolAsync("board_manage_repositories", payload, ct).ConfigureAwait(false), context);
    }

    private static async Task<int> HandleConfigAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        string sub = args.Positionals.Count > 1 ? args.Positionals[1].Trim().ToLowerInvariant() : "get";
        JsonObject payload = args.CreateArgsBuilder();
        payload["action"] = sub switch
        {
            "get" => "get_user_config",
            "set" or "update" => "update_user_config",
            _ => throw new CliUsageException($"不支持的 config 子命令：'{sub}'（支持 get | set）。")
        };

        ParsedCommandArgs.SetIfNotNull(payload, "defaultAdapter", args.GetRawString("default-adapter"));
        ParsedCommandArgs.SetIfNotNull(payload, "defaultModel", args.GetRawString("default-model"));
        ParsedCommandArgs.SetIfNotNull(payload, "modelTiers", args.GetJsonNode("model-tiers"));
        ParsedCommandArgs.SetIfNotNull(payload, "defaultWorktreeRoot", args.GetRawString("default-worktree-root"));
        ParsedCommandArgs.SetIfNotNull(payload, "serverHost", args.GetRawString("server-host"));
        ParsedCommandArgs.SetIfNotNull(payload, "serverPort", args.GetInt("server-port"));
        ParsedCommandArgs.SetIfNotNull(payload, "updateFeedUrl", args.GetRawString("update-feed-url"));
        ParsedCommandArgs.SetIfNotNull(payload, "notifyOnHumanActionReady", args.GetBool("notify-human-action", "notify-on-human-action-ready"));

        return PrintInvokeResult(await client.InvokeToolAsync("board_manage_repositories", payload, ct).ConfigureAwait(false), context);
    }

    private static async Task<int> HandleFsAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        if (args.Positionals.Count < 2)
        {
            throw new CliUsageException("用法：agentboard fs <browse [path] | mkdir <parentPath> <folderName>>");
        }

        string sub = args.Positionals[1].Trim().ToLowerInvariant();
        JsonObject payload = args.CreateArgsBuilder();

        switch (sub)
        {
            case "browse":
                payload["action"] = "browse_fs";
                ParsedCommandArgs.SetIfNotNull(payload, "path", args.GetRawString("path") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
                ParsedCommandArgs.SetIfNotNull(payload, "mode", args.GetRawString("mode"));
                ParsedCommandArgs.SetIfNotNull(payload, "includeHidden", args.GetBool("include-hidden"));
                break;

            case "mkdir":
                payload["action"] = "create_dir";
                ParsedCommandArgs.SetIfNotNull(payload, "parentPath", args.GetRawString("parent-path") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
                ParsedCommandArgs.SetIfNotNull(payload, "folderName", args.GetRawString("folder-name", "name") ?? (args.Positionals.Count > 3 ? args.Positionals[3] : null));
                break;

            default:
                throw new CliUsageException($"不支持的 fs 子命令：'{sub}'（支持 browse | mkdir）。");
        }

        return PrintInvokeResult(await client.InvokeToolAsync("board_manage_repositories", payload, ct).ConfigureAwait(false), context);
    }

    private static async Task<int> HandleAdapterAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        string sub = args.Positionals.Count > 1 ? args.Positionals[1].Trim().ToLowerInvariant() : "list";
        JsonObject payload = args.CreateArgsBuilder();
        payload["action"] = sub switch
        {
            "list" => "list",
            "probe" => "probe",
            "connect" => "connect",
            "refresh-models" or "refresh_models" => "refresh_models",
            _ => throw new CliUsageException($"不支持的 adapter 子命令：'{sub}'（支持 list | probe | connect | refresh-models）。")
        };

        ParsedCommandArgs.SetIfNotNull(payload, "adapterName", args.GetRawString("adapter", "adapter-name") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
        ParsedCommandArgs.SetIfNotNull(payload, "address", args.GetRawString("address"));
        ParsedCommandArgs.SetIfNotNull(payload, "token", args.GetRawString("token"));
        ParsedCommandArgs.SetIfNotNull(payload, "lsAddress", args.GetRawString("ls-address"));
        ParsedCommandArgs.SetIfNotNull(payload, "csrfToken", args.GetRawString("csrf-token"));
        ParsedCommandArgs.SetIfNotNull(payload, "projectId", args.GetRawString("project-id"));
        ParsedCommandArgs.SetIfNotNull(payload, "environmentId", args.GetRawString("environment-id"));

        return PrintInvokeResult(await client.InvokeToolAsync("board_manage_adapter", payload, ct).ConfigureAwait(false), context);
    }

    private static async Task<int> HandleModelAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        string sub = args.Positionals.Count > 1 ? args.Positionals[1].Trim().ToLowerInvariant() : "list";
        if (sub is not ("list" or "save" or "delete"))
        {
            throw new CliUsageException($"不支持的 model 子命令：'{sub}'（支持 list | save | delete）。");
        }

        JsonObject payload = args.CreateArgsBuilder();
        payload["action"] = sub;
        ParsedCommandArgs.SetIfNotNull(payload, "adapterName", args.GetRawString("adapter", "adapter-name"));
        ParsedCommandArgs.SetIfNotNull(payload, "modelId", args.GetRawString("model-id", "model") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
        ParsedCommandArgs.SetIfNotNull(payload, "displayName", args.GetText("display-name"));
        ParsedCommandArgs.SetIfNotNull(payload, "description", args.GetText("description"));

        return PrintInvokeResult(await client.InvokeToolAsync("board_list_models", payload, ct).ConfigureAwait(false), context);
    }

    private static async Task<int> HandleTagAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        string sub = args.Positionals.Count > 1 ? args.Positionals[1].Trim().ToLowerInvariant() : "list";
        JsonObject payload = args.CreateArgsBuilder();
        payload["action"] = sub switch
        {
            "list" => "list",
            "create" => "create",
            "update" => "update",
            "delete" => "delete",
            "seed-defaults" or "seed_defaults" => "seed_defaults",
            _ => throw new CliUsageException($"不支持的 tag 子命令：'{sub}'（支持 list | create | update | delete | seed-defaults）。")
        };

        ParsedCommandArgs.SetIfNotNull(payload, "tagId", args.GetLong("tag-id") ?? args.TryParsePositionalLong(2));
        ParsedCommandArgs.SetIfNotNull(payload, "name", args.GetText("name"));
        ParsedCommandArgs.SetIfNotNull(payload, "parentId", args.GetLong("parent-id"));
        ParsedCommandArgs.SetIfNotNull(payload, "clearParentId", args.GetBool("clear-parent-id"));
        ParsedCommandArgs.SetIfNotNull(payload, "color", args.GetRawString("color"));
        ParsedCommandArgs.SetIfNotNull(payload, "description", args.GetText("description"));
        ParsedCommandArgs.SetIfNotNull(payload, "defaultModel", args.GetRawString("default-model"));
        ParsedCommandArgs.SetIfNotNull(payload, "clearDefaultModel", args.GetBool("clear-default-model"));
        ParsedCommandArgs.SetIfNotNull(payload, "defaultVerifyPreset", args.GetRawString("default-verify-preset"));
        ParsedCommandArgs.SetIfNotNull(payload, "clearDefaultVerifyPreset", args.GetBool("clear-default-verify-preset"));
        ParsedCommandArgs.SetIfNotNull(payload, "defaultRequireWalkthrough", args.GetBool("default-require-walkthrough"));
        ParsedCommandArgs.SetIfNotNull(payload, "clearDefaultRequireWalkthrough", args.GetBool("clear-default-require-walkthrough"));
        ParsedCommandArgs.SetIfNotNull(payload, "defaultWorkflowId", args.GetRawString("default-workflow-id"));
        ParsedCommandArgs.SetIfNotNull(payload, "clearDefaultWorkflowId", args.GetBool("clear-default-workflow-id"));
        ParsedCommandArgs.SetIfNotNull(payload, "defaultWorkflowInputs", args.GetJsonNode("default-workflow-inputs"));
        ParsedCommandArgs.SetIfNotNull(payload, "clearDefaultWorkflowInputs", args.GetBool("clear-default-workflow-inputs"));
        ParsedCommandArgs.SetIfNotNull(payload, "promptHint", args.GetText("prompt-hint"));
        ParsedCommandArgs.SetIfNotNull(payload, "clearPromptHint", args.GetBool("clear-prompt-hint"));
        ParsedCommandArgs.SetIfNotNull(payload, "sortOrder", args.GetInt("sort-order"));
        ParsedCommandArgs.SetIfNotNull(payload, "policy", args.GetRawString("policy"));

        return PrintInvokeResult(await client.InvokeToolAsync("board_manage_tags", payload, ct).ConfigureAwait(false), context);
    }

    private static async Task<int> HandleScheduleAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        string sub = args.Positionals.Count > 1 ? args.Positionals[1].Trim().ToLowerInvariant() : "list";
        JsonObject payload = args.CreateArgsBuilder();
        payload["action"] = sub switch
        {
            "list" => "list",
            "create" => "create",
            "update" => "update",
            "delete" => "delete",
            "toggle" => "toggle",
            "trigger-now" or "trigger_now" => "trigger_now",
            "clear-warning" or "clear_warning" => "clear_warning",
            _ => throw new CliUsageException($"不支持的 schedule 子命令：'{sub}'。")
        };

        ParsedCommandArgs.SetIfNotNull(payload, "scheduleId", args.GetLong("schedule-id") ?? args.TryParsePositionalLong(2));
        ParsedCommandArgs.SetIfNotNull(payload, "name", args.GetText("name"));
        ParsedCommandArgs.SetIfNotNull(payload, "enabled", args.GetBool("enabled"));
        ParsedCommandArgs.SetIfNotNull(payload, "scheduleKind", args.GetRawString("schedule-kind", "kind"));
        ParsedCommandArgs.SetIfNotNull(payload, "intervalMinutes", args.GetInt("interval-minutes"));
        ParsedCommandArgs.SetIfNotNull(payload, "cronExpression", args.GetRawString("cron", "cron-expression"));
        ParsedCommandArgs.SetIfNotNull(payload, "taskTitleTemplate", args.GetText("task-title-template", "title"));
        ParsedCommandArgs.SetIfNotNull(payload, "taskDescription", args.GetText("task-description", "description"));
        ParsedCommandArgs.SetIfNotNull(payload, "priority", args.GetInt("priority"));
        ParsedCommandArgs.SetIfNotNull(payload, "executionMode", args.GetRawString("execution-mode", "mode"));
        ParsedCommandArgs.SetIfNotNull(payload, "workflowId", args.GetRawString("workflow-id"));
        ParsedCommandArgs.SetIfNotNull(payload, "clearWorkflowId", args.GetBool("clear-workflow-id"));
        ParsedCommandArgs.SetIfNotNull(payload, "workflowInputs", args.GetJsonNode("workflow-inputs"));
        ParsedCommandArgs.SetIfNotNull(payload, "clearWorkflowInputs", args.GetBool("clear-workflow-inputs"));
        ParsedCommandArgs.SetIfNotNull(payload, "autoMerge", args.GetBool("auto-merge"));
        ParsedCommandArgs.SetIfNotNull(payload, "planDocPath", args.GetRawString("plan-doc-path"));
        ParsedCommandArgs.SetIfNotNull(payload, "adapterName", args.GetRawString("adapter", "adapter-name"));
        ParsedCommandArgs.SetIfNotNull(payload, "model", args.GetRawString("model"));
        ParsedCommandArgs.SetIfNotNull(payload, "verifyPreset", args.GetRawString("verify-preset", "preset"));
        ParsedCommandArgs.SetIfNotNull(payload, "tagIds", args.GetLongList("tag-ids", "tags"));
        ParsedCommandArgs.SetIfNotNull(payload, "publishImmediately", args.GetBool("publish", "publish-immediately"));
        ParsedCommandArgs.SetIfNotNull(payload, "precheckCommand", args.GetText("precheck-command"));
        ParsedCommandArgs.SetIfNotNull(payload, "clearPrecheckCommand", args.GetBool("clear-precheck-command"));
        ParsedCommandArgs.SetIfNotNull(payload, "precheckTimeoutSeconds", args.GetInt("precheck-timeout-seconds"));

        return PrintInvokeResult(await client.InvokeToolAsync("board_manage_schedules", payload, ct).ConfigureAwait(false), context);
    }

    private static async Task<int> HandleLogAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        string sub = args.Positionals.Count > 1 ? args.Positionals[1].Trim().ToLowerInvariant() : "recent";
        JsonObject payload = args.CreateArgsBuilder();
        payload["action"] = sub switch
        {
            "recent" => "recent",
            "files" => "files",
            "read" or "read-file" => "read_file",
            _ => throw new CliUsageException($"不支持的 log 子命令：'{sub}'（支持 recent | files | read）。")
        };

        ParsedCommandArgs.SetIfNotNull(payload, "level", args.GetRawString("level"));
        ParsedCommandArgs.SetIfNotNull(payload, "category", args.GetRawString("category"));
        ParsedCommandArgs.SetIfNotNull(payload, "search", args.GetRawString("search"));
        // 仅使用显式 --task-id / --task 过滤日志，避免工单会话中静默丢弃全局服务端日志
        ParsedCommandArgs.SetIfNotNull(payload, "taskId", args.GetLong("task-id") ?? args.Global.TaskId);
        ParsedCommandArgs.SetIfNotNull(payload, "limit", args.GetInt("limit"));
        ParsedCommandArgs.SetIfNotNull(payload, "afterId", args.GetLong("after-id"));
        ParsedCommandArgs.SetIfNotNull(payload, "kind", args.GetRawString("kind"));
        ParsedCommandArgs.SetIfNotNull(payload, "file", args.GetRawString("file") ?? (args.Positionals.Count > 2 ? args.Positionals[2] : null));
        ParsedCommandArgs.SetIfNotNull(payload, "tailLines", args.GetInt("tail-lines", "tail"));

        return PrintInvokeResult(await client.InvokeToolAsync("board_get_logs", payload, ct).ConfigureAwait(false), context);
    }

    private static async Task<int> HandleAnalyticsAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        string sub = args.Positionals.Count > 1 ? args.Positionals[1].Trim().ToLowerInvariant() : "timeline";
        if (sub != "timeline")
        {
            throw new CliUsageException($"不支持的 analytics 子命令：'{sub}'（支持 timeline）。");
        }

        JsonObject payload = args.CreateArgsBuilder();
        ParsedCommandArgs.SetIfNotNull(payload, "fromUtc", args.GetRawString("from-utc"));
        ParsedCommandArgs.SetIfNotNull(payload, "toUtc", args.GetRawString("to-utc"));
        ParsedCommandArgs.SetIfNotNull(payload, "tagIds", args.GetLongList("tag-ids", "tags"));
        ParsedCommandArgs.SetIfNotNull(payload, "includeChildTags", args.GetBool("include-child-tags"));
        ParsedCommandArgs.SetIfNotNull(payload, "includeArchived", args.GetBool("include-archived"));

        return PrintInvokeResult(await client.InvokeToolAsync("board_get_timeline", payload, ct).ConfigureAwait(false), context);
    }

    private static async Task<int> HandleExtensionAsync(
        BoardApiClient client,
        ResolvedCliContext context,
        ParsedCommandArgs args,
        CancellationToken ct)
    {
        string sub = args.Positionals.Count > 1
            ? args.Positionals[1].Trim().ToLowerInvariant()
            : "list";
        JsonObject payload = new();

        switch (sub)
        {
            case "list" or "find":
            {
                payload["action"] = "find";
                ParsedCommandArgs.SetIfNotNull(payload, "includeShadowed", args.GetBool("include-shadowed"));
                break;
            }

            case "describe" or "info":
            {
                string extRef = (args.Positionals.Count > 2 ? args.Positionals[2] : null)
                    ?? args.GetRawString("ext", "extension", "extension-ref")
                    ?? throw new CliUsageException("用法：agentboard ext describe <extensionRef>");
                payload["action"] = "info";
                payload["mode"] = "describe";
                payload["extensionRef"] = extRef.Trim();
                break;
            }

            case "schema":
            {
                string extRef = (args.Positionals.Count > 2 ? args.Positionals[2] : null)
                    ?? args.GetRawString("ext", "extension", "extension-ref")
                    ?? throw new CliUsageException("用法：agentboard ext schema <extensionRef> [--command <cmd>]");
                string? command = args.GetRawString("command", "cmd")
                    ?? (args.Positionals.Count > 3 ? args.Positionals[3] : null);
                payload["action"] = "info";
                payload["mode"] = "schema";
                payload["extensionRef"] = extRef.Trim();
                ParsedCommandArgs.SetIfNotNull(payload, "command", command?.Trim());
                break;
            }

            case "plan":
            {
                string extRef = (args.Positionals.Count > 2 ? args.Positionals[2] : null)
                    ?? args.GetRawString("ext", "extension", "extension-ref")
                    ?? throw new CliUsageException("用法：agentboard ext plan <extensionRef> <command> [--args <json|@file>] [--input <file>] [--task <id>] [--if-revision <N>]");
                string command = (args.Positionals.Count > 3 ? args.Positionals[3] : null)
                    ?? args.GetRawString("command", "cmd")
                    ?? throw new CliUsageException("用法：agentboard ext plan <extensionRef> <command> [--args <json|@file>]");

                JsonObject inputObj = args.CreateArgsBuilder();
                JsonNode? explicitArgs = args.GetJsonNode("args");
                if (explicitArgs is JsonObject explicitObj)
                {
                    foreach (KeyValuePair<string, JsonNode?> kv in explicitObj)
                    {
                        inputObj[kv.Key] = kv.Value?.DeepClone();
                    }
                }
                else if (explicitArgs is not null)
                {
                    throw new CliUsageException("--args 必须为 JSON 对象。");
                }

                payload["action"] = "execute";
                payload["mode"] = "plan";
                payload["extensionRef"] = extRef.Trim();
                payload["command"] = command.Trim();
                payload["input"] = inputObj;
                long? taskId = args.GetLong("task-id") ?? context.TaskId;
                ParsedCommandArgs.SetIfNotNull(payload, "taskId", taskId);
                ParsedCommandArgs.SetIfNotNull(payload, "ifRevision", context.IfRevision);
                break;
            }

            case "run":
            {
                string planId = (args.Positionals.Count > 2 ? args.Positionals[2] : null)
                    ?? args.GetRawString("plan-id", "plan")
                    ?? throw new CliUsageException("用法：agentboard ext run <planId> --key <idempotencyKey>");
                string? key = context.IdempotencyKey ?? args.GetRawString("key", "idempotency-key");
                if (string.IsNullOrWhiteSpace(key))
                {
                    throw new CliUsageException("agentboard ext run 必须提供幂等执行键：--key <idempotencyKey>");
                }

                payload["action"] = "execute";
                payload["mode"] = "run";
                payload["planId"] = planId.Trim();
                payload["key"] = key.Trim();
                break;
            }

            case "verify":
            {
                string? jobId = (args.Positionals.Count > 2 ? args.Positionals[2] : null)
                    ?? args.GetRawString("job", "job-id");
                string? key = context.IdempotencyKey ?? args.GetRawString("key", "idempotency-key");
                if (string.IsNullOrWhiteSpace(jobId) && string.IsNullOrWhiteSpace(key))
                {
                    throw new CliUsageException("用法：agentboard ext verify <jobId> 或 agentboard ext verify --key <idempotencyKey>");
                }

                payload["action"] = "job";
                payload["mode"] = "verify";
                ParsedCommandArgs.SetIfNotNull(payload, "jobId", jobId?.Trim());
                ParsedCommandArgs.SetIfNotNull(payload, "key", key?.Trim());
                break;
            }

            case "jobs" or "job":
            {
                string? jobId = (args.Positionals.Count > 2 ? args.Positionals[2] : null)
                    ?? args.GetRawString("job", "job-id");
                string? key = context.IdempotencyKey ?? args.GetRawString("key", "idempotency-key");
                payload["action"] = "job";
                if (!string.IsNullOrWhiteSpace(jobId) || !string.IsNullOrWhiteSpace(key))
                {
                    payload["mode"] = "get";
                    ParsedCommandArgs.SetIfNotNull(payload, "jobId", jobId?.Trim());
                    ParsedCommandArgs.SetIfNotNull(payload, "key", key?.Trim());
                }
                else
                {
                    payload["mode"] = "list";
                    ParsedCommandArgs.SetIfNotNull(payload, "extensionRef", args.GetRawString("ext", "extension", "extension-ref")?.Trim());
                    ParsedCommandArgs.SetIfNotNull(payload, "taskId", args.GetLong("task-id"));
                    ParsedCommandArgs.SetIfNotNull(payload, "limit", args.GetInt("limit"));
                }
                break;
            }

            default:
                throw new CliUsageException($"未知 ext 子命令 '{sub}'（支持 list | describe | schema | plan | run | verify | jobs）。");
        }

        return PrintInvokeResult(
            await client.InvokeToolAsync("board_manage_extensions", payload, ct).ConfigureAwait(false),
            context);
    }

    private static int PrintInvokeResult(CliInvokeCallResult res, ResolvedCliContext context)
    {
        if (res.Response is not null)
        {
            if (context.TextOutput)
            {
                if (res.Response.Ok)
                {
                    if (!string.IsNullOrWhiteSpace(res.Response.Text))
                    {
                        Console.WriteLine(res.Response.Text);
                    }
                    else if (res.Response.Data.HasValue)
                    {
                        Console.WriteLine(CliJson.SerializeElement(res.Response.Data.Value, pretty: true));
                    }
                }
                else
                {
                    string code = res.Response.Error?.Code ?? CliErrorCodes.INTERNAL_ERROR;
                    string msg = res.Response.Error?.Message ?? res.RawBody;
                    Console.Error.WriteLine($"[{code}] {msg}");
                }

                return res.ExitCode;
            }

            string json = CliJson.Serialize(res.Response, CliProtocolJsonContext.Default.CliInvokeResponse, context.Pretty);
            (res.ExitCode == CliExitCodes.Success ? Console.Out : Console.Error).WriteLine(json);
            return res.ExitCode;
        }

        PrintRawError(context, string.Empty, res.HttpStatusCode, res.RawBody);
        return res.ExitCode;
    }

    private static void PrintRawJsonElement(string rawJson, bool pretty)
    {
        try
        {
            using JsonDocument doc = JsonDocument.Parse(rawJson);
            Console.WriteLine(CliJson.SerializeElement(doc.RootElement, pretty));
        }
        catch
        {
            Console.WriteLine(rawJson);
        }
    }

    private static void PrintRawError(ResolvedCliContext context, string tool, int statusCode, string rawBody)
    {
        if (context.TextOutput)
        {
            Console.Error.WriteLine($"HTTP {statusCode}: {rawBody}");
            return;
        }

        CliInvokeResponse err = new()
        {
            Ok = false,
            Tool = tool,
            Error = new CliErrorPayload
            {
                Code = statusCode switch
                {
                    400 => CliErrorCodes.INVALID_ARGUMENTS,
                    403 => CliErrorCodes.CLI_TOOL_FORBIDDEN,
                    404 => CliErrorCodes.NOT_FOUND,
                    409 => CliErrorCodes.CONFLICT,
                    _ => CliErrorCodes.INTERNAL_ERROR
                },
                Message = string.IsNullOrWhiteSpace(rawBody) ? $"HTTP {statusCode}" : rawBody
            }
        };
        Console.Error.WriteLine(CliJson.Serialize(err, CliProtocolJsonContext.Default.CliInvokeResponse, context.Pretty));
    }

    private static void ResolveBatchTaskRecipeFiles(JsonObject payload)
    {
        if (!payload.TryGetPropertyValue("tasks", out JsonNode? tasksNode) || tasksNode is not JsonArray tasksArr)
        {
            return;
        }

        foreach (JsonNode? itemNode in tasksArr)
        {
            if (itemNode is not JsonObject itemObj)
            {
                continue;
            }

            if (itemObj.TryGetPropertyValue("recipeFile", out JsonNode? rfNode)
                && rfNode is JsonValue rfVal
                && rfVal.TryGetValue(out string? filePath)
                && !string.IsNullOrWhiteSpace(filePath))
            {
                string fullPath = Path.GetFullPath(filePath.Trim());
                if (!File.Exists(fullPath))
                {
                    throw new CliUsageException($"批量建单中的 recipeFile 不存在：{fullPath}");
                }

                string jsonText = File.ReadAllText(fullPath, System.Text.Encoding.UTF8);
                try
                {
                    JsonNode? parsed = JsonNode.Parse(jsonText);
                    if (parsed is not JsonObject)
                    {
                        throw new CliUsageException($"recipeFile '{fullPath}' 必须包含 JSON 对象。");
                    }

                    itemObj["workflowRecipe"] = parsed;
                    itemObj.Remove("recipeFile");
                }
                catch (JsonException ex)
                {
                    throw new CliUsageException($"recipeFile '{fullPath}' JSON 解析失败：{ex.Message}");
                }
            }
        }
    }

    private static string ReadTextFileForCli(string filePath, string flagName)
    {
        if (string.IsNullOrWhiteSpace(filePath))
        {
            throw new CliUsageException($"{flagName} 文件路径不能为空。");
        }

        string fullPath = Path.GetFullPath(filePath.Trim());
        if (!File.Exists(fullPath))
        {
            throw new CliUsageException($"{flagName} 指定的文件不存在：{fullPath}");
        }

        return File.ReadAllText(fullPath, System.Text.Encoding.UTF8);
    }

    private static void TryOpenBrowser(string url)
    {
        try
        {
            if (OperatingSystem.IsWindows())
            {
                Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
            }
            else if (OperatingSystem.IsMacOS())
            {
                Process.Start("open", url);
            }
            else if (OperatingSystem.IsLinux())
            {
                Process.Start("xdg-open", url);
            }
        }
        catch
        {
            // 无桌面环境下忽略打开浏览器失败
        }
    }
}
