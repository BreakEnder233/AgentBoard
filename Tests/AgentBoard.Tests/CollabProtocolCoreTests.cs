using System.Diagnostics;
using System.Net;
using System.Net.Http.Json;
using System.Net.Sockets;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Cli;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Constants;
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
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class CollabProtocolCoreTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private const string ApprovalFlowYaml = """
        schemaVersion: 1
        id: collab-approval-flow
        name: 协议防陈旧审批流
        kind: workflow
        entry: draft
        steps:
          - id: draft
            kind: agent
            workspace: read_only
            prompt: 起草方案
            next: human_gate
          - id: human_gate
            kind: approval
            prompt: 请审批
            requireNoteOnReject: false
            onApprove: finish
            onReject: draft
            maxIterations: 2
            onMaxIterations: $escalate
          - id: finish
            kind: deliver
            mode: complete
            summaryTemplate: "完成"
        """;

    private readonly string _tempRoot;

    public CollabProtocolCoreTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-collab-v1-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            SqliteConnection.ClearAllPools();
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

    // 行为: agentboard.collab/1 协议常量、退出码映射、NativeAOT 源生成序列化与离线 schema 自省正确闭环
    [Fact]
    public void ProtocolModels_ExitCodes_AotJsonContext_AndOfflineSchema_WorkWithoutServer()
    {
        // 1) 协议常量与退出码映射
        Assert.Equal("agentboard.collab/1", ProtocolConsts.COLLAB_PROTOCOL_VERSION);
        Assert.Equal(CliExitCodes.ConflictOrGovernanceGate, CliExitCodes.FromHttpStatusAndErrorCode(409, CliErrorCodes.STALE_REVISION));
        Assert.Equal(CliExitCodes.ConflictOrGovernanceGate, CliExitCodes.FromHttpStatusAndErrorCode(409, CliErrorCodes.IDEMPOTENCY_KEY_CONFLICT));
        Assert.Equal(CliExitCodes.ConflictOrGovernanceGate, CliExitCodes.FromHttpStatusAndErrorCode(409, CliErrorCodes.WORKSPACE_DIVERGED));
        Assert.Equal(CliExitCodes.ConflictOrGovernanceGate, CliExitCodes.FromHttpStatusAndErrorCode(409, CliErrorCodes.STEERING_REJECTED));
        Assert.Equal(CliExitCodes.ConflictOrGovernanceGate, CliExitCodes.FromHttpStatusAndErrorCode(409, CliErrorCodes.EXTENSION_PLAN_EXPIRED));
        Assert.Equal(CliExitCodes.Forbidden, CliExitCodes.FromHttpStatusAndErrorCode(403, CliErrorCodes.EXTENSION_FORBIDDEN));
        Assert.Equal(CliExitCodes.InvalidArguments, CliExitCodes.FromHttpStatusAndErrorCode(400, CliErrorCodes.EXTENSION_INVALID_INPUT));

        // 2) 幂等键格式校验
        Assert.True(ProtocolConsts.IsValidIdempotencyKey("key_01.ab-CD"));
        Assert.True(ProtocolConsts.IsValidIdempotencyKey("_a"));
        Assert.False(ProtocolConsts.IsValidIdempotencyKey(""));
        Assert.False(ProtocolConsts.IsValidIdempotencyKey("-starts-with-dash"));
        Assert.False(ProtocolConsts.IsValidIdempotencyKey("has space"));
        Assert.False(ProtocolConsts.IsValidIdempotencyKey("bad/slash"));
        Assert.False(ProtocolConsts.IsValidIdempotencyKey(new string('a', 129)));

        // 3) NativeAOT 源生成序列化往返
        CliInvokeRequest req = new()
        {
            Tool = "board_update_task",
            RepoId = "repo-1",
            TaskId = 61,
            IfRevision = 4,
            IdempotencyKey = "upd_61_r4",
            Brief = true
        };
        string reqJson = JsonSerializer.Serialize(req, CliProtocolJsonContext.Default.CliInvokeRequest);
        CliInvokeRequest? reqRoundTrip = JsonSerializer.Deserialize(reqJson, CliProtocolJsonContext.Default.CliInvokeRequest);
        Assert.NotNull(reqRoundTrip);
        Assert.Equal(4, reqRoundTrip!.IfRevision);
        Assert.Equal("upd_61_r4", reqRoundTrip.IdempotencyKey);
        Assert.True(reqRoundTrip.Brief);

        CliInvokeResponse resp = new()
        {
            Ok = true,
            Tool = "board_update_task",
            Meta = new CliInvokeMeta
            {
                Protocol = ProtocolConsts.COLLAB_PROTOCOL_VERSION,
                RepoId = "repo-1",
                BoundTaskId = 61,
                ElapsedMs = 7,
                StateChanged = true,
                Replayed = false,
                RevisionBefore = 4,
                RevisionAfter = 5,
                Verified = null,
                ReceiptId = "rcpt_test123"
            }
        };
        string respJson = JsonSerializer.Serialize(resp, CliProtocolJsonContext.Default.CliInvokeResponse);
        CliInvokeResponse? respRoundTrip = JsonSerializer.Deserialize(respJson, CliProtocolJsonContext.Default.CliInvokeResponse);
        Assert.NotNull(respRoundTrip?.Meta);
        Assert.Equal(ProtocolConsts.COLLAB_PROTOCOL_VERSION, respRoundTrip!.Meta!.Protocol);
        Assert.True(respRoundTrip.Meta.StateChanged);
        Assert.False(respRoundTrip.Meta.Replayed);
        Assert.Equal(4, respRoundTrip.Meta.RevisionBefore);
        Assert.Equal(5, respRoundTrip.Meta.RevisionAfter);
        Assert.Null(respRoundTrip.Meta.Verified);
        Assert.Equal("rcpt_test123", respRoundTrip.Meta.ReceiptId);

        // 4) 离线 schema 目录与 CLI AOT 序列化
        CliCapabilitiesSchemaResponse workerSchema = CliCapabilitiesCatalog.BuildSchema(topic: null, role: "worker", includeExamples: true);
        Assert.Equal(ProtocolConsts.COLLAB_PROTOCOL_VERSION, workerSchema.Protocol);
        Assert.Equal("worker", workerSchema.RoleFilter);
        Assert.False(workerSchema.GlobalOptions.AdditionalProperties);
        Assert.NotEmpty(workerSchema.Commands);
        Assert.All(workerSchema.Commands, c =>
        {
            Assert.Contains("worker", c.Roles);
            Assert.False(c.Parameters.AdditionalProperties);
            Assert.False(string.IsNullOrWhiteSpace(c.Example));
        });

        string schemaJson = JsonSerializer.Serialize(workerSchema, CliProtocolJsonContext.Default.CliCapabilitiesSchemaResponse);
        CliCapabilitiesSchemaResponse? parsedSchema = JsonSerializer.Deserialize(schemaJson, CliJsonContext.Default.CliCapabilitiesSchemaResponse);
        Assert.NotNull(parsedSchema);
        Assert.Equal(workerSchema.CommandCount, parsedSchema!.CommandCount);
        Assert.Throws<ArgumentException>(() => CliCapabilitiesCatalog.BuildSchema(topic: "nonexistent_topic"));
        Assert.Throws<ArgumentException>(() => CliCapabilitiesCatalog.BuildSchema(role: "superadmin"));

        // 5) CanonicalJsonHasher 键序无关稳定性
        string h1 = CanonicalJsonHasher.ComputeCanonicalSha256("""{"b":2,"a":{"y":true,"x":[1,2]}}""");
        string h2 = CanonicalJsonHasher.ComputeCanonicalSha256("""{"a":{"x":[1,2],"y":true},"b":2}""");
        string h3 = CanonicalJsonHasher.ComputeCanonicalSha256("""{"a":{"x":[2,1],"y":true},"b":2}""");
        Assert.Equal(h1, h2);
        Assert.NotEqual(h1, h3);
    }

    // 行为: 工单 Revision 幂等迁移与单调递增，元数据/文件/消息/范围变更严格递增且过期修订抛 StaleRevisionException(retryable=false)
    [Fact]
    public void TaskRevision_MigratesLegacyDb_MonotonicallyIncrements_AndRejectsStaleMutations()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-rev");
        Directory.CreateDirectory(repoRoot);
        BoardProjectConfig config = new()
        {
            RepositoryRoot = repoRoot,
            RepositoryName = "RevRepo",
            DataDirectory = Path.Combine(_tempRoot, "data-rev"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            AllowAgentSelfExpandScope = false
        };
        string dbPath = config.ResolveDatabasePath();
        Directory.CreateDirectory(Path.GetDirectoryName(dbPath)!);

        // 1) 模拟旧库无 Revision 列，验证 SqliteTaskRepository.Initialize 幂等迁移补齐默认值 1
        using (SqliteConnection legacyConn = new($"Data Source={dbPath};Mode=ReadWriteCreate"))
        {
            legacyConn.Open();
            using SqliteCommand cmd = legacyConn.CreateCommand();
            cmd.CommandText = """
                CREATE TABLE Tasks (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    ParentTaskId INTEGER NULL,
                    Title TEXT NOT NULL,
                    Description TEXT NOT NULL,
                    Priority INTEGER NOT NULL,
                    ExecutionMode INTEGER NOT NULL,
                    DispatchMode INTEGER NOT NULL DEFAULT 0,
                    Status INTEGER NOT NULL,
                    AutoMerge INTEGER NOT NULL,
                    AdapterName TEXT NOT NULL,
                    Model TEXT NOT NULL,
                    VerifyPreset TEXT NOT NULL,
                    SessionId TEXT NULL,
                    SessionTitle TEXT NULL,
                    BranchName TEXT NULL,
                    WorktreePath TEXT NULL,
                    PlanSummary TEXT NULL,
                    PlanDocPath TEXT NULL,
                    CompletionSummary TEXT NULL,
                    MergedCommitHash TEXT NULL,
                    LastError TEXT NULL,
                    RetryCount INTEGER NOT NULL DEFAULT 0,
                    CreatedAtUtc TEXT NOT NULL,
                    UpdatedAtUtc TEXT NOT NULL,
                    CompletedAtUtc TEXT NULL
                );
                INSERT INTO Tasks (Title, Description, Priority, ExecutionMode, Status, AutoMerge, AdapterName, Model, VerifyPreset, CreatedAtUtc, UpdatedAtUtc)
                VALUES ('Legacy Task', 'Old schema row', 50, 0, 0, 1, 'Antigravity', 'default', 'default', '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z');
                """;
            cmd.ExecuteNonQuery();
        }

        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        TaskItem? migrated = taskRepo.GetTask(1);
        Assert.NotNull(migrated);
        Assert.Equal(1, migrated!.Revision);

        BoardChangeNotifier notifier = new();
        TaskAttachmentService attSvc = new(new SqliteTaskAttachmentRepository(dbPath, taskRepo), taskRepo, config, notifier);
        TaskStorageService storageSvc = new(taskRepo, config, notifier, attSvc);
        TaskMessageService msgSvc = new(taskRepo, new SqliteTaskMessageRepository(dbPath, taskRepo), notifier);
        TaskGovernanceService govSvc = new(taskRepo, new SqliteTaskGovernanceRepository(taskRepo), config, storageSvc, notifier, msgSvc);
        TaskBoardService boardSvc = new(
            taskRepo,
            config,
            notifier,
            messageService: msgSvc,
            attachmentService: attSvc,
            storageService: storageSvc,
            governanceService: govSvc);

        // 2) 建单初值 Revision == 1
        TaskItem created = boardSvc.CreateTask(new CreateTaskRequest
        {
            Title = "Revision 单调性验证",
            Description = "初始描述",
            AllowedScopes = ["Src/A.cs"],
            SharedContextContent = "# shared"
        });
        Assert.Equal(1, created.Revision);
        Assert.Equal(1, boardSvc.GetTaskRevision(created.Id));

        // 3) 正常更新递增 Revision，过时 ExpectedRevision 抛出 StaleRevisionException(retryable=false)
        TaskItem afterUpdate = boardSvc.UpdateTask(created.Id, new UpdateTaskRequest
        {
            Title = "Revision 单调性验证 v2",
            ExpectedRevision = 1
        });
        Assert.True(afterUpdate.Revision > 1);
        long revAfterUpdate = afterUpdate.Revision;

        StaleRevisionException staleUpdateEx = Assert.Throws<StaleRevisionException>(() =>
            boardSvc.UpdateTask(created.Id, new UpdateTaskRequest
            {
                Title = "不应覆盖",
                ExpectedRevision = 1
            }));
        Assert.Equal(created.Id, staleUpdateEx.TaskId);
        Assert.Equal(1, staleUpdateEx.ExpectedRevision);
        Assert.Equal(revAfterUpdate, staleUpdateEx.CurrentRevision);
        Assert.False(staleUpdateEx.Retryable);

        // 4) 受管文件写/改/删均单调递增 Revision，且携带旧修订号报错
        storageSvc.WriteTextDocument(created.Id, "notes.md", "line1\n", expectedRevision: revAfterUpdate);
        long revAfterWrite = boardSvc.GetTaskRevision(created.Id);
        Assert.True(revAfterWrite > revAfterUpdate);

        Assert.Throws<StaleRevisionException>(() =>
            storageSvc.EditTextDocument(created.Id, "notes.md", "line1", "line2", expectedRevision: revAfterUpdate));

        storageSvc.EditTextDocument(created.Id, "notes.md", "line1", "line2", expectedRevision: revAfterWrite);
        long revAfterEdit = boardSvc.GetTaskRevision(created.Id);
        Assert.True(revAfterEdit > revAfterWrite);

        Assert.True(storageSvc.DeleteFile(created.Id, "notes.md", expectedRevision: revAfterEdit));
        long revAfterDelete = boardSvc.GetTaskRevision(created.Id);
        Assert.True(revAfterDelete > revAfterEdit);

        // 5) 消息确认递增 Revision
        msgSvc.SendMessage(created.Id, new SendTaskMessageRequest
        {
            SenderRole = Enum_MessageSenderRole.User,
            Kind = Enum_MessageKind.Instruction,
            Content = "请确认"
        });
        int acked = boardSvc.AcknowledgeTaskMessages(created.Id, expectedRevision: revAfterDelete);
        Assert.Equal(1, acked);
        long revAfterAck = boardSvc.GetTaskRevision(created.Id);
        Assert.True(revAfterAck > revAfterDelete);

        // 6) 扩范围申请与审批防陈旧
        var (pendingScope, autoApproved, _) = govSvc.RequestExpandScope(
            created.Id,
            ["Src/B.cs"],
            "需要修改 B",
            expectedRevision: revAfterAck);
        Assert.False(autoApproved);
        long revAfterExpandReq = boardSvc.GetTaskRevision(created.Id);
        Assert.True(revAfterExpandReq > revAfterAck);

        // 待审批期间工单被修改，使用旧修订号审批必须被拒绝
        boardSvc.UpdateTask(created.Id, new UpdateTaskRequest { Description = "人工补充了需求" });
        long revAfterHumanEdit = boardSvc.GetTaskRevision(created.Id);
        Assert.True(revAfterHumanEdit > revAfterExpandReq);

        Assert.Throws<StaleRevisionException>(() =>
            govSvc.ApproveExpandScope(
                created.Id,
                pendingRevisionId: pendingScope.Id,
                approvalText: "旧上下文审批",
                approvedBy: "user",
                approvalSource: "user:ui",
                expectedRevision: revAfterExpandReq));

        Assert.Throws<StaleRevisionException>(() =>
            govSvc.RejectExpandScope(
                created.Id,
                pendingRevisionId: pendingScope.Id,
                reason: "旧上下文驳回",
                rejectedBy: "user",
                rejectionSource: "user:ui",
                expectedRevision: revAfterExpandReq));

        // 核对最新修订号后可正常批准
        var (approvedScope, added) = govSvc.ApproveExpandScope(
            created.Id,
            pendingRevisionId: pendingScope.Id,
            approvalText: "已核对最新修订批准",
            approvedBy: "user",
            approvalSource: "user:ui",
            expectedRevision: revAfterHumanEdit);
        Assert.Equal(Enum_ScopeRevisionStatus.Approved, approvedScope.Status);
        Assert.Contains("Src/B.cs", added);
        Assert.True(boardSvc.GetTaskRevision(created.Id) > revAfterHumanEdit);
    }

    // 行为: /api/cli/invoke 支持 --key 幂等重放与 409 冲突、--if-revision 409、四态回执、--brief 字节压缩、GET /api/cli/schema 与过时方案审批拒绝
    [Fact]
    public async Task CliInvokeAndHttpApis_SupportIdempotency_StalePlanApproval_FourStateMeta_Brief_AndSchema()
    {
        string userHome = Path.Combine(_tempRoot, "home-api");
        string repoPath = CreateDirectoryRepo("repo-api");
        await using CollabTestHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "CollabRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        // 1) GET /api/cli/schema 返回协议头与封闭 Schema
        using (HttpResponseMessage schemaResp = await host.Client.GetAsync($"{ServerConsts.ROUTE_CLI_SCHEMA}?topic=task&role=worker&example=true"))
        {
            string schemaRaw = await schemaResp.Content.ReadAsStringAsync();
            Assert.True(schemaResp.StatusCode == HttpStatusCode.OK, $"Expected 200 but got {(int)schemaResp.StatusCode}: {schemaRaw}");
            Assert.Equal(ProtocolConsts.COLLAB_PROTOCOL_VERSION, Assert.Single(schemaResp.Headers.GetValues(ProtocolConsts.HEADER_PROTOCOL)));
            using JsonDocument schemaDoc = JsonDocument.Parse(schemaRaw);
            JsonElement schemaJson = schemaDoc.RootElement;
            Assert.Equal(ProtocolConsts.COLLAB_PROTOCOL_VERSION, schemaJson.GetProperty("protocol").GetString());
            Assert.Equal("task", schemaJson.GetProperty("topic").GetString());
            Assert.False(schemaJson.GetProperty("globalOptions").GetProperty("additionalProperties").GetBoolean());
        }

        // 2) 非法 idempotencyKey 返回 400 INVALID_ARGUMENTS
        (HttpResponseMessage badKeyResp, JsonElement badKeyBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_create_task", args = new { title = "BadKey" }, repoId = repo.Id, idempotencyKey = "-invalid key!" });
        using (badKeyResp)
        {
            Assert.Equal(HttpStatusCode.BadRequest, badKeyResp.StatusCode);
            Assert.Equal(ProtocolConsts.COLLAB_PROTOCOL_VERSION, Assert.Single(badKeyResp.Headers.GetValues(ProtocolConsts.HEADER_PROTOCOL)));
            Assert.Equal(CliErrorCodes.INVALID_ARGUMENTS, badKeyBody.GetProperty("error").GetProperty("code").GetString());
        }

        // 3) 幂等创建工单：首次 stateChanged=true, replayed=false；同键不同 JSON 键序重放返回相同 ID 且 replayed=true, stateChanged=false；同键异参返回 409 IDEMPOTENCY_KEY_CONFLICT
        long createdId;
        string firstReceiptId;
        (HttpResponseMessage createResp1, JsonElement createBody1) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_create_task",
                args = new
                {
                    title = "幂等测试工单",
                    description = new string('详', 1200),
                    priority = 60,
                    executionMode = "PlanOnly",
                    allowedScopes = new[] { "README.md" }
                },
                repoId = repo.Id,
                idempotencyKey = "create_idem_01"
            });
        using (createResp1)
        {
            Assert.Equal(HttpStatusCode.OK, createResp1.StatusCode);
            Assert.Equal(ProtocolConsts.COLLAB_PROTOCOL_VERSION, Assert.Single(createResp1.Headers.GetValues(ProtocolConsts.HEADER_PROTOCOL)));
            Assert.True(createBody1.GetProperty("ok").GetBoolean());
            createdId = createBody1.GetProperty("data").GetProperty("id").GetInt64();
            JsonElement meta1 = createBody1.GetProperty("meta");
            Assert.Equal(ProtocolConsts.COLLAB_PROTOCOL_VERSION, meta1.GetProperty("protocol").GetString());
            Assert.True(meta1.GetProperty("stateChanged").GetBoolean());
            Assert.False(meta1.GetProperty("replayed").GetBoolean());
            Assert.Equal(1, meta1.GetProperty("revisionAfter").GetInt64());
            firstReceiptId = meta1.GetProperty("receiptId").GetString()!;
            Assert.False(string.IsNullOrWhiteSpace(firstReceiptId));
        }

        // 重放（故意调换 args 属性顺序）
        (HttpResponseMessage createResp2, JsonElement createBody2) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_create_task",
                args = new
                {
                    allowedScopes = new[] { "README.md" },
                    executionMode = "PlanOnly",
                    priority = 60,
                    description = new string('详', 1200),
                    title = "幂等测试工单"
                },
                repoId = repo.Id,
                idempotencyKey = "create_idem_01"
            });
        using (createResp2)
        {
            Assert.Equal(HttpStatusCode.OK, createResp2.StatusCode);
            Assert.Equal(createdId, createBody2.GetProperty("data").GetProperty("id").GetInt64());
            JsonElement meta2 = createBody2.GetProperty("meta");
            Assert.True(meta2.GetProperty("replayed").GetBoolean());
            Assert.False(meta2.GetProperty("stateChanged").GetBoolean());
            Assert.Equal(firstReceiptId, meta2.GetProperty("receiptId").GetString());
        }

        // 确认未重复建单
        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);
        Assert.Single(ctx.BoardService.ListTasks());

        // 同键异参 -> 409 IDEMPOTENCY_KEY_CONFLICT
        (HttpResponseMessage conflictResp, JsonElement conflictBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_create_task",
                args = new { title = "不同标题触发冲突", priority = 60 },
                repoId = repo.Id,
                idempotencyKey = "create_idem_01"
            });
        using (conflictResp)
        {
            Assert.Equal(HttpStatusCode.Conflict, conflictResp.StatusCode);
            Assert.Equal(CliErrorCodes.IDEMPOTENCY_KEY_CONFLICT, conflictBody.GetProperty("error").GetProperty("code").GetString());
        }

        // 4) --if-revision 过时拒绝与正常递增四态回执
        (HttpResponseMessage updOkResp, JsonElement updOkBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_update_task",
                args = new { taskId = createdId, title = "修订2标题" },
                repoId = repo.Id,
                ifRevision = 1
            });
        long rev2;
        using (updOkResp)
        {
            Assert.Equal(HttpStatusCode.OK, updOkResp.StatusCode);
            JsonElement meta = updOkBody.GetProperty("meta");
            Assert.Equal(1, meta.GetProperty("revisionBefore").GetInt64());
            rev2 = meta.GetProperty("revisionAfter").GetInt64();
            Assert.True(rev2 > 1);
            Assert.True(meta.GetProperty("stateChanged").GetBoolean());
        }

        (HttpResponseMessage staleCliResp, JsonElement staleCliBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_update_task",
                args = new { taskId = createdId, title = "过时修订写入" },
                repoId = repo.Id,
                ifRevision = 1
            });
        using (staleCliResp)
        {
            Assert.Equal(HttpStatusCode.Conflict, staleCliResp.StatusCode);
            Assert.Equal(CliErrorCodes.STALE_REVISION, staleCliBody.GetProperty("error").GetProperty("code").GetString());
            JsonElement details = staleCliBody.GetProperty("error").GetProperty("details");
            Assert.Equal(createdId, details.GetProperty("taskId").GetInt64());
            Assert.Equal(1, details.GetProperty("expectedRevision").GetInt64());
            Assert.Equal(rev2, details.GetProperty("currentRevision").GetInt64());
            Assert.False(details.GetProperty("retryable").GetBoolean());
        }

        // 5) Plan 审批防陈旧（POST /api/tasks/{id}/approve-plan 带过时 ExpectedRevision 返回 409 STALE_REVISION）
        ctx.BoardService.PublishTask(createdId);
        TaskItem? claimedForPlan = ctx.BoardService.TryClaimNextQueuedTask();
        Assert.NotNull(claimedForPlan);
        ctx.BoardService.MarkPlanSubmitted(createdId, "方案摘要", "plan.md", "# 方案内容", ["README.md"]);
        long revAtPlanReady = ctx.BoardService.GetTaskRevision(createdId);
        // 审批等待期间发生修改
        ctx.BoardService.UpdateTask(createdId, new UpdateTaskRequest { Description = "等待审批期间人工追加约束" });
        long revAfterHumanChange = ctx.BoardService.GetTaskRevision(createdId);
        Assert.True(revAfterHumanChange > revAtPlanReady);

        using (HttpResponseMessage approveStaleResp = await host.Client.PostAsJsonAsync(
            $"/api/tasks/{createdId}/approve-plan?repo={Uri.EscapeDataString(repo.Id)}",
            new { launchNewSession = false, expectedRevision = revAtPlanReady }))
        {
            Assert.Equal(HttpStatusCode.Conflict, approveStaleResp.StatusCode);
            JsonElement staleApprove = await approveStaleResp.Content.ReadFromJsonAsync<JsonElement>();
            Assert.Equal(CliErrorCodes.STALE_REVISION, staleApprove.GetProperty("code").GetString());
            Assert.False(staleApprove.GetProperty("retryable").GetBoolean());
        }

        // 6) --brief 字节压缩验证（board_get_task / board_list_tasks / board_manage_governance / board_list_messages / board_manage_attachments）
        ctx.MessageService.SendMessage(createdId, new SendTaskMessageRequest
        {
            SenderRole = Enum_MessageSenderRole.User,
            Kind = Enum_MessageKind.Notice,
            Content = new string('文', 800)
        });
        ctx.StorageService.WriteTextDocument(createdId, "large.md", new string('段', 1500));

        string[] briefTools =
        [
            "board_get_task",
            "board_list_tasks",
            "board_manage_governance",
            "board_list_messages",
            "board_manage_attachments"
        ];
        foreach (string tool in briefTools)
        {
            object toolArgs = tool switch
            {
                "board_list_tasks" => new { },
                "board_manage_governance" => new { action = "get", taskId = createdId },
                "board_manage_attachments" => new { action = "list", taskId = createdId },
                "board_list_messages" => new { taskId = createdId, markRead = false },
                _ => new { taskId = createdId, includeFull = true }
            };

            (HttpResponseMessage fullResp, JsonElement fullBody) = await PostCliInvokeAsync(
                host.Client,
                new { tool, args = toolArgs, repoId = repo.Id, brief = false });
            (HttpResponseMessage briefResp, JsonElement briefBody) = await PostCliInvokeAsync(
                host.Client,
                new { tool, args = toolArgs, repoId = repo.Id, brief = true });
            using (fullResp)
            using (briefResp)
            {
                Assert.Equal(HttpStatusCode.OK, fullResp.StatusCode);
                Assert.Equal(HttpStatusCode.OK, briefResp.StatusCode);
                int fullBytes = Encoding.UTF8.GetByteCount(fullBody.GetProperty("data").GetRawText());
                int briefBytes = Encoding.UTF8.GetByteCount(briefBody.GetProperty("data").GetRawText());
                Assert.True(briefBody.GetProperty("data").GetProperty("brief").GetBoolean());
                Assert.True(briefBytes < fullBytes, $"Expected --brief ({briefBytes}B) < full ({fullBytes}B) for {tool}");
                Assert.False(briefBody.GetProperty("meta").GetProperty("stateChanged").GetBoolean());
            }
        }

        // 7) 额外校验 CliBriefResponseProjector 对 board_workflow_run / board_submit_for_merge / board_run_tests 的裁剪压缩
        using (JsonDocument wfDoc = JsonDocument.Parse($$"""
            {
                "succeeded": true,
                "run": { "runId": "wft_1", "workflowId": "global:f", "taskId": 1, "status": "Running", "currentStepId": "s1" },
                "currentPrompt": { "stepId": "s1", "stepTitle": "Step 1", "renderedPrompt": "{{new string('P', 1200)}}" },
                "executions": [ { "executionId": "e1", "stepId": "s1", "status": "Running", "summary": "{{new string('S', 600)}}" } ]
            }
            """))
        {
            JsonElement briefWf = CliBriefResponseProjector.Project("board_workflow_run", wfDoc.RootElement);
            Assert.True(briefWf.GetProperty("brief").GetBoolean());
            Assert.Equal("wft_1", briefWf.GetProperty("runId").GetString());
            Assert.True(Encoding.UTF8.GetByteCount(briefWf.GetRawText()) < Encoding.UTF8.GetByteCount(wfDoc.RootElement.GetRawText()));
        }

        using (JsonDocument submitDoc = JsonDocument.Parse($$"""
            {
                "id": 1,
                "revision": 5,
                "status": "MergeQueued",
                "autoMerge": true,
                "branchName": "task/t-1",
                "instruction": "{{new string('I', 800)}}",
                "message": "已入队列"
            }
            """))
        {
            JsonElement briefSubmit = CliBriefResponseProjector.Project("board_submit_for_merge", submitDoc.RootElement);
            Assert.True(briefSubmit.GetProperty("brief").GetBoolean());
            Assert.Equal(5, briefSubmit.GetProperty("revision").GetInt64());
            Assert.True(Encoding.UTF8.GetByteCount(briefSubmit.GetRawText()) < Encoding.UTF8.GetByteCount(submitDoc.RootElement.GetRawText()));
        }

        using (JsonDocument testDoc = JsonDocument.Parse($$"""
            {
                "run": { "runId": "tr_1", "taskId": 1, "status": "Passed", "verifyPreset": "default", "durationMs": 4200, "summary": "{{new string('T', 600)}}", "output": "{{new string('L', 2000)}}" },
                "waitTestCommand": "agentboard wait test tr_1"
            }
            """))
        {
            JsonElement briefTest = CliBriefResponseProjector.Project("board_run_tests", testDoc.RootElement);
            Assert.True(briefTest.GetProperty("brief").GetBoolean());
            Assert.Equal("tr_1", briefTest.GetProperty("runId").GetString());
            Assert.True(Encoding.UTF8.GetByteCount(briefTest.GetRawText()) < Encoding.UTF8.GetByteCount(testDoc.RootElement.GetRawText()));
        }
    }

    // 行为: 工作流审批防陈旧（待审批期间工单 Revision 变化时，HTTP /api/workflows/runs/{runId}/approval 返回 409 STALE_REVISION）
    [Fact]
    public async Task WorkflowApproval_RejectsStaleExpectedTaskRevision_With409()
    {
        string userHome = Path.Combine(_tempRoot, "home-wf-stale");
        string repoPath = CreateDirectoryRepo("repo-wf-stale");
        await using CollabTestHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "WfStaleRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);
        WorkflowSaveResult saved = host.Manager.SessionLocalWorkflowService
            .CreateLibraryStore(repoPath)
            .Save("collab-approval-flow", ApprovalFlowYaml, WorkflowSaveScope.Global);
        Assert.True(saved.Succeeded);

        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "工作流审批防陈旧工单",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "global:collab-approval-flow",
            PublishImmediately = true
        });
        TaskItem? claimed = ctx.BoardService.TryClaimNextQueuedTask();
        Assert.NotNull(claimed);

        WorkflowTaskOperationResult dispatched = await ctx.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimed!, CancellationToken.None);
        Assert.True(dispatched.Succeeded);
        string runId = dispatched.Run!.RunId;

        // 等待 draft 步骤执行记录进入 Running 且 SessionId 落库后再推进
        WorkflowTaskRunSnapshot? snap = await WaitForStepRunningWithSessionAsync(ctx, runId, "draft");
        Assert.NotNull(snap);
        string draftToken = snap!.Run.CurrentStepToken!;

        WorkflowTaskOperationResult advanced = await ctx.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = draftToken, Succeeded = true, Summary = "draft done" },
            CancellationToken.None);
        Assert.True(advanced.Succeeded);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, advanced.Run!.Status);

        WorkflowPendingApprovalSnapshot? pending = ctx.WorkflowCoordinator.GetPendingApproval(runId);
        Assert.NotNull(pending);
        Assert.True(pending!.TaskRevision is > 0);
        long capturedTaskRev = pending.TaskRevision!.Value;

        // 模拟人工在待审批期间修改了工单（Revision 递增）
        ctx.BoardService.UpdateTask(task.Id, new UpdateTaskRequest { Description = "审批前变更了需求范围" });
        long latestTaskRev = ctx.BoardService.GetTaskRevision(task.Id);
        Assert.True(latestTaskRev > capturedTaskRev);

        // 带旧 ExpectedTaskRevision 发起审批 -> 409 STALE_REVISION
        using (HttpResponseMessage staleResp = await host.Client.PostAsJsonAsync(
            $"/api/workflows/runs/{Uri.EscapeDataString(runId)}/approval?repo={Uri.EscapeDataString(repo.Id)}",
            new
            {
                approved = true,
                approvalNonce = pending.ApprovalNonce,
                note = "stale approval",
                expectedTaskRevision = capturedTaskRev
            }))
        {
            string raw = await staleResp.Content.ReadAsStringAsync();
            Assert.True(staleResp.StatusCode == HttpStatusCode.Conflict, $"Expected 409 but got {(int)staleResp.StatusCode}: {raw}");
            using JsonDocument doc = JsonDocument.Parse(raw);
            JsonElement body = doc.RootElement;
            Assert.Equal(CliErrorCodes.STALE_REVISION, body.GetProperty("code").GetString());
            Assert.Equal(capturedTaskRev, body.GetProperty("expectedRevision").GetInt64());
            Assert.Equal(latestTaskRev, body.GetProperty("currentRevision").GetInt64());
            Assert.False(body.GetProperty("retryable").GetBoolean());
        }

        // 使用最新 Revision 审批则成功
        using (HttpResponseMessage okResp = await host.Client.PostAsJsonAsync(
            $"/api/workflows/runs/{Uri.EscapeDataString(runId)}/approval?repo={Uri.EscapeDataString(repo.Id)}",
            new
            {
                approved = true,
                approvalNonce = pending.ApprovalNonce,
                note = "fresh approval",
                expectedTaskRevision = latestTaskRev
            }))
        {
            Assert.Equal(HttpStatusCode.OK, okResp.StatusCode);
        }
    }

    // 行为: CliIdempotencyStore 24h TTL 自动过期清理与 AgentBoard.Cli 进程离线 schema / --key / --if-revision / --brief 端到端闭环
    [Fact]
    public async Task CliProcess_OfflineSchema_AndOnlineFlags_WorkEndToEnd()
    {
        // 1) 幂等表 TTL 过期后允许重新执行
        string idemDbPath = Path.Combine(_tempRoot, "idem-ttl.db");
        CliIdempotencyStore store = new(idemDbPath);
        store.Initialize();
        DateTimeOffset t0 = new(2026, 12, 25, 0, 0, 0, TimeSpan.Zero);
        store.Save(new CliIdempotencyRecord
        {
            RepoId = "r1",
            Tool = "board_create_task",
            IdempotencyKey = "k1",
            RequestSha256 = "abc123",
            ResponseDataJson = "{\"id\":1}",
            ResponseText = "{\"id\":1}",
            ReceiptId = "rcpt_1",
            CreatedAtUtc = t0
        }, ttl: TimeSpan.FromHours(24), nowUtc: t0);

        Assert.Equal(CliIdempotencyLookupStatus.ReplayHit, store.Lookup("r1", "board_create_task", "k1", "abc123", t0.AddHours(23)).Status);
        Assert.Equal(CliIdempotencyLookupStatus.DigestConflict, store.Lookup("r1", "board_create_task", "k1", "other", t0.AddHours(23)).Status);
        Assert.Equal(CliIdempotencyLookupStatus.Miss, store.Lookup("r1", "board_create_task", "k1", "other", t0.AddHours(24).AddSeconds(1)).Status);

        // 2) 离线运行 agentboard schema（指向不可达端口 + --no-auto-start，验证完全离线零服务端依赖）
        string userHome = Path.Combine(_tempRoot, "home-cli-e2e");
        CliRunResult offlineSchema = await RunCliAsync(
            ["schema", "task", "--role", "worker", "--example", "--no-auto-start"],
            "http://127.0.0.1:1",
            userHome);
        Assert.Equal(CliExitCodes.Success, offlineSchema.ExitCode);
        using (JsonDocument doc = JsonDocument.Parse(offlineSchema.StdOut))
        {
            Assert.Equal(ProtocolConsts.COLLAB_PROTOCOL_VERSION, doc.RootElement.GetProperty("protocol").GetString());
            Assert.Equal("task", doc.RootElement.GetProperty("topic").GetString());
            Assert.Equal("worker", doc.RootElement.GetProperty("roleFilter").GetString());
            Assert.True(doc.RootElement.GetProperty("commandCount").GetInt32() >= 1);
        }

        // 3) 非法 --key 本地立即退出码 2
        CliRunResult badKeyCli = await RunCliAsync(
            ["task", "list", "--key", "bad key!", "--no-auto-start"],
            "http://127.0.0.1:1",
            userHome);
        Assert.Equal(CliExitCodes.InvalidArguments, badKeyCli.ExitCode);

        // 4) 端到端 --key + --if-revision + --brief
        string repoPath = CreateDirectoryRepo("repo-cli-e2e");
        await using CollabTestHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "CliE2eRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        CliRunResult c1 = await RunCliAsync(
            ["task", "create", "-t", "CLI幂等任务", "--key", "cli_key_1", "--repo", repo.Id],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, c1.ExitCode);
        long taskId;
        using (JsonDocument doc = JsonDocument.Parse(c1.StdOut))
        {
            taskId = doc.RootElement.GetProperty("data").GetProperty("id").GetInt64();
            Assert.False(doc.RootElement.GetProperty("meta").GetProperty("replayed").GetBoolean());
        }

        CliRunResult c2 = await RunCliAsync(
            ["task", "create", "-t", "CLI幂等任务", "--key", "cli_key_1", "--repo", repo.Id],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, c2.ExitCode);
        using (JsonDocument doc = JsonDocument.Parse(c2.StdOut))
        {
            Assert.Equal(taskId, doc.RootElement.GetProperty("data").GetProperty("id").GetInt64());
            Assert.True(doc.RootElement.GetProperty("meta").GetProperty("replayed").GetBoolean());
            Assert.False(doc.RootElement.GetProperty("meta").GetProperty("stateChanged").GetBoolean());
        }

        CliRunResult staleUpd = await RunCliAsync(
            ["task", "update", taskId.ToString(), "-t", "过期更新", "--if-revision", "99", "--repo", repo.Id],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.ConflictOrGovernanceGate, staleUpd.ExitCode);
        Assert.Contains(CliErrorCodes.STALE_REVISION, staleUpd.StdErr, StringComparison.Ordinal);

        CliRunResult briefGet = await RunCliAsync(
            ["task", "get", taskId.ToString(), "--brief", "--repo", repo.Id],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, briefGet.ExitCode);
        using (JsonDocument doc = JsonDocument.Parse(briefGet.StdOut))
        {
            Assert.True(doc.RootElement.GetProperty("data").GetProperty("brief").GetBoolean());
            Assert.Equal(1, doc.RootElement.GetProperty("data").GetProperty("revision").GetInt64());
        }
    }

    private string CreateDirectoryRepo(string name)
    {
        string path = Path.Combine(_tempRoot, name);
        Directory.CreateDirectory(path);
        File.WriteAllText(Path.Combine(path, "README.md"), $"# {name}\n", new UTF8Encoding(false));
        return path;
    }

    private static async Task<WorkflowTaskRunSnapshot?> WaitForStepRunningWithSessionAsync(
        BoardRepositoryContext ctx,
        string runId,
        string stepId)
    {
        DateTimeOffset deadline = DateTimeOffset.UtcNow.AddSeconds(10);
        while (DateTimeOffset.UtcNow < deadline)
        {
            WorkflowTaskRunSnapshot? snap = ctx.WorkflowCoordinator.GetRunSnapshot(runId);
            if (snap is not null
                && string.Equals(snap.Run.CurrentStepId, stepId, StringComparison.Ordinal)
                && !string.IsNullOrWhiteSpace(snap.Run.CurrentExecutionId))
            {
                WorkflowStepExecutionRecord? exec = snap.Executions.FirstOrDefault(e => e.ExecutionId == snap.Run.CurrentExecutionId);
                if (exec is not null && exec.Status == WorkflowStepExecutionStatus.Running && !string.IsNullOrWhiteSpace(exec.SessionId))
                {
                    return snap;
                }
            }

            await Task.Delay(50);
        }

        return ctx.WorkflowCoordinator.GetRunSnapshot(runId);
    }

    private static async Task<(HttpResponseMessage Response, JsonElement Body)> PostCliInvokeAsync(
        HttpClient client,
        object payload)
    {
        string json = JsonSerializer.Serialize(payload, WebJsonOptions);
        using HttpRequestMessage req = new(HttpMethod.Post, ServerConsts.ROUTE_CLI_INVOKE)
        {
            Content = new StringContent(json, Encoding.UTF8, "application/json")
        };
        HttpResponseMessage resp = await client.SendAsync(req);
        string raw = await resp.Content.ReadAsStringAsync();
        using JsonDocument doc = JsonDocument.Parse(raw);
        return (resp, doc.RootElement.Clone());
    }

    private static string ResolveCliExecutablePath()
    {
        string baseDir = AppContext.BaseDirectory;
        string exeName = OperatingSystem.IsWindows() ? "agentboard.exe" : "agentboard";
        string besideTest = Path.Combine(baseDir, exeName);
        if (File.Exists(besideTest))
        {
            return besideTest;
        }

        string dllBesideTest = Path.Combine(baseDir, "agentboard.dll");
        if (File.Exists(dllBesideTest))
        {
            return dllBesideTest;
        }

        throw new FileNotFoundException($"无法在测试输出目录找到已构建的 {exeName} 或 agentboard.dll：{baseDir}");
    }

    private static async Task<CliRunResult> RunCliAsync(
        IReadOnlyList<string> args,
        string serverBaseUrl,
        string userHome)
    {
        string cliBin = ResolveCliExecutablePath();
        bool viaDotnet = cliBin.EndsWith(".dll", StringComparison.OrdinalIgnoreCase);
        ProcessStartInfo psi = new()
        {
            FileName = viaDotnet ? "dotnet" : cliBin,
            WorkingDirectory = AppContext.BaseDirectory,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            StandardOutputEncoding = new UTF8Encoding(false),
            StandardErrorEncoding = new UTF8Encoding(false),
            UseShellExecute = false,
            CreateNoWindow = true
        };
        if (viaDotnet)
        {
            psi.ArgumentList.Add(cliBin);
        }
        foreach (string a in args)
        {
            psi.ArgumentList.Add(a);
        }

        string[] cleanKeys =
        [
            ProtocolConsts.ENV_REPO_ID,
            ProtocolConsts.ENV_TASK_ID,
            ProtocolConsts.ENV_SESSION_ID,
            ProtocolConsts.ENV_ROLE,
            ProtocolConsts.ENV_TOOL_PROFILE,
            ProtocolConsts.ENV_SERVER_BIN,
            ProtocolConsts.ENV_PASEO_AGENT_ID,
            ProtocolConsts.ENV_PASEO_WORKSPACE_ID,
            ProtocolConsts.ENV_PASEO_AGENT_CWD,
            ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID,
            ProtocolConsts.ENV_ANTIGRAVITY_ROOT_CONVERSATION_ID,
            ProtocolConsts.ENV_ANTIGRAVITY_LS_ADDRESS,
            ProtocolConsts.ENV_ANTIGRAVITY_CSRF_TOKEN,
            ProtocolConsts.ENV_ANTIGRAVITY_PROJECT_ID
        ];
        foreach (string key in cleanKeys)
        {
            psi.Environment.Remove(key);
        }

        psi.Environment[ProtocolConsts.ENV_SERVER_URL] = serverBaseUrl;
        psi.Environment[ProtocolConsts.ENV_USER_HOME] = userHome;

        using Process proc = Process.Start(psi) ?? throw new InvalidOperationException("启动 CLI 失败。");
        Task<string> outTask = proc.StandardOutput.ReadToEndAsync();
        Task<string> errTask = proc.StandardError.ReadToEndAsync();
        using CancellationTokenSource cts = new(TimeSpan.FromSeconds(30));
        await proc.WaitForExitAsync(cts.Token);
        return new CliRunResult(proc.ExitCode, await outTask, await errTask);
    }

    private static async Task<CollabTestHost> StartTestHostAsync(string userHome)
    {
        Directory.CreateDirectory(userHome);
        int port = ReserveFreePort();
        string baseUrl = $"http://127.0.0.1:{port}";

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.Logging.ClearProviders();
        builder.WebHost.UseUrls(baseUrl);
        builder.Services.ConfigureHttpJsonOptions(o =>
        {
            o.SerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
            o.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });

        BoardChangeNotifier notifier = new();
        UserBoardConfigStore userStore = new(userHome);
        HarnessAdapterRegistry adapterRegistry = new([new StubCollabAdapter()]);
        ProcessRunner processRunner = new();
        BoardLogStore globalLogStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"));
        BoardRepositoryManager manager = new(userStore, notifier, adapterRegistry, processRunner, globalLogStore, NullLoggerFactory.Instance);
        SessionLocalWorkflowService sessionLocal = manager.SessionLocalWorkflowService;
        builder.Services.AddHttpClient();
        builder.Services.AddSingleton(userStore);
        builder.Services.AddSingleton(notifier);
        builder.Services.AddSingleton<IProcessRunner>(processRunner);
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(sessionLocal);
        builder.Services.AddSingleton(adapterRegistry);
        builder.Services.AddSingleton(new AntigravityConnectionStore(Path.Combine(userHome, "ag-conn.json")));
        builder.Services.AddSingleton(sp => new UpdateService(
            userStore,
            manager,
            sp.GetRequiredService<IHttpClientFactory>(),
            processRunner,
            notifier,
            NullLogger<UpdateService>.Instance));
        builder.Services.AddSingleton(sp => new MultiRepoMcpDispatcher(
            manager,
            NullLogger<MultiRepoMcpDispatcher>.Instance,
            sp.GetRequiredService<UpdateService>(),
            sessionLocalWorkflowService: sessionLocal));

        WebApplication app = builder.Build();
        app.MapBoardApi();
        app.MapWorkflowApi();
        app.MapCliApi();

        await app.StartAsync();
        HttpClient client = new() { BaseAddress = new Uri(baseUrl), Timeout = TimeSpan.FromSeconds(30) };
        return new CollabTestHost(app, manager, client, baseUrl);
    }

    private static int ReserveFreePort()
    {
        using TcpListener listener = new(IPAddress.Loopback, 0);
        listener.Start();
        return ((IPEndPoint)listener.LocalEndpoint).Port;
    }

    private sealed record CliRunResult(int ExitCode, string StdOut, string StdErr);

    private sealed class CollabTestHost(WebApplication app, BoardRepositoryManager manager, HttpClient client, string baseUrl) : IAsyncDisposable
    {
        public BoardRepositoryManager Manager { get; } = manager;
        public HttpClient Client { get; } = client;
        public string BaseUrl { get; } = baseUrl;

        public async ValueTask DisposeAsync()
        {
            Client.Dispose();
            await app.StopAsync();
            await app.DisposeAsync();
            await Manager.DisposeAsync();
        }
    }

    private sealed class StubCollabAdapter : IHarnessAdapter
    {
        public string Name => AdapterConsts.ADAPTER_PASEO;
        public bool IsAvailable => true;
        public string StatusSummary => "Stub available";
        public string BuildSessionOpenHint(string sessionId) => $"stub:{sessionId}";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"stub-sess-{Guid.NewGuid():N}",
                SessionTitle = request.SessionTitle
            });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);
    }
}
