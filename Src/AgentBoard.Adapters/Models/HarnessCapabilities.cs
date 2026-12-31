namespace AgentBoard.Adapters.Models;

/// <summary>
/// 描述运行环境适配器对外暴露的能力声明与提示词配置。
/// </summary>
public sealed class HarnessCapabilities
{
    private bool? _supportsInterruptWithoutArchive;
    private bool? _supportsSessionResume;

    public string DisplayName { get; init; } = string.Empty;
    public Enum_HarnessTransportKind TransportKind { get; init; } = Enum_HarnessTransportKind.LocalCli;
    public bool SupportsLiveProbe { get; init; }
    public bool SupportsConnectionConfig { get; init; }
    public bool SupportsDynamicModelSync { get; init; }
    public bool SupportsInterruptWithoutArchive
    {
        get => _supportsInterruptWithoutArchive ?? PromptProfile.SupportsInterruptWithoutArchive;
        init => _supportsInterruptWithoutArchive = value;
    }

    public bool SupportsSessionResume
    {
        get => _supportsSessionResume ?? PromptProfile.SupportsSessionResume;
        init => _supportsSessionResume = value;
    }

    /// <summary>
    /// 标识当前运行环境是否支持在活跃会话运行期间原地追发补充指令（Mid-flight Live Steering）。
    /// 不支持时（如 Claude Code / Codex 一次性 CLI 子进程），服务端安全降级为 NextStepBoundary 队列。
    /// </summary>
    public bool SupportsLiveSteering { get; init; }

    /// <summary>
    /// 标识当前运行环境是否支持权威会话存在性查询（如 Antigravity / Paseo / RemoteBridge 服务端会话表）。
    /// 一次性进程 CLI 适配器（Claude Code / Codex）仅追踪本进程内托管会话，设为 <c>false</c>。
    /// </summary>
    public bool SupportsAuthoritativeSessionLookup { get; init; }

    /// <summary>
    /// 当不支持原地追发（SupportsLiveSteering = false）时向用户与审计事件展示的显式降级原因。
    /// </summary>
    public string? SteeringDegradationReason { get; init; }

    public HarnessPromptProfile PromptProfile { get; init; } = HarnessPromptProfile.Generic;
    public bool SupportsPerSessionMcpBinding => PromptProfile.SupportsPerSessionMcpBinding;
    public bool SupportsPerSessionContextBinding => PromptProfile.SupportsPerSessionContextBinding;
    public bool SupportsReadOnlyLaunchMode => PromptProfile.SupportsReadOnlyLaunchMode;

    public static HarnessCapabilities CreateDefault(string adapterName)
    {
        return new HarnessCapabilities
        {
            DisplayName = string.IsNullOrWhiteSpace(adapterName) ? "Unknown" : adapterName.Trim(),
            TransportKind = Enum_HarnessTransportKind.LocalCli,
            SupportsLiveProbe = false,
            SupportsConnectionConfig = false,
            SupportsDynamicModelSync = false,
            SupportsInterruptWithoutArchive = false,
            SupportsSessionResume = false,
            SupportsLiveSteering = false,
            SupportsAuthoritativeSessionLookup = false,
            SteeringDegradationReason = "当前运行环境未声明支持运行中原地追发，补充指令将在下一安全步骤边界注入。",
            PromptProfile = HarnessPromptProfile.Generic
        };
    }
}
