using System;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using MediatR;

namespace Crm.Application.Users.Commands.Login
{
    public class LoginCommandHandler : IRequestHandler<LoginCommand, string>
    {
        private readonly IUserRepository _userRepository;
        private readonly IJwtTokenGenerator _jwtTokenGenerator;

        public LoginCommandHandler(IUserRepository userRepository, IJwtTokenGenerator jwtTokenGenerator)
        {
            _userRepository = userRepository;
            _jwtTokenGenerator = jwtTokenGenerator;
        }

        public async Task<string> Handle(LoginCommand request, CancellationToken cancellationToken)
        {
            var user = await _userRepository.GetByEmailAsync(request.Email, cancellationToken);

            if (user == null || user.PasswordHash != request.Password)
            {
                throw new Exception("Invalid email or password.");
            }

            var token = _jwtTokenGenerator.GenerateToken(user.Id, user.Email, user.FirstName, user.LastName);
            return token;
        }
    }
}
