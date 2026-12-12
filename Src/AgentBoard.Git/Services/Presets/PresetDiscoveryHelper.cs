using AgentBoard.Git.Services;

namespace AgentBoard.Git.Services.Presets;

internal static class PresetDiscoveryHelper
{
    private static readonly HashSet<string> DefaultIgnoredDirs = new(StringComparer.OrdinalIgnoreCase)
    {
        "bin", "obj", "TestResults", "node_modules", ".git", ".vs", ".idea", "local", "target", "__pycache__", ".venv", "venv", "dist", "build", "vendor"
    };

    public static List<string> EnumerateFilesBounded(
        string rootDir,
        string searchPattern,
        int maxDepth = 4)
    {
        if (string.IsNullOrWhiteSpace(rootDir) || !Directory.Exists(rootDir))
        {
            return [];
        }

        string fullRoot = Path.GetFullPath(rootDir);
        List<string> found = [];
        Queue<(string Dir, int Depth)> queue = new();
        queue.Enqueue((fullRoot, 0));

        while (queue.Count > 0)
        {
            var (dir, depth) = queue.Dequeue();
            try
            {
                foreach (string file in Directory.EnumerateFiles(dir, searchPattern, SearchOption.TopDirectoryOnly)
                    .OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
                {
                    found.Add(file);
                }
            }
            catch
            {
                continue;
            }

            if (depth >= maxDepth)
            {
                continue;
            }

            try
            {
                foreach (string sub in Directory.EnumerateDirectories(dir).OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
                {
                    string name = Path.GetFileName(sub);
                    if (string.IsNullOrEmpty(name) || name.StartsWith('.') || DefaultIgnoredDirs.Contains(name))
                    {
                        continue;
                    }

                    DirectoryInfo di = new(sub);
                    if (!string.IsNullOrEmpty(di.LinkTarget) || (di.Attributes & FileAttributes.ReparsePoint) != 0)
                    {
                        continue;
                    }

                    queue.Enqueue((sub, depth + 1));
                }
            }
            catch
            {
                // 忽略无权遍历目录。
            }
        }

        return found;
    }

    public static string NormalizeRelativeDirPrefix(string repoRoot, string targetDir)
    {
        string rel = NonCodePathClassifier.NormalizePath(Path.GetRelativePath(repoRoot, targetDir));
        if (rel == "." || string.IsNullOrWhiteSpace(rel))
        {
            return string.Empty;
        }

        return rel.TrimEnd('/') + "/";
    }

    /// <summary>
    /// 给定项目及其正向引用列表，反向计算每个项目目录影响到的全部直接及传递测试项目集合。
    /// </summary>
    public static Dictionary<string, HashSet<string>> ComputeTransitiveImpactedTests(
        IEnumerable<(string Id, bool IsTest, IReadOnlyCollection<string> References)> nodes)
    {
        Dictionary<string, HashSet<string>> reverseDependents = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> testIds = new(StringComparer.OrdinalIgnoreCase);
        List<string> allIds = [];

        foreach (var (id, isTest, refs) in nodes)
        {
            allIds.Add(id);
            if (isTest)
            {
                testIds.Add(id);
            }

            foreach (string dep in refs)
            {
                if (!reverseDependents.TryGetValue(dep, out HashSet<string>? dependents))
                {
                    dependents = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
                    reverseDependents[dep] = dependents;
                }
                dependents.Add(id);
            }
        }

        Dictionary<string, HashSet<string>> impactedTestsByNode = new(StringComparer.OrdinalIgnoreCase);
        foreach (string id in allIds)
        {
            HashSet<string> visited = new(StringComparer.OrdinalIgnoreCase) { id };
            Queue<string> q = new();
            q.Enqueue(id);
            HashSet<string> impactedTests = new(StringComparer.OrdinalIgnoreCase);
            if (testIds.Contains(id))
            {
                impactedTests.Add(id);
            }

            while (q.Count > 0)
            {
                string current = q.Dequeue();
                if (!reverseDependents.TryGetValue(current, out HashSet<string>? deps))
                {
                    continue;
                }

                foreach (string dep in deps)
                {
                    if (!visited.Add(dep))
                    {
                        continue;
                    }

                    if (testIds.Contains(dep))
                    {
                        impactedTests.Add(dep);
                    }
                    q.Enqueue(dep);
                }
            }

            impactedTestsByNode[id] = impactedTests;
        }

        return impactedTestsByNode;
    }
}
