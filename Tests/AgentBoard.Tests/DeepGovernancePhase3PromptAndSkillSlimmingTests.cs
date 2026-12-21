using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Vcs;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;

namespace AgentBoard.Tests;

/// <summary>
/// 深度治理阶段 3 回归测试：Prompt 样板体积预算、全 5 大 Harness 与全 VCS/隔离策略边界语义、
/// 全局规则/Skill 体积防线与 references/ 全 Harness 同步。
/// </summary>
public sealed class DeepGovernancePhase3PromptAndSkillSlimmingTests : IDisposable
{
    private readonly string _tempDir;

    public DeepGovernancePhase3PromptAndSkillSlimmingTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"ab-p3-slim-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempDir);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempDir))
            {
                Directory.Delete(_tempDir, recursive: true);
            }
        }
        catch
        {
        }
    }

    // 行为: AgentBoard/标准AutoImplement子单固定样板体积控制在1500字节内且覆盖全5大Harness与Git_SVN_Directory双隔离模式
    [Fact]
    public void StandardAutoImplementSubtaskBoilerplate_StaysWithin1500Bytes_AcrossAllHarnessesAndVcsModes()
    {
        BoardProjectConfig config = new()
        {
            RepositoryId = "agentboard-cbd9f2c7",
            RepositoryName = "AgentBoard",
            RepositoryRoot = "D:/Workspace/AgentBoard",
            BaseBranch = "main",
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            VerifyPresets = new Dictionary<string, List<string>>
            {
                ["affected"] = ["dotnet test --filter Affected"],
                ["default"] = ["dotnet test AgentBoard.sln -c Debug"]
            }
        };

        TaskDetailSnapshot leafSubtaskDetail = new()
        {
            Task = new TaskItem
            {
                Id = 28,
                ParentTaskId = 25,
                Title = "示例执行子单",
                Description = "D",
                Priority = 790,
                ExecutionMode = Enum_ExecutionMode.AutoImplement,
                AutoMerge = true,
                RequireWalkthrough = false
            },
            ParentTask = new TaskItem
            {
                Id = 25,
                Title = "统筹父单",
                Status = Enum_TaskStatus.Blocked
            },
            StorageDirPath = "C:/Users/Test/.agentboard/repos/agentboard-cbd9f2c7/task-storage/task-28",
            Tags = [new TagItem { Id = 1, Name = "编码" }],
            Prerequisites = [],
            Dependents = [],
            Events = [],
            Attachments = [],
            WorkspaceFiles = [],
            Messages = []
        };

        (string Name, HarnessPromptProfile Profile, bool ExpectExplicitContext)[] profiles =
        [
            ("Antigravity", HarnessPromptProfile.Antigravity, false),
            ("Paseo", HarnessPromptProfile.Paseo, false),
            ("ClaudeCode", HarnessPromptProfile.ClaudeCode, false),
            ("Codex", HarnessPromptProfile.Codex, false),
            ("RemoteBridge", HarnessPromptProfile.RemoteBridge, true),
            ("Generic", HarnessPromptProfile.Generic, true)
        ];

        (string Name, VcsCapabilities Caps, string? Branch)[] vcsMatrix =
        [
            ("Git-Isolated", VcsCapabilities.GitDefault, "task/t-28"),
            ("Git-InPlace", VcsCapabilities.GitDefault.WithIsolationMode(Enum_WorkspaceIsolationMode.InPlaceBackup, "大仓"), "task/t-28"),
            ("Svn-Isolated", VcsCapabilities.SvnDefault, null),
            ("Svn-InPlace", VcsCapabilities.SvnDefault.WithIsolationMode(Enum_WorkspaceIsolationMode.InPlaceBackup, "大仓"), null),
            ("Directory-Isolated", VcsCapabilities.DirectoryDefault, null),
            ("Directory-InPlace", VcsCapabilities.DirectoryDefault.WithIsolationMode(Enum_WorkspaceIsolationMode.InPlaceBackup, "大仓"), null)
        ];

        foreach ((string profileName, HarnessPromptProfile profile, bool expectExplicitContext) in profiles)
        {
            foreach ((string vcsName, VcsCapabilities vcs, string? branch) in vcsMatrix)
            {
                string prompt = TaskPromptBuilder.BuildInitialPrompt(
                    leafSubtaskDetail,
                    config,
                    worktreePath: "D:/wt/pool-0",
                    branchName: branch,
                    promptProfile: profile,
                    vcsCapabilities: vcs);

                int byteCount = Encoding.UTF8.GetByteCount(prompt);
                Assert.True(
                    byteCount <= 1400,
                    $"[{profileName}/{vcsName}] 标准 AutoImplement 子单固定样板体积超限：{byteCount} bytes > 1400 bytes");

                // 精简边界校验：移除旧 board_* 工具名与已由工程层兜底的说教
                Assert.DoesNotContain("## 上下文与 Token 开销控制建议", prompt);
                Assert.DoesNotContain("## 跨工单协同", prompt);
                Assert.DoesNotContain("task-storage/task-28", prompt);
                Assert.DoesNotContain("多仓库精准定位", prompt);
                Assert.DoesNotContain("WaitMsBeforeAsync", prompt);
                Assert.DoesNotContain("NotificationTimeoutSeconds", prompt);
                Assert.DoesNotContain("board_", prompt);
                Assert.DoesNotContain("git add", prompt);
                Assert.DoesNotContain("git commit", prompt);
                Assert.DoesNotContain("git merge", prompt);
                Assert.DoesNotContain("git push", prompt);
                Assert.DoesNotContain("纯文档改动可跳过", prompt);

                // 统一收尾流程：agentboard CLI 命令 + 自动按范围提交并短路纯文档测试
                Assert.Contains("自动按范围提交并短路纯文档测试", prompt);
                Assert.Contains("agentboard test run", prompt);
                Assert.Contains("agentboard submit", prompt);

                // SupportsPerSessionContextBinding 控制 --repo 与 --task 同时省略或显式携带
                if (expectExplicitContext)
                {
                    Assert.Contains("--repo agentboard-cbd9f2c7", prompt);
                    Assert.Contains("--task 28", prompt);
                }
                else
                {
                    Assert.DoesNotContain("--repo", prompt);
                    Assert.DoesNotContain("--task", prompt);
                }

                // 全 VCS 与隔离策略精确边界校验
                if (!vcs.SupportsLocalCommit)
                {
                    Assert.Contains("无需 `git` 命令", prompt);
                }
                else
                {
                    Assert.Contains("范围提交由服务端托管", prompt);
                }

                if (vcs.UsesInPlaceWorkspace)
                {
                    Assert.DoesNotContain("严禁改动主目录", prompt);
                }
                else
                {
                    Assert.Contains("严禁改动主目录", prompt);
                }
            }
        }
    }

    // 行为: AgentBoard/RequiredHuman审阅策略与条件存储空间输出在精简Prompt后仍准确生效
    [Fact]
    public void TaskPromptBuilder_PreservesRequiredHumanReviewHint_AndConditionalStorageDisplay()
    {
        BoardProjectConfig humanReviewConfig = new()
        {
            RepositoryId = "repo-human",
            RepositoryName = "HumanRepo",
            RepositoryRoot = "D:/Repo",
            ReviewPolicy = Enum_ReviewPolicy.RequiredHuman
        };

        TaskDetailSnapshot devDetail = new()
        {
            Task = new TaskItem
            {
                Id = 7,
                ParentTaskId = 1,
                Title = "需要人工审阅的子单",
                ExecutionMode = Enum_ExecutionMode.AutoImplement
            },
            StorageDirPath = "C:/data/task-7",
            Prerequisites = [],
            Dependents = [],
            Events = []
        };

        string humanPrompt = TaskPromptBuilder.BuildInitialPrompt(devDetail, humanReviewConfig, "D:/wt/7", "task/7", promptProfile: HarnessPromptProfile.ClaudeCode);
        Assert.Contains("ReviewPolicy=RequiredHuman", humanPrompt);
        Assert.DoesNotContain("--repo", humanPrompt);
        Assert.DoesNotContain("C:/data/task-7", humanPrompt);

        // PlanOnly 模式下应输出紧凑存储空间路径
        TaskDetailSnapshot planDetail = new()
        {
            Task = new TaskItem
            {
                Id = 8,
                Title = "方案工单",
                ExecutionMode = Enum_ExecutionMode.PlanOnly
            },
            StorageDirPath = "C:/data/task-8",
            Prerequisites = [],
            Dependents = [],
            Events = []
        };
        string planPrompt = TaskPromptBuilder.BuildInitialPrompt(planDetail, humanReviewConfig, null, null, promptProfile: HarnessPromptProfile.RemoteBridge);
        Assert.Contains("C:/data/task-8", planPrompt);
        Assert.Contains("--repo repo-human", planPrompt);
    }

    // 行为: AgentBoard/Workflow步骤与MergeRetry提示词同样遵守SupportsPerSessionContextBinding与紧凑边界
    [Fact]
    public void WorkflowStepAndMergeRetryPrompts_RespectPerSessionMcpBinding()
    {
        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-bind-test",
            RepositoryName = "BindRepo",
            RepositoryRoot = "D:/Repo",
            BaseBranch = "main"
        };
        TaskItem task = new()
        {
            Id = 99,
            Title = "绑定测试工单",
            WorktreePath = "D:/wt/99",
            BranchName = "task/99"
        };
        TaskDetailSnapshot detail = new()
        {
            Task = task,
            Prerequisites = [],
            Dependents = [],
            Events = []
        };

        foreach (HarnessPromptProfile bound in new[] { HarnessPromptProfile.Antigravity, HarnessPromptProfile.Paseo, HarnessPromptProfile.ClaudeCode, HarnessPromptProfile.Codex })
        {
            string wf = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(detail, config, "impl", "执行实现", "D:/wt/99", "task/99", "isolated", promptProfile: bound);
            string retry = TaskPromptBuilder.BuildMergeRetryPrompt(task, "测试失败", "err", Enum_MergeFailureKind.VerifyFailed, bound, config);
            Assert.DoesNotContain("--repo", wf);
            Assert.DoesNotContain("--repo", retry);
            Assert.DoesNotContain("--task", retry);
            Assert.DoesNotContain("board_", retry);
            Assert.DoesNotContain("git fetch", retry);
            Assert.DoesNotContain("git rebase", retry);
            Assert.DoesNotContain("git status", retry);
        }

        foreach (HarnessPromptProfile unbound in new[] { HarnessPromptProfile.RemoteBridge, HarnessPromptProfile.Generic })
        {
            string wf = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(detail, config, "impl", "执行实现", "D:/wt/99", "task/99", "isolated", promptProfile: unbound);
            string retry = TaskPromptBuilder.BuildMergeRetryPrompt(task, "测试失败", "err", Enum_MergeFailureKind.VerifyFailed, unbound, config);
            Assert.Contains("--repo repo-bind-test", wf);
            Assert.DoesNotContain("多仓库精准定位", wf);
            Assert.Contains("--repo repo-bind-test", retry);
            Assert.Contains("--task 99", retry);
            Assert.DoesNotContain("board_", retry);
            Assert.DoesNotContain("git fetch", retry);
            Assert.DoesNotContain("git status", retry);
        }
    }

    // 行为: AgentBoard/全局规则AGENTS.md与主SKILL.md严守体积预算且references专题文件完整可索引
    [Fact]
    public void RulesAndSkillFiles_StayWithinSizeBudgets_AndReferenceFilesExist()
    {
        string repoRoot = LocateRepoRoot();
        string agentsPath = Path.Combine(repoRoot, "plugin", "rules", "AGENTS.md");
        string skillPath = Path.Combine(repoRoot, "plugin", "skills", "agent-board", "SKILL.md");
        string refsDir = Path.Combine(repoRoot, "plugin", "skills", "agent-board", "references");
        string installScriptPath = Path.Combine(repoRoot, "Install.ps1");

        Assert.True(File.Exists(agentsPath), $"缺少规则文件：{agentsPath}");
        Assert.True(File.Exists(skillPath), $"缺少 Skill 文件：{skillPath}");
        Assert.True(Directory.Exists(refsDir), $"缺少 references 目录：{refsDir}");

        byte[] agentsBytes = File.ReadAllBytes(agentsPath);
        string agentsText = Encoding.UTF8.GetString(agentsBytes);
        Assert.True(agentsBytes.Length <= 1600, $"plugin/rules/AGENTS.md 体积超限：{agentsBytes.Length} bytes > 1600 bytes");
        Assert.Contains("request_expand", agentsText);
        Assert.Contains("board_run_tests", agentsText);
        Assert.Contains("board_submit_for_merge", agentsText);
        Assert.Contains("run_parent_audit", agentsText);
        Assert.Contains("record_parent_audit", agentsText);
        Assert.Contains("[P0]", agentsText);
        Assert.Contains("[Nit]", agentsText);
        Assert.Contains("approval", agentsText);
        Assert.DoesNotContain("git commit", agentsText);
        Assert.DoesNotContain("单文件精确路径", agentsText);
        Assert.DoesNotContain("直到全部问题清零", agentsText);

        byte[] skillBytes = File.ReadAllBytes(skillPath);
        string skillText = Encoding.UTF8.GetString(skillBytes);
        Assert.True(skillBytes.Length <= 8000, $"plugin/skills/agent-board/SKILL.md 体积超限：{skillBytes.Length} bytes > 8000 bytes");
        Assert.Contains("run_parent_audit", skillText);
        Assert.Contains("docs-only", skillText);
        Assert.Contains("switchedToWritableSession", skillText);
        Assert.Contains("ScopePathMatcher", skillText);

        string[] expectedRefs =
        [
            "orchestration-guide.md",
            "walkthrough-guide.md",
            "workflow-playbook.md"
        ];
        foreach (string refFile in expectedRefs)
        {
            Assert.Contains($"./references/{refFile}", skillText);
            string fullRefPath = Path.Combine(refsDir, refFile);
            Assert.True(File.Exists(fullRefPath), $"缺少专题参考文件：{fullRefPath}");
            Assert.True(new FileInfo(fullRefPath).Length > 200, $"专题参考文件内容过空：{fullRefPath}");
        }

        // Install.ps1 覆盖全部 5 大 Harness 并同步复制 SKILL.md / references/ / AGENTS.md 至 $UserHome，且 Eager 兜底工具集合与 McpToolCatalog 严格一致
        string installScript = File.ReadAllText(installScriptPath, Encoding.UTF8);
        Assert.Contains("plugin\\skills\\agent-board\\references", installScript);
        Assert.Contains("plugin\\rules\\AGENTS.md", installScript);
        Assert.Contains("Join-Path $UserHome 'references'", installScript);
        Assert.Contains("Join-Path $UserHome 'AGENTS.md'", installScript);
        foreach (string harnessKey in new[] { "'antigravity'", "'dsh'", "'paseo'", "'claude-code'", "'codex'" })
        {
            Assert.Contains(harnessKey, installScript);
        }

        string installReleaseScriptPath = Path.Combine(repoRoot, "InstallRelease.ps1");
        Assert.True(File.Exists(installReleaseScriptPath), $"缺少发行安装脚本：{installReleaseScriptPath}");
        string installReleaseScript = File.ReadAllText(installReleaseScriptPath, Encoding.UTF8);
        Assert.Contains("plugin\\skills\\agent-board\\references", installReleaseScript);
        Assert.Contains("plugin\\rules\\AGENTS.md", installReleaseScript);
        Assert.Contains("Join-Path $UserHome 'references'", installReleaseScript);
        Assert.Contains("Join-Path $UserHome 'AGENTS.md'", installReleaseScript);

        HashSet<string> expectedEager = new(McpToolCatalog.GetEagerModelVisibleToolNames(), StringComparer.Ordinal);
        HashSet<string> installEager = ExtractPowerShellFallbackEagerTools(installScript);
        HashSet<string> releaseEager = ExtractPowerShellFallbackEagerTools(installReleaseScript);
        Assert.True(expectedEager.SetEquals(installEager), $"Install.ps1 兜底 Eager 工具集合漂移：{string.Join(",", installEager)}");
        Assert.True(expectedEager.SetEquals(releaseEager), $"InstallRelease.ps1 兜底 Eager 工具集合漂移：{string.Join(",", releaseEager)}");
    }

    private static HashSet<string> ExtractPowerShellFallbackEagerTools(string scriptContent)
    {
        Match block = Regex.Match(
            scriptContent,
            @"function\s+Get-AntigravityEagerMcpTools[\s\S]*?if\s*\(\$toolNames\.Count\s*-eq\s*0\)[\s\S]*?\$toolNames\s*=\s*@\(([\s\S]*?)\)",
            RegexOptions.CultureInvariant);
        Assert.True(block.Success, "未在安装脚本中找到 Get-AntigravityEagerMcpTools 兜底工具数组");
        return Regex.Matches(block.Groups[1].Value, @"'([^']+)'")
            .Select(m => m.Groups[1].Value)
            .ToHashSet(StringComparer.Ordinal);
    }

    // 行为: Audit-R1 非Git父单复审不输出git diff且ReviewPolicy=None不误打印自动内联自审
    [Fact]
    public void AuditRound1_NonGitParentAudit_AndReviewPolicyNone_PromptAccuracy()
    {
        BoardProjectConfig nonGitCfg = new()
        {
            RepositoryId = "dir-repo-1",
            RepositoryName = "DirRepo",
            RepositoryRoot = "D:/Workspace/DirRepo",
            VcsKind = Enum_VcsKind.Directory,
            ReviewPolicy = Enum_ReviewPolicy.None,
            RequireParentAuditRound = true
        };

        TaskDetailSnapshot parentWrapUp = new()
        {
            Task = new TaskItem
            {
                Id = 50,
                Title = "非Git统筹父单",
                Description = "收尾验收",
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                AutoMerge = false
            },
            Subtasks =
            [
                new TaskItem { Id = 51, ParentTaskId = 50, Title = "子单1", Status = Enum_TaskStatus.Done }
            ],
            Governance = new TaskGovernanceSummary
            {
                RequireParentAuditRound = true,
                ParentAuditRoundCount = 1,
                LatestParentAuditVerdict = Enum_ReviewVerdict.NeedsChanges,
                LatestParentAuditCommitHash = "abcdef123456",
                LatestParentAuditBlockingCount = 1,
                LatestParentAuditFindings = ["[P1] 待修项"]
            },
            Prerequisites = [],
            Dependents = [],
            Events = []
        };

        string wrapUpPrompt = TaskPromptBuilder.BuildInitialPrompt(
            parentWrapUp,
            nonGitCfg,
            worktreePath: null,
            branchName: null,
            promptProfile: HarnessPromptProfile.Paseo,
            vcsCapabilities: VcsCapabilities.DirectoryDefault);
        Assert.DoesNotContain("git diff", wrapUpPrompt);
        Assert.Contains("agentboard audit run", wrapUpPrompt);
        Assert.Contains("MaxParentAuditRounds", wrapUpPrompt);
        Assert.Contains("agentboard test run", wrapUpPrompt);
        Assert.DoesNotContain("board_", wrapUpPrompt);
        Assert.DoesNotContain("直到全部问题清零", wrapUpPrompt);

        // Git 模式下父单审计同样零 git diff 硬编码且审计章节 <= 6 行
        BoardProjectConfig gitCfg = new()
        {
            RepositoryId = "git-repo-1",
            RepositoryName = "GitRepo",
            RepositoryRoot = "D:/Workspace/GitRepo",
            VcsKind = Enum_VcsKind.Git,
            RequireParentAuditRound = true,
            MaxParentAuditRounds = 3
        };
        string gitWrapUpPrompt = TaskPromptBuilder.BuildInitialPrompt(
            parentWrapUp,
            gitCfg,
            worktreePath: null,
            branchName: null,
            promptProfile: HarnessPromptProfile.RemoteBridge,
            vcsCapabilities: VcsCapabilities.GitDefault);
        Assert.DoesNotContain("git diff", gitWrapUpPrompt);
        Assert.Contains("agentboard audit run --task 50 --repo git-repo-1", gitWrapUpPrompt);
        Assert.Contains("agentboard audit run`", wrapUpPrompt);

        string[] auditLines = ExtractSectionLines(gitWrapUpPrompt, "## 父单验收前独立审计轮次");
        Assert.True(auditLines.Length is >= 3 and <= 6, $"父单审计章节行数超限：{auditLines.Length} 行（要求 <= 6 行）");

        TaskDetailSnapshot devNoReview = new()
        {
            Task = new TaskItem
            {
                Id = 52,
                ParentTaskId = 50,
                Title = "无审阅子单",
                Description = "施工",
                ExecutionMode = Enum_ExecutionMode.AutoImplement,
                AutoMerge = true
            },
            Prerequisites = [],
            Dependents = [],
            Events = []
        };
        string devPrompt = TaskPromptBuilder.BuildInitialPrompt(
            devNoReview,
            nonGitCfg,
            worktreePath: "D:/wt/52",
            branchName: null,
            promptProfile: HarnessPromptProfile.Paseo,
            vcsCapabilities: VcsCapabilities.DirectoryDefault);
        Assert.DoesNotContain("ReviewPolicy=Agent", devPrompt);
    }

    // 行为: AgentBoard/PlanOnly与Governance移除路径格式语法教程且按5大Harness区分只读保护与task/repo省略
    [Fact]
    public void PlanOnlyAndGovernancePrompts_StripPathSyntaxLecture_AndRespectReadOnlyAndBinding()
    {
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-plan-1",
            RepositoryName = "PlanRepo",
            RepositoryRoot = "D:/Workspace/PlanRepo",
            BaseBranch = "main",
            EnforceReadOnlyInPlanOnly = true
        };
        TaskDetailSnapshot planDetail = new()
        {
            Task = new TaskItem
            {
                Id = 60,
                Title = "方案精简校验",
                Description = "设计方案",
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                AllowedScopes = ["Src/**"]
            },
            StorageDirPath = "C:/data/task-60",
            Prerequisites = [],
            Dependents = [],
            Events = []
        };

        foreach (HarnessPromptProfile roBound in new[] { HarnessPromptProfile.Paseo, HarnessPromptProfile.ClaudeCode, HarnessPromptProfile.Codex })
        {
            string p = TaskPromptBuilder.BuildInitialPrompt(planDetail, cfg, null, null, promptProfile: roBound);
            Assert.Contains("已启用只读保护与服务端树指纹强校验", p);
            Assert.DoesNotContain("单文件精确路径", p);
            Assert.DoesNotContain("目录带 `/**`", p);
            Assert.DoesNotContain("--repo", p);
            Assert.DoesNotContain("--task", p);
            Assert.DoesNotContain("board_", p);
            Assert.Contains("agentboard plan submit -m \"...\"", p);
        }

        string agPlan = TaskPromptBuilder.BuildInitialPrompt(planDetail, cfg, null, null, promptProfile: HarnessPromptProfile.Antigravity);
        Assert.Contains("服务端树指纹强校验", agPlan);
        Assert.DoesNotContain("--repo", agPlan);
        Assert.DoesNotContain("--task", agPlan);
        Assert.Contains("agentboard plan submit -m \"...\"", agPlan);

        foreach (HarnessPromptProfile unbound in new[] { HarnessPromptProfile.RemoteBridge, HarnessPromptProfile.Generic })
        {
            string p = TaskPromptBuilder.BuildInitialPrompt(planDetail, cfg, null, null, promptProfile: unbound);
            Assert.DoesNotContain("已启用只读保护", p);
            Assert.Contains("服务端树指纹强校验", p);
            Assert.DoesNotContain("单文件精确路径", p);
            Assert.Contains("--repo repo-plan-1", p);
            Assert.Contains("agentboard plan submit --task 60 --repo repo-plan-1", p);
        }
    }

    // 行为: AgentBoard/MergeRetryPrompt全VCS与双隔离模式统一使用结构化诊断卡片与日志路径且无5步git教程
    [Fact]
    public void MergeRetryPrompt_UsesStructuredDiagnosticsAndFullLogPath_AcrossAllVcsAndHarnessModes()
    {
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-retry-all",
            RepositoryName = "RetryRepo",
            RepositoryRoot = "D:/Workspace/RetryRepo",
            BaseBranch = "main",
            RemoteName = "origin"
        };
        TaskItem task = new()
        {
            Id = 71,
            Title = "合并重试精简校验",
            WorktreePath = "D:/wt/71",
            BranchName = "task/t-71"
        };

        (string Name, VcsCapabilities Caps)[] vcsModes =
        [
            ("Git-Isolated", VcsCapabilities.GitDefault),
            ("Git-InPlace", VcsCapabilities.GitDefault.WithIsolationMode(Enum_WorkspaceIsolationMode.InPlaceBackup, "大仓")),
            ("Svn-Isolated", VcsCapabilities.SvnDefault),
            ("Svn-InPlace", VcsCapabilities.SvnDefault.WithIsolationMode(Enum_WorkspaceIsolationMode.InPlaceBackup, "大仓")),
            ("Directory-Isolated", VcsCapabilities.DirectoryDefault),
            ("Directory-InPlace", VcsCapabilities.DirectoryDefault.WithIsolationMode(Enum_WorkspaceIsolationMode.InPlaceBackup, "大仓"))
        ];

        string hugeUnstructuredLog = "raw-output-line\n" + new string('X', 8000);
        foreach ((string vcsName, VcsCapabilities vcs) in vcsModes)
        {
            string retryBound = TaskPromptBuilder.BuildMergeRetryPrompt(
                task,
                "验证失败",
                hugeUnstructuredLog,
                Enum_MergeFailureKind.VerifyFailed,
                HarnessPromptProfile.Codex,
                cfg,
                vcs,
                fullLogFilePath: "C:/logs/merge-71.log");

            Assert.DoesNotContain("--repo", retryBound);
            Assert.DoesNotContain("--task", retryBound);
            Assert.DoesNotContain("board_", retryBound);
            Assert.DoesNotContain("git fetch", retryBound);
            Assert.DoesNotContain("git status", retryBound);
            Assert.DoesNotContain("raw-output-line", retryBound);
            Assert.Contains("C:/logs/merge-71.log", retryBound);
            Assert.Contains("agentboard test run --wait", retryBound);
            Assert.Contains("agentboard submit -m \"...\"", retryBound);
            if (vcs.UsesInPlaceWorkspace)
            {
                Assert.Contains("原地局部备份模式", retryBound);
                Assert.DoesNotContain("切勿修改主仓库目录", retryBound);
            }
            else
            {
                Assert.Contains("切勿修改主仓库目录", retryBound);
            }
            if (!vcs.SupportsLocalCommit)
            {
                Assert.Contains("无需 `git` 命令", retryBound);
            }
        }

        // PushRejected 场景仍引导无代码改动时直接复用测试重交卷
        string pushRetry = TaskPromptBuilder.BuildMergeRetryPrompt(
            task,
            "远端推进",
            string.Empty,
            Enum_MergeFailureKind.PushRejected,
            HarnessPromptProfile.ClaudeCode,
            cfg,
            VcsCapabilities.GitDefault);
        Assert.DoesNotContain("git fetch", pushRetry);
        Assert.DoesNotContain("git rebase", pushRetry);
        Assert.DoesNotContain("--task", pushRetry);
        Assert.DoesNotContain("board_", pushRetry);
        Assert.Contains("agentboard submit -m \"...\"", pushRetry);
    }

    private static string[] ExtractSectionLines(string markdown, string sectionHeaderPrefix)
    {
        string[] lines = markdown.Replace("\r\n", "\n").Split('\n');
        int start = Array.FindIndex(lines, l => l.StartsWith(sectionHeaderPrefix, StringComparison.Ordinal));
        Assert.True(start >= 0, $"未找到章节：{sectionHeaderPrefix}");
        List<string> section = [];
        for (int i = start; i < lines.Length; i++)
        {
            if (i > start && lines[i].StartsWith("## ", StringComparison.Ordinal))
            {
                break;
            }

            if (!string.IsNullOrWhiteSpace(lines[i]))
            {
                section.Add(lines[i]);
            }
        }

        return section.ToArray();
    }

    // 行为: AgentBoard/UpdateApplier同步UserHome的SKILL.md时同步复制references目录并清理旧文件
    [Fact]
    public void UpdateApplier_SyncUserHomeSkillFiles_CopiesSkillAndReferencesAndCleansStaleFiles()
    {
        string userHome = Path.Combine(_tempDir, "user-home");
        string currentLink = Path.Combine(_tempDir, "current");
        string pluginSkillDir = Path.Combine(currentLink, "plugin", "skills", "agent-board");
        string pluginRefsDir = Path.Combine(pluginSkillDir, "references");
        string pluginRulesDir = Path.Combine(currentLink, "plugin", "rules");
        Directory.CreateDirectory(pluginRefsDir);
        Directory.CreateDirectory(pluginRulesDir);

        File.WriteAllText(Path.Combine(pluginSkillDir, "SKILL.md"), "# Thin Skill Index\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(pluginRulesDir, "AGENTS.md"), "# Hard Boundaries\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(pluginRefsDir, "orchestration-guide.md"), "# Orchestration\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(pluginRefsDir, "walkthrough-guide.md"), "# Walkthrough\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(pluginRefsDir, "workflow-playbook.md"), "# Playbook\n", Encoding.UTF8);

        // 预放过期引用文件，验证同步会清空旧目录避免残留
        string staleRefPath = Path.Combine(userHome, "references", "obsolete.md");
        Directory.CreateDirectory(Path.GetDirectoryName(staleRefPath)!);
        File.WriteAllText(staleRefPath, "stale", Encoding.UTF8);

        List<string> logs = [];
        UpdateApplier.SyncUserHomeSkillFiles(userHome, currentLink, logs.Add);

        Assert.True(File.Exists(Path.Combine(userHome, "SKILL.md")));
        Assert.Contains("# Thin Skill Index", File.ReadAllText(Path.Combine(userHome, "SKILL.md"), Encoding.UTF8));
        Assert.True(File.Exists(Path.Combine(userHome, "AGENTS.md")));
        Assert.Contains("# Hard Boundaries", File.ReadAllText(Path.Combine(userHome, "AGENTS.md"), Encoding.UTF8));
        Assert.True(File.Exists(Path.Combine(userHome, "references", "orchestration-guide.md")));
        Assert.True(File.Exists(Path.Combine(userHome, "references", "walkthrough-guide.md")));
        Assert.True(File.Exists(Path.Combine(userHome, "references", "workflow-playbook.md")));
        Assert.False(File.Exists(staleRefPath));
    }

    private static string LocateRepoRoot()
    {
        DirectoryInfo? dir = new(AppContext.BaseDirectory);
        while (dir is not null)
        {
            if (File.Exists(Path.Combine(dir.FullName, "AgentBoard.sln")))
            {
                return dir.FullName;
            }
            dir = dir.Parent;
        }

        throw new InvalidOperationException($"无法从 {AppContext.BaseDirectory} 向上定位 AgentBoard.sln。");
    }
}
