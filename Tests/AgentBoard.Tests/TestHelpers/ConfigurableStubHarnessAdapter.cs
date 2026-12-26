using System.Collections.Concurrent;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Tests.TestHelpers;

/// <summary>
/// 可配置运行环境适配器桩：同时实现 <see cref="IHarnessAdapter"/>、<see cref="IProbeableHarnessAdapter"/>、
/// <see cref="IConfigurableHarnessAdapter"/> 与 <see cref="IModelRefreshableHarnessAdapter"/>，
/// 支持自定义能力标志、模型列表、探活/连接/刷新回调及全链路调用录制，替代测试中重复手写 StubAdapter。
/// </summary>
internal sealed class ConfigurableStubHarnessAdapter :
    IHarnessAdapter,
    IProbeableHarnessAdapter,
    IConfigurableHarnessAdapter,
    IModelRefreshableHarnessAdapter
{
    private readonly Lock _modelsLock = new();
    private readonly List<AdapterModelOption> _models = [];
    private int _probeCount;
    private int _refreshCount;
    private int _sessionSeq;

    public ConfigurableStubHarnessAdapter(
        string name = AdapterConsts.ADAPTER_PASEO,
        bool isAvailable = true,
        string? statusSummary = null,
        HarnessCapabilities? capabilities = null,
        IEnumerable<AdapterModelOption>? initialModels = null)
    {
        Name = name;
        IsAvailable = isAvailable;
        StatusSummary = statusSummary ?? $"Stub {name} available";
        Capabilities = capabilities ?? new HarnessCapabilities
        {
            DisplayName = $"Stub ({name})",
            TransportKind = Enum_HarnessTransportKind.LocalCli,
            SupportsLiveProbe = true,
            SupportsConnectionConfig = true,
            SupportsDynamicModelSync = true,
            SupportsInterruptWithoutArchive = true,
            SupportsSessionResume = true,
            SupportsLiveSteering = true
        };

        if (initialModels is not null)
        {
            _models.AddRange(initialModels);
        }
        else
        {
            _models.Add(new AdapterModelOption
            {
                AdapterName = name,
                ModelId = $"{name}-default-model",
                DisplayName = $"{name} Default Model",
                Description = "Stub built-in model",
                Source = "builtin",
                IsCustom = false,
                SortOrder = 0
            });
        }
    }

    public string Name { get; }
    public bool IsAvailable { get; set; }
    public string StatusSummary { get; set; }
    public HarnessCapabilities Capabilities { get; set; }
    public Enum_SessionRunState DefaultSessionRunState { get; set; } = Enum_SessionRunState.Running;
    public bool LiveSteeringSucceeds { get; set; } = true;

    public int ProbeCount => Volatile.Read(ref _probeCount);
    public int RefreshCount => Volatile.Read(ref _refreshCount);
    public ConcurrentQueue<AdapterLaunchRequest> LaunchRequests { get; } = new();
    public ConcurrentQueue<(string SessionId, string Prompt)> LiveSteeringCalls { get; } = new();
    public ConcurrentQueue<HarnessConnectionRequest> ConnectRequests { get; } = new();
    public ConcurrentQueue<string> CancelledSessionIds { get; } = new();

    public Func<AdapterLaunchRequest, CancellationToken, Task<AdapterLaunchResult>>? OnLaunchAsync { get; set; }
    public Func<string, string, CancellationToken, Task<bool>>? OnSendLiveSteeringAsync { get; set; }
    public Func<bool, CancellationToken, Task<HarnessProbeResult>>? OnProbeAsync { get; set; }
    public Func<HarnessConnectionRequest, CancellationToken, Task<HarnessProbeResult>>? OnConnectAsync { get; set; }
    public Func<CancellationToken, Task<IReadOnlyList<AdapterModelOption>>>? OnRefreshModelsAsync { get; set; }

    public void ReplaceModels(IEnumerable<AdapterModelOption> models)
    {
        lock (_modelsLock)
        {
            _models.Clear();
            _models.AddRange(models);
        }
    }

    public IReadOnlyList<AdapterModelOption> GetBuiltInModels()
    {
        lock (_modelsLock)
        {
            return _models.ToList();
        }
    }

    public string BuildSessionOpenHint(string sessionId) => $"stub://{Name}/sessions/{sessionId}";

    public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
    {
        LaunchRequests.Enqueue(request);
        if (OnLaunchAsync is not null)
        {
            return OnLaunchAsync(request, cancellationToken);
        }

        int seq = Interlocked.Increment(ref _sessionSeq);
        return Task.FromResult(new AdapterLaunchResult
        {
            SessionId = $"{Name}-stub-{seq}",
            SessionTitle = request.SessionTitle
        });
    }

    public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
    {
        LiveSteeringCalls.Enqueue((sessionId, prompt));
        if (OnSendLiveSteeringAsync is not null)
        {
            return OnSendLiveSteeringAsync(sessionId, prompt, cancellationToken);
        }

        return Task.FromResult(LiveSteeringSucceeds);
    }

    public Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken = default)
        => SendPromptToSessionAsync(sessionId, prompt, cancellationToken);

    public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
    {
        return Task.FromResult(new AdapterSessionStatus
        {
            RunState = DefaultSessionRunState
        });
    }

    public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
    {
        CancelledSessionIds.Enqueue(sessionId);
        return Task.FromResult(true);
    }

    public Task<HarnessProbeResult> ProbeAsync(bool clearOnFailure, CancellationToken cancellationToken)
    {
        Interlocked.Increment(ref _probeCount);
        if (OnProbeAsync is not null)
        {
            return OnProbeAsync(clearOnFailure, cancellationToken);
        }

        return Task.FromResult(new HarnessProbeResult
        {
            AdapterName = Name,
            Connected = IsAvailable,
            StatusSummary = StatusSummary,
            Message = StatusSummary,
            SyncedModelCount = GetBuiltInModels().Count
        });
    }

    public Task<HarnessProbeResult> ConnectAsync(HarnessConnectionRequest request, CancellationToken cancellationToken)
    {
        ConnectRequests.Enqueue(request);
        if (OnConnectAsync is not null)
        {
            return OnConnectAsync(request, cancellationToken);
        }

        IsAvailable = true;
        StatusSummary = $"Connected to {request.Address}";
        return Task.FromResult(new HarnessProbeResult
        {
            AdapterName = Name,
            Connected = true,
            StatusSummary = StatusSummary,
            Message = $"已连接：{request.Address}",
            SyncedModelCount = GetBuiltInModels().Count
        });
    }

    public async Task<IReadOnlyList<AdapterModelOption>> RefreshModelsAsync(CancellationToken cancellationToken)
    {
        Interlocked.Increment(ref _refreshCount);
        if (OnRefreshModelsAsync is not null)
        {
            IReadOnlyList<AdapterModelOption> refreshed = await OnRefreshModelsAsync(cancellationToken).ConfigureAwait(false);
            ReplaceModels(refreshed);
            return refreshed;
        }

        return GetBuiltInModels();
    }
}
