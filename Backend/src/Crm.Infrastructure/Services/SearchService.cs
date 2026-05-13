using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using Crm.Application.Search.Queries.GetGlobalSearch;
using Crm.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Crm.Infrastructure.Services;

public class SearchService : ISearchService
{
    private readonly ApplicationDbContext _context;

    public SearchService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<SearchResultDto>> GlobalSearchAsync(string searchTerm, int limit, CancellationToken cancellationToken)
    {
        var term = searchTerm.ToLower();
        var results = new List<SearchResultDto>();

        // 1. Search Leads
        var leads = await _context.Leads
            .Where(l => l.FirstName.ToLower().Contains(term) || 
                        l.LastName.ToLower().Contains(term) || 
                        l.Company.ToLower().Contains(term) || 
                        l.Email.ToLower().Contains(term))
            .Take(limit)
            .Select(l => new SearchResultDto
            {
                Id = l.Id,
                Type = "Lead",
                Title = $"{l.FirstName} {l.LastName}",
                Subtitle = l.Company,
                Link = $"/leads/{l.Id}"
            })
            .ToListAsync(cancellationToken);
        results.AddRange(leads);

        // 2. Search Accounts
        var accounts = await _context.Accounts
            .Where(a => a.Name.ToLower().Contains(term) || 
                        (a.Industry != null && a.Industry.ToLower().Contains(term)))
            .Take(limit)
            .Select(a => new SearchResultDto
            {
                Id = a.Id,
                Type = "Account",
                Title = a.Name,
                Subtitle = a.Industry ?? "No Industry",
                Link = $"/accounts/{a.Id}"
            })
            .ToListAsync(cancellationToken);
        results.AddRange(accounts);

        // 3. Search Contacts
        var contacts = await _context.Contacts
            .Where(c => c.FirstName.ToLower().Contains(term) || 
                        c.LastName.ToLower().Contains(term) || 
                        c.Email.ToLower().Contains(term))
            .Take(limit)
            .Select(c => new SearchResultDto
            {
                Id = c.Id,
                Type = "Contact",
                Title = $"{c.FirstName} {c.LastName}",
                Subtitle = c.Email,
                Link = $"/contacts/{c.Id}"
            })
            .ToListAsync(cancellationToken);
        results.AddRange(contacts);

        // 4. Search Opportunities
        var opportunities = await _context.Opportunities
            .Where(o => o.Name.ToLower().Contains(term) || 
                        o.Stage.ToLower().Contains(term))
            .Take(limit)
            .Select(o => new SearchResultDto
            {
                Id = o.Id,
                Type = "Opportunity",
                Title = o.Name,
                Subtitle = $"{o.Stage} - {o.Amount:C}",
                Link = $"/opportunities/{o.Id}"
            })
            .ToListAsync(cancellationToken);
        results.AddRange(opportunities);

        return results
            .Take(limit)
            .ToList();
    }
}
