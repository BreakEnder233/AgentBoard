using System.Diagnostics;
using System.Globalization;
using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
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

/// <summary>
/// 阿拉克涅“诚实回滚”全 6 种 VCS/隔离模式防误伤保护测试：
/// 覆盖 Git(Worktree/InPlaceBackup)、SVN(Isolated/InPlaceBackup)、Directory(Isolated/InPlaceBackup)
/// 以及 HTTP / MCP / CLI 三端 409 WORKSPACE_DIVERGED、--expected-fingerprint、--if-revision 与 --force 审计闭环。
/// </summary>
public sealed class VcsCheckpointDivergenceGuardTests : IDisposable
{
    private readonly string _rootDir;
    private readonly ProcessRunner _processRunner = new();

    public VcsCheckpointDivergenceGuardTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), $"ab-cp-div-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_rootDir);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_rootDir))
            {
                ClearAllReadOnly(_rootDir);
                Directory.Delete(_rootDir, recursive: true);
            }
        }
        catch
        {
            // 忽略测试临时目录释放竞态。
        }
    }

    // 行为: 全 6 种 VCS/隔离模式（Git Worktree/InPlaceBackup、SVN Isolated/InPlaceBackup、Directory Isolated/InPlaceBackup）在存在人工分叉修改时默认拒绝回滚（WORKSPACE_DIVERGED 且人工编辑字节级 100% 保留），显式预期指纹与 force=true 均按契约工作并原子更新 index.json 指纹
    [Theory]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task AllSixVcsModes_BlockDivergedRollbackWithBytePreservation_AndSupportExpectedFingerprintAndForce(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string caseTag = $"{vcsKind}-{isolationMode}".ToLowerInvariant();
        string repoDir = Path.Combine(_rootDir, $"repo-{caseTag}");
        string dataDir = Path.Combine(_rootDir, $"data-{caseTag}");
        string wtDir = Path.Combine(_rootDir, $"wt-{caseTag}");

        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        File.WriteAllText(Path.Combine(repoDir, "src", "app.txt"), "base-app\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(repoDir, "src", "human.txt"), "base-human\n", TestGitHelper.Utf8NoBom);

        if (vcsKind == Enum_VcsKind.Git)
        {
            await TestGitHelper.InitRepoAsync(_processRunner, repoDir, defaultBranch: "main");
            await TestGitHelper.CommitAllAsync(_processRunner, repoDir, "initial");
        }

        BoardProjectConfig config = new()
        {
            RepositoryName = $"Div-{caseTag}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            VcsKind = vcsKind,
            WorkspaceIsolationMode = isolationMode
        };

        FakeSvnCliRunner? fakeSvn = vcsKind == Enum_VcsKind.Svn ? new FakeSvnCliRunner() : null;
        IVcsWorkspaceProvider provider = vcsKind switch
        {
            Enum_VcsKind.Git => new GitVcsWorkspaceProvider(new GitWorkspaceManager(config, _processRunner), config, _processRunner),
            Enum_VcsKind.Svn => new SvnWorkspaceProvider(config, fakeSvn!),
            Enum_VcsKind.Directory => new DirectorySnapshotWorkspaceProvider(config),
            _ => throw new NotSupportedException()
        };

        try
        {
            TaskItem task = new()
            {
                Id = 500 + (int)vcsKind * 10 + (int)isolationMode,
                Title = $"Divergence Guard {caseTag}",
                AllowedScopes = ["src/"]
            };

            VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
            Assert.Equal(isolationMode == Enum_WorkspaceIsolationMode.InPlaceBackup, lease.IsInPlace);
            task.BranchName = lease.BranchName;
            task.WorktreePath = lease.WorkspacePath;
            task.BaselineCommitHash = lease.BaselineId;

            string workDir = task.WorktreePath!;
            string appPath = Path.Combine(workDir, "src", "app.txt");
            string humanPath = Path.Combine(workDir, "src", "human.txt");
            string humanNewPath = Path.Combine(workDir, "src", "manual-note.txt");

            // 1) 保存 cp1 与 cp2，验证 index.json 记录了 LastTrackedWorkspaceFingerprint / LastTrackedFiles / LastTrackedCheckpointId
            File.WriteAllText(appPath, "round-1-content\n", TestGitHelper.Utf8NoBom);
            if (fakeSvn is not null) fakeSvn.DirtyStatuses["src/app.txt"] = 'M';
            VcsCheckpointInfo cp1 = await provider.SaveCheckpointAsync(task, "cp-1", CancellationToken.None);
            Assert.Equal(cp1.Fingerprint, await provider.ComputeWorkspaceFingerprintAsync(task, CancellationToken.None));

            File.WriteAllText(appPath, "round-2-content\n", TestGitHelper.Utf8NoBom);
            VcsCheckpointInfo cp2 = await provider.SaveCheckpointAsync(task, "cp-2", CancellationToken.None);
            Assert.Equal(cp2.Fingerprint, await provider.ComputeWorkspaceFingerprintAsync(task, CancellationToken.None));

            string indexPath = Path.Combine(
                dataDir,
                "vcs-snapshots",
                $"{vcsKind.ToString().ToLowerInvariant()}-task-{task.Id}",
                "checkpoints",
                "index.json");
            Assert.True(File.Exists(indexPath));
            using (JsonDocument idxDoc = JsonDocument.Parse(File.ReadAllText(indexPath, Encoding.UTF8)))
            {
                Assert.Equal(cp2.CheckpointId, idxDoc.RootElement.GetProperty("lastTrackedCheckpointId").GetString());
                Assert.Equal(cp2.Fingerprint, idxDoc.RootElement.GetProperty("lastTrackedWorkspaceFingerprint").GetString());
                Assert.True(idxDoc.RootElement.GetProperty("lastTrackedFiles").TryGetProperty("src/app.txt", out _));
            }

            // 2) 无分叉时从 cp2 直接无 force 回滚到 cp1 应直接放行并更新 tracked 指纹到 cp1
            VcsCheckpointRollbackResult cleanRollback = await provider.RollbackToCheckpointAsync(task, cp1.CheckpointId, CancellationToken.None);
            Assert.True(cleanRollback.Succeeded, cleanRollback.ErrorMessage);
            Assert.False(cleanRollback.DivergenceBlocked);
            Assert.Empty(cleanRollback.DivergedFiles);
            Assert.Equal("round-1-content\n", File.ReadAllText(appPath, Encoding.UTF8));
            Assert.Equal(cp1.Fingerprint, await provider.ComputeWorkspaceFingerprintAsync(task, CancellationToken.None));

            using (JsonDocument idxAfterClean = JsonDocument.Parse(File.ReadAllText(indexPath, Encoding.UTF8)))
            {
                Assert.Equal(cp1.CheckpointId, idxAfterClean.RootElement.GetProperty("lastTrackedCheckpointId").GetString());
                Assert.Equal(cp1.Fingerprint, idxAfterClean.RootElement.GetProperty("lastTrackedWorkspaceFingerprint").GetString());
            }

            // 3) 模拟人类手工编辑（修改已有文件 + 新建未跟踪手补文件，含非 ASCII 字节验证 100% 字节级保留）
            byte[] humanEditBytes = Encoding.UTF8.GetBytes("human-handcrafted-fix-不可覆盖\r\nline-2\n");
            byte[] humanNewBytes = Encoding.UTF8.GetBytes("human-added-file-保留原样\n\0binary-tail");
            File.WriteAllBytes(humanPath, humanEditBytes);
            File.WriteAllBytes(humanNewPath, humanNewBytes);
            if (fakeSvn is not null)
            {
                fakeSvn.DirtyStatuses["src/human.txt"] = 'M';
                fakeSvn.DirtyStatuses["src/manual-note.txt"] = '?';
            }

            string divergedFp = await provider.ComputeWorkspaceFingerprintAsync(task, CancellationToken.None);
            Assert.NotEqual(cp1.Fingerprint, divergedFp);

            // 4) 默认回滚（Force=false）必须被 WORKSPACE_DIVERGED 拦截，列出完整分叉清单且 100% 保留人工字节
            VcsCheckpointRollbackResult blocked = await provider.RollbackToCheckpointAsync(task, cp1.CheckpointId, CancellationToken.None);
            Assert.False(blocked.Succeeded);
            Assert.True(blocked.DivergenceBlocked);
            Assert.Equal(CliErrorCodes.WORKSPACE_DIVERGED, blocked.ErrorCode);
            Assert.Equal(cp1.Fingerprint, blocked.ExpectedWorkspaceFingerprint);
            Assert.Equal(divergedFp, blocked.CurrentWorkspaceFingerprint);
            Assert.Contains("src/human.txt", blocked.DivergedFiles);
            Assert.Contains("src/manual-note.txt", blocked.DivergedFiles);

            // 字节级 100% 保留断言
            Assert.Equal(humanEditBytes, File.ReadAllBytes(humanPath));
            Assert.Equal(humanNewBytes, File.ReadAllBytes(humanNewPath));
            Assert.Equal("round-1-content\n", File.ReadAllText(appPath, Encoding.UTF8));

            // 5) 传入过期的 ExpectedWorkspaceFingerprint 仍被 WORKSPACE_DIVERGED 拦截且零写入
            VcsCheckpointRollbackResult staleExpectedBlocked = await provider.RollbackToCheckpointAsync(
                task,
                cp1.CheckpointId,
                new VcsCheckpointRollbackOptions
                {
                    Force = false,
                    ExpectedWorkspaceFingerprint = "0000000000000000000000000000000000000000000000000000000000000000"
                },
                CancellationToken.None);
            Assert.False(staleExpectedBlocked.Succeeded);
            Assert.True(staleExpectedBlocked.DivergenceBlocked);
            Assert.Equal(CliErrorCodes.WORKSPACE_DIVERGED, staleExpectedBlocked.ErrorCode);
            Assert.Equal(humanEditBytes, File.ReadAllBytes(humanPath));
            Assert.Equal(humanNewBytes, File.ReadAllBytes(humanNewPath));

            // 6) 传入与当前实测一致的 ExpectedWorkspaceFingerprint 显式确认当前现场后放行回滚
            VcsCheckpointRollbackResult matchedExpectedOk = await provider.RollbackToCheckpointAsync(
                task,
                cp2.CheckpointId,
                new VcsCheckpointRollbackOptions
                {
                    Force = false,
                    ExpectedWorkspaceFingerprint = divergedFp
                },
                CancellationToken.None);
            Assert.True(matchedExpectedOk.Succeeded, matchedExpectedOk.ErrorMessage);
            Assert.False(matchedExpectedOk.DivergenceBlocked);
            Assert.Equal("round-2-content\n", File.ReadAllText(appPath, Encoding.UTF8));
            Assert.Equal("base-human\n", File.ReadAllText(humanPath, Encoding.UTF8));
            Assert.False(File.Exists(humanNewPath));
            Assert.Equal(cp2.Fingerprint, await provider.ComputeWorkspaceFingerprintAsync(task, CancellationToken.None));

            // 7) 再次引入人工编辑后传入 Force=true 强制回滚到 cp1，验证无损回滚并原子更新 tracked 指纹
            File.WriteAllBytes(humanPath, humanEditBytes);
            File.WriteAllBytes(humanNewPath, humanNewBytes);
            if (fakeSvn is not null)
            {
                fakeSvn.DirtyStatuses["src/human.txt"] = 'M';
                fakeSvn.DirtyStatuses["src/manual-note.txt"] = '?';
            }

            VcsCheckpointRollbackResult forcedOk = await provider.RollbackToCheckpointAsync(
                task,
                cp1.CheckpointId,
                new VcsCheckpointRollbackOptions { Force = true },
                CancellationToken.None);
            Assert.True(forcedOk.Succeeded, forcedOk.ErrorMessage);
            Assert.False(forcedOk.DivergenceBlocked);
            Assert.Contains("src/human.txt", forcedOk.DivergedFiles);
            Assert.Contains("src/manual-note.txt", forcedOk.DivergedFiles);
            Assert.Equal("round-1-content\n", File.ReadAllText(appPath, Encoding.UTF8));
            Assert.Equal("base-human\n", File.ReadAllText(humanPath, Encoding.UTF8));
            Assert.False(File.Exists(humanNewPath));
            Assert.Equal(cp1.Fingerprint, await provider.ComputeWorkspaceFingerprintAsync(task, CancellationToken.None));

            using (JsonDocument idxAfterForce = JsonDocument.Parse(File.ReadAllText(indexPath, Encoding.UTF8)))
            {
                Assert.Equal(cp1.CheckpointId, idxAfterForce.RootElement.GetProperty("lastTrackedCheckpointId").GetString());
                Assert.Equal(cp1.Fingerprint, idxAfterForce.RootElement.GetProperty("lastTrackedWorkspaceFingerprint").GetString());
            }

            await provider.ReleaseIsolationAsync(task, deleteBranch: vcsKind == Enum_VcsKind.Git, CancellationToken.None);
        }
        finally
        {
            if (provider is IDisposable disposable)
            {
                disposable.Dispose();
            }
        }
    }

    // 行为: HTTP / MCP / CLI 三端打通 checkpoint rollback 分叉保护：遇人工修改统一返回 HTTP 409、CLI 退出码 4、WORKSPACE_DIVERGED 与 divergedFiles 且保留人工编辑；支持 --if-revision / expectedRevision 返回 409 STALE_REVISION；传入 --force / force=true 后成功回滚并记录审计事件
    [Fact]
    public async Task CheckpointRollback_DivergenceGuard_HttpMcpCli_EndToEnd_WithAuditAndStaleRevision()
    {
        string userHome = Path.Combine(_rootDir, "e2e-home");
        string repoPath = Path.Combine(_rootDir, "e2e-repo");
        Directory.CreateDirectory(Path.Combine(repoPath, "src"));
        await TestGitHelper.InitRepoAsync(_processRunner, repoPath, defaultBranch: "main");
        File.WriteAllText(Path.Combine(repoPath, "src", "main.txt"), "v0\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(repoPath, "src", "manual.txt"), "manual-v0\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_processRunner, repoPath, "init");

        await using DivergenceTestHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "DivergenceE2E",
            vcsKind: Enum_VcsKind.Git,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);
        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "E2E 诚实回滚验证工单",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            PublishImmediately = false
        });
        VcsWorkspaceLease lease = await ctx.VcsProvider.IsolateAsync(task, CancellationToken.None);
        ctx.BoardService.BindWorktreeLocation(task.Id, lease.BranchName ?? string.Empty, lease.WorkspacePath, lease.BaselineId);
        task = ctx.BoardService.GetTaskDetail(task.Id)!.Task;

        string mainFile = Path.Combine(task.WorktreePath!, "src", "main.txt");
        string manualFile = Path.Combine(task.WorktreePath!, "src", "manual.txt");

        // 1) 保存 cp1
        File.WriteAllText(mainFile, "v1\n", TestGitHelper.Utf8NoBom);
        VcsCheckpointInfo cp1 = await ctx.VcsProvider.SaveCheckpointAsync(task, "cp-e2e-1", CancellationToken.None);

        // 2) 人工修改 manual.txt（未保存检查点）
        byte[] humanBytes = Encoding.UTF8.GetBytes("human-edited-precious-code\n");
        File.WriteAllBytes(manualFile, humanBytes);

        // 2a) HTTP GET /api/tasks/{id}/checkpoints/fingerprint 返回当前指纹（与 cp1 不同）
        string liveFp;
        using (HttpResponseMessage fpResp = await host.Client.GetAsync(
            $"/api/tasks/{task.Id}/checkpoints/fingerprint?repoId={Uri.EscapeDataString(repo.Id)}"))
        {
            Assert.Equal(HttpStatusCode.OK, fpResp.StatusCode);
            using JsonDocument fpDoc = JsonDocument.Parse(await fpResp.Content.ReadAsStringAsync());
            liveFp = fpDoc.RootElement.GetProperty("workspaceFingerprint").GetString()!;
            Assert.NotEqual(cp1.Fingerprint, liveFp);
        }

        // 2b) HTTP POST /api/tasks/{id}/checkpoints/rollback（默认 force=false）-> 409 WORKSPACE_DIVERGED + 保留字节
        using (HttpResponseMessage httpBlocked = await host.Client.PostAsync(
            $"/api/tasks/{task.Id}/checkpoints/rollback?repoId={Uri.EscapeDataString(repo.Id)}",
            new StringContent(JsonSerializer.Serialize(new { checkpointId = cp1.CheckpointId }), Encoding.UTF8, "application/json")))
        {
            string body = await httpBlocked.Content.ReadAsStringAsync();
            Assert.Equal(HttpStatusCode.Conflict, httpBlocked.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(body);
            Assert.Equal(CliErrorCodes.WORKSPACE_DIVERGED, doc.RootElement.GetProperty("code").GetString());
            Assert.True(doc.RootElement.GetProperty("divergenceBlocked").GetBoolean());
            Assert.Equal(cp1.Fingerprint, doc.RootElement.GetProperty("expectedFingerprint").GetString());
            Assert.Equal(liveFp, doc.RootElement.GetProperty("currentFingerprint").GetString());
            Assert.Contains(
                doc.RootElement.GetProperty("divergedFiles").EnumerateArray().Select(e => e.GetString()),
                p => p == "src/manual.txt");
        }
        Assert.Equal(humanBytes, File.ReadAllBytes(manualFile));

        // 2c) HTTP 传过期 expectedRevision -> 409 STALE_REVISION
        using (HttpResponseMessage staleHttp = await host.Client.PostAsync(
            $"/api/tasks/{task.Id}/checkpoints/rollback?repoId={Uri.EscapeDataString(repo.Id)}",
            new StringContent(JsonSerializer.Serialize(new
            {
                checkpointId = cp1.CheckpointId,
                force = true,
                expectedRevision = task.Revision + 99
            }), Encoding.UTF8, "application/json")))
        {
            string body = await staleHttp.Content.ReadAsStringAsync();
            Assert.Equal(HttpStatusCode.Conflict, staleHttp.StatusCode);
            Assert.Contains(CliErrorCodes.STALE_REVISION, body, StringComparison.Ordinal);
        }
        Assert.Equal(humanBytes, File.ReadAllBytes(manualFile));

        // 2d) MCP board_manage_checkpoints(action="rollback") 默认被 409 WORKSPACE_DIVERGED 拦截
        ToolInvocationResult mcpBlocked = await host.Dispatcher.InvokeToolAsync(
            "board_manage_checkpoints",
            JsonSerializer.SerializeToElement(new { action = "rollback", taskId = task.Id, checkpointId = cp1.CheckpointId }),
            new ToolInvocationContext(ToolInvocationChannel.Mcp, ExplicitRepoId: repo.Id),
            CancellationToken.None);
        Assert.False(mcpBlocked.Ok);
        Assert.Equal(StatusCodes.Status409Conflict, mcpBlocked.SuggestedHttpStatusCode);
        Assert.Equal(CliErrorCodes.WORKSPACE_DIVERGED, mcpBlocked.ErrorCode);
        Assert.NotNull(mcpBlocked.ErrorDetails);
        Assert.Contains("src/manual.txt", JsonSerializer.Serialize(mcpBlocked.ErrorDetails), StringComparison.Ordinal);
        Assert.Equal(humanBytes, File.ReadAllBytes(manualFile));

        // 2e) CLI: agentboard checkpoint rollback <taskId> <cpId> -> 退出码 4 + WORKSPACE_DIVERGED + 保留字节
        CliRunResult cliBlocked = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "--repo", repo.Id,
                "checkpoint", "rollback",
                task.Id.ToString(CultureInfo.InvariantCulture),
                cp1.CheckpointId
            ],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.ConflictOrGovernanceGate, cliBlocked.ExitCode);
        string cliBlockedPayload = !string.IsNullOrWhiteSpace(cliBlocked.StdErr) ? cliBlocked.StdErr : cliBlocked.StdOut;
        using (JsonDocument cliDoc = JsonDocument.Parse(cliBlockedPayload))
        {
            Assert.False(cliDoc.RootElement.GetProperty("ok").GetBoolean());
            JsonElement err = cliDoc.RootElement.GetProperty("error");
            Assert.Equal(CliErrorCodes.WORKSPACE_DIVERGED, err.GetProperty("code").GetString());
            JsonElement details = err.GetProperty("details");
            Assert.Contains(
                details.GetProperty("divergedFiles").EnumerateArray().Select(e => e.GetString()),
                p => p == "src/manual.txt");
        }
        Assert.Equal(humanBytes, File.ReadAllBytes(manualFile));

        // 2f) CLI: 传错误 --expected-fingerprint -> 退出码 4 + WORKSPACE_DIVERGED
        CliRunResult cliWrongFp = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "--repo", repo.Id,
                "checkpoint", "rollback",
                task.Id.ToString(CultureInfo.InvariantCulture),
                cp1.CheckpointId,
                "--expected-fingerprint", "deadbeef"
            ],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.ConflictOrGovernanceGate, cliWrongFp.ExitCode);
        string cliWrongFpPayload = !string.IsNullOrWhiteSpace(cliWrongFp.StdErr) ? cliWrongFp.StdErr : cliWrongFp.StdOut;
        using (JsonDocument wrongFpDoc = JsonDocument.Parse(cliWrongFpPayload))
        {
            Assert.Equal(CliErrorCodes.WORKSPACE_DIVERGED, wrongFpDoc.RootElement.GetProperty("error").GetProperty("code").GetString());
        }
        Assert.Equal(humanBytes, File.ReadAllBytes(manualFile));

        // 2g) CLI: 传 --force -> 退出码 0，成功回滚且在工单事件中记录 [CHECKPOINT_FORCE_ROLLBACK] 审计日志
        CliRunResult cliForced = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "--repo", repo.Id,
                "checkpoint", "rollback",
                task.Id.ToString(CultureInfo.InvariantCulture),
                cp1.CheckpointId,
                "--force"
            ],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, cliForced.ExitCode);
        Assert.Equal("manual-v0\n", File.ReadAllText(manualFile, Encoding.UTF8).Replace("\r\n", "\n"));

        TaskDetailSnapshot detailAfterForce = ctx.BoardService.GetTaskDetail(task.Id)!;
        Assert.Contains(
            detailAfterForce.Events,
            e => e.Message.Contains("[CHECKPOINT_FORCE_ROLLBACK]", StringComparison.Ordinal)
                && (e.Detail?.Contains("src/manual.txt", StringComparison.Ordinal) ?? false));

        // 2h) 再次引入人工编辑并通过 CLI --expected-fingerprint <liveFp> 显式核对通过回滚
        File.WriteAllText(manualFile, "manual-edit-2\n", TestGitHelper.Utf8NoBom);
        string liveFp2 = await ctx.VcsProvider.ComputeWorkspaceFingerprintAsync(task, CancellationToken.None);
        CliRunResult cliExpectedOk = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "--repo", repo.Id,
                "checkpoint", "rollback",
                task.Id.ToString(CultureInfo.InvariantCulture),
                cp1.CheckpointId,
                "--expected-fingerprint", liveFp2
            ],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, cliExpectedOk.ExitCode);
        Assert.Equal("manual-v0\n", File.ReadAllText(manualFile, Encoding.UTF8).Replace("\r\n", "\n"));
    }

    // 行为: Git 回滚可达性预检与诚实回滚契约分层协同：存在未保存人工分叉时（即便检查点提交已不可达），
    // 默认 Force=false 仍先触发 WORKSPACE_DIVERGED 并 100% 保留人工字节；显式 Force=true 后由 Dry-Run 可达性预检返回 CHECKPOINT_BASELINE_UNAVAILABLE 且零写入
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task Git_HonestRollbackDivergenceGuard_PrecedesUnreachableCommitPreflight_WithZeroWrites(
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string repoDir = Path.Combine(_rootDir, $"git-div-preflight-repo-{isolationMode}");
        string dataDir = Path.Combine(_rootDir, $"git-div-preflight-data-{isolationMode}");
        string wtDir = Path.Combine(_rootDir, $"git-div-preflight-wt-{isolationMode}");

        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        await TestGitHelper.InitRepoAsync(_processRunner, repoDir, defaultBranch: "main");
        File.WriteAllText(Path.Combine(repoDir, "src", "app.txt"), "v0\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(repoDir, "src", "human.txt"), "human-v0\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_processRunner, repoDir, "initial");

        BoardProjectConfig config = new()
        {
            RepositoryName = $"GitDivPreflight-{isolationMode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = isolationMode
        };

        GitVcsWorkspaceProvider provider = new(new GitWorkspaceManager(config, _processRunner), config, _processRunner);
        TaskItem task = new() { Id = 620 + (int)isolationMode, Title = $"Git Div Preflight {isolationMode}" };
        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        task.BranchName = lease.BranchName;
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        string appPath = Path.Combine(task.WorktreePath, "src", "app.txt");
        string humanPath = Path.Combine(task.WorktreePath, "src", "human.txt");

        File.WriteAllText(appPath, "v1\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.RunGitOrThrowAsync(_processRunner, task.WorktreePath, ["add", "src/app.txt"]);
        await TestGitHelper.RunGitOrThrowAsync(_processRunner, task.WorktreePath, ["commit", "-m", "cp1 commit"]);
        VcsCheckpointInfo cp1 = await provider.SaveCheckpointAsync(task, "cp-1", CancellationToken.None);

        // 模拟人工分叉修改
        byte[] humanBytes = Encoding.UTF8.GetBytes("precious-human-edit-不可丢失\n");
        File.WriteAllBytes(humanPath, humanBytes);

        // 将 cp1 manifest 中的 gitHeadCommit 改为不可达提交
        string manifestPath = Path.Combine(
            dataDir,
            "vcs-snapshots",
            $"git-task-{task.Id}",
            "checkpoints",
            "manifests",
            $"{cp1.CheckpointId}.json");
        JsonNode node = JsonNode.Parse(File.ReadAllText(manifestPath, Encoding.UTF8))!;
        node["gitHeadCommit"] = "deadbeefdeadbeefdeadbeefdeadbeefdeadbeef";
        File.WriteAllText(manifestPath, node.ToJsonString(), TestGitHelper.Utf8NoBom);

        // 1) 默认回滚（Force=false）-> 必须先触发 WORKSPACE_DIVERGED 且人工字节 100% 保留
        VcsCheckpointRollbackResult divBlocked = await provider.RollbackToCheckpointAsync(task, cp1.CheckpointId, CancellationToken.None);
        Assert.False(divBlocked.Succeeded);
        Assert.True(divBlocked.DivergenceBlocked);
        Assert.Equal(CliErrorCodes.WORKSPACE_DIVERGED, divBlocked.ErrorCode);
        Assert.Contains("src/human.txt", divBlocked.DivergedFiles);
        Assert.Equal(humanBytes, File.ReadAllBytes(humanPath));

        // 2) Force=true -> 仍由可达性预检拦截并返回 CHECKPOINT_BASELINE_UNAVAILABLE，且人工字节与文件均零写入
        VcsCheckpointRollbackResult preflightBlocked = await provider.RollbackToCheckpointAsync(
            task,
            cp1.CheckpointId,
            new VcsCheckpointRollbackOptions { Force = true },
            CancellationToken.None);
        Assert.False(preflightBlocked.Succeeded);
        Assert.False(preflightBlocked.DivergenceBlocked);
        Assert.Equal("CHECKPOINT_BASELINE_UNAVAILABLE", preflightBlocked.ErrorCode);
        Assert.Equal(humanBytes, File.ReadAllBytes(humanPath));

        task.Status = Enum_TaskStatus.Cancelled;
        await provider.ReleaseIsolationAsync(task, deleteBranch: true, CancellationToken.None);
    }

    private static void ClearAllReadOnly(string rootPath)
    {
        foreach (string file in Directory.EnumerateFiles(rootPath, "*", SearchOption.AllDirectories))
        {
            try
            {
                FileAttributes attrs = File.GetAttributes(file);
                if ((attrs & FileAttributes.ReadOnly) != 0)
                {
                    File.SetAttributes(file, attrs & ~FileAttributes.ReadOnly);
                }
            }
            catch { }
        }
    }

    private static async Task<CliRunResult> RunCliAsync(
        IReadOnlyList<string> args,
        string serverUrl,
        string userHome)
    {
        string cliBin = ResolveCliExecutablePath();
        bool viaDotnet = cliBin.EndsWith(".dll", StringComparison.OrdinalIgnoreCase);

        ProcessStartInfo psi = TestGitHelper.CreateUtf8ProcessStartInfo(
            fileName: viaDotnet ? "dotnet" : cliBin,
            workingDirectory: AppContext.BaseDirectory,
            redirectStandardInput: false);

        if (viaDotnet)
        {
            psi.ArgumentList.Add(cliBin);
        }

        foreach (string arg in args)
        {
            psi.ArgumentList.Add(arg);
        }

        psi.Environment[ProtocolConsts.ENV_SERVER_URL] = serverUrl;
        psi.Environment[ProtocolConsts.ENV_USER_HOME] = userHome;
        psi.Environment.Remove(ProtocolConsts.ENV_REPO_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_TASK_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_SESSION_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_ROLE);
        psi.Environment.Remove(ProtocolConsts.ENV_TOOL_PROFILE);
        psi.Environment.Remove(ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_ANTIGRAVITY_ROOT_CONVERSATION_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_PASEO_AGENT_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_PASEO_AGENT_CWD);

        using Process proc = Process.Start(psi) ?? throw new InvalidOperationException("启动 AgentBoard.Cli 进程失败。");
        Task<string> stdoutTask = proc.StandardOutput.ReadToEndAsync();
        Task<string> stderrTask = proc.StandardError.ReadToEndAsync();
        using CancellationTokenSource cts = new(TimeSpan.FromSeconds(30));
        await proc.WaitForExitAsync(cts.Token);
        return new CliRunResult(proc.ExitCode, await stdoutTask, await stderrTask);
    }

    private static string ResolveCliExecutablePath()
    {
        string baseDir = AppContext.BaseDirectory;
        string exeName = OperatingSystem.IsWindows() ? "agentboard.exe" : "agentboard";
        string exePath = Path.Combine(baseDir, exeName);
        if (File.Exists(exePath)) return exePath;

        string dllPath = Path.Combine(baseDir, "agentboard.dll");
        if (File.Exists(dllPath)) return dllPath;

        string fallbackDll = Path.Combine(baseDir, "AgentBoard.Cli.dll");
        if (File.Exists(fallbackDll)) return fallbackDll;

        throw new FileNotFoundException($"测试输出目录中未找到 AgentBoard.Cli：{baseDir}");
    }

    private static async Task<DivergenceTestHost> StartTestHostAsync(string userHome)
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
        builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
        builder.Services.AddHttpClient();
        builder.Services.AddSingleton(userConfigStore);
        builder.Services.AddSingleton(notifier);
        builder.Services.AddSingleton(registry);
        builder.Services.AddSingleton(processRunner);
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(manager.SessionLocalWorkflowService);
        builder.Services.AddSingleton(new AntigravityConnectionStore(Path.Combine(userHome, "antigravity-connection.json")));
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
            defaultMcpMode: McpExposureMode.Full));

        WebApplication app = builder.Build();
        app.MapBoardApi();
        app.MapCheckpointApi();
        app.MapWorkflowApi();
        app.MapCliApi();
        app.MapMcpEndpoints();
        await app.StartAsync();

        string baseUrl = app.Urls.First();
        HttpClient client = new() { BaseAddress = new Uri(baseUrl) };
        MultiRepoMcpDispatcher dispatcher = app.Services.GetRequiredService<MultiRepoMcpDispatcher>();
        return new DivergenceTestHost(app, client, manager, dispatcher, baseUrl);
    }

    private sealed record CliRunResult(int ExitCode, string StdOut, string StdErr);

    private sealed class DivergenceTestHost(
        WebApplication app,
        HttpClient client,
        BoardRepositoryManager manager,
        MultiRepoMcpDispatcher dispatcher,
        string baseUrl) : IAsyncDisposable
    {
        public BoardRepositoryManager Manager => manager;
        public HttpClient Client => client;
        public MultiRepoMcpDispatcher Dispatcher => dispatcher;
        public string BaseUrl => baseUrl;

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

    private sealed class FakeSvnCliRunner : IProcessRunner
    {
        public Dictionary<string, char> DirtyStatuses { get; } = new(StringComparer.OrdinalIgnoreCase);

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            if (arguments.Count >= 2 && arguments[0] == "info" && arguments[1] == "--show-item")
            {
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "100\n" });
            }

            if (arguments.Count >= 1 && arguments[0] == "status")
            {
                StringBuilder sb = new();
                foreach ((string path, char status) in DirtyStatuses)
                {
                    sb.Append(status).Append("       ").AppendLine(path);
                }
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = sb.ToString() });
            }

            if (arguments.Count >= 1 && arguments[0] == "revert")
            {
                foreach (string arg in arguments.Skip(1))
                {
                    if (arg.StartsWith('-')) continue;
                    DirtyStatuses.Remove(arg);
                }
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "Reverted" });
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }
}
