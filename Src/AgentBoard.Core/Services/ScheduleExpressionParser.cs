using System.Globalization;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Services;

/// <summary>
/// 定时任务调度规则解析器，支持固定分钟间隔与标准 5 段 Cron 表达式（按本机或指定时区计算）。
/// </summary>
public static class ScheduleExpressionParser
{
    private const int CRON_FIELD_COUNT = 5;
    private const int MAX_CRON_SEARCH_DAYS = 366 * 4;

    public static void Validate(Enum_ScheduleKind kind, int intervalMinutes, string? cronExpression)
    {
        if (kind == Enum_ScheduleKind.Interval)
        {
            if (intervalMinutes < BoardCoreConsts.MIN_SCHEDULE_INTERVAL_MINUTES ||
                intervalMinutes > BoardCoreConsts.MAX_SCHEDULE_INTERVAL_MINUTES)
            {
                throw new ArgumentException(
                    $"固定间隔必须介于 {BoardCoreConsts.MIN_SCHEDULE_INTERVAL_MINUTES} 到 {BoardCoreConsts.MAX_SCHEDULE_INTERVAL_MINUTES} 分钟之间。");
            }
            return;
        }

        if (kind == Enum_ScheduleKind.Cron)
        {
            ParseCron(cronExpression);
            return;
        }

        throw new ArgumentException($"不支持的定时规则类型：{kind}");
    }

    public static DateTimeOffset ComputeNextRunUtc(
        Enum_ScheduleKind kind,
        int intervalMinutes,
        string? cronExpression,
        DateTimeOffset fromUtc,
        TimeZoneInfo? timeZone = null)
    {
        Validate(kind, intervalMinutes, cronExpression);
        if (kind == Enum_ScheduleKind.Interval)
        {
            return fromUtc.AddMinutes(intervalMinutes);
        }

        return ComputeNextCronRunUtc(cronExpression!, fromUtc, timeZone);
    }

    public static DateTimeOffset ComputeNextCronRunUtc(
        string cronExpression,
        DateTimeOffset afterUtc,
        TimeZoneInfo? timeZone = null)
    {
        ParsedCron cron = ParseCron(cronExpression);
        TimeZoneInfo tz = timeZone ?? TimeZoneInfo.Local;

        DateTimeOffset localStart = TimeZoneInfo.ConvertTime(afterUtc, tz);
        // 严格取下一整分钟作为最早候选点
        DateTime candidate = new DateTime(
            localStart.Year,
            localStart.Month,
            localStart.Day,
            localStart.Hour,
            localStart.Minute,
            0,
            DateTimeKind.Unspecified).AddMinutes(1);

        DateTime limit = candidate.AddDays(MAX_CRON_SEARCH_DAYS);
        while (candidate <= limit)
        {
            if (!cron.Months[candidate.Month])
            {
                candidate = new DateTime(candidate.Year, candidate.Month, 1, 0, 0, 0, DateTimeKind.Unspecified).AddMonths(1);
                continue;
            }

            if (!MatchesDay(cron, candidate))
            {
                candidate = new DateTime(candidate.Year, candidate.Month, candidate.Day, 0, 0, 0, DateTimeKind.Unspecified).AddDays(1);
                continue;
            }

            if (!cron.Hours[candidate.Hour])
            {
                candidate = new DateTime(candidate.Year, candidate.Month, candidate.Day, candidate.Hour, 0, 0, DateTimeKind.Unspecified).AddHours(1);
                continue;
            }

            if (!cron.Minutes[candidate.Minute])
            {
                candidate = candidate.AddMinutes(1);
                continue;
            }

            if (tz.IsInvalidTime(candidate))
            {
                candidate = candidate.AddMinutes(1);
                continue;
            }

            TimeSpan offset = tz.GetUtcOffset(candidate);
            DateTimeOffset matched = new(candidate, offset);
            DateTimeOffset matchedUtc = matched.ToUniversalTime();
            if (matchedUtc > afterUtc)
            {
                return matchedUtc;
            }

            candidate = candidate.AddMinutes(1);
        }

        throw new ArgumentException($"Cron 表达式 \"{cronExpression}\" 在未来 4 年内没有任何可触发时间点。");
    }

    public static string Describe(Enum_ScheduleKind kind, int intervalMinutes, string? cronExpression)
    {
        if (kind == Enum_ScheduleKind.Cron)
        {
            return $"Cron: {cronExpression?.Trim()}";
        }

        if (intervalMinutes % 1440 == 0)
        {
            return $"每 {intervalMinutes / 1440} 天";
        }

        if (intervalMinutes % 60 == 0)
        {
            return $"每 {intervalMinutes / 60} 小时";
        }

        return $"每 {intervalMinutes} 分钟";
    }

    private static bool MatchesDay(ParsedCron cron, DateTime localDate)
    {
        bool domMatch = cron.DaysOfMonth[localDate.Day];
        bool dowMatch = cron.DaysOfWeek[(int)localDate.DayOfWeek];
        if (!cron.DayOfMonthWildcard && !cron.DayOfWeekWildcard)
        {
            // 标准 Cron 语义：日和周都显式限定时取并集
            return domMatch || dowMatch;
        }
        return domMatch && dowMatch;
    }

    private static ParsedCron ParseCron(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            throw new ArgumentException("Cron 表达式不能为空（格式为 5 段：分 时 日 月 周，例如 0 9 * * *）。");
        }

        string[] parts = raw.Trim().Split([' ', '\t'], StringSplitOptions.RemoveEmptyEntries);
        if (parts.Length != CRON_FIELD_COUNT)
        {
            throw new ArgumentException($"Cron 表达式必须包含 5 段（分 时 日 月 周），当前包含 {parts.Length} 段。");
        }

        bool[] minutes = ParseField(parts[0], 0, 59, isDayOfWeek: false);
        bool[] hours = ParseField(parts[1], 0, 23, isDayOfWeek: false);
        bool[] daysOfMonth = ParseField(parts[2], 1, 31, isDayOfWeek: false);
        bool[] months = ParseField(parts[3], 1, 12, isDayOfWeek: false);
        bool[] daysOfWeek = ParseField(parts[4], 0, 7, isDayOfWeek: true);

        return new ParsedCron(
            minutes,
            hours,
            daysOfMonth,
            months,
            daysOfWeek,
            parts[2] == "*",
            parts[4] == "*");
    }

    private static bool[] ParseField(string field, int min, int max, bool isDayOfWeek)
    {
        bool[] allowed = new bool[isDayOfWeek ? 7 : max + 1];
        string[] segments = field.Split(',', StringSplitOptions.TrimEntries);
        if (segments.Length == 0)
        {
            throw new ArgumentException($"Cron 字段 \"{field}\" 格式无效。");
        }

        foreach (string rawSegment in segments)
        {
            if (string.IsNullOrEmpty(rawSegment))
            {
                throw new ArgumentException($"Cron 字段 \"{field}\" 包含空项。");
            }

            string rangePart = rawSegment;
            int step = 1;
            int slashIndex = rawSegment.IndexOf('/');
            if (slashIndex >= 0)
            {
                rangePart = rawSegment[..slashIndex];
                string stepRaw = rawSegment[(slashIndex + 1)..];
                if (!int.TryParse(stepRaw, NumberStyles.Integer, CultureInfo.InvariantCulture, out step) || step <= 0)
                {
                    throw new ArgumentException($"Cron 步长 \"{rawSegment}\" 必须是正整数。");
                }
            }

            int start;
            int end;
            if (rangePart == "*")
            {
                start = min;
                end = isDayOfWeek ? 6 : max;
            }
            else if (rangePart.Contains('-'))
            {
                string[] bounds = rangePart.Split('-');
                if (bounds.Length != 2 ||
                    !int.TryParse(bounds[0], NumberStyles.Integer, CultureInfo.InvariantCulture, out start) ||
                    !int.TryParse(bounds[1], NumberStyles.Integer, CultureInfo.InvariantCulture, out end))
                {
                    throw new ArgumentException($"Cron 区间 \"{rawSegment}\" 格式无效。");
                }
            }
            else
            {
                if (!int.TryParse(rangePart, NumberStyles.Integer, CultureInfo.InvariantCulture, out start))
                {
                    throw new ArgumentException($"Cron 数值 \"{rawSegment}\" 不是有效整数。");
                }
                end = slashIndex >= 0 ? (isDayOfWeek ? 6 : max) : start;
            }

            if (start < min || end > max || start > end)
            {
                throw new ArgumentException($"Cron 片段 \"{rawSegment}\" 超出允许范围 [{min}, {max}]。");
            }

            for (int value = start; value <= end; value += step)
            {
                int normalized = isDayOfWeek && value == 7 ? 0 : value;
                allowed[normalized] = true;
            }
        }

        if (!allowed.Any(v => v))
        {
            throw new ArgumentException($"Cron 字段 \"{field}\" 未匹配任何值。");
        }

        return allowed;
    }

    private sealed record ParsedCron(
        bool[] Minutes,
        bool[] Hours,
        bool[] DaysOfMonth,
        bool[] Months,
        bool[] DaysOfWeek,
        bool DayOfMonthWildcard,
        bool DayOfWeekWildcard);
}
