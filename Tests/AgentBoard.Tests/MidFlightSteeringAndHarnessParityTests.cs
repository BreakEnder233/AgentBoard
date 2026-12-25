using System.Net;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Protocol;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class MidFlightSteeringAndHarnessParityTests : IDisposable
{
    private readonly string _tempRoot;

    public MidFlightSteeringAndHarnessParityTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-steering-tests-{Guid.NewGuid():N}");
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
            // 忽略测试临时目录清理异常。
        }
    }

    // 行为: AgentBoard/步骤边界补充指令注入严格置于动态尾部且绝不破坏StablePrefix缓存前缀
    [Fact]
    public void WorkflowPromptComposer_SteeringNotes_AppendedToVolatileTailWithoutMutatingStablePrefix()
    {
        string yaml = """
            schemaVersion: 1
            id: steering-cache-test
            name: Steering Cache Test
            kind: workflow
            entry: step1
            steps:
              - id: step1
                kind: agent
                workspace: read_only
                title: 实现核心模块
                prompt: 请完成核心逻辑。
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """;
        WorkflowParseResult parsed = WorkflowYamlParser.Parse(yaml);
        Assert.True(parsed.Succeeded);
        WorkflowCompileResult compiled = new WorkflowCompiler().Compile(new WorkflowSourceDocument(
            "repo:steering-cache-test",
            "steering-cache-test",
            WorkflowSourceLayer.Repo,
            yaml,
            "sha-steering-cache-test",
            _tempRoot,
            null,
            IsReadOnly: false));
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph graph = compiled.Graph!;
        CompiledWorkflowStep step = graph.FindStep("step1")!;

        WorkflowRunRecord run = new()
        {
            RunId = "wft_cache_1",
            TaskId = 65,
            WorkflowId = "steering-cache-test",
            CurrentStepId = "step1",
            CurrentStepToken = "tok_abc",
            CurrentRound = 1,
            StorageDirPath = _tempRoot
        };

        WorkflowPromptComposeOptions baseOptions = new()
        {
            TaskId = 65,
            TaskTitle = "测试 Prefix Cache 稳定性",
            ContextPrefixMarkdown = "# 固定项目上下文\n严禁改动此稳定前缀。",
            PinnedKnowledge =
            [
                new WorkflowInjectedKnowledgeItem("lesson", "lesson:1", "硬边界", "严禁越界修改")
            ],
            DiffMarkdown = "diff --git a/A.cs b/A.cs\n+line"
        };

        ComposedWorkflowStepPrompt withoutSteering = WorkflowPromptComposer.Compose(run, graph, step, baseOptions);

        IReadOnlyList<TaskSteeringNote> notes =
        [
            new TaskSteeringNote
            {
                Id = 10,
                TaskId = 65,
                WorkflowRunId = "wft_cache_1",
                Author = "human",
                Content = "请保持既有 public 接口签名兼容。",
                BaseRevision = 3,
                CreatedAtUtc = new DateTimeOffset(2026, 12, 25, 10, 0, 0, TimeSpan.Zero)
            },
            new TaskSteeringNote
            {
                Id = 11,
                TaskId = 65,
                WorkflowRunId = "wft_cache_1",
                Author = "reviewer",
                Content = "补充一条边界空输入单元测试。",
                BaseRevision = 4,
                CreatedAtUtc = new DateTimeOffset(2026, 12, 25, 10, 1, 0, TimeSpan.Zero)
            }
        ];

        WorkflowPromptComposeOptions steeredOptions = new()
        {
            TaskId = baseOptions.TaskId,
            TaskTitle = baseOptions.TaskTitle,
            ContextPrefixMarkdown = baseOptions.ContextPrefixMarkdown,
            PinnedKnowledge = baseOptions.PinnedKnowledge,
            DiffMarkdown = baseOptions.DiffMarkdown,
            SteeringNotes = notes
        };

        ComposedWorkflowStepPrompt withSteering = WorkflowPromptComposer.Compose(run, graph, step, steeredOptions);

        // 核心不变量：StablePrefix 逐字节零变化（严守 Prefix Cache）
        Assert.False(string.IsNullOrWhiteSpace(withoutSteering.StablePrefix));
        Assert.Equal(withoutSteering.StablePrefix, withSteering.StablePrefix);
        Assert.DoesNotContain(TaskSteeringService.STEERING_PROMPT_HEADING, withSteering.StablePrefix);

        // 动态尾部包含高优先级人类补充指令区块，且位于 Diff 之后
        Assert.Equal(2, withSteering.SteeringNoteCount);
        Assert.Contains(TaskSteeringService.STEERING_PROMPT_HEADING, withSteering.VolatileStepPrompt);
        Assert.Contains("请保持既有 public 接口签名兼容。", withSteering.VolatileStepPrompt);
        Assert.Contains("补充一条边界空输入单元测试。", withSteering.VolatileStepPrompt);
        int diffIdx = withSteering.VolatileStepPrompt.IndexOf("### 变更差异上下文（Diff）", StringComparison.Ordinal);
        int steerIdx = withSteering.VolatileStepPrompt.IndexOf(TaskSteeringService.STEERING_PROMPT_HEADING, StringComparison.Ordinal);
        Assert.True(diffIdx >= 0 && steerIdx > diffIdx, "补充指令必须追加在动态尾部");
        Assert.StartsWith(withSteering.StablePrefix, withSteering.FullPrompt, StringComparison.Ordinal);
    }

    // 行为: AgentBoard/补充指令服务校验乐观并发修订号递增Revision发布活动事件并拒绝终态工单
    [Fact]
    public void TaskSteeringService_EnforcesExpectedRevision_BumpsRevision_EmitsActivity_AndRejectsTerminalTasks()
    {
        using SteeringTestContext ctx = new(_tempRoot, []);
        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "运行中工单",
            Description = "验证补充指令入队与原子消费",
            PublishImmediately = true
        });
        long initialRev = ctx.TaskRepo.GetTaskRevision(task.Id);

        // 1) 正确 ExpectedRevision 入队 -> 递增 Revision 并发布 BoardActivityEvent
        SteeringEnqueueResult r1 = ctx.SteeringService.EnqueueNote(task.Id, new EnqueueSteeringNoteRequest
        {
            Content = "第一条纠偏：优先复用既有 helper",
            Author = "human",
            DeliveryMode = Enum_SteeringDeliveryMode.NextStepBoundary,
            ExpectedRevision = initialRev
        });
        Assert.Equal(initialRev, r1.RevisionBefore);
        Assert.Equal(initialRev + 1, r1.RevisionAfter);
        Assert.Equal(initialRev + 1, r1.Note.BaseRevision);
        Assert.Equal(SteeringDeliveryChannels.QUEUED, r1.Note.DeliveryChannel);
        Assert.Null(r1.Note.ConsumedAtUtc);

        IReadOnlyList<BoardActivityEvent> activities = ctx.Notifier.GetRecentActivities(ctx.RepoId, 20);
        Assert.Contains(activities, a => a.EventKind == "steering_enqueued" && a.TaskId == task.Id && a.Revision == r1.RevisionAfter);

        // 2) 陈旧 ExpectedRevision -> 抛出 StaleRevisionException（不入队、不递增 Revision）
        StaleRevisionException staleEx = Assert.Throws<StaleRevisionException>(() =>
            ctx.SteeringService.EnqueueNote(task.Id, new EnqueueSteeringNoteRequest
            {
                Content = "过期的并发提交",
                ExpectedRevision = initialRev
            }));
        Assert.Equal(initialRev, staleEx.ExpectedRevision);
        Assert.Equal(initialRev + 1, staleEx.CurrentRevision);
        Assert.Equal(1, ctx.SteeringService.GetPendingCount(task.Id));

        // 3) 原子消费后不可重复消费
        IReadOnlyList<TaskSteeringNote> consumed1 = ctx.SteeringService.ConsumePendingForStep(task.Id, null, "exec_step_2");
        Assert.Single(consumed1);
        Assert.Equal(r1.Note.Id, consumed1[0].Id);
        Assert.Equal("exec_step_2", consumed1[0].ConsumedByStepExecutionId);
        Assert.NotNull(consumed1[0].ConsumedAtUtc);
        Assert.Equal(SteeringDeliveryChannels.STEP_BOUNDARY, consumed1[0].DeliveryChannel);
        Assert.Equal(0, ctx.SteeringService.GetPendingCount(task.Id));

        IReadOnlyList<TaskSteeringNote> consumed2 = ctx.SteeringService.ConsumePendingForStep(task.Id, null, "exec_step_3");
        Assert.Empty(consumed2);

        // 4) 终态工单拒绝运行中补充指令 -> 409 STEERING_REJECTED
        ctx.BoardService.CancelTask(task.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "已取消");
        SteeringRejectedException rejected = Assert.Throws<SteeringRejectedException>(() =>
            ctx.SteeringService.EnqueueNote(task.Id, new EnqueueSteeringNoteRequest
            {
                Content = "已取消工单不可插话"
            }));
        Assert.Equal(CliErrorCodes.STEERING_REJECTED, rejected.Code);
        Assert.Equal(task.Id, rejected.TaskId);
    }

    // 行为: AgentBoard/全5大Harness能力声明与LiveIfSupported即时投递及安全降级对齐
    [Fact]
    public async Task AllFiveHarnesses_Capabilities_LiveDelivery_AndSafeDegradation_Parity()
    {
        // --- 1) Antigravity: SupportsLiveSteering=true；200 即时投递，501/失败安全降级入队 ---
        bool antigravitySendSucceeds = true;
        int antigravitySendCalls = 0;
        AntigravityConnectionStore agStore = new();
        agStore.Update("127.0.0.1:41999", "csrf-token-1", "proj-1", null);
        using HttpClient agHttp = new(new StubHttpMessageHandler((req, _) =>
        {
            if (req.RequestUri!.AbsolutePath == AdapterConsts.PATH_GET_CONVERSATION)
            {
                return Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK)
                {
                    Content = new StringContent("""{"conversation":{"state":{"runState":"RUN_STATE_RUNNING"}}}""", Encoding.UTF8, "application/json")
                });
            }
            if (req.RequestUri.AbsolutePath == AdapterConsts.PATH_SEND_CONVERSATION_MESSAGE)
            {
                antigravitySendCalls++;
                return Task.FromResult(new HttpResponseMessage(antigravitySendSucceeds ? HttpStatusCode.OK : HttpStatusCode.NotImplemented)
                {
                    Content = new StringContent("{}", Encoding.UTF8, "application/json")
                });
            }
            return Task.FromResult(new HttpResponseMessage(HttpStatusCode.NotFound));
        }));
        AntigravityHarnessAdapter agAdapter = new(agStore, agHttp);
        Assert.True(agAdapter.Capabilities.SupportsLiveSteering);
        Assert.Null(agAdapter.Capabilities.SteeringDegradationReason);

        // --- 2) Paseo: SupportsLiveSteering=true；活跃会话即时投递，非活跃(exited)安全降级 ---
        FakeSteeringPaseoRunner paseoRunner = new();
        PaseoHarnessAdapter paseoAdapter = new(paseoRunner, _tempRoot);
        await paseoAdapter.ProbeAsync(clearOnFailure: false, CancellationToken.None);
        Assert.True(paseoAdapter.IsAvailable);
        Assert.True(paseoAdapter.Capabilities.SupportsLiveSteering);
        Assert.Null(paseoAdapter.Capabilities.SteeringDegradationReason);

        // --- 3) DeepSeek Harness (RemoteBridge): 支持 /health 能力同步、200 即时投递、409 安全降级 ---
        bool dshLiveAccept = true;
        bool dshHealthSupportsLive = true;
        StubHttpClientFactory dshHttpFactory = new(new StubHttpMessageHandler((req, _) =>
        {
            string path = req.RequestUri!.AbsolutePath;
            if (path.EndsWith("/health", StringComparison.Ordinal))
            {
                string body = $$"""{"ok":true,"supportsLiveSteering":{{(dshHealthSupportsLive ? "true" : "false")}},"capabilities":{"supportsLiveSteering":{{(dshHealthSupportsLive ? "true" : "false")}},"steeringDegradationReason":{{(dshHealthSupportsLive ? "null" : "\"DSH 未开启追发\"")}}},"models":[]}""";
                return Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK)
                {
                    Content = new StringContent(body, Encoding.UTF8, "application/json")
                });
            }
            if (path.EndsWith("/messages", StringComparison.Ordinal))
            {
                return Task.FromResult(dshLiveAccept
                    ? new HttpResponseMessage(HttpStatusCode.OK)
                    {
                        Content = new StringContent("""{"accepted":true,"delivered":true,"deliveryChannel":"live_delivered","sessionId":"dsh-s1"}""", Encoding.UTF8, "application/json")
                    }
                    : new HttpResponseMessage(HttpStatusCode.Conflict)
                    {
                        Content = new StringContent("""{"accepted":false,"code":"STEERING_DEGRADED","error":"会话非活跃"}""", Encoding.UTF8, "application/json")
                    });
            }
            if (path.Contains("/sessions/", StringComparison.Ordinal))
            {
                return Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK)
                {
                    Content = new StringContent("""{"runState":"Running"}""", Encoding.UTF8, "application/json")
                });
            }
            return Task.FromResult(new HttpResponseMessage(HttpStatusCode.NotFound));
        }));
        RemoteBridgeHarnessAdapter dshAdapter = new(new RemoteBridgeRegistration
        {
            AdapterName = "deepseek-harness",
            DisplayName = "DeepSeek Harness",
            BaseUrl = "http://127.0.0.1:4321"
        }, dshHttpFactory, initiallyAvailable: true);
        Assert.True(dshAdapter.Capabilities.SupportsLiveSteering);

        // --- 4 & 5) Claude Code & Codex: 显式 SupportsLiveSteering=false 且带明确降级原因 ---
        CliHarnessAdapter claudeAdapter = new(CliHarnessProfile.CreateClaudeCodeProfile(), _tempRoot);
        CliHarnessAdapter codexAdapter = new(CliHarnessProfile.CreateCodexProfile(), _tempRoot);
        Assert.False(claudeAdapter.Capabilities.SupportsLiveSteering);
        Assert.False(string.IsNullOrWhiteSpace(claudeAdapter.Capabilities.SteeringDegradationReason));
        Assert.False(codexAdapter.Capabilities.SupportsLiveSteering);
        Assert.False(string.IsNullOrWhiteSpace(codexAdapter.Capabilities.SteeringDegradationReason));

        using SteeringTestContext ctx = new(_tempRoot, [agAdapter, paseoAdapter, dshAdapter, claudeAdapter, codexAdapter]);

        // Helper: 创建并置为 Running + 绑定 sessionId
        TaskItem CreateRunningTask(string adapterName, string sessionId)
        {
            TaskItem t = ctx.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = $"Harness {adapterName} Steering",
                AdapterName = adapterName,
                PublishImmediately = true
            });
            TaskItem claimed = ctx.BoardService.TryClaimNextQueuedTask(_ => true)!;
            ctx.BoardService.BindExecutionContext(claimed.Id, sessionId, claimed.Title, null, null, adapterName: adapterName);
            return ctx.BoardService.GetTaskDetail(claimed.Id)!.Task;
        }

        // Antigravity: 成功即时投递 + 失败安全降级
        TaskItem agTask = CreateRunningTask(AdapterConsts.ADAPTER_ANTIGRAVITY, "ag-conv-1");
        SteeringEnqueueResult agOk = await ctx.Coordinator.SteerTaskAsync(agTask.Id, new EnqueueSteeringNoteRequest
        {
            Content = "Antigravity 即时纠偏",
            DeliveryMode = Enum_SteeringDeliveryMode.LiveIfSupported
        }, CancellationToken.None);
        Assert.True(agOk.LiveDelivered);
        Assert.False(agOk.DegradedToQueue);
        Assert.Equal(SteeringDeliveryChannels.LIVE_DELIVERED, agOk.Note.DeliveryChannel);
        Assert.NotNull(agOk.Note.ConsumedAtUtc);
        Assert.Equal(1, antigravitySendCalls);

        antigravitySendSucceeds = false;
        SteeringEnqueueResult agDegraded = await ctx.Coordinator.SteerTaskAsync(agTask.Id, new EnqueueSteeringNoteRequest
        {
            Content = "Antigravity 失败降级",
            DeliveryMode = Enum_SteeringDeliveryMode.LiveIfSupported
        }, CancellationToken.None);
        Assert.False(agDegraded.LiveDelivered);
        Assert.True(agDegraded.DegradedToQueue);
        Assert.Equal(SteeringDeliveryChannels.DEGRADED_TO_STEP_BOUNDARY, agDegraded.Note.DeliveryChannel);
        Assert.Null(agDegraded.Note.ConsumedAtUtc);
        Assert.Equal(1, ctx.SteeringService.GetPendingCount(agTask.Id));

        // Paseo: 活跃会话即时投递 + 非活跃会话安全降级（不调 send）
        TaskItem paseoTask = CreateRunningTask(AdapterConsts.ADAPTER_PASEO, "ag_paseo_live");
        paseoRunner.InspectStatus = "running";
        SteeringEnqueueResult paseoOk = await ctx.Coordinator.SteerTaskAsync(paseoTask.Id, new EnqueueSteeringNoteRequest
        {
            Content = "Paseo 活跃即时投递",
            DeliveryMode = Enum_SteeringDeliveryMode.LiveIfSupported
        }, CancellationToken.None);
        Assert.True(paseoOk.LiveDelivered);
        Assert.Equal(SteeringDeliveryChannels.LIVE_DELIVERED, paseoOk.Note.DeliveryChannel);
        Assert.Equal(1, paseoRunner.SendCallCount);

        paseoRunner.InspectStatus = "exited";
        SteeringEnqueueResult paseoDegraded = await ctx.Coordinator.SteerTaskAsync(paseoTask.Id, new EnqueueSteeringNoteRequest
        {
            Content = "Paseo 非活跃安全降级",
            DeliveryMode = Enum_SteeringDeliveryMode.LiveIfSupported
        }, CancellationToken.None);
        Assert.False(paseoDegraded.LiveDelivered);
        Assert.True(paseoDegraded.DegradedToQueue);
        Assert.Equal(SteeringDeliveryChannels.DEGRADED_TO_STEP_BOUNDARY, paseoDegraded.Note.DeliveryChannel);
        Assert.Null(paseoDegraded.Note.ConsumedAtUtc);
        Assert.Equal(1, paseoRunner.SendCallCount); // 非活跃会话未误发 send

        // DeepSeek Harness (RemoteBridge): 活跃即时投递 + 409 安全降级 + /health 动态更新能力
        TaskItem dshTask = CreateRunningTask("deepseek-harness", "dsh-s1");
        SteeringEnqueueResult dshOk = await ctx.Coordinator.SteerTaskAsync(dshTask.Id, new EnqueueSteeringNoteRequest
        {
            Content = "DSH 活跃即时投递",
            DeliveryMode = Enum_SteeringDeliveryMode.LiveIfSupported
        }, CancellationToken.None);
        Assert.True(dshOk.LiveDelivered);
        Assert.Equal(SteeringDeliveryChannels.LIVE_DELIVERED, dshOk.Note.DeliveryChannel);

        dshLiveAccept = false;
        SteeringEnqueueResult dshDegraded = await ctx.Coordinator.SteerTaskAsync(dshTask.Id, new EnqueueSteeringNoteRequest
        {
            Content = "DSH 409 降级",
            DeliveryMode = Enum_SteeringDeliveryMode.LiveIfSupported
        }, CancellationToken.None);
        Assert.False(dshDegraded.LiveDelivered);
        Assert.True(dshDegraded.DegradedToQueue);
        Assert.Equal(SteeringDeliveryChannels.DEGRADED_TO_STEP_BOUNDARY, dshDegraded.Note.DeliveryChannel);
        Assert.Null(dshDegraded.Note.ConsumedAtUtc);

        dshHealthSupportsLive = false;
        await dshAdapter.ProbeAsync(clearOnFailure: false, CancellationToken.None);
        Assert.False(dshAdapter.Capabilities.SupportsLiveSteering);
        Assert.Equal("DSH 未开启追发", dshAdapter.Capabilities.SteeringDegradationReason);

        // Claude Code & Codex: 永不中插运行中子进程，统一安全降级入队
        foreach (string cliName in new[] { AdapterConsts.ADAPTER_CLAUDE_CODE, AdapterConsts.ADAPTER_CODEX })
        {
            TaskItem cliTask = CreateRunningTask(cliName, $"{cliName}-sess-1");
            SteeringEnqueueResult cliRes = await ctx.Coordinator.SteerTaskAsync(cliTask.Id, new EnqueueSteeringNoteRequest
            {
                Content = $"{cliName} 运行中补充指令",
                DeliveryMode = Enum_SteeringDeliveryMode.LiveIfSupported
            }, CancellationToken.None);
            Assert.False(cliRes.LiveDelivered);
            Assert.True(cliRes.DegradedToQueue);
            Assert.False(cliRes.SupportsLiveSteering);
            Assert.False(string.IsNullOrWhiteSpace(cliRes.DegradationReason));
            Assert.Equal(SteeringDeliveryChannels.DEGRADED_TO_STEP_BOUNDARY, cliRes.Note.DeliveryChannel);
            Assert.Null(cliRes.Note.ConsumedAtUtc);
            Assert.Equal(1, ctx.SteeringService.GetPendingCount(cliTask.Id));
        }
    }

    // 行为: AgentBoard/工作流步骤推进边界自动消费未读补充指令并注入下一步提示词尾部
    [Fact]
    public async Task WorkflowCoordinator_ConsumesPendingSteeringAtNextStepBoundary_ExactlyOnce()
    {
        RecordingSteeringAdapter primary = new("primary", supportsLiveSteering: false);
        using SteeringTestContext ctx = new(_tempRoot, [primary]);

        TaskItem wfTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "工作流步骤边界插话回归",
            Description = "验证 explore -> draft_plan 边界消费",
            WorkflowId = "builtin:plan-review-implement",
            AdapterName = "primary",
            Model = "model-a",
            AutoMerge = true,
            AllowedScopes = ["Src/**"],
            PublishImmediately = true
        });

        TaskItem claimed = ctx.BoardService.TryClaimNextQueuedTask(ctx.Coordinator.CanDispatchTask)!;
        await ctx.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        TaskItem afterStep1 = ctx.BoardService.GetTaskDetail(wfTask.Id)!.Task;
        string runId = afterStep1.WorkflowRunId!;
        WorkflowRunRecord run1 = ctx.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("explore", run1.CurrentStepId);

        // 在步骤 1 运行期间追加 2 条补充指令（1 条 NextStepBoundary，1 条 LiveIfSupported 安全降级）
        await ctx.Coordinator.SteerTaskAsync(wfTask.Id, new EnqueueSteeringNoteRequest
        {
            Content = "纠偏1：方案需涵盖非 Git 目录模式",
            Author = "human",
            DeliveryMode = Enum_SteeringDeliveryMode.NextStepBoundary
        }, CancellationToken.None);
        SteeringEnqueueResult degraded = await ctx.Coordinator.SteerTaskAsync(wfTask.Id, new EnqueueSteeringNoteRequest
        {
            Content = "纠偏2：接口名称统一使用 Steer",
            Author = "human",
            DeliveryMode = Enum_SteeringDeliveryMode.LiveIfSupported
        }, CancellationToken.None);
        Assert.True(degraded.DegradedToQueue);
        Assert.Equal(2, ctx.SteeringService.GetPendingCount(wfTask.Id, runId));

        // 推进到步骤 2 (draft_plan) -> 自动消费并注入动态尾部
        WorkflowTaskOperationResult adv = await ctx.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run1.CurrentStepToken!,
            Summary = "explore done"
        }, CancellationToken.None);
        Assert.True(adv.Succeeded);
        Assert.Equal("draft_plan", adv.Run!.CurrentStepId);
        Assert.Equal(0, ctx.SteeringService.GetPendingCount(wfTask.Id, runId));

        // 验证注入的提示词包含全部 2 条补充指令且位于动态尾部
        Assert.NotNull(adv.CurrentPrompt);
        Assert.Equal(2, adv.CurrentPrompt!.SteeringNoteCount);
        Assert.Contains(TaskSteeringService.STEERING_PROMPT_HEADING, adv.CurrentPrompt.VolatileStepPrompt);
        Assert.Contains("纠偏1：方案需涵盖非 Git 目录模式", adv.CurrentPrompt.VolatileStepPrompt);
        Assert.Contains("纠偏2：接口名称统一使用 Steer", adv.CurrentPrompt.VolatileStepPrompt);
        Assert.DoesNotContain(TaskSteeringService.STEERING_PROMPT_HEADING, adv.CurrentPrompt.StablePrefix);

        // 真实发往适配器的提示词（复用了 explore 会话）包含补充指令
        string sentToAdapter = primary.SentPrompts.Last();
        Assert.Contains("纠偏1：方案需涵盖非 Git 目录模式", sentToAdapter);
        Assert.Contains("纠偏2：接口名称统一使用 Steer", sentToAdapter);

        // 数据库记录已标注 ConsumedByStepExecutionId = step2 executionId
        IReadOnlyList<TaskSteeringNote> allNotes = ctx.SteeringService.GetNotes(wfTask.Id);
        Assert.Equal(2, allNotes.Count);
        Assert.All(allNotes, n =>
        {
            Assert.NotNull(n.ConsumedAtUtc);
            Assert.Equal(adv.Run.CurrentExecutionId, n.ConsumedByStepExecutionId);
        });
    }

    // 行为: AgentBoard/MCP入口board_send_message(Steering)与board_list_messages(steeringOnly)全链路与错误码映射
    [Fact]
    public async Task McpDispatcher_BoardSendMessageSteering_SupportsQueueListRevisionAndRejectsTerminal()
    {
        RecordingSteeringAdapter adapter = new(AdapterConsts.ADAPTER_CLAUDE_CODE, supportsLiveSteering: false);
        using SteeringTestContext ctx = new(_tempRoot, [adapter]);

        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "MCP 插话测试",
            AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE,
            PublishImmediately = true
        });
        long rev0 = ctx.TaskRepo.GetTaskRevision(task.Id);

        // 1) board_send_message(kind="Steering") 入队成功
        using JsonDocument steerArgs = JsonDocument.Parse($$"""
            {
              "targetTaskId": {{task.Id}},
              "kind": "Steering",
              "content": "通过 MCP 追加补充指令",
              "live": true,
              "expectedRevision": {{rev0}}
            }
            """);
        McpToolExecutionResult sendRes = await ctx.McpDispatcher.ExecuteToolAsync(
            "board_send_message",
            steerArgs.RootElement,
            new McpToolCallContext(),
            CancellationToken.None);
        Assert.False(sendRes.IsError);
        using JsonDocument sendDoc = JsonDocument.Parse(sendRes.TextContent);
        Assert.True(sendDoc.RootElement.GetProperty("degradedToQueue").GetBoolean());
        Assert.Equal(rev0 + 1, sendDoc.RootElement.GetProperty("revisionAfter").GetInt64());

        // 2) board_list_messages(steeringOnly=true) 查询队列
        using JsonDocument listArgs = JsonDocument.Parse($$"""{"taskId":{{task.Id}},"steeringOnly":true}""");
        McpToolExecutionResult listRes = await ctx.McpDispatcher.ExecuteToolAsync(
            "board_list_messages",
            listArgs.RootElement,
            new McpToolCallContext(),
            CancellationToken.None);
        Assert.False(listRes.IsError);
        using JsonDocument listDoc = JsonDocument.Parse(listRes.TextContent);
        Assert.Equal(1, listDoc.RootElement.GetProperty("pendingCount").GetInt32());
        Assert.False(listDoc.RootElement.GetProperty("supportsLiveSteering").GetBoolean());

        // 3) 过期 expectedRevision -> 409 STALE_REVISION
        using JsonDocument staleArgs = JsonDocument.Parse($$"""
            {
              "targetTaskId": {{task.Id}},
              "kind": "Steering",
              "content": "过期修订",
              "expectedRevision": {{rev0}}
            }
            """);
        McpToolExecutionResult staleRes = await ctx.McpDispatcher.ExecuteToolAsync(
            "board_send_message",
            staleArgs.RootElement,
            new McpToolCallContext(),
            CancellationToken.None);
        Assert.True(staleRes.IsError);
        Assert.Equal(CliErrorCodes.STALE_REVISION, staleRes.ErrorCode);
        Assert.Equal(StatusCodes.Status409Conflict, staleRes.SuggestedHttpStatusCode);

        // 4) 终态工单 -> 409 STEERING_REJECTED
        ctx.BoardService.CancelTask(task.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "取消");
        using JsonDocument termArgs = JsonDocument.Parse($$"""
            {
              "targetTaskId": {{task.Id}},
              "kind": "Steering",
              "content": "终态插话"
            }
            """);
        McpToolExecutionResult termRes = await ctx.McpDispatcher.ExecuteToolAsync(
            "board_send_message",
            termArgs.RootElement,
            new McpToolCallContext(),
            CancellationToken.None);
        Assert.True(termRes.IsError);
        Assert.Equal(CliErrorCodes.STEERING_REJECTED, termRes.ErrorCode);
        Assert.Equal(StatusCodes.Status409Conflict, termRes.SuggestedHttpStatusCode);
    }

    private sealed class SteeringTestContext : IDisposable
    {
        public string RepoId { get; } = "repo-steering-test";
        public BoardChangeNotifier Notifier { get; } = new();
        public SqliteTaskRepository TaskRepo { get; }
        public SqliteSteeringNoteRepository SteeringRepo { get; }
        public SqliteWorkflowRunRepository WorkflowRepo { get; }
        public TaskSteeringService SteeringService { get; }
        public TaskBoardService BoardService { get; }
        public TaskExecutionCoordinator Coordinator { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }
        public BoardMcpToolDispatcher McpDispatcher { get; }

        public SteeringTestContext(string tempRoot, IReadOnlyList<IHarnessAdapter> adapters)
        {
            string repoDir = Path.Combine(tempRoot, $"repo-{Guid.NewGuid():N}");
            string dataDir = Path.Combine(tempRoot, $"data-{Guid.NewGuid():N}");
            Directory.CreateDirectory(repoDir);
            Directory.CreateDirectory(dataDir);
            string dbPath = Path.Combine(dataDir, "agent-board.db");

            BoardProjectConfig config = new()
            {
                RepositoryId = RepoId,
                RepositoryName = "SteeringTestRepo",
                RepositoryRoot = repoDir,
                DataDirectory = dataDir,
                DefaultAdapter = adapters.FirstOrDefault()?.Name ?? AdapterConsts.ADAPTER_CLAUDE_CODE,
                VcsKind = Enum_VcsKind.Directory,
                RequireTestBeforeSubmit = false,
                ReviewPolicy = Enum_ReviewPolicy.None
            };

            TaskRepo = new SqliteTaskRepository(dbPath);
            TaskRepo.Initialize();
            SteeringRepo = new SqliteSteeringNoteRepository(dbPath, TaskRepo);
            WorkflowRepo = new SqliteWorkflowRunRepository(TaskRepo);
            WorkflowRepo.Initialize();

            SqliteTaskMessageRepository msgRepo = new(dbPath, TaskRepo);
            TaskMessageService msgService = new(TaskRepo, msgRepo, Notifier);
            SteeringService = new TaskSteeringService(TaskRepo, SteeringRepo, Notifier, RepoId);

            BoardService = new TaskBoardService(
                TaskRepo,
                config,
                Notifier,
                messageService: msgService);

            HarnessAdapterRegistry registry = new(adapters.Count > 0 ? adapters : [new RecordingSteeringAdapter("primary", true)]);
            SessionWakeHub wakeHub = new(Notifier);
            WorkflowWaitHub wfWaitHub = new(Notifier);
            ProcessRunner processRunner = new();
            DirectorySnapshotWorkspaceProvider vcsProvider = new(config);
            AdapterPromptProfileResolver promptResolver = new(registry, BoardService);
            TaskDeliveryGateService deliveryGate = new(BoardService, vcsProvider);

            WorkflowCoordinator = new WorkflowCoordinator(
                BoardService,
                WorkflowRepo,
                vcsProvider,
                registry,
                promptResolver,
                deliveryGate,
                wfWaitHub,
                processRunner,
                Path.Combine(dataDir, "global-workflows"),
                NullLogger<WorkflowCoordinator>.Instance,
                steeringService: SteeringService);

            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                gitManager: null,
                registry,
                wakeHub,
                NullLogger<TaskExecutionCoordinator>.Instance,
                messageService: msgService,
                promptProfileResolver: promptResolver,
                vcsProvider: vcsProvider,
                processRunner: processRunner,
                deliveryGateService: deliveryGate,
                steeringService: SteeringService);

            Coordinator.AttachWorkflowCoordinator(WorkflowCoordinator);
            WorkflowCoordinator.AttachTaskCoordinator(Coordinator);

            McpDispatcher = new BoardMcpToolDispatcher(
                BoardService,
                Coordinator,
                registry,
                wakeHub,
                messageService: msgService,
                promptProfileResolver: promptResolver,
                vcsProvider: vcsProvider,
                steeringService: SteeringService);
        }

        public void Dispose()
        {
            Coordinator.Dispose();
            WorkflowCoordinator.Dispose();
        }
    }

    private sealed class RecordingSteeringAdapter : IHarnessAdapter
    {
        private int _seq;
        public List<string> LaunchedPrompts { get; } = [];
        public List<string> SentPrompts { get; } = [];

        public RecordingSteeringAdapter(string name, bool supportsLiveSteering)
        {
            Name = name;
            Capabilities = new HarnessCapabilities
            {
                DisplayName = name,
                TransportKind = Enum_HarnessTransportKind.LocalCli,
                SupportsSessionResume = true,
                SupportsLiveSteering = supportsLiveSteering,
                SteeringDegradationReason = supportsLiveSteering ? null : $"{name} 不支持运行中原地追发，已降级至步骤边界队列。",
                PromptProfile = HarnessPromptProfile.Generic
            };
        }

        public string Name { get; }
        public bool IsAvailable => true;
        public string StatusSummary => "OK";
        public HarnessCapabilities Capabilities { get; }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchedPrompts.Add(request.Prompt);
            string id = $"{Name}-sess-{Interlocked.Increment(ref _seq)}";
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = id,
                SessionTitle = request.SessionTitle,
                OpenHint = id
            });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            SentPrompts.Add(prompt);
            return Task.FromResult(true);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running, OpenHint = sessionId });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class FakeSteeringPaseoRunner : IPaseoCliRunner
    {
        public bool IsCliInstalled => true;
        public string? ResolvedCliPath => "paseo";
        public bool SupportsDirectMultiLineArgs => true;
        public string InspectStatus { get; set; } = "running";
        public int SendCallCount { get; private set; }

        public Task<PaseoCliResult> RunAsync(IReadOnlyList<string> arguments, string? workingDirectory, CancellationToken cancellationToken)
        {
            string cmd = arguments.Count > 0 ? arguments[0] : string.Empty;
            if (cmd == "daemon" || cmd == "status" || cmd == "ls")
            {
                return Task.FromResult(new PaseoCliResult(0, """{"localDaemon":"running"}""", string.Empty));
            }
            if (cmd == "inspect")
            {
                return Task.FromResult(new PaseoCliResult(0, $$$"""{"agent":{"status":"{{{InspectStatus}}}"}}""", string.Empty));
            }
            if (cmd == "send")
            {
                SendCallCount++;
                return Task.FromResult(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
            }
            return Task.FromResult(new PaseoCliResult(0, "{}", string.Empty));
        }
    }

    private sealed class StubHttpMessageHandler(Func<HttpRequestMessage, CancellationToken, Task<HttpResponseMessage>> handler) : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
            => handler(request, cancellationToken);
    }

    private sealed class StubHttpClientFactory(HttpMessageHandler handler) : IHttpClientFactory
    {
        public HttpClient CreateClient(string name) => new(handler, disposeHandler: false);
    }
}
