using System.Diagnostics;
using System.Security.Cryptography;
using System.Text;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.Json.Serialization;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Extensions;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Extensions;

/// <summary>
/// 声明式受控扩展执行引擎（agentboard.extensions/1）：
/// - list / describe / schema：主仓只读目录 -> 用户目录 -> 内置扩展三层发现与压缩 Schema 投影
/// - plan(command, input, taskId?, ifRevision?)：权限、封闭 Schema、工单乐观修订与受信任 CheckPreset 预检，签发 15 分钟签名计划
/// - run(planId, key)：统一幂等键语义（同键同签名 replayed=true；同键异签名 409 IDEMPOTENCY_KEY_CONFLICT；过期 409 EXTENSION_PLAN_EXPIRED），标准状态机与可核验产物落盘
/// - verify(jobId | key)：独立重读产物文件校验字节长度与 SHA-256
/// </summary>
public sealed class ExtensionExecutionEngine
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        WriteIndented = true,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping,
        Converters = { new JsonStringEnumConverter() }
    };

    private static readonly JsonSerializerOptions CompactJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        WriteIndented = false,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly BoardProjectConfig _config;
    private readonly TaskBoardService _boardService;
    private readonly TaskGovernanceService _governanceService;
    private readonly RepoKnowledgeService _knowledgeService;
    private readonly IProcessRunner _processRunner;
    private readonly BoardChangeNotifier _notifier;
    private readonly SqliteExtensionStore _store;
    private readonly string? _userHomeDirectory;
    private readonly SemaphoreSlim _runGate = new(1, 1);
    private Func<DateTimeOffset> _utcNowProvider;

    public ExtensionExecutionEngine(
        BoardProjectConfig config,
        TaskBoardService boardService,
        TaskGovernanceService governanceService,
        RepoKnowledgeService knowledgeService,
        IProcessRunner processRunner,
        BoardChangeNotifier notifier,
        string? userHomeDirectory = null,
        Func<DateTimeOffset>? utcNowProvider = null)
    {
        _config = config;
        _boardService = boardService;
        _governanceService = governanceService;
        _knowledgeService = knowledgeService;
        _processRunner = processRunner;
        _notifier = notifier;
        _userHomeDirectory = userHomeDirectory;
        _utcNowProvider = utcNowProvider ?? (() => DateTimeOffset.UtcNow);
        _store = new SqliteExtensionStore(config.ResolveDatabasePath());
        _store.Initialize();
    }

    public string RepoId => _config.RepositoryId;

    /// <summary>
    /// 仅供自动化测试注入可控时钟以确定性验证 15 分钟计划过期语义。
    /// </summary>
    internal void SetClockForTesting(Func<DateTimeOffset> utcNowProvider)
    {
        _utcNowProvider = utcNowProvider ?? throw new ArgumentNullException(nameof(utcNowProvider));
    }

    public ExtensionDiscoveryService CreateDiscoveryService() =>
        new(_config.RepositoryRoot, _userHomeDirectory);

    public object ListExtensions(bool includeShadowed = false)
    {
        ExtensionDiscoverySnapshot snapshot = CreateDiscoveryService().Discover();
        IReadOnlyList<DiscoveredExtension> items = includeShadowed ? snapshot.All : snapshot.Active;

        return new
        {
            protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            repoId = _config.RepositoryId,
            count = items.Count,
            extensions = items.Select(ToSummaryPayload).ToList(),
            issues = snapshot.Issues.Select(i => new
            {
                layer = i.Layer.ToString().ToLowerInvariant(),
                sourcePath = i.SourcePath,
                code = i.Code,
                message = i.Message
            }).ToList()
        };
    }

    public object DescribeExtension(string extensionRef)
    {
        DiscoveredExtension ext = CreateDiscoveryService().ResolveRequired(extensionRef);
        return new
        {
            protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            repoId = _config.RepositoryId,
            @ref = ext.Ref,
            id = ext.Id,
            layer = ext.Layer.ToString().ToLowerInvariant(),
            version = ext.Manifest.Version,
            name = ext.Manifest.Name,
            description = ext.Manifest.Description,
            kind = ext.Manifest.Kind,
            permissions = ext.Manifest.Permissions,
            manifestSha256 = ext.ManifestSha256,
            shadowed = ext.Shadowed,
            shadowedByRef = ext.ShadowedByRef,
            commands = ext.Manifest.Commands.Select(c => new
            {
                name = c.Name,
                title = string.IsNullOrWhiteSpace(c.Title) ? c.Name : c.Title,
                description = c.Description,
                handler = c.Handler,
                checkPreset = c.CheckPreset,
                reportFormat = c.ReportFormat,
                requiresTask = c.RequiresTask,
                inputSchema = c.InputSchema
            }).ToList()
        };
    }

    public object GetExtensionSchema(string extensionRef, string? command = null)
    {
        DiscoveredExtension ext = CreateDiscoveryService().ResolveRequired(extensionRef);
        IEnumerable<ExtensionCommandSpec> targetCommands = ext.Manifest.Commands;
        if (!string.IsNullOrWhiteSpace(command))
        {
            ExtensionCommandSpec matched = ResolveCommand(ext.Manifest, command);
            targetCommands = [matched];
        }

        return new
        {
            protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            repoId = _config.RepositoryId,
            @ref = ext.Ref,
            id = ext.Id,
            version = ext.Manifest.Version,
            kind = ext.Manifest.Kind,
            permissions = ext.Manifest.Permissions,
            manifestSha256 = ext.ManifestSha256,
            commands = targetCommands.Select(c => new
            {
                name = c.Name,
                requiresTask = c.RequiresTask,
                checkPreset = c.CheckPreset,
                inputSchema = BoundedExtensionSchemaValidator.BuildCompactSchema(c.InputSchema)
            }).ToList()
        };
    }

    public ExtensionPlanRecord Plan(ExtensionPlanRequest request)
    {
        ArgumentNullException.ThrowIfNull(request);

        DiscoveredExtension ext = CreateDiscoveryService().ResolveRequired(request.ExtensionRef);
        ExtensionCommandSpec cmd = ResolveCommand(ext.Manifest, request.Command);

        // 1. 校验工单绑定与乐观并发修订号
        long? taskRevisionAtPlan = null;
        if (request.IfRevision.HasValue && request.IfRevision.Value <= 0)
        {
            throw ExtensionException.InvalidInput(
                $"ifRevision 必须为正整数，实际收到：{request.IfRevision.Value}。",
                new { ifRevision = request.IfRevision.Value });
        }

        if (cmd.RequiresTask && (request.TaskId is null || request.TaskId.Value <= 0))
        {
            throw ExtensionException.InvalidInput(
                $"命令 '{ext.Ref}/{cmd.Name}' 需要绑定有效工单编号（taskId）。",
                new { extensionRef = ext.Ref, command = cmd.Name });
        }

        if (request.IfRevision.HasValue && (request.TaskId is null || request.TaskId.Value <= 0))
        {
            throw ExtensionException.InvalidInput(
                "指定 ifRevision 时必须同时提供 taskId。",
                new { ifRevision = request.IfRevision.Value });
        }

        if (request.TaskId is > 0)
        {
            TaskItem? task = _boardService.GetTaskDetail(request.TaskId.Value)?.Task;
            if (task is null)
            {
                throw ExtensionException.NotFound($"找不到工单 #{request.TaskId.Value}。", new { taskId = request.TaskId.Value });
            }

            taskRevisionAtPlan = task.Revision;
            if (request.IfRevision.HasValue && task.Revision != request.IfRevision.Value)
            {
                throw ExtensionException.StaleRevision(
                    $"工单 #{task.Id} 当前修订号为 r{task.Revision}，与预期 ifRevision=r{request.IfRevision.Value} 不一致。",
                    new
                    {
                        taskId = task.Id,
                        expectedRevision = request.IfRevision.Value,
                        currentRevision = task.Revision,
                        retryable = false
                    });
            }
        }

        // 2. 校验 check_preset_bridge 仅允许引用主仓受信任 CheckPresets
        if (ext.Manifest.Kind == ExtensionProtocolConsts.KIND_CHECK_PRESET_BRIDGE)
        {
            EnsureTrustedCheckPreset(ext, cmd);
        }

        // 3. 封闭 JSON Schema 校验并补齐默认值
        JsonElement normalizedInput = BoundedExtensionSchemaValidator.ValidateAndNormalizeInput(cmd.InputSchema, request.Input);

        // 4. 计算规范化请求 + 清单 SHA-256 的 64 位 hex 签名与 planId
        string signature = ComputePlanSignature(
            _config.RepositoryId,
            ext.Ref,
            ext.ManifestSha256,
            cmd.Name,
            request.TaskId,
            request.IfRevision,
            normalizedInput);
        string planId = signature;

        DateTimeOffset nowUtc = _utcNowProvider();
        DateTimeOffset expiresAtUtc = nowUtc + ExtensionProtocolConsts.PLAN_TTL;

        string preview = BuildPreviewSummary(ext, cmd, request.TaskId, taskRevisionAtPlan, normalizedInput);
        ExtensionPlanRecord plan = new()
        {
            Protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            PlanId = planId,
            Signature = signature,
            RepoId = _config.RepositoryId,
            ExtensionRef = ext.Ref,
            ExtensionId = ext.Id,
            ExtensionVersion = ext.Manifest.Version,
            ExtensionKind = ext.Manifest.Kind,
            ManifestSha256 = ext.ManifestSha256,
            Command = cmd.Name,
            Permissions = [.. ext.Manifest.Permissions],
            NormalizedInput = normalizedInput,
            TaskId = request.TaskId is > 0 ? request.TaskId : null,
            IfRevision = request.IfRevision,
            TaskRevisionAtPlan = taskRevisionAtPlan,
            PreviewSummary = preview,
            CreatedAtUtc = nowUtc,
            ExpiresAtUtc = expiresAtUtc
        };

        _store.SavePlan(plan);
        return plan;
    }

    public async Task<ExtensionJobRecord> RunAsync(ExtensionRunRequest request, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(request);

        string planId = (request.PlanId ?? string.Empty).Trim();
        string key = (request.Key ?? string.Empty).Trim();
        if (string.IsNullOrWhiteSpace(planId))
        {
            throw ExtensionException.InvalidInput("缺少必填参数 planId。");
        }

        if (!ProtocolConsts.IsValidIdempotencyKey(key))
        {
            throw ExtensionException.InvalidInput(
                $"幂等执行键 '{key}' 格式无效，须满足 {ProtocolConsts.IDEMPOTENCY_KEY_PATTERN}。",
                new { key, pattern = ProtocolConsts.IDEMPOTENCY_KEY_PATTERN });
        }

        await _runGate.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            ExtensionPlanRecord? plan = _store.GetPlan(planId);
            ExtensionJobRecord? existingJob = _store.GetJobByKey(_config.RepositoryId, key);

            if (existingJob is not null)
            {
                bool sameSignature = plan is not null
                    ? string.Equals(plan.Signature, existingJob.PlanSignature, StringComparison.OrdinalIgnoreCase)
                    : string.Equals(planId, existingJob.PlanId, StringComparison.OrdinalIgnoreCase);
                if (sameSignature)
                {
                    existingJob.Replayed = true;
                    existingJob.StateChanged = false;
                    return existingJob;
                }

                throw ExtensionException.KeyConflict(
                    $"幂等执行键 '{key}' 已绑定至其他扩展计划（{existingJob.PlanId}），拒绝用于不同签名的计划 '{planId}'。",
                    new
                    {
                        idempotencyKey = key,
                        existingJobId = existingJob.JobId,
                        existingPlanId = existingJob.PlanId,
                        existingSignature = existingJob.PlanSignature,
                        incomingPlanId = planId,
                        incomingSignature = plan?.Signature,
                        retryable = false
                    });
            }

            if (plan is null)
            {
                throw ExtensionException.NotFound(
                    $"找不到扩展执行计划 '{planId}'，请先调用 plan 生成有效计划。",
                    new { planId });
            }

            DateTimeOffset nowUtc = _utcNowProvider();
            if (plan.ExpiresAtUtc <= nowUtc)
            {
                throw ExtensionException.PlanExpired(
                    $"扩展执行计划 '{planId}' 已于 {plan.ExpiresAtUtc:O} 过期（TTL 15 分钟），请重新执行 plan。",
                    new
                    {
                        planId,
                        createdAtUtc = plan.CreatedAtUtc,
                        expiresAtUtc = plan.ExpiresAtUtc,
                        nowUtc,
                        retryable = false
                    });
            }

            // 重新校验清单完整性（防止 plan 之后主仓扩展清单被篡改）
            DiscoveredExtension ext = CreateDiscoveryService().ResolveRequired(plan.ExtensionRef);
            if (!string.Equals(ext.ManifestSha256, plan.ManifestSha256, StringComparison.OrdinalIgnoreCase))
            {
                throw ExtensionException.PlanExpired(
                    $"扩展 '{ext.Ref}' 的清单摘要已发生变化，原计划 '{planId}' 已失效，请重新执行 plan。",
                    new
                    {
                        planId,
                        expectedManifestSha256 = plan.ManifestSha256,
                        currentManifestSha256 = ext.ManifestSha256,
                        retryable = false
                    });
            }

            ExtensionCommandSpec cmd = ResolveCommand(ext.Manifest, plan.Command);

            // 若计划声明了 ifRevision，执行前复验工单修订号
            if (plan.TaskId is > 0 && plan.IfRevision.HasValue)
            {
                TaskItem? task = _boardService.GetTaskDetail(plan.TaskId.Value)?.Task
                    ?? throw ExtensionException.NotFound($"找不到工单 #{plan.TaskId.Value}。", new { taskId = plan.TaskId.Value });
                if (task.Revision != plan.IfRevision.Value)
                {
                    throw ExtensionException.StaleRevision(
                        $"工单 #{task.Id} 当前修订号为 r{task.Revision}，与计划预期 ifRevision=r{plan.IfRevision.Value} 不一致。",
                        new
                        {
                            taskId = task.Id,
                            expectedRevision = plan.IfRevision.Value,
                            currentRevision = task.Revision,
                            retryable = false
                        });
                }
            }

            string jobId = $"extjob_{Guid.NewGuid():N}";
            List<string> history =
            [
                ExtensionProtocolConsts.STATUS_CHECKING,
                ExtensionProtocolConsts.STATUS_QUEUED,
                ExtensionProtocolConsts.STATUS_RUNNING
            ];

            ExtensionJobRecord job = new()
            {
                Protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
                JobId = jobId,
                PlanId = plan.PlanId,
                PlanSignature = plan.Signature,
                IdempotencyKey = key,
                RepoId = _config.RepositoryId,
                ExtensionRef = ext.Ref,
                ExtensionId = ext.Id,
                Command = cmd.Name,
                TaskId = plan.TaskId,
                Status = ExtensionProtocolConsts.STATUS_RUNNING,
                StatusHistory = history,
                Terminal = false,
                Passed = false,
                StateChanged = true,
                Replayed = false,
                Verified = null,
                CreatedAtUtc = nowUtc
            };

            try
            {
                (object outputObj, string artifactContent, string artifactExt, string contentType, bool executionSucceeded, string summary, string? errorCode, string? errorMessage) =
                    await ExecuteCommandCoreAsync(ext, cmd, plan, cancellationToken).ConfigureAwait(false);

                history.Add(ExtensionProtocolConsts.STATUS_PUBLISHING);
                job.Status = ExtensionProtocolConsts.STATUS_PUBLISHING;

                ExtensionArtifactDescriptor artifact = PublishArtifactAtomically(jobId, cmd.Name, artifactContent, artifactExt, contentType);
                job.Artifacts.Add(artifact);
                job.Output = JsonSerializer.SerializeToElement(outputObj, CompactJsonOptions);
                job.Summary = summary;
                job.ErrorCode = errorCode;
                job.ErrorMessage = errorMessage;

                // 落盘后立即执行独立回读核验
                ExtensionArtifactVerification check = VerifySingleArtifact(artifact);
                if (!check.Verified)
                {
                    job.Status = ExtensionProtocolConsts.STATUS_VERIFICATION_FAILED;
                    history.Add(ExtensionProtocolConsts.STATUS_VERIFICATION_FAILED);
                    job.Terminal = true;
                    job.Passed = false;
                    job.Verified = false;
                    job.ErrorCode = "ARTIFACT_VERIFICATION_FAILED";
                    job.ErrorMessage = check.MismatchReason ?? "产物回读校验失败。";
                }
                else if (executionSucceeded)
                {
                    job.Status = ExtensionProtocolConsts.STATUS_SUCCEEDED;
                    history.Add(ExtensionProtocolConsts.STATUS_SUCCEEDED);
                    job.Terminal = true;
                    job.Passed = true;
                    job.Verified = true;
                }
                else
                {
                    job.Status = ExtensionProtocolConsts.STATUS_FAILED;
                    history.Add(ExtensionProtocolConsts.STATUS_FAILED);
                    job.Terminal = true;
                    job.Passed = false;
                    job.Verified = true;
                }
            }
            catch (OperationCanceledException)
            {
                job.Status = ExtensionProtocolConsts.STATUS_CANCELLED;
                history.Add(ExtensionProtocolConsts.STATUS_CANCELLED);
                job.Terminal = true;
                job.Passed = false;
                job.Verified = false;
                job.Summary = "扩展作业已取消。";
                job.ErrorCode = "CANCELLED";
                job.ErrorMessage = "作业执行被取消。";
            }
            catch (ExtensionException ex)
            {
                job.Status = ExtensionProtocolConsts.STATUS_FAILED;
                history.Add(ExtensionProtocolConsts.STATUS_FAILED);
                job.Terminal = true;
                job.Passed = false;
                job.Verified = false;
                job.Summary = ex.Message;
                job.ErrorCode = ex.Code;
                job.ErrorMessage = ex.Message;
            }
            catch (Exception ex)
            {
                job.Status = ExtensionProtocolConsts.STATUS_FAILED;
                history.Add(ExtensionProtocolConsts.STATUS_FAILED);
                job.Terminal = true;
                job.Passed = false;
                job.Verified = false;
                job.Summary = $"扩展执行异常：{ex.Message}";
                job.ErrorCode = "EXECUTION_ERROR";
                job.ErrorMessage = ex.Message;
            }

            job.CompletedAtUtc = _utcNowProvider();
            _store.SaveJob(job);
            _notifier.PublishActivity(
                new BoardActivityEvent
                {
                    RepoId = _config.RepositoryId,
                    TaskId = job.TaskId,
                    ActorKind = BoardActivityActorKinds.SYSTEM,
                    EventKind = $"extension_job_{job.Status}",
                    TargetType = job.TaskId.HasValue ? BoardActivityTargetTypes.TASK : BoardActivityTargetTypes.FILE,
                    TargetId = job.JobId,
                    Summary = $"扩展 {job.ExtensionRef}/{job.Command} 执行结束（{job.Status}）"
                },
                $"extension_job:{job.JobId}");
            return job;
        }
        finally
        {
            _runGate.Release();
        }
    }

    public ExtensionVerifyResult Verify(string? jobId, string? idempotencyKey)
    {
        ExtensionJobRecord job = ResolveJobRequired(jobId, idempotencyKey);
        List<ExtensionArtifactVerification> checks = [];
        foreach (ExtensionArtifactDescriptor artifact in job.Artifacts)
        {
            checks.Add(VerifySingleArtifact(artifact));
        }

        bool allVerified = checks.Count > 0 && checks.All(c => c.Verified);
        if (job.Verified != allVerified || (!allVerified && job.Status == ExtensionProtocolConsts.STATUS_SUCCEEDED))
        {
            job.Verified = allVerified;
            if (!allVerified && job.Status == ExtensionProtocolConsts.STATUS_SUCCEEDED)
            {
                job.Status = ExtensionProtocolConsts.STATUS_VERIFICATION_FAILED;
                job.Passed = false;
                if (job.StatusHistory.Count == 0 || job.StatusHistory[^1] != ExtensionProtocolConsts.STATUS_VERIFICATION_FAILED)
                {
                    job.StatusHistory.Add(ExtensionProtocolConsts.STATUS_VERIFICATION_FAILED);
                }
            }

            _store.SaveJob(job);
        }

        int failedCount = checks.Count(c => !c.Verified);
        string summary = checks.Count == 0
            ? "该作业未产出可核验的产物文件。"
            : allVerified
                ? $"独立回读核验通过：全部 {checks.Count} 项产物字节长度与 SHA-256 完全一致。"
                : $"独立回读核验失败：{failedCount}/{checks.Count} 项产物缺失或 SHA-256/字节长度不匹配。";

        return new ExtensionVerifyResult
        {
            Protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            JobId = job.JobId,
            IdempotencyKey = job.IdempotencyKey,
            ExtensionRef = job.ExtensionRef,
            Command = job.Command,
            Status = job.Status,
            Verified = allVerified,
            Summary = summary,
            Artifacts = checks,
            VerifiedAtUtc = _utcNowProvider()
        };
    }

    public ExtensionJobRecord GetJob(string? jobId, string? idempotencyKey) =>
        ResolveJobRequired(jobId, idempotencyKey);

    public IReadOnlyList<ExtensionJobRecord> ListJobs(string? extensionRef = null, long? taskId = null, int limit = 30) =>
        _store.ListJobs(_config.RepositoryId, extensionRef, taskId, limit);

    private ExtensionJobRecord ResolveJobRequired(string? jobId, string? idempotencyKey)
    {
        ExtensionJobRecord? job = null;
        if (!string.IsNullOrWhiteSpace(jobId))
        {
            job = _store.GetJobById(jobId.Trim());
        }
        else if (!string.IsNullOrWhiteSpace(idempotencyKey))
        {
            job = _store.GetJobByKey(_config.RepositoryId, idempotencyKey.Trim());
        }
        else
        {
            throw ExtensionException.InvalidInput("请提供 jobId 或 key（幂等执行键）。");
        }

        if (job is null)
        {
            throw ExtensionException.NotFound(
                !string.IsNullOrWhiteSpace(jobId)
                    ? $"找不到扩展作业 '{jobId.Trim()}'。"
                    : $"找不到幂等键为 '{idempotencyKey?.Trim()}' 的扩展作业。",
                new { jobId, key = idempotencyKey });
        }

        return job;
    }

    private async Task<(object Output, string ArtifactContent, string ArtifactExt, string ContentType, bool Succeeded, string Summary, string? ErrorCode, string? ErrorMessage)>
        ExecuteCommandCoreAsync(
            DiscoveredExtension ext,
            ExtensionCommandSpec cmd,
            ExtensionPlanRecord plan,
            CancellationToken cancellationToken)
    {
        return cmd.Handler switch
        {
            ExtensionProtocolConsts.HANDLER_REPO_HEALTH_AUDIT => ExecuteRepoHealthAudit(ext, cmd, plan),
            ExtensionProtocolConsts.HANDLER_DELIVERY_MANIFEST => ExecuteDeliveryManifest(ext, cmd, plan),
            ExtensionProtocolConsts.HANDLER_TASK_DELIVERY_SUMMARY => ExecuteTaskDeliverySummary(ext, cmd, plan),
            ExtensionProtocolConsts.HANDLER_CHECK_PRESET => await ExecuteCheckPresetBridgeAsync(ext, cmd, plan, cancellationToken).ConfigureAwait(false),
            ExtensionProtocolConsts.HANDLER_REPORT_EXPORT => ExecuteGenericReportExport(ext, cmd, plan),
            _ => throw ExtensionException.Forbidden($"不支持的扩展处理器 '{cmd.Handler}'。")
        };
    }

    private (object Output, string ArtifactContent, string ArtifactExt, string ContentType, bool Succeeded, string Summary, string? ErrorCode, string? ErrorMessage)
        ExecuteRepoHealthAudit(DiscoveredExtension ext, ExtensionCommandSpec cmd, ExtensionPlanRecord plan)
    {
        HashSet<string> perms = new(ext.Manifest.Permissions, StringComparer.Ordinal);
        string focus = GetStringProp(plan.NormalizedInput, "focus") ?? "all";
        bool includeArchived = GetBoolProp(plan.NormalizedInput, "includeArchived") ?? false;
        int maxItems = GetIntProp(plan.NormalizedInput, "maxItems") ?? 50;
        string format = (GetStringProp(plan.NormalizedInput, "format") ?? cmd.ReportFormat ?? "json").ToLowerInvariant();

        IReadOnlyList<TaskItem> tasks = perms.Contains(ExtensionProtocolConsts.PERM_TASKS_READ)
            ? _boardService.ListTasks(new TaskFilterQuery { IncludeArchived = includeArchived, FilterTerminalOnly = false })
            : [];

        Dictionary<string, int> statusCounts = tasks
            .GroupBy(t => t.Status.ToString())
            .OrderBy(g => g.Key, StringComparer.Ordinal)
            .ToDictionary(g => g.Key, g => g.Count(), StringComparer.Ordinal);

        List<object> blockedTasks = focus is "all" or "blocked"
            ? tasks.Where(t => t.Status == Enum_TaskStatus.Blocked)
                .Take(maxItems)
                .Select(t => (object)new { id = t.Id, title = t.Title, revision = t.Revision, lastError = t.LastError })
                .ToList()
            : [];

        List<object> pendingExpandTasks = [];
        if (focus is "all" or "governance" && perms.Contains(ExtensionProtocolConsts.PERM_GOVERNANCE_READ))
        {
            foreach (TaskItem t in tasks.Where(x => !TaskStateMachine.IsTerminal(x.Status)).Take(maxItems))
            {
                TaskGovernanceDetail gov = _governanceService.GetGovernanceDetail(t.Id);
                int pending = gov.ScopeRevisions.Count(r => r.Status == Enum_ScopeRevisionStatus.Pending);
                if (pending > 0)
                {
                    pendingExpandTasks.Add(new { id = t.Id, title = t.Title, revision = t.Revision, pendingScopeRevisions = pending });
                }
            }
        }

        int lessonCount = 0;
        List<object> recentLessons = [];
        if (focus is "all" or "knowledge" && perms.Contains(ExtensionProtocolConsts.PERM_KNOWLEDGE_READ))
        {
            IReadOnlyList<RepoLesson> lessons = _knowledgeService.ListLessons(limit: maxItems);
            lessonCount = lessons.Count;
            recentLessons = lessons.Take(maxItems)
                .Select(l => (object)new { id = l.Id, title = l.Title, category = l.Category })
                .ToList();
        }

        object report = new
        {
            protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            extension = ext.Ref,
            command = cmd.Name,
            repoId = _config.RepositoryId,
            repoName = _config.RepositoryName,
            focus,
            generatedAtUtc = _utcNowProvider(),
            totalTasks = tasks.Count,
            statusCounts,
            blockedCount = blockedTasks.Count,
            blockedTasks,
            pendingScopeExpansionCount = pendingExpandTasks.Count,
            pendingScopeExpansions = pendingExpandTasks,
            lessonCount,
            recentLessons
        };

        string summary = $"仓库健康度审计完成：共 {tasks.Count} 条工单，阻塞 {blockedTasks.Count} 条，待审扩范围 {pendingExpandTasks.Count} 条，经验条目 {lessonCount} 条。";
        if (format == "markdown")
        {
            StringBuilder md = new();
            md.AppendLine($"# 仓库健康度只读审计 — {_config.RepositoryName}");
            md.AppendLine();
            md.AppendLine($"- **仓库**：`{_config.RepositoryId}`");
            md.AppendLine($"- **聚焦维度**：`{focus}`");
            md.AppendLine($"- **工单总数**：{tasks.Count}");
            md.AppendLine($"- **阻塞工单**：{blockedTasks.Count}");
            md.AppendLine($"- **待审扩范围**：{pendingExpandTasks.Count}");
            md.AppendLine($"- **经验库条目**：{lessonCount}");
            md.AppendLine();
            md.AppendLine("## 状态分布");
            foreach (KeyValuePair<string, int> kv in statusCounts)
            {
                md.AppendLine($"- {kv.Key}: {kv.Value}");
            }

            return (report, md.ToString(), ".md", "text/markdown", true, summary, null, null);
        }

        return (report, JsonSerializer.Serialize(report, JsonOptions), ".json", "application/json", true, summary, null, null);
    }

    private (object Output, string ArtifactContent, string ArtifactExt, string ContentType, bool Succeeded, string Summary, string? ErrorCode, string? ErrorMessage)
        ExecuteDeliveryManifest(DiscoveredExtension ext, ExtensionCommandSpec cmd, ExtensionPlanRecord plan)
    {
        HashSet<string> perms = new(ext.Manifest.Permissions, StringComparer.Ordinal);
        if (!perms.Contains(ExtensionProtocolConsts.PERM_TASKS_READ))
        {
            throw ExtensionException.Forbidden(
                $"扩展 '{ext.Ref}' 未声明所需权限 '{ExtensionProtocolConsts.PERM_TASKS_READ}'。",
                new { extensionRef = ext.Ref, requiredPermission = ExtensionProtocolConsts.PERM_TASKS_READ });
        }

        string statusFilter = GetStringProp(plan.NormalizedInput, "statusFilter") ?? "all";
        bool includeGovernance = GetBoolProp(plan.NormalizedInput, "includeGovernance") ?? true;
        bool includeSubtasks = GetBoolProp(plan.NormalizedInput, "includeSubtasks") ?? true;
        int maxTasks = GetIntProp(plan.NormalizedInput, "maxTasks") ?? 100;
        string format = (GetStringProp(plan.NormalizedInput, "format") ?? cmd.ReportFormat ?? "json").ToLowerInvariant();

        IEnumerable<TaskItem> query = _boardService.ListTasks(new TaskFilterQuery { IncludeArchived = false, FilterTerminalOnly = false });
        if (!includeSubtasks)
        {
            query = query.Where(t => !t.ParentTaskId.HasValue);
        }

        query = statusFilter switch
        {
            "done" => query.Where(t => t.Status == Enum_TaskStatus.Done),
            "active" => query.Where(t => !TaskStateMachine.IsTerminal(t.Status) && t.Status != Enum_TaskStatus.Draft),
            "blocked" => query.Where(t => t.Status == Enum_TaskStatus.Blocked),
            _ => query
        };

        List<TaskItem> selected = query.OrderByDescending(t => t.Id).Take(maxTasks).ToList();
        List<object> entries = [];
        foreach (TaskItem t in selected)
        {
            string? latestReview = null;
            int? scopeRevision = null;
            if (includeGovernance && perms.Contains(ExtensionProtocolConsts.PERM_GOVERNANCE_READ))
            {
                TaskGovernanceDetail gov = _governanceService.GetGovernanceDetail(t.Id);
                latestReview = gov.LatestReview?.Verdict.ToString();
                scopeRevision = t.CurrentScopeRevision;
            }

            entries.Add(new
            {
                id = t.Id,
                parentTaskId = t.ParentTaskId,
                revision = t.Revision,
                title = t.Title,
                status = t.Status.ToString(),
                executionMode = t.ExecutionMode.ToString(),
                mergedCommitHash = t.MergedCommitHash,
                deliveredBranchHash = t.DeliveredBranchHash,
                scopeRevision,
                latestReviewVerdict = latestReview
            });
        }

        object manifest = new
        {
            protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            extension = ext.Ref,
            command = cmd.Name,
            repoId = _config.RepositoryId,
            repoName = _config.RepositoryName,
            statusFilter,
            generatedAtUtc = _utcNowProvider(),
            count = entries.Count,
            tasks = entries
        };

        string summary = $"已导出 {entries.Count} 条工单交付清单（筛选={statusFilter}，格式={format}）。";
        if (format == "markdown")
        {
            StringBuilder md = new();
            md.AppendLine($"# 交付清单 — {_config.RepositoryName}");
            md.AppendLine();
            md.AppendLine($"| # | 修订 | 状态 | 标题 | 审阅结论 |");
            md.AppendLine("| --- | --- | --- | --- | --- |");
            foreach (TaskItem t in selected)
            {
                string review = includeGovernance && perms.Contains(ExtensionProtocolConsts.PERM_GOVERNANCE_READ)
                    ? (_governanceService.GetGovernanceDetail(t.Id).LatestReview?.Verdict.ToString() ?? "-")
                    : "-";
                md.AppendLine($"| #{t.Id} | r{t.Revision} | {t.Status} | {t.Title.Replace("|", "\\|")} | {review} |");
            }

            return (manifest, md.ToString(), ".md", "text/markdown", true, summary, null, null);
        }

        return (manifest, JsonSerializer.Serialize(manifest, JsonOptions), ".json", "application/json", true, summary, null, null);
    }

    private (object Output, string ArtifactContent, string ArtifactExt, string ContentType, bool Succeeded, string Summary, string? ErrorCode, string? ErrorMessage)
        ExecuteTaskDeliverySummary(DiscoveredExtension ext, ExtensionCommandSpec cmd, ExtensionPlanRecord plan)
    {
        HashSet<string> perms = new(ext.Manifest.Permissions, StringComparer.Ordinal);
        if (!perms.Contains(ExtensionProtocolConsts.PERM_TASKS_READ))
        {
            throw ExtensionException.Forbidden(
                $"扩展 '{ext.Ref}' 未声明所需权限 '{ExtensionProtocolConsts.PERM_TASKS_READ}'。",
                new { extensionRef = ext.Ref, requiredPermission = ExtensionProtocolConsts.PERM_TASKS_READ });
        }

        if (plan.TaskId is null || plan.TaskId.Value <= 0)
        {
            throw ExtensionException.InvalidInput("task-summary 命令需要有效 taskId。");
        }

        var detail = _boardService.GetTaskDetail(plan.TaskId.Value);
        if (detail is null)
        {
            throw ExtensionException.NotFound($"找不到工单 #{plan.TaskId.Value}。");
        }

        TaskItem task = detail.Task;
        bool includeGovernance = GetBoolProp(plan.NormalizedInput, "includeGovernance") ?? true;
        string format = (GetStringProp(plan.NormalizedInput, "format") ?? cmd.ReportFormat ?? "markdown").ToLowerInvariant();
        TaskGovernanceDetail? gov = includeGovernance && perms.Contains(ExtensionProtocolConsts.PERM_GOVERNANCE_READ)
            ? _governanceService.GetGovernanceDetail(task.Id)
            : null;

        object output = new
        {
            protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            extension = ext.Ref,
            command = cmd.Name,
            repoId = _config.RepositoryId,
            taskId = task.Id,
            revision = task.Revision,
            title = task.Title,
            status = task.Status.ToString(),
            executionMode = task.ExecutionMode.ToString(),
            branchName = task.BranchName,
            mergedCommitHash = task.MergedCommitHash,
            completionSummary = task.CompletionSummary,
            allowedScopes = task.AllowedScopes,
            latestReviewVerdict = gov?.LatestReview?.Verdict.ToString(),
            latestReviewer = gov?.LatestReview?.Reviewer,
            latestReviewFindings = gov?.LatestReview?.Findings
        };

        string summary = $"已导出工单 #{task.Id}（r{task.Revision}）交付摘要。";
        if (format == "json")
        {
            return (output, JsonSerializer.Serialize(output, JsonOptions), ".json", "application/json", true, summary, null, null);
        }

        StringBuilder md = new();
        md.AppendLine($"# 工单 #{task.Id} 交付摘要：{task.Title}");
        md.AppendLine();
        md.AppendLine($"- **状态**：{task.Status}（修订 r{task.Revision}）");
        md.AppendLine($"- **执行模式**：{task.ExecutionMode}");
        if (!string.IsNullOrWhiteSpace(task.MergedCommitHash))
        {
            md.AppendLine($"- **合入提交**：`{task.MergedCommitHash}`");
        }
        if (gov?.LatestReview is not null)
        {
            md.AppendLine($"- **最新审阅**：{gov.LatestReview.Verdict}（{gov.LatestReview.Reviewer}）");
        }
        if (!string.IsNullOrWhiteSpace(task.CompletionSummary))
        {
            md.AppendLine();
            md.AppendLine("## 交付说明");
            md.AppendLine(task.CompletionSummary);
        }

        return (output, md.ToString(), ".md", "text/markdown", true, summary, null, null);
    }

    private async Task<(object Output, string ArtifactContent, string ArtifactExt, string ContentType, bool Succeeded, string Summary, string? ErrorCode, string? ErrorMessage)>
        ExecuteCheckPresetBridgeAsync(
            DiscoveredExtension ext,
            ExtensionCommandSpec cmd,
            ExtensionPlanRecord plan,
            CancellationToken cancellationToken)
    {
        WorkflowCheckPresetConfig preset = EnsureTrustedCheckPreset(ext, cmd);
        string workingDir = Path.GetFullPath(_config.RepositoryRoot);

        if (!string.IsNullOrWhiteSpace(preset.WorkingDirectory))
        {
            if (!WorkflowLibraryStore.TryResolveSandboxedPath(workingDir, preset.WorkingDirectory, out string? resolvedWorkDir, out string? dirErr)
                || resolvedWorkDir is null
                || !WorkflowLibraryStore.EnsureNoSymlinkEscape(workingDir, resolvedWorkDir, out dirErr))
            {
                throw ExtensionException.Forbidden(
                    dirErr ?? $"受信任 CheckPreset '{cmd.CheckPreset}' 的 workingDirectory 越出主仓根目录。",
                    new { checkPreset = cmd.CheckPreset });
            }

            workingDir = resolvedWorkDir;
        }

        int timeoutSeconds = Math.Clamp(preset.TimeoutSeconds ?? 120, 1, 1800);
        TimeSpan timeout = TimeSpan.FromSeconds(timeoutSeconds);

        Stopwatch sw = Stopwatch.StartNew();
        CommandExecutionResult cmdResult = !string.IsNullOrWhiteSpace(preset.Executable)
            ? await _processRunner.RunAsync(preset.Executable, preset.Args ?? [], workingDir, timeout, cancellationToken).ConfigureAwait(false)
            : await _processRunner.RunShellCommandAsync(preset.Command!, workingDir, timeout, cancellationToken).ConfigureAwait(false);
        sw.Stop();

        bool succeeded = cmdResult.Succeeded;
        object output = new
        {
            protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            extension = ext.Ref,
            command = cmd.Name,
            checkPreset = cmd.CheckPreset,
            exitCode = cmdResult.ExitCode,
            succeeded,
            durationMs = sw.ElapsedMilliseconds,
            output = Truncate(cmdResult.CombinedOutput, 24_000)
        };

        string summary = succeeded
            ? $"受信任预设 '{cmd.CheckPreset}' 执行通过（exitCode=0，耗时 {sw.ElapsedMilliseconds}ms）。"
            : $"受信任预设 '{cmd.CheckPreset}' 执行失败（exitCode={cmdResult.ExitCode}）。";

        return (
            output,
            JsonSerializer.Serialize(output, JsonOptions),
            ".json",
            "application/json",
            succeeded,
            summary,
            succeeded ? null : "CHECK_PRESET_FAILED",
            succeeded ? null : summary);
    }

    private (object Output, string ArtifactContent, string ArtifactExt, string ContentType, bool Succeeded, string Summary, string? ErrorCode, string? ErrorMessage)
        ExecuteGenericReportExport(DiscoveredExtension ext, ExtensionCommandSpec cmd, ExtensionPlanRecord plan)
    {
        HashSet<string> perms = new(ext.Manifest.Permissions, StringComparer.Ordinal);
        string format = (GetStringProp(plan.NormalizedInput, "format") ?? cmd.ReportFormat ?? "json").ToLowerInvariant();
        int taskCount = perms.Contains(ExtensionProtocolConsts.PERM_TASKS_READ)
            ? _boardService.ListTasks(new TaskFilterQuery { IncludeArchived = false, FilterTerminalOnly = false }).Count
            : 0;
        int lessonCount = perms.Contains(ExtensionProtocolConsts.PERM_KNOWLEDGE_READ)
            ? _knowledgeService.ListLessons(limit: 500).Count
            : 0;

        object output = new
        {
            protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            extension = ext.Ref,
            command = cmd.Name,
            repoId = _config.RepositoryId,
            input = plan.NormalizedInput,
            taskCount,
            lessonCount,
            generatedAtUtc = _utcNowProvider()
        };

        string summary = $"扩展报告 '{ext.Ref}/{cmd.Name}' 导出完成。";
        if (format == "markdown")
        {
            string md = $"# {ext.Manifest.Name} — {cmd.Name}\n\n- 仓库：`{_config.RepositoryId}`\n- 工单数：{taskCount}\n- 经验数：{lessonCount}\n";
            return (output, md, ".md", "text/markdown", true, summary, null, null);
        }

        return (output, JsonSerializer.Serialize(output, JsonOptions), ".json", "application/json", true, summary, null, null);
    }

    private WorkflowCheckPresetConfig EnsureTrustedCheckPreset(DiscoveredExtension ext, ExtensionCommandSpec cmd)
    {
        if (!ext.Manifest.Permissions.Contains(ExtensionProtocolConsts.PERM_CHECK_PRESET_INVOKE, StringComparer.Ordinal))
        {
            throw ExtensionException.Forbidden(
                $"扩展 '{ext.Ref}' 未声明权限 '{ExtensionProtocolConsts.PERM_CHECK_PRESET_INVOKE}'。",
                new { extensionRef = ext.Ref });
        }

        if (string.IsNullOrWhiteSpace(cmd.CheckPreset) ||
            !_config.TryGetCheckPreset(cmd.CheckPreset, out WorkflowCheckPresetConfig? preset) ||
            preset is null)
        {
            throw ExtensionException.Forbidden(
                $"主仓受信任 CheckPresets 中不存在预设 '{cmd.CheckPreset}'，拒绝执行未登记本机命令。",
                new
                {
                    extensionRef = ext.Ref,
                    command = cmd.Name,
                    checkPreset = cmd.CheckPreset,
                    availablePresets = _config.CheckPresets.Keys.OrderBy(k => k, StringComparer.OrdinalIgnoreCase).ToArray()
                });
        }

        if (string.IsNullOrWhiteSpace(preset.Executable) && string.IsNullOrWhiteSpace(preset.Command))
        {
            throw ExtensionException.Forbidden(
                $"受信任 CheckPreset '{cmd.CheckPreset}' 未配置可执行目标。",
                new { checkPreset = cmd.CheckPreset });
        }

        return preset;
    }

    private ExtensionArtifactDescriptor PublishArtifactAtomically(
        string jobId,
        string commandName,
        string content,
        string fileExtension,
        string contentType)
    {
        string jobsRoot = Path.GetFullPath(Path.Combine(_config.ResolveDataDirectoryPath(), "extensions", "jobs"));
        string jobDir = Path.Combine(jobsRoot, jobId);
        Directory.CreateDirectory(jobDir);

        string safeCmd = SanitizeFileToken(commandName);
        string fileName = $"{safeCmd}-output{fileExtension}";
        string finalPath = Path.Combine(jobDir, fileName);
        string tmpPath = finalPath + $".{Guid.NewGuid():N}.tmp";

        byte[] bytes = new UTF8Encoding(encoderShouldEmitUTF8Identifier: false).GetBytes(content);
        File.WriteAllBytes(tmpPath, bytes);
        File.Move(tmpPath, finalPath, overwrite: true);

        string sha256 = Convert.ToHexString(SHA256.HashData(bytes)).ToLowerInvariant();
        string relativePath = Path.GetRelativePath(_config.ResolveDataDirectoryPath(), finalPath).Replace('\\', '/');

        return new ExtensionArtifactDescriptor
        {
            Path = finalPath,
            RelativePath = relativePath,
            Size = bytes.LongLength,
            Sha256 = sha256,
            ContentType = contentType
        };
    }

    private static ExtensionArtifactVerification VerifySingleArtifact(ExtensionArtifactDescriptor artifact)
    {
        if (string.IsNullOrWhiteSpace(artifact.Path) || !File.Exists(artifact.Path))
        {
            return new ExtensionArtifactVerification
            {
                Path = artifact.Path,
                RelativePath = artifact.RelativePath,
                Exists = false,
                ExpectedSize = artifact.Size,
                ActualSize = null,
                ExpectedSha256 = artifact.Sha256,
                ActualSha256 = null,
                Verified = false,
                MismatchReason = "file_missing"
            };
        }

        byte[] bytes = File.ReadAllBytes(artifact.Path);
        long actualSize = bytes.LongLength;
        string actualSha = Convert.ToHexString(SHA256.HashData(bytes)).ToLowerInvariant();

        bool sizeMatch = actualSize == artifact.Size;
        bool shaMatch = string.Equals(actualSha, artifact.Sha256, StringComparison.OrdinalIgnoreCase);
        bool verified = sizeMatch && shaMatch;

        string? mismatchReason = verified
            ? null
            : (!sizeMatch && !shaMatch ? "size_and_sha256_mismatch" : (!sizeMatch ? "size_mismatch" : "sha256_mismatch"));

        return new ExtensionArtifactVerification
        {
            Path = artifact.Path,
            RelativePath = artifact.RelativePath,
            Exists = true,
            ExpectedSize = artifact.Size,
            ActualSize = actualSize,
            ExpectedSha256 = artifact.Sha256,
            ActualSha256 = actualSha,
            Verified = verified,
            MismatchReason = mismatchReason
        };
    }

    private static ExtensionCommandSpec ResolveCommand(ExtensionManifest manifest, string commandName)
    {
        if (string.IsNullOrWhiteSpace(commandName))
        {
            throw ExtensionException.InvalidInput("缺少必填参数 command。");
        }

        string trimmed = commandName.Trim();
        ExtensionCommandSpec? cmd = manifest.Commands.FirstOrDefault(c =>
            string.Equals(c.Name, trimmed, StringComparison.Ordinal));
        if (cmd is null)
        {
            throw ExtensionException.NotFound(
                $"扩展 '{manifest.Id}' 中不存在命令 '{trimmed}'。",
                new
                {
                    extensionId = manifest.Id,
                    command = trimmed,
                    availableCommands = manifest.Commands.Select(c => c.Name).ToArray()
                });
        }

        return cmd;
    }

    private static string ComputePlanSignature(
        string repoId,
        string extensionRef,
        string manifestSha256,
        string command,
        long? taskId,
        long? ifRevision,
        JsonElement normalizedInput)
    {
        JsonObject payload = new()
        {
            ["protocol"] = ExtensionProtocolConsts.PROTOCOL_VERSION,
            ["repoId"] = repoId,
            ["extensionRef"] = extensionRef,
            ["manifestSha256"] = manifestSha256,
            ["command"] = command,
            ["taskId"] = taskId is > 0 ? taskId.Value : null,
            ["ifRevision"] = ifRevision,
            ["input"] = JsonNode.Parse(normalizedInput.GetRawText())
        };
        using JsonDocument doc = JsonDocument.Parse(payload.ToJsonString());
        return CanonicalJsonHasher.ComputeCanonicalSha256(doc.RootElement);
    }

    private static string BuildPreviewSummary(
        DiscoveredExtension ext,
        ExtensionCommandSpec cmd,
        long? taskId,
        long? taskRevision,
        JsonElement normalizedInput)
    {
        string target = taskId is > 0 ? $"（工单 #{taskId.Value} r{taskRevision}）" : string.Empty;
        string presetNote = !string.IsNullOrWhiteSpace(cmd.CheckPreset) ? $" [预设: {cmd.CheckPreset}]" : string.Empty;
        return $"预检通过：{ext.Ref}/{cmd.Name}{target}{presetNote} | 权限：{string.Join(", ", ext.Manifest.Permissions)} | 规范化参数：{normalizedInput.GetRawText()}";
    }

    private static object ToSummaryPayload(DiscoveredExtension ext) => new
    {
        @ref = ext.Ref,
        id = ext.Id,
        layer = ext.Layer.ToString().ToLowerInvariant(),
        version = ext.Manifest.Version,
        name = ext.Manifest.Name,
        description = ext.Manifest.Description,
        kind = ext.Manifest.Kind,
        permissions = ext.Manifest.Permissions,
        manifestSha256 = ext.ManifestSha256,
        shadowed = ext.Shadowed,
        shadowedByRef = ext.ShadowedByRef,
        commands = ext.Manifest.Commands.Select(c => new
        {
            name = c.Name,
            title = string.IsNullOrWhiteSpace(c.Title) ? c.Name : c.Title,
            description = c.Description,
            requiresTask = c.RequiresTask,
            checkPreset = c.CheckPreset,
            reportFormat = c.ReportFormat,
            inputSchema = c.InputSchema
        }).ToList()
    };

    private static string? GetStringProp(JsonElement obj, string name) =>
        obj.ValueKind == JsonValueKind.Object && obj.TryGetProperty(name, out JsonElement el) && el.ValueKind == JsonValueKind.String
            ? el.GetString()
            : null;

    private static bool? GetBoolProp(JsonElement obj, string name) =>
        obj.ValueKind == JsonValueKind.Object && obj.TryGetProperty(name, out JsonElement el) && el.ValueKind is JsonValueKind.True or JsonValueKind.False
            ? el.GetBoolean()
            : null;

    private static int? GetIntProp(JsonElement obj, string name) =>
        obj.ValueKind == JsonValueKind.Object && obj.TryGetProperty(name, out JsonElement el) && el.ValueKind == JsonValueKind.Number && el.TryGetInt32(out int val)
            ? val
            : null;

    private static string SanitizeFileToken(string raw)
    {
        StringBuilder sb = new();
        foreach (char c in raw)
        {
            sb.Append(char.IsLetterOrDigit(c) || c is '-' or '_' ? c : '_');
        }

        return sb.Length == 0 ? "ext" : sb.ToString();
    }

    private static string Truncate(string? value, int maxChars)
    {
        if (string.IsNullOrEmpty(value) || value.Length <= maxChars)
        {
            return value ?? string.Empty;
        }

        return value[..maxChars] + "...(truncated)";
    }
}
