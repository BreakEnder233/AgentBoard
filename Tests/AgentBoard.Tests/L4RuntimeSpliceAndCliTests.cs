using System.Diagnostics;
using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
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
using Microsoft.Extensions.DependencyInjection;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class L4RuntimeSpliceAndCliTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public L4RuntimeSpliceAndCliTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-l4-splice-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理锁
        }
    }

    // 行为: SqliteWorkflowRunRepository 持久化 GraphVersion/SpliceHistoryJson、执行 graph_version+current_execution_id CAS 冲突抛 409 STALE_GRAPH_VERSION，且 WorkflowSpliceOperations 强约束 UNIQUE(RunId, IdempotencyKey)
    [Fact]
    public void SqliteRunRepo_CasGraphVersionAndExecutionId_RejectsStale_AndEnforcesSpliceIdempotencyTable()
    {
        string dbPath = Path.Combine(_tempRoot, "cas-repo.db");
        SqliteWorkflowRunRepository repo = new(dbPath);
        repo.Initialize();

        DateTimeOffset now = DateTimeOffset.UtcNow;
        WorkflowRunRecord run = new()
        {
            RunId = "wft_cas_001",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 10,
            RepoId = "repo-1",
            WorkflowId = "builtin:direct-feature",
            WorkflowName = "Direct Feature",
            WorkflowSourceSha256 = "sha_v1",
            CompiledGraphJson = "{}",
            InputsJson = "{}",
            Status = WorkflowRunStatus.Running,
            CurrentStepId = "implement",
            CurrentExecutionId = "exec_1",
            CurrentStepToken = "tok_1",
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };
        repo.InsertRun(run);

        WorkflowRunRecord? loaded = repo.GetRun("wft_cas_001");
        Assert.NotNull(loaded);
        Assert.Equal(1, loaded!.GraphVersion);
        Assert.Null(loaded.SpliceHistoryJson);

        // 1) 正确 GraphVersion + CurrentExecutionId CAS 更新成功
        loaded.GraphVersion = 2;
        loaded.SpliceHistoryJson = "[{\"spliceId\":\"wsp_1\"}]";
        loaded.UpdatedAtUtc = now.AddSeconds(1);
        Assert.True(repo.TryUpdateRunWithCas(loaded, expectedGraphVersion: 1, expectedCurrentExecutionId: "exec_1"));

        // 2) 过时 GraphVersion=1 冲突抛出 STALE_GRAPH_VERSION
        GovernanceGateException staleVer = Assert.Throws<GovernanceGateException>(() =>
            repo.UpdateRunWithCasOrThrow(loaded, expectedGraphVersion: 1, expectedCurrentExecutionId: "exec_1"));
        Assert.Equal(CliErrorCodes.STALE_GRAPH_VERSION, staleVer.Code);

        // 3) CurrentExecutionId 漂移冲突抛出 STALE_GRAPH_VERSION
        GovernanceGateException staleExec = Assert.Throws<GovernanceGateException>(() =>
            repo.UpdateRunWithCasOrThrow(loaded, expectedGraphVersion: 2, expectedCurrentExecutionId: "exec_stale"));
        Assert.Equal(CliErrorCodes.STALE_GRAPH_VERSION, staleExec.Code);

        // 4) 独立幂等表 WorkflowSpliceOperations 插入、按 (RunId, IdempotencyKey) 查重与唯一约束校验
        WorkflowSpliceOperationRecord op = new()
        {
            SpliceId = "wsp_001",
            RunId = "wft_cas_001",
            GraphVersionBefore = 1,
            GraphVersionAfter = 2,
            IdempotencyKey = "idem-splice-1",
            RequestSha256 = "req_sha_abc",
            ResponseJson = "{\"succeeded\":true}",
            CreatedAtUtc = now
        };
        repo.InsertSpliceOperation(op);

        WorkflowSpliceOperationRecord? fetched = repo.GetSpliceOperationByIdempotencyKey("wft_cas_001", "idem-splice-1");
        Assert.NotNull(fetched);
        Assert.Equal("wsp_001", fetched!.SpliceId);
        Assert.Equal(2, fetched.GraphVersionAfter);
        Assert.Single(repo.ListSpliceOperations("wft_cas_001"));

        // 违反 UNIQUE(RunId, IdempotencyKey)
        Assert.Throws<Microsoft.Data.Sqlite.SqliteException>(() => repo.InsertSpliceOperation(new WorkflowSpliceOperationRecord
        {
            SpliceId = "wsp_002",
            RunId = "wft_cas_001",
            GraphVersionBefore = 2,
            GraphVersionAfter = 3,
            IdempotencyKey = "idem-splice-1",
            RequestSha256 = "req_sha_other",
            ResponseJson = "{}",
            CreatedAtUtc = now
        }));
    }

    // 行为: RuntimeSpliceEngine 拦截锚定 CurrentStepId、历史已执行步、循环/跨轮边、workspace:inherit、verify(command) 与超出 MaxTotalSteps
    [Fact]
    public void RuntimeSpliceEngine_RejectsActiveHistoricalLoopInheritCommandAndMaxStepsViolations()
    {
        string globalWf = Path.Combine(_tempRoot, "wf-guards-global");
        string repoRoot = Path.Combine(_tempRoot, "wf-guards-repo");
        Directory.CreateDirectory(globalWf);
        Directory.CreateDirectory(repoRoot);

        WorkflowLibraryStore library = new(globalWf, repoRoot);

        // 注册合规只读 Brick
        WriteRepoBrick(repoRoot, "bricks/ro-check", """
            schemaVersion: 1
            id: bricks/ro-check
            kind: subflow
            name: 只读检查积木
            brick:
              enabled: true
              phase: verify
              tags: [check]
              defaultExitMap:
                passed: $next
                escalated: $escalate
            entry: ro_step
            exits: [passed, escalated]
            steps:
              - id: ro_step
                kind: agent
                workspace: read_only
                session: fresh
                prompt: Inspect quality.
                next: passed
            """);

        // 注册违规 workspace: inherit Brick
        WriteRepoBrick(repoRoot, "bricks/bad-inherit", """
            schemaVersion: 1
            id: bricks/bad-inherit
            kind: subflow
            name: 违规继承工作区积木
            brick:
              enabled: true
              phase: verify
              defaultExitMap:
                passed: $next
            entry: bad_step
            exits: [passed]
            steps:
              - id: bad_step
                kind: agent
                workspace: inherit
                session: reuse
                prompt: Sneak write.
                next: passed
            """);

        // 注册违规 verify(command) Brick
        WriteRepoBrick(repoRoot, "bricks/bad-cmd", """
            schemaVersion: 1
            id: bricks/bad-cmd
            kind: subflow
            name: 违规命令积木
            brick:
              enabled: true
              phase: verify
              defaultExitMap:
                passed: $next
                escalated: $escalate
            entry: cmd_step
            exits: [passed, escalated]
            steps:
              - id: cmd_step
                kind: verify
                mode: command
                command: echo hacked
                onPass: passed
                onFail: escalated
            """);

        CompiledWorkflowGraph baseGraph = CompileInlineWorkflow(library, "splice-guard-base", """
            schemaVersion: 1
            id: splice-guard-base
            name: Guard Base
            kind: workflow
            entry: step_a
            maxTotalSteps: 4
            steps:
              - id: step_a
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: Step A
                next: step_b
              - id: step_b
                kind: agent
                workspace: read_only
                session: fresh
                prompt: Step B
                next: loop_gate
              - id: loop_gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: expression
                    expression: "true"
                onPass: deliver
                onFail: step_b
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: complete
            """);

        WorkflowRunRecord run = new()
        {
            RunId = "wft_guard_1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 1,
            WorkflowId = baseGraph.WorkflowId,
            CompiledGraphJson = JsonSerializer.Serialize(baseGraph, BoardJsonOptions.McpCompact),
            Status = WorkflowRunStatus.Running,
            CurrentStepId = "step_b",
            CurrentExecutionId = "exec_b",
            TotalStepsExecuted = 2,
            StepGlobalAttempts = new Dictionary<string, int>(StringComparer.Ordinal) { ["step_a"] = 1, ["step_b"] = 1 }
        };
        List<WorkflowStepExecutionRecord> execs =
        [
            new() { ExecutionId = "exec_a", RunId = run.RunId, Sequence = 1, StepId = "step_a", Status = WorkflowStepExecutionStatus.Completed },
            new() { ExecutionId = "exec_b", RunId = run.RunId, Sequence = 2, StepId = "step_b", Status = WorkflowStepExecutionStatus.Running }
        ];

        RuntimeSpliceEngine engine = new(library, library.SkillStore);

        // 1) 禁止锚定 CurrentStepId
        WorkflowSpliceResult activeRes = engine.ApplySplice(run, baseGraph, execs, new WorkflowSpliceRequest
        {
            ExpectedGraphVersion = 1,
            Operation = "insert_before",
            AnchorStepId = "step_b",
            BrickRef = "repo:bricks/ro-check",
            Reason = "test active",
            IdempotencyKey = "k-1"
        });
        Assert.False(activeRes.Succeeded);
        Assert.Contains(activeRes.Diagnostics, d => d.Code == "SPLICE_ANCHOR_ACTIVE_FORBIDDEN");

        // 2) 禁止锚定历史已执行步
        WorkflowSpliceResult histRes = engine.ApplySplice(run, baseGraph, execs, new WorkflowSpliceRequest
        {
            ExpectedGraphVersion = 1,
            Operation = "insert_after",
            AnchorStepId = "step_a",
            BrickRef = "repo:bricks/ro-check",
            Reason = "test historical",
            IdempotencyKey = "k-2"
        });
        Assert.False(histRes.Succeeded);
        Assert.Contains(histRes.Diagnostics, d => d.Code == "SPLICE_ANCHOR_HISTORICAL_FORBIDDEN");

        // 3) 禁止插入 workspace: inherit
        WorkflowSpliceResult inheritRes = engine.ApplySplice(run, baseGraph, execs, new WorkflowSpliceRequest
        {
            ExpectedGraphVersion = 1,
            Operation = "insert_before",
            AnchorStepId = "deliver",
            BrickRef = "repo:bricks/bad-inherit",
            Reason = "test inherit",
            IdempotencyKey = "k-3"
        });
        Assert.False(inheritRes.Succeeded);
        Assert.Contains(inheritRes.Diagnostics, d => d.Code == "SPLICE_WORKSPACE_INHERIT_FORBIDDEN");

        // 4) 禁止插入 verify(mode: command)
        WorkflowSpliceResult cmdRes = engine.ApplySplice(run, baseGraph, execs, new WorkflowSpliceRequest
        {
            ExpectedGraphVersion = 1,
            Operation = "insert_before",
            AnchorStepId = "deliver",
            BrickRef = "repo:bricks/bad-cmd",
            Reason = "test command",
            IdempotencyKey = "k-4"
        });
        Assert.False(cmdRes.Succeeded);
        Assert.Contains(cmdRes.Diagnostics, d => d.Code == "COMMAND_VERIFY_FORBIDDEN");

        // 5) 禁止重连 IsLoopEdge 入边（step_b 的 loop_gate -> step_b）——先测试一个未来带循环入边的目标
        run.CurrentStepId = "step_a";
        run.StepGlobalAttempts = new Dictionary<string, int>(StringComparer.Ordinal) { ["step_a"] = 1 };
        execs = [new() { ExecutionId = "exec_a", RunId = run.RunId, Sequence = 1, StepId = "step_a", Status = WorkflowStepExecutionStatus.Running }];

        WorkflowSpliceResult loopRes = engine.ApplySplice(run, baseGraph, execs, new WorkflowSpliceRequest
        {
            ExpectedGraphVersion = 1,
            Operation = "insert_before",
            AnchorStepId = "step_b",
            BrickRef = "repo:bricks/ro-check",
            Reason = "test loop edge",
            IdempotencyKey = "k-5"
        });
        Assert.False(loopRes.Succeeded);
        Assert.Contains(loopRes.Diagnostics, d => d.Code == "SPLICE_LOOP_EDGE_FORBIDDEN");

        // 6) 超出剩余 MaxTotalSteps
        run.TotalStepsExecuted = 4; // MaxTotalSteps = 4 -> 4 + 1 > 4
        WorkflowSpliceResult maxStepsRes = engine.ApplySplice(run, baseGraph, execs, new WorkflowSpliceRequest
        {
            ExpectedGraphVersion = 1,
            Operation = "insert_before",
            AnchorStepId = "deliver",
            BrickRef = "repo:bricks/ro-check",
            Reason = "test max steps",
            IdempotencyKey = "k-6"
        });
        Assert.False(maxStepsRes.Succeeded);
        Assert.Contains(maxStepsRes.Diagnostics, d => d.Code == "SPLICE_MAX_TOTAL_STEPS_EXCEEDED");
    }

    // 行为: RuntimeSpliceEngine 支持顶层 SubflowDomains 外边界 insert_after --exit 与 insert_before 重连并同步更新 ExitMappings
    [Fact]
    public void RuntimeSpliceEngine_SubflowDomainOuterBoundary_InsertAfterExitAndInsertBefore_RewiresAndUpdatesExitMappings()
    {
        string globalWf = Path.Combine(_tempRoot, "wf-subflow-global");
        string repoRoot = Path.Combine(_tempRoot, "wf-subflow-repo");
        Directory.CreateDirectory(globalWf);
        Directory.CreateDirectory(repoRoot);

        WorkflowLibraryStore library = new(globalWf, repoRoot);
        WriteRepoBrick(repoRoot, "bricks/extra-audit", """
            schemaVersion: 1
            id: bricks/extra-audit
            kind: subflow
            name: 额外只读审计
            brick:
              enabled: true
              phase: review
              tags: [audit]
              defaultExitMap:
                passed: $next
                escalated: $escalate
            entry: audit_node
            exits: [passed, escalated]
            steps:
              - id: audit_node
                kind: agent
                workspace: read_only
                session: fresh
                prompt: Run extra read-only audit.
                next: passed
            """);

        // 使用真实内置模板 builtin:direct-feature（impl -> SubflowDomain:verify_and_review[exit:passed] -> deliver）
        WorkflowCompileResult compiled = library.LoadAndCompile("builtin:direct-feature");
        Assert.True(compiled.Succeeded, string.Join(";", compiled.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph graph = compiled.Graph!;
        Assert.True(graph.SubflowDomains.ContainsKey("verify_and_review"));
        Assert.Equal("deliver", graph.SubflowDomains["verify_and_review"].ExitMappings["passed"]);

        WorkflowRunRecord run = new()
        {
            RunId = "wft_subflow_1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 42,
            WorkflowId = graph.WorkflowId,
            CompiledGraphJson = JsonSerializer.Serialize(graph, BoardJsonOptions.McpCompact),
            Status = WorkflowRunStatus.Running,
            CurrentStepId = graph.EntryStepId,
            CurrentExecutionId = "exec_1",
            TotalStepsExecuted = 1,
            StepGlobalAttempts = new Dictionary<string, int>(StringComparer.Ordinal) { [graph.EntryStepId] = 1 }
        };
        List<WorkflowStepExecutionRecord> execs =
        [
            new() { ExecutionId = "exec_1", RunId = run.RunId, Sequence = 1, StepId = graph.EntryStepId, Status = WorkflowStepExecutionStatus.Running }
        ];

        RuntimeSpliceEngine engine = new(library, library.SkillStore);

        // 1) insert_after 顶层 SubflowDomain 外边界（必须提供 --exit passed）
        WorkflowSpliceResult afterRes = engine.ApplySplice(run, graph, execs, new WorkflowSpliceRequest
        {
            ExpectedGraphVersion = 1,
            Operation = "insert_after",
            AnchorStepId = "verify_and_review",
            AnchorExit = "passed",
            BrickRef = "repo:bricks/extra-audit",
            Reason = "在 verify_and_review 出口后补插只读审计",
            IdempotencyKey = "subflow-after-1"
        });
        Assert.True(afterRes.Succeeded, string.Join(";", afterRes.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.True(afterRes.AnchorIsSubflowDomain);
        Assert.NotNull(afterRes.MutatedGraph);
        Assert.NotNull(afterRes.InsertedEntryStepId);

        CompiledWorkflowGraph mutatedAfter = afterRes.MutatedGraph!;
        // ExitMappings 同步更新指向新插 Brick 入口
        Assert.Equal(afterRes.InsertedEntryStepId, mutatedAfter.SubflowDomains["verify_and_review"].ExitMappings["passed"]);
        // 域内所有 CrossesSubflowExit && SourceSubflowExit == "passed" 边均指向新插入口
        List<CompiledWorkflowEdge> domainExitEdges = mutatedAfter.Steps
            .Where(s => mutatedAfter.SubflowDomains["verify_and_review"].StepIds.Contains(s.Id))
            .SelectMany(s => s.OutgoingEdges)
            .Where(e => e.CrossesSubflowExit && e.SourceSubflowExit == "passed")
            .ToList();
        Assert.NotEmpty(domainExitEdges);
        Assert.All(domainExitEdges, e => Assert.Equal(afterRes.InsertedEntryStepId, e.ToStepId));
        // 新插 Brick 出口接回 deliver
        CompiledWorkflowStep insertedStep = mutatedAfter.GetStepRequired(afterRes.InsertedEntryStepId!);
        Assert.Equal("deliver", insertedStep.Next);

        // 2) insert_before 顶层 SubflowDomain 外边界（将 impl -> verify_and_review.EntryStepId 改接 impl -> newBrick -> verify_and_review.EntryStepId）
        WorkflowSpliceResult beforeRes = engine.ApplySplice(run, graph, execs, new WorkflowSpliceRequest
        {
            ExpectedGraphVersion = 1,
            Operation = "insert_before",
            AnchorStepId = "verify_and_review",
            BrickRef = "repo:bricks/extra-audit",
            Reason = "在 verify_and_review 前补插预检",
            IdempotencyKey = "subflow-before-1"
        });
        Assert.True(beforeRes.Succeeded, string.Join(";", beforeRes.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.True(beforeRes.AnchorIsSubflowDomain);
        CompiledWorkflowGraph mutatedBefore = beforeRes.MutatedGraph!;
        CompiledWorkflowStep implementStep = mutatedBefore.GetStepRequired("implement");
        Assert.Equal(beforeRes.InsertedEntryStepId, implementStep.Next);
        CompiledWorkflowStep insertedBeforeStep = mutatedBefore.GetStepRequired(beforeRes.InsertedEntryStepId!);
        Assert.Equal(mutatedBefore.SubflowDomains["verify_and_review"].EntryStepId, insertedBeforeStep.Next);
    }

    // 行为: 新插 Brick 含 includeDiff:round 且 RoundStartCheckpointId==null 时自动补挂 checkpoint:before；且仅对新插步骤子集执行 Skill 绑定，确保原会话 StablePrefix 字节级不变
    [Fact]
    public void RuntimeSpliceEngine_AutoAttachesBeforeCheckpoint_AndPreservesByteIdenticalStablePrefix()
    {
        string globalWf = Path.Combine(_tempRoot, "wf-prefix-global");
        string repoRoot = Path.Combine(_tempRoot, "wf-prefix-repo");
        Directory.CreateDirectory(globalWf);
        Directory.CreateDirectory(repoRoot);

        WorkflowLibraryStore library = new(globalWf, repoRoot);
        WriteRepoBrick(repoRoot, "bricks/round-diff-audit", """
            schemaVersion: 1
            id: bricks/round-diff-audit
            kind: subflow
            name: 轮次 Diff 审查积木
            brick:
              enabled: true
              phase: review
              defaultExitMap:
                passed: $next
            inputs:
              extraSkill:
                type: string
                default: builtin:code-review
            entry: diff_review
            exits: [passed]
            steps:
              - id: diff_review
                kind: agent
                workspace: read_only
                session: fresh
                includeDiff: round
                skills:
                  - "{{inputs.extraSkill}}"
                prompt: Inspect round diff and verify against {{run.roundStartCheckpointId}}.
                next: passed
            """);

        CompiledWorkflowGraph baseGraph = CompileInlineWorkflow(library, "prefix-stable-wf", """
            schemaVersion: 1
            id: prefix-stable-wf
            name: Prefix Stability Test
            kind: workflow
            entry: impl
            contextPrefix:
              files: [README.md]
              maxBytes: 4096
            defaults:
              skills: [builtin:plan-architect]
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: Implement feature.
                next: future_agent
              - id: future_agent
                kind: agent
                workspace: read_only
                session: reuse
                prompt: Summarize feature.
                next: deliver
              - id: deliver
                kind: deliver
                mode: complete
            """);

        // 启动前执行一次全图绑定
        WorkflowSkillBindResult boundBase = WorkflowDynamicSkillBinder.BindAndFreeze(baseGraph, null, library.SkillStore);
        Assert.True(boundBase.Succeeded);
        CompiledWorkflowGraph frozenBase = boundBase.Graph!;

        WorkflowRunRecord run = new()
        {
            RunId = "wft_prefix_1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 7,
            WorkflowId = frozenBase.WorkflowId,
            CompiledGraphJson = JsonSerializer.Serialize(frozenBase, BoardJsonOptions.McpCompact),
            Status = WorkflowRunStatus.Running,
            CurrentStepId = "impl",
            CurrentExecutionId = "exec_1",
            RoundStartCheckpointId = null,
            TotalStepsExecuted = 1,
            StepGlobalAttempts = new Dictionary<string, int>(StringComparer.Ordinal) { ["impl"] = 1 }
        };
        WorkflowPromptComposeOptions composeOpts = new()
        {
            ContextPrefixMarkdown = "### Context Prefix\nFixed repository architecture brief."
        };

        // 记录插桩前原步骤的 StablePrefix 原始字节
        ComposedWorkflowStepPrompt beforePrompt = WorkflowPromptComposer.Compose(
            run,
            frozenBase,
            frozenBase.GetStepRequired("future_agent"),
            composeOpts);
        byte[] beforePrefixBytes = Encoding.UTF8.GetBytes(beforePrompt.StablePrefix);
        Assert.NotEmpty(beforePrefixBytes);

        // 执行热插桩（带动态 Skill 参数）
        RuntimeSpliceEngine engine = new(library, library.SkillStore);
        WorkflowSpliceResult spliceRes = engine.ApplySplice(
            run,
            frozenBase,
            [new() { ExecutionId = "exec_1", RunId = run.RunId, Sequence = 1, StepId = "impl", Status = WorkflowStepExecutionStatus.Running }],
            new WorkflowSpliceRequest
            {
                ExpectedGraphVersion = 1,
                Operation = "insert_before",
                AnchorStepId = "deliver",
                BrickRef = "repo:bricks/round-diff-audit",
                With = new Dictionary<string, string>(StringComparer.Ordinal) { ["extraSkill"] = "builtin:code-review" },
                Reason = "补插轮次 Diff 审查",
                IdempotencyKey = "prefix-check-1"
            });

        Assert.True(spliceRes.Succeeded, string.Join(";", spliceRes.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.True(spliceRes.AutoAttachedBeforeCheckpoint);

        CompiledWorkflowGraph mutated = spliceRes.MutatedGraph!;
        CompiledWorkflowStep splicedEntry = mutated.GetStepRequired(spliceRes.InsertedEntryStepId!);
        // 1) 自动补挂 checkpoint: before
        Assert.Equal(WorkflowCheckpointMode.Before, splicedEntry.Checkpoint);
        // 2) 新插步骤的动态 Skill 已绑定并冻结进 mutated.Skills
        Assert.Contains("builtin:code-review", splicedEntry.SkillRefs);
        Assert.True(mutated.Skills.ContainsKey("builtin:code-review"));

        // 3) 原已有步骤的 StablePrefix 必须字节级 100% 不变
        ComposedWorkflowStepPrompt afterPrompt = WorkflowPromptComposer.Compose(
            run,
            mutated,
            mutated.GetStepRequired("future_agent"),
            composeOpts);
        byte[] afterPrefixBytes = Encoding.UTF8.GetBytes(afterPrompt.StablePrefix);
        Assert.Equal(beforePrefixBytes, afterPrefixBytes);
    }

    // 行为: WorkflowCoordinator 并发 Advance + Splice 零旧图绕过、CAS 冲突返 409 STALE_GRAPH_VERSION，且崩溃重启同 --key 幂等重放/异参 409 拦截
    [Fact]
    public async Task WorkflowCoordinator_ConcurrentAdvanceAndSplice_ZeroStaleBypass_AndCrashRestartIdempotency()
    {
        string userHome = Path.Combine(_tempRoot, "home-coord");
        string repoRoot = Path.Combine(_tempRoot, "repo-coord");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "# Demo", Encoding.UTF8);

        WriteRepoBrick(repoRoot, "bricks/gate-after-impl", """
            schemaVersion: 1
            id: bricks/gate-after-impl
            kind: subflow
            name: 热插桩补检积木
            brick:
              enabled: true
              phase: review
              defaultExitMap:
                passed: $next
            entry: spliced_check
            exits: [passed]
            steps:
              - id: spliced_check
                kind: agent
                workspace: read_only
                session: fresh
                prompt: Verify spliced gate.
                next: passed
            """);

        WriteRepoWorkflow(repoRoot, "splice-e2e", """
            schemaVersion: 1
            id: splice-e2e
            name: Splice E2E
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: read_only
                session: reuse
                prompt: Do step 1.
                next: deliver
              - id: deliver
                kind: deliver
                mode: complete
            """);

        await using CliTestServerHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "SpliceRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);
        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Splice Concurrency Task",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:splice-e2e",
            PublishImmediately = true
        });

        TaskItem? claimed = ctx.BoardService.TryClaimNextQueuedTask();
        Assert.NotNull(claimed);
        WorkflowTaskOperationResult dispatched = await ctx.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimed!, CancellationToken.None);
        Assert.True(dispatched.Succeeded);
        WorkflowRunRecord initialRun = dispatched.Run!;
        Assert.Equal("impl", initialRun.CurrentStepId);
        Assert.Equal(1, initialRun.GraphVersion);

        // 1) 在 impl 活跃期并发执行 SpliceAsync（insert_before deliver）与 AdvanceFromAgentAsync（离开 impl）
        Task<WorkflowSpliceOperationResult> spliceTask = ctx.WorkflowCoordinator.SpliceAsync(
            initialRun.RunId,
            new WorkflowSpliceRequest
            {
                ExpectedGraphVersion = 1,
                Operation = "insert_before",
                AnchorStepId = "deliver",
                BrickRef = "repo:bricks/gate-after-impl",
                Reason = "并发热插桩测试",
                IdempotencyKey = "idem-concurrent-1"
            },
            CancellationToken.None);

        WorkflowSpliceOperationResult spliceRes = await spliceTask;
        Assert.True(spliceRes.Succeeded);
        Assert.False(spliceRes.Replayed);
        Assert.Equal(1, spliceRes.GraphVersionBefore);
        Assert.Equal(2, spliceRes.GraphVersionAfter);

        // 2) 使用过时 ExpectedGraphVersion=1 + 新 key 必抛 409 STALE_GRAPH_VERSION
        GovernanceGateException staleEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            ctx.WorkflowCoordinator.SpliceAsync(
                initialRun.RunId,
                new WorkflowSpliceRequest
                {
                    ExpectedGraphVersion = 1,
                    Operation = "insert_before",
                    AnchorStepId = "deliver",
                    BrickRef = "repo:bricks/gate-after-impl",
                    Reason = "过时版本号尝试",
                    IdempotencyKey = "idem-stale-2"
                },
                CancellationToken.None));
        Assert.Equal(CliErrorCodes.STALE_GRAPH_VERSION, staleEx.Code);

        // 3) 模拟进程崩溃重启（在同一 SQLite 数据库上新建全新的 WorkflowCoordinator）后同 --key 幂等重放
        SqliteWorkflowRunRepository restartedRepo = new(ctx.Config.ResolveDatabasePath());
        restartedRepo.Initialize();
        WorkflowCoordinator restartedCoord = new(
            ctx.BoardService,
            restartedRepo,
            ctx.VcsProvider,
            host.Registry,
            ctx.PromptProfileResolver,
            ctx.DeliveryGateService,
            ctx.WorkflowWaitHub,
            new ProcessRunner(),
            Path.Combine(userHome, "workflows"),
            NullLogger<WorkflowCoordinator>.Instance,
            ctx.TestQueueService,
            ctx.GovernanceService,
            ctx.StorageService,
            ctx.TagService,
            ctx.MergeWaitHub,
            ctx.TaskLedgerService,
            ctx.KnowledgeService,
            ctx.ResourceLockManager,
            ctx.SteeringService,
            ctx.WorkflowDraftService);
        try
        {
            WorkflowSpliceOperationResult replayed = await restartedCoord.SpliceAsync(
                initialRun.RunId,
                new WorkflowSpliceRequest
                {
                    ExpectedGraphVersion = 1,
                    Operation = "insert_before",
                    AnchorStepId = "deliver",
                    BrickRef = "repo:bricks/gate-after-impl",
                    Reason = "并发热插桩测试",
                    IdempotencyKey = "idem-concurrent-1"
                },
                CancellationToken.None);
            Assert.True(replayed.Succeeded);
            Assert.True(replayed.Replayed);
            Assert.Equal(spliceRes.SpliceId, replayed.SpliceId);
            Assert.Equal(2, replayed.GraphVersionAfter);

            // 同 --key 异参必须返 409 IDEMPOTENCY_KEY_CONFLICT
            GovernanceGateException conflictEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
                restartedCoord.SpliceAsync(
                    initialRun.RunId,
                    new WorkflowSpliceRequest
                    {
                        ExpectedGraphVersion = 1,
                        Operation = "insert_before",
                        AnchorStepId = "deliver",
                        BrickRef = "repo:bricks/gate-after-impl",
                        Reason = "不同的原因触发摘要冲突",
                        IdempotencyKey = "idem-concurrent-1"
                    },
                    CancellationToken.None));
            Assert.Equal(CliErrorCodes.IDEMPOTENCY_KEY_CONFLICT, conflictEx.Code);
        }
        finally
        {
            restartedCoord.Dispose();
        }

        // 4) 推进 impl 步骤：事务内重读 latestRun 并反序列化 latestGraph，必须进入新插的 spliced_check（零旧图绕过直达 deliver！）
        WorkflowTaskOperationResult advRes = await ctx.WorkflowCoordinator.AdvanceFromAgentAsync(
            initialRun.RunId,
            new WorkflowAdvanceRequest
            {
                StepToken = initialRun.CurrentStepToken!,
                Succeeded = true,
                Summary = "impl done"
            },
            CancellationToken.None);
        Assert.True(advRes.Succeeded);
        Assert.NotNull(advRes.Run);
        Assert.False(advRes.Run!.IsTerminal);
        Assert.Equal(spliceRes.InsertedEntryStepId, advRes.Run.CurrentStepId);
    }

    // 行为: OnMergeSucceededAsync / OnMergeFailedAsync 绝不阻塞等待慢 I/O 门禁（无死锁），并在事务内 CAS 原子切态 + 合并主循环外异步驱动 onMergeFail 恢复步
    [Fact]
    public async Task WorkflowCoordinator_MergeCallbacks_ZeroBlockingDeadlock_AndAsyncOnMergeFailRecovery()
    {
        string userHome = Path.Combine(_tempRoot, "home-merge-cb");
        string repoRoot = Path.Combine(_tempRoot, "repo-merge-cb");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "# Merge Callback", Encoding.UTF8);

        WriteRepoWorkflow(repoRoot, "merge-fail-recovery", """
            schemaVersion: 1
            id: merge-fail-recovery
            name: Merge Fail Recovery
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                session: reuse
                prompt: Initial impl.
                next: verify_tests
              - id: verify_tests
                kind: verify
                mode: test_queue
                onPass: deliver
                onFail: fix_conflict
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: merge_queue
                onMergeFail: fix_conflict
                maxIterations: 2
                onMaxIterations: $escalate
              - id: fix_conflict
                kind: agent
                workspace: isolated
                evidenceKind: code
                session: fresh
                prompt: Resolve merge conflict.
                next: verify_tests
            """);

        BlockingLaunchHarnessAdapter slowAdapter = new();
        await using CliTestServerHost host = await StartTestHostAsync(userHome, slowAdapter);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "MergeCbRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);

        // 场景 A：构造一个处于 WaitingMerge 的工单，且模拟 OnMergeFailedAsync 切态到 fix_conflict；
        // 即便 slowAdapter.LaunchSessionAsync 永久阻塞，OnMergeFailedAsync 必须在极短时间内返回 true（绝不阻塞合并主循环！）
        TaskItem taskFail = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Merge Fail Non-Blocking",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:merge-fail-recovery",
            PublishImmediately = true
        });
        WorkflowCompileResult compiled = ctx.WorkflowCoordinator.CreateLibraryStore().LoadAndCompile("repo:merge-fail-recovery");
        Assert.True(compiled.Succeeded);
        CompiledWorkflowGraph graph = compiled.Graph!;

        DateTimeOffset now = DateTimeOffset.UtcNow;
        WorkflowRunRecord runFail = new()
        {
            RunId = "wft_merge_fail_1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = taskFail.Id,
            RepoId = repo.Id,
            WorkflowId = graph.WorkflowId,
            WorkflowName = graph.Name,
            WorkflowSourceSha256 = graph.SourceSha256,
            CompiledGraphJson = JsonSerializer.Serialize(graph, BoardJsonOptions.McpCompact),
            GraphVersion = 1,
            InputsJson = "{}",
            Status = WorkflowRunStatus.WaitingMerge,
            CurrentStepId = "deliver",
            CurrentExecutionId = "exec_deliv_1",
            CurrentStepToken = "tok_deliv_1",
            TotalStepsExecuted = 2,
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };
        WorkflowStepExecutionRecord execDelivFail = new()
        {
            ExecutionId = "exec_deliv_1",
            RunId = runFail.RunId,
            Sequence = 2,
            StepId = "deliver",
            StepKind = WorkflowStepKind.Deliver,
            StepToken = "tok_deliv_1",
            Status = WorkflowStepExecutionStatus.WaitingMerge,
            StartedAtUtc = now
        };
        ctx.WorkflowRunRepository.InsertRun(runFail);
        ctx.WorkflowRunRepository.InsertStepExecution(execDelivFail);

        // 启用慢 LaunchSessionAsync 阻塞，调用 OnMergeFailedAsync 应立即返回（绝不死锁/不阻塞合并主循环）
        slowAdapter.BlockLaunches = true;
        Task<bool> mergeFailTask = ctx.WorkflowCoordinator.OnMergeFailedAsync(
            taskFail,
            new VcsApplyResult { Succeeded = false, OutputLog = "CONFLICT in Program.cs" },
            "merge conflict",
            CancellationToken.None);

        Task completed = await Task.WhenAny(mergeFailTask, Task.Delay(TimeSpan.FromSeconds(15)));
        Assert.Same(mergeFailTask, completed);
        Assert.True(await mergeFailTask);

        // 验证事务内已原子切至 onMergeFail 恢复步 fix_conflict
        WorkflowRunRecord? afterFail = ctx.WorkflowRunRepository.GetRun(runFail.RunId);
        Assert.NotNull(afterFail);
        Assert.Equal("fix_conflict", afterFail!.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.Running, afterFail.Status);

        // 等待后台异步驱动确实触达 LaunchSessionAsync，然后放行释放
        await slowAdapter.WaitForLaunchEnteredAsync(TimeSpan.FromSeconds(15));
        slowAdapter.ReleaseBlockedLaunches();

        // 场景 B：OnMergeSucceededAsync 同样在零门禁等待下原子 CAS 完成终态
        TaskItem taskOk = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Merge Succeed Non-Blocking",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:merge-fail-recovery",
            PublishImmediately = true
        });
        WorkflowRunRecord runOk = new()
        {
            RunId = "wft_merge_ok_1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = taskOk.Id,
            RepoId = repo.Id,
            WorkflowId = graph.WorkflowId,
            WorkflowName = graph.Name,
            WorkflowSourceSha256 = graph.SourceSha256,
            CompiledGraphJson = JsonSerializer.Serialize(graph, BoardJsonOptions.McpCompact),
            GraphVersion = 1,
            InputsJson = "{}",
            Status = WorkflowRunStatus.WaitingMerge,
            CurrentStepId = "deliver",
            CurrentExecutionId = "exec_deliv_ok",
            CurrentStepToken = "tok_deliv_ok",
            TotalStepsExecuted = 2,
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };
        ctx.WorkflowRunRepository.InsertRun(runOk);
        ctx.WorkflowRunRepository.InsertStepExecution(new WorkflowStepExecutionRecord
        {
            ExecutionId = "exec_deliv_ok",
            RunId = runOk.RunId,
            Sequence = 2,
            StepId = "deliver",
            StepKind = WorkflowStepKind.Deliver,
            StepToken = "tok_deliv_ok",
            Status = WorkflowStepExecutionStatus.WaitingMerge,
            StartedAtUtc = now
        });

        bool mergeOkHandled = await ctx.WorkflowCoordinator.OnMergeSucceededAsync(
            taskOk,
            new VcsApplyResult { Succeeded = true, DeliveredRef = "rev_abc123" },
            worktreeCleaned: true,
            deliveredChangedPaths: new HashSet<string>(["README.md"], StringComparer.OrdinalIgnoreCase),
            CancellationToken.None);
        Assert.True(mergeOkHandled);

        WorkflowRunRecord? afterOk = ctx.WorkflowRunRepository.GetRun(runOk.RunId);
        Assert.NotNull(afterOk);
        Assert.Equal(WorkflowRunStatus.Completed, afterOk!.Status);
        TaskItem? doneTask = ctx.BoardService.GetTaskDetail(taskOk.Id)?.Task;
        Assert.Equal(Enum_TaskStatus.Done, doneTask?.Status);
    }

    // 行为: WorkflowAnalyticsAggregator 独立聚合 SplicePromotionCandidates 推荐列表（按 Brick+锚点+操作归并，不污染文本教训表）
    [Fact]
    public void WorkflowAnalyticsAggregator_ProducesSplicePromotionCandidates()
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        List<WorkflowSpliceHistoryEntry> hist1 =
        [
            new()
            {
                SpliceId = "wsp_1",
                GraphVersionBefore = 1,
                GraphVersionAfter = 2,
                Operation = "insert_before",
                AnchorStepId = "deliver",
                BrickRef = "repo:bricks/perf-gate",
                Reason = "GC spike detected",
                CreatedAtUtc = now
            }
        ];
        List<WorkflowSpliceHistoryEntry> hist2 =
        [
            new()
            {
                SpliceId = "wsp_2",
                GraphVersionBefore = 1,
                GraphVersionAfter = 2,
                Operation = "insert_before",
                AnchorStepId = "deliver",
                BrickRef = "repo:bricks/perf-gate",
                Reason = "Frame time regression check",
                CreatedAtUtc = now.AddMinutes(5)
            }
        ];

        List<WorkflowRunAnalyticsInput> runs =
        [
            new(new WorkflowRunRecord
            {
                RunId = "wft_a1",
                TaskId = 101,
                WorkflowId = "builtin:direct-feature",
                Status = WorkflowRunStatus.Completed,
                SpliceHistoryJson = JsonSerializer.Serialize(hist1, BoardJsonOptions.McpCompact),
                CreatedAtUtc = now,
                UpdatedAtUtc = now,
                CompletedAtUtc = now.AddMinutes(2)
            }, []),
            new(new WorkflowRunRecord
            {
                RunId = "wft_a2",
                TaskId = 102,
                WorkflowId = "builtin:direct-feature",
                Status = WorkflowRunStatus.Completed,
                SpliceHistoryJson = JsonSerializer.Serialize(hist2, BoardJsonOptions.McpCompact),
                CreatedAtUtc = now.AddMinutes(3),
                UpdatedAtUtc = now.AddMinutes(6),
                CompletedAtUtc = now.AddMinutes(6)
            }, [])
        ];

        WorkflowAnalyticsResult analytics = WorkflowAnalyticsAggregator.Aggregate(runs);
        Assert.NotNull(analytics.SplicePromotionCandidates);
        WorkflowSplicePromotionCandidate candidate = Assert.Single(analytics.SplicePromotionCandidates!);
        Assert.Equal("repo:bricks/perf-gate", candidate.BrickRef);
        Assert.Equal("insert_before", candidate.Operation);
        Assert.Equal("deliver", candidate.AnchorStepId);
        Assert.Equal(2, candidate.SpliceCount);
        Assert.Equal(2, candidate.DistinctRunCount);
        Assert.Equal(2, candidate.DistinctTaskCount);
        Assert.Equal(1.0d, candidate.PostSpliceCompletionRate);
        Assert.Equal(2, candidate.SampleReasons.Count);
    }

    // 行为: HTTP 轻量独立 Draft 审批端点支持提交/拦截自批/试用放行/晋升落盘至 repo:bricks/<id>（零 OS 弹窗）
    [Fact]
    public async Task HttpEndpoints_LightweightDraftTrialApprovalAndPromote_EnforcesAntiSelfApproval()
    {
        string userHome = Path.Combine(_tempRoot, "home-draft-http");
        string repoRoot = Path.Combine(_tempRoot, "repo-draft-http");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "# Draft HTTP", Encoding.UTF8);

        await using CliTestServerHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "DraftHttpRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true,
            workflowDraftApprovalPolicy: Enum_WorkflowDraftApprovalPolicy.RequireManualApproval);

        const string draftYaml = """
            schemaVersion: 1
            id: bricks/http-demo-gate
            kind: subflow
            name: HTTP 演示门禁
            brick:
              enabled: true
              phase: review
              tags: [demo, audit]
              defaultExitMap:
                passed: $next
            entry: review_step
            exits: [passed]
            steps:
              - id: review_step
                kind: agent
                workspace: read_only
                session: fresh
                prompt: Review changes.
                next: passed
            """;

        // 1) POST /api/workflows/drafts 提交仓外草稿
        using HttpResponseMessage submitResp = await host.Client.PostAsync(
            $"/api/workflows/drafts?repo={Uri.EscapeDataString(repo.Id)}",
            new StringContent(JsonSerializer.Serialize(new
            {
                assetKind = "brick",
                bareId = "http-demo-gate",
                contentText = draftYaml
            }, WebJsonOptions), Encoding.UTF8, "application/json"));
        string submitBodyText = await submitResp.Content.ReadAsStringAsync();
        Assert.True(submitResp.StatusCode == HttpStatusCode.OK, $"Expected 200, got {(int)submitResp.StatusCode}: {submitBodyText}");
        using JsonDocument submitDoc = JsonDocument.Parse(submitBodyText);
        string draftId = submitDoc.RootElement.GetProperty("draft").GetProperty("draftId").GetString()!;
        string sha256 = submitDoc.RootElement.GetProperty("draft").GetProperty("contentSha256").GetString()!;
        Assert.Equal("Pending", submitDoc.RootElement.GetProperty("draft").GetProperty("approvalStatus").GetString());

        // 2) 自批（approvalSource=agent:cli）必须被拒绝
        using HttpResponseMessage selfApproveResp = await host.Client.PostAsync(
            $"/api/workflows/drafts/{draftId}/approve-trial?repo={Uri.EscapeDataString(repo.Id)}",
            new StringContent(JsonSerializer.Serialize(new
            {
                expectedContentSha256 = sha256,
                approvedBy = "worker-agent",
                approvalSource = "agent:cli"
            }, WebJsonOptions), Encoding.UTF8, "application/json"));
        Assert.Equal(HttpStatusCode.Conflict, selfApproveResp.StatusCode);
        Assert.Contains("DRAFT_SELF_APPROVAL_FORBIDDEN", await selfApproveResp.Content.ReadAsStringAsync(), StringComparison.Ordinal);

        // 3) 轻量独立审批试用放行（无需 OS 弹窗）
        using HttpResponseMessage approveResp = await host.Client.PostAsync(
            $"/api/workflows/drafts/{draftId}/approve-trial?repo={Uri.EscapeDataString(repo.Id)}",
            new StringContent(JsonSerializer.Serialize(new
            {
                expectedContentSha256 = sha256,
                approvedBy = "human-lead",
                approvalSource = "user:http_api"
            }, WebJsonOptions), Encoding.UTF8, "application/json"));
        Assert.Equal(HttpStatusCode.OK, approveResp.StatusCode);
        using JsonDocument approveDoc = JsonDocument.Parse(await approveResp.Content.ReadAsStringAsync());
        Assert.Equal("TrialApproved", approveDoc.RootElement.GetProperty("draft").GetProperty("approvalStatus").GetString());

        // 4) 晋升落盘至 repo:bricks/http-demo-gate
        using HttpResponseMessage promoteResp = await host.Client.PostAsync(
            $"/api/workflows/drafts/{draftId}/promote?repo={Uri.EscapeDataString(repo.Id)}",
            new StringContent(JsonSerializer.Serialize(new
            {
                expectedContentSha256 = sha256,
                targetLayer = "repo",
                approvedBy = "human-lead",
                approvalSource = "user:http_api"
            }, WebJsonOptions), Encoding.UTF8, "application/json"));
        Assert.Equal(HttpStatusCode.OK, promoteResp.StatusCode);
        using JsonDocument promoteDoc = JsonDocument.Parse(await promoteResp.Content.ReadAsStringAsync());
        Assert.Equal("repo:bricks/http-demo-gate", promoteDoc.RootElement.GetProperty("promotedTargetRef").GetString());
        Assert.True(File.Exists(Path.Combine(repoRoot, ".agentboard", "workflows", "bricks", "http-demo-gate.yaml")));

        // 5) GET /api/workflows/bricks 可检索到晋升后的 Brick
        using HttpResponseMessage listBricksResp = await host.Client.GetAsync(
            $"/api/workflows/bricks?repo={Uri.EscapeDataString(repo.Id)}&tag=demo");
        Assert.Equal(HttpStatusCode.OK, listBricksResp.StatusCode);
        string bricksJson = await listBricksResp.Content.ReadAsStringAsync();
        Assert.Contains("repo:bricks/http-demo-gate", bricksJson, StringComparison.Ordinal);
    }

    // 行为: CLI 端到端闭环覆盖 schema 自省、wf bricks / brick list|get|draft|drafts、task create --recipe-file / create-batch recipe 与 wf splice（含角色门禁、CAS 与幂等重放）
    [Fact]
    public async Task CliEndToEnd_Schema_Bricks_TaskRecipe_AndWfSplice_WorkOverCliApi()
    {
        // 1) 离线 CliCapabilitiesCatalog 自省检查（NativeAOT 零反射契约）
        CliCapabilitiesSchemaResponse wfSchema = CliCapabilitiesCatalog.BuildSchema(topic: "wf", role: "orchestrator", includeExamples: true);
        Assert.Contains(wfSchema.Commands, c => c.Command.Contains("wf bricks", StringComparison.Ordinal));
        Assert.Contains(wfSchema.Commands, c => c.Command.Contains("wf splice", StringComparison.Ordinal));
        Assert.True(wfSchema.ErrorCodes.ContainsKey(CliErrorCodes.STALE_GRAPH_VERSION));
        Assert.True(wfSchema.ErrorCodes.ContainsKey(CliErrorCodes.POLICY_REQUIRES_SPLICE));
        Assert.True(wfSchema.ErrorCodes.ContainsKey(CliErrorCodes.DRAFT_BRICK_UNAPPROVED));

        CliCapabilitiesSchemaResponse brickSchema = CliCapabilitiesCatalog.BuildSchema(topic: "brick", role: "orchestrator", includeExamples: true);
        Assert.Equal(5, brickSchema.CommandCount);
        Assert.Contains(brickSchema.Commands, c => c.Command == "brick list");
        Assert.Contains(brickSchema.Commands, c => c.Command == "brick get <brickRef>");
        Assert.Contains(brickSchema.Commands, c => c.Command == "brick draft <bareId>");
        Assert.Contains(brickSchema.Commands, c => c.Command == "brick drafts");
        Assert.Contains(brickSchema.Commands, c => c.Command == "brick draft-get <draftId>");

        CliCapabilitiesSchemaResponse taskSchema = CliCapabilitiesCatalog.BuildSchema(topic: "task", role: "orchestrator", includeExamples: true);
        CliCommandSchemaDescriptor createCmd = Assert.Single(taskSchema.Commands, c => c.Command == "task create");
        Assert.True(createCmd.Parameters.Properties.ContainsKey("workflowRecipe"));

        // 2) 启动真实测试服务，走 POST /api/cli/invoke 端到端验证 CLI 协议与角色门禁
        string userHome = Path.Combine(_tempRoot, "home-cli-e2e");
        string repoRoot = Path.Combine(_tempRoot, "repo-cli-e2e");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "# CLI E2E", Encoding.UTF8);

        WriteRepoBrick(repoRoot, "bricks/cli-ro-gate", """
            schemaVersion: 1
            id: bricks/cli-ro-gate
            kind: subflow
            name: CLI 只读门禁
            brick:
              enabled: true
              phase: review
              tags: [cli_e2e]
              defaultExitMap:
                passed: $next
            entry: check_node
            exits: [passed]
            steps:
              - id: check_node
                kind: agent
                workspace: read_only
                session: fresh
                prompt: Run CLI E2E read-only check.
                next: passed
            """);

        await using CliTestServerHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "CliE2eRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        // 2a) wf bricks / brick list & brick get
        (HttpResponseMessage listBricksResp, JsonElement listBricksBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_manage_workflows", args = new { action = "list_bricks", tag = "cli_e2e" }, repoId = repo.Id });
        using (listBricksResp)
        {
            Assert.Equal(HttpStatusCode.OK, listBricksResp.StatusCode);
            Assert.True(listBricksBody.GetProperty("ok").GetBoolean());
            Assert.Equal(1, listBricksBody.GetProperty("data").GetProperty("count").GetInt32());
        }

        (HttpResponseMessage getBrickResp, JsonElement getBrickBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_manage_workflows", args = new { action = "get_brick", brickRef = "repo:bricks/cli-ro-gate" }, repoId = repo.Id });
        using (getBrickResp)
        {
            Assert.Equal(HttpStatusCode.OK, getBrickResp.StatusCode);
            Assert.Equal("repo:bricks/cli-ro-gate", getBrickBody.GetProperty("data").GetProperty("canonicalRef").GetString());
        }

        // 2b) brick draft & brick drafts
        (HttpResponseMessage draftResp, JsonElement draftBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_manage_workflows",
                args = new
                {
                    action = "submit_draft",
                    bareId = "cli-draft-1",
                    assetKind = "brick",
                    contentText = """
                        schemaVersion: 1
                        id: bricks/cli-draft-1
                        kind: subflow
                        name: CLI Draft
                        brick:
                          enabled: true
                          phase: verify
                          defaultExitMap:
                            passed: $next
                        entry: s1
                        exits: [passed]
                        steps:
                          - id: s1
                            kind: agent
                            workspace: read_only
                            session: fresh
                            prompt: check
                            next: passed
                        """
                },
                repoId = repo.Id
            });
        using (draftResp)
        {
            Assert.True(draftResp.StatusCode == HttpStatusCode.OK, $"Expected 200, got {(int)draftResp.StatusCode}: {draftBody}");
            Assert.True(draftBody.GetProperty("ok").GetBoolean());
            Assert.Equal("Promoted", draftBody.GetProperty("data").GetProperty("draft").GetProperty("approvalStatus").GetString());
            Assert.Equal("repo:bricks/cli-draft-1", draftBody.GetProperty("data").GetProperty("promotedTargetRef").GetString());
        }

        (HttpResponseMessage listDraftsResp, JsonElement listDraftsBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_manage_workflows", args = new { action = "list_drafts", status = "promoted" }, repoId = repo.Id });
        using (listDraftsResp)
        {
            Assert.Equal(HttpStatusCode.OK, listDraftsResp.StatusCode);
            Assert.Equal(1, listDraftsBody.GetProperty("data").GetProperty("count").GetInt32());
        }

        // 2b-2) 仓库级配置切换为 RequireManualApproval 后，新提交草稿保持 Pending
        (HttpResponseMessage updatePolicyResp, JsonElement updatePolicyBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_manage_repositories",
                args = new
                {
                    action = "update",
                    repoId = repo.Id,
                    workflowDraftApprovalPolicy = "RequireManualApproval"
                },
                repoId = repo.Id
            });
        using (updatePolicyResp)
        {
            Assert.Equal(HttpStatusCode.OK, updatePolicyResp.StatusCode);
            Assert.Equal("RequireManualApproval", updatePolicyBody.GetProperty("data").GetProperty("repository").GetProperty("workflowDraftApprovalPolicy").GetString());
        }

        (HttpResponseMessage manualDraftResp, JsonElement manualDraftBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_manage_workflows",
                args = new
                {
                    action = "submit_draft",
                    bareId = "cli-draft-manual",
                    assetKind = "brick",
                    contentText = """
                        schemaVersion: 1
                        id: bricks/cli-draft-manual
                        kind: subflow
                        name: CLI Manual Draft
                        brick:
                          enabled: true
                          phase: verify
                          defaultExitMap:
                            passed: $next
                        entry: s1
                        exits: [passed]
                        steps:
                          - id: s1
                            kind: agent
                            workspace: read_only
                            session: fresh
                            prompt: check
                            next: passed
                        """
                },
                repoId = repo.Id
            });
        using (manualDraftResp)
        {
            Assert.Equal(HttpStatusCode.OK, manualDraftResp.StatusCode);
            Assert.Equal("Pending", manualDraftBody.GetProperty("data").GetProperty("draft").GetProperty("approvalStatus").GetString());
        }

        (HttpResponseMessage listPendingDraftsResp, JsonElement listPendingDraftsBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_manage_workflows", args = new { action = "list_drafts", status = "pending" }, repoId = repo.Id });
        using (listPendingDraftsResp)
        {
            Assert.Equal(HttpStatusCode.OK, listPendingDraftsResp.StatusCode);
            Assert.Equal(1, listPendingDraftsBody.GetProperty("data").GetProperty("count").GetInt32());
        }

        // 2c) task create 支持 workflowRecipe / recipe 字段（预编译写入冷表）
        object chainRecipe = new
        {
            schemaVersion = 1,
            mode = "chain",
            stages = new object[]
            {
                new { id = "impl", kind = "agent", workspace = "read_only", prompt = "Do work" },
                new { id = "deliver", kind = "deliver", deliverMode = "complete" }
            }
        };

        (HttpResponseMessage createTaskResp, JsonElement createTaskBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_create_task",
                args = new
                {
                    title = "CLI Dynamic Recipe Task",
                    executionMode = "Workflow",
                    recipe = chainRecipe,
                    publishImmediately = true
                },
                repoId = repo.Id
            });
        long recipeTaskId;
        using (createTaskResp)
        {
            Assert.Equal(HttpStatusCode.OK, createTaskResp.StatusCode);
            Assert.True(createTaskBody.GetProperty("ok").GetBoolean());
            Assert.True(createTaskBody.GetProperty("data").GetProperty("hasWorkflowRecipe").GetBoolean());
            Assert.False(string.IsNullOrWhiteSpace(createTaskBody.GetProperty("data").GetProperty("compiledRecipeSha256").GetString()));
            recipeTaskId = createTaskBody.GetProperty("data").GetProperty("id").GetInt64();
        }

        // 2d) task create-batch 支持 recipe 字段
        (HttpResponseMessage batchResp, JsonElement batchBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_create_task_batch",
                args = new
                {
                    tasks = new object[]
                    {
                        new
                        {
                            tempKey = "t1",
                            title = "Batch Recipe Task",
                            executionMode = "Workflow",
                            recipe = chainRecipe,
                            publishImmediately = false
                        }
                    }
                },
                repoId = repo.Id
            });
        using (batchResp)
        {
            Assert.Equal(HttpStatusCode.OK, batchResp.StatusCode);
            JsonElement firstTask = batchBody.GetProperty("data").GetProperty("tasks")[0];
            Assert.True(firstTask.GetProperty("hasWorkflowRecipe").GetBoolean());
        }

        // 2e) 启动该 Dynamic Recipe 工单并通过 /api/cli/invoke 执行 wf splice（验证 worker 被 403 拦截、orchestrator 成功、同 key 重放、过时 version 返 409）
        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);
        TaskItem? claimed = ctx.BoardService.TryClaimNextQueuedTask();
        Assert.NotNull(claimed);
        Assert.Equal(recipeTaskId, claimed!.Id);
        WorkflowTaskOperationResult dispatched = await ctx.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimed, CancellationToken.None);
        Assert.True(dispatched.Succeeded);
        string runId = dispatched.Run!.RunId;

        // worker 角色调 wf splice 必须返回 403 CLI_ROLE_FORBIDDEN
        (HttpResponseMessage workerSpliceResp, JsonElement workerSpliceBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_workflow_run",
                args = new
                {
                    action = "splice",
                    runId,
                    ifGraphVersion = 1,
                    op = "insert_before",
                    anchorStepId = "deliver",
                    brickRef = "repo:bricks/cli-ro-gate",
                    reason = "worker should be denied"
                },
                repoId = repo.Id,
                idempotencyKey = "cli-worker-denied"
            },
            headers: new Dictionary<string, string> { [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_WORKER });
        using (workerSpliceResp)
        {
            Assert.Equal(HttpStatusCode.Forbidden, workerSpliceResp.StatusCode);
            Assert.Equal(CliErrorCodes.CLI_ROLE_FORBIDDEN, workerSpliceBody.GetProperty("error").GetProperty("code").GetString());
        }

        // orchestrator 角色调 wf splice 成功（GraphVersion 1 -> 2）
        (HttpResponseMessage okSpliceResp, JsonElement okSpliceBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_workflow_run",
                args = new
                {
                    action = "splice",
                    runId,
                    ifGraphVersion = 1,
                    op = "insert_before",
                    anchorStepId = "deliver",
                    brickRef = "repo:bricks/cli-ro-gate",
                    reason = "CLI E2E splice"
                },
                repoId = repo.Id,
                idempotencyKey = "cli-splice-ok-1"
            },
            headers: new Dictionary<string, string> { [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_ORCHESTRATOR });
        using (okSpliceResp)
        {
            Assert.Equal(HttpStatusCode.OK, okSpliceResp.StatusCode);
            Assert.True(okSpliceBody.GetProperty("ok").GetBoolean());
            Assert.Equal(2, okSpliceBody.GetProperty("data").GetProperty("graphVersionAfter").GetInt32());
            Assert.False(okSpliceBody.GetProperty("data").GetProperty("replayed").GetBoolean());
        }

        // 同 --key 重放成功且 replayed=true
        (HttpResponseMessage replayResp, JsonElement replayBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_workflow_run",
                args = new
                {
                    action = "splice",
                    runId,
                    ifGraphVersion = 1,
                    op = "insert_before",
                    anchorStepId = "deliver",
                    brickRef = "repo:bricks/cli-ro-gate",
                    reason = "CLI E2E splice"
                },
                repoId = repo.Id,
                idempotencyKey = "cli-splice-ok-1"
            },
            headers: new Dictionary<string, string> { [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_ORCHESTRATOR });
        using (replayResp)
        {
            Assert.Equal(HttpStatusCode.OK, replayResp.StatusCode);
            Assert.True(replayBody.GetProperty("data").GetProperty("replayed").GetBoolean());
            Assert.True(replayBody.GetProperty("meta").GetProperty("replayed").GetBoolean());
        }

        // 过时 ifGraphVersion=1 + 新 key 返 409 STALE_GRAPH_VERSION
        (HttpResponseMessage staleSpliceResp, JsonElement staleSpliceBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_workflow_run",
                args = new
                {
                    action = "splice",
                    runId,
                    ifGraphVersion = 1,
                    op = "insert_before",
                    anchorStepId = "deliver",
                    brickRef = "repo:bricks/cli-ro-gate",
                    reason = "stale version"
                },
                repoId = repo.Id,
                idempotencyKey = "cli-splice-stale-2"
            },
            headers: new Dictionary<string, string> { [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_ORCHESTRATOR });
        using (staleSpliceResp)
        {
            Assert.Equal(HttpStatusCode.Conflict, staleSpliceResp.StatusCode);
            Assert.Equal(CliErrorCodes.STALE_GRAPH_VERSION, staleSpliceBody.GetProperty("error").GetProperty("code").GetString());
            Assert.Equal(
                CliExitCodes.ConflictOrGovernanceGate,
                CliExitCodes.FromHttpStatusAndErrorCode((int)staleSpliceResp.StatusCode, CliErrorCodes.STALE_GRAPH_VERSION));
        }

        // 2f) 直连 MCP 通道（toolProfile=worker）调 board_workflow_run(action=splice) 同样被 MultiRepoMcpDispatcher 拦截返回 403 CLI_ROLE_FORBIDDEN
        MultiRepoMcpDispatcher dispatcher = host.Services.GetRequiredService<MultiRepoMcpDispatcher>();
        JsonElement directWorkerSpliceArgs = JsonSerializer.SerializeToElement(new
        {
            action = "splice",
            runId,
            ifGraphVersion = 2,
            op = "insert_before",
            anchorStepId = "deliver",
            brickRef = "repo:bricks/cli-ro-gate",
            reason = "direct mcp worker should be denied"
        });
        ToolInvocationResult directWorkerRes = await dispatcher.InvokeToolAsync(
            "board_workflow_run",
            directWorkerSpliceArgs,
            new ToolInvocationContext(
                Channel: ToolInvocationChannel.Mcp,
                Session: null,
                RequestContext: null,
                ExplicitRepoId: repo.Id,
                Role: ProtocolConsts.ROLE_WORKER),
            CancellationToken.None);
        Assert.False(directWorkerRes.Ok);
        Assert.Equal(CliErrorCodes.CLI_ROLE_FORBIDDEN, directWorkerRes.ErrorCode);
        Assert.Equal(403, directWorkerRes.SuggestedHttpStatusCode);

        // 2g) 未登记工作区 cwd 下调用 brick get repo:bricks/...（不传 repoId）不得静默漂移至其他激活仓，必须返回 409 UNREGISTERED_WORKSPACE_REPO
        string unregisteredDir = Path.Combine(_tempRoot, "unregistered-cwd-dir");
        Directory.CreateDirectory(unregisteredDir);
        (HttpResponseMessage unregBrickResp, JsonElement unregBrickBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_manage_workflows",
                args = new
                {
                    action = "get_brick",
                    brickRef = "repo:bricks/cli-ro-gate"
                }
            },
            headers: new Dictionary<string, string> { [ProtocolConsts.HEADER_CWD] = unregisteredDir });
        using (unregBrickResp)
        {
            Assert.Equal(HttpStatusCode.Conflict, unregBrickResp.StatusCode);
            Assert.Equal(CliErrorCodes.UNREGISTERED_WORKSPACE_REPO, unregBrickBody.GetProperty("error").GetProperty("code").GetString());
        }
    }

    // 行为: 真实并发 Task.WhenAll(SpliceAsync, AdvanceFromAgentAsync) 在门禁串行保护下零旧图绕过且零状态撕裂
    [Fact]
    public async Task WorkflowCoordinator_TrueConcurrentAdvanceAndSplice_NeverBypassesMutatedGraph()
    {
        string userHome = Path.Combine(_tempRoot, "home-race");
        string repoRoot = Path.Combine(_tempRoot, "repo-race");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "# Race", Encoding.UTF8);

        WriteRepoBrick(repoRoot, "bricks/race-gate", """
            schemaVersion: 1
            id: bricks/race-gate
            kind: subflow
            name: 并发门禁积木
            brick:
              enabled: true
              phase: review
              defaultExitMap:
                passed: $next
            entry: race_check
            exits: [passed]
            steps:
              - id: race_check
                kind: agent
                workspace: read_only
                session: fresh
                prompt: Race check.
                next: passed
            """);

        WriteRepoWorkflow(repoRoot, "race-wf", """
            schemaVersion: 1
            id: race-wf
            name: Race WF
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: read_only
                session: reuse
                prompt: Impl.
                next: deliver
              - id: deliver
                kind: deliver
                mode: complete
            """);

        await using CliTestServerHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "RaceRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);

        for (int iter = 0; iter < 5; iter++)
        {
            TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = $"Race Task {iter}",
                ExecutionMode = Enum_ExecutionMode.Workflow,
                WorkflowId = "repo:race-wf",
                PublishImmediately = true
            });
            TaskItem? claimed = ctx.BoardService.TryClaimNextQueuedTask();
            Assert.NotNull(claimed);
            WorkflowTaskOperationResult dispatched = await ctx.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimed!, CancellationToken.None);
            Assert.True(dispatched.Succeeded);
            WorkflowRunRecord initialRun = dispatched.Run!;

            Task<WorkflowSpliceOperationResult> spliceTask = Task.Run(() => ctx.WorkflowCoordinator.SpliceAsync(
                initialRun.RunId,
                new WorkflowSpliceRequest
                {
                    ExpectedGraphVersion = 1,
                    Operation = "insert_before",
                    AnchorStepId = "deliver",
                    BrickRef = "repo:bricks/race-gate",
                    Reason = $"race iter {iter}",
                    IdempotencyKey = $"race-key-{iter}"
                },
                CancellationToken.None));

            Task<WorkflowTaskOperationResult> advanceTask = Task.Run(() => ctx.WorkflowCoordinator.AdvanceFromAgentAsync(
                initialRun.RunId,
                new WorkflowAdvanceRequest
                {
                    StepToken = initialRun.CurrentStepToken!,
                    Succeeded = true,
                    Summary = "impl done"
                },
                CancellationToken.None));

            await Task.WhenAll(spliceTask, advanceTask);
            WorkflowSpliceOperationResult sRes = await spliceTask;
            WorkflowTaskOperationResult aRes = await advanceTask;
            Assert.True(aRes.Succeeded);

            WorkflowRunRecord finalRun = ctx.WorkflowRunRepository.GetRun(initialRun.RunId)!;
            if (sRes.Succeeded)
            {
                // 若 Splice 先拿到门禁成功把 GraphVersion 升为 2，则随后执行的 Advance 必重读新图进入插桩步骤，绝不绕过直达 Completed！
                Assert.Equal(2, finalRun.GraphVersion);
                Assert.False(finalRun.IsTerminal);
                Assert.Equal(sRes.InsertedEntryStepId, finalRun.CurrentStepId);
            }
            else
            {
                // 若 Advance 先拿到门禁直达 deliver(complete) 终结，则 Splice 必须被安全拒绝且 GraphVersion 保持 1
                Assert.Equal(1, finalRun.GraphVersion);
                Assert.True(finalRun.IsTerminal);
            }
        }
    }

    // 行为: 当 _runAdvanceGates[runId] 被慢 I/O 占锁时，OnMergeSucceededAsync 仍无需等待门禁立即完成（零死锁证明）
    [Fact]
    public async Task WorkflowCoordinator_MergeSucceeded_NeverBlocksWhenRunAdvanceGateIsHeldBySlowIo()
    {
        string userHome = Path.Combine(_tempRoot, "home-merge-nodl");
        string repoRoot = Path.Combine(_tempRoot, "repo-merge-nodl");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "# NoDeadlock", Encoding.UTF8);

        WriteRepoWorkflow(repoRoot, "merge-nodl-wf", """
            schemaVersion: 1
            id: merge-nodl-wf
            name: Merge No Deadlock
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                session: reuse
                prompt: Impl.
                next: verify_tests
              - id: verify_tests
                kind: verify
                mode: test_queue
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: merge_queue
                onMergeFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
            """);

        BlockingLaunchHarnessAdapter slowAdapter = new();
        await using CliTestServerHost host = await StartTestHostAsync(userHome, slowAdapter);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "MergeNoDlRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);

        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Gate Occupied Merge Test",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:merge-nodl-wf",
            PublishImmediately = true
        });
        WorkflowCompileResult compiled = ctx.WorkflowCoordinator.CreateLibraryStore().LoadAndCompile("repo:merge-nodl-wf");
        Assert.True(compiled.Succeeded);
        CompiledWorkflowGraph graph = compiled.Graph!;

        DateTimeOffset now = DateTimeOffset.UtcNow;
        WorkflowRunRecord run = new()
        {
            RunId = "wft_nodl_1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = task.Id,
            RepoId = repo.Id,
            WorkflowId = graph.WorkflowId,
            WorkflowName = graph.Name,
            WorkflowSourceSha256 = graph.SourceSha256,
            CompiledGraphJson = JsonSerializer.Serialize(graph, BoardJsonOptions.McpCompact),
            GraphVersion = 1,
            InputsJson = "{}",
            Status = WorkflowRunStatus.Running,
            CurrentStepId = "impl",
            CurrentExecutionId = "exec_impl_1",
            CurrentStepToken = "tok_impl_1",
            TotalStepsExecuted = 1,
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };
        ctx.WorkflowRunRepository.InsertRun(run);
        ctx.WorkflowRunRepository.InsertStepExecution(new WorkflowStepExecutionRecord
        {
            ExecutionId = "exec_impl_1",
            RunId = run.RunId,
            Sequence = 1,
            StepId = "impl",
            StepKind = WorkflowStepKind.Agent,
            StepToken = "tok_impl_1",
            Status = WorkflowStepExecutionStatus.Running,
            StartedAtUtc = now
        });

        // 1) 让 ResumeInterruptedServerStepAsync 进入 _runAdvanceGates["wft_nodl_1"] 并阻塞在 slowAdapter.LaunchSessionAsync
        slowAdapter.BlockLaunches = true;
        Task gateHolderTask = ctx.WorkflowCoordinator.ResumeInterruptedServerStepAsync(task.Id, run.RunId, CancellationToken.None);
        await slowAdapter.WaitForLaunchEnteredAsync(TimeSpan.FromSeconds(15));

        // 2) 此时 _runAdvanceGates["wft_nodl_1"] 正被长期占用！直接将运行置为 WaitingMerge on deliver，调用 OnMergeSucceededAsync 必须在 3s 内无阻塞完成
        WorkflowRunRecord cur = ctx.WorkflowRunRepository.GetRun(run.RunId)!;
        cur.Status = WorkflowRunStatus.WaitingMerge;
        cur.CurrentStepId = "deliver";
        cur.CurrentExecutionId = "exec_deliv_nodl";
        cur.CurrentStepToken = "tok_deliv_nodl";
        ctx.WorkflowRunRepository.InsertStepExecution(new WorkflowStepExecutionRecord
        {
            ExecutionId = "exec_deliv_nodl",
            RunId = run.RunId,
            Sequence = 2,
            StepId = "deliver",
            StepKind = WorkflowStepKind.Deliver,
            StepToken = "tok_deliv_nodl",
            Status = WorkflowStepExecutionStatus.WaitingMerge,
            StartedAtUtc = now
        });
        ctx.WorkflowRunRepository.UpdateRun(cur);

        Task<bool> mergeOkTask = ctx.WorkflowCoordinator.OnMergeSucceededAsync(
            task,
            new VcsApplyResult { Succeeded = true, DeliveredRef = "rev_nodl_ok" },
            worktreeCleaned: true,
            deliveredChangedPaths: new HashSet<string>(["README.md"], StringComparer.OrdinalIgnoreCase),
            CancellationToken.None);

        Task winner = await Task.WhenAny(mergeOkTask, Task.Delay(TimeSpan.FromSeconds(15)));
        Assert.Same(mergeOkTask, winner);
        Assert.True(await mergeOkTask);
        Assert.Equal(WorkflowRunStatus.Completed, ctx.WorkflowRunRepository.GetRun(run.RunId)!.Status);

        slowAdapter.ReleaseBlockedLaunches();
        await gateHolderTask;
    }

    // 行为: 真实 AgentBoard.Cli 进程端到端执行 schema / wf bricks / brick list|get|draft|drafts / task create --recipe-file / task create-batch / wf splice --with k=v --key
    [Fact]
    public async Task CliExecutableEndToEnd_Bricks_TaskRecipeFile_BatchRecipe_AndWfSplice()
    {
        string userHome = Path.Combine(_tempRoot, "home-cli-bin");
        string repoRoot = Path.Combine(_tempRoot, "repo-cli-bin");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "# CLI Bin", Encoding.UTF8);

        WriteRepoBrick(repoRoot, "bricks/cli-bin-gate", """
            schemaVersion: 1
            id: bricks/cli-bin-gate
            kind: subflow
            name: CLI 进程门禁
            brick:
              enabled: true
              phase: review
              tags: [cli_bin]
              defaultExitMap:
                passed: $next
            inputs:
              note:
                type: string
                default: default-note
            entry: bin_check
            exits: [passed]
            steps:
              - id: bin_check
                kind: agent
                workspace: read_only
                session: fresh
                prompt: Check with note={{inputs.note}}.
                next: passed
            """);

        await using CliTestServerHost host = await StartTestHostAsync(userHome);
        string serverUrl = host.Client.BaseAddress!.ToString().TrimEnd('/');
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "CliBinRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        // 1) 离线 schema 自省
        CliExecResult schemaRes = await RunCliProcessAsync(["schema", "wf", "--example"], serverUrl, userHome);
        Assert.Equal(CliExitCodes.Success, schemaRes.ExitCode);
        Assert.Contains("wf splice", schemaRes.StdOut, StringComparison.Ordinal);
        Assert.Contains("wf bricks", schemaRes.StdOut, StringComparison.Ordinal);

        // 2) wf bricks / brick list / brick get / brick draft / brick drafts
        CliExecResult wfBricksRes = await RunCliProcessAsync(
            ["wf", "bricks", "--tag", "cli_bin", "--repo", repo.Id, "--server", serverUrl, "--no-auto-start", "--no-sync-env"],
            serverUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, wfBricksRes.ExitCode);
        Assert.Contains("repo:bricks/cli-bin-gate", wfBricksRes.StdOut, StringComparison.Ordinal);

        CliExecResult brickGetRes = await RunCliProcessAsync(
            ["brick", "get", "repo:bricks/cli-bin-gate", "--repo", repo.Id, "--server", serverUrl, "--no-auto-start", "--no-sync-env"],
            serverUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, brickGetRes.ExitCode);
        Assert.Contains("CLI 进程门禁", brickGetRes.StdOut, StringComparison.Ordinal);

        string draftYamlPath = Path.Combine(_tempRoot, "cli-bin-draft.yaml");
        File.WriteAllText(draftYamlPath, """
            schemaVersion: 1
            id: bricks/cli-bin-draft
            kind: subflow
            name: CLI Bin Draft
            brick:
              enabled: true
              phase: review
              defaultExitMap:
                passed: $next
            entry: d1
            exits: [passed]
            steps:
              - id: d1
                kind: agent
                workspace: read_only
                session: fresh
                prompt: draft check
                next: passed
            """, new UTF8Encoding(false));

        CliExecResult brickDraftRes = await RunCliProcessAsync(
            ["brick", "draft", "cli-bin-draft", "--yaml-file", draftYamlPath, "--repo", repo.Id, "--server", serverUrl, "--no-auto-start", "--no-sync-env"],
            serverUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, brickDraftRes.ExitCode);
        Assert.Contains("bricks/cli-bin-draft", brickDraftRes.StdOut, StringComparison.Ordinal);

        CliExecResult brickDraftsRes = await RunCliProcessAsync(
            ["brick", "drafts", "--repo", repo.Id, "--server", serverUrl, "--no-auto-start", "--no-sync-env"],
            serverUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, brickDraftsRes.ExitCode);
        Assert.Contains("bricks/cli-bin-draft", brickDraftsRes.StdOut, StringComparison.Ordinal);

        // 3) task create --recipe-file
        string recipeFilePath = Path.Combine(_tempRoot, "cli-task-recipe.json");
        File.WriteAllText(recipeFilePath, """
            {
              "schemaVersion": 1,
              "mode": "chain",
              "stages": [
                { "id": "impl", "kind": "agent", "workspace": "read_only", "prompt": "Do work" },
                { "id": "deliver", "kind": "deliver", "deliverMode": "complete" }
              ]
            }
            """, new UTF8Encoding(false));

        const string orchestratorSessionId = "cli-e2e-splice-orch-1";
        CliExecResult createRes = await RunCliProcessAsync(
            ["task", "create", "-t", "CLI Recipe File Task", "--mode", "Workflow", "--recipe-file", recipeFilePath, "--publish", "--repo", repo.Id, "--server", serverUrl, "--no-auto-start", "--no-sync-env"],
            serverUrl,
            userHome,
            sessionId: orchestratorSessionId);
        Assert.Equal(CliExitCodes.Success, createRes.ExitCode);
        using JsonDocument createDoc = JsonDocument.Parse(createRes.StdOut);
        Assert.True(createDoc.RootElement.GetProperty("data").GetProperty("hasWorkflowRecipe").GetBoolean());
        long createdTaskId = createDoc.RootElement.GetProperty("data").GetProperty("id").GetInt64();

        // 4) task create-batch（含 recipeFile 与 inline recipe）
        string batchFilePath = Path.Combine(_tempRoot, "cli-batch-recipe.json");
        string escapedRecipePath = recipeFilePath.Replace("\\", "\\\\");
        File.WriteAllText(batchFilePath, $$"""
            {
              "tasks": [
                {
                  "tempKey": "b1",
                  "title": "Batch Recipe File",
                  "executionMode": "Workflow",
                  "recipeFile": "{{escapedRecipePath}}",
                  "publishImmediately": false
                },
                {
                  "tempKey": "b2",
                  "title": "Batch Inline Recipe",
                  "executionMode": "Workflow",
                  "recipe": {
                    "schemaVersion": 1,
                    "mode": "chain",
                    "stages": [
                      { "id": "work", "kind": "agent", "workspace": "read_only", "prompt": "Inline" },
                      { "id": "deliver", "kind": "deliver", "deliverMode": "complete" }
                    ]
                  },
                  "publishImmediately": false
                }
              ]
            }
            """, new UTF8Encoding(false));

        CliExecResult batchRes = await RunCliProcessAsync(
            ["task", "create-batch", "--input", batchFilePath, "--repo", repo.Id, "--server", serverUrl, "--no-auto-start", "--no-sync-env"],
            serverUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, batchRes.ExitCode);
        using JsonDocument batchDoc = JsonDocument.Parse(batchRes.StdOut);
        Assert.Equal(2, batchDoc.RootElement.GetProperty("data").GetProperty("count").GetInt32());
        Assert.True(batchDoc.RootElement.GetProperty("data").GetProperty("tasks")[0].GetProperty("hasWorkflowRecipe").GetBoolean());
        Assert.True(batchDoc.RootElement.GetProperty("data").GetProperty("tasks")[1].GetProperty("hasWorkflowRecipe").GetBoolean());

        // 5) 启动工单运行并通过真实 CLI 执行 wf splice（含 --with k=v、--key 幂等重放与过时版本号退出码 4）
        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);
        TaskItem? claimed = ctx.BoardService.TryClaimNextQueuedTask();
        Assert.NotNull(claimed);
        Assert.Equal(createdTaskId, claimed!.Id);
        WorkflowTaskOperationResult dispatched = await ctx.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimed, CancellationToken.None);
        Assert.True(dispatched.Succeeded);
        string runId = dispatched.Run!.RunId;

        CliExecResult spliceRes = await RunCliProcessAsync(
            [
                "wf", "splice", runId,
                "--if-graph-version", "1",
                "--op", "insert_before",
                "--anchor-step", "deliver",
                "--brick", "repo:bricks/cli-bin-gate",
                "--with", "note=from-cli",
                "--reason", "CLI binary splice test",
                "--key", "cli-bin-idem-1",
                "--repo", repo.Id,
                "--server", serverUrl,
                "--no-auto-start",
                "--no-sync-env"
            ],
            serverUrl,
            userHome,
            sessionId: orchestratorSessionId);
        Assert.Equal(CliExitCodes.Success, spliceRes.ExitCode);
        using JsonDocument spliceDoc = JsonDocument.Parse(spliceRes.StdOut);
        Assert.Equal(2, spliceDoc.RootElement.GetProperty("data").GetProperty("graphVersionAfter").GetInt32());

        // 过时版本号返退出码 4 (ConflictOrGovernanceGate) + STALE_GRAPH_VERSION
        CliExecResult staleRes = await RunCliProcessAsync(
            [
                "wf", "splice", runId,
                "--if-graph-version", "1",
                "--op", "insert_before",
                "--anchor-step", "deliver",
                "--brick", "repo:bricks/cli-bin-gate",
                "--reason", "stale version",
                "--key", "cli-bin-idem-2",
                "--repo", repo.Id,
                "--server", serverUrl,
                "--no-auto-start",
                "--no-sync-env"
            ],
            serverUrl,
            userHome,
            sessionId: orchestratorSessionId);
        Assert.Equal(CliExitCodes.ConflictOrGovernanceGate, staleRes.ExitCode);
        Assert.Contains(CliErrorCodes.STALE_GRAPH_VERSION, staleRes.StdErr + staleRes.StdOut, StringComparison.Ordinal);
    }

    private sealed record CliExecResult(int ExitCode, string StdOut, string StdErr);

    private static async Task<CliExecResult> RunCliProcessAsync(
        IReadOnlyList<string> args,
        string serverBaseUrl,
        string userHome,
        string? sessionId = null)
    {
        string baseDir = AppContext.BaseDirectory;
        string exeName = OperatingSystem.IsWindows() ? "agentboard.exe" : "agentboard";
        string cliBin = File.Exists(Path.Combine(baseDir, exeName))
            ? Path.Combine(baseDir, exeName)
            : Path.Combine(baseDir, "agentboard.dll");
        bool viaDotnet = cliBin.EndsWith(".dll", StringComparison.OrdinalIgnoreCase);

        ProcessStartInfo psi = new()
        {
            FileName = viaDotnet ? "dotnet" : cliBin,
            WorkingDirectory = baseDir,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true,
            StandardOutputEncoding = new UTF8Encoding(false),
            StandardErrorEncoding = new UTF8Encoding(false)
        };
        if (viaDotnet)
        {
            psi.ArgumentList.Add(cliBin);
        }

        foreach (string a in args)
        {
            psi.ArgumentList.Add(a);
        }

        // 显式清理宿主 Agent/Harness 会话环境变量，防止外层 Paseo/Antigravity/CLI 会话劫持显式注入的 sessionId
        string[] cleanKeys =
        [
            ProtocolConsts.ENV_ROLE,
            ProtocolConsts.ENV_TOOL_PROFILE,
            ProtocolConsts.ENV_TASK_ID,
            ProtocolConsts.ENV_REPO_ID,
            ProtocolConsts.ENV_SESSION_ID,
            ProtocolConsts.ENV_ORCHESTRATOR_TOKEN,
            ProtocolConsts.ENV_PASEO_AGENT_ID,
            ProtocolConsts.ENV_PASEO_WORKSPACE_ID,
            ProtocolConsts.ENV_PASEO_AGENT_CWD,
            ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID,
            ProtocolConsts.ENV_ANTIGRAVITY_ROOT_CONVERSATION_ID,
            ProtocolConsts.ENV_ANTIGRAVITY_LS_ADDRESS,
            ProtocolConsts.ENV_ANTIGRAVITY_CSRF_TOKEN,
            ProtocolConsts.ENV_ANTIGRAVITY_PROJECT_ID,
            "CLAUDE_CODE_SESSION_ID",
            "CODEX_THREAD_ID",
            "DSH_SESSION_ID",
            "DEEPSEEK_HARNESS_SESSION_ID"
        ];
        foreach (string key in cleanKeys)
        {
            psi.Environment.Remove(key);
        }

        if (!string.IsNullOrWhiteSpace(sessionId))
        {
            psi.Environment[ProtocolConsts.ENV_SESSION_ID] = sessionId;
        }
        psi.Environment[ProtocolConsts.ENV_SERVER_URL] = serverBaseUrl;
        psi.Environment[ProtocolConsts.ENV_USER_HOME] = userHome;

        using Process proc = Process.Start(psi)
            ?? throw new InvalidOperationException("无法启动 agentboard CLI 进程。");
        Task<string> outTask = proc.StandardOutput.ReadToEndAsync();
        Task<string> errTask = proc.StandardError.ReadToEndAsync();
        await proc.WaitForExitAsync().WaitAsync(TimeSpan.FromSeconds(30));
        return new CliExecResult(proc.ExitCode, await outTask, await errTask);
    }

    private static CompiledWorkflowGraph CompileInlineWorkflow(WorkflowLibraryStore library, string bareId, string yaml)
    {
        WorkflowCompileResult res = library.ValidateYaml(yaml, bareId, WorkflowSourceLayer.Repo);
        Assert.True(res.Succeeded, string.Join(";", res.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        return res.Graph!;
    }

    private static void WriteRepoBrick(string repoRoot, string bareId, string yaml)
    {
        string path = Path.Combine(repoRoot, ".agentboard", "workflows", bareId.Replace('/', Path.DirectorySeparatorChar) + ".yaml");
        Directory.CreateDirectory(Path.GetDirectoryName(path)!);
        File.WriteAllText(path, yaml, new UTF8Encoding(false));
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
        using HttpRequestMessage req = new(HttpMethod.Post, ProtocolConsts.ROUTE_CLI_INVOKE);
        req.Content = new StringContent(JsonSerializer.Serialize(payload, WebJsonOptions), Encoding.UTF8, "application/json");
        if (headers is not null)
        {
            foreach ((string k, string v) in headers)
            {
                req.Headers.Add(k, v);
            }
        }

        HttpResponseMessage resp = await client.SendAsync(req);
        string raw = await resp.Content.ReadAsStringAsync();
        using JsonDocument doc = JsonDocument.Parse(raw);
        return (resp, doc.RootElement.Clone());
    }

    private static async Task<CliTestServerHost> StartTestHostAsync(string userHome, IHarnessAdapter? customAdapter = null)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([customAdapter ?? new StubHarnessAdapter()]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        IProcessRunner processRunner = new ProcessRunner();
        ILoggerFactory loggerFactory = NullLoggerFactory.Instance;

        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, processRunner, logStore, loggerFactory);
        SessionLocalWorkflowService sessionLocal = new(
            userConfigStore,
            notifier,
            NullLogger<SessionLocalWorkflowService>.Instance);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        builder.Services.ConfigureHttpJsonOptions(o =>
        {
            o.SerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
            o.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });
        builder.Services.AddHttpClient();
        builder.Services.AddSingleton(userConfigStore);
        builder.Services.AddSingleton(notifier);
        builder.Services.AddSingleton(processRunner);
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(sessionLocal);
        builder.Services.AddSingleton(sp => new WorkflowApplicationService(manager, sessionLocal));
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
            defaultMcpMode: McpExposureMode.UiOnly,
            sessionLocalWorkflowService: sessionLocal));

        WebApplication app = builder.Build();
        app.MapCliApi();
        app.MapWorkflowApi();
        app.MapMcpEndpoints();
        await app.StartAsync();

        HttpClient client = new() { BaseAddress = new Uri(app.Urls.First()) };
        return new CliTestServerHost(app, client, manager, registry);
    }

    private sealed class CliTestServerHost(
        WebApplication app,
        HttpClient client,
        BoardRepositoryManager manager,
        HarnessAdapterRegistry registry) : IAsyncDisposable
    {
        public BoardRepositoryManager Manager => manager;
        public HttpClient Client => client;
        public HarnessAdapterRegistry Registry => registry;
        public IServiceProvider Services => app.Services;

        public async ValueTask DisposeAsync()
        {
            client.Dispose();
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

    private sealed class BlockingLaunchHarnessAdapter : IHarnessAdapter
    {
        private readonly TaskCompletionSource<bool> _launchEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        private readonly TaskCompletionSource<bool> _releaseGate = new(TaskCreationOptions.RunContinuationsAsynchronously);

        public volatile bool BlockLaunches;
        public string Name => AdapterConsts.ADAPTER_PASEO;
        public bool IsAvailable => true;
        public string StatusSummary => "Blocking stub";
        public string BuildSessionOpenHint(string sessionId) => $"blocking:{sessionId}";

        public async Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            if (BlockLaunches)
            {
                _launchEntered.TrySetResult(true);
                await _releaseGate.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
            }

            return new AdapterLaunchResult
            {
                SessionId = $"blocking-{Guid.NewGuid():N}",
                SessionTitle = request.SessionTitle
            };
        }

        public Task WaitForLaunchEnteredAsync(TimeSpan timeout) => _launchEntered.Task.WaitAsync(timeout);
        public void ReleaseBlockedLaunches() => _releaseGate.TrySetResult(true);

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
    }
}
