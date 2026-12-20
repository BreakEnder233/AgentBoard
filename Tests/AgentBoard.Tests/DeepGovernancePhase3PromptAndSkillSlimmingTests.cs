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

    // 行为: AgentBoard/标准AutoImplement子单固定样板体积控制在2200字节内且覆盖全5大Harness与Git_SVN_Directory双隔离模式
    [Fact]
    public void StandardAutoImplementSubtaskBoilerplate_StaysWithin2200Bytes_AcrossAllHarnessesAndVcsModes()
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

        (string Name, HarnessPromptProfile Profile, bool ExpectRepoId)[] profiles =
        [
            ("Antigravity", HarnessPromptProfile.Antigravity, true),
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

        foreach ((string profileName, HarnessPromptProfile profile, bool expectRepoId) in profiles)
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
                    byteCount <= 2200,
                    $"[{profileName}/{vcsName}] 标准 AutoImplement 子单固定样板体积超限：{byteCount} bytes > 2200 bytes");

                // 精简边界校验：不输出重复上下文建议、不输出叶子子单跨工单教程、无附件/Walkthrough 时不输出存储目录、无多行加粗 repoId 警告、无首轮等待参数说教、普通 Agent 不要求单调 record_review
                Assert.DoesNotContain("## 上下文与 Token 开销控制建议", prompt);
                Assert.DoesNotContain("## 跨工单协同", prompt);
                Assert.DoesNotContain("task-storage/task-28", prompt);
                Assert.DoesNotContain("多仓库精准定位", prompt);
                Assert.DoesNotContain("WaitMsBeforeAsync", prompt);
                Assert.DoesNotContain("NotificationTimeoutSeconds", prompt);
                Assert.DoesNotContain("action=\"record_review\"", prompt);

                // SupportsPerSessionMcpBinding 控制 repoId 省略或头部紧凑保留
                if (expectRepoId)
                {
                    Assert.Contains("repoId=\"agentboard-cbd9f2c7\"", prompt);
                }
                else
                {
                    Assert.DoesNotContain("repoId", prompt);
                }

                // 全 VCS 与隔离策略精确边界校验
                if (!vcs.SupportsLocalCommit)
                {
                    Assert.DoesNotContain("git commit", prompt);
                    Assert.DoesNotContain("git merge", prompt);
                    Assert.Contains("无需 `git` 命令", prompt);
                }
                else
                {
                    Assert.Contains("git commit", prompt);
                    Assert.Contains("git merge main", prompt);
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
        Assert.DoesNotContain("repoId", humanPrompt);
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
        string planPrompt = TaskPromptBuilder.BuildInitialPrompt(planDetail, humanReviewConfig, null, null, promptProfile: HarnessPromptProfile.Antigravity);
        Assert.Contains("C:/data/task-8", planPrompt);
        Assert.Contains("repoId=\"repo-human\"", planPrompt);
    }

    // 行为: AgentBoard/Workflow步骤与MergeRetry提示词同样遵守SupportsPerSessionMcpBinding与紧凑边界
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

        foreach (HarnessPromptProfile bound in new[] { HarnessPromptProfile.Paseo, HarnessPromptProfile.ClaudeCode, HarnessPromptProfile.Codex })
        {
            string wf = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(detail, config, "impl", "执行实现", "D:/wt/99", "task/99", "isolated", promptProfile: bound);
            string retry = TaskPromptBuilder.BuildMergeRetryPrompt(task, "测试失败", "err", Enum_MergeFailureKind.VerifyFailed, bound, config);
            Assert.DoesNotContain("repoId", wf);
            Assert.DoesNotContain("repoId", retry);
        }

        foreach (HarnessPromptProfile unbound in new[] { HarnessPromptProfile.Antigravity, HarnessPromptProfile.RemoteBridge, HarnessPromptProfile.Generic })
        {
            string wf = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(detail, config, "impl", "执行实现", "D:/wt/99", "task/99", "isolated", promptProfile: unbound);
            string retry = TaskPromptBuilder.BuildMergeRetryPrompt(task, "测试失败", "err", Enum_MergeFailureKind.VerifyFailed, unbound, config);
            Assert.Contains("repoId=\"repo-bind-test\"", wf);
            Assert.DoesNotContain("多仓库精准定位", wf);
            Assert.Contains("repoId=\"repo-bind-test\"", retry);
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
        Assert.True(agentsBytes.Length <= 2000, $"plugin/rules/AGENTS.md 体积超限：{agentsBytes.Length} bytes > 2000 bytes");
        Assert.Contains("request_expand", agentsText);
        Assert.Contains("board_run_tests", agentsText);
        Assert.Contains("board_submit_for_merge", agentsText);
        Assert.Contains("record_parent_audit", agentsText);
        Assert.Contains("approval", agentsText);

        byte[] skillBytes = File.ReadAllBytes(skillPath);
        string skillText = Encoding.UTF8.GetString(skillBytes);
        Assert.True(skillBytes.Length <= 8000, $"plugin/skills/agent-board/SKILL.md 体积超限：{skillBytes.Length} bytes > 8000 bytes");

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

        // Install.ps1 与 InstallRelease.ps1 都必须同步复制 references/ 目录至 $UserHome，且 Eager 兜底工具集合与 McpToolCatalog 严格一致（20 个）
        string installScript = File.ReadAllText(installScriptPath, Encoding.UTF8);
        Assert.Contains("plugin\\skills\\agent-board\\references", installScript);
        Assert.Contains("Join-Path $UserHome 'references'", installScript);

        string installReleaseScriptPath = Path.Combine(repoRoot, "InstallRelease.ps1");
        Assert.True(File.Exists(installReleaseScriptPath), $"缺少发行安装脚本：{installReleaseScriptPath}");
        string installReleaseScript = File.ReadAllText(installReleaseScriptPath, Encoding.UTF8);
        Assert.Contains("plugin\\skills\\agent-board\\references", installReleaseScript);
        Assert.Contains("Join-Path $UserHome 'references'", installReleaseScript);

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
        Assert.Contains("上一轮审计基线对比当前变更文件", wrapUpPrompt);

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

    // 行为: AgentBoard/UpdateApplier同步UserHome的SKILL.md时同步复制references目录并清理旧文件
    [Fact]
    public void UpdateApplier_SyncUserHomeSkillFiles_CopiesSkillAndReferencesAndCleansStaleFiles()
    {
        string userHome = Path.Combine(_tempDir, "user-home");
        string currentLink = Path.Combine(_tempDir, "current");
        string pluginSkillDir = Path.Combine(currentLink, "plugin", "skills", "agent-board");
        string pluginRefsDir = Path.Combine(pluginSkillDir, "references");
        Directory.CreateDirectory(pluginRefsDir);

        File.WriteAllText(Path.Combine(pluginSkillDir, "SKILL.md"), "# Thin Skill Index\n", Encoding.UTF8);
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
