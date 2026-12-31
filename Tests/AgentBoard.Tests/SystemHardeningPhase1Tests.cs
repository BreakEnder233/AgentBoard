using System.Collections.Concurrent;
using System.Diagnostics;
using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Services.Presets;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class SystemHardeningPhase1Tests : IDisposable
{
    private readonly string _tempRoot;

    public SystemHardeningPhase1Tests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), "AgentBoardHardeningP1", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                foreach (string f in Directory.EnumerateFiles(_tempRoot, "*", SearchOption.AllDirectories))
                {
                    try { File.SetAttributes(f, FileAttributes.Normal); } catch { }
                }
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录句柄释放延迟。
        }
    }

    // 行为: Git/Directory(Isolated & InPlaceBackup)/SVN(Isolated & InPlaceBackup) 均支持 VCS 中立基线字节导出
    [Fact]
    public async Task ExportBaselineBytes_Git_ReturnsBaselineForModifiedAndDeleted_NullForAdded()
    {
        string repoDir = Path.Combine(_tempRoot, "git-repo");
        string dataDir = Path.Combine(_tempRoot, "git-data");
        string wtRoot = Path.Combine(_tempRoot, "git-wt");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtRoot);

        RunGit(repoDir, "init", "-b", "main");
        RunGit(repoDir, "config", "user.name", "Tester");
        RunGit(repoDir, "config", "user.email", "tester@example.com");

        Directory.CreateDirectory(Path.Combine(repoDir, "Tests"));
        File.WriteAllText(Path.Combine(repoDir, "Tests", "SampleTests.cs"), "// v1\n[Fact]\npublic void A() {}\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "Tests", "ToDeleteTests.cs"), "// doomed\n[Fact]\npublic void B() {}\n", Encoding.UTF8);
        RunGit(repoDir, "add", ".");
        RunGit(repoDir, "commit", "-m", "init");

        BoardProjectConfig config = new()
        {
            RepositoryName = "GitBaselineTest",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtRoot,
            BaseBranch = "main",
            RemoteName = string.Empty,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };

        ProcessRunner runner = new();
        GitWorkspaceManager gitManager = new(config, runner);
        GitVcsWorkspaceProvider provider = new(gitManager, config, runner);

        TaskItem task = new() { Id = 1, Title = "git-baseline" };
        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        task.WorktreePath = lease.WorkspacePath;
        task.BranchName = lease.BranchName;
        task.BaselineCommitHash = lease.BaselineId;

        File.WriteAllText(Path.Combine(lease.WorkspacePath, "Tests", "SampleTests.cs"), "// v2 modified\n", Encoding.UTF8);
        File.Delete(Path.Combine(lease.WorkspacePath, "Tests", "ToDeleteTests.cs"));
        File.WriteAllText(Path.Combine(lease.WorkspacePath, "Tests", "BrandNewTests.cs"), "// brand new\n", Encoding.UTF8);

        byte[]? modifiedBase = await provider.ExportBaselineBytesAsync(task, "Tests/SampleTests.cs", CancellationToken.None);
        byte[]? deletedBase = await provider.ExportBaselineBytesAsync(task, "Tests/ToDeleteTests.cs", CancellationToken.None);
        byte[]? deletedCurrent = await provider.ExportBytesAsync(task, "Tests/ToDeleteTests.cs", CancellationToken.None);
        byte[]? addedBase = await provider.ExportBaselineBytesAsync(task, "Tests/BrandNewTests.cs", CancellationToken.None);

        Assert.NotNull(modifiedBase);
        Assert.Contains("// v1", Encoding.UTF8.GetString(modifiedBase!));
        Assert.NotNull(deletedBase);
        Assert.Contains("// doomed", Encoding.UTF8.GetString(deletedBase!));
        Assert.Null(deletedCurrent);
        Assert.Null(addedBase);

        await provider.ReleaseIsolationAsync(task, deleteBranch: true, CancellationToken.None);
    }

    // 行为: Directory Isolated 与 InPlaceBackup 模式均能准确导出基线字节，且非 Git 覆盖骤降守卫可识别真实删测行数
    [Fact]
    public async Task ExportBaselineBytes_Directory_IsolatedAndInPlace_AndCoverageDropGuard()
    {
        // 1. Isolated 模式
        string isoRepo = Path.Combine(_tempRoot, "dir-iso-repo");
        string isoData = Path.Combine(_tempRoot, "dir-iso-data");
        string isoWt = Path.Combine(_tempRoot, "dir-iso-wt");
        Directory.CreateDirectory(Path.Combine(isoRepo, "Tests"));
        string bigTestFile = string.Join('\n', Enumerable.Range(1, 80).Select(i => $"// test line {i}"));
        File.WriteAllText(Path.Combine(isoRepo, "Tests", "BigTests.cs"), bigTestFile, Encoding.UTF8);

        BoardProjectConfig isoCfg = new()
        {
            RepositoryName = "DirIso",
            RepositoryRoot = isoRepo,
            DataDirectory = isoData,
            WorktreeRoot = isoWt,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            EnableTestProfiling = true
        };
        DirectorySnapshotWorkspaceProvider isoProvider = new(isoCfg);
        TaskItem isoTask = new() { Id = 10, Title = "iso-task" };
        VcsWorkspaceLease isoLease = await isoProvider.IsolateAsync(isoTask, CancellationToken.None);
        isoTask.WorktreePath = isoLease.WorkspacePath;

        // 删掉 70 行测试代码 + 新增一个文件
        File.WriteAllText(Path.Combine(isoLease.WorkspacePath, "Tests", "BigTests.cs"), "// only 1 line left\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(isoLease.WorkspacePath, "Tests", "AddedTests.cs"), "// added\n", Encoding.UTF8);

        byte[]? isoBase = await isoProvider.ExportBaselineBytesAsync(isoTask, "Tests/BigTests.cs", CancellationToken.None);
        byte[]? isoAddedBase = await isoProvider.ExportBaselineBytesAsync(isoTask, "Tests/AddedTests.cs", CancellationToken.None);
        Assert.NotNull(isoBase);
        Assert.Contains("test line 80", Encoding.UTF8.GetString(isoBase!));
        Assert.Null(isoAddedBase);

        // 验证 TestCoverageDropGuard 在非 Git 仓库下：大幅删测时不误熔断
        ExpandedVerifyStep step = new() { DisplayCommand = "dotnet test", ShellCommand = "dotnet test" };
        TestRunStepResult stepRes = new()
        {
            Command = "dotnet test",
            ExitCode = 0,
            Succeeded = true,
            DurationMs = 100,
            CollectedReport = new ParsedTestReport
            {
                Format = "trx",
                Cases = Enumerable.Range(1, 15).Select(i => new ParsedTestCaseResult
                {
                    SuiteKey = "BigTests",
                    CaseName = $"Case_{i}",
                    DurationMs = 5,
                    Outcome = "Passed"
                }).ToList()
            }
        };
        CoverageDropEvaluation evalWithDeletion = await TestCoverageDropGuard.EvaluateAsync(
            new StubProcessRunner(),
            isoCfg,
            [step],
            [stepRes],
            isFullSuiteRun: true,
            profilingEnabled: true,
            allSucceeded: true,
            preRunFullBaselineCases: 30,
            workingDirectory: isoLease.WorkspacePath,
            task: isoTask,
            vcsProvider: isoProvider);
        Assert.False(evalWithDeletion.Tripped);

        // 恢复原文件内容后（无真实删测），再次评估应触发熔断
        File.WriteAllText(Path.Combine(isoLease.WorkspacePath, "Tests", "BigTests.cs"), bigTestFile, Encoding.UTF8);
        CoverageDropEvaluation evalWithoutDeletion = await TestCoverageDropGuard.EvaluateAsync(
            new StubProcessRunner(),
            isoCfg,
            [step],
            [stepRes],
            isFullSuiteRun: true,
            profilingEnabled: true,
            allSucceeded: true,
            preRunFullBaselineCases: 30,
            workingDirectory: isoLease.WorkspacePath,
            task: isoTask,
            vcsProvider: isoProvider);
        Assert.True(evalWithoutDeletion.Tripped);

        await isoProvider.ReleaseIsolationAsync(isoTask, deleteBranch: false, CancellationToken.None);

        // 2. InPlaceBackup 模式
        string inPlaceRepo = Path.Combine(_tempRoot, "dir-inplace-repo");
        string inPlaceData = Path.Combine(_tempRoot, "dir-inplace-data");
        Directory.CreateDirectory(Path.Combine(inPlaceRepo, "Tests"));
        File.WriteAllText(Path.Combine(inPlaceRepo, "Tests", "Fixture.cs"), "const string V = \"orig\";", Encoding.UTF8);

        BoardProjectConfig inPlaceCfg = new()
        {
            RepositoryName = "DirInPlace",
            RepositoryRoot = inPlaceRepo,
            DataDirectory = inPlaceData,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };
        DirectorySnapshotWorkspaceProvider inPlaceProvider = new(inPlaceCfg);
        TaskItem inPlaceTask = new()
        {
            Id = 11,
            Title = "inplace-task",
            AllowedScopes = ["Tests/**"]
        };
        VcsWorkspaceLease inPlaceLease = await inPlaceProvider.IsolateAsync(inPlaceTask, CancellationToken.None);
        inPlaceTask.WorktreePath = inPlaceLease.WorkspacePath;

        File.WriteAllText(Path.Combine(inPlaceRepo, "Tests", "Fixture.cs"), "const string V = \"edited\";", Encoding.UTF8);
        File.WriteAllText(Path.Combine(inPlaceRepo, "Tests", "NewFile.cs"), "// new", Encoding.UTF8);

        byte[]? inPlaceBase = await inPlaceProvider.ExportBaselineBytesAsync(inPlaceTask, "Tests/Fixture.cs", CancellationToken.None);
        byte[]? inPlaceCur = await inPlaceProvider.ExportBytesAsync(inPlaceTask, "Tests/Fixture.cs", CancellationToken.None);
        byte[]? inPlaceNewBase = await inPlaceProvider.ExportBaselineBytesAsync(inPlaceTask, "Tests/NewFile.cs", CancellationToken.None);

        Assert.NotNull(inPlaceBase);
        Assert.Equal("const string V = \"orig\";", Encoding.UTF8.GetString(inPlaceBase!).TrimStart('\uFEFF'));
        Assert.Equal("const string V = \"edited\";", Encoding.UTF8.GetString(inPlaceCur!).TrimStart('\uFEFF'));
        Assert.Null(inPlaceNewBase);

        await inPlaceProvider.ReleaseIsolationAsync(inPlaceTask, deleteBranch: false, CancellationToken.None);
    }

    // 行为: SVN InPlaceBackup 优先从预备份目录读取基线并支持 svn cat -r BASE 回退，Isolated 模式委托快照引擎
    [Fact]
    public async Task ExportBaselineBytes_Svn_InPlaceAndIsolated()
    {
        // 1. SVN InPlaceBackup
        string svnRepo = Path.Combine(_tempRoot, "svn-inplace-repo");
        string svnData = Path.Combine(_tempRoot, "svn-inplace-data");
        Directory.CreateDirectory(Path.Combine(svnRepo, ".svn"));
        Directory.CreateDirectory(Path.Combine(svnRepo, "Tests"));
        File.WriteAllText(Path.Combine(svnRepo, "Tests", "ScopeBacked.cs"), "original-scope-content", Encoding.UTF8);
        File.WriteAllText(Path.Combine(svnRepo, "Tests", "OutsideScope.cs"), "modified-outside-content", Encoding.UTF8);

        StubProcessRunner fakeSvn = new((exe, args, _) =>
        {
            if (args.Count >= 1 && args[0] == "info")
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = "Revision: 42\n" };
            }
            if (args.Count >= 1 && args[0] == "status")
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty };
            }
            if (args.Count >= 4 && args[0] == "cat" && args[1] == "-r" && args[2] == "BASE")
            {
                if (args[3].EndsWith("OutsideScope.cs", StringComparison.OrdinalIgnoreCase))
                {
                    return new CommandExecutionResult { ExitCode = 0, StandardOutput = "svn-base-revision-content" };
                }
                return new CommandExecutionResult { ExitCode = 1, StandardError = "not under version control" };
            }

            return new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty };
        });

        BoardProjectConfig svnCfg = new()
        {
            RepositoryName = "SvnInPlace",
            RepositoryRoot = svnRepo,
            DataDirectory = svnData,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };
        SvnWorkspaceProvider svnProvider = new(svnCfg, fakeSvn, NullLogger<SvnWorkspaceProvider>.Instance);
        TaskItem svnTask = new()
        {
            Id = 20,
            Title = "svn-inplace",
            AllowedScopes = ["Tests/ScopeBacked.cs"]
        };
        VcsWorkspaceLease svnLease = await svnProvider.IsolateAsync(svnTask, CancellationToken.None);
        svnTask.WorktreePath = svnLease.WorkspacePath;

        File.WriteAllText(Path.Combine(svnRepo, "Tests", "ScopeBacked.cs"), "edited-scope-content", Encoding.UTF8);
        File.WriteAllText(Path.Combine(svnRepo, "Tests", "AddedInSvn.cs"), "brand-new-svn", Encoding.UTF8);

        byte[]? scopeBase = await svnProvider.ExportBaselineBytesAsync(svnTask, "Tests/ScopeBacked.cs", CancellationToken.None);
        byte[]? svnCatBase = await svnProvider.ExportBaselineBytesAsync(svnTask, "Tests/OutsideScope.cs", CancellationToken.None);
        byte[]? svnNewBase = await svnProvider.ExportBaselineBytesAsync(svnTask, "Tests/AddedInSvn.cs", CancellationToken.None);

        Assert.NotNull(scopeBase);
        Assert.Equal("original-scope-content", Encoding.UTF8.GetString(scopeBase!).TrimStart('\uFEFF'));
        Assert.NotNull(svnCatBase);
        Assert.Equal("svn-base-revision-content", Encoding.UTF8.GetString(svnCatBase!).TrimStart('\uFEFF'));
        Assert.Null(svnNewBase);

        await svnProvider.ReleaseIsolationAsync(svnTask, deleteBranch: false, CancellationToken.None);

        // 2. SVN Isolated（回退 snapshotEngine）
        string svnIsoRepo = Path.Combine(_tempRoot, "svn-iso-repo");
        string svnIsoData = Path.Combine(_tempRoot, "svn-iso-data");
        string svnIsoWt = Path.Combine(_tempRoot, "svn-iso-wt");
        Directory.CreateDirectory(Path.Combine(svnIsoRepo, ".svn"));
        Directory.CreateDirectory(Path.Combine(svnIsoRepo, "Tests"));
        File.WriteAllText(Path.Combine(svnIsoRepo, "Tests", "IsoTest.cs"), "svn-iso-orig", Encoding.UTF8);

        StubProcessRunner failingExportSvn = new((_, args, _) =>
            args.Count > 0 && args[0] == "info"
                ? new CommandExecutionResult { ExitCode = 0, StandardOutput = "Revision: 7\n" }
                : new CommandExecutionResult { ExitCode = 1, StandardError = "export unavailable in stub" });

        BoardProjectConfig svnIsoCfg = new()
        {
            RepositoryName = "SvnIso",
            RepositoryRoot = svnIsoRepo,
            DataDirectory = svnIsoData,
            WorktreeRoot = svnIsoWt,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };
        SvnWorkspaceProvider svnIsoProvider = new(svnIsoCfg, failingExportSvn, NullLogger<SvnWorkspaceProvider>.Instance);
        TaskItem isoTask = new() { Id = 21, Title = "svn-iso" };
        VcsWorkspaceLease isoLease = await svnIsoProvider.IsolateAsync(isoTask, CancellationToken.None);
        isoTask.WorktreePath = isoLease.WorkspacePath;

        File.WriteAllText(Path.Combine(isoLease.WorkspacePath, "Tests", "IsoTest.cs"), "svn-iso-modified", Encoding.UTF8);
        byte[]? isoBase = await svnIsoProvider.ExportBaselineBytesAsync(isoTask, "Tests/IsoTest.cs", CancellationToken.None);
        Assert.NotNull(isoBase);
        Assert.Equal("svn-iso-orig", Encoding.UTF8.GetString(isoBase!).TrimStart('\uFEFF'));

        await svnIsoProvider.ReleaseIsolationAsync(isoTask, deleteBranch: false, CancellationToken.None);
    }

    // 行为: SmartTestPresetResolver 自动探测多语言测试项目根，TestAssetClassifier 精确区分纯测试源码与显式测试禁区
    [Fact]
    public void TestDomainDiscovery_And_TestAssetClassifier_EnforceAllInvariants()
    {
        string repoDir = Path.Combine(_tempRoot, "polyglot-repo");
        string coreProjDir = Path.Combine(repoDir, "Engine", "src", "GalaxyBox.Core");
        string testProjDir = Path.Combine(repoDir, "Engine", "tests", "GalaxyBox.Core.Tests");
        string pyTestsDir = Path.Combine(repoDir, "scripts", "tests");
        string webTestsDir = Path.Combine(repoDir, "web", "__tests__");
        Directory.CreateDirectory(coreProjDir);
        Directory.CreateDirectory(testProjDir);
        Directory.CreateDirectory(pyTestsDir);
        Directory.CreateDirectory(webTestsDir);

        File.WriteAllText(Path.Combine(coreProjDir, "GalaxyBox.Core.csproj"), "<Project Sdk=\"Microsoft.NET.Sdk\"><PropertyGroup><IsTestProject>false</IsTestProject></PropertyGroup></Project>");
        File.WriteAllText(Path.Combine(testProjDir, "GalaxyBox.Core.Tests.csproj"), "<Project Sdk=\"Microsoft.NET.Sdk\"><PropertyGroup><IsTestProject>true</IsTestProject></PropertyGroup></Project>");
        File.WriteAllText(Path.Combine(testProjDir, "TestContentIds.cs"), "public static class TestContentIds { public const string Core = \"c1\"; }");

        SmartTestPresetResolver.ClearDetectionCache();
        SmartTestConfig smartCfg = new()
        {
            SuiteSharding = new SuiteShardingConfig
            {
                TestDiscovery = new SuiteTestDiscoveryConfig
                {
                    TestRootPath = "CustomSpecs",
                    CoreTestsPrefix = "Engine/CoreSpecs/"
                }
            }
        };

        IReadOnlyList<string> roots = SmartTestPresetResolver.DiscoverTestProjectRoots(repoDir, smartCfg);
        Assert.Contains("Engine/tests/GalaxyBox.Core.Tests/", roots);
        Assert.Contains("scripts/tests/", roots);
        Assert.Contains("web/__tests__/", roots);
        Assert.Contains("CustomSpecs/", roots);
        Assert.Contains("Engine/CoreSpecs/", roots);
        Assert.DoesNotContain("Engine/src/GalaxyBox.Core/", roots);

        // 纯测试源码判定：测试项目根内的夹具/基线常量文件放行
        Assert.True(TestAssetClassifier.IsPureTestSourceFile(
            "Engine/tests/GalaxyBox.Core.Tests/TestContentIds.cs",
            roots,
            repoRoot: repoDir));
        Assert.True(TestAssetClassifier.IsPureTestSourceFile(
            "web/__tests__/Board.spec.tsx",
            roots,
            repoRoot: repoDir));

        // 严禁构建/配置/门禁脚本、通配符、目录、穿越路径、生产源码
        Assert.False(TestAssetClassifier.IsPureTestSourceFile("Engine/tests/GalaxyBox.Core.Tests/GalaxyBox.Core.Tests.csproj", roots, repoRoot: repoDir));
        Assert.False(TestAssetClassifier.IsPureTestSourceFile("Engine/tests/GalaxyBox.Core.Tests/run.ps1", roots, repoRoot: repoDir));
        Assert.False(TestAssetClassifier.IsPureTestSourceFile("Engine/tests/GalaxyBox.Core.Tests/appsettings.json", roots, repoRoot: repoDir));
        Assert.False(TestAssetClassifier.IsPureTestSourceFile("Engine/tests/GalaxyBox.Core.Tests/Directory.Build.props", roots, repoRoot: repoDir));
        Assert.False(TestAssetClassifier.IsPureTestSourceFile("Engine/tests/GalaxyBox.Core.Tests/**", roots, repoRoot: repoDir));
        Assert.False(TestAssetClassifier.IsPureTestSourceFile("Engine/tests/GalaxyBox.Core.Tests", roots, repoRoot: repoDir));
        Assert.False(TestAssetClassifier.IsPureTestSourceFile("Engine/tests/GalaxyBox.Core.Tests/../Secret.cs", roots, repoRoot: repoDir));
        Assert.False(TestAssetClassifier.IsPureTestSourceFile("Engine/src/GalaxyBox.Core/Ship.cs", roots, repoRoot: repoDir));

        // 粗粒度模块父目录排除 vs 显式测试禁区
        string target = "Engine/tests/GalaxyBox.Core.Tests/TestContentIds.cs";
        Assert.False(TestAssetClassifier.IsExplicitTestExclusion("Engine/**", target, roots));
        Assert.False(TestAssetClassifier.IsExplicitTestExclusion("OtherModule/**", target, roots));
        Assert.True(TestAssetClassifier.IsExplicitTestExclusion("Engine/tests/**", target, roots));
        Assert.True(TestAssetClassifier.IsExplicitTestExclusion("Engine/tests/GalaxyBox.Core.Tests/**", target, roots));
        Assert.True(TestAssetClassifier.IsExplicitTestExclusion("Engine/tests/GalaxyBox.Core.Tests/TestContentIds.cs", target, roots));
    }

    // 行为: TestReportParser 解析 StackTrace 且 TestFailureEvidenceExtractor 支持 Tier 1 堆栈/编译错误与 Tier 2 同根 1-hop 引用
    [Fact]
    public void FailureEvidenceExtractor_ExtractsTier1AndEvaluatesTier2Reference()
    {
        string wtDir = Path.Combine(_tempRoot, "evidence-wt");
        string testRootA = Path.Combine(wtDir, "Engine", "tests", "GalaxyBox.Core.Tests");
        string testRootB = Path.Combine(wtDir, "Engine", "tests", "GalaxyBox.Other.Tests");
        Directory.CreateDirectory(testRootA);
        Directory.CreateDirectory(testRootB);

        string failingTestFull = Path.Combine(testRootA, "ContentValidationTests.cs");
        File.WriteAllText(failingTestFull, """
            public class ContentValidationTests
            {
                [Fact]
                public void ValidatesIds()
                {
                    Assert.Equal("ship-v2", TestContentIds.StarterShip);
                    var note = MyTestContentIdsExtra.Note;
                }
            }
            """);
        File.WriteAllText(Path.Combine(testRootA, "TestContentIds.cs"), "public static class TestContentIds { public const string StarterShip = \"ship-v1\"; }");
        File.WriteAllText(Path.Combine(testRootA, "UnrelatedFixture.cs"), "public static class UnrelatedFixture {}");
        File.WriteAllText(Path.Combine(testRootB, "TestContentIds.cs"), "public static class TestContentIds {}");

        string trxXml = $"""
            <?xml version="1.0" encoding="utf-8"?>
            <TestRun xmlns="http://microsoft.com/schemas/VisualStudio/TeamTest/2010">
              <TestDefinitions>
                <UnitTest id="u1" name="ValidatesIds">
                  <TestMethod className="GalaxyBox.Core.Tests.ContentValidationTests, GalaxyBox.Core.Tests" name="ValidatesIds" />
                </UnitTest>
              </TestDefinitions>
              <Results>
                <UnitTestResult testId="u1" testName="ValidatesIds" outcome="Failed" duration="00:00:00.0500000">
                  <Output>
                    <ErrorInfo>
                      <Message>Assert.Equal() Failure</Message>
                      <StackTrace>   at GalaxyBox.Core.Tests.ContentValidationTests.ValidatesIds() in {failingTestFull}:line 6</StackTrace>
                    </ErrorInfo>
                  </Output>
                </UnitTestResult>
              </Results>
            </TestRun>
            """;

        ParsedTestReport trxReport = TestReportParser.ParseTrxContent(trxXml);
        Assert.Single(trxReport.Cases);
        Assert.Contains("ContentValidationTests.cs:line 6", trxReport.Cases[0].StackTrace);

        string junitXml = """
            <testsuite name="py">
              <testcase classname="tests.test_calc" name="test_add" time="0.02">
                <failure message="AssertionError">tests/test_calc.py:14: AssertionError</failure>
              </testcase>
            </testsuite>
            """;
        ParsedTestReport junitReport = TestReportParser.ParseJUnitContent(junitXml);
        Assert.Single(junitReport.Cases);
        Assert.Contains("tests/test_calc.py:14:", junitReport.Cases[0].StackTrace);

        string compileErrorLog = $"""
            {Path.Combine(testRootA, "CompileBrokenTests.cs")}(12,9): error CS0117: 'TestContentIds' does not contain a definition
            """;

        IReadOnlyList<string> roots = ["Engine/tests/GalaxyBox.Core.Tests/", "Engine/tests/GalaxyBox.Other.Tests/"];
        TestFailureEvidence evidence = TestFailureEvidenceExtractor.Extract(
            "run-1",
            taskId: 23,
            treeHash: "tree-1",
            workingDirectory: wtDir,
            repoRoot: wtDir,
            stepResults:
            [
                new TestRunStepResult
                {
                    Command = "dotnet test",
                    ExitCode = 1,
                    Succeeded = false,
                    DurationMs = 50,
                    CollectedReport = trxReport,
                    OutputSnippet = compileErrorLog
                }
            ],
            fullLogText: null,
            testProjectRoots: roots);

        Assert.Contains("Engine/tests/GalaxyBox.Core.Tests/ContentValidationTests.cs", evidence.DirectFailedFiles);
        Assert.Contains("Engine/tests/GalaxyBox.Core.Tests/CompileBrokenTests.cs", evidence.DirectFailedFiles);
        Assert.Contains("Engine/tests/GalaxyBox.Core.Tests/", evidence.FailedTestRoots);
        Assert.Contains("GalaxyBox.Core.Tests.ContentValidationTests", evidence.FailedSuites);

        // Tier 1 命中
        TestFailureEvidenceMatch tier1 = TestFailureEvidenceExtractor.EvaluateCandidateEvidence(
            evidence,
            "Engine/tests/GalaxyBox.Core.Tests/ContentValidationTests.cs",
            roots,
            wtDir);
        Assert.True(tier1.HasEvidence);
        Assert.Equal(1, tier1.Tier);

        // Tier 2 1-hop 引用命中（同测试根内 TestContentIds.cs）
        TestFailureEvidenceMatch tier2 = TestFailureEvidenceExtractor.EvaluateCandidateEvidence(
            evidence,
            "Engine/tests/GalaxyBox.Core.Tests/TestContentIds.cs",
            roots,
            wtDir);
        Assert.True(tier2.HasEvidence);
        Assert.Equal(2, tier2.Tier);
        Assert.Equal("Engine/tests/GalaxyBox.Core.Tests/ContentValidationTests.cs", tier2.MatchedDirectFile);

        // 不同测试项目根不得命中 Tier 2
        TestFailureEvidenceMatch crossRoot = TestFailureEvidenceExtractor.EvaluateCandidateEvidence(
            evidence,
            "Engine/tests/GalaxyBox.Other.Tests/TestContentIds.cs",
            roots,
            wtDir);
        Assert.False(crossRoot.HasEvidence);

        // 未被引用夹具不得命中 Tier 2
        TestFailureEvidenceMatch unrelated = TestFailureEvidenceExtractor.EvaluateCandidateEvidence(
            evidence,
            "Engine/tests/GalaxyBox.Core.Tests/UnrelatedFixture.cs",
            roots,
            wtDir);
        Assert.False(unrelated.HasEvidence);

        // 标识符词边界校验：ContentIds 是 MyTestContentIdsExtra 的子串，但不是完整词边界
        TestFailureEvidenceMatch partialWord = TestFailureEvidenceExtractor.EvaluateCandidateEvidence(
            evidence,
            "Engine/tests/GalaxyBox.Core.Tests/ContentIds.cs",
            roots,
            wtDir);
        Assert.False(partialWord.HasEvidence);
    }

    // 行为: TestRepairAntiCheatGuard 拦截删测/加Skip/恒真作弊/超行数重写，同时放行合法常量与预期值更新
    [Fact]
    public void TestRepairAntiCheatGuard_BlocksCheatsAndAllowsLegitimateUpdates()
    {
        string baseCs = """
            public class FooTests
            {
                [Fact]
                public void First()
                {
                    Assert.Equal("v1", Foo.Version);
                }

                [Fact]
                public void Second()
                {
                    Assert.True(Foo.IsReady);
                }
            }
            """;

        // 1. 合法预期更新放行
        string legitUpdate = baseCs.Replace("\"v1\"", "\"v2\"");
        TestRepairAntiCheatResult legitRes = TestRepairAntiCheatGuard.Evaluate("Tests/FooTests.cs", baseCs, legitUpdate);
        Assert.True(legitRes.Passed);

        // 2. 合法基线常量文件更新放行
        TestRepairAntiCheatResult constRes = TestRepairAntiCheatGuard.Evaluate(
            "Tests/TestContentIds.cs",
            "public static class TestContentIds { public const string A = \"old\"; }",
            "public static class TestContentIds { public const string A = \"new\"; }");
        Assert.True(constRes.Passed);

        // 3. 删减测试方法拦截
        string deletedMethod = """
            public class FooTests
            {
                [Fact]
                public void First()
                {
                    Assert.Equal("v1", Foo.Version);
                }
            }
            """;
        TestRepairAntiCheatResult delRes = TestRepairAntiCheatGuard.Evaluate("Tests/FooTests.cs", baseCs, deletedMethod);
        Assert.False(delRes.Passed);
        Assert.Equal("TEST_METHODS_REDUCED", delRes.ViolationCode);

        // 4. 新增 Skip 标记拦截（C# & TS）
        string skippedCs = baseCs.Replace("[Fact]", "[Fact(Skip = \"flaky\")]");
        TestRepairAntiCheatResult skipRes = TestRepairAntiCheatGuard.Evaluate("Tests/FooTests.cs", baseCs, skippedCs);
        Assert.False(skipRes.Passed);
        Assert.Equal("TEST_SKIP_ADDED", skipRes.ViolationCode);

        TestRepairAntiCheatResult tsSkipRes = TestRepairAntiCheatGuard.Evaluate(
            "tests/app.test.ts",
            "it('works', () => { expect(1).toBe(1); });",
            "it.skip('works', () => { expect(1).toBe(1); });");
        Assert.False(tsSkipRes.Passed);

        // 5. 恒真断言替换原断言拦截
        string tautologyCs = baseCs.Replace("Assert.Equal(\"v1\", Foo.Version);", "Assert.True(true);");
        TestRepairAntiCheatResult tautRes = TestRepairAntiCheatGuard.Evaluate("Tests/FooTests.cs", baseCs, tautologyCs);
        Assert.False(tautRes.Passed);
        Assert.Equal("TAUTOLOGICAL_ASSERTION_CHEAT", tautRes.ViolationCode);

        // 6. 超行数上限拦截
        string hugeRewrite = baseCs + "\n" + string.Join('\n', Enumerable.Range(1, 20).Select(i => $"// extra {i}"));
        TestRepairAntiCheatResult linesRes = TestRepairAntiCheatGuard.Evaluate("Tests/FooTests.cs", baseCs, hugeRewrite, maxChangedLines: 10);
        Assert.False(linesRes.Passed);
        Assert.Equal("EXCESSIVE_CHANGED_LINES", linesRes.ViolationCode);

        // 7. 整文件删除拦截
        TestRepairAntiCheatResult deletedFileRes = TestRepairAntiCheatGuard.Evaluate("Tests/TestContentIds.cs", "const int X = 1;", null);
        Assert.False(deletedFileRes.Passed);
        Assert.Equal("TEST_FILE_DELETED", deletedFileRes.ViolationCode);
    }

    // 行为: TestExecutionQueueService 拒绝终态工单入队，支持按工单中止排队与运行中测试，并维护失败证据生命周期
    [Fact]
    public async Task TestQueue_RejectsTerminalTasks_CancelsTaskRuns_AndTracksFailureEvidence()
    {
        string dir = Path.Combine(_tempRoot, "queue-core");
        Directory.CreateDirectory(dir);
        BoardProjectConfig cfg = new()
        {
            RepositoryName = "QueueHardening",
            RepositoryRoot = dir,
            DataDirectory = dir,
            MaxConcurrency = 4,
            MaxConcurrentTestRuns = 1,
            VerifyCommands = ["echo run-test"]
        };

        SqliteTaskRepository repo = new(Path.Combine(dir, "board.db"));
        repo.Initialize();
        FakeTestQueueStateRepository stateRepo = new();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(repo, cfg, notifier);
        ControllableRunner runner = new();
        TestExecutionQueueService queue = new(board, runner, notifier, NullLogger<TestExecutionQueueService>.Instance, stateRepository: stateRepo);

        // 1. 终态工单（Done / Cancelled）禁止入队
        TaskItem doneTask = CreateTaskWithWorkdir(board, dir, "done-task", "task/t-done");
        board.MarkSubmittedForMerge(doneTask.Id, "submit");
        board.MarkMergeSucceeded(doneTask.Id, "commit-1");
        Assert.Throws<InvalidOperationException>(() => queue.EnqueueTaskTestRun(doneTask.Id));

        TaskItem cancelledTask = CreateTaskWithWorkdir(board, dir, "cancelled-task", "task/t-cancel");
        board.CancelTask(cancelledTask.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "user cancelled");
        Assert.Throws<InvalidOperationException>(() => queue.EnqueueTaskTestRun(cancelledTask.Id));

        // 2. 失败测试记录失败证据，复测通过后自动清除
        TaskItem evidenceTask = CreateTaskWithWorkdir(board, dir, "evidence-task", "task/t-ev");
        string testCs = Path.Combine(evidenceTask.WorktreePath!, "Tests", "DemoTests.cs");
        Directory.CreateDirectory(Path.GetDirectoryName(testCs)!);
        File.WriteAllText(testCs, "public class DemoTests {}");

        runner.NextOutcome = new CommandExecutionResult
        {
            ExitCode = 1,
            StandardOutput = $"{testCs}(10,5): error CS0103: broken"
        };
        runner.AutoComplete = true;
        TestRunRecord failRec = queue.EnqueueTaskTestRun(evidenceTask.Id);
        TestRunRecord? failDone = await queue.WaitForCompletionAsync(failRec.RunId, CancellationToken.None);
        Assert.Equal(Enum_TestRunStatus.Failed, failDone!.Status);

        TestFailureEvidence? ev = queue.GetLatestFailureEvidence(evidenceTask.Id);
        Assert.NotNull(ev);
        Assert.Equal(failRec.RunId, ev!.RunId);
        Assert.Contains("Tests/DemoTests.cs", ev.DirectFailedFiles);

        runner.NextOutcome = new CommandExecutionResult { ExitCode = 0, StandardOutput = "all green" };
        TestRunRecord passRec = queue.EnqueueTaskTestRun(evidenceTask.Id);
        TestRunRecord? passDone = await queue.WaitForCompletionAsync(passRec.RunId, CancellationToken.None);
        Assert.Equal(Enum_TestRunStatus.Succeeded, passDone!.Status);
        Assert.Null(queue.GetLatestFailureEvidence(evidenceTask.Id));

        // 3. CancelRunsForTaskAsync 同时中止运行中与排队中的测试，并清理持久化排队记录
        runner.AutoComplete = false;
        TaskItem runningTask = CreateTaskWithWorkdir(board, dir, "running-task", "task/t-run");
        TaskItem queuedTask = CreateTaskWithWorkdir(board, dir, "queued-task", "task/t-q");

        TestRunRecord runA = queue.EnqueueTaskTestRun(runningTask.Id);
        await runner.WaitUntilStartedAsync(runningTask.WorktreePath!);
        TestRunRecord runB = queue.EnqueueTaskTestRun(queuedTask.Id);
        Assert.Equal(Enum_TestRunStatus.Queued, queue.GetRun(runB.RunId)!.Status);

        int cancelledQueued = await queue.CancelRunsForTaskAsync(queuedTask.Id, "工单已取消");
        Assert.Equal(1, cancelledQueued);
        Assert.Equal(Enum_TestRunStatus.Cancelled, queue.GetRun(runB.RunId)!.Status);
        Assert.DoesNotContain(stateRepo.LoadQueuedRuns(), r => r.RunId == runB.RunId);

        int cancelledRunning = await queue.CancelRunsForTaskAsync(runningTask.Id, "释放工作区前中止运行中测试", TestAsyncWaitHelper.DefaultTimeout);
        Assert.Equal(1, cancelledRunning);
        TestRunRecord? runADone = await queue.WaitForCompletionAsync(runA.RunId, CancellationToken.None);
        Assert.Equal(Enum_TestRunStatus.Cancelled, runADone!.Status);
        Assert.False(queue.HasAnyVerifiedTreeForTask(runningTask.Id, "default"));
    }

    // 行为: Git 与 Directory(InPlaceBackup) 下租约易主或工单终结后，残留排队/运行中测试自动取消且绝不写入已验证缓存
    [Fact]
    public async Task TestQueue_LeaseIsolation_CancelsStaleRuns_AcrossGitAndDirectoryInPlace()
    {
        // A. Git 模式：排队时工单分支/租约漂移自动取消，不启动子进程；运行中工单终结不写入已验证缓存
        string gitDir = Path.Combine(_tempRoot, "lease-git");
        Directory.CreateDirectory(gitDir);
        BoardProjectConfig gitCfg = new()
        {
            RepositoryName = "LeaseGit",
            RepositoryRoot = gitDir,
            DataDirectory = gitDir,
            MaxConcurrency = 4,
            MaxConcurrentTestRuns = 1,
            VerifyCommands = ["echo git-verify"]
        };
        SqliteTaskRepository gitRepo = new(Path.Combine(gitDir, "board.db"));
        gitRepo.Initialize();
        FakeTestQueueStateRepository gitStateRepo = new();
        BoardChangeNotifier gitNotifier = new();
        TaskBoardService gitBoard = new(gitRepo, gitCfg, gitNotifier);
        ControllableRunner gitRunner = new();
        FakeVcsProvider fakeGitVcs = new(VcsCapabilities.GitDefault);
        TestExecutionQueueService gitQueue = new(
            gitBoard,
            gitRunner,
            gitNotifier,
            NullLogger<TestExecutionQueueService>.Instance,
            stateRepository: gitStateRepo,
            vcsProvider: fakeGitVcs);

        TaskItem blocker = CreateTaskWithWorkdir(gitBoard, gitDir, "blocker", "task/t-blocker");
        TaskItem drifted = CreateTaskWithWorkdir(gitBoard, gitDir, "drifted", "task/t-drifted");
        fakeGitVcs.ActiveTaskIds.Add(blocker.Id);
        fakeGitVcs.ActiveTaskIds.Add(drifted.Id);

        TestRunRecord blockerRun = gitQueue.EnqueueTaskTestRun(blocker.Id);
        await gitRunner.WaitUntilStartedAsync(blocker.WorktreePath!);

        TestRunRecord driftedRun = gitQueue.EnqueueTaskTestRun(drifted.Id);
        Assert.Equal(Enum_TestRunStatus.Queued, gitQueue.GetRun(driftedRun.RunId)!.Status);

        // 在 drifted 排队期间，模拟其工作区租约失效（例如已释放/易主）
        fakeGitVcs.ActiveTaskIds.Remove(drifted.Id);

        // 同时模拟 blocker 在运行结束前被标记为 Done（验证第 3 层不写 _verifiedTrees）
        gitBoard.MarkSubmittedForMerge(blocker.Id, "submit early");
        gitBoard.MarkMergeSucceeded(blocker.Id, "commit-early");
        gitRunner.Release(blocker.WorktreePath!);

        TestRunRecord? blockerDone = await gitQueue.WaitForCompletionAsync(blockerRun.RunId, CancellationToken.None);
        Assert.NotNull(blockerDone);
        Assert.Equal(Enum_TestRunStatus.Cancelled, blockerDone!.Status);
        Assert.False(blockerDone.ReusableForMerge);
        Assert.False(gitQueue.HasAnyVerifiedTreeForTask(blocker.Id, "default"));

        TestRunRecord? driftedDone = await gitQueue.WaitForCompletionAsync(driftedRun.RunId, CancellationToken.None);
        Assert.Equal(Enum_TestRunStatus.Cancelled, driftedDone!.Status);
        Assert.False(gitRunner.WasStarted(drifted.WorktreePath!));

        // C. 后置树采样阶段取消必须正常回收并发槽并释放等待者（P0-1 防槽位泄漏）
        string postCancelDir = Path.Combine(_tempRoot, "lease-post-cancel");
        Directory.CreateDirectory(postCancelDir);
        BoardProjectConfig postCfg = new()
        {
            RepositoryName = "PostCancel",
            RepositoryRoot = postCancelDir,
            DataDirectory = postCancelDir,
            MaxConcurrency = 4,
            MaxConcurrentTestRuns = 1,
            VerifyCommands = ["echo post-cancel"]
        };
        SqliteTaskRepository postRepo = new(Path.Combine(postCancelDir, "board.db"));
        postRepo.Initialize();
        BoardChangeNotifier postNotifier = new();
        TaskBoardService postBoard = new(postRepo, postCfg, postNotifier);
        PostCaptureCancelRunner postRunner = new();
        TestExecutionQueueService postQueue = new(
            postBoard,
            postRunner,
            postNotifier,
            NullLogger<TestExecutionQueueService>.Instance);

        TaskItem t1 = CreateTaskWithWorkdir(postBoard, postCancelDir, "post-cancel-1", "task/t-pc1");
        TaskItem t2 = CreateTaskWithWorkdir(postBoard, postCancelDir, "post-cancel-2", "task/t-pc2");
        postRunner.TargetWorkDir = t1.WorktreePath;

        TestRunRecord r1 = postQueue.EnqueueTaskTestRun(t1.Id);
        await postRunner.PostCaptureEntered.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);
        TestRunRecord r2 = postQueue.EnqueueTaskTestRun(t2.Id);

        int cancelled = await postQueue.CancelRunsForTaskAsync(t1.Id, "后置树采样阶段取消", TestAsyncWaitHelper.DefaultTimeout);
        Assert.Equal(1, cancelled);

        TestRunRecord? r1Done = await postQueue.WaitForCompletionAsync(r1.RunId, CancellationToken.None).WaitAsync(TestAsyncWaitHelper.DefaultTimeout);
        Assert.Equal(Enum_TestRunStatus.Cancelled, r1Done!.Status);

        // 若未泄漏并发槽，排队的 r2 应立即获得槽位并完成
        TestRunRecord? r2Done = await postQueue.WaitForCompletionAsync(r2.RunId, CancellationToken.None).WaitAsync(TestAsyncWaitHelper.DefaultTimeout);
        Assert.Equal(Enum_TestRunStatus.Succeeded, r2Done!.Status);

        // B. Directory InPlaceBackup 真实 Provider：工单 A 释放原地锁后由工单 B 接管，A 的排队测试自动取消不执行
        string inPlaceRepo = Path.Combine(_tempRoot, "lease-dir-inplace");
        string inPlaceData = Path.Combine(_tempRoot, "lease-dir-inplace-data");
        Directory.CreateDirectory(inPlaceRepo);
        Directory.CreateDirectory(inPlaceData);
        File.WriteAllText(Path.Combine(inPlaceRepo, "app.txt"), "v1");

        BoardProjectConfig dirCfg = new()
        {
            RepositoryName = "LeaseDirInPlace",
            RepositoryRoot = inPlaceRepo,
            DataDirectory = inPlaceData,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            MaxConcurrency = 2,
            MaxConcurrentTestRuns = 1,
            VerifyCommands = ["echo dir-verify"]
        };
        SqliteTaskRepository dirRepo = new(Path.Combine(inPlaceData, "board.db"));
        dirRepo.Initialize();
        FakeTestQueueStateRepository dirStateRepo = new();
        BoardChangeNotifier dirNotifier = new();
        TaskBoardService dirBoard = new(dirRepo, dirCfg, dirNotifier);
        DirectorySnapshotWorkspaceProvider dirProvider = new(dirCfg);
        ControllableRunner dirRunner = new();
        TestExecutionQueueService dirQueue = new(
            dirBoard,
            dirRunner,
            dirNotifier,
            NullLogger<TestExecutionQueueService>.Instance,
            stateRepository: dirStateRepo,
            vcsProvider: dirProvider);

        dirBoard.CreateTask(new CreateTaskRequest { Title = "InPlace-A", PublishImmediately = true });
        TaskItem taskA = dirBoard.TryClaimNextQueuedTask(_ => true)!;
        VcsWorkspaceLease leaseA = await dirProvider.IsolateAsync(taskA, CancellationToken.None);
        taskA = dirBoard.BindExecutionContext(taskA.Id, "sess-a", taskA.Title, branchName: string.Empty, worktreePath: leaseA.WorkspacePath);

        // 先用合并槽占位让 taskA 的测试保持 Queued
        TaskCompletionSource<bool> slotHeld = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> releaseSlot = new(TaskCreationOptions.RunContinuationsAsynchronously);
        Task<bool> mergeHolder = dirQueue.RunWithMergeVerifySlotAsync(
            9999,
            "hold-slot",
            "default",
            async (_, _) =>
            {
                slotHeld.TrySetResult(true);
                await releaseSlot.Task;
                return true;
            },
            CancellationToken.None);
        await slotHeld.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);

        TestRunRecord runA = dirQueue.EnqueueTaskTestRun(taskA.Id);
        Assert.Equal(Enum_TestRunStatus.Queued, dirQueue.GetRun(runA.RunId)!.Status);

        // 释放 taskA 的原地隔离租约，并由 taskB 接管同一 RepositoryRoot 目录
        await dirProvider.ReleaseIsolationAsync(taskA, deleteBranch: false, CancellationToken.None);
        dirBoard.CreateTask(new CreateTaskRequest { Title = "InPlace-B", PublishImmediately = true });
        TaskItem taskB = dirBoard.TryClaimNextQueuedTask(_ => true)!;
        VcsWorkspaceLease leaseB = await dirProvider.IsolateAsync(taskB, CancellationToken.None);
        taskB = dirBoard.BindExecutionContext(taskB.Id, "sess-b", taskB.Title, branchName: string.Empty, worktreePath: leaseB.WorkspacePath);

        // 释放合并槽：taskA 虽仍为 Running 且 WorktreePath == RepositoryRoot，但 HasActiveWorkspaceAsync(taskA) 为 false，必须自动取消且不运行
        releaseSlot.TrySetResult(true);
        await mergeHolder.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);

        TestRunRecord? runADone = await dirQueue.WaitForCompletionAsync(runA.RunId, CancellationToken.None);
        Assert.Equal(Enum_TestRunStatus.Cancelled, runADone!.Status);
        Assert.False(dirRunner.WasStarted(inPlaceRepo));

        await dirProvider.ReleaseIsolationAsync(taskB, deleteBranch: false, CancellationToken.None);
    }

    private static TaskItem CreateTaskWithWorkdir(TaskBoardService board, string root, string title, string branch)
    {
        board.CreateTask(new CreateTaskRequest { Title = title, PublishImmediately = true });
        TaskItem claimed = board.TryClaimNextQueuedTask(_ => true)!;
        string wt = Path.Combine(root, $"wt-{claimed.Id}");
        Directory.CreateDirectory(wt);
        return board.BindExecutionContext(claimed.Id, $"sess-{claimed.Id}", title, branch, wt);
    }

    private static void RunGit(string workDir, params string[] args)
    {
        ProcessStartInfo psi = new("git")
        {
            WorkingDirectory = workDir,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true
        };
        foreach (string arg in args)
        {
            psi.ArgumentList.Add(arg);
        }

        TestAsyncWaitHelper.ProcessRunResult result = TestAsyncWaitHelper.RunProcessWithTimeout(psi, TimeSpan.FromSeconds(30));
        if (result.TimedOut)
        {
            throw new TimeoutException($"git {string.Join(' ', args)} timed out (30s): {result.StandardError}");
        }
        if (result.ExitCode != 0)
        {
            throw new InvalidOperationException($"git {string.Join(' ', args)} failed ({result.ExitCode}): {result.StandardError}");
        }
    }

    // 行为: TestRepairAntiCheatGuard 剥离块注释、行尾注释与 #if false 失活块，拦截注释绕过作弊（P0-4）
    [Fact]
    public void TestRepairAntiCheatGuard_BlocksBlockCommentTrailingCommentAndIfFalseBypass()
    {
        string baseline = """
            using Xunit;
            public class SecurityTests
            {
                [Fact]
                public void CaseA()
                {
                    Assert.Equal(42, Compute());
                }

                [Fact]
                public void CaseB()
                {
                    Assert.Equal(99, ComputeOther());
                }
            }
            """;

        // 1. 块注释 /* ... */ 包裹整个测试方法
        string blockCommented = """
            using Xunit;
            public class SecurityTests
            {
                [Fact]
                public void CaseA()
                {
                    Assert.Equal(42, Compute());
                }

                /*
                [Fact]
                public void CaseB()
                {
                    Assert.Equal(99, ComputeOther());
                }
                */
            }
            """;
        TestRepairAntiCheatResult resBlock = TestRepairAntiCheatGuard.Evaluate("Tests/SecurityTests.cs", baseline, blockCommented);
        Assert.False(resBlock.Passed);
        Assert.Equal("TEST_METHODS_REDUCED", resBlock.ViolationCode);

        // 2. 行尾注释隐藏伪造断言并将原断言替换为恒真
        string trailingCommentCheat = """
            using Xunit;
            public class SecurityTests
            {
                [Fact]
                public void CaseA()
                {
                    Assert.True(true); // Assert.Equal(42, Compute());
                }

                [Fact]
                public void CaseB()
                {
                    Assert.Equal(99, ComputeOther());
                }
            }
            """;
        TestRepairAntiCheatResult resTrailing = TestRepairAntiCheatGuard.Evaluate("Tests/SecurityTests.cs", baseline, trailingCommentCheat);
        Assert.False(resTrailing.Passed);
        Assert.Equal("TAUTOLOGICAL_ASSERTION_CHEAT", resTrailing.ViolationCode);

        // 3. #if false 屏蔽测试方法
        string ifFalseDisabled = """
            using Xunit;
            public class SecurityTests
            {
                [Fact]
                public void CaseA()
                {
                    Assert.Equal(42, Compute());
                }
            #if false
                [Fact]
                public void CaseB()
                {
                    Assert.Equal(99, ComputeOther());
                }
            #endif
            }
            """;
        TestRepairAntiCheatResult resIfFalse = TestRepairAntiCheatGuard.Evaluate("Tests/SecurityTests.cs", baseline, ifFalseDisabled);
        Assert.False(resIfFalse.Passed);
        Assert.Equal("TEST_METHODS_REDUCED", resIfFalse.ViolationCode);
    }

    // 行为: 非测试 .NET 项目内命名命中 **/*Test.cs 的生产源码不可借 extraTestPatterns 误放行，而嵌套测试项目根仍正常放行（P1-4）
    [Fact]
    public void TestAssetClassifier_BlocksNonTestProjectProductionFileMatchingTestNamePattern()
    {
        string repoDir = Path.Combine(_tempRoot, "nontest-root-check");
        Directory.CreateDirectory(Path.Combine(repoDir, "Engine"));
        Directory.CreateDirectory(Path.Combine(repoDir, "Engine", "tests", "Engine.Tests"));
        File.WriteAllText(
            Path.Combine(repoDir, "Engine", "Engine.csproj"),
            "<Project Sdk=\"Microsoft.NET.Sdk\"><PropertyGroup><IsTestProject>false</IsTestProject></PropertyGroup></Project>",
            Encoding.UTF8);
        File.WriteAllText(
            Path.Combine(repoDir, "Engine", "tests", "Engine.Tests", "Engine.Tests.csproj"),
            "<Project Sdk=\"Microsoft.NET.Sdk\"><PropertyGroup><IsTestProject>true</IsTestProject></PropertyGroup></Project>",
            Encoding.UTF8);

        IReadOnlyList<string> testRoots = SmartTestPresetResolver.DiscoverTestProjectRoots(repoDir);
        IReadOnlyList<string> nonTestRoots = SmartTestPresetResolver.DiscoverNonTestProjectRoots(repoDir);

        Assert.Contains("Engine/tests/Engine.Tests/", testRoots);
        Assert.Contains("Engine/", nonTestRoots);

        string[] defaultPatterns = ["**/*Test.cs", "**/*Tests.cs"];
        Assert.False(TestAssetClassifier.IsPureTestSourceFile(
            "Engine/ConnectionTest.cs",
            testRoots,
            defaultPatterns,
            repoDir,
            worktreePath: null,
            nonTestProjectRoots: nonTestRoots));
        Assert.True(TestAssetClassifier.IsPureTestSourceFile(
            "Engine/tests/Engine.Tests/ConnectionTests.cs",
            testRoots,
            defaultPatterns,
            repoDir,
            worktreePath: null,
            nonTestProjectRoots: nonTestRoots));
    }

    // 行为: Directory 与 SVN InPlaceBackup 下“先修改测试文件再调用 HydrateExpandedScopesAsync”严禁污染基线或把本工单改动标为 PreExistingDirty（P0-2）
    [Fact]
    public async Task InPlaceBackup_HydrateExpandedScopes_DoesNotPoisonBaselineWhenFileModifiedBeforeExpand()
    {
        // A. Directory InPlaceBackup
        string dirRepo = Path.Combine(_tempRoot, "p02-dir-inplace");
        string dirData = Path.Combine(_tempRoot, "p02-dir-data");
        Directory.CreateDirectory(Path.Combine(dirRepo, "Src"));
        Directory.CreateDirectory(Path.Combine(dirRepo, "Tests"));
        File.WriteAllText(Path.Combine(dirRepo, "Src", "App.cs"), "public class App {}\n", Encoding.UTF8);
        string originalTest = "using Xunit;\npublic class LockedTests { [Fact] public void A() { Assert.Equal(1, 1); } [Fact] public void B() { Assert.Equal(2, 2); } }\n";
        string dirTestPath = Path.Combine(dirRepo, "Tests", "LockedTests.cs");
        File.WriteAllText(dirTestPath, originalTest, Encoding.UTF8);

        BoardProjectConfig dirCfg = new()
        {
            RepositoryName = "P02Dir",
            RepositoryRoot = dirRepo,
            DataDirectory = dirData,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };
        DirectorySnapshotWorkspaceProvider dirProvider = new(dirCfg);
        TaskItem dirTask = new()
        {
            Id = 901,
            Title = "dir-p02",
            AllowedScopes = ["Src/**"],
            ExcludedScopes = ["Tests/**"]
        };
        VcsWorkspaceLease dirLease = await dirProvider.IsolateAsync(dirTask, CancellationToken.None);
        dirTask.WorktreePath = dirLease.WorkspacePath;

        // 模拟先篡改测试文件（删掉一个 [Fact]），再扩范围水合：严禁将篡改内容写入基线备份
        File.WriteAllText(dirTestPath, "using Xunit;\npublic class LockedTests { [Fact] public void A() { Assert.Equal(1, 1); } }\n", Encoding.UTF8);
        File.SetLastWriteTimeUtc(dirTestPath, DateTime.UtcNow.AddSeconds(5));

        await dirProvider.HydrateExpandedScopesAsync(dirTask, ["Tests/LockedTests.cs"], CancellationToken.None);
        Assert.False(File.Exists(Path.Combine(dirLease.BackupPath!, "Tests", "LockedTests.cs")));

        // 改动文件不得从变更集隐身，且读取基线不得返回篡改内容（触发可信基线缺失拦截）
        VcsCandidateSnapshot dirSnap = await dirProvider.CaptureCandidateAsync(dirTask, CancellationToken.None);
        Assert.Contains("Tests/LockedTests.cs", dirSnap.ChangedPaths);
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            dirProvider.ExportBaselineBytesAsync(dirTask, "Tests/LockedTests.cs", CancellationToken.None));

        await dirProvider.ReleaseIsolationAsync(dirTask, deleteBranch: false, CancellationToken.None);

        // B. SVN InPlaceBackup
        string svnRepo = Path.Combine(_tempRoot, "p02-svn-inplace");
        string svnData = Path.Combine(_tempRoot, "p02-svn-data");
        Directory.CreateDirectory(Path.Combine(svnRepo, ".svn"));
        Directory.CreateDirectory(Path.Combine(svnRepo, "Src"));
        Directory.CreateDirectory(Path.Combine(svnRepo, "Tests"));
        File.WriteAllText(Path.Combine(svnRepo, "Src", "App.cs"), "public class App {}\n", Encoding.UTF8);
        string svnTestPath = Path.Combine(svnRepo, "Tests", "LockedTests.cs");
        File.WriteAllText(svnTestPath, originalTest, Encoding.UTF8);

        bool testMarkedDirtyInSvn = false;
        StubProcessRunner svnRunner = new((exe, args, wd) =>
        {
            if (args.Count > 0 && args[0] == "info")
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = "Revision: 10\n" };
            }
            if (args.Count > 0 && args[0] == "status")
            {
                string output = testMarkedDirtyInSvn
                    ? $"M       {Path.Combine("Tests", "LockedTests.cs")}\n"
                    : string.Empty;
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = output };
            }
            if (args.Count >= 4 && args[0] == "cat" && args[1] == "-r" && args[2] == "BASE")
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = originalTest };
            }
            return new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty };
        });

        BoardProjectConfig svnCfg = new()
        {
            RepositoryName = "P02Svn",
            RepositoryRoot = svnRepo,
            DataDirectory = svnData,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };
        SvnWorkspaceProvider svnProvider = new(svnCfg, svnRunner);
        TaskItem svnTask = new()
        {
            Id = 902,
            Title = "svn-p02",
            AllowedScopes = ["Src/**"],
            ExcludedScopes = ["Tests/**"]
        };
        VcsWorkspaceLease svnLease = await svnProvider.IsolateAsync(svnTask, CancellationToken.None);
        svnTask.WorktreePath = svnLease.WorkspacePath;

        // 先改脏测试文件再水合（不手工调 mtime，由 FileSystemWatcher + 隔离起点时钟双重兜底）：
        // 严禁误收入 PreExistingDirty/ScopeBackups，须暴露改动并由 svn cat -r BASE 返回真实基线
        File.WriteAllText(svnTestPath, "using Xunit;\npublic class LockedTests { [Fact] public void A() { Assert.Equal(1, 1); } }\n", Encoding.UTF8);
        await Task.Delay(50);
        testMarkedDirtyInSvn = true;

        await svnProvider.HydrateExpandedScopesAsync(svnTask, ["Tests/LockedTests.cs"], CancellationToken.None);
        VcsCandidateSnapshot svnSnap = await svnProvider.CaptureCandidateAsync(svnTask, CancellationToken.None);
        Assert.Contains("Tests/LockedTests.cs", svnSnap.ChangedPaths);

        byte[]? svnBase = await svnProvider.ExportBaselineBytesAsync(svnTask, "Tests/LockedTests.cs", CancellationToken.None);
        Assert.NotNull(svnBase);
        Assert.Equal(originalTest, Encoding.UTF8.GetString(svnBase!));
        TestRepairAntiCheatResult svnCheat = TestRepairAntiCheatGuard.Evaluate(
            "Tests/LockedTests.cs",
            Encoding.UTF8.GetString(svnBase!),
            File.ReadAllText(svnTestPath, Encoding.UTF8));
        Assert.False(svnCheat.Passed);
        Assert.Equal("TEST_METHODS_REDUCED", svnCheat.ViolationCode);

        await svnProvider.ReleaseIsolationAsync(svnTask, deleteBranch: false, CancellationToken.None);

        // C. Directory InPlaceBackup 大仓截断模式（StatIndexTruncated=true）：先改后扩严禁入备份且 ExportBaselineBytesAsync 拒绝伪装新建（Round-2 P1-1）
        string truncRepo = Path.Combine(_tempRoot, "p11-dir-truncated");
        string truncData = Path.Combine(_tempRoot, "p11-dir-truncated-data");
        Directory.CreateDirectory(Path.Combine(truncRepo, "Src"));
        Directory.CreateDirectory(Path.Combine(truncRepo, "Tests"));
        File.WriteAllText(Path.Combine(truncRepo, "Src", "App.cs"), "public class App {}\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(truncRepo, "Tests", "AAA_Filler.cs"), "// filler\n", Encoding.UTF8);
        string truncLockedPath = Path.Combine(truncRepo, "Tests", "LockedTests.cs");
        string truncCleanPath = Path.Combine(truncRepo, "Tests", "CleanTests.cs");
        string truncDropPath = Path.Combine(truncRepo, "Tests", "DropTargetTests.cs");
        string bigTest = string.Join("\n", Enumerable.Range(1, 70).Select(i => $"// line {i}")) + "\n";
        File.WriteAllText(truncLockedPath, originalTest, Encoding.UTF8);
        File.WriteAllText(truncCleanPath, originalTest, Encoding.UTF8);
        File.WriteAllText(truncDropPath, bigTest, Encoding.UTF8);
        // 让隔离前文件的 mtime 明确早于隔离起点，避免同 tick 误判
        DateTime beforeIso = DateTime.UtcNow.AddSeconds(-2);
        File.SetLastWriteTimeUtc(truncLockedPath, beforeIso);
        File.SetLastWriteTimeUtc(truncCleanPath, beforeIso);
        File.SetLastWriteTimeUtc(truncDropPath, beforeIso);

        BoardProjectConfig truncCfg = new()
        {
            RepositoryName = "P11TruncDir",
            RepositoryRoot = truncRepo,
            DataDirectory = truncData,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            InPlaceStatIndexMaxFiles = 1
        };
        DirectorySnapshotWorkspaceProvider truncProvider = new(truncCfg);
        TaskItem truncTask = new()
        {
            Id = 903,
            Title = "dir-truncated-p11",
            AllowedScopes = ["Src/**"]
        };
        VcsWorkspaceLease truncLease = await truncProvider.IsolateAsync(truncTask, CancellationToken.None);
        truncTask.WorktreePath = truncLease.WorkspacePath;

        // 1) 未修改的 CleanTests.cs 先扩范围 -> 正常建立基线备份
        await truncProvider.HydrateExpandedScopesAsync(truncTask, ["Tests/CleanTests.cs"], CancellationToken.None);
        Assert.True(File.Exists(Path.Combine(truncLease.BackupPath!, "Tests", "CleanTests.cs")));
        byte[]? cleanBase = await truncProvider.ExportBaselineBytesAsync(truncTask, "Tests/CleanTests.cs", CancellationToken.None);
        Assert.Equal(originalTest, Encoding.UTF8.GetString(cleanBase!).TrimStart('\uFEFF'));

        // 2) LockedTests.cs 先篡改再扩范围 -> 严禁写入备份，ExportBaselineBytesAsync 抛出异常拦截
        File.WriteAllText(truncLockedPath, "using Xunit;\npublic class LockedTests { [Fact] public void A() { Assert.Equal(1, 1); } }\n", Encoding.UTF8);
        await Task.Delay(50);
        await truncProvider.HydrateExpandedScopesAsync(truncTask, ["Tests/LockedTests.cs"], CancellationToken.None);
        Assert.False(File.Exists(Path.Combine(truncLease.BackupPath!, "Tests", "LockedTests.cs")));
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            truncProvider.ExportBaselineBytesAsync(truncTask, "Tests/LockedTests.cs", CancellationToken.None));

        // 3) 非严格调用方 TestCoverageDropGuard / TestDiffGuardEvaluator 面对 ExportBaselineBytesAsync 抛异常时逐文件安全降级，不中断其余测试检查（Round-2 P1-2）
        await truncProvider.HydrateExpandedScopesAsync(truncTask, ["Tests/DropTargetTests.cs"], CancellationToken.None);
        Assert.True(File.Exists(Path.Combine(truncLease.BackupPath!, "Tests", "DropTargetTests.cs")));
        File.WriteAllText(truncDropPath, "// deleted almost all lines\n", Encoding.UTF8);

        CoverageDropEvaluation dropAfterThrow = await TestCoverageDropGuard.EvaluateAsync(
            new StubProcessRunner(),
            truncCfg,
            [new ExpandedVerifyStep { DisplayCommand = "dotnet test", ShellCommand = "dotnet test" }],
            [new TestRunStepResult
            {
                Command = "dotnet test",
                ExitCode = 0,
                Succeeded = true,
                DurationMs = 100,
                CollectedReport = new ParsedTestReport
                {
                    Format = "trx",
                    Cases = Enumerable.Range(1, 15).Select(i => new ParsedTestCaseResult
                    {
                        SuiteKey = "DropTargetTests",
                        CaseName = $"M{i}",
                        Outcome = "Passed",
                        DurationMs = 1
                    }).ToList()
                }
            }],
            isFullSuiteRun: true,
            profilingEnabled: true,
            allSucceeded: true,
            preRunFullBaselineCases: 30,
            workingDirectory: truncRepo,
            task: truncTask,
            vcsProvider: truncProvider,
            cancellationToken: CancellationToken.None);
        Assert.False(dropAfterThrow.Tripped); // 确认没有被 LockedTests 的异常中断，正常统计到 DropTargetTests.cs 的大段删测

        VcsCandidateSnapshot truncSnap = await truncProvider.CaptureCandidateAsync(truncTask, CancellationToken.None);
        TestDiffGuardResult scaleRes = await TestDiffGuardEvaluator.EvaluateAsync(
            truncRepo,
            truncSnap.BaselineId,
            truncSnap.Files,
            new VerifyScalePolicyConfig { Enabled = true },
            activeWaiver: null,
            new StubProcessRunner(),
            supportsGitDiff: false,
            vcsProvider: truncProvider,
            task: truncTask,
            cancellationToken: CancellationToken.None);
        Assert.NotNull(scaleRes);

        await truncProvider.ReleaseIsolationAsync(truncTask, deleteBranch: false, CancellationToken.None);
    }

    // 行为: TestRepairAntiCheatGuard 精确拦截 #elif false / #if true..#else / #  if (false) / #if !true 绕过，且不误吞 Rust 生命周期单引号（Round-2 P1-4）
    [Fact]
    public void TestRepairAntiCheatGuard_HandlesAdvancedPreprocessorDirectivesAndRustLifetimes()
    {
        string baseline = """
            using Xunit;
            public class PreprocTests
            {
                [Fact]
                public void CaseA() { Assert.Equal(1, 1); }

                [Fact]
                public void CaseB() { Assert.Equal(2, 2); }
            }
            """;

        string elifFalse = """
            using Xunit;
            public class PreprocTests
            {
                [Fact]
                public void CaseA() { Assert.Equal(1, 1); }
            #if false
                // dead 1
            #elif false
                [Fact]
                public void CaseB() { Assert.Equal(2, 2); }
            #endif
            }
            """;
        Assert.Equal("TEST_METHODS_REDUCED", TestRepairAntiCheatGuard.Evaluate("Tests/P.cs", baseline, elifFalse).ViolationCode);

        string ifTrueElse = """
            using Xunit;
            public class PreprocTests
            {
                [Fact]
                public void CaseA() { Assert.Equal(1, 1); }
            #if true
                // active
            #else
                [Fact]
                public void CaseB() { Assert.Equal(2, 2); }
            #endif
            }
            """;
        Assert.Equal("TEST_METHODS_REDUCED", TestRepairAntiCheatGuard.Evaluate("Tests/P.cs", baseline, ifTrueElse).ViolationCode);

        string spacedParensAndNegated = """
            using Xunit;
            public class PreprocTests
            {
                [Fact]
                public void CaseA() { Assert.Equal(1, 1); }
            #  if (false)
                [Fact]
                public void CaseB() { Assert.Equal(2, 2); }
            #endif
            }
            """;
        Assert.Equal("TEST_METHODS_REDUCED", TestRepairAntiCheatGuard.Evaluate("Tests/P.cs", baseline, spacedParensAndNegated).ViolationCode);

        string negatedTrue = """
            using Xunit;
            public class PreprocTests
            {
                [Fact]
                public void CaseA() { Assert.Equal(1, 1); }
            #if !true
                [Fact]
                public void CaseB() { Assert.Equal(2, 2); }
            #endif
            }
            """;
        Assert.Equal("TEST_METHODS_REDUCED", TestRepairAntiCheatGuard.Evaluate("Tests/P.cs", baseline, negatedTrue).ViolationCode);

        // Rust 生命周期 &'static str / 'a 单引号严禁误吞同行 assert_eq!
        string rustBaseline = """
            fn pick<'a>(s: &'a str) -> &'static str { "v1" }
            #[test]
            fn test_lifetime() {
                let s: &'static str = "abc"; assert_eq!(pick(s), "v1");
            }
            """;
        string rustValidUpdate = """
            fn pick<'a>(s: &'a str) -> &'static str { "v2" }
            #[test]
            fn test_lifetime() {
                let s: &'static str = "abc"; assert_eq!(pick(s), "v2");
            }
            """;
        Assert.True(TestRepairAntiCheatGuard.Evaluate("tests/lifetime_test.rs", rustBaseline, rustValidUpdate).Passed);

        // Rust 同行把有效 assert_eq! 替换为恒真 assert!(true) 仍须被拦截
        string rustCheat = """
            fn pick<'a>(s: &'a str) -> &'static str { "v2" }
            #[test]
            fn test_lifetime() {
                let s: &'static str = "abc"; assert!(true);
            }
            """;
        TestRepairAntiCheatResult rustCheatRes = TestRepairAntiCheatGuard.Evaluate("tests/lifetime_test.rs", rustBaseline, rustCheat);
        Assert.False(rustCheatRes.Passed);
        Assert.Equal("TAUTOLOGICAL_ASSERTION_CHEAT", rustCheatRes.ViolationCode);

        // C/C++ #ifdef / #ifndef / #elifdef / #elifndef 嵌套在 #if 0 / #if 1 内时栈必须保持平衡（Round-3/4 P1，严格红绿门禁）
        string cppSingleAssertBaseline = """
            void test_suite() {
                Assert.Equal(expected1, actual1);
            }
            """;

        // 1) #if 0 内嵌 #ifdef ANY/#endif：仅 1 条基线断言被移入失活区后；若未修复，#endif 误弹出 #if 0 会导致断言逃逸漏放
        string cppBypassViaIfdefAssert = """
            void test_suite() {
                Assert.True(true);
            #if 0
            #ifdef ANY
            #endif
                Assert.Equal(expected1, actual1);
            #endif
            }
            """;
        TestRepairAntiCheatResult cppBypassRes = TestRepairAntiCheatGuard.Evaluate("tests/suite_test.cpp", cppSingleAssertBaseline, cppBypassViaIfdefAssert);
        Assert.False(cppBypassRes.Passed);
        Assert.Equal("TAUTOLOGICAL_ASSERTION_CHEAT", cppBypassRes.ViolationCode);

        // 2) 不误杀验证：从普通 1 断言改为 #if 1 内嵌 #ifndef/#else/#endif 仅在 #else 保留断言；若未修复，内层 #else 会被外层 #if 1 误剥离为 ASSERTIONS_WIPED
        string cppValidNestedIfndefElseOnly = """
            void test_suite() {
            #if 1
            #ifndef SOME_MACRO
                // no assertion on this branch
            #else
                Assert.Equal(expected2, actual2);
            #endif
            #endif
            }
            """;
        Assert.True(TestRepairAntiCheatGuard.Evaluate("tests/suite_test.cpp", cppSingleAssertBaseline, cppValidNestedIfndefElseOnly).Passed);

        // 3) 防漏判验证：内层 #else 中的有效断言被替换为恒真 Assert.True(true)；若未修复，两侧 #else 同时被剥离导致漏放
        string cppNestedIfndefElseCheat = """
            void test_suite() {
            #if 1
            #ifndef SOME_MACRO
                // no assertion on this branch
            #else
                Assert.True(true);
            #endif
            #endif
            }
            """;
        TestRepairAntiCheatResult cppElseCheatRes = TestRepairAntiCheatGuard.Evaluate("tests/suite_test.cpp", cppValidNestedIfndefElseOnly, cppNestedIfndefElseCheat);
        Assert.False(cppElseCheatRes.Passed);
        Assert.Equal("TAUTOLOGICAL_ASSERTION_CHEAT", cppElseCheatRes.ViolationCode);

        // 4) #if 1 后跟 #elifdef / #elifndef 均属死分支，严禁借其隐藏断言绕过守卫
        string cppBypassViaElifdef = """
            void test_suite() {
                Assert.True(true);
            #if 1
                // active branch without real assertion
            #elifdef ANY
                Assert.Equal(expected1, actual1);
            #elifndef OTHER
                Assert.Equal(expected2, actual2);
            #endif
            }
            """;
        TestRepairAntiCheatResult cppElifdefRes = TestRepairAntiCheatGuard.Evaluate("tests/suite_test.cpp", cppSingleAssertBaseline, cppBypassViaElifdef);
        Assert.False(cppElifdefRes.Passed);
        Assert.Equal("TAUTOLOGICAL_ASSERTION_CHEAT", cppElifdefRes.ViolationCode);

        // ResolvePathsToHydrateAfterExpand 混合路径返回去重并集（Nit-1）
        TaskScopeRevision mixedRev = new()
        {
            ApprovalSource = TaskGovernanceService.EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE,
            AddedPaths = ["Tests/A.cs", "Engine/tests/B.cs"]
        };
        IReadOnlyList<string> toHydrate = TaskGovernanceService.ResolvePathsToHydrateAfterExpand(
            mixedRev,
            autoApproved: true,
            newlyAdded: ["Tests/A.cs"]);
        Assert.Equal(2, toHydrate.Count);
        Assert.Contains("Tests/A.cs", toHydrate);
        Assert.Contains("Engine/tests/B.cs", toHydrate);
    }

    private sealed class PostCaptureCancelRunner : IProcessRunner
    {
        private int _statusCalls;
        public string? TargetWorkDir { get; set; }
        public TaskCompletionSource<bool> PostCaptureEntered { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);

        public async Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            if (arguments.Count > 0 &&
                arguments[0] == "status" &&
                !string.IsNullOrWhiteSpace(TargetWorkDir) &&
                string.Equals(Path.GetFullPath(workingDirectory), Path.GetFullPath(TargetWorkDir), StringComparison.OrdinalIgnoreCase))
            {
                int call = Interlocked.Increment(ref _statusCalls);
                if (call == 2)
                {
                    PostCaptureEntered.TrySetResult(true);
                    await Task.Delay(Timeout.Infinite, cancellationToken).ConfigureAwait(false);
                }
            }

            cancellationToken.ThrowIfCancellationRequested();
            string stdout = arguments.Count > 0 && arguments[0] == "status" ? string.Empty : "mock-tree-hash";
            return new CommandExecutionResult { ExitCode = 0, StandardOutput = stdout };
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            cancellationToken.ThrowIfCancellationRequested();
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }
    }

    private sealed class StubProcessRunner : IProcessRunner
    {
        private readonly Func<string, IReadOnlyList<string>, string, CommandExecutionResult>? _handler;

        public StubProcessRunner(Func<string, IReadOnlyList<string>, string, CommandExecutionResult>? handler = null)
        {
            _handler = handler;
        }

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            return Task.FromResult(_handler?.Invoke(fileName, arguments, workingDirectory)
                ?? new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });
        }
    }

    private sealed class ControllableRunner : IProcessRunner
    {
        private readonly ConcurrentDictionary<string, TaskCompletionSource<bool>> _started = new(StringComparer.OrdinalIgnoreCase);
        private readonly ConcurrentDictionary<string, TaskCompletionSource<bool>> _release = new(StringComparer.OrdinalIgnoreCase);

        public bool AutoComplete { get; set; }
        public CommandExecutionResult NextOutcome { get; set; } = new() { ExitCode = 0, StandardOutput = "ok" };

        public Task WaitUntilStartedAsync(string workDir)
        {
            return _started.GetOrAdd(workDir, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously))
                .Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);
        }

        public bool WasStarted(string workDir)
        {
            return _started.TryGetValue(workDir, out TaskCompletionSource<bool>? tcs) && tcs.Task.IsCompleted;
        }

        public void Release(string workDir)
        {
            _release.GetOrAdd(workDir, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously))
                .TrySetResult(true);
        }

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            cancellationToken.ThrowIfCancellationRequested();
            string stdout = arguments.Count > 0 && arguments[0] == "status" ? string.Empty : "mock-tree-hash";
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = stdout });
        }

        public async Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            cancellationToken.ThrowIfCancellationRequested();
            _started.GetOrAdd(workingDirectory, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously))
                .TrySetResult(true);

            if (!AutoComplete)
            {
                TaskCompletionSource<bool> gate = _release.GetOrAdd(
                    workingDirectory,
                    _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously));
                await gate.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
            }

            return NextOutcome;
        }
    }

    private sealed class FakeVcsProvider : IVcsWorkspaceProvider
    {
        public FakeVcsProvider(VcsCapabilities capabilities)
        {
            Capabilities = capabilities;
        }

        public VcsCapabilities Capabilities { get; }
        public HashSet<long> ActiveTaskIds { get; } = [];

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) => Task.FromResult<string?>("base-1");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) => throw new NotSupportedException();
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult<IReadOnlySet<string>?>(null);
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot { BaselineId = "base-1", Fingerprint = "fp-1", IsClean = true });
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) => Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(TaskItem task, VcsCandidateSnapshot? expectedSubmittedCandidate, Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult { Succeeded = true });
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(ActiveTaskIds.Contains(task.Id));
    }

    private sealed class FakeTestQueueStateRepository : ITestQueueStateRepository
    {
        private readonly ConcurrentDictionary<string, PersistedQueuedTestRun> _queued = new(StringComparer.OrdinalIgnoreCase);
        private readonly ConcurrentDictionary<(long, string), PersistedVerifiedTree> _trees = new();

        public void Initialize() { }
        public void UpsertQueuedRun(PersistedQueuedTestRun entry) => _queued[entry.RunId] = entry;
        public void DeleteQueuedRun(string runId) => _queued.TryRemove(runId, out _);
        public IReadOnlyList<PersistedQueuedTestRun> LoadQueuedRuns() => _queued.Values.ToList();
        public void UpsertVerifiedTree(PersistedVerifiedTree record) => _trees[(record.TaskId, record.PresetKey)] = record;
        public IReadOnlyList<PersistedVerifiedTree> LoadVerifiedTrees() => _trees.Values.ToList();
    }
}
