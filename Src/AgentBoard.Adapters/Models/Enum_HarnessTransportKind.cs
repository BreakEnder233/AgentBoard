namespace AgentBoard.Adapters.Models;

/// <summary>
/// 运行环境适配器的传输与对接方式。
/// </summary>
public enum Enum_HarnessTransportKind
{
    NativeRpc = 0,
    LocalCli = 1,
    RemoteBridge = 2
}
