using System.Collections.Concurrent;
using System.Net;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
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
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class Phase3StorageKnowledgeAndLedgerTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public Phase3StorageKnowledgeAndLedgerTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-phase3-tests-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        SqliteConnection.ClearAllPools();
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理占用。
        }
    }

    // 行为: >16KB 二进制附件经 data/blobs CAS 硬链接去重并加只读保护，覆写前先 unlink 不写穿共享 Blob，全删后自动 GC；可编辑文本文档不硬链接保持独立可写
    [Fact]
    public void CasBlobStore_DeduplicatesLargeFiles_UnlinksBeforeOverwrite_AndGcsUnreferencedBlobs()
    {
        BoardProjectConfig config = CreateBaseConfig("cas-repo");
        SqliteTaskRepository taskRepo = new(config.ResolveDatabasePath());
        taskRepo.Initialize();
        SqliteTaskAttachmentRepository attRepo = new(config.ResolveDatabasePath());
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attachmentService = new(attRepo, taskRepo, config, notifier);
        TaskStorageService storageService = new(taskRepo, config, notifier, attachmentService);
        TaskBoardService boardService = new(taskRepo, config, notifier, attachmentService: attachmentService, storageService: storageService);

        TaskItem t1 = boardService.CreateTask(new CreateTaskRequest { Title = "CAS 工单 1" });
        TaskItem t2 = boardService.CreateTask(new CreateTaskRequest { Title = "CAS 工单 2" });

        // 1) <= 16 KB 不进入 CAS blobs/
        byte[] smallBytes = Encoding.UTF8.GetBytes(new string('s', 8 * 1024));
        attachmentService.UploadFromBytes("small.txt", "text/plain", smallBytes, taskId: t1.Id, relativePath: "docs/small.txt");
        Assert.False(Directory.Exists(attachmentService.BlobsRootPath));

        // 2) > 16 KB 可编辑文本文档不进入 CAS 硬链接，避免 Agent 原地编辑写穿其他工单或触发 ReadOnly 拒绝
        string sharedText = "HEAD-" + new string('A', 24 * 1024);
        TaskStorageFileInfo txt1 = storageService.WriteTextDocument(t1.Id, "notes/large.md", sharedText);
        TaskStorageFileInfo txt2 = storageService.WriteTextDocument(t2.Id, "notes/large.md", sharedText);
        Assert.False(Directory.Exists(attachmentService.BlobsRootPath));
        Assert.False((File.GetAttributes(txt1.StoragePath) & FileAttributes.ReadOnly) != 0);
        storageService.EditTextDocument(t1.Id, "notes/large.md", oldText: "HEAD-AAAA", newText: "EDIT-BBBB");
        Assert.StartsWith("EDIT-BBBB", File.ReadAllText(txt1.StoragePath));
        Assert.Equal(sharedText, File.ReadAllText(txt2.StoragePath));

        // 3) > 16 KB 二进制附件写入（WriteBinaryFile / UploadFromBytes）进入 data/blobs CAS 硬链接去重并加只读保护
        byte[] binBytes = Enumerable.Range(0, 24 * 1024).Select(i => (byte)((i % 251) + 1)).ToArray();
        string sha = Convert.ToHexString(SHA256.HashData(binBytes)).ToLowerInvariant();
        string expectedBlobPath = Path.Combine(attachmentService.BlobsRootPath, sha[..2], sha);

        TaskStorageFileInfo b1 = storageService.WriteBinaryFile(t1.Id, "assets/blob.bin", binBytes);
        TaskStorageFileInfo b2 = storageService.WriteBinaryFile(t2.Id, "assets/blob.bin", binBytes);
        Assert.True(File.Exists(expectedBlobPath));
        Assert.True((File.GetAttributes(expectedBlobPath) & FileAttributes.ReadOnly) != 0);
        Assert.Equal(sha, attachmentService.GetTaskAttachmentByRelativePath(t1.Id, b1.RelativePath)!.Sha256);
        Assert.Equal(sha, attachmentService.GetTaskAttachmentByRelativePath(t2.Id, b2.RelativePath)!.Sha256);

        // 只读保护拦截绕过 API 的直接原地截断写入（Windows 下 ReadOnly 对同一 inode 生效；非 Windows 校验托管 unlink 隔离）
        if (OperatingSystem.IsWindows())
        {
            Assert.Throws<UnauthorizedAccessException>(() =>
            {
                using FileStream fs = File.Open(b1.StoragePath, FileMode.Open, FileAccess.Write);
                fs.WriteByte(0xFF);
            });
        }

        // 4) 托管覆盖写入（WriteBinaryFile -> UploadFromBytes(overwrite: true)）必须先 unlink 并按新旧引用计数 GC
        byte[] midBytes = Enumerable.Range(0, 20 * 1024).Select(i => (byte)((i % 241) + 2)).ToArray();
        storageService.WriteBinaryFile(t1.Id, "assets/blob.bin", midBytes, overwrite: true);
        Assert.Equal(binBytes, File.ReadAllBytes(b2.StoragePath));
        Assert.Equal(binBytes, File.ReadAllBytes(expectedBlobPath));

        string midSha = attachmentService.GetTaskAttachmentByRelativePath(t1.Id, "assets/blob.bin")!.Sha256!;
        string midBlobPath = Path.Combine(attachmentService.BlobsRootPath, midSha[..2], midSha);
        Assert.True(File.Exists(midBlobPath));

        byte[] overwriteBytes = Encoding.UTF8.GetBytes(new string('Z', 24 * 1024));
        attachmentService.UploadFromBytes("blob.bin", "application/octet-stream", overwriteBytes, taskId: t1.Id, relativePath: "assets/blob.bin", overwrite: true);
        Assert.Equal(binBytes, File.ReadAllBytes(expectedBlobPath));
        Assert.False(File.Exists(midBlobPath)); // 被覆盖后旧 sha 无引用，已 GC

        // 5) 删除工单 1 新文件 -> 回收其 Blob，工单 2 共享 Blob 仍受 ReadOnly 保护；全删后共享 Blob 自动 GC
        string t1FinalSha = attachmentService.GetTaskAttachmentByRelativePath(t1.Id, "assets/blob.bin")!.Sha256!;
        string t1FinalBlob = Path.Combine(attachmentService.BlobsRootPath, t1FinalSha[..2], t1FinalSha);
        Assert.True(storageService.DeleteFile(t1.Id, "assets/blob.bin"));
        Assert.False(File.Exists(t1FinalBlob));
        Assert.True(File.Exists(expectedBlobPath));
        Assert.True((File.GetAttributes(expectedBlobPath) & FileAttributes.ReadOnly) != 0);

        Assert.True(storageService.DeleteFile(t2.Id, "assets/blob.bin"));
        Assert.False(File.Exists(expectedBlobPath)); // 全删后共享 Blob 自动 GC
    }

    // 行为: FileManifestBlobs 对 >=256B 文件清单 GZip 去重并支持新格式 blob:<sha> 与旧内联 JSON 双向兼容读取
    [Fact]
    public void FileManifestBlobs_DeduplicatesGzippedManifestsAcrossGovernanceTables_AndReadsLegacyInlineJson()
    {
        BoardProjectConfig config = CreateBaseConfig("manifest-repo");
        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        TaskBoardService boardService = new(taskRepo, config, new BoardChangeNotifier());
        TaskItem t1 = boardService.CreateTask(new CreateTaskRequest { Title = "Manifest 1" });
        TaskItem t2 = boardService.CreateTask(new CreateTaskRequest { Title = "Manifest 2" });

        Dictionary<string, VcsFileEntry> largeFiles = [];
        for (int i = 0; i < 12; i++)
        {
            string p = $"Src/Module{i}/Service{i}.cs";
            largeFiles[p] = new VcsFileEntry
            {
                RelativePath = p,
                ChangeKind = VcsFileChangeKind.Modified,
                Sha256 = new string((char)('a' + (i % 6)), 64),
                SizeBytes = 1024 + i
            };
        }

        // 同一份大清单先后写入工单 1 与工单 2 的 Review、DeliveredChangeSet、Round
        foreach (long tid in new[] { t1.Id, t2.Id })
        {
            govRepo.InsertReview(new TaskReviewRecord
            {
                TaskId = tid,
                ScopeRevision = 1,
                CandidateFingerprint = $"fp-{tid}",
                CandidateFiles = largeFiles,
                Verdict = Enum_ReviewVerdict.Passed,
                Reviewer = "agent",
                ReviewerRole = "agent",
                ReviewedAtUtc = DateTimeOffset.UtcNow
            });

            govRepo.InsertDeliveredChangeSet(new TaskDeliveredChangeSet
            {
                TaskId = tid,
                VcsKind = Enum_VcsKind.Git,
                DeliveredRef = $"ref-{tid}",
                TreeOrManifestHash = $"tree-{tid}",
                Files = largeFiles,
                SubmittedFiles = largeFiles,
                AutoMergedFiles = largeFiles.Keys.ToList(),
                ByteVerified = true,
                DeliveredAtUtc = DateTimeOffset.UtcNow
            });

            govRepo.InsertOrUpdateRound(new TaskRoundRecord
            {
                TaskId = tid,
                RoundNumber = 1,
                TriggerEvent = "Submit",
                CandidateFingerprint = $"fp-{tid}",
                SubmittedCandidateFiles = largeFiles,
                OpenedAtUtc = DateTimeOffset.UtcNow
            });
        }

        using (SqliteConnection conn = new($"Data Source={dbPath}"))
        {
            conn.Open();
            using SqliteCommand countCmd = conn.CreateCommand();
            countCmd.CommandText = "SELECT COUNT(1) FROM FileManifestBlobs;";
            long blobCount = Convert.ToInt64(countCmd.ExecuteScalar());
            Assert.Equal(2L, blobCount); // 1 条 files-map blob + 1 条 autoMergedFiles list blob，6 个行复用！

            using SqliteCommand rawCmd = conn.CreateCommand();
            rawCmd.CommandText = "SELECT CandidateFilesJson FROM TaskReviews WHERE TaskId = $tid LIMIT 1;";
            rawCmd.Parameters.AddWithValue("$tid", t1.Id);
            string rawStored = Convert.ToString(rawCmd.ExecuteScalar()) ?? string.Empty;
            Assert.StartsWith("blob:", rawStored, StringComparison.Ordinal);

            // 模拟历史库中已有的未压缩内联 JSON 行
            using SqliteCommand legacyCmd = conn.CreateCommand();
            legacyCmd.CommandText = """
                INSERT INTO TaskReviews (TaskId, ScopeRevision, CandidateFingerprint, CandidateFilesJson, Verdict, Reviewer, ReviewerRole, ReviewedAtUtc)
                VALUES ($tid, 2, 'fp-legacy', $json, 1, 'legacy', 'agent', $now);
                """;
            legacyCmd.Parameters.AddWithValue("$tid", t1.Id);
            legacyCmd.Parameters.AddWithValue("$json", JsonSerializer.Serialize(new Dictionary<string, VcsFileEntry>
            {
                ["Src/Legacy.cs"] = new() { RelativePath = "Src/Legacy.cs", ChangeKind = VcsFileChangeKind.Added }
            }, BoardJsonOptions.McpCompact));
            legacyCmd.Parameters.AddWithValue("$now", DateTimeOffset.UtcNow.ToString("O"));
            legacyCmd.ExecuteNonQuery();
        }

        IReadOnlyList<TaskReviewRecord> t1Reviews = govRepo.GetReviews(t1.Id);
        Assert.Equal(2, t1Reviews.Count);
        Assert.Contains(t1Reviews, r => r.CandidateFingerprint == "fp-legacy" && r.CandidateFiles.ContainsKey("Src/Legacy.cs"));
        TaskReviewRecord compressedReview = t1Reviews.Single(r => r.CandidateFingerprint == $"fp-{t1.Id}");
        Assert.Equal(12, compressedReview.CandidateFiles.Count);
        Assert.Equal("aaaaaaaaaaaa", compressedReview.CandidateFiles["Src/Module0/Service0.cs"].Sha256![..12]);

        TaskDeliveredChangeSet? ds = govRepo.GetLatestDeliveredChangeSet(t2.Id);
        Assert.NotNull(ds);
        Assert.Equal(12, ds!.Files.Count);
        Assert.Equal(12, ds.SubmittedFiles.Count);
        Assert.Equal(12, ds.AutoMergedFiles.Count);

        TaskRoundRecord? round = govRepo.GetLatestRound(t2.Id);
        Assert.NotNull(round);
        Assert.Equal(12, round!.SubmittedCandidateFiles.Count);

        // 损坏的非 GZip FileManifestBlobs 行应安全降级为空映射，不抛 InvalidDataException
        string corruptSha = new('f', 64);
        using (SqliteConnection conn = new($"Data Source={dbPath}"))
        {
            conn.Open();
            using SqliteCommand insBlob = conn.CreateCommand();
            insBlob.CommandText = """
                INSERT INTO FileManifestBlobs (Sha256, CompressedPayload, RawByteLength, CreatedAtUtc)
                VALUES ($sha, $payload, 16, $now);
                """;
            insBlob.Parameters.AddWithValue("$sha", corruptSha);
            insBlob.Parameters.AddWithValue("$payload", Encoding.UTF8.GetBytes("not-a-gzip-stream"));
            insBlob.Parameters.AddWithValue("$now", DateTimeOffset.UtcNow.ToString("O"));
            insBlob.ExecuteNonQuery();

            using SqliteCommand insRev = conn.CreateCommand();
            insRev.CommandText = """
                INSERT INTO TaskReviews (TaskId, ScopeRevision, CandidateFingerprint, CandidateFilesJson, Verdict, Reviewer, ReviewerRole, ReviewedAtUtc)
                VALUES ($tid, 3, 'fp-corrupt', $blobRef, 1, 'corrupt-check', 'agent', $now);
                """;
            insRev.Parameters.AddWithValue("$tid", t2.Id);
            insRev.Parameters.AddWithValue("$blobRef", "blob:" + corruptSha);
            insRev.Parameters.AddWithValue("$now", DateTimeOffset.UtcNow.ToString("O"));
            insRev.ExecuteNonQuery();
        }

        IReadOnlyList<TaskReviewRecord> t2Reviews = govRepo.GetReviews(t2.Id);
        TaskReviewRecord corruptReview = t2Reviews.Single(r => r.CandidateFingerprint == "fp-corrupt");
        Assert.Empty(corruptReview.CandidateFiles);
    }

    // 行为: TestFlakyHistory 仅持久化失败过/翻转过的用例，支持 >300 条全量加载与 legacy 纯绿行清理
    [Fact]
    public void TestFlakyHistory_OnlyPersistsFailures_PrunesPurePass_AndLoadsBeyond300()
    {
        string dbPath = Path.Combine(_tempRoot, "flaky-phase3.db");
        SqliteTestQueueStateRepository stateRepo = new(dbPath);
        stateRepo.Initialize();

        TestProfilerService profiler = new(stateRepo);

        // 1) 纯绿运行 -> SQLite TestFlakyHistory 保持 0 行
        profiler.RecordRunResults(new TestRunProfileInput
        {
            RunId = "run-pure-pass",
            TaskId = 1,
            VerifyPreset = "default",
            TotalWallDurationMs = 1000,
            DefaultAllocatedCores = 4,
            Steps =
            [
                new TestRunStepResult
                {
                    Command = "dotnet test App.csproj -c Release",
                    ExitCode = 0,
                    Succeeded = true,
                    DurationMs = 1000,
                    AllocatedCores = 4,
                    CollectedReport = new ParsedTestReport
                    {
                        Format = "trx",
                        Cases =
                        [
                            new ParsedTestCaseResult { SuiteKey = "Suite.A", CaseName = "AlwaysGreen", DurationMs = 10, Outcome = "Passed" },
                            new ParsedTestCaseResult { SuiteKey = "Suite.B", CaseName = "SoonFlaky", DurationMs = 10, Outcome = "Passed" }
                        ]
                    }
                }
            ]
        });
        Assert.Empty(stateRepo.LoadFlakyRecords(0));

        // 2) SoonFlaky 第二次失败 -> 触发 FlakyTransitions=1 并持久化到 SQLite，而 AlwaysGreen 仍不入库
        TestRunProfileSummary profFail = profiler.RecordRunResults(new TestRunProfileInput
        {
            RunId = "run-flip-fail",
            TaskId = 2,
            VerifyPreset = "default",
            TotalWallDurationMs = 1200,
            DefaultAllocatedCores = 4,
            Steps =
            [
                new TestRunStepResult
                {
                    Command = "dotnet test App.csproj -c Release",
                    ExitCode = 1,
                    Succeeded = false,
                    DurationMs = 1200,
                    AllocatedCores = 4,
                    CollectedReport = new ParsedTestReport
                    {
                        Format = "trx",
                        Cases =
                        [
                            new ParsedTestCaseResult { SuiteKey = "Suite.A", CaseName = "AlwaysGreen", DurationMs = 10, Outcome = "Passed" },
                            new ParsedTestCaseResult { SuiteKey = "Suite.B", CaseName = "SoonFlaky", DurationMs = 20, Outcome = "Failed", ErrorSummary = "boom" }
                        ]
                    }
                }
            ]
        });
        Assert.Contains(profFail.Diagnostics, d => d.Code == "FLAKY_TEST_DETECTED");
        IReadOnlyList<TestFlakyRecord> storedAfterFlip = stateRepo.LoadFlakyRecords(0);
        Assert.Single(storedAfterFlip);
        Assert.Equal("Suite.B::SoonFlaky", storedAfterFlip[0].CaseKey);
        Assert.Equal(1, storedAfterFlip[0].FailCount);
        Assert.Equal(1, storedAfterFlip[0].FlakyTransitions);

        // 3) >300 条失败记录均可全量加载，且 PruneNeverFailedFlakyRecords 仅删除 FailCount=0 & FlakyTransitions=0
        List<TestFlakyRecord> bulk = [];
        for (int i = 0; i < 350; i++)
        {
            bulk.Add(new TestFlakyRecord
            {
                CaseKey = $"Bulk.Suite::FailCase{i}",
                SuiteKey = "Bulk.Suite",
                CaseName = $"FailCase{i}",
                PassCount = 1,
                FailCount = 1,
                FlakyTransitions = 1,
                LastOutcome = "Failed",
                LastSeenAtUtc = DateTimeOffset.UtcNow
            });
        }
        bulk.Add(new TestFlakyRecord
        {
            CaseKey = "Legacy.PurePass::Case",
            SuiteKey = "Legacy.PurePass",
            CaseName = "Case",
            PassCount = 10,
            FailCount = 0,
            FlakyTransitions = 0,
            LastOutcome = "Passed",
            LastSeenAtUtc = DateTimeOffset.UtcNow
        });
        stateRepo.UpsertFlakyRecords(bulk);

        int pruned = stateRepo.PruneNeverFailedFlakyRecords();
        Assert.Equal(1, pruned);
        IReadOnlyList<TestFlakyRecord> allLoaded = stateRepo.LoadFlakyRecords(0);
        Assert.Equal(351, allLoaded.Count);
        Assert.DoesNotContain(allLoaded, f => f.CaseKey == "Legacy.PurePass::Case");
    }

    // 行为: 干净合入不写信箱 Notice、归档自动标已读、事件详情截断、日志/old-runtime 清理与 SQLite 压缩全链路生效
    [Fact]
    public async Task LifecycleAndRetention_SuppressesMergeNotice_MarksReadOnArchive_CapsDetails_AndCompacts()
    {
        string userHome = Path.Combine(_tempRoot, "home-maint");
        string repoDir = Path.Combine(_tempRoot, "repo-maint");
        Directory.CreateDirectory(repoDir);

        UserBoardConfigStore userStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubUsageAdapter(AdapterConsts.ADAPTER_PASEO)]);
        BoardLogStore startupLogStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        BoardRepositoryManager repoManager = new(userStore, notifier, registry, new ProcessRunner(), startupLogStore, NullLoggerFactory.Instance);
        await repoManager.AddOrCreateRepositoryAsync(repoDir, "MaintRepo", activate: true, vcsKind: Enum_VcsKind.Directory);
        BoardRepositoryContext ctx = repoManager.GetActiveContext()!;

        // 1) ArchiveTask(true) 自动把工单未读消息标为已读
        TaskItem tArchive = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "归档自动已读测试",
            PublishImmediately = false
        });
        ctx.MessageService.SendMessage(tArchive.Id, new SendTaskMessageRequest
        {
            SenderRole = Enum_MessageSenderRole.User,
            Kind = Enum_MessageKind.Notice,
            Content = "一条未读消息"
        });
        Assert.Single(ctx.MessageService.GetMessages(tArchive.Id, unreadOnly: true));
        ctx.BoardService.ArchiveTask(tArchive.Id, archived: true);
        Assert.Empty(ctx.MessageService.GetMessages(tArchive.Id, unreadOnly: true));

        // 2) MarkMergeSucceeded 超长 detail 截断至 MAX_EVENT_DETAIL_CHARS
        TaskItem tCap = ctx.BoardService.CreateTask(new CreateTaskRequest { Title = "事件截断测试", PublishImmediately = true });
        TaskItem? claimedCap = ctx.BoardService.TryClaimNextQueuedTask();
        Assert.NotNull(claimedCap);
        Assert.Equal(tCap.Id, claimedCap!.Id);
        ctx.BoardService.MarkSubmittedForMerge(tCap.Id, "ready");
        string hugeLog = new('X', 5000);
        ctx.BoardService.MarkMergeSucceeded(tCap.Id, "abc123def456", detail: hugeLog);
        TaskDetailSnapshot capDetail = ctx.BoardService.GetTaskDetail(tCap.Id)!;
        TaskEvent mergeEv = capDetail.Events.First(e => e.Kind == Enum_EventKind.MergeSucceeded);
        Assert.NotNull(mergeEv.Detail);
        Assert.True(mergeEv.Detail!.Length <= BoardCoreConsts.MAX_EVENT_DETAIL_CHARS);
        Assert.Contains("test-logs/", mergeEv.Detail);

        // 2b) MarkMergeRetryNeededWithOutcome 超长 outputLog 截断至 MAX_FAILURE_EVENT_DETAIL_CHARS (8192)
        TaskItem tFailCap = ctx.BoardService.CreateTask(new CreateTaskRequest { Title = "失败事件截断测试", PublishImmediately = true });
        TaskItem? claimedFailCap = ctx.BoardService.TryClaimNextQueuedTask();
        Assert.NotNull(claimedFailCap);
        ctx.BoardService.MarkSubmittedForMerge(tFailCap.Id, "ready");
        ctx.BoardService.MarkMergeRetryNeededWithOutcome(tFailCap.Id, "build failed", new string('F', 20_000), Enum_MergeFailureKind.VerifyFailed, null);
        TaskEvent failEv = ctx.BoardService.GetTaskDetail(tFailCap.Id)!.Events.First(e => e.Kind == Enum_EventKind.MergeRetried);
        Assert.NotNull(failEv.Detail);
        Assert.True(failEv.Detail!.Length <= BoardCoreConsts.MAX_FAILURE_EVENT_DETAIL_CHARS);
        Assert.Contains("test-logs/", failEv.Detail);

        // 3) NotifyOriginalSessionMergedAsync 仅在存在 waiter 或 Worktree 清理警告时发送 System/Notice；干净无 waiter 不发送
        using (Phase3CleanMergeHarness cleanHarness = new(Path.Combine(_tempRoot, "clean-merge-harness")))
        {
            TaskItem cleanTask = cleanHarness.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "干净无等待合入",
                AdapterName = "stub",
                Model = "pro",
                PublishImmediately = true
            });
            cleanHarness.BoardService.TryClaimNextQueuedTask();
            cleanHarness.BoardService.BindExecutionContext(cleanTask.Id, "sess-clean", cleanTask.Title, "task/t-1", cleanHarness.TempDir);
            cleanHarness.BoardService.MarkSubmittedForMerge(cleanTask.Id, "done");
            TaskItem queued = cleanHarness.BoardService.PeekNextMergeTask()!;
            await cleanHarness.Coordinator.ProcessMergeAsync(queued, CancellationToken.None);
            Assert.Empty(cleanHarness.MessageService.GetMessages(cleanTask.Id));
        }

        // 4) BoardLogStore test-logs/ 过期与配额清理，跳过近 5 分钟内活跃文件
        string tlDir = Path.Combine(_tempRoot, "test-logs-retention");
        string srvDir = Path.Combine(_tempRoot, "srv-logs-retention");
        Directory.CreateDirectory(tlDir);
        string expiredLog = Path.Combine(tlDir, "expired.log");
        string recentBigLog = Path.Combine(tlDir, "active-recent.log");
        string oldNonExpiredOverQuota = Path.Combine(tlDir, "old-over-quota.log");
        File.WriteAllText(expiredLog, new string('E', 1024));
        File.SetLastWriteTimeUtc(expiredLog, DateTime.UtcNow.AddDays(-10));
        File.WriteAllText(oldNonExpiredOverQuota, new string('Q', 1200 * 1024)); // > 1 MB
        File.SetLastWriteTimeUtc(oldNonExpiredOverQuota, DateTime.UtcNow.AddHours(-2));
        File.WriteAllText(recentBigLog, new string('R', 512 * 1024)); // modified now (<5 min)

        using BoardLogStore quotaStore = new(srvDir, tlDir, retentionDays: 7, maxFileSizeMb: 1, testLogRetentionDays: 3, testLogMaxTotalMb: 1);
        Assert.False(File.Exists(expiredLog));
        Assert.False(File.Exists(oldNonExpiredOverQuota));
        Assert.True(File.Exists(recentBigLog));

        // 5) UpdateService .old-runtime 清理保留最近 60 分钟与未超龄目录，删除超龄历史目录
        string oldRuntimeRoot = Path.Combine(_tempRoot, ".old-runtime");
        string staleDir = Path.Combine(oldRuntimeRoot, "20200101-000000");
        string freshDir = Path.Combine(oldRuntimeRoot, "recent-run");
        Directory.CreateDirectory(staleDir);
        File.WriteAllText(Path.Combine(staleDir, "old.dll"), "x");
        Directory.SetLastWriteTimeUtc(staleDir, DateTime.UtcNow.AddDays(-10));
        Directory.CreateDirectory(freshDir);
        int cleanedRuntimeDirs = UpdateService.CleanupStaleOldRuntimeDirectories(oldRuntimeRoot, TimeSpan.FromDays(3));
        Assert.Equal(1, cleanedRuntimeDirs);
        Assert.False(Directory.Exists(staleDir));
        Assert.True(Directory.Exists(freshDir));

        // 6) SQLite 压缩与 POST /api/maintenance/compact HTTP 端点
        SqliteTaskRepository? sqliteRepo = ctx.TaskRepository as SqliteTaskRepository;
        Assert.NotNull(sqliteRepo);
        using (SqliteConnection raw = new($"Data Source={ctx.Config.ResolveDatabasePath()}"))
        {
            raw.Open();
            using SqliteCommand bloat = raw.CreateCommand();
            bloat.CommandText = "CREATE TABLE IF NOT EXISTS _TempBloat(Data TEXT);";
            bloat.ExecuteNonQuery();
            for (int i = 0; i < 400; i++)
            {
                using SqliteCommand ins = raw.CreateCommand();
                ins.CommandText = "INSERT INTO _TempBloat(Data) VALUES ($d);";
                ins.Parameters.AddWithValue("$d", new string('B', 2000));
                ins.ExecuteNonQuery();
            }
            using SqliteCommand drop = raw.CreateCommand();
            drop.CommandText = "DROP TABLE _TempBloat;";
            drop.ExecuteNonQuery();
        }

        await using WebApplication app = BuildTestWebApp(repoManager);
        await app.StartAsync();
        try
        {
            using HttpClient http = new() { BaseAddress = new Uri(app.Urls.First()) };
            HttpResponseMessage resp = await http.PostAsync("/api/maintenance/compact?minFreelistRatio=0.05", content: null);
            Assert.Equal(HttpStatusCode.OK, resp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
            JsonElement dbComp = doc.RootElement.GetProperty("dbCompaction");
            Assert.True(dbComp.GetProperty("compacted").GetBoolean());
            Assert.True(dbComp.GetProperty("pagesAfter").GetInt64() < dbComp.GetProperty("pagesBefore").GetInt64());
        }
        finally
        {
            await app.StopAsync();
        }
    }

    // 行为: RepoKnowledgeService、FTS5 检索安全（特殊标点/中文子串回退）、增量索引与 board_search_knowledge MCP/HTTP 全链路正常
    [Fact]
    public async Task RepoKnowledgeService_IndexesTasksAuditsLessons_AndHandlesPunctuationAndCjkQueries()
    {
        string userHome = Path.Combine(_tempRoot, "home-kb");
        string repoDir = Path.Combine(_tempRoot, "repo-kb");
        Directory.CreateDirectory(repoDir);

        UserBoardConfigStore userStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubUsageAdapter(AdapterConsts.ADAPTER_PASEO)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        BoardRepositoryManager repoManager = new(userStore, notifier, registry, new ProcessRunner(), logStore, NullLoggerFactory.Instance);
        await repoManager.AddOrCreateRepositoryAsync(repoDir, "KbRepo", activate: true, vcsKind: Enum_VcsKind.Directory);
        BoardRepositoryContext ctx = repoManager.GetActiveContext()!;
        MultiRepoMcpDispatcher mcp = new(repoManager, NullLogger<MultiRepoMcpDispatcher>.Instance);

        // 1) 完成工单后自动增量索引到 TaskKnowledgeFts
        TaskItem doneTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Fix HotUpdate SQLite WAL Lock",
            Description = "Ensure atomic hot-update rollback and incremental vacuum.",
            PublishImmediately = true
        });
        TaskItem? claimedDone = ctx.BoardService.TryClaimNextQueuedTask();
        Assert.NotNull(claimedDone);
        Assert.Equal(doneTask.Id, claimedDone!.Id);
        ctx.BoardService.MarkCompletedManually(doneTask.Id, "commit999", "Solved HotUpdate WAL locking with RetryGuard-v2");

        // 2) MCP board_search_knowledge: record_lesson + list_lessons + search + reindex
        JsonElement recordedLesson = await CallToolExpectSuccessAsync(mcp, "board_search_knowledge", new
        {
            action = "record_lesson",
            title = "Windows 下禁用 powershell.exe 冷启动单测",
            content = "GitHub Actions 2 核环境下 powershell.exe 冷启动超 10s，优先使用 .cmd 桩脚本与 pwsh。",
            category = "ci-stability",
            taskId = doneTask.Id,
            tags = new[] { "windows", "ci", "hotupdate" }
        });
        Assert.Equal("ci-stability", recordedLesson.GetProperty("lesson").GetProperty("category").GetString());

        // 特殊标点不会触发 FTS5 语法错误
        KnowledgeSearchResult punctRes = ctx.KnowledgeService.Search("RetryGuard-v2 (WAL): \"atomic\" */!");
        Assert.Contains(punctRes.Hits, h => h.SourceKind == "task" && h.TaskId == doneTask.Id);

        // 中文连续子串 + 多词中文检索命中 Fallback
        KnowledgeSearchResult cjkSingle = ctx.KnowledgeService.Search("冷启动");
        Assert.Contains(cjkSingle.Hits, h => h.SourceKind == "lesson");
        Assert.True(cjkSingle.FallbackUsed);

        KnowledgeSearchResult cjkMulti = ctx.KnowledgeService.Search("冷启动 桩脚本");
        Assert.Contains(cjkMulti.Hits, h => h.SourceKind == "lesson");

        JsonElement mcpSearch = await CallToolExpectSuccessAsync(mcp, "board_search_knowledge", new
        {
            action = "search",
            query = "HotUpdate",
            limit = 10
        });
        Assert.True(mcpSearch.GetProperty("totalHits").GetInt32() >= 1);

        JsonElement mcpReindex = await CallToolExpectSuccessAsync(mcp, "board_search_knowledge", new
        {
            action = "reindex"
        });
        Assert.True(mcpReindex.GetProperty("tasksIndexed").GetInt32() >= 1);
        Assert.True(mcpReindex.GetProperty("lessonsIndexed").GetInt32() >= 1);

        // HTTP /api/knowledge/search & /api/knowledge/lessons
        await using WebApplication app = BuildTestWebApp(repoManager);
        await app.StartAsync();
        try
        {
            using HttpClient http = new() { BaseAddress = new Uri(app.Urls.First()) };
            HttpResponseMessage searchResp = await http.GetAsync("/api/knowledge/search?q=powershell");
            Assert.Equal(HttpStatusCode.OK, searchResp.StatusCode);
            using JsonDocument sDoc = JsonDocument.Parse(await searchResp.Content.ReadAsStringAsync());
            Assert.True(sDoc.RootElement.GetProperty("totalHits").GetInt32() >= 1);

            HttpResponseMessage lessonsResp = await http.GetAsync("/api/knowledge/lessons?category=ci-stability");
            Assert.Equal(HttpStatusCode.OK, lessonsResp.StatusCode);
            using JsonDocument lDoc = JsonDocument.Parse(await lessonsResp.Content.ReadAsStringAsync());
            Assert.Equal(1, lDoc.RootElement.GetProperty("count").GetInt32());
        }
        finally
        {
            await app.StopAsync();
        }
    }

    // 行为: 全 5 种 Harness (Antigravity / Paseo / RemoteBridge / Claude Code / Codex) GetSessionUsageAsync 与 TaskLedger 聚合端到端正常
    [Fact]
    public async Task TokenLedger_ParsesUsageAcrossAllFiveHarnesses_DeduplicatesUpserts_AndExposesAnalyticsApi()
    {
        // 1) Antigravity
        using JsonDocument agDoc = JsonDocument.Parse("""
            {
              "conversation": {
                "id": "ag-1",
                "model": "gemini-4-neon",
                "usage": { "inputTokens": 1500, "outputTokens": 450, "cachedTokens": 800, "estimatedCostUsd": 0.021, "durationMs": 3100 }
              }
            }
            """);
        AdapterSessionUsage? agUsage = AntigravityHarnessAdapter.TryParseUsageFromConversationJson("ag-1", AdapterConsts.ADAPTER_ANTIGRAVITY, agDoc.RootElement);
        Assert.NotNull(agUsage);
        Assert.Equal(1500, agUsage!.InputTokens);
        Assert.Equal(450, agUsage.OutputTokens);
        Assert.Equal(800, agUsage.CachedTokens);
        Assert.Equal(0.021m, agUsage.EstimatedCostUsd);

        using JsonDocument agEmptyDoc = JsonDocument.Parse("""{ "conversation": { "id": "ag-2" } }""");
        Assert.Null(AntigravityHarnessAdapter.TryParseUsageFromConversationJson("ag-2", AdapterConsts.ADAPTER_ANTIGRAVITY, agEmptyDoc.RootElement));

        // 2) Paseo
        string paseoJson = """
            {
              "agent": {
                "id": "paseo-1",
                "model": "gemini-4-hydrogen",
                "tokenUsage": { "promptTokens": 900, "completionTokens": 200, "cacheReadInputTokens": 300, "totalCostUsd": 0.005, "elapsedMs": 1800 }
              }
            }
            """;
        AdapterSessionUsage? paseoUsage = PaseoHarnessAdapter.TryParseUsageFromInspectJson("paseo-1", paseoJson);
        Assert.NotNull(paseoUsage);
        Assert.Equal(900, paseoUsage!.InputTokens);
        Assert.Equal(200, paseoUsage.OutputTokens);
        Assert.Equal(300, paseoUsage.CachedTokens);
        Assert.Null(PaseoHarnessAdapter.TryParseUsageFromInspectJson("paseo-empty", """{ "agent": { "id": "paseo-empty", "status": "idle" } }"""));

        // 3) RemoteBridge (DeepSeek Harness) 对接 mock HTTP /sessions/{id}/usage
        WebApplicationBuilder bridgeBuilder = WebApplication.CreateBuilder();
        bridgeBuilder.WebHost.UseUrls("http://127.0.0.1:0");
        await using WebApplication mockDsh = bridgeBuilder.Build();
        mockDsh.MapGet("/sessions/dsh-ok/usage", () => Microsoft.AspNetCore.Http.Results.Ok(new
        {
            supported = true,
            model = "deepseek/deepseek-reasoner",
            inputTokens = 2100,
            outputTokens = 512,
            cachedTokens = 1024,
            estimatedCostUsd = 0.0085,
            durationMs = 5200
        }));
        mockDsh.MapGet("/sessions/dsh-unsupported/usage", () => Microsoft.AspNetCore.Http.Results.Ok(new { supported = false, inputTokens = 0 }));
        await mockDsh.StartAsync();

        try
        {
            RemoteBridgeHarnessAdapter remoteAdapter = new(
                new RemoteBridgeRegistration
                {
                    AdapterName = "deepseek-harness",
                    DisplayName = "DSH",
                    BaseUrl = mockDsh.Urls.First(),
                    AuthToken = "tok"
                },
                new SimpleHttpClientFactory(),
                initiallyAvailable: true);

            AdapterSessionUsage? dshUsage = await remoteAdapter.GetSessionUsageAsync("dsh-ok", CancellationToken.None);
            Assert.NotNull(dshUsage);
            Assert.Equal("deepseek/deepseek-reasoner", dshUsage!.Model);
            Assert.Equal(2100, dshUsage.InputTokens);
            Assert.Equal(512, dshUsage.OutputTokens);
            Assert.Null(await remoteAdapter.GetSessionUsageAsync("dsh-unsupported", CancellationToken.None));
            Assert.Null(await remoteAdapter.GetSessionUsageAsync("dsh-404", CancellationToken.None));
        }
        finally
        {
            await mockDsh.StopAsync();
        }

        // 4 & 5) Claude Code + Codex CLI（静态解析 + 真实子进程异步 stdout 采集）
        string claudeNdjson = """
            {"type":"assistant","message":"working"}
            {"type":"result","subtype":"success","duration_ms":2400,"total_cost_usd":0.015,"usage":{"input_tokens":750,"output_tokens":180,"cache_read_input_tokens":400},"model":"claude-sonnet-4"}
            """;
        AdapterSessionUsage? claudeParsed = CliHarnessAdapter.TryParseCliUsageOutput(AdapterConsts.ADAPTER_CLAUDE_CODE, "cl-1", claudeNdjson);
        Assert.NotNull(claudeParsed);
        // Anthropic 互斥字段归一化：总提示输入 = rawInput(750) + cacheRead(400) = 1150，恒满足 0 <= CachedTokens <= InputTokens
        Assert.Equal(1150, claudeParsed!.InputTokens);
        Assert.Equal(180, claudeParsed.OutputTokens);
        Assert.Equal(400, claudeParsed.CachedTokens);
        Assert.Equal(0.015m, claudeParsed.EstimatedCostUsd);

        string codexText = "Task completed.\ntokens used\n4,321\n";
        AdapterSessionUsage? codexParsed = CliHarnessAdapter.TryParseCliUsageOutput(AdapterConsts.ADAPTER_CODEX, "cx-1", codexText);
        Assert.NotNull(codexParsed);
        Assert.Equal(4321, codexParsed!.InputTokens);

        // 真实子进程捕获验证（Windows 使用毫秒级 .cmd 桩，非 Windows 使用 sh）
        string stubExe;
        IReadOnlyList<string> args;
        if (OperatingSystem.IsWindows())
        {
            stubExe = Path.Combine(_tempRoot, "claude-usage-stub.cmd");
            File.WriteAllText(stubExe, "@echo off\r\necho {\"type\":\"result\",\"duration_ms\":950,\"total_cost_usd\":0.003,\"usage\":{\"input_tokens\":333,\"output_tokens\":77},\"model\":\"claude-haiku\"}\r\n");
            args = ["{prompt}"];
        }
        else
        {
            stubExe = "sh";
            args = ["-c", "printf '%s\\n' '{\"type\":\"result\",\"duration_ms\":950,\"total_cost_usd\":0.003,\"usage\":{\"input_tokens\":333,\"output_tokens\":77},\"model\":\"claude-haiku\"}'"];
        }

        CliHarnessAdapter cliLive = new(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Executable = stubExe,
            ArgumentTemplates = args,
            UseGuidSessionId = true
        }, _tempRoot);
        AdapterLaunchResult cliLaunched = await cliLive.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 88, Title = "CLI Usage Probe" },
            SessionTitle = "CLI Usage Probe",
            Prompt = "hi",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);

        AdapterSessionUsage? liveCliUsage = null;
        for (int i = 0; i < 400; i++)
        {
            AdapterSessionStatus st = await cliLive.GetSessionUsageAsync(cliLaunched.SessionId, CancellationToken.None) is { } u
                ? new AdapterSessionStatus { RunState = Enum_SessionRunState.Exited }
                : await cliLive.GetSessionStatusAsync(cliLaunched.SessionId, CancellationToken.None);
            liveCliUsage = await cliLive.GetSessionUsageAsync(cliLaunched.SessionId, CancellationToken.None);
            if (liveCliUsage is not null && st.RunState == Enum_SessionRunState.Exited)
            {
                break;
            }
            await Task.Delay(50);
        }
        Assert.NotNull(liveCliUsage);
        Assert.Equal(333, liveCliUsage!.InputTokens);
        Assert.Equal(77, liveCliUsage.OutputTokens);

        // Codex CLI stderr 用量采集验证（"tokens used" 写入 stderr）
        string codexStubExe;
        IReadOnlyList<string> codexArgs;
        if (OperatingSystem.IsWindows())
        {
            codexStubExe = Path.Combine(_tempRoot, "codex-stderr-stub.cmd");
            File.WriteAllText(codexStubExe, "@echo off\r\n(echo tokens used& echo 2,345) 1>&2\r\n");
            codexArgs = ["{prompt}"];
        }
        else
        {
            codexStubExe = "sh";
            codexArgs = ["-c", "printf 'tokens used\\n2,345\\n' 1>&2"];
        }

        CliHarnessAdapter codexLive = new(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CODEX,
            Executable = codexStubExe,
            ArgumentTemplates = codexArgs,
            UseGuidSessionId = false
        }, _tempRoot);
        AdapterLaunchResult codexLaunched = await codexLive.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 89, Title = "Codex Stderr Usage Probe" },
            SessionTitle = "Codex Stderr Usage Probe",
            Prompt = "hi",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);

        AdapterSessionUsage? liveCodexUsage = null;
        for (int i = 0; i < 400; i++)
        {
            liveCodexUsage = await codexLive.GetSessionUsageAsync(codexLaunched.SessionId, CancellationToken.None);
            AdapterSessionStatus st = await codexLive.GetSessionStatusAsync(codexLaunched.SessionId, CancellationToken.None);
            if (liveCodexUsage is not null && st.RunState == Enum_SessionRunState.Exited)
            {
                break;
            }
            await Task.Delay(50);
        }
        Assert.NotNull(liveCodexUsage);
        Assert.Equal(2345, liveCodexUsage!.InputTokens);

        // 6) SQLite TaskLedger 幂等 Upsert、TaskLedgerService 聚合与 GET /api/analytics/ledger
        string userHome = Path.Combine(_tempRoot, "home-ledger");
        string repoDir = Path.Combine(_tempRoot, "repo-ledger");
        Directory.CreateDirectory(repoDir);
        UserBoardConfigStore userStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubUsageAdapter(AdapterConsts.ADAPTER_PASEO)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        BoardRepositoryManager repoManager = new(userStore, notifier, registry, new ProcessRunner(), logStore, NullLoggerFactory.Instance);
        await repoManager.AddOrCreateRepositoryAsync(repoDir, "LedgerRepo", activate: true, vcsKind: Enum_VcsKind.Directory);
        BoardRepositoryContext ctx = repoManager.GetActiveContext()!;

        TaskItem task1 = ctx.BoardService.CreateTask(new CreateTaskRequest { Title = "Ledger 任务 1" });
        TaskItem task2 = ctx.BoardService.CreateTask(new CreateTaskRequest { Title = "Ledger 任务 2" });

        // 同 (TaskId, SessionId, Phase) 多次采集仅更新取最大值，绝不重复计数
        ctx.TaskLedgerService.RecordEntry(new TaskLedgerEntry
        {
            TaskId = task1.Id,
            SessionId = "s-1",
            AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Model = "claude-sonnet",
            Phase = "execution",
            InputTokens = 500,
            OutputTokens = 100,
            CachedTokens = 50,
            EstimatedCostUsd = 0.01m,
            DurationMs = 1500,
            UsageSource = "claude-code:cli_json"
        });
        ctx.TaskLedgerService.RecordEntry(new TaskLedgerEntry
        {
            TaskId = task1.Id,
            SessionId = "s-1",
            AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Model = "claude-sonnet",
            Phase = "execution",
            InputTokens = 900,
            OutputTokens = 200,
            CachedTokens = 120,
            EstimatedCostUsd = 0.02m,
            DurationMs = 2500,
            UsageSource = "claude-code:cli_json"
        });
        ctx.TaskLedgerService.RecordEntry(new TaskLedgerEntry
        {
            TaskId = task2.Id,
            SessionId = "s-2",
            AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY,
            Model = "flash",
            Phase = "independent_diff_review",
            InputTokens = 300,
            OutputTokens = 50,
            EstimatedCostUsd = 0m,
            DurationMs = 800,
            UsageSource = "antigravity:get_conversation"
        });

        Assert.Single(ctx.TaskLedgerService.GetTaskLedger(task1.Id));
        await using WebApplication app = BuildTestWebApp(repoManager);
        await app.StartAsync();
        try
        {
            using HttpClient http = new() { BaseAddress = new Uri(app.Urls.First()) };
            HttpResponseMessage resp = await http.GetAsync("/api/analytics/ledger");
            Assert.Equal(HttpStatusCode.OK, resp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
            JsonElement root = doc.RootElement;
            Assert.Equal(2, root.GetProperty("totalEntries").GetInt32());
            Assert.Equal(2, root.GetProperty("distinctTaskCount").GetInt32());
            Assert.Equal(1200, root.GetProperty("totalInputTokens").GetInt64());
            Assert.Equal(250, root.GetProperty("totalOutputTokens").GetInt64());
            Assert.Equal(120, root.GetProperty("totalCachedTokens").GetInt64());
            Assert.Equal(1450, root.GetProperty("totalTokens").GetInt64());
            Assert.Equal(2, root.GetProperty("byModel").GetArrayLength());
            Assert.Equal(2, root.GetProperty("byPhase").GetArrayLength());
            Assert.Equal(task1.Id, root.GetProperty("topTasks")[0].GetProperty("taskId").GetInt64());
        }
        finally
        {
            await app.StopAsync();
        }

        // 验证带 +08:00 偏移的 RecordedAtUtc 会标准化为 UTC 后落盘并精确命中 UTC 范围查询
        DateTimeOffset nonUtcTime = new(2026, 6, 1, 12, 0, 0, TimeSpan.FromHours(8)); // = 04:00Z
        ctx.TaskLedgerService.RecordEntry(new TaskLedgerEntry
        {
            TaskId = task2.Id,
            SessionId = "s-tz",
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            Model = "flash",
            Phase = "tz_check",
            InputTokens = 10,
            OutputTokens = 5,
            DurationMs = 100,
            UsageSource = "duration_only",
            RecordedAtUtc = nonUtcTime
        });
        TaskLedgerSummaryReport utcFilteredReport = ctx.TaskLedgerService.BuildAnalyticsReport(
            fromUtc: new DateTimeOffset(2026, 6, 1, 3, 55, 0, TimeSpan.Zero),
            toUtc: new DateTimeOffset(2026, 6, 1, 4, 5, 0, TimeSpan.Zero));
        Assert.Equal(1, utcFilteredReport.TotalEntries);
        Assert.Equal(15, utcFilteredReport.TotalTokens);
    }

    // 行为: builtin:parent-wrapup-audit-codefix 无问题时零 Worktree Complete 闭单；发现问题时懒开通隔离 Worktree、测试回归、复审共识同时桥接 Review+ParentAudit 并自动合入，且原 parent-wrapup-audit 保持 SessionLocal 兼容
    [Fact]
    public async Task ParentWrapupAuditCodefix_SupportsZeroWorktreePass_LazyIsolatedFixAndMerge_AndPreservesLegacySessionLocal()
    {
        WorkflowLibraryStore lib = new(Path.Combine(_tempRoot, "global-wf-check"));

        // 1) 原 builtin:parent-wrapup-audit 继续严格兼容 SessionLocal
        WorkflowCompileResult legacyCompile = lib.LoadAndCompile("builtin:parent-wrapup-audit");
        Assert.True(legacyCompile.Succeeded);
        IReadOnlyList<WorkflowDiagnostic> legacyDiags = WorkflowGuardEvaluator.ValidateCarrierCompatibility(legacyCompile.Graph!, WorkflowCarrierKind.SessionLocal);
        Assert.DoesNotContain(legacyDiags, d => !d.IsWarning);

        // 2) 新 builtin:parent-wrapup-audit-codefix 编译通过且包含懒隔离 fix_in_isolated_worktree 与 verify(test_queue)
        WorkflowCompileResult codefixCompile = lib.LoadAndCompile("builtin:parent-wrapup-audit-codefix");
        Assert.True(codefixCompile.Succeeded, string.Join(" | ", codefixCompile.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph graph = codefixCompile.Graph!;
        Assert.Equal(WorkflowWorkspaceMode.ReadOnly, graph.GetStepRequired("summarize_subtasks").Workspace);
        Assert.Equal(WorkflowWorkspaceMode.Isolated, graph.GetStepRequired("fix_in_isolated_worktree").Workspace);
        Assert.Equal(WorkflowVerifyMode.TestQueue, graph.GetStepRequired("verify_fix").VerifyMode);
        Assert.Equal(WorkflowDeliverMode.Auto, graph.GetStepRequired("deliver").DeliverMode);

        // 3) 干净路径（无需修补）：零 Worktree 情况下 audit_review=PASS -> deliver(auto) 直接走 Complete 闭单
        using CodefixWorkflowTestHarness cleanH = new(Path.Combine(_tempRoot, "clean-wrapup"));
        TaskItem pClean = cleanH.CreateParentWithDoneChild("干净父单", "builtin:parent-wrapup-audit-codefix");
        Assert.DoesNotContain(
            cleanH.DeliveryGateService.ValidateWorkflowGovernanceCompatibility(cleanH.BoardService.GetTaskDetail(pClean.Id)!, graph),
            d => !d.IsWarning);

        TaskItem c1 = cleanH.BoardService.TryClaimNextQueuedTask(cleanH.Coordinator.CanDispatchTask)!;
        await cleanH.Coordinator.DispatchClaimedTaskAsync(c1, CancellationToken.None);
        string run1Id = cleanH.BoardService.GetTaskDetail(pClean.Id)!.Task.WorkflowRunId!;
        string dir1 = cleanH.StorageService.GetTaskStorageDir(pClean.Id, createIfMissing: true);
        File.WriteAllText(Path.Combine(dir1, "wrapup-summary.md"), "# 汇总无问题");

        WorkflowTaskOperationResult r1 = await cleanH.AdvanceCurrentAsync(run1Id, summary: "汇总完成");
        Assert.Equal("audit_review", r1.Run!.CurrentStepId);
        Assert.Equal(0, cleanH.VcsProvider.IsolateCount); // 零 Worktree

        Directory.CreateDirectory(Path.Combine(dir1, "reviews"));
        File.WriteAllText(Path.Combine(dir1, "reviews", "parent-audit-r1.md"), "Verdict: PASS\n全部正常。");
        WorkflowTaskOperationResult r2 = await cleanH.AdvanceCurrentAsync(run1Id, verdict: "PASS", summary: "通过");
        Assert.Equal("record_audit_consensus", r2.Run!.CurrentStepId);

        WorkflowTaskOperationResult r3 = await cleanH.AdvanceCurrentAsync(
            run1Id,
            verdict: "PASS",
            artifactPath: "reviews/parent-audit-r1.md",
            summary: "共识 pass",
            fields: new Dictionary<string, string> { ["auditorId"] = "auditor-clean-r1" });
        Assert.Equal("write_walkthrough", r3.Run!.CurrentStepId);

        WorkflowTaskOperationResult r4 = await cleanH.AdvanceCurrentAsync(run1Id, summary: "收尾完结");
        Assert.Equal(WorkflowRunStatus.Completed, r4.Run!.Status);
        TaskItem finalClean = cleanH.BoardService.GetTaskDetail(pClean.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, finalClean.Status);
        Assert.Equal(0, cleanH.VcsProvider.IsolateCount); // 全程未分配 Worktree
        Assert.Contains(cleanH.TaskLedgerService.GetTaskLedger(pClean.Id), e => e.Phase == "workflow:deliver_complete");
        Assert.Contains(cleanH.KnowledgeService.Search("干净父单").Hits, h => h.TaskId == pClean.Id);

        // 4) 修补路径：audit_review=NEEDS_CHANGES -> 懒开通隔离 Worktree -> verify_fix(test_queue) -> audit_review=PASS -> record_audit_consensus 同时桥接 ParentAudit 与 Review -> deliver(auto) 进入 MergeQueued！
        using CodefixWorkflowTestHarness fixH = new(Path.Combine(_tempRoot, "fix-wrapup"));
        TaskItem pFix = fixH.CreateParentWithDoneChild("需修补父单", "builtin:parent-wrapup-audit-codefix");
        TaskItem c2 = fixH.BoardService.TryClaimNextQueuedTask(fixH.Coordinator.CanDispatchTask)!;
        await fixH.Coordinator.DispatchClaimedTaskAsync(c2, CancellationToken.None);
        string run2Id = fixH.BoardService.GetTaskDetail(pFix.Id)!.Task.WorkflowRunId!;
        string dir2 = fixH.StorageService.GetTaskStorageDir(pFix.Id, createIfMissing: true);
        File.WriteAllText(Path.Combine(dir2, "wrapup-summary.md"), "# 初版汇总");

        WorkflowTaskOperationResult f1 = await fixH.AdvanceCurrentAsync(run2Id, summary: "汇总");
        Directory.CreateDirectory(Path.Combine(dir2, "reviews"));
        File.WriteAllText(Path.Combine(dir2, "reviews", "parent-audit-r1.md"), "Verdict: NEEDS_CHANGES\n- 存在未清理边界问题");

        // NEEDS_CHANGES -> verdict_gate fail -> 懒开通隔离 Worktree！
        WorkflowTaskOperationResult f2 = await fixH.AdvanceCurrentAsync(run2Id, verdict: "NEEDS_CHANGES", summary: "需修补");
        Assert.Equal("fix_in_isolated_worktree", f2.Run!.CurrentStepId);
        Assert.Equal(1, fixH.VcsProvider.IsolateCount);
        TaskItem isolatedTask = fixH.BoardService.GetTaskDetail(pFix.Id)!.Task;
        Assert.False(string.IsNullOrWhiteSpace(isolatedTask.WorktreePath));
        Assert.False(string.IsNullOrWhiteSpace(isolatedTask.BranchName));

        // 推进 fix_in_isolated_worktree -> 自动触发 verify_fix(test_queue) -> 通过后进入第 2 轮 audit_review
        WorkflowTaskOperationResult f3 = await fixH.AdvanceCurrentAsync(run2Id, summary: "已完成隔离修补");
        Assert.Equal("verify_fix", f3.Run!.CurrentStepId);

        // 等待托管测试队列跑完并推进到 audit_review
        DateTimeOffset deadline = DateTimeOffset.UtcNow.AddSeconds(15);
        WorkflowRunRecord? afterTest = fixH.WorkflowRepo.GetRun(run2Id);
        while (DateTimeOffset.UtcNow < deadline && afterTest?.CurrentStepId == "verify_fix")
        {
            await Task.Delay(40);
            afterTest = fixH.WorkflowRepo.GetRun(run2Id);
        }
        Assert.Equal("audit_review", afterTest!.CurrentStepId);

        // 第 2 轮独立审计 PASS
        File.WriteAllText(Path.Combine(dir2, "reviews", "parent-audit-r2.md"), "Verdict: PASS\n修补已通过回归验证。");
        WorkflowTaskOperationResult f4 = await fixH.AdvanceCurrentAsync(run2Id, verdict: "PASS", summary: "复审通过");
        Assert.Equal("record_audit_consensus", f4.Run!.CurrentStepId);

        WorkflowTaskOperationResult f5 = await fixH.AdvanceCurrentAsync(
            run2Id,
            verdict: "PASS",
            artifactPath: "reviews/parent-audit-r2.md",
            summary: "共识 pass",
            fields: new Dictionary<string, string> { ["auditorId"] = "auditor-fix-r2" });
        Assert.Equal("write_walkthrough", f5.Run!.CurrentStepId);

        // 验证同时写入了 TaskParentAuditRounds 与带候选指纹的 TaskReviews
        TaskGovernanceDetail govDetail = fixH.GovernanceService.GetGovernanceDetail(pFix.Id);
        Assert.Equal(Enum_ReviewVerdict.Passed, govDetail.LatestParentAudit!.Verdict);
        Assert.NotNull(govDetail.LatestReview);
        Assert.Equal(Enum_ReviewVerdict.Passed, govDetail.LatestReview!.Verdict);

        // 推进 write_walkthrough -> deliver(mode: auto) 因存在活跃 Worktree 自动进入 MergeQueued！
        WorkflowTaskOperationResult f6 = await fixH.AdvanceCurrentAsync(run2Id, summary: "Walkthrough 完成");
        TaskItem submittedTask = fixH.BoardService.GetTaskDetail(pFix.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.MergeQueued, submittedTask.Status);
        Assert.Equal(WorkflowRunStatus.WaitingMerge, f6.Run!.Status);
    }

    private BoardProjectConfig CreateBaseConfig(string name)
    {
        string repoRoot = Path.Combine(_tempRoot, name);
        Directory.CreateDirectory(repoRoot);
        return new BoardProjectConfig
        {
            RepositoryName = name,
            RepositoryRoot = repoRoot,
            DataDirectory = Path.Combine(repoRoot, "data")
        };
    }

    private WebApplication BuildTestWebApp(BoardRepositoryManager manager)
    {
        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(manager.AdapterRegistry);
        builder.Services.AddSingleton(manager.Notifier);
        builder.Services.AddSingleton(_ => new AntigravityConnectionStore(
            Path.Combine(_tempRoot, $"ag-conn-{Guid.NewGuid():N}.json")));
        WebApplication app = builder.Build();
        app.MapBoardApi();
        return app;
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
        Assert.False(result.GetProperty("isError").GetBoolean(), $"工具 {toolName} 预期成功但失败：{result.GetRawText()}");
        return result.GetProperty("structuredContent").Clone();
    }

    private sealed class SimpleHttpClientFactory : IHttpClientFactory
    {
        public HttpClient CreateClient(string name) => new();
    }

    private sealed class StubUsageAdapter(string name) : IHarnessAdapter
    {
        private int _seq;
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            string sid = $"{name}-s-{Interlocked.Increment(ref _seq)}";
            return Task.FromResult(new AdapterLaunchResult { SessionId = sid, SessionTitle = request.SessionTitle });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? currentTitle, string mergedCommitHash, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class Phase3CleanMergeHarness : IDisposable
    {
        public string TempDir { get; }
        public TaskBoardService BoardService { get; }
        public TaskMessageService MessageService { get; }
        public TaskExecutionCoordinator Coordinator { get; }

        public Phase3CleanMergeHarness(string rootDir)
        {
            TempDir = rootDir;
            Directory.CreateDirectory(rootDir);
            string dbPath = Path.Combine(rootDir, "board.db");
            BoardProjectConfig config = new()
            {
                RepositoryName = "CleanMerge",
                RepositoryRoot = rootDir,
                DataDirectory = rootDir,
                BaseBranch = "main",
                RequireParentAuditRound = false,
                ReviewPolicy = Enum_ReviewPolicy.None
            };
            BoardChangeNotifier notifier = new();
            SqliteTaskRepository repo = new(dbPath);
            repo.Initialize();
            SqliteTaskMessageRepository msgRepo = new(dbPath);
            MessageService = new TaskMessageService(repo, msgRepo, notifier);
            BoardService = new TaskBoardService(repo, config, notifier, messageService: MessageService);
            HarnessAdapterRegistry registry = new([new StubUsageAdapter("stub")]);
            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                gitManager: null,
                registry,
                new SessionWakeHub(notifier),
                NullLogger<TaskExecutionCoordinator>.Instance,
                mergeWaitHub: new MergeWaitHub(BoardService, notifier),
                messageService: MessageService,
                vcsProvider: new NoWorktreeCleanVcsProvider());
        }

        public void Dispose() => Coordinator.Dispose();
    }

    private sealed class NoWorktreeCleanVcsProvider : IVcsWorkspaceProvider
    {
        private int _isolateCount;
        public int IsolateCount => Volatile.Read(ref _isolateCount);
        private readonly ConcurrentDictionary<long, string> _workspaces = new();

        public VcsCapabilities Capabilities { get; } = new()
        {
            VcsKind = Enum_VcsKind.Git,
            SupportsBranch = true,
            SupportsLocalCommit = true,
            SupportsMerge = true,
            UsesInPlaceWorkspace = false
        };

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("main-sha");

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            Interlocked.Increment(ref _isolateCount);
            string path = Path.Combine(Path.GetTempPath(), $"ab-p3-wt-{task.Id}-{Guid.NewGuid():N}");
            Directory.CreateDirectory(path);
            _workspaces[task.Id] = path;
            return Task.FromResult(new VcsWorkspaceLease
            {
                WorkspacePath = path,
                BranchName = $"task/t-{task.Id}",
                BaselineId = "main-sha",
                IsInPlace = false
            });
        }

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
        {
            _workspaces.TryRemove(task.Id, out string? path);
            if (!string.IsNullOrWhiteSpace(path) && Directory.Exists(path))
            {
                try { Directory.Delete(path, recursive: true); } catch { /* ignore */ }
            }
            return Task.CompletedTask;
        }

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(["Src/Fix.cs"], StringComparer.OrdinalIgnoreCase));

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "merged-sha-p3" });

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(_workspaces.ContainsKey(task.Id));

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot
            {
                BaselineId = "main-sha",
                Fingerprint = $"fp-parent-{task.Id}",
                CommitOrRevision = $"commit-parent-{task.Id}",
                IsClean = true,
                ChangedPaths = ["Src/Fix.cs"],
                Files = new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase)
                {
                    ["Src/Fix.cs"] = new VcsFileEntry { RelativePath = "Src/Fix.cs", ChangeKind = VcsFileChangeKind.Modified }
                }
            });
    }

    private sealed class PassTestProcessRunner : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult
            {
                ExitCode = 0,
                StandardOutput = "已通过! - 失败: 0，通过: 1，已跳过: 0，总计: 1"
            });

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult
            {
                ExitCode = 0,
                StandardOutput = "已通过! - 失败: 0，通过: 1，已跳过: 0，总计: 1"
            });
    }

    private sealed class CodefixWorkflowTestHarness : IDisposable
    {
        public BoardProjectConfig Config { get; }
        public TaskBoardService BoardService { get; }
        public TaskStorageService StorageService { get; }
        public TaskGovernanceService GovernanceService { get; }
        public TaskDeliveryGateService DeliveryGateService { get; }
        public TaskLedgerService TaskLedgerService { get; }
        public RepoKnowledgeService KnowledgeService { get; }
        public SqliteWorkflowRunRepository WorkflowRepo { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }
        public TaskExecutionCoordinator Coordinator { get; }
        public NoWorktreeCleanVcsProvider VcsProvider { get; }

        public CodefixWorkflowTestHarness(string rootDir)
        {
            Directory.CreateDirectory(rootDir);
            string repoRoot = Path.Combine(rootDir, "repo");
            Directory.CreateDirectory(repoRoot);
            Config = new BoardProjectConfig
            {
                RepositoryName = "CodefixWf",
                RepositoryRoot = repoRoot,
                DataDirectory = Path.Combine(rootDir, "data"),
                ReviewPolicy = Enum_ReviewPolicy.Agent,
                RequireTestBeforeSubmit = true,
                RequireParentAuditRound = true,
                VerifyCommands = ["echo test-ok"]
            };

            string dbPath = Config.ResolveDatabasePath();
            BoardChangeNotifier notifier = new();
            SqliteTaskRepository taskRepo = new(dbPath);
            taskRepo.Initialize();
            WorkflowRepo = new SqliteWorkflowRunRepository(taskRepo);
            WorkflowRepo.Initialize();
            StorageService = new TaskStorageService(taskRepo, Config, notifier);
            SqliteTaskGovernanceRepository govRepo = new(taskRepo);
            GovernanceService = new TaskGovernanceService(taskRepo, govRepo, Config, StorageService, notifier);
            TaskLedgerService = new TaskLedgerService(new SqliteTaskLedgerRepository(taskRepo), taskRepo, notifier);
            KnowledgeService = new RepoKnowledgeService(taskRepo, taskRepo, govRepo, StorageService, notifier);
            BoardRuntimeController runtime = new(Config, notifier);
            VcsProvider = new NoWorktreeCleanVcsProvider();
            runtime.SetWorkspaceIsolationState(Enum_WorkspaceIsolationMode.Isolated, false, null);

            BoardService = new TaskBoardService(
                taskRepo,
                Config,
                notifier,
                runtimeController: runtime,
                storageService: StorageService,
                governanceService: GovernanceService);
            BoardService.AttachKnowledgeService(KnowledgeService);

            HarnessAdapterRegistry registry = new([new StubUsageAdapter(AdapterConsts.ADAPTER_PASEO)]);
            IProcessRunner runner = new PassTestProcessRunner();
            TestExecutionQueueService testQueue = new(
                BoardService,
                runner,
                notifier,
                NullLogger<TestExecutionQueueService>.Instance,
                vcsProvider: VcsProvider);

            DeliveryGateService = new TaskDeliveryGateService(BoardService, VcsProvider, GovernanceService, testQueue, StorageService);
            WorkflowCoordinator = new WorkflowCoordinator(
                BoardService,
                WorkflowRepo,
                VcsProvider,
                registry,
                new AdapterPromptProfileResolver(registry, BoardService),
                DeliveryGateService,
                new WorkflowWaitHub(notifier),
                runner,
                Path.Combine(rootDir, "global-wf"),
                NullLogger<WorkflowCoordinator>.Instance,
                testQueueService: testQueue,
                governanceService: GovernanceService,
                storageService: StorageService,
                taskLedgerService: TaskLedgerService,
                knowledgeService: KnowledgeService);

            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                gitManager: null,
                registry,
                new SessionWakeHub(notifier),
                NullLogger<TaskExecutionCoordinator>.Instance,
                vcsProvider: VcsProvider,
                governanceService: GovernanceService,
                processRunner: runner,
                deliveryGateService: DeliveryGateService);
            Coordinator.AttachWorkflowCoordinator(WorkflowCoordinator);
            WorkflowCoordinator.AttachTaskCoordinator(Coordinator);
        }

        public TaskItem CreateParentWithDoneChild(string title, string workflowId)
        {
            TaskItem parent = BoardService.CreateTask(new CreateTaskRequest
            {
                Title = title,
                WorkflowId = workflowId,
                AdapterName = AdapterConsts.ADAPTER_PASEO,
                Model = "pro",
                PublishImmediately = false
            });
            TaskItem child = BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "已完成子单",
                ParentTaskId = parent.Id,
                PublishImmediately = true
            });
            TaskItem? claimedChild = BoardService.TryClaimNextQueuedTask();
            Assert.NotNull(claimedChild);
            Assert.Equal(child.Id, claimedChild!.Id);
            BoardService.MarkCompletedManually(child.Id, "child-sha-1", "子单已完成");
            return BoardService.PublishTask(parent.Id);
        }

        public Task<WorkflowTaskOperationResult> AdvanceCurrentAsync(
            string runId,
            string? verdict = null,
            string? artifactPath = null,
            string? summary = null,
            Dictionary<string, string>? fields = null)
        {
            WorkflowRunRecord run = WorkflowRepo.GetRun(runId)!;
            return WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = run.CurrentStepToken!,
                Verdict = verdict,
                ArtifactPath = artifactPath,
                Summary = summary ?? "ok",
                Fields = fields
            }, CancellationToken.None);
        }

        public void Dispose()
        {
            Coordinator.Dispose();
            WorkflowCoordinator.Dispose();
        }
    }
}
