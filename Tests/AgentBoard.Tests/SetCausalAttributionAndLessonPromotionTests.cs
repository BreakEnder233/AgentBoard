using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class SetCausalAttributionAndLessonPromotionTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public SetCausalAttributionAndLessonPromotionTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-set-mdl-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
        if (Directory.Exists(_tempRoot))
        {
            try { Directory.Delete(_tempRoot, recursive: true); } catch { /* ignore */ }
        }
    }

    // 行为: WorkflowRuntimeEngine 应准确自动推断各类技术返因、保留显式人工标注、不误标正常通过步骤，并支持 SQLite 幂等列迁移与读写
    [Fact]
    public void WorkflowRuntimeEngine_InfersTechnicalReworkCauses_AndMigratesSqliteColumnsIdempotently()
    {
        // 1. 直接校验各类技术归因自动推断
        WorkflowReworkCauseAttribution stale = WorkflowRuntimeEngine.ResolveReworkCause(
            WorkflowStepKind.Deliver,
            WorkflowStepExecutionStatus.Completed,
            transitionEdgeKind: WorkflowEdgeKind.OnMergeFail.ToString(),
            nextStepId: "fix_conflict",
            verdict: "merge_failed",
            error: "[STALE_REVISION] task revision mismatch expected=2 current=3",
            summary: null,
            advanceRejectionCount: 0,
            isLoopEdge: true);
        Assert.Equal(Enum_ReworkCauseKind.StaleConflict, stale.Kind);
        Assert.Equal(Enum_CauseConfidence.Inferred, stale.Confidence);

        WorkflowReworkCauseAttribution policy = WorkflowRuntimeEngine.ResolveReworkCause(
            WorkflowStepKind.Agent,
            WorkflowStepExecutionStatus.Completed,
            transitionEdgeKind: WorkflowEdgeKind.Next.ToString(),
            nextStepId: "verify",
            verdict: "done",
            error: "[SCOPE_VIOLATION] 修改路径超出批准范围",
            summary: null,
            advanceRejectionCount: 2);
        Assert.Equal(Enum_ReworkCauseKind.PolicyOrScopeViolation, policy.Kind);
        Assert.Equal(Enum_CauseConfidence.Inferred, policy.Confidence);

        WorkflowReworkCauseAttribution toolEnv = WorkflowRuntimeEngine.ResolveReworkCause(
            WorkflowStepKind.Agent,
            WorkflowStepExecutionStatus.Failed,
            transitionEdgeKind: null,
            nextStepId: null,
            verdict: null,
            error: "Adapter 'paseo' timed out after 120s",
            summary: null,
            advanceRejectionCount: 0);
        Assert.Equal(Enum_ReworkCauseKind.ToolOrEnvError, toolEnv.Kind);
        Assert.Equal(Enum_CauseConfidence.Inferred, toolEnv.Confidence);

        WorkflowReworkCauseAttribution codeDefect = WorkflowRuntimeEngine.ResolveReworkCause(
            WorkflowStepKind.Verify,
            WorkflowStepExecutionStatus.Completed,
            transitionEdgeKind: WorkflowEdgeKind.OnFail.ToString(),
            nextStepId: "fix",
            verdict: "fail",
            error: "dotnet test failed: 2 tests failed",
            summary: "单测回归失败",
            advanceRejectionCount: 0,
            isLoopEdge: true);
        Assert.Equal(Enum_ReworkCauseKind.CodeOrTestDefect, codeDefect.Kind);
        Assert.Equal(Enum_CauseConfidence.Inferred, codeDefect.Confidence);

        // 正常通过步骤即使摘要提及 timeout/conflict 也不得误判为返工
        WorkflowReworkCauseAttribution cleanPass = WorkflowRuntimeEngine.ResolveReworkCause(
            WorkflowStepKind.Agent,
            WorkflowStepExecutionStatus.Completed,
            transitionEdgeKind: WorkflowEdgeKind.Next.ToString(),
            nextStepId: "verify",
            verdict: "done",
            error: null,
            summary: "Fixed timeout and STALE_REVISION conflict handling cleanly",
            advanceRejectionCount: 0);
        Assert.Equal(Enum_ReworkCauseKind.Unknown, cleanPass.Kind);
        Assert.Equal(Enum_CauseConfidence.Unknown, cleanPass.Confidence);

        // 2. 在运行时状态机推进中验证自动推断与 MarkFailedWithoutConsumingLoop
        const string yaml = """
            schemaVersion: 1
            id: set-attribution-demo
            name: SET Attribution Demo
            entry: impl
            maxTotalSteps: 20
            steps:
              - id: impl
                kind: agent
                prompt: Implement feature
                next: verify
              - id: verify
                kind: verify
                mode: test_queue
                onPass: approve
                onFail: impl
                maxIterations: 3
                onMaxIterations: $escalate
              - id: approve
                kind: approval
                prompt: Human review
                onApprove: deliver
                onReject: impl
                maxIterations: 3
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                deliverMode: complete
            """;

        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "global-wf-set"));
        WorkflowCompileResult compiled = library.ValidateYaml(yaml, "set-attribution-demo", WorkflowSourceLayer.Global);
        Assert.True(compiled.Succeeded, string.Join(" | ", compiled.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph graph = compiled.Graph!;

        WorkflowRuntimeEngine engine = new();
        DateTimeOffset t0 = new(2026, 12, 25, 10, 0, 0, TimeSpan.Zero);
        WorkflowStartResult started = engine.StartRun(graph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 1,
            NowUtc = t0
        });
        Assert.True(started.Succeeded, string.Join(" | ", started.Diagnostics.Select(d => $"{d.Code}: {d.Message}")));
        WorkflowRunRecord run = started.Run!;
        WorkflowStepExecutionRecord impl1 = started.InitialExecution!;

        // impl -> verify（干净推进）
        WorkflowAdvanceResult advImpl1 = engine.Advance(run, impl1, graph, new WorkflowAdvanceRequest
        {
            StepToken = impl1.StepToken,
            Summary = "初次实现",
            InputTokensDelta = 1000,
            OutputTokensDelta = 400,
            NowUtc = t0.AddSeconds(20)
        });
        Assert.True(advImpl1.Succeeded);
        Assert.Equal(Enum_ReworkCauseKind.Unknown, impl1.ReworkCauseKind);

        // verify fail -> 自动推断 CodeOrTestDefect
        WorkflowStepExecutionRecord verify1 = advImpl1.NextExecution!;
        WorkflowAdvanceResult advVerifyFail = engine.Advance(run, verify1, graph, new WorkflowAdvanceRequest
        {
            StepToken = verify1.StepToken,
            Succeeded = false,
            Error = "Assertion failed in UserServiceTests",
            Summary = "单元测试失败",
            InputTokensDelta = 500,
            OutputTokensDelta = 150,
            NowUtc = t0.AddSeconds(50)
        });
        Assert.True(advVerifyFail.Succeeded);
        Assert.Equal(Enum_ReworkCauseKind.CodeOrTestDefect, verify1.ReworkCauseKind);
        Assert.Equal(Enum_CauseConfidence.Inferred, verify1.ReworkCauseConfidence);

        // impl2 -> verify2(pass) -> approve(reject with explicit HumanIntentOrAestheticChange)
        WorkflowStepExecutionRecord impl2 = advVerifyFail.NextExecution!;
        WorkflowAdvanceResult advImpl2 = engine.Advance(run, impl2, graph, new WorkflowAdvanceRequest
        {
            StepToken = impl2.StepToken,
            Summary = "修复测试",
            NowUtc = t0.AddSeconds(70)
        });
        WorkflowStepExecutionRecord verify2 = advImpl2.NextExecution!;
        WorkflowAdvanceResult advVerifyPass = engine.Advance(run, verify2, graph, new WorkflowAdvanceRequest
        {
            StepToken = verify2.StepToken,
            Succeeded = true,
            Summary = "测试全部通过",
            NowUtc = t0.AddSeconds(85)
        });
        WorkflowStepExecutionRecord approve1 = advVerifyPass.NextExecution!;
        WorkflowAdvanceResult advApproveReject = engine.Advance(run, approve1, graph, new WorkflowAdvanceRequest
        {
            StepToken = approve1.StepToken,
            Approved = false,
            ApprovalNonce = run.ApprovalNonce,
            Summary = "调整配色与文案语气",
            ReworkCauseKind = Enum_ReworkCauseKind.HumanIntentOrAestheticChange,
            ReworkCauseNote = "产品经理视觉微调",
            InputTokensDelta = 300,
            OutputTokensDelta = 100,
            EstimatedCostUsdDelta = 0.004m,
            NowUtc = t0.AddSeconds(125)
        });
        Assert.True(advApproveReject.Succeeded);
        Assert.Equal(Enum_ReworkCauseKind.HumanIntentOrAestheticChange, approve1.ReworkCauseKind);
        Assert.Equal(Enum_CauseConfidence.Explicit, approve1.ReworkCauseConfidence);
        Assert.Equal("产品经理视觉微调", approve1.ReworkCauseNote);

        // MarkFailedWithoutConsumingLoop 应从错误文本自动推断 ToolOrEnvError
        WorkflowStepExecutionRecord impl3 = advApproveReject.NextExecution!;
        engine.MarkFailedWithoutConsumingLoop(run, impl3, "Adapter connection timeout while spawning session", t0.AddSeconds(150));
        Assert.Equal(Enum_ReworkCauseKind.ToolOrEnvError, impl3.ReworkCauseKind);
        Assert.Equal(Enum_CauseConfidence.Inferred, impl3.ReworkCauseConfidence);

        // 3. 验证旧 SQLite 表缺少 3 列时 Initialize() 幂等迁移，以及持久化读写 + UpdateStepReworkCause
        string legacyDbPath = Path.Combine(_tempRoot, "legacy-wf-runs.db");
        using (SqliteConnection rawConn = new($"Data Source={legacyDbPath}"))
        {
            rawConn.Open();
            using SqliteCommand createOld = rawConn.CreateCommand();
            createOld.CommandText = """
                CREATE TABLE WorkflowRuns (
                    RunId TEXT PRIMARY KEY,
                    CarrierKind INTEGER NOT NULL,
                    TaskId INTEGER NULL,
                    RepoId TEXT NULL,
                    WorkflowId TEXT NOT NULL,
                    WorkflowName TEXT NOT NULL,
                    WorkflowSourceSha256 TEXT NOT NULL,
                    CompiledGraphJson TEXT NOT NULL,
                    InputsJson TEXT NOT NULL,
                    Status INTEGER NOT NULL,
                    CurrentStepId TEXT NULL,
                    CurrentExecutionId TEXT NULL,
                    ActiveSubflowDomainId TEXT NULL,
                    CurrentStepToken TEXT NULL,
                    ApprovalNonce TEXT NULL,
                    TotalStepsExecuted INTEGER NOT NULL,
                    StepGlobalAttemptsJson TEXT NOT NULL,
                    LoopDomainIterationsJson TEXT NOT NULL,
                    StepOutputsJson TEXT NOT NULL,
                    StorageDirPath TEXT NULL,
                    SessionId TEXT NULL,
                    AdapterName TEXT NULL,
                    Model TEXT NULL,
                    LastError TEXT NULL,
                    OutcomeSummary TEXT NULL,
                    CreatedAtUtc TEXT NOT NULL,
                    UpdatedAtUtc TEXT NOT NULL,
                    CompletedAtUtc TEXT NULL
                );
                CREATE TABLE WorkflowStepExecutions (
                    ExecutionId TEXT PRIMARY KEY,
                    RunId TEXT NOT NULL,
                    Sequence INTEGER NOT NULL,
                    StepId TEXT NOT NULL,
                    StepKind INTEGER NOT NULL,
                    SubflowInstanceId TEXT NULL,
                    SubflowDomainId TEXT NULL,
                    GlobalAttempt INTEGER NOT NULL,
                    LoopIteration INTEGER NOT NULL,
                    StepToken TEXT NOT NULL,
                    Status INTEGER NOT NULL,
                    SessionId TEXT NULL,
                    AdapterName TEXT NULL,
                    Model TEXT NULL,
                    TestRunId TEXT NULL,
                    CandidateFingerprint TEXT NULL,
                    Verdict TEXT NULL,
                    NextStepId TEXT NULL,
                    TransitionEdgeKind TEXT NULL,
                    OutputJson TEXT NULL,
                    Error TEXT NULL,
                    StartedAtUtc TEXT NOT NULL,
                    EndedAtUtc TEXT NULL
                );
                """;
            createOld.ExecuteNonQuery();
        }

        SqliteWorkflowRunRepository migratedRepo = new(legacyDbPath);
        migratedRepo.Initialize();
        migratedRepo.Initialize(); // 再次初始化验证幂等

        migratedRepo.InsertRun(run);
        migratedRepo.InsertStepExecution(verify1);
        migratedRepo.InsertStepExecution(approve1);
        migratedRepo.InsertStepExecution(impl3);

        WorkflowStepExecutionRecord? reloadedApprove = migratedRepo.GetStepExecution(approve1.ExecutionId);
        Assert.NotNull(reloadedApprove);
        Assert.Equal(Enum_ReworkCauseKind.HumanIntentOrAestheticChange, reloadedApprove!.ReworkCauseKind);
        Assert.Equal(Enum_CauseConfidence.Explicit, reloadedApprove.ReworkCauseConfidence);
        Assert.Equal("产品经理视觉微调", reloadedApprove.ReworkCauseNote);

        bool patched = migratedRepo.UpdateStepReworkCause(
            verify1.ExecutionId,
            Enum_ReworkCauseKind.StaleConflict,
            Enum_CauseConfidence.Explicit,
            "人工复核确认为并发修订冲突");
        Assert.True(patched);
        WorkflowStepExecutionRecord? reloadedVerify = migratedRepo.GetStepExecution(verify1.ExecutionId);
        Assert.Equal(Enum_ReworkCauseKind.StaleConflict, reloadedVerify!.ReworkCauseKind);
        Assert.Equal(Enum_CauseConfidence.Explicit, reloadedVerify.ReworkCauseConfidence);
        Assert.Equal("人工复核确认为并发修订冲突", reloadedVerify.ReworkCauseNote);
    }

    // 行为: WorkflowAnalyticsAggregator 与 WorkflowTraceExporter 应按 ReworkCauseKind 拆账输出次数、占比、关联 Token/成本与均耗时，且技术返工率不计入人工意图/审美微调
    [Fact]
    public void WorkflowAnalyticsAndTrace_ComputeReworkBreakdown_ExcludingHumanIntentFromTechnicalRate()
    {
        DateTimeOffset t0 = new(2026, 12, 25, 11, 0, 0, TimeSpan.Zero);
        WorkflowRunRecord run = new()
        {
            RunId = "wft_set_breakdown_1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 101,
            RepoId = "repo-set",
            WorkflowId = "global:set-demo",
            WorkflowName = "SET Demo",
            Status = WorkflowRunStatus.Completed,
            CreatedAtUtc = t0,
            UpdatedAtUtc = t0.AddMinutes(5),
            CompletedAtUtc = t0.AddMinutes(5)
        };

        List<WorkflowStepExecutionRecord> executions =
        [
            // 1. 干净通过步骤
            new()
            {
                ExecutionId = "ex-1",
                RunId = run.RunId,
                Sequence = 1,
                StepId = "plan",
                StepKind = WorkflowStepKind.Agent,
                GlobalAttempt = 1,
                Status = WorkflowStepExecutionStatus.Completed,
                Verdict = "done",
                NextStepId = "impl",
                TransitionEdgeKind = "Next",
                InputTokens = 1000,
                OutputTokens = 500,
                EstimatedCostUsd = 0.01m,
                StartedAtUtc = t0,
                EndedAtUtc = t0.AddSeconds(10)
            },
            // 2. 退出门禁被拒（即使未预写 ReworkCauseKind，也应自动推断为 PolicyOrScopeViolation）
            new()
            {
                ExecutionId = "ex-2",
                RunId = run.RunId,
                Sequence = 2,
                StepId = "impl",
                StepKind = WorkflowStepKind.Agent,
                GlobalAttempt = 1,
                Status = WorkflowStepExecutionStatus.Completed,
                Verdict = "done",
                NextStepId = "verify",
                TransitionEdgeKind = "Next",
                AdvanceRejectionCount = 2,
                Error = "退出门禁未通过：缺少测试产物",
                InputTokens = 2000,
                OutputTokens = 800,
                EstimatedCostUsd = 0.02m,
                StartedAtUtc = t0.AddSeconds(10),
                EndedAtUtc = t0.AddSeconds(40)
            },
            // 3. 测试缺陷返工
            new()
            {
                ExecutionId = "ex-3",
                RunId = run.RunId,
                Sequence = 3,
                StepId = "verify",
                StepKind = WorkflowStepKind.Verify,
                GlobalAttempt = 1,
                LoopIteration = 1,
                Status = WorkflowStepExecutionStatus.Completed,
                Verdict = "fail",
                NextStepId = "impl",
                TransitionEdgeKind = "OnFail",
                Error = "Unit test failed",
                ReworkCauseKind = Enum_ReworkCauseKind.CodeOrTestDefect,
                ReworkCauseConfidence = Enum_CauseConfidence.Inferred,
                ReworkCauseNote = "Unit test failed",
                InputTokens = 1200,
                OutputTokens = 300,
                EstimatedCostUsd = 0.015m,
                StartedAtUtc = t0.AddSeconds(40),
                EndedAtUtc = t0.AddSeconds(60)
            },
            // 4. 并发陈旧冲突
            new()
            {
                ExecutionId = "ex-4",
                RunId = run.RunId,
                Sequence = 4,
                StepId = "deliver",
                StepKind = WorkflowStepKind.Deliver,
                GlobalAttempt = 1,
                Status = WorkflowStepExecutionStatus.Failed,
                Verdict = "merge_failed",
                TransitionEdgeKind = "OnMergeFail",
                Error = "STALE_REVISION conflict",
                ReworkCauseKind = Enum_ReworkCauseKind.StaleConflict,
                ReworkCauseConfidence = Enum_CauseConfidence.Inferred,
                ReworkCauseNote = "STALE_REVISION conflict",
                InputTokens = 400,
                OutputTokens = 100,
                EstimatedCostUsd = 0.005m,
                StartedAtUtc = t0.AddSeconds(60),
                EndedAtUtc = t0.AddSeconds(70)
            },
            // 5. 人工审批驳回：显式标注 HumanIntentOrAestheticChange（2 次）
            new()
            {
                ExecutionId = "ex-5",
                RunId = run.RunId,
                Sequence = 5,
                StepId = "approve",
                StepKind = WorkflowStepKind.Approval,
                GlobalAttempt = 1,
                Status = WorkflowStepExecutionStatus.Completed,
                Verdict = "rejected",
                NextStepId = "impl",
                TransitionEdgeKind = "OnReject",
                ReworkCauseKind = Enum_ReworkCauseKind.HumanIntentOrAestheticChange,
                ReworkCauseConfidence = Enum_CauseConfidence.Explicit,
                ReworkCauseNote = "调整按钮配色",
                InputTokens = 600,
                OutputTokens = 200,
                EstimatedCostUsd = 0.008m,
                StartedAtUtc = t0.AddSeconds(70),
                EndedAtUtc = t0.AddSeconds(100)
            },
            new()
            {
                ExecutionId = "ex-6",
                RunId = run.RunId,
                Sequence = 6,
                StepId = "approve",
                StepKind = WorkflowStepKind.Approval,
                GlobalAttempt = 2,
                Status = WorkflowStepExecutionStatus.Completed,
                Verdict = "rejected",
                NextStepId = "impl",
                TransitionEdgeKind = "OnReject",
                ReworkCauseKind = Enum_ReworkCauseKind.HumanIntentOrAestheticChange,
                ReworkCauseConfidence = Enum_CauseConfidence.Explicit,
                ReworkCauseNote = "微调文案排版",
                InputTokens = 400,
                OutputTokens = 100,
                EstimatedCostUsd = 0.004m,
                StartedAtUtc = t0.AddSeconds(100),
                EndedAtUtc = t0.AddSeconds(120)
            }
        ];

        WorkflowAnalyticsResult analytics = WorkflowAnalyticsAggregator.Aggregate([new(run, executions)]);
        Assert.NotNull(analytics.ReworkBreakdown);
        WorkflowReworkBreakdown rb = analytics.ReworkBreakdown!;
        Assert.Equal(5, rb.TotalReworkCount);
        Assert.Equal(3, rb.TechnicalReworkCount); // Policy + CodeDefect + StaleConflict
        Assert.Equal(2, rb.HumanIntentChangeCount);
        Assert.Equal(0, rb.UnknownCauseCount);
        // 3 technical reworks out of 6 total executions = 0.5 (HumanIntentOrAestheticChange excluded!)
        Assert.Equal(0.5d, rb.TechnicalReworkRate);
        Assert.Equal(6100L, rb.TotalReworkTokens); // (2800 + 1500 + 500 + 800 + 500)
        Assert.Equal(0.052m, rb.TotalReworkCostUsd);
        Assert.Equal(22.0d, rb.AverageReworkDurationSeconds); // (30 + 20 + 10 + 30 + 20) / 5 = 22

        WorkflowReworkCauseSummary humanCause = rb.ByCause.Single(c => c.CauseKind == Enum_ReworkCauseKind.HumanIntentOrAestheticChange);
        Assert.Equal(2, humanCause.Count);
        Assert.Equal(0.4d, humanCause.Share);
        Assert.Equal(2, humanCause.ExplicitCount);
        Assert.Equal(0, humanCause.InferredCount);
        Assert.Equal(1300L, humanCause.TotalTokens);
        Assert.Equal(0.012m, humanCause.TotalEstimatedCostUsd);
        Assert.Equal(25.0d, humanCause.AverageDurationSeconds);

        WorkflowReworkCauseSummary policyCause = rb.ByCause.Single(c => c.CauseKind == Enum_ReworkCauseKind.PolicyOrScopeViolation);
        Assert.Equal(1, policyCause.Count);
        Assert.Equal(0.2d, policyCause.Share);
        Assert.Equal(1, policyCause.InferredCount);
        Assert.Equal(2800L, policyCause.TotalTokens);

        // WorkflowTraceExporter 输出一致的 ReworkBreakdown 与步骤级归因字段
        WorkflowTraceResult trace = WorkflowTraceExporter.Export(new WorkflowTraceExportInput
        {
            RepoId = run.RepoId,
            WorkflowRun = run,
            StepExecutions = executions,
            BudgetBytes = 32768
        });
        Assert.NotNull(trace.ReworkBreakdown);
        Assert.Equal(5, trace.ReworkBreakdown!.TotalReworkCount);
        Assert.Equal(3, trace.ReworkBreakdown.TechnicalReworkCount);
        Assert.Equal(2, trace.ReworkBreakdown.HumanIntentChangeCount);
        WorkflowTraceStepExecution traceEx2 = trace.WorkflowStepExecutions.Single(s => s.ExecutionId == "ex-2");
        Assert.Equal(Enum_ReworkCauseKind.PolicyOrScopeViolation, traceEx2.ReworkCauseKind);
        Assert.Equal(Enum_CauseConfidence.Inferred, traceEx2.ReworkCauseConfidence);
        WorkflowTraceStepExecution traceEx5 = trace.WorkflowStepExecutions.Single(s => s.ExecutionId == "ex-5");
        Assert.Equal(Enum_ReworkCauseKind.HumanIntentOrAestheticChange, traceEx5.ReworkCauseKind);
        Assert.Equal(Enum_CauseConfidence.Explicit, traceEx5.ReworkCauseConfidence);
        Assert.Contains(trace.DistillationHints, h => h.Contains("SET 返工归因", StringComparison.Ordinal));
    }

    // 行为: HTTP 审批驳回传 reworkCauseKind=HumanIntentOrAestheticChange 应持久化并反映在 /api/workflows/runs/{runId}/trace 与 /api/workflows/analytics
    [Fact]
    public async Task HttpApprovalReject_WithExplicitHumanIntentCause_PersistsAndReportsInTraceAndAnalytics()
    {
        string userHome = Path.Combine(_tempRoot, "home-approval-set");
        (BoardRepositoryManager manager, _, SessionLocalWorkflowService wfService) = CreateManagerAndDispatcher(userHome);
        manager.InitializeFromStartup(explicitRepoPath: null);

        const string approvalYaml = """
            schemaVersion: 1
            id: approval-cause-test
            name: Approval Cause Test
            entry: draft
            maxTotalSteps: 12
            steps:
              - id: draft
                kind: agent
                prompt: Draft design proposal
                next: design_review
              - id: design_review
                kind: approval
                prompt: Review design aesthetics
                requireNoteOnReject: true
                onApprove: done_deliver
                onReject: draft
                maxIterations: 3
                onMaxIterations: $escalate
              - id: done_deliver
                kind: deliver
                deliverMode: complete
            """;

        WorkflowSaveResult saved = wfService.CreateLibraryStore().Save("global:approval-cause-test", approvalYaml, WorkflowSaveScope.Global);
        Assert.True(saved.Succeeded, string.Join(" | ", saved.Diagnostics.Select(d => $"{d.Code}: {d.Message}")));

        SessionLocalWorkflowOperationResult started = wfService.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:approval-cause-test"
        });
        Assert.True(started.Succeeded);
        string runId = started.Run!.RunId;

        SessionLocalWorkflowOperationResult toApproval = wfService.AdvanceFromAgent(runId, new SessionLocalWorkflowAdvanceRequest
        {
            StepToken = started.Run.CurrentStepToken!,
            Summary = "初稿已完成"
        });
        Assert.True(toApproval.Succeeded);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, toApproval.Run!.Status);

        SessionLocalPendingApproval? pending = wfService.GetPendingApproval(runId);
        Assert.NotNull(pending);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(wfService);

        await using WebApplication app = builder.Build();
        app.MapWorkflowApi();
        await app.StartAsync();

        try
        {
            using HttpClient http = new() { BaseAddress = new Uri(app.Urls.First()) };
            using StringContent rejectBody = new(
                JsonSerializer.Serialize(new
                {
                    approved = false,
                    approvalNonce = pending!.ApprovalNonce,
                    note = "主色调希望更柔和一些",
                    reworkCauseKind = "HumanIntentOrAestheticChange",
                    reworkCauseNote = "视觉审美微调"
                }, WebJsonOptions),
                Encoding.UTF8,
                "application/json");

            HttpResponseMessage rejectResp = await http.PostAsync($"/api/workflows/runs/{runId}/approval", rejectBody);
            Assert.Equal(HttpStatusCode.OK, rejectResp.StatusCode);

            using JsonDocument rejectDoc = JsonDocument.Parse(await rejectResp.Content.ReadAsStringAsync());
            JsonElement approvalExec = rejectDoc.RootElement.GetProperty("executions")
                .EnumerateArray()
                .Single(e => e.GetProperty("stepId").GetString() == "design_review");
            Assert.Equal("HumanIntentOrAestheticChange", approvalExec.GetProperty("reworkCauseKind").GetString());
            Assert.Equal("Explicit", approvalExec.GetProperty("reworkCauseConfidence").GetString());
            Assert.Equal("视觉审美微调", approvalExec.GetProperty("reworkCauseNote").GetString());

            // 验证 /api/workflows/runs/{runId}/trace 与 /api/workflows/analytics?runId=... 均可直接观测拆账
            using JsonDocument traceDoc = JsonDocument.Parse(await http.GetStringAsync($"/api/workflows/runs/{runId}/trace"));
            JsonElement traceRb = traceDoc.RootElement.GetProperty("reworkBreakdown");
            Assert.Equal(1, traceRb.GetProperty("totalReworkCount").GetInt32());
            Assert.Equal(0, traceRb.GetProperty("technicalReworkCount").GetInt32());
            Assert.Equal(1, traceRb.GetProperty("humanIntentChangeCount").GetInt32());
            Assert.Equal(0d, traceRb.GetProperty("technicalReworkRate").GetDouble());

            using JsonDocument analyticsDoc = JsonDocument.Parse(await http.GetStringAsync($"/api/workflows/analytics?runId={runId}"));
            JsonElement analyticsRb = analyticsDoc.RootElement.GetProperty("reworkBreakdown");
            Assert.Equal(1, analyticsRb.GetProperty("totalReworkCount").GetInt32());
            Assert.Equal(1, analyticsRb.GetProperty("humanIntentChangeCount").GetInt32());
            Assert.Equal(0, analyticsRb.GetProperty("technicalReworkCount").GetInt32());
        }
        finally
        {
            await app.StopAsync();
        }
    }

    // 行为: RepoKnowledgeService MDL 教训生命周期（注入→多工单反馈→晋升候选 Skill/CheckPreset、高频返工/零命中淘汰建议）与 MCP/HTTP mark_promoted/retire 全闭环
    [Fact]
    public async Task RepoKnowledgeService_MdlLessonLifecycle_EvaluatesPromotionsAndRetirements_AndSupportsMcpAndHttpActions()
    {
        string userHome = Path.Combine(_tempRoot, "home-mdl");
        string repoDir = Path.Combine(_tempRoot, "repo-mdl");
        Directory.CreateDirectory(repoDir);

        (BoardRepositoryManager manager, MultiRepoMcpDispatcher mcp, SessionLocalWorkflowService wfService) =
            CreateManagerAndDispatcher(userHome);
        await manager.AddOrCreateRepositoryAsync(repoDir, "MdlRepo", activate: true, vcsKind: Enum_VcsKind.Directory);
        BoardRepositoryContext ctx = manager.GetActiveContext()!;

        try
        {
            // 创建 5 个工单用于多工单复用与反馈
            List<long> taskIds = [];
            for (int i = 1; i <= 5; i++)
            {
                TaskItem t = ctx.BoardService.CreateTask(new CreateTaskRequest { Title = $"MDL 测试工单 #{i}" });
                taskIds.Add(t.Id);
            }

            // 教训 1：通用架构教训（跨 3 独立工单复用 + 0 返工 -> 应建议晋升为 Skill）
            RepoLesson skillLesson = ctx.KnowledgeService.RecordLesson(new RecordRepoLessonRequest
            {
                Title = "Use Idempotent Sqlite Migrations",
                Content = "Always check PRAGMA table_info before ALTER TABLE ADD COLUMN.",
                Category = "architecture",
                SourceTaskId = taskIds[0],
                Tags = ["sqlite", "migration"]
            });

            // 教训 2：CI/测试教训（跨 3 独立工单复用 + 0 返工 -> 应建议晋升为 CheckPreset）
            RepoLesson presetLesson = ctx.KnowledgeService.RecordLesson(new RecordRepoLessonRequest
            {
                Title = "Avoid Powershell Cold Start",
                Content = "Use cmd stubs in CI unit tests to avoid 10s cold starts.",
                Category = "ci-stability",
                SourceTaskId = taskIds[0],
                Tags = ["ci", "test"]
            });

            // 教训 3：高频注入但后续返工率高（>=5 次注入，4 返工 1 成功 = 80% > 35% -> 应产出 RetirementCandidate）
            RepoLesson noisyLesson = ctx.KnowledgeService.RecordLesson(new RecordRepoLessonRequest
            {
                Title = "Outdated Cache Workaround",
                Content = "Always delete cache folder manually before running builds.",
                Category = "general",
                Tags = ["legacy"]
            });

            // 教训 4：零命中过期教训（0 次注入，45 天后评估 -> 应产出 RetirementCandidate）
            RepoLesson staleLesson = ctx.KnowledgeService.RecordLesson(new RecordRepoLessonRequest
            {
                Title = "Unused Legacy Note",
                Content = "Never referenced by any task.",
                Category = "general"
            });

            DateTimeOffset baseNow = DateTimeOffset.UtcNow;

            // 记录注入：skillLesson & presetLesson 注入到 task 0, 1, 2
            for (int i = 0; i < 3; i++)
            {
                ctx.KnowledgeService.RecordLessonInjection(skillLesson.Id, taskIds[i], baseNow.AddMinutes(i));
                ctx.KnowledgeService.RecordLessonInjection(presetLesson.Id, taskIds[i], baseNow.AddMinutes(i));
            }
            // 同工单重复注入 skillLesson 应增加 InjectedCount 但不虚增 DistinctTaskCount
            RepoLessonUsageStats afterDupInject = ctx.KnowledgeService.RecordLessonInjection(skillLesson.Id, taskIds[0], baseNow.AddMinutes(10));
            Assert.Equal(4, afterDupInject.InjectedCount);
            Assert.Equal(3, afterDupInject.DistinctTaskCount);

            // 记录工单结果：task 0, 1, 2 全部无返工成功
            ctx.KnowledgeService.RecordLessonTaskOutcome(taskIds[0], hadRework: false, baseNow.AddMinutes(15));
            ctx.KnowledgeService.RecordLessonTaskOutcome(taskIds[1], hadRework: false, baseNow.AddMinutes(16));
            ctx.KnowledgeService.RecordLessonTaskOutcome(taskIds[2], hadRework: false, baseNow.AddMinutes(17));

            // noisyLesson 注入到 5 个工单（5 次注入），其中 4 次返工 + 1 次成功
            for (int i = 0; i < 5; i++)
            {
                ctx.KnowledgeService.RecordLessonInjection(noisyLesson.Id, taskIds[i], baseNow.AddMinutes(20 + i));
            }
            // 注意：先记完 skill/preset 的结果后再对 task 3, 4 记返工，并为 noisyLesson 模拟独立高返工场景：
            // 对 task 3, 4 记 2 次返工（两次都命中 noisyLesson），再额外为 noisyLesson 挂 2 个高返工工单
            TaskItem t6 = ctx.BoardService.CreateTask(new CreateTaskRequest { Title = "MDL 噪声工单 #6" });
            TaskItem t7 = ctx.BoardService.CreateTask(new CreateTaskRequest { Title = "MDL 噪声工单 #7" });
            ctx.KnowledgeService.RecordLessonInjection(noisyLesson.Id, t6.Id, baseNow.AddMinutes(30));
            ctx.KnowledgeService.RecordLessonInjection(noisyLesson.Id, t7.Id, baseNow.AddMinutes(31));
            ctx.KnowledgeService.RecordLessonTaskOutcome(taskIds[3], hadRework: true, baseNow.AddMinutes(32));
            ctx.KnowledgeService.RecordLessonTaskOutcome(taskIds[4], hadRework: true, baseNow.AddMinutes(33));
            ctx.KnowledgeService.RecordLessonTaskOutcome(t6.Id, hadRework: true, baseNow.AddMinutes(34));
            ctx.KnowledgeService.RecordLessonTaskOutcome(t7.Id, hadRework: true, baseNow.AddMinutes(35));

            // 1) 调用 EvaluateLessonLifecycle（45 天后时间窗口以同时验证零命中过期）
            RepoLessonLifecycleReport report = ctx.KnowledgeService.EvaluateLessonLifecycle(new RepoLessonLifecycleOptions
            {
                NowUtc = baseNow.AddDays(45),
                StaleUnusedDays = 30,
                PersistStatusTransitions = true
            });

            Assert.Equal(4, report.TotalLessons);
            Assert.Equal(2, report.CandidatePromotionCount);
            Assert.Equal(2, report.PromotionCandidates.Count);
            Assert.Equal(2, report.RetirementCandidateCount);

            RepoLessonLifecycleEntry skillEntry = report.PromotionCandidates.Single(e => e.LessonId == skillLesson.Id);
            Assert.Equal(LessonLifecycleStatuses.CandidatePromotion, skillEntry.LifecycleStatus);
            Assert.Equal(LessonLifecycleRecommendations.PromotionCandidate, skillEntry.Recommendation);
            Assert.Equal("Skill", skillEntry.SuggestedTargetKind);
            Assert.Equal("repo:.agentboard/skills/use-idempotent-sqlite-migrations/SKILL.md", skillEntry.SuggestedTargetRef);
            Assert.Equal(0d, skillEntry.SubsequentReworkRate);

            RepoLessonLifecycleEntry presetEntry = report.PromotionCandidates.Single(e => e.LessonId == presetLesson.Id);
            Assert.Equal(LessonLifecycleStatuses.CandidatePromotion, presetEntry.LifecycleStatus);
            Assert.Equal("CheckPreset", presetEntry.SuggestedTargetKind);
            Assert.StartsWith("CheckPreset:", presetEntry.SuggestedTargetRef, StringComparison.Ordinal);

            Assert.Contains(report.RetirementCandidates, e => e.LessonId == noisyLesson.Id);
            Assert.Contains(report.RetirementCandidates, e => e.LessonId == staleLesson.Id);

            // 持久化状态核验
            RepoLessonUsageStats? persistedSkill = ctx.KnowledgeService.GetLessonUsageStats(skillLesson.Id);
            Assert.NotNull(persistedSkill);
            Assert.Equal(LessonLifecycleStatuses.CandidatePromotion, persistedSkill!.LifecycleStatus);

            // 2) MCP board_manage_workflows: lesson_lifecycle（只读）+ analytics(includeLessonLifecycle=true) + mark_promoted + retire
            JsonElement mcpLifecycle = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new
            {
                action = "lesson_lifecycle",
                persist = false
            });
            Assert.Equal(4, mcpLifecycle.GetProperty("report").GetProperty("totalLessons").GetInt32());
            Assert.Equal(2, mcpLifecycle.GetProperty("report").GetProperty("promotionCandidates").GetArrayLength());

            JsonElement mcpAnalyticsWithLessons = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new
            {
                action = "analytics",
                includeLessonLifecycle = true
            });
            Assert.Equal(4, mcpAnalyticsWithLessons.GetProperty("lessonLifecycle").GetProperty("totalLessons").GetInt32());

            JsonElement mcpPromoted = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new
            {
                action = "mark_promoted",
                lessonId = skillLesson.Id,
                promotedTargetRef = "repo:.agentboard/skills/use-idempotent-sqlite-migrations/SKILL.md"
            });
            Assert.True(mcpPromoted.GetProperty("updated").GetBoolean());
            Assert.Equal(LessonLifecycleStatuses.Promoted, mcpPromoted.GetProperty("stats").GetProperty("lifecycleStatus").GetString());
            Assert.Equal(
                "repo:.agentboard/skills/use-idempotent-sqlite-migrations/SKILL.md",
                mcpPromoted.GetProperty("stats").GetProperty("promotedTargetRef").GetString());

            JsonElement mcpRetired = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new
            {
                action = "retire",
                lessonId = noisyLesson.Id
            });
            Assert.Equal(LessonLifecycleStatuses.Retired, mcpRetired.GetProperty("stats").GetProperty("lifecycleStatus").GetString());

            // 3) HTTP 端点验证：GET /api/workflows/lessons/lifecycle 与 POST /api/workflows/lessons/{id}/lifecycle
            WebApplicationBuilder builder = WebApplication.CreateBuilder();
            builder.WebHost.UseUrls("http://127.0.0.1:0");
            builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
            builder.Services.AddSingleton(manager);
            builder.Services.AddSingleton(wfService);

            await using WebApplication app = builder.Build();
            app.MapWorkflowApi();
            await app.StartAsync();

            try
            {
                using HttpClient http = new() { BaseAddress = new Uri(app.Urls.First()) };

                using JsonDocument httpLifecycle = JsonDocument.Parse(await http.GetStringAsync("/api/workflows/lessons/lifecycle"));
                JsonElement httpReport = httpLifecycle.RootElement.GetProperty("report");
                Assert.Equal(1, httpReport.GetProperty("promotedCount").GetInt32());
                Assert.Equal(1, httpReport.GetProperty("retiredCount").GetInt32());
                // 已晋升与已淘汰条目不再出现在候选列表中
                Assert.Equal(1, httpReport.GetProperty("promotionCandidates").GetArrayLength());

                using StringContent promotePresetBody = new(
                    JsonSerializer.Serialize(new
                    {
                        action = "mark_promoted",
                        promotedTargetRef = "CheckPreset:avoid-powershell-cold-start"
                    }, WebJsonOptions),
                    Encoding.UTF8,
                    "application/json");
                HttpResponseMessage promoteResp = await http.PostAsync($"/api/workflows/lessons/{presetLesson.Id}/lifecycle", promotePresetBody);
                Assert.Equal(HttpStatusCode.OK, promoteResp.StatusCode);

                using JsonDocument afterPromote = JsonDocument.Parse(await http.GetStringAsync("/api/workflows/lessons/lifecycle"));
                Assert.Equal(2, afterPromote.RootElement.GetProperty("report").GetProperty("promotedCount").GetInt32());
                Assert.Equal(0, afterPromote.RootElement.GetProperty("report").GetProperty("promotionCandidates").GetArrayLength());
            }
            finally
            {
                await app.StopAsync();
            }
        }
        finally
        {
            foreach (BoardRepositoryContext loaded in manager.GetAllLoadedContexts())
            {
                await loaded.DisposeAsync();
            }
        }
    }

    private static (BoardRepositoryManager Manager, MultiRepoMcpDispatcher Dispatcher, SessionLocalWorkflowService WfService)
        CreateManagerAndDispatcher(string userHome)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, true)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, new ProcessRunner(), logStore, NullLoggerFactory.Instance);
        SessionLocalWorkflowService wfService = new(userConfigStore, notifier, NullLogger<SessionLocalWorkflowService>.Instance);
        manager.AttachSessionLocalWorkflowService(wfService);
        MultiRepoMcpDispatcher mcp = new(manager, NullLogger<MultiRepoMcpDispatcher>.Instance, sessionLocalWorkflowService: wfService);
        return (manager, mcp, wfService);
    }

    private static async Task<JsonElement> CallToolExpectSuccessAsync(
        MultiRepoMcpDispatcher mcp,
        string toolName,
        object arguments)
    {
        string req = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        }, WebJsonOptions);

        string? resp = await mcp.HandleJsonRpcAsync(req, CancellationToken.None);
        Assert.NotNull(resp);
        using JsonDocument doc = JsonDocument.Parse(resp!);
        JsonElement result = doc.RootElement.GetProperty("result");
        bool isError = result.GetProperty("isError").GetBoolean();
        Assert.False(isError, $"工具 {toolName} 预期成功但返回错误：{result.GetRawText()}");
        return result.GetProperty("structuredContent").Clone();
    }

    private sealed class StubHarnessAdapter : IHarnessAdapter
    {
        public StubHarnessAdapter(string name, bool isAvailable)
        {
            Name = name;
            IsAvailable = isAvailable;
        }

        public string Name { get; }
        public bool IsAvailable { get; }
        public string StatusSummary => IsAvailable ? "就绪" : "未连接";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "stub-session", SessionTitle = request.SessionTitle });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
