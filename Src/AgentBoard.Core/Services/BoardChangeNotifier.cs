using System.Threading.Channels;

namespace AgentBoard.Core.Services;

public sealed class BoardChangeNotifier
{
    private readonly Lock _syncRoot = new();
    private readonly Dictionary<Guid, Channel<string>> _subscribers = [];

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

    public void NotifyChanged(string reason)
    {
        lock (_syncRoot)
        {
            foreach (Channel<string> channel in _subscribers.Values)
            {
                channel.Writer.TryWrite(reason);
            }
        }
    }
}
