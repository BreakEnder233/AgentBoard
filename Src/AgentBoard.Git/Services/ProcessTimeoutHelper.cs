namespace AgentBoard.Git.Services;

public static class ProcessTimeoutHelper
{
    public static TimeSpan Resolve(int timeoutSeconds) =>
        timeoutSeconds > 0 ? TimeSpan.FromSeconds(timeoutSeconds) : Timeout.InfiniteTimeSpan;

    public static bool IsFinite(TimeSpan timeout) =>
        timeout > TimeSpan.Zero && timeout != Timeout.InfiniteTimeSpan;
}
