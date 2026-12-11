using System.Diagnostics;
using System.Security.Cryptography;
using System.Text;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 基于 Git 提交树对象（Blob）采集变更文件清单与 SHA-256 摘要，
/// 避免因工作树与 .gitattributes / core.autocrlf 行尾规范化差异导致交卷与交付字节校验误报。
/// </summary>
internal static class GitCommittedDiffCollector
{
    private const string GITLINK_MODE = "160000";

    public static async Task<(bool Succeeded, Dictionary<string, VcsFileEntry> Entries)> CollectDiffFileEntriesAsync(
        IProcessRunner processRunner,
        string gitWorkingDirectory,
        string diffRangeSpec,
        string? fallbackWorkingDirectory,
        CancellationToken cancellationToken,
        TimeSpan? gitCommandTimeout = null)
    {
        TimeSpan effectiveTimeout = gitCommandTimeout ?? Timeout.InfiniteTimeSpan;
        CommandExecutionResult diffRes = await processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["-c", "core.quotepath=false", "diff", "--raw", "--no-renames", "--no-abbrev", "-z", diffRangeSpec],
            gitWorkingDirectory,
            effectiveTimeout,
            cancellationToken).ConfigureAwait(false);

        Dictionary<string, VcsFileEntry> entries = new(StringComparer.OrdinalIgnoreCase);
        if (!diffRes.Succeeded)
        {
            return (false, entries);
        }

        if (string.IsNullOrEmpty(diffRes.StandardOutput))
        {
            return (true, entries);
        }

        List<(string RelPath, VcsFileChangeKind Kind, string NewMode, string NewOid)> blobItems = [];
        string[] parts = diffRes.StandardOutput.Split('\0');
        for (int i = 0; i + 1 < parts.Length; i += 2)
        {
            string header = parts[i].Trim();
            if (string.IsNullOrEmpty(header))
            {
                continue;
            }

            if (header.StartsWith(':'))
            {
                header = header[1..];
            }

            string[] fields = header.Split(' ', StringSplitOptions.RemoveEmptyEntries);
            if (fields.Length < 5)
            {
                continue;
            }

            string newMode = fields[1];
            string newOid = fields[3];
            string status = fields[4];
            string relPath = ScopePathMatcher.NormalizePath(parts[i + 1]);
            if (string.IsNullOrEmpty(relPath))
            {
                continue;
            }

            VcsFileChangeKind kind = status.StartsWith("D", StringComparison.OrdinalIgnoreCase)
                ? VcsFileChangeKind.Deleted
                : (status.StartsWith("A", StringComparison.OrdinalIgnoreCase)
                    ? VcsFileChangeKind.Added
                    : VcsFileChangeKind.Modified);

            if (kind == VcsFileChangeKind.Deleted)
            {
                entries[relPath] = new VcsFileEntry
                {
                    RelativePath = relPath,
                    ChangeKind = VcsFileChangeKind.Deleted,
                    Sha256 = null,
                    SizeBytes = 0
                };
                continue;
            }

            if (string.Equals(newMode, GITLINK_MODE, StringComparison.Ordinal))
            {
                entries[relPath] = new VcsFileEntry
                {
                    RelativePath = relPath,
                    ChangeKind = kind,
                    Sha256 = TaskGovernanceService.ComputeBytesSha256(Encoding.UTF8.GetBytes(newOid)),
                    SizeBytes = 0
                };
                continue;
            }

            blobItems.Add((relPath, kind, newMode, newOid));
        }

        if (blobItems.Count == 0)
        {
            return (true, entries);
        }

        List<string> uniqueOids = [];
        HashSet<string> seenOids = new(StringComparer.OrdinalIgnoreCase);
        foreach (var item in blobItems)
        {
            if (!string.IsNullOrWhiteSpace(item.NewOid) && seenOids.Add(item.NewOid))
            {
                uniqueOids.Add(item.NewOid);
            }
        }

        Dictionary<string, (string Sha256, long SizeBytes)> blobDigests = await ComputeGitBlobSha256BatchAsync(
            gitWorkingDirectory,
            uniqueOids,
            effectiveTimeout,
            cancellationToken).ConfigureAwait(false);

        foreach (var (relPath, kind, _, newOid) in blobItems)
        {
            if (blobDigests.TryGetValue(newOid, out var digest))
            {
                entries[relPath] = new VcsFileEntry
                {
                    RelativePath = relPath,
                    ChangeKind = kind,
                    Sha256 = digest.Sha256,
                    SizeBytes = digest.SizeBytes
                };
                continue;
            }

            // 极端降级：若对象库未读取到 blob，则回退读取工作树磁盘文件。
            string? fallbackBase = string.IsNullOrWhiteSpace(fallbackWorkingDirectory)
                ? gitWorkingDirectory
                : fallbackWorkingDirectory;
            string fullPath = Path.Combine(fallbackBase, relPath.Replace('/', Path.DirectorySeparatorChar));
            if (File.Exists(fullPath))
            {
                FileInfo fi = new(fullPath);
                entries[relPath] = new VcsFileEntry
                {
                    RelativePath = relPath,
                    ChangeKind = kind,
                    Sha256 = TaskGovernanceService.ComputeFileSha256(fullPath),
                    SizeBytes = fi.Length
                };
            }
            else
            {
                entries[relPath] = new VcsFileEntry
                {
                    RelativePath = relPath,
                    ChangeKind = VcsFileChangeKind.Deleted,
                    Sha256 = null,
                    SizeBytes = 0
                };
            }
        }

        return (true, entries);
    }

    private static async Task<Dictionary<string, (string Sha256, long SizeBytes)>> ComputeGitBlobSha256BatchAsync(
        string workingDirectory,
        IReadOnlyList<string> oids,
        TimeSpan gitCommandTimeout,
        CancellationToken cancellationToken)
    {
        Dictionary<string, (string Sha256, long SizeBytes)> result = new(StringComparer.OrdinalIgnoreCase);
        if (oids.Count == 0)
        {
            return result;
        }

        ProcessStartInfo startInfo = new()
        {
            FileName = GitConsts.GIT_EXECUTABLE,
            WorkingDirectory = workingDirectory,
            RedirectStandardInput = true,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true
        };
        startInfo.ArgumentList.Add("cat-file");
        startInfo.ArgumentList.Add("--batch");

        using Process process = new() { StartInfo = startInfo };
        try
        {
            process.Start();
        }
        catch
        {
            return result;
        }

        using CancellationTokenSource? timeoutCts = ProcessTimeoutHelper.IsFinite(gitCommandTimeout)
            ? CancellationTokenSource.CreateLinkedTokenSource(cancellationToken)
            : null;
        if (timeoutCts is not null)
        {
            timeoutCts.CancelAfter(gitCommandTimeout);
        }
        CancellationToken ct = timeoutCts?.Token ?? cancellationToken;
        using CancellationTokenRegistration killRegistration = ct.Register(() => TryKillProcess(process));

        Task stderrTask = DrainStderrSafeAsync(process.StandardError, ct);
        Task stdinTask = WriteOidsAsync(process.StandardInput.BaseStream, oids, ct);

        try
        {
            using BufferedStream stdout = new(process.StandardOutput.BaseStream, 65536);
            using IncrementalHash hasher = IncrementalHash.CreateHash(HashAlgorithmName.SHA256);
            byte[] buffer = new byte[65536];

            foreach (string expectedOid in oids)
            {
                string? headerLine = await ReadHeaderLineAsync(stdout, ct).ConfigureAwait(false);
                if (headerLine is null)
                {
                    break;
                }

                string[] headerParts = headerLine.Split(' ', StringSplitOptions.RemoveEmptyEntries);
                if (headerParts.Length < 2 || string.Equals(headerParts[1], "missing", StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                if (headerParts.Length < 3 || !long.TryParse(headerParts[2], out long size) || size < 0)
                {
                    break;
                }

                long remaining = size;
                while (remaining > 0)
                {
                    int toRead = (int)Math.Min(buffer.Length, remaining);
                    int read = await stdout.ReadAsync(buffer.AsMemory(0, toRead), ct).ConfigureAwait(false);
                    if (read <= 0)
                    {
                        throw new EndOfStreamException("git cat-file --batch 输出提前结束。");
                    }

                    hasher.AppendData(buffer, 0, read);
                    remaining -= read;
                }

                // git cat-file --batch 在每个对象正文后固定追加 1 字节 '\n'。
                int trailing = stdout.ReadByte();
                if (trailing == -1)
                {
                    // 即使已到流尾，前序对象内容已完整读取。
                }

                byte[] digest = hasher.GetHashAndReset();
                string sha256 = Convert.ToHexString(digest).ToLowerInvariant();
                result[expectedOid] = (sha256, size);
            }

            await Task.WhenAll(stdinTask, stderrTask).ConfigureAwait(false);
            await process.WaitForExitAsync(ct).ConfigureAwait(false);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            TryKillProcess(process);
            throw;
        }
        catch
        {
            TryKillProcess(process);
        }

        return result;
    }

    private static async Task WriteOidsAsync(Stream stdin, IReadOnlyList<string> oids, CancellationToken ct)
    {
        try
        {
            await using StreamWriter writer = new(stdin, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false), 8192, leaveOpen: false);
            writer.NewLine = "\n";
            foreach (string oid in oids)
            {
                await writer.WriteLineAsync(oid.AsMemory(), ct).ConfigureAwait(false);
            }

            await writer.FlushAsync(ct).ConfigureAwait(false);
        }
        catch
        {
            // 子进程提前退出时忽略管道写入异常。
        }
    }

    private static async Task DrainStderrSafeAsync(StreamReader stderr, CancellationToken ct)
    {
        try
        {
            _ = await stderr.ReadToEndAsync(ct).ConfigureAwait(false);
        }
        catch
        {
            // 忽略退出时的 stderr 读取异常。
        }
    }

    private static Task<string?> ReadHeaderLineAsync(BufferedStream stream, CancellationToken ct)
    {
        ct.ThrowIfCancellationRequested();
        List<byte> lineBytes = new(96);
        while (true)
        {
            int b = stream.ReadByte();
            if (b == -1)
            {
                return Task.FromResult<string?>(lineBytes.Count == 0 ? null : Encoding.UTF8.GetString(lineBytes.ToArray()).TrimEnd('\r'));
            }

            if (b == '\n')
            {
                return Task.FromResult<string?>(Encoding.UTF8.GetString(lineBytes.ToArray()).TrimEnd('\r'));
            }

            lineBytes.Add((byte)b);
        }
    }

    private static void TryKillProcess(Process process)
    {
        try
        {
            if (!process.HasExited)
            {
                process.Kill(entireProcessTree: true);
            }
        }
        catch
        {
            // 忽略进程清理异常。
        }
    }
}
