using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Server.Services;

namespace AgentBoard.Tests;

public sealed class HarnessCapabilitiesAndPromptTests
{
    // 行为: AgentBoard/不同PromptProfile生成的初始与重试提示词解耦并支持按需JIT下发等待指令
    [Fact]
    public void TaskPromptBuilder_RespectsPromptProfile_ForAntigravityPaseoAndGeneric()
    {
        TaskDetailSnapshot detail = BuildSampleDetail();
        BoardProjectConfig config = new()
        {
            RepositoryId = "sample-repo-12345678",
            RepositoryName = "SampleRepo",
            RepositoryRoot = "D:/Workspace/SampleRepo",
            BaseBranch = "develop",
            RemoteName = "upstream"
        };

        // 默认不传 PromptProfile 时应回退到通用 Profile（SupportsPerSessionContextBinding=false），头部紧凑保留 --repo 且不输出多行加粗警告。
        string defaultPrompt = TaskPromptBuilder.BuildInitialPrompt(detail, config, "D:/wt/1", "task/1");
        Assert.DoesNotContain("invoke_subagent", defaultPrompt);
        Assert.DoesNotContain("read_file", defaultPrompt);
        Assert.DoesNotContain("多仓库精准定位", defaultPrompt);
        Assert.DoesNotContain("WaitMsBeforeAsync", defaultPrompt);
        Assert.Contains("--repo sample-repo-12345678", defaultPrompt);
        Assert.Contains("--task 42", defaultPrompt);
        Assert.DoesNotContain("board_", defaultPrompt);
        Assert.Contains("文件读取工具", defaultPrompt);

        // Antigravity：文件读取工具提示为 read_file，SupportsPerSessionContextBinding=true 省略 --repo/--task，首轮不再重复 WaitMsBeforeAsync/NotificationTimeoutSeconds 说教。
        string antigravityPrompt = TaskPromptBuilder.BuildInitialPrompt(detail, config, "D:/wt/1", "task/1", promptProfile: HarnessPromptProfile.Antigravity);
        Assert.Contains("read_file", antigravityPrompt);
        Assert.True(HarnessPromptProfile.Antigravity.SupportsPerSessionContextBinding);
        Assert.DoesNotContain("--repo sample-repo-12345678", antigravityPrompt);
        Assert.DoesNotContain("--task 42", antigravityPrompt);
        Assert.DoesNotContain("WaitMsBeforeAsync=500", antigravityPrompt);
        Assert.DoesNotContain("NotificationTimeoutSeconds", antigravityPrompt);
        Assert.DoesNotContain("多仓库精准定位", antigravityPrompt);

        // Paseo：SupportsPerSessionContextBinding=true 完全省略 --repo/--task，且不泄漏 Antigravity 工具名。
        string paseoPrompt = TaskPromptBuilder.BuildInitialPrompt(detail, config, "D:/wt/1", "task/1", promptProfile: HarnessPromptProfile.Paseo);
        Assert.DoesNotContain("invoke_subagent", paseoPrompt);
        Assert.DoesNotContain("read_file", paseoPrompt);
        Assert.DoesNotContain("NotificationTimeoutSeconds", paseoPrompt);
        Assert.DoesNotContain("--repo", paseoPrompt);
        Assert.True(HarnessPromptProfile.Paseo.SupportsSubagentDelegation);

        // Generic：不泄漏特定宿主工具与等待参数。
        string genericPrompt = TaskPromptBuilder.BuildInitialPrompt(detail, config, "D:/wt/1", "task/1", promptProfile: HarnessPromptProfile.Generic);
        Assert.DoesNotContain("WaitMsBeforeAsync", genericPrompt);
        Assert.DoesNotContain("IsDaemon", genericPrompt);
        Assert.DoesNotContain("NotificationTimeoutSeconds", genericPrompt);
        Assert.DoesNotContain("invoke_subagent", genericPrompt);
        Assert.DoesNotContain("read_file", genericPrompt);
        Assert.DoesNotContain("flash_lite", genericPrompt);
        Assert.Contains("文件读取工具", genericPrompt);

        // 等待参数与闲置提醒通过 AdapterPromptProfileResolver.BuildWaitCommandInstruction 在工具返回时按 Harness JIT 下发。
        string agWaitJit = AdapterPromptProfileResolver.BuildWaitCommandInstruction(HarnessPromptProfile.Antigravity, "waitTestCommand", "等待结束。");
        Assert.Contains("WaitMsBeforeAsync=500", agWaitJit);
        Assert.Contains("NotificationTimeoutSeconds", agWaitJit);
        Assert.Contains("30 分钟", agWaitJit);

        string paseoWaitJit = AdapterPromptProfileResolver.BuildWaitCommandInstruction(HarnessPromptProfile.Paseo, "waitTestCommand", "等待结束。");
        Assert.Contains("WaitMsBeforeAsync=500, IsDaemon=false", paseoWaitJit);
        Assert.DoesNotContain("NotificationTimeoutSeconds", paseoWaitJit);

        string genericWaitJit = AdapterPromptProfileResolver.BuildWaitCommandInstruction(HarnessPromptProfile.Generic, "waitTestCommand", "等待结束。");
        Assert.DoesNotContain("WaitMsBeforeAsync", genericWaitJit);
        Assert.DoesNotContain("NotificationTimeoutSeconds", genericWaitJit);

        string genericRetry = TaskPromptBuilder.BuildMergeRetryPrompt(
            detail.Task,
            "构建失败",
            "error CS0001",
            Enum_MergeFailureKind.None,
            HarnessPromptProfile.Generic,
            config);
        Assert.DoesNotContain("WaitMsBeforeAsync", genericRetry);
        Assert.DoesNotContain("NotificationTimeoutSeconds", genericRetry);
        Assert.DoesNotContain("git fetch", genericRetry);
        Assert.DoesNotContain("git status", genericRetry);
        Assert.DoesNotContain("board_", genericRetry);
        Assert.Contains("基线：`develop`", genericRetry);
        Assert.Contains("--repo sample-repo-12345678", genericRetry);
        Assert.Contains("--task 42", genericRetry);
        Assert.Contains("agentboard test run", genericRetry);
        Assert.Contains("agentboard submit", genericRetry);

        string paseoRetry = TaskPromptBuilder.BuildMergeRetryPrompt(
            detail.Task,
            "变基冲突",
            "CONFLICT (content): Merge conflict in Src/App.cs",
            Enum_MergeFailureKind.RebaseConflict,
            HarnessPromptProfile.Paseo,
            config);
        Assert.DoesNotContain("--repo", paseoRetry);
        Assert.DoesNotContain("--task", paseoRetry);
        Assert.DoesNotContain("WaitMsBeforeAsync", paseoRetry);
        Assert.DoesNotContain("git fetch", paseoRetry);
        Assert.DoesNotContain("git rebase", paseoRetry);
        Assert.Contains("## 冲突文件与冲突块预诊断", paseoRetry);
        Assert.Contains("`Src/App.cs`", paseoRetry);
        Assert.Contains("agentboard test run --wait", paseoRetry);
    }

    // 行为: AgentBoard/内置适配器能力声明与扩展接口隔离
    [Fact]
    public void BuiltInAdapters_DeclareAccurateCapabilities_AndSegregatedInterfaces()
    {
        string tempPath = Path.Combine(Path.GetTempPath(), $"ag-cap-{Guid.NewGuid():N}.json");
        try
        {
            AntigravityConnectionStore store = new(tempPath);
            using HttpClient httpClient = new();
            IHarnessAdapter agAdapter = new AntigravityHarnessAdapter(store, httpClient);

            Assert.Equal(AdapterConsts.DISPLAY_NAME_ANTIGRAVITY, agAdapter.Capabilities.DisplayName);
            Assert.Equal(Enum_HarnessTransportKind.NativeRpc, agAdapter.Capabilities.TransportKind);
            Assert.True(agAdapter.Capabilities.SupportsLiveProbe);
            Assert.True(agAdapter.Capabilities.SupportsConnectionConfig);
            Assert.True(agAdapter.Capabilities.SupportsDynamicModelSync);
            Assert.IsAssignableFrom<IProbeableHarnessAdapter>(agAdapter);
            Assert.IsAssignableFrom<IConfigurableHarnessAdapter>(agAdapter);
            Assert.IsAssignableFrom<IModelRefreshableHarnessAdapter>(agAdapter);

            IHarnessAdapter paseoAdapter = new PaseoHarnessAdapter(new DummyPaseoCliRunner(), "D:/Workspace/SampleRepo");
            Assert.Equal(AdapterConsts.DISPLAY_NAME_PASEO, paseoAdapter.Capabilities.DisplayName);
            Assert.Equal(Enum_HarnessTransportKind.LocalCli, paseoAdapter.Capabilities.TransportKind);
            Assert.True(paseoAdapter.Capabilities.SupportsLiveProbe);
            Assert.False(paseoAdapter.Capabilities.SupportsConnectionConfig);
            Assert.True(paseoAdapter.Capabilities.SupportsDynamicModelSync);
            Assert.IsAssignableFrom<IProbeableHarnessAdapter>(paseoAdapter);
            Assert.IsAssignableFrom<IModelRefreshableHarnessAdapter>(paseoAdapter);
            Assert.False(paseoAdapter is IConfigurableHarnessAdapter);
        }
        finally
        {
            if (File.Exists(tempPath))
            {
                File.Delete(tempPath);
            }
        }
    }

    // 行为: AgentBoard/父单独立审计轮次提示词按不同Harness生成独立子代理指引并受仓库开关与子单有效性控制
    [Fact]
    public void TaskPromptBuilder_ParentAuditRound_EmitsHarnessSpecificGuidanceAndRespectsConfigAndSubtaskFilter()
    {
        TaskItem parent = new()
        {
            Id = 100,
            Title = "统筹总单",
            Description = "重构并验收核心能力",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AutoMerge = false
        };
        TaskItem doneSub = new()
        {
            Id = 101,
            ParentTaskId = 100,
            Title = "子单1",
            Status = Enum_TaskStatus.Done,
            MergedCommitHash = "abcdef1234567890",
            CompletionSummary = "已完成重构",
            ChangedFiles = ["Src/Core/Engine.cs", "Tests/EngineTests.cs"]
        };
        TaskItem cancelledSub = new()
        {
            Id = 102,
            ParentTaskId = 100,
            Title = "已作废子单",
            Status = Enum_TaskStatus.Cancelled
        };

        TaskDetailSnapshot parentDetail = new()
        {
            Task = parent,
            Subtasks = [doneSub, cancelledSub],
            Prerequisites = [],
            Dependents = [],
            Events = [],
            Attachments = [],
            Messages = []
        };

        BoardProjectConfig enabledConfig = new()
        {
            RepositoryId = "repo-audit-1",
            RepositoryName = "AuditRepo",
            RepositoryRoot = "D:/Workspace/AuditRepo",
            RequireParentAuditRound = true
        };

        // 1. 开启开关且存在有效子单时，各 Harness 生成托管 agentboard audit run + 各自降级独立子代理审计指引、技术债/程序边界审查要求、分轮收敛与子单改动文件预览
        string agPrompt = TaskPromptBuilder.BuildInitialPrompt(parentDetail, enabledConfig, null, null, promptProfile: HarnessPromptProfile.Antigravity);
        Assert.Contains("父单验收前独立审计轮次", agPrompt);
        Assert.Contains("agentboard audit run", agPrompt);
        Assert.Contains("MaxParentAuditRounds", agPrompt);
        Assert.Contains("agentboard test run", agPrompt);
        Assert.Contains("清理技术债", agPrompt);
        Assert.Contains("不干净的程序边界", agPrompt);
        Assert.Contains("agentboard audit record", agPrompt);
        Assert.Contains("invoke_subagent", agPrompt);
        Assert.Contains("Src/Core/Engine.cs", agPrompt);
        Assert.DoesNotContain("board_", agPrompt);

        foreach (HarnessPromptProfile nonAgProfile in new[]
        {
            HarnessPromptProfile.ClaudeCode,
            HarnessPromptProfile.Codex,
            HarnessPromptProfile.Paseo,
            HarnessPromptProfile.Generic
        })
        {
            string prompt = TaskPromptBuilder.BuildInitialPrompt(parentDetail, enabledConfig, null, null, promptProfile: nonAgProfile);
            Assert.Contains("父单验收前独立审计轮次", prompt);
            Assert.Contains("agentboard audit record", prompt);
            Assert.Contains("严禁复用历史轮次的子代理", prompt);
            Assert.DoesNotContain("invoke_subagent", prompt);
            Assert.DoesNotContain("board_", prompt);
        }

        string claudePrompt = TaskPromptBuilder.BuildInitialPrompt(parentDetail, enabledConfig, null, null, promptProfile: HarnessPromptProfile.ClaudeCode);
        Assert.Contains("Claude Code 内置子代理工具", claudePrompt);

        string codexPrompt = TaskPromptBuilder.BuildInitialPrompt(parentDetail, enabledConfig, null, null, promptProfile: HarnessPromptProfile.Codex);
        Assert.Contains("spawn_agent", codexPrompt);

        string paseoPrompt = TaskPromptBuilder.BuildInitialPrompt(parentDetail, enabledConfig, null, null, promptProfile: HarnessPromptProfile.Paseo);
        Assert.Contains("create_agent", paseoPrompt);

        // 2. 仓库关闭 RequireParentAuditRound 时，不输出父单独立审计轮次章节
        BoardProjectConfig disabledConfig = new()
        {
            RepositoryId = "repo-audit-1",
            RepositoryName = "AuditRepo",
            RepositoryRoot = "D:/Workspace/AuditRepo",
            RequireParentAuditRound = false
        };
        string disabledPrompt = TaskPromptBuilder.BuildInitialPrompt(parentDetail, disabledConfig, null, null, promptProfile: HarnessPromptProfile.Antigravity);
        Assert.DoesNotContain("父单验收前独立审计轮次", disabledPrompt);
        Assert.DoesNotContain("agentboard audit record", disabledPrompt);

        // 3. 普通叶子子单（无子单）与仅含 Cancelled 子单的父单，不输出父单独立审计章节
        TaskDetailSnapshot leafDetail = new()
        {
            Task = doneSub,
            Subtasks = [],
            Prerequisites = [],
            Dependents = [],
            Events = [],
            Attachments = [],
            Messages = []
        };
        string leafPrompt = TaskPromptBuilder.BuildInitialPrompt(leafDetail, enabledConfig, "D:/wt/101", "task/t-101", promptProfile: HarnessPromptProfile.Antigravity);
        Assert.DoesNotContain("父单验收前独立审计轮次", leafPrompt);
        Assert.DoesNotContain("agentboard audit record", leafPrompt);

        TaskDetailSnapshot cancelledOnlyDetail = new()
        {
            Task = parent,
            Subtasks = [cancelledSub],
            Prerequisites = [],
            Dependents = [],
            Events = [],
            Attachments = [],
            Messages = []
        };
        string cancelledOnlyPrompt = TaskPromptBuilder.BuildInitialPrompt(cancelledOnlyDetail, enabledConfig, null, null, promptProfile: HarnessPromptProfile.Antigravity);
        Assert.DoesNotContain("父单验收前独立审计轮次", cancelledOnlyPrompt);
    }

    private static TaskDetailSnapshot BuildSampleDetail()
    {
        TaskItem task = new()
        {
            Id = 42,
            Title = "示例开发工单",
            Description = "验证提示词按运行环境解耦",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AutoMerge = true,
            WorktreePath = "D:/wt/42",
            BranchName = "task/42"
        };

        return new TaskDetailSnapshot
        {
            Task = task,
            Prerequisites = [],
            Dependents = [],
            Events = [],
            Attachments =
            [
                new TaskAttachment
                {
                    Id = "att-1",
                    FileName = "spec.png",
                    MimeType = "image/png",
                    SizeBytes = 2048,
                    StoragePath = "D:/data/spec.png"
                }
            ],
            Messages =
            [
                new TaskMessage
                {
                    Id = 1,
                    TaskId = 42,
                    SenderRole = Enum_MessageSenderRole.User,
                    Kind = Enum_MessageKind.Instruction,
                    Content = "请查看参考图",
                    Attachments =
                    [
                        new TaskAttachment
                        {
                            Id = "att-2",
                            FileName = "msg.png",
                            MimeType = "image/png",
                            SizeBytes = 1024,
                            StoragePath = "D:/data/msg.png"
                        }
                    ]
                }
            ]
        };
    }

    private sealed class DummyPaseoCliRunner : IPaseoCliRunner
    {
        public bool IsCliInstalled => false;
        public string? ResolvedCliPath => null;
        public bool SupportsDirectMultiLineArgs => true;
        public Task<PaseoCliResult> RunAsync(IReadOnlyList<string> arguments, string? workingDirectory, CancellationToken cancellationToken)
        {
            return Task.FromResult(new PaseoCliResult(1, string.Empty, "not installed"));
        }
    }
}
