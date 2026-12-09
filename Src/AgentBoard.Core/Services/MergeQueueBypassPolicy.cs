using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

/// <summary>
/// 合并队列绕行与短作业优先判定策略：
/// 1. 当冲突锁持有者正在修复时，允许改动路径与其完全不相交且不涉及全局共享文件的工单安全绕行合入；
/// 2. 识别可直接复用测试结果或免测的秒合单，在同重试层级下优先出队。
/// </summary>
public static class MergeQueueBypassPolicy
{
    private const string VERIFY_PRESET_DOCS_ONLY = "docs-only";

    public static string NormalizePath(string path)
    {
        if (string.IsNullOrWhiteSpace(path))
        {
            return string.Empty;
        }

        string normalized = path.Trim().Replace('\\', '/');
        while (normalized.StartsWith("./", StringComparison.Ordinal))
        {
            normalized = normalized[2..];
        }

        return normalized.TrimStart('/');
    }

    public static bool IsSharedHighCouplingPath(string path, IReadOnlyList<string>? extraSharedPaths = null)
    {
        string normalized = NormalizePath(path);
        if (string.IsNullOrEmpty(normalized))
        {
            return true;
        }

        foreach (string exactPath in MergeBypassConsts.SHARED_HIGH_COUPLING_EXACT_PATHS)
        {
            if (string.Equals(normalized, exactPath, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        foreach (string ext in MergeBypassConsts.SHARED_HIGH_COUPLING_EXTENSIONS)
        {
            if (normalized.EndsWith(ext, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        if (extraSharedPaths is { Count: > 0 } &&
            ScopePathMatcher.Compile(extraSharedPaths).IsMatch(normalized))
        {
            return true;
        }

        return false;
    }

    public static bool CanBypassMergeLock(
        IReadOnlySet<string>? lockOwnerChangedPaths,
        IReadOnlySet<string>? candidateChangedPaths,
        IReadOnlyList<string>? extraSharedPaths = null)
    {
        if (lockOwnerChangedPaths is null || lockOwnerChangedPaths.Count == 0 ||
            candidateChangedPaths is null || candidateChangedPaths.Count == 0)
        {
            return false;
        }

        HashSet<string> normalizedOwnerPaths = new(StringComparer.OrdinalIgnoreCase);
        foreach (string path in lockOwnerChangedPaths)
        {
            string normalized = NormalizePath(path);
            if (!string.IsNullOrEmpty(normalized))
            {
                normalizedOwnerPaths.Add(normalized);
            }
        }

        if (normalizedOwnerPaths.Count == 0)
        {
            return false;
        }

        ScopePathMatcher.ScopeRuleSet? extraRules = extraSharedPaths is { Count: > 0 }
            ? ScopePathMatcher.Compile(extraSharedPaths)
            : null;

        bool hasValidCandidatePath = false;
        foreach (string path in candidateChangedPaths)
        {
            string normalized = NormalizePath(path);
            if (string.IsNullOrEmpty(normalized))
            {
                continue;
            }

            hasValidCandidatePath = true;
            if (IsSharedHighCouplingPath(normalized) ||
                (extraRules is not null && extraRules.IsMatch(normalized)) ||
                normalizedOwnerPaths.Contains(normalized))
            {
                return false;
            }
        }

        return hasValidCandidatePath;
    }

    public static bool IsFastMergeCandidate(
        TaskItem task,
        IReadOnlyList<string> resolvedVerifyCommands,
        bool hasVerifiedTree)
    {
        ArgumentNullException.ThrowIfNull(task);
        if (resolvedVerifyCommands.Count == 0)
        {
            return true;
        }

        string preset = task.VerifyPreset?.Trim() ?? string.Empty;
        if (string.Equals(preset, BoardCoreConsts.VERIFY_PRESET_SKIP, StringComparison.OrdinalIgnoreCase) ||
            string.Equals(preset, VERIFY_PRESET_DOCS_ONLY, StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        return hasVerifiedTree;
    }
}
