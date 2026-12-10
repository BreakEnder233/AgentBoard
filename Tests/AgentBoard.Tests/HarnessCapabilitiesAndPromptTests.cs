using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Tests;

public sealed class HarnessCapabilitiesAndPromptTests
{
    // 行为: AgentBoard/不同PromptProfile生成的初始与重试提示词解耦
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

        // 默认不传 PromptProfile 时应回退到通用 Profile（不再绑定 Antigravity），并注入多仓库 repoId。
        string defaultPrompt = TaskPromptBuilder.BuildInitialPrompt(detail, config, "D:/wt/1", "task/1");
        Assert.DoesNotContain("invoke_subagent", defaultPrompt);
        Assert.DoesNotContain("read_file", defaultPrompt);
        Assert.Contains("repoId=\"sample-repo-12345678\"", defaultPrompt);
        Assert.Contains("文件读取工具", defaultPrompt);

        string antigravityPrompt = TaskPromptBuilder.BuildInitialPrompt(detail, config, "D:/wt/1", "task/1", promptProfile: HarnessPromptProfile.Antigravity);
        Assert.Contains("read_file", antigravityPrompt);
        Assert.Contains("WaitMsBeforeAsync=500", antigravityPrompt);
        Assert.Contains("NotificationTimeoutSeconds", antigravityPrompt);
        Assert.Contains("invoke_subagent", antigravityPrompt);
        Assert.Contains("flash_lite", antigravityPrompt);

        string paseoPrompt = TaskPromptBuilder.BuildInitialPrompt(detail, config, "D:/wt/1", "task/1", promptProfile: HarnessPromptProfile.Paseo);
        Assert.DoesNotContain("invoke_subagent", paseoPrompt);
        Assert.DoesNotContain("read_file", paseoPrompt);
        Assert.DoesNotContain("NotificationTimeoutSeconds", paseoPrompt);
        Assert.Contains("若当前运行环境支持 `WaitMsBeforeAsync=500, IsDaemon=false`", paseoPrompt);

        string genericPrompt = TaskPromptBuilder.BuildInitialPrompt(detail, config, "D:/wt/1", "task/1", promptProfile: HarnessPromptProfile.Generic);
        Assert.DoesNotContain("WaitMsBeforeAsync", genericPrompt);
        Assert.DoesNotContain("IsDaemon", genericPrompt);
        Assert.DoesNotContain("NotificationTimeoutSeconds", genericPrompt);
        Assert.DoesNotContain("invoke_subagent", genericPrompt);
        Assert.DoesNotContain("read_file", genericPrompt);
        Assert.DoesNotContain("flash_lite", genericPrompt);
        Assert.Contains("文件读取工具", genericPrompt);

        string genericRetry = TaskPromptBuilder.BuildMergeRetryPrompt(
            detail.Task,
            "构建失败",
            "error CS0001",
            Enum_MergeFailureKind.None,
            HarnessPromptProfile.Generic,
            config);
        Assert.DoesNotContain("WaitMsBeforeAsync", genericRetry);
        Assert.DoesNotContain("NotificationTimeoutSeconds", genericRetry);
        Assert.Contains("git fetch upstream", genericRetry);
        Assert.Contains("git rebase upstream/develop", genericRetry);
        Assert.Contains("repoId=\"sample-repo-12345678\"", genericRetry);

        string paseoRetry = TaskPromptBuilder.BuildMergeRetryPrompt(
            detail.Task,
            "变基冲突",
            "CONFLICT",
            Enum_MergeFailureKind.RebaseConflict,
            HarnessPromptProfile.Paseo,
            config);
        Assert.Contains("若当前运行环境支持 `WaitMsBeforeAsync=500, IsDaemon=false`", paseoRetry);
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
