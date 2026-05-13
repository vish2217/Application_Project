using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Analytics.Dtos;
using Crm.Application.Common.Interfaces;
using Crm.Domain.Entities;
using MediatR;

namespace Crm.Application.Analytics.Queries.GetAnalyticsDashboard;

public record GetAnalyticsDashboardQuery : IRequest<AnalyticsDashboardDto>;

public class GetAnalyticsDashboardQueryHandler : IRequestHandler<GetAnalyticsDashboardQuery, AnalyticsDashboardDto>
{
    private readonly IOpportunityRepository _opportunityRepository;
    private readonly ILeadRepository _leadRepository;
    private readonly IAccountRepository _accountRepository;
    private readonly ICurrentUserService _currentUser;

    public GetAnalyticsDashboardQueryHandler(
        IOpportunityRepository opportunityRepository,
        ILeadRepository leadRepository,
        IAccountRepository accountRepository,
        ICurrentUserService currentUser)
    {
        _opportunityRepository = opportunityRepository;
        _leadRepository = leadRepository;
        _accountRepository = accountRepository;
        _currentUser = currentUser;
    }


    public async Task<AnalyticsDashboardDto> Handle(GetAnalyticsDashboardQuery request, CancellationToken cancellationToken)
    {
        var userId = _currentUser.UserId;
        var allOpportunities = await _opportunityRepository.GetAllAsync();
        var allLeads = await _leadRepository.GetAllAsync();
        var allAccounts = await _accountRepository.GetAllAsync();

        // Filter by current user
        var opportunities = string.IsNullOrEmpty(userId)
            ? allOpportunities
            : allOpportunities.Where(o => o.OwnerId == null || o.OwnerId.ToString() == userId).ToList();
        var leads = string.IsNullOrEmpty(userId)
            ? allLeads
            : allLeads.Where(l => l.AssignedToId == null || l.AssignedToId.ToString() == userId).ToList();
        var accounts = string.IsNullOrEmpty(userId)
            ? allAccounts
            : allAccounts.Where(a => a.OwnerId == null || a.OwnerId.ToString() == userId).ToList();

        var dto = new AnalyticsDashboardDto();

        // Ensure we handle case sensitivity gracefully, even though standard statuses are capitalized.
        var wonStages = new[] { "Closed Won", "Won", "Closed" };

        // 1. Revenue By Month (from Won opportunities)
        var wonOpportunities = opportunities.Where(o => wonStages.Contains(o.Stage, StringComparer.OrdinalIgnoreCase)).ToList();
        
        dto.TotalRevenue = wonOpportunities.Sum(o => o.Amount);
        
        dto.RevenueByMonth = wonOpportunities
            .Where(o => o.CloseDate.HasValue)
            .GroupBy(o => new { Year = o.CloseDate!.Value.Year, Month = o.CloseDate!.Value.Month })
            .OrderBy(g => g.Key.Year).ThenBy(g => g.Key.Month)
            .TakeLast(12)
            .Select(g => new MonthlyRevenueDto
            {
                Month = new DateTime(g.Key.Year, g.Key.Month, 1).ToString("MMM yyyy"),
                Amount = g.Sum(o => o.Amount)
            })
            .ToList();

        // 2. Revenue Forecast (from Open opportunities)
        // For forecast, we look at the expected close date and multiply amount by probability
        var openOpportunities = opportunities.Where(o => !wonStages.Contains(o.Stage, StringComparer.OrdinalIgnoreCase) && !o.Stage.Equals("Lost", StringComparison.OrdinalIgnoreCase)).ToList();
        
        dto.TotalPipelineValue = openOpportunities.Sum(o => o.Amount);
        
        dto.RevenueForecast = openOpportunities
            .Where(o => o.CloseDate.HasValue && o.CloseDate.Value >= DateTime.UtcNow.Date)
            .GroupBy(o => new { Year = o.CloseDate!.Value.Year, Month = o.CloseDate!.Value.Month })
            .OrderBy(g => g.Key.Year).ThenBy(g => g.Key.Month)
            .Take(6) // Next 6 months forecast
            .Select(g => new MonthlyForecastDto
            {
                Month = new DateTime(g.Key.Year, g.Key.Month, 1).ToString("MMM yyyy"),
                // Forecast = Amount * (Probability / 100)
                ForecastAmount = g.Sum(o => o.Amount * (decimal)(o.Probability / 100.0))
            })
            .ToList();

        // 3. Lead Conversion
        dto.TotalLeads = leads.Count();
        dto.LeadConversion = leads
            .GroupBy(l => l.Status)
            .Select(g => new LeadConversionDto
            {
                Status = g.Key,
                Count = g.Count()
            })
            .ToList();

        // 4. Customer Acquisition (New Accounts by month based on CreatedAt)
        dto.CustomerAcquisition = accounts
            .GroupBy(a => new { Year = a.CreatedAt.Year, Month = a.CreatedAt.Month })
            .OrderBy(g => g.Key.Year).ThenBy(g => g.Key.Month)
            .TakeLast(12)
            .Select(g => new CustomerAcquisitionDto
            {
                Month = new DateTime(g.Key.Year, g.Key.Month, 1).ToString("MMM yyyy"),
                NewCustomers = g.Count()
            })
            .ToList();

        // 5. Win Rate
        var totalClosed = opportunities.Count(o => wonStages.Contains(o.Stage, StringComparer.OrdinalIgnoreCase) || o.Stage.Equals("Lost", StringComparison.OrdinalIgnoreCase));
        dto.WinRate = totalClosed > 0 ? Math.Round((double)wonOpportunities.Count / totalClosed * 100, 1) : 0;

        return dto;
    }
}
