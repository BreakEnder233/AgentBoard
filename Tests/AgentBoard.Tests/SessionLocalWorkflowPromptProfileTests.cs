using System.Net;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;
using Xunit;

namespace AgentBoard.Tests;

public sealed class SessionLocalWorkflowPromptProfileTests : IDisposable
{
    private readonly string _tempRoot;

    public SessionLocalWorkflowPromptProfileTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-sl-profile-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理异常。
        }
    }

    // 行为: SessionLocalWorkflowService.ResolvePromptProfile 经由 AdapterPromptProfileResolver 解析注册表内动态/RemoteBridge 与内置适配器，并在无注册表时安全兜底
    [Fact]
    public void ResolvePromptProfile_UsesAdapterPromptProfileResolver_AndSupportsDynamicRemoteBridgeFallback()
    {
        RemoteBridgeHarnessAdapter dynamicBridge = new(
            new RemoteBridgeRegistration
            {
                AdapterName = "custom-dsh-bridge",
                DisplayName = "Custom DSH Bridge",
                BaseUrl = "http://127.0.0.1:49123"
            },
            new NoOpHttpClientFactory(),
            initiallyAvailable: true);

        HarnessAdapterRegistry registry = new([
            new ProfileStubAdapter(AdapterConsts.ADAPTER_PASEO, HarnessPromptProfile.Paseo),
            new ProfileStubAdapter(AdapterConsts.ADAPTER_CLAUDE_CODE, HarnessPromptProfile.ClaudeCode)
        ]);
        registry.RegisterOrUpdateDynamic(dynamicBridge);

        SessionLocalWorkflowService withRegistry = new(
            Path.Combine(_tempRoot, "with-registry"),
            adapterRegistry: registry);

        // 1) 注册表命中动态 RemoteBridge 与内置适配器
        Assert.Same(HarnessPromptProfile.RemoteBridge, withRegistry.ResolvePromptProfile("custom-dsh-bridge"));
        Assert.Same(HarnessPromptProfile.Paseo, withRegistry.ResolvePromptProfile(AdapterConsts.ADAPTER_PASEO));
        Assert.Same(HarnessPromptProfile.ClaudeCode, withRegistry.ResolvePromptProfile(AdapterConsts.ADAPTER_CLAUDE_CODE));
        // 注册表未注册的已知内置/远程名称仍可安全兜底，未知名称回退 Generic
        Assert.Same(HarnessPromptProfile.Antigravity, withRegistry.ResolvePromptProfile(AdapterConsts.ADAPTER_ANTIGRAVITY));
        Assert.Same(HarnessPromptProfile.Codex, withRegistry.ResolvePromptProfile(AdapterConsts.ADAPTER_CODEX));
        Assert.Same(HarnessPromptProfile.RemoteBridge, withRegistry.ResolvePromptProfile("deepseek-harness"));
        Assert.Same(HarnessPromptProfile.Generic, withRegistry.ResolvePromptProfile("unregistered-custom-xyz"));

        // 2) 端到端 StartRun 渲染动态 RemoteBridge 的提示词指引
        Assert.True(withRegistry.CreateLibraryStore().Save("bridge-flow", """
            schemaVersion: 1
            id: bridge-flow
            kind: workflow
            entry: inspect
            steps:
              - { id: inspect, kind: agent, prompt: "SUB={{harness.subagentGuidance}} || AUDIT={{harness.auditSubagentGuidance}}", next: done }
              - { id: done, kind: deliver, mode: complete }
            """, WorkflowSaveScope.Global).Succeeded);

        SessionLocalWorkflowOperationResult started = withRegistry.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:bridge-flow",
            AdapterName = "custom-dsh-bridge"
        });
        Assert.True(started.Succeeded);
        Assert.Contains(HarnessPromptProfile.RemoteBridge.SubagentGuidance, started.CurrentPrompt!.RenderedPrompt, StringComparison.Ordinal);
        Assert.Contains(HarnessPromptProfile.RemoteBridge.AuditSubagentGuidance, started.CurrentPrompt.RenderedPrompt, StringComparison.Ordinal);

        // 3) 无注册表构造时仍完整覆盖四大内置适配器与 RemoteBridge 别名兜底
        SessionLocalWorkflowService withoutRegistry = new(Path.Combine(_tempRoot, "without-registry"));
        Assert.Same(HarnessPromptProfile.Antigravity, withoutRegistry.ResolvePromptProfile(AdapterConsts.ADAPTER_ANTIGRAVITY));
        Assert.Same(HarnessPromptProfile.Paseo, withoutRegistry.ResolvePromptProfile(AdapterConsts.ADAPTER_PASEO));
        Assert.Same(HarnessPromptProfile.ClaudeCode, withoutRegistry.ResolvePromptProfile(AdapterConsts.ADAPTER_CLAUDE_CODE));
        Assert.Same(HarnessPromptProfile.Codex, withoutRegistry.ResolvePromptProfile(AdapterConsts.ADAPTER_CODEX));
        Assert.Same(HarnessPromptProfile.RemoteBridge, withoutRegistry.ResolvePromptProfile("deepseek-harness"));
        Assert.Same(HarnessPromptProfile.RemoteBridge, withoutRegistry.ResolvePromptProfile("remote-bridge"));
        Assert.Same(HarnessPromptProfile.Generic, withoutRegistry.ResolvePromptProfile(null));
        Assert.Same(HarnessPromptProfile.Generic, withoutRegistry.ResolvePromptProfile("   "));
    }

    private sealed class ProfileStubAdapter(string name, HarnessPromptProfile profile) : IHarnessAdapter
    {
        public string Name => name;
        public HarnessCapabilities Capabilities => new() { PromptProfile = profile };
        public bool IsAvailable => true;
        public string StatusSummary => "OK";
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            throw new NotSupportedException();
        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken) =>
            throw new NotSupportedException();
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            throw new NotSupportedException();
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class NoOpHttpClientFactory : IHttpClientFactory
    {
        public HttpClient CreateClient(string name) => new(new NoOpHandler());

        private sealed class NoOpHandler : HttpMessageHandler
        {
            protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken) =>
                Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK));
        }
    }
}
