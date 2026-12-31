using System.Diagnostics;
using System.Globalization;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Cli;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class AgentBoardCliEndToEndTests : IDisposable
{
    private readonly string _tempRoot;

    public AgentBoardCliEndToEndTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-s2-cli-e2e-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理竞争
        }
    }

    // 行为: AgentBoard.Cli 支持全子命令、中文/多行 --*-file/--*-stdin/@file/--input、multipart 流式附件上传下载及中文 cwd Query 透传
    [Fact]
    public async Task Cli_ArgsLongTextChineseCwdMultipartAndHelp_WorkEndToEnd()
    {
        string userHome = Path.Combine(_tempRoot, "home-e2e");
        string chineseRepoPath = Path.Combine(_tempRoot, "中文仓库目录");
        Directory.CreateDirectory(chineseRepoPath);
        File.WriteAllText(Path.Combine(chineseRepoPath, "README.md"), "# 中文仓库\n", new UTF8Encoding(false));

        await using FullTestServerHost host = await StartFullTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            chineseRepoPath,
            name: "中文仓库",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: false);

        // 1) help --role worker 仅展示 Worker 帮助且绝不暴露 appOnly 工具
        CliRunResult helpWorker = await RunCliAsync(["help", "--role", "worker"], host.BaseUrl, userHome);
        Assert.Equal(CliExitCodes.Success, helpWorker.ExitCode);
        Assert.Contains("Worker 核心命令", helpWorker.StdOut);
        Assert.DoesNotContain("Ops 运维与工具命令", helpWorker.StdOut);
        Assert.DoesNotContain("board_workflow_approval", helpWorker.StdOut);
        Assert.DoesNotContain("board_approve_plan", helpWorker.StdOut);

        // 2) version 无需服务端即可输出 JSON
        CliRunResult ver = await RunCliAsync(["version", "--pretty"], "http://127.0.0.1:1", userHome);
        Assert.Equal(CliExitCodes.Success, ver.ExitCode);
        using (JsonDocument doc = JsonDocument.Parse(ver.StdOut))
        {
            Assert.Equal("agentboard", doc.RootElement.GetProperty("name").GetString());
            Assert.False(string.IsNullOrWhiteSpace(doc.RootElement.GetProperty("version").GetString()));
        }

        // 3) --description-file + 中文多行正文 + 从中文 cwd 目录自动路由（走 UTF-8 Query 编码）
        string descFile = Path.Combine(_tempRoot, "中文描述.md");
        string multilineChineseDesc = "第一行：中文需求说明\n第二行：包含 \"引号\" 与 路径 C:\\demo\\测试.cs";
        File.WriteAllText(descFile, multilineChineseDesc, new UTF8Encoding(false));

        CliRunResult createRes = await RunCliAsync(
            ["task", "create", "--title", "中文工单标题", "--description-file", descFile, "--publish"],
            host.BaseUrl,
            userHome,
            workingDirectory: chineseRepoPath);
        Assert.Equal(CliExitCodes.Success, createRes.ExitCode);
        // 校验 UnsafeRelaxedJsonEscaping 未将中文转义为 \uXXXX
        Assert.Contains("中文工单标题", createRes.StdOut);
        Assert.DoesNotContain("\\u4e2d\\u6587", createRes.StdOut, StringComparison.OrdinalIgnoreCase);

        long createdTaskId;
        using (JsonDocument doc = JsonDocument.Parse(createRes.StdOut))
        {
            Assert.True(doc.RootElement.GetProperty("ok").GetBoolean());
            Assert.Equal(repo.Id, doc.RootElement.GetProperty("meta").GetProperty("repoId").GetString());
            createdTaskId = doc.RootElement.GetProperty("data").GetProperty("id").GetInt64();
            Assert.True(createdTaskId > 0);
        }

        // 4) --content-stdin 读取多行中文标准输入发消息
        string stdinMessage = "来自 stdin 的第一行中文指令\n第二行：请检查边界条件";
        CliRunResult msgRes = await RunCliAsync(
            ["msg", "send", createdTaskId.ToString(), "--content-stdin", "--kind", "Instruction"],
            host.BaseUrl,
            userHome,
            workingDirectory: chineseRepoPath,
            stdinText: stdinMessage);
        Assert.Equal(CliExitCodes.Success, msgRes.ExitCode);

        CliRunResult listMsgRes = await RunCliAsync(
            ["msg", "list", createdTaskId.ToString()],
            host.BaseUrl,
            userHome,
            workingDirectory: chineseRepoPath);
        Assert.Equal(CliExitCodes.Success, listMsgRes.ExitCode);
        Assert.Contains("来自 stdin 的第一行中文指令", listMsgRes.StdOut);

        // 5) @file 写入工单存储文本，并通过 --input JSON 文件合并参数
        string noteFile = Path.Combine(_tempRoot, "note.md");
        File.WriteAllText(noteFile, "# 计划正文\n支持 @file 中文内容", new UTF8Encoding(false));
        CliRunResult writeRes = await RunCliAsync(
            ["file", "write", createdTaskId.ToString(), "--path", "notes.md", "--content", $"@{noteFile}", "--overwrite"],
            host.BaseUrl,
            userHome,
            workingDirectory: chineseRepoPath);
        Assert.Equal(CliExitCodes.Success, writeRes.ExitCode);

        string inputJsonPath = Path.Combine(_tempRoot, "read-input.json");
        File.WriteAllText(inputJsonPath, "{\"relativePath\":\"notes.md\"}", new UTF8Encoding(false));
        CliRunResult readRes = await RunCliAsync(
            ["file", "read", createdTaskId.ToString(), "--input", inputJsonPath],
            host.BaseUrl,
            userHome,
            workingDirectory: chineseRepoPath);
        Assert.Equal(CliExitCodes.Success, readRes.ExitCode);
        Assert.Contains("支持 @file 中文内容", readRes.StdOut);

        // 6) file upload 走 POST /api/attachments 流式 multipart/form-data 并验证 file download
        string uploadFile = Path.Combine(_tempRoot, "payload-attachment.txt");
        string uploadBody = "流式 multipart 上传验证正文-" + new string('A', 4096);
        File.WriteAllText(uploadFile, uploadBody, new UTF8Encoding(false));

        CliRunResult uploadRes = await RunCliAsync(
            ["file", "upload", uploadFile, createdTaskId.ToString(), "--caption", "中文附件说明"],
            host.BaseUrl,
            userHome,
            workingDirectory: chineseRepoPath);
        Assert.Equal(CliExitCodes.Success, uploadRes.ExitCode);
        string attachmentId;
        using (JsonDocument doc = JsonDocument.Parse(uploadRes.StdOut))
        {
            attachmentId = doc.RootElement.GetProperty("id").GetString()!;
            Assert.False(string.IsNullOrWhiteSpace(attachmentId));
        }

        string downloadOut = Path.Combine(_tempRoot, "downloaded.txt");
        CliRunResult downloadRes = await RunCliAsync(
            ["file", "download", attachmentId, "--out", downloadOut],
            host.BaseUrl,
            userHome,
            workingDirectory: chineseRepoPath);
        Assert.Equal(CliExitCodes.Success, downloadRes.ExitCode);
        Assert.Equal(uploadBody, File.ReadAllText(downloadOut, Encoding.UTF8));
    }

    // 行为: AgentBoard.Cli 精确映射退出码 0/2/3/4/5/6（含参数错误、404、未登记目录409、角色与appOnly 403、服务不可达6）
    [Fact]
    public async Task Cli_ExitCodes_0_2_3_4_5_6_MappedAccurately()
    {
        string userHome = Path.Combine(_tempRoot, "home-codes");
        string registeredRepo = Path.Combine(_tempRoot, "registered-repo");
        string unregisteredRepo = Path.Combine(_tempRoot, "unregistered-project");
        Directory.CreateDirectory(registeredRepo);
        Directory.CreateDirectory(unregisteredRepo);
        File.WriteAllText(Path.Combine(registeredRepo, "README.md"), "# reg\n");
        // 放置 .git 目录使其被识别为真实未登记项目工作区（触发 409 UNREGISTERED_WORKSPACE_REPO）
        Directory.CreateDirectory(Path.Combine(unregisteredRepo, ".git"));

        await using FullTestServerHost host = await StartFullTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            registeredRepo,
            name: "RegRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        // Exit 0: 正常执行
        CliRunResult ok = await RunCliAsync(["task", "list", "--repo", repo.Id], host.BaseUrl, userHome);
        Assert.Equal(CliExitCodes.Success, ok.ExitCode);

        // Exit 2: 未知命令 / 非法数字 / 缺失 @file
        CliRunResult badCmd = await RunCliAsync(["unknown-subcommand"], host.BaseUrl, userHome);
        Assert.Equal(CliExitCodes.InvalidArguments, badCmd.ExitCode);

        CliRunResult badTaskId = await RunCliAsync(["task", "get", "--task", "not-a-number"], host.BaseUrl, userHome);
        Assert.Equal(CliExitCodes.InvalidArguments, badTaskId.ExitCode);

        CliRunResult missingFile = await RunCliAsync(["block", "1", "--reason", "@./definitely-missing.md"], host.BaseUrl, userHome);
        Assert.Equal(CliExitCodes.InvalidArguments, missingFile.ExitCode);

        // Exit 3: 404 NotFound
        CliRunResult notFound = await RunCliAsync(["task", "get", "999999", "--repo", repo.Id], host.BaseUrl, userHome);
        Assert.Equal(CliExitCodes.NotFound, notFound.ExitCode);

        // Exit 4: 409 UNREGISTERED_WORKSPACE_REPO（未登记项目目录绝不静默落回激活仓）
        CliRunResult conflict = await RunCliAsync(
            ["task", "list"],
            host.BaseUrl,
            userHome,
            workingDirectory: unregisteredRepo);
        Assert.Equal(CliExitCodes.ConflictOrGovernanceGate, conflict.ExitCode);
        Assert.Contains(CliErrorCodes.UNREGISTERED_WORKSPACE_REPO, conflict.StdErr);

        // Exit 5: 403 CLI_ROLE_FORBIDDEN 与 403 CLI_TOOL_FORBIDDEN（强拒 appOnly 工具）
        CliRunResult roleForbidden = await RunCliAsync(
            ["task", "list", "--repo", repo.Id, "--role", "worker"],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Forbidden, roleForbidden.ExitCode);
        Assert.Contains(CliErrorCodes.CLI_ROLE_FORBIDDEN, roleForbidden.StdErr);

        CliRunResult appOnlyForbidden = await RunCliAsync(
            ["raw", "board_workflow_approval", "--repo", repo.Id],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Forbidden, appOnlyForbidden.ExitCode);
        Assert.Contains(CliErrorCodes.CLI_TOOL_FORBIDDEN, appOnlyForbidden.StdErr);

        // Exit 6: 服务端不可达且关闭 --no-auto-start
        int unusedPort = GetFreeTcpPort();
        CliRunResult unreachable = await RunCliAsync(
            ["task", "list", "--no-auto-start"],
            $"http://127.0.0.1:{unusedPort}",
            userHome);
        Assert.Equal(CliExitCodes.ServerUnreachable, unreachable.ExitCode);
    }

    // 行为: agentboard test --wait 支持 docs-only 秒返、入队立即 flush 首行并同进程重连等待、以及 agentboard wait test 重挂
    [Fact]
    public async Task Cli_TestWait_DocsOnlyFastPath_QueuedSlowPathReconnect_AndReattach()
    {
        string userHome = Path.Combine(_tempRoot, "home-test-wait");
        int waitEndpointCalls = 0;

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        WebApplication app = builder.Build();

        app.MapPost(ProtocolConsts.ROUTE_CLI_INVOKE, async (HttpContext ctx) =>
        {
            using StreamReader reader = new(ctx.Request.Body, Encoding.UTF8);
            string body = await reader.ReadToEndAsync();
            using JsonDocument doc = JsonDocument.Parse(body);
            long taskId = doc.RootElement.TryGetProperty("taskId", out JsonElement tid) && tid.TryGetInt64(out long id) ? id : 0;

            if (taskId == 101)
            {
                // docs-only 快路径
                return Results.Json(new
                {
                    ok = true,
                    tool = "board_run_tests",
                    data = new { skipped = true, reason = "docs-only", readyToSubmit = true, taskId = 101 },
                    text = "纯文档改动，已短路跳过测试队列。",
                    meta = new { repoId = "demo-repo", boundTaskId = 101, elapsedMs = 2 }
                });
            }

            // 慢路径入队
            return Results.Json(new
            {
                ok = true,
                tool = "board_run_tests",
                data = new { runId = "run-e2e-42", taskId = 202, verifyPreset = "fast", queuePosition = 2 },
                text = "已进入托管测试队列。",
                meta = new { repoId = "demo-repo", boundTaskId = 202, elapsedMs = 5 }
            });
        });

        app.MapGet("/api/tests/{runId}/wait", (string runId) =>
        {
            int attempt = Interlocked.Increment(ref waitEndpointCalls);
            if (attempt == 1 && runId == "run-e2e-42")
            {
                // 首次模拟服务短暂重启/503，验证客户端自动重连
                return Results.StatusCode(StatusCodes.Status503ServiceUnavailable);
            }

            return Results.Json(new
            {
                runId,
                taskId = 202,
                status = "Passed",
                verifyPreset = "fast",
                summary = "全部 12 项测试通过",
                reusableForMerge = true
            });
        });

        await app.StartAsync();
        try
        {
            string baseUrl = app.Urls.First();

            // 1) docs-only 短路秒返，不触发 /api/tests/*/wait
            CliRunResult docsOnly = await RunCliAsync(["test", "101", "--wait", "--no-sync-env"], baseUrl, userHome);
            Assert.Equal(CliExitCodes.Success, docsOnly.ExitCode);
            Assert.Equal(0, waitEndpointCalls);
            Assert.Contains("docs-only", docsOnly.StdOut);

            // 2) 慢路径：立即输出 queued 首行（含 re-attach 提示）并在 503 重连后拿到测试结果
            CliRunResult queued = await RunCliAsync(["test", "202", "--wait", "--no-sync-env"], baseUrl, userHome);
            Assert.Equal(CliExitCodes.Success, queued.ExitCode);
            Assert.True(waitEndpointCalls >= 2, $"期望至少经历 1 次 503 重连，实际调用次数={waitEndpointCalls}");

            string[] lines = queued.StdOut.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries);
            Assert.True(lines.Length >= 2, $"期望至少包含排队首行与结果 JSON，实际输出：{queued.StdOut}");
            Assert.Equal(
                "[AgentBoard] queued runId=run-e2e-42 pos=2 preset=fast (re-attach: agentboard wait test run-e2e-42)",
                lines[0]);
            using (JsonDocument resultDoc = JsonDocument.Parse(lines[1]))
            {
                Assert.Equal("Passed", resultDoc.RootElement.GetProperty("status").GetString());
                Assert.Equal("全部 12 项测试通过", resultDoc.RootElement.GetProperty("summary").GetString());
            }

            // 3) 显式 re-attach：agentboard wait test <runId> --text
            CliRunResult reattach = await RunCliAsync(["wait", "test", "run-e2e-99", "--text", "--no-sync-env"], baseUrl, userHome);
            Assert.Equal(CliExitCodes.Success, reattach.ExitCode);
            Assert.Contains("RunId=run-e2e-99", reattach.StdOut);
            Assert.Contains("Status=Passed", reattach.StdOut);
        }
        finally
        {
            await app.StopAsync();
            await app.DisposeAsync();
        }
    }

    // 行为: 并发 --auto-start 通过跨进程 .daemon-start.lock 防惊群只拉起 1 次、拉起前彻底清理 PASEO_* 与 AGENTBOARD_* 变量、且严格避让 lifecycle-state.json ShuttingDown
    [Fact]
    public async Task Cli_AutoStart_CrossProcessFileLock_StripsEnvVars_AndRespectsLifecycleAvoidance()
    {
        string userHome = Path.Combine(_tempRoot, "home-autostart");
        Directory.CreateDirectory(userHome);

        // 1) 避让测试：存在活跃 ShuttingDown 状态时绝不拉起假守护进程
        string avoidLog = Path.Combine(_tempRoot, "avoid-launches.log");
        string avoidScript = CreateFakeDaemonScript("avoid-daemon", avoidLog, envDumpFile: null, triggerFile: null);
        string lifecyclePath = Path.Combine(userHome, ProtocolConsts.LIFECYCLE_STATE_FILE_NAME);
        File.WriteAllText(
            lifecyclePath,
            JsonSerializer.Serialize(new
            {
                action = ProtocolConsts.LIFECYCLE_ACTION_SHUTTING_DOWN,
                token = "shutdown-token-1",
                startedAtUtc = DateTimeOffset.UtcNow,
                expiresAtUtc = DateTimeOffset.UtcNow.AddMinutes(2)
            }),
            new UTF8Encoding(false));

        int avoidPort = GetFreeTcpPort();
        CliRunResult avoidRes = await RunCliAsync(
            ["status", "--no-sync-env"],
            $"http://127.0.0.1:{avoidPort}",
            userHome,
            extraEnv: new Dictionary<string, string?> { [ProtocolConsts.ENV_SERVER_BIN] = avoidScript });
        Assert.Equal(CliExitCodes.ServerUnreachable, avoidRes.ExitCode);
        Assert.False(File.Exists(avoidLog), "ShuttingDown 冷却期内禁止拉起守护进程。");
        File.Delete(lifecyclePath);

        // 2) 并发防惊群 + 环境变量净化测试：4 并发进程同时连接空闲端口，仅允许触发 1 次守护进程拉起
        // 端口预留与 Kestrel 监听之间在并发 CI 环境下存在极小 TOCTOU 碰撞窗口，仅对端口绑定冲突执行有界重试
        for (int portAttempt = 0; ; portAttempt++)
        {
            string attemptHome = portAttempt == 0 ? userHome : Path.Combine(_tempRoot, $"home-autostart-retry-{portAttempt}");
            Directory.CreateDirectory(attemptHome);
            int targetPort = GetFreeTcpPort();
            string targetBaseUrl = $"http://127.0.0.1:{targetPort}";
            string launchLog = Path.Combine(_tempRoot, $"concurrent-launches-{portAttempt}.log");
            string envDump = Path.Combine(_tempRoot, $"daemon-env-{portAttempt}.txt");
            string triggerFile = Path.Combine(_tempRoot, $"daemon-started-{portAttempt}.trigger");
            string fakeDaemonScript = CreateFakeDaemonScript($"fake-daemon-{portAttempt}", launchLog, envDump, triggerFile);

            // 预先完成 WebApplication 构建（不提前监听端口），待假守护脚本落地 triggerFile 后立即 StartAsync，
            // 消除高并发全测下 WebApplication.CreateBuilder().Build() 数秒冷构建拖慢自动拉起就绪窗口的问题
            WebApplicationBuilder b = WebApplication.CreateBuilder();
            b.WebHost.UseUrls(targetBaseUrl);
            b.Logging.ClearProviders();
            WebApplication prebuiltSrv = b.Build();
            prebuiltSrv.MapGet(ProtocolConsts.ROUTE_SYSTEM_STATUS, () => Results.Json(new
            {
                bootId = "boot-autostart-1",
                pid = Environment.ProcessId,
                serverUrl = targetBaseUrl,
                version = "0.7.0-test"
            }));

            bool serverStarted = false;
            bool portBindCollision = false;
            using CancellationTokenSource watcherCts = new(TimeSpan.FromSeconds(30));
            Task serverBringupTask = Task.Run(async () =>
            {
                while (!File.Exists(triggerFile) && !watcherCts.IsCancellationRequested)
                {
                    await Task.Delay(15, watcherCts.Token);
                }

                if (File.Exists(triggerFile))
                {
                    try
                    {
                        await prebuiltSrv.StartAsync(watcherCts.Token);
                        serverStarted = true;
                    }
                    catch (Exception ex) when (ex is IOException or System.Net.Sockets.SocketException or Microsoft.AspNetCore.Connections.AddressInUseException)
                    {
                        portBindCollision = true;
                    }
                }
            });

            try
            {
                Dictionary<string, string?> pollutedEnv = new()
                {
                    [ProtocolConsts.ENV_SERVER_BIN] = fakeDaemonScript,
                    [ProtocolConsts.ENV_PASEO_AGENT_ID] = "paseo-polluted-agent",
                    [ProtocolConsts.ENV_PASEO_WORKSPACE_ID] = "paseo-polluted-ws",
                    ["PASEO_EXTRA_VAR"] = "should-be-cleared",
                    [ProtocolConsts.ENV_TASK_ID] = "777",
                    [ProtocolConsts.ENV_REPO_ID] = "polluted-repo",
                    [ProtocolConsts.ENV_ROLE] = "worker",
                    [ProtocolConsts.ENV_TOOL_PROFILE] = "worker"
                };

                Task<CliRunResult>[] concurrentCalls = Enumerable.Range(0, 4)
                    .Select(_ => RunCliAsync(["status", "--no-sync-env"], targetBaseUrl, attemptHome, extraEnv: pollutedEnv))
                    .ToArray();

                CliRunResult[] results = await Task.WhenAll(concurrentCalls);
                watcherCts.Cancel();
                try
                {
                    await serverBringupTask;
                }
                catch (OperationCanceledException)
                {
                    // 正常取消退出
                }

                if (portBindCollision && portAttempt < 2)
                {
                    continue;
                }

                foreach (CliRunResult r in results)
                {
                    Assert.Equal(CliExitCodes.Success, r.ExitCode);
                    Assert.Contains("boot-autostart-1", r.StdOut);
                }

                Assert.True(File.Exists(launchLog), "至少应触发 1 次守护进程拉起。");
                string launchText = await TestCliStubHelper.ReadAllTextSharedAsync(launchLog, Encoding.UTF8);
                string[] launchLines = launchText
                    .Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries)
                    .Where(static l => !string.IsNullOrWhiteSpace(l))
                    .ToArray();
                Assert.Single(launchLines);

                Assert.True(File.Exists(envDump), "假守护进程应写出其继承到的环境变量快照。");
                string dumpedEnv = await TestCliStubHelper.ReadAllTextSharedAsync(envDump, Encoding.UTF8);
                Assert.DoesNotContain("paseo-polluted-agent", dumpedEnv);
                Assert.DoesNotContain("paseo-polluted-ws", dumpedEnv);
                Assert.DoesNotContain("should-be-cleared", dumpedEnv);
                Assert.DoesNotContain("TASK=777", dumpedEnv);
                Assert.DoesNotContain("REPO=polluted-repo", dumpedEnv);
                Assert.DoesNotContain("ROLE=worker", dumpedEnv);
                Assert.DoesNotContain("PROFILE=worker", dumpedEnv);
                break;
            }
            finally
            {
                watcherCts.Cancel();
                try
                {
                    await serverBringupTask;
                }
                catch (OperationCanceledException)
                {
                    // 忽略取消异常
                }

                if (serverStarted)
                {
                    await prebuiltSrv.StopAsync();
                }

                await prebuiltSrv.DisposeAsync();
            }
        }
    }

    // 行为: Antigravity 顺带同步使用 SHA-256 哈希缓存实现稳态 0 额外 RTT（不明文存 token）、BootId 变更自动重同步、Paseo 防劫持拦截、--hook-mode 1.5s 硬超时恒返 {} 退出码 0
    [Fact]
    public async Task Cli_AntigravityPiggybackSync_HashCache_BootIdDrift_PaseoGuard_AndHookMode()
    {
        string userHome = Path.Combine(_tempRoot, "home-sync");
        Directory.CreateDirectory(userHome);
        int handshakeCount = 0;
        string currentBootId = "boot-alpha";

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        WebApplication app = builder.Build();

        app.MapGet(ProtocolConsts.ROUTE_SYSTEM_STATUS, (HttpContext ctx) =>
        {
            ctx.Response.Headers[ProtocolConsts.HEADER_BOOT_ID] = currentBootId;
            return Results.Json(new { bootId = currentBootId, version = "0.7.0-test", serverUrl = app.Urls.First() });
        });

        app.MapPost(ProtocolConsts.ROUTE_ANTIGRAVITY_HANDSHAKE, (HttpContext ctx) =>
        {
            Interlocked.Increment(ref handshakeCount);
            ctx.Response.Headers[ProtocolConsts.HEADER_BOOT_ID] = currentBootId;
            return Results.Ok(new { ok = true });
        });

        await app.StartAsync();
        try
        {
            string baseUrl = app.Urls.First();
            const string secretToken = "ag-super-secret-csrf-token-998877";
            Dictionary<string, string?> agEnv = new()
            {
                [ProtocolConsts.ENV_ANTIGRAVITY_LS_ADDRESS] = "http://127.0.0.1:42424",
                [ProtocolConsts.ENV_ANTIGRAVITY_CSRF_TOKEN] = secretToken,
                [ProtocolConsts.ENV_ANTIGRAVITY_PROJECT_ID] = "proj-1",
                // 确保隔离宿主机可能存在的 Paseo 变量
                [ProtocolConsts.ENV_PASEO_AGENT_ID] = null,
                [ProtocolConsts.ENV_PASEO_WORKSPACE_ID] = null
            };

            // 1) 首次调用触发 1 次顺带同步，缓存文件仅存单向 SHA-256 哈希，绝不明文落盘 csrfToken
            CliRunResult first = await RunCliAsync(["status"], baseUrl, userHome, extraEnv: agEnv);
            Assert.Equal(CliExitCodes.Success, first.ExitCode);
            Assert.Equal(1, handshakeCount);

            string cachePath = Path.Combine(userHome, ProtocolConsts.AG_ENV_SYNC_CACHE_FILE_NAME);
            Assert.True(File.Exists(cachePath));
            string cacheRaw = File.ReadAllText(cachePath, Encoding.UTF8);
            Assert.DoesNotContain(secretToken, cacheRaw);
            Assert.Contains("boot-alpha", cacheRaw);

            // 2) 稳态二次调用：缓存命中 -> 0 额外 RTT
            CliRunResult second = await RunCliAsync(["status"], baseUrl, userHome, extraEnv: agEnv);
            Assert.Equal(CliExitCodes.Success, second.ExitCode);
            Assert.Equal(1, handshakeCount);

            // 3) 服务端重启导致 X-AgentBoard-Boot-Id 变更 -> 自动触发重同步
            currentBootId = "boot-beta";
            CliRunResult third = await RunCliAsync(["status"], baseUrl, userHome, extraEnv: agEnv);
            Assert.Equal(CliExitCodes.Success, third.ExitCode);
            Assert.Equal(2, handshakeCount);
            Assert.Contains("boot-beta", File.ReadAllText(cachePath, Encoding.UTF8));

            // 4) Paseo 防劫持守卫：PASEO_AGENT_ID 非空且未加 --force 时严禁自动同步覆盖
            Dictionary<string, string?> paseoEnv = new(agEnv)
            {
                [ProtocolConsts.ENV_ANTIGRAVITY_CSRF_TOKEN] = "different-token-should-not-sync",
                [ProtocolConsts.ENV_PASEO_AGENT_ID] = "paseo-child-agent-1"
            };
            CliRunResult guarded = await RunCliAsync(["sync-env"], baseUrl, userHome, extraEnv: paseoEnv);
            Assert.Equal(CliExitCodes.Success, guarded.ExitCode);
            Assert.Contains("skipped_paseo_guard", guarded.StdOut);
            Assert.Equal(2, handshakeCount);

            // 显式 --force 允许突破防劫持守卫
            CliRunResult forced = await RunCliAsync(["sync-env", "--force"], baseUrl, userHome, extraEnv: paseoEnv);
            Assert.Equal(CliExitCodes.Success, forced.ExitCode);
            Assert.Equal(3, handshakeCount);
        }
        finally
        {
            await app.StopAsync();
            await app.DisposeAsync();
        }

        // 5) --hook-mode 面对卡死服务端（25s 慢桩）硬超时 <= 1.5s，恒输出 {} 且退出码 0（12s 上限容纳 2 核 CI 冷启动同时 100% 检出阻塞）
        WebApplicationBuilder slowBuilder = WebApplication.CreateBuilder();
        slowBuilder.WebHost.UseUrls("http://127.0.0.1:0");
        slowBuilder.Logging.ClearProviders();
        WebApplication slowApp = slowBuilder.Build();
        slowApp.MapGet(ProtocolConsts.ROUTE_SYSTEM_STATUS, async (CancellationToken ct) =>
        {
            await Task.Delay(TimeSpan.FromSeconds(25), ct);
            return Results.Ok(new { bootId = "slow" });
        });
        await slowApp.StartAsync();
        try
        {
            Dictionary<string, string?> hookEnv = new()
            {
                [ProtocolConsts.ENV_ANTIGRAVITY_LS_ADDRESS] = "http://127.0.0.1:42424",
                [ProtocolConsts.ENV_ANTIGRAVITY_CSRF_TOKEN] = "hook-token",
                [ProtocolConsts.ENV_PASEO_AGENT_ID] = null,
                [ProtocolConsts.ENV_PASEO_WORKSPACE_ID] = null
            };

            Stopwatch sw = Stopwatch.StartNew();
            CliRunResult hookRes = await RunCliAsync(["sync-env", "--hook-mode"], slowApp.Urls.First(), userHome, extraEnv: hookEnv);
            sw.Stop();

            Assert.Equal(CliExitCodes.Success, hookRes.ExitCode);
            Assert.Equal("{}", hookRes.StdOut.Trim());
            Assert.True(sw.Elapsed < TimeSpan.FromSeconds(12), $"--hook-mode 应在硬超时内快速退出（慢桩 25s），实际耗时={sw.Elapsed.TotalSeconds:F2}s");
        }
        finally
        {
            await slowApp.StopAsync();
            await slowApp.DisposeAsync();
        }
    }

    private string CreateFakeDaemonScript(string name, string launchLogPath, string? envDumpFile, string? triggerFile)
    {
        if (OperatingSystem.IsWindows())
        {
            string scriptPath = Path.Combine(_tempRoot, $"{name}.cmd");
            StringBuilder sb = new();
            sb.AppendLine("@echo off");
            sb.AppendLine($"echo LAUNCHED %* >> \"{launchLogPath}\"");
            if (!string.IsNullOrWhiteSpace(envDumpFile))
            {
                sb.AppendLine("(");
                sb.AppendLine("echo PASEO_AGENT=%PASEO_AGENT_ID%");
                sb.AppendLine("echo PASEO_WS=%PASEO_WORKSPACE_ID%");
                sb.AppendLine("echo PASEO_EXTRA=%PASEO_EXTRA_VAR%");
                sb.AppendLine("echo TASK=%AGENTBOARD_TASK_ID%");
                sb.AppendLine("echo REPO=%AGENTBOARD_REPO_ID%");
                sb.AppendLine("echo ROLE=%AGENTBOARD_ROLE%");
                sb.AppendLine("echo PROFILE=%AGENTBOARD_TOOL_PROFILE%");
                sb.AppendLine($") > \"{envDumpFile}.tmp\"");
                sb.AppendLine($"move /Y \"{envDumpFile}.tmp\" \"{envDumpFile}\" >nul");
            }

            if (!string.IsNullOrWhiteSpace(triggerFile))
            {
                sb.AppendLine($"echo READY > \"{triggerFile}.tmp\"");
                sb.AppendLine($"move /Y \"{triggerFile}.tmp\" \"{triggerFile}\" >nul");
            }

            sb.AppendLine("exit /b 0");
            File.WriteAllText(scriptPath, sb.ToString(), new UTF8Encoding(false));
            return scriptPath;
        }
        else
        {
            string scriptPath = Path.Combine(_tempRoot, $"{name}.sh");
            StringBuilder sb = new();
            sb.AppendLine("#!/bin/sh");
            sb.AppendLine($"echo \"LAUNCHED $*\" >> \"{launchLogPath}\"");
            if (!string.IsNullOrWhiteSpace(envDumpFile))
            {
                sb.AppendLine("{");
                sb.AppendLine("echo \"PASEO_AGENT=$PASEO_AGENT_ID\"");
                sb.AppendLine("echo \"PASEO_WS=$PASEO_WORKSPACE_ID\"");
                sb.AppendLine("echo \"PASEO_EXTRA=$PASEO_EXTRA_VAR\"");
                sb.AppendLine("echo \"TASK=$AGENTBOARD_TASK_ID\"");
                sb.AppendLine("echo \"REPO=$AGENTBOARD_REPO_ID\"");
                sb.AppendLine("echo \"ROLE=$AGENTBOARD_ROLE\"");
                sb.AppendLine("echo \"PROFILE=$AGENTBOARD_TOOL_PROFILE\"");
                sb.AppendLine($"}} > \"{envDumpFile}.tmp\"");
                sb.AppendLine($"mv -f \"{envDumpFile}.tmp\" \"{envDumpFile}\"");
            }

            if (!string.IsNullOrWhiteSpace(triggerFile))
            {
                sb.AppendLine($"echo READY > \"{triggerFile}.tmp\"");
                sb.AppendLine($"mv -f \"{triggerFile}.tmp\" \"{triggerFile}\"");
            }

            File.WriteAllText(scriptPath, sb.ToString(), new UTF8Encoding(false));
            File.SetUnixFileMode(scriptPath, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
            return scriptPath;
        }
    }

    private static string ResolveCliExecutablePath()
    {
        string baseDir = AppContext.BaseDirectory;
        string exeName = OperatingSystem.IsWindows() ? "agentboard.exe" : "agentboard";
        string besideTest = Path.Combine(baseDir, exeName);
        if (File.Exists(besideTest))
        {
            return besideTest;
        }

        string dllBesideTest = Path.Combine(baseDir, "agentboard.dll");
        if (File.Exists(dllBesideTest))
        {
            return dllBesideTest;
        }

        throw new FileNotFoundException($"无法在测试输出目录找到已构建的 {exeName} 或 agentboard.dll：{baseDir}");
    }

    private sealed record CliRunResult(int ExitCode, string StdOut, string StdErr);

    private static async Task<CliRunResult> RunCliAsync(
        IReadOnlyList<string> args,
        string serverUrl,
        string userHome,
        string? workingDirectory = null,
        string? stdinText = null,
        IDictionary<string, string?>? extraEnv = null)
    {
        string cliBin = ResolveCliExecutablePath();
        bool viaDotnet = cliBin.EndsWith(".dll", StringComparison.OrdinalIgnoreCase);

        ProcessStartInfo psi = new()
        {
            FileName = viaDotnet ? "dotnet" : cliBin,
            WorkingDirectory = string.IsNullOrWhiteSpace(workingDirectory) ? AppContext.BaseDirectory : workingDirectory,
            UseShellExecute = false,
            CreateNoWindow = true,
            RedirectStandardInput = stdinText is not null,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            StandardOutputEncoding = Encoding.UTF8,
            StandardErrorEncoding = Encoding.UTF8
        };
        if (stdinText is not null)
        {
            psi.StandardInputEncoding = new UTF8Encoding(encoderShouldEmitUTF8Identifier: false);
        }

        if (viaDotnet)
        {
            psi.ArgumentList.Add(cliBin);
        }

        foreach (string arg in args)
        {
            psi.ArgumentList.Add(arg);
        }

        // 显式隔离测试进程环境变量，避免继承外部宿主的 AGENTBOARD_* / PASEO_* / ANTIGRAVITY_* 干扰断言
        string[] cleanKeys =
        [
            ProtocolConsts.ENV_REPO_ID,
            ProtocolConsts.ENV_TASK_ID,
            ProtocolConsts.ENV_SESSION_ID,
            ProtocolConsts.ENV_ROLE,
            ProtocolConsts.ENV_TOOL_PROFILE,
            ProtocolConsts.ENV_SERVER_BIN,
            ProtocolConsts.ENV_PASEO_AGENT_ID,
            ProtocolConsts.ENV_PASEO_WORKSPACE_ID,
            ProtocolConsts.ENV_PASEO_AGENT_CWD,
            ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID,
            ProtocolConsts.ENV_ANTIGRAVITY_ROOT_CONVERSATION_ID,
            ProtocolConsts.ENV_ANTIGRAVITY_LS_ADDRESS,
            ProtocolConsts.ENV_ANTIGRAVITY_CSRF_TOKEN,
            ProtocolConsts.ENV_ANTIGRAVITY_PROJECT_ID
        ];
        foreach (string key in cleanKeys)
        {
            psi.Environment.Remove(key);
        }

        psi.Environment[ProtocolConsts.ENV_SERVER_URL] = serverUrl;
        psi.Environment[ProtocolConsts.ENV_USER_HOME] = userHome;

        if (extraEnv is not null)
        {
            foreach (KeyValuePair<string, string?> kv in extraEnv)
            {
                if (kv.Value is null)
                {
                    psi.Environment.Remove(kv.Key);
                }
                else
                {
                    psi.Environment[kv.Key] = kv.Value;
                }
            }
        }

        TestAsyncWaitHelper.ProcessRunResult runResult = await TestAsyncWaitHelper.RunProcessWithTimeoutAsync(
            psi,
            timeout: TimeSpan.FromSeconds(30),
            standardInput: stdinText);
        if (runResult.TimedOut)
        {
            throw new TimeoutException($"CLI 进程执行超时（30s）：{psi.FileName} {string.Join(' ', args)}");
        }

        return new CliRunResult(runResult.ExitCode, runResult.StandardOutput, runResult.StandardError);
    }

    private static int GetFreeTcpPort()
    {
        using TcpListener listener = new(IPAddress.Loopback, 0);
        listener.Start();
        return ((IPEndPoint)listener.LocalEndpoint).Port;
    }

    // 行为: AgentBoard/CLI空格布尔标志不反转且角色只收窄绝不提权且file-delete与Windows引号转义正确
    [Fact]
    public async Task CliAuditFixes_BoolFlagsRoleNarrowingAndWindowsQuoting_WorkEndToEnd()
    {
        // 1) ServerAutoStarter.QuoteWindowsArg 标准 CommandLineToArgvW 转义（保留含空格路径与 UNC 路径反斜杠）
        Assert.Equal("\"C:\\Users\\My Name\\.agentboard\"", ServerAutoStarter.QuoteWindowsArg(@"C:\Users\My Name\.agentboard"));
        Assert.Equal("\"\\\\server\\share\\my home\"", ServerAutoStarter.QuoteWindowsArg(@"\\server\share\my home"));
        Assert.Equal("\"C:\\path with space\\\\\"", ServerAutoStarter.QuoteWindowsArg(@"C:\path with space\"));

        string userHome = Path.Combine(_tempRoot, "home-audit-fixes");
        Directory.CreateDirectory(userHome);
        string repoRoot = Path.Combine(_tempRoot, "repo-audit-fixes");
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "# Audit Fixes\n", new UTF8Encoding(false));

        await using FullTestServerHost host = await StartFullTestHostAsync(userHome);
        await host.Manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "AuditFixesRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        // 2) 空格分隔布尔标志：--auto-merge false --publish false 不得静默反转为 true
        CliRunResult createRes = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "task", "create",
                "--title", "Draft Parent",
                "--execution-mode", "PlanOnly",
                "--auto-merge", "false",
                "--publish", "false"
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot);
        Assert.Equal(CliExitCodes.Success, createRes.ExitCode);
        using JsonDocument createDoc = JsonDocument.Parse(createRes.StdOut);
        JsonElement createdTask = createDoc.RootElement.GetProperty("data");
        long parentId = createdTask.GetProperty("id").GetInt64();
        Assert.Equal("Draft", createdTask.GetProperty("status").GetString());
        Assert.False(createdTask.GetProperty("autoMerge").GetBoolean());

        // 3) 位置参数前导 # 容错（如 #1）
        CliRunResult getByHashRes = await RunCliAsync(
            ["--no-auto-start", "--no-sync-env", "task", "get", $"#{parentId}"],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot);
        Assert.Equal(CliExitCodes.Success, getByHashRes.ExitCode);

        // 4) CLI 角色只收窄绝不提权：环境变量 AGENTBOARD_ROLE=worker 时，传入 --role ops 仍须被拒绝 (exit=5)
        CliRunResult escalateRes = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "--role", "ops",
                "task", "create", "--title", "Should Be Denied"
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot,
            extraEnv: new Dictionary<string, string?>
            {
                [ProtocolConsts.ENV_ROLE] = ProtocolConsts.ROLE_WORKER
            });
        Assert.Equal(CliExitCodes.Forbidden, escalateRes.ExitCode);

        // 5) file write 支持 --mark-walkthrough 别名，且 file delete <taskId> --path <rel> 不受 AGENTBOARD_TASK_ID 错位误删
        CliRunResult createOtherRes = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "task", "create", "--title", "Other Task", "--publish", "false"
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot);
        Assert.Equal(CliExitCodes.Success, createOtherRes.ExitCode);
        long otherTaskId = JsonDocument.Parse(createOtherRes.StdOut).RootElement.GetProperty("data").GetProperty("id").GetInt64();

        CliRunResult writeParent = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "file", "write", parentId.ToString(CultureInfo.InvariantCulture),
                "--relative-path", "notes.md", "--content", "parent-note", "--mark-walkthrough"
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot);
        Assert.Equal(CliExitCodes.Success, writeParent.ExitCode);

        CliRunResult writeOther = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "file", "write", otherTaskId.ToString(CultureInfo.InvariantCulture),
                "--relative-path", "notes.md", "--content", "other-note"
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot);
        Assert.Equal(CliExitCodes.Success, writeOther.ExitCode);

        CliRunResult delParent = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "file", "delete", parentId.ToString(CultureInfo.InvariantCulture), "--path", "notes.md"
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot,
            extraEnv: new Dictionary<string, string?>
            {
                [ProtocolConsts.ENV_TASK_ID] = otherTaskId.ToString(CultureInfo.InvariantCulture)
            });
        Assert.Equal(CliExitCodes.Success, delParent.ExitCode);

        // 确认 otherTaskId 的 notes.md 完好无损，未被误删
        CliRunResult readOther = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "file", "read", otherTaskId.ToString(CultureInfo.InvariantCulture), "--path", "notes.md"
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot);
        Assert.Equal(CliExitCodes.Success, readOther.ExitCode);
        Assert.Contains("other-note", readOther.StdOut, StringComparison.Ordinal);
    }

    // 行为: AgentBoard/kb list 与 wf 只读动作返回 stateChanged=false，且 wf lesson-lifecycle/promote-lesson/retire-lesson CLI 闭环与角色边界正确
    [Fact]
    public async Task CliReadOnlyStateChanged_AndWorkflowLessonLifecycleSubcommands_WorkEndToEnd()
    {
        string userHome = Path.Combine(_tempRoot, "home-t1-cli");
        Directory.CreateDirectory(userHome);
        string repoRoot = Path.Combine(_tempRoot, "repo-t1-cli");
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "# T1 CLI\n", new UTF8Encoding(false));

        await using FullTestServerHost host = await StartFullTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "T1CliRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);
        RepoLesson lessonA = ctx.KnowledgeService.RecordLesson(new RecordRepoLessonRequest
        {
            Title = "Lesson Promote Target",
            Content = "Use ProtocolConsts for shared wire constants",
            Category = "architecture"
        });
        RepoLesson lessonB = ctx.KnowledgeService.RecordLesson(new RecordRepoLessonRequest
        {
            Title = "Lesson Retire Target",
            Content = "Outdated workaround no longer needed",
            Category = "general"
        });

        // 1) agentboard kb list -> stateChanged == false（修复 list_lessons 动作名漂移）
        CliRunResult kbListRes = await RunCliAsync(
            ["--no-auto-start", "--no-sync-env", "kb", "list"],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot);
        Assert.Equal(CliExitCodes.Success, kbListRes.ExitCode);
        using (JsonDocument kbDoc = JsonDocument.Parse(kbListRes.StdOut))
        {
            Assert.True(kbDoc.RootElement.GetProperty("ok").GetBoolean());
            Assert.False(kbDoc.RootElement.GetProperty("meta").GetProperty("stateChanged").GetBoolean());
        }

        // 2) agentboard wf skills / wf preview / wf lesson-lifecycle（只读） -> stateChanged == false
        CliRunResult wfSkillsRes = await RunCliAsync(
            ["--no-auto-start", "--no-sync-env", "wf", "skills"],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot);
        Assert.Equal(CliExitCodes.Success, wfSkillsRes.ExitCode);
        using (JsonDocument skillsDoc = JsonDocument.Parse(wfSkillsRes.StdOut))
        {
            Assert.False(skillsDoc.RootElement.GetProperty("meta").GetProperty("stateChanged").GetBoolean());
        }

        CliRunResult wfLifecycleRes = await RunCliAsync(
            ["--no-auto-start", "--no-sync-env", "wf", "lesson-lifecycle"],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot);
        Assert.Equal(CliExitCodes.Success, wfLifecycleRes.ExitCode);
        using (JsonDocument lifecycleDoc = JsonDocument.Parse(wfLifecycleRes.StdOut))
        {
            Assert.True(lifecycleDoc.RootElement.GetProperty("ok").GetBoolean());
            Assert.False(lifecycleDoc.RootElement.GetProperty("meta").GetProperty("stateChanged").GetBoolean());
            Assert.Equal(2, lifecycleDoc.RootElement.GetProperty("data").GetProperty("report").GetProperty("totalLessons").GetInt32());
        }

        // 3) agentboard wf promote-lesson / wf retire-lesson 正常推进状态并标记 stateChanged == true
        CliRunResult promoteRes = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "wf", "promote-lesson", lessonA.Id.ToString(CultureInfo.InvariantCulture),
                "--target-ref", "repo:.agentboard/skills/protocol-consts/SKILL.md"
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot);
        Assert.Equal(CliExitCodes.Success, promoteRes.ExitCode);
        using (JsonDocument promoteDoc = JsonDocument.Parse(promoteRes.StdOut))
        {
            Assert.True(promoteDoc.RootElement.GetProperty("meta").GetProperty("stateChanged").GetBoolean());
            JsonElement stats = promoteDoc.RootElement.GetProperty("data").GetProperty("stats");
            Assert.Equal(LessonLifecycleStatuses.Promoted, stats.GetProperty("lifecycleStatus").GetString());
            Assert.Equal("repo:.agentboard/skills/protocol-consts/SKILL.md", stats.GetProperty("promotedTargetRef").GetString());
        }

        CliRunResult retireRes = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "wf", "retire-lesson", lessonB.Id.ToString(CultureInfo.InvariantCulture)
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot);
        Assert.Equal(CliExitCodes.Success, retireRes.ExitCode);
        using (JsonDocument retireDoc = JsonDocument.Parse(retireRes.StdOut))
        {
            Assert.True(retireDoc.RootElement.GetProperty("meta").GetProperty("stateChanged").GetBoolean());
            Assert.Equal(
                LessonLifecycleStatuses.Retired,
                retireDoc.RootElement.GetProperty("data").GetProperty("stats").GetProperty("lifecycleStatus").GetString());
        }

        // 4) worker 角色无权调用 wf lesson-lifecycle / promote-lesson / retire-lesson
        CliRunResult workerDenied = await RunCliAsync(
            ["--no-auto-start", "--no-sync-env", "--role", "worker", "wf", "lesson-lifecycle"],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot);
        Assert.Equal(CliExitCodes.Forbidden, workerDenied.ExitCode);
    }

    // 行为: CLI gov approve-expand 不以目标 taskId 覆写调用方身份；已切至独立执行会话的 SourceDesign 会话可代用户审批，活动施工会话及伪造 fromTaskId 仍被阻断
    [Fact]
    public async Task Cli_GovApproveExpand_PreservesCallerIdentity_AndHandlesSupersededSourceDesign()
    {
        string userHome = Path.Combine(_tempRoot, "home-gov-caller");
        string repoRoot = Path.Combine(_tempRoot, "repo-gov-caller");
        Directory.CreateDirectory(Path.Combine(repoRoot, "Src"));
        Directory.CreateDirectory(Path.Combine(repoRoot, "Docs"));
        Directory.CreateDirectory(Path.Combine(repoRoot, "Tools"));
        File.WriteAllText(Path.Combine(repoRoot, "Src", "A.cs"), "class A {}\n", new UTF8Encoding(false));
        File.WriteAllText(Path.Combine(repoRoot, "Src", "B.cs"), "class B {}\n", new UTF8Encoding(false));
        File.WriteAllText(Path.Combine(repoRoot, "Docs", "Guide.md"), "# Guide\n", new UTF8Encoding(false));
        File.WriteAllText(Path.Combine(repoRoot, "Tools", "Check.ps1"), "# check\n", new UTF8Encoding(false));

        await using FullTestServerHost host = await StartFullTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "GovCallerRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositoryContext ctx = host.Manager.TryGetContext(repo.Id)!;
        Assert.False(ctx.Config.AllowAgentSelfExpandScope);

        // 1) 无绑定编排 CLI 审批顶层工单扩范围：不得因位置参数 taskId 被误判为自批
        TaskItem root1 = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "RootUnboundApprove",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = true
        });
        (TaskScopeRevision rev1, _, _) = ctx.GovernanceService.RequestExpandScope(root1.Id, ["Docs/**"], "补充文档");
        Assert.Equal(Enum_ScopeRevisionStatus.Pending, rev1.Status);

        CliRunResult unboundApprove = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "--repo", repo.Id,
                "gov", "approve-expand", root1.Id.ToString(CultureInfo.InvariantCulture),
                "--pending-revision-id", rev1.Id.ToString(CultureInfo.InvariantCulture),
                "--approval-text", "用户已在终端确认批准 Docs/**"
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot,
            extraEnv: new Dictionary<string, string?>
            {
                [ProtocolConsts.ENV_TASK_ID] = "",
                [ProtocolConsts.ENV_SESSION_ID] = "",
                [ProtocolConsts.ENV_PASEO_AGENT_ID] = "",
                [ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID] = ""
            });
        Assert.Equal(CliExitCodes.Success, unboundApprove.ExitCode);
        using (JsonDocument doc1 = JsonDocument.Parse(unboundApprove.StdOut))
        {
            Assert.True(doc1.RootElement.GetProperty("ok").GetBoolean());
            Assert.Equal(
                ProtocolConsts.CHANNEL_APPROVAL_SOURCE_CLI,
                doc1.RootElement.GetProperty("data").GetProperty("revision").GetProperty("approvalSource").GetString());
        }

        // 2) 原设计会话（SourceDesign）：等待阶段仍绑定父单；一旦拉起独立收尾主会话后不再被误判为施工会话，可代用户审批
        TaskItem root2 = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "RootSourceDesignApprove",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = false
        });
        ctx.BoardService.RegisterSourceSessionForWrapUp(
            root2.Id,
            "sess-design-origin",
            "DesignChat",
            AdapterConsts.ADAPTER_ANTIGRAVITY,
            out string? designOriginToken,
            out _);
        Assert.False(string.IsNullOrWhiteSpace(designOriginToken));
        ctx.BoardService.PublishTask(root2.Id);
        Assert.Equal(root2.Id, ctx.TryResolveTaskIdBySessionOrWorkspace("sess-design-origin", cwd: null));

        // 拉起独立执行会话（模拟 [#P][收尾]）
        Assert.NotNull(ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == root2.Id));
        ctx.BoardService.BindExecutionContext(root2.Id, "sess-wrapup-worker", "[收尾]", null, null, null, AdapterConsts.ADAPTER_PASEO);
        Assert.Null(ctx.TryResolveTaskIdBySessionOrWorkspace("sess-design-origin", cwd: null));
        Assert.Equal(root2.Id, ctx.TryResolveTaskIdBySessionOrWorkspace("sess-wrapup-worker", cwd: null));

        (TaskScopeRevision rev2, _, _) = ctx.GovernanceService.RequestExpandScope(root2.Id, ["Tools/**"], "R1 审计整改");
        CliRunResult sourceDesignApprove = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "--repo", repo.Id,
                "gov", "approve-expand", root2.Id.ToString(CultureInfo.InvariantCulture),
                "--pending-revision-id", rev2.Id.ToString(CultureInfo.InvariantCulture),
                "--approval-text", "原设计会话经用户授权批准 R1 审计整改范围"
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot,
            extraEnv: new Dictionary<string, string?>
            {
                [ProtocolConsts.ENV_TASK_ID] = "",
                [ProtocolConsts.ENV_SESSION_ID] = "sess-design-origin",
                [ProtocolConsts.ENV_ORCHESTRATOR_TOKEN] = designOriginToken,
                [ProtocolConsts.ENV_PASEO_AGENT_ID] = "",
                [ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID] = ""
            });
        Assert.Equal(CliExitCodes.Success, sourceDesignApprove.ExitCode);
        using (JsonDocument doc2 = JsonDocument.Parse(sourceDesignApprove.StdOut))
        {
            Assert.True(doc2.RootElement.GetProperty("ok").GetBoolean());
            Assert.Equal(
                "orchestrator:creator_session:sess-design-origin",
                doc2.RootElement.GetProperty("data").GetProperty("revision").GetProperty("approvalSource").GetString());
        }

        // 3) 活动施工主会话（sess-wrapup-worker）试图自批（即使伪造 --from-task-id 99999）必须仍被严禁拦截
        (TaskScopeRevision rev3, _, _) = ctx.GovernanceService.RequestExpandScope(root2.Id, ["Src/B.cs"], "worker self-expand attempt");
        CliRunResult workerSelfApprove = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "--repo", repo.Id,
                "gov", "approve-expand", root2.Id.ToString(CultureInfo.InvariantCulture),
                "--pending-revision-id", rev3.Id.ToString(CultureInfo.InvariantCulture),
                "--from-task-id", "99999",
                "--approval-text", "spoofed self approval"
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot,
            extraEnv: new Dictionary<string, string?>
            {
                [ProtocolConsts.ENV_TASK_ID] = "",
                [ProtocolConsts.ENV_SESSION_ID] = "sess-wrapup-worker",
                [ProtocolConsts.ENV_ORCHESTRATOR_TOKEN] = "",
                [ProtocolConsts.ENV_PASEO_AGENT_ID] = "",
                [ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID] = ""
            });
        Assert.Equal(CliExitCodes.Forbidden, workerSelfApprove.ExitCode);
        Assert.Contains(CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN, workerSelfApprove.StdOut + workerSelfApprove.StdErr, StringComparison.Ordinal);

        // 4) 绑定父单的 CLI 审批子单时省略 --from-task-id，必须保留父单绑定身份而非被子单 ID 覆盖
        TaskItem parentTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "ParentOrchestrator",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        TaskItem childTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "ChildWorker",
            ParentTaskId = parentTask.Id,
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = true
        });
        (TaskScopeRevision revChild, _, _) = ctx.GovernanceService.RequestExpandScope(childTask.Id, ["Src/B.cs"], "需要联动修改 B.cs");
        CliRunResult parentApproveChild = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "--repo", repo.Id,
                "gov", "approve-expand", childTask.Id.ToString(CultureInfo.InvariantCulture),
                "--pending-revision-id", revChild.Id.ToString(CultureInfo.InvariantCulture),
                "--approval-text", "父单裁决批准修改 Src/B.cs"
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot,
            extraEnv: new Dictionary<string, string?>
            {
                [ProtocolConsts.ENV_TASK_ID] = parentTask.Id.ToString(CultureInfo.InvariantCulture),
                [ProtocolConsts.ENV_SESSION_ID] = "",
                [ProtocolConsts.ENV_PASEO_AGENT_ID] = "",
                [ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID] = ""
            });
        Assert.Equal(CliExitCodes.Success, parentApproveChild.ExitCode);
        using (JsonDocument docChild = JsonDocument.Parse(parentApproveChild.StdOut))
        {
            Assert.True(docChild.RootElement.GetProperty("ok").GetBoolean());
            JsonElement revEl = docChild.RootElement.GetProperty("data").GetProperty("revision");
            Assert.Equal($"agent:parent_task:{parentTask.Id}", revEl.GetProperty("approvalSource").GetString());
            Assert.Equal($"task:#{parentTask.Id}", revEl.GetProperty("approvedBy").GetString());
        }

        // 5) WakeBoundSession 模式下原会话直接作为主会话运行时（task.SessionId == sessionId），仍严禁自批
        TaskItem wakeTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "WakeBoundSelfTask",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = false
        });
        ctx.BoardService.BindWaitingSession(wakeTask.Id, "sess-wake-primary", "WakeChat", AdapterConsts.ADAPTER_ANTIGRAVITY);
        ctx.BoardService.PublishTask(wakeTask.Id);
        Assert.Equal(wakeTask.Id, ctx.TryResolveTaskIdBySessionOrWorkspace("sess-wake-primary", cwd: null));
        (TaskScopeRevision revWake, _, _) = ctx.GovernanceService.RequestExpandScope(wakeTask.Id, ["Src/B.cs"], "wake self attempt");
        CliRunResult wakeSelfApprove = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "--repo", repo.Id,
                "gov", "approve-expand", wakeTask.Id.ToString(CultureInfo.InvariantCulture),
                "--pending-revision-id", revWake.Id.ToString(CultureInfo.InvariantCulture),
                "--approval-text", "wake primary self approve"
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: repoRoot,
            extraEnv: new Dictionary<string, string?>
            {
                [ProtocolConsts.ENV_TASK_ID] = "",
                [ProtocolConsts.ENV_SESSION_ID] = "sess-wake-primary",
                [ProtocolConsts.ENV_PASEO_AGENT_ID] = "",
                [ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID] = ""
            });
        Assert.Equal(CliExitCodes.Forbidden, wakeSelfApprove.ExitCode);
        Assert.Contains(CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN, wakeSelfApprove.StdOut + wakeSelfApprove.StdErr, StringComparison.Ordinal);
    }

    private static async Task<FullTestServerHost> StartFullTestHostAsync(string userHome)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubHarnessAdapter()]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        IProcessRunner processRunner = new ProcessRunner();
        ILoggerFactory loggerFactory = NullLoggerFactory.Instance;

        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, processRunner, logStore, loggerFactory);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        builder.Services.AddHttpClient();
        builder.Services.AddSingleton(userConfigStore);
        builder.Services.AddSingleton(notifier);
        builder.Services.AddSingleton(processRunner);
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(sp => new UpdateService(
            userConfigStore,
            manager,
            sp.GetRequiredService<IHttpClientFactory>(),
            processRunner,
            notifier,
            NullLogger<UpdateService>.Instance));
        builder.Services.AddSingleton(sp => new MultiRepoMcpDispatcher(
            manager,
            NullLogger<MultiRepoMcpDispatcher>.Instance,
            updateService: sp.GetRequiredService<UpdateService>(),
            defaultMcpMode: McpExposureMode.UiOnly));

        WebApplication app = builder.Build();
        app.MapCliApi();
        app.MapAttachmentApi();
        await app.StartAsync();

        return new FullTestServerHost(app, manager);
    }

    private sealed class FullTestServerHost(WebApplication app, BoardRepositoryManager manager) : IAsyncDisposable
    {
        public BoardRepositoryManager Manager => manager;
        public string BaseUrl => app.Urls.First();

        public async ValueTask DisposeAsync()
        {
            await app.StopAsync();
            await app.DisposeAsync();
            await manager.DisposeAsync();
        }
    }

    private sealed class StubHarnessAdapter : IHarnessAdapter
    {
        public string Name => AdapterConsts.ADAPTER_PASEO;
        public bool IsAvailable => true;
        public string StatusSummary => "Stub available";
        public string BuildSessionOpenHint(string sessionId) => $"stub:{sessionId}";
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = $"stub-{Guid.NewGuid():N}", SessionTitle = request.SessionTitle });
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
    }
}
