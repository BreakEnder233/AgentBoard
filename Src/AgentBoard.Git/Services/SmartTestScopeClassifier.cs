using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 智能测试改动面分类器：完全由仓库级 <see cref="SmartTestConfig"/> 与亲和配置驱动，无任何特定仓库硬编码。
/// </summary>
public static class SmartTestScopeClassifier
{
    public static TestAffinityConfig LoadAffinityConfig(string? workingDirectory, string? affinityRelativePath)
    {
        if (string.IsNullOrWhiteSpace(workingDirectory) || string.IsNullOrWhiteSpace(affinityRelativePath))
        {
            return TestAffinityConfig.Empty;
        }

        string trimmedRel = affinityRelativePath.Trim();
        if (Path.IsPathRooted(trimmedRel))
        {
            return TestAffinityConfig.Empty;
        }

        string fullRoot = Path.GetFullPath(workingDirectory);
        string rootPrefix = fullRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            + Path.DirectorySeparatorChar;
        string affinityPath = Path.GetFullPath(Path.Combine(fullRoot, trimmedRel));
        if (!affinityPath.StartsWith(rootPrefix, OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal) ||
            !File.Exists(affinityPath))
        {
            return TestAffinityConfig.Empty;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(File.ReadAllText(affinityPath));
            if (doc.RootElement.ValueKind != JsonValueKind.Object)
            {
                return TestAffinityConfig.Empty;
            }

            Dictionary<string, IReadOnlyDictionary<string, string[]>> sections = new(StringComparer.OrdinalIgnoreCase);
            foreach (JsonProperty sectionProp in doc.RootElement.EnumerateObject())
            {
                if (sectionProp.Value.ValueKind == JsonValueKind.Object)
                {
                    Dictionary<string, string[]> sectionMap = ReadAliasObject(sectionProp.Value);
                    if (sectionMap.Count > 0)
                    {
                        sections[sectionProp.Name] = sectionMap;
                    }
                }
            }

            return new TestAffinityConfig { AliasSections = sections };
        }
        catch
        {
            return TestAffinityConfig.Empty;
        }
    }

    public static HashSet<string> DiscoverTestDirectories(string? workingDirectory, SuiteTestDiscoveryConfig? discovery)
    {
        HashSet<string> dirs = new(StringComparer.OrdinalIgnoreCase);
        if (string.IsNullOrWhiteSpace(workingDirectory) ||
            discovery is null ||
            string.IsNullOrWhiteSpace(discovery.TestRootPath))
        {
            return dirs;
        }

        string testRoot = Path.Combine(workingDirectory, discovery.TestRootPath);
        if (!Directory.Exists(testRoot))
        {
            return dirs;
        }

        HashSet<string> ignored = new(
            discovery.IgnoredFolders.Count > 0 ? discovery.IgnoredFolders : SmartTestConsts.DEFAULT_IGNORED_TEST_FOLDERS,
            StringComparer.OrdinalIgnoreCase);

        foreach (string dir in Directory.GetDirectories(testRoot))
        {
            string name = Path.GetFileName(dir);
            if (!ignored.Contains(name))
            {
                dirs.Add(name);
            }
        }

        return dirs;
    }

    public static ChangedScopeClassification ClassifyChangedPaths(
        IReadOnlyList<string> changedPaths,
        HashSet<string> knownTestSuites,
        TestAffinityConfig affinity,
        SmartTestConfig? smartTest,
        IReadOnlyList<string>? customNonCodeDocPatterns = null)
    {
        ChangedScopeClassification result = new();
        List<string> normalizedPaths = changedPaths
            .Select(NonCodePathClassifier.NormalizePath)
            .Where(path => !string.IsNullOrWhiteSpace(path))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();

        result.NormalizedPaths.AddRange(normalizedPaths);
        if (normalizedPaths.Count == 0)
        {
            result.FallbackToFull = true;
            return result;
        }

        result.IsPureDocsOnly = normalizedPaths.All(p => NonCodePathClassifier.IsNonCodeDocPath(p, customNonCodeDocPatterns));
        if (smartTest is null)
        {
            if (!result.IsPureDocsOnly)
            {
                foreach (string nonDoc in normalizedPaths.Where(p => !NonCodePathClassifier.IsNonCodeDocPath(p, customNonCodeDocPatterns)))
                {
                    RecordFallbackTrigger(result, nonDoc);
                }
            }
            return result;
        }

        ScopePathMatcher.ScopeRuleSet zeroImpactRules = ScopePathMatcher.Compile(
            smartTest.ZeroImpactPatterns.Concat(SmartTestConsts.DEFAULT_ZERO_IMPACT_FILES));
        ScopePathMatcher.ScopeRuleSet fallbackFullRules = ScopePathMatcher.Compile(smartTest.FallbackFullPatterns);

        if (smartTest.SuiteSharding is not null)
        {
            ClassifyForSuiteSharding(normalizedPaths, knownTestSuites, affinity, smartTest.SuiteSharding, zeroImpactRules, fallbackFullRules, customNonCodeDocPatterns, result);
            return result;
        }

        ClassifyForDeclarativeShards(normalizedPaths, smartTest, zeroImpactRules, fallbackFullRules, customNonCodeDocPatterns, result);
        return result;
    }

    private static void ClassifyForDeclarativeShards(
        IReadOnlyList<string> normalizedPaths,
        SmartTestConfig smartTest,
        ScopePathMatcher.ScopeRuleSet zeroImpactRules,
        ScopePathMatcher.ScopeRuleSet fallbackFullRules,
        IReadOnlyList<string>? customNonCodeDocPatterns,
        ChangedScopeClassification result)
    {
        List<(DeclarativeTestShardConfig Shard, ScopePathMatcher.ScopeRuleSet Rules)> compiledShards = smartTest.Shards
            .Select(s => (s, ScopePathMatcher.Compile(s.MatchPatterns)))
            .ToList();

        HashSet<DeclarativeTestShardConfig> matched = [];
        foreach (var (shard, _) in compiledShards)
        {
            if (shard.AlwaysRun)
            {
                matched.Add(shard);
            }
        }

        foreach (string path in normalizedPaths)
        {
            if (NonCodePathClassifier.IsNonCodeDocPath(path, customNonCodeDocPatterns) || zeroImpactRules.IsMatch(path))
            {
                continue;
            }

            if (fallbackFullRules.IsMatch(path) || IsBuildTopologyFile(path))
            {
                RecordFallbackTrigger(result, path);
                continue;
            }

            bool hitAnyShard = false;
            foreach (var (shard, rules) in compiledShards)
            {
                if (!rules.IsEmpty && rules.IsMatch(path))
                {
                    matched.Add(shard);
                    hitAnyShard = true;
                }
            }

            if (!hitAnyShard)
            {
                RecordFallbackTrigger(result, path);
            }
            else
            {
                result.HasCoreTestImpact = true;
                result.HasSourceChange = true;
            }
        }

        foreach (var (shard, _) in compiledShards)
        {
            if (matched.Contains(shard))
            {
                result.MatchedDeclarativeShards.Add(shard);
            }
        }
    }

    private static void ClassifyForSuiteSharding(
        IReadOnlyList<string> normalizedPaths,
        HashSet<string> knownTestSuites,
        TestAffinityConfig affinity,
        SuiteShardingConfig suiteConfig,
        ScopePathMatcher.ScopeRuleSet zeroImpactRules,
        ScopePathMatcher.ScopeRuleSet fallbackFullRules,
        IReadOnlyList<string>? customNonCodeDocPatterns,
        ChangedScopeClassification result)
    {
        List<(SmartTestPathRuleConfig Rule, ScopePathMatcher.ScopeRuleSet PatternRules)> compiledRules = suiteConfig.PathRules
            .Select(r => (r, ScopePathMatcher.Compile(r.MatchPatterns)))
            .ToList();
        HashSet<string> addedExtraLabels = new(StringComparer.OrdinalIgnoreCase);

        foreach (string path in normalizedPaths)
        {
            if (NonCodePathClassifier.IsNonCodeDocPath(path, customNonCodeDocPatterns))
            {
                continue;
            }

            bool handledByRule = false;
            foreach (var (rule, patternRules) in compiledRules)
            {
                if (!MatchesPathRule(path, rule, patternRules))
                {
                    continue;
                }

                handledByRule = true;
                if (rule.ExtraStep is not null && addedExtraLabels.Add(rule.ExtraStep.Label))
                {
                    result.MatchedExtraSteps.Add(rule.ExtraStep);
                }

                if (rule.ZeroCoreImpact)
                {
                    break;
                }

                if (IsBuildTopologyFile(path))
                {
                    RecordFallbackTrigger(result, path);
                    break;
                }

                if (rule.MarksCoreImpact)
                {
                    result.HasCoreTestImpact = true;
                }

                if (rule.MarksSourceChange)
                {
                    result.HasSourceChange = true;
                }

                ApplySuiteRuleMatch(path, rule, suiteConfig, knownTestSuites, affinity, result);
                break;
            }

            if (handledByRule)
            {
                continue;
            }

            if (zeroImpactRules.IsMatch(path))
            {
                continue;
            }

            if (IsBuildTopologyFile(path) || fallbackFullRules.IsMatch(path))
            {
                RecordFallbackTrigger(result, path);
                continue;
            }

            RecordFallbackTrigger(result, path);
        }
    }

    private static void ApplySuiteRuleMatch(
        string normalizedPath,
        SmartTestPathRuleConfig rule,
        SuiteShardingConfig suiteConfig,
        HashSet<string> knownTestSuites,
        TestAffinityConfig affinity,
        ChangedScopeClassification result)
    {
        SuiteTestDiscoveryConfig discovery = suiteConfig.TestDiscovery;
        bool isTestSuiteRule = !rule.MarksSourceChange &&
            !string.IsNullOrWhiteSpace(discovery.CoreTestsPrefix) &&
            normalizedPath.StartsWith(NormalizePrefix(discovery.CoreTestsPrefix), StringComparison.OrdinalIgnoreCase);

        if (isTestSuiteRule)
        {
            string prefix = NormalizePrefix(discovery.CoreTestsPrefix!);
            string rel = normalizedPath[prefix.Length..];
            string[] parts = rel.Split('/', StringSplitOptions.RemoveEmptyEntries);
            if (parts.Length < 2 ||
                discovery.FallbackOnFolderNames.Contains(parts[0], StringComparer.OrdinalIgnoreCase))
            {
                RecordFallbackTrigger(result, normalizedPath);
                return;
            }

            string testSuiteDir = parts[0];
            string fileName = parts[^1];
            AddIfKnown(result.SelectedSuites, knownTestSuites, testSuiteDir);

            if (!string.IsNullOrWhiteSpace(discovery.TestFileSuffix) &&
                fileName.EndsWith(discovery.TestFileSuffix, StringComparison.OrdinalIgnoreCase))
            {
                string stem = Path.GetFileNameWithoutExtension(fileName);
                int dotIndex = stem.IndexOf('.');
                string className = dotIndex > 0 ? stem[..dotIndex] : stem;
                result.TestOnlyClassNames.Add(className);
            }
            else
            {
                result.HasBroadTestSupportChange = true;
            }
            return;
        }

        bool matched = false;
        if (rule.TargetSuites.Count > 0)
        {
            AddManyIfKnown(result.SelectedSuites, knownTestSuites, rule.TargetSuites);
            matched = true;
        }

        string subDir = string.Empty;
        if (rule.ExtractSubdirSegment.HasValue)
        {
            string[] segments = normalizedPath.Split('/', StringSplitOptions.RemoveEmptyEntries);
            int idx = rule.ExtractSubdirSegment.Value;
            if (idx >= 0 && idx < segments.Length)
            {
                subDir = segments[idx];
            }
        }

        bool subDirLooksLikeFile = !string.IsNullOrEmpty(subDir) &&
            (subDir.EndsWith(".cs", StringComparison.OrdinalIgnoreCase) ||
             subDir.EndsWith(".py", StringComparison.OrdinalIgnoreCase) ||
             subDir.EndsWith(".ts", StringComparison.OrdinalIgnoreCase) ||
             subDir.EndsWith(".js", StringComparison.OrdinalIgnoreCase));

        if (rule.MatchKnownTestDir && !string.IsNullOrWhiteSpace(subDir) && !subDirLooksLikeFile && knownTestSuites.Contains(subDir))
        {
            result.SelectedSuites.Add(subDir);
            matched = true;
        }

        if (!string.IsNullOrWhiteSpace(rule.AffinitySection) && !string.IsNullOrWhiteSpace(subDir) && !subDirLooksLikeFile)
        {
            IReadOnlyDictionary<string, string[]> section = affinity.GetSection(rule.AffinitySection);
            if (section.TryGetValue(subDir, out string[]? extras) && extras.Length > 0)
            {
                AddManyIfKnown(result.SelectedSuites, knownTestSuites, extras);
                matched = true;
            }
        }

        if (!matched && rule.FallbackToFullIfUnmatched)
        {
            RecordFallbackTrigger(result, normalizedPath);
        }
    }

    private static void RecordFallbackTrigger(ChangedScopeClassification result, string? path)
    {
        result.FallbackToFull = true;
        if (!string.IsNullOrWhiteSpace(path) &&
            !result.FallbackTriggerPaths.Contains(path, StringComparer.OrdinalIgnoreCase))
        {
            result.FallbackTriggerPaths.Add(path);
        }
    }

    private static bool MatchesPathRule(
        string normalizedPath,
        SmartTestPathRuleConfig rule,
        ScopePathMatcher.ScopeRuleSet patternRules)
    {
        if (!string.IsNullOrWhiteSpace(rule.MatchPrefix))
        {
            string prefix = NormalizePrefix(rule.MatchPrefix);
            if (normalizedPath.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return !patternRules.IsEmpty && patternRules.IsMatch(normalizedPath);
    }

    private static string NormalizePrefix(string prefix)
    {
        string normalized = NonCodePathClassifier.NormalizePath(prefix);
        return normalized.EndsWith('/') ? normalized : $"{normalized}/";
    }

    private static bool IsBuildTopologyFile(string path) =>
        path.EndsWith(SmartTestConsts.CSPROJ_EXTENSION, StringComparison.OrdinalIgnoreCase)
        || path.EndsWith(SmartTestConsts.SLN_EXTENSION, StringComparison.OrdinalIgnoreCase)
        || path.EndsWith(SmartTestConsts.SLNX_EXTENSION, StringComparison.OrdinalIgnoreCase)
        || path.EndsWith(SmartTestConsts.XUNIT_RUNNER_FILE, StringComparison.OrdinalIgnoreCase)
        || Path.GetFileName(path).StartsWith(SmartTestConsts.DIRECTORY_BUILD_PREFIX, StringComparison.OrdinalIgnoreCase);

    private static Dictionary<string, string[]> ReadAliasObject(JsonElement objEl)
    {
        Dictionary<string, string[]> result = new(StringComparer.OrdinalIgnoreCase);
        foreach (JsonProperty prop in objEl.EnumerateObject())
        {
            if (prop.Value.ValueKind != JsonValueKind.Array)
            {
                continue;
            }

            string[] values = prop.Value.EnumerateArray()
                .Where(item => item.ValueKind == JsonValueKind.String)
                .Select(item => item.GetString() ?? string.Empty)
                .Where(item => !string.IsNullOrWhiteSpace(item))
                .ToArray();
            if (values.Length > 0)
            {
                result[prop.Name] = values;
            }
        }

        return result;
    }

    private static void AddIfKnown(HashSet<string> target, HashSet<string> known, string candidate)
    {
        if (known.Count == 0 || known.Contains(candidate))
        {
            target.Add(candidate);
        }
    }

    private static void AddManyIfKnown(HashSet<string> target, HashSet<string> known, IEnumerable<string> candidates)
    {
        foreach (string candidate in candidates)
        {
            AddIfKnown(target, known, candidate);
        }
    }
}
