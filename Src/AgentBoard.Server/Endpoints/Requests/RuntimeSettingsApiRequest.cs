namespace AgentBoard.Server.Endpoints.Requests;

public sealed class RuntimeSettingsApiRequest
{
    public bool? DispatchPaused { get; set; }
    public int? MaxConcurrency { get; set; }
    public int? MaxConcurrentTestRuns { get; set; }
}
