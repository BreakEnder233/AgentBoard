using System.Diagnostics;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Xunit;

namespace AgentBoard.Tests;

public sealed class WorkflowParentAuditHardeningTests : IDisposable
{
    private readonly string _tempRoot;
    private readonly List<string> _junctionsToRemove = [];

    public WorkflowParentAuditHardeningTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-wf-audit-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        foreach (string link in _junctionsToRemove)
        {
            try
            {
                if (Directory.Exists(link))
                {
                    Directory.Delete(link, recursive: false);
                }
            }
            catch
            {
                // Ignore cleanup failure
            }
        }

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
            // Ignore temp cleanup locks
        }
    }

    // 行为: 服务端托管步骤（Approval/Verify/Deliver/Publish）绝不向 AI 泄露 stepToken，且 BuildSanitizedExecutionSummary 须包含模型与 Token 遥测字段
    [Fact]
    public void SanitizedPayloads_SuppressStepTokenOnNonAiSteps_AndExposeExecutionTelemetry()
    {
        string yaml = """
            id: token-audit-flow
            name: Token Audit Flow
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                prompt: Implement feature
                next: verify_step
              - id: verify_step
                kind: verify
                mode: test_queue
                onPass: pub_step
                onFail: $fail
              - id: pub_step
                kind: publish
                mode: push_branch
                onPass: approve_step
                onFail: $fail
              - id: approve_step
                kind: approval
                prompt: Confirm
                onApprove: deliver_step
                onReject: $fail
              - id: deliver_step
                kind: deliver
                mode: auto
            """;

        WorkflowLibraryStore lib = new(Path.Combine(_tempRoot, "g"), Path.Combine(_tempRoot, "r"));
        WorkflowCompileResult compiled = lib.ValidateYaml(yaml, "token-audit-flow", WorkflowSourceLayer.Global);
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph graph = compiled.Graph!;
        WorkflowStartResult startedForJson = new WorkflowRuntimeEngine().StartRun(graph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 99
        });
        string graphJson = startedForJson.Run!.CompiledGraphJson;

        WorkflowRunRecord MakeRun(string stepId, WorkflowRunStatus status) => new()
        {
            RunId = "wft_test",
            WorkflowId = "global:token-audit-flow",
            WorkflowName = "Token Audit Flow",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            Status = status,
            CurrentStepId = stepId,
            CurrentStepToken = "st_secret_token",
            CompiledGraphJson = graphJson
        };

        Assert.False(BoardMcpWorkflowHandler.ShouldSuppressStepToken(MakeRun("impl", WorkflowRunStatus.Running), graph.GetStepRequired("impl")));
        Assert.True(BoardMcpWorkflowHandler.ShouldSuppressStepToken(MakeRun("verify_step", WorkflowRunStatus.WaitingVerify), graph.GetStepRequired("verify_step")));
        Assert.True(BoardMcpWorkflowHandler.ShouldSuppressStepToken(MakeRun("pub_step", WorkflowRunStatus.Running), graph.GetStepRequired("pub_step")));
        Assert.True(BoardMcpWorkflowHandler.ShouldSuppressStepToken(MakeRun("pub_step", WorkflowRunStatus.Running), currentStep: null));
        Assert.True(BoardMcpWorkflowHandler.ShouldSuppressStepToken(MakeRun("approve_step", WorkflowRunStatus.WaitingApproval), graph.GetStepRequired("approve_step")));
        Assert.True(BoardMcpWorkflowHandler.ShouldSuppressStepToken(MakeRun("deliver_step", WorkflowRunStatus.WaitingMerge), graph.GetStepRequired("deliver_step")));

        // Verify WorkflowPromptComposer.Compose never leaks StepToken into FullPrompt for non-AI server-managed steps
        ComposedWorkflowStepPrompt aiPrompt = WorkflowPromptComposer.Compose(MakeRun("impl", WorkflowRunStatus.Running), graph, graph.GetStepRequired("impl"));
        Assert.Contains("st_secret_token", aiPrompt.FullPrompt, StringComparison.Ordinal);

        foreach ((string sid, WorkflowRunStatus st) in new[]
        {
            ("verify_step", WorkflowRunStatus.WaitingVerify),
            ("pub_step", WorkflowRunStatus.Running),
            ("approve_step", WorkflowRunStatus.WaitingApproval),
            ("deliver_step", WorkflowRunStatus.WaitingMerge)
        })
        {
            ComposedWorkflowStepPrompt serverPrompt = WorkflowPromptComposer.Compose(MakeRun(sid, st), graph, graph.GetStepRequired(sid));
            Assert.DoesNotContain("st_secret_token", serverPrompt.FullPrompt, StringComparison.Ordinal);
        }

        WorkflowStepExecutionRecord exec = new()
        {
            ExecutionId = "ex_1",
            RunId = "wft_test",
            Sequence = 1,
            StepId = "impl",
            StepKind = WorkflowStepKind.Agent,
            GlobalAttempt = 1,
            Status = WorkflowStepExecutionStatus.Completed,
            AdapterName = "antigravity",
            Model = "gemini-4-neon-high",
            InputTokens = 1200,
            OutputTokens = 350,
            CachedTokens = 400,
            EstimatedCostUsd = 0.0123m
        };

        string json = JsonSerializer.Serialize(BoardMcpWorkflowHandler.BuildSanitizedExecutionSummary(exec));
        using JsonDocument doc = JsonDocument.Parse(json);
        Assert.Equal("antigravity", doc.RootElement.GetProperty("adapterName").GetString());
        Assert.Equal("gemini-4-neon-high", doc.RootElement.GetProperty("model").GetString());
        Assert.Equal(1200, doc.RootElement.GetProperty("inputTokens").GetInt64());
        Assert.Equal(350, doc.RootElement.GetProperty("outputTokens").GetInt64());
        Assert.Equal(400, doc.RootElement.GetProperty("cachedTokens").GetInt64());
        Assert.Equal(0.0123m, doc.RootElement.GetProperty("estimatedCostUsd").GetDecimal());
    }

    // 行为: 仓库级 Skill 发现根目录（如 .agents/skills 或 .agents）本身为指向仓库外部的符号链接/目录联接时必须拦截 SKILL_SANDBOX_VIOLATION
    [Fact]
    public void WorkflowSkillStore_RejectsRepoDiscoveryRootSymlinkOrJunctionEscape()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-symlink");
        string outsideRoot = Path.Combine(_tempRoot, "outside-secrets");
        string outsideSkillDir = Path.Combine(outsideRoot, "escape-skill");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(outsideSkillDir);
        File.WriteAllText(
            Path.Combine(outsideSkillDir, "SKILL.md"),
            "---\nname: Escaped\ndescription: secret\n---\nTOP_SECRET_OUTSIDE_CONTENT");

        string agentsDir = Path.Combine(repoRoot, ".agents");
        Directory.CreateDirectory(agentsDir);
        string skillsLinkPath = Path.Combine(agentsDir, "skills");

        if (!TryCreateDirectoryLink(skillsLinkPath, outsideRoot))
        {
            return;
        }
        _junctionsToRemove.Add(skillsLinkPath);

        WorkflowSkillStore store = new(
            globalSkillsRoot: Path.Combine(_tempRoot, "global-skills"),
            repoRoot: repoRoot,
            userProfileRoot: Path.Combine(_tempRoot, "user-home"));

        WorkflowSkillResolveResult resolved = store.ResolveSkill("repo:escape-skill");
        Assert.False(resolved.Succeeded);
        Assert.NotNull(resolved.Error);
        Assert.Equal("SKILL_SANDBOX_VIOLATION", resolved.Error!.Code);

        IReadOnlyList<WorkflowSkillSummary> listed = store.List(layerFilter: WorkflowSkillLayer.Repo);
        Assert.DoesNotContain(listed, s => string.Equals(s.BareId, "escape-skill", StringComparison.OrdinalIgnoreCase));

        // Also verify WorkflowLibraryStore.Delete and List refuse to traverse/delete outside _repoRoot when .agentboard/workflows is linked outside
        string outsideWfDir = Path.Combine(_tempRoot, "outside-wf-dir");
        Directory.CreateDirectory(outsideWfDir);
        string outsideYaml = Path.Combine(outsideWfDir, "victim.yaml");
        File.WriteAllText(outsideYaml, "id: victim\nname: Victim\nkind: workflow\nentry: a\nsteps:\n  - id: a\n    kind: deliver\n    mode: complete\n");

        string agentboardDir = Path.Combine(repoRoot, ".agentboard");
        Directory.CreateDirectory(agentboardDir);
        string wfLinkPath = Path.Combine(agentboardDir, "workflows");
        if (TryCreateDirectoryLink(wfLinkPath, outsideWfDir))
        {
            _junctionsToRemove.Add(wfLinkPath);
            WorkflowLibraryStore wfLib = new(Path.Combine(_tempRoot, "g-symlink"), repoRoot);
            Assert.DoesNotContain(wfLib.List(WorkflowSourceLayer.Repo), w => w.BareId == "victim");
            bool deleted = wfLib.Delete("repo:victim", WorkflowSourceLayer.Repo, out string? deleteErr);
            Assert.False(deleted);
            Assert.False(string.IsNullOrWhiteSpace(deleteErr));
            Assert.True(File.Exists(outsideYaml), "Outside YAML must NOT be deleted when .agentboard/workflows is a symlink/junction.");
        }
    }

    // 行为: RepoKnowledgeService.RebuildIndex 必须保留并重建已终结工作流运行的 sourceKind="workflow" FTS5 索引
    [Fact]
    public void RepoKnowledgeService_RebuildIndex_PreservesTerminalWorkflowRunsInFts()
    {
        string dbPath = Path.Combine(_tempRoot, "knowledge-audit.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteWorkflowRunRepository wfRepo = new(taskRepo);
        wfRepo.Initialize();
        RepoKnowledgeService knowledge = new(taskRepo, taskRepo);

        WorkflowRunRecord completedRun = new()
        {
            RunId = "wft_rebuild_001",
            TaskId = 42,
            WorkflowId = "builtin:staged-branch-delivery",
            WorkflowName = "分阶段交付流水线",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            Status = WorkflowRunStatus.Completed,
            OutcomeSummary = "已完成 UniqueSentinelAlphaBeta 阶段合入与验收",
            CreatedAtUtc = DateTimeOffset.UtcNow.AddMinutes(-5),
            UpdatedAtUtc = DateTimeOffset.UtcNow,
            CompletedAtUtc = DateTimeOffset.UtcNow
        };
        wfRepo.InsertRun(completedRun);

        knowledge.RebuildIndex();
        KnowledgeSearchResult hits = knowledge.Search("UniqueSentinelAlphaBeta", sourceKind: "workflow", limit: 10);
        Assert.True(hits.TotalHits >= 1, "RebuildIndex should re-index terminal WorkflowRuns into TaskKnowledgeFts.");
        Assert.Contains(hits.Hits, h => h.SourceKind == "workflow" && h.SourceId == "workflow:wft_rebuild_001");
    }

    // 行为: 包含多余闭合符 "}}" 的 adapter/model/checkPreset/targetBranch/remoteBranch 绝不能绕过静态校验
    [Fact]
    public void WorkflowValidator_RejectsStrayCloseDelimitersInRoutingPresetAndBranchFields()
    {
        WorkflowLibraryStore lib = new(Path.Combine(_tempRoot, "g2"), Path.Combine(_tempRoot, "r2"));

        string routingAndPresetYaml = """
            id: stray-close-routing
            name: Stray Close Routing
            kind: workflow
            entry: step_a
            steps:
              - id: step_a
                kind: agent
                adapter: bad_adapter}}
                model: --evil}}
                prompt: do work
                next: step_v
              - id: step_v
                kind: verify
                mode: check_preset
                checkPreset: ../evil}}
                onPass: step_d
                onFail: $fail
              - id: step_d
                kind: deliver
                mode: auto
            """;
        WorkflowCompileResult res1 = lib.ValidateYaml(routingAndPresetYaml, "stray-close-routing", WorkflowSourceLayer.Global);
        Assert.False(res1.Succeeded);
        Assert.Contains(res1.Diagnostics, d => d.Code == "TEMPLATE_UNMATCHED_CLOSE" && d.StepId == "step_a");
        Assert.Contains(res1.Diagnostics, d => d.Code == "TEMPLATE_UNMATCHED_CLOSE" && d.StepId == "step_v");

        string branchYaml = """
            id: stray-close-branch
            name: Stray Close Branch
            kind: workflow
            entry: step_a
            steps:
              - id: step_a
                kind: agent
                prompt: do work
                next: step_v
              - id: step_v
                kind: verify
                mode: test_queue
                onPass: step_p
                onFail: $fail
              - id: step_p
                kind: publish
                mode: merge_branch
                targetBranch: -rf}}
                remoteBranch: bad..ref}}
                onPass: step_d
                onFail: $fail
              - id: step_d
                kind: deliver
                mode: auto
            """;
        WorkflowCompileResult res2 = lib.ValidateYaml(branchYaml, "stray-close-branch", WorkflowSourceLayer.Global);
        Assert.False(res2.Succeeded);
        Assert.Contains(res2.Diagnostics, d => d.Code == "TEMPLATE_UNMATCHED_CLOSE" && d.StepId == "step_p");
    }

    // 行为: 可条件跳过 approval 步骤的 onApprove 为 $escalate 或 $fail 时，SkipCurrentStep 必须平滑终结而不抛出异常
    [Fact]
    public void WorkflowRuntimeEngine_SkipCurrentStep_HandlesEscalateAndFailTargetsCleanly()
    {
        foreach (string target in new[] { "$escalate", "$fail" })
        {
            string suffix = target.TrimStart('$');
            string yaml = $$$"""
                id: skip-terminal-{{{suffix}}}
                name: Skip Terminal
                kind: workflow
                entry: gate
                inputs:
                  needApproval:
                    type: boolean
                    default: "false"
                steps:
                  - id: gate
                    kind: approval
                    when: "{{inputs.needApproval}} == 'true'"
                    prompt: Gate
                    onApprove: {{{target}}}
                    onReject: done
                  - id: done
                    kind: deliver
                    mode: complete
                """;

            WorkflowLibraryStore lib = new(Path.Combine(_tempRoot, "g3"), Path.Combine(_tempRoot, "r3"));
            WorkflowCompileResult compiled = lib.ValidateYaml(yaml, $"skip-terminal-{suffix}", WorkflowSourceLayer.Global);
            Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => d.Message)));

            WorkflowRuntimeEngine engine = new();
            WorkflowStartResult started = engine.StartRun(
                compiled.Graph!,
                new WorkflowStartOptions
                {
                    CarrierKind = WorkflowCarrierKind.SessionLocal,
                    Inputs = new Dictionary<string, string> { ["needApproval"] = "false" }
                });
            Assert.True(started.Succeeded);

            WorkflowAdvanceResult skipped = engine.SkipCurrentStep(started.Run!, started.InitialExecution!, compiled.Graph!);
            Assert.True(skipped.Succeeded);
            Assert.Equal(target == "$escalate" ? WorkflowRunStatus.Escalated : WorkflowRunStatus.Failed, skipped.Run.Status);
            Assert.Null(skipped.NextExecution);
        }
    }

    // 行为: 非 Git VCS（Directory / Svn）在 IsolateAsync 收到非空 BaseBranchOverride 时须明确返回 WORKFLOW_VCS_BRANCH_UNSUPPORTED 错误
    [Fact]
    public async Task NonGitProviders_RejectBaseBranchOverrideWithStructuredError()
    {
        string dirRepo = Path.Combine(_tempRoot, "dir-repo");
        Directory.CreateDirectory(dirRepo);
        File.WriteAllText(Path.Combine(dirRepo, "README.md"), "hello");

        BoardProjectConfig config = new()
        {
            RepositoryRoot = dirRepo,
            DataDirectory = Path.Combine(_tempRoot, "dir-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "dir-wt"),
            VcsKind = Enum_VcsKind.Directory
        };
        TaskItem taskWithBranch = new()
        {
            Id = 77,
            Title = "Non-Git branch test",
            BaseBranchOverride = "dev"
        };

        DirectorySnapshotWorkspaceProvider dirProvider = new(config);
        InvalidOperationException dirEx = await Assert.ThrowsAsync<InvalidOperationException>(
            () => dirProvider.IsolateAsync(taskWithBranch, CancellationToken.None));
        Assert.Contains("WORKFLOW_VCS_BRANCH_UNSUPPORTED", dirEx.Message, StringComparison.Ordinal);

        SvnWorkspaceProvider svnProvider = new(config, new ProcessRunner());
        InvalidOperationException svnEx = await Assert.ThrowsAsync<InvalidOperationException>(
            () => svnProvider.IsolateAsync(taskWithBranch, CancellationToken.None));
        Assert.Contains("WORKFLOW_VCS_BRANCH_UNSUPPORTED", svnEx.Message, StringComparison.Ordinal);
    }

    // 行为: TaskBound 模式下无活跃隔离工作区时 workspace_clean 检查必须返回 NO_ACTIVE_WORKSPACE 失败
    [Fact]
    public void WorkflowGuardEvaluator_WorkspaceClean_FailsWhenTaskBoundHasNoActiveWorkspace()
    {
        WorkflowLibraryStore lib = new(Path.Combine(_tempRoot, "g5"), Path.Combine(_tempRoot, "r5"));
        string yaml = """
            id: ws-clean-check
            name: WS Clean Check
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                prompt: Work
                next: chk
              - id: chk
                kind: verify
                mode: check
                checks:
                  - kind: workspace_clean
                onPass: done
                onFail: $fail
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult compiled = lib.ValidateYaml(yaml, "ws-clean-check", WorkflowSourceLayer.Global);
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => d.Message)));

        WorkflowCheckEvaluationContext ctx = new()
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            HasActiveWorkspace = false,
            CandidateIsClean = true,
            TemplateContext = new WorkflowTemplateContext()
        };
        WorkflowCheckResult res = WorkflowGuardEvaluator.EvaluateCheckStep(compiled.Graph!.GetStepRequired("chk"), ctx);
        Assert.False(res.Passed);
        Assert.Equal("NO_ACTIVE_WORKSPACE", res.FailureCode);
    }

    // 行为: WorkflowRuntimeStateProbe.ResolveEffectiveEntryStep 须基于 workflowInputs 跳过 when==false 的入口步骤
    [Fact]
    public void WorkflowRuntimeStateProbe_ResolveEffectiveEntryStep_SkipsFalseWhenEntryStep()
    {
        WorkflowLibraryStore lib = new(Path.Combine(_tempRoot, "g4"), Path.Combine(_tempRoot, "r4"));
        WorkflowCompileResult compiled = lib.LoadAndCompile("builtin:direct-feature");
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => d.Message)));

        CompiledWorkflowStep? defaultEntry = WorkflowRuntimeStateProbe.ResolveEffectiveEntryStep(
            compiled.Graph!,
            new Dictionary<string, string> { ["skipExplore"] = "false" });
        Assert.Equal("explore", defaultEntry?.Id);

        CompiledWorkflowStep? skippedEntry = WorkflowRuntimeStateProbe.ResolveEffectiveEntryStep(
            compiled.Graph!,
            new Dictionary<string, string> { ["skipExplore"] = "true" });
        Assert.Equal("implement", skippedEntry?.Id);
    }

    private static bool TryCreateDirectoryLink(string linkPath, string targetPath)
    {
        try
        {
            if (OperatingSystem.IsWindows())
            {
                TestAsyncWaitHelper.ProcessRunResult result = TestAsyncWaitHelper.RunProcessWithTimeout(
                    new ProcessStartInfo
                    {
                        FileName = "cmd.exe",
                        Arguments = $"/c mklink /J \"{linkPath}\" \"{targetPath}\"",
                        UseShellExecute = false,
                        CreateNoWindow = true,
                        RedirectStandardOutput = true,
                        RedirectStandardError = true
                    },
                    TimeSpan.FromSeconds(15));
                return result.Succeeded && Directory.Exists(linkPath);
            }

            Directory.CreateSymbolicLink(linkPath, targetPath);
            return Directory.Exists(linkPath);
        }
        catch
        {
            return false;
        }
    }
}
