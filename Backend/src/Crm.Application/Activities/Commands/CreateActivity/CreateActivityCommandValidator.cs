using FluentValidation;

namespace Crm.Application.Activities.Commands.CreateActivity;

public class CreateActivityCommandValidator : AbstractValidator<CreateActivityCommand>
{
    public CreateActivityCommandValidator()
    {
        RuleFor(v => v.Subject)
            .MaximumLength(200)
            .NotEmpty();

        RuleFor(v => v.Description)
            .MaximumLength(2000);

        RuleFor(v => v.Type)
            .IsInEnum();

    }
}
