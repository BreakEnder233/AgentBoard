namespace AgentBoard.Core.Vcs;

/// <summary>
/// 检查点回滚人工分叉冲突异常（映射 HTTP 409 / 错误码 WORKSPACE_DIVERGED / CLI 退出码 4）。
/// 遵循诚实回滚原则：检测到未纳入受控检查点的手工编辑或外部写入时默认中止并保留现场，绝不静默覆盖。
/// </summary>
public sealed class WorkspaceDivergedException : InvalidOperationException
{
    public const string ERROR_CODE = "WORKSPACE_DIVERGED";

    public long TaskId { get; }
    public string CheckpointId { get; }
    public string? ExpectedFingerprint { get; }
    public string? CurrentFingerprint { get; }
    public IReadOnlyList<string> DivergedFiles { get; }
    public bool Retryable => false;

    public WorkspaceDivergedException(
        long taskId,
        string checkpointId,
        string? expectedFingerprint,
        string? currentFingerprint,
        IReadOnlyList<string>? divergedFiles = null,
        string? message = null)
        : base(string.IsNullOrWhiteSpace(message)
            ? BuildDefaultMessage(taskId, checkpointId, expectedFingerprint, currentFingerprint, divergedFiles)
            : message)
    {
        TaskId = taskId;
        CheckpointId = checkpointId;
        ExpectedFingerprint = expectedFingerprint;
        CurrentFingerprint = currentFingerprint;
        DivergedFiles = divergedFiles ?? [];
    }

    public object ToPayload() => new
    {
        code = ERROR_CODE,
        error = Message,
        taskId = TaskId,
        checkpointId = CheckpointId,
        expectedFingerprint = ExpectedFingerprint,
        expectedWorkspaceFingerprint = ExpectedFingerprint,
        currentFingerprint = CurrentFingerprint,
        currentWorkspaceFingerprint = CurrentFingerprint,
        divergedFiles = DivergedFiles,
        divergenceBlocked = true,
        retryable = false
    };

    private static string BuildDefaultMessage(
        long taskId,
        string checkpointId,
        string? expectedFingerprint,
        string? currentFingerprint,
        IReadOnlyList<string>? divergedFiles)
    {
        string filesSummary = divergedFiles is { Count: > 0 }
            ? $"分叉文件（{divergedFiles.Count} 个）：{string.Join("、", divergedFiles.Take(12))}{(divergedFiles.Count > 12 ? " 等" : string.Empty)}"
            : "工作区状态与预期指纹不一致";
        return $"[{ERROR_CODE}] 工单 #{taskId} 拒绝自动回滚检查点 '{checkpointId}'：检测到人工分叉修改（预期指纹 {ShortHash(expectedFingerprint)}，当前 {ShortHash(currentFingerprint)}），{filesSummary}。已中止且零文件修改；确认覆盖请使用 --force / force=true。";
    }

    private static string ShortHash(string? hash)
    {
        if (string.IsNullOrWhiteSpace(hash))
        {
            return "<none>";
        }

        string trimmed = hash.Trim();
        return trimmed.Length <= 12 ? trimmed : trimmed[..12];
    }
}
