namespace AgentBoard.Server.Endpoints.Requests;

public sealed class RunTestApiRequest
{
    public long TaskId { get; set; }
    public string? VerifyPreset { get; set; }
    public string? Filter { get; set; }
    public string? TestTarget { get; set; }
}

public sealed class GenerateSmartTestApiRequest
{
    public string? Preset { get; set; }
    public bool WriteFile { get; set; }
    public string? OutputPath { get; set; }
}
