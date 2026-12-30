using System.Collections.Concurrent;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Protocol;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

/// <summary>
/// v0.13.0 Wave 1 (Pkg-W1-1) 单元测试：
/// - SQLite 老库列迁移兼容（Tasks / WorkflowRuns / WorkflowStepExecutions）与原子 CAS 方法；
/// - 高熵能力令牌签发、SHA-256 哈希落库、[JsonIgnore] 零泄露、FixedTimeEquals 校验；
/// - ParentEscalationEvent 扩展、ProtocolConsts 新头常量、CliExitCodes 5 个 403 错误码；
/// - create-batch 顶层默认 parentTaskId + 大小写不敏感白名单 + PlanOnly 0 子单 warning；
/// - CancelTaskAsync 防自杀精准排除（保护 callerSessionId / SourceDesign / OrchestratorBindWait / WakeBoundSession / CreatorSessionId，不漏杀子单独立施工会话）；
/// - WorkflowRuntimeEngine 五处步骤 Model 模板渲染与回退。
/// </summary>
public sealed class V013CreatorSessionCancelAndBatchTests : IDisposable
{
    private readonly string _tempRoot;

    public V013CreatorSessionCancelAndBatchTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), "AgentBoardV013W1_1", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        AgentBoard.Tests.TestHelpers.TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理句柄延迟。
        }
    }

    [Fact]
    public void LegacySqliteDatabases_MigrateIdempotently_AndReadNullColumnsSafely()
    {
        string dbPath = Path.Combine(_tempRoot, "legacy-board.db");
        string now = DateTimeOffset.UtcNow.ToString("O");

        // 1) 手动构造不含 v0.13.0 新列的旧版 Tasks / WorkflowRuns / WorkflowStepExecutions 表并插入历史行
        using (SqliteConnection conn = new(new SqliteConnectionStringBuilder { DataSource = dbPath, Mode = SqliteOpenMode.ReadWriteCreate }.ToString()))
        {
            conn.Open();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = $$"""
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
                    DeliveredBranchHash TEXT NULL,
                    BaselineCommitHash TEXT NULL,
                    AutoCompleteOnIdlePush INTEGER NOT NULL DEFAULT 0,
                    LastError TEXT NULL,
                    RetryCount INTEGER NOT NULL DEFAULT 0,
                    WaitingSinceUtc TEXT NULL,
                    WaitTimeoutAtUtc TEXT NULL,
                    WaitingForTaskIdsJson TEXT NULL,
                    WaitMode INTEGER NOT NULL DEFAULT 0,
                    WaitResumeStatus INTEGER NULL,
                    WaitReason TEXT NULL,
                    CreatedAtUtc TEXT NOT NULL,
                    UpdatedAtUtc TEXT NOT NULL,
                    CompletedAtUtc TEXT NULL
                );
                INSERT INTO Tasks (
                    Title, Description, Priority, ExecutionMode, Status, AutoMerge,
                    AdapterName, Model, VerifyPreset, CreatedAtUtc, UpdatedAtUtc
                ) VALUES (
                    'LegacyTask', 'Old row before v0.13.0', 50, 0, 0, 1,
                    'paseo', 'default', 'default', '{{now}}', '{{now}}'
                );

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
                INSERT INTO WorkflowRuns (
                    RunId, CarrierKind, TaskId, WorkflowId, WorkflowName, WorkflowSourceSha256,
                    CompiledGraphJson, InputsJson, Status, TotalStepsExecuted,
                    StepGlobalAttemptsJson, LoopDomainIterationsJson, StepOutputsJson,
                    CreatedAtUtc, UpdatedAtUtc
                ) VALUES (
                    'wft_legacy_001', 1, 1, 'builtin:direct-feature', 'direct-feature', 'sha-old',
                    '{}', '{}', 0, 1, '{}', '{}', '{}', '{{now}}', '{{now}}'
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
                INSERT INTO WorkflowStepExecutions (
                    ExecutionId, RunId, Sequence, StepId, StepKind, GlobalAttempt, LoopIteration,
                    StepToken, Status, StartedAtUtc
                ) VALUES (
                    'exec_legacy_001', 'wft_legacy_001', 1, 'implement', 0, 1, 0,
                    'tok_old', 1, '{{now}}'
                );
                """;
            cmd.ExecuteNonQuery();
        }

        // 2) 连续两次 Initialize 均幂等成功，老行空列安全读出
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        taskRepo.Initialize();

        SqliteWorkflowRunRepository wfRepo = new(taskRepo);
        wfRepo.Initialize();
        wfRepo.Initialize();

        TaskItem? legacyTask = taskRepo.GetTask(1);
        Assert.NotNull(legacyTask);
        Assert.Equal("LegacyTask", legacyTask!.Title);
        Assert.Null(legacyTask.CreatorSessionId);
        Assert.Null(legacyTask.CreatorAdapterName);
        Assert.Null(legacyTask.OrchestratorTokenHash);

        // 写入并回读新列
        legacyTask.CreatorSessionId = "orch-sess-1";
        legacyTask.CreatorAdapterName = "paseo";
        legacyTask.OrchestratorTokenHash = OrchestratorTokenHelper.ComputeHashHex("abt_test_token");
        taskRepo.UpdateTask(legacyTask);

        TaskItem? updatedTask = taskRepo.GetTask(1);
        Assert.NotNull(updatedTask);
        Assert.Equal("orch-sess-1", updatedTask!.CreatorSessionId);
        Assert.Equal("paseo", updatedTask.CreatorAdapterName);
        Assert.Equal(legacyTask.OrchestratorTokenHash, updatedTask.OrchestratorTokenHash);

        WorkflowRunRecord? legacyRun = wfRepo.GetRun("wft_legacy_001");
        Assert.NotNull(legacyRun);
        Assert.Null(legacyRun!.CreatorSessionId);
        Assert.Null(legacyRun.CreatorAdapterName);
        Assert.Null(legacyRun.OrchestratorTokenHash);

        legacyRun.CreatorSessionId = "wf-orch-1";
        legacyRun.CreatorAdapterName = "claude";
        legacyRun.OrchestratorTokenHash = OrchestratorTokenHelper.ComputeHashHex("abt_wf_token");
        wfRepo.UpdateRun(legacyRun);

        WorkflowRunRecord? updatedRun = wfRepo.GetRun("wft_legacy_001");
        Assert.NotNull(updatedRun);
        Assert.Equal("wf-orch-1", updatedRun!.CreatorSessionId);
        Assert.Equal("claude", updatedRun.CreatorAdapterName);
        Assert.Equal(legacyRun.OrchestratorTokenHash, updatedRun.OrchestratorTokenHash);

        WorkflowStepExecutionRecord? legacyExec = wfRepo.GetStepExecution("exec_legacy_001");
        Assert.NotNull(legacyExec);
        Assert.False(legacyExec!.FlakyAutoRetried);
        Assert.Null(legacyExec.IdleNudgedAtUtc);
        Assert.Null(legacyExec.IdleEscalatedAtUtc);
    }

    [Fact]
    public void WorkflowStepExecution_AtomicCasMethods_EnforceSingleTransitionAndActiveGuard()
    {
        string dbPath = Path.Combine(_tempRoot, "wf-cas.db");
        SqliteWorkflowRunRepository wfRepo = new(dbPath);
        wfRepo.Initialize();

        DateTimeOffset t0 = DateTimeOffset.UtcNow;
        wfRepo.InsertRun(new WorkflowRunRecord
        {
            RunId = "wft_cas_1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 10,
            WorkflowId = "builtin:direct-feature",
            WorkflowName = "direct-feature",
            WorkflowSourceSha256 = "sha",
            CompiledGraphJson = "{}",
            InputsJson = "{}",
            Status = WorkflowRunStatus.Running,
            CreatorSessionId = "orch-1",
            CreatorAdapterName = "paseo",
            OrchestratorTokenHash = OrchestratorTokenHelper.ComputeHashHex("abt_run_token"),
            CreatedAtUtc = t0,
            UpdatedAtUtc = t0
        });

        wfRepo.InsertStepExecution(new WorkflowStepExecutionRecord
        {
            ExecutionId = "exec_active",
            RunId = "wft_cas_1",
            Sequence = 1,
            StepId = "verify",
            StepKind = WorkflowStepKind.Verify,
            GlobalAttempt = 1,
            LoopIteration = 0,
            StepToken = "tok_1",
            Status = WorkflowStepExecutionStatus.Running,
            StartedAtUtc = t0
        });

        wfRepo.InsertStepExecution(new WorkflowStepExecutionRecord
        {
            ExecutionId = "exec_ended",
            RunId = "wft_cas_1",
            Sequence = 2,
            StepId = "implement",
            StepKind = WorkflowStepKind.Agent,
            GlobalAttempt = 1,
            LoopIteration = 0,
            StepToken = "tok_2",
            Status = WorkflowStepExecutionStatus.Completed,
            StartedAtUtc = t0,
            EndedAtUtc = t0.AddMinutes(1)
        });

        // FlakyAutoRetried: 0 -> 1 仅首次成功
        Assert.True(wfRepo.TryMarkStepFlakyAutoRetried("wft_cas_1", "exec_active"));
        Assert.False(wfRepo.TryMarkStepFlakyAutoRetried("wft_cas_1", "exec_active"));
        Assert.False(wfRepo.TryMarkStepFlakyAutoRetried("wft_cas_1", "nonexistent"));

        // IdleNudgedAtUtc / IdleEscalatedAtUtc: 仅未终结且原值为 NULL 时成功
        DateTimeOffset tNudge = t0.AddSeconds(95);
        DateTimeOffset tEscalate = t0.AddSeconds(190);
        Assert.True(wfRepo.TryMarkStepIdleNudged("wft_cas_1", "exec_active", tNudge));
        Assert.False(wfRepo.TryMarkStepIdleNudged("wft_cas_1", "exec_active", tNudge.AddSeconds(10)));
        Assert.True(wfRepo.TryMarkStepIdleEscalated("wft_cas_1", "exec_active", tEscalate));
        Assert.False(wfRepo.TryMarkStepIdleEscalated("wft_cas_1", "exec_active", tEscalate.AddSeconds(10)));

        // 已终结步骤禁止被看门狗标记
        Assert.False(wfRepo.TryMarkStepIdleNudged("wft_cas_1", "exec_ended", tNudge));
        Assert.False(wfRepo.TryMarkStepIdleEscalated("wft_cas_1", "exec_ended", tEscalate));
        Assert.False(wfRepo.TryMarkStepIdleWatchdog("wft_cas_1", "exec_ended", tNudge, tEscalate));

        WorkflowStepExecutionRecord? reloaded = wfRepo.GetStepExecution("exec_active");
        Assert.NotNull(reloaded);
        Assert.True(reloaded!.FlakyAutoRetried);
        Assert.Equal(tNudge, reloaded.IdleNudgedAtUtc);
        Assert.Equal(tEscalate, reloaded.IdleEscalatedAtUtc);
    }

    [Fact]
    public void OrchestratorToken_IssueVerifyAndNeverLeaksInJsonOrEvents()
    {
        (string token1, string hash1) = OrchestratorTokenHelper.IssueToken();
        (string token2, string hash2) = OrchestratorTokenHelper.IssueToken();

        Assert.StartsWith(ProtocolConsts.ORCHESTRATOR_TOKEN_PREFIX, token1, StringComparison.Ordinal);
        Assert.True(token1.Length >= 47, $"256-bit Base64Url 令牌长度不足：{token1.Length}");
        Assert.Equal(64, hash1.Length);
        Assert.NotEqual(token1, token2);
        Assert.NotEqual(hash1, hash2);

        Assert.True(OrchestratorTokenHelper.VerifyToken(token1, hash1));
        Assert.False(OrchestratorTokenHelper.VerifyToken(token2, hash1));
        Assert.False(OrchestratorTokenHelper.VerifyToken(token1 + "x", hash1));
        Assert.False(OrchestratorTokenHelper.VerifyToken(token1, "not-valid-hex"));
        Assert.False(OrchestratorTokenHelper.VerifyToken(null, hash1));
        Assert.False(OrchestratorTokenHelper.VerifyToken(token1, null));

        TaskBoardService board = CreateBoardService("token-leak-check");
        TaskItem created = board.CreateTask(new CreateTaskRequest
        {
            Title = "能力令牌安全测试单",
            CreatorSessionId = "orch-creator-01",
            CreatorAdapterName = "paseo",
            PublishImmediately = false
        }, out string? createdPlaintext);

        Assert.False(string.IsNullOrWhiteSpace(createdPlaintext));
        Assert.True(OrchestratorTokenHelper.VerifyToken(createdPlaintext, created.OrchestratorTokenHash));
        Assert.Equal("orch-creator-01", created.CreatorSessionId);
        Assert.Equal("paseo", created.CreatorAdapterName);

        // TaskItem 与 WorkflowRunRecord JSON 序列化绝不泄露 OrchestratorTokenHash 或明文令牌
        string taskJson = JsonSerializer.Serialize(created);
        Assert.DoesNotContain(createdPlaintext!, taskJson, StringComparison.Ordinal);
        Assert.DoesNotContain(created.OrchestratorTokenHash!, taskJson, StringComparison.Ordinal);
        Assert.DoesNotContain("OrchestratorTokenHash", taskJson, StringComparison.OrdinalIgnoreCase);

        WorkflowRunRecord run = new()
        {
            RunId = "wfd_001",
            CreatorSessionId = "orch-creator-01",
            CreatorAdapterName = "paseo",
            OrchestratorTokenHash = hash1
        };
        string runJson = JsonSerializer.Serialize(run);
        Assert.DoesNotContain(hash1, runJson, StringComparison.Ordinal);
        Assert.DoesNotContain("OrchestratorTokenHash", runJson, StringComparison.OrdinalIgnoreCase);

        // 事件日志也不得包含明文令牌
        TaskDetailSnapshot detail = board.GetTaskDetail(created.Id)!;
        Assert.DoesNotContain(detail.Events, e =>
            e.Message.Contains(createdPlaintext!, StringComparison.Ordinal)
            || (e.Detail?.Contains(createdPlaintext!, StringComparison.Ordinal) ?? false));
    }

    [Fact]
    public void ProtocolConsts_CliExitCodes_AndParentEscalationEvent_MatchV013Contract()
    {
        Assert.Equal("X-AgentBoard-Adapter", ProtocolConsts.HEADER_ADAPTER);
        Assert.Equal("X-AgentBoard-Orchestrator-Token", ProtocolConsts.HEADER_ORCHESTRATOR_TOKEN);
        Assert.Equal("X-AgentBoard-Ui-Token", ProtocolConsts.HEADER_UI_TOKEN);
        Assert.Equal("AGENTBOARD_ADAPTER", ProtocolConsts.ENV_AGENTBOARD_ADAPTER);

        string[] newForbiddenCodes =
        [
            CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN,
            CliErrorCodes.APPROVAL_REQUIRES_HUMAN,
            CliErrorCodes.ORCHESTRATOR_SESSION_REQUIRED,
            CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID,
            CliErrorCodes.UI_OR_ORCHESTRATOR_AUTH_REQUIRED
        ];

        foreach (string code in newForbiddenCodes)
        {
            Assert.Equal(CliExitCodes.Forbidden, CliExitCodes.FromHttpStatusAndErrorCode(403, code));
            Assert.Equal(CliExitCodes.Forbidden, CliExitCodes.FromHttpStatusAndErrorCode(500, code));
        }

        // ParentEscalationEvent 保留 long ParentTaskId 约定 0 无父单 + HasParentTask
        ParentEscalationEvent orphanEvt = new()
        {
            ParentTaskId = 0,
            ChildTaskId = 42,
            ChildTaskTitle = "孤儿单",
            EscalationKind = "CHILD_TOOL_FAULT_HANDOFF",
            Summary = "脚本损坏",
            StepId = "verify",
            RunId = "wft_42",
            ArtifactPath = "reviews/r1.md",
            FaultKind = "tool_script",
            AddedPaths = ["Src/A.cs"],
            ApprovalMode = "orchestrator_or_human",
            EventGroup = "tool_fault",
            CorrelationId = "exec_42"
        };
        Assert.False(orphanEvt.HasParentTask);
        Assert.Equal("tool_script", orphanEvt.FaultKind);
        Assert.Equal("exec_42", orphanEvt.CorrelationId);
        Assert.Single(orphanEvt.AddedPaths);

        ParentEscalationEvent childEvt = new()
        {
            ParentTaskId = 10,
            ChildTaskId = 43,
            ChildTaskTitle = "子单",
            EscalationKind = "CHILD_WAITING_APPROVAL",
            Summary = "待审批"
        };
        Assert.True(childEvt.HasParentTask);
        Assert.Empty(childEvt.AddedPaths);
        Assert.Null(childEvt.FaultKind);
    }

    [Fact]
    public void CreateTaskBatch_InheritsTopLevelParentTaskId_AndValidatesUnknownTopLevelKeysCaseInsensitively()
    {
        // 1) 白名单放行所有大小写公共框架键，精准拒绝未知字段
        const string allowedJson = """
            {
              "parentTaskId": 100,
              "REPO": "demo",
              "RepoId": "repo-1",
              "idempotencyKey": "k1",
              "Key": "k2",
              "BRIEF": true,
              "ifRevision": 2,
              "expectedRevision": 2,
              "creatorSessionId": "orch-1",
              "creatorAdapterName": "paseo",
              "tasks": [
                { "tempKey": "t1", "title": "子单1" }
              ]
            }
            """;
        CreateTaskBatchApiRequest? parsedAllowed = JsonSerializer.Deserialize<CreateTaskBatchApiRequest>(
            allowedJson,
            new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
        Assert.NotNull(parsedAllowed);
        Assert.Equal(100, parsedAllowed!.ParentTaskId);
        Assert.Empty(parsedAllowed.GetDisallowedUnknownFieldNames());
        parsedAllowed.ValidateTopLevelFields();

        const string disallowedJson = """
            {
              "parentId": 100,
              "unexpectedFlag": true,
              "tasks": [
                { "tempKey": "t1", "title": "子单1" }
              ]
            }
            """;
        CreateTaskBatchApiRequest? parsedBad = JsonSerializer.Deserialize<CreateTaskBatchApiRequest>(
            disallowedJson,
            new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
        Assert.NotNull(parsedBad);
        IReadOnlyList<string> badKeys = parsedBad!.GetDisallowedUnknownFieldNames();
        Assert.Equal(2, badKeys.Count);
        Assert.Contains("parentId", badKeys);
        Assert.Contains("unexpectedFlag", badKeys);
        ArgumentException ex = Assert.Throws<ArgumentException>(() => parsedBad.ValidateTopLevelFields());
        Assert.Contains("parentId", ex.Message, StringComparison.Ordinal);
        Assert.Contains("unexpectedFlag", ex.Message, StringComparison.Ordinal);

        // 2) CreateTaskBatch 自动继承顶层 parentTaskId，且单条显式 ParentTaskId / ParentTempKey 优先级更高
        TaskBoardService board = CreateBoardService("batch-parent");
        TaskItem topParent = board.CreateTask(new CreateTaskRequest
        {
            Title = "总父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = false
        });
        TaskItem otherParent = board.CreateTask(new CreateTaskRequest
        {
            Title = "另一父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = false
        });

        IReadOnlyList<TaskItem> batch = board.CreateTaskBatch(
            [
                new BatchTaskSpec { TempKey = "c1", Title = "继承顶层父单", PublishImmediately = false },
                new BatchTaskSpec { TempKey = "c2", Title = "显式覆盖父单", ParentTaskId = otherParent.Id, PublishImmediately = false },
                new BatchTaskSpec { TempKey = "c3", Title = "同批子级", ParentTempKey = "c1", PublishImmediately = false }
            ],
            defaultParentTaskId: topParent.Id,
            out string? batchToken,
            creatorSessionId: "orch-batch-1",
            creatorAdapterName: "paseo");

        Assert.False(string.IsNullOrWhiteSpace(batchToken));
        Assert.Equal(3, batch.Count);
        TaskItem c1 = Assert.Single(batch, t => t.Title == "继承顶层父单");
        TaskItem c2 = Assert.Single(batch, t => t.Title == "显式覆盖父单");
        TaskItem c3 = Assert.Single(batch, t => t.Title == "同批子级");

        Assert.Equal(topParent.Id, c1.ParentTaskId);
        Assert.Equal(otherParent.Id, c2.ParentTaskId);
        Assert.Equal(c1.Id, c3.ParentTaskId);

        foreach (TaskItem item in batch)
        {
            Assert.Equal("orch-batch-1", item.CreatorSessionId);
            Assert.Equal("paseo", item.CreatorAdapterName);
            Assert.True(OrchestratorTokenHelper.VerifyToken(batchToken, item.OrchestratorTokenHash));
        }
    }

    [Fact]
    public void BindWaitingSession_MarksOrchestratorBindWait_AndEmitsPlanOnlyZeroSubtaskWarning()
    {
        TaskBoardService board = CreateBoardService("planonly-warning");
        TaskItem emptyParent = board.CreateTask(new CreateTaskRequest
        {
            Title = "空子单 PlanOnly 父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo",
            PublishImmediately = false
        });

        TaskItem bound = board.BindWaitingSession(
            emptyParent.Id,
            "orch-wait-01",
            "主管等待会话",
            adapterName: "paseo",
            out string? bindToken,
            out string? bindWarning);

        Assert.False(string.IsNullOrWhiteSpace(bindToken));
        Assert.True(OrchestratorTokenHelper.VerifyToken(bindToken, bound.OrchestratorTokenHash));
        Assert.False(string.IsNullOrWhiteSpace(bindWarning));
        Assert.Contains("subtasks == 0", bindWarning!, StringComparison.Ordinal);

        TaskSessionRecord bindRec = Assert.Single(bound.SessionRecords, r => r.SessionId == "orch-wait-01");
        Assert.Equal("OrchestratorBindWait", bindRec.Purpose);
        Assert.Equal("paseo", bindRec.AdapterName);

        // PublishTask 对 0 子单 PlanOnly 返回并记录 warning
        board.PublishTask(emptyParent.Id, out string? publishWarning);
        Assert.False(string.IsNullOrWhiteSpace(publishWarning));
        Assert.Contains("subtasks == 0", publishWarning!, StringComparison.Ordinal);
        TaskDetailSnapshot detail = board.GetTaskDetail(emptyParent.Id)!;
        Assert.Contains(detail.Events, e => e.Kind == Enum_EventKind.SystemNotice && e.Message.Contains("subtasks == 0", StringComparison.Ordinal));

        // 挂接子单后不再产生 warning
        TaskItem parentWithChild = board.CreateTask(new CreateTaskRequest
        {
            Title = "有子单 PlanOnly 父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = false
        });
        board.CreateTask(new CreateTaskRequest
        {
            Title = "子单A",
            ParentTaskId = parentWithChild.Id,
            PublishImmediately = false
        });

        board.BindWaitingSession(parentWithChild.Id, "orch-wait-02", "主管2", "paseo", out _, out string? bindWarnWithChild);
        Assert.Null(bindWarnWithChild);

        board.PublishTask(parentWithChild.Id, out string? publishWarnWithChild);
        Assert.Null(publishWarnWithChild);
    }

    [Fact]
    public async Task CancelTaskAsync_ProtectsCallerAndOrchestratorSessions_WhileStillCancellingWorkerSessions()
    {
        string repoDir = Path.Combine(_tempRoot, "cancel-guard-repo");
        string dataDir = Path.Combine(_tempRoot, "cancel-guard-data");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = "CancelGuardRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };

        SqliteTaskRepository repo = new(config.ResolveDatabasePath());
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(repo, config, notifier);

        RecordingCancelAdapter adapter = new("paseo");
        HarnessAdapterRegistry registry = new([adapter]);
        StubVcsProvider vcs = new(repoDir);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            registry,
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs);

        // 1) 父单：绑定 OrchestratorBindWait + 登记 SourceDesign；子单：独立施工会话 worker-child-1 + 关联父单创建者 orch-creator
        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo",
            CreatorSessionId = "orch-creator",
            CreatorAdapterName = "paseo",
            PublishImmediately = false
        });
        board.BindWaitingSession(parent.Id, "orch-bindwait-sess", "主管等待", "paseo");
        board.RegisterAssociatedSession(parent.Id, "source-design-sess", adapterName: "paseo", purpose: "SourceDesign");
        board.RegisterAssociatedSession(parent.Id, "caller-self-sess", adapterName: "paseo");
        board.RegisterAssociatedSession(parent.Id, "parent-extra-worker", adapterName: "paseo");

        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "运行中子单",
            ParentTaskId = parent.Id,
            AdapterName = "paseo",
            CreatorSessionId = "orch-creator",
            CreatorAdapterName = "paseo",
            PublishImmediately = true
        });
        TaskItem claimedChild = board.TryClaimNextQueuedTask(t => t.Id == child.Id)!;
        board.BindExecutionContext(claimedChild.Id, "worker-child-1", claimedChild.Title, null, repoDir, adapterName: "paseo", model: "default");
        board.RegisterAssociatedSession(claimedChild.Id, "orch-creator", adapterName: "paseo");

        // 由主管 caller-self-sess 级联取消父单
        await coordinator.CancelTaskAsync(
            parent.Id,
            Enum_CancelCascadePolicy.CancelDependents,
            cleanupWorktree: false,
            reason: "主管取消父单",
            CancellationToken.None,
            callerSessionId: "caller-self-sess");

        // 保护集会话绝不被中止
        Assert.DoesNotContain("orch-bindwait-sess", adapter.CancelledSessionIds);
        Assert.DoesNotContain("source-design-sess", adapter.CancelledSessionIds);
        Assert.DoesNotContain("caller-self-sess", adapter.CancelledSessionIds);
        Assert.DoesNotContain("orch-creator", adapter.CancelledSessionIds);

        // 非保护的普通施工会话（父单额外会话 + 子单独立施工会话）必须正常终止！
        Assert.Contains("parent-extra-worker", adapter.CancelledSessionIds);
        Assert.Contains("worker-child-1", adapter.CancelledSessionIds);

        // 被保护跳过的会话写入 SystemNotice 事件
        TaskDetailSnapshot parentDetail = board.GetTaskDetail(parent.Id)!;
        Assert.Contains(parentDetail.Events, e =>
            e.Kind == Enum_EventKind.SystemNotice && e.Message.Contains("已保护并跳过", StringComparison.Ordinal));

        // 2) 独立普通子单被 UI（callerSessionId = null）取消：CreatorSessionId 与独立施工会话不同时，独立施工会话必须被正常终止
        adapter.CancelledSessionIds.Clear();
        TaskItem standaloneChild = board.CreateTask(new CreateTaskRequest
        {
            Title = "UI取消子单",
            AdapterName = "paseo",
            CreatorSessionId = "orch-ui-creator",
            CreatorAdapterName = "paseo",
            PublishImmediately = true
        });
        TaskItem claimedStandalone = board.TryClaimNextQueuedTask(t => t.Id == standaloneChild.Id)!;
        board.BindExecutionContext(claimedStandalone.Id, "worker-standalone-1", claimedStandalone.Title, null, repoDir, adapterName: "paseo", model: "default");

        await coordinator.CancelTaskAsync(
            standaloneChild.Id,
            Enum_CancelCascadePolicy.DetachDependents,
            cleanupWorktree: false,
            reason: "UI 取消",
            CancellationToken.None,
            callerSessionId: null);

        Assert.Contains("worker-standalone-1", adapter.CancelledSessionIds);
        Assert.DoesNotContain("orch-ui-creator", adapter.CancelledSessionIds);
    }

    [Fact]
    public void WorkflowRuntimeEngine_RendersModelTemplatesAcrossAllFiveStepCreationAndSkipSites()
    {
        CompiledWorkflowGraph graph = new()
        {
            WorkflowId = "test:model-render",
            Name = "model-render",
            SourceSha256 = "sha-test",
            EntryStepId = "explore",
            Inputs = new Dictionary<string, WorkflowInputSpec>(StringComparer.Ordinal)
            {
                ["exploreModel"] = new WorkflowInputSpec { Default = "gpt-5-mini" },
                ["implModel"] = new WorkflowInputSpec { Default = "gpt-5-codex" },
                ["reviewModel"] = new WorkflowInputSpec { Default = "claude-sonnet" },
                ["emptyModel"] = new WorkflowInputSpec { Default = "" }
            },
            Steps =
            [
                new CompiledWorkflowStep
                {
                    Id = "explore",
                    LocalStepId = "explore",
                    Kind = WorkflowStepKind.Agent,
                    Prompt = "explore codebase",
                    When = "false",
                    Model = "{{inputs.exploreModel}}",
                    Next = "implement",
                    OutgoingEdges =
                    [
                        new CompiledWorkflowEdge { FromStepId = "explore", ToStepId = "implement", Kind = WorkflowEdgeKind.Next },
                        new CompiledWorkflowEdge { FromStepId = "explore", ToStepId = "implement", Kind = WorkflowEdgeKind.Skip }
                    ]
                },
                new CompiledWorkflowStep
                {
                    Id = "implement",
                    LocalStepId = "implement",
                    Kind = WorkflowStepKind.Agent,
                    Prompt = "implement feature",
                    Model = "{{inputs.implModel}}",
                    Next = "review_par",
                    OutgoingEdges =
                    [
                        new CompiledWorkflowEdge { FromStepId = "implement", ToStepId = "review_par", Kind = WorkflowEdgeKind.Next }
                    ]
                },
                new CompiledWorkflowStep
                {
                    Id = "review_par",
                    LocalStepId = "review_par",
                    Kind = WorkflowStepKind.Parallel,
                    Next = "fallback_step",
                    ParallelBranches =
                    [
                        new CompiledWorkflowParallelBranch
                        {
                            BranchId = "rev_a",
                            CompiledBranchId = "review_par::rev_a",
                            ParentStepId = "review_par",
                            Prompt = "review A",
                            Model = "{{inputs.reviewModel}}"
                        },
                        new CompiledWorkflowParallelBranch
                        {
                            BranchId = "rev_b",
                            CompiledBranchId = "review_par::rev_b",
                            ParentStepId = "review_par",
                            Prompt = "review B",
                            Model = "{{inputs.emptyModel}}"
                        }
                    ],
                    OutgoingEdges =
                    [
                        new CompiledWorkflowEdge { FromStepId = "review_par", ToStepId = "fallback_step", Kind = WorkflowEdgeKind.Next }
                    ]
                },
                new CompiledWorkflowStep
                {
                    Id = "fallback_step",
                    LocalStepId = "fallback_step",
                    Kind = WorkflowStepKind.Agent,
                    Prompt = "fallback summary",
                    Model = "{{inputs.missingKey}}",
                    Next = "deliver_out",
                    OutgoingEdges =
                    [
                        new CompiledWorkflowEdge { FromStepId = "fallback_step", ToStepId = "deliver_out", Kind = WorkflowEdgeKind.Next }
                    ]
                },
                new CompiledWorkflowStep
                {
                    Id = "deliver_out",
                    LocalStepId = "deliver_out",
                    Kind = WorkflowStepKind.Deliver,
                    DeliverMode = WorkflowDeliverMode.Complete
                }
            ]
        };

        WorkflowRuntimeEngine engine = new();

        // Site 1: StartRun 入口步渲染 exploreModel
        WorkflowStartResult started = engine.StartRun(graph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 99,
            AdapterName = "paseo",
            Model = "run-default-model",
            CreatorSessionId = "orch-wf-1",
            CreatorAdapterName = "paseo",
            Inputs = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["exploreModel"] = "gemini-2.5-flash",
                ["implModel"] = "gpt-5.4",
                ["reviewModel"] = "claude-opus-4",
                ["emptyModel"] = ""
            }
        });

        Assert.True(started.Succeeded, string.Join("; ", started.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        WorkflowRunRecord run = started.Run!;
        WorkflowStepExecutionRecord exploreExec = started.InitialExecution!;
        Assert.Equal("orch-wf-1", run.CreatorSessionId);
        Assert.Equal("paseo", run.CreatorAdapterName);
        Assert.Equal("gemini-2.5-flash", exploreExec.Model);

        // Site 4: SkipCurrentStep 即使历史执行记录上残留原始模板，也能被修正渲染为真实模型；同时 Site 2 (EnterNextStepAfterEdge) 渲染 implement 模型
        exploreExec.Model = "{{inputs.exploreModel}}";
        WorkflowAdvanceResult skipped = engine.SkipCurrentStep(run, exploreExec, graph, "skip explore");
        Assert.True(skipped.Succeeded);
        Assert.Equal("gemini-2.5-flash", exploreExec.Model);
        Assert.DoesNotContain("{{", exploreExec.Model, StringComparison.Ordinal);

        WorkflowStepExecutionRecord implExec = skipped.NextExecution!;
        Assert.Equal("implement", implExec.StepId);
        Assert.Equal("gpt-5.4", implExec.Model);

        // Site 3: ActivateParallelStep 并行分支渲染 reviewModel，空模板安全回退 run.Model
        WorkflowAdvanceResult toParallel = engine.Advance(run, implExec, graph, new WorkflowAdvanceRequest
        {
            StepToken = implExec.StepToken,
            Succeeded = true,
            Summary = "impl done"
        });
        Assert.True(toParallel.Succeeded);
        Assert.NotNull(toParallel.NextBranchExecutions);
        Assert.Equal(2, toParallel.NextBranchExecutions!.Count);

        WorkflowStepExecutionRecord revA = Assert.Single(toParallel.NextBranchExecutions, b => b.ParallelBranchId == "review_par::rev_a");
        WorkflowStepExecutionRecord revB = Assert.Single(toParallel.NextBranchExecutions, b => b.ParallelBranchId == "review_par::rev_b");
        Assert.Equal("claude-opus-4", revA.Model);
        Assert.Equal("run-default-model", revB.Model);

        // 推进并行分支到 fallback_step（未定义模板键安全回退 run.Model）
        WorkflowAdvanceResult advA = engine.Advance(
            run,
            revA,
            graph,
            new WorkflowAdvanceRequest { StepToken = revA.StepToken, Succeeded = true, Verdict = "pass", Summary = "ok" },
            parentExecution: toParallel.NextExecution,
            siblingExecutions: toParallel.NextBranchExecutions);
        Assert.True(advA.Succeeded);
        Assert.True(advA.ParallelJoinPending);

        WorkflowAdvanceResult advB = engine.Advance(
            run,
            revB,
            graph,
            new WorkflowAdvanceRequest { StepToken = revB.StepToken, Succeeded = true, Verdict = "pass", Summary = "ok" },
            parentExecution: toParallel.NextExecution,
            siblingExecutions: toParallel.NextBranchExecutions);
        Assert.True(advB.Succeeded);
        WorkflowStepExecutionRecord fallbackExec = advB.NextExecution!;
        Assert.Equal("fallback_step", fallbackExec.StepId);
        Assert.Equal("run-default-model", fallbackExec.Model);

        // Site 5: ResumeFailedStep 渲染步骤模型（并回退未知模板）
        engine.MarkFailedWithoutConsumingLoop(run, fallbackExec, "transient failure");
        WorkflowStartResult resumedFallback = engine.ResumeFailedStep(run, graph, nextSequence: 10);
        Assert.True(resumedFallback.Succeeded);
        Assert.Equal("run-default-model", resumedFallback.InitialExecution!.Model);

        // 恢复带有有效模板的步骤（implement）验证渲染出 gpt-5.4
        run.CurrentStepId = "implement";
        engine.MarkFailedWithoutConsumingLoop(run, resumedFallback.InitialExecution, "retry impl");
        WorkflowStartResult resumedImpl = engine.ResumeFailedStep(run, graph, nextSequence: 11);
        Assert.True(resumedImpl.Succeeded);
        Assert.Equal("gpt-5.4", resumedImpl.InitialExecution!.Model);
    }

    private TaskBoardService CreateBoardService(string name)
    {
        string repoDir = Path.Combine(_tempRoot, name + "-repo");
        string dataDir = Path.Combine(_tempRoot, name + "-data");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = name,
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };

        SqliteTaskRepository repo = new(config.ResolveDatabasePath());
        repo.Initialize();
        return new TaskBoardService(repo, config, new BoardChangeNotifier());
    }

    private sealed class RecordingCancelAdapter(string name) : IHarnessAdapter
    {
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public ConcurrentBag<string> CancelledSessionIds { get; } = [];

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterLaunchResult { SessionId = "stub-sess", SessionTitle = request.SessionTitle });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running, UpdateTimeUtc = DateTimeOffset.UtcNow });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            CancelledSessionIds.Add(sessionId);
            return Task.FromResult(true);
        }

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class StubVcsProvider(string workspaceDir) : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => new()
        {
            VcsKind = Enum_VcsKind.Directory,
            SupportsBranch = false,
            SupportsLocalCommit = false,
            SupportsRemoteBranchPush = false,
            UsesInPlaceWorkspace = false,
            EffectiveIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken)
            => Task.FromResult<string?>("base-1");

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsWorkspaceLease { WorkspacePath = workspaceDir, BaselineId = "base-1" });

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(!string.IsNullOrWhiteSpace(task.WorktreePath));

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
            => Task.CompletedTask;

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(StringComparer.OrdinalIgnoreCase));

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsCandidateSnapshot { BaselineId = "base-1", Fingerprint = "fp-1", IsClean = true });

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
            => Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmitted,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken)
            => Task.FromResult(new VcsApplyResult { Succeeded = true });
    }
}
