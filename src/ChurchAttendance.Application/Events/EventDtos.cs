namespace ChurchAttendance.Application.Events;

public record EventDayDto(
    Guid Id,
    DateOnly EventDate,
    int ServiceNumber,
    TimeOnly? StartTime,
    TimeOnly? EndTime,
    int AttendanceCount);

public record EventListItemDto(
    Guid Id,
    string Name,
    string? Description,
    bool IsMultiDay,
    DateOnly StartDate,
    DateOnly EndDate,
    int DayCount,
    int AttendanceCount,
    Guid? RecurringEventId,
    bool HasSecondService,
    TimeOnly? FirstServiceStartTime,
    TimeOnly? FirstServiceEndTime,
    TimeOnly? SecondServiceStartTime,
    TimeOnly? SecondServiceEndTime);

public record EventDto(
    Guid Id,
    string Name,
    string? Description,
    bool IsMultiDay,
    DateOnly StartDate,
    DateOnly EndDate,
    IReadOnlyList<EventDayDto> Days,
    DateTimeOffset CreatedAt,
    Guid? RecurringEventId,
    bool HasSecondService,
    TimeOnly? FirstServiceStartTime,
    TimeOnly? FirstServiceEndTime,
    TimeOnly? SecondServiceStartTime,
    TimeOnly? SecondServiceEndTime);

public record CreateEventRequest(
    string? Name,
    string? Description,
    bool IsMultiDay,
    DateOnly? StartDate,
    DateOnly? EndDate);

public record UpdateEventRequest(
    string? Name,
    string? Description,
    bool IsMultiDay,
    DateOnly? StartDate,
    DateOnly? EndDate);

public record CreateRecurringEventRequest(
    string? Name,
    string? Description,
    int? DayOfWeek,
    string? Duration,
    string? ServiceMode,
    string? FirstServiceStartTime,
    string? FirstServiceEndTime,
    string? SecondServiceStartTime,
    string? SecondServiceEndTime);

public record RecurringEventResultDto(
    Guid RecurringEventId,
    string Name,
    DayOfWeek DayOfWeek,
    DateOnly GeneratedThrough,
    int Occurrences,
    bool HasSecondService,
    TimeOnly FirstServiceStartTime,
    TimeOnly FirstServiceEndTime,
    TimeOnly? SecondServiceStartTime,
    TimeOnly? SecondServiceEndTime);

public record EventMonthDto(string Month, int EventCount);

public record EventQuery(
    DateOnly? From = null,
    DateOnly? To = null,
    int Page = 1,
    int PageSize = 20,
    string? Month = null);
