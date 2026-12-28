using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

public sealed class SubmitWorkflowDraftRequest
{
    public WorkflowDraftAssetKind AssetKind { get; init; } = WorkflowDraftAssetKind.Brick;
    public string BareId { get; init; } = string.Empty;
    public string ContentText { get; init; } = string.Empty;
    public long? SourceTaskId { get; init; }
    public string? SourceRunId { get; init; }
    public string? RepoId { get; init; }
    /// <summary>
    /// 可选仓外审阅镜像根目录（例如 <c>~/.agentboard/delegations/&lt;wfdId&gt;/artifacts</c>）。
    /// 未提供时优先使用工单仓外存储空间（<c>task-storage/task-&lt;id&gt;/drafts/</c>），绝不写入任务 Worktree。
    /// </summary>
    public string? OutOfRepoMirrorRootDir { get; init; }
}

public sealed record WorkflowDraftSubmissionResult(
    WorkflowDraftAssetRecord Draft,
    string? MirrorFilePath,
    string? PromotedTargetRef = null,
    string? SavedFilePath = null);

public sealed record WorkflowDraftTrialVerificationResult(
    bool Approved,
    string? ErrorCode,
    string? Reason,
    WorkflowDraftAssetRecord? Draft);

public sealed record PromoteWorkflowDraftResult(
    WorkflowDraftAssetRecord Draft,
    string PromotedTargetRef,
    string? SavedFilePath);

/// <summary>
/// 仓外工作流草稿资产（Brick / CheckPresetProposal）管理与轻量独立审批服务：
/// - 提交时自动拦截 <c>verify(mode: command)</c>，持久化至 SQLite 表 <c>WorkflowDraftAssets</c>，
///   并将只读审阅副本镜像至工单仓外存储目录，严禁写入任务 Worktree 或静默修改主仓配置；
/// - 轻量独立审批（绑定 <c>ContentSha256</c>）放行试用，或晋升落盘至 <c>repo:bricks/&lt;id&gt;</c> / <c>global:bricks/&lt;id&gt;</c> / 主仓 <c>.agentboard.json</c>。
/// </summary>
public sealed partial class WorkflowDraftService
{
    public const string BrickSubdirPrefix = "bricks/";
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);
    private static readonly JsonSerializerOptions PresetJsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        WriteIndented = true
    };

    private readonly IWorkflowDraftRepository _repository;
    private readonly WorkflowLibraryStore _libraryStore;
    private readonly BoardProjectConfig _config;
    private readonly TaskStorageService? _taskStorageService;
    private readonly BoardChangeNotifier? _notifier;
    private readonly string? _defaultRepoId;

    public WorkflowDraftService(
        IWorkflowDraftRepository repository,
        WorkflowLibraryStore libraryStore,
        BoardProjectConfig config,
        TaskStorageService? taskStorageService = null,
        BoardChangeNotifier? notifier = null,
        string? defaultRepoId = null)
    {
        _repository = repository ?? throw new ArgumentNullException(nameof(repository));
        _libraryStore = libraryStore ?? throw new ArgumentNullException(nameof(libraryStore));
        _config = config ?? throw new ArgumentNullException(nameof(config));
        _taskStorageService = taskStorageService;
        _notifier = notifier;
        _defaultRepoId = string.IsNullOrWhiteSpace(defaultRepoId)
            ? (string.IsNullOrWhiteSpace(config.RepositoryId) ? null : config.RepositoryId.Trim())
            : defaultRepoId.Trim();
    }

    public WorkflowDraftSubmissionResult SubmitDraft(SubmitWorkflowDraftRequest request)
    {
        ArgumentNullException.ThrowIfNull(request);

        if (string.IsNullOrWhiteSpace(request.ContentText))
        {
            throw new GovernanceGateException(
                "DRAFT_CONTENT_EMPTY",
                request.SourceTaskId ?? 0,
                "草稿内容不能为空。");
        }

        if (Encoding.UTF8.GetByteCount(request.ContentText) > WorkflowLimits.MaxYamlBytes)
        {
            throw new GovernanceGateException(
                "DRAFT_CONTENT_TOO_LARGE",
                request.SourceTaskId ?? 0,
                $"草稿内容超出体积上限（{WorkflowLimits.MaxYamlBytes} 字节）。");
        }

        string normalizedBareId = request.AssetKind switch
        {
            WorkflowDraftAssetKind.Brick => ValidateAndNormalizeBrickDraft(request.BareId, request.ContentText, request.SourceTaskId ?? 0),
            WorkflowDraftAssetKind.CheckPresetProposal => ValidateAndNormalizeCheckPresetDraft(request.BareId, request.ContentText, request.SourceTaskId ?? 0),
            _ => throw new ArgumentOutOfRangeException(nameof(request.AssetKind), $"不支持的草稿资产类型：{request.AssetKind}。")
        };

        string draftId = "wdr_" + WorkflowIdGenerator.NewUlidLower();
        string sha256 = WorkflowCompiler.ComputeSha256(request.ContentText);
        string? repoId = !string.IsNullOrWhiteSpace(request.RepoId) ? request.RepoId.Trim() : _defaultRepoId;

        WorkflowDraftAssetRecord record = new()
        {
            DraftId = draftId,
            RepoId = repoId,
            AssetKind = request.AssetKind,
            BareId = normalizedBareId,
            SourceTaskId = request.SourceTaskId is > 0 ? request.SourceTaskId : null,
            SourceRunId = string.IsNullOrWhiteSpace(request.SourceRunId) ? null : request.SourceRunId.Trim(),
            ContentText = request.ContentText,
            ContentSha256 = sha256,
            ApprovalStatus = WorkflowDraftApprovalStatus.Pending,
            CreatedAtUtc = DateTimeOffset.UtcNow
        };

        string? mirrorPath = WriteOutOfRepoReadOnlyMirror(record, request.OutOfRepoMirrorRootDir);

        string? promotedTargetRef = null;
        string? savedFilePath = null;
        Enum_WorkflowDraftApprovalPolicy policy = _config.WorkflowDraftApprovalPolicy;
        DateTimeOffset approvedAtUtc = DateTimeOffset.UtcNow;

        if (policy == Enum_WorkflowDraftApprovalPolicy.AutoPromote)
        {
            (promotedTargetRef, savedFilePath) = PersistPromotedDraftAsset(record, WorkflowSourceLayer.Repo);
            record.ApprovalStatus = WorkflowDraftApprovalStatus.Promoted;
            record.ApprovedBy = "policy:auto";
            record.ApprovedAtUtc = approvedAtUtc;
            record.PromotedTargetRef = promotedTargetRef;
        }
        else if (policy == Enum_WorkflowDraftApprovalPolicy.AutoApproveTrial)
        {
            record.ApprovalStatus = WorkflowDraftApprovalStatus.TrialApproved;
            record.ApprovedBy = "policy:auto";
            record.ApprovedAtUtc = approvedAtUtc;
        }

        _repository.InsertDraft(record);
        NotifyDraftChanged(record);
        return new WorkflowDraftSubmissionResult(record, mirrorPath, promotedTargetRef, savedFilePath);
    }

    public WorkflowDraftAssetRecord? GetDraft(string draftId)
    {
        return _repository.GetDraft(draftId);
    }

    public IReadOnlyList<WorkflowDraftAssetRecord> ListDrafts(
        string? repoId = null,
        WorkflowDraftAssetKind? assetKind = null,
        WorkflowDraftApprovalStatus? approvalStatus = null,
        long? sourceTaskId = null,
        string? sourceRunId = null,
        int limit = 100,
        int offset = 0)
    {
        return _repository.ListDrafts(repoId, assetKind, approvalStatus, sourceTaskId, sourceRunId, limit, offset);
    }

    /// <summary>
    /// 轻量独立审批试用（绑定 <see cref="WorkflowDraftAssetRecord.ContentSha256"/>，无需 OS 弹窗或 6 位 PIN）。
    /// </summary>
    public WorkflowDraftAssetRecord ApproveForTrial(
        string draftId,
        string expectedContentSha256,
        string approvedBy,
        string approvalSource = "user:ui")
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(draftId);
        ArgumentException.ThrowIfNullOrWhiteSpace(expectedContentSha256);
        ArgumentException.ThrowIfNullOrWhiteSpace(approvedBy);
        EnsureIndependentApprovalSource(approvalSource, taskId: 0);

        WorkflowDraftAssetRecord updated = _repository.ExecuteInTransaction(() =>
        {
            WorkflowDraftAssetRecord draft = _repository.GetDraft(draftId)
                ?? throw new KeyNotFoundException($"找不到工作流草稿 '{draftId}'。");

            EnsureSha256Match(draft, expectedContentSha256);

            if (draft.ApprovalStatus == WorkflowDraftApprovalStatus.Rejected)
            {
                throw new GovernanceGateException(
                    "DRAFT_ALREADY_REJECTED",
                    draft.SourceTaskId ?? 0,
                    $"草稿 '{draft.DraftId}' 已被驳回，无法批准试用。");
            }

            if (draft.ApprovalStatus == WorkflowDraftApprovalStatus.Promoted)
            {
                throw new GovernanceGateException(
                    "DRAFT_ALREADY_PROMOTED",
                    draft.SourceTaskId ?? 0,
                    $"草稿 '{draft.DraftId}' 已晋升至 '{draft.PromotedTargetRef}'。");
            }

            if (draft.AssetKind == WorkflowDraftAssetKind.Brick)
            {
                _ = ValidateAndNormalizeBrickDraft(draft.BareId, draft.ContentText, draft.SourceTaskId ?? 0);
            }
            else
            {
                _ = ValidateAndNormalizeCheckPresetDraft(draft.BareId, draft.ContentText, draft.SourceTaskId ?? 0);
            }

            draft.ApprovalStatus = WorkflowDraftApprovalStatus.TrialApproved;
            draft.ApprovedBy = approvedBy.Trim();
            draft.ApprovedAtUtc = DateTimeOffset.UtcNow;
            _repository.UpdateDraft(draft);
            return draft;
        });

        NotifyDraftChanged(updated);
        return updated;
    }

    /// <summary>
    /// 校验 <c>draftRef { draftId, sha256 }</c> 是否已通过轻量独立试用审批且指纹严格一致。
    /// </summary>
    public WorkflowDraftTrialVerificationResult VerifyApprovedForTrial(
        WorkflowDraftRef draftRef,
        WorkflowDraftAssetKind? expectedKind = null,
        bool throwOnViolation = false)
    {
        ArgumentNullException.ThrowIfNull(draftRef);

        if (string.IsNullOrWhiteSpace(draftRef.DraftId) || string.IsNullOrWhiteSpace(draftRef.Sha256))
        {
            return RejectVerification("DRAFT_REF_INVALID", "草稿引用必须同时提供 draftId 与 sha256。", null, throwOnViolation);
        }

        WorkflowDraftAssetRecord? draft = _repository.GetDraft(draftRef.DraftId.Trim());
        if (draft is null)
        {
            return RejectVerification("DRAFT_NOT_FOUND", $"找不到草稿资产 '{draftRef.DraftId}'。", null, throwOnViolation);
        }

        if (expectedKind.HasValue && draft.AssetKind != expectedKind.Value)
        {
            return RejectVerification(
                "DRAFT_KIND_MISMATCH",
                $"草稿 '{draft.DraftId}' 类型为 {draft.AssetKind}，与期望类型 {expectedKind.Value} 不匹配。",
                draft,
                throwOnViolation);
        }

        if (!string.Equals(draft.ContentSha256, draftRef.Sha256.Trim(), StringComparison.OrdinalIgnoreCase))
        {
            return RejectVerification(
                "DRAFT_SHA256_MISMATCH",
                $"草稿 '{draft.DraftId}' 内容指纹不匹配（期望 {draftRef.Sha256}，实际 {draft.ContentSha256}）。",
                draft,
                throwOnViolation);
        }

        if (draft.ApprovalStatus is not (WorkflowDraftApprovalStatus.TrialApproved or WorkflowDraftApprovalStatus.Promoted))
        {
            return RejectVerification(
                "DRAFT_BRICK_UNAPPROVED",
                $"草稿 '{draft.DraftId}' 当前状态为 {draft.ApprovalStatus}，尚未通过独立审批放行试用。",
                draft,
                throwOnViolation);
        }

        return new WorkflowDraftTrialVerificationResult(true, null, null, draft);
    }

    public WorkflowDraftAssetRecord RejectDraft(
        string draftId,
        string rejectedBy,
        string approvalSource = "user:ui")
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(draftId);
        ArgumentException.ThrowIfNullOrWhiteSpace(rejectedBy);
        EnsureIndependentApprovalSource(approvalSource, taskId: 0);

        WorkflowDraftAssetRecord updated = _repository.ExecuteInTransaction(() =>
        {
            WorkflowDraftAssetRecord draft = _repository.GetDraft(draftId)
                ?? throw new KeyNotFoundException($"找不到工作流草稿 '{draftId}'。");

            if (draft.ApprovalStatus == WorkflowDraftApprovalStatus.Promoted)
            {
                throw new GovernanceGateException(
                    "DRAFT_ALREADY_PROMOTED",
                    draft.SourceTaskId ?? 0,
                    $"草稿 '{draft.DraftId}' 已晋升，无法驳回。");
            }

            draft.ApprovalStatus = WorkflowDraftApprovalStatus.Rejected;
            draft.ApprovedBy = rejectedBy.Trim();
            draft.ApprovedAtUtc = DateTimeOffset.UtcNow;
            _repository.UpdateDraft(draft);
            return draft;
        });

        NotifyDraftChanged(updated);
        return updated;
    }

    /// <summary>
    /// 经轻量独立审批确认后，将草稿晋升落盘至 <c>repo:bricks/&lt;id&gt;</c>、<c>global:bricks/&lt;id&gt;</c>
    /// 或主仓 <c>.agentboard.json</c> <c>checkPresets</c>。
    /// </summary>
    public PromoteWorkflowDraftResult PromoteDraft(
        string draftId,
        string expectedContentSha256,
        WorkflowSourceLayer targetLayer,
        string approvedBy,
        string approvalSource = "user:ui")
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(draftId);
        ArgumentException.ThrowIfNullOrWhiteSpace(expectedContentSha256);
        ArgumentException.ThrowIfNullOrWhiteSpace(approvedBy);
        EnsureIndependentApprovalSource(approvalSource, taskId: 0);

        if (targetLayer == WorkflowSourceLayer.Builtin)
        {
            throw new GovernanceGateException(
                "BUILTIN_READ_ONLY",
                0,
                "builtin:* 为只读内置工作流层，严禁晋升写入。");
        }

        PromoteWorkflowDraftResult result = _repository.ExecuteInTransaction(() =>
        {
            WorkflowDraftAssetRecord draft = _repository.GetDraft(draftId)
                ?? throw new KeyNotFoundException($"找不到工作流草稿 '{draftId}'。");

            EnsureSha256Match(draft, expectedContentSha256);

            if (draft.ApprovalStatus == WorkflowDraftApprovalStatus.Rejected)
            {
                throw new GovernanceGateException(
                    "DRAFT_ALREADY_REJECTED",
                    draft.SourceTaskId ?? 0,
                    $"草稿 '{draft.DraftId}' 已被驳回，无法晋升。");
            }

            if (draft.ApprovalStatus == WorkflowDraftApprovalStatus.Promoted)
            {
                throw new GovernanceGateException(
                    "DRAFT_ALREADY_PROMOTED",
                    draft.SourceTaskId ?? 0,
                    $"草稿 '{draft.DraftId}' 已晋升至 '{draft.PromotedTargetRef}'。");
            }

            (string promotedTargetRef, string? savedFilePath) = PersistPromotedDraftAsset(draft, targetLayer);

            draft.ApprovalStatus = WorkflowDraftApprovalStatus.Promoted;
            draft.ApprovedBy = approvedBy.Trim();
            draft.ApprovedAtUtc = DateTimeOffset.UtcNow;
            draft.PromotedTargetRef = promotedTargetRef;
            _repository.UpdateDraft(draft);

            return new PromoteWorkflowDraftResult(draft, promotedTargetRef, savedFilePath);
        });

        NotifyDraftChanged(result.Draft);
        return result;
    }

    private (string PromotedTargetRef, string? SavedFilePath) PersistPromotedDraftAsset(
        WorkflowDraftAssetRecord draft,
        WorkflowSourceLayer targetLayer)
    {
        if (draft.AssetKind == WorkflowDraftAssetKind.Brick)
        {
            string normalizedBareId = ValidateAndNormalizeBrickDraft(draft.BareId, draft.ContentText, draft.SourceTaskId ?? 0);
            WorkflowSaveScope saveScope = targetLayer == WorkflowSourceLayer.Global
                ? WorkflowSaveScope.Global
                : WorkflowSaveScope.Repo;
            string prefix = targetLayer == WorkflowSourceLayer.Global ? "global" : "repo";
            string targetRef = $"{prefix}:{normalizedBareId}";

            WorkflowSaveResult saveRes = _libraryStore.Save(
                targetRef,
                draft.ContentText,
                saveScope,
                new WorkflowSaveOptions { RejectCommandVerify = true });
            if (!saveRes.Succeeded || saveRes.Document is null)
            {
                string diagMsg = saveRes.Diagnostics.Count > 0
                    ? string.Join("；", saveRes.Diagnostics.Select(d => $"[{d.Code}] {d.Message}"))
                    : "工作流库保存失败。";
                throw new GovernanceGateException(
                    "DRAFT_PROMOTE_SAVE_FAILED",
                    draft.SourceTaskId ?? 0,
                    $"晋升草稿 '{draft.DraftId}' 至 '{targetRef}' 失败：{diagMsg}");
            }

            return (saveRes.Document.CanonicalRef, saveRes.Document.FilePath);
        }

        if (targetLayer != WorkflowSourceLayer.Repo)
        {
            throw new GovernanceGateException(
                "CHECK_PRESET_REPO_ONLY",
                draft.SourceTaskId ?? 0,
                "CheckPresetProposal 仅允许晋升写入主仓库 .agentboard.json（Repo 层）。");
        }

        string presetName = ValidateAndNormalizeCheckPresetDraft(draft.BareId, draft.ContentText, draft.SourceTaskId ?? 0);
        string? savedFilePath = PromoteCheckPresetToMainRepoConfig(presetName, draft.ContentText, draft.SourceTaskId ?? 0);
        return ($"check_preset:{presetName}", savedFilePath);
    }

    private string ValidateAndNormalizeBrickDraft(string rawBareId, string contentText, long taskId)
    {
        if (string.IsNullOrWhiteSpace(rawBareId))
        {
            throw new GovernanceGateException("INVALID_DRAFT_ID", taskId, "Brick 草稿 BareId 不能为空。");
        }

        string trimmedId = rawBareId.Trim();
        if (trimmedId.Contains(':', StringComparison.Ordinal))
        {
            throw new GovernanceGateException(
                "INVALID_DRAFT_ID",
                taskId,
                $"Brick 草稿 BareId 不得携带层级前缀（如 builtin:/global:/repo:）：'{rawBareId}'。");
        }

        string normalizedBareId = trimmedId.StartsWith(BrickSubdirPrefix, StringComparison.Ordinal)
            ? trimmedId
            : BrickSubdirPrefix + trimmedId;

        if (!WorkflowLimits.IsValidBareWorkflowId(normalizedBareId))
        {
            throw new GovernanceGateException(
                "INVALID_DRAFT_ID",
                taskId,
                $"Brick 草稿 ID '{normalizedBareId}' 不符合白名单规则（仅允许小写字母/数字/连字符/下划线/斜杠，禁止 '..' 或首尾 '/'）。");
        }

        WorkflowParseResult parsed = WorkflowYamlParser.Parse(contentText);
        if (!parsed.Succeeded || parsed.Definition is null)
        {
            throw new GovernanceGateException(
                "DRAFT_YAML_INVALID",
                taskId,
                $"Brick 草稿 YAML 解析失败：{parsed.Error?.Message ?? "格式无效"}");
        }

        if (HasDirectCommandVerify(parsed.Definition))
        {
            throw new GovernanceGateException(
                "COMMAND_VERIFY_FORBIDDEN",
                taskId,
                "安全门禁拦截：草稿 Brick 严禁包含 verify(mode: command)，请改用受信任的 check_preset 或 test_queue。");
        }

        if (parsed.Definition.Kind != WorkflowKind.Subflow)
        {
            throw new GovernanceGateException(
                "DRAFT_BRICK_MUST_BE_SUBFLOW",
                taskId,
                $"Brick 草稿必须声明为 kind: subflow（当前为 {parsed.Definition.Kind}）。");
        }

        WorkflowCompileResult compiled = _libraryStore.ValidateYaml(
            contentText,
            normalizedBareId,
            WorkflowSourceLayer.Repo);
        if (!compiled.Succeeded || compiled.Graph is null)
        {
            string diagMsg = string.Join("；", compiled.Diagnostics.Select(d => $"[{d.Code}] {d.Message}"));
            throw new GovernanceGateException(
                "DRAFT_COMPILE_FAILED",
                taskId,
                $"Brick 草稿校验编译失败：{diagMsg}");
        }

        if (compiled.Graph.HasCommandVerify)
        {
            throw new GovernanceGateException(
                "COMMAND_VERIFY_FORBIDDEN",
                taskId,
                "安全门禁拦截：草稿 Brick（含其引用的子流程）严禁包含 verify(mode: command)。");
        }

        return normalizedBareId;
    }

    private static string ValidateAndNormalizeCheckPresetDraft(string rawBareId, string contentText, long taskId)
    {
        if (string.IsNullOrWhiteSpace(rawBareId))
        {
            throw new GovernanceGateException("INVALID_CHECK_PRESET_ID", taskId, "CheckPreset 提案名称不能为空。");
        }

        string presetName = rawBareId.Trim();
        if (!CheckPresetIdRegex().IsMatch(presetName) || presetName.Contains("..", StringComparison.Ordinal))
        {
            throw new GovernanceGateException(
                "INVALID_CHECK_PRESET_ID",
                taskId,
                $"CheckPreset 提案名称 '{presetName}' 不合法（仅允许字母/数字/点/下划线/连字符，长度 1..96）。");
        }

        WorkflowCheckPresetConfig? preset;
        try
        {
            preset = JsonSerializer.Deserialize<WorkflowCheckPresetConfig>(contentText, PresetJsonOptions);
        }
        catch (JsonException ex)
        {
            throw new GovernanceGateException(
                "INVALID_CHECK_PRESET_JSON",
                taskId,
                $"CheckPreset 提案 JSON 格式无效：{ex.Message}");
        }

        if (preset is null)
        {
            throw new GovernanceGateException(
                "INVALID_CHECK_PRESET_SPEC",
                taskId,
                "CheckPreset 提案必须提供有效的 JSON 对象。");
        }

        IReadOnlyList<WorkflowDiagnostic> safetyDiags =
            WorkflowGuardEvaluator.ValidateCheckPresetConfigSafety("draft_check_preset", presetName, preset);
        if (safetyDiags.Count > 0)
        {
            string code = safetyDiags[0].Code;
            string msg = string.Join("；", safetyDiags.Select(d => $"[{d.Code}] {d.Message}"));
            throw new GovernanceGateException(code, taskId, $"CheckPreset 提案安全校验失败：{msg}");
        }

        return presetName;
    }

    private string? WriteOutOfRepoReadOnlyMirror(WorkflowDraftAssetRecord record, string? explicitMirrorRootDir)
    {
        string mirrorBaseDir;
        if (!string.IsNullOrWhiteSpace(explicitMirrorRootDir))
        {
            mirrorBaseDir = Path.GetFullPath(explicitMirrorRootDir.Trim());
        }
        else if (record.SourceTaskId is > 0 && _taskStorageService is not null)
        {
            mirrorBaseDir = Path.GetFullPath(_taskStorageService.GetTaskStorageDir(record.SourceTaskId.Value, createIfMissing: true));
        }
        else if (record.SourceTaskId is > 0)
        {
            mirrorBaseDir = _config.ResolveTaskStoragePath(record.SourceTaskId.Value);
        }
        else
        {
            mirrorBaseDir = Path.Combine(_config.ResolveDataDirectoryPath(), "workflow-drafts");
        }

        EnsureMirrorPathOutsideTaskWorktrees(mirrorBaseDir, record.SourceTaskId ?? 0);

        string draftsDir = Path.Combine(mirrorBaseDir, "drafts");
        Directory.CreateDirectory(draftsDir);

        string ext = record.AssetKind == WorkflowDraftAssetKind.Brick ? ".yaml" : ".json";
        string fullPath = Path.GetFullPath(Path.Combine(draftsDir, record.DraftId + ext));
        if (File.Exists(fullPath))
        {
            ClearReadOnlyAttribute(fullPath);
        }

        string tempPath = fullPath + ".tmp." + Guid.NewGuid().ToString("N");
        try
        {
            File.WriteAllText(tempPath, record.ContentText, Utf8NoBom);
            File.Move(tempPath, fullPath, overwrite: true);
            File.SetAttributes(fullPath, File.GetAttributes(fullPath) | FileAttributes.ReadOnly);
        }
        finally
        {
            if (File.Exists(tempPath))
            {
                try { File.Delete(tempPath); } catch { /* ignore */ }
            }
        }

        return fullPath;
    }

    private void EnsureMirrorPathOutsideTaskWorktrees(string mirrorBaseDir, long taskId)
    {
        if (string.IsNullOrWhiteSpace(_config.RepositoryRoot))
        {
            return;
        }

        try
        {
            string fullMirror = Path.GetFullPath(mirrorBaseDir);
            if (!string.IsNullOrWhiteSpace(_config.WorktreeRoot))
            {
                string worktreeRoot = _config.ResolveWorktreeRootPath();
                if (IsPathEqualOrUnder(fullMirror, worktreeRoot))
                {
                    throw new GovernanceGateException(
                        "DRAFT_MIRROR_INSIDE_WORKTREE",
                        taskId,
                        $"安全门禁拦截：草稿审阅镜像严禁写入任务 Worktree 目录（{fullMirror}）。");
                }
            }

            string repoRoot = Path.GetFullPath(_config.RepositoryRoot);
            if (IsPathEqualOrUnder(fullMirror, repoRoot))
            {
                // 仓内仅允许落入非受保护的数据目录（例如 .agentboard/task-storage/...），
                // 严禁写入源码工作树（亦是 InPlaceBackup 工作区）或 .agentboard/workflows|skills|extensions 受保护配置目录。
                string dataDir = _config.ResolveDataDirectoryPath();
                bool insideDataDir = !string.IsNullOrWhiteSpace(dataDir) && IsPathEqualOrUnder(fullMirror, dataDir);
                bool insideProtectedConfig =
                    IsPathEqualOrUnder(fullMirror, Path.Combine(repoRoot, ".agentboard", "workflows"))
                    || IsPathEqualOrUnder(fullMirror, Path.Combine(repoRoot, ".agentboard", "skills"))
                    || IsPathEqualOrUnder(fullMirror, Path.Combine(repoRoot, ".agentboard", "extensions"));
                if (!insideDataDir || insideProtectedConfig)
                {
                    throw new GovernanceGateException(
                        "DRAFT_MIRROR_INSIDE_REPO",
                        taskId,
                        $"安全门禁拦截：草稿审阅镜像严禁写入主仓库源码目录或受保护配置目录（{fullMirror}）。");
                }
            }
        }
        catch (GovernanceGateException)
        {
            throw;
        }
        catch
        {
            // 忽略非标准测试配置中的空路径异常
        }
    }

    private string PromoteCheckPresetToMainRepoConfig(string presetName, string contentText, long taskId)
    {
        if (string.IsNullOrWhiteSpace(_config.RepositoryRoot) || !Directory.Exists(_config.RepositoryRoot))
        {
            throw new GovernanceGateException(
                "REPO_ROOT_UNAVAILABLE",
                taskId,
                "主仓库根目录未配置或不存在，无法晋升写入 CheckPreset。");
        }

        WorkflowCheckPresetConfig preset = JsonSerializer.Deserialize<WorkflowCheckPresetConfig>(contentText, PresetJsonOptions)
            ?? throw new GovernanceGateException("INVALID_CHECK_PRESET_JSON", taskId, "无法反序列化 CheckPreset 提案。");

        string configPath = Path.Combine(Path.GetFullPath(_config.RepositoryRoot), BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME);
        JsonObject rootObj;
        if (File.Exists(configPath))
        {
            string existingJson = File.ReadAllText(configPath, Encoding.UTF8);
            rootObj = string.IsNullOrWhiteSpace(existingJson)
                ? new JsonObject()
                : (JsonNode.Parse(existingJson)?.AsObject() ?? new JsonObject());
        }
        else
        {
            rootObj = new JsonObject();
        }

        JsonObject checkPresetsNode;
        if (rootObj["checkPresets"] is JsonObject existingLower)
        {
            checkPresetsNode = existingLower;
        }
        else if (rootObj["CheckPresets"] is JsonObject existingPascal)
        {
            checkPresetsNode = existingPascal;
        }
        else
        {
            checkPresetsNode = new JsonObject();
            rootObj["checkPresets"] = checkPresetsNode;
        }

        checkPresetsNode[presetName] = JsonSerializer.SerializeToNode(preset, PresetJsonOptions);

        string tempPath = configPath + ".tmp." + Guid.NewGuid().ToString("N");
        try
        {
            File.WriteAllText(tempPath, rootObj.ToJsonString(PresetJsonOptions), Utf8NoBom);
            File.Move(tempPath, configPath, overwrite: true);
        }
        finally
        {
            if (File.Exists(tempPath))
            {
                try { File.Delete(tempPath); } catch { /* ignore */ }
            }
        }

        _config.CheckPresets[presetName] = preset;
        return configPath;
    }

    private static bool HasDirectCommandVerify(WorkflowDefinition def)
    {
        foreach (WorkflowStepDefinition step in def.Steps)
        {
            if (step.Kind == WorkflowStepKind.Verify
                && (step.VerifyMode == WorkflowVerifyMode.Command
                    || string.Equals(step.Mode, "command", StringComparison.OrdinalIgnoreCase)))
            {
                return true;
            }
        }

        return false;
    }

    private static void EnsureSha256Match(WorkflowDraftAssetRecord draft, string expectedSha256)
    {
        if (!string.Equals(draft.ContentSha256, expectedSha256.Trim(), StringComparison.OrdinalIgnoreCase))
        {
            throw new GovernanceGateException(
                "DRAFT_SHA256_MISMATCH",
                draft.SourceTaskId ?? 0,
                $"草稿 '{draft.DraftId}' 内容指纹不匹配（期望 {expectedSha256}，实际 {draft.ContentSha256}），审批已拦截。");
        }
    }

    private static void EnsureIndependentApprovalSource(string? approvalSource, long taskId)
    {
        if (string.IsNullOrWhiteSpace(approvalSource))
        {
            throw new GovernanceGateException(
                "DRAFT_APPROVAL_SOURCE_REQUIRED",
                taskId,
                "草稿试用与晋升必须提供明确的独立审批来源（approvalSource）。");
        }

        string normalized = approvalSource.Trim();
        if (string.Equals(normalized, "agent", StringComparison.OrdinalIgnoreCase)
            || normalized.StartsWith("agent:", StringComparison.OrdinalIgnoreCase)
            || normalized.StartsWith("self", StringComparison.OrdinalIgnoreCase))
        {
            throw new GovernanceGateException(
                "DRAFT_SELF_APPROVAL_FORBIDDEN",
                taskId,
                $"安全门禁拦截：禁止普通施工代理自批草稿（approvalSource='{approvalSource}'），请经独立审批动作或看板 UI 确认。");
        }
    }

    private static WorkflowDraftTrialVerificationResult RejectVerification(
        string code,
        string reason,
        WorkflowDraftAssetRecord? draft,
        bool throwOnViolation)
    {
        if (throwOnViolation)
        {
            throw new GovernanceGateException(code, draft?.SourceTaskId ?? 0, reason);
        }

        return new WorkflowDraftTrialVerificationResult(false, code, reason, draft);
    }

    private static bool IsPathEqualOrUnder(string candidatePath, string rootPath)
    {
        string normCandidate = Path.GetFullPath(candidatePath).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        string normRoot = Path.GetFullPath(rootPath).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        StringComparison cmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
        return string.Equals(normCandidate, normRoot, cmp)
            || normCandidate.StartsWith(normRoot + Path.DirectorySeparatorChar, cmp);
    }

    private static void ClearReadOnlyAttribute(string filePath)
    {
        try
        {
            FileAttributes attrs = File.GetAttributes(filePath);
            if ((attrs & FileAttributes.ReadOnly) != 0)
            {
                File.SetAttributes(filePath, attrs & ~FileAttributes.ReadOnly);
            }
        }
        catch
        {
            // 忽略属性清理异常
        }
    }

    private void NotifyDraftChanged(WorkflowDraftAssetRecord draft)
    {
        _notifier?.NotifyChanged($"workflow_draft:{draft.DraftId}", draft.RepoId ?? _defaultRepoId);
    }

    [GeneratedRegex("^[a-zA-Z0-9][a-zA-Z0-9._-]{0,95}$", RegexOptions.Compiled | RegexOptions.CultureInvariant)]
    private static partial Regex CheckPresetIdRegex();
}
