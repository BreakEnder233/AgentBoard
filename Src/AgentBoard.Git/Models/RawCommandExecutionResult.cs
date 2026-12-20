namespace AgentBoard.Git.Models;

/// <summary>
/// 外部进程原始字节输出执行结果（StandardOutput 直接按原始字节流读取，避免文本编码往返破坏二进制、BOM 或非 UTF-8 字节）。
/// </summary>
public sealed class RawCommandExecutionResult
{
    public int ExitCode { get; init; }
    public byte[] StandardOutputBytes { get; init; } = [];
    public string StandardError { get; init; } = string.Empty;
    public bool TimedOut { get; init; }

    public bool Succeeded => !TimedOut && ExitCode == 0;
}
