using System.Text.Json;
using System.Text.Json.Serialization;
using System.Text.RegularExpressions;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Protocol;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Tests.TestHelpers;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// 后端接口层去反依赖、双轨重试/投影合并、MCP 治理拆出与 AOT Wire DTO 收口专项契约测试。
/// </summary>
public sealed class BackendLayerDecouplingTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public BackendLayerDecouplingTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-decouple-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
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
            // 忽略临时目录清理竞争
        }
    }

    // 行为: 领域 REST 端点对 AgentBoard.Server.Mcp 零反向依赖，全部内联 *ApiRequest 已归拢至 Requests/，单仓分发器已移除全局死分支
    [Fact]
    public void DomainEndpoints_HaveZeroReverseDependencyOnMcp_NoInlineApiRequests_AndDeadDispatcherBranchesRemoved()
    {
        string repoRoot = LocateRepositoryRoot();
        string endpointsDir = Path.Combine(repoRoot, "Src", "AgentBoard.Server", "Endpoints");
        Assert.True(Directory.Exists(endpointsDir), $"未找到 Endpoints 目录：{endpointsDir}");

        string[] endpointFiles = Directory.GetFiles(endpointsDir, "*.cs", SearchOption.TopDirectoryOnly);
        Assert.NotEmpty(endpointFiles);

        // 1) 领域 REST 端点（除协议桥接 CliApiEndpoints 与共享路由 RepoRequestResolver 外）严禁 using AgentBoard.Server.Mcp
        HashSet<string> allowedProtocolBridgeFiles = new(StringComparer.OrdinalIgnoreCase)
        {
            "CliApiEndpoints.cs",
            "RepoRequestResolver.cs"
        };

        Regex inlineApiRequestPattern = new(
            @"^\s*public\s+sealed\s+(class|record)\s+\w+ApiRequest\b",
            RegexOptions.Multiline | RegexOptions.CultureInvariant);

        foreach (string file in endpointFiles)
        {
            string fileName = Path.GetFileName(file);
            string content = File.ReadAllText(file);

            if (!allowedProtocolBridgeFiles.Contains(fileName))
            {
                Assert.DoesNotContain("using AgentBoard.Server.Mcp;", content, StringComparison.Ordinal);
            }

            // 全部 Endpoints 文件（含 CliApiEndpoints/RepoRequestResolver）均严禁直接调用 MCP 业务处理器
            Assert.DoesNotContain("BoardMcpWorkflowHandler", content, StringComparison.Ordinal);
            Assert.DoesNotContain("BoardMcpToolDispatcher", content, StringComparison.Ordinal);
            Assert.DoesNotContain("BoardMcpGovernanceHandler", content, StringComparison.Ordinal);

            // 严禁在 Endpoints/*.cs 中再残留内联 public sealed *ApiRequest
            Assert.False(
                inlineApiRequestPattern.IsMatch(content),
                $"端点文件 {fileName} 仍包含内联 *ApiRequest 定义，应归拢至 Endpoints/Requests/。");
        }

        // 2) 单仓分发器已移除被 MultiRepoMcpDispatcher 全局层拦截的死分支，全局层保持完整
        Assert.DoesNotContain("board_manage_adapter", BoardMcpToolDispatcher.SupportedToolNames);
        Assert.DoesNotContain("board_manage_performance_plans", BoardMcpToolDispatcher.SupportedToolNames);
        Assert.Contains("board_manage_adapter", MultiRepoMcpDispatcher.SupportedToolNames);
        Assert.Contains("board_manage_performance_plans", MultiRepoMcpDispatcher.SupportedToolNames);
    }

    // 行为: ParentChildRetryService 统一执行父子授权、仅 Failed 状态守卫、乐观锁、熔断上限、retryMode 与可选 instruction 投递
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task ParentChildRetryService_EnforcesGuards_SupportsRetryModeAndInstruction_AcrossIsolationModes(
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string caseRoot = Path.Combine(_tempRoot, $"retry-{isolationMode}");
        string repoRoot = Path.Combine(caseRoot, "repo");
        string dataDir = Path.Combine(caseRoot, "data");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "# retry test\n");

        BoardProjectConfig cfg = new()
        {
            RepositoryId = $"retry-{isolationMode}",
            RepositoryName = $"Retry-{isolationMode}",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = isolationMode,
            MaxParentArbitrationRetries = 2
        };

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskMessageService messageService = new(repo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskBoardService board = new(repo, cfg, notifier, messageService: messageService);
        IVcsWorkspaceProvider vcs = new DirectorySnapshotWorkspaceProvider(cfg);
        HarnessAdapterRegistry registry = new([new StubDecoupleAdapter()]);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            registry,
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            messageService: messageService,
            vcsProvider: vcs);

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        TaskItem otherParent = board.CreateTask(new CreateTaskRequest
        {
            Title = "无关父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "失败子单",
            ParentTaskId = parent.Id,
            PublishImmediately = true
        });
        board.MarkBlockedOrFailed(child.Id, "transient failure", isBlockedReport: false);

        TaskItem cancelledChild = board.CreateTask(new CreateTaskRequest
        {
            Title = "撤销子单",
            ParentTaskId = parent.Id,
            PublishImmediately = true
        });
        board.CancelTask(cancelledChild.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "cancelled");

        // 1) 参数/权限/状态/乐观锁守卫
        ParentChildRetryOutcome emptyReason = await ParentChildRetryService.ExecuteAsync(
            board, coordinator, messageService,
            new ParentChildRetryRequest { TaskId = child.Id, FromTaskId = parent.Id, Reason = "  " },
            CancellationToken.None);
        Assert.False(emptyReason.Succeeded);
        Assert.Equal(StatusCodes.Status400BadRequest, emptyReason.ErrorHttpStatusCode);
        Assert.Equal(CliErrorCodes.INVALID_ARGUMENTS, emptyReason.ErrorCode);

        ParentChildRetryOutcome selfRetry = await ParentChildRetryService.ExecuteAsync(
            board, coordinator, messageService,
            new ParentChildRetryRequest { TaskId = child.Id, FromTaskId = child.Id, Reason = "self" },
            CancellationToken.None);
        Assert.False(selfRetry.Succeeded);
        Assert.Equal(StatusCodes.Status403Forbidden, selfRetry.ErrorHttpStatusCode);
        Assert.Equal(CliErrorCodes.CLI_ROLE_FORBIDDEN, selfRetry.ErrorCode);

        ParentChildRetryOutcome wrongParent = await ParentChildRetryService.ExecuteAsync(
            board, coordinator, messageService,
            new ParentChildRetryRequest { TaskId = child.Id, FromTaskId = otherParent.Id, Reason = "wrong" },
            CancellationToken.None);
        Assert.False(wrongParent.Succeeded);
        Assert.Equal(StatusCodes.Status403Forbidden, wrongParent.ErrorHttpStatusCode);
        Assert.Equal(CliErrorCodes.CLI_ROLE_FORBIDDEN, wrongParent.ErrorCode);

        ParentChildRetryOutcome reviveCancelled = await ParentChildRetryService.ExecuteAsync(
            board, coordinator, messageService,
            new ParentChildRetryRequest { TaskId = cancelledChild.Id, FromTaskId = parent.Id, Reason = "revive" },
            CancellationToken.None);
        Assert.False(reviveCancelled.Succeeded);
        Assert.Equal(StatusCodes.Status409Conflict, reviveCancelled.ErrorHttpStatusCode);
        Assert.Contains("RETRY_ONLY_FAILED_ALLOWED", JsonSerializer.Serialize(reviveCancelled.ErrorDetails, WebJsonOptions), StringComparison.Ordinal);
        Assert.Equal(Enum_TaskStatus.Cancelled, board.GetTaskDetail(cancelledChild.Id)!.Task.Status);

        long rev = board.GetTaskRevision(child.Id);
        ParentChildRetryOutcome stale = await ParentChildRetryService.ExecuteAsync(
            board, coordinator, messageService,
            new ParentChildRetryRequest
            {
                TaskId = child.Id,
                FromTaskId = parent.Id,
                Reason = "stale",
                ExpectedRevision = rev + 7
            },
            CancellationToken.None);
        Assert.False(stale.Succeeded);
        Assert.Equal(StatusCodes.Status409Conflict, stale.ErrorHttpStatusCode);
        Assert.Equal(CliErrorCodes.STALE_REVISION, stale.ErrorCode);
        Assert.IsType<StaleRevisionException>(stale.SourceException);

        // 2) 第 1 次合法重试：携带 RetryMode + Instruction 均生效
        ParentChildRetryOutcome ok1 = await ParentChildRetryService.ExecuteAsync(
            board, coordinator, messageService,
            new ParentChildRetryRequest
            {
                TaskId = child.Id,
                FromTaskId = parent.Id,
                Reason = "恢复瞬时故障",
                Instruction = "请优先修复边界校验后重新提交",
                RetryMode = Enum_WorkflowRetryMode.RestartWorkflow,
                ExpectedRevision = rev,
                ActorChannelSource = ProtocolConsts.CHANNEL_APPROVAL_SOURCE_CLI,
                IncludeReasonInEventDetail = true
            },
            CancellationToken.None);
        Assert.True(ok1.Succeeded);
        Assert.NotNull(ok1.Result);
        Assert.Equal(Enum_TaskStatus.Queued, ok1.Result!.Task.Status);
        Assert.Equal(Enum_WorkflowRetryMode.RestartWorkflow, ok1.Result.RetryMode);
        Assert.Equal(1, ok1.Result.ParentArbitrationRetryCount);
        Assert.Equal(2, ok1.Result.MaxParentArbitrationRetries);
        Assert.True(ok1.Result.InstructionMessageId is > 0);
        Assert.Contains(
            board.GetTaskDetail(child.Id)!.Messages,
            m => m.Id == ok1.Result.InstructionMessageId && m.Kind == Enum_MessageKind.Instruction && m.Content == "请优先修复边界校验后重新提交");

        // 3) 第 2 次重试后第 3 次触发熔断
        board.MarkBlockedOrFailed(child.Id, "fail-2", isBlockedReport: false);
        ParentChildRetryOutcome ok2 = await ParentChildRetryService.ExecuteAsync(
            board, coordinator, messageService,
            new ParentChildRetryRequest { TaskId = child.Id, FromTaskId = parent.Id, Reason = "second try" },
            CancellationToken.None);
        Assert.True(ok2.Succeeded);
        Assert.Equal(2, ok2.Result!.ParentArbitrationRetryCount);

        board.MarkBlockedOrFailed(child.Id, "fail-3", isBlockedReport: false);
        ParentChildRetryOutcome capped = await ParentChildRetryService.ExecuteAsync(
            board, coordinator, messageService,
            new ParentChildRetryRequest { TaskId = child.Id, FromTaskId = parent.Id, Reason = "third try" },
            CancellationToken.None);
        Assert.False(capped.Succeeded);
        Assert.Equal(StatusCodes.Status409Conflict, capped.ErrorHttpStatusCode);
        string capDetailsJson = JsonSerializer.Serialize(capped.ErrorDetails, WebJsonOptions);
        Assert.Contains("PARENT_RETRY_LIMIT_EXCEEDED", capDetailsJson, StringComparison.Ordinal);
        Assert.Contains("\"escalateToHuman\":true", capDetailsJson, StringComparison.Ordinal);
    }

    // 行为: TaskDetailPayloadBuilder 为 HTTP、MCP 完整与 MCP 紧凑三种投影输出一致的实时/等待元数据并正确裁剪紧凑视图
    [Fact]
    public async Task TaskDetailPayloadBuilder_ProjectsHttpMcpFullAndCompactViews_Consistently()
    {
        string caseRoot = Path.Combine(_tempRoot, "detail-proj");
        Directory.CreateDirectory(caseRoot);
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "detail-repo",
            RepositoryName = "DetailRepo",
            RepositoryRoot = caseRoot,
            DataDirectory = caseRoot
        };

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskMessageService msgService = new(repo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskBoardService board = new(repo, cfg, notifier, messageService: msgService);
        HarnessAdapterRegistry registry = new([new StubDecoupleAdapter()]);
        SessionWakeHub wakeHub = new(notifier);
        CollaborationWaitHub collabHub = new(board, msgService, notifier);
        MergeWaitHub mergeHub = new(board, notifier);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            messageService: msgService);

        TaskItem parent = board.CreateTask(new CreateTaskRequest { Title = "父任务", PublishImmediately = true });
        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "目标详情任务",
            ParentTaskId = parent.Id,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        board.BindWaitingSession(task.Id, "sess-detail-1", "Detail Session");
        TaskItem? claimed = board.ClaimSpecificQueuedTask(task.Id);
        Assert.Equal(Enum_TaskStatus.Running, claimed.Status);
        for (int i = 1; i <= 7; i++)
        {
            board.AppendTaskNotice(task.Id, $"notice-{i}");
        }

        TaskMessage m1 = msgService.SendMessage(task.Id, new SendTaskMessageRequest { Content = "已读消息", Kind = Enum_MessageKind.Question });
        msgService.ConsumeUnreadMessages(task.Id, markAcked: false);
        TaskMessage m2 = msgService.SendMessage(task.Id, new SendTaskMessageRequest { Content = "未读消息", Kind = Enum_MessageKind.Instruction });
        Assert.NotEqual(m1.Id, m2.Id);

        TaskDetailSnapshot detail = board.GetTaskDetail(task.Id)!;
        Assert.True(detail.Events.Count >= 7);

        object httpPayload = await TaskDetailPayloadBuilder.BuildAsync(
            detail, board, coordinator, registry, wakeHub, collabHub, mergeHub, testQueueService: null,
            includeFull: true, includeCompactEnvelope: false, CancellationToken.None);
        object mcpFullPayload = await TaskDetailPayloadBuilder.BuildAsync(
            detail, board, coordinator, registry, wakeHub, collabHub, mergeHub, testQueueService: null,
            includeFull: true, includeCompactEnvelope: true, CancellationToken.None);
        object mcpCompactPayload = await TaskDetailPayloadBuilder.BuildAsync(
            detail, board, coordinator, registry, wakeHub, collabHub, mergeHub, testQueueService: null,
            includeFull: false, includeCompactEnvelope: true, CancellationToken.None);

        using JsonDocument httpDoc = JsonDocument.Parse(JsonSerializer.Serialize(httpPayload, WebJsonOptions));
        using JsonDocument fullDoc = JsonDocument.Parse(JsonSerializer.Serialize(mcpFullPayload, WebJsonOptions));
        using JsonDocument compactDoc = JsonDocument.Parse(JsonSerializer.Serialize(mcpCompactPayload, WebJsonOptions));

        Assert.False(httpDoc.RootElement.TryGetProperty("compact", out _));
        Assert.False(fullDoc.RootElement.GetProperty("compact").GetBoolean());
        Assert.True(compactDoc.RootElement.GetProperty("compact").GetBoolean());
        Assert.Equal(TaskDetailPayloadBuilder.COMPACT_DETAIL_HINT, compactDoc.RootElement.GetProperty("hint").GetString());

        foreach (JsonElement root in new[] { httpDoc.RootElement, fullDoc.RootElement, compactDoc.RootElement })
        {
            Assert.Equal("open:sess-detail-1", root.GetProperty("sessionOpenHint").GetString());
            Assert.Equal("Idle", root.GetProperty("liveSessionState").GetString());
            Assert.False(root.GetProperty("waiterConnected").GetBoolean());
            Assert.False(root.GetProperty("collabWaiterConnected").GetBoolean());
            Assert.False(root.GetProperty("mergeWaiterConnected").GetBoolean());
        }

        // 紧凑详情仅含未读消息与最近 5 条事件，并保留总事件数
        JsonElement compactDetail = compactDoc.RootElement.GetProperty("detail");
        Assert.Equal(detail.Events.Count, compactDetail.GetProperty("totalEventCount").GetInt32());
        Assert.Equal(5, compactDetail.GetProperty("events").GetArrayLength());
        Assert.Equal(1, compactDetail.GetProperty("messages").GetArrayLength());
        Assert.Equal("未读消息", compactDetail.GetProperty("messages")[0].GetProperty("content").GetString());
    }

    // 行为: WorkflowApplicationService 承接列表/读取/解析/序列化/校验/保存（含 SHA256 冲突与 builtin 只读拦截）/删除，零反向依赖 MCP
    [Fact]
    public async Task WorkflowApplicationService_CoversLibraryCrudParseSerializeAndSafetyGuards()
    {
        string userHome = Path.Combine(_tempRoot, "wf-app-home");
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubDecoupleAdapter()]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        IProcessRunner processRunner = new ProcessRunner();
        await using BoardRepositoryManager repoManager = new(
            userConfigStore, notifier, registry, processRunner, logStore, NullLoggerFactory.Instance);
        SessionLocalWorkflowService sessionLocal = new(
            userConfigStore, notifier, NullLogger<SessionLocalWorkflowService>.Instance, registry);
        WorkflowApplicationService wfApp = new(repoManager, sessionLocal);

        // 1) 列表与内置详情读取
        using (JsonDocument listDoc = JsonDocument.Parse(JsonSerializer.Serialize(wfApp.ListWorkflows(null, null, false, (string?)null), WebJsonOptions)))
        {
            Assert.True(listDoc.RootElement.GetProperty("workflows").GetArrayLength() > 0);
        }

        string builtinYaml;
        using (JsonDocument itemDoc = JsonDocument.Parse(JsonSerializer.Serialize(wfApp.GetWorkflowItem("builtin:plan-review-implement", (string?)null), WebJsonOptions)))
        {
            Assert.Equal("builtin:plan-review-implement", itemDoc.RootElement.GetProperty("canonicalRef").GetString());
            Assert.True(itemDoc.RootElement.GetProperty("isReadOnly").GetBoolean());
            Assert.True(itemDoc.RootElement.GetProperty("valid").GetBoolean());
            builtinYaml = itemDoc.RootElement.GetProperty("yamlContent").GetString()!;
        }

        // 2) 保存 global 工作流 -> SHA-256 乐观锁冲突 -> 禁止改 builtin:* -> 删除
        string validYaml = builtinYaml.Replace("id: plan-review-implement", "id: decouple-smoke", StringComparison.Ordinal);

        object saved = await wfApp.SaveWorkflowAsync(
            "decouple-smoke",
            validYaml,
            rawScope: "global",
            taskId: null,
            repoSelector: null,
            rejectCommandVerify: true);
        string savedSha;
        using (JsonDocument saveDoc = JsonDocument.Parse(JsonSerializer.Serialize(saved, WebJsonOptions)))
        {
            Assert.True(saveDoc.RootElement.GetProperty("saved").GetBoolean());
            Assert.Equal("global:decouple-smoke", saveDoc.RootElement.GetProperty("canonicalRef").GetString());
            savedSha = saveDoc.RootElement.GetProperty("sourceSha256").GetString()!;
            Assert.False(string.IsNullOrWhiteSpace(savedSha));
        }

        // 解析与反向序列化往返有效
        using (JsonDocument parseDoc = JsonDocument.Parse(JsonSerializer.Serialize(wfApp.ParseWorkflow(validYaml, "decouple-smoke", "global", (string?)null), WebJsonOptions)))
        {
            Assert.True(parseDoc.RootElement.GetProperty("valid").GetBoolean());
            JsonElement defEl = parseDoc.RootElement.GetProperty("definition");
            using JsonDocument serDoc = JsonDocument.Parse(JsonSerializer.Serialize(wfApp.SerializeWorkflow(defEl, "decouple-smoke", "global", (string?)null), WebJsonOptions));
            Assert.True(serDoc.RootElement.GetProperty("valid").GetBoolean());
            Assert.Contains("decouple-smoke", serDoc.RootElement.GetProperty("yamlContent").GetString()!, StringComparison.Ordinal);
        }

        // SHA-256 不匹配抛出 WorkflowConflictException
        await Assert.ThrowsAsync<WorkflowConflictException>(() => wfApp.SaveWorkflowAsync(
            "global:decouple-smoke",
            validYaml,
            rawScope: "global",
            taskId: null,
            repoSelector: null,
            rejectCommandVerify: true,
            expectedSourceSha256: "deadbeef0000"));

        // builtin:* 只读拦截
        InvalidOperationException builtinEx = await Assert.ThrowsAsync<InvalidOperationException>(() => wfApp.SaveWorkflowAsync(
            "builtin:plan-review-implement",
            validYaml,
            rawScope: "global",
            taskId: null,
            repoSelector: null,
            rejectCommandVerify: true));
        Assert.Contains("BUILTIN_READ_ONLY", builtinEx.Message, StringComparison.Ordinal);

        // 删除 global 工作流
        using (JsonDocument delDoc = JsonDocument.Parse(JsonSerializer.Serialize(wfApp.DeleteWorkflow("global:decouple-smoke", "global", null, null), WebJsonOptions)))
        {
            Assert.True(delDoc.RootElement.GetProperty("deleted").GetBoolean());
        }
    }

    // 行为: CheckpointService 在非 Git 模式下统一支持 save/list/diff/fingerprint 与 PlanOnly 回滚拦截
    [Fact]
    public async Task CheckpointService_SupportsNonGitOperations_AndEnforcesPlanOnlyRollbackGuard()
    {
        string caseRoot = Path.Combine(_tempRoot, "cp-svc");
        string repoRoot = Path.Combine(caseRoot, "repo");
        string dataDir = Path.Combine(caseRoot, "data");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);
        File.WriteAllText(Path.Combine(repoRoot, "app.txt"), "v1\n");

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "cp-dir-repo",
            RepositoryName = "CpDirRepo",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };

        SqliteTaskRepository repo = new(cfg.ResolveDatabasePath());
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(repo, cfg, notifier);
        IVcsWorkspaceProvider vcs = new DirectorySnapshotWorkspaceProvider(cfg);

        TaskItem implTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "实现单",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AllowedScopes = ["app.txt"],
            PublishImmediately = true
        });
        VcsWorkspaceLease lease = await vcs.IsolateAsync(implTask, CancellationToken.None);
        board.BindWorktreeLocation(implTask.Id, lease.BranchName ?? string.Empty, lease.WorkspacePath, lease.BaselineId);
        implTask = board.GetTaskDetail(implTask.Id)!.Task;

        File.WriteAllText(Path.Combine(lease.WorkspacePath, "app.txt"), "v2\n");
        object savePayload = await CheckpointService.ExecuteSaveAsync(implTask, "cp1", vcs, board, CancellationToken.None);
        string cpId;
        using (JsonDocument saveDoc = JsonDocument.Parse(JsonSerializer.Serialize(savePayload, WebJsonOptions)))
        {
            cpId = saveDoc.RootElement.GetProperty("checkpointId").GetString()!;
            Assert.False(string.IsNullOrWhiteSpace(cpId));
        }

        object listPayload = await CheckpointService.ExecuteListAsync(implTask, vcs, CancellationToken.None);
        using (JsonDocument listDoc = JsonDocument.Parse(JsonSerializer.Serialize(listPayload, WebJsonOptions)))
        {
            Assert.Equal(1, listDoc.RootElement.GetProperty("count").GetInt32());
        }

        File.WriteAllText(Path.Combine(lease.WorkspacePath, "app.txt"), "v3\n");
        object diffPayload = await CheckpointService.ExecuteDiffAsync(implTask, cpId, maxBytes: null, vcs, CancellationToken.None);
        using (JsonDocument diffDoc = JsonDocument.Parse(JsonSerializer.Serialize(diffPayload, WebJsonOptions)))
        {
            Assert.Equal(cpId, diffDoc.RootElement.GetProperty("fromCheckpointId").GetString());
        }

        object fpPayload = await CheckpointService.ExecuteFingerprintAsync(implTask, vcs, CancellationToken.None);
        using (JsonDocument fpDoc = JsonDocument.Parse(JsonSerializer.Serialize(fpPayload, WebJsonOptions)))
        {
            Assert.False(string.IsNullOrWhiteSpace(fpDoc.RootElement.GetProperty("workspaceFingerprint").GetString()));
        }

        TaskItem planOnlyTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "只读方案单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        GovernanceGateException gateEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            CheckpointService.ExecuteRollbackAsync(
                planOnlyTask, cpId, vcs, board, workflowStateProbe: null, CancellationToken.None));
        Assert.Equal(CliErrorCodes.CHECKPOINT_ROLLBACK_FORBIDDEN, gateEx.Code);
    }

    // 行为: 5 个 Wire DTO 已收口至 AgentBoard.Protocol 并注册到 CliProtocolJsonContext（零反射），UserConfigLiteDto 保持仅 2 字段轻量结构
    [Fact]
    public void ProtocolWireDtos_RoundTripViaCliProtocolJsonContext_AndKeepUserConfigLiteMinimal()
    {
        // 1) UserConfigLiteDto 严格轻量（仅 ServerHost/ServerPort）
        string[] userCfgProps = typeof(UserConfigLiteDto).GetProperties().Select(p => p.Name).OrderBy(n => n, StringComparer.Ordinal).ToArray();
        Assert.Equal(["ServerHost", "ServerPort"], userCfgProps);

        UserConfigLiteDto userCfg = new() { ServerHost = "127.0.0.1", ServerPort = 18490 };
        UserConfigLiteDto? userCfgBack = JsonSerializer.Deserialize(
            JsonSerializer.Serialize(userCfg, CliProtocolJsonContext.Default.UserConfigLiteDto),
            CliProtocolJsonContext.Default.UserConfigLiteDto);
        Assert.Equal("127.0.0.1", userCfgBack?.ServerHost);
        Assert.Equal(18490, userCfgBack?.ServerPort);

        // 2) 其余 4 个跨 Server/CLI 共享继承契约并经 CliProtocolJsonContext 零反射往返
        Assert.True(typeof(LifecycleStateDto).IsAssignableFrom(typeof(ServerLifecycleStateInfo)));
        Assert.True(typeof(UpdateLockDto).IsAssignableFrom(typeof(UpdateLockInfo)));
        Assert.True(typeof(AntigravityHandshakeRequestDto).IsAssignableFrom(typeof(AntigravityHandshakeRequest)));
        Assert.True(typeof(SystemStatusLiteDto).IsAssignableFrom(typeof(SystemStatusPayload)));

        DateTimeOffset now = DateTimeOffset.UtcNow;
        LifecycleStateDto lifecycle = new() { Action = "Restarting", Token = "tok1", StartedAtUtc = now, ExpiresAtUtc = now.AddMinutes(1) };
        LifecycleStateDto? lifecycleBack = JsonSerializer.Deserialize(
            JsonSerializer.Serialize(lifecycle, CliProtocolJsonContext.Default.LifecycleStateDto),
            CliProtocolJsonContext.Default.LifecycleStateDto);
        Assert.Equal("Restarting", lifecycleBack?.Action);
        Assert.Equal("tok1", lifecycleBack?.Token);

        UpdateLockDto updateLock = new() { Token = "upd1", StartedAtUtc = now, ExpiresAtUtc = now.AddMinutes(2), TargetVersion = "1.2.3" };
        UpdateLockDto? updateLockBack = JsonSerializer.Deserialize(
            JsonSerializer.Serialize(updateLock, CliProtocolJsonContext.Default.UpdateLockDto),
            CliProtocolJsonContext.Default.UpdateLockDto);
        Assert.Equal("1.2.3", updateLockBack?.TargetVersion);

        AntigravityHandshakeRequestDto handshake = new() { LsAddress = "http://127.0.0.1:1234", CsrfToken = "csrf", ProjectId = "proj-1" };
        AntigravityHandshakeRequestDto? handshakeBack = JsonSerializer.Deserialize(
            JsonSerializer.Serialize(handshake, CliProtocolJsonContext.Default.AntigravityHandshakeRequestDto),
            CliProtocolJsonContext.Default.AntigravityHandshakeRequestDto);
        Assert.Equal("proj-1", handshakeBack?.ProjectId);

        SystemStatusLiteDto status = new()
        {
            BootId = "boot-1",
            Pid = 1234,
            Host = "127.0.0.1",
            Port = 18490,
            ServerUrl = "http://127.0.0.1:18490",
            IsDaemon = true,
            InstallMode = "ReleaseBundle",
            Version = "0.9.0",
            LoadedRepositoryCount = 2
        };
        SystemStatusLiteDto? statusBack = JsonSerializer.Deserialize(
            JsonSerializer.Serialize(status, CliProtocolJsonContext.Default.SystemStatusLiteDto),
            CliProtocolJsonContext.Default.SystemStatusLiteDto);
        Assert.Equal("boot-1", statusBack?.BootId);
        Assert.Equal("ReleaseBundle", statusBack?.InstallMode);
        Assert.Equal(2, statusBack?.LoadedRepositoryCount);
    }

    private static string LocateRepositoryRoot()
    {
        DirectoryInfo? dir = new(AppContext.BaseDirectory);
        while (dir is not null)
        {
            if (File.Exists(Path.Combine(dir.FullName, "AgentBoard.sln")))
            {
                return dir.FullName;
            }
            dir = dir.Parent;
        }

        throw new DirectoryNotFoundException("未能从测试目录向上定位 AgentBoard.sln。");
    }

    private sealed class StubDecoupleAdapter : IHarnessAdapter
    {
        public string Name => AdapterConsts.ADAPTER_PASEO;
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public string BuildSessionOpenHint(string sessionId) => $"open:{sessionId}";
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "stub-sess", SessionTitle = request.SessionTitle });
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);
    }
}
