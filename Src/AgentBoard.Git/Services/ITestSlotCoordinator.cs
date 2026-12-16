using System.Diagnostics.CodeAnalysis;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 测试槽位与验证复用协调器：让合并队列验证与开发期托管测试共享全局并发槽位，
/// 并在代码树一致或仅含纯非代码文档变化时复用刚通过的完整预设验证记录。
/// </summary>
public interface ITestSlotCoordinator
{
    Task<T> RunWithMergeVerifySlotAsync<T>(
        long taskId,
        string taskTitle,
        string verifyPreset,
        Func<CancellationToken, Action<int, int, string>, Task<T>> action,
        CancellationToken cancellationToken);

    bool TryFindReusableVerifiedTree(
        long taskId,
        string verifyPreset,
        string treeHash,
        out string? verifiedRunId);

    bool TryFindReusableVerifiedTree(
        long taskId,
        string verifyPreset,
        string treeHash,
        BoardProjectConfig? effectiveConfig,
        out string? verifiedRunId) =>
        TryFindReusableVerifiedTree(taskId, verifyPreset, treeHash, out verifiedRunId);

    bool TryGetVerifiedTreeRecord(
        long taskId,
        string? verifyPreset,
        [NotNullWhen(true)] out PersistedVerifiedTree? record)
    {
        record = null;
        return false;
    }

    bool TryGetVerifiedTreeRecord(
        long taskId,
        string? verifyPreset,
        BoardProjectConfig? effectiveConfig,
        [NotNullWhen(true)] out PersistedVerifiedTree? record) =>
        TryGetVerifiedTreeRecord(taskId, verifyPreset, out record);

    bool HasAnyVerifiedTreeForTask(long taskId, string verifyPreset) => false;

    void RecordExternalVerifyStepResult(long taskId, TestRunStepResult stepResult) { }

    void RecordExternalVerifyProfileAndDiagnostics(
        long taskId,
        IReadOnlyList<TestDiagnosticItem> diagnostics,
        TestRunProfileSummary? profile) { }

    string? GetActiveMergeVerifyRunId(long taskId) => null;

    bool HasActiveOrQueuedRunForTask(long taskId) => false;

    StepResourceBudget ResolveDynamicResourceBudget(long taskId, bool isMergeVerify) => default;
}
