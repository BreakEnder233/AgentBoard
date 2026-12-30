using System.Reflection;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// 针对 T5c 高内聚垂直拆解（4 个 WorkflowCoordinator 协作者 + WorkflowCompiler 步骤类型分派）的关键边界单元测试。
/// </summary>
public sealed class WorkflowDecompositionTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowDecompositionTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-wf-decomp-{Guid.NewGuid():N}");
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
            // Ignore temp cleanup errors
        }
    }

    // 行为: WorkflowStepUsageBackfillService 维护会话级增量水位线、重启后从已落盘完成步骤重建基线并仅清理目标 Run 水位线
    [Fact]
    public void UsageBackfillService_ComputesIncrementalDelta_RebuildsBaselineAfterRestart_AndClearsOnlyTargetRun()
    {
        using DecompFixture fx = new(_tempRoot);
        WorkflowStepUsageBackfillService svc = new(
            fx.BoardService,
            fx.WorkflowRepo,
            fx.AdapterRegistry,
            NullLogger.Instance);

        Assert.Equal(TimeSpan.FromSeconds(10), WorkflowStepUsageBackfillService.StepUsageQueryTimeout);
        Assert.Equal(TimeSpan.FromSeconds(120), WorkflowStepUsageBackfillService.AsyncTokenBackfillTimeout);

        // 确认 WorkflowCoordinator 保留的 StepUsageQueryTimeout 反射兼容字段与真源一致
        FieldInfo? legacyField = typeof(WorkflowCoordinator).GetField(
            "StepUsageQueryTimeout",
            BindingFlags.NonPublic | BindingFlags.Static);
        Assert.NotNull(legacyField);
        Assert.Equal(WorkflowStepUsageBackfillService.StepUsageQueryTimeout, Assert.IsType<TimeSpan>(legacyField!.GetValue(null)));

        string runId = "wft_usage_01";
        string otherRunId = "wft_usage_02";
        WorkflowStepExecutionRecord exec1 = new()
        {
            ExecutionId = "exec_1",
            RunId = runId,
            Sequence = 1,
            StepId = "step_a",
            StepKind = WorkflowStepKind.Agent,
            Status = WorkflowStepExecutionStatus.Completed,
            SessionId = "sess-shared",
            InputTokens = 100,
            OutputTokens = 40,
            CachedTokens = 20,
            EstimatedCostUsd = 0.05m
        };
        WorkflowStepExecutionRecord exec2 = new()
        {
            ExecutionId = "exec_2",
            RunId = runId,
            Sequence = 2,
            StepId = "step_b",
            StepKind = WorkflowStepKind.Agent,
            Status = WorkflowStepExecutionStatus.Running,
            SessionId = "sess-shared"
        };

        // 模拟持久化：exec1 已完成，重启后新实例无内存水位线 -> 应从 DB 重建 100/40/20/0.05 基线
        fx.InsertMinimalRunAndExecutions(runId, [exec1, exec2]);

        WorkflowStepUsageDeltaResult delta2 = svc.ComputeStepUsageDeltaInTransaction(
            runId,
            exec2,
            "sess-shared",
            "primary",
            new AdapterSessionUsage
            {
                AdapterName = "primary",
                Source = "stub-ledger",
                InputTokens = 260,
                OutputTokens = 95,
                CachedTokens = 50,
                EstimatedCostUsd = 0.14m
            });

        Assert.Equal(160, delta2.InputTokensDelta);
        Assert.Equal(55, delta2.OutputTokensDelta);
        Assert.Equal(30, delta2.CachedTokensDelta);
        Assert.Equal(0.09m, delta2.EstimatedCostUsdDelta);
        Assert.Equal("stub-ledger", delta2.UsageSource);
        Assert.True(delta2.NextWatermark.HasValue);

        svc.RecordWatermark(delta2.NextWatermark!.Value.Key, delta2.NextWatermark.Value.Watermark);
        svc.RecordWatermark($"{otherRunId}|sess-other", new WorkflowSessionUsageWatermark(10, 5, 0, 0.01m));
        Assert.Equal(2, svc.ActiveWatermarkCount);

        // 连续第三步直接命中内存水位线（260/95/50/0.14），仅增量计入差值
        WorkflowStepExecutionRecord exec3 = new()
        {
            ExecutionId = "exec_3",
            RunId = runId,
            Sequence = 3,
            StepId = "step_c",
            StepKind = WorkflowStepKind.Agent,
            Status = WorkflowStepExecutionStatus.Running,
            SessionId = "sess-shared"
        };
        WorkflowStepUsageDeltaResult delta3 = svc.ComputeStepUsageDeltaInTransaction(
            runId,
            exec3,
            "sess-shared",
            "primary",
            new AdapterSessionUsage
            {
                AdapterName = "primary",
                InputTokens = 300,
                OutputTokens = 120,
                CachedTokens = 60,
                EstimatedCostUsd = 0.20m
            });

        Assert.Equal(40, delta3.InputTokensDelta);
        Assert.Equal(25, delta3.OutputTokensDelta);
        Assert.Equal(10, delta3.CachedTokensDelta);
        Assert.Equal(0.06m, delta3.EstimatedCostUsdDelta);

        // ClearRunUsageWatermarks 仅移除目标 runId，保留其他运行水位线
        svc.ClearRunUsageWatermarks(runId);
        Assert.Equal(1, svc.ActiveWatermarkCount);
    }

    // 行为: WorkflowStepUsageBackfillService 异步回填 0-token 步骤并通过单事务原子更新 StepExecution 与 Run 累计用量
    [Fact]
    public async Task UsageBackfillService_ScheduleAsyncTokenBackfill_UpdatesExecutionAndRunAtomically()
    {
        using DecompFixture fx = new(_tempRoot);
        TaskCompletionSource<AdapterSessionUsage?> exitUsageTcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        fx.Adapter.WaitForExitUsageOverride = (_, _) => exitUsageTcs.Task;

        using CancellationTokenSource shutdownCts = new();
        WorkflowStepUsageBackfillService svc = new(
            fx.BoardService,
            fx.WorkflowRepo,
            fx.AdapterRegistry,
            NullLogger.Instance,
            shutdownCts.Token);

        TaskItem task = fx.CreateWorkflowTask("异步回填测试");
        string runId = "wft_backfill_01";
        WorkflowStepExecutionRecord exec = new()
        {
            ExecutionId = "exec_bf_1",
            RunId = runId,
            Sequence = 1,
            StepId = "impl",
            StepKind = WorkflowStepKind.Agent,
            Status = WorkflowStepExecutionStatus.Completed,
            SessionId = "sess-bf-1"
        };
        fx.InsertMinimalRunAndExecutions(runId, [exec], taskId: task.Id, isTerminal: false);

        svc.ScheduleAsyncTokenBackfillIfNeeded(task.Id, runId, exec.ExecutionId, "primary", "sess-bf-1");
        // 重复调度同一 executionId 应被 _pendingTokenBackfills 去重拦截
        svc.ScheduleAsyncTokenBackfillIfNeeded(task.Id, runId, exec.ExecutionId, "primary", "sess-bf-1");
        Assert.Equal(1, svc.PendingBackfillCount);

        exitUsageTcs.SetResult(new AdapterSessionUsage
        {
            AdapterName = "primary",
            Source = "cli-exit",
            InputTokens = 512,
            OutputTokens = 128,
            CachedTokens = 64,
            EstimatedCostUsd = 0.04m
        });

        // 轮询等待异步回填落库完成
        DateTimeOffset deadline = DateTimeOffset.UtcNow.AddSeconds(10);
        WorkflowStepExecutionRecord? refreshedExec = null;
        while (DateTimeOffset.UtcNow < deadline)
        {
            refreshedExec = fx.WorkflowRepo.GetStepExecution(exec.ExecutionId);
            if (refreshedExec is not null && refreshedExec.InputTokens > 0 && svc.PendingBackfillCount == 0)
            {
                break;
            }
            await Task.Delay(25);
        }

        Assert.NotNull(refreshedExec);
        Assert.Equal(512, refreshedExec!.InputTokens);
        Assert.Equal(128, refreshedExec.OutputTokens);
        Assert.Equal(64, refreshedExec.CachedTokens);
        Assert.Equal(0.04m, refreshedExec.EstimatedCostUsd);
        Assert.Equal("cli-exit", refreshedExec.UsageSource);

        WorkflowRunRecord refreshedRun = fx.WorkflowRepo.GetRun(runId)!;
        Assert.Equal(512, refreshedRun.TotalInputTokens);
        Assert.Equal(128, refreshedRun.TotalOutputTokens);
        Assert.Equal(64, refreshedRun.TotalCachedTokens);
        Assert.Equal(0.04m, refreshedRun.TotalEstimatedCostUsd);
        Assert.Equal(1, svc.ActiveWatermarkCount);
    }

    // 行为: 当步骤会话未从 Provider 采到 Token（null 或全 0）时，显式写入 UsageSource="provider_unreported" 并在 wf status 摘要可见；
    // 非会话步骤（如 verify）保持 null；且若后续异步 Backfill 成功采到真实用量则自动覆盖为真实来源
    [Fact]
    public async Task UsageBackfillService_MarksProviderUnreportedWhenUnavailable_AndUpgradesWhenBackfillSucceeds()
    {
        using DecompFixture fx = new(_tempRoot);
        using CancellationTokenSource shutdownCts = new();
        WorkflowStepUsageBackfillService svc = new(
            fx.BoardService,
            fx.WorkflowRepo,
            fx.AdapterRegistry,
            NullLogger.Instance,
            shutdownCts.Token);

        TaskItem task = fx.CreateWorkflowTask("provider_unreported 语义验证");
        string runId = "wft_unreported_01";
        WorkflowStepExecutionRecord agentExec = new()
        {
            ExecutionId = "exec_agent_unrep",
            RunId = runId,
            Sequence = 1,
            StepId = "diagnose",
            StepKind = WorkflowStepKind.Agent,
            Status = WorkflowStepExecutionStatus.Completed,
            SessionId = "sess-antigravity-01"
        };
        WorkflowStepExecutionRecord verifyExec = new()
        {
            ExecutionId = "exec_verify_nosess",
            RunId = runId,
            Sequence = 2,
            StepId = "run_tests",
            StepKind = WorkflowStepKind.Verify,
            Status = WorkflowStepExecutionStatus.Completed,
            SessionId = null
        };
        fx.InsertMinimalRunAndExecutions(runId, [agentExec, verifyExec], taskId: task.Id, isTerminal: false);

        // 1) Agent 步骤 cumulativeUsage == null -> 返回 UsageSource = "provider_unreported"
        WorkflowStepUsageDeltaResult agentNullDelta = svc.ComputeStepUsageDeltaInTransaction(
            runId, agentExec, "sess-antigravity-01", "primary", cumulativeUsage: null);
        Assert.Equal(0L, agentNullDelta.InputTokensDelta);
        Assert.Equal(BoardCoreConsts.USAGE_SOURCE_PROVIDER_UNREPORTED, agentNullDelta.UsageSource);
        Assert.Null(agentNullDelta.NextWatermark);

        // 2) Verify 非会话步骤 cumulativeUsage == null -> 保持 null（不误标 provider_unreported）
        WorkflowStepUsageDeltaResult verifyNullDelta = svc.ComputeStepUsageDeltaInTransaction(
            runId, verifyExec, null, null, cumulativeUsage: null);
        Assert.Null(verifyNullDelta.UsageSource);

        // 3) 异步 Backfill 返回 null 时，若执行记录 UsageSource 为空也须落盘标记为 provider_unreported
        fx.Adapter.WaitForExitUsageOverride = (_, _) => Task.FromResult<AdapterSessionUsage?>(null);
        svc.ScheduleAsyncTokenBackfillIfNeeded(task.Id, runId, agentExec.ExecutionId, "primary", "sess-antigravity-01");

        DateTimeOffset deadline = DateTimeOffset.UtcNow.AddSeconds(10);
        WorkflowStepExecutionRecord? afterNullBackfill = null;
        while (DateTimeOffset.UtcNow < deadline)
        {
            afterNullBackfill = fx.WorkflowRepo.GetStepExecution(agentExec.ExecutionId);
            if (afterNullBackfill is not null
                && afterNullBackfill.UsageSource == BoardCoreConsts.USAGE_SOURCE_PROVIDER_UNREPORTED
                && svc.PendingBackfillCount == 0)
            {
                break;
            }
            await Task.Delay(25);
        }

        Assert.NotNull(afterNullBackfill);
        Assert.Equal(BoardCoreConsts.USAGE_SOURCE_PROVIDER_UNREPORTED, afterNullBackfill!.UsageSource);
        string summaryJson = System.Text.Json.JsonSerializer.Serialize(
            WorkflowApplicationService.BuildSanitizedExecutionSummary(afterNullBackfill));
        Assert.Contains("\"usageSource\":\"provider_unreported\"", summaryJson, StringComparison.Ordinal);

        // 4) 若另一执行记录先标记 provider_unreported，随后异步 Backfill 成功采到真实用量 -> 自动覆盖为真实来源
        WorkflowStepExecutionRecord agentDelayed = new()
        {
            ExecutionId = "exec_agent_delayed",
            RunId = runId,
            Sequence = 3,
            StepId = "implement",
            StepKind = WorkflowStepKind.Agent,
            Status = WorkflowStepExecutionStatus.Completed,
            SessionId = "sess-paseo-claude-01",
            UsageSource = BoardCoreConsts.USAGE_SOURCE_PROVIDER_UNREPORTED
        };
        fx.WorkflowRepo.InsertStepExecution(agentDelayed);

        fx.Adapter.WaitForExitUsageOverride = (_, _) => Task.FromResult<AdapterSessionUsage?>(new AdapterSessionUsage
        {
            AdapterName = "paseo",
            Source = "paseo:inspect",
            InputTokens = 1024,
            OutputTokens = 256,
            CachedTokens = 128,
            EstimatedCostUsd = 0.02m
        });
        svc.ScheduleAsyncTokenBackfillIfNeeded(task.Id, runId, agentDelayed.ExecutionId, "primary", "sess-paseo-claude-01");

        DateTimeOffset deadline2 = DateTimeOffset.UtcNow.AddSeconds(10);
        WorkflowStepExecutionRecord? upgraded = null;
        while (DateTimeOffset.UtcNow < deadline2)
        {
            upgraded = fx.WorkflowRepo.GetStepExecution(agentDelayed.ExecutionId);
            if (upgraded is not null && upgraded.InputTokens > 0 && svc.PendingBackfillCount == 0)
            {
                break;
            }
            await Task.Delay(25);
        }

        Assert.NotNull(upgraded);
        Assert.Equal(1024L, upgraded!.InputTokens);
        Assert.Equal("paseo:inspect", upgraded.UsageSource);
    }

    // 行为: WorkflowStepPromptBuilder 正确注入 ContextPrefix、Diff 摘要（含补丁落盘）、推进指令与幂等检查点
    [Fact]
    public async Task StepPromptBuilder_ComposesContextPrefixDiffCheckpointAndAdvanceInstruction()
    {
        using DecompFixture fx = new(_tempRoot);
        string workspaceDir = Path.Combine(_tempRoot, "ws-prompt");
        string storageDir = Path.Combine(_tempRoot, "storage-prompt");
        Directory.CreateDirectory(workspaceDir);
        Directory.CreateDirectory(storageDir);
        File.WriteAllText(Path.Combine(workspaceDir, "GUIDE.md"), "# 仓库规范\n严禁绕过门禁。");

        string yaml = """
            schemaVersion: 1
            id: prompt-builder-test
            name: Prompt 组装测试
            kind: workflow
            entry: impl
            contextPrefix:
              files:
                - GUIDE.md
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: review
                checkpoint: before
                checkpointLabel: "custom:{{inputs.tag}}"
                includeDiff: round
                prompt: 实现功能 {{inputs.tag}}
                next: decide
              - id: decide
                kind: decision
                prompt: 选择分支
                branches:
                  - name: ok
                    target: done_step
              - id: done_step
                kind: deliver
                mode: complete
            inputs:
              tag:
                default: v1
            """;
        WorkflowCompileResult compiled = new WorkflowCompiler().CompileFromYaml(yaml, "repo:prompt-builder-test");
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph graph = compiled.Graph!;

        TaskItem task = fx.CreateWorkflowTask("PromptBuilder 单测");
        task.WorktreePath = workspaceDir;
        task.BranchName = "task/t-1";

        WorkflowRunRecord run = new()
        {
            RunId = "wft_prompt_01",
            TaskId = task.Id,
            WorkflowId = graph.WorkflowId,
            WorkflowName = graph.Name,
            CompiledGraphJson = JsonSerializer.Serialize(graph, BoardJsonOptions.McpCompact),
            CurrentStepId = "impl",
            CurrentStepToken = "tok-impl-1",
            CurrentRound = 2,
            StorageDirPath = storageDir,
            InputsJson = JsonSerializer.Serialize(new Dictionary<string, string>(StringComparer.Ordinal) { ["tag"] = "alpha" }, BoardJsonOptions.McpCompact),
            Status = WorkflowRunStatus.Running
        };
        WorkflowStepExecutionRecord exec = new()
        {
            ExecutionId = "exec_p1",
            RunId = run.RunId,
            Sequence = 1,
            StepId = "impl",
            StepKind = WorkflowStepKind.Agent,
            RoundIndex = 2,
            Status = WorkflowStepExecutionStatus.Running
        };
        fx.InsertRunAndExecutions(run, [exec]);

        fx.VcsProvider.HasActiveWorkspace = true;
        fx.VcsProvider.NextCheckpointId = "cp-round-2-before";
        fx.VcsProvider.NextDiffResult = new VcsCheckpointDiffResult
        {
            Mode = "round",
            FromCheckpointId = "cp-round-2-before",
            BaselineId = "base-sha",
            TotalAddedLines = 5,
            TotalRemovedLines = 2,
            MaxBytes = 4096,
            Files =
            [
                new VcsCheckpointFileLineChange
                {
                    RelativePath = "Src/Foo.cs",
                    ChangeKind = VcsFileChangeKind.Modified,
                    AddedLines = 5,
                    RemovedLines = 2,
                    ChangedLineRanges = ["L10-L15"]
                }
            ],
            UnifiedDiff = "@@ -10,2 +10,5 @@\n+Console.WriteLine(\"ok\");"
        };

        WorkflowStepPromptBuilder builder = new(
            fx.BoardService,
            fx.WorkflowRepo,
            fx.VcsProvider,
            fx.PromptProfileResolver,
            (t, _, _) => (t.AdapterName, t.Model, null),
            NullLogger.Instance);

        CompiledWorkflowStep implStep = graph.GetStepRequired("impl");
        CompiledWorkflowStep decideStep = graph.GetStepRequired("decide");

        // 1) 自定义 CheckpointLabel 渲染 + EnsureBeforeCheckpointAsync 幂等（第二次调用不重复保存）
        Assert.Equal("custom:alpha", builder.ResolveCheckpointLabel(run, graph, implStep, task, "before"));
        Assert.Equal("wf:decide:r2:after", builder.ResolveCheckpointLabel(run, graph, decideStep, task, "after"));

        await builder.EnsureBeforeCheckpointAsync(task, run, exec, graph, implStep, CancellationToken.None);
        Assert.Equal("cp-round-2-before", exec.BeforeCheckpointId);
        Assert.Equal(1, fx.VcsProvider.SaveCheckpointCallCount);

        await builder.EnsureBeforeCheckpointAsync(task, run, exec, graph, implStep, CancellationToken.None);
        Assert.Equal(1, fx.VcsProvider.SaveCheckpointCallCount);

        // 2) TryBuildStepDiffMarkdownAsync：None 返回 null；Round 返回格式化摘要并落盘 rounds/r2/diff.patch
        Assert.Null(await builder.TryBuildStepDiffMarkdownAsync(task, run, WorkflowDiffMode.None, 4096, false, CancellationToken.None));
        string? diffMd = await builder.TryBuildStepDiffMarkdownAsync(task, run, WorkflowDiffMode.Round, 4096, persistToPatchFile: true, CancellationToken.None);
        Assert.NotNull(diffMd);
        Assert.Contains("Src/Foo.cs", diffMd!, StringComparison.Ordinal);
        Assert.Contains("rounds/r2/diff.patch", diffMd!, StringComparison.Ordinal);
        Assert.True(File.Exists(Path.Combine(storageDir, "rounds", "r2", "diff.patch")));

        // 3) ComposeStepPrompt 注入 ContextPrefix 与 Diff
        ComposedWorkflowStepPrompt composed = builder.ComposeStepPrompt(
            run,
            graph,
            implStep,
            task,
            diffMarkdownOverride: diffMd);
        Assert.Contains("严禁绕过门禁", composed.FullPrompt, StringComparison.Ordinal);
        Assert.Contains("Src/Foo.cs", composed.FullPrompt, StringComparison.Ordinal);

        // 4) BuildStepAdvanceInstruction：agent vs decision + SupportsPerSessionContextBinding 控制 --repo
        HarnessPromptProfile boundProfile = new() { SupportsPerSessionContextBinding = true };
        HarnessPromptProfile unboundProfile = new() { SupportsPerSessionContextBinding = false };

        string agentBound = builder.BuildStepAdvanceInstruction(run, implStep, boundProfile);
        Assert.Contains("--token \"tok-impl-1\"", agentBound, StringComparison.Ordinal);
        Assert.DoesNotContain("--repo ", agentBound, StringComparison.Ordinal);

        string decisionUnbound = builder.BuildStepAdvanceInstruction(run, decideStep, unboundProfile, stepTokenOverride: "tok-dec-9");
        Assert.Contains("--branch \"<所选分支>\"", decisionUnbound, StringComparison.Ordinal);
        Assert.Contains("--token \"tok-dec-9\"", decisionUnbound, StringComparison.Ordinal);
        Assert.Contains($"--repo {fx.BoardService.Config.RepositoryId}", decisionUnbound, StringComparison.Ordinal);
    }

    // 行为: WorkflowVerifyStepExecutor 正确解析候选指纹、截断输出、拦截未知 check_preset 及在休眠期保留测试步骤不标 Failed
    [Fact]
    public async Task VerifyStepExecutor_Fingerprints_CheckPresetRejection_AndHibernateCancelPreservation()
    {
        using DecompFixture fx = new(_tempRoot);

        // 1) TrimOutputSnippet 边界
        Assert.Equal(string.Empty, WorkflowVerifyStepExecutor.TrimOutputSnippet("   "));
        string longOutput = new string('a', 100) + new string('z', 1200);
        string trimmed = WorkflowVerifyStepExecutor.TrimOutputSnippet(longOutput);
        Assert.Equal(1200, trimmed.Length);
        Assert.All(trimmed, ch => Assert.Equal('z', ch));

        // 2) ResolveCandidateFingerprintsForCheck：同时识别 verify(pass)、parallel review 分支与 task 回退
        string graphYaml = """
            schemaVersion: 1
            id: verify-decomp-test
            name: 验证协作者测试
            kind: workflow
            entry: run_preset
            steps:
              - id: run_preset
                kind: verify
                mode: check_preset
                checkPreset: nonexistent-preset
                onPass: review_par
                onFail: $escalate
              - id: review_par
                kind: parallel
                parallelBranches:
                  - id: rev_a
                    evidenceKind: review
                    prompt: 审查 A
                next: done_step
              - id: done_step
                kind: deliver
                mode: complete
            """;
        CompiledWorkflowGraph graph = new WorkflowCompiler().CompileFromYaml(graphYaml, "repo:verify-decomp-test").Graph!;
        TaskItem task = fx.CreateWorkflowTask("VerifyExecutor 单测");

        List<WorkflowStepExecutionRecord> execHistory =
        [
            new()
            {
                ExecutionId = "e1",
                RunId = "wft_v1",
                Sequence = 1,
                StepId = "run_preset",
                StepKind = WorkflowStepKind.Verify,
                Status = WorkflowStepExecutionStatus.Completed,
                Verdict = "pass",
                CandidateFingerprint = "fp-verified-123"
            },
            new()
            {
                ExecutionId = "e2",
                RunId = "wft_v1",
                Sequence = 2,
                StepId = "review_par/rev_a",
                StepKind = WorkflowStepKind.Agent,
                Status = WorkflowStepExecutionStatus.Completed,
                Verdict = "consensus",
                CandidateFingerprint = "fp-reviewed-456"
            }
        ];

        (string? verifiedFp, string? reviewedFp, string? latestVerdict) =
            WorkflowVerifyStepExecutor.ResolveCandidateFingerprintsForCheck(execHistory, graph, task);
        Assert.Equal("fp-verified-123", verifiedFp);
        Assert.Equal("fp-reviewed-456", reviewedFp);
        Assert.Equal("consensus", latestVerdict);

        // 3) ExecuteCheckPresetVerifyStepAsync：主仓受信任配置中找不到 check_preset 时安全失败回传 CHECK_PRESET_NOT_FOUND
        (bool Succeeded, string Verdict, string? Error)? capturedAdvance = null;
        WorkflowVerifyStepExecutor executor = fx.CreateVerifyExecutor(
            advanceOverride: (_, _, _, _, _, succeeded, verdict, _, error, _, _, _, _) =>
            {
                capturedAdvance = (succeeded, verdict, error);
                return Task.FromResult(false);
            });

        WorkflowRunRecord run = new()
        {
            RunId = "wft_verify_01",
            TaskId = task.Id,
            WorkflowId = graph.WorkflowId,
            WorkflowName = graph.Name,
            CompiledGraphJson = JsonSerializer.Serialize(graph, BoardJsonOptions.McpCompact),
            CurrentStepId = "run_preset",
            CurrentExecutionId = "exec_v1",
            CurrentStepToken = "tok-v1",
            Status = WorkflowRunStatus.WaitingVerify
        };
        WorkflowStepExecutionRecord currentExec = new()
        {
            ExecutionId = "exec_v1",
            RunId = run.RunId,
            Sequence = 1,
            StepId = "run_preset",
            StepKind = WorkflowStepKind.Verify,
            Status = WorkflowStepExecutionStatus.WaitingVerify,
            TestRunId = "test-run-99"
        };
        fx.InsertRunAndExecutions(run, [currentExec]);

        bool shouldContinue = await executor.ExecuteCheckPresetVerifyStepAsync(
            task.Id,
            run,
            currentExec,
            graph,
            graph.GetStepRequired("run_preset"),
            CancellationToken.None);
        Assert.False(shouldContinue);
        Assert.NotNull(capturedAdvance);
        Assert.False(capturedAdvance!.Value.Succeeded);
        Assert.Equal("fail", capturedAdvance.Value.Verdict);
        Assert.Equal("CHECK_PRESET_NOT_FOUND", capturedAdvance.Value.Error);

        // 4) HandleManagedTestCancelled：休眠期取消托管测试时绝不标 Failed，仅清空 TestRunId 保留当前步骤
        fx.BoardService.Runtime.SetHibernateState(true, dispatchPaused: true, queuesPaused: true);
        executor.HandleManagedTestCancelled(task.Id, "test-run-99", "休眠挂起取消");

        WorkflowRunRecord afterHibernateCancel = fx.WorkflowRepo.GetRun(run.RunId)!;
        WorkflowStepExecutionRecord afterHibernateExec = fx.WorkflowRepo.GetStepExecution(currentExec.ExecutionId)!;
        Assert.Equal(WorkflowRunStatus.WaitingVerify, afterHibernateCancel.Status);
        Assert.Null(afterHibernateExec.TestRunId);
    }

    // 行为: WorkflowPublishDeliverExecutor 正确解析活跃 deliver.targetBranch、在非 Git VCS 下安全降级 publish 并在 deliver(complete) 时非回滚释放 InPlaceBackup
    [Fact]
    public async Task PublishDeliverExecutor_TargetBranch_NonGitPublishDegradation_AndInPlaceDeliverComplete()
    {
        using DecompFixture fx = new(_tempRoot, VcsCapabilities.DirectoryDefault.WithIsolationMode(Enum_WorkspaceIsolationMode.InPlaceBackup));
        TaskItem task = fx.CreateWorkflowTask("PublishDeliver 非Git单测");
        task.WorktreePath = Path.Combine(_tempRoot, "inplace-dir");
        Directory.CreateDirectory(task.WorktreePath);
        fx.VcsProvider.HasActiveWorkspace = true;
        fx.VcsProvider.BaselineId = "dir-snap-001";
        fx.VcsProvider.NextCandidateSnapshot = new VcsCandidateSnapshot
        {
            IsClean = true,
            Fingerprint = "dir-fp-abcdef123456",
            ChangedPaths = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
        };

        string yaml = """
            schemaVersion: 1
            id: publish-deliver-test
            name: 发布与交付测试
            kind: workflow
            entry: stage_pub
            inputs:
              stageBranch:
                default: release/next
            steps:
              - id: stage_pub
                kind: publish
                mode: push_branch
                onPass: final_deliver
                onFail: final_deliver
              - id: final_deliver
                kind: deliver
                mode: complete
                targetBranch: "{{inputs.stageBranch}}"
                summaryTemplate: 完成交付
            """;
        CompiledWorkflowGraph graph = new WorkflowCompiler().CompileFromYaml(yaml, "repo:publish-deliver-test").Graph!;

        (bool Succeeded, string Verdict, string? Error)? capturedPublishAdvance = null;
        string? cleanedUpRunId = null;
        WorkflowPublishDeliverExecutor executor = fx.CreatePublishDeliverExecutor(
            advanceOverride: (_, _, _, _, _, succeeded, verdict, _, error, _, _, _, _) =>
            {
                capturedPublishAdvance = (succeeded, verdict, error);
                return Task.FromResult(false);
            },
            onTerminalCleanup: rid => cleanedUpRunId = rid);

        WorkflowRunRecord run = new()
        {
            RunId = "wft_pub_01",
            TaskId = task.Id,
            WorkflowId = graph.WorkflowId,
            WorkflowName = graph.Name,
            CompiledGraphJson = JsonSerializer.Serialize(graph, BoardJsonOptions.McpCompact),
            CurrentStepId = "stage_pub",
            CurrentExecutionId = "exec_pub_1",
            CurrentStepToken = "tok-pub-1",
            InputsJson = JsonSerializer.Serialize(new Dictionary<string, string>(StringComparer.Ordinal) { ["stageBranch"] = "release/next" }, BoardJsonOptions.McpCompact),
            Status = WorkflowRunStatus.Running
        };
        WorkflowStepExecutionRecord pubExec = new()
        {
            ExecutionId = "exec_pub_1",
            RunId = run.RunId,
            Sequence = 1,
            StepId = "stage_pub",
            StepKind = WorkflowStepKind.Publish,
            Status = WorkflowStepExecutionStatus.Running
        };
        fx.InsertRunAndExecutions(run, [pubExec]);

        // 1) 当前在 publish 步骤，ResolveActiveDeliverTargetBranch 应返回 null
        Assert.Null(executor.ResolveActiveDeliverTargetBranch(task.Id));

        // 2) 非 Git（Directory）下执行 publish(mode: push_branch) -> 安全降级 WORKFLOW_VCS_BRANCH_UNSUPPORTED
        bool pubContinue = await executor.ExecutePublishStepAsync(
            task.Id,
            run,
            pubExec,
            graph,
            graph.GetStepRequired("stage_pub"),
            CancellationToken.None);
        Assert.False(pubContinue);
        Assert.NotNull(capturedPublishAdvance);
        Assert.False(capturedPublishAdvance!.Value.Succeeded);
        Assert.Equal("publish_failed", capturedPublishAdvance.Value.Verdict);
        Assert.Contains("WORKFLOW_VCS_BRANCH_UNSUPPORTED", capturedPublishAdvance.Value.Error ?? string.Empty, StringComparison.Ordinal);

        // 3) 切到 deliver 步骤 -> ResolveActiveDeliverTargetBranch 渲染出 release/next
        WorkflowStepExecutionRecord delExec = new()
        {
            ExecutionId = "exec_del_2",
            RunId = run.RunId,
            Sequence = 2,
            StepId = "final_deliver",
            StepKind = WorkflowStepKind.Deliver,
            Status = WorkflowStepExecutionStatus.Running,
            StepToken = "tok-del-2"
        };
        run.CurrentStepId = "final_deliver";
        run.CurrentExecutionId = delExec.ExecutionId;
        run.CurrentStepToken = "tok-del-2";
        fx.WorkflowRepo.UpdateRun(run);
        fx.WorkflowRepo.InsertStepExecution(delExec);

        Assert.Equal("release/next", executor.ResolveActiveDeliverTargetBranch(task.Id));

        // 4) ExecuteDeliverCompleteAsync：跨表将工单置 Done、非回滚释放 InPlaceBackup 隔离并触发终态清理回调
        await executor.ExecuteDeliverCompleteAsync(
            task.Id,
            run,
            delExec,
            graph,
            summary: "非 Git InPlace 交付完成",
            walkthroughDocPath: null,
            CancellationToken.None);

        TaskItem doneTask = fx.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, doneTask.Status);
        Assert.Equal("dir-snap-001", doneTask.MergedCommitHash);
        Assert.Equal(1, fx.VcsProvider.ReleaseIsolationCallCount);
        Assert.Equal(Enum_TaskStatus.Done, fx.VcsProvider.LastReleasedTaskStatus);
        Assert.Equal(run.RunId, cleanedUpRunId);

        // 5) 终态后 OnMergeSucceededAsync / OnMergeFailedAsync 应返回 false（不越权接管）
        Assert.False(await executor.OnMergeSucceededAsync(doneTask, new VcsApplyResult { Succeeded = true, DeliveredRef = "x" }, true, null, CancellationToken.None));
        Assert.False(await executor.OnMergeFailedAsync(doneTask, new VcsApplyResult { Succeeded = false }, "err", CancellationToken.None));
    }

    // 行为: WorkflowCompiler 拆解后完整覆盖全步骤类型（Agent/Decision/Verify/Approval/Publish/Deliver/Parallel/Subflow）与诊断边界，且全部 builtin 模板编译无误
    [Fact]
    public void WorkflowCompiler_AllStepKindsDispatch_SubflowFlattening_Diagnostics_AndBuiltinsParity()
    {
        // 1) 完整多步骤类型 + Subflow 展平 + SHA256 确定性
        string subflowYaml = """
            schemaVersion: 1
            id: review-sub
            name: 审查子流程
            kind: subflow
            entry: check_step
            inputs:
              scope:
                required: true
            exits:
              - ok
              - redo
            steps:
              - id: check_step
                kind: verify
                mode: test_queue
                onPass: ok
                onFail: redo
            """;

        string rootYaml = """
            schemaVersion: 1
            id: full-dispatch-matrix
            name: 全步骤类型编译矩阵
            kind: workflow
            entry: draft
            inputs:
              target:
                default: dev
              skipApproval:
                default: "false"
            steps:
              - id: draft
                kind: agent
                prompt: 起草 {{inputs.target}}
                exitConditions:
                  match: all
                  maxRejections: 2
                  checks:
                    - kind: workspace_clean
                next: par_review
              - id: par_review
                kind: parallel
                parallelBranches:
                  - id: sec
                    prompt: 安全审查
                  - id: perf
                    prompt: 性能审查
                next: sub_check
              - id: sub_check
                kind: subflow
                uses: repo:review-sub
                with:
                  scope: "{{inputs.target}}"
                exits:
                  ok: gate
                  redo: decide
              - id: gate
                kind: approval
                when: "{{inputs.skipApproval}} == false"
                prompt: 请审批
                onApprove: stage_pub
                onReject: draft
                maxIterations: 2
                onMaxIterations: $escalate
              - id: decide
                kind: decision
                prompt: 选择处理策略
                maxIterations: 2
                onMaxIterations: $escalate
                branches:
                  - name: retry
                    target: draft
                    countsTowardLoop: true
                    startsNewRound: true
                  - name: abort
                    target: $escalate
              - id: stage_pub
                kind: publish
                mode: merge_branch
                targetBranch: "{{inputs.target}}"
                onPass: ship
                onFail: draft
                maxIterations: 2
                onMaxIterations: $escalate
              - id: ship
                kind: deliver
                mode: merge_queue
                onMergeFail: draft
                maxIterations: 2
                onMaxIterations: $escalate
            """;

        InMemoryWorkflowResolver resolver = new(new Dictionary<string, string>(StringComparer.Ordinal)
        {
            ["repo:review-sub"] = subflowYaml
        });
        WorkflowCompiler compiler = new(resolver);
        WorkflowSourceDocument rootDoc = new(
            CanonicalRef: "repo:full-dispatch-matrix",
            BareId: "full-dispatch-matrix",
            Layer: WorkflowSourceLayer.Repo,
            YamlContent: rootYaml,
            SourceSha256: WorkflowCompiler.ComputeSha256(rootYaml),
            RootDirectory: null,
            FilePath: null,
            IsReadOnly: false);

        WorkflowCompileResult res1 = compiler.Compile(rootDoc);
        WorkflowCompileResult res2 = compiler.Compile(rootDoc);
        Assert.True(res1.Succeeded, string.Join("; ", res1.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.Equal(res1.Graph!.SourceSha256, res2.Graph!.SourceSha256);

        CompiledWorkflowGraph g = res1.Graph;
        Assert.Equal("draft", g.EntryStepId);
        Assert.Equal("sub_check/check_step", g.GetStepRequired("par_review").Next);
        Assert.Equal("gate", g.GetStepRequired("sub_check/check_step").OnPass);
        Assert.Equal("decide", g.GetStepRequired("sub_check/check_step").OnFail);
        Assert.Contains(g.GetStepRequired("gate").OutgoingEdges, e => e.Kind == WorkflowEdgeKind.Skip && e.ToStepId == "stage_pub");
        Assert.Contains(g.GetStepRequired("decide").OutgoingEdges, e => e.Kind == WorkflowEdgeKind.DecisionBranch && e.BranchName == "retry" && e.StartsNewRound && e.IsBoundedLoopEdge);
        Assert.Equal(2, g.GetStepRequired("par_review").ParallelBranches.Count);
        Assert.Equal("{{inputs.target}}", g.GetStepRequired("stage_pub").TargetBranch);
        Assert.Equal("draft", g.GetStepRequired("ship").OnMergeFail);

        // 2) 各步骤类型专属诊断码边界回归校验
        string invalidYaml = """
            schemaVersion: 1
            id: invalid-step-diagnostics
            name: 诊断边界回归
            kind: workflow
            entry: bad_agent
            steps:
              - id: bad_agent
                kind: agent
                onPass: bad_verify
              - id: bad_verify
                kind: verify
                when: "true"
                onPass: bad_approval
              - id: bad_approval
                kind: approval
                exitConditions:
                  checks:
                    - kind: workspace_clean
              - id: bad_decision
                kind: decision
                branches:
                  - name: dup
                    target: bad_deliver
                  - name: dup
                    target: bad_deliver
              - id: bad_publish
                kind: publish
                mode: merge_branch
                next: bad_deliver
              - id: bad_deliver
                kind: deliver
                mode: complete
                next: bad_parallel
                onMergeFail: bad_agent
              - id: bad_parallel
                kind: parallel
                parallelBranches:
                  - id: b1
                    prompt: "{{steps.bad_parallel/b2.summary}}"
                  - id: b2
                    prompt: ok
            """;

        WorkflowCompileResult invalidRes = new WorkflowCompiler().CompileFromYaml(invalidYaml, "repo:invalid-step-diagnostics", runValidator: false);
        Assert.False(invalidRes.Succeeded);
        HashSet<string> codes = invalidRes.Diagnostics.Select(d => d.Code).ToHashSet(StringComparer.Ordinal);
        Assert.Contains("AGENT_BRANCHES_FORBIDDEN", codes);
        Assert.Contains("AGENT_NEXT_REQUIRED", codes);
        Assert.Contains("WHEN_STEP_KIND_FORBIDDEN", codes);
        Assert.Contains("VERIFY_MODE_REQUIRED", codes);
        Assert.Contains("VERIFY_ON_FAIL_REQUIRED", codes);
        Assert.Contains("EXIT_CONDITIONS_ONLY_FOR_AGENT", codes);
        Assert.Contains("APPROVAL_ON_APPROVE_REQUIRED", codes);
        Assert.Contains("APPROVAL_ON_REJECT_REQUIRED", codes);
        Assert.Contains("DECISION_DUPLICATE_BRANCH", codes);
        Assert.Contains("PUBLISH_TARGET_BRANCH_REQUIRED", codes);
        Assert.Contains("PUBLISH_NEXT_NOT_ALLOWED", codes);
        Assert.Contains("PUBLISH_ON_PASS_REQUIRED", codes);
        Assert.Contains("PUBLISH_ON_FAIL_REQUIRED", codes);
        Assert.Contains("DELIVER_NEXT_NOT_ALLOWED", codes);
        Assert.Contains("DELIVER_ON_MERGE_FAIL_INVALID_MODE", codes);
        Assert.Contains("PARALLEL_SIBLING_REF_FORBIDDEN", codes);
        Assert.Contains("PARALLEL_NEXT_REQUIRED", codes);

        // 3) 全部 builtin:* 工作流模板零错误编译校验
        WorkflowLibraryStore store = new(Path.Combine(_tempRoot, "global-wf"), Path.Combine(_tempRoot, "repo-wf"));
        WorkflowCompiler builtinCompiler = new(store);
        IReadOnlyList<WorkflowLibrarySummary> builtins = store.List()
            .Where(item => item.Layer == WorkflowSourceLayer.Builtin)
            .ToList();
        Assert.NotEmpty(builtins);
        foreach (WorkflowLibrarySummary item in builtins)
        {
            WorkflowSourceDocument? doc = store.ResolveWorkflow(item.CanonicalRef);
            Assert.NotNull(doc);
            WorkflowCompileResult builtinRes = builtinCompiler.Compile(doc!);
            Assert.True(
                builtinRes.Succeeded,
                $"内置工作流 '{item.CanonicalRef}' 编译失败：{string.Join("; ", builtinRes.Diagnostics.Select(d => $"{d.Code}:{d.Message}"))}");
        }
    }

    private sealed class InMemoryWorkflowResolver(Dictionary<string, string> docs) : IWorkflowSourceResolver
    {
        public WorkflowSourceDocument? ResolveWorkflow(string workflowRef)
        {
            if (!docs.TryGetValue(workflowRef, out string? yaml))
            {
                return null;
            }

            string bareId = workflowRef.Contains(':') ? workflowRef[(workflowRef.IndexOf(':') + 1)..] : workflowRef;
            return new WorkflowSourceDocument(
                CanonicalRef: workflowRef,
                BareId: bareId,
                Layer: WorkflowSourceLayer.Repo,
                YamlContent: yaml,
                SourceSha256: WorkflowCompiler.ComputeSha256(yaml),
                RootDirectory: null,
                FilePath: null,
                IsReadOnly: false);
        }

        public WorkflowPromptFileResult ResolvePromptFile(WorkflowSourceDocument ownerDocument, string promptFileRelativePath) =>
            new(false, null, null, new WorkflowDiagnostic("PROMPT_FILE_NOT_FOUND", promptFileRelativePath));
    }

    private sealed class DecompFixture : IDisposable
    {
        public SqliteTaskRepository TaskRepo { get; }
        public SqliteWorkflowRunRepository WorkflowRepo { get; }
        public TaskBoardService BoardService { get; }
        public StubVcsWorkspaceProvider VcsProvider { get; }
        public StubHarnessAdapter Adapter { get; }
        public HarnessAdapterRegistry AdapterRegistry { get; }
        public AdapterPromptProfileResolver PromptProfileResolver { get; }
        public WorkflowRuntimeEngine Engine { get; } = new();
        public WorkflowResourceLockManager ResourceLockManager { get; } = new();
        public WorkflowRuntimeStateProbe StateProbe { get; }
        public WorkflowWaitHub WaitHub { get; } = new();
        public TaskDeliveryGateService DeliveryGateService { get; }
        public WorkflowStepPromptBuilder PromptBuilder { get; }
        private readonly string _globalWfRoot;

        public DecompFixture(string tempRoot, VcsCapabilities? capabilities = null)
        {
            string repoRoot = Path.Combine(tempRoot, "repo");
            string dbDir = Path.Combine(tempRoot, "db");
            _globalWfRoot = Path.Combine(tempRoot, "global-workflows");
            Directory.CreateDirectory(repoRoot);
            Directory.CreateDirectory(dbDir);
            Directory.CreateDirectory(_globalWfRoot);

            string dbPath = Path.Combine(dbDir, "agent-board.db");
            TaskRepo = new SqliteTaskRepository(dbPath);
            TaskRepo.Initialize();
            WorkflowRepo = new SqliteWorkflowRunRepository(TaskRepo);
            WorkflowRepo.Initialize();

            BoardProjectConfig config = new()
            {
                RepositoryId = "repo-decomp",
                RepositoryName = "DecompRepo",
                RepositoryRoot = repoRoot,
                BaseBranch = "main",
                DefaultAdapter = "primary",
                DefaultModel = "model-a"
            };
            BoardService = new TaskBoardService(TaskRepo, config, new BoardChangeNotifier());
            VcsProvider = new StubVcsWorkspaceProvider(capabilities ?? VcsCapabilities.GitDefault);
            Adapter = new StubHarnessAdapter("primary");
            AdapterRegistry = new HarnessAdapterRegistry([Adapter]);
            PromptProfileResolver = new AdapterPromptProfileResolver(AdapterRegistry);
            StateProbe = new WorkflowRuntimeStateProbe(
                WorkflowRepo,
                () => new WorkflowLibraryStore(_globalWfRoot, repoRoot),
                ResourceLockManager);
            DeliveryGateService = new TaskDeliveryGateService(BoardService, VcsProvider);
            PromptBuilder = new WorkflowStepPromptBuilder(
                BoardService,
                WorkflowRepo,
                VcsProvider,
                PromptProfileResolver,
                (t, _, _) => (t.AdapterName, t.Model, null),
                NullLogger.Instance);
        }

        public TaskItem CreateWorkflowTask(string title)
        {
            return BoardService.CreateTask(new CreateTaskRequest
            {
                Title = title,
                ExecutionMode = Enum_ExecutionMode.AutoImplement,
                AdapterName = "primary",
                Model = "model-a",
                PublishImmediately = true
            });
        }

        public void InsertMinimalRunAndExecutions(
            string runId,
            IReadOnlyList<WorkflowStepExecutionRecord> executions,
            long? taskId = null,
            bool isTerminal = false)
        {
            WorkflowRunRecord run = new()
            {
                RunId = runId,
                TaskId = taskId,
                WorkflowId = "repo:minimal",
                WorkflowName = "Minimal",
                CompiledGraphJson = "{}",
                Status = isTerminal ? WorkflowRunStatus.Completed : WorkflowRunStatus.Running
            };
            InsertRunAndExecutions(run, executions);
        }

        public void InsertRunAndExecutions(WorkflowRunRecord run, IReadOnlyList<WorkflowStepExecutionRecord> executions)
        {
            WorkflowRepo.InsertRun(run);
            foreach (WorkflowStepExecutionRecord exec in executions)
            {
                WorkflowRepo.InsertStepExecution(exec);
            }
        }

        public WorkflowVerifyStepExecutor CreateVerifyExecutor(WorkflowAdvanceServerStepDelegate? advanceOverride = null)
        {
            WorkflowAdvanceServerStepDelegate adv = advanceOverride
                ?? ((_, _, _, _, _, _, _, _, _, _, _, _, _) => Task.FromResult(false));
            WorkflowVerifyCoordinatorCallbacks callbacks = new(
                adv,
                (_, _, _) => Task.FromResult(new WorkflowTaskOperationResult(true, null, null, [], null, [])),
                (_, _, _) => Task.CompletedTask,
                (_, _, _, _) => { },
                (run, graph, _, prompt) => new WorkflowTaskOperationResult(true, run, graph, [], prompt, []),
                (run, graph, code, msg, stepId) => new WorkflowTaskOperationResult(false, run, graph, [], null, [new WorkflowDiagnostic(code, msg, stepId)]));

            return new WorkflowVerifyStepExecutor(
                BoardService,
                WorkflowRepo,
                Engine,
                StateProbe,
                WaitHub,
                ResourceLockManager,
                VcsProvider,
                new StubProcessRunner(),
                PromptBuilder,
                callbacks,
                NullLogger.Instance);
        }

        public WorkflowPublishDeliverExecutor CreatePublishDeliverExecutor(
            WorkflowAdvanceServerStepDelegate? advanceOverride = null,
            Action<string>? onTerminalCleanup = null)
        {
            WorkflowAdvanceServerStepDelegate adv = advanceOverride
                ?? ((_, _, _, _, _, _, _, _, _, _, _, _, _) => Task.FromResult(false));
            WorkflowPublishDeliverCallbacks callbacks = new(
                () => null,
                adv,
                (_, _, _) => Task.FromResult(new WorkflowTaskOperationResult(true, null, null, [], null, [])),
                (_, _, _) => Task.CompletedTask,
                onTerminalCleanup ?? (_ => { }));

            return new WorkflowPublishDeliverExecutor(
                BoardService,
                WorkflowRepo,
                Engine,
                StateProbe,
                WaitHub,
                ResourceLockManager,
                VcsProvider,
                AdapterRegistry,
                DeliveryGateService,
                PromptBuilder,
                callbacks,
                NullLogger.Instance);
        }

        public void Dispose()
        {
        }
    }

    private sealed class StubHarnessAdapter(string name) : IHarnessAdapter
    {
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public Func<string, CancellationToken, Task<AdapterSessionUsage?>>? WaitForExitUsageOverride { get; set; }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = $"sess-{Guid.NewGuid():N}", SessionTitle = request.SessionTitle });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public Task<AdapterSessionUsage?> WaitForSessionExitAndUsageAsync(string sessionId, CancellationToken cancellationToken) =>
            WaitForExitUsageOverride is not null
                ? WaitForExitUsageOverride(sessionId, cancellationToken)
                : Task.FromResult<AdapterSessionUsage?>(null);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class StubProcessRunner : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken = default) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken = default) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }

    private sealed class StubVcsWorkspaceProvider(VcsCapabilities capabilities) : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => capabilities;
        public bool HasActiveWorkspace { get; set; }
        public string? BaselineId { get; set; } = "base-000";
        public string NextCheckpointId { get; set; } = "cp-1";
        public int SaveCheckpointCallCount { get; private set; }
        public int ReleaseIsolationCallCount { get; private set; }
        public Enum_TaskStatus? LastReleasedTaskStatus { get; private set; }
        public VcsCandidateSnapshot NextCandidateSnapshot { get; set; } = new() { IsClean = true, Fingerprint = "fp-default" };
        public VcsCheckpointDiffResult NextDiffResult { get; set; } = new() { Mode = "cumulative", BaselineId = "base-000" };

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult(BaselineId);

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsWorkspaceLease { WorkspacePath = task.WorktreePath ?? string.Empty, BaselineId = BaselineId ?? "base-000" });

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
        {
            ReleaseIsolationCallCount++;
            LastReleasedTaskStatus = task.Status;
            return Task.CompletedTask;
        }

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(StringComparer.OrdinalIgnoreCase));

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(NextCandidateSnapshot);

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = BaselineId });

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(NextCandidateSnapshot.IsClean);

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(HasActiveWorkspace);

        public Task<VcsCheckpointInfo> SaveCheckpointAsync(TaskItem task, string? label, CancellationToken cancellationToken)
        {
            SaveCheckpointCallCount++;
            return Task.FromResult(new VcsCheckpointInfo
            {
                CheckpointId = NextCheckpointId,
                Label = label,
                CreatedAtUtc = DateTimeOffset.UtcNow,
                VcsKind = Capabilities.VcsKind,
                IsolationMode = Capabilities.EffectiveIsolationMode
            });
        }

        public Task<VcsCheckpointDiffResult> DiffCheckpointAsync(
            TaskItem task,
            string? fromCheckpointId,
            int maxBytes,
            CancellationToken cancellationToken) =>
            Task.FromResult(NextDiffResult);
    }
}
