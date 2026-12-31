using System.Net;
using System.Text;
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
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Storage;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class WorkflowPhase1TierModelDeltaTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowPhase1TierModelDeltaTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"agentboard-wf-p1-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
        try { if (Directory.Exists(_tempRoot)) Directory.Delete(_tempRoot, recursive: true); } catch { }
    }

    // 行为: 5大Harness未配置模型档位时按各自安全策略降级，绝不把非法字面量"lite"透传给不支持它的运行环境
    [Fact]
    public async Task FiveHarnesses_ResolveUnconfiguredTierFallback_SafelyDowngradesPerHarness()
    {
        // 1) Antigravity: pro -> pro, flash -> flash, lite/flash_lite -> flash_lite
        AntigravityConnectionStore agStore = new(Path.Combine(_tempRoot, "ag.json"));
        using HttpClient agHttp = new();
        IHarnessAdapter antigravity = new AntigravityHarnessAdapter(agStore, agHttp);
        Assert.Equal("pro", antigravity.ResolveUnconfiguredTierFallback("pro", "pro"));
        Assert.Equal("flash", antigravity.ResolveUnconfiguredTierFallback("flash", "pro"));
        Assert.Equal("flash_lite", antigravity.ResolveUnconfiguredTierFallback("lite", "pro"));
        Assert.Equal("flash_lite", antigravity.ResolveUnconfiguredTierFallback("flash_lite", "pro"));

        // 2) Claude Code: pro -> opus, flash -> sonnet, lite -> haiku
        IHarnessAdapter claudeCode = new CliHarnessAdapter(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Executable = "claude",
            ArgumentTemplates = ["-p", "{prompt}"],
            ModelAliasMap = CliModelDiscovery.BuildClaudeCodeAliasMap(),
            PromptProfile = HarnessPromptProfile.ClaudeCode
        });
        Assert.Equal("opus", claudeCode.ResolveUnconfiguredTierFallback("pro", "claude-sonnet-4-6"));
        Assert.Equal("sonnet", claudeCode.ResolveUnconfiguredTierFallback("flash", "claude-sonnet-4-6"));
        Assert.Equal("haiku", claudeCode.ResolveUnconfiguredTierFallback("lite", "claude-sonnet-4-6"));

        // 3) Codex: 未配置验证别名时安全回退 fallbackModel；显式配置别名时才映射
        IHarnessAdapter codexDefault = new CliHarnessAdapter(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CODEX,
            Executable = "codex",
            ArgumentTemplates = ["exec", "{prompt}"],
            PromptProfile = HarnessPromptProfile.Codex
        });
        Assert.Equal("gpt-5.4", codexDefault.ResolveUnconfiguredTierFallback("lite", "gpt-5.4"));
        Assert.Equal("gpt-5.4", codexDefault.ResolveUnconfiguredTierFallback("flash", "gpt-5.4"));

        IHarnessAdapter codexAliased = new CliHarnessAdapter(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CODEX,
            Executable = "codex",
            ArgumentTemplates = ["exec", "{prompt}"],
            ModelAliasMap = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) { ["lite"] = "gpt-5.1-codex-mini" },
            PromptProfile = HarnessPromptProfile.Codex
        });
        Assert.Equal("gpt-5.1-codex-mini", codexAliased.ResolveUnconfiguredTierFallback("lite", "gpt-5.4"));
        Assert.Equal("gpt-5.4", codexAliased.ResolveUnconfiguredTierFallback("pro", "gpt-5.4"));

        // 4) Paseo: 仅有效 Provider 为 antigravity 时映射 pro/flash/flash_lite；非 Antigravity 绝不跨 Provider 跳转
        PaseoHarnessAdapter paseoClaudeOnly = new(new FakePaseoCliRunner(
            """{"providers":[{"id":"claude","status":"available"}]}""",
            new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
            {
                ["claude"] = """{"models":[{"id":"claude-sonnet-4-6","name":"Claude Sonnet"}]}"""
            }));
        await paseoClaudeOnly.RefreshModelsAsync(CancellationToken.None);
        Assert.Equal("claude/claude-sonnet-4-6", paseoClaudeOnly.ResolveUnconfiguredTierFallback("lite", "claude/claude-sonnet-4-6"));
        Assert.Equal("auto", paseoClaudeOnly.ResolveUnconfiguredTierFallback("lite", "auto"));

        PaseoHarnessAdapter paseoDual = new(new FakePaseoCliRunner(
            """{"providers":[{"id":"antigravity","status":"available"},{"id":"claude","status":"available"}]}""",
            new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
            {
                ["antigravity"] = """{"models":[{"id":"gemini-4-neon","name":"Gemini 4 Neon"}]}""",
                ["claude"] = """{"models":[{"id":"claude-sonnet-4-6","name":"Claude Sonnet"}]}"""
            }));
        await paseoDual.RefreshModelsAsync(CancellationToken.None);
        Assert.Equal("flash_lite", paseoDual.ResolveUnconfiguredTierFallback("lite", "gemini-4-neon"));
        Assert.Equal("pro", paseoDual.ResolveUnconfiguredTierFallback("pro", "antigravity/gemini-4-neon"));
        Assert.Equal("claude/claude-sonnet-4-6", paseoDual.ResolveUnconfiguredTierFallback("lite", "claude/claude-sonnet-4-6"));

        // 5) DeepSeek Harness (RemoteBridge): 读取 /health 模型 tier 字段，未命中回退，并具备专用 RemoteBridge PromptProfile
        using StubHttpClientFactory dshHttp = new(_ => new HttpResponseMessage(HttpStatusCode.OK)
        {
            Content = new StringContent(
                """{"ok":true,"models":[{"modelId":"deepseek/deepseek-reasoner","tier":"pro"},{"modelId":"deepseek/deepseek-chat","tier":"flash"}]}""",
                Encoding.UTF8,
                "application/json")
        });
        RemoteBridgeHarnessAdapter dsh = new(
            new RemoteBridgeRegistration { AdapterName = "dsh", DisplayName = "DeepSeek Harness", BaseUrl = "http://127.0.0.1:3999/api/agent-board/bridge" },
            dshHttp);
        Assert.True((await dsh.ProbeAsync(false, CancellationToken.None)).Connected);
        Assert.Equal("deepseek/deepseek-reasoner", dsh.ResolveUnconfiguredTierFallback("pro", "deepseek/deepseek-chat"));
        Assert.Equal("deepseek/deepseek-chat", dsh.ResolveUnconfiguredTierFallback("flash", "deepseek/deepseek-chat"));
        Assert.Equal("deepseek/deepseek-chat", dsh.ResolveUnconfiguredTierFallback("lite", "deepseek/deepseek-chat"));
        Assert.Same(HarnessPromptProfile.RemoteBridge, dsh.Capabilities.PromptProfile);
        Assert.True(dsh.Capabilities.PromptProfile.SupportsSubagentDelegation);
        Assert.False(string.IsNullOrWhiteSpace(dsh.Capabilities.PromptProfile.SubagentGuidance));
    }

    // 行为: Compiler与Validator支持adapter/model使用{{inputs.*}}及子流程with透传，严禁{{steps.*}}并诊断非法格式
    [Fact]
    public void WorkflowCompilerAndValidator_ValidatesParameterizedAdapterModelAndRejectsStepHijack()
    {
        WorkflowLibraryStore store = new(Path.Combine(_tempRoot, "wf-lib-routing"));
        Assert.True(store.Save("routed-sub", """
            schemaVersion: 1
            id: routed-sub
            kind: subflow
            entry: review
            inputs:
              subAdapter: { default: dsh }
              subModel: { default: lite }
            exits: [done]
            steps:
              - id: review
                kind: agent
                adapter: "{{inputs.subAdapter}}"
                model: "{{inputs.subModel}}"
                prompt: "review"
                next: done
            """, WorkflowSaveScope.Global).Succeeded);

        Assert.True(store.Save("routed-main", """
            schemaVersion: 1
            id: routed-main
            kind: workflow
            entry: impl
            inputs:
              devAdapter: { default: claude-code }
              devModel: { default: flash }
              auditAdapter: { default: dsh }
              auditModel: { default: pro }
            defaults:
              adapter: "{{inputs.devAdapter}}"
              model: "{{inputs.devModel}}"
            steps:
              - id: impl
                kind: agent
                prompt: "implement"
                next: call_review
              - id: call_review
                kind: subflow
                uses: global:routed-sub
                with:
                  subAdapter: "{{inputs.auditAdapter}}"
                  subModel: "{{inputs.auditModel}}"
                exits: { done: done_deliver }
              - id: done_deliver
                kind: deliver
                mode: complete
            """, WorkflowSaveScope.Global).Succeeded);

        WorkflowCompileResult ok = store.LoadAndCompile("global:routed-main");
        Assert.True(ok.Succeeded, string.Join(" | ", ok.Diagnostics.Select(d => $"{d.Code}: {d.Message}")));
        (string? rAdapter, string? rModel) = WorkflowPromptComposer.RenderStepRoutingFromInputs(
            ok.Graph!,
            ok.Graph!.GetStepRequired("call_review/review"),
            new Dictionary<string, string> { ["auditAdapter"] = "codex", ["auditModel"] = "gpt-5.4" });
        Assert.Equal("codex", rAdapter);
        Assert.Equal("gpt-5.4", rModel);

        // 直接 {{steps.*}} 与经子流程 with 间接传入 {{steps.*}} 均必须拦截
        WorkflowCompileResult hijackRes = new WorkflowCompiler().CompileFromYaml("""
            schemaVersion: 1
            id: direct-hijack
            kind: workflow
            entry: a
            steps:
              - { id: a, kind: agent, prompt: "first", next: b }
              - { id: b, kind: agent, model: "{{steps.a.summary}}", prompt: "second", next: d }
              - { id: d, kind: deliver, mode: complete }
            """);
        Assert.False(hijackRes.Succeeded);
        Assert.Contains(hijackRes.Diagnostics, d => d.Code == "ROUTING_STEP_TEMPLATE_FORBIDDEN");

        WorkflowSaveResult transitiveSave = store.Save("transitive-hijack", """
            schemaVersion: 1
            id: transitive-hijack
            kind: workflow
            entry: a
            steps:
              - { id: a, kind: agent, prompt: "first", next: call_sub }
              - id: call_sub
                kind: subflow
                uses: global:routed-sub
                with: { subModel: "{{steps.a.summary}}" }
                exits: { done: d }
              - { id: d, kind: deliver, mode: complete }
            """, WorkflowSaveScope.Global);
        Assert.False(transitiveSave.Succeeded);
        Assert.Contains(transitiveSave.Diagnostics, d => d.Code == "ROUTING_STEP_TEMPLATE_FORBIDDEN");

        // 格式非法报 Error；合法自定义非内置适配器报 Warning
        WorkflowCompileResult badRes = new WorkflowCompiler().CompileFromYaml("""
            schemaVersion: 1
            id: bad-format
            kind: workflow
            entry: a
            steps:
              - { id: a, kind: agent, adapter: "bad adapter!", model: "--dangerously-skip", prompt: "x", next: d }
              - { id: d, kind: deliver, mode: complete }
            """);
        Assert.False(badRes.Succeeded);
        Assert.Contains(badRes.Diagnostics, d => d.Code == "INVALID_STEP_ADAPTER" && !d.IsWarning);
        Assert.Contains(badRes.Diagnostics, d => d.Code == "INVALID_STEP_MODEL" && !d.IsWarning);

        WorkflowCompileResult warnRes = new WorkflowCompiler().CompileFromYaml("""
            schemaVersion: 1
            id: custom-adapter
            kind: workflow
            entry: a
            steps:
              - { id: a, kind: agent, adapter: dsh, model: deepseek/deepseek-chat, prompt: "x", next: d }
              - { id: d, kind: deliver, mode: complete }
            """);
        Assert.True(warnRes.Succeeded);
        Assert.Contains(warnRes.Diagnostics, d => d.Code == "UNKNOWN_STEP_ADAPTER" && d.IsWarning);
    }

    // 行为: SqliteWorkflowRunRepository幂等迁移旧库6个步骤用量与拒收字段并保持向后兼容
    [Fact]
    public void SqliteWorkflowRunRepository_MigratesLegacySchemaIdempotentlyAndPersistsUsageFields()
    {
        string dbPath = Path.Combine(_tempRoot, "legacy-wf.db");
        using (SqliteConnection conn = new($"Data Source={dbPath}"))
        {
            conn.Open();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = """
                CREATE TABLE WorkflowRuns (
                    RunId TEXT PRIMARY KEY, CarrierKind INTEGER NOT NULL, TaskId INTEGER NULL, RepoId TEXT NULL,
                    WorkflowId TEXT NOT NULL, WorkflowName TEXT NOT NULL, WorkflowSourceSha256 TEXT NOT NULL,
                    CompiledGraphJson TEXT NOT NULL, InputsJson TEXT NOT NULL, Status INTEGER NOT NULL,
                    CurrentStepId TEXT NULL, CurrentExecutionId TEXT NULL, ActiveSubflowDomainId TEXT NULL,
                    CurrentStepToken TEXT NULL, ApprovalNonce TEXT NULL, TotalStepsExecuted INTEGER NOT NULL,
                    StepGlobalAttemptsJson TEXT NOT NULL, LoopDomainIterationsJson TEXT NOT NULL, StepOutputsJson TEXT NOT NULL,
                    StorageDirPath TEXT NULL, SessionId TEXT NULL, AdapterName TEXT NULL, Model TEXT NULL,
                    LastError TEXT NULL, OutcomeSummary TEXT NULL, CreatedAtUtc TEXT NOT NULL, UpdatedAtUtc TEXT NOT NULL, CompletedAtUtc TEXT NULL
                );
                CREATE TABLE WorkflowStepExecutions (
                    ExecutionId TEXT PRIMARY KEY, RunId TEXT NOT NULL, Sequence INTEGER NOT NULL, StepId TEXT NOT NULL,
                    StepKind INTEGER NOT NULL, SubflowInstanceId TEXT NULL, SubflowDomainId TEXT NULL,
                    GlobalAttempt INTEGER NOT NULL, LoopIteration INTEGER NOT NULL, StepToken TEXT NOT NULL,
                    Status INTEGER NOT NULL, SessionId TEXT NULL, AdapterName TEXT NULL, Model TEXT NULL,
                    TestRunId TEXT NULL, CandidateFingerprint TEXT NULL, Verdict TEXT NULL, NextStepId TEXT NULL,
                    TransitionEdgeKind TEXT NULL, OutputJson TEXT NULL, Error TEXT NULL, StartedAtUtc TEXT NOT NULL, EndedAtUtc TEXT NULL
                );
                INSERT INTO WorkflowRuns VALUES ('wft_legacy',1,1,'r1','global:demo','Demo','sha','{}','{}',0,'s1','exec-1',NULL,'tok-1',NULL,1,'{}','{}','{}',NULL,'sess-1','codex','gpt-5.4',NULL,NULL,'2026-01-01T00:00:00.0000000+00:00','2026-01-01T00:00:00.0000000+00:00',NULL);
                INSERT INTO WorkflowStepExecutions VALUES ('exec-1','wft_legacy',1,'s1',0,NULL,NULL,1,0,'tok-1',5,'sess-1','codex','gpt-5.4',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'2026-01-01T00:00:00.0000000+00:00','2026-01-01T00:01:00.0000000+00:00');
                """;
            cmd.ExecuteNonQuery();
        }

        SqliteWorkflowRunRepository repo = new(dbPath);
        repo.Initialize();
        repo.Initialize();

        WorkflowStepExecutionRecord legacy = repo.GetStepExecution("exec-1")!;
        Assert.Equal(0L, legacy.InputTokens);
        Assert.Null(legacy.UsageSource);
        Assert.Equal(0, legacy.AdvanceRejectionCount);

        legacy.InputTokens = 1234;
        legacy.OutputTokens = 567;
        legacy.CachedTokens = 890;
        legacy.EstimatedCostUsd = 0.0425m;
        legacy.UsageSource = "codex:jsonl";
        legacy.AdvanceRejectionCount = 2;
        repo.UpdateStepExecution(legacy);

        WorkflowStepExecutionRecord reloaded = repo.GetStepExecution("exec-1")!;
        Assert.Equal(1234L, reloaded.InputTokens);
        Assert.Equal(567L, reloaded.OutputTokens);
        Assert.Equal(890L, reloaded.CachedTokens);
        Assert.Equal(0.0425m, reloaded.EstimatedCostUsd);
        Assert.Equal("codex:jsonl", reloaded.UsageSource);
        Assert.Equal(2, reloaded.AdvanceRejectionCount);
    }

    // 行为: WorkflowCoordinator支持启动前解析入口步模板、未配置档位安全降级、PromptProfile透传及复用会话Delta Token统计
    [Fact]
    public async Task WorkflowCoordinator_ResolvesTemplatesSafeFallbackSubagentGuidanceAndDeltaTokens()
    {
        using Phase1RuntimeHarness h = new(_tempRoot);
        h.SaveRepoWorkflow("routed-delta", """
            schemaVersion: 1
            id: routed-delta
            kind: workflow
            entry: step1
            inputs:
              entryAdapter: { default: codex }
              entryModel: { default: lite }
            steps:
              - id: step1
                kind: agent
                adapter: "{{inputs.entryAdapter}}"
                model: "{{inputs.entryModel}}"
                session: reuse
                prompt: "Audit={{harness.auditSubagentGuidance}} | Sub={{harness.subagentGuidance}}"
                next: step2
              - id: step2
                kind: agent
                adapter: "{{inputs.entryAdapter}}"
                model: "{{inputs.entryModel}}"
                session: reuse
                prompt: "step 2 reuse"
                next: step3
              - id: step3
                kind: agent
                adapter: claude-code
                model: lite
                session: fresh
                prompt: "step 3 fresh"
                next: done
              - { id: done, kind: deliver, mode: complete }
            """);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Phase 1 综合运行验证",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:routed-delta",
            AdapterName = AdapterConsts.ADAPTER_CODEX,
            Model = "gpt-5.4",
            PublishImmediately = true
        });

        Assert.Equal(AdapterConsts.ADAPTER_CODEX, h.WorkflowCoordinator.ResolveNextStepAdapter(task, out bool req1));
        Assert.True(req1);

        TaskItem overrideTask = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "覆盖入口适配器",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:routed-delta",
            WorkflowInputs = new Dictionary<string, string> { ["entryAdapter"] = AdapterConsts.ADAPTER_CLAUDE_CODE },
            AdapterName = AdapterConsts.ADAPTER_CODEX,
            Model = "gpt-5.4",
            PublishImmediately = true
        });
        Assert.Equal(AdapterConsts.ADAPTER_CLAUDE_CODE, h.WorkflowCoordinator.ResolveNextStepAdapter(overrideTask, out bool req2));
        Assert.True(req2);

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask()!;
        WorkflowTaskOperationResult startRes = await h.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimed, CancellationToken.None);
        Assert.True(startRes.Succeeded);
        Assert.Single(h.CodexAdapter.Launches);
        Assert.Equal("gpt-5.4", h.CodexAdapter.Launches[0].EffectiveModel);
        Assert.Contains(HarnessPromptProfile.Codex.AuditSubagentGuidance, h.CodexAdapter.Launches[0].Prompt, StringComparison.Ordinal);
        Assert.Contains(HarnessPromptProfile.Codex.SubagentGuidance, h.CodexAdapter.Launches[0].Prompt, StringComparison.Ordinal);

        string sid1 = h.CodexAdapter.Launches[0].SessionId;
        h.CodexAdapter.SetSessionUsage(sid1, new AdapterSessionUsage
        {
            SessionId = sid1, AdapterName = AdapterConsts.ADAPTER_CODEX, Model = "gpt-5.4",
            InputTokens = 1000, OutputTokens = 200, CachedTokens = 300, EstimatedCostUsd = 0.010m, Source = "codex:test"
        });

        WorkflowTaskOperationResult afterStep1 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            startRes.Run!.RunId,
            new WorkflowAdvanceRequest { StepToken = startRes.Run.CurrentStepToken!, Summary = "step1 ok" },
            CancellationToken.None);
        Assert.True(afterStep1.Succeeded);
        Assert.Equal("step2", afterStep1.Run!.CurrentStepId);
        Assert.Single(h.CodexAdapter.Launches);
        Assert.Single(h.CodexAdapter.SentPrompts);

        h.CodexAdapter.SetSessionUsage(sid1, new AdapterSessionUsage
        {
            SessionId = sid1, AdapterName = AdapterConsts.ADAPTER_CODEX, Model = "gpt-5.4",
            InputTokens = 1850, OutputTokens = 550, CachedTokens = 450, EstimatedCostUsd = 0.025m, Source = "codex:test"
        });

        WorkflowTaskOperationResult afterStep2 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            afterStep1.Run.RunId,
            new WorkflowAdvanceRequest { StepToken = afterStep1.Run.CurrentStepToken!, Summary = "step2 ok" },
            CancellationToken.None);
        Assert.True(afterStep2.Succeeded);
        Assert.Equal("step3", afterStep2.Run!.CurrentStepId);
        Assert.Single(h.ClaudeAdapter.Launches);
        Assert.Equal("haiku", h.ClaudeAdapter.Launches[0].EffectiveModel);

        string sid3 = h.ClaudeAdapter.Launches[0].SessionId;
        h.ClaudeAdapter.SetSessionUsage(sid3, new AdapterSessionUsage
        {
            SessionId = sid3, AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE, Model = "haiku",
            InputTokens = 400, OutputTokens = 120, CachedTokens = 50, EstimatedCostUsd = 0.004m, Source = "claude:test"
        });

        WorkflowTaskOperationResult afterStep3 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            afterStep2.Run.RunId,
            new WorkflowAdvanceRequest { StepToken = afterStep2.Run.CurrentStepToken!, Summary = "step3 ok" },
            CancellationToken.None);
        Assert.True(afterStep3.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, afterStep3.Run!.Status);

        IReadOnlyList<WorkflowStepExecutionRecord> executions = h.WorkflowRepo.GetStepExecutions(afterStep3.Run.RunId);
        WorkflowStepExecutionRecord exec1 = executions.Single(e => e.StepId == "step1");
        WorkflowStepExecutionRecord exec2 = executions.Single(e => e.StepId == "step2");
        WorkflowStepExecutionRecord exec3 = executions.Single(e => e.StepId == "step3");

        Assert.Equal((1000L, 200L, 300L, 0.010m, "codex:test"), (exec1.InputTokens, exec1.OutputTokens, exec1.CachedTokens, exec1.EstimatedCostUsd, exec1.UsageSource));
        Assert.Equal((850L, 350L, 150L, 0.015m, "codex:test"), (exec2.InputTokens, exec2.OutputTokens, exec2.CachedTokens, exec2.EstimatedCostUsd, exec2.UsageSource));
        Assert.Equal((400L, 120L, 50L, 0.004m, "claude:test"), (exec3.InputTokens, exec3.OutputTokens, exec3.CachedTokens, exec3.EstimatedCostUsd, exec3.UsageSource));
    }

    // 行为: SessionLocalWorkflowService按运行环境透传AuditSubagentGuidance与{{harness.subagentGuidance}}
    [Fact]
    public void SessionLocalWorkflowService_InjectsHarnessAuditAndSubagentGuidance()
    {
        SessionLocalWorkflowService service = new(Path.Combine(_tempRoot, "session-local-guidance"));
        Assert.True(service.CreateLibraryStore().Save("guidance-flow", """
            schemaVersion: 1
            id: guidance-flow
            kind: workflow
            entry: inspect
            steps:
              - { id: inspect, kind: agent, prompt: "SUB={{harness.subagentGuidance}} || AUDIT={{harness.auditSubagentGuidance}}", next: done }
              - { id: done, kind: deliver, mode: complete }
            """, WorkflowSaveScope.Global).Succeeded);

        SessionLocalWorkflowOperationResult agRun = service.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:guidance-flow",
            AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY
        });
        Assert.True(agRun.Succeeded);
        Assert.Contains("invoke_subagent", agRun.CurrentPrompt!.RenderedPrompt, StringComparison.Ordinal);
        Assert.Contains(HarnessPromptProfile.Antigravity.AuditSubagentGuidance, agRun.CurrentPrompt.RenderedPrompt, StringComparison.Ordinal);

        SessionLocalWorkflowOperationResult paseoRun = service.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:guidance-flow",
            AdapterName = AdapterConsts.ADAPTER_PASEO
        });
        Assert.True(paseoRun.Succeeded);
        Assert.Contains("create_agent", paseoRun.CurrentPrompt!.RenderedPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("invoke_subagent", paseoRun.CurrentPrompt.RenderedPrompt, StringComparison.Ordinal);
    }

    // 行为: WorkflowGuardEvaluator同时配置verdictField与expression时执行AND组合求值，并支持括号、数值比较与contains
    [Fact]
    public void WorkflowGuardEvaluator_EvaluatesVerdictAndExpressionCombinedAndEnhancedOperators()
    {
        string storageDir = Path.Combine(_tempRoot, "guard-storage");
        Directory.CreateDirectory(storageDir);
        File.WriteAllText(Path.Combine(storageDir, "report.md"), "Verdict: PASS\nSummary: all checks ok");

        CompiledWorkflowStep checkStep = new()
        {
            Id = "gate",
            LocalStepId = "gate",
            Kind = WorkflowStepKind.Verify,
            VerifyMode = WorkflowVerifyMode.Check,
            Check = new WorkflowCheckSpec
            {
                ArtifactPath = "report.md",
                VerdictField = "Verdict",
                Expression = "{{inputs.score}} >= 80 && ({{inputs.summary}} contains 'passed' || {{inputs.override}} == 'true')"
            }
        };

        WorkflowCheckResult failExpr = WorkflowGuardEvaluator.EvaluateCheckStep(checkStep, new WorkflowCheckEvaluationContext
        {
            StorageDirPath = storageDir,
            TemplateContext = new WorkflowTemplateContext
            {
                Inputs = new Dictionary<string, string> { ["score"] = "60", ["summary"] = "12 tests passed", ["override"] = "false" }
            }
        });
        Assert.False(failExpr.Passed);
        Assert.Equal("EXPRESSION_FALSE", failExpr.FailureCode);

        WorkflowCheckResult passBoth = WorkflowGuardEvaluator.EvaluateCheckStep(checkStep, new WorkflowCheckEvaluationContext
        {
            StorageDirPath = storageDir,
            TemplateContext = new WorkflowTemplateContext
            {
                Inputs = new Dictionary<string, string> { ["score"] = "95", ["summary"] = "All 12 tests PASSED", ["override"] = "false" }
            }
        });
        Assert.True(passBoth.Passed);
        Assert.Equal("pass", passBoth.Verdict);

        Assert.True(WorkflowGuardEvaluator.EvaluateSafeBooleanExpression("10 > 2 && 2 < 10 && 5 <= 5 && 5 >= 5"));
        Assert.False(WorkflowGuardEvaluator.EvaluateSafeBooleanExpression("10 < 2"));
        Assert.True(WorkflowGuardEvaluator.EvaluateSafeBooleanExpression("-1.5 < 0.25 && (false || true) && !(false && true)"));
        Assert.False(WorkflowGuardEvaluator.EvaluateSafeBooleanExpression("(true && false"));
        Assert.True(WorkflowGuardEvaluator.EvaluateSafeBooleanExpression("'Build succeeded with 0 warnings' contains 'succeeded'"));
        Assert.True(WorkflowGuardEvaluator.EvaluateSafeBooleanExpression("!('Build succeeded' contains 'error')"));
        Assert.False(WorkflowGuardEvaluator.EvaluateSafeBooleanExpression("'abc' < '5'"));
    }

    private sealed class FakePaseoCliRunner(string providersJson, IReadOnlyDictionary<string, string> modelsByProvider) : IPaseoCliRunner
    {
        public bool IsCliInstalled => true;
        public string? ResolvedCliPath => "paseo";
        public bool SupportsDirectMultiLineArgs => true;

        public Task<PaseoCliResult> RunAsync(IReadOnlyList<string> arguments, string? workingDirectory, CancellationToken cancellationToken)
        {
            if (arguments.Count >= 2 && arguments[0] == "provider" && arguments[1] == "ls")
                return Task.FromResult(new PaseoCliResult(0, providersJson, string.Empty));
            if (arguments.Count >= 3 && arguments[0] == "provider" && arguments[1] == "models"
                && modelsByProvider.TryGetValue(arguments[2], out string? json))
                return Task.FromResult(new PaseoCliResult(0, json, string.Empty));
            return Task.FromResult(new PaseoCliResult(1, string.Empty, "not found"));
        }
    }

    private sealed class StubHttpClientFactory(Func<HttpRequestMessage, HttpResponseMessage> responder) : IHttpClientFactory, IDisposable
    {
        private readonly HttpClient _client = new(new DelegateHandler(responder));
        public HttpClient CreateClient(string name) => _client;
        public void Dispose() => _client.Dispose();
        private sealed class DelegateHandler(Func<HttpRequestMessage, HttpResponseMessage> responder) : HttpMessageHandler
        {
            protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
                => Task.FromResult(responder(request));
        }
    }

    private sealed class Phase1RuntimeHarness : IDisposable
    {
        private readonly string _dataDir;
        public string RepoRoot { get; }
        public TaskBoardService BoardService { get; }
        public SqliteWorkflowRunRepository WorkflowRepo { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }
        public RecordingAdapter CodexAdapter { get; }
        public RecordingAdapter ClaudeAdapter { get; }

        public Phase1RuntimeHarness(string root)
        {
            string dir = Path.Combine(root, $"rt-{Guid.NewGuid():N}");
            RepoRoot = Path.Combine(dir, "repo");
            string dataDir = Path.Combine(dir, "data");
            _dataDir = dataDir;
            string globalWf = Path.Combine(dir, "global-wf");
            Directory.CreateDirectory(RepoRoot);
            Directory.CreateDirectory(dataDir);
            Directory.CreateDirectory(globalWf);

            BoardProjectConfig config = new()
            {
                RepositoryId = "p1-repo", RepositoryName = "P1Repo", RepositoryRoot = RepoRoot, DataDirectory = dataDir,
                BaseBranch = "main", DefaultAdapter = AdapterConsts.ADAPTER_CODEX, DefaultModel = "gpt-5.4",
                ReviewPolicy = Enum_ReviewPolicy.None, RequireTestBeforeSubmit = false,
                RequireWalkthroughByDefault = false, RequireParentAuditRound = false
            };

            BoardChangeNotifier notifier = new();
            string dbPath = config.ResolveDatabasePath();
            SqliteTaskRepository taskRepo = new(dbPath);
            taskRepo.Initialize();
            WorkflowRepo = new SqliteWorkflowRunRepository(taskRepo);
            WorkflowRepo.Initialize();

            TaskAttachmentService attachService = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
            TaskStorageService storageService = new(taskRepo, config, notifier, attachService);
            TaskMessageService msgService = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
            TaskGovernanceService govService = new(taskRepo, new SqliteTaskGovernanceRepository(taskRepo), config, storageService, notifier, msgService);
            BoardService = new TaskBoardService(taskRepo, config, notifier, null, null, msgService, new BoardRuntimeController(config, notifier), null, attachService, storageService, govService);

            StubProcessRunner proc = new();
            StubVcsProvider vcs = new(RepoRoot);
            TestExecutionQueueService testQueue = new(BoardService, proc, notifier, NullLogger<TestExecutionQueueService>.Instance, vcsProvider: vcs);
            CodexAdapter = new RecordingAdapter(AdapterConsts.ADAPTER_CODEX, HarnessPromptProfile.Codex, (_, fb) => fb);
            ClaudeAdapter = new RecordingAdapter(AdapterConsts.ADAPTER_CLAUDE_CODE, HarnessPromptProfile.ClaudeCode, (tier, fb) => tier.ToLowerInvariant() switch
            {
                "pro" => "opus", "flash" => "sonnet", "lite" or "flash_lite" or "flash-lite" => "haiku", _ => fb
            });

            HarnessAdapterRegistry registry = new([CodexAdapter, ClaudeAdapter]);
            AdapterPromptProfileResolver profileResolver = new(registry, BoardService);
            MergeWaitHub mergeHub = new(BoardService, notifier);
            TaskDeliveryGateService gateService = new(BoardService, vcs, govService, testQueue, storageService);

            WorkflowCoordinator = new WorkflowCoordinator(
                BoardService, WorkflowRepo, vcs, registry, profileResolver, gateService, new WorkflowWaitHub(notifier),
                proc, globalWf, NullLogger<WorkflowCoordinator>.Instance, testQueue, govService, storageService, null, mergeHub);
            TaskExecutionCoordinator taskCoord = new(
                BoardService, null, registry, new SessionWakeHub(notifier), NullLogger<TaskExecutionCoordinator>.Instance,
                null, new CollaborationWaitHub(BoardService, msgService, notifier), mergeHub, msgService, null,
                profileResolver, vcs, govService, proc, gateService);
            taskCoord.AttachWorkflowCoordinator(WorkflowCoordinator);
            WorkflowCoordinator.AttachTaskCoordinator(taskCoord);
        }

        public void SaveRepoWorkflow(string bareId, string yaml)
        {
            string dir = Path.Combine(RepoRoot, ".agentboard", "workflows");
            Directory.CreateDirectory(dir);
            File.WriteAllText(Path.Combine(dir, $"{bareId}.yaml"), yaml);
        }

        public void Dispose() => TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_dataDir);
    }

    private sealed class RecordingAdapter(string name, HarnessPromptProfile profile, Func<string, string, string> tierFallback) : IHarnessAdapter
    {
        private readonly Dictionary<string, AdapterSessionUsage> _usages = new(StringComparer.Ordinal);
        private int _seq;
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public HarnessCapabilities Capabilities { get; } = new() { DisplayName = name, TransportKind = Enum_HarnessTransportKind.LocalCli, PromptProfile = profile };
        public List<(string SessionId, string EffectiveModel, string Prompt)> Launches { get; } = [];
        public List<(string SessionId, string Prompt)> SentPrompts { get; } = [];
        public string ResolveUnconfiguredTierFallback(string tierKey, string fallbackModel) => tierFallback(tierKey, fallbackModel);
        public void SetSessionUsage(string sessionId, AdapterSessionUsage usage) => _usages[sessionId] = usage;
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken ct)
        {
            string sid = $"{name}-sess-{++_seq}";
            Launches.Add((sid, request.EffectiveModel, request.Prompt));
            return Task.FromResult(new AdapterLaunchResult { SessionId = sid, SessionTitle = request.SessionTitle, OpenHint = $"{name}://{sid}" });
        }
        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken ct) { SentPrompts.Add((sessionId, prompt)); return Task.FromResult(true); }
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken ct) => Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running, OpenHint = $"{name}://{sessionId}" });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken ct) => Task.FromResult(true);
        public Task<AdapterSessionUsage?> GetSessionUsageAsync(string sessionId, CancellationToken ct) => Task.FromResult(_usages.TryGetValue(sessionId, out AdapterSessionUsage? u) ? u : null);
        public string BuildSessionOpenHint(string sessionId) => $"{name}://{sessionId}";
    }

    private sealed class StubProcessRunner : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken ct)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        public Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken ct)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }

    private sealed class StubVcsProvider(string repoRoot) : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities { get; } = new() { VcsKind = Enum_VcsKind.Directory, SupportsMerge = true, SupportsParallelTest = true, EffectiveIsolationMode = Enum_WorkspaceIsolationMode.Isolated };
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken ct) => Task.FromResult<string?>("base-001");
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken ct) => Task.FromResult(!string.IsNullOrWhiteSpace(task.WorktreePath));
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken ct)
        {
            string wt = Path.Combine(repoRoot, $"wt-{task.Id}");
            Directory.CreateDirectory(wt);
            return Task.FromResult(new VcsWorkspaceLease { WorkspacePath = wt, BranchName = $"task/t-{task.Id}", BaselineId = "base-001" });
        }
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken ct) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken ct) => Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(StringComparer.OrdinalIgnoreCase));
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken ct) => Task.FromResult(new VcsCandidateSnapshot { BaselineId = "base-001", Fingerprint = "fp-1", CommitOrRevision = "fp-1", Files = new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase), ChangedPaths = new HashSet<string>(StringComparer.OrdinalIgnoreCase), IsClean = true, DirtyFiles = [] });
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken ct) => Task.FromResult<byte[]?>(null);
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken ct) => Task.FromResult(true);
        public Task<VcsApplyResult> ApplyToBaselineAsync(TaskItem task, VcsCandidateSnapshot? expectedSubmitted, Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard, CancellationToken ct) => Task.FromResult(new VcsApplyResult { Succeeded = true });
    }
}
