using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 智能测试步进展开器：把配置中的 @smart-dotnet-test / @smart-dotnet-test:full 按 Git 改动面
/// 自动缩减为受影响目录，或拆分为均衡、零遗漏且可在分片边界让路的多个独立 dotnet test 分片步骤。
/// </summary>
public static class SmartTestStepExpander
{
    private const string CORE_TESTS_PROJECT_REL = "Engine/tests/GalaxyBox.Core.Tests/GalaxyBox.Core.Tests.csproj";
    private const string CORE_TESTS_ROOT_REL = "Engine/tests/GalaxyBox.Core.Tests";
    private const string TEST_AFFINITY_REL = "Tools/TestAffinity.json";
    private const string AGENT_BOARD_SLN_REL = "Tools/AgentBoard/AgentBoard.sln";
    private const string CORE_TESTS_NAMESPACE_PREFIX = "GalaxyBox.Core.Tests.";
    private const string ARCHITECTURE_TESTS_FILTER = "FullyQualifiedName~GalaxyBox.Core.Tests.ArchitectureTests";

    private static readonly string[] IgnoredTestFolders = ["bin", "obj", "TestResults", "Harness"];

    private static readonly string[] NonServerShard1Dirs = ["Net", "Client", "Localization"];
    private static readonly string[] NonServerShard2Dirs = ["Content", "TestContent", "Modding", "Profiles", "Generation"];

    private static readonly (string Label, string Filter)[] ServerBalancedShards =
    [
        (
            "Server 1/4 (ServerHost[A-D])",
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostA|" +
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostB|" +
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostC|" +
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostD"
        ),
        (
            "Server 2/4 (ServerHost[E-I])",
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostE|" +
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostF|" +
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostG|" +
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostH|" +
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostI"
        ),
        (
            "Server 3/4 (ServerHost[其他])",
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHost&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostA&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostB&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostC&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostD&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostE&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostF&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostG&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostH&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostI"
        ),
        (
            "Server 4/4 (Server[其他])",
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHost"
        )
    ];

    public static bool ContainsSmartToken(IReadOnlyList<string> rawCommands)
    {
        return rawCommands.Any(IsSmartToken);
    }

    public static bool IsSmartToken(string command)
    {
        string trimmed = command.Trim();
        return string.Equals(trimmed, GitConsts.SMART_DOTNET_TEST_TOKEN, StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, GitConsts.SMART_DOTNET_TEST_FULL_TOKEN, StringComparison.OrdinalIgnoreCase);
    }

    public static async Task<List<ExpandedVerifyStep>> ExpandAsync(
        IReadOnlyList<string> rawCommands,
        string workingDirectory,
        BoardProjectConfig config,
        IProcessRunner processRunner,
        CancellationToken cancellationToken)
    {
        List<ExpandedVerifyStep> expanded = [];
        if (!ContainsSmartToken(rawCommands))
        {
            foreach (string raw in rawCommands)
            {
                string trimmed = raw.Trim();
                if (!string.IsNullOrWhiteSpace(trimmed))
                {
                    expanded.Add(new ExpandedVerifyStep { DisplayCommand = trimmed, ShellCommand = trimmed });
                }
            }
            return expanded;
        }

        IReadOnlyList<string> changedPaths = await CollectChangedPathsAsync(
            workingDirectory,
            config,
            processRunner,
            cancellationToken).ConfigureAwait(false);
        Dictionary<string, string[]> affinityAliases = LoadAffinityAliases(workingDirectory);
        HashSet<string> allTestDirs = DiscoverCoreTestDirectories(workingDirectory);

        foreach (string raw in rawCommands)
        {
            string trimmed = raw.Trim();
            if (string.IsNullOrWhiteSpace(trimmed))
            {
                continue;
            }

            if (string.Equals(trimmed, GitConsts.SMART_DOTNET_TEST_FULL_TOKEN, StringComparison.OrdinalIgnoreCase))
            {
                expanded.AddRange(BuildStepsForChangedPaths(
                    changedPaths,
                    allTestDirs,
                    affinityAliases,
                    workingDirectory,
                    forceFullSharded: true));
            }
            else if (string.Equals(trimmed, GitConsts.SMART_DOTNET_TEST_TOKEN, StringComparison.OrdinalIgnoreCase))
            {
                expanded.AddRange(BuildStepsForChangedPaths(
                    changedPaths,
                    allTestDirs,
                    affinityAliases,
                    workingDirectory,
                    forceFullSharded: false));
            }
            else
            {
                expanded.Add(new ExpandedVerifyStep { DisplayCommand = trimmed, ShellCommand = trimmed });
            }
        }

        return expanded;
    }

    public static List<ExpandedVerifyStep> BuildStepsForChangedPaths(
        IReadOnlyList<string> changedPaths,
        IReadOnlyCollection<string> allTestDirs,
        IReadOnlyDictionary<string, string[]> affinityAliases,
        string? workingDirectory,
        bool forceFullSharded)
    {
        HashSet<string> knownTestDirs = new(allTestDirs, StringComparer.OrdinalIgnoreCase);
        bool coreTestsProjectExists = string.IsNullOrWhiteSpace(workingDirectory)
            || File.Exists(Path.Combine(workingDirectory, CORE_TESTS_PROJECT_REL));
        if (!coreTestsProjectExists)
        {
            return
            [
                new ExpandedVerifyStep
                {
                    DisplayCommand = "dotnet test Engine/GalaxyBox.sln --no-build",
                    Executable = GitConsts.DOTNET_EXECUTABLE,
                    Arguments = ["test", "Engine/GalaxyBox.sln", "--no-build"]
                }
            ];
        }

        ScopeClassification scope = ClassifyChangedPaths(changedPaths, knownTestDirs, affinityAliases);
        List<ExpandedVerifyStep> result = [];

        if (scope.NeedsAgentBoardTests &&
            (string.IsNullOrWhiteSpace(workingDirectory) || File.Exists(Path.Combine(workingDirectory, AGENT_BOARD_SLN_REL))))
        {
            result.Add(new ExpandedVerifyStep
            {
                DisplayCommand = $"智能测试 [AgentBoard] dotnet test {AGENT_BOARD_SLN_REL}",
                Executable = GitConsts.DOTNET_EXECUTABLE,
                Arguments = ["test", AGENT_BOARD_SLN_REL]
            });
        }

        if (forceFullSharded || scope.FallbackToFull)
        {
            result.AddRange(BuildFullShardedSteps(scope.SelectedDirs));
            return result;
        }

        if (!scope.HasCoreTestImpact)
        {
            return result;
        }

        if (scope.TestOnlyClassNames.Count > 0 && !scope.HasEngineSourceOrContentChange && !scope.HasBroadTestSupportChange)
        {
            string classFilter = string.Join("|", scope.TestOnlyClassNames
                .OrderBy(name => name, StringComparer.OrdinalIgnoreCase)
                .Select(name => $"FullyQualifiedName~{name}"));
            string label = scope.TestOnlyClassNames.Count <= 3
                ? string.Join(", ", scope.TestOnlyClassNames.OrderBy(name => name, StringComparer.OrdinalIgnoreCase))
                : $"{scope.TestOnlyClassNames.Count} 个变更测试类";
            result.Add(CreateCoreShardStep($"定向测试 [{label}]", classFilter));
            return result;
        }

        List<string> nonServerDirs = scope.SelectedDirs
            .Where(dir => !string.Equals(dir, "Server", StringComparison.OrdinalIgnoreCase))
            .OrderBy(dir => dir, StringComparer.OrdinalIgnoreCase)
            .ToList();
        bool includeServer = scope.SelectedDirs.Contains("Server");

        if (nonServerDirs.Count > 0)
        {
            List<string> clauses = nonServerDirs
                .Select(dir => $"FullyQualifiedName~{CORE_TESTS_NAMESPACE_PREFIX}{dir}.")
                .ToList();
            if (scope.HasEngineSourceOrContentChange)
            {
                clauses.Add(ARCHITECTURE_TESTS_FILTER);
            }

            string dirSummary = nonServerDirs.Count <= 5
                ? string.Join("/", nonServerDirs)
                : $"{string.Join("/", nonServerDirs.Take(4))} 等 {nonServerDirs.Count} 目录";
            result.Add(CreateCoreShardStep($"受影响目录 [{dirSummary}]", string.Join("|", clauses)));
        }
        else if (scope.HasEngineSourceOrContentChange && includeServer)
        {
            result.Add(CreateCoreShardStep("架构约束 [ArchitectureTests]", ARCHITECTURE_TESTS_FILTER));
        }

        if (includeServer)
        {
            foreach ((string label, string filter) in ServerBalancedShards)
            {
                result.Add(CreateCoreShardStep(label, filter));
            }
        }

        return result;
    }

    private static List<ExpandedVerifyStep> BuildFullShardedSteps(HashSet<string> priorityDirs)
    {
        string shard1Filter = string.Join("|", NonServerShard1Dirs.Select(d => $"FullyQualifiedName~{CORE_TESTS_NAMESPACE_PREFIX}{d}."));
        string shard2Filter = string.Join("|", NonServerShard2Dirs.Select(d => $"FullyQualifiedName~{CORE_TESTS_NAMESPACE_PREFIX}{d}."));

        List<string> excludedFromCatchAll = ["Server", .. NonServerShard1Dirs, .. NonServerShard2Dirs];
        string shard3Filter = string.Join("&", excludedFromCatchAll.Select(d => $"FullyQualifiedName!~{CORE_TESTS_NAMESPACE_PREFIX}{d}."));

        List<(bool Prioritized, ExpandedVerifyStep Step)> nonServerShards =
        [
            (
                priorityDirs.Overlaps(NonServerShard1Dirs),
                CreateCoreShardStep("全量分片 1/7 · Net/Client/Localization", shard1Filter)
            ),
            (
                priorityDirs.Overlaps(NonServerShard2Dirs),
                CreateCoreShardStep("全量分片 2/7 · Content/Modding/Profiles/Generation", shard2Filter)
            ),
            (
                priorityDirs.Any(d => !excludedFromCatchAll.Contains(d, StringComparer.OrdinalIgnoreCase)),
                CreateCoreShardStep("全量分片 3/7 · 核心单测/物理/存档/根测试兜底", shard3Filter)
            )
        ];

        List<ExpandedVerifyStep> ordered = nonServerShards
            .OrderByDescending(item => item.Prioritized ? 1 : 0)
            .Select(item => item.Step)
            .ToList();

        int idx = 4;
        foreach ((string label, string filter) in ServerBalancedShards)
        {
            ordered.Add(CreateCoreShardStep($"全量分片 {idx}/7 · {label}", filter));
            idx++;
        }

        return ordered;
    }

    private static ExpandedVerifyStep CreateCoreShardStep(string label, string filter)
    {
        return new ExpandedVerifyStep
        {
            DisplayCommand = $"智能测试 [{label}] dotnet test {CORE_TESTS_PROJECT_REL} --no-build",
            Executable = GitConsts.DOTNET_EXECUTABLE,
            Arguments = ["test", CORE_TESTS_PROJECT_REL, "--no-build", "--filter", filter]
        };
    }

    private static ScopeClassification ClassifyChangedPaths(
        IReadOnlyList<string> changedPaths,
        HashSet<string> knownTestDirs,
        IReadOnlyDictionary<string, string[]> affinityAliases)
    {
        ScopeClassification result = new();
        if (changedPaths.Count == 0)
        {
            result.FallbackToFull = true;
            return result;
        }

        foreach (string rawPath in changedPaths)
        {
            string normalized = rawPath.Replace('\\', '/').Trim().TrimStart('/');
            if (string.IsNullOrWhiteSpace(normalized))
            {
                continue;
            }

            if (IsZeroCoreImpactPath(normalized))
            {
                if (normalized.StartsWith("Tools/AgentBoard/", StringComparison.OrdinalIgnoreCase))
                {
                    result.NeedsAgentBoardTests = true;
                }
                continue;
            }

            if (normalized.EndsWith(".csproj", StringComparison.OrdinalIgnoreCase) ||
                normalized.EndsWith(".sln", StringComparison.OrdinalIgnoreCase) ||
                normalized.EndsWith("xunit.runner.json", StringComparison.OrdinalIgnoreCase) ||
                normalized.StartsWith("Directory.Build.", StringComparison.OrdinalIgnoreCase))
            {
                result.FallbackToFull = true;
                continue;
            }

            if (normalized.StartsWith("Engine/tests/GalaxyBox.Core.Tests/", StringComparison.OrdinalIgnoreCase))
            {
                result.HasCoreTestImpact = true;
                string rel = normalized["Engine/tests/GalaxyBox.Core.Tests/".Length..];
                string[] parts = rel.Split('/', StringSplitOptions.RemoveEmptyEntries);
                if (parts.Length < 2 || string.Equals(parts[0], "Harness", StringComparison.OrdinalIgnoreCase))
                {
                    result.FallbackToFull = true;
                    continue;
                }

                string testDir = parts[0];
                string fileName = parts[^1];
                AddIfKnown(result.SelectedDirs, knownTestDirs, testDir);

                if (fileName.EndsWith("Tests.cs", StringComparison.OrdinalIgnoreCase))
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
                continue;
            }

            if (normalized.StartsWith("Engine/tests/GalaxyBox.Modding.TestMod/", StringComparison.OrdinalIgnoreCase))
            {
                result.HasCoreTestImpact = true;
                result.HasEngineSourceOrContentChange = true;
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Modding", "TestContent", "Server"]);
                continue;
            }

            if (normalized.StartsWith("content/vanilla/", StringComparison.OrdinalIgnoreCase) ||
                normalized.StartsWith("Engine/src/GalaxyBox.Vanilla/", StringComparison.OrdinalIgnoreCase))
            {
                result.HasCoreTestImpact = true;
                result.HasEngineSourceOrContentChange = true;
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Content", "TestContent", "Server"]);
                continue;
            }

            if (normalized.StartsWith("Engine/src/", StringComparison.OrdinalIgnoreCase))
            {
                result.HasCoreTestImpact = true;
                result.HasEngineSourceOrContentChange = true;
                ClassifyEngineSourcePath(normalized, knownTestDirs, affinityAliases, result);
                continue;
            }

            result.FallbackToFull = true;
        }

        return result;
    }

    private static void ClassifyEngineSourcePath(
        string normalizedPath,
        HashSet<string> knownTestDirs,
        IReadOnlyDictionary<string, string[]> affinityAliases,
        ScopeClassification result)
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
            case "GalaxyBox.Core":
            {
                bool matched = false;
                if (!string.IsNullOrWhiteSpace(subDir) && knownTestDirs.Contains(subDir))
                {
                    result.SelectedDirs.Add(subDir);
                    matched = true;
                }

                if (!string.IsNullOrWhiteSpace(subDir) && affinityAliases.TryGetValue(subDir, out string[]? extras))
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
            case "GalaxyBox.Physics":
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Physics", "EnvironmentPhysics", "Server"]);
                break;
            case "GalaxyBox.Net":
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Net", "Server", "Client"]);
                break;
            case "GalaxyBox.Localization":
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Localization", "Client", "Content"]);
                break;
            case "GalaxyBox.ClientText":
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Client", "Localization"]);
                break;
            case "GalaxyBox.Editor.Core":
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Editor"]);
                break;
            case "GalaxyBox.Vanilla.TestContent":
            case "GalaxyBox.ContentCli":
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["TestContent", "Content"]);
                break;
            case "GalaxyBox.Server":
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Server"]);
                break;
            case "GalaxyBox.Server.Hosting":
                AddManyIfKnown(result.SelectedDirs, knownTestDirs, ["Server", "Net"]);
                result.FallbackToFull = true;
                break;
            default:
                // GalaxyBox.Modding 及未登记公共模块一律回退全量分片，确保零漏检。
                result.FallbackToFull = true;
                break;
        }
    }

    private static bool IsZeroCoreImpactPath(string normalizedPath)
    {
        return normalizedPath.StartsWith("Docs/", StringComparison.OrdinalIgnoreCase)
            || normalizedPath.StartsWith("Godot/", StringComparison.OrdinalIgnoreCase)
            || normalizedPath.StartsWith("Tools/", StringComparison.OrdinalIgnoreCase)
            || normalizedPath.StartsWith("Temp/", StringComparison.OrdinalIgnoreCase)
            || normalizedPath.StartsWith(".agents/", StringComparison.OrdinalIgnoreCase)
            || normalizedPath.StartsWith(".github/", StringComparison.OrdinalIgnoreCase)
            || normalizedPath.EndsWith(".md", StringComparison.OrdinalIgnoreCase)
            || string.Equals(normalizedPath, ".agentboard.json", StringComparison.OrdinalIgnoreCase)
            || string.Equals(normalizedPath, ".gitignore", StringComparison.OrdinalIgnoreCase)
            || string.Equals(normalizedPath, ".editorconfig", StringComparison.OrdinalIgnoreCase);
    }

    private static async Task<IReadOnlyList<string>> CollectChangedPathsAsync(
        string workingDirectory,
        BoardProjectConfig config,
        IProcessRunner processRunner,
        CancellationToken cancellationToken)
    {
        HashSet<string> paths = new(StringComparer.OrdinalIgnoreCase);
        string baseRef = string.IsNullOrWhiteSpace(config.RemoteName)
            ? config.BaseBranch
            : $"{config.RemoteName}/{config.BaseBranch}";

        CommandExecutionResult diffRes = await processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["diff", "--name-only", $"{baseRef}...HEAD"],
            workingDirectory,
            TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
            cancellationToken).ConfigureAwait(false);

        if (!diffRes.Succeeded && !string.IsNullOrWhiteSpace(config.RemoteName))
        {
            diffRes = await processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["diff", "--name-only", $"{config.BaseBranch}...HEAD"],
                workingDirectory,
                TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
                cancellationToken).ConfigureAwait(false);
        }

        if (diffRes.Succeeded && !string.IsNullOrWhiteSpace(diffRes.StandardOutput))
        {
            foreach (string line in diffRes.StandardOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
            {
                string trimmed = line.Trim();
                if (!string.IsNullOrWhiteSpace(trimmed))
                {
                    paths.Add(trimmed);
                }
            }
        }

        CommandExecutionResult statusRes = await processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["status", "--porcelain"],
            workingDirectory,
            TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
            cancellationToken).ConfigureAwait(false);

        if (statusRes.Succeeded && !string.IsNullOrWhiteSpace(statusRes.StandardOutput))
        {
            foreach (string rawLine in statusRes.StandardOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
            {
                if (rawLine.Length < 4)
                {
                    continue;
                }

                string pathPart = rawLine[3..].Trim().Trim('"');
                int renameIdx = pathPart.IndexOf(" -> ", StringComparison.Ordinal);
                if (renameIdx >= 0)
                {
                    string oldPath = pathPart[..renameIdx].Trim().Trim('"');
                    string newPath = pathPart[(renameIdx + 4)..].Trim().Trim('"');
                    if (!string.IsNullOrWhiteSpace(oldPath)) paths.Add(oldPath);
                    if (!string.IsNullOrWhiteSpace(newPath)) paths.Add(newPath);
                }
                else if (!string.IsNullOrWhiteSpace(pathPart))
                {
                    paths.Add(pathPart);
                }
            }
        }

        return paths.ToList();
    }

    private static Dictionary<string, string[]> LoadAffinityAliases(string workingDirectory)
    {
        Dictionary<string, string[]> result = new(StringComparer.OrdinalIgnoreCase);
        string affinityPath = Path.Combine(workingDirectory, TEST_AFFINITY_REL);
        if (!File.Exists(affinityPath))
        {
            return result;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(File.ReadAllText(affinityPath));
            if (doc.RootElement.TryGetProperty("aliases", out JsonElement aliasesEl) && aliasesEl.ValueKind == JsonValueKind.Object)
            {
                foreach (JsonProperty prop in aliasesEl.EnumerateObject())
                {
                    if (prop.Value.ValueKind == JsonValueKind.Array)
                    {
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
                }
            }
        }
        catch
        {
            // 映射表损坏时回退全量分片。
        }

        return result;
    }

    private static HashSet<string> DiscoverCoreTestDirectories(string workingDirectory)
    {
        HashSet<string> dirs = new(StringComparer.OrdinalIgnoreCase);
        string testRoot = Path.Combine(workingDirectory, CORE_TESTS_ROOT_REL);
        if (!Directory.Exists(testRoot))
        {
            return dirs;
        }

        foreach (string dir in Directory.GetDirectories(testRoot))
        {
            string name = Path.GetFileName(dir);
            if (!IgnoredTestFolders.Contains(name, StringComparer.OrdinalIgnoreCase))
            {
                dirs.Add(name);
            }
        }

        return dirs;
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

    private sealed class ScopeClassification
    {
        public bool FallbackToFull { get; set; }
        public bool HasCoreTestImpact { get; set; }
        public bool HasEngineSourceOrContentChange { get; set; }
        public bool HasBroadTestSupportChange { get; set; }
        public bool NeedsAgentBoardTests { get; set; }
        public HashSet<string> SelectedDirs { get; } = new(StringComparer.OrdinalIgnoreCase);
        public HashSet<string> TestOnlyClassNames { get; } = new(StringComparer.OrdinalIgnoreCase);
    }
}
