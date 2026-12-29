using System.Diagnostics;
using System.Text;
using System.Text.Json;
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
                if (profile == HarnessPromptProfile.RemoteBridge)
                {
                    Assert.True(
                        byteCount <= 1200,
                        $"[{profileName}/{vcsName}] RemoteBridge 基准 Prompt 超出 1200 B 预算（需保留 >=200 B 余量）：{byteCount} bytes");
                }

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

    // 行为: AgentBoard/全局规则AGENTS.md与双角色Skill严守体积预算且hooks.json/安装/发版管线完整对齐CLI化契约
    [Fact]
    public void RulesAndSkillFiles_StayWithinSizeBudgets_AndReferenceFilesExist()
    {
        string repoRoot = LocateRepoRoot();
        string agentsPath = Path.Combine(repoRoot, "plugin", "rules", "AGENTS.md");
        string legacySkillDir = Path.Combine(repoRoot, "plugin", "skills", "agent-board");
        string orchSkillPath = Path.Combine(repoRoot, "plugin", "skills", "agent-board-orchestrator", "SKILL.md");
        string orchRefsDir = Path.Combine(repoRoot, "plugin", "skills", "agent-board-orchestrator", "references");
        string opsSkillPath = Path.Combine(repoRoot, "plugin", "skills", "agent-board-ops", "SKILL.md");
        string pluginJsonPath = Path.Combine(repoRoot, "plugin", "plugin.json");
        string hooksJsonPath = Path.Combine(repoRoot, "plugin", "hooks.json");
        string installScriptPath = Path.Combine(repoRoot, "Install.ps1");
        string installReleaseScriptPath = Path.Combine(repoRoot, "InstallRelease.ps1");
        string publishReleaseScriptPath = Path.Combine(repoRoot, "PublishRelease.ps1");
        string releaseWorkflowPath = Path.Combine(repoRoot, ".github", "workflows", "release.yml");

        Assert.True(File.Exists(agentsPath), $"缺少规则文件：{agentsPath}");
        Assert.False(Directory.Exists(legacySkillDir), $"应已清理旧单体 Skill 目录：{legacySkillDir}");
        Assert.True(File.Exists(orchSkillPath), $"缺少编排 Skill 文件：{orchSkillPath}");
        Assert.True(Directory.Exists(orchRefsDir), $"缺少编排 references 目录：{orchRefsDir}");
        Assert.True(File.Exists(opsSkillPath), $"缺少运维 Skill 文件：{opsSkillPath}");
        Assert.True(File.Exists(pluginJsonPath), $"缺少 plugin.json：{pluginJsonPath}");
        Assert.True(File.Exists(hooksJsonPath), $"缺少 hooks.json：{hooksJsonPath}");

        // 1. AGENTS.md <= 1,200 B（T4b 后保持 <= 1,140 B，留足 >=60 B 缓冲；同时按 CRLF 最坏情况校验以防 Windows CI core.autocrlf=true 膨胀超限）
        byte[] agentsBytes = File.ReadAllBytes(agentsPath);
        string agentsText = Encoding.UTF8.GetString(agentsBytes);
        int agentsCrlfBytes = GetWorstCaseCrlfByteCount(agentsText);
        Assert.True(agentsBytes.Length <= 1200, $"plugin/rules/AGENTS.md 体积超限：{agentsBytes.Length} bytes > 1200 bytes");
        Assert.True(agentsBytes.Length <= 1140, $"plugin/rules/AGENTS.md 缓冲不足（须 <= 1140 bytes，留足 >=60 B）：{agentsBytes.Length} bytes");
        Assert.True(agentsCrlfBytes <= 1140, $"plugin/rules/AGENTS.md 在 CRLF 检出下缓冲不足（须 <= 1140 bytes）：{agentsCrlfBytes} bytes");
        Assert.Contains("agentboard", agentsText);
        Assert.Contains("agent-board-orchestrator", agentsText);
        Assert.Contains("agent-board-ops", agentsText);
        Assert.Contains("open_agent_board", agentsText);
        Assert.Contains("scope expand", agentsText);
        Assert.Contains("test --wait", agentsText);
        Assert.Contains("submit", agentsText);
        Assert.Contains("audit run", agentsText);
        Assert.Contains("audit record", agentsText);
        Assert.Contains("wf advance", agentsText);
        Assert.Contains("[P0]", agentsText);
        Assert.Contains("[Nit]", agentsText);
        Assert.Contains("approval", agentsText);
        Assert.DoesNotContain("board_", agentsText);
        Assert.DoesNotContain("git commit", agentsText);

        // 2. agent-board-orchestrator/SKILL.md <= 4,200 B（同时校验 CRLF 最坏情况）且 references 全部切为 CLI 语法
        byte[] orchBytes = File.ReadAllBytes(orchSkillPath);
        string orchText = Encoding.UTF8.GetString(orchBytes);
        int orchCrlfBytes = GetWorstCaseCrlfByteCount(orchText);
        Assert.True(orchBytes.Length <= 4200, $"agent-board-orchestrator/SKILL.md 体积超限：{orchBytes.Length} bytes > 4200 bytes");
        Assert.True(orchCrlfBytes <= 4200, $"agent-board-orchestrator/SKILL.md 在 CRLF 检出下体积超限：{orchCrlfBytes} bytes > 4200 bytes");
        Assert.Contains("name: agent-board-orchestrator", orchText);
        Assert.Contains("agentboard", orchText);
        Assert.Contains("audit run", orchText);
        Assert.Contains("docs-only", orchText);
        Assert.Contains("task retry", orchText);
        Assert.Contains("--from-task-id", orchText);
        Assert.Contains("approve-expand", orchText);
        Assert.Contains("--allow-excluded-override", orchText);
        Assert.Contains("--auto-merge true|false", orchText);
        Assert.Contains("bind-wait", orchText);
        Assert.Contains("--adapter", orchText);
        Assert.DoesNotContain("--execution-mode PlanOnly --auto-merge false", orchText);
        Assert.DoesNotContain("board_run_tests", orchText);
        Assert.DoesNotContain("board_submit_for_merge", orchText);
        Assert.DoesNotContain("--wait-task", orchText);

        Assert.Contains("approve-expand", agentsText);
        Assert.Contains("--allow-excluded-override", agentsText);
        Assert.Contains("--auto-merge", agentsText);
        Assert.Contains("task retry", agentsText);
        Assert.Contains("bind-wait", agentsText);

        string[] expectedRefs =
        [
            "orchestration-guide.md",
            "walkthrough-guide.md",
            "workflow-playbook.md"
        ];
        foreach (string refFile in expectedRefs)
        {
            Assert.Contains($"./references/{refFile}", orchText);
            string fullRefPath = Path.Combine(orchRefsDir, refFile);
            Assert.True(File.Exists(fullRefPath), $"缺少专题参考文件：{fullRefPath}");
            Assert.True(new FileInfo(fullRefPath).Length > 200, $"专题参考文件内容过空：{fullRefPath}");
            string refContent = File.ReadAllText(fullRefPath, Encoding.UTF8);
            Assert.Contains("agentboard", refContent);
            Assert.DoesNotContain("board_run_tests", refContent);
            Assert.DoesNotContain("board_create_task", refContent);
            Assert.DoesNotContain("--wait-task", refContent);
            if (refFile == "orchestration-guide.md")
            {
                Assert.DoesNotContain("--execution-mode PlanOnly --auto-merge false", refContent);
                Assert.Contains("--allow-excluded-override", refContent);
                Assert.Contains("task retry", refContent);
                Assert.Contains("Superseded", refContent);
            }
        }

        // 3. agent-board-ops/SKILL.md <= 2,800 B（同时校验 CRLF 最坏情况）且覆盖 10 大运维领域
        byte[] opsBytes = File.ReadAllBytes(opsSkillPath);
        string opsText = Encoding.UTF8.GetString(opsBytes);
        int opsCrlfBytes = GetWorstCaseCrlfByteCount(opsText);
        Assert.True(opsBytes.Length <= 2800, $"agent-board-ops/SKILL.md 体积超限：{opsBytes.Length} bytes > 2800 bytes");
        Assert.True(opsCrlfBytes <= 2800, $"agent-board-ops/SKILL.md 在 CRLF 检出下体积超限：{opsCrlfBytes} bytes > 2800 bytes");
        Assert.Contains("name: agent-board-ops", opsText);
        foreach (string opsCmd in new[]
        {
            "agentboard repo",
            "agentboard adapter",
            "agentboard model",
            "agentboard tag",
            "agentboard schedule",
            "agentboard test",
            "agentboard log",
            "agentboard sync-env",
            "Install.ps1",
            "open_agent_board"
        })
        {
            Assert.Contains(opsCmd, opsText);
        }

        // 4. plugin.json 清理过时重连文案 & hooks.json 仅注册 SessionStart
        string pluginJsonText = File.ReadAllText(pluginJsonPath, Encoding.UTF8);
        Assert.DoesNotContain("重新连接 Antigravity 到 AgentBoard", pluginJsonText);

        string hooksJsonText = File.ReadAllText(hooksJsonPath, Encoding.UTF8);
        using (JsonDocument hooksDoc = JsonDocument.Parse(hooksJsonText))
        {
            JsonElement syncHook = hooksDoc.RootElement.GetProperty("agentboard-env-sync");
            Assert.False(syncHook.TryGetProperty("PreToolUse", out _), "hooks.json 严禁注册 PreToolUse");
            JsonElement sessionStartArr = syncHook.GetProperty("SessionStart");
            Assert.Equal(JsonValueKind.Array, sessionStartArr.ValueKind);
            Assert.Contains(
                sessionStartArr.EnumerateArray(),
                item => item.TryGetProperty("command", out JsonElement cmdEl) &&
                        string.Equals(cmdEl.GetString(), "agentboard sync-env --hook-mode --quiet", StringComparison.Ordinal));
        }

        // 5. Install.ps1 / InstallRelease.ps1 / PublishRelease.ps1 / release.yml / SyncAntigravity.ps1 对齐校验
        string installScript = File.ReadAllText(installScriptPath, Encoding.UTF8);
        Assert.Contains("Sync-UserHomeSkillsAndRules", installScript);
        Assert.Contains("Remove-JunctionSafely", installScript);
        Assert.Contains("Remove-PathSafely", installScript);
        Assert.Contains("Set-DirectoryJunction", installScript);
        Assert.DoesNotContain("Remove-Item -LiteralPath $AntigravityPluginDir -Recurse", installScript);
        Assert.DoesNotContain("Remove-Item -LiteralPath $destSkillDir -Recurse", installScript);
        Assert.Contains("agent-board-orchestrator", installScript);
        Assert.Contains("agent-board-ops", installScript);
        Assert.Contains("Src\\AgentBoard.Cli\\bin\\Release\\net10.0", installScript);
        Assert.Contains("server-host.json", installScript);
        Assert.Contains("Ensure-UserPathContainsDirectory", installScript);
        Assert.Contains("'User'", installScript);
        Assert.Contains("--mcp-mode", installScript);
        Assert.Contains("ui-only", installScript);
        Assert.Contains("EnableLegacyMcp", installScript);
        Assert.Contains("claude mcp remove agent-board", installScript);
        Assert.Contains("codex mcp remove agent-board", installScript);
        Assert.Contains("\"persist\":false", installScript);
        Assert.Contains("$pausedRepoIds", installScript);
        Assert.Contains("/api/runtime?repo=", installScript);
        foreach (string harnessKey in new[] { "'antigravity'", "'dsh'", "'paseo'", "'claude-code'", "'codex'" })
        {
            Assert.Contains(harnessKey, installScript);
        }

        Assert.True(File.Exists(installReleaseScriptPath), $"缺少发行安装脚本：{installReleaseScriptPath}");
        string installReleaseScript = File.ReadAllText(installReleaseScriptPath, Encoding.UTF8);
        Assert.Contains("Sync-UserHomeSkillsAndRules", installReleaseScript);
        Assert.Contains("Remove-JunctionSafely", installReleaseScript);
        Assert.Contains("Remove-PathSafely", installReleaseScript);
        Assert.Contains("Set-DirectoryJunction", installReleaseScript);
        Assert.DoesNotContain("Remove-Item -LiteralPath $AntigravityPluginDir -Recurse", installReleaseScript);
        Assert.DoesNotContain("Remove-Item -LiteralPath $destSkillDir -Recurse", installReleaseScript);
        Assert.Contains("agent-board-orchestrator", installReleaseScript);
        Assert.Contains("agent-board-ops", installReleaseScript);
        Assert.Contains("Join-Path $currentLink 'cli'", installReleaseScript);
        Assert.Contains("server-host.json", installReleaseScript);
        Assert.Contains("Ensure-UserPathContainsDirectory", installReleaseScript);
        Assert.Contains("--mcp-mode", installReleaseScript);
        Assert.Contains("ui-only", installReleaseScript);
        Assert.Contains("EnableLegacyMcp", installReleaseScript);

        HashSet<string> expectedUiOnlyEager = new(McpToolCatalog.GetUiOnlyEagerToolNames(), StringComparer.Ordinal);
        HashSet<string> installEager = ExtractPowerShellFallbackEagerTools(installScript);
        HashSet<string> releaseEager = ExtractPowerShellFallbackEagerTools(installReleaseScript);
        Assert.True(expectedUiOnlyEager.SetEquals(installEager), $"Install.ps1 兜底 Eager 工具集合漂移：{string.Join(",", installEager)}");
        Assert.True(expectedUiOnlyEager.SetEquals(releaseEager), $"InstallRelease.ps1 兜底 Eager 工具集合漂移：{string.Join(",", releaseEager)}");

        string publishScript = File.ReadAllText(publishReleaseScriptPath, Encoding.UTF8);
        Assert.Contains("AgentBoard.Cli.csproj", publishScript);
        Assert.Contains("-p:PublishAot=true", publishScript);
        Assert.Contains("$NoAot", publishScript);

        string releaseWorkflow = File.ReadAllText(releaseWorkflowPath, Encoding.UTF8);
        Assert.Contains("PublishRelease.ps1", releaseWorkflow);
        Assert.Contains("-NoAot", releaseWorkflow);
        Assert.Contains("cli/agentboard.exe", releaseWorkflow);
        Assert.Contains("plugin/hooks.json", releaseWorkflow);

        string syncAntigravity = File.ReadAllText(Path.Combine(repoRoot, "SyncAntigravity.ps1"), Encoding.UTF8);
        Assert.Contains("sync-env", syncAntigravity);
        Assert.Contains("--force", syncAntigravity);
        Assert.Contains("/api/adapters/antigravity/handshake", syncAntigravity);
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
        Assert.DoesNotContain("父单独立审计：【必填】", wrapUpPrompt);
        Assert.DoesNotContain("Walkthrough：【必填】", wrapUpPrompt);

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

        TaskDetailSnapshot devWithWalkthrough = new()
        {
            Task = new TaskItem
            {
                Id = 53,
                ParentTaskId = 50,
                Title = "带Walkthrough子单",
                Description = "施工",
                ExecutionMode = Enum_ExecutionMode.AutoImplement,
                AutoMerge = true,
                RequireWalkthrough = true
            },
            StorageDirPath = "C:/data/task-53",
            Prerequisites = [],
            Dependents = [],
            Events = []
        };
        string walkthroughPrompt = TaskPromptBuilder.BuildInitialPrompt(
            devWithWalkthrough,
            nonGitCfg,
            worktreePath: "D:/wt/53",
            branchName: null,
            promptProfile: HarnessPromptProfile.RemoteBridge,
            vcsCapabilities: VcsCapabilities.DirectoryDefault);
        Assert.Contains("Walkthrough 交付硬性要求", walkthroughPrompt);
        Assert.DoesNotContain("Walkthrough：【必填】", walkthroughPrompt);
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

        foreach (HarnessPromptProfile bound in new[]
        {
            HarnessPromptProfile.Paseo,
            HarnessPromptProfile.ClaudeCode,
            HarnessPromptProfile.Codex,
            HarnessPromptProfile.Antigravity
        })
        {
            string p = TaskPromptBuilder.BuildInitialPrompt(planDetail, cfg, null, null, promptProfile: bound);
            Assert.DoesNotContain("已启用只读保护", p);
            Assert.Contains("服务端树指纹强校验", p);
            Assert.DoesNotContain("单文件精确路径", p);
            Assert.DoesNotContain("目录带 `/**`", p);
            Assert.DoesNotContain("--repo", p);
            Assert.DoesNotContain("--task", p);
            Assert.DoesNotContain("board_", p);
            Assert.Contains("agentboard plan submit -m \"...\"", p);
        }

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

    // 行为: AgentBoard/UpdateApplier同步UserHome的双角色Skill与AGENTS.md并清理旧单体遗留文件
    [Fact]
    public void UpdateApplier_SyncUserHomeSkillFiles_CopiesSkillAndReferencesAndCleansStaleFiles()
    {
        string userHome = Path.Combine(_tempDir, "user-home");
        string currentLink = Path.Combine(_tempDir, "current");
        string pluginOrchDir = Path.Combine(currentLink, "plugin", "skills", "agent-board-orchestrator");
        string pluginOrchRefsDir = Path.Combine(pluginOrchDir, "references");
        string pluginOpsDir = Path.Combine(currentLink, "plugin", "skills", "agent-board-ops");
        string pluginRulesDir = Path.Combine(currentLink, "plugin", "rules");
        Directory.CreateDirectory(pluginOrchRefsDir);
        Directory.CreateDirectory(pluginOpsDir);
        Directory.CreateDirectory(pluginRulesDir);

        File.WriteAllText(Path.Combine(pluginRulesDir, "AGENTS.md"), "# Hard Boundaries\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(pluginOrchDir, "SKILL.md"), "# Orchestrator Skill\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(pluginOrchRefsDir, "orchestration-guide.md"), "# Orchestration\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(pluginOrchRefsDir, "walkthrough-guide.md"), "# Walkthrough\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(pluginOrchRefsDir, "workflow-playbook.md"), "# Playbook\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(pluginOpsDir, "SKILL.md"), "# Ops Skill\n", Encoding.UTF8);

        // 预放旧单体 SKILL.md、references/ 与 skills/agent-board/ 以及过期引用文件，验证同步会全部清理
        string legacyRootSkill = Path.Combine(userHome, "SKILL.md");
        string legacyRootRef = Path.Combine(userHome, "references", "obsolete.md");
        string legacySkillsSub = Path.Combine(userHome, "skills", "agent-board", "SKILL.md");
        string staleOrchFile = Path.Combine(userHome, "skills", "agent-board-orchestrator", "stale.md");
        Directory.CreateDirectory(Path.GetDirectoryName(legacyRootRef)!);
        Directory.CreateDirectory(Path.GetDirectoryName(legacySkillsSub)!);
        Directory.CreateDirectory(Path.GetDirectoryName(staleOrchFile)!);
        File.WriteAllText(legacyRootSkill, "legacy", Encoding.UTF8);
        File.WriteAllText(legacyRootRef, "stale", Encoding.UTF8);
        File.WriteAllText(legacySkillsSub, "legacy", Encoding.UTF8);
        File.WriteAllText(staleOrchFile, "stale", Encoding.UTF8);

        List<string> logs = [];
        UpdateApplier.SyncUserHomeSkillFiles(userHome, currentLink, logs.Add);

        string userSkillsDir = Path.Combine(userHome, "skills");
        Assert.True(IsDirectoryLinkOrReparsePoint(userSkillsDir), "userHome/skills 应为 Directory Junction 或 SymbolicLink");
        Assert.True(File.Exists(Path.Combine(userHome, "AGENTS.md")));
        Assert.Contains("# Hard Boundaries", File.ReadAllText(Path.Combine(userHome, "AGENTS.md"), Encoding.UTF8));
        Assert.True(File.Exists(Path.Combine(userHome, "skills", "agent-board-orchestrator", "SKILL.md")));
        Assert.Contains("# Orchestrator Skill", File.ReadAllText(Path.Combine(userHome, "skills", "agent-board-orchestrator", "SKILL.md"), Encoding.UTF8));
        Assert.True(File.Exists(Path.Combine(userHome, "skills", "agent-board-orchestrator", "references", "orchestration-guide.md")));
        Assert.True(File.Exists(Path.Combine(userHome, "skills", "agent-board-orchestrator", "references", "walkthrough-guide.md")));
        Assert.True(File.Exists(Path.Combine(userHome, "skills", "agent-board-orchestrator", "references", "workflow-playbook.md")));
        Assert.True(File.Exists(Path.Combine(userHome, "skills", "agent-board-ops", "SKILL.md")));
        Assert.Contains("# Ops Skill", File.ReadAllText(Path.Combine(userHome, "skills", "agent-board-ops", "SKILL.md"), Encoding.UTF8));

        Assert.False(File.Exists(legacyRootSkill));
        Assert.False(Directory.Exists(Path.Combine(userHome, "references")));
        Assert.False(Directory.Exists(Path.Combine(userHome, "skills", "agent-board")));
        Assert.False(File.Exists(staleOrchFile));

        // 重复同步与安全移除联接绝不能误删源目录文件
        UpdateApplier.SyncUserHomeSkillFiles(userHome, currentLink, logs.Add);
        UpdateApplier.RemoveDirectoryOrLinkSafely(userSkillsDir);
        Assert.False(Directory.Exists(userSkillsDir));
        Assert.True(File.Exists(Path.Combine(pluginOrchDir, "SKILL.md")));
        Assert.True(File.Exists(Path.Combine(pluginOpsDir, "SKILL.md")));
    }

    // 行为: UpdateApplier同步Antigravity插件只读静态子目录为目录联接并在卸载清理时不误删源目录文件
    [Fact]
    public void UpdateApplier_SyncAntigravityPluginStaticFiles_CreatesJunctions_AndSafeCleanupPreservesSource()
    {
        string pluginSource = Path.Combine(_tempDir, "repo-plugin");
        string agPluginDir = Path.Combine(_tempDir, "ag-plugin");
        string srcOrchDir = Path.Combine(pluginSource, "skills", "agent-board-orchestrator");
        string srcOpsDir = Path.Combine(pluginSource, "skills", "agent-board-ops");
        string srcRulesDir = Path.Combine(pluginSource, "rules");
        string srcAssetsDir = Path.Combine(pluginSource, "assets");
        Directory.CreateDirectory(srcOrchDir);
        Directory.CreateDirectory(srcOpsDir);
        Directory.CreateDirectory(srcRulesDir);
        Directory.CreateDirectory(srcAssetsDir);

        File.WriteAllText(Path.Combine(pluginSource, "plugin.json"), """{"name":"agent-board"}""", Encoding.UTF8);
        File.WriteAllText(Path.Combine(pluginSource, "hooks.json"), """{"agentboard-env-sync":{}}""", Encoding.UTF8);
        File.WriteAllText(Path.Combine(pluginSource, "mcp_config.template.json"), """{"skip":true}""", Encoding.UTF8);
        File.WriteAllText(Path.Combine(srcOrchDir, "SKILL.md"), "# Orchestrator\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(srcOpsDir, "SKILL.md"), "# Ops\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(srcRulesDir, "AGENTS.md"), "# Rules\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(srcAssetsDir, "logo.svg"), "<svg/>", Encoding.UTF8);

        // 预置旧普通目录（含残留文件）以及动态生成的 mcp_config.json
        string oldSkillsCopy = Path.Combine(agPluginDir, "skills", "agent-board");
        Directory.CreateDirectory(oldSkillsCopy);
        File.WriteAllText(Path.Combine(oldSkillsCopy, "SKILL.md"), "legacy", Encoding.UTF8);
        File.WriteAllText(Path.Combine(agPluginDir, "mcp_config.json"), """{"mcpServers":{"agent-board":{}}}""", Encoding.UTF8);

        List<string> logs = [];
        UpdateApplier.SyncAntigravityPluginStaticFiles(pluginSource, agPluginDir, logs.Add);

        Assert.True(IsDirectoryLinkOrReparsePoint(Path.Combine(agPluginDir, "skills")));
        Assert.True(IsDirectoryLinkOrReparsePoint(Path.Combine(agPluginDir, "rules")));
        Assert.True(IsDirectoryLinkOrReparsePoint(Path.Combine(agPluginDir, "assets")));
        Assert.True(File.Exists(Path.Combine(agPluginDir, "plugin.json")));
        Assert.True(File.Exists(Path.Combine(agPluginDir, "hooks.json")));
        Assert.True(File.Exists(Path.Combine(agPluginDir, "mcp_config.json")));
        Assert.False(File.Exists(Path.Combine(agPluginDir, "mcp_config.template.json")));
        Assert.False(Directory.Exists(Path.Combine(agPluginDir, "skills", "agent-board")));
        Assert.True(File.Exists(Path.Combine(agPluginDir, "skills", "agent-board-orchestrator", "SKILL.md")));
        Assert.True(File.Exists(Path.Combine(agPluginDir, "skills", "agent-board-ops", "SKILL.md")));

        // 整目录安全清理绝不能递归穿透联接误删 pluginSource
        UpdateApplier.RemoveDirectoryOrLinkSafely(agPluginDir);
        Assert.False(Directory.Exists(agPluginDir));
        Assert.True(File.Exists(Path.Combine(srcOrchDir, "SKILL.md")));
        Assert.True(File.Exists(Path.Combine(srcOpsDir, "SKILL.md")));
        Assert.True(File.Exists(Path.Combine(srcRulesDir, "AGENTS.md")));
        Assert.True(File.Exists(Path.Combine(srcAssetsDir, "logo.svg")));
    }

    // 行为: Install.ps1/InstallRelease.ps1的Set-DirectoryJunction/Remove-JunctionSafely/Remove-PathSafely在pwsh下安全替换且不误删源目录
    [Fact]
    public async Task InstallScripts_JunctionHelpers_SafelyCreateReplaceAndDeleteWithoutTouchingSource()
    {
        if (!TryResolvePwshExecutable(out string pwshExe))
        {
            return;
        }

        string repoRoot = LocateRepoRoot();
        string installScript = Path.Combine(repoRoot, "Install.ps1");
        string sourcePlugin = Path.Combine(_tempDir, "src-plugin");
        string srcOrch = Path.Combine(sourcePlugin, "skills", "agent-board-orchestrator");
        string srcOps = Path.Combine(sourcePlugin, "skills", "agent-board-ops");
        string srcRules = Path.Combine(sourcePlugin, "rules");
        Directory.CreateDirectory(srcOrch);
        Directory.CreateDirectory(srcOps);
        Directory.CreateDirectory(srcRules);
        File.WriteAllText(Path.Combine(srcOrch, "SKILL.md"), "orch", Encoding.UTF8);
        File.WriteAllText(Path.Combine(srcOps, "SKILL.md"), "ops", Encoding.UTF8);
        File.WriteAllText(Path.Combine(srcRules, "AGENTS.md"), "rules", Encoding.UTF8);

        string targetUserHome = Path.Combine(_tempDir, "pwsh-home");
        string oldSkills = Path.Combine(targetUserHome, "skills", "agent-board");
        Directory.CreateDirectory(oldSkills);
        File.WriteAllText(Path.Combine(oldSkills, "SKILL.md"), "legacy", Encoding.UTF8);

        string agDir = Path.Combine(_tempDir, "pwsh-ag-plugin");
        Directory.CreateDirectory(agDir);

        // 仅提取函数定义段并在隔离临时目录执行（避免触发 Install.ps1 主安装流程）
        string scriptText = File.ReadAllText(installScript, Encoding.UTF8);
        int fnStart = scriptText.IndexOf("function Remove-JunctionSafely", StringComparison.Ordinal);
        int fnEnd = scriptText.IndexOf("function Test-LegacyCliMcpRegistered", StringComparison.Ordinal);
        Assert.True(fnStart >= 0 && fnEnd > fnStart);
        string helperDefs = scriptText[fnStart..fnEnd];

        string testScriptPath = Path.Combine(_tempDir, "test-junctions.ps1");
        string psBody = $$"""
            $ErrorActionPreference = 'Stop'
            {{helperDefs}}

            Sync-UserHomeSkillsAndRules -PluginRootDir '{{sourcePlugin.Replace("'", "''")}}' -TargetUserHome '{{targetUserHome.Replace("'", "''")}}'
            $userSkills = Join-Path '{{targetUserHome.Replace("'", "''")}}' 'skills'
            $item = Get-Item -LiteralPath $userSkills -Force
            if (-not ($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint)) {
                throw "Expected ReparsePoint on $userSkills"
            }

            # 重复替换已存在联接 + 普通目录保护校验
            Sync-UserHomeSkillsAndRules -PluginRootDir '{{sourcePlugin.Replace("'", "''")}}' -TargetUserHome '{{targetUserHome.Replace("'", "''")}}'
            $agSkills = Join-Path '{{agDir.Replace("'", "''")}}' 'skills'
            Set-DirectoryJunction -LinkPath $agSkills -TargetPath (Join-Path '{{sourcePlugin.Replace("'", "''")}}' 'skills') -ReplaceExistingDirectory

            $normalDir = Join-Path '{{_tempDir.Replace("'", "''")}}' 'normal-dir'
            New-Item -ItemType Directory -Force -Path $normalDir | Out-Null
            $threw = $false
            try { Remove-JunctionSafely -JunctionPath $normalDir } catch { $threw = $true }
            if (-not $threw) { throw "Remove-JunctionSafely should reject non-reparse directory" }

            Remove-PathSafely -TargetPath $userSkills
            Remove-PathSafely -TargetPath '{{agDir.Replace("'", "''")}}'
            """;
        File.WriteAllText(testScriptPath, psBody, new UTF8Encoding(false));

        ProcessStartInfo psi = new()
        {
            FileName = pwshExe,
            WorkingDirectory = _tempDir,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true,
            StandardOutputEncoding = Encoding.UTF8,
            StandardErrorEncoding = Encoding.UTF8
        };
        psi.ArgumentList.Add("-NoProfile");
        psi.ArgumentList.Add("-NonInteractive");
        psi.ArgumentList.Add("-ExecutionPolicy");
        psi.ArgumentList.Add("Bypass");
        psi.ArgumentList.Add("-File");
        psi.ArgumentList.Add(testScriptPath);

        using Process proc = Process.Start(psi) ?? throw new InvalidOperationException("Failed to start pwsh");
        string stdout = await proc.StandardOutput.ReadToEndAsync();
        string stderr = await proc.StandardError.ReadToEndAsync();
        await proc.WaitForExitAsync().WaitAsync(TimeSpan.FromSeconds(25));
        Assert.True(proc.ExitCode == 0, $"pwsh 校验失败 (exit={proc.ExitCode}): {stderr}\n{stdout}");

        Assert.False(Directory.Exists(Path.Combine(targetUserHome, "skills")));
        Assert.False(Directory.Exists(agDir));
        Assert.True(File.Exists(Path.Combine(srcOrch, "SKILL.md")));
        Assert.True(File.Exists(Path.Combine(srcOps, "SKILL.md")));
        Assert.True(File.Exists(Path.Combine(srcRules, "AGENTS.md")));
    }

    // 行为: Install.ps1与InstallRelease.ps1的关键联接/清理函数签名与策略一致、HotUpdate.ps1透传完整且CI/发版三处门禁对齐
    [Fact]
    public void InstallAndCiScripts_KeepJunctionCleanupHotUpdateAndWorkflowGatesInParity()
    {
        string repoRoot = LocateRepoRoot();
        string installScript = File.ReadAllText(Path.Combine(repoRoot, "Install.ps1"), Encoding.UTF8);
        string installReleaseScript = File.ReadAllText(Path.Combine(repoRoot, "InstallRelease.ps1"), Encoding.UTF8);
        string hotUpdateScript = File.ReadAllText(Path.Combine(repoRoot, "HotUpdate.ps1"), Encoding.UTF8);
        string verifyCiScript = File.ReadAllText(Path.Combine(repoRoot, "VerifyCi.ps1"), Encoding.UTF8);
        string ciWorkflow = File.ReadAllText(Path.Combine(repoRoot, ".github", "workflows", "ci.yml"), Encoding.UTF8);
        string releaseWorkflow = File.ReadAllText(Path.Combine(repoRoot, ".github", "workflows", "release.yml"), Encoding.UTF8);

        // 1. Install.ps1 与 InstallRelease.ps1 的 Set-DirectoryJunction / Remove-PathSafely / Remove-JunctionSafely 签名与策略一致
        string installSetJunction = ExtractPowerShellFunctionBody(installScript, "Set-DirectoryJunction");
        string releaseSetJunction = ExtractPowerShellFunctionBody(installReleaseScript, "Set-DirectoryJunction");
        foreach (string requiredToken in new[]
        {
            "[string]$LinkPath",
            "[string]$TargetPath",
            "[switch]$ReplaceExistingDirectory",
            "[switch]$FallbackToCopyOnLock",
            "$existingItem.Target",
            "OrdinalIgnoreCase",
            "$tempDisplaced",
            "[System.IO.Directory]::Move($LinkPath, $tempDisplaced)",
            "if ($FallbackToCopyOnLock)",
            "Remove-PathSafely -TargetPath $tempDisplaced"
        })
        {
            Assert.Contains(requiredToken, installSetJunction, StringComparison.Ordinal);
            Assert.Contains(requiredToken, releaseSetJunction, StringComparison.Ordinal);
        }

        string installRemovePath = ExtractPowerShellFunctionBody(installScript, "Remove-PathSafely");
        string releaseRemovePath = ExtractPowerShellFunctionBody(installReleaseScript, "Remove-PathSafely");
        Assert.Equal(NormalizePsWhitespace(installRemovePath), NormalizePsWhitespace(releaseRemovePath));

        string installRemoveJunction = ExtractPowerShellFunctionBody(installScript, "Remove-JunctionSafely");
        string releaseRemoveJunction = ExtractPowerShellFunctionBody(installReleaseScript, "Remove-JunctionSafely");
        foreach (string requiredToken in new[]
        {
            "[string]$JunctionPath",
            "[System.IO.FileAttributes]::ReparsePoint",
            "[System.IO.Directory]::Delete($JunctionPath, $false)",
            "[System.IO.File]::Delete($JunctionPath)"
        })
        {
            Assert.Contains(requiredToken, installRemoveJunction, StringComparison.Ordinal);
            Assert.Contains(requiredToken, releaseRemoveJunction, StringComparison.Ordinal);
        }

        // Antigravity 插件目录替换两处均开启 -FallbackToCopyOnLock
        Assert.Contains(
            "Set-DirectoryJunction -LinkPath $destItemPath -TargetPath $item.FullName -ReplaceExistingDirectory -FallbackToCopyOnLock",
            installScript,
            StringComparison.Ordinal);
        Assert.Contains(
            "Set-DirectoryJunction -LinkPath $destItemPath -TargetPath $item.FullName -ReplaceExistingDirectory -FallbackToCopyOnLock",
            installReleaseScript,
            StringComparison.Ordinal);

        // 1b. Install.ps1 与 InstallRelease.ps1 的 7 个核心共享函数保持严格一致性（不拆公共 .ps1/.psm1，改由自动化测试防漂移）
        string[] exactParityFunctions =
        [
            "Sync-UserHomeSkillsAndRules",
            "Ensure-UserPathContainsDirectory",
            "Remove-DirectoryFromUserPath",
            "Test-LegacyCliMcpRegistered",
            "Write-Utf8NoBomFile",
            "Read-OrInitUserConfig"
        ];
        foreach (string funcName in exactParityFunctions)
        {
            string installFn = NormalizePsCodeForParity(ExtractPowerShellFunctionBody(installScript, funcName));
            string releaseFn = NormalizePsCodeForParity(ExtractPowerShellFunctionBody(installReleaseScript, funcName));
            Assert.True(
                string.Equals(installFn, releaseFn, StringComparison.Ordinal),
                $"Install.ps1 与 InstallRelease.ps1 的共享函数 {funcName} 发生漂移。\n--- Install.ps1 ---\n{installFn}\n--- InstallRelease.ps1 ---\n{releaseFn}");
        }

        string installResolveHarnesses = NormalizePsCodeForParity(ExtractPowerShellFunctionBody(installScript, "Resolve-TargetHarnesses"));
        string releaseResolveHarnesses = NormalizePsCodeForParity(ExtractPowerShellFunctionBody(installReleaseScript, "Resolve-TargetHarnesses"));
        foreach (string requiredToken in new[]
        {
            "param([string]$HarnessSpec, [string]$AgPluginDir, [string]$DshDir)",
            "@('antigravity', 'dsh', 'paseo', 'claude-code', 'codex')",
            "Resolve-PaseoCommandPath",
            "Get-Command 'claude'",
            "Get-Command 'codex'"
        })
        {
            Assert.Contains(requiredToken, installResolveHarnesses, StringComparison.Ordinal);
            Assert.Contains(requiredToken, releaseResolveHarnesses, StringComparison.Ordinal);
        }

        string canonicalInstallResolve = Regex.Replace(
            installResolveHarnesses,
            @"\$items = (@\([^\n]+\))\nreturn \$items",
            "return $1",
            RegexOptions.CultureInvariant);
        Assert.Equal(canonicalInstallResolve, releaseResolveHarnesses);

        // 2. HotUpdate.ps1 完整声明并透传关键参数至 Install.ps1
        foreach (string paramName in new[] { "DshProfileDir", "DefaultAdapter", "Uninstall" })
        {
            Assert.Contains($"${paramName}", hotUpdateScript, StringComparison.Ordinal);
            Assert.Contains($"$forward.{paramName}", hotUpdateScript, StringComparison.Ordinal);
        }

        // 3. ci.yml / VerifyCi.ps1 / release.yml 三处门禁统一覆盖 dsh 单测、paseo tsc 与 paseo 单测
        foreach ((string name, string content) in new[]
        {
            (".github/workflows/ci.yml", ciWorkflow),
            ("VerifyCi.ps1", verifyCiScript),
            (".github/workflows/release.yml", releaseWorkflow)
        })
        {
            Assert.True(content.Contains("dsh-agent-board", StringComparison.Ordinal), $"{name} 缺少 dsh-agent-board 检查");
            Assert.True(content.Contains("node --test", StringComparison.Ordinal), $"{name} 缺少 node --test");
            Assert.True(content.Contains("paseo-agent-board", StringComparison.Ordinal), $"{name} 缺少 paseo-agent-board 检查");
            Assert.True(content.Contains("npx tsc --noEmit", StringComparison.Ordinal), $"{name} 缺少 paseo-agent-board npx tsc --noEmit");
            Assert.True(content.Contains("node --test tests/*.test.mjs", StringComparison.Ordinal), $"{name} 缺少 paseo-agent-board node --test tests/*.test.mjs");
        }
    }

    private static string ExtractPowerShellFunctionBody(string scriptContent, string functionName)
    {
        string header = $"function {functionName}";
        int start = scriptContent.IndexOf(header, StringComparison.Ordinal);
        Assert.True(start >= 0, $"未找到 PowerShell 函数：{functionName}");

        int openBrace = scriptContent.IndexOf('{', start);
        Assert.True(openBrace > start, $"未找到函数体起始花括号：{functionName}");

        int depth = 0;
        for (int i = openBrace; i < scriptContent.Length; i++)
        {
            char ch = scriptContent[i];
            if (ch == '{')
            {
                depth++;
            }
            else if (ch == '}')
            {
                depth--;
                if (depth == 0)
                {
                    return scriptContent[start..(i + 1)];
                }
            }
        }

        throw new InvalidOperationException($"未能闭合解析 PowerShell 函数：{functionName}");
    }

    private static string NormalizePsWhitespace(string text) =>
        Regex.Replace(text.Replace("\r\n", "\n", StringComparison.Ordinal), @"[ \t]+", " ").Trim();

    private static string NormalizePsCodeForParity(string text)
    {
        IEnumerable<string> codeLines = text
            .Replace("\r\n", "\n", StringComparison.Ordinal)
            .Split('\n')
            .Select(line => Regex.Replace(line, @"[ \t]+", " ").Trim())
            .Where(line => !string.IsNullOrEmpty(line) && !line.StartsWith('#'));
        return string.Join('\n', codeLines);
    }

    private static bool IsDirectoryLinkOrReparsePoint(string path)
    {
        DirectoryInfo info = new(path);
        return info.Exists && (info.LinkTarget is not null || info.Attributes.HasFlag(FileAttributes.ReparsePoint));
    }

    private static bool TryResolvePwshExecutable(out string pwshPath)
    {
        string? pathEnv = Environment.GetEnvironmentVariable("PATH");
        if (!string.IsNullOrWhiteSpace(pathEnv))
        {
            string[] exts = OperatingSystem.IsWindows() ? [".exe", ".cmd", ""] : [""];
            foreach (string dir in pathEnv.Split(Path.PathSeparator, StringSplitOptions.RemoveEmptyEntries))
            {
                foreach (string ext in exts)
                {
                    string candidate = Path.Combine(dir.Trim(), "pwsh" + ext);
                    if (File.Exists(candidate))
                    {
                        pwshPath = candidate;
                        return true;
                    }
                }
            }
        }

        pwshPath = string.Empty;
        return false;
    }

    private static int GetWorstCaseCrlfByteCount(string text)
    {
        string normalizedCrlf = text.Replace("\r\n", "\n", StringComparison.Ordinal).Replace("\n", "\r\n", StringComparison.Ordinal);
        return Encoding.UTF8.GetByteCount(normalizedCrlf);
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
