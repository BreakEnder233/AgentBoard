using System.Globalization;
using System.Threading.Channels;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

public sealed class BoardChangeNotifier
{
    public const int DEFAULT_ACTIVITY_BUFFER_CAPACITY = 256;

    private readonly Lock _syncRoot = new();
    private readonly int _bufferCapacity;
    private readonly Dictionary<Guid, Channel<string>> _subscribers = [];
    private readonly Dictionary<Guid, SseSubscriberEntry> _sseSubscribers = [];
    private readonly Queue<BoardActivityEvent> _globalBuffer = new();
    private readonly Dictionary<string, RepoRingBuffer> _repoBuffers = new(StringComparer.OrdinalIgnoreCase);
    private long _nextSeq;
    private long _globalLastEvictedSeq;

    public BoardChangeNotifier(int activityBufferCapacity = DEFAULT_ACTIVITY_BUFFER_CAPACITY)
    {
        _bufferCapacity = Math.Clamp(activityBufferCapacity, 1, 4096);
    }

    public int ActivityBufferCapacity => _bufferCapacity;

    public long CurrentSeq
    {
        get
        {
            lock (_syncRoot)
            {
                return _nextSeq;
            }
        }
    }

    public (Guid SubscriptionId, ChannelReader<string> Reader) Subscribe()
    {
        Guid id = Guid.NewGuid();
        Channel<string> channel = Channel.CreateBounded<string>(new BoundedChannelOptions(64)
        {
            FullMode = BoundedChannelFullMode.DropOldest
        });

        lock (_syncRoot)
        {
            _subscribers[id] = channel;
        }

        return (id, channel.Reader);
    }

    public void Unsubscribe(Guid subscriptionId)
    {
        lock (_syncRoot)
        {
            if (_subscribers.Remove(subscriptionId, out Channel<string>? channel))
            {
                channel.Writer.TryComplete();
            }
        }
    }

    /// <summary>
    /// 订阅结构化 SSE 事件流（兼容 board_activity + board_changed），并在同一临界区内完成断点续传快照查询，避免漏发或乱序。
    /// </summary>
    public (Guid SubscriptionId, BoardActivityReplayResult? Replay, long LatestSeq, ChannelReader<BoardSseMessage> Reader) SubscribeSse(
        long? sinceSeq = null,
        string? repoId = null)
    {
        Guid id = Guid.NewGuid();
        string? normalizedRepoId = NormalizeOptionalRepoId(repoId);
        Channel<BoardSseMessage> channel = Channel.CreateBounded<BoardSseMessage>(new BoundedChannelOptions(256)
        {
            FullMode = BoundedChannelFullMode.DropOldest
        });

        BoardActivityReplayResult? replay = null;
        long latestSeq;
        lock (_syncRoot)
        {
            latestSeq = _nextSeq;
            if (sinceSeq.HasValue)
            {
                replay = QueryActivitiesSinceUnderLock(sinceSeq.Value, normalizedRepoId);
            }

            _sseSubscribers[id] = new SseSubscriberEntry(channel, normalizedRepoId);
        }

        return (id, replay, latestSeq, channel.Reader);
    }

    public void UnsubscribeSse(Guid subscriptionId)
    {
        lock (_syncRoot)
        {
            if (_sseSubscribers.Remove(subscriptionId, out SseSubscriberEntry? entry))
            {
                entry.Channel.Writer.TryComplete();
            }
        }
    }

    public BoardActivityReplayResult GetActivitiesSince(long sinceSeq, string? repoId = null)
    {
        string? normalizedRepoId = NormalizeOptionalRepoId(repoId);
        lock (_syncRoot)
        {
            return QueryActivitiesSinceUnderLock(sinceSeq, normalizedRepoId);
        }
    }

    public IReadOnlyList<BoardActivityEvent> GetRecentActivities(string? repoId = null, int limit = 20)
    {
        int clampedLimit = Math.Clamp(limit, 1, _bufferCapacity);
        string? normalizedRepoId = NormalizeOptionalRepoId(repoId);
        lock (_syncRoot)
        {
            IEnumerable<BoardActivityEvent> source = normalizedRepoId is null
                ? _globalBuffer
                : (_repoBuffers.TryGetValue(normalizedRepoId, out RepoRingBuffer? repoBuf)
                    ? repoBuf.Events
                    : Enumerable.Empty<BoardActivityEvent>());

            List<BoardActivityEvent> list = source.ToList();
            if (list.Count <= clampedLimit)
            {
                return list;
            }

            return list.GetRange(list.Count - clampedLimit, clampedLimit);
        }
    }

    /// <summary>
    /// 发布结构化看板活动事件：自动清洗隐私字段、分配单调递增 Seq、写入全局与分仓有界环形缓存并广播。
    /// </summary>
    public BoardActivityEvent PublishActivity(BoardActivityEvent activity, string? legacyReason = null)
    {
        ArgumentNullException.ThrowIfNull(activity);
        BoardActivityEvent sanitized = BoardActivitySanitizer.Sanitize(activity);
        string effectiveReason = string.IsNullOrWhiteSpace(legacyReason)
            ? BuildLegacyReason(sanitized)
            : legacyReason.Trim();

        lock (_syncRoot)
        {
            sanitized.Seq = ++_nextSeq;
            AppendToRingBuffersUnderLock(sanitized);

            BoardSseMessage sseMsg = new(sanitized, effectiveReason, sanitized.AtUtc);
            BroadcastLegacyUnderLock(effectiveReason);
            BroadcastSseUnderLock(sseMsg, sanitized.RepoId);
        }

        return sanitized;
    }

    /// <summary>
    /// 保留原有轻量变更广播兼容性；对关键领域原因（文件写入/测试完成/范围变更/评审等）自动合成结构化活动事件。
    /// </summary>
    public void NotifyChanged(string reason, string? repoId = null)
    {
        string safeReason = string.IsNullOrWhiteSpace(reason) ? "board_changed" : reason.Trim();
        string? normalizedRepoId = NormalizeOptionalRepoId(repoId);
        BoardActivityEvent? synthesized = TrySynthesizeActivityFromLegacyReason(safeReason, normalizedRepoId);
        if (synthesized is not null)
        {
            PublishActivity(synthesized, safeReason);
            return;
        }

        lock (_syncRoot)
        {
            BroadcastLegacyUnderLock(safeReason);
            BoardSseMessage sseMsg = new(null, safeReason, DateTimeOffset.UtcNow);
            BroadcastSseUnderLock(sseMsg, normalizedRepoId);
        }
    }

    private void AppendToRingBuffersUnderLock(BoardActivityEvent evt)
    {
        _globalBuffer.Enqueue(evt);
        while (_globalBuffer.Count > _bufferCapacity)
        {
            BoardActivityEvent evicted = _globalBuffer.Dequeue();
            if (evicted.Seq > _globalLastEvictedSeq)
            {
                _globalLastEvictedSeq = evicted.Seq;
            }
        }

        if (!string.IsNullOrWhiteSpace(evt.RepoId))
        {
            if (!_repoBuffers.TryGetValue(evt.RepoId, out RepoRingBuffer? repoBuf))
            {
                repoBuf = new RepoRingBuffer();
                _repoBuffers[evt.RepoId] = repoBuf;
            }

            repoBuf.Events.Enqueue(evt);
            while (repoBuf.Events.Count > _bufferCapacity)
            {
                BoardActivityEvent evicted = repoBuf.Events.Dequeue();
                if (evicted.Seq > repoBuf.LastEvictedSeq)
                {
                    repoBuf.LastEvictedSeq = evicted.Seq;
                }
            }
        }
    }

    private BoardActivityReplayResult QueryActivitiesSinceUnderLock(long sinceSeq, string? normalizedRepoId)
    {
        long latestSeq = _nextSeq;
        Queue<BoardActivityEvent>? buffer;
        long lastEvictedSeq;

        if (normalizedRepoId is null)
        {
            buffer = _globalBuffer;
            lastEvictedSeq = _globalLastEvictedSeq;
        }
        else if (_repoBuffers.TryGetValue(normalizedRepoId, out RepoRingBuffer? repoBuf))
        {
            buffer = repoBuf.Events;
            lastEvictedSeq = repoBuf.LastEvictedSeq;
        }
        else
        {
            buffer = null;
            lastEvictedSeq = 0;
        }

        long oldestBufferedSeq = buffer is not null && buffer.Count > 0 ? buffer.Peek().Seq : 0;

        if (sinceSeq < 0 || sinceSeq > latestSeq)
        {
            return new BoardActivityReplayResult([], ResyncRequired: true, LatestSeq: latestSeq, OldestBufferedSeq: oldestBufferedSeq);
        }

        if (lastEvictedSeq > 0 && sinceSeq < lastEvictedSeq)
        {
            return new BoardActivityReplayResult([], ResyncRequired: true, LatestSeq: latestSeq, OldestBufferedSeq: oldestBufferedSeq);
        }

        if (buffer is null || buffer.Count == 0)
        {
            return new BoardActivityReplayResult([], ResyncRequired: false, LatestSeq: latestSeq, OldestBufferedSeq: 0);
        }

        List<BoardActivityEvent> missed = [];
        foreach (BoardActivityEvent item in buffer)
        {
            if (item.Seq > sinceSeq)
            {
                missed.Add(item);
            }
        }

        return new BoardActivityReplayResult(missed, ResyncRequired: false, LatestSeq: latestSeq, OldestBufferedSeq: oldestBufferedSeq);
    }

    private void BroadcastLegacyUnderLock(string reason)
    {
        foreach (Channel<string> channel in _subscribers.Values)
        {
            channel.Writer.TryWrite(reason);
        }
    }

    private void BroadcastSseUnderLock(BoardSseMessage message, string? repoId)
    {
        foreach (SseSubscriberEntry entry in _sseSubscribers.Values)
        {
            if (entry.RepoId is not null
                && !string.IsNullOrWhiteSpace(repoId)
                && !string.Equals(entry.RepoId, repoId, StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            entry.Channel.Writer.TryWrite(message);
        }
    }

    private static string BuildLegacyReason(BoardActivityEvent evt)
    {
        return evt.TaskId.HasValue
            ? $"{evt.EventKind}:{evt.TaskId.Value}"
            : evt.EventKind;
    }

    private static string? NormalizeOptionalRepoId(string? repoId)
    {
        return string.IsNullOrWhiteSpace(repoId) ? null : repoId.Trim();
    }

    private static BoardActivityEvent? TrySynthesizeActivityFromLegacyReason(string reason, string? repoId = null)
    {
        int sepIdx = reason.IndexOf(':');
        if (sepIdx <= 0)
        {
            return null;
        }

        string prefix = reason[..sepIdx].Trim().ToLowerInvariant();
        string suffix = reason[(sepIdx + 1)..].Trim();
        long? taskId = TryParseLeadingTaskId(suffix);
        string resolvedRepoId = repoId ?? string.Empty;

        BoardActivityEvent? evt = prefix switch
        {
            "task_storage" => new BoardActivityEvent
            {
                TaskId = taskId,
                ActorKind = BoardActivityActorKinds.AGENT,
                EventKind = "file_written",
                TargetType = BoardActivityTargetTypes.FILE,
                TargetId = taskId.HasValue ? $"task-{taskId.Value}" : null,
                Summary = taskId.HasValue ? $"工单 #{taskId.Value} 写入了工作空间文件" : "写入了工单文件"
            },
            "task_storage_deleted" => new BoardActivityEvent
            {
                TaskId = taskId,
                ActorKind = BoardActivityActorKinds.AGENT,
                EventKind = "file_deleted",
                TargetType = BoardActivityTargetTypes.FILE,
                TargetId = taskId.HasValue ? $"task-{taskId.Value}" : null,
                Summary = taskId.HasValue ? $"工单 #{taskId.Value} 删除了工作空间文件" : "删除了工单文件"
            },
            "task_scope_pending" => new BoardActivityEvent
            {
                TaskId = taskId,
                ActorKind = BoardActivityActorKinds.AGENT,
                EventKind = "scope_expand_requested",
                TargetType = BoardActivityTargetTypes.SCOPE,
                TargetId = taskId.HasValue ? $"task-{taskId.Value}" : null,
                Summary = taskId.HasValue ? $"工单 #{taskId.Value} 提交了扩范围申请" : "提交了扩范围申请"
            },
            "task_scope_updated" => new BoardActivityEvent
            {
                TaskId = taskId,
                ActorKind = BoardActivityActorKinds.HUMAN,
                EventKind = "scope_approved",
                TargetType = BoardActivityTargetTypes.SCOPE,
                TargetId = taskId.HasValue ? $"task-{taskId.Value}" : null,
                Summary = taskId.HasValue ? $"工单 #{taskId.Value} 范围已更新批准" : "工单范围已更新"
            },
            "task_scope_rejected" => new BoardActivityEvent
            {
                TaskId = taskId,
                ActorKind = BoardActivityActorKinds.HUMAN,
                EventKind = "scope_rejected",
                TargetType = BoardActivityTargetTypes.SCOPE,
                TargetId = taskId.HasValue ? $"task-{taskId.Value}" : null,
                Summary = taskId.HasValue ? $"工单 #{taskId.Value} 扩范围申请已驳回" : "扩范围申请已驳回"
            },
            "task_review_recorded" => new BoardActivityEvent
            {
                TaskId = taskId,
                ActorKind = BoardActivityActorKinds.AGENT,
                EventKind = "review_recorded",
                TargetType = BoardActivityTargetTypes.REVIEW,
                TargetId = taskId.HasValue ? $"task-{taskId.Value}" : null,
                Summary = taskId.HasValue ? $"工单 #{taskId.Value} 已记录评审结论" : "已记录评审结论"
            },
            "task_parent_audit_recorded" => new BoardActivityEvent
            {
                TaskId = taskId,
                ActorKind = BoardActivityActorKinds.AGENT,
                EventKind = "parent_audit_recorded",
                TargetType = BoardActivityTargetTypes.REVIEW,
                TargetId = taskId.HasValue ? $"task-{taskId.Value}" : null,
                Summary = taskId.HasValue ? $"父工单 #{taskId.Value} 已记录独立审计结论" : "已记录父单审计结论"
            },
            "test_queue_completed" => new BoardActivityEvent
            {
                TaskId = taskId,
                ActorKind = BoardActivityActorKinds.CLI,
                EventKind = "test_completed",
                TargetType = BoardActivityTargetTypes.TEST,
                TargetId = taskId.HasValue ? $"task-{taskId.Value}" : null,
                Summary = taskId.HasValue ? $"工单 #{taskId.Value} 托管测试验证已完成" : "托管测试验证已完成"
            },
            "workflow_step_started" or "workflow_step_completed" or "workflow_advanced" or "workflow_run_updated" => new BoardActivityEvent
            {
                TaskId = taskId,
                ActorKind = BoardActivityActorKinds.WORKFLOW,
                EventKind = prefix,
                TargetType = BoardActivityTargetTypes.WORKFLOW_STEP,
                TargetId = string.IsNullOrWhiteSpace(suffix) ? null : suffix,
                Summary = taskId.HasValue ? $"工单 #{taskId.Value} 工作流步骤已推进" : "工作流步骤已推进"
            },
            _ => null
        };

        if (evt is not null && !string.IsNullOrEmpty(resolvedRepoId))
        {
            evt.RepoId = resolvedRepoId;
        }

        return evt;
    }

    private static long? TryParseLeadingTaskId(string suffix)
    {
        if (string.IsNullOrWhiteSpace(suffix))
        {
            return null;
        }

        int nextColon = suffix.IndexOf(':');
        string head = nextColon > 0 ? suffix[..nextColon] : suffix;
        return long.TryParse(head.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out long id) && id > 0
            ? id
            : null;
    }

    private sealed class RepoRingBuffer
    {
        public Queue<BoardActivityEvent> Events { get; } = new();
        public long LastEvictedSeq { get; set; }
    }

    private sealed record SseSubscriberEntry(Channel<BoardSseMessage> Channel, string? RepoId);
}
