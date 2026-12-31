using System.Collections.Concurrent;
using System.Reflection;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class CoreSsotConfigAndLifecycleHardeningTests : IDisposable
{
    private readonly string _tempRoot;

    public CoreSsotConfigAndLifecycleHardeningTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-s1-hardening-{Guid.NewGuid():N}");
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
            // 忽略临时文件句柄延迟释放。
        }
    }

    // 行为: BoardConfigHotReloader 深拷贝隔离静态缓存可变子对象且热重载治理开关即时生效
    [Fact]
    public void BoardConfigHotReloader_DeepClonesCachedConfig_AndHotReloadsGovernanceFlags()
    {
        string repoRoot = Path.Combine(_tempRoot, "hotreload-ssot");
        string dataDir = Path.Combine(_tempRoot, "hotreload-ssot-data");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        string cfgPath = Path.Combine(repoRoot, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME);
        File.WriteAllText(cfgPath, """
        {
          "repositoryName": "HotSsotRepo",
          "allowAgentSelfExpandScope": false,
          "scopeEnforcement": "EnforceWhenDeclared",
          "reviewPolicy": "Agent",
          "requireParentAuditRound": true,
          "scopeExemptPatterns": ["docs/**"],
          "requireWalkthroughByDefault": false,
          "stepLabelRules": [{ "contains": "dotnet", "label": "Build" }],
          "independentDiffReview": { "enabled": true, "model": "flash", "timeoutSeconds": 120 },
          "verifyScalePolicy": { "enabled": true, "maxAddedTestMethods": 10, "testPathPatterns": ["Tests/**"], "disallowedPatterns": ["*.bak"] },
          "smartTest": {
            "fallbackCommand": "echo full-v1",
            "shards": [{ "label": "Core", "shellCommand": "echo core-v1", "matchPatterns": ["Src/**"] }]
          }
        }
        """, Encoding.UTF8);

        BoardProjectConfig liveConfig = BoardConfigLoader.Load(repoRoot);
        liveConfig.DataDirectory = dataDir;

        HotReloadedVerifyConfigResult first = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(liveConfig, repoRoot);
        Assert.NotNull(first.EffectiveConfig.SmartTest);
        Assert.NotSame(liveConfig.SmartTest, first.EffectiveConfig.SmartTest);
        Assert.NotSame(liveConfig.VerifyScalePolicy, first.EffectiveConfig.VerifyScalePolicy);
        Assert.NotSame(liveConfig.IndependentDiffReview, first.EffectiveConfig.IndependentDiffReview);

        // 刻意原地篡改返回副本的全部可变子对象，验证绝不污染静态缓存。
        first.EffectiveConfig.SmartTest!.FallbackCommand = "MUTATED-FALLBACK";
        first.EffectiveConfig.SmartTest.Shards[0].Label = "MUTATED-SHARD";
        first.EffectiveConfig.VerifyScalePolicy.MaxAddedTestMethods = 9999;
        first.EffectiveConfig.VerifyScalePolicy.TestPathPatterns.Add("MUTATED/**");
        first.EffectiveConfig.VerifyScalePolicy.DisallowedPatterns.Add("MUTATED.bak");
        first.EffectiveConfig.IndependentDiffReview.Model = "MUTATED-MODEL";
        first.EffectiveConfig.StepLabelRules[0].Label = "MUTATED-LABEL";
        first.EffectiveConfig.ScopeExemptPatterns.Add("MUTATED/**");

        HotReloadedVerifyConfigResult second = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(liveConfig, repoRoot);
        Assert.Equal("echo full-v1", second.EffectiveConfig.SmartTest!.FallbackCommand);
        Assert.Equal("Core", second.EffectiveConfig.SmartTest.Shards[0].Label);
        Assert.Equal(10, second.EffectiveConfig.VerifyScalePolicy.MaxAddedTestMethods);
        Assert.DoesNotContain("MUTATED/**", second.EffectiveConfig.VerifyScalePolicy.TestPathPatterns);
        Assert.DoesNotContain("MUTATED.bak", second.EffectiveConfig.VerifyScalePolicy.DisallowedPatterns);
        Assert.Equal("flash", second.EffectiveConfig.IndependentDiffReview.Model);
        Assert.Equal("Build", second.EffectiveConfig.StepLabelRules[0].Label);
        Assert.Equal(["docs/**"], second.EffectiveConfig.ScopeExemptPatterns);

        // 准备 TaskGovernanceService 验证治理开关热刷新真实生效。
        string dbPath = liveConfig.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        SqliteTaskAttachmentRepository attRepo = new(dbPath, taskRepo);
        TaskAttachmentService attSvc = new(attRepo, taskRepo, liveConfig, notifier);
        TaskStorageService storageSvc = new(taskRepo, liveConfig, notifier, attSvc);
        TaskGovernanceService govSvc = new(taskRepo, govRepo, liveConfig, storageSvc, notifier);
        TaskBoardService boardSvc = new(taskRepo, liveConfig, notifier, attachmentService: attSvc, storageService: storageSvc, governanceService: govSvc);

        TaskItem task = boardSvc.CreateTask(new CreateTaskRequest
        {
            Title = "HotReload Gov Task",
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = true
        });

        // 初始 AllowAgentSelfExpandScope=false -> 仅生成 Pending。
        var (_, autoApprovedBefore, _) = govSvc.RequestExpandScope(task.Id, ["Src/B.cs"], "需要扩展 B");
        Assert.False(autoApprovedBefore);

        // 修改磁盘 .agentboard.json 切换全部 6 项治理开关并推进时间戳。
        File.WriteAllText(cfgPath, """
        {
          "repositoryName": "HotSsotRepo",
          "allowAgentSelfExpandScope": true,
          "scopeEnforcement": "RequireScope",
          "reviewPolicy": "RequiredHuman",
          "requireParentAuditRound": false,
          "scopeExemptPatterns": ["generated/**", "assets/*.meta"],
          "requireWalkthroughByDefault": true
        }
        """, Encoding.UTF8);
        File.SetLastWriteTimeUtc(cfgPath, DateTime.UtcNow.AddSeconds(3));

        bool refreshed = BoardConfigHotReloader.TryRefreshMainConfigInPlace(liveConfig);
        Assert.True(refreshed);
        Assert.True(liveConfig.AllowAgentSelfExpandScope);
        Assert.Equal(Enum_ScopeEnforcementMode.RequireScope, liveConfig.ScopeEnforcement);
        Assert.Equal(Enum_ReviewPolicy.RequiredHuman, liveConfig.ReviewPolicy);
        Assert.False(liveConfig.RequireParentAuditRound);
        Assert.Equal(["generated/**", "assets/*.meta"], liveConfig.ScopeExemptPatterns);
        Assert.True(liveConfig.RequireWalkthroughByDefault);

        // 再次发起扩范围：热刷新后 AllowAgentSelfExpandScope=true 立即生效自动批准。
        var (revAfter, autoApprovedAfter, _) = govSvc.RequestExpandScope(task.Id, ["Src/C.cs"], "热重载后自动扩展 C");
        Assert.True(autoApprovedAfter);
        Assert.Equal(Enum_ScopeRevisionStatus.Approved, revAfter.Status);
        Assert.Contains("Src/C.cs", taskRepo.GetTask(task.Id)!.AllowedScopes);
    }

    // 行为: TaskGovernanceService 在高并发 RecordParentAuditRound / RecordReview / RequestExpandScope 下事务边界严格串行且无脏快照覆盖
    [Fact]
    public async Task TaskGovernanceService_ConcurrentAuditReviewAndExpand_PreservesInvariantsWithoutDirtyOverwrites()
    {
        string repoRoot = Path.Combine(_tempRoot, "gov-concurrency");
        string dataDir = Path.Combine(_tempRoot, "gov-concurrency-data");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = "GovConcurrencyRepo",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            AllowAgentSelfExpandScope = true,
            MaxParentAuditRounds = 3,
            ReviewPolicy = Enum_ReviewPolicy.Agent
        };

        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        SqliteTaskAttachmentRepository attRepo = new(dbPath, taskRepo);
        TaskAttachmentService attSvc = new(attRepo, taskRepo, config, notifier);
        TaskStorageService storageSvc = new(taskRepo, config, notifier, attSvc);
        TaskGovernanceService govSvc = new(taskRepo, govRepo, config, storageSvc, notifier);
        TaskBoardService boardSvc = new(taskRepo, config, notifier, attachmentService: attSvc, storageService: storageSvc, governanceService: govSvc);

        // 1) 并发 RecordParentAuditRound 压力测试：10 线程并发冲刺 MaxParentAuditRounds=3，严禁突破上限或重复轮次。
        TaskItem parent = boardSvc.CreateTask(new CreateTaskRequest
        {
            Title = "Parent Audit Race",
            PublishImmediately = true
        });
        TaskItem child = boardSvc.CreateTask(new CreateTaskRequest
        {
            Title = "Subtask 1",
            ParentTaskId = parent.Id,
            PublishImmediately = true
        });
        IReadOnlyList<TaskItem> subtasks = [child];

        ConcurrentBag<TaskParentAuditRound> succeededRounds = [];
        ConcurrentBag<Exception> auditExceptions = [];
        using ManualResetEventSlim startGate = new(false);

        Task[] auditTasks = Enumerable.Range(1, 10).Select(i => Task.Run(() =>
        {
            startGate.Wait();
            try
            {
                // 故意让部分线程复用相同 auditorId，同时多数线程使用唯一 auditorId 竞争 3 个上限名额。
                string auditorId = i <= 8 ? $"auditor-{i}" : "auditor-1";
                TaskParentAuditRound recorded = govSvc.RecordParentAuditRound(
                    task: taskRepo.GetTask(parent.Id)!,
                    subtasks: subtasks,
                    verdict: Enum_ReviewVerdict.NeedsChanges,
                    auditorId: auditorId,
                    summary: $"Round attempt by {auditorId}",
                    findings: ["[P1] 需要修正并发边界"],
                    reportContent: $"# 审计报告 {auditorId}\n\n详情内容 {i}");
                succeededRounds.Add(recorded);
            }
            catch (Exception ex)
            {
                auditExceptions.Add(ex);
            }
        })).ToArray();

        startGate.Set();
        await Task.WhenAll(auditTasks);

        IReadOnlyList<TaskParentAuditRound> persistedRounds = govRepo.GetParentAuditRounds(parent.Id);
        Assert.Equal(3, succeededRounds.Count);
        Assert.Equal(3, persistedRounds.Count);
        Assert.Equal([1, 2, 3], persistedRounds.Select(r => r.RoundNumber).OrderBy(n => n).ToArray());
        Assert.Equal(3, persistedRounds.Select(r => r.AuditorId).Distinct(StringComparer.OrdinalIgnoreCase).Count());
        Assert.All(auditExceptions, ex =>
        {
            GovernanceGateException gex = Assert.IsType<GovernanceGateException>(ex);
            Assert.Contains(gex.Code, new[] { "PARENT_AUDIT_ROUND_CAP_EXCEEDED", "PARENT_AUDIT_AUDITOR_REUSED" });
        });

        // 核实每轮审计报告已在 _syncRoot 外原子落盘且 SHA256 一致、无残留临时文件。
        string parentStorageDir = storageSvc.GetTaskStorageDir(parent.Id, createIfMissing: false);
        Assert.Empty(Directory.GetFiles(parentStorageDir, ".staged-*.tmp"));
        foreach (TaskParentAuditRound r in persistedRounds)
        {
            Assert.Equal($"audit-round-{r.RoundNumber}.md", r.ReportPath);
            string fullPath = Path.Combine(parentStorageDir, r.ReportPath!);
            Assert.True(File.Exists(fullPath));
            string actualSha = Convert.ToHexString(SHA256.HashData(File.ReadAllBytes(fullPath))).ToLowerInvariant();
            Assert.Equal(r.ReportSha256, actualSha);
        }

        // 2) 并发 RequestExpandScope 与 RecordReview 交错测试：无脏快照互相覆盖。
        TaskItem workerTask = boardSvc.CreateTask(new CreateTaskRequest
        {
            Title = "Concurrent Expand And Review",
            AllowedScopes = ["Src/Init.cs"],
            PublishImmediately = true
        });

        using ManualResetEventSlim raceGate = new(false);
        List<Task> mixedTasks = [];
        for (int i = 1; i <= 6; i++)
        {
            int idx = i;
            mixedTasks.Add(Task.Run(() =>
            {
                raceGate.Wait();
                govSvc.RequestExpandScope(workerTask.Id, [$"Src/Module{idx}.cs"], $"扩展模块 {idx}");
            }));
        }

        for (int i = 1; i <= 4; i++)
        {
            int idx = i;
            mixedTasks.Add(Task.Run(() =>
            {
                raceGate.Wait();
                govSvc.RecordReview(
                    workerTask.Id,
                    Enum_ReviewVerdict.Passed,
                    baseRef: "main",
                    candidateFingerprint: $"fp-concurrent-{idx:D2}",
                    candidateFiles: null,
                    reportPath: null,
                    reportContent: $"review content {idx}",
                    findings: null,
                    reviewer: $"reviewer-{idx}",
                    reviewerRole: "agent");
            }));
        }

        raceGate.Set();
        await Task.WhenAll(mixedTasks);

        TaskItem finalWorker = taskRepo.GetTask(workerTask.Id)!;
        Assert.Equal(7, finalWorker.CurrentScopeRevision);
        Assert.Contains("Src/Init.cs", finalWorker.AllowedScopes);
        for (int i = 1; i <= 6; i++)
        {
            Assert.Contains($"Src/Module{i}.cs", finalWorker.AllowedScopes);
        }
        Assert.Equal(Enum_ReviewVerdict.Passed, finalWorker.LatestReviewVerdict);
        Assert.StartsWith("fp-concurrent-", finalWorker.LatestReviewCandidateHash);
        Assert.Equal(4, govRepo.GetReviews(workerTask.Id).Count);
    }

    // 行为: SessionLaunchedReadOnly 持久化至 SQLite 列并在重启新实例后在全部读路径保持一致，同时兼容旧库事件兜底
    [Fact]
    public void SessionLaunchedReadOnly_PersistsAcrossRepositoryRestart_AndHydratesConsistently()
    {
        string repoRoot = Path.Combine(_tempRoot, "readonly-persist");
        string dataDir = Path.Combine(_tempRoot, "readonly-persist-data");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = "ReadOnlyPersistRepo",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir
        };
        string dbPath = config.ResolveDatabasePath();
        BoardChangeNotifier notifier = new();

        long taskId;
        long legacyTaskId;
        {
            SqliteTaskRepository repo1 = new(dbPath);
            repo1.Initialize();
            TaskBoardService board1 = new(repo1, config, notifier);

            TaskItem roTask = board1.CreateTask(new CreateTaskRequest
            {
                Title = "PlanOnly ReadOnly Session",
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                PublishImmediately = true
            });
            board1.TryClaimNextQueuedTask(t => t.Id == roTask.Id);
            board1.BindExecutionContext(
                roTask.Id,
                sessionId: "sess-ro-1",
                sessionTitle: "RO Plan",
                branchName: null,
                worktreePath: repoRoot,
                sessionLaunchedReadOnly: true);
            taskId = roTask.Id;

            // 构造一条模拟旧库升级记录：DB 列为 0，但历史 SessionStarted 事件带 ReadOnly=true。
            TaskItem legacy = board1.CreateTask(new CreateTaskRequest
            {
                Title = "Legacy Event Fallback Task",
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                PublishImmediately = true
            });
            board1.TryClaimNextQueuedTask(t => t.Id == legacy.Id);
            board1.BindExecutionContext(
                legacy.Id,
                sessionId: "sess-legacy-ro",
                sessionTitle: "Legacy RO",
                branchName: null,
                worktreePath: repoRoot,
                sessionLaunchedReadOnly: true);
            legacyTaskId = legacy.Id;

            // 手动把 legacy 行列值清回 0，模拟旧库刚加列 DEFAULT 0 尚未回填。
            using SqliteConnection conn = new(new SqliteConnectionStringBuilder { DataSource = dbPath }.ToString());
            conn.Open();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = "UPDATE Tasks SET SessionLaunchedReadOnly = 0 WHERE Id = $id;";
            cmd.Parameters.AddWithValue("$id", legacyTaskId);
            cmd.ExecuteNonQuery();
        }

        // 模拟服务重启：全新 SqliteTaskRepository + 全新 TaskBoardService（内存字典为空）。
        SqliteTaskRepository repo2 = new(dbPath);
        repo2.Initialize();
        TaskBoardService board2 = new(repo2, config, notifier);

        Assert.True(board2.GetBoardSnapshot().Tasks.Single(t => t.Id == taskId).SessionLaunchedReadOnly);
        Assert.True(board2.ListTasks().Single(t => t.Id == taskId).SessionLaunchedReadOnly);
        Assert.True(board2.GetActiveManagedExecutionTasks().Single(t => t.Id == taskId).SessionLaunchedReadOnly);
        Assert.True(board2.GetTask(taskId)!.SessionLaunchedReadOnly);
        Assert.True(board2.GetTaskDetail(taskId)!.Task.SessionLaunchedReadOnly);

        // 旧库未回填行通过安全事件兜底同样恢复为 true。
        Assert.True(board2.GetActiveManagedExecutionTasks().Single(t => t.Id == legacyTaskId).SessionLaunchedReadOnly);
        Assert.True(board2.GetTask(legacyTaskId)!.SessionLaunchedReadOnly);

        // 切换为可写会话后再次重启，所有读路径须返回 false（无旧缓存残留）。
        board2.BindExecutionContext(
            taskId,
            sessionId: "sess-rw-2",
            sessionTitle: "RW Dev",
            branchName: "task/t-1",
            worktreePath: repoRoot,
            sessionLaunchedReadOnly: false);

        SqliteTaskRepository repo3 = new(dbPath);
        repo3.Initialize();
        TaskBoardService board3 = new(repo3, config, notifier);
        Assert.False(board3.GetBoardSnapshot().Tasks.Single(t => t.Id == taskId).SessionLaunchedReadOnly);
        Assert.False(board3.ListTasks().Single(t => t.Id == taskId).SessionLaunchedReadOnly);
        Assert.False(board3.GetActiveManagedExecutionTasks().Single(t => t.Id == taskId).SessionLaunchedReadOnly);
        Assert.False(board3.GetTask(taskId)!.SessionLaunchedReadOnly);
        Assert.False(board3.GetTaskDetail(taskId)!.Task.SessionLaunchedReadOnly);
    }

    // 行为: 7 个旁路 SQLite 仓储共享 ISqliteTransactionScope 后在同事务内零 SQLITE_BUSY 自锁且支持原子回滚与提交
    [Fact]
    public void AllSevenBypassSqliteRepositories_ShareTransactionScope_ZeroBusyDeadlockAndAtomicRollback()
    {
        string dbPath = Path.Combine(_tempRoot, "shared-tx.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();

        SqliteTagRepository tagRepo = new(dbPath, taskRepo);
        SqliteTaskTimelineRepository timelineRepo = new(dbPath, taskRepo);
        SqliteTaskMessageRepository messageRepo = new(dbPath, taskRepo);
        SqliteTaskAttachmentRepository attachmentRepo = new(dbPath, taskRepo);
        SqliteAdapterModelRepository modelRepo = new(dbPath, taskRepo);
        SqliteScheduledTaskRepository scheduleRepo = new(dbPath, taskRepo);
        SqliteTestQueueStateRepository testQueueRepo = new(dbPath, taskRepo);
        testQueueRepo.Initialize();

        DateTimeOffset now = DateTimeOffset.UtcNow;
        long baseTaskId = taskRepo.InsertTask(new TaskItem
        {
            Title = "Tx Anchor Task",
            Description = "Anchor",
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        });

        // 1) 在 ExecuteInTransaction 中横跨全部 7 个旁路仓储写入后抛异常 -> 零 SQLITE_BUSY 且全部原子回滚。
        Assert.Throws<InvalidOperationException>(() =>
        {
            taskRepo.ExecuteInTransaction(() =>
            {
                long tagId = tagRepo.InsertTag(new TagItem
                {
                    Name = "RollbackTag",
                    Color = "#ff0000",
                    CreatedAtUtc = now,
                    UpdatedAtUtc = now
                });
                tagRepo.MarkDefaultTagsSeeded();
                tagRepo.DeleteTag(tagId, Enum_TagDeletePolicy.DeleteSubtree);
                tagRepo.InsertTag(new TagItem
                {
                    Name = "RollbackTag2",
                    Color = "#00ff00",
                    CreatedAtUtc = now,
                    UpdatedAtUtc = now
                });

                timelineRepo.RecordTestRunEnqueued("run-rb-1", baseTaskId, Enum_TestRunKind.Preset, "default", now);
                messageRepo.InsertMessage(new TaskMessage
                {
                    TaskId = baseTaskId,
                    SenderRole = Enum_MessageSenderRole.Agent,
                    Kind = Enum_MessageKind.Notice,
                    Content = "rollback-msg",
                    CreatedAtUtc = now
                });
                attachmentRepo.InsertAttachment(new TaskAttachment
                {
                    Id = "att-rb-1",
                    TaskId = baseTaskId,
                    OwnerKind = Enum_AttachmentOwnerKind.Task,
                    FileName = "rb.txt",
                    MimeType = "text/plain",
                    SizeBytes = 4,
                    StoragePath = "/tmp/rb.txt",
                    RelativePath = "rb.txt",
                    CreatedAtUtc = now
                });
                modelRepo.UpsertCustomModel(new AdapterModelOption
                {
                    AdapterName = "paseo",
                    ModelId = "rb-model",
                    DisplayName = "Rollback Model",
                    Description = "test"
                });
                scheduleRepo.InsertSchedule(new ScheduledTaskItem
                {
                    Name = "RollbackSchedule",
                    TaskTitleTemplate = "T",
                    CreatedAtUtc = now,
                    UpdatedAtUtc = now
                });
                testQueueRepo.UpsertQueuedRun(new PersistedQueuedTestRun
                {
                    RunId = "qrun-rb-1",
                    TaskId = baseTaskId,
                    TaskTitle = "Tx Anchor Task",
                    Kind = Enum_TestRunKind.Preset,
                    VerifyPreset = "default",
                    WorkingDirectory = _tempRoot,
                    Priority = 100,
                    EnqueuedAtUtc = now
                });
                testQueueRepo.UpsertFlakyRecords([
                    new TestFlakyRecord
                    {
                        CaseKey = "case-rb",
                        SuiteKey = "suite-rb",
                        CaseName = "TestRb",
                        PassCount = 1,
                        FailCount = 1,
                        FlakyTransitions = 1,
                        LastOutcome = "Failed",
                        LastSeenAtUtc = now
                    }
                ]);

                throw new InvalidOperationException("模拟事务失败触发回滚");
            });
        });

        Assert.Empty(tagRepo.GetAllTags());
        Assert.Empty(timelineRepo.GetAllTestRunSpans());
        Assert.Empty(messageRepo.GetMessages(baseTaskId));
        Assert.Null(attachmentRepo.GetAttachment("att-rb-1"));
        Assert.Empty(modelRepo.GetCustomModels());
        Assert.Empty(scheduleRepo.GetAllSchedules());
        Assert.Empty(testQueueRepo.LoadQueuedRuns());
        Assert.Empty(testQueueRepo.LoadFlakyRecords());

        // 2) 同事务正常提交 -> 全部 7 个仓储原子落盘。
        taskRepo.ExecuteInTransaction(() =>
        {
            tagRepo.InsertTag(new TagItem { Name = "CommitTag", Color = "#123456", CreatedAtUtc = now, UpdatedAtUtc = now });
            timelineRepo.RecordTestRunEnqueued("run-ok-1", baseTaskId, Enum_TestRunKind.Preset, "default", now);
            messageRepo.InsertMessage(new TaskMessage
            {
                TaskId = baseTaskId,
                SenderRole = Enum_MessageSenderRole.User,
                Kind = Enum_MessageKind.Instruction,
                Content = "commit-msg",
                CreatedAtUtc = now
            });
            attachmentRepo.InsertAttachment(new TaskAttachment
            {
                Id = "att-ok-1",
                TaskId = baseTaskId,
                OwnerKind = Enum_AttachmentOwnerKind.Task,
                FileName = "ok.txt",
                MimeType = "text/plain",
                SizeBytes = 2,
                StoragePath = "/tmp/ok.txt",
                RelativePath = "ok.txt",
                CreatedAtUtc = now
            });
            modelRepo.UpsertCustomModel(new AdapterModelOption
            {
                AdapterName = "paseo",
                ModelId = "ok-model",
                DisplayName = "OK Model",
                Description = "ok"
            });
            scheduleRepo.InsertSchedule(new ScheduledTaskItem
            {
                Name = "CommitSchedule",
                TaskTitleTemplate = "T",
                CreatedAtUtc = now,
                UpdatedAtUtc = now
            });
            testQueueRepo.UpsertQueuedRun(new PersistedQueuedTestRun
            {
                RunId = "qrun-ok-1",
                TaskId = baseTaskId,
                TaskTitle = "Tx Anchor Task",
                Kind = Enum_TestRunKind.Preset,
                VerifyPreset = "default",
                WorkingDirectory = _tempRoot,
                Priority = 100,
                EnqueuedAtUtc = now
            });
        });

        Assert.Single(tagRepo.GetAllTags());
        Assert.Single(timelineRepo.GetAllTestRunSpans());
        Assert.Single(messageRepo.GetMessages(baseTaskId));
        Assert.NotNull(attachmentRepo.GetAttachment("att-ok-1"));
        Assert.Single(modelRepo.GetCustomModels());
        Assert.Single(scheduleRepo.GetAllSchedules());
        Assert.Single(testQueueRepo.LoadQueuedRuns());

        // 3) 向后兼容 1 参构造签名无破坏。
        Assert.Single(new SqliteTagRepository(dbPath).GetAllTags());
        Assert.Single(new SqliteTaskTimelineRepository(dbPath).GetAllTestRunSpans());
        Assert.Single(new SqliteTaskMessageRepository(dbPath).GetMessages(baseTaskId));
        Assert.NotNull(new SqliteTaskAttachmentRepository(dbPath).GetAttachment("att-ok-1"));
        Assert.Single(new SqliteAdapterModelRepository(dbPath).GetCustomModels());
        Assert.Single(new SqliteScheduledTaskRepository(dbPath).GetAllSchedules());
        Assert.Single(new SqliteTestQueueStateRepository(dbPath).LoadQueuedRuns());
    }

    // 行为: BoardRepositoryManager 并发加载零双实例泄漏、BoardRepositoryContext 启停/释放竞态安全且释放 IDisposable VcsProvider，SessionHibernateCoordinator 正确释放门控
    [Fact]
    public async Task RepositoryLifecycle_ConcurrentLoadPreventsLeaks_AndContextDisposeIsRaceSafeAndDisposesVcs()
    {
        string userHome = Path.Combine(_tempRoot, "mgr-home");
        string repoDir = Path.Combine(_tempRoot, "mgr-dir-repo");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoDir);
        File.WriteAllText(Path.Combine(repoDir, "readme.txt"), "hello", Encoding.UTF8);

        UserBoardConfigStore userStore = new(userHome);
        RegisteredRepositoryEntry entry = userStore.UpsertRepository(repoDir, displayName: "RaceRepo", vcsKind: Enum_VcsKind.Directory, setActive: true);
        UserBoardConfig loadedUserCfg = userStore.Load();

        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([
            new MinimalStubAdapter("dsh-remote", isAvailable: true),
            new MinimalStubAdapter(AdapterConsts.ADAPTER_PASEO, isAvailable: true)
        ]);
        BoardLogStore globalLogs = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"));
        BoardRepositoryManager manager = new(
            userStore,
            notifier,
            registry,
            new ProcessRunner(),
            globalLogs,
            NullLoggerFactory.Instance);

        // 1) 8 线程并发触发 TryLoadRepositoryLockedSafe 加载同一 repoId -> 全部获得同一实例且无泄漏。
        MethodInfo tryLoadMethod = typeof(BoardRepositoryManager).GetMethod(
            "TryLoadRepositoryLockedSafe",
            BindingFlags.Instance | BindingFlags.NonPublic)!;

        using ManualResetEventSlim loadGate = new(false);
        Task<BoardRepositoryContext?>[] loadTasks = Enumerable.Range(0, 8).Select(_ => Task.Run(() =>
        {
            loadGate.Wait();
            return (BoardRepositoryContext?)tryLoadMethod.Invoke(manager, [entry, loadedUserCfg, null]);
        })).ToArray();

        loadGate.Set();
        BoardRepositoryContext?[] loadedContexts = await Task.WhenAll(loadTasks);
        Assert.All(loadedContexts, ctx => Assert.NotNull(ctx));
        BoardRepositoryContext winner = loadedContexts[0]!;
        Assert.All(loadedContexts, ctx => Assert.Same(winner, ctx));
        Assert.Single(manager.GetAllLoadedContexts());

        // 2) EnsureSessionLocalWorkflowService 正确传入 _adapterRegistry（不丢失自定义/DSH 适配器）。
        MethodInfo ensureLocalWorkflow = typeof(BoardRepositoryManager).GetMethod(
            "EnsureSessionLocalWorkflowService",
            BindingFlags.Instance | BindingFlags.NonPublic)!;
        SessionLocalWorkflowService localWf = (SessionLocalWorkflowService)ensureLocalWorkflow.Invoke(manager, null)!;
        FieldInfo? adapterRegistryField = typeof(SessionLocalWorkflowService).GetField(
            "_adapterRegistry",
            BindingFlags.Instance | BindingFlags.NonPublic);
        Assert.NotNull(adapterRegistryField);
        Assert.Same(registry, adapterRegistryField!.GetValue(localWf));

        // 3) BoardRepositoryContext StartWorkersAsync 与 DisposeAsync 并发竞态安全，且释放 IDisposable VcsProvider。
        IVcsWorkspaceProvider trackingVcs = DispatchProxy.Create<IVcsWorkspaceProvider, DisposableVcsProxy>();
        DisposableVcsProxy trackingVcsProxy = (DisposableVcsProxy)(object)trackingVcs;
        FieldInfo? vcsBackingField = typeof(BoardRepositoryContext).GetField(
            "<VcsProvider>k__BackingField",
            BindingFlags.Instance | BindingFlags.NonPublic);
        Assert.NotNull(vcsBackingField);
        vcsBackingField!.SetValue(winner, trackingVcs);

        using ManualResetEventSlim lifecycleGate = new(false);
        Task startTask = Task.Run(async () =>
        {
            lifecycleGate.Wait();
            await winner.StartWorkersAsync(CancellationToken.None);
        });
        Task disposeTask = Task.Run(async () =>
        {
            lifecycleGate.Wait();
            await winner.DisposeAsync();
        });

        lifecycleGate.Set();
        await Task.WhenAll(startTask, disposeTask);

        // 幂等二次 DisposeAsync 不会二次释放 VcsProvider。
        await winner.DisposeAsync();
        Assert.Equal(1, trackingVcsProxy.DisposeCount);

        // 4) SessionHibernateCoordinator 实现 IDisposable 且释放后拒绝新操作。
        SessionHibernateCoordinator hibernateCoordinator = new(manager, NullLogger<SessionHibernateCoordinator>.Instance);
        manager.AttachHibernateCoordinator(hibernateCoordinator);
        hibernateCoordinator.Dispose();
        hibernateCoordinator.Dispose(); // 幂等
        await Assert.ThrowsAsync<ObjectDisposedException>(() => hibernateCoordinator.SuspendAsync());
        await Assert.ThrowsAsync<ObjectDisposedException>(() => hibernateCoordinator.ResumeAsync());
    }

    // 行为: PerformancePlanService.ApplyPresetInternalAsync 通过 SemaphoreSlim 串行化并发应用且原子快照对账一致
    [Fact]
    public async Task PerformancePlanService_ApplyPresetInternalAsync_SerializesConcurrentApplies()
    {
        string repoRoot = Path.Combine(_tempRoot, "perf-serial");
        string dataDir = Path.Combine(_tempRoot, "perf-serial-data");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = "PerfSerialRepo",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir
        };
        BoardChangeNotifier notifier = new();
        BoardRuntimeController runtime = new(config, notifier);
        ConcurrencyCheckingCpuController cpuController = new(delayMs: 35);
        string storePath = Path.Combine(dataDir, "performance-plan.json");

        using PerformancePlanService service = new(
            storePath,
            runtime,
            notifier,
            cpuController,
            new NoopNotificationSender());

        PerformancePreset savedA = service.SavePreset(new PerformancePreset
        {
            Name = "CustomSerialA",
            DispatchPaused = false,
            MaxConcurrency = 6,
            MaxCpuPerformancePercent = 95
        });
        PerformancePreset savedB = service.SavePreset(new PerformancePreset
        {
            Name = "CustomSerialB",
            DispatchPaused = true,
            MaxConcurrency = 2,
            MaxCpuPerformancePercent = 65
        });
        string presetA = savedA.Id;
        string presetB = savedB.Id;

        using ManualResetEventSlim gate = new(false);
        Task<PerformancePlanEventRecord>[] calls = Enumerable.Range(0, 6).Select(i => Task.Run(async () =>
        {
            gate.Wait();
            return await service.ApplyPresetManuallyAsync(i % 2 == 0 ? presetA : presetB, sendSystemNotification: false, CancellationToken.None);
        })).ToArray();

        gate.Set();
        PerformancePlanEventRecord[] results = await Task.WhenAll(calls);

        Assert.Equal(6, results.Length);
        Assert.All(results, r => Assert.True(r.Succeeded));
        Assert.Equal(1, cpuController.MaxConcurrentCalls);
        Assert.Equal(6, cpuController.TotalCalls);

        // 校验最终激活预设与运行态原子快照不冲突。
        Assert.NotNull(service.GetSnapshot().ActivePresetId);
        Assert.False(service.ReconcileActivePresetWithRuntime(runtime));
        // 手动修改运行态参数后，触发内置原子快照对账自动清除过期 ActivePresetId。
        runtime.UpdateRuntimeSettings(dispatchPaused: !runtime.DispatchPaused, maxConcurrency: 99);
        Assert.Null(service.GetSnapshot().ActivePresetId);

        // 重新应用预设后，使用未挂载自动回调的独立运行态验证显式 ReconcileActivePresetWithRuntime 返回 true。
        await service.ApplyPresetManuallyAsync(presetA, sendSystemNotification: false, CancellationToken.None);
        Assert.Equal(presetA, service.GetSnapshot().ActivePresetId);
        BoardRuntimeController conflictingRuntime = new(config, notifier);
        conflictingRuntime.UpdateRuntimeSettings(dispatchPaused: true, maxConcurrency: 1);
        Assert.True(service.ReconcileActivePresetWithRuntime(conflictingRuntime));
        Assert.Null(service.GetSnapshot().ActivePresetId);
    }

    // 行为: 审计 F-01 — 磁盘存在 .agentboard.json 时热重载不得静默覆盖 user-config.json 的仓库级治理策略
    [Fact]
    public async Task HotReload_PreservesRepoOverrideGovernancePoliciesOverDiskDefaults()
    {
        string userHome = Path.Combine(_tempRoot, "f01-home");
        string repoRoot = Path.Combine(_tempRoot, "f01-repo");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoRoot);
        // 磁盘 .agentboard.json 仅写基础字段，未显式写治理策略（反序列化为默认 Agent / EnforceWhenDeclared / false / true / false）
        File.WriteAllText(
            Path.Combine(repoRoot, ".agentboard.json"),
            """{"repositoryName":"F01Repo","verifyCommands":["dotnet test"]}""",
            new UTF8Encoding(false));

        UserBoardConfigStore userStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new MinimalStubAdapter("paseo", isAvailable: true)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"));
        await using BoardRepositoryManager manager = new(
            userStore,
            notifier,
            registry,
            new ProcessRunner(),
            logStore,
            NullLoggerFactory.Instance);

        BoardRepositorySummary registered = await manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "F01Repo",
            vcsKind: Enum_VcsKind.Directory,
            cancellationToken: CancellationToken.None);

        await manager.UpdateRepositorySettingsAsync(
            registered.Id,
            requireWalkthrough: true,
            scopeEnforcement: Enum_ScopeEnforcementMode.RequireScope,
            reviewPolicy: Enum_ReviewPolicy.RequiredHuman,
            allowAgentSelfExpandScope: true,
            requireParentAuditRound: false,
            cancellationToken: CancellationToken.None);

        BoardRepositoryContext ctx = manager.ResolveRequiredContext(registered.Id);
        Assert.Equal(Enum_ReviewPolicy.RequiredHuman, ctx.Config.ReviewPolicy);
        Assert.Equal(Enum_ScopeEnforcementMode.RequireScope, ctx.Config.ScopeEnforcement);
        Assert.True(ctx.Config.AllowAgentSelfExpandScope);
        Assert.True(ctx.Config.RequireWalkthroughByDefault);
        Assert.False(ctx.Config.RequireParentAuditRound);

        // 触发热重载（原地刷新与快照重载），验证 user-config.json 仓库级治理策略全部保留，不被 .agentboard.json 默认值覆盖。
        BoardConfigHotReloader.TryRefreshMainConfigInPlace(ctx.Config);
        Assert.Equal(Enum_ReviewPolicy.RequiredHuman, ctx.Config.ReviewPolicy);
        Assert.Equal(Enum_ScopeEnforcementMode.RequireScope, ctx.Config.ScopeEnforcement);
        Assert.True(ctx.Config.AllowAgentSelfExpandScope);
        Assert.True(ctx.Config.RequireWalkthroughByDefault);
        Assert.False(ctx.Config.RequireParentAuditRound);

        HotReloadedVerifyConfigResult verifySnapshot = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(ctx.Config, repoRoot);
        Assert.Equal(Enum_ReviewPolicy.RequiredHuman, verifySnapshot.EffectiveConfig.ReviewPolicy);
        Assert.Equal(Enum_ScopeEnforcementMode.RequireScope, verifySnapshot.EffectiveConfig.ScopeEnforcement);
        Assert.True(verifySnapshot.EffectiveConfig.AllowAgentSelfExpandScope);
        Assert.True(verifySnapshot.EffectiveConfig.RequireWalkthroughByDefault);
        Assert.False(verifySnapshot.EffectiveConfig.RequireParentAuditRound);
    }

    // 行为: 审计 F-02 — BoardRepositoryManager.DisposeAsync 停机释放全部上下文及 IDisposable VcsProvider，且幂等安全
    [Fact]
    public async Task RepositoryManager_DisposeAsync_DisposesLoadedContextsAndVcsProviders()
    {
        string userHome = Path.Combine(_tempRoot, "f02-home");
        string repoRoot = Path.Combine(_tempRoot, "f02-repo");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "# F02\n");

        UserBoardConfigStore userStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new MinimalStubAdapter("paseo", isAvailable: true)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"));
        BoardRepositoryManager manager = new(
            userStore,
            notifier,
            registry,
            new ProcessRunner(),
            logStore,
            NullLoggerFactory.Instance);

        BoardRepositorySummary added = await manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "F02Repo",
            vcsKind: Enum_VcsKind.Directory,
            cancellationToken: CancellationToken.None);

        BoardRepositoryContext ctx = manager.ResolveRequiredContext(added.Id);
        IVcsWorkspaceProvider proxy = DispatchProxy.Create<IVcsWorkspaceProvider, DisposableVcsProxy>();
        DisposableVcsProxy trackingVcsProxy = (DisposableVcsProxy)(object)proxy;
        FieldInfo? vcsField = typeof(BoardRepositoryContext).GetField("<VcsProvider>k__BackingField", BindingFlags.Instance | BindingFlags.NonPublic);
        Assert.NotNull(vcsField);
        vcsField!.SetValue(ctx, proxy);

        await manager.DisposeAsync();
        await manager.DisposeAsync(); // 幂等

        Assert.Equal(1, trackingVcsProxy.DisposeCount);
        Assert.Empty(manager.GetAllLoadedContexts());
    }

    // 行为: 审计 F-03 — PerformancePlanService 在途应用预设期间并发 Dispose 不抛 ObjectDisposedException，待释放后延迟销毁锁
    [Fact]
    public async Task PerformancePlanService_DisposeDuringInFlightApply_DoesNotThrowObjectDisposedException()
    {
        string repoRoot = Path.Combine(_tempRoot, "f03-repo");
        string dataDir = Path.Combine(_tempRoot, "f03-data");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = "F03Repo",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir
        };
        BoardChangeNotifier notifier = new();
        BoardRuntimeController runtime = new(config, notifier);
        ConcurrencyCheckingCpuController slowCpu = new(delayMs: 0, useGate: true);

        PerformancePlanService service = new(
            Path.Combine(dataDir, "performance-plan.json"),
            runtime,
            notifier,
            slowCpu,
            new NoopNotificationSender());

        PerformancePreset saved = service.SavePreset(new PerformancePreset
        {
            Name = "InFlightDisposePreset",
            MaxCpuPerformancePercent = 80
        });

        Task<PerformancePlanEventRecord> inFlight = service.ApplyPresetManuallyAsync(
            saved.Id,
            sendSystemNotification: false,
            CancellationToken.None);

        // 确定性等待在途任务进入 CPU 设置阶段后并发 Dispose，随后放行在途调用
        await slowCpu.WaitEnteredAsync();
        service.Dispose();
        service.Dispose(); // 幂等
        slowCpu.Release();

        PerformancePlanEventRecord completed = await inFlight.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);
        Assert.True(completed.Succeeded);

        // 释放后新调用应明确抛出 ObjectDisposedException
        await Assert.ThrowsAsync<ObjectDisposedException>(() =>
            service.ApplyPresetManuallyAsync(saved.Id, sendSystemNotification: false, CancellationToken.None));
    }

    private sealed class ConcurrencyCheckingCpuController : ISystemCpuPerformanceController
    {
        private readonly int _delayMs;
        private readonly bool _useGate;
        private readonly TaskCompletionSource<bool> _entered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        private readonly TaskCompletionSource<bool> _release = new(TaskCreationOptions.RunContinuationsAsynchronously);
        private int _inFlight;
        private int _maxConcurrent;
        private int _totalCalls;

        public ConcurrencyCheckingCpuController(int delayMs, bool useGate = false)
        {
            _delayMs = delayMs;
            _useGate = useGate;
        }

        public bool IsSupported => true;
        public int MaxConcurrentCalls => Volatile.Read(ref _maxConcurrent);
        public int TotalCalls => Volatile.Read(ref _totalCalls);

        public Task WaitEnteredAsync() => _entered.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);
        public void Release() => _release.TrySetResult(true);

        public Task<int?> GetMaxCpuPerformancePercentAsync(CancellationToken cancellationToken)
            => Task.FromResult<int?>(100);

        public async Task<(bool Succeeded, string? ErrorMessage)> SetMaxCpuPerformancePercentAsync(int percent, CancellationToken cancellationToken)
        {
            Interlocked.Increment(ref _totalCalls);
            int current = Interlocked.Increment(ref _inFlight);
            UpdateMax(ref _maxConcurrent, current);
            _entered.TrySetResult(true);
            try
            {
                if (_useGate)
                {
                    await _release.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
                }
                else if (_delayMs > 0)
                {
                    await Task.Delay(_delayMs, cancellationToken).ConfigureAwait(false);
                }
                return (true, null);
            }
            finally
            {
                Interlocked.Decrement(ref _inFlight);
            }
        }

        private static void UpdateMax(ref int target, int candidate)
        {
            int snapshot = Volatile.Read(ref target);
            while (candidate > snapshot)
            {
                int prev = Interlocked.CompareExchange(ref target, candidate, snapshot);
                if (prev == snapshot)
                {
                    break;
                }
                snapshot = prev;
            }
        }
    }

    private sealed class NoopNotificationSender : ISystemNotificationSender
    {
        public bool IsSupported => false;
        public Task<(bool Succeeded, string? ErrorMessage)> SendAsync(string title, string body, CancellationToken cancellationToken)
            => Task.FromResult<(bool, string?)>((true, null));
    }

    private sealed class MinimalStubAdapter : IHarnessAdapter
    {
        public MinimalStubAdapter(string name, bool isAvailable)
        {
            Name = name;
            IsAvailable = isAvailable;
        }

        public string Name { get; }
        public bool IsAvailable { get; }
        public string StatusSummary => IsAvailable ? "就绪" : "未连接";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterLaunchResult { SessionId = Guid.NewGuid().ToString("N"), SessionTitle = request.SessionTitle });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    public class DisposableVcsProxy : DispatchProxy, IDisposable
    {
        private int _disposeCount;
        public int DisposeCount => Volatile.Read(ref _disposeCount);

        protected override object? Invoke(MethodInfo? targetMethod, object?[]? args) => null;

        public void Dispose()
        {
            Interlocked.Increment(ref _disposeCount);
        }
    }

    // 行为: AllowedScopesJson/ExcludedScopesJson 损坏时 ListTasks 不 500、打 Error 日志并在派发/续跑/交付门禁 Fail-Closed 拦截
    [Fact]
    public async Task CorruptedScopeJson_KeepsBoardReadable_LogsError_AndFailClosesCoordinatorGates()
    {
        string repoRoot = Path.Combine(_tempRoot, "corrupt-scope-repo");
        string dataDir = Path.Combine(_tempRoot, "corrupt-scope-data");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "corrupt-scope-repo",
            RepositoryName = "CorruptScopeRepo",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            DefaultAdapter = "stub",
            ReviewPolicy = Enum_ReviewPolicy.None
        };

        CapturingLogger taskRepoLogger = new();
        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath, taskRepoLogger);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        TaskStorageService storage = new(taskRepo, cfg, notifier);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, storageService: storage, governanceService: gov);

        TaskItem corruptedTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "范围损坏工单",
            AdapterName = "stub",
            AllowedScopes = ["Src/A.cs"],
            ExcludedScopes = ["Secrets/**"],
            PublishImmediately = true
        });
        TaskItem healthyTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "非安全字段损坏但范围正常工单",
            AdapterName = "stub",
            AllowedScopes = ["Src/B.cs"],
            PublishImmediately = true
        });

        // 直接破坏数据库中的安全范围 JSON 与非安全展示字段 JSON
        using (SqliteConnection conn = new($"Data Source={dbPath}"))
        {
            conn.Open();
            using SqliteCommand cmd1 = conn.CreateCommand();
            cmd1.CommandText = "UPDATE Tasks SET AllowedScopesJson = '{broken-json', ExcludedScopesJson = '[not-closed' WHERE Id = $id;";
            cmd1.Parameters.AddWithValue("$id", corruptedTask.Id);
            cmd1.ExecuteNonQuery();

            using SqliteCommand cmd2 = conn.CreateCommand();
            cmd2.CommandText = "UPDATE Tasks SET ContextRefsJson = '{bad-context-ref' WHERE Id = $id;";
            cmd2.Parameters.AddWithValue("$id", healthyTask.Id);
            cmd2.ExecuteNonQuery();
        }

        // 1) ListTasks() 不抛 500，看板保持可读，损坏任务带标记且记录 Error 日志
        IReadOnlyList<TaskItem> listed = board.ListTasks(new TaskFilterQuery { IncludeArchived = true });
        Assert.Equal(2, listed.Count);

        TaskItem loadedCorrupted = listed.Single(t => t.Id == corruptedTask.Id);
        Assert.True(loadedCorrupted.ScopeConfigCorrupted);
        Assert.False(string.IsNullOrWhiteSpace(loadedCorrupted.ScopeCorruptionError));
        Assert.Contains("AllowedScopesJson", loadedCorrupted.ScopeCorruptionError!, StringComparison.Ordinal);
        Assert.Contains("ExcludedScopesJson", loadedCorrupted.ScopeCorruptionError!, StringComparison.Ordinal);
        Assert.Contains(taskRepoLogger.Entries, e => e.Level == LogLevel.Error && e.Message.Contains("ScopeConfigCorrupted", StringComparison.Ordinal));

        TaskItem loadedHealthy = listed.Single(t => t.Id == healthyTask.Id);
        Assert.False(loadedHealthy.ScopeConfigCorrupted);
        Assert.Contains(taskRepoLogger.Entries, e => e.Level == LogLevel.Warning && e.Message.Contains("ContextRefsJson", StringComparison.Ordinal));

        // 2) TaskExecutionCoordinator 派发 / 续跑 / 提交 / 合并门禁全部无条件 Fail-Closed 阻断
        MinimalStubAdapter stubAdapter = new("stub", isAvailable: true);
        HarnessAdapterRegistry registry = new([stubAdapter]);
        SessionWakeHub wakeHub = new(notifier);
        using TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            governanceService: gov);

        Assert.False(coordinator.CanDispatchTask(loadedCorrupted));
        Assert.True(coordinator.CanDispatchTask(loadedHealthy));

        GovernanceGateException manualStartEx = Assert.Throws<GovernanceGateException>(
            () => coordinator.ManualStartQueuedTask(corruptedTask.Id));
        Assert.Equal("SCOPE_CONFIG_CORRUPTED", manualStartEx.Code);

        GovernanceGateException submitEx = await Assert.ThrowsAsync<GovernanceGateException>(
            () => coordinator.SubmitTaskDeliverableAsync(corruptedTask.Id, "summary", CancellationToken.None));
        Assert.Equal("SCOPE_CONFIG_CORRUPTED", submitEx.Code);

        Assert.False(coordinator.CanResumeUserPausedTask(loadedCorrupted, out string? deferReason));
        Assert.Contains("Fail-Closed", deferReason ?? string.Empty, StringComparison.Ordinal);

        GovernanceGateException resumeEx = await Assert.ThrowsAsync<GovernanceGateException>(
            () => coordinator.ResumeUserPausedTaskAsync(corruptedTask.Id, "resume", CancellationToken.None));
        Assert.Equal("SCOPE_CONFIG_CORRUPTED", resumeEx.Code);

        GovernanceGateException mergeEx = await Assert.ThrowsAsync<GovernanceGateException>(
            () => coordinator.ProcessMergeAsync(loadedCorrupted, CancellationToken.None));
        Assert.Equal("SCOPE_CONFIG_CORRUPTED", mergeEx.Code);

        // DispatchClaimedTaskAsync 遇到损坏范围配置标记 Failed/阻塞上报且不拉起会话
        await coordinator.DispatchClaimedTaskAsync(loadedCorrupted, CancellationToken.None);
        TaskItem? afterDispatch = taskRepo.GetTask(corruptedTask.Id);
        Assert.NotNull(afterDispatch);
        Assert.Equal(Enum_TaskStatus.Failed, afterDispatch!.Status);
        Assert.Contains("Fail-Closed", afterDispatch.LastError ?? string.Empty, StringComparison.Ordinal);
    }

    // 行为: 可选 ILogger 在核心存储/性能计划/Antigravity 适配器中记录异常且严禁吞掉 OperationCanceledException
    [Fact]
    public async Task OptionalLoggers_LogWarningsAndPreserveOperationCanceledException()
    {
        // 1) PerformancePlanService 读取损坏 JSON 记录 Warning 日志
        string badPerfPath = Path.Combine(_tempRoot, "corrupt-perf.json");
        File.WriteAllText(badPerfPath, "{not-valid-json", Encoding.UTF8);
        CapturingLogger perfLogger = new();
        using PerformancePlanService perfService = new(
            badPerfPath,
            runtime: null,
            new BoardChangeNotifier(),
            new NoopCpuController(),
            new NoopNotificationSender(),
            logger: perfLogger);
        Assert.Contains(perfLogger.Entries, e => e.Level == LogLevel.Warning);

        // 2) AntigravityHarnessAdapter 严禁吞掉调用方取消引发的 OperationCanceledException
        AntigravityConnectionStore connStore = new();
        connStore.Update("127.0.0.1:65530", "csrf-token", "proj-1");
        CapturingLogger agLogger = new();
        using HttpClient cancelledClient = new(new CancellingHttpHandler());
        AntigravityHarnessAdapter agAdapter = new(connStore, cancelledClient, logger: agLogger);

        using CancellationTokenSource cts = new();
        cts.Cancel();
        await Assert.ThrowsAnyAsync<OperationCanceledException>(
            () => agAdapter.SendPromptToSessionAsync("conv-1", "hello", cts.Token));
        await Assert.ThrowsAnyAsync<OperationCanceledException>(
            () => agAdapter.GetSessionUsageAsync("conv-1", cts.Token));
    }

    // 行为: 单仓卸载按严格顺序停机并排空测试队列持久化 Channel，仅清理自身 SQLite 连接池，绝不误清另一活跃仓库连接池
    [Fact]
    public async Task SingleRepoUnload_ClearsOnlyTargetPool_DrainsTestQueue_AndPreservesOtherActiveRepoPool()
    {
        string userHome = Path.Combine(_tempRoot, "pool-isolation-home");
        string repoA = Path.Combine(_tempRoot, "repo-a");
        string repoB = Path.Combine(_tempRoot, "repo-b");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoA);
        Directory.CreateDirectory(repoB);
        File.WriteAllText(Path.Combine(repoA, "README.md"), "# Repo A\n");
        File.WriteAllText(Path.Combine(repoB, "README.md"), "# Repo B\n");

        UserBoardConfigStore userStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new MinimalStubAdapter("paseo", isAvailable: true)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"));
        await using BoardRepositoryManager manager = new(
            userStore,
            notifier,
            registry,
            new ProcessRunner(),
            logStore,
            NullLoggerFactory.Instance);

        BoardRepositorySummary sumA = await manager.AddOrCreateRepositoryAsync(
            repoA, name: "RepoA", vcsKind: Enum_VcsKind.Directory, cancellationToken: CancellationToken.None);
        BoardRepositorySummary sumB = await manager.AddOrCreateRepositoryAsync(
            repoB, name: "RepoB", vcsKind: Enum_VcsKind.Directory, cancellationToken: CancellationToken.None);

        BoardRepositoryContext ctxA = manager.ResolveRequiredContext(sumA.Id);
        BoardRepositoryContext ctxB = manager.ResolveRequiredContext(sumB.Id);

        string dbPathA = ctxA.Config.ResolveDatabasePath();
        string dbPathB = ctxB.Config.ResolveDatabasePath();
        string connStrA = new SqliteConnectionStringBuilder
        {
            DataSource = dbPathA,
            Mode = SqliteOpenMode.ReadWriteCreate,
            Cache = SqliteCacheMode.Shared
        }.ToString();
        string connStrB = new SqliteConnectionStringBuilder
        {
            DataSource = dbPathB,
            Mode = SqliteOpenMode.ReadWriteCreate,
            Cache = SqliteCacheMode.Shared
        }.ToString();

        // 在 RepoA 的测试队列入队一条暂停排队项，验证 DisposeAsync 会先排空 Channel 落盘再清理本仓连接池。
        ctxA.Config.VerifyCommands = ["echo verify-a"];
        ctxA.RuntimeController.UpdateRuntimeSettings(null, null, queuesPaused: true);
        TaskItem taskA = ctxA.BoardService.CreateTask(new CreateTaskRequest { Title = "RepoA Drain Task", PublishImmediately = true });
        ctxA.BoardService.TryClaimNextQueuedTask(t => t.Id == taskA.Id);
        ctxA.BoardService.BindExecutionContext(taskA.Id, "sess-a", "RepoA Drain", null, repoA);
        TestRunRecord queuedRunA = ctxA.TestQueueService.EnqueueTaskTestRun(taskA.Id);
        Assert.Equal(Enum_TestRunStatus.Queued, queuedRunA.Status);

        // 在 RepoB 连接池中放入一条带连接级 TEMP 表标记的池化连接。
        nint handleB1;
        using (SqliteConnection connB1 = new(connStrB))
        {
            connB1.Open();
            handleB1 = connB1.Handle!.DangerousGetHandle();
            using SqliteCommand cmd = connB1.CreateCommand();
            cmd.CommandText = "CREATE TEMP TABLE __pool_probe_b(v INTEGER); INSERT INTO __pool_probe_b VALUES (42);";
            cmd.ExecuteNonQuery();
        }

        // 在 RepoA 连接池中也放入一条带 TEMP 表标记的池化连接。
        using (SqliteConnection connA1 = new(connStrA))
        {
            connA1.Open();
            using SqliteCommand cmd = connA1.CreateCommand();
            cmd.CommandText = "CREATE TEMP TABLE __pool_probe_a(v INTEGER); INSERT INTO __pool_probe_a VALUES (99);";
            cmd.ExecuteNonQuery();
        }

        // 卸载并释放 RepoA。
        await ctxA.DisposeAsync();

        // 1) RepoB 的池化连接必须完好保留（原 native handle 与 TEMP 表仍在），证明未调用 ClearAllPools()。
        using (SqliteConnection connB2 = new(connStrB))
        {
            connB2.Open();
            Assert.Equal(handleB1, connB2.Handle!.DangerousGetHandle());
            using SqliteCommand cmd = connB2.CreateCommand();
            cmd.CommandText = "SELECT v FROM __pool_probe_b;";
            Assert.Equal(42L, Convert.ToInt64(cmd.ExecuteScalar()));
        }

        // RepoB 业务读写完全正常。
        TaskItem createdInB = ctxB.BoardService.CreateTask(new CreateTaskRequest { Title = "RepoB Still Active", PublishImmediately = true });
        Assert.True(createdInB.Id > 0);

        // 2) RepoA 的连接池已被精确清理（旧 TEMP 表不存在），且 TestQueueService Channel 已在清池前排空落盘。
        using (SqliteConnection connA2 = new(connStrA))
        {
            connA2.Open();
            using SqliteCommand tempCheck = connA2.CreateCommand();
            tempCheck.CommandText = "SELECT COUNT(*) FROM sqlite_temp_master WHERE name = '__pool_probe_a';";
            Assert.Equal(0L, Convert.ToInt64(tempCheck.ExecuteScalar()));

            using SqliteCommand queuedCheck = connA2.CreateCommand();
            queuedCheck.CommandText = "SELECT COUNT(*) FROM QueuedTestRuns WHERE RunId = $runId;";
            queuedCheck.Parameters.AddWithValue("$runId", queuedRunA.RunId);
            Assert.Equal(1L, Convert.ToInt64(queuedCheck.ExecuteScalar()));
        }
    }

    // 行为: BoardRepositoryContext 为核心存储/治理/知识服务接入真实 scopedLoggerFactory Logger（非 NullLogger）
    [Fact]
    public async Task BoardRepositoryContext_WiresRealScopedLoggers_ToCoreStorageGovernanceAndKnowledgeServices()
    {
        string repoRoot = Path.Combine(_tempRoot, "real-logger-repo");
        string dataDir = Path.Combine(_tempRoot, "real-logger-data");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "real-logger-repo",
            RepositoryName = "RealLoggerRepo",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory
        };
        RegisteredRepositoryEntry reg = new()
        {
            Id = cfg.RepositoryId,
            Name = cfg.RepositoryName,
            Path = repoRoot,
            VcsKind = Enum_VcsKind.Directory
        };
        CapturingLoggerFactory loggerFactory = new();
        await using BoardRepositoryContext ctx = new(
            reg,
            cfg,
            new BoardChangeNotifier(),
            new HarnessAdapterRegistry([new MinimalStubAdapter("paseo", isAvailable: true)]),
            new ProcessRunner(),
            performancePlanService: null,
            loggerFactory);

        Assert.Contains(typeof(SqliteTaskRepository).FullName!, loggerFactory.CreatedCategories);
        Assert.Contains(typeof(SqliteTaskGovernanceRepository).FullName!, loggerFactory.CreatedCategories);
        Assert.Contains(typeof(TaskGovernanceService).FullName!, loggerFactory.CreatedCategories);
        Assert.Contains(typeof(RepoKnowledgeService).FullName!, loggerFactory.CreatedCategories);

        // 触发 SqliteTaskRepository 真实日志输出，验证可抵达真实 Logger 与仓库日志存储。
        TaskItem created = ctx.BoardService.CreateTask(new CreateTaskRequest { Title = "Logger Smoke", PublishImmediately = true });
        using (SqliteConnection conn = new(new SqliteConnectionStringBuilder
        {
            DataSource = cfg.ResolveDatabasePath(),
            Mode = SqliteOpenMode.ReadWriteCreate,
            Pooling = false
        }.ToString()))
        {
            conn.Open();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = "UPDATE Tasks SET ContextRefsJson = '{broken-json' WHERE Id = $id;";
            cmd.Parameters.AddWithValue("$id", created.Id);
            cmd.ExecuteNonQuery();
        }

        _ = ctx.BoardService.GetTask(created.Id);
        Assert.Contains(loggerFactory.Entries, e => e.Level == LogLevel.Warning && e.Message.Contains("ContextRefsJson", StringComparison.Ordinal));
    }

    private sealed class CapturingLoggerFactory : ILoggerFactory
    {
        public ConcurrentBag<string> CreatedCategories { get; } = [];
        public ConcurrentQueue<(string Category, LogLevel Level, string Message)> Entries { get; } = new();

        public void AddProvider(ILoggerProvider provider) { }
        public void Dispose() { }

        public ILogger CreateLogger(string categoryName)
        {
            CreatedCategories.Add(categoryName);
            return new ScopedCapturingLogger(categoryName, Entries);
        }

        private sealed class ScopedCapturingLogger(
            string category,
            ConcurrentQueue<(string Category, LogLevel Level, string Message)> entries) : ILogger
        {
            public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;
            public bool IsEnabled(LogLevel logLevel) => true;

            public void Log<TState>(
                LogLevel logLevel,
                EventId eventId,
                TState state,
                Exception? exception,
                Func<TState, Exception?, string> formatter)
            {
                entries.Enqueue((category, logLevel, formatter(state, exception)));
            }
        }
    }

    private sealed class CapturingLogger : ILogger
    {
        public ConcurrentQueue<(LogLevel Level, string Message, Exception? Exception)> Entries { get; } = new();

        public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;
        public bool IsEnabled(LogLevel logLevel) => true;

        public void Log<TState>(
            LogLevel logLevel,
            EventId eventId,
            TState state,
            Exception? exception,
            Func<TState, Exception?, string> formatter)
        {
            Entries.Enqueue((logLevel, formatter(state, exception), exception));
        }
    }

    private sealed class NoopCpuController : ISystemCpuPerformanceController
    {
        public bool IsSupported => false;
        public Task<int?> GetMaxCpuPerformancePercentAsync(CancellationToken cancellationToken) => Task.FromResult<int?>(null);
        public Task<(bool Succeeded, string? ErrorMessage)> SetMaxCpuPerformancePercentAsync(int percent, CancellationToken cancellationToken)
            => Task.FromResult<(bool, string?)>((true, null));
    }

    private sealed class CancellingHttpHandler : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            cancellationToken.ThrowIfCancellationRequested();
            return Task.FromResult(new HttpResponseMessage(System.Net.HttpStatusCode.OK));
        }
    }
}
