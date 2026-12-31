using System.Collections.Concurrent;
using System.Diagnostics;
using System.Net;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Helpers;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// L4 Batch 2 (B2-2) 全 5 大 IHarnessAdapter Delegation 协议升级与 DelegatedWorkflowService 集成契约测试：
/// 覆盖核心模型/环境变量、Paseo（RootRunId 复用与自动归档）、RemoteBridge（DSH 透传与独立桶查询）、
/// CliHarnessAdapter（Claude Code & Codex 的 wfd- 追踪、环境变量与取消清理）、
/// Antigravity（跨仓 ProjectId/路径一致性校验与 ANTIGRAVITY_REPO_MISMATCH 结构化降级）以及
/// DelegatedWorkflowService 全链路 managed 派发、自动路由/降级与取消清理。
/// </summary>
public sealed class L4DelegatedFiveHarnessTests : IDisposable
{
    private readonly string _tempRoot;
    private readonly List<IAsyncDisposable> _asyncDisposables = [];

    public L4DelegatedFiveHarnessTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-l4-five-harness-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        foreach (IAsyncDisposable item in _asyncDisposables)
        {
            try
            {
                item.DisposeAsync().AsTask().GetAwaiter().GetResult();
            }
            catch
            {
                // 忽略测试清理异常。
            }
        }

        TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // Windows 临时目录句柄释放偶发延迟忽略。
        }
    }

    // 行为: AdapterLaunchRequest 向后兼容 Task 默认模式并支持 Delegation 模式省略 Task；HarnessEnvironmentHelper 在 Delegation 模式下省略 AGENTBOARD_TASK_ID 并注入完整委派环境变量
    [Fact]
    public void AdapterLaunchRequest_And_HarnessEnvironmentHelper_EnforceTaskAndDelegationEnvContract()
    {
        TaskItem sampleTask = new()
        {
            Id = 88,
            Title = "Legacy task",
            Model = "pro"
        };

        AdapterLaunchRequest taskReq = new()
        {
            Task = sampleTask,
            SessionTitle = "[#88] Legacy",
            Prompt = "do work",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            RepositoryId = "repo-legacy"
        };
        Assert.Equal(LaunchOwnerKind.Task, taskReq.OwnerKind);
        Assert.False(taskReq.IsDelegation);
        Assert.Equal(88, taskReq.Task.Id);
        Assert.Equal("pro", taskReq.EffectiveModel);

        // Task 模式清除宿主机遗留的 Delegation 环境变量
        ProcessStartInfo taskPsi = new();
        Dictionary<string, string?> pollutedSourceEnv = new(StringComparer.OrdinalIgnoreCase)
        {
            ["PATH"] = "/usr/bin",
            [AdapterConsts.ENV_AGENTBOARD_TASK_ID] = "999",
            [AdapterConsts.ENV_AGENTBOARD_WORKFLOW_RUN_ID] = "wfd_stale",
            [AdapterConsts.ENV_AGENTBOARD_ROOT_RUN_ID] = "wfd_stale_root",
            [AdapterConsts.ENV_AGENTBOARD_PARENT_RUN_ID] = "wfd_stale_parent",
            [AdapterConsts.ENV_AGENTBOARD_DELEGATION_DEPTH] = "2"
        };
        HarnessEnvironmentHelper.ApplyAgentBoardEnvironment(taskPsi, taskReq, sessionId: "sess-task-88", sourceEnv: pollutedSourceEnv);
        Assert.Equal("88", taskPsi.Environment[AdapterConsts.ENV_AGENTBOARD_TASK_ID]);
        Assert.False(taskPsi.Environment.ContainsKey(AdapterConsts.ENV_AGENTBOARD_WORKFLOW_RUN_ID));
        Assert.False(taskPsi.Environment.ContainsKey(AdapterConsts.ENV_AGENTBOARD_ROOT_RUN_ID));
        Assert.False(taskPsi.Environment.ContainsKey(AdapterConsts.ENV_AGENTBOARD_PARENT_RUN_ID));
        Assert.False(taskPsi.Environment.ContainsKey(AdapterConsts.ENV_AGENTBOARD_DELEGATION_DEPTH));

        // Delegation Depth 1：省略 Task、不注入 AGENTBOARD_TASK_ID、不保留脏 PARENT_RUN_ID
        AdapterLaunchRequest d1Req = new()
        {
            OwnerKind = LaunchOwnerKind.Delegation,
            Delegation = new DelegationLaunchContext
            {
                RunId = "wfd_root_01",
                RootRunId = "wfd_root_01",
                ParentRunId = null,
                DelegationDepth = 1,
                RepoId = "repo-alpha",
                WorkingDirectory = _tempRoot
            },
            SessionTitle = "[WFD:wfd_root_01] explore",
            Prompt = "explore read-only",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            ModelOverride = "flash",
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli
        };
        Assert.True(d1Req.IsDelegation);
        Assert.Null(d1Req.Task);
        Assert.Equal("flash", d1Req.EffectiveModel);
        Assert.Equal("repo-alpha", d1Req.EffectiveRepositoryId);
        Assert.Equal(_tempRoot, d1Req.EffectiveWorkingDirectory);

        ProcessStartInfo d1Psi = new();
        HarnessEnvironmentHelper.ApplyAgentBoardEnvironment(d1Psi, d1Req, sessionId: "wfd-wfd_root_01-aaaa", sourceEnv: pollutedSourceEnv);
        Assert.False(d1Psi.Environment.ContainsKey(AdapterConsts.ENV_AGENTBOARD_TASK_ID));
        Assert.Equal("wfd_root_01", d1Psi.Environment[AdapterConsts.ENV_AGENTBOARD_WORKFLOW_RUN_ID]);
        Assert.Equal("wfd_root_01", d1Psi.Environment[AdapterConsts.ENV_AGENTBOARD_ROOT_RUN_ID]);
        Assert.False(d1Psi.Environment.ContainsKey(AdapterConsts.ENV_AGENTBOARD_PARENT_RUN_ID));
        Assert.Equal("1", d1Psi.Environment[AdapterConsts.ENV_AGENTBOARD_DELEGATION_DEPTH]);
        Assert.Equal("repo-alpha", d1Psi.Environment[AdapterConsts.ENV_AGENTBOARD_REPO_ID]);
        Assert.Equal("wfd-wfd_root_01-aaaa", d1Psi.Environment[AdapterConsts.ENV_AGENTBOARD_SESSION_ID]);

        // Delegation Depth 2：完整注入 PARENT_RUN_ID 与 DEPTH=2
        AdapterLaunchRequest d2Req = new()
        {
            OwnerKind = LaunchOwnerKind.Delegation,
            Task = null,
            Delegation = new DelegationLaunchContext
            {
                RunId = "wfd_child_02",
                RootRunId = "wfd_root_01",
                ParentRunId = "wfd_root_01",
                DelegationDepth = 2,
                RepoId = "repo-alpha",
                WorkingDirectory = _tempRoot
            },
            SessionTitle = "[WFD:wfd_child_02] critic",
            Prompt = "adversarial review",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            ModelOverride = "pro"
        };

        ProcessStartInfo d2Psi = new();
        HarnessEnvironmentHelper.ApplyAgentBoardEnvironment(d2Psi, d2Req, sourceEnv: pollutedSourceEnv);
        Assert.False(d2Psi.Environment.ContainsKey(AdapterConsts.ENV_AGENTBOARD_TASK_ID));
        Assert.Equal("wfd_child_02", d2Psi.Environment[AdapterConsts.ENV_AGENTBOARD_WORKFLOW_RUN_ID]);
        Assert.Equal("wfd_root_01", d2Psi.Environment[AdapterConsts.ENV_AGENTBOARD_ROOT_RUN_ID]);
        Assert.Equal("wfd_root_01", d2Psi.Environment[AdapterConsts.ENV_AGENTBOARD_PARENT_RUN_ID]);
        Assert.Equal("2", d2Psi.Environment[AdapterConsts.ENV_AGENTBOARD_DELEGATION_DEPTH]);
    }

    // 行为: PaseoHarnessAdapter 在 Delegation 模式下按 RootRunId 复用临时工作区、注入委派环境变量与标签，并在末位会话归档时自动归档清理工作区杜绝泄漏
    [Fact]
    public async Task PaseoHarnessAdapter_Delegation_ReusesWorkspaceByRootRunId_AndAutoArchivesWhenEmpty()
    {
        string repoRoot = Path.Combine(_tempRoot, "paseo-repo");
        Directory.CreateDirectory(repoRoot);

        FakePaseoCliRunner runner = new(repoRoot);
        PaseoHarnessAdapter adapter = new(runner, fallbackWorkingDir: repoRoot);

        AdapterLaunchResult d1 = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            OwnerKind = LaunchOwnerKind.Delegation,
            Delegation = new DelegationLaunchContext
            {
                RunId = "wfd_root_abc",
                RootRunId = "wfd_root_abc",
                DelegationDepth = 1,
                RepoId = "repo-paseo",
                WorkingDirectory = repoRoot
            },
            SessionTitle = "[WFD:wfd_root_abc] explore",
            Prompt = "Explore module boundaries.",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = repoRoot,
            WorktreePath = repoRoot,
            ModelOverride = "flash",
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli,
            RepositoryId = "repo-paseo"
        }, CancellationToken.None);

        Assert.Equal("agt_1", d1.SessionId);
        Assert.Equal(1, runner.WorkspaceCreateCount);
        Assert.Contains("[WFD-ROOT:wfd_root_abc]", runner.CreatedWorkspaceTitles[0], StringComparison.Ordinal);

        IReadOnlyList<string> d1RunArgs = runner.RunInvocations[0];
        Assert.Contains($"{AdapterConsts.ENV_AGENTBOARD_WORKFLOW_RUN_ID}=wfd_root_abc", d1RunArgs);
        Assert.Contains($"{AdapterConsts.ENV_AGENTBOARD_ROOT_RUN_ID}=wfd_root_abc", d1RunArgs);
        Assert.Contains($"{AdapterConsts.ENV_AGENTBOARD_DELEGATION_DEPTH}=1", d1RunArgs);
        Assert.DoesNotContain(d1RunArgs, a => a.StartsWith($"{AdapterConsts.ENV_AGENTBOARD_TASK_ID}=", StringComparison.Ordinal));
        Assert.DoesNotContain(d1RunArgs, a => a.StartsWith($"{AdapterConsts.ENV_AGENTBOARD_PARENT_RUN_ID}=", StringComparison.Ordinal));
        Assert.Contains($"{AdapterConsts.PASEO_DELEGATION_RUN_LABEL_KEY}=wfd_root_abc", d1RunArgs);
        Assert.Contains($"{AdapterConsts.PASEO_DELEGATION_ROOT_LABEL_KEY}=wfd_root_abc", d1RunArgs);
        Assert.DoesNotContain(d1RunArgs, a => a.StartsWith($"{AdapterConsts.PASEO_TASK_LABEL_KEY}=", StringComparison.Ordinal));

        // Depth 2 共享同一 RootRunId -> 复用已有 [WFD-ROOT:wfd_root_abc] 工作区，不得重复新建
        AdapterLaunchResult d2 = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            OwnerKind = LaunchOwnerKind.Delegation,
            Delegation = new DelegationLaunchContext
            {
                RunId = "wfd_child_xyz",
                RootRunId = "wfd_root_abc",
                ParentRunId = "wfd_root_abc",
                DelegationDepth = 2,
                RepoId = "repo-paseo",
                WorkingDirectory = repoRoot
            },
            SessionTitle = "[WFD:wfd_child_xyz] critic",
            Prompt = "Critique design.",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = repoRoot,
            WorktreePath = repoRoot,
            ModelOverride = "pro",
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli,
            RepositoryId = "repo-paseo"
        }, CancellationToken.None);

        Assert.Equal("agt_2", d2.SessionId);
        Assert.Equal(1, runner.WorkspaceCreateCount);
        IReadOnlyList<string> d2RunArgs = runner.RunInvocations[1];
        Assert.Contains($"{AdapterConsts.ENV_AGENTBOARD_PARENT_RUN_ID}=wfd_root_abc", d2RunArgs);
        Assert.Contains($"{AdapterConsts.ENV_AGENTBOARD_DELEGATION_DEPTH}=2", d2RunArgs);
        Assert.Contains("wks_wfd_1", d2RunArgs);

        // 按 delegationRunId 反查会话
        IReadOnlyList<string> listedD2 = await adapter.ListDelegationSessionIdsAsync("wfd_child_xyz", CancellationToken.None);
        Assert.Equal(["agt_2"], listedD2);

        // 先归档 Depth 2：Depth 1 仍在同工作区活跃 -> 仅归档 agt_2，保留共享工作区
        Assert.True(await adapter.ArchiveSessionAsync("agt_2", archived: true, CancellationToken.None));
        Assert.Contains("agt_2", runner.ArchivedAgentIds);
        Assert.Empty(runner.ArchivedWorkspaceIds);

        // 再归档 Depth 1（末位活跃会话）-> 自动归档清理 [WFD-ROOT:wfd_root_abc] 专用工作区，零泄漏
        Assert.True(await adapter.ArchiveSessionAsync("agt_1", archived: true, CancellationToken.None));
        Assert.Contains("agt_1", runner.ArchivedAgentIds);
        Assert.Equal(["wks_wfd_1"], runner.ArchivedWorkspaceIds);
    }

    // 行为: RemoteBridgeHarnessAdapter（DSH）在 Delegation 模式下透传 delegationRunId/rootRunId/parentRunId/delegationDepth 且省略 taskId，并按 delegationRunId 查询独立桶
    [Fact]
    public async Task RemoteBridgeHarnessAdapter_Delegation_ForwardsDelegationPayloadWithoutTaskId_AndQueriesDelegationBucket()
    {
        List<(HttpMethod Method, string PathAndQuery, string? Body)> requests = [];
        MockHttpMessageHandler handler = new(req =>
        {
            string? body = req.Content is not null ? req.Content.ReadAsStringAsync().GetAwaiter().GetResult() : null;
            requests.Add((req.Method, req.RequestUri!.PathAndQuery, body));

            if (req.Method == HttpMethod.Post && req.RequestUri.AbsolutePath.EndsWith("/sessions", StringComparison.Ordinal))
            {
                return JsonResponse(HttpStatusCode.OK, """{"sessionId":"dsh-wfd-sess-1","sessionTitle":"[WFD:wfd_dsh_1] critic"}""");
            }

            if (req.Method == HttpMethod.Get && req.RequestUri.PathAndQuery.Contains("delegationRunId=wfd_dsh_1", StringComparison.Ordinal))
            {
                return JsonResponse(HttpStatusCode.OK, """{"sessionIds":["dsh-wfd-sess-1"]}""");
            }

            if (req.Method == HttpMethod.Post && req.RequestUri.AbsolutePath.EndsWith("/cancel", StringComparison.Ordinal))
            {
                return JsonResponse(HttpStatusCode.OK, """{"cancelled":true}""");
            }

            if (req.Method == HttpMethod.Post && req.RequestUri.AbsolutePath.EndsWith("/archive", StringComparison.Ordinal))
            {
                return JsonResponse(HttpStatusCode.OK, """{"archived":true}""");
            }

            return JsonResponse(HttpStatusCode.NotFound, """{"error":"not found"}""");
        });

        RemoteBridgeRegistration reg = new()
        {
            AdapterName = "deepseek-harness",
            DisplayName = "DeepSeek Harness",
            BaseUrl = "http://127.0.0.1:3080/api/agent-board/bridge",
            AuthToken = "tok-dsh"
        };
        RemoteBridgeHarnessAdapter adapter = new(reg, new SingleHandlerHttpClientFactory(handler));

        string workingDir = Path.Combine(_tempRoot, "dsh-repo");
        Directory.CreateDirectory(workingDir);

        AdapterLaunchResult launched = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            OwnerKind = LaunchOwnerKind.Delegation,
            Delegation = new DelegationLaunchContext
            {
                RunId = "wfd_dsh_1",
                RootRunId = "wfd_dsh_root",
                ParentRunId = "wfd_dsh_root",
                DelegationDepth = 2,
                RepoId = "repo-dsh",
                WorkingDirectory = workingDir
            },
            SessionTitle = "[WFD:wfd_dsh_1] critic",
            Prompt = "Review design read-only.",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            ModelOverride = "deepseek-reasoner",
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli
        }, CancellationToken.None);

        Assert.Equal("dsh-wfd-sess-1", launched.SessionId);
        Assert.Single(requests);
        using (JsonDocument payloadDoc = JsonDocument.Parse(requests[0].Body!))
        {
            JsonElement root = payloadDoc.RootElement;
            Assert.Equal("Delegation", root.GetProperty("ownerKind").GetString());
            Assert.False(root.TryGetProperty("taskId", out _));
            Assert.Equal("wfd_dsh_1", root.GetProperty("delegationRunId").GetString());
            Assert.Equal("wfd_dsh_root", root.GetProperty("rootRunId").GetString());
            Assert.Equal("wfd_dsh_root", root.GetProperty("parentRunId").GetString());
            Assert.Equal(2, root.GetProperty("delegationDepth").GetInt32());
            Assert.Equal("repo-dsh", root.GetProperty("repositoryId").GetString());
            Assert.Equal(workingDir, root.GetProperty("worktreePath").GetString());
            Assert.Equal("InteractiveCli", root.GetProperty("readOnlyModeKind").GetString());
        }

        IReadOnlyList<string> listed = await adapter.ListDelegationSessionIdsAsync("wfd_dsh_1", CancellationToken.None);
        Assert.Equal(["dsh-wfd-sess-1"], listed);
        Assert.True(await adapter.CancelSessionAsync("dsh-wfd-sess-1", CancellationToken.None));
        Assert.True(await adapter.ArchiveSessionAsync("dsh-wfd-sess-1", archived: true, CancellationToken.None));
    }

    // 行为: CliHarnessAdapter（Claude Code 与 Codex）在 Delegation 模式下统一使用 wfd- 追踪键、注入委派环境变量（不含 TASK_ID）、支持原生 UUID/会话映射与取消/归档彻底清理
    [Fact]
    public async Task CliHarnessAdapter_ClaudeCodeAndCodex_Delegation_TracksWfdSessions_InjectsEnv_AndCleansUpOnCancel()
    {
        string workDir = Path.Combine(_tempRoot, "cli-repo");
        Directory.CreateDirectory(workDir);

        // 1) Claude Code（UseGuidSessionId = true）：外部会话 ID 须为 wfd-*，--session-id 仍传入合法 UUID，子进程环境无 AGENTBOARD_TASK_ID
        string claudeCapture = Path.Combine(_tempRoot, "claude-env-capture.txt");
        string claudeStub = CreateDelegationEnvCaptureScript(_tempRoot, "claude-wfd-stub", claudeCapture);
        string claudeStorePath = Path.Combine(_tempRoot, "claude-session-map.json");
        CliHarnessProfile claudeProfile = CliHarnessProfile.CreateClaudeCodeProfile(claudeStorePath, claudeStub);
        using CliHarnessAdapter claudeAdapter = new(claudeProfile, workDir);

        AdapterLaunchResult claudeLaunched = await claudeAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            OwnerKind = LaunchOwnerKind.Delegation,
            Delegation = new DelegationLaunchContext
            {
                RunId = "wfd_claude_01",
                RootRunId = "wfd_claude_root",
                ParentRunId = "wfd_claude_root",
                DelegationDepth = 2,
                RepoId = "repo-cli",
                WorkingDirectory = workDir
            },
            SessionTitle = "[WFD:wfd_claude_01] critic",
            Prompt = "Audit architecture read-only.",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            ModelOverride = "pro",
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli
        }, CancellationToken.None);

        Assert.StartsWith("wfd-", claudeLaunched.SessionId, StringComparison.Ordinal);
        Assert.True(claudeAdapter.TryGetNativeSessionId(claudeLaunched.SessionId, out string? claudeNativeGuid));
        Assert.True(Guid.TryParse(claudeNativeGuid, out _), $"Claude Code 原生会话 ID 应为合法 UUID，实际：{claudeNativeGuid}");

        string claudeText = await TestCliStubHelper.WaitForCaptureFileAsync(
            claudeCapture,
            adapter: claudeAdapter,
            sessionId: claudeLaunched.SessionId);
        Assert.Contains("TASK=", claudeText, StringComparison.Ordinal);
        Assert.DoesNotContain("TASK=0", claudeText, StringComparison.Ordinal);
        Assert.Contains("WFD_RUN=wfd_claude_01", claudeText, StringComparison.Ordinal);
        Assert.Contains("WFD_ROOT=wfd_claude_root", claudeText, StringComparison.Ordinal);
        Assert.Contains("WFD_PARENT=wfd_claude_root", claudeText, StringComparison.Ordinal);
        Assert.Contains("WFD_DEPTH=2", claudeText, StringComparison.Ordinal);
        Assert.Contains($"SID={claudeLaunched.SessionId}", claudeText, StringComparison.Ordinal);
        Assert.Contains($"--session-id {claudeNativeGuid}", claudeText, StringComparison.Ordinal);

        Assert.Contains(claudeLaunched.SessionId, await claudeAdapter.ListDelegationSessionIdsAsync("wfd_claude_01", CancellationToken.None));
        Assert.True(await claudeAdapter.ArchiveSessionAsync(claudeLaunched.SessionId, archived: true, CancellationToken.None));
        Assert.False(claudeAdapter.HasTrackedSessionState(claudeLaunched.SessionId));
        Assert.Empty(await claudeAdapter.ListDelegationSessionIdsAsync("wfd_claude_01", CancellationToken.None));

        // 2) Codex（CaptureNativeSessionIdFromOutput = true）：wfd- 追踪键 + 委派环境变量 + 取消活进程并清理全部内存与持久化状态
        string codexCapture = Path.Combine(_tempRoot, "codex-env-capture.txt");
        string codexStub = CreateDelegationEnvCaptureScript(_tempRoot, "codex-wfd-stub", codexCapture);
        string codexStorePath = Path.Combine(_tempRoot, "codex-session-map.json");
        CliHarnessProfile codexProfile = CliHarnessProfile.CreateCodexProfile(codexStorePath, codexStub);
        using CliHarnessAdapter codexAdapter = new(codexProfile, workDir);

        AdapterLaunchResult codexLaunched = await codexAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            OwnerKind = LaunchOwnerKind.Delegation,
            Delegation = new DelegationLaunchContext
            {
                RunId = "wfd_codex_01",
                RootRunId = "wfd_codex_01",
                DelegationDepth = 1,
                RepoId = "repo-cli",
                WorkingDirectory = workDir
            },
            SessionTitle = "[WFD:wfd_codex_01] explore",
            Prompt = "Inspect perf hotspots.",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            ModelOverride = "flash",
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli
        }, CancellationToken.None);

        Assert.StartsWith("wfd-", codexLaunched.SessionId, StringComparison.Ordinal);
        string codexText = await TestCliStubHelper.WaitForCaptureFileAsync(
            codexCapture,
            adapter: codexAdapter,
            sessionId: codexLaunched.SessionId);
        Assert.DoesNotContain("TASK=0", codexText, StringComparison.Ordinal);
        Assert.Contains("WFD_RUN=wfd_codex_01", codexText, StringComparison.Ordinal);
        Assert.Contains("WFD_ROOT=wfd_codex_01", codexText, StringComparison.Ordinal);
        Assert.Contains("WFD_DEPTH=1", codexText, StringComparison.Ordinal);

        // 3) 活进程取消清理：启动长驻桩进程并调用 CancelSessionAsync，验证立即终止并彻底清空 wfd- 追踪状态
        string sleeperStub = CreateShortSleeperStubScript(_tempRoot, "codex-sleep-stub");
        CliHarnessProfile cancelProfile = CliHarnessProfile.CreateCodexProfile(
            Path.Combine(_tempRoot, "codex-cancel-map.json"),
            sleeperStub);
        using CliHarnessAdapter cancelAdapter = new(cancelProfile, workDir);

        AdapterLaunchResult runningWfd = await cancelAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            OwnerKind = LaunchOwnerKind.Delegation,
            Delegation = new DelegationLaunchContext
            {
                RunId = "wfd_cancel_me",
                RootRunId = "wfd_cancel_me",
                DelegationDepth = 1,
                RepoId = "repo-cli",
                WorkingDirectory = workDir
            },
            SessionTitle = "[WFD:wfd_cancel_me] long",
            Prompt = "Wait until cancelled.",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli
        }, CancellationToken.None);

        Assert.StartsWith("wfd-", runningWfd.SessionId, StringComparison.Ordinal);
        Assert.True(cancelAdapter.HasTrackedSessionState(runningWfd.SessionId));

        bool cancelled = await cancelAdapter.CancelSessionAsync(runningWfd.SessionId, CancellationToken.None);
        Assert.True(cancelled);
        Assert.False(cancelAdapter.HasTrackedSessionState(runningWfd.SessionId));
        Assert.Empty(await cancelAdapter.ListDelegationSessionIdsAsync("wfd_cancel_me", CancellationToken.None));
    }

    // 行为: AntigravityHarnessAdapter 在 Delegation 启动前校验活跃 LS ProjectId/路径一致性，跨仓或仓外 ro-worktree 时抛出 ANTIGRAVITY_REPO_MISMATCH 且零盲启 RPC
    [Fact]
    public async Task AntigravityHarnessAdapter_Delegation_ValidatesProjectMatch_AndBlocksCrossRepoBlindLaunch()
    {
        string targetRepo = Path.Combine(_tempRoot, "AgentBoard");
        string otherRepo = Path.Combine(_tempRoot, "OtherProject");
        string roWorktree = Path.Combine(_tempRoot, "delegations", "wfd_ro", "ro-worktree");
        Directory.CreateDirectory(targetRepo);
        Directory.CreateDirectory(otherRepo);
        Directory.CreateDirectory(roWorktree);

        int createConversationCalls = 0;
        string? lastCreateBody = null;
        string? lastListBody = null;
        MockHttpMessageHandler handler = new(req =>
        {
            string body = req.Content is not null ? req.Content.ReadAsStringAsync().GetAwaiter().GetResult() : string.Empty;
            if (req.RequestUri!.AbsolutePath == AdapterConsts.PATH_CREATE_CONVERSATION)
            {
                createConversationCalls++;
                lastCreateBody = body;
                return JsonResponse(HttpStatusCode.OK, """{"conversation":{"id":"ag-conv-wfd-1"}}""");
            }

            if (req.RequestUri.AbsolutePath == AdapterConsts.PATH_LIST_CONVERSATIONS)
            {
                lastListBody = body;
                return JsonResponse(HttpStatusCode.OK, """{"conversations":[{"id":"ag-conv-wfd-1"}]}""");
            }

            return JsonResponse(HttpStatusCode.OK, "{}");
        });

        using HttpClient httpClient = new(handler);
        AntigravityConnectionStore connStore = new(Path.Combine(_tempRoot, "ag-conn.json"));
        AntigravityHarnessAdapter adapter = new(connStore, httpClient);

        AdapterLaunchRequest CreateDelegationReq(string workingDir, string? repoId = "agentboard-cbd9f2c7") => new()
        {
            OwnerKind = LaunchOwnerKind.Delegation,
            Delegation = new DelegationLaunchContext
            {
                RunId = "wfd_ag_01",
                RootRunId = "wfd_ag_root",
                DelegationDepth = 1,
                RepoId = repoId,
                WorkingDirectory = workingDir
            },
            SessionTitle = "[WFD:wfd_ag_01] explore",
            Prompt = "Read-only exploration.",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = targetRepo,
            WorktreePath = workingDir,
            ModelOverride = "flash",
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli,
            RepositoryId = repoId
        };

        // 1) 活跃 LS 绑定其他仓库路径 -> 抛 ANTIGRAVITY_REPO_MISMATCH，零 RPC 盲启，且非瞬时故障
        connStore.Update("127.0.0.1:52999", "csrf-ag", projectId: otherRepo);
        AdapterLaunchDegradedException mismatchEx = await Assert.ThrowsAsync<AdapterLaunchDegradedException>(
            () => adapter.LaunchSessionAsync(CreateDelegationReq(targetRepo), CancellationToken.None));
        Assert.Equal(AdapterConsts.ERROR_ANTIGRAVITY_REPO_MISMATCH, mismatchEx.ErrorCode);
        Assert.Equal(0, createConversationCalls);
        Assert.False(TransientHarnessFailureClassifier.IsTransient(mismatchEx, adapter));

        // 2) 活跃 LS 未上报 ProjectId -> 同样 Fail-Closed 抛出 ANTIGRAVITY_REPO_MISMATCH
        connStore.Clear(deletePersistedFile: true, preserveLastKnownProject: false);
        connStore.Update("127.0.0.1:52999", "csrf-ag", projectId: "");
        AdapterLaunchDegradedException emptyProjEx = await Assert.ThrowsAsync<AdapterLaunchDegradedException>(
            () => adapter.LaunchSessionAsync(CreateDelegationReq(targetRepo), CancellationToken.None));
        Assert.Equal(AdapterConsts.ERROR_ANTIGRAVITY_REPO_MISMATCH, emptyProjEx.ErrorCode);
        Assert.Equal(0, createConversationCalls);

        // 3) 活跃 LS 绑定目标仓名，但目标工作目录是仓外共享 ro-worktree -> Antigravity 无法切目录，拒启并返回 ANTIGRAVITY_REPO_MISMATCH
        connStore.Update("127.0.0.1:52999", "csrf-ag", projectId: "AgentBoard");
        AdapterLaunchDegradedException roWorktreeEx = await Assert.ThrowsAsync<AdapterLaunchDegradedException>(
            () => adapter.LaunchSessionAsync(CreateDelegationReq(roWorktree), CancellationToken.None));
        Assert.Equal(AdapterConsts.ERROR_ANTIGRAVITY_REPO_MISMATCH, roWorktreeEx.ErrorCode);
        Assert.Equal(0, createConversationCalls);

        // 4) 活跃 LS ProjectId 与目标目录一致（精确路径）-> 正常启动并自动附带 wfd-* 标签
        connStore.Update("127.0.0.1:52999", "csrf-ag", projectId: targetRepo);
        AdapterLaunchResult launched = await adapter.LaunchSessionAsync(CreateDelegationReq(targetRepo), CancellationToken.None);
        Assert.Equal("ag-conv-wfd-1", launched.SessionId);
        Assert.Equal(1, createConversationCalls);
        Assert.NotNull(lastCreateBody);
        Assert.Contains("wfd-wfd_ag_01", lastCreateBody!, StringComparison.Ordinal);
        Assert.Contains("wfd-root-wfd_ag_root", lastCreateBody!, StringComparison.Ordinal);

        // 5) ListDelegationSessionIdsAsync 按 wfd-<runId> 标签查询
        IReadOnlyList<string> ids = await adapter.ListDelegationSessionIdsAsync("wfd_ag_01", CancellationToken.None);
        Assert.Equal(["ag-conv-wfd-1"], ids);
        Assert.NotNull(lastListBody);
        Assert.Contains("wfd-wfd_ag_01", lastListBody!, StringComparison.Ordinal);
    }

    // 行为: DelegatedWorkflowService 完整接入 5 适配器：Antigravity 跨仓不匹配时自动路由其他可用适配器或诚实降级 caller_driven，且取消/终结时正确归档清理 Paseo 临时工作区
    [Fact]
    public async Task DelegatedWorkflowService_RoutesAroundAntigravityMismatch_DegradesHonestly_AndCleansUpOnCancelAndComplete()
    {
        string targetRepo = Path.Combine(_tempRoot, "TargetRepo");
        string wrongRepo = Path.Combine(_tempRoot, "WrongRepo");
        string userHome = Path.Combine(_tempRoot, "user-home");
        Directory.CreateDirectory(targetRepo);
        Directory.CreateDirectory(wrongRepo);
        SeedReadOnlyWorkflow(userHome, "ro-five-harness");

        ProcessRunner procRunner = new();
        await TestGitHelper.InitRepoAsync(procRunner, targetRepo);
        await File.WriteAllTextAsync(Path.Combine(targetRepo, "README.md"), "# target\n", new UTF8Encoding(false));
        await TestGitHelper.CommitAllAsync(procRunner, targetRepo, "init");

        int agRpcCalls = 0;
        MockHttpMessageHandler agHandler = new(_ =>
        {
            agRpcCalls++;
            return JsonResponse(HttpStatusCode.OK, """{"conversation":{"id":"should-never-happen"}}""");
        });
        using HttpClient agHttp = new(agHandler);
        AntigravityConnectionStore agStore = new(Path.Combine(_tempRoot, "svc-ag.json"));
        agStore.Update("127.0.0.1:53001", "csrf-svc", projectId: wrongRepo);
        AntigravityHarnessAdapter agAdapter = new(agStore, agHttp);

        FakePaseoCliRunner paseoRunner = new(targetRepo);
        PaseoHarnessAdapter paseoAdapter = new(paseoRunner, targetRepo);
        HarnessProbeResult paseoProbe = await paseoAdapter.ProbeAsync(clearOnFailure: false, CancellationToken.None);
        Assert.True(paseoProbe.Connected);

        // 场景 A：指定 antigravity 但跨仓不匹配，注册表中 Paseo 可用 -> 自动路由至 Paseo（managed），0 次 Antigravity 盲启，取消时停止并归档临时工作区
        HarnessAdapterRegistry registryWithFallback = new([agAdapter, paseoAdapter]);
        BoardRepositoryContext repoCtx = CreateRepoContext(targetRepo, registryWithFallback, Enum_WorkspaceIsolationMode.InPlaceBackup);

        DelegatedWorkflowService svcWithFallback = new(
            userHome,
            new DelegatedWorkflowWaitHub(),
            procRunner,
            repoContextResolver: _ => repoCtx,
            adapterRegistry: registryWithFallback);

        DelegatedWorkflowOperationResult routed = await svcWithFallback.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-five-harness",
            RepoId = repoCtx.RepoId,
            AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY,
            Model = "flash"
        });

        Assert.True(routed.Succeeded);
        Assert.Equal(0, agRpcCalls);
        Assert.Equal(DelegatedWorkflowService.DispatchModeManaged, routed.EffectiveDispatchMode);
        Assert.Equal(AdapterConsts.ADAPTER_PASEO, routed.Run!.AdapterName);
        Assert.Equal("agt_1", routed.Run.SessionId);
        Assert.Contains(routed.Diagnostics, d => d.Code == AdapterConsts.ERROR_ANTIGRAVITY_REPO_MISMATCH && d.IsWarning);
        Assert.Equal(1, paseoRunner.WorkspaceCreateCount);

        // 取消运行 -> 触发 Paseo stop + archive + 自动归档临时工作区 + 释放读租约
        IReadOnlyList<string> cancelled = await svcWithFallback.CancelRunAsync(routed.Run.RunId, "test cancel");
        Assert.Contains(routed.Run.RunId, cancelled);
        Assert.Contains("agt_1", paseoRunner.StoppedAgentIds);
        Assert.Contains("agt_1", paseoRunner.ArchivedAgentIds);
        Assert.Contains("wks_wfd_1", paseoRunner.ArchivedWorkspaceIds);
        Assert.False(repoCtx.InPlaceReadLeaseRegistry.HasActiveReaders);

        // 场景 B：正常推进完成（Completed）-> 同样自动归档清理 Paseo 会话与临时工作区
        DelegatedWorkflowOperationResult secondRun = await svcWithFallback.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-five-harness",
            RepoId = repoCtx.RepoId,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            Model = "flash"
        });
        Assert.True(secondRun.Succeeded);
        Assert.Equal("agt_2", secondRun.Run!.SessionId);

        DelegatedWorkflowOperationResult completed = await svcWithFallback.AdvanceStepAsync(secondRun.Run.RunId, new DelegatedWorkflowAdvanceRequest
        {
            StepToken = secondRun.Run.CurrentStepToken!,
            Summary = "done"
        });
        Assert.True(completed.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, completed.Run!.Status);
        Assert.Contains("agt_2", paseoRunner.ArchivedAgentIds);
        Assert.Contains("wks_wfd_2", paseoRunner.ArchivedWorkspaceIds);
        Assert.False(repoCtx.InPlaceReadLeaseRegistry.HasActiveReaders);

        // 场景 C：仅有跨仓不匹配的 Antigravity，启用 CallerDrivenFallback -> 诚实降级 caller_driven_degraded / best_effort
        HarnessAdapterRegistry onlyAgRegistry = new([agAdapter]);
        DelegatedWorkflowService svcDegrade = new(
            userHome,
            new DelegatedWorkflowWaitHub(),
            procRunner,
            repoContextResolver: _ => repoCtx,
            adapterRegistry: onlyAgRegistry);

        DelegatedWorkflowOperationResult degraded = await svcDegrade.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-five-harness",
            RepoId = repoCtx.RepoId,
            AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY,
            CallerDrivenFallback = true
        });
        Assert.True(degraded.Succeeded);
        Assert.Equal(0, agRpcCalls);
        Assert.Equal(DelegatedWorkflowService.DispatchModeCallerDrivenDegraded, degraded.EffectiveDispatchMode);
        Assert.Equal(DelegatedWorkflowService.IsolationBestEffort, degraded.IsolationGuarantee);
        Assert.Contains(degraded.Diagnostics, d => d.Code == AdapterConsts.ERROR_ANTIGRAVITY_REPO_MISMATCH && d.IsWarning);
        Assert.Contains(degraded.Diagnostics, d => d.Code == "DELEGATED_CALLER_DRIVEN_DEGRADED" && d.IsWarning);
        Assert.NotNull(degraded.CurrentPrompt);
        await svcDegrade.CancelRunAsync(degraded.Run!.RunId, "cleanup");
        Assert.False(repoCtx.InPlaceReadLeaseRegistry.HasActiveReaders);

        // 场景 D：仅有跨仓不匹配的 Antigravity 且禁用 CallerDrivenFallback -> 抛出 ANTIGRAVITY_REPO_MISMATCH 且自动释放读租约与运行状态
        GovernanceGateException gateEx = await Assert.ThrowsAsync<GovernanceGateException>(
            () => svcDegrade.StartDelegationAsync(new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "global:ro-five-harness",
                RepoId = repoCtx.RepoId,
                AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY,
                CallerDrivenFallback = false
            }));
        Assert.Equal(AdapterConsts.ERROR_ANTIGRAVITY_REPO_MISMATCH, gateEx.Code);
        Assert.Equal(0, agRpcCalls);
        Assert.False(repoCtx.InPlaceReadLeaseRegistry.HasActiveReaders);
        Assert.Empty(svcDegrade.ListRuns(activeOnly: true));
    }

    private BoardRepositoryContext CreateRepoContext(
        string repoDir,
        HarnessAdapterRegistry registry,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string dataDir = Path.Combine(_tempRoot, $"data-{Guid.NewGuid():N}");
        string worktreeRoot = Path.Combine(_tempRoot, $"wt-{Guid.NewGuid():N}");
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(worktreeRoot);

        string repoId = $"repo-{Guid.NewGuid():N}"[..12];
        BoardProjectConfig config = new()
        {
            RepositoryId = repoId,
            RepositoryName = Path.GetFileName(repoDir),
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = worktreeRoot,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = isolationMode,
            DefaultAdapter = AdapterConsts.ADAPTER_PASEO,
            DefaultModel = "flash"
        };

        RegisteredRepositoryEntry reg = new()
        {
            Id = repoId,
            Name = config.RepositoryName,
            Path = repoDir
        };

        BoardRepositoryContext ctx = new(
            reg,
            config,
            new BoardChangeNotifier(),
            registry,
            new ProcessRunner(),
            performancePlanService: null,
            loggerFactory: NullLoggerFactory.Instance,
            userHomeDirectory: Path.Combine(_tempRoot, $"ctx-home-{repoId}"));
        _asyncDisposables.Add(ctx);
        return ctx;
    }

    private static void SeedReadOnlyWorkflow(string userHome, string bareId)
    {
        string workflowsDir = Path.Combine(userHome, "workflows");
        Directory.CreateDirectory(workflowsDir);
        string yaml = $"""
            schemaVersion: 1
            id: {bareId}
            kind: workflow
            name: Five-Harness Delegated ({bareId})
            entry: explore
            steps:
              - id: explore
                kind: agent
                workspace: read_only
                prompt: "Inspect codebase read-only."
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """;
        File.WriteAllText(Path.Combine(workflowsDir, $"{bareId}.yaml"), yaml, new UTF8Encoding(false));
    }

    private static string CreateDelegationEnvCaptureScript(string directory, string baseName, string captureFile)
    {
        Directory.CreateDirectory(directory);
        string tmpFile = $"{captureFile}.tmp";

        if (OperatingSystem.IsWindows())
        {
            string path = Path.Combine(directory, $"{baseName}.cmd");
            StringBuilder sb = new();
            sb.Append("@echo off\r\n");
            sb.Append($">\"{tmpFile}\" echo TASK=%AGENTBOARD_TASK_ID%\r\n");
            sb.Append($">>\"{tmpFile}\" echo WFD_RUN=%AGENTBOARD_WORKFLOW_RUN_ID%\r\n");
            sb.Append($">>\"{tmpFile}\" echo WFD_ROOT=%AGENTBOARD_ROOT_RUN_ID%\r\n");
            sb.Append($">>\"{tmpFile}\" echo WFD_PARENT=%AGENTBOARD_PARENT_RUN_ID%\r\n");
            sb.Append($">>\"{tmpFile}\" echo WFD_DEPTH=%AGENTBOARD_DELEGATION_DEPTH%\r\n");
            sb.Append($">>\"{tmpFile}\" echo REPO=%AGENTBOARD_REPO_ID%\r\n");
            sb.Append($">>\"{tmpFile}\" echo SID=%AGENTBOARD_SESSION_ID%\r\n");
            sb.Append($">>\"{tmpFile}\" echo ARGS=%*\r\n");
            sb.Append($">>\"{tmpFile}\" echo {TestCliStubHelper.DEFAULT_END_MARKER}\r\n");
            // 排空 stdin 直到父进程 WriteUtf8PromptToStdinAsync 写完并关闭管道，防止 2 核 Windows CI 下子进程早退引发 IOException（The pipe is being closed）
            sb.Append("findstr \"^\" >nul 2>nul\r\n");
            sb.Append($"move /Y \"{tmpFile}\" \"{captureFile}\" >nul\r\n");
            sb.Append("exit /b 0\r\n");
            File.WriteAllText(path, sb.ToString(), Encoding.ASCII);
            return path;
        }
        else
        {
            string path = Path.Combine(directory, $"{baseName}.sh");
            StringBuilder sb = new();
            sb.Append("#!/bin/sh\n");
            sb.Append($"printf 'TASK=%s\\nWFD_RUN=%s\\nWFD_ROOT=%s\\nWFD_PARENT=%s\\nWFD_DEPTH=%s\\nREPO=%s\\nSID=%s\\nARGS=%s\\n{TestCliStubHelper.DEFAULT_END_MARKER}\\n' \"$AGENTBOARD_TASK_ID\" \"$AGENTBOARD_WORKFLOW_RUN_ID\" \"$AGENTBOARD_ROOT_RUN_ID\" \"$AGENTBOARD_PARENT_RUN_ID\" \"$AGENTBOARD_DELEGATION_DEPTH\" \"$AGENTBOARD_REPO_ID\" \"$AGENTBOARD_SESSION_ID\" \"$*\" > \"{tmpFile}\"\n");
            sb.Append("[ ! -t 0 ] && cat > /dev/null\n");
            sb.Append($"mv -f \"{tmpFile}\" \"{captureFile}\"\n");
            sb.Append("exit 0\n");
            File.WriteAllText(path, sb.ToString(), new UTF8Encoding(false));
            File.SetUnixFileMode(path, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
            return path;
        }
    }

    private static string CreateShortSleeperStubScript(string directory, string baseName)
    {
        Directory.CreateDirectory(directory);
        if (OperatingSystem.IsWindows())
        {
            string path = Path.Combine(directory, $"{baseName}.cmd");
            File.WriteAllText(path, "@echo off\r\nping -n 30 127.0.0.1 >nul\r\nexit /b 0\r\n", Encoding.ASCII);
            return path;
        }
        else
        {
            string path = Path.Combine(directory, $"{baseName}.sh");
            File.WriteAllText(path, "#!/bin/sh\nsleep 30\nexit 0\n", new UTF8Encoding(false));
            File.SetUnixFileMode(path, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
            return path;
        }
    }

    private static HttpResponseMessage JsonResponse(HttpStatusCode statusCode, string json)
    {
        return new HttpResponseMessage(statusCode)
        {
            Content = new StringContent(json, Encoding.UTF8, "application/json")
        };
    }

    private sealed class MockHttpMessageHandler : HttpMessageHandler
    {
        private readonly Func<HttpRequestMessage, HttpResponseMessage> _responder;

        public MockHttpMessageHandler(Func<HttpRequestMessage, HttpResponseMessage> responder)
        {
            _responder = responder;
        }

        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            return Task.FromResult(_responder(request));
        }
    }

    private sealed class SingleHandlerHttpClientFactory : IHttpClientFactory
    {
        private readonly HttpClient _client;

        public SingleHandlerHttpClientFactory(HttpMessageHandler handler)
        {
            _client = new HttpClient(handler, disposeHandler: false);
        }

        public HttpClient CreateClient(string name) => _client;
    }

    private sealed class FakePaseoCliRunner : IPaseoCliRunner
    {
        private readonly string _repoRoot;
        private readonly Lock _lock = new();
        private int _workspaceSeq;
        private int _agentSeq;
        private readonly List<(string Id, string Title, string Path, bool Archived)> _workspaces = [];
        private readonly List<(string Id, string WorkspaceId, Dictionary<string, string> Labels, bool Archived)> _agents = [];

        public FakePaseoCliRunner(string repoRoot)
        {
            _repoRoot = repoRoot;
        }

        public bool IsCliInstalled => true;
        public bool SupportsDirectMultiLineArgs => true;
        public string? ResolvedCliPath => "paseo";
        public List<IReadOnlyList<string>> RunInvocations { get; } = [];
        public List<string> CreatedWorkspaceTitles { get; } = [];
        public List<string> StoppedAgentIds { get; } = [];
        public List<string> ArchivedAgentIds { get; } = [];
        public List<string> ArchivedWorkspaceIds { get; } = [];
        public int WorkspaceCreateCount => CreatedWorkspaceTitles.Count;

        public Task<PaseoCliResult> RunAsync(IReadOnlyList<string> args, string? workingDirectory, CancellationToken cancellationToken)
        {
            lock (_lock)
            {
                if (args.Count >= 2 && args[0] == "daemon" && args[1] == "status")
                {
                    return Task.FromResult(new PaseoCliResult(0, """{"localDaemon":"ready","listen":"127.0.0.1:49000"}""", string.Empty));
                }

                if (args.Count >= 2 && args[0] == "project" && args[1] == "ls")
                {
                    string escapedPath = _repoRoot.Replace("\\", "\\\\");
                    return Task.FromResult(new PaseoCliResult(0, $$"""{"projects":[{"projectId":"prj_target","path":"{{escapedPath}}"}]}""", string.Empty));
                }

                if (args.Count >= 2 && args[0] == "workspace" && args[1] == "ls")
                {
                    var items = _workspaces.Select(w => new
                    {
                        workspaceId = w.Id,
                        title = w.Title,
                        path = w.Path,
                        archived = w.Archived
                    });
                    string json = JsonSerializer.Serialize(new { workspaces = items });
                    return Task.FromResult(new PaseoCliResult(0, json, string.Empty));
                }

                if (args.Count >= 2 && args[0] == "workspace" && args[1] == "create")
                {
                    string title = GetFlagValue(args, "--title") ?? string.Empty;
                    string path = GetFlagValue(args, "--path") ?? _repoRoot;
                    string wsId = $"wks_wfd_{++_workspaceSeq}";
                    _workspaces.Add((wsId, title, path, false));
                    CreatedWorkspaceTitles.Add(title);
                    return Task.FromResult(new PaseoCliResult(0, $$"""{"workspaceId":"{{wsId}}"}""", string.Empty));
                }

                if (args.Count >= 3 && args[0] == "workspace" && args[1] == "archive")
                {
                    string wsId = args[2];
                    int idx = _workspaces.FindIndex(w => string.Equals(w.Id, wsId, StringComparison.OrdinalIgnoreCase));
                    if (idx >= 0)
                    {
                        var cur = _workspaces[idx];
                        _workspaces[idx] = (cur.Id, cur.Title, cur.Path, true);
                    }
                    ArchivedWorkspaceIds.Add(wsId);
                    return Task.FromResult(new PaseoCliResult(0, """{"archived":true}""", string.Empty));
                }

                if (args.Count >= 1 && args[0] == "run")
                {
                    RunInvocations.Add(args.ToList());
                    string wsId = GetFlagValue(args, "--workspace") ?? string.Empty;
                    Dictionary<string, string> labels = new(StringComparer.OrdinalIgnoreCase);
                    for (int i = 0; i < args.Count - 1; i++)
                    {
                        if (args[i] == "--label")
                        {
                            string kv = args[i + 1];
                            int eq = kv.IndexOf('=');
                            if (eq > 0)
                            {
                                labels[kv[..eq]] = kv[(eq + 1)..];
                            }
                        }
                    }

                    string agentId = $"agt_{++_agentSeq}";
                    _agents.Add((agentId, wsId, labels, false));
                    return Task.FromResult(new PaseoCliResult(0, $$"""{"agentId":"{{agentId}}"}""", string.Empty));
                }

                if (args.Count >= 1 && args[0] == "ls")
                {
                    string? labelFilter = GetFlagValue(args, "--label");
                    IEnumerable<(string Id, string WorkspaceId, Dictionary<string, string> Labels, bool Archived)> matched = _agents;
                    if (!string.IsNullOrWhiteSpace(labelFilter))
                    {
                        int eq = labelFilter.IndexOf('=');
                        if (eq > 0)
                        {
                            string k = labelFilter[..eq];
                            string v = labelFilter[(eq + 1)..];
                            matched = matched.Where(a => a.Labels.TryGetValue(k, out string? av) && string.Equals(av, v, StringComparison.OrdinalIgnoreCase));
                        }
                    }

                    var items = matched.Select(a => new
                    {
                        id = a.Id,
                        workspaceId = a.WorkspaceId,
                        archived = a.Archived
                    });
                    return Task.FromResult(new PaseoCliResult(0, JsonSerializer.Serialize(new { agents = items }), string.Empty));
                }

                if (args.Count >= 2 && args[0] == "stop")
                {
                    StoppedAgentIds.Add(args[1]);
                    return Task.FromResult(new PaseoCliResult(0, """{"stopped":true}""", string.Empty));
                }

                if (args.Count >= 2 && args[0] == "archive")
                {
                    string agentId = args[1];
                    int idx = _agents.FindIndex(a => string.Equals(a.Id, agentId, StringComparison.OrdinalIgnoreCase));
                    if (idx >= 0)
                    {
                        var cur = _agents[idx];
                        _agents[idx] = (cur.Id, cur.WorkspaceId, cur.Labels, true);
                    }
                    ArchivedAgentIds.Add(agentId);
                    return Task.FromResult(new PaseoCliResult(0, """{"archived":true}""", string.Empty));
                }

                return Task.FromResult(new PaseoCliResult(0, "{}", string.Empty));
            }
        }

        private static string? GetFlagValue(IReadOnlyList<string> args, string flag)
        {
            for (int i = 0; i < args.Count - 1; i++)
            {
                if (string.Equals(args[i], flag, StringComparison.Ordinal))
                {
                    return args[i + 1];
                }
            }

            return null;
        }
    }
}
