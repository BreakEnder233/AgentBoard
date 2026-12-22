namespace AgentBoard.Server.Endpoints.Requests;

public sealed class RuntimeSettingsApiRequest
{
    public bool? DispatchPaused { get; set; }
    public bool? QueuesPaused { get; set; }
    public bool? Persist { get; set; }
    public int? MaxConcurrency { get; set; }
    public int? MaxConcurrentTestRuns { get; set; }
    public int? TestMaxCpuCores { get; set; }
    public bool? ClearMergeLock { get; set; }
    public long? MergeLockTaskId { get; set; }
}
