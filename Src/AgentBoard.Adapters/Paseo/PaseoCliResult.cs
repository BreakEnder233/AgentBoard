namespace AgentBoard.Adapters.Paseo;

public sealed record PaseoCliResult(int ExitCode, string StdOut, string StdErr)
{
    public bool IsSuccess => ExitCode == 0;
}
