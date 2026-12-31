using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Protocol;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Services;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Hosting.Server;
using AgentBoard.Tests.TestHelpers;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Tests;

public sealed class BoardSseAndFollowAgentTests : IDisposable
{
    private readonly string _tempDir;
    private readonly string _dbPath;

    public BoardSseAndFollowAgentTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardSseFollowTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
        _dbPath = Path.Combine(_tempDir, "board.db");
    }

    public void Dispose()
    {
        TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempDir);
        try
        {
            if (Directory.Exists(_tempDir))
            {
                Directory.Delete(_tempDir, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理延迟。
        }
    }

    // 行为: AgentBoard/BoardChangeNotifier分配单调递增seq维护有界环形缓存并准确识别游标缺口与分仓隔离
    [Fact]
    public void BoardChangeNotifier_MonotonicSeqAndRingBuffer_ReplaysMissedAndDetectsGaps()
    {
        BoardChangeNotifier notifier = new(activityBufferCapacity: 4);

        List<BoardActivityEvent> published = [];
        for (int i = 1; i <= 6; i++)
        {
            string repoId = i % 2 == 0 ? "repo-b" : "repo-a";
            BoardActivityEvent evt = notifier.PublishActivity(new BoardActivityEvent
            {
                RepoId = repoId,
                TaskId = i,
                Revision = i,
                ActorKind = BoardActivityActorKinds.AGENT,
                EventKind = "plan_submitted",
                TargetType = BoardActivityTargetTypes.PLAN,
                TargetId = $"plan-v{i}.md",
                Summary = $"工单 #{i} 提交方案"
            });
            published.Add(evt);
        }

        // Seq 严格单调递增 1..6
        Assert.Equal([1L, 2L, 3L, 4L, 5L, 6L], published.Select(e => e.Seq).ToArray());
        Assert.Equal(6L, notifier.CurrentSeq);

        // 全局环形缓存容量为 4，保留 seq 3,4,5,6，lastEvictedSeq=2
        // since=2 紧接缓存头 3，不丢事件，应补发 3,4,5,6
        BoardActivityReplayResult replayFrom2 = notifier.GetActivitiesSince(2);
        Assert.False(replayFrom2.ResyncRequired);
        Assert.Equal([3L, 4L, 5L, 6L], replayFrom2.Events.Select(e => e.Seq).ToArray());
        Assert.Equal(3L, replayFrom2.OldestBufferedSeq);
        Assert.Equal(6L, replayFrom2.LatestSeq);

        // since=4 应仅补发 5,6
        BoardActivityReplayResult replayFrom4 = notifier.GetActivitiesSince(4);
        Assert.False(replayFrom4.ResyncRequired);
        Assert.Equal([5L, 6L], replayFrom4.Events.Select(e => e.Seq).ToArray());

        // since=1 落后于已被淘汰的 seq=2，应要求 resync_required
        BoardActivityReplayResult replayGap = notifier.GetActivitiesSince(1);
        Assert.True(replayGap.ResyncRequired);
        Assert.Empty(replayGap.Events);

        // since=99 超过服务端当前 latestSeq（如重启后游标失配），应要求 resync_required
        BoardActivityReplayResult replayFuture = notifier.GetActivitiesSince(99);
        Assert.True(replayFuture.ResyncRequired);

        // 分仓缓存各自独立容量 4：repo-a 仅 3 条 (1,3,5) 未发生淘汰，since=0 不会触发 resync
        BoardActivityReplayResult repoAReplay = notifier.GetActivitiesSince(0, "repo-a");
        Assert.False(repoAReplay.ResyncRequired);
        Assert.Equal([1L, 3L, 5L], repoAReplay.Events.Select(e => e.Seq).ToArray());
    }

    // 行为: AgentBoard/SSE活动事件隐私清洗器剥离本机绝对路径、API密钥并截断超长正文
    [Fact]
    public void BoardActivitySanitizer_RedactsAbsolutePathsSecretsAndLargeContent()
    {
        string hugeBody = new('A', 2048);
        BoardActivityEvent raw = new()
        {
            RepoId = "repo-sec",
            TaskId = 63,
            Revision = 5,
            ActorKind = "AGENT",
            EventKind = "file_written",
            TargetType = "file",
            TargetId = @"D:\Workspace\SecretProject\Configs\plan.md",
            Summary = @"写入 C:\Users\Alice\Private\app.cs 与 /Users/alice/.ssh/id_rsa 与 \\fileserver\share\dump.txt，" +
                      "使用 api_key=superSecretValue123 Bearer eyJhbGciOiJIUzI1NiJ9.payload sk-1234567890abcdef1234 ghp_abcdef1234567890 " +
                      hugeBody
        };

        BoardActivityEvent sanitized = BoardActivitySanitizer.Sanitize(raw);

        Assert.Equal(BoardActivityActorKinds.AGENT, sanitized.ActorKind);
        Assert.Equal(BoardActivityTargetTypes.FILE, sanitized.TargetType);
        // TargetId 的绝对路径降级为安全文件名，绝不含盘符或目录前缀
        Assert.Equal("plan.md", sanitized.TargetId);
        Assert.DoesNotContain(@"D:\", sanitized.TargetId, StringComparison.OrdinalIgnoreCase);

        // Summary 必须剥离本机路径与各类凭据并限制体积
        Assert.True(sanitized.Summary.Length <= BoardActivitySanitizer.MAX_SUMMARY_LENGTH);
        Assert.DoesNotContain(@"C:\Users\Alice", sanitized.Summary, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("/Users/alice", sanitized.Summary, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain(@"\\fileserver\share", sanitized.Summary, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("superSecretValue123", sanitized.Summary, StringComparison.Ordinal);
        Assert.DoesNotContain("eyJhbGciOiJIUzI1NiJ9", sanitized.Summary, StringComparison.Ordinal);
        Assert.DoesNotContain("sk-1234567890abcdef1234", sanitized.Summary, StringComparison.Ordinal);
        Assert.DoesNotContain("ghp_abcdef1234567890", sanitized.Summary, StringComparison.Ordinal);
    }

    // 行为: AgentBoard/SSE端点支持Last-Event-ID与since断点续传、resync_required回退并兼容board_changed
    [Fact]
    public async Task SseEventsEndpoint_SupportsLastEventIdSinceCursorResyncAndLegacyBoardChanged()
    {
        BoardChangeNotifier notifier = new(activityBufferCapacity: 3);
        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.Logging.ClearProviders();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Services.AddSingleton(notifier);

        await using WebApplication app = builder.Build();
        app.MapBoardEventsApi();
        await app.StartAsync();

        IServerAddressesFeature addresses = app.Services.GetRequiredService<IServer>().Features.Get<IServerAddressesFeature>()!;
        string baseUrl = addresses.Addresses.First();

        // 先发布 2 条事件 (seq=1, seq=2)
        notifier.PublishActivity(new BoardActivityEvent
        {
            RepoId = "repo-1",
            TaskId = 10,
            Revision = 2,
            ActorKind = BoardActivityActorKinds.AGENT,
            EventKind = "plan_submitted",
            TargetType = BoardActivityTargetTypes.PLAN,
            TargetId = "plan.md",
            Summary = "工单 #10 已提交方案"
        });
        notifier.PublishActivity(new BoardActivityEvent
        {
            RepoId = "repo-1",
            TaskId = 11,
            Revision = 3,
            ActorKind = BoardActivityActorKinds.CLI,
            EventKind = "test_completed",
            TargetType = BoardActivityTargetTypes.TEST,
            TargetId = "task-11",
            Summary = "工单 #11 测试通过"
        });

        using HttpClient client = new() { BaseAddress = new Uri(baseUrl), Timeout = TimeSpan.FromSeconds(15) };

        // 1. 使用 Last-Event-ID: 1 连接，应补发 seq=2 并实时收到 seq=3 的 board_activity + board_changed
        using (CancellationTokenSource cts = new(TimeSpan.FromSeconds(10)))
        {
            using HttpRequestMessage req = new(HttpMethod.Get, "/api/events");
            req.Headers.Add("Last-Event-ID", "1");
            using HttpResponseMessage resp = await client.SendAsync(req, HttpCompletionOption.ResponseHeadersRead, cts.Token);
            resp.EnsureSuccessStatusCode();
            Assert.Equal(ProtocolConsts.COLLAB_PROTOCOL_VERSION, resp.Headers.GetValues(ProtocolConsts.HEADER_PROTOCOL).Single());

            await using Stream stream = await resp.Content.ReadAsStreamAsync(cts.Token);
            using StreamReader reader = new(stream, Encoding.UTF8);

            SseFrame connected = await ReadSseFrameAsync(reader, cts.Token);
            Assert.Equal("connected", connected.Event);

            SseFrame replayed = await ReadSseFrameAsync(reader, cts.Token);
            Assert.Equal("board_activity", replayed.Event);
            Assert.Equal("2", replayed.Id);
            Assert.Contains("\"taskId\":11", replayed.Data);

            // 触发实时事件 seq=3
            notifier.PublishActivity(new BoardActivityEvent
            {
                RepoId = "repo-1",
                TaskId = 12,
                Revision = 4,
                ActorKind = BoardActivityActorKinds.WORKFLOW,
                EventKind = "workflow_approval_waiting",
                TargetType = BoardActivityTargetTypes.WORKFLOW_STEP,
                TargetId = "step-approve",
                Summary = "工单 #12 等待人工审批"
            }, legacyReason: "task_workflow_approval_waiting:12");

            SseFrame liveActivity = await ReadSseFrameAsync(reader, cts.Token);
            Assert.Equal("board_activity", liveActivity.Event);
            Assert.Equal("3", liveActivity.Id);
            Assert.Contains("\"taskId\":12", liveActivity.Data);
            Assert.Contains("\"actorKind\":\"workflow\"", liveActivity.Data);

            SseFrame liveLegacy = await ReadSseFrameAsync(reader, cts.Token);
            Assert.Equal("board_changed", liveLegacy.Event);
            Assert.Contains("task_workflow_approval_waiting:12", liveLegacy.Data);
        }

        // 2. 再发布 3 条事件 (seq=4,5,6)，使容量为 3 的环形缓冲淘汰 1,2,3
        for (int i = 4; i <= 6; i++)
        {
            notifier.PublishActivity(new BoardActivityEvent
            {
                RepoId = "repo-1",
                TaskId = 20 + i,
                Revision = i,
                ActorKind = BoardActivityActorKinds.AGENT,
                EventKind = "task_submitted",
                TargetType = BoardActivityTargetTypes.TASK,
                Summary = $"工单 #{20 + i} 已提交"
            });
        }

        // 使用 ?since=1 连接应立即收到 resync_required
        using (CancellationTokenSource cts = new(TimeSpan.FromSeconds(10)))
        {
            using HttpRequestMessage req = new(HttpMethod.Get, "/api/events?since=1");
            using HttpResponseMessage resp = await client.SendAsync(req, HttpCompletionOption.ResponseHeadersRead, cts.Token);
            resp.EnsureSuccessStatusCode();

            await using Stream stream = await resp.Content.ReadAsStreamAsync(cts.Token);
            using StreamReader reader = new(stream, Encoding.UTF8);

            SseFrame connected = await ReadSseFrameAsync(reader, cts.Token);
            Assert.Equal("connected", connected.Event);

            SseFrame resync = await ReadSseFrameAsync(reader, cts.Token);
            Assert.Equal("resync_required", resync.Event);
            Assert.Contains("\"sinceSeq\":1", resync.Data);
            Assert.Contains("\"latestSeq\":6", resync.Data);
        }

        // 3. 验证 /api/events/recent 轮询端点（供 Paseo 等客户端使用）
        string recentJson = await client.GetStringAsync("/api/events/recent?since=4&repoId=repo-1");
        using JsonDocument recentDoc = JsonDocument.Parse(recentJson);
        Assert.False(recentDoc.RootElement.GetProperty("resyncRequired").GetBoolean());
        Assert.Equal(6L, recentDoc.RootElement.GetProperty("latestSeq").GetInt64());
        Assert.Equal(2, recentDoc.RootElement.GetProperty("events").GetArrayLength());

        await app.StopAsync();
    }

    // 行为: AgentBoard/TaskBoardService关键状态推进自动发布结构化活动事件并在快照中暴露游标与最近活动
    [Fact]
    public void TaskBoardService_KeyTransitions_EmitStructuredActivitiesAndExposeInSnapshot()
    {
        BoardChangeNotifier notifier = new();
        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-resonance",
            RepositoryName = "ResonanceRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir
        };

        SqliteTaskRepository taskRepo = new(_dbPath);
        taskRepo.Initialize();
        SqliteTagRepository tagRepo = new(_dbPath);
        SqliteTaskTimelineRepository timelineRepo = new(_dbPath);
        TagService tagService = new(tagRepo, notifier);
        TaskBoardService boardService = new(taskRepo, config, notifier, tagService, timelineRepo);

        TaskItem task = boardService.CreateTask(new CreateTaskRequest
        {
            Title = "测试结构化活动流",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        TaskItem claimed = boardService.TryClaimNextQueuedTask(_ => true)!;
        boardService.MarkPlanSubmitted(claimed.Id, "方案摘要", null);
        boardService.MarkImplementationStarted(claimed.Id, "task/t-1", _tempDir);
        boardService.MarkSubmittedForMerge(claimed.Id, "提交交付");

        IReadOnlyList<BoardActivityEvent> events = notifier.GetRecentActivities("repo-resonance", 20);
        Assert.Contains(events, e => e.TaskId == task.Id && e.EventKind == "task_created");
        Assert.Contains(events, e => e.TaskId == task.Id && e.EventKind == "plan_submitted" && e.ActorKind == BoardActivityActorKinds.AGENT && e.TargetType == BoardActivityTargetTypes.PLAN);
        Assert.Contains(events, e => e.TaskId == task.Id && e.EventKind == "plan_approved" && e.ActorKind == BoardActivityActorKinds.HUMAN && e.TargetType == BoardActivityTargetTypes.PLAN);
        Assert.Contains(events, e => e.TaskId == task.Id && e.EventKind == "task_submitted" && e.ActorKind == BoardActivityActorKinds.AGENT);
        Assert.All(events, e =>
        {
            Assert.Equal("repo-resonance", e.RepoId);
            Assert.DoesNotContain(_tempDir, e.Summary, StringComparison.OrdinalIgnoreCase);
        });

        BoardSnapshotPayloadBuilder snapshotBuilder = new(
            boardService,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(notifier));
        object payload = snapshotBuilder.Build(null, null, "repo-resonance", null);
        string payloadJson = JsonSerializer.Serialize(payload, new JsonSerializerOptions(JsonSerializerDefaults.Web));
        using JsonDocument doc = JsonDocument.Parse(payloadJson);
        Assert.True(doc.RootElement.GetProperty("latestActivitySeq").GetInt64() >= 4);
        Assert.True(doc.RootElement.GetProperty("boardRevision").GetInt64() >= 1);
        Assert.True(doc.RootElement.GetProperty("recentActivities").GetArrayLength() >= 4);
    }

    // 行为: AgentBoard/三端前端完整接入Follow Agent无打扰跟随、r<revision>展示与防陈旧及分叉冲突UI契约
    [Fact]
    public void FollowAgentAndConflictUiContracts_PresentAcrossWebMcpAppAndPaseo()
    {
        string repoRoot = Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "..", ".."));

        string followTs = File.ReadAllText(Path.Combine(repoRoot, "McpAppUi", "src", "components", "followAgent.ts"));
        Assert.Contains("pointerdown", followTs);
        Assert.Contains("wheel", followTs);
        Assert.Contains("keydown", followTs);
        Assert.Contains("data-agent-flash", followTs);
        Assert.Contains("2400", followTs);
        Assert.Contains("Connecting", followTs);
        Assert.Contains("Following", followTs);
        Assert.Contains("Waiting", followTs);
        Assert.Contains("Paused", followTs);
        Assert.Contains("Reconnecting", followTs);
        Assert.Contains("Disconnected", followTs);

        string conflictTs = File.ReadAllText(Path.Combine(repoRoot, "McpAppUi", "src", "utils", "conflictGuard.ts"));
        Assert.Contains("STALE_REVISION", conflictTs);
        Assert.Contains("WORKSPACE_DIVERGED", conflictTs);
        Assert.Contains("divergedFiles", conflictTs);

        string transportTs = File.ReadAllText(Path.Combine(repoRoot, "McpAppUi", "src", "transport.ts"));
        Assert.Contains("board_activity", transportTs);
        Assert.Contains("resync_required", transportTs);
        Assert.Contains("/api/events?since=", transportTs);

        string detailDrawerDir = Path.Combine(repoRoot, "McpAppUi", "src", "components", "detailDrawer");
        string detailTs = string.Join(
            "\n",
            new[] { Path.Combine(repoRoot, "McpAppUi", "src", "components", "detailDrawer.ts") }
                .Concat(Directory.GetFiles(detailDrawerDir, "*.ts", SearchOption.TopDirectoryOnly).OrderBy(p => p, StringComparer.Ordinal))
                .Select(File.ReadAllText));
        Assert.Contains("expectedRevision", detailTs);
        Assert.Contains("expectedTaskRevision", detailTs);
        Assert.Contains("handleStaleRevisionConflict", detailTs);
        Assert.Contains("handleWorkspaceDivergedConflict", detailTs);

        string taskModalTs = File.ReadAllText(Path.Combine(repoRoot, "McpAppUi", "src", "components", "taskModal.ts"));
        Assert.Contains("expectedRevision", taskModalTs);
        Assert.Contains("handleStaleRevisionConflict", taskModalTs);

        string wwwrootDir = Path.Combine(repoRoot, "Src", "AgentBoard.Server", "wwwroot");
        string indexHtml = File.ReadAllText(Path.Combine(wwwrootDir, "index.html"));
        string appJs = File.ReadAllText(Path.Combine(wwwrootDir, "app.js"));
        string mcpAppHtml = File.ReadAllText(Path.Combine(wwwrootDir, "mcp-app.html"));

        Assert.Contains("followAgentBtn", indexHtml);
        Assert.Contains("followAgentPopover", indexHtml);
        Assert.Contains("followAgentBanner", indexHtml);
        Assert.Contains("detailRevision", indexHtml);
        Assert.Contains("board_activity", appJs);
        Assert.Contains("resync_required", appJs);
        Assert.Contains("STALE_REVISION", appJs);
        Assert.Contains("WORKSPACE_DIVERGED", appJs);
        Assert.Contains("followAgentBtn", mcpAppHtml);
        Assert.Contains("STALE_REVISION", mcpAppHtml);
        Assert.Contains("WORKSPACE_DIVERGED", mcpAppHtml);

        string paseoShared = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "shared", "board.ts"));
        Assert.Contains("boardActivityEventSchema", paseoShared);
        Assert.Contains("expectedRevision:", paseoShared);
        Assert.Contains("recent-events", paseoShared);

        string paseoServerBarrel = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "server", "board.ts"));
        Assert.Contains("from \"./queries\"", paseoServerBarrel);
        Assert.Contains("from \"./actions\"", paseoServerBarrel);
        string paseoServer = string.Join(
            "\n",
            Directory.GetFiles(Path.Combine(repoRoot, "paseo-agent-board", "server"), "*.ts", SearchOption.TopDirectoryOnly)
                .OrderBy(p => p, StringComparer.Ordinal)
                .Select(File.ReadAllText));
        Assert.Contains("/api/events/recent", paseoServer);
        Assert.Contains("expectedRevision", paseoServer);
        Assert.Contains("divergedFiles", paseoServer);

        string paseoBoard = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "client", "board-screen.tsx"));
        Assert.Contains("followAgentEnabled", paseoBoard);
        Assert.Contains("STALE_REVISION", paseoBoard);

        string paseoDetailDir = Path.Combine(repoRoot, "paseo-agent-board", "client", "task-detail");
        string paseoDetail = string.Join(
            "\n",
            new[] { Path.Combine(repoRoot, "paseo-agent-board", "client", "task-detail-panel.tsx") }
                .Concat(Directory.GetFiles(paseoDetailDir, "*.tsx", SearchOption.TopDirectoryOnly).OrderBy(p => p, StringComparer.Ordinal))
                .Select(File.ReadAllText));
        Assert.Contains("expectedTaskRevision: task.revision", paseoDetail);
        Assert.Contains("expectedRevision: task.revision", paseoDetail);
        Assert.Contains("WORKSPACE_DIVERGED", paseoDetail);
    }

    private sealed record SseFrame(string? Id, string? Event, string Data);

    private static async Task<SseFrame> ReadSseFrameAsync(StreamReader reader, CancellationToken ct)
    {
        string? id = null;
        string? evt = null;
        StringBuilder data = new();

        while (true)
        {
            string? line = await reader.ReadLineAsync(ct).ConfigureAwait(false);
            if (line is null)
            {
                break;
            }

            if (line.Length == 0)
            {
                if (evt is not null || data.Length > 0 || id is not null)
                {
                    return new SseFrame(id, evt, data.ToString());
                }
                continue;
            }

            if (line.StartsWith("id:", StringComparison.Ordinal))
            {
                id = line[3..].Trim();
            }
            else if (line.StartsWith("event:", StringComparison.Ordinal))
            {
                evt = line[6..].Trim();
            }
            else if (line.StartsWith("data:", StringComparison.Ordinal))
            {
                if (data.Length > 0) data.Append('\n');
                data.Append(line[5..].Trim());
            }
        }

        throw new EndOfStreamException("SSE 流提前结束，未读到完整事件帧。");
    }
}
