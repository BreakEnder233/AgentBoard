using System.Collections.Concurrent;
using System.Net;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Cli;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class V013CrossEndProtocolAndAuthTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public V013CrossEndProtocolAndAuthTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-v013-proto-auth-{Guid.NewGuid():N}");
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
            // 忽略临时目录清理占用
        }
    }

    // 行为: 4 个高危 HTTP 端点拒绝无凭证裸 HTTP(403 UI_OR_ORCHESTRATOR_AUTH_REQUIRED)，放行本机 UI 信任通道与有效协调者能力令牌，且 RequiredHuman 审批仍拦截协调者(403 APPROVAL_REQUIRES_HUMAN)
    [Fact]
    public async Task HighRiskHttpEndpoints_BlockBareCurl403_AllowTrustedUiAndOrchestratorToken()
    {
        string userHome = CreateDir("home-http-auth");
        string repoRoot = CreateDir("repo-http-auth");
        Directory.CreateDirectory(Path.Combine(repoRoot, "Src"));
        File.WriteAllText(Path.Combine(repoRoot, "Src", "A.cs"), "public class A {}\n", new UTF8Encoding(false));
        File.WriteAllText(Path.Combine(repoRoot, "Src", "B.cs"), "public class B {}\n", new UTF8Encoding(false));

        WriteRepoWorkflow(repoRoot, "auth-orch-approval", """
            schemaVersion: 1
            id: auth-orch-approval
            name: Auth Orch Approval
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: read_only
                prompt: Implement.
                next: gate
              - id: gate
                kind: approval
                approvalMode: orchestrator_or_human
                maxIterations: 3
                prompt: Check gate.
                onApprove: deliver
                onReject: impl
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: complete
            """);

        WriteRepoWorkflow(repoRoot, "auth-human-approval", """
            schemaVersion: 1
            id: auth-human-approval
            name: Auth Human Approval
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: read_only
                prompt: Implement.
                next: human_gate
              - id: human_gate
                kind: approval
                approvalMode: required_human
                maxIterations: 3
                prompt: Human review required.
                onApprove: deliver
                onReject: impl
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: complete
            """);

        RecordingHarnessAdapter adapter = new();
        await using TestServerHost host = await StartTestHostAsync(userHome, adapter);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "AuthHttpRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);

        // 1) 同源浏览器导航 GET / 下发 HttpOnly + SameSite=Strict Cookie，随后 GET /api/ui/session 换取配对 UI Token
        using (HttpRequestMessage navReq = new(HttpMethod.Get, "/"))
        {
            navReq.Headers.TryAddWithoutValidation("Sec-Fetch-Dest", "document");
            navReq.Headers.TryAddWithoutValidation("Sec-Fetch-Site", "none");
            using HttpResponseMessage navResp = await host.Client.SendAsync(navReq);
            Assert.Equal(HttpStatusCode.OK, navResp.StatusCode);
            Assert.True(navResp.Headers.TryGetValues("Set-Cookie", out IEnumerable<string>? cookies));
            string setCookie = string.Join("; ", cookies!);
            Assert.Contains($"{ProtocolConsts.UI_SESSION_COOKIE_NAME}=", setCookie, StringComparison.Ordinal);
            Assert.Contains("httponly", setCookie, StringComparison.OrdinalIgnoreCase);
            Assert.Contains("samesite=strict", setCookie, StringComparison.OrdinalIgnoreCase);
        }

        // 无 Cookie 调用 /api/ui/session 必须返回 403
        using (HttpResponseMessage noCookieSession = await host.Client.GetAsync("/api/ui/session"))
        {
            Assert.Equal(HttpStatusCode.Forbidden, noCookieSession.StatusCode);
            string body = await noCookieSession.Content.ReadAsStringAsync();
            Assert.Contains(CliErrorCodes.UI_OR_ORCHESTRATOR_AUTH_REQUIRED, body, StringComparison.Ordinal);
        }

        // 携带有效 Cookie 调用 /api/ui/session 返回配对 UI Token
        using (HttpRequestMessage sessionReq = new(HttpMethod.Get, "/api/ui/session"))
        {
            sessionReq.Headers.TryAddWithoutValidation("Cookie", $"{ProtocolConsts.UI_SESSION_COOKIE_NAME}={host.UiTrustGuard.SessionCookieValue}");
            sessionReq.Headers.TryAddWithoutValidation("Sec-Fetch-Site", "same-origin");
            using HttpResponseMessage sessionResp = await host.Client.SendAsync(sessionReq);
            Assert.Equal(HttpStatusCode.OK, sessionResp.StatusCode);
            string sessionBody = await sessionResp.Content.ReadAsStringAsync();
            using JsonDocument sessionDoc = JsonDocument.Parse(sessionBody);
            Assert.Equal(host.UiTrustGuard.UiToken, sessionDoc.RootElement.GetProperty("uiToken").GetString());
        }

        // 创建协调者发起的工单并推进到 WaitingApproval(orchestrator_or_human)
        const string orchSessionId = "paseo-orch-http-1";
        TaskItem orchTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Orch Approval Task",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:auth-orch-approval",
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            AllowedScopes = ["Src/A.cs"],
            CreatorSessionId = orchSessionId,
            CreatorAdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        }, out string? orchToken);
        Assert.False(string.IsNullOrWhiteSpace(orchToken));

        TaskItem claimedOrch = ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == orchTask.Id)!;
        WorkflowTaskOperationResult dispatchedOrch = await ctx.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimedOrch, CancellationToken.None);
        Assert.True(dispatchedOrch.Succeeded, string.Join("; ", dispatchedOrch.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        string orchRunId = dispatchedOrch.Run!.RunId;
        WorkflowTaskOperationResult advOrch = await ctx.WorkflowCoordinator.AdvanceFromAgentAsync(
            orchRunId,
            new WorkflowAdvanceRequest { StepToken = dispatchedOrch.Run.CurrentStepToken!, Succeeded = true, Summary = "impl done" },
            CancellationToken.None);
        Assert.True(advOrch.Succeeded);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, advOrch.Run!.Status);

        // 2) 4 个高危 HTTP 端点无凭证裸调用全部 403 UI_OR_ORCHESTRATOR_AUTH_REQUIRED
        (string Path, object Body)[] bareCalls =
        [
            ($"/api/tasks/{orchTask.Id}/governance/expand-scope?repoId={Uri.EscapeDataString(repo.Id)}", new { paths = new[] { "Src/B.cs" }, approvalText = "bare" }),
            ($"/api/workflows/runs/{orchRunId}/splice?repoId={Uri.EscapeDataString(repo.Id)}", new { expectedGraphVersion = 1, op = "insert_before", anchorStepId = "deliver", brickRef = "builtin:test-verify-loop", reason = "bare", idempotencyKey = "bare-1" }),
            ($"/api/workflows/runs/{orchRunId}/retry-step?repoId={Uri.EscapeDataString(repo.Id)}", new { stepId = "impl", reason = "bare" }),
            ($"/api/workflows/runs/{orchRunId}/resolve-approval-orchestrator?repoId={Uri.EscapeDataString(repo.Id)}", new { approved = true, note = "bare" })
        ];

        foreach ((string path, object body) in bareCalls)
        {
            using HttpResponseMessage bareResp = await host.Client.PostAsJsonAsync(path, body);
            string bareText = await bareResp.Content.ReadAsStringAsync();
            Assert.Equal(HttpStatusCode.Forbidden, bareResp.StatusCode);
            Assert.Contains(CliErrorCodes.UI_OR_ORCHESTRATOR_AUTH_REQUIRED, bareText, StringComparison.Ordinal);
        }

        // 3) 伪造协调者 session 但缺少/错配能力令牌 -> 403 ORCHESTRATOR_TOKEN_INVALID
        using (HttpRequestMessage spoofReq = new(HttpMethod.Post, $"/api/workflows/runs/{orchRunId}/resolve-approval-orchestrator?repoId={Uri.EscapeDataString(repo.Id)}")
        {
            Content = JsonContent.Create(new { approved = true, note = "spoof attempt" })
        })
        {
            spoofReq.Headers.TryAddWithoutValidation(ProtocolConsts.HEADER_SESSION, orchSessionId);
            spoofReq.Headers.TryAddWithoutValidation(ProtocolConsts.HEADER_ORCHESTRATOR_TOKEN, "abt_forged_invalid_token");
            using HttpResponseMessage spoofResp = await host.Client.SendAsync(spoofReq);
            string spoofBody = await spoofResp.Content.ReadAsStringAsync();
            Assert.Equal(HttpStatusCode.Forbidden, spoofResp.StatusCode);
            Assert.Contains(CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID, spoofBody, StringComparison.Ordinal);
        }

        // 4) 有效协调者会话 + 能力令牌放行 OrchestratorOrHuman 审批 -> 200 OK
        using (HttpRequestMessage validOrchReq = new(HttpMethod.Post, $"/api/workflows/runs/{orchRunId}/resolve-approval-orchestrator?repoId={Uri.EscapeDataString(repo.Id)}")
        {
            Content = JsonContent.Create(new { approved = true, note = "协调者复核通过" })
        })
        {
            validOrchReq.Headers.TryAddWithoutValidation(ProtocolConsts.HEADER_SESSION, orchSessionId);
            validOrchReq.Headers.TryAddWithoutValidation(ProtocolConsts.HEADER_ORCHESTRATOR_TOKEN, orchToken!);
            using HttpResponseMessage validOrchResp = await host.Client.SendAsync(validOrchReq);
            string validBody = await validOrchResp.Content.ReadAsStringAsync();
            Assert.True(validOrchResp.StatusCode == HttpStatusCode.OK, $"Expected 200 OK, got {validOrchResp.StatusCode}: {validBody}");
            WorkflowRunRecord? afterRun = ctx.WorkflowRunRepository.GetRun(orchRunId);
            Assert.Equal(WorkflowRunStatus.Completed, afterRun?.Status);
        }

        // 5) RequiredHuman 审批即使持有有效协调者令牌也必须 403 APPROVAL_REQUIRES_HUMAN
        TaskItem humanTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Human Approval Task",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:auth-human-approval",
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            CreatorSessionId = orchSessionId,
            CreatorAdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        }, out string? humanTaskToken);
        TaskItem claimedHuman = ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == humanTask.Id)!;
        WorkflowTaskOperationResult dispatchedHuman = await ctx.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimedHuman, CancellationToken.None);
        string humanRunId = dispatchedHuman.Run!.RunId;
        await ctx.WorkflowCoordinator.AdvanceFromAgentAsync(
            humanRunId,
            new WorkflowAdvanceRequest { StepToken = dispatchedHuman.Run.CurrentStepToken!, Succeeded = true, Summary = "ready for human" },
            CancellationToken.None);

        using (HttpRequestMessage humanDenyReq = new(HttpMethod.Post, $"/api/workflows/runs/{humanRunId}/resolve-approval-orchestrator?repoId={Uri.EscapeDataString(repo.Id)}")
        {
            Content = JsonContent.Create(new { approved = true, note = "orch trying required_human" })
        })
        {
            humanDenyReq.Headers.TryAddWithoutValidation(ProtocolConsts.HEADER_SESSION, orchSessionId);
            humanDenyReq.Headers.TryAddWithoutValidation(ProtocolConsts.HEADER_ORCHESTRATOR_TOKEN, humanTaskToken!);
            using HttpResponseMessage humanDenyResp = await host.Client.SendAsync(humanDenyReq);
            string denyBody = await humanDenyResp.Content.ReadAsStringAsync();
            Assert.Equal(HttpStatusCode.Forbidden, humanDenyResp.StatusCode);
            Assert.Contains(CliErrorCodes.APPROVAL_REQUIRES_HUMAN, denyBody, StringComparison.Ordinal);
        }
    }

    // 行为: 全端 CLI/MCP 透传 CreatorSessionId/CreatorAdapterName 与能力令牌、零泄露、create-batch 顶层 parentTaskId/未知字段 400、PlanOnly 0子单告警、取消防自杀与 wf retry-step 端到端鉴权
    [Fact]
    public async Task CrossEndCliAndMcp_TokenIssuance_ZeroLeakage_BatchValidation_CancelProtection_AndRetryStep()
    {
        string userHome = CreateDir("home-cross-end");
        string repoRoot = CreateDir("repo-cross-end");
        Directory.CreateDirectory(Path.Combine(repoRoot, "Src"));
        File.WriteAllText(Path.Combine(repoRoot, "Src", "App.cs"), "public class App {}\n", new UTF8Encoding(false));

        WriteRepoWorkflow(repoRoot, "retry-protocol-wf", """
            schemaVersion: 1
            id: retry-protocol-wf
            name: Retry Protocol WF
            kind: workflow
            entry: step1
            steps:
              - id: step1
                kind: agent
                workspace: read_only
                prompt: Execute step 1.
                next: deliver
              - id: deliver
                kind: deliver
                mode: complete
            """);

        RecordingHarnessAdapter adapter = new();
        await using TestServerHost host = await StartTestHostAsync(userHome, adapter);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "CrossEndRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);

        const string orchSid = "paseo-orch-main-42";
        Dictionary<string, string> orchHeaders = new()
        {
            [ProtocolConsts.HEADER_SESSION] = orchSid,
            [ProtocolConsts.HEADER_ADAPTER] = AdapterConsts.ADAPTER_PASEO
        };

        // 1) 创建 PlanOnly 父单 -> 返回 orchestratorToken，并记录 CreatorSessionId / CreatorAdapterName
        (HttpResponseMessage createParentResp, JsonElement createParentBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_create_task",
                args = new { title = "主设计父单", executionMode = "PlanOnly", publishImmediately = false },
                repoId = repo.Id
            },
            orchHeaders);
        using (createParentResp)
        {
            Assert.Equal(HttpStatusCode.OK, createParentResp.StatusCode);
            long parentId = createParentBody.GetProperty("data").GetProperty("id").GetInt64();
            string? parentToken = createParentBody.GetProperty("data").GetProperty("orchestratorToken").GetString();
            Assert.False(string.IsNullOrWhiteSpace(parentToken));
            Assert.StartsWith(ProtocolConsts.ORCHESTRATOR_TOKEN_PREFIX, parentToken!, StringComparison.Ordinal);

            TaskItem? storedParent = ctx.BoardService.GetTask(parentId);
            Assert.Equal(orchSid, storedParent!.CreatorSessionId);
            Assert.Equal(AdapterConsts.ADAPTER_PASEO, storedParent.CreatorAdapterName);

            // PlanOnly 且 0 子单时 bind-wait 返回 warning 与新能力令牌
            (HttpResponseMessage bindResp, JsonElement bindBody) = await PostCliInvokeAsync(
                host.Client,
                new
                {
                    tool = "board_bind_wait_session",
                    args = new { taskId = parentId, sessionId = orchSid, wakeExistingSession = false },
                    repoId = repo.Id
                },
                orchHeaders);
            string boundParentToken;
            using (bindResp)
            {
                Assert.Equal(HttpStatusCode.OK, bindResp.StatusCode);
                string? warning = bindBody.GetProperty("data").GetProperty("warning").GetString();
                Assert.False(string.IsNullOrWhiteSpace(warning));
                boundParentToken = bindBody.GetProperty("data").GetProperty("orchestratorToken").GetString()!;
                Assert.StartsWith(ProtocolConsts.ORCHESTRATOR_TOKEN_PREFIX, boundParentToken, StringComparison.Ordinal);
            }

            // get_task / list_tasks 绝不回显 orchestratorToken 或 orchestratorTokenHash
            (HttpResponseMessage getResp, JsonElement getBody) = await PostCliInvokeAsync(
                host.Client,
                new { tool = "board_get_task", args = new { taskId = parentId, includeFull = true }, repoId = repo.Id });
            using (getResp)
            {
                string rawGet = getBody.GetRawText();
                Assert.DoesNotContain(parentToken!, rawGet, StringComparison.Ordinal);
                Assert.DoesNotContain(boundParentToken, rawGet, StringComparison.Ordinal);
                Assert.DoesNotContain("orchestratorToken", rawGet, StringComparison.OrdinalIgnoreCase);
            }

            (HttpResponseMessage listResp, JsonElement listBody) = await PostCliInvokeAsync(
                host.Client,
                new { tool = "board_list_tasks", args = new { }, repoId = repo.Id });
            using (listResp)
            {
                string rawList = listBody.GetRawText();
                Assert.DoesNotContain(parentToken!, rawList, StringComparison.Ordinal);
                Assert.DoesNotContain(boundParentToken, rawList, StringComparison.Ordinal);
                Assert.DoesNotContain("orchestratorToken", rawList, StringComparison.OrdinalIgnoreCase);
            }

            // 2) create-batch 未知顶层字段必须 400 INVALID_ARGUMENTS（CLI/MCP 与 HTTP 双校验）
            (HttpResponseMessage badBatchResp, JsonElement badBatchBody) = await PostCliInvokeAsync(
                host.Client,
                new
                {
                    tool = "board_create_task_batch",
                    args = new
                    {
                        parentTaskId = parentId,
                        bogusField = "oops",
                        tasks = new[] { new { tempKey = "c1", title = "子单1" } }
                    },
                    repoId = repo.Id
                },
                orchHeaders);
            using (badBatchResp)
            {
                Assert.Equal(HttpStatusCode.BadRequest, badBatchResp.StatusCode);
                Assert.Equal(CliErrorCodes.INVALID_ARGUMENTS, badBatchBody.GetProperty("error").GetProperty("code").GetString());
                Assert.Contains("bogusField", badBatchBody.GetProperty("error").GetProperty("message").GetString()!, StringComparison.Ordinal);
            }

            using (HttpResponseMessage badHttpBatch = await host.Client.PostAsJsonAsync(
                $"/api/tasks/batch?repoId={Uri.EscapeDataString(repo.Id)}",
                new { parentTaskId = parentId, unknownKey = 123, tasks = new[] { new { tempKey = "c1", title = "子单1" } } }))
            {
                Assert.Equal(HttpStatusCode.BadRequest, badHttpBatch.StatusCode);
            }

            // 3) create-batch 合法顶层 parentTaskId 自动被子项继承并签发能力令牌
            (HttpResponseMessage batchResp, JsonElement batchBody) = await PostCliInvokeAsync(
                host.Client,
                new
                {
                    tool = "board_create_task_batch",
                    args = new
                    {
                        parentTaskId = parentId,
                        tasks = new[]
                        {
                            new
                            {
                                tempKey = "c1",
                                title = "工作流子单",
                                executionMode = "Workflow",
                                workflowId = "repo:retry-protocol-wf",
                                publishImmediately = true
                            }
                        }
                    },
                    repoId = repo.Id
                },
                orchHeaders);
            long childId;
            using (batchResp)
            {
                Assert.Equal(HttpStatusCode.OK, batchResp.StatusCode);
                JsonElement childEl = batchBody.GetProperty("data").GetProperty("tasks")[0];
                childId = childEl.GetProperty("id").GetInt64();
                Assert.Equal(parentId, childEl.GetProperty("parentTaskId").GetInt64());
                Assert.StartsWith(
                    ProtocolConsts.ORCHESTRATOR_TOKEN_PREFIX,
                    batchBody.GetProperty("data").GetProperty("orchestratorToken").GetString()!,
                    StringComparison.Ordinal);
            }

            // 4) 启动子单并标败为 Failed，验证 worker/伪造者调用 wf retry-step 返回 403，而持有效父单令牌的协调者成功重试
            TaskItem claimedChild = ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == childId)!;
            WorkflowTaskOperationResult dispatched = await ctx.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimedChild, CancellationToken.None);
            Assert.True(dispatched.Succeeded);
            string runId = dispatched.Run!.RunId;
            string workerSid = adapter.LaunchedSessions.Last();

            await ctx.WorkflowCoordinator.AdvanceFromAgentAsync(
                runId,
                new WorkflowAdvanceRequest { StepToken = dispatched.Run.CurrentStepToken!, Succeeded = false, Error = "tool script broken" },
                faultKind: "tool_script",
                CancellationToken.None);
            Assert.Equal(WorkflowRunStatus.Escalated, ctx.WorkflowRunRepository.GetRun(runId)!.Status);

            // 4a) worker 角色调用 wf retry-step -> 403 WORKER_FLOW_CONTROL_FORBIDDEN
            (HttpResponseMessage workerRetryResp, JsonElement workerRetryBody) = await PostCliInvokeAsync(
                host.Client,
                new { tool = "board_workflow_run", args = new { action = "retry_step", runId, stepId = "step1", reason = "worker self retry" }, repoId = repo.Id },
                new Dictionary<string, string>
                {
                    [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_WORKER,
                    [ProtocolConsts.HEADER_SESSION] = workerSid
                });
            using (workerRetryResp)
            {
                Assert.Equal(HttpStatusCode.Forbidden, workerRetryResp.StatusCode);
                Assert.Equal(CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN, workerRetryBody.GetProperty("error").GetProperty("code").GetString());
            }

            // 4b) 伪造父单 sessionId 但不带有效能力令牌 -> 403 ORCHESTRATOR_TOKEN_INVALID
            (HttpResponseMessage forgedRetryResp, JsonElement forgedRetryBody) = await PostCliInvokeAsync(
                host.Client,
                new { tool = "board_workflow_run", args = new { action = "retry_step", runId, stepId = "step1", reason = "forged" }, repoId = repo.Id },
                new Dictionary<string, string>
                {
                    [ProtocolConsts.HEADER_SESSION] = orchSid,
                    [ProtocolConsts.HEADER_ORCHESTRATOR_TOKEN] = "abt_wrong_token"
                });
            using (forgedRetryResp)
            {
                Assert.Equal(HttpStatusCode.Forbidden, forgedRetryResp.StatusCode);
                Assert.Equal(CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID, forgedRetryBody.GetProperty("error").GetProperty("code").GetString());
            }

            // 4c) 持有有效父单能力令牌的协调者调用 wf retry-step -> 200 OK 且恢复 Running
            (HttpResponseMessage okRetryResp, JsonElement okRetryBody) = await PostCliInvokeAsync(
                host.Client,
                new { tool = "board_workflow_run", args = new { action = "retry_step", runId, stepId = "step1", reason = "脚本已修复重试" }, repoId = repo.Id },
                new Dictionary<string, string>
                {
                    [ProtocolConsts.HEADER_SESSION] = orchSid,
                    [ProtocolConsts.HEADER_ORCHESTRATOR_TOKEN] = boundParentToken
                });
            using (okRetryResp)
            {
                Assert.Equal(HttpStatusCode.OK, okRetryResp.StatusCode);
                Assert.True(okRetryBody.GetProperty("ok").GetBoolean());
                Assert.Equal(WorkflowRunStatus.Running, ctx.WorkflowRunRepository.GetRun(runId)!.Status);
            }

            // 5) 取消父单时透传 callerSessionId 防自杀：绝不向协调者会话 orchSid 调 CancelSessionAsync
            adapter.CancelledSessions.Clear();
            (HttpResponseMessage cancelResp, _) = await PostCliInvokeAsync(
                host.Client,
                new { tool = "board_cancel_task", args = new { taskId = parentId, reason = "终止试验" }, repoId = repo.Id },
                orchHeaders);
            using (cancelResp)
            {
                Assert.Equal(HttpStatusCode.OK, cancelResp.StatusCode);
                Assert.DoesNotContain(orchSid, adapter.CancelledSessions, StringComparer.OrdinalIgnoreCase);
            }
        }
    }

    // 行为: gov approve-expand 通过并水合后自动调用 ParentEscalationCoordinator.TryWakeWorkerAfterScopeApprovedAsync 唤醒空闲施工会话
    [Fact]
    public async Task ApproveExpand_HydratesAndAutomaticallyWakesIdleWorkerSession()
    {
        string userHome = CreateDir("home-wake-expand");
        string repoRoot = CreateDir("repo-wake-expand");
        Directory.CreateDirectory(Path.Combine(repoRoot, "Src"));
        File.WriteAllText(Path.Combine(repoRoot, "Src", "A.cs"), "public class A {}\n", new UTF8Encoding(false));
        File.WriteAllText(Path.Combine(repoRoot, "Src", "Extra.cs"), "public class Extra {}\n", new UTF8Encoding(false));

        RecordingHarnessAdapter adapter = new() { DefaultRunState = Enum_SessionRunState.Idle };
        await using TestServerHost host = await StartTestHostAsync(userHome, adapter);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "WakeExpandRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);

        const string orchSid = "paseo-orch-wake-1";
        const string workerSid = "paseo-worker-idle-1";
        TaskItem parent = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            CreatorSessionId = orchSid,
            CreatorAdapterName = AdapterConsts.ADAPTER_PASEO
        }, out string? parentToken);

        TaskItem child = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "需要扩范围的子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/A.cs"],
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        TaskItem claimed = ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == child.Id)!;
        ctx.Config.SnapshotMaxFiles = 1;
        VcsWorkspaceLease lease = await ctx.VcsProvider.IsolateAsync(claimed, CancellationToken.None);
        ctx.BoardService.BindWorktreeLocation(child.Id, lease.BranchName ?? string.Empty, lease.WorkspacePath, lease.BaselineId);
        ctx.BoardService.BindExecutionContext(
            child.Id,
            workerSid,
            "Worker Session",
            lease.BranchName ?? string.Empty,
            lease.WorkspacePath,
            adapterName: AdapterConsts.ADAPTER_PASEO);

        var (pendingRev, autoApproved, _) = ctx.GovernanceService.RequestExpandScope(child.Id, ["Src/Extra.cs"], "需要读取 Extra.cs");
        Assert.False(autoApproved);
        Assert.False(File.Exists(Path.Combine(lease.WorkspacePath, "Src", "Extra.cs")));

        // 通过 CLI/MCP 持有效父单令牌批准扩范围 -> 补水合 Src/Extra.cs 且自动向空闲施工会话 workerSid 追发唤醒消息
        (HttpResponseMessage approveResp, JsonElement approveBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_manage_governance",
                args = new
                {
                    action = "approve_expand",
                    taskId = child.Id,
                    pendingRevisionId = pendingRev.Id,
                    approvalText = "父单批准扩展 Src/Extra.cs"
                },
                repoId = repo.Id
            },
            new Dictionary<string, string>
            {
                [ProtocolConsts.HEADER_SESSION] = orchSid,
                [ProtocolConsts.HEADER_ORCHESTRATOR_TOKEN] = parentToken!
            });
        using (approveResp)
        {
            string raw = approveBody.GetRawText();
            Assert.True(approveResp.StatusCode == HttpStatusCode.OK, raw);
            Assert.True(approveBody.GetProperty("data").GetProperty("workerWoken").GetBoolean());
            Assert.True(File.Exists(Path.Combine(lease.WorkspacePath, "Src", "Extra.cs")));
            Assert.Contains(
                adapter.SentPrompts,
                p => string.Equals(p.SessionId, workerSid, StringComparison.OrdinalIgnoreCase)
                    && p.Prompt.Contains("Src/Extra.cs", StringComparison.Ordinal));
        }
    }

    // 行为: wf steer 委派热插话、McpToolCatalog 51 工具与四层预算守卫、CliCapabilitiesCatalog 登记、NativeAOT 双注册与 CliContext 令牌分桶及隔离区拒读
    [Fact]
    public async Task DelegationSteer_McpBudgetGuard_CliCapabilities_AndCliContextTokenStoreIsolation()
    {
        // 1) McpToolCatalog 51 工具与四层字节红线守卫
        McpTieredSchemaBudgetSnapshot budget = McpToolCatalog.GetSchemaBudgetSnapshot();
        Assert.Equal(51, budget.TotalToolCount);
        Assert.True(budget.ModelVisibleSchemaBytes <= 23_100, $"ModelVisible={budget.ModelVisibleSchemaBytes}");
        Assert.True(budget.EagerSchemaBytes <= 15_000, $"Eager={budget.EagerSchemaBytes}");
        Assert.True(budget.MaxSingleToolBytes <= 2_200, $"MaxSingle={budget.MaxSingleToolBytes} ({budget.LargestToolName})");

        // 2) CliCapabilitiesCatalog 同步登记 3 项 wf 新子命令与 5 项新 403 错误码
        CliCapabilitiesSchemaResponse wfSchema = CliCapabilitiesCatalog.BuildSchema(topic: "wf");
        Assert.Contains(wfSchema.Commands, c => c.Command.StartsWith("wf retry-step", StringComparison.Ordinal));
        Assert.Contains(wfSchema.Commands, c => c.Command.StartsWith("wf resolve-approval", StringComparison.Ordinal));
        Assert.Contains(wfSchema.Commands, c => c.Command.StartsWith("wf steer", StringComparison.Ordinal));
        Assert.True(wfSchema.ErrorCodes.ContainsKey(CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN));
        Assert.True(wfSchema.ErrorCodes.ContainsKey(CliErrorCodes.APPROVAL_REQUIRES_HUMAN));
        Assert.True(wfSchema.ErrorCodes.ContainsKey(CliErrorCodes.ORCHESTRATOR_SESSION_REQUIRED));
        Assert.True(wfSchema.ErrorCodes.ContainsKey(CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID));
        Assert.True(wfSchema.ErrorCodes.ContainsKey(CliErrorCodes.UI_OR_ORCHESTRATOR_AUTH_REQUIRED));

        // 3) NativeAOT 双 JsonContext 零反射序列化往返
        CliOrchestratorTokenStoreDto sampleStore = new();
        sampleStore.BySession["sess-1"] = [new CliOrchestratorTokenEntryDto { Token = "abt_demo", TaskId = 9, UpdatedAtUtc = DateTimeOffset.UtcNow }];
        string jsonA = JsonSerializer.Serialize(sampleStore, CliProtocolJsonContext.Default.CliOrchestratorTokenStoreDto);
        CliOrchestratorTokenStoreDto? roundA = JsonSerializer.Deserialize(jsonA, CliJsonContext.Default.CliOrchestratorTokenStoreDto);
        Assert.NotNull(roundA);
        Assert.Equal("abt_demo", roundA!.BySession["sess-1"][0].Token);

        // 4) CliContext 令牌按 sessionId 分桶缓存 + worker 角色 / 隔离 worktree 目录严禁读取
        string cliUserHome = CreateDir("cli-token-home");
        ResolvedCliContext orchCtx = new()
        {
            ServerBaseUrl = "http://127.0.0.1:18490",
            UserHomeDirectory = cliUserHome,
            RepoId = "repo-a",
            SessionId = "orch-sess-A",
            AdapterName = "Paseo",
            CurrentDirectory = _tempRoot
        };
        orchCtx.SaveOrchestratorToken("abt_secret_for_orch_a", repoId: "repo-a", taskId: 101);
        Assert.True(File.Exists(orchCtx.GetOrchestratorTokenStorePath()));

        using (HttpRequestMessage req = orchCtx.BuildContextRequest(HttpMethod.Post, ProtocolConsts.ROUTE_CLI_INVOKE, taskIdOverride: 101))
        {
            Assert.Equal("Paseo", req.Headers.GetValues(ProtocolConsts.HEADER_ADAPTER).Single());
            Assert.Equal("abt_secret_for_orch_a", req.Headers.GetValues(ProtocolConsts.HEADER_ORCHESTRATOR_TOKEN).Single());
        }

        // 其他会话不得串读 orch-sess-A 的令牌
        ResolvedCliContext otherSessCtx = new()
        {
            ServerBaseUrl = "http://127.0.0.1:18490",
            UserHomeDirectory = cliUserHome,
            RepoId = "repo-a",
            SessionId = "other-sess-B",
            CurrentDirectory = _tempRoot
        };
        Assert.Null(otherSessCtx.ResolveOrchestratorToken(taskId: 101));

        // worker 角色严禁读取（即便伪造同一 sessionId）
        ResolvedCliContext workerRoleCtx = new()
        {
            ServerBaseUrl = "http://127.0.0.1:18490",
            UserHomeDirectory = cliUserHome,
            RepoId = "repo-a",
            Role = ProtocolConsts.ROLE_WORKER,
            SessionId = "orch-sess-A",
            CurrentDirectory = _tempRoot
        };
        Assert.Null(workerRoleCtx.ResolveOrchestratorToken(taskId: 101));

        // 位于隔离 worktree 目录内严禁读取（即便未设置 role=worker）
        string fakeWorktreeDir = Path.Combine(_tempRoot, "worktrees", "t-101-impl");
        ResolvedCliContext worktreeCwdCtx = new()
        {
            ServerBaseUrl = "http://127.0.0.1:18490",
            UserHomeDirectory = cliUserHome,
            RepoId = "repo-a",
            SessionId = "orch-sess-A",
            CurrentDirectory = fakeWorktreeDir
        };
        Assert.True(worktreeCwdCtx.IsWorkerOrIsolatedContext());
        Assert.Null(worktreeCwdCtx.ResolveOrchestratorToken(taskId: 101));

        // 5) wfd_* 委派启动透传 CreatorSessionId/CreatorAdapterName + wf steer 写入仓外 amendments.md
        string serverHome = CreateDir("home-wfd-steer");
        string repoRoot = CreateDir("repo-wfd-steer");
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "# Steer Demo", new UTF8Encoding(false));
        WriteRepoWorkflow(repoRoot, "ro-steer-demo", """
            schemaVersion: 1
            id: ro-steer-demo
            name: RO Steer Demo
            kind: workflow
            entry: explore
            steps:
              - id: explore
                kind: agent
                workspace: read_only
                prompt: Explore repo.
                next: deliver
              - id: deliver
                kind: deliver
                mode: complete
            """);

        RecordingHarnessAdapter adapter = new();
        await using TestServerHost host = await StartTestHostAsync(serverHome, adapter);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "WfdSteerRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        const string creatorSid = "paseo-creator-wfd-1";
        using HttpRequestMessage startDelReq = new(HttpMethod.Post, ProtocolConsts.ROUTE_CLI_WF_DELEGATIONS)
        {
            Content = JsonContent.Create(new CliWorkflowDelegateRequest
            {
                Workflow = "repo:ro-steer-demo",
                RepoId = repo.Id,
                DispatchMode = "caller_driven"
            })
        };
        startDelReq.Headers.TryAddWithoutValidation(ProtocolConsts.HEADER_SESSION, creatorSid);
        startDelReq.Headers.TryAddWithoutValidation(ProtocolConsts.HEADER_ADAPTER, AdapterConsts.ADAPTER_PASEO);
        using HttpResponseMessage startDelResp = await host.Client.SendAsync(startDelReq);
        string startDelRaw = await startDelResp.Content.ReadAsStringAsync();
        Assert.True(startDelResp.StatusCode == HttpStatusCode.OK, startDelRaw);
        using JsonDocument startDelDoc = JsonDocument.Parse(startDelRaw);
        string wfdId = startDelDoc.RootElement.GetProperty("data").GetProperty("runId").GetString()!;
        string wfdToken = startDelDoc.RootElement.GetProperty("data").GetProperty("orchestratorToken").GetString()!;
        Assert.StartsWith("wfd_", wfdId, StringComparison.Ordinal);
        Assert.StartsWith(ProtocolConsts.ORCHESTRATOR_TOKEN_PREFIX, wfdToken, StringComparison.Ordinal);

        WorkflowRunRecord? persistedDel = host.DelegatedService.GetRun(wfdId);
        Assert.Equal(creatorSid, persistedDel?.CreatorSessionId);
        Assert.Equal(AdapterConsts.ADAPTER_PASEO, persistedDel?.CreatorAdapterName);

        // worker 角色调用 wf steer 必须 403
        (HttpResponseMessage workerSteerResp, JsonElement workerSteerBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_workflow_run", args = new { action = "steer", runId = wfdId, summary = "worker try steer", live = true } },
            new Dictionary<string, string> { [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_WORKER });
        using (workerSteerResp)
        {
            Assert.Equal(HttpStatusCode.Forbidden, workerSteerResp.StatusCode);
            Assert.Equal(CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN, workerSteerBody.GetProperty("error").GetProperty("code").GetString());
        }

        // 协调者调用 wf steer 成功追加仓外 amendments.md
        (HttpResponseMessage okSteerResp, JsonElement okSteerBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_workflow_run", args = new { action = "steer", runId = wfdId, summary = "补充检查 Windows 路径边界", live = false } },
            new Dictionary<string, string> { [ProtocolConsts.HEADER_SESSION] = creatorSid });
        using (okSteerResp)
        {
            Assert.Equal(HttpStatusCode.OK, okSteerResp.StatusCode);
            string amendmentsPath = okSteerBody.GetProperty("data").GetProperty("amendmentsFilePath").GetString()!;
            Assert.True(File.Exists(amendmentsPath));
            Assert.False(OrchestratorAccessGuard.IsPathWithinDirectory(amendmentsPath, repoRoot));
            Assert.Contains("补充检查 Windows 路径边界", File.ReadAllText(amendmentsPath, Encoding.UTF8), StringComparison.Ordinal);
        }
    }

    private string CreateDir(string name)
    {
        string path = Path.Combine(_tempRoot, name);
        Directory.CreateDirectory(path);
        return path;
    }

    private static void WriteRepoWorkflow(string repoRoot, string bareId, string yaml)
    {
        string path = Path.Combine(repoRoot, ".agentboard", "workflows", bareId.Replace('/', Path.DirectorySeparatorChar) + ".yaml");
        Directory.CreateDirectory(Path.GetDirectoryName(path)!);
        File.WriteAllText(path, yaml, new UTF8Encoding(false));
    }

    private static async Task<(HttpResponseMessage Response, JsonElement Body)> PostCliInvokeAsync(
        HttpClient client,
        object payload,
        Dictionary<string, string>? headers = null)
    {
        using HttpRequestMessage req = new(HttpMethod.Post, ProtocolConsts.ROUTE_CLI_INVOKE)
        {
            Content = new StringContent(JsonSerializer.Serialize(payload, WebJsonOptions), Encoding.UTF8, "application/json")
        };
        if (headers is not null)
        {
            foreach ((string k, string v) in headers)
            {
                req.Headers.TryAddWithoutValidation(k, v);
            }
        }

        HttpResponseMessage resp = await client.SendAsync(req);
        string raw = await resp.Content.ReadAsStringAsync();
        using JsonDocument doc = JsonDocument.Parse(raw);
        return (resp, doc.RootElement.Clone());
    }

    private static async Task<TestServerHost> StartTestHostAsync(string userHome, RecordingHarnessAdapter adapter)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([adapter]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        IProcessRunner processRunner = new ProcessRunner();
        ILoggerFactory loggerFactory = NullLoggerFactory.Instance;
        UiTrustGuard uiTrustGuard = new();

        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, processRunner, logStore, loggerFactory);
        SessionLocalWorkflowService sessionLocal = new(
            userConfigStore,
            notifier,
            NullLogger<SessionLocalWorkflowService>.Instance,
            registry);
        manager.AttachSessionLocalWorkflowService(sessionLocal);
        DelegatedWorkflowWaitHub delWaitHub = new();
        DelegatedWorkflowService delegatedService = new(
            userConfigStore,
            delWaitHub,
            processRunner,
            manager,
            registry,
            notifier,
            NullLogger<DelegatedWorkflowService>.Instance);
        manager.AttachDelegatedWorkflowService(delegatedService);
        WorkflowApplicationService workflowApp = new(manager, sessionLocal, delegatedService);
        BoardMcpWorkflowHandler workflowHandler = new(workflowApp, NullLogger<BoardMcpWorkflowHandler>.Instance);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        builder.Services.ConfigureHttpJsonOptions(o =>
        {
            o.SerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
            o.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });
        builder.Services.AddSingleton(uiTrustGuard);
        builder.Services.AddSingleton(userConfigStore);
        builder.Services.AddSingleton(notifier);
        builder.Services.AddSingleton(new AntigravityConnectionStore(Path.Combine(userHome, "ag-conn.json")));
        builder.Services.AddSingleton(processRunner);
        builder.Services.AddSingleton(registry);
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(sessionLocal);
        builder.Services.AddSingleton(delegatedService);
        builder.Services.AddSingleton(workflowApp);
        builder.Services.AddSingleton(workflowHandler);
        builder.Services.AddSingleton(sp => new MultiRepoMcpDispatcher(
            manager,
            NullLogger<MultiRepoMcpDispatcher>.Instance,
            sessionLocalWorkflowService: sessionLocal,
            defaultMcpMode: McpExposureMode.Full,
            workflowHandler: workflowHandler));

        WebApplication app = builder.Build();
        app.UseUiTrustBootstrap();
        app.MapGet("/", () => Results.Text("<html><body>AgentBoard</body></html>", "text/html", Encoding.UTF8));
        app.MapUiTrustApi();
        app.MapBoardApi();
        app.MapWorkflowApi();
        app.MapCliApi();
        app.MapMcpEndpoints();
        await app.StartAsync();

        HttpClient client = new(new SocketsHttpHandler { UseCookies = false })
        {
            BaseAddress = new Uri(app.Urls.First())
        };
        return new TestServerHost(app, client, manager, delegatedService, uiTrustGuard);
    }

    private sealed class TestServerHost(
        WebApplication app,
        HttpClient client,
        BoardRepositoryManager manager,
        DelegatedWorkflowService delegatedService,
        UiTrustGuard uiTrustGuard) : IAsyncDisposable
    {
        public HttpClient Client => client;
        public BoardRepositoryManager Manager => manager;
        public DelegatedWorkflowService DelegatedService => delegatedService;
        public UiTrustGuard UiTrustGuard => uiTrustGuard;

        public async ValueTask DisposeAsync()
        {
            client.Dispose();
            await app.StopAsync();
            await app.DisposeAsync();
            await manager.DisposeAsync();
        }
    }

    private sealed class RecordingHarnessAdapter : IHarnessAdapter
    {
        private readonly ConcurrentQueue<string> _launched = new();
        private readonly ConcurrentQueue<string> _cancelled = new();
        private readonly ConcurrentQueue<(string SessionId, string Prompt)> _sentPrompts = new();

        public Enum_SessionRunState DefaultRunState { get; set; } = Enum_SessionRunState.Running;
        public IReadOnlyList<string> LaunchedSessions => [.. _launched];
        public ConcurrentQueue<string> CancelledSessions => _cancelled;
        public IReadOnlyList<(string SessionId, string Prompt)> SentPrompts => [.. _sentPrompts];

        public string Name => AdapterConsts.ADAPTER_PASEO;
        public bool IsAvailable => true;
        public string StatusSummary => "Recording stub available";
        public HarnessCapabilities Capabilities => new()
        {
            DisplayName = "Paseo Stub",
            SupportsSessionResume = true,
            SupportsLiveSteering = true,
            SupportsInterruptWithoutArchive = true
        };

        public string BuildSessionOpenHint(string sessionId) => $"stub:{sessionId}";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            string sid = $"paseo-stub-{Guid.NewGuid():N}";
            _launched.Enqueue(sid);
            return Task.FromResult(new AdapterLaunchResult { SessionId = sid, SessionTitle = request.SessionTitle });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            _sentPrompts.Enqueue((sessionId, prompt));
            return Task.FromResult(true);
        }

        public Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken = default)
        {
            _sentPrompts.Enqueue((sessionId, prompt));
            return Task.FromResult(true);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus { RunState = DefaultRunState });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            _cancelled.Enqueue(sessionId);
            return Task.FromResult(true);
        }
    }
}
