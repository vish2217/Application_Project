using System;
using MediatR;

namespace Crm.Application.Users.Commands.Login
{
    public class LoginCommand : IRequest<string>
    {
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }
}
