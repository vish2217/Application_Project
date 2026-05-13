namespace Crm.Application.Common.Interfaces;

public interface IJwtTokenGenerator
{
    string GenerateToken(System.Guid userId, string email, string firstName, string lastName);
}
