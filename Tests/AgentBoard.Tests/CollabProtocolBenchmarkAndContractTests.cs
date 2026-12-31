using System.Net;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Text.RegularExpressions;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Extensions;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Extensions;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// P2 标准协议固化契约测试与双因素基准指标计算回归测试：
/// 1) 离线 schema 自省覆盖全部新命令（schema / ext / msg steer / checkpoint rollback）与全局协议标志；
/// 2) --if-revision + --key + --brief + ext + steer 协议头与四态回执跨模块端到端闭环；
/// 3) Model × Harness 双因素基准指标换算公式（扣除缓存 Token 换分效率、失败摊销成本、Time-to-Ship、人工返工计时与剔除 HumanIntent 的技术返工率）准确性；
/// 4) Docs/ 与 plugin/ 规范文档及字节预算对齐性检查。
/// </summary>
public sealed class CollabProtocolBenchmarkAndContractTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public CollabProtocolBenchmarkAndContractTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-p2-contract-{Guid.NewGuid():N}");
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

    // 行为: 离线 schema 自省完整覆盖 agentboard.collab/1 全部新增命令（schema/ext/msg steer/checkpoint rollback）及全局参数与协议常量
    [Fact]
    public void OfflineSchemaCatalog_CoversAllNewCollabAndExtensionCommands_AndGlobalProtocolFlags()
    {
        Assert.Equal("agentboard.collab/1", ProtocolConsts.COLLAB_PROTOCOL_VERSION);
        Assert.Equal("agentboard.extensions/1", ExtensionProtocolConsts.PROTOCOL_VERSION);
        Assert.Equal("X-AgentBoard-Protocol", ProtocolConsts.HEADER_PROTOCOL);
        Assert.Equal("X-AgentBoard-If-Revision", ProtocolConsts.HEADER_IF_REVISION);
        Assert.Equal("X-AgentBoard-Idempotency-Key", ProtocolConsts.HEADER_IDEMPOTENCY_KEY);
        Assert.Equal("X-AgentBoard-Brief", ProtocolConsts.HEADER_BRIEF);

        CliCapabilitiesSchemaResponse fullSchema = CliCapabilitiesCatalog.BuildSchema(topic: null, role: null, includeExamples: true);
        Assert.Equal(ProtocolConsts.COLLAB_PROTOCOL_VERSION, fullSchema.Protocol);
        Assert.False(fullSchema.GlobalOptions.AdditionalProperties);

        // NativeAOT 源生成序列化后检查全局选项与每个命令的参数 Schema
        string fullSchemaJson = JsonSerializer.Serialize(fullSchema, CliProtocolJsonContext.Default.CliCapabilitiesSchemaResponse);
        using JsonDocument fullDoc = JsonDocument.Parse(fullSchemaJson);
        JsonElement root = fullDoc.RootElement;
        string globalJson = root.GetProperty("globalOptions").GetRawText();
        Assert.Contains("if-revision", globalJson, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("key", globalJson, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("brief", globalJson, StringComparison.OrdinalIgnoreCase);

        HashSet<string> commandNames = fullSchema.Commands
            .Select(c => c.Command)
            .ToHashSet(StringComparer.OrdinalIgnoreCase);

        string[] requiredCommandPrefixes =
        [
            "schema",
            "msg send",
            "msg list",
            "checkpoint save|list|diff|rollback",
            "ext list",
            "ext describe",
            "ext schema",
            "ext plan",
            "ext run",
            "ext verify",
            "ext jobs"
        ];
        foreach (string required in requiredCommandPrefixes)
        {
            Assert.True(
                commandNames.Any(c => c.Equals(required, StringComparison.OrdinalIgnoreCase)
                                      || c.StartsWith(required + " ", StringComparison.OrdinalIgnoreCase)),
                $"Missing '{required}' in commands: {string.Join(", ", commandNames)}");
        }

        // 所有命令均须具备封闭参数 Schema 与最小可运行示例
        Assert.All(fullSchema.Commands, cmd =>
        {
            Assert.False(cmd.Parameters.AdditionalProperties);
            Assert.False(string.IsNullOrWhiteSpace(cmd.Example));
        });

        // 专项检查 msg send / msg list 与 checkpoint save|list|diff|rollback 的关键参数声明
        JsonElement msgSendElem = root.GetProperty("commands")
            .EnumerateArray()
            .Single(e => e.GetProperty("command").GetString()!.StartsWith("msg send", StringComparison.OrdinalIgnoreCase));
        string msgSendJson = msgSendElem.GetProperty("parameters").GetRawText();
        Assert.True(msgSendJson.Contains("targetTaskId", StringComparison.Ordinal) && msgSendJson.Contains("kind", StringComparison.Ordinal),
            $"Unexpected msg send parameters: {msgSendJson}");

        JsonElement msgListElem = root.GetProperty("commands")
            .EnumerateArray()
            .Single(e => e.GetProperty("command").GetString()!.StartsWith("msg list", StringComparison.OrdinalIgnoreCase));
        string msgListJson = msgListElem.GetProperty("parameters").GetRawText();
        Assert.True(msgListJson.Contains("taskId", StringComparison.Ordinal),
            $"Unexpected msg list parameters: {msgListJson}");

        JsonElement rollbackElem = root.GetProperty("commands")
            .EnumerateArray()
            .Single(e => e.GetProperty("command").GetString()!.StartsWith("checkpoint save|list|diff|rollback", StringComparison.OrdinalIgnoreCase));
        string rollbackParamJson = rollbackElem.GetProperty("parameters").GetRawText();
        Assert.Contains("checkpointId", rollbackParamJson, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("taskId", rollbackParamJson, StringComparison.OrdinalIgnoreCase);

        // ext topic 精确返回 7 个子命令且支持 NativeAOT 序列化
        CliCapabilitiesSchemaResponse extSchema = CliCapabilitiesCatalog.BuildSchema(topic: "ext", role: null, includeExamples: true);
        Assert.Equal(7, extSchema.CommandCount);
        string extSchemaJson = JsonSerializer.Serialize(extSchema, CliProtocolJsonContext.Default.CliCapabilitiesSchemaResponse);
        Assert.Contains("planId", extSchemaJson, StringComparison.Ordinal);
        Assert.Contains("extensionRef", extSchemaJson, StringComparison.Ordinal);
    }

    // 行为: 端到端契约闭环校验：--if-revision / --key / --brief / ext / steer 请求头与 JSON 信封、四态回执、以及冲突拦截
    [Fact]
    public async Task EndToEndCollabContract_ProtocolHeaders_FourStateMeta_Steer_AndExt_WorkCohesively()
    {
        string userHome = Path.Combine(_tempRoot, "home-e2e");
        string repoPath = Path.Combine(_tempRoot, "repo-e2e");
        Directory.CreateDirectory(repoPath);
        File.WriteAllText(Path.Combine(repoPath, "README.md"), "# Collab Contract\n", new UTF8Encoding(false));

        await using ContractTestHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "ContractRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        // 1) 通过 HTTP 协议头（X-AgentBoard-Idempotency-Key + X-AgentBoard-Brief）幂等建单 + 四态回执
        (HttpResponseMessage createResp1, JsonElement createBody1) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_create_task",
                args = new
                {
                    title = "协议契约验证工单",
                    description = new string('详', 600),
                    executionMode = "AutoImplement",
                    allowedScopes = new[] { "Docs/**" }
                },
                repoId = repo.Id
            },
            headers: new Dictionary<string, string>
            {
                [ProtocolConsts.HEADER_PROTOCOL] = ProtocolConsts.COLLAB_PROTOCOL_VERSION,
                [ProtocolConsts.HEADER_IDEMPOTENCY_KEY] = "contract_create_01"
            });
        long taskId;
        string receipt1;
        using (createResp1)
        {
            Assert.Equal(HttpStatusCode.OK, createResp1.StatusCode);
            Assert.Equal(ProtocolConsts.COLLAB_PROTOCOL_VERSION, Assert.Single(createResp1.Headers.GetValues(ProtocolConsts.HEADER_PROTOCOL)));
            JsonElement id1 = default;
            Assert.True(createBody1.TryGetProperty("data", out JsonElement data1) && data1.TryGetProperty("id", out id1),
                $"Unexpected createBody1: {createBody1.GetRawText()}");
            taskId = id1.GetInt64();
            JsonElement meta = createBody1.GetProperty("meta");
            Assert.Equal(ProtocolConsts.COLLAB_PROTOCOL_VERSION, meta.GetProperty("protocol").GetString());
            Assert.True(meta.GetProperty("stateChanged").GetBoolean());
            Assert.False(meta.GetProperty("replayed").GetBoolean());
            Assert.Equal(1, meta.GetProperty("revisionAfter").GetInt64());
            if (meta.TryGetProperty("verified", out JsonElement verifiedElem))
            {
                Assert.Equal(JsonValueKind.Null, verifiedElem.ValueKind);
            }
            receipt1 = meta.GetProperty("receiptId").GetString()!;
            Assert.False(string.IsNullOrWhiteSpace(receipt1));
        }

        // 同键重放（携带相同 HEADER_IDEMPOTENCY_KEY）-> replayed=true, stateChanged=false, 同 receiptId
        (HttpResponseMessage createResp2, JsonElement createBody2) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_create_task",
                args = new
                {
                    allowedScopes = new[] { "Docs/**" },
                    executionMode = "AutoImplement",
                    description = new string('详', 600),
                    title = "协议契约验证工单"
                },
                repoId = repo.Id
            },
            headers: new Dictionary<string, string>
            {
                [ProtocolConsts.HEADER_IDEMPOTENCY_KEY] = "contract_create_01"
            });
        using (createResp2)
        {
            Assert.Equal(HttpStatusCode.OK, createResp2.StatusCode);
            Assert.Equal(taskId, createBody2.GetProperty("data").GetProperty("id").GetInt64());
            JsonElement meta2 = createBody2.GetProperty("meta");
            Assert.True(meta2.GetProperty("replayed").GetBoolean());
            Assert.False(meta2.GetProperty("stateChanged").GetBoolean());
            Assert.Equal(receipt1, meta2.GetProperty("receiptId").GetString());
        }

        // 2) 通过 X-AgentBoard-Brief=true 获取精简回执（stateChanged=false）
        (HttpResponseMessage briefResp, JsonElement briefBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_get_task",
                args = new { taskId, includeFull = true },
                repoId = repo.Id
            },
            headers: new Dictionary<string, string>
            {
                [ProtocolConsts.HEADER_BRIEF] = "true"
            });
        using (briefResp)
        {
            Assert.Equal(HttpStatusCode.OK, briefResp.StatusCode);
            Assert.True(briefBody.GetProperty("data").GetProperty("brief").GetBoolean());
            Assert.False(briefBody.GetProperty("meta").GetProperty("stateChanged").GetBoolean());
        }

        // 3) Steering（board_send_message kind=Steering）携 X-AgentBoard-If-Revision 递增修订并校验 409 STALE_REVISION
        (HttpResponseMessage steerOkResp, JsonElement steerOkBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_send_message",
                args = new
                {
                    targetTaskId = taskId,
                    kind = "Steering",
                    content = "契约验证：步骤边界注入补充指令",
                    live = true
                },
                repoId = repo.Id,
                taskId
            },
            headers: new Dictionary<string, string>
            {
                [ProtocolConsts.HEADER_IF_REVISION] = "1"
            });
        long revAfterSteer;
        using (steerOkResp)
        {
            Assert.Equal(HttpStatusCode.OK, steerOkResp.StatusCode);
            JsonElement meta = steerOkBody.GetProperty("meta");
            Assert.True(meta.GetProperty("stateChanged").GetBoolean());
            Assert.True(meta.TryGetProperty("revisionBefore", out JsonElement revBeforeEl), $"Missing revisionBefore in: {steerOkBody.GetRawText()}");
            Assert.Equal(1, revBeforeEl.GetInt64());
            revAfterSteer = meta.GetProperty("revisionAfter").GetInt64();
            Assert.Equal(2, revAfterSteer);
        }

        // 用过时修订号 1 再次 Steering -> 409 STALE_REVISION (retryable=false)
        (HttpResponseMessage steerStaleResp, JsonElement steerStaleBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_send_message",
                args = new
                {
                    targetTaskId = taskId,
                    kind = "Steering",
                    content = "过时修订不应写入"
                },
                repoId = repo.Id,
                taskId
            },
            headers: new Dictionary<string, string>
            {
                [ProtocolConsts.HEADER_IF_REVISION] = "1"
            });
        using (steerStaleResp)
        {
            Assert.Equal(HttpStatusCode.Conflict, steerStaleResp.StatusCode);
            JsonElement err = steerStaleBody.GetProperty("error");
            Assert.Equal(CliErrorCodes.STALE_REVISION, err.GetProperty("code").GetString());
            Assert.False(err.GetProperty("details").GetProperty("retryable").GetBoolean());
        }

        // 4) 声明式扩展 via /api/cli/invoke (board_manage_extensions): plan -> run(key) -> replay -> verify
        (HttpResponseMessage extPlanResp, JsonElement extPlanBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = BoardMcpExtensionHandler.TOOL_NAME,
                args = new
                {
                    action = "execute",
                    mode = "plan",
                    extensionRef = "builtin:delivery-manifest",
                    command = "export",
                    input = new { statusFilter = "all", format = "json" }
                },
                repoId = repo.Id
            });
        string planId;
        using (extPlanResp)
        {
            Assert.Equal(HttpStatusCode.OK, extPlanResp.StatusCode);
            planId = extPlanBody.GetProperty("data").GetProperty("planId").GetString()!;
            Assert.Equal(64, planId.Length);
        }

        (HttpResponseMessage extRunResp, JsonElement extRunBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = BoardMcpExtensionHandler.TOOL_NAME,
                args = new
                {
                    action = "execute",
                    mode = "run",
                    planId
                },
                repoId = repo.Id,
                idempotencyKey = "contract_ext_run_1"
            });
        string jobId;
        using (extRunResp)
        {
            Assert.Equal(HttpStatusCode.OK, extRunResp.StatusCode);
            JsonElement meta = extRunBody.GetProperty("meta");
            Assert.True(meta.GetProperty("stateChanged").GetBoolean());
            Assert.False(meta.GetProperty("replayed").GetBoolean());
            Assert.True(meta.GetProperty("verified").GetBoolean());
            jobId = extRunBody.GetProperty("data").GetProperty("jobId").GetString()!;
        }

        (HttpResponseMessage extReplayResp, JsonElement extReplayBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = BoardMcpExtensionHandler.TOOL_NAME,
                args = new
                {
                    action = "execute",
                    mode = "run",
                    planId
                },
                repoId = repo.Id,
                idempotencyKey = "contract_ext_run_1"
            });
        using (extReplayResp)
        {
            Assert.Equal(HttpStatusCode.OK, extReplayResp.StatusCode);
            JsonElement meta = extReplayBody.GetProperty("meta");
            Assert.True(meta.GetProperty("replayed").GetBoolean());
            Assert.False(meta.GetProperty("stateChanged").GetBoolean());
        }

        // /api/extensions/verify 返回 X-AgentBoard-Protocol: agentboard.extensions/1 与 verified=true
        using (HttpResponseMessage extVerifyHttp = await host.Client.PostAsJsonAsync(
            $"/api/extensions/verify?repo={Uri.EscapeDataString(repo.Id)}",
            new { jobId }))
        {
            Assert.Equal(HttpStatusCode.OK, extVerifyHttp.StatusCode);
            Assert.Equal(ExtensionProtocolConsts.PROTOCOL_VERSION, Assert.Single(extVerifyHttp.Headers.GetValues(ProtocolConsts.HEADER_PROTOCOL)));
            using JsonDocument verifyDoc = JsonDocument.Parse(await extVerifyHttp.Content.ReadAsStringAsync());
            Assert.True(verifyDoc.RootElement.GetProperty("verified").GetBoolean());
        }

        // 5) 终态工单拒绝 Steering -> 409 STEERING_REJECTED
        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);
        ctx.BoardService.CancelTask(taskId, Enum_CancelCascadePolicy.KeepDependentsBlocked, "关闭测试工单");
        (HttpResponseMessage steerTermResp, JsonElement steerTermBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_send_message",
                args = new
                {
                    targetTaskId = taskId,
                    kind = "Steering",
                    content = "终态不允许插话"
                },
                repoId = repo.Id
            });
        using (steerTermResp)
        {
            Assert.Equal(HttpStatusCode.Conflict, steerTermResp.StatusCode);
            Assert.Equal(CliErrorCodes.STEERING_REJECTED, steerTermBody.GetProperty("error").GetProperty("code").GetString());
        }
    }

    // 行为: Model × Harness 双因素基准指标换算公式（扣除缓存 Token 换分效率、失败摊销成本、Time-to-Ship、人工返工计时与 SET 技术返工率）精确无漂移
    [Fact]
    public void TwoFactorBenchmarkMetrics_ComputeNonCachedEfficiency_AmortizedCost_TimeToShip_AndSetRateAccurately()
    {
        DateTimeOffset t0 = new(2026, 12, 25, 12, 0, 0, TimeSpan.Zero);

        // 构造 3 次运行样本：2 次验收通过 + 1 次工具超时失败（失败费用必须摊销进总成本！）
        // 其中 1 次通过运行包含 1 次人类审美微调驳回 (HumanIntentOrAestheticChange) 与 1 次单测缺陷 (CodeOrTestDefect)
        BenchmarkRunSample[] samples =
        [
            new(
                RunId: "wft_bench_1",
                ModelTier: "flash",
                HarnessMode: "builtin:plan-review-implement",
                Accepted: true,
                QualityScore: 92.0,
                InputTokens: 20_000,
                CachedTokens: 12_000, // NonCachedInput = 8,000
                OutputTokens: 2_000,  // NonCachedTotal = 10,000
                EstimatedCostUsd: 0.08m,
                AgentExecutionSeconds: 120.0,
                QueueAndWaitSeconds: 15.0,
                HumanReviewAndApprovalSeconds: 45.0,
                HandoverReworkSeconds: 60.0),
            new(
                RunId: "wft_bench_2",
                ModelTier: "flash",
                HarnessMode: "builtin:plan-review-implement",
                Accepted: true,
                QualityScore: 88.0,
                InputTokens: 30_000,
                CachedTokens: 18_000, // NonCachedInput = 12,000
                OutputTokens: 3_000,  // NonCachedTotal = 15,000
                EstimatedCostUsd: 0.12m,
                AgentExecutionSeconds: 150.0,
                QueueAndWaitSeconds: 20.0,
                HumanReviewAndApprovalSeconds: 30.0,
                HandoverReworkSeconds: 40.0),
            new(
                RunId: "wft_bench_3_failed",
                ModelTier: "flash",
                HarnessMode: "builtin:plan-review-implement",
                Accepted: false,
                QualityScore: 0.0,
                InputTokens: 10_000,
                CachedTokens: 5_000,  // NonCachedInput = 5,000
                OutputTokens: 1_000,  // NonCachedTotal = 6,000
                EstimatedCostUsd: 0.04m,
                AgentExecutionSeconds: 90.0,
                QueueAndWaitSeconds: 10.0,
                HumanReviewAndApprovalSeconds: 0.0,
                HandoverReworkSeconds: 0.0)
        ];

        // 结合 WorkflowAnalyticsAggregator 验证 SET 技术返工率排除 HumanIntentOrAestheticChange
        WorkflowRunRecord runRec = new()
        {
            RunId = "wft_bench_1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 1,
            WorkflowId = "builtin:plan-review-implement",
            WorkflowName = "Plan Review Implement",
            Status = WorkflowRunStatus.Completed,
            CreatedAtUtc = t0,
            UpdatedAtUtc = t0.AddMinutes(4),
            CompletedAtUtc = t0.AddMinutes(4)
        };
        List<WorkflowStepExecutionRecord> stepExecs =
        [
            new()
            {
                ExecutionId = "e1", RunId = "wft_bench_1", Sequence = 1, StepId = "explore",
                StepKind = WorkflowStepKind.Agent, GlobalAttempt = 1, Status = WorkflowStepExecutionStatus.Completed,
                Verdict = "done", NextStepId = "draft_plan", TransitionEdgeKind = "Next",
                InputTokens = 10000, OutputTokens = 800, EstimatedCostUsd = 0.02m,
                StartedAtUtc = t0, EndedAtUtc = t0.AddSeconds(30)
            },
            new()
            {
                ExecutionId = "e2", RunId = "wft_bench_1", Sequence = 2, StepId = "verify",
                StepKind = WorkflowStepKind.Verify, GlobalAttempt = 1, LoopIteration = 1, Status = WorkflowStepExecutionStatus.Completed,
                Verdict = "fail", NextStepId = "implement", TransitionEdgeKind = "OnFail",
                Error = "1 test failed", ReworkCauseKind = Enum_ReworkCauseKind.CodeOrTestDefect, ReworkCauseConfidence = Enum_CauseConfidence.Inferred,
                InputTokens = 5000, OutputTokens = 600, EstimatedCostUsd = 0.03m,
                StartedAtUtc = t0.AddSeconds(30), EndedAtUtc = t0.AddSeconds(75)
            },
            new()
            {
                ExecutionId = "e3", RunId = "wft_bench_1", Sequence = 3, StepId = "approve",
                StepKind = WorkflowStepKind.Approval, GlobalAttempt = 1, Status = WorkflowStepExecutionStatus.Completed,
                Verdict = "rejected", NextStepId = "implement", TransitionEdgeKind = "OnReject",
                ReworkCauseKind = Enum_ReworkCauseKind.HumanIntentOrAestheticChange, ReworkCauseConfidence = Enum_CauseConfidence.Explicit,
                ReworkCauseNote = "调整输出格式风格",
                InputTokens = 3000, OutputTokens = 400, EstimatedCostUsd = 0.02m,
                StartedAtUtc = t0.AddSeconds(75), EndedAtUtc = t0.AddSeconds(105)
            },
            new()
            {
                ExecutionId = "e4", RunId = "wft_bench_1", Sequence = 4, StepId = "deliver",
                StepKind = WorkflowStepKind.Deliver, GlobalAttempt = 1, Status = WorkflowStepExecutionStatus.Completed,
                Verdict = "done", TransitionEdgeKind = "Next",
                InputTokens = 2000, OutputTokens = 200, EstimatedCostUsd = 0.01m,
                StartedAtUtc = t0.AddSeconds(105), EndedAtUtc = t0.AddSeconds(120)
            }
        ];

        WorkflowAnalyticsResult analytics = WorkflowAnalyticsAggregator.Aggregate([new(runRec, stepExecs)]);
        Assert.NotNull(analytics.ReworkBreakdown);
        // 4 步中 1 次技术返工 (CodeOrTestDefect)、1 次人类意图变更 (排除) -> TechnicalReworkRate = 1/4 = 0.25
        Assert.Equal(1, analytics.ReworkBreakdown!.TechnicalReworkCount);
        Assert.Equal(1, analytics.ReworkBreakdown.HumanIntentChangeCount);
        Assert.Equal(0.25d, analytics.ReworkBreakdown.TechnicalReworkRate, precision: 6);

        TwoFactorBenchmarkSummary summary = TwoFactorBenchmarkCalculator.Summarize(samples, analytics.ReworkBreakdown.TechnicalReworkRate);

        Assert.Equal(3, summary.TotalRuns);
        Assert.Equal(2, summary.AcceptedCount);
        // 总质量分 = 92 + 88 = 180 (仅通过件得分；或均分 90/件；累计非缓存 Token = 10,000 + 15,000 + 6,000 = 31,000)
        // 总成本（含失败样本）= 0.08 + 0.12 + 0.04 = 0.24 USD -> 失败摊销成本 = 0.24 / 2 = 0.12 USD/件
        Assert.Equal(0.24m, summary.TotalCostUsd);
        Assert.Equal(0.12m, summary.AmortizedCostPerAcceptedUsd);
        Assert.Equal(31_000L, summary.TotalNonCachedTokens);
        Assert.Equal(6_000L, summary.TotalOutputTokens);
        // CacheHitRate = (12000 + 18000 + 5000) / (20000 + 30000 + 10000) = 35000 / 60000
        Assert.Equal(35_000d / 60_000d, summary.CacheHitRate, precision: 6);
        // ScorePer10kNonCachedTokens = (180 / 31000) * 10000 = 58.064516...
        Assert.Equal((180.0 / 31_000.0) * 10_000.0, summary.ScorePer10kNonCachedTokens, precision: 6);
        // ScorePer10kOutputTokens = (180 / 6000) * 10000 = 300.0
        Assert.Equal(300.0, summary.ScorePer10kOutputTokens, precision: 6);
        // Accepted 均 TTS: ((120+15+45+60) + (150+20+30+40)) / 2 = (240 + 240) / 2 = 240.0 s
        Assert.Equal(240.0, summary.AverageAcceptedTimeToShipSeconds, precision: 6);
        // Accepted 均人工接手返工: (60 + 40) / 2 = 50.0 s
        Assert.Equal(50.0, summary.AverageAcceptedHandoverReworkSeconds, precision: 6);
        Assert.Equal(0.25d, summary.TechnicalReworkRate, precision: 6);

        // 零通过件边界：AmortizedCostPerAcceptedUsd 必须安全返回 null（禁止除以 0 异常）
        TwoFactorBenchmarkSummary zeroAccepted = TwoFactorBenchmarkCalculator.Summarize([samples[2]], technicalReworkRate: 1.0);
        Assert.Equal(0, zeroAccepted.AcceptedCount);
        Assert.Null(zeroAccepted.AmortizedCostPerAcceptedUsd);
        Assert.Equal(0.04m, zeroAccepted.TotalCostUsd);
    }

    // 行为: P2 标准文档体系（protocol / IRS / IDD / V&V / benchmark / study）与 README / plugin 跨端契约交叉引用完整无缺
    [Fact]
    public void StandardDocs_AndPluginSync_ContainRequiredCollabContractsAndTraceability()
    {
        string repoRoot = LocateRepoRoot();

        string studyPath = Path.Combine(repoRoot, "Docs", "references", "arachne-ai-collaboration-study.md");
        string protocolPath = Path.Combine(repoRoot, "Docs", "protocols", "arachne-collab-protocol.md");
        string irsPath = Path.Combine(repoRoot, "Docs", "interfaces", "requirements.md");
        string iddPath = Path.Combine(repoRoot, "Docs", "interfaces", "design.md");
        string vvPath = Path.Combine(repoRoot, "Docs", "interfaces", "verification.md");
        string benchPath = Path.Combine(repoRoot, "Docs", "benchmarks", "two-factor-harness-benchmark.md");
        string readmePath = Path.Combine(repoRoot, "README.md");

        foreach (string path in new[] { studyPath, protocolPath, irsPath, iddPath, vvPath, benchPath, readmePath })
        {
            Assert.True(File.Exists(path), $"缺少标准文档：{path}");
        }

        string protocolDoc = File.ReadAllText(protocolPath, Encoding.UTF8);
        Assert.Contains("agentboard.collab/1", protocolDoc);
        Assert.Contains("agentboard.extensions/1", protocolDoc);
        Assert.Contains("STALE_REVISION", protocolDoc);
        Assert.Contains("IDEMPOTENCY_KEY_CONFLICT", protocolDoc);
        Assert.Contains("WORKSPACE_DIVERGED", protocolDoc);
        Assert.Contains("STEERING_REJECTED", protocolDoc);

        string irsDoc = File.ReadAllText(irsPath, Encoding.UTF8);
        string iddDoc = File.ReadAllText(iddPath, Encoding.UTF8);
        string vvDoc = File.ReadAllText(vvPath, Encoding.UTF8);
        for (int i = 1; i <= 12; i++)
        {
            string ifId = $"IF-{i:D2}";
            Assert.Contains(ifId, irsDoc);
            Assert.Contains(ifId, iddDoc);
            Assert.Contains(ifId, vvDoc);
        }

        Assert.Contains(nameof(CollabProtocolBenchmarkAndContractTests), vvDoc);
        Assert.Contains(nameof(CollabProtocolCoreTests), vvDoc);
        Assert.Contains(nameof(VcsCheckpointDivergenceGuardTests), vvDoc);
        Assert.Contains(nameof(BoardSseAndFollowAgentTests), vvDoc);
        Assert.Contains(nameof(MidFlightSteeringAndHarnessParityTests), vvDoc);
        Assert.Contains(nameof(SetCausalAttributionAndLessonPromotionTests), vvDoc);
        Assert.Contains(nameof(DeclarativeExtensionProtocolTests), vvDoc);

        string benchDoc = File.ReadAllText(benchPath, Encoding.UTF8);
        Assert.Contains("NonCachedTokens", benchDoc);
        Assert.Contains("AmortizedCostPerAccepted", benchDoc);
        Assert.Contains("HumanIntentOrAestheticChange", benchDoc);

        string agentsDoc = File.ReadAllText(Path.Combine(repoRoot, "plugin", "rules", "AGENTS.md"), Encoding.UTF8);
        Assert.Contains("agentboard.collab/1", agentsDoc);
        Assert.Contains("--if-revision", agentsDoc);
        Assert.Contains("--key", agentsDoc);
        Assert.Contains("--brief", agentsDoc);
        Assert.Contains("schema", agentsDoc);
        Assert.Contains("msg steer", agentsDoc);
        Assert.Contains("ext", agentsDoc);

        string orchDoc = File.ReadAllText(Path.Combine(repoRoot, "plugin", "skills", "agent-board-orchestrator", "SKILL.md"), Encoding.UTF8);
        Assert.Contains("--if-revision", orchDoc);
        Assert.Contains("--key", orchDoc);
        Assert.Contains("--brief", orchDoc);
        Assert.Contains("schema", orchDoc);
        Assert.Contains("msg steer", orchDoc);
        Assert.Contains("ext", orchDoc);

        string opsDoc = File.ReadAllText(Path.Combine(repoRoot, "plugin", "skills", "agent-board-ops", "SKILL.md"), Encoding.UTF8);
        Assert.Contains("schema", opsDoc);
        Assert.Contains("ext", opsDoc);

        string readmeDoc = File.ReadAllText(readmePath, Encoding.UTF8);
        Assert.Contains("Docs/protocols/arachne-collab-protocol.md", readmeDoc);
        Assert.Contains("Docs/interfaces/requirements.md", readmeDoc);
        Assert.Contains("Docs/benchmarks/two-factor-harness-benchmark.md", readmeDoc);
    }

    private sealed record BenchmarkRunSample(
        string RunId,
        string ModelTier,
        string HarnessMode,
        bool Accepted,
        double QualityScore,
        long InputTokens,
        long CachedTokens,
        long OutputTokens,
        decimal EstimatedCostUsd,
        double AgentExecutionSeconds,
        double QueueAndWaitSeconds,
        double HumanReviewAndApprovalSeconds,
        double HandoverReworkSeconds);

    private sealed record TwoFactorBenchmarkSummary(
        int TotalRuns,
        int AcceptedCount,
        decimal TotalCostUsd,
        decimal? AmortizedCostPerAcceptedUsd,
        long TotalInputTokens,
        long TotalCachedTokens,
        long TotalNonCachedTokens,
        long TotalOutputTokens,
        double CacheHitRate,
        double ScorePer10kNonCachedTokens,
        double ScorePer10kOutputTokens,
        double AverageAcceptedTimeToShipSeconds,
        double AverageAcceptedHandoverReworkSeconds,
        double TechnicalReworkRate);

    private static class TwoFactorBenchmarkCalculator
    {
        public static TwoFactorBenchmarkSummary Summarize(
            IReadOnlyList<BenchmarkRunSample> runs,
            double technicalReworkRate)
        {
            long totalInput = runs.Sum(r => r.InputTokens);
            long totalCached = runs.Sum(r => Math.Clamp(r.CachedTokens, 0, r.InputTokens));
            long totalOutput = runs.Sum(r => r.OutputTokens);
            long nonCachedInput = Math.Max(0L, totalInput - totalCached);
            long totalNonCached = nonCachedInput + totalOutput;
            decimal totalCost = runs.Sum(r => r.EstimatedCostUsd);

            List<BenchmarkRunSample> accepted = runs.Where(r => r.Accepted).ToList();
            int acceptedCount = accepted.Count;
            double totalAcceptedScore = accepted.Sum(r => r.QualityScore);

            decimal? amortizedCost = acceptedCount > 0 ? totalCost / acceptedCount : null;
            double cacheHitRate = totalInput > 0 ? (double)totalCached / totalInput : 0d;
            double scorePer10kNonCached = totalNonCached > 0 ? (totalAcceptedScore / totalNonCached) * 10_000.0 : 0d;
            double scorePer10kOutput = totalOutput > 0 ? (totalAcceptedScore / totalOutput) * 10_000.0 : 0d;

            double avgTts = acceptedCount > 0
                ? accepted.Average(r => r.AgentExecutionSeconds + r.QueueAndWaitSeconds + r.HumanReviewAndApprovalSeconds + r.HandoverReworkSeconds)
                : 0d;
            double avgHandover = acceptedCount > 0
                ? accepted.Average(r => r.HandoverReworkSeconds)
                : 0d;

            return new TwoFactorBenchmarkSummary(
                TotalRuns: runs.Count,
                AcceptedCount: acceptedCount,
                TotalCostUsd: totalCost,
                AmortizedCostPerAcceptedUsd: amortizedCost,
                TotalInputTokens: totalInput,
                TotalCachedTokens: totalCached,
                TotalNonCachedTokens: totalNonCached,
                TotalOutputTokens: totalOutput,
                CacheHitRate: cacheHitRate,
                ScorePer10kNonCachedTokens: scorePer10kNonCached,
                ScorePer10kOutputTokens: scorePer10kOutput,
                AverageAcceptedTimeToShipSeconds: avgTts,
                AverageAcceptedHandoverReworkSeconds: avgHandover,
                TechnicalReworkRate: technicalReworkRate);
        }
    }

    private static async Task<(HttpResponseMessage Response, JsonElement Body)> PostCliInvokeAsync(
        HttpClient client,
        object payload,
        IReadOnlyDictionary<string, string>? headers = null)
    {
        string json = JsonSerializer.Serialize(payload, WebJsonOptions);
        using HttpRequestMessage req = new(HttpMethod.Post, ServerConsts.ROUTE_CLI_INVOKE)
        {
            Content = new StringContent(json, Encoding.UTF8, "application/json")
        };
        if (headers is not null)
        {
            foreach ((string k, string v) in headers)
            {
                req.Headers.TryAddWithoutValidation(k, v);
            }
        }
        HttpResponseMessage resp = await client.SendAsync(req);
        string raw = await resp.Content.ReadAsStringAsync();
        using JsonDocument doc = JsonDocument.Parse(raw);
        return (resp, doc.RootElement.Clone());
    }

    private static async Task<ContractTestHost> StartTestHostAsync(string userHome)
    {
        UserBoardConfigStore userStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubContractAdapter()]);
        BoardLogStore globalLogs = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"));
        BoardRepositoryManager manager = new(
            userStore,
            notifier,
            registry,
            new ProcessRunner(),
            globalLogs,
            NullLoggerFactory.Instance);
        manager.InitializeFromStartup(explicitRepoPath: null);

        MultiRepoMcpDispatcher dispatcher = new(
            manager,
            NullLogger<MultiRepoMcpDispatcher>.Instance,
            defaultMcpMode: McpExposureMode.Full);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        builder.Services.ConfigureHttpJsonOptions(o =>
        {
            o.SerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
            o.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });
        builder.Services.AddHttpClient();
        builder.Services.AddSingleton(userStore);
        builder.Services.AddSingleton(notifier);
        builder.Services.AddSingleton(registry);
        builder.Services.AddSingleton(globalLogs);
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(manager.SessionLocalWorkflowService);
        builder.Services.AddSingleton(dispatcher);
        builder.Services.AddSingleton(new AntigravityConnectionStore(Path.Combine(userHome, "ag-conn.json")));
        builder.Services.AddSingleton(sp => new UpdateService(
            userStore,
            manager,
            sp.GetRequiredService<IHttpClientFactory>(),
            new ProcessRunner(),
            notifier,
            NullLogger<UpdateService>.Instance));

        WebApplication app = builder.Build();
        app.MapBoardApi();
        app.MapBoardEventsApi();
        app.MapCheckpointApi();
        app.MapWorkflowApi();
        app.MapExtensionApi();
        app.MapCliApi();
        app.MapMcpEndpoints();

        await app.StartAsync();
        string baseUrl = app.Urls.First();
        HttpClient client = new(new SocketsHttpHandler { UseProxy = false })
        {
            BaseAddress = new Uri(baseUrl),
            Timeout = TimeSpan.FromSeconds(30)
        };
        return new ContractTestHost(app, manager, client);
    }

    [Fact]
    public void ParentAuditIntegrationContract_McpTransport_Wwwroot_Schema_And_NotifierRepoId_Aligned()
    {
        string repoRoot = LocateRepoRoot();

        // 1) McpAppUi/src/mcpTransport.ts 所有 callTool 工具名必须全部命中 McpToolCatalog.UiAllowedToolNames，且不含错误动作名
        string mcpTransport = File.ReadAllText(Path.Combine(repoRoot, "McpAppUi", "src", "mcpTransport.ts"), Encoding.UTF8);
        MatchCollection toolMatches = Regex.Matches(mcpTransport, @"callTool(?:<[^>]+>)?\(\s*'([a-z0-9_]+)'");
        Assert.NotEmpty(toolMatches);
        foreach (Match match in toolMatches)
        {
            string toolName = match.Groups[1].Value;
            Assert.Contains(toolName, McpToolCatalog.UiAllowedToolNames);
        }
        Assert.DoesNotContain("'approve_expand_scope'", mcpTransport, StringComparison.Ordinal);

        // 2) wwwroot 编译产物必须同步包含 #65 Steering 与 #66 Extensions UI
        string wwwAppJs = File.ReadAllText(Path.Combine(repoRoot, "Src", "AgentBoard.Server", "wwwroot", "app.js"), Encoding.UTF8);
        string wwwMcpHtml = File.ReadAllText(Path.Combine(repoRoot, "Src", "AgentBoard.Server", "wwwroot", "mcp-app.html"), Encoding.UTF8);
        string wwwIndexHtml = File.ReadAllText(Path.Combine(repoRoot, "Src", "AgentBoard.Server", "wwwroot", "index.html"), Encoding.UTF8);
        Assert.Contains("detailSteeringSection", wwwAppJs, StringComparison.Ordinal);
        Assert.Contains("extensionModal", wwwAppJs, StringComparison.Ordinal);
        Assert.Contains("extensionModal", wwwIndexHtml, StringComparison.Ordinal);
        Assert.Contains("detailSteeringSection", wwwMcpHtml, StringComparison.Ordinal);
        Assert.Contains("extensionModal", wwwMcpHtml, StringComparison.Ordinal);

        // 3) 离线 CliCapabilitiesCatalog 必须包含 msg steer / msg steering、正确 msg send kind 与 checkpoint 诚实回滚参数
        CliCapabilitiesSchemaResponse schema = CliCapabilitiesCatalog.BuildSchema();
        CliCommandSchemaDescriptor msgSteer = Assert.Single(schema.Commands, c => c.Command.StartsWith("msg steer ", StringComparison.Ordinal));
        Assert.Equal("board_send_message", msgSteer.Tool);
        Assert.True(msgSteer.Parameters.Properties.ContainsKey("live"));
        CliCommandSchemaDescriptor msgSteering = Assert.Single(schema.Commands, c => c.Command.StartsWith("msg steering", StringComparison.Ordinal));
        Assert.Equal("board_list_messages", msgSteering.Tool);
        CliCommandSchemaDescriptor msgSend = Assert.Single(schema.Commands, c => c.Command.StartsWith("msg send", StringComparison.Ordinal));
        Assert.Contains("Notice", msgSend.Parameters.Properties["kind"].Enum!);
        Assert.Contains("Steering", msgSend.Parameters.Properties["kind"].Enum!);
        CliCommandSchemaDescriptor checkpoint = Assert.Single(schema.Commands, c => c.Topic == "checkpoint");
        Assert.True(checkpoint.Parameters.Properties.ContainsKey("force"));
        Assert.True(checkpoint.Parameters.Properties.ContainsKey("expectedWorkspaceFingerprint"));
        Assert.True(checkpoint.Parameters.Properties.ContainsKey("expectedRevision"));

        // 4) BoardChangeNotifier 遗留领域合成事件携带 repoId 后必须进入分仓 recentActivities 环形缓存
        BoardChangeNotifier notifier = new();
        notifier.NotifyChanged("task_storage:42", "repo-alpha");
        IReadOnlyList<BoardActivityEvent> repoActivities = notifier.GetRecentActivities("repo-alpha", 10);
        Assert.Contains(repoActivities, a => a.TaskId == 42 && a.EventKind == "file_written" && a.RepoId == "repo-alpha");
    }

    private static string LocateRepoRoot()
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

        throw new InvalidOperationException($"无法从 {AppContext.BaseDirectory} 向上定位 AgentBoard.sln。");
    }

    private sealed class ContractTestHost(WebApplication app, BoardRepositoryManager manager, HttpClient client) : IAsyncDisposable
    {
        public BoardRepositoryManager Manager { get; } = manager;
        public HttpClient Client { get; } = client;

        public async ValueTask DisposeAsync()
        {
            Client.Dispose();
            await app.StopAsync();
            await app.DisposeAsync();
            await Manager.DisposeAsync();
        }
    }

    private sealed class StubContractAdapter : IHarnessAdapter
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
