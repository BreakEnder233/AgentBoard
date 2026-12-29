using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Git.Services;

/// <summary>
/// 全 6-VCS（Git Worktree/InPlaceBackup、SVN Isolated/InPlaceBackup、Directory Isolated/InPlaceBackup）中立的
/// 生产代码 C# 结构复杂度增量评估器：严禁依赖 <c>git diff</c>，统一通过 <see cref="IVcsWorkspaceProvider"/> 导出候选/基线字节。
/// </summary>
public static class CodeComplexityGuardEvaluator
{
    private const int MAX_FILE_BYTES = 2 * 1024 * 1024;
    private const double STAGE2_MIN_PARAM_SIMILARITY = 0.6;
    private const int STAGE2_MAX_PARAM_LENGTH_DIFF = 2;

    private static readonly string[] DefaultIncludePatterns = ["**/*.cs"];
    private static readonly string[] DefaultTestPathPatterns =
    [
        "Tests/**",
        "**/*Tests.cs",
        "**/*Test.cs"
    ];

    public static async Task<CodeComplexityEvaluationResult> EvaluateAsync(
        IReadOnlyDictionary<string, VcsFileEntry> changedFiles,
        CodeComplexityPolicyConfig policy,
        IVcsWorkspaceProvider vcsProvider,
        TaskItem task,
        string? baselineRefOverride = null,
        IReadOnlyList<string>? extraTestPathPatterns = null,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(changedFiles);
        ArgumentNullException.ThrowIfNull(policy);
        ArgumentNullException.ThrowIfNull(vcsProvider);
        ArgumentNullException.ThrowIfNull(task);

        Enum_GuardEnforcementMode effectiveMode = policy.EnforcementMode;
        if (!policy.Enabled || changedFiles.Count == 0)
        {
            return CodeComplexityEvaluationResult.Empty(effectiveMode);
        }

        int maxCc = policy.MaxCyclomaticComplexity;
        int maxNesting = policy.MaxNestingDepth;
        int maxCtorParams = policy.MaxConstructorParameters;
        if (maxCc <= 0 && maxNesting <= 0 && maxCtorParams <= 0)
        {
            return CodeComplexityEvaluationResult.Empty(effectiveMode);
        }

        IReadOnlyList<string> includePatterns = policy.IncludePatterns is { Count: > 0 }
            ? policy.IncludePatterns
            : DefaultIncludePatterns;
        ScopePathMatcher.ScopeRuleSet includeRules = ScopePathMatcher.Compile(includePatterns);

        IReadOnlyList<string> testPatterns = extraTestPathPatterns is { Count: > 0 }
            ? extraTestPathPatterns
            : DefaultTestPathPatterns;
        ScopePathMatcher.ScopeRuleSet testRules = ScopePathMatcher.Compile(testPatterns);

        ScopePathMatcher.ScopeRuleSet? exemptRules = policy.ExemptPaths is { Count: > 0 }
            ? ScopePathMatcher.Compile(policy.ExemptPaths)
            : null;

        List<(string NormalizedPath, VcsFileEntry Entry)> targetFiles = [];
        foreach (VcsFileEntry entry in changedFiles.Values)
        {
            if (entry.ChangeKind == VcsFileChangeKind.Deleted)
            {
                continue;
            }

            if (string.IsNullOrWhiteSpace(entry.RelativePath) || Path.IsPathRooted(entry.RelativePath))
            {
                continue;
            }

            string norm = ScopePathMatcher.NormalizePath(entry.RelativePath, allowTrailingSlash: false);
            if (string.IsNullOrEmpty(norm) || ScopePathMatcher.HasParentTraversalSegment(norm))
            {
                continue;
            }

            if (!norm.EndsWith(".cs", StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            if (!includeRules.IsMatch(norm))
            {
                continue;
            }

            if (testRules.IsMatch(norm))
            {
                continue;
            }

            if (exemptRules is not null && exemptRules.IsMatch(norm))
            {
                continue;
            }

            targetFiles.Add((norm, entry));
        }

        if (targetFiles.Count == 0)
        {
            return CodeComplexityEvaluationResult.Empty(effectiveMode);
        }

        targetFiles.Sort(static (a, b) => StringComparer.OrdinalIgnoreCase.Compare(a.NormalizedPath, b.NormalizedPath));

        VcsCapabilities capabilities = vcsProvider.Capabilities;
        bool probeBaselineEvenWhenAdded = capabilities.UsesInPlaceWorkspace && !capabilities.SupportsLocalCommit;

        int evaluatedFiles = 0;
        int evaluatedMembers = 0;
        List<CodeComplexityViolation> violations = [];
        List<string> skippedBaselineUnavailableFiles = [];
        List<string> exemptionWarnings = [];

        foreach ((string norm, VcsFileEntry entry) in targetFiles)
        {
            cancellationToken.ThrowIfCancellationRequested();

            byte[]? candidateBytes = await vcsProvider
                .ExportBytesAsync(task, norm, cancellationToken)
                .ConfigureAwait(false);
            if (candidateBytes is null || candidateBytes.Length > MAX_FILE_BYTES)
            {
                continue;
            }

            if (!VcsTextDiffBuilder.TryDecodeUtf8Text(candidateBytes, out string? candidateText) || candidateText is null)
            {
                continue;
            }

            string? baselineText = null;
            if (policy.CheckMode == Enum_CodeComplexityCheckMode.IncrementalOnly)
            {
                bool shouldProbeBaseline = entry.ChangeKind != VcsFileChangeKind.Added || probeBaselineEvenWhenAdded;
                if (shouldProbeBaseline)
                {
                    byte[]? baselineBytes;
                    try
                    {
                        baselineBytes = await vcsProvider
                            .ExportBaselineBytesAsync(task, norm, baselineRefOverride, cancellationToken)
                            .ConfigureAwait(false);
                    }
                    catch (InvalidOperationException)
                    {
                        // Directory/SVN InPlaceBackup 基线不可信（截断或修改前未建备份）：保守跳过并上报，绝不按新建全量误报。
                        skippedBaselineUnavailableFiles.Add(norm);
                        continue;
                    }

                    if (baselineBytes is null)
                    {
                        if (entry.ChangeKind != VcsFileChangeKind.Added)
                        {
                            // 非 Added 文件缺少基线：保守跳过并上报，避免将既有大文件全量误报为新增超标。
                            skippedBaselineUnavailableFiles.Add(norm);
                            continue;
                        }
                    }
                    else
                    {
                        if (baselineBytes.Length > MAX_FILE_BYTES ||
                            !VcsTextDiffBuilder.TryDecodeUtf8Text(baselineBytes, out string? decodedBaseline) ||
                            decodedBaseline is null)
                        {
                            skippedBaselineUnavailableFiles.Add(norm);
                            continue;
                        }

                        baselineText = decodedBaseline;
                    }
                }
            }

            CSharpFileComplexitySnapshot candidateSnapshot = CSharpCodeComplexityAnalyzer.Analyze(
                candidateText,
                norm,
                policy.ExcludePositionalRecords,
                policy.RequireExemptionReason);

            evaluatedFiles++;
            evaluatedMembers += candidateSnapshot.Members.Count;
            if (candidateSnapshot.ExemptionWarnings.Count > 0)
            {
                exemptionWarnings.AddRange(candidateSnapshot.ExemptionWarnings);
            }

            if (candidateSnapshot.Members.Count == 0)
            {
                continue;
            }

            if (policy.CheckMode == Enum_CodeComplexityCheckMode.TouchedFileAll || baselineText is null)
            {
                foreach (CSharpMemberComplexitySnapshot member in candidateSnapshot.Members)
                {
                    EvaluateMemberAgainstThresholds(
                        norm,
                        member,
                        baselineMember: null,
                        maxCc,
                        maxNesting,
                        maxCtorParams,
                        violations);
                }
            }
            else
            {
                CSharpFileComplexitySnapshot baselineSnapshot = CSharpCodeComplexityAnalyzer.Analyze(
                    baselineText,
                    norm,
                    policy.ExcludePositionalRecords,
                    requireExemptionReason: false);

                CSharpMemberComplexitySnapshot?[] matchedBaselines = MatchMembersTwoStage(
                    candidateSnapshot.Members,
                    baselineSnapshot.Members);

                for (int i = 0; i < candidateSnapshot.Members.Count; i++)
                {
                    EvaluateMemberAgainstThresholds(
                        norm,
                        candidateSnapshot.Members[i],
                        matchedBaselines[i],
                        maxCc,
                        maxNesting,
                        maxCtorParams,
                        violations);
                }
            }
        }

        bool passed = violations.Count == 0;
        bool shouldBlock = !passed && effectiveMode == Enum_GuardEnforcementMode.Strict;

        return new CodeComplexityEvaluationResult
        {
            Passed = passed,
            EffectiveEnforcementMode = effectiveMode,
            ShouldBlock = shouldBlock,
            EvaluatedFiles = evaluatedFiles,
            EvaluatedMembers = evaluatedMembers,
            Violations = violations,
            SkippedBaselineUnavailableFiles = skippedBaselineUnavailableFiles,
            ExemptionWarnings = exemptionWarnings
        };
    }

    internal static CSharpMemberComplexitySnapshot?[] MatchMembersTwoStage(
        IReadOnlyList<CSharpMemberComplexitySnapshot> candidateMembers,
        IReadOnlyList<CSharpMemberComplexitySnapshot> baselineMembers)
    {
        CSharpMemberComplexitySnapshot?[] matched = new CSharpMemberComplexitySnapshot?[candidateMembers.Count];
        if (candidateMembers.Count == 0 || baselineMembers.Count == 0)
        {
            return matched;
        }

        bool[] baselineConsumed = new bool[baselineMembers.Count];

        // 阶段 1：按 (ContainingType, CanonicalSignatureKey) 精确一对一匹配。
        Dictionary<(string ContainingType, string CanonicalSignatureKey), Queue<int>> exactIndex = new(ExactSignatureKeyComparer.Instance);
        for (int j = 0; j < baselineMembers.Count; j++)
        {
            (string, string) key = (baselineMembers[j].ContainingType, baselineMembers[j].CanonicalSignatureKey);
            if (!exactIndex.TryGetValue(key, out Queue<int>? queue))
            {
                queue = new Queue<int>();
                exactIndex[key] = queue;
            }
            queue.Enqueue(j);
        }

        for (int i = 0; i < candidateMembers.Count; i++)
        {
            (string, string) key = (candidateMembers[i].ContainingType, candidateMembers[i].CanonicalSignatureKey);
            if (exactIndex.TryGetValue(key, out Queue<int>? queue) && queue.Count > 0)
            {
                int baseIdx = queue.Dequeue();
                matched[i] = baselineMembers[baseIdx];
                baselineConsumed[baseIdx] = true;
            }
        }

        // 阶段 2：在同类同名未消费基线成员中按参数列表相似度（>= 0.6 且长度差 <= 2）一对一贪心回退匹配。
        List<Stage2CandidatePair> pairs = [];
        for (int i = 0; i < candidateMembers.Count; i++)
        {
            if (matched[i] is not null)
            {
                continue;
            }

            CSharpMemberComplexitySnapshot cand = candidateMembers[i];
            for (int j = 0; j < baselineMembers.Count; j++)
            {
                if (baselineConsumed[j])
                {
                    continue;
                }

                CSharpMemberComplexitySnapshot baseM = baselineMembers[j];
                if (cand.MemberKind != baseM.MemberKind ||
                    !string.Equals(cand.ContainingType, baseM.ContainingType, StringComparison.Ordinal) ||
                    !string.Equals(cand.LogicalName, baseM.LogicalName, StringComparison.Ordinal))
                {
                    continue;
                }

                int lengthDiff = Math.Abs(cand.ParameterTypes.Count - baseM.ParameterTypes.Count);
                if (lengthDiff > STAGE2_MAX_PARAM_LENGTH_DIFF)
                {
                    continue;
                }

                double similarity = ComputeParameterListSimilarity(cand.ParameterTypes, baseM.ParameterTypes);
                if (similarity < STAGE2_MIN_PARAM_SIMILARITY)
                {
                    continue;
                }

                pairs.Add(new Stage2CandidatePair(
                    CandidateIndex: i,
                    BaselineIndex: j,
                    Similarity: similarity,
                    LengthDiff: lengthDiff,
                    LineDiff: Math.Abs(cand.LineNumber - baseM.LineNumber)));
            }
        }

        if (pairs.Count == 0)
        {
            return matched;
        }

        pairs.Sort(static (a, b) =>
        {
            int simCmp = b.Similarity.CompareTo(a.Similarity);
            if (simCmp != 0)
            {
                return simCmp;
            }

            int lenCmp = a.LengthDiff.CompareTo(b.LengthDiff);
            if (lenCmp != 0)
            {
                return lenCmp;
            }

            int lineCmp = a.LineDiff.CompareTo(b.LineDiff);
            if (lineCmp != 0)
            {
                return lineCmp;
            }

            int candCmp = a.CandidateIndex.CompareTo(b.CandidateIndex);
            return candCmp != 0 ? candCmp : a.BaselineIndex.CompareTo(b.BaselineIndex);
        });

        foreach (Stage2CandidatePair pair in pairs)
        {
            if (matched[pair.CandidateIndex] is null && !baselineConsumed[pair.BaselineIndex])
            {
                matched[pair.CandidateIndex] = baselineMembers[pair.BaselineIndex];
                baselineConsumed[pair.BaselineIndex] = true;
            }
        }

        return matched;
    }

    internal static double ComputeParameterListSimilarity(
        IReadOnlyList<string> left,
        IReadOnlyList<string> right)
    {
        if (left.Count == 0 && right.Count == 0)
        {
            return 1.0;
        }

        if (left.Count == 0 || right.Count == 0)
        {
            return 0.0;
        }

        int m = left.Count;
        int n = right.Count;
        int[] prev = new int[n + 1];
        int[] curr = new int[n + 1];

        for (int i = 1; i <= m; i++)
        {
            for (int j = 1; j <= n; j++)
            {
                if (string.Equals(left[i - 1], right[j - 1], StringComparison.Ordinal))
                {
                    curr[j] = prev[j - 1] + 1;
                }
                else
                {
                    curr[j] = Math.Max(prev[j], curr[j - 1]);
                }
            }

            (prev, curr) = (curr, prev);
            Array.Clear(curr, 0, curr.Length);
        }

        int lcs = prev[n];
        return (2.0 * lcs) / (m + n);
    }

    private static void EvaluateMemberAgainstThresholds(
        string filePath,
        CSharpMemberComplexitySnapshot candidate,
        CSharpMemberComplexitySnapshot? baselineMember,
        int maxCc,
        int maxNesting,
        int maxCtorParams,
        List<CodeComplexityViolation> violations)
    {
        CheckSingleMetric(
            filePath,
            candidate,
            metricName: CSharpCodeComplexityAnalyzer.METRIC_CYCLOMATIC_COMPLEXITY,
            metricLabel: "圈复杂度",
            metricFlag: CodeComplexityMetricFlags.CyclomaticComplexity,
            actualValue: candidate.CyclomaticComplexity,
            baselineValue: baselineMember?.CyclomaticComplexity,
            threshold: maxCc,
            hasBaselineMember: baselineMember is not null,
            violations);

        CheckSingleMetric(
            filePath,
            candidate,
            metricName: CSharpCodeComplexityAnalyzer.METRIC_NESTING_DEPTH,
            metricLabel: "最大嵌套深度",
            metricFlag: CodeComplexityMetricFlags.NestingDepth,
            actualValue: candidate.MaxNestingDepth,
            baselineValue: baselineMember?.MaxNestingDepth,
            threshold: maxNesting,
            hasBaselineMember: baselineMember is not null,
            violations);

        CheckSingleMetric(
            filePath,
            candidate,
            metricName: CSharpCodeComplexityAnalyzer.METRIC_CONSTRUCTOR_PARAMETERS,
            metricLabel: "构造函数参数数",
            metricFlag: CodeComplexityMetricFlags.ConstructorParameters,
            actualValue: candidate.ConstructorParameterCount,
            baselineValue: baselineMember?.ConstructorParameterCount,
            threshold: maxCtorParams,
            hasBaselineMember: baselineMember is not null,
            violations);
    }

    private static void CheckSingleMetric(
        string filePath,
        CSharpMemberComplexitySnapshot candidate,
        string metricName,
        string metricLabel,
        CodeComplexityMetricFlags metricFlag,
        int? actualValue,
        int? baselineValue,
        int threshold,
        bool hasBaselineMember,
        List<CodeComplexityViolation> violations)
    {
        if (threshold <= 0 || actualValue is null)
        {
            return;
        }

        if ((candidate.ExemptMetrics & metricFlag) != 0)
        {
            return;
        }

        int actual = actualValue.Value;
        if (actual <= threshold)
        {
            return;
        }

        if (hasBaselineMember && baselineValue is not null && actual <= baselineValue.Value)
        {
            // IncrementalOnly：既有历史超标成员未恶化（持平或已改善）不报违规。
            return;
        }

        string memberDisplay = candidate.DisplayMemberName;
        string msg = hasBaselineMember && baselineValue is not null
            ? $"{filePath}:{candidate.LineNumber} {memberDisplay} {metricLabel} 从 {baselineValue.Value} 恶化至 {actual}（上限 {threshold}）"
            : $"{filePath}:{candidate.LineNumber} {memberDisplay} {metricLabel} 为 {actual}，超过上限 {threshold}";

        violations.Add(new CodeComplexityViolation
        {
            FilePath = filePath,
            MemberName = memberDisplay,
            Metric = metricName,
            ActualValue = actual,
            Threshold = threshold,
            BaselineValue = hasBaselineMember ? baselineValue : null,
            LineNumber = candidate.LineNumber,
            Message = msg
        });
    }

    private readonly record struct Stage2CandidatePair(
        int CandidateIndex,
        int BaselineIndex,
        double Similarity,
        int LengthDiff,
        int LineDiff);

    private sealed class ExactSignatureKeyComparer : IEqualityComparer<(string ContainingType, string CanonicalSignatureKey)>
    {
        public static ExactSignatureKeyComparer Instance { get; } = new();

        public bool Equals((string ContainingType, string CanonicalSignatureKey) x, (string ContainingType, string CanonicalSignatureKey) y)
            => string.Equals(x.ContainingType, y.ContainingType, StringComparison.Ordinal) &&
               string.Equals(x.CanonicalSignatureKey, y.CanonicalSignatureKey, StringComparison.Ordinal);

        public int GetHashCode((string ContainingType, string CanonicalSignatureKey) obj)
            => HashCode.Combine(
                StringComparer.Ordinal.GetHashCode(obj.ContainingType),
                StringComparer.Ordinal.GetHashCode(obj.CanonicalSignatureKey));
    }
}
