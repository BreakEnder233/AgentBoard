namespace AgentBoard.Git.Vcs;

/// <summary>
/// 目录快照与 SVN 原地范围备份共用的单文件基线条目模型（JSON 属性名与类型保持与存量清单 100% 兼容）。
/// </summary>
public sealed class BaselineEntry
{
    public string RelativePath { get; set; } = string.Empty;
    public long SizeBytes { get; set; }
    public long LastWriteTicksUtc { get; set; }
    public string Sha256 { get; set; } = string.Empty;
    public string? BackupRelativePath { get; set; }
}

/// <summary>
/// 原地模式轻量文件元数据索引条目（用于判断隔离后是否发生漂移，JSON 属性名与类型保持与存量清单 100% 兼容）。
/// </summary>
public sealed class StatIndexEntry
{
    public long SizeBytes { get; set; }
    public long LastWriteTicksUtc { get; set; }
}
