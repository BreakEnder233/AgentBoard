using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services.Presets;

/// <summary>
/// Node / TypeScript 零配置预设：解析根 `package.json` 与 workspaces 工作区依赖关系，生成包级并行测试分片。
/// </summary>
public sealed class NodeAutoSmartTestPresetProvider : ISmartTestPresetProvider
{
    public const string ID = "node-auto";
    public string PresetId => ID;
    public string DisplayName => "Node / TS 工作区自动预设";

    public bool CanDetect(string repoRoot)
    {
        return File.Exists(Path.Combine(repoRoot, "package.json"));
    }

    public SmartTestAutoDraftResult DiscoverDraft(string repoRoot, SmartTestConfig? userOverrides = null)
    {
        string fullRoot = Path.GetFullPath(repoRoot);
        string rootPkgPath = Path.Combine(fullRoot, "package.json");
        ParsedPackage rootPkg = ParsePackage(fullRoot, rootPkgPath);

        List<string> workspacePackageFiles = [];
        foreach (string pattern in rootPkg.WorkspaceGlobs)
        {
            foreach (string dir in ExpandWorkspaceDirs(fullRoot, pattern))
            {
                string pkg = Path.Combine(dir, "package.json");
                if (File.Exists(pkg))
                {
                    workspacePackageFiles.Add(pkg);
                }
            }
        }

        List<ParsedPackage> pkgs = workspacePackageFiles
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .Select(p => ParsePackage(fullRoot, p))
            .ToList();

        List<ProjectGraphNodeInfo> graphNodes = [];
        List<DeclarativeTestShardConfig> shards = [];
        List<string> notes = [];

        if (pkgs.Count > 0)
        {
            Dictionary<string, ParsedPackage> byPkgName = pkgs
                .Where(p => !string.IsNullOrWhiteSpace(p.PackageName))
                .GroupBy(p => p.PackageName, StringComparer.OrdinalIgnoreCase)
                .ToDictionary(g => g.Key, g => g.First(), StringComparer.OrdinalIgnoreCase);

            var impactedMap = PresetDiscoveryHelper.ComputeTransitiveImpactedTests(
                pkgs.Select(p => (
                    p.Id,
                    p.HasTestScript,
                    (IReadOnlyCollection<string>)p.DependencyNames
                        .Where(byPkgName.ContainsKey)
                        .Select(dep => byPkgName[dep].Id)
                        .Distinct(StringComparer.OrdinalIgnoreCase)
                        .ToList())));

            foreach (ParsedPackage pkg in pkgs)
            {
                graphNodes.Add(new ProjectGraphNodeInfo
                {
                    Id = pkg.Id,
                    Name = pkg.PackageName,
                    RelativePath = pkg.RelativePath,
                    DirectoryPrefix = pkg.DirectoryPrefix,
                    IsTestProject = pkg.HasTestScript,
                    References = pkg.DependencyNames.Where(byPkgName.ContainsKey).Select(d => byPkgName[d].Id).ToList(),
                    CoveredTestIds = impactedMap.TryGetValue(pkg.Id, out var cov) ? [.. cov] : []
                });

                if (!pkg.HasTestScript)
                {
                    continue;
                }

                HashSet<string> patterns = [$"{pkg.DirectoryPrefix}**"];
                foreach (ParsedPackage other in pkgs)
                {
                    if (impactedMap.TryGetValue(other.Id, out var otherCov) && otherCov.Contains(pkg.Id))
                    {
                        patterns.Add($"{other.DirectoryPrefix}**");
                    }
                }

                string dirTarget = pkg.DirectoryPrefix.TrimEnd('/');
                string cmd = pkg.UsesVitest
                    ? $"npm --prefix {dirTarget} run test -- --run"
                    : $"npm --prefix {dirTarget} test";
                shards.Add(new DeclarativeTestShardConfig
                {
                    Label = pkg.PackageName,
                    ShellCommand = cmd,
                    MatchPatterns = patterns.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).ToList(),
                    ParallelPolicy = Enum_TestParallelPolicy.LogicFast,
                    ParallelGroup = "node-auto-parallel",
                    RequiredFile = pkg.RelativePath
                });
            }

            notes.Add($"识别到 {pkgs.Count} 个 Node 工作区包（{shards.Count} 个可测包），已按包依赖闭包生成并发分片。");
        }
        else
        {
            string fallbackCmd = rootPkg.UsesVitest ? "npx vitest run" : "npm test";
            shards.Add(new DeclarativeTestShardConfig
            {
                Label = rootPkg.PackageName,
                ShellCommand = fallbackCmd,
                MatchPatterns = ["src/**", "tests/**", "test/**", "**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"],
                ParallelPolicy = Enum_TestParallelPolicy.LogicFast,
                RequiredFile = "package.json"
            });
            notes.Add($"识别到单包 Node/TS 仓库，已生成 {fallbackCmd} 默认预设。");
        }

        SmartTestConfig generated = new()
        {
            Preset = ID,
            ZeroImpactPatterns = ["docs/**", "**/*.md", ".gitignore"],
            FallbackFullPatterns = ["package.json", "package-lock.json", "pnpm-lock.yaml", "tsconfig.json", "tsconfig.*.json"],
            FallbackCommand = rootPkg.UsesVitest ? "npx vitest run" : "npm test",
            Shards = shards
        };

        return new SmartTestAutoDraftResult
        {
            DetectedPreset = ID,
            DisplayName = DisplayName,
            RecommendedVerifyCommands = ["@smart-test"],
            RecommendedSmartTest = DotnetAutoSmartTestPresetProvider.MergeOverrides(generated, userOverrides),
            ProjectGraph = graphNodes,
            Notes = notes
        };
    }

    private static IEnumerable<string> ExpandWorkspaceDirs(string repoRoot, string pattern)
    {
        string normalized = NonCodePathClassifier.NormalizePath(pattern).TrimEnd('/');
        if (string.IsNullOrWhiteSpace(normalized))
        {
            yield break;
        }

        if (normalized.EndsWith("/*", StringComparison.Ordinal))
        {
            string parentRel = normalized[..^2];
            string parentDir = Path.Combine(repoRoot, parentRel);
            if (!Directory.Exists(parentDir))
            {
                yield break;
            }

            foreach (string sub in Directory.EnumerateDirectories(parentDir).OrderBy(d => d, StringComparer.OrdinalIgnoreCase))
            {
                yield return sub;
            }
            yield break;
        }

        string direct = Path.Combine(repoRoot, normalized.Replace("*", string.Empty));
        if (Directory.Exists(direct))
        {
            yield return direct;
        }
    }

    private static ParsedPackage ParsePackage(string repoRoot, string pkgJsonPath)
    {
        string full = Path.GetFullPath(pkgJsonPath);
        string dir = Path.GetDirectoryName(full)!;
        string rel = NonCodePathClassifier.NormalizePath(Path.GetRelativePath(repoRoot, full));
        string prefix = PresetDiscoveryHelper.NormalizeRelativeDirPrefix(repoRoot, dir);
        string pkgName = Path.GetFileName(dir);
        bool hasTest = false;
        bool usesVitest = false;
        List<string> deps = [];
        List<string> workspaces = [];

        try
        {
            using JsonDocument doc = JsonDocument.Parse(File.ReadAllText(full));
            JsonElement root = doc.RootElement;
            if (root.TryGetProperty("name", out JsonElement nameEl) && nameEl.ValueKind == JsonValueKind.String)
            {
                pkgName = nameEl.GetString() ?? pkgName;
            }

            if (root.TryGetProperty("scripts", out JsonElement scripts) && scripts.ValueKind == JsonValueKind.Object)
            {
                if (scripts.TryGetProperty("test", out JsonElement testScript) && testScript.ValueKind == JsonValueKind.String)
                {
                    string s = testScript.GetString() ?? string.Empty;
                    hasTest = !string.IsNullOrWhiteSpace(s) && !s.Contains("no test specified", StringComparison.OrdinalIgnoreCase);
                    usesVitest = s.Contains("vitest", StringComparison.OrdinalIgnoreCase);
                }
            }

            foreach (string section in new[] { "dependencies", "devDependencies", "peerDependencies" })
            {
                if (root.TryGetProperty(section, out JsonElement depObj) && depObj.ValueKind == JsonValueKind.Object)
                {
                    foreach (JsonProperty p in depObj.EnumerateObject())
                    {
                        deps.Add(p.Name);
                        if (string.Equals(p.Name, "vitest", StringComparison.OrdinalIgnoreCase))
                        {
                            usesVitest = true;
                        }
                    }
                }
            }

            if (root.TryGetProperty("workspaces", out JsonElement wsEl))
            {
                if (wsEl.ValueKind == JsonValueKind.Array)
                {
                    foreach (JsonElement item in wsEl.EnumerateArray())
                    {
                        if (item.ValueKind == JsonValueKind.String && !string.IsNullOrWhiteSpace(item.GetString()))
                        {
                            workspaces.Add(item.GetString()!);
                        }
                    }
                }
                else if (wsEl.ValueKind == JsonValueKind.Object && wsEl.TryGetProperty("packages", out JsonElement pArr) && pArr.ValueKind == JsonValueKind.Array)
                {
                    foreach (JsonElement item in pArr.EnumerateArray())
                    {
                        if (item.ValueKind == JsonValueKind.String && !string.IsNullOrWhiteSpace(item.GetString()))
                        {
                            workspaces.Add(item.GetString()!);
                        }
                    }
                }
            }
        }
        catch
        {
            // 忽略 JSON 解析异常。
        }

        return new ParsedPackage(rel, pkgName, rel, prefix, hasTest, usesVitest, deps, workspaces);
    }

    private sealed record ParsedPackage(
        string Id,
        string PackageName,
        string RelativePath,
        string DirectoryPrefix,
        bool HasTestScript,
        bool UsesVitest,
        List<string> DependencyNames,
        List<string> WorkspaceGlobs);
}
