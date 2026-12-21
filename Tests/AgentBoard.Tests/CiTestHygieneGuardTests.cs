using System.Text.RegularExpressions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// 毫秒级静态守卫单测：扫描 Tests/AgentBoard.Tests/**/*.cs，在本机 dotnet test 阶段即拦截
/// 导致“本机全绿、GitHub Actions Windows Runner CI 失败”的典型脆弱测试写法。
/// </summary>
public sealed class CiTestHygieneGuardTests
{
    private static readonly Regex BareGitInitWithoutBranchRegex = new(
        @"(?:\[\s*""init""(?:\s*,\s*""--bare"")?\s*(?:,\s*[^\]""]*?)?\]|\""init\""\s*,\s*\""--bare\""\s*\))",
        RegexOptions.Compiled);

    private static readonly Regex ProcessStartInfoBlockRegex = new(
        @"new\s+(?:ProcessStartInfo)?\s*\(\s*\)\s*\{(?<body>[^{}]*RedirectStandardInput\s*=\s*(?:true|[^\r\n,;]+)[^{}]*)\}",
        RegexOptions.Compiled | RegexOptions.Singleline);

    private static readonly Regex ColdPowerShellFileNameRegex = new(
        @"FileName\s*=\s*""powershell(?:\.exe)?""",
        RegexOptions.Compiled | RegexOptions.IgnoreCase);

    // 行为: 静态守卫拦截测试中缺分支参数的git-init、缺UTF-8编码的RedirectStandardInput以及冷启动powershell.exe
    [Fact]
    public void TestSuite_CompliesWithCiDeterminismHygieneGuards()
    {
        string testsDir = ResolveTestsProjectDirectory();
        List<string> violations = [];

        foreach (string filePath in Directory.EnumerateFiles(testsDir, "*.cs", SearchOption.AllDirectories))
        {
            string fileName = Path.GetFileName(filePath);
            if (string.Equals(fileName, nameof(CiTestHygieneGuardTests) + ".cs", StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            string relPath = Path.GetRelativePath(testsDir, filePath).Replace('\\', '/');
            string content = File.ReadAllText(filePath);
            string[] lines = content.Split('\n');

            // 1) 拦截缺少 -b / --initial-branch 的 git init（兼容旧版 Git 的 fallback 行可用注释 `ci-guard: allow-bare-init` 显式声明）
            for (int i = 0; i < lines.Length; i++)
            {
                string line = lines[i];
                string trimmed = line.Trim();
                if (trimmed.StartsWith("//", StringComparison.Ordinal))
                {
                    continue;
                }

                if (line.Contains("\"init\"", StringComparison.Ordinal) &&
                    !line.Contains("\"-m\"", StringComparison.Ordinal) &&
                    !line.Contains("Prompt =", StringComparison.Ordinal) &&
                    !line.Contains("ci-guard: allow-bare-init", StringComparison.OrdinalIgnoreCase) &&
                    !line.Contains("\"-b\"", StringComparison.Ordinal) &&
                    !line.Contains("--initial-branch", StringComparison.Ordinal))
                {
                    // 仅当调用形态为 git init 参数列表（含 RunGit/RequireGit/RunAsync 或数组 ["init"]）时报告
                    if (BareGitInitWithoutBranchRegex.IsMatch(line) ||
                        (line.Contains("git", StringComparison.OrdinalIgnoreCase) && line.Contains("[\"init\"", StringComparison.Ordinal)))
                    {
                        violations.Add(
                            $"{relPath}:{i + 1} 检测到未显式指定默认分支的 git init（CI 默认 master 会导致 main 缺失）；请使用 TestGitHelper.InitRepoAsync/InitBareRepoAsync 或显式传 \"-b\", \"main\"。");
                    }
                }

                // 2) 拦截直接将 ProcessStartInfo.FileName 设为 powershell / powershell.exe 的冷启动写法
                if (ColdPowerShellFileNameRegex.IsMatch(line) &&
                    !line.Contains("ci-guard: allow-powershell", StringComparison.OrdinalIgnoreCase))
                {
                    violations.Add(
                        $"{relPath}:{i + 1} 禁止在测试中直接冷启动 powershell.exe（GitHub Actions 2 核 Runner 冷启动易超时）；请改用轻量 .cmd 桩脚本或 pwsh。");
                }
            }

            // 3) 拦截启用 RedirectStandardInput 但同上下文未设置 StandardInputEncoding 的 ProcessStartInfo
            foreach (Match m in ProcessStartInfoBlockRegex.Matches(content))
            {
                string body = m.Groups["body"].Value;
                if (body.Contains("RedirectStandardInput = false", StringComparison.Ordinal))
                {
                    continue;
                }

                int matchEnd = Math.Min(content.Length, m.Index + m.Length + 260);
                string surrounding = content[m.Index..matchEnd];
                if (!surrounding.Contains("StandardInputEncoding", StringComparison.Ordinal))
                {
                    int lineNum = content[..m.Index].Count(c => c == '\n') + 1;
                    violations.Add(
                        $"{relPath}:{lineNum} 启用 RedirectStandardInput 时必须显式设置 StandardInputEncoding（推荐无 BOM UTF-8 或复用 TestGitHelper.CreateUtf8ProcessStartInfo），避免英文 Windows CI 默认 CP437 损坏中文 stdin。");
                }
            }
        }

        Assert.True(
            violations.Count == 0,
            "检测到违反 CI 测试确定性守卫的写法：\n - " + string.Join("\n - ", violations));
    }

    private static string ResolveTestsProjectDirectory()
    {
        DirectoryInfo? dir = new(AppContext.BaseDirectory);
        while (dir is not null)
        {
            string candidate = Path.Combine(dir.FullName, "Tests", "AgentBoard.Tests");
            if (Directory.Exists(candidate))
            {
                return candidate;
            }

            dir = dir.Parent;
        }

        throw new DirectoryNotFoundException("无法定位 Tests/AgentBoard.Tests 源码目录。");
    }
}
