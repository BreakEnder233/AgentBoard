namespace AgentBoard.Server.Endpoints.Requests;

public sealed class SaveCheckpointApiRequest
{
    public string? Label { get; set; }
}

public sealed class RollbackCheckpointApiRequest
{
    public string? CheckpointId { get; set; }
    public bool? Force { get; set; }
    public string? ExpectedWorkspaceFingerprint { get; set; }
    public string? ExpectedFingerprint { get; set; }
    public long? ExpectedRevision { get; set; }
}
