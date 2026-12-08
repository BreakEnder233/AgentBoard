namespace AgentBoard.Server.Endpoints.Requests;

public sealed class AddRepositoryApiRequest
{
    public string Path { get; set; } = string.Empty;
    public string? Name { get; set; }
    public string? BaseBranch { get; set; }
    public bool CreateDirectory { get; set; }
    public bool InitializeGit { get; set; }
    public bool CreateInitialCommit { get; set; } = true;
    public bool Activate { get; set; } = true;
    public bool? RequireWalkthrough { get; set; }
}

public sealed class UpdateRepositorySettingsApiRequest
{
    public bool? RequireWalkthrough { get; set; }
    public string? Name { get; set; }
    public string? BaseBranch { get; set; }
}

public sealed class SwitchActiveRepositoryApiRequest
{
    public string RepoId { get; set; } = string.Empty;
}

public sealed class UpdateUserConfigApiRequest
{
    public string? DefaultAdapter { get; set; }
    public string? DefaultModel { get; set; }
    public string? DefaultWorktreeRoot { get; set; }
    public string? ServerHost { get; set; }
    public int? ServerPort { get; set; }
}

public sealed class CreateDirectoryApiRequest
{
    public string ParentPath { get; set; } = string.Empty;
    public string FolderName { get; set; } = string.Empty;
}
