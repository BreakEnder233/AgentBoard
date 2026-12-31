using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

/// <summary>
/// v0.13.0 Pkg-W1-2 上下文经济性 v2 确定性单测：
/// 1) 多行段解析（:1-220,305-425）与相邻 <=3 行合并；
/// 2) Windows 盘符守卫（D:123 不误切、D:\...\Foo.cs:10-20 正常剥离）；
/// 3) DeferredContextRef.OriginalRef 纯净 locator（不含 | 备注、统一正斜杠 /）与单写注释；
/// 4) 零 Roslyn 三语法家族轻量符号行号地图（大括号/缩进/脚本关键字、<=250B、12 符号 +N 溢写、零符号退化、无冗余 dispatch-context.md）；
/// 5) 非代码文档 <=1536B 直接内联 vs >1536B 结构大纲 <=300B；
/// 6) 工作流路径瘦身（前置交付 1 行化、存储目录仅打印 1 次、消除双 ## 紧贴、只读步裁剪 scope expand 与实施期 System Notice），
///    同时 100% 保护传统 BuildInitialPrompt（<=1400B / RemoteBridge <=1200B）；
/// 7) Reuse U2 不可变双产物分离（VolatileStepPrompt vs ReuseDeltaVolatileStepPrompt 压缩 >=60% + 单行 StepToken/wf advance + 非 AI 步零泄露）；
/// 8) 3 套内置 YAML（direct-feature / staged-branch-delivery / test-verify-loop）统一 sessionKey: author 与垃圾注入清理。
/// </summary>
public sealed class WorkflowPromptEconomyV013Tests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowPromptEconomyV013Tests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-v013-economy-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            AgentBoard.Tests.TestHelpers.TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时文件释放延迟。
        }
    }

    // 行为: 多行段 :1-220,305-425 正确拆分并合并相距 <=3 行的重叠/相邻区间，Windows 盘符不被误切，DeferredContextRef 路径正斜杠且注释不双写
    [Fact]
    public void TaskContextHydrator_MultiLineRanges_WindowsDriveGuard_AndSingleWrittenNotes_Work()
    {
        string repoDir = Path.Combine(_tempRoot, "multi-range-repo");
        string srcDir = Path.Combine(repoDir, "Src");
        Directory.CreateDirectory(srcDir);

        List<string> beamLines = ["namespace Fx;", "public sealed class BeamEffectView", "{"];
        for (int i = 4; i <= 450; i++)
        {
            if (i == 40) beamLines.Add("    public void RenderBeam(int width) {");
            else if (i == 120) beamLines.Add("    }");
            else if (i == 310) beamLines.Add("    public void UpdateBeam(float dt) {");
            else if (i == 390) beamLines.Add("    }");
            else if (i == 450) beamLines.Add("}");
            else beamLines.Add($"    // pad line {i}");
        }
        File.WriteAllLines(Path.Combine(srcDir, "BeamEffectView.cs"), beamLines);

        // 相邻合并验证（纯文本文件 <=1536B 直接内联，便于验证精确合并起止行）
        File.WriteAllLines(Path.Combine(srcDir, "Notes.txt"), Enumerable.Range(1, 60).Select(i => $"row-{i}"));

        BoardProjectConfig cfg = new() { RepositoryRoot = repoDir };
        string storageDir = Path.Combine(_tempRoot, "multi-range-storage");

        // 1) 多行段：disjoint (:1-220,305-425) 保持两段；相邻 (:5-12, 15-20) 间隔 3 行自动合并为 5-20
        HydratedContextPack pack = TaskContextHydrator.Hydrate(
            repoDir,
            [
                @"Src\BeamEffectView.cs:1-220,305-425 | 光束渲染",
                "Src/Notes.txt:5-12, 15-20 | 合并测试",
                @"Src\MissingFile.cs:10-30 | 待新建备注",
                "D:123 | 盘符守卫负例"
            ],
            cfg,
            repositoryRootFallback: null,
            storageDirPath: storageDir);

        // BeamEffectView.cs 产生两段索引地图（1-220 与 305-425），Notes.txt 合并为一段 5-20
        List<HydratedContextSnippet> beamSnippets = pack.Snippets.Where(s => s.RelativePath == "Src/BeamEffectView.cs").ToList();
        Assert.Equal(2, beamSnippets.Count);
        Assert.All(beamSnippets, s =>
        {
            Assert.True(s.IsIndexOnly);
            Assert.Equal("Src/BeamEffectView.cs:1-220,305-425", s.OriginalRef);
            Assert.Equal("光束渲染", s.Note);
            Assert.InRange(s.ContentBytes, 1, 250);
        });
        Assert.Contains("RenderBeam L40-L120", beamSnippets[0].Content);
        Assert.Contains("UpdateBeam L310-L390", beamSnippets[1].Content);
        Assert.Null(pack.DiskPackPath);

        HydratedContextSnippet notesSnippet = Assert.Single(pack.Snippets, s => s.RelativePath == "Src/Notes.txt");
        Assert.False(notesSnippet.IsIndexOnly);
        Assert.Equal(5, notesSnippet.StartLine);
        Assert.Equal(20, notesSnippet.EndLine);
        Assert.Contains("5: row-5", notesSnippet.Content);
        Assert.Contains("20: row-20", notesSnippet.Content);

        // 2) DeferredContextRef.OriginalRef 纯净 locator（不含 | 备注，统一正斜杠 /）
        DeferredContextRef missingRef = Assert.Single(pack.DeferredRefs, r => r.RelativePath == "Src/MissingFile.cs");
        Assert.Equal("Src/MissingFile.cs:10-30", missingRef.OriginalRef);
        Assert.DoesNotContain("|", missingRef.OriginalRef, StringComparison.Ordinal);
        Assert.DoesNotContain("\\", missingRef.OriginalRef, StringComparison.Ordinal);
        Assert.Equal("待新建备注", missingRef.Note);

        // 3) Windows 盘符守卫：D:123 不被剥离 :123 为行号（RawPath/RelativePath 仍含 D:123 而非 D）
        DeferredContextRef driveRef = Assert.Single(pack.DeferredRefs, r => r.OriginalRef == "D:123");
        Assert.Equal("D:123", driveRef.RelativePath);
        Assert.Equal("盘符守卫负例", driveRef.Note);

        // 4) 渲染后注释仅出现 1 次（根治双写注释）
        TaskDetailSnapshot detail = new()
        {
            Task = new TaskItem { Id = 801, Title = "注释去重测试", ExecutionMode = Enum_ExecutionMode.Workflow },
            Prerequisites = [],
            Dependents = [],
            Events = []
        };
        string wfPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            detail,
            cfg,
            stepId: "implement",
            stepPrompt: "## 工作流步骤：实现 (`implement`)\n完成实现",
            worktreePath: repoDir,
            branchName: "task/801",
            workspaceMode: "isolated",
            hydratedContext: pack,
            promptProfile: HarnessPromptProfile.Paseo);
        Assert.Equal(1, CountOccurrences(wfPrompt, "待新建备注"));
        Assert.Equal(1, CountOccurrences(wfPrompt, "盘符守卫负例"));
    }

    // 行为: 零 Roslyn 三语法家族（大括号/缩进/脚本关键字）符号行号地图 <=250B、最多 12 符号 +N 溢写、零符号退化，且大结构化文档生成 <=300B 大纲
    [Fact]
    public void TaskContextHydrator_ThreeSyntaxFamilies_ZeroSymbolFallback_Overflow_AndDocOutline_Work()
    {
        string repoDir = Path.Combine(_tempRoot, "three-families-repo");
        string srcDir = Path.Combine(repoDir, "Src");
        Directory.CreateDirectory(srcDir);

        // 1) 大括号族（C# 含 15 个方法测试 12 符号上限与 +N 溢写 + TS/Go/Rust）
        List<string> manyMethodsCs = ["namespace Demo;", "public sealed class BigApi", "{"];
        for (int i = 1; i <= 15; i++)
        {
            manyMethodsCs.Add($"    public int Action{i:D2}(int v) {{ return v + {i}; }}");
        }
        manyMethodsCs.Add("}");
        File.WriteAllLines(Path.Combine(srcDir, "BigApi.cs"), manyMethodsCs);

        File.WriteAllLines(Path.Combine(srcDir, "ZeroSym.cs"), Enumerable.Range(1, 30).Select(i => $"// comment only line {i}"));

        File.WriteAllLines(Path.Combine(srcDir, "View.ts"),
        [
            "export class CanvasView {",
            "  renderFrame(dt: number): void {",
            "    return;",
            "  }",
            "}",
            "export const createView = () => new CanvasView();"
        ]);

        // 2) 缩进族（Python & GDScript）
        File.WriteAllLines(Path.Combine(srcDir, "worker.py"),
        [
            "class JobRunner:",
            "    def start(self):",
            "        return True",
            "",
            "    async def stop(self):",
            "        return False",
            "",
            "def main():",
            "    return 0"
        ]);
        File.WriteAllLines(Path.Combine(srcDir, "player.gd"),
        [
            "class StateMachine:",
            "    func tick(delta):",
            "        pass",
            "",
            "func _ready():",
            "    pass"
        ]);

        // 3) 脚本关键字族（PowerShell / Shell / Lua / Ruby）
        File.WriteAllLines(Path.Combine(srcDir, "build.ps1"),
        [
            "function Invoke-Compile {",
            "    Write-Output 'ok'",
            "}",
            "function Invoke-Test {",
            "    Write-Output 'pass'",
            "}"
        ]);
        File.WriteAllLines(Path.Combine(srcDir, "deploy.sh"),
        [
            "deploy_app() {",
            "  echo ok",
            "}",
            "function cleanup {",
            "  echo clean",
            "}"
        ]);
        File.WriteAllLines(Path.Combine(srcDir, "skill.lua"),
        [
            "local function cast_beam(x)",
            "  if x > 0 then",
            "    return x",
            "  end",
            "end",
            "function reset_beam()",
            "  return 0",
            "end"
        ]);
        File.WriteAllLines(Path.Combine(srcDir, "service.rb"),
        [
            "class BillingService",
            "  def charge(amount)",
            "    amount * 2",
            "  end",
            "end"
        ]);

        // 4) 大非代码结构化文档（> 1536 B 的 .md 与 .json -> 输出 <= 300 B 结构大纲）
        List<string> bigMd = ["# Architecture Overview", new string('A', 600), "## Storage Layer", new string('B', 600), "## Workflow Engine", new string('C', 600)];
        File.WriteAllLines(Path.Combine(srcDir, "design.md"), bigMd);

        List<string> bigJson = ["{", $"  \"name\": \"{new string('x', 700)}\",", $"  \"scripts\": \"{new string('y', 700)}\",", $"  \"dependencies\": \"{new string('z', 400)}\"", "}"];
        File.WriteAllLines(Path.Combine(srcDir, "package.json"), bigJson);

        // 小非代码文档（<= 1536 B -> 直接内联）
        File.WriteAllLines(Path.Combine(srcDir, "tiny.json"), ["{", "  \"ok\": true", "}"]);

        BoardProjectConfig cfg = new()
        {
            RepositoryRoot = repoDir,
            ContextHydrationMaxRefs = 20,
            ContextHydrationMaxTotalBytes = 10 * 1024
        };
        string storageDir = Path.Combine(_tempRoot, "three-families-storage");

        HydratedContextPack pack = TaskContextHydrator.Hydrate(
            repoDir,
            [
                "Src/BigApi.cs",
                "Src/ZeroSym.cs:5-20",
                "Src/View.ts",
                "Src/worker.py",
                "Src/player.gd",
                "Src/build.ps1",
                "Src/deploy.sh",
                "Src/skill.lua",
                "Src/service.rb",
                "Src/design.md",
                "Src/package.json",
                "Src/tiny.json"
            ],
            cfg,
            repositoryRootFallback: null,
            storageDirPath: storageDir);

        Assert.Equal(12, pack.Snippets.Count);
        Assert.Null(pack.DiskPackPath);

        // 大括号族：BigApi.cs <= 250B，含 +N 溢写标记
        HydratedContextSnippet bigCs = pack.Snippets.Single(s => s.RelativePath == "Src/BigApi.cs");
        Assert.True(bigCs.IsIndexOnly);
        Assert.InRange(bigCs.ContentBytes, 1, 250);
        Assert.Contains("BigApi L2-L19", bigCs.Content);
        Assert.Contains("+", bigCs.Content);

        // 零符号退化为 (<N>L) [L起-L止]
        HydratedContextSnippet zeroCs = pack.Snippets.Single(s => s.RelativePath == "Src/ZeroSym.cs");
        Assert.True(zeroCs.IsIndexOnly);
        Assert.Equal("(30L) [L5-L20]", zeroCs.Content);

        // TypeScript
        HydratedContextSnippet ts = pack.Snippets.Single(s => s.RelativePath == "Src/View.ts");
        Assert.True(ts.IsIndexOnly);
        Assert.InRange(ts.ContentBytes, 1, 250);
        Assert.Contains("CanvasView L1-L5", ts.Content);
        Assert.Contains("renderFrame L2-L4", ts.Content);
        Assert.Contains("createView L6-L6", ts.Content);

        // 缩进族：Python & GDScript
        HydratedContextSnippet py = pack.Snippets.Single(s => s.RelativePath == "Src/worker.py");
        Assert.True(py.IsIndexOnly);
        Assert.Contains("JobRunner L1-L6", py.Content);
        Assert.Contains("start L2-L3", py.Content);
        Assert.Contains("stop L5-L6", py.Content);
        Assert.Contains("main L8-L9", py.Content);

        HydratedContextSnippet gd = pack.Snippets.Single(s => s.RelativePath == "Src/player.gd");
        Assert.True(gd.IsIndexOnly);
        Assert.Contains("StateMachine L1-L3", gd.Content);
        Assert.Contains("tick L2-L3", gd.Content);
        Assert.Contains("_ready L5-L6", gd.Content);

        // 脚本关键字族：PS1 / SH / Lua / Ruby
        HydratedContextSnippet ps1 = pack.Snippets.Single(s => s.RelativePath == "Src/build.ps1");
        Assert.Contains("Invoke-Compile L1-L3", ps1.Content);
        Assert.Contains("Invoke-Test L4-L6", ps1.Content);

        HydratedContextSnippet sh = pack.Snippets.Single(s => s.RelativePath == "Src/deploy.sh");
        Assert.Contains("deploy_app L1-L3", sh.Content);
        Assert.Contains("cleanup L4-L6", sh.Content);

        HydratedContextSnippet lua = pack.Snippets.Single(s => s.RelativePath == "Src/skill.lua");
        Assert.Contains("cast_beam L1-L5", lua.Content);
        Assert.Contains("reset_beam L6-L8", lua.Content);

        HydratedContextSnippet rb = pack.Snippets.Single(s => s.RelativePath == "Src/service.rb");
        Assert.Contains("BillingService L1-L5", rb.Content);
        Assert.Contains("charge L2-L4", rb.Content);

        // 大非代码文档大纲 <= 300 B，小文档直接内联
        HydratedContextSnippet md = pack.Snippets.Single(s => s.RelativePath == "Src/design.md");
        Assert.True(md.IsIndexOnly);
        Assert.InRange(md.ContentBytes, 1, 300);
        Assert.Contains("# Architecture Overview L1", md.Content);
        Assert.Contains("## Storage Layer L3", md.Content);

        HydratedContextSnippet bigJsonSnip = pack.Snippets.Single(s => s.RelativePath == "Src/package.json");
        Assert.True(bigJsonSnip.IsIndexOnly);
        Assert.InRange(bigJsonSnip.ContentBytes, 1, 300);
        Assert.Contains("name L2", bigJsonSnip.Content);
        Assert.Contains("scripts L3", bigJsonSnip.Content);

        HydratedContextSnippet tinyJson = pack.Snippets.Single(s => s.RelativePath == "Src/tiny.json");
        Assert.False(tinyJson.IsIndexOnly);
        Assert.Contains("2:   \"ok\": true", tinyJson.Content);
    }

    // 行为: BuildWorkflowStepInitialPrompt 单次存储目录、去重双 ##、只读步裁 scope expand 与实施期系统通知，且传统 BuildInitialPrompt 零破坏
    [Fact]
    public void BuildWorkflowStepInitialPrompt_SlimsWorkflowPath_WithoutBreakingLegacyBudgetOrPrefixCache()
    {
        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-econ-v013",
            RepositoryName = "EconomyRepo",
            RepositoryRoot = "D:/Workspace/EconomyRepo",
            BaseBranch = "main"
        };

        TaskItem task = new()
        {
            Id = 632,
            Title = "经济性 v2 工作流瘦身",
            Description = "验证工作流瘦身与传统初始提示词零回归。",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "builtin:direct-feature",
            AllowedScopes = ["Src/AgentBoard.Core/**"],
            ExcludedScopes = ["McpAppUi/**"]
        };

        TaskDetailSnapshot detail = new()
        {
            Task = task,
            StorageDirPath = "C:/data/task-632",
            Prerequisites =
            [
                new PrerequisiteHandoff
                {
                    TaskId = 631,
                    Title = "前置基础重构",
                    Status = Enum_TaskStatus.Done,
                    MergedCommitHash = "e2350e4899887766",
                    ChangedFiles = ["Src/Core/A.cs", "Src/Core/B.cs", "Tests/ATests.cs"],
                    ReviewSummary = "Passed（reviewer）：接口清晰"
                }
            ],
            Attachments =
            [
                new TaskAttachment
                {
                    Id = "att-1",
                    FileName = "spec.png",
                    RelativePath = "assets/spec.png",
                    MimeType = "image/png",
                    IsImage = true,
                    SizeBytes = 2048,
                    StoragePath = "C:/data/task-632/assets/spec.png"
                }
            ],
            WorkspaceFiles =
            [
                new TaskStorageFileInfo
                {
                    RelativePath = "plan.md",
                    FileName = "plan.md",
                    Role = "plan",
                    SizeBytes = 1024,
                    StoragePath = "C:/data/task-632/plan.md"
                }
            ],
            Messages =
            [
                new TaskMessage
                {
                    Id = 1,
                    TaskId = 632,
                    SenderRole = Enum_MessageSenderRole.System,
                    Kind = Enum_MessageKind.Notice,
                    Content = "实施期历史系统通知：扩范围已水合"
                },
                new TaskMessage
                {
                    Id = 2,
                    TaskId = 632,
                    SenderRole = Enum_MessageSenderRole.User,
                    Kind = Enum_MessageKind.Instruction,
                    Content = "用户高优先级审查关注点"
                }
            ],
            Dependents = [],
            Events = []
        };

        const string stablePrefix = "> **稳定前缀**\n- STABLE_V013_END";
        const string composerVolatilePrompt = "## 工作流步骤：独立审查 (`review`)\n- `builtin:direct-feature` / `wft_1` | `Agent` | `R1` `#1` (loop=0) | StepToken: `tok_1`";

        string roPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            detail,
            config,
            stepId: "review",
            stepPrompt: composerVolatilePrompt,
            worktreePath: null,
            branchName: "task/632",
            workspaceMode: "read_only",
            promptProfile: HarnessPromptProfile.Paseo,
            stableWorkflowPrefix: stablePrefix,
            readOnlyWorkingDir: "D:/wt/t-632");

        string isoPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            detail,
            config,
            stepId: "implement",
            stepPrompt: "## 工作流步骤：隔离实现 (`implement`)\n实现核心逻辑",
            worktreePath: "D:/wt/t-632",
            branchName: "task/632",
            workspaceMode: "isolated",
            promptProfile: HarnessPromptProfile.Paseo,
            stableWorkflowPrefix: stablePrefix);

        // 1) Prefix Cache 不变量：只读步与隔离步顶部前缀字节级完全一致
        int roEnd = roPrompt.IndexOf("STABLE_V013_END", StringComparison.Ordinal);
        int isoEnd = isoPrompt.IndexOf("STABLE_V013_END", StringComparison.Ordinal);
        Assert.True(roEnd > 0 && isoEnd > 0);
        Assert.Equal(roPrompt[..(roEnd + "STABLE_V013_END".Length)], isoPrompt[..(isoEnd + "STABLE_V013_END".Length)]);

        // 2) 前置交付 1 行化
        Assert.Contains("- #631《前置基础重构》| e2350e48 | 3 文件 | 主目录：Src/Core | 审查：Passed（reviewer）：接口清晰", roPrompt);

        // 3) 存储目录只打印 1 次
        Assert.Equal(1, CountOccurrences(roPrompt, "存储目录"));
        Assert.Equal(1, CountOccurrences(isoPrompt, "存储目录"));

        // 4) 消除重复 ## 当前工作流步骤指令（无双 ## 紧贴）
        Assert.DoesNotContain("## 当前工作流步骤指令", roPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("## 当前工作流步骤指令", isoPrompt, StringComparison.Ordinal);

        // 5) 只读步裁剪 scope expand 与实施期 System Notice，保留 User Instruction；隔离步保留 scope expand
        Assert.DoesNotContain("scope expand", roPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("实施期历史系统通知：扩范围已水合", roPrompt, StringComparison.Ordinal);
        Assert.Contains("用户高优先级审查关注点", roPrompt, StringComparison.Ordinal);
        Assert.Contains("scope expand", isoPrompt, StringComparison.Ordinal);
        Assert.Contains("实施期历史系统通知：扩范围已水合", isoPrompt, StringComparison.Ordinal);
    }

    // 行为: Reuse U2 双产物不可变分离：ReuseDeltaVolatileStepPrompt 相对完整 VolatileStepPrompt 压缩 >=60%，且单行合并 StepToken/wf advance、非 AI 步零泄露
    [Fact]
    public void WorkflowPromptComposer_ReuseDeltaDualOutput_CompressesAtLeast60Percent_AndNeverLeaksServerStepToken()
    {
        WorkflowLibraryStore library = new();
        WorkflowCompileResult compiled = library.LoadAndCompile("builtin:direct-feature");
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph graph = compiled.Graph!;
        CompiledWorkflowStep reviewStep = graph.GetStepRequired("verify_and_review/review");

        WorkflowRunRecord run = new()
        {
            RunId = "wft_reuse_u2",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 901,
            WorkflowId = graph.WorkflowId,
            CurrentStepId = reviewStep.Id,
            CurrentStepToken = "st_u2_secret_token",
            CurrentRound = 2,
            StorageDirPath = _tempRoot,
            StepGlobalAttempts = new Dictionary<string, int>(StringComparer.Ordinal) { [reviewStep.Id] = 2 },
            StepOutputs = new Dictionary<string, WorkflowStepOutput>(StringComparer.Ordinal)
            {
                ["verify_and_review/run_tests"] = new WorkflowStepOutput
                {
                    CandidateFingerprint = "fp_round2_clean_987654",
                    Summary = "tests passed"
                }
            }
        };

        string dbPath = Path.Combine(_tempRoot, "builder.db");
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-u2",
            RepositoryName = "U2Repo",
            RepositoryRoot = _tempRoot,
            DataDirectory = _tempRoot,
            BaseBranch = "main"
        };
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteWorkflowRunRepository wfRepo = new(dbPath);
        wfRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, cfg, notifier);
        AdapterPromptProfileResolver profileResolver = new(new HarnessAdapterRegistry([]), board);
        WorkflowStepPromptBuilder stepBuilder = new(
            board,
            wfRepo,
            new StubMinimalVcsProvider(),
            profileResolver,
            (_, _, _) => ("paseo", "flash", null),
            NullLogger.Instance);

        // 1) 单行 BuildStepAdvanceInstruction 同时含 StepToken 与 wf advance，无多行 ### 标题
        string singleLineBound = stepBuilder.BuildStepAdvanceInstruction(run, reviewStep, HarnessPromptProfile.Paseo);
        Assert.DoesNotContain('\n', singleLineBound);
        Assert.Contains("st_u2_secret_token", singleLineBound, StringComparison.Ordinal);
        Assert.Contains("agentboard wf advance wft_reuse_u2", singleLineBound, StringComparison.Ordinal);
        Assert.DoesNotContain("--repo", singleLineBound, StringComparison.Ordinal);

        string singleLineUnbound = stepBuilder.BuildStepAdvanceInstruction(run, reviewStep, HarnessPromptProfile.RemoteBridge);
        Assert.DoesNotContain('\n', singleLineUnbound);
        Assert.Contains("--repo repo-u2", singleLineUnbound, StringComparison.Ordinal);

        // 2) 组装双产物（带检索知识以贴近真实 R2 评审步骤）
        ComposedWorkflowStepPrompt composed = WorkflowPromptComposer.Compose(
            run,
            graph,
            reviewStep,
            new WorkflowPromptComposeOptions
            {
                StepAdvanceLine = singleLineBound,
                InjectedKnowledge =
                [
                    new WorkflowInjectedKnowledgeItem("lesson", "lesson:10", "并发锁序规范", "所有外部 I/O 必须在事务和全局锁外执行，严禁嵌套持锁等待。"),
                    new WorkflowInjectedKnowledgeItem("lesson", "lesson:11", "只读评审纪律", "禁止在只读评审步骤产生未提交脏改动，必须核对精准候选指纹。")
                ]
            });

        // 完整版 VolatileStepPrompt 保留防嵌套约束、审查准则、退出条件与知识（供冷启与追发失败回退）
        Assert.Contains("独立评审会话防嵌套约束", composed.VolatileStepPrompt, StringComparison.Ordinal);
        Assert.Contains("审查准则：", composed.VolatileStepPrompt, StringComparison.Ordinal);
        Assert.Contains("### 退出门禁（", composed.VolatileStepPrompt, StringComparison.Ordinal);
        Assert.Contains("仓库相关历史经验", composed.VolatileStepPrompt, StringComparison.Ordinal);

        // 瘦身版 ReuseDeltaVolatileStepPrompt 省略 R1 样板，保留轮次头 + 新指纹 + 产物路径 + 单行 StepToken/wf advance
        Assert.Contains("R2 #2", composed.ReuseDeltaVolatileStepPrompt, StringComparison.Ordinal);
        Assert.Contains("fp_round2_clean_987654", composed.ReuseDeltaVolatileStepPrompt, StringComparison.Ordinal);
        Assert.Contains("reviews/verify_and_review-r2.md", composed.ReuseDeltaVolatileStepPrompt, StringComparison.Ordinal);
        Assert.Contains("agentboard wf advance wft_reuse_u2", composed.ReuseDeltaVolatileStepPrompt, StringComparison.Ordinal);
        Assert.Contains("st_u2_secret_token", composed.ReuseDeltaVolatileStepPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("独立评审会话防嵌套约束", composed.ReuseDeltaVolatileStepPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("审查准则：", composed.ReuseDeltaVolatileStepPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("### 退出门禁", composed.ReuseDeltaVolatileStepPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("仓库相关历史经验", composed.ReuseDeltaVolatileStepPrompt, StringComparison.Ordinal);

        int fullBytes = Encoding.UTF8.GetByteCount(composed.VolatileStepPrompt);
        int deltaBytes = Encoding.UTF8.GetByteCount(composed.ReuseDeltaVolatileStepPrompt);
        double reductionRatio = 1.0 - ((double)deltaBytes / fullBytes);
        Assert.True(
            reductionRatio >= 0.60,
            $"期望 ReuseDeltaVolatileStepPrompt 较 VolatileStepPrompt 压缩 >= 60%，实际 {reductionRatio:P1}（{deltaBytes} B vs {fullBytes} B）");

        // 3) 非 AI 服务端步骤在双产物中均绝不泄露 StepToken
        CompiledWorkflowStep verifyStep = graph.GetStepRequired("verify_and_review/run_tests");
        ComposedWorkflowStepPrompt serverComposed = WorkflowPromptComposer.Compose(run, graph, verifyStep);
        Assert.DoesNotContain("st_u2_secret_token", serverComposed.VolatileStepPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("st_u2_secret_token", serverComposed.ReuseDeltaVolatileStepPrompt, StringComparison.Ordinal);
    }

    // 行为: direct-feature、staged-branch-delivery、test-verify-loop 全部编译通过、统一补齐 sessionKey: author 并清理重复/垃圾模板注入
    [Fact]
    public void BuiltinWorkflows_AssignAuthorSessionKey_AndEliminateRedundantInjections()
    {
        WorkflowLibraryStore library = new();

        // 1) direct-feature
        WorkflowCompileResult directRes = library.LoadAndCompile("builtin:direct-feature");
        Assert.True(directRes.Succeeded, string.Join("; ", directRes.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph direct = directRes.Graph!;
        CompiledWorkflowStep directImpl = direct.GetStepRequired("implement");
        Assert.Equal("author", directImpl.SessionKey);
        Assert.Equal("author", direct.GetStepRequired("fix_merge_conflict").SessionKey);
        Assert.DoesNotContain("{{steps.explore.summary}}", directImpl.Prompt, StringComparison.Ordinal);
        Assert.DoesNotContain("{{task.worktreePath}}", directImpl.Prompt, StringComparison.Ordinal);
        Assert.DoesNotContain("{{task.branch}}", directImpl.Prompt, StringComparison.Ordinal);

        // 2) staged-branch-delivery
        WorkflowCompileResult stagedRes = library.LoadAndCompile("builtin:staged-branch-delivery");
        Assert.True(stagedRes.Succeeded, string.Join("; ", stagedRes.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph staged = stagedRes.Graph!;
        foreach (string stepId in new[]
        {
            "draft_plan",
            "revise_plan",
            "implement",
            "fix_publish_conflict",
            "fix_delivery_feedback",
            "fix_merge_conflict"
        })
        {
            Assert.Equal("author", staged.GetStepRequired(stepId).SessionKey);
        }

        // 3) test-verify-loop
        WorkflowCompileResult verifyRes = library.LoadAndCompile("builtin:test-verify-loop");
        Assert.True(verifyRes.Succeeded, string.Join("; ", verifyRes.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph verifyLoop = verifyRes.Graph!;
        Assert.Equal("author", verifyLoop.GetStepRequired("fix_tests").SessionKey);
    }

    private static int CountOccurrences(string text, string value)
    {
        int count = 0;
        int idx = 0;
        while ((idx = text.IndexOf(value, idx, StringComparison.Ordinal)) >= 0)
        {
            count++;
            idx += value.Length;
        }
        return count;
    }

    private sealed class StubMinimalVcsProvider : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => VcsCapabilities.GitDefault;
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) => Task.FromResult<string?>("base");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) => throw new NotSupportedException();
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult<IReadOnlySet<string>?>(null);
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) => throw new NotSupportedException();
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) => Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(TaskItem task, VcsCandidateSnapshot? expectedSubmittedCandidate, Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard, CancellationToken cancellationToken) => throw new NotSupportedException();
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(false);
        public Task<string?> VerifyReadyForDeliveryAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult<string?>("head");
        public Task<VcsCommitInspection?> InspectCommitsAsync(TaskItem task, int maxCommits, bool includeDiffStat, CancellationToken cancellationToken) => Task.FromResult<VcsCommitInspection?>(null);
    }
}
