using System.Xml.Linq;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services.Presets;

/// <summary>
/// .NET 零配置影响面与分片推导器：解析 `.sln`/`.csproj` 与 `&lt;ProjectReference&gt;` 依赖图，
/// 自动将源码修改精确映射到直接或传递依赖的测试项目或测试子目录套件，无需手工维护冗长的 PathRules。
/// </summary>
public sealed class DotnetAutoSmartTestPresetProvider : ISmartTestPresetProvider
{
    public const string ID = "dotnet-auto";

    private static readonly string[] TestPackagePrefixes =
    [
        "Microsoft.NET.Test.Sdk",
        "xunit",
        "NUnit",
        "MSTest.TestFramework",
        "TUnit"
    ];

    public string PresetId => ID;
    public string DisplayName => ".NET 自动依赖图与分片预设";

    public bool CanDetect(string repoRoot)
    {
        return PresetDiscoveryHelper.EnumerateFilesBounded(repoRoot, "*.csproj", maxDepth: 4).Count > 0
            || PresetDiscoveryHelper.EnumerateFilesBounded(repoRoot, "*.sln", maxDepth: 2).Count > 0
            || PresetDiscoveryHelper.EnumerateFilesBounded(repoRoot, "*.slnx", maxDepth: 2).Count > 0;
    }

    public SmartTestAutoDraftResult DiscoverDraft(string repoRoot, SmartTestConfig? userOverrides = null)
    {
        string fullRoot = Path.GetFullPath(repoRoot);
        List<string> slnFiles = PresetDiscoveryHelper.EnumerateFilesBounded(fullRoot, "*.sln", maxDepth: 2)
            .Concat(PresetDiscoveryHelper.EnumerateFilesBounded(fullRoot, "*.slnx", maxDepth: 2))
            .OrderBy(p => p.Length)
            .ThenBy(p => p, StringComparer.OrdinalIgnoreCase)
            .ToList();
        List<string> csprojFiles = PresetDiscoveryHelper.EnumerateFilesBounded(fullRoot, "*.csproj", maxDepth: 4);

        List<ParsedCsproj> projects = csprojFiles
            .Select(path => ParseProject(fullRoot, path))
            .ToList();

        HashSet<string> knownProjectIds = projects.Select(p => p.Id).ToHashSet(StringComparer.OrdinalIgnoreCase);
        var impactedTestsMap = PresetDiscoveryHelper.ComputeTransitiveImpactedTests(
            projects.Select(p => (p.Id, p.IsTestProject, (IReadOnlyCollection<string>)p.References.Where(knownProjectIds.Contains).ToList())));

        List<ProjectGraphNodeInfo> graphNodes = projects
            .Select(p => new ProjectGraphNodeInfo
            {
                Id = p.Id,
                Name = p.Name,
                RelativePath = p.RelativePath,
                DirectoryPrefix = p.DirectoryPrefix,
                IsTestProject = p.IsTestProject,
                References = p.References.Where(knownProjectIds.Contains).ToList(),
                CoveredTestIds = impactedTestsMap.TryGetValue(p.Id, out HashSet<string>? cov)
                    ? cov.OrderBy(x => x, StringComparer.OrdinalIgnoreCase).ToList()
                    : []
            })
            .ToList();

        string buildTarget = slnFiles.Count > 0
            ? NonCodePathClassifier.NormalizePath(Path.GetRelativePath(fullRoot, slnFiles[0]))
            : (projects.FirstOrDefault()?.RelativePath ?? ".");

        List<ParsedCsproj> testProjects = projects.Where(p => p.IsTestProject).ToList();
        List<string> notes = [];

        SmartTestConfig generated;
        if (testProjects.Count >= 2)
        {
            generated = BuildMultiTestProjectSmartConfig(projects, testProjects, impactedTestsMap, buildTarget);
            notes.Add($"识别到 {testProjects.Count} 个 .NET 测试项目，已基于 ProjectReference 传递闭包生成精准增量分片与同组并行调度。");
        }
        else if (testProjects.Count == 1)
        {
            generated = BuildSingleTestProjectSmartConfig(fullRoot, projects, testProjects[0], buildTarget, notes);
        }
        else
        {
            generated = new SmartTestConfig
            {
                Preset = ID,
                ZeroImpactPatterns = ["docs/**", "**/*.md", ".gitignore"],
                FallbackFullPatterns = ["Directory.Build.*", "*.sln", "*.slnx", "global.json"],
                FallbackCommand = $"dotnet test {buildTarget} -c Release --no-build"
            };
            notes.Add("未显式检测到标准测试项目标记，已生成单目标 Release 回退验证配置。");
        }

        List<string> recommendedVerify =
        [
            $"dotnet build {buildTarget} -c Release",
            "@smart-test"
        ];

        return new SmartTestAutoDraftResult
        {
            DetectedPreset = ID,
            DisplayName = DisplayName,
            RecommendedVerifyCommands = recommendedVerify,
            RecommendedSmartTest = MergeOverrides(generated, userOverrides),
            ProjectGraph = graphNodes,
            Notes = notes
        };
    }

    private static SmartTestConfig BuildMultiTestProjectSmartConfig(
        List<ParsedCsproj> allProjects,
        List<ParsedCsproj> testProjects,
        Dictionary<string, HashSet<string>> impactedTestsMap,
        string buildTarget)
    {
        List<DeclarativeTestShardConfig> shards = [];
        foreach (ParsedCsproj testProj in testProjects)
        {
            HashSet<string> patterns = [];
            if (!string.IsNullOrEmpty(testProj.DirectoryPrefix))
            {
                patterns.Add($"{testProj.DirectoryPrefix}**");
            }
            else
            {
                patterns.Add(testProj.RelativePath);
            }

            foreach (ParsedCsproj srcProj in allProjects)
            {
                if (impactedTestsMap.TryGetValue(srcProj.Id, out HashSet<string>? covered) &&
                    covered.Contains(testProj.Id) &&
                    !string.IsNullOrEmpty(srcProj.DirectoryPrefix))
                {
                    patterns.Add($"{srcProj.DirectoryPrefix}**");
                }
            }

            shards.Add(new DeclarativeTestShardConfig
            {
                Label = testProj.Name,
                Executable = GitConsts.DOTNET_EXECUTABLE,
                Arguments = [SmartTestConsts.DOTNET_TEST_SUBCOMMAND, testProj.RelativePath, "-c", "Release", "--no-build"],
                MatchPatterns = patterns.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).ToList(),
                ParallelPolicy = Enum_TestParallelPolicy.LogicFast,
                ParallelGroup = "dotnet-auto-parallel",
                RequiredFile = testProj.RelativePath
            });
        }

        return new SmartTestConfig
        {
            Preset = ID,
            ZeroImpactPatterns = ["docs/**", "**/*.md", ".gitignore", ".editorconfig"],
            FallbackFullPatterns = ["Directory.Build.*", "*.sln", "*.slnx", "global.json", ".config/dotnet-tools.json"],
            FilterCommandTemplate = $"dotnet test {buildTarget} -c Release --no-build --filter \"{{filter}}\"",
            FallbackCommand = $"dotnet test {buildTarget} -c Release --no-build",
            Shards = shards
        };
    }

    private static SmartTestConfig BuildSingleTestProjectSmartConfig(
        string repoRoot,
        List<ParsedCsproj> allProjects,
        ParsedCsproj testProj,
        string buildTarget,
        List<string> notes)
    {
        string testProjDir = Path.GetDirectoryName(testProj.FullPath)!;
        SuiteTestDiscoveryConfig discovery = new()
        {
            TestRootPath = testProj.DirectoryPrefix.TrimEnd('/'),
            RequiredProjectPath = testProj.RelativePath,
            IgnoredFolders = ["bin", "obj", "TestResults", ".git"],
            TestFileSuffix = "Tests.cs",
            CoreTestsPrefix = testProj.DirectoryPrefix
        };

        HashSet<string> knownSuites = SmartTestScopeClassifier.DiscoverTestDirectories(repoRoot, discovery);
        List<SmartTestPathRuleConfig> pathRules = [];

        if (!string.IsNullOrEmpty(testProj.DirectoryPrefix))
        {
            pathRules.Add(new SmartTestPathRuleConfig
            {
                MatchPrefix = testProj.DirectoryPrefix,
                MarksCoreImpact = true,
                MarksSourceChange = false
            });
        }

        foreach (ParsedCsproj srcProj in allProjects.Where(p => !p.IsTestProject && !string.IsNullOrEmpty(p.DirectoryPrefix)))
        {
            string? matchedSuite = FindBestSuiteMatch(srcProj.Name, knownSuites);
            if (!string.IsNullOrWhiteSpace(matchedSuite))
            {
                pathRules.Add(new SmartTestPathRuleConfig
                {
                    MatchPrefix = srcProj.DirectoryPrefix,
                    TargetSuites = [matchedSuite],
                    MarksCoreImpact = true,
                    MarksSourceChange = true
                });
            }
            else
            {
                pathRules.Add(new SmartTestPathRuleConfig
                {
                    MatchPrefix = srcProj.DirectoryPrefix,
                    FallbackToFullIfUnmatched = true,
                    MarksCoreImpact = true,
                    MarksSourceChange = true
                });
            }
        }

        if (knownSuites.Count >= 2)
        {
            notes.Add($"识别到单测试项目 {testProj.Name}（含 {knownSuites.Count} 个子套件目录），已开启 DynamicSharding 自动均衡分片。");
            return new SmartTestConfig
            {
                Preset = ID,
                ZeroImpactPatterns = ["docs/**", "**/*.md", ".gitignore", ".editorconfig"],
                FallbackFullPatterns = ["Directory.Build.*", "*.sln", "*.slnx", "global.json"],
                FilterCommandTemplate = $"dotnet test {testProj.RelativePath} -c Release --no-build --filter \"{{filter}}\"",
                FallbackCommand = $"dotnet test {testProj.RelativePath} -c Release --no-build",
                SuiteSharding = new SuiteShardingConfig
                {
                    Runner = new SuiteRunnerConfig
                    {
                        Executable = GitConsts.DOTNET_EXECUTABLE,
                        ArgumentsTemplate = [SmartTestConsts.DOTNET_TEST_SUBCOMMAND, "{target}", "-c", "Release", "--no-build", "--filter", "{filter}"],
                        SuiteFilterTemplate = $"FullyQualifiedName~{testProj.Name}.{{suite}}.",
                        SuiteExcludeTemplate = $"FullyQualifiedName!~{testProj.Name}.{{suite}}.",
                        ClassFilterTemplate = "FullyQualifiedName~{className}",
                        FallbackCommand = $"dotnet test {testProj.RelativePath} -c Release --no-build"
                    },
                    TestDiscovery = discovery,
                    PathRules = pathRules,
                    LogicFullShards =
                    [
                        new LogicShardConfig
                        {
                            Label = "All-Logic",
                            CatchAll = true,
                            ParallelPolicy = Enum_TestParallelPolicy.LogicFast
                        }
                    ]
                },
                DynamicSharding = new DynamicShardingConfig
                {
                    Enabled = true,
                    MaxShards = 4,
                    MinCoresPerShard = 2,
                    MinUnitsToShard = 4,
                    ParallelGroup = "dotnet-auto-shards",
                    DiscoveryMode = "auto"
                }
            };
        }

        notes.Add($"识别到单测试项目 {testProj.Name}，已生成标准增量测试预设。");
        HashSet<string> allSrcPatterns = allProjects
            .Where(p => !string.IsNullOrEmpty(p.DirectoryPrefix))
            .Select(p => $"{p.DirectoryPrefix}**")
            .ToHashSet(StringComparer.OrdinalIgnoreCase);

        return new SmartTestConfig
        {
            Preset = ID,
            ZeroImpactPatterns = ["docs/**", "**/*.md", ".gitignore", ".editorconfig"],
            FallbackFullPatterns = ["Directory.Build.*", "*.sln", "*.slnx", "global.json"],
            FilterCommandTemplate = $"dotnet test {testProj.RelativePath} -c Release --no-build --filter \"{{filter}}\"",
            FallbackCommand = $"dotnet test {testProj.RelativePath} -c Release --no-build",
            Shards =
            [
                new DeclarativeTestShardConfig
                {
                    Label = testProj.Name,
                    Executable = GitConsts.DOTNET_EXECUTABLE,
                    Arguments = [SmartTestConsts.DOTNET_TEST_SUBCOMMAND, testProj.RelativePath, "-c", "Release", "--no-build"],
                    MatchPatterns = allSrcPatterns.Count > 0 ? allSrcPatterns.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).ToList() : ["**/*.cs"],
                    ParallelPolicy = Enum_TestParallelPolicy.LogicFast,
                    RequiredFile = testProj.RelativePath
                }
            ]
        };
    }

    private static string? FindBestSuiteMatch(string projectName, HashSet<string> knownSuites)
    {
        if (knownSuites.Count == 0)
        {
            return null;
        }

        string lastSegment = projectName.Contains('.')
            ? projectName[(projectName.LastIndexOf('.') + 1)..]
            : projectName;
        return knownSuites.FirstOrDefault(s =>
            string.Equals(s, lastSegment, StringComparison.OrdinalIgnoreCase) ||
            string.Equals(s, projectName, StringComparison.OrdinalIgnoreCase));
    }

    private static ParsedCsproj ParseProject(string repoRoot, string csprojPath)
    {
        string fullPath = Path.GetFullPath(csprojPath);
        string dir = Path.GetDirectoryName(fullPath)!;
        string relPath = NonCodePathClassifier.NormalizePath(Path.GetRelativePath(repoRoot, fullPath));
        string name = Path.GetFileNameWithoutExtension(fullPath);
        string dirPrefix = PresetDiscoveryHelper.NormalizeRelativeDirPrefix(repoRoot, dir);

        bool isTest = name.EndsWith(".Tests", StringComparison.OrdinalIgnoreCase) ||
                      name.EndsWith(".UnitTests", StringComparison.OrdinalIgnoreCase) ||
                      name.EndsWith(".IntegrationTests", StringComparison.OrdinalIgnoreCase) ||
                      dirPrefix.Contains("/tests/", StringComparison.OrdinalIgnoreCase) ||
                      dirPrefix.StartsWith("tests/", StringComparison.OrdinalIgnoreCase);
        List<string> refs = [];

        try
        {
            XDocument doc = XDocument.Load(fullPath);
            bool? explicitIsTest = doc.Descendants()
                .FirstOrDefault(e => e.Name.LocalName == "IsTestProject")
                ?.Value.Trim() is string val && bool.TryParse(val, out bool b)
                ? b
                : null;

            if (explicitIsTest == true)
            {
                isTest = true;
            }
            else if (explicitIsTest == false)
            {
                isTest = false;
            }
            else
            {
                bool hasTestPkg = doc.Descendants()
                    .Where(e => e.Name.LocalName == "PackageReference")
                    .Select(e => e.Attribute("Include")?.Value ?? string.Empty)
                    .Any(pkg => TestPackagePrefixes.Any(p => pkg.StartsWith(p, StringComparison.OrdinalIgnoreCase)));
                if (hasTestPkg)
                {
                    isTest = true;
                }
            }

            foreach (XElement pr in doc.Descendants().Where(e => e.Name.LocalName == "ProjectReference"))
            {
                string? rawInc = pr.Attribute("Include")?.Value;
                if (string.IsNullOrWhiteSpace(rawInc))
                {
                    continue;
                }

                string normalizedInc = rawInc.Replace('\\', Path.DirectorySeparatorChar).Replace('/', Path.DirectorySeparatorChar);
                string refFull = Path.GetFullPath(Path.Combine(dir, normalizedInc));
                refs.Add(NonCodePathClassifier.NormalizePath(Path.GetRelativePath(repoRoot, refFull)));
            }
        }
        catch
        {
            // XML 解析异常时按目录与命名推断保留基础节点。
        }

        return new ParsedCsproj(relPath, fullPath, relPath, name, dirPrefix, isTest, refs);
    }

    internal static SmartTestConfig MergeOverrides(SmartTestConfig generated, SmartTestConfig? overrides)
    {
        if (overrides is null)
        {
            return generated;
        }

        if (overrides.ZeroImpactPatterns.Count > 0)
        {
            generated.ZeroImpactPatterns = generated.ZeroImpactPatterns
                .Concat(overrides.ZeroImpactPatterns)
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList();
        }

        if (overrides.FallbackFullPatterns.Count > 0)
        {
            generated.FallbackFullPatterns = generated.FallbackFullPatterns
                .Concat(overrides.FallbackFullPatterns)
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList();
        }

        if (overrides.CommandPruneRules.Count > 0)
        {
            generated.CommandPruneRules = overrides.CommandPruneRules;
        }

        if (overrides.ParallelBatchRule is not null)
        {
            generated.ParallelBatchRule = overrides.ParallelBatchRule;
        }

        if (overrides.ParallelBatchRules.Count > 0)
        {
            generated.ParallelBatchRules = overrides.ParallelBatchRules;
        }

        if (!string.IsNullOrWhiteSpace(overrides.FilterCommandTemplate))
        {
            generated.FilterCommandTemplate = overrides.FilterCommandTemplate;
        }

        if (!string.IsNullOrWhiteSpace(overrides.FallbackCommand))
        {
            generated.FallbackCommand = overrides.FallbackCommand;
        }

        if (overrides.Shards.Count > 0)
        {
            generated.Shards = overrides.Shards;
        }

        if (overrides.SuiteSharding is not null)
        {
            generated.SuiteSharding = overrides.SuiteSharding;
        }

        if (overrides.DynamicSharding is not null)
        {
            generated.DynamicSharding = overrides.DynamicSharding;
        }

        if (overrides.Profiling is not null)
        {
            generated.Profiling = overrides.Profiling;
        }

        return generated;
    }

    private sealed record ParsedCsproj(
        string Id,
        string FullPath,
        string RelativePath,
        string Name,
        string DirectoryPrefix,
        bool IsTestProject,
        List<string> References);
}
