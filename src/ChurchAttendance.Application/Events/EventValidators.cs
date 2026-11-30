using FluentValidation;

namespace ChurchAttendance.Application.Events;

public class CreateEventRequestValidator : AbstractValidator<CreateEventRequest>
{
    public CreateEventRequestValidator()
    {
        RuleFor(x => x.Name).NotEmpty().MaximumLength(150);
        RuleFor(x => x.Description).MaximumLength(2000);
        RuleFor(x => x.StartDate).NotNull().WithMessage("A start date is required.");
        RuleFor(x => x.EndDate)
            .NotNull()
            .When(x => x.IsMultiDay)
            .WithMessage("An end date is required for a multi-day event.");
        RuleFor(x => x.EndDate)
            .GreaterThanOrEqualTo(x => x.StartDate)
            .When(x => x.IsMultiDay && x.StartDate is not null && x.EndDate is not null)
            .WithMessage("The end date must be on or after the start date.");
    }
}

public class UpdateEventRequestValidator : AbstractValidator<UpdateEventRequest>
{
    public UpdateEventRequestValidator()
    {
        RuleFor(x => x.Name).NotEmpty().MaximumLength(150);
        RuleFor(x => x.Description).MaximumLength(2000);
        RuleFor(x => x.StartDate).NotNull().WithMessage("A start date is required.");
        RuleFor(x => x.EndDate)
            .NotNull()
            .When(x => x.IsMultiDay)
            .WithMessage("An end date is required for a multi-day event.");
        RuleFor(x => x.EndDate)
            .GreaterThanOrEqualTo(x => x.StartDate)
            .When(x => x.IsMultiDay && x.StartDate is not null && x.EndDate is not null)
            .WithMessage("The end date must be on or after the start date.");
    }
}

public class CreateRecurringEventRequestValidator : AbstractValidator<CreateRecurringEventRequest>
{
    public CreateRecurringEventRequestValidator()
    {
        RuleFor(x => x.Name).NotEmpty().MaximumLength(150);
        RuleFor(x => x.Description).MaximumLength(2000);
        RuleFor(x => x.DayOfWeek)
            .NotNull()
            .InclusiveBetween(0, 6)
            .WithMessage("Choose a day of the week.");
        RuleFor(x => x.Duration)
            .NotEmpty()
            .Must(value => value is "month" or "year")
            .WithMessage("Generation period must be one month or one year.");
        RuleFor(x => x.ServiceMode)
            .NotEmpty()
            .Must(value => value is "single" or "two")
            .WithMessage("Choose one service or two services.");
        RuleFor(x => x.FirstServiceStartTime).NotEmpty().WithMessage("Choose a start time for the first service.");
        RuleFor(x => x.FirstServiceEndTime).NotEmpty().WithMessage("Choose an end time for the first service.");
        RuleFor(x => x.SecondServiceStartTime)
            .NotEmpty()
            .When(x => string.Equals(x.ServiceMode, "two", StringComparison.OrdinalIgnoreCase))
            .WithMessage("Choose a start time for the second service.");
        RuleFor(x => x.SecondServiceEndTime)
            .NotEmpty()
            .When(x => string.Equals(x.ServiceMode, "two", StringComparison.OrdinalIgnoreCase))
            .WithMessage("Choose an end time for the second service.");
    }
}
