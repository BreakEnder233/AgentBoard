using AgentBoard.Core.Models;

namespace AgentBoard.Core.Storage;

public interface IScheduledTaskRepository
{
    IReadOnlyList<ScheduledTaskItem> GetAllSchedules();
    ScheduledTaskItem? GetSchedule(long scheduleId);
    long InsertSchedule(ScheduledTaskItem schedule);
    void UpdateSchedule(ScheduledTaskItem schedule);
    bool DeleteSchedule(long scheduleId);
}
