using System.Text.Json;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 智能测试改动面分类器：读取 TestAffinity.json 并将 Git 变更文件归类为构建裁剪标志与受影响测试目录。
/// </summary>
public static class SmartTestScopeClassifier
{
    public static TestAffinityConfig LoadAffinityConfig(string? workingDirectory)
    {
        if (string.IsNullOrWhiteSpace(workingDirectory))
        {
            return TestAffinityConfig.Empty;
        }

        string affinityPath = Path.Combine(workingDirectory, SmartTestConsts.TEST_AFFINITY_REL);
        if (!File.Exists(affinityPath))
        {
            return TestAffinityConfig.Empty;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(File.ReadAllText(affinityPath));
            Dictionary<string, string[]> coreAliases = ReadAliasObject(doc.RootElement, SmartTestConsts.JSON_ALIASES);
            Dictionary<string, string[]> hostingAliases = ReadAliasObject(doc.RootElement, SmartTestConsts.JSON_SERVER_HOSTING_SUBDIR_ALIASES);
            return new TestAffinityConfig
            {
                CoreSubdirAliases = coreAliases,
                ServerHostingSubdirAliases = hostingAliases
            };
        }
        catch
        {
            // 映射表损坏时安全退回空表，上层按保守策略回退全量分片。
            return TestAffinityConfig.Empty;
        }
    }

    public static HashSet<string> DiscoverCoreTestDirectories(string? workingDirectory)
    {
        HashSet<string> dirs = new(StringComparer.OrdinalIgnoreCase);
        if (string.IsNullOrWhiteSpace(workingDirectory))
        {
            return dirs;
        }

        string testRoot = Path.Combine(workingDirectory, SmartTestConsts.CORE_TESTS_ROOT_REL);
        if (!Directory.Exists(testRoot))
        {
            return dirs;
        }

        foreach (string dir in Directory.GetDirectories(testRoot))
        {
            string name = Path.GetFileName(dir);
            if (!SmartTestConsts.IGNORED_TEST_FOLDERS.Contains(name, StringComparer.OrdinalIgnoreCase))
            {
                dirs.Add(name);
            }
        }

        return dirs;
    }

    public static ChangedScopeClassification ClassifyChangedPaths(
        IReadOnlyList<string> changedPaths,
        HashSet<string> knownTestDirs,
        TestAffinityConfig affinity)
    {
        ChangedScopeClassification result = new();
        List<string> normalizedPaths = changedPaths
            .Select(NonCodePathClassifier.NormalizePath)
            .Where(path => !string.IsNullOrWhiteSpace(path))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();

        if (normalizedPaths.Count == 0)
        {
            result.FallbackToFull = true;
            return result;
        }

        ComputeNarrowScopeFlags(normalizedPaths, result);

        foreach (string normalized in normalizedPaths)
        {
            if (IsZeroCoreImpactPath(normalized))
            {
                if (IsAgentBoardPath(normalized))
                {
                    result.NeedsAgentBoardTests = true;
                }
                else if (IsTestGuardPath(normalized))
                {
                    result.NeedsTestGuardTests = true;
                }
                continue;
            }

            if (IsBuildTopologyFile(normalized))
            {
                result.FallbackToFull = true;
                continue;
            }

            if (normalized.StartsWith(SmartTestConsts.ENGINE_CORE_TESTS_PREFIX, StringComparison.OrdinalIgnoreCase))
            {
                ClassifyCoreTestFilePath(normalized, knownTestDirs, result);
                continue;
            }

            if (normalized.StartsWith(SmartTestConsts.ENGINE_MODDING_TESTMOD_PREFIX, StringComparison.OrdinalIgnoreCase))
            {
                result.HasCoreTestImpact = true;
                result.HasEngineSourceOrContentChange = true;
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Modding", "TestContent", SmartTestConsts.SERVER_DIR_NAME]);
                continue;
            }

            if (normalized.StartsWith(SmartTestConsts.CONTENT_VANILLA_PREFIX, StringComparison.OrdinalIgnoreCase) ||
                normalized.StartsWith(SmartTestConsts.ENGINE_VANILLA_PREFIX, StringComparison.OrdinalIgnoreCase))
            {
                result.HasCoreTestImpact = true;
                result.HasEngineSourceOrContentChange = true;
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Content", "TestContent", SmartTestConsts.SERVER_DIR_NAME]);
                continue;
            }

            if (normalized.StartsWith(SmartTestConsts.ENGINE_SRC_PREFIX, StringComparison.OrdinalIgnoreCase))
            {
                result.HasCoreTestImpact = true;
                result.HasEngineSourceOrContentChange = true;
                ClassifyEngineSourcePath(normalized, knownTestDirs, affinity, result);
                continue;
            }

            result.FallbackToFull = true;
        }

        return result;
    }

    private static void ComputeNarrowScopeFlags(
        IReadOnlyList<string> normalizedPaths,
        ChangedScopeClassification result)
    {
        bool anyDoc = normalizedPaths.Any(NonCodePathClassifier.IsNonCodeDocPath);
        bool anyGodot = normalizedPaths.Any(IsGodotPath);
        bool anyAgentBoard = normalizedPaths.Any(IsAgentBoardPath);
        bool anyTestGuard = normalizedPaths.Any(IsTestGuardPath);
        bool anyNonGodotEngine = normalizedPaths.Any(IsNonGodotEnginePath);

        result.IsPureDocsOnly = anyDoc && normalizedPaths.All(NonCodePathClassifier.IsNonCodeDocPath);
        result.IsGodotAndDocsOnly = anyGodot && normalizedPaths.All(p => IsGodotPath(p) || NonCodePathClassifier.IsNonCodeDocPath(p));
        result.IsAgentBoardAndDocsOnly = anyAgentBoard && normalizedPaths.All(p => IsAgentBoardPath(p) || NonCodePathClassifier.IsNonCodeDocPath(p));
        result.IsTestGuardAndDocsOnly = anyTestGuard && normalizedPaths.All(p => IsTestGuardPath(p) || NonCodePathClassifier.IsNonCodeDocPath(p));
        result.IsToolsOnly = (anyAgentBoard || anyTestGuard)
            && normalizedPaths.All(p => IsAgentBoardPath(p) || IsTestGuardPath(p) || NonCodePathClassifier.IsNonCodeDocPath(p));
        result.IsNonGodotEngineAndDocsOnly = anyNonGodotEngine
            && normalizedPaths.All(p => IsNonGodotEnginePath(p) || NonCodePathClassifier.IsNonCodeDocPath(p));
    }

    private static void ClassifyCoreTestFilePath(
        string normalizedPath,
        HashSet<string> knownTestDirs,
        ChangedScopeClassification result)
    {
        result.HasCoreTestImpact = true;
        string rel = normalizedPath[SmartTestConsts.ENGINE_CORE_TESTS_PREFIX.Length..];
        string[] parts = rel.Split('/', StringSplitOptions.RemoveEmptyEntries);
        if (parts.Length < 2 || string.Equals(parts[0], SmartTestConsts.HARNESS_DIR_NAME, StringComparison.OrdinalIgnoreCase))
        {
            result.FallbackToFull = true;
            return;
        }

        string testDir = parts[0];
        string fileName = parts[^1];
        AddIfKnown(result.SelectedDirs, knownTestDirs, testDir);

        if (fileName.EndsWith(SmartTestConsts.TEST_FILE_SUFFIX, StringComparison.OrdinalIgnoreCase))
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
    }

    private static void ClassifyEngineSourcePath(
        string normalizedPath,
        HashSet<string> knownTestDirs,
        TestAffinityConfig affinity,
        ChangedScopeClassification result)
    {
        string[] segments = normalizedPath.Split('/', StringSplitOptions.RemoveEmptyEntries);
        if (segments.Length < 4)
        {
            result.FallbackToFull = true;
            return;
        }

        string project = segments[2];
        string subDir = segments.Length >= 5 ? segments[3] : string.Empty;

        switch (project)
        {
            case SmartTestConsts.PROJECT_CORE:
            {
                bool matched = false;
                if (!string.IsNullOrWhiteSpace(subDir) && knownTestDirs.Contains(subDir))
                {
                    result.SelectedDirs.Add(subDir);
                    matched = true;
                }

                if (!string.IsNullOrWhiteSpace(subDir) && affinity.CoreSubdirAliases.TryGetValue(subDir, out string[]? extras))
                {
                    AddManyIfKnown(result.SelectedDirs, knownTestDirs, extras);
                    matched = true;
                }

                if (!matched)
                {
                    result.FallbackToFull = true;
                }
                break;
            }
            case SmartTestConsts.PROJECT_PHYSICS:
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, [SmartTestConsts.PHYSICS_DIR_NAME, SmartTestConsts.ENVIRONMENT_PHYSICS_DIR_NAME, SmartTestConsts.SERVER_DIR_NAME]);
                break;
            case SmartTestConsts.PROJECT_NET:
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Net", SmartTestConsts.SERVER_DIR_NAME, "Client"]);
                break;
            case SmartTestConsts.PROJECT_LOCALIZATION:
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Localization", "Client", "Content"]);
                break;
            case SmartTestConsts.PROJECT_CLIENT_TEXT:
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Client", "Localization"]);
                break;
            case SmartTestConsts.PROJECT_EDITOR_CORE:
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Editor"]);
                break;
            case SmartTestConsts.PROJECT_VANILLA_TEST_CONTENT:
            case SmartTestConsts.PROJECT_CONTENT_CLI:
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["TestContent", "Content"]);
                break;
            case SmartTestConsts.PROJECT_SERVER:
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, [SmartTestConsts.SERVER_DIR_NAME]);
                break;
            case SmartTestConsts.PROJECT_SERVER_HOSTING:
                if (!string.IsNullOrWhiteSpace(subDir)
                    && !subDir.EndsWith(".cs", StringComparison.OrdinalIgnoreCase)
                    && affinity.ServerHostingSubdirAliases.TryGetValue(subDir, out string[]? hostingTargets)
                    && hostingTargets.Length > 0)
                {
                    AddManyIfKnown(result.SelectedDirs, knownTestDirs, hostingTargets);
                }
                else
                {
                    // Hosting/Configuration/ServerComponent 及根目录文件或未登记新子目录一律安全回退全量分片。
                    result.FallbackToFull = true;
                }
                break;
            default:
                result.FallbackToFull = true;
                break;
        }
    }

    private static bool IsGodotPath(string path) =>
        path.StartsWith(SmartTestConsts.GODOT_PATH_PREFIX, StringComparison.OrdinalIgnoreCase);

    private static bool IsAgentBoardPath(string path) =>
        path.StartsWith(SmartTestConsts.TOOLS_AGENTBOARD_PREFIX, StringComparison.OrdinalIgnoreCase);

    private static bool IsTestGuardPath(string path) =>
        path.StartsWith(SmartTestConsts.TOOLS_TESTGUARD_PREFIX, StringComparison.OrdinalIgnoreCase);

    private static bool IsNonGodotEnginePath(string path) =>
        path.StartsWith(SmartTestConsts.ENGINE_TESTS_PREFIX, StringComparison.OrdinalIgnoreCase)
        || path.StartsWith(SmartTestConsts.ENGINE_SERVER_PREFIX, StringComparison.OrdinalIgnoreCase)
        || path.StartsWith(SmartTestConsts.ENGINE_CONTENT_CLI_PREFIX, StringComparison.OrdinalIgnoreCase)
        || path.StartsWith(SmartTestConsts.ENGINE_TEST_CONTENT_PREFIX, StringComparison.OrdinalIgnoreCase);

    private static bool IsBuildTopologyFile(string path) =>
        path.EndsWith(SmartTestConsts.CSPROJ_EXTENSION, StringComparison.OrdinalIgnoreCase)
        || path.EndsWith(SmartTestConsts.SLN_EXTENSION, StringComparison.OrdinalIgnoreCase)
        || path.EndsWith(SmartTestConsts.XUNIT_RUNNER_FILE, StringComparison.OrdinalIgnoreCase)
        || Path.GetFileName(path).StartsWith(SmartTestConsts.DIRECTORY_BUILD_PREFIX, StringComparison.OrdinalIgnoreCase);

    private static bool IsZeroCoreImpactPath(string normalizedPath)
    {
        if (NonCodePathClassifier.IsNonCodeDocPath(normalizedPath))
        {
            return true;
        }

        foreach (string prefix in SmartTestConsts.ZERO_CORE_IMPACT_ROOT_PREFIXES)
        {
            if (normalizedPath.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return SmartTestConsts.ZERO_CORE_IMPACT_ROOT_FILES.Contains(normalizedPath, StringComparer.OrdinalIgnoreCase);
    }

    private static Dictionary<string, string[]> ReadAliasObject(JsonElement root, string propertyName)
    {
        Dictionary<string, string[]> result = new(StringComparer.OrdinalIgnoreCase);
        if (!root.TryGetProperty(propertyName, out JsonElement objEl) || objEl.ValueKind != JsonValueKind.Object)
        {
            return result;
        }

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
