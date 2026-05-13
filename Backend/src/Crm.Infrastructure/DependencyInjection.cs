using System.Text;
using Crm.Application.Common.Interfaces.Workflows;
using Crm.Infrastructure.Persistence;
using Crm.Infrastructure.Workflows;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.IdentityModel.Tokens;

using Crm.Application.Common.Interfaces;
using Crm.Infrastructure.Persistence.Repositories;
using Crm.Infrastructure.Services;
using Microsoft.Extensions.Http;

namespace Crm.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        // Infrastructure Services
        services.AddHttpContextAccessor();
        services.AddScoped<ICurrentUserService, CurrentUserService>();
        services.AddHttpClient();
        services.AddScoped<IEmailService, EmailService>();
        services.AddScoped<IWebhookService, WebhookService>();
        services.AddScoped<ISearchService, SearchService>();

        // Workflows
        services.AddTransient<IWorkflowRuleEvaluator, WorkflowRuleEvaluator>();
        services.AddTransient<IWorkflowActionDispatcher, WorkflowActionDispatcher>();
        services.AddTransient<IWorkflowService, WorkflowService>();

        // Persistence
        services.AddScoped<IUnitOfWork, UnitOfWork>();
        services.AddScoped<ILeadRepository, LeadRepository>();
        services.AddScoped<IAccountRepository, AccountRepository>();
        services.AddScoped<IContactRepository, ContactRepository>();
        services.AddScoped<IOpportunityRepository, OpportunityRepository>();
        services.AddScoped<IActivityRepository, ActivityRepository>();
        services.AddScoped<IUserRepository, UserRepository>();
        services.AddScoped<IJwtTokenGenerator, JwtTokenGenerator>();

        services.AddAuthentication(options =>
        {
            options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
            options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
        })
        .AddJwtBearer(options =>
        {
            options.TokenValidationParameters = new TokenValidationParameters
            {
                ValidateIssuer = true,
                ValidateAudience = true,
                ValidateLifetime = true,
                ValidateIssuerSigningKey = true,
                ValidIssuer = configuration["Jwt:Issuer"],
                ValidAudience = configuration["Jwt:Audience"],
                IssuerSigningKey = new SymmetricSecurityKey(
                    Encoding.UTF8.GetBytes(configuration["Jwt:Key"] ?? "EnterpriseCrmSuperSecretKey2026!!!"))
            };
        });

        return services;
    }
}
